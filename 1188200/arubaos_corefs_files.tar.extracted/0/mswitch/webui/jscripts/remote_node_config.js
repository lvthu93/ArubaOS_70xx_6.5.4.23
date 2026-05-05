var importcallback = function (profileName, error) {
if (error == "") {
alert("csv file is uploaded successfully.");
remote_node_config.saveCsvProfileName(profileName);
return;
} else {
alert("Error in editing " + profileName);
return;
}
}
var nextHopObj = "";
var pbrRulesObj = "";
var pbrTargetObj = "";
function remote_node_config() {
var globalArray = new Array();
var newPushedProfileList = [];
var addedProfArr = [];
var newPushedCaCertList = [];
var addCaCertificateAdd = []
var deletedProfileArray = [];
var delProfArr = [];
var deletedCaCert = [];
this.editedRowDetailObj = new Array();
var confPoolToNetmask;
var hostPart;
var profNotConfMessage = "Branch config group with model is not configured, create config group with model...";
snmpTrapRowObj = [];
snmpUserRowObj = [];
this.rnp_ConfigHTML = function () {
var tableHTML = "<h2 class='sectiontitle'>Branch > <em>Smart Config</em></h2>";
tableHTML += "<ul id='tablist'>" +
"<li id='header-po'><a id='profilemanagementTab' class='active' href='#' onclick='remote_node_config.showRnpSubTab(\"profilemanagement\",\"system\",\"network\",\"routing\",\"VPN\",\"WAN\",\"summary\",\"whitelist\")'>Management</a></li>" +
"<li id='header-po'><a id='systemTab' class='' href='#' onclick='remote_node_config.showRnpSubTab(\"system\",\"profilemanagement\",\"network\",\"routing\",\"VPN\",\"WAN\",\"summary\",\"whitelist\")'>System</a></li>" +
"<li id='header-po'><a id='networkTab' class='last'  href='#' onclick='remote_node_config.showRnpSubTab(\"network\",\"profilemanagement\",\"system\",\"routing\",\"VPN\",\"WAN\",\"summary\",\"whitelist\")'>Networking</a></li>" +
"<li id='header-po'><a id='routingTab' class='last'  href='#' onclick='remote_node_config.showRnpSubTab(\"routing\",\"profilemanagement\",\"system\",\"network\",\"VPN\",\"WAN\",\"summary\",\"whitelist\")'>Routing</a></li>" +
"<li id='header-po'><a id='VPNTab' class='last'  href='#' onclick='remote_node_config.showRnpSubTab(\"VPN\",\"profilemanagement\",\"system\",\"network\",\"routing\",\"WAN\",\"summary\",\"whitelist\")'>VPN</a></li>" +
"<li id='header-po'><a id='WANTab' class='last'  href='#' onclick='remote_node_config.showRnpSubTab(\"WAN\",\"profilemanagement\",\"system\",\"network\",\"routing\",\"VPN\",\"summary\",\"whitelist\")'>WAN</a></li>" +
"<li id='header-po'><a id='summaryTab' class='last'  href='#' onclick='remote_node_config.showRnpSubTab(\"summary\",\"profilemanagement\",\"system\",\"network\",\"routing\",\"VPN\",\"WAN\",\"whitelist\")'>Summary</a></li>" +
"<li id='header-po'><a id='whitelistTab' class='last'  href='#' onclick='remote_node_config.showRnpSubTab(\"whitelist\",\"profilemanagement\",\"system\",\"network\",\"routing\",\"VPN\",\"WAN\",\"summary\")'>Whitelist</a></li>" +
"</ul>";
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML += "<div id ='profMgmt'>";
tableHTML += "</div>";
tableHTML += "<div id='systemSec' style='display:none'>";
tableHTML += "</div>";
tableHTML += "<div id='networkSec' style='display:none'>";
tableHTML += "</div>";
tableHTML += "<div id='routingSec' style='display:none'>";
tableHTML += "</div>";
tableHTML += "<div id ='vpnSec' style='display:none'>";
tableHTML += "</div>";
tableHTML += "<div id ='wanSec' style='display:none'>";
tableHTML += "</div>";
tableHTML += "<div id='summarySec' style='display:none'>";
tableHTML += "</div>";
tableHTML += "<div id='whitelistSec' style='display:none'>";
tableHTML += "</div>";
tableHTML += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
this.profileManagementTable();
}
this.getOnlyUplinkVlanInfo = function () {
var uplinkVlanDataArr = [];
var uplinkVlanInfo1 = remoteNodeTablesData.uplinkVlanData
var usrerVlanInformation = remoteNodeTablesData.userVlanData;
var tikSymbol = "<img src='/images/checkmark.jpg' />";
for (var w = 0; w < uplinkVlanInfo1.length; w++) {
uplinkVlanDataArr.push(uplinkVlanInfo1[w]);
}
for (var uv = 0; uv < uplinkVlanInfo1.length; uv++) {
var isvlanExistInUserVlan = this.isPresentInUserVlanList(uplinkVlanInfo1[uv].uplinkvlan);
var vlnArr = [];
if (isvlanExistInUserVlan == true) {
for (var p = 0; p < usrerVlanInformation.length; p++) {
if (uplinkVlanInfo1[uv].uplinkvlan == usrerVlanInformation[p].vlanid) {
uplinkVlanDataArr[uv].vlanoperstate = usrerVlanInformation[p].vlanoperstate;
uplinkVlanDataArr[uv].vlanpppoe = usrerVlanInformation[p].vlanpppoe;
uplinkVlanDataArr[uv].description = usrerVlanInformation[p].description;
uplinkVlanDataArr[uv].vlannatoutside = usrerVlanInformation[p].vlannatoutside == 'true' ? tikSymbol : "";
uplinkVlanDataArr[uv].servicename = usrerVlanInformation[p].servicename;
uplinkVlanDataArr[uv].maxsegment = usrerVlanInformation[p].maxsegment;
uplinkVlanDataArr[uv].username = usrerVlanInformation[p].username;
uplinkVlanDataArr[uv].password = usrerVlanInformation[p].password;
uplinkVlanDataArr[uv].ipospfArea = usrerVlanInformation[p].ipospfArea != undefined ? usrerVlanInformation[p].ipospfArea : "";
}
}
}
}
return uplinkVlanDataArr;
}
this.getProfileList = function () {
var rnpGrpProfList = [];
profListForProfMgmt = [];
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?show branch-config-group");
var dataNode = null;
if (rnpResult != null) {
dataNode = WebUtil.getResult(rnpResult);
}
if (WebUtil.isError(dataNode)) {
return;
}
if (dataNode == null) {
return;
}
var tableNode = dataNode.childNodes[0];
var profileDataArr = [];
var tblDataNode = tableNode.childNodes.length;
for (var n = 1; n < tblDataNode; n++) {
var profileName = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var isValidateProf = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
var isRebootReq = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
rnpGrpProfList['profName'] = profileName;
rnpGrpProfList['validate'] = isValidateProf;
rnpGrpProfList['reboot'] = isRebootReq;
profileDataArr.push(rnpGrpProfList);
profListForProfMgmt.push(profileName);
rnpGrpProfList = [];
}
return profileDataArr;
}
this.getBocList = function () {
var bocOptArr = [];
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?show local-userdb-branch");
var dataNode = null;
if (rnpResult != null) {
dataNode = WebUtil.getResult(rnpResult);
}
if (WebUtil.isError(dataNode)) {
return;
}
if (dataNode == null) {
return;
}
var tableNode = dataNode.childNodes[1];
for (var n = 1; n < tableNode.childNodes.length; n++) {
if (dataNode && dataNode.childNodes && dataNode.childNodes[1]) {
var sd = dataNode.childNodes[1];
bocOptArr = [];
for (var s = 1; s < sd.childNodes.length; s++) {
var bocMacAddr = sd.childNodes[s].childNodes[0].firstChild.nodeValue;
var bocMacHost = (sd.childNodes[s].childNodes[2] && sd.childNodes[s].childNodes[2].firstChild) ? sd.childNodes[s].childNodes[2].firstChild.nodeValue : "";
bocOptArr.push({
"macaddr": bocMacAddr,
"hostname": bocMacHost
});
}
}
}
return bocOptArr;
}
this.getHcJitterStatus = function (mode) {
if (mode.value == 'udp') {
document.getElementById("jitter_hc").removeAttribute("disabled");
} else {
document.getElementById("jitter_hc").setAttribute("disabled", "disabled");
document.getElementById("jitter_hc").checked = false;
}
}
this.getBocSummaryList = function (bocMac) {
var bcListsArr = [];
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?show branch config mac-address " + bocMac);
var dataNode = null;
if (rnpResult != null) {
dataNode = WebUtil.getResult(rnpResult);
}
if (WebUtil.isError(dataNode)) {
return;
}
if (dataNode == null) {
return;
}
var tableNode = "";
if (dataNode.childNodes) {
var tableNode = dataNode.childNodes;
}
if (tableNode != "") {
for (var bcl = 0; bcl < tableNode.length; bcl++) {
bcListsArr.push(tableNode[bcl]);
}
}
return bcListsArr;
}
this.getBocSummary = function (selBoc) {
RemoteNodeBocSummary = "";
if (selBoc) {
var sl = this.getBocSummaryList(selBoc);
RemoteNodeBocSummary += "<div class='genericcontainer'>";
RemoteNodeBocSummary += "<div id='routingContent'>";
RemoteNodeBocSummary += "<div class='containerheader'><h3>Branch " + oemString + " Configuration Summary<span style='font-weight:bold; font-style: Italic'></span></h3></div>";
RemoteNodeBocSummary += "<table id='summaryTable' style='border:1px solid #d2dae3; width:100%'><tr><td>";
var tableRow = "";
if (sl && sl.length > 0) {
for (var l = 0; l < sl.length; l++) {
if (sl[l].hasChildNodes()) {
tableRow += "<div style='padding-left:30px'>" + sl[l].childNodes[0].nodeValue + "</div>";
}
}
} else {
tableRow += "There is no configuration instance for mac address " + selBoc;
}
RemoteNodeBocSummary += tableRow;
RemoteNodeBocSummary += "</div></td></tr></table>";
RemoteNodeBocSummary += "</div></div>";
} else {
RemoteNodeBocSummary += "<div class='genericcontainer'>";
RemoteNodeBocSummary += "<div id='routingContent'>";
RemoteNodeBocSummary += "<div class='containerheader'><h3>Branch " + oemString + " Configuration Summary<span style='font-weight:bold; font-style: Italic'></span></h3></div>";
RemoteNodeBocSummary += "<table id='summaryTable' style='border:1px solid #d2dae3; width:100%'><tr><td>No Branch Controllers are in the Whitelist.";
RemoteNodeBocSummary += "</div></td></tr></table>";
RemoteNodeBocSummary += "</div></div>";
}
document.getElementById('bocs').innerHTML = RemoteNodeBocSummary;
}
this.createProfileList = function (selectedProfName) {
var selectedProfName = selectedProfName ? selectedProfName : RemoteNodeData.selectedProfileName;
if (profList.indexOf(selectedProfName) == -1) {
RemoteNodeData.selectedProfileName = profList[profList.length - 1];
selectedProfName = profList[profList.length - 1];
}
var opt = "";
for (var p = 0; p < profList.length; p++) {
if (selectedProfName) {
if (selectedProfName === profList[p]) {
opt += "<option selected='selected' value=" + profList[p] + ">" + profList[p] + "</option>";
} else {
opt += "<option value=" + profList[p] + ">" + profList[p] + "</option>";
}
}
if (selectedProfName == undefined) {
if (profList[profList.length - 1] == profList[p]) {
opt += "<option selected='selected' value=" + profList[p] + ">" + profList[p] + "</option>";
} else {
opt += "<option value=" + profList[p] + ">" + profList[p] + "</option>";
}
}
}
return opt;
}
this.getIpSecMapName = function () {
var ipSecMapNameData = [];
var vm = document.getElementById('startingRouteTable').getElementsByTagName("tr");
var column = "";
for (var vn = 1; vn < vm.length; vn++) {
column = vm[vn].getElementsByTagName("td");
ipSecMapNameData.push(column[3].innerHTML);
}
var ipSecOpt = "";
ipSecOpt += "<option value=''>-None-</option><option value='default-boc-bm-ipsecmap'>default-boc-bm-ipsecmap</option>";
if (ipSecOptDataArr.length > 0) {
ipSecMapNameData = ipSecMapNameData.concat(ipSecOptDataArr);
}
ipSecMapNameData = remote_node_config.removeDuplicatesInPlace(ipSecMapNameData);
for (var v = 0; v < ipSecMapNameData.length; v++) {
if (ipSecMapNameData[v] != 'default-boc-bm-ipsecmap') {
ipSecOpt += "<option value=" + ipSecMapNameData[v] + ">" + ipSecMapNameData[v] + "</option>";
}
}
return ipSecOpt;
}
this.getUserAndUplinkVlans = function () {
var userVlanListData = [];
var vmUser = document.getElementById('rnpUserVlanTable').getElementsByTagName("tr");
var columnUser = "";
for (var vn = 1; vn < vmUser.length; vn++) {
columnUser = vmUser[vn].getElementsByTagName("td");
userVlanListData.push(parseInt(columnUser[0].innerHTML));
}
var uplinkVlanListData = [];
var vmUplink = document.getElementById('rnpUplinkVlanTable').getElementsByTagName("tr");
var columnUplink = "";
for (var vnUplink = 1; vnUplink < vmUplink.length; vnUplink++) {
columnUplink = vmUplink[vnUplink].getElementsByTagName("td");
uplinkVlanListData.push(parseInt(columnUplink[0].innerHTML));
}
var vlansArr = userVlanListData.concat(uplinkVlanListData);
var sortedVlanArrAll = vlansArr.sort(function (a, b) {
return parseInt(a) - parseInt(b)
});
var uniqueVlanAllArr = sortedVlanArrAll.filter(function (itm, i, sortedVlanArrAll) {
return i == sortedVlanArrAll.indexOf(itm);
});
return uniqueVlanAllArr;
}
this.getVlans = function () {
var vlanListData = [];
var vm = document.getElementById('rnpUserVlanTable').getElementsByTagName("tr");
var column = "";
for (var vn = 1; vn < vm.length; vn++) {
column = vm[vn].getElementsByTagName("td");
vlanListData.push(parseInt(column[0].innerHTML));
}
var sortedVlanArr = vlanListData.sort(function (a, b) {
return parseInt(a) - parseInt(b)
});
var uniqueVlanArr = sortedVlanArr.filter(function (itm, i, sortedVlanArr) {
return i == sortedVlanArr.indexOf(itm);
});
return uniqueVlanArr;
}
this.changeProfile = function (pageName, selectedProfile) {
globalOspfArr['ospfEnable'] = false;
changeProfile = [];
globalOspfArr['area'] = "";
globalOspfArr['profilename'] = "";
var selectedVal = selectedProfile.value;
RemoteNodeData.selectedProfileName = selectedVal;
remoteNodeTablesData = RemoteNodeData.updateRemoteNodeData(selectedVal);
if (pageName == "network") {
this.showRnpSubTab("network", "profilemanagement", "system", "routing", "VPN", "WAN", "summary", "whitelist", selectedVal);
}
if (pageName == "system") {
remote_node_config.showRnpSubTab("system", "profilemanagement", "network", "routing", "VPN", "WAN", "summary", "whitelist", selectedVal);
}
if (pageName == "routing") {
remote_node_config.showRnpSubTab("routing", "profilemanagement", "system", "network", "VPN", "WAN", "summary", "whitelist", selectedVal);
}
if (pageName == "VPN") {
remote_node_config.showRnpSubTab("VPN", "profilemanagement", "system", "network", "routing", "WAN", "summary", "whitelist", selectedVal);
}
if (pageName == "WAN") {
remote_node_config.showRnpSubTab("WAN", "profilemanagement", "system", "network", "routing", "VPN", "summary", "whitelist", selectedVal);
}
if (pageName == "summary") {
remote_node_config.showRnpSubTab("summary", "profilemanagement", "system", "network", "VPN", "WAN", "summary", "whitelist", selectedVal);
}
}
this.saveEditedRow = function (row, columnIndex, tableName) {
editedRowDetail = [];
var exist = false;
editedRowDetail['tableName'] = (tableName.id);
editedRowDetail['rowIndex'] = (row);
editedRowDetail['columnIndex'] = (columnIndex);
if (this.editedRowDetailObj.length > 0) {
for (key in this.editedRowDetailObj) {
if ((this.editedRowDetailObj[key].tableName == editedRowDetail['tableName']) && (this.editedRowDetailObj[key].rowIndex == editedRowDetail['rowIndex']) && (this.editedRowDetailObj[key].columnIndex == editedRowDetail['columnIndex']))
var exist = true;
}
if (!exist)
this.editedRowDetailObj[this.editedRowDetailObj.length] = (editedRowDetail);
} else
this.editedRowDetailObj[this.editedRowDetailObj.length] = (editedRowDetail);
}
this.showRnpSubTab = function (dId, hId1, hId2, hId3, hId4, hId5, hId6, hId7, selectedVal, err, color) {
if (previousPageName && !selectedVal && !err && !color) {
var page = "";
if (previousPageName === "profilemanagement") {
page = 'profMgmt';
} else {
page = previousPageName;
}
var allProfileLists = remote_node_config.getProfileList();
var profListId = "profileList_" + page;
var profListElement = document.getElementById(profListId);
if (allProfileLists && allProfileLists.length > 0) {
if ((profListElement && profListElement.options.length > 0) || (previousPageName == "whitelist")) {
var cliCmdsOfPage = remote_node_config.viewCommands(page, true);
if (cliCmdsOfPage.length > 0) {
if (!confirm("Your changes of current page are not saved. Discard the changes?")) {
return;
}
}
}
}
}
previousPageName = dId;
if (!selectedVal) {
var selVal = RemoteNodeData.selectedProfileName ? RemoteNodeData.selectedProfileName : profList[profList.length - 1];
if (profList.indexOf(selVal) == -1) {
selVal = profList[profList.length - 1];
RemoteNodeData.selectedProfileName = selVal;
}
if (selVal) {
remoteNodeTablesData = RemoteNodeData.updateRemoteNodeData(selVal);
} else {
remoteNodeTablesData = "";
}
}
var tab1 = "";
var tab2 = "";
var tab3 = "";
var tab4 = "";
var tab5 = "";
var tab6 = "";
var tab7 = "";
var tab8 = "";
var className1 = "";
var className2 = "";
var className3 = "";
var className4 = "";
var className5 = "";
var className6 = "";
var className7 = "";
var className8 = "";
if (dId) {
RemoteNodeCommonFunc.addList = [];
RemoteNodeCommonFunc.editList = [];
RemoteNodeCommonFunc.deleteList = [];
}
if (dId == "profilemanagement") {
this.profileManagementTable();
importFileObj = [];
tab1 = "block";
tab2 = "none";
tab3 = "none";
tab4 = "none";
tab5 = "none";
tab6 = "none";
tab7 = "none";
tab8 = "none";
className1 = "active";
className2 = "";
className3 = "";
className4 = "";
className5 = "";
className6 = "";
className7 = "";
className8 = "last";
if (err) {
var d = document.getElementById('commandBar_profMgmt').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = color;
d.innerHTML = err;
}
}
} else if (dId == "system") {
if (selectedVal) {
this.systemTable(selectedVal);
} else {
this.systemTable();
}
tab1 = "none";
tab2 = "block";
tab3 = "none";
tab4 = "none";
tab5 = "none";
tab6 = "none";
tab7 = "none";
tab8 = "none";
className1 = "active";
className2 = "";
className3 = "";
className4 = "";
className5 = "";
className6 = "";
className7 = "";
className8 = "last";
if (err) {
var d = document.getElementById('commandBar_system').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = color;
d.innerHTML = err;
}
}
} else if (dId == "network") {
if (selectedVal) {
this.networkTable(selectedVal);
} else {
this.networkTable();
}
tab1 = "none";
tab2 = "none";
tab3 = "block";
tab4 = "none";
tab5 = "none";
tab6 = "none";
tab7 = "none";
tab8 = "none";
className1 = "active";
className2 = "";
className3 = "";
className4 = "";
className5 = "";
className6 = "";
className7 = "";
className8 = "last";
if (err) {
var d = document.getElementById('commandBar_network').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = color;
d.innerHTML = err;
}
}
} else if (dId == "routing") {
if (selectedVal) {
this.routingTable(selectedVal);
} else {
this.routingTable();
}
tab1 = "none";
tab2 = "none";
tab3 = "none";
tab4 = "block";
tab5 = "none";
tab6 = "none";
tab7 = "none";
tab8 = "none";
className1 = "active";
className2 = "";
className3 = "";
className4 = "";
className5 = "";
className6 = "";
className7 = "";
className8 = "last";
if (err) {
var d = document.getElementById('commandBar_routing').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = color;
d.innerHTML = err;
}
}
} else if (dId == "VPN") {
if (selectedVal) {
this.vpnTable(selectedVal);
} else {
this.vpnTable();
}
tab1 = "none";
tab2 = "none";
tab3 = "none";
tab4 = "none";
tab5 = "block";
tab6 = "none";
tab7 = "none";
tab8 = "none";
className1 = "active";
className2 = "";
className3 = "";
className4 = "";
className5 = "";
className6 = "";
className7 = "";
className8 = "";
if (err) {
var d = document.getElementById('commandBar_vpn').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = color;
d.innerHTML = err;
}
}
} else if (dId == "WAN") {
if (selectedVal) {
this.wanTable(selectedVal);
} else {
this.wanTable();
}
tab1 = "none";
tab2 = "none";
tab3 = "none";
tab4 = "none";
tab5 = "none";
tab6 = "block";
tab7 = "none";
tab8 = "none";
className1 = "active";
className2 = "";
className3 = "";
className4 = "";
className5 = "";
className6 = "";
className7 = "";
className8 = "";
if (err) {
var d = document.getElementById('commandBar_wan').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = color;
d.innerHTML = err;
}
}
} else if (dId == "summary") {
if (selectedVal) {
this.summaryTable(selectedVal);
} else {
this.summaryTable();
}
tab1 = "none";
tab2 = "none";
tab3 = "none";
tab4 = "none";
tab5 = "none";
tab6 = "none";
tab7 = "block";
tab8 = "none";
className1 = "active";
className3 = "";
className4 = "";
className5 = "";
className6 = "";
className7 = "";
className8 = "";
if (err) {
var d = document.getElementById('commandBar_summary').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = color;
d.innerHTML = err;
}
}
} else if (dId == "whitelist") {
if (selectedVal) {
this.whiteListTable(selectedVal);
} else {
this.whiteListTable();
}
tab1 = "none";
tab2 = "none";
tab3 = "none";
tab4 = "none";
tab5 = "none";
tab6 = "none";
tab7 = "none";
tab8 = "block";
className1 = "active last";
className3 = "";
className4 = "";
className5 = "";
className6 = "";
className7 = "";
className8 = "";
if (err) {
var d = document.getElementById('commandBar_whitelist').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = color;
d.innerHTML = err;
}
}
}
document.getElementById("profMgmt").style.display = tab1
document.getElementById("systemSec").style.display = tab2;
document.getElementById("networkSec").style.display = tab3;
document.getElementById("routingSec").style.display = tab4;
document.getElementById("vpnSec").style.display = tab5;
document.getElementById("wanSec").style.display = tab6;
document.getElementById("summarySec").style.display = tab7;
document.getElementById("whitelistSec").style.display = tab8;
document.getElementById(dId + "Tab").className = className1;
document.getElementById(hId1 + "Tab").className = className2;
document.getElementById(hId2 + "Tab").className = className3;
document.getElementById(hId3 + "Tab").className = className4;
document.getElementById(hId4 + "Tab").className = className5;
document.getElementById(hId5 + "Tab").className = className6;
document.getElementById(hId6 + "Tab").className = className7;
document.getElementById(hId7 + "Tab").className = className8;
}
this.clearElement = function () {
if (document.getElementById("commands")) {
var element = document.getElementById("commands");
element.parentNode.removeChild(element);
}
}
this.profileManagementTable = function () {
newPushedProfileList = [];
cloneProfileArray = [];
var profMgmtData = rnpProfileManagement();
document.getElementById("profMgmt").innerHTML = profMgmtData.rnpDataForProfileManagementTab;
var commandStr = WebUtil.showApplyCommandBar('&nbsp;', 'remote_node_config.toggleCommands(this,\'profMgmt\')', 'remote_node_config.onSubmitRnpProfMgmtConfiguration()');
document.getElementById('commandBar_profMgmt').innerHTML = commandStr;
var selProfVal = this.getSelectedProfileValue();
if (selProfVal != "") {
this.showGroupInfo(selProfVal);
}
}
this.systemTable = function (selProf) {
var isProfileExist = this.createProfileList();
if (isProfileExist != "") {
this.clearElement();
var SystemData = rnpSystemInfo(selProf);
document.getElementById("systemSec").innerHTML = SystemData.rnpDataForSystemTab;
var selectedanswer = document.getElementById("profileList_system").selectedIndex;
this.selectedProfile = "";
this.selectedProfile = document.getElementById("profileList_system").options[selectedanswer].value;
var commandStr = WebUtil.showApplyCommandBar('&nbsp;', 'remote_node_config.toggleCommands(this,\'system\')', 'remote_node_config.onSubmitRnpSystemConfiguration(this)');
document.getElementById('commandBar_system').innerHTML = commandStr;
} else {
document.getElementById("systemSec").innerHTML = profNotConfMessage;
}
}
this.getOspfEnableStatus = function (id) {
var presentProfileName = document.getElementById("profileList_network").value
if (id.checked) {
if (presentProfileName != globalOspfArr.profilename) {
globalOspfArr.ospfEnable = false;
globalOspfArr.area = "";
}
if (globalOspfArr.ospfEnable != true && globalOspfArr.area == "") {
alert("OSPF is not enable, please enable OSPF in OSPF section under Routing Tab.");
id.checked = false;
} else {
if (id.id == "enableOspfTunnel") {
document.getElementById('hiddenospfTunnel').value = globalOspfArr.area;
} else {
document.getElementById('hiddenospf').value = globalOspfArr.area;
}
}
} else {
if (id.id == "enableOspfTunnel") {
document.getElementById('hiddenospfTunnel').value = "";
} else {
document.getElementById('hiddenospf').value = "";
}
}
}
this.networkTable = function (selProf) {
var isProfileExist = this.createProfileList();
if (isProfileExist != "") {
this.clearElement();
var NetworkData = rnpNetworkInfo(selProf);
document.getElementById("networkSec").innerHTML = NetworkData.rnpDataForNetworkTab;
var commandStr = WebUtil.showApplyCommandBar('&nbsp;', 'remote_node_config.toggleCommands(this,\'network\')', 'remote_node_config.onSubmitRnpNetworkConfiguration(this)');
document.getElementById('commandBar_network').innerHTML = commandStr;
} else {
document.getElementById("networkSec").innerHTML = profNotConfMessage;
}
}
this.routingTable = function (selProf) {
var isProfileExist = this.createProfileList();
if (isProfileExist != "") {
this.clearElement();
pbrRulesObj = new pbrRules();
pbrTargetObj = new pbrTarget();
nextHopObj = new nextHop();
var routingData = rnpRoutingInfo(selProf);
document.getElementById("routingSec").innerHTML = routingData.rnpDataForRoutingTab;
if (document.getElementById("controllerIPvlanid")) {
var controllerIPvlanSel = document.getElementById("controllerIPvlanid");
controllerIPvlanSel.value = remoteNodeTablesData.controllerIPVlan;
}
if (document.getElementById("nasIPvlanid")) {
var nasIPvlanidSel = document.getElementById("nasIPvlanid");
nasIPvlanidSel.value = remoteNodeTablesData.overrideNasIPVlan;
}
var commandStr = WebUtil.showApplyCommandBar('&nbsp;', 'remote_node_config.toggleCommands(this,\'routing\')', 'remote_node_config.onSubmitRnpRoutingConfiguration(this)');
document.getElementById('commandBar_routing').innerHTML = commandStr;
nextHopObj.getHTML();
} else {
document.getElementById("routingSec").innerHTML = profNotConfMessage;
}
}
this.vpnTable = function (selProf) {
var isProfileExist = this.createProfileList();
if (isProfileExist != "") {
this.clearElement();
var vpnData = rnpVpnInfo(selProf);
document.getElementById("vpnSec").innerHTML = vpnData.rnpDataForVpnTab;
var commandStr = WebUtil.showApplyCommandBar('&nbsp;', 'remote_node_config.toggleCommands(this,\'VPN\')', 'remote_node_config.onSubmitRnpVPNConfiguration(this)');
document.getElementById('commandBar_vpn').innerHTML = commandStr;
} else {
document.getElementById("vpnSec").innerHTML = profNotConfMessage;
}
}
this.wanTable = function (selProf) {
var isProfileExist = this.createProfileList();
if (isProfileExist != "") {
this.clearElement();
var wanData = rnpWanInfo(selProf);
document.getElementById("wanSec").innerHTML = wanData.rnpDataForWanTab;
var commandStr = WebUtil.showApplyCommandBar('&nbsp;', 'remote_node_config.toggleCommands(this,\'WAN\')', 'remote_node_config.onSubmitRnpWANConfiguration(this)');
document.getElementById('commandBar_wan').innerHTML = commandStr;
var modelNo = this.getModelNo(document.getElementById("profileList_wan").value);
} else {
document.getElementById("wanSec").innerHTML = profNotConfMessage;
}
if (document.getElementById("containtDivFS")) {
if (modelNo == '3x00') {
document.getElementById("containtDivFS").style.display = "none";
} else {
document.getElementById("containtDivFS").style.display = "";
}
}
}
this.summaryTable = function (selProf) {
var isProfileExist = this.createProfileList();
if (isProfileExist != "") {
var summaryData = rnpSummaryInfo(selProf);
document.getElementById("summarySec").innerHTML = summaryData.rnpDataForSummaryTab;
var selBocMac = document.getElementById("boc_summary").options.length > 0 ? document.getElementById("boc_summary").options[0].value : "";
remote_node_config.getBocSummary(selBocMac);
} else {
document.getElementById("summarySec").innerHTML = profNotConfMessage;
}
}
this.whiteListTable = function (selProf) {
var isProfileExist = this.createProfileList();
if (isProfileExist != "") {
this.clearElement();
var whitelistData = rnpwhitelistInfo(selProf);
document.getElementById("whitelistSec").innerHTML = whitelistData.rnpDataForWhiteListTab;
var commandStr = WebUtil.showApplyCommandBar('&nbsp;', 'remote_node_config.toggleCommands(this,\'whitelist\')', 'remote_node_config.onSubmitRnpWhitelistConfiguration(this)');
document.getElementById('commandBar_whitelist').innerHTML = commandStr;
} else {
document.getElementById("whitelistSec").innerHTML = profNotConfMessage;
}
}
this.uploadFile = function () {
var f = document.getElementById("copy-cert-form-import");
var selectedProfile = this.getSelectedProfileValue();
if (f.elements["csvFile"].value == "") {
var msz = "Invalid file name";
alert(msz);
return;
} else if (f.elements["csvFile"].value.match(new RegExp(/[\"\'\<\>\|\+\$\^\!\,\{\}\[\]\@\#\%\&\(\)\?\*\;]+/))) {
var msz = "File name has special characters. These are not allowed.\nPlease rename the file and try again....";
alert(msz);
return;
}
f.elements["profileName"].value = selectedProfile;
f.submit();
}
this.downloadFile = function () {
var f = document.getElementById("copy-cert-form-export");
var selectedProfile = this.getSelectedProfileValue();
var commandCsv = " bulkedit config-group " + selectedProfile + " generate-csv ";
WebUtil.execXml(WebUtil.execCommandContextXml + "?" + commandCsv);
f.elements["profileNameDownload"].value = selectedProfile;
f.submit();
}
this.successMSG = function () {
return "Configuration Updated Successfully";
}
this.onSubmitRnpProfMgmtConfiguration = function () {
var validationErrorMsg = RemoteNodeValidation.validateFields('profMgmt');
if (validationErrorMsg.length > 0) {
alert(validationErrorMsg);
} else {
cmds = this.viewCommands('profMgmt');
var errstr = "";
var errCode = true;
if (cmds.length > 0) {
document.getElementById('result').style.color = "blue";
var err = "The configuration changes may take a while... Please wait";
if (err) {
var d = document.getElementById('commandBar_profMgmt').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = 'blue';
d.innerHTML = err;
}
}
}
for (var n = 0; n < cmds.length; n++) {
errstr = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmds[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
if (WebUtil.isError(dataNode).match("Illegal")) {
errstr += "Illegal : " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
break;
} else if (WebUtil.isError(dataNode).match(/WARNING/gi)) {
errstr += "Warning : " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
errCode = false;
} else {
errstr += "Error occurred while executing CLI command: " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
break;
}
}
}
var color = "red";
if (!errCode) {
color = "black";
}
if (!errstr && cmds.length) {
errstr = this.successMSG();
color = "blue";
}
remote_node_config.showRnpSubTab("profilemanagement", "system", "network", "routing", "VPN", "WAN", "summary", "whitelist", "", errstr, color);
}
}
this.onSubmitRnpSystemConfiguration = function () {
var validationErrorMsg = RemoteNodeValidation.validateFields('system');
if (validationErrorMsg.length > 0) {
alert(validationErrorMsg);
} else {
cmds = this.viewCommands("system");
var errstr = "";
var errCode = true;
if (cmds.length > 0) {
document.getElementById('result').style.color = "blue";
var err = "The configuration changes may take a while... Please wait";
if (err) {
var d = document.getElementById('commandBar_system').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = 'blue';
d.innerHTML = err;
}
}
}
for (var n = 0; n < cmds.length; n++) {
errstr = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmds[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
if (WebUtil.isError(dataNode).match("Illegal")) {
errstr += "Illegal : " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
break;
} else if (WebUtil.isError(dataNode).match(/WARNING/gi)) {
errstr += "Warning : " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
errCode = false;
} else if (WebUtil.isError(dataNode).match("Note:")) {
errstr += WebUtil.isError(dataNode) + "<br />";
errCode = false;
} else {
errstr += "Error occurred while executing CLI command: " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
break;
}
}
}
var color = "red";
if (!errCode) {
color = "black";
}
if (!errstr && cmds.length) {
errstr = this.successMSG();
color = "blue";
}
var selectedVal = "";
if (document.getElementById("profileList_system").options.length > 0) {
var selectedanswer = document.getElementById("profileList_system").selectedIndex;
selectedVal = document.getElementById("profileList_system").options[selectedanswer].value;
}
remoteNodeTablesData = RemoteNodeData.updateRemoteNodeData(selectedVal);
remote_node_config.showRnpSubTab("system", "profilemanagement", "network", "routing", "VPN", "WAN", "summary", "whitelist", selectedVal, errstr, color);
}
}
this.onSubmitRnpNetworkConfiguration = function () {
var validationErrorMsg = RemoteNodeValidation.validateFields('network');
if (validationErrorMsg.length > 0) {
alert(validationErrorMsg);
} else {
cmds = this.viewCommands("network");
var errstr = "";
var errCode = true;
if (cmds.length > 0) {
document.getElementById('result').style.color = "blue";
var err = "The configuration changes may take a while... Please wait";
if (err) {
var d = document.getElementById('commandBar_network').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = 'blue';
d.innerHTML = err;
}
}
}
for (var n = 0; n < cmds.length; n++) {
errstr = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmds[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
if (WebUtil.isError(dataNode).match("Illegal")) {
errstr += "Illegal : " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
break;
} else if (WebUtil.isError(dataNode).match(/WARNING/gi)) {
errstr += "Warning : " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
errCode = false;
} else if (WebUtil.isError(dataNode).match("Note:")) {
errstr += WebUtil.isError(dataNode) + "<br />";
errCode = false;
} else {
errstr += "Error occurred while executing CLI command: " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
break;
}
}
}
var color = "red";
if (!errCode) {
color = "black";
}
if (!errstr && cmds.length) {
errstr = this.successMSG();
color = "blue";
}
var selectedVal = "";
if (document.getElementById("profileList_network").options.length > 0) {
var selectedanswer = document.getElementById("profileList_network").selectedIndex;
selectedVal = document.getElementById("profileList_network").options[selectedanswer].value;
}
remoteNodeTablesData = RemoteNodeData.updateRemoteNodeData(selectedVal);
this.showRnpSubTab("network", "profilemanagement", "system", "routing", "VPN", "WAN", "summary", "whitelist", selectedVal, errstr, color);
}
}
this.onSubmitRnpRoutingConfiguration = function () {
var validationErrorMsg = RemoteNodeValidation.validateFields('routing');
if (validationErrorMsg.length > 0) {
alert(validationErrorMsg);
} else {
cmds = this.viewCommands('routing');
var errstr = "";
var errCode = true;
if (cmds.length > 0) {
document.getElementById('result').style.color = "blue";
var err = "The configuration changes may take a while... Please wait";
if (err) {
var d = document.getElementById('commandBar_routing').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = 'blue';
d.innerHTML = err;
}
}
}
var errstr = "";
for (var n = 0; n < cmds.length; n++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmds[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
if (WebUtil.isError(dataNode).match("Illegal")) {
errstr += "Illegal : " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
break;
} else if (WebUtil.isError(dataNode).match("WARNING")) {
errstr += "Warning : " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
errCode = false;
} else if (WebUtil.isError(dataNode).match("Note:")) {
errstr += WebUtil.isError(dataNode) + "<br />";
errCode = false;
} else {
errstr += "Error occurred while executing CLI command: " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
break;
}
}
}
var color = "red";
if (!errCode) {
color = "black";
}
if (!errstr && cmds.length) {
errstr = this.successMSG();
color = "blue";
}
var selectedVal = "";
if (document.getElementById("profileList_routing").options.length > 0) {
var selectedanswer = document.getElementById("profileList_routing").selectedIndex;
selectedVal = document.getElementById("profileList_routing").options[selectedanswer].value;
}
remoteNodeTablesData = RemoteNodeData.updateRemoteNodeData(selectedVal);
this.showRnpSubTab("routing", "profilemanagement", "system", "network", "VPN", "WAN", "summary", "whitelist", selectedVal, errstr, color);
}
}
this.saveCsvProfileName = function (profileName) {
var importFileLength = importFileObj.length;
for (var s = 0; s < importFileLength; s++) {
if (profileName == importFileObj[s]) {
return;
}
}
if (profileName) {
importFileObj.push(profileName);
}
}
this.showProfiletable = function (profileName, uiCall, page) {
var cmd = "show bulkedit configuration config-group " + profileName;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
isStatic = false;
if (xDoc != null) {
dataNode = WebUtil.getResult(xDoc);
}
if (WebUtil.isError(dataNode)) {
alert("Error executing commands:" + WebUtil.isError(dataNode));
} else {
var showTable = document.getElementById('ipStaticMgmtTable');
showTable.innerHTML = "";
var tbl = WebUtil.parseCliTable(xDoc);
bulkEditTable = "";
bulkEditTable += "<div class='genericcontainer' style='overflow:auto;height:300px'><div class='containerheader'><h3>" + tbl[0].name + "</h3></div>";
bulkEditTable += "<table class='datatable zebrastrip' width='100%'><tbody><tr>";
var width = Math.round(100 / tbl[0].th.length) + "\%";
for (var i = 0; i < tbl[0].th.length; i++) {
bulkEditTable += "<th>" + tbl[0].th[i] + "</th>";
}
bulkEditTable += "</tr><tr><td colspan=" + tbl[0].th.length + ">";
for (var i = 0; i < tbl[0].rows.length; i++) {
bulkEditTable += "<tr valign='top'>";
for (var j = 0; j < tbl[0].rows[i].length; j++) {
bulkEditTable += "<td style='ellipsis:30'>" + tbl[0].rows[i][j].replace(',', ', ') + "</td>"
}
bulkEditTable += "</tr>";
}
bulkEditTable += "</td></tr></tbody></table></div>";
if (uiCall) {
if (tbl[0].rows.length == 0) {
if (page) {
isStatic = false;
return;
}
document.getElementsByName('ipManagement')[0].value = "dynamic";
document.getElementsByName('ipManagement')[0].disabled = true;
document.getElementsByName('importExportAction')[0].style.display = "none";
document.getElementsByName('importExportAction')[0].value = "export";
if (document.getElementsByName("fileMgmtDiv")[0]) document.getElementsByName("fileMgmtDiv")[0].style.display = "none";
if (document.getElementsByName("fileMgmtDiv")[1]) document.getElementsByName("fileMgmtDiv")[1].style.display = "none";
} else {
if (page) {
isStatic = true;
return;
}
document.getElementsByName('ipManagement')[0].value = "static";
document.getElementsByName('ipManagement')[0].disabled = true;
document.getElementsByName('importExportAction')[0].style.display = "";
document.getElementsByName('importExportAction')[0].value = "export";
if (document.getElementsByName("fileMgmtDiv")[0]) document.getElementsByName("fileMgmtDiv")[0].style.display = "none";
if (document.getElementsByName("fileMgmtDiv")[1]) document.getElementsByName("fileMgmtDiv")[1].style.display = "";
showTable.innerHTML = bulkEditTable;
}
} else {
if (page) {
isStatic = true;
return;
}
document.getElementsByName('ipManagement')[0].value = "static";
document.getElementsByName('ipManagement')[0].disabled = true;
showTable.innerHTML = bulkEditTable;
}
}
}
this.onSubmitRnpVPNConfiguration = function () {
var validationErrorMsg = RemoteNodeValidation.validateFields('VPN');
if (validationErrorMsg.length > 0) {
alert(validationErrorMsg);
} else {
cmds = this.viewCommands("VPN");
var errstr = "";
var errCode = true;
if (cmds.length > 0) {
document.getElementById('result').style.color = "blue";
var err = "The configuration changes may take a while... Please wait";
if (err) {
var d = document.getElementById('commandBar_vpn').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = 'blue';
d.innerHTML = err;
}
}
}
for (var n = 0; n < cmds.length; n++) {
errstr = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmds[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
if (WebUtil.isError(dataNode).match("Illegal")) {
errstr += "Illegal : " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
break;
} else if (WebUtil.isError(dataNode).match("WARNING")) {
errstr += "Warning : " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
errCode = false;
} else if (WebUtil.isError(dataNode).match("Note:")) {
errstr += WebUtil.isError(dataNode) + "<br />";
errCode = false;
} else {
errstr += "Error occurred while executing CLI command: " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
break;
}
}
}
var color = "red";
if (!errCode) {
color = "black";
}
if (!errstr && cmds.length) {
errstr = this.successMSG();
color = "blue";
}
var selectedVal = "";
if (document.getElementById("profileList_VPN").options.length > 0) {
var selectedanswer = document.getElementById("profileList_VPN").selectedIndex;
selectedVal = document.getElementById("profileList_VPN").options[selectedanswer].value;
}
remoteNodeTablesData = RemoteNodeData.updateRemoteNodeData(selectedVal);
this.showRnpSubTab("VPN", "profilemanagement", "system", "network", "routing", "WAN", "summary", "whitelist", selectedVal, errstr, color);
}
}
this.onSubmitRnpWANConfiguration = function () {
var validationErrorMsg = RemoteNodeValidation.validateFields('WAN');
if (validationErrorMsg.length > 0) {
alert(validationErrorMsg);
} else {
cmds = this.viewCommands("WAN");
var errstr = "";
var errCode = true;
if (cmds.length > 0) {
document.getElementById('result').style.color = "blue";
var err = "The configuration changes may take a while... Please wait";
if (err) {
var d = document.getElementById('commandBar_wan').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = 'blue';
d.innerHTML = err;
}
}
}
for (var n = 0; n < cmds.length; n++) {
errstr = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmds[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
if (WebUtil.isError(dataNode).match("Illegal")) {
errstr += "Illegal : " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
break;
} else if (WebUtil.isError(dataNode).match("WARNING")) {
errstr += "Warning : " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
errCode = false;
} else if (WebUtil.isError(dataNode).match("Note:")) {
errstr += WebUtil.isError(dataNode) + "<br />";
errCode = false;
} else {
errstr += "Error occurred while executing CLI command: " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
break;
}
}
}
var color = "red";
if (!errCode) {
color = "black";
}
if (!errstr && cmds.length) {
errstr = this.successMSG();
color = "blue";
}
var selectedVal = "";
if (document.getElementById("profileList_wan").options.length > 0) {
var selectedanswer = document.getElementById("profileList_wan").selectedIndex;
var selectedVal = document.getElementById("profileList_wan").options[selectedanswer].value;
}
remoteNodeTablesData = RemoteNodeData.updateRemoteNodeData(selectedVal);
this.showRnpSubTab("WAN", "profilemanagement", "system", "network", "routing", "VPN", "summary", "whitelist", selectedVal, errstr, color);
}
}
this.onSubmitRnpWhitelistConfiguration = function () {
cmds = this.viewCommands("whitelist");
var errstr = "";
var errCode = true;
if (cmds.length > 0) {
document.getElementById('result').style.color = "blue";
var err = "The configuration changes may take a while... Please wait";
if (err) {
var d = document.getElementById('commandBar_whitelist').childNodes[0].childNodes[1];
if (d.id === 'result') {
d.style.color = 'blue';
d.innerHTML = err;
}
}
}
for (var n = 0; n < cmds.length; n++) {
errstr = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmds[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
if (WebUtil.isError(dataNode).match("WARNING") || WebUtil.isError(dataNode).match("Illegal")) {
errstr += "Warning : " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
errCode = false;
break;
} else {
errstr += "Error occurred while executing CLI command: " + cmds[n] + " - " + WebUtil.isError(dataNode) + "<br />";
break;
}
}
}
var color = "red";
if (!errCode) {
color = "black";
}
if (!errstr && cmds.length) {
errstr = this.successMSG();
color = "blue";
}
this.showRnpSubTab("whitelist", "profilemanagement", "system", "network", "routing", "VPN", "WAN", "summary", "", errstr, color);
}
this.viewCommands = function (param, viewOnly) {
commandlist = new Array();
if (param == 'profMgmt') {
var extProfModelArr = [];
var modelVal = document.getElementById('modelGrp').value;
var selectedProfVal = this.getSelectedProfileValue();
var modelNo = this.getModelNo(selectedProfVal);
existingProfileAndModel = [];
if (profListForProfMgmt.indexOf(selectedProfVal) > -1 && !modelNo && modelVal != 'none') {
existingProfileAndModel.push(selectedProfVal);
existingProfileAndModel.push(modelVal);
}
for (var s = 0; s < newPushedProfileList.length; s++) {
if (selectedProfVal == newPushedProfileList[s].name) {
newPushedProfileList[s].model = modelVal;
} else {
newPushedProfileList[s].model = "";
}
}
var count = 0;
var cmd = "";
if (newPushedProfileList.length > 0) {
for (var np = 0; np < newPushedProfileList.length; np++) {
if (newPushedProfileList[np].name != "") {
if (viewOnly) {
commandlist[commandlist.length] = "branch-config-group " + newPushedProfileList[np].name;
} else {
commandlist[commandlist.length] = "branch-config-group " + newPushedProfileList[np].name;
}
}
if (newPushedProfileList[np].model != "") {
if (viewOnly) {
if (newPushedProfileList[np].model != "none" && newPushedProfileList[np].model != "") {
commandlist[commandlist.length] = "model " + newPushedProfileList[np].model;
}
} else {
if (newPushedProfileList[np].model != "none" && newPushedProfileList[np].model != "") {
commandlist[commandlist.length] = "branch-config-group " + newPushedProfileList[np].name + " model " + newPushedProfileList[np].model;
}
}
}
}
}
if (existingProfileAndModel.length > 0) {
if (existingProfileAndModel[0] != "") {
commandlist[commandlist.length] = "branch-config-group " + existingProfileAndModel[0] + " ";
}
if (existingProfileAndModel[1] != "" && existingProfileAndModel[0] != "") {
if (viewOnly) {
if (existingProfileAndModel[1] != "") {
commandlist[commandlist.length] = "model " + existingProfileAndModel[1] + " ";
}
} else {
if (existingProfileAndModel[1] != "") {
commandlist[commandlist.length] = "branch-config-group " + existingProfileAndModel[0] + " $ model " + existingProfileAndModel[1] + " ";
}
}
}
}
if (cloneProfileArray.length > 0) {
for (var cp = 0; cp < cloneProfileArray.length; cp++) {
if (cloneProfileArray[cp].sourceProf != "") {
if (viewOnly) {
commandlist[commandlist.length] = "branch-config-group " + cloneProfileArray[cp].sourceProf;
commandlist[commandlist.length] = "clone " + cloneProfileArray[cp].targetProf;
} else {
commandlist[commandlist.length] = "branch-config-group " + cloneProfileArray[cp].sourceProf;
commandlist[commandlist.length] = "branch-config-group " + cloneProfileArray[cp].sourceProf + " clone " + cloneProfileArray[cp].targetProf;
}
}
}
}
var importFileLength = importFileObj.length;
for (var idx = 0; idx < importFileLength; idx++) {
commandlist[commandlist.length] = "bulkedit config-group " + importFileObj[idx] + " csv " + importFileObj[idx] + ".csv ";
}
}
if (param == "system") {
this.sysContact = document.getElementById("sysContact").value;
this.switchoverTimeout = document.getElementById("switchoverTimeout").value.trim();
this.adminUser = document.getElementById("adminUser").value;
this.adminPassword = document.getElementById("adminPassword").value;
this.airwaveServer = document.getElementById("airwaveServer").value;
this.aleServer = document.getElementById("aleServer").value;
this.syslogServer = document.getElementById("syslogServer").value;
this.domainNameServer = document.getElementById("domainNameServer").value;
this.systemDomainName = document.getElementById("systemDomainName").value.trim();
this.systemIpSrcInterface = document.getElementById("systemSourceInterface").value.trim();
this.uiMgmtServer = document.getElementById("UIMgmtServer").value;
this.captivePortalServer = document.getElementById("captivePortalServer").value;
this.timeZone = (document.getElementById("timeZone").value).trim();
this.dstCheck = document.getElementById("dstCheck").checked;
this.firewallVisible = document.getElementById("firewallVisible").value;
if (this.firewallVisible == "")
this.firewallVisible = "disable";
this.appRf = document.getElementById("appRf").value;
this.urlFiltering = document.getElementById("urlFiltering").value;
this.ipsecMgmtFrames = document.getElementById("ipsecMgmtFrames").value;
this.jumboEnable = document.getElementById("jumboEnable").value;
this.jumboMtuValue = document.getElementById("jumboMtuValue").value;
this.lynclisteningportType = document.getElementById("webLyncHTTPHTTPS").value;
this.lynclisteningport = document.getElementById("webLyncLsnPrt").value;
this.airGroup = document.getElementById("airGroup").value;
this.airGroupMDNS = document.getElementById("airGroupMDNS").value;
this.airGroupDLNA = document.getElementById("airGroupDLNA").value;
this.airPlay = (document.getElementById("airPlay").checked) ? "enable" : "disable";
this.airPrint = (document.getElementById("airPrint").checked) ? "enable" : "disable";
this.iTunes = (document.getElementById("iTunes").checked) ? "enable" : "disable";
this.GoogleCast = (document.getElementById("googleCast").checked) ? "enable" : "disable";
this.dial = (document.getElementById("dial").checked) ? "enable" : "disable";
this.dlnaMedia = (document.getElementById("dlnaMedia").checked) ? "enable" : "disable";
this.dlnaPrint = (document.getElementById("dlnaPrint").checked) ? "enable" : "disable";
this.interfaceManagementIp = document.getElementById("interface_mgmt_ip")?document.getElementById("interface_mgmt_ip").value:"";
this.interfaceManagementSubnetMask = document.getElementById("interface_mgmt_subnet")?document.getElementById("interface_mgmt_subnet").value:"";
this.network = document.getElementById("network").value;
this.security = document.getElementById("security").value;
this.system = document.getElementById("system").value;
this.user = document.getElementById("user").value;
this.wireless = document.getElementById("wireless").value;
var prefix_cmd = "branch-config-group " + this.selectedProfile + " ";
RemoteNodeCommonFunc.RowDetail("rnpRevocationCheckTable", param);
var snmpRevocationStrRowObj = RemoteNodeCommonFunc.snmpRevocationStrRowObjAssign;
RemoteNodeCommonFunc.RowDetail("rnpSnmpStringtable", param);
var snmpCommStrRowObj = RemoteNodeCommonFunc.snmpCommStrRowObjAssign;
RemoteNodeCommonFunc.RowDetail("snmpTrapTable", param);
snmpTrapRowObj = RemoteNodeCommonFunc.snmpTrapRowObjAssign;
RemoteNodeCommonFunc.RowDetail("snmpUserTable", param);
snmpUserRowObj = RemoteNodeCommonFunc.snmpUserRowObjAssign;
if (((remoteNodeTablesData.systemGeneralData.syscontact).trim() !== this.sysContact) && (this.sysContact != "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "syscontact \"" + this.sysContact + "\" ";
else
commandlist[commandlist.length] = prefix_cmd + "$ syscontact \"" + this.sysContact + "\" ";
}
if (snmpCommStrRowObj) {
for (key in snmpCommStrRowObj) {
var nocommand = (((snmpCommStrRowObj[key].action) == "delete") ? "no " : "");
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + nocommand + "snmp-server community \"" + snmpCommStrRowObj[key].string + "\" ";
} else {
commandlist[commandlist.length] = prefix_cmd + "$" + nocommand + "snmp-server community \"" + snmpCommStrRowObj[key].string + "\" ";
}
}
}
if (snmpTrapRowObj) {
for (key in snmpTrapRowObj) {
var nocommand = (((snmpTrapRowObj[key].action) == "delete") ? "no " : "");
if (viewOnly) {
var cmd = prefix_cmd + nocommand + "snmp-server host " + snmpTrapRowObj[key].snmpTrapIpAddress + " version " + snmpTrapRowObj[key].snmpTrapVersion + " " + snmpTrapRowObj[key].snmpTrapSecurity + " ";
} else {
var cmd = prefix_cmd + "$" + nocommand + "snmp-server host " + snmpTrapRowObj[key].snmpTrapIpAddress + " version " + snmpTrapRowObj[key].snmpTrapVersion + " " + snmpTrapRowObj[key].snmpTrapSecurity + " ";
}
if (snmpTrapRowObj[key].action == "delete") {
commandlist[commandlist.length] = cmd;
} else {
if (snmpTrapRowObj[key].snmpTrapEngine)
cmd += "engine-id " + snmpTrapRowObj[key].snmpTrapEngine + " ";
if (snmpTrapRowObj[key].snmpTrapType && (!snmpTrapRowObj[key].snmpDeletedRow))
cmd += " " + snmpTrapRowObj[key].snmpTrapType + " ";
if (snmpTrapRowObj[key].snmpTrapTimeout && (!snmpTrapRowObj[key].snmpDeletedRow))
cmd += "interval " + snmpTrapRowObj[key].snmpTrapTimeout + " ";
if (snmpTrapRowObj[key].snmpTrapRetry && (!snmpTrapRowObj[key].snmpDeletedRow))
cmd += "retrycount " + snmpTrapRowObj[key].snmpTrapRetry + " ";
if (snmpTrapRowObj[key].snmpTrapUdp)
cmd += "udp-port " + snmpTrapRowObj[key].snmpTrapUdp + " ";
commandlist[commandlist.length] = cmd;
}
}
}
if (snmpUserRowObj) {
var snmpUserInfo = remoteNodeTablesData.systemSnmpData;
for (key in snmpUserRowObj) {
var oldsnmpUserName = "";
for (var keysnmpUser in snmpUserInfo) {
if (snmpUserInfo[keysnmpUser].snmpuser == snmpUserRowObj[key].snmpUser) {
oldsnmpUserName = snmpUserInfo[keysnmpUser].snmpuser;
break;
}
}
if ((oldsnmpUserName) && (snmpUserRowObj[key].action) != "delete") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "no snmp-server user " + oldsnmpUserName;
} else {
commandlist[commandlist.length] = prefix_cmd + "$no snmp-server user " + oldsnmpUserName;
}
}
var nocommand = (((snmpUserRowObj[key].action) == "delete") ? "no " : "");
if (viewOnly) {
var cmd = prefix_cmd + nocommand + "snmp-server user \"" + snmpUserRowObj[key].snmpUser + '"';
} else {
var cmd = prefix_cmd + "$" + nocommand + "snmp-server user \"" + snmpUserRowObj[key].snmpUser + '"';
}
if (snmpUserRowObj[key].action !== "delete") {
if (snmpUserRowObj[key].snmpUserAuth && snmpUserRowObj[key].snmpUserAuthPassword) {
cmd += " auth-prot \"" + snmpUserRowObj[key].snmpUserAuth + "\" ";
var finalCmd = (viewOnly) ? cmd + "*******" + "" : cmd + '"' + snmpUserRowObj[key].snmpUserAuthPassword + '"';
cmd = finalCmd;
}
if (snmpUserRowObj[key].snmpUserPrivacy && snmpUserRowObj[key].snmpUserPrivProtocol) {
cmd += " priv-prot \"" + snmpUserRowObj[key].snmpUserPrivacy + "\" ";
var finalCmd = (viewOnly) ? cmd + "*******" + "" : cmd + '"' + snmpUserRowObj[key].snmpUserPrivProtocol + '"';
cmd = finalCmd;
}
}
commandlist[commandlist.length] = cmd;
}
}
if ((remoteNodeTablesData.systemGeneralData.mgmtUser.trim() !== this.adminUser) || (mgmtPasswordModified)) {
var oldMgmtUserName = remoteNodeTablesData.systemGeneralData.mgmtUser.trim();
if (this.adminUser != "") {
if ((oldMgmtUserName !== "") && (oldMgmtUserName !== this.adminUser)) {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "no mgmt-user " + oldMgmtUserName;
} else {
commandlist[commandlist.length] = prefix_cmd + "$no mgmt-user " + oldMgmtUserName;
}
}
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "mgmt-user " + this.adminUser + " root ******";
} else {
commandlist[commandlist.length] = prefix_cmd + "$ mgmt-user " + this.adminUser + " root " + this.adminPassword;
}
} else if (this.adminUser == "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "no mgmt-user " + oldMgmtUserName;
} else {
commandlist[commandlist.length] = prefix_cmd + "$no mgmt-user " + oldMgmtUserName;
}
}
}
if (remoteNodeTablesData.systemServerData.airwaveServer !== this.airwaveServer) {
if (this.airwaveServer != "") {
if (remoteNodeTablesData.systemServerData.airwaveServer !== "") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no mgmt-server type amp primary-server " + remoteNodeTablesData.systemServerData.airwaveServer;
else
commandlist[commandlist.length] = prefix_cmd + "$ no mgmt-server type amp primary-server " + remoteNodeTablesData.systemServerData.airwaveServer;
}
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "mgmt-server type amp primary-server " + this.airwaveServer + " profile default-amp";
else
commandlist[commandlist.length] = prefix_cmd + "$mgmt-server type amp primary-server " + this.airwaveServer + " profile default-amp";
} else {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no mgmt-server type amp primary-server " + remoteNodeTablesData.systemServerData.airwaveServer;
else
commandlist[commandlist.length] = prefix_cmd + "$ no mgmt-server type amp primary-server " + remoteNodeTablesData.systemServerData.airwaveServer;
}
}
if (remoteNodeTablesData.systemServerData.aleServer !== this.aleServer) {
if (this.aleServer != "") {
if (remoteNodeTablesData.systemServerData.aleServer !== "") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no mgmt-server type ale primary-server " + remoteNodeTablesData.systemServerData.aleServer;
else
commandlist[commandlist.length] = prefix_cmd + "$ no mgmt-server type ale primary-server " + remoteNodeTablesData.systemServerData.aleServer;
}
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "mgmt-server type ale primary-server " + this.aleServer + " profile default-amp";
else
commandlist[commandlist.length] = prefix_cmd + "$mgmt-server type ale primary-server " + this.aleServer + " profile default-amp";
} else {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no mgmt-server type ale primary-server " + remoteNodeTablesData.systemServerData.aleServer;
else
commandlist[commandlist.length] = prefix_cmd + "$ no mgmt-server type ale primary-server " + remoteNodeTablesData.systemServerData.aleServer;
}
}
if (remoteNodeTablesData.systemServerData.loggingServer.toString() !== this.syslogServer) {
var newSyslogServerIpArr = this.syslogServer.split(',');
var newSyslogServerIpArrLen = newSyslogServerIpArr.length;
var oldSyslogServerIpArr = remoteNodeTablesData.systemServerData.loggingServer;
var oldSyslogServerIpArrLen = oldSyslogServerIpArr.length;
for (var i = 0; i < newSyslogServerIpArrLen; i++) {
if (newSyslogServerIpArr[i] && oldSyslogServerIpArr.indexOf(newSyslogServerIpArr[i]) == -1) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "logging " + newSyslogServerIpArr[i] + " ";
else
commandlist[commandlist.length] = prefix_cmd + "$logging " + newSyslogServerIpArr[i] + " ";
}
}
for (var i = 0; i < oldSyslogServerIpArrLen; i++) {
if (oldSyslogServerIpArr[i] && newSyslogServerIpArr.indexOf(oldSyslogServerIpArr[i]) == -1) {
commandlist[commandlist.length] = (viewOnly) ? prefix_cmd + " no logging \'" + oldSyslogServerIpArr[i] + "\'" : prefix_cmd + "$no logging \'" + oldSyslogServerIpArr[i] + "\'";
}
}
}
if (remoteNodeTablesData.systemServerData.dnsServer !== this.domainNameServer) {
if (this.domainNameServer != "") {
if (remoteNodeTablesData.systemServerData.dnsServer != "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "no ip name-server " + remoteNodeTablesData.systemServerData.dnsServer;
} else {
commandlist[commandlist.length] = prefix_cmd + "$ no ip name-server " + remoteNodeTablesData.systemServerData.dnsServer;
}
}
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip name-server " + this.domainNameServer;
} else {
commandlist[commandlist.length] = prefix_cmd + "$ ip name-server " + this.domainNameServer;
}
} else {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "no ip name-server " + remoteNodeTablesData.systemServerData.dnsServer;
} else {
commandlist[commandlist.length] = prefix_cmd + "$ no ip name-server " + remoteNodeTablesData.systemServerData.dnsServer;
}
}
}
if (remoteNodeTablesData.systemServerData.systemDomainName !== this.systemDomainName) {
if (this.systemDomainName != "") {
if (remoteNodeTablesData.systemServerData.systemDomainName != "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "no ip domain-name ";
} else {
commandlist[commandlist.length] = prefix_cmd + "$no ip domain-name ";
}
}
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip domain-name  " + this.systemDomainName;
} else {
commandlist[commandlist.length] = prefix_cmd + '$ip domain-name \"' + this.systemDomainName + '\"';
}
} else {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "no ip domain-name ";
} else {
commandlist[commandlist.length] = prefix_cmd + "$no ip domain-name ";
}
}
}
if (remoteNodeTablesData.systemServerData.radiusSrcInterface !== this.systemIpSrcInterface) {
if (this.systemIpSrcInterface != "") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "ip radius source-interface vlan " + this.systemIpSrcInterface;
else
commandlist[commandlist.length] = prefix_cmd + "$ip radius source-interface vlan " + this.systemIpSrcInterface + " ";
} else {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no ip radius source-interface vlan " + remoteNodeTablesData.systemServerData.radiusSrcInterface;
else
commandlist[commandlist.length] = prefix_cmd + "$no ip radius source-interface vlan " + remoteNodeTablesData.systemServerData.radiusSrcInterface + " ";
}
}
if (remoteNodeTablesData.systemGeneralData.switchovertimeout.trim() !== this.switchoverTimeout) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "master-l3redundancy switchover-timeout " + this.switchoverTimeout;
else
commandlist[commandlist.length] = prefix_cmd + "$ master-l3redundancy switchover-timeout " + this.switchoverTimeout;
}
if (remoteNodeTablesData.systemServerData.firewallVisible !== this.firewallVisible) {
if (this.firewallVisible == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "firewall-visibility ";
else
commandlist[commandlist.length] = prefix_cmd + "$ firewall-visibility ";
}
if (this.firewallVisible == "disable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no firewall-visibility ";
else
commandlist[commandlist.length] = prefix_cmd + "$ no firewall-visibility  ";
}
}
if (remoteNodeTablesData.systemServerData.appRf !== this.appRf) {
if (this.appRf == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "firewall dpi ";
else
commandlist[commandlist.length] = prefix_cmd + "$ firewall dpi ";
}
if ((this.appRf == "disable") || (this.appRf == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no firewall dpi ";
else
commandlist[commandlist.length] = prefix_cmd + "$ no firewall dpi ";
}
}
if (remoteNodeTablesData.systemServerData.urlFiltering !== this.urlFiltering) {
if (this.urlFiltering == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "firewall web-cc ";
else
commandlist[commandlist.length] = prefix_cmd + "$ firewall web-cc ";
}
if ((this.urlFiltering == "disable") || (this.urlFiltering == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no firewall web-cc ";
else
commandlist[commandlist.length] = prefix_cmd + "$ no firewall web-cc ";
}
}
if (remoteNodeTablesData.systemServerData.ipsecMgmtFrames !== this.ipsecMgmtFrames) {
if (this.ipsecMgmtFrames == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "firewall ipsec-mark-mgmt-frames ";
else
commandlist[commandlist.length] = prefix_cmd + "$ firewall ipsec-mark-mgmt-frames ";
}
if ((this.ipsecMgmtFrames == "disable") || (this.ipsecMgmtFrames == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no firewall ipsec-mark-mgmt-frames ";
else
commandlist[commandlist.length] = prefix_cmd + "$ no firewall ipsec-mark-mgmt-frames ";
}
}
if (remoteNodeTablesData.systemServerData.jumboEnable !== this.jumboEnable || remoteNodeTablesData.systemServerData.jumboMtuValue !== this.jumboMtuValue) {
if (this.jumboEnable == "enable" && this.jumboMtuValue == "") {
commandlist[commandlist.length] = (viewOnly) ? prefix_cmd + "firewall jumbo" : prefix_cmd + "$ firewall jumbo";
} else if (this.jumboEnable == "enable" && this.jumboMtuValue !== "") {
commandlist[commandlist.length] = (viewOnly) ? prefix_cmd + "firewall jumbo mtu " + this.jumboMtuValue : prefix_cmd + "$ firewall jumbo mtu " + this.jumboMtuValue;
} else if ((this.jumboEnable == "disable") || (this.jumboEnable == "")) {
commandlist[commandlist.length] = (viewOnly) ? prefix_cmd + "no firewall jumbo" : prefix_cmd + "$ no firewall jumbo";
}
}
if (remoteNodeTablesData.systemServerData.airGroupStatus !== this.airGroup) {
if (this.airGroup == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "airgroup enable ";
else
commandlist[commandlist.length] = prefix_cmd + "$ airgroup enable ";
}
if ((this.airGroup == "disable") || (this.airGroup == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "airgroup disable ";
else
commandlist[commandlist.length] = prefix_cmd + "$ airgroup disable ";
}
}
if (remoteNodeTablesData.systemServerData.airGroupMdnsStatus !== this.airGroupMDNS) {
if (this.airGroupMDNS == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "airgroup mdns enable ";
else
commandlist[commandlist.length] = prefix_cmd + "$ airgroup mdns enable ";
}
if ((this.airGroupMDNS == "disable") || (this.airGroupMDNS == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "airgroup mdns disable ";
else
commandlist[commandlist.length] = prefix_cmd + "$ airgroup mdns disable ";
}
}
if (remoteNodeTablesData.systemServerData.airGroupDlnaStatus !== this.airGroupDLNA) {
if (this.airGroupDLNA == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "airgroup dlna enable ";
else
commandlist[commandlist.length] = prefix_cmd + "$ airgroup dlna enable ";
}
if ((this.airGroupDLNA == "disable") || (this.airGroupDLNA == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "airgroup dlna disable ";
else
commandlist[commandlist.length] = prefix_cmd + "$ airgroup dlna disable ";
}
}
if (remoteNodeTablesData.systemServerData.airGroupAirplayStatus !== this.airPlay) {
if (this.airPlay == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "airplay" enable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "airplay" enable ';
}
if ((this.airPlay == "disable") || (this.airPlay == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "airplay" disable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "airplay" disable ';
}
}
if (remoteNodeTablesData.systemServerData.airGroupAirprintStatus !== this.airPrint) {
if (this.airPrint == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "airprint" enable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "airprint" enable ';
}
if ((this.airPrint == "disable") || (this.airPrint == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "airprint" disable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "airprint" disable ';
}
}
if (remoteNodeTablesData.systemServerData.airGroupItunesStatus !== this.iTunes) {
if (this.iTunes == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "itunes" enable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "itunes" enable ';
}
if ((this.iTunes == "disable") || (this.iTunes == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "itunes" disable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "itunes" disable ';
}
}
if (remoteNodeTablesData.systemServerData.airGroupGoogleCastStatus !== this.GoogleCast) {
if (this.GoogleCast == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "googlecast" enable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "googlecast" enable ';
}
if ((this.GoogleCast == "disable") || (this.GoogleCast == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "googlecast" disable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "googlecast" disable ';
}
}
if (remoteNodeTablesData.systemServerData.airGroupDialStatus !== this.dial) {
if (this.dial == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "DIAL" enable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "DIAL" enable ';
}
if ((this.dial == "disable") || (this.dial == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "DIAL" disable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "DIAL" disable ';
}
}
if (remoteNodeTablesData.systemServerData.airGroupDlnaMediaStatus !== this.dlnaMedia) {
if (this.dlnaMedia == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "DLNA Media" enable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "DLNA Media" enable ';
}
if ((this.dlnaMedia == "disable") || (this.dlnaMedia == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "DLNA Media" disable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "DLNA Media" disable ';
}
}
if (remoteNodeTablesData.systemServerData.airGroupDlnaPrintStatus !== this.dlnaPrint) {
if (this.dlnaPrint == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "DLNA Print" enable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "DLNA Print" enable ';
}
if ((this.dlnaPrint == "disable") || (this.dlnaPrint == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "DLNA Print" disable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "DLNA Print" disable ';
}
}
if (remoteNodeTablesData.systemServerData.airGroupChromeCastStatus !== this.chromeCast) {
if (this.chromeCast == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "chromecast" enable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "chromecast" enable ';
}
if ((this.chromeCast == "disable") || (this.chromeCast == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + 'airgroup service "chromecast" disable ';
else
commandlist[commandlist.length] = prefix_cmd + '$ airgroup service "chromecast" disable ';
}
}
if(remoteNodeTablesData.systemGeneralData.interfaceManagementIp !== this.interfaceManagementIp)
{
if(this.interfaceManagementIp != "")
{
if(WebUtil.validateIPv4(this.interfaceManagementIp)!="")
{
alert(WebUtil.validateIPv4(this.interfaceManagementIp));
document.getElementById("interface_mgmt_ip").focus();
return;
}
if(WebUtil.validateIPv4(this.interfaceManagementSubnetMask)!="")
{
alert(WebUtil.validateIPv4(this.interfaceManagementSubnetMask));
document.getElementById("interface_mgmt_subnet").focus();
return;
}
if(viewOnly)
commandlist[commandlist.length] = prefix_cmd + "interface mgmt ip address " + this.interfaceManagementIp + " " + this.interfaceManagementSubnetMask;
else
commandlist[commandlist.length] = prefix_cmd + "$interface mgmt ip address " + this.interfaceManagementIp + " " + this.interfaceManagementSubnetMask;
}
else
{
if(viewOnly)
commandlist[commandlist.length] = prefix_cmd + "interface mgmt no ip address";
else
commandlist[commandlist.length] = prefix_cmd + "$interface mgmt no ip address";
}
}
if (remoteNodeTablesData.systemServerData.syslogNetwork !== this.network) {
if (this.network != "") {
if (viewOnly)
{
if(remoteNodeTablesData.systemServerData.syslogNetwork != "")
commandlist[commandlist.length] = prefix_cmd + "no logging level " + remoteNodeTablesData.systemServerData.syslogNetwork + " network ";
commandlist[commandlist.length] = prefix_cmd + "logging level " + this.network + " network ";
}
else
{
if(remoteNodeTablesData.systemServerData.syslogNetwork != "")
commandlist[commandlist.length] = prefix_cmd + "$no logging level " + remoteNodeTablesData.systemServerData.syslogNetwork + " network ";
commandlist[commandlist.length] = prefix_cmd + "$ logging level " + this.network + " network ";
}
} else {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no logging level " + remoteNodeTablesData.systemServerData.syslogNetwork + " network ";
else
commandlist[commandlist.length] = prefix_cmd + "$no logging level " + remoteNodeTablesData.systemServerData.syslogNetwork + " network ";
}
}
if (remoteNodeTablesData.systemServerData.syslogSecurity !== this.security) {
if (this.security != "") {
if (viewOnly)
{
if(remoteNodeTablesData.systemServerData.syslogSecurity != "")
commandlist[commandlist.length] = prefix_cmd + "no logging level " + remoteNodeTablesData.systemServerData.syslogSecurity + " security ";
commandlist[commandlist.length] = prefix_cmd + "logging level " + this.security + " security ";
}
else
{
if(remoteNodeTablesData.systemServerData.syslogSecurity != "")
commandlist[commandlist.length] = prefix_cmd + "$no logging level " + remoteNodeTablesData.systemServerData.syslogSecurity + " security ";
commandlist[commandlist.length] = prefix_cmd + "$ logging level " + this.security + " security ";
}
} else {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no logging level " + remoteNodeTablesData.systemServerData.syslogSecurity + " security ";
else
commandlist[commandlist.length] = prefix_cmd + "$no logging level " + remoteNodeTablesData.systemServerData.syslogSecurity + " security ";
}
}
if (remoteNodeTablesData.systemServerData.syslogSystem !== this.system) {
if (this.system != "") {
if (viewOnly)
{
if(remoteNodeTablesData.systemServerData.syslogSystem != "")
commandlist[commandlist.length] = prefix_cmd + "no logging level " + remoteNodeTablesData.systemServerData.syslogSystem + " system ";
commandlist[commandlist.length] = prefix_cmd + "logging level " + this.system + " system ";
}
else
{
if(remoteNodeTablesData.systemServerData.syslogSystem != "")
commandlist[commandlist.length] = prefix_cmd + "$no logging level " + remoteNodeTablesData.systemServerData.syslogSystem + " system ";
commandlist[commandlist.length] = prefix_cmd + "$ logging level " + this.system + " system ";
}
} else {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no logging level " + remoteNodeTablesData.systemServerData.syslogSystem + " system ";
else
commandlist[commandlist.length] = prefix_cmd + "$no logging level " + remoteNodeTablesData.systemServerData.syslogSystem + " system ";
}
}
if (remoteNodeTablesData.systemServerData.syslogUser !== this.user) {
if (this.user != "") {
if (viewOnly)
{
if(remoteNodeTablesData.systemServerData.syslogUser != "")
commandlist[commandlist.length] = prefix_cmd + "no logging level " + remoteNodeTablesData.systemServerData.syslogUser + " user ";
commandlist[commandlist.length] = prefix_cmd + "logging level " + this.user + " user ";
}
else
{
if(remoteNodeTablesData.systemServerData.syslogUser != "")
commandlist[commandlist.length] = prefix_cmd + "$no logging level " + remoteNodeTablesData.systemServerData.syslogUser + " user ";
commandlist[commandlist.length] = prefix_cmd + "$ logging level " + this.user + " user ";
}
} else {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no logging level " + remoteNodeTablesData.systemServerData.syslogUser + " user ";
else
commandlist[commandlist.length] = prefix_cmd + "$no logging level " + remoteNodeTablesData.systemServerData.syslogUser + " user ";
}
}
if (remoteNodeTablesData.systemServerData.syslogWireless !== this.wireless) {
if (this.wireless != "") {
if (viewOnly)
{
if(remoteNodeTablesData.systemServerData.syslogWireless != "")
commandlist[commandlist.length] = prefix_cmd + "no logging level " + remoteNodeTablesData.systemServerData.syslogWireless + " wireless ";
commandlist[commandlist.length] = prefix_cmd + "logging level " + this.wireless + " wireless ";
}
else
{
if(remoteNodeTablesData.systemServerData.syslogWireless != "")
commandlist[commandlist.length] = prefix_cmd + "$no logging level " + remoteNodeTablesData.systemServerData.syslogWireless + " wireless ";
commandlist[commandlist.length] = prefix_cmd + "$ logging level " + this.wireless + " wireless ";
}
} else {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no logging level " + remoteNodeTablesData.systemServerData.syslogWireless + " wireless ";
else
commandlist[commandlist.length] = prefix_cmd + "$no logging level " + remoteNodeTablesData.systemServerData.syslogWireless + " wireless ";
}
}
if (remoteNodeTablesData.systemServerData.clintCertServer !== this.captivePortalServer) {
if (this.captivePortalServer == "default") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "web-server profile no captive-portal-cert ";
} else {
commandlist[commandlist.length] = prefix_cmd + "$web-server profile no captive-portal-cert ";
}
} else {
if (remoteNodeTablesData.systemServerData.clintCertServer !== "default") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "web-server profile no captive-portal-cert ";
} else {
commandlist[commandlist.length] = prefix_cmd + "$web-server profile no captive-portal-cert ";
}
}
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "web-server profile captive-portal-cert \"" + this.captivePortalServer + "\"";
} else {
commandlist[commandlist.length] = prefix_cmd + "$web-server profile captive-portal-cert \"" + this.captivePortalServer + "\"";
}
}
}
if (remoteNodeTablesData.systemServerData.UIMgmtServerCert !== this.uiMgmtServer) {
if (this.uiMgmtServer == "default") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "web-server profile no switch-cert ";
} else {
commandlist[commandlist.length] = prefix_cmd + "$web-server profile no switch-cert ";
}
} else {
if (remoteNodeTablesData.systemServerData.UIMgmtServerCert !== "default") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "web-server profile no switch-cert ";
} else {
commandlist[commandlist.length] = prefix_cmd + "$web-server profile no switch-cert ";
}
}
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "web-server profile switch-cert \"" + this.uiMgmtServer + "\"";
} else {
commandlist[commandlist.length] = prefix_cmd + "$web-server profile switch-cert \"" + this.uiMgmtServer + "\"";
}
}
}
var oldLyncType = remoteNodeTablesData.systemServerData.LyncOption ? remoteNodeTablesData.systemServerData.LyncOption.split(" ")[0] : "http";
var oldLyncPort = remoteNodeTablesData.systemServerData.LyncOption ? remoteNodeTablesData.systemServerData.LyncOption.split(" ")[1] : "";
if ((oldLyncType !== this.lynclisteningportType) || (oldLyncPort !== this.lynclisteningport)) {
if (this.lynclisteningport == "") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "web-server profile no web-skype4b-listen-port ";
else
commandlist[commandlist.length] = prefix_cmd + "$ web-server profile no web-skype4b-listen-port ";
} else {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "web-server profile web-skype4b-listen-port " + this.lynclisteningportType + " " + this.lynclisteningport + " ";
else
commandlist[commandlist.length] = prefix_cmd + "$ web-server profile web-skype4b-listen-port " + this.lynclisteningportType + " " + this.lynclisteningport + " ";
}
}
var timeZone = (this.timeZone != "") ? this.timeZone.split(" ") : "";
var drpTimeZone = document.getElementById('timeZone');
var option_selected = drpTimeZone.selectedIndex != 0 ? drpTimeZone.selectedIndex - 1 : drpTimeZone.selectedIndex;
if (drpTimeZone.selectedIndex != 0) {
var timezoneCmd = timezone[option_selected]["commands"][0] + " " + timezone[option_selected]["commands"][1] + " " + timezone[option_selected]["commands"][2] + " ";
}
if (remoteNodeTablesData.systemServerData.timeZone !== timeZone[0]) {
if (timeZone[0] && timeZone[0] !== "" && timezoneCmd) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "clock timezone " + timezoneCmd;
else
commandlist[commandlist.length] = prefix_cmd + "$clock timezone " + timezoneCmd;
var timeZoneChanged = true;
} else if ((remoteNodeTablesData.systemServerData.timeZone != "") && (timeZone == "")) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no clock timezone ";
else
commandlist[commandlist.length] = prefix_cmd + "$no clock timezone ";
var timeZoneChanged = true;
}
}
this.dstCheck = (this.dstCheck == false) ? "disable" : "enable";
if ((timeZoneChanged) || (remoteNodeTablesData.systemServerData.timeZoneDST !== this.dstCheck)) {
if ((this.dstCheck == "enable") && (timeZone[0] && timeZone[0] != "")) {
if (drpTimeZone.selectedIndex != 0)
var dstCmd = timezone[option_selected]["commands"][4].join(" ") + " " + timezone[option_selected]["commands"][5] + " " + timezone[option_selected]["commands"][6] + " ";
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "clock summer-time " + timezone[option_selected]["commands"][3] + " recurring " + dstCmd;
else
commandlist[commandlist.length] = prefix_cmd + "$clock summer-time " + timezone[option_selected]["commands"][3] + " recurring " + dstCmd;
} else if ((this.dstCheck == "disable") && (remoteNodeTablesData.systemServerData.timeZoneDST !== this.dstCheck)) {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no clock summer-time ";
else
commandlist[commandlist.length] = prefix_cmd + "$no clock summer-time ";
}
}
if (snmpRevocationStrRowObj) {
var certInfo = remoteNodeTablesData.oscpData;
for (var s = 0; s < snmpRevocationStrRowObj.length; s++) {
var oldsnmpCertName = "";
var oldsnmpUrlName = "none";
var oldsnmpResponderCert = "none";
var oldsnmpResponderMethod = "";
for (var i = 0; i < certInfo.length; i++) {
if (certInfo[i].certName == snmpRevocationStrRowObj[s].cert_name) {
oldsnmpCertName = certInfo[i].certName;
oldsnmpUrlName = certInfo[i].certOcspUrl;
oldsnmpResponderCert = certInfo[i].certOcspResponderCheck;
oldsnmpResponderMethod = certInfo[i].certOcspResponderMethod.trim();
}
}
if (snmpRevocationStrRowObj[s].cert_name !== "") {
if (viewOnly)
var Cmd = prefix_cmd + "crypto-local pki rcp " + snmpRevocationStrRowObj[s].cert_name + " ";
else
var Cmd = prefix_cmd + "$crypto-local pki rcp " + snmpRevocationStrRowObj[s].cert_name + " ";
commandlist[commandlist.length] = Cmd;
if ((snmpRevocationStrRowObj[s].ocspResponderCert_method != oldsnmpResponderMethod) && (snmpRevocationStrRowObj[s].ocspResponderCert_method.toLowerCase() == "none")) {
if (viewOnly)
commandlist[commandlist.length] = Cmd + "revocation-check " + snmpRevocationStrRowObj[s].ocspResponderCert_method + " ";
else
commandlist[commandlist.length] = Cmd + "revocation-check " + snmpRevocationStrRowObj[s].ocspResponderCert_method + " ";
}
snmpRevocationStrRowObj[s].ocsp_url = (snmpRevocationStrRowObj[s].ocsp_url !== "none") ? (snmpRevocationStrRowObj[s].ocsp_url == "") ? "" : "http://" + snmpRevocationStrRowObj[s].ocsp_url : snmpRevocationStrRowObj[s].ocsp_url;
if (snmpRevocationStrRowObj[s].ocsp_url != oldsnmpUrlName) {
if (snmpRevocationStrRowObj[s].ocsp_url != "") {
if (viewOnly)
commandlist[commandlist.length] = Cmd + "ocsp-url " + snmpRevocationStrRowObj[s].ocsp_url + " ";
else
commandlist[commandlist.length] = Cmd + "ocsp-url " + snmpRevocationStrRowObj[s].ocsp_url + " "
} else {
if (viewOnly)
commandlist[commandlist.length] = Cmd + "no ocsp-url ";
else
commandlist[commandlist.length] = Cmd + "no ocsp-url ";
}
}
if (snmpRevocationStrRowObj[s].ocspResponderCert_name != oldsnmpResponderCert) {
if (oldsnmpResponderCert != "none") {
if (viewOnly)
commandlist[commandlist.length] = Cmd + "no ocsp-responder-cert ";
else
commandlist[commandlist.length] = Cmd + "no ocsp-responder-cert ";
}
if (snmpRevocationStrRowObj[s].ocspResponderCert_name != "none") {
if (viewOnly)
commandlist[commandlist.length] = Cmd + "ocsp-responder-cert " + snmpRevocationStrRowObj[s].ocspResponderCert_name + " ";
else
commandlist[commandlist.length] = Cmd + "ocsp-responder-cert " + snmpRevocationStrRowObj[s].ocspResponderCert_name + " ";
}
}
if ((snmpRevocationStrRowObj[s].ocspResponderCert_method != oldsnmpResponderMethod) && (snmpRevocationStrRowObj[s].ocspResponderCert_method.toLowerCase() !== "none")) {
if (viewOnly)
commandlist[commandlist.length] = Cmd + "revocation-check " + snmpRevocationStrRowObj[s].ocspResponderCert_method + " ";
else
commandlist[commandlist.length] = Cmd + "revocation-check " + snmpRevocationStrRowObj[s].ocspResponderCert_method + " ";
}
}
}
}
}
if (param == "network") {
var selectedanswer = document.getElementById("profileList_network").selectedIndex;
this.selectedProfile = ""
if (document.getElementById("profileList_network").options.length > 0) {
this.selectedProfile = document.getElementById("profileList_network").options[selectedanswer].value;
}
RemoteNodeCommonFunc.RowDetail("rnpVlanTable", param);
var networkVlanRowObj = RemoteNodeCommonFunc.networkVlanRowObjAssign;
RemoteNodeCommonFunc.RowDetail("rnpUserVlanTable", param);
var networkUserVlanRowObj = RemoteNodeCommonFunc.networkUserVlanRowObjAssign;
RemoteNodeCommonFunc.RowDetail("rnpUplinkVlanTable", param);
var networkUplinkVlanRowObj = RemoteNodeCommonFunc.networkUplinkVlanObjAssign;
RemoteNodeCommonFunc.RowDetail("portTable", param);
var networkPortRowObj = RemoteNodeCommonFunc.networkPortObjAssign;
RemoteNodeCommonFunc.RowDetail("portChannelTable", param);
var networkPortChRowObj = RemoteNodeCommonFunc.networkPortChObjAssign;
RemoteNodeCommonFunc.RowDetail("rnpTunnelTable", param);
var networkTunnelRowObj = RemoteNodeCommonFunc.networkTunnelObjAssign;
var count = 0;
var prefix_cmd = "branch-config-group " + this.selectedProfile + " ";
var onlyVlanID = remoteNodeTablesData.onlyVlanData;
if (networkVlanRowObj) {
var vlanInfo = remoteNodeTablesData.vlanData;
for (key in networkVlanRowObj) {
var oldnetworkNamedVlanId = "";
var oldnetworkNamedVlanKey = "";
for (var keyVlan in vlanInfo) {
if (vlanInfo[keyVlan].name == networkVlanRowObj[key].networkVlanName) {
oldnetworkNamedVlanId = vlanInfo[keyVlan].id;
oldnetworkNamedVlanKey = vlanInfo[keyVlan].name;
break;
}
}
var nocommand = (((networkVlanRowObj[key].action) == "delete") ? "no " : "");
if ((oldnetworkNamedVlanId != networkVlanRowObj[key].networkVlanId) || (networkVlanRowObj[key].action) == "delete") {
if (networkVlanRowObj[key].action == "edit") {
if (viewOnly) {
var cmd = prefix_cmd + "no vlan " + networkVlanRowObj[key].networkVlanName + " ";
} else {
var cmd = prefix_cmd + "$ no vlan " + networkVlanRowObj[key].networkVlanName + " ";
}
commandlist[commandlist.length] = cmd;
}
if (viewOnly) {
var cmd = prefix_cmd + nocommand + "vlan " + networkVlanRowObj[key].networkVlanName + " ";
} else {
var cmd = prefix_cmd + "$ " + nocommand + "vlan " + networkVlanRowObj[key].networkVlanName + " ";
}
if (networkVlanRowObj[key].networkVlanId && (nocommand == "")) {
cmd += "" + networkVlanRowObj[key].networkVlanId + "";
}
commandlist[commandlist.length] = cmd;
}
}
}
if (networkUserVlanRowObj) {
var userFinalData = remoteNodeTablesData.userVlanData;
for (key in networkUserVlanRowObj) {
var oldnetworkUserVlanId = "";
var oldnetworkUserVlanDescription = "";
var oldnetworkUserOperstate = "";
var oldnetworkUserIpSnooping = "false";
var oldnetworkUserNatInside = "false";
var oldnetworkUserBcmcOptimization = "false";
var oldnetworkUseripaddrinternal = "";
var oldnetworkUseripType = "";
var interfaceExist = false;
var oldnetworkUserAAAProf = "";
var oldnetworkUserHelperIP = "";
for (var keyUserVlan in userFinalData) {
if (userFinalData[keyUserVlan].vlanid == networkUserVlanRowObj[key].networkUserVlanId) {
oldnetworkUserVlanId = userFinalData[keyUserVlan].vlanid;
oldnetworkUserVlanDescription = userFinalData[keyUserVlan].description;
oldnetworkUserNatInside = userFinalData[keyUserVlan].vlannatinside;
oldnetworkUserBcmcOptimization = userFinalData[keyUserVlan].vlanbcmc;
oldnetworkUserOperstate = userFinalData[keyUserVlan].vlanoperstate;
oldnetworkUserIpSnooping = userFinalData[keyUserVlan].vlanipigmp;
oldnetworkUseripaddrinternal = userFinalData[keyUserVlan].ipaddrinternal;
oldnetworkUseripType = userFinalData[keyUserVlan].vlanpppoe;
if ((userFinalData[keyUserVlan].description) || (userFinalData[keyUserVlan].vlannatinside) || (userFinalData[keyUserVlan].vlannatoutside) || (userFinalData[keyUserVlan].vlanbcmc) || (userFinalData[keyUserVlan].vlanoperstate) || (userFinalData[keyUserVlan].vlanipigmp))
interfaceExist = true;
var usrVlanAAAInfo = remoteNodeTablesData.aaaProfileData;
var aaaProfInfo = usrVlanAAAInfo.length;
var configAAAProfName = "";
for (var a = 0; a < aaaProfInfo; a++) {
if (usrVlanAAAInfo[a].vlan == userFinalData[keyUserVlan].vlanid) {
oldnetworkUserAAAProf = usrVlanAAAInfo[a].aaaprof;
}
}
oldnetworkUserHelperIP = userFinalData[keyUserVlan].helperIp.toString();
}
}
networkUserVlanRowObj[key].networkUserNatInside = (networkUserVlanRowObj[key].networkUserNatInside) ? "true" : "false";
networkUserVlanRowObj[key].networkUserBcmc = (networkUserVlanRowObj[key].networkUserBcmc) ? "true" : "false";
networkUserVlanRowObj[key].networkUserIpSnooping = (networkUserVlanRowObj[key].networkUserIpSnooping) ? "true" : "false";
var nocommand = (((networkUserVlanRowObj[key].action) == "delete") ? "no " : "");
networkUserVlanRowObj[key].vlanIdExist = false;
var vlanCount = 0;
for (var id = 0; id < onlyVlanID.length; id++) {
if (parseInt(networkUserVlanRowObj[key].networkUserVlanId) == parseInt(onlyVlanID[id])) {
vlanCount = vlanCount + 1;
break;
}
}
if (vlanCount == 1)
networkUserVlanRowObj[key].vlanIdExist = true;
if (networkUserVlanRowObj[key].action == "delete") {
if (interfaceExist) {
if (oldnetworkUseripaddrinternal == "true") {
if (viewOnly) {
var cmd1 = prefix_cmd + 'interface vlan \"' + networkUserVlanRowObj[key].networkUserVlanId + '\" no ip address internal';
} else {
var cmd1 = prefix_cmd + '$interface vlan ' + networkUserVlanRowObj[key].networkUserVlanId + ' no ip address internal';
}
commandlist[commandlist.length] = cmd1;
}
if (oldnetworkUseripType == "dhcp-client") {
if (viewOnly) {
var cmd1 = prefix_cmd + 'interface vlan \"' + networkUserVlanRowObj[key].networkUserVlanId + '\" no ip address';
} else {
var cmd1 = prefix_cmd + '$interface vlan ' + networkUserVlanRowObj[key].networkUserVlanId + ' no ip address';
}
commandlist[commandlist.length] = cmd1;
}
if (viewOnly) {
var cmd = prefix_cmd + 'no interface vlan \"' + networkUserVlanRowObj[key].networkUserVlanId + '\"';
} else {
var cmd = prefix_cmd + '$ no interface vlan ' + networkUserVlanRowObj[key].networkUserVlanId;
}
commandlist[commandlist.length] = cmd;
}
var cmd = ((viewOnly) ? (prefix_cmd + "no vlan " + networkUserVlanRowObj[key].networkUserVlanId + " ") : (prefix_cmd + "$ no vlan " + networkUserVlanRowObj[key].networkUserVlanId + " "));
commandlist[commandlist.length] = cmd;
}
if ((networkUserVlanRowObj[key].vlanIdExist == false) && (networkUserVlanRowObj[key].action == "add")) {
var cmd = ((viewOnly) ? (prefix_cmd + "vlan " + networkUserVlanRowObj[key].networkUserVlanId + " ") : (prefix_cmd + "$ vlan " + networkUserVlanRowObj[key].networkUserVlanId + " "));
commandlist[commandlist.length] = cmd;
}
if ((networkUserVlanRowObj[key].action) != "delete") {
if (oldnetworkUserAAAProf != networkUserVlanRowObj[key].networkUserAAAProf) {
if (oldnetworkUserAAAProf != "" && oldnetworkUserAAAProf != networkUserVlanRowObj[key].networkUserAAAProf && networkUserVlanRowObj[key].networkUserAAAProf != "") {
if (viewOnly) {
var finalCmd = prefix_cmd + 'no vlan ' + networkUserVlanRowObj[key].networkUserVlanId + ' wired aaa-profile';
} else {
var finalCmd = prefix_cmd + '$ no vlan ' + networkUserVlanRowObj[key].networkUserVlanId + ' wired aaa-profile';
}
commandlist[commandlist.length] = finalCmd;
}
if (networkUserVlanRowObj[key].networkUserAAAProf != "") {
if (viewOnly) {
var finalCmd = prefix_cmd + 'vlan ' + networkUserVlanRowObj[key].networkUserVlanId + ' wired aaa-profile \"' + networkUserVlanRowObj[key].networkUserAAAProf + '\" ';
} else {
var finalCmd = prefix_cmd + '$ vlan ' + networkUserVlanRowObj[key].networkUserVlanId + ' wired aaa-profile \"' + networkUserVlanRowObj[key].networkUserAAAProf + '\" ';
}
commandlist[commandlist.length] = finalCmd;
} else {
if (viewOnly) {
var finalCmd = prefix_cmd + 'no vlan ' + networkUserVlanRowObj[key].networkUserVlanId + ' wired aaa-profile';
} else {
var finalCmd = prefix_cmd + '$ no vlan ' + networkUserVlanRowObj[key].networkUserVlanId + ' wired aaa-profile';
}
commandlist[commandlist.length] = finalCmd;
}
}
if (viewOnly) {
var prefix_cmd1 = prefix_cmd + 'interface vlan \"' + networkUserVlanRowObj[key].networkUserVlanId + '\" ';
commandlist[commandlist.length] = prefix_cmd1;
} else {
var prefix_cmd1 = prefix_cmd + '$ interface vlan ' + networkUserVlanRowObj[key].networkUserVlanId + ' ';
commandlist[commandlist.length] = prefix_cmd1;
}
if (isStatic && oldnetworkUserHelperIP != networkUserVlanRowObj[key].networkUserIpHelper) {
var newHelperIpArr = networkUserVlanRowObj[key].networkUserIpHelper.split(',');
var newHelperIpArrLen = newHelperIpArr.length;
var oldHelperIpArr = oldnetworkUserHelperIP.split(',');
var oldHelperIpArrLen = oldHelperIpArr.length;
for (var i = 0; i < newHelperIpArrLen; i++) {
newHelperIpArr[i] = newHelperIpArr[i].trim();
if (newHelperIpArr[i] && oldHelperIpArr.indexOf(newHelperIpArr[i]) == -1) {
commandlist[commandlist.length] = prefix_cmd1 + "ip helper-address \'" + newHelperIpArr[i] + "\'";
}
}
for (var i = 0; i < oldHelperIpArrLen; i++) {
if (oldHelperIpArr[i] && newHelperIpArr.indexOf(oldHelperIpArr[i]) == -1) {
commandlist[commandlist.length] = prefix_cmd1 + "no ip helper-address \'" + oldHelperIpArr[i] + "\'";
}
}
}
if (oldnetworkUserVlanDescription != networkUserVlanRowObj[key].networkUserDescription) {
if (networkUserVlanRowObj[key].networkUserDescription) {
var finalCmd = (viewOnly) ? prefix_cmd1 + "description \'" + networkUserVlanRowObj[key].networkUserDescription + "\'" : prefix_cmd1 + "description \'" + networkUserVlanRowObj[key].networkUserDescription + "\'";
} else {
var finalCmd = (viewOnly) ? prefix_cmd1 + "no description " : prefix_cmd1 + "no description ";
}
var cmd1 = finalCmd;
commandlist[commandlist.length] = cmd1;
}
if (oldnetworkUserNatInside != networkUserVlanRowObj[key].networkUserNatInside) {
if (networkUserVlanRowObj[key].networkUserNatInside == "true")
var finalCmd = (viewOnly) ? prefix_cmd1 + "ip nat inside " : prefix_cmd1 + "ip nat inside ";
else
var finalCmd = (viewOnly) ? prefix_cmd1 + "no ip nat inside " : prefix_cmd1 + " no ip nat inside ";
var cmd1 = finalCmd;
commandlist[commandlist.length] = cmd1;
}
if (oldnetworkUserBcmcOptimization != networkUserVlanRowObj[key].networkUserBcmc) {
if (networkUserVlanRowObj[key].networkUserBcmc == "true")
var finalCmd = (viewOnly) ? prefix_cmd1 + "bcmc-optimization " : prefix_cmd1 + "bcmc-optimization ";
else
var finalCmd = (viewOnly) ? prefix_cmd1 + "no bcmc-optimization " : prefix_cmd1 + " no bcmc-optimization ";
var cmd2 = finalCmd;
commandlist[commandlist.length] = cmd2;
}
if (oldnetworkUseripType != networkUserVlanRowObj[key].networkUserIpType) {
if (oldnetworkUseripType == "dhcp-pool") {
commandlist[commandlist.length] = prefix_cmd1 + "no ip address internal";
} else if (oldnetworkUseripType == "dhcp-client") {
commandlist[commandlist.length] = prefix_cmd1 + "no ip address ";
}
if (networkUserVlanRowObj[key].networkUserIpType == "dhcp-client") {
commandlist[commandlist.length] = prefix_cmd1 + "ip address dhcp-client ";
} else if (networkUserVlanRowObj[key].networkUserIpType == "dhcp-pool") {
commandlist[commandlist.length] = prefix_cmd1 + "ip address internal";
}
}
if (oldnetworkUserOperstate != networkUserVlanRowObj[key].networkUserOperState) {
if (networkUserVlanRowObj[key].networkUserOperState == "up") {
var finalCmd = (viewOnly) ? prefix_cmd1 + "operstate up " : prefix_cmd1 + "operstate up ";
} else {
var finalCmd = (viewOnly) ? prefix_cmd1 + "no operstate up " : prefix_cmd1 + "no operstate up ";
}
var cmd3 = finalCmd;
commandlist[commandlist.length] = cmd3;
}
if (oldnetworkUserIpSnooping != networkUserVlanRowObj[key].networkUserIpSnooping) {
if (networkUserVlanRowObj[key].networkUserIpSnooping == "true")
var finalCmd = (viewOnly) ? prefix_cmd1 + "ip igmp snooping " : prefix_cmd1 + "ip igmp snooping ";
else
var finalCmd = (viewOnly) ? prefix_cmd1 + "no ip igmp snooping " : prefix_cmd1 + " no ip igmp snooping ";
var cmd2 = finalCmd;
commandlist[commandlist.length] = cmd2;
}
}
commandlist[commandlist.length] = "!";
}
}
if (networkUplinkVlanRowObj) {
var uplinkFinalData = remoteNodeTablesData.uplinkVlanData;
for (var s = 0; s < networkUplinkVlanRowObj.length; s++) {
var oldnetworkUplinkVlanId = "";
var oldnetworkUplinkEnable = "";
var oldnetworkUplinkPriority = "";
var oldnetworkUplinkDescription = "";
var oldnetworkUplinkNatOutside = "";
var oldnetworkUplinkOperstate = "";
var oldnetworkUplinkIpType = "";
var oldnetworkUplinkMaxSegment = "";
var oldnetworkUplinkServiceName = "";
var oldnetworkUplinkUserName = "";
var oldnetworkUplinkPassword = "";
var oldnetworkUplinkospfArea = "";
for (var keyUplinkVlan in uplinkFinalData) {
if (uplinkFinalData[keyUplinkVlan].uplinkvlan == networkUplinkVlanRowObj[s].networkUplinkVlanId) {
oldnetworkUplinkVlanId = uplinkFinalData[keyUplinkVlan].uplinkvlan;
oldnetworkUplinkPriority = uplinkFinalData[keyUplinkVlan].priority;
oldnetworkUplinkEnable = uplinkFinalData[keyUplinkVlan].uplinksts;
oldnetworkUplinkDescription = uplinkFinalData[keyUplinkVlan].description;
oldnetworkUplinkNatOutside = (uplinkFinalData[keyUplinkVlan].vlannatoutside) ? "true" : "";
oldnetworkUplinkOperstate = uplinkFinalData[keyUplinkVlan].vlanoperstate;
oldnetworkUplinkIpType = uplinkFinalData[keyUplinkVlan].vlanpppoe;
oldnetworkUplinkMaxSegment = uplinkFinalData[keyUplinkVlan].maxsegment;
oldnetworkUplinkServiceName = uplinkFinalData[keyUplinkVlan].servicename;
oldnetworkUplinkUserName = uplinkFinalData[keyUplinkVlan].username;
oldnetworkUplinkPassword = uplinkFinalData[keyUplinkVlan].password;
oldnetworkUplinkospfArea = uplinkFinalData[keyUplinkVlan].ipospfArea;
}
}
networkUplinkVlanRowObj[s].networkUplinkEnable = ((networkUplinkVlanRowObj[s].networkUplinkEnable) ? "true" : "");
var nocommand = (((networkUplinkVlanRowObj[s].action) == "delete") ? "no " : "");
if ((remoteNodeTablesData.uplinkstsData == "disable") && (s == 0) && (networkUplinkVlanRowObj[s].action == "add")) {
var uplinkenableCmd = "uplink enable ";
if (viewOnly) {
var cmd = prefix_cmd + uplinkenableCmd;
} else {
var cmd = prefix_cmd + "$" + uplinkenableCmd;
}
commandlist[commandlist.length] = cmd;
}
var userVlanExists = RemoteNodeCommonFunc.isUserVlanExistsForUplinkVlaue(networkUplinkVlanRowObj[s].networkUplinkVlanId);
if ((networkUplinkVlanRowObj[s].action) == "delete") {
if (viewOnly) {
var cmd = prefix_cmd + "no uplink wired vlan \"" + networkUplinkVlanRowObj[s].networkUplinkVlanId + "\" ";
} else {
var cmd = prefix_cmd + "$no uplink wired vlan \"" + networkUplinkVlanRowObj[s].networkUplinkVlanId + "\" ";
}
commandlist[commandlist.length] = cmd;
if (((networkUplinkVlanRowObj[s].action) == "delete") && ((oldnetworkUplinkIpType != "") || (oldnetworkUplinkOperstate != ""))) {
if (oldnetworkUplinkIpType != "")
commandlist[commandlist.length] = (viewOnly) ? prefix_cmd + "interface vlan " + networkUplinkVlanRowObj[s].networkUplinkVlanId + " no ip address" : prefix_cmd + "$ interface vlan " + networkUplinkVlanRowObj[s].networkUplinkVlanId + " no ip address";
if (!userVlanExists) {
commandlist[commandlist.length] = (viewOnly) ? prefix_cmd + "no interface vlan " + networkUplinkVlanRowObj[s].networkUplinkVlanId : prefix_cmd + "$ no interface vlan " + networkUplinkVlanRowObj[s].networkUplinkVlanId;
commandlist[commandlist.length] = (viewOnly) ? prefix_cmd + "no vlan " + networkUplinkVlanRowObj[s].networkUplinkVlanId : prefix_cmd + "$ no vlan " + networkUplinkVlanRowObj[s].networkUplinkVlanId;
}
}
commandlist[commandlist.length] = "!";
}
if (networkUplinkVlanRowObj[s].networkUplinkPriority != oldnetworkUplinkPriority) {
if (oldnetworkUplinkPriority != "" && ((networkUplinkVlanRowObj[s].action) != "delete")) {
if (viewOnly) {
var cmd = prefix_cmd + "no uplink wired vlan \"" + networkUplinkVlanRowObj[s].networkUplinkVlanId + "\" ";
} else {
var cmd = prefix_cmd + "$no uplink wired vlan \"" + networkUplinkVlanRowObj[s].networkUplinkVlanId + "\" ";
}
commandlist[commandlist.length] = cmd;
}
if (viewOnly) {
var cmd = prefix_cmd + nocommand + 'uplink wired vlan \"' + networkUplinkVlanRowObj[s].networkUplinkVlanId + '\" priority \"' + networkUplinkVlanRowObj[s].networkUplinkPriority + '\"';
} else {
var cmd = prefix_cmd + "$" + nocommand + 'uplink wired vlan \"' + networkUplinkVlanRowObj[s].networkUplinkVlanId + '\" priority \"' + networkUplinkVlanRowObj[s].networkUplinkPriority + '\"';
}
commandlist[commandlist.length] = cmd;
}
if ((networkUplinkVlanRowObj[s].action) != "delete") {
if (!userVlanExists && networkUplinkVlanRowObj[s].action == "add") {
commandlist[commandlist.length] = (viewOnly) ? prefix_cmd + "vlan \"" + networkUplinkVlanRowObj[s].networkUplinkVlanId + "\" " : prefix_cmd + "$" + "vlan \"" + networkUplinkVlanRowObj[s].networkUplinkVlanId + "\" ";
var cmd = (viewOnly) ? prefix_cmd + "interface vlan \"" + networkUplinkVlanRowObj[s].networkUplinkVlanId + "\" " : prefix_cmd + "$" + "interface vlan \"" + networkUplinkVlanRowObj[s].networkUplinkVlanId + "\" ";
commandlist[commandlist.length] = cmd;
}
var prefix_cmd1 = (viewOnly) ? prefix_cmd + "interface vlan \"" + networkUplinkVlanRowObj[s].networkUplinkVlanId + "\" " : prefix_cmd + "$" + "interface vlan \"" + networkUplinkVlanRowObj[s].networkUplinkVlanId + "\" ";
if (networkUplinkVlanRowObj[s].networkUplinkDescription != oldnetworkUplinkDescription) {
if (networkUplinkVlanRowObj[s].networkUplinkDescription) {
var finalCmd = (viewOnly) ? prefix_cmd1 + "description \'" + networkUplinkVlanRowObj[s].networkUplinkDescription + "\'" : prefix_cmd1 + "description \'" + networkUplinkVlanRowObj[s].networkUplinkDescription + "\'";
} else {
var finalCmd = (viewOnly) ? prefix_cmd1 + "no description " : prefix_cmd1 + "no description ";
}
var cmd3 = finalCmd;
commandlist[commandlist.length] = cmd3;
}
if (!(networkUplinkVlanRowObj[s].networkUplinkVlanId == "4094") && networkUplinkVlanRowObj[s].ospfAreaIp != oldnetworkUplinkospfArea) {
if (networkUplinkVlanRowObj[s].ospfAreaIp) {
var finalCmd = (viewOnly) ? prefix_cmd1 + "ip ospf area \'" + networkUplinkVlanRowObj[s].ospfAreaIp + "\'" : prefix_cmd1 + "ip ospf area \'" + networkUplinkVlanRowObj[s].ospfAreaIp + "\'";
} else {
var finalCmd = (viewOnly) ? prefix_cmd1 + "no ip ospf area " : prefix_cmd1 + "no ip ospf area ";
}
var cmd3 = finalCmd;
commandlist[commandlist.length] = cmd3;
}
if (networkUplinkVlanRowObj[s].networkUplinkNatOutside != oldnetworkUplinkNatOutside) {
if (networkUplinkVlanRowObj[s].networkUplinkNatOutside == "true")
var finalCmd = (viewOnly) ? prefix_cmd1 + "ip nat outside " : prefix_cmd1 + "ip nat outside ";
else
var finalCmd = (viewOnly) ? prefix_cmd1 + "no ip nat outside " : prefix_cmd1 + " no ip nat outside ";
var cmd1 = finalCmd;
commandlist[commandlist.length] = cmd1;
}
if (networkUplinkVlanRowObj[s].networkUplinkOperstate != oldnetworkUplinkOperstate) {
if (networkUplinkVlanRowObj[s].networkUplinkOperstate == "up") {
var finalCmd = (viewOnly) ? prefix_cmd1 + "operstate up " : prefix_cmd1 + "operstate up ";
} else {
var finalCmd = (viewOnly) ? prefix_cmd1 + "no operstate up " : prefix_cmd1 + "no operstate up ";
}
var cmd3 = finalCmd;
commandlist[commandlist.length] = cmd3;
}
if (networkUplinkVlanRowObj[s].networkUplinkIpType != oldnetworkUplinkIpType && networkUplinkVlanRowObj[s].networkUplinkIpType !== "dhcp-pool") {
if (networkUplinkVlanRowObj[s].networkUplinkIpType == "dhcp-client") {
if (oldnetworkUplinkMaxSegment != "") {
var finalCmd = prefix_cmd1 + "no ip pppoe-max-segment-size";
commandlist[commandlist.length] = finalCmd;
}
if (oldnetworkUplinkServiceName != "") {
var finalCmd = prefix_cmd1 + "no ip pppoe-service-name";
commandlist[commandlist.length] = finalCmd;
}
if (oldnetworkUplinkUserName != "") {
var finalCmd = prefix_cmd1 + "no ip pppoe-username";
commandlist[commandlist.length] = finalCmd;
}
if (oldnetworkUplinkPassword != "") {
var finalCmd = prefix_cmd1 + "no ip pppoe-password";
commandlist[commandlist.length] = finalCmd;
}
var finalCmd = (viewOnly) ? prefix_cmd1 + "ip address dhcp-client " : prefix_cmd1 + "ip address dhcp-client ";
} else if (networkUplinkVlanRowObj[s].networkUplinkIpType == "pppoe") {
var finalCmd = (viewOnly) ? prefix_cmd1 + "ip address pppoe " : prefix_cmd1 + "ip address pppoe ";
} else if (networkUplinkVlanRowObj[s].networkUplinkIpType == "") {
finalCmd = (viewOnly) ? prefix_cmd1 + "no ip address " : prefix_cmd1 + "no ip address ";
}
var cmd3 = finalCmd;
commandlist[commandlist.length] = cmd3;
}
if (networkUplinkVlanRowObj[s].networkUplinkIpType == "pppoe") {
if (networkUplinkVlanRowObj[s].networkUplinkMaxSegment != oldnetworkUplinkMaxSegment) {
var finalCmd = networkUplinkVlanRowObj[s].networkUplinkMaxSegment == "" ? prefix_cmd1 + "no ip pppoe-max-segment-size" : prefix_cmd1 + "ip pppoe-max-segment-size \'" + networkUplinkVlanRowObj[s].networkUplinkMaxSegment + "\'";
commandlist[commandlist.length] = finalCmd;
}
if (networkUplinkVlanRowObj[s].networkUplinkServiceName != oldnetworkUplinkServiceName) {
var finalCmd = networkUplinkVlanRowObj[s].networkUplinkServiceName == "" ? prefix_cmd1 + "no ip pppoe-service-name" : prefix_cmd1 + "ip pppoe-service-name \'" + networkUplinkVlanRowObj[s].networkUplinkServiceName + "\'";
commandlist[commandlist.length] = finalCmd;
}
if (networkUplinkVlanRowObj[s].networkUplinkUserName != oldnetworkUplinkUserName) {
var finalCmd = networkUplinkVlanRowObj[s].networkUplinkUserName == "" ? prefix_cmd1 + "no ip pppoe-username" : prefix_cmd1 + "ip pppoe-username \'" + networkUplinkVlanRowObj[s].networkUplinkUserName + "\'";
commandlist[commandlist.length] = finalCmd;
}
if (networkUplinkVlanRowObj[s].networkUplinkPassword != oldnetworkUplinkPassword) {
if (networkUplinkVlanRowObj[s].networkUplinkPassword == "") {
var finalCmd = prefix_cmd1 + "no ip pppoe-password";
} else {
var finalCmd = (viewOnly) ? prefix_cmd1 + "ip pppoe-password ******" : prefix_cmd1 + "ip pppoe-password \'" + networkUplinkVlanRowObj[s].networkUplinkPassword + "\'";
}
commandlist[commandlist.length] = finalCmd;
}
}
}
}
}
if (networkPortRowObj) {
var portInfo = remoteNodeTablesData.portDataFinalObj;
var cmd = "";
for (key in networkPortRowObj) {
var oldnetworkPortId = "";
var oldnetworkPortShutdown = "false";
var oldnetworkPortDescription = "";
var oldnetworkPortTrusted = "";
var oldnetworkPortSpeed = "";
var oldnetworkPortDuplex = "";
var oldnetworkPortNativeVlan = "";
var oldnetworkPortMode = "";
var oldnetworkPortTrunkVlan = "";
var oldnetworkPortFast = "";
var oldnetworkPortBpdu = "";
var oldnetworkPortAccessVlan = "";
var oldnetworkPortAclIn = "";
var oldnetworkPortAclOut = "";
var oldbnetworkPortAclSession = "";
var oldbnetworkPortJumboMtu = "jumboMtu disable";
var oldnetworkPortTrustVlan = "";
for (var key1 in portInfo) {
if (portInfo[key1].port == networkPortRowObj[key].networkPortId) {
oldnetworkPortId = portInfo[key1].port;
oldnetworkPortShutdown = portInfo[key1].shutdown;
oldnetworkPortDescription = portInfo[key1].desc;
oldnetworkPortTrusted = portInfo[key1].trusted;
oldnetworkPortSpeed = portInfo[key1].speed;
oldnetworkPortDuplex = portInfo[key1].duplex;
oldnetworkPortNativeVlan = portInfo[key1].nativevlan;
oldnetworkPortTrunkVlan = portInfo[key1].trunkvlan;
oldnetworkPortFast = portInfo[key1].portfast;
oldnetworkPortBpdu = portInfo[key1].bpduguard;
oldnetworkPortMode = portInfo[key1].portmode;
oldnetworkPortAccessVlan = portInfo[key1].accessvlan;
oldnetworkPortAclIn = portInfo[key1].aclin;
oldnetworkPortAclOut = portInfo[key1].aclout;
oldbnetworkPortJumboMtu = portInfo[key1].jumboMtu;
oldnetworkPortTrustVlan = portInfo[key1].trustedVlan;
if (portInfo[key1].aclsession != "" && portInfo[key1].aclsessionvlan != "") {
oldbnetworkPortAclSession = portInfo[key1].aclsession + " session vlan " + portInfo[key1].aclsessionvlan;
} else if (portInfo[key1].aclsession != "" && portInfo[key1].aclsessionvlan == "") {
oldbnetworkPortAclSession = portInfo[key1].aclsession + " session";
} else if (portInfo[key1].aclsession == "" && portInfo[key1].aclsessionvlan == "") {
oldbnetworkPortAclSession = "";
}
break;
}
}
if (networkPortRowObj[key].networkPortId) {
var interfaceType = ((networkPortRowObj[key].networkPortId == "Cellular interface") ? "cellular " : "gigabitethernet \"" + networkPortRowObj[key].networkPortId.split("-")[1] + "\" ");
if (viewOnly) {
var prefix1_cmd = "interface " + interfaceType + "";
} else {
var prefix1_cmd = prefix_cmd + "$ interface " + interfaceType + "";
}
commandlist[commandlist.length] = prefix1_cmd;
}
networkPortRowObj[key].networkPortShutdown = (networkPortRowObj[key].networkPortShutdown != "") ? "false" : "true";
if (networkPortRowObj[key].networkPortShutdown != oldnetworkPortShutdown) {
if (networkPortRowObj[key].networkPortShutdown == "false") {
commandlist[commandlist.length] = prefix1_cmd + 'no shutdown';
} else
commandlist[commandlist.length] = prefix1_cmd + 'shutdown';
}
if (networkPortRowObj[key].networkPortDescription != oldnetworkPortDescription) {
if (networkPortRowObj[key].networkPortDescription != "")
commandlist[commandlist.length] = prefix1_cmd + 'description \"' + networkPortRowObj[key].networkPortDescription + '\"';
else
commandlist[commandlist.length] = prefix1_cmd + 'no description ';
}
networkPortRowObj[key].networkPortTrusted = (networkPortRowObj[key].networkPortTrusted != "") ? "true" : "";
if (networkPortRowObj[key].networkPortTrusted != oldnetworkPortTrusted) {
if (networkPortRowObj[key].networkPortTrusted == "true") {
commandlist[commandlist.length] = (prefix1_cmd + 'trusted ');
} else
commandlist[commandlist.length] = (prefix1_cmd + 'no trusted ');
}
if (networkPortRowObj[key].networkPortSpeed != oldnetworkPortSpeed) {
if (networkPortRowObj[key].networkPortSpeed != "") {
commandlist[commandlist.length] = (prefix1_cmd + 'speed \"' + networkPortRowObj[key].networkPortSpeed + '\"');
} else
commandlist[commandlist.length] = (prefix1_cmd + 'no speed \"' + networkPortRowObj[key].networkPortSpeed + '\"');
}
if (networkPortRowObj[key].networkPortDuplex != oldnetworkPortDuplex) {
if (networkPortRowObj[key].networkPortDuplex != "") {
commandlist[commandlist.length] = (prefix1_cmd + 'duplex \"' + networkPortRowObj[key].networkPortDuplex + '\"');
} else
commandlist[commandlist.length] = (prefix1_cmd + 'no duplex \"' + networkPortRowObj[key].networkPortDuplex + '\"');
}
if ((networkPortRowObj[key].networkPortMode == 'access') && ((oldnetworkPortMode == 'trunk') || (oldnetworkPortMode == ""))) {
if (networkPortRowObj[key].networkPortMode != "" && networkPortRowObj[key].networkPortMode == 'access') {
commandlist[commandlist.length] = prefix1_cmd + 'switchport mode access ';
}
}
if ((networkPortRowObj[key].networkPortMode == 'trunk') && ((oldnetworkPortMode == 'access') || (oldnetworkPortMode == ""))) {
if (networkPortRowObj[key].networkPortMode != "" && networkPortRowObj[key].networkPortMode == 'trunk') {
commandlist[commandlist.length] = prefix1_cmd + 'switchport mode trunk ';
}
}
if (networkPortRowObj[key].networkPortNativeVlan != oldnetworkPortNativeVlan) {
if (networkPortRowObj[key].networkPortNativeVlan != "") {
commandlist[commandlist.length] = prefix1_cmd + 'switchport trunk native vlan ' + networkPortRowObj[key].networkPortNativeVlan;
} else {
if (oldnetworkPortNativeVlan != '' && networkPortRowObj[key].networkPortNativeVlan == "" && oldnetworkPortMode == 'trunk') {
commandlist[commandlist.length] = prefix1_cmd + 'no switchport trunk native vlan ';
}
}
}
if (networkPortRowObj[key].networkPortTrunkVlan != oldnetworkPortTrunkVlan) {
if (networkPortRowObj[key].networkPortTrunkVlan != "") {
commandlist[commandlist.length] = prefix1_cmd + 'switchport trunk allowed vlan \"' + networkPortRowObj[key].networkPortTrunkVlan + '\"';
} else {
if (oldnetworkPortTrunkVlan != '' && networkPortRowObj[key].networkPortTrunkVlan == "" && oldnetworkPortMode == 'trunk') {
commandlist[commandlist.length] = prefix1_cmd + 'no switchport trunk allowed vlan ';
}
}
}
if (networkPortRowObj[key].networkPortAccessVlan != oldnetworkPortAccessVlan) {
if (networkPortRowObj[key].networkPortAccessVlan != "") {
commandlist[commandlist.length] = prefix1_cmd + 'switchport access vlan \"' + networkPortRowObj[key].networkPortAccessVlan + '\"';
} else {
if (oldnetworkPortAccessVlan != '' && networkPortRowObj[key].networkPortAccessVlan == "" && oldnetworkPortMode == 'access') {
commandlist[commandlist.length] = prefix1_cmd + 'no switchport access vlan ';
}
}
}
if (networkPortRowObj[key].networkPortTrustVlan != oldnetworkPortTrustVlan) {
if(networkPortRowObj[key].networkPortTrustVlan!== ""){
commandlist[commandlist.length] = prefix1_cmd + 'trusted vlan '+ networkPortRowObj[key].networkPortTrustVlan;
} else {
commandlist[commandlist.length] = prefix1_cmd + 'no trusted vlan '+ oldnetworkPortTrustVlan;
}
}
networkPortRowObj[key].networkPortFastEnable = (networkPortRowObj[key].networkPortFastEnable != "") ? "true" : "";
if (networkPortRowObj[key].networkPortFastEnable != oldnetworkPortFast) {
if (networkPortRowObj[key].networkPortFastEnable == "true") {
commandlist[commandlist.length] = prefix1_cmd + 'spanning-tree portfast ';
} else
commandlist[commandlist.length] = prefix1_cmd + 'no spanning-tree portfast ';
}
networkPortRowObj[key].networkPortBpdu = (networkPortRowObj[key].networkPortBpdu != "") ? "true" : "";
if (networkPortRowObj[key].networkPortBpdu != oldnetworkPortBpdu) {
if (networkPortRowObj[key].networkPortBpdu == "true") {
commandlist[commandlist.length] = prefix1_cmd + 'spanning-tree bpduguard ';
} else
commandlist[commandlist.length] = prefix1_cmd + 'no spanning-tree bpduguard ';
}
if (networkPortRowObj[key].networkPortAclIn != oldnetworkPortAclIn) {
if (networkPortRowObj[key].networkPortAclIn != "") {
commandlist[commandlist.length] = prefix1_cmd + 'ip access-group \"' + networkPortRowObj[key].networkPortAclIn + '\" in';
} else {
if (oldnetworkPortAclIn != '' && networkPortRowObj[key].networkPortAclIn == "") {
commandlist[commandlist.length] = prefix1_cmd + 'no ip access-group \"' + oldnetworkPortAclIn + '\" in';
}
}
}
if (networkPortRowObj[key].networkPortAclOut != oldnetworkPortAclOut) {
if (networkPortRowObj[key].networkPortAclOut != "") {
commandlist[commandlist.length] = prefix1_cmd + 'ip access-group \"' + networkPortRowObj[key].networkPortAclOut + '\" out';
} else {
if (oldnetworkPortAclOut != '' && networkPortRowObj[key].networkPortAclOut == "") {
commandlist[commandlist.length] = prefix1_cmd + 'no ip access-group \"' + oldnetworkPortAclOut + '\" out';
}
}
}
if (networkPortRowObj[key].networkPortAclSession != oldbnetworkPortAclSession) {
if (networkPortRowObj[key].networkPortAclSession != "") {
commandlist[commandlist.length] = prefix1_cmd + 'ip access-group ' + networkPortRowObj[key].networkPortAclSession;
} else {
if (oldbnetworkPortAclSession != '' && networkPortRowObj[key].networkPortAclSession == "") {
commandlist[commandlist.length] = prefix1_cmd + 'no ip access-group ' + oldbnetworkPortAclSession;
}
}
}
if (networkPortRowObj[key].networkPortJumboMtu != oldbnetworkPortJumboMtu) {
if (networkPortRowObj[key].networkPortJumboMtu == "jumboMtu enable") {
commandlist[commandlist.length] = prefix1_cmd + 'jumbo';
} else {
commandlist[commandlist.length] = prefix1_cmd + 'no jumbo';
}
}
commandlist[commandlist.length] = "!";
}
}
if (networkPortChRowObj) {
var portChInfo = remoteNodeTablesData.portChannelObj;
var cmd = "";
for (var key in networkPortChRowObj) {
var oldnetworkPortChId = "";
var oldnetworkPortChMember = "";
var oldnetworkPortChNoShutdown = true;
var oldnetworkPortChDescription = "";
var oldnetworkPortChTrusted = false;
var oldnetworkPortChMode = "access";
var oldnetworkPortChNativeVlan = "";
var oldnetworkPortChTrunkVlan = "";
var oldnetworkPortChAccessVlan = "";
var oldnetworkPortChFast = false;
var oldnetworkPortChBpdu = false;
var oldnetworkPortChAclSession = "";
var oldnetworkPortChJumboMtu = "jumboMtu disable";
var oldnetworkPortChTrustVlan = "";
for (var key1 in portChInfo) {
if (portChInfo[key1].channelId == networkPortChRowObj[key].networkPortChId) {
oldnetworkPortChId = portChInfo[key1].channelId;
oldnetworkPortChNoShutdown = portChInfo[key1].channelStatus;
oldnetworkPortChMember = remote_node_config.getPortMember(portChInfo[key1].channelMemberAdd, portChInfo[key1].channelMemberDel).toString();
oldnetworkPortChDescription = portChInfo[key1].channelDescription;
oldnetworkPortChTrusted = portChInfo[key1].channelTrusted;
oldnetworkPortChMode = portChInfo[key1].channelMode;
oldnetworkPortChNativeVlan = portChInfo[key1].channelTrunkNative;
oldnetworkPortChTrunkVlan = portChInfo[key1].channelTrunkVlan;
oldnetworkPortChAccessVlan = portChInfo[key1].channelAccessVlan;
oldnetworkPortChFast = portChInfo[key1].channelSpntreePortfast;
oldnetworkPortChBpdu = portChInfo[key1].channelSpntreeBpdu;
oldnetworkPortChJumboMtu = portChInfo[key1].channelJumboMtu;
oldnetworkPortChTrustVlan = portChInfo[key1].channelTrustedVlan;
if (portChInfo[key1].channelACLSession != "" && portChInfo[key1].channelACLSessionVlan != "") {
oldnetworkPortChAclSession = portChInfo[key1].channelACLSession + " session vlan " + portChInfo[key1].channelACLSessionVlan;
} else if (portChInfo[key1].channelACLSession != "" && portChInfo[key1].channelACLSessionVlan == "") {
oldnetworkPortChAclSession = portChInfo[key1].channelACLSession + " session";
} else if (portChInfo[key1].channelACLSession == "" && portChInfo[key1].channelACLSessionVlan == "") {
oldnetworkPortChAclSession = "";
}
break;
}
}
if (networkPortChRowObj[key].networkPortChId) {
var interfaceType = networkPortChRowObj[key].networkPortChId.split("-")[1];
if (viewOnly) {
var prefix1_cmd = "interface port-channel " + interfaceType + " ";
} else {
var prefix1_cmd = prefix_cmd + "$ interface port-channel " + interfaceType + " ";
}
commandlist[commandlist.length] = prefix1_cmd;
}
if (networkPortChRowObj[key].networkPortChMember !== oldnetworkPortChMember) {
var newportArr = networkPortChRowObj[key].networkPortChMember.split(",");
var oldportArr = oldnetworkPortChMember.split(",");
for (var a = 0; a < newportArr.length; a++) {
if (newportArr[a] && oldportArr.indexOf(newportArr[a]) == -1) {
commandlist[commandlist.length] = prefix1_cmd + "add gigabitethernet " + newportArr[a];
}
}
for (var ospKey = 0; ospKey < oldportArr.length; ospKey++) {
var found = false;
for (var b = 0; b < newportArr.length; b++) {
if (newportArr[b] == oldportArr[ospKey]) {
found = true;
break;
}
}
if (!found && oldportArr[ospKey]) {
commandlist[commandlist.length] = prefix1_cmd + "del gigabitethernet " + oldportArr[ospKey];
}
}
}
networkPortChRowObj[key].networkPortChStatus = (networkPortChRowObj[key].networkPortChStatus != "") ? true : false;
if (networkPortChRowObj[key].networkPortChStatus != oldnetworkPortChNoShutdown) {
if (networkPortChRowObj[key].networkPortChStatus) {
commandlist[commandlist.length] = prefix1_cmd + 'no shutdown';
} else {
commandlist[commandlist.length] = prefix1_cmd + 'shutdown';
}
}
if (networkPortChRowObj[key].networkPortChDesc != oldnetworkPortChDescription) {
if (networkPortChRowObj[key].networkPortChDesc != "")
commandlist[commandlist.length] = prefix1_cmd + 'description \"' + networkPortChRowObj[key].networkPortChDesc + '\"';
else
commandlist[commandlist.length] = prefix1_cmd + 'no description ';
}
networkPortChRowObj[key].networkPortChTrusted = (networkPortChRowObj[key].networkPortChTrusted != "") ? true : false;
if (networkPortChRowObj[key].networkPortChTrusted != oldnetworkPortChTrusted) {
if (networkPortChRowObj[key].networkPortChTrusted) {
commandlist[commandlist.length] = (prefix1_cmd + 'trusted ');
} else
commandlist[commandlist.length] = (prefix1_cmd + 'no trusted ');
}
if ((networkPortChRowObj[key].networkPortChMode == 'access') && ((oldnetworkPortChMode == 'trunk') || (oldnetworkPortChMode == ""))) {
if (networkPortChRowObj[key].networkPortChMode != "" && networkPortChRowObj[key].networkPortChMode == 'access') {
commandlist[commandlist.length] = prefix1_cmd + 'switchport mode access ';
}
}
if ((networkPortChRowObj[key].networkPortChMode == 'trunk') && ((oldnetworkPortChMode == 'access') || (oldnetworkPortChMode == ""))) {
if (networkPortChRowObj[key].networkPortChMode != "" && networkPortChRowObj[key].networkPortChMode == 'trunk') {
commandlist[commandlist.length] = prefix1_cmd + 'switchport mode trunk ';
}
}
if (networkPortChRowObj[key].networkPortChNativeVlan != oldnetworkPortChNativeVlan) {
if (networkPortChRowObj[key].networkPortChNativeVlan != "") {
commandlist[commandlist.length] = prefix1_cmd + 'switchport trunk native vlan ' + networkPortChRowObj[key].networkPortChNativeVlan;
} else {
if (oldnetworkPortChNativeVlan != '' && networkPortChRowObj[key].networkPortChNativeVlan == "" && oldnetworkPortChMode == 'trunk') {
commandlist[commandlist.length] = prefix1_cmd + 'no switchport trunk native vlan ';
}
}
}
if (networkPortChRowObj[key].networkPortChTrunkVlan != oldnetworkPortChTrunkVlan) {
if (networkPortChRowObj[key].networkPortChTrunkVlan != "") {
commandlist[commandlist.length] = prefix1_cmd + 'switchport trunk allowed vlan \"' + networkPortChRowObj[key].networkPortChTrunkVlan + '\"';
} else {
if (oldnetworkPortChTrunkVlan != '' && networkPortChRowObj[key].networkPortChTrunkVlan == "" && oldnetworkPortChMode == 'trunk') {
commandlist[commandlist.length] = prefix1_cmd + 'no switchport trunk allowed vlan ';
}
}
}
if (networkPortChRowObj[key].networkPortChAccessVlan != oldnetworkPortChAccessVlan) {
if (networkPortChRowObj[key].networkPortChAccessVlan != "") {
commandlist[commandlist.length] = prefix1_cmd + 'switchport access vlan \"' + networkPortChRowObj[key].networkPortChAccessVlan + '\"';
} else {
if (oldnetworkPortChAccessVlan != '' && networkPortChRowObj[key].networkPortChAccessVlan == "" && oldnetworkPortChMode == 'access') {
commandlist[commandlist.length] = prefix1_cmd + 'no switchport access vlan ';
}
}
}
if (networkPortChRowObj[key].networkPortChTrustVlan != oldnetworkPortChTrustVlan) {
if(networkPortChRowObj[key].networkPortChTrustVlan!== ""){
commandlist[commandlist.length] = prefix1_cmd + 'trusted vlan '+ networkPortChRowObj[key].networkPortChTrustVlan;
} else {
commandlist[commandlist.length] = prefix1_cmd + 'no trusted vlan '+ oldnetworkPortChTrustVlan;
}
}
networkPortChRowObj[key].networkPortChFast = (networkPortChRowObj[key].networkPortChFast != "") ? true : false;
if (networkPortChRowObj[key].networkPortChFast != oldnetworkPortChFast) {
if (networkPortChRowObj[key].networkPortChFast) {
commandlist[commandlist.length] = prefix1_cmd + 'spanning-tree portfast ';
} else
commandlist[commandlist.length] = prefix1_cmd + 'no spanning-tree portfast ';
}
networkPortChRowObj[key].networkChPortBpdu = (networkPortChRowObj[key].networkChPortBpdu != "") ? true : false;
if (networkPortChRowObj[key].networkChPortBpdu != oldnetworkPortChBpdu) {
if (networkPortChRowObj[key].networkChPortBpdu) {
commandlist[commandlist.length] = prefix1_cmd + 'spanning-tree bpduguard ';
} else
commandlist[commandlist.length] = prefix1_cmd + 'no spanning-tree bpduguard ';
}
if (networkPortChRowObj[key].networkPortChAclSession != oldnetworkPortChAclSession) {
if (networkPortChRowObj[key].networkPortChAclSession != "") {
commandlist[commandlist.length] = prefix1_cmd + 'ip access-group ' + networkPortChRowObj[key].networkPortChAclSession;
} else {
if (oldnetworkPortChAclSession != '' && networkPortChRowObj[key].networkPortChAclSession == "") {
commandlist[commandlist.length] = prefix1_cmd + 'no ip access-group ' + oldnetworkPortChAclSession;
}
}
}
if (networkPortChRowObj[key].networkPortChJumboMtu != oldnetworkPortChJumboMtu) {
if (networkPortChRowObj[key].networkPortChJumboMtu == "jumboMtu enable") {
commandlist[commandlist.length] = prefix1_cmd + 'jumbo';
} else {
commandlist[commandlist.length] = prefix1_cmd + 'no jumbo';
}
}
commandlist[commandlist.length] = "!";
}
}
if (networkTunnelRowObj) {
var tunnelInfo = remoteNodeTablesData.tunnelFinalObj;
for (key in networkTunnelRowObj) {
var oldnetworkTunnelId = "";
var oldnetworkTunnelSrc = "";
var oldnetworkTunnelDest = "";
var oldnetworkTunnelMode = "";
var oldnetworkTunnelKeepAlive = "";
var oldnetworkTunnelRangeValue = "";
var oldnetworkTunnelOspfValue = "";
var oldnetworkTunnelMTUValue = "";
var oldnetworkTunnelIPValue = "";
var oldnetworkTunnelNetmaskValue = "";
var oldnetworkTunnelVlanValue = "";
var oldnetworkTunnelTrustedValue = "";
var oldnetworkTunnelRouteAclName = "";
var oldnetworkTunnelIpaddressinternal = "";
var oldnetworkTunnelospfArea = ""
for (var keyTunnel in tunnelInfo) {
if (tunnelInfo[keyTunnel].tunnel_id == networkTunnelRowObj[key].networkTunnelId) {
var t = tunnelInfo[keyTunnel];
oldnetworkTunnelId = t.tunnel_id;
oldnetworkTunnelSrc = t.tunnel_source;
oldnetworkTunnelDest = t.tunnel_dest;
oldnetworkTunnelMode = t.tunnel_mode;
oldnetworkTunnelKeepAlive = t.tunnel_keepAlive;
oldnetworkTunnelRangeValue = t.tunnel_pool;
oldnetworkTunnelOspfValue = t.ospf_area;
oldnetworkTunnelMTUValue = t.tunnel_mtu;
oldnetworkTunnelIPValue = t.tunnel_ip;
oldnetworkTunnelNetmaskValue = t.tunnel_netmask;
oldnetworkTunnelVlanValue = t.tunnel_vlan;
oldnetworkTunnelTrustedValue = t.tunnel_trusted;
oldnetworkTunnelRouteAclName = t.aclsession;
oldnetworkTunnelIpaddressinternal = t.ipaddressinternal;
oldnetworkTunnelospfArea = t.ospf_area;
break;
}
}
if (networkTunnelRowObj[key].action == "delete") {
commandlist[commandlist.length] = ((viewOnly) ? "no interface tunnel \"" + networkTunnelRowObj[key].networkTunnelId + "\"" : prefix_cmd + "$no interface tunnel \"" + networkTunnelRowObj[key].networkTunnelId + "\"");
var vm = document.getElementById('rnpTunnelTable');
var rowlength = vm.getElementsByTagName("tr").length;
} else if (networkTunnelRowObj[key].action == "add") {
if (viewOnly) {
commandlist[commandlist.length] = "interface tunnel \"" + networkTunnelRowObj[key].networkTunnelId + "\" ";
} else {
commandlist[commandlist.length] = prefix_cmd + "$ interface tunnel \"" + networkTunnelRowObj[key].networkTunnelId + "\" ";
}
}
if (viewOnly) {
var prefix1_cmd = "interface tunnel \"" + networkTunnelRowObj[key].networkTunnelId + "\" ";
} else {
var prefix1_cmd = prefix_cmd + "$ interface tunnel \"" + networkTunnelRowObj[key].networkTunnelId + "\" ";
}
if ((networkTunnelRowObj[key].networkTunnelMode != oldnetworkTunnelMode) && (networkTunnelRowObj[key].action != "delete")) {
if (networkTunnelRowObj[key].networkTunnelMode != "" && networkTunnelRowObj[key].networkTunnelMode)
commandlist[commandlist.length] = prefix1_cmd + 'tunnel mode gre \"' + networkTunnelRowObj[key].networkTunnelMode + '\"';
else if (oldnetworkTunnelMode)
commandlist[commandlist.length] = prefix1_cmd + 'no tunnel mode ';
if ((networkTunnelRowObj[key].networkTunnelMode == "ip")) {
if ((networkTunnelRowObj[key].action == "add") || oldnetworkTunnelIpaddressinternal != "true") {
commandlist[commandlist.length] = (viewOnly) ? "interface tunnel \"" + networkTunnelRowObj[key].networkTunnelId + "\" ip address internal" : prefix_cmd + "$ interface tunnel \"" + networkTunnelRowObj[key].networkTunnelId + "\" ip address internal";
}
} else if (oldnetworkTunnelIpaddressinternal == "true") {
commandlist[commandlist.length] = (viewOnly) ? "interface tunnel \"" + networkTunnelRowObj[key].networkTunnelId + "\" no ip address internal" : prefix_cmd + "$ interface tunnel \"" + networkTunnelRowObj[key].networkTunnelId + "\" no ip address internal";
}
}
if (networkTunnelRowObj[key].ospfAreaIp != oldnetworkTunnelospfArea) {
if (networkTunnelRowObj[key].ospfAreaIp && networkTunnelRowObj[key].ospfAreaIp != "")
commandlist[commandlist.length] = prefix1_cmd + 'ip ospf area ' + networkTunnelRowObj[key].ospfAreaIp;
else if (oldnetworkTunnelospfArea)
commandlist[commandlist.length] = prefix1_cmd + 'no ip ospf area';
}
if (networkTunnelRowObj[key].networkTunnelIPValue) {
if (networkTunnelRowObj[key].networkTunnelMode == "ip" && networkTunnelRowObj[key].networkTunnelIPValue && networkTunnelRowObj[key].networkTunnelIPValue != oldnetworkTunnelIPValue || networkTunnelRowObj[key].networkTunnelNetmaskValue != oldnetworkTunnelNetmaskValue) {
if (networkTunnelRowObj[key].networkTunnelIPValue != "" && networkTunnelRowObj[key].networkTunnelNetmaskValue != "")
commandlist[commandlist.length] = prefix1_cmd + 'ip address ' + networkTunnelRowObj[key].networkTunnelIPValue + " " + networkTunnelRowObj[key].networkTunnelNetmaskValue;
else if (oldnetworkTunnelIPValue)
commandlist[commandlist.length] = prefix1_cmd + 'no ip address ';
}
}
if (networkTunnelRowObj[key].networkTunnelVlanValue != oldnetworkTunnelVlanValue) {
if (networkTunnelRowObj[key].networkTunnelVlanValue && networkTunnelRowObj[key].networkTunnelVlanValue != "")
commandlist[commandlist.length] = prefix1_cmd + 'tunnel ' + networkTunnelRowObj[key].networkTunnelVlanValue;
else if (oldnetworkTunnelVlanValue)
commandlist[commandlist.length] = prefix1_cmd + 'no tunnel ' + oldnetworkTunnelVlanValue;
}
if (networkTunnelRowObj[key].networkTunnelSrc != oldnetworkTunnelSrc) {
if (networkTunnelRowObj[key].networkTunnelSrc != "") {
if (WebUtil.validateIPv4(networkTunnelRowObj[key].networkTunnelSrc) == "" || networkTunnelRowObj[key].networkTunnelSrc == "controller-ip") {
commandlist[commandlist.length] = prefix1_cmd + 'tunnel source \"' + networkTunnelRowObj[key].networkTunnelSrc + '\"';
} else {
commandlist[commandlist.length] = prefix1_cmd + 'tunnel source vlan \"' + networkTunnelRowObj[key].networkTunnelSrc + '\"';
}
} else
commandlist[commandlist.length] = prefix1_cmd + 'no tunnel source ';
}
if (networkTunnelRowObj[key].networkTunnelDest != oldnetworkTunnelDest) {
if (networkTunnelRowObj[key].networkTunnelDest != "")
commandlist[commandlist.length] = prefix1_cmd + 'tunnel destination \"' + networkTunnelRowObj[key].networkTunnelDest + '\"';
else
commandlist[commandlist.length] = prefix1_cmd + 'no tunnel destination ';
}
networkTunnelRowObj[key].networkTunnelKeepAlive = (networkTunnelRowObj[key].networkTunnelKeepAlive == "tunnel HeartBeat") ? (networkTunnelRowObj[key].networkTunnelHeartbeatInterval + "-" + networkTunnelRowObj[key].networkTunnelHeartbeatRetries) : ((networkTunnelRowObj[key].networkTunnelKeepAlive == "cisco") ? networkTunnelRowObj[key].networkTunnelKeepAlive : "");
if ((networkTunnelRowObj[key].networkTunnelKeepAlive != oldnetworkTunnelKeepAlive)) {
if (networkTunnelRowObj[key].networkTunnelKeepAlive != "") {
if (networkTunnelRowObj[key].networkTunnelKeepAlive == "cisco")
commandlist[commandlist.length] = prefix1_cmd + 'tunnel keepalive \"' + networkTunnelRowObj[key].networkTunnelKeepAlive + '\"';
else
commandlist[commandlist.length] = prefix1_cmd + 'tunnel keepalive \"' + networkTunnelRowObj[key].networkTunnelHeartbeatInterval + '\" \"' + networkTunnelRowObj[key].networkTunnelHeartbeatRetries + '\"';
} else {
if (networkTunnelRowObj[key].networkTunnelKeepAlive == "cisco")
commandlist[commandlist.length] = prefix1_cmd + 'no tunnel keepalive \"' + networkTunnelRowObj[key].networkTunnelKeepAlive + '\"';
else
commandlist[commandlist.length] = prefix1_cmd + 'no tunnel keepalive ';
}
}
if (networkTunnelRowObj[key].action != "delete") {
if (networkTunnelRowObj[key].networkTunnelMTUValue != oldnetworkTunnelMTUValue) {
if (networkTunnelRowObj[key].networkTunnelMTUValue != "")
commandlist[commandlist.length] = prefix1_cmd + 'mtu \"' + networkTunnelRowObj[key].networkTunnelMTUValue + '\"';
else if (oldnetworkTunnelMTUValue)
commandlist[commandlist.length] = prefix1_cmd + 'no mtu';
}
}
if (networkTunnelRowObj[key].action != "delete") {
if (networkTunnelRowObj[key].networkTunnelTrustedValue != oldnetworkTunnelTrustedValue) {
if (networkTunnelRowObj[key].networkTunnelTrustedValue != "")
commandlist[commandlist.length] = prefix1_cmd + ' \"' + networkTunnelRowObj[key].networkTunnelTrustedValue + '\"';
else if (oldnetworkTunnelTrustedValue)
commandlist[commandlist.length] = prefix1_cmd + 'no trusted';
}
}
if (networkTunnelRowObj[key].action != "delete") {
if (networkTunnelRowObj[key].networkTunnelRouteAclName != oldnetworkTunnelRouteAclName) {
if (networkTunnelRowObj[key].networkTunnelRouteAclName != "") {
commandlist[commandlist.length] = prefix1_cmd + 'ip access-group \"' + networkTunnelRowObj[key].networkTunnelRouteAclName + '\" in';
} else {
if (oldnetworkTunnelRouteAclName != '' && networkTunnelRowObj[key].networkTunnelRouteAclName == "") {
commandlist[commandlist.length] = prefix1_cmd + 'no ip access-group \"' + oldnetworkTunnelRouteAclName + '\" in';
}
}
}
}
var modifiedNetworkRange = (networkTunnelRowObj[key].networkTunnelRangeValue) ? (networkTunnelRowObj[key].networkTunnelRangeValue.concat("/host 1")) : "";
if (modifiedNetworkRange != oldnetworkTunnelRangeValue) {
var poolName = "tun_pool_" + networkTunnelRowObj[key].networkTunnelId;
if ((networkTunnelRowObj[key].networkTunnelRangeValue != "") && (networkTunnelRowObj[key].action != "delete")) {
commandlist[commandlist.length] = prefix_cmd + 'branch-dhcp-pool \"' + poolName + '\" ';
var cmdPrefix = prefix_cmd + 'branch-dhcp-pool \"' + poolName + '\" ';
commandlist[commandlist.length] = cmdPrefix + 'pool-type tunnel \"' + networkTunnelRowObj[key].networkTunnelId + '\"';
commandlist[commandlist.length] = cmdPrefix + 'range startip \"' + networkTunnelRowObj[key].networkTunnelStartIP + '\" endip \"' + networkTunnelRowObj[key].networkTunnelEndIP + '\" hosts \"' + networkTunnelRowObj[key].networkTunnelRange + '\"';
commandlist[commandlist.length] = "!";
} else {
commandlist[commandlist.length] = prefix_cmd + 'no branch-dhcp-pool \"' + poolName + '\"';
}
}
}
}
var ouplinkCellularPriorityValue = remoteNodeTablesData.uplinkCellularPriorityObj;
var uplinkcpVal = document.getElementById("uplink-cellular-priority").value;
if (ouplinkCellularPriorityValue !== uplinkcpVal && uplinkcpVal != "") {
commandlist[commandlist.length] = (viewOnly) ? "uplink cellular priority " + uplinkcpVal : prefix_cmd + "$uplink cellular priority " + uplinkcpVal;
commandlist[commandlist.length] = "!";
}
var spanningTreeInfo = remoteNodeTablesData.spanningTreeDataArr;
var sptSts = document.getElementById("enablespantree").checked;
var forwordtimeVal = spanningTreeInfo.forward_time == undefined ? "" : spanningTreeInfo.forward_time;
var hellotimeVal = spanningTreeInfo.hello_time == undefined ? "" : spanningTreeInfo.hello_time;
var maxageVal = spanningTreeInfo.maxage == undefined ? "" : spanningTreeInfo.maxage;
var priorityVal = spanningTreeInfo.priority == undefined ? "" : spanningTreeInfo.priority;
var sptVlanVal = spanningTreeInfo.vlan == undefined ? "" : spanningTreeInfo.vlan;
var sptVlanRangeVal = spanningTreeInfo.vlanrange == undefined ? "" : spanningTreeInfo.vlanrange;
var fwtVal = document.getElementById("forwardtime").value;
var htVal = document.getElementById("hellotime").value;
var maxAgVal = document.getElementById("maxage").value;
var prioVal = document.getElementById("priority").value;
var vlan_range_Val = document.getElementById("sptVlan").value;
var vlanSpt = "";
var vlanRangeSpt = "";
if (vlan_range_Val.indexOf(",") !== -1 || vlan_range_Val.indexOf("-") !== -1) {
vlanRangeSpt = vlan_range_Val;
} else {
vlanSpt = vlan_range_Val.trim();
}
if (sptSts || document.getElementById("enablespantree").checked == false) {
if (viewOnly) {
var sptPrefix_cmd = "";
} else {
var sptPrefix_cmd = prefix_cmd + " $ ";
}
if (document.getElementById("enablespantree").checked == false && spanningTreeInfo.spanningTree == 'true') {
commandlist[commandlist.length] = sptPrefix_cmd + "no spanning-tree ";
if (spanningTreeInfo.forward_time && spanningTreeInfo.forward_time !== "") {
commandlist[commandlist.length] = sptPrefix_cmd + "no spanning-tree forward-time ";
}
if (spanningTreeInfo.hello_time && spanningTreeInfo.hello_time !== "") {
commandlist[commandlist.length] = sptPrefix_cmd + "no spanning-tree hello-time ";
}
if (spanningTreeInfo.maxage && spanningTreeInfo.maxage !== "") {
commandlist[commandlist.length] = sptPrefix_cmd + "no spanning-tree max-age ";
}
if (spanningTreeInfo.priority && spanningTreeInfo.priority !== "") {
commandlist[commandlist.length] = sptPrefix_cmd + "no spanning-tree priority ";
}
if (spanningTreeInfo.sptVlanVal && spanningTreeInfo.sptVlanVal !== "") {
commandlist[commandlist.length] = sptPrefix_cmd + "no spanning-tree vlan " + spanningTreeInfo.sptVlanVal;
}
if (spanningTreeInfo.sptVlanRangeVal && spanningTreeInfo.sptVlanRangeVal !== "") {
commandlist[commandlist.length] = sptPrefix_cmd + "no spanning-tree vlan range " + spanningTreeInfo.sptVlanRangeVal;
}
}
if (sptSts && (spanningTreeInfo.spanningTree == undefined || spanningTreeInfo.spanningTree == 'false')) {
commandlist[commandlist.length] = sptPrefix_cmd + "spanning-tree ";
}
if (sptSts) {
if (spanningTreeInfo.rnmode != undefined && spanningTreeInfo.rnmode != document.getElementById("sptMode").value) {
commandlist[commandlist.length] = sptPrefix_cmd + "spanning-tree mode " + document.getElementById("sptMode").value;
}
if (spanningTreeInfo.rnmode == undefined) {
commandlist[commandlist.length] = sptPrefix_cmd + "spanning-tree mode " + document.getElementById("sptMode").value;
}
}
if (sptSts && forwordtimeVal !== fwtVal && fwtVal == "") {
commandlist[commandlist.length] = sptPrefix_cmd + "no spanning-tree forward-time ";
}
if (sptSts && hellotimeVal !== htVal && htVal == "") {
commandlist[commandlist.length] = sptPrefix_cmd + "no spanning-tree hello-time ";
}
if (sptSts && maxageVal !== maxAgVal && maxAgVal == "") {
commandlist[commandlist.length] = sptPrefix_cmd + "no spanning-tree max-age ";
}
if (sptSts && priorityVal != prioVal && prioVal == "") {
commandlist[commandlist.length] = sptPrefix_cmd + "no spanning-tree priority ";
}
if (sptSts && sptVlanVal != vlanSpt && sptVlanVal !== "") {
commandlist[commandlist.length] = sptPrefix_cmd + "no spanning-tree vlan " + sptVlanVal;
}
if (sptSts && sptVlanRangeVal != vlanRangeSpt && sptVlanRangeVal !== "") {
commandlist[commandlist.length] = sptPrefix_cmd + "no spanning-tree vlan range " + sptVlanRangeVal;
}
if (sptSts && forwordtimeVal !== fwtVal && fwtVal != "") {
commandlist[commandlist.length] = sptPrefix_cmd + "spanning-tree forward-time " + fwtVal;
}
if (sptSts && hellotimeVal !== htVal && htVal != "") {
commandlist[commandlist.length] = sptPrefix_cmd + "spanning-tree hello-time " + htVal;
}
if (sptSts && maxageVal !== maxAgVal && maxAgVal != "") {
commandlist[commandlist.length] = sptPrefix_cmd + "spanning-tree max-age " + maxAgVal;
}
if (sptSts && priorityVal != prioVal && prioVal != "") {
commandlist[commandlist.length] = sptPrefix_cmd + "spanning-tree priority " + prioVal;
}
if (sptSts && sptVlanVal != vlanSpt && vlanSpt != "") {
commandlist[commandlist.length] = sptPrefix_cmd + "spanning-tree vlan " + vlanSpt;
}
if (sptSts && sptVlanRangeVal != vlanRangeSpt && vlanRangeSpt != "") {
commandlist[commandlist.length] = sptPrefix_cmd + "spanning-tree vlan range " + vlanRangeSpt;
}
}
}
if (param == "routing") {
var selectedanswer = document.getElementById("profileList_routing").selectedIndex;
this.selectedProfile = "";
if (document.getElementById("profileList_routing").options.length > 0) {
this.selectedProfile = document.getElementById("profileList_routing").options[selectedanswer].value;
}
RemoteNodeCommonFunc.RowDetail("startingRouteTable", param);
var routingStaticRowObj = RemoteNodeCommonFunc.routingStaticRowObjAssign;
RemoteNodeCommonFunc.RowDetail("dhcpTable", param);
var routingDhcpRowObj = RemoteNodeCommonFunc.routingDhcpRowObjAssign;
var count = 0;
var prefix_cmd = "branch-config-group " + this.selectedProfile + " ";
if (routingStaticRowObj) {
var starticRoutInfo = remoteNodeTablesData.starticRouteFinalObj;
for (key in routingStaticRowObj) {
var oldRouteDestinationIp = "";
var oldRouteMaskIp = "";
var oldRouteIpsec = "";
var oldRouteNexthop = "";
for (var keyRouting in starticRoutInfo) {
if (starticRoutInfo[keyRouting].destip == routingStaticRowObj[key].routingDestIp) {
oldRouteDestinationIp = starticRoutInfo[keyRouting].destip;
oldRouteMaskIp = starticRoutInfo[keyRouting].destmask;
oldRouteIpsec = starticRoutInfo[keyRouting].ipsectunnel;
oldRouteNexthop = starticRoutInfo[keyRouting].nexthope;
break;
}
}
var nocommand = (((routingStaticRowObj[key].action) == "delete") ? "no " : "");
routingStaticRowObj[key].routingIpsec = (routingStaticRowObj[key].routingIpsec) ? routingStaticRowObj[key].routingIpsec : "";
if (viewOnly) {
var cmd = prefix_cmd + nocommand + "ip route \"" + routingStaticRowObj[key].routingDestIp + "\" \"" + routingStaticRowObj[key].routingDestMaskIp + "\" ";
} else {
var cmd = prefix_cmd + "$" + nocommand + "ip route \"" + routingStaticRowObj[key].routingDestIp + "\" \"" + routingStaticRowObj[key].routingDestMaskIp + "\" ";
}
if ((routingStaticRowObj[key].routingNextHop != oldRouteNexthop) || (routingStaticRowObj[key].action == "delete")) {
routingStaticRowObj[key].routingNextHop = (routingStaticRowObj[key].action == "delete") ? (routingStaticRowObj[key].routingNextHop.split(" ")[0]) : routingStaticRowObj[key].routingNextHop;
if (routingStaticRowObj[key].routingNextHop) {
var cmd1 = cmd + " " + routingStaticRowObj[key].routingNextHop;
commandlist[commandlist.length] = cmd1;
} else if ((routingStaticRowObj[key].action !== "delete") && (routingStaticRowObj[key].routingNextHop == "")) {
oldRouteNexthop = oldRouteNexthop.split(" ")[0];
var cmd1 = (viewOnly) ? prefix_cmd + "no ip route " + routingStaticRowObj[key].routingDestIp + " " + routingStaticRowObj[key].routingDestMaskIp + " " + oldRouteNexthop : prefix_cmd + "$ no ip route " + routingStaticRowObj[key].routingDestIp + " " + routingStaticRowObj[key].routingDestMaskIp + " " + oldRouteNexthop;
commandlist[commandlist.length] = cmd1;
}
}
if ((routingStaticRowObj[key].routingIpsec != oldRouteIpsec) || (routingStaticRowObj[key].action == "delete")) {
if (routingStaticRowObj[key].routingIpsec) {
if ((routingStaticRowObj[key].action == "edit") && (routingStaticRowObj[key].routingIpsec != "") && (oldRouteIpsec != "")) {
var cmd2 = (viewOnly) ? prefix_cmd + "no ip route \"" + routingStaticRowObj[key].routingDestIp + "\" \"" + routingStaticRowObj[key].routingDestMaskIp + "\"" : prefix_cmd + "$ no ip route \"" + routingStaticRowObj[key].routingDestIp + "\" \"" + routingStaticRowObj[key].routingDestMaskIp + "\"";
cmd2 += " ipsec " + oldRouteIpsec;
commandlist[commandlist.length] = cmd2;
}
var cmd3 = cmd + " ipsec " + routingStaticRowObj[key].routingIpsec;
commandlist[commandlist.length] = cmd3;
} else if ((routingStaticRowObj[key].action !== "delete") && (routingStaticRowObj[key].routingIpsec == "")) {
var cmd3 = (viewOnly) ? prefix_cmd + "no ip route \"" + routingStaticRowObj[key].routingDestIp + "\" \"" + routingStaticRowObj[key].routingDestMaskIp + "\"" : prefix_cmd + "$ no ip route \"" + routingStaticRowObj[key].routingDestIp + "\" \"" + routingStaticRowObj[key].routingDestMaskIp + "\"";
cmd3 += " ipsec " + oldRouteIpsec;
commandlist[commandlist.length] = cmd3;
}
}
}
}
if (routingDhcpRowObj) {
var dhcpPoolIpsecInfo = remoteNodeTablesData.dhcpPoolFinalObj;
for (key in routingDhcpRowObj) {
var oldDhcpVlan = "";
var oldDhcpPool = "";
var oldDhcpDomainName = "";
var oldDhcpStartIp = "";
var oldDhcpEndIp = "";
var oldDhcpRange = "";
var oldDnsServer = "";
var oldLease = "";
var oldOptionArr = [];
var oldHelperIP = [];
var ipaddressExist = true;
for (var keyRoutingDhcp in dhcpPoolIpsecInfo) {
if (dhcpPoolIpsecInfo[keyRoutingDhcp].dhcpPoolName == routingDhcpRowObj[key].routingDhcpPool) {
oldDhcpVlan = dhcpPoolIpsecInfo[keyRoutingDhcp].pooltypevlan;
oldDhcpPool = dhcpPoolIpsecInfo[keyRoutingDhcp].dhcpPoolName;
oldDhcpDomainName = dhcpPoolIpsecInfo[keyRoutingDhcp].dhcpPoolDomainName;
oldDhcpStartIp = dhcpPoolIpsecInfo[keyRoutingDhcp].startip;
oldDhcpEndIp = dhcpPoolIpsecInfo[keyRoutingDhcp].endip;
oldDhcpRange = dhcpPoolIpsecInfo[keyRoutingDhcp].host;
oldDnsServer = dhcpPoolIpsecInfo[keyRoutingDhcp].dnsServer;
oldLease = dhcpPoolIpsecInfo[keyRoutingDhcp].lease;
oldOptionArr = dhcpPoolIpsecInfo[keyRoutingDhcp].option;
oldHelperIP = dhcpPoolIpsecInfo[keyRoutingDhcp].helperIp;
break;
}
}
var vlanDataforInternal = remoteNodeTablesData.userVlanData;
for (var index = 0; index < vlanDataforInternal.length; index++) {
if ((oldDhcpVlan !== "") && (vlanDataforInternal[index].vlanid == routingDhcpRowObj[key].routingDhcpVlan)) {
if (vlanDataforInternal[index].vlanpppoe !== "dhcp-pool") {
ipaddressExist = false;
break;
} else {
ipaddressExist = true;
break;
}
}
}
if ((oldDhcpPool == routingDhcpRowObj[key].routingDhcpPool) && routingDhcpRowObj[key].action == "delete") {
if (oldHelperIP) {
for (var i = 0; i < oldHelperIP.length; i++) {
if (oldHelperIP[i]) {
if (viewOnly) {
var cmd2 = prefix_cmd + 'interface vlan \"' + oldDhcpVlan + '\" no ip helper-address ' + oldHelperIP[i];
} else {
var cmd2 = prefix_cmd + '$interface vlan ' + oldDhcpVlan + ' no ip helper-address ' + oldHelperIP[i];
}
commandlist[commandlist.length] = cmd2;
}
}
}
if (viewOnly) {
var prefix1_cmd = "no branch-dhcp-pool \"" + routingDhcpRowObj[key].routingDhcpPool + "\"";
} else {
var prefix1_cmd = prefix_cmd + "$ no branch-dhcp-pool \"" + routingDhcpRowObj[key].routingDhcpPool + "\"";
}
commandlist[commandlist.length] = prefix1_cmd;
} else if (routingDhcpRowObj[key].action != "delete") {
if (viewOnly) {
var prefix1_cmd = prefix_cmd + "branch-dhcp-pool \"" + routingDhcpRowObj[key].routingDhcpPool + "\"  ";
} else {
var prefix1_cmd = prefix_cmd + "$ branch-dhcp-pool \"" + routingDhcpRowObj[key].routingDhcpPool + "\"  ";
}
if (routingDhcpRowObj[key].routingDhcpPool != oldDhcpPool) {
commandlist[commandlist.length] = prefix1_cmd;
}
if (oldDhcpVlan != routingDhcpRowObj[key].routingDhcpVlan) {
if (viewOnly) {
var cmd = prefix1_cmd + "pool-type vlan \"" + routingDhcpRowObj[key].routingDhcpVlan + "\"  ";
} else {
var cmd = prefix1_cmd + "pool-type vlan \"" + routingDhcpRowObj[key].routingDhcpVlan + "\"  ";
}
commandlist[commandlist.length] = cmd;
}
if (oldDhcpDomainName != routingDhcpRowObj[key].routingDhcpDomain) {
if ((routingDhcpRowObj[key].routingDhcpDomain).trim() == "") {
if (viewOnly) {
var cmd = prefix1_cmd + "no domain-name ";
} else {
var cmd = prefix1_cmd + "no domain-name ";
}
commandlist[commandlist.length] = cmd;
} else {
if (viewOnly) {
var cmd = prefix1_cmd + "domain-name \"" + routingDhcpRowObj[key].routingDhcpDomain + "\" ";
} else {
var cmd = prefix1_cmd + "domain-name \"" + routingDhcpRowObj[key].routingDhcpDomain + "\" ";
}
commandlist[commandlist.length] = cmd;
}
}
if (oldDnsServer != routingDhcpRowObj[key].routingDns) {
if ((routingDhcpRowObj[key].routingDns).trim() == "") {
if (viewOnly) {
var cmd = prefix1_cmd + "no dns-server ";
} else {
var cmd = prefix1_cmd + "no dns-server ";
}
commandlist[commandlist.length] = cmd;
} else {
if (viewOnly) {
var cmd = prefix1_cmd + "dns-server  " + routingDhcpRowObj[key].routingDns;
} else {
var cmd = prefix1_cmd + "dns-server  " + routingDhcpRowObj[key].routingDns;
}
commandlist[commandlist.length] = cmd;
}
}
if ((routingDhcpRowObj[key].routingDhcpRange && routingDhcpRowObj[key].routingDhcpEndIP && routingDhcpRowObj[key].routingDhcpStartIP)) {
if ((oldDhcpRange != routingDhcpRowObj[key].routingDhcpRange) || (oldDhcpEndIp != routingDhcpRowObj[key].routingDhcpEndIP) || (oldDhcpStartIp != routingDhcpRowObj[key].routingDhcpStartIP)) {
if ((routingDhcpRowObj[key].action == "add" || routingDhcpRowObj[key].action == "edit") && !ipaddressExist) {
commandlist[commandlist.length] = (viewOnly) ? prefix_cmd + 'interface vlan ' + routingDhcpRowObj[key].routingDhcpVlan + ' ip address internal' : prefix_cmd + '$interface vlan ' + routingDhcpRowObj[key].routingDhcpVlan + ' ip address internal';
}
if (viewOnly) {
var cmd = prefix1_cmd + "range startip \"" + routingDhcpRowObj[key].routingDhcpStartIP + "\" endip \"" + routingDhcpRowObj[key].routingDhcpEndIP + "\" hosts \"" + routingDhcpRowObj[key].routingDhcpRange + "\"  ";
} else {
var cmd = prefix1_cmd + "range startip \"" + routingDhcpRowObj[key].routingDhcpStartIP + "\" endip \"" + routingDhcpRowObj[key].routingDhcpEndIP + "\" hosts \"" + routingDhcpRowObj[key].routingDhcpRange + "\"  ";
}
commandlist[commandlist.length] = cmd;
}
}
if (routingDhcpRowObj[key].routingIPhelper != oldHelperIP.toString()) {
var newHelperIpArr = routingDhcpRowObj[key].routingIPhelper.split(',');
var newHelperIpArrLen = newHelperIpArr.length;
var oldHelperIpArrLen = oldHelperIP.length;
var prefix_cmd1 = (viewOnly) ? prefix_cmd + 'interface vlan ' + routingDhcpRowObj[key].routingDhcpVlan : prefix_cmd + '$interface vlan ' + routingDhcpRowObj[key].routingDhcpVlan;
for (var i = 0; i < newHelperIpArrLen; i++) {
newHelperIpArr[i] = newHelperIpArr[i].trim();
if (newHelperIpArr[i] && oldHelperIP.indexOf(newHelperIpArr[i]) == -1) {
commandlist[commandlist.length] = prefix_cmd1 + " ip helper-address \'" + newHelperIpArr[i] + "\'";
}
}
for (var i = 0; i < oldHelperIpArrLen; i++) {
if (oldHelperIP[i] && newHelperIpArr.indexOf(oldHelperIP[i]) == -1) {
commandlist[commandlist.length] = prefix_cmd1 + " no ip helper-address \'" + oldHelperIP[i] + "\'";
}
}
}
oldOptionArrLen = oldOptionArr.length,
newOptionArr = routingDhcpRowObj[key].option.split("|"),
newOptionArrLen = newOptionArr.length;
var oldOptionId = "";
for (var i = 0; i < oldOptionArrLen; i++) {
oldOptionArr[i] = oldOptionArr[i].trim();
if (newOptionArr.indexOf(oldOptionArr[i]) == -1) {
oldOptionId = oldOptionArr[i].split(" ")[0];
commandlist[commandlist.length] = prefix1_cmd + "no option " + oldOptionId;
}
}
for (var i = 0; i < newOptionArrLen; i++) {
newOptionArr[i] = newOptionArr[i].trim();
if (newOptionArr[i] !== "" && oldOptionArr.indexOf(newOptionArr[i]) == -1) {
commandlist[commandlist.length] = prefix1_cmd + "option " + newOptionArr[i];
}
}
if ((routingDhcpRowObj[key].lease !== oldLease)) {
if (routingDhcpRowObj[key].lease != "") {
if (viewOnly) {
var cmd = prefix1_cmd + "lease " + routingDhcpRowObj[key].lease;
} else {
var cmd = prefix1_cmd + "lease " + routingDhcpRowObj[key].lease;
}
commandlist[commandlist.length] = cmd;
} else {
if (viewOnly) {
var cmd = prefix1_cmd + "no lease ";
} else {
var cmd = prefix1_cmd + "no lease ";
}
commandlist[commandlist.length] = cmd;
}
}
}
}
}
var valnVal = "",
controllerIPVlanSel = document.getElementById("controllerIPvlanid"),
newOverrideNasip = parseInt(document.getElementById("nasIPvlanid").value);
if (controllerIPVlanSel) {
valnVal = controllerIPVlanSel.value;
}
if (remoteNodeTablesData.controllerIPVlan != valnVal) {
var cmd = "";
if (!valnVal) {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + " no controller-ip";
} else {
commandlist[commandlist.length] = prefix_cmd + "$ no controller-ip";
}
} else {
if (viewOnly) {
var SelProfile = this.selectedProfile != "" ? this.selectedProfile : prefix_cmd.split('branch-config-group')[1].trim();
commandlist[commandlist.length] = prefix_cmd + " controller-ip vlan " + valnVal;
commandlist[commandlist.length] = prefix_cmd + " validate";
} else {
commandlist[commandlist.length] = prefix_cmd + "$ controller-ip vlan " + valnVal;
commandlist[commandlist.length] = prefix_cmd + " validate";
}
}
}
if (newOverrideNasip !== remoteNodeTablesData.overrideNasIPVlan) {
if (!isNaN(newOverrideNasip)) {
commandlist[commandlist.length] = (viewOnly) ? prefix_cmd + " ip radius nas-ip nas-vlan " + newOverrideNasip : prefix_cmd + "$ip radius nas-ip nas-vlan " + newOverrideNasip;
} else if (remoteNodeTablesData.overrideNasIPVlan !== "" && isNaN(newOverrideNasip)) {
commandlist[commandlist.length] = (viewOnly) ? prefix_cmd + " no ip radius nas-ip " : prefix_cmd + "$no ip radius nas-ip";
}
}
if (viewOnly) {
var cmdArr = [];
cmdArr = pbrRulesObj.getNewServiceCommands(true);
for (var i = 0; i < cmdArr.length; i++) {
commandlist[commandlist.length] = prefix_cmd + " " + cmdArr[i];
}
} else {
var cmdArr = [];
cmdArr = pbrRulesObj.getNewServiceCommands();
for (var i = 0; i < cmdArr.length; i++) {
commandlist[commandlist.length] = cmdArr[i];
}
}
if (viewOnly) {
var cmdArr = [];
cmdArr = pbrRulesObj.getNewDesCommands(true);
for (var i = 0; i < cmdArr.length; i++) {
commandlist[commandlist.length] = prefix_cmd + " " + cmdArr[i];
}
} else {
var cmdArr = [];
cmdArr = pbrRulesObj.getNewDesCommands();
for (var i = 0; i < cmdArr.length; i++) {
if (i == 0) {
commandlist[commandlist.length] = "!";
}
commandlist[commandlist.length] = cmdArr[i];
if (i == cmdArr.length - 1) {
commandlist[commandlist.length] = "!";
}
}
}
if (viewOnly) {
var cmdArr = [];
cmdArr = pbrRulesObj.getRouterAclDiffCommands(true, true);
for (var i = 0; i < cmdArr.length; i++) {
commandlist[commandlist.length] = prefix_cmd + " " + cmdArr[i];
}
} else {
var cmdArr = [];
cmdArr = pbrRulesObj.getRouterAclDiffCommands(false, true);
for (var i = 0; i < cmdArr.length; i++) {
commandlist[commandlist.length] = prefix_cmd + "$ " + cmdArr[i];
if (i == cmdArr.length - 1) {
commandlist[commandlist.length] = "!";
}
}
pbrRulesObj.allSessionAcl = {};
pbrRulesObj.allOldSessionAcl = {};
pbrRulesObj.newAddRoutACL = [];
}
if (viewOnly) {
nextHopObj.generateCommands(true);
for (var i = 0; i < nextHopObj.nextHopDspCmd.length; i++) {
commandlist[commandlist.length] = prefix_cmd + " " + nextHopObj.nextHopDspCmd[i];
}
} else {
nextHopObj.generateCommands();
for (var i = 0; i < nextHopObj.nextHopCmd.length; i++) {
commandlist[commandlist.length] = prefix_cmd + "$ " + nextHopObj.nextHopCmd[i];
}
nextHopObj.nextHopCmd = [];
nextHopObj.nextHopDspCmd = [];
}
if (viewOnly) {
pbrTargetObj.commands = [];
pbrTargetObj.generateCommands(true);
for (var i = 0; i < pbrTargetObj.commands.length; i++) {
commandlist[commandlist.length] = prefix_cmd + " " + pbrTargetObj.commands[i];
}
} else {
pbrTargetObj.commands = [];
pbrTargetObj.generateCommands();
for (var i = 0; i < pbrTargetObj.commands.length; i++) {
commandlist[commandlist.length] = prefix_cmd + "$ " + pbrTargetObj.commands[i];
}
}
var route_acl_prefix_cmd = prefix_cmd;
if (!viewOnly) {
route_acl_prefix_cmd = prefix_cmd + "$ ";
}
for (var i = 0; i < pbrRulesObj.deletedRoutACLNameArr.length; i++) {
var delimiter = pbrRulesObj.getPolicyNameDelimiter(pbrRulesObj.deletedRoutACLNameArr[i]);
var aclcommand = route_acl_prefix_cmd + "no ip access-list route " + delimiter + pbrRulesObj.deletedRoutACLNameArr[i] + delimiter;
commandlist[commandlist.length] = aclcommand;
};
if (!viewOnly) {
pbrRulesObj.deletedRoutACLNameArr = [];
pbrTargetObj.delCommands = [];
pbrTargetObj.orgNameArr = [];
pbrTargetObj.commands = [];
}
var ospfInfo = remoteNodeTablesData.ospfDataArr;
var enableospf = document.getElementById("enableospf");
var routerId = document.getElementById("routerId");
var redistrubutedVlan = document.getElementById("redistrubutedVlan");
var ospfAreaId = document.getElementById("ospfAreaId");
var ospfRuoterId = document.getElementById("routerId");
var ospfCost = document.getElementById("ospfCost");
var noSummary = document.getElementById("noSummary");
var areaType = document.getElementById("areaType");
if (enableospf) {
if (viewOnly) {
var ospfPrefix_cmd = "";
} else {
var ospfPrefix_cmd = prefix_cmd + " $ ";
}
if (ospfInfo.ospfEnable === true && enableospf.checked === false) {
commandlist[commandlist.length] = ospfPrefix_cmd + "no router ospf ";
if (ospfInfo.routerId !== "") {
commandlist[commandlist.length] = ospfPrefix_cmd + "no router ospf router-id ";
}
if (ospfInfo.redistVlan !== "") {
commandlist[commandlist.length] = ospfPrefix_cmd + "no router ospf redistribute vlan ";
}
if (ospfInfo.area !== "") {
commandlist[commandlist.length] = ospfPrefix_cmd + "no router ospf area " + ospfInfo.area + " ";
}
}
if (enableospf.checked === true) {
if (enableospf.checked === true && ospfInfo.ospfEnable === false) {
commandlist[commandlist.length] = ospfPrefix_cmd + "router ospf ";
}
if (ospfAreaId.value !== "" && ospfAreaId.value !== ospfInfo.area) {
if (ospfInfo.area != "") {
commandlist[commandlist.length] = ospfPrefix_cmd + "no router ospf area " + ospfInfo.area + "";
}
commandlist[commandlist.length] = ospfPrefix_cmd + "router ospf area " + ospfAreaId.value + "";
}
if (ospfRuoterId.value !== "" && ospfRuoterId.value !== ospfInfo.routerId) {
commandlist[commandlist.length] = ospfPrefix_cmd + "router ospf router-id " + ospfRuoterId.value + "";
}
if (ospfRuoterId.value == "" && ospfInfo.routerId != "") {
commandlist[commandlist.length] = ospfPrefix_cmd + "no router ospf router-id ";
}
if (redistrubutedVlan.value !== "" && redistrubutedVlan.value !== ospfInfo.redistVlan) {
commandlist[commandlist.length] = ospfPrefix_cmd + "router ospf redistribute vlan " + redistrubutedVlan.value + "";
}
if (redistrubutedVlan.value == "" && ospfInfo.redistVlan != "") {
commandlist[commandlist.length] = ospfPrefix_cmd + "no router ospf redistribute vlan";
}
if (ospfCost.value !== "" && areaType.value == "default-cost" && ospfAreaId.value !== "" && ospfCost.value !== ospfInfo.cost) {
commandlist[commandlist.length] = ospfPrefix_cmd + "router ospf area " + ospfAreaId.value + " " + areaType.value + " " + ospfCost.value + "";
}
if (noSummary.checked == false && areaType.value == "stub" && ospfAreaId.value !== "" && areaType.value != ospfInfo.stub) {
commandlist[commandlist.length] = ospfPrefix_cmd + "router ospf area " + ospfAreaId.value + " " + areaType.value + "";
}
if (noSummary.checked && areaType.value == "stub" && ospfAreaId.value !== "" && ospfInfo.nosummary == "") {
commandlist[commandlist.length] = ospfPrefix_cmd + "router ospf area " + ospfAreaId.value + " " + areaType.value + " no-summary";
}
if (areaType.value == "" && (ospfInfo.nosummary != "" || ospfInfo.cost != "") && ospfAreaId.value !== "") {
commandlist[commandlist.length] = ospfPrefix_cmd + "router ospf area " + ospfAreaId.value + "";
}
}
}
}
if (param == "VPN") {
var selectedanswer = document.getElementById("profileList_VPN").selectedIndex;
this.selectedProfile = "";
if (document.getElementById("profileList_VPN").options.length > 0) {
this.selectedProfile = document.getElementById("profileList_VPN").options[selectedanswer].value;
}
this.vpnDPd = (document.getElementById("enabledpd").checked) ? "enable" : "disable";
this.vpnDpdIdleTimeout = document.getElementById("idleTimeOut").value;
this.vpnDpdRetryTimeout = document.getElementById("retryTimeout").value;
this.vpnDpdRetryAttempt = document.getElementById("retryAttempt").value;
RemoteNodeCommonFunc.RowDetail("rnpIpsecTable", param);
var vpnIpsecRowObj = RemoteNodeCommonFunc.vpnIpsecObjAssign;
var commandlist = [];
var rnpPrefixCmd = "branch-config-group " + this.selectedProfile + " ";
if (vpnIpsecRowObj) {
var vpnIpsecInfo = remoteNodeTablesData.vpnIpsecMapobj;
for (key in vpnIpsecRowObj) {
var action = "add";
var name, priority, ipsecMapStatus, srcNat, srcSubnetMsk, dstNat, dstSubnetMsk, peerGateway, peerCert, securityLifetimeSec, securityLifetimeSecDef, securityLifetimeKB, securityLifetimeKBDef, version;
var ikevPolicies, dynamicPeerRespFqdnPerPeerId, dynamicPeerRespFqdnPerPeerIdFqdn, peerdataForTable, preSharedKeyStatus, preSharedKey, certificateStatus, serverCert, caCert, srcNatType, dstNatType, srcNatVlan;
var vlan, pfs, preConnect, trustedTunnel, enforceNatt, transformSet, dynamicPeer, dynamicPeerInit, dynamicPeerResp, dynamicPeerInitFqdn, dynamicPeerRespFqdnAllPeer, ipcompression, factoryCertAuth;
name = priority = ipsecMapStatus = srcNat = srcSubnetMsk = dstNat = dstSubnetMsk = peerGateway = peerCert = securityLifetimeSec = securityLifetimeSecDef = securityLifetimeKB = securityLifetimeKBDef = version = "";
ikevPolicies = dynamicPeerRespFqdnPerPeerId = dynamicPeerRespFqdnPerPeerIdFqdn = peerdataForTable = preSharedKeyStatus = preSharedKey = certificateStatus = serverCert = caCert = srcNatVlan = "";
vlan = pfs = preConnect = trustedTunnel = enforceNatt = transformSet = dynamicPeer = dynamicPeerInit = dynamicPeerResp = dynamicPeerInitFqdn = dynamicPeerRespFqdnAllPeer = ipcompression = factoryCertAuth = "";
srcNatType = dstNatType = "ip";
for (var keyIpsec in vpnIpsecInfo) {
if ((vpnIpsecInfo[keyIpsec].name == vpnIpsecRowObj[key].name) && (vpnIpsecInfo[keyIpsec].priority == vpnIpsecRowObj[key].priority)) {
name = vpnIpsecInfo[keyIpsec].name;
priority = vpnIpsecInfo[keyIpsec].priority;
ipsecMapStatus = vpnIpsecInfo[keyIpsec].status;
srcNatType = vpnIpsecInfo[keyIpsec].srcNatType;
srcNatVlan = vpnIpsecInfo[keyIpsec].srcNatVlan;
srcNat = vpnIpsecInfo[keyIpsec].srcNat;
srcSubnetMsk = vpnIpsecInfo[keyIpsec].srcSubnetMsk;
dstNatType = vpnIpsecInfo[keyIpsec].dstNatType;
dstNat = vpnIpsecInfo[keyIpsec].dstNat;
dstSubnetMsk = vpnIpsecInfo[keyIpsec].dstSubnetMsk;
peerGateway = vpnIpsecInfo[keyIpsec].peerGateway;
peerCert = vpnIpsecInfo[keyIpsec].peerCert;
securityLifetimeSec = vpnIpsecInfo[keyIpsec].securityLifetimeSec;
securityLifetimeSecDef = vpnIpsecInfo[keyIpsec].securityLifetimeSecDef;
securityLifetimeKB = vpnIpsecInfo[keyIpsec].securityLifetimeKB;
securityLifetimeKBDef = vpnIpsecInfo[keyIpsec].securityLifetimeKBDef;
version = vpnIpsecInfo[keyIpsec].version;
ikevPolicies = vpnIpsecInfo[keyIpsec].ikevPolicies;
vlan = vpnIpsecInfo[keyIpsec].vlan;
pfs = vpnIpsecInfo[keyIpsec].pfs;
preConnect = vpnIpsecInfo[keyIpsec].preConnect;
trustedTunnel = vpnIpsecInfo[keyIpsec].trustedTunnel;
enforceNatt = vpnIpsecInfo[keyIpsec].enforceNatt;
transformSet = vpnIpsecInfo[keyIpsec].transformSet;
dynamicPeer = vpnIpsecInfo[keyIpsec].dynamicPeer;
dynamicPeerInit = vpnIpsecInfo[keyIpsec].dynamicPeerInit;
dynamicPeerResp = vpnIpsecInfo[keyIpsec].dynamicPeerResp;
dynamicPeerInitFqdn = vpnIpsecInfo[keyIpsec].dynamicPeerInitFqdn;
dynamicPeerRespFqdnAllPeer = vpnIpsecInfo[keyIpsec].dynamicPeerRespFqdnAllPeer;
dynamicPeerRespFqdnPerPeerId = vpnIpsecInfo[keyIpsec].dynamicPeerRespFqdnPerPeerId;
dynamicPeerRespFqdnPerPeerIdFqdn = vpnIpsecInfo[keyIpsec].dynamicPeerRespFqdnPerPeerIdFqdn;
peerdataForTable = vpnIpsecInfo[keyIpsec].peerdataForTable;
preSharedKeyStatus = vpnIpsecInfo[keyIpsec].preSharedKeyStatus;
preSharedKey = vpnIpsecInfo[keyIpsec].preSharedKey.trim();
certificateStatus = vpnIpsecInfo[keyIpsec].certificateStatus;
serverCert = vpnIpsecInfo[keyIpsec].serverCert;
caCert = vpnIpsecInfo[keyIpsec].caCert;
ipcompression = vpnIpsecInfo[keyIpsec].ipcompression;
factoryCertAuth = vpnIpsecInfo[keyIpsec].factoryCertAuth;
action = vpnIpsecRowObj[key].action;
break;
}
}
if (vpnIpsecRowObj[key].action == "add") {
var isNew = true;
}
if ((action == "delete") && (name == vpnIpsecRowObj[key].name) && (priority == vpnIpsecRowObj[key].priority)) {
commandlist[commandlist.length] = rnpPrefixCmd;
commandlist[commandlist.length] = (viewOnly) ? "no crypto-local ipsec-map \"" + vpnIpsecRowObj[key].name + "\" " + vpnIpsecRowObj[key].priority : rnpPrefixCmd + "$no crypto-local ipsec-map \"" + vpnIpsecRowObj[key].name + "\" " + vpnIpsecRowObj[key].priority;
if (peerGateway.length > 0 && preSharedKey.length > 0) {
cmd = "no crypto-local isakmp key \"";
cmd2 = "\" address " + peerGateway + " netmask 255.255.255.255";
if (viewOnly) {
commandlist[commandlist.length] = cmd + "******" + cmd2;
} else {
commandlist[commandlist.length] = rnpPrefixCmd + "$" + cmd + WebUtil.fixpasswdCMD(preSharedKey) + cmd2;
}
}
commandlist[commandlist.length] = "!";
} else if ((isNew) || (action == "edit")) {
commandlist[commandlist.length] = rnpPrefixCmd;
var cmds = "crypto-local ipsec-map " + vpnIpsecRowObj[key].name + " " + vpnIpsecRowObj[key].priority;
var cmdmode = (viewOnly) ? cmds : rnpPrefixCmd + "$" + cmds;
var firstCommand = (viewOnly) ? cmds : rnpPrefixCmd + "$" + cmds;
commandlist[commandlist.length] = firstCommand;
if ((isNew || (action == "edit" && (srcNat != vpnIpsecRowObj[key].srcNat || srcSubnetMsk != vpnIpsecRowObj[key].srcSubnetMsk))) && vpnIpsecRowObj[key].srcType == "ip") {
commandlist[commandlist.length] = cmdmode + " src-net " + vpnIpsecRowObj[key].srcNat + " " + vpnIpsecRowObj[key].srcSubnetMsk;
} else if ((isNew || (action == "edit" && srcNatVlan != vpnIpsecRowObj[key].srcNatVlan)) && vpnIpsecRowObj[key].srcType == "vlan") {
commandlist[commandlist.length] = cmdmode + " src-net vlan " + vpnIpsecRowObj[key].srcNatVlan;
} else if (isNew || (action == "edit" && vpnIpsecRowObj[key].srcType !== srcNatType && vpnIpsecRowObj[key].srcType == "any")) {
commandlist[commandlist.length] = cmdmode + " src-net any";
}
if ((isNew) || ((action == "edit") && (dstNat != vpnIpsecRowObj[key].dstNat || dstSubnetMsk != vpnIpsecRowObj[key].dstSubnetMsk) || vpnIpsecRowObj[key].dstType !== dstNatType)) {
if (vpnIpsecRowObj[key].dstType == "any") {
commandlist[commandlist.length] = cmdmode + " dst-net any";
} else {
commandlist[commandlist.length] = cmdmode + " dst-net " + vpnIpsecRowObj[key].dstNat + " " + vpnIpsecRowObj[key].dstSubnetMsk;
}
}
if ((isNew) || ((action == "edit") && (ipsecMapStatus != vpnIpsecRowObj[key].status))) {
if (vpnIpsecRowObj[key].status == "enable") {
commandlist[commandlist.length] = cmdmode + " no disable";
} else {
commandlist[commandlist.length] = cmdmode + " disable";
}
}
if ((isNew) || ((action == "edit") && ((version != vpnIpsecRowObj[key].version) || (vpnIpsecRowObj[key].ikevPolicies != ikevPolicies) || (factoryCertAuth != vpnIpsecRowObj[key].factoryCertAuth) || (ipcompression != vpnIpsecRowObj[key].ipcompression)))) {
if ((vpnIpsecRowObj[key].version != "none") && (vpnIpsecRowObj[key].version != version)) {
if (vpnIpsecRowObj[key].version == 'v1') {
if (vpnIpsecRowObj[key].factoryCertAuth == "enable")
commandlist[commandlist.length] = cmdmode + " factory-cert-auth disable";
if (vpnIpsecRowObj[key].ipcompression == "enable")
commandlist[commandlist.length] = cmdmode + " ip-compression disable";
}
commandlist[commandlist.length] = cmdmode + " version " + vpnIpsecRowObj[key].version;
}
if (vpnIpsecRowObj[key].version == 'v2') {
if (isNew || ikevPolicies != vpnIpsecRowObj[key].ikevPolicies) {
if (vpnIpsecRowObj[key].ikevPolicies == "") {
if (!isNew)
commandlist[commandlist.length] = cmdmode + " no set ikev2-policy";
} else
commandlist[commandlist.length] = cmdmode + " set ikev2-policy " + vpnIpsecRowObj[key].ikevPolicies;
}
if (ipcompression != vpnIpsecRowObj[key].ipcompression) {
commandlist[commandlist.length] = cmdmode + " ip-compression " + vpnIpsecRowObj[key].ipcompression;
}
if (factoryCertAuth != vpnIpsecRowObj[key].factoryCertAuth) {
commandlist[commandlist.length] = cmdmode + " factory-cert-auth " + vpnIpsecRowObj[key].factoryCertAuth;
}
}
if (vpnIpsecRowObj[key].version == 'v1') {
if ((isNew) || ikevPolicies != vpnIpsecRowObj[key].ikevPolicies) {
if (vpnIpsecRowObj[key].ikevPolicies == "") {
if (!isNew)
commandlist[commandlist.length] = cmdmode + " no set ikev1-policy";
} else
commandlist[commandlist.length] = cmdmode + " set ikev1-policy " + vpnIpsecRowObj[key].ikevPolicies;
}
}
}
if ((isNew) || ((action == "edit") && (peerGateway != vpnIpsecRowObj[key].peerGateway))) {
if (!isNew && ((vpnIpsecRowObj[key].peerGateway.length > 0 && vpnIpsecRowObj[key].peerGateway == "0.0.0.0") ||
vpnIpsecRowObj[key].peerGateway.length == 0)) {
commandlist[commandlist.length] = cmdmode + " peer-ip 0.0.0.0";
}
if (vpnIpsecRowObj[key].peerGateway.length > 0 && vpnIpsecRowObj[key].peerGateway != "0.0.0.0") {
commandlist[commandlist.length] = cmdmode + " peer-ip " + vpnIpsecRowObj[key].peerGateway;
}
}
if ((isNew) || ((action == "edit") && (vlan != vpnIpsecRowObj[key].vlan))) {
if (vpnIpsecRowObj[key].vlan != 0) {
commandlist[commandlist.length] = cmdmode + " vlan " + vpnIpsecRowObj[key].vlan;
}
}
if ((isNew) || ((action == "edit") && (pfs != vpnIpsecRowObj[key].pfs))) {
if (vpnIpsecRowObj[key].pfs == "none") {
if (!isNew)
commandlist[commandlist.length] = cmdmode + " no set pfs";
} else
commandlist[commandlist.length] = cmdmode + " set pfs " + vpnIpsecRowObj[key].pfs;
}
if ((isNew) || ((action == "edit") && (securityLifetimeSec != vpnIpsecRowObj[key].securityLifetimeSec))) {
if (vpnIpsecRowObj[key].securityLifetimeSec == "") {
if (!isNew)
commandlist[commandlist.length] = cmdmode + " no set security-association lifetime seconds";
} else if (vpnIpsecRowObj[key].securityLifetimeSec.length > 0) {
commandlist[commandlist.length] = cmdmode + " set security-association lifetime seconds " + vpnIpsecRowObj[key].securityLifetimeSec;
}
}
if ((isNew) || ((action == "edit") && (securityLifetimeKB != vpnIpsecRowObj[key].securityLifetimeKB))) {
if (vpnIpsecRowObj[key].securityLifetimeKB == "") {
if (!isNew)
commandlist[commandlist.length] = cmdmode + " no set security-association lifetime kilobytes";
} else if (vpnIpsecRowObj[key].securityLifetimeKB.length > 0)
commandlist[commandlist.length] = cmdmode + " set security-association lifetime kilobytes " + vpnIpsecRowObj[key].securityLifetimeKB;
}
if ((isNew) || ((action == "edit") && (peerCert != vpnIpsecRowObj[key].peerCert))) {
if (vpnIpsecRowObj[key].peerCert == "") {
if (!isNew)
commandlist[commandlist.length] = cmdmode + " no peer-cert-dn";
} else
commandlist[commandlist.length] = cmdmode + " peer-cert-dn " + '"' + vpnIpsecRowObj[key].peerCert + '"';
}
if ((isNew) || ((action == "edit") && (transformSet != vpnIpsecRowObj[key].transformSet))) {
if (vpnIpsecRowObj[key].transformSet.length == 0) {
if (!isNew)
commandlist[commandlist.length] = cmdmode + " no set transform-set";
} else {
buf = " set transform-set " + vpnIpsecRowObj[key].transformSet;
commandlist[commandlist.length] = cmdmode + buf;
}
}
if ((isNew) || ((action == "edit") && (preConnect != vpnIpsecRowObj[key].preConnect))) {
buf = "disable";
if (vpnIpsecRowObj[key].preConnect == "enable")
buf = "enable";
commandlist[commandlist.length] = cmdmode + " pre-connect " + buf;
}
if ((isNew) || ((action == "edit") && (trustedTunnel != vpnIpsecRowObj[key].trustedTunnel))) {
buf = "disable";
if (vpnIpsecRowObj[key].trustedTunnel == "enable")
buf = "enable";
commandlist[commandlist.length] = cmdmode + " trusted " + buf;
}
if ((isNew) || ((action == "edit") && (enforceNatt != vpnIpsecRowObj[key].enforceNatt))) {
buf = "disable";
if (vpnIpsecRowObj[key].enforceNatt == "enable")
buf = "enable";
commandlist[commandlist.length] = cmdmode + " force-natt " + buf;
}
if ((action == "edit") && (dynamicPeer != vpnIpsecRowObj[key].dynamicPeer) && vpnIpsecRowObj[key].dynamicPeer == "disable") {
commandlist[commandlist.length] = cmdmode + " no peer-fqdn";
commandlist[commandlist.length] = cmdmode + " no local-fqdn";
}
if (vpnIpsecRowObj[key].dynamicPeerResp == "enable") {
if ((isNew) || ((action == "edit") && ((dynamicPeerRespFqdnPerPeerId != vpnIpsecRowObj[key].dynamicPeerRespFqdnPerPeerId) || (dynamicPeerRespFqdnPerPeerIdFqdn != vpnIpsecRowObj[key].dynamicPeerRespFqdnPerPeerIdFqdn) || (dynamicPeerRespFqdnAllPeer != vpnIpsecRowObj[key].dynamicPeerRespFqdnAllPeer)))) {
if (!isNew && dynamicPeerRespFqdnPerPeerId != vpnIpsecRowObj[key].dynamicPeerRespFqdnPerPeerId) {
commandlist[commandlist.length] = cmdmode + " no peer-fqdn";
}
if (!isNew && dynamicPeerInitFqdn.length > 0) {
commandlist[commandlist.length] = cmdmode + " no local-fqdn";
}
if (vpnIpsecRowObj[key].dynamicPeerRespFqdnPerPeerId == "enable") {
if ((vpnIpsecRowObj[key].dynamicPeerRespFqdnPerPeerIdFqdn != "") && (vpnIpsecRowObj[key].dynamicPeerRespFqdnPerPeerIdFqdn.length > 0))
commandlist[commandlist.length] = cmdmode + " peer-fqdn fqdn-id " + vpnIpsecRowObj[key].dynamicPeerRespFqdnPerPeerIdFqdn;
} else {
commandlist[commandlist.length] = cmdmode + " peer-fqdn any-fqdn";
}
}
} else if (vpnIpsecRowObj[key].dynamicPeerInit == "enable") {
if ((isNew) || ((action == "edit") && ((dynamicPeerInit != vpnIpsecRowObj[key].dynamicPeerInit) || dynamicPeerInitFqdn != vpnIpsecRowObj[key].dynamicPeerInitFqdn))) {
if (!isNew && (vpnIpsecRowObj[key].dynamicPeerInit != dynamicPeerInit)) {
commandlist[commandlist.length] = cmdmode + " no local-fqdn";
}
if (!isNew && vpnIpsecRowObj[key].dynamicPeerInit && (dynamicPeerResp == "enable")) {
commandlist[commandlist.length] = cmdmode + " no peer-fqdn";
}
if (vpnIpsecRowObj[key].dynamicPeerInit == "enable")
commandlist[commandlist.length] = cmdmode + " local-fqdn " + vpnIpsecRowObj[key].dynamicPeerInitFqdn;
}
}
commandlist[commandlist.length] = "!";
var extraCMd = false;
var ikeCmdPerfix = (viewOnly) ? "" : rnpPrefixCmd + "$";
if ((isNew && certificateStatus == "enable") || ((action == "edit") && (caCert != vpnIpsecRowObj[key].caCert))) {
var tcmd = " set ca-certificate ";
if (vpnIpsecRowObj[key].caCert != "none")
buf = tcmd + vpnIpsecRowObj[key].caCert;
else
buf = " no " + tcmd;
commandlist[commandlist.length] = cmdmode + buf;
extraCMd = true;
}
if ((isNew && certificateStatus == "enable") || ((action == "edit") && (serverCert != vpnIpsecRowObj[key].serverCert))) {
var tcmd = " set server-certificate ";
if (vpnIpsecRowObj[key].serverCert != "none")
buf = tcmd + vpnIpsecRowObj[key].serverCert;
else
buf = " no " + tcmd;
commandlist[commandlist.length] = cmdmode + buf;
extraCMd = true;
}
if ((isNew) || ((action == "edit") && (peerGateway != vpnIpsecRowObj[key].peerGateway || preSharedKey != vpnIpsecRowObj[key].preSharedKey))) {
re = /[\s\S]/g;
if (!isNew && ((peerGateway != vpnIpsecRowObj[key].peerGateway) || (preSharedKey != vpnIpsecRowObj[key].preSharedKey))) {
if (peerGateway.length > 0 || vpnIpsecRowObj[key].preSharedKey) {
if (preSharedKey) {
var okey = preSharedKey;
cmd = (viewOnly) ? "no crypto-local isakmp key \"" : ikeCmdPerfix + "no crypto-local isakmp key \"";
cmd2 = "\" address " + peerGateway + " netmask 255.255.255.255";
if (viewOnly) {
preSharedKey = preSharedKey.replace(re, "\*");
commandlist[commandlist.length] = cmd + "******" + cmd2;
} else {
commandlist[commandlist.length] = cmd + WebUtil.fixpasswdCMD(okey) + cmd2;
}
}
}
}
var isFqdnCfg = false,
fqdnVal = "";
if (vpnIpsecRowObj[key].dynamicPeerResp == "enable") {
if (vpnIpsecRowObj[key].dynamicPeerRespFqdnPerPeerIdFqdn.length > 0) {
isFqdnCfg = true;
fqdnVal = vpnIpsecRowObj[key].dynamicPeerRespFqdnPerPeerIdFqdn;
} else {
isFqdnCfg = true;
fqdnVal = "any";
}
}
if (vpnIpsecRowObj[key].preSharedKey && (vpnIpsecRowObj[key].preSharedKey.trim() !== "******")) {
var nkey = vpnIpsecRowObj[key].preSharedKey.trim();
cmd = (viewOnly) ? "crypto-local isakmp key \"" : ikeCmdPerfix + "crypto-local isakmp key \"";
cmd2 = "\" address " + vpnIpsecRowObj[key].peerGateway + " netmask 255.255.255.255";
if (viewOnly) {
nkey = vpnIpsecRowObj[key].preSharedKey.replace(re, "\*");
if (isFqdnCfg) {
commandlist[commandlist.length] = cmd + nkey + "\" fqdn" + (fqdnVal.match("any") ? "-any" : " " + fqdnVal);
} else {
commandlist[commandlist.length] = cmd + nkey + cmd2;
}
} else {
if (isFqdnCfg) {
commandlist[commandlist.length] = cmd + WebUtil.fixpasswdCMD(nkey) + "\" fqdn" + (fqdnVal.match("any") ? "-any" : " " + fqdnVal);
} else {
commandlist[commandlist.length] = cmd + WebUtil.fixpasswdCMD(nkey) + cmd2;
}
}
}
extraCMd = true;
}
if (extraCMd)
commandlist[commandlist.length] = "!";
}
}
}
if ((this.vpnDPd != remoteNodeTablesData.vpnDpdData.dpdEnable) || (this.vpnDpdIdleTimeout != remoteNodeTablesData.vpnDpdData.dpdIdleTimeout) || (this.vpnDpdRetryTimeout != remoteNodeTablesData.vpnDpdData.dpdRetryTimeout) || (this.vpnDpdRetryAttempt != remoteNodeTablesData.vpnDpdData.dpdRetryAttempt)) {
var prefix_cmd = "branch-config-group " + this.selectedProfile + " ";
if (this.vpnDPd == "enable")
commandlist[commandlist.length] = (viewOnly) ? prefix_cmd + "crypto-local isakmp dpd idle-timeout " + this.vpnDpdIdleTimeout + " retry-timeout " + this.vpnDpdRetryTimeout + " retry-attempts " + this.vpnDpdRetryAttempt + " " : prefix_cmd + "$ crypto-local isakmp dpd idle-timeout " + this.vpnDpdIdleTimeout + " retry-timeout " + this.vpnDpdRetryTimeout + " retry-attempts " + this.vpnDpdRetryAttempt + " ";
else if ((remoteNodeTablesData.vpnDpdData.dpdEnable != this.vpnDPd) && (this.vpnDPd == "disable")) {
commandlist[commandlist.length] = (viewOnly) ? prefix_cmd + "no crypto-local isakmp dpd " : prefix_cmd + "$ no crypto-local isakmp dpd ";
}
}
}
if (param == 'WAN') {
var count = 0;
RemoteNodeCommonFunc.RowDetail("wanTable", param);
var wanRowObj = RemoteNodeCommonFunc.wanRowObjAssign;
var selProf = document.getElementById("profileList_wan").value;
var NewAuthSurvivabality = document.getElementById("authSurvivability").checked ? "enable" : "disable";
var NewCacheLifetime = document.getElementById("lcl").value;
var prefix_cmd = "branch-config-group " + selProf + " ";
if (deletedCaCert.length > 0) {
for (var c2 = 0; c2 < deletedCaCert.length; c2++) {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "no branch-ca-cert " + deletedCaCert[c2];
} else {
commandlist[commandlist.length] = prefix_cmd + " $ no branch-ca-cert \"" + deletedCaCert[c2] + "\" ";
}
}
}
if (newPushedCaCertList.length > 0) {
for (var c1 = 0; c1 < newPushedCaCertList.length; c1++) {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "branch-ca-cert " + newPushedCaCertList[c1];
} else {
commandlist[commandlist.length] = prefix_cmd + " $ branch-ca-cert \"" + newPushedCaCertList[c1] + "\" ";
}
}
}
if (remoteNodeTablesData.rnpServerCert.authStatus !== NewAuthSurvivabality) {
if (NewAuthSurvivabality == "enable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "aaa auth-survivability enable";
else
commandlist[commandlist.length] = prefix_cmd + "$ aaa auth-survivability enable";
}
if (NewAuthSurvivabality == "disable") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no aaa auth-survivability enable";
else
commandlist[commandlist.length] = prefix_cmd + "$ no aaa auth-survivability enable";
}
}
if (remoteNodeTablesData.rnpServerCert.cacheLifetime !== NewCacheLifetime) {
if (NewCacheLifetime !== "") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "aaa auth-survivability cache-lifetime " + NewCacheLifetime + "";
else
commandlist[commandlist.length] = prefix_cmd + "$ aaa auth-survivability cache-lifetime " + NewCacheLifetime + "";
}
if (NewCacheLifetime == "") {
if (viewOnly)
commandlist[commandlist.length] = prefix_cmd + "no aaa auth-survivability cache-lifetime";
else
commandlist[commandlist.length] = prefix_cmd + "$ no aaa auth-survivability cache-lifetime";
}
}
var servercertList = remote_node_config.removeDuplicatesInPlace(remoteNodeTablesData.rnpServerCert);
if (document.getElementById('asc').value != remoteNodeTablesData.rnpServerCert.serverCert) {
if (document.getElementById('asc').value != "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "aaa auth-survivability server-cert \"" + document.getElementById('asc').value + "\" ";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ aaa auth-survivability server-cert \"" + document.getElementById('asc').value + "\" ";
}
} else {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "no aaa auth-survivability server-cert ";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ no aaa auth-survivability server-cert ";
}
}
}
var wanHelthCheckInfo = remoteNodeTablesData.wanHelthCheckFinalObj;
if (wanHelthCheckInfo.length == 0) {
wanHelthCheckInfo['helthChk'] = "default";
wanHelthCheckInfo['mode'] = "None";
wanHelthCheckInfo['frequency'] = "10";
wanHelthCheckInfo['burstsize'] = "5";
wanHelthCheckInfo['retries'] = '5';
}
var healthStatusId = document.getElementById("uplink_health_status");
var healthNewStatus = "";
if (healthStatusId.checked) {
healthNewStatus = "enable";
} else {
healthNewStatus = "disable";
}
if (healthNewStatus !== remoteNodeTablesData.healthStatus) {
commandlist[commandlist.length] = (viewOnly) ? (prefix_cmd + "uplink health-check " + healthNewStatus) : (prefix_cmd + "$uplink health-check " + healthNewStatus);
}
var wanHealthCheckValue = document.getElementById("wanHealthChkIpFqdn").value;
if (remoteNodeTablesData.healthIPFqdn != "" && remoteNodeTablesData.healthIPFqdn != wanHealthCheckValue && wanHealthCheckValue == "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "no uplink health-check ip";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ no uplink health-check ip";
}
} else if (remoteNodeTablesData.healthIPFqdn != wanHealthCheckValue && wanHealthCheckValue != "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "uplink health-check ip \"" + wanHealthCheckValue + "\" ";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ uplink health-check ip \"" + wanHealthCheckValue + "\" ";
}
}
var probInterval = document.getElementById("probInterval").value;
var probPocketBrustVal = document.getElementById("probPocketBrust").value;
var probPocketRetries = document.getElementById("wanretries").value;
var probmodeVal = document.getElementById("probmode").value == 'None' ? "" : 'ping';
if (wanHelthCheckInfo[0].frequency != "" && wanHelthCheckInfo[0].frequency != probInterval && probInterval != "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe default frequency \"" + probInterval + "\" ";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe default frequency \"" + probInterval + "\" ";
}
}
if (wanHelthCheckInfo[0].frequency != "" && probInterval == "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe default no frequency";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe default no frequency";
}
}
if (wanHelthCheckInfo[0].burstsize != "" && wanHelthCheckInfo[0].burstsize != probPocketBrustVal && probPocketBrustVal != "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe default burst-size \"" + probPocketBrustVal + "\" ";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe default burst-size \"" + probPocketBrustVal + "\" ";
}
}
if (wanHelthCheckInfo[0].burstsize != "" && probPocketBrustVal == "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe default no burst-size";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe default no burst-size";
}
}
if (wanHelthCheckInfo[0].mode != "" && wanHelthCheckInfo[0].mode != probmodeVal && probmodeVal != "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe default mode \"" + probmodeVal + "\" ";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe default mode \"" + probmodeVal + "\" ";
}
}
if (wanHelthCheckInfo[0].mode != "" && probmodeVal == "") {
if (viewOnly) {
} else {
}
}
if (wanHelthCheckInfo[0].retries != "" && wanHelthCheckInfo[0].retries != probPocketRetries && probPocketRetries != "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe default retries \"" + probPocketRetries + "\" ";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe default retries \"" + probPocketRetries + "\" ";
}
}
if (wanHelthCheckInfo[0].retries != "" && wanHelthCheckInfo[0].retries != probPocketRetries && probPocketRetries == "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe default no retries";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe default no retries";
}
}
var wanHelthCheckInfo_hc = remoteNodeTablesData.wanHelthCheckProfileFinalObj;
if (wanHelthCheckInfo_hc.length == 0) {
wanHelthCheckInfo_hc['helthChk'] = "health-check";
wanHelthCheckInfo_hc['mode'] = "None";
wanHelthCheckInfo_hc['frequency'] = "10";
wanHelthCheckInfo_hc['burstsize'] = "5";
wanHelthCheckInfo_hc['retries'] = '3';
wanHelthCheckInfo_hc['retries'] = false;
}
var probInterval_hc = document.getElementById("probInterval_hc").value;
var probPocketBrustVal_hc = document.getElementById("probPocketBrust_hc").value;
var probPocketRetries_hc = document.getElementById("wanretries_hc").value;
var probmodeVal_hc = document.getElementById("probmode_hc").value;
var probjitter_hc = document.getElementById("jitter_hc").checked;
if (wanHelthCheckInfo_hc[0].frequency != "" && wanHelthCheckInfo_hc[0].frequency != probInterval_hc && probInterval_hc != "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe health-check frequency \"" + probInterval_hc + "\" ";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe health-check frequency \"" + probInterval_hc + "\" ";
}
}
if (wanHelthCheckInfo_hc[0].frequency != "" && probInterval_hc == "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe health-check no frequency";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe health-check no frequency";
}
}
if (wanHelthCheckInfo_hc[0].burstsize != "" && wanHelthCheckInfo_hc[0].burstsize != probPocketBrustVal_hc && probPocketBrustVal_hc != "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe health-check burst-size \"" + probPocketBrustVal_hc + "\" ";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe health-check burst-size \"" + probPocketBrustVal_hc + "\" ";
}
}
if (wanHelthCheckInfo_hc[0].burstsize != "" && probPocketBrustVal_hc == "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe health-check no burst-size";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe health-check no burst-size";
}
}
if ((wanHelthCheckInfo_hc[0].mode == "udp" || wanHelthCheckInfo_hc[0].mode == "ping") && probmodeVal_hc == 'None') {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe health-check no mode";
}
if (wanHelthCheckInfo_hc[0].mode != "" && wanHelthCheckInfo_hc[0].mode != probmodeVal_hc && probmodeVal_hc != "" && probmodeVal_hc != 'None') {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe health-check mode \"" + probmodeVal_hc + "\" ";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe health-check mode \"" + probmodeVal_hc + "\" ";
}
}
if (wanHelthCheckInfo_hc[0].retries != "" && wanHelthCheckInfo_hc[0].retries != probPocketRetries_hc && probPocketRetries_hc != "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe health-check retries \"" + probPocketRetries_hc + "\" ";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe health-check retries \"" + probPocketRetries_hc + "\" ";
}
}
if (wanHelthCheckInfo_hc[0].retries != "" && wanHelthCheckInfo_hc[0].retries != probPocketRetries_hc && probPocketRetries_hc == "") {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe health-check no retries";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe health-check no retries";
}
}
if (wanHelthCheckInfo_hc[0].jitter == true && probjitter_hc == false) {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe health-check no jitter";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe health-check no jitter";
}
}
if (wanHelthCheckInfo_hc[0].jitter == false && wanHelthCheckInfo_hc[0].jitter != probjitter_hc && probjitter_hc == true && probmodeVal_hc == 'udp') {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "ip probe health-check jitter";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ ip probe health-check jitter";
}
}
var wlanOptimInfo = remoteNodeTablesData.wlanOptim;
var compressionVal = document.getElementById("compression").value;
if (wlanOptimInfo.status != compressionVal && compressionVal == 'Disabled') {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "crypto-local isakmp disable-ipcomp";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ crypto-local isakmp disable-ipcomp";
}
}
if (wlanOptimInfo.status != compressionVal && compressionVal == 'Enabled') {
if (viewOnly) {
commandlist[commandlist.length] = prefix_cmd + "no crypto-local isakmp disable-ipcomp";
} else {
commandlist[commandlist.length] = prefix_cmd + " $ no crypto-local isakmp disable-ipcomp";
}
}
for (var wanKey = 0; wanKey < wanRowObj.length; wanKey++) {
if (wanRowObj[wanKey].action == 'add') {
if (wanRowObj[wanKey].uplinkVal != "") {
var interfacetype = (wanRowObj[wanKey].uplinkVal == "cellular") ? "" : "gigabitethernet";
if (viewOnly) {
var prefix1_cmd = prefix_cmd + "interface " + interfacetype + " \"" + wanRowObj[wanKey].uplinkVal + "\" ";
} else {
var prefix1_cmd = prefix_cmd + "$ interface " + interfacetype + " \"" + wanRowObj[wanKey].uplinkVal + "\" ";
}
commandlist[commandlist.length] = prefix1_cmd;
}
if (wanRowObj[wanKey].app == 'app' && wanRowObj[wanKey].appName != "" && wanRowObj[wanKey].bwName != "" && wanRowObj[wanKey].upstream == 'upstream') {
commandlist[commandlist.length] = prefix1_cmd + 'bandwidth-contract \"' + wanRowObj[wanKey].app + '\" "' + wanRowObj[wanKey].appName + '\" "' + wanRowObj[wanKey].bwName + '\" "' + wanRowObj[wanKey].upstream + "\"";
}
if (wanRowObj[wanKey].app == 'app' && wanRowObj[wanKey].appName != "" && wanRowObj[wanKey].bwName != "" && wanRowObj[wanKey].downstream == 'downstream') {
commandlist[commandlist.length] = prefix1_cmd + 'bandwidth-contract \"' + wanRowObj[wanKey].app + '\" "' + wanRowObj[wanKey].appName + '\" "' + wanRowObj[wanKey].bwName + '\" "' + wanRowObj[wanKey].downstream + "\"";
}
if (wanRowObj[wanKey].cat == 'appcategory' && wanRowObj[wanKey].catName != "" && wanRowObj[wanKey].bwName != "" && wanRowObj[wanKey].upstream == 'upstream') {
commandlist[commandlist.length] = prefix1_cmd + 'bandwidth-contract \"' + wanRowObj[wanKey].cat + '\" "' + wanRowObj[wanKey].catName + '\" "' + wanRowObj[wanKey].bwName + '\" "' + wanRowObj[wanKey].upstream + "\"";
}
if (wanRowObj[wanKey].cat == 'appcategory' && wanRowObj[wanKey].catName != "" && wanRowObj[wanKey].bwName != "" && wanRowObj[wanKey].downstream == 'downstream') {
commandlist[commandlist.length] = prefix1_cmd + 'bandwidth-contract \"' + wanRowObj[wanKey].cat + '\" "' + wanRowObj[wanKey].catName + '\" "' + wanRowObj[wanKey].bwName + '\" "' + wanRowObj[wanKey].downstream + "\"";
}
if (wanRowObj[wanKey].exclude == 'exclude app' && wanRowObj[wanKey].appName != "") {
commandlist[commandlist.length] = prefix1_cmd + 'bandwidth-contract ' + wanRowObj[wanKey].exclude + '\ "' + wanRowObj[wanKey].appName + "\"";
}
if (wanRowObj[wanKey].exclude == 'exclude appcategory' && wanRowObj[wanKey].catName != "") {
commandlist[commandlist.length] = prefix1_cmd + 'bandwidth-contract ' + wanRowObj[wanKey].exclude + '\ "' + wanRowObj[wanKey].catName + "\"";
}
if (wanRowObj[wanKey].bwName != '' && wanRowObj[wanKey].upstream == 'upstream' && wanRowObj[wanKey].appName == "" && wanRowObj[wanKey].app == '' && wanRowObj[wanKey].catName == "" && wanRowObj[wanKey].cat == '') {
commandlist[commandlist.length] = prefix1_cmd + 'bandwidth-contract \"' + wanRowObj[wanKey].bwName + '\" "' + wanRowObj[wanKey].upstream + "\"";
}
if (wanRowObj[wanKey].bwName != '' && wanRowObj[wanKey].downstream == 'downstream' && wanRowObj[wanKey].appName == "" && wanRowObj[wanKey].app == '' && wanRowObj[wanKey].catName == "" && wanRowObj[wanKey].cat == '') {
commandlist[commandlist.length] = prefix1_cmd + 'bandwidth-contract \"' + wanRowObj[wanKey].bwName + '\" "' + wanRowObj[wanKey].downstream + "\"";
}
} else if (wanRowObj[wanKey].action == 'delete') {
if (wanRowObj[wanKey].uplinkVal != "") {
var interfacetype = (wanRowObj[wanKey].uplinkVal == "cellular") ? "" : "gigabitethernet";
if (viewOnly) {
var prefix1_cmd = prefix_cmd + "interface " + interfacetype + " \"" + wanRowObj[wanKey].uplinkVal + "\" ";
} else {
var prefix1_cmd = prefix_cmd + "$ interface " + interfacetype + " \"" + wanRowObj[wanKey].uplinkVal + "\" ";
}
commandlist[commandlist.length] = prefix1_cmd;
}
if (wanRowObj[wanKey].app == 'app' && wanRowObj[wanKey].appName != "" && wanRowObj[wanKey].bwName != "" && wanRowObj[wanKey].upstream == 'upstream') {
commandlist[commandlist.length] = prefix1_cmd + 'no bandwidth-contract \"' + wanRowObj[wanKey].app + '\" "' + wanRowObj[wanKey].appName + '\" "' + wanRowObj[wanKey].bwName + '\" "' + wanRowObj[wanKey].upstream + "\"";
}
if (wanRowObj[wanKey].app == 'app' && wanRowObj[wanKey].appName != "" && wanRowObj[wanKey].bwName != "" && wanRowObj[wanKey].downstream == 'downstream') {
commandlist[commandlist.length] = prefix1_cmd + 'no bandwidth-contract \"' + wanRowObj[wanKey].app + '\" "' + wanRowObj[wanKey].appName + '\" "' + wanRowObj[wanKey].bwName + '\" "' + wanRowObj[wanKey].downstream + "\"";
}
if (wanRowObj[wanKey].cat == 'appcategory' && wanRowObj[wanKey].catName != "" && wanRowObj[wanKey].bwName != "" && wanRowObj[wanKey].upstream == 'upstream') {
commandlist[commandlist.length] = prefix1_cmd + 'no bandwidth-contract \"' + wanRowObj[wanKey].cat + '\" "' + wanRowObj[wanKey].catName + '\" "' + wanRowObj[wanKey].bwName + '\" "' + wanRowObj[wanKey].upstream + "\"";
}
if (wanRowObj[wanKey].cat == 'appcategory' && wanRowObj[wanKey].catName != "" && wanRowObj[wanKey].bwName != "" && wanRowObj[wanKey].downstream == 'downstream') {
commandlist[commandlist.length] = prefix1_cmd + 'no bandwidth-contract \"' + wanRowObj[wanKey].cat + '\" "' + wanRowObj[wanKey].catName + '\" "' + wanRowObj[wanKey].bwName + '\" "' + wanRowObj[wanKey].downstream + "\"";
}
if (wanRowObj[wanKey].exclude == 'exclude app' && wanRowObj[wanKey].appName != "") {
commandlist[commandlist.length] = prefix1_cmd + 'no bandwidth-contract ' + wanRowObj[wanKey].exclude + '\ "' + wanRowObj[wanKey].appName + "\"";
}
if (wanRowObj[wanKey].exclude == 'exclude appcategory' && wanRowObj[wanKey].catName != "") {
commandlist[commandlist.length] = prefix1_cmd + 'no bandwidth-contract ' + wanRowObj[wanKey].exclude + '\ "' + wanRowObj[wanKey].catName + "\"";
}
if (wanRowObj[wanKey].bwName != '' && wanRowObj[wanKey].upstream == 'upstream' && wanRowObj[wanKey].appName == "" && wanRowObj[wanKey].app == '' && wanRowObj[wanKey].catName == "" && wanRowObj[wanKey].cat == '') {
commandlist[commandlist.length] = prefix1_cmd + 'no bandwidth-contract \"' + wanRowObj[wanKey].bwName + '\" "' + wanRowObj[wanKey].upstream + "\"";
}
if (wanRowObj[wanKey].bwName != '' && wanRowObj[wanKey].downstream == 'downstream' && wanRowObj[wanKey].appName == "" && wanRowObj[wanKey].app == '' && wanRowObj[wanKey].catName == "" && wanRowObj[wanKey].cat == '') {
commandlist[commandlist.length] = prefix1_cmd + 'no bandwidth-contract \"' + wanRowObj[wanKey].bwName + '\" "' + wanRowObj[wanKey].downstream + "\"";
}
}
}
if ((document.getElementById('panPortalIp').value != remoteNodeTablesData.rnpServerCert.panHost) || (document.getElementById('panGpCert').value != remoteNodeTablesData.rnpServerCert.panCert) || (document.getElementById('panPortalUserName').value != remoteNodeTablesData.rnpServerCert.panCertUser) || (document.getElementById('panPortalPassword').value != remoteNodeTablesData.rnpServerCert.panCertPassword)) {
if ((document.getElementById('panPortalIp').value != "") && (document.getElementById('panGpCert').value != "")) {
if (viewOnly) {
commandlist[commandlist.length] = "pan-option";
commandlist[commandlist.length] = "portal \"" + document.getElementById('panPortalIp').value + "\" cert \"" + document.getElementById('panGpCert').value + "\" username \"" + document.getElementById('panPortalUserName').value + "\" password *********";
commandlist[commandlist.length] = "!";
} else {
commandlist[commandlist.length] = prefix_cmd + "$pan-options";
commandlist[commandlist.length] = prefix_cmd + "$pan-options portal \"" + document.getElementById('panPortalIp').value + "\" cert \"" + document.getElementById('panGpCert').value + "\" username \"" + document.getElementById('panPortalUserName').value + "\" password \"" + document.getElementById('panPortalPassword').value + "\"";
commandlist[commandlist.length] = "!";
}
} else if (document.getElementById('panPortalIp').value == "") {
if (viewOnly) {
commandlist[commandlist.length] = "pan-options";
commandlist[commandlist.length] = "no portal";
commandlist[commandlist.length] = "!";
} else {
commandlist[commandlist.length] = prefix_cmd + "$ pan-option no portal";
commandlist[commandlist.length] = "!";
}
}
}
}
if (param == 'whitelist') {
RemoteNodeCommonFunc.RowDetail("whitelistTable", param);
var whiteListRowObj = RemoteNodeCommonFunc.whiteListRowObjAssign;
for (var whiteListKey = 0; whiteListKey < whiteListRowObj.length; whiteListKey++) {
if (whiteListRowObj[whiteListKey].action == 'add') {
var macAddress = whiteListRowObj[whiteListKey].macAddr;
var hostName = whiteListRowObj[whiteListKey].hostname;
var profileName = whiteListRowObj[whiteListKey].profileName;
if (hostName != "") {
commandlist[commandlist.length] = "local-userdb-branch add mac-address \"" + macAddress + "\" branch-config-group \"" + profileName + "\" name \"" + hostName + "\"";
} else {
commandlist[commandlist.length] = "local-userdb-branch add mac-address \"" + macAddress + "\" branch-config-group \"" + profileName + "\"";
}
} else if (whiteListRowObj[whiteListKey].action == 'edit') {
for (var w = 0; w < whiteListData.length; w++) {
var modifiedProfName = "";
var modifiedHostName = "";
var macAddrModify = "";
if (whiteListData[w][0] == whiteListRowObj[whiteListKey].macAddr) {
macAddrModify = whiteListRowObj[whiteListKey].macAddr;
if (whiteListData[w][1] != whiteListRowObj[whiteListKey].profileName) {
modifiedProfName = whiteListRowObj[whiteListKey].profileName;
commandlist[commandlist.length] = "local-userdb-branch modify mac-address \"" + macAddrModify + "\" branch-config-group \"" + modifiedProfName + "\"";
}
if (whiteListData[w][2] != whiteListRowObj[whiteListKey].hostname) {
modifiedHostName = whiteListRowObj[whiteListKey].hostname == "" ? " " : whiteListRowObj[whiteListKey].hostname;
commandlist[commandlist.length] = "local-userdb-branch modify mac-address \"" + macAddrModify + "\" name \"" + modifiedHostName + "\"";
}
}
}
} else if (whiteListRowObj[whiteListKey].action == 'delete') {
var macAddress = whiteListRowObj[whiteListKey].macAddr;
commandlist[commandlist.length] = "local-userdb-branch del mac-address \"" + macAddress + "\"";
}
}
}
return commandlist;
}
this.getResult = function () {
var msg = "Operation Performed Successfully.";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td><font color='blue'>" + msg + "</font>";
tableHTML += "</td></tr>";
tableHTML += "</table>";
var result = document.getElementById('result');
result.innerHTML = tableHTML;
}
this.toggleCommands = function (srcElem, page) {
var cmdDiv = document.getElementById('commands');
var resDiv = document.getElementById('result');
if (cmdDiv.style.display == "block") {
cmdDiv.style.display = "none";
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "View Commands";
} else {
var validationErrorMsg = RemoteNodeValidation.validateFields(page);
if (validationErrorMsg.length > 0) {
alert(validationErrorMsg);
} else {
var tempCliCmds = remote_node_config.viewCommands(page, true);
if (tempCliCmds == "err") {
return;
}
var dispCliCmds = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
if (tempCliCmds && tempCliCmds.length > 0) {
var y = 0;
var strquotes = '"';
var re = new RegExp(strquotes, 'g');
tableHTML += tempCliCmds[y].replace(re, "");
for (var x = 0; x < tempCliCmds.length; x++) {
var incCnt = x + 1;
if (tempCliCmds.length) {
var str1 = tempCliCmds[y].replace(re, "");
var str2 = tempCliCmds[x].replace(re, "");
if ((str2.indexOf(str1) == -1) && (str2.match("spanning-tree forward-time") || str2.match("spanning-tree mode") || str2.match("spanning-tree hello-time") || str2.match("spanning-tree max-age") || str2.match("spanning-tree priority"))) {
tableHTML += "&nbsp;&nbsp;&nbsp;&nbsp;" + str2 + "<br>";
}
else {
if (str1 != '!' && str2 != '!' && ((str2.indexOf(str1)) !== -1)) {
tableHTML += "&nbsp;&nbsp;&nbsp;&nbsp;" + (str2.split(str1))[1] + "<br>";
} else {
tableHTML += str2 + "<br>";
y = x;
}
}
}
}
} else {
tableHTML += WebUtil.noChangeMsg + "<br>";
}
tableHTML += "</td></tr>";
tableHTML += "</table>";
var vm = document.getElementById('commands');
vm.innerHTML = tableHTML;
cmdDiv.style.display = 'block';
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "Hide Commands";
}
}
}
this.exeCommand = function (command) {
var execCommand = "?" + command;
xDocsvs = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
if (xDocsvs != null) {
dataNode = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNode)) {
return;
}
return dataNode;
}
this.clearKeys = function () {
WebUtil.clearPassword("key", "verifykey");
}
this.onChangeFqdnRespPeer = function () {
var x = document.getElementsByName("fqdn_resp_opts");
var y = document.getElementsByName("fqdn_resp_peer");
if (!x[0].checked && !x[1].checked) {
x[0].checked = true;
}
y[0].disabled = x[0].checked;
y[0].style.backgroundColor = (x[0].checked) ? WebUtil.disabledColor : WebUtil.enabledColor;
y[0].value = x[0].checked ? "" : y[0].value;
}
this.ipsecVersionChange = function (version, ikev_policies) {
var vm = document.getElementById('ipsecVersion').value;
var ikePolicies = this.commandToGetPolicy();
var ikePolicyV1 = [];
var ikePolicyV2 = [];
var x = document.getElementsByName("ikev_policies")[0];
if (x.length > 1) {
for (var j = x.length - 1; j >= 1; j--) {
x.remove(j);
}
}
for (var i = 0; i < ikePolicies.length; i++) {
if ((ikePolicies[i].version == "v1") && (vm == "v1")) {
var option = document.createElement("option");
option.text = ikePolicies[i].prio;
option.value = ikePolicies[i].priority;
x.add(option);
} else if ((ikePolicies[i].version == "v2") && vm == "v2") {
var option = document.createElement("option");
option.text = ikePolicies[i].prio;
option.value = ikePolicies[i].priority;
x.add(option);
}
}
WebUtil.show('ikev2_ipcompressionRow', (vm == "v2"));
WebUtil.show('ikev2_factoryCertAuthRow', (vm == "v2"));
}
this.commandToGetPolicy = function () {
var cmd = "show crypto isakmp policy";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
alert("Error getting IKE policies");
return;
}
ikepolicies = new Array();
this.IKE_PRIORITY = "Protection suite priority";
this.IKE_DEFAULT_PRIORITY = "Default protection suite";
this.IKE_DEFAULT_RAP = "Default RAP";
this.IKE_DEFAULT_CLUSTER = "Default Cluster";
this.IKE_DEFAULT_IKEV2 = "Default IKEv2";
this.IKE_DEFAULT_SUITEB = "Default Suite-B";
this.IKE_ENC_ALGO = "encryption algorithm:";
this.IKE_HASH_ALGO = "hash algorithm:";
this.IKE_AUTH_ALGO = "authentication method:";
this.IKE_DH_GROUP = "Diffie-Hellman Group:";
this.IKE_LIFETIME = "lifetime:";
this.IKE_VERSION = "Version";
this.IKE_PRF = "PRF method:";
for (n = 1; n < dataNode.childNodes.length; n++) {
var val = dataNode.childNodes[n].firstChild.nodeValue;
var index = ikepolicies.length - 1;
if (val.match(new RegExp(/^((?:\S+\s+)+)suite\s+((?:priority\s+)|(?:for image upgrade\/downgrade\s+))?(\d+)\s*$/))) {
index = ikepolicies.length;
ikepolicies[index] = new Object();
if (val.indexOf(this.IKE_PRIORITY) != -1) {
ikepolicies[index].prio =
val.substring(this.IKE_PRIORITY.length + 1);
ikepolicies[index].priority = ikepolicies[index].prio;
} else if (val.indexOf(this.IKE_DEFAULT_PRIORITY) != -1) {
var default_prio = "";
if (val.match(new RegExp("Default protection (.*) ([0-9]*)"))) {
default_prio = RegExp.$2;
}
ikepolicies[index].prio = "Default protection" + " " + default_prio;
ikepolicies[index].priority = default_prio;
} else if (val.indexOf(this.IKE_DEFAULT_RAP) != -1) {
var default_rap_prio = "";
if (val.match(new RegExp("Default RAP (.*) ([0-9]*)"))) {
default_rap_prio = RegExp.$2;
}
ikepolicies[index].prio = "Default RAP" + " " + default_rap_prio;
ikepolicies[index].priority = default_rap_prio;
} else if (val.indexOf(this.IKE_DEFAULT_CLUSTER) != -1) {
var default_cluster_prio = "";
if (val.match(new RegExp("Default Cluster (.*) ([0-9]*)"))) {
default_cluster_prio = RegExp.$2;
}
ikepolicies[index].prio = "Default Cluster" + " " + default_cluster_prio;
ikepolicies[index].priority = default_cluster_prio;
} else if (val.indexOf(this.IKE_DEFAULT_IKEV2) != -1) {
var default_ikev2_prio = "";
if (val.match(new RegExp("Default IKEv2 (.*) ([0-9]*)"))) {
default_ikev2_prio = RegExp.$2;
}
ikepolicies[index].prio = "Default IKEV2" + " " + default_ikev2_prio;
ikepolicies[index].priority = default_ikev2_prio;
} else if (val.indexOf(this.IKE_DEFAULT_SUITEB) != -1) {
var default_suitb_prio = "";
if (val.match(new RegExp("Default Suite-B (.*) ([0-9]*)"))) {
default_suitb_prio = RegExp.$2;
}
ikepolicies[index].prio = "Default Suite-B" + " " + default_suitb_prio;
ikepolicies[index].priority = default_suitb_prio;
}
} else if (val.indexOf(this.IKE_VERSION) != -1) {
if (val.substring(this.IKE_VERSION.length + 2).indexOf('1') != -1)
ikepolicies[index].version = 'v1';
else if (val.substring(this.IKE_VERSION.length + 2).indexOf('2') != -1)
ikepolicies[index].version = 'v2';
}
}
return ikepolicies;
}
this.addTransformSet = function () {
var vm1 = document.getElementsByName('transformset')[0];
var transformset = vm1.value;
if (transformset == "")
tsets = new Array();
else
tsets = transformset.split(",");
if (tsets.length >= 4) {
alert("Cannot add more than 4 Transform-sets")
vm1.select();
return;
}
var vm = document.getElementsByName('selecttransformset')[0];
nval = vm.options[vm.selectedIndex].value;
for (var i = 0; i < tsets.length; i++) {
if (tsets[i] == nval)
return;
}
tsets[tsets.length] = vm.options[vm.selectedIndex].value;
vm1.value = tsets.toString();
}
this.onChangeFqdnPeerType = function () {
var i = 0,
f = false,
vm = null,
x = document.getElementsByName("fqdn_opts");
var y = document.getElementsByName("dynmically_addr_peer")[0];
var idlist = new Array("fqdn_init_row", "fqdn_resp_row1", "fqdn_resp_row2");
var keyword = (x && x[1].checked) ? "resp" : "init";
var bgColor = (y.checked) ? WebUtil.disabledColor : WebUtil.enabledColor;
var z = document.getElementsByName("fqdn_resp_opts");
keyword = (y && !y.checked) ? "initresp" : keyword;
if (y.checked) {
document.getElementById("ipsecDynamicPeerOption").style.display = "block";
} else {
document.getElementById("ipsecDynamicPeerOption").style.display = "none";
}
if (keyword == "init") {
document.getElementById('ipsecDynamicPeerInit').style.display = "block";
document.getElementsByName('ipsecDynamicPeerResponder')[0].style.display = "none";
document.getElementsByName('ipsecDynamicPeerResponder')[1].style.display = "none";
document.getElementsByName('fqdn_opts')[0].checked = true;
document.getElementsByName('fqdn_opts')[1].checked = false;
document.getElementsByName('fqdn_resp_opts')[0].checked = false;
document.getElementsByName('fqdn_resp_opts')[1].checked = false;
document.getElementsByName('fqdn_resp_peer')[0].value = "";
} else {
document.getElementById('ipsecDynamicPeerInit').style.display = "none";
}
if (keyword == "resp") {
document.getElementsByName('ipsecDynamicPeerResponder')[0].style.display = "block";
document.getElementsByName('ipsecDynamicPeerResponder')[1].style.display = "block";
document.getElementsByName('fqdn_opts')[1].checked = true;
document.getElementsByName('fqdn_opts')[0].checked = false;
document.getElementsByName('fqdn_init_id')[0].value = "";
} else {
document.getElementsByName('ipsecDynamicPeerResponder')[0].style.display = "none";
document.getElementsByName('ipsecDynamicPeerResponder')[1].style.display = "none";
}
}
this.selectSourceIp = function (id) {
if (id.value === 'ipaddress') {
document.getElementById('sourceipaddr').style.display = "";
document.getElementById('sourcevlan').style.display = "none";
document.getElementById('sourceIpaddr').focus();
} else if (id.value === 'vlan') {
document.getElementById('sourceipaddr').style.display = "none";
document.getElementById('sourcevlan').style.display = "";
document.getElementById('tVlan').focus();
} else if (id.value === 'controlleripaddress') {
document.getElementById('sourcevlan').style.display = "none";
document.getElementById('sourceipaddr').style.display = "none";
} else {
document.getElementById('sourcevlan').style.display = "none";
document.getElementById('sourceipaddr').style.display = "none";
}
}
this.operateOspfSection = function (id) {
if (id.checked) {
document.getElementById('ospfRowArea').style.display = "";
document.getElementById('ospfRouterIdRow').style.display = "";
document.getElementById('ospfRedistributeVlanRow').style.display = "";
document.getElementById('ospfAreaTypeIdRow').style.display = "";
if (document.getElementById('areaType').value == 'stub') {
document.getElementById('ospfNoSummary').style.display = "";
} else if (document.getElementById('areaType').value == 'default-cost') {
document.getElementById('ospfDefaultCost').style.display = "";
} else {
document.getElementById('ospfDefaultCost').style.display = "none";
document.getElementById('ospfNoSummary').style.display = "none";
}
} else {
document.getElementById('ospfRouterIdRow').style.display = "none";
document.getElementById('ospfRowArea').style.display = "none";
document.getElementById('ospfRedistributeVlanRow').style.display = "none";
document.getElementById('ospfAreaTypeIdRow').style.display = "none";
document.getElementById('ospfDefaultCost').style.display = "none";
document.getElementById('ospfNoSummary').style.display = "none";
}
}
this.changeAreaType = function (id) {
if (id.value == "default-cost") {
document.getElementById('ospfDefaultCost').style.display = "";
document.getElementById('ospfNoSummary').style.display = "none";
} else if (id.value == "stub") {
document.getElementById('ospfNoSummary').style.display = "";
document.getElementById('ospfDefaultCost').style.display = "none";
} else {
document.getElementById('ospfDefaultCost').style.display = "none";
document.getElementById('ospfNoSummary').style.display = "none";
}
}
this.selectDestIp = function (id, mainTable, btnLastName) {
var selectedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
var destIpVal = "";
if (selectedRowIndx != "") {
destIpVal = vm[selectedRowIndx].getElementsByTagName("td")[2].innerHTML;
}
var msteripaddressSts = true;
if (id.value === 'dipaddress') {
document.getElementById('destipaddress').style.display = "";
document.getElementById('destIpaddr').focus();
} else if (id.value === 'msteripaddress' && document.getElementById("mode").value == 'ip') {
if (document.getElementById('btnClickStatus').value == "edit") {
for (var r = 1; r < vm.length; r++) {
if (r != selectedRowIndx) {
if (vm[r].getElementsByTagName("td")[2].innerHTML == 'branch-master-ip') {
if (destIpVal == "") {
document.getElementById("tnldest").options[0].selected = 'selected';
}
if (destIpVal.match(".")) {
document.getElementById("tnldest").options[1].selected = 'selected';
}
if (destIpVal.match("branch-master-ip")) {
document.getElementById("tnldest").options[2].selected = 'selected';
}
alert("Only one L2/L3 GRE tunnel is allowed with tunnel destination as masterip.");
msteripaddressSts = false;
}
}
}
} else if (document.getElementById('btnClickStatus').value == "add") {
for (var r = 1; r < vm.length; r++) {
if (vm[r].getElementsByTagName("td")[2].innerHTML == 'branch-master-ip') {
document.getElementById("tnldest").options[0].selected = 'selected';
alert("Only one L2/L3 GRE tunnel is allowed with tunnel destination as masterip.");
msteripaddressSts = false;
}
}
}
if (msteripaddressSts) {
document.getElementById('destipaddress').style.display = "none";
}
} else {
document.getElementById('destipaddress').style.display = "none";
}
}
this.getMode = function (id) {
if (id.value == 'protocolnumber') {
document.getElementById('protonum').style.display = "";
document.getElementById('pn').focus();
document.getElementById('rangeRow').style.display = "none";
document.getElementById('tunnelVLAN').style.display = "";
document.getElementById('tunnelRouteAcl').style.display = "none";
} else if (id.value == "ip") {
document.getElementById("startIp").value = "";
document.getElementById('endIp').value = "";
document.getElementById('protonum').style.display = "none";
document.getElementById('rangeRow').style.display = "";
document.getElementById('tunnelVLAN').style.display = "none";
document.getElementById('tunnelRouteAcl').style.display = "";
}
}
this.selectTunnelAlive = function (id) {
var heartbeatIntervalId = document.getElementById('hertbeatInterval');
var heartbeatRetriesId = document.getElementById('hertbeatRetries');
var intervalId = document.getElementById('interval');
var retriesId = document.getElementById('retries');
if (id.value == 'theartbeat') {
heartbeatIntervalId.style.display = "";
heartbeatRetriesId.style.display = "";
intervalId.focus();
intervalId.value = (intervalId.value == "") ? "10" : intervalId.value;
retriesId.value = (retriesId.value == "") ? "3" : retriesId.value;
} else {
heartbeatIntervalId.style.display = "none";
heartbeatRetriesId.style.display = "none";
}
}
this.getNewTableValueForTunnel = function (parentTable, btnLastName, action) {
if (parentTable == 'rnpIpsecTable') {
var errorErrorMsg = RemoteNodeValidation.ipsecValidation();
} else {
var errorErrorMsg = RemoteNodeValidation.tunnelValidation(parentTable, btnLastName, action);
}
if (errorErrorMsg.length > 0) {
alert(errorErrorMsg);
} else {
if (parentTable == 'rnpIpsecTable') {
var name = document.getElementById('ipsecName') ? document.getElementById('ipsecName').value : "";
var dstNatType = document.getElementsByName('dstType')[0].checked ? "ip" : "any";
var dstNat = (dstNatType == "ip") ? document.getElementById('ipsecDstNat').value : (dstNatType == "any") ? "Any" : "";
var dstSubnetMask = (dstNatType == "ip") ? document.getElementById('ipsecDstSubNetMask').value : (dstNatType == "any") ? "Any" : "";
var priority = document.getElementById('ipsecPriority') ? document.getElementById('ipsecPriority').value : "";
var status = document.getElementById('ipsecStatus').checked ? "disable" : "enable";
var srcNat = document.getElementById('ipsecSrcNat') ? document.getElementById('ipsecSrcNat').value : "";
var srcNatMak = document.getElementById('ipsecSrcSubNetMask') ? document.getElementById('ipsecSrcSubNetMask').value : "";
var srcNatType = document.getElementsByName('SrcType')[0].checked ? "ip" : document.getElementsByName('SrcType')[1].checked ? "vlan" : "any";
var srcNatVlan = document.getElementById('selectSrcNatVlan').value;
var peerGateway = document.getElementsByName('peer')[0] ? document.getElementsByName('peer')[0].value : "";
var peerCert = document.getElementById('ipsecPeerCertName') ? document.getElementById('ipsecPeerCertName').value : "";
var securityLifetimeSec = document.getElementById('ipsecSecurityLifetimeSec') ? document.getElementById('ipsecSecurityLifetimeSec').value : "";
var securityLifetimedef = document.getElementsByName('lifetimesecsdef')[0].checked ? "enable" : "disable";
var securitylifetimeKB = document.getElementById('ipsecSecurityLifetimeKB') ? document.getElementById('ipsecSecurityLifetimeKB').value : "";
var securitylifetimeKBdef = document.getElementsByName('lifetimekbdef')[0].checked ? "enable" : "disable";
var version = document.getElementById('ipsecVersion') ? document.getElementById('ipsecVersion').value : "";
var ikevpolicies = document.getElementsByName('ikev_policies')[0] ? document.getElementsByName('ikev_policies')[0].value : "";
var vlan = document.getElementsByName('ipsecVlan')[0] ? document.getElementsByName('ipsecVlan')[0].value : "";
var pef = document.getElementById('ipsecPEF') ? document.getElementById('ipsecPEF').value : "";
var preconnect = document.getElementById('ipsecPreConnect').checked ? "enable" : "disable";
var trustedtunnel = document.getElementById('ipsecTrustedTunnel').checked ? "enable" : "disable";
var enforceNatt = document.getElementById('ipsecNatt').checked ? "enable" : "disable";
var transformSet = document.getElementsByName('transformset')[0] ? document.getElementsByName('transformset')[0].value : "";
var dynamicpeer = document.getElementsByName('dynmically_addr_peer')[0].checked ? "enable" : "disable";
var dynamicpeerInit = document.getElementsByName('fqdn_opts')[0].checked ? "enable" : "disable";
var dynamicpeerInitFqdn = document.getElementsByName('fqdn_init_id')[0] ? document.getElementsByName('fqdn_init_id')[0].value : "";
var dynamicpeerResp = document.getElementsByName('fqdn_opts')[1].checked ? "enable" : "disable";
var dynamicpeerRespFqdnallpeer = document.getElementsByName('fqdn_resp_opts')[0] ? ((document.getElementsByName('fqdn_resp_opts')[0].checked) ? "enable" : "disable") : "";
var dynamicPeerRespFqdnPerPeerId = document.getElementsByName('fqdn_resp_opts')[1] ? ((document.getElementsByName('fqdn_resp_opts')[1].checked) ? "enable" : "disable") : "";
var dynamicPeerRespFqdnPerPeerIdFqdn = document.getElementsByName('fqdn_resp_peer')[0] ? document.getElementsByName('fqdn_resp_peer')[0].value : "";
var sharedkeystatus = document.getElementsByName('assocType')[0].checked ? "enable" : "disable";
var sharedkey = document.getElementById('ikepassword') ? document.getElementById('ikepassword').value : "";
var certificatestatus = document.getElementsByName('assocType')[1].checked ? "enable" : "disable";
var servercert = document.getElementsByName('ike_serverCert')[0] ? document.getElementsByName('ike_serverCert')[0].value : "";
var cacert = document.getElementsByName('ike_caCert')[0] ? document.getElementsByName('ike_caCert')[0].value : "";
var cryptoIpCompression = document.getElementById('ipcompressionVpn').checked ? "enable" : "disable";
var cryptoFactoryCertAuth = document.getElementById('factoryCertAuthVpn').checked ? "enable" : "disable";
var peerDataToDisplay = "";
if (securityLifetimeSec != "")
remote_node_config.onChangeLifetimeDef("lifetimesecsdef", "lifetimesecs", securityLifetimeSec);
if (securitylifetimeKB != "")
remote_node_config.onChangeLifetimeDef("lifetimesecsdef", "lifetimekb", securitylifetimeKB);
if (dynamicpeer == "enable") {
peerDataToDisplay = ((dynamicpeerInit == "enable") ? ("Initiator(" + dynamicpeerInitFqdn + ")") : "");
if (dynamicpeerResp == "enable") {
peerDataToDisplay = ((dynamicpeerRespFqdnallpeer == "enable") ? ("Responder(Any)") : ((dynamicPeerRespFqdnPerPeerId == "enable") ? ("Responder(" + dynamicPeerRespFqdnPerPeerIdFqdn + ")") : ""))
}
}
var newDataArr = new Array();
newDataArr = [name, dstNat, dstSubnetMask, peerDataToDisplay,
priority, status, srcNat, srcNatMak, peerGateway, peerCert,
securityLifetimeSec, securityLifetimedef, securitylifetimeKB,
securitylifetimeKBdef, version, ikevpolicies, vlan, pef, preconnect,
trustedtunnel, enforceNatt, transformSet, dynamicpeer, dynamicpeerInit,
dynamicpeerInitFqdn, dynamicpeerResp, dynamicpeerRespFqdnallpeer,
dynamicPeerRespFqdnPerPeerId, dynamicPeerRespFqdnPerPeerIdFqdn, sharedkeystatus,
sharedkey, certificatestatus, servercert, cacert, srcNatType,
srcNatVlan, cryptoIpCompression, cryptoFactoryCertAuth, dstNatType
];
} else {
var tnlId = document.getElementById('tunnelid').value;
var sourceValue = "";
var id = document.getElementById('tnlsrc').value;
if (id === 'controlleripaddress') {
sourceValue = oemString.toLowerCase() + "-ip";
} else if (id === 'ipaddress') {
sourceValue = document.getElementById('sourceIpaddr').value;
} else if (id === 'vlan') {
sourceValue = document.getElementById('tVlan').value;
}
var destinationValue = "";
var idDest = document.getElementById('tnldest').value;
if (idDest === 'msteripaddress') {
destinationValue = "branch-master-ip";
} else if (idDest === 'dipaddress') {
destinationValue = document.getElementById('destIpaddr').value;
}
var modeValue = "";
var idMode = document.getElementById('mode').value;
if (idMode == 'protocolnumber') {
modeValue = document.getElementById('pn').value;
var vlanVal = document.getElementById("tunnelVLANSel").value.trim();
if (vlanVal) {
modeValue += " vlan " + vlanVal;
}
}
if (idMode == 'ip') {
modeValue = 'ip';
}
var keepAliveValue = "";
var idkeepAlive = document.getElementById('tnlkeepalive').value;
if (idkeepAlive == 'theartbeat') {
keepAliveValue = document.getElementById('retries').value + "-" + document.getElementById('interval').value;
}
if (idkeepAlive == 'gretype') {
keepAliveValue = 'cisco';
}
var rangeValue = "";
if (document.getElementById('startIp').value != "" && document.getElementById('endIp').value != "") {
rangeValue = document.getElementById('startIp').value + "-" + document.getElementById('endIp').value;
}
var mtu = document.getElementById("tunnelMTUTxt").value;
document.getElementById("tunnelMTUTxt").value = "";
var tunnelTrusted = document.getElementById("tunnelTrustedTxt").checked == true ? 'trusted' : '';
var tunnelRouteAcl = document.getElementById("tunnelRouteAclName").value;
var tunnelOspfArea = document.getElementById('hiddenospfTunnel').value.trim();
var newDataArr = new Array();
newDataArr = [tnlId, sourceValue, destinationValue, modeValue, keepAliveValue, rangeValue, mtu, tunnelTrusted, tunnelRouteAcl, tunnelOspfArea];
}
if (action == 'add') {
var rowLen = document.getElementById(parentTable).getElementsByTagName("tr").length;
var tableRef = document.getElementById(parentTable);
var newRow = tableRef.insertRow(rowLen);
for (var tb = 0; tb < newDataArr.length; tb++) {
var newCell = newRow.insertCell(tb);
if (newDataArr[tb] == 'trusted' || newDataArr[tb] == 'true') {
var newText = document.createElement("IMG");
newText.setAttribute('src', '/images/checkmark.jpg');
} else {
var newText = document.createTextNode(newDataArr[tb]);
}
newCell.appendChild(newText)
if ((parentTable == "rnpIpsecTable") && (tb > 3)) {
newCell.style.display = "none";
} else if (parentTable == "rnpTunnelTable" && tb == 8) {
newCell.style.display = "none";
}
}
newDataArr.unshift(parentTable);
RemoteNodeCommonFunc.addList.push(newDataArr);
newRow.setAttribute("id", rowLen)
newRow.setAttribute("class", 'pointRow')
newRow.setAttribute("onClick", "RemoteNodeCommonFunc.SelectRow(this, \"#fe0000\", '" + parentTable + "', event, '" + btnLastName + "')");
document.getElementById("selectedRowIndx" + btnLastName).value = rowLen;
} else if (action == 'edit') {
var editedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(parentTable).getElementsByTagName("tr");
var column = vm[editedRowIndx].getElementsByTagName("td");
for (var ptb = 0; ptb < newDataArr.length; ptb++) {
if (newDataArr[ptb] == 'trusted' || newDataArr[ptb] == 'true') {
column[ptb].innerHTML = "<img src='/images/checkmark.jpg' />";
} else {
column[ptb].innerHTML = newDataArr[ptb];
}
}
newDataArr.unshift(parentTable);
var arrayInsertedTunnel = false;
var arrayInTunnelAddList = false;
if (RemoteNodeCommonFunc.addList.length > 0) {
for (var s = 0; s < RemoteNodeCommonFunc.addList.length; s++) {
if ((RemoteNodeCommonFunc.addList[s][0] == "rnpTunnelTable") && (RemoteNodeCommonFunc.addList[s][1] == newDataArr[1])) {
RemoteNodeCommonFunc.addList.splice(s, 1, newDataArr);
var arrayInTunnelAddList = true;
break;
} else if ((RemoteNodeCommonFunc.addList[s][0] == "rnpIpsecTable") && (RemoteNodeCommonFunc.addList[s][1] == newDataArr[1]) && (RemoteNodeCommonFunc.addList[s][5] == newDataArr[5])) {
RemoteNodeCommonFunc.addList.splice(s, 1, newDataArr);
var arrayInTunnelAddList = true;
break;
}
}
}
if (!arrayInTunnelAddList) {
if (RemoteNodeCommonFunc.editList.length > 0) {
for (var s = 0; s < RemoteNodeCommonFunc.editList.length; s++) {
if ((RemoteNodeCommonFunc.editList[s][0] == "rnpTunnelTable") && (RemoteNodeCommonFunc.editList[s][1] == newDataArr[1])) {
RemoteNodeCommonFunc.editList.splice(s, 1, newDataArr);
var arrayInsertedTunnel = true;
break;
} else if ((RemoteNodeCommonFunc.editList[s][0] == "rnpIpsecTable") && (RemoteNodeCommonFunc.editList[s][1] == newDataArr[1]) && (RemoteNodeCommonFunc.editList[s][5] == newDataArr[5])) {
RemoteNodeCommonFunc.editList.splice(s, 1, newDataArr);
var arrayInsertedTunnel = true;
break;
}
}
if (!arrayInsertedTunnel)
RemoteNodeCommonFunc.editList.push(newDataArr);
} else
RemoteNodeCommonFunc.editList.push(newDataArr);
}
vm[editedRowIndx].removeAttribute("class", "selectedRow");
}
if (parentTable == "rnpIpsecTable")
document.getElementById('ipsecAddRow').style.display = "none";
else
document.getElementById('tunnelAddRow').style.display = "none";
selectRowSts = true;
}
}
this.clearTunnelAddTable = function (action, tableName) {
if (tableName == 'rnpTunnelTable') {
if (action != 'clear') {
var vlanTableData = this.getVlans();
var sortedVlanArr1 = vlanTableData.sort(function (a, b) {
return a - b;
});
var finalVlanArr = this.removeDuplicatesInPlace(sortedVlanArr1);
var sourcevlanOpt = "";
sourcevlanOpt = "<option value=''>-Select Option-</option>";
for (var nv = 0; nv < finalVlanArr.length; nv++) {
sourcevlanOpt += "<option value='" + finalVlanArr[nv] + "'>" + finalVlanArr[nv] + "</option>";
}
document.getElementById('tVlan').innerHTML = sourcevlanOpt;
document.getElementById('tunnelVLANSel').innerHTML = sourcevlanOpt;
}
document.getElementById('tunnelid').focus();
document.getElementById('tunnelid').value = "";
document.getElementById("tnlsrc").options[0].selected = 'selected';
document.getElementById('sourceIpaddr').value = "";
if (action == 'add' || action == 'clear') {
document.getElementById("tVlan").options[0].selected = 'selected';
}
document.getElementById("tnldest").options[0].selected = 'selected';
document.getElementById('destIpaddr').value = "";
document.getElementById("mode").options[0].selected = 'selected';
document.getElementById('pn').value = "";
document.getElementById("tnlkeepalive").options[0].selected = 'selected';
document.getElementById('interval').value = "";
document.getElementById('retries').value = "";
document.getElementById("startIp").value = "";
document.getElementById('endIp').value = "";
document.getElementById('hertbeatInterval').style.display = "none";
document.getElementById('hertbeatRetries').style.display = "none";
document.getElementById('protonum').style.display = "none";
document.getElementById('tunnelVLAN').style.display = "none";
document.getElementById('destipaddress').style.display = "none";
document.getElementById('sourcevlan').style.display = "none";
document.getElementById('sourceipaddr').style.display = "none";
document.getElementById("tunnelTrustedTxt").checked = false;
document.getElementById("enableOspfTunnel").checked = false;
document.getElementById('hiddenospfTunnel').value = "";
} else if (tableName == 'rnpIpsecTable') {
document.getElementById('ipsecName').focus();
document.getElementById('ipsecName').value = "";
if (action == 'add' || action == 'clear') {
document.getElementById('ipsecName').disabled = false;
document.getElementById('ipsecName').value = "";
document.getElementById('ipsecDstNat').value = "";
document.getElementById('ipsecDstSubNetMask').value = "";
document.getElementById('ipsecPriority').value = "100";
document.getElementById('ipsecStatus').checked = false;
document.getElementById('ipsecSrcNat').value = "";
document.getElementById('ipsecSrcSubNetMask').value = "";
document.getElementsByName('SrcType')[0].checked = true;
document.getElementsByName('SrcType')[1].checked = false;
document.getElementsByName('SrcType')[2].checked = false;
document.getElementsByName('dstType')[0].checked = true;
document.getElementsByName('dstType')[1].checked = false;
document.getElementsByName('PeerType')[0].checked = true;
document.getElementsByName('PeerType')[1].checked = false;
WebUtil.show('srcNatRow', true);
WebUtil.show('srcNatMaskRow', true);
WebUtil.show('dstNatRow', true);
WebUtil.show('srcNatMaskRow', true);
WebUtil.show('dstNatMaskRow', true);
WebUtil.show('ikev2_ipcompressionRow', false);
WebUtil.show('ikev2_factoryCertAuthRow', false);
document.getElementsByName('peer')[0].value = "";
document.getElementById('selectSrcNatVlan').value = "";
document.getElementById('ipsecPeerCertName').value = "";
document.getElementById('ipsecPeerCertName').disabled = true;
document.getElementById('ipsecSecurityLifetimeSec').value = "";
document.getElementById('ipsecSecurityLifetimeSec').disabled = true;
document.getElementsByName('lifetimesecsdef')[0].checked = true;
document.getElementById('ipsecSecurityLifetimeKB').value = "";
document.getElementById('ipsecSecurityLifetimeKB').disabled = true;
document.getElementsByName('lifetimekbdef')[0].checked = true;
document.getElementById('ipsecVersion').options[0].selected = 'selected';
document.getElementById('ipcompressionVpn').checked = false;
document.getElementById('factoryCertAuthVpn').checked = false;
document.getElementsByName('ikev_policies')[0].options[0].selected = 'selected';
document.getElementsByName('ipsecVlan')[0].options[0].selected = 'selected';
document.getElementById('ipsecPEF').options[0].selected = 'selected';
document.getElementById('ipsecPreConnect').checked = false;
document.getElementById('ipsecTrustedTunnel').checked = false;
document.getElementById('ipsecNatt').checked = false;
document.getElementsByName('transformset')[0].value = "";;
document.getElementsByName('dynmically_addr_peer')[0].checked = false;
document.getElementsByName('fqdn_opts')[0].checked = false;
document.getElementsByName('fqdn_opts')[1].checked = false;
document.getElementsByName('fqdn_init_id')[0].value = "";
document.getElementsByName('fqdn_resp_opts')[0].checked = false;
document.getElementsByName('fqdn_resp_opts')[1].checked = false;
document.getElementsByName('fqdn_resp_peer')[0].value = "";
document.getElementsByName('assocType')[0].checked = true;
document.getElementById('ikepassword').value = "";
document.getElementById('ikepasswordV').value = "";
document.getElementsByName('assocType')[1].checked = false;
document.getElementsByName('ike_serverCert')[0].options[0].selected = 'selected';
document.getElementsByName('ike_caCert')[0].options[0].selected = 'selected';
this.onChangeFqdnPeerType();
this.onChangeAssocType();
}
}
}
this.clearUplinkAddTable = function () {
document.getElementById('uplinkTunnelid').value = "";
document.getElementById('uplinkPriority').value = "";
document.getElementById('uplinkDesc').value = "";
document.getElementById('uplinkNatOutside').checked = false;
document.getElementById('uplinkOperState').value = "";
document.getElementById('uplinkIpAddr').value = "";
document.getElementById('pppoeSegmentSiza').value = "";
document.getElementById('pppoeServiceName').value = "";
document.getElementById('pppoeUser').value = "";
document.getElementById('pppoePassword').value = "";
document.getElementById('enableOspfUplinkVlan').checked = false;
if (document.getElementById('uplinkTunnelid')) {
document.getElementById("pppoePassword").removeAttribute("disabled");
}
if (document.getElementById('uplinkPriority')) {
document.getElementById("uplinkPriority").removeAttribute("disabled");
}
if (document.getElementById('uplinkDesc')) {
document.getElementById("uplinkDesc").removeAttribute("disabled");
}
if (document.getElementById('uplinkNatOutside')) {
document.getElementById("uplinkNatOutside").removeAttribute("disabled");
}
if (document.getElementById('uplinkOperState')) {
document.getElementById("uplinkOperState").removeAttribute("disabled");
}
if (document.getElementById('uplinkIpAddr')) {
document.getElementById("uplinkIpAddr").removeAttribute("disabled");
}
if (document.getElementById('pppoeSegmentSiza')) {
document.getElementById("pppoeSegmentSiza").removeAttribute("disabled");
}
if (document.getElementById('pppoeServiceName')) {
document.getElementById("pppoeServiceName").removeAttribute("disabled");
}
if (document.getElementById('pppoeUser')) {
document.getElementById("pppoeUser").removeAttribute("disabled");
}
if (document.getElementById('pppoePassword')) {
document.getElementById("pppoePassword").removeAttribute("disabled");
}
this.getIpAddrVal();
}
this.onAddNewRowUplink = function (addTableName, mainTable, btnLastName) {
document.getElementById('horizontalLine10').style.display = "";
document.getElementById(addTableName).style.display = "";
this.clearUplinkAddTable();
this.closeOpenPopUpInPage('uplinkAddRow');
var btn = btnLastName;
document.getElementById("uplinkTunnelid").removeAttribute("disabled");
document.getElementById(addTableName).style.display = "";
document.getElementById('horizontalLine10').style.display = "";
document.getElementById('addNewForUplinkVlan').style.display = "";
document.getElementById('editForUplink').style.display = "none";
document.getElementsByName("editBtn" + btn)[0].setAttribute("disabled", "disabled");
document.getElementsByName("deleteBtn" + btn)[0].setAttribute("disabled", "disabled");
var selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
if (selRowIndx !== "") {
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
vm[selRowIndx].removeAttribute("class", "selectedRow");
}
selectRowSts = false;
}
this.getIpAddrVal = function () {
if (document.getElementById("uplinkIpAddr").value == "pppoe") {
document.getElementById('segmentRow').style.display = "";
document.getElementById('serviceRow').style.display = "";
document.getElementById('userRow').style.display = "";
document.getElementById('passRow').style.display = "";
} else {
document.getElementById('pppoeSegmentSiza').value = "";
document.getElementById('pppoeServiceName').value = "";
document.getElementById('pppoeUser').value = "";
document.getElementById('pppoePassword').value = "";
document.getElementById('segmentRow').style.display = "none";
document.getElementById('serviceRow').style.display = "none";
document.getElementById('userRow').style.display = "none";
document.getElementById('passRow').style.display = "none";
}
}
this.cancelUplinkPopTable = function (mainTable, newTab, btnLastName) {
this.clearUplinkAddTable();
document.getElementById(newTab).style.display = "none";
document.getElementById('horizontalLine10').style.display = "none";
if (!bulkEditUplinkVlan) {
document.getElementsByName("addBtn" + btnLastName)[0].removeAttribute("disabled");
}
if (document.getElementById("selectedRowIndx" + btnLastName).value != "") {
var selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
vm[selRowIndx].removeAttribute("class", "selectedRow");
}
selectRowSts = true;
}
this.clearpasswordPppoe = function () {
if (document.getElementById('pppoeUser') && document.getElementById('pppoePassword')) {
document.getElementById('pppoePassword').value = "";
}
}
this.getNewTableValueForUplinkTable = function (parentTable, btnLastName, action) {
var errorErrorMsg = (bulkEditUplinkVlan) ? "" : RemoteNodeValidation.uplinkVlanTableValidation(action);
if (errorErrorMsg.length > 0) {
alert(errorErrorMsg);
} else {
newDataArr = [];
var vlanid = document.getElementById('uplinkTunnelid').value.trim();
var priority = document.getElementById('uplinkPriority').value.trim();
var description = document.getElementById('uplinkDesc').value.trim();
var natOutside = document.getElementById('uplinkNatOutside').checked ? "true" : "";
var operstate = document.getElementById('uplinkOperState').value.trim();
var ipaddress = document.getElementById('uplinkIpAddr').value.trim();
var maxsegmentsize = document.getElementById('pppoeSegmentSiza').value.trim();
var servicename = document.getElementById('pppoeServiceName').value.trim();
var username = document.getElementById('pppoeUser').value.trim();
var password = document.getElementById('pppoePassword').value.trim();
var password = document.getElementById('pppoePassword').value.trim();
var uplinkOspfArea = document.getElementById('hiddenospf').value.trim();
newDataArr = [vlanid, priority, description, natOutside, operstate, ipaddress, maxsegmentsize, servicename, username, password, uplinkOspfArea];
if (action == 'add') {
var rowLen = document.getElementById(parentTable).getElementsByTagName("tr").length;
var tableRef = document.getElementById(parentTable);
var newRow = tableRef.insertRow(rowLen);
for (var tb = 0; tb < newDataArr.length; tb++) {
var newCell = newRow.insertCell(tb);
if (tb == 9) {
newCell.style.display = 'none';
}
if (tb == 3 && newDataArr[tb] == 'true') {
var newText = document.createElement("IMG");
newText.setAttribute('src', '/images/checkmark.jpg');
} else {
var newText = document.createTextNode(newDataArr[tb]);
}
newCell.appendChild(newText);
}
newRow.setAttribute("id", rowLen)
newRow.setAttribute("class", 'pointRow')
newRow.setAttribute("onClick", "RemoteNodeCommonFunc.SelectRow(this, \"#fe0000\", '" + parentTable + "', event, '" + btnLastName + "')");
document.getElementById("selectedRowIndx" + btnLastName).value = rowLen;
newDataArr.unshift(parentTable);
RemoteNodeCommonFunc.addList.push(newDataArr);
} else if (action == 'edit') {
var editedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(parentTable).getElementsByTagName("tr");
var column = vm[editedRowIndx].getElementsByTagName("td");
for (var ptb = 0; ptb < newDataArr.length; ptb++) {
if (ptb == 3 && newDataArr[ptb] == 'true') {
column[ptb].innerHTML = "<img src='/images/checkmark.jpg' />";
} else {
column[ptb].innerHTML = newDataArr[ptb];
}
}
vm[editedRowIndx].removeAttribute("class", "selectedRow");
newDataArr.unshift(parentTable);
var arrayInserteduplink = false;
var arrayInuplinkAddList = false;
for (var s = 0; s < RemoteNodeCommonFunc.addList.length; s++) {
if ((RemoteNodeCommonFunc.addList[s][0] == "rnpUplinkVlanTable") && (RemoteNodeCommonFunc.addList[s][1] == newDataArr[1])) {
RemoteNodeCommonFunc.addList.splice(s, 1, newDataArr);
var arrayInuplinkAddList = true;
break;
}
}
if (!arrayInuplinkAddList) {
if (RemoteNodeCommonFunc.editList.length > 0) {
for (var s = 0; s < RemoteNodeCommonFunc.editList.length; s++) {
if ((RemoteNodeCommonFunc.editList[s][0] == "rnpUplinkVlanTable") && (RemoteNodeCommonFunc.editList[s][0] == newDataArr[0] && RemoteNodeCommonFunc.editList[s][1] == newDataArr[1])) {
RemoteNodeCommonFunc.editList.splice(s, 1, newDataArr);
var arrayInserteduplink = true;
break;
}
}
if (!arrayInserteduplink)
RemoteNodeCommonFunc.editList.push(newDataArr);
} else
RemoteNodeCommonFunc.editList.push(newDataArr);
}
}
document.getElementById('uplinkAddRow').style.display = "none";
selectRowSts = true;
}
}
this.editRowValueUplinkTable = function (mainTable, btnLastName) {
this.clearUplinkAddTable();
this.closeOpenPopUpInPage('uplinkAddRow');
document.getElementsByName("editBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
document.getElementsByName("deleteBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
var selectedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
document.getElementById("uplinkAddRow").style.display = "";
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
var column = vm[selectedRowIndx].getElementsByTagName("td");
if (column[5].innerHTML == 'pppoe') {
document.getElementById('segmentRow').style.display = "";
document.getElementById('serviceRow').style.display = "";
document.getElementById('userRow').style.display = "";
document.getElementById('passRow').style.display = "";
} else {
document.getElementById('segmentRow').style.display = "none";
document.getElementById('serviceRow').style.display = "none";
document.getElementById('userRow').style.display = "none";
document.getElementById('passRow').style.display = "none";
}
if (column[0].innerHTML == '4094' || bulkEditUplinkVlan) {
if (column[0].innerHTML !== "") {
document.getElementById("uplinkTunnelid").value = column[0].innerHTML;
document.getElementById("uplinkTunnelid").setAttribute("disabled", "disabled");
} else {
document.getElementById('uplinkTunnelid').value = "";
document.getElementById("uplinkTunnelid").setAttribute("disabled", "disabled");
}
if (column[1].innerHTML !== "") {
document.getElementById("uplinkPriority").value = column[1].innerHTML;
document.getElementById("uplinkPriority").setAttribute("disabled", "disabled");
} else {
document.getElementById('uplinkPriority').value = "";
document.getElementById("uplinkPriority").setAttribute("disabled", "disabled");
}
if (column[2].innerHTML !== "") {
document.getElementById("uplinkDesc").value = column[2].innerHTML;
} else {
document.getElementById('uplinkDesc').value = "";
}
if (column[3].innerHTML !== "") {
document.getElementById("uplinkNatOutside").checked = true;
} else {
document.getElementById('uplinkNatOutside').checked = false;
}
if (column[4].innerHTML !== "") {
document.getElementById("uplinkOperState").value = column[4].innerHTML;
document.getElementById("uplinkOperState").setAttribute("disabled", "disabled");
} else {
document.getElementById('uplinkOperState').value = "";
document.getElementById("uplinkOperState").setAttribute("disabled", "disabled");
}
if (column[5].innerHTML !== "") {
document.getElementById("uplinkIpAddr").value = column[5].innerHTML;
document.getElementById("uplinkIpAddr").setAttribute("disabled", "disabled");
} else {
document.getElementById('uplinkIpAddr').value = "";
document.getElementById("uplinkIpAddr").setAttribute("disabled", "disabled");
}
if (column[6].innerHTML !== "" && document.getElementById("pppoeSegmentSiza")) {
document.getElementById("pppoeSegmentSiza").value = column[6].innerHTML;
document.getElementById("pppoeSegmentSiza").setAttribute("disabled", "disabled");
} else {
if (document.getElementById('pppoeSegmentSiza')) {
document.getElementById('pppoeSegmentSiza').value = "";
document.getElementById("pppoeSegmentSiza").setAttribute("disabled", "disabled");
}
}
if (column[7].innerHTML !== "" && document.getElementById("pppoeServiceName")) {
document.getElementById("pppoeServiceName").value = column[7].innerHTML;
document.getElementById("pppoeServiceName").setAttribute("disabled", "disabled");
} else {
if (document.getElementById("pppoeServiceName")) {
document.getElementById('pppoeServiceName').value = "";
document.getElementById("pppoeServiceName").setAttribute("disabled", "disabled");
}
}
if (column[8].innerHTML !== "" && document.getElementById("pppoeUser")) {
document.getElementById("pppoeUser").value = column[8].innerHTML;
document.getElementById("pppoeUser").setAttribute("disabled", "disabled");
} else {
if (document.getElementById("pppoeUser")) {
document.getElementById('pppoeUser').value = "";
document.getElementById("pppoeUser").setAttribute("disabled", "disabled");
}
}
if (column[9].innerHTML !== "" && document.getElementById("pppoePassword")) {
document.getElementById("pppoePassword").value = column[9].innerHTML;
document.getElementById("pppoePassword").setAttribute("disabled", "disabled");
} else {
if (document.getElementById("pppoePassword")) {
document.getElementById('pppoePassword').value = "";
document.getElementById("pppoePassword").setAttribute("disabled", "disabled");
}
}
if (document.getElementById("enableOspfUplinkVlan") && !bulkEditUplinkVlan) {
document.getElementById("enableOspfUplinkVlan").checked = false;
document.getElementById("enableOspfUplinkVlan").setAttribute("disabled", "disabled");
} else {
if (column[10].innerHTML !== "" && document.getElementById("hiddenospf")) {
document.getElementById("enableOspfUplinkVlan").removeAttribute("disabled");
document.getElementById("hiddenospf").value = column[10].innerHTML;
document.getElementById("enableOspfUplinkVlan").checked = true;
} else {
if (document.getElementById("hiddenospf")) {
document.getElementById('hiddenospf').value = "";
document.getElementById("enableOspfUplinkVlan").checked = false;
}
}
}
} else {
if (column[0].innerHTML !== "") {
document.getElementById("uplinkTunnelid").value = column[0].innerHTML;
document.getElementById("uplinkTunnelid").setAttribute("disabled", "disabled");
} else {
document.getElementById('uplinkTunnelid').value = "";
}
if (column[1].innerHTML !== "") {
document.getElementById("uplinkPriority").value = column[1].innerHTML;
} else {
document.getElementById('uplinkPriority').value = "";
}
if (column[2].innerHTML !== "") {
document.getElementById("uplinkDesc").value = column[2].innerHTML;
} else {
document.getElementById('uplinkDesc').value = "";
}
if (column[3].innerHTML !== "") {
document.getElementById("uplinkNatOutside").checked = true;
} else {
document.getElementById('uplinkNatOutside').checked = false;
}
if (column[4].innerHTML !== "") {
document.getElementById("uplinkOperState").value = column[4].innerHTML;
} else {
document.getElementById('uplinkOperState').value = "";
}
if (column[5].innerHTML !== "") {
document.getElementById("uplinkIpAddr").value = column[5].innerHTML;
} else {
document.getElementById('uplinkIpAddr').value = "";
}
if (column[6].innerHTML !== "" && document.getElementById("pppoeSegmentSiza")) {
document.getElementById("pppoeSegmentSiza").value = column[6].innerHTML;
} else {
if (document.getElementById('pppoeSegmentSiza')) {
document.getElementById('pppoeSegmentSiza').value = "";
}
}
if (column[7].innerHTML !== "" && document.getElementById("pppoeServiceName")) {
document.getElementById("pppoeServiceName").value = column[7].innerHTML;
} else {
if (document.getElementById("pppoeServiceName")) {
document.getElementById('pppoeServiceName').value = "";
}
}
if (column[8].innerHTML !== "" && document.getElementById("pppoeUser")) {
document.getElementById("pppoeUser").value = column[8].innerHTML;
} else {
if (document.getElementById("pppoeUser")) {
document.getElementById('pppoeUser').value = "";
}
}
if (column[9].innerHTML !== "" && document.getElementById("pppoePassword")) {
document.getElementById("pppoePassword").value = column[9].innerHTML;
} else {
if (document.getElementById("pppoePassword")) {
document.getElementById('pppoePassword').value = "";
}
}
if (column[10].innerHTML !== "" && document.getElementById("hiddenospf")) {
document.getElementById("enableOspfUplinkVlan").removeAttribute("disabled");
document.getElementById("hiddenospf").value = column[10].innerHTML;
document.getElementById("enableOspfUplinkVlan").checked = true;
} else {
if (document.getElementById("hiddenospf")) {
document.getElementById('hiddenospf').value = "";
document.getElementById("enableOspfUplinkVlan").checked = false;
}
}
}
document.getElementById('uplinkAddRow').style.display = "";
document.getElementById('horizontalLine10').style.display = "";
document.getElementById('editForUplink').style.display = "";
document.getElementById('addNewForUplinkVlan').style.display = "none";
selectRowSts = true;
}
this.onAddNewRowTunnel = function (addTableName, mainTable, btnLastName) {
this.clearTunnelAddTable('add', mainTable);
if (mainTable == 'rnpTunnelTable') {
this.closeOpenPopUpInPage('tunnelAddRow');
document.getElementById('btnClickStatus').value = "add";
}
if (mainTable == 'rnpIpsecTable') {
this.closeOpenPopUpInPage('ipsecAddRow');
}
var btn = btnLastName;
if (mainTable == 'rnpTunnelTable') {
document.getElementById('tunnelid').removeAttribute("disabled");
document.getElementById('addNewForTunnel').style.display = "";
document.getElementById('editForTunnel').style.display = "none";
} else if (mainTable == 'rnpIpsecTable') {
document.getElementById('addNewForIpsec').style.display = "";
document.getElementById('editForIpsec').style.display = "none";
}
document.getElementById(addTableName).style.display = "";
document.getElementById('horizontalLine2').style.display = "";
document.getElementsByName("editBtn" + btn)[0].setAttribute("disabled", "disabled");
document.getElementsByName("deleteBtn" + btn)[0].setAttribute("disabled", "disabled");
var selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
if (selRowIndx !== "") {
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
vm[selRowIndx].removeAttribute("class", "selectedRow");
}
if (mainTable == 'rnpTunnelTable') {
document.getElementById('tunnelMTUTxt').value = "";
}
selectRowSts = false;
}
this.editRowValueTunnel = function (mainTable, btnLastName) {
this.clearTunnelAddTable('edit', mainTable);
if (mainTable == 'rnpTunnelTable') {
this.closeOpenPopUpInPage('tunnelAddRow');
document.getElementById('btnClickStatus').value = "edit";
}
if (mainTable == 'rnpIpsecTable') {
this.closeOpenPopUpInPage('ipsecAddRow');
}
if (mainTable == "rnpIpsecTable") {
var name = document.getElementById('ipsecName');
var dstNatType = document.getElementsByName('dstType');
var dstNat = document.getElementById('ipsecDstNat');
var dstSubnetMask = document.getElementById('ipsecDstSubNetMask');
var priority = document.getElementById('ipsecPriority');
var status = document.getElementById('ipsecStatus');
var srcNatType = document.getElementsByName('SrcType');
var srcNatVlan = document.getElementById('selectSrcNatVlan');
var srcNat = document.getElementById('ipsecSrcNat');
var srcNatMak = document.getElementById('ipsecSrcSubNetMask');
var peerGatewayType = document.getElementsByName('PeerType');
var peerGateway = document.getElementsByName('peer')[0];
var peerCert = document.getElementById('ipsecPeerCertName');
var securityLifetimeSec = document.getElementById('ipsecSecurityLifetimeSec');
var securityLifetimedef = document.getElementsByName('lifetimesecsdef')[0];
var securitylifetimeKB = document.getElementById('ipsecSecurityLifetimeKB');
var securitylifetimeKBdef = document.getElementsByName('lifetimekbdef')[0];
var version = document.getElementById('ipsecVersion');
var ikevpolicies = document.getElementsByName('ikev_policies')[0];
var vlan = document.getElementsByName('ipsecVlan')[0];
var pef = document.getElementById('ipsecPEF');
var preconnect = document.getElementById('ipsecPreConnect');
var trustedtunnel = document.getElementById('ipsecTrustedTunnel');
var enforceNatt = document.getElementById('ipsecNatt');
var transformSet = document.getElementsByName('transformset')[0];
var dynamicpeer = document.getElementsByName('dynmically_addr_peer')[0];
var dynamicpeerInit = document.getElementsByName('fqdn_opts')[0];
var dynamicpeerInitFqdn = document.getElementsByName('fqdn_init_id')[0];
var dynamicpeerResp = document.getElementsByName('fqdn_opts')[1];
var dynamicpeerRespFqdnallpeer = document.getElementsByName('fqdn_resp_opts')[0];
var dynamicPeerRespFqdnPerPeerId = document.getElementsByName('fqdn_resp_opts')[1];
var dynamicPeerRespFqdnPerPeerIdFqdn = document.getElementsByName('fqdn_resp_peer')[0];
var sharedkeystatus = document.getElementsByName('assocType')[0];
var sharedkey = document.getElementById('ikepassword');
var sharedkeyVerify = document.getElementById('ikepasswordV');
var certificatestatus = document.getElementsByName('assocType')[1];
var servercert = document.getElementsByName('ike_serverCert')[0];
var cacert = document.getElementsByName('ike_caCert')[0];
var cryptoipcompression = document.getElementById('ipcompressionVpn');
var cryptofacAuthcert = document.getElementById('factoryCertAuthVpn');
}
if (mainTable == "rnpIpsecTable") {
name.setAttribute("disabled", "disabled");
priority.setAttribute("disabled", "disabled");
} else {
document.getElementById('tunnelid').setAttribute("disabled", "disabled");
}
document.getElementsByName("editBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
document.getElementsByName("deleteBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
var selectedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
var column = vm[selectedRowIndx].getElementsByTagName("td");
if (mainTable == "rnpIpsecTable") {
document.getElementById('ipsecAddRow').style.display = "";
document.getElementById('addNewForIpsec').style.display = "none";
document.getElementById('editForIpsec').style.display = "";
} else {
document.getElementById('tunnelAddRow').style.display = "";
document.getElementById('addNewForTunnel').style.display = "none";
document.getElementById('editForTunnel').style.display = "";
}
document.getElementById('horizontalLine2').style.display = "";
if (mainTable == "rnpIpsecTable") {
name.value = ((column[0].innerHTML !== "") ? (column[0].innerHTML) : "");
dstNat.value = ((column[1].innerHTML !== "") ? (column[1].innerHTML) : "");
dstSubnetMask.value = ((column[2].innerHTML !== "") ? (column[2].innerHTML) : "");
priority.value = ((column[4].innerHTML !== "") ? (column[4].innerHTML) : "");
status.checked = ((column[5].innerHTML !== "") ? ((column[5].innerHTML == "disable") ? true : false) : false);
srcNat.value = ((column[6].innerHTML !== "") ? (column[6].innerHTML) : "");
srcNatMak.value = ((column[7].innerHTML !== "") ? (column[7].innerHTML) : "");
peerGateway.value = ((column[8].innerHTML !== "") ? (column[8].innerHTML) : "");
var gatewaytype = (WebUtil.validateIP(peerGateway.value, null, true).length == 0);
peerGatewayType[0].checked = gatewaytype;
peerGatewayType[1].checked = (!gatewaytype);
peerCert.value = ((column[9].innerHTML !== "") ? (column[9].innerHTML) : "");
securityLifetimeSec.value = ((column[10].innerHTML !== "") ? (column[10].innerHTML) : "");
securityLifetimedef.checked = ((column[11].innerHTML !== "") ? ((column[11].innerHTML == "enable") ? true : false) : false);
securitylifetimeKB.value = ((column[12].innerHTML !== "") ? (column[12].innerHTML) : "");
securitylifetimeKBdef.checked = ((column[13].innerHTML !== "") ? ((column[13].innerHTML == "enable") ? true : false) : false);
version.value = ((column[14].innerHTML !== "") ? (column[14].innerHTML) : "");
this.ipsecVersionChange();
ikevpolicies.value = ((column[15].innerHTML !== "") ? (column[15].innerHTML) : "");
vlan.value = ((column[16].innerHTML !== "") ? (column[16].innerHTML) : "");
pef.value = ((column[17].innerHTML !== "") ? (column[17].innerHTML) : "");
preconnect.checked = ((column[18].innerHTML !== "") ? ((column[18].innerHTML == "enable") ? true : false) : false);
trustedtunnel.checked = ((column[19].innerHTML !== "") ? ((column[19].innerHTML == "enable") ? true : false) : false);
enforceNatt.checked = ((column[20].innerHTML !== "") ? ((column[20].innerHTML == "enable") ? true : false) : false);
transformSet.value = ((column[21].innerHTML !== "") ? (column[21].innerHTML) : "");
dynamicpeer.checked = ((column[22].innerHTML !== "") ? ((column[22].innerHTML == "enable") ? true : false) : false);
dynamicpeerInit.checked = ((column[23].innerHTML !== "") ? ((column[23].innerHTML == "enable") ? true : false) : false);
dynamicpeerInitFqdn.value = ((column[24].innerHTML !== "") ? (column[24].innerHTML) : "");
dynamicpeerResp.checked = ((column[25].innerHTML !== "") ? ((column[25].innerHTML == "enable") ? true : false) : false);
dynamicpeerRespFqdnallpeer.checked = ((column[26].innerHTML !== "") ? ((column[26].innerHTML == "enable") ? true : false) : false);
dynamicPeerRespFqdnPerPeerId.checked = ((column[27].innerHTML !== "") ? ((column[27].innerHTML == "enable") ? true : false) : false);
dynamicPeerRespFqdnPerPeerIdFqdn.value = ((column[28].innerHTML !== "") ? (column[28].innerHTML) : "");
sharedkeystatus.checked = ((column[29].innerHTML !== "") ? ((column[29].innerHTML == "enable") ? true : false) : false);
sharedkey.value = ((column[30].innerHTML !== "") ? (column[30].innerHTML) : "");
sharedkeyVerify.value = ((column[30].innerHTML !== "") ? (column[30].innerHTML) : "");
certificatestatus.checked = ((column[31].innerHTML !== "") ? ((column[31].innerHTML == "enable") ? true : false) : false);
servercert.value = ((column[32].innerHTML !== "") ? (column[32].innerHTML) : "");
cacert.value = ((column[33].innerHTML !== "") ? (column[33].innerHTML) : "");
srcNatType[0].checked = ((column[34].innerHTML == "ip") ? true : false);
srcNatType[1].checked = ((column[34].innerHTML == "vlan") ? true : false);
srcNatType[2].checked = ((column[34].innerHTML == "any") ? true : false);
srcNatVlan.value = ((column[35].innerHTML !== "") ? (column[35].innerHTML) : "");
cryptoipcompression.checked = ((column[36].innerHTML !== "") ? ((column[36].innerHTML == "enable") ? true : false) : false);
cryptofacAuthcert.checked = ((column[37].innerHTML !== "") ? ((column[37].innerHTML == "enable") ? true : false) : false);
dstNatType[0].checked = ((column[38].innerHTML == "ip") ? true : false);
dstNatType[1].checked = ((column[38].innerHTML == "any") ? true : false);
RemoteNodeCommonFunc.hostTypeSelected();
RemoteNodeCommonFunc.dstTypeSelected();
if ((dynamicpeer.checked) && (dynamicpeerInit.checked)) {
document.getElementById('ipsecDynamicPeerInit').style.display = "block";
dynamicpeerInitFqdn.style.display = "block";
}
if (securityLifetimeSec.value != "")
remote_node_config.onChangeLifetimeDef("lifetimesecsdef", "lifetimesecs", securityLifetimeSec.value);
if (securitylifetimeKB.value != "")
remote_node_config.onChangeLifetimeDef("lifetimesecsdef", "lifetimekb", securitylifetimeKB.value);
this.onChangeFqdnPeerType();
this.onChangeAssocType();
} else {
if (column[0].innerHTML !== "") {
document.getElementById('tunnelid').value = column[0].innerHTML;
} else {
document.getElementById('tunnelid').value = "";
}
if (column[1].innerHTML != "") {
var sourceValue = column[1].innerHTML;
if (WebUtil.validateIP(sourceValue) == "") {
document.getElementById("tnlsrc").options[1].selected = 'selected';
document.getElementById('sourceipaddr').style.display = "";
document.getElementById('sourcevlan').style.display = "none";
document.getElementById('sourceIpaddr').value = sourceValue;
}
if (sourceValue == oemString.toLowerCase() + "-ip") {
document.getElementById("tnlsrc").options[2].selected = 'selected';
document.getElementById('sourceipaddr').style.display = "none";
document.getElementById('sourcevlan').style.display = "none";
}
if (!isNaN(sourceValue) && parseInt(Number(sourceValue)) == sourceValue && !isNaN(parseInt(sourceValue, 10))) {
document.getElementById("tnlsrc").options[3].selected = 'selected';
document.getElementById('sourceipaddr').style.display = "none";
document.getElementById('sourcevlan').style.display = "";
var vlanVal = parseInt(sourceValue, 10);
var vlanOptLen = document.getElementById("tVlan").options.length;
for (var v = 0; v < vlanOptLen; v++) {
if (parseInt(document.getElementById("tVlan").options[v].value) === vlanVal) {
document.getElementById("tVlan").options[v].selected = 'selected';
}
}
}
} else {
document.getElementById("tnlsrc").options[0].selected = 'selected';
document.getElementById('sourceipaddr').style.display = "none";
document.getElementById('sourcevlan').style.display = "none";
}
if (column[2].innerHTML != "") {
var destinationValue = column[2].innerHTML;
if (WebUtil.validateIP(destinationValue) == "") {
document.getElementById("tnldest").options[1].selected = 'selected';
document.getElementById('destipaddress').style.display = "";
document.getElementById('destIpaddr').value = destinationValue;
}
if (destinationValue.trim() == "branch-master-ip" && column[3].innerHTML.trim() == 'ip') {
document.getElementById("tnldest").options[2].selected = 'selected';
document.getElementById('destipaddress').style.display = "none";
} else if (destinationValue.trim() == "branch-master-ip") {
document.getElementById('tnldest').value = 'msteripaddress';
}
} else {
document.getElementById("tnldest").options[0].selected = 'selected';
document.getElementById('destipaddress').style.display = "none";
}
if (column[3].innerHTML != "") {
var modeValue = column[3].innerHTML;
var arr = modeValue.split(" ");
var modeValue = arr[0];
var tunnelvaln = "";
var tunnelIP = "";
var tunnelNetmask = "";
if (arr[1] && arr[1] == "vlan") {
tunnelvaln = arr[2] ? arr[2] : "";
} else if (arr[0] == "ip") {
tunnelIP = arr[1] ? arr[1] : "";
tunnelNetmask = arr[3] ? arr[3] : "";
}
if (modeValue.trim() == "ip") {
document.getElementById("mode").options[0].selected = 'selected';
document.getElementById("startIp").value = "";
document.getElementById('endIp').value = "";
document.getElementById('protonum').style.display = "none";
document.getElementById('tunnelVLAN').style.display = "none";
document.getElementById('rangeRow').style.display = "";
}
if (!isNaN(modeValue) && parseInt(Number(modeValue)) == modeValue && !isNaN(parseInt(modeValue, 10))) {
document.getElementById("mode").options[1].selected = 'selected';
document.getElementById('pn').value = modeValue;
document.getElementById('protonum').style.display = "";
document.getElementById('rangeRow').style.display = "none";
document.getElementById('tunnelVLAN').style.display = "";
document.getElementById('tunnelVLANSel').value = tunnelvaln;
}
} else {
document.getElementById("mode").options[0].selected = 'selected';
document.getElementById('protonum').style.display = "none";
document.getElementById('tunnelVLAN').style.display = "none";
}
if (column[4].innerHTML != "") {
var keepAliveValue = column[4].innerHTML;
if (keepAliveValue.trim() == "cisco") {
document.getElementById("tnlkeepalive").options[2].selected = 'selected';
document.getElementById('hertbeatInterval').style.display = "none";
document.getElementById('hertbeatRetries').style.display = "none";
}
if (!isNaN(keepAliveValue.split("-")[0]) && parseInt(Number(keepAliveValue.split("-")[0])) == keepAliveValue.split("-")[0] && !isNaN(parseInt(keepAliveValue.split("-")[0], 10))) {
document.getElementById("tnlkeepalive").options[1].selected = 'selected';
document.getElementById('interval').value = keepAliveValue.split("-")[0];
document.getElementById('retries').value = keepAliveValue.split("-")[1];
document.getElementById('hertbeatInterval').style.display = "";
document.getElementById('hertbeatRetries').style.display = "";
}
} else {
document.getElementById("tnlkeepalive").options[0].selected = 'selected';
document.getElementById('hertbeatInterval').style.display = "none";
document.getElementById('hertbeatRetries').style.display = "none";
}
if (column[5].innerHTML != "") {
var rangeValue = column[5].innerHTML;
document.getElementById("startIp").value = rangeValue.split("-")[0].trim();
document.getElementById('endIp').value = rangeValue.split("-")[1].trim().split("/")[0].trim();
} else {
document.getElementById("startIp").value = "";
document.getElementById('endIp').value = "";
}
document.getElementById("tunnelMTUTxt").value = "";
if (column[6].innerHTML != "") {
document.getElementById("tunnelMTUTxt").value = column[6].innerHTML;
}
if (column[7].innerHTML.match("checkmark.jpg")) {
document.getElementById("tunnelTrustedTxt").checked = true;
}
if (column[8].innerHTML != "") {
document.getElementById("tunnelRouteAclName").value = column[8].innerHTML;
}
if (column[9].innerHTML !== "" && document.getElementById("hiddenospfTunnel")) {
document.getElementById("hiddenospfTunnel").value = column[9].innerHTML;
document.getElementById("enableOspfTunnel").checked = true;
} else {
if (document.getElementById("hiddenospfTunnel")) {
document.getElementById('hiddenospfTunnel').value = "";
document.getElementById("enableOspfTunnel").checked = false;
}
}
}
selectRowSts = true;
}
this.cancelTunnelPopTable = function (mainTable, newTab, btnLastName) {
this.clearTunnelAddTable('clear', mainTable);
document.getElementById(newTab).style.display = "none";
document.getElementById('horizontalLine2').style.display = "none";
if (mainTable == "rnpTunnelTable") {
document.getElementById('tunnelVLAN').style.display = "none";
}
if (document.getElementById("selectedRowIndx" + btnLastName).value != "") {
var selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
vm[selRowIndx].removeAttribute("class", "selectedRow");
}
selectRowSts = true;
}
this.editRowValuePort = function (mainTable, btnLastName) {
this.clearPortAddTable();
this.closeOpenPopUpInPage('portAddRow');
var vlanTableData = this.getUserAndUplinkVlans();
var sortedVlanArr1 = vlanTableData.sort(function (a, b) {
return a - b;
});
var finalVlanArrForPort = this.removeDuplicatesInPlace(sortedVlanArr1);
var nativevlanOpt = "";
nativevlanOpt = "<option value=''>-Select Option-</option>";
for (var nv = 0; nv < finalVlanArrForPort.length; nv++) {
nativevlanOpt += "<option value='" + finalVlanArrForPort[nv] + "'>" + finalVlanArrForPort[nv] + "</option>";
}
document.getElementById('horizontalLine1').style.display = "";
document.getElementById('portAddRow').style.display = "";
document.getElementsByName("editBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
var selectedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
var column = vm[selectedRowIndx].getElementsByTagName("td");
document.getElementById('portslot').value = column[0].innerHTML;
document.getElementById('portslot').setAttribute("disabled", "disabled");
var portShutdown = document.getElementById('portShutdown');
var portDescription = document.getElementById('description');
var portTrusted = document.getElementById('trusted');
var portSpeed = document.getElementById('speed');
var portDuplex = document.getElementById('duplex');
var portAccess = document.getElementById('accessvlan');
var portMode = document.getElementsByName('portMode');
var portFast = document.getElementById('portfast');
var portBpdu = document.getElementById('bpdu');
var portAclin = document.getElementById('aclIn');
var portAclout = document.getElementById('aclOut');
var portAclsessionVlan = document.getElementById('aclsessionvlan');
var portJumboMtu = document.getElementById('jumboMtu');
var lastportFlag = false;
if (column[0].innerHTML == "Cellular interface") {
portShutdown.setAttribute("disabled", "disabled");
portDescription.setAttribute("disabled", "disabled");
portTrusted.setAttribute("disabled", "disabled");
portSpeed.setAttribute("disabled", "disabled");
portDuplex.setAttribute("disabled", "disabled");
portAccess.setAttribute("disabled", "disabled");
portMode[0].setAttribute("disabled", "disabled");
portMode[1].setAttribute("disabled", "disabled");
portFast.setAttribute("disabled", "disabled");
portBpdu.setAttribute("disabled", "disabled");
portAclin.setAttribute("disabled", "disabled");
portAclout.setAttribute("disabled", "disabled");
portAclsessionVlan.setAttribute("disabled", "disabled");
} else {
portShutdown.removeAttribute("disabled", "disabled");
portDescription.removeAttribute("disabled", "disabled");
portTrusted.removeAttribute("disabled", "disabled");
portSpeed.removeAttribute("disabled", "disabled");
portDuplex.removeAttribute("disabled", "disabled");
portAccess.removeAttribute("disabled", "disabled");
portMode[0].removeAttribute("disabled", "disabled");
portMode[1].removeAttribute("disabled", "disabled");
portFast.removeAttribute("disabled", "disabled");
portBpdu.removeAttribute("disabled", "disabled");
portAclin.removeAttribute("disabled", "disabled");
portAclout.removeAttribute("disabled", "disabled");
portAclsessionVlan.removeAttribute("disabled", "disabled");
var uplinkPortFlag = remote_node_config.uplinkPortId(model, column[0].innerHTML);
if (uplinkPortFlag) {
portAccess.setAttribute("disabled", "disabled");
portMode[0].setAttribute("disabled", "disabled");
portMode[1].setAttribute("disabled", "disabled");
}
}
if (column[1].innerHTML.match("checkmark.jpg")) {
document.getElementById('portShutdown').checked = true;
document.getElementById('portShutdown').value = 'false';
} else {
document.getElementById('portShutdown').checked = false;
document.getElementById('portShutdown').value = 'true';
}
document.getElementById('description').value = column[2].innerHTML;
if (column[3].innerHTML.match("checkmark.jpg")) {
document.getElementById('trusted').checked = true;
document.getElementById('trusted').value = 'true';
}
var speed = column[4].innerHTML.split("/")[0];
var duplex = column[4].innerHTML.split("/")[1];
document.getElementById('speed').value = speed;
document.getElementById('duplex').value = duplex;
document.getElementById('nativavlan').innerHTML = nativevlanOpt;
document.getElementById('accessvlan').innerHTML = nativevlanOpt;
document.getElementById('aclsessionvlan').innerHTML = nativevlanOpt;
var nativeVlan = document.getElementById('nativavlan').options;
var nativeVlanValue = column[5].innerHTML;
if (nativeVlanValue == 'access') {
document.getElementById('avlan').style.display = "none";
document.getElementById('nvlan').style.display = "none";
document.getElementById('accvlan').style.display = "";
document.getElementById('nativavlan').value = "";
document.getElementById('accessvlan').value = column[6].innerHTML;
document.getElementsByName('portMode')[0].checked = true;
}
if (nativeVlanValue == 'trunk') {
document.getElementById('avlan').style.display = "";
document.getElementById('nvlan').style.display = "";
document.getElementById('accvlan').style.display = "none";
document.getElementById('nativavlan').value = column[6].innerHTML;
document.getElementsByName('portMode')[1].checked = true;
}
document.getElementsByName('selecttrunkvlans')[0].innerHTML = nativevlanOpt;
document.getElementsByName('selecttrustvlans')[0].innerHTML = nativevlanOpt;
var confTrunkVlanArr = "";
if (nativeVlanValue == 'trunk') {
confTrunkVlanArr = column[7].innerHTML.split(",");
}
var trnkOpt = "";
for (var tv = 0; tv < confTrunkVlanArr.length; tv++) {
if (confTrunkVlanArr[tv] != "") {
trnkOpt += "<option value='" + confTrunkVlanArr[tv] + "'>" + confTrunkVlanArr[tv] + "</option>";
}
}
if (document.getElementsByName('trunkvlans')) {
document.getElementsByName('trunkvlans')[0].innerHTML = trnkOpt;
}
if (column[8].innerHTML.match("checkmark.jpg")) {
document.getElementById('portfast').checked = true;
document.getElementById('portfast').value = 'true';
}
if (column[9].innerHTML.match("checkmark.jpg")) {
document.getElementById('bpdu').checked = true;
document.getElementById('bpdu').value = 'true';
}
if (column[10].innerHTML != "") {
document.getElementById('aclIn').value = column[10].innerHTML.trim();
}
if (column[11].innerHTML != "") {
document.getElementById('aclOut').value = column[11].innerHTML.trim();
}
if (column[12].innerHTML != "") {
document.getElementById('aclSession').value = column[12].innerHTML.trim();
}
if (column[13].innerHTML != "") {
document.getElementById('aclsessionvlan').value = column[13].innerHTML.trim();
}
if (column[14].innerHTML != "") {
portJumboMtu.checked = (column[14].innerHTML == "jumboMtu disable") ? false : true;
}
var confTrustVlanArr = column[15].innerHTML.split(","),
trustOpt = "",
tv;
for (tv = 0; tv < confTrustVlanArr.length; tv++) {
if (confTrustVlanArr[tv] != "") {
trustOpt += "<option value='" + confTrustVlanArr[tv] + "'>" + confTrustVlanArr[tv] + "</option>";
}
}
if (document.getElementsByName('trustvlans')) {
document.getElementsByName('trustvlans')[0].innerHTML = trustOpt;
}
}
this.cancelPortPopTable = function (mainTable, newTab, btnLastName) {
this.clearPortAddTable();
document.getElementById(newTab).style.display = "none";
document.getElementById('horizontalLine1').style.display = "none";
if (document.getElementById("selectedRowIndx" + btnLastName).value != "") {
var selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
vm[selRowIndx].removeAttribute("class", "selectedRow");
}
document.getElementById("nativavlan").options[0].selected = 'selected';
selectRowSts = true;
}
this.clearPortAddTable = function () {
document.getElementById('portslot').value = "";
document.getElementById('description').value = "";
document.getElementById('portShutdown').checked = true;
document.getElementById('trusted').checked = false;
document.getElementById('speed').value = "";
document.getElementById('duplex').value = "";
document.getElementsByName('portMode')[0].checked = true;
if (document.getElementsByName('trunkvlans')) {
document.getElementsByName('trunkvlans')[0].innerHTML = "";
}
document.getElementById('portfast').checked = false;
document.getElementById('bpdu').checked = false;
document.getElementById('aclIn').value = "";
document.getElementById('aclOut').value = "";
document.getElementById('aclSession').value = "";
document.getElementById('aclsessionvlan').value = "";
document.getElementById('jumboMtu').checked = false;
document.getElementsByName('trustvlans')[0].innerHTML = "";
}
this.cancelPortChannelPopTable = function (mainTable, newTab, btnLastName) {
this.clearPortChannelAddTable();
document.getElementById(newTab).style.display = "none";
document.getElementById('horizontalLinePortChannel').style.display = "none";
if (document.getElementById("selectedRowIndx" + btnLastName).value != "") {
var selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
vm[selRowIndx].removeAttribute("class", "selectedRow");
}
document.getElementById("pcNativavlan").options[0].selected = 'selected';
selectRowSts = true;
}
this.clearPortChannelAddTable = function () {
document.getElementById('portChannelId').value = "";
document.getElementById('pcShutdown').checked = true;
document.getElementById('pcDescription').value = "";
document.getElementById('pcTrusted').checked = false;
document.getElementsByName('pcMode')[0].checked = true;
if (document.getElementsByName('pcTrunkvlans')) {
document.getElementsByName('pcTrunkvlans')[0].innerHTML = "";
}
document.getElementById('pcPortfast').checked = false;
document.getElementById('pcBpdu').checked = false;
document.getElementById('pcAclSession').value = "";
document.getElementById('pcAclsessionvlan').value = "";
document.getElementById('pcJumboMtu').checked = false;
document.getElementsByName('pcTrustvlans')[0].innerHTML = "";
}
this.getNewTableValueForPort = function (parentTable, btnLastName) {
var aclSession = document.getElementById('aclSession');
var trustedSts = document.getElementById('trusted').checked;
var aclsessionvlan = document.getElementById('aclsessionvlan');
if (aclSession.value != "" && !trustedSts) {
var portS = document.getElementById('portslot').value.split("GE-")[1].trim();
alert("To configure session ACL port " + portS + " must be trusted.");
} else if (aclSession.value == "" && aclsessionvlan.value != "") {
alert("Please select session ACL.");
} else {
var newPortArr = [];
var pMode = document.getElementsByName('portMode');
var newPortSlot = document.getElementById('portslot').value;
var newDesc = document.getElementById('description').value;
if (document.getElementById('trusted').checked) {
var newTrusted = "<img src='/images/checkmark.jpg' />";
} else {
var newTrusted = "";
}
if (document.getElementById('portShutdown').checked) {
var newShutdown = "<img src='/images/checkmark.jpg' />";
} else {
var newShutdown = "";
}
var newSpeedDuplex = document.getElementById('speed').value + "/" + document.getElementById('duplex').value;
var portModeVal = "";
var newNativeVlan = "";
var newTrunk_Access_Vlans = "";
var accessVlanVal = "";
var nativVlanVal = "";
var jumboMtu = document.getElementById('jumboMtu').checked ? "jumboMtu enable" : "jumboMtu disable";
var newTrustedVlan = "";
if (document.getElementById('nativavlan')) {
nativVlanVal = document.getElementById('nativavlan').value;
}
if (document.getElementById('accessvlan')) {
accessVlanVal = document.getElementById('accessvlan').value;
}
if (pMode[0].checked) {
portModeVal = "access";
newNativeVlan = accessVlanVal == "" ? "" : accessVlanVal;
} else if (pMode[1].checked) {
portModeVal = "trunk";
newNativeVlan = nativVlanVal == "" ? "" : nativVlanVal;
var opts = document.getElementsByName('trunkvlans')[0].options;
for (var f = 0; f < opts.length; f++) {
if (f === opts.length - 1) {
newTrunk_Access_Vlans += opts[f].value;
} else {
newTrunk_Access_Vlans += opts[f].value + ",";
}
}
}
var opts = document.getElementsByName('trustvlans')[0].options;
for (var f = 0; f < opts.length; f++) {
if (f === opts.length - 1) {
newTrustedVlan += opts[f].value;
} else {
newTrustedVlan += opts[f].value + ",";
}
}
if (document.getElementById('portfast').checked) {
var newPortFast = "<img src='/images/checkmark.jpg' />";
} else {
var newPortFast = "";
}
if (document.getElementById('bpdu').checked) {
var newBpud = "<img src='/images/checkmark.jpg' />";
} else {
var newBpud = "";
}
var aclIn = "";
var aclOut = "";
var aclSession = "";
var aclSessionVlan = "";
if (document.getElementById('aclIn')) {
aclIn = document.getElementById('aclIn').value;
}
if (document.getElementById('aclIn')) {
aclOut = document.getElementById('aclOut').value;
}
if (document.getElementById('aclIn')) {
aclSession = document.getElementById('aclSession').value;
}
if (document.getElementById('aclIn')) {
aclSessionVlan = document.getElementById('aclsessionvlan').value;
}
newPortArr = [newPortSlot, newShutdown, newDesc, newTrusted, newSpeedDuplex, portModeVal, newNativeVlan, newTrunk_Access_Vlans, newPortFast, newBpud, aclIn, aclOut, aclSession, aclSessionVlan, jumboMtu, newTrustedVlan];
document.getElementById('horizontalLine2').style.display = "";
document.getElementById('portAddRow').style.display = "none";
document.getElementsByName("editBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
var selectedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(parentTable).getElementsByTagName("tr");
vm[selectedRowIndx].removeAttribute("class", "selectedRow");
var column = vm[selectedRowIndx].getElementsByTagName("td");
for (var np = 0; np < newPortArr.length; np++) {
column[np].innerHTML = newPortArr[np];
}
newPortArr.unshift(parentTable);
var arrayInserted = false;
if (RemoteNodeCommonFunc.editList.length > 0) {
for (var s = 0; s < RemoteNodeCommonFunc.editList.length; s++) {
if ((RemoteNodeCommonFunc.editList[s][0] == "portTable") && (RemoteNodeCommonFunc.editList[s][1] == newPortArr[1])) {
RemoteNodeCommonFunc.editList.splice(s, 1, newPortArr);
var arrayInserted = true;
break;
}
}
if (!arrayInserted)
RemoteNodeCommonFunc.editList.push(newPortArr);
} else
RemoteNodeCommonFunc.editList.push(newPortArr);
}
}
this.getNewTableValueForPortChannel = function (parentTable, btnLastName) {
var pcAclSession = document.getElementById('pcAclSession');
var pcAclsessionvlan = document.getElementById('pcAclsessionvlan');
if (aclSession.value == "" && aclsessionvlan.value != "") {
alert("Please select session ACL.");
} else {
var newPortChArr = [];
var pcId = document.getElementById('portChannelId').value;
var selectedPortArr = [];
var newPortStr = "";
var portNo = remote_node_config.channelMembers(model);
var selectedPortArrDom = [];
for (var i = 0; i < portNo; i++) {
selectedPortArrDom.push(document.getElementById("selectedPort" + i));
}
for (var i = 0; i < portNo; i++) {
if (selectedPortArrDom[i].checked) {
selectedPortArr.push("0/0/" + i);
}
}
var validationMsg = RemoteNodeValidation.validatePortsForInterface(selectedPortArr, portNo);
if (validationMsg) {
alert(validationMsg);
return;
}
newPortStr = selectedPortArr.toString();
var newPcShutdown = document.getElementById('pcShutdown').checked ? "<img src='/images/checkmark.jpg' />" : "";
var newDescription = document.getElementById('pcDescription').value;
var newPcTrusted = document.getElementById('pcTrusted').checked ? "<img src='/images/checkmark.jpg' />" : "";
var pcMode = document.getElementsByName('pcMode');
var newPcModeVal = "";
var newPcNativeVlan = "";
var newPcAllowedVlans = "";
var newPcAccessVlan = "";
var nativeAccessVlanVal = "";
var newTrunk_Access_Vlans = "";
var newJumboMtu = document.getElementById('pcJumboMtu').checked ? "jumboMtu enable" : "jumboMtu disable";
var newTrustedVlan = "";
if (document.getElementById('pcNativavlan')) {
newPcNativeVlan = document.getElementById('pcNativavlan').value;
}
if (document.getElementById('pcAccessvlan')) {
newPcAccessVlan = document.getElementById('pcAccessvlan').value;
}
if (pcMode[0].checked) {
newPcModeVal = "access";
nativeAccessVlanVal = newPcAccessVlan;
} else if (pcMode[1].checked) {
newPcModeVal = "trunk";
nativeAccessVlanVal = newPcNativeVlan;
var opts = document.getElementsByName('pcTrunkvlans')[0].options;
for (var f = 0; f < opts.length; f++) {
if (f === opts.length - 1) {
newTrunk_Access_Vlans += opts[f].value;
} else {
newTrunk_Access_Vlans += opts[f].value + ",";
}
}
}
var opts = document.getElementsByName('pcTrustvlans')[0].options;
for (var f = 0; f < opts.length; f++) {
if (f === opts.length - 1) {
newTrustedVlan += opts[f].value;
} else {
newTrustedVlan += opts[f].value + ",";
}
}
var newPcPortFast = document.getElementById('pcPortfast').checked ? "<img src='/images/checkmark.jpg' />" : "";
var newPcBpdu = document.getElementById('pcBpdu').checked ? "<img src='/images/checkmark.jpg' />" : "";
var newPcSessionAcl = document.getElementById('pcAclSession').value;
var newPcSessionVlan = document.getElementById('pcAclsessionvlan').value
newPortChArr = [pcId, newPortStr, newPcShutdown, newDescription, newPcTrusted, newPcModeVal, nativeAccessVlanVal, newTrunk_Access_Vlans, newPcPortFast, newPcBpdu, newPcSessionAcl, newPcSessionVlan, newJumboMtu, newTrustedVlan];
document.getElementById('horizontalLinePortChannel').style.display = "";
document.getElementById('portChannelAddRow').style.display = "none";
document.getElementsByName("editBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
var selectedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(parentTable).getElementsByTagName("tr");
vm[selectedRowIndx].removeAttribute("class", "selectedRow");
var column = vm[selectedRowIndx].getElementsByTagName("td");
for (var np = 0; np < newPortChArr.length; np++) {
column[np].innerHTML = newPortChArr[np];
}
newPortChArr.unshift(parentTable);
var arrayInserted = false;
if (RemoteNodeCommonFunc.editList.length > 0) {
for (var s = 0; s < RemoteNodeCommonFunc.editList.length; s++) {
if ((RemoteNodeCommonFunc.editList[s][0] == "portChannelTable") && (RemoteNodeCommonFunc.editList[s][1] == newPortChArr[1])) {
RemoteNodeCommonFunc.editList.splice(s, 1, newPortChArr);
var arrayInserted = true;
break;
}
}
if (!arrayInserted)
RemoteNodeCommonFunc.editList.push(newPortChArr);
} else
RemoteNodeCommonFunc.editList.push(newPortChArr);
}
}
this.editRowValuePortChannel = function (mainTable, btnLastName) {
this.clearPortChannelAddTable();
this.closeOpenPopUpInPage('portChannelAddRow');
var vlanTableData = this.getUserAndUplinkVlans();
var sortedVlanArr1 = vlanTableData.sort(function (a, b) {
return a - b;
});
var finalVlanArrForPort = this.removeDuplicatesInPlace(sortedVlanArr1);
var nativevlanOpt = "";
nativevlanOpt = "<option value=''>-Select Option-</option>";
for (var nv = 0; nv < finalVlanArrForPort.length; nv++) {
nativevlanOpt += "<option value='" + finalVlanArrForPort[nv] + "'>" + finalVlanArrForPort[nv] + "</option>";
}
document.getElementById('horizontalLinePortChannel').style.display = "";
document.getElementById('portChannelAddRow').style.display = "";
document.getElementsByName("editBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
var selectedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
var column = vm[selectedRowIndx].getElementsByTagName("td");
document.getElementById('portChannelId').value = column[0].innerHTML;
document.getElementById('portChannelId').setAttribute("disabled", "disabled");
var pcDescription = document.getElementById('pcDescription');
var pcEnable = document.getElementById('pcShutdown');
var pcTrusted = document.getElementById('pcTrusted');
var pcAccess = document.getElementById('pcAccessvlan');
var pcMode = document.getElementsByName('pcMode');
var pcFast = document.getElementById('pcPortfast');
var pcBpdu = document.getElementById('pcBpdu');
var pcAclsession = document.getElementById('pcAclSession');
var pcAclsessionVlan = document.getElementById('pcAclsessionvlan');
var pcJumboMtu = document.getElementById('pcJumboMtu');
document.getElementById('pcNativavlan').innerHTML = nativevlanOpt;
pcAccess.innerHTML = nativevlanOpt;
pcAclsessionVlan.innerHTML = nativevlanOpt;
var portNo = remote_node_config.channelMembers(model);
var selectedPortArrDom = [];
for (var i = 0; i < portNo; i++) {
selectedPortArrDom.push(document.getElementById("selectedPort" + i));
}
if (column[1].innerHTML) {
var portmember = column[1].innerHTML;
var portmemberArr = portmember.split(",");
for (var i = 0; i < portNo; i++) {
var port = "0/0/" + i;
selectedPortArrDom[i].checked = (portmemberArr.indexOf(port) !== -1) ? true : false;
}
} else {
for (var i = 0; i < portNo; i++) {
selectedPortArrDom[i].checked = false;
}
}
pcEnable.checked = (column[2].innerHTML.match("checkmark.jpg")) ? true : false;
pcDescription.value = column[3].innerHTML;
pcTrusted.checked = (column[4].innerHTML.match("checkmark.jpg")) ? true : false;
var modeSelected = column[5].innerHTML;
if (modeSelected == 'access') {
document.getElementById('pcAvlan').style.display = "none";
document.getElementById('pcNvlan').style.display = "none";
document.getElementById('pcAccvlan').style.display = "";
document.getElementById('pcNativavlan').value = "";
pcAccess.value = column[6].innerHTML;
pcMode[0].checked = true;
}
if (modeSelected == 'trunk') {
document.getElementById('pcAvlan').style.display = "";
document.getElementById('pcNvlan').style.display = "";
document.getElementById('pcAccvlan').style.display = "none";
document.getElementById('pcNativavlan').value = column[6].innerHTML;
pcMode[1].checked = true;
}
document.getElementsByName('pcSelecttrunkvlans')[0].innerHTML = nativevlanOpt;
document.getElementsByName('pcSelecttrustvlans')[0].innerHTML = nativevlanOpt;
var confTrunkVlanArr = "";
if (modeSelected == 'trunk') {
confTrunkVlanArr = column[7].innerHTML.split(",");
}
var trnkOpt = "";
for (var tv = 0; tv < confTrunkVlanArr.length; tv++) {
if (confTrunkVlanArr[tv] != "") {
trnkOpt += "<option value='" + confTrunkVlanArr[tv] + "'>" + confTrunkVlanArr[tv] + "</option>";
}
}
if (document.getElementsByName('pcTrunkvlans')) {
document.getElementsByName('pcTrunkvlans')[0].innerHTML = trnkOpt;
}
pcFast.checked = (column[8].innerHTML.match("checkmark.jpg")) ? true : false;
pcBpdu.checked = (column[9].innerHTML.match("checkmark.jpg")) ? true : false;
if (column[10].innerHTML != "") {
pcAclsession.value = column[10].innerHTML.trim();
}
if (column[11].innerHTML != "") {
pcAclsessionVlan.value = column[11].innerHTML.trim();
}
if (column[12].innerHTML != "") {
pcJumboMtu.checked = (column[12].innerHTML == "jumboMtu disable") ? false : true;
}
var confTrustVlanArr = column[13].innerHTML.split(","),
trustOpt = "",
tv;
for (tv = 0; tv < confTrustVlanArr.length; tv++) {
if (confTrustVlanArr[tv] != "") {
trustOpt += "<option value='" + confTrustVlanArr[tv] + "'>" + confTrustVlanArr[tv] + "</option>";
}
}
if (document.getElementsByName('pcTrustvlans')) {
document.getElementsByName('pcTrustvlans')[0].innerHTML = trustOpt;
}
}
this.pcAllowAddTrunkVlan = function () {
if (document.getElementsByName('pcMode')[1].checked) {
document.getElementById('pcAvlan').style.display = "";
document.getElementById('pcNvlan').style.display = "";
document.getElementById('pcAccvlan').style.display = "none";
} else if (document.getElementsByName('pcMode')[0].checked) {
document.getElementById('pcAvlan').style.display = "none";
document.getElementById('pcNvlan').style.display = "none";
document.getElementById('pcAccvlan').style.display = "";
if (document.getElementById('pcNativavlan')) {
document.getElementById('pcNativavlan').value = "";
}
if (document.getElementsByName('pcTrunkvlans')) {
document.getElementsByName('pcTrunkvlans').value = "";
}
}
}
this.allowAddTrunkVlan = function () {
if (document.getElementsByName('portMode')[1].checked) {
document.getElementById('avlan').style.display = "";
document.getElementById('nvlan').style.display = "";
document.getElementById('accvlan').style.display = "none";
} else if (document.getElementsByName('portMode')[0].checked) {
document.getElementById('avlan').style.display = "none";
document.getElementById('nvlan').style.display = "none";
document.getElementById('accvlan').style.display = "";
if (document.getElementById('nativavlan')) {
document.getElementById('nativavlan').value = "";
}
if (document.getElementsByName('trunkvlans')) {
document.getElementsByName('trunkvlans').value = "";
}
}
}
this.addVlanTrunkVlans = function () {
var vlist = document.getElementsByName('selecttrunkvlans')[0];
var alist = document.getElementsByName('trunkvlans')[0];
for (var i = 0; i < vlist.options.length; i++) {
var found = false;
if (vlist.options[i].selected) {
var vlan = vlist.options[i].value;
for (j = 0; j < alist.options.length; j++) {
if (alist.options[j].value == vlan) {
found = true;
break;
}
}
if (!found) {
var o = alist.options[alist.options.length] = new Option();
o.value = vlan;
o.text = vlan;
}
}
}
}
this.addVlanTrustVlans = function () {
var vlist = document.getElementsByName('selecttrustvlans')[0];
var alist = document.getElementsByName('trustvlans')[0];
for (var i = 0; i < vlist.options.length; i++) {
var found = false;
if (vlist.options[i].selected) {
var vlan = vlist.options[i].value;
for (j = 0; j < alist.options.length; j++) {
if (alist.options[j].value == vlan) {
found = true;
break;
}
}
if (!found) {
var o = alist.options[alist.options.length] = new Option();
o.value = vlan;
o.text = vlan;
}
}
}
}
this.pcAddVlanTrunkVlans = function () {
var vlist = document.getElementsByName('pcSelecttrunkvlans')[0];
var alist = document.getElementsByName('pcTrunkvlans')[0];
for (var i = 0; i < vlist.options.length; i++) {
var found = false;
if (vlist.options[i].selected) {
var vlan = vlist.options[i].value;
for (j = 0; j < alist.options.length; j++) {
if (alist.options[j].value == vlan) {
found = true;
break;
}
}
if (!found) {
var o = alist.options[alist.options.length] = new Option();
o.value = vlan;
o.text = vlan;
}
}
}
}
this.pcAddVlanTrustVlans = function () {
var vlist = document.getElementsByName('pcSelecttrustvlans')[0];
var alist = document.getElementsByName('pcTrustvlans')[0];
for (var i = 0; i < vlist.options.length; i++) {
var found = false;
if (vlist.options[i].selected) {
var vlan = vlist.options[i].value;
for (j = 0; j < alist.options.length; j++) {
if (alist.options[j].value == vlan) {
found = true;
break;
}
}
if (!found) {
var o = alist.options[alist.options.length] = new Option();
o.value = vlan;
o.text = vlan;
}
}
}
}
this.remTrunlVlan = function () {
var newlist = new Array();
var j = 0;
var alist = document.getElementsByName('trunkvlans')[0];
for (var i = 0; i < alist.options.length; i++) {
if (!alist.options[i].selected) {
newlist[j] = alist.options[i].value;
j++;
}
}
for (var i = 0; i < newlist.length; i++) {
alist.options[i].value = newlist[i];
alist.options[i].text = newlist[i];
alist.options[i].selected = false;
}
alist.options.length = newlist.length;
this.disableRmVLanBtn(true);
}
this.pcRemTrunlVlan = function () {
var newlist = new Array();
var j = 0;
var alist = document.getElementsByName('pcTrunkvlans')[0];
for (var i = 0; i < alist.options.length; i++) {
if (!alist.options[i].selected) {
newlist[j] = alist.options[i].value;
j++;
}
}
for (var i = 0; i < newlist.length; i++) {
alist.options[i].value = newlist[i];
alist.options[i].text = newlist[i];
alist.options[i].selected = false;
}
alist.options.length = newlist.length;
this.pcDisableRmVLanBtn(true);
}
this.disableRmVLanBtn = function (value) {
var pm = document.getElementsByName('remvlanbtn')[0];
pm.disabled = value;
}
this.remTrustVlan = function () {
var newlist = new Array();
var j = 0;
var alist = document.getElementsByName('trustvlans')[0];
for (var i = 0; i < alist.options.length; i++) {
if (!alist.options[i].selected) {
newlist[j] = alist.options[i].value;
j++;
}
}
for (var i = 0; i < newlist.length; i++) {
alist.options[i].value = newlist[i];
alist.options[i].text = newlist[i];
alist.options[i].selected = false;
}
alist.options.length = newlist.length;
this.disableRmTrustVLanBtn(true);
}
this.disableRmTrustVLanBtn = function (value) {
var pm = document.getElementsByName('remTrustedvlanbtn')[0];
pm.disabled = value;
}
this.pcDisableRmVLanBtn = function (value) {
var pm = document.getElementsByName('pcRemvlanbtn')[0];
pm.disabled = value;
}
this.pcRemTrustVlan = function () {
var newlist = new Array();
var j = 0;
var alist = document.getElementsByName('pcTrustvlans')[0];
for (var i = 0; i < alist.options.length; i++) {
if (!alist.options[i].selected) {
newlist[j] = alist.options[i].value;
j++;
}
}
for (var i = 0; i < newlist.length; i++) {
alist.options[i].value = newlist[i];
alist.options[i].text = newlist[i];
alist.options[i].selected = false;
}
alist.options.length = newlist.length;
this.pcDisableRmTrustVLanBtn(true);
}
this.pcDisableRmTrustVLanBtn = function (value) {
var pm = document.getElementsByName('pcRemTrustedvlanbtn')[0];
pm.disabled = value;
}
this.onChangeLifetimeDef = function (lifetimedef, lifetime, lifetimevalue) {
var vm = document.getElementsByName(lifetimedef)[0];
var vm2 = document.getElementsByName(lifetime)[0];
if (vm.checked) {
WebUtil.disableTextField(vm2);
vm2.value = "";
} else {
WebUtil.enableTextField(vm2);
vm2.value = (lifetimevalue) ? lifetimevalue : "";
}
}
this.createPopUp = function (targetElement, popupId, textId, action) {
if (action == 'clone') {
var profileWithSameModel = [];
var selProfName = this.getSelectedProfileValue();
var selModl = document.getElementById("modelGrp").value;
if (selModl == "none") {
alert("Specify model before executing clone");
} else {
for (var p = 0; p < profList.length; p++) {
var md = this.getModelNo(profList[p]);
if (selModl == md) {
profileWithSameModel.push(profList[p]);
}
}
var pOpt = "";
for (var o = 0; o < profileWithSameModel.length; o++) {
if (profileWithSameModel[o] != selProfName) {
pOpt += "<option>" + profileWithSameModel[o] + "</option>";
}
}
if (pOpt != "") {
document.getElementById(popupId).style.display = "block";
var elementAxis = this.getOffset(document.getElementById(targetElement).parentNode);
var top = elementAxis.top,
left = elementAxis.left;
document.getElementById(popupId).style.top = (top - 1) + "px";
document.getElementById(popupId).style.left = (left - 2) + "px";
document.getElementById(textId).focus();
document.getElementById(textId).innerHTML = pOpt;
} else {
alert("Profile with same model does not exist.");
}
}
}
if (action == 'add') {
document.getElementById(popupId).style.display = "block";
var elementAxis = this.getOffset(document.getElementById(targetElement).parentNode);
var top = elementAxis.top,
left = elementAxis.left;
document.getElementById(popupId).style.top = (top - 1) + "px";
document.getElementById(popupId).style.left = (left - 2) + "px";
document.getElementById(textId).focus();
document.getElementById(textId).select();
}
}
this.createCACertPopUp = function (targetElement, popupId, textId, action) {
document.getElementById(popupId).style.display = "block";
var elementAxis = this.getOffset(document.getElementById(targetElement).parentNode);
var top = elementAxis.top,
left = elementAxis.left;
document.getElementById(popupId).style.top = (top - 1) + "px";
document.getElementById(popupId).style.left = (left - 2) + "px";
document.getElementById(textId).focus();
}
this.getOffset = function (el) {
var _x = 0;
var _y = 0;
while (el && !isNaN(el.offsetLeft) && !isNaN(el.offsetTop)) {
_x += el.offsetLeft - el.scrollLeft;
_y += el.offsetTop - el.scrollTop;
el = el.offsetParent;
}
return {
top: _y,
left: _x
};
}
this.cancelPopUp = function (id, textId) {
document.getElementById(id).style.display = "none";
if (document.getElementById(textId).type == 'text') {
document.getElementById(textId).value = "New-Profile";
}
}
this.selectCACert = function (id) {
document.getElementById('CaCertDelete').removeAttribute("disabled");
}
this.showGroupInfo = function (profName) {
document.getElementById("newProfPopupClone").style.display = "none";
document.getElementById("newProfPopup").style.display = "none";
document.getElementById("modelSection").style.display = "";
if (profList.indexOf(profName) > -1) {
document.getElementById('newprofClone').removeAttribute("disabled");
} else {
document.getElementById('newprofClone').setAttribute("disabled", "disabled");
}
document.getElementById('newprofDelete').removeAttribute("disabled");
document.getElementById('rnGrpName').innerHTML = profName;
var modelNo = this.getModelNo(profName);
var modelOptVal = document.getElementById('modelGrp').options;
if (modelNo != "") {
for (var m = 0; m < modelOptVal.length; m++) {
document.getElementById('modelGrp').options[m].removeAttribute("selected");
if (modelNo === modelOptVal[m].value) {
var s = document.getElementById('modelGrp').options[m];
setTimeout(
function () {
s.setAttribute("selected", "selected");
document.getElementById('modelGrp').value = modelNo;
}, 0);
document.getElementById('modelGrp').setAttribute("disabled", "disabled");
}
}
} else {
for (var k = 0; k < modelOptVal.length; k++) {
document.getElementById('modelGrp').options[k].removeAttribute("selected");
}
var p = document.getElementById('modelGrp').options[0];
setTimeout(
function () {
p.setAttribute("selected", "selected");
document.getElementById('modelGrp').value = 'none'
}, 2);
document.getElementById('modelGrp').removeAttribute("disabled");
}
RemoteNodeData.selectedProfileName = profName;
for (var i = 0; i < newPushedProfileList.length; i++) {
if (newPushedProfileList[i].name === profName) {
document.getElementsByName('ipManagement')[0].value = "dynamic";
document.getElementsByName('ipManagement')[0].disabled = false;
return;
}
}
this.showProfiletable(profName, true);
}
this.getModelNo = function (profileName) {
var model = "";
var cmd = "show branch-config-group " + profileName;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if (dataNode == null) {
return;
}
var node = dataNode.getElementsByTagName("data");
for (var n = 0; n < node.length; n++) {
if (node[n].childNodes[0].nodeValue.match('model')) {
var modelStr = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var ModelRegExp = /model\s(.*)/;
model = modelStr.trim().match(new RegExp(ModelRegExp))[1];
break;
}
}
return model;
}
this.createProfile = function (id, textId) {
var modelOptVal = document.getElementById('modelGrp').options;
var profName = document.getElementById(textId);
var validName = this.validateProfileName(profName);
if (validName["flag"] == false) {
alert(validName["reason"]);
profName.focus();
return;
} else {
RemoteNodeCommonFunc.unselectAllRowProfMgmtTable();
var newProfDataArr = [validName.grpname, "", ""];
var rowLen = document.getElementById('profListTable').getElementsByTagName("tr").length;
var tableRef = document.getElementById('profListTable');
var newRow = tableRef.insertRow(rowLen);
for (var tb = 0; tb < newProfDataArr.length; tb++) {
var newCell = newRow.insertCell(tb);
var newText = document.createTextNode(newProfDataArr[tb]);
newCell.appendChild(newText)
}
newRow.setAttribute("id", rowLen)
newRow.setAttribute("class", 'selectedRow')
newRow.setAttribute("onClick", "RemoteNodeCommonFunc.SelectRowProfileListTable(this, \"#fe0000\", \"profListTable\", event, \"selectedRowIndxPlm\")");
document.getElementById("selectedRowIndxPlm").value = rowLen;
addedProfArr['name'] = validName.grpname;
addedProfArr['model'] = "";
newPushedProfileList.push(addedProfArr);
addedProfArr = [];
this.cancelPopUp(id, textId);
document.getElementById('modelGrp').removeAttribute("disabled");
document.getElementById('newprofClone').setAttribute("disabled", "disabled");
document.getElementById("modelSection").style.display = "";
document.getElementById('rnGrpName').innerHTML = validName.grpname;
document.getElementById('modelGrp').value = 'none';
document.getElementsByName('ipManagement')[0].removeAttribute("disabled");
document.getElementsByName('ipManagement')[0].value = 'dynamic';
document.getElementById('ipStaticMgmtTable').innerHTML = "";
document.getElementsByName('importExportAction')[0].style.display = "none";
document.getElementsByName('importExportAction')[0].value = "export";
if (document.getElementsByName("fileMgmtDiv")[0]) document.getElementsByName("fileMgmtDiv")[0].style.display = "none";
if (document.getElementsByName("fileMgmtDiv")[1]) document.getElementsByName("fileMgmtDiv")[1].style.display = "none";
document.getElementById('newprofDelete').removeAttribute("disabled");
if (document.getElementById("modelGrp").value == "none" || document.getElementById("modelGrp").value == "") {
document.getElementById('newprofList').setAttribute("disabled", "disabled");
}
}
}
this.AddCACert = function (id, textId) {
var profName = document.getElementById(textId);
var vms = document.getElementById('rnpgrp_cacert');
var addSts = true;
if (profName.value == "") {
alert("Please select a CA Certificate.");
addSts = false;
} else {
for (var s = 0; s < vms.length; s++) {
if (vms.options[s].value == profName.value) {
alert("Selected Certificate already exist.");
addSts = false;
break;
}
}
}
if (addSts) {
var olen = vms.options.length;
vms.options[olen] = new Option(profName.value, profName.value);
addCaCertificateAdd['certName'] = profName.value;
newPushedCaCertList.push(profName.value);
document.getElementById('CaCertDelete').removeAttribute("disabled");
vms.selectedIndex = olen;
this.cancelCACertPopUp(id, textId);
}
}
this.cancelCACertPopUp = function (id, textId) {
document.getElementById(textId).value = "";
document.getElementById(id).style.display = "none";
}
this.deleteCaCert = function () {
var selCaCert = document.getElementById('rnpgrp_cacert');
if (selCaCert.selectedIndex == -1) {
alert("Please select a branch config group to delete.");
return;
}
if (window.confirm("Are you sure you want to remove " + selCaCert.value) == true) {
var configuredCACertArr = remote_node_config.removeDuplicatesInPlace(remoteNodeTablesData.rnpCaCert);
if (configuredCACertArr.toString().indexOf(selCaCert.value) != -1) {
deletedCaCert.push(selCaCert.value);
}
for (var d = 0; d < newPushedCaCertList.length; d++) {
if (newPushedCaCertList[d] == selCaCert.value) {
newPushedCaCertList.splice(d, 1);
}
}
selCaCert.remove(selCaCert.selectedIndex);
}
}
this.deleteProfile = function () {
var cmd_node_list = "show local-userdb-branch";
var xDoc_node_list = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd_node_list);
var dataNode_node_list = (xDoc_node_list) ? WebUtil.getResult(xDoc_node_list) : null;
if (dataNode_node_list == null) {
return;
}
var cliOPNodeList = WebUtil.parseCliTable(dataNode_node_list);
var cliRowOpNodeList = cliOPNodeList[0].rows;
var renodeNodeLisrArr = [];
for (nl = 0; nl < cliRowOpNodeList.length; nl++) {
for (var a = 0; a < cliRowOpNodeList[nl].length; a++) {
renodeNodeLisrArr.push(cliRowOpNodeList[nl][1]);
break;
}
}
var selgrp = this.getSelectedProfileValue();
if (selgrp == "") {
alert("Please select a remote node group to delete");
return;
}
if (renodeNodeLisrArr.indexOf(selgrp) != -1) {
alert("Config group is being used. Remove reference in Whitelist before deleting.");
return;
}
if (window.confirm("Are you sure you want to remove " + selgrp + " group") == true) {
document.getElementById("modelSection").style.display = "none";
document.getElementById('ipStaticMgmtTable').innerHTML = "";
var allProfileLists = remote_node_config.getProfileList();
for (var p = 0; p < allProfileLists.length; p++) {
if (allProfileLists[p].profName == selgrp) {
WebUtil.execXml(WebUtil.execCommandContextXml + '?no branch-config-group \"' + selgrp + '\"');
}
}
for (var d = 0; d < newPushedProfileList.length; d++) {
if (newPushedProfileList[d].name == selgrp) {
newPushedProfileList.splice(d, 1);
document.getElementById('newprofList').removeAttribute('disabled');
}
}
var table = document.getElementById('profListTable');
var rowCount = table.rows.length;
var row = table.getElementsByTagName("tr");
var selRowIndx = document.getElementById('selectedRowIndxPlm');
for (var i = 1; i < rowCount; i++) {
if (i == parseInt(selRowIndx.value)) {
table.deleteRow(selRowIndx.value);
selRowIndx.value = "";
if (document.getElementById('newprofClone')) {
document.getElementById('newprofClone').setAttribute("disabled", "disabled");
}
if (document.getElementById("newprofDelete")) {
document.getElementById("newprofDelete").setAttribute("disabled", "disabled");
}
}
}
for (var c = 1; c < row.length; c++) {
row[c].id = c;
}
}
}
this.cloneProfile = function (profilePopUp, targetProfile) {
var sf = this.getSelectedProfileValue();
var tf = document.getElementById(targetProfile).value;
if (tf != "") {
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?branch-config-group " + tf + " validate");
var dataNode = null;
var validateErr = "";
if (rnpResult != null) {
dataNode = WebUtil.getResult(rnpResult);
}
if (WebUtil.isError(dataNode)) {
var validateErr = WebUtil.isError(dataNode);
}
if (dataNode && dataNode.hasChildNodes() && dataNode.childNodes[0].tagName == "ERROR" && validateErr != "") {
alert("Source branch group (" + tf + ") is not Validated.");
return;
}
}
clnProfArr['sourceProf'] = sf;
clnProfArr['targetProf'] = tf;
var sts = true;
for (var c = 0; c < cloneProfileArray.length; c++) {
if (cloneProfileArray[c].sourceProf == sf && cloneProfileArray[c].targetProf == tf) {
alert(tf + " has been Cloned, please choose another profile.");
sts = false;
break;
}
}
if (sts) {
cloneProfileArray.push(clnProfArr);
clnProfArr = [];
}
document.getElementById(profilePopUp).style.display = "none";
}
this.getServerCert = function () {
var execCommand = "?show crypto-local pki serverCert";
var dataNode = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
var arr = WebUtil.parseCliTable(dataNode);
arr = arr[0];
var serverCertsName = [];
for (var i = 0; i < arr.rows.length; i++) {
serverCertsName.push(arr.rows[i][0]);
}
return serverCertsName;
}
this.getTrustedCaCert = function () {
var execCommand = "?show crypto-local pki trustedCA";
var dataNode = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
var arr = WebUtil.parseCliTable(dataNode);
arr = arr[0];
var trustedCACertsName = [];
for (var i = 0; i < arr.rows.length; i++) {
trustedCACertsName.push(arr.rows[i][0]);
}
return trustedCACertsName;
}
this.getOCSPResponderCert = function () {
var execCommand = "?show crypto-local pki OCSPResponderCert";
var dataNode = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
var subRow = "";
var ocspResponderCertArr = [];
var rows = dataNode.getElementsByTagName("r");
for (var i = 0; i < rows.length; i++) {
subRow = rows[i].getElementsByTagName("c");
ocspResponderCertArr.push(subRow[0].firstChild.nodeValue);
}
return ocspResponderCertArr;
}
this.validateProfileName = function (vm) {
var __rstr = "Please enter a valid group name (max: 255 chars)";
var flag = false;
var grpname = WebUtil.trimString(vm.value);
if (grpname == "") {
return ({
"flag": flag,
"reason": __rstr
});
}
var specialCharCheck = grpname.match(new RegExp("[$%&^*()]"));
if (specialCharCheck) {
return ({
"flag": flag,
"reason": "Special characters $%&^*() are not allowed."
});
}
var profListTablerow = document.getElementById('profListTable').getElementsByTagName("tr");
for (var i = 1; i < profListTablerow.length; i++) {
if (grpname.toLowerCase() == profListTablerow[i].getElementsByTagName("td")[0].innerHTML.toLowerCase()) {
return ({
"flag": flag,
"reason": "Group name already exists."
});
}
}
flag = true;
return ({
"flag": flag,
"reason": "",
"grpname": grpname
});
}
this.editRowValueWan = function (mainTable, btnLastName) {
document.getElementsByName("editBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
document.getElementsByName("deleteBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
document.getElementsByName("addBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
var selectedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
var column = vm[selectedRowIndx].getElementsByTagName("td");
document.getElementById("uplinkVal").setAttribute("disabled", "disabled");
this.getAllOptionForWan();
this.clearWanAddTable();
var ulinkColumn = column[0].innerHTML !== "" ? column[0].innerHTML : "";
var applicationColumn = column[1].innerHTML !== "" ? column[1].innerHTML : "";
var categoryColumn = column[2].innerHTML !== "" ? column[2].innerHTML : "";
var excludeColumn = column[3].innerHTML !== "" ? column[3].innerHTML : "";
var uploadColumn = column[4].innerHTML !== "" ? column[4].innerHTML : "";
var downloadColumn = column[5].innerHTML !== "" ? column[5].innerHTML : "";
if (ulinkColumn && ulinkColumn != "") {
document.getElementById("uplinkVal").value = ulinkColumn;
if (applicationColumn && applicationColumn != "" && excludeColumn == "" && categoryColumn == "") {
document.getElementById('uplinkType').value = 'application';
document.getElementById('appRow').style.display = "";
document.getElementById('appCarRow').style.display = "none";
document.getElementById('application').value = applicationColumn.trim();
document.getElementById('bwNameRow').style.display = "";
if (uploadColumn && uploadColumn != "") {
document.getElementById('bwContractr').value = uploadColumn;
document.getElementById('bwDerection').value = 'upstream';
} else if (downloadColumn && downloadColumn != "") {
document.getElementById('bwContractr').value = downloadColumn;
document.getElementById('bwDerection').value = 'downstream';
}
}
if (categoryColumn && categoryColumn != "" && applicationColumn == "" && excludeColumn == "") {
document.getElementById('uplinkType').value = 'category';
document.getElementById('appCarRow').style.display = "";
document.getElementById('appRow').style.display = "none";
document.getElementById('application').value = "";
document.getElementById('appCat').value = categoryColumn.trim();
document.getElementById('bwNameRow').style.display = "";
if (uploadColumn && uploadColumn != "") {
document.getElementById('bwContractr').value = uploadColumn;
document.getElementById('bwDerection').value = 'upstream';
} else if (downloadColumn && downloadColumn != "") {
document.getElementById('bwContractr').value = downloadColumn;
document.getElementById('bwDerection').value = 'downstream';
}
}
if (excludeColumn && excludeColumn != "" && excludeColumn.match('app-') && applicationColumn == "" && categoryColumn == "" && uploadColumn == "" && downloadColumn == "") {
var applicationName = excludeColumn.split("app-")[1];
document.getElementById('uplinkType').value = 'exclude';
document.getElementById('application').value = applicationName;
document.getElementById('appCarRow').style.display = "none";
document.getElementById('appRow').style.display = "";
document.getElementById('bwNameRow').style.display = "none";
document.getElementById('derectionRow').style.display = "none";
}
if (excludeColumn && excludeColumn != "" && excludeColumn.match('appcategory-') && applicationColumn == "" && categoryColumn == "" && uploadColumn == "" && downloadColumn == "") {
var applicationName = excludeColumn.split("appcategory-")[1];
document.getElementById('uplinkType').value = 'exclude';
document.getElementById('appCat').value = applicationName;
document.getElementById('appCarRow').style.display = "";
document.getElementById('appRow').style.display = "none";
document.getElementById('bwNameRow').style.display = "none";
document.getElementById('derectionRow').style.display = "none";
}
if (uploadColumn && uploadColumn != "" && applicationColumn == "" && categoryColumn == "" && excludeColumn == "") {
document.getElementById('uplinkType').value = '';
document.getElementById('bwContractr').value = uploadColumn;
document.getElementById('bwDerection').value = 'upstream';
document.getElementById('appCat').value = applicationName;
document.getElementById('appCarRow').style.display = "none";
document.getElementById('appRow').style.display = "none";
}
if (downloadColumn && downloadColumn != "" && applicationColumn == "" && categoryColumn == "" && excludeColumn == "") {
document.getElementById('uplinkType').value = '';
document.getElementById('bwContractr').value = downloadColumn;
document.getElementById('bwDerection').value = 'downstream';
document.getElementById('appCat').value = applicationName;
document.getElementById('appCarRow').style.display = "none";
document.getElementById('appRow').style.display = "none";
}
document.getElementById('wanAddRow').style.display = "";
document.getElementById('addNewForWan').style.display = "none";
document.getElementById('horizontalLine10').style.display = "";
}
selectRowSts = true;
}
this.clearWanAddTable = function () {
if (document.getElementById("uplinkVal").options.length > 0) {
document.getElementById("uplinkVal").options[0].selected = 'selected';
}
if (document.getElementById("bwNameRow")) {
document.getElementById("bwNameRow").style.display = "";
}
if (document.getElementById("derectionRow")) {
document.getElementById("derectionRow").style.display = "";
}
if (document.getElementById("uplinkType")) {
document.getElementById("uplinkType").value = "";
}
if (document.getElementById("bwContractr")) {
document.getElementById("bwContractr").value = "";
}
if (document.getElementById("appCat")) {
document.getElementById("appCat").value = "";
}
if (document.getElementById("application")) {
document.getElementById("application").value = "";
}
if (document.getElementById("bwDerection")) {
document.getElementById("bwDerection").value = "";
}
}
this.getAllOptionForWan = function () {
var UplinkValue = remote_node_config.getUplinkValue();
var uplinkOpt = "";
for (var u = 0; u < UplinkValue.length; u++) {
uplinkOpt += "<option value= " + UplinkValue[u] + ">" + UplinkValue[u] + "</option>";
}
document.getElementById('uplinkVal').innerHTML = uplinkOpt;
var appCategories = remote_node_config.getApplicationCategory();
var appCatOpt = "";
appCatOpt += "<option value= ''>-None-</option>";
for (var c = 0; c < appCategories.length; c++) {
appCatOpt += "<option value= " + appCategories[c] + ">" + appCategories[c] + "</option>";
}
document.getElementById('appCat').innerHTML = appCatOpt;
var bwcArr = remote_node_config.getBandWidthContrast();
var bwcOpt = "";
bwcOpt += "<option value= ''>-None-</option>";
for (var u = 0; u < bwcArr.length; u++) {
bwcOpt += "<option value= '" + bwcArr[u] + "'>" + bwcArr[u] + "</option>";
}
document.getElementById('bwContractr').innerHTML = bwcOpt;
var appArr = remote_node_config.getApplication();
var bwAppOpt = "";
bwAppOpt += "<option value= ''>-None-</option>";
for (var u = 0; u < appArr.length; u++) {
bwAppOpt += "<option value= " + appArr[u] + ">" + appArr[u] + "</option>";
}
document.getElementById('application').innerHTML = bwAppOpt;
}
this.onAddNewRowWan = function (addTableName, mainTable, btnLastName) {
this.getAllOptionForWan();
this.closeOpenPopUpInPage('wanAddRow');
var btn = btnLastName;
document.getElementById("uplinkVal").removeAttribute("disabled");
document.getElementById(addTableName).style.display = "";
document.getElementById('horizontalLine10').style.display = "";
document.getElementById('addNewForWan').style.display = "";
document.getElementsByName("deleteBtn" + btn)[0].setAttribute("disabled", "disabled");
document.getElementsByName("addBtn" + btn)[0].setAttribute("disabled", "disabled");
var selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
if (selRowIndx !== "") {
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
vm[selRowIndx].removeAttribute("class", "selectedRow");
}
var uplinkVal = document.getElementById("uplinkVal").value;
var uplinkType = document.getElementById("uplinkType").value;
if (uplinkType == "") {
document.getElementById("appCarRow").style.display = 'none';
document.getElementById("appRow").style.display = 'none';
document.getElementById("derectionRow").style.display = '';
}
selectRowSts = false;
this.clearWanAddTable();
}
this.getApplicationOpt = function (id) {
if (id.value.trim() == 'application') {
document.getElementById('appRow').style.display = "";
document.getElementById('appCarRow').style.display = "none";
document.getElementById('derectionRow').style.display = "";
document.getElementById('bwDerection').value = "";
} else if (id.value.trim() == 'category') {
document.getElementById('appCarRow').style.display = "";
document.getElementById('appRow').style.display = "none";
document.getElementById('derectionRow').style.display = "";
document.getElementById('bwDerection').value = "";
} else if (id.value.trim() == 'exclude') {
document.getElementById('appCarRow').style.display = "";
document.getElementById('appRow').style.display = "";
document.getElementById('appCat').value = "";
document.getElementById('application').value = "";
document.getElementById('derectionRow').style.display = "none";
document.getElementById('bwDerection').value = "";
document.getElementById("bwNameRow").style.display = 'none';
} else {
document.getElementById('bwNameRow').style.display = "";
document.getElementById('derectionRow').value = "";
document.getElementById('appCarRow').style.display = "none";
document.getElementById('appRow').style.display = "none";
}
}
this.getApplicationCatShow = function (id) {
if (document.getElementById('uplinkType').value.trim() == 'exclude' && id.value.trim() != "") {
document.getElementById('appRow').style.display = "none";
document.getElementById('application').value = "";
}
}
this.getApplicationShow = function (id) {
if (document.getElementById('uplinkType').value.trim() == 'exclude' && id.value.trim() != "") {
document.getElementById('appCarRow').style.display = "none";
document.getElementById('appCat').value = "";
}
}
this.getNewTableValueForWan = function (parentTable, btnLastName, action) {
var errorErrorMsg = RemoteNodeValidation.wlanValidation();
if (errorErrorMsg.length > 0) {
alert(errorErrorMsg);
} else {
newDataArr = [];
var ulinkColumn = document.getElementById('uplinkVal').value.trim();
var applicationColumn = "";
var categoryColumn = "";
var excludeColumn = "";
var uploadColumn = "";
var downloadColumn = "";
if (document.getElementById('uplinkType')) {
var serviceType = document.getElementById('uplinkType').value.trim();
if (serviceType == 'application') {
applicationColumn = document.getElementById('application').value.trim();
}
if (serviceType == 'category') {
categoryColumn = document.getElementById('appCat').value.trim();
}
if (serviceType == 'exclude' && document.getElementById('appRow') && document.getElementById('application').value.trim() != "") {
excludeColumn = "app-" + document.getElementById('application').value.trim();
}
if (serviceType == 'exclude' && document.getElementById('appCarRow') && document.getElementById('appCat').value.trim() != "") {
excludeColumn = "appcategory-" + document.getElementById('appCat').value.trim();
}
if (document.getElementById('bwDerection') && document.getElementById('bwDerection').value.trim() != "" && document.getElementById('bwDerection').value.trim() == "upstream") {
uploadColumn = document.getElementById('bwContractr').value.trim();
}
if (document.getElementById('bwDerection') && document.getElementById('bwDerection').value.trim() != "" && document.getElementById('bwDerection').value.trim() == "downstream") {
downloadColumn = document.getElementById('bwContractr').value.trim();
}
}
newDataArr = [ulinkColumn, applicationColumn, categoryColumn, excludeColumn, uploadColumn, downloadColumn];
var wanDataArr = new Array();
if (ulinkColumn != "" && applicationColumn != "" && uploadColumn != "") {
var bwName = uploadColumn.split("(")[0].trim();
wanDataArr['uplinkVal'] = ulinkColumn;
wanDataArr['bwName'] = bwName;
wanDataArr['app'] = 'app';
wanDataArr['cat'] = '';
wanDataArr['appName'] = applicationColumn;
wanDataArr['catName'] = '';
wanDataArr['exclude'] = '';
wanDataArr['upstream'] = 'upstream';
wanDataArr['downstream'] = '';
}
if (ulinkColumn != "" && applicationColumn != "" && downloadColumn != "") {
var bwName = downloadColumn.split("(")[0].trim();
wanDataArr['uplinkVal'] = ulinkColumn;
wanDataArr['bwName'] = bwName;
wanDataArr['app'] = 'app';
wanDataArr['cat'] = '';
wanDataArr['appName'] = applicationColumn;
wanDataArr['catName'] = '';
wanDataArr['exclude'] = '';
wanDataArr['upstream'] = '';
wanDataArr['downstream'] = 'downstream';
}
if (ulinkColumn != "" && categoryColumn != "" && uploadColumn != "") {
var bwName = uploadColumn.split("(")[0].trim();
wanDataArr['uplinkVal'] = ulinkColumn;
wanDataArr['bwName'] = bwName;
wanDataArr['app'] = '';
wanDataArr['cat'] = 'appcategory';
wanDataArr['appName'] = '';
wanDataArr['catName'] = categoryColumn;
wanDataArr['exclude'] = '';
wanDataArr['upstream'] = 'upstream';
wanDataArr['downstream'] = '';
}
if (ulinkColumn != "" && categoryColumn != "" && downloadColumn != "") {
var bwName = downloadColumn.split("(")[0].trim();
wanDataArr['uplinkVal'] = ulinkColumn;
wanDataArr['bwName'] = bwName;
wanDataArr['app'] = '';
wanDataArr['cat'] = 'appcategory';
wanDataArr['appName'] = '';
wanDataArr['catName'] = categoryColumn;
wanDataArr['exclude'] = '';
wanDataArr['upstream'] = '';
wanDataArr['downstream'] = 'downstream';
}
if (ulinkColumn != "" && excludeColumn != "" && !excludeColumn.match('appcategory-')) {
wanDataArr['uplinkVal'] = ulinkColumn;
wanDataArr['bwName'] = '';
wanDataArr['app'] = '';
wanDataArr['cat'] = '';
wanDataArr['appName'] = excludeColumn.split('app-')[1];
wanDataArr['catName'] = '';
wanDataArr['exclude'] = 'exclude app';
wanDataArr['upstream'] = '';
wanDataArr['downstream'] = '';
}
if (ulinkColumn != "" && excludeColumn != "" && excludeColumn.match('appcategory-')) {
wanDataArr['uplinkVal'] = ulinkColumn;
wanDataArr['bwName'] = '';
wanDataArr['app'] = '';
wanDataArr['cat'] = '';
wanDataArr['appName'] = '';
wanDataArr['catName'] = excludeColumn.split('appcategory-')[1];
wanDataArr['exclude'] = 'exclude appcategory';
wanDataArr['upstream'] = '';
wanDataArr['downstream'] = '';
}
if (ulinkColumn != "" && categoryColumn == "" && applicationColumn == "" && excludeColumn == "" && downloadColumn != "") {
var bwName = downloadColumn.split("(")[0].trim();
wanDataArr['uplinkVal'] = ulinkColumn;
wanDataArr['bwName'] = bwName;
wanDataArr['app'] = '';
wanDataArr['cat'] = '';
wanDataArr['appName'] = '';
wanDataArr['catName'] = '';
wanDataArr['exclude'] = '';
wanDataArr['upstream'] = '';
wanDataArr['downstream'] = 'downstream';
}
if (ulinkColumn != "" && categoryColumn == "" && applicationColumn == "" && excludeColumn == "" && uploadColumn != "") {
var bwName = uploadColumn.split("(")[0].trim();
wanDataArr['uplinkVal'] = ulinkColumn;
wanDataArr['bwName'] = bwName;
wanDataArr['app'] = '';
wanDataArr['cat'] = '';
wanDataArr['appName'] = '';
wanDataArr['catName'] = '';
wanDataArr['exclude'] = '';
wanDataArr['upstream'] = 'upstream';
wanDataArr['downstream'] = '';
}
var vm = document.getElementById(parentTable).getElementsByTagName("tr");
selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
for (var d = 1; d < vm.length; d++) {
var column = vm[d].getElementsByTagName("td");
var ulinkColumn = column[0].hasChildNodes() ? column[0].childNodes[0].nodeValue : "";
var applicationColumn = column[1].hasChildNodes() ? column[1].childNodes[0].nodeValue : "";
var categoryColumn = column[2].hasChildNodes() ? column[2].childNodes[0].nodeValue : "";
var excludeColumn = column[3].hasChildNodes() ? column[3].childNodes[0].nodeValue : "";
var uploadColumn = column[4].hasChildNodes() ? column[4].childNodes[0].nodeValue.split("(")[0] : "";
var downloadColumn = column[5].hasChildNodes() ? column[5].childNodes[0].nodeValue.split("(")[0] : "";
var wanDataArrExist = new Array();
if (ulinkColumn != "" && applicationColumn != "" && uploadColumn != "") {
var bwName = uploadColumn.split("(")[0].trim();
wanDataArrExist['uplinkVal'] = ulinkColumn;
wanDataArrExist['bwName'] = bwName;
wanDataArrExist['app'] = 'app';
wanDataArrExist['cat'] = '';
wanDataArrExist['appName'] = applicationColumn;
wanDataArrExist['catName'] = '';
wanDataArrExist['exclude'] = '';
wanDataArrExist['upstream'] = 'upstream';
wanDataArrExist['downstream'] = '';
}
if (ulinkColumn != "" && applicationColumn != "" && downloadColumn != "") {
var bwName = downloadColumn.split("(")[0].trim();
wanDataArrExist['uplinkVal'] = ulinkColumn;
wanDataArrExist['bwName'] = bwName;
wanDataArrExist['app'] = 'app';
wanDataArrExist['cat'] = '';
wanDataArrExist['appName'] = applicationColumn;
wanDataArrExist['catName'] = '';
wanDataArrExist['exclude'] = '';
wanDataArrExist['upstream'] = '';
wanDataArrExist['downstream'] = 'downstream';
}
if (ulinkColumn != "" && categoryColumn != "" && uploadColumn != "") {
var bwName = uploadColumn.split("(")[0].trim();
wanDataArrExist['uplinkVal'] = ulinkColumn;
wanDataArrExist['bwName'] = bwName;
wanDataArrExist['app'] = '';
wanDataArrExist['cat'] = 'appcategory';
wanDataArrExist['appName'] = '';
wanDataArrExist['catName'] = categoryColumn;
wanDataArrExist['exclude'] = '';
wanDataArrExist['upstream'] = 'upstream';
wanDataArrExist['downstream'] = '';
}
if (ulinkColumn != "" && categoryColumn != "" && downloadColumn != "") {
var bwName = downloadColumn.split("(")[0].trim();
wanDataArrExist['uplinkVal'] = ulinkColumn;
wanDataArrExist['bwName'] = bwName;
wanDataArrExist['app'] = '';
wanDataArrExist['cat'] = 'appcategory';
wanDataArrExist['appName'] = '';
wanDataArrExist['catName'] = categoryColumn;
wanDataArrExist['exclude'] = '';
wanDataArrExist['upstream'] = '';
wanDataArrExist['downstream'] = 'downstream';
}
if (ulinkColumn != "" && excludeColumn != "" && !excludeColumn.match('appcategory-')) {
wanDataArrExist['uplinkVal'] = ulinkColumn;
wanDataArrExist['bwName'] = '';
wanDataArrExist['app'] = '';
wanDataArrExist['cat'] = '';
wanDataArrExist['appName'] = excludeColumn.split('app-')[1];
wanDataArrExist['catName'] = '';
wanDataArrExist['exclude'] = 'exclude app';
wanDataArrExist['upstream'] = '';
wanDataArrExist['downstream'] = '';
}
if (ulinkColumn != "" && excludeColumn != "" && excludeColumn.match('appcategory-')) {
wanDataArrExist['uplinkVal'] = ulinkColumn;
wanDataArrExist['bwName'] = '';
wanDataArrExist['app'] = '';
wanDataArrExist['cat'] = '';
wanDataArrExist['appName'] = '';
wanDataArrExist['catName'] = excludeColumn.split('appcategory-')[1];
wanDataArrExist['exclude'] = 'exclude appcategory';
wanDataArrExist['upstream'] = '';
wanDataArrExist['downstream'] = '';
}
if (ulinkColumn != "" && categoryColumn == "" && applicationColumn == "" && excludeColumn == "" && downloadColumn != "") {
var bwName = downloadColumn.split("(")[0].trim();
wanDataArrExist['uplinkVal'] = ulinkColumn;
wanDataArrExist['bwName'] = bwName;
wanDataArrExist['app'] = '';
wanDataArrExist['cat'] = '';
wanDataArrExist['appName'] = '';
wanDataArrExist['catName'] = '';
wanDataArrExist['exclude'] = '';
wanDataArrExist['upstream'] = '';
wanDataArrExist['downstream'] = 'downstream';
}
if (ulinkColumn != "" && categoryColumn == "" && applicationColumn == "" && excludeColumn == "" && uploadColumn != "") {
var bwName = uploadColumn.split("(")[0].trim();
wanDataArrExist['uplinkVal'] = ulinkColumn;
wanDataArrExist['bwName'] = bwName;
wanDataArrExist['app'] = '';
wanDataArrExist['cat'] = '';
wanDataArrExist['appName'] = '';
wanDataArrExist['catName'] = '';
wanDataArrExist['exclude'] = '';
wanDataArrExist['upstream'] = 'upstream';
wanDataArrExist['downstream'] = '';
}
var compSts = false;
var selectedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
for (var key in wanDataArr) {
if (wanDataArr[key] != wanDataArrExist[key]) {
compSts = false;
break;
}
compSts = true;
}
if (compSts) {
alert("Data already exist.");
break;
}
}
if (action == 'add' && !compSts) {
var rowLen = document.getElementById(parentTable).getElementsByTagName("tr").length;
var tableRef = document.getElementById(parentTable);
var newRow = tableRef.insertRow(rowLen);
for (var tb = 0; tb < newDataArr.length; tb++) {
var newCell = newRow.insertCell(tb);
var newText = document.createTextNode(newDataArr[tb]);
newCell.appendChild(newText)
}
newRow.setAttribute("id", rowLen)
newRow.setAttribute("class", 'pointRow')
newRow.setAttribute("onClick", "RemoteNodeCommonFunc.SelectRow(this, \"#fe0000\", '" + parentTable + "', event, '" + btnLastName + "')");
document.getElementById("selectedRowIndx" + btnLastName).value = rowLen;
wanDataArr.unshift(parentTable);
RemoteNodeCommonFunc.addList.push(wanDataArr);
document.getElementById('wanAddRow').style.display = "none";
document.getElementsByName("addBtn" + btnLastName)[0].removeAttribute("disabled");
this.clearWanAddTable();
selectRowSts = true;
} else if (action == 'edit') {
var editedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(parentTable).getElementsByTagName("tr");
var column = vm[editedRowIndx].getElementsByTagName("td");
for (var ptb = 0; ptb < newDataArr.length; ptb++) {
column[ptb].innerHTML = newDataArr[ptb];
}
vm[editedRowIndx].removeAttribute("class", "selectedRow");
wanDataArr.unshift(parentTable);
var arrayInsertedWan = false;
var arrayInWanAddList = false;
for (var s = 0; s < RemoteNodeCommonFunc.addList.length; s++) {
if ((RemoteNodeCommonFunc.addList[s][0] == "wanTable") && (RemoteNodeCommonFunc.addList[s].uplinkVal == wanDataArr.uplinkVal)) {
RemoteNodeCommonFunc.addList.splice(s, 1, wanDataArr);
var arrayInWanAddList = true;
break;
}
}
if (!arrayInWanAddList) {
if (RemoteNodeCommonFunc.editList.length > 0) {
for (var s = 0; s < RemoteNodeCommonFunc.editList.length; s++) {
if ((RemoteNodeCommonFunc.editList[s][0] == "wanTable") && (RemoteNodeCommonFunc.editList[s].uplinkVal == wanDataArr.uplinkVal)) {
RemoteNodeCommonFunc.editList.splice(s, 1, wanDataArr);
var arrayInsertedWan = true;
break;
}
}
if (!arrayInsertedWan)
RemoteNodeCommonFunc.editList.push(wanDataArr);
} else
RemoteNodeCommonFunc.editList.push(wanDataArr);
}
}
}
}
this.cancelWanPopTable = function (mainTable, newTab, btnLastName) {
this.clearWanAddTable();
document.getElementById(newTab).style.display = "none";
document.getElementById('horizontalLine10').style.display = "none";
document.getElementsByName("addBtn" + btnLastName)[0].removeAttribute("disabled");
if (document.getElementById("selectedRowIndx" + btnLastName).value != "") {
var selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
vm[selRowIndx].removeAttribute("class", "selectedRow");
}
selectRowSts = true;
}
this.changeSummaryState = function (element) {
if (element.id === "profSummary") {
document.getElementById('profSummary').setAttribute('class', 'routeSpanClick');
document.getElementById('bocSummary').setAttribute('class', 'routeSpan');
document.getElementById('ps').style.display = "";
document.getElementById('bocs').style.display = "none";
document.getElementById('bocdropdown').style.display = "none";
}
if (element.id === "bocSummary") {
document.getElementById('bocs').style.display = "";
document.getElementById('ps').style.display = "none";
document.getElementById('bocSummary').setAttribute('class', 'routeSpanClick');
document.getElementById('profSummary').setAttribute('class', 'routeSpan');
document.getElementById('bocdropdown').style.display = "";
}
}
this.changeState = function (element) {
if (element.id === "routeTab") {
document.getElementById('routeTab').setAttribute('class', 'routeSpanClick');
document.getElementById('pbrTab').setAttribute('class', 'routeSpan');
document.getElementById('routingContent').style.display = "";
document.getElementById('pbrContent').style.display = "none";
}
if (element.id === "pbrTab") {
document.getElementById('pbrContent').style.display = "";
document.getElementById('routingContent').style.display = "none";
document.getElementById('pbrTab').setAttribute('class', 'routeSpanClick');
document.getElementById('routeTab').setAttribute('class', 'routeSpan');
}
}
this.wanChangeState = function (element) {
if (element.id === "wanTab") {
document.getElementById('wanTab').setAttribute('class', 'routeSpanClick');
document.getElementById('pbrTab').setAttribute('class', 'routeSpan');
document.getElementById('wanContent').style.display = "";
document.getElementById('pbrContent').style.display = "none";
}
if (element.id === "pbrTab") {
document.getElementById('pbrContent').style.display = "";
document.getElementById('wanContent').style.display = "none";
document.getElementById('pbrTab').setAttribute('class', 'routeSpanClick');
document.getElementById('wanTab').setAttribute('class', 'routeSpan');
}
}
this.clearDhcpPoolTable = function () {
document.getElementById("poolvlanid").value = "";
document.getElementById("poolvlanid").focus();
document.getElementById("poolname").value = "";
document.getElementById("domainname").value = "";
document.getElementById("poolStartIp").value = "";
document.getElementById("poolEndIp").value = "";
document.getElementById("poolRange").value = "";
document.getElementById("poolHelperIP").value = "";
document.getElementById("poolLeaseDays").value = "";
document.getElementById("poolLeaseHours").value = "";
document.getElementById("poolLeaseMins").value = "";
document.getElementById("poolLeaseSeconds").value = "";
document.getElementById("poolOptionId").value = "";
document.getElementsByName("poolOptionType")[0].value = "";
document.getElementById("poolOptionValue").value = "";
document.getElementById("poolOptionSelect").options.length = 0;
document.getElementById("dns").value = "";
}
this.onAddNewRowDhcpPool = function (addTableName, mainTable, btnLastName) {
this.clearDhcpPoolTable();
this.closeOpenPopUpInPage('dhcpPoolAddRow');
var btn = btnLastName;
document.getElementById("poolname").removeAttribute("disabled");
document.getElementById(addTableName).style.display = "";
document.getElementById('horizontalLine4').style.display = "";
document.getElementById('addNewForDhcpPool').style.display = "";
document.getElementById('editForDhcpPool').style.display = "none";
document.getElementsByName("editBtn" + btn)[0].setAttribute("disabled", "disabled");
document.getElementsByName("deleteBtn" + btn)[0].setAttribute("disabled", "disabled");
var selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
if (selRowIndx !== "") {
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
vm[selRowIndx].removeAttribute("class", "selectedRow");
}
selectRowSts = false;
}
this.clearStaticRoutePoolTable = function () {
document.getElementById("dIp").value = "";
document.getElementById("dMask").value = "";
document.getElementById("nxtHop").value = "";
document.getElementById("nxtHopCost").value = "";
document.getElementById("ipsec").value = "";
}
this.onAddNewRowStaticRoute = function (addTableName, mainTable, btnLastName) {
this.clearStaticRoutePoolTable();
this.closeOpenPopUpInPage('RoutingAddRow');
var btn = btnLastName;
document.getElementById("dIp").removeAttribute("disabled");
document.getElementById("dMask").removeAttribute("disabled");
document.getElementById(addTableName).style.display = "";
document.getElementById('horizontalLine14').style.display = "";
document.getElementById('addNewForRouting').style.display = "";
document.getElementById('editForRouting').style.display = "none";
document.getElementsByName("editBtn" + btn)[0].setAttribute("disabled", "disabled");
document.getElementsByName("deleteBtn" + btn)[0].setAttribute("disabled", "disabled");
var ipSecOpt = this.getIpSecMapName();
document.getElementById("ipsec").innerHTML = ipSecOpt;
var selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
if (selRowIndx !== "") {
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
vm[selRowIndx].removeAttribute("class", "selectedRow");
}
selectRowSts = false;
}
this.getNewTableValueForStaticRoute = function (parentTable, btnLastName, action) {
var errorErrorMsg = RemoteNodeValidation.staticRouteValidation();
if (errorErrorMsg.length > 0) {
alert(errorErrorMsg);
} else {
newDataArr = [];
var dIp = document.getElementById('dIp').value.trim();
var dMask = document.getElementById('dMask').value.trim();
var nxtHop = document.getElementById('nxtHop').value.trim();
var nxtHopCost = document.getElementById('nxtHopCost').value.trim();
if ((nxtHop != "") && (nxtHopCost != "")) {
nxtHop = nxtHop + " Cost " + nxtHopCost;
}
var ipsec = document.getElementById('ipsec').value.trim();
newDataArr = [dIp, dMask, nxtHop, ipsec];
if (action == 'add') {
var rowLen = document.getElementById(parentTable).getElementsByTagName("tr").length;
var tableRef = document.getElementById(parentTable);
var newRow = tableRef.insertRow(rowLen);
for (var tb = 0; tb < newDataArr.length; tb++) {
var newCell = newRow.insertCell(tb);
var newText = document.createTextNode(newDataArr[tb]);
newCell.appendChild(newText)
}
newRow.setAttribute("id", rowLen)
newRow.setAttribute("class", 'pointRow')
newRow.setAttribute("onClick", "RemoteNodeCommonFunc.SelectRow(this, \"#fe0000\", '" + parentTable + "', event, '" + btnLastName + "')");
document.getElementById("selectedRowIndx" + btnLastName).value = rowLen;
newDataArr.unshift(parentTable);
RemoteNodeCommonFunc.addList.push(newDataArr);
} else if (action == 'edit') {
var editedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(parentTable).getElementsByTagName("tr");
var column = vm[editedRowIndx].getElementsByTagName("td");
for (var ptb = 0; ptb < newDataArr.length; ptb++) {
column[ptb].innerHTML = newDataArr[ptb];
}
vm[editedRowIndx].removeAttribute("class", "selectedRow");
newDataArr.unshift(parentTable);
var arrayInsertedStaticRoute = false;
var arrayInStaticRouteAddList = false;
for (var s = 0; s < RemoteNodeCommonFunc.addList.length; s++) {
if ((RemoteNodeCommonFunc.addList[s][0] == "startingRouteTable") && (RemoteNodeCommonFunc.addList[s][1] == newDataArr[1])) {
RemoteNodeCommonFunc.addList.splice(s, 1, newDataArr);
var arrayInStaticRouteAddList = true;
break;
}
}
if (!arrayInStaticRouteAddList) {
if (RemoteNodeCommonFunc.editList.length > 0) {
for (var s = 0; s < RemoteNodeCommonFunc.editList.length; s++) {
if ((RemoteNodeCommonFunc.editList[s][0] == "startingRouteTable") && (RemoteNodeCommonFunc.editList[s][0] == newDataArr[0] && RemoteNodeCommonFunc.editList[s][1] == newDataArr[1] && RemoteNodeCommonFunc.editList[s][2] == newDataArr[3])) {
RemoteNodeCommonFunc.editList.splice(s, 1, newDataArr);
var arrayInsertedStaticRoute = true;
break;
}
}
if (!arrayInsertedStaticRoute)
RemoteNodeCommonFunc.editList.push(newDataArr);
} else
RemoteNodeCommonFunc.editList.push(newDataArr);
}
}
document.getElementById('RoutingAddRow').style.display = "none";
selectRowSts = true;
}
}
this.editRowValueStaticRoute = function (mainTable, btnLastName) {
this.clearStaticRoutePoolTable();
this.closeOpenPopUpInPage('RoutingAddRow');
document.getElementsByName("editBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
document.getElementsByName("deleteBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
var selectedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
var column = vm[selectedRowIndx].getElementsByTagName("td");
document.getElementById('RoutingAddRow').style.display = "";
document.getElementById('horizontalLine14').style.display = "";
document.getElementById('editForRouting').style.display = "";
document.getElementById('addNewForRouting').style.display = "none";
var ipSecOpt = this.getIpSecMapName();
document.getElementById("ipsec").innerHTML = ipSecOpt;
if (column[0].innerHTML !== "") {
document.getElementById("dIp").value = column[0].innerHTML;
document.getElementById("dIp").setAttribute("disabled", "disabled");
} else {
document.getElementById('dIp').value = "";
}
if (column[1].innerHTML !== "") {
document.getElementById("dMask").value = column[1].innerHTML;
document.getElementById("dMask").setAttribute("disabled", "disabled");
} else {
document.getElementById('dMask').value = "";
}
if (column[2].innerHTML !== "") {
var nxtHopTxt = column[2].innerHTML;
var nxtHopArr = nxtHopTxt.split("Cost");
if (nxtHopArr && nxtHopArr[1]) {
document.getElementById("nxtHop").value = nxtHopArr[0].trim();
document.getElementById("nxtHopCost").value = nxtHopArr[1].trim();
} else {
document.getElementById("nxtHop").value = column[2].innerHTML;
}
} else {
document.getElementById('nxtHop').value = "";
}
if (column[3].innerHTML !== "") {
document.getElementById("ipsec").value = column[3].innerHTML;
} else {
document.getElementById('ipsec').value = "";
}
selectRowSts = true;
}
this.getNewTableValueForDhcpPool = function (parentTable, btnLastName, action) {
var errorErrorMsg = RemoteNodeValidation.dhcpPoolValidation();
if (errorErrorMsg.length > 0) {
alert(errorErrorMsg);
} else {
newDataArr = [];
var range = "";
var poolvlanid = document.getElementById("poolvlanid").value;
var poolname = document.getElementById("poolname").value;
var domainname = document.getElementById("domainname").value;
var dnsserver = document.getElementById("dns").value;
var poolStartIp = document.getElementById("poolStartIp").value;
var poolEndIp = document.getElementById("poolEndIp").value;
var leaseDays = document.getElementById("poolLeaseDays").value;
var leaseHours = document.getElementById("poolLeaseHours").value;
var leaseMins = document.getElementById("poolLeaseMins").value;
var leaseSecs = document.getElementById("poolLeaseSeconds").value;
var optionId = document.getElementById("poolOptionId").value.trim();
var optionType = document.getElementsByName("poolOptionType")[0].value;
var optionValue = document.getElementById("poolOptionValue").value.trim();
var multipleOption = document.getElementById('poolOptionSelect');
var netmaskVal = document.getElementById("poolRange").value;
var helperIp = document.getElementById("poolHelperIP").value;
var poolRange = hostPart;
if (netmaskVal == "255.255.255.255") {
alert("'255.255.255.255' not allowed.");
return false;
} else if (!this.validateClassA(netmaskVal)) {
alert("Only B class and smaller networks supported");
return false;
} else {
if (confPoolToNetmask != netmaskVal) {
var poolRange = this.calcIpInvert(netmaskVal);
}
}
if (poolStartIp != "" && poolStartIp != "0.0.0.0" && poolEndIp != "" && poolEndIp != "0.0.0.0" && poolRange != "" && poolRange != "0") {
if (poolRange != "") {
range = poolStartIp + "-" + poolEndIp + "/" + poolRange;
} else {
alert("Please provide a valid netmask.");
return false;
}
}
if ((leaseDays === leaseHours === leaseMins === leaseSecs) && (leaseDays === "")) {
var lease = "";
} else {
leaseDays = (leaseDays != "") ? leaseDays : 0;
leaseHours = (leaseHours != "") ? leaseHours : 0;
leaseMins = (leaseMins != "") ? leaseMins : 0;
leaseSecs = (leaseSecs != "") ? leaseSecs : 0;
var lease = leaseDays + " Days " + leaseHours + " Hours " + leaseMins + " Minutes " + leaseSecs + " Seconds";
lease = (lease == "0 Days 0 Hours 0 Minutes 0 Seconds") ? "" : lease;
}
var option = optionId + " " + optionType + " " + "\"" + optionValue + "\"";
multiOptionLength = multipleOption.options.length,
vals = [];
for (var i = 0; i < multiOptionLength; i++) {
vals.push(multipleOption.options[i].value);
}
if (option.trim() !== "" && optionType !== "") {
vals.push(option);
}
optionVal = vals;
newDataArr = [poolvlanid, poolname, domainname, dnsserver, range, helperIp, lease, optionVal.toString(), optionVal.join("|")];
if (action == 'add') {
var rowLen = document.getElementById(parentTable).getElementsByTagName("tr").length;
var tabDataDhcp = this.getRemoteNodeTableData(parentTable, rowLen, 'add');
var addValidation = true;
for (var dhcpkey in tabDataDhcp) {
if (tabDataDhcp[dhcpkey]['VLAN'] == newDataArr[0] || tabDataDhcp[dhcpkey]['Pool Name'] == newDataArr[1]) {
addValidation = false;
break;
}
}
if (addValidation) {
var tableRef = document.getElementById(parentTable);
var newRow = tableRef.insertRow(rowLen);
for (var tb = 0; tb < newDataArr.length; tb++) {
var newCell = newRow.insertCell(tb);
var newText = document.createTextNode(newDataArr[tb]);
newCell.appendChild(newText)
if (tb == 8) {
newCell.style.display = "none";
}
}
newRow.setAttribute("id", rowLen)
newRow.setAttribute("class", 'pointRow')
newRow.setAttribute("onClick", "RemoteNodeCommonFunc.SelectRow(this, \"#fe0000\", '" + parentTable + "', event, '" + btnLastName + "')");
document.getElementById("selectedRowIndx" + btnLastName).value = rowLen;
newDataArr.unshift(parentTable);
RemoteNodeCommonFunc.addList.push(newDataArr);
document.getElementById('dhcpPoolAddRow').style.display = "none";
selectRowSts = true;
} else {
alert("VLAN or PoolName already exist.");
}
} else if (action == 'edit') {
var editedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var dhcpDataObj = this.getRemoteNodeTableData(parentTable, editedRowIndx, 'edit');
var isEditable = true;
for (var dhcpkey in dhcpDataObj) {
if (dhcpDataObj[dhcpkey]['VLAN'] == newDataArr[0] || dhcpDataObj[dhcpkey]['Pool Name'] == newDataArr[1]) {
isEditable = false;
break;
}
}
if (isEditable) {
var vm = document.getElementById(parentTable).getElementsByTagName("tr");
var column = vm[editedRowIndx].getElementsByTagName("td");
for (var ptb = 0; ptb < newDataArr.length; ptb++) {
column[ptb].innerHTML = newDataArr[ptb];
}
vm[editedRowIndx].removeAttribute("class", "selectedRow");
newDataArr.unshift(parentTable);
var arrayInserted = false;
var arrayInDhcpAddList = false;
for (var s = 0; s < RemoteNodeCommonFunc.addList.length; s++) {
if ((RemoteNodeCommonFunc.addList[s][0] == "dhcpTable") && (RemoteNodeCommonFunc.addList[s][1] == newDataArr[1])) {
RemoteNodeCommonFunc.addList.splice(s, 1, newDataArr);
var arrayInDhcpAddList = true;
break;
}
}
if (!arrayInDhcpAddList) {
if (RemoteNodeCommonFunc.editList.length > 0) {
for (var s = 0; s < RemoteNodeCommonFunc.editList.length; s++) {
if ((RemoteNodeCommonFunc.editList[s][0] == "dhcpTable") && (RemoteNodeCommonFunc.editList[s][2] == newDataArr[2])) {
RemoteNodeCommonFunc.editList.splice(s, 1, newDataArr);
var arrayInserted = true;
break;
}
}
if (!arrayInserted)
RemoteNodeCommonFunc.editList.push(newDataArr);
} else
RemoteNodeCommonFunc.editList.push(newDataArr);
}
document.getElementById('dhcpPoolAddRow').style.display = "none";
selectRowSts = true;
} else {
alert("VLAN or PoolName already exist.");
}
}
}
}
this.editRowValueDhcpPool = function (mainTable, btnLastName) {
this.clearDhcpPoolTable();
this.closeOpenPopUpInPage('dhcpPoolAddRow');
document.getElementsByName("editBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
document.getElementsByName("deleteBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
var selectedRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
var column = vm[selectedRowIndx].getElementsByTagName("td");
document.getElementById('dhcpPoolAddRow').style.display = "";
document.getElementById('horizontalLine4').style.display = "";
document.getElementById('editForDhcpPool').style.display = "";
document.getElementById('addNewForDhcpPool').style.display = "none";
if (column[0].innerHTML !== "") {
document.getElementById("poolvlanid").value = column[0].innerHTML;
} else {
document.getElementById('poolvlanid').value = "";
}
if (column[1].innerHTML !== "") {
document.getElementById("poolname").value = column[1].innerHTML;
document.getElementById("poolname").setAttribute("disabled", "disabled");
} else {
document.getElementById('poolname').value = "";
}
if (column[2].innerHTML !== "") {
document.getElementById("domainname").value = column[2].innerHTML;
} else {
document.getElementById('domainname').value = "";
}
if (column[3].innerHTML !== "") {
document.getElementById("dns").value = column[3].innerHTML;
} else {
document.getElementById('dns').value = "";
}
if (column[4].innerHTML !== "") {
confPoolToNetmask = "";
hostPart = "";
document.getElementById("poolStartIp").value = column[4].innerHTML.split("-")[0].trim();
document.getElementById("poolEndIp").value = column[4].innerHTML.split("-")[1].trim().split('/')[0].trim();
hostPart = column[4].innerHTML.split("-")[1].trim().split('/')[1].trim();
confPoolToNetmask = remote_node_config.convertHostToNetMask(hostPart);
document.getElementById("poolRange").value = (confPoolToNetmask != "" ? remote_node_config.convertHostToNetMask(hostPart) : confPoolToNetmask);
} else {
document.getElementById("poolStartIp").value = "";
document.getElementById("poolEndIp").value = "";
document.getElementById("poolRange").value = "";
}
if (column[5].innerHTML !== "") {
document.getElementById("poolHelperIP").value = column[5].innerHTML;
} else {
document.getElementById('poolHelperIP').value = "";
}
if ((column[6].innerHTML !== "") && (column[6].innerHTML.match(new RegExp(/(.*) Days (.*) Hours (.*) Minutes (.*) /)))) {
document.getElementById("poolLeaseDays").value = (RegExp.$1) ? (RegExp.$1) : "";
document.getElementById("poolLeaseHours").value = (RegExp.$2) ? (RegExp.$2) : "";
document.getElementById("poolLeaseMins").value = (RegExp.$3) ? (RegExp.$3) : "";
document.getElementById("poolLeaseSeconds").value = (RegExp.$4) ? (RegExp.$4) : "";
} else {
document.getElementById("poolLeaseDays").value = "";
document.getElementById("poolLeaseHours").value = "";
document.getElementById("poolLeaseMins").value = "";
document.getElementById("poolLeaseSeconds").value = "";
}
if (column[7].innerHTML !== "" && column[8].innerHTML !== "") {
var vm = document.getElementById('poolOptionSelect'),
option = column[8].innerHTML.trim().split("|"),
optionLen = option.length,
optVal;
for (var i = 0; i < optionLen; i++) {
vm.options[vm.options.length] = new Option(option[i], option[i]);
}
} else {
document.getElementById("poolOptionId").value = "";
document.getElementsByName("poolOptionType")[0].value = "";
document.getElementById("poolOptionValue").value = "";
}
selectRowSts = true;
}
this.cancelDhcpPoolPopTable = function (mainTable, newTab, btnLastName) {
this.clearDhcpPoolTable();
document.getElementById(newTab).style.display = "none";
document.getElementById('horizontalLine4').style.display = "none";
if (document.getElementById("selectedRowIndx" + btnLastName).value != "") {
var selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
vm[selRowIndx].removeAttribute("class", "selectedRow");
}
selectRowSts = true;
}
this.showspm = function () {
if (document.getElementById("enablespantree").checked == false) {
document.getElementById("spm").style.display = "none";
} else {
document.getElementById("spm").style.display = "block";
}
}
this.snmpAdminChange = function () {
document.getElementById("adminPassword").value = "";
}
this.snmpMgmtPasswordChange = function () {
mgmtPasswordModified = (document.getElementById("adminPassword").value !== "") ? true : false;
}
this.wanPangpHostChange = function () {
document.getElementById("panPortalPassword").value = "";
}
this.setField = function (element, tableName) {
var vm = document.getElementById(tableName).getElementsByTagName("tr");
var column = vm[1].getElementsByTagName("td");
if (element.value == 'SNMPv1') {
column[3].innerHTML = "<input type='text' disabled='disabled'>";
column[5].innerHTML = "<input type='text' disabled='disabled'>";
column[6].innerHTML = "<input type='text' disabled='disabled'>";
column[7].innerHTML = "<input type='text' disabled='disabled'>";
column[5].innerHTML = '<select disabled="disabled"><option value="" selected="selected"></option><option value="inform">inform</option></select>';
} else if (element.value == 'SNMPv2c') {
column[3].innerHTML = "<input type='text' disabled='disabled'>";
column[4].innerHTML = "<input type='text'>";
column[5].innerHTML = '<select onchange=""><option value="" selected="selected"></option><option value="inform">inform</option></select>';
column[6].innerHTML = "<input type='text'>";
column[7].innerHTML = "<input type='text'>";
} else if (element.value == 'SNMPv3') {
column[3].innerHTML = "<input type='text'>";
column[4].innerHTML = "<input type='text'>";
column[5].innerHTML = '<select onchange=""><option value="" selected="selected"></option><option value="inform">inform</option></select>';
column[6].innerHTML = "<input type='text'>";
column[7].innerHTML = "<input type='text'>";
}
}
this.removeDuplicatesInPlace = function (arr) {
var i, j, cur, found;
for (i = arr.length - 1; i >= 0; i--) {
cur = arr[i];
found = false;
for (j = i - 1; !found && j >= 0; j--) {
if (cur === arr[j]) {
if (i !== j) {
arr.splice(i, 1);
}
found = true;
}
}
}
return arr;
}
this.showTrustList = function () {
var cmd = "show crypto-local pki rcp";
var certObj = [];
var str = "";
var subRow = "";
var name = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if (WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var rows = dataNode.getElementsByTagName("r");
for (var i = 0; i < rows.length; i++) {
var certArr = [];
subRow = rows[i].getElementsByTagName("c");
certArr['certName'] = subRow[0].firstChild.nodeValue;
certArr['certOcspUrl'] = "none";
certArr['certOcspResponderCheck'] = "none";
certArr['certOcspResponderMethod'] = "none";
certObj.push(certArr);
}
return certObj;
}
this.getWebServerNode = function () {
var cmd = "show web-server profile";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if (WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
return dataNode;
}
this.getWebServerObj = function () {
var dataNode = this.getWebServerNode();
var oldCaptiveCert = "";
if (dataNode) {
var row = dataNode.getElementsByTagName("r");
for (var i = 0; i < row.length; i++) {
var nodeStr = row[i].childNodes;
var param = nodeStr[0].hasChildNodes() ? WebUtil.decodeUiValue(nodeStr[0].firstChild.nodeValue) : "";
var value = nodeStr[1].hasChildNodes() ? nodeStr[1].firstChild.nodeValue : "";
if (param == "Captive Portal Certificate") oldCaptiveCert = value;
}
}
return oldCaptiveCert;
}
this.airGroupStatusEnable = function (select) {
var mdnsEle = document.getElementById("airGroupMDNS");
var dlnaEle = document.getElementById("airGroupDLNA");
var airplayEle = document.getElementById("airPlay")
var airprintEle = document.getElementById("airPrint");
var itunesEle = document.getElementById("iTunes");
var googlecastEle = document.getElementById("googleCast");
var dialEle = document.getElementById("dial");
var dlnamediaEle = document.getElementById("dlnaMedia");
var dlnaprintEle = document.getElementById("dlnaPrint");
if ((select.value == 'disable') || (select.value == "")) {
mdnsEle.value = select.value;
mdnsEle.disabled = true;
dlnaEle.value = select.value;
dlnaEle.disabled = true;
airplayEle.disabled = true;
airprintEle.disabled = true;
itunesEle.disabled = true;
googlecastEle.disabled = true;
dialEle.disabled = true;
dlnamediaEle.disabled = true;
dlnaprintEle.disabled = true;
disAbleAirgroupParam = "";
} else {
mdnsEle.disabled = false;
mdnsEle.value = select.value;
dlnaEle.disabled = false;
dlnaEle.value = select.value;
airplayEle.disabled = false;
airprintEle.disabled = false;
itunesEle.disabled = false;
googlecastEle.disabled = false;
dialEle.disabled = false;
dlnamediaEle.disabled = false;
dlnaprintEle.disabled = false;
disAbleAirgroupParam = "";
}
}
this.isPresentInUplink = function (userVlanId) {
var uplinkVlanInfo = remoteNodeTablesData.uplinkVlanData;
for (var u = 0; u < uplinkVlanInfo.length; u++) {
if (uplinkVlanInfo[u].uplinkvlan === userVlanId) {
var matchVlan = uplinkVlanInfo[u].uplinkvlan;
break;
}
}
return matchVlan;
}
this.isPresentInUserVlanList = function (vlanId) {
var usrVlanInfo = remoteNodeTablesData.userVlanData;
var vlan = false;
for (var d = 0; d < usrVlanInfo.length; d++) {
if (vlanId == usrVlanInfo[d].vlanid) {
vlan = true;
break;
}
}
return vlan;
}
this.getUserVlanAndUplinkVlan = function () {
var usrVlanInfo = remoteNodeTablesData.userVlanData;
var uplinkVlanInfo = remoteNodeTablesData.uplinkVlanData;
var allVlanArr = usrVlanInfo.concat(uplinkVlanInfo);
var finalVlanIdArr = [];
for (var k = 0; k < allVlanArr.length; k++) {
if (allVlanArr[k].vlanid && allVlanArr[k].vlanid != "") {
finalVlanIdArr.push(allVlanArr[k].vlanid);
}
if (allVlanArr[k].uplinkvlan && allVlanArr[k].uplinkvlan != "") {
finalVlanIdArr.push(allVlanArr[k].uplinkvlan);
}
}
var allVlanDataArr = finalVlanIdArr.concat(remoteNodeTablesData.onlyVlanData).sort(function (a, b) {
return a - b;
});
var finalVlanIdArrRemoveDup = this.removeDuplicatesInPlace(allVlanDataArr);
return finalVlanIdArrRemoveDup;
}
this.duplicateKeyFlagCheck = function (dataArr, tabName, flag) {
var addlist = RemoteNodeCommonFunc.addList;
var editlist = RemoteNodeCommonFunc.editList;
var globalArrEdit = dataArr;
if (addlist.length > 0) {
for (var s = 0; s < addlist.length; s++) {
var equalFlag = false;
if (addlist[s][0] == tabName) {
var r = 1;
switch (tabName) {
case "snmpUserTable":
r = 1;
break;
case "rnpUserVlanTable":
r = 1;
break;
case "rnpVlanTable":
r = 1;
break;
case "rnpUplinkVlanTable":
r = 1;
break;
case "rnpTunnelTable":
r = 1;
break;
case "startingRouteTable":
r = 1;
break;
case "dhcpTable":
r = 1;
break;
case "rnpIpsecTable":
r = 1;
break;
case "wanTable":
r = 1;
break;
}
if ((tabName == "rnpIpsecTable") && ((addlist[s][1]) == globalArrEdit[0]) && ((addlist[s][5]) == globalArrEdit[4])) {
equalFlag = true;
break;
} else if ((addlist[s][r]) == globalArrEdit[r - 1]) {
equalFlag = true;
break;
}
}
}
if (equalFlag) {
globalArrEdit.unshift(tabName);
RemoteNodeCommonFunc.addList.splice(s, 1, globalArrEdit);
flag = false;
return flag;
}
}
if (editlist.length > 0) {
for (var s = 0; s < editlist.length; s++) {
var equalFlag = false;
if (editlist[s][0] == tabName) {
var r = 1;
switch (tabName) {
case "snmpUserTable":
r = 1;
break;
case "rnpUserVlanTable":
r = 1;
break;
case "rnpVlanTable":
r = 1;
break;
case "rnpUplinkVlanTable":
r = 1;
break;
case "rnpTunnelTable":
r = 1;
break;
case "startingRouteTable":
r = 1;
break;
case "dhcpTable":
r = 1;
break;
case "portTable":
r = 1;
break;
case "rnpRevocationCheckTable":
r = 1;
break;
case "rnpIpsecTable":
r = 1;
break;
case "wanTable":
r = 1;
break;
}
if ((tabName == "rnpIpsecTable") && ((editlist[s][1]) == globalArrEdit[0]) && ((editlist[s][5]) == globalArrEdit[4])) {
equalFlag = true;
break;
} else if ((editlist[s][r]) == globalArrEdit[r - 1]) {
equalFlag = true;
break;
}
}
}
if (equalFlag) {
globalArrEdit.unshift(tabName);
RemoteNodeCommonFunc.editList.splice(s, 1, globalArrEdit);
flag = false;
return flag;
}
}
return flag;
}
this.getConsecutiveArrayElement = function (array) {
var result = [],
temp = [],
difference;
for (var i = 0; i < array.length; i += 1) {
if (difference !== (array[i] - i)) {
if (difference !== undefined) {
result.push(temp);
temp = [];
}
difference = array[i] - i;
}
temp.push(array[i]);
}
if (temp.length) {
result.push(temp);
}
return result;
}
this.showdpd = function () {
var enableDpd = document.getElementById("enabledpd");
var style_display = (enableDpd.checked) ? "" : "none";
var vm = document.getElementById('dpd_Tab');
if (vm)
vm.style.display = style_display;
if (enableDpd.checked) {
var dpd = document.getElementsByName("dpd");
if (dpd[0].value == "")
dpd[0].value = 22;
if (dpd[1].value == "")
dpd[1].value = 2;
if (dpd[2].value == "")
dpd[2].value = 3;
}
}
this.getUplinkValue = function () {
var model = this.getModelNo(document.getElementById('profileList_wan').value);
var portArr = [];
var f = 0;
if (model === '3x00') {
var port3x00 = ['1/0', '1/1', '1/2', '1/3'];
for (var px = 0; px < port3x00.length; px++) {
portArr.push(port3x00[px]);
}
}
if (model.indexOf('010') !== -1) {
f = 18;
}
if (model.indexOf('030') !== -1) {
f = 8;
}
if (model.indexOf('005') !== -1) {
f = 4;
}
if (model.indexOf('008') !== -1) {
f = 8;
}
if (model.indexOf('024') !== -1) {
f = 26;
}
for (var p = 0; p < f; p++) {
var port = '0/0/' + p;
portArr.push(port)
}
portArr.push('cellular');
return portArr;
}
this.getBandWidthContrast = function () {
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?show aaa bandwidth-contracts");
var x_obj = RemoteNodeData.parseOutput(rnpResult);
var v_map = {
"Contract": "contract",
"Rate (bits/second)": "rate"
};
for (var i = 0; i < x_obj.rows.length; i++) {
var nvp = new Array();
for (var j = 0; j < x_obj.header.length; j++) {
if (v_map[x_obj.header[j]])
nvp[v_map[x_obj.header[j]]] = WebUtil.trimString(x_obj.rows[i][x_obj.header[j]]);
}
}
var bwCArr = [];
var bwcRows = x_obj.rows;
for (var p = 0; p < bwcRows.length; p++) {
if (x_obj.rows[p]['Contract'] != "") {
bwCArr.push(x_obj.rows[p]['Contract'] + "(" + x_obj.rows[p]['Rate (bits/second)'] + " bits/second)");
}
}
return bwCArr;
}
this.getApplicationCategory = function () {
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?show dpi application category all");
var x_obj = RemoteNodeData.parseOutput(rnpResult);
var v_map = {
"Name": "Name"
};
for (var i = 0; i < x_obj.rows.length; i++) {
var nvp = new Array();
for (var j = 0; j < x_obj.header.length; j++) {
if (v_map[x_obj.header[j]])
nvp[v_map[x_obj.header[j]]] = WebUtil.trimString(x_obj.rows[i][x_obj.header[j]]);
}
}
var appCatArry = [];
var appCatRows = x_obj.rows;
for (var p = 0; p < appCatRows.length; p++) {
if (x_obj.rows[p]['Name'] != "") {
appCatArry.push(x_obj.rows[p]['Name']);
}
}
return appCatArry;
}
this.getApplication = function () {
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?show dpi application all");
var x_obj = RemoteNodeData.parseOutput(rnpResult);
var v_map = {
"Name": "Name"
};
for (var i = 0; i < x_obj.rows.length; i++) {
var nvp = new Array();
for (var j = 0; j < x_obj.header.length; j++) {
if (v_map[x_obj.header[j]])
nvp[v_map[x_obj.header[j]]] = WebUtil.trimString(x_obj.rows[i][x_obj.header[j]]);
}
}
var appArry = [];
var appRows = x_obj.rows;
for (var p = 0; p < appRows.length; p++) {
if (x_obj.rows[p]['Name'] != "") {
appArry.push(x_obj.rows[p]['Name']);
}
}
return appArry;
}
this.changeIpMode = function (id) {
var ipMode = id.options[id.selectedIndex].value;
var fileManagement = document.getElementsByName("fileMgmtDiv");
if (fileManagement) {
if (ipMode == "dynamic") {
document.getElementsByName('importExportAction')[0].style.display = "none";
document.getElementsByName('importExportAction')[0].value = "export";
fileManagement[0].style.display = "none";
fileManagement[1].style.display = "none";
} else {
document.getElementsByName('importExportAction')[0].style.display = "";
fileManagement[0].style.display = "none";
fileManagement[1].style.display = "";
}
}
}
this.changeImpExAction = function (id) {
var optionSelected = id.options[id.selectedIndex].value;
var fileManagement = document.getElementsByName("fileMgmtDiv");
var csvFileName = document.getElementsByName('csvFile')[0];
if (fileManagement) {
if (optionSelected == "export") {
fileManagement[0].style.display = "none";
fileManagement[1].style.display = "";
} else {
fileManagement[1].style.display = "none";
fileManagement[0].style.display = "";
if (csvFileName) {
csvFileName.value = "";
}
}
}
}
this.cleanPassword = function () {
WebUtil.clearPassword("key", "verifykey")
}
this.onChangeAssocType = function (trigggerFromRadio) {
var vm = document.getElementsByName("assocType");
var ike = document.getElementsByName("key")[0];
var cike = document.getElementsByName("verifykey")[0];
var sCert = document.getElementsByName("ike_serverCert")[0];
var caCert = document.getElementsByName("ike_caCert")[0];
var peerCert = document.getElementsByName("peer_cert_dn")[0];
if (vm[0].checked) {
ike.style.backgroundColor = WebUtil.enabledColor;
cike.style.backgroundColor = WebUtil.enabledColor;
sCert.style.backgroundColor = WebUtil.disabledColor;
caCert.style.backgroundColor = WebUtil.disabledColor;
peerCert.style.backgroundColor = WebUtil.disabledColor;
if (trigggerFromRadio) {
peerCert.value = "";
}
sCert.options[0].selected = true;
caCert.options[0].selected = true;
} else if (vm[1].checked) {
WebUtil.clearPassword('key', 'verifykey');
ike.style.backgroundColor = WebUtil.disabledColor;
cike.style.backgroundColor = WebUtil.disabledColor;
sCert.style.backgroundColor = WebUtil.enabledColor;
caCert.style.backgroundColor = WebUtil.enabledColor;
peerCert.style.backgroundColor = WebUtil.enabledColor;
}
ike.disabled = vm[1].checked;
cike.disabled = vm[1].checked;
sCert.disabled = vm[0].checked;
caCert.disabled = vm[0].checked;
peerCert.disabled = vm[0].checked;
}
this.closeOpenPopUpInPage = function (openPopUp) {
var popUpListIdArray = ['portAddRow', 'portChannelAddRow', 'tunnelAddRow', 'RoutingAddRow', 'dhcpPoolAddRow', 'ipsecAddRow', 'wanAddRow'];
for (var p = 0; p < popUpListIdArray.length; p++) {
if (popUpListIdArray[p] != openPopUp) {
if (document.getElementById(popUpListIdArray[p])) {
document.getElementById(popUpListIdArray[p]).style.display = 'none';
}
}
}
}
this.getSelectedProfileValue = function () {
var selRowIndxVal = "";
var tdVal = "";
if (document.getElementById('selectedRowIndxPlm') && document.getElementById('selectedRowIndxPlm').value != "") {
selRowIndxVal = document.getElementById('selectedRowIndxPlm').value;
var rnpUserVlanTableVal = document.getElementById('profListTable').getElementsByTagName("tr");
var rowLen = rnpUserVlanTableVal.length;
var tdVal = rnpUserVlanTableVal[selRowIndxVal].getElementsByTagName("td")[0].innerHTML;
}
return tdVal;
}
this.showValidationErr = function (selProfName) {
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?branch-config-group " + selProfName + " validate");
var dataNode = null;
var validateErr = "";
if (rnpResult != null) {
dataNode = WebUtil.getResult(rnpResult);
}
if (WebUtil.isError(dataNode)) {
var validateErr = WebUtil.isError(dataNode);
} else {
alert("Branch config group " + selProfName + " validated successfully.");
remote_node_config.showRnpSubTab("profilemanagement", "system", "network", "routing", "VPN", "WAN", "summary", "whitelist");
return;
}
if (dataNode && dataNode.hasChildNodes() && dataNode.childNodes[0].tagName == "ERROR" && validateErr != "") {
var height = document.body.clientHeight / 2;
var width = document.body.clientWidth / 2;
document.getElementById("backgroundModal").style.display = "";
document.getElementById("backgroundModal").style.height = document.body.clientHeight + "px";
document.getElementById("backgroundModal").style.width = document.body.clientWidth + "px";
document.getElementById("backgroundModal").style.left = "0px";
document.getElementById("backgroundModal").style.top = "0px";
document.getElementById("validateErrPopup").style.display = "block";
if (document.getElementById('errorMsgValidate')) {
document.getElementById('errorMsgValidate').innerHTML = validateErr;
}
var warnDivHeight = document.getElementById("validateErrPopup").clientHeight;
var warnDivWidth = document.getElementById("validateErrPopup").clientWidth;
document.getElementById("validateErrPopup").style.left = (width - (warnDivWidth / 2)) + "px";
document.getElementById("validateErrPopup").style.top = (height - (warnDivHeight / 2) - 100) + "px";
}
}
this.cancelValidateErrPopUp = function () {
document.getElementById("backgroundModal").style.display = "none";
document.getElementById("validateErrPopup").style.display = "none";
document.getElementById('errorMsgValidate').innerHTML = "";
}
this.clearAclSessionVlan = function () {
var aclSession = document.getElementById('aclSession');
var aclsessionvlan = document.getElementById('aclsessionvlan');
if (aclSession.value == "") {
aclsessionvlan.value = "";
}
}
this.getRemoteNodeTableData = function (tableName, selIndx, action) {
var tdVal = "";
if (selIndx != "") {
var rnpUserVlanTableVal = document.getElementById(tableName).getElementsByTagName("tr");
var rowLen = rnpUserVlanTableVal.length;
var tableData = [];
for (var tbv = 1; tbv < rowLen; tbv++) {
if (rnpUserVlanTableVal[tbv].id == selIndx && action == 'edit') {
continue;
}
var noOfTd = rnpUserVlanTableVal[tbv].getElementsByTagName("td");
var tdLen = noOfTd.length;
var tdData = [];
var tdDataObj = {};
for (var td = 0; td < tdLen; td++) {
var headerName = "notSpecified";
var individualHeader = rnpUserVlanTableVal[0].getElementsByTagName('th')[td];
if (individualHeader && individualHeader.hasChildNodes()) {
var headerName = individualHeader.childNodes[0].nodeValue;
}
if (noOfTd[td].hasChildNodes()) {
tdDataObj[headerName] = noOfTd[td].childNodes[0].nodeValue;
} else {
tdDataObj[headerName] = "";
}
}
tableData.push(tdDataObj);
}
}
return tableData;
}
this.getSessionAccessLists = function (sessionAcl) {
var acls = new Array();
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show session-access-list");
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult(xDoc);
}
if (WebUtil.isError(dataNode)) {
alert("Error getting access list entries ...");
return;
}
for (n = 0; n < dataNode.childNodes.length; n++) {
if (dataNode.childNodes[n].hasChildNodes()) {
var d_aclname = JsspCore.trim(dataNode.childNodes[n].firstChild.nodeValue);
if (d_aclname.length > 0) {
acls[acls.length] = d_aclname;
}
}
}
}
return acls;
}
this.getStdExtdAccessLists = function (sessionAcl) {
var acls = new Array();
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
var dr1 = WebUtil.executeCommand("show ip access-list brief");
if (null == dr1) {
return null;
}
var mr1 = WebUtil.parseCliTable(dr1);
if (mr1.length > 0) {
if (mr1[0].rows.length > 0) {
for (var j = 0; j < mr1[0].rows.length; j++) {
if (JsspCore.trim(mr1[0].rows[j][1]) != "session" && mr1[0].rows[j][0].length > 0) {
var d_eaclname = JsspCore.trim(mr1[0].rows[j][0]);
if (d_eaclname && d_eaclname.length > 0) {
acls[acls.length] = new Array(d_eaclname, JsspCore.trim(mr1[0].rows[j][1]));
}
}
}
}
}
}
return acls;
}
this.dayLightSaving = function (objDrpdown) {
var option_selected = objDrpdown.selectedIndex;
var dst_check = false;
if (option_selected != 0) {
dst_check = (timezone[option_selected - 1]["commands"][3] === "DST_NONE") ? true : false;
document.getElementById("dstCheck").disabled = dst_check;
}
if (dst_check || (option_selected == 0)) {
document.getElementById("dstCheck").checked = false;
document.getElementById("dstCheck").disabled = true;
}
}
this.uplinkPortId = function (modelNo, port) {
var uplinkflag = false;
switch (model) {
case "7005":
case "OAW-4005":
case "W-7005":
if (port.indexOf("0/0/3") !== -1) {
uplinkflag = true;
};
break;
case "7008":
case "OAW-4008":
case "W-7008":
if (port.indexOf("0/0/7") !== -1) {
uplinkflag = true;
};
break;
case "7010":
case "OAW-4010":
case "W-7010":
if (port.indexOf("0/0/15") !== -1) {
uplinkflag = true;
};
break;
case "7024":
case "OAW-4024":
case "W-7024":
if (port.indexOf("0/0/23") !== -1) {
uplinkflag = true;
};
break;
case "7030":
case "OAW-4030":
case "W-7030":
if (port.indexOf("0/0/7") !== -1) {
uplinkflag = true;
};
break;
default:
uplinkflag = false;
break;
}
return uplinkflag;
}
this.showWiredAAAProfile = function (wiredAuthProf) {
var cmd = "show aaa profile";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = xDoc != null ? WebUtil.getResult(xDoc) : null;
var err;
if (err = WebUtil.isError(dataNode)) {
alert(err);
return;
}
var rows = dataNode.getElementsByTagName("r");
for (var i = 1; i < rows.length; i++) {
var val = rows[i].childNodes[0].hasChildNodes() ? rows[i].childNodes[0].childNodes[0].nodeValue : "";
aaaProfArr.push(val);
}
aaaProfArr.unshift('')
return aaaProfArr;
}
this.getPortMember = function (a1, a2) {
var diff = [];
var addPc = a1.length;
var deletePc = a2.length;
if ((addPc > deletePc) || (addPc == deletePc)) {
for (var i = 0; i < addPc; i++) {
var dataValue = a1[i];
var matchFound = false;
for (var j = 0; j < deletePc; j++) {
if (dataValue == a2[j]) {
matchFound = true;
break;
}
}
if (!matchFound) diff.push(dataValue);
}
}
return diff;
}
this.channelMembers = function (model) {
var portNo = "";
switch (model) {
case "7005":
case "OAW-4005":
case "W-7005":
portNo = 4;
break;
case "7008":
case "OAW-4008":
case "W-7008":
portNo = 8;
break;
case "7010":
case "OAW-4010":
case "W-7010":
portNo = 18;
break;
case "7024":
case "OAW-4024":
case "W-7024":
portNo = 26;
break;
case "7030":
case "OAW-4030":
case "W-7030":
portNo = 8;
break;
default:
portNo = 4;
break;
}
return portNo;
}
this.validateClassA = function (dhcp_netmask) {
var validClassA = true;
classParts = dhcp_netmask.split(".");
a = classParts[0];
b = classParts[1];
c = classParts[2];
d = classParts[3];
if (classParts.length == 4) {
if ((b == 0 && c == 0 && d == 0))
validClassA = false;
}
return validClassA;
}
this.convertHostToNetMask = function (noHosts) {
tmpvar = parseInt(noHosts, 10);
if (isNaN(tmpvar) || tmpvar > 0xfffffffe || tmpvar < 1) {
bits = "ERR";
snm_1 = "";
snm_2 = "";
snm_3 = "";
snm_4 = "";
maxaddr = "";
return;
}
expval = parseInt(Math.log(tmpvar) / Math.log(2)) + 1;
maxaddrval = Math.pow(2, expval);
if (maxaddrval - tmpvar < 2) {
expval += 1;
}
maxaddr = Math.pow(2, expval) - 2;
bits = 32 - expval;
var netmaskVal = this.calcNWmask(bits);
return netmaskVal;
}
this.calcIpInvert = function (mask) {
var smmask = mask;
var dotpos = new Array(3);
dotpos[0] = 0;
dotpos[1] = 0;
dotpos[2] = 0;
var c = -1;
for (i = 0; i < smmask.length; i++) {
if (smmask.charAt(i) == ".") {
c = (c + 1);
dotpos[c] = i + 1;
}
}
var val5 = parseInt(smmask.substring(0, dotpos[0]), 10);
var val6 = parseInt(smmask.substring(dotpos[0], dotpos[1]), 10);
var val7 = parseInt(smmask.substring(dotpos[1], dotpos[2]), 10);
var val8 = parseInt(smmask.substring(dotpos[2], smmask.length), 10);
var smdec = 0
smdec = (val6 * 65536) + (val7 * 256) + val8;
var numOfHosts = '';
for (t = 2; t < 25; t = t + 1) {
if (smdec == (16777216 - Math.pow(2, t))) {
(n = 32 - t)
numOfHosts = Math.pow(2, (32 - n)) - 2;
break;
}
}
return numOfHosts;
}
this.calcNWmask = function (cform) {
tmpvar = cform;
if (isNaN(tmpvar) || tmpvar > 32 || tmpvar < 0) {
snm_1 = 'ERR';
snm_2 = "";
snm_3 = "";
snm_4 = "";
return (1);
}
snm_1 = 0;
snm_2 = 0;
snm_3 = 0;
snm_4 = 0;
if (tmpvar >= 8) {
snm_1 = 255;
tmpvar -= 8;
} else {
snm_1 = this.h_fillbitsfromleft(tmpvar);
return (0);
}
if (tmpvar >= 8) {
snm_2 = 255;
tmpvar -= 8;
} else {
snm_2 = this.h_fillbitsfromleft(tmpvar);
return (0);
}
if (tmpvar >= 8) {
snm_3 = 255;
tmpvar -= 8;
} else {
snm_3 = this.h_fillbitsfromleft(tmpvar);
return (0);
}
snm_4 = this.h_fillbitsfromleft(tmpvar);
var sss = snm_1 + "." + snm_2 + "." + snm_3 + "." + snm_4;
return sss;
}
this.h_fillbitsfromleft = function (num) {
if (num >= 8) {
return (255);
}
bitpat = 0xff00;
while (num > 0) {
bitpat = bitpat >> 1;
num--;
}
return (bitpat & 0xff);
}
this.jumboStatusAlert = function (id) {
var jumboStatus = document.getElementById(id).checked;
var jumboStatusGlobal = remoteNodeTablesData.systemServerData.jumboEnable;
if (jumboStatus && jumboStatusGlobal == "disable") {
alert("Jumbo frames is disabled in firewall. Please enable it from System > Advanced Settings.");
document.getElementById(id).checked = false;
}
}
this.jumboSelected = function () {
var mtuText = document.getElementById("jumboMtuValue");
if (document.getElementById("jumboEnable").value == "enable") {
mtuText.disabled = false;
mtuText.value = (remoteNodeTablesData.systemServerData.jumboMtuValue != "") ? remoteNodeTablesData.systemServerData.jumboMtuValue : 9216;
} else {
mtuText.value = "";
mtuText.disabled = true;
}
}
}
var remote_node_config = new remote_node_config();
