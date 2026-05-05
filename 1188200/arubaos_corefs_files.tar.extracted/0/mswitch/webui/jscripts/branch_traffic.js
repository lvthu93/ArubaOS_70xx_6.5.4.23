function BranchTrafficConfig() {
this.macAclListNew = [];
this.aclArr = [];
this.macAclListOld = [];
this.branchTrafficUI = function(success, err, message) {
this.macAclListNew = this.branchTrafficData();
this.aclArr = this.getAclList();
this.display(success, err, message);
}
this.display = function(success, err, message) {
ArciNavList.setActive('AccControl');
var str = "<h2 class='sectiontitle'><em>Security > Access Control > </em> Branch Traffic</h2>";
str += ConfigSwitchHeader.getAccessControlsHeaderHTML("br");
str += "<div id='tabcontentscontainer'>";
str += "<div id='sectioncontent' class='genericcontainer'>";
str += "<div class='containerheader'><h3>Branch Traffic Management</h3></div>";
str += "<table class='datatable' id='branchTrafficMgmtTable'><tbody>";
for (key in this.macAclListNew) {
if (this.macAclListNew[key].action !== "delete" && this.macAclListNew[key].action !== "notRequired") {
str += "<tr><td class='labelcell' width='30%'>Policy mapped on '" + this.macAclListNew[key].macAddress + "'</td>";
str += "<td><select name='acl' onchange='branchTrafficConfig.modifiedAcl(" + key + ")'>";
for (var i = 0; i < this.aclArr.length; i++) {
var selectedAcl = (this.aclArr[i] == this.macAclListNew[key].aclMapped) ? "selected" : "";
str += "<option value =" + this.aclArr[i] + " " + selectedAcl + ">" + this.aclArr[i] + "</option>";
}
str += "</select></td><td><input class='button' type='button' value='Delete' onclick='branchTrafficConfig.deleteMacAclPair(" + key + ")'/></td></tr>";
}
}
str += "<tr class='datatableplaintr'><td align='left' colspan='4'><input class='button' type='button' onclick='branchTrafficConfig.addNewMacAclPair()' value='Add'></td></tr>";
str += "</tbody></table>";
str += "<div style='width:100%' id='addMacAcl'></div>";
var msg = message ? message : "&nbsp;";
str += WebUtil.showApplyCommandBar(msg, "branchTrafficConfig.toggleCommands(this)", "branchTrafficConfig.apply()", WebUtil.isMaster());
str += "</div></div>";
var vm = WebUtil.show("displayArea", true);
if (vm) {
var vm1 = document.getElementById('displayArea');
vm1.innerHTML = str;
this.colorToResult(success, err);
}
}
this.colorToResult = function(success, err) {
var color = (success) ? 'blue' : (err ? 'red' : 'black');
document.getElementById('result').style.color = color;
}
this.clrResultId = function() {
document.getElementById('result').innerHTML = "&nbsp;";
}
this.modifiedAcl = function(key) {
var arrKey = key;
if (this.macAclListNew[arrKey].action == "") {
this.macAclListNew[arrKey].aclMapped = document.getElementsByName('acl')[arrKey].value;
this.macAclListNew[arrKey].action = "modified";
}
this.clrResultId();
}
this.deleteMacAclPair = function(key) {
var arrKey = key;
if (!confirm("Are you sure you want to delete the ACl from device " + this.macAclListNew[arrKey].macAddress + "?")) {
return;
}
if (this.macAclListNew[arrKey].action == "add") {
this.macAclListNew[arrKey].action = "notRequired";
} else {
this.macAclListNew[arrKey].action = "delete";
}
this.display();
this.clrResultId();
}
this.addNewMacAclPair = function() {
var tableHTML = "<h3 class='sectiontitle' align='left'>Add Device and Policy</h2>";
tableHTML += "<div>";
tableHTML += "<div class='mainDiv'>Mac Address</div>";
tableHTML += "<div class='subDiv'><input type='textbox' id='macaddress'/></div>";
tableHTML += "</div>";
tableHTML += "<div style='clear:left'></div>";
var aclArr = this.aclArr;
tableHTML += "<div id='vlan_host'>";
tableHTML += "<div class='mainDiv'>Policy name</div>";
tableHTML += "<div class='subDiv'><select id='aclList'>";
for (var i = 0; i < aclArr.length; i++) {
tableHTML += "<option value =" + aclArr[i] + ">" + aclArr[i] + "</option>";
}
tableHTML += "</select></div>";
tableHTML += "<div style='clear:left'></div>";
tableHTML += "<table cellpadding='0'cellspacing='1'>";
tableHTML += "<tr><td colspan='2'>";
tableHTML += "<input class='button' type='button' value='Add' onclick='branchTrafficConfig.onAddNewMacAclPair()'>&nbsp;";
tableHTML += "<input class='button' type='button' value='Cancel' onclick='branchTrafficConfig.cancelNewMacAclPair()'>";
tableHTML += "</td></tr><table>";
var vm = WebUtil.show('addMacAcl', true);
vm.innerHTML = tableHTML;
this.clrResultId();
}
this.cancelNewMacAclPair = function() {
WebUtil.show('addMacAcl', false);
}
this.onAddNewMacAclPair = function() {
var newMacaddres = document.getElementById("macaddress").value.trim();
var newAcl = document.getElementById("aclList").value;
if (!WebUtil.validateMacAddress(newMacaddres)) {
alert("Please enter a valid Mac Address.");
return;
}
if (newAcl == "none") {
alert("Please select a valid Policy.");
return;
}
for (key in this.macAclListNew) {
if (this.macAclListNew[key].macaddress == newMacaddres) {
alert("Device already exist.");
return;
}
}
this.macAclListNew.push({
'macAddress': newMacaddres,
'aclMapped': newAcl,
'action': "add"
})
this.display();
}
this.toggleCommands = function(srcElem) {
var cmdDiv = document.getElementById('commands');
var resDiv = document.getElementById('result');
if (cmdDiv.style.display == "block") {
cmdDiv.style.display = "none";
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "View Commands";
} else {
var tempCliCmds = branchTrafficConfig.branchTrafficCommandGeneration();
if (tempCliCmds == "err") {
return;
}
tempCliCmds.sort();
var dispCliCmds = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
if (tempCliCmds && tempCliCmds.length > 0) {
for (var x = 0; x < tempCliCmds.length; x++) {
tableHTML += tempCliCmds[x] + "<br>";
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
this.apply = function() {
var commands = [];
commands = this.branchTrafficCommandGeneration();
if (commands == null || commands.length <= 0) {
return;
}
for (var i = 0; i < commands.length; i++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + commands[i]);
var dataNode = null;
var message = "";
if (xDoc != null) {
dataNode = WebUtil.getResult(xDoc);
}
if (WebUtil.isError(dataNode)) {
message = "Error adding ACL : " + WebUtil.isError(dataNode);
branchTrafficConfig.branchTrafficUI(false, true, message);
return;
} else {
message = "Operation Performed Successfully."
}
}
branchTrafficConfig.branchTrafficUI(true, false, message);
}
this.branchTrafficCommandGeneration = function() {
var commandArr = [];
for (key in this.macAclListNew) {
if (this.macAclListNew[key].action == "delete") {
commandArr.push("no routing-policy-map branch " + this.macAclListNew[key].macAddress);
} else if (this.macAclListNew[key].action == "add" || this.macAclListNew[key].action == "modified") {
if (this.macAclListNew[key].aclMapped) {
commandArr.push("routing-policy-map branch " + this.macAclListNew[key].macAddress + " access-list " + this.macAclListNew[key].aclMapped);
} else if (this.macAclListNew[key].aclMapped == "") {
commandArr.push("no routing-policy-map branch " + this.macAclListNew[key].macAddress);
}
}
}
return commandArr;
}
this.branchTrafficData = function() {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show routing-policy-map branch");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
alert("Error while fetching Branch MacAddress or ACL.");
return;
}
var Data = dataNode.childNodes;
var dataLength = Data.length;
var BranchAclObj = [];
for (i = 2; i < dataLength; i++) {
var dataStr = Data[i].childNodes[0].nodeValue.split(" ");
var macaddress = dataStr[0];
var aclMapped = dataStr[1] ? dataStr[1] : "";
if (aclMapped) {
BranchAclObj.push({
'macAddress': macaddress,
'aclMapped': aclMapped,
'action': ""
})
}
}
return BranchAclObj;
}
this.getAclList = function() {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show acl acl-table");
var dataNode = null;
var aclList = [];
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
alert("Error while populating ACL list");
return;
}
var row = dataNode.getElementsByTagName("r");
for (var i = 0; i < row.length; i++) {
if (row[i].childNodes[5].hasChildNodes() && row[i].childNodes[1].firstChild.nodeValue == "route") {
aclList.push(row[i].childNodes[5].firstChild.nodeValue);
} else continue;
}
return aclList;
}
}
var branchTrafficConfig = new BranchTrafficConfig();
