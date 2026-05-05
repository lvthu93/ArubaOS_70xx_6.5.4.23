#!/bin/sh

#
# 6.5 same version upgrade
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
    ChangeRoamConsortiumOI |
    ChangeQueryRspLenLimit |
    ChangeNAIRealmProfile |
    AAATacacsAct |
cat > $OUT_FILE

