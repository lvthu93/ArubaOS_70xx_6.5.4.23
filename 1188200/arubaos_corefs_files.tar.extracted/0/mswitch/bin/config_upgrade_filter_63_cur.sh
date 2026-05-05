#!/bin/sh

#
# 6.3 to current upgrade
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
    inprofile && /^!/ {if (!key){ print "   arm-rf-domain-key", KEY; key = 1}} 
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

# Change "crypto ipsec transform-set ABC esp-aes256-gcm hmac" to 
# "crypto ipsec transform-set ABC esp-aes256-gcm".
IkeAesgcmHmac () {

    awk '\
	/crypto ipsec transform-set/ {
	    if (($5 == "esp-aes256-gcm") || ($5 == "esp-aes128-gcm"))
		print $1, $2, $3, $4, $5
            else
                print $1, $2, $3, $4, $5, $6
		    next;
	}
        {print}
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

# Retain AirGroup default behaviour if config is not changed:
AirGroupDefaultStatus () {
awk '
  BEGIN                      {airgroup_config = 0}
  /^airgroup enable/         {airgroup_config = 1}
  /^airgroup disable/        {airgroup_config = 1}
  /^end$/ {
    if (!airgroup_config) {
        print "airgroup mdns enable";
        print "!";
        print "airgroup dlna enable";
        print "!";
    }
  }
  {print}
'
}

# Move gre-striping-ip into ap-lacp-striping-ip profile
# the profile is added before 'ap spectrum local-override'
APLACP () {
    awk '
    BEGIN {s=0}
    $1=="!" { lms="";blms="";gsip="" } 
    $1=="lms-ip" {lms=$2}
    $1=="bkup-lms-ip" {blms=$2}
    $1=="gre-striping-ip" {
      gsip=$2
      rlms[s]=lms;rblms[s]=blms;rgsip[s]=gsip
      s++
    }

    s && $1=="ap" && $2=="spectrum" {
        print "ap-lacp-striping-ip"
        print "   aplacp-enable"
        for (i=0; i<s; i++) {
          print "   striping-ip",rgsip[i],"lms",rlms[i]
          if (rblms[i])
            print "   striping-ip",rgsip[i],"lms",rblms[i]
        }
        print "!"
    }

    $1!="gre-striping-ip" {print}
    '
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

WebServer() {
    awk '
    BEGIN       {config_changed = 0}    

   /^web-server profile/ {
        config_changed = 1
    }

   (!config_changed) && /^web-server/ {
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

# Convert web-lync-listen-port to web-skype4b-listen-port
# Convert 'app lync ...' to 'app skype4b ...'
ChangeLyncToSkype4b() {
    sed -e 's/^ *web-lync-listen-port/  web-skype4b-listen-port/' |
    sed -e 's/^app lync traffic-control/app skype4b traffic-control/'
}


# Convert lync-acl to skype4b-acl:
ChangeLyncAlcToSkype4b() {
    sed -e 's/^ip access-list session lync-acl/ip access-list session skype4b-acl/' |
    sed -e 's/^ *access-list session lync-acl/  access-list session skype4b-acl/'
}


RemoveAirGroupsubsids() {
    sed -e 's/id "_universal._sub._ipp._tcp"//' |
    sed -e 's/id "_universal._sub._ipps._tcp"//' |
    sed -e 's/id "_printer._sub._http._tcp"//' |
    sed -e 's/id "_cups._sub._ipp._tcp"//' |
    sed -e 's/id "_cups._sub._fax-ipp._tcp"//' 

}

ChangeRoamConsortiumOI() {
    sed -e 's/\(.*\)roam-cons\(.*\) oi \(.*\) len .*/\1roam-cons-oi\2 \3/'
}

RemoveARMCellularHA() {
    sed -e 's/^ *cellular-handoff-assist//'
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
    CPDOSBwm |
    CPBWCfg |
    UpgradeSNMPCfg |
    UpgradeWMSAPSTAThreshold |
    IkeAesgcmHmac |
    ApPowerModeNameUpg |
    APLACP |
    VoiceRTPA |
# Keeping phonhome disable by default. It will require to re-enable it after some more tweaks
#    PhoneHome |
#    SvcJabber |
#    AclJabber |
    ARMKey |
    WebServer  |
    RenameSvcWeb |
    UpgradeSessACL |
    AirGroupDefaultStatus |
    /mswitch/bin/config_upgrade_filter_arm_split.sh |
    ChangeLyncToSkype4b |
    ChangeLyncAlcToSkype4b |
    RemoveAirGroupsubsids |
    ChangeRoamConsortiumOI |
    RemoveARMCellularHA |
    ChangeQueryRspLenLimit |
    ChangeNAIRealmProfile |
    UpgradeV6Control |
    UpgradeV6LogonControl |
    AAATacacsAct |
    RemoveRedundantCommasWmmAcDSCP |
cat > $OUT_FILE
 
