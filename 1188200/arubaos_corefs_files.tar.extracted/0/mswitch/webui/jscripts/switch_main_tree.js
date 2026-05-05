
function SwitchMainTree ()
{
this.isMaster=true;
this.modl = null;
this.setNavTree = function( crnt ) {
var grmode = "cellprof", grlbl = "Cellular Profile";
if(this.modl == null) {
this.modl = WebUtil.getSwitchModel();
}
with( ArciNavList) {
C();
if (WmsPermissions.role=="root" || WmsPermissions.role=="standard") {
NI( "hWizards", "Wizards", null, crnt );
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
LI( "AP Wizard", "AP", "/screens/switch/apwizard.html", crnt );
}
LI( "Controller Wizard", WebUtil.switchKeyword, "/screens/cmnutil/setup.html?task=config_controller", crnt );
if(WebUtil.isMaster("boolean")) {
LI( "LAN Wizard", "Campus WLAN", "/screens/cmnutil/setup.html?task=config_lan", crnt );
if(WebUtil.isLicenseKeyInstalled(WebUtil.VPN) ||
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_REMOTE_AP)) {
LI( "Remote AP Wizard", "Remote AP", "/screens/cmnutil/setup.html?task=remote_lan", crnt );
}
}
if( WebUtil.isMaster("string").toLowerCase().match("master") && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)) {
LI( "WIP Wizard", "WIP", "/screens/switch/wips.html", crnt );
}
LI( "Controller Wizard", WebUtil.airWaveName, "/screens/cmnutil/setup.html?task=config_airwave", crnt );
E();
}
NI( "hNetwork", "Network", null, crnt );
LI( "Controller", WebUtil.switchKeyword, "/screens/switch/config_switch_general.html", crnt );
LI( "VLANs", "VLANs", "/screens/switch/config_switch_vlan.html?page=vlan", crnt );
LI( "Ports", "Ports", "/screens/switch/config_controller.html?mode=ports", crnt );
if(this.modl == "Aruba650" || this.modl == "Aruba651" ||
this.modl == "Aruba652" || this.modl == "Aruba653" ||
this.modl == "Aruba620") {
grmode = "uplink";
grlbl = "Uplink";
}
if(grlbl == "Uplink"){
LI( "Uplink", grlbl, "/screens/switch/config_controller.html?mode="+grmode, crnt );
}
LI( "IP", "IP", "/screens/switch/config_switch_vlan.html?page=ipi", crnt );
E();
NI( "hSecurity", "Security", null, crnt );
LI( "Authentication", "Authentication", "/screens/switch/config_controller.html?mode=servers", crnt );
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW))
LI( "AccControl", "Access Control", "/screens/switch/config_sec_roles.html?mode=user", crnt );
E();
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
NI( "hWireless", "Wireless", null, crnt );
LI( "AP Config", "AP Configuration", "/screens/switch/config_apgroup.html", crnt );
LI( "AP Install", "AP Installation", "/screens/switch/config_approv.html?class=provision", crnt );
E();
}
NI( "hManagement", "Management", null, crnt );
LI( "General", "General", "/screens/switch/config_controller.html?mode=gmgmt", crnt );
LI( "Access Control", "Administration", "/screens/switch/config_controller.html?mode=accesscontrol", crnt );
if ((WmsPermissions.role=="root")||(WmsPermissions.role=="standard")) {
LI( "Certificates", "Certificates", "/screens/auth/config_mgmt_certificate.html", crnt );
}
LI( "SNMP", "SNMP", "/screens/switch/config_controller.html?mode=snmp", crnt );
LI( "Logging", "Logging", "/screens/switch/config_controller.html?mode=logging", crnt );
LI( "Clock", "Clock", "/screens/switch/config_controller.html?mode=clock", crnt );
LI( "Guest Provisioning", "Guest Provisioning", "/screens/switch/config_controller.html?mode=guest", crnt );
LI( "Captive Portal","Captive Portal", "/screens/auth/captiveportal_customize.html", crnt);
LI( "SMTP","SMTP", "/screens/switch/config_controller.html?mode=smtp", crnt);
LI( "Bandwidth Calculator","Bandwidth Calculator", "/screens/switch/bwcalc.html", crnt);
if(WebUtil.isMaster("boolean"))
LI( "Threshold","Threshold", "/screens/switch/config_controller.html?mode=threshold", crnt);
E();
NI( "hAdvanced", "Advanced Services", null, crnt );
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
LI( "Redundancy", "Redundancy", "/screens/switch/config_controller.html?mode=redundancy", crnt );
}
if(this.modl != "Aruba650" && this.modl != "Aruba651" &&
this.modl != "Aruba652" && this.modl != "Aruba653" &&
this.modl != "Aruba620") {
LI( "AirGroup", "AirGroup", "/screens/switch/config_airgroup.html", crnt );
}
LI( "IP Mobility", "IP Mobility", "/screens/switch/config_switch_mobility.html", crnt );
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW))
LI( "Stateful Firewall", "Stateful Firewall", "/screens/switch/config_sec_global.html", crnt );
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
LI( "External Services", "External Services", "/screens/switch/config_ssi.html?mode=SLB", crnt );
if(WebUtil.isLicenseKeyInstalled(WebUtil.VPN) || WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_REMOTE_AP))
LI( "VPN Services", "VPN Services", "/screens/switch/config_sec_vpn.html", crnt );
LI( "Wired Access", "Wired Access", "/screens/switch/config_controller.html?mode=wac", crnt );
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW))
LI( "All Profiles", "All Profiles", "/screens/switch/config_profilemgmt.html", crnt );
E();
if((WebUtil.isMaster("string").toLowerCase().match("master")) && ((WebUtil.getBuildType(WebUtil.getSwitchModel()) == "porfidio")||(WebUtil.getBuildType(WebUtil.getSwitchModel()) == "amarula"))){
NI( "hBranch", "Branch", null, crnt );
LI( "Smart Config", "Smart Config", "/screens/switch/remote_node_config.html", crnt );
}
set();
}
}
this.shouldEnable = function()
{
return ' enabled ';
}
}
SwitchMainTree = new SwitchMainTree ();
function SwitchDiagTree ()
{
this.treeId="SwitchDiagTree";
this.cNetwork="Network";
this.cAP="Access Point";
this.getTree = function ()
{
return document.getElementById (SwitchDiagTree.treeId);
}
this.setNavTree = function (crnt)
{
with (ArciNavList) {
C();
NI("Network","Network", null, crnt);
LI("PN","Ping", "/screens/switch/switch_diags.html?mode=ping", crnt);
LI("TR","Traceroute", "/screens/switch/switch_diags.html?mode=traceroute", crnt);
LI("TP","Tracepath", "/screens/switch/switch_diags.html?mode=tracepath", crnt);
LI("AAA","AAA Test Server", "/screens/switch/switch_diags.html?mode=aaa_testserver", crnt);
if (WmsPermissions.role=="root" || WmsPermissions.role=="standard") {
LI("DbgLog","Debug Config", "/screens/switch/switch_diags.html?mode=debuglog", crnt);
}
E();
if (WmsPermissions.role=="root" || WmsPermissions.role=="standard") {
NI("General","General", null, crnt);
LI("TS","Technical Support", "/screens/switch/switch_diags.html?mode=techsup", crnt);
LI("SCL","SSH Terminal", "/screens/auth/switch_diags_ssh.html", crnt);
E();
} else if (WmsPermissions.role=="read-only" || WmsPermissions.role=="network-operations" ) {
NI("General","General", null, crnt);
LI("SCL","SSH Terminal", "/screens/auth/switch_diags_ssh.html", crnt);
E();
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
NI("AP","Access Point", null, crnt);
LI("RC","Received Configuration", "/screens/switch/switch_diags.html?mode=aprcvd", crnt);
LI("SS","System Status", "/screens/switch/switch_diags.html?mode=apstatus", crnt);
LI("DL","Debug Log", "/screens/switch/switch_diags.html?mode=aplog", crnt);
if (WmsPermissions.role!=="read-only" && WmsPermissions.role!=="network-operations") {
LI("ATS","Technical Support", "/screens/switch/switch_diags.html?mode=aptechsupp", crnt);
}
LI("DS","Detailed Statistics", "/screens/switch/switch_diags.html?mode=apstats", crnt);
E();
}
set();
}
}
this.shouldEnable = function()
{
return ' enabled ';
}
}
SwitchDiagTree = new SwitchDiagTree ();
function SwitchActionTree ()
{
this.treeId="SwitchActionTree";
this.cUpgrade="Upgrade ";
this.cUploadfile="File Management";
this.cClearLogs="Clear Logs";
this.cReset="Factory Defaults";
this.cReboot="Reboot";
this.cBootInformation="Boot Info";
this.cCalibrate="Calibrate Radio Network";
this.getTree = function ()
{
return document.getElementById (SwitchActionTree.treeId);
}
this.setNavTree = function (crnt)
{
if(!WmsPermissions.canRead("Maintenance")) {
alert("You do not have permissions to access this page");
window.history.back();
return;
}
with (ArciNavList) {
C();
NI("Switch",WebUtil.switchKeyword, null, crnt);
LI("AB","About", "/screens/switch/switch_action.html?mode=about", crnt);
LI("IM","Image Management", "/screens/switch/switch_action.html?mode=upgrade", crnt);
LI("RS","Reboot "+WebUtil.switchKeyword, "/screens/switch/switch_action.html?mode=reboot", crnt);
var mod1 = WebUtil.getSwitchModel();
if(mod1=="Aruba5000" || mod1=="Aruba6000" || mod1=="ArubaSC3" )
LI("PR","Reboot Peer Supervisor Card", "/screens/switch/switch_action.html?mode=rebootpeer", crnt);
LI("FD","Clear Config", "/screens/switch/switch_action.html?mode=reset", crnt);
if ((WebUtil.isMaster().indexOf('disabled')==-1)
&& WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
LI("BD","Synchronize Database", "/screens/switch/switch_action.html?mode=dbsync", crnt);
}
LI("BP","Boot Parameters", "/screens/switch/switch_action.html?mode=bootinfo", crnt);
E();
NI("File","File", null, crnt);
LI("FM","Copy Files", "/screens/switch/switch_action.html?mode=copyfile", crnt);
LI("CL","Copy Logs", "/screens/switch/switch_action.html?mode=copylog", crnt);
if(oem_shortname.match("Aruba")) {
LI("PH","Aruba TAC server", "/screens/switch/switch_action.html?mode=phonehome", crnt);
}
LI("CC","Copy Crash Files", "/screens/switch/switch_action.html?mode=copycrash", crnt);
LI("FB","Backup Flash", "/screens/switch/switch_action.html?mode=backupflash", crnt);
LI("FR","Restore Flash", "/screens/switch/switch_action.html?mode=restoreflash", crnt);
LI("DF","Delete Files", "/screens/switch/switch_action.html?mode=deletefile", crnt);
LI("RF","Regulatory Files","/screens/switch/switch_action.html?mode=regulatoryfiles", crnt);
E();
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
NI("WLAN","WLAN", null, crnt);
if(mod1 != "Aruba3400" && mod1 != "Aruba3200" &&  mod1 != "Aruba650" && mod1 != "Aruba651" && mod1 != "Aruba652" && mod1 != "Aruba653" && mod1 != "Aruba620") {
LI("PreloadApImage","Preload AP Image", "/screens/switch/switch_action.html?mode=preloadapimage", crnt);
}
LI("RAP","Reboot AP", "/screens/switch/switch_action.html?mode=actionrebootap", crnt);
}
if(WebUtil.isMaster().indexOf('disabled')==-1) {
LI("WMS","WMS Database", "/screens/switch/switch_action.html?mode=wmsdbmaint", crnt);
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
LI("CIM","Convert To Instant Mode", "/screens/switch/switch_action.html?mode=actionconverttoinstantmode", crnt);
}
E();
E();
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_APDEV)) {
NI("Hybrid Image","Hybrid Image", null, crnt);
LI("HybridUpload","Upload Hybrid Files", "/screens/hybrid/hybrid_upload.html", crnt);
LI("HybridManage","Manage Hybrid Files", "/screens/switch/hybrid_action.html?mode=deletefile", crnt);
}
E();
set();
}
}
this.shouldEnable = function()
{
return ' enabled ';
}
}
SwitchActionTree = new SwitchActionTree ();
function ConfigControllerUrl() {
this.checkMode = function() {
var q = new JsxwQuery();
var mode = q.getValue("mode");
var msg  = q.getValue("msg");
switch( mode ) {
case "license":
License.getHeaderHTML(0);
break;
case "centralizedlicense":
CentralizedLicense.getHeaderHTML(0);
break;
case "syncwhitelist":
syncWhitelist.getHeaderHTML(0);
break;
case "vlans":
VlanConfig.checkMode();
break;
case "servers":
AuthServersProfile.getHeaderHTML();
break;
case "authprofiles":
AuthProfileNames.getHeaderHTML();
break;
case "l2authprofiles":
L2AuthProfileNames.getHeaderHTML();
break;
case "l3authprofiles":
L3AuthProfileNames.getHeaderHTML();
break;
case "userrules":
AuthUserRules.getHeaderHTML();
break;
case "advanced":
AuthAdvanced.getHeaderHTML();
break;
case "natpools":
NatPool.display(msg);
break;
case "neighbors":
Neighbor.display(msg);
break;
case "ipigmp":
IpIgmp.show();
break;
case "TimeRange":
TimeRange.display(msg);
break;
case "TimeRangeAdd":
TimeRange.AddEditTimeRange(null);
break;
case "TimeRangeEdit":
TimeRange.AddEditTimeRange(q.getValue('timerange'));
break;
case "ports":
portselection.getConfigHTML();
break;
case "portchannel":
portChannel.show();
break;
case "port_spt":
portSptTree.show();
break;
case "ifcellular":
ifCell.show();
break;
case "redundancy":
vrrp.getConfigHTML();
break;
case "gmgmt":
generalMgmt.getHeaderHTML();
break;
case "accesscontrol":
AccessControl.getHeaderHTML();
break;
case "snmp":
SnmpConfig.getHeaderHTML();
break;
case "logging":
logging.display();
break;
case "clock":
ClockConfig.show();
break;
case "guest":
guestProv.displayPage();
break;
case "smtp":
SmtpConfig.show();
break;
case "threshold":
ThresholdConfig.show();
break;
case "ns":
Services.display(msg);
break;
case "nsAdd":
Services.getServices();
Services.addNewService();
break;
case "nsEdit":
Services.getServices();
Services.onEditService(q.getValue('service'));
break;
case "deAdd":
Destinations.getDestinations();
Destinations.addEditDestination(null);
break;
case "deEdit":
Destinations.getDestinations();
Destinations.addEditDestination(q.getValue('dest'));
break;
case "de":
Destinations.display(msg);
break;
case "dn":
Domainnames.display();
break;
case "wac":
MuxConfig.getHeaderHTML();
break;
case "bw":
Bwm.display( msg );
break;
case "bwel":
BWContractExceptionList.display();
break;
case "uplink":
UplinkMgr.show();
break;
case "cellprof":
CellularMgr.show();
break;
case "dialergrp":
DialerGroup.show();
break;
case "cpfirewall":
CpFirewall.show();
break;
case "cpbwcontracts":
CpBwContract.show();
break;
case "ipwhitelist":
IpWhitelist.show();
break;
default:
break;
}
}
}
ConfigControllerUrl = new ConfigControllerUrl();
function SwitchActionUrl() {
this.checkMode = function()
{
var q = new JsxwQuery();
var mode = q.getValue("mode");
var file = q.getValue("file");
switch(mode) {
case 'upgrade':ProgressBar.getHeaderHTML();
break;
case 'about': ProgressBar.aboutHTML();
break;
case 'lupgr_status':
localSwUpgrade.show_status();
localSwUpgrade.show_reload_status();
break;
case 'lupgr_cfg_ro':
localSwUpgrade.show_cfg_ro();
break;
case 'lupgr_cfg':
localSwUpgrade.show_cfg();
break;
case 'reboot':SwitchReboot.getHeaderHTML(0);
break;
case 'bocReboot':SwitchReboot.getBoCHeaderHTML(0);
break;
case 'rebootpeer':SwitchReboot.getPeerHeaderHTML(0);
break;
case 'reset':ResetToFactoryDefaults.getHeaderHTML(0);
break;
case 'bootinfo':BootInformation.getHeaderHTML(0);
break;
case 'copyfile':FileManagement.getHeaderHTML(0, file);
break;
case 'phonehome':FileManagement.phonehome();
break;
case 'dbsync':DbSync.getHeaderHTML(0);
break;
case 'copylog':FileManagement.copylog();
break;
case 'copycrash':FileManagement.copycrash();
break;
case 'backupflash':FileManagement.backupflash();
break;
case 'restoreflash':FileManagement.restoreflash();
break;
case 'deletefile':FileManagement.deletefile();
break;
case 'regulatoryfiles':FileManagement.regulatoryfiles();
break;
case "actioncalibrate": RadioCalibration.getHTML();
break;
case "actionprogramap": ApProvision.getHTML();
break;
case "preloadapimage":  ApImagePreload.getHTML();
break;
case "actionrebootap": ApReboot.getHTML();
break;
case "actionconverttoinstantmode": ApReboot.getHTML(true);
break;
case 'wmsdbmaint':WmsDB.getHeaderHTML(0);
break;
case 'license':License.getHeaderHTML(0);
break;
default:
ProgressBar.aboutHTML();
}
}
}
SwitchActionUrl = new SwitchActionUrl();
function SwitchDiagUrl() {
this.checkMode = function()
{
var q = new JsxwQuery();
var mode = q.getValue("mode");
switch(mode) {
case 'techsup':Tech.getHeaderHTML();
break;
case 'ping':Ping.getHeaderHTML();
break;
case 'traceroute':Traceroute.getHeaderHTML(mode);
break;
case 'tracepath':Traceroute.getHeaderHTML(mode);
break;
case 'aaa_testserver':AaaTestServer.getHeaderHTML(0);
break;
case 'aprcvd':APRcvdCfg.getHeaderHTML(0);
break;
case 'aplog':APLog.getHeaderHTML(0);
break;
case 'aptechsupp':APTechSupport.getHeaderHTML(0);
break;
case 'apweb':APWeb.getHeaderHTML(0);
break;
case 'apstats':APStats.getHeaderHTML(0);
break;
case 'apstatus':APStatus.getHeaderHTML(0);
break;
case 'debuglog': logging.display("diag_debug");
break;
default:Ping.getHeaderHTML();
}
}
}
SwitchDiagUrl = new SwitchDiagUrl();
function HybridActionUrl() {
this.checkMode = function()
{
var q = new JsxwQuery();
var mode = q.getValue("mode");
var file = q.getValue("file");
switch(mode) {
case 'deletefile':HybridFileManagement.deletefile();
break;
default:
HybridFileManagement.deletefile();
}
}
}
HybridActionUrl = new HybridActionUrl();
