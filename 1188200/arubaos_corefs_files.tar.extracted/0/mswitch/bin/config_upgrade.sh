#!/bin/sh

CURRENT_VERSION=6.5

bootlog=/var/log/boot.log

show_msg()
{
    echo "$*"
    echo "$*" >> $bootlog
}

### DHCP Option-82 upgrade starts ###
upgrade_dhcp_option82()
{
    show_msg "Upgrading DHCP Option-82 configuration."
    cat upg.cfg | grep "option-82 mac essid" >/dev/null
    if [ $? -eq 0 ]
    then 
        XML_FILE=/mswitch/dhcp_mac_essid.xml
        sed -i -e 's/option-82 mac essid/option-82/g' upg.cfg
    fi
    cat upg.cfg | grep "option-82 ap-name essid" >/dev/null
    if [ $? -eq 0 ]
    then
        XML_FILE=/mswitch/dhcp_apname_essid.xml
        sed -i -e 's/option-82 ap-name essid/option-82/g' upg.cfg
    fi
    echo /flash/dhcp_opt82.xml /flash/config/dhcp_opt82.xml | xargs -n 1 cp $XML_FILE
    show_msg "Copying $XML_FILE file to /flash/dhcp_opt82.xml and /flash/config/dhcp_opt82.xml"
    sed -i '1 a ip dhcp option-82 dhcp_opt82.xml' upg.cfg
    show_msg "Copying ip dhcp option-82 dhcp_opt82.xml"
    show_msg "DHCP Option-82 upgrade completed."
}
### DHCP Option-82 upgrade ends ###

CONFIG_DIR=/flash/config
UPGRADE_DIR=$CONFIG_DIR
CPSEC_MAGIC_TIMER=$CONFIG_DIR/cpsec_magic_timer

if [ -f $CONFIG_DIR/.newconfig ]
then
    show_msg ".newconfig present; skipping config upgrade."
    exit 0
fi

CONFIG_PATH_FILE=$CONFIG_DIR/.config

if [ ! -f $CONFIG_PATH_FILE ]
then
    exit 0
fi

CONFIG_FILE=$(cat $CONFIG_PATH_FILE)
if [ ! -f $CONFIG_FILE ]
then
    exit 0
fi

REL_CONFIG_FILE=${CONFIG_FILE#$CONFIG_DIR/}

read K VERSION < $CONFIG_FILE
if [ "$K" != version ]
then
    show_msg "Unable to determine config version from config file $REL_CONFIG_FILE"
    exit 1
fi

cd /tmp

NEED_PROFILE_UPGRADE=
TMP_CFG_FILE=tmp.cfg
PRELIM_TMP_CFG_FILE=pretemp.cfg

if [ ! -d $UPGRADE_DIR ]
then
    mkdir $UPGRADE_DIR || exit 1
fi

NOW=$(date +%Y-%m-%d_%H-%M-%S)
CFG_BACKUP=$UPGRADE_DIR/$(basename $CONFIG_FILE).$NOW
REL_CFG_BACKUP=${CFG_BACKUP#$CONFIG_DIR/}

if [ $VERSION != $CURRENT_VERSION ]
then
    # save the previous country code configuration
    CC_LOG=/flash/config/.cc_trail
    COUNTRY=`grep "country " $CONFIG_FILE`
    if [ $? -ne 0 ]; then 
      echo "$NOW: Upgrade: domain undefined" >> $CC_LOG
    else
      COUNTRY=`echo $COUNTRY | awk '/country/ {print $2'}`
      echo "$NOW: Upgrade: domain $COUNTRY" >> $CC_LOG
    fi
    TUNNELMODEIP=`grep "tunnel mode gre ipv4" $CONFIG_FILE`
    if [ $? -eq 0 ]; then
        TMP_CONFIG=config_tmp.cfg 
        sed -e 's/tunnel mode gre ipv4/tunnel mode gre ip/g' $CONFIG_FILE > $TMP_CONFIG
        echo "$NOW: Upgrade: tunnel mode gre ipv4 to ip" >> $CC_LOG
        mv $TMP_CONFIG $CONFIG_FILE
    fi
fi

#
# We used to generate the PAPI security key here, but that isn't done anymore.
#
cp $CONFIG_FILE $PRELIM_TMP_CFG_FILE

case "$VERSION" in
$CURRENT_VERSION)
    #
    # Handle "same version upgrade"
    #
    SVFILTER=/mswitch/bin/config_svupg_filter_$VERSION.sh
    if [ -x $SVFILTER ]
    then
        $SVFILTER $PRELIM_TMP_CFG_FILE $TMP_CFG_FILE
        STATUS=$?
        if [ $STATUS -ne 0 -o ! -s $TMP_CFG_FILE ]
        then
            show_msg "Warning: $SVFILTER failed."
            exit 1
        fi
        if cmp -s $PRELIM_TMP_CFG_FILE $TMP_CFG_FILE
        then
            echo "$VERSION intra-version upgrade produced no changes." >> $bootlog
            exit 0
        fi
    else
        exit 0
    fi
    ;;
2.*) FILTER=config_upgrade_filter.sh
     NEED_PROFILE_UPGRADE=y
#     if [ ! -f $CPSEC_MAGIC_TIMER ]
#     then
#	echo 120 >$CPSEC_MAGIC_TIMER
#     fi
     ;;
*)#   if [ ! -f $CPSEC_MAGIC_TIMER ]
  #   then
  #	echo 120 >$CPSEC_MAGIC_TIMER
  #   fi
     V=$(echo $VERSION | sed -e 's/\.//')
     FILTER=config_upgrade_filter_${V}_3x.sh
     if [ ! -x /mswitch/bin/$FILTER ]
     then
         FILTER=config_upgrade_filter_${V}_cur.sh
         if [ ! -x /mswitch/bin/$FILTER ]
         then
            exit 0
         fi
     fi
     ;;
esac

if [ $VERSION != $CURRENT_VERSION ]
then
    show_msg "Upgrading configuration from version $VERSION to $CURRENT_VERSION."
else
    show_msg "Performing intra-version configuration upgrade for version $VERSION."
fi

show_msg "Saving current config file $REL_CONFIG_FILE as $REL_CFG_BACKUP"
cp $CONFIG_FILE $CFG_BACKUP || exit 1
rm -f $UPGRADE_DIR/original.cfg
ln $CFG_BACKUP $UPGRADE_DIR/original.cfg

show_msg "Generating new configuration."

LOCATIONS_FILE=$UPGRADE_DIR/upgrade_locs

rm -f $LOCATIONS_FILE

if [ $VERSION != $CURRENT_VERSION -a -n "$FILTER" ]
then
    /mswitch/bin/$FILTER $PRELIM_TMP_CFG_FILE $TMP_CFG_FILE 2>upg.err
    STATUS=$?
    if [ $STATUS -eq 0 -a ! -s $TMP_CFG_FILE ]
    then
        STATUS=1
    fi
fi

if [ -n "$NEED_PROFILE_UPGRADE" ]
then
    if [ $STATUS -eq 0 ]
    then
        /mswitch/bin/ncfg_upgrader -i $TMP_CFG_FILE -o upg.cfg -p upg.locs -l upg.log -v 6 2>upg.err
        STATUS=$?
    fi
else
    if [ $STATUS -eq 0 ]
    then
        if [ $VERSION != $CURRENT_VERSION ]
        then
            echo "version $CURRENT_VERSION" > upg.cfg || exit 1
            sed -e '/^version /d' $TMP_CFG_FILE >> upg.cfg || exit 1
            upgrade_dhcp_option82
        else
            cp $TMP_CFG_FILE upg.cfg || exit 1
        fi
    fi
fi

if [ -s upg.err ]
then
    show_msg "$(cat upg.err)"
    cat upg.err >> upg.log
fi

if [ -f upg.log ]
then
    LOG_FILE=$UPGRADE_DIR/upgrade.log.$NOW
    cp upg.log $LOG_FILE || exit 1
    rm -f $UPGRADE_DIR/upgrade.log
    ln $LOG_FILE $UPGRADE_DIR/upgrade.log
fi

if [ $STATUS -ne 0 ]
then
    exit 1
fi

if [ -f upg.locs ]
then
    cp upg.locs $LOCATIONS_FILE || exit 1
fi


cp upg.cfg $CONFIG_FILE
if [ $? != 0 ]
then
    show_msg "Config file copy failed; restoring original configuration."
    mv $CFG_BACKUP $CONFIG_FILE
    exit 1
fi

show_msg "Configuration upgrade complete."
exit 0
