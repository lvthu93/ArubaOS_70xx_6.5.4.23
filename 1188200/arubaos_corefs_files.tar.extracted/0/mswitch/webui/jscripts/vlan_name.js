
function vn_f(add_flag, mod_flag, del_flag, o) {
if(o && o.add_flag == false) {
this.add_flag = (!add_flag) ? false : add_flag;
this.mod_flag = (!mod_flag) ? false : mod_flag;
this.del_flag = (!del_flag) ? false : del_flag;
} else if(!o) {
this.add_flag = (!add_flag) ? false : add_flag;
this.mod_flag = (!mod_flag) ? false : mod_flag;
this.del_flag = (!del_flag) ? false : del_flag;
}
}
function vlanNameSelection(name, rtype) {
this.name   = name;
this.items  = null;
this.scmd   = "show vlan mapping";
this.indexcol = "Name";
this.typecol = "Type";
this.rtype  = rtype;
this.ccmd   = "";
this.single = true;
this.isAll  = false;
this.vn_s   = null;
this.get = function(isStruct) {
return (isStruct ? this.vn_s : this.items);
}
this.getVlanNameObj = function(isStruct, isResetFlag) {
if(isResetFlag || this.vn_s == null) {
var xDoc     = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+this.scmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var err = "";
if(dataNode != null) {
if((err = WebUtil.isError(dataNode))) {
alert(err);
return;
}
this.vn_s = WebUtil.parseCliTable(xDoc);
}
}
if(this.vn_s && this.vn_s.length > 0) {
if(isResetFlag) {
for(var i=0; i<this.vn_s[0].rows.length; i++) {
this.vn_s[0].rows[i].flag = new vn_f();
}
}
return ((isStruct) ? this.vn_s[0] : this.vn_s[0].rows);
}
}
}
vlanNameSelection.prototype = new VlanSelection();
function vlan_name() {
this.vnObj = new vlanNameSelection("vn");
this.vObj  = new VlanSelection("v");
this.vObj.isTableMode = false;
this.vn_obj = {"isMaster":WebUtil.isMaster("boolean"), "vn_form":"vn_form"};
this.vn_cmd = {
"novlan_name":"no vlan-name <VLAN_Name>",
"vlan_name":"vlan-name <VLAN_Name> <Assignment_Type>",
"vlan_map":"vlan <VLAN_Name> \"<VLAN_IDs>\""
};
this.vnObj.init();
this.vObj.init();
this.dispString = function(istr) {
var ostr = "";
if(istr.length > 0) {
ostr = istr.replace(/\</g, "&lt;").replace(/\>/g, "&gt;");
}
return ostr;
}
this.showVlanName = function(reset_flag) {
var str = "<table class='datatable zebrastrip'><tbody>";
var vn_o = this.vnObj.getVlanNameObj(true, reset_flag);
var th_k = vn_o.thixs;
var th   = vn_o.th;
var rows = vn_o.rows;
for(var k=0; k<th.length; k++) {
str += "<th>"+th[k]+"</th>";
}
str += "<th>Action</th>";
for(var i=0; i<rows.length; i++) {
if(rows[i].flag["del_flag"]) continue;
str += "<tr>";
for(var j=0; j<th.length; j++) {
var ix = th_k[th[j]];
str += "<td>"+this.dispString(rows[i][ix])+"</td>";
}
str += "<td><input type='button' class='button' value='Modify' onClick='";
str += "vlanName.showVlanNameForm(\""+i+"\", true)' />&nbsp;";
if(this.vn_obj["isMaster"]) {
str += "<input type='button' class='button' value='Delete' onClick='";
str += "vlanName.delVlanName(\""+i+"\")' />";
}
str += "</td></tr>";
}
if(rows.length == 0) {
str += "<tr><td colspan='"+th.length+1+"'>None found</td></tr>";
}
str += "</tbody></table>";
if(this.vn_obj["isMaster"]) {
str += "<br /><input type='button' class='button' value=' Add ' onclick='";
str += "vlanName.showVlanNameForm()' name='vn_maction' />";
}
return str;
}
this.execCfgCmds = function(cmds) {
var xDoc=null, dataNode=null, err="";
if(cmds.length) {
for(var i=0; i<cmds.length; i++) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmds[i]);
dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(xDoc) {
if((err = WebUtil.isError(dataNode))) {
return new Array(false, err);
}
}
}
}
return new Array(true);
}
this.delVlanName = function(ix) {
if(!isFinite(ix)) {
alert("Internal error: No VLAN Name found");
return;
}
var lvnObj = this.vnObj.getVlanNameObj(true);
var lvn = lvnObj.rows[ix];
var val = WebUtil.trimString(lvn[lvnObj.thixs["VLAN Name"]]);
if(!confirm("Are you sure you want to delete VLAN name '"+val+"'?")) return;
if(lvn.flag.add_flag) {
lvnObj.rows.splice(ix, 1);
} else {
var cmd_pattern = this.vn_cmd["novlan_name"];
var cmd = this.constructCmd(cmd_pattern, lvnObj, lvn);
if (cmd) {
lvn.cmd = new Array(cmd);
}
lvn.flag = new vn_f(false, false, true);
}
this.refresh();
}
this.getPatterns = function(instr) {
var ins_a = instr.split(" ");
var p_arr = new Array();
for(var i=0; i<ins_a.length; i++) {
if(ins_a[i].match(new RegExp(/<(.*)>/))) {
p_arr.push(ins_a[i]);
}
}
return p_arr;
}
this.constructCmd = function(cmd_p, lvnObj, lvn) {
var patterns = this.getPatterns(cmd_p);
for(var i=0; i<patterns.length; i++) {
var v = null;
var val_k = patterns[i].replace(">", "").replace("<", "").replace(/_/g, " ").replace(/\"/g, "");
var p = patterns[i].replace(/\"/g, "");
if((v = WebUtil.trimString(lvn[lvnObj.thixs[val_k]])) == null) {
v = "";
p = patterns[i];
}
if (patterns[i] == "<VLAN_Name>" && v.length > 0) {
v = escape(WebUtil.decodeUiValue(WebUtil.trimString(v)));
} else if (patterns[i] == "<Assignment_Type>") {
if (lvn[lvnObj.thixs[val_k]].match(/Hash/i)) {
v = "assignment hash";
} else if (lvn[lvnObj.thixs[val_k]].match(/Even/i)) {
v = "assignment even";
} else {
v = "";
}
} else if (p == "<VLAN_IDs>" && v.length == 0) {
v = 0;
}
cmd_p = cmd_p.replace(new RegExp(p, "g"), v);
}
return cmd_p;
}
this.showVlanNameForm = function(ix, isEdit) {
if(isEdit) {
var lvnObj = this.vnObj.getVlanNameObj(true);
var lvn = lvnObj.rows[ix];
} else {
isEdit = false;
}
var localDisable = this.vn_obj["isMaster"] ? "" : "disabled";
var str = "", vm = document.getElementById(this.vn_obj["vn_form"]);
str = "<div class='staticheader'><h3>";
str += isEdit ? "Edit VLAN Name: "+this.dispString(lvn[lvnObj.thixs["VLAN Name"]]) : "Add new VLAN name";
str += "</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>VLAN Name</td><td>";
str += isEdit ? this.dispString(lvn[lvnObj.thixs["VLAN Name"]]) : "<input type='text' name='vlanname' />";
str += "</td></tr>";
if(isEdit) {
str += "<tr><td class='labelcell'>Assignment Type</td><td>";
var sval = null;
if((sval = WebUtil.trimString(lvn[lvnObj.thixs["Assignment Type"]])) == null) {
sval = "";
}
var atypes= ["Hash", "Even"];
str += "<select name='atype' " + localDisable + " >";
for(v in atypes) {
str += "<option value=\"" + atypes[v] + "\" ";
if (sval == atypes[v])
str += "selected";
str += " >" + atypes[v] + "</option>"
}
str += "</select>";
str += "</td>";
} else {
str += "<tr><td class='labelcell'>Assignment Type</td><td>";
this.vObj.single = false;
str += "<select name='atype' " + localDisable + " >\
<option value=\"Hash\">Hash</option>\
<option value=\"Even\">Even</option>\
</select>";
str += "</td>";
}
str += "</tr>";
str += "<tr><td class='labelcell'>List of VLAN IDs</td><td>";
this.vObj.isAll = false;
if(isEdit) {
var sval = null;
if((sval = WebUtil.trimString(lvn[lvnObj.thixs["VLAN IDs"]])) == null) {
sval = "";
}
str += this.vObj.showAutoCompleteSection(sval,"","","");
} else {
this.vObj.single = false;
str += this.vObj.showAutoCompleteSection("","","","");
}
str += "</td></tr>";
str += "<tr><td colspan='2'><input type='button' class='button' value='";
str += isEdit ? "Update" : "Add";
str += "' onClick='vlanName.vlanNameFormAction("+isEdit+", \""+ix+"\")' />&nbsp;";
str += "<input type='button' class='button' value='Cancel' ";
str += "onClick='vlanName.hideVlanNameForm()' />";
str += "</td></tr>";
str += "</tbody></table>";
if(vm) {
vm.innerHTML = str;
vm.style.display = 'block';
this.chButtonState(false);
var vlanArrNode = new Array();
var dr = WebUtil.executeCommand("show vlan status");
if(null != dr) {
var mr = WebUtil.parseCliTable(dr);
for(var t=0; t< mr[0].rows.length; t++){
vlanArrNode.push(mr[0].rows[t][0]);
}
}
if(document.getElementsByName('v')[0]){
WebUtil.autoComplete('v',vlanArrNode,'allowMultiple','singlestrAllowOnly');
}
}
}
this.hideVlanNameForm = function() {
var vm = document.getElementById(this.vn_obj["vn_form"]);
if(vm) {
vm.innerHTML = "";
vm.style.display = "none";
this.chButtonState(true);
}
}
this.chButtonState = function(isShow) {
var a_button = document.getElementsByName("vn_maction");
if(a_button && a_button[0]) {
a_button[0].style.display = isShow ? "" : "none";
}
}
this.vlanNameFormAction = function(isEdit, ix) {
var lvnObj          = this.vnObj.getVlanNameObj(true);
var vm              = document.getElementById(this.vn_obj["vn_form"]);
var vlan_ids        = document.getElementsByName("v");
var assignment_type = document.getElementsByName("atype");
var val_vids        = this.validate("VLAN IDs", vlan_ids);
var val_vids  = this.validate("VLAN IDs", vlan_ids);
if(!val_vids[0]) {
alert(val_vids[1]);
val_ids[0].select();
return;
}
if(!isEdit) {
var vlan_name = document.getElementsByName("vlanname");
var val_vname = this.validate("VLAN Name", vlan_name);
if(!val_vname[0]) {
alert(val_vname[1]);
vlan_name[0].select();
return;
}
}
var lvn             = window.isNaN(ix) ? (lvnObj.rows[lvnObj.rows.length] = []) : lvnObj.rows[ix];
var oldlvn          = null;
if(isEdit) {
oldlvn = lvnObj.rows[ix].slice();
lvn.flag = new vn_f(false, true, false);
} else {
lvn[lvnObj.thixs["VLAN Name"]]   = vlan_name[0].value;
lvn.flag = new vn_f(true, false, false);
}
lvn[lvnObj.thixs["VLAN IDs"]] = vlan_ids[0].value != "" ? vlan_ids[0].value : 0;
lvn[lvnObj.thixs["Assignment Type"]] = assignment_type[0].value;
lvn.cmd = new Array();
var pcmd = [];
if (!oldlvn || lvn[lvnObj.thixs["Assignment Type"]] != oldlvn[lvnObj.thixs["Assignment Type"]])
pcmd.push(this.vn_cmd["vlan_name"])
if (!oldlvn || lvn[lvnObj.thixs["VLAN IDs"]] != WebUtil.trimString(oldlvn[lvnObj.thixs["VLAN IDs"]]))
pcmd.push(this.vn_cmd["vlan_map"])
for(acmd_p in pcmd) {
var a_cmd = this.constructCmd(pcmd[acmd_p], lvnObj, lvn);
if (a_cmd) {
lvn.cmd.push(a_cmd);
}
}
this.hideVlanNameForm();
this.refresh();
}
this.validate = function(key, val) {
switch(key) {
case "VLAN Name":
if (val[0].value.length <= 0) {
var errmsg = key + " cannot be empty";
return new Array(false, errmsg);
}
if (val[0].value.length > 32) {
var errmsg = key + " more than 32 characters is not allowed";
return new Array(false, errmsg);
}
if (val[0].value.match(/\s/)) {
var errmsg = key + " should not have whitespace";
return new Array(false, errmsg);
}
if (val[0].value.match(/[\\\/<>|+$&\(\)\;\?\'\"\*]+/)) {
var errmsg = key + " should not have these characters \\/\"\'<>|+\$&()?*; .";
return new Array(false, errmsg);
}
break;
case "VLAN IDs":
break;
}
return new Array(true);
}
this.buildCommands = function() {
var lvnObj = this.vnObj.getVlanNameObj(true);
var cmd_arr = new Array();
for(var i=0; i<lvnObj.rows.length; i++) {
var f = lvnObj.rows[i].flag;
if(f["add_flag"] == true ||
f["mod_flag"] == true ||
f["del_flag"] == true) {
if(lvnObj.rows[i].cmd.length == 1) {
cmd_arr.push(lvnObj.rows[i].cmd[0]);
} else if(lvnObj.rows[i].cmd.length > 1) {
for(var j=0; j<lvnObj.rows[i].cmd.length; j++)
cmd_arr.push(lvnObj.rows[i].cmd[j]);
}
}
}
return cmd_arr;
}
this.applyCmds = function() {
var cmds = this.buildCommands();
var res  = this.execCfgCmds(cmds);
var msg  = res[0] ? "Configuration Updated Successfully" : res[1];
var url  = location.protocol + "//"+ location.hostname + ":" + location.port;
var firstSearch=location.search.split("&");
location.search=firstSearch[0];
url      += location.pathname + firstSearch[0] + "&msg="+msg;
location.href = url;
}
this.toggleCommands = function( srcElem ) {
var cmdDiv = document.getElementById('commands');
var resDiv = document.getElementById("result");
resDiv.innerHTML = "&nbsp;";
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
srcElem.innerHTML = "View Commands";
} else {
var cmds = this.buildCommands();
var cmd_str = "";
for(var j=0; j<cmds.length; j++) {
cmd_str += this.dispString(unescape(cmds[j])) + "<br />";
}
if(cmds.length == 0) {
cmd_str = WebUtil.noChangeMsg;
}
cmdDiv.innerHTML = cmd_str;
cmdDiv.style.display = 'block';
srcElem.innerHTML = "Hide Commands";
}
}
this.refresh = function(isReset) {
isReset = (!isReset) ? false : isReset;
var vm = document.getElementById("vlan_container");
if(vm) {
vm.innerHTML = this.showVlanName(isReset);
}
}
this.show = function() {
var q = new JsxwQuery();
var td_msg=null, dispMsg="";
if((td_msg  = q.getValue("msg")) != null) {
dispMsg = "<font color='";
dispMsg += (td_msg.match("Configuration Updated Successfully")) ? "blue'>" : "red'>";
dispMsg += td_msg + "</font>";
}
var str = "";
str = "<div id='tabcontentscontainer'>";
str += "<div id='sectioncontent' class='genericcontainer'>";
str += "<div id='vlan_container'>"+this.showVlanName(true)+"</div>";
str += "<div id='vn_form'></div>";
str += "<br />";
str += WebUtil.showApplyCommandBar(dispMsg, "vlanName.toggleCommands(this)", "WebUtil.startWait(\"vlanName.applyCmds()\")", this.vn_obj["isMaster"]);
str += "</div>";
str += "</div>";
return str;
}
}
var vlanName = new vlan_name();
