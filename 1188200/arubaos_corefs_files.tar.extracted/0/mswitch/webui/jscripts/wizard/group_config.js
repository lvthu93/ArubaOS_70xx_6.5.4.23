var _init_grpCfg = false;
function group_config(){
this.htmlStr = null;
var func = this;
this.currentOp = 0;
this.currentIndex = -1;
this.delgrp = new Array();
this.apgrouplist= new Array();
this.clone = new Array();
this.grpnote_key = (isfactoryDefault ? "grp_note_text" : "grp_note_text_reusable");
if(wzWlanFlow.apgrp!=""){
var grpnd = SetupWizard.getDataNode("apgroups");
var node = grpnd.getElementsByTagName("grpname");
for (var i=0;i<node.length ; i++){
if(node[i].firstChild.nodeValue ==wzWlanFlow.apgrp ){
SetupWizard.currentGroupIndex=i;
break;
}
}
}
this.getgrouplist= function(){
var j=0;this.apgrouplist.length=0;
var grpnd = SetupWizard.getDataNode("apgroups");
var node = grpnd.getElementsByTagName("grpname");
for(var i=0; i < node.length;i++ ){
if (node[i].getAttribute("flag")=="delete")
continue;
this.apgrouplist.push(node[i].firstChild.nodeValue);
}
};
this.udpateAPgroupWlanTree = function() {
var grpnvp=null, grpix=0, grpnode = SetupWizard.getDataNode("config_apgroup");
var vapsobj=new Array(), vapsnvp=null, vapsix=0;
while(vapsnvp = SetupWizard.getRowData(vapsix++, "apgroups", SDModel.datasrcNode)) {
var tmp = WebUtil.getChildNodes(vapsnvp);
var vaps = {};
for(var i=0; i<tmp.length; i++) {
if(tmp[i].tagName == "name") {
vaps[tmp[i].tagName] = SetupWizard.getDataValue("name", tmp[i].parentNode);
} else {
vaps[tmp[i].tagName] = CommandBuilder.parseOutput(tmp[i]);
}
}
vapsobj.push(vaps);
}
while(grpnvp = SetupWizard.getRowData(grpix++, "apgroups", grpnode)) {
var grpname = SetupWizard.getDataValue("grpname", grpnvp);
var wlannode = SetupWizard.getDataNode("wlans", grpnvp);
for(var j=0; j<vapsobj.length; j++) {
if(vapsobj[j]["name"] != grpname) continue;
for(var k=0; k<vapsobj[j]["details"].rows.length; k++) {
if(vapsobj[j]["details"].rows[k]["essid"] == "aruba-ap") continue;
SetupWizard.setRowDataValue(
-1,
"wlans",
{"wlan_name":vapsobj[j]["details"].rows[k]["essid"]},
grpnvp,
false);
}
}
}
}
this.init= function(){
if(_init_grpCfg == false) {
_init_grpCfg = true;
this.udpateAPgroupWlanTree();
CommandBuilder.updateTree("auth_rad_servers");
if (SetupWizard.isLicInstalled("Policy Enforcement Firewall")) {
CommandBuilder.updateTree("time_ranges", true);
}
if(SetupWizard.deploy != 'remote' && !isfactoryDefault)
CommandBuilder.updateTree("roles_policies", true);
}
this.mval = this.getMenuData();
this.getgrouplist();
if(SetupWizard.deploy == "remote"){
var styleHeaderCellData = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;nowrap;"
SetupWizard.setMainHeader();
var apgrp=null, grpname=null, str =SetupWizard.getHeader();
str +="<table cellspacing='0' cellpadding='0' class='wizard-datatable'><tbody>";
str +="<tr height='25' class='wizard-labelcell'>";
str +="<td>Select the Group to Configure:</td></tr>";
str += "<tr><td><select size=8 style='width:250px' id='apgrp_text' onchange='SetupWizard.currPanelFunc.fnClear()'>";
if(SetupWizard.currentGroupIndex > 0) {
apgrp=SetupWizard.getRowData(SetupWizard.currentGroupIndex, "apgroups");
grpname = SetupWizard.getDataNode("grpname", apgrp);
}
for(var i=0;i<this.apgrouplist.length;i++){
str +="<option ";
if(grpname != null) {
str += (this.apgrouplist[i]==grpname.firstChild.nodeValue)?'selected':'';
}
str +=" value ='"+this.apgrouplist[i]+"'>"+this.apgrouplist[i]+"</option>";
}
str +="</select></td></tr>";
str += "<tr height='5px'><td></td></tr>";
str +="<tr><td class='alignlabel'><div id='newgrp_btn' class='buttonPE' style='margin-right:12px'>New</div>";
if(isfactoryDefault) {
str +="<div id='delgrp_btn' class='buttonPE buttonPE-disabled' style='margin-left: 3px;' >Delete</div></td>";
}
str +="</tr><tr colspan=10 height='30px'><td></td></tr></tbody></table>";
str +="<span class='wizard-labelcell'>"+this.mval[this.grpnote_key]+"</span>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
var apgrp_textCountLen = document.getElementById('apgrp_text').length;
if( apgrp_textCountLen == 1){
document.getElementById('apgrp_text').options[0].selected = true;
}
var $button_new_group = $('#newgrp_btn').button();
if(isfactoryDefault) {
var $button_delete_group = $('#delgrp_btn').button();
$button_delete_group[0].button.addHandler('delete', 'active', function() {
var self = this;
if($('#delgrp_btn').hasClass('buttonPE-disabled'))
return;
var selgrp = document.getElementById('apgrp_text');
if(selgrp.selectedIndex == -1){
SetupWizard.errmsg("Please select an AP group to delete");
return;
}
if(selgrp.value == 'default'){
SetupWizard.errmsg("Default Ap group cannot be deleted");
return;
}
$button_delete_group.popUpComponent({
controller : {
_constructorController: function() {
},
actionOk: function () {
func.delgrp.push(selgrp.value);
func.removeApGroupAssoc(selgrp.options[selgrp.selectedIndex].value);
func.removeApGroupFromWlan(selgrp.options[selgrp.selectedIndex].value);
selgrp.remove(selgrp.selectedIndex);
this.close();
}
},
view       : '#del_item',
modal      : true,
handlerClose:SetupWizard.currPanelFunc.cancel
});
});
$('#delgrp_btn').addClass('buttonPE-disabled');
}
$button_new_group[0].button.addHandler('new', 'active', function() {
$('#delgrp_btn').removeClass('buttonPE-active');
$('#delgrp_btn').addClass('buttonPE-disabled');
func.showPopup('new');
});
this.cancel = function(){
var selgrp = document.getElementById('apgrp_text');
selgrp.selectedIndex = -1;
}
}
}
this.fnClear = function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
$('#delgrp_btn').removeClass('buttonPE-disabled');
$('#delgrp_btn').addClass('buttonPE-active');
}
this.showPopup = function(type, viewtxt) {
var tmpTxt = '<div><input type="text"/></div>';
var tmpWidth = 250;
if(viewtxt) {
tmpTxt = viewtxt;
tmpWidth = $.browser.msie ? 204 : $.browser.safari ? 182 : 202;
}
if (type!='new' && type!='clone') {
SetupWizard.errmsg('Incorrect popup type');
return;
}
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var $button = $('#' + type + 'grp_btn');
$button.popUpComponent({
controller : {
_constructorController: function() {
var sel = document.getElementById('apgrp_text')
this.$selGroup = $("#apgrp_text");
this.$selGroup[0].selectedIndex = -1;
this.$input = this.$body.find('input');
this.$input.addClass(type+'-group');
if (type=='new')
this.$input.val('New-Group');
else if (type=='clone')
this.$input.val('Copy-of-' + this.$selGroup.val());
SetupWizard.focustext();
},
actionOk: function () {
var grpelt = this.$input[0];
var vm = this.$selGroup[0];
if(grpelt) {
var validName = func.validateGroupName(grpelt, vm);
if(validName["flag"] == false) {
SetupWizard.errmsg(validName["reason"]);
grpelt.focus();
return;
}
var grpname = validName["grpname"];
}
if (type=='clone') {
var ogrp = this.$selGroup.val();
}
var olen = vm.options.length;
vm.options[olen] = new Option(grpname, grpname);
vm.selectedIndex = olen;
if (SetupWizard.deploy != "remote"){
SetupWizard.currentGroup = grpname;
document.getElementById('but_share').className='button_disabled';
document.getElementById('but_share').disabled=true;
}
if (type=='clone') {
func.clone[func.clone.length] = {"from":ogrp, "to":grpname};
}
if(SetupWizard.deploy != "remote"){
func.writeDataXML();
wlan_apgroup.updatenewapgrp();
wlan_apgroup.onSelApgroup();
}
$('#delgrp_btn').removeClass('buttonPE-disabled');
$('#delgrp_btn').addClass('buttonPE-active');
this.close();
}
},
view: tmpTxt,
modal: true,
width      : tmpWidth
})
}
this.removeApGroupFromWlan = function(grpname) {
var wlans=new Array(), nvp=null, ix=0, apgroup = Util.getAPGroupNode(grpname);
while(nvp=SetupWizard.getRowDataValue(ix++, "wlans", apgroup)) {
var __wlan_node=null, __grp_idx=-1;
__wlan_node = wlan_apgroup.getWlanBasicNodeByEssid(nvp["wlan_name"]);
__grp_idx   = this.getWlanRowAPgroupIdx(grpname, __wlan_node);
if(__grp_idx >= 0) {
SetupWizard.removeRowData(__grp_idx, "apgroup", __wlan_node);
}
}
return;
}
this.removeApGroupAssoc = function(grpname) {
if(_apgroups == null) return;
var i=0;
for(i=0; i<_apgroups.length; i++) {
if(_apgroups[i] != grpname) continue;
_apgroups.splice(i, 1);
}
return;
}
this.validateGroupName = function(vm, vms) {
var grp_srcnd=null, grpname=null, __min_size=-1, __max_size=-1, flag=false, __rstr="";
if(vm == null || vms == null) return ({"flag":flag, "reson":"Internal Error: 1"});
grp_srcnd = SetupWizard.getDataNode("apgroup", SDModel.typedefNode);
if(!grp_srcnd) return ({"flag":flag, "reson":"Internal Error: 2"});
__min_size = SetupWizard.getMinSize("grpname", grp_srcnd);
__max_size = SetupWizard.getMaxSize("grpname", grp_srcnd);
__rstr     = "Please enter a valid AP group name (max: "+__max_size+" chars)";
grpname    = vm.value;
if(grpname == "") {
return ({"flag":flag, "reason":__rstr});
} else if(WebUtil.trimString(grpname).length!=grpname.length){
return ({"flag":flag, "reason":"AP Group name can not start or end with whitespace"});
} else if(grpname.length < parseInt(__min_size) || grpname.length > parseInt(__max_size)) {
return ({"flag":flag, "reason":__rstr});
} else if(grpname.match(wlan_apgroup.invchars)) {
return ({"flag":flag, "reason":"The following characters are not allowed \\/\"\'<>|+\$&()?*;  in AP group name"});
}
for(var i=0;i<vms.options.length;i++) {
if(grpname.toLowerCase() == vms.options[i].value.toLowerCase()) {
return ({"flag":flag, "reason":"AP Group name already exists."});
}
}
flag = true;
return ({"flag":flag, "reason":"", "grpname":grpname});
}
this.validate = function(){
var apgrpsel = document.getElementById('apgrp_text');
if(apgrpsel.selectedIndex == -1){
SetupWizard.errmsg("Please select an AP group to configure");
return false;
}
return true;
}
this.isApGroupCloned = function(apgrpname) {
for(var i=0; i<this.clone.length; i++) {
if(this.clone[i]["to"] == apgrpname) {
return {"flag":true, "idx":i};
}
}
return {"flag":false, "idx":-1};
}
this.getWlanRowAPgroupIdx = function(apgrp, node) {
var idx=0, nvp=null;
while(nvp = SetupWizard.getRowDataValue(idx, "apgroup", node)) {
if(nvp["grpname"] == apgrp) {
return idx;
}
idx++;
}
return -1;
}
this.getAllWlansByApgroup = function(apgrp, cloneObj) {
this.clname = new Array();
this.nclname = [];
if(apgrp == null) return {"flag":false, "reason":"Group Node is NULL"};
var rnodes=new Array(), nvp=null, key="", ix=0, clonename="", clonessid="";
while(nvp = SetupWizard.getRowDataValue(ix++, "wlans", apgrp)) {
if(isfactoryDefault) {
var __wlan = wlan_apgroup.getWlanBasicNodeByEssid(nvp["wlan_name"]);
if(__wlan == null) {
var __wlan_nvp = {"ssid":nvp["wlan_name"]};
var __tmp_wlan = SetupWizard.setRowDataValue(-1, "wlans", __wlan_nvp,
SetupWizard.getDataNode("config_wlan"),
false);
__wlan = SetupWizard.getDataNode("basic", __tmp_wlan);
}
} else {
var __wlan = wlan_apgroup.getInModel(cloneObj["from"], nvp["wlan_name"], true);
clonessid = SetupWizard.cp_str+nvp["wlan_name"];
if(__wlan == -1) {
clonename = wlan_apgroup.populateModel(cloneObj["from"], nvp["wlan_name"],
true, {"fl":true, "nm":clonessid});
if(clonename == clonessid) {
__wlan = wlan_apgroup.getWlanBasicNodeByEssid(clonename);
Util.setAuthsrvCode(__wlan, true);
if(__wlan) this.clname[this.clname.length] = clonename;
} else {
this.nclname.push(nvp["wlan_name"]);
}
} else {
var _t_wlan = SetupWizard.getRowData(__wlan, "wlans",
SetupWizard.getDataNode("config_wlan"));
__wlan = _t_wlan.cloneNode(true);
SetupWizard.addRowNode("wlans", __wlan);
SetupWizard.setDataValue("ssid", clonessid, __wlan);
var _profs = SetupWizard.getDataNode("profilenames", __wlan);
var _c_prof_name = "",  _cprofs = _profs.firstChild;
while(_cprofs.nextSibling != null) {
if(_cprofs.nodeType == 1 && _cprofs.hasChildNodes()) {
if(_cprofs.firstChild.nodeValue.length > 0 &&
_cprofs.firstChild.nodeValue != "N/A") {
_c_prof_name = SetupWizard.cp_str+_cprofs.firstChild.nodeValue;
SetupWizard.setDataValue(_cprofs.tagName, _c_prof_name, _profs);
}
}
_cprofs = _cprofs.nextSibling;
}
var _w_apgrp = SetupWizard.getDataNode("apgroup", __wlan);
var _w_cp    = SetupWizard.getDataNode("captive_portal", __wlan);
SDModel.removeChildNodes(_w_apgrp);
SetupWizard.setRowDataValue(-1, "apgroup",
{"grpname":cloneObj["to"]},
_w_apgrp.parentNode);
var _w_type = "", _w_initrole = "", newrole = "";
if(eval(SetupWizard.getDataValue("enable", _w_cp)) == true) {
_w_type = SetupWizard.getDataValue("type",
SetupWizard.getDataNode("internal_guest", __wlan));
if(_w_type.length > 0) {
if(_w_type.toLowerCase() == "internal") {
_w_initrole = SetupWizard.getDataValue("pre_authroleint", __wlan);
} else if(_w_type.toLowerCase() == "guest") {
_w_initrole = SetupWizard.getDataValue("pre_authRole", __wlan);
}
if(SetupWizard.isLicInstalled("Policy Enforcement Firewall")) {
newrole = SetupWizard.cp_str+_w_initrole;
wlan_apgroup.cloneInitialRole(_w_initrole, newrole, true);
} else {
newrole = SetupWizard.cp_str+SetupWizard.getDataValue("cp_prof", __wlan);
}
if(_w_type.toLowerCase() == "internal") {
SetupWizard.setDataValue("pre_authroleint", newrole, __wlan);
} else if(_w_type.toLowerCase() == "guest") {
SetupWizard.setDataValue("pre_authRole", newrole, __wlan);
}
Util.setAuthsrvCode(__wlan, true);
}
}
}
}
if((__wlan != null) && (typeof(__wlan) == "object")) {
rnodes.push(__wlan);
}
}
return {"flag":true, "reason":"success", "node":rnodes};
}
this.updateWlansGroup = function(cloneObj) {
if(cloneObj == null) return {"flag":false};
var des_grp, wlanlists=null, __basic_node=null, grpidx=0;
des_grp = cloneObj["to"];
wlanlists = this.getAllWlansByApgroup(Util.getAPGroupNode(des_grp), (cloneObj));
for(var i=0; i<wlanlists["node"].length; i++) {
__basic_node = SetupWizard.getDataNode("basic", wlanlists["node"][i]);
grpidx = this.getWlanRowAPgroupIdx(des_grp, __basic_node);
if(grpidx < 0) {
SetupWizard.setRowDataValue(-1, "apgroup", {"grpname":des_grp}, __basic_node);
}
}
return wlanlists;
}
this.writeDataXML=function(){
var grpidx=-1, nvp=new Array();
var apgrpsel = document.getElementById('apgrp_text');
for (var i=0; i<this.delgrp.length; i++) {
grpidx = wlan_apgroup.getRowApGroupIdx(this.delgrp[i]);
if(grpidx >= 0) {
SetupWizard.removeRow(grpidx,"apgroups");
}
}
for (var i=0; i < apgrpsel.options.length; i++) {
var clobj=null, apgrp_name = apgrpsel.options[i].value, wlanlist="", grprow=null;
if((clobj = this.isApGroupCloned(apgrp_name))["flag"]) {
grpidx = wlan_apgroup.getRowApGroupIdx(this.clone[clobj["idx"]]["from"]);
grprow = SetupWizard.cloneRowDataValue(grpidx, "apgroups",
{"grpname":apgrp_name, "apsys_prof":"N/A"});
if(grprow) {
var wlansnd = SetupWizard.getDataNode("wlans", grprow);
grprow.setAttribute("flag", "add");
wlanlist = this.updateWlansGroup(this.clone[clobj["idx"]]);
if(wlanlist["flag"] == false) {
SetupWizard.errmsg("Internal error while cloning AP group \""+
this.clone[clobj["idx"]]["from"]+"\"");
} else {
if(!isfactoryDefault) {
SDModel.removeChildNodes(wlansnd);
for(var k=0;k<this.clname.length; k++){
SDModel.setRowDataValue(-1, "wlans",
{"wlan_name":this.clname[k]}, grprow, true);
}
}
}
}
} else {
grpidx = wlan_apgroup.getRowApGroupIdx(apgrp_name);
if(grpidx < 0) {
if(apgrp_name != 'ALL AP GROUPS')
SetupWizard.setRowDataValue(-1, "apgroups", {"grpname":apgrp_name});
this.getgrouplist();
}
}
}
SetupWizard.currentGroupIndex = wlan_apgroup.getRowApGroupIdx(apgrpsel.options[apgrpsel.selectedIndex].value);
this.getgrouplist();
var apgrp=SetupWizard.getRowData(SetupWizard.currentGroupIndex, "apgroups");
if(apgrp) {
var grpname = SetupWizard.getDataNode("grpname", apgrp)
wzWlanFlow.apgrp = grpname.firstChild.nodeValue;
SetupWizard.currentGroup = grpname.firstChild.nodeValue;
}
SetupWizard.portcdgnode = null;
SetupWizard.basiccfgnode = null;
}
this.summary = function(pWdlan){
var apgrp = (pWdlan) ? pWdlan : SetupWizard.getRowData(SetupWizard.currentGroupIndex, "apgroups")
if (apgrp) {
var grpname = SetupWizard.getDataNode("grpname", apgrp)
var str =SetupWizard.capWords(grpname.firstChild.nodeValue);
return str;
}
}
this.getMenuData = function(o) {
var i=0, node=null, keywords=null, msrc=SetupWizard.menuXMLDoc, menu = {};
keywords = new Array("grp_confg_text", this.grpnote_key);
for(i=0; i<keywords.length; i++) {
menu[keywords[i]] = SetupWizard.getMenuValue(keywords[i], msrc);
}
return menu;
}
}
