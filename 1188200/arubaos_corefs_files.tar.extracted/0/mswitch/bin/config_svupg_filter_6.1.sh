#!/bin/sh

#
# 6.1 same version upgrade
#

IN_FILE=$1
OUT_FILE=$2

# Define Captiveportal6 ACL's
UpgradeCaptivePortalV6 () {
awk '
    BEGIN {captiveportal6 = 0; session_acl = 0}
    /^ip access-list session / { session_acl = 1 }
    /^ip access-list session captiveportal6$/ {captiveportal6 = 1}
    session_acl && /^user-role / {
         if (!captiveportal6) {
            print "ip access-list session captiveportal6";
            print " ipv6 user alias controller6 svc-https captive";
            print " ipv6 user any svc-http captive";
            print " ipv6 user any svc-https captive";
            print " ipv6 user any svc-http-proxy1 captive";
            print " ipv6 user any svc-http-proxy2 captive";
            print " ipv6 user any svc-http-proxy3 captive";
            print "!";
            captiveportal6 = 1;
         }
    }
    {print}
'
}

UpdateUserGuestLogonRole () {
awk '
   BEGIN { user = 0; guest = 0; user_captive = 0;  guest_captive = 0 }
    /^user-role logon$/ {user = 1}
    user && /^ access-list session captiveportal6$/ { user_captive = 1 }
    user && /^ session-acl captiveportal6$/ { user_captive = 1 }
    user &&  !user_captive && /^!/ {
        user = 0;
        print " access-list session captiveportal6";
    }     
    /^user-role guest-logon$/ { guest = 1 }
    guest && /^ access-list session captiveportal6$/ { guest_captive = 1 }
    guest && /^ session-acl captiveportal6$/ { guest_captive = 1 }
    guest && !guest_captive && /^!/ {
        guest = 0;
        print " access-list session v6-logon-control";
        print " access-list session captiveportal6";
    }
    {print}
'
}

RemoveIPv6FirewallEnable () {
sed -e '/^ipv6 firewall enable$/ d' 
}
    
# Add a new acl for ipv6 ra guard
RaGuardACL () {
awk '
  BEGIN                 {ra_guard_acl = 0}
  /^ip access-list session ra-guard$/ {ra_guard_acl = 1}
  /^end$/ {
    if (!ra_guard_acl) {
        print "ip access-list session ra-guard";
        print "  ipv6  user any icmpv6 rtr-adv  deny";
        print "!";
    }
  }
  {print}
'
}

# Default EAP termination settings
DefaultEAPTerminationSettings () {
awk '
   BEGIN { dot1xprofile = 0; term_on = 0; set_defaults = 1; }
    /^aaa authentication dot1x/ {dot1xprofile = 1}
    dot1xprofile && /termination enable$/ { term_on = 1 }
    dot1xprofile && /termination eap-type / { set_defaults = 0; }
    dot1xprofile && /termination inner-eap-type / { set_defaults = 0; }
    dot1xprofile && /^!/ {
        if (term_on && set_defaults) {
          print "   termination eap-type eap-peap";
          print "   termination inner-eap-type eap-mschapv2";
        }
        dot1xprofile = 0;
        term_on = 0;
        set_defaults = 1;
    }     
    {print}
'
}

# Check whether the Via was already in use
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

# Remove spectrum-band from rf spectrum profile.
# Convert 5ghz-lower/middle/upper to 5ghz in spectrum local-override profile
RemoveSpectrumBand () {
    sed -e '/^ *spectrum-band/d' -e 's/spectrum-band 5ghz-.*/spectrum-band 5ghz/'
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
        print "!";
    }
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

# Convert single-chain-legacy to csd-override 
ChangeSingleChainLegacy() {
    sed -e 's/^ *single-chain-legacy/   csd-override/'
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

#Delete IPv6 RA conversion to unicast knob from virtual-AP
DeleteDisableRAtoUcast() {
awk '
    /disable-ra-mcast-to-ucast/ {
        next
    }
    { print }
'
}

cat $IN_FILE |
    UpgradeCaptivePortalV6 |
    UpdateUserGuestLogonRole |
    RemoveIPv6FirewallEnable |
    RaGuardACL |
    DefaultEAPTerminationSettings |
    CheckVIAinUse |
    RemoveSpectrumBand |
    SvcCitrix |
    SvcVmware |
    ChangeSwRetry |
    CheckAndSetMacAuthServerGroup |
    ChangeSingleChainLegacy |
    UpgradeInterferenceImmunity |
    DeleteDisableRAtoUcast |
    /mswitch/bin/config_upgrade_filter_wms_legacy.sh |
cat > $OUT_FILE
