#!/bin/sh

#
# 6.3 same version upgrade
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



# Convert client-management to client-match
CMUpdate() {
    sed -e 's/^ *client-management/   client-match/'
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

# Add ra-guard ACL to all default user-roles
AddRAGuard () {
awk -v rolename="^user-role $1" '
  BEGIN   { is_role = 0; rag_acl = 0}
  $0 ~ rolename {is_role = 1; print; next }
  is_role && /^ access-list session/ {acl_start = 1; }
  is_role && acl_start && /^ access-list session ra-guard$/ {rag_acl = 1; }
  is_role && acl_start && !rag_acl { 
        print " access-list session ra-guard";
        is_role = 0;
  }
  {print}
'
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

# Update wording/copy for the new AP POE power optimization
# ap-power-mode --> overridden/ap-poe-power-optimization
# default --> disabled
# bug 105969
ApPowerModeNameUpg() {
    sed -e 's/^   ap-power-mode overridden/   ap-poe-power-optimization enabled/' |
    sed -e 's/^   ap-power-mode default/   ap-poe-power-optimization disabled/'
}

# Lync Listen Port CLI:
# $2 will contain the port number
lync_listen_port_cli () {
awk '
    BEGIN  {lync_port = 0; lync_port_update = 0}
    /^   web-lync-listen-port/ {lync_port = $2}
    {
        if (lync_port >= 1024 && lync_port <= 65535) {
            print "   web-lync-listen-port http " lync_port;
            print "!";
            lync_port = 0;
            lync_port_update = 1;
        }
    }

    {
        if (!lync_port_update) {
            {print}
        } else {
            lync_port_update = 0;
        }
    }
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
    CMUpdate |
    RTLSUpdate |
    VlanNameUpdate |
    ARMKey |
    AddRAGuard authenticated | 
    AddRAGuard default-vpn-role| 
    AddRAGuard logon | 
    AddRAGuard guest | 
    AddRAGuard guest-logon | 
    AddRAGuard ap-role | 
    AddRAGuard voice | 
    AppendDefaultMgmtProfile |
    ApPowerModeNameUpg |
    lync_listen_port_cli |
    ChangeQueryRspLenLimit |
cat > $OUT_FILE
 

