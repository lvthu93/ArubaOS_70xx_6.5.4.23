#!/bin/sh

#
# 6.4 same version upgrade
#

IN_FILE=$1
OUT_FILE=$2

# Add Master generated key for OTA updates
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
    inprofile && /^!/ {if (!key){ print "   arm-rf-domain-key", KEY}} 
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

PhoneHome() {
    awk '
    BEGIN {non_fips = 1; phm_enable = 0; phm_auto_report = 0}

    /^fips enable/ {
        non_fips = 0
    }


# If phonehome is explicitly enabled then we need to remove that. As in 6.4 phonehome and auto-report are enable by default for non-fips build      
           non_fips && /^phonehome enable/ {
                gsub(/^phonehome enable/, "");
           }
           non_fips && /^PhoneHome enable/ {
                gsub(/^PhoneHome enable/, "");
           }

           non_fips &&  /^phonehome auto-report/ {
                gsub(/^phonehome auto-report/, "");
           }
           non_fips &&  /^PhoneHome auto-report/ {
                gsub(/^PhoneHome auto-report/, "");
           }

    {print}
    '
}

AGService() {
    awk '
    BEGIN {dial_found = 0}
    /^airgroupservice "DIAL"/ {dial_found = 1}
    !dial_found && /^airgroupservice \"Chromecast\"/ {
        gsub(/^airgroupservice \"Chromecast\"/, "airgroupservice \"DIAL\"");
    }
    !dial_found && /^ *description \"Chromecast\"/ {
        gsub(/^ *description \"Chromecast\"/, "   description \"DIAL supported by Chromecast, FireTV, Roku etc\"");
    }
    !dial_found && /^airgroup service \"Chromecast\"/ {
        gsub(/^airgroup service \"Chromecast\"/, "airgroup service \"DIAL\"");
    }
    {print}
    '
}

# Change "crypto ipsec transform-set ABC esp-aes256-gcm hmac" to 
# "crypto ipsec transform-set ABC esp-aes256-gcm".

IkeAesgcmHmac () {

    awk '\
	/crypto ipsec transform-set/ {
	    if (($5 == "esp-aes256-gcm") || ($5 == "esp-aes128-gcm"))
		print $1, $2, $3, $4, $5
            else
                print $1, $2, $3, $4, $5, $6
		    next;
	}
        {print}
    '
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

ChangeRoamConsortiumOI() {
    sed -e 's/\(.*\)roam-cons\(.*\) oi \(.*\) len .*/\1roam-cons-oi\2 \3/'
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

cat $IN_FILE |
    ARMKey |
# Keeping phonhome disable by default. It will require to re-enable it after some more tweaks
#    PhoneHome |
    AGService |
    IkeAesgcmHmac |
    APLACP |
    VoiceRTPA |
    WebServer |
    RenameSvcWeb |
    UpgradeSessACL |
    /mswitch/bin/config_upgrade_filter_arm_split.sh |
    ChangeLyncToSkype4b |
    ChangeLyncAlcToSkype4b |
    ChangeRoamConsortiumOI |
    ChangeQueryRspLenLimit |
    ChangeNAIRealmProfile |
    AAATacacsAct |
cat > $OUT_FILE
