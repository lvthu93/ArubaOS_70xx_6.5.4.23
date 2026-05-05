#!/bin/sh

#
# 6.0 same version upgrade
#

IN_FILE=$1
OUT_FILE=$2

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


cat $IN_FILE |
    UpgradeVIAConnectionProfile |
    CheckAndSetMacAuthServerGroup |
cat > $OUT_FILE
