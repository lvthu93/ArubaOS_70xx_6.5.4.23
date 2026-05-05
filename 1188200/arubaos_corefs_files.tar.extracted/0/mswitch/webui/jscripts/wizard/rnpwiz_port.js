function rnpwizPort() {
this.geggid = "gePortsGridContainer";
var vlanDataNode = SetupWizard.getDataNode('rnp_networking_vlansid');
var vlanDataNodeLen = WebUtil.getChildNodes(vlanDataNode).length;
var confVlanId1 = [];
for(var vln=0;vln<vlanDataNodeLen;vln++){
var vlan_existing_data_row = WebUtil.getChildNodes(vlanDataNode)[vln];
if(vlan_existing_data_row.getAttribute('flag') != 'delete'){
confVlanId1.push(SetupWizard.getDataValue("vlanid", vlan_existing_data_row));
}
}
var confVlanId = confVlanId1.sort(function(a,b){
return parseInt(a)-parseInt(b)
});
this.init = function() {
SetupWizard.setMainHeader("Specify Port Info for <span style='color:2222cc' class='saucetxt'>"+grpGlobalArr[0]+"</span>");
var str =SetupWizard.getHeader();
str += "<table cellspacing='0' cellpadding='0'>";
str += "<tr><td><div id='"+this.geggid+"'></div></td></tr>";
str += "<tr><td>&nbsp;</td></tr>";
str += "<tr><td>&nbsp;</td></tr></table>";
str += "<div id='popupSpeedDuplex' style='display:none'>";
str += "<table class='popupSpeedDuplex_container'>";
str += "<tr><td>Speed:</td><td>Duplex:</td></tr>";
str += "<tr><td><select class='popupSpeedDuplex_speed'></select></td>";
str += "<td><select class='popupSpeedDuplex_duplex'></select></td>";
str += "</tr></table></div>";
var vm = SetupWizard.getMainPanel();
vm.innerHTML = str;
this.initGrids();
SetupWizard.focustext();
}
this.initGrids = function(isReadOnly){
var self = this;
var data = {
geports: [],
}
for (var typeGrid in data) {
var nvp=null, i=0;
while(nvp=SetupWizard.getRowDataValue(i++, typeGrid)) {
nvp.speedAndDuplex = {
speed: nvp.portspeed,
duplex: nvp.portduplex
}
if (nvp.portmode == "") {
nvp.portmode = false;
} else if (nvp.portmode == "trunk"){
nvp.portmode = true;
}
data[typeGrid].push(nvp);
}
}
this.tables = {
geports: $('#' + this.geggid)
}
var cellsOptions = [
{
type: 'simple',
name: 'slotport'
},
{
type: 'text',
name: 'desc'
},
{
type: isReadOnly ? 'simple' : 'checkbox',
name: 'trustedrn'
},
{
type: isReadOnly ? 'simple' : 'popUp',
name: 'speedAndDuplex',
convertDisplayView: function(newValue, cellObj) {
if(newValue.speed !="" && newValue.duplex!="")
return newValue.speed + '/'+ newValue.duplex;
else
return "auto/auto";
},
convertDisplayEdit: function(newValue, cellObj) {
if(newValue.speed !="" && newValue.duplex!="")
return newValue.speed + '/'+ newValue.duplex;
else
return "auto/auto";
},
popUp_Controller: {
_constructorController: function() {
this.selects = {
speed: this.$body.find('select:eq(0)'),
duplex: this.$body.find('select:eq(1)')
}
this._initSelects();
for(var i in this.selects) {
this.selects[i].val(this.o.initData[i]);
this.selects[i].change(function(){
SetupWizard.clearerrmsg();
})
}
},
_initSelects: function(){
var psp = this._getPortSpeedInfo();
var pdu = SDModel.getDataSrc("portduplex");
for (var i = 0; i < psp.length; i++) {
this.selects.speed.append('<option value="' + psp[i] + '">' + psp[i] + '</option>');
}
for (var i = 0; i < pdu.length; i++) {
this.selects.duplex.append('<option value="' + pdu[i] + '">' + pdu[i] + '</option>');
}
},
_getPortSpeedInfo: function(){
return SDModel.getDataSrc("geportspeed");
},
actionOk: function() {
var valid = true;
this.value = {
speed: this.selects.speed.val(),
duplex: this.selects.duplex.val()
}
if (this._validate()) {
this.o.callback(this.value);
this.close();
}
},
_validate: function() {
var isValid = true;
if( (this.value.speed == "auto" && this.value.duplex != "auto") || (this.value.speed != "auto" && this.value.duplex == "auto")) {
isValid = false;
SetupWizard.errmsg("Please set both Speed and Duplex configuration to 'auto' or other than 'auto'");
}
return isValid;
}
},
popUp_View: '#popupSpeedDuplex',
popUp_width: 151
},
{
type: isReadOnly ? 'simple' : 'select',
name: 'native_vlan',
allowableValues: confVlanId
},
{
type: isReadOnly ? 'simple' : 'checkbox',
name: 'portmode'
},
{
type: isReadOnly ? 'simple' : 'popUp',
name: 'trunkvlan',
popUp_Controller: {
_constructorController: function(){
var self = this;
var data = this.o.initData.split(',');
var allItems = confVlanId;
var $tr = this.$body.find('table.popuptable').find('td:first').html('All VLANs');
this.$all_ports = this.$body.find('select:eq(0)');
this.$all_ports.find('option').remove();
this.$selected_ports = this.$body.find('select:eq(1)');
this.$selected_ports.find('option').remove();
for (var i = 0; i < allItems.length; i++) {
var isSelected = false
for (var j = 0; j < data.length; j++) {
var vlanrange = data[j].split('-');
var vlanid = vlanrange[0];
if (allItems[i]>=vlanid && allItems[i]<=vlanrange[vlanrange.length-1]){
this.$selected_ports.append('<option>' + allItems[i] + '</option>');
isSelected = true;
}
if(isSelected == true)
break;
}
if (!isSelected) {
this.$all_ports.append('<option>' + allItems[i] + '</option>');
}
}
this.$buttonLt = this.$body.find('.btn_lt').button({init_state: "disabled"});
this.$buttonGt = this.$body.find('.btn_gt').button({init_state: "disabled"});
this.$buttonLtLt = this.$body.find('.btn_ltlt').button({init_state: "disabled"});
this.$buttonGtGt = this.$body.find('.btn_gtgt').button({init_state: "disabled"});
this.$body.click(function () {self.setBtnState();});
this.btnLt = function () {
this.tag.$selected_ports.find('option:selected').removeAttr('selected').appendTo(this.tag.$all_ports);
this.tag.$selected_ports.css({"width":"61px"}).css({"width":"60px"});
this.tag.$all_ports.css({"width":"61px"}).css({"width":"60px"});
this.tag.setBtnState();
this.tag.sortSelect(this.tag.$all_ports);
}
this.btnGt = function () {
this.tag.$all_ports.find('option:selected').removeAttr('selected').appendTo(this.tag.$selected_ports);
this.tag.$selected_ports.css({"width":"61px"}).css({"width":"60px"});
this.tag.$all_ports.css({"width":"61px"}).css({"width":"60px"});
this.tag.setBtnState();
this.tag.sortSelect(this.tag.$selected_ports);
}
this.btnLtLt = function () {
this.tag.$selected_ports.find('option').removeAttr('selected').appendTo(this.tag.$all_ports);
this.tag.$selected_ports.css({"width":"61px"}).css({"width":"60px"});
this.tag.$all_ports.css({"width":"61px"}).css({"width":"60px"});
this.tag.setBtnState();
this.tag.sortSelect(this.tag.$all_ports);
}
this.btnGtGt = function () {
this.tag.$all_ports.find('option').removeAttr('selected').appendTo(this.tag.$selected_ports);
this.tag.$selected_ports.css({"width":"61px"}).css({"width":"60px"});
this.tag.$all_ports.css({"width":"61px"}).css({"width":"60px"});
this.tag.setBtnState();
this.tag.sortSelect(this.tag.$selected_ports);
}
this.setBtnState = function () {
var selPorts = this.$selected_ports.find('option:selected');
var allPorts = this.$all_ports.find('option:selected');
var sPorts = this.$selected_ports.find('option');
var aPorts = this.$all_ports.find('option');
if (selPorts.length > 0) {
this.$buttonLt[0].button.setState('active');
this.$buttonLt.find('img').attr('src','/images/wizard-button-lt.gif');
} else {
this.$buttonLt[0].button.setState('disabled');
this.$buttonLt.find('img').attr('src','/images/wizard-button-lt-disabled.gif');
}
if (allPorts.length > 0) {
this.$buttonGt[0].button.setState('active');
this.$buttonGt.find('img').attr('src','/images/wizard-button-gt.gif');
} else {
this.$buttonGt[0].button.setState('disabled');
this.$buttonGt.find('img').attr('src','/images/wizard-button-gt-disabled.gif');
}
if (sPorts.length > 0) {
this.$buttonLtLt[0].button.setState('active');
this.$buttonLtLt.find('img').attr('src','/images/wizard-button-ltlt.gif');
} else {
this.$buttonLtLt[0].button.setState('disabled');
this.$buttonLtLt.find('img').attr('src','/images/wizard-button-ltlt-disabled.gif');
}
if (aPorts.length > 0) {
this.$buttonGtGt[0].button.setState('active');
this.$buttonGtGt.find('img').attr('src','/images/wizard-button-gtgt.gif');
} else {
this.$buttonGtGt[0].button.setState('disabled');
this.$buttonGtGt.find('img').attr('src','/images/wizard-button-gtgt-disabled.gif');
}
}
this.sortSelect = function ($targetObj) {
var arr = [];
$.each($targetObj.find('option'), function () {
arr.push($(this).val());
});
arr.sort();
$targetObj.find('option').remove();
for (var i=0; i<arr.length; i++) {
$targetObj.append('<option>' + arr[i] + '</option>');
}
}
this.setBtnState();
this.$buttonLt[0].button.addHandler(this, 'active', this.btnLt);
this.$buttonGt[0].button.addHandler(this, 'active', this.btnGt);
this.$buttonLtLt[0].button.addHandler(this, 'active', this.btnLtLt);
this.$buttonGtGt[0].button.addHandler(this, 'active', this.btnGtGt);
},
actionOk: function(){
var selected_option = this.$selected_ports.find('option');
var value = '';
$.each(this.$selected_ports.find('option'), function(){
value += $(this).val() + ',';
})
var value = value.slice(0, value.length - 1);
this.o.callback(value);
this.close();
}
},
popUp_View: '#vlan1_3_ports_popup',
popUp_width: 170
}
];
var rowOptions = {
preEditingCondition: function() {
if (this.cells.portmode.getValue() == 'false') {
this.cells.trunkvlan.o.isEditable = false;
} else {
this.cells.trunkvlan.o.isEditable = true;
}
},
handlerChangeCellEdit: function(cell) {
if (cell.o.name == 'portmode') {
if (cell.getValue() == 'true') {
this.cells.trunkvlan.o.isEditable = true;
this.cells.trunkvlan.enableEdit();
} else {
this.cells.trunkvlan.setCurrentValue('');
this.cells.trunkvlan.setValue('');
this.cells.trunkvlan.disableEdit(false);
}
}
}
};
var cellWidth = [60,150,50,110, 100,50,110];
var cellHeaderName = ['Port','Description', 'Trusted','Speed/DupleX', 'Nativ VLAN','Trunk','Trunk VLANs'];
var pos = 6;
var tableOptions = {
build_title: true,
build_header: true,
zero_spacing: true,
title_text: 'Ports',
cells_width: cellWidth,
scroll_width : 15,
header_names: cellHeaderName,
height: isReadOnly ? '100%' : 104
};
this.tables.geports.tablePlugin(tableOptions);
this.tables.geports.tablePlugin('setRowOptions', rowOptions);
this.tables.geports.tablePlugin('setCellsOptions', cellsOptions);
this.tables.geports.tablePlugin('addRows', data.geports, false, {status: 'unchanged'});
cellsOptions[pos].popUp_Controller._getPortSpeedInfo = function(){
return SDModel.getDataSrc("geportspeed");
}
cellsOptions[pos].popUp_Controller._validate = function(){
var spVal = this.value.speed;
var duVal = this.value.duplex;
var isValid = true;
if(grpGlobalArr[1]) {
if((spVal == "auto" && duVal != "auto") || (spVal != "auto" && duVal == "auto")) {
isValid = false
SetupWizard.errmsg("Please set both Speed and Duplex configuration to 'auto' or other than 'auto'");
}
} else if(WebUtil.isUSBCapable(self.model) && self.model != "Aruba620") {
var sportvm = self.tables.geports.tablePlugin('getDataSelected')[0][0];
if(sportvm) {
var sport = sportvm.split("/");
if(parseInt(sport[1]) == 6 || parseInt(sport[1]) == 7) {
if(spVal != "auto" || duVal != "auto") {
isValid = false
SetupWizard.errmsg("Please set both Speed and Duplex configuration to 'auto'");
}
}
}
}
return isValid;
}
};
this.deletePoEObj = function(obj) {
for(var i=0;i< obj.length; i++) {
if(obj[i].name == 'poe') {
obj.splice(i, 1);
}
}
}
this.validate = function() {
return true;
}
this.writeDataXML = function() {
this.writeDataport();
}
this.writeDataport = function() {
for (var i in this.tables) {
this.tables[i].tablePlugin('disableEdit', true);
var result = this.tables[i].tablePlugin('getFullDataWithOptions');
for (var j = 0; j < result.length; j++) {
if (result[j].options.status == 'modified') {
var data = result[j].data;
data.portspeed = data.speedAndDuplex.speed;
data.portduplex = data.speedAndDuplex.duplex;
delete data.speedAndDuplex;
data.trustedrn = ( data.trustedrn == 'false' ) ? 'false' : 'true';
data.portmode = ( data.portmode == 'false' ) ? 'false' : 'true';
data.porttype = "gigabitethernet";
SetupWizard.setRowDataValue(j, "geports", data);
}
}
}
}
this.summary = function(){
var str = "";
var DataNodeLenPort = WebUtil.getChildNodes(SetupWizard.getDataNode('geports')).length;
str = "Port defined: "+DataNodeLenPort;
return str;
}
}
