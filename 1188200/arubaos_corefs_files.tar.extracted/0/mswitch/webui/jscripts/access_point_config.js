function AccessPoint()
{
var pagenum = 0;
var newEssIdArray = new Array();
var newAPGEssIdArray = new Array();
var commNewNameList = new Array();
var commOldNameList = new Array();
var commFlag = true;
var snmpNewList;
var snmpOldList;
var snmpNewList = new Array();
var snmpOldList = new Array();
var userOldList;
var userNewlist;
var userOldList = new Array();
var userNewList = new Array();
var newAPLocation = "";
var snmpDisplayFlag = true;
var userDisplayFlag = true;
var restAllParamFlag = true;
var generalInfo = new Object();
var essIdFlag = "false";
var essIdGlobalA = "NULL";
var essIdGlobalBG = "NULL";
var editEssId = "";
var modifyGlobalEssidFlag = false;
var globalLocation = "0.0.0";
var globalCommands = new Array();
var globalCommandsFlag = "FALSE";
var prev11a = new Array();
var prev11bg = new Array();
var prevEss = new Array();
var prevLength = 0;
var powerA = null;
var powerBG = null;
var posMsg = "Configuration has been changed successfully";
var negMsg = "Configuration changes NOT successful";
var msgFlag = "NULL";
var msgFlagCount = 0;
var prevGen;
var isdssid;
var dot1xenabled = false;
var savedValue=new Array();
var essid = new Array();
var enctype = new Array();
var preamble = new Array();
var rtsthreshold = new Array();
var txpower = new Array();
var retries = new Array();
var dtimperiod = new Array();
var maxclients = new Array();
var beaconperiod = new Array();
var enableap = new Array();
var ammode = new Array();
var powermgmt = new Array();
var ageout = new Array();
var vlanid = new Array();
var hidessid = new Array();
var denybcast = new Array();
var preauth = new Array();
var bgmode = new Array();
var arates = new Array();
var bgrates = new Array();
var achannel = new Array();
var bgchannel = new Array();
var tkipkey = new Array();
var tkippp = new Array();
var aeskey = new Array();
var aespp = new Array();
this.bNoChannelsA = false;
this.URL = "/screens/switch/config_ap.html?mode=";
this.advancedPageSize = 10;
this.start = 0;
this.locArray = new Array();
this.totalLocations= 0;
this.checkMode = function()
{
var q = new JsxwQuery();
var mode = q.getValue("mode");
var smode =  q.getValue("start");
if(smode)
this.start = parseInt(smode);
switch (mode)
{
case "Advanced":
AccessPoint.getAdvancedHTML(this.start);
break;
case "AdvancedSSID":
AccessPoint.modifyAPGroupEssId(q.getValue('loc'));
break;
case "AdvancedBG":
AccessPoint.modifyAPGroup11BG(q.getValue('loc'));
break;
case "AdvancedA":
AccessPoint.modifyAPGroup11A(q.getValue('loc'));
break;
case "AdvancedGeneral":
AccessPoint.globalGeneral(q.getValue('loc'));
break;
case "Network":
case "NetworkSSID":
AccessPoint.getNetworkHTML();
break;
case "NetworkAddSSID":
AccessPoint.addEssId(q.getValue('loc'));
break;
case "NetworkEditSSID2":
AccessPoint.getGlobalWlanParams(q.getValue('loc'));
AccessPoint.modifyGlobalWlanEssIdTwo(q.getValue('loc'),
unescape(q.getValue('essid')), q.getValue('phytype'));
break;
case "NetworkEditSSID":
AccessPoint.getGlobalWlanParams(q.getValue('loc'));
AccessPoint.modifyGlobalWlanEssId(q.getValue('loc'),
unescape(q.getValue('essid')), q.getValue('phytype'), q.getValue
('flag'));
break;
case "NetworkGeneral":
AccessPoint.globalGeneral('0.0.0');
break;
case "NetworkGeneralAddTrapRec":
break;
case "NetworkGeneralAddUser":
break;
case "Radio":
case "RadioBG":
AccessPoint.getRadioHTML();
break;
case "RadioA":
AccessPoint.getRadioAHTML();
break;
case "AdvancedAddSSID":
break;
case "AdvancedEditSSID":
break;
case "AdvancedAddTrapRec":
break;
case "AdvancedAddUser":
break;
default: AccessPoint.getNetworkHTML();
break;
}
}
this.modifyAPLocationHeaderHTML = function(option, myLocation)
{
var tableHTML = "";
var choiceWLAN = "";
var choice11A = "";
var choice11BG = "";
var choiceESS = "";
var choiceGEN = "";
if (option == "wlan")
choiceWLAN = "class=active ";
else if (option == "11a")
choice11A = "class=active ";
else if (option == "11bg")
choice11BG = "class=active ";
else if (option == "ess")
choiceESS = "class=active ";
else if (option == "gen")
choiceGEN = "class=active ";
tableHTML += "<UL id=tablist>";
tableHTML += "<LI id=nav-1><A " + choiceESS + "href=\"" + this.URL
+ "AdvancedSSID&loc=" + myLocation + "&start=" + this.start+ "\">SSID</A>";
tableHTML += "<LI id=nav-2><A " + choice11BG + "href=\"" + this.URL
+ "AdvancedBG&loc=" + myLocation +"&start=" + this.start+ "\">802.11b/g</A>";
tableHTML += "<LI id=nav-3><A " + choice11A + "href=\"" + this.URL
+ "AdvancedA&loc=" + myLocation + "&start=" + this.start+"\">802.11a</A>";
tableHTML += "<LI id=nav-4><A " + choiceGEN + "href=\"" + this.URL
+ "AdvancedGeneral&loc=" + myLocation +"&start=" + this.start+ "\">General</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
this.getGlobalRFHeaderHTML = function(channel)
{
var tableHTML = "";
var choiceA = "";
var choiceB = "";
var choiceRC = "";
if (channel == "a")
choiceA = "class=active ";
else if (channel == "b")
choiceB = "class=active ";
else if (channel == "rc")
choiceRC = "class=active ";
tableHTML += "<UL id=tablist>";
tableHTML += "<LI id=nav-1><A " + choiceB + "href=\"" + this.URL +
"Radio\">802.11b/g</A>";
tableHTML += "<LI id=nav-2><A " + choiceA + "href=\"" + this.URL +
"RadioA\">802.11a</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
this.getGlobalNetworkHeaderHTML = function(option)
{
var tableHTML = "";
var choiceNET = "";
var choiceENC = "";
var choiceGEN = "";
if (option == "gen")
choiceGEN = "class=active ";
else if (option == "net")
choiceNET = "class=active ";
else if (option == "enc")
choiceENC = "class=active ";
tableHTML += "<UL id=tablist>";
tableHTML += "<LI id=nav-1><A " + choiceNET + "href=\"" + this.URL
+ "NetworkSSID\">SSID</A>";
tableHTML += "<LI id=nav-2><A " + choiceGEN + "href=\"" + this.URL
+ "NetworkGeneral\">General</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
this.encryptPage = function(location)
{
}
this.getNetworkHTML = function()
{
ArciNavList.setActive("Network");
var html = "";
html += this.seventhScreen();
WebUtil.stopWait();
return html;
}
this.getRadioHTML = function()
{
ArciNavList.setActive("Radio");
var html = "";
html += this.fifthScreen();
WebUtil.stopWait();
return html;
}
this.getRadioAHTML = function()
{
ArciNavList.setActive("Radio");
var html = "";
html += this.fourthScreen();
WebUtil.stopWait();
return html;
}
this.getAdvancedHTML = function(start)
{
this.start = start;
ArciNavList.setActive("APAdv");
var html = "";
html += this.thirdScreen(start);
WebUtil.stopWait();
return html;
}
this.thirdScreen = function(start)
{
var tableHTML = "";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > </em> Advanced</H2>";
tableHTML += "<DIV class=genericcontainer id=aplocations>";
tableHTML += "<table class=\"datatable\"><tbody>";
tableHTML +=
"<tr><th>Location</th><th>Default ESSID</th><th>802.11 a Channel</th><th>802.11 b/g Channel</th><th>Actions</th></td></tr>";
tableHTML += this.apGroups(start);
tableHTML += "</tbody></table>";
tableHTML += "<br><div id=\"displayAddAPGroupArea\">";
tableHTML +=
"<table><tr align=\"right\"><td colspan=\"5\"><div align=\"left\"><input type=\"button\" name=\"Add\"  " + WebUtil.isMaster() + " value=\"Add\" class=\"button\" onclick=\"AccessPoint.addNewLocation()\" align=\"left\"></td></tr></table>";
tableHTML += "<div id='commandStatus'>&nbsp;</div>";
tableHTML += "</DIV>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
}
this.addNewLocation = function()
{
var tableHTML = "";
tableHTML += "<DIV class=genericcontainer id=aplocations>";
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3 align=\"left\">Add New Location</H3></DIV>";
tableHTML += "<table class=\"datatable\">";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td  colspan=\"6\" class=labelcell>Location </td><td><input type=\"text\"  name=\"newAPCreateLocation\" value=\"\"> Ex: 1.2.3 (Bldg.Floor.Plan where Bldg=1, Floor=2, Plan=3)</td></tr>";
tableHTML +=
"<tr align=\"left\"><td colspan=\"6\"><div align=\"left\"><input type=\"button\" name=\"Add\" value=\"Add\"  " + WebUtil.isMaster() + " class=\"button\" onclick=\"AccessPoint.addNewLocationHandler()\" align=\"left\">&nbsp;<input type=\"button\" name=\"Cancel\"  " + WebUtil.isMaster() + " value=\"Cancel\" class=\"button\" onclick=\"AccessPoint.displayAPGroups(0)\" align=\"left\"></td></tr>";
tableHTML += "</table></DIV>";
var x = document.getElementById('displayAddAPGroupArea');
x.innerHTML = tableHTML;
}
this.addNewLocationHandler = function()
{
var vm = "";
var wLocation = "";
var cmd = "";
var testLocation = "";
var newAPLocationA = "";
var newAPLocationG = "";
vm = document.getElementsByName('newAPCreateLocation')[0];
if (vm.value == null)
{
alert("Enter a Valid Location.");
return ;
}
wLocation = vm.value;
if (this.validateLocation(wLocation) == "FALSE")
return ;
newAPLocation = wLocation;
var myDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap locations");
var dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError(dataNode1))
{
alert("Error accessing AP Locations : " + WebUtil.isError
(dataNode1));
return ;
}
var tableNode1 = dataNode1.childNodes[0];
var m = 0;
for (m = 1; m < tableNode1.childNodes.length; m++)
{
testLocation =
tableNode1.childNodes[m].firstChild.firstChild.nodeValue;
newAPLocationA = newAPLocation + "-a";
newAPLocationG = newAPLocation + "-g";
if ((testLocation == newAPLocation) || (testLocation ==
newAPLocationA) || (testLocation == newAPLocationG))
{
alert("This \"" + newAPLocation +
"\" location already exists. Enter new Location.");
return ;
}
}
cmd = "ap location " + wLocation;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" +
cmd);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error adding Location : " + WebUtil.isError(dataNode));
}
location = this.URL + "AdvancedSSID&loc=" + wLocation+"&start=" + this.start;
}
this.onEnable = function(bEnable)
{
var vm = document.getElementsByName('rtsThreshold');
for (n = 0; n < vm.length; n++)
vm[n].disabled = bEnable;
var vm = document.getElementsByName('ageout');
for (n = 0; n < vm.length; n++)
vm[n].disabled = bEnable;
var vm = document.getElementsByName('hideSSID');
for (n = 0; n < vm.length; n++)
vm[n].disabled = bEnable;
var vm = document.getElementsByName('denyBroadcast');
for (n = 0; n < vm.length; n++)
vm[n].disabled = bEnable;
var vm = document.getElementsByName('maxRetries');
for (n = 0; n < vm.length; n++)
vm[n].disabled = bEnable;
var vm = document.getElementsByName('DTIMPeriod');
for (n = 0; n < vm.length; n++)
vm[n].disabled = bEnable;
var vm = document.getElementsByName('maxClients');
for (n = 0; n < vm.length; n++)
vm[n].disabled = bEnable;
var vm = document.getElementsByName('beaconPeriod');
for (n = 0; n < vm.length; n++)
vm[n].disabled = bEnable;
var vm = document.getElementsByName('aChannel');
for (n = 0; n < vm.length; n++)
vm[n].disabled = bEnable;
var vm = document.getElementsByName('bgChannel');
for (n = 0; n < vm.length; n++)
vm[n].disabled = bEnable;
var vm = document.getElementsByName('transmitPower');
for (n = 0; n < vm.length; n++)
vm[n].disabled = bEnable;
for (n = 0; n < 200; n++)
{
var vm = document.getElementsByName('aRate' + n);
for (k = 0; k < vm.length; k++)
vm[k].disabled = bEnable;
var vm = document.getElementsByName('bgRate' + n);
for (k = 0; k < vm.length; k++)
vm[k].disabled = bEnable;
}
var vm = document.getElementsByName('preamble');
if (vm.length > 0)
vm[0].disabled = true;
for (n = 0; n < 200; n++)
{
var vm = document.getElementsByName('sRate' + n);
for (k = 0; k < vm.length; k++)
vm[k].disabled = bEnable;
var vm = document.getElementsByName('bgsRate' + n);
for (k = 0; k < vm.length; k++)
vm[k].disabled = bEnable;
}
}
this.onAirMonitor = function()
{
this.onEnable(true);
}
this.onAP = function()
{
this.onEnable(false);
}
this.setArmAssign=function(val, opt)
{
switch(opt) {
case 1:
return ("disable"==val)? "selected":"";
case 2:
return ("single-band"==val)? "selected":"";
case 3:
return ("multi-band"==val)? "selected":"";
case 4:
return ("maintain"==val)? "selected":"";
default:
return "";
}
}
this.fourthScreen = function()
{
var tableHTML = "";
var myLocation = "0.0.0";
var phyType = "";
var bss = "";
var essId = "";
var amMode = "";
var aChannel = "";
var bgChannel = "";
var encType = "";
var preamble = "";
var rtsThreshold = "";
var txPower = "";
var retries = "";
var dtimPeriod = "";
var maxClients = "";
var beaconPeriod = "";
var enableAp = "";
var powerMgmt = "";
var ageOut = "";
var vlanId = "";
var hideSsid = "";
var denyBcast = "";
var preAuth = "";
var aRates = "";
var bgRates = "";
var wep1 = "";
var wep2 = "";
var wep3 = "";
var wep4 = "";
var wepTx = 1;
var country = "";
var tkipkey = "";
var tkippp = "";
var aeskey = "";
var aespp = "";
var pp = "";
var lmsIP = "";
var backupLmsIP = "";
var preAuth = "";
var apMTU = "";
var temp = 0;
prevLength = 0;
prevLength = prev11a.length;
prev11a[prevLength] = new Object;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap config location 0.0.0 phy-type a");
dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode));
return ;
}
var n = 1;
tableNode = dataNode.childNodes[0];
locale = AccessPoint.getValuePair(tableNode,
"Location (Bldg.Flr.Loc)");
bss = AccessPoint.getValuePair(tableNode, "BSSID");
aChannel = AccessPoint.getValuePair(tableNode, "Channel");
essId = AccessPoint.getValuePair(tableNode, "ESSID");
encType = AccessPoint.getValuePair(tableNode, "Encryption");
amMode = AccessPoint.getValuePair(tableNode, "Device Type");
preamble = AccessPoint.getValuePair(tableNode, "Short Preamble");
rtsThreshold = AccessPoint.getValuePair(tableNode,
"RTS Threshold (Bytes)");
txPower = AccessPoint.getValuePair(tableNode,
"Transmit Power (Level)");
retries = AccessPoint.getValuePair(tableNode, "Retry Limit");
dtimPeriod = AccessPoint.getValuePair(tableNode,
"DTIM Interval (beacon periods)");
maxClients = AccessPoint.getValuePair(tableNode, "Max Associations")
fwdMode = AccessPoint.getValuePair(tableNode,
"Forwarding Mode");
;
fwdMode=this.fwdModeMaps[fwdMode];
beaconPeriod = AccessPoint.getValuePair(tableNode,
"Beacon Period (millisecs)");
enableAp = AccessPoint.getValuePair(tableNode, "AP Radio");
powerMgmt = AccessPoint.getValuePair(tableNode, "Power Management");
ageOut = AccessPoint.getValuePair(tableNode,
"Station Ageout Time (secs)");
vlanId = AccessPoint.getValuePair(tableNode, "VLAN ID");
hideSsid = AccessPoint.getValuePair(tableNode, "Hidden SSID");
denyBcast = AccessPoint.getValuePair(tableNode,
"Deny_Broadcast Probes");
preAuth = AccessPoint.getValuePair(tableNode, "WPA2 Pre-Auth");
aRates = AccessPoint.getValuePair(tableNode, "Basic Rates");
supRates = AccessPoint.getValuePair(tableNode, "Transmit Rates");
country = AccessPoint.getValuePair(tableNode, "Country Code");
tkipkey = AccessPoint.getValuePair(tableNode, "WPA Hexkey");
tkippp = AccessPoint.getValuePair(tableNode, "WPA Passphrase");
aeskey = AccessPoint.getValuePair(tableNode, "WPA Hexkey");
aespp = AccessPoint.getValuePair(tableNode, "WPA Passphrase");
arm_assign =  AccessPoint.getValuePair(tableNode, "ARM Assignment");
arm_clientaware = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Client Aware"))? "checked": "";
arm_scanning = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Scanning"))? "checked": "";
arm_scantime = AccessPoint.getValuePair(tableNode, "ARM Scan Time (msecs)");
arm_scanint = AccessPoint.getValuePair(tableNode, "ARM Scan Interval (secs)");
arm_rapaware= ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Rogue AP Aware"))? "checked": "";
arm_voipaware= ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM VoIP Aware Scan"))? "checked": "";
arm_multiband= ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Multi Band Scan"))? "checked": "";
if("Disabled" == arm_assign)
arm_assign= "disable";
else if("Single-Band"== arm_assign)
arm_assign= "single-band";
else if("Multi-Band"== arm_assign)
arm_assign= "multi-band";
else if("Maintain"== arm_assign)
arm_assign= "maintain";
prev11a[prevLength].bss = bss;
prev11a[prevLength].essId = essId;
prev11a[prevLength].encType = encType;
prev11a[prevLength].amMode = amMode;
prev11a[prevLength].preamble = preamble;
prev11a[prevLength].rtsThreshold = rtsThreshold;
prev11a[prevLength].txPower = txPower;
prev11a[prevLength].retries = retries;
prev11a[prevLength].dtimPeriod = dtimPeriod;
prev11a[prevLength].maxClients = maxClients;
prev11a[prevLength].fwdMode = fwdMode;
prev11a[prevLength].beaconPeriod = beaconPeriod;
prev11a[prevLength].hideSsid = hideSsid;
prev11a[prevLength].vlanId = vlanId;
prev11a[prevLength].ageOut = ageOut;
prev11a[prevLength].powerMgmt = powerMgmt;
prev11a[prevLength].enableAp = enableAp;
prev11a[prevLength].denyBcast = denyBcast;
prev11a[prevLength].preAuth = preAuth;
prev11a[prevLength].aRates = aRates;
prev11a[prevLength].supRates = supRates;
prev11a[prevLength].armassign = arm_assign;
prev11a[prevLength].armclaware = arm_clientaware;
prev11a[prevLength].armrapaware = arm_rapaware;
prev11a[prevLength].armvoipaware = arm_voipaware;
prev11a[prevLength].armscanning = arm_scanning;
prev11a[prevLength].armmultiband = arm_multiband;
prev11a[prevLength].armscantime = arm_scantime;
prev11a[prevLength].armscanint = arm_scanint;
tableHTML += "<TD class=\"main-content\">";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Radio > </em> 802.11a</H2>";
tableHTML += this.getGlobalRFHeaderHTML("a");
tableHTML += "<DIV id=tabcontentscontainer>";
tableHTML += "<DIV class=genericcontainer id=80211a-config>";
var myDoc3 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show country");
var dataNode3 = null;
if (myDoc3 != null)
dataNode3 = WebUtil.getResult(myDoc3);
if (WebUtil.isError(dataNode3))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode3));
return ;
}
var n = 1;
var tableNode3 = dataNode3.childNodes[0];
var country =
tableNode3.childNodes[0].childNodes[0].firstChild.nodeValue;
var supRatesCmd = country + ",a";
var myDoc4 = WebUtil.execXml(WebUtil.execFPCliCommandXml +
"?show channels \"" + country + "\" a");
var dataNode4 = null;
if (myDoc4 != null)
dataNode4 = WebUtil.getResult(myDoc4);
if (WebUtil.isError(dataNode4))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode4));
return ;
}
var n = 1;
var tableNode4 = dataNode4.childNodes[1];
var locRates = null;
if (tableNode4.firstChild != null)
{
locRates = tableNode4.firstChild.nodeValue;
}
else
{
locRates = "";
this.bNoChannelsA = true;
}
tableHTML += "<table class=\"datatable\">";
if (!this.bNoChannelsA)
{
var preambleCheck = "";
if (preamble == "Enabled")
preambleCheck = "checked";
var powerMgmtCheck = "";
if (powerMgmt == "Enabled")
powerMgmtCheck = "checked";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell>RTS Threshold (bytes)</td><td><input type=\"text\" name=\"rtsThreshold\"  value=\"" + rtsThreshold + "\" align=\"left\" ></td><td class=labelcell>Ageout (secs)</td><td><input type=\"text\" name=\"ageout\"  value=\"" + ageOut + "\"></td></tr>";
var hideSsidCheck = "";
if (hideSsid == "Enabled")
hideSsidCheck = "checked";
var denyBcastEnable = "";
var denyBcastDisable = "";
if (denyBcast == "Enabled")
denyBcastEnable = "checked";
else if (denyBcast == "Disabled")
denyBcastDisable = "checked";
var preAuthEnable = "";
var preAuthDisable = "";
if (preAuth == "Enabled")
preAuthEnable = "checked";
else if (preAuth == "Disabled")
preAuthDisable = "checked";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Hide SSID</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"hideSSID\" value=\"enable\" align=\"left\" " + hideSsidCheck + "></td><td class=labelcell> Deny Broadcast</td><td><input type=\"radio\"  class=\"radiocheckbox\" name=\"denyBroadcast\" value=\"enable\" " + denyBcastEnable + "> Enable <input type=\"radio\"  class=\"radiocheckbox\" name=\"denyBroadcast\" value=\"disable\" " + denyBcastDisable + "> Disable </td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td class=labelcell>Max Retries</td><td><input type=\"text\" name=\"maxRetries\" value=\"" + retries + "\"></td><td class=labelcell>DTIM Period </td><td><input type=\"text\" name=\"DTIMPeriod\" value=\"" + dtimPeriod + "\"></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td class=labelcell>Max Clients</td><td><input type=\"text\" name=\"maxClients\" value=\"" + maxClients + "\"></td><td class=labelcell>Beacon Period (ms)</td><td><input type=\"text\" name=\"beaconPeriod\" value=\"" + beaconPeriod + "\"></td></tr>";
}
tableHTML +=
"<tr class=\"darkrow\" align=\"left\">";
tableHTML +="<td class=labelcell>Forward Mode </td><td>";
tableHTML +="<input type=radio class=\"radiocheckbox\" name=fwdMode ";
if (fwdMode==this.fwdModeMaps["Bridge"])
tableHTML += "CHECKED";
tableHTML +=">Bridge &nbsp;";
tableHTML +="<input type=radio class=\"radiocheckbox\" name=fwdMode ";
if (fwdMode==this.fwdModeMaps["Tunnel"])
tableHTML += "CHECKED";
tableHTML +=">Tunnel &nbsp;";
tableHTML +="</td></tr>";
var onCheck = "";
var offCheck = "";
if (enableAp == "Enabled")
onCheck = "checked";
else if (enableAp == "Disabled")
offCheck = "checked";
var amCheck = "";
var apCheck = "";
if (amMode == "am_mode")
amCheck = "checked";
else if (amMode == "ap_mode")
apCheck = "checked";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td class=labelcell>Initial Radio State</td><td><input type=\"radio\"   class=\"radiocheckbox\" name=\"rState\" value=\"enable\" " + onCheck + ">Up &nbsp; <input type=\"radio\"  class=\"radiocheckbox\"  name=\"rState\" value=\"disable\" " + offCheck + ">Down</td>";
if (this.bNoChannelsA)
{
tableHTML += "</tr>";
}
else
{
tableHTML +=
"<td class=labelcell>Mode</td><td><input type=\"radio\"  class=\"radiocheckbox\"  name=\"apMode\" value=\"ap_mode\" OnClick='AccessPoint.onAP()'" + apCheck + ">Access Point &nbsp;<input type=\"radio\"  class=\"radiocheckbox\"  OnClick='AccessPoint.onAirMonitor()' name=\"apMode\" value=\"am_mode\" " + amCheck + ">Air Monitor</td></tr>";
var chn34 = "";
var chn38 = "";
var chn42 = "";
var chn46 = "";
var chn36 = "";
var chn40 = "";
var chn44 = "";
var chn48 = "";
var chn52 = "";
var chn56 = "";
var chn60 = "";
var chn64 = "";
var chn100 = "";
var chn104 = "";
var chn108 = "";
var chn112 = "";
var chn116 = "";
var chn120 = "";
var chn124 = "";
var chn128 = "";
var chn132 = "";
var chn136 = "";
var chn140 = "";
var chn149 = "";
var chn153 = "";
var chn157 = "";
var chn161 = "";
var chn165 = "";
if (aChannel != "N/A")
{
if (aChannel == "34")
chn34 = "selected";
else if (aChannel == "36")
chn36 = "selected";
else if (aChannel == "38")
chn38 = "selected";
else if (aChannel == "42")
chn42 = "selected";
else if (aChannel == "46")
chn46 = "selected";
else if (aChannel == "40")
chn40 = "selected";
else if (aChannel == "44")
chn44 = "selected";
else if (aChannel == "48")
chn48 = "selected";
else if (aChannel == "52")
chn52 = "selected";
else if (aChannel == "56")
chn56 = "selected";
else if (aChannel == "60")
chn60 = "selected";
else if (aChannel == "64")
chn64 = "selected";
else if (aChannel == "100")
chn100 = "selected";
else if (aChannel == "104")
chn104 = "selected";
else if (aChannel == "108")
chn108 = "selected";
else if (aChannel == "112")
chn112 = "selected";
else if (aChannel == "116")
chn116 = "selected";
else if (aChannel == "120")
chn120 = "selected";
else if (aChannel == "124")
chn124 = "selected";
else if (aChannel == "128")
chn128 = "selected";
else if (aChannel == "132")
chn132 = "selected";
else if (aChannel == "136")
chn136 = "selected";
else if (aChannel == "140")
chn140 = "selected";
else if (aChannel == "149")
chn149 = "selected";
else if (aChannel == "153")
chn153 = "selected";
else if (aChannel == "157")
chn157 = "selected";
else if (aChannel == "161")
chn161 = "selected";
else if (aChannel == "165")
chn165 = "selected";
}
prev11a[prevLength].aChannel = aChannel;
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Default Channel</td><td align=\"left\"><SELECT name=\"aChannel\"  >";
var channelRatesArray = locRates.split(",");
for (myTemp = 0; myTemp < channelRatesArray.length; myTemp++)
{
if (channelRatesArray[myTemp] == 34)
{
tableHTML += "<option value=\"34\" " + chn34 +
">34</option>";
continue;
}
else if (channelRatesArray[myTemp] == 36)
{
tableHTML += "<option value=\"36\" " + chn36 +
">36</option>";
continue;
}
else if (channelRatesArray[myTemp] == 38)
{
tableHTML += "<option value=\"38\" " + chn38 +
">38</option>";
continue;
}
else if (channelRatesArray[myTemp] == 40)
{
tableHTML += "<option value=\"40\" " + chn40 +
">40</option>";
continue;
}
else if (channelRatesArray[myTemp] == 42)
{
tableHTML += "<option value=\"42\" " + chn42 +
">42</option>";
continue;
}
else if (channelRatesArray[myTemp] == 44)
{
tableHTML += "<option value=\"44\" " + chn44 +
">44</option>";
continue;
}
else if (channelRatesArray[myTemp] == 46)
{
tableHTML += "<option value=\"46\" " + chn46 +
">46</option>";
continue;
}
else if (channelRatesArray[myTemp] == 48)
{
tableHTML += "<option value=\"48\" " + chn48 +
">48</option>";
continue;
}
else if (channelRatesArray[myTemp] == 52)
{
tableHTML += "<option value=\"52\" " + chn52 +
">52</option>";
continue;
}
else if (channelRatesArray[myTemp] == 56)
{
tableHTML += "<option value=\"56\" " + chn56 +
">56</option>";
continue;
}
else if (channelRatesArray[myTemp] == 60)
{
tableHTML += "<option value=\"60\" " + chn60 +
">60</option>";
continue;
}
else if (channelRatesArray[myTemp] == 64)
{
tableHTML += "<option value=\"64\" " + chn64 +
">64</option>";
continue;
}
else if (channelRatesArray[myTemp] == 100)
{
tableHTML += "<option value=\"100\" " + chn100 +
">100</option>";
continue;
}
else if (channelRatesArray[myTemp] == 104)
{
tableHTML += "<option value=\"104\" " + chn104 +
">104</option>";
continue;
}
else if (channelRatesArray[myTemp] == 108)
{
tableHTML += "<option value=\"108\" " + chn108 +
">108</option>";
continue;
}
else if (channelRatesArray[myTemp] == 112)
{
tableHTML += "<option value=\"112\" " + chn112 +
">112</option>";
continue;
}
else if (channelRatesArray[myTemp] == 116)
{
tableHTML += "<option value=\"116\" " + chn116 +
">116</option>";
continue;
}
else if (channelRatesArray[myTemp] == 120)
{
tableHTML += "<option value=\"120\" " + chn120 +
">120</option>";
continue;
}
else if (channelRatesArray[myTemp] == 124)
{
tableHTML += "<option value=\"124\" " + chn124 +
">124</option>";
continue;
}
else if (channelRatesArray[myTemp] == 128)
{
tableHTML += "<option value=\"128\" " + chn128 +
">128</option>";
continue;
}
else if (channelRatesArray[myTemp] == 132)
{
tableHTML += "<option value=\"132\" " + chn132 +
">132</option>";
continue;
}
else if (channelRatesArray[myTemp] == 136)
{
tableHTML += "<option value=\"136\" " + chn136 +
">136</option>";
continue;
}
else if (channelRatesArray[myTemp] == 140)
{
tableHTML += "<option value=\"140\" " + chn140 +
">140</option>";
continue;
}
else if (channelRatesArray[myTemp] == 149)
{
tableHTML += "<option value=\"149\" " + chn149 +
">149</option>";
continue;
}
else if (channelRatesArray[myTemp] == 153)
{
tableHTML += "<option value=\"153\" " + chn153 +
">153</option>";
continue;
}
else if (channelRatesArray[myTemp] == 157)
{
tableHTML += "<option value=\"157\" " + chn157 +
">157</option>";
continue;
}
else if (channelRatesArray[myTemp] == 161)
{
tableHTML += "<option value=\"161\" " + chn161 +
">161</option>";
continue;
}
else if (channelRatesArray[myTemp] == 165)
{
tableHTML += "<option value=\"165\" " + chn165 +
">165</option>";
continue;
}
}
tableHTML += "</SELECT></td>";
var myDoc4 = WebUtil.execXml(WebUtil.execFPCliCommandXml +
"?show power-levels \"" + country + "\" a");
var dataNode4 = null;
if (myDoc4 != null)
dataNode4 = WebUtil.getResult(myDoc4);
if (WebUtil.isError(dataNode4))
{
alert("Error accessing the AP information : " +
WebUtil.isError(dataNode4));
return ;
}
var n = 1;
var tableNode4 = dataNode4.childNodes[1];
powerA = tableNode4.firstChild.nodeValue.split(',');
var txPwrA = new Array();
for (n = 0; n < powerA.length; n++)
{
if (txPower == n)
{
txPwrA[n] = "selected";
}
else
{
txPwrA[n] = "";
}
}
prev11a[prevLength].txPower = txPower;
tableHTML +=
"<td align=\"top\" class=labelcell>Initial Transmit Power</td><td align=\"left\">&nbsp;<SELECT name=\"transmitPower\"  size=\"1\">";
for (n = 0; n < powerA.length; n++)
{
var pW = Math.round(Math.pow(10, powerA[n] / 10) * 1000) /
1000;
tableHTML += "<option value='" + powerA[n] + "dBm' " +
txPwrA[n] + ">" + powerA[n] + " dBm(" + pW +
" mW)</option>";
}
tableHTML += "</SELECT></td></tr>";
prev11a[prevLength].a6 = "";
prev11a[prevLength].a9 = "";
prev11a[prevLength].a12 = "";
prev11a[prevLength].a18 = "";
prev11a[prevLength].a24 = "";
prev11a[prevLength].a36 = "";
prev11a[prevLength].a48 = "";
prev11a[prevLength].a54 = "";
var a6 = "";
var a9 = "";
var a12 = "";
var a18 = "";
var a24 = "";
var a36 = "";
var a48 = "";
var a54 = "";
var myTemp = 0;
var aRatesArray = aRates.split(",");
for (myTemp = 0; myTemp < aRatesArray.length; myTemp++)
{
if (aRatesArray[myTemp] == 6)
{
a6 = "checked";
prev11a[prevLength].a6 = 6;
continue;
}
if (aRatesArray[myTemp] == 9)
{
a9 = "checked";
prev11a[prevLength].a9 = 9;
continue;
}
if (aRatesArray[myTemp] == 12)
{
a12 = "checked";
prev11a[prevLength].a12 = 12;
continue;
}
if (aRatesArray[myTemp] == 18)
{
a18 = "checked";
prev11a[prevLength].a18 = 18;
continue;
}
if (aRatesArray[myTemp] == 24)
{
a24 = "checked";
prev11a[prevLength].a24 = 24;
continue;
}
if (aRatesArray[myTemp] == 36)
{
a36 = "checked";
prev11a[prevLength].a36 = 36;
continue;
}
if (aRatesArray[myTemp] == 48)
{
a48 = "checked";
prev11a[prevLength].a48 = 48;
continue;
}
if (aRatesArray[myTemp] == 54)
{
a54 = "checked";
prev11a[prevLength].a54 = 54;
continue;
}
}
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell>Basic Rates (Mbps)</td><td colspan=\"3\"><input type=\"checkbox\"  class=\"radiocheckbox\"  name=\"aRate6\" value=\"6\" " + a6 + ">6 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"aRate9\" value=\"9\" " + a9 + ">9 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"aRate12\" value=\"12\" " + a12 + ">12 &nbsp;<input type=\"checkbox\"   class=\"radiocheckbox\" name=\"aRate18\" value=\"18\" " + a18 + ">18 &nbsp;<input type=\"checkbox\"   class=\"radiocheckbox\" name=\"aRate24\" value=\"24\" " + a24 + ">24 &nbsp;<input type=\"checkbox\" class=\"radiocheckbox\" name=\"aRate36\" value=\"36\" " + a36 + ">36 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"aRate48\" value=\"48\" " + a48 + ">48 &nbsp;<input type=\"checkbox\" class=\"radiocheckbox\" name=\"aRate54\" value=\"54\" " + a54 + ">54 &nbsp;</td></tr>";
var s6 = "";
var s9 = "";
var s12 = "";
var s18 = "";
var s24 = "";
var s36 = "";
var s48 = "";
var s54 = "";
var myTemp = 0;
var sRatesArray = supRates.split(",");
prev11a[prevLength].s6 = "";
prev11a[prevLength].s9 = "";
prev11a[prevLength].s12 = "";
prev11a[prevLength].s18 = "";
prev11a[prevLength].s24 = "";
prev11a[prevLength].s36 = "";
prev11a[prevLength].s48 = "";
prev11a[prevLength].s54 = "";
for (myTemp = 0; myTemp < sRatesArray.length; myTemp++)
{
if (sRatesArray[myTemp] == 6)
{
s6 = "checked";
prev11a[prevLength].s6 = 6;
continue;
}
if (sRatesArray[myTemp] == 9)
{
s9 = "checked";
prev11a[prevLength].s9 = 9;
continue;
}
if (sRatesArray[myTemp] == 12)
{
s12 = "checked";
prev11a[prevLength].s12 = 12;
continue;
}
if (sRatesArray[myTemp] == 18)
{
s18 = "checked";
prev11a[prevLength].s18 = 18;
continue;
}
if (sRatesArray[myTemp] == 24)
{
s24 = "checked";
prev11a[prevLength].s24 = 24;
continue;
}
if (sRatesArray[myTemp] == 36)
{
s36 = "checked";
prev11a[prevLength].s36 = 36;
continue;
}
if (sRatesArray[myTemp] == 48)
{
s48 = "checked";
prev11a[prevLength].s48 = 48;
continue;
}
if (sRatesArray[myTemp] == 54)
{
s54 = "checked";
prev11a[prevLength].s54 = 54;
continue;
}
}
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell>Supported Rates (Mbps)</td><td colspan=\"3\"><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate6\" value=\"6\" " + s6 + ">6 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate9\" value=\"9\" " + s9 + ">9 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate12\" value=\"12\" " + s12 + ">12 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\"  name=\"sRate18\" value=\"18\" " + s18 + ">18 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate24\" value=\"24\" " + s24 + ">24 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate36\" value=\"36\" " + s36 + ">36 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate48\" value=\"48\" " + s48 + ">48 &nbsp;<input type=\"checkbox\" class=\"radiocheckbox\" name=\"sRate54\" value=\"54\" " + s54 + ">54 &nbsp;</td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>ARM Assignment</td><td align=\"left\"><SELECT name=\"armassign\" ><option value=\"disable\" "+this.setArmAssign(arm_assign, 1)+">Disabled</option>";
tableHTML +=
"<option value=\"single-band\" "+this.setArmAssign(arm_assign, 2)+">Single Band</option>";
tableHTML +=
"<option value=\"multi-band\" "+this.setArmAssign(arm_assign, 3)+">Multi Band</option>";
tableHTML +=
"<option value=\"maintain\" "+this.setArmAssign(arm_assign, 4)+">Maintain</option></select></td>";
tableHTML +=
"</td><td align=\"top\" class=labelcell>ARM Client Aware</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armclaware\" value=\"enable\" align=\"left\" " + arm_clientaware + "></td></tr>";
tableHTML +=
"</td><td align=\"top\" class=labelcell>ARM Rogue AP Aware</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armrapaware\" value=\"enable\" align=\"left\" " + arm_rapaware + "></td>";
tableHTML +=
"</td><td align=\"top\" class=labelcell>ARM VoIP Aware Scan</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armvoipaware\" value=\"enable\" align=\"left\" " + arm_voipaware + "></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>ARM Scanning</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armscanning\" value=\"enable\" align=\"left\" " + arm_scanning + "></td>";
tableHTML +="<td align=\"top\" class=labelcell>ARM Multi Band Scan</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armmultiband\" value=\"enable\" align=\"left\" " + arm_multiband + "></td></tr>";
tableHTML +="<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>ARM Scan Time (msecs) </td><td> <input type=\"text\" name=\"armscantime\" value=\""+arm_scantime+"\" align=\"left\"></td>";
tableHTML +=
"<td align=\"top\" class=labelcell>ARM Scan Interval (secs) </td><td> <input type=\"text\" name=\"armscanint\" value=\""+arm_scanint+"\" align=\"left\"></td></tr>";
tableHTML += "</table>";
}
tableHTML += "<div id=\"togglecommands\" class=genericacontainer>";
tableHTML +=
"<table><tr align=\"right\"><td><input type=\"button\"  " +
WebUtil.isMaster() +
" name=\"\" value=\"Apply\" class=\"button\" onclick=\"AccessPoint.aHandler(\'" + myLocation + "', 'OK')\"> &nbsp;";
tableHTML += "<input type=\"button\" name=\"11bg\"  " +
WebUtil.isMaster() +
" value=\"Clear\" class=\"button\" onclick='AccessPoint.displayGlobalRFConfigA()'></td></tr></table>";
var rfA = "11A";
tableHTML += "<br><div id=\"commands-container\">";
tableHTML += "<div id='commandStatus'>&nbsp;</div>";
tableHTML +=
"<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"AccessPoint.toggleCommandsA(this, \'" + myLocation + "', \'" + rfA + "');\">View Commands</a></div>";
tableHTML += "<div id=\"commands\"></div>";
tableHTML += "</div>";
tableHTML += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
if (!this.bNoChannelsA)
{
if (amMode == "am_mode")
this.onAirMonitor();
}
AccessPoint.cmdStatus();
}
this.displayGlobalRFConfigA = function()
{
return this.fourthScreen();
}
this.fifthScreen = function()
{
var tableHTML = "";
var myLocation = "0.0.0";
var phyType = "";
var bss = "";
var essId = "";
var amMode = "";
var aChannel = "";
var bgChannel = "";
var encType = "";
var preamble = "";
var rtsThreshold = "";
var txPower = "";
var retries = "";
var dtimPeriod = "";
var maxClients = "";
var fwdMode = "";
var beaconPeriod = "";
var enableAp = "";
var powerMgmt = "";
var ageOut = "";
var vlanId = "";
var hideSsid = "";
var denyBcast = "";
var preAuth = "";
var aRates = "";
var bgRates = "";
var bgsRates = "";
var wep1 = "";
var wep2 = "";
var wep3 = "";
var wep4 = "";
var wepTx = 1;
var country = "";
var tkipkey = "";
var tkippp = "";
var aeskey = "";
var aespp = "";
var pp = "";
var lmsIP = "";
var backupLmsIP = "";
var apMTU = "";
var temp = 0;
prevLength = 0;
prevLength = prev11bg.length;
prev11bg[prevLength] = new Object;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap config location 0.0.0 phy-type g");
dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode));
return ;
}
var n = 1;
tableNode = dataNode.childNodes[0];
locale = AccessPoint.getValuePair(tableNode,
"Location (Bldg.Flr.Loc)");
bss = AccessPoint.getValuePair(tableNode, "BSSID");
bgChannel = AccessPoint.getValuePair(tableNode, "Channel");
essId = AccessPoint.getValuePair(tableNode, "ESSID");
encType = AccessPoint.getValuePair(tableNode, "Encryption");
amMode = AccessPoint.getValuePair(tableNode, "Device Type");
preamble = AccessPoint.getValuePair(tableNode, "Short Preamble");
rtsThreshold = AccessPoint.getValuePair(tableNode,
"RTS Threshold (Bytes)");
txPower = AccessPoint.getValuePair(tableNode,
"Transmit Power (Level)");
retries = AccessPoint.getValuePair(tableNode, "Retry Limit");
dtimPeriod = AccessPoint.getValuePair(tableNode,
"DTIM Interval (beacon periods)");
maxClients = AccessPoint.getValuePair(tableNode, "Max Associations")
fwdMode = AccessPoint.getValuePair(tableNode,
"Forwarding Mode");
fwdMode=this.fwdModeMaps[fwdMode];
beaconPeriod = AccessPoint.getValuePair(tableNode,
"Beacon Period (millisecs)");
enableAp = AccessPoint.getValuePair(tableNode, "AP Radio");
powerMgmt = AccessPoint.getValuePair(tableNode, "Power Management");
ageOut = AccessPoint.getValuePair(tableNode,
"Station Ageout Time (secs)");
vlanId = AccessPoint.getValuePair(tableNode, "VLAN ID");
hideSsid = AccessPoint.getValuePair(tableNode, "Hidden SSID");
denyBcast = AccessPoint.getValuePair(tableNode,
"Deny_Broadcast Probes");
preAuth = AccessPoint.getValuePair(tableNode, "WPA2 Pre-Auth");
bgRates = AccessPoint.getValuePair(tableNode, "Basic Rates");
supRates = AccessPoint.getValuePair(tableNode, "Transmit Rates");
country = AccessPoint.getValuePair(tableNode, "Country Code");
tkipkey = AccessPoint.getValuePair(tableNode, "WPA Hexkey");
tkippp = AccessPoint.getValuePair(tableNode, "WPA Passphrase");
aeskey = AccessPoint.getValuePair(tableNode, "WPA Hexkey");
aespp = AccessPoint.getValuePair(tableNode, "WPA Passphrase");
arm_assign =  AccessPoint.getValuePair(tableNode, "ARM Assignment");
arm_clientaware = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Client Aware"))? "checked": "";
arm_rapaware = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Rogue AP Aware"))? "checked": "";
arm_voipaware = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM VoIP Aware Scan"))? "checked": "";
arm_scanning = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Scanning"))? "checked": "";
arm_multiband = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Multi Band Scan"))? "checked": "";
arm_scantime = AccessPoint.getValuePair(tableNode, "ARM Scan Time (msecs)");
arm_scanint = AccessPoint.getValuePair(tableNode, "ARM Scan Interval (secs)");
if("Disabled" == arm_assign)
arm_assign= "disable";
else if("Single-Band"== arm_assign)
arm_assign= "single-band";
else if("Multi-Band"== arm_assign)
arm_assign= "multi-band";
else if("Maintain"== arm_assign)
arm_assign= "maintain";
prev11bg[prevLength].bss = bss;
prev11bg[prevLength].essId = essId;
prev11bg[prevLength].encType = encType;
prev11bg[prevLength].amMode = amMode;
prev11bg[prevLength].preamble = preamble;
prev11bg[prevLength].rtsThreshold = rtsThreshold;
prev11bg[prevLength].txPower = txPower;
prev11bg[prevLength].retries = retries;
prev11bg[prevLength].dtimPeriod = dtimPeriod;
prev11bg[prevLength].maxClients = maxClients;
prev11bg[prevLength].fwdMode = fwdMode;
prev11bg[prevLength].beaconPeriod = beaconPeriod;
prev11bg[prevLength].enableAp = enableAp;
prev11bg[prevLength].powerMgmt = powerMgmt;
prev11bg[prevLength].ageOut = ageOut;
prev11bg[prevLength].vlanId = vlanId;
prev11bg[prevLength].hideSsid = hideSsid;
prev11bg[prevLength].denyBcast = denyBcast;
prev11bg[prevLength].preAuth = preAuth;
prev11bg[prevLength].bgRates = bgRates;
prev11bg[prevLength].supRates = supRates;
prev11bg[prevLength].bgChannel = bgChannel;
if (supRates == "1,2,5,11,6,9,12,18,24,36,48,54")
prev11bg[prevLength].supRates =
"1,2,5,6,9,11,12,18,24,36,48,54";
prev11bg[prevLength].armassign = arm_assign;
prev11bg[prevLength].armclaware = arm_clientaware;
prev11bg[prevLength].armrapaware = arm_rapaware;
prev11bg[prevLength].armvoipaware = arm_voipaware;
prev11bg[prevLength].armscanning = arm_scanning;
prev11bg[prevLength].armmultiband = arm_multiband;
prev11bg[prevLength].armscantime = arm_scantime;
prev11bg[prevLength].armscanint = arm_scanint;
tableHTML += "<TD class=\"main-content\">";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Radio > </em> 802.11b/g</H2>";
tableHTML += this.getGlobalRFHeaderHTML("b");
tableHTML += "<DIV id=tabcontentscontainer>";
tableHTML += "<DIV class=genericcontainer id=80211bg-config>";
tableHTML += "<table class=\"datatable\">";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell>RTS Threshold (bytes)</td><td><input type=\"text\" name=\"rtsThreshold\" value=\"" + rtsThreshold + "\" align=\"left\"></td><td class=labelcell>Ageout (secs)</td><td><input type=\"text\" name=\"ageout\" value=\"" + ageOut + "\"></td></tr>";
var hideSsidCheck = "";
if (hideSsid == "Enabled")
hideSsidCheck = "checked";
var denyBcastEnable = "";
var denyBcastDisable = "";
if (denyBcast == "Enabled")
denyBcastEnable = "checked";
else if (denyBcast == "Disabled")
denyBcastDisable = "checked";
var preAuthEnable = "";
var preAuthDisable = "";
if (preAuth == "Enabled")
preAuthEnable = "checked";
else if (preAuth == "Disabled" || preAuth == "N/A")
preAuthDisable = "checked";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Hide SSID</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"hideSSID\" value=\"enable\" align=\"left\" " + hideSsidCheck + "></td><td class=labelcell> Deny Broadcast</td><td><input type=\"radio\"  class=\"radiocheckbox\" name=\"denyBroadcast\" value=\"enable\" " + denyBcastEnable + "> Enable <input type=\"radio\"  class=\"radiocheckbox\" name=\"denyBroadcast\" value=\"disable\" " + denyBcastDisable + "> Disable </td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td class=labelcell>Max Retries</td><td><input type=\"text\" name=\"maxRetries\" value=\"" + retries + "\"></td><td class=labelcell>DTIM Period </td><td><input type=\"text\" name=\"DTIMPeriod\" value=\"" + dtimPeriod + "\"></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td class=labelcell>Max Clients</td><td><input type=\"text\" name=\"maxClients\" value=\"" + maxClients + "\"></td><td class=labelcell>Beacon Period (ms) </td><td><input type=\"text\" name=\"beaconPeriod\" value=\"" + beaconPeriod + "\"></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\">";
tableHTML +="<td class=labelcell>Forward Mode </td><td>";
tableHTML +="<input type=radio class=\"radiocheckbox\" name=fwdMode ";
if (fwdMode==this.fwdModeMaps["Bridge"])
tableHTML += "CHECKED";
tableHTML +=">Bridge &nbsp;";
tableHTML +="<input type=radio class=\"radiocheckbox\" name=fwdMode ";
if (fwdMode==this.fwdModeMaps["Tunnel"])
tableHTML += "CHECKED";
tableHTML +=">Tunnel &nbsp;";
tableHTML +="</td></tr>";
var onCheck = "";
var offCheck = "";
if (enableAp == "Enabled")
onCheck = "checked";
else if (enableAp == "Disabled")
offCheck = "checked";
var amCheck = "";
var apCheck = "";
if (amMode == "am_mode")
amCheck = "checked";
else if (amMode == "ap_mode")
apCheck = "checked";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td class=labelcell>Initial Radio State</td><td><input type=\"radio\"  class=\"radiocheckbox\" name=\"rState\" value=\"enable\" " + onCheck + ">Up &nbsp; <input type=\"radio\"  class=\"radiocheckbox\" name=\"rState\" value=\"disable\" " + offCheck + ">Down</td><td class=labelcell>Mode</td><td><input type=\"radio\"  class=\"radiocheckbox\" name=\"apMode\" value=\"ap_mode\" OnClick='AccessPoint.onAP()'" + apCheck + ">Access Point &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" OnClick='AccessPoint.onAirMonitor()' name=\"apMode\" value=\"am_mode\" " + amCheck + ">Air Monitor</td></tr>";
var myDoc30 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show country");
var dataNode30 = null;
if (myDoc30 != null)
dataNode30 = WebUtil.getResult(myDoc30);
if (WebUtil.isError(dataNode30))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode30));
return ;
}
var n = 1;
var tableNode30 = dataNode30.childNodes[0];
var country =
tableNode30.childNodes[0].childNodes[0].firstChild.nodeValue;
var supRatesCmd = country + ",g";
var myDoc4 = WebUtil.execXml(WebUtil.execFPCliCommandXml +
"?show channels \"" + country + "\" g");
var dataNode4 = null;
if (myDoc4 != null)
dataNode4 = WebUtil.getResult(myDoc4);
if (WebUtil.isError(dataNode4))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode4));
return ;
}
var tableNode4 = dataNode4.childNodes[1];
var locRates = tableNode4.firstChild.nodeValue;
var chn1 = "";
var chn2 = "";
var chn3 = "";
var chn4 = "";
var chn5 = "";
var chn6 = "";
var chn7 = "";
var chn8 = "";
var chn9 = "";
var chn10 = "";
var chn11 = "";
var chn12 = "";
var chn13 = "";
var chn14 = "";
if (bgChannel != "N/A")
{
if (bgChannel == "1")
chn1 = "selected";
else if (bgChannel == "2")
chn2 = "selected";
else if (bgChannel == "3")
chn3 = "selected";
else if (bgChannel == "4")
chn4 = "selected";
else if (bgChannel == "5")
chn5 = "selected";
else if (bgChannel == "6")
chn6 = "selected";
else if (bgChannel == "7")
chn7 = "selected";
else if (bgChannel == "8")
chn8 = "selected";
else if (bgChannel == "9")
chn9 = "selected";
else if (bgChannel == "10")
chn10 = "selected";
else if (bgChannel == "11")
chn11 = "selected";
else if (bgChannel == "12")
chn12 = "selected";
else if (bgChannel == "13")
chn13 = "selected";
else if (bgChannel == "14")
chn14 = "selected";
}
tableHTML += "<tr class=\"darkrow\" align=\"left\">";
tableHTML +=
"<td align=\"top\" class=labelcell>Default Channel</td><td><SELECT name=\"bgChannel\">";
var myTemp = 0;
var channelRatesArray = locRates.split(",");
for (myTemp = 0; myTemp < channelRatesArray.length; myTemp++)
{
if (channelRatesArray[myTemp] == 1)
{
tableHTML += "<option value=\"1\" " + chn1 + ">1</option>";
continue;
}
else if (channelRatesArray[myTemp] == 2)
{
tableHTML += "<option value=\"2\" " + chn2 + ">2</option>";
continue;
}
else if (channelRatesArray[myTemp] == 3)
{
tableHTML += "<option value=\"3\" " + chn3 + ">3</option>";
continue;
}
else if (channelRatesArray[myTemp] == 4)
{
tableHTML += "<option value=\"4\" " + chn4 + ">4</option>";
continue;
}
else if (channelRatesArray[myTemp] == 5)
{
tableHTML += "<option value=\"5\" " + chn5 + ">5</option>";
continue;
}
else if (channelRatesArray[myTemp] == 6)
{
tableHTML += "<option value=\"6\" " + chn6 + ">6</option>";
continue;
}
else if (channelRatesArray[myTemp] == 7)
{
tableHTML += "<option value=\"7\" " + chn7 + ">7</option>";
continue;
}
else if (channelRatesArray[myTemp] == 8)
{
tableHTML += "<option value=\"8\" " + chn8 + ">8</option>";
continue;
}
else if (channelRatesArray[myTemp] == 9)
{
tableHTML += "<option value=\"9\" " + chn9 + ">9</option>";
continue;
}
else if (channelRatesArray[myTemp] == 10)
{
tableHTML += "<option value=\"10\" " + chn10 +
">10</option>";
continue;
}
else if (channelRatesArray[myTemp] == 11)
{
tableHTML += "<option value=\"11\" " + chn11 +
">11</option>";
continue;
}
else if (channelRatesArray[myTemp] == 12)
{
tableHTML += "<option value=\"12\" " + chn12 +
">12</option>";
continue;
}
else if (channelRatesArray[myTemp] == 13)
{
tableHTML += "<option value=\"13\" " + chn13 +
">13</option>";
continue;
}
else if (channelRatesArray[myTemp] == 14)
{
tableHTML += "<option value=\"14\" " + chn14 +
">14</option>";
continue;
}
}
tableHTML += "</SELECT></td>";
var myDoc4 = WebUtil.execXml(WebUtil.execFPCliCommandXml +
"?show power-levels \"" + country + "\" g");
var dataNode4 = null;
if (myDoc4 != null)
dataNode4 = WebUtil.getResult(myDoc4);
if (WebUtil.isError(dataNode4))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode4));
return ;
}
var n = 1;
var tableNode4 = dataNode4.childNodes[1];
powerBG = tableNode4.firstChild.nodeValue.split(',');
var txPwrBG = new Array();
for (n = 0; n < powerBG.length; n++)
{
if (txPower == n)
{
txPwrBG[n] = "selected";
}
else
{
txPwrBG[n] = "";
}
}
tableHTML +=
"<td align=\"top\" class=labelcell>Initial Transmit Power</td><td align=\"left\">&nbsp;<SELECT name=\"transmitPower\" size=\"1\">";
for (n = 0; n < powerBG.length; n++)
{
var pW = Math.round(Math.pow(10, powerBG[n] / 10) * 1000) /
1000;
tableHTML += "<option value='" + powerBG[n] + "dBm' " +
txPwrBG[n] + ">" + powerBG[n] + " dBm(" + pW +
" mW)</option>";
}
tableHTML += "</SELECT></td></tr>";
var preambleCheck = "";
if (preamble == "Enabled")
preambleCheck = "checked";
var powerMgmtCheck = "";
if (powerMgmt == "Enabled")
powerMgmtCheck = "checked";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Short Preamble</td><td colspan=\"3\"><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"preamble\" value=\"enable\" align=\"left\" " + preambleCheck + "></td></tr>";
var bg1 = "";
var bg2 = "";
var bg5 = "";
var bg6 = "";
var bg9 = "";
var bg11 = "";
var bg12 = "";
var bg18 = "";
var bg24 = "";
var bg36 = "";
var bg48 = "";
var bg54 = "";
var myTemp = 0;
var bgRatesArray = bgRates.split(",");
for (myTemp = 0; myTemp < bgRatesArray.length; myTemp++)
{
if (bgRatesArray[myTemp] == 1)
{
bg1 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 2)
{
bg2 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 5)
{
bg5 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 6)
{
bg6 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 9)
{
bg9 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 11)
{
bg11 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 12)
{
bg12 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 18)
{
bg18 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 24)
{
bg24 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 36)
{
bg36 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 48)
{
bg48 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 54)
{
bg54 = "checked";
continue;
}
}
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Basic Rates (Mbps)</td><td colspan=\"3\"><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate1\" value=\"1\" " + bg1 + ">1 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate2\" value=\"2\" " + bg2 + ">2 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate5\" value=\"5\" " + bg5 + ">5 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate6\" value=\"6\" " + bg6 + ">6 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate9\" value=\"9\" " + bg9 + ">9 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate11\" value=\"11\" " + bg11 + ">11 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate12\" value=\"12\" " + bg12 + ">12 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate18\" value=\"18\" " + bg18 + ">18 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate24\" value=\"24\" " + bg24 + ">24 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate36\" value=\"36\" " + bg36 + ">36 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate48\" value=\"48\" " + bg48 + ">48 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate54\" value=\"54\" " + bg54 + ">54 &nbsp;</td></tr>";
var bgs1 = "";
var bgs2 = "";
var bgs5 = "";
var bgs6 = "";
var bgs9 = "";
var bgs11 = "";
var bgs12 = "";
var bgs18 = "";
var bgs24 = "";
var bgs36 = "";
var bgs48 = "";
var bgs54 = "";
var myTemp = 0;
var bgsRatesArray = supRates.split(",");
for (myTemp = 0; myTemp < bgsRatesArray.length; myTemp++)
{
if (bgsRatesArray[myTemp] == 1)
{
bgs1 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 2)
{
bgs2 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 5)
{
bgs5 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 6)
{
bgs6 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 9)
{
bgs9 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 11)
{
bgs11 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 12)
{
bgs12 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 18)
{
bgs18 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 24)
{
bgs24 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 36)
{
bgs36 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 48)
{
bgs48 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 54)
{
bgs54 = "checked";
continue;
}
}
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Supported Rates (Mbps)</td><td colspan=\"3\"><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate1\" value=\"1\" " + bgs1 + ">1 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate2\" value=\"2\" " + bgs2 + ">2 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate5\" value=\"5\" " + bgs5 + ">5 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate6\" value=\"6\" " + bgs6 + ">6 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate9\" value=\"9\" " + bgs9 + ">9 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate11\" value=\"11\" " + bgs11 + ">11 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate12\" value=\"12\" " + bgs12 + ">12 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate18\" value=\"18\" " + bgs18 + ">18 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate24\" value=\"24\" " + bgs24 + ">24 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate36\" value=\"36\" " + bgs36 + ">36 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate48\" value=\"48\" " + bgs48 + ">48 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate54\" value=\"54\" " + bgs54 + ">54 &nbsp;</td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>ARM Assignment</td><td align=\"left\"><SELECT name=\"armassign\" ><option value=\"disable\" "+this.setArmAssign(arm_assign, 1)+">Disabled</option>";
tableHTML +=
"<option value=\"single-band\" "+this.setArmAssign(arm_assign, 2)+">Single Band</option>";
tableHTML +=
"<option value=\"multi-band\" "+this.setArmAssign(arm_assign, 3)+">Multi Band</option>";
tableHTML +=
"<option value=\"maintain\" "+this.setArmAssign(arm_assign, 4)+">Maintain</option></select></td>";
tableHTML +=
"<td align=\"top\" class=labelcell>ARM Client Aware</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armclaware\" value=\"enable\" align=\"left\" " + arm_clientaware + "></td></tr>";
tableHTML +=
"<tr><td align=\"top\" class=labelcell>ARM Rogue AP Aware</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armrapaware\" value=\"enable\" align=\"left\" " + arm_rapaware + "></td>";
tableHTML +=
"<td align=\"top\" class=labelcell>ARM VoIP Aware Scan</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armvoipaware\" value=\"enable\" align=\"left\" " + arm_voipaware + "></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>ARM Scanning</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armscanning\" value=\"enable\" align=\"left\" " + arm_scanning + "></td>";
tableHTML +="<td align=\"top\" class=labelcell>ARM Multi Band Scan </td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armmultiband\" value=\"enable\" align=\"left\" " + arm_multiband + "></td></tr>";
tableHTML +="<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>ARM Scan Time (msecs) </td><td> <input type=\"text\" name=\"armscantime\" value=\""+arm_scantime+"\" align=\"left\"></td>";
tableHTML +=
"<td align=\"top\" class=labelcell>ARM Scan Interval (secs) </td><td> <input type=\"text\" name=\"armscanint\" value=\""+arm_scanint+"\" align=\"left\"></td></tr>";
tableHTML += "</table>";
tableHTML += "<div id=\"togglecommands\">";
tableHTML +=
"<table><tr align=\"right\"><td><input type=\"button\" name=\"\" " + WebUtil.isMaster() + "value=\"Apply\" class=\"button\" align=\"right\" onclick=\"AccessPoint.bgHandler(\'" + myLocation + "', 'OK')\"> &nbsp;";
tableHTML +=
"<input type=\"button\" name=\"11bg\" value=\"Clear\" class=\"button\" " + WebUtil.isMaster() + "onclick='AccessPoint.displayGlobalRFConfigBG()'></td></tr></table>";
var rfBG = "11BG";
tableHTML += "<div id='commandStatus'>&nbsp;</div>";
tableHTML += "<br><div id=\"commands-container\">";
tableHTML +=
"<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"AccessPoint.toggleCommandsA(this, \'" + myLocation + "', \'" + rfBG + "');\">View Commands</a></div>";
tableHTML += "<div id=\"commands\"></div>";
tableHTML += "</div>";
tableHTML += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
if (amMode == "am_mode")
this.onAirMonitor();
AccessPoint.cmdStatus();
}
this.displayGlobalRFConfigBG = function()
{
return this.fifthScreen();
}
this.seventhScreen = function()
{
var tableHTML = "";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em> WLAN > Network > </em> SSID</H2>";
tableHTML += this.getGlobalNetworkHeaderHTML("net");
tableHTML += "<DIV id=tabcontentscontainer>";
tableHTML += "<DIV class=genericcontainer id=essidtable>";
tableHTML += this.globalWlanEssid("0.0.0");
tableHTML += "</DIV></DIV>";
tableHTML += "<DIV id=\"virtualAP\"></DIV></DIV>";
var v = WebUtil.show('displayArea', true);
v.innerHTML = tableHTML;
AccessPoint.cmdStatus();
}
this.globalGeneral = function(myLocation)
{
var tableHTML = "";
var snmpLength;
if (snmpDisplayFlag)
{
snmpNewList = new Array();
snmpOldList = new Array();
}
if (userDisplayFlag)
{
userNewList = new Array();
userOldList = new Array();
}
if (commFlag)
{
commNewNameList = new Array();
commOldNameList = new Array();
}
prevGen = new Array();
prevLength = prevGen.length;
prevGen[prevLength] = new Object;
if (myLocation == "0.0.0")
{
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Network > </em> General</H2>";
tableHTML += this.getGlobalNetworkHeaderHTML("gen");
tableHTML += "<DIV id=tabcontentscontainer>";
tableHTML += "<DIV id=sectioncontent class=genericcontainer`>";
}
else
{
tableHTML += "<DIV id=titlenbuttons>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Advanced > </em> General (" + myLocation + ")</H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"location='" + this.URL + "Advanced"+"&start=" + this.start+"'\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<DIV id=tabscontainer>";
tableHTML += this.modifyAPLocationHeaderHTML("gen", myLocation);
tableHTML += "<DIV id=tabcontentscontainer>";
tableHTML += "<DIV class=genericcontainer id=sectioncontent>";
}
tableHTML += "<table cellspacing=0 width=100%><tr><td>";
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap config location " + myLocation);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode));
return ;
}
var n = 1;
var tableNode = dataNode.childNodes[0];
var lmsIP = AccessPoint.getValuePair(tableNode, "LMS IP");
var backupLmsIP = AccessPoint.getValuePair(tableNode, "Backup LMS");
var rfBand = AccessPoint.getValuePair(tableNode, "RF-Band");
var timerange = AccessPoint.getValuePair(tableNode,
"Deny Time Range");
var apMTU = AccessPoint.getValuePair(tableNode, "SAP MTU");
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_REMOTE_AP))
{
var doubleEncrypt = AccessPoint.getValuePair(tableNode, "Double Encrypt");
}
var powerMgmt = AccessPoint.getValuePair(tableNode, "Power Management");
var bootThresh = AccessPoint.getValuePair(tableNode, "Bootstrap Threshold");
var dumpServer = AccessPoint.getValuePair(tableNode, "Dump Server");
dumpServer = ("N/A" == dumpServer)? "":dumpServer;
var sapDbgLvl = AccessPoint.getValuePair(tableNode, "sapd Logging Level");
var amDbgLvl = AccessPoint.getValuePair(tableNode, "am Logging Level");
var snmpDbgLvl = AccessPoint.getValuePair(tableNode, "snmpd Logging Level");
var lmsIPval = "";
if ((lmsIP == "N/A") || (lmsIP == "0.0.0.0"))
lmsIPval = "";
else
lmsIPval = lmsIP;
var backupLmsIPval = "";
if ((backupLmsIP == "N/A") || (backupLmsIP == "0.0.0.0"))
backupLmsIPval = "";
else
backupLmsIPval = backupLmsIP;
var apMTUVal = "";
if ((apMTU == "N/A") || (apMTU == ""))
apMTUVal = "";
else
apMTUVal = apMTU;
prevGen[prevLength].lmsIP = lmsIPval;
prevGen[prevLength].backupLmsIP = backupLmsIPval;
prevGen[prevLength].apMTU = apMTUVal;
prevGen[prevLength].rfBand = rfBand;
prevGen[prevLength].timerange = timerange;
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_REMOTE_AP))
{
prevGen[prevLength].doubleEncrypt = ("Enabled" == doubleEncrypt)? "enable" : "disable";
}
prevGen[prevLength].powerMgmt = ("Enabled" == powerMgmt)? "enable" : "disable";
prevGen[prevLength].bootThresh = bootThresh;
prevGen[prevLength].dumpServer = dumpServer;
prevGen[prevLength].sapDbgLvl = sapDbgLvl;
prevGen[prevLength].amDbgLvl = amDbgLvl;
prevGen[prevLength].snmpDbgLvl = snmpDbgLvl;
if (!restAllParamFlag)
{
lmsIPval = generalInfo.bgLmsIP;
backupLmsIPval = generalInfo.backupLmsIP;
}
if (!restAllParamFlag)
{
apMTUVal = generalInfo.bgAPMTU;
}
function checkdbglvl(val, lvl) {
var s = " selected";
switch(lvl) {
case 0:
if("emergencies" == val)
return s;
break;
case 1:
if("alerts" == val)
return s;
break;
case 2:
if("critical" == val)
return s;
break;
case 3:
if("errors" == val)
return s;
break;
case 4:
if("warnings" == val)
return s;
break;
case 5:
if("notifications" == val)
return s;
break;
case 6:
if("informational" == val)
return s;
break;
case 7:
if("debugging" == val)
return s;
break;
default:
break;
}
return "";
}
tableHTML += "<table width=100% >";
tableHTML += "<tr><table class=\"datatable\">";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td width=25% align=\"top\" class=labelcell>LMS IP </td><td width=25% ><input type=\"text\" name=\"lmsIP\"  " + WebUtil.isMaster() + " value=\'" + lmsIPval + "'></td>";
tableHTML += "<td width=25% class=labelcell>Backup LMS IP </td><td><input type=\"text\" name=\"bkpLmsIP\"  " + WebUtil.isMaster() + " value=\'" + backupLmsIPval + "'></td></tr>";
tableHTML += "<tr class=\"darkrow\" align=\"left\"><td class=labelcell>Tunnel MTU </td><td><input type=\"text\" name=\"apMTU\"  " + WebUtil.isMaster() + " value=\'" + apMTUVal + "'></td>";
tableHTML += "<td>If no value is specified, the MTU will be negotiated</td></tr>";
tableHTML += "<tr class=\"darkrow\" align=\"left\"><td class=labelcell>Power Management </td><td><input type=\"checkbox\" class=\"radiocheckbox\" name=\"powMgmt\"  " + WebUtil.isMaster();
tableHTML += (powerMgmt == "Enabled")? " checked":"";
tableHTML += "></td>";
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_REMOTE_AP))
{
tableHTML += "<td class=labelcell>Double Encrypt (IPSEC AP)</td><td><input type=\"checkbox\" class=\"radiocheckbox\" name=\"dblEncr\"  " + WebUtil.isMaster();
tableHTML += (doubleEncrypt == "Enabled")? " checked":"";
tableHTML += "></td>";
}
tableHTML += "</tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\">";
tableHTML += "<td class=labelcell>Bootstrap Threshold</td><td><input type=\"text\" name=\"bootThresh\"  " + WebUtil.isMaster() + " value=\'" + bootThresh + "'></td></tr>";
tableHTML += "</table></td></tr>";
tableHTML += "<tr><td><table class='datatable'>";
if (rfBand == "a")
tableHTML +=
"<tr align='left'> <td width=50% class='labelcell'>RF Band </td> <td> <select name='rfband' size='1' > <option> </option> <option value='a' selected>  a </option> <option value='g'> g</option></select></td> </tr>";
else if (rfBand == "g")
tableHTML +=
"<tr align='left'> <td width=50% class='labelcell'>RF Band </td> <td> <select name='rfband' size='1' ><option> </option> <option value='a'>  a </option> <option value='g' selected> g</option></select></td> </tr>";
else
tableHTML +=
"<tr align='left'> <td width=50% class='labelcell'>RF Band </td> <td> <select name='rfband' size='1' ><option> </option> <option value='a'>  a </option> <option value='g'> g</option></select></td> </tr>";
tableHTML += "</table></td></tr>";
tableHTML += "<tr><td><table class='datatable'>";
var remove='';
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
remove =  "style='display:none' ";
}
tableHTML +=
"<tr align='left'> <td width=50% class='labelcell'" + remove + ">Disable Radio For Time Range</td> <td> <select name='trange' size='1'" + remove +"><option value='' selected> </option>";
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show time-range");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode))
{
alert("Error getting time ranges");
}
var trs = new Array();
if (dataNode != null)
{
var tableNode = dataNode;
for (n = 0; n < tableNode.childNodes.length; n++)
{
if (tableNode.childNodes[n].nodeName != 't')
continue;
var name = tableNode.childNodes[n].getAttribute('tn');
var vals = name.split(' ');
name = vals[1].substring(0, vals[1].length - 1);
tableHTML += "<option value='" + name + "'";
if (name == timerange)
tableHTML += " selected";
tableHTML += ">" + name + "</option>";
}
}
tableHTML += "</select></td> </tr>";
tableHTML += "<tr class=\"darkrow\" align=\"left\"><td class=labelcell><font color='red'>Restore configuration to factory default</font></td><td><input type=\"checkbox\" class=\"radiocheckbox\" name=\"restoreDefault\"  " + WebUtil.isMaster();
tableHTML += "></td>";
tableHTML += "</table></td></tr>";
tableHTML +=
"<tr><td><div class='containerheader' align='left'><h3>AP Debugging and Logging</h3></div></td></tr>";
tableHTML += "<tr><td><table class='datatable'><tbody>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td width=50% align=\"top\" class=labelcell>Dump Server</td><td><input type=\"text\" name=\"dumpServer\" maxlength=128 value=\'" + dumpServer + "'></td></tr>";
tableHTML += "</tbody></table></td></tr>";
tableHTML +=  "<tr><td><table class='datatable'><tbody>";
tableHTML += "<tr><th>AP Module</th><th>Logging Level</th></tr>";
tableHTML += "<tr><td>SAP</td><td>";
tableHTML +=
"<select name='sapdebuglevelselect' size ='1' onClick = ''>";
tableHTML +="<OPTION value ='informational'"+checkdbglvl(sapDbgLvl, 6)+">Informational</OPTION><OPTION value ='debugging'"+checkdbglvl(sapDbgLvl, 7)+">Debugging</OPTION><OPTION value ='notifications'"+checkdbglvl(sapDbgLvl, 5)+">Notifications</OPTION><OPTION value ='warnings'"+checkdbglvl(sapDbgLvl, 4)+">Warnings</OPTION>";
tableHTML +="<OPTION value ='alerts'"+checkdbglvl(sapDbgLvl, 1)+">Alerts</OPTION><OPTION value ='errors'"+checkdbglvl(sapDbgLvl, 3)+">Errors</OPTION><OPTION value ='emergencies'"+checkdbglvl(sapDbgLvl, 0)+">Emergencies</OPTION><OPTION value ='critical'"+checkdbglvl(sapDbgLvl, 2)+">Critical</OPTION>";
tableHTML +="</select><td></tr>";
tableHTML += "<tr><td>AM</td><td>";
tableHTML +=
"<select name='amdebuglevelselect' size ='1' onClick = ''>";
tableHTML +="<OPTION value ='informational'"+checkdbglvl(amDbgLvl, 6)+">Informational</OPTION><OPTION value ='debugging'"+checkdbglvl(amDbgLvl, 7)+">Debugging</OPTION><OPTION value ='notifications'"+checkdbglvl(amDbgLvl, 5)+">Notifications</OPTION><OPTION value ='warnings'"+checkdbglvl(amDbgLvl, 4)+">Warnings</OPTION>";
tableHTML +="<OPTION value ='alerts'"+checkdbglvl(amDbgLvl, 1)+">Alerts</OPTION><OPTION value ='errors'"+checkdbglvl(amDbgLvl, 3)+">Errors</OPTION><OPTION value ='emergencies'"+checkdbglvl(amDbgLvl, 0)+">Emergencies</OPTION><OPTION value ='critical'"+checkdbglvl(amDbgLvl, 2)+">Critical</OPTION>";
tableHTML +="</select></td></tr>";
tableHTML += "<tr><td>SNMP</td><td>";
tableHTML +=
"<select name='snmpdebuglevelselect' size ='1' onClick = ''>";
tableHTML +="<OPTION value ='informational'"+checkdbglvl(snmpDbgLvl, 6)+">Informational</OPTION><OPTION value ='debugging'"+checkdbglvl(snmpDbgLvl, 7)+">Debugging</OPTION><OPTION value ='notifications'"+checkdbglvl(snmpDbgLvl, 5)+">Notifications</OPTION><OPTION value ='warnings'"+checkdbglvl(snmpDbgLvl, 4)+">Warnings</OPTION>";
tableHTML +="<OPTION value ='alerts'"+checkdbglvl(snmpDbgLvl, 1)+">Alerts</OPTION><OPTION value ='errors'"+checkdbglvl(snmpDbgLvl, 3)+">Errors</OPTION><OPTION value ='emergencies'"+checkdbglvl(snmpDbgLvl, 0)+">Emergencies</OPTION><OPTION value ='critical'"+checkdbglvl(snmpDbgLvl, 2)+">Critical</OPTION>";
tableHTML +="</select></td></tr>";
tableHTML += "</tbody></table></td></tr>";
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap snmp location " + myLocation);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing the APs SNMP information : " +
WebUtil.isError(dataNode));
return ;
}
var n = 1;
for (n = 0; n < dataNode.childNodes.length; n++)
{
if (dataNode.childNodes[n].nodeName == 't')
{
if (dataNode.childNodes[n].getAttribute("tn").indexOf(
"AP_SNMP_RESULT") !=  - 1)
{
tableNodeOne = dataNode.childNodes[n];
continue;
}
}
}
var hostname = "";
var sysLocation = "";
var sysContact = "";
var traps = "";
var communities = "";
for (n = 1; n < tableNodeOne.childNodes.length; n++)
{
hostnamen = tableNodeOne.childNodes[n].childNodes[1].firstChild;
sysLocationn =
tableNodeOne.childNodes[n].childNodes[2].firstChild;
sysContactn =
tableNodeOne.childNodes[n].childNodes[3].firstChild;
hostname = (hostnamen == null) ? '' : hostnamen.nodeValue;
sysLocation = (sysLocationn == null) ? '' :
sysLocationn.nodeValue;
sysContact = (sysContactn == null) ? '' : sysContactn.nodeValue;
traps =
tableNodeOne.childNodes[n].childNodes[5].firstChild.nodeValue;
communities =
tableNodeOne.childNodes[n].childNodes[6].firstChild.nodeValue;
}
if (hostname == "N/A")
hostname = "";
if (sysLocation == "N/A")
sysLocation = "";
if (sysContact == "N/A")
sysContact = "";
if (traps == "N/A")
traps = "";
if (communities == "N/A")
communities = "";
prevGen[prevLength].hostname = hostname;
prevGen[prevLength].sysLocation = sysLocation;
prevGen[prevLength].sysContact = sysContact;
prevGen[prevLength].traps = traps;
prevGen[prevLength].communities = communities;
if (!restAllParamFlag)
{
hostname = generalInfo.snmpHostname;
sysLocation = generalInfo.snmpLocation;
sysContact = generalInfo.snmpContact;
traps = generalInfo.snmpTrap;
}
var trapCheck = "";
if (traps == "1")
trapCheck = "checked";
tableHTML +=
"<tr><td><div class='containerheader' align='left'><h3>SNMP System Information</h3></div></td></tr>";
tableHTML += "<tr><td><table class='datatable'><tbody>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td width=50% align=\"top\" class=labelcell>Host Name</td><td><input type=\"text\" name=\"snmpHostname\" maxlength=128 value=\'" + JsspCore.sgmlEntityEncode2(hostname) + "'></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>System Location</td><td><input type=\"text\" name=\"snmpLocation\" maxlength=128 value=\'" + JsspCore.sgmlEntityEncode2(sysLocation) + "'></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>System Contact</td><td><input type=\"text\" name=\"snmpContact\" value=\'" + JsspCore.sgmlEntityEncode2(sysContact) + "'></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Enable SNMP Traps</td><td><input type=\"checkbox\" class=\"radiocheckbox\" name=\"snmpTrap\" value=\"enable\" align=\"left\" " + trapCheck + "></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Communities</td><td><div id='communitiesList'></div></td></tr>";
tableHTML += "</tbody></table></td></tr>";
tableHTML +=
"<tr><td><div class='containerheader' align='left'><h3>Trap Receivers</h3></div></td></tr>";
tableHTML += "<tr><td><div id=\"snmpServerTable\"></div></td></tr>";
tableHTML +=
"<tr><td><div class='containerheader' align='left'><h3>SNMPV3 Users</h3></div></td></tr>";
tableHTML += "<tr><td><div id=\"snmpUserTable\"></div></tr>";
tableHTML +=
"<table width=100%><tr align=\"right\"><td><input type=\"button\"  " +
WebUtil.isMaster() +
" name=\"\" value=\"Apply\" class=\"button\" onclick=\"AccessPoint.genHandler(\'" + myLocation + "', 'OK')\"> &nbsp;";
tableHTML += "<input type=\"button\" name=\"11bg\"  " +
WebUtil.isMaster() +
" value=\"Clear\" class=\"button\" onclick=\"AccessPoint.globalGeneral(\'" + myLocation + "')\"></td></tr>";
tableHTML += "<tr><td><div id=\"togglecommands\">";
tableHTML += "<div id='commandStatus'>&nbsp;</div>";
tableHTML +=
"<div id='commands-container' class='genericcontainer'>";
tableHTML +=
"<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"AccessPoint.toggleCommands(this, \'" + myLocation + "', \'GEN');\">View Commands</a></div>";
tableHTML += "<div id=\"commands\"></div>";
tableHTML += "</div>";
tableHTML += "</div>";
tableHTML += "</td></tr></table>";
tableHTML += "</DIV></DIV>";
var v = WebUtil.show('displayArea', true);
v.innerHTML = tableHTML;
AccessPoint.communitiesList(myLocation);
AccessPoint.snmpServerList(myLocation);
AccessPoint.snmpUserList(myLocation);
AccessPoint.cmdStatus();
}
this.snmpServerList = function(myLocation)
{
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap snmp location " + myLocation);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing the APs SNMP information : " +
WebUtil.isError(dataNode));
return ;
}
var n = 1;
for (n = 0; n < dataNode.childNodes.length; n++)
{
if (dataNode.childNodes[n].nodeName == 't')
{
if (dataNode.childNodes[n].getAttribute("tn").indexOf(
"AP_SNMP_SERVERS") !=  - 1)
{
tableNode = dataNode.childNodes[n];
continue;
}
}
}
var tableHTML = "";
tableHTML += "<table class='datatable'>";
tableHTML +=
"<tbody><tr><th>Server IP</th><th>Version</th><th>Community Strings</th><th>UDP Port</th><th>Actions</th></tr>";
snmpLength = 0;
if (snmpDisplayFlag)
{
for (n = 1; n < tableNode.childNodes.length; n++)
{
var server =
tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
var version =
tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
var community =
tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
var udpPort =
tableNode.childNodes[n].childNodes[4].firstChild.nodeValue;
snmpNewList[snmpLength] = new Object();
snmpOldList[snmpLength] = new Object();
if ((version == "snmpv1") || (version == "SNMPV1"))
{
version = "snmpv1";
}
else if ((version == "snmpv2c") || (version == "SNMPV2C"))
{
version = "snmpv2c";
}
snmpNewList[snmpLength].server = server;
snmpNewList[snmpLength].community = community;
snmpNewList[snmpLength].udpPort = udpPort;
snmpNewList[snmpLength].version = version;
snmpOldList[snmpLength].server = server;
snmpOldList[snmpLength].community = community;
snmpOldList[snmpLength].udpPort = udpPort;
snmpOldList[snmpLength].version = version;
snmpLength++;
}
snmpDisplayFlag = false;
}
for (n = 0; n < snmpNewList.length; n++)
{
var version = "";
if (snmpNewList[n] != null)
{
if ((snmpNewList[n].version == "snmpv1") ||
(snmpNewList[n].version == "SNMPV1"))
{
version = "SNMPV1";
}
else if ((snmpNewList[n].version == "snmpv2c") ||
(snmpNewList[n].version == "SNMPV2C"))
{
version = "SNMPV2C";
}
tableHTML += "<tr><td>" + snmpNewList[n].server +
"</td><td>" + version + "</td><td>" +
snmpNewList[n].community + "</td><td>" +
snmpNewList[n].udpPort +
"</td><td><input type=\"button\" " + WebUtil.isMaster()
+
" name=\"Delete\" value=\"Delete\" class=\"button\" onclick=\"AccessPoint.deleteSnmpServer('" + myLocation + "', '" + n + "')\" align=\"left\"></td></tr>";
}
}
tableHTML += "<tr><td colspan=\'5'><input type=\"button\" " +
WebUtil.isMaster() +
" name=\"Add\" value=\"Add\" class=\"button\" onclick=\"AccessPoint.addSnmpServer('" + myLocation + "')\" align=\"left\"></td></tr>";
tableHTML += "</tbody></table>";
tableHTML += "<div id='SnmpServerEdit' style='display:none'>";
tableHTML += "<DIV id=tabcontentscontainer>";
tableHTML += "<DIV class=genericcontainer id=generalLocation>";
tableHTML += "<table class='datatable'>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Server</td><td><input type=\"text\" name=\"snmpServerIP\"  value=\''></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Version</td><td><SELECT name=\"snmpVersion\" ><option value=\"snmpv1\">SNMP V1</option><option value=\"snmpv2c\">SNMP V2c</option></SELECT></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Community</td><td><input type=\"text\" name=\"snmpCommunity\"  maxlength=128 value=\''></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>UDP Port</td><td><input type=\"text\" name=\"snmpPort\"  value=\''></td></tr>";
tableHTML +=
"<tr align=\"right\"><td colspan=2><input type=\"button\"  " +
WebUtil.isMaster() +
" name=\"\" value=\"Add\" class=\"button\" onclick=\"AccessPoint.snmpUpdate(\'" + myLocation + "')\"> &nbsp;";
tableHTML += "<input type=\"button\"  " + WebUtil.isMaster() +
" name=\"\" value=\"Cancel\" class=\"button\" onclick=\"AccessPoint.cancelsnmpUpdate()\"> &nbsp;";
tableHTML += "</td></tr>";
tableHTML += "</table>";
tableHTML += "</div></div></div>";
var x = document.getElementById('snmpServerTable');
x.innerHTML = tableHTML;
}
this.cancelsnmpUpdate = function()
{
WebUtil.show('SnmpServerEdit', false);
}
this.snmpUserList = function(myLocation)
{
var tableNodeOne = null;
if (userDisplayFlag)
{
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap snmp location " + myLocation);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing SNMP user list " + WebUtil.isError
(dataNode));
return ;
}
var snmpTables = dataNode.getElementsByTagName("t");
if((snmpTables) && (snmpTables.length > 2))
tableNodeOne = snmpTables[2];
else {
alert("Error accessing SNMP user list");
return;
}
for(n = 1; n < tableNodeOne.childNodes.length; n++) {
userNewList[userNewList.length] = new Object();
userOldList[userOldList.length] = new Object();
var val = WebUtil.nodeToString(tableNodeOne.childNodes[n].childNodes[1]);
val = ("N/A" == val)? "" : val;
userNewList[userNewList.length-1].username = val;
userOldList[userOldList.length-1].username = val
var val = WebUtil.nodeToString(tableNodeOne.childNodes[n].childNodes[2]);
val = ("N/A" == val)? "" : val;
userNewList[userNewList.length-1].aprot = val;
userOldList[userOldList.length-1].aprot = val;
var val = WebUtil.nodeToString(tableNodeOne.childNodes[n].childNodes[3]);
val = ("N/A" == val)? "" : val;
userNewList[userNewList.length-1].aprotpwd = val;
userOldList[userOldList.length-1].aprotpwd = val;
userNewList[userNewList.length-1].pprot = "DES";
userOldList[userOldList.length-1].pprot = "DES";
var val = WebUtil.nodeToString(tableNodeOne.childNodes[n].childNodes[4]);
val = ("N/A" == val)? "" : val;
userNewList[userNewList.length-1].pprotpwd = val;
userOldList[userOldList.length-1].pprotpwd = val;
}
userDisplayFlag = false;
}
var tableHTML = "";
tableHTML += "<table class='datatable'>";
tableHTML +=
"<tbody><tr><th>User Name</th><th>Authentication Protocol</th><th>Privacy Protocol </th><th> Actions </th></tr>";
for (n = 0; n < userNewList.length; n++)
{
if (userNewList[n] != null)
{
if (userNewList[n].aprot == undefined)
{
userNewList[n].aprot = "";
userOldList[n].aprot = "";
}
if (userNewList[n].aprotpwd == undefined)
{
userNewList[n].aprotpwd = "";
userOldList[n].aprotpwd = "";
}
if (userNewList[n].pprot == undefined)
{
userNewList[n].pprot = "";
userOldList[n].pprot = "";
}
if (userNewList[n].pprotpwd == undefined)
{
userNewList[n].pprotpwd = "";
userOldList[n].pprotpwd = "";
}
var authprot = '';
var privprot = '';
if (userNewList[n].aprot == 'md5')
authprot = "MD5";
else if (userNewList[n].aprot == 'sha')
authprot = "SHA";
else
authprot = userNewList[n].aprot;
if (userNewList[n].pprot == 'des1')
privprot = "DES";
else
privprot = userNewList[n].pprot;
tableHTML += "<tr><td>" + userNewList[n].username +
"</td><td>" + authprot + "</td><td>" + privprot +
"</td><td><input type=\"button\" " + WebUtil.isMaster() +
" name=\"Edit\" value=\"Edit\" class=\"button\" onclick=\"AccessPoint.editSnmpUser('" + myLocation + "', '" + n + "')\" align=\"left\">" +
"&nbsp;<input type=\"button\" " + WebUtil.isMaster()
+
" name=\"Delete\" value=\"Delete\" class=\"button\" onclick=\"AccessPoint.deleteuser('" + myLocation + "', '" + n + "')\" align=\"left\"></td></tr>";
}
}
tableHTML += "<tr><td colspan=\'5'><input type=\"button\" " +
WebUtil.isMaster() +
" name=\"Add\" value=\"Add\" class=\"button\" onclick=\"AccessPoint.addSnmpUser('" + myLocation + "')\" align=\"left\"></td></tr>";
tableHTML += "</tbody></table>";
tableHTML += "<div id='snmpuseradd' style='display:none'></div>";
var x = document.getElementById('snmpUserTable');
x.innerHTML = tableHTML;
}
this.showSnmpAddForm = function(myLocation, n) {
var tableHTML = "<DIV id=tabcontentscontainer>";
tableHTML += "<DIV class=genericcontainer id=generalLocation><form id=\"snmpform\">";
tableHTML += "<table class='datatable'>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>User Name</td><td><input type=\"text\" name=\"username\" maxlength=128 value=\'";
if(-1 != n)
tableHTML += userNewList[n].username;
tableHTML += "'></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Authentication Protocol</td><td><SELECT name=\"authpro\"><option  ";
tableHTML += ((-1 != n) && ("" == userNewList[n].aprot))? " selected " : "";
tableHTML +=
"></option><option value=\"md5\"";
tableHTML += ((-1 != n) && ("md5" == userNewList[n].aprot))? " selected " : "";
tableHTML += ">md5</option><option value=\"sha\"";
tableHTML += ((-1 != n) && ("sha" == userNewList[n].aprot))? " selected " : "";
tableHTML +=
">sha</option></SELECT></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Authentication Password</td><td><input type=\"password\" name=\"authpasswd\" maxlength=128 value=\'";
if(-1 != n && "" != userNewList[n].aprot)
tableHTML += "********";
tableHTML += "'></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Privacy Protocol</td><td><SELECT name=\"privpro\" ><option ";
tableHTML += ((-1 != n) && ("" == userNewList[n].pprot))? " selected " : "";
tableHTML += "></option><option value=\"des1\"";
tableHTML += ((-1 != n) && ("DES" == userNewList[n].pprot))? " selected " : "";
tableHTML +=
">DES</option></SELECT></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Privacy Password</td><td><input type=\"password\" name=\"privpasswd\"  maxlength=128 value=\'";
if(-1 != n && "" != userNewList[n].pprot)
tableHTML += "********";
tableHTML +=
"'></td></tr>";
tableHTML +=
"<tr align=\"right\"><td colspan=2><input type=\"button\"  " +
WebUtil.isMaster() +
" name=\"\" value=\"";
tableHTML +=  (-1 == n)? "Add" : "Update";
tableHTML +=
"\" class=\"button\" onclick=\"AccessPoint.userUpdate(\'" + myLocation + "',"+n+")\"> &nbsp;";
tableHTML += "<input type=\"button\"  " + WebUtil.isMaster() +
" name=\"\" value=\"Cancel\" class=\"button\" onclick=\"AccessPoint.canceluserUpdate()\"> &nbsp;";
tableHTML += "</td></tr>";
tableHTML += "</table>";
tableHTML += "</form></div></div>";
var snmpuseradd = document.getElementById("snmpuseradd");
snmpuseradd.innerHTML = tableHTML;
WebUtil.show('snmpuseradd', true);
}
this.canceluserUpdate = function()
{
var snmpform = document.getElementById("snmpform");
snmpform.reset();
WebUtil.show('snmpuseradd', false);
}
this.deleteuser = function(myLocation, myValue)
{
if (!confirm("Are you sure you want to delete the SNMPv3 User?"))
return ;
userNewList[myValue] = null;
return this.snmpUserList(myLocation);
}
this.addSnmpUser = function(myLocation)
{
AccessPoint.storeGeneralInformation(myLocation);
this.showSnmpAddForm(myLocation, -1);
return ;
}
this.editSnmpUser = function(myLocation, n)
{
AccessPoint.storeGeneralInformation(myLocation);
this.showSnmpAddForm(myLocation, n);
}
this.userUpdate = function(myLocation, n)
{
var username = "";
var authprot = "";
var authpwd = "";
var privprot = "";
var privpwd = "";
var vm = document.getElementsByName('username')[0];
username = vm.value;
if("" == username) {
alert("Invalid User Name");
return;
}
vm = document.getElementsByName('authpro')[0];
authprot = vm.value;
vm = document.getElementsByName('authpasswd')[0];
authpwd = vm.value;
if("" != authprot && "" == authpwd) {
alert("Invalid Authentication Password");
return;
}
vm = document.getElementsByName('privpro')[0];
privprot = vm.value;
vm = document.getElementsByName('privpasswd')[0];
privpwd = vm.value;
if("" != privprot && "" == privpwd) {
alert("Invalid Privacy Password");
return;
}
if( -1 == n)
var length = userNewList.length;
else
var length = n;
userNewList[length] = new Object();
userNewList[length].username = username;
userNewList[length].aprot = authprot;
userNewList[length].aprotpwd = authpwd;
userNewList[length].pprot = privprot;
userNewList[length].pprotpwd = privpwd;
this.snmpUserList(myLocation);
}
this.communitiesList = function(myLocation)
{
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap snmp location " + myLocation);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing the Value Pair: " + WebUtil.isError
(dataNode));
return ;
}
for (n = 0; n < dataNode.childNodes.length; n++)
{
if (dataNode.childNodes[n].nodeName == 't')
{
if (dataNode.childNodes[n].getAttribute("tn").indexOf(
"AP_SNMP_RESULT") !=  - 1)
{
tableNodeOne = dataNode.childNodes[n];
continue;
}
}
}
var communities = "";
communities =
tableNodeOne.childNodes[1].childNodes[6].firstChild.nodeValue;
if (communities == 'N/A')
communities = '';
var htmltextOne = "";
var communityNamesArray = new Array();
if (communities.length > 0)
communityNamesArray = communities.split(" ");
if (commFlag)
{
for (myTemp = 0; myTemp < communityNamesArray.length; myTemp++)
{
commNewNameList[myTemp] = communityNamesArray[myTemp];
commOldNameList[myTemp] = communityNamesArray[myTemp];
commFlag = false;
}
}
for (myTemp = 0; myTemp < commNewNameList.length; myTemp++)
{
if (commNewNameList[myTemp] != "NULL")
htmltextOne += "<option value=\'" + commNewNameList[myTemp]
+ "'>" + commNewNameList[myTemp] + "</option>";
}
this.htmltext = "";
this.htmltext += "<select name='myCommunityName'  size='5'>";
this.htmltext += htmltextOne;
this.htmltext += "</select> ";
this.htmltext +=
"<div id='insideCommunitiesList'><input type='button' class='button'  " + WebUtil.isMaster() + " value='Add' onclick=\"AccessPoint.addCommunitiesList(\'" + myLocation + "')\"> <input type='button' class='button'  " + WebUtil.isMaster() + " value='Delete' onclick=\"AccessPoint.deleteCommunitiesList(\'" + myLocation + "')\"></div>";
var x = document.getElementById('communitiesList');
x.innerHTML = this.htmltext;
}
this.addAddCommunitiesList = function(myLocation)
{
var communityName = "";
var vm;
var cmd;
vm = document.getElementsByName('myOneCommunityName')[0];
if (vm.value == null)
{
alert("Select a community name.");
return ;
}
communityName = vm.value;
commNewNameList[commNewNameList.length] = communityName;
AccessPoint.communitiesList(myLocation);
}
this.deleteCommunitiesList = function(myLocation)
{
var communityName = "";
vm = document.getElementsByName('myCommunityName')[0];
if (vm.value == null)
{
alert("Select a community name.");
return ;
}
communityName = vm.value;
for (myTemp = 0; myTemp < commNewNameList.length; myTemp++)
{
if (communityName == commNewNameList[myTemp])
commNewNameList[myTemp] = "NULL";
}
AccessPoint.communitiesList(myLocation);
}
this.addCommunitiesList = function(myLocation)
{
this.htmltext = "";
this.htmltext +=
"<input type='textbox'  maxlength=128 size='20' name='myOneCommunityName'>";
this.htmltext +=
"<input type='button' class='button' value='Add'  " +
WebUtil.isMaster() +
" onclick=\"AccessPoint.addAddCommunitiesList(\'" + myLocation
+ "')\"> <input type='button' class='button'  " +
WebUtil.isMaster() +
" value='Cancel' onclick=\"AccessPoint.communitiesList(\'" +
myLocation + "');\">";
var x = document.getElementById('insideCommunitiesList');
x.innerHTML = this.htmltext;
}
this.addSnmpServer = function(myLocation)
{
AccessPoint.storeGeneralInformation(myLocation);
var v = WebUtil.show('SnmpServerEdit', true);
return ;
}
this.deleteSnmpServer = function(myLocation, myValue)
{
if (!confirm("Are you sure you want to delete the trap receiver?"))
return ;
snmpNewList[myValue] = null;
return this.snmpServerList(myLocation);
}
this.editSnmpServer = function(myLocation, myVersion, myServer,
myCommunity, myPort)
{
var tableHTML = "";
tableHTML += "<TD class=\"main-content\">";
if (myLocation == "0.0.0")
{
tableHTML += "<DIV id='titlenbuttons'>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Network > </em> General</H2>";
}
else
{
tableHTML += "<DIV id='titlenbuttons'>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Advanced > </em> General (" + myLocation + ")</H2>";
}
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"AccessPoint.globalGeneral(\'" + myLocation + "')\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<DIV id=tabcontentscontainer>";
tableHTML += "<DIV class=genericcontainer id=generalLocation>";
tableHTML += "<table class='datatable'>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Server</td><td><input type=\"text\" name=\"snmpServerIP\"  value=\'" + myServer + "'></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Community</td><td><input type=\"text\" name=\"snmpCommunity\"  value=\'" + myCommunity + "'></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>UDP Port</td><td><input type=\"text\" name=\"snmpPort\"  value=\'" + myPort + "'></td></tr>";
tableHTML += "</table>";
tableHTML +=
"<table><tr align=\"right\"><td><input type=\"button\"  " +
WebUtil.isMaster() +
" name=\"\" value=\"Apply\" class=\"button\" onclick=\"AccessPoint.snmpHandler(\'" + myLocation + "', \'" + myVersion + "', 'OK')\"> &nbsp;</td></tr></table></div>";
tableHTML += "<div id=\"togglecommands\">";
tableHTML += "<br><div id=\"commands-container\">";
tableHTML +=
"<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"AccessPoint.toggleCommands(this, \'" + myLocation + "', \'" + myVersion + "', \'GEN');\">View Commands</a></div>";
tableHTML += "<div id=\"commands\"></div>";
tableHTML += "</div>";
tableHTML += "</div>";
tableHTML += "<div id='commandStatus'>&nbsp;</div>";
var v = WebUtil.show('displayArea', true);
v.innerHTML = tableHTML;
AccessPoint.cmdStatus();
}
this.snmpUpdate = function(myLocation)
{
var snmpServerIP = "";
var snmpCommunityName = "";
var snmpUDPPort = "";
var snmpVersion = "";
vm = document.getElementsByName('snmpServerIP')[0];
if (vm.value == null)
{
alert("Enter a valid Server IP.");
return ;
}
snmpServerIP = vm.value;
if (snmpServerIP != "")
if (WebUtil.validateIP(snmpServerIP) ==
"Enter a Valid IP Address")
{
alert("Enter a Valid Trap Receiver IP Address");
return ;
}
vm = document.getElementsByName('snmpCommunity')[0];
if (vm.value == null)
{
alert("Enter a valid Community String.");
return ;
}
snmpCommunityName = vm.value.toString();
vm = document.getElementsByName('snmpPort')[0];
if ((vm.value == null) || (vm.value.length == 0))
vm.value = 162;
snmpUDPPort = vm.value;
if (this.validatePort(snmpUDPPort) == undefined)
{
return ;
}
vm = document.getElementsByName('snmpVersion')[0];
if (vm.value == null)
{
alert("Select a valid Version.");
return ;
}
snmpVersion = vm.value;
snmpLength = snmpNewList.length;
snmpNewList[snmpLength] = new Object();
snmpNewList[snmpLength].server = snmpServerIP;
snmpNewList[snmpLength].community = snmpCommunityName;
snmpNewList[snmpLength].udpPort = snmpUDPPort;
snmpNewList[snmpLength].version = snmpVersion;
this.snmpServerList(myLocation);
}
this.snmpHandler = function(myLocation, myDisplayBGValue, toDisplay)
{
var snmpServerIP = "";
var snmpCommunityName = "";
var snmpUDPPort = "";
var snmpVersion = "";
var oldServer = "";
var oldCommunity = "";
var oldPort = "";
var bgCmds = new Array();
var bgLocation = myLocation;
vm = document.getElementsByName('snmpServerIP')[0];
if (vm.value == null)
{
alert("Enter a valid Server IP.");
return ;
}
snmpServerIP = vm.value;
vm = document.getElementsByName('snmpCommunity')[0];
if (vm.value == null)
{
alert("Enter a valid Community String.");
return ;
}
snmpCommunityName = vm.value.toString();
vm = document.getElementsByName('snmpPort')[0];
if (vm.value == null)
{
alert("Enter a valid Port between 0 - 65535.");
return ;
}
snmpUDPPort = vm.value;
vm = document.getElementsByName('snmpVersion')[0];
if (vm.value == null)
{
alert("Select a valid Version.");
return ;
}
snmpVersion = vm.value;
if (snmpServerIP != "")
if (WebUtil.validateIP(snmpServerIP) ==
"Enter a Valid IP Address")
{
alert("Enter a Valid trap Receiver IP Address");
return ;
}
if (this.validatePort(snmpUDPPort) == undefined)
{
return ;
}
if ((snmpServerIP != "") && (snmpVersion != "") &&
(snmpCommunityName != "") && (snmpUDPPort != ""))
{
version = this.convertVersion(snmpVersion, toDisplay);
bgCmds[bgCmds.length] = "ap location \"" + myLocation +
"\" snmp-server host \"" + snmpServerIP + "\" version " +
version + " \"" + snmpCommunityName + "\" udp-port \""
+ snmpUDPPort + "\"";
}
if (globalCommandsFlag == "FALSE")
{
var myTemp = 0;
for (myTemp = 0; myTemp < bgCmds.length; myTemp++)
{
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?" + bgCmds[myTemp]);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error adding Trap Receiver: " + WebUtil.isError
(dataNode));
msgFlag = false;
}
}
if (msgFlag == "NULL")
msgFlag = true;
msgFlagCount = 1;
if (myDisplayBGValue == "OK")
{
return this.globalGeneral(myLocation);
}
else if (myDisplayBGValue == "add")
{
AccessPoint.cmdStatus();
}
}
if (globalCommandsFlag == "TRUE")
{
globalCommands = bgCmds;
globalCommandsFlag = "FALSE";
}
}
this.modifyAPGroupEssId = function(locationInput)
{
newAPLocation = "";
var tableHTML = "";
tableHTML += "<DIV id=titlenbuttons>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Advanced > </em>SSID (" + locationInput + ")</H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"location='" + this.URL + "Advanced"+"&start=" + this.start+"'\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<DIV id=tabscontainer>";
tableHTML += this.modifyAPLocationHeaderHTML("ess", locationInput);
tableHTML += "<DIV id=tabcontentscontainer>";
tableHTML += "<DIV class=genericcontainer id=essidconfig>";
tableHTML += this.globalWlanEssid(locationInput);
tableHTML += "<div id='insideDisplayAPGroupArea'>";
tableHTML += "</div>";
tableHTML += "</div></div>";
tableHTML += "<DIV id=\"virtualAP\"></DIV>";
tableHTML += "<DIV id=\"displayAreaWlanEssid\"></DIV>";
tableHTML += "</DIV></DIV>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
AccessPoint.cmdStatus();
}
this.wlanGlobalCancel = function()
{
return this.seventhScreen();
}
this.displayGlobalWlan = function()
{
return this.firstScreen();
}
this.displayAPGroups = function(start)
{
return this.thirdScreen(start);
}
this.validateEssId = function(essid)
{
if ((essid.length < 1) || (essid.length > 32))
{
alert(
"Length of EssId should be in the range of 1 to 32 characters.");
return ;
}
return true;
}
this.validateVlanId = function(vlanId)
{
if (!isNaN(vlanId))
{
return true;
}
else
{
alert("Enter a valid Vlan Id.");
return ;
}
}
this.validateMaxClients = function(clients)
{
if (!isNaN(clients))
{
if ((clients >  - 1) && (clients < 256))
return true;
else
{
alert("Max-clients should be in the range 0-255.");
return ;
}
}
else
{
alert("Max-clients should be in the range 0-255.");
return ;
}
}
this.validateRtsThreshold = function(rts)
{
if (isNaN(rts))
{
alert("Enter a valid RTS Threshold Value(0 to 2347).");
return ;
}
else if ((rts < 0) || (rts > 2347))
{
alert("Enter a valid RTS Threshold Value(0 to 2347).");
return ;
}
return true;
}
this.validateAgeout = function(ageout)
{
if (isNaN(ageout))
{
alert("Ageout should be a number(Range 0-2147483647).");
return ;
}
else if ((ageout < 0) || (ageout > 2147483647))
{
alert("Ageout should be a number(Range 0-2147483647).");
return ;
}
return true;
}
this.validateMaxRetries = function(retries)
{
if (isNaN(retries))
{
alert("Retries should be in the range of 0 to 30");
return ;
}
else if ((retries < 0) || (retries > 30))
{
alert("Retries should be in the range of 0 to 30");
return ;
}
return true;
}
this.validateDtimPeriod = function(dtim)
{
if (isNaN(dtim))
{
alert("DTIM Period should be in the range of 1 to 255");
return ;
}
else if ((dtim < 1) || (dtim > 255))
{
alert("DTIM Period should be in the range of 1 to 255");
return ;
}
return true;
}
this.validateBeaconPeriod = function(beacon)
{
if (!isNaN(beacon))
{
if ((beacon < 1) || (beacon > 65535))
{
alert("Beacon Period should be in the range of 1 to 65535");
return ;
}
}
else
{
alert("Beacon Period should be in the range of 1 to 65535");
return ;
}
return true;
}
this.validatePort = function(myPort)
{
if (!isNaN(myPort))
{
if ((myPort < 1) || (myPort > 65535))
{
alert("SNMP UDP Port should be in the range of 1 to 65535");
return ;
}
}
else
{
alert("SNMP UDP Port should be in the range of 1 to 65535");
return ;
}
return true;
}
this.validateLocation = function(myLocation)
{
var numbers;
numbers = myLocation.split(".");
if (numbers.length > 3)
{
alert("Location " + myLocation +
" should be of the form bldg.floor.location [0-255].[0-255].[0-65535]");
return "FALSE";
}
else if (isNaN(numbers[0]) || isNaN(numbers[1]) || isNaN(numbers[2])
)
{
alert("Location " + myLocation +
" should be of the form bldg.floor.location [0-255].[0-255].[0-65535]");
return "FALSE";
}
else if (!((numbers[0] >= 0) && (numbers[0] <= 255)) || !(
(numbers[1] >= 0) && (numbers[1] <= 255)) || !((numbers[2] >= 0)
&& (numbers[2] <= 65535)))
{
alert("Location " + myLocation +
" should be of the form bldg.floor.location [0-255].[0-255].[0-65535]");
return "FALSE";
}
}
this.validateWPA = function(Key, Format)
{
if (Format == "wpa-hexkey")
{
if (Key.length == 64)
return "true";
else
return "false";
}
else if (Format == "wpa-passphrase")
{
if ((Key.length >= 8) && (Key.length <= 64))
return "true";
else
return "false";
}
}
this.getValuePair = function(tableNode, keyInput)
{
var keyPair = "";
var valuePair = "";
var myTemp = 0;
for (myTemp = 1; myTemp < tableNode.childNodes.length; myTemp++)
{
keyPair =
tableNode.childNodes[myTemp].firstChild.firstChild.nodeValue;
if (keyPair == keyInput)
{
valuePair =
tableNode.childNodes[myTemp].childNodes[1].firstChild.nodeValue;
break;
}
}
return valuePair;
}
this.getValuePairABG = function(tableNode, keyInput, phyType)
{
var keyPair = "";
var valuePair = "";
var myTemp = 0;
for (myTemp = 1; myTemp < tableNode.childNodes.length; myTemp++)
{
keyPair =
tableNode.childNodes[myTemp].firstChild.firstChild.nodeValue;
if (keyPair == keyInput)
{
if (phyType == "g")
{
valuePair =
tableNode.childNodes[myTemp].childNodes[1].firstChild.nodeValue;
break;
}
else if (phyType == "a")
{
valuePair =
tableNode.childNodes[myTemp].childNodes[2].firstChild.nodeValue;
break;
}
}
}
return valuePair;
}
this.toggleCommandsA = function(srcElt, myLocation, rfVal)
{
var commandInfo;
var noneTab = "";
var oneTab = "";
var oneTabEnd = "";
var twoTabs = "";
var twoTabsEnd = "";
var cmdOneLength = 0;
var cmdTwoLength = 0;
var cmdOneA = "";
var cmdOneB = "";
var cmdOneGL = "";
var cmdOneGlobal = "";
var cmdOneFlag = "FALSE";
var cmdTwoFlag = "FALSE";
if (globalCommandsFlag == "FALSE")
{
globalCommandsFlag = "TRUE";
}
else
{
globalCommandsFlag = "FALSE";
}
var text = "";
var n = 0;
if (globalCommandsFlag == "TRUE")
{
if (rfVal == "11A")
this.aHandler(myLocation);
else if (rfVal == "11BG")
this.bgHandler(myLocation);
for (n = 0; n < globalCommands.length; n++)
{
checkcmd = globalCommands[n].split("@**@");
if (checkcmd.length > 1)
globalCommands[n] = checkcmd[0];
if (n == 0)
{
if (globalCommands.length > 2)
text += globalCommands[n] + "<br>";
if (globalCommands[0].slice(0, 11) == "ap location")
{
oneTab = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
oneTabEnd = "<br>";
cmdOneLength = globalCommands[0].length;
}
cmdOneFlag = "TRUE";
continue;
}
if (globalCommands[n].match("forward-mode[1-2] tunnel") || globalCommands[n].match("forward-mode[1-2] bridge")) {
var re=/mode[1-2]/g;
globalCommands[n] = globalCommands[n].replace(re,"mode");
}
cmdOneA = globalCommands[0] + " phy-type a";
cmdOneB = globalCommands[0] + " phy-type g";
if (n == 1)
{
if (globalCommands[n].match("multi-band"))
{
text += oneTab + unescape(globalCommands[n].slice
(cmdOneLength + 1)) + oneTabEnd;
n++;
}
if ((globalCommands[n].slice(0, cmdOneLength + 11) ==
cmdOneA) || (globalCommands[n].slice(0,
cmdOneLength + 11) == cmdOneB))
{
if (globalCommands.length > (n+1))
text += oneTab + unescape(globalCommands[n].slice
(cmdOneLength + 1)) + oneTabEnd;
twoTabs =
"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
twoTabsEnd = "<br>";
cmdTwoLength = globalCommands[n].length;
cmdOneLength = 0;
}
cmdTwoFlag = "TRUE";
continue;
}
if (n > 1)
{
if (globalCommands[n].match("site-survey"))
{
continue;
}
if (cmdTwoFlag == "TRUE")
{
if (cmdTwoLength > 0)
{
if ((globalCommands[n].slice(0,cmdOneA.length)
== cmdOneA) || (globalCommands[n].slice(0,
cmdOneB.length) == cmdOneB))
{
text += twoTabs + unescape(globalCommands[n].slice
(2*cmdTwoLength + 1)) + twoTabsEnd;
}
else
{
cmdTwoFlag = "FALSE";
text += oneTab + "!" + oneTabEnd;
cmdOneLength = globalCommands[0].length;
}
}
}
if (cmdOneFlag == "TRUE")
{
if (cmdOneLength > 0)
{
if (globalCommands[n].slice(0, cmdOneLength) ==
globalCommands[0])
{
text += oneTab + unescape(globalCommands[n].slice
(cmdOneLength + 1)) + oneTabEnd;
}
else
{
cmdOneFlag = "FALSE";
text += "!" + "<br>";
}
}
}
}
}
if (globalCommands.length > 2)
{
if (cmdTwoFlag == "TRUE")
text += oneTab + "!" + oneTabEnd;
if (cmdOneFlag == "TRUE")
text += noneTab + "!" + oneTabEnd;
}
else
{
text += noneTab + "NO CHANGES MADE." + oneTabEnd;
}
}
elt = document.getElementById('commands');
if (elt.style.display == 'block')
{
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else
{
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
var vm = document.getElementById('commands');
vm.innerHTML = text;
}
}
this.toggleCommands = function(srcElt, myLocation, rfVal)
{
var commandInfo;
var noneTab = "";
var oneTab = "";
var oneTabEnd = "";
var twoTabs = "";
var twoTabsEnd = "";
var cmdOneLength = 0;
var cmdTwoLength = 0;
var cmdOneA = "";
var cmdOneB = "";
var cmdOneGL = "";
var cmdOneGlobal = "";
var cmdOneFlag = "FALSE";
var cmdTwoFlag = "FALSE";
if (globalCommandsFlag == "FALSE")
{
globalCommandsFlag = "TRUE";
}
else
{
globalCommandsFlag = "FALSE";
}
var text = "";
var n = 0;
if (globalCommandsFlag == "TRUE")
{
if ((rfVal == "ESS") && (myLocation == "0.0.0"))
this.virtualAPHandler('0.0.0');
else if ((rfVal == "ESS") && (myLocation != "0.0.0"))
this.appendVirtualAP(myLocation);
else if (rfVal == "GEN")
this.genHandler(myLocation, "add", true);
else if (rfVal == "GENADD")
this.snmpHandler(myLocation, "add", true);
var cmdArray;
var phyType="";
var lastphyType="";
oneTab = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
twoTab = oneTab+oneTab;
for (n = 0; n < globalCommands.length; n++)
{
checkcmd = globalCommands[n].split("@**@");
if (checkcmd.length > 1)
globalCommands[n] = checkcmd[0];
if (globalCommands[n].match("forward-mode[1-2] tunnel") || globalCommands[n].match("forward-mode[1-2] bridge")) {
var re=/mode[1-2]/g;
globalCommands[n] = globalCommands[n].replace(re,"mode");
}
cmdArray=globalCommands[n].split("$");
if (cmdArray.length>1) {
var pos;
if (cmdArray[0].indexOf("phy-type a")!=-1)
phyType="a";
if (cmdArray[0].indexOf("phy-type g")!=-1)
phyType="g";
pos = cmdArray[0].indexOf("phy-type");
if (lastphyType==phyType) {
text += twoTab + cmdArray[1].substr(cmdArray[0].length) + "<br>";
}
else
{
text += cmdArray[0].substr(0, pos-1) + "<br>";
text += oneTab + cmdArray[0].substr(pos-1) + "<br>";
text += twoTab + cmdArray[1].substr(cmdArray[0].length) + "<br>";
}
lastphyType=phyType;
} else {
lastphyType="";
text += cmdArray[0] + "<br>";
}
}
if (globalCommands.length == 0)
{
text += noneTab + "NO CHANGES MADE." + oneTabEnd;
}
}
elt = document.getElementById('commands');
if (elt.style.display == 'block')
{
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else
{
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
var vm = document.getElementById('commands');
vm.innerHTML = text;
}
}
this.cmdStatus = function()
{
var Color = "";
var Message = "";
var tableHTML = "";
if (msgFlagCount)
{
if (msgFlag)
{
Message = posMsg;
Color = "blue";
tableHTML += "<font color=" + Color +
" size ='2'> " + Message + "</font>";
}
else if (!msgFlag)
{
Message = negMsg;
Color = "red";
tableHTML += "<font color=" + Color + " size = '2'> " +
Message + "</font>";
}
}
msgFlag = "NULL";
msgFlagCount = 0;
var vm = document.getElementById('commandStatus');
vm.innerHTML = tableHTML;
}
this.validateWepKey = function(Key, Size)
{
var i = 0;
if (Size == 40)
Size = 10;
else if (Size == 128)
Size = 26;
if (Key.slice(0, 10) != "**********")
{
if (Key.length != Size)
return "false";
else
{
var re = new RegExp("[^0-9a-fA-F]");
if (Key.match(re)!=null) {
return "false";
}
else
{
return "true";
}
}
}
return "true";
}
this.addVlan = function()
{
var vlist = document.getElementsByName('selectvlans')[0];
for (var i = 0; i < vlist.options.length; i++)
{
if (vlist.options[i].selected)
{
var vlan = vlist.options[i].value;
if (document.getElementsByName('vlan-id')[0].value != "")
{
document.getElementsByName('vlan-id')[0].value = vlan;
}
else
{
document.getElementsByName('vlan-id')[0].value = vlan;
}
}
}
}
this.bgHandler = function(location, myDisplayBGValue)
{
var vm;
var bgLocation;
var bgPreamble;
var bgPowerMgmt;
var bgrtsThreshold;
var bgAgeout;
var bgHideSSID;
var bgDenyBroadcast;
var bgMaxRetries;
var bgDTIMPeriod;
var bgMaxClients;
var bgBeaconPeriod;
var bgDefaultRadioState;
var bgDefaultAPMode;
var bgChannel;
var bgLmsIP;
var bgBackupLmsIP;
var BGMMode;
var bgsRate = new Array();
var bgRate = new Array();
var bgCmds = new Array();
var transmitPower;
var transmitPowerValue;
var bgAPMTU;
var bgArmAssign;
var bgArmClAware;
var bgArmScanning;
var bgArmScanTime="";
var bgArmScanInt="";
var bgArmRapAware;
var bgArmVoipAware;
var bgArmMultiBand;
var fwdMode="";
bgLocation = location;
this.validateLocation(bgLocation);
vm = document.getElementsByName('rtsThreshold')[0];
if (vm.value == null)
{
alert("Enter a valid RTS Threshold.");
return ;
}
bgrtsThreshold = vm.value;
vm = document.getElementsByName('ageout')[0];
if (vm.value == null)
{
alert("Enter a valid Ageout value.");
return ;
}
bgAgeout = vm.value;
vm = document.getElementsByName('maxRetries')[0];
if (vm.value == null)
{
alert("Enter a valid value for maxRetries.");
return ;
}
bgMaxRetries = vm.value;
vm = document.getElementsByName('DTIMPeriod')[0];
if (vm.value == null)
{
alert("Enter a valid .");
return ;
}
bgDTIMPeriod = vm.value;
vm = document.getElementsByName('fwdMode')[0];
if (vm.checked)
fwdMode="bridge";
vm = document.getElementsByName('fwdMode')[1];
if (vm.checked)
fwdMode="tunnel";
vm = document.getElementsByName('maxClients')[0];
if (vm.value == null)
{
alert("Enter a valid .");
return ;
}
bgMaxClients = vm.value;
if (bgMaxClients != "")
{
if (this.validateMaxClients(bgMaxClients) == undefined)
{
return ;
}
}
vm = document.getElementsByName('beaconPeriod')[0];
if (vm.value == null)
{
alert("Enter a valid .");
return ;
}
bgBeaconPeriod = vm.value;
vm = document.getElementsByName('preamble')[0];
if (vm.checked)
bgPreamble = vm.value;
else
bgPreamble = "disable";
var testPreamble = "";
if (bgPreamble == "enable")
testPreamble = "Enabled";
else if (bgPreamble == "disable")
testPreamble = "Disabled";
vm = document.getElementsByName('hideSSID')[0];
if (vm.checked)
bgHideSSID = vm.value;
else
bgHideSSID = "disable";
var testHideSSID = "";
if (bgHideSSID == "disable")
testHideSSID = "Disabled";
else if (bgHideSSID == "enable")
testHideSSID = "Enabled";
vm = document.getElementsByName('armassign')[0];
bgArmAssign = vm.value;
vm = document.getElementsByName('armclaware')[0];
if (vm.checked)
bgArmClAware = vm.value;
else
bgArmClAware = "disable";
vm = document.getElementsByName('armrapaware')[0];
if (vm.checked)
bgArmRapAware = vm.value;
else
bgArmRapAware = "disable";
vm = document.getElementsByName('armvoipaware')[0];
if (vm.checked)
bgArmVoipAware = vm.value;
else
bgArmVoipAware = "disable";
vm = document.getElementsByName('armscanning')[0];
if (vm.checked)
bgArmScanning = vm.value;
else
bgArmScanning = "disable";
vm = document.getElementsByName('armmultiband')[0];
if (vm.checked)
bgArmMultiBand = vm.value;
else
bgArmMultiBand = "disable";
vm = document.getElementsByName('armscantime')[0];
bgArmScanTime = vm.value;
if(!isFinite(bgArmScanTime)) {
alert("Enter valid ARM Scan Time in msecs");
return;
}
vm = document.getElementsByName('armscanint')[0];
bgArmScanInt = vm.value;
if(!isFinite(bgArmScanInt)) {
alert("Enter valid ARM Scan Interval in secs");
return;
}
vm = document.getElementsByName('bgRate1')[0];
if (vm.checked)
bgRate[bgRate.length] = vm.value;
vm = document.getElementsByName('bgRate2')[0];
if (vm.checked)
bgRate[bgRate.length] = vm.value;
vm = document.getElementsByName('bgRate5')[0];
if (vm.checked)
bgRate[bgRate.length] = vm.value;
vm = document.getElementsByName('bgRate6')[0];
if (vm.checked)
bgRate[bgRate.length] = vm.value;
vm = document.getElementsByName('bgRate9')[0];
if (vm.checked)
bgRate[bgRate.length] = vm.value;
vm = document.getElementsByName('bgRate11')[0];
if (vm.checked)
bgRate[bgRate.length] = vm.value;
vm = document.getElementsByName('bgRate12')[0];
if (vm.checked)
bgRate[bgRate.length] = vm.value;
vm = document.getElementsByName('bgRate18')[0];
if (vm.checked)
bgRate[bgRate.length] = vm.value;
vm = document.getElementsByName('bgRate24')[0];
if (vm.checked)
bgRate[bgRate.length] = vm.value;
vm = document.getElementsByName('bgRate36')[0];
if (vm.checked)
bgRate[bgRate.length] = vm.value;
vm = document.getElementsByName('bgRate48')[0];
if (vm.checked)
bgRate[bgRate.length] = vm.value;
vm = document.getElementsByName('bgRate54')[0];
if (vm.checked)
bgRate[bgRate.length] = vm.value;
vm = "";
vm = document.getElementsByName('bgsRate1')[0];
if (vm.checked)
bgsRate[bgsRate.length] = vm.value;
vm = document.getElementsByName('bgsRate2')[0];
if (vm.checked)
bgsRate[bgsRate.length] = vm.value;
vm = document.getElementsByName('bgsRate5')[0];
if (vm.checked)
bgsRate[bgsRate.length] = vm.value;
vm = document.getElementsByName('bgsRate6')[0];
if (vm.checked)
bgsRate[bgsRate.length] = vm.value;
vm = document.getElementsByName('bgsRate9')[0];
if (vm.checked)
bgsRate[bgsRate.length] = vm.value;
vm = document.getElementsByName('bgsRate11')[0];
if (vm.checked)
bgsRate[bgsRate.length] = vm.value;
vm = document.getElementsByName('bgsRate12')[0];
if (vm.checked)
bgsRate[bgsRate.length] = vm.value;
vm = document.getElementsByName('bgsRate18')[0];
if (vm.checked)
bgsRate[bgsRate.length] = vm.value;
vm = document.getElementsByName('bgsRate24')[0];
if (vm.checked)
bgsRate[bgsRate.length] = vm.value;
vm = document.getElementsByName('bgsRate36')[0];
if (vm.checked)
bgsRate[bgsRate.length] = vm.value;
vm = document.getElementsByName('bgsRate48')[0];
if (vm.checked)
bgsRate[bgsRate.length] = vm.value;
vm = document.getElementsByName('bgsRate54')[0];
if (vm.checked)
bgsRate[bgsRate.length] = vm.value;
vm = document.getElementsByName('denyBroadcast');
if (vm[0].checked)
bgDenyBroadcast = vm[0].value;
else if (vm[1].checked)
bgDenyBroadcast = vm[1].value;
var testDenyBroadcast = "";
if ((bgDenyBroadcast == "disable") || (bgDenyBroadcast == "Disable")
)
testDenyBroadcast = "Disabled";
else if ((bgDenyBroadcast == "enable") || (bgDenyBroadcast ==
"Enable"))
testDenyBroadcast = "Enabled";
vm = document.getElementsByName('rState');
if (vm[0].checked)
bgDefaultRadioState = vm[0].value;
else if (vm[1].checked)
bgDefaultRadioState = vm[1].value;
var testDefaultRadioState = "";
if (bgDefaultRadioState == "enable")
testDefaultRadioState = "Enabled";
else if (bgDefaultRadioState == "disable")
testDefaultRadioState = "Disabled";
vm = document.getElementsByName('apMode');
if (vm[0].checked)
bgDefaultAPMode = vm[0].value;
else if (vm[1].checked)
bgDefaultAPMode = vm[1].value;
vm = document.getElementsByName('bgChannel')[0];
if (vm.value == null)
{
alert("Enter a valid channel number.");
return ;
}
bgChannel = vm.value;
vm = document.getElementsByName('transmitPower')[0];
if (vm.value == null)
{
alert("Choose a valid Transmit Power option.");
return ;
}
transmitPower = vm.value;
for (n = 0; n < powerBG.length; n++)
{
if (transmitPower == powerBG[n] + "dBm")
{
transmitPowerValue = n;
break;
}
}
if (this.validateRtsThreshold(bgrtsThreshold) == undefined)
{
return ;
}
if (this.validateAgeout(bgAgeout) == undefined)
{
return ;
}
if (this.validateMaxRetries(bgMaxRetries) == undefined)
{
return ;
}
if (this.validateDtimPeriod(bgDTIMPeriod) == undefined)
{
return ;
}
if (this.validateBeaconPeriod(bgBeaconPeriod) == undefined)
{
return ;
}
bgCmds[bgCmds.length] = "ap location " + bgLocation;
var modecmd= "ap location " + bgLocation + " phy-type g ";
var apcmd= "ap location " + bgLocation;
var pval = (prev11bg[prevLength].armmultiband == "")? "disable" : "enable";
if (pval != bgArmMultiBand)
{
bgCmds[bgCmds.length] = apcmd +
" arm multi-band-scan " + bgArmMultiBand;
}
bgCmds[bgCmds.length] = modecmd;
var modeStrs= modecmd + "$" + modecmd;
if (prev11bg[prevLength].txPower != transmitPowerValue)
bgCmds[bgCmds.length] = modeStrs +
" tx-power " + transmitPowerValue;
if (prev11bg[prevLength].ageOut != bgAgeout)
bgCmds[bgCmds.length] = modeStrs +
" ageout " + bgAgeout;
if (prev11bg[prevLength].beaconPeriod != bgBeaconPeriod)
bgCmds[bgCmds.length] = modeStrs +
" beacon-period " + bgBeaconPeriod;
if (prev11bg[prevLength].dtimPeriod != bgDTIMPeriod)
bgCmds[bgCmds.length] = modeStrs +
" dtim-period " + bgDTIMPeriod;
if (bgMaxClients != "")
if (prev11bg[prevLength].maxClients != bgMaxClients)
bgCmds[bgCmds.length] = modeStrs +
" max-clients " + bgMaxClients;
if (prev11bg[prevLength].fwdMode != fwdMode)
if (fwdMode!="") {
bgCmds[bgCmds.length] = modeStrs +
" forward-mode2 " + fwdMode;
}
if (prev11bg[prevLength].retries != bgMaxRetries)
bgCmds[bgCmds.length] = modeStrs +
" max-retries " + bgMaxRetries;
if (prev11bg[prevLength].rtsThreshold != bgrtsThreshold)
bgCmds[bgCmds.length] = modeStrs +
" rts-threshhold " + bgrtsThreshold;
if (prev11bg[prevLength].denyBcast != testDenyBroadcast)
bgCmds[bgCmds.length] = modeStrs +
" deny-bcast " + bgDenyBroadcast;
if (prev11bg[prevLength].hideSsid != testHideSSID)
bgCmds[bgCmds.length] = modeStrs +
" hide-ssid " + bgHideSSID;
if (prev11bg[prevLength].preamble != testPreamble)
bgCmds[bgCmds.length] = modeStrs +
" short-preamble " + bgPreamble;
if (prev11bg[prevLength].amMode != bgDefaultAPMode)
bgCmds[bgCmds.length] = modeStrs +
" mode " + bgDefaultAPMode;
if (prev11bg[prevLength].enableAp != testDefaultRadioState)
bgCmds[bgCmds.length] = modeStrs +
" ap-enable " + bgDefaultRadioState;
if (prev11bg[prevLength].bgChannel != bgChannel)
bgCmds[bgCmds.length] = modeStrs +
" channel " + bgChannel;
if (prev11bg[prevLength].bgRates != bgRate)
bgCmds[bgCmds.length] = modeStrs +
" rates " + bgRate;
if (prev11bg[prevLength].supRates != bgsRate)
bgCmds[bgCmds.length] = modeStrs +
" txrates " + bgsRate;
if (prev11bg[prevLength].armassign != bgArmAssign) {
bgCmds[bgCmds.length] = modeStrs +
" arm assignment " + bgArmAssign;
if ("0.0.0"== bgLocation) {
if(!bgArmAssign.match("disable"))
bgCmds[bgCmds.length]= "site-survey ha-compute-time 0";
else
bgCmds[bgCmds.length]= "site-survey ha-compute-time 60000";
}
}
var pval = (prev11bg[prevLength].armclaware == "")? "disable" : "enable";
if (pval != bgArmClAware)
bgCmds[bgCmds.length] = modeStrs +
" arm client-aware " + bgArmClAware;
var pval = (prev11bg[prevLength].armrapaware == "")? "disable" : "enable";
if (pval != bgArmRapAware)
bgCmds[bgCmds.length] = modeStrs +
" arm rogue-ap-aware " + bgArmRapAware;
var pval = (prev11bg[prevLength].armvoipaware == "")? "disable" : "enable";
if (pval != bgArmVoipAware)
bgCmds[bgCmds.length] = modeStrs +
" arm voip-aware-scan " + bgArmVoipAware;
var pval = (prev11bg[prevLength].armscanning == "")? "disable" : "enable";
if (pval != bgArmScanning)
bgCmds[bgCmds.length] = modeStrs +
" arm scanning " + bgArmScanning;
if (prev11bg[prevLength].armscantime != bgArmScanTime)
bgCmds[bgCmds.length] = modeStrs +
" arm scan-time " + bgArmScanTime;
if (prev11bg[prevLength].armscanint != bgArmScanInt)
bgCmds[bgCmds.length] = modeStrs +
" arm scan-interval " + bgArmScanInt;
if (globalCommandsFlag == "FALSE")
{
var myTemp = 0;
for (myTemp = 0; myTemp < bgCmds.length; myTemp++)
{
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?" + bgCmds[myTemp]);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
var ind = WebUtil.isError(dataNode).toLowerCase()
.indexOf('warning');
if (ind !=  - 1)
alert(WebUtil.isError(dataNode).substring(ind));
else
{
alert("Configuration Error: " + WebUtil.isError
(dataNode));
msgFlag = false;
}
}
}
if (msgFlag == "NULL")
msgFlag = true;
msgFlagCount = 1;
if (myDisplayBGValue == "OK")
{
if (bgLocation == "0.0.0")
return this.displayGlobalRFbg();
else
return this.modifyAPGroup11BG(bgLocation);
}
else if (myDisplayBGValue == "add")
{
AccessPoint.cmdStatus();
}
}
if (globalCommandsFlag == "TRUE")
{
globalCommands = bgCmds;
globalCommandsFlag = "FALSE";
}
}
this.storeGeneralInformation = function(myLocation)
{
var bgLmsIP = "";
var snmpHostname = "";
var snmpLocation = "";
var snmpContact = "";
var snmpTrap = "NULL";
var snmpTrapCheck = "";
var snmpCommunity = "";
var bgCmds = new Array();
var bgAPMTU = "";
restAllParamFlag = false;
vm = document.getElementsByName('lmsIP')[0];
if (vm.value == null)
{
alert("Enter a valid .");
return ;
}
bgLmsIP = vm.value;
vm = document.getElementsByName('bkpLmsIP')[0];
if (vm.value == null)
{
alert("Enter a valid .");
return ;
}
backupLmsIP = vm.value;
vm = document.getElementsByName('apMTU')[0];
if (vm.value == null)
{
alert("Enter a valid MTU.");
return ;
}
if (vm.value != '')
{
if (vm.value < 1024 || vm.value > 1576)
{
alert("MTU is out of range (1024-1576).  Please correct.");
return ;
}
}
bgAPMTU = vm.value;
vm = document.getElementsByName('snmpHostname')[0];
if (vm.value == null)
{
alert("Enter a valid .");
return ;
}
snmpHostname = vm.value;
vm = document.getElementsByName('snmpLocation')[0];
if (vm.value == null)
{
alert("Enter a valid .");
return ;
}
snmpLocation = vm.value;
vm = document.getElementsByName('snmpContact')[0];
if (vm.value == null)
{
alert("Enter a valid SNMP contact.");
return ;
}
snmpContact = vm.value;
vm = document.getElementsByName('snmpTrap')[0];
if (vm.checked)
snmpTrap = vm.value;
else
snmpTrap = "disable";
if (snmpTrap == "disable")
snmpTrap = "";
else if (snmpTrap == "enable")
snmpTrap = "1";
generalInfo.bgLmsIP = bgLmsIP;
generalInfo.backupLmsIP = backupLmsIP;
generalInfo.bgAPMTU = bgAPMTU;
generalInfo.snmpHostname = snmpHostname;
generalInfo.snmpLocation = snmpLocation;
generalInfo.snmpContact = snmpContact;
generalInfo.snmpTrap = snmpTrap;
}
this.convertVersion = function (version, toDisplay)
{
var vers=version;
if (toDisplay)
{
vers="3";
if(version=="snmpv1")
vers="1";
else if (version=="snmpv2c")
vers="2c";
}
return vers;
}
this.genHandler = function(myLocation, displayValue, toDisplay)
{
var aLmsIP = "";
var bgLmsIP = "";
var bgAPMTU = "";
var snmpHostname = "";
var snmpLocation = "";
var snmpContact = "";
var snmpTrap = "NULL";
var snmpTrapCheck = "";
var snmpCommunity = "";
var bgCmds = new Array();
var vm = document.getElementsByName('restoreDefault')[0];
if(vm.checked) {
var cmd = new Array("ap location "+myLocation+" restore-default");
if (globalCommandsFlag == "TRUE")
{
globalCommands = cmd;
globalCommandsFlag = "FALSE";
return;
}
else {
vm.checked = false;
if(confirm("You have chosen to reset the configuration for this location to the Factory Default")) {
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?"+cmd[0]);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error during configuration: " + WebUtil.isError
(dataNode));
msgFlag = false;
}
return;
}
}
}
vm = document.getElementsByName('lmsIP')[0];
if (vm.value == null)
{
alert("Enter a valid LMS IP.");
return ;
}
bgLmsIP = vm.value;
vm = document.getElementsByName('bkpLmsIP')[0];
if (vm.value == null)
{
alert("Enter a valid Backup LMS IP.");
return ;
}
var bkpLmsIP = vm.value;
vm = document.getElementsByName('apMTU')[0];
if (vm.value == null)
{
alert("Enter a valid AP MTU.");
return ;
}
if (vm.value != '')
{
if (vm.value < 1024 || vm.value > 1576)
{
alert("MTU is out of range (1024-1576).  Please correct.");
return ;
}
}
bgAPMTU = vm.value;
vm = document.getElementsByName('bootThresh')[0];
if (vm.value == null)
{
alert("Enter a valid Bootstrap Threshold.");
return ;
}
var bootThresh = vm.value;
vm = document.getElementsByName('dumpServer')[0];
if (vm.value == null)
{
alert("Enter a valid Dump Server.");
return ;
}
var dumpServer = vm.value;
var sapDbgLvl = document.getElementsByName('sapdebuglevelselect')[0].value;
var amDbgLvl = document.getElementsByName('amdebuglevelselect')[0].value;
var snmpDbgLvl = document.getElementsByName('snmpdebuglevelselect')[0].value;
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_REMOTE_AP))
{
vm = document.getElementsByName('dblEncr')[0];
var doubleEncrypt = (vm.checked)? "enable" : "disable";
}
vm = document.getElementsByName('powMgmt')[0];
var powerMgmt = (vm.checked)? "enable" : "disable";
var rfBand = document.getElementsByName('rfband')[0].value;
var timerange = document.getElementsByName('trange')[0].value;
vm = document.getElementsByName('snmpHostname')[0];
if (vm.value == null)
{
alert("Enter a valid .");
return ;
}
snmpHostname = vm.value;
vm = document.getElementsByName('snmpLocation')[0];
if (vm.value == null)
{
alert("Enter a valid .");
return ;
}
snmpLocation = vm.value;
vm = document.getElementsByName('snmpContact')[0];
if (vm.value == null)
{
alert("Enter a valid .");
return ;
}
snmpContact = vm.value;
vm = document.getElementsByName('snmpTrap')[0];
if (vm.checked)
snmpTrap = vm.value;
else
snmpTrap = "disable";
if (snmpTrap == "disable")
snmpTrap = "";
else if (snmpTrap == "enable")
snmpTrap = "1";
if (bgLmsIP != "")
if (WebUtil.validateIP(bgLmsIP) == "Enter a Valid IP Address")
{
alert("Enter a Valid LMS IP Address");
return ;
}
if (bgLmsIP != "")
{
if (prevGen[prevLength].lmsIP != bgLmsIP)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" lms-ip " + bgLmsIP;
}
else
{
if (prevGen[prevLength].lmsIP != bgLmsIP)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" no lms-ip " + prevGen[prevLength].lmsIP;
}
if (bkpLmsIP != "")
if (WebUtil.validateIP(bkpLmsIP) == "Enter a Valid IP Address")
{
alert("Enter a Valid LMS IP Address");
return ;
}
if (bkpLmsIP != "")
{
if (prevGen[prevLength].backupLmsIP != bkpLmsIP)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" bkplms-ip " + bkpLmsIP;
}
else
{
if (prevGen[prevLength].backupLmsIP != bkpLmsIP)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" no bkplms-ip " + prevGen[prevLength].backupLmsIP;
}
if (bgAPMTU != "")
{
if (prevGen[prevLength].apMTU != bgAPMTU)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" mtu " + bgAPMTU;
}
else
{
if (prevGen[prevLength].apMTU != bgAPMTU)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" no mtu " + prevGen[prevLength].apMTU;
}
if (bootThresh != "")
{
if (prevGen[prevLength].bootThresh != bootThresh)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" bootstrap-threshold " + bootThresh;
}
else
{
if (prevGen[prevLength].bootThresh != bootThresh)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" no bootstrap-threshold " + prevGen[prevLength].bootThresh;
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_REMOTE_AP))
{
if (prevGen[prevLength].doubleEncrypt != doubleEncrypt) {
bgCmds[bgCmds.length] = "ap location " + myLocation +
" double-encrypt " + doubleEncrypt;
}
}
if (prevGen[prevLength].powerMgmt != powerMgmt) {
bgCmds[bgCmds.length] = "ap location " + myLocation +
" power-mgmt " + powerMgmt;
}
if (dumpServer != "")
{
if (prevGen[prevLength].dumpServer != dumpServer)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" dump-server \"" + dumpServer+"\"";
}
else
{
if (prevGen[prevLength].dumpServer != dumpServer)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" no dump-server \"" + prevGen[prevLength].dumpServer +"\"";
}
if (prevGen[prevLength].sapDbgLvl != sapDbgLvl)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" ap-logging level " + sapDbgLvl + " sapd";
if (prevGen[prevLength].amDbgLvl != amDbgLvl)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" ap-logging level " + amDbgLvl + " am";
if (prevGen[prevLength].snmpDbgLvl != snmpDbgLvl)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" ap-logging level " + snmpDbgLvl + " snmpd";
if (prevGen[prevLength].hostname != snmpHostname)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" hostname \"" + WebUtil.fixpasswdCMD(snmpHostname) + "\"";
if (prevGen[prevLength].sysLocation != snmpLocation)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" syslocation \"" + WebUtil.fixpasswdCMD(snmpLocation) + "\"";
if (prevGen[prevLength].sysContact != snmpContact)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" syscontact \"" + WebUtil.fixpasswdCMD(snmpContact) + "\"";
if (snmpTrap != "NULL")
if (prevGen[prevLength].traps != snmpTrap)
if (snmpTrap == "")
{
bgCmds[bgCmds.length] = "ap location " + myLocation +
" no snmp-server enable trap";
}
else if (snmpTrap == "1")
{
bgCmds[bgCmds.length] = "ap location " + myLocation +
" snmp-server enable trap";
}
for (n = 0; n < commNewNameList.length; n++)
{
if (n < commOldNameList.length)
{
if (commNewNameList[n] == "NULL")
{
bgCmds[bgCmds.length] = "ap location " + myLocation +
" no snmp-server community \"" + WebUtil.fixpasswdCMD(commOldNameList[n])
+ "\"";
continue;
}
if (commNewNameList[n] != commOldNameList[n])
{
bgCmds[bgCmds.length] = "ap location " + myLocation +
" snmp-server community \"" + WebUtil.fixpasswdCMD(commNewNameList[n]) +
"\"";
}
}
else if (n >= commOldNameList.length)
{
if (commNewNameList[n] != "NULL")
bgCmds[bgCmds.length] = "ap location " + myLocation +
" snmp-server community \"" + WebUtil.fixpasswdCMD(commNewNameList[n]) +
"\"";
}
}
for (n = 0; n < snmpNewList.length; n++)
{
if (n < snmpOldList.length)
{
if (snmpNewList[n] == null)
{
version = this.convertVersion(snmpOldList[n].version, toDisplay);
bgCmds[bgCmds.length] = "ap location " + myLocation +
" no snmp-server host " + snmpOldList[n].server +
" version " + version + " \"" +
snmpOldList[n].community + "\" udp-port " +
snmpOldList[n].udpPort;
continue;
}
if ((snmpNewList[n].server != snmpOldList[n].server) ||
(snmpNewList[n].community != snmpOldList[n].community)
|| (snmpNewList[n].udpPort != snmpOldList[n].udpPort)
|| (snmpNewList[n].version != snmpOldList[n].version))
{
version = this.convertVersion(snmpNewList[n].version, toDisplay);
bgCmds[bgCmds.length] = "ap location " + myLocation +
" snmp-server host " + snmpNewList[n].server +
" version " + version + " \"" +
snmpNewList[n].community + "\" udp-port " +
snmpNewList[n].udpPort;
}
}
else if (n >= snmpOldList.length)
{
if (snmpNewList[n] != null)
{
version = this.convertVersion(snmpNewList[n].version, toDisplay);
bgCmds[bgCmds.length] = "ap location " + myLocation +
" snmp-server host " + snmpNewList[n].server +
" version " + version + " \"" +
snmpNewList[n].community + "\" udp-port " +
snmpNewList[n].udpPort;
}
}
}
for (var i = 0; i < userOldList.length; i++)
{
if (userNewList[i] == null)
{
bgCmds[bgCmds.length] = "ap location " + myLocation +
" no snmp-server user \"" + userOldList[i].username +
"\"";
}
}
for (var i = userOldList.length; i < userNewList.length; i++)
{
if (userNewList[i] != null)
{
if (userNewList[i].aprot == "" || userNewList[i].aprot ==
null || userNewList[i].aprot == "undefined")
{
bgCmds[bgCmds.length] = "ap location " + myLocation +
" snmp-server user \"" + userNewList[i].username +
"\"";
}
else
{
if (userNewList[i].pprot == "" || userNewList[i].pprot
== null || userNewList[i].pprot == "undefined")
{
if (userNewList[i].aprotpwd != "" ||
userNewList[i].aprotpwd != null ||
userNewList[i].aprotpwd != "undefined")
{
bgCmds[bgCmds.length] = "ap location " +
myLocation + " snmp-server user \"" +
userNewList[i].username + "\" " +
"auth-prot " + userNewList[i].aprot + " \""
+ userNewList[i].aprotpwd + "\"";
}
}
else
bgCmds[bgCmds.length] = "ap location " + myLocation
+ " snmp-server user \"" +
userNewList[i].username + "\" " + "auth-prot "
+ userNewList[i].aprot + " \"" +
userNewList[i].aprotpwd + "\" " + " priv-prot "
+ userNewList[i].pprot + " \"" +
userNewList[i].pprotpwd + "\"";
}
}
}
if (rfBand == '')
rfBand = 'N/A';
if (prevGen[prevLength].rfBand != rfBand)
{
if (rfBand == "N/A")
bgCmds[bgCmds.length] = "ap location " + myLocation +
" no rf-band " + prevGen[prevLength].rfBand;
else
bgCmds[bgCmds.length] = "ap location " + myLocation +
" rf-band " + rfBand;
}
if (timerange == '')
timerange = 'N/A';
if (prevGen[prevLength].timerange != timerange)
{
if (timerange == "N/A")
bgCmds[bgCmds.length] = "ap location " + myLocation +
" no deny timerange \"" + prevGen[prevLength].timerange
+ "\"";
else
bgCmds[bgCmds.length] = "ap location " + myLocation +
" deny timerange \"" + timerange + "\"";
}
if (globalCommandsFlag == "FALSE")
{
var myTemp = 0;
for (myTemp = 0; myTemp < bgCmds.length; myTemp++)
{
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?" + bgCmds[myTemp]);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error during configuration: " + WebUtil.isError
(dataNode));
msgFlag = false;
}
}
if (msgFlag == "NULL")
msgFlag = true;
msgFlagCount = 1;
commFlag = true;
snmpDisplayFlag = true;
userDisplayFlag = true;
restAllParamFlag = true;
if (displayValue == "OK")
{
this.globalGeneral(myLocation);
}
else if (displayValue == "add")
{
AccessPoint.cmdStatus();
}
}
if (globalCommandsFlag == "TRUE")
{
globalCommands = bgCmds;
globalCommandsFlag = "FALSE";
}
}
this.displayGlobalRFbg = function()
{
return this.fifthScreen();
}
this.fwdModeMaps=new Array();
this.fwdModeMaps["Bridge"]="bridge";
this.fwdModeMaps["Tunnel"]="tunnel";
this.aHandler = function(location, myDisplayAValue)
{
var vm;
var aLocation;
var aPreamble;
var aPowerMgmt;
var artsThreshold;
var aAgeout;
var aHideSSID;
var aDenyBroadcast;
var aMaxRetries;
var aDTIMPeriod;
var aMaxClients;
var aBeaconPeriod;
var aDefaultRadioState;
var aDefaultAPMode;
var aChannel;
var aLmsIP;
var aBackupLmsIP;
var aRate = new Array();
var sRate = new Array();
var aCmds = new Array();
var transmitPower;
var transmitPowerValue;
var aArmAssign;
var aArmClAware;
var aArmScanning;
var aArmScanTime="";
var aArmScanInt="";
var aArmRapAware;
var aArmVoipAware;
var aArmMultiBand;
aLocation = location;
this.validateLocation(aLocation);
if (!this.bNoChannelsA)
{
vm = document.getElementsByName('rtsThreshold')[0];
if (vm.value == null)
{
alert("Enter a valid RTS Threshold.");
return ;
}
artsThreshold = vm.value;
vm = document.getElementsByName('ageout')[0];
if (vm.value == null)
{
alert("Enter a valid Ageout value.");
return ;
}
aAgeout = vm.value;
vm = document.getElementsByName('maxRetries')[0];
if (vm.value == null)
{
alert("Enter a valid retry maximum.");
return ;
}
aMaxRetries = vm.value;
vm = document.getElementsByName('DTIMPeriod')[0];
if (vm.value == null)
{
alert("Enter a valid DTIM period.");
return ;
}
aDTIMPeriod = vm.value;
vm = document.getElementsByName('fwdMode')[0];
if (vm.checked)
fwdMode="bridge";
vm = document.getElementsByName('fwdMode')[1];
if (vm.checked)
fwdMode="tunnel";
vm = document.getElementsByName('maxClients')[0];
if (vm.value == null)
{
alert("Enter a valid client maximum.");
return ;
}
aMaxClients = vm.value;
if (aMaxClients != "")
{
if (this.validateMaxClients(aMaxClients) == undefined)
{
return ;
}
}
vm = document.getElementsByName('beaconPeriod')[0];
if (vm.value == null)
{
alert("Enter a valid beacon period.");
return ;
}
aBeaconPeriod = vm.value;
vm = document.getElementsByName('hideSSID')[0];
if (vm.checked)
aHideSSID = vm.value;
else
aHideSSID = "disable";
var testHideSSID = "";
if (aHideSSID == "disable")
testHideSSID = "Disabled";
else if (aHideSSID == "enable")
testHideSSID = "Enabled";
vm = document.getElementsByName('armassign')[0];
aArmAssign = vm.value;
vm = document.getElementsByName('armclaware')[0];
if (vm.checked)
aArmClAware = vm.value;
else
aArmClAware = "disable";
vm = document.getElementsByName('armrapaware')[0];
if (vm.checked)
aArmRapAware = vm.value;
else
aArmRapAware = "disable";
vm = document.getElementsByName('armvoipaware')[0];
if (vm.checked)
aArmVoipAware = vm.value;
else
aArmVoipAware = "disable";
vm = document.getElementsByName('armmultiband')[0];
if (vm.checked)
aArmMultiBand = vm.value;
else
aArmMultiBand = "disable";
vm = document.getElementsByName('armscanning')[0];
if (vm.checked)
aArmScanning = vm.value;
else
aArmScanning = "disable";
vm = document.getElementsByName('armscantime')[0];
aArmScanTime = vm.value;
if(!isFinite(aArmScanTime)) {
alert("Enter valid ARM Scan Time in msecs");
return;
}
vm = document.getElementsByName('armscanint')[0];
aArmScanInt = vm.value;
if(!isFinite(aArmScanInt)) {
alert("Enter valid ARM Scan Interval in secs");
return;
}
vm = document.getElementsByName('aRate6')[0];
if (vm.checked)
aRate[aRate.length] = vm.value;
vm = document.getElementsByName('aRate9')[0];
if (vm.checked)
aRate[aRate.length] = vm.value;
vm = document.getElementsByName('aRate12')[0];
if (vm.checked)
aRate[aRate.length] = vm.value;
vm = document.getElementsByName('aRate18')[0];
if (vm.checked)
aRate[aRate.length] = vm.value;
vm = document.getElementsByName('aRate24')[0];
if (vm.checked)
aRate[aRate.length] = vm.value;
vm = document.getElementsByName('aRate36')[0];
if (vm.checked)
aRate[aRate.length] = vm.value;
vm = document.getElementsByName('aRate48')[0];
if (vm.checked)
aRate[aRate.length] = vm.value;
vm = document.getElementsByName('aRate54')[0];
if (vm.checked)
aRate[aRate.length] = vm.value;
vm = document.getElementsByName('sRate6')[0];
if (vm.checked)
sRate[sRate.length] = vm.value;
vm = document.getElementsByName('sRate9')[0];
if (vm.checked)
sRate[sRate.length] = vm.value;
vm = document.getElementsByName('sRate12')[0];
if (vm.checked)
sRate[sRate.length] = vm.value;
vm = document.getElementsByName('sRate18')[0];
if (vm.checked)
sRate[sRate.length] = vm.value;
vm = document.getElementsByName('sRate24')[0];
if (vm.checked)
sRate[sRate.length] = vm.value;
vm = document.getElementsByName('sRate36')[0];
if (vm.checked)
sRate[sRate.length] = vm.value;
vm = document.getElementsByName('sRate48')[0];
if (vm.checked)
sRate[sRate.length] = vm.value;
vm = document.getElementsByName('sRate54')[0];
if (vm.checked)
sRate[sRate.length] = vm.value;
vm = document.getElementsByName('denyBroadcast');
if (vm[0].checked)
aDenyBroadcast = vm[0].value;
else if (vm[1].checked)
aDenyBroadcast = vm[1].value;
var testDenyBroadcast = "";
if (aDenyBroadcast == "disable")
testDenyBroadcast = "Disabled";
else if (aDenyBroadcast == "enable")
testDenyBroadcast = "Enabled";
}
vm = document.getElementsByName('rState');
if (vm[0].checked)
aDefaultRadioState = vm[0].value;
else if (vm[1].checked)
aDefaultRadioState = vm[1].value;
var testDefaultRadioState = "";
if (aDefaultRadioState == "enable")
testDefaultRadioState = "Enabled";
else if (aDefaultRadioState == "disable")
testDefaultRadioState = "Disabled";
if (!this.bNoChannelsA)
{
vm = document.getElementsByName('apMode');
if (vm[0].checked)
aDefaultAPMode = vm[0].value;
else if (vm[1].checked)
aDefaultAPMode = vm[1].value;
vm = document.getElementsByName('aChannel')[0];
if (vm.value == null)
{
alert("Enter a valid .a Channel.");
return ;
}
aChannel = vm.value;
vm = document.getElementsByName('transmitPower')[0];
if (vm.value == null)
{
alert("Choose a valid Transmit Power option.");
return ;
}
transmitPower = vm.value;
for (n = 0; n < powerA.length; n++)
{
if (transmitPower == powerA[n] + "dBm")
{
transmitPowerValue = n;
break;
}
}
if (this.validateRtsThreshold(artsThreshold) == undefined)
{
return ;
}
if (this.validateAgeout(aAgeout) == undefined)
{
return ;
}
if (this.validateMaxRetries(aMaxRetries) == undefined)
{
return ;
}
if (this.validateDtimPeriod(aDTIMPeriod) == undefined)
{
return ;
}
if (this.validateBeaconPeriod(aBeaconPeriod) == undefined)
{
return ;
}
}
aCmds[aCmds.length] = "ap location " + aLocation;
var modecmd= "ap location " + aLocation + " phy-type a ";
var apcmd= "ap location " + aLocation;
var pval = (prev11a[prevLength].armmultiband == "")? "disable" : "enable";
if (pval != aArmMultiBand)
aCmds[aCmds.length] = apcmd +
" arm multi-band-scan " + aArmMultiBand;
aCmds[aCmds.length] = modecmd;
var modeStrs = modecmd + "$" + modecmd;
if (!this.bNoChannelsA)
{
if (prev11a[prevLength].txPower != transmitPowerValue)
aCmds[aCmds.length] = modeStrs +
" tx-power " + transmitPowerValue;
if (prev11a[prevLength].ageOut != aAgeout)
aCmds[aCmds.length] = modeStrs +
" ageout " + aAgeout;
if (prev11a[prevLength].beaconPeriod != aBeaconPeriod)
aCmds[aCmds.length] = modeStrs +
" beacon-period " + aBeaconPeriod;
if (prev11a[prevLength].dtimPeriod != aDTIMPeriod)
aCmds[aCmds.length] = modeStrs +
" dtim-period " + aDTIMPeriod;
if (prev11a[prevLength].fwdMode != fwdMode)
if (fwdMode!="") {
aCmds[aCmds.length] = modeStrs +
" forward-mode2 " + fwdMode;
}
if (aMaxClients != "")
if (prev11a[prevLength].maxClients != aMaxClients)
aCmds[aCmds.length] = modeStrs +
" max-clients " + aMaxClients;
if (prev11a[prevLength].retries != aMaxRetries)
aCmds[aCmds.length] = modeStrs +
" max-retries " + aMaxRetries;
if (prev11a[prevLength].rtsThreshold != artsThreshold)
aCmds[aCmds.length] = modeStrs +
" rts-threshhold " + artsThreshold;
if (prev11a[prevLength].denyBcast != testDenyBroadcast)
aCmds[aCmds.length] = modeStrs +
" deny-bcast " + aDenyBroadcast;
if (prev11a[prevLength].hideSsid != testHideSSID)
aCmds[aCmds.length] = modeStrs +
" hide-ssid " + aHideSSID;
if (prev11a[prevLength].amMode != aDefaultAPMode)
aCmds[aCmds.length] = modeStrs +
" mode " + aDefaultAPMode;
}
if (prev11a[prevLength].enableAp != testDefaultRadioState)
aCmds[aCmds.length] = modeStrs +
" ap-enable " + aDefaultRadioState;
if (!this.bNoChannelsA)
{
if (prev11a[prevLength].aRates != aRate)
aCmds[aCmds.length] = modeStrs +
" rates " + aRate;
if (prev11a[prevLength].supRates != sRate)
aCmds[aCmds.length] = modeStrs +
" txrates " + sRate;
if (prev11a[prevLength].aChannel != aChannel)
aCmds[aCmds.length] = modeStrs +
" channel " + aChannel;
if (prev11a[prevLength].armassign != aArmAssign) {
aCmds[aCmds.length] = modeStrs +
" arm assignment " + aArmAssign;
if("0.0.0"== aLocation) {
if(!aArmAssign.match("disable"))
aCmds[aCmds.length]= "site-survey ha-compute-time 0";
else
aCmds[aCmds.length]= "site-survey ha-compute-time 60000";
}
}
var pval = (prev11a[prevLength].armclaware == "")? "disable" : "enable";
if (pval != aArmClAware)
aCmds[aCmds.length] = modeStrs +
" arm client-aware " + aArmClAware;
var pval = (prev11a[prevLength].armrapaware == "")? "disable" : "enable";
if (pval != aArmRapAware)
aCmds[aCmds.length] = modeStrs +
" arm rogue-ap-aware " + aArmRapAware;
var pval = (prev11a[prevLength].armvoipaware == "")? "disable" : "enable";
if (pval != aArmVoipAware)
aCmds[aCmds.length] = modeStrs +
" arm voip-aware-scan " + aArmVoipAware;
var pval = (prev11a[prevLength].armscanning == "")? "disable" : "enable";
if (pval != aArmScanning)
aCmds[aCmds.length] = modeStrs +
" arm scanning " + aArmScanning;
if (prev11a[prevLength].armscantime != aArmScanTime)
aCmds[aCmds.length] = modeStrs +
" arm scan-time " + aArmScanTime;
if (prev11a[prevLength].armscanint != aArmScanInt)
aCmds[aCmds.length] = modeStrs +
" arm scan-interval " + aArmScanInt;
}
if (globalCommandsFlag == "FALSE")
{
var myTemp = 0;
for (myTemp = 0; myTemp < aCmds.length; myTemp++)
{
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?" + aCmds[myTemp]);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
var ind = WebUtil.isError(dataNode).toLowerCase()
.indexOf('warning');
if (ind !=  - 1)
alert(WebUtil.isError(dataNode).substring(ind));
else
{
alert("Configuration Error: " + WebUtil.isError
(dataNode));
msgFlag = false;
}
}
}
if (msgFlag == "NULL")
msgFlag = true;
msgFlagCount = 1;
if (myDisplayAValue == "OK")
{
if (aLocation == "0.0.0")
return this.displayGlobalRFa();
else
return this.modifyAPGroup11A(aLocation);
}
else if (myDisplayAValue == "add")
{
AccessPoint.cmdStatus();
}
}
if (globalCommandsFlag == "TRUE")
{
globalCommands = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.displayGlobalRFa = function()
{
return this.fourthScreen();
}
this.genPageLinks = function (tableName, x, t)
{
var allPages = Math.ceil (t / this.advancedPageSize);
var startPage= x;
var nNumPages= (allPages > 5)? startPage+5 : allPages;
var pageLinkHtml = "";
pageLinkHtml += "<font size ='2'> ";
if(startPage > 1) {
pageLinkHtml +=
"<a href=\'javascript:void(AccessPoint.getAdvancedHTML(" +
((x-2) * this.advancedPageSize) + "))\' class=\'jumpLink\'>" + "Previous" + "</a>&nbsp;&nbsp;";
}
for (n = startPage; n <= nNumPages && n <= allPages; n++)
{
if (x == n)
pageLinkHtml += n + "&nbsp;&nbsp;";
else {
pageLinkHtml +=
"<a href=\'javascript:void(AccessPoint.getAdvancedHTML(" +
((n - 1) * this.advancedPageSize) + "))\' class=\'jumpLink\'>" + n + "</a>&nbsp;&nbsp;";
}
}
if(allPages > 5 && x != allPages) {
pageLinkHtml +=
"<a href=\'javascript:void(AccessPoint.getAdvancedHTML(" +
(x * this.advancedPageSize) + "))\' class=\'jumpLink\'>" + "Next" + "</a>&nbsp;&nbsp;";
}
var sn = (x - 1) * this.advancedPageSize + 1;
var en = sn + this.advancedPageSize - 1;
if (en > t) {
en = t;
}
pageLinkHtml += "&nbsp;|&nbsp;" + sn + "-" + en + "&nbsp;of&nbsp;" + t;
return pageLinkHtml;
}
this.locationArray= new Array();
this.apGroups = function(start)
{
var tableHTML = "";
var rowClass = "";
var location1 = "";
var essId = "";
var amMode = "";
var aChannel =  - 1;
var bgChannel =  - 1;
start -= start%this.advancedPageSize;
if(0 == start) {
this.totalLocations= 0;
this.locationArray= new Array();
}
this.locArray = new Array();
var phyArray = new Array();
var temp = 0;
var localVal = 0;
var locationFlag = "true";
var locationArray = this.locationArray;
var st= start+1;
var myDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap locations page "+this.advancedPageSize+" start "+st +" unique");
dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError(dataNode1))
{
alert("Error accessing AP Locations : " + WebUtil.isError
(dataNode1));
return "";
}
if(null != dataNode1 && 0 != dataNode1.childNodes.length)
tableNode1 = dataNode1.childNodes[0];
else {
alert("Error accessing AP Locations: None returned");
return "";
}
if(0 == this.totalLocations) {
var totalnode= dataNode1.getElementsByTagName("data");
if(totalnode && totalnode.length > 2) {
this.totalLocations= parseInt(WebUtil.nodeToString(totalnode[2]))-1;
}
}
var m = 0;
for (m = 1; m < tableNode1.childNodes.length; m++)
{
locationFlag = "true";
aChannel =  - 1;
bgChannel =  - 1;
location1 = tableNode1.childNodes[m].firstChild.firstChild.nodeValue;
if ((location1 == "0.0.0") || (location1 == "0.0.0-a") ||
(location1 == "0.0.0-b") || (location1 == "0.0.0-g") ||
(location1 == "-1.-1.-1") || location == "Not set") {
continue;
}
this.locArray[this.locArray.length] = location1;
}
var shcmd = "";
for(i = 0; i < this.locArray.length;i++) {
if("" != shcmd)
shcmd += ",";
shcmd += "show ap config location "+this.locArray[i];
}
if("" == shcmd)
return "";
rowClass = (m % 2 == 1 ? 'darkrow' : 'lightrow');
var myDoc2 = WebUtil.execXml(WebUtil.execCommandsContextXml +
"?" + shcmd);
dataNode2 = null;
var alldataNodes = null;
if (myDoc2 != null)
alldataNodes = myDoc2.getElementsByTagName("re");
if(null == alldataNodes) {
alert("Error accessing AP information");
return;
}
for(i = 0;i < alldataNodes.length; i++) {
dataNode2 = null;
dataNode2 = alldataNodes[i];
if (WebUtil.isError(dataNode2))
{
alert("Error accessing the AP information : " +
WebUtil.isError(dataNode2));
return ;
}
tableNode2 = dataNode2.childNodes[0];
var myPhyType = "";
var locNode = AccessPoint.getValuePairABG(tableNode2, "Location (Bldg.Flr.Loc)",
"g");
var essIdNode = AccessPoint.getValuePairABG(tableNode2, "ESSID",
"g");
amMode = AccessPoint.getValuePairABG(tableNode2, "Device Type",
"g");
aChannel = AccessPoint.getValuePairABG(tableNode2, "Channel",
"a");
bgChannel = AccessPoint.getValuePairABG(tableNode2, "Channel",
"g");
if (essIdNode == null)
essId = '';
else
essId = essIdNode;
tableHTML += "<tr class=\"" + rowClass + "\"><td>" + locNode
+ "</td>";
tableHTML += "<td>" + essId + "</td><td>" + aChannel +
"</td><td>" + bgChannel + "</td>";
tableHTML +=
"<td><input type=\"button\" name=\"apModify\" value=\"Edit\" class=\"button\" onclick=\"AccessPoint.modifyAPGroupEssId(\'" + locNode + "')\">&nbsp;<input type=\"button\" name=\"apDelete\" value=\"Delete\" " + WebUtil.isMaster() + "class=\"button\" onclick=\"AccessPoint.deleteAPGroup(\'" + locNode + "')\"></td></tr>";
}
if(this.locArray.length > 0 && this.totalLocations > this.advancedPageSize) {
tableHTML +=
"<TR><TD nowrap colspan='7' style='text-align: center;'>";
tableHTML += "<div id=\"apgroup_pagelinks\">";
tableHTML += this.genPageLinks("AP Groups", (start/this.advancedPageSize)+1, this.totalLocations);
tableHTML += "</div>";
tableHTML += "</TD></TR>";
}
if (rowClass == "darkrow")
{
rowClass = "lightrow";
}
else
rowClass = "darkrow";
tableHTML += "";
tableHTML += "";
return tableHTML;
}
this.getGlobalWlanParams = function(myLocation)
{
var location1 = "";
var phyType = "";
var auth = "";
var essIdA = "";
var encryptTypeA = "";
var vlanIdA = "";
var denyBcastA = "";
var preAuthA = "";
var dtimPeriodA = "";
var fwdModeA = 1;
var wpakeyA = "";
var wpaphraseA = "";
var essIdG = "";
var encryptTypeG = "";
var vlanIdG = "";
var denyBcastG = "";
var preAuthG = "";
var dtimPeriodG = "";
var fwdModeG = 1;
var wpakeyG = "";
var wpaphraseG = "";
var role = "";
var selection = "";
var phyTypeArray = new Array();
var essIdArray = new Array();
var encryptTypeArray = new Array();
var vlanIdArray = new Array();
var denyBcastArray = new Array();
var preAuthArray = new Array();
var temp = 0;
var myJ = 0;
modifyGlobalEssidFlag = false;
var essIdCount = 0;
var myTempArray = new Array();
var duplicateFlag = "false";
var myNewLocation = "NULL";
var essIdFlag = "false";
var count = 0;
var myUndef;
if (myLocation != null)
{
var myDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap config location " + myLocation);
var dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError(dataNode1))
{
alert("Error accessing virtual-AP Locations : " +
WebUtil.isError(dataNode1));
return ;
}
tableNode1 = dataNode1.childNodes[0];
phyTypeA =
tableNode1.childNodes[0].childNodes[2].firstChild.nodeValue;
phyTypeBG =
tableNode1.childNodes[0].childNodes[1].firstChild.nodeValue;
if (phyTypeA == "802.11a")
{
essIdA = AccessPoint.getValuePairABG(tableNode1, "ESSID",
"a");
essIdGlobalA = essIdA;
}
if (phyTypeBG == "802.11b/g")
{
essIdG = AccessPoint.getValuePairABG(tableNode1, "ESSID",
"g");
essIdGlobalBG = essIdG;
}
}
}
this.globalWlanEssid = function(myLocation)
{
var tableHTML = "";
var tableHTMLA = "";
var tableHTMLG = "";
var rowClass = "";
var location1 = "";
var phyType = "";
var auth = "";
var essIdA = "";
var encryptTypeA = "";
var vlanIdA = "";
var denyBcastA = "";
var preAuthA = "";
var dtimPeriodA = 1;
var fwdModeA = "";
var hidessidA = "";
var essIdG = "";
var encryptTypeG = "";
var vlanIdG = "";
var denyBcastG = "";
var preAuthG = "";
var fwdModeG = "";
var hidessidG = "";
var role = "";
var selection = "";
var phyTypeArray = new Array();
var essIdArray = new Array();
var encryptTypeArray = new Array();
var vlanIdArray = new Array();
var denyBcastArray = new Array();
var preAuthArray = new Array();
var temp = 0;
var myJ = 0;
modifyGlobalEssidFlag = false;
var essIdCount = 0;
var myTempArray = new Array();
var duplicateFlag = "false";
var myNewLocation = "NULL";
var essIdFlag = "false";
var count = 0;
var myUndef;
tableHTML += "<table class=\"datatable\">";
tableHTML +=
"<tr class=\"darkrow\"><th>SSID</th><th>Radio Type</th><th>SSID Default VLAN</th><th>Encryption Type</th><th>DTIM Period</th><th>Forward Mode</th><th>Actions</th></tr>";
if (myLocation != null)
{
var myDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap config location " + myLocation);
var dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError(dataNode1))
{
alert("Error accessing virtual-AP Locations : " +
WebUtil.isError(dataNode1));
return ;
}
tableNode1 = dataNode1.childNodes[0];
location1 = AccessPoint.getValuePair(tableNode1,
"Location (Bldg.Flr.Loc)");
phyTypeA =
tableNode1.childNodes[0].childNodes[2].firstChild.nodeValue;
phyTypeBG =
tableNode1.childNodes[0].childNodes[1].firstChild.nodeValue;
if (phyTypeA == "802.11a")
{
essIdA = AccessPoint.getValuePairABG(tableNode1, "ESSID",
"a");
essIdGlobalA = essIdA;
authA = AccessPoint.getValuePairABG(tableNode1,
"Authentication", "a");
vlanIdA = AccessPoint.getValuePairABG(tableNode1, "VLAN ID",
"a");
encryptTypeA = AccessPoint.getValuePairABG(tableNode1,
"Encryption", "a");
denyBcastA = AccessPoint.getValuePairABG(tableNode1,
"Deny_Broadcast Probes", "a");
preAuthA = AccessPoint.getValuePairABG(tableNode1,
"WPA2 Pre-Auth", "a");
dtimPeriodA = AccessPoint.getValuePairABG(tableNode1,
"DTIM Interval (beacon periods)", "a");
fwdModeA = AccessPoint.getValuePairABG(tableNode1,
"Forwarding Mode", "a");
fwdModeA = fwdModeA.substr(0,1).toUpperCase()+fwdModeA.substr(1);
hidessidA = AccessPoint.getValuePairABG(tableNode1,
"Hidden SSID", "a");
wpakeyA = AccessPoint.getValuePairABG(tableNode1,
"WPA Hexkey", "a");
wpaphraseA = AccessPoint.getValuePairABG(tableNode1,
"WPA Passphrase", "a");
if (encryptTypeA == "opensystem")
encryptTypeA = "No Encryption";
else if (encryptTypeA == "staticWep")
encryptTypeA = "Static WEP";
else if (encryptTypeA == "dynamicWep")
encryptTypeA = "Dynamic WEP";
else if (encryptTypeA == "staticTkip")
encryptTypeA = "PSK TKIP";
else if (encryptTypeA == "dynamicTkip")
encryptTypeA = "WPA TKIP";
else if (encryptTypeA == "wpa2-aes-psk")
encryptTypeA = "PSK AES-CCM";
else if (encryptTypeA == "wpa2-aes")
encryptTypeA = "WPA2 AES-CCM";
else if (encryptTypeA == "staticWep,dynamicWep")
encryptTypeA = "Static WEP, Dynamic WEP";
else if (encryptTypeA == "staticTkip,wpa2-aes-psk")
encryptTypeA = "PSK TKIP, PSK AES-CCM";
else if (encryptTypeA == "dynamicTkip,wpa2-aes")
encryptTypeA = "WPA TKIP, WPA2 AES-CCM";
else if (encryptTypeA == "opensystem,xSec")
encryptTypeA = "xSec";
var vlanTempo = "Default";
if ((vlanIdA == 0) || (vlanIdA == "N/A"))
tableHTMLA = "<tr><td>" + JsspCore.sgmlEntityEncode3(essIdA) + "</td><td>" +
phyTypeA + "</td><td>" + vlanTempo + "</td><td>" +
encryptTypeA + "</td><td>" + dtimPeriodA + "</td><td>" + fwdModeA + "</td>";
else
tableHTMLA = "<tr><td>" + JsspCore.sgmlEntityEncode3(essIdA) + "</td><td>" +
phyTypeA + "</td><td>" + vlanIdA + "</td><td>" +
encryptTypeA + "</td><td>" + dtimPeriodA + "</td><td>" + fwdModeA + "</td>";
tableHTMLA +=
"<td><input type=\"button\" name=\"apModify\" value=\"Edit\" class=\"button\" onclick=\"location='" + this.URL + "NetworkEditSSID&loc=" + myLocation + "&essid=" + escape(essIdA) + "&phytype=" + phyTypeA + "&flag=true'\"></td></tr>";
}
if (phyTypeBG == "802.11b/g")
{
essIdG = AccessPoint.getValuePairABG(tableNode1, "ESSID",
"g");
essIdGlobalBG = essIdG;
authG = AccessPoint.getValuePairABG(tableNode1,
"Authentication", "g");
vlanIdG = AccessPoint.getValuePairABG(tableNode1, "VLAN ID",
"g");
encryptTypeG = AccessPoint.getValuePairABG(tableNode1,
"Encryption", "g");
denyBcastG = AccessPoint.getValuePairABG(tableNode1,
"Deny_Broadcast Probes", "g");
preAuthG = AccessPoint.getValuePairABG(tableNode1,
"WPA2 Pre-Auth", "g");
dtimPeriodG = AccessPoint.getValuePairABG(tableNode1,
"DTIM Interval (beacon periods)", "g");
fwdModeG = AccessPoint.getValuePairABG(tableNode1,
"Forwarding Mode", "g");
fwdModeG = fwdModeG.substr(0,1).toUpperCase()+fwdModeG.substr(1);
hidessidG = AccessPoint.getValuePairABG(tableNode1,
"Hidden SSID", "g");
wpakeyG = AccessPoint.getValuePairABG(tableNode1,
"WPA Hexkey", "g");
wpaphraseG = AccessPoint.getValuePairABG(tableNode1,
"WPA Passphrase", "g");
if (encryptTypeG == "opensystem")
encryptTypeG = "No Encryption";
else if (encryptTypeG == "staticWep")
encryptTypeG = "Static WEP";
else if (encryptTypeG == "dynamicWep")
encryptTypeG = "Dynamic WEP";
else if (encryptTypeG == "staticTkip")
encryptTypeG = "PSK TKIP";
else if (encryptTypeG == "dynamicTkip")
encryptTypeG = "WPA TKIP";
else if (encryptTypeG == "wpa2-aes-psk")
encryptTypeG = "PSK AES-CCM";
else if (encryptTypeG == "wpa2-aes")
encryptTypeG = "WPA2 AES-CCM";
else if (encryptTypeG == "staticWep,dynamicWep")
encryptTypeG = "Static WEP, Dynamic WEP";
else if (encryptTypeG == "staticTkip,wpa2-aes-psk")
encryptTypeG = "PSK TKIP, PSK AES-CCM";
else if (encryptTypeG == "dynamicTkip,wpa2-aes")
encryptTypeG = "WPA TKIP, WPA2 AES-CCM";
else if (encryptTypeG == "opensystem,xSec")
encryptTypeG = "xSec";
var vlanTempo = "Default";
if ((vlanIdG == 0) || (vlanIdG == "N/A"))
tableHTMLG = "<tr><td>" + essIdG + "</td><td>" +
phyTypeBG + "</td><td>" + vlanTempo + "</td><td>" +
encryptTypeG + "</td><td>" + dtimPeriodG + "</td><td>" + fwdModeG + "</td>";
else
tableHTMLG = "<tr><td>" + essIdG + "</td><td>" +
phyTypeBG + "</td><td>" + vlanIdG + "</td><td>" +
encryptTypeG + "</td><td>" + dtimPeriodG + "</td><td>" + fwdModeG + "</td>";
tableHTMLG +=
"<td><input type=\"button\" name=\"apModify\" value=\"Edit\" class=\"button\" onclick=\"location='" + this.URL + "NetworkEditSSID&loc=" + myLocation + "&essid=" + escape(essIdG) + "&phytype=" + phyTypeBG + "&flag=true'\"></td></tr>";
}
var keycmp=true;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap keys location " + myLocation);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing ap keys locations : " +
WebUtil.isError(dataNode1));
return ;
}
tableNode1 = dataNode.childNodes[0];
phyadata=tableNode1.childNodes[1].childNodes;
phybdata=tableNode1.childNodes[2].childNodes;
for (var i=2; i<phyadata.length; i++)
{
if (phyadata[i].firstChild.nodeValue!=phybdata[i].firstChild.nodeValue)
{
keycmp=false;
break;
}
}
if (essIdA == essIdG)
if (vlanIdA == vlanIdG)
if (encryptTypeA == encryptTypeG)
if (denyBcastA == denyBcastG &&
preAuthA == preAuthG &&
dtimPeriodA == dtimPeriodG &&
fwdModeA == fwdModeG &&
hidessidA == hidessidG &&
wpakeyA == wpakeyG &&
wpaphraseA == wpaphraseG &&
keycmp )
phyType = "Global";
if (phyType == "Global")
{
var globalPhyType = "802.11a/b/g";
var vlanTempo = "Default";
if ((vlanIdG == 0) || (vlanIdG == "N/A"))
tableHTML += "<tr><td>" + essIdG + "</td><td>" +
globalPhyType + "</td><td>" + vlanTempo +
"</td><td>" + encryptTypeG + "</td><td>" +
dtimPeriodG + "</td><td>" + fwdModeG + "</td>";
else
tableHTML += "<tr><td>" + essIdG + "</td><td>" +
globalPhyType + "</td><td>" + vlanIdG + "</td><td>"
+ encryptTypeG + "</td><td>" + dtimPeriodG +
"</td><td>" + fwdModeG + "</td>";
tableHTML +=
"<td><input type=\"button\" name=\"apModify\" value=\"Edit\" class=\"button\" onclick=\"location='" + this.URL + "NetworkEditSSID&loc=" + myLocation + "&essid=" + escape(essIdG) + "&phytype=" + phyType + "&flag=true'\"></td></tr>";
}
else
{
tableHTML += tableHTMLA;
tableHTML += tableHTMLG;
}
var myDoc2 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show virt-ap location " + myLocation);
dataNode2 = null;
if (myDoc2 != null)
dataNode2 = WebUtil.getResult(myDoc2);
else
alert("null");
if (WebUtil.isError(dataNode2))
{
alert("Error accessing virtual-AP Locations : " +
WebUtil.isError(dataNode2));
return ;
}
tableNode2 = dataNode2.childNodes[0];
var phyTypeArray1 = new Array();
var essIdArray1 = new Array();
var encryptTypeArray1 = new Array();
var originalEncryptTypeArray1 = new Array();
var vlanIdArray1 = new Array();
var denyBcastArray1 = new Array();
var preAuthArray1 = new Array();
var dtimPeriodArray1 = new Array();
var fwdModeArray1 = new Array();
var hideSSIDArray1 = new Array();
var wepkey1Array1 = new Array();
var wepkey2Array1 = new Array();
var wepkey3Array1 = new Array();
var wepkey4Array1 = new Array();
var weptxkeyArray1 = new Array();
var wpakeyArray1 = new Array();
var wpaphraseArray1 = new Array();
var localglobal = new Array();
var m = 0;
var array1Count = 1;
for (m = 1; m < tableNode2.childNodes.length; m++)
{
rowClass = (m % 2 == 1 ? 'darkrow' : 'lightrow');
phyType =
tableNode2.childNodes[m].childNodes[2].firstChild.nodeValue;
if (phyType == "802.11b")
continue;
phyTypeArray1[array1Count] = phyType;
essIdA =
tableNode2.childNodes[m].childNodes[3].firstChild.nodeValue;
if (essIdGlobalA != "NULL")
if (essIdA == essIdGlobalA)
continue;
if (essIdGlobalBG != "NULL")
if (essIdA == essIdGlobalBG)
continue;
essIdArray1[array1Count] = essIdA;
vlanIdA =
tableNode2.childNodes[m].childNodes[4].firstChild.nodeValue;
vlanIdArray1[array1Count] = vlanIdA;
encryptTypeA =
tableNode2.childNodes[m].childNodes[5].firstChild.nodeValue;
originalEncryptTypeArray1[array1Count] = encryptTypeA;
if (encryptTypeA == "opensystem")
encryptTypeA = "No Encryption";
else if (encryptTypeA == "staticWep")
encryptTypeA = "Static WEP";
else if (encryptTypeA == "dynamicWep")
encryptTypeA = "Dynamic WEP";
else if (encryptTypeA == "staticTkip")
encryptTypeA = "PSK TKIP";
else if (encryptTypeA == "dynamicTkip")
encryptTypeA = "WPA TKIP";
else if (encryptTypeA == "wpa2-aes-psk")
encryptTypeA = "PSK AES-CCM";
else if (encryptTypeA == "wpa2-aes")
encryptTypeA = "WPA2 AES-CCM";
else if (encryptTypeA == "staticTkip,wpa2-aes-psk")
encryptTypeA = "PSK TKIP, PSK AES-CCM";
else if (encryptTypeA == "dynamicTkip,wpa2-aes")
encryptTypeA = "WPA TKIP, WPA2 AES-CCM";
else if (encryptTypeA == "opensystem,xSec")
encryptTypeA = "xSec";
encryptTypeArray1[array1Count] = encryptTypeA;
denyBcastA =
tableNode2.childNodes[m].childNodes[7].firstChild.nodeValue;
preAuthA =
tableNode2.childNodes[m].childNodes[6].firstChild.nodeValue;
denyBcastArray1[array1Count] = denyBcastA;
preAuthArray1[array1Count] = preAuthA;
dtimPeriodA =
tableNode2.childNodes[m].childNodes[8].firstChild.nodeValue;
dtimPeriodArray1[array1Count] = dtimPeriodA;
hideSSIDA =
tableNode2.childNodes[m].childNodes[9].firstChild.nodeValue;
hideSSIDArray1[array1Count] = hideSSIDA;
fwdModeA =
tableNode2.childNodes[m].childNodes[20].firstChild.nodeValue;
fwdModeA = fwdModeA.substr(0,1).toUpperCase()+fwdModeA.substr(1);
wepkey1 =
tableNode2.childNodes[m].childNodes[10].firstChild.nodeValue;
wepkey1Array1[array1Count] = wepkey1;
wepkey2 =
tableNode2.childNodes[m].childNodes[11].firstChild.nodeValue;
wepkey2Array1[array1Count] = wepkey2;
wepkey3 =
tableNode2.childNodes[m].childNodes[12].firstChild.nodeValue;
wepkey3Array1[array1Count] = wepkey3;
wepkey4 =
tableNode2.childNodes[m].childNodes[13].firstChild.nodeValue;
wepkey4Array1[array1Count] = wepkey4;
weptxkey =
tableNode2.childNodes[m].childNodes[14].firstChild.nodeValue;
weptxkeyArray1[array1Count] = weptxkey;
wpakey =
tableNode2.childNodes[m].childNodes[15].firstChild.nodeValue;
wpakeyArray1[array1Count] = wpakey;
wpaphrase =
tableNode2.childNodes[m].childNodes[16].firstChild.nodeValue;
wpaphraseArray1[array1Count] = wpaphrase;
re = /-t/g;
fwdModeA=fwdModeA.replace(re, " T");
fwdModeArray1[array1Count] = fwdModeA;
var bb = JsspCore.trim
(tableNode2.childNodes[m].childNodes[18].firstChild.nodeValue);
if (bb == 'yes')
localglobal[array1Count] = ' ';
else
localglobal[array1Count] = ' disabled ';
array1Count++;
}
for (y = 1; y < array1Count; y++)
{
if (essIdArray1[y] == "NULL")
{
continue;
}
for (z = y + 1; z < array1Count; z++)
{
var variable;
if (essIdArray1[z] == "NULL")
continue;
if (essIdArray1[y] == essIdArray1[z] &&
(vlanIdArray1[y] == vlanIdArray1[z]) &&
(encryptTypeArray1[y] == encryptTypeArray1[z]) &&
(denyBcastArray1[y] == denyBcastArray1[z]) &&
(dtimPeriodArray1[y] == dtimPeriodArray1[z]) &&
(fwdModeArray1[y] == fwdModeArray1[z]) &&
((phyTypeArray1[y] == "802.11a")
&& (phyTypeArray1[z] == "802.11g")) &&
(hideSSIDArray1[y] == hideSSIDArray1[z]) &&
(wepkey1Array1[y] == wepkey1Array1[z]) &&
(wepkey2Array1[y] == wepkey2Array1[z]) &&
(wepkey3Array1[y] == wepkey3Array1[z]) &&
(wepkey4Array1[y] == wepkey4Array1[z]) &&
(weptxkeyArray1[y] == weptxkeyArray1[z]) &&
(wpakeyArray1[y] == wpakeyArray1[z]) &&
(wpaphraseArray1[y] == wpaphraseArray1[z]) &&
(essIdArray1[y] != variable) )
{
var globalPhyType = "802.11a/b/g";
var globalVar = "Global";
var vlanTempo = "Default";
var vlanDelVal = 0;
if (vlanIdArray1[y] != "N/A")
vlanDelVal =
vlanIdArray1[y];
if ((vlanIdArray1[y] == 0) || (vlanIdArray1[y] ==
"N/A"))
tableHTML += "<tr><td>" + JsspCore.sgmlEntityEncode3(essIdArray1[y]) +
"</td><td>" + globalPhyType + "</td><td>" +
vlanTempo + "</td><td>" +
encryptTypeArray1[y] + "</td><td>" +
dtimPeriodArray1[y] + "</td><td>" +
fwdModeArray1[y] + "</td>";
else
tableHTML += "<tr><td>" + JsspCore.sgmlEntityEncode3(essIdArray1[y]) +
"</td><td>" + globalPhyType + "</td><td>" +
vlanIdArray1[y] + "</td><td>" +
encryptTypeArray1[y] + "</td><td>" +
dtimPeriodArray1[y] + "</td><td>" +
fwdModeArray1[y] + "</td>";
var disable= WebUtil.isMaster() + localglobal[y];
var v = essIdArray1[y];
tableHTML +=
"<td><input type=\"button\" name=\"apModify\" value=\"Edit\" class=\"button\" onclick=\"location='" + this.URL + "NetworkEditSSID2&loc=" + myLocation + "&essid=" + escape(essIdArray1[y]) + "&phytype=" + globalVar + "'\">&nbsp;<input type=\"button\" name=\"apDelete\" value=\"Delete\" class=\"button\" onclick=\"AccessPoint.deleteEssId(\'" + myLocation + "',\'" + globalPhyType + "',\'" + escape(v) + "',\'" + originalEncryptTypeArray1[y] + "',\'" + vlanDelVal + "')\" "+disable+"></td></tr>";
essIdArray1[y] = "NULL";
essIdArray1[z] = "NULL";
break;
}
}
if (essIdArray1[y] == "NULL")
{
continue;
}
else if (essIdArray1[y] != variable)
{
var vlanTempo = "Default";
var vlanDelVal = 0;
if (vlanIdArray1[y] != "N/A")
vlanDelVal = vlanIdArray1[y];
if ((vlanIdArray1[y] == 0) || (vlanIdArray1[y] == "N/A")
)
tableHTML += "<tr><td>" + JsspCore.sgmlEntityEncode3(essIdArray1[y]) +
"</td><td>" + phyTypeArray1[y] + "</td><td>" +
vlanTempo + "</td><td>" + encryptTypeArray1[y]
+ "</td><td>" + dtimPeriodArray1[y] + "</td><td>" + fwdModeArray1[y] + "</td>";
else
tableHTML += "<tr><td>" + JsspCore.sgmlEntityEncode3(essIdArray1[y]) +
"</td><td>" + phyTypeArray1[y] + "</td><td>" +
vlanIdArray1[y] + "</td><td>" +
encryptTypeArray1[y] + "</td><td>" +
dtimPeriodArray1[y] + "</td><td>" + fwdModeArray1[y] + "</td>";
var disable= WebUtil.isMaster() + localglobal[y];
var v = essIdArray1[y];
tableHTML +=
"<td><input type=\"button\" name=\"apModify\" value=\"Edit\" class=\"button\" onclick=\"location='" + this.URL + "NetworkEditSSID2&loc=" + myLocation + "&essid=" + escape(essIdArray1[y]) + "&phytype=" + phyTypeArray1[y] + "'\">&nbsp;<input type=\"button\" name=\"apDelete\" value=\"Delete\" class=\"button\" " + disable + " onclick=\"AccessPoint.deleteEssId(\'" + myLocation + "',\'" + phyTypeArray1[y] + "',\'" + escape(v) + "',\'" + originalEncryptTypeArray1[y] + "',\'" + vlanDelVal + "')\"></td></tr>";
}
}
}
tableHTML +=
"<tr align=\"left\"><td colspan=\"5\">&nbsp;<div id='commandStatus'></div></td></tr>";
tableHTML +=
"<br><tr align=\"left\"><td colspan=\"5\">&nbsp;<input type=\"button\" name=\"Add\" value=\"Add\" " + WebUtil.isMaster() + " class=\"button\" onclick=\"location='" + this.URL + "NetworkAddSSID&loc=" + myLocation + "'\" align=\"left\"></td></tr>";
tableHTML += "</table>";
return tableHTML;
}
var Ewep1 = null;
var Ewep2 = null;
var Ewep3 = null;
var Ewep4 = null;
var Eweptxkey = null;
var Ewpakey = null;
var Ewpappkey = null;
this.getLocationKeys = function(location)
{
var myDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap config location " + location);
dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError(dataNode1))
{
alert("Error accessing virtual-AP Locations : " +
WebUtil.isError(dataNode1));
return ;
}
tableNode1 = dataNode1.childNodes[0];
Ewpakey = JsspCore.trim(AccessPoint.getValuePair(tableNode1,
"WPA Hexkey"));
Ewpappkey = JsspCore.trim(AccessPoint.getValuePair(tableNode1,
"WPA Passphrase"));
if (Ewpakey == 'N/A')
Ewpakey = null;
if (Ewpappkey == 'N/A')
Ewpappkey = null;
}
this.modifyGlobalWlanEssIdTwo = function(myLocation, myEssIdInput,
myPhyTypeInput)
{
var tableHTML = "";
var rowClass = "";
var location1 = "";
var phyType = "";
var essId = "";
var encryptType = "";
var vlanId = "";
var denyBcast = "";
var preAuth = "";
var dtimPeriod = 1;
var fwdMode = "";
var role = "";
var selection = "";
var temp = 0;
var phyType1;
var essId1;
var temp2;
var temp1;
var phyTypeHTML = "";
var encryptTypeHTML = "";
var denyBcastHTML = "";
var preAuthHTML = "";
var dtimPeriodHTML = "";
var fwdModeTML = "";
var i;
var j;
var n = 1;
prevLength = 0;
prevLength = prevEss.length;
prevEss[prevLength] = new Object;
editEssId = "TRUE";
hidessid = '';
hidessidchk = '';
Ewep1 = null;
Ewep2 = null;
Ewep3 = null;
Ewep4 = null;
Eweptxkey = null;
Ewpakey = null;
Ewpappkey = null;
Eglobal = true;
if (essIdGlobalA != "NULL")
if (myEssIdInput == essIdGlobalA)
modifyGlobalEssidFlag = true;
if (essIdGlobalBG != "NULL")
if (myEssIdInput == essIdGlobalBG)
modifyGlobalEssidFlag = true;
globalLocation = myLocation;
var myDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show virt-ap location " + myLocation);
dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError(dataNode1))
{
alert("Error accessing virtual-AP Locations : " +
WebUtil.isError(dataNode1));
return ;
}
tableNode1 = dataNode1.childNodes[0];
var m = 0;
for (m = 1; m < tableNode1.childNodes.length; m++)
{
location1 =
tableNode1.childNodes[m].childNodes[1].firstChild.nodeValue;
rowClass = (m % 2 == 1 ? 'darkrow' : 'lightrow');
essId =
tableNode1.childNodes[m].childNodes[3].firstChild.nodeValue;
if (essId != myEssIdInput)
continue;
var w1 = JsspCore.trim
(tableNode1.childNodes[m].childNodes[10].firstChild.nodeValue);
var w2 = JsspCore.trim
(tableNode1.childNodes[m].childNodes[11].firstChild.nodeValue);
var w3 = JsspCore.trim
(tableNode1.childNodes[m].childNodes[12].firstChild.nodeValue);
var w4 = JsspCore.trim
(tableNode1.childNodes[m].childNodes[13].firstChild.nodeValue);
var w5 = JsspCore.trim
(tableNode1.childNodes[m].childNodes[14].firstChild.nodeValue);
var w6 = JsspCore.trim
(tableNode1.childNodes[m].childNodes[15].firstChild.nodeValue);
var w7 = JsspCore.trim
(tableNode1.childNodes[m].childNodes[16].firstChild.nodeValue);
if ((w1 != 'N/A') || (w2 != 'N/A') || (w3 != 'N/A') || (w4 !=
'N/A'))
{
Ewep1 = '';
Ewep2 = '';
Ewep3 = '';
Ewep4 = '';
Eweptxkey =
tableNode1.childNodes[m].childNodes[14].firstChild.nodeValue;
if (w1 != 'N/A')
Ewep1 = w1;
if (w2 != 'N/A')
Ewep2 = w2;
if (w3 != 'N/A')
Ewep3 = w3;
if (w4 != 'N/A')
Ewep4 = w4;
Eglobal = false;
}
if (w6 == 'N/A')
w6 = '';
if (w7 == 'N/A')
w7 = '';
if ((w6 != '') || (w7 != ''))
{
Ewpakey = w6;
Ewpappkey = w7;
Eglobal = false;
}
phyType =
tableNode1.childNodes[m].childNodes[2].firstChild.nodeValue;
if (myPhyTypeInput != "Global")
if (phyType != myPhyTypeInput)
continue;
vlanId =
tableNode1.childNodes[m].childNodes[4].firstChild.nodeValue;
encryptType =
tableNode1.childNodes[m].childNodes[5].firstChild.nodeValue;
denyBcast =
tableNode1.childNodes[m].childNodes[7].firstChild.nodeValue;
preAuth =
tableNode1.childNodes[m].childNodes[6].firstChild.nodeValue;
dtimPeriod =
tableNode1.childNodes[m].childNodes[8].firstChild.nodeValue;
fwdMode =
tableNode1.childNodes[m].childNodes[20].firstChild.nodeValue;
fwdMode = fwdMode.substr(0,1).toUpperCase()+fwdMode.substr(1);
var re = /-t/g;
fwdMode=fwdMode.replace(re, " T");
hidessid = JsspCore.trim
(tableNode1.childNodes[m].childNodes[9].firstChild.nodeValue);
hidessidchk = (hidessid == 'disable') ? '' : ' checked ';
if (essId == myEssIdInput)
{
break;
}
}
if (myPhyTypeInput == "802.11a")
{
phyTypeHTML +=
"<td><SELECT name=\"phy-type\" size=\"1\"><option value=\"a\" selected>802.11 a</option><option value=\"g\">802.11 b/g</option><option value=\"global\">802.11 a/b/g</option></SELECT></td>";
}
else if (myPhyTypeInput == "802.11g")
{
phyTypeHTML +=
"<td><SELECT name=\"phy-type\" size=\"1\"><option value=\"a\">802.11 a</option><option value=\"g\" selected>802.11 b/g</option><option value=\"global\">802.11 a/b/g</option></SELECT></td>";
}
else if (myPhyTypeInput == "Global")
{
phyTypeHTML +=
"<td><SELECT name=\"phy-type\" size=\"1\"><option value=\"a\">802.11 a</option><option value=\"g\">802.11 b/g</option><option value=\"global\" selected>802.11 a/b/g</option></SELECT></td>";
}
var xSec = "&nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"xSec\" onclick=\"AccessPoint.encryptTypexSec()\">xSec";
var xSec_checked = "&nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"xSec\" onclick=\"AccessPoint.encryptTypexSec()\" checked>xSec";
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_XSEC))
{
xSec = "";
xSec_checked = "";
}
encryptTypeHTML +=
"<td align=\"top\" rowspan=\"5\" class=labelcell>Encryption Type </td><td rowspan=\"5\">";
if (encryptType == "opensystem")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\" checked>NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "', \'" + myLocation + "',false,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">TKIP  &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">Mixed TKIP/AES-CCM " + xSec;
}
else if (encryptType == "staticWep,dynamicWep")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "', \'" + myLocation + "',false,'"+myPhyTypeInput+"')\" checked>WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">Mixed TKIP/AES-CCM " + xSec;
}
else if (encryptType == "staticWep")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',false,'"+myPhyTypeInput+"')\" checked>WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">Mixed TKIP/AES-CCM " + xSec;
}
else if (encryptType == "dynamicWep")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',false,'"+myPhyTypeInput+"')\" checked>WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">Mixed TKIP/AES-CCM " + xSec;
}
else if (encryptType == "staticTkip")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',false,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\" checked>TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">Mixed TKIP/AES-CCM " + xSec;
}
else if (encryptType == "dynamicTkip")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',false,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\" checked>TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">Mixed TKIP/AES-CCM " + xSec;
}
else if (encryptType == "wpa2-aes-psk")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',false,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\" checked>AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">Mixed TKIP/AES-CCM " + xSec;
}
else if (encryptType == "wpa2-aes")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',false,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">TKIP &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\" checked>AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">Mixed TKIP/AES-CCM " + xSec;
}
else if (encryptType == "staticTkip,wpa2-aes-psk")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',false,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\" checked>Mixed TKIP/AES-CCM " + xSec;
}
else if (encryptType == "dynamicTkip,wpa2-aes")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',false,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">TKIP &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\" checked>Mixed TKIP/AES-CCM " + xSec;
}
else if ((encryptType == "opensystem,xSec"))
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "', \'" + myLocation + "',false,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',false)\">Mixed TKIP/AES-CCM " + xSec_checked;
}
encryptTypeHTML +=
"<br> <DIV id=\"encryptTypeDisplayArea\"></DIV> </td>";
if ((denyBcast == "enable") || (denyBcast == "Enabled") ||
(denyBcast == "Enable"))
{
denyBcastHTML +=
"<td><INPUT type=\"checkbox\" name=\"denyBroadcast\" class=\"radiocheckbox\" value=\"enable\" checked></td>";
}
else if ((denyBcast == "disable") || (denyBcast == "Disabled") ||
(denyBcast == "Disable"))
{
denyBcastHTML +=
"<td><INPUT type=\"checkbox\" name=\"denyBroadcast\" class=\"radiocheckbox\" value=\"enable\"></td>";
}
if (myLocation != "0.0.0")
{
tableHTML += "<DIV id=titlenbuttons>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Advanced ></em> Edit SSID (" + myLocation + ")</H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"AccessPoint.modifyAPGroupEssId(\'" + myLocation + "')\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<DIV id=tabscontainer>";
}
else if (myLocation == "0.0.0")
{
tableHTML += "<DIV id=titlenbuttons>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Network ></em> Edit SSID </H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"AccessPoint.seventhScreen()\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<DIV id=tabscontainer>";
}
tableHTML += "<TD class=\"main-content\">";
tableHTML += "<DIV class=genericcontainer id=virtualAP-edit>";
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3 align=\"left\">Edit SSID</H3></DIV>";
tableHTML += "";
tableHTML += "";
tableHTML += "";
tableHTML += "<table class=\"datatable\"><tbody>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td class=labelcell>SSID </td><td><input type=\"text\" name=\"essIdNew\" value=\"" + JsspCore.sgmlEntityEncode3(essId) + "\" size=\"20\"  maxlength=\"32\" disabled></td>";
tableHTML +="<td class=labelcell>Forward Mode </td><td>";
tableHTML +="<select name=fwdMode >";
tableHTML +="<option value='' ";
if (fwdMode=="N/A")
tableHTML += "SELECTED";
tableHTML +=">None</option>";
tableHTML +="<option value="+this.fwdModeMaps["Bridge"]+" ";
if (fwdMode.toLowerCase()==this.fwdModeMaps["Bridge"])
tableHTML += "SELECTED";
tableHTML +=">Bridge</option>";
tableHTML +="<option value="+this.fwdModeMaps["Tunnel"]+" ";
if (fwdMode.toLowerCase()==this.fwdModeMaps["Tunnel"])
tableHTML += "SELECTED";
tableHTML +=">Tunnel</option>";
tableHTML +="</select>";
tableHTML +="</td></tr>";
tableHTML +=
"<tr align=\"left\"><td class=labelcell>Radio Type </td>" +
phyTypeHTML + encryptTypeHTML+ "</tr>";
tableHTML +=
"<tr align=\"left\"><td class=labelcell>Hide SSID</td><td><input class='radiocheckbox' type='checkbox' name='hidessid'" + hidessidchk + "></td></tr>";
var tempPhy = "";
if (myPhyTypeInput == "802.11a")
tempPhy = "a";
else if ((myPhyTypeInput == "802.11b/g") || (myPhyTypeInput ==
"802.11g"))
tempPhy = "g";
else if ((myPhyTypeInput == "802.11a/b/g") || (myPhyTypeInput ==
"Global") || (myPhyTypeInput == "GL") || (myPhyTypeInput ==
"global"))
tempPhy = "global";
prevEss[prevLength].essId = essId;
prevEss[prevLength].phyType = tempPhy;
prevEss[prevLength].encryptType = encryptType;
prevEss[prevLength].dtimPeriod = dtimPeriod;
prevEss[prevLength].hidessid = hidessid;
prevEss[prevLength].fwdMode = fwdMode;
if ((denyBcast == "Enable") || (denyBcast == "Enabled") ||
(denyBcast == "enable"))
prevEss[prevLength].denyBcast = "enable";
else if ((denyBcast == "Disable") || (denyBcast == "Disabled") ||
(denyBcast == "disable") || (denyBcast == ""))
prevEss[prevLength].denyBcast = "disable";
if ((preAuth == "Enable") || (preAuth == "Enabled") || (preAuth ==
"enable"))
prevEss[prevLength].preAuth = "enable";
else if ((preAuth == "Disable") || (preAuth == "Disabled") ||
(preAuth == "disable") || (preAuth == "") || (preAuth == "N/A"))
prevEss[prevLength].preAuth = "disable";
if ((vlanId != "N/A") && (vlanId != 0))
{
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell>SSID Default VLAN </td><td colspan=\"3\" align=\"left\"><input type=\"text\" name=\"vlan-id\" value=\"" + vlanId + "\" size=\"4\">&nbsp;<input type=\"button\" name=\"addvlanbtn\" value=\"<--\" class=\"button\" onclick=\"AccessPoint.addVlan()\">&nbsp;<select name='selectvlans' onClick = ''>";
prevEss[prevLength].vlanId = vlanId;
}
else
{
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell>SSID Default VLAN </td><td colspan=\"3\" align=\"left\"><input type=\"text\" name=\"vlan-id\" value=\"0\" size=\"4\">&nbsp;<input type=\"button\" name=\"addvlanbtn\" value=\"<--\" class=\"button\" onclick=\"AccessPoint.addVlan()\">&nbsp;<select name='selectvlans' onClick = ''>";
prevEss[prevLength].vlanId = 0;
}
tableHTML += "<option value=\"0\">None</option>";
var myVlanId = 0;
var myDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show vlan");
var dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError(dataNode1))
{
alert("Error accessing virtual-AP Locations : " +
WebUtil.isError(dataNode1));
return ;
}
var tableNode1 = dataNode1.childNodes[0];
var m = 0;
for (m = 1; m < tableNode1.childNodes.length; m++)
{
myVlanId =
tableNode1.childNodes[m].firstChild.firstChild.nodeValue;
tableHTML += "<option value=\"" + myVlanId + "\">" + myVlanId +
"</option>";
}
tableHTML += "</select></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td class=labelcell>Ignore Broadcast Probe Request</td>" + denyBcastHTML + "</tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td class=labelcell>DTIM Period</td><td><input type=\"text\" name=\"dtimPeriod\" value=\"" + dtimPeriod + "\" size=\"20\"  maxlength=\"32\"></td></tr>";
tableHTML += "</tbody></table>";
tableHTML += "<br><DIV id=\"insideEncryptTypeDisplayArea\"></DIV>";
var tableHTML2="";
string1="AccessPoint.toggleCommands(this,\"0.0.0\")"
if (myLocation == "0.0.0")
{
tableHTML += "<div><div align='right'><input type='button' name='pageApply' "+  WebUtil.isMaster() + " value='Apply' class=button onClick='AccessPoint.virtualAPHandler(\"0.0.0\",\"OK\")'>&nbsp;&nbsp;&nbsp;</div>";
}
else
{
tableHTML += "<div><div align='right'><input type='button' name='pageApply' "+  WebUtil.isMaster() + " value='Apply' class=button onClick='AccessPoint.appendVirtualAP(\""+myLocation+"\",\"OK\")'>&nbsp;&nbsp;&nbsp;</div>";
}
tableHTML += "<div id='commandStatus'>&nbsp;</div>";
tableHTML += "<div id='commands-container' class='genericcontainer'><div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick='AccessPoint.toggleCommands(this, \""+myLocation+"\",\"ESS\")' >View Commands</a></div><div id='commands'></div></div></div>";
tableHTML += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
if ((encryptType == "staticTkip") || (encryptType == "dynamicTkip"))
this.encryptTypeTKIP(encryptType, myLocation, myPhyTypeInput,
false);
else if ((encryptType == "wpa2-aes-psk") || (encryptType ==
"wpa2-aes"))
{
this.encryptTypeWPA2(encryptType, myLocation, myPhyTypeInput,
false);
var vmpa = document.getElementsByName('pre-auth-box')[0];
if ((preAuth == "enable") || (preAuth == "Enabled") || (preAuth
== "Enable"))
{
vmpa.checked = true;
}
else if ((preAuth == "disable") || (preAuth == "Disabled") ||
(preAuth == "Disable") || (preAuth == "N/A"))
{
vmpa.checked = false;
}
}
else if ((encryptType == "staticTkip,wpa2-aes-psk")
|| (encryptType == "dynamicTkip,wpa2-aes"))
{
this.encryptTypeMixed(encryptType, myLocation, myPhyTypeInput,
false);
var vmpa = document.getElementsByName('pre-auth-box')[0];
if ((preAuth == "enable") || (preAuth == "Enabled") || (preAuth
== "Enable"))
{
vmpa.checked = true;
}
else if ((preAuth == "disable") || (preAuth == "Disabled") ||
(preAuth == "Disable") || (preAuth == "N/A"))
{
vmpa.checked = false;
}
}
else if ((encryptType == "staticWep") || (encryptType ==
"dynamicWep") || (encryptType == "staticWep,dynamicWep"))
this.encryptTypeWEP(encryptType, myLocation, false,myPhyTypeInput);
}
this.modifyGlobalWlanEssId = function(myLocation, myEssIdInput,
myPhyTypeInput, isdefaultssid)
{
var tableHTML = "";
var rowClass = "";
var location1 = "";
var phyType = "";
var essId = "";
var encryptType = "";
var vlanId = "";
var denyBcast = "";
var preAuth = "";
var dtimPeriod = 1;
var fwdMode = "";
var role = "";
var selection = "";
var temp = 0;
var phyType1;
var essId1;
var temp2;
var temp1;
var phyTypeHTML = "";
var encryptTypeHTML = "";
var denyBcastHTML = "";
var preAuthHTML = "";
var i;
var j;
var n = 1;
var hidessid = "";
prevLength = 0;
prevLength = prevEss.length;
prevEss[prevLength] = new Object;
globalLocation = myLocation;
editEssId = "TRUE";
Ewep1 = null;
Ewep2 = null;
Ewep3 = null;
Ewep4 = null;
Eweptxkey = null;
Ewpakey = null;
Ewpappkey = null;
Eglobal = true;
if (essIdGlobalA != "NULL")
if (myEssIdInput == essIdGlobalA)
modifyGlobalEssidFlag = true;
if (essIdGlobalBG != "NULL")
if (myEssIdInput == essIdGlobalBG)
modifyGlobalEssidFlag = true;
essId1 = myEssIdInput;
var myDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap config location " + myLocation);
dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError(dataNode1))
{
alert("Error accessing virtual-AP Locations : " +
WebUtil.isError(dataNode1));
return ;
}
tableNode1 = dataNode1.childNodes[0];
location1 = AccessPoint.getValuePair(tableNode1,
"Location (Bldg.Flr.Loc)");
essId = AccessPoint.getValuePairABG(tableNode1, "ESSID", "a");
if (essId != myEssIdInput)
essId = AccessPoint.getValuePairABG(tableNode1, "ESSID", "g");
phyTypeA =
tableNode1.childNodes[0].childNodes[2].firstChild.nodeValue;
phyTypeBG =
tableNode1.childNodes[0].childNodes[1].firstChild.nodeValue;
if (myPhyTypeInput != "Global")
{
if (phyTypeA == myPhyTypeInput)
{
phyType = phyTypeA;
vlanId = AccessPoint.getValuePairABG(tableNode1, "VLAN ID",
"a");
encryptType = AccessPoint.getValuePairABG(tableNode1,
"Encryption", "a");
denyBcast = AccessPoint.getValuePairABG(tableNode1,
"Deny_Broadcast Probes", "a");
preAuth = AccessPoint.getValuePairABG(tableNode1,
"WPA2 Pre-Auth", "a");
dtimPeriod = AccessPoint.getValuePairABG(tableNode1,
"DTIM Interval (beacon periods)", "a");
hidessid = AccessPoint.getValuePairABG(tableNode1,
"Hidden SSID", "a");
fwdMode = AccessPoint.getValuePairABG(tableNode1,
"Forwarding Mode", "a");
var arm_assign = AccessPoint.getValuePairABG(tableNode1, "ARM Assignment", "a");
var arm_clientaware = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM Client Aware", "a"))? "checked": "";
var arm_rapaware = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM Rogue AP Aware", "a"))? "checked": "";
var arm_voipaware = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM VoIP Aware Scan", "a"))? "checked": "";
var arm_scanning = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM Scanning", "a"))? "checked": "";
var arm_multiband = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM Multi Band Scan", "a"))? "checked": "";
var arm_scantime = AccessPoint.getValuePairABG(tableNode1, "ARM Scan Time (msecs)", "a");
var arm_scanint = AccessPoint.getValuePairABG(tableNode1, "ARM Scan Interval (secs)", "a");
if("Disabled" == arm_assign)
arm_assign= "disable";
else if("Single-Band"== arm_assign)
arm_assign= "single-band";
else if("Multi-Band"== arm_assign)
arm_assign= "multi-band";
else if("Maintain"== arm_assign)
arm_assign= "maintain";
}
else if (phyTypeBG == myPhyTypeInput)
{
phyType = phyTypeBG;
vlanId = AccessPoint.getValuePairABG(tableNode1, "VLAN ID",
"g");
encryptType = AccessPoint.getValuePairABG(tableNode1,
"Encryption", "g");
denyBcast = AccessPoint.getValuePairABG(tableNode1,
"Deny_Broadcast Probes", "g");
preAuth = AccessPoint.getValuePairABG(tableNode1,
"WPA2 Pre-Auth", "g");
dtimPeriod = AccessPoint.getValuePairABG(tableNode1,
"DTIM Interval (beacon periods)", "g");
hidessid = AccessPoint.getValuePairABG(tableNode1,
"Hidden SSID", "g");
fwdMode = AccessPoint.getValuePairABG(tableNode1,
"Forwarding Mode", "g");
var arm_assign = AccessPoint.getValuePairABG(tableNode1, "ARM Assignment", "g");
var arm_clientaware = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM Client Aware", "g"))? "checked": "";
var arm_rapaware = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM Rogue AP Aware", "g"))? "checked": "";
var arm_voipaware = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM VoIP Aware Scan", "g"))? "checked": "";
var arm_scanning = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM Scanning", "g"))? "checked": "";
var arm_multiband = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM Multi Band Scan", "g"))? "checked": "";
var arm_scantime = AccessPoint.getValuePairABG(tableNode1, "ARM Scan Time (msecs)", "g");
var arm_scanint = AccessPoint.getValuePairABG(tableNode1, "ARM Scan Interval (secs)", "g");
if("Disabled" == arm_assign)
arm_assign= "disable";
else if("Single-Band"== arm_assign)
arm_assign= "single-band";
else if("Multi-Band"== arm_assign)
arm_assign= "multi-band";
else if("Maintain"== arm_assign)
arm_assign= "maintain";
}
}
else
{
phyType = phyTypeA;
vlanId = AccessPoint.getValuePairABG(tableNode1, "VLAN ID", "a")
;
encryptType = AccessPoint.getValuePairABG(tableNode1,
"Encryption", "a");
denyBcast = AccessPoint.getValuePairABG(tableNode1,
"Deny_Broadcast Probes", "a");
preAuth = AccessPoint.getValuePairABG(tableNode1,
"WPA2 Pre-Auth", "a");
dtimPeriod = AccessPoint.getValuePairABG(tableNode1,
"DTIM Interval (beacon periods)", "a");
hidessid = AccessPoint.getValuePairABG(tableNode1,
"Hidden SSID", "a");
fwdMode = AccessPoint.getValuePairABG(tableNode1,
"Forwarding Mode", "a");
var arm_assign = AccessPoint.getValuePairABG(tableNode1, "ARM Assignment", "a");
var arm_clientaware = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM Client Aware", "a"))? "checked": "";
var arm_rapaware = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM Rogue AP Aware", "a"))? "checked": "";
var arm_voipaware = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM VoIP Aware Scan", "a"))? "checked": "";
var arm_scanning = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM Scanning", "a"))? "checked": "";
var arm_multiband = ("Enabled" == AccessPoint.getValuePairABG(tableNode1, "ARM Multi Band Scan", "a"))? "checked": "";
var arm_scantime = AccessPoint.getValuePairABG(tableNode1, "ARM Scan Time (msecs)", "a");
var arm_scanint = AccessPoint.getValuePairABG(tableNode1, "ARM Scan Interval (secs)", "a");
if("Disabled" == arm_assign)
arm_assign= "disable";
else if("Single-Band"== arm_assign)
arm_assign= "single-band";
else if("Multi-Band"== arm_assign)
arm_assign= "multi-band";
else if("Maintain"== arm_assign)
arm_assign= "maintain";
}
if (myPhyTypeInput == "802.11a")
{
phyTypeHTML +=
"<td><SELECT name=\"phy-type\" size=\"1\"><option value=\"a\" selected>802.11 a</option><option value=\"g\">802.11 b/g</option><option value=\"global\">802.11 a/b/g</option></SELECT></td>";
}
else if (myPhyTypeInput == "802.11b/g")
{
phyTypeHTML +=
"<td><SELECT name=\"phy-type\" size=\"1\"><option value=\"a\">802.11 a</option><option value=\"g\" selected>802.11 b/g</option><option value=\"global\">802.11 a/b/g</option></SELECT></td>";
}
else if (myPhyTypeInput == "Global")
{
phyTypeHTML +=
"<td><SELECT name=\"phy-type\" size=\"1\"><option value=\"a\">802.11 a</option><option value=\"g\">802.11 b/g</option><option value=\"global\" selected>802.11 a/b/g</option></SELECT></td>";
}
var xSec = "&nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"xSec\" onclick=\"AccessPoint.encryptTypexSec()\">xSec";
var xSec_checked = "&nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"xSec\" onclick=\"AccessPoint.encryptTypexSec()\" checked>xSec";
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_XSEC))
{
xSec = "";
xSec_checked = "";
}
encryptTypeHTML +=
"<td align=\"top\" rowspan=\"5\" class=labelcell>Encryption Type </td><td rowspan=\"5\">";
if ((encryptType == "opensystem") || (encryptType == ""))
{
encryptType = "opensystem";
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\" checked>NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "', \'" + myLocation + "',true,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">Mixed TKIP/AES-CCM " + xSec;
}
else if (encryptType == "staticWep,dynamicWep")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "', \'" + myLocation + "',true,'"+myPhyTypeInput+"')\" checked>WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">Mixed TKIP/AES-CCM " +xSec;
}
else if (encryptType == "staticWep")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',true,'"+myPhyTypeInput+"')\" checked>WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">Mixed TKIP/AES-CCM " +xSec;
}
else if (encryptType == "dynamicWep")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',true,'"+myPhyTypeInput+"')\" checked>WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">Mixed TKIP/AES-CCM " +xSec;
}
else if (encryptType == "staticTkip")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',true,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\" checked>TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">Mixed TKIP/AES-CCM " +xSec;
}
else if (encryptType == "dynamicTkip")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',true,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\" checked>TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">Mixed TKIP/AES-CCM " +xSec;
}
else if (encryptType == "wpa2-aes-psk")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',true,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\" checked>AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">Mixed TKIP/AES-CCM " +xSec;
}
else if (encryptType == "wpa2-aes")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',true,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\" checked>AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">Mixed TKIP/AES-CCM " +xSec;
}
else if (encryptType == "staticTkip,wpa2-aes-psk")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',true,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\" checked>Mixed TKIP/AES-CCM " +xSec;
}
else if (encryptType == "dynamicTkip,wpa2-aes")
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "',\'" + myLocation + "',true,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\" checked>Mixed TKIP/AES-CCM " +xSec;
}
else if ((encryptType == "opensystem,xSec"))
{
encryptTypeHTML +=
"<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick=\"AccessPoint.encryptTypeNULL()\">NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "', \'" + myLocation + "',true,'"+myPhyTypeInput+"')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "', \'" + myPhyTypeInput + "',true)\">Mixed TKIP/AES-CCM " +xSec_checked;
}
encryptTypeHTML +=
"<br> <DIV id=\"encryptTypeDisplayArea\"></DIV> </td>";
if ((denyBcast == "enable") || (denyBcast == "Enabled") ||
(denyBcast == "Enable"))
{
denyBcastHTML +=
"<td><INPUT type=\"checkbox\" name=\"denyBroadcast\" class=\"radiocheckbox\" value=\"enable\" checked></td>";
}
else if ((denyBcast == "disable") || (denyBcast == "Disabled") ||
(denyBcast == "Disable"))
{
denyBcastHTML +=
"<td><INPUT type=\"checkbox\" name=\"denyBroadcast\" class=\"radiocheckbox\" value=\"enable\"></td>";
}
if (myLocation != "0.0.0")
{
tableHTML += "<DIV id=titlenbuttons>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Advanced ></em> Edit SSID (" + myLocation + ")</H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"AccessPoint.modifyAPGroupEssId(\'" + myLocation + "')\" type=button value=\"&laquo; Back\"></DIV></DIV>";
}
else if (myLocation == "0.0.0")
{
tableHTML += "<DIV id=titlenbuttons>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Network ></em> Edit SSID </H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"AccessPoint.seventhScreen()\" type=button value=\"&laquo; Back\"></DIV></DIV>";
}
tableHTML += "<DIV class=genericcontainer id=virtualAP-edit>";
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3 align=\"left\">Edit SSID</H3></DIV>";
tableHTML += "";
tableHTML += "";
tableHTML += "";
tableHTML += "<table class=\"datatable\"><tbody>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td class=labelcell>SSID </td><td><input type=\"text\" name=\"essIdNew\" value=\"" + JsspCore.sgmlEntityEncode3(essId) + "\" size=\"20\" maxlength=\"32\"></td>";
tableHTML +="<td class=labelcell>Forward Mode </td><td>";
tableHTML +="<input type=radio class=\"radiocheckbox\" name=fwdMode ";
if (fwdMode == "Bridge")
tableHTML += "CHECKED";
tableHTML +=">Bridge &nbsp;";
tableHTML +="<input type=radio class=\"radiocheckbox\" name=fwdMode ";
if (fwdMode == "Tunnel")
tableHTML += "CHECKED";
tableHTML +=">Tunnel &nbsp;";
tableHTML +="</td></tr>";
prevEss[prevLength].fwdMode = this.fwdModeMaps[fwdMode];
prevEss[prevLength].hidessid = (hidessid.match("Disable")) ?
"disable" : "enable";
hidessid = (hidessid.match("Disable")) ? "" : "checked";
tableHTML +=
"<tr align=\"left\"><td class=labelcell>Radio Type </td>" +
phyTypeHTML + encryptTypeHTML + "</tr>";
tableHTML +=
"<tr align=\"left\"><td class=labelcell>Hide SSID</td><td><input class='radiocheckbox' type='checkbox' value='enable' name='hidessid'" + hidessid + "></td></tr>";
var tempPhy = "";
if (myPhyTypeInput == "802.11a")
tempPhy = "a";
else if ((myPhyTypeInput == "802.11b/g") || (myPhyTypeInput ==
"802.11g"))
tempPhy = "g";
else if ((myPhyTypeInput == "802.11a/b/g") || (myPhyTypeInput ==
"Global") || (myPhyTypeInput == "GL") || (myPhyTypeInput ==
"global"))
tempPhy = "global";
prevEss[prevLength].essId = essId;
prevEss[prevLength].phyType = tempPhy;
prevEss[prevLength].encryptType = encryptType;
prevEss[prevLength].dtimPeriod = dtimPeriod;
if ((denyBcast == "Enable") || (denyBcast == "Enabled") ||
(denyBcast == "enable"))
prevEss[prevLength].denyBcast = "enable";
else if ((denyBcast == "Disable") || (denyBcast == "Disabled") ||
(denyBcast == "disable") || (denyBcast == ""))
prevEss[prevLength].denyBcast = "disable";
if (encryptType == "wpa2-aes-psk" || encryptType == "wpa2-aes"
|| encryptType == "staticTkip,wpa2-aes-psk"
|| encryptType == "dynamicTkip,wpa2-aes")
{
if ((preAuth == "Enable") || (preAuth == "Enabled") || (preAuth
== "enable"))
prevEss[prevLength].preAuth = "enable";
else if ((preAuth == "Disable") || (preAuth == "Disabled") ||
(preAuth == "disable") || (preAuth == ""))
prevEss[prevLength].preAuth = "disable";
}
if ((vlanId != "N/A") && (vlanId != 0))
{
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell>SSID Default VLAN </td><td colspan=\"3\" align=\"left\"><input type=\"text\" name=\"vlan-id\" value=\"" + vlanId + "\" size=\"4\">&nbsp;<input type=\"button\" name=\"addvlanbtn\" value=\"<--\" class=\"button\" onclick=\"AccessPoint.addVlan()\">&nbsp;<select name='selectvlans' onClick = ''>";
prevEss[prevLength].vlanId = vlanId;
}
else
{
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell>SSID Default VLAN </td><td colspan=\"3\" align=\"left\"><input type=\"text\" name=\"vlan-id\" value=\"0\" size=\"4\">&nbsp;<input type=\"button\" name=\"addvlanbtn\" value=\"<--\" class=\"button\" onclick=\"AccessPoint.addVlan()\">&nbsp;<select name='selectvlans' onClick = ''>";
prevEss[prevLength].vlanId = 0;
}
tableHTML += "<option value=\"0\">None</option>";
var myVlanId = 0;
var myDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show vlan");
var dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError(dataNode1))
{
alert("Error accessing virtual-AP Locations : " +
WebUtil.isError(dataNode1));
return ;
}
var tableNode1 = dataNode1.childNodes[0];
var m = 0;
for (m = 1; m < tableNode1.childNodes.length; m++)
{
myVlanId =
tableNode1.childNodes[m].firstChild.firstChild.nodeValue;
tableHTML += "<option value=\"" + myVlanId + "\">" + myVlanId +
"</option>";
}
tableHTML += "</select></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td class=labelcell>Ignore Broadcast Probe Request</td>" + denyBcastHTML + "</tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td class=labelcell>DTIM Period</td><td><input type=\"text\" name=\"dtimPeriod\" value=\"" + dtimPeriod + "\" size=\"20\"  maxlength=\"32\"></td></tr>";
if(isdefaultssid) {
prevEss[prevLength].armassign = arm_assign;
prevEss[prevLength].armclaware = arm_clientaware;
prevEss[prevLength].armrapaware = arm_rapaware;
prevEss[prevLength].armvoipaware = arm_voipaware;
prevEss[prevLength].armscanning = arm_scanning;
prevEss[prevLength].armmultiband = arm_multiband;
prevEss[prevLength].armscantime = arm_scantime;
prevEss[prevLength].armscanint = arm_scanint;
}
tableHTML += "</tbody></table>";
tableHTML += "<br><DIV id=\"insideEncryptTypeDisplayArea\"></DIV>";
tableHTML += "<div id=\"togglecommands\">";
tableHTML += "<br><div id=\"commands-container\">";
if (myLocation == "0.0.0")
{
tableHTML +=
"<DIV align=right><input type=\"button\" name=\"\" value=\"Apply\" class=\"button\" " + WebUtil.isMaster() + " align=\"right\" onclick=\"AccessPoint.virtualAPHandler('0.0.0','OK')\">&nbsp;</DIV>";
}
else
{
tableHTML +=
"<DIV align=right><input type=\"button\" name=\"\" value=\"Apply\" class=\"button\" " + WebUtil.isMaster() + " align=\"right\" onclick=\"AccessPoint.appendVirtualAP(\'" + myLocation + "', 'OK')\">&nbsp;</DIV>";
}
tableHTML += "<div id='commandStatus'>&nbsp;</div>";
tableHTML +=
"<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"AccessPoint.toggleCommands(this, \'" + myLocation + "', 'ESS');\">View Commands</a></div>";
tableHTML += "<div id=\"commands\"></div>";
tableHTML += "</div>";
tableHTML += "</div>";
tableHTML +=
"<DIV id='dot1xstatus' class='genericcontainer'></DIV>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
if ((encryptType == "staticTkip") || (encryptType == "dynamicTkip"))
this.encryptTypeTKIP(encryptType, myLocation, myPhyTypeInput,
true);
else if ((encryptType == "wpa2-aes-psk") || (encryptType ==
"wpa2-aes"))
{
this.encryptTypeWPA2(encryptType, myLocation, myPhyTypeInput,
true);
var vmpa = document.getElementsByName('pre-auth-box')[0];
if ((preAuth == "enable") || (preAuth == "Enabled") || (preAuth
== "Enable"))
{
vmpa.checked = true;
}
else if ((preAuth == "disable") || (preAuth == "Disabled") ||
(preAuth == "Disable"))
{
vmpa.checked = false;
}
}
else if ((encryptType == "staticTkip,wpa2-aes-psk")
|| (encryptType == "dynamicTkip,wpa2-aes"))
{
this.encryptTypeMixed(encryptType, myLocation, myPhyTypeInput,
true);
var vmpa = document.getElementsByName('pre-auth-box')[0];
if ((preAuth == "enable") || (preAuth == "Enabled") || (preAuth
== "Enable"))
{
vmpa.checked = true;
}
else if ((preAuth == "disable") || (preAuth == "Disabled") ||
(preAuth == "Disable"))
{
vmpa.checked = false;
}
}
else if ((encryptType == "staticWep") || (encryptType ==
"dynamicWep") || (encryptType == "staticWep,dynamicWep"))
this.encryptTypeWEP(encryptType, myLocation, true,myPhyTypeInput);
}
this.modifyAPGroup11A = function(myLocation)
{
var tableHTML = "";
var vm;
var locationInput = myLocation;
var phyTypeInput;
var tempIn;
var phyType = "";
var bss = "";
var essId = "";
var amMode = "";
var aChannel = "";
var bgChannel = "";
var encType = "";
var preamble = "";
var rtsThreshold = "";
var txPower = "";
var retries = "";
var dtimPeriod = "";
var maxClients = "";
var beaconPeriod = "";
var enableAp = "";
var powerMgmt = "";
var ageOut = "";
var vlanId = "";
var hideSsid = "";
var denyBcast = "";
var preAuth = "";
var aRates = "";
var sRates = "";
var bgRates = "";
var wep1 = "";
var wep2 = "";
var wep3 = "";
var wep4 = "";
var wepTx = 1;
var country = "";
var tkipkey = "";
var tkippp = "";
var aeskey = "";
var aespp = "";
var pp = "";
var temp = 0;
prevLength = 0;
prevLength = prev11a.length;
prev11a[prevLength] = new Object;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap config location " + locationInput + " phy-type a");
dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode));
return ;
}
var n = 1;
tableNode = dataNode.childNodes[0];
locale = AccessPoint.getValuePair(tableNode,
"Location (Bldg.Flr.Loc)");
bss = AccessPoint.getValuePair(tableNode, "BSSID");
aChannel = AccessPoint.getValuePair(tableNode, "Channel");
essId = AccessPoint.getValuePair(tableNode, "ESSID");
encType = AccessPoint.getValuePair(tableNode, "Encryption");
amMode = AccessPoint.getValuePair(tableNode, "Device Type");
preamble = AccessPoint.getValuePair(tableNode, "Short Preamble");
rtsThreshold = AccessPoint.getValuePair(tableNode,
"RTS Threshold (Bytes)");
txPower = AccessPoint.getValuePair(tableNode,
"Transmit Power (Level)");
retries = AccessPoint.getValuePair(tableNode, "Retry Limit");
dtimPeriod = AccessPoint.getValuePair(tableNode,
"DTIM Interval (beacon periods)");
maxClients = AccessPoint.getValuePair(tableNode, "Max Associations")
fwdMode = AccessPoint.getValuePair(tableNode,
"Forwarding Mode");
fwdMode=this.fwdModeMaps[fwdMode];
;
beaconPeriod = AccessPoint.getValuePair(tableNode,
"Beacon Period (millisecs)");
enableAp = AccessPoint.getValuePair(tableNode, "AP Radio");
powerMgmt = AccessPoint.getValuePair(tableNode, "Power Management");
ageOut = AccessPoint.getValuePair(tableNode,
"Station Ageout Time (secs)");
vlanId = AccessPoint.getValuePair(tableNode, "VLAN ID");
hideSsid = AccessPoint.getValuePair(tableNode, "Hidden SSID");
denyBcast = AccessPoint.getValuePair(tableNode,
"Deny_Broadcast Probes");
preAuth = AccessPoint.getValuePair(tableNode, "WPA2 Pre-Auth");
aRates = AccessPoint.getValuePair(tableNode, "Basic Rates");
sRates = AccessPoint.getValuePair(tableNode, "Transmit Rates");
country = AccessPoint.getValuePair(tableNode, "Country Code");
tkipkey = AccessPoint.getValuePair(tableNode, "WPA Hexkey");
tkippp = AccessPoint.getValuePair(tableNode, "WPA Passphrase");
aeskey = AccessPoint.getValuePair(tableNode, "WPA Hexkey");
aespp = AccessPoint.getValuePair(tableNode, "WPA Passphrase");
arm_assign = AccessPoint.getValuePair(tableNode, "ARM Assignment");
arm_clientaware = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Client Aware"))? "checked": "";
arm_rapaware = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Rogue AP Aware"))? "checked": "";
arm_voipaware = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM VoIP Aware Scan"))? "checked": "";
arm_scanning = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Scanning"))? "checked": "";
arm_multiband = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Multi Band Scan"))? "checked": "";
arm_scantime = AccessPoint.getValuePair(tableNode, "ARM Scan Time (msecs)");
arm_scanint = AccessPoint.getValuePair(tableNode, "ARM Scan Interval (secs)");
if("Disabled" == arm_assign)
arm_assign= "disable";
else if("Single-Band"== arm_assign)
arm_assign= "single-band";
else if("Multi-Band"== arm_assign)
arm_assign= "multi-band";
else if("Maintain"== arm_assign)
arm_assign= "maintain";
prev11a[prevLength].bss = bss;
prev11a[prevLength].essId = essId;
prev11a[prevLength].encType = encType;
prev11a[prevLength].amMode = amMode;
prev11a[prevLength].preamble = preamble;
prev11a[prevLength].rtsThreshold = rtsThreshold;
prev11a[prevLength].txPower = txPower;
prev11a[prevLength].retries = retries;
prev11a[prevLength].dtimPeriod = dtimPeriod;
prev11a[prevLength].fwdMode = fwdMode;
prev11a[prevLength].maxClients = maxClients;
prev11a[prevLength].beaconPeriod = beaconPeriod;
prev11a[prevLength].enableAp = enableAp;
prev11a[prevLength].powerMgmt = powerMgmt;
prev11a[prevLength].ageOut = ageOut;
prev11a[prevLength].vlanId = vlanId;
prev11a[prevLength].hideSsid = hideSsid;
prev11a[prevLength].denyBcast = denyBcast;
prev11a[prevLength].preAuth = preAuth;
prev11a[prevLength].aRates = aRates;
prev11a[prevLength].supRates = sRates;
prev11a[prevLength].aChannel = aChannel;
prev11a[prevLength].armassign = arm_assign;
prev11a[prevLength].armclaware = arm_clientaware;
prev11a[prevLength].armrapaware = arm_rapaware;
prev11a[prevLength].armvoipaware = arm_voipaware;
prev11a[prevLength].armscanning = arm_scanning;
prev11a[prevLength].armmultiband = arm_multiband;
prev11a[prevLength].armscantime = arm_scantime;
prev11a[prevLength].armscanint = arm_scanint;
if (vlanId == "N/A")
vlanId = "";
var myDoc3 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show country");
var dataNode3 = null;
if (myDoc3 != null)
dataNode3 = WebUtil.getResult(myDoc3);
if (WebUtil.isError(dataNode3))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode3));
return ;
}
var n = 1;
var tableNode3 = dataNode3.childNodes[0];
var country =
tableNode3.childNodes[0].childNodes[0].firstChild.nodeValue;
var supRatesCmd = country + ",a";
var myDoc4 = WebUtil.execXml(WebUtil.execFPCliCommandXml +
"?show channels \"" + country + "\" a");
var dataNode4 = null;
if (myDoc4 != null)
dataNode4 = WebUtil.getResult(myDoc4);
if (WebUtil.isError(dataNode4))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode4));
return ;
}
var n = 1;
var tableNode4 = dataNode4.childNodes[1];
var locRates = null;
if (tableNode4.firstChild != null)
{
locRates = tableNode4.firstChild.nodeValue;
}
else
{
locRates = "";
this.bNoChannelsA = true;
}
tableHTML += "<DIV id=titlenbuttons>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Advanced > </em> 802.11a(" + locationInput + ")</H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"location='" + this.URL + "Advanced&start="+this.start+"'\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<DIV id=tabscontainer>";
tableHTML += this.modifyAPLocationHeaderHTML("11a", locationInput);
tableHTML += "<DIV id=tabcontentscontainer>";
tableHTML += "<DIV class=genericcontainer id=modify11a>";
tableHTML += "<table class=\"datatable\">";
var preambleCheck = "";
if (preamble == "Enabled")
preambleCheck = "checked";
var powerMgmtCheck = "";
if (powerMgmt == "Enabled")
powerMgmtCheck = "checked";
if (!this.bNoChannelsA)
{
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell>RTS Threshold (bytes)</td><td><input type=\"text\" name=\"rtsThreshold\" value=\"" + rtsThreshold + "\" align=\"left\"></td><td class=labelcell>Ageout (secs)</td><td><input type=\"text\" name=\"ageout\" value=\"" + ageOut + "\"></td></tr>";
var hideSsidCheck = "";
if (hideSsid == "Enabled")
hideSsidCheck = "checked";
var denyBcastEnable = "";
var denyBcastDisable = "";
if (denyBcast == "Enabled")
denyBcastEnable = "checked";
else if (denyBcast == "Disabled")
denyBcastDisable = "checked";
var preAuthEnable = "";
var preAuthDisable = "";
if (preAuth == "Enabled")
preAuthEnable = "checked";
else if (preAuth == "Disabled")
preAuthDisable = "checked";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Hide SSID</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"hideSSID\" value=\"enable\" align=\"left\" " + hideSsidCheck + "></td><td class=labelcell> Deny Broadcast</td><td><input type=\"radio\"  class=\"radiocheckbox\" name=\"denyBroadcast\" value=\"enable\" " + denyBcastEnable + "> Enable <input type=\"radio\"  class=\"radiocheckbox\" name=\"denyBroadcast\" value=\"disable\" " + denyBcastDisable + "> Disable </td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td class=labelcell>Max Retries</td><td><input type=\"text\" name=\"maxRetries\" value=\"" + retries + "\"></td><td class=labelcell>DTIM Period </td><td><input type=\"text\" name=\"DTIMPeriod\" value=\"" + dtimPeriod + "\"></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td class=labelcell>Max Clients</td><td><input type=\"text\" name=\"maxClients\" value=\"" + maxClients + "\"></td><td class=labelcell>Beacon Period (ms)</td><td><input type=\"text\" name=\"beaconPeriod\" value=\"" + beaconPeriod + "\"></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\">";
tableHTML +="<td class=labelcell>Forward Mode </td><td>";
tableHTML +="<input type=radio class=\"radiocheckbox\" name=fwdMode ";
if (fwdMode==this.fwdModeMaps["Bridge"])
tableHTML += "CHECKED";
tableHTML +=">Bridge &nbsp;";
tableHTML +="<input type=radio class=\"radiocheckbox\" name=fwdMode ";
if (fwdMode==this.fwdModeMaps["Tunnel"])
tableHTML += "CHECKED";
tableHTML +=">Tunnel &nbsp;";
tableHTML +="</td></tr>";
}
var onCheck = "";
var offCheck = "";
if (enableAp == "Enabled")
onCheck = "checked";
else if (enableAp == "Disabled")
offCheck = "checked";
var amCheck = "";
var apCheck = "";
if (amMode == "am_mode")
amCheck = "checked";
else if (amMode == "ap_mode")
apCheck = "checked";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td class=labelcell>Initial Radio State</td><td><input type=\"radio\"  class=\"radiocheckbox\" name=\"rState\" value=\"enable\" " + onCheck + ">Up &nbsp; <input type=\"radio\"  class=\"radiocheckbox\" name=\"rState\" value=\"disable\" " + offCheck + ">Down</td>";
if (this.bNoChannelsA)
{
tableHTML += "</tr>";
}
else
{
tableHTML +=
"<td class=labelcell>Mode</td><td><input type=\"radio\"  class=\"radiocheckbox\" name=\"apMode\" OnClick='AccessPoint.onAP()'  value=\"ap_mode\" " + apCheck + ">Access Point &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" OnClick='AccessPoint.onAirMonitor()' name=\"apMode\" value=\"am_mode\" " + amCheck + ">Air Monitor</td></tr>";
var chn34 = "";
var chn38 = "";
var chn42 = "";
var chn46 = "";
var chn36 = "";
var chn40 = "";
var chn44 = "";
var chn48 = "";
var chn52 = "";
var chn56 = "";
var chn60 = "";
var chn64 = "";
var chn100 = "";
var chn104 = "";
var chn108 = "";
var chn112 = "";
var chn116 = "";
var chn120 = "";
var chn124 = "";
var chn128 = "";
var chn132 = "";
var chn136 = "";
var chn140 = "";
var chn149 = "";
var chn153 = "";
var chn157 = "";
var chn161 = "";
var chn165 = "";
if (aChannel != "N/A")
{
if (aChannel == "34")
chn34 = "selected";
else if (aChannel == "36")
chn36 = "selected";
else if (aChannel == "38")
chn38 = "selected";
else if (aChannel == "42")
chn42 = "selected";
else if (aChannel == "46")
chn46 = "selected";
else if (aChannel == "40")
chn40 = "selected";
else if (aChannel == "44")
chn44 = "selected";
else if (aChannel == "48")
chn48 = "selected";
else if (aChannel == "52")
chn52 = "selected";
else if (aChannel == "56")
chn56 = "selected";
else if (aChannel == "60")
chn60 = "selected";
else if (aChannel == "64")
chn64 = "selected";
else if (aChannel == "100")
chn100 = "selected";
else if (aChannel == "104")
chn104 = "selected";
else if (aChannel == "108")
chn108 = "selected";
else if (aChannel == "112")
chn112 = "selected";
else if (aChannel == "116")
chn116 = "selected";
else if (aChannel == "120")
chn120 = "selected";
else if (aChannel == "124")
chn124 = "selected";
else if (aChannel == "128")
chn128 = "selected";
else if (aChannel == "132")
chn132 = "selected";
else if (aChannel == "136")
chn136 = "selected";
else if (aChannel == "140")
chn140 = "selected";
else if (aChannel == "149")
chn149 = "selected";
else if (aChannel == "153")
chn153 = "selected";
else if (aChannel == "157")
chn157 = "selected";
else if (aChannel == "161")
chn161 = "selected";
else if (aChannel == "165")
chn165 = "selected";
}
prev11a[prevLength].aChannel = aChannel;
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Default Channel</td><td align=\"left\"><SELECT name=\"aChannel\">";
var channelRatesArray = locRates.split(",");
for (myTemp = 0; myTemp < channelRatesArray.length; myTemp++)
{
if (channelRatesArray[myTemp] == 34)
{
tableHTML += "<option value=\"34\" " + chn34 +
">34</option>";
continue;
}
else if (channelRatesArray[myTemp] == 36)
{
tableHTML += "<option value=\"36\" " + chn36 +
">36</option>";
continue;
}
else if (channelRatesArray[myTemp] == 38)
{
tableHTML += "<option value=\"38\" " + chn38 +
">38</option>";
continue;
}
else if (channelRatesArray[myTemp] == 40)
{
tableHTML += "<option value=\"40\" " + chn40 +
">40</option>";
continue;
}
else if (channelRatesArray[myTemp] == 42)
{
tableHTML += "<option value=\"42\" " + chn42 +
">42</option>";
continue;
}
else if (channelRatesArray[myTemp] == 44)
{
tableHTML += "<option value=\"44\" " + chn44 +
">44</option>";
continue;
}
else if (channelRatesArray[myTemp] == 46)
{
tableHTML += "<option value=\"46\" " + chn46 +
">46</option>";
continue;
}
else if (channelRatesArray[myTemp] == 48)
{
tableHTML += "<option value=\"48\" " + chn48 +
">48</option>";
continue;
}
else if (channelRatesArray[myTemp] == 52)
{
tableHTML += "<option value=\"52\" " + chn52 +
">52</option>";
continue;
}
else if (channelRatesArray[myTemp] == 56)
{
tableHTML += "<option value=\"56\" " + chn56 +
">56</option>";
continue;
}
else if (channelRatesArray[myTemp] == 60)
{
tableHTML += "<option value=\"60\" " + chn60 +
">60</option>";
continue;
}
else if (channelRatesArray[myTemp] == 64)
{
tableHTML += "<option value=\"64\" " + chn64 +
">64</option>";
continue;
}
else if (channelRatesArray[myTemp] == 100)
{
tableHTML += "<option value=\"100\" " + chn100 +
">100</option>";
continue;
}
else if (channelRatesArray[myTemp] == 104)
{
tableHTML += "<option value=\"104\" " + chn104 +
">104</option>";
continue;
}
else if (channelRatesArray[myTemp] == 108)
{
tableHTML += "<option value=\"108\" " + chn108 +
">108</option>";
continue;
}
else if (channelRatesArray[myTemp] == 112)
{
tableHTML += "<option value=\"112\" " + chn112 +
">112</option>";
continue;
}
else if (channelRatesArray[myTemp] == 116)
{
tableHTML += "<option value=\"116\" " + chn116 +
">116</option>";
continue;
}
else if (channelRatesArray[myTemp] == 120)
{
tableHTML += "<option value=\"120\" " + chn120 +
">120</option>";
continue;
}
else if (channelRatesArray[myTemp] == 124)
{
tableHTML += "<option value=\"124\" " + chn124 +
">124</option>";
continue;
}
else if (channelRatesArray[myTemp] == 128)
{
tableHTML += "<option value=\"128\" " + chn128 +
">128</option>";
continue;
}
else if (channelRatesArray[myTemp] == 132)
{
tableHTML += "<option value=\"132\" " + chn132 +
">132</option>";
continue;
}
else if (channelRatesArray[myTemp] == 136)
{
tableHTML += "<option value=\"136\" " + chn136 +
">136</option>";
continue;
}
else if (channelRatesArray[myTemp] == 140)
{
tableHTML += "<option value=\"140\" " + chn140 +
">140</option>";
continue;
}
else if (channelRatesArray[myTemp] == 149)
{
tableHTML += "<option value=\"149\" " + chn149 +
">149</option>";
continue;
}
else if (channelRatesArray[myTemp] == 153)
{
tableHTML += "<option value=\"153\" " + chn153 +
">153</option>";
continue;
}
else if (channelRatesArray[myTemp] == 157)
{
tableHTML += "<option value=\"157\" " + chn157 +
">157</option>";
continue;
}
else if (channelRatesArray[myTemp] == 161)
{
tableHTML += "<option value=\"161\" " + chn161 +
">161</option>";
continue;
}
else if (channelRatesArray[myTemp] == 165)
{
tableHTML += "<option value=\"165\" " + chn165 +
">165</option>";
continue;
}
}
tableHTML += "</SELECT></td>";
var myDoc4 = WebUtil.execXml(WebUtil.execFPCliCommandXml +
"?show power-levels \"" + country + "\" a");
var dataNode4 = null;
if (myDoc4 != null)
dataNode4 = WebUtil.getResult(myDoc4);
if (WebUtil.isError(dataNode4))
{
alert("Error accessing the AP information : " +
WebUtil.isError(dataNode4));
return ;
}
var n = 1;
var tableNode4 = dataNode4.childNodes[1];
powerA = tableNode4.firstChild.nodeValue.split(',');
var txPwrA = new Array();
for (n = 0; n < powerA.length; n++)
{
if (txPower == n)
{
txPwrA[n] = "selected";
}
else
{
txPwrA[n] = "";
}
}
prev11a[prevLength].txPower = txPower;
tableHTML +=
"<td align=\"top\" class=labelcell>Initial Transmit Power</td><td align=\"left\">&nbsp;<SELECT name=\"transmitPower\" size=\"1\">";
for (n = 0; n < powerA.length; n++)
{
var pW = Math.round(Math.pow(10, powerA[n] / 10) * 1000) /
1000;
tableHTML += "<option value='" + powerA[n] + "dBm' " +
txPwrA[n] + ">" + powerA[n] + " dBm(" + pW +
" mW)</option>";
}
tableHTML += "</SELECT></td></tr>";
var a6 = "";
var a9 = "";
var a12 = "";
var a18 = "";
var a24 = "";
var a36 = "";
var a48 = "";
var a54 = "";
var myTemp = 0;
var aRatesArray = aRates.split(",");
for (myTemp = 0; myTemp < aRatesArray.length; myTemp++)
{
if (aRatesArray[myTemp] == 6)
{
a6 = "checked";
continue;
}
if (aRatesArray[myTemp] == 9)
{
a9 = "checked";
continue;
}
if (aRatesArray[myTemp] == 12)
{
a12 = "checked";
continue;
}
if (aRatesArray[myTemp] == 18)
{
a18 = "checked";
continue;
}
if (aRatesArray[myTemp] == 24)
{
a24 = "checked";
continue;
}
if (aRatesArray[myTemp] == 36)
{
a36 = "checked";
continue;
}
if (aRatesArray[myTemp] == 48)
{
a48 = "checked";
continue;
}
if (aRatesArray[myTemp] == 54)
{
a54 = "checked";
continue;
}
}
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell>Basic Rates (Mbps)</td><td colspan=\"3\"><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"aRate6\" value=\"6\" " + a6 + ">6 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"aRate9\" value=\"9\" " + a9 + ">9 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"aRate12\" value=\"12\" " + a12 + ">12 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"aRate18\" value=\"18\" " + a18 + ">18 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"aRate24\" value=\"24\" " + a24 + ">24 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"aRate36\" value=\"36\" " + a36 + ">36 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"aRate48\" value=\"48\" " + a48 + ">48 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"aRate54\" value=\"54\" " + a54 + ">54 &nbsp;</td></tr>";
var s6 = "";
var s9 = "";
var s12 = "";
var s18 = "";
var s24 = "";
var s36 = "";
var s48 = "";
var s54 = "";
var myTemp = 0;
var sRatesArray = sRates.split(",");
for (myTemp = 0; myTemp < sRatesArray.length; myTemp++)
{
if (sRatesArray[myTemp] == 6)
{
s6 = "checked";
continue;
}
if (sRatesArray[myTemp] == 9)
{
s9 = "checked";
continue;
}
if (sRatesArray[myTemp] == 12)
{
s12 = "checked";
continue;
}
if (sRatesArray[myTemp] == 18)
{
s18 = "checked";
continue;
}
if (sRatesArray[myTemp] == 24)
{
s24 = "checked";
continue;
}
if (sRatesArray[myTemp] == 36)
{
s36 = "checked";
continue;
}
if (sRatesArray[myTemp] == 48)
{
s48 = "checked";
continue;
}
if (sRatesArray[myTemp] == 54)
{
s54 = "checked";
continue;
}
}
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell>Supported Rates (Mbps)</td><td colspan=\"3\"><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate6\" value=\"6\" " + s6 + ">6 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate9\" value=\"9\" " + s9 + ">9 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate12\" value=\"12\" " + s12 + ">12 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate18\" value=\"18\" " + s18 + ">18 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate24\" value=\"24\" " + s24 + ">24 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate36\" value=\"36\" " + s36 + ">36 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate48\" value=\"48\" " + s48 + ">48 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"sRate54\" value=\"54\" " + s54 + ">54 &nbsp;</td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>ARM Assignment</td><td align=\"left\"><SELECT name=\"armassign\" ><option value=\"disable\" "+this.setArmAssign(arm_assign, 1)+">Disabled</option>";
tableHTML +=
"<option value=\"single-band\" "+this.setArmAssign(arm_assign, 2)+">Single Band</option>";
tableHTML +=
"<option value=\"multi-band\" "+this.setArmAssign(arm_assign, 3)+">Multi Band</option>";
tableHTML +=
"<option value=\"maintain\" "+this.setArmAssign(arm_assign, 4)+">Maintain</option></select></td>";
tableHTML +=
"<td align=\"top\" class=labelcell>ARM Client Aware</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armclaware\" value=\"enable\" align=\"left\" " + arm_clientaware + "></td></tr>";
tableHTML +=
"<tr><td align=\"top\" class=labelcell>ARM Rogue AP Aware</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armrapaware\" value=\"enable\" align=\"left\" " + arm_rapaware + "></td>";
tableHTML +=
"<td align=\"top\" class=labelcell>ARM VoIP Aware Scan</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armvoipaware\" value=\"enable\" align=\"left\" " + arm_voipaware + "></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>ARM Scanning</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armscanning\" value=\"enable\" align=\"left\" " + arm_scanning + "></td>";
tableHTML +="<td align=\"top\" class=labelcell>ARM Multi Band Scan</td><td> <input type=\"checkbox\" class=\"radiocheckbox\" name=\"armmultiband\" value=\"enable\" align=\"left\" " + arm_multiband + "></td></tr>";
tableHTML +="<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>ARM Scan Time (msecs) </td><td> <input type=\"text\" name=\"armscantime\" value=\""+arm_scantime+"\" align=\"left\"></td>";
tableHTML +=
"<td align=\"top\" class=labelcell>ARM Scan Interval (secs) </td><td> <input type=\"text\" name=\"armscanint\" value=\""+arm_scanint+"\" align=\"left\"></td></tr>";
tableHTML += "</table>";
}
var rfA = "11A";
tableHTML += "<div id=\"togglecommands\">";
tableHTML += "<br><div id=\"commands-container\">";
tableHTML +=
"<table><tr class=\"darkrow\" align=\"right\"><td><input type=\"button\" name=\"11bg\" " + WebUtil.isMaster() + " value=\"Apply\" class=\"button\" onclick=\"AccessPoint.aHandler(\'" + locationInput + "', 'OK')\"></td></tr></table>";
tableHTML += "<div id='commandStatus'>&nbsp;</div>";
tableHTML +=
"<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"AccessPoint.toggleCommandsA(this, \'" + myLocation + "', \'" + rfA + "');\">View Commands</a></div>";
tableHTML += "<div id=\"commands\"></div>";
tableHTML += "</div>";
tableHTML += "</div>";
tableHTML += "</div></div></div></div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
if (!this.bNoChannelsA)
{
if (amMode == "am_mode")
this.onAirMonitor();
}
AccessPoint.cmdStatus();
}
this.modifyAPGroup11BG = function(myLocation)
{
var tableHTML = "";
var vm;
var tempIn;
var locationInput = myLocation;
var phyType = "";
var bss = "";
var essId = "";
var amMode = "";
var aChannel = "";
var bgChannel = "";
var encType = "";
var preamble = "";
var rtsThreshold = "";
var txPower = "";
var retries = "";
var dtimPeriod = "";
var maxClients = "";
var beaconPeriod = "";
var enableAp = "";
var powerMgmt = "";
var ageOut = "";
var vlanId = "";
var hideSsid = "";
var denyBcast = "";
var preAuth = "";
var aRates = "";
var bgRates = "";
var supRates = "";
var wep1 = "";
var wep2 = "";
var wep3 = "";
var wep4 = "";
var wepTx = 1;
var country = "";
var tkipkey = "";
var tkippp = "";
var aeskey = "";
var aespp = "";
var pp = "";
var temp = 0;
prevLength = 0;
prevLength = prev11bg.length;
prev11bg[prevLength] = new Object;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap config location " + locationInput + " phy-type g");
dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode));
return ;
}
var n = 1;
tableNode = dataNode.childNodes[0];
locale = AccessPoint.getValuePair(tableNode,
"Location (Bldg.Flr.Loc)");
bss = AccessPoint.getValuePair(tableNode, "BSSID");
bgChannel = AccessPoint.getValuePair(tableNode, "Channel");
essId = AccessPoint.getValuePair(tableNode, "ESSID");
encType = AccessPoint.getValuePair(tableNode, "Encryption");
amMode = AccessPoint.getValuePair(tableNode, "Device Type");
preamble = AccessPoint.getValuePair(tableNode, "Short Preamble");
rtsThreshold = AccessPoint.getValuePair(tableNode,
"RTS Threshold (Bytes)");
txPower = AccessPoint.getValuePair(tableNode,
"Transmit Power (Level)");
retries = AccessPoint.getValuePair(tableNode, "Retry Limit");
dtimPeriod = AccessPoint.getValuePair(tableNode,
"DTIM Interval (beacon periods)");
fwdMode = AccessPoint.getValuePair(tableNode,
"Forwarding Mode");
fwdMode=this.fwdModeMaps[fwdMode];
maxClients = AccessPoint.getValuePair(tableNode, "Max Associations")
;
beaconPeriod = AccessPoint.getValuePair(tableNode,
"Beacon Period (millisecs)");
enableAp = AccessPoint.getValuePair(tableNode, "AP Radio");
powerMgmt = AccessPoint.getValuePair(tableNode, "Power Management");
ageOut = AccessPoint.getValuePair(tableNode,
"Station Ageout Time (secs)");
vlanId = AccessPoint.getValuePair(tableNode, "VLAN ID");
hideSsid = AccessPoint.getValuePair(tableNode, "Hidden SSID");
denyBcast = AccessPoint.getValuePair(tableNode,
"Deny_Broadcast Probes");
preAuth = AccessPoint.getValuePair(tableNode, "WPA2 Pre-Auth");
bgRates = AccessPoint.getValuePair(tableNode, "Basic Rates");
supRates = AccessPoint.getValuePair(tableNode, "Transmit Rates");
country = AccessPoint.getValuePair(tableNode, "Country Code");
tkipkey = AccessPoint.getValuePair(tableNode, "WPA Hexkey");
tkippp = AccessPoint.getValuePair(tableNode, "WPA Passphrase");
aeskey = AccessPoint.getValuePair(tableNode, "WPA Hexkey");
aespp = AccessPoint.getValuePair(tableNode, "WPA Passphrase");
arm_assign = AccessPoint.getValuePair(tableNode, "ARM Assignment");
arm_clientaware = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Client Aware"))? "checked": "";
arm_rapaware = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Rogue AP Aware"))? "checked": "";
arm_voipaware = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM VoIP Aware Scan"))? "checked": "";
arm_scanning = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Scanning"))? "checked": "";
arm_multiband = ("Enabled" == AccessPoint.getValuePair(tableNode, "ARM Multi Band Scan"))? "checked": "";
arm_scantime = AccessPoint.getValuePair(tableNode, "ARM Scan Time (msecs)");
arm_scanint = AccessPoint.getValuePair(tableNode, "ARM Scan Interval (secs)");
if("Disabled" == arm_assign)
arm_assign= "disable";
else if("Single-Band"== arm_assign)
arm_assign= "single-band";
else if("Multi-Band"== arm_assign)
arm_assign= "multi-band";
else if("Maintain"== arm_assign)
arm_assign= "maintain";
prev11bg[prevLength].bss = bss;
prev11bg[prevLength].essId = essId;
prev11bg[prevLength].encType = encType;
prev11bg[prevLength].amMode = amMode;
prev11bg[prevLength].preamble = preamble;
prev11bg[prevLength].rtsThreshold = rtsThreshold;
prev11bg[prevLength].txPower = txPower;
prev11bg[prevLength].retries = retries;
prev11bg[prevLength].dtimPeriod = dtimPeriod;
prev11bg[prevLength].fwdMode = fwdMode;
prev11bg[prevLength].maxClients = maxClients;
prev11bg[prevLength].beaconPeriod = beaconPeriod;
prev11bg[prevLength].enableAp = enableAp;
prev11bg[prevLength].powerMgmt = powerMgmt;
prev11bg[prevLength].ageOut = ageOut;
prev11bg[prevLength].vlanId = vlanId;
prev11bg[prevLength].hideSsid = hideSsid;
prev11bg[prevLength].denyBcast = denyBcast;
prev11bg[prevLength].preAuth = preAuth;
prev11bg[prevLength].bgRates = bgRates;
prev11bg[prevLength].supRates = supRates;
prev11bg[prevLength].bgChannel = bgChannel;
if (supRates == "1,2,5,11,6,9,12,18,24,36,48,54")
prev11bg[prevLength].supRates =
"1,2,5,6,9,11,12,18,24,36,48,54";
prev11bg[prevLength].armassign = arm_assign;
prev11bg[prevLength].armclaware = arm_clientaware;
prev11bg[prevLength].armrapaware = arm_rapaware;
prev11bg[prevLength].armvoipaware = arm_voipaware;
prev11bg[prevLength].armscanning = arm_scanning;
prev11bg[prevLength].armmultiband = arm_multiband;
prev11bg[prevLength].armscantime = arm_scantime;
prev11bg[prevLength].armscanint = arm_scanint;
tableHTML += "<DIV id=titlenbuttons>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Advanced > </em> 802.11b/g (" + locationInput + ")</H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"location='" + this.URL + "Advanced&start=" + this.start+"'\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<DIV id=tabscontainer>";
tableHTML += this.modifyAPLocationHeaderHTML("11bg", locationInput);
tableHTML += "<DIV id=tabcontentscontainer>";
tableHTML += "<DIV class=genericcontainer id=modify11bg>";
tableHTML += "<table class=\"datatable\">";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell>RTS Threshold (bytes)</td><td><input type=\"text\" name=\"rtsThreshold\" value=\"" + rtsThreshold + "\" align=\"left\"></td><td class=labelcell>Ageout (secs)</td><td><input type=\"text\" name=\"ageout\" value=\"" + ageOut + "\"></td></tr>";
var hideSsidCheck = "";
if (hideSsid == "Enabled")
hideSsidCheck = "checked";
var denyBcastEnable = "";
var denyBcastDisable = "";
if (denyBcast == "Enabled")
denyBcastEnable = "checked";
else if (denyBcast == "Disabled")
denyBcastDisable = "checked";
var preAuthEnable = "";
var preAuthDisable = "";
if (preAuth == "Enabled")
preAuthEnable = "checked";
else if (preAuth == "Disabled")
preAuthDisable = "checked";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Hide SSID</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"hideSSID\" value=\"enable\" align=\"left\" " + hideSsidCheck + "></td><td class=labelcell> Deny Broadcast</td><td><input type=\"radio\"  class=\"radiocheckbox\" name=\"denyBroadcast\" value=\"enable\" " + denyBcastEnable + "> Enable <input type=\"radio\"  class=\"radiocheckbox\" name=\"denyBroadcast\" value=\"disable\" " + denyBcastDisable + "> Disable </td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td class=labelcell>Max Retries</td><td><input type=\"text\" name=\"maxRetries\" value=\"" + retries + "\"></td><td class=labelcell>DTIM Period </td><td><input type=\"text\" name=\"DTIMPeriod\" value=\"" + dtimPeriod + "\"></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td class=labelcell>Max Clients</td><td><input type=\"text\" name=\"maxClients\" value=\"" + maxClients + "\"></td><td class=labelcell>Beacon Period (ms)</td><td><input type=\"text\" name=\"beaconPeriod\" value=\"" + beaconPeriod + "\"></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\">";
tableHTML +="<td class=labelcell>Forward Mode </td><td>";
tableHTML +="<input type=radio class=\"radiocheckbox\" name=fwdMode ";
if (fwdMode==this.fwdModeMaps["Bridge"])
tableHTML += "CHECKED";
tableHTML +=">Bridge &nbsp;";
tableHTML +="<input type=radio class=\"radiocheckbox\" name=fwdMode ";
if (fwdMode==this.fwdModeMaps["Tunnel"])
tableHTML += "CHECKED";
tableHTML +=">Tunnel &nbsp;";
tableHTML +="</td></tr>";
var onCheck = "";
var offCheck = "";
if (enableAp == "Enabled")
onCheck = "checked";
else if (enableAp == "Disabled")
offCheck = "checked";
var amCheck = "";
var apCheck = "";
if (amMode == "am_mode")
amCheck = "checked";
else if (amMode == "ap_mode")
apCheck = "checked";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td class=labelcell>Initial Radio State</td><td><input type=\"radio\"  class=\"radiocheckbox\" name=\"rState\" value=\"enable\" " + onCheck + ">Up &nbsp; <input type=\"radio\"  class=\"radiocheckbox\" name=\"rState\" value=\"disable\" " + offCheck + ">Down</td><td class=labelcell>Mode</td><td><input type=\"radio\"  class=\"radiocheckbox\" name=\"apMode\" OnClick='AccessPoint.onAP()' value=\"ap_mode\" " + apCheck + ">Access Point &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" OnClick='AccessPoint.onAirMonitor()' name=\"apMode\" value=\"am_mode\" " + amCheck + ">Air Monitor</td></tr>";
var myDoc30 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show country");
var dataNode30 = null;
if (myDoc30 != null)
dataNode30 = WebUtil.getResult(myDoc30);
if (WebUtil.isError(dataNode30))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode30));
return ;
}
var n = 1;
var tableNode30 = dataNode30.childNodes[0];
var country =
tableNode30.childNodes[0].childNodes[0].firstChild.nodeValue;
var myDoc4 = WebUtil.execXml(WebUtil.execFPCliCommandXml +
"?show channels \"" + country + "\" g");
var dataNode4 = null;
if (myDoc4 != null)
dataNode4 = WebUtil.getResult(myDoc4);
if (WebUtil.isError(dataNode4))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode4));
return ;
}
var tableNode4 = dataNode4.childNodes[1];
var locRates = tableNode4.firstChild.nodeValue;
var chn1 = "";
var chn2 = "";
var chn3 = "";
var chn4 = "";
var chn5 = "";
var chn6 = "";
var chn7 = "";
var chn8 = "";
var chn9 = "";
var chn10 = "";
var chn11 = "";
var chn12 = "";
var chn13 = "";
var chn14 = "";
if (bgChannel != "N/A")
{
if (bgChannel == "1")
chn1 = "selected";
else if (bgChannel == "2")
chn2 = "selected";
else if (bgChannel == "3")
chn3 = "selected";
else if (bgChannel == "4")
chn4 = "selected";
else if (bgChannel == "5")
chn5 = "selected";
else if (bgChannel == "6")
chn6 = "selected";
else if (bgChannel == "7")
chn7 = "selected";
else if (bgChannel == "8")
chn8 = "selected";
else if (bgChannel == "9")
chn9 = "selected";
else if (bgChannel == "10")
chn10 = "selected";
else if (bgChannel == "11")
chn11 = "selected";
else if (bgChannel == "12")
chn12 = "selected";
else if (bgChannel == "13")
chn13 = "selected";
else if (bgChannel == "14")
chn14 = "selected";
}
tableHTML += "<tr class=\"darkrow\" align=\"left\">";
tableHTML +=
"<td align=\"top\" class=labelcell>Default Channel</td><td><SELECT name=\"bgChannel\">";
var myTemp = 0;
var channelRatesArray = locRates.split(",");
for (myTemp = 0; myTemp < channelRatesArray.length; myTemp++)
{
if (channelRatesArray[myTemp] == 1)
{
tableHTML += "<option value=\"1\" " + chn1 + ">1</option>";
continue;
}
else if (channelRatesArray[myTemp] == 2)
{
tableHTML += "<option value=\"2\" " + chn2 + ">2</option>";
continue;
}
else if (channelRatesArray[myTemp] == 3)
{
tableHTML += "<option value=\"3\" " + chn3 + ">3</option>";
continue;
}
else if (channelRatesArray[myTemp] == 4)
{
tableHTML += "<option value=\"4\" " + chn4 + ">4</option>";
continue;
}
else if (channelRatesArray[myTemp] == 5)
{
tableHTML += "<option value=\"5\" " + chn5 + ">5</option>";
continue;
}
else if (channelRatesArray[myTemp] == 6)
{
tableHTML += "<option value=\"6\" " + chn6 + ">6</option>";
continue;
}
else if (channelRatesArray[myTemp] == 7)
{
tableHTML += "<option value=\"7\" " + chn7 + ">7</option>";
continue;
}
else if (channelRatesArray[myTemp] == 8)
{
tableHTML += "<option value=\"8\" " + chn8 + ">8</option>";
continue;
}
else if (channelRatesArray[myTemp] == 9)
{
tableHTML += "<option value=\"9\" " + chn9 + ">9</option>";
continue;
}
else if (channelRatesArray[myTemp] == 10)
{
tableHTML += "<option value=\"10\" " + chn10 +
">10</option>";
continue;
}
else if (channelRatesArray[myTemp] == 11)
{
tableHTML += "<option value=\"11\" " + chn11 +
">11</option>";
continue;
}
else if (channelRatesArray[myTemp] == 12)
{
tableHTML += "<option value=\"12\" " + chn12 +
">12</option>";
continue;
}
else if (channelRatesArray[myTemp] == 13)
{
tableHTML += "<option value=\"13\" " + chn13 +
">13</option>";
continue;
}
else if (channelRatesArray[myTemp] == 14)
{
tableHTML += "<option value=\"14\" " + chn14 +
">14</option>";
continue;
}
}
tableHTML += "</SELECT></td>";
var myDoc4 = WebUtil.execXml(WebUtil.execFPCliCommandXml +
"?show power-levels \"" + country + "\" g");
var dataNode4 = null;
if (myDoc4 != null)
dataNode4 = WebUtil.getResult(myDoc4);
if (WebUtil.isError(dataNode4))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode4));
return ;
}
var n = 1;
var tableNode4 = dataNode4.childNodes[1];
powerBG = tableNode4.firstChild.nodeValue.split(',');
var txPwrBG = new Array();
for (n = 0; n < powerBG.length; n++)
{
if (txPower == n)
{
txPwrBG[n] = "selected";
}
else
{
txPwrBG[n] = "";
}
}
tableHTML +=
"<td align=\"top\" class=labelcell>Initial Transmit Power</td><td align=\"left\">&nbsp;<SELECT name=\"transmitPower\" size=\"1\">";
for (n = 0; n < powerBG.length; n++)
{
var pW = Math.round(Math.pow(10, powerBG[n] / 10) * 1000) /
1000;
tableHTML += "<option value='" + powerBG[n] + "dBm' " +
txPwrBG[n] + ">" + powerBG[n] + " dBm(" + pW +
" mW)</option>";
}
tableHTML += "</SELECT></td></tr>";
var preambleCheck = "";
if (preamble == "Enabled")
preambleCheck = "checked";
var powerMgmtCheck = "";
if (powerMgmt == "Enabled")
powerMgmtCheck = "checked";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Short Preamble</td><td colspan=\"3\"> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"preamble\" value=\"enable\" align=\"left\" " + preambleCheck + "></td></tr>";
var bg1 = "";
var bg2 = "";
var bg5 = "";
var bg6 = "";
var bg9 = "";
var bg11 = "";
var bg12 = "";
var bg18 = "";
var bg24 = "";
var bg36 = "";
var bg48 = "";
var bg54 = "";
var myTemp = 0;
var bgRatesArray = bgRates.split(",");
for (myTemp = 0; myTemp < bgRatesArray.length; myTemp++)
{
if (bgRatesArray[myTemp] == 1)
{
bg1 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 2)
{
bg2 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 5)
{
bg5 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 6)
{
bg6 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 9)
{
bg9 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 11)
{
bg11 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 12)
{
bg12 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 18)
{
bg18 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 24)
{
bg24 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 36)
{
bg36 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 48)
{
bg48 = "checked";
continue;
}
if (bgRatesArray[myTemp] == 54)
{
bg54 = "checked";
continue;
}
}
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Basic Rates (Mbps)</td><td colspan=\"3\"><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate1\" value=\"1\" " + bg1 + ">1 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate2\" value=\"2\" " + bg2 + ">2 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate5\" value=\"5\" " + bg5 + ">5 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate6\" value=\"6\" " + bg6 + ">6 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate9\" value=\"9\" " + bg9 + ">9 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate11\" value=\"11\" " + bg11 + ">11 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate12\" value=\"12\" " + bg12 + ">12 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate18\" value=\"18\" " + bg18 + ">18 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate24\" value=\"24\" " + bg24 + ">24 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate36\" value=\"36\" " + bg36 + ">36 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate48\" value=\"48\" " + bg48 + ">48 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgRate54\" value=\"54\" " + bg54 + ">54 &nbsp;</td></tr>";
var bgs1 = "";
var bgs2 = "";
var bgs5 = "";
var bgs6 = "";
var bgs9 = "";
var bgs11 = "";
var bgs12 = "";
var bgs18 = "";
var bgs24 = "";
var bgs36 = "";
var bgs48 = "";
var bgs54 = "";
var myTemp = 0;
var bgsRatesArray = supRates.split(",");
for (myTemp = 0; myTemp < bgsRatesArray.length; myTemp++)
{
if (bgsRatesArray[myTemp] == 1)
{
bgs1 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 2)
{
bgs2 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 5)
{
bgs5 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 6)
{
bgs6 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 9)
{
bgs9 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 11)
{
bgs11 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 12)
{
bgs12 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 18)
{
bgs18 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 24)
{
bgs24 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 36)
{
bgs36 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 48)
{
bgs48 = "checked";
continue;
}
if (bgsRatesArray[myTemp] == 54)
{
bgs54 = "checked";
continue;
}
}
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Supported Rates (Mbps)</td><td colspan=\"3\"><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate1\" value=\"1\" " + bgs1 + ">1 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate2\" value=\"2\" " + bgs2 + ">2 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate5\" value=\"5\" " + bgs5 + ">5 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate6\" value=\"6\" " + bgs6 + ">6 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate9\" value=\"9\" " + bgs9 + ">9 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate11\" value=\"11\" " + bgs11 + ">11 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate12\" value=\"12\" " + bgs12 + ">12 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate18\" value=\"18\" " + bgs18 + ">18 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate24\" value=\"24\" " + bgs24 + ">24 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate36\" value=\"36\" " + bgs36 + ">36 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate48\" value=\"48\" " + bgs48 + ">48 &nbsp;<input type=\"checkbox\"  class=\"radiocheckbox\" name=\"bgsRate54\" value=\"54\" " + bgs54 + ">54 &nbsp;</td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>ARM Assignment</td><td align=\"left\"><SELECT name=\"armassign\" ><option value=\"disable\" "+this.setArmAssign(arm_assign, 1)+">Disabled</option>";
tableHTML +=
"<option value=\"single-band\" "+this.setArmAssign(arm_assign, 2)+">Single Band</option>";
tableHTML +=
"<option value=\"multi-band\" "+this.setArmAssign(arm_assign, 3)+">Multi Band</option>";
tableHTML +=
"<option value=\"maintain\" "+this.setArmAssign(arm_assign, 4)+">Maintain</option></select></td>";
tableHTML +=
"<td align=\"top\" class=labelcell>ARM Client Aware</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armclaware\" value=\"enable\" align=\"left\" " + arm_clientaware + "></td></tr>";
tableHTML +=
"<tr><td align=\"top\" class=labelcell>ARM Rogue AP Aware</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armrapaware\" value=\"enable\" align=\"left\" " + arm_rapaware + "></td>";
tableHTML +=
"<td align=\"top\" class=labelcell>ARM VoIP Aware Scan</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armvoipaware\" value=\"enable\" align=\"left\" " + arm_voipaware + "></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>ARM Scanning</td><td> <input type=\"checkbox\"  class=\"radiocheckbox\" name=\"armscanning\" value=\"enable\" align=\"left\" " + arm_scanning + "></td>";
tableHTML +="<td align=\"top\" class=labelcell>ARM Multi Band Scan</td><td> <input type=\"checkbox\" class=\"radiocheckbox\" name=\"armmultiband\" value=\"enable\" align=\"left\" " + arm_multiband + "></td></tr>";
tableHTML +="<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>ARM Scan Time (msecs) </td><td> <input type=\"text\" name=\"armscantime\" value=\""+arm_scantime+"\" align=\"left\"></td>";
tableHTML +=
"<td align=\"top\" class=labelcell>ARM Scan Interval (secs) </td><td> <input type=\"text\" name=\"armscanint\" value=\""+arm_scanint+"\" align=\"left\"></td></tr>";
tableHTML += "</table>";
var rfBG = "11BG";
tableHTML += "<div id=\"togglecommands\">";
tableHTML += "<br><div id=\"commands-container\">";
tableHTML +=
"<table><tr class=\"darkrow\" align=\"right\"><td ><input type=\"button\" name=\"11bg\" " + WebUtil.isMaster() + " value=\"Apply\" class=\"button\" onclick=\"AccessPoint.bgHandler(\'" + locationInput + "', 'OK')\"></td></tr></table>";
tableHTML += "<div id='commandStatus'>&nbsp;</div>";
tableHTML +=
"<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"AccessPoint.toggleCommandsA(this, \'" + myLocation + "', \'" + rfBG + "');\">View Commands</a></div>";
tableHTML += "<div id=\"commands\"></div>";
tableHTML += "</div>";
tableHTML += "</div>";
tableHTML += "</div></div></div></div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
if (amMode == "am_mode")
this.onAirMonitor();
AccessPoint.cmdStatus();
}
this.displayAPGroups = function(start)
{
return this.thirdScreen(start);
}
this.deleteAPGroup = function(delLocation)
{
var vm;
var cmd = "";
if (!confirm("Are you sure you want to delete the location " +
delLocation + "?"))
return ;
cmd = "no ap location " + delLocation;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" +
cmd);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error deleting location : " + WebUtil.isError(dataNode));
}
this.start=0;
window.location.href= ArciHelper.buildFullUrl(window.location.hostname, "/screens/switch/config_ap.html?mode=Advanced");
}
this.addEssId = function(myLocation)
{
var tableHTML = "";
prevLength = 0;
prevLength = prevEss.length;
prevEss[prevLength] = new Object;
editEssId = "FALSE";
Ewep1 = null;
Ewep2 = null;
Ewep3 = null;
Ewep4 = null;
Eweptxkey = null;
Ewpakey = null;
Ewpappkey = null;
Eglobal=false;
var encryptType = "opensystem";
var myVlanId = 0;
var myDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show vlan");
var dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError(dataNode1))
{
alert("Error accessing virtual-AP Locations : " +
WebUtil.isError(dataNode1));
return ;
}
var tableNode1 = dataNode1.childNodes[0];
if (myLocation != "0.0.0")
{
tableHTML += "<DIV id=titlenbuttons>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Advanced > </em>Add SSID (" + myLocation + ")</H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"AccessPoint.modifyAPGroupEssId(\'" + myLocation + "')\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<DIV id=tabscontainer>";
}
else if (myLocation == "0.0.0")
{
tableHTML += "<DIV id=titlenbuttons>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Network > </em>Add SSID </H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"AccessPoint.seventhScreen()\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<DIV id=tabscontainer>";
}
tableHTML += "<DIV class=genericcontainer id=virtualAP-create>";
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3 align=\"left\">Add SSID</H3></DIV>";
tableHTML += "";
tableHTML += "";
tableHTML += "";
tableHTML += "<table class=\"datatable\"><tbody>";
var xSec = "&nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"xSec\" onclick=\"AccessPoint.encryptTypexSec()\">xSec";
var xSec_checked = "&nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"xSec\" onclick=\"AccessPoint.encryptTypexSec()\" checked>xSec";
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_XSEC))
{
xSec = "";
xSec_checked = "";
}
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td class=labelcell>SSID </td><td><input type=\"text\" name=\"essIdNew\" value=\"\" size=\"\" maxlength=\"32\"></td>";
tableHTML +="<td class=labelcell>Forward Mode </td><td>";
tableHTML +="<select name=fwdMode >";
tableHTML +="<option value='' ";
tableHTML += "SELECTED";
tableHTML +=">None</option>";
tableHTML +="<option value="+this.fwdModeMaps["Bridge"]+" ";
tableHTML +=">Bridge</option>";
tableHTML +="<option value="+this.fwdModeMaps["Tunnel"]+" ";
tableHTML +=">Tunnel</option>";
tableHTML +="</select>";
tableHTML +="</td></tr>";
tableHTML +=
"<tr align=\"left\"><td class=labelcell>Radio Type </td><td><SELECT name=\"phy-type\" size=\"1\"><option value=\"a\" selected>802.11 a</option><option value=\"g\">802.11 b/g</option><option value=\"global\" selected>802.11 a/b/g</option></SELECT></td>";
tableHTML +=
"<td align=\"top\" rowspan=\"5\" class=labelcell>Encryption Type </td><td rowspan=\"5\"><input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"opensystem\" onclick='AccessPoint.encryptTypeNULL()' checked>NULL &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WEP\" onclick=\"AccessPoint.encryptTypeWEP(\'" + encryptType + "', \'" + myLocation + "')\">WEP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"TKIP\" onclick=\"AccessPoint.encryptTypeTKIP(\'" + encryptType + "', \'" + myLocation + "')\">TKIP &nbsp;<input type=\"radio\"  class=\"radiocheckbox\" name=\"opmode\" value=\"WPA2\" onclick=\"AccessPoint.encryptTypeWPA2(\'" + encryptType + "', \'" + myLocation + "')\">AES-CCM &nbsp;<input type=\"radio\" class=\"radiocheckbox\" name=\"opmode\" value=\"Mixed\" onclick=\"AccessPoint.encryptTypeMixed(\'" + encryptType + "', \'" + myLocation + "')\">Mixed TKIP/AES-CCM " + xSec + "<br> <DIV id=encryptTypeDisplayArea></DIV> </td></tr>";
tableHTML +=
"<tr align=\"left\"><td class=labelcell>Hide SSID</td><td><input class='radiocheckbox' type='checkbox' name='hidessid'></td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell>SSID Default VLAN </td><td colspan=\"3\" align=\"left\"><input type=\"text\" name=\"vlan-id\" value=\"0\" size=\"4\">&nbsp;<input type=\"button\" name=\"addvlanbtn\" value=\"<--\" class=\"button\" onclick=\"AccessPoint.addVlan()\">&nbsp;<select name='selectvlans' onClick = ''>";
tableHTML += "<option value=\"0\">None</option>";
var m = 0;
for (m = 1; m < tableNode1.childNodes.length; m++)
{
myVlanId =
tableNode1.childNodes[m].firstChild.firstChild.nodeValue;
tableHTML += "<option value=\"" + myVlanId + "\">" + myVlanId +
"</option>";
}
tableHTML += "</select></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td class=labelcell> Ignore Broadcast Probe Request</td><td><INPUT type=\"checkbox\" name=\"denyBroadcast\" class=\"radiocheckbox\" value=\"enable\"></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td class=labelcell>DTIM Period</td><td><input type=\"text\" name=\"dtimPeriod\" value=\"1\" size=\"20\"  maxlength=\"32\"></td></tr>";
tableHTML += "</tbody></table>";
prevEss[prevLength].essId = "";
prevEss[prevLength].phyType = "";
prevEss[prevLength].vlanId = 4097;
prevEss[prevLength].encryptType = "";
prevEss[prevLength].denyBcast = "";
prevEss[prevLength].preAuth = "";
if (myLocation == "")
{
vm = document.getElementsByName('newAPCreateLocation')[0];
if (vm.value == null)
{
alert("Enter a valid Location.");
return ;
}
myLocation = vm.value;
this.validateLocation(myLocation);
}
tableHTML += "<br><DIV id=\"insideEncryptTypeDisplayArea\"></DIV>";
tableHTML += "<div id=\"togglecommands\">";
tableHTML += "<br><div id=\"commands-container\">";
if (myLocation == "0.0.0")
{
tableHTML +=
"<DIV align=right><input type=\"button\" name=\"\" value=\"Apply\" class=\"button\" " + WebUtil.isMaster() + " align=\"right\" onclick=\"AccessPoint.virtualAPHandler('0.0.0','OK')\">&nbsp;</DIV>";
}
else
{
tableHTML +=
"<DIV align=right><input type=\"button\" name=\"\" value=\"Apply\" class=\"button\" " + WebUtil.isMaster() + " align=\"right\" onclick=\"AccessPoint.appendVirtualAP(\'" + myLocation + "', 'OK')\">&nbsp;</DIV>";
}
tableHTML += "<div id='commandStatus'>&nbsp;</div>";
tableHTML +=
"<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"AccessPoint.toggleCommands(this, \'" + myLocation + "', 'ESS');\">View Commands</a></div>";
tableHTML += "<div id=\"commands\"></div>";
tableHTML += "</div>";
tableHTML += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
AccessPoint.cmdStatus();
}
this.addEncryptTypeWEP = function()
{
var tableHTML = "";
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3 align=\"left\">WEP</H3></DIV>";
tableHTML += "<table class=\"datatable\"><tbody>";
tableHTML += "<tr class=\"darkrow\" align=\"left\">";
tableHTML +=
"<td><input type=\"checkbox\" class='radiocheckbox' name=\"opmodeWEPStatic\" value=\"staticWep\"  onclick='AccessPoint.addInsideEncryptTypeWEP()' checked>Static WEP &nbsp;<input type=\"checkbox\" class='radiocheckbox' name=\"opmodeWEPDynamic\" value=\"dynamicWep\" onclick='AccessPoint.addInsideEncryptTypeDynamicWEP()'>Dynamic WEP</td>";
tableHTML += "</tr></tbody></table>";
var x = document.getElementById('encryptTypeDisplayArea');
x.innerHTML = tableHTML;
this.addInsideEncryptTypeWEP();
}
this.encryptTypeWEP = function(myEncryptType, myLocation, isdefaultssid, radioType)
{
var tableHTML = "";
var wepOpmode = "";
globalLocation = myLocation;
this.isdssid = isdefaultssid;
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3 align=\"left\">WEP</H3></DIV>";
tableHTML += "<table class=\"datatable\"><tbody>";
tableHTML += "<tr class=\"darkrow\" align=\"left\">";
if (myEncryptType == "staticWep,dynamicWep")
{
tableHTML +=
"<td><input type=\"checkbox\" name=\"opmodeWEPStatic\" class='radiocheckbox' value=\"staticWep\" onclick=\"AccessPoint.insideEncryptTypeWEP(\'" + myLocation + "','"+radioType+"')\" checked>Static WEP &nbsp;<input type=\"checkbox\" class='radiocheckbox' name=\"opmodeWEPDynamic\" value=\"dynamicWep\" checked>Dynamic WEP</td>";
}
else if (myEncryptType == "staticWep")
{
tableHTML +=
"<td><input type=\"checkbox\" name=\"opmodeWEPStatic\" value=\"staticWep\" class='radiocheckbox' onclick=\"AccessPoint.insideEncryptTypeWEP(\'" + myLocation + "','"+radioType+"')\" checked>Static WEP &nbsp;<input type=\"checkbox\" name=\"opmodeWEPDynamic\" class='radiocheckbox' value=\"dynamicWep\">Dynamic WEP</td>";
}
else if (myEncryptType == "dynamicWep")
{
tableHTML +=
"<td><input type=\"checkbox\" name=\"opmodeWEPStatic\" value=\"staticWep\" class='radiocheckbox' onclick=\"AccessPoint.insideEncryptTypeWEP(\'" + myLocation + "','"+radioType+"')\">Static WEP &nbsp;<input type=\"checkbox\" name=\"opmodeWEPDynamic\" class='radiocheckbox' value=\"dynamicWep\"  onclick='AccessPoint.addInsideEncryptTypeDynamicWEP()' checked>Dynamic WEP</td>";
}
else if ((myEncryptType == "") || (myEncryptType.length > 0))
{
tableHTML +=
"<td><input type=\"checkbox\" name=\"opmodeWEPStatic\" value=\"staticWep\" class='radiocheckbox' onclick=\"AccessPoint.insideEncryptTypeWEP(\'" + myLocation + "','"+radioType+"')\" checked>Static WEP &nbsp;<input type=\"checkbox\" class='radiocheckbox' name=\"opmodeWEPDynamic\" value=\"dynamicWep\">Dynamic WEP</td>";
}
tableHTML += "</tr></tbody></table>";
var x = document.getElementById('encryptTypeDisplayArea');
x.innerHTML = tableHTML;
this.insideEncryptTypeWEP(myLocation,radioType);
}
this.addInsideEncryptTypeWEP = function()
{
var tableHTML = "";
var staticW = "";
var vm = "";
vm = document.getElementsByName('opmodeWEPStatic')[0];
if (vm.checked)
staticW = vm.value;
if (staticW == "staticWep")
{
var vm;
tableHTML += "<DIV class=genericcontainer id=txkey>";
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3 align=\"left\">TX Key Selection</H3></DIV>";
tableHTML += "<table class=\"datatable\">";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><th>Use as Tx Key</th><th colspan=\"2\">WEP Key</th><th>Size</th></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td><input type=\"radio\" name=\"txKey\" value=\"1\"></td><td colspan=\"2\"><input type=\"text\" name=\"wepKey1\" value=\"\" size=\"25\"></td><td><SELECT name=\"wepKeySize1\"><option value=\"40\">40</option><option value=\"128\" selected>128</option></SELECT></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td><input type=\"radio\" name=\"txKey\" value=\"2\"></td><td colspan=\"2\"><input type=\"text\" name=\"wepKey2\" value=\"\" size=\"25\"></td><td><SELECT name=\"wepKeySize2\"><option value=\"40\">40</option><option value=\"128\" selected>128</option></SELECT></td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td><input type=\"radio\" name=\"txKey\" value=\"3\"></td><td colspan=\"2\"><input type=\"text\" name=\"wepKey3\" value=\"\" size=\"25\"></td><td><SELECT name=\"wepKeySize3\"><option value=\"40\">40</option><option value=\"128\" selected>128</option></SELECT></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td><input type=\"radio\" name=\"txKey\" value=\"4\"></td><td colspan=\"2\"><input type=\"text\" name=\"wepKey4\" value=\"\" size=\"25\"></td><td><SELECT name=\"wepKeySize4\"><option value=\"40\">40</option><option value=\"128\" selected>128</option></SELECT></td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td colspan=\"4\">Enter 64-bit WEP keys as 10 hexadecimal digits(0-9, a-f or A-F)</td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td colspan=\"4\">Enter 128-bit WEP keys as 26 hexadecimal digits(0-9, a-f or A-F)</td></tr>";
tableHTML += "</table></DIV>";
}
var x = document.getElementById('insideEncryptTypeDisplayArea');
x.innerHTML = tableHTML;
}
this.addInsideEncryptTypeDynamicWEP = function()
{
var tableHTML = "";
var staticW = "";
var vm = "";
vm = document.getElementsByName('opmodeWEPStatic')[0];
if (vm.checked)
staticW = vm.value;
if (staticW != "staticWep")
{
var x = document.getElementById('insideEncryptTypeDisplayArea');
x.innerHTML = tableHTML;
}
}
this.insideEncryptTypeWEP = function(myLocation,myRadio)
{
var tableHTML = "";
var staticW = "";
var vm = "";
vm = document.getElementsByName('opmodeWEPStatic')[0];
if (vm.checked)
staticW = vm.value;
if (staticW == "staticWep")
{
var vm;
var locationInput = myLocation;
var phyTypeInput;
var tempIn;
var phyType = "";
var bss = "";
var essId = "";
var amMode = "";
var aChannel = "";
var bgChannel = "";
var encType = "";
var preamble = "";
var rtsThreshold = "";
var txPower = "";
var txPower0 = "";
var txPower1 = "";
var txPower2 = "";
var txPower3 = "";
var txPower4 = "";
var retries = "";
var dtimPeriod = "";
var maxClients = "";
var beaconPeriod = "";
var enableAp = "";
var powerMgmt = "";
var ageOut = "";
var vlanId = "";
var hideSsid = "";
var denyBcast = "";
var preAuth = "";
var aRates = "";
var bgRates = "";
var wep1 = "";
var wep2 = "";
var wep3 = "";
var wep4 = "";
var wepTx = 1;
var wep140 = "";
var wep1128 = "";
var wep240 = "";
var wep2128 = "";
var wep340 = "";
var wep3128 = "";
var wep440 = "";
var wep4128 = "";
var country = "";
var tkipkey = "";
var tkippp = "";
var aeskey = "";
var aespp = "";
var pp = "";
var temp = 0;
var iglobal = Eglobal;
savedValue = new Array();
if (this.isdssid)
{
var myDocKey = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap keys location " + locationInput);
dataNodeKey = null;
if (myDocKey != null)
dataNodeKey = WebUtil.getResult(myDocKey);
if (WebUtil.isError(dataNodeKey))
{
alert("Error accessing the AP information : " +
WebUtil.isError(dataNodeKey));
return ;
}
var n = 1;
if("802.11b/g" == myRadio)
myRadio = "802.11g";
var tableNodeKey = dataNodeKey.childNodes[0];
if((myRadio) && (!tableNodeKey.childNodes[n].childNodes[1].firstChild.nodeValue.match(myRadio)) &&
(tableNodeKey.childNodes.length > 1))
n = 2;
wep1 =
tableNodeKey.childNodes[n].childNodes[2].firstChild.nodeValue;
wep2 =
tableNodeKey.childNodes[n].childNodes[3].firstChild.nodeValue;
wep3 =
tableNodeKey.childNodes[n].childNodes[4].firstChild.nodeValue;
wep4 =
tableNodeKey.childNodes[n].childNodes[5].firstChild.nodeValue;
wepTx =
tableNodeKey.childNodes[n].childNodes[6].firstChild.nodeValue;
if (wep1 == "Needs-Value")
{
wep1 = "";
}
if (wep2 == "Needs-Value")
{
wep2 = "";
}
if (wep3 == "Needs-Value")
{
wep3 = "";
}
if (wep4 == "Needs-Value")
{
wep4 = "";
}
}
else
{
wep1 = Ewep1;
wep2 = Ewep2;
wep3 = Ewep3;
wep4 = Ewep4;
wepTx = Eweptxkey;
if (wep1==null) wep1="";
if (wep2==null) wep2="";
if (wep3==null) wep3="";
if (wep4==null) wep4="";
}
prevEss[prevLength].wep1 = wep1;
prevEss[prevLength].wep2 = wep2;
prevEss[prevLength].wep3 = wep3;
prevEss[prevLength].wep4 = wep4;
prevEss[prevLength].wepTx = wepTx;
if (wep1 == "N/A")
{
wep1 = "";
}
else
{
if (wep1.length == 10)
wep140 = "selected";
else
wep1128 = "selected";
}
if (wep2 == "N/A")
{
wep2 = "";
}
else
{
if (wep2.length == 10)
wep240 = "selected";
else
wep2128 = "selected";
}
if (wep3 == "N/A")
{
wep3 = "";
}
else
{
if (wep3.length == 10)
wep340 = "selected";
else
wep3128 = "selected";
}
if (wep4 == "N/A")
{
wep4 = "";
}
else
{
if (wep4.length == 10)
wep440 = "selected";
else
wep4128 = "selected";
}
var wepTxOne = "";
var wepTxTwo = "";
var wepTxThree = "";
var wepTxFour = "";
if (wepTx == "N/A")
{
wepTx = "";
}
else if (wepTx == 1)
{
wepTxOne = "checked";
}
else if (wepTx == 2)
{
wepTxTwo = "checked";
}
else if (wepTx == 3)
{
wepTxThree = "checked";
}
else if (wepTx == 4)
{
wepTxFour = "checked";
}
var wepOneSelect = "wepOne";
var wepTwoSelect = "wepTwo";
var wepThreeSelect = "wepThree";
var wepFourSelect = "wepFour";
tableHTML += "<br><DIV class=containerheader>";
tableHTML += "<H3 align=\"left\">WEP Keys</H3></DIV>";
tableHTML += "<table class=\"datatable\">";
var ch = (iglobal) ? ' checked ' : '';
if (this.isdssid)
ch += ' style=\"display:none\" ';
var txt = '';
if (myLocation == '0.0.0')
{
if (this.isdssid)
txt = '';
else
txt = 'Inherit from Global Location (' + myLocation + ')';
}
else
{
if (this.isdssid)
txt = '';
else
txt = 'Inherit from Location (' + myLocation + ')';
}
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td><input type='checkbox' class='radiocheckbox' onClick='AccessPoint.onChangeGlobalWep()' name='iglobal' " + ch + ">" + txt + "</td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><th>S. No</th><th>Use as Tx Key</th><th colspan=\"2\">WEP Key</th><th>Size</th></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td>1 </td><td><input type=\"radio\" class=\"radiocheckbox\" name=\"txKey\" value=\"1\" " + wepTxOne + "></td><td colspan=\"2\"><div id='wepKeyOne'><div></td><td><SELECT name=\"wepKeySize1\" onchange=\"AccessPoint.wepKeyValueDisplay(\'" + wep1 + "',\'1')\"><option value=\"40\" " + wep140 + ">10 Hex</option><option value=\"128\" " + wep1128 + ">26 Hex</option></SELECT></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td>2 </td><td><input type=\"radio\" class=\"radiocheckbox\" name=\"txKey\" value=\"2\" " + wepTxTwo + "></td><td colspan=\"2\"><div id='wepKeyTwo'></div></td><td><SELECT name=\"wepKeySize2\" onchange=\"AccessPoint.wepKeyValueDisplay(\'" + wep2 + "',\'2')\"><option value=\"40\" " + wep240 + ">10 Hex</option><option value=\"128\" " + wep2128 + ">26 Hex</option></SELECT></td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td>3 </td><td><input type=\"radio\" class=\"radiocheckbox\" name=\"txKey\" value=\"3\" " + wepTxThree + "></td><td colspan=\"2\"><div id='wepKeyThree'></div></td><td><SELECT name=\"wepKeySize3\" onchange=\"AccessPoint.wepKeyValueDisplay(\'" + wep3 + "',\'3')\"><option value=\"40\" " + wep340 + ">10 Hex</option><option value=\"128\" " + wep3128 + ">26 Hex</option></SELECT></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td>4 </td><td><input type=\"radio\" class=\"radiocheckbox\" name=\"txKey\" value=\"4\" " + wepTxFour + "></td><td colspan=\"2\"><div id='wepKeyFour'></div></td><td><SELECT name=\"wepKeySize4\" onchange=\"AccessPoint.wepKeyValueDisplay(\'" + wep4 + "',\'4')\"><option value=\"40\" " + wep440 + ">10 Hex</option><option value=\"128\" " + wep4128 + ">26 Hex</option></SELECT></td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td></td><td colspan=\"3\">Enter 64-bit WEP keys as 10 hexadecimal digits(0-9, a-f or A-F)</td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td></td><td colspan=\"3\">Enter 128-bit WEP keys as 26 hexadecimal digits(0-9, a-f or A-F)</td></tr>";
tableHTML += "</table></tr>";
}
var x = document.getElementById('insideEncryptTypeDisplayArea');
x.innerHTML = tableHTML;
if (staticW == "staticWep")
{
this.wepKeyValueDisplay(wep1, "1");
this.wepKeyValueDisplay(wep2, "2");
this.wepKeyValueDisplay(wep3, "3");
this.wepKeyValueDisplay(wep4, "4");
}
this.onChangeGlobalWep();
}
this.enableWepKeys = function(val)
{
var key="wepKey1";
vm=document.getElementsByName(key);
if (vm!=null && vm[0]!=null){
if (!val)
{
savedValue[key]=vm[0].value;
vm[0].value="";
} else if (savedValue[key]!=null) {
vm[0].value=savedValue[key];
}
WebUtil.enableTextField(vm[0], val);
}
key="wepKey2";
vm=document.getElementsByName(key);
if (vm!=null && vm[0]!=null){
if (!val)
{
savedValue[key]=vm[0].value;
vm[0].value="";
} else if (savedValue[key]!=null) {
vm[0].value=savedValue[key];
}
WebUtil.enableTextField(vm[0], val);
}
key="wepKey3";
vm=document.getElementsByName(key);
if (vm!=null && vm[0]!=null){
if (!val)
{
savedValue[key]=vm[0].value;
vm[0].value="";
} else if (savedValue[key]!=null) {
vm[0].value=savedValue[key];
}
WebUtil.enableTextField(vm[0], val);
}
key="wepKey4";
vm=document.getElementsByName(key);
if (vm!=null && vm[0]!=null){
if (!val)
{
savedValue[key]=vm[0].value;
vm[0].value="";
} else if (savedValue[key]!=null) {
vm[0].value=savedValue[key];
}
WebUtil.enableTextField(vm[0], val);
}
WebUtil.disableButton("wepKeySize1", !val);
WebUtil.disableButton("wepKeySize2", !val);
WebUtil.disableButton("wepKeySize3", !val);
WebUtil.disableButton("wepKeySize4", !val);
key="txKey";
vm=document.getElementsByName(key);
if (vm!=null){
for (var i=0; i<vm.length; i++) {
if (!val && vm[i].checked)
{
savedValue[key]=i;
vm[i].checked=false;
}
vm[i].disabled=!val;
}
if (val && savedValue[key]!=null)
vm[savedValue[key]].checked=true;
}
}
this.onChangeGlobalWep = function()
{
var vm=document.getElementsByName("iglobal")[0];
if (vm!=null && vm.checked && !this.isdssid)
{
this.enableWepKeys(false);
} else {
this.enableWepKeys(true);
}
}
this.wepKeyValueDisplay = function(wValue, selection)
{
var x;
var wSize;
var table40 = "";
var table128 = "";
var tableHTML = "";
var wepValue = '*********************************';
wepValue = wValue;
if (selection == 1)
{
vm1 = document.getElementsByName('wepKeySize1')[0];
if (vm1.value == null)
{
alert("Enter a valid WEP Key Size.");
return ;
}
wSize = vm1.value;
if (wSize == 40)
tableHTML +=
"<input type=\"password\" name=\"wepKey1\" value=\"" +
wepValue + "\" size=\"30\" maxlength=\"10\">";
else if (wSize == 128)
tableHTML +=
"<input type=\"password\" name=\"wepKey1\" value=\"" +
wepValue + "\" size=\"30\" maxlength=\"26\">";
var x = document.getElementById('wepKeyOne');
x.innerHTML = tableHTML;
}
else if (selection == 2)
{
vm1 = document.getElementsByName('wepKeySize2')[0];
if (vm1.value == null)
{
alert("Enter a valid WEP Key Size.");
return ;
}
wSize = vm1.value;
if (wSize == 40)
tableHTML +=
"<input type=\"password\" name=\"wepKey2\" value=\"" +
wepValue + "\" size=\"30\" maxlength=\"10\">";
else if (wSize == 128)
tableHTML +=
"<input type=\"password\" name=\"wepKey2\" value=\"" +
wepValue + "\" size=\"30\" maxlength=\"26\">";
var x = document.getElementById('wepKeyTwo');
x.innerHTML = tableHTML;
}
else if (selection == 3)
{
vm1 = document.getElementsByName('wepKeySize3')[0];
if (vm1.value == null)
{
alert("Enter a valid WEP Key Size.");
return ;
}
wSize = vm1.value;
if (wSize == 40)
tableHTML +=
"<input type=\"password\" name=\"wepKey3\" value=\"" +
wepValue + "\" size=\"30\" maxlength=\"10\">";
else if (wSize == 128)
tableHTML +=
"<input type=\"password\" name=\"wepKey3\" value=\"" +
wepValue + "\" size=\"30\" maxlength=\"26\">";
var x = document.getElementById('wepKeyThree');
x.innerHTML = tableHTML;
}
else if (selection == 4)
{
vm1 = document.getElementsByName('wepKeySize4')[0];
if (vm1.value == null)
{
alert("Enter a valid WEP Key Size.");
return ;
}
wSize = vm1.value;
if (wSize == 40)
tableHTML +=
"<input type=\"password\" name=\"wepKey4\" value=\"" +
wepValue + "\" size=\"30\" maxlength=\"10\">";
else if (wSize == 128)
tableHTML +=
"<input type=\"password\" name=\"wepKey4\" value=\"" +
wepValue + "\" size=\"30\" maxlength=\"26\">";
var x = document.getElementById('wepKeyFour');
x.innerHTML = tableHTML;
}
}
this.encryptTypeNULL = function()
{
var tableHTML = "";
var x = document.getElementById('encryptTypeDisplayArea');
x.innerHTML = tableHTML;
this.insideEncryptTypeNULL();
}
this.insideEncryptTypeNULL = function()
{
var tableHTML = "";
var x = document.getElementById('insideEncryptTypeDisplayArea');
x.innerHTML = tableHTML;
}
this.encryptTypexSec = function()
{
var tableHTML = "";
var x = document.getElementById('encryptTypeDisplayArea');
x.innerHTML = tableHTML;
this.insideEncryptTypeNULL();
}
this.encryptTypeTKIP = function(encryptType, myLocation, myPhyTypeInput,
isdefaultssid)
{
globalLocation = myLocation;
var tableHTML = "";
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3 align=\"left\">TKIP</H3></DIV>";
tableHTML += "<table class=\"datatable\"><tbody>";
this.isdssid = isdefaultssid;
tableHTML += "<tr class=\"darkrow\" align=\"left\">";
if (encryptType == "staticTkip")
tableHTML +=
"<td><input type=\"radio\" name=\"opmodeTKIP\" value=\"staticTkip\"  class='radiocheckbox' onclick=\"AccessPoint.insideEncryptTypeTKIP(\'" + myLocation + "')\" checked>PSK TKIP&nbsp;<input type=\"radio\" class='radiocheckbox' name=\"opmodeTKIP\" value=\"dynamicTkip\" onclick='AccessPoint.insideEncryptTypeNULL()'>WPA TKIP</td>";
else if (encryptType == "dynamicTkip")
tableHTML +=
"<td><input type=\"radio\" name=\"opmodeTKIP\" value=\"staticTkip\"  class='radiocheckbox' onclick=\"AccessPoint.insideEncryptTypeTKIP(\'" + myLocation + "')\">PSK TKIP&nbsp;<input type=\"radio\" name=\"opmodeTKIP\" class='radiocheckbox' value=\"dynamicTkip\"  onclick='AccessPoint.insideEncryptTypeNULL()' checked>WPA TKIP</td>";
else if ((encryptType == "") || (encryptType.length > 0))
tableHTML +=
"<td><input type=\"radio\" name=\"opmodeTKIP\" value=\"staticTkip\" class='radiocheckbox'   onclick=\"AccessPoint.insideEncryptTypeTKIP(\'" + myLocation + "')\" checked>PSK TKIP&nbsp;<input type=\"radio\" class='radiocheckbox' name=\"opmodeTKIP\" value=\"dynamicTkip\" onclick='AccessPoint.insideEncryptTypeNULL()'>WPA TKIP</td>";
tableHTML += "</tr></tbody></table>";
var x = document.getElementById('encryptTypeDisplayArea');
x.innerHTML = tableHTML;
if (encryptType != "dynamicTkip")
this.insideEncryptTypeTKIP(myLocation, myPhyTypeInput);
}
this.encryptTypeWPA2 = function(encryptType, myLocation, myPhyTypeInput,
isdefaultssid)
{
globalLocation = myLocation;
var tableHTML = "";
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3 align=\"left\">WPA2</H3></DIV>";
tableHTML += "<table class=\"datatable\"><tbody>";
this.isdssid = isdefaultssid;
tableHTML += "<tr class=\"darkrow\" align=\"left\">";
if (encryptType == "wpa2-aes-psk")
tableHTML +=
"<td><input type=\"radio\" name=\"opmodeWPA2\" value=\"wpa2-aes-psk\"  class='radiocheckbox' onclick=\"AccessPoint.insideEncryptTypeWPA2(\'" + myLocation + "')\" checked>PSK AES-CCM&nbsp;<input type=\"radio\" class='radiocheckbox' name=\"opmodeWPA2\" value=\"wpa2-aes\" onclick='AccessPoint.insideEncryptTypeNULL()'>WPA2 AES-CCM</td>";
else if (encryptType == "wpa2-aes")
tableHTML +=
"<td><input type=\"radio\" name=\"opmodeWPA2\" value=\"wpa2-aes-psk\"  class='radiocheckbox' onclick=\"AccessPoint.insideEncryptTypeWPA2(\'" + myLocation + "')\">PSK AES-CCM&nbsp;<input type=\"radio\" name=\"opmodeWPA2\" class='radiocheckbox' value=\"wpa2-aes\"  onclick='AccessPoint.insideEncryptTypeNULL()' checked>WPA2 AES-CCM</td>";
else if ((encryptType == "") || (encryptType.length > 0))
tableHTML +=
"<td><input type=\"radio\" name=\"opmodeWPA2\" value=\"wpa2-aes-psk\" class='radiocheckbox'   onclick=\"AccessPoint.insideEncryptTypeWPA2(\'" + myLocation + "')\" checked>PSK AES-CCM&nbsp;<input type=\"radio\" class='radiocheckbox' name=\"opmodeWPA2\" value=\"wpa2-aes\" onclick='AccessPoint.insideEncryptTypeNULL()'>WPA2 AES-CCM</td>";
tableHTML +=
"</tr><tr><td><input type=\"checkbox\" name=\"pre-auth-box\" class='radiocheckbox'>Enable Pre-authentication</td>";
tableHTML += "</tr></tbody></table>";
var x = document.getElementById('encryptTypeDisplayArea');
x.innerHTML = tableHTML;
if (encryptType != "wpa2-aes")
this.insideEncryptTypeWPA2(myLocation, myPhyTypeInput);
}
this.encryptTypeMixed = function(encryptType, myLocation, myPhyTypeInput,
isdefaultssid)
{
globalLocation = myLocation;
var tableHTML = "";
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3 align=\"left\">Mixed TKIP/AES-CCM</H3></DIV>";
tableHTML += "<table class=\"datatable\"><tbody>";
this.isdssid = isdefaultssid;
tableHTML += "<tr class=\"darkrow\" align=\"left\">";
if (encryptType == "staticTkip,wpa2-aes-psk")
tableHTML +=
"<td><input type=\"radio\" name=\"opmodeMixed\" value=\"staticTkip,wpa2-aes-psk\"  class='radiocheckbox' onclick=\"AccessPoint.insideEncryptTypeMixed(\'" + myLocation + "')\" checked>PSK TKIP/AES-CCM&nbsp;<input type=\"radio\" class='radiocheckbox' name=\"opmodeMixed\" value=\"dynamicTkip,wpa2-aes\" onclick='AccessPoint.insideEncryptTypeNULL()'>WPA/2 TKIP/AES-CCM</td>";
else if (encryptType == "dynamicTkip,wpa2-aes")
tableHTML +=
"<td><input type=\"radio\" name=\"opmodeMixed\" value=\"staticTkip,wpa2-aes-psk\"  class='radiocheckbox' onclick=\"AccessPoint.insideEncryptTypeMixed(\'" + myLocation + "')\">PSK TKIP/AES-CCM&nbsp;<input type=\"radio\" name=\"opmodeMixed\" class='radiocheckbox' value=\"dynamicTkip,wpa2-aes\"  onclick='AccessPoint.insideEncryptTypeNULL()' checked>WPA/2 TKIP/AES-CCM</td>";
else if ((encryptType == "") || (encryptType.length > 0))
tableHTML +=
"<td><input type=\"radio\" name=\"opmodeMixed\" value=\"staticTkip,wpa2-aes-psk\" class='radiocheckbox'   onclick=\"AccessPoint.insideEncryptTypeMixed(\'" + myLocation + "')\" checked>PSK TKIP/AES-CCM&nbsp;<input type=\"radio\" class='radiocheckbox' name=\"opmodeMixed\" value=\"dynamicTkip,wpa2-aes\" onclick='AccessPoint.insideEncryptTypeNULL()'>WPA/2 TKIP/AES-CCM</td>";
tableHTML +=
"</tr><tr><td><input type=\"checkbox\" name=\"pre-auth-box\" class='radiocheckbox'>Enable Pre-authentication</td>";
tableHTML += "</tr></tbody></table>";
var x = document.getElementById('encryptTypeDisplayArea');
x.innerHTML = tableHTML;
if (encryptType != "dynamicTkip,wpa2-aes")
this.insideEncryptTypeMixed(myLocation, myPhyTypeInput);
}
this.insideEncryptTypeTKIP = function(myLocation, myPhyTypeInput)
{
var tableHTML = "";
var tkipkey = "";
var tkippp = "";
var pp = "";
var myPhyType = "";
var temp = 0;
var iglobal = Eglobal;
savedValue = new Array();
if (this.isdssid)
{
var tempPhy = " phy-type ";
if (myPhyTypeInput == "802.11a")
tempPhy += "a";
else
tempPhy += "g";
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap config location " + myLocation + tempPhy );
dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode));
return ;
}
var n = 1;
tableNode = dataNode.childNodes[0];
tkipkey = AccessPoint.getValuePair(tableNode, "WPA Hexkey");
tkippp = AccessPoint.getValuePair(tableNode, "WPA Passphrase");
} else {
tkipkey = Ewpakey;
tkippp = Ewpappkey;
}
prevEss[prevLength].tkipkey = tkipkey;
prevEss[prevLength].tkippp = tkippp;
if (tkipkey == 'N/A')
tkipkey = '';
else
pp = false;
if (tkippp == 'N/A')
tkippp = '';
else
pp = true;
var tkipkey1 =
"******************************************************************************";
var tkippp1 =
"******************************************************************************";
tkipkey1 = tkipkey;
tkippp1 = tkippp;
tableHTML += "<DIV class=genericcontainer id=wlanconfig>";
tableHTML += "<table class=\"datatable\">";
var ch = (iglobal) ? ' checked ' : '';
if (this.isdssid)
ch += ' style=\"display:none\" ';
var txt = '';
if (myLocation == '0.0.0')
{
if (this.isdssid)
txt = '';
else
txt = 'Inherit from Global Location (' + myLocation + ')';
}
else
{
if (this.isdssid)
txt = '';
else
txt = 'Inherit from Location (' + myLocation + ')';
}
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" align=\"left\" class=labelcell colspan='4'><input type='checkbox' class='radiocheckbox' name='iglobal' onClick='AccessPoint.onChangeGlobalTkip()' " + ch + " >" + txt + " </td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" align=\"left\" class=labelcell>PSK TKIP Key/Passphrase</td><td colspan=\"3\" align=\"left\">";
if (tkipkey == null)
tkipkey = '';
if (tkippp == null)
tkippp = '';
if (tkipkey != "")
{
tableHTML +=
"<input type=\"password\" name=\"pskTKIP\" value=\"" +
tkipkey +
"\" size=\"25\" maxlength=\"64\"> &nbsp; Format <SELECT name=\"formatName\" size=\"1\"><option value=\"wpa-hexkey\" selected>Hex</option><option value=\"wpa-passphrase\">PSK Passphrase</option></SELECT>";
}
else if (tkippp != "")
{
tableHTML +=
"<input type=\"password\" name=\"pskTKIP\" value=\"" +
tkippp +
"\" size=\"25\" maxlength=\"64\"> &nbsp; Format <SELECT name=\"formatName\" size=\"1\"><option value=\"wpa-hexkey\">Hex</option><option value=\"wpa-passphrase\" selected>PSK Passphrase</option></SELECT>";
}
else
{
tableHTML +=
"<input type=\"password\" name=\"pskTKIP\" value=\"\" size=\"25\" maxlength=\"64\"> &nbsp; Format <SELECT name=\"formatName\" size=\"1\"><option value=\"wpa-hexkey\">Hex</option><option value=\"wpa-passphrase\">PSK Passphrase</option></SELECT>";
}
tableHTML += "</td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"center\"><td align=\"top\" align=\"center\" class=labelcell colspan=6>The PSK TKIP Hex Key should be a 64 character hexadecimal string</td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"center\"><td align=\"top\" align=\"center\" class=labelcell colspan=6>The PSK TKIP Passphrase should be an ASCII string 8-63 characters in length</td></tr>";
tableHTML += "</table></DIV>";
var x = document.getElementById('insideEncryptTypeDisplayArea');
x.innerHTML = tableHTML;
this.onChangeGlobalTkip();
}
this.enableTkipKeys = function(val)
{
key="pskTKIP";
vm=document.getElementsByName(key);
if (vm!=null && vm[0]!=null){
if (!val)
{
savedValue[key]=vm[0].value;
vm[0].value="";
} else if (savedValue[key]!=null) {
vm[0].value=savedValue[key];
}
WebUtil.enableTextField(vm[0], val);
}
WebUtil.disableButton("formatName", !val);
}
this.onChangeGlobalTkip = function()
{
var vm=document.getElementsByName("iglobal")[0];
if (vm!=null && vm.checked && !this.isdssid)
{
this.enableTkipKeys(false);
} else {
this.enableTkipKeys(true);
}
}
this.insideEncryptTypeWPA2 = function(myLocation, myPhyTypeInput)
{
var tableHTML = "";
var aeskey = "";
var aespp = "";
var pp = "";
var myPhyType = "";
var temp = 0;
var iglobal = Eglobal;
savedValue = new Array();
if (this.isdssid)
{
var tempPhy = " phy-type ";
if (myPhyTypeInput == "802.11a")
tempPhy += "a";
else
tempPhy += "g";
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap config location " + myLocation + tempPhy );
dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode));
return ;
}
var n = 1;
tableNode = dataNode.childNodes[0];
aeskey = AccessPoint.getValuePair(tableNode, "WPA Hexkey");
aespp = AccessPoint.getValuePair(tableNode, "WPA Passphrase");
}
else
{
aeskey = Ewpakey;
aespp = Ewpappkey;
}
prevEss[prevLength].aeskey = aeskey;
prevEss[prevLength].aespp = aespp;
if (aeskey == 'N/A')
aeskey = '';
else
pp = false;
if (aespp == 'N/A')
aespp = '';
else
pp = true;
var aeskey1 =
"******************************************************************************";
var aespp1 =
"******************************************************************************";
aeskey1 = aeskey;
aespp1 = aespp;
tableHTML += "<DIV class=genericcontainer id=wlanconfig>";
tableHTML += "<table class=\"datatable\">";
var ch = (iglobal) ? ' checked ' : '';
if (this.isdssid)
ch += ' style=\"display:none\" ';
var txt = '';
if (myLocation == '0.0.0')
{
if (this.isdssid)
txt = '';
else
txt = 'Inherit from Global Location (' + myLocation + ')';
}
else
{
if (this.isdssid)
txt = '';
else
txt = 'Inherit from Location (' + myLocation + ')';
}
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" align=\"left\" class=labelcell colspan='4'><input type='checkbox' class='radiocheckbox' name='iglobal' onClick='AccessPoint.onChangeGlobalWPA2()' " + ch + " >" + txt + " </td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" align=\"left\" class=labelcell>PSK AES Key/Passphrase</td><td colspan=\"3\" align=\"left\">";
if (aeskey == null)
aeskey = '';
if (aespp == null)
aespp = '';
if (aeskey != "")
{
tableHTML +=
"<input type=\"password\" name=\"pskWPA2\" value=\"" +
aeskey +
"\" size=\"25\" maxlength=\"64\"> &nbsp; Format <SELECT name=\"formatName\" size=\"1\"><option value=\"wpa-hexkey\" selected>Hex</option><option value=\"wpa-passphrase\">PSK Passphrase</option></SELECT>";
}
else if (aespp != "")
{
tableHTML +=
"<input type=\"password\" name=\"pskWPA2\" value=\"" +
aespp +
"\" size=\"25\" maxlength=\"64\"> &nbsp; Format <SELECT name=\"formatName\" size=\"1\"><option value=\"wpa-hexkey\">Hex</option><option value=\"wpa-passphrase\" selected>PSK Passphrase</option></SELECT>";
}
else
{
tableHTML +=
"<input type=\"password\" name=\"pskWPA2\" value=\"\" size=\"25\" maxlength=\"64\"> &nbsp; Format <SELECT name=\"formatName\" size=\"1\"><option value=\"wpa-hexkey\">Hex</option><option value=\"wpa-passphrase\">PSK Passphrase</option></SELECT>";
}
tableHTML += "</td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"center\"><td align=\"top\" align=\"center\" class=labelcell colspan=6>The PSK AES Hex Key should be a 64 character hexadecimal string</td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"center\"><td align=\"top\" align=\"center\" class=labelcell colspan=6>The PSK AES Passphrase should be an ASCII string 8-63 characters in length</td></tr>";
tableHTML += "</table></DIV>";
var x = document.getElementById('insideEncryptTypeDisplayArea');
x.innerHTML = tableHTML;
this.onChangeGlobalWPA2();
}
this.enableWpa2Keys = function(val)
{
key="pskWPA2";
vm=document.getElementsByName(key);
if (vm!=null && vm[0]!=null){
if (!val)
{
savedValue[key]=vm[0].value;
vm[0].value="";
} else if (savedValue[key]!=null) {
vm[0].value=savedValue[key];
}
WebUtil.enableTextField(vm[0], val);
}
WebUtil.disableButton("formatName", !val);
}
this.onChangeGlobalWPA2 = function()
{
var vm=document.getElementsByName("iglobal")[0];
if (vm!=null && vm.checked && !this.isdssid)
{
this.enableWpa2Keys(false);
} else {
this.enableWpa2Keys(true);
}
}
this.insideEncryptTypeMixed = function(myLocation, myPhyTypeInput)
{
var tableHTML = "";
var aeskey = "";
var aespp = "";
var pp = "";
var myPhyType = "";
var temp = 0;
var iglobal = Eglobal;
savedValue = new Array();
if (this.isdssid)
{
var tempPhy = " phy-type ";
if (myPhyTypeInput == "802.11a")
tempPhy += "a";
else
tempPhy += "g";
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap config location " + myLocation + tempPhy );
dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing the AP information : " + WebUtil.isError
(dataNode));
return ;
}
var n = 1;
tableNode = dataNode.childNodes[0];
aeskey = AccessPoint.getValuePair(tableNode, "WPA Hexkey");
aespp = AccessPoint.getValuePair(tableNode, "WPA Passphrase");
}
else
{
aeskey = Ewpakey;
aespp = Ewpappkey;
}
prevEss[prevLength].aeskey = aeskey;
prevEss[prevLength].aespp = aespp;
if (aeskey == 'N/A')
aeskey = '';
else
pp = false;
if (aespp == 'N/A')
aespp = '';
else
pp = true;
var aeskey1 =
"******************************************************************************";
var aespp1 =
"******************************************************************************";
aeskey1 = aeskey;
aespp1 = aespp;
tableHTML += "<DIV class=genericcontainer id=wlanconfig>";
tableHTML += "<table class=\"datatable\">";
var ch = (iglobal) ? ' checked ' : '';
if (this.isdssid)
ch += ' style=\"display:none\" ';
var txt = '';
if (myLocation == '0.0.0')
{
if (this.isdssid)
txt = '';
else
txt = 'Inherit from Global Location (' + myLocation + ')';
}
else
{
if (this.isdssid)
txt = '';
else
txt = 'Inherit from Location (' + myLocation + ')';
}
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" align=\"left\" class=labelcell colspan='4'><input type='checkbox' class='radiocheckbox' name='iglobal' onClick='AccessPoint.onChangeGlobalTKIPWPA2()' " + ch + " >" + txt + " </td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" align=\"left\" class=labelcell>PSK AES Key/Passphrase</td><td colspan=\"3\" align=\"left\">";
if (aeskey == null)
aeskey = '';
if (aespp == null)
aespp = '';
if (aeskey != "")
{
tableHTML +=
"<input type=\"password\" name=\"pskMixed\" value=\"" +
aeskey +
"\" size=\"25\" maxlength=\"64\"> &nbsp; Format <SELECT name=\"formatName\" size=\"1\"><option value=\"wpa-hexkey\" selected>Hex</option><option value=\"wpa-passphrase\">PSK Passphrase</option></SELECT>";
}
else if (aespp != "")
{
tableHTML +=
"<input type=\"password\" name=\"pskMixed\" value=\"" +
aespp +
"\" size=\"25\" maxlength=\"64\"> &nbsp; Format <SELECT name=\"formatName\" size=\"1\"><option value=\"wpa-hexkey\">Hex</option><option value=\"wpa-passphrase\" selected>PSK Passphrase</option></SELECT>";
}
else
{
tableHTML +=
"<input type=\"password\" name=\"pskMixed\" value=\"\" size=\"25\" maxlength=\"64\"> &nbsp; Format <SELECT name=\"formatName\" size=\"1\"><option value=\"wpa-hexkey\">Hex</option><option value=\"wpa-passphrase\">PSK Passphrase</option></SELECT>";
}
tableHTML += "</td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"center\"><td align=\"top\" align=\"center\" class=labelcell colspan=6>The PSK AES Hex Key should be a 64 character hexadecimal string</td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"center\"><td align=\"top\" align=\"center\" class=labelcell colspan=6>The PSK AES Passphrase should be an ASCII string 8-63 characters in length</td></tr>";
tableHTML += "</table></DIV>";
var x = document.getElementById('insideEncryptTypeDisplayArea');
x.innerHTML = tableHTML;
this.onChangeGlobalTKIPWPA2();
}
this.enableTkipWpa2Keys = function(val)
{
key="pskMixed";
vm=document.getElementsByName(key);
if (vm!=null && vm[0]!=null){
if (!val)
{
savedValue[key]=vm[0].value;
vm[0].value="";
} else if (savedValue[key]!=null) {
vm[0].value=savedValue[key];
}
WebUtil.enableTextField(vm[0], val);
}
WebUtil.disableButton("formatName", !val);
}
this.onChangeGlobalTKIPWPA2 = function()
{
var vm=document.getElementsByName("iglobal")[0];
if (vm!=null && vm.checked && !this.isdssid)
{
this.enableTkipWpa2Keys(false);
} else {
this.enableTkipWpa2Keys(true);
}
}
this.essIdCancel = function()
{
return this.sixthScreen();
}
this.appendVirtualAP = function(myLocation, myDisplaySSIDValue)
{
if (myLocation == "")
{
vm = document.getElementsByName('newAPCreateLocation')[0];
if (vm.value == null)
{
alert("Enter a valid Location.");
return ;
}
myLocation = vm.value;
this.validateLocation(myLocation);
newAPLocation = myLocation;
}
this.virtualAPHandler(myLocation, myDisplaySSIDValue, newAPLocation)
;
return ;
}
this.displayNewEssId = function(myLocation)
{
return this.addAPGroupNewEssId();
}
this.displayModifyAPGroupEssId = function(myLocation)
{
return this.modifyAPGroupEssId(myLocation);
}
this.virtualAPHandler = function(myLocation, myDisplaySSIDValue,
newAPLocation)
{
var vm = "";
var vm1 = "";
var vm2 = "";
var virLocation = "";
var virEssId = "";
var virVlanId = "";
var virOpmode = "";
var virOpmodeOne = "";
var virOpmodeTwo = "";
var virPhyType = "";
var wTxKey = "";
var wWepKey1 = "";
var wWepKey2 = "";
var wWepKey3 = "";
var wWepKey4 = "";
var virDenyBcast = "";
var virPreAuth = "";
var virFwdMode = "";
var phyTypeAddendum = "";
var virCmds = new Array();
var virACmds = new Array();
var virGCmds = new Array();
var hssid = null;
var vmpa = null;
var armAssign;
var armClAware;
var armRapAware;
var armVoipAware;
var armScanning;
var armMultiBand;
var armScanTime="";
var armScanInt="";
var vm = document.getElementsByName('hidessid');
if (vm.length > 0)
{
if (vm[0].checked)
hssid = 'enable';
else
hssid = 'disable';
}
var ssidhtml = '';
if (hssid != null)
{
ssidhtml = " hide-ssid " + hssid + " ";
}
var iglobal = true;
var vm = document.getElementsByName('iglobal')[0];
if ((vm != null) && (!vm.checked))
iglobal = false;
virLocation = myLocation;
vm2 = document.getElementsByName('opmode');
if (vm2[0].checked)
virOpmode = vm2[0].value;
else if (vm2[1].checked)
{
virOpmode = vm2[1].value;
vm1 = document.getElementsByName('opmodeWEPDynamic')[0];
if (vm1.checked)
virOpmodeTwo = vm1.value;
vm1 = document.getElementsByName('opmodeWEPStatic')[0];
if (vm1.checked)
{
virOpmodeOne = vm1.value;
vm = document.getElementsByName('txKey');
wTxKey=0;
for (var i=0; i<vm.length; i++)
{
if (vm[i].checked)
{
wTxKey = i+1;
}
}
vm1 = document.getElementsByName('wepKey1')[0];
if (vm1.value == null)
{
alert("Enter a valid WEP KEY.");
return ;
}
wWepKey1 = vm1.value;
vm1 = document.getElementsByName('wepKeySize1')[0];
if (vm1.value == null)
{
alert("Enter a valid WEP Key Size.");
return ;
}
wSize1 = vm1.value;
if (wWepKey1 != "")
{
if (this.validateWepKey(wWepKey1, wSize1) != "true")
{
alert("Enter a Valid Wep Key & Size Combo.");
return ;
}
}
vm1 = document.getElementsByName('wepKey2')[0];
if (vm1.value == null)
{
alert("Enter a valid WEP KEY.");
return ;
}
wWepKey2 = vm1.value;
vm1 = document.getElementsByName('wepKeySize2')[0];
if (vm1.value == null)
{
alert("Enter a valid WEP Key Size.");
return ;
}
wSize2 = vm1.value;
if (wWepKey2 != "")
{
if (this.validateWepKey(wWepKey2, wSize2) != "true")
{
alert("Enter a Valid Wep Key & Size Combo.");
return ;
}
}
vm1 = document.getElementsByName('wepKey3')[0];
if (vm1.value == null)
{
alert("Enter a valid WEP KEY.");
return ;
}
wWepKey3 = vm1.value;
vm1 = document.getElementsByName('wepKeySize3')[0];
if (vm1.value == null)
{
alert("Enter a valid WEP Key Size.");
return ;
}
wSize3 = vm1.value;
if (wWepKey3 != "")
{
if (this.validateWepKey(wWepKey3, wSize3) != "true")
{
alert("Enter a Valid Wep Key & Size Combo.");
return ;
}
}
vm1 = document.getElementsByName('wepKey4')[0];
if (vm1.value == null)
{
alert("Enter a valid WEP KEY.");
return ;
}
wWepKey4 = vm1.value;
vm1 = document.getElementsByName('wepKeySize4')[0];
if (vm1.value == null)
{
alert("Enter a valid WEP Key Size.");
return ;
}
wSize4 = vm1.value;
if (wWepKey4 != "")
{
if (this.validateWepKey(wWepKey4, wSize4) != "true")
{
alert("Enter a Valid Wep Key & Size Combo.");
return ;
}
}
}
}
else if (vm2[2].checked)
{
virOpmode = vm2[2].value;
vm1 = document.getElementsByName('opmodeTKIP');
if (vm1[0].checked)
virOpmodeOne = vm1[0].value;
else if (vm1[1].checked)
virOpmodeTwo = vm1[1].value;
if (virOpmodeOne == "staticTkip")
{
vm = document.getElementsByName('pskTKIP')[0];
if (vm.value == null)
{
alert("Enter a valid Location.");
return ;
}
wPskTkipKey = vm.value;
vm = document.getElementsByName('formatName')[0];
if (vm.value == null)
{
alert("Enter a valid channel number.");
return ;
}
wFormat = vm.value;
if (!iglobal || this.isdssid)
{
if (this.validateWPA(wPskTkipKey, wFormat) != "true")
{
alert("Enter a Valid WPA Key Format");
return ;
}
}
}
}
else if (vm2[3].checked)
{
virOpmode = vm2[3].value;
vm1 = document.getElementsByName('opmodeWPA2');
if (vm1[0].checked)
virOpmodeOne = vm1[0].value;
else if (vm1[1].checked)
virOpmodeTwo = vm1[1].value;
if (virOpmodeOne == "wpa2-aes-psk")
{
vm = document.getElementsByName('pskWPA2')[0];
if (vm.value == null)
{
alert("Enter a valid Location.");
return ;
}
wPskAesKey = vm.value;
vm = document.getElementsByName('formatName')[0];
if (vm.value == null)
{
alert("Enter a valid channel number.");
return ;
}
wFormat = vm.value;
if (!iglobal || this.isdssid)
{
if (this.validateWPA(wPskAesKey, wFormat) != "true")
{
alert("Enter a Valid WPA Key Format");
return ;
}
}
}
vmpa = document.getElementsByName('pre-auth-box')[0];
virPreAuth = vmpa.checked ? "enable" : "disable";
}
else if (vm2[4].checked)
{
virOpmode = vm2[4].value;
vm1 = document.getElementsByName('opmodeMixed');
if (vm1[0].checked)
virOpmodeOne = vm1[0].value;
else if (vm1[1].checked)
virOpmodeTwo = vm1[1].value;
if (virOpmodeOne == "staticTkip,wpa2-aes-psk")
{
vm = document.getElementsByName('pskMixed')[0];
if (vm.value == null)
{
alert("Enter a valid Location.");
return ;
}
wPskAesKey = vm.value;
vm = document.getElementsByName('formatName')[0];
if (vm.value == null)
{
alert("Enter a valid channel number.");
return ;
}
wFormat = vm.value;
if (!iglobal || this.isdssid)
{
if (this.validateWPA(wPskAesKey, wFormat) != "true")
{
alert("Enter a Valid WPA Key Format");
return ;
}
}
}
vmpa = document.getElementsByName('pre-auth-box')[0];
virPreAuth = vmpa.checked ? "enable" : "disable";
}
else if (vm2[5].checked)
{
virOpmode = vm2[5].value;
}
if (virOpmode == "WEP")
{
if ((virOpmodeOne != "staticWep") && (virOpmodeTwo !=
"dynamicWep"))
{
alert(
"Should select at least one encrption type(Static or Dynamic WEP)");
return ;
}
}
vm = document.getElementsByName('phy-type')[0];
if (vm.value == null)
{
alert("Enter a valid .");
return ;
}
virPhyType = vm.value;
vm = document.getElementsByName('denyBroadcast')[0];
if (vm.checked)
{
virDenyBcast = vm.value;
}
else
{
virDenyBcast = "disable";
}
var testDenyBcast = "";
if ((virDenyBcast == "Enable") || (virDenyBcast == "Enabled") ||
(virDenyBcast == "enable"))
testDenyBcast = "enable";
else if ((virDenyBcast == "Disable") || (virDenyBcast == "Disabled")
|| (virDenyBcast == "disable") || (virDenyBcast == ""))
testDenyBcast = "disable";
if (virOpmodeOne == "wpa2-aes-psk" || virOpmodeOne == "wpa2-aes")
{
vm = document.getElementsByName('pre-auth-box')[0];
if (vm.checked)
{
virPreAuth = "enable";
}
else
{
virPreAuth = "disable";
}
var testPreAuth = "";
if ((virPreAuth == "Enable") || (virPreAuth == "Enabled") ||
(virPreAuth == "enable"))
testPreAuth = "enable";
else if ((virPreAuth == "Disable") || (virPreAuth == "Disabled")
|| (virPreAuth == "disable") || (virPreAuth == ""))
testPreAuth = "disable";
}
vm = document.getElementsByName('essIdNew')[0];
if (vm.value == null)
{
alert("Enter a valid ess Id.");
return ;
}
virEssId = vm.value;
if (this.validateEssId(virEssId) == undefined)
{
return ;
}
vm = document.getElementsByName('dtimPeriod')[0];
if (vm.value == null)
{
alert("Enter a valid DTIM Period.");
return ;
}
virDtimPeriod = vm.value;
if (this.validateDtimPeriod(virDtimPeriod) == undefined)
{
return ;
}
if (!modifyGlobalEssidFlag) {
vm = document.getElementsByName('fwdMode')[0];
virFwdMode=vm.options[vm.selectedIndex].value;
} else {
vm = document.getElementsByName('fwdMode')[0];
if (vm.checked)
virFwdMode="bridge";
vm = document.getElementsByName('fwdMode')[1];
if (vm.checked)
virFwdMode="tunnel";
}
if (editEssId == "FALSE")
{
var tempEssId;
var myDoc2 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show virt-ap location 0.0.0");
var dataNode2 = null;
if (myDoc2 != null)
dataNode2 = WebUtil.getResult(myDoc2);
if (WebUtil.isError(dataNode2))
{
alert("Error accessing virtual-AP Locations : " +
WebUtil.isError(dataNode2));
return ;
}
var tableNode2 = dataNode2.childNodes[0];
var m = 0;
for (m = 1; m < tableNode2.childNodes.length; m++)
{
tempEssId =
tableNode2.childNodes[m].childNodes[4].firstChild.nodeValue;
if (tempEssId == virEssId)
{
alert("This \"" + virEssId + "\" already exists.");
return ;
}
}
}
vm = document.getElementsByName('vlan-id')[0];
if (vm.value == null)
{
alert("Enter a valid VLAN ID.");
return ;
}
virVlanId = vm.value;
if (virVlanId == "N/A")
virVlanId = "";
if (this.validateVlanId(virVlanId) == undefined)
{
return ;
}
var myLengthNew = newEssIdArray.length;
newEssIdArray[myLengthNew] = new Object;
newEssIdArray[myLengthNew].essId = virEssId;
newEssIdArray[myLengthNew].phyType = virPhyType;
newEssIdArray[myLengthNew].vlanId = virVlanId;
newEssIdArray[myLengthNew].encryptType = virOpmode;
newEssIdArray[myLengthNew].denyBcast = virDenyBcast;
newEssIdArray[myLengthNew].preAuth = virPreAuth;
newEssIdArray[myLengthNew].myLocation = virLocation;
var globalA = "ap location " + virLocation + " phy-type a "+
" $ ap location " + virLocation + " phy-type a ";
var globalBG = "ap location " + virLocation + " phy-type g "+
" $ ap location " + virLocation + " phy-type g ";
var globalABG = "ap location " + virLocation;
var globalFlag = false;
if ((virPhyType == "global") || (virPhyType == "GL"))
{
globalFlag = true;
}
else
{
phyTypeAddendum += "ap location " + virLocation +
" phy-type " +  virPhyType;
phyTypeAddendum += " $ ap location " + virLocation +
" phy-type " +  virPhyType;
}
var phyTypeChanged=false;
if (prevEss[prevLength].phyType != virPhyType)
{
phyTypeChanged=true;
}
if (modifyGlobalEssidFlag)
{
var encryptTypeChanged=false;
if (virOpmode == "opensystem")
{
cmdStr = " opmode " + virOpmode;
if (prevEss[prevLength].encryptType != virOpmode)
encryptTypeChanged=true;
if (globalFlag)
{
if (encryptTypeChanged || phyTypeChanged)
{
virCmds[virCmds.length] = globalABG + cmdStr;
}
}
else if (encryptTypeChanged || phyTypeChanged) {
virCmds[virCmds.length] = phyTypeAddendum + cmdStr;
}
}
else if (virOpmode == "TKIP")
{
if (virOpmodeOne == "staticTkip")
{
cmdStr = " opmode " + virOpmodeOne;
if (prevEss[prevLength].encryptType != virOpmodeOne)
encryptTypeChanged=true;
if (globalFlag)
{
if (encryptTypeChanged || phyTypeChanged)
{
virCmds[virCmds.length] = globalABG + cmdStr;
}
}
else if (encryptTypeChanged || phyTypeChanged) {
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr;
}
if (iglobal || globalFlag)
{
if (wFormat == "wpa-hexkey")
{
cmdStr = " " + wFormat + " " + wPskTkipKey;
cmdStr2 = " " + wFormat + " ****";
if ((prevEss[prevLength].tkipkey != wPskTkipKey)
|| phyTypeChanged) {
if(globalFlag) {
virCmds[virCmds.length] = globalABG + cmdStr + "@**@" + globalABG + cmdStr2;
}
else {
virCmds[virCmds.length] = phyTypeAddendum + cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
else if (wFormat == "wpa-passphrase")
{
cmdStr = " " + wFormat + " \"" +
WebUtil.fixpasswdCMD(wPskTkipKey) + "\"";
cmdStr2 = " " + wFormat + " \"****\"";
if ((prevEss[prevLength].tkippp != wPskTkipKey)
|| phyTypeChanged)
{
if(globalFlag) {
virCmds[virCmds.length] = globalABG + cmdStr + "@**@" + globalABG + cmdStr2;
} else {
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
}
}
else if (virOpmodeTwo == "dynamicTkip")
{
cmdStr = " opmode " + virOpmodeTwo;
if (prevEss[prevLength].encryptType != virOpmodeTwo)
encryptTypeChanged=true;
if (globalFlag)
{
if (encryptTypeChanged || phyTypeChanged)
{
virCmds[virCmds.length] = globalABG +
cmdStr;
}
}
else if (encryptTypeChanged || phyTypeChanged) {
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr;
}
}
}
else if (virOpmode == "WPA2")
{
if (virOpmodeOne == "wpa2-aes-psk")
{
cmdStr = " opmode " + virOpmodeOne;
if (prevEss[prevLength].encryptType != virOpmodeOne)
encryptTypeChanged=true;
if (globalFlag)
{
if (encryptTypeChanged || phyTypeChanged )
{
virCmds[virCmds.length] = globalABG +
cmdStr
}
}
else if (encryptTypeChanged || phyTypeChanged ) {
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr;
}
if (iglobal || globalFlag)
{
if (wFormat == "wpa-hexkey")
{
cmdStr = " " + wFormat + " " + wPskAesKey;
cmdStr2 = " " + wFormat + " " + wPskAesKey;
if ((prevEss[prevLength].aeskey != wPskAesKey)
|| phyTypeChanged) {
if(globalFlag) {
virCmds[virCmds.length] = globalABG + cmdStr + "@**@" + globalABG + cmdStr2;
} else {
virCmds[virCmds.length] = phyTypeAddendum + cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
else if (wFormat == "wpa-passphrase")
{
cmdStr = " " + wFormat + " \"" +
WebUtil.fixpasswdCMD(wPskAesKey) + "\"";
cmdStr2 = " " + wFormat + " \"****\"";
if ((prevEss[prevLength].aespp != wPskAesKey)
|| phyTypeChanged)
{
if(globalFlag) {
virCmds[virCmds.length] = globalABG + cmdStr + "@**@" + globalABG + cmdStr2;
} else {
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
}
}
else if (virOpmodeTwo == "wpa2-aes")
{
if (prevEss[prevLength].encryptType != virOpmodeTwo)
encryptTypeChanged=true;
if (globalFlag)
{
cmdStr = " opmode " + virOpmodeTwo;
if (encryptTypeChanged || phyTypeChanged)
{
virCmds[virCmds.length] = globalABG +
cmdStr;
}
}
else if (encryptTypeChanged || phyTypeChanged) {
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr;
}
}
cmdStr = " wpa2-preauth " + virPreAuth;
if (!globalFlag)
{
if ((virPreAuth != prevEss[prevLength].preAuth)
|| phyTypeChanged)
{
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr;
}
}
else
{
if ((virPreAuth != prevEss[prevLength].preAuth)
|| phyTypeChanged)
{
virCmds[virCmds.length] = globalABG +
cmdStr;
}
}
}
else if (virOpmode == "Mixed")
{
if (virOpmodeOne == "staticTkip,wpa2-aes-psk")
{
cmdStr = " opmode " + virOpmodeOne;
if (prevEss[prevLength].encryptType != virOpmodeOne)
encryptTypeChanged=true;
if (globalFlag)
{
if (encryptTypeChanged || phyTypeChanged)
{
virCmds[virCmds.length] = globalABG +
cmdStr;
}
}
else if (encryptTypeChanged || phyTypeChanged) {
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr;
}
if (iglobal || globalFlag)
{
if (wFormat == "wpa-hexkey")
{
cmdStr = " " + wFormat + " " + wPskAesKey;
cmdStr2 = " " + wFormat + " ****";
if ((prevEss[prevLength].aeskey != wPskAesKey)
|| phyTypeChanged) {
if(globalFlag) {
virCmds[virCmds.length] = globalABG +
cmdStr + "@**@" + globalABG + cmdStr2;
}
else {
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
else if (wFormat == "wpa-passphrase")
{
cmdStr = " " + wFormat + " \"" +
WebUtil.fixpasswdCMD(wPskAesKey) + "\"";
cmdStr2 = " " + wFormat + " \"****\"";
if ((prevEss[prevLength].aespp != wPskAesKey)
|| phyTypeChanged)
{
if(globalFlag) {
virCmds[virCmds.length] = globalABG +
cmdStr + "@**@" + globalABG + cmdStr2;
}
else {
virCmds[virCmds.length] = phyTypeAddendum + cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
}
}
else if (virOpmodeTwo == "dynamicTkip,wpa2-aes")
{
cmdStr = " opmode " + virOpmodeTwo;
if (prevEss[prevLength].encryptType != virOpmodeTwo)
encryptTypeChanged=true;
if (globalFlag)
{
if (encryptTypeChanged || phyTypeChanged)
{
virCmds[virCmds.length] = globalABG +
cmdStr;
}
}
else if (encryptTypeChanged || phyTypeChanged) {
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr;
}
}
cmdStr = " wpa2-preauth " + virPreAuth;
if (!globalFlag)
{
if ((virPreAuth != prevEss[prevLength].preAuth) ||
phyTypeChanged)
{
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr;
}
}
else
{
if ((virPreAuth != prevEss[prevLength].preAuth) ||
phyTypeChanged)
{
virCmds[virCmds.length] = globalABG +
cmdStr;
}
}
}
else if (virOpmode == "WEP")
{
if ((virOpmodeOne == "staticWep") && (virOpmodeTwo ==
"dynamicWep"))
{
cmdStr = " opmode " + virOpmodeOne + "," +
virOpmodeTwo;
if (prevEss[prevLength].encryptType !=
"staticWep,dynamicWep")
encryptTypeChanged=true;
if (globalFlag)
{
if (encryptTypeChanged || phyTypeChanged)
{
virCmds[virCmds.length] = globalABG +
cmdStr;
}
}
else if (encryptTypeChanged || phyTypeChanged) {
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr;
}
if ((wTxKey > 0) && (wTxKey < 5)) {
cmdStr = " weptxkey " + wTxKey;
if ((prevEss[prevLength].wepTx != wTxKey)
|| phyTypeChanged) {
if(globalFlag || iglobal) {
virCmds[virCmds.length] =
globalABG + cmdStr;
}
if (!globalFlag && !modifyGlobalEssidFlag) {
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr;
}
}
}
if (wWepKey1 != "") {
cmdStr = " wepkey1 " + wWepKey1;
cmdStr2 = " wepkey1 ****";
if ((prevEss[prevLength].wep1 != wWepKey1)||
phyTypeChanged)
{
if(globalFlag || iglobal) {
virCmds[virCmds.length] =
globalABG + cmdStr + "@**@" + globalABG + cmdStr2;
}
if (!globalFlag && !modifyGlobalEssidFlag) {
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
if (wWepKey2 != "") {
cmdStr = " wepkey2 " + wWepKey2;
cmdStr2 = " wepkey2 ****";
if ((prevEss[prevLength].wep2 != wWepKey2)
|| phyTypeChanged)
{
if(globalFlag || iglobal) {
virCmds[virCmds.length] =
globalABG + cmdStr + "@**@" + globalABG + cmdStr2;
}
if (!globalFlag && !modifyGlobalEssidFlag) {
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
if (wWepKey3 != "") {
cmdStr = " wepkey3 " + wWepKey3;
cmdStr2 = " wepkey3 ****";
if ((prevEss[prevLength].wep3 != wWepKey3) ||
phyTypeChanged)
{
if(globalFlag || iglobal) {
virCmds[virCmds.length] =
globalABG + cmdStr + "@**@" + globalABG + cmdStr2;
}
if (!globalFlag && !modifyGlobalEssidFlag) {
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
if (wWepKey4 != "") {
cmdStr = " wepkey4 " + wWepKey4;
cmdStr2 = " wepkey4 ****";
if ((prevEss[prevLength].wep4 != wWepKey4) ||
phyTypeChanged)
{
if(globalFlag || iglobal) {
virCmds[virCmds.length] =
globalABG + cmdStr + "@**@" + globalABG + cmdStr2;
}
if (!globalFlag && !modifyGlobalEssidFlag) {
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
}
else
{
if (virOpmodeOne == "staticWep")
{
cmdStr = " opmode " + virOpmodeOne;
if (prevEss[prevLength].encryptType !=
virOpmodeOne)
encryptTypeChanged=true;
if (globalFlag)
{
if (encryptTypeChanged || phyTypeChanged)
{
virCmds[virCmds.length] = globalABG +
cmdStr;
}
}
else if (encryptTypeChanged || phyTypeChanged)
{
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr;
}
if ((wTxKey > 0) && (wTxKey < 5)) {
cmdStr = " weptxkey " + wTxKey;
if ((prevEss[prevLength].wepTx != wTxKey)
|| phyTypeChanged) {
if(globalFlag || iglobal) {
if(globalFlag)
virCmds[virCmds.length] =
globalABG + cmdStr;
else
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr;
}
if (!globalFlag && !modifyGlobalEssidFlag) {
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr;
}
}
}
if (wWepKey1 != "") {
cmdStr = " wepkey1 " + wWepKey1;
cmdStr2 = " wepkey1 ****";
if ((prevEss[prevLength].wep1 != wWepKey1)
|| phyTypeChanged)
{
if(globalFlag || iglobal) {
if(globalFlag)
virCmds[virCmds.length] =
globalABG + cmdStr + "@**@" + globalABG + cmdStr2;
else
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
if (!globalFlag && !modifyGlobalEssidFlag) {
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
if (wWepKey2 != "") {
cmdStr = " wepkey2 " + wWepKey2;
cmdStr2 = " wepkey2 ****";
if ((prevEss[prevLength].wep2 != wWepKey2)
|| phyTypeChanged)
{
if(globalFlag || iglobal) {
if(globalFlag)
virCmds[virCmds.length] =
globalABG + cmdStr + "@**@" + globalABG + cmdStr2;
else
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
if (!globalFlag && !modifyGlobalEssidFlag) {
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
if (wWepKey3 != "") {
cmdStr = " wepkey3 " + wWepKey3;
cmdStr2 = " wepkey3 ****";
if ((prevEss[prevLength].wep3 != wWepKey3)
|| phyTypeChanged)
{
if(globalFlag || iglobal) {
if(globalFlag)
virCmds[virCmds.length] =
globalABG + cmdStr + "@**@" + globalABG + cmdStr2;
else
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
if (!globalFlag && !modifyGlobalEssidFlag) {
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
if (wWepKey4 != "") {
cmdStr = " wepkey4 " + wWepKey4;
cmdStr2 = " wepkey4 ****";
if ((prevEss[prevLength].wep4 != wWepKey4)
|| phyTypeChanged)
{
if(globalFlag || iglobal) {
if(globalFlag)
virCmds[virCmds.length] =
globalABG + cmdStr + "@**@" + globalABG + cmdStr2;
else
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
if (!globalFlag && !modifyGlobalEssidFlag) {
virCmds[virCmds.length] =phyTypeAddendum +
cmdStr + "@**@" + phyTypeAddendum + cmdStr2;
}
}
}
}
if (virOpmodeTwo == "dynamicWep")
{
cmdStr = " opmode " + virOpmodeTwo;
if (prevEss[prevLength].encryptType !=
virOpmodeTwo)
encryptTypeChanged=true;
if (globalFlag)
{
if (encryptTypeChanged || phyTypeChanged)
{
virCmds[virCmds.length] = globalABG +
cmdStr;
}
}
else if (encryptTypeChanged || phyTypeChanged) {
virCmds[virCmds.length] = phyTypeAddendum +
cmdStr;
}
}
}
}
else if (virOpmode == "xSec")
{
cmdStr= " opmode " + virOpmode;
if (prevEss[prevLength].encryptType != virOpmode)
encryptTypeChanged=true;
if (globalFlag)
{
if (encryptTypeChanged || phyTypeChanged)
{
virCmds[virCmds.length] = globalABG + cmdStr;
}
}
else if (encryptTypeChanged || phyTypeChanged) {
virCmds[virCmds.length] = phyTypeAddendum + cmdStr;
}
}
if (globalFlag)
{
if ((prevEss[prevLength].essId != virEssId) ||
phyTypeChanged)
{
cmdStr = " essid \"" +
WebUtil.fixpasswdCMD(virEssId) + "\"";
virCmds[virCmds.length] = globalABG + cmdStr;
}
if ((prevEss[prevLength].vlanId != virVlanId) ||
phyTypeChanged)
{
cmdStr = " vlan-id " + virVlanId;
virCmds[virCmds.length] = globalABG + cmdStr;
}
if ((prevEss[prevLength].hidessid != hssid) ||
phyTypeChanged)
{
cmdStr = ssidhtml;
virCmds[virCmds.length] = globalABG + cmdStr;
}
if ((prevEss[prevLength].dtimPeriod != virDtimPeriod) ||
phyTypeChanged)
{
cmdStr = " dtim-period " + virDtimPeriod;
virCmds[virCmds.length] = globalABG + cmdStr;
}
if ((prevEss[prevLength].fwdMode != virFwdMode) ||
phyTypeChanged)
{
if (virFwdMode!="") {
cmdStr = " forward-mode2 " + virFwdMode;
virCmds[virCmds.length] = globalABG + cmdStr;
}
}
if ((prevEss[prevLength].denyBcast != testDenyBcast) ||
phyTypeChanged)
{
cmdStr = " deny-bcast " + virDenyBcast;
virCmds[virCmds.length] = globalABG + cmdStr;
}
}
else
{
if ((prevEss[prevLength].essId != virEssId) ||
phyTypeChanged)
virCmds[virCmds.length] = phyTypeAddendum
+ " essid \"" + WebUtil.fixpasswdCMD(virEssId) +
"\"";
if ((prevEss[prevLength].vlanId != virVlanId) ||
phyTypeChanged)
virCmds[virCmds.length] = phyTypeAddendum
+ " vlan-id " + virVlanId;
if ((prevEss[prevLength].dtimPeriod != virDtimPeriod) ||
phyTypeChanged)
virCmds[virCmds.length] = phyTypeAddendum
+ " dtim-period " +
virDtimPeriod;
if ((prevEss[prevLength].fwdMode != virFwdMode) ||
phyTypeChanged)
if (virFwdMode!="") {
virCmds[virCmds.length] = phyTypeAddendum
+ " forward-mode2 " +
virFwdMode;
}
if ((prevEss[prevLength].denyBcast != testDenyBcast) ||
phyTypeChanged)
virCmds[virCmds.length] = phyTypeAddendum
+ " deny-bcast " +
virDenyBcast;
if ((prevEss[prevLength].hidessid != hssid) ||
phyTypeChanged)
{
virCmds[virCmds.length] = phyTypeAddendum
+ " " + ssidhtml;
}
}
if (globalFlag && virCmds.length>0) {
var cmdStrArr=new Array();
cmdStrArr[cmdStrArr.length]="opmode opensystem";
cmdStrArr[cmdStrArr.length]="weptxkey 1";
cmdStrArr[cmdStrArr.length]="wepkey1 0000000000";
cmdStrArr[cmdStrArr.length]="wepkey2 0000000000";
cmdStrArr[cmdStrArr.length]="wepkey3 0000000000";
cmdStrArr[cmdStrArr.length]="wepkey4 0000000000";
cmdStrArr[cmdStrArr.length]="wpa2-preauth disable";
cmdStrArr[cmdStrArr.length]="wpa-hexkey 0000000000000000000000000000000000000000000000000000000000000000";
cmdStrArr[cmdStrArr.length]="wpa-passphrase 00000000";
cmdStrArr[cmdStrArr.length]="essid \"" + WebUtil.fixpasswdCMD(virEssId) + "\"";
cmdStrArr[cmdStrArr.length]="vlan-id " + virVlanId;
cmdStrArr[cmdStrArr.length]= ssidhtml;
cmdStrArr[cmdStrArr.length]="dtim-period " + virDtimPeriod;
cmdStrArr[cmdStrArr.length]="deny-bcast " + virDenyBcast;
for (var i=0; i<cmdStrArr.length; i++) {
virACmds[virACmds.length] = globalA + " no " + cmdStrArr[i];
virGCmds[virGCmds.length] = globalBG + " no " + cmdStrArr[i];
}
}
var cmdPrefix=globalABG;
if (!globalFlag) {
cmdPrefix=phyTypeAddendum;
}
if ((prevEss[prevLength].encryptType.indexOf("staticWep")!=-1)                        && encryptTypeChanged && virOpmodeOne!='staticWep' &&
virOpmodeTwo!='staticWep') {
virCmds[virCmds.length] = cmdPrefix + " no weptxkey 1";
virCmds[virCmds.length] = cmdPrefix + " no wepkey1 0000000000";
virCmds[virCmds.length] = cmdPrefix + " no wepkey2 0000000000";
virCmds[virCmds.length] = cmdPrefix + " no wepkey3 0000000000";
virCmds[virCmds.length] = cmdPrefix + " no wepkey4 0000000000";
}
var prevEncryptType=prevEss[prevLength].encryptType;
if (((prevEncryptType.indexOf("staticTkip")!=-1) ||
(prevEncryptType.indexOf("wpa2-aes-psk")!=-1)) &&
encryptTypeChanged &&
virOpmodeOne.indexOf("staticTkip")==-1 &&
virOpmodeOne.indexOf("wpa2-aes-psk")==-1) {
virCmds[virCmds.length] = cmdPrefix + " no wpa-hexkey 0000000000000000000000000000000000000000000000000000000000000000";
virCmds[virCmds.length] = cmdPrefix + " no wpa-passphrase 00000000";
}
if (prevEncryptType.indexOf("wpa2-aes")!=-1 &&
encryptTypeChanged &&
(virOpmodeTwo.indexOf("wpa2-aes")==-1 &&
virOpmodeOne.indexOf("wpa2-aes")==-1)) {
virCmds[virCmds.length] = cmdPrefix + " no wpa2-preauth disable";
}
}
if (!modifyGlobalEssidFlag)
{
if (virVlanId != "")
{
var opmode = ' opmode';
var opvals = '';
var opvals2 = '';
var keysChanged = false;
if (virOpmode == 'opensystem')
{
opmode += " opensystem";
}
else if (virOpmode == 'WEP')
{
if ((virOpmodeOne == "staticWep") && (virOpmodeTwo ==
"dynamicWep"))
opmode += " staticWep,dynamicWep";
else if (virOpmodeOne == "staticWep")
opmode += " staticWep";
else if (virOpmodeTwo == "dynamicWep")
opmode += " dynamicWep";
if (!iglobal)
{
if (wWepKey1 != "")
{
if (prevEss[prevLength].wep1 != wWepKey1)
{
keysChanged = true;
}
opvals += " wepkey1 " + wWepKey1;
opvals2 += " wepkey1 ****";
}
if (wWepKey2 != "")
{
if (prevEss[prevLength].wep2 != wWepKey2)
{
keysChanged = true;
}
opvals += " wepkey2 " + wWepKey2;
opvals2 += " wepkey2 ****";
}
if (wWepKey3 != "")
{
if (prevEss[prevLength].wep3 != wWepKey3)
{
keysChanged = true;
}
opvals += " wepkey3 " + wWepKey3;
opvals2 += " wepkey3 ****";
}
if (wWepKey4 != "")
{
if (prevEss[prevLength].wep4 != wWepKey4)
{
keysChanged = true;
}
opvals += " wepkey4 " + wWepKey4;
opvals2 += " wepkey4 ****";
}
if ((wTxKey > 0) && (wTxKey < 5))
{
if (prevEss[prevLength].wepTx != wTxKey)
keysChanged = true;
opvals += " weptxkey " + wTxKey;
opvals2 += " weptxkey " + wTxKey;
}
}
}
else if (virOpmode == 'TKIP')
{
if (virOpmodeOne == "staticTkip")
{
opmode += " staticTkip";
if (!iglobal)
{
if (wFormat == "wpa-hexkey")
{
if (prevEss[prevLength].tkipkey !=
wPskTkipKey)
keysChanged = true;
opvals += " " + wFormat + " " + wPskTkipKey;
opvals2 += " " + wFormat + " ****";
}
else if (wFormat == "wpa-passphrase")
{
if (prevEss[prevLength].tkippp !=
wPskTkipKey)
{
keysChanged = true;
}
opvals += " " + wFormat + " \"" +
WebUtil.fixpasswdCMD(wPskTkipKey) + "\"";
opvals2 += " " + wFormat + " ****";
}
}
}
else if (virOpmodeTwo == "dynamicTkip")
opmode += " dynamicTkip";
}
else if (virOpmode == 'WPA2')
{
if (virOpmodeOne == "wpa2-aes-psk")
{
opmode += " wpa2-aes-psk";
if (!iglobal)
{
if (wFormat == "wpa-hexkey")
{
if (prevEss[prevLength].aeskey !=
wPskAesKey)
keysChanged = true;
opvals += " " + wFormat + " " + wPskAesKey;
opvals2 += " " + wFormat + " ****";
}
else if (wFormat == "wpa-passphrase")
{
if (prevEss[prevLength].aespp != wPskAesKey)
{
keysChanged = true;
}
opvals += " " + wFormat + " \"" +
WebUtil.fixpasswdCMD(wPskAesKey) + "\"";
opvals2 += " " + wFormat + " \"****\"";
}
}
}
else if (virOpmodeTwo == "wpa2-aes")
opmode += " wpa2-aes";
}
else if (virOpmode == 'Mixed')
{
if (virOpmodeOne == "staticTkip,wpa2-aes-psk")
{
opmode += " staticTkip,wpa2-aes-psk";
if (!iglobal)
{
if (wFormat == "wpa-hexkey")
{
if (prevEss[prevLength].aeskey !=
wPskAesKey)
keysChanged = true;
opvals += " " + wFormat + " " + wPskAesKey;
opvals2 += " " + wFormat + " ****";
}
else if (wFormat == "wpa-passphrase")
{
if (prevEss[prevLength].aespp != wPskAesKey)
{
keysChanged = true;
}
opvals += " " + wFormat + " \"" +
WebUtil.fixpasswdCMD(wPskAesKey) + "\"";
opvals2 += " " + wFormat + " \"****\"";
}
}
}
else if (virOpmodeTwo == "dynamicTkip,wpa2-aes")
opmode += " dynamicTkip,wpa2-aes";
}
else if (virOpmode == 'xSec')
{
opmode += " xSec";
}
if ((virPhyType == "global") || (virPhyType == "GL"))
{
if ((prevEss[prevLength].essId != virEssId) ||
(prevEss[prevLength].dtimPeriod != virDtimPeriod)
|| (prevEss[prevLength].vlanId != virVlanId) ||
(prevEss[prevLength].encryptType != virOpmode) ||
(prevEss[prevLength].hidessid != hssid) ||
(prevEss[prevLength].denyBcast != testDenyBcast) ||
(prevEss[prevLength].phyType != "global") ||
(prevEss[prevLength].preAuth != virPreAuth) ||
keysChanged)
{
var pa;
if (opmode.match("wpa2"))
{
pa = " wpa2-preauth " + virPreAuth;
}
else
{
pa = "";
}
var cmd = " virtual-ap \"" +
WebUtil.fixpasswdCMD(virEssId) + "\" vlan-id " + virVlanId + opmode +
" deny-bcast " + virDenyBcast + " dtim-period "
+ virDtimPeriod + ssidhtml + opvals + pa;
if (virFwdMode!="") {
cmd += " forward-mode1 " + virFwdMode;
}
var cmd2 = " virtual-ap \"" +
WebUtil.fixpasswdCMD(virEssId) + "\" vlan-id " + virVlanId + opmode +
" deny-bcast " + virDenyBcast + " dtim-period "
+ virDtimPeriod + ssidhtml + opvals2 + pa;
if (virFwdMode!="") {
cmd2 += " forward-mode1 " + virFwdMode;
}
virCmds[virCmds.length] = globalABG + cmd + "@**@" + globalABG + cmd2;
virCmds[virCmds.length] = globalA + " no" + cmd + "@**@" + globalA + " no" + cmd2;
virCmds[virCmds.length] = globalBG + " no" + cmd + "@**@" + globalBG + " no" + cmd2;
}
var tmpKeyStr="";
var tmpKeyStr2="";
if (virOpmode == "TKIP")
{
if (virOpmodeOne == "staticTkip")
{
if (iglobal)
{
if (wPskTkipKey != "")
{
var wPskFlag = "TRUE";
if (wFormat == "wpa-passphrase")
{
if (prevEss[prevLength].tkippp ==
wPskTkipKey)
wPskFlag = "FALSE";
}
else if (wFormat == "wpa-hexkey")
{
if (prevEss[prevLength].tkipkey ==
wPskTkipKey)
wPskFlag = "FALSE";
}
if (wPskFlag == "TRUE") {
var v = WebUtil.fixpasswdCMD(wPskTkipKey);
tmpKeyStr +=
" " + wFormat + " \"" +
v + "\"";
tmpKeyStr2 +=
" " + wFormat + " \"****\"";
virCmds[virCmds.length] = globalABG + tmpKeyStr + "@**@" + globalABG + tmpKeyStr2;
}
}
}
}
}
else if (virOpmode == "WPA2")
{
if (virOpmodeOne == "wpa2-aes-psk")
{
if (iglobal)
{
if (wPskAesKey != "")
{
var wPskFlag = "TRUE";
if (wFormat == "wpa-passphrase")
{
if (prevEss[prevLength].aespp ==
wPskAesKey)
wPskFlag = "FALSE";
}
else if (wFormat == "wpa-hexkey")
{
if (prevEss[prevLength].aeskey ==
wPskAesKey)
wPskFlag = "FALSE";
}
if (wPskFlag == "TRUE") {
var v = WebUtil.fixpasswdCMD(wPskAesKey);
tmpKeyStr +=
" " + wFormat + " \"" +
v + "\"";
tmpKeyStr2 +=
" " + wFormat + " \"****\"";
virCmds[virCmds.length] = globalABG + tmpKeyStr + "@**@" + globalABG + tmpKeyStr2;
}
}
}
}
}
else if (virOpmode == "Mixed")
{
if (virOpmodeOne == "staticTkip,wpa2-aes-psk")
{
if (iglobal)
{
if (wPskAesKey != "")
{
var wPskFlag = "TRUE";
if (wFormat == "wpa-passphrase")
{
if (prevEss[prevLength].aespp ==
wPskAesKey)
wPskFlag = "FALSE";
}
else if (wFormat == "wpa-hexkey")
{
if (prevEss[prevLength].aeskey ==
wPskAesKey)
wPskFlag = "FALSE";
}
if (wPskFlag == "TRUE") {
var v = WebUtil.fixpasswdCMD(wPskAesKey);
tmpKeyStr +=
" " + wFormat + " \"" +
v + "\"";
tmpKeyStr2 +=
" " + wFormat + " \"****\"";
virCmds[virCmds.length] = globalABG + tmpKeyStr + "@**@" + globalABG + tmpKeyStr2;
}
}
}
}
}
else if ((virOpmode == "WEP") && iglobal)
{
if ((wTxKey > 0) && (wTxKey < 5))
if (prevEss[prevLength].wepTx != wTxKey) {
tmpKeyStr = " weptxkey " + wTxKey;
virCmds[virCmds.length] = globalABG + tmpKeyStr;
}
if (wWepKey1 != "")
if (prevEss[prevLength].wep1 != wWepKey1)
{
tmpKeyStr = " wepkey1 " + wWepKey1;
tmpKeyStr2 = " wepkey1 ****";
virCmds[virCmds.length] = globalABG + tmpKeyStr + "@**@" + globalABG + tmpKeyStr2;
}
if (wWepKey2 != "")
if (prevEss[prevLength].wep2 != wWepKey2)
{
tmpKeyStr = " wepkey2 " + wWepKey2;
tmpKeyStr2 = " wepkey2 ****";
virCmds[virCmds.length] = globalABG + tmpKeyStr + "@**@" + globalABG + tmpKeyStr2;
}
if (wWepKey3 != "")
if (prevEss[prevLength].wep3 != wWepKey3)
{
tmpKeyStr = " wepkey3 " + wWepKey3;
tmpKeyStr2 = " wepkey3 ****";
virCmds[virCmds.length] = globalABG + tmpKeyStr + "@**@" + globalABG + tmpKeyStr2;
}
if (wWepKey4 != "")
if (prevEss[prevLength].wep4 != wWepKey4)
{
tmpKeyStr = " wepkey4 " + wWepKey4;
tmpKeyStr2 = " wepkey4 ****";
virCmds[virCmds.length] = globalABG + tmpKeyStr + "@**@" + globalABG + tmpKeyStr2;
}
}
}
else if ((virPhyType == "a") || (virPhyType == "g"))
{
if ((prevEss[prevLength].phyType == "global") ||
(prevEss[prevLength].phyType == "GL"))
{
var noOpmode = "";
if (virOpmode == "TKIP")
{
if (virOpmodeOne == "staticTkip")
{
noOpmode = virOpmodeOne;
}
else if (virOpmodeTwo == "dynamicTkip")
{
noOpmode = virOpmodeTwo;
}
}
else if (virOpmode == "WPA2")
{
if (virOpmodeOne == "wpa2-aes-psk")
{
noOpmode = virOpmodeOne;
}
else if (virOpmodeTwo == "wpa2-aes")
{
noOpmode = virOpmodeTwo;
}
}
else if (virOpmode == "Mixed")
{
if (virOpmodeOne == "staticTkip,wpa2-aes-psk")
{
noOpmode = virOpmodeOne;
}
else if (virOpmodeTwo == "dynamicTkip,wpa2-aes")
{
noOpmode = virOpmodeTwo;
}
}
else if (virOpmode == "WEP")
{
if ((virOpmodeOne == "staticWep") &&
(virOpmodeTwo == "dynamicWep"))
{
noOpmode = "staticWep,dynamicWep";
}
else if (virOpmodeOne == "staticWep")
{
noOpmode = virOpmodeOne;
}
else if (virOpmodeTwo == "dynamicWep")
{
noOpmode = virOpmodeTwo;
}
}
else
{
noOpmode = virOpmode;
}
}
var pa;
if ((prevEss[prevLength].essId != virEssId) ||
(prevEss[prevLength].vlanId != virVlanId) ||
(prevEss[prevLength].dtimPeriod != virDtimPeriod)
|| (prevEss[prevLength].encryptType != virOpmode)
|| (prevEss[prevLength].hidessid != hssid) ||
(prevEss[prevLength].denyBcast != testDenyBcast) ||
(prevEss[prevLength].phyType != virPhyType) ||
(prevEss[prevLength].preAuth != virPreAuth))
{
if (opmode.match("wpa2"))
{
pa = " wpa2-preauth " + virPreAuth;
}
else
{
pa = "";
}
virCmds[virCmds.length] = phyTypeAddendum +
" virtual-ap \"" + WebUtil.fixpasswdCMD(virEssId) + "\" vlan-id " +
virVlanId + opmode + " deny-bcast " +
virDenyBcast
+ " dtim-period " + virDtimPeriod
+ ssidhtml + opvals + pa + "@**@" +
phyTypeAddendum + " virtual-ap \"" + WebUtil.fixpasswdCMD(virEssId) + "\" vlan-id " + virVlanId + opmode + " deny-bcast " + virDenyBcast + " dtim-period " + virDtimPeriod + ssidhtml + opvals2 + pa;
if (virFwdMode!="") {
virCmds[virCmds.length-1] += " forward-mode1 " + virFwdMode;
}
}
var opsval="";
if (virOpmode == "TKIP")
{
if ((virOpmodeOne == "staticTkip") && iglobal)
{
if (wPskTkipKey != "")
{
var wPskFlag = "TRUE";
if (wFormat == "wpa-passphrase")
{
if (prevEss[prevLength].tkippp ==
wPskTkipKey)
wPskFlag = "FALSE";
}
else if (wFormat == "wpa-hexkey")
{
if (prevEss[prevLength].tkipkey ==
wPskTkipKey)
wPskFlag = "FALSE";
}
if (wPskFlag == "TRUE") {
var v = WebUtil.fixpasswdCMD(wPskTkipKey);
opsval +=
" " + wFormat + " \"" + v +
"\"";
opsval2 += " " + wFormat + " \"****\"";
}
}
}
}
else if (virOpmode == "WPA2")
{
if ((virOpmodeOne == "wpa2-aes-psk") && iglobal)
{
virCmds[virCmds.length] = globalABG;
if (wPskAesKey != "")
{
var z;
var wPskFlag = "TRUE";
if (wFormat == "wpa-passphrase")
{
if (prevEss[prevLength].aespp ==
wPskAesKey)
wPskFlag = "FALSE";
}
else if (wFormat == "wpa-hexkey")
{
if (prevEss[prevLength].aeskey ==
wPskAesKey)
wPskFlag = "FALSE";
}
if (wPskFlag == "TRUE") {
var v = WebUtil.fixpasswdCMD(wPskAesKey);
opsval +=
" " + wFormat + " \"" + v +
"\"";
opsval2 += " " + wFormat + " \"****\"";
}
}
}
}
else if (virOpmode == "Mixed")
{
if ((virOpmodeOne == "staticTkip,wpa2-aes-psk")
&& iglobal)
{
if (wPskAesKey != "")
{
var z;
var wPskFlag = "TRUE";
if (wFormat == "wpa-passphrase")
{
if (prevEss[prevLength].aespp ==
wPskAesKey)
wPskFlag = "FALSE";
}
else if (wFormat == "wpa-hexkey")
{
if (prevEss[prevLength].aeskey ==
wPskAesKey)
wPskFlag = "FALSE";
}
if (wPskFlag == "TRUE") {
var v = WebUtil.fixpasswdCMD(wPskAesKey);
opsval +=
" " + wFormat + " \"" + v +
"\"";
opsval2 += " " + wFormat + " \"****\"";
}
}
}
}
else if ((virOpmode == "WEP") && iglobal)
{
if ((wTxKey > 0) && (wTxKey < 5))
if (prevEss[prevLength].wepTx != wTxKey)
virCmds[virCmds.length] = globalABG +
" weptxkey " + wTxKey;
if (wWepKey1 != "")
if (prevEss[prevLength].wep1 != wWepKey1)
{
virCmds[virCmds.length] = globalABG +
" wepkey1 " + wWepKey1 + "@**@" + globalABG + " wepkey1 ****";
}
if (wWepKey2 != "")
if (prevEss[prevLength].wep2 != wWepKey2)
{
virCmds[virCmds.length] = globalABG +
" wepkey2 " + wWepKey2 + "@**@" + globalABG + " wepkey2 ****";
}
if (wWepKey3 != "")
if (prevEss[prevLength].wep3 != wWepKey3)
{
virCmds[virCmds.length] = globalABG +
" wepkey3 " + wWepKey3 + "@**@" + globalABG + " wepkey3 ****";
}
if (wWepKey4 != "")
if (prevEss[prevLength].wep4 != wWepKey4)
{
virCmds[virCmds.length] = globalABG +
" wepkey4 " + wWepKey4 + "@**@" + globalABG + " wepkey4 ****";
}
}
if (opsval.length > 0) {
virCmds[virCmds.length] = phyTypeAddendum + opsval + "@**@"+ phyTypeAddendum + opsval2;
virCmds[virCmds.length] = phyTypeAddendum + pa;
}
}
}
}
if ((virPhyType == "global") || (virPhyType == "GL"))
{
virCmds=virCmds.concat(virACmds,virGCmds);
}
globalFlag = false;
if (globalCommandsFlag == "FALSE")
{
var myTemp = 0;
for (myTemp = 0; myTemp < virCmds.length; myTemp++)
{
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?" + virCmds[myTemp]);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error while adding ESSID's to location 0.0.0 : "
+ WebUtil.isError(dataNode));
msgFlag = false;
}
}
if (virOpmode == "TKIP" || virOpmode == "WPA2"
|| virOpmode == "Mixed")
{
if (virOpmodeTwo == "dynamicTkip" || virOpmodeTwo ==
"wpa2-aes" || virOpmodeTwo == "dynamicTkip,wpa2-aes")
{
dot1xenabled = this.check8021xStatus();
}
else
{
dot1xenabled = true;
}
}
else
{
dot1xenabled = true;
}
if (dot1xenabled)
{
if (msgFlag == "NULL")
msgFlag = true;
msgFlagCount = 1;
modifyGlobalEssidFlag = false;
editEssId == "";
if (myDisplaySSIDValue == "OK")
{
if (virLocation == "0.0.0")
{
location = this.URL + "NetworkSSID&loc=virLocation";
}
else
{
if (myLocation != newAPLocation)
{
this.displayModifyAPGroupEssId(myLocation);
}
else
{
this.displayNewEssId(myLocation);
}
}
}
else if (myDisplaySSIDValue == "addSSID")
{
AccessPoint.cmdStatus();
}
}
}
if (globalCommandsFlag == "TRUE")
{
globalCommands = virCmds;
globalCommandsFlag = "FALSE";
}
}
this.check8021xStatus = function()
{
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show aaa dot1x");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing the Value Pair: " + WebUtil.isError
(dataNode));
WebUtil.stopWait();
return true;
}
var testValue = dataNode.childNodes[1].firstChild.nodeValue;
var enabled = (testValue.indexOf('Enabled') !=  - 1) ? true : false;
if (!enabled)
{
var vm = WebUtil.show("dot1xstatus", false);
if (!vm)
return true;
var s =
"<font color=red size='2'>802.1x has to be enabled on the switch for WPA TKIP or WPA2 AES.</font>&nbsp";
s +=
" <input type=\"button\" name=\"\" value=\"Enable 802.1x\" class=\"button\" " + WebUtil.isMaster() + " align=\"right\" onclick=\"AccessPoint.redirect8021x()\">";
vm.innerHTML = s;
WebUtil.show("dot1xstatus", true);
return false;
}
return true;
}
this.redirect8021x = function()
{
var url = ArciHelper.buildFullUrl(window.location.hostname,
"/screens/switch/config_sec_authmethods.html");
location.href = url;
}
this.displayEssId = function(myLocation)
{
return this.sixthScreen();
}
this.deleteEssId = function(myLocation, myPhyType, myEssId, myOpmode,
myVlan)
{
myEssId = unescape(myEssId);
if (!confirm("Are you sure you want to delete the SSID " + myEssId
+ "?"))
return ;
var cmd = new Array();
if (myPhyType == "802.11a/b/g")
{
cmd[cmd.length] = "ap location " + myLocation +
" no virtual-ap \"" + WebUtil.fixpasswdCMD(myEssId) + "\" vlan-id " + myVlan +
" opmode " + myOpmode;
}
if (myPhyType == "802.11a" || myPhyType == "802.11a/b/g")
cmd[cmd.length] = "ap location " + myLocation +
" phy-type a $ ap location " + myLocation +
" phy-type a no virtual-ap \"" +
WebUtil.fixpasswdCMD(myEssId) + "\" vlan-id " +
myVlan + " opmode " + myOpmode;
if (myPhyType == "802.11g" || myPhyType == "802.11a/b/g")
cmd[cmd.length] = "ap location " + myLocation +
" phy-type g $ ap location " + myLocation +
" phy-type g no virtual-ap \"" +
WebUtil.fixpasswdCMD(myEssId) + "\" vlan-id " +
myVlan + " opmode " + myOpmode;
for (myTemp = 0; myTemp < cmd.length; myTemp++)
{
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?"
+ cmd[myTemp]);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error adding 802.11a : " + WebUtil.isError(dataNode))
;
}
}
if (myLocation == "0.0.0")
{
this.seventhScreen();
}
else
{
if (myLocation != newAPLocation)
this.displayModifyAPGroupEssId(myLocation);
else
this.displayNewEssId(myLocation);
}
}
}
AccessPoint = new AccessPoint();
