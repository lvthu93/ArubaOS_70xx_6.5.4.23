#!/bin/sh

#
# 6.2 to current upgrade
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

#For setting AP A-MPDU spacing default value to 0
UpgradeAMPDUSpacing () {
    sed -e 's/min-mpdu-start-spacing [0.25]*[.25]*[0.5]*[.5]*[1-9]*$/min-mpdu-start-spacing 0/'
}

RemoveSecondaryServer() {
    sed -e '/^mgmt-server/s/secondary-server.*//'
}

RemoveEnetOverride() {
    sed -e '/enet1-override/d'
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

#Upgrade v6-control ACL
UpgradeV6Control () {
awk '
    BEGIN              {v6_control_acl = 0}
    /^ip access-list session v6-control$/ {v6_control_acl = 1}
    {
       if(v6_control_acl){
           gsub(/ipv6  user any udp 547  deny/, "ipv6  user any udp 546  deny");
       }
       if ($0 ~ /!/) {
           v6_control_acl = 0;
       }
    }
    {print}
'
}

#Upgrade v6-logon-control ACL
UpgradeV6LogonControl () {
awk '
    BEGIN             {v6_logon_control_acl = 0}
    /^ip access-list session v6-logon-control$/ {v6_logon_control_acl = 1}
    {
       if(v6_logon_control_acl){
           gsub(/ipv6  user any udp 68  deny/, "ipv6  user any udp 546  deny");
       }
       if ($0 ~ /!/) {
           v6_logon_control_acl = 0;
       }
    }
    {print}
'
}

# cpbw cfg :
CPBWCfg () {
awk '
/^[ \t]*cp-bandwidth-contract / {
    if ( match($3, /kbits/) ) {
        kbpsrate = $4
        ppsrate = int((kbpsrate*1000)/(256*8))
    }  
    if ( match($3, /mbits/) ) {
        mbpsrate = $4
        ppsrate = int((mbpsrate*1000000)/(256*8))
    }  
    if (ppsrate > 65535) {
        ppsrate = 65535
    }
    gsub($3, "pps")
    gsub($4, ppsrate)
}
{print}
'
}

# SNMP :
UpgradeSNMPCfg () {
awk '
  BEGIN {snmp_cfg_1 = 0; snmp_cfg_2 = 0; snmp_cfg_3 = 0; snmp_cfg_4 = 0; \
  snmp_cfg_5 = 0; snmp_cfg_6 = 0; snmp_cfg_7 = 0; snmp_cfg_8 = 0; \
  snmp_cfg_9 = 0; snmp_cfg_10 = 0; snmp_cfg_11 = 0; snmp_cfg_12 = 0; \
  snmp_cfg_13 = 0; snmp_cfg_14 = 0; snmp_cfg_15 = 0; snmp_cfg_16 = 0; \
  snmp_cfg_17 = 0; snmp_cfg_18 = 0; snmp_cfg_19 = 0; snmp_cfg_20 = 0; \
  snmp_cfg_21 = 0; snmp_cfg_22 = 0; snmp_cfg_23 = 0; snmp_cfg_24 = 0; \
  snmp_cfg_25 = 0; snmp_cfg_26 = 0; snmp_cfg_27 = 0; snmp_cfg_28 = 0; \
  snmp_cfg_29 = 0; snmp_cfg_30 = 0; snmp_cfg_31 = 0; snmp_cfg_32 = 0; \
  snmp_cfg_33 = 0; snmp_cfg_34 = 0; snmp_cfg_35 = 0; snmp_cfg_36 = 0; \
  snmp_cfg_37 = 0; snmp_cfg_38 = 0; snmp_cfg_39 = 0; snmp_cfg_40 = 0; \
  snmp_cfg_41= 0; snmp_cfg_42= 0; snmp_cfg_43= 0; snmp_cfg_44= 0; \
  snmp_cfg_45= 0; snmp_cfg_46= 0; }

  /^snmp-server trap disable wlsxAdhocNetwork/ {snmp_cfg_1 = 1; }
  /^snmp-server trap disable wlsxAdhocNetworkBridgeDetectedAP/ {snmp_cfg_2 = 1; }
  /^snmp-server trap disable wlsxAdhocNetworkBridgeDetectedSta/ {snmp_cfg_3 = 1; }
  /^snmp-server trap disable wlsxAdhocUsingValidSSID/ {snmp_cfg_4 = 1; }
  /^snmp-server trap disable wlsxAuthMaxAclEntries/ {snmp_cfg_5 = 1; }
  /^snmp-server trap disable wlsxAuthMaxBWContracts/ {snmp_cfg_6 = 1; }
  /^snmp-server trap disable wlsxAuthMaxUserEntries/ {snmp_cfg_7 = 1; }
  /^snmp-server trap disable wlsxAuthServerIsUp/ {snmp_cfg_8 = 1; }
  /^snmp-server trap disable wlsxAuthServerReqTimedOut/ {snmp_cfg_9 = 1; }
  /^snmp-server trap disable wlsxAuthServerTimedOut/ {snmp_cfg_10 = 1; }
  /^snmp-server trap disable wlsxChannelChanged/ {snmp_cfg_11 = 1; }
  /^snmp-server trap disable wlsxCoverageHoleDetected/ {snmp_cfg_12 = 1; }
  /^snmp-server trap disable wlsxDBCommunicationFailure/ {snmp_cfg_13 = 1; }
  /^snmp-server trap disable wlsxDisconnectStationAttack/ {snmp_cfg_14 = 1; }
  /^snmp-server trap disable wlsxESIServerDown/ {snmp_cfg_15 = 1; }
  /^snmp-server trap disable wlsxESIServerUp/ {snmp_cfg_16 = 1; }
  /^snmp-server trap disable wlsxFanFailure/ {snmp_cfg_17 = 1; }
  /^snmp-server trap disable wlsxFanTrayInserted/ {snmp_cfg_18 = 1; }
  /^snmp-server trap disable wlsxFanTrayRemoved/ {snmp_cfg_19 = 1; }
  /^snmp-server trap disable wlsxGBICInserted/ {snmp_cfg_20 = 1; }
  /^snmp-server trap disable wlsxIpSpoofingDetected/ {snmp_cfg_21 = 1; }
  /^snmp-server trap disable wlsxLCInserted/ {snmp_cfg_22 = 1; }
  /^snmp-server trap disable wlsxLCRemoved/ {snmp_cfg_23 = 1; }
  /^snmp-server trap disable wlsxLicenseExpiry/ {snmp_cfg_24 = 1; }
  /^snmp-server trap disable wlsxLowMemory/ {snmp_cfg_25 = 1; }
  /^snmp-server trap disable wlsxLowOnFlashSpace/ {snmp_cfg_26 = 1; }
  /^snmp-server trap disable wlsxOutOfRangeTemperature/ {snmp_cfg_27 = 1; }
  /^snmp-server trap disable wlsxOutOfRangeVoltage/ {snmp_cfg_28 = 1; }
  /^snmp-server trap disable wlsxPowerSupplyFailure/ {snmp_cfg_29 = 1; }
  /^snmp-server trap disable wlsxPowerSupplyMissing/ {snmp_cfg_30 = 1; }
  /^snmp-server trap disable wlsxProcessDied/ {snmp_cfg_31 = 1; }
  /^snmp-server trap disable wlsxProcessExceedsMemoryLimits/ {snmp_cfg_32 = 1; }
  /^snmp-server trap disable wlsxSCInserted/ {snmp_cfg_33 = 1; }
  /^snmp-server trap disable wlsxSignatureMatch/ {snmp_cfg_34 = 1; }
  /^snmp-server trap disable wlsxStaUnAssociatedFromUnsecureAP/ {snmp_cfg_35 = 1; }
  /^snmp-server trap disable wlsxStationAddedToBlackList/ {snmp_cfg_36 = 1; }
  /^snmp-server trap disable wlsxStationRemovedFromBlackList/ {snmp_cfg_37 = 1; }
  /^snmp-server trap disable wlsxSwitchIPChanged/ {snmp_cfg_38 = 1; }
  /^snmp-server trap disable wlsxSwitchRoleChange/ {snmp_cfg_39 = 1; }
  /^snmp-server trap disable wlsxUserAuthenticationFailed/ {snmp_cfg_40 = 1; }
  /^snmp-server trap disable wlsxUserEntryAuthenticated/ {snmp_cfg_41 = 1; }
  /^snmp-server trap disable wlsxUserEntryChanged/ {snmp_cfg_42 = 1; }
  /^snmp-server trap disable wlsxUserEntryCreated/ {snmp_cfg_43 = 1; }
  /^snmp-server trap disable wlsxUserEntryDeAuthenticated/ {snmp_cfg_44 = 1; }
  /^snmp-server trap disable wlsxUserEntryDeleted/ {snmp_cfg_45 = 1; }
  /^snmp-server trap disable wlsxVrrpStateChange/ {snmp_cfg_46 = 1; }
  /^end$/ {
    if (!snmp_cfg_1) {
        print "snmp-server trap disable wlsxAdhocNetwork";
    }
    if (!snmp_cfg_2) {
        print "snmp-server trap disable wlsxAdhocNetworkBridgeDetectedAP";
    }
    if (!snmp_cfg_3) {
        print "snmp-server trap disable wlsxAdhocNetworkBridgeDetectedSta";
    }
    if (!snmp_cfg_4) {
        print "snmp-server trap disable wlsxAdhocUsingValidSSID";
    }
    if (!snmp_cfg_5) {
        print "snmp-server trap disable wlsxAuthMaxAclEntries";
    }
    if (!snmp_cfg_6) {
        print "snmp-server trap disable wlsxAuthMaxBWContracts";
    }
    if (!snmp_cfg_7) {
        print "snmp-server trap disable wlsxAuthMaxUserEntries";
    }
    if (!snmp_cfg_8) {
        print "snmp-server trap disable wlsxAuthServerIsUp";
    }
    if (!snmp_cfg_9) {
        print "snmp-server trap disable wlsxAuthServerReqTimedOut";
    }
    if (!snmp_cfg_10) {
        print "snmp-server trap disable wlsxAuthServerTimedOut";
    }
    if (!snmp_cfg_11) {
        print "snmp-server trap disable wlsxChannelChanged";
    }
    if (!snmp_cfg_12) {
        print "snmp-server trap disable wlsxCoverageHoleDetected";
    }
    if (!snmp_cfg_13) {
        print "snmp-server trap disable wlsxDBCommunicationFailure";
    }
    if (!snmp_cfg_14) {
        print "snmp-server trap disable wlsxDisconnectStationAttack";
    }
    if (!snmp_cfg_15) {
        print "snmp-server trap disable wlsxESIServerDown";
    }
    if (!snmp_cfg_16) {
        print "snmp-server trap disable wlsxESIServerUp";
    }
    if (!snmp_cfg_17) {
        print "snmp-server trap disable wlsxFanFailure";
    }
    if (!snmp_cfg_18) {
        print "snmp-server trap disable wlsxFanTrayInserted";
    }
    if (!snmp_cfg_19) {
        print "snmp-server trap disable wlsxFanTrayRemoved";
    }
    if (!snmp_cfg_20) {
        print "snmp-server trap disable wlsxGBICInserted";
    }
    if (!snmp_cfg_21) {
        print "snmp-server trap disable wlsxIpSpoofingDetected";
    }
    if (!snmp_cfg_22) {
        print "snmp-server trap disable wlsxLCInserted";
    }
    if (!snmp_cfg_23) {
        print "snmp-server trap disable wlsxLCRemoved";
    }
    if (!snmp_cfg_24) {
        print "snmp-server trap disable wlsxLicenseExpiry";
    }
    if (!snmp_cfg_25) {
        print "snmp-server trap disable wlsxLowMemory";
    }
    if (!snmp_cfg_26) {
        print "snmp-server trap disable wlsxLowOnFlashSpace";
    }
    if (!snmp_cfg_27) {
        print "snmp-server trap disable wlsxOutOfRangeTemperature";
    }
    if (!snmp_cfg_28) {
        print "snmp-server trap disable wlsxOutOfRangeVoltage";
    }
    if (!snmp_cfg_29) {
        print "snmp-server trap disable wlsxPowerSupplyFailure";
    }
    if (!snmp_cfg_30) {
        print "snmp-server trap disable wlsxPowerSupplyMissing";
    }
    if (!snmp_cfg_31) {
        print "snmp-server trap disable wlsxProcessDied";
    }
    if (!snmp_cfg_32) {
        print "snmp-server trap disable wlsxProcessExceedsMemoryLimits";
    }
    if (!snmp_cfg_33) {
        print "snmp-server trap disable wlsxSCInserted";
    }
    if (!snmp_cfg_34) {
        print "snmp-server trap disable wlsxSignatureMatch";
    }
    if (!snmp_cfg_35) {
        print "snmp-server trap disable wlsxStaUnAssociatedFromUnsecureAP";
    }
    if (!snmp_cfg_36) {
        print "snmp-server trap disable wlsxStationAddedToBlackList";
    }
    if (!snmp_cfg_37) {
        print "snmp-server trap disable wlsxStationRemovedFromBlackList";
    }
    if (!snmp_cfg_38) {
        print "snmp-server trap disable wlsxSwitchIPChanged";
    }
    if (!snmp_cfg_39) {
        print "snmp-server trap disable wlsxSwitchRoleChange";
    }
    if (!snmp_cfg_40) {
        print "snmp-server trap disable wlsxUserAuthenticationFailed";
    }
    if (!snmp_cfg_41) {
        print "snmp-server trap disable wlsxUserEntryAuthenticated";
    }
    if (!snmp_cfg_42) {
        print "snmp-server trap disable wlsxUserEntryChanged";
    }
    if (!snmp_cfg_43) {
        print "snmp-server trap disable wlsxUserEntryCreated";
    }
    if (!snmp_cfg_44) {
        print "snmp-server trap disable wlsxUserEntryDeAuthenticated";
    }
    if (!snmp_cfg_45) {
        print "snmp-server trap disable wlsxUserEntryDeleted";
    }
    if (!snmp_cfg_46) {
        print "snmp-server trap disable wlsxVrrpStateChange";
    }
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


# Jabber ALG:
SvcJabber () {
awk '
  BEGIN                 {lync_srv = 0}
  /^netservice svc-jabber udp 5070 ALG sip/ {lync_srv = 1}
  /^end$/ {
    if (!lync_srv) {
        print "netservice svc-jabber udp 5070 ALG sip";
        print "!";
    }
  }
  {print}
'
}

# Jabber ALG:
AclJabber () {
awk '
  BEGIN                 {lync_acl = 0}
  /^ip access-list session jabber-acl/ {lync_acl = 1}
  /^end$/ {
    if (!lync_acl) {
        print "ip access-list session jabber-acl";
        print " any any svc-jabber permit queue high";
        print " any any tcp 8443 permit queue high";
        print " any any tcp 5222 permit queue high";
        print "!";
    }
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

ChangeRoamConsortiumOI() {
    sed -e 's/\(.*\)roam-cons\(.*\) oi \(.*\) len .*/\1roam-cons-oi\2 \3/'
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

ChangeNAIRealmProfile () {
    sed -e 's/\(.*\)*nai-realm-eap-method \(.*\)/\1nai-realm-eap-method-1 \2/' |
    awk '
    /^wlan hotspot anqp-nai-realm-profile/ {
        nai_prof = 1;
        id_1 = "";
        value_1 = "";
        id_2 = "";
        value_2 = "";
    }
    /^ *nai-realm-auth-id-1/ {id_1 = $2; next}
    /^ *nai-realm-auth-value-1/ {value_1 = $2; next}
    /^ *nai-realm-auth-id-2/ {id_2 = $2; next}
    /^ *nai-realm-auth-value-2/ {value_2 = $2; next}
    /^!$/ {
        if (nai_prof) {
            if ((id_1 != "") && (value_1 != "")) {
                print "   nai-realm-auth-param-1 id", id_1, "value", value_1
            } else if ((id_1 != "") && (value_1 == "")) {
                print "   nai-realm-auth-param-1 id", id_1, "value cred-sim"
            } else if ((id_1 == "") && (value_1 != "")) {
                print "   nai-realm-auth-param-1 id credential-type value", value_1
            }

            if ((id_2 != "") && (value_2 != "")) {
                print "   nai-realm-auth-param-1 id", id_2, "value", value_2
            } else if ((id_2 != "") && (value_2 == "")) {
                print "   nai-realm-auth-param-1 id", id_2, "value reserved"
            } else if ((id_2 == "") && (value_2 != "")) {
                print "   nai-realm-auth-param-1 id reserved value", value_2
            }
        }
        nai_prof = 0;
    }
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

RemoveRedundantCommasWmmAcDSCP () 
{
    awk '
    {
        if ($1 == "wlan" && $2 == "ssid-profile")
            checkCommas = 1
    }
    {
        if (checkCommas)
        {
            if ($1 == "wmm-vo-dscp" || $1 == "wmm-vi-dscp" || $1 == "wmm-be-dscp" || $1 == "wmm-bk-dscp")
            {
                dscp_len = length($2)
                split($2, dscp, "")
                expected_digit = 1
                $2 = ""
                for (i=2; i < dscp_len; i++)
                {
                    if (dscp[i] ~ /^[0-9]*$/)
                        expected_digit = 0
                    else 
                    {
                        if (expected_digit == 1)
                        {
                            continue
                        }
                        expected_digit = 1
                    }
                    $2 = $2 dscp[i]
                }
                if (expected_digit == 1)
                {
                    $2 = substr($2, 1, (length($2)-1))
                }
                $2 = "\"" $2 "\""
                $0 = "   " $0   
            }
        }
    }

    {
        if ($1 == "!" && checkCommas)
            checkCommas = 0
    }

    {print}'
}

cat $IN_FILE |
    ARMKey |
    RTLSUpdate |
    PEFV_Enable |
    VlanNameUpdate |
    Firewall_Ruleset_Add_Default |
    MobilityHatUpdate64 |
    SvcLync |
    AclLync |
    ChangeLyncAlcToSkype4b |
    VoiceRTPA |
    PacketCaptureUpdate |
    UpgradeAMPDUSpacing |
    RemoveSecondaryServer |
    AppendDefaultMgmtProfile |
    CPDOSBwm |
    CPBWCfg |
    RemoveEnetOverride |
    UpgradeSNMPCfg |
    UpgradeWMSAPSTAThreshold |
# Keeping phonhome disable by default. It will require to re-enable it after some more tweaks
#    PhoneHome |
#    SvcJabber |
#    AclJabber |
    WebServer  |
    RenameSvcWeb |
    UpgradeSessACL |
    /mswitch/bin/config_upgrade_filter_arm_split.sh |
    ChangeRoamConsortiumOI |
    ChangeQueryRspLenLimit |
    ChangeNAIRealmProfile |
    UpgradeV6Control |
    UpgradeV6LogonControl |
    AAATacacsAct |
    RemoveRedundantCommasWmmAcDSCP |
cat > $OUT_FILE
 
