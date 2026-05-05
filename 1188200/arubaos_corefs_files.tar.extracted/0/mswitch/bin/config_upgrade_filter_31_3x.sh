#!/bin/sh

#
# 3.1 to 3.x upgrade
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

SvcH323 () {
awk '
  BEGIN           		{h323srv = 0}
  /^netservice svc-h323-tcp tcp 1720/ {h323srv = 1}
  /^end$/ {
	if (!h323srv) {
		print "netservice svc-h323-tcp tcp 1720"; 
		print "netservice svc-h323-udp udp 1718 1719"; 
		print "ip access-list session h323-acl"
		print " any any svc-h323-tcp permit queue high"
		print " any any svc-h323-udp permit queue high"
		print "!"
		print "user-role voice"
		print " session-acl h323-acl"
		print "!"
	}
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

WPAKeyPeriod () {
    sed -e 's/^\( *\)timer wpakey-period 1$/\1timer wpa-key-period 1000/' \
        -e 's/^\( *\)timer wpakey-period 2$/\1timer wpa-key-period 2000/' \
        -e 's/^\( *\)timer wpakey-period 3$/\1timer wpa-key-period 3000/' \
        -e 's/^\( *\)timer wpakey-period 4$/\1timer wpa-key-period 4000/' \
        -e 's/^\( *\)timer wpakey-period 5$/\1timer wpa-key-period 5000/' \
        -e 's/^\( *\)timer wpakey-period/\1timer wpa-key-period/'
}
           
ArmPower() {
    sed -e 's/^\( *\(min\|max\)-tx-power\) 11/\1 12/' \
        -e 's/^\( *\(min\|max\)-tx-power\) 14/\1 15/' \
        -e 's/^\( *\(min\|max\)-tx-power\) 17/\1 18/'
}

ArmCoverageIndex () {
   awk '
      /^ *ideal-coverage-index/ || /^ *acceptable-coverage-index/ {
        $2=$2*2
        printf "   "
     }
     { print }
     '
}

# Add 2.5 dbm to tx-power in dot11g-radio and 4 dbm to dot11a-radio. 
# Increment ARM min/max power level by 1 (=3dbm).
EIRP() {
    awk '
        /^ *max-tx-power/ || /^ *min-tx-power/ {
            $2=$2+3
            printf "   "
        }
 
        /^rf dot11a-radio-profile/ {
            inarp = 1
        }
        inarp && /^ *tx-power/ {
            inarp = 0
            if($2 != 127) {
                $2=$2+4
                printf "   "
            }
        }
        inarp && /^!$/ {
            inarp = 0;
        }
 
        /^rf dot11g-radio-profile/ {
            ingrp = 1
        }
        ingrp && /^ *tx-power/ {
            ingrp = 0
            if($2 != 127) {
                $2=$2+2.5
                printf "   "
            }
        }
        ingrp && /^!$/ {
            ingrp = 0;
        }
 
        { print }
    '
}

RemoveLegacyAPLoadBalancing () {
    sed '/^ *ap-load-balancing/d;/^ *ap-lb/d'
}

VoipProxyArp () {
awk '
  BEGIN           		{voip_proxy_arp = 0}
  /^firewall voip-proxy-arp/ {
      voip_proxy_arp = 1
      print "firewall broadcast-filter arp"
      next
  }
  {print}
  /^wlan virtual-ap/ {
	if (voip_proxy_arp)
		print "   broadcast-filter arp"
  }
'
}
# Rename fast-roaming to multi-association
FastRoaming () {
    sed -e 's/fast-roaming/multi-association/'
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

FixVlanAll() {
    awk '
        /^wlan virtual-ap / {
            invap = 1;
        }
        invap && /^ +vlan all$/ {
            print "   vlan 1-4094"
            next;
        }
        invap && /^!$/ {
            invap = 0;
        }
        { print }
    '
}

ChangeMeshConfig() {
    awk '

    BEGIN { anpr =0;b=0; inpr=0;channela=0;channelg=0;txpower=0;beacon=0;prits=0;jnrp=0;knrp=0;count1=0;master_set=0;dontprint = 0}
#get channel-a channel-g becon period tx-power if configured on mesh radio profile  
        /^end/ {
            if(!master_set) {
                dontprint = 1;
                print ""
            }
        }
        /^masterip / {
            master_set = 1;
            print
            next
        }
        /^ap mesh-radio-profile / {
            b++;    
            mrarray[b,0]= 0;
            mrarray[b,1]= 0;
            mrarray[b,2]= 0;
            mrarray[b,3]= 0;
            mrarray[b,4]= -1;
            anrp = 1;
            mrarray[b,0]= $0;
            split(mrarray[b,0],temp,"\"")
                mrarray[b,0]= temp[2];
            mrarray[b,0]= "\"" mrarray[b,0] "_MeSh" "\"";
            print;
            next
        }
        anrp && /^ *11g-portal-channel / {
            mrarray[b,1]= $2;
            print ""
                next;
        }
        anrp &&  /^ *11a-portal-channel / {
            mrarray[b,2]= $2;
            print ""
                next;
        }
        anrp &&  /^ *beacon-period / {
            mrarray[b,3]= $2;
            print ""
                next;
        }
        anrp &&  /^ *tx-power / {
            mrarray[b,4]= $2;
            print ""
                next;
        }


#filling array mesh-cluster name and rf-namd
        /^ap mesh-cluster-profile / {
            split($0,temp,"\"")
                mcprof = temp[2]    
                rfband = "a"
                mcarry[mcprof] = rfband; 
            jnrp = 1
                print
                next;
        }
        jnrp && /^ *rf-band / {
            rfband = $2
            mcarry[mcprof] = rfband; 
            print
            next;
        }

#clone ap-group
        /^ap-group / {
                split($0,temp,"\"")
                apgrp = temp[2]
                n =  index(apgrp,"_MeSh")
                print
                group = "ap-group " "\"" temp[2] "_MeSh" "\"" 
                mrprof = "\"default_MeSh\"" 
                knrp = 1
                count++ 
                i = 0
                mcpresent = 0;               
            apgroup[apgrp,0]= "default";
            apgroup[apgrp,1]= "default";
            while(i == 0 && n == 0) {
                getline
                    i = index($0, "!")
                    j =  index($0,"mesh-cluster-profile")
                    k =  index($0,"mesh-radio-profile")
                    l =  index($0,"dot11a-radio-profile")
                    m =  index($0,"dot11g-radio-profile")
                    if(j) {
                        split($0,temp,"\"")
                            mcprof = temp[2]    
                            set = 1;
                        apgroup[apgrp,0]= mcprof;
# write the modefied radio profile
                        if((mcarry[mcprof] == "a") && (mcpresent == 0)) {
                            group = group "\n" "   dot11a-radio-profile" " " mrprof 
                                mcpresent = 1;               
                            if(gprofset) 
                                group = group "\n" "   dot11g-radio-profile" " " grprof  
                        }
                        else if(mcpresent == 0) {
                            group = group "\n" "   dot11g-radio-profile" " " mrprof 
                                mcpresent = 1;               
                            if(aprofset) 
                                group = group "\n" "   dot11a-radio-profile" " " arprof  
                        }
                        gprofset = aprofset = 0 
                    }
                if(k) {
                    mrprof = $0  
                        split(mrprof,temp,"\"")
                        mrprof = temp[2]
                        apgroup[apgrp,1]= mrprof;
                    mrprof = "\"" mrprof "_MeSh" "\""
                }
                if(l) {
                    arprof = $0
                        split(arprof,temp,"\"")
                        arprof = temp[2]
                        arprof = "\"" arprof "\""
                        aprofset = length($2)
                }
                else if(m) {
                    grprof = $0
                        split(grprof,temp,"\"")
                        grprof = temp[2]
                        grprof = "\"" grprof "\""
                        gprofset = length($2)
                }
                else {
                    group = group "\n" $0
                }

                if( (i==1) && (set==1)) {
                    profile[count] = group;
                    set = 0;
                }
                print
            }
            next;
        }

# modifications for ap-name
#clone ap-name
        /^ap-name / {
             if(master_set == 1) {
                print 
                next
            }
            dontprint = 1;    
            name = $0
                nameprnt = $0
                count1++ 
                apname[count1,0]= 0;
            apname[count1,1]= 0;
            apname[count1,2]= 0;
            apname[count1,3]= 0;
            i = 0
                mesh_node = 0
                while(i == 0) {
                    getline
                        i = index($0, "!")
                        j =  index($0,"mesh-cluster-profile")
                        k =  index($0,"mesh-radio-profile")
                        l =  index($0,"dot11a-radio-profile")
                        m =  index($0,"dot11g-radio-profile")
                        if(j) {
                            split($0,temp,"\"")
                                mcprof = temp[2]
                                apname[count1,0] =  mcprof;
                            nameprnt = nameprnt "\n" $0
                                mesh_node = 1    
                        }
                    if(k) {
                        mrprof = $0  
                            split(mrprof,temp,"\"")
                            mrprof = temp[2]
                            mrprof = "\"" mrprof "_MeSh" "\""
                            apname[count1,1] =   mrprof;    
                        nameprnt = nameprnt "\n" $0
                            mesh_node = 1    
                    }
                    if(l) {
                        split($0,temp,"\"")
                            arprof = temp[2]
                            arprof = "\"" arprof "\""
                            apname[count1,2] =   arprof;          
                        nameprnt = nameprnt "\n" $0
                    }
                    else if(m) {
                        split($0,temp,"\"")
                            grprof = temp[2]
                            grprof = "\"" grprof "\""
                            apname[count1,3] =   grprof;          
                        nameprnt = nameprnt "\n" $0
                    }
                    else if(i==1){
                        profile1[count1] = name;
                        grprof = arprof = mrprof = mcprof = "";
                        nameprnt = nameprnt "\n" "!"
                    }
                    else {
                        name = name "\n" $0
                            nameprnt = nameprnt "\n" $0
                    }
                }
            if(mesh_node == 0) {
                print nameprnt 
                    dontprint = 0    
            }
            next;
        }
        {
            if(!dontprint)
                print
        }

        END {
     if(master_set == 0) {
#print rf dot11 a/g profile information

         print "rf arm-profile \"no_arm_enable_MeSh\" "
         print "    assignment disable"
         print "!"
         
         for(i=1;i<=b;i++) {
            print "rf dot11a-radio-profile " mrarray[i,0] 
                print "     no radio-enable "
                if(mrarray[i,2]) 
                print "     channel " mrarray[i,2] 
                if(mrarray[i,3]) 
                print "     beacon-period " mrarray[i,3] 
                if(mrarray[i,4] != -1) 
                print "     tx-power " mrarray[i,4]
                else    
                print "     tx-power 127" 
                print "     arm-profile \"no_arm_enable_MeSh\""
                print "!"
                print "rf dot11g-radio-profile " mrarray[i,0] 
                print "     no radio-enable "
                if(mrarray[i,1]) 
                print "     channel " mrarray[i,1] 
                if(mrarray[i,3]) 
                print "     beacon-period " mrarray[i,3] 
                if(mrarray[i,4] != -1) 
                   print "     tx-power " mrarray[i,4]
                else    
                    print "     tx-power 127" 
                print "     arm-profile \"no_arm_enable_MeSh\""
                print "!"
        }

#print cloned ap-group information

        for(i=1;i<=count;i++) {
            print profile[i]
        }
# start the database and allow it to come up
         dbstart = system("/mswitch/mysql/bin/safe_mysqld >/dev/null &");
#         dbstart = system("/mswitch/mysql/bin/safe_mysqld &");
#         system("date");
         system("sleep 25");
#print modefied ap-name information

        for(i=1;i<=count1;i++) {
        consider = 0;
        name =  profile1[i];   
        split(profile1[i],temp,"\"")
        name = temp[2]
        name = "\\\"" name "\\\""

#have mesh cluster profile and radio profile            

        if((apname[i,0])&&(apname[i,1])) {
                if(mcarry[apname[i,0]] == "a") {
                    profile1[i] = profile1[i] "\n" "   dot11a-radio-profile " apname[i,1]; 
                    if(apname[i,3])
                        profile1[i] = profile1[i] "\n" "   dot11g-radio-profile " apname[i,3]; 
                }
               else {
                    profile1[i] = profile1[i] "\n" "   dot11g-radio-profile " apname[i,1] 
                        if(apname[i,2])
                            profile1[i] = profile1[i] "\n" "   dot11a-radio-profile " apname[i,2];
                }
            consider = 1;    
            }
            
# dont have radio profile so assuming it to be default radio profile        

        else if(apname[i,0]) {
            if(!dbstart) {
                command = "mysql -B -N -e \" select  ap_group from gapdb.global_ap_table where name=" name "\"  > apgrp "
                    result = system(command)
                    if(!result) {       
                        while(getline < "apgrp") {
                            if($0) {
                                ap_grp = $0;
                            }
                        }
                        system("rm apgrp");
                    }
            }
            else {
                    ap_grp = "default"
                }
            mrprof = apgroup[ap_grp,1] 
                mrprof = "\"" mrprof "_MeSh" "\""
                if(mcarry[apname[i,0]] == "a") {
                    profile1[i] = profile1[i] "\n" "   dot11a-radio-profile " mrprof; 
                    if(apname[i,3])
                        profile1[i] = profile1[i] "\n" "  dot11g-radio-profile " apname[i,3]; 
                }
                else {
                    profile1[i] = profile1[i] "\n" "   dot11g-radio-profile " mrprof; 
                    if(apname[i,2])
                        profile1[i] = profile1[i] "\n" "   dot11a-radio-profile " apname[i,2];
                }
            consider = 1;    
        }
            
# dont have cluster profile so getting it from ap-group        

        else if(apname[i,1]) {
            if(!dbstart) {
                command = "mysql -B -N -e \" select  ap_group from gapdb.global_ap_table where name=" name "\"  > apgrp "
                    result = system(command)
                    if(!result) {
                        while(getline < "apgrp") {
                            if($0) {
                                ap_grp = $0;
                            }
                        }
                        system("rm apgrp");
                    }
            } 
            else {
                ap_grp = "default"
            }
            mcprof = apgroup[ap_grp,0] 
                if(mcarry[mcprof] == "a") {
                    profile1[i] = profile1[i] "\n" "   dot11a-radio-profile " apname[i,1]; 
                    if(apname[i,3])
                        profile1[i] = profile1[i] "\n" "  dot11g-radio-profile " apname[i,3]; 
                }
                else {
                    profile1[i] = profile1[i] "\n" "   dot11g-radio-profile " apname[i,1]; 
                    if(apname[i,2])
                        profile1[i] = profile1[i] "\n" "   dot11a-radio-profile " apname[i,2];
                }
            consider = 1;    
        }
        if(consider) {
            profile1[i] = profile1[i] "\n" "!"
                print profile1[i]
        }
        }
        
#auto provisioning the AP to new group created
 if(!dbstart) {

            system("mysql -B -N -e \"insert into gapdb.auto_prov_id values(NULL)\"");
            system("mysql -B -N -e \"select max(next_id) from gapdb.auto_prov_id\"  > max_id")   
                getline < "max_id"
                if($0) {
                    close(max_id);
                    max_val = $0
                        if(max_val == 1) {
                            system("mysql -B -N -e \"insert into gapdb.auto_prov_id values(NULL)\"");
                            max_val++ 
                        }
                }
            system("mysql -B -N -e \"select concat(\\\"@#\\\",wired_mac,\\\"@#\\\",\\\"@#\\\",ap_group,\\\"@#\\\")from gapdb.global_ap_table where mesh=1\" > gapdb ")
                ap_group = "\\"  "\"" "ap_group" "\\" "\""
                while(getline < "gapdb") {
                    if($0) {
                        split($0,temp,"@#")
                            mac = temp[2]
                            mac = "\\" "\"" mac "\\" "\""
                            group = temp[4]
                            n =  index(group,"_MeSh")
                            if (n == 0 ) {
                            group = "\\" "\"" group "_MeSh" "\\" "\""
                            command =  "mysql -B -N -e " "\"" "insert into gapdb.auto_prov_table values(" mac "," "\\" "\"" max_val "\\" "\"" "," ap_group "," group ")" "\""      
                            system(command);                
                            }
                    }
                }
            print "end"
            system("sleep 15");
            system("mysqladmin shutdown > /dev/null ");     
            system("rm -f max_id");
            system("rm -f gapdb");
            system("rm -f apgrp");
        }     
    }
    }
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

# Upgrade the vpn profile
UpgradeVPNProfile () {
    # The trailing '\' character is to add a newline in the output.
    sed -e 's/aaa authentication vpn default-role default-vpn-role$/aaa authentication vpn "default"\
 default-role default-vpn-role\
!/' -e 's/aaa authentication vpn$/aaa authentication vpn "default"/'
}

# Convert all JP and JP2 to JP3
JPRegulatoryUpdate () {
    sed -e 's/^ * country-code JP$/   country-code JP3/; s/^ * country-code JP2/    country-code JP3/'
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
    CaptivePortal |
    RAPv3AES |
    WPAKeyPeriod |
	SvcH323 |
    ArmPower |
    ArmCoverageIndex |
    VoipProxyArp |
    FastRoaming |
    RemoveMgmtRoles |
    ChangeMgmtDefaultRole |
    ChangeMgmtUserRoles |
    RemoveLegacyAPLoadBalancing |
    #/mswitch/bin/config_upgrade_filter_wired_port.sh |
    #/mswitch/bin/config_upgrade_filter_voipcc.sh |
    FixVlanAll |
    ChangeMeshConfig |
    EIRP |
    SvcSecPapi |
    SecPapiACL |
    SecPapiValidUserACL |
    APuplinkACL |
    CopyVPNProfile |
    UpgradeVPNProfile |
    JPRegulatoryUpdate |
    APSystemProfile |
    DefaultVIAConfig |
    ChangeWirelessContainment |
    /mswitch/bin/config_upgrade_filter_ids_predefined_prof.sh |
    AddIDSLoggingLevel |
    ChangePersistentNeighbor |
    ConvertIPv6ACL |
    CPSecOFFbyDefault |
    UpgradeVIAConnectionProfile |
    masteripUpgradeInsertWordInterface |
    validSSIDMisuse |
    DefaultEAPTerminationSettings |
    CheckVIAinUse |
    ChangeRemoteLogType |
    ChangeMgmtAuthMethod |
    DepricateFirewallClearSessionsRoleUpdate |
    RTLSUpdate |
    /mswitch/bin/config_upgrade_filter_wms_legacy.sh |
    MobilityHatUpdate64 |
    PacketCaptureUpdate |
    RemoveSecondaryServer |
    AppendDefaultMgmtProfile |
    UpgradeWMSAPSTAThreshold |
    WebServer |
cat > $OUT_FILE
