#!/bin/sh

#
# 3.4 to 3.x upgrade: fixes profiles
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

# Add the svc-sec-papi netservice to the end of the netservice list,
# if it doesn't already exist.
SvcSecPapi() {
awk '
  BEGIN           		{netsrv = 0; secpapisrv = 0}
  /^netservice/         {netsrv = 1}
  /^netservice svc-sec-papi udp 8209/ {secpapisrv = 1}
  netsrv && !/^netservice/ 	{
  	netsrv = 0;
	if (!secpapisrv) {
		print "netservice svc-sec-papi udp 8209"; 
	}
  }
  {print}
'
}

# Add a rule to permit svc-sec-papi traffic, if it doesn't already
# exist, to the ACL "control".
SecPapiACL () {
awk '
  BEGIN           		{acl = 0; secpapi = 0}
  /^[ \t]*ip access-list session control$/         {acl = 1}
  /^[ \t]*any any svc-sec-papi permit[ \t]*$/    {secpapi = 1}
  acl && !secpapi && /^[ \t]*!/ {
    acl = 0;
    print " any any svc-sec-papi permit"
  }
  {print}
'
}

APuplinkACL () {
awk '
  BEGIN                 {uplinkacl = 0}
  /^ip access-list session ap-uplink-acl/ {uplinkacl = 1}
  /^end$/ {
    if (!uplinkacl) {
        print "ip access-list session ap-uplink-acl"
        print " any any udp 68 permit"
        print " any any svc-icmp permit"
        print " any host 224.0.0.251 udp 5353 permit"
        print "!"
    }
  }
  {print}
'
}

# declare uplink on explicitly since it defaults to off now
UplinkEnable () {
awk '
  BEGIN                 {uplinkEna = 0; lines = 0}
  /^uplink disable/ {
    uplinkEna = 0;
    uplinkCfg[++lines]=$0
    next;
  }
  /^uplink/ {
    uplinkEna = 1;
    uplinkCfg[++lines]=$0
    next;
  }
  /^end$/ {
    for (i=1; i <=lines; i++) {
      print uplinkCfg[i];
    }
    if (uplinkEna) {
      print "uplink enable"
    }
  }
  {print}
'
}

# Copy the vpn profile to RAP, also create CAP profile
CopyVPNProfile () {
awk '
  BEGIN                 {vpnprofile = 0; vpnprofile_end = 0}
  /^aaa authentication vpn$/ {vpnprofile = 1}
        vpnprofile && /default-role/ {
            role = $0
        }
        vpnprofile && /server-group/ {
            sg = $0 
        }
        vpnprofile && /max-authentication-failures/ {
            maxf = $2 
        }
  vpnprofile && /^!/ {
      vpnprofile = 0
      vpnprofile_end = 1
  }
  {print}
  vpnprofile_end {
      printf "aaa authentication vpn \"default-rap\"\n"
      if (role) {
          printf "   %s\n", role
      }
      if (sg) {
          printf "   %s\n", sg
      }
      if (maxf) {
          printf "   max-authentication-failures %d\n", maxf
      }
      print "!"
      vpnprofile_end = 0
  }
'
}

# Upgrade the vpn profile
UpgradeVPNProfile () {
    # The trailing '\' character is to add a newline in the output.
    sed -e 's/aaa authentication vpn default-role default-vpn-role$/aaa authentication vpn "default"\
 default-role default-vpn-role\
!/' -e 's/aaa authentication vpn$/aaa authentication vpn "default"/'
}

# Convert configured Sensors to AMs
RFProtectSensorToAM () {
    sed -e 's/^ *mode sensor-mode/   mode am-mode/'
}

# Convert all JP and JP2 to JP3 
JPRegulatoryUpdate () {
    sed -e 's/^ * country-code JP$/   country-code JP3/; s/^ * country-code JP2/    country-code JP3/'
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



# Add AP system profile "default", if it does not exist
APSystemProfile () {
    awk '
        BEGIN { sys = 0}
    /^ap system-profile "default"$/{sys = 1}
    /^end$/ {
        if (!sys) {
            print "ap system-profile \"default\"";
            print"!";
        }
    }
    {print}
    '
}

# Rename any predefined Role/ACL/Netservices
PreDefinedRoleAclService() {
    sed -e 's/ sys-ap-role/ 5-0-inf-upg-ap-role/' \
        -e 's/ sys-control/ 5-0-inf-upg-control/' \
        -e 's/ sys-ap-acl/ 5-0-inf-upg-ap-acl/' \
        -e 's/ sys-svc-bootpc/ 5-0-inf-upg-svc-bootpc/' \
        -e 's/ sys-svc-icmp/ 5-0-inf-upg-svc-icmp/' \
        -e 's/ sys-svc-dns/ 5-0-inf-upg-svc-dns/' \
        -e 's/ sys-svc-papi/ 5-0-inf-upg-svc-papi/' \
        -e 's/ sys-svc-sec-papi/ 5-0-inf-upg-svc-sec-papi/' \
        -e 's/ sys-svc-cfgm-tcp/ 5-0-inf-upg-svc-cfgm-tcp/' \
        -e 's/ sys-svc-adp/ 5-0-inf-upg-svc-adp/' \
        -e 's/ sys-svc-tftp/ 5-0-inf-upg-svc-tftp/' \
        -e 's/ sys-svc-dhcp/ 5-0-inf-upg-svc-dhcp/' \
        -e 's/ sys-svc-natt/ 5-0-inf-upg-svc-natt/' \
        -e 's/ sys-svc-gre/ 5-0-inf-upg-svc-gre/' \
        -e 's/ sys-svc-syslog/ 5-0-inf-upg-svc-syslog/' \
        -e 's/ sys-svc-snmp/ 5-0-inf-upg-svc-snmp/' \
        -e 's/ sys-svc-snmp-trap/ 5-0-inf-upg-svc-snmp-trap/' \
        -e 's/ sys-svc-ntp/ 5-0-inf-upg-svc-ntp/' \
        -e 's/ sys-svc-ftp/ 5-0-inf-upg-svc-ftp/' \
        -e 's/ sys-svc-kerberos-udp/ 5-0-inf-upg-svc-kerberos-udp/' \
        -e 's/ sys-svc-kerberos-tcp/ 5-0-inf-upg-svc-kerberos-tcp/' \
        -e 's/ sys-svc-smb-tcp/ 5-0-inf-upg-svc-smb-tcp/' \
        -e 's/ sys-svc-msrpc-udp/ 5-0-inf-upg-svc-msrpc-udp/' \
        -e 's/ sys-svc-msrpc-tcp/ 5-0-inf-upg-svc-msrpc-tcp/' \
        -e 's/ sys-svc-http/ 5-0-inf-upg-svc-http/' \
        -e 's/ sys-svc-kerberos-udp/ 5-0-inf-upg-sys-svc-kerberos-udp/' \
        -e 's/ sys-svc-kerberos-tcp/ 5-0-inf-upg-sys-svc-kerberos-tcp/' \
        -e 's/ sys-svc-telnet/ 5-0-inf-upg-svc-telnet/' \
        -e 's/ sys-svc-netbios-dbm/ 5-0-inf-upg-svc-netbios-dbm/'
}

# Add a rule to permit svc-sec-papi traffic in the begining,
# if it doesn't already exist, to the ACL "validuser".
SecPapiValidUserACL () {
awk '
  BEGIN           		{validuser = 0; sec_papi = 0}
  /^ip access-list session validuser$/         {validuser = 1}
  /^any any svc-sec-papi permit$/    {sec_papi = 1}
  validuser && !sec_papi {
    validuser = 0;
    print "ip access-list session validuser"
    print "  any any svc-sec-papi permit"
    next
  }
  {print}
'
}

# Create default-via-role, default via auth-profile
DefaultVIAConfig () {
awk '
  BEGIN {default_via_role_present = 0;default_via_auth_profile_present = 0}
  /^user-role default-via-role$/ {default_via_role_present = 1;}
  /^aaa authentication via auth-profile "default"$/ {default_via_auth_profile_present = 1;}
  /^end$/ {
    if (!default_via_role_present) {
      print "user-role default-via-role";
      print " session-acl allowall";
      print " ipv6 session-acl v6-allowall";
      print "!"
    }
    if (!default_via_auth_profile_present) {
      print "aaa authentication via auth-profile \"default\"";
      print "!"
    }
  }
  {print}
'
}

# Change wireless-containment command from true/false to enum
ChangeWirelessContainment () {
awk '
    BEGIN		{in_gen_prof = 0; wicon = 0}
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

# Add CPSec - OFF by default
CPSecOFFbyDefault() {
    awk 'BEGIN {cpsec_prof_defined = 0;}
        # Check if CPSec Profile is already defined.
        /^[ ]*control-plane-security$/ {cpsec_prof_defined = 1}

        {if(cpsec_prof_defined) {
            gsub(/^[ ]*no[ ]*cpsec-enable$/, "");
            gsub(/^[ ]*cpsec-enable$/, "");
            gsub(/^control-plane-security$/, "control-plane-security\n   no cpsec-enable");
        }}

        # Print the current line except for the last one which should
        # just be "end"
        ! /^end/ {print}

        END{
            if(!cpsec_prof_defined) {
                    print "";
                    print "control-plane-security";
                    print "   no cpsec-enable";
                    print "!";
                    print "";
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

# Convert rtls ip-addr to ip-or-dns
RTLSUpdate() {
    sed -e 's/^ *aeroscout-rtls-server ip-addr/   aeroscout-rtls-server ip-or-dns/' |
    sed -e 's/^ *rtls-server ip-addr/   rtls-server ip-or-dns/'
}

# Remove pool keyword
VlanNameUpdate() {
    sed -e 's/^\(vlan-name [^ ][^ ]*\) pool/\1/'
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
            tcp = $3; udp = $5; interproc = $7; sysmsg = $9; other = $11; 

            if(index(tcp, "disable")) tcp = NULL;
            else tcp = pref "tcp " tcp "\n";

            if(index(udp, "disable")) udp = NULL;
            else udp = pref "udp " udp "\n";
            
            if(index(interproc, "disable")) interproc = NULL;
            else interproc = pref "interprocess " interproc "\n";
            
            if(index(sysmsg, "disable")) sysmsg = NULL;
            else sysmsg = pref "sysmsg " sysmsg "\n";
            
            if(index(other, "disable")) other = NULL;
            else other = pref "other\n";
            
            $0 = tcp udp interproc sysmsg other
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

WebServer() {
    awk '

           /^web-server/ {
                gsub(/^web-server/, "web-server profile");
           }

    {print}
    '
}

cat $IN_FILE |
    PreDefinedRoleAclService |
   /mswitch/bin/config_upgrade_filter_wired_port.sh |
    SvcSecPapi |
    SecPapiACL |
    SecPapiValidUserACL |
    APuplinkACL |
    UplinkEnable |
    CopyVPNProfile |
    UpgradeVPNProfile |
    RFProtectSensorToAM |
    JPRegulatoryUpdate |
    APSystemProfile |
    DefaultVIAConfig |
    /mswitch/bin/config_upgrade_filter_reg_chan_pair.sh |
    ChangeWirelessContainment |
    /mswitch/bin/config_upgrade_filter_ids_predefined_prof.sh |
    AddIDSLoggingLevel |
    ChangePersistentNeighbor |
    ConvertIPv6ACL |
    CPSecOFFbyDefault |
    ValidUserACL169 |
    UpgradeVIAConnectionProfile |
    ValidUserACLIPv6 |
    masteripUpgradeInsertWordInterface |
    validSSIDMisuse |
    DefaultEAPTerminationSettings |
    CheckVIAinUse |
    ChangeRemoteLogType |
    NoiseToQuality |
    ARMKey |
    ChangeSingleChainLegacy |
    UpgradeInterferenceImmunity |
    ChangeMgmtAuthMethod |
    DepricateFirewallClearSessionsRoleUpdate |
    RTLSUpdate |
    VlanNameUpdate |
    /mswitch/bin/config_upgrade_filter_wms_legacy.sh |
    MobilityHatUpdate64 |
    PacketCaptureUpdate |
    RemoveSecondaryServer |
    AppendDefaultMgmtProfile |
    UpgradeWMSAPSTAThreshold |
    WebServer |
cat > $OUT_FILE
