function rnoteNodeList() {
var nodeListDataNode = SetupWizard.getDataNode('rnp_basic_info');
var nodeListDataNodeLen = WebUtil.getChildNodes(nodeListDataNode).length;
var remoteGrpList = [];
for(var vln=0;vln<nodeListDataNodeLen;vln++){
var nodeList_existing_data_row = WebUtil.getChildNodes(nodeListDataNode)[vln];
if(nodeList_existing_data_row.getAttribute('flag') != 'delete'){
remoteGrpList.push(SetupWizard.getDataValue("rngroupname", nodeList_existing_data_row));
}
}
this.init = function() {
this.$parent_div = $('<div />');
SetupWizard.setMainHeader("Specify Remote Node List");
var str = SetupWizard.getHeader();
str += "<div id='nodeList'></div>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
this.initRnpNodeListTable();
this.createRnpNodeList();
}
this.initRnpNodeListTable = function(get_cnt){
var headerkeysmms = new Array("macaddr", "hostname", "remotegroup");
var ix=0, cnt=0, nv=null, nd=null;
this.vlanDataArrRNL = new Array();
var indexfound = false;
nd = SetupWizard.getDataNode("rn_node_list");
while(nv = SetupWizard.getRowData(ix++, "rnp_node_list", nd)) {
if(nv.getAttribute("flag") == "delete") continue;
if(!get_cnt) {
var nvp = SDModel.getRowDataValueNode(nv);
var nvpJs = this.convXml(nvp,headerkeysmms);
this.vlanDataArrRNL.push(nvpJs);
}
cnt++;
}
if(get_cnt) {
return (cnt);
}
}
this.convXml = function(o,hk) {
var ix=0, ro = [];
for(ix=0; ix<hk.length; ix++) {
ro.push(o[hk[ix]]);
}
return ro;
}
this.createRnpNodeList = function() {
var self = this;
var cellsOptions = [ {
type : 'text',
name : 'macaddr',
validation : function(newValue, editObj) {
var valid = true;
if ( newValue === ""){
editObj[0].select();
SetupWizard.errmsg(editObj[0].value+" is not a valid MAC Address.",editObj[0]);
valid = false;
}
if (newValue !="" && !WebUtil.validateMacAddress(newValue)) {
editObj[0].select();
SetupWizard.errmsg(editObj[0].value+" is not a valid MAC Address.",editObj[0]);
valid = false;
}
return valid;
}
}, {
type : 'text',
name : 'hostname',
ellipsis : 15,
validation : function(newValue, editObj) {
var valid = true;
if (newValue === "") {
editObj[0].select();
SetupWizard.errmsg("Please enter host name.",editObj[0]);
valid = false;
}
return valid;
}
}, {
type : 'select',
name : 'remotegroup',
allowableValues: remoteGrpList,
validation : function(newValue, editObj) {
var valid = true;
if (newValue === "") {
editObj.select();
SetupWizard.errmsg("Profile name can not be blank.",editObj);
valid = false;
}
return valid;
}
}];
this.$parent_div.tablePlugin({
build_title : true,
build_header : true,
zero_spacing : true,
title_text : 'Remote Nodes',
scroll : 20,
height : 100,
cells_width : [ 165, 165, 120 ],
header_names : [ "MAC Address", "Hostname", "Remote group" ],
handlerSelectRow: function() {
if (self.$parent_div.tablePlugin('getDataSelected')[0][0] != 1 )
$buttonDelete[0].button.setState('active');
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
$buttonNew[0].button.setState('disabled');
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
var rowOptions = {
preEditingCondition : function() {
if(this.cells.macaddr.getValue()){
this.cells.macaddr.o.isEditable = false;
}
},
handlerDisableEdit: function() {
var nodeListData = self.$parent_div.tablePlugin('getFullDataWithOptions');
for(var md1=0;md1<nodeListData.length;md1++){
var selectedLineNonodelist = self.$parent_div.tablePlugin('getNumSelected')[0];
if(selectedLineNonodelist !=  md1){
var macAd = nodeListData[md1].data.macaddr;
var selmacAd = nodeListData[selectedLineNonodelist].data.macaddr;
if(macAd === selmacAd){
SetupWizard.errmsg("Same MAC address already exists.");
return false;
}
}
}
}
};
this.$parent_div.tablePlugin('setRowOptions', rowOptions);
this.$parent_div.tablePlugin('setCellsOptions', cellsOptions);
this.$parent_div.tablePlugin('addRows',this.vlanDataArrRNL, false, {status: 'unchanged'});
$('#nodeList').empty();
$('#nodeList').append(this.$parent_div);
var $containerButtons = $('<div/>');
var $buttonNew = $('<div>New</div>')
.addClass(NOT_DISABLE_TABLE_CLASS)
.button()
.css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide();
var $buttonOK = $('<div>OK</div>').button().hide().css('margin-right', '12px');
$buttonNew[0].button.addHandler('newRow', 'active', function() {
self.$parent_div.tablePlugin('addRow', ['','',grpGlobalArr[0]], false, {isUserFill: true});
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
$('#nodeList').append('<br/>');
$('#nodeList').append($containerButtons);
$buttonDelete[0].button.addHandler('newRow', 'active',function() {
SetupWizard.DelPopUp($buttonDelete,self.$parent_div,true);
$('.layout-table').css('display','inline');
});
this.cancel = function(){
SetupWizard.deletecancel($buttonDelete[0],self.$parent_div);
}
}
this.validate = function() {
return true;
}
this.writeDataXML = function() {
this.$parent_div.tablePlugin('disableEdit', true);
var tableData = this.$parent_div.tablePlugin('getFullDataWithOptions');
var deletedRows = 0;
for (var i = 0; i< tableData.length; i++) {
var status = tableData[i].options.status;
var sn = tableData[i].options.initSerialNumber;
var id = sn;
if (sn >= 0) {
id = sn + deletedRows;
var nd = SetupWizard.getRowData(id, "rnp_node_list");
while (nd.getAttribute("flag") == "delete") {
deletedRows++;
id++;
nd = SetupWizard.getRowData(id, "rnp_node_list");
}
}
if (status == 'new') {
tableData[i].data.old_hostname = "";
tableData[i].data.old_remotegroup = "";
SetupWizard.setRowDataValue(id, "rnp_node_list", tableData[i].data);
}
else if(status == 'modified'){
SetupWizard.setRowDataValue(id, "rnp_node_list", tableData[i].data);
}
else if (status == 'deleted') {
var nd = SetupWizard.getRowData(id, "rnp_node_list");
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(id, "rn_node_list");
} else {
nd.setAttribute("flag","delete");
}
}
}
}
this.summary = function() {
var str = "";
var DataNodeLenRNL = WebUtil.getChildNodes(SetupWizard.getDataNode('rnp_node_list')).length;
str = "Remote Node List: "+DataNodeLenRNL;
return str;
}
}
function rnpFinalFinish(){
this.htmlStr = null;
this.init = function(){
SetupWizard.setMainHeader();
var str = "";
str +=SetupWizard.getHeader();
if (SetupWizard.deploy == 'rnprofile' || !isfactoryDefault){
this.final_finish = eval("new final_finish()");
str += this.final_finish.init();
str += SetupWizard.getFooterSummary();
}
str +="<p id='finishbullets'>";
if (SetupWizard.deploy == 'rnprofile'){
str +="<img src='/images/wizard-finish-arrow.gif'>&nbsp;To Complete the Wizard and apply the settings you have specified, click the <b>Finish</b> button below.";
}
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
