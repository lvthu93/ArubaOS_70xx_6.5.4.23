#!/bin/sh

#
# 6.2 same version upgrade
#

IN_FILE=$1
OUT_FILE=$2

# Define v6-control ACL's
UpgradeV6Control () {
awk '
    BEGIN {v6_control = 0; session_acl = 0}
    /^ip access-list session / { session_acl = 1 }
    /^ip access-list session v6-control$/ {v6_control = 1}
    session_acl && /^user-role / {
         if (!v6_control) {
            print "ip access-list session v6-control";
            print "ipv6 user any udp 547 deny";
            print "ipv6 any any svc-v6-icmp permit";
            print "ipv6 any any svc-dns permit";
            print "ipv6 any any svc-papi permit";
            print "ipv6 any any svc-sec-papi permit";
            print "ipv6 any any svc-cfgm-tcp permit";
            print "ipv6 any any svc-adp permit";
            print "ipv6 any any svc-tftp permit";
            print "ipv6 any any svc-dhcp permit";
            print "ipv6 any any svc-natt permit";
            print "!";
            v6_control = 1;
         }
    }
    {print}
'
}

# Define v6-ap-acl ACL's
UpgradeV6APACL () {
awk '
    BEGIN {v6_ap_acl = 0; session_acl = 0}
    /^ip access-list session / { session_acl = 1 }
    /^ip access-list session v6-ap-acl$/ {v6_ap_acl = 1}
    session_acl && /^user-role / {
         if (!v6_ap_acl) {
            print "ip access-list session v6-ap-acl";
            print "ipv6 any any svc-gre permit";
            print "ipv6 any any svc-syslog permit";
            print "ipv6 any user svc-snmp permit";
            print "ipv6 user any svc-snmp-trap permit";
            print "ipv6 user any svc-ntp permit";
            print "ipv6 user alias controller6 svc-ftp permit";
            print "!";
            v6_ap_acl = 1;
         }
    }
    {print}
'
}

#Update ap-role
UpdateAPRole () {
awk '
   BEGIN { result1 = 0; result2 = 0; v6control = 0;  v6_ap_acl = 0 }
    /^user-role ap-role$/ {result1 = 1}
    result1 && /^ access-list session v6-control$/ { v6control = 1 }
    result1 && /^ session-acl v6-control$/ { v6control = 1 }
    result1 &&  !v6control && /^!/ {
        result1 = 0;
        print " access-list session v6-control";
    }     
    /^user-role ap-role$/ { result2 = 1 }
    result2 && /^ access-list session v6-ap-acl$/ { v6_ap_acl = 1 }
    result2 && /^ session-acl v6-ap-acl$/ { v6_ap_acl = 1 }
    result2 && !v6_ap_acl && /^!/ {
        result2 = 0;
        print " access-list session v6-ap-acl";
    }
    {print}
'
}

CheckVIAinUse () {
awk '
   BEGIN { viaConnprofile = 0; viaInUse = 0}
    /^aaa authentication via connection-profile/ {viaConprofile = 1}
    viaConprofile && /server addr / { viaInUse = 1 }
    viaConprofile && /^!/ {
        if (viaInUse) {
            system("echo 1 > /tmp/.viaInUse");
        }
        viaConprofile = 0;
        viaInUse = 0;
    }
    {print}
'
}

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



# Convert single-chain-legacy to csd-override 
ChangeSingleChainLegacy() {
    sed -e 's/^ *single-chain-legacy/   disable-diversity-spreading/'
    sed -e 's/^ *disable-diversity-spreading/   diversity-spreading-workaround/'
    sed -e 's/^ *diversity-spreading-workaround/   csd-override/'
}

# Convert cp firewall entries for service acl
UpgradeFirewallCp () {
awk '
    # Check if the current line the pattern for firewall cp
    /^ *deny proto [0-9]* ports [0-9]*| *permit proto [0-9]* ports [0-9]*/ {
        $1 = " ipv4 " $1 " any"
        {print}
        sub(/ipv4/, "ipv6")
    }
    {print}
'
}

# Convert sw-retry to temporal-diversity
ChangeSwRetry() {
    sed -e 's/^ *sw-retry/   temporal-diversity/'
}

CheckAndSetMacAuthServerGroup () {
awk '
  BEGIN { aaaprofile = 0; }
  /^aaa profile / { aaaprofile = 1 }
   aaaprofile && /authentication-mac/ { mac_auth_found = 1 }
   aaaprofile && /mac-server-group/ { srvr_found = 1 }
   aaaprofile && /^!/ {
       if(mac_auth_found && !srvr_found) {
           print "   mac-server-group \"default\"";
       }
       mac_auth_found = 0;
       srvr_found = 0;
   }
      { print }
'
}

#For interference-immunity, map the string argument to an integer:
#Level-0-->0, Level-1-->1, Level-2-->2, Level-3-->3
#Level-4-->13, Level-5-->14
UpgradeInterferenceImmunity () {
awk '
    BEGIN { inrp = 0}
    # Check if the current line starts a radio profile.
    !inrp && (/^rf dot11a-radio-profile / || /^rf dot11g-radio-profile /) { 
        inrp = 1;
    }

    # If old argument is found, replace with mapped new value
    inrp && /^[ \t]*interference-immunity /{
        if ($2 == "Level-0") {
            print "   " $1 " 0"
            next
        }    
        else if ($2 == "Level-1") {
            print "   " $1 " 1"
            next
        }
        else if ($2 == "Level-2") {
            print "   " $1 " 2"
            next
        }
        else if ($2 == "Level-3") {
            print "   " $1 " 3"
            next
        }
        else if ($2 == "Level-4") {
            print "   " $1 " 13"
            next
        }
        else if ($2 == "Level-5") {
            print "   " $1 " 14"
            next
        }
    }

    /^!/ && inrp {
        inrp = 0;
    }

    { print }
'
}

UpgradeDisableArmWidsFunctions () {
awk '
    BEGIN { inrp = 0}
    # Check if the current line starts a radio profile.
    !inrp && (/^rf dot11a-radio-profile / || /^rf dot11g-radio-profile /) { 
        inrp = 1;
    }

    # If old argument is found, replace with mapped new value
    inrp && /^[ \t]*disable-arm-wids-functions/{
        print "   " $1 " ON"
        next
    }

    /^!/ && inrp {
        inrp = 0;
    }

    { print }
'
}

ChangeMgmtAuthMethod() {
awk '
    /^ssh mgmt-auth username\/password public-key/ {
        print "ssh mgmt-auth public-key"
        next
    }
    /^ssh mgmt-auth$/ {
        next
    }
    { print }
'
}

#Delete IPv6 RA conversion to unicast knob from virtual-AP
DeleteDisableRAtoUcast() {
awk '
    /disable-ra-mcast-to-ucast/ {
        next
    }
    { print }
'
}

ChangeHotspotConfig() {
awk '
    BEGIN {vap = 0; pname = 0}

    # check for line beginning with wlan hotspot-profile
    /^wlan hotspot-profile / {
        pname=$3
        print "wlan hotspot hs2-profile", pname;
        next
    }

    # check for line beginning with wlan advertisement-profile
    /^wlan advertisement-profile / {
        pname=$3
        print "wlan hotspot advertisement-profile", pname;
        next
    }

    # check for line beginning with wlan anqp-venue-name-profile
    /^wlan anqp-venue-name-profile / {
        pname=$3
        print "wlan hotspot anqp-venue-name-profile", pname;
        next
    }

    # check for line beginning with wlan anqp-nwk-auth-profile
    /^wlan anqp-nwk-auth-profile / {
        pname=$3
        print "wlan hotspot anqp-nwk-auth-profile", pname;
        next
    }

    # check for line beginning with wlan anqp-roam-cons-profile
    /^wlan anqp-roam-cons-profile / {
        pname=$3
        print "wlan hotspot anqp-roam-cons-profile", pname;
        next
    }


    # check for line beginning with wlan anqp-nai-realm-profile
    /^wlan anqp-nai-realm-profile / {
        pname=$3
        print "wlan hotspot anqp-nai-realm-profile", pname;
        next
    }

    # check for line beginning with wlan anqp-3gpp-nwk-profile
    /^wlan anqp-3gpp-nwk-profile / {
        pname=$3
        print "wlan hotspot anqp-3gpp-nwk-profile", pname;
        next
    }

    # check for line beginning with wlan anqp-ip-addr-avail-profile
    /^wlan anqp-ip-addr-avail-profile / {
        pname=$3
        print "wlan hotspot anqp-ip-addr-avail-profile", pname;
        next
    }

    # check for line beginning with wlan anqp-domain-name-profile
    /^wlan anqp-domain-name-profile / {
        pname=$3
        print "wlan hotspot anqp-domain-name-profile", pname;
        next
    }


    # check for line beginning with wlan h2qp-operator-friendly-name-profile
    /^wlan h2qp-operator-friendly-name-profile / {
        pname=$3
        print "wlan hotspot h2qp-operator-friendly-name-profile", pname;
        next
    }

    # check for line beginning with wlan h2qp-wan-metrics-profile
    /^wlan h2qp-wan-metrics-profile / {
        pname=$3
        print "wlan hotspot h2qp-wan-metrics-profile", pname;
        next
    }

    # check for line beginning with wlan h2qp-conn-capability-profile
    /^wlan h2qp-conn-capability-profile / {
        pname=$3
        print "wlan hotspot h2qp-conn-capability-profile", pname;
        next
    }

    # check for line beginning with wlan h2qp-op-cl-profile
    /^wlan h2qp-op-cl-profile / {
        pname=$3
        print "wlan hotspot h2qp-op-cl-profile", pname;
        next
    }

    # check for hotspot-profile added under virtual-ap
    /^wlan virtual-ap / {
        vap=1;
    }

    vap && /^ *hotspot-profile / {
        pname=$2;
        print "   hs2-profile ", pname;
        vap = 0;
        next
    }

    { print }
'
}

#Depricate "firewall clear-sessions-role-update"
DepricateFirewallClearSessionsRoleUpdate() {
awk '
    /firewall clear-sessions-role-update/ {
        next
    }
    { print }
'
}

# Citrix ALG:
SvcCitrix () {
awk '
  BEGIN                 {citrix_srv = 0}
  /^netservice svc-citrix tcp 2598/ {citrix_srv = 1}
  /^end$/ {
    if (!citrix_srv) {
        print "netservice svc-citrix tcp 2598";
        print "netservice svc-ica tcp 1494";
        print "ip access-list session citrix-acl";
        print " any any svc-citrix permit tos 46 dot1p-priority 6";
        print " any any svc-ica permit tos 46 dot1p-priority 6";
        print "!";
    }
  }
  {print}
'
}


# VMWare ALG:
SvcVmware () {
awk '
  BEGIN                 {vmware_srv = 0}
  /^netservice svc-pcoip-tcp tcp 50002/ {vmware_srv = 1}
  /^end$/ {
    if (!vmware_srv) {
        print "netservice svc-vmware-rdp tcp 3389";
        print "netservice svc-pcoip-tcp tcp 50002";
        print "netservice svc-pcoip-udp udp 50002";
        print "netservice svc-pcoip2-tcp tcp 4172";
        print "netservice svc-pcoip2-udp udp 4172";
        print "ip access-list session vmware-acl";
        print " any any svc-vmware-rdp permit tos 46 dot1p-priority 6";
        print " any any svc-pcoip-tcp permit tos 46 dot1p-priority 6";
        print " any any svc-pcoip-udp permit tos 46 dot1p-priority 6";
        print " any any svc-pcoip2-tcp permit tos 46 dot1p-priority 6";
        print " any any svc-pcoip2-udp permit tos 46 dot1p-priority 6";
        print "!"
    }
  }
  {print}
'
}

# PEFV_VNC: 
PEFV_VNC () {
awk '
  BEGIN                 {vnc = 0}
  /^netservice vnc tcp 5900 5905/ {vnc = 1}
  /^end$/ {
    if (!vnc) {
        print "netservice vnc tcp 5900 5905";
        print "!"
    }
  }
  {print}
'
}

# PEFV_Web: 
PEFV_Web () {
awk '
  BEGIN                 {web = 0}
  /^netservice web tcp list \"80 443\"/ {web = 1}
  /^end$/ {
    if (!web) {
        print "netservice web tcp list \"80 443\"";
        print "!"
    }
  }
  {print}
'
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

cat $IN_FILE |
    UpgradeV6Control |
    UpgradeV6APACL |
    UpdateAPRole |
    CheckVIAinUse |
    SvcCitrix |
    SvcVmware |
    PEFV_VNC |
    PEFV_Web |
    ARMKey |
    UpgradeFirewallCp |
    ChangeSwRetry |
    CheckAndSetMacAuthServerGroup |
    ChangeSingleChainLegacy |
    UpgradeInterferenceImmunity |
    UpgradeDisableArmWidsFunctions |
    ChangeMgmtAuthMethod |
    DeleteDisableRAtoUcast |
    DepricateFirewallClearSessionsRoleUpdate |
    /mswitch/bin/config_upgrade_filter_wms_legacy.sh |
    ChangeHotspotConfig |
    ChangeQueryRspLenLimit |
cat > $OUT_FILE
