function pbrRules() {
this.newServices = [];
this.newDestinations = [];
this.newPools = [];
this.appcategories = [];
this.selectedIpVer = "ipv4";
this.sessionAcl = {};
this.oldsessionAcl = {};
this.oldsessionAcl.aces = new Array();
this.sessionAcl.aces = new Array();
this.sessionAcl.type = "route";
this.vlanInfo = {};
this.newDestination = null;
this.newDestinationSource = null;
this.newDestinationDest = null;
this.deletedRoutACLNameArr = [];
this.allSessionAcl = {};
this.allOldSessionAcl = {};
this.newAddRoutACL = [];
this.appsessionact = [{
'value': "deny",
'text': 'drop'
}, {
'value': "permit",
'text': 'permit'
}];
this.ipv4sessionactroute = [{
'value': 'forward position',
'text': 'Forward Regularly'
}, {
'value': 'route ipsec-map',
'text': 'Forward to ipsec-map'
}, {
'value': 'route next-hop-list',
'text': 'Forward to next-hop-list'
}, {
'value': 'route tunnel',
'text': 'Forward to tunnel'
}, {
'value': 'route tunnel-group',
'text': 'Forward to tunnel-group'
}];
this.getPBRNamesDD = function (newSt) {
var str = "",
aclObj = {};
if (newSt) {
str += "<option value=''></option>";
str += "<option value='--new--' >--New--</option>";
}
aclObj = remoteNodeTablesData.routeACLrules;
var c = 0;
var selectedACL = "";
for (var key in aclObj) {
str += "<option value='" + key + "' ";
if (c == 0) {
this.sessionAcl.name = key;
str += "selected='selected'";
}
str += ">" + key + "</option>";
c++;
}
if (!newSt) {
for (var i = 0; i < pbrRulesObj.newAddRoutACL.length; i++) {
str += "<option value='" + pbrRulesObj.newAddRoutACL[i] + "' ";
str += ">" + pbrRulesObj.newAddRoutACL[i] + "</option>";
};
}
return str;
}
this.getVlanDD = function (no4094) {
var userAndUplinkVlan = remote_node_config.getUserVlanAndUplinkVlan();
var vlanOpt = "";
for (var v = 0; v < userAndUplinkVlan.length; v++) {
if (no4094 && userAndUplinkVlan[v].trim() == "4094") continue;
vlanOpt += "<option value='" + userAndUplinkVlan[v] + "'>" + userAndUplinkVlan[v] + "</option>";
}
return vlanOpt;
}
this.deleteRouteAclName = function () {
var sel = document.getElementById("accessGroupTxt");
var selVal = sel.options[sel.selectedIndex].value;
var rs = confirm("Do you want to delete Route ACL " + selVal)
if (rs) {
sel.remove(sel.selectedIndex);
if (this.newAddRoutACL.indexOf(selVal) > -1) {
var index = this.newAddRoutACL.indexOf(selVal);
this.newAddRoutACL.splice(index, 1);
} else {
this.deletedRoutACLNameArr.push(selVal);
}
if (sel.options[2]) {
sel.value = sel.options[2].value;
} else {
sel.value = sel.options[0].value;
document.getElementById("deleteRoutACLBtn").style.display = "none";
}
sel.onchange();
}
}
this.addRouteAclName = function () {
var txtEle = document.getElementById("newRoutAcl");
var val = JsspCore.trim(txtEle.value);
if (remoteNodeTablesData.routeACLrules[val] || this.newAddRoutACL.indexOf(val) > -1) {
alert("Route ACL with the same name already exists. Please change the name.");
txtEle.focus();
return;
}
if (!val) {
alert("Please enter PBR Rule Name");
txtEle.focus();
return;
}
var sel = document.getElementById("accessGroupTxt");
var option = document.createElement("option");
option.text = val;
option.value = val;
sel.add(option);
sel.value = val;
var tarSel = document.getElementById("accessGroupTargetTxt");
if (tarSel) {
var tarOption = document.createElement("option");
tarOption.text = val;
tarOption.value = val;
tarSel.add(tarOption);
tarSel.value = val;
}
document.getElementById("newRoutACLDiv").style.display = "none";
this.newAddRoutACL.push(val);
txtEle.value = "";
document.getElementsByName("AddFilter")[0].disabled = false;
document.getElementById("deleteRoutACLBtn").style.display = "";
}
this.getPBRHTML = function () {
var str = "",
selectedACL = "";
sortedsessionAclAces = [];
str += "<div class='genericcontainer'> ";
str += "<div class='containerheader'><h3>PBR Rules</h3></div>";
str += "<table width='50%' class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='20%'>PBR Rule Name</td>";
str += "<td>";
str += "<div><select onchange='pbrRulesObj.showHideAddnPopulate(this)' id='accessGroupTxt'> ";
str += pbrRulesObj.getPBRNamesDD(true);
str += "</select> <input id=deleteRoutACLBtn type=button class=button value=Delete onclick='pbrRulesObj.deleteRouteAclName()'";
if (Object.keys(remoteNodeTablesData.routeACLrules).length == 0) {
str += "style=display:none"
}
str += "></div><div id='newRoutACLDiv' style='display:none'><input type='text' id='newRoutAcl'> <input id='addRoutACLBtn' type='button' class='button' value=Add onclick='pbrRulesObj.addRouteAclName()' ></div></td>";
str += "<td></td>";
str += "</tr>";
str += "</tbody></table>";
str += "<div id='routeRulesTableContainer'></div><BR><BR>";
str += "</div>";
document.getElementById("pbrRulesContainer").innerHTML = str;
var e = document.getElementById("accessGroupTxt");
var selectedACL = e.options[e.selectedIndex].value;
this.showACLRulestable(selectedACL);
if (!document.getElementById("pbrTargetTable")) {
pbrTargetObj.getPBRTargetHTML();
}
}
function clone(o) {
var c_o = {},
i;
for (i in o) {
if (o.hasOwnProperty(i)) {
if (typeof i === 'object') {
c_o[i] = clone(o[i]);
} else {
c_o[i] = o[i];
}
}
}
return c_o;
}
this.showACLRulestable = function (selectedACL) {
var str = "",
aclObj = {},
aclObj = remoteNodeTablesData.routeACLrules;
for (name in remoteNodeTablesData.routeACLrules) {
if (!this.allOldSessionAcl[name]) {
this.allOldSessionAcl[name] = {};
this.allOldSessionAcl[name].aces = [];
for (var j = 0; j < remoteNodeTablesData.routeACLrules[name].length; j++) {
if (remoteNodeTablesData.routeACLrules[name][j].source) {
this.allOldSessionAcl[name].aces.push(clone(remoteNodeTablesData.routeACLrules[name][j]));
}
};
this.allOldSessionAcl[name].justadded = false;
this.allOldSessionAcl[name].id = undefined;
this.allOldSessionAcl[name].name = name;
this.allOldSessionAcl[name].location = undefined;
}
}
if (aclObj[selectedACL]) {
this.sessionAcl.aces = aclObj[selectedACL];
} else {
}
str += "<table class='datatable zebrastrip' id='ftable'><tr dontdrop='true' dontdrag='true'><th>IP Version</th><th>Source</th><th>Destination</th><th>Service/Application</th><th>Action</th></tr>";
if (aclObj[selectedACL]) {
for (var n = 0; n < aclObj[selectedACL].length; n++) {
if (aclObj[selectedACL][n].source) {
str += this.rulesHTML(aclObj[selectedACL][n], n);
} else {
this.sessionAcl.aces = []
}
}
} else {
for (var n = 0; n < this.sessionAcl.aces.length; n++) {
str += this.rulesHTML(this.sessionAcl.aces[n], n);
}
}
str += "<tr class='datatableplaintr' dontdrop='true' dontdrag='true'><td  colspan='13' align='left'><input type='button' class='button' value='Add' name='AddFilter' onClick='pbrRulesObj.addRouterFilter()'> &nbsp; <input class='button'  " + WebUtil.isMaster() + " type='button' value='Delete' disabled='disabled' id='deletefilter'/></td></tr>";
str += "</table><div id='addPBRRulesContainer'></div>";
document.getElementById("routeRulesTableContainer").innerHTML = str;
}
this.rulesHTML = function (obj, n) {
var str = "";
var ip = obj.ipVersion == "ipv6" ? "IPv6" : "IPv4";
str += "<tr id='rs" + n + "' OnClick=\"javascript:void(pbrRulesObj.selectFilterRow(this))\">"
str += "<td id='r" + n + "c0'>" + ip + "</td>";
str += "<td id='r" + n + "c1'>" + obj.source + "</td>";
str += "<td id='r" + n + "c2'>" + obj.dest + "</td>";
str += "<td id='r" + n + "c3'>" + obj.service + "</td>";
str += "<td id='r" + n + "c4'>" + obj.action + "</td>";
str += "</tr>";
return str;
}
this.showHideAddnPopulate = function (e) {
if (e) {
var value = e.options[e.selectedIndex].value;
this.sessionAcl.name = value;
if (value == "--new--") {
pbrRulesObj.cancelAddFilter();
document.getElementsByName("AddFilter")[0].disabled = true;
document.getElementById("newRoutACLDiv").style.display = "block";
document.getElementById("deleteRoutACLBtn").style.display = "none";
var tableTRArr = document.getElementById("ftable").childNodes[0].childNodes;
var tableTRArrLen = tableTRArr.length;
if (tableTRArrLen > 2) {
for (var i = 0; i < tableTRArrLen - 2; i++) {
document.getElementById('ftable').deleteRow(1);
};
}
this.sessionAcl.aces = [];
} else {
document.getElementsByName("AddFilter")[0].disabled = false;
document.getElementById("deleteRoutACLBtn").style.display = "";
document.getElementById("newRoutACLDiv").style.display = "none";
if (remoteNodeTablesData.routeACLrules[value]) {
this.sessionAcl.aces = remoteNodeTablesData.routeACLrules[value];
} else if (pbrRulesObj.allSessionAcl[value]) {
this.sessionAcl.aces = pbrRulesObj.allSessionAcl[value].aces;
} else {
this.sessionAcl.aces = [];
}
this.oldsessionAcl.aces = remoteNodeTablesData.routeACLrules[value] ? remoteNodeTablesData.routeACLrules[value] : [];
this.showACLRulestable(value);
}
if (value == "") {
document.getElementById("deleteRoutACLBtn").style.display = "none";
}
}
}
this.addRouterFilter = function () {
var e = document.getElementById("accessGroupTxt");
var selectedACL = e.options[e.selectedIndex].value;
if (selectedACL == "--new--") {
selectedACL = document.getElementById("newRoutAcl").value;
}
if (!selectedACL) {
alert("Please select/add PBR Rule Name");
return;
}
var xDoc =
WebUtil.execXml(WebUtil.execCommandContextXml +
"?show netservice");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
alert("Error getting services");
}
var services = new Array();
if (dataNode != null) {
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++) {
var service = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var strType = (tableNode.childNodes[n].childNodes[4].hasChildNodes()) ? tableNode.childNodes[n].childNodes[4].firstChild.nodeValue : "";
if (strType.match("not editable"))
continue;
service += " (" + tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
service += " " + tableNode.childNodes[n].childNodes[2].firstChild.nodeValue + ")";
services[services.length] = service;
}
}
for (n = 0; n < pbrRulesObj.newServices.length; n++)
services[services.length] =
pbrRulesObj.newServices[n].name;
var appCLIArr = ["show dpi application all", "show dpi application custom-app all"];
var apps = new Array();
for (var i = 0; i < appCLIArr.length; i++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + appCLIArr[i]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
alert("Error getting applicatons");
}
if (dataNode != null) {
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++) {
if (tableNode.childNodes[n].childNodes[0] != undefined) {
var app = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
apps[apps.length] = app;
}
}
}
}
var xDoc =
WebUtil.execXml(WebUtil.execCommandContextXml +
"?show dpi application category all");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
alert("Error getting applicaton categories");
}
var appcategories = new Array();
if (dataNode != null) {
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++) {
var appcategory = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
appcategories[appcategories.length] = appcategory;
}
this.appcategories = appcategories;
}
xDoc =
WebUtil.execXml(WebUtil.execCommandContextXml +
"?show netdestination");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
alert("Error getting destinations");
}
var destinations = new Array();
if (dataNode != null) {
var datand = dataNode.getElementsByTagName("data");
var ndvalue = "";
var destname = "";
for (var i = 0; i < datand.length; i++) {
ndvalue = (datand[i].firstChild) ? datand[i].firstChild.nodeValue : "";
if (ndvalue.match("Name:")) {
destname = WebUtil.trimString(ndvalue.split(":")[1]);
if (destname.match(new RegExp("(.*) [(]invert")))
destname = RegExp.$1;
else if (destname.match(new RegExp("(.*)\nDescription")))
destname = RegExp.$1;
if ((this.selectedIpVer == "ipv6") && (destname == "localip"))
continue;
destinations[destinations.length] = destname;
}
}
}
for (n = 0; n < pbrRulesObj.newDestinations.length; n++)
destinations[destinations.length] =
pbrRulesObj.newDestinations[n].name;
xDoc =
WebUtil.execXml(WebUtil.execCommandContextXml +
"?show ip nat pool");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
alert("Error getting nat pools");
}
var natpools = new Array();
if (dataNode != null) {
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++) {
natpools[natpools.length] =
tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
}
}
for (n = 0; n < pbrRulesObj.newPools.length; n++)
natpools[natpools.length] =
pbrRulesObj.newPools[n].name;
var ipversionHTML = "";
ipversionHTML += "<select name='ip-version' id='ip-version' onchange='pbrRulesObj.ChangeSessionParam ()'>";
ipversionHTML += "<option value='ipv4' " + ((this.selectedIpVer == 'ipv4') ? 'selected' : '') + ">IPv4</option>";
ipversionHTML += "</select>";
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show tunnel-group");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
alert("Error getting tunnel group data");
}
var tunnelgrps = new Array();
if (dataNode != null) {
var row = dataNode.childNodes[0].childNodes;
for (var i = 1; i < row.length; i++) {
var nodeStr = (row[i].hasChildNodes()) ? row[i].childNodes[0].childNodes[0].nodeValue : "";
if (nodeStr != "")
tunnelgrps.push(WebUtil.trimString(nodeStr));
}
}
var sourceHTML =
"<select name='src" +
"' onChange='pbrRulesObj.onSourceChange()'><option value='any'>any</option><option value='user'>user</option><option value='host'>host</option><option value='localip'>localip</option><option value='network'>network</option><option value='alias'>alias</option></select>";
sourceHTML +=
"<div id='srchostipdiv" +
"' style='display:none'>Host IP<input name='srchostip' length='1'></div>";
sourceHTML +=
"<div id='srcnetworkdiv" +
"' style='display:none'><table class='layouttable'><tr><td>Host IP</td><td><input name='sip' length='1'></td></tr>";
sourceHTML +=
"<tr><td>Mask</td><td><input name='srcnetmask' length='1'></td></tr></table></div>";
sourceHTML +=
"<div id='srcaliasdiv" +
"' style='display:none'>alias <select name='srcalias' length='1'><option value='alias1'>alias1</option><option value='alias2'>alias2</option><option value='alias3'>alias3</option></select> <input type='button' class='button' value='New' OnClick='pbrRulesObj.newDestination=null;pbrRulesObj.AddNewDestination(" + true + "," + true + ")'> </div>";
var destHTML =
"<select name='dest" +
"' onChange='pbrRulesObj.onDestinationChange()'><option value='any'>any</option><option value='user'>user</option><option value='host'>host</option><option value='localip'>localip</option><option value='network'>network</option><option value='alias'>alias</option></select>";
destHTML +=
"<div id='dsthostipdiv" +
"' style='display:none'>Host IP <input name='dsthostip' length='1'></div>";
destHTML +=
"<div id='dstnetworkdiv" +
"' style='display:none'><table class='layouttable'><tr><td>Host IP</td><td><input name='dip' length='1'></td></tr><tr><td>Mask</td><td><input name='dstnetmask' length='1'></td></tr></table></div>";
destHTML +=
"<div id='dstaliasdiv" +
"' style='display:none'>alias <select name='dstalias' length='1'><option value='alias1'>alias1</option><option value='alias2'>alias2</option><option value='alias3'>alias3</option></select> <input type='button' class='button' value='New' OnClick='pbrRulesObj.AddNewDestination(" + true + "," + false + ")'> </div>";
var serviceHTML =
"<select name='service'" +
"' onChange='pbrRulesObj.onServiceChange(\"" + this.sessionAcl.type + "\")'><option value='any'>any</option><option value='tcp'>tcp</option><option value='udp'>udp</option><option value='service'>service</option><option value='protocol'>protocol</option><option value='application'>Application</option><option value='application category'>Application category</option></select>";
serviceHTML +=
"<div id='servicedivip4" +
"' style='display:none'><table class='layouttable'><tr><td>Min Port</td><td><input name='port11' length='1'></td></tr><tr><td>Max Port</td><td><input name='port22' length='1'></td></tr></table></div>";
serviceHTML +=
"<div id='servicediv" +
"' style='display:none'><table class='layouttable'><tr><td><input type='radio' class='radiocheckbox' name='tuServiceOption' checked value='tcpSrvPort' onclick='pbrRulesObj.onTUServiceChange()'>";
serviceHTML += "</td><td>Min Port</td><td><input name='port1' style='width:35px'></td><td>Max Port</td><td><input name='port2'  style='width:35px'></td></tr>";
serviceHTML += "<tr><td><input type='radio' class='radiocheckbox' name='tuServiceOption'  value='tcpSrvSource' onclick='pbrRulesObj.onTUServiceChange()' >";
serviceHTML += "</td><td>Source</td><td><input name='tuServSrc' style='width:35px'></td><td>Dest</td><td><input name='tuServcDest'  style='width:35px'></td></tr></table></div>";
serviceHTML +=
"<div id='servicenamediv" +
"' style='display:none'>Service <select name='servicename' length='1'/></select> <input class='button' type='button' value='New' OnClick='pbrRulesObj.AddNewService()'></div>";
serviceHTML +=
"<div id='serviceprotodiv" +
"' style='display:none'>Protocol <input type=\"text\" name='serprotonum' size='3' /></div>";
serviceHTML +=
"<div id='serviceappdiv" +
"' style='display:none'><div name = 'appLabel'>Application </div><select onchange='pbrRulesObj.addNewApp(this);' name='appname' length='1'/></select><select name='appCatName' length='1'/></select>" +
"<div style ='color:red'><i>Note: Application rule will not be applied to unsupported platform</i></div></div>";
var actionHTML = "<select name='action' id='actionelt' onChange='pbrRulesObj.onActionChange()'>";
actionHTML += "</select>";
actionHTML += "<div id='forwardRegulary'>Position number<input type='text' id='forwardRegularlyInput'></div>";
actionHTML += "<div id='forwardipsecmap' style='display:none'>";
actionHTML += "<table class='layouttable'><tr><td>Name of ipsec-map</td><td><input id='nameofipsecmap' length='16'></td></tr><tr><td>Position</td><td><input id='ipsecmapPrority' length='4'></td></tr></table></div>";
actionHTML += "<div id='forwardNextHopList' style='display:none'>";
var cols = document.querySelectorAll('#nextHopConfiguration tr td:nth-child(1)'),
len = cols.length - 2,
str = '';
while (len-- != 1) {
str += "<option>" + cols[len].innerText + "</option>";
}
actionHTML += "<table class='layouttable'><tr><td>Name of next-hop-list</td><td>" +
"<select id='nameofnexthoplist' length='16'>" + str + "</select>" +
"</td></tr><tr><td>Position</td><td><input id='nexthoplistPosition' length='4'></td></tr></table></div>";
actionHTML +=
"<div id='opcodediv" +
"' style='display:none'><table class='layouttable'><tr><td>Tunnel Id</td><td><input name='opcodet' size='4'></td></tr><tr><td>Position</td><td><input id='tunnelIDPosition' length='4'></td></tr></table></div>";
actionHTML +=
"<div id='opcodediv3'  style='display:none'><table class='layouttable'><tr><td>Tunnel Group</td><td>";
actionHTML += "<select name='opcodetgrp'>";
if (tunnelgrps.length == 0) {
actionHTML += "<option value=''>N/A</option>";
} else {
for (var i = 0; i < tunnelgrps.length; i++) {
actionHTML += "<option value='" + tunnelgrps[i] + "'>" + tunnelgrps[i] + "</option>";
}
}
actionHTML += "</select></td></tr><tr><td>Position</td><td><input id='tunnelGrpPosition' length='4'></td></tr></table></div>";
var tableHTML = "<table class='datatable' style='margin-top: 5px;'><tr>";
tableHTML += "<th>IP Version</th><th>Source</th><th>Destination</th><th>Service/Application</th><th>Action</th></tr>";
tableHTML += "<tr class='lightrow'><td>" + ipversionHTML + "</td><td>" + sourceHTML + "</td><td>" + destHTML + "</td><td>" + serviceHTML + "</td><td>" + actionHTML + "</td><tr>";
tableHTML += "<tr class='darkrow'><td colspan='13' align='right'>";
tableHTML += "<input type='button' value=' Add ' class='button' onClick=\"pbrRulesObj.onRouterAddFilter()\">&nbsp;";
tableHTML += "<input type='button' value=' Cancel ' class='button' onClick='pbrRulesObj.cancelAddFilter()'>&nbsp;";
tableHTML += "</td></tr>";
tableHTML += "</table><div id='MoreEdit'></div>";
var vm = WebUtil.show("addPBRRulesContainer", true);
vm.innerHTML = tableHTML;
this.fillField("srcalias", destinations, false);
this.fillField("servicename", services, false);
this.fillField("appname", apps, false);
this.fillField('dstalias', destinations, false);
this.fillField("appCatName", appcategories, false);
this.ShowActionParam("route");
WebUtil.sortOptions(document.getElementsByName("service")[0]);
WebUtil.sortOptions(document.getElementsByName("action")[0]);
}
this.cancelAddFilter = function () {
WebUtil.show("AddFilterUI", false);
}
this.AddNewService = function () {
var tableHTML = "<table class='datatable' width='100%'><tr><th colspan='2'>Add New Service</th></tr>";
tableHTML += "<tr class='darkrow'><td width='30%'>Service name</td>";
tableHTML += "<td><input type='text' maxlength=128 name='sername'></td></tr>";
tableHTML += "<tr class='lightrow'><td>Protocol</td><td><input type='radio' class='radiocheckbox' name='serproto' value='tcp' checked OnClick='pbrRulesObj.onCSP()'>TCP <input type='radio' name='serproto' class='radiocheckbox' value='udp' OnClick='pbrRulesObj.onCSP()'>UDP<input type='radio' name='serproto' class='radiocheckbox' value='' OnClick='pbrRulesObj.onCSP()'>Protocol <input type='text' name='protocol'></td></tr>";
tableHTML += "<tr class=\"lightrow\" id=\"porttype\"><td>Port type</td>";
tableHTML += "<td><input type=\"radio\" class=\"radiocheckbox\" name=\"port_type\" value=\"range\" onclick=\"pbrRulesObj.onHidePortTypes(false)\" checked> Range ";
tableHTML += "<input type=\"radio\" class=\"radiocheckbox\" name=\"port_type\" value=\"list\" onclick=\"pbrRulesObj.onHidePortTypes(true)\"> List ";
tableHTML += "</td></tr>";
tableHTML += "<tr class='darkrow' id='portstuff1'><td>Port</td><td><input type='text' name='serport'></td></tr>";
tableHTML += "<tr class='lightrow' id='portstuff2'><td>End Port</td><td><input type='text' name='serendport'></td></tr>";
tableHTML += "<tr class=\"darkrow\" id=\"tlistport\" style=\"display:none;\"><td>Port List</td>";
tableHTML += "<td><input type=\"text\" name=\"portlist\" size=\"35\" > <span style=\"color:#666666\">(Please enter comma seperated ports e.g. 101,102,103,104,105,106) </span></td> </tr>";
tableHTML += "<tr class=\"darkrow\" id=\"tlistport\"><td>Application Level Gateway (ALG)</td><td>";
tableHTML += "<input class='radiocheckbox' type='radio' name='alg-protocol' id='http_proxy' OnClick='pbrRulesObj.onAlgChange()'>HTTP-Proxy <input class='radiocheckbox' type='radio' name='alg-protocol' id='https_proxy' OnClick='pbrRulesObj.onAlgChange()' >HTTPS-Proxy <input class='radiocheckbox' type='radio' name='alg-protocol' checked id='alg-protocol-id' OnClick='pbrRulesObj.onAlgChange()'>Protocol ";
tableHTML += "<select name='alg'>";
tableHTML += "<option selected='true' value=''></option>";
tableHTML += "<option value='dhcp'>dhcp</option>";
tableHTML += "<option value='dns'>dns</option>";
tableHTML += "<option value='ftp'>ftp</option>";
tableHTML += "<option value='h323'>h323</option>";
tableHTML += "<option value='noe'>noe</option>";
tableHTML += "<option value='rtsp'>rtsp</option>";
tableHTML += "<option value='sccp'>sccp</option>";
tableHTML += "<option value='sip'>sip</option>";
tableHTML += "<option value='sips'>sips</option>";
tableHTML += "<option value='svp'>svp</option>";
tableHTML += "<option value='tftp'>tftp</option>";
tableHTML += "<option value='vocera'>vocera</option>";
tableHTML += "</select>";
tableHTML += "</td> </tr>";
tableHTML += "<tr class='darkrow'><td colspan='2'><input type='button' class='button' value='Cancel' OnClick='pbrRulesObj.onCancelNewDestination()'> <input type='button' class='button' value='Add' OnClick='pbrRulesObj.onAddNewService()'></td></tr>";
tableHTML += "</table>";
var vm = WebUtil.show('MoreEdit', true);
vm.innerHTML = tableHTML;
}
this.onAddNewService = function () {
var name = document.getElementsByName('sername')[0].value;
if ((name == null) || (name.length == 0)) {
alert("Enter a valid service name");
return;
}
var protos = document.getElementsByName('serproto');
var proto = '';
if (protos[0].checked)
proto = 'tcp';
else if (protos[1].checked)
proto = 'udp';
var alg = document.getElementsByName('alg')[0].value;
var http_proxy = document.getElementById('http_proxy').checked ? "http-proxy" : false;
var https_proxy = document.getElementById('https_proxy').checked ? "https-proxy" : false;;
if ((proto == 'tcp') || (proto == 'udp')) {
var porttype = document.getElementsByName('port_type');
var selectedPorttype = porttype[0].checked ? 'range' : 'list';
var vm = "";
if (selectedPorttype == "range") {
vm = document.getElementsByName('serport')[0];
var startPort = null;
if (vm.value && vm.value.length > 0) {
startPort = parseInt(vm.value, 10);
if (isNaN(startPort) || startPort != vm.value || startPort < 0 || startPort > 65535) {
alert("Please enter Starting Port in range 0-65535");
vm.select();
return new Array();
}
} else {
alert("Please enter Starting Port in range 0-65535");
vm.select();
return new Array();
}
vm = document.getElementsByName('serendport')[0];
if (vm.value && vm.value.length > 0) {
var endPort = parseInt(vm.value, 10);
if (isNaN(endPort) || endPort != vm.value || endPort < 0 || endPort > 65535) {
alert("Please enter End Port in range 0-65535. (This field is optional)");
vm.select();
return new Array();
}
if (endPort < startPort) {
alert("First port of range should be less than the last");
vm.select();
return new Array();
}
}
} else {
var portCount = 0;
var portString = "";
var portlist = document.getElementsByName('portlist')[0];
if (portlist.value == "") {
alert("Please enter at least one port");
portlist.select();
return;
} else {
var ports = JsspCore.trim(portlist.value);
var portsArr = ports.split(",");
if (portsArr.length > 6) {
alert("Please enter at most 6 ports.");
portlist.select();
return;
} else {
for (var i = 0; i < portsArr.length; i++) {
var port = JsspCore.trim(portsArr[i]);
if (port) {
if (isNaN(port) || port < 0 || port > 65535) {
alert("Please enter Port " + i + " in range 0-65535");
portlist.select();
return;
} else {
if (port)
portString += port + ",";
}
} else {
portCount++;
if (portCount == 6) {
alert("Please enter at least one port");
portlist.select();
return;
}
}
}
portString = JsspCore.trim(portString);
portString = portString.substring(0, portString.lastIndexOf(","));
}
}
}
} else {
var vm = document.getElementsByName('protocol')[0].value;
if ((vm == null) || (vm.length == 0)) {
alert("Enter a valid protocol number");
document.getElementsByName('protocol')[0].select();
return;
} else if (isNaN(vm) || vm < 0 || vm > 255) {
alert("Please enter Protocol value 0-255");
document.getElementsByName('protocol')[0].select();
return new Array();
}
proto = vm;
}
var len = pbrRulesObj.newServices.length;
pbrRulesObj.newServices[len] = new Object();
if (alg) {
pbrRulesObj.newServices[len].alg = alg;
}
if (http_proxy) {
pbrRulesObj.newServices[len]["http-proxy"] = http_proxy;
}
if (https_proxy) {
pbrRulesObj.newServices[len]["https-proxy"] = https_proxy;
}
pbrRulesObj.newServices[len].name = name;
pbrRulesObj.newServices[len].proto = proto;
if (selectedPorttype == "list") {
pbrRulesObj.newServices[len].ports = portString;
pbrRulesObj.newServices[len].porttype = "list";
} else {
if (!protos[2].checked) {
pbrRulesObj.newServices[len].port = startPort;
pbrRulesObj.newServices[len].endport = endPort;
}
}
var vm = WebUtil.show('MoreEdit', false);
vm = document.getElementsByName('servicename')[0];
vm.options[vm.options.length] = new Option(name, name);
vm.value = name;
}
this.onCancelNewDestination = function () {
var vm = WebUtil.show('MoreEdit', false);
var sel = document.getElementsByName("appname")[0];
if (sel) {
sel.selectedIndex = 1;
}
}
this.fillField = function (name, arr, addEmpty) {
var vm = document.getElementsByName(name)[0];
vm.options.length = 0;
if (addEmpty)
vm.options[vm.options.length] = new Option('', '');
for (n = 0; n < arr.length; n++)
vm.options[vm.options.length] = new Option(arr[n], arr[n]);
WebUtil.sortOptions(vm);
}
this.onDestinationChange = function () {
var vm = WebUtil.show('MoreEdit', false);
vm.innerHTML = "";
var v = document.getElementsByName('dest')[0];
WebUtil.show('dsthostipdiv', false);
WebUtil.show('dstnetworkdiv', false);
WebUtil.show('dstaliasdiv', false);
switch (v.value) {
case 'host':
WebUtil.show('dsthostipdiv', true);
break;
case 'network':
WebUtil.show('dstnetworkdiv', true);
break;
case 'alias':
WebUtil.show('dstaliasdiv', true);
break;
default:
break;
}
}
this.onSourceChange = function () {
var v = document.getElementsByName('src')[0];
WebUtil.show('srchostipdiv', false);
WebUtil.show('srcnetworkdiv', false);
WebUtil.show('srcaliasdiv', false);
switch (v.value) {
case 'host':
WebUtil.show('srchostipdiv', true);
break;
case 'network':
WebUtil.show('srcnetworkdiv', true);
break;
case 'alias':
WebUtil.show('srcaliasdiv', true);
break;
default:
break;
}
}
this.AddNewDestination = function (bInit, bSourceDest) {
if (bInit)
pbrRulesObj.newDestination = (bSourceDest) ? pbrRulesObj.newDestinationSource : pbrRulesObj.newDestinationDest;
var tableHTML = "<table class='datatable'><tr><th colspan='2'>Add New Destination</th></tr>";
tableHTML += "<tr class=\"darkrow\"><td>Destination Name</td>";
if (pbrRulesObj.newDestination == null) {
pbrRulesObj.newDestination = new Object();
pbrRulesObj.newDestination.rules = new Array();
}
if (pbrRulesObj.newDestination.name == null) {
tableHTML +=
"<td><input type=\"text\" length=\"10\" maxlength=128 name='destination' OnBlur='pbrRulesObj.storeName()'></td> </tr>";
} else
tableHTML += "<td>" + pbrRulesObj.newDestination.name + "</td> </tr>";
tableHTML += "<tr><td>Invert</td><td>";
tableHTML += "<input class='radiocheckbox' type='checkbox' name='invert' OnBlur='pbrRulesObj.storeInvert()'";
if (pbrRulesObj.newDestination.invert)
tableHTML += " checked";
tableHTML += "></td></tr>";
var strDesc = (pbrRulesObj.newDestination.description != null) ? pbrRulesObj.newDestination.description : "";
tableHTML += "<tr><td>Description</td><td><input type='textbox' name='dest_desc' value='" + strDesc + "' OnBlur='pbrRulesObj.storeDesc()'></td></tr>";
tableHTML += "<tr><td><div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<th>Type</th><th>IP Address/Name</th>";
var ipver = document.getElementById('ip-version').value;
if (ipver == "ipv4") {
tableHTML += "<th>NetMask/Range</th><th>Actions</th></tr>";
} else {
tableHTML += "<th>Range</th><th>Actions</th></tr>";
}
for (n = 0; n < pbrRulesObj.newDestination.rules.length; n++) {
if (pbrRulesObj.newDestination.rules[n].del != null)
continue;
var strIPorName = "";
if (pbrRulesObj.newDestination.rules[n].ipaddr != "")
strIPorName = pbrRulesObj.newDestination.rules[n].ipaddr;
else if (pbrRulesObj.newDestination.rules[n].name != "")
strIPorName = pbrRulesObj.newDestination.rules[n].name;
tableHTML += "<tr><td>" + pbrRulesObj.newDestination.rules[n].type + "</td><td>" + strIPorName + "</td>";
if (ipver == "ipv4") {
tableHTML += "<td>" + pbrRulesObj.newDestination.rules[n].netmask + "</td>";
} else {
tableHTML += "<td>" + pbrRulesObj.newDestination.rules[n].range + "</td>";
}
tableHTML += "<td><input class='button' type='button' value='Delete' OnClick=\"pbrRulesObj.deleteDestRule('" + n + "')\"> <input class='button' type='button' value='&#9650' OnClick=\"pbrRulesObj.moveUpDestRule('" + n + "')\"> <input class='button' type='button' value='&#9660' OnClick=\"pbrRulesObj.moveDownDestRule('" + n + "')\"></td></tr>";
}
tableHTML += "<tr><td align='left'><input class='button' type='button' value='Add' OnClick='pbrRulesObj.addNewDestRule()'></td><td colspan='3' align='right'><input class='button' type='button' " + WebUtil.isMaster() + " value='Done' OnClick='pbrRulesObj.applyChanges()'></td></tr></table>";
tableHTML += "<div id='add'></div>";
var vm = WebUtil.show('MoreEdit', true);
vm.innerHTML = tableHTML;
}
this.onAddNewDestination = function () {
var name = document.getElementsByName('destname')[0].value;
if ((name == null) || (name.length == 0)) {
alert("Enter a valid destination name");
return;
}
var destip = document.getElementsByName('destip')[0].value;
if ((destip == null) || (destip.length == 0)) {
alert("Enter a valid IP Address");
return;
}
var destmask = document.getElementsByName('destmask')[0].value;
if ((destmask == null) || (destmask.length == 0)) {
alert("Enter a valid IP Mask");
return;
}
var invert = document.getElementsByName('destinvert')[0];
var len = pbrRulesObj.newDestinations.length;
pbrRulesObj.newDestinations[len] = new Object();
pbrRulesObj.newDestinations[len].name = name;
pbrRulesObj.newDestinations[len].destip = destip;
pbrRulesObj.newDestinations[len].destmask = destmask;
if (invert.checked)
pbrRulesObj.newDestinations[len].destinvert = true;
else
pbrRulesObj.newDestinations[len].destinvert = false;
var vm = WebUtil.show('MoreEdit', false);
}
this.ShowActionParam = function (ptype) {
var esi_lic = (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SECURITY_VPN) || WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW));
var actobj = document.getElementById('actionelt');
if (actobj.options.length > 0)
actobj.options.length = 0;
var service = document.getElementsByName('service')[0].value;
if (ptype == "route") {
var arr = this.ipv4sessionactroute;
for (var i = 0; i < arr.length; i++) {
var optn = document.createElement("option");
optn.text = arr[i]['text'];
optn.value = arr[i]['value'];
actobj.options.add(optn);
}
}
this.onActionChange = function () {
var version = document.getElementsByName('ip-version')[0];
var v = document.getElementsByName('action')[0];
WebUtil.show('dstnatdiv', false);
WebUtil.show('srcnatdiv', false);
WebUtil.show('dualnatdiv', false);
WebUtil.show('opcodediv', false);
WebUtil.show('opcodediv2', false);
WebUtil.show('opcodediv3', false);
WebUtil.show('routediv', false);
WebUtil.show('forwardRegulary', false);
WebUtil.show('forwardipsecmap', false);
WebUtil.show('forwardNextHopList', false);
switch (v.value) {
case 'src-nat':
WebUtil.show('srcnatdiv', true);
break;
case 'dst-nat':
case 'route dst-nat':
WebUtil.show('dstnatdiv', true);
break;
case 'dual-nat':
WebUtil.show('srcnatdiv', true);
WebUtil.show('dualnatdiv', true);
break;
case 'route tunnel':
case 'redirect':
WebUtil.show('opcodediv', true);
break;
case 'route tunnel-group':
case 'redirect tunnel-group':
WebUtil.show('opcodediv3', true);
break;
case 'redirect-esi':
WebUtil.show('opcodediv2', true);
this.fill_group_select("");
break;
case 'route':
WebUtil.show('routediv', true);
break;
case 'forward position':
WebUtil.show('forwardRegulary', true);
break;
case 'route ipsec-map':
WebUtil.show('forwardipsecmap', true);
break;
case 'route next-hop-list':
WebUtil.show('forwardNextHopList', true);
break;
default:
break;
}
}
WebUtil.sortOptions(document.getElementsByName("action")[0]);
}
this.onServiceChange = function (ptype) {
var vm = WebUtil.show('MoreEdit', false);
vm.innerHTML = "";
var v = document.getElementsByName('service')[0];
WebUtil.show('servicediv', false);
WebUtil.show('servicenamediv', false);
WebUtil.show('serviceprotodiv', false);
WebUtil.show('servicedivip4', false);
WebUtil.show('serviceappdiv', false);
WebUtil.show('dstnatdiv', false);
WebUtil.show('srcnatdiv', false);
WebUtil.show('dualnatdiv', false);
WebUtil.show('opcodediv', false);
WebUtil.show('opcodediv2', false);
WebUtil.show('opcodediv3', false);
WebUtil.show('routediv', false);
var armEle = document.getElementsByName("arm_scanning")[0];
if (armEle)
armEle.disabled = false;
var classMedEle = document.getElementsByName("classifyMedia")[0];
if (classMedEle)
classMedEle.disabled = false;
switch (v.value) {
case 'tcp':
case 'udp':
var ipVersion = document.getElementsByName('ip-version')[0].value;
if ((ipVersion == "ipv4")) {
WebUtil.show('servicediv', true);
pbrRulesObj.onTUServiceChange();
} else
WebUtil.show('servicedivip4', true);
break;
case 'service':
WebUtil.show('servicenamediv', true);
break;
case 'application':
WebUtil.show('serviceappdiv', true);
document.getElementsByName('appLabel')[0].innerHTML = "Application";
document.getElementsByName('appCatName')[0].style.display = 'none';
document.getElementsByName('appname')[0].style.display = '';
break;
case 'application category':
WebUtil.show('serviceappdiv', true);
document.getElementsByName('appLabel')[0].innerHTML = "Application Category";
document.getElementsByName('appCatName')[0].style.display = '';
document.getElementsByName('appname')[0].style.display = 'none';
break;
case 'web category/reputation':
WebUtil.show('serviceappdiv', true);
document.getElementsByName('appLabel')[0].innerHTML = "Web Category/Reputation";
document.getElementsByName('appCatName')[0].style.display = 'none';
document.getElementsByName('appname')[0].style.display = 'none';
document.getElementsByName("arm_scanning")[0].disabled = true;
document.getElementsByName("classifyMedia")[0].disabled = true;
break;
case 'protocol':
WebUtil.show('serviceprotodiv', true);
break;
default:
break;
}
this.ShowActionParam(ptype);
}
this.onTUServiceChange = function () {
var tuService = document.getElementsByName('tuServiceOption')[0];
var port1 = document.getElementsByName('port1')[0];
var port2 = document.getElementsByName('port2')[0];
var tuServSrc = document.getElementsByName('tuServSrc')[0];
var tuServcDest = document.getElementsByName('tuServcDest')[0];
if (tuService.checked) {
WebUtil.disableTextField(tuServSrc);
WebUtil.disableTextField(tuServcDest);
WebUtil.enableTextField(port1);
WebUtil.enableTextField(port2);
} else {
WebUtil.disableTextField(port1);
WebUtil.disableTextField(port2);
WebUtil.enableTextField(tuServSrc);
WebUtil.enableTextField(tuServcDest);
}
}
this.onRouterAddFilter = function () {
var source = '';
var dest = '';
var service = '';
var action = '';
var ipVersion = document.getElementsByName('ip-version')[0].value;
var vmsrc = document.getElementsByName('src')[0];
if ((ipVersion == "ipv6") && (vmsrc.value == "localip")) {
alert("'" + vmsrc.value + "' cannot be used for IPv6 ACL");
return;
}
if (vmsrc.value == 'any') {
source = 'any'
} else if (vmsrc.value == 'user') {
source = 'user'
} else if (vmsrc.value == 'localip') {
source = 'localip'
} else if (vmsrc.value == 'host') {
var vm = document.getElementsByName('srchostip')[0];
var vers = (ipVersion == "ipv4") ? "v4" : "v6";
if (JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Source Host IP Address.");
vm.select();
return;
}
source = 'host ' + vm.value;
} else if (vmsrc.value == 'network') {
var vm = document.getElementsByName('sip')[0];
var vers = (ipVersion == "ipv4") ? "v4" : "v6";
if (JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Source Network IP Address.");
vm.select();
return;
}
source = 'network ' + vm.value;
vm = document.getElementsByName('srcnetmask')[0];
if (vers == "v4") {
if (JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Source Network Mask.");
vm.select();
return;
}
source += " " + vm.value;
} else {
if (vm.value != "") {
if (isNaN(vm.value)) {
alert("Invalid Input for Source Network Mask.");
vm.select();
return;
} else if (vm.value < 1 || vm.value > 128) {
alert("Invalid Input for Source Network Mask.");
vm.select();
return;
}
} else {
alert("Invalid Input for Source Network Mask.");
vm.select();
return;
}
source += "/" + vm.value;
}
} else if (vmsrc.value == 'alias') {
var vm = document.getElementsByName('srcalias')[0];
source += vm.value;
}
vmsrc = document.getElementsByName('dest')[0];
if ((ipVersion == "ipv6") && (vmsrc.value == "localip")) {
alert("'" + vmsrc.value + "' cannot be used for IPv6 ACL");
return;
}
if (vmsrc.value == 'any') {
dest = "any";
} else if (vmsrc.value == 'user') {
dest = "user";
} else if (vmsrc.value == 'localip') {
dest = 'localip'
} else if (vmsrc.value == 'host') {
var vm = document.getElementsByName('dsthostip')[0];
var vers = (ipVersion == "ipv4") ? "v4" : "v6";
if (JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Destination Host IP Address.");
vm.select();
return;
}
dest = "host " + vm.value;
} else if (vmsrc.value == 'network') {
var vm = document.getElementsByName('dip')[0];
var vers = (ipVersion == "ipv4") ? "v4" : "v6";
if (JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Destination Network IP Address.");
vm.select();
return;
}
dest = "network " + vm.value;
vm = document.getElementsByName('dstnetmask')[0];
if (vers == "v4") {
if (JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Destination Network Mask.");
vm.select();
return;
}
dest += " " + vm.value;
} else {
if (vm.value != "") {
if (isNaN(vm.value)) {
alert("Invalid Input for Destination Network Mask.");
vm.select();
return;
} else if (vm.value < 1 || vm.value > 128) {
alert("Invalid Input for Destination Network Mask.");
vm.select();
return;
}
} else {
alert("Invalid Input for Destination Network Mask.");
vm.select();
return;
}
dest += "/" + vm.value;
}
} else if (vmsrc.value == 'alias') {
var vm = document.getElementsByName('dstalias')[0];
dest = vm.value;
}
var intRegexp = new RegExp("^[0-9]+$");
var vmservice = document.getElementsByName('service')[0];
if (vmservice.value == 'any')
service = "any";
else if ((vmservice.value == 'tcp') || (vmservice.value == 'udp')) {
var ipVersion = document.getElementsByName('ip-version')[0].value;
var vers = (ipVersion == "ipv4") ? "v4" : "v6";
service = vmservice.value;
var tuServiceOption = "tuSrvSource";
if (vers == "v6") {
tuServiceOption = "tuSrvPort";
} else {
var tuService = document.getElementsByName('tuServiceOption')[0];
if (tuService.checked)
tuServiceOption = "tuSrvPort";
}
if (tuServiceOption == "tuSrvPort") {
var port1 = document.getElementsByName('port1')[0];
if (vers == "v6") {
port1 = document.getElementsByName('port11')[0];
}
if (!port1.value.match(intRegexp) || !(port1.value >= 0 && port1.value <= 65535)) {
alert("Invalid input for Min. Port\nRange: 0-65535");
port1.select();
return;
}
var port2 = document.getElementsByName('port2')[0];
if (vers == "v6") {
port2 = document.getElementsByName('port22')[0];
}
if (!port2.value.match(intRegexp) || !(port2.value >= 0 && port2.value <= 65535)) {
alert("Invalid input for Max. Port\nRange: 0-65535");
port2.select();
return;
}
if (port1.value > port2.value) {
alert("First port of range should be less than the last");
port1.select();
return;
}
service += " " + port1.value;
service += " " + port2.value;
} else {
var tuServSrc = document.getElementsByName('tuServSrc')[0];
if (!tuServSrc.value.match(intRegexp) || !(tuServSrc.value >= 0 && tuServSrc.value <= 65535)) {
alert("Invalid input for source\nRange: 0-65535");
tuServSrc.select();
return;
}
var tuServcDest = document.getElementsByName('tuServcDest')[0];
if (!tuServcDest.value.match(intRegexp) || !(tuServcDest.value >= 0 && tuServcDest.value <= 65535)) {
alert("Invalid input for destination\nRange: 0-65535");
tuServcDest.select();
return;
}
service += " " + "source " + tuServSrc.value;
service += " dest " + tuServcDest.value;
}
} else if (vmservice.value == 'service') {
var vm = document.getElementsByName('servicename')[0];
var index = vm.value.indexOf(' (');
if (index == -1)
service += " " + vm.value;
else
service += " " + vm.value.substring(0, index);
} else if (vmservice.value == 'application') {
var vm = document.getElementsByName("appname")[0];
var index = vm.value.indexOf(' (');
if (index == -1)
service += " app " + vm.value;
else
service += " app " + vm.value.substring(0, index);
} else if (vmservice.value == 'application category') {
var vm = document.getElementsByName('appCatName')[0];
var index = vm.value.indexOf(' (');
if (index == -1)
service += " appcategory " + vm.value;
else
service += " appcategory " + vm.value.substring(0, index);
} else {
var vm = document.getElementsByName('serprotonum')[0];
if (!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 255) {
alert("Invalid input for IP Protocol.\nRange: 0-255");
vm.select();
return;
}
service += " " + vm.value;
}
var vmaction = document.getElementsByName('action')[0];
var vaction = vmaction.value;
action += vaction;
if (vmaction.value == 'forward position') {
vm = document.getElementById('forwardRegularlyInput');
if (vm && vm.value && (!vm.value.match(intRegexp) || vm.value < 1 || vm.value > 2000)) {
alert("Invalid input for Forward regulary position.\nRange: 1-2000");
vm.select();
return;
} else {
if (vm.value != "") {
action += " " + vm.value;
} else {
action = "forward";
}
}
} else if (vmaction.value == 'route ipsec-map') {
var vmValue = WebUtil.trimString(document.getElementById('nameofipsecmap').value);
var vm2 = document.getElementById('ipsecmapPrority');
if (vmValue == "") {
alert("Please specify ipsec-map name.");
return;
}
if (vm2.value && (isNaN(Number(vm2.value)) || vm2.value < 1 || vm2.value > 2000)) {
alert("Invalid input for Forward to ipsec-map Position.\nRange: 1-2000");
vm2.select();
return;
}
if (vm2.value) {
action += " \"" + vmValue + "\" " + " position " + vm2.value;
} else {
action += " \"" + vmValue + "\" ";
}
} else if (vmaction.value == 'route next-hop-list') {
var vmValue = WebUtil.trimString(document.getElementById('nameofnexthoplist').value);
var vm2 = document.getElementById('nexthoplistPosition');
if (vmValue == "") {
alert("Please specify next-hop-list name.");
return;
}
if (vm2.value != "") {
if (isNaN(parseInt(vm2.value)) || vm2.value < 1 || vm2.value > 2000) {
alert("Invalid input for Forward to next-hop-list position.\nRange: 1-2000");
vm2.select();
return;
}
action += " \"" + vmValue + "\" position " + vm2.value;
} else {
action += " \"" + vmValue + "\"";
}
} else if (vmaction.value == 'route tunnel') {
var vm = document.getElementsByName('opcodet')[0];
var vm2 = document.getElementById('tunnelIDPosition');
if (isNaN(parseInt(vm.value)) || vm.value < 1 || vm.value > 2147483647) {
alert("Invalid input for Tunnel Id.\nRange: 1-2147483647");
vm.select();
return;
}
if (vm2.value != "") {
if (isNaN(Number(vm2.value)) || vm2.value < 1 || vm2.value > 2000) {
alert("Invalid input for Tunnel Id position.\nRange: 1-2000");
vm2.select();
return;
}
action += " \"" + vm.value + "\" position " + vm2.value;
} else {
action += " \"" + vm.value + "\"";
}
} else if (vmaction.value == 'route tunnel-group') {
var vm = document.getElementsByName('opcodetgrp')[0];
var vm2 = document.getElementById('tunnelGrpPosition');
if (vm.value == "") {
alert("Select tunnel-group");
return;
}
if (vm2.value != "") {
if (isNaN(Number(vm2.value)) || vm2.value < 1 || vm2.value > 2000) {
alert("Invalid input for Tunnel Group position.\nRange: 1-2000");
vm2.select();
return;
}
action += " \"" + vm.value + "\" position " + vm2.value;
} else {
action += " \"" + vm.value + "\"";
}
}
var e = document.getElementById("accessGroupTxt");
var selectedACL = e.options[e.selectedIndex].value;
if (selectedACL == "--new--") {
selectedACL = document.getElementById("newRoutAcl").value;
}
this.sessionAcl.name = selectedACL;
this.sessionAcl.type = "route";
this.sessionAcl.justadded = false;
this.sessionAcl.newAcl = true;
var len = this.sessionAcl.aces.length;
this.sessionAcl.aces[len] = new Object();
this.sessionAcl.aces[len].ipVersion = (ipVersion == 'ipv6') ? ipVersion : "";
this.sessionAcl.aces[len].sessiontype = (ipVersion == 'ipv6') ? 6 : 4;
this.sessionAcl.aces[len].source = source;
this.sessionAcl.aces[len].dest = dest;
this.sessionAcl.aces[len].service = service;
this.sessionAcl.aces[len].action = action;
this.sessionAcl.aces[len].justadded = false;
this.sessionAcl.aces[len].newfl = true;
var prio = 1;
var ptypeSel = document.getElementsByName('ptype')[0];
if (!(ptypeSel == undefined))
ptypeSel.disabled = false;
for (n = 0; n < this.sessionAcl.aces.length; n++) {
if (this.sessionAcl.aces[n] == null)
continue;
if (!(ptypeSel == undefined))
ptypeSel.disabled = true;
if (prio <= this.sessionAcl.aces[n].prio)
prio = parseInt(this.sessionAcl.aces[n].prio) + 1;
}
this.sessionAcl.aces[len].prio = prio;
var vm = document.getElementById('ftable');
var row = vm.insertRow(vm.childNodes[0].childNodes.length - 1);
row.id = "rs" + len;
row.onclick = function () {
pbrRulesObj.selectFilterRow(this, len);
};
this.allSessionAcl[selectedACL] = clone(this.sessionAcl);
var cell1 = row.insertCell(0);
cell1.id = "r" + len + "c0";
cell1.innerHTML = (ipVersion == 'ipv6') ? 'IPv6' : "IPv4";
var cell1 = row.insertCell(1);
cell1.id = "r" + len + "c1";
cell1.innerHTML = this.sessionAcl.aces[len].source;
var cell2 = row.insertCell(2);
cell2.id = "r" + len + "c2";
cell2.innerHTML = this.sessionAcl.aces[len].dest;
var cell3 = row.insertCell(3);
cell3.id = "r" + len + "c3";
cell3.innerHTML = this.sessionAcl.aces[len].service;
var cell4 = row.insertCell(4);
cell4.id = "r" + len + "c4";
cell4.innerHTML = this.sessionAcl.aces[len].action;
var actionView = this.sessionAcl.aces[len].action;
if (actionView.indexOf("redirect tunnel-group") == 0) {
actionView = "redirect tunnel-group " + document.getElementsByName('opcodetgrp')[0].value;
cell4.innerHTML = actionView;
}
WebUtil.show("addPBRRulesContainer", false);
}
this.cancelAddFilter = function () {
WebUtil.show("addPBRRulesContainer", false);
}
this.getNewServiceCommands = function (fordisplay) {
var commands = new Array();
for (var n = 0; n < pbrRulesObj.newServices.length; n++) {
var len = commands.length;
var nname = pbrRulesObj.newServices[n].name;
if (!fordisplay) {
nname = escape(nname);
}
if (pbrRulesObj.newServices[n].porttype == "list") {
commands[len] = "netservice \"" + nname + "\" " + pbrRulesObj.newServices[n].proto + " " + pbrRulesObj.newServices[n].porttype;
if (pbrRulesObj.newServices[n].ports != null)
commands[len] += " " + pbrRulesObj.newServices[n].ports;
} else {
commands[len] = "netservice \"" + nname + "\" " + pbrRulesObj.newServices[n].proto;
if (pbrRulesObj.newServices[n].port != null)
commands[len] += " " + pbrRulesObj.newServices[n].port;
if ((pbrRulesObj.newServices[n].endport != null) && (pbrRulesObj.newServices[n].endport.length != 0))
commands[len] += " " + pbrRulesObj.newServices[n].endport;
}
if ((pbrRulesObj.newServices[n].alg != null))
commands[len] += " ALG " + pbrRulesObj.newServices[n].alg;
if ((pbrRulesObj.newServices[n]["http-proxy"] != null))
commands[len] += " " + pbrRulesObj.newServices[n]["http-proxy"];
if ((pbrRulesObj.newServices[n]["https-proxy"] != null))
commands[len] += " " + pbrRulesObj.newServices[n]["https-proxy"];
}
if (!fordisplay) {
pbrRulesObj.newServices = [];
}
return commands;
}
this.getNewDesCommands = function (fordisplay) {
var commands = new Array();
for (var n = 0; n < pbrRulesObj.newDestinations.length; n++) {
var commands1 = pbrRulesObj.getDestinationCommands(pbrRulesObj.newDestinations[n], fordisplay);
for (var k = 0; k < commands1.length; k++)
commands[commands.length] = commands1[k];
}
if (!fordisplay) {
pbrRulesObj.newDestinations = [];
}
return commands;
}
this.getRouterAclDiffCommands = function (fordisplay, routingPage) {
var commands = new Array();
var vers = "ip";
if (!routingPage) {
for (var i = 0; i < this.deletedRoutACLNameArr.length; i++) {
var delimiter = this.getPolicyNameDelimiter(this.deletedRoutACLNameArr[i]);
var aclcommand = "no " + vers + " access-list route " + delimiter + this.deletedRoutACLNameArr[i] + delimiter;
commands[commands.length] = aclcommand;
};
}
for (var ij = 0; ij < this.newAddRoutACL.length; ij++) {
var delimiter = this.getPolicyNameDelimiter(this.newAddRoutACL[ij]);
var cmd = "ip access-list route " + delimiter + this.newAddRoutACL[ij] + delimiter;
commands[commands.length] = cmd;
};
for (var name in pbrRulesObj.allSessionAcl) {
policyName = name;
var oldAcl = pbrRulesObj.allOldSessionAcl[name];
var newAcl = pbrRulesObj.allSessionAcl[name];
var len = commands.length;
var bAclCommandAdded = false;
var delimiter = this.getPolicyNameDelimiter(policyName);
var pname = null;
if (fordisplay) {
pname = WebUtil.sgmlEntityEncode(policyName);
} else {
pname = escape(policyName);
}
var vers = newAcl.type == "v6-sess" ? "ipv6" : "ip";
if (newAcl.aces.length > 0 && !pname) {
alert("Enter a name for the policy");
return ["false"];
}
if (!pname) {
return ["true"];
}
if (this.deletedRoutACLNameArr.indexOf(pname) == -1) {
var aclcommand = vers + " access-list route " + delimiter + pname + delimiter;
if (commands.indexOf(aclcommand) > -1) {
commands.splice(commands.indexOf(aclcommand), 1);
}
if (oldAcl == null) {
commands[commands.length] = aclcommand;
bAclCommandAdded = true;
for (var n = 0; n < newAcl.aces.length; n++) {
if (newAcl.aces[n] == null)
continue;
var ipVersion = newAcl.aces[n].ipVersion;
var prio = newAcl.aces[n].prio;
var source = newAcl.aces[n].source;
source = this.encodeSourceDest(fordisplay, source);
var dest = newAcl.aces[n].dest;
dest = this.encodeSourceDest(fordisplay, dest);
var service = newAcl.aces[n].service;
var action = newAcl.aces[n].action;
action = this.encodeAction(fordisplay, action);
if (newAcl.aces[n].opcode != null)
action += " " + newAcl.aces[n].opcode;
if (source != null)
source = JsspCore.trim(source);
if (dest != null)
dest = JsspCore.trim(dest);
if (service != null)
service = JsspCore.trim(service);
if (action != null)
action = JsspCore.trim(action);
var nocmd = "";
if (fordisplay)
nocmd = "\t";
else
nocmd = aclcommand + " ";
if (ipVersion) {
nocmd += JsspCore.trim(ipVersion);
nocmd += " ";
}
nocmd += pbrRulesObj.getPrefix(source, 1);
nocmd += " ";
nocmd += pbrRulesObj.getPrefix(dest, 2);
nocmd += " ";
if ((service.indexOf('tcp') == 0) || (service.indexOf('udp') == 0)) {
var id = service.indexOf('-');
if (id != -1)
service = service.substring(0, id) + " " + service.substring(id + 1);
nocmd += service;
} else if (service == 'any')
nocmd += "any";
else {
if (service.match(new RegExp("app (.*)"))) {
nocmd += " app ";
queue = null;
service = RegExp.$1;
} else if (service.match(new RegExp("appcategory (.*)"))) {
nocmd += "appcategory ";
queue = null;
service = RegExp.$1;
}
var sname = WebUtil.sgmlEntityEncode(service);
if (!fordisplay) {
sname = escape(sname);
}
nocmd += '\"' + sname + '\"';
}
nocmd += " " + action;
commands[commands.length] = nocmd;
}
} else {
for (var n = 0; n < oldAcl.aces.length; n++) {
if (oldAcl.aces[n] == null)
continue;
var prio = oldAcl.aces[n].prio;
var source = oldAcl.aces[n].source;
source = this.encodeSourceDest(fordisplay, source)
var dest = oldAcl.aces[n].dest;
dest = this.encodeSourceDest(fordisplay, dest);
var service = oldAcl.aces[n].service;
var action = oldAcl.aces[n].action;
action = this.encodeAction(fordisplay, action);
if (oldAcl.aces[n].opcode != null)
action += " " + oldAcl.aces[n].opcode;
if (source != null)
source = JsspCore.trim(source);
if (dest != null)
dest = JsspCore.trim(dest);
if ((service.indexOf('tcp') == 0) || (service.indexOf('udp') == 0)) {
var id = service.indexOf('-');
if (id != -1)
service = service.substring(0, id) + " " + service.substring(id + 1);
}
if (service != null)
service = JsspCore.trim(service);
if (action != null)
action = JsspCore.trim(action);
var bFound = false;
var oldace = oldAcl.aces[n];
for (i = 0; i < newAcl.aces.length; i++) {
var newace = newAcl.aces[i];
if (newace == null)
continue;
if ((oldace.source == newace.source) &&
(oldace.dest == newace.dest) &&
(oldace.service == newace.service) &&
(oldace.action == newace.action) &&
(oldace.sessiontype == newace.sessiontype))
bFound = true;
}
if (!bFound) {
if (!bAclCommandAdded) {
commands[commands.length] = aclcommand;
bAclCommandAdded = true;
}
var nocmd = "";
if (fordisplay)
nocmd = "\tno ";
else
nocmd = aclcommand + " no ";
nocmd += (oldace.sessiontype == '6') ? 'ipv6' : "";
nocmd += " ";
if (aclcommand.indexOf("ip access-list session") == -1) {
nocmd += pbrRulesObj.getPrefix(source, 1);
nocmd += " ";
nocmd += pbrRulesObj.getPrefix(dest, 2);
nocmd += " ";
} else {
nocmd += pbrRulesObj.getPrefix2(source, 1);
nocmd += " ";
nocmd += pbrRulesObj.getPrefix2(dest, 2);
nocmd += " ";
}
if ((service.indexOf('tcp') == 0) || (service.indexOf('udp') == 0)) {
var id = service.indexOf('-');
if (id != -1)
service = service.substring(0, id) + " " + service.substring(id + 1);
nocmd += service;
} else if (service == 'any')
nocmd += "any";
else {
if (service.match(new RegExp("app (.*)"))) {
nocmd += " app ";
queue = null;
service = RegExp.$1;
} else if (service.match(new RegExp("appcategory (.*)"))) {
nocmd += "appcategory ";
queue = null;
service = RegExp.$1;
}
var sname = WebUtil.sgmlEntityEncode(service);
if (!fordisplay) {
sname = escape(sname);
}
nocmd += sname;
}
if (action.indexOf("redirect tunnel-group") == 0) {
var tunnelGrpNmae = WebUtil.trimString(action.substring(21));
action = "redirect tunnel-group " + "\"" + tunnelGrpNmae + "\"";
}
var tmpStr = action.split(" ");
if (tmpStr[0] == "src-nat" || tmpStr[0] == "deny" || tmpStr[0] == "forward") {
action = tmpStr[0];
}
if (tmpStr[0] == "route" && (tmpStr[1] == "next-hop-list" || tmpStr[1] == "ipsec-map" || tmpStr[1] == "tunnel" || tmpStr[1] == "tunnel-group") && tmpStr.indexOf("position") > -1) {
tmpStr.splice(tmpStr.indexOf("position"), 2);
action = tmpStr.toString().replace(/,/g, " ");
}
nocmd += " " + action;
commands[commands.length] = nocmd;
}
}
for (n = 0; n < newAcl.aces.length; n++) {
if (newAcl.aces[n] == null)
continue;
var ipVersion = newAcl.aces[n].ipVersion;
var prio = newAcl.aces[n].prio;
var source = newAcl.aces[n].source;
source = this.encodeSourceDest(fordisplay, source);
var dest = newAcl.aces[n].dest;
dest = this.encodeSourceDest(fordisplay, dest);
var service = newAcl.aces[n].service;
var action = newAcl.aces[n].action;
action = this.encodeAction(fordisplay, action);
if (newAcl.aces[n].opcode != null)
action += " " + newAcl.aces[n].opcode;
if (source != null)
source = JsspCore.trim(source);
if (dest != null)
dest = JsspCore.trim(dest);
if (service != null)
service = JsspCore.trim(service);
if (action != null)
action = JsspCore.trim(action);
var bFound = false;
var priochanged = false;
var newace = newAcl.aces[n];
for (i = 0; i < oldAcl.aces.length; i++) {
var oldace = oldAcl.aces[i];
if (oldace == null)
continue;
if ((oldace.source == newace.source) &&
(oldace.dest == newace.dest) &&
(oldace.service == newace.service) &&
(oldace.action == newace.action) &&
(oldace.sessiontype == newace.sessiontype)) {
if (oldace.prio != newace.prio) {
bFound = false;
priochanged = true;
} else
bFound = true;
}
}
if (!bFound) {
if (!bAclCommandAdded) {
commands[commands.length] = aclcommand;
bAclCommandAdded = true;
}
var nocmd = "";
if (fordisplay)
nocmd = "\t";
else
nocmd = aclcommand + " ";
if (ipVersion) {
nocmd += ipVersion + " ";
}
nocmd += " ";
nocmd += pbrRulesObj.getPrefix(source, 1);
nocmd += " ";
nocmd += pbrRulesObj.getPrefix(dest, 2);
nocmd += " ";
if ((service.indexOf('tcp') == 0) || (service.indexOf('udp') == 0)) {
var id = service.indexOf('-');
if (id != -1)
service = service.substring(0, id) + " " + service.substring(id + 1);
nocmd += service;
} else if (service == 'any')
nocmd += "any";
else {
if (service.match(new RegExp("app (.*)"))) {
nocmd += " app ";
queue = null;
service = RegExp.$1;
} else if (service.match(new RegExp("appcategory (.*)"))) {
nocmd += "appcategory ";
queue = null;
service = RegExp.$1;
}
var sname = WebUtil.sgmlEntityEncode(service);
if (!fordisplay) {
sname = escape(sname);
}
nocmd += '\"' + sname + '\"';
}
nocmd += " " + action;
commands[commands.length] = nocmd;
}
}
}
}
if (fordisplay && bAclCommandAdded) {
commands[commands.length] = "!";
}
}
return commands;
}
this.getPolicyNameDelimiter = function (pname) {
var delimiter = "\"";
if (pname.search("\"") > -1) {
delimiter = "\'";
} else if (pname.search("\"") > -1 && pname.search("\'") > -1) {
delimiter = "";
}
return delimiter;
}
this.encodeSourceDest = function (fordisplay, action) {
if (("any" == action) || (action == "localip") || (0 == action.indexOf("host")) || (0 == action.indexOf("network")) || (0 == action.indexOf("mswitch")) || (0 == action.indexOf("alias"))) {
return action;
} else {
var a = WebUtil.sgmlEntityEncode(action);
if (!fordisplay)
a = WebUtil.sgmlEntityEncodeII(a);
return "\"" + a + "\"";
}
}
this.encodeAction = function (fordisplay, action) {
var a = "";
var i = action.indexOf("ssi-group");
if (-1 != i) {
var s = action.substr(i + 10);
var j = s.indexOf(" direction");
var str = s.slice(0, j - 1);
str = WebUtil.sgmlEntityEncode(str);
if (!fordisplay)
str = WebUtil.sgmlEntityEncodeII(str);
a = action.slice(0, i + 10) + "\"" + str + "\"" + s.substr(j);
}
return ("" == a) ? action : a;
}
this.getPrefix = function (txt, srcdst) {
var newtxt = txt.slice(1, txt.length - 1);
if (txt == 'any') {
return "any";
} else if (txt == 'localip') {
return "localip";
} else if (txt == 'user') {
return "user";
} else if (txt == 'mswitch') {
return "alias \"mswitch\"";
} else if ((txt.indexOf('host ') == 0) || (txt.indexOf('network ') == 0) || (txt.indexOf('alias ') == 0)) {
return txt;
} else if (pbrRulesObj.isNetwork(newtxt)) {
return "network " + newtxt;
} else {
return "alias " + txt;
}
}
this.getPrefix2 = function (txt, srcdst) {
var newtxt = txt.slice(1, txt.length - 1);
if (txt == 'any') {
return "any";
} else if (txt == 'localip') {
return "localip";
} else if (txt == 'user') {
return "user";
} else if (txt == 'mswitch') {
return "alias \"mswitch\"";
} else if ((txt.indexOf('host ') == 0) || (txt.indexOf('network ') == 0) || (txt.indexOf('alias ') == 0)) {
return txt;
} else if (pbrRulesObj.isNetwork(newtxt)) {
return "network " + newtxt;
} else {
return "alias " + txt;
}
}
this.isNetwork = function (src) {
if (src == null)
return false;
var ips = src.split(' ');
var ipv6 = src.split('/');
if (ipv6.length > 1) {
var msg = (WebUtil.validateIP(ipv6[0], "v6").length);
if (msg.length > 0 || ipv6[1].match(/[0-9]+/) == null)
return false;
} else {
for (d = 0; d < ips.length; d++) {
if (ips[d].length == 0)
continue;
var msg = WebUtil.validateIP(ips[d], "all");
if (msg.length > 0)
return false;
}
}
return true;
}
this.selectFilterRow = function (t) {
var totalRows = document.getElementById('ftable').rows.length - 2;
if (t.className == "selectedtr") {
t.className = "";
document.getElementById('deletefilter').disabled = true;
} else {
t.className = "selectedtr";
document.getElementById('deletefilter').disabled = false;
}
document.getElementById('deletefilter').onclick = function () {
pbrRulesObj.deleteFilter(t);
};
}
this.deleteFilter = function (_this) {
var ipversion;
for (n = 0; n < this.sessionAcl.aces.length; n++) {
if (this.sessionAcl.aces[n] == null) {
continue;
}
ipversion = (this.sessionAcl.aces[n].sessiontype === '6') ? '6' : '4';
if ((_this.cells[0].textContent.slice(-1) == ipversion) &&
(_this.cells[1].textContent == this.sessionAcl.aces[n].source) &&
(_this.cells[2].textContent == this.sessionAcl.aces[n].dest) &&
(_this.cells[3].textContent == this.sessionAcl.aces[n].service) &&
(WebUtil.trimString(_this.cells[4].textContent) == WebUtil.trimString(this.sessionAcl.aces[n].action.replace(/&#39;/g, "\'"))) &&
(!_this.cells[7] || (WebUtil.trimString(_this.cells[7].textContent) == this.sessionAcl.aces[n].queue))
) {
this.sessionAcl.aces[n] = null;
}
}
this.allSessionAcl[this.sessionAcl.name] = clone(this.sessionAcl);
document.getElementById('ftable').deleteRow(_this.rowIndex);
document.getElementById('deletefilter').disabled = true;
}
this.addNewDestRule = function () {
var tableHTML = "<h3 class='sectiontitle' align='left'>Add Rule</h2>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Rule Type</td>";
tableHTML += "<td><select name='ruletype' OnChange='pbrRulesObj.changeRuleType()'><option value='host'>host</option>";
tableHTML += "<option value='name'>name</option><option value='network'>network</option><option value='range'>range</option></select></td></tr>";
tableHTML += "<tr><td colspan='2'><table id='tr_IP'><tr align='left'><td class='labelcell' width='40%'>IP Address</td>";
tableHTML += "<td><input type='textbox' name='iaddr' size='13'></td></tr></table></td></tr>";
if (document.getElementById('ip-version').value == "ipv4") {
tableHTML += "<tr><td colspan='2'><table id='tr_Mask'><tr align='left'><td class='labelcell' width='40%'>Network Mask/Range</td>";
tableHTML += "<td><input type='textbox' name='netmask' size='13' disabled></td></tr></table></td></tr>";
} else {
tableHTML += "<tr><td colspan='2'><table id='tr_Mask'><tr align='left'><td class='labelcell' width='40%'>Range</td>";
tableHTML += "<td><input type='textbox' name='Range' size='13' disabled></td></tr></table></td></tr>";
}
tableHTML += "<tr><td colspan='2'><table id='tr_Name'><tr align='left'><td class='labelcell' width='40%'>Name</td>";
tableHTML += "<td><input type='textbox' name='name'></td></tr></table></td></tr>";
tableHTML += "<tr><td align='right' colspan='2'><input class='button' type='button' value='Cancel' OnClick='pbrRulesObj.CancelNewDestRule()'> <input class='button' type='button' value='Add' OnClick='pbrRulesObj.onAddNewDestRule()'></td></tr>";
tableHTML += "</table>";
var vm = WebUtil.show('add', true);
vm.innerHTML = tableHTML;
WebUtil.sortOptions(document.getElementsByName("ruletype")[0]);
WebUtil.show('tr_Name', false);
}
this.applyChanges = function () {
var service = (pbrRulesObj.newDestination.name) ? pbrRulesObj.newDestination.name : document.getElementsByName("destination")[0].value;
if (service.length == 0) {
alert("Enter a valid destination name");
return;
}
var vm = document.getElementsByName('invert')[0];
if (vm.checked)
pbrRulesObj.newDestination.invert = true;
else
pbrRulesObj.newDestination.invert = false;
pbrRulesObj.newDestination.ipVersion = document.getElementById('ip-version').value;
pbrRulesObj.newDestinations[pbrRulesObj.newDestinations.length] = pbrRulesObj.newDestination;
vm = document.getElementsByName('srcalias')[0];
for (var i = 0; i < vm.options.length; i++) {
if (service.toLowerCase() == vm.options[i].value.toLowerCase()) {
alert("Destination name already exists.");
return;
}
}
WebUtil.show('add', false);
WebUtil.show('MoreEdit', false);
vm.options[vm.options.length] = new Option(service, service);
vm = document.getElementsByName('dstalias')[0];
vm.options[vm.options.length] = new Option(service, service);
}
this.CancelNewDestRule = function () {
WebUtil.show('add', false);
}
this.onAddNewDestRule = function () {
var type = document.getElementsByName('ruletype')[0].value;
var vm = document.getElementsByName('iaddr')[0];
var iaddr = vm.value;
var nameObj = document.getElementsByName('name')[0];
var descObj = document.getElementsByName('dest_desc')[0];
var strName = (nameObj != null) ? nameObj.value : "";
var strDesc = (descObj != null) ? descObj.value : "";
var vers = (document.getElementById('ip-version').value == "ipv4") ? "v4" : "v6";
if ((type == "network" || type == "host") && (WebUtil.validateIP(iaddr, vers) != "")) {
alert("Invalid ip address");
vm.select();
return;
}
if ((type == "network") && vers == "v6") {
var splitipv6 = vm.value.split("/");
if ((splitipv6.length == 2) && (WebUtil.validateIP(splitipv6[0], "v6") == "")) {
if ((!splitipv6[1]) || (!splitipv6[1].match(/^[0-9]+$/)) || (splitipv6[1] < 0) || (splitipv6[1] > 128)) {
alert("Enter Valid Network Ipaddress");
return;
}
} else {
alert("Enter Valid Network Ipaddress");
return;
}
}
if (type == "range") {
var vm1;
vm1 = (vers == "v6") ? document.getElementsByName('Range')[0] : document.getElementsByName('netmask')[0];
if (WebUtil.validateIP(vm1.value, vers) != "") {
alert("Invalid range address");
vm1.select();
return;
}
}
var len = pbrRulesObj.newDestination.rules.length;
var p = 1;
for (k = 0; k < pbrRulesObj.newDestination.rules.length; k++) {
if (p <= pbrRulesObj.newDestination.rules[k].prio)
p = parseInt(pbrRulesObj.newDestination.rules[k].prio) + 1;
}
pbrRulesObj.newDestination.rules[len] = new Object();
pbrRulesObj.newDestination.rules[len].prio = p;
pbrRulesObj.newDestination.rules[len].type = type;
pbrRulesObj.newDestination.rules[len].ipaddr = iaddr;
pbrRulesObj.newDestination.rules[len].name = strName;
if (document.getElementById('ip-version').value == "ipv4") {
pbrRulesObj.newDestination.rules[len].netmask = document.getElementsByName('netmask')[0].value;
} else {
pbrRulesObj.newDestination.rules[len].range = document.getElementsByName('Range')[0].value;
}
WebUtil.show('add', false);
pbrRulesObj.AddNewDestination(false, false);
}
this.storeName = function () {
var vm = document.getElementsByName('destination')[0];
var value = vm.value
if (value && value.match(" ")) {
alert("Enter a valid destination name. Space are not allowed.")
return;
}
pbrRulesObj.newDestination.name = vm.value;
}
this.storeInvert = function () {
var vm = document.getElementsByName('invert')[0];
if (vm.checked)
pbrRulesObj.newDestination.invert = true;
else
pbrRulesObj.newDestination.invert = false;
}
this.storeDesc = function () {
pbrRulesObj.newDestination.description = document.getElementsByName('dest_desc')[0].value;
}
this.deleteDestRule = function (index) {
if (!confirm("Are you sure you want to delete the destination rule?"))
return;
pbrRulesObj.newDestination.rules[index].del = "22";
pbrRulesObj.AddNewDestination(false, false);
}
this.moveUpDestRule = function (index) {
if (index == 0)
return;
for (n = index - 1; n >= 0; n--) {
if (pbrRulesObj.newDestination.rules[n] != null) {
var sess = pbrRulesObj.newDestination.rules[n];
pbrRulesObj.newDestination.rules[n] = pbrRulesObj.newDestination.rules[index];
pbrRulesObj.newDestination.rules[index] = sess;
var prio = pbrRulesObj.newDestination.rules[n].prio;
pbrRulesObj.newDestination.rules[n].prio =
pbrRulesObj.newDestination.rules[index].prio;
pbrRulesObj.newDestination.rules[index].prio = prio;
pbrRulesObj.AddNewDestination(false, false);
return;
}
}
}
this.getDestinationCommands = function (dest, bDisplay) {
var service = dest.name;
var dname = WebUtil.sgmlEntityEncode(dest.name);
if (!bDisplay)
dname = WebUtil.sgmlEntityEncodeII(dname);
var commands1 = new Array();
var modecommand;
if (dest.ipVersion == "ipv4") {
modecommand = "netdestination \"" + dname + "\"";
} else {
modecommand = "netdestination6 \"" + dname + "\"";
}
commands1[commands1.length] = modecommand;
if (dest.invert) {
if (bDisplay)
commands1[commands1.length] = "\tinvert";
else
commands1[commands1.length] = modecommand + " invert";
} else {
if (bDisplay)
commands1[commands1.length] = "\tno invert";
else
commands1[commands1.length] = modecommand + " no invert";
}
var descCmd = (dest.description == undefined || dest.description == "") ? " no description" : " description " + dest.description;
commands1[commands1.length] = (bDisplay) ? descCmd : modecommand + descCmd;
for (i = 0; i < dest.rules.length; i++) {
var cm = ''
if (bDisplay)
cm = '\t';
else
cm = modecommand;
if (dest.rules[i].del != null)
cm += " no";
cm += " " + dest.rules[i].type;
if (dest.rules[i].type == "host" || dest.rules[i].type == "network" || dest.rules[i].type == "range")
cm += " " + dest.rules[i].ipaddr;
else if (dest.rules[i].type == "name")
cm += " " + dest.rules[i].name;
if ((dest.ipVersion == "ipv4") && (dest.rules[i].netmask.length > 0)) {
cm += " " + dest.rules[i].netmask;
} else if ((dest.ipVersion == "ipv6") && (dest.rules[i].range.length > 0)) {
cm += " " + dest.rules[i].range;
}
cm += " position " + dest.rules[i].prio;
commands1[commands1.length] = cm;
}
if (bDisplay)
commands1[commands1.length] = "!";
return commands1;
}
this.moveDownDestRule = function (index) {
if (index == pbrRulesObj.newDestination.rules.length - 1)
return;
var n = index;
n++;
for (; n < pbrRulesObj.newDestination.rules.length; n++) {
if (pbrRulesObj.newDestination.rules[n] != null) {
var sess = pbrRulesObj.newDestination.rules[n];
pbrRulesObj.newDestination.rules[n] = pbrRulesObj.newDestination.rules[index];
pbrRulesObj.newDestination.rules[index] = sess;
var prio = pbrRulesObj.newDestination.rules[n].prio;
pbrRulesObj.newDestination.rules[n].prio =
pbrRulesObj.newDestination.rules[index].prio;
pbrRulesObj.newDestination.rules[index].prio = prio;
pbrRulesObj.AddNewDestination(false, false);
return;
}
}
}
this.changeRuleType = function () {
var sel = document.getElementsByName('ruletype')[0].value;
var ipver = document.getElementById('ip-version').value;
var vm;
if (ipver == "ipv4") {
vm = document.getElementsByName('netmask')[0];
if (sel == 'host') {
vm.disabled = true;
vm.value = '';
} else {
vm.disabled = false;
}
} else {
vm = document.getElementsByName('Range')[0];
if (sel == 'range') {
vm.disabled = false;
}
}
if (sel == "host" || sel == "network" || sel == "range") {
WebUtil.show('tr_IP', true);
WebUtil.show('tr_Mask', true);
WebUtil.show('tr_Name', false);
} else if (sel == "name") {
WebUtil.show('tr_IP', false);
WebUtil.show('tr_Mask', false);
WebUtil.show('tr_Name', true);
}
}
this.onCSP = function () {
var vm = document.getElementsByName('serproto');
if (vm[2].checked) {
WebUtil.show('portstuff1', false);
WebUtil.show('portstuff2', false);
WebUtil.show('porttype', false);
} else {
WebUtil.show('portstuff1', true);
WebUtil.show('portstuff2', true);
WebUtil.show('porttype', true);
var porttype = document.getElementsByName('port_type');
porttype[0].checked = true;
pbrRulesObj.onHidePortTypes(false);
}
}
this.onAlgChange = function () {
var vm = document.getElementsByName('alg-protocol');
var vm1 = document.getElementsByName('alg')[0];
if (vm[0].checked) {
vm1.disabled = true;
vm1.value = "";
} else if (vm[1].checked) {
vm1.disabled = true;
vm1.value = "";
} else {
vm1.disabled = false;
}
}
this.onHidePortTypes = function (flag) {
if (flag) {
WebUtil.show('portstuff1', false);
WebUtil.show('portstuff2', false);
WebUtil.show('tlistport', true);
} else {
WebUtil.show('portstuff1', true);
WebUtil.show('portstuff2', true);
WebUtil.show('tlistport', false);
}
}
}
function pbrTarget() {
this.orgNameArr = [];
this.orgPbrTargetStr = [];
this.commands = [];
this.delCommands = [];
this.getPBRTargetHTML = function () {
var tableHTML = "";
tableHTML += "<div class='genericcontainer'> ";
tableHTML += "<div class='containerheader' align='left'><h3>Target</h3></div>";
tableHTML += "<table id='pbrTargetTable' class='datatable zebrastrip'>";
tableHTML += "<tr><th>PBR Rule Name</th><th>Type</th><th>Target</th><th>Action</th></tr>";
for (var i = 0; i < remoteNodeTablesData.pbrTarget.length; i++) {
this.orgNameArr.push(remoteNodeTablesData.pbrTarget[i].name + " " + remoteNodeTablesData.pbrTarget[i].type + " " + remoteNodeTablesData.pbrTarget[i].target);
this.orgPbrTargetStr.push(JSON.stringify(remoteNodeTablesData.pbrTarget[i]));
tableHTML += "<tr align='left'>";
tableHTML += "<td>" + remoteNodeTablesData.pbrTarget[i].name + "</td>";
tableHTML += "<td>" + remoteNodeTablesData.pbrTarget[i].type + "</td>";
tableHTML += "<td>" + remoteNodeTablesData.pbrTarget[i].target + "</td>";
tableHTML += "<td class='actionscell' valign='center'><input type='button' class='button' value='Edit' onclick='pbrTargetObj.addEditPBRTargetHTML(this)'> <input  class='button' type='button' onclick='pbrTargetObj.deleteTarget(this)' value='Delete'></td>";
tableHTML += "</tr>";
}
tableHTML += "<tr><td colspan='4'><input type='button' class='button' value='Add' onClick='pbrTargetObj.addEditPBRTargetHTML(this)'></tr></table>";
tableHTML += "</div><div id='addEditPBRTargetContainer'></div>";
document.getElementById("pbrTargetContainer").innerHTML = tableHTML;
}
this.addEditPBRTargetHTML = function (ele, obj) {
var tr = ele.parentNode.parentNode;
var name = tr.childNodes[0].textContent;
if (ele.value == "Add") {
name = "";
}
var tableHTML = "";
tableHTML += "<div class='genericcontainer'> ";
tableHTML += "<table class='datatable'>";
tableHTML += "<td colspan='6'><div class='containerheader' align='left'><h3>Add/Edit Target</h3></div></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>PBR Rule Name</td>";
tableHTML += "<td>";
tableHTML += "<select onchange='pbrTargetObj.showHideAddnPopulate(this)' id='accessGroupTargetTxt'> ";
tableHTML += pbrRulesObj.getPBRNamesDD(false);
tableHTML += "</select><input type='text' style='display:none' id='newRoutAclTarget'></td>";
tableHTML += "</tr><tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Type</td>";
tableHTML += "<td><input type=radio ";
if (ele.value == "Edit") {
tableHTML += " disabled ";
}
tableHTML += " checked onchange='pbrTargetObj.showHideRightTarget(this)' name=type value='vlan'>VLAN <input onchange='pbrTargetObj.showHideRightTarget(this)' ";
if (ele.value == "Edit") {
tableHTML += " disabled ";
}
tableHTML += " type=radio name=type value='role'>User Role</td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Target</td>";
tableHTML += "<td><select id='poolvlanidTarget' >" + pbrRulesObj.getVlanDD() + "</select><select style='display:none;' id='targetRoles'>" + RemoteNodeData.getUserRoleDD() + "</select></td>";
tableHTML += "</tr>";
tableHTML += "</table>";
tableHTML += "<tr><td colspan='4'><input type='button' class='button' value='Done' onClick='pbrTargetObj.addEditPBRTarget(this,\"" + tr.rowIndex + "\",\"" + name + "\")'> <input type='button' class='button' value='Cancel'  onClick='pbrTargetObj.canclePBRTarget()'></tr></table>";
document.getElementById("addEditPBRTargetContainer").innerHTML = tableHTML;
WebUtil.show("addEditPBRTargetContainer", true);
if (ele.value == "Edit") {
WebUtil.show("accessGroupTargetTxt", false);
WebUtil.show("newRoutAclTarget", true);
var radio = document.getElementsByName("type");
var vlanDD = document.getElementById("poolvlanidTarget");
document.getElementById("newRoutAclTarget").value = tr.childNodes[0].textContent;
document.getElementById("newRoutAclTarget").readOnly = true;
for (var i = 0; i < radio.length; i++) {
if (radio[i].value == tr.childNodes[1].textContent) {
radio[i].checked = true;
}
}
var ele = {};
if (tr.childNodes[1].textContent == "vlan") {
ele.value = "vlan";
this.showHideRightTarget(
ele
);
vlanDD.value = tr.childNodes[2].textContent;
} else {
this.showHideRightTarget({
"ele": "role"
});
document.getElementById("targetRoles").value = tr.childNodes[2].textContent;
}
}
}
this.showHideAddnPopulate = function (e) {
if (e) {
var value = e.options[e.selectedIndex].value;
if (value == "new") {
document.getElementById("newRoutAclTarget").style.display = "block";
} else {
document.getElementById("newRoutAclTarget").style.display = "none";
}
}
}
this.canclePBRTarget = function () {
WebUtil.show("addEditPBRTargetContainer", false);
}
this.addEditPBRTarget = function (ele, index, name) {
var status = name ? "edit" : "new";
var newPBR = document.getElementById("newRoutAclTarget").value;
var radio = document.getElementsByName("type");
var radioValue = "";
var target = "";
var pbrRuleNameDD = document.getElementById("accessGroupTargetTxt");
var pbrRuleNameValue = "";
if (pbrRuleNameDD.options.length)
pbrRuleNameValue = pbrRuleNameDD.options[pbrRuleNameDD.selectedIndex].value;
var vlanDD = document.getElementById("poolvlanidTarget");
var table = document.getElementById("pbrTargetTable");
var len = table.rows.length
len = len ? len - 1 : 0;
if (status == "edit") {
pbrRuleNameValue = name;
len = index;
table.deleteRow(len);
}
for (var i = 0; i < radio.length; i++) {
if (radio[i].checked) {
radioValue = radio[i].value;
}
}
if (pbrRuleNameValue == "new") {
pbrRuleNameValue = document.getElementById("newRoutAclTarget").value;
if (!pbrRuleNameValue) {
alert("Please add PBR Rule Name under PBR rules");
return;
}
}
if (!pbrRuleNameValue) {
alert("Please add PBR Rule Name under PBR rules");
return;
}
if (radioValue == "vlan") {
if (!vlanDD.options.length) {
alert("Please add a VLAN under Networking tab");
return;
}
target = vlanDD.options[vlanDD.selectedIndex].value;
if (!target) {
alert("Please select VLAN");
return;
}
} else {
var targetRoles = document.getElementById("targetRoles");
target = targetRoles.options[targetRoles.selectedIndex].value;
}
if (status == "new") {
for (var i = 1; i < table.rows.length - 1; i++) {
var newVal = pbrRuleNameValue + " " + radioValue + " " + target;
var tableVal = table.rows[i].cells[0].innerHTML + " " + table.rows[i].cells[1].innerHTML + " " + table.rows[i].cells[2].innerHTML;
if (newVal == tableVal) {
alert("Target already present.")
return;
}
};
}
var row = table.insertRow(len);
row.setAttribute("align", "left");
var cell1 = row.insertCell(0);
var cell2 = row.insertCell(1);
var cell3 = row.insertCell(2);
var cell4 = row.insertCell(3);
cell4.setAttribute("class", "actionscell");
cell4.setAttribute("valign", "center");
cell1.innerHTML = pbrRuleNameValue;
cell2.innerHTML = radioValue;
cell3.innerHTML = target;
cell4.innerHTML = "<input type='button' class='button' value='Edit' onclick='pbrTargetObj.addEditPBRTargetHTML(this)'> <input  class='button' type='button' onclick='pbrTargetObj.deleteTarget(this)' value='Delete'>";
this.canclePBRTarget();
}
this.generateCommands = function (viewOnly) {
var currenPBRTarget = [];
var command = [];
var table = document.getElementById("pbrTargetTable");
var tr = table.childNodes[0].childNodes;
var currentNameArr = [];
var j = 0;
for (var i = 1; i < tr.length - 1; i++) {
currenPBRTarget[j] = {}
currenPBRTarget[j].name = tr[i].childNodes[0].textContent;
currenPBRTarget[j].type = tr[i].childNodes[1].textContent;
currenPBRTarget[j].target = tr[i].childNodes[2].textContent;
currentNameArr.push(currenPBRTarget[j].name + " " + currenPBRTarget[j].type + " " + currenPBRTarget[j].target);
j++;
};
for (var i = 0; i < currentNameArr.length; i++) {
if (this.orgNameArr.indexOf(currentNameArr[i]) == -1) {
for (var j = 0; j < currenPBRTarget.length; j++) {
if (currenPBRTarget[j].name + " " + currenPBRTarget[j].type + " " + currenPBRTarget[j].target == currentNameArr[i]) {
if (currenPBRTarget[j].type == "vlan") {
var cmd = "interface vlan " + currenPBRTarget[j].target + " ip access-group " + currenPBRTarget[j].name + " in";
} else {
var cmd = "routing-policy-map role " + currenPBRTarget[j].target + " access-list " + currenPBRTarget[j].name;
}
this.commands.push(cmd);
break;
}
}
}
};
this.commands = this.delCommands.concat(this.commands);
}
this.deleteTarget = function (ele) {
var table = document.getElementById("pbrTargetTable");
var tr = ele.parentNode.parentNode;
var trRowindex = tr.rowIndex;
var name = tr.childNodes[0].textContent;
var type = tr.childNodes[1].textContent;
var target = tr.childNodes[2].textContent;
if (type == "vlan") {
var cmd = "interface vlan " + target + " " + "no ip access-group " + name + " in";
} else {
var cmd = "no routing-policy-map role " + target;
}
this.delCommands.push(cmd);
table.deleteRow(trRowindex);
pbrTargetObj.canclePBRTarget();
}
this.showHideRightTarget = function (ele) {
if (ele.value == 'vlan') {
WebUtil.show("poolvlanidTarget", true);
WebUtil.show("targetRoles", false);
} else {
WebUtil.show("poolvlanidTarget", false);
WebUtil.show("targetRoles", true);
}
}
}
function nextHop() {
var nativeNextHopObj = {};
var alteredNextHopObj = {};
var displaycommands = [];
var cliCommands = [];
var addEditIPPriSt = "";
var deletedNextHopNameArr = [];
this.nextHopDspCmd = [];
this.nextHopCmd = [];
this.getHTML = function () {
var dataRows = JSON.parse(JSON.stringify(remoteNodeTablesData.nextHopValueArr));
var tableHTML = "";
var nameArr = [];
tableHTML += "<div class='genericcontainer'> ";
tableHTML += "<table id='nextHopConfiguration' class='datatable zebrastrip'><tr class='datatableplaintr'>";
tableHTML += "<td colspan='6'><div class='containerheader' align='left'><h3>Nexthop Configuation</h3></div></td></tr>";
tableHTML += "<tr><th>Nexthop-list Name</th><th>Nexthop-list IPs </th><th>Preemptive Failover</th>";
tableHTML += "<th>Action</th></tr>";
for (var i = 0; i < dataRows.length; i++) {
var name = dataRows[i][0];
if (deletedNextHopNameArr.indexOf(name) > -1) {
dataRows.splice(i, 1);
} else {
nameArr.push(name);
}
}
for (var key in alteredNextHopObj) {
if (!nativeNextHopObj[key] && nameArr.indexOf(key) == -1) {
var len = dataRows.length;
dataRows[len] = [];
dataRows[len][0] = key;
dataRows[len][1] = "";
dataRows[len][2] = alteredNextHopObj[key].preeFail;
dataRows[len][3] = "";
dataRows[len][4] = alteredNextHopObj[key].ipPriArr.toString();
}
}
for (var i = 0; i < dataRows.length; i++) {
var ipPriArr = WebUtil.trimString(dataRows[i][4]).replace(/\ , /g, ",").replace(/\, /g, ",").split(",");
var name = dataRows[i][0];
var preeFail = dataRows[i][2];
if (!alteredNextHopObj[name]) {
nativeNextHopObj[name] = {};
nativeNextHopObj[name].ipPriArr = ipPriArr;
nativeNextHopObj[name].preeFail = preeFail;
} else {
for (var k = 0; k < alteredNextHopObj[name].delIPPriArr.length; k++) {
var index = ipPriArr.indexOf(alteredNextHopObj[name].delIPPriArr[k]);
if (index > -1) {
ipPriArr.splice(index, 1);
}
}
if (ipPriArr.length == 0) {
ipPriArr = alteredNextHopObj[name].ipPriArr;
} else {
if (nativeNextHopObj[name]) {
for (var k = 0; k < alteredNextHopObj[name].ipPriArr.length; k++) {
var altIPPriObj = this.returnIPriObj(alteredNextHopObj[name].ipPriArr[k]);
for (var l = 0; l < ipPriArr.length; l++) {
var orgIPPriObj = this.returnIPriObj(ipPriArr[l]);
if (altIPPriObj.ip == orgIPPriObj.ip) {
ipPriArr[l] = alteredNextHopObj[name].ipPriArr[k];
break;
} else {
ipPriArr[ipPriArr.length] = alteredNextHopObj[name].ipPriArr[k];
break;
}
}
}
} else if (alteredNextHopObj[name]) {
ipPriArr = alteredNextHopObj[name].ipPriArr;
}
}
preeFail = alteredNextHopObj[name].preeFail;
}
var str = "";
if (typeof ipPriArr === 'string') {
str = ipPriArr.replace(/ /g, "<br>")
}
str = ipPriArr.toString().replace(/,/g, "<br>");
tableHTML += "<tr align='left'>";
tableHTML += "<td>" + name + "</td>";
tableHTML += "<td>" + str + "</td>";
tableHTML += "<td>" + preeFail + "</td>";
tableHTML += "<td class='actionscell' valign='center'><input type='button' class='button' value='Edit' onclick='nextHopObj.addEdit(\"edit\" , \"" + dataRows[i][0] + "\")'> <input  class='button' type='button' onclick='nextHopObj.deleteNextHop(this,\"" + dataRows[i][0] + "\")' value='Delete'></td>";
tableHTML += "</tr>";
}
tableHTML += "<tr  class='datatableplaintr' align='left' ><td colspan='6'><input type='button' value=' Add ' class='button' onclick='nextHopObj.addEdit()'><tr><td>";
tableHTML += "</table>";
tableHTML += "</div>";
tableHTML += "<div id='nexthopEditContainer'></div>";
document.getElementById("pbrNexthopCon").innerHTML = tableHTML;
if (!document.getElementById("addPBRRulesContainer")) {
pbrRulesObj.getPBRHTML();
}
}
this.getData = function () {
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + "show ip nexthop-list");
var data = null;
if (myDoc != null && WebUtil.parseCliTable(myDoc).length) {
dataRows = WebUtil.parseCliTable(myDoc)[0].rows;
return dataRows;
} else {
return [];
}
}
this.deleteNextHop = function (obj, name) {
obj.parentNode.parentNode.remove();
if (nativeNextHopObj[name] || alteredNextHopObj[name]) {
deletedNextHopNameArr.push(name);
delete nativeNextHopObj[name];
delete alteredNextHopObj[name];
}
this.backCancle();
}
this.addEdit = function (flag, aname) {
var name = "",
preeFailSt = "checked",
stName = "",
ipPriArr = "",
addBtnSt = "";
if (flag == "edit") {
name = aname;
var obj = nativeNextHopObj[name] ? nativeNextHopObj[name] : alteredNextHopObj[name];
ipPriArr = obj.ipPriArr;
preeFail = obj.preeFail;
stName = "readonly disabled";
if (preeFail != "Enabled") {
preeFailSt = "";
}
}
var tableHTML = "";
tableHTML += "<div class='genericcontainer'> ";
tableHTML += "<table class='datatable'>";
tableHTML += "<td colspan='6'><div class='containerheader' align='left'><h3>Add Nexthop</h3></div></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Nexthop-list name</td>";
tableHTML += "<td><input " + stName + " value='" + name + "' type='text' id=nexthopName></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Nexthop IP / DHCP</td><td ><select id='nexthopIPSel' size='4'>";
for (var i = 0; i < ipPriArr.length; i++) {
var val = WebUtil.trimString(ipPriArr[i]);
if (alteredNextHopObj[name] && alteredNextHopObj[name].ipPriArr && nativeNextHopObj[name]) {
for (var k = 0; k < alteredNextHopObj[name].delIPPriArr.length; k++) {
if (val == alteredNextHopObj[name].delIPPriArr[k]) {
val = "";
break;
}
}
}
if (val == "") {
continue;
}
tableHTML += "<option value='" + val + "'>" + val + "</option>";
}
if (alteredNextHopObj[name] && alteredNextHopObj[name].ipPriArr && nativeNextHopObj[name]) {
for (var k = 0; k < alteredNextHopObj[name].ipPriArr.length; k++) {
if (alteredNextHopObj[name].delIPPriArr.indexOf(alteredNextHopObj[name].ipPriArr[k]) == -1) {
var val = alteredNextHopObj[name].ipPriArr[k];
}
tableHTML += "<option value='" + val + "'>" + val + "</option>";
}
}
if (ipPriArr.length >= 4) {
addBtnSt = 'disabled';
}
tableHTML += "</select> <input id='addNexthopIPBtn' type='button' " + addBtnSt + " value=' Add ' class='button' onclick='nextHopObj.addEditIP(this.value);'> <input type='button' value=' Edit ' class='button' onclick='nextHopObj.addEditIP();'> <input type='button' value=' Delete ' class='button' onclick='nextHopObj.deleteIP();'></td></tr>";
tableHTML += "<tr align='left' ><td class='labelcell'>Preemptive-Failover</td><td colspan='3'><input " + preeFailSt + " type='checkbox' id='preeFail'></td></tr>";
tableHTML += "<tr><td align='right' colspan='4'><div id='mainDoneCancleCont'><input type='button' value=' Done ' class='button' onclick='nextHopObj.addEditDone(\"" + flag + "\")'> <input type='button' value=' Cancel ' class='button' onclick='nextHopObj.backCancle();'></div></td></tr>"
tableHTML += "</table>";
tableHTML += "<div id='addEditNextHopIPCont' style='display:none;'><div class='containerheader' align='left'><h3>Add/Edit Nexhop IP / DHCP</h3></div>";
tableHTML += '<table class="datatable"><tbody><tr><td class="labelcell">Mode</td><td><input onclick="nextHopObj.toggleStringNextHop(this.value)" checked name="nexthopIPDHCP" type="radio" value="ip">IP <input  onclick="nextHopObj.toggleStringNextHop(this.value)" name="nexthopIPDHCP" type="radio" value="dhcp">DHCP</td></tr><tr><td class="labelcell">Nexthop Value</td><td><span id="toggleStringNextHop">IP </span><select style="display:none" id="nextHopVlan">' + pbrRulesObj.getVlanDD() + '</select><input value="" type="text" id="nexthopIP">&nbsp;&nbsp;&nbsp;Priority&nbsp;<input type="text" name="nexthopIPPri" id="nexthopIPPri"></td></tr><tr><td><input type="button" value="Done " class="button" onclick="nextHopObj.addEditIPDone()"> <input type="button" value=" Cancel " class="button" onclick="nextHopObj.cancleAddEditIP()"></td></tr></tbody></table>';
tableHTML += "</div>";
tableHTML += "</div>";
document.getElementById("nexthopEditContainer").innerHTML = tableHTML;
}
this.toggleStringNextHop = function (value) {
if (value == "ip") {
document.getElementById("toggleStringNextHop").innerHTML = "IP ";
WebUtil.show('nexthopIP', true);
WebUtil.show('nextHopVlan', false);
} else {
document.getElementById("toggleStringNextHop").innerHTML = "VLAN ";
WebUtil.show('nexthopIP', false);
WebUtil.show('nextHopVlan', true);
}
}
this.addEditDone = function (flag) {
var name = WebUtil.trimString(document.getElementById("nexthopName").value);
var nexthopIPSel = document.getElementById("nexthopIPSel");
var preeFail = document.getElementById("preeFail").checked;
if (name == "") {
alert("Please enter valid Nexthop list name");
document.getElementById("nexthopName").focus();
return;
}
if (nativeNextHopObj[name] && flag != "edit") {
alert("Nexthop list name " + name + " already exist.");
document.getElementById("nexthopName").focus();
return;
}
var alteredIPPriArr = [];
var ipPriOptArr = [];
var delIPPriArr = [];
var eStr = "";
for (var i = 0; i < nexthopIPSel.options.length; i++) {
if (!nativeNextHopObj[name] || nativeNextHopObj[name].ipPriArr.indexOf(nexthopIPSel.options[i].value) == -1) {
alteredIPPriArr.push(nexthopIPSel.options[i].value + eStr);
}
ipPriOptArr.push(nexthopIPSel.options[i].value);
}
if (nativeNextHopObj[name]) {
for (var i = 0; i < nativeNextHopObj[name].ipPriArr.length; i++) {
if (ipPriOptArr.indexOf(nativeNextHopObj[name].ipPriArr[i]) == -1 && alteredIPPriArr.indexOf(nativeNextHopObj[name].ipPriArr[i]) == -1) {
delIPPriArr.push(nativeNextHopObj[name].ipPriArr[i]);
}
}
}
preeFail = preeFail ? "Enabled" : "Disabled";
if (alteredNextHopObj[name] || !nativeNextHopObj[name] || alteredIPPriArr.length > 0 || delIPPriArr.length > 0 || nativeNextHopObj[name].preeFail != preeFail) {
alteredNextHopObj[name] = {};
alteredNextHopObj[name].ipPriArr = alteredIPPriArr;
alteredNextHopObj[name].delIPPriArr = delIPPriArr;
alteredNextHopObj[name].preeFail = preeFail;
}
this.getHTML();
}
this.addEditIP = function (type) {
if (type) {
this.updateIPfield();
document.getElementsByName("nexthopIPDHCP")[0].disabled = false;
document.getElementsByName("nexthopIPDHCP")[1].disabled = false;
} else {
var e = document.getElementById("nexthopIPSel");
if (!e.options[e.selectedIndex]) {
alert("Please select Nexthop IP/DHCP to Edit");
return;
}
var value = e.options[e.selectedIndex].text;
if (value.indexOf("vlan") > -1) {
value = value.split(" ");
if (value[2]) {
value = value[1] + " " + value[2];
} else {
value = value[1];
}
document.getElementsByName("nexthopIPDHCP")[1].checked = true;
this.toggleStringNextHop("dhcp");
this.updateIPfield(value, "dhcp");
} else {
document.getElementsByName("nexthopIPDHCP")[0].checked = true;
this.toggleStringNextHop("ip");
this.updateIPfield(value, "ip");
}
document.getElementsByName("nexthopIPDHCP")[0].disabled = true;
document.getElementsByName("nexthopIPDHCP")[1].disabled = true;
}
addEditIPPriSt = type;
document.getElementById("mainDoneCancleCont").style.display = "none";
document.getElementById("addEditNextHopIPCont").style.display = "block";
this.enableDisableAddIPBtn();
}
this.cancleAddEditIP = function () {
document.getElementById("mainDoneCancleCont").style.display = "block";
document.getElementById("addEditNextHopIPCont").style.display = "none";
this.updateIPfield();
}
this.updateIPfield = function (ipPri, radioVal) {
var ip = "",
priority = "",
ipProObj = {};
if (ipPri) {
ipProObj = this.returnIPriObj(ipPri);
ip = ipProObj.ip;
priority = ipProObj.priority;
document.getElementById("nexthopIP").disabled = true;
document.getElementById("nextHopVlan").disabled = true;
} else {
document.getElementById("nexthopIP").disabled = false;
document.getElementById("nextHopVlan").disabled = false;
priority = 128;
}
if (radioVal && radioVal == "dhcp") {
document.getElementById("nextHopVlan").value = ip;
} else {
document.getElementById("nexthopIP").value = ip;
}
document.getElementById("nexthopIPPri").value = priority;
}
this.enableDisableAddIPBtn = function () {
var selectobject = document.getElementById("nexthopIPSel");
if (selectobject.options.length >= 4) {
document.getElementById("addNexthopIPBtn").disabled = true;
} else {
document.getElementById("addNexthopIPBtn").disabled = false;
}
}
this.addEditIPDone = function () {
var radioMode = document.getElementsByName("nexthopIPDHCP");
var mode = "";
var ipDHCP = WebUtil.trimString(document.getElementById("nexthopIP").value);
var priority = WebUtil.trimString(document.getElementById("nexthopIPPri").value);
if (priority != "") {
priority = Number(priority);
}
for (var i = 0; i < radioMode.length; i++) {
if (radioMode[i].checked) {
mode = radioMode[i].value;
}
}
if (mode == "dhcp") {
var dhcpSel = document.getElementById("nextHopVlan");
if (dhcpSel.selectedIndex == -1) {
alert("Please add a VLAN under Networking tab");
return;
}
ipDHCP = dhcpSel.options[dhcpSel.selectedIndex].value;
}
var str = WebUtil.validateIPv4(ipDHCP);
if (ipDHCP.length == 0) {
alert("Please enter valid " + mode.toUpperCase());
document.getElementById("nexthopIP").focus();
return;
}
if (str.length > 0 && mode == "ip") {
alert(str);
return;
}
if (mode == "dhcp" && (isNaN(ipDHCP) || ipDHCP < 1 || ipDHCP > 4094)) {
alert("Please enter valid VLAN");
return;
}
var selectobject = document.getElementById("nexthopIPSel");
for (var i = 0; i < selectobject.options.length; i++) {
var value = selectobject.options[i].value;
var ipPriObj = this.returnIPriObj(value);
if (ipPriObj.ip == ipDHCP && addEditIPPriSt) {
alert("Nexthop IP already exist.");
return;
}
if (ipPriObj.ip.indexOf("vlan") > -1 && addEditIPPriSt && ipPriObj.ip == "vlan " + ipDHCP) {
alert("Nexthop VLAN already exist.");
return;
}
}
if (priority != "" && priority < 0 || priority > 255 || isNaN(priority)) {
alert("Please enter valid Priority range 0-255");
return;
}
var flag = document.getElementById("nexthopIP").disabled;
var selectobject = document.getElementById("nexthopIPSel");
if (flag) {
this.deleteIP(ipDHCP);
}
var value = "";
if (mode == "ip") {
value = ipDHCP;
} else {
value = "vlan " + ipDHCP;
}
var ipPri = "";
if (priority || priority === 0) {
ipPri = value + " (" + priority + ")";
} else {
ipPri = value;
}
var opt = document.createElement('option');
opt.appendChild(document.createTextNode(ipPri));
opt.value = ipPri;
selectobject.appendChild(opt);
this.cancleAddEditIP();
this.enableDisableAddIPBtn();
document.getElementsByName("nexthopIPDHCP")[0].checked = true;
this.toggleStringNextHop("ip");
}
this.deleteIP = function (ip) {
this.cancleAddEditIP();
var selectobject = document.getElementById("nexthopIPSel");
if (!selectobject.options[selectobject.selectedIndex]) {
alert("Please select Nexthop IP to Delete");
return;
}
selectobject.remove(selectobject.selectedIndex);
this.enableDisableAddIPBtn();
}
this.backCancle = function () {
this.getHTML();
}
this.generateCommands = function (type) {
displaycommands = [];
cliCommands = [];
var eStr = "dhcp ";
for (var i = 0; i < deletedNextHopNameArr.length; i++) {
for (var j = 0; j < remoteNodeTablesData.nextHopValueArr.length; j++) {
if (remoteNodeTablesData.nextHopValueArr[j][0] == deletedNextHopNameArr[i]) {
displaycommands.push("no ip nexthop-list " + "\"" + deletedNextHopNameArr[i] + "\"");
cliCommands.push("no ip nexthop-list " + "\"" + deletedNextHopNameArr[i] + "\"");
}
}
}
for (key in alteredNextHopObj) {
var alteredIPArr = [];
var parentCLI = "ip nexthop-list " + "\"" + key + "\"";
for (var j = 0; j < alteredNextHopObj[key].ipPriArr.length; j++) {
alteredIPArr.push(this.returnIPriObj(alteredNextHopObj[key].ipPriArr[j]).ip);
};
if (type) {
displaycommands.push(parentCLI);
for (var i = 0; i < alteredNextHopObj[key].delIPPriArr.length; i++) {
var ipPriObj = this.returnIPriObj(alteredNextHopObj[key].delIPPriArr[i]);
if (ipPriObj && ipPriObj.ip && alteredIPArr.indexOf(ipPriObj.ip) == -1) {
if (ipPriObj.ip.indexOf("vlan") == -1) {
eStr = "";
} else {
eStr = "dhcp ";
}
displaycommands.push("no ip " + eStr + ipPriObj.ip);
}
}
for (var i = 0; i < alteredNextHopObj[key].ipPriArr.length; i++) {
var ipPriObj = this.returnIPriObj(alteredNextHopObj[key].ipPriArr[i]);
if (ipPriObj && ipPriObj.ip) {
if (ipPriObj.ip.indexOf("vlan") == -1) {
eStr = "";
} else {
eStr = "dhcp ";
}
if (ipPriObj.priority) {
displaycommands.push("ip " + eStr + ipPriObj.ip + " priority " + ipPriObj.priority);
} else {
displaycommands.push("ip " + eStr + ipPriObj.ip);
}
}
}
if (alteredNextHopObj[key].preeFail != (nativeNextHopObj[key] && nativeNextHopObj[key].preeFail)) {
if (alteredNextHopObj[key].preeFail == "Enabled") {
displaycommands.push("preemptive-failover");
} else {
displaycommands.push("no preemptive-failover");
}
}
} else {
if (!nativeNextHopObj[key]) {
cliCommands.push(parentCLI);
}
for (var i = 0; i < alteredNextHopObj[key].delIPPriArr.length; i++) {
var ipPriObj = this.returnIPriObj(alteredNextHopObj[key].delIPPriArr[i]);
if (ipPriObj && ipPriObj.ip) {
if (ipPriObj.ip.indexOf("vlan") == -1) {
eStr = "";
} else {
eStr = "dhcp ";
}
cliCommands.push(parentCLI + " no ip " + eStr + ipPriObj.ip);
}
}
for (var i = 0; i < alteredNextHopObj[key].ipPriArr.length; i++) {
var ipPriObj = this.returnIPriObj(alteredNextHopObj[key].ipPriArr[i]);
if (ipPriObj && ipPriObj.ip) {
if (ipPriObj.ip.indexOf("vlan") == -1) {
eStr = "";
} else {
eStr = "dhcp ";
}
if (ipPriObj.priority) {
cliCommands.push(parentCLI + " ip " + eStr + ipPriObj.ip + " priority " + ipPriObj.priority);
} else {
cliCommands.push(parentCLI + " ip " + eStr + ipPriObj.ip);
}
}
}
if (alteredNextHopObj[key].preeFail != (nativeNextHopObj[key] && nativeNextHopObj[key].preeFail)) {
if (alteredNextHopObj[key].preeFail == "Enabled") {
cliCommands.push(parentCLI + " preemptive-failover");
} else {
cliCommands.push(parentCLI + " no preemptive-failover");
}
}
}
}
this.nextHopDspCmd = displaycommands;
this.nextHopCmd = cliCommands;
if (!type) {
deletedNextHopNameArr = [];
nativeNextHopObj = {};
alteredNextHopObj = {};
}
}
this.returnIPriObj = function (ipPri) {
var ipProArr = "",
ipPriobj = {};
if (ipPri && ipPri.match(/[(]/)) {
ipProArr = ipPri.split("(");
ipPriobj.ip = WebUtil.trimString(ipProArr[0]);
ipPriobj.priority = ipProArr[1].split(")")[0];
} else if (ipPri) {
ipPriobj.ip = WebUtil.trimString(ipPri);
ipPriobj.priority = "";
}
return ipPriobj;
}
}
