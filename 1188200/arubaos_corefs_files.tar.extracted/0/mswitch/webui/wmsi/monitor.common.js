function openwin(win, url) {
var mywindow = window.open(url, win, "height=760,width=1000,left=0,top=0,resizable=yes,scrollbars=yes,toolbar=no,menubar=no,location=no,directories=no,status=no");
}
function MonitorCommon() {
this.setNavTree = function(crnt, swip, isMaster) {
var bPresent = false;
CustomReports.load();
var ocrs = CustomReports.crs;
var crs = new Array();
for (var i = 0; ocrs && i < ocrs.length; i++) {
if (ocrs[i].type == "plog")
crs[crs.length] = ocrs[i];
}
var essids = null;
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
essids = ArciHelper.essids;
}
with (ArciNavList) {
C();
if(ArciHelper.bMaster && !ArciHelper.isEms) {
N("Network", null, crnt);
L("Network Summary", "/screens/wmsi/monitor.summary.html", crnt);
L("All WLAN "+WebUtil.switchKeywords, "/screens/switch/switch_mon.html?mode=nwswitches", crnt);
L("All Access Points", "/screens/switch/switch_mon.html?mode=nwaps&status=any", crnt);
L("All Mesh Nodes", "/screens/wmsi/monitor.mesh.html?mode=ampp&status=any", crnt);
L("All Air Monitors", (WmsHelper.isSwitch() ? "/screens" : "") + "/wmsi/monitor.am.html", crnt);
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS) ||
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
L("All Routers", "/screens/switch/switch_mon.html?mode=wmsr", crnt);
}
L("All WLAN Clients", "/screens/switch/switch_mon.html?mode=nwcl", crnt);
E();
}
N(WebUtil.switchKeyword, null, crnt);
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
L("Access Points", "/screens/switch/switch_mon.html?mode=wlan", crnt);
L("Mesh Nodes", "/screens/wmsi/monitor.mesh.html?mode=mp", crnt);
if(!ArciHelper.bMaster) {
L("All WLAN "+WebUtil.switchKeywords, "/screens/switch/switch_mon.html?mode=nwswitches", crnt);
}
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS) ||
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
if(ArciHelper.isEms)
L("All Routers", "/screens/switch/switch_mon.html?mode=wmsrloc", crnt);
}
L("Air Monitors", "/screens/switch/switch_mon.html?mode=lams", crnt);
L("IP Routing", "/screens/switch/switch_mon.html?mode=iprouting", crnt);
L("IP Mobility", "/screens/switch/switch_mon.html?mode=ipmobility", crnt);
L("IP Multicast", "/screens/switch/switch_mon.html?mode=ipmulticast", crnt);
L("Clients", "/screens/switch/switch_mon.html?mode=clients&class=all&mac=\"\"", crnt);
L("Blacklist Clients", "/screens/switch/switch_mon.html?mode=blacklist", crnt);
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
L("Firewall Hits", "/screens/switch/switch_mon.html?mode=firewalls", crnt);
}
}
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
L("External Services Interface", "/screens/switch/switch_mon.html?mode=esi", crnt);
}
L("Tunneled Node Ports", "/screens/switch/switch_mon.html?mode=muxes", crnt);
L("Ports", "/screens/switch/switch_mon.html?mode=ports", crnt);
if(WebUtil.isUSBCapable()) {
L("Uplink", "/screens/switch/switch_mon.html?mode=uplink", crnt);
L("Universal Serial Bus", "/screens/switch/switch_mon.html?mode=usb", crnt);
}
E();
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
N("WLAN", null, crnt);
if (!essids || essids.length <= 0)
L("&lt;No SSIDs Found&gt;", "javascript:void(0)", crnt);
else {
for (var i = 0; i < essids.length; i++) {
var strEssid = WebUtil.parseESSIDwithSpaces(essids[i], true);
var strHTMLEssid = WebUtil.parseESSIDwithSpaces(essids[i]);
var nn = escape(strEssid);
L(strHTMLEssid, "/screens/switch/switch_mon.html?mode=wlan&ssid=" + nn,crnt);
if(strEssid == crnt)
bPresent  = true;
}
}
E();
if( WebUtil.isLicenseKeysInstalled(WebUtil.WLAN_IDS) ) {
N("Spectrum", null, crnt);
L("Spectrum Analysis", "javascript:openwin('spectrumwin','/screens/switch/spectrum.html');", crnt);
E();
}
if (WebUtil.isLicenseKeysInstalled(WebUtil.WLAN_SGW)) {
N("Voice", null, crnt);
L("Voice Status", "/screens/wmsi/monitor.voice.html?mode=voice-status", crnt);
L("Call Density Report", "/screens/wmsi/monitor.voice.html?mode=call-density", crnt);
L("Call Detail Report", "/screens/wmsi/monitor.voice.html?mode=call-detail", crnt);
L("Call Performance Report", "/screens/wmsi/monitor.voice.html?mode=perf-report", crnt);
L("Voice Clients", "/screens/wmsi/monitor.voice.html?mode=client-list", crnt);
L("Voice Access Points", "/screens/wmsi/monitor.voice.html?mode=ap-list", crnt);
L("Real-Time Quality Analysis", "/screens/wmsi/monitor.voice.html?mode=rtqa-summary", crnt);
E();
}
}
N("Debug", null, crnt);
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
L("Local Clients", "/screens/switch/switch_mon.html?mode=stadebug", crnt);
}
L("Process Logs", "/screens/switch/switch_mon.html?mode=processlogs", crnt);
E();
N("Custom Logs", null, crnt);
if(crs && crs.length > 0) {
for (var i = 0; i < crs.length; i++) {
var n = HtmlHS.esc(crs[i].name);
var nn = crs[i].url;
L(n, nn, crnt);
}
}
else
L("&lt;No Custom Logs Found&gt;", "javascript:void(0)", crnt);
E();
set();
}
return bPresent;
}
}
var MonitorCommon = new MonitorCommon();
