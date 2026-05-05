function openwin(win, url) {
var mywindow = window.open(url, win, "height=760,width=1000,left=0,top=0,resizable=yes,scrollbars=yes,toolbar=no,menubar=no,location=no,directories=no,status=no");
}
function monitorSetNavList(crnt, swName, swNamePl, essids, crs, lics) {
var nl = new Array(), s = "/screens/switch/", w = "/screens/wmsi/";
function add(args) {
b = arguments;
a = b[0];
for (var i = 1, l = b.length; i < l; i++)
a[a.length] = b[i];
return a;
}
if (Arci.isMaster && !Arci.isEms) {
add(nl, "Network", null, "Network Summary", w + "monitor.summary.html",
"All WLAN " + swNamePl, s + "switch_mon.html?mode=nwswitches",
"All Access Points", s + "switch_mon.html?mode=nwaps&status=any");
add(nl, "All Mesh Nodes", w + "monitor.mesh.html?mode=ampp&status=any");
add(nl, "All Air Monitors", w + "monitor.am.html");
if (lics[LIC_IDS] || lics[LIC_SW])
{
add(nl, "All Routers", s + "switch_mon.html?mode=wmsr");
}
add(nl, "All WLAN Clients", s + "switch_mon.html?mode=nwcl");
}
add(nl, swName, null);
if (lics[LIC_SW])
add(nl, "Access Points", s + "switch_mon.html?mode=wlan");
add(nl, "Mesh Nodes", w + "monitor.mesh.html?mode=mp");
if(!Arci.isMaster) {
add(nl, "All WLAN " + swNamePl, s + "switch_mon.html?mode=nwswitches");
}
if ((lics[LIC_IDS] || lics[LIC_SW]) && ( Arci.isEms))
add(nl, "All Routers", s + "switch_mon.html?mode=wmsrloc");
if(lics[LIC_SW]) {
add(nl, "Air Monitors", s + "switch_mon.html?mode=lams",
"IP Routing", s + "switch_mon.html?mode=iprouting",
"IP Mobility", s + "switch_mon.html?mode=ipmobility",
"IP Multicast", s + "switch_mon.html?mode=ipmulticast",
"Clients", s + "switch_mon.html?mode=clients&class=all&mac=\"\"",
"Blacklist Clients", s + "switch_mon.html?mode=blacklist");
}
if (lics[LIC_SGW])
add(nl, "Firewall Hits", s + "switch_mon.html?mode=firewalls");
if (lics[LIC_SGW])
add(nl, "External Services Interface", s + "switch_mon.html?mode=esi");
add(nl, "Tunneled Node Ports", s + "switch_mon.html?mode=muxes");
add(nl, "Ports", s + "switch_mon.html?mode=ports");
if(Arci.isUSBCapable(Arci.model)) {
add(nl, "Uplink", s + "switch_mon.html?mode=uplink",
"Universal Serial Bus", s + "switch_mon.html?mode=usb");
}
if (lics[LIC_SW]) {
add(nl, "WLAN", null);
if (!essids || essids.length <= 0)
add(nl, "&lt;No SSIDs Found&gt;", "javascript:void(0)");
else {
for (var i = 0; i < essids.length; i++){
var pattern = '"';
var EssidVal = essids[i].replace(new RegExp(pattern, "g"), "");
var strEssid = essids[i].replace(new RegExp(" ", "g"), "&nbsp;");
strEssid = strEssid.replace(new RegExp(pattern, "g"), "");
var strHTML = "";
if(strEssid!=essids[i])
strHTML = "<span style='background-color:#C1C1C1'>" + strEssid + "</span>";
else
strHTML = "<span>" + strEssid + "</span>";
add(nl, strHTML, s + "switch_mon.html?mode=wlan&ssid=" + escape(EssidVal));
}
}
}
if (lics[LIC_IDS]) {
add(nl,"Spectrum",null,"Spectrum Analysis","openwin:spectrumwin:"+s+"spectrum.html");
}
if (lics[LIC_SGW])
add(nl, "Voice", null,
"Voice Status", w + "monitor.voice.html?mode=voice-status",
"Call Density Report", w + "monitor.voice.html?mode=call-density",
"Call Detail Report", w + "monitor.voice.html?mode=call-detail",
"Call Performance Report", w + "monitor.voice.html?mode=perf-report",
"Voice Clients", w + "monitor.voice.html?mode=client-list",
"Voice Access Points", w + "monitor.voice.html?mode=ap-list",
"Real-Time Quality Analysis", w + "monitor.voice.html?mode=rtqa-summary");
add(nl, "Debug", null);
if (lics[LIC_SW])
add(nl, "Local Clients", s + "switch_mon.html?mode=stadebug");
add(nl, "Process Logs", s + "switch_mon.html?mode=processlogs");
add(nl, "Custom Logs", null);
if (!crs || crs.length <= 0)
add(nl, "&lt;No Custom Logs Found&gt;", "javascript:void(0)");
else {
for (var i = 0; i < crs.length; i++)
add(nl, Arci.sgmlEsc(crs[i].name), crs[i].url);
}
Arci.setNavList(crnt, nl);
}
