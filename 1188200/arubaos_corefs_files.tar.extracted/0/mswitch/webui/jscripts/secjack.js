if (typeof(__secjack__js_included__) == "undefined")
{
__secjack__js_included__ = true;
function SecJack()
{
var vlist = new Array();
var pagenum = 0;
var vlans = "";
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
var negMsg = "Configuration changes were NOT successful";
var msgFlag = "NULL";
var msgFlagCount = 0;
var prevGen;
var isdssid;
var dot1xenabled = false;
var oldportmode = "";
var oldtrusted = "";
var oldtunmode = "";
var vevlan = "";
var vlan = "";
var vlans = "";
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
this.start= 0;
this.advancedPageSize= 10;
this.totalLocations= 0;
this.modeId = "";
this.tunMode = "";
this.vlan = "";
this.vlans = "";
this.trusted = "";
this.URL = "/screens/switch/config_sec_jack.html?mode=";
this.makeEditableVlanFields1 = function()
{
if (document.getElementsByName('vlans1')[0].checked)
{
document.getElementsByName('allowVLANs1')[0].disabled = true
document.getElementsByName('disallowVLANs1')[0].disabled =
true;
document.getElementsByName('addvlanbtn4')[0].disabled = true;
document.getElementsByName('selectvlans4')[0].disabled = true;
document.getElementsByName('addvlanbtn5')[0].disabled = true;
document.getElementsByName('selectvlans5')[0].disabled = true;
}
else
{
document.getElementsByName('allowVLANs1')[0].disabled = false;
document.getElementsByName('disallowVLANs1')[0].disabled =
false;
document.getElementsByName('addvlanbtn4')[0].disabled = false;
document.getElementsByName('selectvlans4')[0].disabled = false;
document.getElementsByName('addvlanbtn5')[0].disabled = false;
document.getElementsByName('selectvlans5')[0].disabled = false;
}
}
this.addNativeVlan = function()
{
var vlist = document.getElementsByName('selectnativevlan')[0];
for (var i = 0; i < vlist.options.length; i++)
{
if (vlist.options[i].selected)
{
var vlan = vlist.options[i].value;
document.getElementsByName('nativeVLAN')[0].value = vlan;
}
}
}
this.addVlan1 = function()
{
var vlist = document.getElementsByName('selectvlans1')[0];
for (var i = 0; i < vlist.options.length; i++)
{
if (vlist.options[i].selected)
{
var vlan = vlist.options[i].value;
document.getElementsByName('vlantext1')[0].value = vlan;
}
}
}
this.addVlan4 = function()
{
var vlist = document.getElementsByName('selectvlans4')[0];
for (var i = 0; i < vlist.options.length; i++)
{
if (vlist.options[i].selected)
{
var vlan = JsspCore.trim(vlist.options[i].value);
if (document.getElementsByName('allowVLANs1')[0].value !=
"")
{
document.getElementsByName('allowVLANs1')[0].value +=
"," + vlan;
}
else
{
document.getElementsByName('allowVLANs1')[0].value =
vlan;
}
}
}
}
this.addVlan5 = function()
{
var vlist = document.getElementsByName('selectvlans5')[0];
for (var i = 0; i < vlist.options.length; i++)
{
if (vlist.options[i].selected)
{
var vlan = JsspCore.trim(vlist.options[i].value);
if (document.getElementsByName('disallowVLANs1')[0].value
!= "")
{
document.getElementsByName('disallowVLANs1')[0].value
+= "," + vlan;
}
else
{
document.getElementsByName('disallowVLANs1')[0].value =
vlan;
}
}
}
}
this.checkMode = function()
{
var q = new JsxwQuery();
var mode = q.getValue("mode");
var st = q.getValue("start");
if(st)
this.start= st;
switch (mode)
{
case "EditSjack":
SecJack.modifySjack(q.getValue('loc'));
break;
default:
SecJack.getAdvancedHTML();
break;
}
}
this.getVlanForConfig = function(mode)
{
var execCommand1 = "?show vlan";
this.xDocsvln = WebUtil.execXml(WebUtil.execCommandContextXml +
execCommand1);
var dataNode1 = null;
if (this.xDocsvln != null)
dataNode1 = WebUtil.getResult(this.xDocsvln);
if (WebUtil.isError(dataNode1))
{
return ;
}
var tableNode = dataNode1.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
var vlan =
tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
vlist[n - 1] = vlan;
}
function isChecked(m, v)
{
if(m == "allVLANs" && v == "ALL")
return "checked ";
if(m == "allowedVLANs" && v != "ALL")
return "checked ";
return "";
}
if (mode == "trunk")
{
var vm = document.getElementsByName('pmode-a')[0];
vm.checked = false;
vm = document.getElementsByName('pmode-t')[0];
vm.checked = true;
}
else
{
var vm = document.getElementsByName('pmode-a')[0];
vm.checked = true;
vm = document.getElementsByName('pmode-t')[0];
vm.checked = false;
}
var tableHTML = "";
if (document.getElementsByName('pmode-a')[0].checked)
{
tableHTML +=
"<table><tr><td align='left'><input type='text' name='vlantext1' size='10' value ="+this.vlan+">   <input type=\"button\" name=\"addvlanbtn\" value=\"<--\" class=\"button\" onclick=\"SecJack.addVlan1()\"> <select name='selectvlans1' onClick = ''>";
for (var k = 0; k < vlist.length; k++)
tableHTML += "<OPTION value= \"" + vlist[k] + "\">" +
vlist[k] + "</OPTION>";
tableHTML += "</select></td></tr></table>";
}
else
{
tableHTML += "<table>";
tableHTML +=
"<tr><td colspan='1' align='left'>Native VLAN   <input type=\"text\" size='10' name='nativeVLAN' value="+this.vlan+"><input type=\"button\" name=\"nativevlanbtn\" value=\"<--\" class=\"button\" onclick=\"SecJack.addNativeVlan()\"> <select name='selectnativevlan' onClick = ''>";
for (var k = 0; k < vlist.length; k++)
tableHTML += "<OPTION value= \"" + vlist[k] + "\">" +
vlist[k] + "</OPTION>";
tableHTML += "</select></td></tr>";
tableHTML +=
"<tr><td colspan='2' align='left'><input type=\"radio\" name=\"vlans1\" value='allVLANs' "+isChecked("allVLANs", this.vlans)+"onClick='SecJack.makeEditableVlanFields1()'>Allow All VLANs</td></tr>";
tableHTML +=
"<tr><td align='left'><input type=\"radio\" name=\"vlans1\" value='allowedVLANs' "+isChecked("allowedVLANs", this.vlans)+"onClick='SecJack.makeEditableVlanFields1()'>Allowed VLAN list</td><tr>";
var avlans = ("ALL" != this.vlans)? this.vlans : "";
var disabled= (isChecked("allowedVLANs", this.vlans).match("checked"))? "" : "disabled";
tableHTML +=
"<tr><td colspan='1' align='left'>Allowed VLANs<input type=\"text\" size='10' name='allowVLANs1' value=\""+avlans+"\" "+disabled+"><input type=\"button\" name=\"addvlanbtn4\" value=\"<--\" class=\"button\" onclick=\"SecJack.addVlan4()\" "+disabled+"> <select name='selectvlans4' onClick = '' "+disabled+">";
for (var k = 0; k < vlist.length; k++)
tableHTML += "<OPTION value= \"" + vlist[k] + "\">" +
vlist[k] + "</OPTION>";
tableHTML += "</select></td></tr>";
tableHTML +=
"<tr><td colspan='1' align='left'>Disallowed VLANs<input type=\"text\" size='10' name='disallowVLANs1' "+disabled+"><input type=\"button\" name=\"addvlanbtn5\" value=\"<--\" class=\"button\" onclick=\"SecJack.addVlan5()\" "+disabled+"> <select name='selectvlans5' onClick = '' "+disabled+">";
for (var k = 0; k < vlist.length; k++)
tableHTML += "<OPTION value= \"" + vlist[k] + "\">" +
vlist[k] + "</OPTION>";
tableHTML += "</select></td></tr></table>";
}
var det = document.getElementById('getvlan1');
det.innerHTML = tableHTML;
this.vlans = "";
}
this.modifyAPLocationHeaderHTML = function(option, myLocation)
{
var tableHTML = "";
var choiceWLAN = "";
var choice11A = "";
var choice11BG = "";
var choiceESS = "";
var choiceGEN = "";
return tableHTML;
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
+ "AdvancedSSID&loc=" + myLocation + "\">SSID</A>";
tableHTML += "<LI id=nav-2><A " + choice11BG + "href=\"" + this.URL
+ "AdvancedBG&loc=" + myLocation + "\">802.11b/g</A>";
tableHTML += "<LI id=nav-3><A " + choice11A + "href=\"" + this.URL
+ "AdvancedA&loc=" + myLocation + "\">802.11a</A>";
tableHTML += "<LI id=nav-4><A " + choiceGEN + "href=\"" + this.URL
+ "AdvancedGeneral&loc=" + myLocation + "\">General</A>";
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
this.getAdvancedHTML = function(start)
{
var q = new JsxwQuery();
var smode =  q.getValue("start");
if(smode)
this.start = parseInt(smode);
if(null != start)
this.start= start;
ArciNavList.setActive("SecJack");
var html = "";
html += this.thirdScreen();
WebUtil.stopWait();
return html;
}
this.thirdScreen = function()
{
var tableHTML = "";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>Switch > </em> Secure Access</H2>";
tableHTML += "<DIV class=genericcontainer id=aplocations>";
tableHTML += "<table class=\"datatable\"><tbody>";
tableHTML +=
"<tr><th>Location</th><th>Ethernet Port Mode</th><th>Tunnel Mode</th><th>Trusted</th><th>Access/Native VLAN<th>Trunk Mode Allowed VLANs</th><th>Action</th></tr>";
tableHTML += this.apGroups();
tableHTML += "</tbody></table>";
tableHTML += "<br><div id=\"displayAddAPGroupArea\">";
tableHTML +=
"<table><tr align=\"right\"><td colspan=\"5\"><div align=\"left\"><input type=\"button\" name=\"Add\"  " + WebUtil.isMaster() + " value=\"Add\" class=\"button\" onclick=\"SecJack.addNewLocation()\" align=\"left\"></td></tr></table>";
tableHTML += "<div id='commandStatus'></div>";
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
"<tr align=\"left\"><td colspan=\"6\"><div align=\"left\"><input type=\"button\" name=\"Add\" value=\"Add\"  " + WebUtil.isMaster() + " class=\"button\" onclick=\"SecJack.addNewLocationHandler()\" align=\"left\">&nbsp;<input type=\"button\" name=\"Cancel\"  " + WebUtil.isMaster() + " value=\"Cancel\" class=\"button\" onclick=\"SecJack.displayAPGroups()\" align=\"left\"></td></tr>";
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
"?show ap locations page 10 start "+this.start+" unique");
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
return;
}
location = this.URL + "EditSjack&loc=" + wLocation+"&start="+this.start;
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
tableHTML += "<DIV id=sectioncontent class=genericcontainer`>";
}
else
{
tableHTML += "<DIV id=titlenbuttons>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>WLAN > Advanced > </em> General (" + myLocation + ")</H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"location='" + this.URL + "Advanced'\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<DIV id=tabscontainer>";
tableHTML += this.modifyAPLocationHeaderHTML("gen", myLocation);
tableHTML += "<DIV class=genericcontainer id=sectioncontent>";
}
tableHTML += "<table><tr><td>";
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
var lmsIP = SecJack.getValuePair(tableNode, "LMS IP");
var rfBand = SecJack.getValuePair(tableNode, "RF-Band");
var timerange = SecJack.getValuePair(tableNode,
"Deny Time Range");
var lmsIPval = "";
if ((lmsIP == "N/A") || (lmsIP == "0.0.0.0"))
lmsIPval = "";
else
lmsIPval = lmsIP;
prevGen[prevLength].lmsIP = lmsIPval;
prevGen[prevLength].rfBand = rfBand;
prevGen[prevLength].timerange = timerange;
if (!restAllParamFlag)
{
lmsIPval = generalInfo.bgLmsIP;
}
tableHTML += "<table class=\"datatable\">";
tableHTML += "<tr><table class=\"datatable\">";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>LMS IP </td><td><input type=\"text\" name=\"lmsIP\"  " + WebUtil.isMaster() + " value=\'" + lmsIPval + "'></td></tr>";
tableHTML += "</table><td></tr>";
tableHTML += "<tr><td><table class='datatable'>";
if (rfBand == "a")
tableHTML +=
"<tr align='left'> <td class='labelcell'>RF Band </td> <td> <select name='rfband' size='1' > <option> </option> <option value='a' selected>  a </option> <option value='g'> g</option></select></td> </tr>";
else if (rfBand == "g")
tableHTML +=
"<tr align='left'> <td class='labelcell'>RF Band </td> <td> <select name='rfband' size='1' ><option> </option> <option value='a'>  a </option> <option value='g' selected> g</option></select></td> </tr>";
else
tableHTML +=
"<tr align='left'> <td class='labelcell'>RF Band </td> <td> <select name='rfband' size='1' ><option> </option> <option value='a'>  a </option> <option value='g'> g</option></select></td> </tr>";
tableHTML += "</table></td></tr>";
tableHTML += "<tr><td><table class='datatable'>";
tableHTML +=
"<tr align='left'> <td class='labelcell'>Disable Radio For Time Range</td> <td> <select name='trange' size='1' ><option value='' selected> </option>";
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
tableHTML += "</table></td></tr>";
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
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Host Name</td><td><input type=\"text\" name=\"snmpHostname\" maxlength=128 value=\'" + hostname + "'></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>System Location</td><td><input type=\"text\" name=\"snmpLocation\" maxlength=128 value=\'" + sysLocation + "'></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>System Contact</td><td><input type=\"text\" name=\"snmpContact\" value=\'" + sysContact + "'></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Enable SNMP Traps</td><td><input type=\"checkbox\" class=\"radiocheckbox\" name=\"snmpTrap\" value=\"enable\" align=\"left\" " + trapCheck + "></td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td align=\"top\" class=labelcell>Communities</td><td><div id='communitiesList'></div></td></tr>";
tableHTML += "</tbody></table></td></tr>";
tableHTML +=
"<tr><td><div class='containerheader' align='left'><h3>Trap Receivers</h3></div></td></tr>";
tableHTML += "<tr><td><div id=\"snmpServerTable\"></div></tr>";
tableHTML += "</table></td></tr>";
tableHTML +=
"<tr><td><div class='containerheader' align='left'><h3>SNMPV3 Users</h3></div></td></tr>";
tableHTML += "<tr><td><div id=\"snmpUserTable\"></div></tr>";
tableHTML += "</table></td></tr>";
tableHTML += "<tr><td><div id=\"togglecommands\">";
tableHTML +=
"<div id='commands-container' class='genericcontainer'>";
tableHTML +=
"<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"SecJack.toggleCommands(this, \'" + myLocation + "', \'GEN');\">View Commands</a></div>";
tableHTML += "<div id=\"commands\"></div>";
tableHTML += "</div>";
tableHTML += "</div>";
tableHTML += "<div id='commandStatus'></div></td></tr></table>";
tableHTML +=
"<table><tr align=\"right\"><td><input type=\"button\"  " +
WebUtil.isMaster() +
" name=\"\" value=\"Apply\" class=\"button\" onclick=\"SecJack.genHandler(\'" + myLocation + "', 'OK')\"> &nbsp;";
tableHTML += "<input type=\"button\" name=\"11bg\"  " +
WebUtil.isMaster() +
" value=\"Clear\" class=\"button\" onclick=\"SecJack.globalGeneral(\'" + myLocation + "')\"></td></tr></table>";
tableHTML += "</DIV></DIV>";
var v = WebUtil.show('displayArea', true);
v.innerHTML = tableHTML;
SecJack.cmdStatus();
}
this.modifySjack = function(locationInput)
{
newAPLocation = "";
var tableHTML = "";
tableHTML += "<DIV id=titlenbuttons>";
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>Switch > Secure Access > </em>Location (" + locationInput + ")</H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"location='" + this.URL + "Advanced&start="+this.start+"'\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<DIV id=tabscontainer>";
tableHTML += this.modifyAPLocationHeaderHTML("ess", locationInput);
tableHTML += "<DIV id=tabcontentscontainer>";
tableHTML += "<DIV class=genericcontainer id=essidconfig>";
tableHTML += this.secjackparms(locationInput);
tableHTML += "<div id='insideDisplayAPGroupArea'>";
tableHTML += "</div>";
tableHTML += "</div></div>";
tableHTML += "<DIV id=\"virtualAP\"></DIV>";
tableHTML += "<DIV id=\"displayAreaWlanEssid\"></DIV>";
tableHTML += "</DIV></DIV>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
SecJack.fill_sec_jack(locationInput);
vm = document.getElementsByName('pmode-t')[0];
var zz;
if (vm.checked)
{
zz = "trunk";
}
else
{
zz = "access";
}
SecJack.getVlanForConfig(zz);
SecJack.cmdStatus();
}
this.wlanGlobalCancel = function()
{
return this.seventhScreen();
}
this.displayGlobalWlan = function()
{
return this.firstScreen();
}
this.displayAPGroups = function()
{
return this.thirdScreen();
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
this.storeCommands = function(srcElt, myLocation, rfVal)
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
var trusted = "";
var trustedv = "";
var tunmode = "";
var tunmodev = "";
var nativevlan = "";
var vlans1 = "";
globalCommands.length = 0;
var vm = document.getElementsByName('eportmode')[0];
if (vm.value != this.oldportmode)
{
globalCommands[globalCommands.length] = "ap location " + myLocation +
" phy-type enet1 mode " + vm.value;
}
var vm = document.getElementsByName('trusted1')[0];
if (vm.checked)
{
trusted = "Enabled";
trustedv = "enable";
}
else
{
trusted = "Disabled";
trustedv = "disable";
}
if (trusted != this.oldtrusted)
{
globalCommands[globalCommands.length] = "ap location " + myLocation +
" phy-type enet1 trusted " + trustedv;
}
var vm = document.getElementsByName('pmode-t')[0];
if (vm.checked)
{
tunmodev = "trunk";
if (document.getElementsByName('nativeVLAN')[0].value != "")
{
nativevlan = document.getElementsByName('nativeVLAN')
[0].value;
}
if (nativevlan != "" && nativevlan != this.nativevlan)
{
if(!isFinite(parseInt(nativevlan))) {
alert("Invalid VLAN value");
return;
}
globalCommands[globalCommands.length] =
"ap location " + myLocation + " phy-type enet1 " +
"switchport trunk native vlan " + nativevlan;
}
if (document.getElementsByName('vlans1')[0].checked)
this.vlans = "ALL";
else
{
this.vlans = document.getElementsByName('allowVLANs1')
[0].value;
this.vlans = this.vlans.split(",");
vlans1 = document.getElementsByName('disallowVLANs1')
[0].value;
}
if (this.vlans == "ALL")
{
globalCommands[globalCommands.length] = "ap location " + myLocation +
" phy-type enet1 switchport trunk allowed vlan all"
}
else
{
globalCommands[globalCommands.length] = "ap location " + myLocation +
" phy-type enet1 switchport trunk allowed vlan remove 1-4094";
if (this.vlans != "")
{
var vln = "";
for (var k = 0; k < this.vlans.length; k++)
{
if(this.vlans[k] && "" != this.vlans[k]) {
if(!isFinite(parseInt(this.vlans[k]))) {
alert("Invalid VLAN value");
return;
}
vln += this.vlans[k] + ",";
}
}
vln = vln.substring(0, vln.length - 1);
globalCommands[globalCommands.length] =
"ap location " + myLocation + " phy-type enet1 " +
"switchport trunk allowed vlan add " + vln;
}
if (vlans1 != "")
{
vlans1 = vlans1.split(",");
var vln1 = "";
for (var k = 0; k < vlans1.length; k++)
{
if(vlans1[k] && "" != vlans1[k]) {
if(!isFinite(parseInt(vlans1[k]))) {
alert("Invalid VLAN value");
return;
}
vln1 += vlans1[k] + ",";
}
}
vln1 = vln1.substring(0, vln1.length - 1);
globalCommands[globalCommands.length] =
"ap location " + myLocation + " phy-type enet1 " +
"switchport trunk allowed vlan remove " + vln1;
}
}
}
else
{
tunmodev = "access";
globalCommands[globalCommands.length] = "ap location " + myLocation +
" phy-type enet1 switchport trunk allowed vlan remove 1-4094";
if (document.getElementsByName('vlantext1')[0].value != "")
{
this.vlans = document.getElementsByName('vlantext1')
[0].value;
this.vlans = this.vlans.split(",");
}
if (this.vlans != "" && this.vlans != this.oldvlans)
{
for (var k = 0; k < this.vlans.length; k++) {
if(!isFinite(parseInt(this.vlans[k]))) {
alert("Invalid VLAN value");
return;
}
globalCommands[globalCommands.length] = "ap location " +
myLocation + " phy-type enet1 switchport access vlan " +
this.vlans[k];
}
}
}
if (tunmodev != this.oldtunmode)
{
globalCommands[globalCommands.length] = "ap location " + myLocation +
" phy-type enet1 switchport mode " + tunmodev;
}
var i
for (i = 0; i < globalCommands.length; i++)
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+
globalCommands[i]);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
msgFlagCount = 1;
msgFlag = false;
alert("Configuration Error: " + WebUtil.isError (dataNode));
SecJack.cmdStatus();
location=this.URL + "Advanced";
return;
}
}
msgFlagCount = 1;
msgFlag = true;
SecJack.cmdStatus();
location = this.URL + "Advanced&start="+this.start;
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
var trusted = "";
var trustedv = "";
var tunmode = "";
var tunmodev = "";
var nativevlan = "";
var vlans1 = "";
globalCommands.length = 0;
var vm = document.getElementsByName('eportmode')[0];
if (vm.value != this.oldportmode)
{
globalCommands[globalCommands.length] = "ap location " + myLocation +
" phy-type enet1 mode " + vm.value;
}
var vm = document.getElementsByName('trusted1')[0];
if (vm.checked)
{
trusted = "Enabled";
trustedv = "enable";
}
else
{
trusted = "Disabled";
trustedv = "disable";
}
if (trusted != this.oldtrusted)
{
globalCommands[globalCommands.length] = "ap location " + myLocation +
" phy-type enet1 trusted " + trustedv;
}
var vm = document.getElementsByName('pmode-t')[0];
if (vm.checked)
{
tunmodev = "trunk";
if (document.getElementsByName('nativeVLAN')[0].value != "")
{
nativevlan = document.getElementsByName('nativeVLAN')
[0].value;
}
if (nativevlan != "" && nativevlan != this.nativevlan)
{
globalCommands[globalCommands.length] =
"ap location " + myLocation + " phy-type enet1 " +
"switchport trunk native vlan " + nativevlan;
}
if (document.getElementsByName('vlans1')[0].checked)
this.vlans = "ALL";
else
{
this.vlans = document.getElementsByName('allowVLANs1')
[0].value;
this.vlans = this.vlans.split(",");
vlans1 = document.getElementsByName('disallowVLANs1')
[0].value;
}
if (this.vlans == "ALL")
{
globalCommands[globalCommands.length] = "ap location " + myLocation +
" phy-type enet1 switchport trunk allowed vlan all"
}
else
{
globalCommands[globalCommands.length] = "ap location " + myLocation +
" phy-type enet1 switchport trunk allowed vlan remove 1-4094";
if (this.vlans != "")
{
var vln = "";
for (var k = 0; k < this.vlans.length; k++)
{
vln += this.vlans[k] + ",";
}
vln = vln.substring(0, vln.length - 1);
globalCommands[globalCommands.length] =
"ap location " + myLocation + " phy-type enet1 " +
"switchport trunk allowed vlan add " + vln;
}
if (vlans1 != "")
{
vlans1 = vlans1.split(",");
var vln1 = "";
for (var k = 0; k < vlans1.length; k++)
{
vln1 += vlans1[k] + ",";
}
vln1 = vln1.substring(0, vln1.length - 1);
globalCommands[globalCommands.length] =
"ap location " + myLocation + " phy-type enet1 " +
"switchport trunk allowed vlan remove " + vln1;
}
}
}
else
{
tunmodev = "access";
globalCommands[globalCommands.length] = "ap location " + myLocation +
" phy-type enet1 switchport trunk allowed vlan remove 1-4094";
if (document.getElementsByName('vlantext1')[0].value != "")
{
this.vlans = document.getElementsByName('vlantext1')
[0].value;
this.vlans = this.vlans.split(",");
}
if (this.vlans != "" && this.vlans != this.oldvlans)
{
for (var k = 0; k < this.vlans.length; k++)
globalCommands[globalCommands.length] = "ap location " +
myLocation + " phy-type enet1 switchport access vlan " +
this.vlans[k];
}
}
if (tunmodev != this.oldtunmode)
{
globalCommands[globalCommands.length] = "ap location " + myLocation +
" phy-type enet1 switchport mode " + tunmodev;
}
var text = "";
var n = 0;
if (globalCommands.length > 0)
{
for (myTemp = 0; myTemp < globalCommands.length; myTemp++)
text += globalCommands[myTemp] + "<br>";
}
else
{
text += "NO CHANGES MADE" + "<br>";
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
var vm = document.getElementById('result');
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
if (isNaN(parseInt(Key, 16)))
{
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
bgCmds[bgCmds.length] = "ap location " + bgLocation + " phy-type g";
if (prev11bg[prevLength].txPower != transmitPowerValue)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g tx-power " + transmitPowerValue;
if (prev11bg[prevLength].ageOut != bgAgeout)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g ageout " + bgAgeout;
if (prev11bg[prevLength].beaconPeriod != bgBeaconPeriod)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g beacon-period " + bgBeaconPeriod;
if (prev11bg[prevLength].dtimPeriod != bgDTIMPeriod)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g dtim-period " + bgDTIMPeriod;
if (bgMaxClients != "")
if (prev11bg[prevLength].maxClients != bgMaxClients)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g max-clients " + bgMaxClients;
if (prev11bg[prevLength].retries != bgMaxRetries)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g max-retries " + bgMaxRetries;
if (prev11bg[prevLength].rtsThreshold != bgrtsThreshold)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g rts-threshhold " + bgrtsThreshold;
if (prev11bg[prevLength].denyBcast != testDenyBroadcast)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g deny-bcast " + bgDenyBroadcast;
if (prev11bg[prevLength].hideSsid != testHideSSID)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g hide-ssid " + bgHideSSID;
if (prev11bg[prevLength].preamble != testPreamble)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g short-preamble " + bgPreamble;
if (prev11bg[prevLength].amMode != bgDefaultAPMode)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g mode " + bgDefaultAPMode;
if (prev11bg[prevLength].enableAp != testDefaultRadioState)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g ap-enable " + bgDefaultRadioState;
if (prev11bg[prevLength].bgChannel != bgChannel)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g channel " + bgChannel;
if (prev11bg[prevLength].bgRates != bgRate)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g rates " + bgRate;
if (prev11bg[prevLength].supRates != bgsRate)
bgCmds[bgCmds.length] = "ap location " + bgLocation +
" phy-type g txrates " + bgsRate;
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
return this.displayAPGroups();
}
else if (myDisplayBGValue == "add")
{
SecJack.cmdStatus();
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
restAllParamFlag = false;
vm = document.getElementsByName('lmsIP')[0];
if (vm.value == null)
{
alert("Enter a valid .");
return ;
}
bgLmsIP = vm.value;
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
generalInfo.bgLmsIP = bgLmsIP;
generalInfo.snmpHostname = snmpHostname;
generalInfo.snmpLocation = snmpLocation;
generalInfo.snmpContact = snmpContact;
generalInfo.snmpTrap = snmpTrap;
}
this.genHandler = function(myLocation, displayValue)
{
var aLmsIP = "";
var bgLmsIP = "";
var snmpHostname = "";
var snmpLocation = "";
var snmpContact = "";
var snmpTrap = "NULL";
var snmpTrapCheck = "";
var snmpCommunity = "";
var bgCmds = new Array();
vm = document.getElementsByName('lmsIP')[0];
if (vm.value == null)
{
alert("Enter a valid .");
return ;
}
bgLmsIP = vm.value;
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
if (prevGen[prevLength].hostname != snmpHostname)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" hostname \"" + snmpHostname + "\"";
if (prevGen[prevLength].sysLocation != snmpLocation)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" syslocation \"" + snmpLocation + "\"";
if (prevGen[prevLength].sysContact != snmpContact)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" syscontact \"" + snmpContact + "\"";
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
" no snmp-server community \"" + commOldNameList[n]
+ "\"";
continue;
}
if (commNewNameList[n] != commOldNameList[n])
{
bgCmds[bgCmds.length] = "ap location " + myLocation +
" snmp-server community \"" + commNewNameList[n] +
"\"";
}
}
else if (n >= commOldNameList.length)
{
if (commNewNameList[n] != "NULL")
bgCmds[bgCmds.length] = "ap location " + myLocation +
" snmp-server community \"" + commNewNameList[n] +
"\"";
}
}
for (n = 0; n < snmpNewList.length; n++)
{
if (n < snmpOldList.length)
{
if (snmpNewList[n] == null)
{
bgCmds[bgCmds.length] = "ap location " + myLocation +
" no snmp-server host " + snmpOldList[n].server +
" version " + snmpOldList[n].version + " " +
snmpOldList[n].community + " udp-port " +
snmpOldList[n].udpPort;
continue;
}
if ((snmpNewList[n].server != snmpOldList[n].server) ||
(snmpNewList[n].community != snmpOldList[n].community)
|| (snmpNewList[n].udpPort != snmpOldList[n].udpPort)
|| (snmpNewList[n].version != snmpOldList[n].version))
{
bgCmds[bgCmds.length] = "ap location " + myLocation +
" snmp-server host " + snmpNewList[n].server +
" version " + snmpNewList[n].version + " " +
snmpNewList[n].community + " udp-port " +
snmpNewList[n].udpPort;
}
}
else if (n >= snmpOldList.length)
{
if (snmpNewList[n] != null)
bgCmds[bgCmds.length] = "ap location " + myLocation +
" snmp-server host " + snmpNewList[n].server +
" version " + snmpNewList[n].version + " " +
snmpNewList[n].community + " udp-port " +
snmpNewList[n].udpPort;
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
SecJack.cmdStatus();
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
this.genPageLinks = function (tableName, x, t)
{
var allPages = Math.ceil (t / this.advancedPageSize);
var startPage= x;
var nNumPages= (allPages > 5)? startPage+5 : allPages;
var pageLinkHtml = "";
pageLinkHtml += "<font size ='2'> ";
if(startPage > 1) {
pageLinkHtml +=
"<a href=\'javascript:void(SecJack.getAdvancedHTML(" +
((x-2) * this.advancedPageSize) + "))\' class=\'jumpLink\'>" + "Previous" + "</a>&nbsp;&nbsp;";
}
for (n = startPage; n <= nNumPages && n <= allPages; n++)
{
if (x == n)
pageLinkHtml += n + "&nbsp;&nbsp;";
else {
pageLinkHtml +=
"<a href=\'javascript:void(SecJack.getAdvancedHTML(" +
((n - 1) * this.advancedPageSize) + "))\' class=\'jumpLink\'>" + n + "</a>&nbsp;&nbsp;";
}
}
if(allPages > 5 && x != allPages) {
pageLinkHtml +=
"<a href=\'javascript:void(SecJack.getAdvancedHTML(" +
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
this.apGroups = function()
{
var tableHTML = "";
var rowClass = "";
var location1 = "";
var locArray = new Array();
var phyArray = new Array();
var temp = 0;
var localVal = 0;
var locationFlag = "true";
var locationArray = new Array();
var myDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap locations page 10 start "+this.start+" unique");
dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError(dataNode1))
{
alert("Error accessing AP Locations : " + WebUtil.isError
(dataNode1));
return ;
}
if(0 == this.totalLocations) {
var totalnode= dataNode1.getElementsByTagName("data");
if(totalnode && totalnode.length > 2)
this.totalLocations= parseInt(WebUtil.nodeToString(totalnode[2]));
}
tableNode1 = dataNode1.childNodes[0];
var m = 0;
for (m = 1; m < tableNode1.childNodes.length; m++)
{
locationFlag = "true";
aChannel =  - 1;
bgChannel =  - 1;
location1 = tableNode1.childNodes[m].firstChild.firstChild.nodeValue;
if ((location1 == "-1.-1.-1") || (location1 == "Not set")) {
this.totalLocations -= 1;
continue;
}
locArray[locArray.length] = location1;
rowClass = (m % 2 == 1 ? 'darkrow' : 'lightrow');
var myDoc2 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap enet1-config location " + location1 + "");
dataNode2 = null;
if (myDoc2 != null)
dataNode2 = WebUtil.getResult(myDoc2);
if (WebUtil.isError(dataNode2))
{
alert("Error accessing the AP information : " +
WebUtil.isError(dataNode2));
return ;
}
tableNode2 = dataNode2.childNodes[0];
var myPhyType = "";
this.modeNode = SecJack.getValuePair(tableNode2, "Mode");
this.tunMode = SecJack.getValuePair(tableNode2, "Tunnel mode");
if (this.modeNode == null)
this.modeId = "Active/Standby";
else
this.modeId = this.modeNode;
if (this.modeId == "tunnel")
{
this.modeId = "Secure Access";
}
else
{
this.modeId = "Active/Standby";
}
this.trusted = SecJack.getValuePair(tableNode2, "Trusted");
if (this.trusted == "N/A")
{
this.trusted = "Disabled";
}
nativevlan_a = SecJack.getValuePair(tableNode2, "Access mode VLAN");
nativevlan_t = SecJack.getValuePair(tableNode2, "Trunk mode native VLAN");
if (this.tunMode == "trunk")
{
this.vlan = nativevlan_t;
}
else if (this.tunMode == "access")
{
this.vlan = nativevlan_a;
}
else
{
this.vlan = "1";
this.tunMode = "access";
}
this.vlans = SecJack.getValuePair(tableNode2, "Trunk mode allowed VLANs");
if (this.vlans == "NONE")
{
this.vlans = "";
}
if (this.modeId == "N/A" && this.tunMode == "N/A" &&
this.nativevlan_t == "N/A" && this.nativevlan_a == "N/A"
&& this.trusted == "N/A" && this.vlans == "N/A")
{
continue;
}
if(this.vlans == "N/A")
this.vlans= "";
if(this.modeId == "N/A")
this.modeId= "";
if(this.tunMode == "N/A")
this.tunMode= "";
if(this.vlan == "N/A")
this.vlan= "";
tableHTML += "<tr class=\"" + rowClass + "\"><td>" + location1
+ "</td>";
tableHTML += "<td>" + this.modeId + "</td><td>" + this.tunMode +
"</td><td>" + this.trusted + "</td>";
tableHTML += "<td>" + this.vlan + "</td>";
tableHTML += "<td>" + this.vlans + "</td>";
tableHTML +=
"<td><input type=\"button\" name=\"apModify\" value=\"Edit\" class=\"button\" onclick=\"SecJack.modifySjack(\'" + location1 + "')\">";
tableHTML += "</td></tr>";
}
if(locArray.length > 0 && this.totalLocations > this.advancedPageSize) {
tableHTML +=
"<TR><TD nowrap colspan='7' style='text-align: center;'>";
tableHTML += "<div id=\"apgroup_pagelinks\">";
tableHTML += this.genPageLinks("AP Groups", (this.start/this.advancedPageSize)+1, this.totalLocations);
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
this.fill_port_select = function(tag, val)
{
var vm = document.getElementsByName(tag)[0];
var modes = new Array("Active/Standby", "Secure Access");
var modevals = new Array("active-standby", "tunnel");
if (vm)
{
var i = 0;
for (i = 0; i < 2; i++)
{
vm.options[vm.options.length] = new Option(modes[i],modevals[i]);
if (modevals[i] == val)
{
vm.selectedIndex = i;
}
}
}
}
this.fill_sec_jack = function(myLocation)
{
var tableHTML = "";
var rowClass = "";
var location1 = "";
var role = "";
var selection = "";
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
var trusted = "";
var nativevlan_a = "";
var nativevlan_b = "";
var vlans = "";
var vlan = "";
var tableNode2;
if (myLocation != null)
{
var vm;
vm = document.getElementsByName('pmode-t')[0];
vm.checked = false;
vm = document.getElementsByName('pmode-a')[0];
vm.checked = false;
var myDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ap enet1-config location " + myLocation);
var dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError(dataNode1))
{
alert("Error accessing Ethernet Locations : " +
WebUtil.isError(dataNode1));
return ;
}
tableNode2 = dataNode1.childNodes[0];
var modeNode = SecJack.getValuePair(tableNode2, "Mode");
if (modeNode == null)
this.modeId = 'active-standby';
else
this.modeId = modeNode;
this.oldportmode = this.modeId;
this.fill_port_select("eportmode", this.modeId);
trusted = SecJack.getValuePair(tableNode2, "Trusted");
vm = document.getElementsByName('trusted1')[0];
if (trusted == "Enabled")
{
vm.checked = true;
}
else
{
vm.checked = false;
}
this.oldtrusted = trusted;
nativevlan_a = SecJack.getValuePair(tableNode2, "Access mode VLAN");
nativevlan_t = SecJack.getValuePair(tableNode2, "Trunk mode native VLAN");
this.oldaccessvlan = nativevlan_a;
this.oldnativevlan = nativevlan_t;
tunMode = SecJack.getValuePair(tableNode2, "Tunnel mode");
if (tunMode == "trunk")
{
vlan = nativevlan_t;
vm = document.getElementsByName('pmode-t')[0];
vm.checked = true;
vm = document.getElementsByName('pmode-a')[0];
vm.checked = false;
}
else if (tunMode == "access")
{
vlan = nativevlan_a;
vm = document.getElementsByName('pmode-t')[0];
vm.checked = false;
vm = document.getElementsByName('pmode-a')[0];
vm.checked = true;
}
else
{
vlan = "1";
vm = document.getElementsByName('pmode-t')[0];
vm.checked = false;
vm = document.getElementsByName('pmode-a')[0];
vm.checked = true;
}
this.oldtunmode = tunMode;
vlans = SecJack.getValuePair(tableNode2, "Trunk mode allowed VLANs");
this.oldvlans = vlans;
this.vlans = vlans;
this.vlan = vlan;
if (this.vlans == "NONE" || this.vlans == "N/A")
{
this.vlans = "";
}
if(this.modeId == "N/A")
this.modeId= "";
if(this.tunMode == "N/A")
this.tunMode= "";
if(this.vlan == "N/A")
this.vlan= "";
}
}
this.secjackparms = function(myLocation)
{
var tableHTML = "";
var rowClass = "";
var location1 = "";
var role = "";
var selection = "";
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
var trusted = "";
var nativevlan_a = "";
var nativevlan_b = "";
var vlans = "";
var vlan = "";
var tableNode2;
tableHTML = "";
tableHTML += "<DIV id=port-config class=genericcontainer>";
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3>Configure Secure Access</H3></DIV>";
tableHTML += "<TABLE class=datatable>";
tableHTML += "<TBODY>";
tableHTML += "<tr align='left'>";
tableHTML+= "<td class='labelcell'>Ethernet port mode</td><td><select name='eportmode'></select>";
tableHTML += "</td></tr>";
tableHTML +=
"<tr align=left><TD class='labelcell' align=left>Trusted </TD>";
tableHTML +=
"<TD><INPUT class='radiocheckbox' id='trusted-y' type='checkbox' ";
tableHTML += "name='trusted1'";
tableHTML += (this.trusted)? " checked":"";
tableHTML += "></TD></TR>";
tableHTML += "<TR>";
tableHTML += "<TD class=labelcell align=left>Tunnel Mode </TD>";
tableHTML +=
"<TD><INPUT class='radiocheckbox' index=1 id='pmode-access' ";
tableHTML +=
"  onclick='SecJack.getVlanForConfig(\"access\");' type='radio' ";
tableHTML +=
"  name='pmode-a'>Access&nbsp;&nbsp;<INPUT ";
tableHTML +=
"  class='radiocheckbox' id='pmode-trunk' onclick='SecJack.getVlanForConfig(\"trunk\");'";
tableHTML += "  type='radio' name='pmode-t'>";
tableHTML += "  Trunk</TD></tr>";
tableHTML +=
"<TR align=left><TD class=labelcell>Enter VLAN(s) </td><td><div id='getvlan1'></div></td></TR>";
tableHTML += "</DIV>";
tableHTML += "</TR></TBODY></TABLE>";
var toggleCmd="SecJack.toggleCommands(this,'" + myLocation + "', 'enet1')";
var eventCmd="SecJack.storeCommands(this,\"" + myLocation + "\", \"enet1\")";
tableHTML += WebUtil.showApplyCommandBar("&nbsp;",toggleCmd, eventCmd);
return tableHTML;
}
var Ewep1 = null;
var Ewep2 = null;
var Ewep3 = null;
var Ewep4 = null;
var Eweptxkey = null;
var Ewpakey = null;
var Ewpappkey = null;
this.displayAPGroups = function()
{
return this.thirdScreen();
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
this.start= 0;
this.displayAPGroups();
}
this.essIdCancel = function()
{
return this.sixthScreen();
}
}
SecJack = new SecJack();
}
