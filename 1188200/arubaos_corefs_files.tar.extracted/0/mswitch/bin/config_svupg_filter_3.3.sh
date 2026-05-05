#!/bin/sh

#
# 3.3 same version upgrade
#

IN_FILE=$1
OUT_FILE=$2

RegChanPair () {
    awk '
        /^ *valid-11[ag]-40mhz-channel-pair [0-9]+-[0-9]+/ {
            dp = index($2, "-")
            lc = substr($2, 1, dp-1)
            printf "   %s %d%s\n", $1, lc, "+"
            printf "   %s %d%s\n", $1, lc+4, "-"
            next
        }
        { print }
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
  BEGIN		{mgmt = 0; role = 0; predef = 0}
  # Check if the current line starts the mgmt authentication section.
  /^[ \t]*aaa authentication mgmt$/         {mgmt = 1}
  # Check if the current line ends the mgmt authentication section.
  /^!/         {mgmt = 0; role = 0; predef = 0}
  # Check if the current line sets a default role.
  /^[ \t]*default-role /		{role = 1}
  # Check if the current line set a default role to one of the
  # pre-defined roles.
  /^[ \t]*default-role \"(root|guest-provisioning|network-operations|read-only|location-api-mgmt|no-access)\"/		{predef = 1}

  # If the current line is inside a mgmt authentication section and
  # sets the default role to a non-predefined role, change the default
  # role to read-only.
  mgmt && role && !predef {
    sub(/^[ \t]*default-role \".*\"$/, "   default-role \"read-only\"")
  }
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

ChangeAPMMode () {
  sed -e 's/^ *mode apm-mode/   mode am-mode/' 
}

# move drop-mcast from SSID to VAP profile and rename
# it to "broadcast-filter all"
# Also Propagate global firewall option to each VAP
DropBcast () {
  awk '
  BEGIN	{ ssidp = 0; vap = 0; voip_proxy_arp = 0}

  /^firewall voip-proxy-arp/    {voip_proxy_arp = 1;}

  /^wlan ssid-profile/ {
      pname = $3
      ssidp = 1
  }

  # Create mapping if drop-mcast is enabled for SSID profile.
  ssidp && /^ *drop-mcast/ {
      ssid_to_dropmcast_map[pname] = 1
      # Delete drop-mcast from configuration
      next;
  }

  ssidp && /^!/ {
      ssidp = 0
  }

  /^wlan virtual-ap/ {
      vap = 1
      pname = "\"default\""
  }

  # Check map if drop-mcast was enabled for SSID profile in VAP
  vap && /^ *ssid-profile/ {
      pname = $2
  }

  vap && /^!/ {
      vap = 0
      if (ssid_to_dropmcast_map[pname] == 1) {
          print "   broadcast-filter all";
      }
      if (voip_proxy_arp)
	  print "   broadcast-filter arp"
  }

  # Always print the current line
  { print }
  '
}

# Rename voip-proxya-arp to "broadcast-filter arp"
# this takes care of global firewall command also
VoipProxyArp () {
    sed -e 's/voip-proxy-arp/broadcast-filter arp/'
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


cat $IN_FILE |
    RegChanPair |
    RemoveMgmtRoles |
    ChangeMgmtDefaultRole |
    ChangeMgmtUserRoles |
    ChangeAPMMode |
    DropBcast |
    VoipProxyArp | 
    /mswitch/bin/config_upgrade_filter_wired_port.sh |
    APuplinkACL |
cat > $OUT_FILE
