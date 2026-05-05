function ports() {
this.feggid = "fePortsGridContainer";
this.geggid = "gePortsGridContainer";
this.init = function() {
this.model  = SDModel.getDataValue("model", SDModel.datasrcNode);
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
str += "<table cellspacing='0' cellpadding='0'>";
str += "<tr><td><div id='"+this.feggid+"'></div></td></tr>";
str += "<tr><td>&nbsp;</td></tr>";
str += "<tr><td><div id='"+this.geggid+"'></div></td></tr>";
str += "<tr><td>&nbsp;</td></tr>";
str += "<tr><td><font style='font-samily:verdana,sans-serif;font-size:11px;font-weight:normal;'>STP for all ports:&nbsp;";
str +="<select name='enstp'>";
str += "<option value='true'>Enabled</option>";
str += "<option value='false'>Disabled</option>";
str +="</select>";
str += "&nbsp;&nbsp;NOTE:&nbsp;&nbsp;STP should be disabled if this "+SetupWizard.sw_keyword+" has only single uplink to the network </font></td></tr>";
str += "</table>";
var vm = SetupWizard.getMainPanel();
vm.innerHTML = str;
this.initGrids();
this.selStp();
SetupWizard.focustext();
}
this.selStp = function() {
var stpId = (SetupWizard.getDataValue("stp_enabled") == "true") ? 0 : 1;
var enStpObj = document.getElementsByName("enstp")[0];
enStpObj[stpId].selected = true;
}
this.initGrids = function(isReadOnly){
var self = this;
var data = {
feports: [],
geports: []
}
for (var typeGrid in data) {
var nvp=null, i=0;
while(nvp=SetupWizard.getRowDataValue(i++, typeGrid)) {
nvp.speedAndDuplex = {
speed: nvp.portspeed,
duplex: nvp.portduplex
}
if (nvp.portmode == 'access') {
nvp.portmode = false;
} else {
nvp.portmode = true;
}
data[typeGrid].push(nvp);
}
}
this.tables = {
feports: $('#' + this.feggid),
geports: $('#' + this.geggid)
}
var sVlanSel = new cVlanSel("nVlan");
sVlanSel.init();
var cellsOptions = [];
var speedDuplexNotEditable = false;
for (var i = 0; i < 2; i++) {
cellsOptions[i] =
[
{
type: 'simple',
name: 'slotport'
},
{
type: isReadOnly ? 'simple' : 'checkbox',
name: 'fe_ge_adminstate'
},
{
type: isReadOnly ? 'simple' : 'checkbox',
name: 'poe'
},
{
type: isReadOnly ? 'simple' : 'checkbox',
name: 'trusted'
},
{
type: isReadOnly ? 'simple' : 'popUp',
name: 'speedAndDuplex',
convertDisplayView: function(newValue, cellObj) {
if(newValue.speed == "autoerr" && newValue.duplex == "autoerr") {
speedDuplexNotEditable = true;
return "N/A";
} else {
speedDuplexNotEditable = false;
return newValue.speed + '/'+ newValue.duplex;
}
},
convertDisplayEdit: function(newValue, cellObj) {
if(newValue.speed == "autoerr" && newValue.duplex == "autoerr") {
speedDuplexNotEditable = true;
return "N/A";
} else {
speedDuplexNotEditable = false;
return newValue.speed + '/'+ newValue.duplex;
}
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
return SDModel.getDataSrc("feportspeed");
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
allowableValues: sVlanSel.items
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
var allVLANS = new cVlanSel("nVlan");
allVLANS.init();
var allItems = allVLANS.items;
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
};
var rowOptions = {
preEditingCondition: function() {
if(SDModel.getDataValue("model", SDModel.datasrcNode) == "Aruba650" || SDModel.getDataValue("model", SDModel.datasrcNode) == "Aruba651"){
this.cells.speedAndDuplex.o.isEditable = false;
}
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
var cellWidth = [30, 90, 30, 90, 110, 90, 90, 140];
var cellHeaderName = ['Port', 'Enabled', 'PoE', 'Trusted', 'Speed/Duplex', 'Native VLAN', 'Trunk Mode', 'VLANs for Trunk Mode'];
var poelic = SetupWizard.isLicInstalled("Power Over Ethernet");
var pos = 4;
if(!WebUtil.isUSBCapable(this.model) || !poelic) {
cellWidth = [30, 90, 90, 110, 90, 90, 140];
cellHeaderName = ['Port', 'Enabled', 'Trusted', 'Speed/Duplex', 'Native VLAN', 'Trunk Mode', 'VLANs for Trunk Mode'];
for (var i = 0; i < 2; i++) {
this.deletePoEObj(cellsOptions[i]);
}
pos = 3;
}
var tableOptions = {
build_title: true,
showResetButton: true,
build_header: true,
zero_spacing: true,
title_text: 'Fast Ethernet',
cells_width: cellWidth,
scroll_width : 0,
header_names: cellHeaderName,
height: isReadOnly ? '100%' : 104
};
this.tables.feports.tablePlugin(tableOptions);
this.tables.feports.tablePlugin('setRowOptions', rowOptions);
this.tables.feports.tablePlugin('setCellsOptions', cellsOptions[0]);
this.tables.feports.tablePlugin('addRows', data.feports, false, {status: 'unchanged'});
tableOptions.title_text = 'Gigabit Ethernet';
cellsOptions[1][pos].popUp_Controller._getPortSpeedInfo = function(){
return SDModel.getDataSrc("geportspeed");
}
cellsOptions[1][pos].popUp_Controller._validate = function(){
var spVal = this.value.speed;
var duVal = this.value.duplex;
var isValid = true;
if(speedDuplexNotEditable) {
isValid = false
SetupWizard.errmsg("Speed/Duplex configuration is not supported.");
}
if(self.model == "Aruba200" ||
self.model == "Aruba800" ||
self.model == "Aruba804" ||
self.model == "Aruba850" ||
self.model == "Aruba3200" ||
self.model == "Aruba3400" ||
self.model == "Aruba3600" ||
self.model == "Aruba620" ||
self.model == "Aruba5000") {
if((spVal == "auto" && duVal != "auto") ||
(spVal != "auto" && duVal == "auto")) {
isValid = false
SetupWizard.errmsg("Please set both Speed and Duplex configuration to 'auto' or other than 'auto'");
}
} else if(self.model == "Aruba6000" ||
self.model == "Aruba2400" ||
self.model == "Aruba2424" ||
self.model == "Aruba2450") {
if((spVal == "auto" && duVal != "auto") ||
(spVal != "auto" && duVal == "auto")) {
isValid = false
SetupWizard.errmsg("Please set both Speed and Duplex configuration to 'auto' or other than 'auto'");
} else if(spVal == "10" || spVal == "100") {
isValid = false
SetupWizard.errmsg("Speed configuration is not supported.");
} else if(duVal == "half") {
isValid = false
SetupWizard.errmsg("Duplex configuration is not supported.");
};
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
this.tables.geports.tablePlugin(tableOptions);
this.tables.geports.tablePlugin('setRowOptions', rowOptions);
this.tables.geports.tablePlugin('setCellsOptions', cellsOptions[1]);
this.tables.geports.tablePlugin('addRows', data.geports, false, {status: 'unchanged'});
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
for (var i in this.tables) {
this.tables[i].tablePlugin('disableEdit', true);
var result = this.tables[i].tablePlugin('getFullDataWithOptions');
for (var j = 0; j < result.length; j++) {
if (result[j].options.status == 'modified') {
var data = result[j].data;
data.portspeed = data.speedAndDuplex.speed;
data.portduplex = data.speedAndDuplex.duplex;
delete data.speedAndDuplex;
data.portmode = ( data.portmode == 'false' ) ? 'access' : 'trunk';
data.porttype = (i == "feports") ? "fastethernet" : "gigabitethernet";
if(SetupWizard.getVlanPortChange("port") == false) {
SetupWizard.setVlanPortChange("port",
SetupWizard.isPortMemberChanged(SetupWizard.getRowDataValue(result[j].options.initSerialNumber, i), data, true));
}
SetupWizard.setRowDataValue(result[j].options.initSerialNumber, i, data);
if(isfactoryDefault){
var portnod =SDModel.workflowNode.getElementsByTagName(i)[0];
var removeflag = ["slotport","porttype"];
var rownd = WebUtil.getChildNodes(portnod)[result[j].options.initSerialNumber];
for (var k=0;k<removeflag.length;k++){
SetupWizard.getDataNode(removeflag[k],rownd).removeAttribute("flag");
}
}
}
}
}
var enStpObj = document.getElementsByName("enstp")[0];
SetupWizard.setDataValue("stp_enabled", enStpObj.value);
}
this.summary = function(){
var pObj = {
feport  : 0,
geport  : 0,
poe     : 0,
trusted : 0,
trmode  : 0
}
var feNvp="", geNvp="", keys="", i=0;
while(feNvp=SetupWizard.getRowDataValue(i++, "feports")) {
pObj.feport+=1;
if(feNvp["poe"] == "true")
pObj.poe+=1;
if(feNvp["trusted"] == "true")
pObj.trusted+=1;
if(feNvp["portmode"] == "trunk")
pObj.trmode+=1;
}
i=0;
while(geNvp=SetupWizard.getRowDataValue(i++, "geports")) {
pObj.geport+=1;
if(geNvp["poe"] == "true")
pObj.poe+=1;
if(geNvp["trusted"] == "true")
pObj.trusted+=1;
if(geNvp["portmode"] == "trunk")
pObj.trmode+=1;
}
var str = "";
str = "Fast Ethernet: "+pObj.feport;
str += "<br />Gigabit Ethernet: "+pObj.geport;
str += "<br />Trusted: "+pObj.trusted;
str += "<br />Trunk Mode: "+pObj.trmode;
return str;
}
}
function config_controller_finish(){
this.htmlStr = null;
this.rebootNeeded = false;
this.init = function(){
SetupWizard.setMainHeader();
var str = ""
if (!isfactoryDefault || SetupWizard.deploy == "local"){
str += SetupWizard.displaySummary();
str += "<p id='finishMsgId'>&nbsp;<img src='/images/wizard-finish-arrow.gif'/> To Complete the Wizard and apply the setting you have specified, click the <b> Finish </b> button below.</p>";
if(!isfactoryDefault)
str += "<p style='display:none' id='closeMsgId'>&nbsp;<img src='/images/wizard-finish-arrow.gif'/> To return to the Configuration tab, click the <b> Close </b> button below.</p>";
str +="<div id='status_box'></div>";
}else if (isfactoryDefault) {
var depolytext ="";
if (SetupWizard.deploy == "remote")
depolytext = "Remote Aps";
else if(SetupWizard.deploy == "default")
depolytext = "Campus WLAN";
str +=  SetupWizard.getHeader();
str +="<p class='paragraphSpacing'>Click the <b>Continue</b> button below to configure settings related to the "+depolytext+" managed by this "+SetupWizard.sw_keyword+".</p>";
str += "<p class='paragraphSpacing'>If you wish to bring up the "+SetupWizard.sw_keyword+" first, and configure the "+depolytext+" later, you can <a href=# onClick=\"SetupWizard.chknavigate('FINISH')\">finish now</a>.</p>";
} else {
str +="<div id='status_box'></div>";
}
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
if(isfactoryDefault && SetupWizard.deploy == "local"){
SetupWizard.run_command = true;
}
if (!isfactoryDefault) {
SetupWizard.run_command = true;
if(SDModel.vp_changes["vlan_flags"] || SDModel.vp_changes["port_flags"] ||
SDModel.vp_changes["role_flags"] || SDModel.vp_changes["controller_ip_flags"] || SDModel.vp_changes["controller_ipv6_flags"]
||SDModel.vp_changes["controller_src_ip_flags"]||SDModel.vp_changes["real_clock_time_flag"]) {
var fsummary = document.getElementById("fsummary");
var hgt = 'height:200px';
fsummary.style.cssText = 'width:90%;'+hgt+ '!important;';
WebUtil.show('finishMsgId', false);
var vm = document.getElementById("status_box");
var str = "";var msgstr = "";
str += "<table class='post_status_box short_status_box' cellpadding='0' cellspacing='0'><tbody>";
str += "<th colspan=2 >Reboot Required</th>";
str += "<tr><td valign='top'><img src='/images/warning-icon-large.gif'/></td><td>";
if(SDModel.vp_changes["real_clock_time_flag"]){
msgstr += SetupWizard.getSwRealClockChangeMsg();
}
if(SDModel.vp_changes["vlan_flags"] || SDModel.vp_changes["port_flags"]) {
msgstr += SetupWizard.getVlanPortChangeMsg();
} else if(SDModel.vp_changes["controller_ip_flags"] && SDModel.vp_changes["controller_ipv6_flags"]&& (msgstr == "")) {
msgstr += SetupWizard.getSwIpAddrChangeMsg("IP and IPv6");
} else if(SDModel.vp_changes["controller_ip_flags"] && (msgstr == "")) {
msgstr += SetupWizard.getSwIpAddrChangeMsg();
} else if(SDModel.vp_changes["controller_ipv6_flags"] && (msgstr == "")){
msgstr += SetupWizard.getSwIpAddrChangeMsg("ipv6");
} else if(SDModel.vp_changes["role_flags"]){
msgstr += SetupWizard.getSwRoleChangeMsg();
} else if (SDModel.vp_changes["controller_src_ip_flags"]){
msgstr +=SetupWizard.getSwSrcIpAddrChangeMsg();
}
if (msgstr == "") return;
this.rebootNeeded = true;
str += msgstr;
str += "</td></tr>";
str += "<tr><td>&nbsp;</td></tr>";
str += "</tbody></table>";
$(vm).html(str);
var vm = document.getElementById("btn_finish");
}
}
if (!isfactoryDefault || SetupWizard.deploy == "local"){
this.getLiceDet();
var port = new ports();
port.model  = SDModel.getDataValue("model", SDModel.datasrcNode);
port.initGrids(true);
var fePortsGridContainer = $('#fePortsGridContainer');
var datafePorts = fePortsGridContainer.tablePlugin('getAllData');
var gePortsGridContainer = $('#gePortsGridContainer');
var datagePorts = gePortsGridContainer.tablePlugin('getAllData');
}
if(!isfactoryDefault) {
if(!$.browser.mozilla)
$('#fsummary').css('height', '200px');
} else {
if($.browser.safari)
$('#fsummary').css('height', '250px');
else if($.browser.msie)
$('#fsummary').css('height', '200px');
}
}
this.getLiceDet = function() {
var $table= $('#licSummTable');
var cellsOptions= [
{
type: 'simple',
name: 'service_type'
},
{
type: 'simple',
name: 'capacity',
ellipsis: 23
},
{
type: 'simple',
name: 'installed',
ellipsis: 20
},
{
type: 'simple',
name: 'expires',
ellipsis: 20
}
]
$table.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
title_text: 'Installed licenses',
scroll: 18,
scroll_width: 0,
height: '100%',
cells_width: [300,60,140,140],
header_names:['Description', 'Capacity', 'Installation Date','Duration']
});
$table.tablePlugin('setCellsOptions', cellsOptions);
$table.tablePlugin('addRows', SetupWizard.dataSrc, false, {status: 'unchanged'});
}
this.validate = function(){
return true;
}
this.writeDataXML = function(){
}
this.summary = function(){
}
}
