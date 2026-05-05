#!/bin/sh

#
# 6.0 to current upgrade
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
 
# Remove spectrum-band from rf spectrum profile.
# Convert 5ghz-lower/middle/upper to 5ghz in spectrum local-override profile
RemoveSpectrumBand () {
    sed -e '/^ *spectrum-band/d' -e 's/spectrum-band 5ghz-.*/spectrum-band 5ghz/'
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

#Delete IPv6 RA conversion to unicast knob from virtual-AP
DeleteDisableRAtoUcast() {
awk '
    /disable-ra-mcast-to-ucast/ {
        next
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


# SeparateHandoverTriggerProfile:
SeparateHandoverTriggerProfile() {
awk '
  BEGIN   { dot11kp = 0; htrig = 0; hthresh = 0; pname = 0}

  # check for the line beginning with "wlan dot11k-profile"
  # copy the profile name in pname
  /^wlan dot11k-profile/ {
      pname=$3;
      dot11kp=1;
  }

  # check for the line containing "handover-trigger"
  dot11kp && /^ *handover-trigger/ {
      htrig=1;
      # Delete handover-trigger from configuration
      next;
  }

  # check for the line containing "handover-threshold"
  # copy the value of the threshold
  dot11kp && /^ *handover-threshold/ {
      value=$2;
      hthresh=1;
      # Delete handover-threshold from configuration
      next;
  }

  # add the new handover-trigger-profile 
  dot11kp && /^!/ {
      dot11kp=0;
      print "!";

      # create the handover-trigger-profile
      if ((htrig == 1) || (hthresh == 1)) {
          print "wlan handover-trigger-profile", pname;

          # if handover-trigger was enabled, add a line for that
          if (htrig == 1) {
              print "   handover-trigger";
              htrig=0;
          }

          # if handover-threshold was present, add that line 
          if (hthresh == 1) {
              print "   handover-threshold", value;
              hthresh=0;
          }
          print "!";

          # Add the new handover-trigger-profile to the dot11k-profile
          # of the same name if the name is different from "default"
          if (pname !~ /"default"/) {
              print "wlan dot11k-profile", pname, "handover-trigger-profile", pname;
          }
      }
  }


# Always print the current line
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

# Enabling RTPA by default:
VoiceRTPA () {
awk '
  BEGIN                      {rtpa = 0; rtpa_config = 0}
  /^voice real-time-config/  {rtpa = 1}
  /^ *config-enable/         {rtpa_config = 1}
  /^end$/ {
    if (rtpa && rtpa_config) {
        print "voice real-time-config";
        print "!";
    } else if (rtpa && !rtpa_config) {
        print "voice real-time-config";
        print "   no config-enable";
        print "!";
    }
  }
  {print}
'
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

PhoneHome() {
    awk '
    BEGIN {non_fips = 1; phm_enable = 0; phm_auto_report = 0}

    /^fips enable/ {
        non_fips = 0
    }

# If phonehome is explicitly enabled in 6.3, then we need to remove that. As in 6.4 phonehome and auto-report are enable by default       
    non_fips && /^phonehome enable/ {
        gsub(/^phonehome enable/, "");
    }
    non_fips && /^phonehome auto-report/ {
        gsub(/^phonehome auto-report/, "");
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
    RemoveSpectrumBand |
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
    DeleteDisableRAtoUcast |
    UpgradeDisableArmWidsFunctions |
    ChangeMgmtAuthMethod |
    SeparateHandoverTriggerProfile |
    DepricateFirewallClearSessionsRoleUpdate |
    AddPapiServicesToControlAcl |
    UpgradeWmmDscpConfig |
    RTLSUpdate |
    VlanNameUpdate |
    Firewall_Ruleset_Add_Default |
    /mswitch/bin/config_upgrade_filter_wms_legacy.sh |
    MobilityHatUpdate |
    SvcLync |
    AclLync |
    ChangeLyncAlcToSkype4b |
    VoiceRTPA |
    PacketCaptureUpdate |
    UpgradeAMPDUSpacing |
    RemoveSecondaryServer |
    AppendDefaultMgmtProfile |
    CPDOSBwm |
    UpgradeWMSAPSTAThreshold |
# Keeping phonhome disable by default. It will require to re-enable it after some more tweaks
#    PhoneHome |
    WebServer |
    RenameSvcWeb |
    UpgradeSessACL |
    /mswitch/bin/config_upgrade_filter_arm_split.sh |
    AAATacacsAct |
cat > $OUT_FILE
