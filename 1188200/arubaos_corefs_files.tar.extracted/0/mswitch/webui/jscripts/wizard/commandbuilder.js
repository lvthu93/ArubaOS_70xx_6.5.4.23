function cmdUtility() {
this.appcmd   = "";
this.cmds     = "";
this.hostname = "";
this.timezone = "";
this.adminPasswd = "";
this.enablePasswd = "";
this.countrycode = "";
this.dgw = "";
this.odgw = "";
this.dgwIpv6 = "";
this.odgwIpv6 = "";
this.vlan1 = "";
this.trunkVlan = "";
this.setClock = "";
this.sendTime = null;
this.delIpv6Vlan1 = "";
this.addIpv6Vlan1 = "";
this.showForm = function(divId) {
var vm = document.getElementById(divId);
var str = "";
str += "<form id='event-cmd-form' method='post' target='cmd_frame'";
str += " action='/screens/cmnutil/saveReboot.html' enctype='multipart/form-data'";
str += " style='display:none'>";
str += "<input type='hidden' name='appcmd' />";
str += "<input type='hidden' name='cmds' />";
str += "<input type='hidden' name='hostname' />";
str += "<input type='hidden' name='timezone' />";
str += "<input type='hidden' name='setclock' />";
str += "<input type='hidden' name='admin' />";
str += "<input type='hidden' name='enable' />";
str += "<input type='hidden' name='cc' />";
str += "<input type='hidden' name='trunkVlan' />";
str += "<input type='hidden' name='delIpv6Vlan1' />";
str += "<input type='hidden' name='addIpv6Vlan1' />";
str += "<input type='hidden' name='dgw' />";
str += "<input type='hidden' name='dfltvap' />";
str += "<input type='hidden' name='odgw' />";
str += "<input type='hidden' name='vlan1' />";
str += "<input type='hidden' name='writeMemory' />";
str += "<input type='hidden' name='reboot' />";
str += "<input type='hidden' name='callback' />";
str += "<input type='hidden' name='APWizard' />";
str += "<input type='hidden' name='dgwIpv6' />";
str += "<input type='hidden' name='odgwIpv6' />";
str += "</form>";
str += "<iframe name='cmd_frame' style='display:none' src='/images/arubalogo.gif'></iframe>";
if(vm) vm.innerHTML = str;
else return str;
}
this.submitForm = function(callback, wm, rb) {
var task = CommandBuilder.query.getValue("task");
var isfd = isfactoryDefault;
var cmd_form = document.getElementById("event-cmd-form");
cmd_form.elements["appcmd"].value = this.appcmd;
cmd_form.elements["cmds"].value   = this.cmds;
cmd_form.elements["hostname"].value   = this.hostname;
cmd_form.elements["timezone"].value   = this.timezone;
cmd_form.elements["setclock"].value   = unescape(this.setClock);
cmd_form.elements["admin"].value    = this.adminPasswd;
cmd_form.elements["enable"].value   = this.enablePasswd;
cmd_form.elements["cc"].value       = this.countrycode;
cmd_form.elements["delIpv6Vlan1"].value      = this.delIpv6Vlan1;
cmd_form.elements["addIpv6Vlan1"].value      = this.addIpv6Vlan1;
cmd_form.elements["dgw"].value      = this.dgw;
cmd_form.elements["odgw"].value     = this.odgw;
cmd_form.elements["dgwIpv6"].value      = this.dgwIpv6;
cmd_form.elements["odgwIpv6"].value      = this.odgwIpv6;
cmd_form.elements["vlan1"].value    = this.vlan1;
cmd_form.elements["trunkVlan"].value  = this.trunkVlan;
cmd_form.elements["writeMemory"].value = (wm ? wm : 1);
cmd_form.elements["dfltvap"].value = (isfactoryDefault) ? 1 : 0;
if(isfd) {
cmd_form.elements["reboot"].value = (rb ? rb : 1);
} else {
if(task == "config_controller") {
var crb = 0, crbkey = "";
for(crbkey in SDModel.vp_changes) {
crb = crb | SDModel.vp_changes[crbkey];
}
cmd_form.elements["reboot"].value = crb;
} else {
cmd_form.elements["reboot"].value = (rb ? rb : 0);
}
}
cmd_form.elements["callback"].value = callback;
cmd_form.submit();
}
this.submitAPWizardForm = function(callback, wm, rb) {
var cmd_form = document.getElementById("event-cmd-form");
cmd_form.elements["cmds"].value   = this.cmds;
cmd_form.elements["writeMemory"].value = (wm ? wm : 1);
cmd_form.elements["reboot"].value = (rb ? rb : 1);
cmd_form.elements["callback"].value = callback;
cmd_form.elements["APWizard"].value = 1;
this.sendTime = new Date()
cmd_form.submit();
}
this.submitWIPSWizardForm = function(callback, wm, rb) {
var cmd_form = document.getElementById("event-cmd-form");
cmd_form.elements["cmds"].value   = this.cmds;
cmd_form.elements["writeMemory"].value = (wm ? wm : 1);
cmd_form.elements["reboot"].value = (rb ? rb : 1);
cmd_form.elements["callback"].value = callback;
cmd_form.elements["APWizard"].value = 2;
this.sendTime = new Date()
cmd_form.submit();
}
}
function nodeAttr(nvp, nvpkey, rpnode, rowid) {
this.node   = nvp;
this.key    = nvpkey;
this.rpnode = rpnode;
this.rowid  = rowid;
}
function cmdOpt(ctag1, cval1, ctag2, cval2) {
this.ctag1 = (ctag1)?ctag1:"";
this.cval1 = (cval1)?cval1:"";
this.ctag2 = (ctag2)?ctag2:"";
this.cval2 = (cval2)?cval2:"";
}
function tagNameVal(tagname, tagval) {
this.tagname = tagname;
this.tagval  = tagval;
}
function portAccessVlan(type, sp, vlan) {
this.porttype = (type.match("fastethernet")) ? "FE" : "GE";
this.slotport = sp;
this.vlan     = vlan;
}
function command_builder(mode) {
this.mode   = (mode) ? "i" : "b";
this.BATCH_MODE = 1;
this.INT_MODE   = 2;
this.APP_MODE   = 3;
this.RESTART_PROF_MGR = 4;
this.setWizardXml = "/screens/cmnutil/setWizardCommands.xml";
this.saveUpdateReboot = "/screens/cmnutil/saveReboot.xml";
this.restartProfMgr   = "/screens/cmnutil/restartProfMgr.xml";
this.cmdObj = new Array();
this.mCmds = new Array();
this.pCmds = new Array();
this.vlan1 = new Array();
this.rootDoc = "workflow";
this.cmdUtil = new cmdUtility();
this.isLocal = 0;
this.updateArr = {"trange":false};
this.profileNames = {};
this.globalWiredEnable = false;
this.dups = new Array();
this.init = function() {
this.query    = new JsxwQuery();
this.panel    = new Array();
this.appcmd   = new Array();
this.intcmd   = new Array();
this.intpanel = new Array();
this.batchcmd = new Array();
this.dXmlDoc  = SDModel.dataXMLDoc;
this.cXmlDoc  = WebUtil.execXml("/screens/wzxml/actioncmd.xml");
this.hwModel = SDModel.getDataValue("model", SDModel.datasrcNode);
}
this.getPanel = function(workXml, byTag) {
var tpanel = new Array();
var spTagname = (byTag) ? byTag : "";
for(var i=0; i<workXml.childNodes.length; i++) {
if(!this.isValidNode(workXml.childNodes[i])) continue;
var tasksXml = workXml.childNodes[i];
var taskName = tasksXml.tagName;
var tchildNodes = WebUtil.getChildNodes(tasksXml);
for(var j=0; j<tchildNodes.length; j++) {
var panelXml = tchildNodes[j];
var panelName = panelXml.tagName;
if(spTagname.length > 0 && spTagname != panelName) continue;
tpanel[taskName+"-"+panelName] = this.getChangedPanelTags(panelXml);
}
}
return tpanel;
}
this.constructKey = function(node) {
var name = "";
if(node.parentNode.tagName != this.rootDoc &&
node.parentNode.tagName != "Wizard_data")
name += this.constructKey(node.parentNode)+"-"+node.tagName;
else
return node.tagName;
return name;
}
this.getChangedPanelTags = function(node) {
var cTags = new Array();
var nAttr = this.findAttrVal("type", node);
if(!nAttr[0] && node.hasChildNodes()) {
var nchildNodes = WebUtil.getChildNodes(node);
for(var a=0; a<nchildNodes.length; a++) {
var childnode = nchildNodes[a];
var cnAttr = this.findAttrVal("type", childnode);
if(cnAttr[0] && cnAttr[1] == "table") {
var nvp="", keys="", i=0;
if(node.nodeName == "vlan_IpAddress" && childnode.tagName == 'vlans'){
var UpdatedVlanRow_cmd = SetupWizard.getUpdatedVlanRow();
for(var n=0;n<UpdatedVlanRow_cmd.length;n++) {
nvp  = UpdatedVlanRow_cmd[n];
if(this.isRowAddedUpdated(nvp)) {
cTags[cTags.length] = new nodeAttr(nvp, this.constructKey(childnode), childnode, n);
} else {
var tmpTags = this.getChangedPanelTags(nvp);
if(tmpTags.length) {
for(var c=0; c<tmpTags.length; c++) {
cTags[cTags.length] = new nodeAttr(tmpTags[c].node, this.constructKey(tmpTags[c].node), nvp, c);
}
}
}
}
}else{
while(nvp=SetupWizard.getRowData(i, childnode.tagName, node)) {
if(this.isRowAddedUpdated(nvp)) {
cTags[cTags.length] = new nodeAttr(nvp, this.constructKey(childnode), childnode, i);
} else {
var tmpTags = this.getChangedPanelTags(nvp);
if(tmpTags.length) {
for(var c=0; c<tmpTags.length; c++) {
cTags[cTags.length] = new nodeAttr(tmpTags[c].node, this.constructKey(tmpTags[c].node), nvp, c);
}
}
}
i+=1;
}
}
} else {
var cniAttr = this.findAttrVal("flag", childnode);
if(cniAttr[0] && cniAttr[1] == "update") {
cTags[cTags.length] = new nodeAttr(childnode, this.constructKey(childnode), childnode.parentNode, -1);
} else {
if(childnode.hasChildNodes()) {
var tnTags = this.getChangedPanelTags(childnode);
if(tnTags.length) {
cTags[cTags.length] = new nodeAttr(tnTags, this.constructKey(childnode), childnode.parentNode, -1);
}
}
}
}
}
} else {
if(nAttr[0] && nAttr[1] == "table") {
var nvp="", tgName=node.tagName;
var constrKey = this.constructKey(node);
var rowNodes = WebUtil.getChildNodes(node);
for (var i=0; i<rowNodes.length; i++) {
nvp = rowNodes[i];
if(this.isRowAddedUpdated(nvp)) {
cTags[cTags.length] = new nodeAttr(nvp, constrKey, node, i);
} else {
var tmpTags = this.getChangedPanelTags(nvp);
if(tmpTags.length) {
cTags[cTags.length] = new nodeAttr(tmpTags, constrKey, node.parentNode, i);
}
}
}
}
}
return cTags;
}
this.isRowAddedUpdated = function(rownode) {
var rows = new Array();
var rowAttr = this.findAttrVal("flag", rownode);
if(rowAttr[0] && (rowAttr[1] == "add" || rowAttr[1] == "delete")) {
return true;
} else {
var children = WebUtil.getChildNodes(rownode);
for(var i=0; i<children.length; i++) {
var rowchild = children[i];
var ctflag = this.findAttrVal("type", rowchild);
var cflag = this.findAttrVal("flag", rowchild);
if(cflag[0] && (cflag[1] == "update" || cflag[1] == "add")) {
return true;
} else if(ctflag[0] && ctflag[1] == "table") {
var nvp="", keys="", j=0;
while(nvp = SetupWizard.getRowData(j, rowchild.tagName, rownode)) {
var tmp = this.isRowAddedUpdated(nvp);
if(tmp) return tmp;
j+=1;
}
} else {
return  this.isRowAddedUpdated(rowchild);
}
}
}
return false;
}
this.getAddedNestedRows = function(rootnode) {
var rows = new Array();
var tmprows = new Object();
var rowAttr = this.findAttrVal("flag", rootnode);
if(rowAttr[0] && (rowAttr[1] == "add" || rowAttr[1] == "delete")) {
var tlen = tmprows.length;
tmprows.node = rootnode;
tmprows.key  = this.constructKey(rootnode);
tmprows.rpnode = rootnode.parentNode.parentNode;
tmprows.rowid = -1;
rows = rows.concat(tmprows);
} else {
var children = WebUtil.getChildNodes(rootnode);
for(var i=0; i<children.length; i++) {
var typeAttr = this.findAttrVal("type", children[i]);
if(typeAttr[0] && typeAttr[1] == "table") {
var nvp="", keys="", j=0;
while(nvp = SetupWizard.getRowData(j, children[i].tagName, rootnode)) {
var tmp = this.getAddedNestedRows(nvp);
if(tmp.length)
rows = rows.concat(tmp);
j+=1;
}
}
}
}
return rows;
}
this.getCmdsFromXml = function(cmdXml) {
var key = "";
for(key in this.panel) {
var tmp_app_cmd = new Array();
var tmp_int_cmd = new Array();
var tmp_batch_cmd = new Array();
var taskId = this.getTaskObj(key, true);
var rootTaskPanelXml = cmdXml.getElementsByTagName(taskId[1])[0];
var taskPanelXml = null;
if(rootTaskPanelXml) {
taskPanelXml = rootTaskPanelXml.getElementsByTagName(taskId[2]);
} else {
taskPanelXml = cmdXml.getElementsByTagName(taskId[2]);
}
if(taskPanelXml.length) {
for(var k=0; k<taskPanelXml.length; k++) {
var commands = taskPanelXml[k].getElementsByTagName("command");
for(var i=0; i<commands.length; i++) {
var attr_obj = this.findAttrVal("mode", commands[i]);
if(attr_obj[0]) {
var command_mode = parseInt(attr_obj[1]);
if(command_mode == this.BATCH_MODE)
tmp_batch_cmd[tmp_batch_cmd.length] = commands[i];
else if(command_mode == this.INT_MODE)
tmp_int_cmd[tmp_int_cmd.length] = commands[i];
else if(command_mode == this.APP_MODE)
tmp_app_cmd[tmp_app_cmd.length] = commands[i];
}
}
if(tmp_app_cmd.length)
this.appcmd[key] = tmp_app_cmd;
if(tmp_int_cmd.length)
this.intcmd[key] = tmp_int_cmd;
if(tmp_batch_cmd.length)
this.batchcmd[key] = tmp_batch_cmd;
}
}
}
}
this.getCmdNodeBasedOnPanelParent = function(panelNodeName, cNodes, isDelete) {
var r_a = new Array();
for(var i=0; i<cNodes.length; i++) {
if(this.isValidNode(cNodes[i])) {
if(cNodes[i].parentNode.tagName == panelNodeName) {
var cmdAttr = this.findAttrVal("action", cNodes[i]);
if(isDelete) {
if(cmdAttr[0] && cmdAttr[1] == "delete")
r_a.push(cNodes[i]);
} else {
r_a.push(cNodes[i]);
}
}
}
}
return r_a;
}
this.getRowNodes = function(node, key) {
var rows = new Array();
if(node) {
for(var i=0; i<node.length; i++) {
if(node[i].key.match(key) && node[i].node.tagName == "row")
rows = rows.concat(node[i]);
else if(node[i].key.match(key) && node[i].rpnode.tagName == "row")
rows = rows.concat(node[i]);
else {
if(node[i].node.length) {
var tmp = this.getRowNodes(node[i].node, key);
if(tmp.length)
rows = rows.concat(tmp);
}
}
}
}
return rows;
}
this.build = function(mode) {
var build_mode = mode ? mode : this.BATCH_MODE;
var key = "";
var cmd = "";
switch(build_mode) {
case this.BATCH_MODE:
default:
this.cmdObj = new Array();
var lastcmd=[];
for(key in this.batchcmd) {
var cNodes = this.batchcmd[key];
var pNodes = this.panel[key];
var multCmds = new Array();
for(var i=0; i<cNodes.length; i++) {
var nestedAttr = this.findAttrVal("nested", cNodes[i].parentNode);
var pAttr  = this.findAttrVal("multiple", cNodes[i].parentNode);
var rTagname = "";
if((pAttr[0] && pAttr[1] == "yes") || (nestedAttr[0] && nestedAttr[1] == "yes")) {
multCmds = multCmds.concat(cNodes[i]);
} else {
var neededTagNames = this.getAllTagNames(cNodes[i]);
cmd = this.buildSingleCmd(cNodes[i], pNodes, neededTagNames);
if(cmd && cmd.length) {
this.cmdObj = this.cmdObj.concat(cmd);
cmd = "";
}
}
}
if(multCmds.length) {
var rowNodes = this.getRowNodes(pNodes, key);
for(var j=0; j<rowNodes.length; j++) {
cmd = this.buildMultipleCmds(multCmds, rowNodes[j], key);
if(cmd && cmd.length) {
if(cmd[1] == "yes")
lastcmd = lastcmd.concat(cmd[0]);
else {
var oldCmd = this.cmdObj;
for(var i=0;i<cmd.length;i++) {
var isexist = false;
for(var k=0;k<oldCmd.length;k++) {
if(cmd[i] == oldCmd[k]) {
if(this.dups.length>0){
for(var l = 0;l<this.dups.length; l++){
if(cmd[i] == this.dups[l]){
isexist = false;
}else{
isexist = true;
break;
}
}
}
else{
isexist = true;
break;
}
}
}
if(!isexist) {
this.cmdObj = this.cmdObj.concat(cmd[i]);
}
}
}
cmd = "";
}
}
multCmds.length = 0;
}
}
if(lastcmd)
this.cmdObj = this.cmdObj.concat(lastcmd);
break;
case this.INT_MODE:
this.cmdObj = new Array();
for(key in this.intcmd) {
var cNodes = this.getCmdTagByType(this.intcmd[key], "config");
var introws = this.panel[key];
if(introws == null) continue;
for(var i=0; i<introws.length; i++) {
cmd = this.buildMultipleCmds(cNodes, introws[i]);
if(cmd && cmd.length > 0)
this.cmdObj = this.cmdObj.concat(cmd);
}
}
break;
case this.APP_MODE:
this.cmdObj = "";
for(key in this.appcmd) {
var neededTagNames = this.getAllTagNames(this.appcmd[key][0]);
var url_key = "";
for(var j=0; j<neededTagNames.length; j++) {
var value = "";
if(neededTagNames[j] == "name") url_key = "hostname";
else if(neededTagNames[j] == "timezone") url_key = "timezone";
else if(neededTagNames[j] == "admin_pass") url_key = "admin";
else if(neededTagNames[j] == "enable_pass") url_key = "enable";
else if(neededTagNames[j] == "countrycode") url_key = "cc";
else if(neededTagNames[j] == "def_gw") url_key = "dgw";
else if(neededTagNames[j] == "delvalue_vlan1_ipv6") url_key = "delIpv6Vlan1";
else if(neededTagNames[j] == "addvalue_vlan1_ipv6") url_key = "addIpv6Vlan1";
else if(neededTagNames[j] == "dgw_ipv6") url_key = "dgwIpv6";
else if(neededTagNames[j] == "odgw_ipv6") url_key = "odgwIpv6";
var taskId = this.getTaskObj(key);
var tmp_val = SetupWizard.getDataNode(neededTagNames[j]);
if(!isfactoryDefault) {
var tmp_val_attr = this.findAttrVal("flag", tmp_val);
if(tmp_val_attr[0] && tmp_val_attr[1] == "update"){
if(tmp_val.firstChild){
value = tmp_val.firstChild.nodeValue;
}
}
if(tmp_val.nodeName == "odgw_ipv6" && tmp_val.firstChild && tmp_val_attr[1] == "update"){
value = tmp_val.firstChild.nodeValue;
}
} else {
if(tmp_val.firstChild){
value = tmp_val.firstChild.nodeValue;
}
}
if(value.length > 0) {
switch(url_key) {
case "hostname": this.cmdUtil.hostname = value; break;
case "timezone": this.cmdUtil.timezone = value; break;
case "admin": this.cmdUtil.adminPasswd = value; break;
case "enable": this.cmdUtil.enablePasswd = value; break;
case "cc": this.cmdUtil.countrycode = value; break;
case "delIpv6Vlan1":
this.cmdUtil.delIpv6Vlan1 = SetupWizard.getDataValue("delvalue_vlan1_ipv6");
break;
case "addIpv6Vlan1":
this.cmdUtil.addIpv6Vlan1 = SetupWizard.getDataValue("addvalue_vlan1_ipv6");
break;
case "dgw": this.cmdUtil.dgw = value;
this.cmdUtil.odgw = SetupWizard.getDataValue("odef_gw");
break;
case "dgwIpv6": this.cmdUtil.dgwIpv6 = value;
this.cmdUtil.odgwIpv6 = SetupWizard.getDataValue("odgw_ipv6");
break;
case "odgwIpv6":
this.cmdUtil.odgwIpv6 = SetupWizard.getDataValue("odgw_ipv6");
break;
}
}
}
}
break;
}
}
this.authserverfilter = function(row) {
return (row && row['Type'] != 'Radius');
}
this.updateTree = function(tagname, isCustom) {
this.panel = this.getPanel(SDModel.workflowNode, tagname);
this.getCmdsFromXml(this.cXmlDoc);
if(!isCustom) {
for(key in this.intcmd) {
var cNodes = this.getCmdTagByType(this.intcmd[key], "show")[0];
var pNodes = this.panel[key];
var taskId = this.getTaskObj(key, true);
if(taskId[2] != tagname) continue;
var idMapping  = this.getKeyMapping(cNodes);
var cmd = cNodes.getElementsByTagName("cmd");
for(var i=0; i<cmd.length; i++) {
if(cmd[i].hasChildNodes()) {
var xDoc = this.execCmdReturnResult(cmd[i].firstChild.nodeValue);
if(xDoc[0]) {
var obj = this.parseOutput(xDoc[1]);
if(tagname == 'auth_rad_servers') {
var xmlReadyObj = this.getObjByTagnames(obj, idMapping, this.authserverfilter);
} else {
var xmlReadyObj = this.getObjByTagnames(obj, idMapping);
}
SDModel.refreshRowDataValue(taskId[2], xmlReadyObj);
}
}
}
}
} else {
switch(tagname) {
case "roles_policies":
var tmp, tmp2, result, xDoc;
var v6Obj = null, excl_list=new Array();
var obj = new Object();
obj.rights = new Array();
obj.policy = new Array();
obj.service = new Array();
excl_list = excl_list.concat("stateful-dot1x");
xDoc = this.execCmdReturnResult("/screens/cmnutil/getRolePolicy.xml", true);
if(xDoc[0]) {
tmp = xDoc[1].getElementsByTagName("result");
results = new Array();
for(var i=0; i<tmp.length; i++) {
var tAttr = this.findAttrVal("cmd", tmp[i]);
if(tAttr[0])
results[tAttr[1]] = tmp[i].firstChild;
}
}
tmp = this.parseOutput(results["show rights"]);
for(i=0; i<tmp.rows.length; i++) {
if(tmp.rows[i]["Type"] == "User") {
if(tmp.rows[i]["Name"] == "default-vpn-role" ||
tmp.rows[i]["Name"] == "voice") continue;
obj.rights[tmp.rows[i]["Name"]] = new Array();
obj.rights[tmp.rows[i]["Name"]]["Type"] = tmp.rows[i]["Type"];
}
}
for(keys in obj.rights) {
var type = obj.rights[keys]["Type"];
tmp2 = this.parseOutput(results["show rights "+keys],'rights');
obj.rights[keys] = tmp2;
obj.rights[keys]["Type"] = type;
}
v6Obj = this.parseOutput(results["show ip access-list brief ipv6"]);
for(var v6i=0; v6i<v6Obj.rows.length; v6i++) {
if(v6Obj.rows[v6i]["Type"] == "session(6)"){
excl_list = excl_list.concat(v6Obj.rows[v6i]["Name"]);
}
}
tmp = this.parseOutput(results["show ip access-list brief ipv4"]);
for (var i = 0; i < tmp.rows.length; i++) {
if (tmp.rows[i]["Type"].match("session") == null) {
if (tmp.rows[i]["Type"].match("stateless"))
excl_list = excl_list.concat([tmp.rows[i]["Name"]]);
continue;
}
obj.policy[tmp.rows[i]["Name"]] = new Array();
}
var rXmlReadyObj = this.createRightsStruct(obj.rights, excl_list);
SDModel.refreshRowDataValue("roles", rXmlReadyObj);
for(keys in obj.policy) {
tmp = this.parseOutput(results["show ip access-list "+keys]);
obj.policy[keys] = tmp;
}
var pXmlReadyObj = this.createPolicyStruct(obj.policy);
SDModel.refreshRowDataValue("policies", pXmlReadyObj);
var policies=SDModel.workflowNode.getElementsByTagName("policies")[0];
for(var i=0;i<policies.childNodes.length;i++) {
if(policies.childNodes[i].nodeType != 1) continue;
var policy = policies.childNodes[i];
policy.setAttribute("original", "true");
var policyrules = SetupWizard.getDataNode("policyrules", policy);
for(var j=0;j<policyrules.childNodes.length;j++) {
if(policyrules.childNodes[j].nodeType != 1) continue;
policyrules.childNodes[j].setAttribute("original", "true");
}
}
obj.service = this.parseOutput(results["show netservice"]);
var sXmlReadyObj = this.createServiceStruct(obj.service);
SDModel.refreshRowDataValue("netservices", sXmlReadyObj);
obj.applications = this.parseOutput(results["show dpi application all"]);
var sXmlReadyAppObj = this.createAppStruct(obj.applications);
SDModel.refreshRowDataValue("netapplications", sXmlReadyAppObj);
obj.applicationcategories = this.parseOutput(results["show dpi application category all"]);
var sXmlReadyAppCatObj = this.createAppCatStruct(obj.applicationcategories);
SDModel.refreshRowDataValue("netapplicationcategories", sXmlReadyAppCatObj);
break;
case "time_ranges":
if(isfactoryDefault == true)
break;
var trange_obj = this.isTRangeAdded();
var trXmlReadyObj = this.createTRangeStruct(trange_obj);
SDModel.refreshRowDataValue("timeranges", trXmlReadyObj, true);
break;
case "airWave":
var airWaveIP = "";
var loggingserver = new Array();
var datasrcNode = SDModel.dataXMLDoc.getElementsByTagName("datasrc")[0];
var raw_data = datasrcNode.getElementsByTagName("raw_output");
var airWaveDataNode = SetupWizard.getDataNode('airwavedata');
var snmpDataNode    = SetupWizard.getDataNode('snmpdata');
var syslogDataNode    = SetupWizard.getDataNode('syslogdata');
var ntpDataNode    = SetupWizard.getDataNode('ntpdata');
var snmpData = [];
var ntpData = [];
snmpData['smmp_host'] = "";
var syslogData = [];
var delairWaveDataNodeLen = WebUtil.getChildNodes(airWaveDataNode).length;
if(delairWaveDataNodeLen == 0){
if(raw_data[0]) {
var results = raw_data[0].getElementsByTagName("result");
for(var i=0; i<results.length; i++) {
var res_attr = results[i].attributes;
for(var j=0; j<res_attr.length; j++) {
var attrname = res_attr[j].nodeName;
var attrvalue = res_attr[j].hasChildNodes()?res_attr[j].firstChild.nodeValue:res_attr[j].nodeValue;
if(attrvalue == "show mgmt-servers"){
var arr   = new Array();
arr = WebUtil.parseCliTable( WebUtil.getResult(results[i]));
if(arr[0].rows.length > 0){
for(var aip=0;aip<arr[0].rows.length;aip++){
if(arr[0].rows[aip][0] != 'ALE'){
airWaveIP = arr[0].rows[aip][1];
break;
}
}
var airwaveData     = [];
var airwaveConnectWms     = [];
var connectAirwave  = "";
var airwaveIP = airWaveIP;
airwaveData['airwave_ip'] = airwaveIP;
SetupWizard.setRowDataValue(-1, "airwavedata", airwaveData);
var airwave_existing_data_row = WebUtil.getChildNodes(airWaveDataNode)[0];
airwave_existing_data_row.removeAttribute("flag");
}
}
if(results[i].getAttribute('cmd') == "show snmp trap-hosts"){
var arrSNMP   = new Array();
arrSNMP = WebUtil.parseCliTable( WebUtil.getResult(results[i]));
if(arrSNMP[0].rows.length > 0){
for(var snmp=0; snmp<arrSNMP[0].rows.length;snmp++){
if($.trim(arrSNMP[0].rows[snmp][0]) == airWaveIP){
var snmpData = [];
var snmpHost            = arrSNMP[0].rows[snmp][0];
var snmpVersion         = arrSNMP[0].rows[snmp][1];
var snmpSecurityName    = arrSNMP[0].rows[snmp][2];
var snmpPort            = arrSNMP[0].rows[snmp][3];
var snmpType            = arrSNMP[0].rows[snmp][4];
var snmpTimeout         = arrSNMP[0].rows[snmp][5];
var snmpRetryCount      = arrSNMP[0].rows[snmp][6];
if($.trim(snmpVersion) == 'SNMPv2c'){
snmpVersion = '2c';
snmpData['udp_port']            =  '162';
}
if($.trim(snmpVersion) == 'SNMPv3'){
snmpVersion = '3';
snmpData['time_interval']  =  60;
snmpData['retry_account']  =  3;
snmpData['auth_protocol']  =  'SHA';
snmpData['priv_protocol']  =  'AES';
snmpData['snmp_type']  =  'inform';
snmpData['auth_pass']     =  "*****";
snmpData['privacy_pass']  =  "*****";
snmpData['udp_port']            =  $.trim(snmpPort);
}
snmpData['version']            =  $.trim(snmpVersion);
snmpData['community_string']   =  $.trim(WebUtil.htmlDecode($.trim(snmpSecurityName)));
snmpData['smmp_host']          =  $.trim(snmpHost);
snmpData['non_amp_traps']       =  'enable';
SetupWizard.setRowDataValue(-1, "snmpdata", snmpData);
var syslog_existing_data_row = WebUtil.getChildNodes(snmpDataNode)[0];
syslog_existing_data_row.removeAttribute("flag");
break;
}
}
}
}
if(results[i].getAttribute('cmd') == "show ntp servers brief"){
var arrNTP   = new Array();
if((WebUtil.getChildNodes(WebUtil.getChildNodes(results[i])[0]).length) > 0){
arrNTP = WebUtil.parseCliTable(WebUtil.getResult(results[i]));
var p =1;
var ntpServerIP = (WebUtil.getResult(results[i]).childNodes[0].childNodes[0].nodeValue).split("server ")[1];
ntpData['ntp_server_airwave'] = $.trim(ntpServerIP).split(" ")[0];
SetupWizard.setRowDataValue(-1, "ntpdata", ntpData);
var ntp_existing_data_row = WebUtil.getChildNodes(ntpDataNode)[0];
ntp_existing_data_row.removeAttribute("flag");
}
}
if(results[i].getAttribute('cmd') == "show logging server"){
if((WebUtil.getChildNodes(WebUtil.getChildNodes(results[i])[0]).length) > 0){
var sysLogHost = WebUtil.parseCliTable(WebUtil.getChildNodes(results[i])[0])[0].rows;
var childSysLog = WebUtil.getChildNodes(results[i])[0];
tables=childSysLog.childNodes;
var logServer="";
var hasTable=false;
for(var sl=0; sl<tables.length; sl++)
{
if (tables[sl].nodeName=="data") {
var serverip = null;
if (tables[sl].firstChild!=null)
serverip=tables[sl].firstChild.nodeValue;
if (serverip!=null && serverip.match(new RegExp("Remote Server:(.*)"))) {
logServer = JsspCore.trim(RegExp.$1);
hasTable=false;
} else if (!hasTable){
var row = new Array();
row["IP Address"]=logServer;
row["Category"]="";
row["Logging Facility"]="";
row["Severity"]="";
}
} else if (tables[sl].nodeName=="t") {
hasTable = true;
rowData = tables[sl].childNodes;
for (var j=1; j<rowData.length; j++) {
var row = new Array();
locfac=rowData[j].childNodes[0].firstChild.nodeValue;
remfac=rowData[j].childNodes[2].firstChild.nodeValue;
severit=rowData[j].childNodes[1].firstChild.nodeValue;
row['logServer']=logServer;
row['locfac']=locfac;
row['remfac']=remfac;
row['severit']=severit;
loggingserver.push(row);
}
}
}
}
}
}
}
if(loggingserver.length>0){
for(var syslog=0;syslog<loggingserver.length;syslog++){
if($.trim(loggingserver[syslog].logServer) == airWaveIP){
var sysIP  = loggingserver[syslog].logServer;
var sysCat = loggingserver[syslog].locfac;
var sysFac = loggingserver[syslog].remfac;
var sysSev = loggingserver[syslog].severit;
syslogData['sys_log']   =  "Enabled";
syslogData['syslogip']  =  sysIP == "" ? " " : sysIP;
syslogData['sys_cat']   =  sysCat == "All" ? " " : " type "+sysCat;
syslogData['sys_fac']   = sysFac == "local1" ? " facility "+sysFac : " facility "+sysFac;
syslogData['sys_sev']   = sysSev == "All" ? " " : " severity "+sysSev;
SetupWizard.setRowDataValue(-1, "syslogdata", syslogData);
var syslog_existing_data_row = WebUtil.getChildNodes(syslogDataNode)[0];
syslog_existing_data_row.removeAttribute("flag");
break;
}
}
}
}
}
break;
}
}
}
this.isInExclList = function(rname, polArray) {
for(var i=0; i<polArray.length; i++) {
if(polArray[i] == rname) return true;
}
return false;
}
this.isTRangeAdded = function() {
var trange_list = {"night-hours":false, "weekend":false,
"working-hours":false};
var trid = 0, trnd = null;
if(!this.updateArr["trange"]) {
var xDoc = this.execCmdReturnResult("show time-range");
if(xDoc[0]) {
var tableNode = xDoc[1].getElementsByTagName("t");
for(var i=0; i<tableNode.length; i++) {
var tnval = "";
var tn = this.findAttrVal("tn", tableNode[i]);
if(tn[0] && (tnval = tn[1].match("Time-Range (.*), (.*)"))) {
trange_list[tnval[1]] = true;
}
}
}
this.updateArr["trange"] = true;
}
return trange_list;
}
this.isRapAclAdded = function(polnames) {
var ix=0; nvp=null;
while(nvp = SetupWizard.getRowDataValue(ix++, "policies")) {
if(this.isInExclList(nvp["policy_name"], polnames) == true) {
return true;
}
}
return false;
}
this.appendRapAclStruct = function() {
var i=0, j=0, pkey="", prkey="", rObj = {"row":(new Array())};
var polrule_tn = new Array("source", "dest", "service", "action", "log",
"mirror", "arm_scanning", "queue", "trange", "blacklist",
"tos", "dot1p", "position");
var pol_tn = {"policy_name":"single", "policyrules":"multiple"};
var polnames = new Array("guest-rap-acl");
if(SetupWizard.deploy == "remote" && !this.isRapAclAdded(polnames)) {
var ruledata =  {"guest-rap-acl":{
0:{"source":"any", "dest":"any", "service":"svc-dhcp", "action":"permit"},
1:{"source":"any", "dest":"any", "service":"any", "action":"route src-nat"}
}};
var pnvp={}, prnvp={}, pnd=null;
for(i=0; i<polnames.length; i++) {
pnvp["policy_name"] = polnames[i];
var pnd = SetupWizard.setRowDataValue(-1, "policies", pnvp);
for(j in ruledata[polnames[i]]) {
var rule = ruledata[polnames[i]][j];
for(prkey=0; prkey < polrule_tn.length; prkey++) {
if(polrule_tn[prkey] == "position") {
rule[polrule_tn[prkey]] = j;
}
prnvp[polrule_tn[prkey]] = rule[polrule_tn[prkey]] ? rule[polrule_tn[prkey]] : " ";
}
SetupWizard.setRowDataValue(-1, "policyrules", prnvp, pnd);
}
}
}
return ;
}
this.createTRangeStruct = function(trange_arr) {
var rObj = new Object();
rObj.row = new Array();
if(!trange_arr["night-hours"]) {
var rLen = rObj.row.length;
rObj.row[rLen] = new Array();
rObj.row[rLen]["trange_name"] = "night-hours";
rObj.row[rLen]["timerangerules"] = new Object();
rObj.row[rLen]["timerangerules"].row = new Array();
var rrLen = rObj.row[rLen]["timerangerules"].row.length;
rObj.row[rLen]["timerangerules"].row[rrLen] = new Array();
rObj.row[rLen]["timerangerules"].row[rrLen]["start_day"] = "weekday";
rObj.row[rLen]["timerangerules"].row[rrLen]["start_time"] = "18:01";
rObj.row[rLen]["timerangerules"].row[rrLen]["end_day"] = "";
rObj.row[rLen]["timerangerules"].row[rrLen]["end_time"] = "23:59";
rrLen = rObj.row[rLen]["timerangerules"].row.length;
rObj.row[rLen]["timerangerules"].row[rrLen] = new Array();
rObj.row[rLen]["timerangerules"].row[rrLen]["start_day"] = "weekday";
rObj.row[rLen]["timerangerules"].row[rrLen]["start_time"] = "00:00";
rObj.row[rLen]["timerangerules"].row[rrLen]["end_day"] = "";
rObj.row[rLen]["timerangerules"].row[rrLen]["end_time"] = "07:59";
}
if(!trange_arr["weekend"]) {
rLen = rObj.row.length;
rObj.row[rLen] = new Array();
rObj.row[rLen]["trange_name"] = "weekend";
rObj.row[rLen]["timerangerules"] = new Object();
rObj.row[rLen]["timerangerules"].row = new Array();
rrLen = rObj.row[rLen]["timerangerules"].row.length;
rObj.row[rLen]["timerangerules"].row[rrLen] = new Array();
rObj.row[rLen]["timerangerules"].row[rrLen]["start_day"] = "weekend";
rObj.row[rLen]["timerangerules"].row[rrLen]["start_time"] = "00:00";
rObj.row[rLen]["timerangerules"].row[rrLen]["end_day"] = "";
rObj.row[rLen]["timerangerules"].row[rrLen]["end_time"] = "23:59";
}
if(!trange_arr["working-hours"]) {
rLen = rObj.row.length;
rObj.row[rLen] = new Array();
rObj.row[rLen]["trange_name"] = "working-hours";
rObj.row[rLen]["timerangerules"] = new Object();
rObj.row[rLen]["timerangerules"].row = new Array();
rrLen = rObj.row[rLen]["timerangerules"].row.length;
rObj.row[rLen]["timerangerules"].row[rrLen] = new Array();
rObj.row[rLen]["timerangerules"].row[rrLen]["start_day"] = "weekday";
rObj.row[rLen]["timerangerules"].row[rrLen]["start_time"] = "08:00";
rObj.row[rLen]["timerangerules"].row[rrLen]["end_day"] = "";
rObj.row[rLen]["timerangerules"].row[rrLen]["end_time"] = "18:00";
}
return rObj;
}
this.createRightsStruct = function(obj, excl_list) {
var rObj = new Object();
rObj.row = new Array();
var keys="";
for(keys in obj) {
var dataArr = obj[keys].data;
var rowArr  = obj[keys].rows;
var rLen = rObj.row.length;
rObj.row[rLen] = new Array();
rObj.row[rLen]["role_name"] = keys;
rObj.row[rLen]["role_type"] = obj[keys]["Type"];
rObj.row[rLen]["role_vlan"] = "";
rObj.row[rLen]["old_role_vlan"] = "";
rObj.row[rLen]["rpolicies"] = new Object();
rObj.row[rLen]["rpolicies"].row = new Array();
if(dataArr) {
for(var i=0; i<dataArr.length; i++) {
if(dataArr[i].match(new RegExp(/Up BW:(.*)[\ ]Down BW:(.*)/))) {
rObj.row[rLen]["bw_contract"] = RegExp.$1+"/"+RegExp.$2;
} else if(dataArr[i].match(new RegExp(/Periodic reauthentication: (.*)/))) {
var tmp = RegExp.$1;
rObj.row[rLen]["reauth_interval"] = (tmp.match("Disabled")) ? 0 : parseInt(tmp);
} else if(dataArr[i].match(new RegExp(/Assigned VLAN = (.*)/))) {
rObj.row[rLen]["role_vlan"] = RegExp.$1;
rObj.row[rLen]["old_role_vlan"] = RegExp.$1;
}else if(dataArr[i].match(new RegExp(/Captive Portal profile = (.*)/))) {
rObj.row[rLen]["cp_profile"] = RegExp.$1;
}
}
}
if(rowArr) {
for(var j=0; j<rowArr.length; j++) {
if(this.isInExclList(rowArr[j]["Name"], excl_list)) continue;
var jKey = "";
var rrLen = rObj.row[rLen]["rpolicies"].row.length;
rObj.row[rLen]["rpolicies"].row[rrLen] = new Array();
for(jKey in rowArr[j]) {
if(jKey == "Position") {
rObj.row[rLen]["rpolicies"].row[rrLen]["position"] = rowArr[j][jKey];
} else if(jKey == "Name") {
rObj.row[rLen]["rpolicies"].row[rrLen]["policy_name"] = rowArr[j][jKey];
}
}
}
}
}
return rObj;
}
this.createPolicyStruct = function(obj) {
var rObj = new Object();
rObj.row = new Array();
var keys="";
for(keys in obj) {
var dataArr = obj[keys].data;
var rowArr  = obj[keys].rows;
var rLen = rObj.row.length;
rObj.row[rLen] = new Array();
rObj.row[rLen]["policy_name"] = keys;
rObj.row[rLen]["policyrules"] = new Object();
rObj.row[rLen]["policyrules"].row = new Array();
if(rowArr) {
for(var i=0; i<rowArr.length; i++) {
var rkeys = "", writeStr="";
var rrLen = rObj.row[rLen]["policyrules"].row.length;
rObj.row[rLen]["policyrules"].row[rrLen] = new Array();
for(rkeys in rowArr[i]) {
if(rkeys == "Priority")
rObj.row[rLen]["policyrules"].row[rrLen]["position"] = rowArr[i][rkeys];
else if(rkeys == "Source")
rObj.row[rLen]["policyrules"].row[rrLen]["source"] = rowArr[i][rkeys];
else if(rkeys == "Destination"){
rObj.row[rLen]["policyrules"].row[rrLen]["dest"] = rowArr[i][rkeys];
if((rowArr[i][rkeys]!="any")&&(rowArr[i][rkeys]!="localip")&&(rowArr[i][rkeys].indexOf("mswitch")!=0))
{
if(!(this.isNetwork(rowArr[i][rkeys])))
rObj.row[rLen]["policyrules"].row[rrLen]["dest"] = "alias " + rObj.row[rLen]["policyrules"].row[rrLen]["dest"]
}
}
else if(rkeys == "Service")
rObj.row[rLen]["policyrules"].row[rrLen]["service"] = rowArr[i][rkeys];
else if(rowArr[i]["Service"] == ' ' && rkeys == "Application")
rObj.row[rLen]["policyrules"].row[rrLen]["service"] = rowArr[i][rkeys];
else if(rkeys == "Action")
rObj.row[rLen]["policyrules"].row[rrLen]["action"] = rowArr[i][rkeys];
else if(rkeys == "Log")
rObj.row[rLen]["policyrules"].row[rrLen]["log"] = rowArr[i][rkeys];
else if(rkeys == "Mirror")
rObj.row[rLen]["policyrules"].row[rrLen]["mirror"] = rowArr[i][rkeys];
else if(rkeys == "Queue") {
rObj.row[rLen]["policyrules"].row[rrLen]["queue"] = rowArr[i][rkeys];
} else if(rkeys == "TimeRange") {
writeStr = (rowArr[i][rkeys].length >0 && rowArr[i][rkeys] != " ") ? "time-range "+rowArr[i][rkeys] : rowArr[i][rkeys];
rObj.row[rLen]["policyrules"].row[rrLen]["trange"] = writeStr;
} else if(rkeys == "Blacklist")
rObj.row[rLen]["policyrules"].row[rrLen]["blacklist"] = rowArr[i][rkeys];
else if(rkeys == "TOS") {
writeStr = (rowArr[i][rkeys].length >0 && rowArr[i][rkeys] != " ") ? "tos "+rowArr[i][rkeys] : rowArr[i][rkeys];
rObj.row[rLen]["policyrules"].row[rrLen]["tos"] = writeStr;
} else if(rkeys == "8021P") {
writeStr = (rowArr[i][rkeys].length >0 && rowArr[i][rkeys] != " ") ? "dot1p-priority "+rowArr[i][rkeys] : rowArr[i][rkeys];
rObj.row[rLen]["policyrules"].row[rrLen]["dot1p"] = writeStr;
}
}
}
}
}
return rObj;
}
this.isNetwork = function(src) {
if(src==null) return false;
var ips=src.split(' ');
var ipv6 = src.split('/');
if(ipv6.length > 1){
var msg = (WebUtil.validateIP(ipv6[0],"v6").length);
if (msg.length>0 || ipv6[1].match(/[0-9]+/) == null)
return false;
}else{
for(d=0;d<ips.length;d++) {
if(ips[d].length==0) continue;
var msg=WebUtil.validateIP(ips[d], "all");
if(msg.length>0) return false;
}
}
return true;
}
this.createServiceStruct = function(obj) {
var rObj = new Object();
rObj.row = new Array();
var keys = "";
var dataArr = obj.data;
var rowArr  = obj.rows;
if(rowArr) {
for(var i=0; i<rowArr.length; i++) {
var iKey = "";
var rLen = rObj.row.length;
rObj.row[rLen] = new Array();
for(iKey in rowArr[i]) {
if(iKey == "Name")
rObj.row[rLen]["name"] = rowArr[i][iKey];
else if(iKey == "Protocol")
rObj.row[rLen]["proto"] = rowArr[i][iKey];
else if(iKey == "Ports")
rObj.row[rLen]["ports"] = rowArr[i][iKey];
else if(iKey == "Type")
rObj.row[rLen]["type"] = rowArr[i][iKey];
}
}
}
return rObj;
}
this.createAppStruct = function(obj) {
var rObj = new Object();
rObj.row = new Array();
var keys = "";
var dataArr = obj.data;
var rowArr  = obj.rows;
if(rowArr) {
for(var i=0; i<rowArr.length; i++) {
var iKey = "";
var rLen = rObj.row.length;
rObj.row[rLen] = new Array();
for(iKey in rowArr[i]) {
if(iKey == "Name")
rObj.row[rLen]["name"] = rowArr[i][iKey];
}
}
}
return rObj;
}
this.createAppCatStruct = function(obj) {
var rObj = new Object();
rObj.row = new Array();
var keys = "";
var dataArr = obj.data;
var rowArr  = obj.rows;
if(rowArr) {
for(var i=0; i<rowArr.length; i++) {
var iKey = "";
var rLen = rObj.row.length;
rObj.row[rLen] = new Array();
for(iKey in rowArr[i]) {
if(iKey == "Name")
rObj.row[rLen]["name"] = rowArr[i][iKey];
}
}
}
return rObj;
}
this.getKeyMapping = function(commands) {
var keymap = new Array();
var tagnames = commands.getElementsByTagName("tagname");
for(var i=0; i<tagnames.length; i++) {
var tagAttr = this.findAttrVal("name", tagnames[i]);
if(tagAttr[0])
keymap[tagnames[i].firstChild.nodeValue] = tagAttr[1];
}
return keymap;
}
this.parseOutput = function(dataNode,type) {
var obj = new Object();
obj.header = new Array();
obj.rows = new Array();
obj.data = new Array();
if(dataNode) {
if(type == 'rights')
var tableNode = dataNode.getElementsByTagName("t")[2];
else
var tableNode = dataNode.getElementsByTagName("t")[0];
var theader = (tableNode) ? tableNode.getElementsByTagName("th") : new Array();
var trows   = (tableNode) ? tableNode.getElementsByTagName("r") : new Array();
var tdata   = dataNode.getElementsByTagName("data");
if(theader[0]) {
for(var i=0; i<theader[0].childNodes.length; i++) {
var hnode = theader[0].childNodes[i];
if(hnode.hasChildNodes()) {
obj.header[obj.header.length] = hnode.firstChild.nodeValue;
}
}
}
if(trows.length) {
for(var j=0; j<trows.length; j++) {
var rnode = trows[j].childNodes;
var rlen  = obj.rows.length;
obj.rows[rlen] = new Array();
for(var k=0; k<rnode.length; k++) {
obj.rows[rlen][obj.header[k]] = rnode[k].hasChildNodes() ?  WebUtil.decodeUiValue(rnode[k].firstChild.nodeValue) : "";
}
}
}
if(tdata.length) {
for(var l=0; l<tdata.length; l++) {
if(tdata[l].hasChildNodes())
obj.data[obj.data.length] = tdata[l].firstChild.nodeValue;
}
}
}
return obj;
}
this.getObjByTagnames = function(data, keymap, filterfn) {
var hkey = "";
var obj = new Object();
var rlen = "";
obj.row = new Array();
for(var i=0; i<data.rows.length; i++) {
rlen = obj.row.length;
var row = data.rows[i];
if(filterfn && filterfn(row)) {
continue;
}
obj.row[rlen] = new Array();
for(hkey in keymap){
obj.row[rlen][keymap[hkey]] = row[hkey];
}
}
return obj;
}
this.getCmdTagByType = function(cmdNodes, cmdType) {
for(var i=0; i<cmdNodes.length; i++) {
var cAttr = this.findAttrVal("type", cmdNodes[i]);
if(cAttr[0] && cAttr[1] == cmdType)
return new Array(cmdNodes[i]);
}
return null;
}
this.isFeatureKeyInstalled = function(cmdNode) {
var flag = false, nvp = "", id = 0;
var keyStrs;var cond = "OR";
var featureKey = cmdNode.getElementsByTagName("feature_key");
if(featureKey[0]) {
var keyStrs = featureKey[0].firstChild.nodeValue.split("|");
if(featureKey[0].firstChild.nodeValue.match("&") != null){
keyStrs = (featureKey[0].firstChild.nodeValue.split("&"));
cond = "AND";flag = true;
}
for (var i=0; i<keyStrs.length; i++) {
var keyStr = keyStrs[i];
var notLicense = (keyStr.match("!"));
_flag = SetupWizard.isLicInstalled((notLicense ? keyStr.replace("!", "") : keyStr));
if(cond == "OR")
flag = flag || ((notLicense)?!_flag:_flag);
else if(cond == "AND")
flag =(flag && ((notLicense)?!_flag:_flag));
}
} else {
flag = true;
}
return flag;
}
this.getRootRowNodes = function(pNodes) {
var node = new Array();
for(var i=0; i<pNodes.length; i++) {
var nlen = node.length;
var parentnode = (!pNodes[i].rpnode) ? pNodes[i].parentNode : pNodes[i].rpnode;
node[nlen] = new Object();
node[nlen].node = parentnode;
node[nlen].key  = this.constructKey(parentnode);
node[nlen].rowid = i;
node[nlen].rpnode = parentnode.parentNode;
}
return node;
}
this.enclosevalue = function (val){
var str = WebUtil.decodeUiValue(val);
if (str.match(/\"/))
str='\''+str+ '\'';
else
str="\""+str+ "\"";
return str;
}
this.buildSingleCmd = function(cNodes, pNodes, nTagnames, isMult, isMNested, brObj) {
var pattern = "";
var tmp_cmd = new Array();
var spcase  = this.findAttrVal("spcase", cNodes.parentNode);
var cmds = cNodes.getElementsByTagName("cmd");
var cmdCond = this.isCmdConditioned(cmds);
var tcmd    = "";
var newnode = (isMult) ? pNodes : this.removeRowNodes(pNodes);
var cstmCmd = this.isCustomCmd(cmds, newnode);
if(cstmCmd[0] == true) {
var funcPtr = eval(cstmCmd[1]);
var customCommands = funcPtr(newnode, cNodes, cmds, cmdCond);
return customCommands;
}
if(cmdCond[0]) {
var node;
var isclvl = this.findAttrVal("clvl",cmds[0]);
node = (isMNested)?this.getRootRowNodes(pNodes):newnode;
if( isclvl[1]== 'yes')
node = pNodes;
tcmd = this.setConditionedCmd(cmds, cmdCond[1],node, false, brObj, (spcase[0]?newnode:null));
} else {
tcmd = cmds[0].hasChildNodes() ? cmds[0].firstChild.nodeValue : "";
}
var wipsAttr = this.findAttrVal("type", cNodes);
if(wipsAttr[0] && wipsAttr[1] == "CustomWips") {
var customCommands = this.buildWipsCustomCommands(cNodes, pNodes, nTagnames);
return customCommands;
}
var tmp_cmdbuf= new Array();
tmp_cmdbuf[tmp_cmdbuf.length] = tcmd;
if(this.isFeatureKeyInstalled(cNodes)) {
for(var b=0; b<nTagnames.length; b++) {
var tagval="", refval = new Array(false), tagsrc = new Array(false);
refval = this.isTagRefVal(nTagnames[b], cNodes, ((isMNested)?this.getRootRowNodes(pNodes):pNodes));
var isClvl = this.isCurrLevelOnly(nTagnames[b], cNodes);
if(refval[0]) {
tagval = this.findTagVal(refval[1]+"_"+nTagnames[b], newnode, isMNested, brObj, isClvl[0], true);
} else {
tagval = this.findTagVal(nTagnames[b], newnode, isMNested, brObj, isClvl[0], true);
}
tagsrc = this.getTagValBySrc(nTagnames[b], cNodes, this.getRootRowNodes(pNodes));
if(tagsrc[0] == true) {
tagval = tagsrc[1];
}
var isOpt = this.isTagOpt(nTagnames[b], cNodes);
var isFeatured = this.isTagFeatured(nTagnames[b], cNodes);
var isTagMult = this.isTagMultiple(nTagnames[b], cNodes);
if (tagval.constructor.toString().indexOf("String") == -1) {
var t1cmdlist = new Array();
for (var j=0; j<tmp_cmdbuf.length; j++) {
for (var k=0; k<tagval.length; k++) {
var isTagReferenced = this.isTagReferenced(nTagnames[b], cNodes, tagval[k]);
var val = "";
if(isTagReferenced[1] == "" && isTagReferenced[0] == false)
continue;
var t1cmd = tmp_cmdbuf[j];
if(t1cmd.length && t1cmd.indexOf("whitelist-db rap add") >= 0 && tagval[k] == "" && nTagnames[b] == "apgroup") {
t1cmd = "";
}
if(isTagMult[0] && eval(isTagMult[1])) {
var tagval_array = tagval[k].split(isTagMult[2]);
for(var ta=0; ta<tagval_array.length; ta++) {
var pattern = "<"+nTagnames[b]+">";
if(t1cmd.length && tagval_array[ta] != "unknown" && tagval_array[ta] != "" ) {
var t1cmdi = t1cmd.replace(new RegExp(pattern, "g"), escape(tagval_array[ta]));
t1cmdlist[t1cmdlist.length] = t1cmdi;
}
}
} else {
if(isOpt[0] && isOpt[1] == "true")
tagval[k] = (tagval[k]=="unknown")?"":tagval[k];
if(isFeatured && isFeatured[0]) {
var isFeatureFlag = SetupWizard.isLicInstalled(isFeatured[1]);
if(!isFeatureFlag)
tagval[k] = "";
}
if(isTagReferenced[0]) {
tagval[k] = isTagReferenced[1];
}
var pattern = "<"+nTagnames[b]+">";
if(t1cmd.length && t1cmd.indexOf("whitelist-db rap ") >= 0 && tagval[k] == "" && nTagnames[b] == "user_name") {
t1cmd = t1cmd.replace(" full-name \"<user_name>\"", "");
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("whitelist-db rap ") >= 0 && tagval[k] == "" && nTagnames[b] == "description") {
t1cmd = t1cmd.replace(" description \"<description>\"", "");
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("whitelist-db rap ") >= 0 && tagval[k] == "" && nTagnames[b] == "ap_name") {
t1cmd = t1cmd.replace(" ap-name \"<ap_name>\"", "");
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("ids ap-classification-rule") >= 0 && tagval[k] == "") {
if(t1cmd.indexOf("discovered-ap-cnt") >= 0 || t1cmd.indexOf("snr-min") >= 0 || t1cmd.indexOf("snr-max") >= 0)
t1cmd = "";
}
else if(t1cmd.length && t1cmd.indexOf("trange") >= 0 && tagval[k] != ""  && nTagnames[b] == "trange"){
if(tagval[k].split('time-range ')[1])
t1cmd = t1cmd.replace("<trange>","time-range "+tagval[k].split('time-range ')[1]);
else
t1cmd = t1cmd.replace("<trange>","time-range "+tagval[k]);
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("tos") >= 0 && tagval[k] != ""  && nTagnames[b] == "tos"){
if(tagval[k].split('tos ')[1])
t1cmd = t1cmd.replace("<tos>","tos "+tagval[k].split('tos ')[1]);
else
t1cmd = t1cmd.replace("<tos>","tos "+tagval[k]);
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("dot1p") >= 0 && tagval[k] != ""  && nTagnames[b] == "dot1p"){
if(tagval[k].split('dot1p-priority ')[1])
t1cmd = t1cmd.replace("<dot1p>","dot1p-priority "+tagval[k].split('dot1p-priority ')[1]);
else
t1cmd = t1cmd.replace("<dot1p>","dot1p-priority "+tagval[k]);
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("snmp-server host") >= 0 && tagval[k] == ""  && nTagnames[b] == "udpport" && task === "config_rnprofile"){
t1cmd = t1cmd.replace("udp-port <udpport>","");
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("snmp-server host") >= 0 && tagval[k] == ""  && nTagnames[b] == "retrycount" && task === "config_rnprofile"){
t1cmd = t1cmd.replace("retrycount <retrycount>","");
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("snmp-server host") >= 0 && tagval[k] == ""  && nTagnames[b] == "interval" && task === "config_rnprofile"){
t1cmd = t1cmd.replace("interval <interval>","");
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("snmp-server host") >= 0 && tagval[k] == ""  && nTagnames[b] == "type" && task === "config_rnprofile"){
t1cmd = t1cmd.replace("<type>","");
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("snmp-server host") >= 0 && tagval[k] == ""  && nTagnames[b] == "engineid" && task === "config_rnprofile"){
t1cmd = t1cmd.replace("engine-id <engineid>","");
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("snmp-server user") >= 0 && tagval[k] == ""  && nTagnames[b] == "authProtocol" && task === "config_rnprofile"){
t1cmd = t1cmd.replace("auth-prot <authProtocol>","");
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("snmp-server user") >= 0 && tagval[k] == ""  && nTagnames[b] == "snmppass" && task === "config_rnprofile"){
t1cmd = t1cmd.replace("<snmppass>","");
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("snmp-server user") >= 0 && tagval[k] == ""  && nTagnames[b] == "privProtocol" && task === "config_rnprofile"){
t1cmd = t1cmd.replace("priv-prot <privProtocol>","");
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && t1cmd.indexOf("snmp-server user") >= 0 && tagval[k] == ""  && nTagnames[b] == "passwordPriv" && task === "config_rnprofile"){
t1cmd = t1cmd.replace("<passwordPriv>","");
t1cmdlist[t1cmdlist.length] = t1cmd;
}
else if(t1cmd.length && tagval[k] != "unknown") {
var quot1 = t1cmd.indexOf(pattern) - 1;
var quot2 = (quot1+pattern.length) + 1;
if (t1cmd.charAt(quot1) == '"' && t1cmd.charAt(quot2) == '"'){
pattern = "\"" + pattern + "\"";
val = this.enclosevalue(tagval[k]);
}else
val = tagval[k];
if(pattern == "<key>" && t1cmd.match("license add")){
t1cmd = t1cmd.replace(new RegExp(pattern, "g"), escape(val));
}else
t1cmd = t1cmd.replace(new RegExp(pattern, "g"),encodeURIComponent(val));
t1cmdlist[t1cmdlist.length] = t1cmd;
}
}
}
}
tmp_cmdbuf.length=0;
tmp_cmdbuf = tmp_cmdbuf.concat(t1cmdlist);
} else {
if(isTagMult[0] && eval(isTagMult[1])) {
var tagval_array = tagval.split(isTagMult[2]);
for(var ta=0; ta<tagval_array.length; ta++) {
var pattern = "<"+nTagnames[b]+">";
if(tcmd.length && tagval_array[ta] != "unknown" && tagval_array[ta]!="") {
var t1cmdi = tcmd.replace(new RegExp(pattern, "g"), escape(tagval_array[ta]));
tmp_cmdbuf[tmp_cmdbuf.length]=t1cmdi;
}
}
} else {
if(isOpt[0] && isOpt[1] == "true")
tagval = (tagval=="unknown")?"":tagval;
if(isFeatured && isFeatured[0]) {
var isFeatureFlag = SetupWizard.isLicInstalled(isFeatured[1]);
if(!isFeatureFlag)
tagval = "";
}
var pattern = "<"+nTagnames[b]+">";
for (var j=0; j<tmp_cmdbuf.length; j++) {
var tcmd = tmp_cmdbuf[j];
if(tcmd.length && tagval != "unknown"){
var quot1 = tcmd.indexOf(pattern) - 1;
var quot2 = (quot1+pattern.length) + 1;
if (tcmd.charAt(quot1) == '"' && tcmd.charAt(quot2) == '"'){
pattern = "\"" + pattern + "\"";
val = this.enclosevalue(tagval);
}else
val = tagval;
if(pattern == "<default_role>"){
tcmd = tcmd.replace(new RegExp(pattern, "g"),encodeURIComponent(val));
}else{
tcmd = tcmd.replace(new RegExp(pattern, "g"), escape(val));
}
var tagArr = ['spanningTree','rnmode','forward_time','forward_time_del','hello_time','hello_time_del','maxage','maxage_del','priority','priority_del','controller_ip','controller_ip_del','domain_name_server','domain_name_server_del'];
if($.inArray(pattern.replace('<',"").replace(">",""), tagArr) != -1){
var actTag = pattern.replace('<',"").replace(">","");
if(!SetupWizard.getDataNode(actTag).getAttribute('flag')){
tcmd = "";
}
}
}
tmp_cmdbuf[j]=tcmd;
}
}
}
}
for (var m=0; m<tmp_cmdbuf.length; m++) {
var tcmd = tmp_cmdbuf[m];
var mr=null;
var dupflag=false;
if(tcmd.length && tcmd.indexOf("<") == -1 && tcmd.indexOf(">") == -1)
tmp_cmd[tmp_cmd.length] = tcmd;
}
}
return tmp_cmd;
}
this.buildMultipleCmds = function(cmdNodes, rowNode, ckey) {
var tmcmd = new Array();
var execlater = this.findAttrVal("execlater", rowNode.node);
if (rowNode.node.length) {
var latercmd= [];
for (var i=0; i<rowNode.node.length; i++) {
var cmds = this.buildMultipleCmds(cmdNodes, rowNode.node[i], ckey);
if (cmds && cmds.length>0) {
if(cmds[1] == "yes")
latercmd.push(cmds[0]);
else
tmcmd = tmcmd.concat(cmds);
}
}
if(latercmd)
tmcmd = tmcmd.concat(latercmd);
return tmcmd;
}
var rowAttr = this.findAttrVal("flag", rowNode.node);
if(rowAttr[0] && rowAttr[1] == "add") {
for(var i=0; i<cmdNodes.length; i++) {
var cmd = "";
var neededTagnames = this.getAllTagNames(cmdNodes[i]);
var brAttr = this.isCmdBranched(cmdNodes[i], new Array(rowNode));
var cmdKey = this.constructKey(cmdNodes[i]).replace("-command", "");
var pCmdAttr = this.findAttrVal("multiple", cmdNodes[i].parentNode);
var nCmdAttr = this.findAttrVal("mnested", cmdNodes[i].parentNode);
var cmdAttr = this.findAttrVal("action", cmdNodes[i]);
if(cmdAttr[0] && ( cmdAttr[1] == "delete" || cmdAttr[1] == "update"))
continue;
if(pCmdAttr[0] && pCmdAttr[1] == "yes" && nCmdAttr[0] && nCmdAttr[1] == "yes") {
var nvp="", j=0;
var tmpCmd = new Array();
cmd = new Array();
if (rowNode.rpnode.tagName == cmdNodes[i].parentNode.tagName) {
tmpCmd = this.buildSingleCmd(cmdNodes[i], new Array(rowNode), neededTagnames, true, true);
if(tmpCmd.length)
cmd = cmd.concat(tmpCmd);
} else {
while(nvp=SetupWizard.getRowData(j, cmdNodes[i].parentNode.tagName, rowNode.node)) {
var tmp = new Array();
var tlen = tmp.length;
tmp[tlen] = new Object();
tmp[tlen].node = nvp;
tmp[tlen].key  = this.constructKey(nvp);
tmp[tlen].rpnode = rowNode.node;
tmp[tlen].rowid  = j;
j+=1;
tmpCmd = this.buildSingleCmd(cmdNodes[i], tmp, neededTagnames, true, true);
if(tmpCmd.length)
cmd = cmd.concat(tmpCmd);
}
}
}
else if(brAttr[0] && this.isCorrectBranchedCmd(cmdNodes[i], brAttr[1], brAttr[2])) {
cmd = this.buildSingleCmd(cmdNodes[i], new Array(rowNode), neededTagnames, true, null, brAttr);
} else if(!brAttr[0]) {
cmd = this.buildSingleCmd(cmdNodes[i], new Array(rowNode), neededTagnames, true);
}
if(cmd && cmd.length){
tmcmd = tmcmd.concat(cmd);
if(execlater[0] == true)
tmcmd = tmcmd.concat(execlater[1]);
}
}
} else if(rowAttr[0] && rowAttr[1] == "delete") {
var newRows = this.getAddedNestedRows(rowNode.node);
if(newRows.length) {
for(var l=0; l<newRows.length; l++) {
var flAttr = this.findAttrVal("flag", newRows[l].node);
var commandNodes = this.getCmdNodeBasedOnPanelParent(newRows[l].node.parentNode.tagName, cmdNodes, (flAttr[0] && flAttr[1] == "delete"));
for(var m=0; m<commandNodes.length; m++) {
var nTagnames = this.getAllTagNames(commandNodes[m]);
var mnested = this.findAttrVal("mnested", commandNodes[m].parentNode);
cmd = this.buildSingleCmd(commandNodes[m], new Array(newRows[l]), nTagnames, true, mnested[0]);
if(cmd && cmd.length)
tmcmd = tmcmd.concat(cmd);
}
}
}
} else if(rowAttr[0] && rowAttr[1] == "update") {
var node = rowNode.node;
var a_cmds = this.getAffectedCmds(rowNode, cmdNodes, "update");
for(var i=0; i<a_cmds.length; i++) {
var neededTagnames = this.getAllTagNames(a_cmds[i][0]);
var multAttr = this.findAttrVal("multiple", a_cmds[i][0].parentNode);
var mnestedAttr = this.findAttrVal("mnested", a_cmds[i][0].parentNode);
var dupsVal = this.findAttrVal("dup", a_cmds[i][0].parentNode);
var cmd = this.buildSingleCmd(a_cmds[i][0], new Array(rowNode), neededTagnames, (multAttr[0] && multAttr[1] == "yes"), (mnestedAttr[0] && mnestedAttr[1] == "yes"));
if(dupsVal[0] && dupsVal[1] == "yes"){
this.dups = this.dups.concat(cmd);
}
if(cmd && cmd.length){
tmcmd = tmcmd.concat(cmd);
if(execlater[0] == true)
tmcmd = tmcmd.concat(execlater[1]);
}
}
} else if(!rowAttr[0]) {
var cmd = "";
if((ckey == "config_cmn-roles") || (ckey == "config_cmn-policies")) {
var container = new Array();
var rootNode = rowNode.node;
var childnodes = WebUtil.getChildNodes(rootNode);
for(var cid=0; cid<childnodes.length; cid++) {
var cnodeAttr = this.findAttrVal("type", childnodes[cid]);
var cnvp = "", ccid=0;
if(cnodeAttr[0] && cnodeAttr[1]) {
if(ckey == "config_cmn-roles") {
while(cnvp=SetupWizard.getRowData(ccid, "rpolicies", rootNode)) {
var cnvpAttr = this.findAttrVal("flag", cnvp);
if(cnvpAttr[0]) {
var rowinfo = new Object();
rowinfo.node = cnvp;
rowinfo.rpnode = cnvp.parentNode.parentNode;
rowinfo.flag = cnvpAttr[1];
rowinfo.key  = this.constructKey(cnvp);
rowinfo.cmds = this.getCmdsByKey(rowinfo.key);
container[container.length] = rowinfo;
}
ccid++;
}
} else if(ckey == "config_cmn-policies") {
while(cnvp=SetupWizard.getRowData(ccid, "policyrules", rootNode)) {
var cnvpAttr = this.findAttrVal("flag", cnvp);
if(cnvpAttr[0]) {
var rowinfo = new Object();
rowinfo.node = cnvp;
rowinfo.rpnode = cnvp.parentNode.parentNode;
rowinfo.flag = cnvpAttr[1];
rowinfo.key  = this.constructKey(cnvp);
rowinfo.cmds = this.getCmdsByKey(rowinfo.key);
container[container.length] = rowinfo;
}
ccid++;
}
}
} else if(childnodes[cid].tagName == "role_vlan") {
var affectedCmds = this.getAffectedCmds(rowNode, cmdNodes);
for(var k=0; k<affectedCmds.length; k++) {
if(this.isInExclList(childnodes[cid].tagName, affectedCmds[k][2])) {
var nCmdAttr = this.findAttrVal("mnested", affectedCmds[k][0].parentNode);
var aCmdAttr = this.findAttrVal("action", affectedCmds[k][0]);
if(aCmdAttr[0] && aCmdAttr[1] == "delete") continue;
cmd = this.buildSingleCmd(affectedCmds[k][0], new Array(rowNode), affectedCmds[k][2], true, nCmdAttr[0]);
if(cmd && cmd.length) {
tmcmd = tmcmd.concat(cmd);
}
}
}
}
}
for(var rid=0; rid<container.length; rid++) {
var cmdContainer = WebUtil.getChildNodes(container[rid].cmds);
if(cmdContainer.length) {
for(var rrid=0; rrid<cmdContainer.length; rrid++) {
var cmdNode = cmdContainer[rrid];
var cmdNodeAttr = this.findAttrVal("action", cmdNode);
if(container[rid].flag == "add" || container[rid].flag == "delete") continue;
if(container[rid].flag == "update" && (cmdNodeAttr[0] && cmdNodeAttr[1] == "delete")) continue;
var neededTagnames = this.getAllTagNames(cmdNode);
var cmd = this.buildSingleCmd(cmdNode, new Array(container[rid]), neededTagnames, true, true);
if(cmd && cmd.length)
tmcmd = tmcmd.concat(cmd);
}
}
}
} else {
var affectedCmds = this.getAffectedCmds(rowNode, cmdNodes);
for(var k=0; k<affectedCmds.length; k++) {
var nCmdAttr = this.findAttrVal("mnested", affectedCmds[k][0].parentNode);
var aCmdAttr = this.findAttrVal("action", affectedCmds[k][0]);
if(aCmdAttr[0] && aCmdAttr[1] == "delete") continue;
cmd = this.buildSingleCmd(affectedCmds[k][0], new Array(rowNode), affectedCmds[k][2], true, nCmdAttr[0]);
if(cmd && cmd.length)
tmcmd = tmcmd.concat(cmd);
}
}
var newRows = this.getAddedNestedRows(rowNode.node);
if(newRows.length) {
for(var l=0; l<newRows.length; l++) {
var flAttr = this.findAttrVal("flag", newRows[l].node);
var commandNodes = this.getCmdNodeBasedOnPanelParent(newRows[l].node.parentNode.tagName, cmdNodes, (flAttr[0] && flAttr[1] == "delete"));
for(var p=0; p<commandNodes.length; p++) {
var cmdNodeAttr = this.findAttrVal("action", commandNodes[p]);
if(flAttr[0] && cmdNodeAttr[0] && flAttr[1] != cmdNodeAttr[1]) continue;
var nTagnames = this.getAllTagNames(commandNodes[p]);
cmd = this.buildSingleCmd(commandNodes[p], new Array(newRows[l]), nTagnames, true, true);
if(cmd && cmd.length)
tmcmd = tmcmd.concat(cmd);
}
}
}
}
return tmcmd;
}
this.getCmdsByKey = function(key, lastMappable) {
var keys = key.split("-");
var cmd  = this.cXmlDoc;
for(var i=0; i<keys.length; i++) {
if(keys[i] != "row" && !lastMappable)
cmd = cmd.getElementsByTagName(keys[i])[0];
}
return cmd;
}
this.getXmlByKey = function(key, node) {
var keys = key.split("-");
var xmlNode = node;
for(var i=0; i<keys.length; i++) {
if(keys[i] != "row") {
var temp = xmlNode.getElementsByTagName(keys[i])[0];
if(temp)
xmlNode = temp;
}
}
return xmlNode;
}
this.removeRowNodes = function(inode) {
var rnode = new Array();
for(var i=0; i<inode.length; i++) {
if(inode[i].node.tagName != "row")
rnode = rnode.concat(inode[i]);
}
return rnode;
}
this.isCmdAffected = function(ntags, utags) {
for(var i=0; i<ntags.length; i++) {
for(var j=0; j<utags.length; j++) {
if(ntags[i] == utags[j].tagName)
return true;
}
}
return false;
}
this.getAffectedCmds = function(rowNode, cmdNodes, mode) {
var rownode = rowNode.node;
var affCmds = new Array();
var updatedTags = this.getAllUpdatedTagnames(rownode);
for(var i=0; i<cmdNodes.length; i++) {
if(mode) {
var cmdAttr = this.findAttrVal("action", cmdNodes[i]);
if(cmdAttr[0] && cmdAttr[1] != mode)
continue;
}
var neededTagnames = this.getAllTagNames(cmdNodes[i]);
var cmdKey = this.constructKey(cmdNodes[i]).replace("-command", "").split("-");
var brAttr = this.isCmdBranched(cmdNodes[i], new Array(rowNode));
if(this.isCmdAffected(neededTagnames, updatedTags)) {
var pPanelNode = (rownode.hasChildNodes()?rownode.parentNode.tagName:"");
var pCmdAttr = this.findAttrVal("mnested", cmdNodes[i].parentNode);
var ChPortType = true;
if((cmdNodes[i].parentNode.tagName == "feports" || cmdNodes[i].parentNode.tagName == "geports"))
ChPortType =(rownode.parentNode.parentNode.tagName == cmdNodes[i].parentNode.tagName);
if(((cmdNodes[i].parentNode.tagName == pPanelNode) ||
(!brAttr[0] && cmdKey[cmdKey.length -1] == cmdNodes[i].parentNode.tagName) ||
(pCmdAttr[0] && pCmdAttr[1] == "yes") ||
(brAttr[0] && this.isCorrectBranchedCmd(cmdNodes[i], brAttr[1], brAttr[2])))&&
ChPortType) {
affCmds[affCmds.length] = new Array(cmdNodes[i], updatedTags, neededTagnames);
}
}
}
return affCmds;
}
this.getAllUpdatedTagnames = function(rownode) {
var uchildnodes = new Array();
if (!rownode) {
return uchildnodes;
}
var cnodeAttr = this.findAttrVal("flag", rownode);
if(cnodeAttr[0] && cnodeAttr[1] == "update")
uchildnodes[uchildnodes.length] = rownode;
if(rownode.hasChildNodes()) {
var rchildnode = WebUtil.getChildNodes(rownode);
for(var i=0; i<rchildnode.length; i++) {
var childnode = rchildnode[i];
var ctnodeAttr = this.findAttrVal("type", childnode);
if(ctnodeAttr[0] && ctnodeAttr[1] == "table") {
var nvp="", keys="", j=0;
while(nvp = SetupWizard.getRowData(j, childnode.tagName, childnode.parentNode)) {
var tmp = this.getAllUpdatedTagnames(nvp);
if(tmp.length)
uchildnodes = uchildnodes.concat(tmp);
j+=1;
}
} else {
uchildnodes=uchildnodes.concat(this.getAllUpdatedTagnames(childnode));
}
}
}
return uchildnodes;
}
this.findDataXmlValue = function(nodes, tagname) {
if(nodes.length) {
for(var i=0; i<nodes.length; i++) {
if(nodes[i].tagName == tagname && nodes[i].hasChildNodes())
return new Array(true, nodes[i].firstChild.nodeValue);
}
}
return new Array(false, "Unknown Tagname");
}
this.isTagOpt = function(tagname, cmdNode) {
if(cmdNode.hasChildNodes()) {
var tagnames = cmdNode.getElementsByTagName("tagname");
for(var i=0; i<tagnames.length; i++) {
if(this.isValidNode(tagnames[i])) {
if(tagnames[i].firstChild.nodeValue == tagname) {
var optAttr = this.findAttrVal("optional", tagnames[i]);
return optAttr;
}
}
}
}
}
this.isCurrLevelOnly = function(tagname, cmdNode) {
if(cmdNode.hasChildNodes()) {
var tagnames = cmdNode.getElementsByTagName("tagname");
for(var i=0; i<tagnames.length; i++) {
if(this.isValidNode(tagnames[i])) {
if(tagnames[i].firstChild.nodeValue == tagname) {
var optAttr = this.findAttrVal("clvl", tagnames[i]);
return optAttr;
}
}
}
}
}
this.isTagFeatured = function(tagname, cmdNode) {
if(cmdNode.hasChildNodes()) {
var tagnames = cmdNode.getElementsByTagName("tagname");
for(var i=0; i<tagnames.length; i++) {
if(this.isValidNode(tagnames[i])) {
if(tagnames[i].firstChild.nodeValue == tagname) {
var optAttr = this.findAttrVal("feature_key", tagnames[i]);
return optAttr;
}
}
}
}
}
this.isTagMultiple = function(tagname, cmdNode) {
if(cmdNode.hasChildNodes()) {
var tagnames = cmdNode.getElementsByTagName("tagname");
for(var i=0; i<tagnames.length; i++) {
if(this.isValidNode(tagnames[i])) {
if(tagnames[i].firstChild.nodeValue == tagname) {
var optAttr = this.findAttrVal("multiple", tagnames[i]);
var delAttr = this.findAttrVal("delimiter", tagnames[i]);
if(optAttr[0] && delAttr[0]) {
return new Array(optAttr[0], optAttr[1], delAttr[1]);
} else {
return new Array(optAttr[0], optAttr[1], ",");
}
}
}
}
}
return new Array(false, "");
}
this.isTagRefVal = function(ntag, cmdNode, pNode) {
var refs="", refval="", ntags=cmdNode.getElementsByTagName("tagname");
for(var i=0; i<ntags.length; i++) {
if(ntags[i].firstChild.nodeValue != ntag) continue;
if((refs = ntags[i].getAttribute("refval")) != null) {
if((refval = this.findTagVal(refs, pNode)) == "captive-portal") {
refval = "cp";
}
return new Array(true, refval, pNode);
}
}
return new Array(false);
}
this.isTagReferenced = function(ntag, cmdNode, in_val) {
if(cmdNode.hasChildNodes() && (in_val.length != "" || in_val != "unknown")) {
var ix=0, tagname=null, ntags = cmdNode.getElementsByTagName("tagname");
for(ix=0; ix<ntags.length; ix++) {
tagname = ntags[ix];
if(tagname && tagname.firstChild.nodeValue == ntag) {
var __parent_tag="", __tag_label="", __tag_val="", nvp, i=0;
var __tag_action="";
__parent_tag = tagname.getAttribute("ptag");
__tag_label  = tagname.getAttribute("taglabel");
__tag_val    = tagname.getAttribute("tagval");
__tag_action = tagname.getAttribute("tagaction");
if(__parent_tag == null || __tag_label == null || __tag_val == null) {
return new Array(false);
}
while(nvp=SetupWizard.getRowData(i, __parent_tag)) {
var __row_tag_val="", __ret_tag_val="";
__row_tag_val = SetupWizard.getDataValue(__tag_label, nvp);
__ret_tag_val = SetupWizard.getDataValue(__tag_val, nvp);
__flag_set = SetupWizard.getDataNode(__tag_label, nvp).getAttribute("flag");
if (__flag_set == __tag_action &&  __tag_action != null)
return new Array(true, "")
else if( __tag_action == null && __row_tag_val == in_val && __flag_set != "delete") {
return new Array(true, __ret_tag_val);
}
i++;
}
}
}
}
return new Array(false, "");
}
this.getTagValBySrc = function(ntag, cmdNode, node) {
var i=0, ix=0, ixr=0, cnode=null, nvp=null, cmd_children = WebUtil.getChildNodes(cmdNode);
var tagsrc=null, refsrc=null, refPnode=null, reftaglbl=null, d=null, on=null, nn=null;
var gettag=null;
for(i=0; i<cmd_children.length; i++) {
cnode = cmd_children[i];
if(cnode.tagName == "tagname" && cnode.firstChild.nodeValue == ntag &&
((tagsrc=cnode.getAttribute("tagsrc")) != null)) {
reftaglbl = cnode.getAttribute("taglabel");
gettag = cnode.getAttribute("gettag");
refsrc = SetupWizard.getDataValue(tagsrc, node[0].node);
if (refsrc == "")
refsrc = SetupWizard.getDataValue(tagsrc, node[0].rpnode.parentNode);
refPnode = (cnode.getAttribute("pathtag")).split("-");
for(ix=0; ix<refPnode.length; ix++) {
var tmp=null
if(nn != null) {
on = nn;
nn = SetupWizard.getDataNode(refPnode[ix], on);
if((refPnode.length - 2) <= ix) {
ixr=0;
if(nn.getAttribute("type") == "table") {
while(nn = SetupWizard.getRowData(ixr++, refPnode[ix])) {
d = SetupWizard.getDataValue(reftaglbl, nn);
if(d.length > 0 && d == refsrc) {
return new Array(true, SetupWizard.getDataValue(gettag, nn));
}
}
}
}
} else {
nn = SetupWizard.getDataNode(refPnode[ix]);
}
}
}
}
return new Array(false);
}
this.findAttrVal = function(attrname, aNode) {
var node_attr = aNode.attributes;
if(node_attr && node_attr.length > 0) {
for(var i=0; i<node_attr.length; i++) {
if(node_attr[i].nodeName == attrname)
return new Array(true, (node_attr[i].hasChildNodes()?node_attr[i].firstChild.nodeValue:node_attr[i].nodeValue));
}
}
return new Array(false, "Unknown Attribute Name");
}
this.findTagVal = function(tagname, pNodes, isMNested, brObj, isClvl, allowArray) {
var keys = "";
for(var i=0; i<pNodes.length; i++) {
var node  = pNodes[i];
if((node.node.tagName == 'udpport' || node.node.tagName == 'retrycount' || node.node.tagName == 'interval' || node.node.tagName == 'type' || node.node.tagName == 'engineid' || node.node.tagName == 'authProtocol' || node.node.tagName == 'snmppass' || node.node.tagName == 'privProtocol' || node.node.tagName == 'passwordPriv') && (task === "config_rnprofile")){
var pnode = pNodes[i].rpnode;
}else{
var pnode = pNodes[i].node;
}
var pkey  = pNodes[i].key;
if(pnode && pnode.tagName == tagname) {
return SetupWizard.getDataValue(tagname, pNodes[i].node.parentNode);
} else if(pnode && pnode.tagName == "row") {
var rval = "";
rval = SDModel.getAllDataValue(tagname, pnode);
if(rval == "" && isClvl)
rval = "unknown";
else if(rval == "" && isMNested) {
var curpNode = pNodes[i].rpnode;
while (rval == "" && this.isValidNode(curpNode)) {
rval = SetupWizard.getDataValue(tagname, curpNode);
curpNode = curpNode.parentNode;
}
} else if(rval == "" && brObj) {
rval = SetupWizard.getDataValue(tagname, brObj[2]);
if(rval == "") {
var xmlPnode = this.getXmlByKey(this.constructKey(brObj[2]), brObj[3][0].node);
rval = SetupWizard.getDataValue(tagname, xmlPnode);
}
} else {
rval = (rval.length == 0) ? "unknown" : rval;
if (rval.constructor.toString().indexOf("String") == -1) {
if (!allowArray) {
return rval.toString();
}
}
}
return rval;
} else if(node.length) {
var value = this.findTagVal(tagname, node);
} else if(node.node && node.node.length) {
var value = this.findTagVal(tagname, node.node);
} else {
var rval = "";
var curpNode = node.rpnode;
while (rval == "" && curpNode && this.isValidNode(curpNode)) {
var rnode = SetupWizard.getDataNode(tagname, curpNode);
if (rnode) {
if (rnode.firstChild!=null)
rval = rnode.firstChild.nodeValue;
break;
}
curpNode = curpNode.parentNode;
}
if (rval.length>0)
return rval;
}
}
return "unknown";
}
this.isValidNode = function(node) {
if(node.nodeType != 1)
return false;
else
return true;
}
this.isCmdBranched = function(cNodes, pNodes) {
var parentNode = cNodes.parentNode;
var pAttr = this.findAttrVal("branch", parentNode);
if(pAttr[0]) {
var ntag   = parentNode.getAttribute("ntag");
var ntagVal = this.findTagVal(ntag, pNodes);
var gpNode = parentNode.parentNode;
while (gpNode.parentNode && this.findAttrVal("branch", gpNode)[0]) {
gpNode = gpNode.parentNode;
}
var rNode  = gpNode.getElementsByTagName(ntagVal)[0];
}
return new Array(pAttr[0], ntagVal, rNode, pNodes);
}
this.isCorrectBranchedCmd = function(cmdNode, branchVal, parentNode) {
var pNode = cmdNode.parentNode;
while (pNode.parentNode && this.findAttrVal("branch", pNode.parentNode)[0]) {
pNode = pNode.parentNode;
}
return ((pNode.tagName == branchVal) && (parentNode.tagName == branchVal));
}
this.getRownodes = function(pCmdNode, pNodes) {
var rownodes = new Array();
for(var i=0; i<pNodes.length; i++) {
if(pNodes[i].length && pNodes[i][0]) {
for(var j=0; j<pNodes[i].length; j++) {
if(this.isValidNode(pNodes[i][j]) && pNodes[i][j].tagName == "row")
tmp[tmp.length] = pNodes[i][j];
else
var tmp = this.getRownodes(pCmdNode, pNodes[i][j]);
if(tmp.length)
rownodes = rownodes.concat(tmp);
}
} else {
if(!this.isValidNode(pNodes[i])) continue;
if(pNodes[i].tagName == "row") {
if(pNodes[i].parentNode.tagName == pCmdNode.tagName)
rownodes = rownodes.concat(pNodes[i]);
}
}
}
return rownodes;
}
this.isCmdConditioned = function(cmdNode) {
var obj = new Array();
for(var i=0; i<cmdNode.length; i++) {
var attr_node = cmdNode[i].attributes;
if(attr_node.length == 0) return new Array(false);
ctag = this.findAttrVal("ctag", cmdNode[i]);
cval = this.findAttrVal("cval", cmdNode[i]);
if(ctag[0] && cval[0]) {
var ctagArr = ctag[1].split(",");
var cvalArr = cval[1].split(",");
obj[obj.length] = new cmdOpt(ctagArr[0], cvalArr[0], ctagArr[1], cvalArr[1]);
}
}
if(obj.length > 0) {
return new Array(true, obj);
} else {
return new Array(false, obj);
}
}
this.isCustomCmd = function(cmdNode, dataNode) {
var cmdKey = this.constructKey(cmdNode[0]);
var dataKey = dataNode.length ? this.constructKey(dataNode[0].node) : "";
if(cmdNode.length < 1) {
return new Array(false);
} else if(dataKey.length > 0 && cmdKey.length > 0) {
var cmdKeys = cmdKey.split("-");
var dataKeys = dataKey.split("-");
if((cmdKeys[0]+cmdKeys[1]) != (dataKeys[0]+dataKeys[1])) {
return new Array(false);
}
}
var method=null, obj=null, fPtr=null, funcPtr=null;
method  = this.findAttrVal("method", cmdNode[0]);
fPtr    = this.findAttrVal("funcptr", cmdNode[0]);
obj     = this.findAttrVal("object", cmdNode[0]);
if(method[0] && obj[0] && fPtr[0]) {
if(method[1] == "custom") {
funcPtr = obj[1]+"."+fPtr[1];
return new Array(true, funcPtr, cmdNode[0]);
}
}
return new Array(false);
}
this.setConditionedCmd = function(cmds, cond, pNodes, isRowCmd, brObj, chnode) {
var tagname = "";
var xmlVal1="unknown", xmlVal2="unknown", x1="", x2="";
if(cond.length > 0) {
tagname = (cond[0].ctag1) ? cond[0].ctag1 : null;
}
if(tagname == null)
return "";
for(var i=0; i<cond.length; i++) {
var cmd = (cmds[i].firstChild!=null)?cmds[i].firstChild.nodeValue:"";
xmlVal1="unknown", xmlVal2="unknown", x1="", x2="";
if(cond[i].ctag1 != "" && cond[i].ctag2 != "") {
if(chnode)
xmlVal1  = this.findTagVal(cond[i].ctag1, chnode, null, brObj);
if(xmlVal1 == "unknown")
xmlVal1  = this.findTagVal(cond[i].ctag1, (isRowCmd?pNodes.getElementsByTagName(cond[0].ctag1):pNodes), null, brObj);
if(chnode)
xmlVal2  = this.findTagVal(cond[i].ctag2, chnode, null, brObj);
if(xmlVal2 == "unknown")
xmlVal2  = this.findTagVal(cond[i].ctag2, (isRowCmd?pNodes.getElementsByTagName(cond[0].ctag2):pNodes), null, brObj);
x1 = this.isTagOpt(cond[i].ctag1, cmds[0].parentNode);
x2 = this.isTagOpt(cond[i].ctag2, cmds[0].parentNode);
if(x1 && x1[0] && x2[1] == "true")
xmlVal1 = (xmlVal1 == "unknown") ? "" : xmlVal1;
if(x2 && x2[0] && x2[1] == "true")
xmlVal2 = (xmlVal2 == "unknown") ? "" : xmlVal2;
if(cond[i].cval1 == "x.x.x.x") {
if(WebUtil.validateIP(WebUtil.trimString(xmlVal1)) == "" && cond[i].cval2 == xmlVal2)
return cmd;
} else if(cond[i].cval1 == "integer" && cond[i].cval2 != "integer") {
if(!isNaN(parseInt(xmlVal1)) && cond[i].cval2 == xmlVal2)
return cmd;
} else if(cond[i].cval2 == "x.x.x.x") {
if(WebUtil.validateIP(WebUtil.trimString(xmlVal2)) == "" && cond[i].cval1 == xmlVal1)
return cmd;
} else if(cond[i].cval1 != "integer" && cond[i].cval2 == "integer") {
if(cond[i].cval1 == xmlVal1 && !isNaN(parseInt(xmlVal2)))
return cmd;
} else if(cond[i].cval1 == "integer" && cond[i].cval2 == "integer") {
if(!isNaN(parseInt(xmlVal1)) && !isNaN(parseInt(xmlVal2)))
return cmd;
} else if(cond[i].cval1 == "empty" && cond[i].cval2 == "notempty") {
if(xmlVal1 == "" && xmlVal2.length>0)
return cmd;
} else if(cond[i].cval2 == "notempty"){
if(xmlVal2.length>0)
return cmd;
} else {
if(cond[i].cval1 == xmlVal1 && cond[i].cval2 == xmlVal2)
return cmd;
}
} else {
if(chnode)
xmlVal1  = this.findTagVal(cond[i].ctag1, chnode, null, brObj);
if(xmlVal1 == "unknown")
xmlVal1  = this.findTagVal(cond[i].ctag1, (isRowCmd?pNodes.getElementsByTagName(cond[0].ctag1):pNodes), null, brObj);
switch(cond[i].cval1) {
case "x.x.x.x":
if(WebUtil.validateIP(WebUtil.trimString(xmlVal1)) == "")
return cmd;
break;
case "integer":
if(!isNaN(parseInt(xmlVal1)))
return cmd;
break;
case "notempty":
if(xmlVal1.length>0)
return cmd;
break;
default:
if(cond[i].cval1 === xmlVal1)
return cmd;
break;
}
}
}
return "";
}
this.getAllAvailTagNames = function(node) {
var availTagnames = new Array();
for(var j=0; j<node.length; j++) {
var nodeAttr = this.findAttrVal("flag", node[j]);
var row      = new Array();
if(node[j].hasChildNodes()) {
for(var i=0; i<node[j].childNodes.length; i++) {
if(!this.isValidNode(node[j].childNodes[i])) continue;
var tagname = node[j].childNodes[i].tagName;
var tagval  = node[j].childNodes[i].firstChild.nodeValue;
row[row.length] = new tagNameVal(tagname, tagval);
}
}
if(row.length)
availTagnames = availTagnames.concat(row);
}
return availTagnames;
}
this.getAllTagNames = function(nodes, tagid) {
if(!tagid) tagid = "tagname";
var tagnames = new Array();
for(var i=0; i<nodes.childNodes.length; i++) {
if(!this.isValidNode(nodes.childNodes[i]) ||
nodes.childNodes[i].tagName.toLowerCase() != tagid) continue;
tagnames[tagnames.length] = nodes.childNodes[i].hasChildNodes() ? nodes.childNodes[i].firstChild.nodeValue : "";
}
return tagnames;
}
this.getTaskObj = function(str, isAll) {
var keyArr = str.match(new RegExp(/(.*)\-(.*)/));
if(!isAll)
return keyArr[2];
else
return keyArr;
}
this.show = function(id) {
var key;
var vm = document.getElementById(id);
var buf = "";
buf = "<pre><table border='1'><tbody>";
for(var i=0; i<this.cmdObj.length; i++) {
buf += "<tr><td>"+this.cmdObj[i]+"</td></tr>";
}
if(this.cmdObj.length == 0)
buf += "<tr><td colspan='2'>No Command is constructed!!</td></tr>";
buf += "</tbody></table></pre>";
vm.innerHTML = buf;
vm.style.display = "block";
}
this.execCmdReturnResult = function(cmd, rAll) {
var xDoc = "";
WebUtil.xmlRpc = JsxwXmlRpc.createXMLHttpRequest();
if(rAll) {
xDoc = WebUtil.execXml(cmd);
} else {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
}
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var error = "";
if((error = WebUtil.isError(dataNode))) {
return new Array(false, error);
}
return new Array(true, ((rAll)?xDoc:dataNode));
}
this.isErrorAllowed = function(msg) {
var flag = false;
var allowableErrorMsg = new Array();
allowableErrorMsg[allowableErrorMsg.length] = "This configuration change requires a reboot. PLEASE SAVE THE CONFIGURATION AND REBOOT";
allowableErrorMsg[allowableErrorMsg.length] = "Please reload the switch for the new service key to take effect";
allowableErrorMsg[allowableErrorMsg.length] = "The limit for (.*) has been constrained to the platform limit";
allowableErrorMsg[allowableErrorMsg.length] = "Limits updated.";
for(var i=0; i<allowableErrorMsg.length; i++) {
if(msg.match(allowableErrorMsg[i])) {
flag = true; break;
}
}
return flag;
}
this.execCmd = function(mode) {
var error = new Array();
switch(mode) {
case this.BATCH_MODE:
default:
var cmdArgs = "";
for(var cmdi=0; cmdi<this.cmdObj.length; cmdi++) {
if(this.cmdObj[cmdi].match("interface vlan 1 ip address")) {
this.cmdUtil.vlan1 = this.cmdObj[cmdi];
continue;
} else if(this.cmdObj[cmdi].match("clock set") && !isfactoryDefault) {
this.cmdUtil.setClock = this.cmdObj[cmdi];
continue;
} else if(this.cmdObj[cmdi].match("vlan 1 (.*)")) {
if(!(this.cmdObj[cmdi].indexOf("ip helper-address") > 0 || this.cmdObj[cmdi].indexOf("ip nat inside") > 0))
continue;
} else if(this.cmdObj[cmdi].match("interface (.*) switchport trunk allowed vlan (.*)")) {
if(this.cmdUtil.trunkVlan.length > 0) {
this.cmdUtil.trunkVlan += ";";
}
this.cmdUtil.trunkVlan += this.cmdObj[cmdi];
continue;
} else if(this.cmdObj[cmdi].match("wlan ssid-profile (.*)")
&& this.isLocal == 0) {
this.isLocal = 1;
} else if(this.hwModel == "Aruba200" &&
(this.cmdObj[cmdi].match("interface (.*) poe") ||
this.cmdObj[cmdi].match("interface (.*) no poe"))) {
continue;
}
if(cmdArgs.length > 0) cmdArgs += ",";
cmdArgs += this.cmdObj[cmdi];
}
this.cmdUtil.cmds = cmdArgs;
break;
case this.INT_MODE:
WebUtil.xmlRpc = JsxwXmlRpc.createXMLHttpRequest();
for(var i=0; i<this.cmdObj.length; i++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+WebUtil.fixpasswdCMD(this.cmdObj[i]));
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var emsg = "";
if((emsg = WebUtil.isError(dataNode))) {
var cmsg = emsg.replace("\n", "");
if(isfactoryDefault == false || !this.isErrorAllowed(cmsg)) {
error.push(emsg);
break;
}
}
}
break;
case this.APP_MODE:
var task = this.query.getValue("task");
if(isfactoryDefault == true) {
this.cmdUtil.appcmd = "yes";
} else {
if((task != null) && (task == "config_controller")) {
this.cmdUtil.appcmd = "yes";
} else {
this.cmdUtil.appcmd = "no";
}
}
break;
case this.RESTART_PROF_MGR:
if(isfactoryDefault == false)return;
var cc_res = (SetupWizard.getDataSrcNode("cc_restricted")).firstChild.nodeValue;
var countrycode = SetupWizard.getDataValue("countrycode");
if(cc_res == "false") {
WebUtil.xmlRpc = JsxwXmlRpc.createXMLHttpRequest();
var xDoc = WebUtil.execXml(this.restartProfMgr+"?cc="+countrycode);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var emsg = "";
if((emsg = WebUtil.isError(dataNode))) {
error.push(emsg);
break;
}
}
break;
}
return error;
}
this.cmdReturn = function(isView) {
var i=0, str="";
this.checkProfileNames(SDModel.workflowNode);
this.panel = this.getPanel(SDModel.workflowNode);
this.getCmdsFromXml(this.cXmlDoc);
this.build();
var exec_cmd = (SetupWizard.cmd_counter)?SetupWizard.cmd_counter:this.cmdObj.length;
for(i=0; i<exec_cmd; i++) {
if(str.length > 0) str += "<br />";
str += (isView) ? "["+i+"]: " : "";
if(task === 'config_rnprofile'){
if(this.cmdObj[i].indexOf('mgmt-user') != -1){
var lastSplitResult = this.cmdObj[i].split(" ");
var pass =  lastSplitResult[lastSplitResult.length-1];
this.cmdObj[i] = this.cmdObj[i].replace(pass,"******");
}
if(this.cmdObj[i].indexOf('mobility-manager') != -1){
var mmspassre 	= /user\s(.+?)(?=\s)(.+?)(?=\s)/;
var MMS_snmppass 	= this.cmdObj[i].match(new RegExp(mmspassre))!= null ? $.trim(this.cmdObj[i].match(new RegExp(mmspassre))[2]) : "";
if(MMS_snmppass != "")
this.cmdObj[i] = this.cmdObj[i].replace(MMS_snmppass,"******");
else
this.cmdObj[i] = this.cmdObj[i];
}
}
str += unescape(this.cmdObj[i]);
}
return str;
}
this.send = function() {
var error  = new Array();
this.mCmds = new Array();
this.checkProfileNames(SDModel.workflowNode);
this.panel = this.getPanel(SDModel.workflowNode);
this.getCmdsFromXml(this.cXmlDoc);
this.execCmd(this.RESTART_PROF_MGR);
this.build();
error = this.execCmd();
this.build(this.APP_MODE);
this.execCmd(this.APP_MODE);
this.cmdUtil.showForm("cmd-div");
this.cmdUtil.submitForm("SetupWizard.postSubmitHandler");
if(error.length) return new Array(false, error);
else return new Array(true);
}
this.checkProfileNames = function(workXml) {
this.checkWiredlanProfileNames(workXml);
this.checkWlanProfileNames(workXml);
this.checkAPgroupProfileNames(workXml);
}
this.getApGroupObj = function() {
var vals = {}, apDoc=null, grpname="", apcDoc=null, ix=0;
while(apDoc = SetupWizard.getRowData(ix++, "apgroups", SDModel.datasrcNode)) {
apcDoc = this.parseOutput(SetupWizard.getDataNode("details", apDoc));
grpname = SetupWizard.getDataValue("name", apDoc);
if(!vals[grpname]) {
vals[grpname] = apcDoc.rows;
}
}
return vals;
}
this.setGlobalWiredProfile = function(nd, workXml) {
if(SetupWizard.deploy != "remote") return;
if(!isfactoryDefault) return;
if(this.globalWiredEnable) return;
var method = SetupWizard.getDataValue("method", nd);
if(method != "dot1x")  return;
try {
var aaa_prof=null, elt=null, gwp=null;
aaa_prof = SetupWizard.getDataValue("aaa_prof", nd);
elt = SetupWizard.getDataNode("config_apgroup", workXml);
gwp = SetupWizard.getDataNode("global_wired_profile", elt);
SetupWizard.setDataValue("global_wired_enable", "true", gwp);
SetupWizard.setDataValue("global_aaa_prof", aaa_prof, gwp);
this.globalWiredEnable = true;
} catch(e) {
alert("Error setting Global Wired Profile: "+e);
}
return;
}
this.getProfileObjKeyByEssid = function(essid, grpobj) {
if(grpobj == null) return {};
var obj={}, rows="", key="", ix=0;
for(key in grpobj) {
rows = grpobj[key];
for(ix=0; ix<rows.length; ix++) {
if(rows[ix]["essid"] == essid) {
return {"idx":ix, "key":key};
}
}
}
return {"idx":-1, "key":""};
}
this.getPopProfs = function(x, grpobj) {
var nvp=null, obj=null;
obj = grpobj[x["key"]][x["idx"]];
nvp = {
"vap_prof":obj["virtual_ap"],
"ssid_prof":obj["ssid_prof"],
"aaa_prof":obj["aaa_prof"],
"htssid_prof":obj["ht_ssid_prof"],
"dot1x_prof":obj["dot1x_auth_profile"]
}
return nvp;
}
this.checkWiredlanProfileNames = function(workXml) {
var i, j, k, cwiredlans=null;
var wchild = {"portcfgs":"portcfgid", "basiccfgs":"basiccfgid"};
if((elt = SetupWizard.getDataNode("config_wiredlan", workXml))) {
for(j in wchild) {
var nd=null, wrow=null, profiles=null, profid=null, sprof=null;
var wchildnd = SetupWizard.getDataNode(j, elt);
var wchildnds = WebUtil.getChildNodes(wchildnd);
for(var l=0; l<wchildnds.length; l++) {
nd = SetupWizard.getDataNode("profilenames", wchildnds[l]);
profiles = WebUtil.getChildNodes(nd);
profid = SetupWizard.getDataValue(wchild[j], wchildnds[l]);
for(k=0; k<profiles.length; k++) {
sprof = this.genProfileName(profiles[k].tagName);
if(profiles[k].hasChildNodes()) {
if (profiles[k].firstChild.nodeValue == null ||
profiles[k].firstChild.nodeValue == "" ||
profiles[k].firstChild.nodeValue == "N/A") {
profiles[k].firstChild.nodeValue = sprof;
}
} else {
var telt = SDModel.dataXMLDoc.createTextNode(sprof);
profiles[k].appendChild(telt);
}
}
this.setGlobalWiredProfile(wchildnds[l], workXml);
}
}
var nd=null, pnd=null, pndval="", st_pndval="", nvp=null, pnvp;
var portcfgid="", basiccfgid="";
var udflag=false;
var cnd=null;
j = 0, k = 0;
var g = 0;
var gnvp=null;
var wlanchange=false;
while((pnvp = SetupWizard.getRowData(k++, "wiredlans", elt))!=null) {
i=0;
wlanchange=false;
while(nvp = SetupWizard.getRowData(i++, "selectedports", pnvp)) {
var flagstr=null;
if ((flagstr=nvp.getAttribute("flag"))!=null && flagstr=="add") {
wlanchange=true;
} else {
if (WebUtil.doChildNodes(nvp,
function(node) {
if (node.tagName!="profilenames" && node.getAttribute("flag")!=null)
return false;
else
return true;
} )==null) {
continue;
}
nvp.setAttribute("flag", "update");
wlanchange=true;
}
pnd = WebUtil.getChildNodes(SetupWizard.getDataNode("profilenames", nvp));
if (pnd[0].hasChildNodes() && pnd[0].firstChild.nodeValue == "shutdown") {
pnd[0].firstChild.nodeValue="";
}
for(j=0; j<pnd.length; j++) {
pndval = SetupWizard.getDataValue(pnd[j].tagName, nvp);
portcfgid = SetupWizard.getDataValue("portcfgid", nvp);
basiccfgid = SetupWizard.getDataValue("basiccfgid", nvp);
if(pndval.length > 0) continue;
else if(portcfgid.length == 0 && basiccfgid.length == 0) continue;
st_pndval = this.genProfileName(pnd[j].tagName);
if(pnd[j].hasChildNodes()) {
if (pnd[j].firstChild.nodeValue == null ||
pnd[j].firstChild.nodeValue == "" ||
pnd[j].firstChild.nodeValue == "N/A") {
pnd[j].firstChild.nodeValue = st_pndval;
}
} else {
var telt = SDModel.dataXMLDoc.createTextNode(st_pndval);
pnd[j].appendChild(telt);
}
pnd[j].setAttribute("flag", "update");
}
}
if (wlanchange) {
g=0;
while(gnvp = SetupWizard.getRowData(g++, "apgroups", workXml)) {
if (SetupWizard.getDataValue("wiredlan_name", gnvp)== SetupWizard.getDataValue("wiredid", pnvp) &&  gnvp.getAttribute("flag") != 'add') {
gnvp.setAttribute("flag", "update");
}
}
}
}
}
}
this.checkWlanProfileNames = function(workXml) {
var grpkey="", apgrp_obj = this.getApGroupObj();
var elt = SetupWizard.getDataNode("wlans", workXml)
if (elt) {
var wlans = WebUtil.getChildNodes(elt);
for (var i=0; i<wlans.length; i++) {
var essid=SetupWizard.getDataValue("ssid", wlans[i]);
var profobj = this.getProfileObjKeyByEssid(essid, apgrp_obj);
if(profobj["idx"] >= 0) {
var popProfs = this.getPopProfs(profobj, apgrp_obj);
for(grpkey in popProfs) {
var setval = popProfs[grpkey] == "N/A" ? this.genProfileName(grpkey) : popProfs[grpkey];
SetupWizard.setDataValue(grpkey, setval, wlans[i], false);
}
var cp_profile = SetupWizard.getDataNode("captive_portal", wlans[i]);
var _profiles  = SetupWizard.getDataNode("profilenames", wlans[i]);
var _cp_prof   = SetupWizard.getDataValue("cp_prof", _profiles);
if(SetupWizard.getDataValue("enable", cp_profile) == "true" &&
(_cp_prof == "" || _cp_prof == "N/A")) {
SetupWizard.setDataValue("cp_prof", (essid+"-cp_prof"),
_profiles, false);
}
var srvgrp=SetupWizard.getDataValue("srvgrp", wlans[i]);
if(srvgrp == "N/A" || srvgrp == "") {
var authsrv=null, asnvp=[], aix=0;
authsrv = SetupWizard.getDataNode("authentication_servers", wlans[i]);
while(asnvp = SetupWizard.getRowData(aix++, "servers", authsrv)) {
if(aix >= 1) break;
}
srvgrp = this.genProfileName(essid+"_srvgrp");
SetupWizard.setDataValue("srvgrp", srvgrp, wlans[i], false);
}
} else if (essid) {
var profs = SetupWizard.getDataNode("profilenames", wlans[i]);
var pnames = WebUtil.getChildNodes(profs);
for (var j=0; j<pnames.length; j++) {
var profname = essid;
if (JsspCore.trim(essid) == essid) {
if(pnames[j].tagName =="dot1x_prof"){
profname = this.genProfileName(pnames[j].tagName)
}else if (pnames[j].tagName =="srvgrp"){
profname = this.genProfileName(profname+"_srvgrp");
}else if (pnames[j].tagName!="srvgrp") {
profname += "-"+pnames[j].tagName;
}
} else {
profname = this.genProfileName(pnames[j].tagName);
}
var telt = SDModel.dataXMLDoc.createTextNode(profname);
if (pnames[j].hasChildNodes()) {
if (pnames[j].firstChild.nodeValue==null || pnames[j].firstChild.nodeValue=="" || pnames[j].firstChild.nodeValue=="N/A") {
pnames[j].replaceChild(telt, pnames[j].firstChild);
}
} else {
pnames[j].appendChild(telt);
}
}
}
}
}
}
this.checkAPgroupProfileNames = function(workXml) {
var i=0, apgroups=null, profnames=null, elt=null;
if((elt = SetupWizard.getDataNode("apgroups", workXml))) {
apgroups = WebUtil.getChildNodes(elt);
for(i=0; i<apgroups.length; i++) {
profnames = SetupWizard.getDataNode("profilenames", apgroups[i]);
var j=0, name="", profile = WebUtil.getChildNodes(profnames);
for(j=0; j<profile.length; j++) {
name = this.genProfileName(profile[j].tagName);
var telt = SDModel.dataXMLDoc.createTextNode(name);
if(profile[j].hasChildNodes()) {
if(profile[j].firstChild.nodeValue == null ||
profile[j].firstChild.nodeValue == "N/A") {
profile[j].replaceChild(telt, profile[j].firstChild);
}
} else {
profile[j].appendChild(telt);
}
}
}
}
}
this.genProfileName = function(profname, profid) {
if(profid != null) {
var s_profname = profname+"_"+profid;
if(!this.profileNames[s_profname]) {
this.profileNames[s_profname] = profid;
return s_profname;
}
}
var flag=true, pname="";
while(flag) {
pname = profname+"-"+Util.randomStr.genProfileIdStr(5);
if(!this.profileNames[pname]) {
this.profileNames[pname] = true;
flag = false;
}
}
return pname;
}
this.setProfileName = function(pname) {
this.profileNames[pname] = true;
}
this.rebootNow = function() {
this.cmdUtil.appcmd="yes";
this.cmdUtil.showForm("cmd-div");
this.cmdUtil.submitForm("SetupWizard.postEmptySubmitHandler", 1, 1);
return new Array(true);
}
this.sendCmd = function(tagname) {
this.panel = this.getPanel(SDModel.workflowNode, tagname);
this.getCmdsFromXml(this.cXmlDoc);
this.build(this.INT_MODE);
error = this.execCmd(this.INT_MODE);
return error;
}
this.assocWportProfiles = function(tw_apgroup, t_cmdstr, cmdArrays, cmdCond) {
var i=0, ix=0, k=0, apgroup=null, grp_wiredlans=null, tmp=null;
var j=0, ixr=0, w_wiredlans=null, wiredlans=null, selports=null;
var cmds = new Array(), grpname="", portnum="", wport_prof="", jsobj={};
if(tw_apgroup[0].key.match("wiredlans")) {
w_apgroup = tw_apgroup[0].rpnode;
} else {
w_apgroup = tw_apgroup[0].node;
}
var tmp_cmdstr="";
var tagnd = WebUtil.getChildNodes(t_cmdstr.parentNode);
for(k=0; k<tagnd.length; k++) {
if(tagnd[k].tagName == "tagname") {
tmp = CommandBuilder.findAttrVal("jsobj", tagnd[k]);
if(tmp[0] == true) {
jsobj[tmp[1]] = tagnd[k].firstChild.nodeValue;
}
}
}
apgroup = SetupWizard.getDataNode("config_apgroup");
wiredlans = SetupWizard.getDataNode("config_wiredlan");
jsobj["grpname"] = SetupWizard.getDataValue("grpname", w_apgroup);
i=0;
while(grp_wiredlans = SetupWizard.getRowDataValue(i++, "wiredlans", w_apgroup)) {
ix=0;
while(w_wiredlans = SetupWizard.getRowData(ix, "wiredlans", wiredlans)) {
tmp = SetupWizard.getDataValue("wiredid", w_wiredlans);
if(grp_wiredlans["wiredlan_name"] == tmp) {
ixr = 0;
while(selports = SetupWizard.getRowData(ixr++, "selectedports", w_wiredlans)) {
k=0, portnum="", wport_prof="", tmp_cmdstr="";
jsobj["portnum"] = SetupWizard.getDataValue("portnum", selports);
jsobj["wport_prof"] = SetupWizard.getDataValue("wport_prof", selports);
tmp_cmdstr = CommandBuilder.buildCustomCmd(cmdArrays, jsobj, cmdCond);
if(tmp_cmdstr[0]) {
cmds.push(tmp_cmdstr[1]);
}
}
}
ix++;
}
}
return cmds;
}
this.buildCustomCmd = function(cmdnd, data, cond) {
var cmdstr = "";
if(cond[0]) {
var cval = data[cond[1][0].ctag1];
for(var j=0; j<cond[1].length; j++) {
cmdstr = cmdnd[j].hasChildNodes() ? cmdnd[j].firstChild.nodeValue : null;
if(cond[1][j].cval1 == "" && cval == "") {
break;
} else if(cond[1][j].cval1 == "string" && cval.length > 0) {
break;
}
}
}
if(cmdstr == null) return (false);
var key="", cmd_p = cmdstr;
var p_arr=new Array(), ins_a = cmdstr.split(" ");
for(var i=0; i<ins_a.length; i++) {
if(ins_a[i].match(new RegExp(/<(.*)>/))) {
var val_k = ins_a[i].replace(">", "").replace("<", "").replace(/\"/g, "");
var p = ins_a[i].replace(/\"/g, "");
if(ins_a[i].match("portnum")) {
val_k = "portnum";
p = "<portnum>";
}
cmd_p = cmd_p.replace(new RegExp(p, "g"), data[val_k]);
}
}
if(cmd_p.length && cmd_p.indexOf("<") == -1 && cmd_p.indexOf(">") == -1) {
return new Array(true, cmd_p);
} else {
return new Array(false);
}
}
this.buildWipsCustomCommands = function(cNodes, pNodes, nTagnames) {
var feature_list = null;
var tagval = new Array();
var cmds = new Array();
var SelectedArray = new Array();
for(var b=0; b<nTagnames.length; b++) {
tagval[tagval.length] = this.findTagVal(nTagnames[b], pNodes, true, null, false, true)[0];
}
if(tagval[1])
SelectedArray = tagval[1].split(':');
if(nTagnames[1] == "ID_Infra_list") {
feature_list = WIPS.App.featuresProxy.getFeatureList("infrastructure_detection");
} else if(nTagnames[1] == "Intrusion_Client_details") {
feature_list = WIPS.App.featuresProxy.getFeatureList("client_detection");
} else if(nTagnames[1] == "P_Infra_list") {
feature_list = WIPS.App.featuresProxy.getFeatureList("infrastructure_protection");
} else if(nTagnames[1] == "Protection_Client_details") {
feature_list = WIPS.App.featuresProxy.getFeatureList("client_protection");
} else if(nTagnames[1] == "a_channel") {
for(var j=0; j<SelectedArray.length; j++) {
cmds[cmds.length] = "ids unauthorized-device-profile '" + tagval[0] + "' cfg-valid-11a-channel " + SelectedArray[j];
}
return cmds;
} else if(nTagnames[1] == "g_channel") {
for(var j=0; j<SelectedArray.length; j++) {
cmds[cmds.length] = "ids unauthorized-device-profile '" + tagval[0] + "' cfg-valid-11g-channel " + SelectedArray[j];
}
return cmds;
}
for(var i=0; i<feature_list.length; i++) {
var b_found = false;
for(var j=0; j<SelectedArray.length; j++) {
if(feature_list[i].value == SelectedArray[j]) {
cmds[cmds.length] = "ids " + feature_list[i].feature + " '" + tagval[0] + "' " + feature_list[i].value;
b_found = true;
break;
}
}
if(!b_found && feature_list[i].display_str != "")
cmds[cmds.length] = "ids " + feature_list[i].feature + " '" + tagval[0] + "' no " + feature_list[i].value;
}
return cmds;
}
}
var CommandBuilder = new command_builder();
function ap_command_builder(mode) {
this.init = function() {
this.query = new JsxwQuery();
this.panel = new Array();
this.appcmd = new Array();
this.intcmd = new Array();
this.intpanel = new Array();
this.batchcmd = new Array();
this.dXmlDoc = dataModel.getXmlData();
this.cXmlDoc = WebUtil.execXml("/wizard_xml/apCommands.xml");
var abc = 1;
}
this.send = function() {
var error  = new Array();
this.mCmds = new Array();
var workflowNode = this.dXmlDoc.getElementsByTagName("workflow")[0];
this.panel = this.getPanel(workflowNode);
this.getCmdsFromXml(this.cXmlDoc);
this.build();
this.execCmd();
this.cmdUtil.showForm("cmd-div");
this.cmdUtil.submitAPWizardForm("apCommandBuilder.postSubmitEventHandler", 0, 0);
if(error.length) return new Array(false, error);
else return new Array(true);
}
this.postSubmitEventHandler = function(msg) {
var selectedList = null;
var success_str = "Configuration successful, reboot initiated.";
var menu_branch = page.getMenuBranch();
if (menu_branch == 'remote_user') {
selectedList = new Array('whiteList_mac', 'whiteList_name', 'whiteList_ap_group');
document.getElementById("header_1").innerHTML = "Mac";
document.getElementById("header_2").innerHTML = "User";
success_str = "Configuration successful";
} else {
selectedList = new Array('name', 'model', 'ap_group');
}
selectedList = storage.getRows(selectedList);
var resultList = new Array();
var errorArr = new Array();
var currentTime = new Date();
var commonErrStr = "";
var successCount = selectedList.length - errorArr.length;
var totalCount = selectedList.length;
document.getElementById("successAPCount").innerHTML = successCount;
document.getElementById("totalAPCount").innerHTML = totalCount;
document.getElementById("c-header-text").innerHTML = successCount + " out of " + totalCount + " APs were successfully configured and rebooted.";
$table = $('#responseTable');
if(!msg || msg.length == 0) {
for(var i=0; i<selectedList.length; i++) {
selectedList[i][3] = "<img src='/images/apwizard_big-green-checkmark.gif' /> ";
selectedList[i][4] = success_str;
resultList[i] = success_str;
}
} else {
errorArr = unescape(msg).split(",");
for(var i=0; i<selectedList.length; i++) {
for(var j=0; j<errorArr.length; j++) {
var tmpArr = errorArr[j].split("##");
if(tmpArr[0] == 0) {
commonErrStr = tmpArr[1];
} else if(tmpArr[0] - 1 == i) {
if(tmpArr[1] == "NOTE: MPV in Mesh Radio Profile should be non") {
selectedList[i][3] = "<img src='/images/apwizard_big-green-checkmark.gif' /> ";
selectedList[i][4] = "NOTE: MPV in Mesh Radio Profile should be non-zero for RMP to work.";
} else if(tmpArr[1] == "To apply this change to RAPs currently not authenticated use apboot command with provisioned keyword") {
selectedList[i][3] = "<img src='/images/apwizard_big-green-checkmark.gif' /> ";
selectedList[i][4] = tmpArr[1];
} else if (tmpArr[1].match("rf-band G in system-profile differs from mesh-cluster profile") != null) {
selectedList[i][3] = "<img src='/images/apwizard_big-green-checkmark.gif' /> ";
selectedList[i][4] = tmpArr[1];
} else {
selectedList[i][3] = "<img src='/images/apwizard_error-icon-small.gif' /> ";
selectedList[i][4] = "Configuration failed, " + tmpArr[1];
}
resultList[i] = success_str;
break;
}
}
if(null == resultList[i]) {
selectedList[i][3] = "<img src='/images/apwizard_big-green-checkmark.gif' /> ";
selectedList[i][4] = success_str;
resultList[i] = success_str;
}
}
if(commonErrStr.length > 0) {
selectedList[selectedList.length] = new Array();
selectedList[selectedList.length - 1][0] = "";selectedList[selectedList.length - 1][1] = "";selectedList[selectedList.length - 1][2] = "";
selectedList[selectedList.length - 1][3] = "";
selectedList[selectedList.length - 1][4] = commonErrStr;
}
}
$.tableManager.init($table, selectedList, $('#responseTable_container'), {reset: false});
}
this.getPanel = function(workXml, byTag) {
var tpanel = new Array();
for(var i=0; i<workXml.childNodes.length; i++) {
if(!this.isValidNode(workXml.childNodes[i])) continue;
var tasksXml = workXml.childNodes[i];
var taskName = tasksXml.tagName;
if("all_sap" == taskName || "mesh_cluster" == taskName || "mesh_radio" == taskName)
{
tpanel[taskName+"-"+taskName] = tasksXml;
}
else if("sap" == taskName || "ap_group_params" == taskName  || "ap_group_clone" == taskName || "ap_group_delete" == taskName || "auth_rad_servers" == taskName || "auth_server_name" == taskName  || "apgroups_distinct" == taskName)
{
for(var k=0; k<tasksXml.childNodes.length; k++) {
if(!this.isValidNode(tasksXml.childNodes[k])) continue;
var subtasksXml = tasksXml.childNodes[k];
var subtaskName = tasksXml.tagName;
var tchildNodes = WebUtil.getChildNodes(subtasksXml);
var panelRows = new Array();
for(var j=0; j<tchildNodes.length; j++) {
var panelXml = tchildNodes[j];
var panelName = panelXml.tagName;
panelRows[taskName + "-" + panelName] = panelXml;
}
if("sap" == taskName){
tpanel[k + "_row"] = panelRows;
}else if("ap_group_params" == taskName){
tpanel[k + "_grouprow"] = panelRows;
}
else if("ap_group_clone" == taskName){
tpanel[k + "_clonerow"] = panelRows;
}
else if("ap_group_delete" == taskName){
tpanel[k + "_deleterow"] = panelRows;
}
else if("auth_rad_servers" == taskName){
tpanel[k + "_radrow"] = panelRows;
}
else if("auth_server_name" == taskName){
tpanel[k + "_authrow"] = panelRows;
}
else if("apgroups_distinct" == taskName){
tpanel[k + "_distinctrow"] = panelRows;
}
}
}
else
{
var tchildNodes = WebUtil.getChildNodes(tasksXml);
for(var j=0; j<tchildNodes.length; j++) {
var panelXml = tchildNodes[j];
var panelName = panelXml.tagName;
tpanel[taskName+"-"+panelName] = panelXml;
}
}
}
return tpanel;
}
this.buildSingleCmd = function(cNodes, pNodes, nTagnames, isMult, isMNested, brObj) {
var pattern = "";
var tmp_cmd = new Array();
var spcase  = this.findAttrVal("spcase", cNodes.parentNode);
var cmds = cNodes.getElementsByTagName("cmd");
var cmdCond = this.isCmdConditioned(cmds);
var tcmd = "";
var newnode = pNodes;
if(cmdCond[0]) {
var isScope = this.findTagScope(nTagnames[0], newnode);
if(isScope[0] && isScope[1] == "all")
newnode = this.panel["all_sap-all_sap"];
tcmd = this.setConditionedCmd(cmds, cmdCond[1], (isMNested?this.getRootRowNodes(pNodes):newnode), false, brObj, (spcase[0]?newnode:null));
} else {
tcmd = cmds[0].hasChildNodes() ? cmds[0].firstChild.nodeValue : "";
}
var tmp_cmdbuf= new Array();
tmp_cmdbuf[tmp_cmdbuf.length] = tcmd;
if(this.isFeatureKeyInstalled(cNodes)) {
for(var b=0; b<nTagnames.length; b++) {
var isClvl = this.isCurrLevelOnly(nTagnames[b], cNodes);
var isScope = this.findTagScope(nTagnames[b], newnode);
if(isScope[0] && isScope[1] == "all")
newnode = this.panel["all_sap-all_sap"];
if(nTagnames[b]== "ap_group_name")
var tagval = this.findTagVal(nTagnames[b], pNodes, isMNested, brObj, isClvl[0]);
else
var tagval = this.findTagVal(nTagnames[b], newnode, isMNested, brObj, isClvl[0]);
var isOpt = this.isTagOpt(nTagnames[b], cNodes);
var isFeatured = this.isTagFeatured(nTagnames[b], cNodes);
if (tagval.constructor.toString().indexOf("String") == -1) {
var t1cmdlist = new Array();
for (var j=0; j<tmp_cmdbuf.length; j++) {
for (var k=0; k<tagval.length; k++) {
var t1cmd = tmp_cmdbuf[j];
if(isOpt[0] && isOpt[1] == "true")
tagval[k] = (tagval[k]=="unknown")?"":tagval[k];
if(isFeatured && isFeatured[0]) {
var isFeatureFlag = SetupWizard.isLicInstalled(isFeatured[1]);
if(!isFeatureFlag)
tagval[k] = "";
}
var pattern = "<"+nTagnames[b]+">";
if(t1cmd.length && tagval[k] != "unknown") {
t1cmd = t1cmd.replace(new RegExp(pattern, "g"), escape(tagval[k]));
t1cmdlist[t1cmdlist.length] = t1cmd;
}
}
}
tmp_cmdbuf.length=0;
tmp_cmdbuf = tmp_cmdbuf.concat(t1cmdlist);
} else {
if(isOpt[0] && isOpt[1] == "true")
tagval = (tagval=="unknown")?"":tagval;
if(isFeatured && isFeatured[0]) {
var isFeatureFlag = SetupWizard.isLicInstalled(isFeatured[1]);
if(!isFeatureFlag)
tagval = "";
}
var pattern = "<"+nTagnames[b]+">";
for (var j=0; j<tmp_cmdbuf.length; j++) {
var tcmd = tmp_cmdbuf[j];
if(tcmd.length &&  tcmd.indexOf("whitelist-db rap ") >= 0 && tagval == "" && nTagnames[b] == "user_name") {
tcmd = tcmd.replace(" full-name \"<user_name>\"", "");
}
else if(tcmd.length &&  tcmd.indexOf("whitelist-db rap ") >= 0 && tagval == "" && nTagnames[b] == "description") {
tcmd = tcmd.replace(" description \"<description>\"", "");
}
else if(tcmd.length &&  tcmd.indexOf("whitelist-db rap ") >= 0 && tagval == "" && nTagnames[b] == "ap_name") {
tcmd = tcmd.replace(" ap-name \"<ap_name>\"", "");
}
else if(tcmd.length &&  "" == tagval && false == cmdCond[0]) {
tcmd = "";
}
else if(tcmd.length && tagval != "unknown") {
tcmd = tcmd.replace(new RegExp(pattern, "g"), escape(tagval));
}
tmp_cmdbuf[j]=tcmd;
}
}
}
for (var m=0; m<tmp_cmdbuf.length; m++) {
var tcmd = tmp_cmdbuf[m];
if(tcmd.length && tcmd.indexOf("<") == -1 && tcmd.indexOf(">") == -1)
tmp_cmd[tmp_cmd.length] = tcmd;
}
}
return tmp_cmd;
}
this.build = function(mode) {
var build_mode = mode ? mode : this.BATCH_MODE;
var key = "";
var cmd = "";
var subkey = "";
switch(build_mode) {
case this.BATCH_MODE:
this.cmdObj = new Array();
for(key in this.panel) {
if(key.indexOf("row") == -1)
{
for(subkey in this.batchcmd) {
var cNodes = this.batchcmd[subkey];
var pNodes = this.panel[key];
var multCmds = new Array();
if(null != cNodes && key == subkey && pNodes.hasChildNodes())
{
for(var i=0; i<cNodes.length; i++) {
var nestedAttr = this.findAttrVal("nested", cNodes[i].parentNode);
var pAttr  = this.findAttrVal("multiple", cNodes[i].parentNode);
var rTagname = "";
if((pAttr[0] && pAttr[1] == "yes") || (nestedAttr[0] && nestedAttr[1] == "yes"))
{
multCmds = multCmds.concat(cNodes[i]);
}
else
{
var neededTagNames = this.getAllTagNames(cNodes[i]);
cmd = this.buildSingleCmd(cNodes[i], pNodes, neededTagNames);
if(cmd && cmd.length)
{
this.cmdObj = this.cmdObj.concat(cmd);
cmd = "";
}
}
}
}
}
}
else
{
var tmppanel = this.panel[key];
for(subkey in tmppanel)
{
var cNodes = this.batchcmd[subkey];
var multCmds = new Array();
var pNodes = tmppanel[subkey];
if(null != cNodes && null != pNodes && pNodes.hasChildNodes())
{
for(var i=0; i<cNodes.length; i++) {
var nestedAttr = this.findAttrVal("nested", cNodes[i].parentNode);
var pAttr  = this.findAttrVal("multiple", cNodes[i].parentNode);
var rTagname = "";
if((pAttr[0] && pAttr[1] == "yes") || (nestedAttr[0] && nestedAttr[1] == "yes"))
{
multCmds = multCmds.concat(cNodes[i]);
}
else
{
var neededTagNames = this.getAllTagNames(cNodes[i]);
cmd = this.buildSingleCmd(cNodes[i], pNodes, neededTagNames);
if(cmd && cmd.length)
{
var b_addToDB = false;
if(cmd[0].indexOf("local-userdb add username") != -1)
{
for(var cmdlen=0; cmdlen<this.cmdObj.length; cmdlen++) {
if(cmd[0] == this.cmdObj[cmdlen])
{
b_addToDB = true;
break;
}
}
}
if(!b_addToDB)
this.cmdObj = this.cmdObj.concat(cmd);
cmd = "";
}
}
}
}
}
}
if(multCmds.length) {
var rowNodes = this.getRowNodes(pNodes, key);
for(var j=0; j<rowNodes.length; j++) {
cmd = this.buildMultipleCmds(multCmds, rowNodes[j], key);
if(cmd && cmd.length) {
this.cmdObj = this.cmdObj.concat(cmd);
cmd = "";
}
}
multCmds.length = 0;
}
}
break;
}
}
this.getCmdsFromXml = function(cmdXml) {
var key = "";
var subkey = "";
var matchkey = "";
for(key in this.panel) {
var tmp_app_cmd = new Array();
var tmp_int_cmd = new Array();
var tmp_batch_cmd = new Array();
var taskId = null;
var taskPanelXml = null;
if(key.indexOf("row") == -1)
{
taskId = this.getTaskObj(key);
taskPanelXml = cmdXml.getElementsByTagName(taskId);
if(taskPanelXml.length) {
for(var k=0; k<taskPanelXml.length; k++) {
var commands = taskPanelXml[k].getElementsByTagName("command");
for(var i=0; i<commands.length; i++) {
var attr_obj = this.findAttrVal("mode", commands[i]);
if(attr_obj[0]) {
var command_mode = parseInt(attr_obj[1]);
if(command_mode == this.BATCH_MODE)
tmp_batch_cmd[tmp_batch_cmd.length] = commands[i];
else if(command_mode == this.INT_MODE)
tmp_int_cmd[tmp_int_cmd.length] = commands[i];
else if(command_mode == this.APP_MODE)
tmp_app_cmd[tmp_app_cmd.length] = commands[i];
}
}
if(tmp_app_cmd.length)
this.appcmd[key] = tmp_app_cmd;
if(tmp_int_cmd.length)
this.intcmd[key] = tmp_int_cmd;
if(tmp_batch_cmd.length)
this.batchcmd[key] = tmp_batch_cmd;
}
}
}
else
{
var tmppanel = this.panel[key];
for(subkey in tmppanel) {
var b_match = false;
for(matchkey in this.batchcmd) {
if(subkey == matchkey)
b_match = true;
}
if(!b_match)
{
tmp_app_cmd = new Array();
tmp_int_cmd = new Array();
tmp_batch_cmd = new Array();
taskId = this.getTaskObj(subkey);
taskPanelXml = cmdXml.getElementsByTagName(taskId);
if(taskPanelXml.length) {
for(var k=0; k<taskPanelXml.length; k++) {
var commands = taskPanelXml[k].getElementsByTagName("command");
for(var i=0; i<commands.length; i++) {
var attr_obj = this.findAttrVal("mode", commands[i]);
if(attr_obj[0]) {
var command_mode = parseInt(attr_obj[1]);
if(command_mode == this.BATCH_MODE)
tmp_batch_cmd[tmp_batch_cmd.length] = commands[i];
else if(command_mode == this.INT_MODE)
tmp_int_cmd[tmp_int_cmd.length] = commands[i];
else if(command_mode == this.APP_MODE)
tmp_app_cmd[tmp_app_cmd.length] = commands[i];
}
}
if(tmp_app_cmd.length)
this.appcmd[subkey] = tmp_app_cmd;
if(tmp_int_cmd.length)
this.intcmd[subkey] = tmp_int_cmd;
if(tmp_batch_cmd.length)
this.batchcmd[subkey] = tmp_batch_cmd;
}
}
}
}
}
}
}
this.findTagVal = function(tagname, pNodes, isMNested, brObj, isClvl) {
return SetupWizard.getDataValue(tagname, pNodes);
}
this.findTagScope = function(tagname, Node) {
if(Node.hasChildNodes()) {
var tagnames = Node.getElementsByTagName(tagname);
if(tagnames.length <= 0)
return new Array(false, "Unknown Attribute Name");
for(var i=0; i<tagnames.length; i++) {
if(this.isValidNode(tagnames[i])) {
var scopeAttr = this.findAttrVal("scope", tagnames[i]);
return scopeAttr;
}
}
}
return new Array(false, "Unknown Attribute Name");
}
}
ap_command_builder.prototype = new command_builder;
var apCommandBuilder = new ap_command_builder();
function wips_command_builder(mode) {
this.init = function() {
this.query = new JsxwQuery();
this.panel = new Array();
this.appcmd = new Array();
this.intcmd = new Array();
this.intpanel = new Array();
this.batchcmd = new Array();
this.dXmlDoc = WIPS.getSetupData();
this.cXmlDoc = WebUtil.execXml("/wizard_xml/wipsCommands.xml");
}
this.send = function() {
var error  = new Array();
this.mCmds = new Array();
var workflowNode = this.dXmlDoc.getElementsByTagName("workflow")[0];
SDModel.dataXMLDoc = this.dXmlDoc;
SDModel.workflowNode = workflowNode;
this.panel = this.getPanel(workflowNode, true);
this.getCmdsFromXml(this.cXmlDoc);
this.build();
this.execCmd();
this.cmdUtil.showForm("cmd-div");
this.cmdUtil.submitWIPSWizardForm("wipsCommandBuilder.postSubmitEventHandlerWIPS", 0, 0);
if(error.length) return new Array(false, error);
else return new Array(true);
}
this.postSubmitEventHandlerWIPS = function(msg) {
this.errStr = msg;
}
}
wips_command_builder.prototype = new command_builder;
var wipsCommandBuilder = new wips_command_builder();
