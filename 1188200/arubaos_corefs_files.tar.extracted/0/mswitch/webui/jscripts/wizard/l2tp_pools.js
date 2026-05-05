var initl2tp = false;
function l2tp_pools() {
this.l2tpDataSrc = null;
this.headerkeys = new Array("name", "sipaddr", "eipaddr");
this.$parent_div = $('<div />');
this.init = function() {
var vm="", str="";
SetupWizard.setMainHeader();
str = SetupWizard.getHeader();
str +="<div id='l2tpPoolsTable' />";
vm  = SetupWizard.getMainPanel();
vm.innerHTML = str;
this.initL2tpData();
this.initPeTable();
}
this.initL2tpData = function(get_cnt) {
var ix=0, cnt=0, nv=null, nd=null;
this.l2tpDataSrc = new Array();
var indexfound = false;
if (!isfactoryDefault && !initl2tp) {
initl2tp = true;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "? show vpdn l2tp configuration");
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if (dataNode != null) {
var node = dataNode.getElementsByTagName("data");
for (var i = 0; i < node.length; i++) {
var node_val = node[i].firstChild.nodeValue;
if (node_val.match("IP LOCAL POOLS:")) {
indexfound = true;
}
if (indexfound == true && node_val.match(new RegExp(/(.*): (.*) - (.*)/))) {
var nvp = [];
nvp = {
"eipaddr": WebUtil.trimString(RegExp.$3),
"sipaddr": WebUtil.trimString(RegExp.$2),
"name": WebUtil.trimString(RegExp.$1)
};
SetupWizard.setRowDataValue(-1, "l2tppools", nvp, null, false);
}
}
}
}
nd = SetupWizard.getDataNode("l2tp_config");
while(nv = SetupWizard.getRowData(ix++, "l2tppools", nd)) {
if(nv.getAttribute("flag") == "delete") continue;
if(!get_cnt) {
var nvp = SDModel.getRowDataValueNode(nv);
var nvpJs = this.convXml(nvp);
this.l2tpDataSrc.push(nvpJs);
}
cnt++;
}
if(get_cnt) {
return (cnt);
}
}
this.initPeTable = function () {
var self = this;
$('#l2tpPoolsTable').append(this.$parent_div);
var cellsOptions= [
{
type: 'text',
name: 'name',
ellipsis: 30,
validation: function(newValue, editObj) {
var isValid = true
if (newValue.length < 1 || newValue.length > 63) {
SetupWizard.errmsg("Error: value should be 1-63 chars long", editObj[0]);
isValid = false;
}
return isValid;
}
},
{
type: 'text',
name: 'sipaddr',
ellipsis: 15,
validation: function(newValue, editObj) {
var isValid = true;
var tableSelectedData = self.$parent_div.tablePlugin('getDataSelected', true);
var tableAllData = self.$parent_div.tablePlugin('getAllData');
var dataLen = tableAllData.length;
var selectDataStartIp = WebUtil.Ip2Num(tableSelectedData[0]["sipaddr"].split('.'));
var selectDataEndIp = WebUtil.Ip2Num((tableSelectedData[0]["eipaddr"].split('.')));
var currentIndex = self.$parent_div.tablePlugin('getNumSelected');
if (WebUtil.validateIP(newValue) != "") {
SetupWizard.errmsg("Error: Please enter valid IP address", editObj[0]);
isValid = false;
}
if (isValid == true){if(selectDataStartIp >  selectDataEndIp){
SetupWizard.errmsg("Start IP address should be less than End IP address", editObj[0]);
isValid = false;
}
}
if (isValid == true){
for(var pl = 0; pl < dataLen; pl++){
if (pl != currentIndex[0]) {
var CompareStartIP = WebUtil.Ip2Num(tableAllData[pl][1].split('.'));
var CompareEndIP = WebUtil.Ip2Num(tableAllData[pl][2].split('.'));
if(((selectDataStartIp >= CompareStartIP) && (selectDataStartIp <= CompareEndIP)) || ((selectDataEndIp >= CompareStartIP) && (selectDataEndIp <= CompareEndIP))){
SetupWizard.errmsg("IP range overlapping with IP pool: "+tableAllData[pl][0]+"",  editObj[0]);
isValid = false;
}
}
}
}
if (isValid == true){
if((selectDataEndIp - selectDataStartIp) > 645160){
if(this.o.rowOptions.isUserFill == true){
SetupWizard.errmsg("Cannot create pool, please reduce the number of IP addresses in the system's pools",  editObj[0]);
}else if(this.o.rowOptions.isUserFill == false){
SetupWizard.errmsg("Cannot expand pool, please reduce the number of IP addresses in the system's pools",  editObj[0]);
}
isValid = false;
}
}
if (isValid == true){
if(dataLen > 10){
SetupWizard.errmsg("Reached the maximum number of pools configurable");
isValid = false;
}
}
return isValid;
}
},
{
type: 'text',
name: 'eipaddr',
ellipsis: 15,
validation: function(newValue, editObj) {
var isValid = true
if (WebUtil.validateIP(newValue) != "") {
SetupWizard.errmsg("Error: Please enter valid IP address", editObj[0]);
isValid = false;
}
return isValid;
}
}
]
this.$parent_div.tablePlugin({
build_title: true,
showResetButton: true,
build_header: true,
zero_spacing: true,
title_text: 'IP Address Pools',
scroll: 18,
cells_width:[352, 155, 155],
header_names:['Name', '  Start IP address', 'End IP address'],
handlerSelectRow: function() {
if (self.$parent_div.tablePlugin('getDataSelected')[0][0] != 1 ) $buttonDelete[0].button.setState('active');
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
handlerDeSelectRow: function() {
$buttonDelete[0].button.setState('disabled');
$buttonNew[0].button.setState('active');
$buttonNew.show();
$buttonDelete.show();
$buttonCancel.hide();
$buttonOK.hide();
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
});
this.$parent_div.tablePlugin('setCellsOptions', cellsOptions);
this.$parent_div.tablePlugin('addRows', this.l2tpDataSrc, false, {status: 'unchanged'});
var $containerButtons = $('<div/>');
var $buttonNew = $('<div>New</div>')
.addClass(NOT_DISABLE_TABLE_CLASS)
.button()
.css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide();
var $buttonOK = $('<div>OK</div>').button().hide().css('margin-right', '12px');
$buttonNew[0].button.addHandler('newRow', 'active', function() {
self.$parent_div.tablePlugin('addRow', ['','',''], false, {
isUserFill: true
});
$buttonNew.hide();
$buttonCancel.show();
$buttonOK.show();
$buttonDelete.hide();
});
$buttonCancel[0].button.addHandler('newRow', 'active', function() {
self.$parent_div.tablePlugin('disableEdit',false);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
$buttonOK[0].button.addHandler('newRow', 'active', function() {
self.$parent_div.tablePlugin('disableEdit',true);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
var $buttonDelete = $('<div>Delete</div>').button();
$buttonDelete[0].button.setState('disabled');
$buttonDelete.addClass("notDisableTable");
$containerButtons.append($buttonNew);
$containerButtons.append($buttonOK);
$containerButtons.append($buttonCancel);
$containerButtons.append($buttonDelete);
$('#l2tpPoolsTable').append('<br/>');
$('#l2tpPoolsTable').append($containerButtons);
$buttonDelete[0].button.addHandler('newRow', 'active',function() {
SetupWizard.DelPopUp($buttonDelete,self.$parent_div,true);
$('.layout-table').css('display','inline');
});
this.cancel = function(){
SetupWizard.deletecancel($buttonDelete[0],self.$parent_div);
}
}
this.convXml = function(o) {
var ix=0, ro = [];
for(ix=0; ix<this.headerkeys.length; ix++) {
ro.push(o[this.headerkeys[ix]]);
}
return ro;
}
this.validate = function() {
var valid = this.$parent_div.tablePlugin('disableEdit');
if (valid) {
var result = this.$parent_div.tablePlugin('getAllData', true);
for (var i = 0; i<result.length; i++) {
for (var j = 0; j< result.length; j++) {
if (i==j) break;
if (result[i]['name']==result[j]['name']) {
valid = false;
SetupWizard.errmsg("Pool name '" + result[i]['name'] + "' is duplicate");
}
if (!valid) break;
}
if (!valid) break;
}
}
return valid;
}
this.writeDataXML = function() {
var tableData = this.$parent_div.tablePlugin('getFullDataWithOptions');
var deletedRows = 0;
for (var i = 0; i< tableData.length; i++) {
var status = tableData[i].options.status;
var sn = tableData[i].options.initSerialNumber;
var id = sn;
if (sn >= 0) {
id = sn + deletedRows;
var nd = SetupWizard.getRowData(id, "l2tppools");
while (nd.getAttribute("flag") == "delete") {
deletedRows++;
id++;
nd = SetupWizard.getRowData(id, "l2tppools");
}
}
if (status == 'new' || status == 'modified') {
SetupWizard.setRowDataValue(id, "l2tppools", tableData[i].data);
} else if (status == 'deleted') {
var nd = SetupWizard.getRowData(id, "l2tppools");
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(id, "l2tppools");
} else {
nd.setAttribute("flag","delete");
}
}
}
}
this.summary = function() {
var str = "";
if((SetupWizard.isLicInstalled("VPN Server") ||
SetupWizard.isLicInstalled("Remote APs"))) {
var count = this.initL2tpData(true);
str = "IP address pool: "+count;
} else {
str = "NOT CONFIGURED";
}
return str;
}
}
function config_rap_controller_finish() {
this.htmlStr = null;
this.init = function(){
var str = "";
SetupWizard.setMainHeader();
str = SetupWizard.getHeader();
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
}
this.validate = function(){
return true;
}
this.writeDataXML = function(){
}
this.summary = function(){
}
}
