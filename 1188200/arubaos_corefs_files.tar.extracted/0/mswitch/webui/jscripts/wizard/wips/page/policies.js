
function Page_Policies() {
var usersData;
var apgroupsData;
var self = this;
self.show = function() {
this.initCopy();
}
self.hide = function () {
var isError = false;
var rows = self.wipsAPGroupList.tablePlugin('getAllData');
WIPS.cp().ap_groups = clone(rows);
var unassigned_ap_groups = [];
var selection = self.wipsList.tablePlugin('getDataSelected', true)[0];
if(!selection) return false;
var proxy_groups = self.apgroupProxy.getAPsForPolicy(selection.name);
var rowsArr  = rows.toString().split(',');
var proxyArr = proxy_groups.toString().split(',');
for (var p = 0; p < proxyArr.length; p++) {
if ($.inArray(proxyArr[p], rowsArr) == -1)
unassigned_ap_groups.push(proxyArr[p]);
}
WIPS.cp().unassigned_ap_groups = clone(unassigned_ap_groups);
if (!isError) {
WIPS.Page.setMenuTextLittle(WIPS.App.Storage.currentPolicy);
}
return !isError;
}
self.initCopy = function () {
var toSelect =  [ '0' ];
var cmd = "show ids profile";
var xml_file = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
usersData = $.fn.ParseXmlFile(xml_file,{
toSelect : toSelect,
include_first_field: false
});
var tmpArr = new Array();
for (var i=0; i<usersData.length; i++) {
var profName = usersData[i][0];
var b_found = false;
var cmd = "show ids profile '" + profName + "'";
var xml_file = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
toSelect =  [ '1' ];
var tmpData = $.fn.ParseXmlFile(xml_file,{
toSelect : toSelect,
include_first_field: false
});
for(var j=0; j<tmpData.length; j++) {
if(tmpData[j][0] != profName) {
b_found = true;
break;
}
}
if(!b_found) {
tmpArr[tmpArr.length] = usersData[i];
}
}
usersData = tmpArr;
toSelect = [ '0' ];
for (var new_pol_name in WIPS.App.Storage.newPolicies) {
usersData.push([new_pol_name]);
};
for (var clone_pol_name in WIPS.App.Storage.clonedPolicies) {
usersData.push([clone_pol_name]);
};
cmd = "show ap-group";
xml_file = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
apgroupsData = $.fn.ParseXmlFile(xml_file,{
toSelect : toSelect,
include_first_field: false
});
if (!defined(self.apgroupProxy)) {
self.apgroupProxy = new WIPS.Model.PoliciesApGroupsProxy(self.start, self.failedLoadAjax);
self.start();
} else {
self.start();
}
}
self.start = function () {
var container = $("#content-wrapper #wips_policy");
self.selectedWIPSName = container.find('#selectedWIPSName');
self.buttonPolicyNew     = container.find("#policy_button_new");
self.buttonPolicyClone   = container.find("#policy_button_clone");
self.buttonPolicyDelete  = container.find("#policy_button_delete");
self.buttonAPGroupAdd    = container.find("#apgroup_button_add");
self.buttonAPGroupRemove = container.find("#apgroup_button_remove");
self.wipsList = container.find('.policy_list');
self.wipsAPGroupList = container.find('.policy_apgroups_list');
self.buttonPolicyNew.button({});
self.buttonPolicyClone.button({});
self.buttonPolicyDelete.button({
init_state: "disabled"
});
self.buttonAPGroupAdd.button({});
self.buttonAPGroupRemove.button({
init_state: "disabled"
});
self.wipsList.tablePlugin({
build_title: true,
build_header: false,
zero_spacing: true,
title_text: 'WIPS Policies',
header_names:['Policy name'],
cells_width:[194],
height: 116,
useRichSelection: false,
usePersistentSelection: true,
handlerAddRow: function() {
},
handlerDeleteRow: function() {
var countRows = self.wipsList.tablePlugin('getCountRows');
var groups = self.apgroupProxy.getAPsForPolicy(WIPS.App.Storage.currentPolicy);
WIPS.App.Storage.deletedPolicies[WIPS.App.Storage.currentPolicy] = {
apgroups: groups
};
if (countRows == 0) {
self.buttonPolicyDelete[0].button.setState('disabled');
}
},
handlerSelectRow: function() {
self.setAPGroupList();
},
handlerDeSelectRow: function() {
}
});
var cellsOptions = [
{
type: 'simple',
name: 'name'
}
];
var cellsOptionsGroup = [
{
type: 'simple',
name: 'name'
}
];
var rowOptions = {
preEditingCondition: function() {
WIPS.Page.currentMenuIsLast();
}
}
self.wipsAPGroupList.tablePlugin({
build_title: true,
build_header: false,
zero_spacing: true,
cells_width:[320],
title_text: 'Policy <span class="selectedWIPSName"></span>&nbsp;is assigned to these AP Groups' ,
height: 116,
useRichSelection: true,
handlerAddRow: function() {
},
handlerDeleteRow: function() {
},
handlerSelectRow: function() {
var selection = self.wipsList.tablePlugin('getDataSelected', true)[0];
if (selection.name.toLowerCase() == 'default') {
self.buttonPolicyDelete[0].button.setState('disabled');
return;
}
self.buttonAPGroupRemove[0].button.setState('active');
},
handlerDeSelectRow: function() {
self.buttonAPGroupRemove[0].button.setState('disabled');
}
});
self.wipsList.tablePlugin('setCellsOptions', cellsOptions);
self.wipsAPGroupList.tablePlugin('setCellsOptions', cellsOptionsGroup);
self.wipsList.tablePlugin('setRowOptions', rowOptions);
self.wipsAPGroupList.tablePlugin('setRowOptions', rowOptions);
self.getWIPSList();
self.buttonPolicyDelete[0].button.clickHandler(self.policyDeleteDialog);
self.buttonAPGroupRemove[0].button.clickHandler(self.apgroupRemoveAction);
self.buttonPolicyNew[0].button.clickHandler(self.policyNewShowDialog);
self.buttonPolicyClone[0].button.clickHandler(self.policyCloneShowDialog);
self.buttonAPGroupAdd[0].button.clickHandler(self.showAPGroupAddDialog);
container.show();
}
self.policyDeleteDialog = function () {
self.showDeleteDialog(self.buttonPolicyDelete);
return true;
}
self.showDeleteDialog = function($parent) {
var selection = self.wipsList.tablePlugin('getDataSelected', true)[0];
$parent.popUpComponent({
controller : {
_constructorController: function() {
$('.delete_item_name').text(selection.name);
},
actionOk:   function() {
self.policyDeleteAction();
this.close();
}
},
view       : '#delete_row',
width      : 100 + (selection.name.length * 7),
shiftTop   : 20,
handlerClose: self.deleteCancel
});
}
self.deleteCancel = function () {
self.refreshPolicyDeleteBtnState();
}
self.showPopUpNewPolicy = function($parent) {
$parent.popUpComponent({
controller : {
_constructorController: function() {
this.$name = this.$container.find('.wips_name');
this.$name.val('New Policy');
WIPS.Page.focustext(this.$body);
},
actionOk:       self.policyNewOK
},
view       : '#policy_new',
width      : 162,
shiftTop   : 20,
handlerClose: self.policyNewCancel
})
}
self.showPopUpClonePolicy = function($parent, name_hint) {
var initData = {
name: name_hint
};
$parent.popUpComponent({
controller : {
_constructorController: function() {
this.$name = this.$container.find('.wips_clone_name');
this.$name.val(this.o.initData.name);
WIPS.Page.focustext(this.$body);
},
actionOk:       self.policyCloneOK
},
view       : '#policy_clone',
width      : 162,
shiftTop   : 20,
initData   : initData,
handlerClose: self.policyCloneCancel
});
}
self.policyDeleteAction = function() {
var selection = self.wipsList.tablePlugin('getNumSelected')[0];
self.wipsList.tablePlugin('deleteRowSelected');
var total     = self.wipsList.tablePlugin('getCountRows');
self.wipsList.tablePlugin('selectRowByNum',
(selection < total) ? selection : total - 1);
}
self.apgroupRemoveAction = function() {
self.wipsAPGroupList.tablePlugin('deleteRowSelected');
self.refreshPolicyDeleteBtnState();
}
self.refreshPolicyDeleteBtnState = function() {
var selection = self.wipsList.tablePlugin('getDataSelected', true)[0];
if (selection.name.toLowerCase() == 'default') {
self.buttonPolicyDelete[0].button.setState('disabled');
return;
}
self.buttonAPGroupAdd[0].button.setState('active');
var groupsCnt = self.wipsAPGroupList.tablePlugin('getCountRows');
if (groupsCnt > 0) {
self.buttonPolicyDelete[0].button.setState('disabled');
return;
}
self.buttonPolicyDelete[0].button.setState('active');
}
self.getWIPSList = function () {
self.wipsList.tablePlugin('deleteRowAll');
self.wipsAPGroupList.tablePlugin('deleteRowAll');
self.wipsList.tablePlugin('addRows', usersData);
if(usersData.length>1)
self.wipsList.tablePlugin('selectRowByNum',(WIPS.App.Storage.currentPolicy == "") ? 0 : WIPS.cp().policyListNum);
}
self.setAPGroupList = function () {
WIPS.Page.enableNavButtons();
self.wipsAPGroupList.tablePlugin('deleteRowAll');
var selection = self.wipsList.tablePlugin('getDataSelected', true)[0];
if (typeof selection == 'undefined')
return;
var selNum = self.wipsList.tablePlugin('getNumSelected', true)[0];
$('.selectedWIPSName').ellipsis(selection.name, 15);
WIPS.App.Storage.currentPolicy = selection.name;
if (typeof WIPS.cp().ap_groups == 'undefined') {
self.apgroupData = self.apgroupProxy.getAPsForPolicy(selection.name);
} else {
self.apgroupData = WIPS.cp().ap_groups;
}
WIPS.setPolicy(selection.name);
WIPS.cp().policyListNum = selNum;
self.wipsAPGroupList.tablePlugin('addRows', self.apgroupData);
self.refreshPolicyDeleteBtnState();
}
self.hideDialogs = function () {
if ($.ui.popUpComponent.activePopUp) {
$.ui.popUpComponent.activePopUp.close();
}
}
self.policyNewShowDialog = function () {
self.hideDialogs();
self.showPopUpNewPolicy(self.buttonPolicyNew);
return true;
}
self.policyNewCancel = function () {
$.fn.unMarkAllErrorElements();
self.buttonPolicyNew[0].button.setState("active");
}
self.policyNewOK = function () {
var result = [];
var valid = true;
var input = this.$body.children('input:text')[0];
var value = $(input).val();
var currentPolicies = self.wipsList.tablePlugin('getAllData', true);
for (var i = 0; i< currentPolicies.length; i++) {
if (value.toLowerCase() == currentPolicies[i].name.toLowerCase()) {
$(input).markAsErrorElement();
$.errorPopup.show("Policy \"" + value + "\" already exists");
valid = false;
}
}
if (valid && value.length > 64) {
$(input).markAsErrorElement();
$.errorPopup.show("Name shouldn't be longer than 64 characters");
valid = false;
}
if (!valid) {
return;
}
var resultInArray = [ value ];
self.wipsList.tablePlugin('addRow', resultInArray);
WIPS.App.Storage.newPolicies[value] = value;
self.selectLastAddedPolicy();
this.close();
}
self.policyCloneShowDialog = function () {
self.hideDialogs();
clearDialogValues($('#policy_clone'));
var globalForClone = {
name:""
};
var selection = self.wipsList.tablePlugin('getDataSelected', true)[0];
if (typeof selection != 'undefined')
globalForClone = selection;
self.showPopUpClonePolicy(self.buttonPolicyClone, globalForClone.name + " COPY");
return true;
}
self.selectLastAddedPolicy = function() {
var last = self.wipsList.tablePlugin('getCountRows');
self.wipsList.tablePlugin('clickOnRowByNum', last - 1);
}
self.policyCloneCancel = function () {
$.fn.unMarkAllErrorElements();
self.buttonPolicyClone[0].button.setState("active");
}
self.policyCloneOK = function () {
var result = [];
var input = this.$body.children('input:text')[0];
var valid = true;
var value = $(input).val();
if (value.length > 64) {
$(input).markAsErrorElement();
$.errorPopup.show("Name shouldn't be longer than 64 characters");
valid = false;
}
if (!valid) {
return;
}
var resultInArray = [ value ];
self.wipsList.tablePlugin('addRow', resultInArray);
WIPS.App.Storage.clonedPolicies[value] = {
source: WIPS.App.Storage.currentPolicy
};
self.selectLastAddedPolicy();
this.actionCancel();
}
self.showPopUpAPGroupAddDialog = function($parent) {
$parent.popUpComponent({
controller : {
_constructorController: function() {
},
actionOk:       self.policyAPGroupAddOK
},
view       : '#apgroup_add',
width      : 162,
shiftTop   : 20,
handlerClose: self.policyAPGroupAddCancel
});
}
self.showAPGroupAddDialog = function () {
self.hideDialogs();
self.showPopUpAPGroupAddDialog(self.buttonAPGroupAdd);
var aGroupsList = $('.popUp_body .wips_apgroup_add_list');
var itemTmpl = aGroupsList.find('.item-template');
$.each(apgroupsData, function(i, val) {
var tmpl = itemTmpl.clone();
var id = 'apgroupsData[' + i + ']';
var n = val[0];
$('input', tmpl).attr('id', id).attr('value', n);
$('label', tmpl).attr('for', id).text(n);
tmpl.children().appendTo(aGroupsList);
});
var currentData = self.wipsAPGroupList.tablePlugin('getAllData', false);
$.each(currentData, function(i, val) {
var n = "input[value='" + val[0] + "']";
$(n).parent().attr('style', 'display: none;');
});
return true;
}
self.getCheckedGroups = function() {
var groups = [];
var aGroupsList = $('.popUp_body .wips_apgroup_add_list');
$('input:checkbox', aGroupsList).each(function() {
if ($(this).attr('checked')) {
groups.push([$(this).attr('value')]);
}
});
return groups;
}
self.policyAPGroupAddOK = function () {
var sel = self.getCheckedGroups();
self.wipsAPGroupList.tablePlugin('addRows', sel);
this.close();
}
self.policyAPGroupAddCancel = function () {
$.fn.unMarkAllErrorElements();
self.buttonAPGroupAdd[0].button.setState("active");
}
}
