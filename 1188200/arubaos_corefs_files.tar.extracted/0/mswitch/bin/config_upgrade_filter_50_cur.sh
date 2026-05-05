#!/bin/sh

#
# 5.0 to current upgrade
#

IN_FILE=$1
OUT_FILE=$2


# Remove WMS APSTA Threshold config to allow the new separate AP and STA parameters to both be set to default 0 values.
UpgradeWMSAPSTAThreshold () {
awk '
    BEGIN {wms_local_system_prof = 0}
    (/^ids wms-local-system-profile/) { 
        wms_local_system_prof = 1 
    }
    
    (wms_local_system_prof && /max-threshold/) { 
        next
    }
    
    (wms_local_system_prof && /^!/) {
      wms_local_system_prof=0;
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
        
    BEGIN {master = 1}
    /^masterip/ && !(/^masterip 0.0.0.0/) {master = 0}
    /^end$/ {
        if (master) {
            printf "rf arm-rf-domain-profile\n";
            printf "   arm-rf-domain-key \"%s\"\n", KEY;
            print "!";
        }
    }
    {print}
    '
   rm /tmp/arm
}


# Change wireless-containment command from true/false to enum
ChangeWirelessContainment () {
awk '
    BEGIN		{in_gen_prof = 0}
        # Check if the current line starts the ids general profile.
        /^ids general-profile /   {in_gen_prof = 1}

        # Check if the current line ends the ids general profile.
        /^!/         {in_gen_prof = 0}


        # If the current line is inside an ids general profile and contains a wireless containment command, 
        #sub old wireless containment commands for equivalent new
        in_gen_prof && /wireless-containment/{
            sub(/^[ \t]*wireless-containment$/, "   wireless-containment \"deauth-only\"")
            sub(/^[ \t]*no wireless-containment$/, "   wireless-containment \"none\"")
        }

        # Always print the current line.
        {print}
'
}

# Add logging level commands if they dont already exist.
AddIDSLoggingLevel() {
awk '
    BEGIN           		{sub_cat_ids = 0; sub_cat_ids_ap = 0}

        #Look for the commands and set flag if found
        /^logging level warnings security subcat ids/         {sub_cat_ids = 1}
        /^logging level warnings security subcat ids-ap/      {sub_cat_ids_ap = 1}

        #At the end of the config file, add the logging level commands if they were not in the config file
        /^end$/ {
            if (!sub_cat_ids) {
                print "logging level warnings security subcat ids";
            }  
            if (!sub_cat_ids_ap) {
                print "logging level warnings security subcat ids-ap";
            }
	    }
        
        # Always print the current line.
        {print}
'
}

# Change general persistent-known-interfering command to general persistent-neighbor
ChangePersistentNeighbor () {
awk '
    BEGIN		{in_wms_prof = 0}
        # Check if the current line starts the wms general profile.
        /^wms$/   {in_wms_prof = 1}

        # Check if the current line ends the wms general profile.
        /^!/         {in_wms_prof = 0}

        
        # If the current line is inside the wms profile and contains the general persistent-known-interfering command, 
        #sub for general persistent-neighbor
        in_wms_prof && /general persistent-known-interfering/{
            sub(/^[ \t]*general persistent-known-interfering/, " general persistent-neighbor")
        }

        # Always print the current line.
        {print}
'
}


# Convert voip prioritization to voice prioritization
ChangeVoIPConfig() {
    sed -e 's/voip prioritization/voice prioritization/'
    sed -e 's/voip rtcp-inactivity/voice rtcp-inactivity/'
    sed -e 's/voip sip-midcall-req-timeout/voice sip-midcall-req-timeout/'
}

# Copy CPSec config if defined. If not defined, turn it OFF explicitly
CopyCPSecConfigORTurnOFF() {
    awk 'BEGIN {cpsec_prof_once_defined = 0; cpsec_prof_active=0; cpsec_defined = 0; cpsec_prof_processed = 0}
        # Check if CPSec Profile is already defined.
        /^[ \t]*control-plane-security$/ {cpsec_prof_once_defined = 1; cpsec_prof_active = 1;}
        # Check if CPSec is already defined
        /^[ \t]*cpsec-enable$/ {cpsec_defined = 1}
        # if profile end reached, then indicate that profile is processed
        /^[ \t]*![ \t]*$/ {
            if(cpsec_prof_active) {
                cpsec_prof_processed = 1;
            }
        } 

        {if(cpsec_prof_active && !cpsec_prof_processed) {
            # Remove "no cpsec-enable" because that makes no sense in 5.0 where CPSec is OFF by default
            gsub(/^[ \t]*no[ \t]*cpsec-enable$/, "");

            # If CPSec is explicitly enabled in 5.0, then we need to remove that line because in 6.0 it is ON by default
            gsub(/^[ \t]*cpsec-enable$/, "");
        }}

        # this will be executed only when ! is reached after cpsec profile
        {if(cpsec_prof_processed && cpsec_prof_active) {
            if(!cpsec_defined){
                print "   no cpsec-enable"; 
            }
            cpsec_prof_active=0;
        }}

        # Print the current line except for the last one which should
        # just be "end"
        ! /^end/ {print}

        END{
            # If CPSec is not defined in 5.0, means it is OFF, so we will have to explicitly put "no cpsec-enable" in 6.0
            if(cpsec_prof_once_defined && !cpsec_defined) {
                gsub(/^[ \t]*control-plane-security$/, "control-plane-security\n   no cpsec-enable");
            }
            if(!cpsec_prof_once_defined) {
                # Technically we should never reach here.
                if(!cpsec_defined){
                    print "";
                    print "control-plane-security";
                    print "   no cpsec-enable";
                    print "!";
                    print "";
                }
            }
            print "end";
        }
    '
}

# The command for IPv6 ACL's has changed from:
# ipv6 access-list session acl
#   any any any permit
# !
#
# to:
# ip access-list session acl
#   ipv6 any any any permit
# !
#
# To reference the previous ACL in a user role, use "session-acl"
# instead of "ipv6 session-acl".
ConvertIPv6ACL () {
awk '
  BEGIN		{ acl = 0; role = 0; network = 0}
  /^[ \t]*ipv6 access-list session /	{acl = 1}
  /^.* network /	{network = 1}
  /^[ \t]*user-role /	{role = 1}
  /^!/		{acl = 0; role = 0; network = 0}
  acl && !network {
    sub(/^[ \t]*ipv6 /, "ip ") || sub(/^/," ipv6")
  }
  acl && network {
    printf(" ipv6 ")
    for (i = 1; i <= NF; i++) {
      if ($i ~ /network/) {
        subnet = i + 1
        mask = i + 2
        prefix = 0
        for (j = 1; j <= length($mask); j++) {
          value = substr($mask, j, 1)
          if (value ~ /f/) {
            prefix += 4
          } else if (value ~ /e/) {
            prefix += 3
          } else if (value ~ /c/) {
            prefix += 2
          } else if (value ~ /8/) {
            prefix += 1
          }
        }
        printf(" network %s/%d", $subnet, prefix)
        i += 2
      } else {
        printf(" %s", $i)
      }
    }
    printf("\n")
  }
  role {
    sub(/^[ \t]*ipv6 session-acl /, " session-acl ")
  }
  !acl || !network {
    print
  }
  network {
    network = 0
  }
'
}

# If the validuser ACL has a permit all rule, add a rule just above to
# deny traffice from 169.254.x.x
ValidUserACL169 () {
awk '
  BEGIN           		{validuser = 0; allowall = 0}
  /^[ ]*ip access-list session validuser[ ]*$/         {validuser = 1}
  /^[ ]*any any any permit[ ]*$/    {allowall = 1}
  /^[ ]*![ ]*$/		{validuser = 0; allowall = 0}
  validuser && allowall {
    validuser = 0;
    allowall = 0;
    print "  network 169.254.0.0 255.255.0.0 any any deny"
    print
    next
  }
  {print}
'
}

# Change keyword controller to server in VIA connection profile
UpgradeVIAConnectionProfile () {
awk '
    BEGIN  {in_via_connection_prof = 0}
        # Check if the current line starts the VIA connection profile.
        /^aaa authentication via connection-profile/   {in_via_connection_prof = 1}

        # Check if the current line ends the VIA connection profile.
        /^!/ {in_via_connection_prof = 0}

        in_via_connection_prof {
            sub(/controller addr /, "server addr ")
        }

        # Always print the current line.
        {print}
'
}

# If the validuser ACL has a permit all rule for IPv4, but not IPv6,
# add one for IPv6.
ValidUserACLIPv6 () {
awk '
  BEGIN           		{start = 0; end = 0; v4 = 0; v6 = 0}
  # Find the start of the validuser ACL.
  /^[ ]*ip access-list session validuser[ ]*$/         {start = 1}
  # Find the permit all rule for IPv4.
  /^[ ]*any any any permit[ ]*$/    {v4 = 1}
  # Find the rule for all IPv6.
  /^[ ]*ipv6 [ ]*any any any/    {v6 = 1}
  # Find the end of the configuration block.
  /^[ ]*![ ]*$/		{end = 1}
  # If at the end of the validuser ACL block (start && end), and there
  # is a permit all rule for IPv6, but no all rule for IPv6, add the
  # permit all rule for IPv6.
  start && end && v4 && !v6 {
    print "  ipv6 any any any permit"
  }
  # At the end of a configuration block, reset the variables.
  end {
    start = 0
    end = 0
    v4 = 0
    v6 = 0
  }
  {print}
'
}

# The command masterip now has word "interface" before "vlan" or "uplink"
# so
# masterip 1.2.3.4 psk abcdabcdabcdabcd vlan 10
#
# becomes
#
# masterip 1.2.3.4 psk abcdabcdabcdabcd interface vlan 10

masteripUpgradeInsertWordInterface () {
awk '
  BEGIN {masterip = 0; interface = 0}
  /^[ \t]*masterip / {masterip = 1}
  /^[ \t]*masterip[ A-Za-z0-9._:;<>,?]* interface / {interface = 1}
  {if (masterip && !interface) {
    gsub("vlan", "interface vlan") || gsub("uplink", "interface uplink")
   }}
   {masterip = 0; interface = 0;}
   {print}
   '
}

# If any Valid SSIDs were configured, enable detect-valid-ssid-misuse in that profile
validSSIDMisuse () {
awk '
    BEGIN		{in_unauth_prof = 0; misuse_enabled = 0}
        # Check if the current line starts the ids unauthorized-device-profile
        /^ids unauthorized-device-profile /   {in_unauth_prof = 1}

        # Check if the current line ends the profile
        /^!/         {in_unauth_prof = 0; misuse_enabled = 0}


        # If the current line is inside an ids unauthorized-device-profile and 
        #valid SSIDs are added, enable detect-valid-ssid-misuse
        in_unauth_prof && !misuse_enabled && /^[ \t]*valid-and-protected-ssid/{
            print "   detect-valid-ssid-misuse";
            misuse_enabled = 1;
        }

        # Always print the current line.
        {print}
'
}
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
 
# Convert the following remote logging commands 
#
# logging x.x.x.x user => logging x.x.x.x type user
#
# logging x.x.x.x user local0 => logging x.x.x.x type user facility local0
#         
ChangeRemoteLogType () {
awk '
    BEGIN {apdbg = 0; netwk = 0; secty = 0; usr = 0; 
           usrdb = 0; wiles = 0; sytm = 0; localv = 0;}
    /^logging [ 0-9.]* ap-debug+/ {apdbg = 1}
    /^logging [ 0-9.]* network+/  {netwk = 1}
    /^logging [ 0-9.]* security+/ {secty = 1}
    /^logging [ 0-9.]* user-debug+/ {usrdb = 1}
    /^logging [ 0-9.]* user+/    {usr = 1}
    /^logging [ 0-9.]* wireless+/ {wiles = 1} 
    /^logging [ 0-9.]* system+/ {sytm = 1}
    /^logging [ 0-9.]* [a-z-]* local[0-7]$/ {localv = 1}
    {
        if (apdbg) {
            if (localv) {
                gsub("ap-debug", "type ap-debug facility")
            } else {
                gsub("ap-debug", "type ap-debug")
            }
        } else if (netwk) {
            if (localv) {
                gsub("network", "type network facility")
            } else {
                gsub("network", "type network")
            }
        } else if (secty) {
            if (localv) {
                gsub("security", "type security facility")
            } else {
                gsub("security", "type security")
            }
        } else if (usrdb) {
            if (localv) {
                gsub("user-debug", "type user-debug facility")
            } else {
                gsub("user-debug", "type user-debug")
            }
        } else if (usr) {
            if (localv) {
                gsub("user", "type user facility")
            } else {
                gsub("user", "type user")
            }
        } else if (wiles) {
            if (localv) {
                gsub("wireless", "type wireless facility")
            } else {
                gsub("wireless", "type wireless")
            }
        } else if (sytm) {
            if (localv) {
                gsub("system", "type system facility")
            } else {
                gsub("system", "type system")
            }
        }
    }
    {apdbg = 0; netwk = 0; secty = 0; usr = 0; usrdb = 0; wiles = 0; sytm = 0;
        localv = 0;}
    {print}
'
}

# Convert single-chain-legacy to csd-override 
ChangeSingleChainLegacy() {
    sed -e 's/^ *single-chain-legacy/   csd-override/'
}

# Convert legacy noise floor to channel-quality equivalent
NoiseToQuality() {
    awk ' /^ *noise-threshold/  { $2=int(100-(85-$2)*3.125); printf " "; } { print }' |
    sed -e 's/^ *noise-threshold/   channel-quality-threshold/' |
    sed -e 's/^ *noise-wait-time/   channel-quality-wait-time/'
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

#Depricate "firewall clear-sessions-role-update"
DepricateFirewallClearSessionsRoleUpdate() {
awk '
    /firewall clear-sessions-role-update/ {
        next
    }
    { print }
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

# PEFV_Enable: 
PEFV_Enable () {
awk '
  BEGIN                 {pefv_enable = 0}
  /^firewall-visibility/ {pefv_enable = 1}
  /^end$/ {
    if (!pefv_enable) {
        print "firewall-visibility";
        print "!"
    }
  }
  {print}
'
}

# If the image is downgraded from 6.2 to older, save config
# and back to 6.2, this important config vanishes. See bug 71305 
AddPapiServicesToControlAcl() {
awk '
    (/^ip access-list session v6-control/) {
        { print }
        print "  ipv6 any any svc-papi permit"
        print "  ipv6 any any svc-sec-papi permit"
        next
    }
    /^ip access-list session control/ {
        { print }
        print "  any any svc-papi permit"
        print "  any any svc-sec-papi permit"
        next
    }
    { print }
'
}

# Upgrade CP auth protocol changes
UpgradeCPAuthProtocol () {
awk '
BEGIN   { cpauth = 0 }
    (/^aaa authentication captive-portal/) {
        cpauth = 1;
    }
    (cpauth && /use-chap/) {
        print "    auth-protocol chap"
        next
    }
    (cpauth && /^!/) {
      cpauth=0;
    }
    { print }
'
}

# Define wmm-be-dscp defaults
UpgradeWmmDscpConfig () {
awk '
    BEGIN {ssid_prof = 0; dscp = 0}
    /^wlan ssid-profile / { ssid_prof = 1 }
    ssid_prof && /wmm-be-dscp/ { be_dscp = 1}
    ssid_prof && /wmm-vo-dscp/ { vo_dscp = 1}
    ssid_prof && /wmm-vi-dscp/ { vi_dscp = 1}
    ssid_prof && /wmm-bk-dscp/ { bk_dscp = 1}
    ssid_prof && /^!/ {
         if (!be_dscp) {
            print "   wmm-be-dscp 24";
         }
         if (!bk_dscp) {
            print "   wmm-bk-dscp 8";
         }
         if (!vi_dscp) {
            print "   wmm-vi-dscp 40";
         }
         if (!vo_dscp) {
            print "   wmm-vo-dscp 56";
         }
         be_dscp = 0;
         bk_dscp = 0;
         vi_dscp = 0;
         vo_dscp = 0;
         ssid_prof = 0;
    }
    {print}
'
}

# Convert rtls ip-addr to ip-or-dns
RTLSUpdate() {
    sed -e 's/^ *aeroscout-rtls-server ip-addr/   aeroscout-rtls-server ip-or-dns/' |
    sed -e 's/^ *rtls-server ip-addr/   rtls-server ip-or-dns/'
}

# Remove pool keyword
VlanNameUpdate() {
    sed -e 's/^\(vlan-name [^ ][^ ]*\) pool/\1/'
}

# Add DEFAULT rules to logon-control and v6-logon-control Bug 77483, 79029
Firewall_Ruleset_Add_Default () {
awk '
    BEGIN  {netdest6_found = 0; logon_control = 0 ; v6_logon_control = 0 ; validuser4 = 0; validuser6 = 0 }

    (/^netdestination6 ipv6-reserved-range/) {netdest6_found = 1}
    
    (/^ip access-list session validuser/) {validuser4 = 1 ; validuser6 = 1 }
    
    validuser4 && !netdest6_found {
        print "netdestination6 ipv6-reserved-range";
        print "  invert";
        print "  network 2000::/3";
        print "!";
        netdest6_found = 1;
    }

    validuser4 && ((/^[ ]*any any any[ ]*permit/) || (/^!$/)) {
        validuser4 = 0;
        print "  network 127.0.0.0 255.0.0.0 any any  deny"
        print "  network 224.0.0.0 240.0.0.0 any any  deny"
        print "  host 255.255.255.255 any any  deny" 
        print "  network 240.0.0.0 240.0.0.0 any any  deny" 
	    if ($0 !~ /^!$/) {
       	    print
       	    next    
	    }
    }

    validuser6 && ((/^[ ]*ipv6[ ]*any any any[ ]*permit/) || (/^!$/)){
        validuser6 = 0;
        print "  ipv6 host fe80:: any any  deny" 
        print "  ipv6 network fc00::/7 any any  permit" 
        print "  ipv6 network fe80::/64 any any  permit" 
        print "  ipv6  alias ipv6-reserved-range any any  deny" 
        print
        next    
    }

    (/^ip access-list session logon-control/) { logon_control = 1}
    logon_control && (/^!$/) {
        print "  any network 169.254.0.0 255.255.0.0 any  deny" ; 
        print "  any network 240.0.0.0 240.0.0.0 any  deny";
        logon_control = 0;
    }

    (/^ip access-list session v6-logon-control/) { v6_logon_control = 1}

    v6_logon_control && (/^!$/) {
        print "  ipv6 any network fc00::/7 any  permit" 
        print "  ipv6 any network fe80::/64 any  permit" 
        print "  ipv6 any alias ipv6-reserved-range any deny"
        v6_logon_control = 0;
    }

    {print}

'
}

MobilityHatUpdate() {
awk '
    /^   hat / {
        print $1, $5
    }
    /^   hat / {
        if (NF > 2) {
            next
        }
    }

    {print}
'
}

MobilityHatUpdate64() {
    VAR=0;
    VAR=`grep "no ip mobile proxy auth-sta-roam-only" $IN_FILE | wc -l` ;

    if [ $VAR -eq 1 ];
    then
	awk '   /^   hat / {        print $1, $5 ; sub(/hat/,
		"anchor");} /^   hat / {        if (NF > 2) {            next
	    } }    {print}'
    else
	awk '   /^   hat / {        print $1, $5 ;} /^   hat / {
	    if (NF > 2) {            next        } }    {print}'
    fi
}

# New packet-capture CLI
PacketCaptureUpdate() {
    awk '
    /^packet-capture-defaults tcp/ {
        if(NF > 3) {
            pref = "packet-capture-defaults controlpath ";
            tcp = $3; udp = $5; sysmsg = $7; other = $9; 

            if(index(tcp, "disable")) tcp = NULL;
            else tcp = pref "tcp " tcp "\n";

            if(index(udp, "disable")) udp = NULL;
            else udp = pref "udp " udp "\n";
            
            if(index(sysmsg, "disable")) sysmsg = NULL;
            else sysmsg = pref "sysmsg " sysmsg "\n";
            
            if(index(other, "disable")) other = NULL;
            else other = pref "other\n";
            
            $0 = tcp udp sysmsg other
        }
    }
    /^firewall session-mirror-destination ip-address/ {
        gsub(/^firewall session-mirror-destination/, "packet-capture-defaults destination");
    }
    /^firewall session-mirror-destination port/ {
        gsub(/^firewall session-mirror-destination port/, "packet-capture-defaults destination interface");
    }
    /^firewall session-mirror-ipsec/ {
        gsub("peer ", "");
        gsub(/^firewall session-mirror-ipsec/, "packet-capture-defaults datapath ipsec");
    }
    {print}
    '
}

# Lync ALG:
SvcLync () {
awk '
  BEGIN                 {lync_srv = 0}
  /^netservice svc-sips tcp 5061/ {lync_srv = 1}
  /^end$/ {
    if (!lync_srv) {
        print "netservice svc-sips tcp 5061";
        print "!";
    }
  }
  {print}
'
}

# Lync ALG:
AclLync () {
awk '
  BEGIN                 {lync_acl = 0}
  /^ip access-list session lync-acl/ {lync_acl = 1}
  /^end$/ {
    if (!lync_acl) {
        print "ip access-list session lync-acl";
        print " any any svc-sips permit queue high";
        print "!";
    }
  }
  {print}
'
}

# Convert lync-acl to skype4b-acl:
ChangeLyncAlcToSkype4b() {
    sed -e 's/^ip access-list session lync-acl/ip access-list session skype4b-acl/' |
    sed -e 's/^ *access-list session lync-acl/  access-list session skype4b-acl/'
}

#For setting AP A-MPDU spacing default value to 0
UpgradeAMPDUSpacing () {
    sed -e 's/min-mpdu-start-spacing [0.25]*[.25]*[0.5]*[.5]*[1-9]*$/min-mpdu-start-spacing 0/'
}

RemoveSecondaryServer() {
    sed -e '/^mgmt-server/s/secondary-server.*//'
}

# Detect type of mgmt-server and if it does not have a profile attached, append
# the type specific default-profile, if type is xc change the string to ale
AppendDefaultMgmtProfile () {
awk '
/^mgmt-server type amp/ && !/profile/ {print $0, "profile default-amp";next}
/^mgmt-server type xc/ && !/profile/ {sub(/xc/,"ale");print $0, "profile default-ale";next}
{ print }
'
}

CPDOSBwm() {
#auth
awk '
/^firewall cp-bandwidth-contract auth/ {
    bpsrate = $4
    ppsrate = int((bpsrate*1000000)/(256*8))
    if (ppsrate > 65535) {
        ppsrate = 65535
    }
    gsub($4, ppsrate)
}
/^firewall cp-bandwidth-contract route/ {
    bpsrate = $4
    ppsrate = int((bpsrate*1000000)/(256*8))
    if (ppsrate > 65535) {
        ppsrate = 65535
    }
    gsub($4, ppsrate)
}
/^firewall cp-bandwidth-contract sessmirr/ {
    bpsrate = $4
    ppsrate = int((bpsrate*1000000)/(256*8))
    if (ppsrate > 65535) {
        ppsrate = 65535
    }
    gsub($4, ppsrate)
}
/^firewall cp-bandwidth-contract trusted-mcast/ {
    bpsrate = $4
    ppsrate = int((bpsrate*1000000)/(256*8))
    if (ppsrate > 65535) {
        ppsrate = 65535
    }
    gsub($4, ppsrate)
}
/^firewall cp-bandwidth-contract trusted-ucast/ {
    bpsrate = $4
    ppsrate = int((bpsrate*1000000)/(256*8))
    if (ppsrate > 65535) {
        ppsrate = 65535
    }
    gsub($4, ppsrate)
}
/^firewall cp-bandwidth-contract untrusted-mcast/ {
    bpsrate = $4
    ppsrate = int((bpsrate*1000000)/(256*8))
    if (ppsrate > 65535) {
        ppsrate = 65535
    }
    gsub($4, ppsrate)
}
/^firewall cp-bandwidth-contract untrusted-ucast/ {
    bpsrate = $4
    ppsrate = int((bpsrate*1000000)/(256*8))
    if (ppsrate > 65535) {
        ppsrate = 65535
    }
    gsub($4, ppsrate)
}
{print}
'
}

WebServer() {
    awk '

           /^web-server/ {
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
    ChangeWirelessContainment |
    /mswitch/bin/config_upgrade_filter_ids_predefined_prof.sh |
    AddIDSLoggingLevel |
    ChangePersistentNeighbor |
    ChangeVoIPConfig |
    ConvertIPv6ACL |
    CopyCPSecConfigORTurnOFF |
    ValidUserACL169 |
    UpgradeVIAConnectionProfile |
    ValidUserACLIPv6 |
    masteripUpgradeInsertWordInterface |
    validSSIDMisuse |
    UpgradeCaptivePortalV6 |
    UpdateUserGuestLogonRole |
    RemoveIPv6FirewallEnable |
    DefaultEAPTerminationSettings |
    UpgradeV6Control |
    UpgradeV6APACL |
    UpdateAPRole |
    CheckVIAinUse |
    ChangeRemoteLogType |
    SvcCitrix |
    SvcVmware |
    PEFV_VNC |
    PEFV_Web |
    PEFV_Enable |
    UpgradeCPAuthProtocol |
    NoiseToQuality |
    ARMKey |
    CheckAndSetMacAuthServerGroup |
    ChangeSingleChainLegacy |
    UpgradeInterferenceImmunity |
    UpgradeDisableArmWidsFunctions |
    ChangeMgmtAuthMethod |
    DepricateFirewallClearSessionsRoleUpdate |
    AddPapiServicesToControlAcl |
    UpgradeWmmDscpConfig |
    RTLSUpdate |
    VlanNameUpdate |
    Firewall_Ruleset_Add_Default |
    /mswitch/bin/config_upgrade_filter_wms_legacy.sh |
    MobilityHatUpdate64 |
	SvcLync |
	AclLync |
    ChangeLyncAlcToSkype4b |
    PacketCaptureUpdate |
    UpgradeAMPDUSpacing |
    RemoveSecondaryServer |
    AppendDefaultMgmtProfile |
    CPDOSBwm |
    UpgradeWMSAPSTAThreshold |
    WebServer |
    RenameSvcWeb |
    UpgradeSessACL |
    /mswitch/bin/config_upgrade_filter_arm_split.sh |
    AAATacacsAct |
cat > $OUT_FILE
