function rap_prov() {
this.htmlStr = null;
this.init = function() {
if (utilRappPE.showPage (1)) return;
}
this.summary = function(rap) {
var str = "";
if (rap) {
str = SetupWizard.getDataValue("prov_now", rap)=="true" ? "User provisioning" : "Provision later";
} else {
str = $('#step1_yes')[0].checked ? "User provisioning" : "Provision later";
}
return str;
}
this.validate = function() {
return true;
}
this.writeDataXML = function(){
var nvp = null;
var i=0;
var found = false;
var elt = SetupWizard.getDataNode("config_rap");
while(nvp=SetupWizard.getRowDataValue(i++, "raps", elt)) {
if (nvp["groupname"]==SetupWizard.currentGroup) {
found = true;
break;
}
}
nvp = [];
nvp["groupname"]=SetupWizard.currentGroup;
nvp["prov_now"]= $('#step1_yes')[0].checked ? "true" : "false";
SetupWizard.setRowDataValue(found?(i-1):-1, "raps", nvp, elt, true);
}
this.onUnloadPanel = function() {
utilRappPE.moveTemplatesInStorage('rapp');
}
}
function rap_list() {
this.htmlStr = null;
this.reset = function () {
this.getRapsList();
}
this.init = function() {
var self = this;
this.countRapsList = $('#countRapsList');
this.rapsListGroupDefault = $('#rapsListGroupDefault');
this.buttonDelete = $("#step2_button_delete");
this.buttonDeleteAll = $("#step2_button_delete_all");
this.buttonMoveRight = $("#step2_button_gt");
this.buttonMoveLeft = $("#step2_button_lt");
this.buttonMoveAllRight = $("#step2_button_gtgt");
this.buttonMoveAllLeft = $("#step2_button_ltlt");
this.rapsList = $('#rapsList');
this.rapsListFull = $('#rapsListFull');
if (utilRappPE.isReset(2)) this.reset();
if (utilRappPE.showPage (2)) return;
$("#step2_button_import").button({});
$("#step2_button_add").button({});
this.buttonDelete.button({init_state: "disabled"});
this.buttonDeleteAll.button({init_state: "disabled"});
this.buttonMoveRight.button({init_state: "disabled"});
this.buttonMoveLeft.button({init_state: "disabled"});
this.buttonMoveAllRight.button({init_state: "disabled"});
this.buttonMoveAllLeft.button({init_state: "disabled"});
$("#step1_show").unbind('click').click(function() {
$(this).hide();
$("#step1_hide").show();
$("#step1_bottom_table").show();
});
$("#step1_hide").unbind('click').click(function() {
$(this).hide();
$("#step1_show").show();
$("#step1_bottom_table").hide();
});
this.rapsList.tablePlugin({
useRichSelection: true,
handlerAddRow: function() {
var countRows = self.rapsList.tablePlugin('getCountRows');
self.countRapsList.html(countRows);
self.buttonDeleteAll[0].button.setState('active');
self.buttonMoveAllRight[0].button.setState('active');
},
handlerDeleteRow: function() {
var countRows = self.rapsList.tablePlugin('getCountRows');
if (countRows == 0) {
self.buttonDeleteAll[0].button.setState('disabled');
self.buttonMoveAllRight[0].button.setState('disabled');
}
self.countRapsList.html(countRows);
},
handlerSelectRow: function() {
self.buttonDelete[0].button.setState('active');
self.buttonMoveRight[0].button.setState('active');
},
handlerDeSelectRow: function() {
if ( !self.rapsList.tablePlugin('getCountSelectedRows') ) {
self.buttonDelete[0].button.setState('disabled');
self.buttonMoveRight[0].button.setState('disabled');
}
}
});
this.rapsListFull.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
height: 100,
scroll: 18,
cells_width:[123, 127, 171, 127],
header_names:['MAC Address', 'Username', 'Description', 'Ap Name'],
title_text: '<span class="countRapsListGroupDefault">0</span> RAPS Approved for User Provisioning in Group <span class="groupname blue">' + SetupWizard.currentGroup + '</span>' ,
useRichSelection: true
});
this.countRapsListGroupDefault = $('.countRapsListGroupDefault');
this.rapsListGroupDefault.tablePlugin({
useRichSelection: true,
handlerAddRow: function() {
var countRows = self.rapsListGroupDefault.tablePlugin('getCountRows');
self.countRapsListGroupDefault.html(countRows);
self.buttonMoveAllLeft[0].button.setState('active');
},
handlerDeleteRow: function() {
var countRows = self.rapsListGroupDefault.tablePlugin('getCountRows');
self.countRapsListGroupDefault.html(countRows);
if (countRows == 0) {
self.buttonMoveAllLeft[0].button.setState('disabled');
}
},
handlerSelectRow: function() {
self.buttonMoveLeft[0].button.setState('active');
},
handlerDeSelectRow: function() {
if ( !self.rapsListGroupDefault.tablePlugin('getCountSelectedRows') ) {
self.buttonMoveLeft[0].button.setState('disabled');
}
}
})
var cellsOptions = [
{
type: 'simple',
name: 'mac'
},
{
type: 'hidden',
name: 'username'
},
{
type: 'hidden',
name: 'description'
},
{
type: 'hidden',
name: 'apgroup'
},
{
type: 'hidden',
name: 'ap_name'
}
];
var cellsOptionsFull = [
{
type: 'simple',
name: 'mac'
},
{
type            : 'text',
name            : 'username',
ellipsis        : 18,
useMultiEditing : true
},
{
type            : 'text',
name            : 'description',
ellipsis        : 24,
useMultiEditing : true
},
{
type: 'hidden',
name: 'apgroup'
},
{
type            : 'text',
name            : 'ap_name',
ellipsis        : 17,
useMultiEditing : true
}
];
this.rapsListFull.tablePlugin('setCellsOptions', cellsOptionsFull);
this.rapsList.tablePlugin('setCellsOptions', cellsOptions);
this.rapsListGroupDefault.tablePlugin('setCellsOptions', cellsOptions);
this.getRapsList();
this.buttonDeleteAll[0].button.addHandler('deleteAll', 'active', function() {
self.rapsList.tablePlugin('deleteRowAll');
})
this.buttonDelete[0].button.addHandler('delete', 'active', function() {
self.rapsList.tablePlugin('deleteRowSelected');
})
this.buttonMoveRight[0].button.addHandler('moveRight', 'active', function() {
var rowInfo = self.rapsList.tablePlugin('getDataSelected');
self.rapsList.tablePlugin('deleteRowSelected');
self.rapsListGroupDefault.tablePlugin('addRows', rowInfo);
self.rapsListFull.tablePlugin('addRows', rowInfo);
SetupWizard.clearerrmsg();
})
this.buttonMoveAllRight[0].button.addHandler('moveAllRight', 'active', function() {
var rowInfo = self.rapsList.tablePlugin('getAllData');
self.rapsList.tablePlugin('deleteRowAll');
self.rapsListGroupDefault.tablePlugin('addRows', rowInfo);
self.rapsListFull.tablePlugin('addRows', rowInfo);
SetupWizard.clearerrmsg();
})
this.buttonMoveLeft[0].button.addHandler('moveLeft', 'active', function() {
var selectedRowsNumb = self.rapsListGroupDefault.tablePlugin('getNumSelected');
for (var i = 0; i < selectedRowsNumb.length; i++) {
self.rapsList.tablePlugin('addRow', self.rapsListFull.tablePlugin('getDataByNum', selectedRowsNumb[i]) );
}
self.rapsListFull.tablePlugin('deleteRowByNum', selectedRowsNumb);
self.rapsListGroupDefault.tablePlugin('deleteRowSelected');
})
this.buttonMoveAllLeft[0].button.addHandler('moveAllLeft', 'active', function() {
var rowInfo = self.rapsListFull.tablePlugin('getAllData');
self.rapsListFull.tablePlugin('deleteRowAll');
self.rapsListGroupDefault.tablePlugin('deleteRowAll');
self.rapsList.tablePlugin('addRows', rowInfo);
})
$("#step2_button_import")[0].button.addHandler('#step2_button_import','active', this.showImportDialog);
$("#step2_button_add")[0].button.addHandler('#step2_button_add','active', this.showAddDialog);
}
this.getRapsList = function () {
var elt = SetupWizard.getDataNode("config_cmn");
var result = utilRappPE.getDataRows("whitelist", elt);
var raps = [];
var rapsDefault = [];
$.each(result, function() {
var res = [];
res[0] = this['mac_address'];
res[1] = this['user_name'];
res[2] = this['description'];
res[3] = this['apgroup'];
res[4] = this['ap_name'];
this['apgroup'] == SetupWizard.currentGroup ?  rapsDefault.push(res) : raps.push(res);
});
$('#rapsList').tablePlugin('deleteRowAll');
$('#rapsListGroupDefault').tablePlugin('deleteRowAll');
$('#rapsListFull').tablePlugin('deleteRowAll');
$('#rapsList').tablePlugin('addRows', raps);
$('#rapsListGroupDefault').tablePlugin('addRows', rapsDefault);
$('#rapsListFull').tablePlugin('addRows', rapsDefault);
}
this.showImportDialog = function () {
SetupWizard.clearerrmsg();
var self = this;
$("#step2_button_import").popUpComponent({
controller : {
_constructorController: function() {
var inputOptions = {
image: "/images/wizard-button-browse.gif",
imageheight : 26,
imagewidth : 63,
width : 157,
imageMarginTop : -4
}
if ($.browser.msie) {
inputOptions.imageheight = 28;
inputOptions.width = 150;
inputOptions.imageMarginTop = -6;
}
this.$body.find("#input_import").filestyle(inputOptions) ;
utilRappPE.clearDialogValues($('#import'), 'file');
},
actionOk: function () {
var strFunc = "utilRappPE.importCallback";
$("form", this.$body)[0].elements["callback"].value = strFunc;
$("form", this.$body)[0].submit();
this.close();
}
},
view       : '#import',
useClickAway: false,
modal      : true,
width      : 240,
handlerClose: function () {
$("#step2_button_import")[0].button.setState("active");
SetupWizard.clearerrmsg();
}
})
}
this.showAddDialog = function () {
SetupWizard.clearerrmsg();
var self = this;
$("#step2_button_add").popUpComponent({
controller : {
_constructorController: function() {
},
actionOk: function () {
var result = [];
var $inputs = this.$body.find('input:text');
SetupWizard.clearerrmsg();
var valid = true;
$.each($inputs, function() {
var node_name = $.trim($(this).attr("class").replace(/text-input/i, ""));
var value = $(this).val();
if (valid) {
if (node_name == "rap_mac") {
var value = utilRappPE.getAddressInMacFormat(value);
if (value == null) {
SetupWizard.errmsg("Invalid Mac Address. It should be in the format 'ff:ff:ff:ff:ff:ff'", this);
valid = false;
} else {
var duplicate = false;
$.each($('#rapsList').tablePlugin('getAllData'), function() {
if (this[0] == value) {
duplicate = true;
}
});
$.each($('#rapsListGroupDefault').tablePlugin('getAllData'), function() {
if (this[0] == value) {
duplicate = true;
}
});
if (duplicate) {
SetupWizard.errmsg("Mac Address '" + value + "' already entered", this);
valid = false;
}
}
} else if (node_name == "rap_name") {
if (value.length > 64) {
SetupWizard.errmsg("Name shouldn't be longer than 64 characters", this);
valid = false;
}
} else if (node_name == "rap_desc") {
if (value.length > 64) {
SetupWizard.errmsg("Description shouldn't be longer than 64 characters", this);
valid = false;
}
} else if (node_name == "rap_apname") {
if (value.length > 64) {
SetupWizard.errmsg("AP Name shouldn't be longer than 64 characters", this);
valid = false;
}
}
}
result[node_name] = value;
});
if (!valid) {
return;
}
var resultInArray = [];
for (field in result) {
if (field == 'rap_apname') resultInArray.push('');
resultInArray.push(result[ field ]);
}
$('#rapsList').tablePlugin('addRow', resultInArray);
this.close();
}
},
view       : '#add_rap',
useClickAway: false,
modal      : true,
width      : 215,
handlerClose: function () {
$("#step2_button_add")[0].button.setState("active");
SetupWizard.clearerrmsg();
}
})
}
this.summary = function(rap) {
var str = "";
if (rap) {
var currentGroup = SetupWizard.getDataValue("groupname", rap);
var elt = SetupWizard.getDataNode("config_cmn");
var result = utilRappPE.getDataRows("whitelist", elt);
var countOtherRaps = 0;
var countThisRaps = 0;
$.each(result, function() {
this['apgroup'] == currentGroup ?  countThisRaps++ : countOtherRaps++;
});
str = "All Group: " + (countThisRaps + countOtherRaps) + " <br/>  " + currentGroup + " Group: " + countThisRaps;
} else {
if (utilRappPE.isStepActive()) {
var all = $('#rapsList').tablePlugin('getCountRows');
var def = $('#rapsListGroupDefault').tablePlugin('getCountRows');
str = "All Group: " + all + " <br/>  " + SetupWizard.currentGroup + " Group: " + def;
}
}
return str;
}
this.validate = function() {
if ($('#rapsListGroupDefault').tablePlugin('getCountRows') == 0) {
SetupWizard.errmsg("List of RAPs need to be specified");
return false;
}
return true;
}
this.writeDataXML = function(){
var elt = SetupWizard.getDataNode("config_cmn");
utilRappPE.clearAllRows("whitelist", elt);
var tableData = this.rapsListFull.tablePlugin('getAllData');
var tableDataOther = this.rapsList.tablePlugin('getAllData');
var nvp = [];
$.each(tableData, function() {
nvp["mac_address"] = this[0];
nvp["user_name"] = this[1];
nvp["description"] = this[2];
nvp["apgroup"] = SetupWizard.currentGroup;
nvp["ap_name"] = this[4];
SetupWizard.setRowDataValue(-1, "whitelist", nvp, elt, true);
});
var nvp = [];
$.each(tableDataOther, function() {
nvp["mac_address"] = this[0];
nvp["user_name"] = this[1];
nvp["description"] = this[2];
nvp["apgroup"] = this[3]==SetupWizard.currentGroup || this[3] == undefined ? "" : this[3];
nvp["ap_name"] = this[4];
SetupWizard.setRowDataValue(-1, "whitelist", nvp, elt, true);
});
}
}
function rap_instr() {
this.htmlStr = null;
var self = this;
this.init = function() {
if (utilRappPE.showPage (4)) return;
$("#step4_button").button({});
$("#step4_checkbox").click(function() {
if (this.checked) {
$('.switchable_4').show();
} else {
SetupWizard.clearerrmsg();
$('.switchable_4').hide();
}
});
$("#step4_button")[0].button.addHandler('generate', 'active', this.generateAndSave);
utilRappPE.clearDialogValues($('.step4'));
$('.step4 :input').val("");
$('#step4_text').maxlength( {maxCharacters: 256, status: false} );
}
this.generateAndSave = function() {
if (!self.checkIp()) return;
var strFunc = "pdfCallback";
document.generateForm.elements["callback"].value = strFunc;
document.generateForm.submit();
}
pdfCallback = function(strFile) {
window.open(strFile);
}
this.summary = function(rap) {
var str = "";
var no = "Not ";
if (rap && (SetupWizard.getDataValue("prov_now", rap)=="true")) {
if (SetupWizard.getDataValue("instr_enable", rap)=="true") {
no = "";
}
str = no + "Generated";
} else {
if (utilRappPE.isStepActive()) {
if ($("#step4_checkbox")[0].checked) {
no = "";
}
str = no + "Generated";
}
}
return str;
}
this.checkIp = function () {
SetupWizard.clearerrmsg();
var ip = $("#step4_ip");
if ($("#step4_checkbox")[0].checked && ip.val() == "") {
SetupWizard.errmsg("IP address or hostname must be entered", ip[0]);
return false;
}
return true;
}
this.validate = function() {
return this.checkIp();
}
this.writeDataXML = function(){
var elt = SetupWizard.getDataNode("config_rap");
var chk = $("#step4_checkbox")[0].checked;
SetupWizard.setDataValue("instr_enable", chk ? "true" : "false", elt, true);
if (chk) {
SetupWizard.setDataValue("masterip", $("#step4_ip").val(), elt, true);
SetupWizard.setDataValue("instr_txt", $("#step4_text").val(), elt, true);
}
}
}
function config_rap_finish() {
this.htmlStr = null;
this.init = function() {
this.finish = $('#step6_table');
var cellsOptionsFull = [
{
type: 'simple',
name: 'mac_address'
},
{
type: 'simple',
name: 'user_name',
ellipsis: 14
},
{
type: 'simple',
name: 'description',
ellipsis: 46
},
{
type: 'hidden',
name: 'apgroup'
},
{
type: 'simple',
name: 'ap_name',
ellipsis: 18
}
];
this.finish.tablePlugin( {
build_title: true,
build_header: true,
zero_spacing: true,
height: 140,
scroll: 18,
cells_width:[121, 100, 271, 140],
header_names:['MAC Address', 'Username', 'Description', 'Ap Name'],
title_text: '<span class="countRapsListGroupDefault">0</span> RAPS Approved for User Provisioning in Group <span class="groupname">' + SetupWizard.currentGroup + '</span>' ,
useSelection: false
});
this.finish.tablePlugin('setCellsOptions', cellsOptionsFull);
var elt = SetupWizard.getDataNode("config_cmn");
var result = utilRappPE.getDataRows("whitelist", elt);
var raps = [];
$.each(result, function() {
var res = [];
res[0] = this['mac_address'];
res[1] = this['user_name'];
res[2] = this['description'];
res[3] = this['apgroup'];
res[4] = this['ap_name'];
if (this['apgroup'] == SetupWizard.currentGroup) {
raps.push(res);
}
});
this.finish.tablePlugin('deleteRowAll');
this.finish.tablePlugin('addRows', raps);
this.finish.find('.countRapsListGroupDefault').text(this.finish.tablePlugin('getCountRows'));
if (utilRappPE.showPage (6)) return;
$("#step6_again").click(function(){
utilRappPE.moveTemplatesInStorage('rapp');
utilRappPE.enableReset();
SetupWizard.chknavigate('LOOP');
})
}
this.summary = function(pWlan){
return "";
}
this.validate = function() {
return true;
}
this.writeDataXML = function(){
utilRappPE.moveTemplatesInStorage('rapp');
utilRappPE.enableReset();
}
};
