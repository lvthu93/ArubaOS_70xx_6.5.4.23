
function Page_Rogue() {
var rulesData;
var MAX_DEFINED_RULES = 32;
var MAX_ENABLED_RULES = 16;
var MAX_SSIDS         = 6;
var alreadyShown = false;
var numbRegExp  = /(^-?\d\d*$)/;
var self = this;
self.show = function() {
this.initCopy();
alreadyShown = true;
}
self.hide = function () {
$.errorPopup.hide();
var rows = self.$tblRogueRules.tablePlugin('getFullDataWithOptions');
var cntNew = 0;
var cntUpd = 0;
var trigger_validation = true;
$.each(rows, function() {
if (this.options.status == "deleted") return true;
if (!trigger_validation) return false;
var apsnumber_least = this.data.rogue_apsnumber.least.length;
var apsnumber_most  = this.data.rogue_apsnumber.most.length;
var signal_max 	    = this.data.rogue_signal.max.length;
var signal_min      = this.data.rogue_signal.min.length;
var ssid_list 		= this.data.rogue_ssid.list.length;
if (apsnumber_least == 0 && apsnumber_most == 0 && signal_max == 0 && signal_min == 0 && ssid_list == 0)
trigger_validation = false;
});
if (!trigger_validation) {
$.errorPopup.show("Each rule must have at least one trigger specified - # of Discovering APs, SNR, or SSID.");
return false;
}
WIPS.App.Storage.rogueRules = [];
$.each(rows, function() {
var rule = {};
if (this.options.status == "deleted") {
rule.action = "delete";
rule.rogue_name = this.data[0];
WIPS.App.Storage.rogueRulesDeleted.push(rule);
}
else {
rule.action = (this.options.status == "modified") ? "update" : this.options.status;
rule.data = clone(this.data);
WIPS.App.Storage.rogueRules.push(rule);
if (this.options.status == "modified")
cntUpd++;
if (this.options.status == "new")
cntNew++;
}
});
var str = "";
var cntDel = WIPS.App.Storage.rogueRulesDeleted.length;
var cntTotalRules = WIPS.App.Storage.rogueRules.length;
if (cntNew > 0) {
var textRule = (cntNew == 1) ? 'rule' : 'rules'
str += cntNew + ' new ' + textRule + ' added';
cntTotalRules = cntTotalRules - cntNew;
}
if (cntUpd > 0) {
if (str != "")
str += "<br />";
var textRule = (cntTotalRules == 1) ? 'rule' : 'rules'
str +=  cntUpd + ' of ' + cntTotalRules + ' ' + textRule + ' modified';
}
WIPS.Page.setMenuTextLittle(str);
return true;
}
self.fillData = function () {
if (self.rogueProxy == null) {
$.each(WIPS.App.Storage.rogueRules, function() {
var el = {};
el.data = [
clone(this.data.rogue_name),
clone(this.data.rogue_apsnumber),
clone(this.data.rogue_signal),
clone(this.data.rogue_ssid),
clone(this.data.rogue_classification),
clone(this.data.rogue_confidence),
clone(this.data.rogue_enabled)];
el.status = clone(this.action);
if (el.status == 'update')
el.status = 'modified';
if (el.status == 'delete')
el.status = 'deleted';
self._data.push(el);
});
}
else {
$.each(self.rogueProxy.getList(), function() {
var el = {};
el.data = clone(this);
el.status = 'unchanged';
self._data.push(el);
});
}
var rowsToDel = [];
var i = 0;
$.each(self._data, function() {
self.$tblRogueRules.tablePlugin('addRow', this.data, null, {
status: this.status
});
if (this.status == 'deleted')
rowsToDel.push(i);
i++;
});
self.$tblRogueRules.tablePlugin('deleteRowByNum', rowsToDel);
}
self.initCopy = function () {
self._data = [];
self.rogueProxy = null;
if (WIPS.App.Storage.rogueRules.length == 0 && !alreadyShown) {
WIPS.Page.disableNavButtons();
self.rogueProxy = new WIPS.Model.RogueListProxy(self.start, self.failedLoadAjax);
self.start();
}
else {
self.start();
}
}
self.failedLoadAjax = function() {
alert('Epic fail');
}
self.start = function () {
WIPS.Page.enableNavButtons();
var container = $("#content-wrapper #wips_rogue");
self.$btnRogueNew     = container.find("#rogue_button_new");
self.$btnRogueNew.addClass("notDisableTable");
self.$btnRogueDelete  = container.find("#rogue_button_delete");
self.$btnRogueDelete.addClass("notDisableTable");
self.$tblRogueRules = container.find('.rogue_list');
self.initButtons();
self.$tblRogueRules.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
showResetButton: true,
title_text: 'Rogue Classification Rules',
header_names:['Rule name',
'# of Discovering APs',
'SNR(dB)',
'SSID',
'Classification',
'Confidence',
'Enabled'],
cells_width:[100, 130, 66, 150, 120, 80, 50],
useRichSelection: false,
scroll: 18,
rowHeight: 19,
handlerAddRow: function() {
var countRows = self.$tblRogueRules.tablePlugin('getCountRows');
if (countRows >= 32) {
self.$btnRogueNew[0].button.setState('disabled');
}
if (ArciHelper.isEms) {
self.$btnRogueNew[0].button.setState('disabled');
}
},
handlerDeleteRow: function() {
var countRows = self.$tblRogueRules.tablePlugin('getCountRows');
if (countRows == 0) {
self.$btnRogueDelete[0].button.setState('disabled');
}
$.errorPopup.hide();
},
handlerSelectRow: function() {
$.errorPopup.hide();
self.$btnRogueDelete[0].button.setState('active');
},
handlerDeSelectRow: function() {
self.$btnRogueDelete[0].button.setState('disabled');
}
});
var rowOptions = {
preEditingCondition: function() {
WIPS.Page.currentMenuIsLast();
if (!this.cells.rogue_enabled.value.current) {
this.cells.rogue_enabled.o.isEditable = self.isMaxDefinedRules();
}
if (this.cells.rogue_classification.getValue() != 'neighbor') {
this.cells.rogue_confidence.o.isEditable = true;
this.cells.rogue_confidence.enableEdit();
} else {
this.cells.rogue_confidence.o.isEditable = false;
}
},
handlerChangeCell: function(cell) {
if (cell.o.name == 'rogue_classification') {
if (cell.getValue() != 'neighbor') {
if (!this.cells.rogue_confidence.o.isEditable) {
this.cells.rogue_confidence.o.isEditable = true;
this.cells.rogue_confidence.enableEdit();
}
} else {
var emptyValue = $.ui.tablePlugin.cellDefaults.indicateEmptyValue;
this.cells.rogue_confidence.setValue(emptyValue);
this.cells.rogue_confidence.setCurrentValue(emptyValue);
this.cells.rogue_confidence.disableEdit(false);
this.cells.rogue_confidence.o.isEditable = false;
}
}
self.checkMaxDefinedRules();
}
}
var cellsOptions = [
{
type: 'text',
name: 'rogue_name',
ellipsis: 13,
validation: function(newValue, editObj) {
var valid = true;
var errors = '';
var tableData = self.$tblRogueRules.tablePlugin('getAllData', true);
var currentIdx = self.$tblRogueRules.tablePlugin('getNumSelected');
for (var i=0; i<tableData.length; i++) {
if (i != currentIdx) {
if (newValue == tableData[i]['rogue_name']) {
$(this.editObj).markAsErrorElement();
errors += 'Rule name already exist.';
valid = false;
}
}
if (!valid) break;
}
var num = parseInt(newValue);
if (newValue == '') {
$(this.editObj).markAsErrorElement();
errors += 'Cannot be blank.';
valid = false;
}
if (!valid) {
$.errorPopup.show(errors);
}
return valid;
}
},
{
type: 'popUp',
name: 'rogue_apsnumber',
convertDisplayView : self.rogue_apsnumber_toView,
convertDisplayEdit : self.rogue_apsnumber_toView,
popUp_Controller: {
_constructorController: function() {
this.$button.addClass("rogue_table_mod");
var val = this.element.data('cell').value.current;
var $number = this.$body.find('.rogue_apsnumber_number');
$number.keypress(function (e){
var charCode = (e.which) ? e.which : e.keyCode;
if (charCode != 37 && charCode != 39 && charCode != 8 && charCode > 31 && (charCode < 48 || charCode > 57)) {
return false;
}
});
if (val.most != "") {
$number.val(val.most);
this.$body.find('.rogue_apsnumber_atmost').attr('checked', 'checked');
} else {
$number.val(val.least);
this.$body.find('.rogue_apsnumber_atleast').attr('checked', 'checked');
}
WIPS.Page.focustext(this.$body);
},
actionOk: function() {
var valid = true;
var validMin = 0;
var validMax = 100;
var $opt = this.$body.find(':radio:checked');
var $number = this.$body.find('.rogue_apsnumber_number');
var number = $number.val();
var empty = (number == '');
var num = parseInt(number);
var errors = '';
if(!empty && (num < validMin || num > validMax)) {
(this.$body.find('.rogue_apsnumber_number')).markAsErrorElement();
(this.$body.find('.rogue_apsnumber_number')).select();
errors += 'Enter a number between ' + validMin + ' & ' + validMax + ', or leave field blank.';
valid = false;
}
if (!valid) {
$.errorPopup.show(errors);
}
if (valid) {
if ($opt.hasClass('rogue_apsnumber_atleast'))
this.value = {
least: number,
most: ''
};
else
this.value = {
least: '',
most: number
};
this.o.callback(this.value);
this.close();
}
}
},
popUp_View: '#rogue_tbl_cell_popUp_apsnumber',
popUp_width: 110
},
{
type: 'popUp',
name: 'rogue_signal',
convertDisplayView : self.rogue_signal_toView,
convertDisplayEdit : self.rogue_signal_toView,
popUp_Controller: {
_constructorController: function() {
this.$button.addClass("rogue_table_mod");
var val = this.element.data('cell').value.current;
var smin = val.min;
var smax = val.max;
this.$body.find('.rogue_signal_min').val(smin);
this.$body.find('.rogue_signal_max').val(smax);
WIPS.Page.focustext(this.$body);
this.$body.find('.rogue_signal_min').keypress(function (e){
var charCode = (e.which) ? e.which : e.keyCode;
if (charCode != 37 && charCode != 39 && charCode != 8 && charCode > 31 && (charCode < 48 || charCode > 57)) {
return false;
}
});
this.$body.find('.rogue_signal_max').keypress(function (e){
var charCode = (e.which) ? e.which : e.keyCode;
if (charCode != 37 && charCode != 39 && charCode != 8 && charCode > 31 && (charCode < 48 || charCode > 57)) {
return false;
}
});
},
actionOk: function() {
var valid = true;
var validMax = 100;
var validMin = 0;
var $min = this.$body.find('.rogue_signal_min');
var $max = this.$body.find('.rogue_signal_max');
var smin = $min.val();
var bmin = (smin != "");
var min  = parseInt(smin);
var smax = $max.val();
var bmax = (smax != "");
var max  = parseInt(smax);
var errors = '';
if (!numbRegExp.test(smin) || !numbRegExp.test(smax)) {
if (!numbRegExp.test(smin)) {
(this.$body.find('.rogue_signal_min')).markAsErrorElement();
errors += 'Minimum value must be a number. ';
}
if (!numbRegExp.test(smax)) {
(this.$body.find('.rogue_signal_max')).markAsErrorElement();
errors += 'Maximum value must be a number. ';
}
valid = false;
} else {
if (bmin && bmax && max <= min) {
(this.$body.find('.rogue_signal_min')).markAsErrorElement();
(this.$body.find('.rogue_signal_min')).select();
errors += 'Maximum value must be greater than minimum value. ';
valid = false;
}
if (max < validMin || max > validMax) {
(this.$body.find('.rogue_signal_max')).markAsErrorElement();
(this.$body.find('.rogue_signal_max')).select();
errors += 'Maximum value must be ' + validMin + ' - ' + validMax + '. ';
valid = false;
}
if (min < validMin || min > validMax) {
(this.$body.find('.rogue_signal_min')).markAsErrorElement();
(this.$body.find('.rogue_signal_min')).select();
errors += 'Minimum value must be ' + validMin + ' - ' + validMax + '. ';
valid = false;
}
}
if (!valid) {
$.errorPopup.show(errors);
}
if (valid) {
this.value = {
min: smin,
max: smax
};
this.o.callback(this.value);
this.close();
}
}
},
popUp_View: '#rogue_tbl_cell_popUp_signal',
popUp_width: 93
},
{
type: 'popUp',
name: 'rogue_ssid',
ellipsis: 25,
convertDisplayView : self.rogue_ssid_toView,
convertDisplayEdit : self.rogue_ssid_toView,
popUp_Controller: {
_constructorController: function() {
this.previosActiveTable=$(window).data('activeTable');
this.previosActiveTable.tablePlugin('setAsInActive');
var val = this.element.data('cell').value.current;
var $is =  $('.popUp_body .wips_rogue_ssid_is');
var $isnot =  $('.popUp_body .wips_rogue_ssid_isnot');
((val.match) ? $is : $isnot).attr('checked', 'checked');
self.ssidList = $('.popUp_body .wips_rogue_ssid_list');
$('.popUp_body .text-input.wips_rogue_rule_name').val('');
var cellsOptions = [
{
type: 'simple',
name: 'name'
}
];
self.wips_ssid_rmBtn = $('.popUp_body .wips_rogue_ssid_button_remove');
self.wips_ssid_addBtn = $('.popUp_body .wips_rogue_ssid_button_add');
self.wips_ssid_rmBtn.button({
init_state: "disabled"
});
var ssidAddInitState = self.ssidList.tablePlugin('getCountRows') >= MAX_SSIDS ? 'disabled' : 'active';
self.wips_ssid_addBtn.button({
init_state: ssidAddInitState
});
WIPS.Page.focustext(this.$body);
self.ssidList.tablePlugin({
build_title: false,
build_header: false,
zero_spacing: true,
header_names:['SSID'],
cells_width:[130],
height: 60,
useRichSelection: false,
handlerAddRow: function() {
},
handlerDeleteRow: function() {
var countRows = self.ssidList.tablePlugin('getCountRows');
if (countRows == 0) {
self.wips_ssid_rmBtn[0].button.setState('disabled');
}
$.errorPopup.hide();
},
catchClickOption: {
cancelBubble: true
},
handlerSelectRow: function() {
self.wips_ssid_rmBtn[0].button.setState('active');
},
handlerDeSelectRow: function() {
self.wips_ssid_rmBtn[0].button.setState('disabled');
}
});
self.ssidList.tablePlugin('deleteRowAll');
self.ssidList.tablePlugin('setCellsOptions', cellsOptions);
self.wips_ssid_rmBtn[0].button.clickHandler(function () {
self.ssidList.tablePlugin('deleteRowSelected');
});
self.wips_ssid_addBtn[0].button.clickHandler(function () {
var validateMaxChar = 256;
var countRows = self.ssidList.tablePlugin('getCountRows');
if (countRows >= MAX_SSIDS) {
var errors = 'Max of ' + MAX_SSIDS + ' SSIDs';
$.errorPopup.show(errors);
return false;
}
var input = $('.popUp_body .text-input.wips_rogue_rule_name');
var inputValue = input.val();
if (inputValue.length >= validateMaxChar) {
var errors = 'SSID can be max ' + validateMaxChar + ' characters';
$.errorPopup.show(errors);
return false;
}
self.ssidList.tablePlugin('addRow', [inputValue]);
input.val('');
});
$.each(val.list, function(i, name) {
self.ssidList.tablePlugin('addRow', [name]);
});
},
actionOk: function() {
var lMatch = false;
var $opt = this.$body.find(':radio:checked');
if ($opt.hasClass('wips_rogue_ssid_is')) {
lMatch = true;
}
var lList = $.map(
self.ssidList.tablePlugin('getAllData'),
function(el) {
return el[0];
}
);
this.value = {
match: lMatch,
list: lList
};
this.o.callback(this.value);
this.close();
},
close: function() {
this.$container.remove();
$(window).data('activeTable', null);
this.previosActiveTable.tablePlugin('setAsActive');
}
},
popUp_View: '#rogue_tbl_cell_popUp_ssid',
popUp_width: 130
},
{
type: 'select',
name: 'rogue_classification',
showEmptyField: false,
allowableValues: ['suspected-rogue', 'neighbor']
},
{
type: 'text',
name: 'rogue_confidence',
convertDisplayView : self.rogue_confidence_toView,
validation: function(newValue, editObj) {
var valid = true;
var validMin = 0;
var validMax = 100;
var errors = '';
var num = parseInt(newValue);
if (newValue != '' && (num < validMin || num > validMax)) {
$(this.editObj).markAsErrorElement();
errors += 'Confidence level should be between ' + validMin + ' and ' + validMax;
valid = false;
}
if (!numbRegExp.test(newValue) && newValue != $.ui.tablePlugin.cellDefaults.indicateEmptyValue) {
$(this.editObj).markAsErrorElement();
errors += 'Value must be a number';
valid = false;
}
if (!valid) {
$.errorPopup.show(errors);
}
return valid;
}
},
{
type: 'checkbox',
name: 'rogue_enabled'
}
];
self.$tblRogueRules.tablePlugin('setRowOptions', rowOptions);
self.$tblRogueRules.tablePlugin('setCellsOptions', cellsOptions);
self.fillData();
self.checkMaxDefinedRules();
container.show();
}
self.rogue_confidence_toView = function(newValue, cellObj){
var s = WIPS.Globals.indicate_empty_value;
if (newValue.length == 0 || newValue == '--')
return s;
s = newValue + '%';
return s;
}
self.rogue_apsnumber_toView = function(newValue, cellObj){
var s = WIPS.Globals.indicate_empty_value;
var bmin = (newValue.least != "");
var bmax = (newValue.most != "");
if (!bmin && !bmax) {
s = WIPS.Globals.indicate_empty_value;
}
else if (bmin && !bmax) {
s = "At Least " + newValue.least;
}
else if (!bmin && bmax) {
s = "At Most " + newValue.most;
}
return s;
}
self.rogue_signal_toView = function(newValue, cellObj){
var s = WIPS.Globals.indicate_empty_value;
var bmin = (newValue.min != "");
var bmax = (newValue.max != "");
if (!bmin && !bmax) {
s = WIPS.Globals.indicate_empty_value;
}
else if (bmin && !bmax) {
s = "Min " + newValue.min;
}
else if (!bmin && bmax) {
s = "Max " + newValue.max;
}
else {
s = newValue.min + " - " + newValue.max;
}
return s;
}
self.rogue_ssid_toView = function(newValue, cellObj){
var s = WIPS.Globals.indicate_empty_value;
if (newValue.list.length == 0)
return s;
s = (newValue.match) ? 'Is: ' : 'Is Not: ';
return s + newValue.list.join(', ');
}
self.initButtons = function() {
self.$btnRogueNew.addClass(WIPS.Globals.event_not_check_table).button({});
self.$btnRogueDelete.button({
init_state: "disabled"
});
self.$btnRogueNew[0].button.clickHandler(function() {
self.$tblRogueRules.tablePlugin('addRow',
['New Rule',
{
least:'',
most:''
},{
min:'',
max:''
},{
match:true,
list:[]
},
'',
'',
false], false, {
handlerDisableEdit: function(flagSave) {
},
isUserFill: true
}
);
self.checkMaxDefinedRules();
});
self.$btnRogueDelete[0].button.clickHandler(self.rogueDeleteDialog);
}
self.rogueDeleteDialog = function () {
self.showDeleteDialog(self.$btnRogueDelete);
return true;
}
self.showDeleteDialog = function($parent) {
var selection = self.$tblRogueRules.tablePlugin('getDataSelected', true)[0];
$parent.popUpComponent({
controller : {
_constructorController: function() {
$('.delete_item_name').text(selection.rogue_name);
},
actionOk:   function() {
self.$tblRogueRules.tablePlugin('deleteRowSelected');
self.$btnRogueNew[0].button.setState('active');
this.close();
}
},
view       : '#delete_row',
width      : 100 + (selection.rogue_name.length * 7),
shiftTop   : 20,
handlerClose: self.deleteCancel
});
}
self.deleteCancel = function () {
var selection = self.$tblRogueRules.tablePlugin('getDataSelected', true);
if (selection && typeof selection[0] == 'undefined') {
self.$btnRogueDelete[0].button.setState("disabled");
} else {
self.$btnRogueDelete[0].button.setState("active");
}
}
self.checkMaxDefinedRules = function() {
if (self.$tblRogueRules.tablePlugin('getCountRows') == MAX_DEFINED_RULES) {
self.$btnRogueNew[0].button.setState('disabled');
}
}
self.isMaxDefinedRules = function() {
var enabled = 0;
$('.rogue_list:first').find('.t_wrapper .t_cell_rogue_enabled').each(function() {
if ($(this).children().length != 0) {
enabled += 1;
}
});
if (enabled < MAX_ENABLED_RULES) {
return true;
} else {
return false;
}
}
}
