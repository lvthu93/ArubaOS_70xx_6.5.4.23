function ConfigSwitchHeader()
{
ArciHelper.getBasicInfo();
this.classStr = "class='active'";
this.lastTabClassStr = "class='active last'";
this.model = WebUtil.getSwitchModel();
this.getControllerHeaderHTML = function(ch) {
var choice = new Array();
choice[0] = new Object();
choice[0].gclass = ch == "ss" ? this.classStr : "";
choice[0].glink = "/screens/switch/config_switch_general.html";
choice[0].glabel = "System Settings";
choice[0].glicense = true;
choice[1] = new Object();
choice[1].gclass = ch == "cp" ? this.classStr : "";
choice[1].glink = "/screens/switch/control_plane_security.html";
choice[1].glabel = "Control Plane Security";
choice[1].glicense = true;
if (WebUtil.isMaster('boolean')) {
choice[2] = new Object();
choice[2].gclass = ch == "cc" ? this.classStr : "";
choice[2].glink = "/screens/switch/cluster_config.html";
choice[2].glabel = "Cluster Settings";
choice[2].glicense = true;
choice[3] = new Object();
choice[3].gclass = ch == "li" ? this.lastTabClassStr : "";
choice[3].glink = "/screens/switch/config_controller.html?mode=license";
choice[3].glabel = "Licenses";
choice[3].glicense = true;
choice[4] = new Object();
choice[4].gclass = ch == "cli" ? this.lastTabClassStr : "";
choice[4].glink = "/screens/switch/config_controller.html?mode=centralizedlicense";
choice[4].glabel = "Centralized Licenses";
choice[4].glicense = true;
choice[5] = new Object();
choice[5].gclass = ch == "sw" ? this.lastTabClassStr : "class='last'";
choice[5].glink = "/screens/switch/config_controller.html?mode=syncwhitelist";
choice[5].glabel = "Sync whitelist service";
choice[5].glicense = true;
} else {
choice[2] = new Object();
choice[2].gclass = ch == "li" ? this.lastTabClassStr : "";
choice[2].glink = "/screens/switch/config_controller.html?mode=license";
choice[2].glabel = "Licenses";
choice[2].glicense = true;
choice[3] = new Object();
choice[3].gclass = ch == "cli" ? this.lastTabClassStr : "";
choice[3].glink = "/screens/switch/config_controller.html?mode=centralizedlicense";
choice[3].glabel = "Centralized Licenses";
choice[3].glicense = true;
choice[4] = new Object();
choice[4].gclass = ch == "sw" ? this.lastTabClassStr : "class='last'";
choice[4].glink = "/screens/switch/config_controller.html?mode=syncwhitelist";
choice[4].glabel = "Sync whitelist service";
choice[4].glicense = true;
}
var tableHtml = this.createTabs( ch, choice );
return tableHtml;
}
this.getPortHeaderHTML = function( ch ) {
var choice = new Array();
choice[0] = new Object();
choice[0].gclass  = "";
choice[0].glink   = "/screens/switch/config_controller.html?mode=ports";
choice[0].glabel  = "Port";
choice[0].glicense= true;
choice[1] = new Object();
choice[1].gclass  = "";
choice[1].glink   = "/screens/switch/config_controller.html?mode=portchannel";
choice[1].glabel  = "Port-Channel";
choice[1].glicense= (this.model != "Aruba800" && this.model != "Aruba200");
choice[2] = new Object();
choice[2].gclass  = "";
choice[2].glink   = "/screens/switch/config_controller.html?mode=ifcellular";
choice[2].glabel  = "Cellular";
choice[2].glicense= (this.model == "Aruba650" || this.model == "Aruba651" ||
this.model == "Aruba652" || this.model == "Aruba653");
choice[3] = new Object();
choice[3].gclass  = "class='last'";
choice[3].glink   = "/screens/switch/config_controller.html?mode=port_spt";
choice[3].glabel  = "Spanning-tree";
choice[3].glicense= true;
if( ch == "ports" ) choice[0].gclass = this.classStr;
else if( ch == "ifcellular" ) choice[2].gclass = this.classStr;
else if( ch == "portspt" ) choice[3].gclass = this.lastTabClassStr;
else choice[1].gclass = this.classStr;
var tableHTML = this.createTabs( ch, choice );
return tableHTML;
}
this.getUplinkHeaderHTML = function( ch ) {
var choice = new Array();
var allowedModels = (this.model == "Aruba650" || this.model == "Aruba651" ||
this.model == "Aruba652" || this.model == "Aruba653" ||
this.model == "Aruba620") ? true : false;
choice[0] = new Object();
choice[0].gclass  = "";
choice[0].glink   = "/screens/switch/config_controller.html?mode=uplink";
choice[0].glabel  = "Uplink Manager";
choice[0].glicense= allowedModels;
choice[1] = new Object();
choice[1].gclass  = "";
choice[1].glink   = "/screens/switch/config_controller.html?mode=cellprof";
choice[1].glabel  = "Cellular Profile";
choice[1].glicense= true;
choice[2] = new Object();
choice[2].gclass  = "class='last'";
choice[2].glink   = "/screens/switch/config_controller.html?mode=dialergrp";
choice[2].glabel  = "Dialer Group";
choice[2].glicense= true;
if( ch == "uplink" ) choice[0].gclass = this.classStr;
else if( ch == "cellprof" ) choice[1].gclass = this.classStr;
else choice[2].gclass = this.lastTabClassStr;
var tableHTML = this.createTabs( ch, choice );
return tableHTML;
}
this.getVlanHeaderHTML = function( ch ) {
var choice = new Array();
choice[0] = new Object();
choice[0].gclass  = "";
choice[0].glink   = "/screens/switch/config_switch_vlan.html?page=vlan";
choice[0].glabel  = "VLAN ID";
choice[0].glicense= true;
choice[1] = new Object();
choice[1].gclass  = "";
choice[1].glink   = "/screens/switch/config_switch_vlan.html?page=vlan_pools";
choice[1].glabel  = "VLAN Pool";
choice[1].glicense= true;
choice[2] = new Object();
choice[2].gclass  = "class='last'";
choice[2].glink   = "/screens/switch/config_switch_vlan.html?page=vlan_spt";
choice[2].glabel  = "Spanning-tree";
choice[2].glicense= true;
if( ch == "v" ) choice[0].gclass = this.classStr;
else if( ch == "vp" ) choice[1].gclass = this.classStr;
else choice[2].gclass = this.lastTabClassStr;
var tableHTML = this.createTabs( ch, choice );
return tableHTML;
}
this.getIpHeaderHTML = function( ch ) {
var choice = new Array();
choice[0] = new Object();
choice[0].gclass = "";
choice[0].glink  = "/screens/switch/config_switch_vlan.html?page=ipi";
choice[0].glabel = "IP Interfaces";
choice[0].glicense = true;
choice[1] = new Object();
choice[1].gclass = "";
choice[1].glink  = "/screens/switch/config_switch_iprouting.html";
choice[1].glabel = "IP Routes & DNS";
choice[1].glicense = true;
choice[2] = new Object();
choice[2].gclass = "";
choice[2].glink  = "/screens/switch/config_controller.html?mode=neighbors";
choice[2].glabel = "IPv6 Neighbors";
choice[2].glicense = true;
choice[3] = new Object();
choice[3].gclass = "";
choice[3].glink  = "/screens/switch/config_switch_tunnels.html";
choice[3].glabel = "GRE Tunnels";
choice[3].glicense = true;
choice[4] = new Object();
choice[4].gclass = "";
choice[4].glink  = "/screens/switch/config_controller.html?mode=natpools";
choice[4].glabel = "NAT Pools";
choice[4].glicense = WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW);
choice[5] = new Object();
choice[5].gclass = "";
choice[5].glink  = "/screens/switch/config_switch_dhcp.html";
choice[5].glabel = "DHCP Server";
choice[5].glicense = true;
choice[6] = new Object();
choice[6].gclass = "";
choice[6].glink  = "/screens/switch/config_switch_ospf.html";
choice[6].glabel = "OSPF";
choice[6].glicense = true;
choice[7] = new Object();
choice[7].gclass = "";
choice[7].glink  = "/screens/switch/config_controller.html?mode=ipigmp";
choice[7].glabel = "Multicast";
choice[7].glicense = true;
choice[8] = new Object();
choice[8].gclass = "";
choice[8].glink = "/screens/switch/config_controller.html?mode=nexthop";
choice[8].glabel = "NextHop";
choice[8].glicense = true;
choice[9] = new Object();
choice[9].gclass = "class='last'";
choice[9].glink = "/screens/switch/config_controller.html?mode=opt82";
choice[9].glabel = "DHCP Option-82";
choice[9].glicense = true;
if( ch == "ii" ) choice[0].gclass = this.classStr;
else if( ch == "ir" ) choice[1].gclass = this.classStr;
else if( ch == "nb" ) choice[2].gclass = this.classStr;
else if( ch == "gt" ) choice[3].gclass = this.classStr;
else if( ch == "np" ) choice[4].gclass = this.classStr;
else if( ch == "ospf" ) choice[6].gclass = this.classStr;
else if( ch == "igmp" ) choice[7].gclass = this.classStr;
else if( ch == "nexthop" ) choice[8].gclass = this.classStr;
else if( ch == "opt82" ) choice[9].gclass = this.lastTabClassStr;
else choice[5].gclass = this.classStr;
var tableHtml = this.createTabs( ch, choice );
return tableHtml;
}
this.getAuthenticationHeaderHTML = function( ch ) {
var choice = new Array();
choice[0] = new Object();
choice[0].gclass = "";
choice[0].glink  = "/screens/switch/config_controller.html?mode=servers";
choice[0].glabel = "Servers";
choice[0].glicense = true;
choice[1] = new Object();
choice[1].gclass = "";
choice[1].glink  = "/screens/switch/config_controller.html?mode=authprofiles";
choice[1].glabel = "AAA Profiles";
choice[1].glicense = true;
choice[2] = new Object();
choice[2].gclass = "";
choice[2].glink  = "/screens/switch/config_controller.html?mode=l2authprofiles";
choice[2].glabel = "L2 Authentication";
choice[2].glicense = true;
choice[3] = new Object();
choice[3].gclass = "";
choice[3].glink  = "/screens/switch/config_controller.html?mode=l3authprofiles";
choice[3].glabel = "L3 Authentication";
choice[3].glicense = true;
choice[4] = new Object();
choice[4].gclass = "";
choice[4].glink  = "/screens/switch/config_controller.html?mode=userrules";
choice[4].glabel = "User Rules";
choice[4].glicense = true;
choice[5] = new Object();
choice[5].gclass = "class='last'";
choice[5].glink  = "/screens/switch/config_controller.html?mode=advanced";
choice[5].glabel = "Advanced";
choice[5].glicense = true;
if( ch == "srv" ) choice[0].gclass = this.classStr;
else if( ch == "prof" ) choice[1].gclass = this.classStr;
else if( ch == "l2prof" ) choice[2].gclass = this.classStr;
else if( ch == "l3prof" ) choice[3].gclass = this.classStr;
else if( ch == "usr" ) choice[4].gclass = this.classStr;
else choice[5].gclass = this.lastTabClassStr;
var tableHtml = this.createTabs( ch, choice );
return tableHtml;
}
this.getAccessControlsHeaderHTML = function( ch ) {
var choice = new Array();
choice[0] = new Object();
choice[0].gclass = "";
choice[0].glink  = "/screens/switch/config_sec_roles.html?mode=user";
choice[0].glabel = "User Roles";
choice[0].glicense = true;
choice[1] = new Object();
choice[1].gclass = "";
choice[1].glink  = "/screens/switch/config_sec_roles.html?mode=system";
choice[1].glabel = "System Roles";
choice[1].glicense = true;
choice[2] = new Object();
choice[2].gclass = "";
choice[2].glink  = "/screens/switch/config_sec_pol.html";
choice[2].glabel = "Policies";
choice[2].glicense = true;
choice[3] = new Object();
choice[3].gclass = "";
choice[3].glink  = "/screens/switch/config_controller.html?mode=TimeRange";
choice[3].glabel = "Time Ranges";
choice[3].glicense = true;
if (WmsPermissions.role=="root" || WmsPermissions.role=="standard") {
choice[4] = new Object();
choice[4].gclass = (WebUtil.isMaster("string").toLowerCase().match("master") && WebUtil.getSwitchModel().indexOf("Aruba72")!==-1)?"class='last'":"";
choice[4].glink  = "/screens/auth/guestprovisioning_customize.html";
choice[4].glabel = "Guest Access";
choice[4].glicense = true;
}
if(WebUtil.isMaster("string").toLowerCase().match("master") && WebUtil.getSwitchModel().indexOf("Aruba72")!==-1){
var choiceLength= choice.length;
choice[choiceLength] = new Object();
choice[choiceLength].gclass = "class='last'";
choice[choiceLength].glink  = "/screens/switch/config_controller_branchtraffic.html";
choice[choiceLength].glabel = "Branch Traffic";
choice[choiceLength].glicense = true;
}
if( ch == "sro" ) choice[1].gclass = this.classStr;
else if( ch == "ro" ) choice[0].gclass = this.classStr;
else if( ch == "po" ) choice[2].gclass = this.classStr;
else if( ch == "tr" ) choice[3].gclass = this.classStr;
else if( ch == "br" && choice[choiceLength].glabel == "Branch Traffic") choice[choiceLength].gclass = this.lastTabClassStr;
else {
if (WmsPermissions.role=="root")
choice[4].gclass = this.lastTabClassStr;
}
var tableHtml = this.createTabs( ch, choice );
return tableHtml;
}
this.getApInstallationHeaderHTML = function( ch ) {
var choice = new Array();
choice[0]  = new Object();
choice[0].gclass = "";
choice[0].glink  = "/screens/switch/config_approv.html";
choice[0].glabel = "Provisioning";
choice[0].glicense = true;
choice[1]  = new Object();
choice[1].gclass = "";
choice[1].glink  = "/screens/switch/config_provprofile.html";
choice[1].glabel = "Provisioning Profile";
choice[1].glicense = true;
choice[2]  = new Object();
choice[2].gclass = "class='left'";
choice[2].glink  = "/screens/switch/config_combinedwhitelist.html";
choice[2].glabel = "Whitelist";
choice[2].glicense = true;
if( ch == "pr" )
choice[0].gclass = this.classStr;
else if( ch == "pf" )
choice[1].gclass = this.classStr;
else if( ch == "cwh" )
choice[2].gclass = this.lastTabClassStr;
var tableHtml = this.createTabs( ch, choice );
return tableHtml;
}
this.getCertificateHeaderHTML = function( ch ) {
var choice = new Array();
choice[0] = new Object();
choice[0].gclass = "";
choice[0].glink  = "/screens/auth/config_mgmt_certificate.html";
choice[0].glabel = "Upload";
choice[0].glicense = true;
choice[1] = new Object();
choice[1].gclass = "";
choice[1].glink  = "/screens/auth/config_mgmt_csr_certificate.html";
choice[1].glabel = "CSR";
choice[1].glicense = true;
choice[2] = new Object();
choice[2].gclass = "";
choice[2].glink  = "/screens/auth/config_mgmt_trustpoint_certificate.html?mode=trust";
choice[2].glabel = "Revocation CheckPoint";
choice[2].glicense = true;
choice[3] = new Object();
choice[3].gclass = "class='left'";
choice[3].glink  = "/screens/auth/config_mgmt_trustpoint_certificate.html?mode=certgen";
choice[3].glabel = "General Settings";
choice[3].glicense = true;
if(ch == "up") choice[0].gclass = this.classStr;
else if(ch == "csr") choice[1].gclass = this.classStr;
else if(ch == "trust") choice[2].gclass = this.classStr;
else if (ch == "certgen") choice[3].gclass = this.lastTabClassStr;
var tableHTML = this.createTabs(ch, choice);
return tableHTML;
}
this.getCertDetailHeaderHTML = function( ch, name, type ) {
var choice = new Array();
choice[0] = new Object();
choice[0].gclass = "";
choice[0].glink  = "certUtil.showGeneral(\""+name+"\", \""+type+"\")";
choice[0].glabel = "General";
choice[0].glicense = true;
choice[1] = new Object();
choice[1].gclass = "class='left'";
choice[1].glink  = "certUtil.showDetails(\""+name+"\", \""+type+"\")";
choice[1].glabel = "Details";
choice[1].glicense = true;
if(ch == "gen") choice[0].gclass = this.classStr;
else choice[1].gclass = this.lastTabClassStr;
var tableHtml = "<ul id='tablist'>";
for( var i=0; i<choice.length; i++ ) {
tableHtml += "<li id='header-"+ch+"'>";
tableHtml += "<a "+choice[i].gclass+" href='#' onClick='"+choice[i].glink+"' >"+choice[i].glabel+"</a>";
tableHtml += "</li>";
}
tableHtml += "</ul>";
return tableHtml;
}
this.getIpMobilityHeaderHTML = function( ch ) {
var choice = new Array();
choice[0] = new Object();
choice[0].gclass = "";
choice[0].glink  = "/screens/switch/config_switch_mobility.html";
choice[0].glabel = "Mobility Domain";
choice[0].glicense = true;
choice[1] = new Object();
choice[1].gclass = "class='left'";
choice[1].glink = "/screens/switch/config_switch_mobility.html?mode=global";
choice[1].glabel = "Global Parameters";
choice[1].glicense = true;
if(ch == "md") choice[0].gclass = this.classStr;
else choice[1].gclass = this.lastTabClassStr;
var tableHtml = this.createTabs( ch, choice );
return tableHtml;
}
this.getLocalImageMgmtHeaderHTML = function( ch ) {
var choice = [
{
"gclass":"",
"glink":"/screens/switch/switch_action.html?mode=upgrade",
"glabel":WebUtil.isMaster('string')+" Configuration",
"glicense":true
}
];
if (WebUtil.isMaster('boolean') == true) {
choice.push(
{
"gclass":"",
"glink":"/screens/switch/switch_action.html?mode=lupgr_cfg",
"glabel":"Upgrade Configuration",
"glicense":true
}
);
choice.push(
{
"gclass":"",
"glink":"/screens/switch/switch_action.html?mode=lupgr_status",
"glabel":"Upgrade Status",
"glicense":true
}
);
} else {
choice.push(
{
"gclass":"",
"glink":"/screens/switch/switch_action.html?mode=lupgr_cfg_ro",
"glabel":"Upgrade Configuration",
"glicense":true
}
);
}
if(ch == "upgrade") choice[0].gclass = this.classStr;
else if(ch == "cfg") choice[1].gclass = this.classStr;
else choice[choice.length-1].gclass = this.lastTabClassStr;
var tableHtml = this.createTabs( ch, choice );
return tableHtml;
}
this.getStatefulFirewallHeaderHTML = function( ch ) {
var choice = new Array();
choice[0] = new Object();
choice[0].gclass = "";
choice[0].glink  = "/screens/switch/config_sec_global.html";
choice[0].glabel = "Global Setting";
choice[0].glicense = true;
choice[1] = new Object();
choice[1].gclass = "";
choice[1].glink  = "/screens/switch/config_controller.html?mode=cpfirewall";
choice[1].glabel = "ACL White List";
choice[1].glicense = true;
choice[2] = new Object();
choice[2].gclass = "";
choice[2].glink  = "/screens/switch/config_controller.html?mode=cpbwcontracts";
choice[2].glabel = "White List BW Contracts";
choice[2].glicense = true;
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
choice[3] = new Object();
choice[3].gclass = "";
choice[3].glink  = "/screens/switch/config_controller.html?mode=ns";
choice[3].glabel = "Network Services";
choice[3].glicense = true;
choice[4] = new Object();
choice[4].gclass = "";
choice[4].glink  = "/screens/switch/config_controller.html?mode=de";
choice[4].glabel = "Destination";
choice[4].glicense = true;
choice[5] = new Object();
choice[5].gclass = "class='left'";
choice[5].glink  = "/screens/switch/config_controller.html?mode=bw";
choice[5].glabel = "BW Contracts";
choice[5].glicense = true;
choice[6] = new Object();
choice[6].gclass = "class='left'";
choice[6].glink  = "/screens/switch/config_controller.html?mode=bwel";
choice[6].glabel = "BW Contracts Exception List";
choice[6].glicense = true;
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_PWA)) {
choice[7] = new Object();
choice[7].gclass = "";
choice[7].glink  = "/screens/switch/config_controller.html?mode=dn";
choice[7].glabel = "Domain Names";
choice[7].glicense = true;
}
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_CC)) {
choice[8] = new Object();
choice[8].gclass = "";
choice[8].glink  = "/screens/switch/config_controller.html?mode=ipwhitelist";
choice[8].glabel = "IP White List";
choice[8].glicense = true;
}
}
if( ch == "gs" ) choice[0].gclass = this.classStr;
else if( ch == "cpf" ) choice[1].gclass = this.classStr;
else if( ch == "cpbw" ) choice[2].gclass = this.classStr;
else if( ch == "ns" ) choice[3].gclass = this.classStr;
else if( ch == "de" ) choice[4].gclass = this.classStr;
else if( ch == "bwel" ) choice[6].gclass = this.classStr;
else if( ch == "dn" ) choice[7].gclass = this.classStr;
else if( ch == "ipw" ) choice[8].gclass = this.classStr;
else choice[5].gclass = this.lastTabClassStr;
var tableHtml = this.createTabs( ch, choice );
return tableHtml;
}
this.createLink = function( cObj ) {
var str = "";
str = "<a " + cObj.gclass;
str += " href='"+cObj.glink+"'";
str += " />"+cObj.glabel+"</a>";
return str;
}
this.createTabs = function( ch, cObj ) {
var tableHtml = "";
tableHtml = "<ul id='tablist'>";
for( var i=0; i<cObj.length; i++ )
if(cObj[i]!=null && cObj[i].glicense) {
tableHtml += "<li id='header-"+ch+"'>"+this.createLink(cObj[i])+"</li>";
}
tableHtml += "</ul>";
return tableHtml;
}
this.getGlobalSwitchHeaderHTML = function (channel)
{
var tableHTML = "";
var choiceP = "";
var choiceV = "";
var choiceS = "";
var choiceD = "";
var choiceE = "";
var choiceI = "";
var choiceT = "";
var choiceM = "";
if(channel == "p")
{
portselection.callFromVlan1Conf = false;
choiceP = "class=active ";
}
else if ( channel == "v")
choiceV = "class=active ";
else if ( channel == "s")
choiceS = "class=active ";
else if ( channel == "d")
choiceD = "class=active ";
else if ( channel == "e")
choiceE = "class=active ";
else if ( channel == "I")
choiceI = "class=active ";
else if ( channel == "T")
choiceT = "class=active ";
else if ( channel == "M")
choiceM = "class=active ";
tableHTML += "<UL id=tablist>";
tableHTML += "<LI id=header-1><A "+choiceS+"href=\"/screens/switch/config_switch_general.html\">General</A>";
tableHTML += "<LI id=header-2><A "+choiceP+"href=\"/screens/switch/config_switch_port.html\">Port</A>";
tableHTML += "<LI id=header-3><A "+choiceV+"href=\"/screens/switch/config_switch_vlan.html\">VLAN</A>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW) &&
!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) ||
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS) ||
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_RFD)))
{
}
else if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW))
{
tableHTML += "<LI id=header-3><A "+choiceT+"href=\"/screens/switch/config_switch_tunnels.html\">Tunnels</A>";
}
tableHTML += "<LI id=header-4><A "+choiceI+"href=\"/screens/switch/config_switch_iprouting.html\">IP Routing</A>";
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
tableHTML += "<LI id=header-4><A "+choiceE+"href=\"/screens/switch/config_switch_vrrp.html\">VRRP</A>";
tableHTML += "<LI id=header-4><A "+choiceD+"href=\"/screens/switch/config_switch_dhcp.html\">DHCP Server</A>";
}
tableHTML += "<LI id=header-4><A "+choiceM+"href=\"/screens/switch/config_switch_mobility.html\">IP Mobility</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
}
ConfigSwitchHeader = new ConfigSwitchHeader();
