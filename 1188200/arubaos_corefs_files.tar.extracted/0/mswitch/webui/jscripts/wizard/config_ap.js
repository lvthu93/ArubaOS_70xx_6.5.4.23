function ap_whitelist(){
this.htmlStr = null;
this.init = function() {
var self = this;
this.elt = SetupWizard.getDataNode("config_cp_sec");
var str = SetupWizard.getHeader();
str+= "<div class='c-body'><br /> \
<div id='table_apslist' style='float:left;' ></div> \
<div style='float:left;'><br /> \
<div id='button_ap_add' class='buttonPE'>Add</div><br /><br /> \
<div id='button_ap_delete' class='buttonPE'>Delete</div><br /> \
</div><br /><br /> \
<div id='button_ap_import' class='buttonPE' style='clear:both;'>Import...</div><br /><br /> \
</div>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
this.apsList = $('#table_apslist');
this.buttonAdd = $("#button_ap_add");
this.buttonDelete = $("#button_ap_delete");
this.buttonImport = $("#button_ap_import");
this.buttonAdd.button({});
this.buttonAdd[0].button.addHandler('add', 'active', function() {
self.showAddPopup(self.buttonAdd);
});
this.buttonDelete.button({init_state: "disabled"});
this.buttonDelete[0].button.addHandler('del', 'active', function() {
self.apsList.tablePlugin('deleteRowSelected');
});
this.buttonImport.button({});
this.buttonImport[0].button.addHandler('import', 'active', function() {
self.showImportPopup(self.buttonImport);
});
this.apsList.tablePlugin({
handlerSelectRow: function() {
self.buttonDelete[0].button.setState('active');
},
handlerDeSelectRow: function() {
self.buttonDelete[0].button.setState('disabled');
}
});
var cellsOptions = [
{
type: 'simple',
name: 'mac_address'
}
];
this.apsList.tablePlugin('setCellsOptions', cellsOptions);
var k = 0;
var np = [];
var result = [];
while (np = SetupWizard.getRowData(k++, 'cp_sec_list', this.elt)) {
var nvp = SDModel.getRowDataValueNode(np);
if (np.getAttribute("flag")!="delete") {
result.push(nvp);
}
}
this.apsList.tablePlugin('addRows', result, false, {status: 'unchanged'});
}
this.showAddPopup = function($parent) {
SetupWizard.clearerrmsg();
$parent.popUpComponent({
controller : {
_constructorController: function() {
this.$input = this.$body.find('input');
SetupWizard.focustext();
},
actionOk: function () {
var self = SetupWizard.currPanelFunc;
var mactext = this.$input[0];
var value = WebUtil.trimString(mactext.value);
var list = self.apsList;
value = utilRappPE.getAddressInMacFormat(value);
if (value == "" || value == null) {
SetupWizard.errmsg("Please enter a valid MAC");
mactext.focus();
return;
}
var dataApsList = self.apsList.tablePlugin('getAllData');
for (var i = 0; i < dataApsList.length; i++) {
if (dataApsList[i][0] == value) {
SetupWizard.errmsg("Mac Address " + value + " already entered");
mactext.focus();
return;
}
}
list.tablePlugin('addRow', [value]);
this.close();
}
},
view : '<div><span>MAC address:</span><br/><input type="text" class="mac_input"/></div>',
width: 150
})
}
this.showImportPopup = function ($parent) {
var self = this;
$parent.popUpComponent({
controller : {
_constructorController: function() {
var inputOptions = {
image: "/images/wizard-button-browse.gif",
imageheight : 20,
imagewidth : 63,
width : 157,
imageMarginTop: -1
}
if ($.browser.msie) {
inputOptions.imageheight = 22;
inputOptions.width = 150;
inputOptions.imageMarginTop = -3;
}
$(".input_import_mac").filestyle(inputOptions) ;
$('.input_import_mac').change(function(){
$(this).parent().prev().val($(this).val());
});
},
actionOk: function () {
SetupWizard.clearerrmsg();
var strFunc = "utilRappPE.importAPCallback";
document.importCSVForm.elements["callback"].value = strFunc;
document.importCSVForm.submit();
this.close();
},
actionCancel: function () {
this.close();
}
},
view : "<div id='importMac' class='dialog' style='display: none;clear:both'> \
<div class='dialog_body' style='padding-bottom:0px'> \
<div style='padding-bottom:5px'>.CSV file to import:</div> \
<form style='display: inline;' name='importCSVForm' enctype='multipart/form-data' method='POST' action='/screens/cmnutil/importFile.html' target='wms-cgi-create'> \
<input name='csvFile' type='file' class='text-input input_import_mac' size='20' /><br /> \
<input type='hidden' name='callback' /> \
</form> \
</div> \
</div>",
width: 240
});
}
this.summary = function(pWdlan) {
if (pWdlan == undefined)
pWdlan = SetupWizard.getDataNode("cp_sec_list");
var result = $(pWdlan).find("row[flag!='delete']").length;
var str = result + " entries";
return str;
}
this.validate = function() {
return true;
}
this.writeDataXML = function(){
var self = this;
var tableData = this.apsList.tablePlugin('getFullDataWithOptions');
$.each(tableData, function(i) {
if (tableData[i].options.status != 'unchanged') {
if (tableData[i].options.status == 'new'){
SetupWizard.setRowDataValue(-1, 'cp_sec_list', tableData[i].data, self.elt, true);
} else {
var k = 0;
var idx = -1;
var np = [];
while (np = SetupWizard.getRowData(k++, 'cp_sec_list', self.elt)) {
var nvp = SDModel.getRowDataValueNode(np);
if (tableData[i].data.mac_address == nvp.mac_address) {
idx = k-1;
break;
}
}
if (idx >= 0) {
if (tableData[i].options.status == 'deleted') {
var el =  SetupWizard.getRowData(idx, 'cp_sec_list', self.elt);
if (el.getAttribute("flag")== "add") {
SetupWizard.removeRowData(idx, 'cp_sec_list', self.elt)
} else {
el.setAttribute("flag", "delete");
}
}
}
}
}
});
}
}
function ap_autocert(){
this.htmlStr = null;
this.init= function(){
var self = this;
this.elt = SetupWizard.getDataNode("config_cp_sec");
var autoCert = SetupWizard.getDataValue("auto_cert", this.elt);
var allowAll = SetupWizard.getDataValue("allow_all", this.elt);
var str ="";
str = SetupWizard.getHeader();
str+= "<div class='c-body'><label><input class='input-checkbox' type='checkbox' id='checkbox_auto_cert_prov' />Auto cert provisioning</label> <br /><br /> \
<div class='div_cert_options'> \
<label><input type='radio' class='radio' checked name='allow_cert' id='radio_allow_all_cert' />Allow all</label><br /> \
<label><input type='radio' class='radio' name='allow_cert' id='radio_allow_specific' />Allow specified addresses</label><br /><br /> \
<div class='cert_allow_all'>CAUTION: with this settings any AP will be able to obtain a certificate to communicate with this "+WebUtil.switchKeyword+".</div> \
<div class='cert_speficic_address hidden'>Allow with these address ranges to communicate with this "+WebUtil.switchKeyword+":<br /><br /> \
<div id='table_cert_list'></div> \
<div><br /><div id='button_cert_add' class='buttonPE'>Add</div><br /><br /> \
<div id='button_cert_delete' class='buttonPE'>Delete</div> \
</div> \
<div id='dialog_add_cert_ip' class='dialog' style='display: none;'> \
<div class='dialog_body'> \
IP address range to allow:<br /> \
<input type='text' class='input_cert_ip' maxlength='15' /> - <input type='text' class='input_cert_ip' maxlength='15' /> \
</div> \
</div> \
</div> \
</div>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
this.ipTable = $('#table_cert_list');
var cellsOptions = [
{
type: 'simple',
name: 'start_ip'
},
{
type: 'simple',
name: 'divider',
indicateEmptyValue: '-'
},
{
type: 'simple',
name: 'end_ip'
}
];
this.ipTable.tablePlugin({
handlerSelectRow: function() {
self.buttonDelete[0].button.setState('active');
},
handlerDeSelectRow: function() {
self.buttonDelete[0].button.setState('disabled');
}
});
this.ipTable.tablePlugin('setCellsOptions', cellsOptions);
var k = 0;
var np = [];
var result = [];
while (np = SetupWizard.getRowData(k++, 'auto_cert_ip_list', this.elt)) {
var nvp = SDModel.getRowDataValueNode(np);
if (np.getAttribute("flag")!="delete") {
result.push(nvp);
}
}
this.ipTable.tablePlugin('addRows', result, false, {status: 'unchanged'});
this.checkboxAutoCert = $('#checkbox_auto_cert_prov');
this.radioAllowAll = $('#radio_allow_all_cert');
this.radioAllowSpecific = $('#radio_allow_specific');
this.checkboxAutoCert.click(function() {
SetupWizard.clearerrmsg();
if (this.checked) {
$(".div_cert_options").show();
} else {
$(".div_cert_options").hide();
}
});
this.radioAllowAll.click(function() {
SetupWizard.clearerrmsg();
$(".cert_speficic_address").hide();
$(".cert_allow_all").show();
});
this.radioAllowSpecific.click(function() {
SetupWizard.clearerrmsg();
$(".cert_allow_all").hide();
$(".cert_speficic_address").show();
});
this.buttonAdd = $('#button_cert_add');
this.buttonAdd.button({});
this.buttonAdd[0].button.addHandler('add', 'active', function() {
self.showAddDialog(self.buttonAdd);
});
this.buttonDelete = $('#button_cert_delete');
this.buttonDelete.button({init_state: "disabled"});
this.buttonDelete[0].button.addHandler('delete', 'active', function() {
self.ipTable.tablePlugin('deleteRowSelected');
});
if (autoCert=='true') {
this.checkboxAutoCert[0].checked = true;
this.checkboxAutoCert.click();
this.checkboxAutoCert[0].checked = true;
if (allowAll=='true') this.radioAllowAll.click();
else this.radioAllowSpecific.click();
} else {
this.checkboxAutoCert[0].checked = false;
this.checkboxAutoCert.click();
this.checkboxAutoCert[0].checked = false;
}
}
this.showAddDialog = function($parent) {
var self = this;
$parent.popUpComponent({
controller : {
_constructorController: function() {
SetupWizard.focustext(this.$body[0]);
},
actionOk: function () {
SetupWizard.clearerrmsg();
var self = SetupWizard.currPanelFunc;
var valid  = true;
var result = [];
var $inputs = this.$body.find('input:text');
$.each($inputs, function() {
if (valid) {
var value = $.trim($(this).val());
if (WebUtil.validateIP(value)) {
SetupWizard.errmsg("Invalid IP Address. It should be in the format '12.34.56.78'", this);
valid = false;
}
result.push(value);
if (result.length == 1) result.push('');
}
});
if (valid) {
if (utilRappPE.ip2Num(result[0]) >= utilRappPE.ip2Num(result[2])) {
SetupWizard.errmsg("Start IP should be less than End IP", $inputs[1]);
valid = false;
}
}
if (!valid) {
return;
}
self.ipTable.tablePlugin('addRow', result);
this.close();
}
},
view       : '#dialog_add_cert_ip',
width      : 235
});
}
this.validate = function(){
if (this.checkboxAutoCert[0].checked &&  this.radioAllowSpecific[0].checked) {
if (this.ipTable.tablePlugin('getCountRows') == 0) {
SetupWizard.errmsg('Please specify at least one address range');
return false;
}
}
return true;
}
this.summary = function(pWdlan){
var str ="";
if (pWdlan == undefined) pWdlan = SetupWizard.getDataNode("config_cp_sec");
if (SetupWizard.getDataValue('auto_cert', pWdlan)=='true') {
str+= "Enabled <br />"
str+= SetupWizard.getDataValue('allow_all', pWdlan)=='true' ? "Allow all" : "Allow specified addresses";
} else {
str+= "Disabled";
}
return str;
}
this.writeDataXML=function(){
var self = this;
var tableData = this.ipTable.tablePlugin('getFullDataWithOptions');
$.each(tableData, function(i) {
if (tableData[i].options.status != 'unchanged') {
if (tableData[i].options.status == 'new'){
delete tableData[i].data.divider;
SetupWizard.setRowDataValue(-1, 'auto_cert_ip_list', tableData[i].data, self.elt, true);
} else {
var k = 0;
var idx = -1;
var np = [];
while (np = SetupWizard.getRowData(k++, 'auto_cert_ip_list', self.elt)) {
var nvp = SDModel.getRowDataValueNode(np);
if (tableData[i].data.start_ip == nvp.start_ip && tableData[i].data.end_ip == nvp.end_ip) {
idx = k-1;
}
}
if (idx >= 0) {
if (tableData[i].options.status == 'deleted') {
var el =  SetupWizard.getRowData(idx, 'auto_cert_ip_list', self.elt);
if (el.getAttribute("flag")== "add") {
SetupWizard.removeRowData(idx, 'auto_cert_ip_list', self.elt)
} else {
el.setAttribute("flag", "delete");
}
}
}
}
}
});
SetupWizard.setDataValue('auto_cert', this.checkboxAutoCert[0].checked ? 'true' : 'false', this.elt, true);
SetupWizard.setDataValue('allow_all', this.radioAllowAll[0].checked.toString(), this.elt, true);
}
}
function ap_finish(){
this.htmlStr = null;
this.init= function(){
var str ="";
str += SetupWizard.getHeader();
this.final_finish = eval("new final_finish()");
str += this.final_finish.init();
str += SetupWizard.getFooterSummary();
str += "<p id='finishMsgId'>&nbsp;<img src='/images/wizard-finish-arrow.gif'>&nbsp;To complete the Mobility "+WebUtil.switchKeyword+" Setup, click the <b>finish</b> button below.</p>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
}
this.validate = function(){
return true;
}
this.summary = function(pWdlan){
var str ="";
return str;
}
this.writeDataXML=function(){
}
}
