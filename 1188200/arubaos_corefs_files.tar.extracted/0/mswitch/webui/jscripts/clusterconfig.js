function ClusterConfig() {
var oldclusterRole = "None";
var ipsecKeys = new Array();
var clusterSwitch = new Array();
var rootip = null;
this.getTblByName = function(name, cliTables) {
var ix=0;
for(ix=0; ix<cliTables.length; ix++) {
if(JsspCore.trim(cliTables[ix]['name']) == name) {
return cliTables[ix];
}
}
return null;
}
this.initHtml = function () {
ArciNavList.setActive("Controller");
this.rootip = null;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show cluster-config");
var dataNode = null;
if (xDoc != null) dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
errstr = WebUtil.isError(dataNode);
alert(errstr);
return;
} else {
var ix=0, cliTables = (xDoc) ? WebUtil.parseCliTable(xDoc) : [];
var clusterTbl = this.getTblByName("Cluster Role", cliTables);
oldclusterRole = clusterTbl.rows[0][0];
if (oldclusterRole != null && oldclusterRole != "None") {
var datas = this.getTblByName("Cluster IPSEC Controllers", cliTables);
if (datas.rows != null) {
for (var i = 0; i < datas.rows.length; i++) {
if (oldclusterRole=="Member" && rootip==null) {
rootip = datas.rows[i][0];
}
var o = {
ip:datas.rows[i][0],
psk:datas.rows[i][1],
isDelete:false,
isEdit:false,
isOriginal:true
};
ipsecKeys.push(o);
}
}
}
}
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show cluster switches");
var dataNode = null;
if (xDoc != null) dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
errstr = WebUtil.isError(dataNode);
alert(errstr);
return;
}
else {
var d = dataNode.getElementsByTagName("data");
for (var i = 2; i < d.length; i++) {
var data1 = d[i].hasChildNodes() ? d[i].firstChild.nodeValue : "";
if(data1.length == 0 || data1.match(/^[\ ]*$/)) continue;
if(data1.match(/Certificate/)) break;
var dArray = data1.split(" ");
var o1 = new Object();
o1.ip = dArray[0];
for (var j = 1; j < dArray.length; j++) {
if (dArray[j] != "") o1.role = dArray[j];
}
clusterSwitch.push(o1);
}
}
this.displayHtml(oldclusterRole);
}
this.displayHtml = function(role){
var tableHTML = "";
var greyout = "";
tableHTML = clusterconfig.getHeaderHTML();
tableHTML += ConfigSwitchHeader.getControllerHeaderHTML("cc");
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='clusterc' class='genericcontainer'>";
var noneC = "";
var rootC = "";
var memberC = "";
if (role == "None") noneC = " checked ";
if (role == "Member") memberC = " checked ";
if (role == "Root") rootC = " checked ";
tableHTML += "<div><table class='datatable'><tbody><tr align='left'><td class='labelcell' width='30%'>Cluster Role</td><td>";
tableHTML += "<input  class='radiocheckbox' type='radio' name='group1' value='None' onclick='clusterconfig.displayHtml(\"None\")' " + noneC + "/>None";
if (oldclusterRole == "Root" || oldclusterRole == "None") tableHTML += "<input class='radiocheckbox' value='Root' type='radio' name='group1' " + " onclick='clusterconfig.displayHtml(\"Root\")'" + rootC + "/>Root";
if (oldclusterRole == "Member" || oldclusterRole == "None") tableHTML += "<input class='radiocheckbox' value='Member' type='radio' name='group1' " + " onclick='clusterconfig.displayHtml(\"Member\")'" + memberC + "/>Member";
tableHTML += "</td></tr></tbody></table></div>";
if(role != 'None'){
tableHTML += "<div class='genericcontainer' id='table1'>";
tableHTML += "<div class='containerheader' align='left' id='table1Label'><h3>Cluster ";
if (role == "Member") {
tableHTML += "Root";
} else {
tableHTML += "Member";
}
tableHTML += " IPsec Keys</h3></div>";
tableHTML +="<input type='hidden' id='memCertRootIp' value=''/>";
tableHTML += "<div id='ipsecTable'>" ;
tableHTML += clusterconfig.buildIpsecTable(role);
tableHTML += "</div></div>";
tableHTML += Ikev2Config.showFactCert(role);
tableHTML += "<div class='genericcontainer' id='table2'>";
tableHTML += "<div class='containerheader' align='left' id='table2Label'><h3>Connected Cluster Member</h3></div>";
tableHTML += "<div id='lcTable'><table class='datatable zebrastrip'><tbody>";
tableHTML += "<tr><th>Switch IP Address</th><th>Cluster Role</th></tr>";
if(role == oldclusterRole){
for (var i = 0; i < clusterSwitch.length; i++) {
tableHTML += "<tr><td>" + clusterSwitch[i].ip + "</td>" + "<td>" + clusterSwitch[i].role + "</td></tr>";
}
}
tableHTML += "</tbody></table></div></div>";
}
tableHTML += "<div align='right'><input class='button' type='button' onclick='clusterconfig.onUpdate()' value='Apply' name='pageApply'/></div>";
tableHTML += "<div id='result'></div><div id='commands-container' class='genericcontainer'>";
tableHTML += "<div class='containerheader'><h3>Commands</h3>";
tableHTML += "<a onclick='clusterconfig.ToggleCommands(this)' href='javascript:void(0);'>View Commands</a></div>";
tableHTML += "<div id='commands'/></div></div></div></div></div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
}
this.getHeaderHTML = function () {
var tableHTML = "<h2 class='sectiontitle'><em> Network > " + WebUtil.switchKeyword + " ></em>Clustering Setting</h2>";
return tableHTML;
}
this.editIpSecKey = function (mode, data) {
var cRole = clusterconfig.getClusterRole();
var vm = document.getElementById("newipsec");
var ipaddr = "";
var ipsec = "";
if (data) {
for (var i = 0; i < ipsecKeys.length; i++) {
if (ipsecKeys[i].ip == data) {
ipaddr = (ipsecKeys[i].nip) ? ipsecKeys[i].nip : ipsecKeys[i].ip;
ipsec = (ipsecKeys[i].npsk) ? ipsecKeys[i].npsk : ipsecKeys[i].psk;
}
}
}
var str = "";
str = "<table class='datatable datatableplain'><tbody>";
str += "<tr><td class='labelcell' width='30%'>" + WebUtil.switchKeyword + " IP Address</td>";
str += "<td><input type='text' name='ipaddr' ";
str += (!mode) ? "" : "value='" + ipaddr + "'";
str += " /></td></tr>";
str += "<tr><td class='labelcell'>IPSec Key</td>";
str += "<td><input type='password' name='ipsec')' ";
str += (!mode) ? "" : "value=''";
str += " /></td></tr>";
str += "<tr><td class='labelcell'>Retype IPSec Key</td>";
str += "<td><input type='password' name='ripsec' ";
str += (!mode) ? "" : "value=''";
str += " /></td></tr>";
str += "<tr><td>&nbsp;</td>";
str += "<td><input type='button' class='button' value=' ";
str += (!mode) ? "Add" : "Update";
str += " ' onClick='";
str += (!mode) ? "clusterconfig.onAddIpSec(true,null)" : "clusterconfig.onAddIpSec(false,\"" + data + "\")";
str += "' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='clusterconfig.updateIPSecTable()'/>";
str += "</td></tr>";
str += "</tbody></table>"
vm.innerHTML = str;
}
this.onAddIpSec = function (isNew, address) {
var ipaddr = document.getElementsByName("ipaddr")[0].value;
var ipseckey = document.getElementsByName("ipsec")[0].value;
var ripseckey = document.getElementsByName("ripsec")[0].value;
if (ipseckey == "" || ipseckey.length < 6 || ipseckey.length > 64 || typeof(ipseckey) == null) {
alert("IPSEC key must be between 6-64 characters");
document.getElementsByName("ipsec")[0].select();
return;
} else if (ipseckey != ripseckey) {
alert("Retyped password is not same as the password!");
return;
} else if (JsspCore.trim(WebUtil.validateIP(ipaddr)) != null) {
if (ipaddr != "0.0.0.0") {
alert("Invalid IP Address.");
document.getElementsByName("ipaddr")[0].select();
return;
}
}
if (isNew) {
for (var i = 0; i < ipsecKeys.length; i++) {
if (((ipsecKeys[i].ip == ipaddr && ipsecKeys[i].isEdit == false) || (ipsecKeys[i].nip == ipaddr && ipsecKeys[i].isEdit == true)) && ipsecKeys[i].isDelete == false) {
alert("IP Address is already in the list");
return;
}
}
var o = new Object();
o.ip = ipaddr;
o.psk = ipseckey;
o.isEdit = false;
o.isDelete = false;
o.isOriginal = false;
ipsecKeys.push(o);
}
else {
for (var i = 0; i < ipsecKeys.length; i++) {
if (ipsecKeys[i].ip == address) {
if (ipsecKeys[i].ip != ipaddr || ipsecKeys[i].psk != ipseckey) {
ipsecKeys[i].nip = ipaddr;
ipsecKeys[i].npsk = ipseckey;
ipsecKeys[i].isEdit = true;
}
else return;
}
}
}
clusterconfig.updateIPSecTable();
}
this.updateIPSecTable = function () {
var vm = document.getElementById("ipsecTable");
vm.innerHTML = clusterconfig.buildIpsecTable();
}
this.buildIpsecTable = function (role) {
var tableHTML = "<table class='datatable zebrastrip'><tbody>";
tableHTML += "<tr><th>IP Address</th><th>IPsec Key</th><th>Actions</th></tr>";
var Ipsecval = ((role == oldclusterRole) || (role == undefined))?ipsecKeys:"";
ipsecKeys = (oldclusterRole == 'None' && role != undefined)?[] : ipsecKeys;
for (var i = 0; i < Ipsecval.length; i++) {
var ipaddr;
var psk;
if (!Ipsecval[i].isDelete) {
if (Ipsecval[i].isEdit) {
ipaddr = Ipsecval[i].nip;
psk = Ipsecval[i].npsk;
}
else {
ipaddr = Ipsecval[i].ip;
psk = Ipsecval[i].psk;
}
tableHTML += "<tr><td>" + ipaddr + "</td><td>" + "******" + "</td><td>";
if (oldclusterRole == "Member") tableHTML += "<input class='button' type='button' value='Edit' onclick='clusterconfig.editIpSecKey(true,\"" + ipsecKeys[i].ip + "\")'/>";
tableHTML += "<input class='button' type='button' value='Delete' onclick='clusterconfig.delIpSecKey(\"" + ipsecKeys[i].ip + "\")'/>";
tableHTML += "</td></tr>";
}
}
tableHTML += "<tr class='datatableplaintr'><td colspan='3'><div id='newipsec'>";
if (role==null) {
var vm = document.getElementsByName("group1");
for (var i=0; i<vm.length; i++) {
if (vm[i].checked) {
role=vm[i].value;
}
}
}
if (role != "Member" || ipsecKeys.length==0 ) {
tableHTML += "<input class='button' type='button' value='New' onclick='clusterconfig.editIpSecKey(false,null)'/>";
}
tableHTML += "</div></td></tr>";
tableHTML += "</tbody></table>";
return tableHTML;
}
this.delIpSecKey = function (ip) {
var num = clusterconfig.clusterIpSecKeysNum();
if (num == 1) {
if (!confirm("After you delete the entry, the cluster role will change to None. Do you want to continue?")) return;
}
for (var i = 0; i < ipsecKeys.length; i++) {
if (ipsecKeys[i].ip == ip) {
ipsecKeys[i].isDelete = true;
}
}
clusterconfig.updateIPSecTable();
if (num == 1) {
var rNone = document.getElementsByName("group1")[0];
}
}
this.resultstatus=function(colour,msg)
{
this.htmltext="<font color = " + colour + " size ='2' > " + WebUtil.sgmlEntityEncode(msg)   ;
var vm=document.getElementById ('result');
vm.innerHTML=this.htmltext;
}
this.onUpdate = function () {
var commands = clusterconfig.buildCmd();
var rDiv = document.getElementById("result");
var waitHtml = "<table class='datatable'><tbody><tr><td><img border='0' src='/images/busy.gif'/></td><td>Please Wait...</td></tr></tbody></table>";
if (commands == null || commands.length == 0) return;
rDiv.innerHTML = waitHtml;
for (var n = 0; n < commands.length; n++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + commands[n]);
var dataNode = null;
if (xDoc != null) dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
WebUtil.stopWait();
var clrs = "red";
this.resultstatus(clrs, "Error changing configuration :" + WebUtil.isError(dataNode));
errstr = WebUtil.isError(dataNode);
return;
rDiv.innerHTML = errstr;
}
else {
var successStr = "<table><tbody><tr><td><font color='blue'>Configuration Changes Applied Successfully</font></td></tr></tbody></table>";
rDiv.innerHTML = successStr;
}
}
location = "/screens/switch/cluster_config.html";
}
this.getClusterRole = function () {
var rNone = document.getElementsByName("group1")[0];
var cRole;
if (rNone.checked) cRole = "None";
else if (document.getElementsByName("group1")[1].checked) cRole = document.getElementsByName("group1")[1].value;
else cRole = document.getElementsByName("group1")[2].value;
return cRole;
}
this.buildCmd = function () {
var rcmd = new Array();
var cmd;
var cRole = clusterconfig.getClusterRole();
if (cRole == "None") {
if (oldclusterRole == "None") return;
if (oldclusterRole == "Member") {
cmd = "no cluster-root-ip"
rcmd.push(cmd);
}
if (oldclusterRole == "Root") {
for (var i = 0; i < ipsecKeys.length; i++) {
cmd = "no cluster-member-ip " + ipsecKeys[i].ip;
rcmd.push(cmd);
}
}
}
if (cRole == "Member") {
var ccmds = null, isdelete=false;
for (var i = 0; i < ipsecKeys.length; i++) {
if (ipsecKeys[i].isDelete == false) {
if (ipsecKeys[i].isEdit == false && ipsecKeys[i].isOriginal == false) {
cmd = "cluster-root-ip " + ipsecKeys[i].ip + " ipsec " + ipsecKeys[i].psk;
rootip = ipsecKeys[i].ip;
rcmd.push(cmd);
}
if (ipsecKeys[i].isEdit == true) {
cmd = "cluster-root-ip " + ipsecKeys[i].nip + " ipsec " + ipsecKeys[i].npsk;
rootip = ipsecKeys[i].nip;
rcmd.push(cmd);
}
}
if (ipsecKeys[i].isDelete == true && ipsecKeys[i].isOriginal == true) {
cmd = "no cluster-root-ip ";
isdelete=true;
rcmd.push(cmd);
}
}
ccmds = Ikev2Config.clusterCertcommands(cRole, rootip);
if (ccmds.length>0) {
if (ccmds[0].match(/^no/)) {
if(rcmd[0]!="no cluster-root-ip ")
ccmds[0]="no cluster-root-ip";
}
}
rcmd = rcmd.concat(ccmds);
}
if (cRole == "Root") {
for (var i = 0; i < ipsecKeys.length; i++) {
if (ipsecKeys[i].isDelete == false) {
var ip="";
if (ipsecKeys[i].isEdit == false && ipsecKeys[i].isOriginal == false) {
cmd = "cluster-member-ip " + ipsecKeys[i].ip + " ipsec " + ipsecKeys[i].psk;
ip = ipsecKeys[i].ip;
rcmd.push(cmd);
}
if (ipsecKeys[i].isEdit == true) {
cmd = "cluster-member-ip " + ipsecKeys[i].nip + " ipsec " + ipsecKeys[i].npsk;
ip = ipsecKeys[i].nip;
rcmd.push(cmd);
}
}
if (ipsecKeys[i].isDelete == true && ipsecKeys[i].isOriginal == true) {
cmd = " no cluster-member-ip " + ipsecKeys[i].ip;
rcmd.push(cmd);
}
}
rcmd = rcmd.concat(Ikev2Config.clusterCertcommands(cRole, ip));
}
return rcmd;
}
this.clusterIpSecKeysNum = function () {
var num = 0;
for (var i = 0; i < ipsecKeys.length; i++) {
if (ipsecKeys[i].isDelete == false) {
num++;
}
}
return num;
}
this.ToggleCommands = function (srcElt) {
elt = document.getElementById('commands');
if (elt.style.display == 'block') {
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else {
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
var commands = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
var commands = clusterconfig.buildCmd();
if (commands != null) {
for (var n = 0; n < commands.length; n++) {
tableHTML += commands[n] + "<br>";
}
}
else tableHTML += "no change";
tableHTML += "</td></tr>";
tableHTML += "</table>";
elt.innerHTML = tableHTML;
}
}
}
var clusterconfig = new ClusterConfig();
