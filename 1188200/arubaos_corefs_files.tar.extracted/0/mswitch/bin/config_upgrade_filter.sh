#!/bin/sh

#
# Put any additional (non-profile) 3.0 config upgrade items here.
#

IN_FILE=$1
OUT_FILE=$2

PSK=f4118cd3740da3e64ddb0a0ef29266eb5faa0822f20941df

MasterLocal() {
    awk -v psk=$PSK '
        BEGIN {
            found_masterip = 0;
        }

        /^masterip 127.0.0.1$/ {
            print "localip 0.0.0.0 ipsec", psk;
            found_masterip = 1;
            next;
        }

        /^masterip 0.0.0.0$/ {
            print "localip 0.0.0.0 ipsec", psk;
            found_masterip = 1;
            next;
        }

        /^masterip/ {
            print "masterip", $2, "ipsec", psk;
            found_masterip = 1;
            next;
        }

        /^end$/ {
            if (!found_masterip) {
                print "localip 0.0.0.0 ipsec", psk;
            }
        }

        { print; }
    '
}

ACLRules() {
    sed -e 's/^\([ \t]*\)user any svc-ike permit/\1any any svc-ike permit/' \
        -e 's/^\([ \t]*\)user any svc-natt permit/\1any any svc-natt permit/' \
        -e 's/^\([ \t]*\)user any svc-esp permit/\1any any svc-esp permit/'
}

MasterRedundancy() {
    sed -e '/^[ \t]*peer-ip-address/s/$/ ipsec '$PSK'/'
}

MobilityCfgPurge() {
awk '
  BEGIN           		{suppress = 0}
  /^mobility/         {suppress = 1}
  /^mobility-local/   {suppress = 1}
  /^mobagent/         {suppress = 1}
  /^mobmaster/        {suppress = 1}
  !suppress       		{print }
  suppress && /^!$/ 	{suppress = 0}
'
}


Logging() {
    sed -e '/^logging level [a-z]* master/d' \
        -e '/^logging level [a-z]* mmgr/d' \
        -e '/^logging level [a-z]* mobagent/d' \
        -e '/^logging level [a-z]* sapm/d' \
        -e '/^logging level [a-z]* intuser/d' \
        -e '/^logging level [a-z]* suser/d' \
        -e '/^logging level [a-z]* fgt/d' \
        -e 's/^logging level/trace level/'
}

MiscDelete()  {
    sed -e '/^stm ap-inactivity-timeout/d'
}

# multi-pass the config backwards to contruct the EMS ip, snmp user and password
# must use sha/des and have matching passwords
upgradeEMS() {
  TMP_FILE=emsTmp.cfg
  mmsip=`awk '/^ems server-ip/ {print $3}'  $IN_FILE`
  if [ $mmsip ]; then
    user=`awk "/^snmp-server host $mmsip version 3/"'{print $6}' $IN_FILE`
    option=`awk "/^snmp-server host $mmsip version 3 $user/"'{print $7" "$8" "$9" "$10" "$11" "$12" "$13}' $IN_FILE | sed -e 's/inform //'`
    passwd=`awk "/^snmp-server user $user auth-prot sha/"'{print $6}' $IN_FILE`
    passwwd=`awk "/^snmp-server user $user auth-prot sha $passwd priv-prot des/"'{print $6}' $IN_FILE`

    if [ $passwwd ]; then
      string=`echo mobility-manager $mmsip user $user $passwd $option`
      cat $OUT_FILE | sed -e '/^ems server-ip/d' -e "s/^end/$string/" > $TMP_FILE
      echo end >> $TMP_FILE	
      mv $TMP_FILE $OUT_FILE
    fi
  fi
}

# The destination NAT rules should go to port 8081 in the
# captiveportal and cplogout ACL's.
CaptivePortal () {
awk '
  BEGIN           		{acl = 0}
  /^[ \t]*ip access-list session (captiveportal|cplogout)$/         {acl = 1}
  /^!/         {acl = 0}
  acl 	{
    sub(/^[ \t]*user[ ]*alias mswitch svc-https dst-nat[ \t]*$/,"  user alias mswitch svc-https dst-nat 8081")
  }
  {print}
'
}

# Upgrade default IPSEC settings to enable AES256 by default
# Used by RAPv3 for faster performance starting in 3.2
RAPv3AES() {
    awk '
        BEGIN {
            upgrade_to_aes = 1;
        }
        /^crypto dynamic-map default-dynamicmap 10000$/ {
            print "crypto dynamic-map default-dynamicmap 10000";
            upgrade_to_aes = 0;
            next;
        }
        /^end$/ {
            if (upgrade_to_aes) {
                print "crypto isakmp policy 20";
                print "  encryption aes256";
                print "!";
                print "crypto ipsec transform-set default-aes esp-aes256 esp-sha-hmac";
                print "crypto dynamic-map default-dynamicmap 10000";
                print "  set transform-set default-transform default-aes";
                print "!";
            }
        }
        { print; }
    '
}

# Remove all mgmt roles except for the pre-defined ones.
RemoveMgmtRoles () {
awk '
  BEGIN		{mgmt = 0; predef = 0}
  # Check if the current line starts a mgmt role definition.
  /^[ \t]*mgmt-role /         {mgmt = 1}
  # Check if the current line defines one of pre-defined mgmt roles.
  /^[ \t]*mgmt-role (root|guest-provisioning|network-operations|read-only|location-api-mgmt|no-access)$/		{predef = 1}

  # If the current line is not part of a mgmt role definition, or is
  # part of a pre-defined mgmt role definition, print the line.
  # Otherwise the line is part of a non-predefined mgmt role
  # definition and should be suppressed.
  (!mgmt || (mgmt && predef)){
    print
  }

  # Check if the current line ends a mgmt role definition.  Should
  # come after the print statement so that the '!' ending a suppressed
  # section is also suppressed.
  /^!/         {mgmt = 0; predef = 0}
'
}

# Change the default mgmt-role to one of the pre-defined roles if
# necessary.
ChangeMgmtDefaultRole () {
awk '
  BEGIN		{role = 0; predef = 0}
  # Check if the current line sets a default role.
  /^[ \t]*aaa mgmt-authentication default-role/         {role = 1}
  # Check if the current line set a default role to one of the
  # pre-defined roles.
  /^[ \t]*aaa mgmt-authentication default-role (root|guest-provisioning|network-operations|read-only|location-api-mgmt|no-access)/		{predef = 1}

  # If the current line sets the default role to a non-predefined
  # role, change the default role to read-only.
  role && !predef {
    sub(/^[ \t]*aaa mgmt-authentication default-role .*$/, "aaa mgmt-authentication default-role read-only")
  }
  role = 0
  predef = 0
  # Always print the current line.
  {print}
'
}

# Change the management role to read-only of any management user whose
# role is not one of the pre-defined roles.
ChangeMgmtUserRoles () {
awk '
  BEGIN		{user = 0; accept = 0}
  # Check if the current line defines a management user.
  /^[ \t]*mgmt-user /         {user = 1}
  # Check if the current line defines a management user with a role
  # that is a pre-defined role.
  /^[ \t]*mgmt-user [^ 	]* (root|guest-provisioning|network-operations|read-only|location-api-mgmt|no-access)/		{accept = 1}
  # Check if the current line is a management user command.
  /^[ \t]*mgmt-user (localauth-disable|ssh-pubkey|webui-cacert)/	{accept = 1}

  # If the current line defines a management user with a role that is
  # not a pre-defined role, change the role to read-only.
  user && !accept {
    print $1 " " $2 " read-only " $4
  }

  # Otherwise, just print the line.
  !user || accept {
    print
  }

  user = 0
  accept = 0
'
}

# Remove the "enable" (not the "enable secret") command
RemoveEnableCmd () {
# delete any line that begins with whitespace, has the word "enable"
# followed by any string enclosed in quotations ending the line.
sed -e '/^[ 	]*enable \".*\"$/d'
}

# convert "firewall voip-proxy-arp" to "firewall broadcast-filter arp"
VoipProxyArp () {
awk '
  BEGIN                 {voip_proxy_arp = 0}
  /^firewall voip-proxy-arp/ {
      # keep this line because it is required to make config 
      # changes under wlan virtual-ap. It gets removed later. 
      print "firewall voip-proxy-arp";
      print "firewall broadcast-filter arp";
      next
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
        -e 's/ sys-svc-telnet/ 5-0-inf-upg-svc-telnet/' \
        -e 's/ sys-svc-netbios-dbm/ 5-0-inf-upg-svc-netbios-dbm/'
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

cat $IN_FILE |
    PreDefinedRoleAclService |
    MasterLocal |
    ACLRules |
    MasterRedundancy |
    MobilityCfgPurge |
    Logging |
    MiscDelete |
    CaptivePortal |
    RAPv3AES |
    RemoveMgmtRoles |
    ChangeMgmtDefaultRole |
    ChangeMgmtUserRoles |
    RemoveEnableCmd |
    VoipProxyArp |
    SvcSecPapi |
    SecPapiACL |
    SecPapiValidUserACL |
    APuplinkACL |
    APSystemProfile |
    DefaultVIAConfig |
    UpgradeVIAConnectionProfile |
    MobilityHatUpdate |
    cat > $OUT_FILE

upgradeEMS 
