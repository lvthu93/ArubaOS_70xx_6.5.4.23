#!/bin/sh

#
# 6.4 to current upgrade
#

IN_FILE=$1
OUT_FILE=$2

# Jabber ALG:
SvcJabber () {
awk '
  BEGIN                 {lync_srv = 0}
  /^netservice svc-jabber udp 5070 ALG sip/ {lync_srv = 1}
  /^end$/ {
    if (!lync_srv) {
        print "netservice svc-jabber udp 5070 ALG sip";
        print "!";
    }
  }
  {print}
'
}

# Jabber ALG:
AclJabber () {
awk '
  BEGIN                 {lync_acl = 0}
  /^ip access-list session jabber-acl/ {lync_acl = 1}
  /^end$/ {
    if (!lync_acl) {
        print "ip access-list session jabber-acl";
        print " any any svc-jabber permit queue high";
        print " any any tcp 8443 permit queue high";
        print " any any tcp 5222 permit queue high";
        print "!";
    }
  }
  {print}
'
}

#Upgrade v6-control ACL
UpgradeV6Control () {
awk '
    BEGIN              {v6_control_acl = 0}
    /^ip access-list session v6-control$/ {v6_control_acl = 1}
    {
       if(v6_control_acl){
           gsub(/ipv6  user any udp 547  deny/, "ipv6  user any udp 546  deny");
       }
       if ($0 ~ /!/) {
           v6_control_acl = 0;
       }
    }
    {print}
'
}

#Upgrade v6-logon-control ACL
UpgradeV6LogonControl () {
awk '
    BEGIN             {v6_logon_control_acl = 0}
    /^ip access-list session v6-logon-control$/ {v6_logon_control_acl = 1}
    {
       if(v6_logon_control_acl){
           gsub(/ipv6  user any udp 68  deny/, "ipv6  user any udp 546  deny");
       }
       if ($0 ~ /!/) {
           v6_logon_control_acl = 0;
       }
    }
    {print}
'
}

ARMKey () {
    echo `date +"%r %a %d %h %y"` > /tmp/arm
    echo "0x41, 0x70, 0x3a, 0x4d, 0xd2,\
          0x2e, 0xfe, 0x57, 0x50, 0x9a,\
          0x0a, 0x22, 0x2d, 0xe0, 0xee,\
          0xc6, 0xf0, 0x8c, 0x67, 0x53" >> /tmp/arm;
    export KEY1=`md5sum /tmp/arm | cut -d' ' -f 1`;
    awk -v KEY=$KEY1 '
        
    BEGIN {master = 1; inprofile = 0; key = 0}
    /^masterip/ && !(/^masterip 0.0.0.0/) {master = 0}
    master && /^rf arm-rf-domain-profile/ {inprofile = 1} 
    /^ *arm-rf-domain-key/ {key = 1} 
    inprofile && /^!/ {if (!key){ print "   arm-rf-domain-key", KEY; key = 1}} 
    /^end$/ {
        if (master && !inprofile) {
          print "rf arm-rf-domain-profile";
          print "    arm-rf-domain-key", KEY;
          print "!";
        }
    }
    {print}
    '
   rm /tmp/arm
}

# Move gre-striping-ip into ap-lacp-striping-ip profile
# the profile is added before 'ap spectrum local-override'
APLACP () {
    awk '
    BEGIN {s=0}
    $1=="!" { lms="";blms="";gsip="" } 
    $1=="lms-ip" {lms=$2}
    $1=="bkup-lms-ip" {blms=$2}
    $1=="gre-striping-ip" {
      gsip=$2
      rlms[s]=lms;rblms[s]=blms;rgsip[s]=gsip
      s++
    }

    s && $1=="ap" && $2=="spectrum" {
        print "ap-lacp-striping-ip"
        print "   aplacp-enable"
        for (i=0; i<s; i++) {
          print "   striping-ip",rgsip[i],"lms",rlms[i]
          if (rblms[i])
            print "   striping-ip",rgsip[i],"lms",rblms[i]
        }
        print "!"
    }

    $1!="gre-striping-ip" {print}
    '
}

# Enabling RTPA by default:
VoiceRTPA () {
    awk '
    BEGIN                      {rtpa = 0; rtpa_config = 0}
    /^voice real-time-config/  {rtpa = 1}
    /^ *config-enable/         {rtpa_config = 1}
    /^ *no config-enable/      {no_rtpa_config = 1}
    /^end$/ {
        if (rtpa && rtpa_config) {
            print "voice real-time-config";
            print "!";
        } else if (rtpa && no_rtpa_config) {
            print "voice real-time-config";
            print "   no config-enable";
            print "!";
        }
    }
    {print}
    '
}


# cpbw cfg :
CPBWCfg () {
awk '
/^[ \t]*cp-bandwidth-contract / {
    if ( match($3, /kbits/) ) {
        kbpsrate = $4
        ppsrate = int((kbpsrate*1000)/(256*8))
    }  
    if ( match($3, /mbits/) ) {
        mbpsrate = $4
        ppsrate = int((mbpsrate*1000000)/(256*8))
    }  
    if (ppsrate > 65535) {
        ppsrate = 65535
    }
    gsub($3, "pps")
    gsub($4, ppsrate)
}
{print}
'
}

WebServer() {
    awk '
    BEGIN       {config_changed = 0}    

   /^web-server profile/ {
        config_changed = 1
    }

   (!config_changed) && /^web-server/ {
            gsub(/^web-server/, "web-server profile");
    }

    {print}
    '
}

# Change netservice web to svc-web
RenameSvcWeb () {
awk '
    {gsub(/netservice web tcp/, "netservice svc-web tcp")};
    {print}
    '
}

# Upgrade Session ACL's
UpgradeSessACL () {
awk '
    !/appcategory/{gsub(/ web  permit/, " svc-web  permit")};
    !/appcategory/{gsub(/ web  deny/, " svc-web  deny")};
    {print}
    '
}

# Convert web-lync-listen-port to web-skype4b-listen-port
# Convert 'app lync ...' to 'app skype4b ...'
ChangeLyncToSkype4b() {
    sed -e 's/^ *web-lync-listen-port/  web-skype4b-listen-port/' |
    sed -e 's/^app lync traffic-control/app skype4b traffic-control/'
}

# Convert lync-acl to skype4b-acl:
ChangeLyncAlcToSkype4b() {
    sed -e 's/^ip access-list session lync-acl/ip access-list session skype4b-acl/' |
    sed -e 's/^ *access-list session lync-acl/  access-list session skype4b-acl/'
}

RemoveAirGroupsubsids() {
    sed -e 's/id "_universal._sub._ipp._tcp"//' |
    sed -e 's/id "_universal._sub._ipps._tcp"//' |
    sed -e 's/id "_printer._sub._http._tcp"//' |
    sed -e 's/id "_cups._sub._ipp._tcp"//' |
    sed -e 's/id "_cups._sub._fax-ipp._tcp"//' 

}

ChangeRoamConsortiumOI() {
    sed -e 's/\(.*\)roam-cons\(.*\) oi \(.*\) len .*/\1roam-cons-oi\2 \3/'
}

# No more cellular handoff assist in arm profile
# Setting available in virtual AP profile
RemoveARMCellularHA() {
    sed -e 's/^ *cellular-handoff-assist//'
}

ChangeConsolePassword() {
    sed -e 's/shell-passwd/ap-console-password/'
}

ChangeQueryRspLenLimit() {
awk '
/^[ \t]*query-response-length-limit / {
    limit = $2
    if (limit >= 1 && limit <= 127) {
        limit = int((limit*256))
    } else if (limit < 256) {
		limit = 1024
	}
    gsub($1, "query-response-length-limit")
    gsub($2, limit)
}
{print}
'
}

ChangeNAIRealmProfile () {
    sed -e 's/\(.*\)*nai-realm-eap-method \(.*\)/\1nai-realm-eap-method-1 \2/' |
    awk '
    /^wlan hotspot anqp-nai-realm-profile/ {
        nai_prof = 1;
        id_1 = "";
        value_1 = "";
        id_2 = "";
        value_2 = "";
    }
    /^ *nai-realm-auth-id-1/ {id_1 = $2; next}
    /^ *nai-realm-auth-value-1/ {value_1 = $2; next}
    /^ *nai-realm-auth-id-2/ {id_2 = $2; next}
    /^ *nai-realm-auth-value-2/ {value_2 = $2; next}
    /^!$/ {
        if (nai_prof) {
            if ((id_1 != "") && (value_1 != "")) {
                print "   nai-realm-auth-param-1 id", id_1, "value", value_1
            } else if ((id_1 != "") && (value_1 == "")) {
                print "   nai-realm-auth-param-1 id", id_1, "value cred-sim"
            } else if ((id_1 == "") && (value_1 != "")) {
                print "   nai-realm-auth-param-1 id credential-type value", value_1
            }

            if ((id_2 != "") && (value_2 != "")) {
                print "   nai-realm-auth-param-1 id", id_2, "value", value_2
            } else if ((id_2 != "") && (value_2 == "")) {
                print "   nai-realm-auth-param-1 id", id_2, "value reserved"
            } else if ((id_2 == "") && (value_2 != "")) {
                print "   nai-realm-auth-param-1 id reserved value", value_2
            }
        }
        nai_prof = 0;
    }
    {print}
    '
}

# Change "aaa tacacs-accounting server-group tacacs-anycast mode enable command all" to 
# "aaa tacacs-accounting server-group tacacs-anycast command all mode enable".

AAATacacsAct () {

    awk '\
    /aaa tacacs-accounting server-group/ {
        if (($5 == "mode") && ($7 == "command")) {
            print $1, $2, $3, $4, $7, $8, $5, $6
        }
        else {
            print $1, $2, $3, $4, $5, $6, $7, $8
        }
        next;
    }
    {print}
    '
}
# Remove any redundant commas that may have been accepted in DSCP mapping for WMM 
# in previous versions. Input with redundant commas is now considered invalid.
RemoveRedundantCommasWmmAcDSCP () 
{
    awk '
    {
        if ($1 == "wlan" && $2 == "ssid-profile")
            checkCommas = 1
    }
    {
        if (checkCommas)
        {
            if ($1 == "wmm-vo-dscp" || $1 == "wmm-vi-dscp" || $1 == "wmm-be-dscp" || $1 == "wmm-bk-dscp")
            {
                dscp_len = length($2)
                split($2, dscp, "")
                expected_digit = 1
                $2 = ""
                for (i=2; i < dscp_len; i++)
                {
                    if (dscp[i] ~ /^[0-9]*$/)
                        expected_digit = 0
                    else 
                    {
                        if (expected_digit == 1)
                        {
                            continue
                        }
                        expected_digit = 1
                    }
                    $2 = $2 dscp[i]
                }
                if (expected_digit == 1)
                {
                    $2 = substr($2, 1, (length($2)-1))
                }
                $2 = "\"" $2 "\""
                $0 = "   " $0   
            }
        }
    }

    {
        if ($1 == "!" && checkCommas)
            checkCommas = 0
    }

    {print}'
}
cat $IN_FILE |
#    SvcJabber |
#    AclJabber |
    ARMKey |
    APLACP |
    VoiceRTPA |
    CPBWCfg |
    WebServer |
    RenameSvcWeb |
    UpgradeSessACL |
    /mswitch/bin/config_upgrade_filter_arm_split.sh |
    ChangeLyncToSkype4b |
    ChangeLyncAlcToSkype4b |
    RemoveAirGroupsubsids |
    ChangeRoamConsortiumOI |
    RemoveARMCellularHA |
    ChangeConsolePassword |
    ChangeQueryRspLenLimit |
    ChangeNAIRealmProfile |
    UpgradeV6Control |
    UpgradeV6LogonControl |
    AAATacacsAct |
    RemoveRedundantCommasWmmAcDSCP |
cat > $OUT_FILE
