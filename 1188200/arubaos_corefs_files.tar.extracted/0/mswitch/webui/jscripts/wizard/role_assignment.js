function roleassign(){
this.htmlStr = null;
this.withcp = false;
this.tableData = [];
this.dataSrc = new Array();
if(wzWlanFlow.internalguest == 'guest'){
var wlan = rolePol.init_required();
var basic = SetupWizard.getDataNode("basic", wlan);
var ssid = SetupWizard.getDataValue("ssid", basic);
var ssidguestlogon = ssid + "-guest-logon";
var newrole = rolePol.cloneRole("guest-logon", ssidguestlogon);
if(!rolePol.isRoleExists(ssidguestlogon)) {
SetupWizard.addRowNode("roles", newrole);
}
}
this.init = function(){
var legacyctrls = "Policy Enforcement Firewall";
this.isPefInstalled = SetupWizard.isLicInstalled(legacyctrls);
wzWlanFlow.init();
var vm = SetupWizard.getMainPanel();
SetupWizard.setMainHeader();
var str = SetupWizard.getHeader();
this.wlan = wzWlanFlow.wlan;
var internal_guest = wzWlanFlow.internalguest;
this.ruleid   = "ruleGridContainer";
str += "<table width='75%' class='wizard-datatable' cellpadding='0' cellspacing ='0'><tbody>";
var cp = SetupWizard.getDataNode("captive_portal", this.wlan);
var wcp = SetupWizard.getDataValue("enable", cp);
var basic = SetupWizard.getDataNode("basic", this.wlan);
var ssid = SetupWizard.getDataValue("ssid", basic);
this.withcp = (wcp && wcp == 'true');
if(internal_guest == 'guest') {
var selected_pre_authRole = SetupWizard.getDataValue("pre_authRole");
var selected_auth = SetupWizard.getDataValue("auth_role");
var pre_sel = new cRoleSel("pre_auth_role");
var auth_sel = new cRoleSel("auth_role");
pre_sel.deflt = true;
pre_sel.inc_flag = true;
if(this.isPefInstalled && this.withcp) {
pre_sel.inc_list = new Array(ssid + "-guest-logon");
} else {
pre_sel.inc_list = new Array("guest-logon");
}
auth_sel.inc_list = new Array("guest");
auth_sel.deflt = true;
auth_sel.inc_flag = true;
str += "<tr height='22px' class='wizard-labelcell'><td width=30%>"+SetupWizard.getMenuValue('pre_authRole')+"</td>";
str += "<td>";
str += pre_sel.show(selected_pre_authRole);
str += "</td></tr>";
str += "<tr height='22px' class='wizard-labelcell'><td>"+SetupWizard.getMenuValue('auth_role')+" </td>";
str += "<td>";
str += auth_sel.show(selected_auth);
str += "</td></tr>";
str += "</tbody></table>";
str += "<br /> <div id = 'policy_div'></div>";
vm.innerHTML = str;
} else {
str += this.internal_true(this.wlan);
if(this.isAuthConfigured(this.wlan)){
str += this.auth_config_true(this.wlan);
str += "<br /><div id = 'policy_div'></div>";
vm.innerHTML = str;
this.initGrid();
} else {
str += "</table>";
vm.innerHTML = str;
}
}
var policy_div_el = document.getElementById('policy_div');
if(policy_div_el){
policy_div_el.innertHTML = rolePol.getRoleDiv();
rolePol.init();
}
}
this.initGrid = function () {
var self = this;
var $table= $('#roleRulesTable');
var $parent_div = $('<div id="tbl"/>');
$table.append($parent_div);
var cellsOptions= [
{
type: 'popUp',
name: 'attribute',
popUp_Controller: {
_constructorController: function() {
var thisObj = this;
var radattrXml = SetupWizard.getDataSrcNode("radattr");
var radNodes = WebUtil.getChildNodes(radattrXml);
var attrList = self.getAttrObj(radNodes);
this.$attrSelect = this.$body.find('.attr_select');
for(var i=0;i<attrList.length;i++){
this.$attrSelect.append ('<option value='+attrList[i]+'>'+attrList[i]+'</option>')
}
this.$attrSelect.val(this.o.initData);
this.$attrSelect.change(function() {
SetupWizard.clearerrmsg();
})
SetupWizard.focustext(this.$container);
},
actionOk: function() {
var valid = true;
this.value = this.$attrSelect.val();
if (this.value == 'select an attribute') this.value = '';
if (valid) {
this.o.callback(this.value);
this.close();
SetupWizard.clearerrmsg();
}
}
},
popUp_View: '#vlan5_9_attr_popup',
popUp_width: 270,
validation: function(newValue, editObj) {
var isValid = true
if (newValue.length == 0) {
if(document.getElementById("errormsg_pop") && $('.popUp_container').find('.vlan5_9_attr_popup').length >0){
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
SetupWizard.errmsg("Please, enter attribute", editObj[0]);
isValid = false;
}else{
var selrowCount_attribute = $("#tbl").tablePlugin('getNumSelected')[0];
$('.popUp_container').remove();
SetupWizard.errmsg("Please, enter attribute", $('.t_cell_attribute')[selrowCount_attribute]);
isValid = false;
}
if($('.button_addRole').hasClass('buttonPE-pressed')){
$('.button_addRole')[0].button.setState('active');
}
if($('.newpol_but').hasClass('buttonPE-pressed')){
$('.newpol_but')[0].button.setState('active');
}
}
return isValid;
}
},
{
type: 'popUp',
name: 'condition',
popUp_Controller: {
_constructorController: function() {
var conds = ["contains", "ends-with", "equals", "not-equals", "starts-with", "value-of"];
this.$selectCond = this.$body.find('.auth_cond');
for (var i=0; i<conds.length; i++) {
this.$selectCond.append('<option>'+conds[i]+'</option>');
}
this.$selectCond.val(this.o.initData);
},
actionOk: function() {
var dependCell = [];
dependCell["matchstring"] 	= this.$element.data('cell').getParentRow().cells['matchstring'];
dependCell["assign_role"] = this.$element.data('cell').getParentRow().cells['assign_role'];
if (this.$selectCond.val() == "value-of") {
var disableDHCPcell = true;
for(key in dependCell){
dependCell[key].setValue('');
dependCell[key].setCurrentValue('');
}
}
else{
for(key in dependCell){
dependCell[key].enableEdit();
dependCell[key].o.isEditable = true;
}
}
this.o.callback(this.$selectCond.val());
if (disableDHCPcell) {
for(key in dependCell){
dependCell[key].disableEdit(false);
dependCell[key].o.isEditable = false;
}
} else {
for(key in dependCell){
dependCell[key].enableEdit();
}
}
this.close();
SetupWizard.clearerrmsg();
}
},
popUp_View: '#vlan5_9_cond_popup',
popUp_width: 170,
validation: function(newValue, editObj) {
var isValid = true
if (newValue.length == 0) {
if(document.getElementById("errormsg_pop") && $('.popUp_container').find('.vlan5_9_cond_popup').length >0){
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
SetupWizard.errmsg("Please, select condition", editObj[0]);
isValid = false;
}else{
var selrowCount_cond = $("#tbl").tablePlugin('getNumSelected')[0];
$('.popUp_container').remove();
SetupWizard.errmsg("Please, select condition", $('.t_cell_condition')[selrowCount_cond]);
isValid = false;
}
if($('.button_addRole').hasClass('buttonPE-pressed')){
$('.button_addRole')[0].button.setState('active');
}
if($('.newpol_but').hasClass('buttonPE-pressed')){
$('.newpol_but')[0].button.setState('active');
}
}
return isValid;
}
},
{
type: 'text',
name: 'matchstring',
ellipsis: 20,
validation: function(newValue, editObj) {
var isValid = true;
var tableData = $parent_div.tablePlugin('getDataSelected', true);
if (tableData[0]["condition"] != "value-of"){
if ( newValue.length == 0 && tableData[0]["condition"] != "value-of") {
$('.popUp_container').remove();
SetupWizard.errmsg("Please provide a valid match string value", editObj[0]);
if($('.button_addRole').hasClass('buttonPE-pressed')){
$('.button_addRole')[0].button.setState('active');
}
if($('.newpol_but').hasClass('buttonPE-pressed')){
$('.newpol_but')[0].button.setState('active');
}
isValid = false;
}
if(isValid){
if (WebUtil.checkInvalidPasswd(editObj[0],true)){
isValid = false;
}
}
}
return isValid;
}
},
{
type: 'popUp',
name: 'assign_role',
ellipsis: 20,
popUp_Controller: {
_constructorController: function() {
this.$roleSelect = this.$body.find('.auth_role');
var k = 0;
this.elt = SetupWizard.getDataNode("config_cmn");
while (np = SetupWizard.getRowData(k++, 'roles', this.elt)) {
var nvp = SDModel.getRowDataValueNode(np);
if (np.getAttribute("flag")!= "delete") {
this.$roleSelect.append('<option value="'+ nvp.role_name+'">' + nvp.role_name + '</option>');
}
}
if(rolePol.userCreatedRole.length > 0){
for(var u=0;u<rolePol.userCreatedRole.length;u++){
this.$roleSelect.append('<option value="'+rolePol.userCreatedRole[u]+'">'+rolePol.userCreatedRole[u]+'</option>');
}
}
this.$roleSelect.val(this.o.initData);
},
actionOk: function() {
this.o.callback(this.$roleSelect.val());
this.close();
SetupWizard.clearerrmsg();
}
},
popUp_View: '#vlan5_9_role_popup',
popUp_width: 245,
validation: function(newValue, editObj) {
var isValid = true
var tableData = $parent_div.tablePlugin('getDataSelected', true);
if (newValue.length == 0 && tableData[0]["condition"] != "value-of"	) {
if(document.getElementById("errormsg_pop") && $('.popUp_container').find('.vlan5_9_role_popup').length >0){
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
SetupWizard.errmsg("Please, select role", editObj[0]);
isValid = false;
}else{
var selrowCount_role = $("#tbl").tablePlugin('getNumSelected')[0];
$('.popUp_container').remove();
SetupWizard.errmsg("Please, select role", $('.t_cell_assign_role')[selrowCount_role]);
isValid = false;
}
if($('.button_addRole').hasClass('buttonPE-pressed')){
$('.button_addRole')[0].button.setState('active');
}
if($('.newpol_but').hasClass('buttonPE-pressed')){
$('.newpol_but')[0].button.setState('active');
}
}
if($('.button_addRole').hasClass('buttonPE-pressed')){
$('.button_addRole')[0].button.setState('active');
}
if($('.newpol_but').hasClass('buttonPE-pressed')){
$('.newpol_but')[0].button.setState('active');
}
return isValid;
}
}
]
var rowOptions = {
preEditingCondition: function() {
if(this.cells.condition.getValue() == "value-of"){
this.cells.matchstring.o.isEditable = false;
this.cells.assign_role.o.isEditable = false;
}
}
};
$(window).data('activeTable', null);
$parent_div.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
showResetButton: true,
title_text: 'Role-derivation Rules',
scroll: 18,
showMaxRow: 4,
cells_width:[190, 130, 180, 162],
header_names:['Attribute to Match', 'Condition', 'String to Match', 'Role to Assign'],
handlerSelectRow: function() {
$buttonDelete[0].button.setState('active');
$buttonUp[0].button.setState('active');
$buttonDown[0].button.setState('active');
},
handlerDeSelectRow: function() {
$buttonRuleNew[0].button.setState('active');
$buttonDelete[0].button.setState('disabled');
$buttonUp[0].button.setState('disabled');
$buttonDown[0].button.setState('disabled');
$buttonCancel.hide();
$buttonOK.hide();
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
});
$parent_div.tablePlugin('setRowOptions', rowOptions);
$parent_div.tablePlugin('setCellsOptions', cellsOptions);
$parent_div.tablePlugin('addRows', this.dataSrc, false, {status: 'unchanged'});
var $containerButtons = $('<div/>');
var $buttonRuleNew = $('<div>New</div>')
.addClass(NOT_DISABLE_TABLE_CLASS)
.button()
.css('margin-right', '12px');
var $buttonOK = $('<div>OK</div>').button().hide().css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide();
$buttonRuleNew[0].button.addHandler('newRow', 'active', function() {
$parent_div.tablePlugin('disableEdit',true);
$parent_div.tablePlugin('addRow', ['','','',''], false, {
handlerDisableEdit: function(flagSave) {
if (this.o.isUserFill) {
$buttonRuleNew.show();
$buttonCancel.hide();
$buttonOK.hide();
$buttonDelete.show();
$buttonUp.show();
$buttonDown.show();
}
},
isUserFill: true
});
$buttonDelete.hide();
$buttonUp.hide();
$buttonDown.hide();
$buttonRuleNew.hide();
$buttonCancel.show();
$buttonOK.show();
});
$buttonCancel[0].button.addHandler('newRow', 'active', function() {
$parent_div.tablePlugin('disableEdit',false);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
$buttonOK[0].button.addHandler('newRow', 'active', function() {
$parent_div.tablePlugin('disableEdit',true);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
var $buttonDelete = $('<div>Delete</div>').button();
$buttonDelete[0].button.setState('disabled');
$buttonDelete[0].button.addHandler('newRow', 'active', function() {
SetupWizard.DelPopUp($buttonDelete,$parent_div,true)
});
var $buttonUp = $('<div>&#9650</div>').button()
.addClass('notDisableTable')
.css('margin-right', '6px');
$buttonUp[0].button.setState('disabled');
$buttonUp[0].button.addHandler('newRow', 'active', function() {
$parent_div.tablePlugin('moveRowSelected', 1);
SetupWizard.clearerrmsg();
});
var $buttonDown = $('<div>&#9660</div>').button()
.addClass('notDisableTable')
.css('margin-right', '12px');
$buttonDown[0].button.setState('disabled');
$buttonDown[0].button.addHandler('newRow', 'active', function() {
$parent_div.tablePlugin('moveRowSelected');
SetupWizard.clearerrmsg();
});
$containerButtons.append($buttonRuleNew);
$containerButtons.append($buttonOK);
$containerButtons.append($buttonCancel);
$containerButtons.append($buttonUp);
$containerButtons.append($buttonDown);
$containerButtons.append($buttonDelete);
$table.append('<br/>');
$table.append($containerButtons);
$table.append('<br/>');
$(".buttonPE").click(function(e) {
$('#mainpanel')[0].style.overflowY = 'auto';
});
this.cancel = function(){
SetupWizard.deletecancel($buttonDelete[0],$parent_div);
}
}
this.internal_true = function(wlan){
{       var str ="";
var role_assignment = SetupWizard.getDataNode("role_assignment", wlan);
var default_role = SetupWizard.getDataValue("default_role", role_assignment);
var derivationMethod = SetupWizard.getDataValue("derivationMethod", role_assignment)
var pre_authroleint = SetupWizard.getDataValue("pre_authroleint", wlan);
default_role = (SetupWizard.getDataValue("portcfgid",wlan) != "")? WLModel.getAccessDefault(SetupWizard.getDataValue("portcfgid",wlan)):default_role;
if(derivationMethod == "") derivationMethod = "filter-id";
var server_derivedrole = eval(SetupWizard.getDataValue("server_derivedrole", role_assignment));
var dflt_sel = new cRoleSel("default_role");
dflt_sel.deflt = true;
dflt_sel.excl_flag = true;
dflt_sel.excl_list = new Array("ap-role", "default-vpn-role", "stateful", "stateful-dot1x", "trusted-ap", "voice");
this.initRulesData(wlan);
var userAuthMethod = true;
if(wlan.parentNode.tagName != "wlans") {
userAuthMethod = (SetupWizard.getDataValue("method", SetupWizard.basiccfgnode) == 'user-auth');
}
if(this.withcp && this.isPefInstalled && userAuthMethod){
var drole = pre_authroleint;
str += "<tr height='22px' class='wizard-labelcell'><td width=30%>"+SetupWizard.getMenuValue('pre_authRole')+"</td>";
str += "<td>";
str += "<select name='pre_auth_role'><option value='" + drole + "'>" + drole + "</option></select>";
str += "</td></tr>";
}
str += "<tr height='22px' class='wizard-labelcell'><td width=30%> <span id='auth_init_role'>"+SetupWizard.getMenuValue('default_role')+" </span></td>";
str +="<td>";
str += dflt_sel.show(default_role);
str += "</td></tr>";
return str;
}
}
this.auth_config_true = function(wlan){
var role_assignment = SetupWizard.getDataNode("role_assignment", wlan);
var server_derivedrole = eval(SetupWizard.getDataValue("server_derivedrole", role_assignment));
var derivationMethod = SetupWizard.getDataValue("derivationMethod", role_assignment);
if(derivationMethod == "") derivationMethod = "filter-id";
var str ="";
str += "<tr height='22px' class='wizard-labelcell'><td>"+SetupWizard.getMenuValue('derived_role')+" </td>";
str += "<td><input type='checkbox' class='radiocheckbox' value='derivedrole' id='derived' ";
if (server_derivedrole == true) str += "checked ";
str += "onclick='SetupWizard.currPanelFunc.showMethod()'></td></tr>"
str += "</tbody></table>";
str +="<div id='derviation' style='display:";
if (server_derivedrole == true) str +="block";
else str +="none";
str +="'><table class='wizard-datatable' cellpadding='0' cellspacing ='0' width='75%'><tbody>";
str += "<tr height='22px' class='wizard-labelcell'><td>"+SetupWizard.getMenuValue('method')+" </td>";
str += "<td style='padding-left: 16px;'><label><input type='radio' class='radio' name='derivation' value='filter-id' ";
if (derivationMethod == "filter-id") str += "checked ";
str += "onclick='SetupWizard.currPanelFunc.showTable()'>";
str += SetupWizard.getMenuValue('filter_id')+"</label></td></tr>";
str += "<tr height='22px'class='wizard-labelcell'><td></td><td  style='padding-left: 16px;'>";
str += "<label class='alignlabel'><input name='derivation' type='radio' class='radio' value='user-defined' ";
if (derivationMethod != "filter-id") str += "checked ";
str += "onclick='SetupWizard.currPanelFunc.showTable()'>";
str += SetupWizard.getMenuValue('defined_rule')+"</label></td></tr></tbody></table>";
str += "<table cellpadding=0 cellspacing=0><tr class='wizard-labelcell'><td id='notes'><br/>";
if (derivationMethod == "filter-id") {
str += SetupWizard.getMenuValue('notes_literal');
} else {
str += SetupWizard.getMenuValue('notes_rules');
}
str += "</td></tr>";
str += "</table>";
str += "</div><br />";
str += "<div id = 'ruletable' style='display:";
if (derivationMethod != "filter-id") str += "block";
else str += "none";
str += "'>";
str +="<div id='roleRulesTable' />";
str += "</div>";
str += "</div>";
return str;
}
this.showMethod=function(){
$('#tbl').tablePlugin('disableEdit', false);
SetupWizard.clearerrmsg();
if(document.getElementById('derived').checked == true)
document.getElementById('derviation').style.display = 'block';
else {
document.getElementById('derviation').style.display = 'none';
document.getElementsByName('derivation')[0].checked = true;
document.getElementById('ruletable').style.display = 'none';
}
}
this.showTable=function(){
$('#tbl').tablePlugin('disableEdit', false);
SetupWizard.clearerrmsg();
if(document.getElementsByName('derivation')[1].checked == true && document.getElementById('derived').checked == true ) {
document.getElementById('ruletable').style.display = 'block';
document.getElementById('notes').innerHTML = "<br/>"+SetupWizard.getMenuValue('notes_rules');
} else {
document.getElementById('ruletable').style.display = 'none';
document.getElementById('notes').innerHTML = "<br/>"+SetupWizard.getMenuValue('notes_literal');
}
}
this.initRulesData = function(wlan_node) {
var i=0;
var nvp=null;
var wlan = SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
var nodes = SetupWizard.getDataNode("rolerules", wlan);
for(var i=0;i<nodes.childNodes.length;i++) {
if(nodes.childNodes[i].nodeType != 1) continue;
if(nodes.childNodes[i].getAttribute("flag") == "delete") continue;
nvp = SDModel.getRowDataValueNode(nodes.childNodes[i]);
this.dataSrc.push(nvp);
}
}
this.getAttrObj = function(node) {
var obj = new Array();
for(var i=0; i<node.length; i++) {
obj[obj.length] = node[i].firstChild.nodeValue;
}
return obj.sort();
}
this.isAuthConfigured = function(wlan) {
var authType    = SetupWizard.getDataValue("authentication", wlan);
var encryptType = SetupWizard.getDataValue("encryption", wlan);
var cpnode      = SetupWizard.getDataNode("captive_portal", wlan);
var cp_enabled  = eval(SetupWizard.getDataValue("enable", cpnode));
var flag        = true;
if(authType == "wpa2-psk" || authType == "wpa-psk" ||
authType == "static-wep" || encryptType == "opensystem") {
flag = cp_enabled;
}
return flag;
}
this.validate = function(){
var $tbl = $('#tbl');
var valid = true;
valid = rolePol.validate();
if ($tbl.length && valid == true) {
valid = $('#tbl').tablePlugin('disableEdit');
}
return valid;
}
this.writeDataXML = function(){
rolePol.writeDataXML();
var wlan = this.wlan;
var internal_guest = SetupWizard.getDataNode("internal_guest", wlan);
if(SetupWizard.getDataValue("type", internal_guest)=="guest"){
SetupWizard.setDataValue("pre_authRole",document.getElementsByName('pre_auth_role')[0].value, wlan);
SetupWizard.setDataValue("auth_role",document.getElementsByName('auth_role')[0].value, wlan);
}
var accessctrl = SetupWizard.getDataNode("accessctrl", SetupWizard.basiccfgnode);
var oval = SetupWizard.getDataValue("pre_authroleint", wlan);
var derivedrole = document.getElementById('derived');
var derivation = document.getElementsByName('derivation');
if(derivedrole){
SetupWizard.setDataValue("server_derivedrole", ""+derivedrole.checked, wlan);
if(derivedrole.checked) {
if (derivation[0].checked)
SetupWizard.setDataValue("derivationMethod", derivation[0].value, wlan);
else
SetupWizard.setDataValue("derivationMethod", derivation[1].value, wlan);
} else {
SetupWizard.setDataValue("derivationMethod", "", wlan);
}
}
var default_role = document.getElementsByName('default_role')[0];
var role_assignment = SetupWizard.getDataNode("role_assignment", wlan);
if (default_role) {
SetupWizard.setDataValue("default_role",default_role.value, wlan);
}
var internalnode = SetupWizard.getDataNode("internal",role_assignment);
if(!internalnode)
internalnode = role_assignment;
if((derivedrole && !derivedrole.checked) || (derivation && derivation[0] && derivation[0].checked)) {
var rolerules = SetupWizard.getDataNode("rolerules",internalnode);
for(var i=0;i < rolerules.childNodes.length;i++) {
if(rolerules.childNodes[i].nodeType != 1) continue;
if(rolerules.childNodes[i].getAttribute("original") != "true") {
rolerules.removeChild(rolerules.childNodes[i]); i--; continue;
}
rolerules.childNodes[i].setAttribute("flag", "delete");
}
} else if(derivation && derivation[0] && !derivation[0].checked && this.isAuthConfigured(wlan)) {
this.chkinternal_guest(internalnode,wlan);
}
}
this.chkinternal_guest = function(internalnode,wlan){
if (wzWlanFlow.internalguest == "internal")
this.addrolerules(internalnode,wlan);
}
this.addrolerules = function(internalnode,wlan){
var derivation = document.getElementsByName('derivation');
var changed = false;
var tableData = $('#tbl').tablePlugin('getFullDataWithOptions');
var datasrc = [];
var priority = 1;
for (var i = 0; i< tableData.length; i++) {
if (tableData[i].options.initSerialNumber != i || tableData[i].options.status != 'unchanged') changed = true;
if (tableData[i].options.status != 'deleted') {
var row = tableData[i].data;
row['priority'] = priority++;
datasrc.push(row);
}
}
if(changed) {
var rolerules = SetupWizard.getDataNode("rolerules",internalnode);
for(var i=0;i < rolerules.childNodes.length;i++) {
if(rolerules.childNodes[i].nodeType != 1) continue;
if(rolerules.childNodes[i].getAttribute("original") != "true") {
rolerules.removeChild(rolerules.childNodes[i]); i--; continue;
}
rolerules.childNodes[i].setAttribute("flag", "delete");
}
for(var i=0;i < datasrc.length;i++) {
SetupWizard.setRowDataValue(-1, "rolerules", datasrc[i], internalnode);
}
}
if(datasrc.length == 0) {
SetupWizard.setDataValue("derivationMethod", derivation[0].value, wlan);
}
}
this.summary = function(pWlan){
wzWlanFlow.init();
var wlanRow = (pWlan) ? pWlan : wzWlanFlow.wlan;
var role_assignment = SetupWizard.getDataNode("role_assignment", wlanRow);
var internalguestNode = SetupWizard.getDataNode('internal_guest', wlanRow);
var internal_guest = SetupWizard.getDataValue('type', internalguestNode);
var dflt_role = SetupWizard.getDataValue("default_role", role_assignment);
var server_derivedrole = SetupWizard.getDataValue("server_derivedrole", role_assignment)
var isInt = (internal_guest == "internal");
var basic_node = SetupWizard.getDataNode("basic", wlanRow);
var ssid_name = SetupWizard.getDataValue("ssid", basic_node);
var legacyctrls = "Policy Enforcement Firewall";
var isPefInstalled = SetupWizard.isLicInstalled(legacyctrls);
var cpnode = SetupWizard.getDataNode("captive_portal", wlanRow);
var cp_enabled = eval(SetupWizard.getDataValue("enable", cpnode));
var authType = SetupWizard.getDataValue("authentication", wlanRow);
var secnode = SetupWizard.getDataNode(internal_guest, wlanRow);
var secLvl = SetupWizard.getDataValue("security_level", secnode);
var pre_authroleint = SetupWizard.getDataValue("pre_authroleint", wlanRow);
var str ="";
str += "Pre-authentication role: ";
if(isPefInstalled) {
if(isInt) {
if(cp_enabled) {
str += pre_authroleint;
} else {
if(authType == "wpa2" || authType == "wpa" || authType == "dynamic-wep")
str += "logon";
else
str += dflt_role;
}
} else {
str += (secLvl == "level0") ? "guest" : ssid_name+"-guest-logon";
}
} else {
if(isInt) {
str += (cp_enabled) ? pre_authroleint : "logon";
} else {
str += (secLvl == "level0") ? "guest-logon" : ssid_name + "-cp_prof";;
}
}
str += "<br />Post-authentication role: ";
if(isPefInstalled) {
str += (isInt?dflt_role:"guest");
} else {
if(isInt) {
if(authType == "wpa2" || authType == "wpa" || authType == "dynamic-wep" ||
secLvl == "level0") {
str += "guest";
} else {
str += (cp_enabled) ? "guest" : "logon";
}
} else {
str += (secLvl == "level0") ? "logon" : "guest";
}
}
if(isInt) {
if(server_derivedrole == "true")
str += "<br />Server-derived Roles";
}
return str;
}
}
function config_WLAN_finish(){
this.htmlStr = null;
this.init = function(){
SetupWizard.setMainHeader();
var str = "";
str +=SetupWizard.getHeader();
if (SetupWizard.deploy == 'remote' || !isfactoryDefault){
this.final_finish = eval("new final_finish()");
str += this.final_finish.init();
str += SetupWizard.getFooterSummary();
}
str +="<p id='finishbullets'>";
str +="<img src='/images/wizard-finish-arrow.gif'>&nbsp;To configure another WLAN click <a href='#' onClick=\"SetupWizard.chknavigate('WLANLOOP')\" >again</a>.";
if (SetupWizard.deploy == 'remote'){
str +="<br><br><img src='/images/wizard-finish-arrow.gif'>&nbsp;To repeat Wizard for another Group, click <a href='#' onClick=\"SetupWizard.chknavigate('LOOP')\"  class='blue underlined'>again</a>.";
}
if (SetupWizard.deploy == 'remote' || !isfactoryDefault){
str += "<br><br><img src='/images/wizard-finish-arrow.gif'>&nbsp;To complete the Wizard and apply the settings you have specified, click the <b>Finish</b> button below"
}
if(isfactoryDefault && SetupWizard.en_task_list["config_ap"]){
str +="<p class='paragraphSpacing'><img src='/images/wizard-finish-arrow.gif'>&nbsp;Click the <b>Continue</b> button below to configure settings related to the APs managed by this "+SetupWizard.sw_keyword+".</p>";
str += "<p class='paragraphSpacing'><img src='/images/wizard-finish-arrow.gif'>&nbsp;If you wish to bring up the "+SetupWizard.sw_keyword+" first, and configure the APs later, you can <a href=# onClick=\"SetupWizard.chknavigate('FINISH')\">finish now</a>.</p>";
}
str +="</p>";
if (!isfactoryDefault)
str += "<p style='display:none' id='closeMsgId'>&nbsp;<img src='/images/wizard-finish-arrow.gif'/> To return to the Configuration tab, click the <b> Close </b> button below.</p>";
str +="<div id='status_box'></div>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr
if (!(isfactoryDefault && SetupWizard.deploy == 'remote'))
$('#fsummary').css('height', '200');
}
this.validate = function(){
return true;
}
this.writeDataXML = function(){
}
this.summary = function(){
}
}
