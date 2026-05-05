var initstart = false;
function vlanipinterface(){
this.grid = null;
this.dataSrc = [];
this.vnDataSrc = null;
this.vnHeaderKeys = null;
this.vnTblAdp = null;
this.imgStr = "<img src='/images/checkmark.jpg' border='0' />"
this.vlans = [];
this.vlan_pools = [];
this.vlansTable = null;
this.vlanPoolsTable = null;
this.headerkeys = null;
this.hiddenData = new Array();
this.vtbladp = null;
this.dhcpSelect = new Array("None", "Relay to external", "Act as server");
this.dhcpSelectVal=new Array("none", "external", "server");
this.dhcps   = new Array();
this.tbladps = new Array();
this.isMaster = SetupWizard.getDataValue("mode", SetupWizard.getDataNode("controller_mode"));
this.vname = new Array();
this.disableList = ['btn_next'];
this.cvlanid = 1;
var $parentThis = this;
this.selVlan = "";
var vlansTableData = {};
var vlanPoolsTableData = {};
var vlanid_dropdown_list = [];
var vlan1DelValue = new Array();
var vlan1AddValue = new Array();
var isNewVLAN = false;
var VLANNAME_POOL_IDX = 0;
var VLAN_MAPPING_IDX = 1;
var POOL_ACTION_IDX =2;
var VLANNAME_IDX = 0;
var VLAN_POOLMEM_IDX = 1;
var VLAN_OIPADDR_IDX =2;
var VLAN_IPADDR_IDX = 3;
var VLAN_NETMASK_IDX = 4;
var VLAN_NAT_STATUS_IDX =5;
var VLAN_PORTMEM_IDX = 6;
var VLAN_DHCP_IDX = 7;
var POOL_NAMEDVLAN_IDX = 8;
var DFLT_NAMEDVLAN_IDX = 9;
var DHCP_ORIGHELPER_IDX = 10;
var DHCP_IPHELPER_IDX = 11;
var DHCP_NAME_IDX = 12;
var DHCP_NETWORK_IDX = 13;
var DHCP_NETMASK_IDX = 14;
var DHCP_DOMAIN_IDX = 15;
var DHCP_DNS1_IDX = 16;
var DHCP_DNS2_IDX = 17;
var DHCP_WINS1_IDX = 18;
var DHCP_WINS2_IDX = 19;
var DHCP_DEF_ROUTER_IDX = 20;
var VLAN_ACTION_IDX = 21;
var VLAN_IPV6_IDX = 22;
var VLAN_OLDIPV6_IDX = 23;
var vlanDelSts = false;
this.init = function () {
var styleHeaderCellData = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;nowrap;"
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
str += this.getVlanDiv();
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
this.populateVirtualTable();
this.initVLANNameTable();
this.getVlanNames();
this.updateVLANName();
this.initVLANTable();
this.updateButtonStatus();
this.vlanName_text.tablePlugin('clickOnRowByNum', 0);
}
this.updateButtonStatus = function() {
if(this.isMaster == "local") {
this.buttonRemove[0].button.setState('disabled');
this.buttonNew[0].button.setState('disabled');
this.$buttonAdd[0].button.setState('active');
if(   this.selVlan != "All")
this.$buttonDelete[0].button.setState('disabled');
}
}
this.getVlanDiv = function() {
var str = '';
str += '<div id="vlanInterface" style="margin-left: -5px;">';
str += '<table>';
str += '<tr>';
str += '<td valign="top">';
str += '<table>';
str += '<tr> <td> ';
str += '<div id="vlanName_text"  class="vlanNameList" style="margin-top:-1px"></div>';
str += '</td> </tr>';
str += '<tr> <td height="0px"> </td> </tr>';
str += '<tr> <td> ';
str += '<div class="buttonPE step3_button_add">New</div>';
str += '<div class="buttonPE step3_button_remove">Delete</div>';
str += '</td> </tr>';
str += '</table>';
str += '</td>';
str += '<td>';
str += '<table>';
str += '<tr> <td> ';
str += '<div id="vlanInterfaceTable"></div>';
str += '</td> </tr>  ';
str += '</table>';
str += '</td>';
str += '</tr>';
str += '</table>';
str += '</div>';
return str;
}
this.cleanArray  = function (actual){
var arrayName = new Array();
for(var i = 0; i<actual.length; i++){
if (actual[i]){
arrayName.push(actual[i]);
}
}
arrayName.sort();
var newArray=new Array();
label:for(var i=0; i<arrayName.length;i++) {
for(var j=0; j<newArray.length;j++) {
if(newArray[j]==arrayName[i])
continue label;
}
newArray[newArray.length] = arrayName[i];
}
return newArray;
}
this.updateVLANName = function() {
var nvp = new Array();
for(var key in vlanPoolsTableData) {
var newArr = new Array();
if(vlanPoolsTableData[key][POOL_ACTION_IDX] != 'delete') {
newArr['vlan_name'] = key;
nvp.push(newArr);
}
}
var allArr = new Array();
allArr['vlan_name'] = 'All';
nvp.push(allArr);
this.vlanName_text.tablePlugin('deleteRowAll');
this.vlanName_text.tablePlugin('addRows', nvp, false, {status: 'unchanged'});
this.fnSetStyle();
}
this.fnSetStyle = function() {
if($.browser.msie)
$($('#vlanName_text').find('div')[2]).css('width', 125);
else
$($('#vlanName_text').find('div')[2]).css('width', 128);
var t_table_content = $('#vlanName_text .t_table_content');
for(var i=0;i < t_table_content.length; i++) {
var t_row = $(t_table_content[i]).find('.t_row');
for(var j=0;j<t_row.length; j++) {
var expContent = $(t_row[j]).find('.t_cell_vlan_name').html();
if(expContent.indexOf('All') != -1)
$(t_row[j]).css('font-style', 'italic');
}
}
}
this.initVLANNameTable = function () {
var self = this;
var radHeight = $.browser.msie ? 113 : 115;
var radWidth  = $.browser.msie ? 126 : 128;
var $parent_div = $('<div />');
this.vlanName_text = $parent_div;
this.buttonRemove = $("#vlanInterface .step3_button_remove");
this.buttonNew= $("#vlanInterface .step3_button_add");
this.buttonNew.button({});
this.buttonRemove.button({init_state: "disabled"});
$parent_div.tablePlugin({
build_title: true,
build_header: false,
zero_spacing: true,
title_text: 'Named VLANs',
height: radHeight,
cells_width: [radWidth],
scroll_width: 0,
scroll: 7,
usePersistentSelection : true,
handlerSelectRow: function() {
var vlan_name = $parent_div.tablePlugin('getDataSelected', true)[0]['vlan_name'];
$parentThis.selVlan = vlan_name;
$('#selectedVLAName').empty();
var str = "";
if(vlan_name.toLowerCase() == 'all') {
str = "All VLAN IDs";
$parentThis.buttonRemove[0].button.setState('disabled');
$parentThis.$buttonAdd[0].button.setState('disabled');
} else {
$parentThis.buttonRemove[0].button.setState('active');
$parentThis.$buttonAdd[0].button.setState('active');
str = "VLAN IDs for <span id='policy_name'>" + vlan_name + "</span>";
}
$('#selectedVLAName').append(str);
$parentThis.updateVLANTable(vlan_name);
$parentThis.updateButtonStatus();
}
});
var cellsOptions = [
{
type: 'simple',
name: 'vlan_name',
ellipsis: 16
}
];
$parent_div.tablePlugin('setCellsOptions', cellsOptions);
this.buttonNew[0].button.addHandler('add', 'active', function() {
$parentThis.selectVLANName('All');
$parentThis.showPopUpAddVLANNAME(self.buttonNew);
});
this.buttonRemove[0].button.setState('disabled');
this.buttonRemove[0].button.addHandler('edit', 'active', function() {
var vlan_name = $parent_div.tablePlugin('getDataSelected', true)[0]['vlan_name'];
self.buttonRemove.popUpComponent({
controller : {
_constructorController: function() {
},
actionOk: function () {
if(vlanPoolsTableData[vlan_name]) {
$parentThis.removeVLANList(vlan_name);
$parentThis.updateVLANTable($parentThis.selVlan);
vlanPoolsTableData[vlan_name][POOL_ACTION_IDX] = 'delete';
var vlanMap = vlanPoolsTableData[vlan_name][VLAN_MAPPING_IDX];
var vlanMapArr = $parentThis.getVlanPool(vlanMap);
vlanMapArr = self.cleanArray(vlanMapArr);
vlanPoolsTableData[vlan_name][VLAN_MAPPING_IDX]= '';
for(var i=0; i<vlanMapArr; i++) {
if(vlansTableData[vlanMapArr[i]]) {
var vlanPool = vlansTableData[vlanMapArr[i]][VLAN_POOLMEM_IDX];
var vlanPoolArr = vlanPool.split(',');
vlanPoolArr = self.cleanArray(vlanPoolArr);
var newContent = new Array();
for(var j=0; j< vlanPoolArr.length; j++) {
if(vlanPoolArr[j] != vlan_name) {
newContent.push(vlanPoolArr[j]);
}
}
vlansTableData[vlanMapArr[i]][VLAN_POOLMEM_IDX] = newContent.join(',');
vlansTableData[vlanMapArr[i]][VLAN_ACTION_IDX] = 'update';
vlanDelSts = true;
}
}
}
$parent_div.tablePlugin('deleteRowSelected');
$parentThis.vlansTable.tablePlugin('deleteRowAll');
$parentThis.vlanName_text.tablePlugin('clickOnRowByNum', 0);
this.close();
}
},
view       : '#del_item',
modal      : true,
handlerClose:SetupWizard.currPanelFunc.cancel
})
});
this.cancel = function(){
SetupWizard.deletecancel(self.buttonRemove[0],$parent_div);
}
$('#vlanInterface #vlanName_text').append($parent_div);
}
this.removeVLANList = function(vlanName) {
var tmpArray = new Array();
var rowIndex = 0;
var vlanMem = vlanPoolsTableData[vlanName][1].split(',');
if(!vlanList)
vlanList = [];
for (key in  vlansTableData){
var cvid = SetupWizard.getDataValue("switch_ipaddr", SetupWizard.getDataNode("port_config"));
if (cvid == "") cvid = "vlan 1";
cvid = cvid.match(/vlan (.*)/)[1];
var vlanPortMem = vlansTableData[key][VLAN_PORTMEM_IDX];
var vlanPortMemArr = vlanPortMem.split(',');
var found = false;
vlanPortMemArr = $parentThis.cleanArray(vlanPortMemArr);
for (var i=0 ; i < vlanMem.length; i++ ){
if(vlanMem[i] == key)
found = true;
}
if (found == true){
for(var ky=0; ky <vlanPortMemArr.length; ky++) {
$parentThis.addPorttoVLAN1(cvid, vlanPortMemArr[ky]);
}
}
if(vlansTableData[key][1].split(',').length == 1){
if (vlansTableData[key][1] == vlanName){
if(vlansTableData[key][21] == 'add'){
delete (vlansTableData[key]);
} else {
var nd = SetupWizard.getRowData(rowIndex, "vlans");
if(nd != null && nd.getAttribute("flag") == "add") {
vlansTableData[key][VLAN_ACTION_IDX] = 'delete';
}
}
}
}else if (vlansTableData[key][1].match(vlanName)){
var matchstr = vlansTableData[key][1].match(vlanName);
if (matchstr.index != 0)
vlansTableData[key][1] = vlansTableData[key][1].replace(","+vlanName, '')
else
vlansTableData[key][1] = vlansTableData[key][1].replace(vlanName+",", '')
if (vlansTableData[key][VLAN_ACTION_IDX] != 'add')
vlansTableData[key][VLAN_ACTION_IDX] = 'update';
}
rowIndex++;
}
for (var i = 0; i < vlanList.length; i++) {
if( WebUtil.trimString(vlanList[i][0]) == vlanName) {
continue;
}
tmpArray.push(vlanList[i]);
}
vlanList = tmpArray;
var vlanNameList = $('#txt_ssid_table_VLAN_sel');
this.initSelects(vlanNameList, vlanList, null);
}
this.initSelects = function(selectes, arrValue, selValue, isNew) {
selectes.find('option').remove();
if(!isNew)
selectes.append('<option value=""> --NONE-- </option>');
for (var i = 0; i < arrValue.length; i++) {
var displayStr = WebUtil.trimString(arrValue[i][0]);
var selectStr = "";
if(selValue == displayStr)
selectStr = "selected";
selectes.append('<option value="' + displayStr  + '"  ' + selectStr + '>' + displayStr+ '</option>');
}
if(isNew)
selectes.append('<option value="new"> --new-- </option>');
Util.ieIssueFixes('#txt_ssid_table_VLAN_sel');
}
this.showPopUpAddVLANID = function($parent) {
var $parentThis = this;
var radWidth = $.browser.msie ? 160 : 140;
$parent.popUpComponent({
controller : {
_constructorController: function() {
$('#selectedVLANID').append("<span id='policy_name'>" + WebUtil.ellipsis($parentThis.selVlan, 12) + "</span>");
if($parentThis.selVlan.length > 12)
$('#selectedVLANID').attr('title', $parentThis.selVlan);
var vlanname = $parentThis.selVlan;
if(vlanname != 'All')
$parentThis.updateVLANTable(vlanname,true);
for (var i=0; i < vlanid_dropdown_list.length;i++){
$('#newVLANID').append('<option vlaue='+ vlanid_dropdown_list[i]  + '> ' + vlanid_dropdown_list[i] +' </option>')
}
$('#newVLANID').append('<option vlaue="new" style="font-style: italic;">New</option>');
},
actionOk: function () {
$parentThis.vlansTable.tablePlugin('disableEdit',true);
var vlanId = $.trim($('#newVLANID').val());
var valid = true;
if(vlanId.toLowerCase() == 'new') {
isNewVLAN = true;
$parentThis.vlansTable.tablePlugin('addRow', ['','','', '','','','','','','','','','','',''], false, {
handlerDisableEdit: function(flagSave) {
if (this.o.isUserFill) {
if (flagSave) {
isNewVLAN = false;
var tableData = $parentThis.vlansTable.tablePlugin('getFullDataWithOptions');
for(var i=0; i< tableData.length; i++) {
var status = tableData[i].options.status;
if(status == 'new') {
if(vlanPoolsTableData[$parentThis.selVlan]) {
var vlanMap = vlanPoolsTableData[$parentThis.selVlan][VLAN_MAPPING_IDX];
var vlanMapApp = vlanMap.split(',');
vlanMapApp.push(tableData[i].data['vlan_id']);
vlanMapApp = $parentThis.cleanArray(vlanMapApp);
vlanPoolsTableData[$parentThis.selVlan][VLAN_MAPPING_IDX] = vlanMapApp.join(',');
vlanPoolsTableData[$parentThis.selVlan][POOL_ACTION_IDX] = 'update'
}
if(!vlansTableData[tableData[i].data['vlan_id']]) {
vlansTableData[tableData[i].data['vlan_id']] = []
vlansTableData[tableData[i].data['vlan_id']][VLAN_POOLMEM_IDX] = $parentThis.selVlan;
vlansTableData[tableData[i].data['vlan_id']][VLAN_ACTION_IDX] = 'add';
if(vlanPoolsTableData[$parentThis.selVlan])
vlanPoolsTableData[$parentThis.selVlan][POOL_ACTION_IDX] = 'update';
}
else {
var poolMem = vlansTableData[tableData[i].data['vlan_id']][VLAN_POOLMEM_IDX];
var poolMemArr = poolMem.split(',');
poolMemArr.push($parentThis.selVlan);
poolMemArr = $parentThis.cleanArray(poolMemArr);
vlansTableData[tableData[i].data['vlan_id']][VLAN_POOLMEM_IDX] = poolMemArr.join(',');
vlansTableData[tableData[i].data['vlan_id']][VLAN_ACTION_IDX] = 'add';
}
vlansTableData[tableData[i].data['vlan_id']][VLAN_OIPADDR_IDX] = tableData[i].data['vlan_oipaddress'];
vlansTableData[tableData[i].data['vlan_id']][VLANNAME_IDX] = tableData[i].data['vlan_name'];
vlansTableData[tableData[i].data['vlan_id']][VLAN_IPADDR_IDX] = tableData[i].data['vlan_ipaddress'];
vlansTableData[tableData[i].data['vlan_id']][VLAN_NETMASK_IDX] = '';
vlansTableData[tableData[i].data['vlan_id']][VLAN_NAT_STATUS_IDX] = tableData[i].data['nat_status'];
vlansTableData[tableData[i].data['vlan_id']][VLAN_PORTMEM_IDX] = tableData[i].data['vlan_portMembers'];
vlansTableData[tableData[i].data['vlan_id']][VLAN_DHCP_IDX] = tableData[i].data['vlan_dhcp'];
vlansTableData[tableData[i].data['vlan_id']][POOL_NAMEDVLAN_IDX] = '';
vlansTableData[tableData[i].data['vlan_id']][DFLT_NAMEDVLAN_IDX] = '';
vlansTableData[tableData[i].data['vlan_id']][DHCP_ORIGHELPER_IDX] = tableData[i].data['dhcp_orighelper'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_IPHELPER_IDX] = tableData[i].data['dhcp_iphelper'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_NAME_IDX] = tableData[i].data['dhcp_name'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_NETWORK_IDX] = tableData[i].data['dhcp_network'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_NETMASK_IDX] = tableData[i].data['dhcp_netmask'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_DOMAIN_IDX] = tableData[i].data['dhcp_domain'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_DNS1_IDX] = tableData[i].data['dhcp_dns1'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_DNS2_IDX] = tableData[i].data['dhcp_dns2'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_WINS1_IDX] = tableData[i].data['dhcp_wins1'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_WINS2_IDX] = tableData[i].data['dhcp_wins2'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_DEF_ROUTER_IDX] = tableData[i].data['dhcp_def_router'];
vlansTableData[tableData[i].data['vlan_id']][VLAN_IPV6_IDX] = tableData[i].data['vlan_ipv6'];
vlansTableData[tableData[i].data['vlan_id']][VLAN_OLDIPV6_IDX] = tableData[i].data['oldvlan_ipv6'];
if(!vlansTableData[tableData[i].data['vlan_id']])
vlansTableData[tableData[i].data['vlan_id']][VLAN_ACTION_IDX] = 'add';
}
}
}
}
},
isUserFill: true
});
$parentThis.$buttonAdd.hide();
$parentThis.$buttonOK.show();
$parentThis.$buttonCancel.show();
$parentThis.$buttonDelete.hide();
} else if(vlanId == '') {
valid = false;
} else {
var vlan_name = $parentThis.selVlan;
var duplicate = false;
$.each($parentThis.vlansTable.tablePlugin('getAllData', true), function() {
if (this['vlan_id'] == vlanId) {
duplicate = true;
}
});
if (duplicate) {
SetupWizard.errmsg("VLAN Id  already in the list", this);
valid = false;
}
if(vlanPoolsTableData[vlan_name]) {
var polData = vlanPoolsTableData[vlan_name][VLAN_MAPPING_IDX];
var polDataArr = polData.split(',');
polDataArr.push(vlanId);
polDataArr = $parentThis.cleanArray(polDataArr);
var newArr = polDataArr.join(',');
vlanPoolsTableData[vlan_name][VLAN_MAPPING_IDX] = newArr;
vlanPoolsTableData[vlan_name][POOL_ACTION_IDX] = 'update';
}
if(vlansTableData[vlanId]) {
var poolMem = vlansTableData[vlanId][VLAN_POOLMEM_IDX];
var poolMemArr = poolMem.split(',');
poolMemArr.push(vlan_name);
poolMemArr = $parentThis.cleanArray(poolMemArr);
vlansTableData[vlanId][VLAN_POOLMEM_IDX] = poolMemArr.join(',');
vlansTableData[vlanId][VLAN_ACTION_IDX] = 'update';
}
var newArr = new Array();
for(var key in vlansTableData) {
if(key == vlanId)  {
newArr.push(vlansTableData);
}
}
$parentThis.updateVLANTable(vlan_name);
}
SetupWizard.SetKeydownEvent();
if(valid)
this.close();
}
},
view       : '#vlan_id_new',
modal      : true,
width      : $.browser.mozilla ? radWidth+20 :radWidth
})
}
this.updateVLANTable = function(vlan_name,list) {
if(this.vlansTable && list != true)
this.vlansTable.tablePlugin('deleteRowAll');
var arrVLANTable = new Array();
for(var key in vlansTableData) {
if(vlansTableData[key][VLAN_ACTION_IDX] != 'delete') {
var vlan_ipaddress = vlansTableData[key][VLAN_IPADDR_IDX]  !='' && vlansTableData[key][VLAN_NETMASK_IDX] !='' ? vlansTableData[key][VLAN_IPADDR_IDX] + '/' + vlansTableData[key][VLAN_NETMASK_IDX] : vlansTableData[key][VLAN_IPADDR_IDX];
var arrVLANTableData = {
'vlan_id' : key,
'vlan_name' : vlansTableData[key][VLANNAME_IDX] ,
'vlan_pool_member' :  vlansTableData[key][VLAN_POOLMEM_IDX],
'vlan_oipaddress':  vlansTableData[key][VLAN_OIPADDR_IDX],
'vlan_ipaddress' :  vlan_ipaddress,
'vlan_netmask' :  vlansTableData[key][VLAN_NETMASK_IDX],
'nat_status' :  vlansTableData[key][VLAN_NAT_STATUS_IDX],
'vlan_portMembers' : vlansTableData[key][VLAN_PORTMEM_IDX] ,
'vlan_dhcp' :  vlansTableData[key][VLAN_DHCP_IDX],
'pool_namedvlan':  vlansTableData[key][POOL_NAMEDVLAN_IDX],
'dflt_namedvlan' :  vlansTableData[key][DFLT_NAMEDVLAN_IDX],
'dhcp_orighelper' :  vlansTableData[key][DHCP_ORIGHELPER_IDX],
'dhcp_iphelper' :  vlansTableData[key][DHCP_IPHELPER_IDX] ,
'dhcp_name' :  vlansTableData[key][DHCP_NAME_IDX],
'dhcp_network':  vlansTableData[key][DHCP_NETWORK_IDX],
'dhcp_netmask' :  vlansTableData[key][DHCP_NETMASK_IDX],
'dhcp_domain' :  vlansTableData[key][DHCP_DOMAIN_IDX],
'dhcp_dns1' :  vlansTableData[key][DHCP_DNS1_IDX] ,
'dhcp_dns2' :  vlansTableData[key][DHCP_DNS2_IDX],
'dhcp_wins1':  vlansTableData[key][DHCP_WINS1_IDX],
'dhcp_wins2' :  vlansTableData[key][DHCP_WINS2_IDX],
'dhcp_def_router' :  vlansTableData[key][DHCP_DEF_ROUTER_IDX],
'vlan_ipv6' :  vlansTableData[key][VLAN_IPV6_IDX],
'oldvlan_ipv6' :  vlansTableData[key][VLAN_OLDIPV6_IDX]
};
arrVLANTable.push(arrVLANTableData);
}
}
if(vlan_name.toLowerCase() == 'all') {
this.PageControl(arrVLANTable);
}
else {
var newArr = new Array();
vlanid_dropdown_list = [];
for(var i=0; i< arrVLANTable.length;i++) {
if(this.isVlanNamePresent(arrVLANTable[i]['vlan_pool_member'].split(','), vlan_name))  {
newArr.push(arrVLANTable[i]);
}else {
vlanid_dropdown_list.push(arrVLANTable[i]['vlan_id']);
}
}
if(this.vlansTable && list != true)
this.PageControl(newArr);
}
}
this.PageControl = function(VlanDataArray) {
var perPage = 50;
var opened = 1;
var onClass = 'on';
var paginationSelector = '.pages';
$(paginationSelector).html("");
if(VlanDataArray.length>perPage){
dataArr_pagination = VlanDataArray;
this.simplePagination(perPage, opened, onClass, paginationSelector);
}else{
this.vlansTable.tablePlugin('addRows', VlanDataArray, false, {status: 'unchanged'});
}
}
this.simplePagination = function(perPage, opened, onClass, paginationSelector){
var totalRecored = dataArr_pagination.length;
var pagination = $(paginationSelector);
if (totalRecored < perPage) {
pagination.hide();
return;
}
var numberOfPages = Math.ceil(totalRecored / perPage);
var to_append = '<ul class ="pageHolder">';
for (i = 1; i <= numberOfPages; i++) {
to_append += '<li';
if (i === opened) {
to_append += ' class="'+onClass+'"';
this.showPageData(i,numberOfPages,totalRecored,perPage);
}
to_append += '><a href="javascript:void(0)" style="text-decoration: none" onclick="vlanObj.onClickAction('+i+','+numberOfPages+','+totalRecored+','+perPage+');"><span>'+i+'</span></a></li>';
}
pagination.append(to_append);
for(var k=6;k <= numberOfPages;k++){
$('.pageHolder > li')[k-1].style.display='none';
}
}
this.onClickAction = function(clickLiIndex,numberOfPages,totalRecored,perPage){
var curpage = clickLiIndex
var lastpage = numberOfPages;
var startpage = 1;
var endpage = lastpage;
if(clickLiIndex)
if (curpage>2) {
startpage=curpage-2;
}
if ((curpage+2)<lastpage) {
if (lastpage < 4)
endpage=lastpage;
else {
if (curpage<2) {
endpage=5;
} else {
if (curpage<=2)
endpage = 5;
else
endpage=curpage+2;
}
}
} else {
if (lastpage <= 4)
startpage=1;
else
startpage=lastpage-4;
}
if (startpage<endpage){
$('.pageHolder > li').hide();
for (var i=startpage; i<(endpage+1); i++) {
$('.pageHolder > li')[i-1].style.display = 'block';
$('.pageHolder > li > a')[i-1].style.background ='#BBCFE7';
$('.pageHolder > li > a')[i-1].style.color ='#000000';
$('.pageHolder > li > a')[clickLiIndex-1].style.background = "#F3F3F3";
$('.pageHolder > li > a')[clickLiIndex-1].style.color = "#BBCFE7";
}
}
this.showPageData(clickLiIndex,numberOfPages,totalRecored,perPage);
}
this.showPageData = function(clickLiIndex,numberOfPages,totalRecored,perPage){
var pageRemainder = totalRecored % perPage;
var startIndex = "";
var endIndex   = "";
if(clickLiIndex == numberOfPages && pageRemainder>0){
startIndex = totalRecored - pageRemainder;
endIndex   = totalRecored - 1;
}else{
startIndex = (clickLiIndex-1)*perPage;
endIndex   = (startIndex+perPage)-1;
}
$('.t_container').tablePlugin('deleteRowAll');
$('.t_container').tablePlugin('disableEdit', true);
var pageArr5 = new Array();
for(var p=startIndex;p<=endIndex;p++){
pageArr5.push(dataArr_pagination[p]);
}
$('.t_container').tablePlugin('addRows', pageArr5, false, {status: 'unchanged'});
return false;
}
this.isVlanNamePresent = function(nameArray, name) {
for(var i=0;i<nameArray.length; i++) {
if(nameArray[i].toLowerCase() == name.toLowerCase())
return true
}
return false;
}
this.showPopUpAddVLANNAME = function($parent) {
var $parentThis = this;
var radWidth = $.browser.msie ? 178 : 158;
$parent.popUpComponent({
controller : {
_constructorController: function() {
this.$body.find('.name').val('New_Named_VLAN');
SetupWizard.focustext(this.$body.find('.name')[0]);
},
actionOk: function () {
var valid = true;
var $inputs = this.$body.find('.name');
var newVLAN = WebUtil.trimString($inputs[0].value);
if(valid && newVLAN.toLowerCase() == 'all'){
SetupWizard.errmsg('Please enter VLAN Name other than "All"');
$inputs[0].select();
valid = false;
} else if (valid && WebUtil.checkInvalidPasswd_escquote($inputs[0], true)) {
$inputs[0].select();
valid = false;
} else if ( valid && (newVLAN.length < 1 || newVLAN.length > 32 ||  newVLAN.match(/\s/))) {
SetupWizard.errmsg("VLAN Name must be set without a space character and shouldn't be longer than 32 characters");
$inputs[0].select();
valid = false;
}
else if(typeof (parseInt(newVLAN)) === 'number' && !isNaN(parseInt(newVLAN))){
SetupWizard.errmsg("VLAN Name should not start with number.");
$inputs[0].select();
valid = false;
}else {
var duplicate = false;
for(var key in vlanPoolsTableData) {
if (key.toLowerCase() == newVLAN.toLowerCase() && vlanPoolsTableData[key][2] != 'delete') {
duplicate = true;
break;
}
}
if (duplicate) {
SetupWizard.errmsg("VLAN Name  already in the list", this);
$inputs[0].select();
valid = false;
}
}
if(valid) {
var result = new Array();
result['vlan_name'] = newVLAN;
var vlanPoll ={};
vlanPoll[VLANNAME_POOL_IDX] = 'Enabled';
vlanPoll[VLAN_MAPPING_IDX] = '';
vlanPoll[POOL_ACTION_IDX] = 'add';
vlanPoolsTableData[newVLAN] = vlanPoll;
$parentThis.updateVLANName();
$parentThis.selectVLANName(newVLAN);
var newArr = [newVLAN, "", ""];
if(!vlanList)
vlanList = [];
var tl = vlanList.length;
vlanList[tl] = newArr;
var vlanNameList = $('#txt_ssid_table_VLAN_sel');
$parentThis.initSelects(vlanNameList, vlanList, newVLAN);
this.close();
}
SetupWizard.SetKeydownEvent();
}
},
view       : '#vlan_new',
modal      : true,
width      : $.browser.mozilla ? radWidth+20 :radWidth
})
}
this.selectVLANName = function(vlan_name) {
var index = 0;
var tableData = $parentThis.vlanName_text.tablePlugin('getFullDataWithOptions');
for (var i=0; i<tableData.length; i++) {
var status = tableData[i].options.status;
if (status != 'deleted') {
if(vlan_name == tableData[i].data['vlan_name']) {
index = i;
break;
}
}
}
$parentThis.vlanName_text.tablePlugin('clickOnRowByNum', index);
}
this.initVLANTable = function() {
var $parent_div = $('<div />');
this.vlansTable = $parent_div;
var cellsOptions= [
{
type: 'text',
name: 'vlan_id',
validation: function(newValue, editObj) {
var valid = true;
if(!new String( newValue ).match(/^[\d]+$/)) {
editObj[0].select();
SetupWizard.errmsg("Please provide a valid VLAN ID ", editObj[0]);
valid = false;
}
if(valid) {
if(!((parseInt(newValue)  >=1) && (parseInt(newValue) < 4065)))  {
editObj[0].select();
SetupWizard.errmsg("Please provide a valid VLAN ID between 1-4064", editObj[0]);
valid = false;
}
}
if(valid) {
if(isNewVLAN) {
for(var key in vlansTableData) {
if(key == newValue) {
editObj[0].select();
SetupWizard.errmsg("Vlan ID "+ newValue + " already exists", editObj[0]);
valid = false;
break;
}
}
}
}
if(valid) {
isNewVLAN = false;
}
return valid;
}
},
{
type: 'hidden',
name: 'vlan_name'
},
{
type: 'hidden',
name: 'vlan_pool_member'
},
{
type: 'popUp',
name: 'vlan_ipaddress',
popUp_Controller: {
_constructorController: function() {
var id = this.$element.data('cell')
.getParentRow()
.cells['vlan_id']
.getValue();
if (id == 1) {
this.$body.find('.showAll').hide();
this.setWidth(235);
} else {
this.$body.find('.notShowAll').hide();
this.setWidth(259);
}
this.$ip_radio = this.$body.find('.radio-switch:eq(0)');
this.$dhcp_radio = this.$body.find('.radio-switch:eq(1)');
var data = this.o.initData.split('/');
this.$ip_input = this.$body.find('.ip:visible');
this.$mask_input = this.$body.find('.mask:visible');
if (data == 'dhcp-client' ) {
this.$dhcp_radio[0].checked = true;
this.$ip_input[0].disabled = true;
this.$mask_input[0].disabled = true;
} else {
this.$ip_radio[0].checked = true;
this.ip = data[0];
this.mask = data[1];
this.$ip_input.val(data[0]);
this.$mask_input.val(data[1]);
}
this.$ip_radio.click(function(){
$('.ip','.showAll')[0].disabled  = false;
$('.mask','.showAll')[0].disabled  = false;
SetupWizard.clearerrmsg();
});
this.$dhcp_radio.click(function(){
$('.ip','.showAll')[0].disabled  = true;
$('.mask','.showAll')[0].disabled  = true;
SetupWizard.clearerrmsg();
});
SetupWizard.focustext(this.$container);
},
actionOk: function() {
var valid = true;
var dependCell = this.$element.data('cell').getParentRow().cells['vlan_dhcp'];
var vlan_id = $parent_div.tablePlugin('getDataSelected', true)[0]['vlan_id'];
var ipAddrVal = WebUtil.Ip2Num(this.$ip_input.val().split('.'));
var netMaskVal= WebUtil.Ip2Num(this.$mask_input.val().split('.'));
if (this.$ip_radio[0].checked) {
if (WebUtil.validateIP(this.$ip_input.val())) {
SetupWizard.errmsg("Invalid IP Address.", this.$ip_input[0]);
valid = false;
}
if (valid) {
if (WebUtil.validateNetMask(this.$mask_input.val())) {
SetupWizard.errmsg("Invalid Network mask.", this.$mask_input[0]);
valid = false;
}
}
if(valid)
{
if (WebUtil.validateHost(ipAddrVal,netMaskVal)) {
SetupWizard.errmsg("Illegal host portion.",this.$ip_input[0]);
valid = false;
}
}
if(valid)
{
if (WebUtil.validateNetwork(ipAddrVal)) {
SetupWizard.errmsg("Illegal network portion.",this.$ip_input[0]);
valid = false;
}
}
if (valid) {
for(var key in vlansTableData) {
if(vlansTableData[key][VLAN_ACTION_IDX] != 'delete') {
if(vlan_id != key) {
if(vlansTableData[key][VLAN_IPADDR_IDX]  == this.$ip_input.val()) {
SetupWizard.errmsg("VLAN IP Address conflicts with another Interface", this.$ip_input[0]);
valid = false;
break;
}else {
var table_IP_Mask = [vlansTableData[key][VLAN_IPADDR_IDX], vlansTableData[key][VLAN_NETMASK_IDX]], new_IP_Mask = [this.$ip_input.val(), this.$mask_input.val()];
if ((vlansTableData[key][VLAN_IPADDR_IDX] != "") && this.ipSubnetValidation(table_IP_Mask, new_IP_Mask)){
SetupWizard.errmsg("VLAN IP Address conflicts with another Interface", this.$ip_input[0]);
valid = false;
break;
}
}
}
}
}
}
if (valid) {
if(isfactoryDefault &&
WebUtil.isInNetwork("172.16.0.254", "255.255.255.0", this.$ip_input.val())) {
SetupWizard.errmsg("Adding new VLANs / Modifying existing VLANs IP address to 172.16.0.0 subnet is not allowed", this.$ip_input[0]);
valid = false;
}
}
this.value = this.$ip_input.val() + '/'+ this.$mask_input.val();
} else if (this.$dhcp_radio[0].checked) {
var tableData = $parent_div.tablePlugin('getAllData');
var currentIndex = $parent_div.tablePlugin('getNumSelected');
var ip_addr_col = 3;
var dhcpnum = 0;
for(var key in vlansTableData) {
if(vlansTableData[key][VLAN_ACTION_IDX] != 'delete') {
if(key  != vlan_id) {
if (vlansTableData[key][VLAN_IPADDR_IDX].substr(0, 11) == 'dhcp-client') {
dhcpnum++;
}
}
}
}
if (dhcpnum == 4) {
SetupWizard.errmsg("Only 4 VLAN interface can be configured to obtain its IP address via DHCP");
valid = false;
}
this.value = 'dhcp-client';
var disableDHCPcell = true;
dependCell.setValue('none');
dependCell.setCurrentValue('none');
dependCell.value.popUp = 'none';
} else {
valid = false;
}
if (valid) {
this.o.callback(this.value);
if (disableDHCPcell) {
dependCell.disableEdit(false);
} else {
dependCell.enableEdit();
}
this.close();
}
},
ipSubnetValidation: function(arr_IP1_netMask1, arr_IP2_netMask2){
var regex = /^(\d+)\.(\d+)\.(\d+)\.(\d+)$/, i, j, k = 0, ip_mask = [], result = [], IP_info = [arr_IP1_netMask1, arr_IP2_netMask2];
for(i = 0; i < 2; i++){
for(j = 0; j < 2; j++){
ip_mask[k] = IP_info[i][j].match(regex);
var temp = ip_mask[k];
result[k] = (+temp[1]<<24) + (+temp[2]<<16) + (+temp[3]<<8) + (+temp[4]);
k++;
}
}
return (result[0] & result[1]) == (result[2] & result[3]);
}
},
popUp_View: '#vlan1_3_ip_popup',
popUp_width: 322
},
{
type: 'popUp',
name: 'vlan_ipv6',
ellipsis: 30,
popUp_Controller: {
_constructorController: function() {
var id = this.$element.data('cell')
.getParentRow()
.cells['vlan_id']
.getValue();
var data = this.o.initData.split(',');
maskipdata = "";
this.$ipv6_input = this.$body.find('.mip:visible');
this.$mask_input = this.$body.find('.mmask:visible');
$(".popUp_container").css("width","300px");
this.addButton('Add','Add');
this.addButton('Delete','Remove');
$(".popUp_button div").eq(2).css({"position": "absolute","right":"10px","top":"15px"});
$(".popUp_button div:last").removeClass('buttonPE-active').addClass('buttonPE-disabled');
$(".popUp_button div:last").css({"position": "absolute","right":"10px","top":"43px"});
this.ip = data[0];
this.mask = data[1];
this.$showAll = this.$body.find('#showAllipv6IPs:visible');
maskipdata = '<select id="secondaryIpList" size="3" multiple="multiple" onChange="activateDelete()" style="width: 70%;">';
if(data.length >= 1){
for (var i = 0; i < data.length; i++) {
if(data[i] != "")
maskipdata += '<option>' + data[i] + '</option>';
}
if(isfactoryDefault && data[0]!="" && data.length > 0){
$(".popUp_button div").eq(2).removeClass('buttonPE-active').addClass('buttonPE-disabled');
$(".popUp_button div").eq(2).attr('disabled','disabled');
}
if(!isfactoryDefault && data.length == 3){
$(".popUp_button div").eq(2).removeClass('buttonPE-active').addClass('buttonPE-disabled');
$(".popUp_button div").eq(2).attr('disabled','disabled');
}
}
maskipdata += '</select>';
this.$showAll.html(maskipdata);
SetupWizard.focustext(this.$container);
},
actionRemove: function() {
$('#secondaryIpList option:selected').remove();
$(".popUp_button div:last").removeClass('buttonPE-active').addClass('buttonPE-disabled');
},
actionAdd: function() {
var valid = true;
var newmaskipdata = "";
var vlan_id = $parent_div.tablePlugin('getDataSelected', true)[0]['vlan_id'];
if($(".popUp_button div").eq(2).attr('disabled') != 'disabled'){
if (vlan_id && (this.$ipv6_input.val() != "")) {
if (WebUtil.validateIPv6(this.$ipv6_input.val())) {
SetupWizard.errmsg("Invalid IPV6 Address. It should be in the format '2002:c0a8:101::42:1'");
this.$ipv6_input[0].focus();
valid = false;
return false;
}
if(vlan_id && (WebUtil.validateIPv6WithLinkLocal(this.$ipv6_input.val()).length>0)){
SetupWizard.errmsg("Link Local address not allowed");
this.$ipv6_input[0].focus();
valid = false;
return false;
}
if(vlan_id && this.$ipv6_input.val()!=""){
var ipv6AddWithoutSpace = this.$ipv6_input.val().replace(/\s+/g,"");
if(this.$ipv6_input.val().length!=ipv6AddWithoutSpace.length){
SetupWizard.errmsg("IPv6 address should not contain white spaces");
this.$ipv6_input[0].focus();
valid = false;
return false;
}
}
if(vlan_id && this.$ipv6_input.val()!=""){
var ipv6_addr = WebUtil.expandIPv6Address(this.$ipv6_input.val());
var str_bits_ipv6_addr = WebUtil.getbits(ipv6_addr);
if(vlan_id && (str_bits_ipv6_addr.slice(0,3)!="001" && str_bits_ipv6_addr.slice(0,7)!="1111110")){
SetupWizard.errmsg("IPv6 address is not supported.");
this.$ipv6_input[0].focus();
valid = false;
return false;
}
}
if (valid) {
if (!this.$mask_input.val().match(new RegExp(/^[0-9]+$/)) || (this.$mask_input.val() < 1 || this.$mask_input.val() > 128)) {
SetupWizard.errmsg("Invalid Prefix-length.");
this.$mask_input[0].focus();
valid = false;
return false;
}
}
this.vlanTabledata = $parent_div.tablePlugin('getAllData', true);
var storeIpaddress = [];
var storeId = [];
if (valid) {
for(var key in vlansTableData){
if(vlansTableData[key][VLAN_IPV6_IDX]!=""){
var ipv6Addresses =(vlansTableData[key][VLAN_IPV6_IDX]).split(",");
for(var vd=0;vd<ipv6Addresses.length;vd++){
var secipadd = ipv6Addresses[vd].split("/");
if(secipadd[0] == this.$ipv6_input.val()) {
SetupWizard.errmsg(this.$ipv6_input.val()+" conflicts with another Interface");
this.$ipv6_input[0].focus();
$('#errormsg_pop').show();
valid = false;
return false;
}
var val_ip = WebUtil.expandIPv6Address(secipadd[0]);
var str_bits_ip = WebUtil.getbits(val_ip);
var ext_mask = parseInt(secipadd[1]);
var val_ip_new = WebUtil.expandIPv6Address(this.$ipv6_input.val());
var str_bits_ip_new = WebUtil.getbits(val_ip_new);
var ext_mask_new = parseInt(this.$mask_input.val());
var comparedPrifix = ext_mask>=ext_mask_new?ext_mask_new:ext_mask;
var network_part_ext_ip = str_bits_ip.slice(0,comparedPrifix);
var network_part_new_ip = str_bits_ip_new.slice(0,comparedPrifix);
if(network_part_ext_ip.toLowerCase() == network_part_new_ip.toLowerCase())
{
SetupWizard.errmsg("IPv6 Prefix conflicts with another Interface");
this.$ipv6_input[0].focus();
$('#errormsg_pop').show();
valid = false;
return false;
}
}
}
}
this.$secIPList = this.$body.find('#secondaryIpList:visible option');
if(this.$secIPList.length > 0){
for(var xz=0;xz<this.$secIPList.length;xz++){
var secVlanIPAddr = this.$secIPList.eq(xz).text().split("/");
if(secVlanIPAddr[0] == this.$ipv6_input.val()){
SetupWizard.errmsg(this.$ipv6_input.val()+" conflicts with another IP Address");
this.$ipv6_input[0].focus();
$('#errormsg_pop').show();
valid = false;
return false;
}
var val_ip_list = WebUtil.expandIPv6Address(secVlanIPAddr[0]);
var str_bits_ip_list = WebUtil.getbits(val_ip_list);
var ext_mask_list = parseInt(secVlanIPAddr[1]);
var val_ip_new_list = WebUtil.expandIPv6Address(this.$ipv6_input.val());
var str_bits_ip_new_list = WebUtil.getbits(val_ip_new_list);
var ext_mask_new_list = parseInt(this.$mask_input.val());
var comparedPrifix_list = ext_mask_list>=ext_mask_new_list?ext_mask_new_list:ext_mask_list;
var network_part_ext_ip_list = str_bits_ip_list.slice(0,comparedPrifix_list);
var network_part_new_ip_list = str_bits_ip_new_list.slice(0,comparedPrifix_list);
if(network_part_ext_ip_list.toLowerCase() == network_part_new_ip_list.toLowerCase())
{
SetupWizard.errmsg("IPv6 Prefix conflicts with another Interface");
this.$ipv6_input[0].focus();
$('#errormsg_pop').show();
valid = false;
return false;
}
}
}
if(isfactoryDefault && this.$secIPList.length == 0){
$(".popUp_button div").eq(2).removeClass('buttonPE-active').addClass('buttonPE-disabled');
$(".popUp_button div").eq(2).attr('disabled','disabled');
}
if(!isfactoryDefault && this.$secIPList.length == 2){
$(".popUp_button div").eq(2).removeClass('buttonPE-active').addClass('buttonPE-disabled');
$(".popUp_button div").eq(2).attr('disabled','disabled');
}
}
if (valid) {
newmaskipdata =  this.$ipv6_input.val() + "/" + ""+this.$mask_input.val();
$('#secondaryIpList').prepend("<option>" + newmaskipdata + "</option>");
this.$ipv6_input.val('').attr('style','width:160px;');
this.$mask_input.val('');
$('#errormsg_pop').html('');
}
} else {
if(this.$ipv6_input.val() == ""){
SetupWizard.errmsg("Invalid IPV6 Address. It should be in the format '2002:c0a8:101::42:1'");
this.$ipv6_input[0].focus();
valid = false;
}
else if(this.$mask_input.val() == ""){
SetupWizard.errmsg("Invalid Prefix-length.");
this.$mask_input[0].focus();
valid = false;
}
}
}
},
actionOk: function() {
var valid = true;
var secIPStr = "";
var vlan_id = $parent_div.tablePlugin('getDataSelected', true)[0]['vlan_id'];
if (vlan_id && ($('#secondaryIpList option').length != 0)) {
for(j=0;j<=$('#secondaryIpList option').length-1;j++)
secIPStr += $('#secondaryIpList option').eq(j).text()+((j==$('#secondaryIpList option').length-1)?"":",");
this.value = secIPStr;
valid = true;
} else {
this.value = "";
valid = true;
}
if (valid) {
this.o.callback(this.value);
this.close();
}
}
},
popUp_View: '#vlan1_4_ip_popup',
popUp_width: 260
},
{
type: 'checkbox',
name: 'nat_status'
},
{
type: 'popUp',
name: 'vlan_portMembers',
ellipsis: 20,
convertDisplayView:function(newValue){
var allPortsArray = (newValue.split(',').length == $parentThis.getAllPorts().length)?'all':newValue
return allPortsArray;
},
popUp_Controller: {
_constructorController: function() {
var self = this;
var data = this.o.initData.split(',');
this.$all_ports = this.$body.find('select:eq(0)');
this.$all_ports.find('option').remove();
this.$selected_ports = this.$body.find('select:eq(1)');
var allPortsArray = $parentThis.getAllPorts();
this.$selected_ports.find('option').remove();
if (data[0] == 'all') {
for (var i=0; i<allPortsArray.length; i++) {
this.$selected_ports.append('<option>' + allPortsArray[i] + '</option>');
}
} else {
var found;
for (var i=0; i<allPortsArray.length; i++) {
found = false;
for (idx in data) {
if (data[idx]== allPortsArray[i]) {
this.$selected_ports.append('<option>' + data[idx] + '</option>');
found = true;
}
}
if (!found) this.$all_ports.append('<option>' + allPortsArray[i] + '</option>');
}
}
this.$buttonLt = this.$body.find('.btn_lt').button({init_state: "disabled"});
this.$buttonGt = this.$body.find('.btn_gt').button({init_state: "disabled"});
this.$buttonLtLt = this.$body.find('.btn_ltlt').button({init_state: "disabled"});
this.$buttonGtGt = this.$body.find('.btn_gtgt').button({init_state: "disabled"});
this.$body.click(function () {self.setBtnState();});
this.btnLt = function () {
this.tag.$selected_ports.find('option:selected').removeAttr('selected').appendTo(this.tag.$all_ports);
this.tag.$selected_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.$all_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.setBtnState();
this.tag.sortSelect(this.tag.$all_ports);
}
this.btnGt = function () {
this.tag.$all_ports.find('option:selected').removeAttr('selected').appendTo(this.tag.$selected_ports);
this.tag.$selected_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.$all_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.setBtnState();
this.tag.sortSelect(this.tag.$selected_ports);
}
this.btnLtLt = function () {
this.tag.$selected_ports.find('option').removeAttr('selected').appendTo(this.tag.$all_ports);
this.tag.$selected_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.$all_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.setBtnState();
this.tag.sortSelect(this.tag.$all_ports);
}
this.btnGtGt = function () {
this.tag.$all_ports.find('option').removeAttr('selected').appendTo(this.tag.$selected_ports);
this.tag.$selected_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.$all_ports.css({"width":"61px"}).css({"width":"65px"});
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
if($.browser.msie)
$('.popUp_button').css("margin","4px -6px 0 0");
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
actionOk: function() {
var selected_option = this.$selected_ports.find('option');
var allPortsArray = $parentThis.getAllPorts();
if (selected_option.length == 0) this.value = ''
else if (selected_option.length == allPortsArray.length) this.value = 'all'
else {
this.value = '';
for (var i=0; i<selected_option.length; i++) {
this.value += i+1 != selected_option.length ? $(selected_option[i]).val() + ',' : $(selected_option[i]).val();
}
}
var vlan_ports = this.value;
var vlan_id = $parentThis.vlansTable.tablePlugin('getDataSelected', true)[0]['vlan_id'];
var old_ports = $parentThis.vlansTable.tablePlugin('getDataSelected', true)[0]['vlan_portMembers'];
if (vlan_ports == "all") {
var tableData = $parentThis.vlansTable.tablePlugin('getFullDataWithOptions');
for(var key in vlansTableData) {
if(vlansTableData[key][VLAN_ACTION_IDX] != 'delete') {
if (vlan_id != key) {
vlansTableData[key][VLAN_PORTMEM_IDX] = '';
vlansTableData[key][VLAN_ACTION_IDX] = 'update';
}
}
}
} else {
var cvid = "1";
if(!old_ports)
old_ports ="";
var old_vlan_port_list = (old_ports == 'all') ? allPortsArray : old_ports.split(',');
if(!SetupWizard.ports_list)
SetupWizard.ports_list="";
var port_list =  SetupWizard.ports_list.split(',');
if(!vlan_ports)
vlan_ports ="";
var vlan_port_list = (vlan_ports == 'all') ? allPortsArray : vlan_ports.split(',');
var removed_ports = new Array();
for(var i=0; i< old_vlan_port_list.length; i++ ) {
var found = false;
for(var j=0; j< vlan_port_list.length; j++) {
if(old_vlan_port_list[i] == vlan_port_list[j]) {
found = true;
break;
}
}
if(!found) {
removed_ports.push(old_vlan_port_list[i]);
}
}
var added_ports = new Array();
for(var j=0; j< vlan_port_list.length; j++) {
var found = false;
for(var i=0; i< old_vlan_port_list.length; i++ ) {
if(old_vlan_port_list[i] == vlan_port_list[j]) {
found = true;
break;
}
}
if(!found) {
added_ports.push(vlan_port_list[j]);
}
}
var index = 0;
for(var x=0; x < added_ports.length ; x++) {
if(added_ports[x] !=0) {
for(var key in vlansTableData) {
if(vlansTableData[key][VLAN_ACTION_IDX] != 'delete') {
var vlanportMembers = vlansTableData[key][VLAN_PORTMEM_IDX];
if(!vlanportMembers) {
vlanportMembers="";
}
if(vlanportMembers == 'all')
vlanportMembers = allPortsArray.join(',');
if (vlan_id != key) {
if(vlanportMembers.indexOf(added_ports[x]) !=-1) {
var vlan_port_list = vlanportMembers.split(',');
var new_port = new Array();
for(var k=0; k< vlan_port_list.length; k++) {
if(vlan_port_list[k] != added_ports[x])
new_port.push(vlan_port_list[k]);
}
new_port.sort();
var ports_val = new_port.join(',');
ports_val = $parentThis.removeTrailandLeadingCommas(ports_val);
vlansTableData[key][VLAN_PORTMEM_IDX] = ports_val;
if(vlansTableData[key][VLAN_ACTION_IDX] != 'add'){
vlansTableData[key][VLAN_ACTION_IDX] != 'update';
}
}
}
}
}
}
}
if(removed_ports.length > 0) {
for(var k=0; k<port_list.length; k++) {
for(var l=0; l < removed_ports.length; l++) {
if(removed_ports[l] != 0) {
if(port_list[k] == removed_ports[l])
$parentThis.addPorttoVLAN1(cvid, removed_ports[l]);
}
}
}
}
}
if(vlansTableData[vlan_id]) {
vlansTableData[vlan_id][VLAN_PORTMEM_IDX] = vlan_ports;
if(vlansTableData[vlan_id][VLAN_ACTION_IDX] != 'add'){
vlansTableData[vlan_id][VLAN_ACTION_IDX] = 'update';
}
}
this.o.callback(this.value);
this.close();
}
},
popUp_View: '#vlan1_3_ports_popup',
popUp_width: 170
},
{
type: 'popUp',
name: 'vlan_dhcp',
convertDisplayView : function(newValue, cellObj){
newValue = newValue || "none";
var arr = {
server: "Act as server",
external: "Relay to external",
none: "None"
}
return arr[newValue];
},
convertDisplayEdit:function(newValue, cellObj){
newValue = newValue || "none";
var arr = {
server: "Act as server",
external: "Relay to external",
none: "None"
}
return arr[newValue];
},
popUp_Controller: {
_constructorController: function() {
if(isfactoryDefault){
var tabRowData = $parent_div.tablePlugin('getDataSelected', true);
for(var p = 0; p < tabRowData.length; p++){
var filledIpadd= tabRowData[p]['vlan_ipaddress'];
if(filledIpadd!="") {
var filledIP = filledIpadd.split("/")[0];
if(filledIP.split('.')[0]== '172' && filledIP.split('.')[1] == '16' && filledIP.split('.')[2] == '0'){
$('#actAsServer').hide();
}else{
$('#actAsServer').show();
}
}
}
}
var data = this.o.initData || 'none';
this.cells = this.$element.data('cell').getParentRow().cells;
var radio0 = this.$body.find(':radio:eq(0)');
var radio1 = this.$body.find(':radio:eq(1)');
var radio2 = this.$body.find(':radio:eq(2)');
if($.browser.safari == true)
var stateWidth = [128, 128, 128];
else
var stateWidth = [145, 145, 145];
var self = this;
radio0.click(function(){
self.setWidth(stateWidth[0]);
SetupWizard.clearerrmsg();
Util.setVerticalScrollBar(self);
self.setHorizondalAlign();
});
radio1.click(function(){
self.setWidth(stateWidth[1]);
SetupWizard.clearerrmsg();
self.setInputFocus();
Util.setVerticalScrollBar(self);
self.setHorizondalAlign();
});
radio2.click(function(){
self.setWidth(stateWidth[2]);
SetupWizard.clearerrmsg();
self.setInputFocus();
Util.setVerticalScrollBar(self);
self.setHorizondalAlign();
});
this.$body.find('.extended_block').hide();
this.setWidth(stateWidth[0]);
if (data.toLowerCase() == 'none') {
radio0[0].checked = true;
} else if (data.toLowerCase() == 'relay to external' || data.toLowerCase() == 'external') {
this.setWidth(stateWidth[1]);
this.$body.find('.popup_dhcp_1_3_relay_block').show();
radio1[0].checked = true;
}  else if (data.toLowerCase() == 'act as server' || data.toLowerCase() == 'server') {
this.setWidth(stateWidth[2]);
this.$body.find('.popup_dhcp_1_3_server_block').show();
radio2[0].checked = true;
}
for (name in this.cells) {
this.$body.find('input[name='+name+']').val(this.cells[name].getValue());
}
this.setInputFocus = function() {
SetupWizard.focustext(this.$body.find('.popup_dhcp_1_3_relay_block'));
SetupWizard.focustext(this.$body.find('.popup_dhcp_1_3_server_block'));
}
this.setHorizondalAlign = function() {
if((this.$e.position().left + this.$container.width()) > ($('#mainpanel').width())) {
var left = this.$e.position().left - ((this.$container.width() / 2 ) + $('#leftnav').width());
this.$container.css('left', left);
}
}
Util.setVerticalScrollBar(this);
this.setInputFocus();
this.setHorizondalAlign();
},
actionOk: function() {
var $selected = this.$body.find(':radio:checked');
var valid = true;
var $inputs = $(this.$body.find('input:text'));
var result = [];
$.each($inputs, function() {
result[$(this).attr('name')]=$(this).val();
});
if ($selected.hasClass('none')) {
this.value = 'none';
} else if ($selected.hasClass('relay')) {
this.value = 'external';
if (WebUtil.validateIP(result['dhcp_iphelper']).length>0) {
valid = false;
var inp = this.$body.find('input[name=dhcp_iphelper]')[0];
SetupWizard.errmsg("Invalid DHCP external IP address", inp);
inp.select();
}
if (valid) {
var tableData = $parent_div.tablePlugin('getDataSelected', true);
var ipData = tableData[0]['vlan_ipaddress'].split('/');
if (ipData[0].length == 0) {
valid = false;
var inp = this.$body.find('input[name=dhcp_iphelper]')[0];
SetupWizard.errmsg("IP Address not set for the VLAN Interface", inp);
inp.select();
}
}
} else if ($selected.hasClass('server')) {
this.value = 'server';
if (result['dhcp_network'] != undefined) {
var inp = this.$body.find('input[name=dhcp_network]')[0];
if (result['dhcp_network'].length == 0) {
valid = false;
SetupWizard.errmsg("Cannot be blank.", inp);
inp.select();
}
if (valid && WebUtil.validateIP(result['dhcp_network']).length>0) {
valid = false;
SetupWizard.errmsg("Invalid DHCP Network address.", inp);
inp.select();
}
if (valid) {
var rowData = $parent_div.tablePlugin('getDataSelected', true);
var ipadd= rowData[0]['vlan_ipaddress'];
if(ipadd) {
var ipmask = ipadd.split("/");
if(ipmask.length != 2 || !WebUtil.isInNetwork(ipmask[0], ipmask[1], result['dhcp_network'])) {
SetupWizard.errmsg("Dhcp network address is outside of VLAN network.", inp);
return;
}
}
}
}
if (valid && result['dhcp_netmask'] != undefined) {
var inp = this.$body.find('input[name=dhcp_netmask]')[0];
if (valid && result['dhcp_netmask'].length == 0) {
valid = false;
SetupWizard.errmsg("Cannot be blank.", inp);
inp.select();
}
else if (valid && result['dhcp_netmask']=='255.255.255.255') {
valid = false;
SetupWizard.errmsg("Invalid DHCP NetMask", inp);
inp.select();
}
else if (valid && WebUtil.validateNetMask(result['dhcp_netmask']).length>0) {
valid = false;
SetupWizard.errmsg("Invalid DHCP NetMask", inp);
inp.select();
}
else if(!validateClassA (result['dhcp_netmask'])) {
valid = false;
SetupWizard.errmsg("Only B class and smaller networks supported");
}
else{
var currentNoOfHost = calcIpInvert(result['dhcp_netmask']);
if(currentNoOfHost!="invalidMask" || currentNoOfHost!=""){
var cmd = "show ip dhcp statistics"
var xDocs = CommandBuilder.execCmdReturnResult(cmd);
var currentLeasesStr = xDocs[1].childNodes[4].firstChild.nodeValue;
var r = /\d+/;
var currentLeases = parseInt(currentLeasesStr.match(r)[0]);
var totalLeasesStr =  xDocs[1].childNodes[5].firstChild.nodeValue;
var totalLeases = parseInt(totalLeasesStr.match(r)[0]);
if((currentLeases+currentNoOfHost) > totalLeases){
valid = false;
SetupWizard.errmsg("Configured addresses "+currentLeases+". Maximum configurable is "+totalLeases+". You are trying to configure "+currentNoOfHost+" addresses.", inp);
inp.select();
}
}
}
}
if (valid) {
var mydhcpnet = result['dhcp_network'];
var mydhcpmask = result['dhcp_netmask'];
var rowData = $parent_div.tablePlugin('getDataSelected', true);
var vlan=rowData[0]['vlan_id'];
var dataSrc = $parent_div.tablePlugin('getAllData', true);
for(var key in vlansTableData) {
if(vlansTableData[key][VLAN_ACTION_IDX] != 'delete') {
if(key  != vlan) {
if (vlansTableData[key][VLAN_DHCP_IDX] == 'server') {
var dhcpnet = vlansTableData[key][DHCP_NETWORK_IDX];
var dhcpmask = vlansTableData[key][DHCP_NETMASK_IDX];
if(WebUtil.isInNetwork(dhcpnet, dhcpmask, mydhcpnet) || WebUtil.isInNetwork(mydhcpnet, mydhcpmask, dhcpnet)) {
var inp = this.$body.find('input[name=dhcp_network]')[0];
SetupWizard.errmsg("Dhcp pool conflict with an existing dhcp pool associated with VLAN " + key,inp);
valid = false;
inp.select();
}
}
}
}
}
}
if (valid && result['dhcp_dns1'] != undefined) {
var inp = this.$body.find('input[name=dhcp_dns1]')[0];
if (valid  && result['dhcp_dns1'].length > 0 && WebUtil.validateIP(result['dhcp_dns1']).length>0) {
valid = false;
SetupWizard.errmsg("Invalid DHCP DNS IP address", inp);
inp.select();
}
}
if (valid && result['dhcp_dns2'] != undefined) {
var inp = this.$body.find('input[name=dhcp_dns2]')[0];
if (valid  && result['dhcp_dns2'].length > 0 && WebUtil.validateIP(result['dhcp_dns2']).length>0) {
valid = false;
SetupWizard.errmsg("Invalid DHCP DNS IP address", inp);
inp.select();
}
}
if (valid && result['dhcp_wins1'] != undefined) {
var inp = this.$body.find('input[name=dhcp_wins1]')[0];
if (valid && result['dhcp_wins1'].length > 0  && WebUtil.validateIP(result['dhcp_wins1']).length>0) {
valid = false;
SetupWizard.errmsg("Invalid DHCP Netbios address", inp);
inp.select();
}
}
if (valid && result['dhcp_wins2'] != undefined) {
var inp = this.$body.find('input[name=dhcp_wins2]')[0];
if (valid && result['dhcp_wins2'].length > 0  && WebUtil.validateIP(result['dhcp_wins2']).length>0) {
valid = false;
SetupWizard.errmsg("Invalid DHCP Netbios address", inp);
inp.select();
}
}
if (valid && result['dhcp_def_router'] != undefined) {
var inp = this.$body.find('input[name=dhcp_def_router]')[0];
if (valid && result['dhcp_def_router'].length > 0 && WebUtil.validateIP(result['dhcp_def_router']).length>0) {
valid = false;
SetupWizard.errmsg("Invalid DHCP Default RouterIP address", inp);
inp.select();
}
var rowData = $parent_div.tablePlugin('getDataSelected', true);
var ipadd= rowData[0]['vlan_ipaddress'];
if(valid && ipadd) {
var ipmask = ipadd.split("/");
if(ipmask.length != 2 || !WebUtil.isInNetwork(ipmask[0], ipmask[1],result['dhcp_def_router'])) {
SetupWizard.errmsg("Default router is outside of VLAN network.", inp);
valid = false;
inp.select();
}
}
}
}
if (valid) {
this.cells = this.$element.data('cell').getParentRow().cells;
for (name in result) {
this.cells[name].setValue(result[name]);
this.cells[name].value.popUp= result[name];
}
this.o.callback(this.value);
this.close();
}
}
},
popUp_View: '#vlan1_3_dhcp_popup',
popUp_width: 1
},
{
type: 'hidden',
name: 'dhcp_orighelper'
},
{
type: 'hidden',
name: 'dhcp_iphelper'
},
{
type: 'hidden',
name: 'dhcp_name'
},
{
type: 'hidden',
name: 'dhcp_network'
},
{
type: 'hidden',
name: 'dhcp_netmask'
},
{
type: 'hidden',
name: 'dhcp_domain'
},
{
type: 'hidden',
name: 'dhcp_dns1'
},
{
type: 'hidden',
name: 'dhcp_dns2'
},
{
type: 'hidden',
name: 'dhcp_wins1'
},
{
type: 'hidden',
name: 'dhcp_wins2'
},
{
type: 'hidden',
name: 'dhcp_def_router'
}
]
var rowOptions = {
preEditingCondition: function() {
if (this.cells.vlan_ipaddress.getValue().substr(0,11)=='dhcp-client') {
this.cells.vlan_dhcp.o.isEditable = false;
} else {
this.cells.vlan_dhcp.o.isEditable = true;
}
if (!this.o.isUserFill) this.cells.vlan_id.o.isEditable = false;
},
handlerChangeCellEdit: function(cell) {
if (cell.o.name == 'vlan_ipaddress') {
if (cell.getValue()!='dhcp-client') {
this.cells.vlan_dhcp.o.isEditable = true;
this.cells.vlan_dhcp.enableEdit();
} else {
this.cells.vlan_dhcp.setCurrentValue('None');
this.cells.vlan_dhcp.setValue('None');
this.cells.vlan_dhcp.disableEdit(false);
}
}
if (cell.o.name == 'vlan_portMembers') {
var vlanID = this.cells.vlan_id.getValue();
if(vlanPoolsTableData[$parentThis.selVlan]) {
var vlanMap = vlanPoolsTableData[$parentThis.selVlan][VLAN_MAPPING_IDX];
var vlanMapApp = vlanMap.split(',');
vlanMapApp.push(vlanID);
vlanMapApp = $parentThis.cleanArray(vlanMapApp);
vlanPoolsTableData[$parentThis.selVlan][VLAN_MAPPING_IDX] = vlanMapApp.join(',');
vlanPoolsTableData[$parentThis.selVlan][POOL_ACTION_IDX] = 'update'
}
if(!vlansTableData[vlanID]) {
vlansTableData[vlanID] = [];
isNewVLAN = false;
vlansTableData[vlanID][VLAN_POOLMEM_IDX] = $parentThis.selVlan;
vlansTableData[vlanID][VLAN_NETMASK_IDX ] = '';
vlansTableData[vlanID][VLAN_ACTION_IDX] = 'add';
if(vlanPoolsTableData[$parentThis.selVlan])
vlanPoolsTableData[$parentThis.selVlan][POOL_ACTION_IDX] = 'update';
} else {
var poolMem = vlansTableData[vlanID][VLAN_POOLMEM_IDX];
var poolMemArr = poolMem.split(',');
if ($parentThis.selVlan.toLowerCase() != "all")
poolMemArr.push($parentThis.selVlan);
poolMemArr = $parentThis.cleanArray(poolMemArr);
vlansTableData[vlanID][VLAN_POOLMEM_IDX] = poolMemArr.join(',');
if(vlansTableData[vlanID][VLAN_ACTION_IDX] != 'add'){
vlansTableData[vlanID][VLAN_ACTION_IDX] = 'update';
}
}
var tableData = $parentThis.vlansTable.tablePlugin('getFullDataWithOptions');
for(var i=0;i<tableData.length;i++) {
if (vlansTableData[tableData[i].data['vlan_id']] == undefined)
continue;
if (vlanID != tableData[i].data['vlan_id']) {
tableData[i].data['vlan_portMembers'] = vlansTableData[tableData[i].data['vlan_id']][VLAN_PORTMEM_IDX] ? vlansTableData[tableData[i].data['vlan_id']][VLAN_PORTMEM_IDX] : '';
tableData[i].data['nat_status'] = vlansTableData[tableData[i].data['vlan_id']][VLAN_NAT_STATUS_IDX] == 'true' ? true : false;
$parentThis.vlansTable.tablePlugin('setDataByNum', i,  tableData[i].data);
}
}
}
}
};
var radHeight = $.browser.msie ? 91 : 94;
$parent_div.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
title_text: '<span id="selectedVLAName"></span>&nbsp;on This '+ SetupWizard.sw_keyword,
scroll: 18,
rowHeight : 19,
height: radHeight,
cells_width:[33, 200, 200, 72, 120, 114],
header_names:['ID', 'IP Address/Netmask', "IPv6 Address" ,"Enable NAT", 'Port Members', 'DHCP Settings'],
handlerSelectRow: function() {
var cvid = SetupWizard.getDataValue("switch_ipaddr", SetupWizard.getDataNode("port_config"));
if (cvid == "")
cvid = "vlan 1";
cvid = cvid.match(/vlan (.*)/)[1];
if ($parentThis.selVlan != 'All')
$parentThis.$buttonDelete[0].button.setState('active');
if ($parent_div.tablePlugin('getDataSelected')[0][0] != cvid && $parentThis.selVlan == 'All')
$parentThis.$buttonDelete[0].button.setState('active');
$parentThis.updateButtonStatus();
},
handlerDeSelectRow: function() {
isNewVLAN = false;
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
$parentThis.$buttonDelete[0].button.setState('disabled');
$parentThis.vlans = $parent_div.tablePlugin('getAllData', true);
if($parentThis.selVlan.toLowerCase() != 'all')
$parentThis.$buttonAdd[0].button.setState('active');
$parentThis.$buttonAdd.show();
$parentThis.$buttonDelete.show();
$parentThis.$buttonCancel.hide();
$parentThis.$buttonOK.hide();
var tableData = $parentThis.vlansTable.tablePlugin('getFullDataWithOptions');
for(var i=0;i<tableData.length;i++) {
if(tableData[i].data['vlan_id']) {
var status = tableData[i].options.status;
if (status != 'deleted') {
var newvlan = vlansTableData[tableData[i].data['vlan_id']][VLAN_ACTION_IDX];
if(!vlansTableData[tableData[i].data['vlan_id']])
vlansTableData[tableData[i].data['vlan_id']] = [];
vlansTableData[tableData[i].data['vlan_id']][VLANNAME_IDX] = tableData[i].data['vlan_name'];
if (tableData[i].data['vlan_ipaddress']) {
var ip = tableData[i].data['vlan_ipaddress'].split("/");
if (ip.length >= 1) {
vlansTableData[tableData[i].data['vlan_id']][VLAN_IPADDR_IDX]= ip[0];
vlansTableData[tableData[i].data['vlan_id']][VLAN_NETMASK_IDX]= ip[1] ? ip[1] : '';
} else {
vlansTableData[tableData[i].data['vlan_id']][VLAN_NETMASK_IDX]= "";
}
}
vlansTableData[tableData[i].data['vlan_id']][VLAN_NAT_STATUS_IDX] = tableData[i].data['nat_status'];
vlansTableData[tableData[i].data['vlan_id']][VLAN_DHCP_IDX] = tableData[i].data['vlan_dhcp'];
vlansTableData[tableData[i].data['vlan_id']][POOL_NAMEDVLAN_IDX] = tableData[i].data['pool_namedvlan'] ? tableData[i].data['pool_namedvlan'] : '';
vlansTableData[tableData[i].data['vlan_id']][DFLT_NAMEDVLAN_IDX] = tableData[i].data['dflt_namedvlan'] ? tableData[i].data['dflt_namedvlan'] : '';
vlansTableData[tableData[i].data['vlan_id']][DHCP_ORIGHELPER_IDX] = tableData[i].data['dhcp_orighelper'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_IPHELPER_IDX] = tableData[i].data['dhcp_iphelper'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_NAME_IDX] = tableData[i].data['dhcp_name'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_NETWORK_IDX] = tableData[i].data['dhcp_network'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_NETMASK_IDX] = tableData[i].data['dhcp_netmask'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_DOMAIN_IDX] = tableData[i].data['dhcp_domain'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_DNS1_IDX] = tableData[i].data['dhcp_dns1'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_DNS2_IDX] = tableData[i].data['dhcp_dns2'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_WINS1_IDX] = tableData[i].data['dhcp_wins1'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_WINS2_IDX] = tableData[i].data['dhcp_wins2'];
vlansTableData[tableData[i].data['vlan_id']][DHCP_DEF_ROUTER_IDX] = tableData[i].data['dhcp_def_router'];
vlansTableData[tableData[i].data['vlan_id']][VLAN_ACTION_IDX] = (newvlan == 'add')?'add':'update';
vlansTableData[tableData[i].data['vlan_id']][VLAN_IPV6_IDX] = tableData[i].data['vlan_ipv6'];
}
}
}
}
});
$parent_div.tablePlugin('setRowOptions', rowOptions);
$parent_div.tablePlugin('setCellsOptions', cellsOptions);
var i=0;
var np=null;
var UpdatedVlanRow_dataSrc = SetupWizard.getUpdatedVlanRow();
while(np=UpdatedVlanRow_dataSrc[i]) {
if(np.getAttribute("flag")=="delete") {
i++;
continue;
}
var nvp = SetupWizard.syncVlanData(i++,UpdatedVlanRow_dataSrc);
for (var k=0; k<=this.dhcpSelectVal.length; k++) {
if (this.dhcpSelectVal[k]==nvp['vlan_dhcp']) {
nvp['vlan_dhcp']=this.dhcpSelect[k];
break;
}
}
nvp['vlan_ipaddress'] = nvp['vlan_ipaddress'] !='' && nvp['vlan_netmask'] !='' ? nvp['vlan_ipaddress'] + '/' + nvp['vlan_netmask'] : nvp['vlan_ipaddress'];
this.dataSrc.push(nvp);
}
this.vlans = this.dataSrc;
$parent_div.tablePlugin('deleteRowAll');
var counterId = 0;
for (var i = 0; i< this.dataSrc.length; i++) {
if (this.dataSrc[i]["vlan_id"] > counterId) {
counterId = this.dataSrc[i]["vlan_id"];
}
}
var $containerButtons = $('<div/>');
$parentThis.$buttonAdd = $('<div>Add</div>')
.addClass(NOT_DISABLE_TABLE_CLASS)
.button()
.css('margin-right', '12px');
$parentThis.$buttonOK = $('<div>OK</div>').button().hide()
.css('margin-right', '12px');
$parentThis.$buttonCancel = $('<div>Cancel</div>').button().hide();
$parentThis.$buttonAdd[0].button.addHandler('newRow', 'active', function() {
counterId++;
$parentThis.showPopUpAddVLANID($parentThis.$buttonAdd);
});
$parentThis.$buttonCancel[0].button.addHandler('newRow', 'active', function() {
isNewVLAN = false;
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
$parent_div.tablePlugin('disableEdit',false);
});
$parentThis.$buttonOK[0].button.addHandler('newRow', 'active', function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
$parent_div.tablePlugin('disableEdit',true);
});
$parentThis.$buttonDelete = $('<div>Delete</div>').button();
$parentThis.$buttonDelete.addClass("notDisableTable");
$parentThis.$buttonDelete[0].button.setState('disabled');
$parentThis.$buttonDelete[0].button.addHandler('newRow', 'active', function() {
var vlan_id = $parent_div.tablePlugin('getDataSelected', true)[0]['vlan_id'];
var confrimStr1 = ($parentThis.selVlan == 'All')?'delete':'remove';
var confrimStr2 = (($parentThis.selVlan != "All")?('from '+ $parentThis.selVlan):'');
$parentThis.$buttonDelete.popUpComponent({
controller : {
_constructorController: function() {
},
actionOk: function () {
var vlanPool = vlansTableData[vlan_id][VLAN_POOLMEM_IDX];
var vlanPoolArr = vlanPool.split(',');
vlanPoolArr = $parentThis.cleanArray(vlanPoolArr);
var newArrCont = new Array();
for(var kl=0; kl< vlanPoolArr.length; kl++) {
if(vlanPoolArr[kl] != $parentThis.selVlan) {
newArrCont.push(vlanPoolArr[kl]);
}
}
newArrCont = $parentThis.cleanArray(newArrCont);
vlansTableData[vlan_id][VLAN_POOLMEM_IDX] = newArrCont.join(',');
vlansTableData[vlan_id][VLAN_POOLMEM_IDX] = newArrCont.join(',');
if($parentThis.selVlan == 'All')  {
if(vlansTableData[vlan_id][VLAN_ACTION_IDX] != 'add')
vlansTableData[vlan_id][VLAN_ACTION_IDX] = 'delete';
for(var k=0; k< vlanPoolArr.length; k++) {
if(vlanPoolsTableData[vlanPoolArr[k]]) {
var vlanMap = vlanPoolsTableData[vlanPoolArr[k]][VLAN_MAPPING_IDX];
var vlanMapArr = $parentThis.getVlanPool(vlanMap);
var newCont = new Array();
for(var i=0; i< vlanMapArr.length; i++) {
if(vlanMapArr[i] != vlan_id) {
newCont.push(vlanMapArr[i]);
}
}
newCont = $parentThis.cleanArray(newCont);
vlanPoolsTableData[vlanPoolArr[k]][VLAN_MAPPING_IDX] = newCont.join(',');
vlanPoolsTableData[vlanPoolArr[k]][POOL_ACTION_IDX] = 'update';
}
}
var cvid = SetupWizard.getDataValue("switch_ipaddr", SetupWizard.getDataNode("port_config"));
if (cvid == "")
cvid = "vlan 1";
cvid = cvid.match(/vlan (.*)/)[1];
var vlanPortMem = vlansTableData[vlan_id][VLAN_PORTMEM_IDX];
var vlanPortMemArr = vlanPortMem.split(',');
vlanPortMemArr = $parentThis.cleanArray(vlanPortMemArr);
for(var ky=0; ky <vlanPortMemArr.length; ky++) {
$parentThis.addPorttoVLAN1(cvid, vlanPortMemArr[ky]);
}
$parentThis.updateVLANTable($parentThis.selVlan);
} else {
vlansTableData[vlan_id][VLAN_ACTION_IDX] = 'update';
for(var key in vlanPoolsTableData) {
if($parentThis.selVlan == key) {
var vlanMap = vlanPoolsTableData[key][VLAN_MAPPING_IDX];
var vlanMapArr = $parentThis.getVlanPool(vlanMap);
var newCont = new Array();
for(var i=0; i< vlanMapArr.length; i++) {
if(vlanMapArr[i] != vlan_id) {
newCont.push(vlanMapArr[i]);
}
}
newCont = $parentThis.cleanArray(newCont);
vlanPoolsTableData[key][VLAN_MAPPING_IDX] = newCont.join(',');
vlanPoolsTableData[key][POOL_ACTION_IDX] = 'update';
}
}
}
$parent_div.tablePlugin('deleteRowSelected');
this.close();
}
},
view       : '#del_item',
modal      : true,
handlerClose:SetupWizard.currPanelFunc.cancel
})
});
this.cancel = function(){
SetupWizard.deletecancel($parentThis.$buttonDelete[0],$parent_div);
}
$containerButtons.append($parentThis.$buttonAdd);
$containerButtons.append($parentThis.$buttonOK);
$containerButtons.append($parentThis.$buttonCancel);
$containerButtons.append($parentThis.$buttonDelete);
$('#vlanInterfaceTable').append($parent_div);
$('#vlanInterfaceTable').append('<div style="height:8px"><div/>');
$('#vlanInterfaceTable').append($containerButtons);
$('#vlanInterfaceTable').append('<div class="pages"><div/>');
if(initstart == false) {
this.getDefaultPorts();
initstart = true;
}
}
this.populateVirtualTable = function() {
this.populateVLAN();
this.populateVLANPool();
}
this.populateVLAN = function() {
var vlans = {};
var i=0;
var np=null;
var UpdatedVlanRow_papulateVlan = SetupWizard.getUpdatedVlanRow();
while(np=UpdatedVlanRow_papulateVlan[i]) {
var nvp = SetupWizard.syncVlanData(i,UpdatedVlanRow_papulateVlan);
var tempdomain = nvp['dhcp_domain'].replace(new RegExp('&quot' + '$'),"");
tempdomain  = tempdomain.replace(new RegExp('&quot'),"");
tempdomain  = tempdomain.replace(new RegExp('&quot'),'"');
for (var k=0; k<=this.dhcpSelectVal.length; k++) {
if (this.dhcpSelectVal[k]==nvp['vlan_dhcp']) {
nvp['vlan_dhcp']=this.dhcpSelect[k];
break;
}
}
vlans[nvp['vlan_id']] = [];
vlans[nvp['vlan_id']][VLANNAME_IDX] = nvp['vlan_name'];
vlans[nvp['vlan_id']][VLAN_POOLMEM_IDX] = nvp['vlan_pool_member'];
vlans[nvp['vlan_id']][VLAN_OIPADDR_IDX] = nvp['vlan_oipaddress'];
vlans[nvp['vlan_id']][VLAN_IPADDR_IDX] = nvp['vlan_ipaddress'];
vlans[nvp['vlan_id']][VLAN_NETMASK_IDX] = nvp['vlan_netmask'];
vlans[nvp['vlan_id']][VLAN_NAT_STATUS_IDX] = nvp['nat_status'];
vlans[nvp['vlan_id']][VLAN_PORTMEM_IDX] = nvp['vlan_portMembers'];
vlans[nvp['vlan_id']][VLAN_DHCP_IDX] = nvp['vlan_dhcp'];
vlans[nvp['vlan_id']][POOL_NAMEDVLAN_IDX] = nvp['pool_namedvlan'];
vlans[nvp['vlan_id']][DFLT_NAMEDVLAN_IDX] = nvp['dflt_namedvlan'];
vlans[nvp['vlan_id']][DHCP_ORIGHELPER_IDX] = nvp['dhcp_orighelper'];
vlans[nvp['vlan_id']][DHCP_IPHELPER_IDX] = nvp['dhcp_iphelper'];
vlans[nvp['vlan_id']][DHCP_NAME_IDX] = nvp['dhcp_name'];
vlans[nvp['vlan_id']][DHCP_NETWORK_IDX] = nvp['dhcp_network'];
vlans[nvp['vlan_id']][DHCP_NETMASK_IDX] = nvp['dhcp_netmask'];
vlans[nvp['vlan_id']][DHCP_DOMAIN_IDX] = tempdomain;
vlans[nvp['vlan_id']][DHCP_DNS1_IDX] = nvp['dhcp_dns1'];
vlans[nvp['vlan_id']][DHCP_DNS2_IDX] = nvp['dhcp_dns2'];
vlans[nvp['vlan_id']][DHCP_WINS1_IDX] = nvp['dhcp_wins1'];
vlans[nvp['vlan_id']][DHCP_WINS2_IDX] = nvp['dhcp_wins2'];
vlans[nvp['vlan_id']][DHCP_DEF_ROUTER_IDX] = nvp['dhcp_def_router'];
var ipv6addr1 = nvp['globalprefix1'];
var ipv6addr2 = nvp['globalprefix2'] == "" ? "" : ","+nvp['globalprefix2'];
var ipv6addr3 = nvp['globalprefix3'] == "" ? "" : ","+nvp['globalprefix3'];
var ipv6Address = ipv6addr1+ipv6addr2+ipv6addr3;
vlans[nvp['vlan_id']][VLAN_IPV6_IDX] = ipv6Address;
var ipv6addr4 = nvp['old_globalprefix1'];
var ipv6addr5 = nvp['old_globalprefix2'] == "" ? "" : ","+nvp['old_globalprefix2'];
var ipv6addr6 = nvp['old_globalprefix3'] == "" ? "" : ","+nvp['old_globalprefix3'];
var old_ipv6Address = ipv6addr4+ipv6addr5+ipv6addr6;
vlans[nvp['vlan_id']][VLAN_OLDIPV6_IDX] = old_ipv6Address;
if(np.getAttribute("flag") == 'delete')
vlans[nvp['vlan_id']][VLAN_ACTION_IDX] = 'delete';
else
vlans[nvp['vlan_id']][VLAN_ACTION_IDX]  = '';
i++;
}
vlansTableData = vlans;
}
this.populateVLANPool = function() {
var vlanPoolData = {};
var i=0;
var np=null;
while(np=SetupWizard.getRowData(i, "vlanpools")) {
var nvp = SetupWizard.getRowDataValue(i, "vlanpools")
vlanPoolData[nvp['vlan_name']] = [];
vlanPoolData[nvp['vlan_name']][VLAN_MAPPING_IDX] = (nvp['vlan_mapping'] == '0')?"": nvp['vlan_mapping'];
vlanPoolData[nvp['vlan_name']][POOL_ACTION_IDX] = [];
if(np.getAttribute("flag") == 'delete')
vlanPoolData[nvp['vlan_name']][POOL_ACTION_IDX] = 'delete';
else
vlanPoolData[nvp['vlan_name']][POOL_ACTION_IDX]  = '';
i++;
}
vlanPoolsTableData = vlanPoolData;
}
this.getDefaultPorts = function() {
var tableData = $parentThis.vlansTable.tablePlugin('getFullDataWithOptions');
var ports = "";
var allPortsArray = $parentThis.getAllPorts();
for(var key in vlansTableData) {
if(vlansTableData[key]){
var vlan_portMembers = vlansTableData[key][VLAN_PORTMEM_IDX];
if(vlan_portMembers == 'all')
ports += allPortsArray.join(',');
else if(vlan_portMembers != "")
ports += vlansTableData[key][VLAN_PORTMEM_IDX] + ',';
}
}
SetupWizard.ports_list = this.removeTrailandLeadingCommas(ports);
}
function validateClassA(dhcp_netmask){
var validClassA = true;
classParts = dhcp_netmask.split(".");
a = classParts[0];
b = classParts[1];
c = classParts[2];
d = classParts[3];
if(classParts.length==4) {
if((b==0 && c==0 && d==0))
validClassA=false;
}
return validClassA;
}
function calcIpInvert(mask) {
var smmask = mask;
var dotpos = new Array(3);
dotpos[0] = 0;
dotpos[1] = 0;
dotpos[2] = 0;
var c = -1;
for (i = 0; i < smmask.length; i++){
if (smmask.charAt(i) == "."){
c = ( c + 1);
dotpos[c] = i + 1;
}
}
var val5 = parseInt(smmask.substring(0,dotpos[0]),10);
var val6 = parseInt(smmask.substring(dotpos[0],dotpos[1]),10);
var val7 = parseInt(smmask.substring(dotpos[1],dotpos[2]),10);
var val8 = parseInt(smmask.substring(dotpos[2],smmask.length),10);
var smdec = 0
smdec = (val6 * 65536) + (val7 * 256) + val8;
var numOfHosts = '';
for (t = 2; t < 25; t = t + 1)
{
if (smdec == (16777216 - Math.pow(2,t)))
{
(n = 32 - t)
numOfHosts = Math.pow(2,(32 - n))-2;
break;
}
else{
numOfHosts = "invalidMask";
}
}
return numOfHosts;
}
this.addPorttoVLAN1 = function (cvid, port_no) {
var tableData = $parentThis.vlansTable.tablePlugin('getFullDataWithOptions');
var allPortsArray = $parentThis.getAllPorts();
var vlan1_port  =  vlansTableData[cvid][VLAN_PORTMEM_IDX];
if(!vlan1_port) {
vlan1_port="";
}
if(vlan1_port != 'all') {
var vlan1_port_list = vlan1_port.split(',');
var new_port = new Array();
var id = 0;
for(var k=0; k< vlan1_port_list.length; k++) {
if(vlan1_port_list[k] != 0) {
if(vlan1_port_list[k] == port_no)
id = 1;
new_port.push(vlan1_port_list[k]);
}
}
if(id==0)
new_port.push(port_no);
new_port.sort();
var ports_val = new_port.join(',');
if(new_port.length  == allPortsArray.length ) {
ports_val = "all";
}
ports_val = this.removeTrailandLeadingCommas(ports_val);
vlansTableData[cvid][VLAN_PORTMEM_IDX] = ports_val;
}
vlansTableData[cvid][VLAN_ACTION_IDX] = 'update';
}
this.removeTrailandLeadingCommas = function(ports_val) {
if(ports_val.length  > 0 ) {
if(ports_val.lastIndexOf(',') == ports_val.length-1) {
ports_val = ports_val.substring(0, ports_val.length-1);
}
if(ports_val.indexOf(',') == 0) {
ports_val = ports_val.substring(1, ports_val.length);
}
}
return ports_val;
}
this.getVlanNames = function() {
var vn_h = new Array("vlan_name", "vlan_mapping");
this.vnDataSrc = new Array();
var i=0, np=null, keys="";
while(np = SetupWizard.getRowData(i, "vlanpools")) {
if(np.getAttribute("flag") == "delete") {
i++; continue;
}
var nvp = SetupWizard.getRowDataValue(i++, "vlanpools");
this.vname.push(nvp);
var tnvp = new Array();
if(nvp["vlan_name"]) {
tnvp[vn_h[0]] = nvp[vn_h[0]];
tnvp[vn_h[1]] = nvp[vn_h[1]];
this.vnDataSrc.push(tnvp);
}
}
}
this.isDhcpEnabled = function() {
var UpdatedVlanRow_dhcp = SetupWizard.getUpdatedVlanRow();
for(var a2=0;a2<UpdatedVlanRow_dhcp.length;a2++){
if(SetupWizard.syncVlanData(a2,UpdatedVlanRow_dhcp)['vlan_dhcp'] == "server")
return true;
}
return false;
}
this.fillRange = function (inputRange) {
var result = [];
var parcedRange = inputRange.split('-');
if (parcedRange.length == 2) {
for (var i= parseInt(parcedRange[0]); i<=parseInt(parcedRange[1]); i++)
result.push(i.toString());
}
return result;
}
this.getVlanPool = function(input) {
var result = [];
var tmp = input.split(',');
for(var i = 0; i< tmp.length; i++) {
var tmpRange = this.fillRange(tmp[i]);
if (tmpRange.length>0) {
result = result.concat(tmpRange);
} else {
result.push(tmp[i]);
}
}
return result;
}
this.getAllPorts = function () {
var porttypes=new Array("feports", "geports");
var ports=new Array();
for (var p=0; p<porttypes.length; p++) {
var i=0;
while(nvp=SetupWizard.getRowDataValue(i++, porttypes[p])) {
var port = nvp["slotport"];
ports.push(port);
}
}
return ports;
}
this.populateNativePort = function(vlan, portmembers, updateflag) {
if (portmembers.toLowerCase() == 'all') {
portmembers = $parentThis.getAllPorts().join(',');
}
var updflag = (updateflag==null)?true:updateflag;
if (portmembers && portmembers.length>0) {
var vals=portmembers.split(",");
for (var k=0; k<vals.length; k++) {
var porttypes=new Array("feports", "geports");
for (var p=0; p<porttypes.length; p++) {
var m=0;
var nd=null;
var tbl = SDModel.workflowNode.getElementsByTagName(porttypes[p])[0];
var nodes = WebUtil.getChildNodes(tbl);
var done = false;
var ethernettype =  (porttypes[p] == "feports")?"fastethernet":"gigabitethernet";
for(m=0;m<nodes.length;m++) {
var nd = nodes[m];
var slotport=SetupWizard.getDataValue("slotport", nd);
var access_vlan=SetupWizard.getDataValue("access_vlan", nd);
if (slotport==vals[k]) {
if (access_vlan!=null) {
var found=false;
if (access_vlan.length>0) {
var vlans=access_vlan.split(",");
for (var v=0; v<vlans.length; v++) {
if (vlans[v]==vlan) {
found=true;
break;
}
}
}
if (!found) {
if(SetupWizard.getVlanPortChange("port") == false && updflag) {
SetupWizard.setVlanPortChange("port",
SetupWizard.isPortMemberChanged(nd, vlan, false));
}
if(!slotport.match("PC")) {
var cmd = "show interface "+ethernettype +" "+ slotport +" switchport native-vlan"
var xDocs = CommandBuilder.execCmdReturnResult(cmd);
var temp_val = xDocs[1].childNodes[0].firstChild.nodeValue
native_vlan = (temp_val.split(" "))[0];
SetupWizard.setDataValue("native_vlan",native_vlan, nd, updflag);
var accessvlan = vlan;
SetupWizard.setDataValue("native_vlan",native_vlan, nd, updflag);
SetupWizard.setDataValue("access_vlan",accessvlan, nd, updflag);
var accessvlanNd = SetupWizard.getDataNode("access_vlan",nd)
}
if (isfactoryDefault && (vlan !='1' && slotport == '1/0')){
accessvlanNd.setAttribute('execlater','yes');
}
}
}
done = true;
break;
}
}
if(done) break;
}
}
}
}
this.validate = function()
{
return true;
}
this.writeDataXML = function()
{
if(this.vlansTable.tablePlugin('getDataSelected', true).length > 0)
var selectedRowVlanId = this.vlansTable.tablePlugin('getDataSelected', true)[0]['vlan_id'];
for(var key in vlanPoolsTableData) {
if(vlanPoolsTableData[key][POOL_ACTION_IDX] == 'delete') {
var currVlanPool = null;
var k = 0;
while(currVlanPool = SetupWizard.getRowData(k,"vlanpools")) {
var id = k;
var currVlanPoolData = SetupWizard.getRowDataValue(k++,"vlanpools");
if(key ==  currVlanPoolData['vlan_name']) {
var nd = SetupWizard.getRowData(id, "vlanpools");
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(id, "vlanpools");
} else {
nd.setAttribute("flag","delete");
}
}
}
} else if((vlanPoolsTableData[key][POOL_ACTION_IDX] == 'add') || (vlanPoolsTableData[key][POOL_ACTION_IDX] == 'update')){
var currVlanPool = null;
var k = 0;
var id = -1;
var found = false;
while(currVlanPool = SetupWizard.getRowData(k,"vlanpools")) {
var currVlanPoolData = SetupWizard.getRowDataValue(k,"vlanpools");
if(key ==  currVlanPoolData['vlan_name']) {
found = true;
id = k;
if(vlanPoolsTableData[key][VLAN_MAPPING_IDX] == '') {
currVlanPoolData['vlan_mapping'] = '0';
} else {
currVlanPoolData['vlan_mapping'] = vlanPoolsTableData[key][VLAN_MAPPING_IDX];
}
SetupWizard.setRowDataValue(id, "vlanpools", currVlanPoolData);
break;
}
k++;
}
if(!found) {
var currVlanPoolData = [];
if(vlanPoolsTableData[key][VLAN_MAPPING_IDX] == "" && selectedRowVlanId != undefined)
currVlanPoolData['vlan_mapping'] =  selectedRowVlanId;
else
currVlanPoolData['vlan_mapping'] =  vlanPoolsTableData[key][VLAN_MAPPING_IDX];
currVlanPoolData['vlan_name'] = key;
SetupWizard.setRowDataValue(id, "vlanpools", currVlanPoolData);
}
}
}
$parentThis.vlansTable.tablePlugin('disableEdit', true);
for(var key in vlansTableData) {
this.populateNativePort(key, vlansTableData[key][VLAN_PORTMEM_IDX]);
if(vlansTableData[key][VLAN_ACTION_IDX] == 'delete') {
var currVlan = null;
var k = 0;
var UpdatedVlanRow = SetupWizard.getUpdatedVlanRow();
while(currVlan = UpdatedVlanRow[k]) {
var id = k;
var currVlanData = SetupWizard.syncVlanData(k,UpdatedVlanRow);
if(key ==  currVlanData['vlan_id']) {
var np = SetupWizard.getUpdatedVlanRow();
var nd = np[k];
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(id, "vlans");
} else {
nd.setAttribute("flag","delete");
for(var p=0;p<currVlan.childNodes.length;p++){
if(currVlan.childNodes[p].nodeName == 'old_globalprefix1' && currVlan.childNodes[p].firstChild!=null)
currVlan.childNodes[p].setAttribute("flag", "update");
}
for(var q=0;q<currVlan.childNodes.length;q++){
if(currVlan.childNodes[q].nodeName == 'old_globalprefix2' && currVlan.childNodes[q].firstChild!=null)
currVlan.childNodes[q].setAttribute("flag", "update");
}
for(var r=0;r<currVlan.childNodes.length;r++){
if(currVlan.childNodes[r].nodeName == 'old_globalprefix3' && currVlan.childNodes[r].firstChild!=null)
currVlan.childNodes[r].setAttribute("flag", "update");
}
}
}
k++;
}
} else if((vlansTableData[key][VLAN_ACTION_IDX] == 'add') || (vlansTableData[key][VLAN_ACTION_IDX] == 'update')) {
var currVlan = null;
var k = 0;
var id = -1;
var found = false;
var UpdatedVlanRow2 = SetupWizard.getUpdatedVlanRow();
while(currVlan = UpdatedVlanRow2[k]) {
var currVlanData = SetupWizard.syncVlanData(k,UpdatedVlanRow2);
if(key ==  currVlanData['vlan_id']) {
found = true;
id = k;
if(vlansTableData[key][VLAN_ACTION_IDX] == 'update' && vlanDelSts == true){
var currVlan1 = null;
var k1 = 0;
var UpdatedVlanRow3 = SetupWizard.getUpdatedVlanRow();
while(currVlan1 = UpdatedVlanRow3[k1]) {
var currVlanData1 = SetupWizard.syncVlanData(k1,UpdatedVlanRow3);
if(key ==  currVlanData1['vlan_id']) {
id1 = k1;
currVlan1.childNodes[2].setAttribute("flag","delete");
break;
}
k1++;
}
}else{
currVlanData['vlan_pool_member'] = vlansTableData[key][VLAN_POOLMEM_IDX];
currVlanData['vlan_name'] = vlansTableData[key][VLANNAME_IDX];
currVlanData['vlan_pool_member'] = vlansTableData[key][VLAN_POOLMEM_IDX] != 'All' ? vlansTableData[key][VLAN_POOLMEM_IDX] : '';
}
if(!isfactoryDefault) {
currVlanData['vlan_oipaddress'] = vlansTableData[key][VLAN_OIPADDR_IDX] ? vlansTableData[key][VLAN_OIPADDR_IDX] : '' ;
currVlanData['pool_namedvlan'] = vlansTableData[key][POOL_NAMEDVLAN_IDX];
}
currVlanData['vlan_ipaddress'] = vlansTableData[key][VLAN_IPADDR_IDX];
currVlanData['vlan_netmask'] = vlansTableData[key][VLAN_NETMASK_IDX];
if(vlansTableData[key][VLAN_NAT_STATUS_IDX] == 'true') {
currVlanData['nat_status'] = vlansTableData[key][VLAN_NAT_STATUS_IDX]; }
else {
if(currVlanData['nat_status'] != '')
currVlanData['nat_status'] = vlansTableData[key][VLAN_NAT_STATUS_IDX];
}
currVlanData['vlan_portMembers'] = vlansTableData[key][VLAN_PORTMEM_IDX];
currVlanData['vlan_dhcp'] = vlansTableData[key][VLAN_DHCP_IDX];
currVlanData['dflt_namedvlan'] = vlansTableData[key][DFLT_NAMEDVLAN_IDX];
currVlanData['dhcp_orighelper'] = vlansTableData[key][DHCP_ORIGHELPER_IDX];
currVlanData['dhcp_iphelper'] = vlansTableData[key][DHCP_IPHELPER_IDX];
currVlanData['dhcp_name'] = vlansTableData[key][DHCP_NAME_IDX];
currVlanData['dhcp_network'] = vlansTableData[key][DHCP_NETWORK_IDX];
currVlanData['dhcp_netmask'] = vlansTableData[key][DHCP_NETMASK_IDX];
currVlanData['dhcp_domain'] = vlansTableData[key][DHCP_DOMAIN_IDX];
currVlanData['dhcp_dns1'] = vlansTableData[key][DHCP_DNS1_IDX];
currVlanData['dhcp_dns2'] = vlansTableData[key][DHCP_DNS2_IDX];
currVlanData['dhcp_wins1'] = vlansTableData[key][DHCP_WINS1_IDX];
currVlanData['dhcp_wins2'] = vlansTableData[key][DHCP_WINS2_IDX];
currVlanData['dhcp_def_router'] = vlansTableData[key][DHCP_DEF_ROUTER_IDX];
currVlanData['globalprefix1'] = typeof(vlansTableData[key][VLAN_IPV6_IDX].split(',')[0]) == "undefined" ? "" : vlansTableData[key][VLAN_IPV6_IDX].split(',')[0];
currVlanData['globalprefix2'] = typeof(vlansTableData[key][VLAN_IPV6_IDX].split(',')[1]) == "undefined" ? "" : vlansTableData[key][VLAN_IPV6_IDX].split(',')[1];
currVlanData['globalprefix3'] = typeof(vlansTableData[key][VLAN_IPV6_IDX].split(',')[2]) == "undefined" ? "" : vlansTableData[key][VLAN_IPV6_IDX].split(',')[2];
currVlanData['dhcp_name'] = (vlansTableData[key][VLAN_DHCP_IDX] == 'server' && vlansTableData[key][DHCP_NAME_IDX].length == 0 ) ? "VLAN_" + key : vlansTableData[key][DHCP_NAME_IDX];
SetupWizard.setRowDataValue(id, "vlans", currVlanData);
for(var delflag=0;delflag<currVlan.childNodes.length;delflag++){
if(currVlan.childNodes[delflag].nodeName == 'globalprefix1' || currVlan.childNodes[delflag].nodeName == 'globalprefix2' || currVlan.childNodes[delflag].nodeName == 'globalprefix3'){
currVlan.childNodes[delflag].removeAttribute("flag");
}
}
var arrDif = diffArray(vlansTableData[key][VLAN_OLDIPV6_IDX].split(','),vlansTableData[key][VLAN_IPV6_IDX].split(','));
if(arrDif.length > 0 && arrDif[0] != ""){
for(var a=0;a<arrDif.length;a++){
var indx = $.inArray(arrDif[a],vlansTableData[key][VLAN_OLDIPV6_IDX].split(','));
if(indx==0){
for(var c=0;c<currVlan.childNodes.length;c++){
if(currVlan.childNodes[c].nodeName == 'old_globalprefix1'){
currVlan.childNodes[c].setAttribute("flag", "update");
if(parseInt(currVlanData.vlan_id) == 1){
if(currVlan.childNodes[c].firstChild && currVlan.childNodes[c].firstChild.nodeValue!="")
vlan1DelValue.push(currVlan.childNodes[c].firstChild.nodeValue);
}
}
}
}
if(indx==1){
for(var d=0;d<currVlan.childNodes.length;d++){
if(currVlan.childNodes[d].nodeName == 'old_globalprefix2'){
currVlan.childNodes[d].setAttribute("flag", "update");
if(parseInt(currVlanData.vlan_id) == 1){
if(currVlan.childNodes[d].firstChild && currVlan.childNodes[d].firstChild.nodeValue!="")
vlan1DelValue.push(currVlan.childNodes[d].firstChild.nodeValue);
}
}
}
}
if(indx==2){
for(var e=0;e<currVlan.childNodes.length;e++){
if(currVlan.childNodes[e].nodeName == 'old_globalprefix3'){
currVlan.childNodes[e].setAttribute("flag", "update");
if(parseInt(currVlanData.vlan_id) == 1){
if(currVlan.childNodes[e].firstChild && currVlan.childNodes[e].firstChild.nodeValue!="")
vlan1DelValue.push(currVlan.childNodes[e].firstChild.nodeValue);
}
}
}
}
}
var vlan1DelStrValue = vlan1DelValue.join();
SetupWizard.setDataValue("delvalue_vlan1_ipv6", vlan1DelStrValue);
}
var arrDif1 = diffArray(vlansTableData[key][VLAN_IPV6_IDX].split(','),vlansTableData[key][VLAN_OLDIPV6_IDX].split(','));
if(arrDif1.length > 0  && arrDif1[0] != ""){
for(var b=0;b<arrDif1.length;b++){
var indx1 = $.inArray(arrDif1[b],vlansTableData[key][VLAN_IPV6_IDX].split(','));
if(indx1==0){
for(var f=0;f<currVlan.childNodes.length;f++){
if(currVlan.childNodes[f].nodeName == 'globalprefix1'){
currVlan.childNodes[f].setAttribute("flag", "update");
if(parseInt(currVlanData.vlan_id) == 1){
if(currVlan.childNodes[f].firstChild && currVlan.childNodes[f].firstChild.nodeValue!="")
vlan1AddValue.push(currVlan.childNodes[f].firstChild.nodeValue);
}
}
}
}
if(indx1==1){
for(var g=0;g<currVlan.childNodes.length;g++){
if(currVlan.childNodes[g].nodeName == 'globalprefix2'){
currVlan.childNodes[g].setAttribute("flag", "update");
if(parseInt(currVlanData.vlan_id) == 1){
if(currVlan.childNodes[g].firstChild && currVlan.childNodes[g].firstChild.nodeValue!="")
vlan1AddValue.push(currVlan.childNodes[g].firstChild.nodeValue);
}
}
}
}
if(indx1==2){
for(var h=0;h<currVlan.childNodes.length;h++){
if(currVlan.childNodes[h].nodeName == 'globalprefix3'){
currVlan.childNodes[h].setAttribute("flag", "update");
if(parseInt(currVlanData.vlan_id) == 1){
if(currVlan.childNodes[h].firstChild && currVlan.childNodes[h].firstChild.nodeValue!="")
vlan1AddValue.push(currVlan.childNodes[h].firstChild.nodeValue);
}
}
}
}
}
var vlan1AddStrValue = vlan1AddValue.join();
SetupWizard.setDataValue("addvalue_vlan1_ipv6", vlan1AddStrValue);
}
break;
}
k++;
}
while(currVlanPool = SetupWizard.getRowData(k,"vlanpools")) {
var currVlanPoolData = SetupWizard.getRowDataValue(k,"vlanpools");
if(key == currVlanPoolData['vlan_name']){
found = true;
id = k;
if(vlanPoolsTableData[vlansTableData[key][1]][1] == '') {
currVlanPoolData['vlan_mapping'] = '0';
} else {
currVlanPoolData['vlan_mapping'] = vlanPoolsTableData[vlansTableData[key][1]]?vlanPoolsTableData[vlansTableData[key][1]][1]:'0';
}
SetupWizard.setRowDataValue(id, "vlanpools", currVlanPoolData);
break;
}
k++;
}
if(!found) {
var currVlanData = [];
currVlanData['vlan_id'] = key;
currVlanData['vlan_name'] = vlansTableData[key][VLANNAME_IDX];
if(vlansTableData[key][VLAN_ACTION_IDX] == 'update' && vlanDelSts == true){
var currVlan1 = null;
var k1 = 0;
var UpdatedVlanRow4 = SetupWizard.getUpdatedVlanRow();
while(currVlan1 = UpdatedVlanRow4[k1]) {
var currVlanData1 = SetupWizard.syncVlanData(k1,UpdatedVlanRow4);
if(key ==  currVlanData1['vlan_id']) {
id1 = k1;
currVlan1.childNodes[2].setAttribute("flag","delete");
break;
}
k1++;
}
}else{
currVlanData['vlan_pool_member'] = vlansTableData[key][VLAN_POOLMEM_IDX] != 'All' ? vlansTableData[key][VLAN_POOLMEM_IDX] : '';
}
currVlanData['vlan_oipaddress'] = vlansTableData[key][VLAN_OIPADDR_IDX] ? vlansTableData[key][VLAN_OIPADDR_IDX] : '' ;
currVlanData['vlan_ipaddress'] = vlansTableData[key][VLAN_IPADDR_IDX];
currVlanData['vlan_netmask'] = vlansTableData[key][VLAN_NETMASK_IDX];
currVlanData['nat_status'] = vlansTableData[key][VLAN_NAT_STATUS_IDX];
currVlanData['vlan_portMembers'] = vlansTableData[key][VLAN_PORTMEM_IDX];
currVlanData['vlan_dhcp'] = vlansTableData[key][VLAN_DHCP_IDX];
currVlanData['pool_namedvlan'] = vlansTableData[key][POOL_NAMEDVLAN_IDX];
currVlanData['dflt_namedvlan'] = vlansTableData[key][DFLT_NAMEDVLAN_IDX];
currVlanData['dhcp_orighelper'] = vlansTableData[key][DHCP_ORIGHELPER_IDX];
currVlanData['dhcp_iphelper'] = vlansTableData[key][DHCP_IPHELPER_IDX];
currVlanData['dhcp_name'] = vlansTableData[key][DHCP_NAME_IDX];
currVlanData['dhcp_network'] = vlansTableData[key][DHCP_NETWORK_IDX];
currVlanData['dhcp_netmask'] = vlansTableData[key][DHCP_NETMASK_IDX];
currVlanData['dhcp_domain'] = vlansTableData[key][DHCP_DOMAIN_IDX];
currVlanData['dhcp_dns1'] = vlansTableData[key][DHCP_DNS1_IDX];
currVlanData['dhcp_dns2'] = vlansTableData[key][DHCP_DNS2_IDX];
currVlanData['dhcp_wins1'] = vlansTableData[key][DHCP_WINS1_IDX];
currVlanData['dhcp_wins2'] = vlansTableData[key][DHCP_WINS2_IDX];
currVlanData['dhcp_def_router'] = vlansTableData[key][DHCP_DEF_ROUTER_IDX];
currVlanData['globalprefix1'] = typeof(vlansTableData[key][VLAN_IPV6_IDX].split(',')[0]) == "undefined" ? "" : vlansTableData[key][VLAN_IPV6_IDX].split(',')[0];
currVlanData['globalprefix2'] = typeof(vlansTableData[key][VLAN_IPV6_IDX].split(',')[1]) == "undefined" ? "" : vlansTableData[key][VLAN_IPV6_IDX].split(',')[1];
currVlanData['globalprefix3'] = typeof(vlansTableData[key][VLAN_IPV6_IDX].split(',')[2]) == "undefined" ? "" : vlansTableData[key][VLAN_IPV6_IDX].split(',')[2];
currVlanData['dhcp_name'] = (vlansTableData[key][VLAN_DHCP_IDX] == 'server' && vlansTableData[key][DHCP_NAME_IDX].length == 0 ) ? "VLAN_" + key : vlansTableData[key][DHCP_NAME_IDX];
SetupWizard.setRowDataValue(id, "vlans", currVlanData);
if(!found && $parentThis.vlanName_text.tablePlugin('getFullDataWithOptions').length>1) {
var currVlanPoolData = [];
if(key == "" && selectedRowVlanId != undefined){
currVlanPoolData['vlan_mapping'] =  selectedRowVlanId;
}
else
{
currVlanPoolData['vlan_mapping'] =  vlanPoolsTableData[vlansTableData[key][1]]?vlanPoolsTableData[vlansTableData[key][1]][1]:'0';
}
currVlanPoolData['vlan_name'] = vlansTableData[key][1];
for(var c = 0; c < SetupWizard.getDataNode('vlanpools').childNodes.length; c++){
if(WebUtil.getChildNodes(SetupWizard.getDataNode('vlanpools'))){
if(WebUtil.getChildNodes(SetupWizard.getDataNode('vlanpools'))[c] && WebUtil.getChildNodes(SetupWizard.getDataNode('vlanpools'))[c].childNodes[0].firstChild.nodeValue == vlansTableData[key][1]){
if(WebUtil.getChildNodes(SetupWizard.getDataNode('vlanpools')))
WebUtil.getChildNodes(SetupWizard.getDataNode('vlanpools'))[c].childNodes[1].firstChild.nodeValue = vlanPoolsTableData[vlansTableData[key][1]]?vlanPoolsTableData[vlansTableData[key][1]][1]:'0';
WebUtil.getChildNodes(SetupWizard.getDataNode('vlanpools'))[c].childNodes[1].setAttribute("flag","update");
break;
}
}
}
}
}
}
}
var svcDhcp = this.isDhcpEnabled();
SetupWizard.setDataValue("service_dhcp", svcDhcp);
}
this.summary = function(){
var vnum = 0;
var m=0;
while(nd=SetupWizard.getRowData(m++, "vlanpools")) {
if (nd.getAttribute("flag")!="delete")
vnum++;
}
var str ="VLAN Names: " +vnum+"</br>";
return str;
}
}
var vlanObj = new vlanipinterface();
function activateDelete(){
if($('#secondaryIpList option:selected')){
$(".popUp_button div:last").removeClass('buttonPE-disabled').addClass('buttonPE-active');
}
}
function diffArray(a, b) {
var seen = [], diff = [];
for ( var i = 0; i < b.length; i++)
seen[b[i]] = true;
for ( var i = 0; i < a.length; i++)
if (!seen[a[i]])
diff.push(a[i]);
return diff;
}
