#!/bin/sh

#
# 5.0 same version upgrade
#

IN_FILE=$1
OUT_FILE=$2

# Copy the vpn profile to RAP, also create CAP profile
CopyVPNProfile () {
awk '
  BEGIN                 {vpnprofile = 0; vpnprofile_end = 0}
  /^aaa authentication vpn$/ {vpnprofile = 1}
        vpnprofile && /default-role/ {
            role = $2
        }
        vpnprofile && /server-group/ {
            sg = $2 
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
          printf "   default-role %s\n", role
      }
      if (sg) {
          printf "   server-group %s\n", sg
      }
      if (maxf) {
          printf "   max-authentication-failures %d\n", maxf
      }
      print "!"
      vpnprofile_end = 0
  }
'
}

# Upgrade the CAP profile
# basically get rid of it, since it is non-editable
UpgradeCAPVPNProfile () {
awk '
  BEGIN                 {capprofile = 0; capprofile_end = 0}
  /^aaa authentication vpn "default-cap"$/ {capprofile = 1}
  /^aaa authentication vpn default-cap$/ {capprofile = 1}
  capprofile && /^!/ {
      capprofile = 0
      capprofile_end = 1
  }
  !capprofile && !capprofile_end {
      {print}
  }
  capprofile_end {
      capprofile_end = 0
  }
'
}
# Upgrade the vpn profile
UpgradeVPNProfile () {
    sed -e 's/aaa authentication vpn$/aaa authentication vpn "default"/';
    sed -e 's/aaa authentication vpn default$/aaa authentication vpn "default"/';
    sed -e 's/aaa authentication vpn default-rap$/aaa authentication vpn "default-rap"/';
    sed -e 's/aaa authentication vpn default-cap$/aaa authentication vpn "default-cap"/';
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

# In the provisioning-profile, master <ip> should change to master set <ip>
APProvProfile() {
    awk '
        /^ap provisioning-profile / {
            inpp = 1;
        }
        inpp && /^ *master set/ {
            print
            next;
        }
        inpp && /^ *master/ {
            printf "   master set %s\n", $2
            next;
        }
        inpp && /^!$/ {
            inpp = 0;
        }
        { print }
    '
}

# Rename any predefined Role/ACL/Netservices
PreDefinedRoleAclService() {
    sed -e 's/ sys-svc-kerberos-udp/ 5-0-inf-upg-sys-svc-kerberos-udp/' \
        -e 's/ sys-svc-kerberos-tcp/ 5-0-inf-upg-sys-svc-kerberos-tcp/'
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

cat $IN_FILE |
    CopyVPNProfile |
    UpgradeVPNProfile |
    UpgradeCAPVPNProfile |
    DefaultVIAConfig |
    /mswitch/bin/config_upgrade_filter_reg_chan_pair.sh |
    APProvProfile |
    UpgradeVIAConnectionProfile |
cat > $OUT_FILE
