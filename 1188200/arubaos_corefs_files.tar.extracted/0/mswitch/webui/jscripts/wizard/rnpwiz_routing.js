function rnpwizRouting() {
this.$parent_div_routing = $('<div />');
this.$parent_div_ospf = $('<div />');
this.$parent_div_dhcp = $('<div />');
var OSPFDB = [];
var OSPF_AREA_IDX = 1;
var container = $("#routingContainer");
var tunnelDataNode = SetupWizard.getDataNode('rnp_networking_tunnel');
var tunnelDataNodeLen = WebUtil.getChildNodes(tunnelDataNode).length;
var tunnelArr = [];
for(var tunnel=0;tunnel<tunnelDataNodeLen;tunnel++){
var tunnel_existing_data_row = WebUtil.getChildNodes(tunnelDataNode)[tunnel];
if(tunnel_existing_data_row.getAttribute('flag') != 'delete'){
tunnelArr.push(SetupWizard.getDataValue("tunnel_id", tunnel_existing_data_row));
}
}
var vlanDataNode = SetupWizard.getDataNode('rnp_networking_vlansid');
var vlanDataNodeLen = WebUtil.getChildNodes(vlanDataNode).length;
var confVlanId = [];
for(var vln=0;vln<vlanDataNodeLen;vln++){
var vlan_existing_data_row = WebUtil.getChildNodes(vlanDataNode)[vln];
if(vlan_existing_data_row.getAttribute('flag') != 'delete'){
confVlanId.push(SetupWizard.getDataValue("vlanid", vlan_existing_data_row));
}
}
var $parentThis = this;
this.init = function() {
var routerTblContStyle = "style='border: 1px solid #7F9DB9; padding: 10px 10px 26px;width: 570px;' ";
var tablContainer = "<div id='routingContainer' style='display:none;' >";
tablContainer += "<table class='wizard-datatable' cellspacing='0' cellpadding='0'><tr><td>";
tablContainer += "<table style='font-family: Verdana, Arial, Microsoft Sans Serif;font-size:11px;nowrap;'>";
tablContainer += " <tr><td> ";
tablContainer += "<div id='captivetablist' class='interface_tabs_1_3'>";
tablContainer += "<ul>";
tablContainer += "<li><a name='routingstandalone' class='dependOnTAble' href='#' />Ip Routes</a></li>";
tablContainer += "<li><a name='routingstandalone' class='dependOnTAble' href='#' />OSPF</a></li>";
tablContainer += "<li><a name='routingstandalone' class='dependOnTAble' href='#' />DHCP Pools</a></li>";
tablContainer += "</ul>";
tablContainer += "</div> ";
tablContainer += "<div id='staticRoutesTable'" + routerTblContStyle + "></div>";
tablContainer += "<div id='ospfTable'" + routerTblContStyle + "></div>";
tablContainer += "<div id='dhcpTable'" + routerTblContStyle + "></div>";
tablContainer += "</td></tr></table></td></tr></div>";
SetupWizard.setMainHeader("Specify Routing Info for <span style='color:2222cc' class='saucetxt'>"+grpGlobalArr[0]+"</span>");
var str = SetupWizard.getHeader();
str += tablContainer;
var vm = SetupWizard.getMainPanel();
this.htmlStr = str + this.createRoutingBottomContent();
vm.innerHTML = this.htmlStr;
$("#routingContainer").show();
this.initRoutingTable();
this.initOspfTable();
this.initDhcpTable();
this.createRoutingTable();
this.createDHCPPoolTable();
this.createtOSPFHeadContent();
this.createOspfTable();
this.buttonEdit = $("#ospf");
this.buttonEdit.click(this.editClick);
$("#controllerIp").append($('<option>', { "" : "--" }));
$.each(updateRemoteNodeProf.toObject(confVlanId), function(index, value) {
$("#controllerIp")
.append($('<option>', { value : index })
.text(value));
});
if(SetupWizard.getDataNode("controller_ip").getAttribute('flag') != 'delete')
var controllerIPVal = SetupWizard.getDataValue("controller_ip");
else
var controllerIPVal = "";
$("#controllerIp option").each(function() {
if($.trim($(this).text()) == controllerIPVal) {
$(this).attr('selected', 'selected');
}
});
if(SetupWizard.getDataNode("domain_name_server").getAttribute('flag') != 'delete')
var controller_domain_val = SetupWizard.getDataValue("domain_name_server");
else
var controller_domain_val = "";
$("#domainNameServer").val(controller_domain_val);
if(SetupWizard.getDataNode("router_id").getAttribute('flag') != 'delete')
var router_id = SetupWizard.getDataValue("router_id");
else
var controller_domain_val = "";
$("#routerId").val(router_id);
if(SetupWizard.getDataNode("router_status").getAttribute('flag') != 'delete')
var router_status = SetupWizard.getDataValue("router_status") === "router ospf" ? "Enabled" : "";
else
var router_status = "";
$("#ospfStatus option").each(function() {
if($.trim($(this).text()) == router_status) {
$(this).attr('selected', 'selected');
}
});
if(SetupWizard.getDataNode("router_vlan").getAttribute('flag') != 'delete')
var router_vlan = SetupWizard.getDataValue("router_vlan");
else
var controller_domain_val = "";
$("#portsid").text(router_vlan);
$(".t_cell_pool_type select").live('change', function(){
if($(".t_cell_pool_type select").val() === 'Tunnel'){
$(".t_cell_pool_type_id select").empty();
$.each(updateRemoteNodeProf.toObject(tunnelArr), function(key, value) {
$(".t_cell_pool_type_id select")
.append($('<option>', { value : key })
.text(value));
});
}
else{
$(".t_cell_pool_type_id select").empty();
$.each(updateRemoteNodeProf.toObject(confVlanId), function(key, value) {
$(".t_cell_pool_type_id select")
.append($('<option>', { value : key })
.text(value));
});
}
});
$.each($('#captivetablist a[name=routingstandalone]'), function(i) {
$(this).bind('dependOnTAbleClick', function() {
showRoutingTbls(i);
});
});
showRoutingTbls(0);
}
this.toObject = function(arr) {
var rv = {};
for (var i = 0; i < arr.length; ++i)
if (arr[i] !== undefined)
rv[arr[i]] = arr[i];
return rv;
}
this.editClick = function() {
if(SetupWizard.validateWarnPopup())
$parentThis.showEditDialog($parentThis.buttonEdit);
}
this.showEditDialog = function($parent) {
$parent.popUpComponent({
controller : {
_constructorController: function(){
var self = this;
var data = $('#portsid').text()!= "" ? $('#portsid').text().split(",") : "";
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
actionOk: function () {
var selected_option = this.$selected_ports.find('option');
var value = '';
$.each(this.$selected_ports.find('option'), function(){
value += $(this).val() + ',';
})
var value = value.slice(0, value.length - 1);
if(value == "")
$("#portsid").text("--");
else
$("#portsid").text(value);
this.close();
}
},
view       : '#vlan1_3_ports_popup',
modal      : true,
width      : 170
});
}
this.initRoutingTable = function(get_cnt) {
var headerkeysmms = new Array("destip", "destmask", "nexthope", "ipsectunnel");
var ix=0, cnt=0, nv=null, nd=null;
this.vlanDataArrRut = new Array();
var indexfound = false;
nd = SetupWizard.getDataNode("rnp_routing");
while(nv = SetupWizard.getRowData(ix++, "ip_route", nd)) {
if(nv.getAttribute("flag") == "delete") continue;
if(!get_cnt) {
var nvp = SDModel.getRowDataValueNode(nv);
var nvpJs = this.convXml(nvp,headerkeysmms);
this.vlanDataArrRut.push(nvpJs);
}
cnt++;
}
if(get_cnt) {
return (cnt);
}
}
this.initOspfTable = function(get_cnt) {
var headerkeysmms = new Array("ospf_area");
var ix=0, cnt=0, nv=null, nd=null;
this.vlanDataArrOspf = new Array();
var indexfound = false;
nd = SetupWizard.getDataNode("rnp_routing");
while(nv = SetupWizard.getRowData(ix++, "dhcp_ospf", nd)) {
if(nv.getAttribute("flag") == "delete") continue;
if(!get_cnt) {
var nvp = SDModel.getRowDataValueNode(nv);
var nvpJs = this.convXml(nvp,headerkeysmms);
this.vlanDataArrOspf.push(nvpJs);
}
cnt++;
}
if(get_cnt) {
return (cnt);
}
var i = 0;
while (ospf = SetupWizard.getRowData(i, "dhcp_ospf")) {
if (ospf.getAttribute("flag") == "delete" || ospf.getAttribute("flag") == "add") {
i++;
continue;
}
var ospfData = SetupWizard.getRowDataValue(i, "dhcp_ospf");
if($.trim(ospfData.group) == grpGlobalArr[0] || ospf.getAttribute('flag') == 'add'){
var ospf_area = WebUtil.trimString(ospfData["ospf_area"]);
OSPFDB[ospf_area] = [ '', ''];
OSPFDB[ospf_area][OSPF_AREA_IDX] = ospfData["ospf_area"];
}
i++;
}
}
this.initDhcpTable = function(get_cnt) {
var headerkeysmms = new Array("pool","domain_name","pool_type", "pool_type_id","startip","endip","host");
var ix=0, cnt=0, nv=null, nd=null;
this.vlanDataArrDhcp = new Array();
var indexfound = false;
nd = SetupWizard.getDataNode("rnp_routing");
while(nv = SetupWizard.getRowData(ix++, "dhcp_pools", nd)) {
if(nv.getAttribute("flag") == "delete") continue;
if(!get_cnt) {
var nvp = SDModel.getRowDataValueNode(nv);
var nvpJs = this.convXmlDhcp(nvp,headerkeysmms);
this.vlanDataArrDhcp.push(nvpJs);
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
this.convXmlDhcp = function(o,hk) {
var ix=0, ro = [];
var range = "";
for(ix=0; ix<hk.length; ix++) {
if(hk[ix] === 'startip' && o[hk[ix]] != '0.0.0.0'){
var sip = o[hk[ix]];
if(sip !== "")
range += sip+"-";
else
range += "--";
}
if(hk[ix] === 'endip' && o[hk[ix]] != '0.0.0.0'){
var eip = o[hk[ix]];
if(eip !== "")
range += eip+"/";
else
range += "";
}
if(hk[ix] === 'host' && o[hk[ix]] != 0){
var host = o[hk[ix]];
range += "host "+host;
}
if(hk[ix] === 'host'){
ro.push(range);
}
if(hk[ix] != 'startip' && hk[ix] != 'endip' && hk[ix] != 'host'){
ro.push(o[hk[ix]]);
}
}
return ro;
}
this.createtOSPFHeadContent = function() {
var ospfdata = '<div style="width:100%">';
ospfdata += '<table border="0" width="100%"><tr><td>Router ID :</td>';
ospfdata += '<td><input id="routerId" type="text" style="width:115px !important;margin-left:2px" /></td></tr>';
ospfdata += '<tr><td style="width: 68px;">Status:</td><td>';
ospfdata += '<select id="ospfStatus" style="width:115px !important;margin-left:2px">';
ospfdata += '<option value="Enabled">Enabled&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</option>';
ospfdata += '<option value="" selected> Disabled</option></select>';
ospfdata += '</td></tr>';
ospfdata += '<tr><td>VLANs :</td>';
ospfdata += '<td> <span id="portsid" style="margin-left:2px">--</span>&nbsp;&nbsp; <a id="ospf" class="" href="#">Edit</td></tr>';
ospfdata += '</table></div><br/>';
$('#ospfTable').empty();
$('#ospfTable').append(ospfdata);
}
this.createRoutingBottomContent = function() {
var routerBtm = '<div style="width:100%">';
routerBtm += '<table><tr><td>Domain Name Sever :</td>';
routerBtm += '<td><input id="domainNameServer" type="text" style="margin-left:0" value="" size="14" /></td></tr>';
routerBtm += '<tr><td>Controller IP :</td><td>';
routerBtm += '<select id="controllerIp">';
routerBtm += '</select></td></tr>';
routerBtm += '</table></div><br/>';
return routerBtm;
}
showRoutingTbls = function(ix) {
var vm_a = new Array("staticRoutesTable", "ospfTable", "dhcpTable");
var vm_t = document.getElementsByName("routingstandalone");
switch (ix) {
case 0:
default:
var vm_s = new Array("block", "none", "none", "none");
var vm_c = new Array("active", "link", "link", "link");
for ( var i = 0; i < vm_a.length; i++) {
var vm = document.getElementById(vm_a[i]);
if (vm) {
vm.style.display = vm_s[i];
}
vm_t[i].className = vm_c[i];
$(vm_t[i]).addClass('dependOnTAble');
document.getElementById('ospfTable').style.height = "162px";
}
break;
case 1:
var vm_s = new Array("none", "block", "none", "none");
var vm_c = new Array("link", "active", "link", "link");
for ( var i = 0; i < vm_a.length; i++) {
var vm = document.getElementById(vm_a[i]);
if (vm) {
vm.style.display = vm_s[i];
}
vm_t[i].className = vm_c[i];
$(vm_t[i]).addClass('dependOnTAble');
document.getElementById('ospfTable').style.height = "242px";
}
break;
case 2:
var vm_s = new Array("none", "none", "block", "none");
var vm_c = new Array("link", "link", "active", "link");
for ( var i = 0; i < vm_a.length; i++) {
var vm = document.getElementById(vm_a[i]);
if (vm) {
vm.style.display = vm_s[i];
}
vm_t[i].className = vm_c[i];
$(vm_t[i]).addClass('dependOnTAble');
document.getElementById('ospfTable').style.height = "162px";
}
break;
}
}
this.createRoutingTable = function() {
var self = this;
var cellsOptions = [ {
type : 'text',
name : 'destip',
ellipsis : 10,
validation : function(newValue, editObj) {
var valid = true;
if (WebUtil.validateIP(newValue)) {
editObj[0].select();
SetupWizard.errmsg("Invalid IP Address.",editObj[0]);
valid = false;
}
return valid;
}
}, {
type : 'text',
name : 'destmask',
ellipsis : 15,
validation : function(newValue, editObj) {
var valid = true;
if (WebUtil.validateNetMask(newValue)) {
SetupWizard.errmsg("Invalid Netmask.",editObj[0]);
valid = false;
}
return valid;
}
}, {
type : 'text',
name : 'nexthope',
ellipsis : 15,
validation : function(newValue, editObj) {
var valid = true;
if(newValue != ""){
if (WebUtil.validateIP(newValue)) {
SetupWizard.errmsg("Invalid IP Address.",editObj[0]);
valid = false;
}
}
return valid;
}
}, {
type : 'checkbox',
name : 'ipsectunnel',
validation : function(newValue, editObj) {
var valid = true;
return valid;
}
}
];
this.$parent_div_routing.tablePlugin({
build_title : true,
build_header : true,
zero_spacing : true,
title_text : 'Static Routes',
scroll : 20,
height : 100,
cells_width : [ 110, 180, 110, 100 ],
header_names : [ "Destination IP", "Destination Mask", "Next Hop", "IPSec Tunnel" ],
handlerSelectRow: function() {
if (self.$parent_div_routing.tablePlugin('getDataSelected')[0][0] != 1 )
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
},
handlerDisableEdit: function() {
var nexthop = self.$parent_div_routing.tablePlugin('getDataSelected')[0][2];
var ipsectnl = self.$parent_div_routing.tablePlugin('getDataSelected')[0][3]
if(nexthop === "" && ipsectnl == 'false'){
SetupWizard.errmsg("Please assign value for Next Hop or select IPSec tunnel.");
return false;
}
var routingData = self.$parent_div_routing.tablePlugin('getFullDataWithOptions');
for(var md=0;md<routingData.length;md++){
var selectedLineNo = self.$parent_div_routing.tablePlugin('getNumSelected')[0];
if(selectedLineNo !=  md){
var dip = routingData[md].data.destip;
var dmask = routingData[md].data.destmask;
var nxtHope = routingData[md].data.nexthope;
var ipsecT = routingData[md].data.ipsectunnel;
var selip = routingData[selectedLineNo].data.destip;
var selmask = routingData[selectedLineNo].data.destmask;
var selnexthope = routingData[selectedLineNo].data.nexthope;
var selIpsecT = routingData[selectedLineNo].data.ipsectunnel;
if(dip === selip && dmask === selmask && nxtHope === selnexthope){
SetupWizard.errmsg("Same ip, mask and next-hope already exists.");
return false;
}
}
}
}
};
this.$parent_div_routing.tablePlugin('setRowOptions', rowOptions);
this.$parent_div_routing.tablePlugin('setCellsOptions', cellsOptions);
this.$parent_div_routing.tablePlugin('addRows',this.vlanDataArrRut, false, {status: 'unchanged'});
$('#staticRoutesTable').empty();
$('#staticRoutesTable').append(this.$parent_div_routing);
var $containerButtons = $('<div/>');
var $buttonNew = $('<div>New</div>')
.addClass(NOT_DISABLE_TABLE_CLASS)
.button()
.css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide();
var $buttonOK = $('<div>OK</div>').button().hide().css('margin-right', '12px');
$buttonNew[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_routing.tablePlugin('addRow', ['',''], false, {
isUserFill: true
});
$buttonNew.hide();
$buttonCancel.show();
$buttonOK.show();
$buttonDelete.hide();
});
$buttonCancel[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_routing.tablePlugin('disableEdit',false);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
$buttonOK[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_routing.tablePlugin('disableEdit',true);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
var $buttonDelete = $('<div>Delete</div>').button();
$buttonDelete[0].button.setState('disabled');
$buttonDelete.addClass("notDisableTable");
$containerButtons.append($buttonNew);
$containerButtons.append($buttonOK);
$containerButtons.append($buttonCancel);
$containerButtons.append($buttonDelete);
$('#staticRoutesTable').append('<br/>');
$('#staticRoutesTable').append($containerButtons);
$buttonDelete[0].button.addHandler('newRow', 'active',function() {
SetupWizard.DelPopUp($buttonDelete,self.$parent_div_routing,true);
$('.layout-table').css('display','inline');
});
this.cancel = function(){
SetupWizard.deletecancel($buttonDelete[0],self.$parent_div_routing);
}
}
this.createOspfTable = function() {
var self = this;
var cellsOptions = [ {
type : 'text',
name : 'ospf_area',
ellipsis : 10,
validation : function(newValue, editObj) {
var valid = true;
if (WebUtil.validateIP(newValue)) {
editObj[0].select();
SetupWizard.errmsg("Invalid Area ID, should 'A.B.C.D' format.",editObj[0]);
valid = false;
}
return valid;
}
}
];
this.$parent_div_ospf.tablePlugin({
build_title : true,
build_header : true,
zero_spacing : true,
title_text : 'OSPF Profile',
scroll : 20,
height : 100,
cells_width : [150],
header_names : ["Area ID"],
handlerSelectRow: function() {
if (self.$parent_div_ospf.tablePlugin('getDataSelected')[0][0] != 1 )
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
var ospfArea = this.cells.ospf_area.getValue();
if (OSPFDB[ospfArea])
this.cells.ospf_area.o.isEditable = false;
},
handlerDisableEdit: function() {
var routingData_ospf = self.$parent_div_ospf.tablePlugin('getFullDataWithOptions');
for(var os=0;os<routingData_ospf.length;os++){
var selectedLineNo_ospf = self.$parent_div_ospf.tablePlugin('getNumSelected')[0];
if(selectedLineNo_ospf !=  os){
var areaid = routingData_ospf[os].data.ospf_area;;
var selareaid = routingData_ospf[selectedLineNo_ospf].data.ospf_area;
if(areaid === selareaid){
SetupWizard.errmsg("Same area id already exists.");
return false;
}
}
}
}
};
this.$parent_div_ospf.tablePlugin('setRowOptions', rowOptions);
this.$parent_div_ospf.tablePlugin('setCellsOptions', cellsOptions);
this.$parent_div_ospf.tablePlugin('addRows',this.vlanDataArrOspf, false, {status: 'unchanged'});
$('#ospfTable').append(this.$parent_div_ospf);
var $containerButtons = $('<div/>');
var $buttonNew = $('<div>New</div>')
.addClass(NOT_DISABLE_TABLE_CLASS)
.button()
.css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide();
var $buttonOK = $('<div>OK</div>').button().hide().css('margin-right', '12px');
$buttonNew[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_ospf.tablePlugin('addRow', [''], false, {
isUserFill: true
});
$buttonNew.hide();
$buttonCancel.show();
$buttonOK.show();
$buttonDelete.hide();
});
$buttonCancel[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_ospf.tablePlugin('disableEdit',false);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
$buttonOK[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_ospf.tablePlugin('disableEdit',true);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
var $buttonDelete = $('<div>Delete</div>').button();
$buttonDelete[0].button.setState('disabled');
$buttonDelete.addClass("notDisableTable");
$containerButtons.append($buttonNew);
$containerButtons.append($buttonOK);
$containerButtons.append($buttonCancel);
$containerButtons.append($buttonDelete);
$('#ospfTable').append('<br/>');
$('#ospfTable').append($containerButtons);
$buttonDelete[0].button.addHandler('newRow', 'active',function() {
SetupWizard.DelPopUp($buttonDelete,self.$parent_div_ospf,true);
$('.layout-table').css('display','inline');
});
this.cancel = function(){
SetupWizard.deletecancel($buttonDelete[0],self.$parent_div_ospf);
}
}
this.createDHCPPoolTable = function() {
var interfaceTypeList = [ "vlan", "Tunnel" ];
var self = this;
var cellsOptions = [ {
type : 'text',
name : 'pool',
ellipsis : 15,
validation : function(newValue, editObj) {
var valid = true;
if (newValue.length == 0) {
editObj[0].select();
SetupWizard.errmsg("Please provide a valid Pool Name ", editObj[0]);
valid = false;
} else {
var tableData = self.$parent_div_dhcp.tablePlugin('getAllData', true);
var currentIdx = self.$parent_div_dhcp.tablePlugin('getNumSelected')[0];
for ( var i = 0; i < tableData.length; i++) {
if (i != currentIdx) {
if (newValue == tableData[i]['pool'] ) {
editObj[0].select();
SetupWizard.errmsg("Pool name " + newValue + " already exists", editObj[0], this);
valid = false;
}
}
if (!valid)
break;
}
}
return valid;
}
}, {
type : 'text',
name : 'domain_name',
ellipsis : 15,
validation : function(newValue, editObj) {
var valid = true;
if (newValue.length > 0) {
var tableData = self.$parent_div_dhcp.tablePlugin('getAllData', true);
var currentIdx = self.$parent_div_dhcp.tablePlugin('getNumSelected')[0];
for ( var i = 0; i < tableData.length; i++) {
if (i != currentIdx) {
if (newValue == tableData[i]['domain_name']) {
editObj[0].select();
SetupWizard.errmsg("Domain " + newValue + " already exists", editObj[0], this);
valid = false;
}
}
if (!valid)
break;
}
}
return valid;
}
}, {
type : 'select',
name : 'pool_type',
allowableValues : interfaceTypeList
},
{
type : 'select',
name : 'pool_type_id',
allowableValues : confVlanId
},
{
type : 'popUp',
name : 'range',
ellipsis : 30,
popUp_Controller : {
_constructorController : function() {
var range = this.o.initData;
var endIp = "";
if (range.length > 0) {
if(range.indexOf('/host') != -1){
var rangeSplit = range.split("-");
endIp = rangeSplit[1].split("/host ");
$('#rndhcp_end_ip').val(endIp[0]);
$('#rndhcp_no_hosts').val(endIp[1]);
$('#rndhcp_start_ip').val(rangeSplit[0]);
}
else if(range.indexOf('host') != -1){
endIp = range.split('host ');
$('#rndhcp_no_hosts').val(endIp[1]);
}
} else {
$('#rndhcp_start_ip').val("");
$('#rndhcp_no_hosts').val("");
$('#rndhcp_end_ip').val("");
}
},
actionOk : function() {
var valid = true;
var startIp = this.$body.find('#rndhcp_start_ip').val();
var endIP = this.$body.find('#rndhcp_end_ip').val();
var noHost = this.$body.find('#rndhcp_no_hosts').val();
if (valid && startIp && endIP && noHost) {
this.value = $('#rndhcp_start_ip').val() + "-" + endIP + "/host " + $('#rndhcp_no_hosts').val();
this.o.callback(this.value);
this.close();
}else{
this.value = "";
this.o.callback(this.value);
this.close();
}
}
},
popUp_View : '#rndhcp_range_popup',
popUp_width : 201
}
];
this.$parent_div_dhcp.tablePlugin({
build_title : true,
build_header : true,
zero_spacing : true,
title_text : 'DHCP Pools',
scroll : 30,
height : 100,
cells_width : [ 100, 110, 70, 70, 200 ],
header_names : [ 'Pool Name', 'Domain Name', "Type", "ID", "Range" ],
handlerSelectRow: function() {
if (self.$parent_div_dhcp.tablePlugin('getDataSelected')[0][0] != 1 )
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
if(this.cells.pool.value.current){
this.cells.pool.o.isEditable = false;
}
},
handlerDisableEdit: function() {
var dhcpData = self.$parent_div_dhcp.tablePlugin('getFullDataWithOptions');
for(var md1=0;md1<dhcpData.length;md1++){
var selectedLineNoDHCP = self.$parent_div_dhcp.tablePlugin('getNumSelected')[0];
if(selectedLineNoDHCP !=  md1){
var dhP = dhcpData[md1].data.pool;
var seldhp = dhcpData[selectedLineNoDHCP].data.pool;
if(dhP === seldhp){
SetupWizard.errmsg("Same Pool name already exists.");
return false;
}
}
}
}
};
this.$parent_div_dhcp.tablePlugin('setRowOptions', rowOptions);
this.$parent_div_dhcp.tablePlugin('setCellsOptions', cellsOptions);
this.$parent_div_dhcp.tablePlugin('addRows',this.vlanDataArrDhcp, false, {status: 'unchanged'});
$('#dhcpTable').empty();
$('#dhcpTable').append(this.$parent_div_dhcp);
var $containerButtons = $('<div/>');
var $buttonNew = $('<div>New</div>')
.addClass(NOT_DISABLE_TABLE_CLASS)
.button()
.css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide();
var $buttonOK = $('<div>OK</div>').button().hide().css('margin-right', '12px');
$buttonNew[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_dhcp.tablePlugin('addRow', ['',''], false, {
isUserFill: true
});
$buttonNew.hide();
$buttonCancel.show();
$buttonOK.show();
$buttonDelete.hide();
});
$buttonCancel[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_dhcp.tablePlugin('disableEdit',false);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
$buttonOK[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_dhcp.tablePlugin('disableEdit',true);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
var $buttonDelete = $('<div>Delete</div>').button();
$buttonDelete[0].button.setState('disabled');
$buttonDelete.addClass("notDisableTable");
$containerButtons.append($buttonNew);
$containerButtons.append($buttonOK);
$containerButtons.append($buttonCancel);
$containerButtons.append($buttonDelete);
$('#dhcpTable').append('<br/>');
$('#dhcpTable').append($containerButtons);
$buttonDelete[0].button.addHandler('newRow', 'active',function() {
SetupWizard.DelPopUp($buttonDelete,self.$parent_div_dhcp,true);
$('.layout-table').css('display','inline');
});
this.cancel = function(){
SetupWizard.deletecancel($buttonDelete[0],self.$parent_div_dhcp);
}
}
this.validate = function() {
var valid = true;
if ($("#domainNameServer").val() !="" && WebUtil.validateIP($("#domainNameServer").val())) {
$("#domainNameServer").select();
SetupWizard.errmsg("Invalid IP Address.",$("#domainNameServer"));
valid = false;
}
if ($(window).data('activeTable')) {
if (!$(window).data('activeTable').tablePlugin('disableEdit')) {
return;
}
}
return valid;
}
this.writeDataXML = function() {
var domainNameServerVal = $("#domainNameServer").val();
var controllerIpVal = $("#controllerIp").val();
if(controllerIPVlanArr.domain_name_server === domainNameServerVal){
SetupWizard.setDataValue("domain_name_server",domainNameServerVal);
SetupWizard.getDataNode("domain_name_server").removeAttribute('flag');
SetupWizard.getDataNode("domain_name_server_del").removeAttribute('flag');
}
if(domainNameServerVal !="" && controllerIPVlanArr.domain_name_server != domainNameServerVal){
SetupWizard.setDataValue("domain_name_server",$.trim($("#domainNameServer").val()));
SetupWizard.setDataValue("domain_name_server_del",$.trim($("#domainNameServer").val()));
}
if(controllerIPVlanArr.domain_name_server != undefined && domainNameServerVal === "" && controllerIPVlanArr.domain_name_server != domainNameServerVal){
SetupWizard.setDataValue("domain_name_server_del","");
SetupWizard.setDataValue("domain_name_server",controllerIPVlanArr.domain_name_server);
SetupWizard.getDataNode("domain_name_server").setAttribute('flag','delete');
SetupWizard.getDataNode("domain_name_server_del").setAttribute('flag','update');
}
if(controllerIPVlanArr.domain_name_server === undefined && domainNameServerVal === ""){
SetupWizard.setDataValue("domain_name_server_del","");
SetupWizard.setDataValue("domain_name_server","");
SetupWizard.getDataNode("domain_name_server_del").removeAttribute('flag');
SetupWizard.getDataNode("domain_name_server").removeAttribute('flag');
}
if(controllerIPVlanArr.controller_ip === controllerIpVal){
SetupWizard.setDataValue("controller_ip",controllerIpVal);
SetupWizard.getDataNode("controller_ip").removeAttribute('flag');
SetupWizard.getDataNode("controller_ip_del").removeAttribute('flag');
}
if(controllerIpVal !="" && controllerIPVlanArr.controller_ip != controllerIpVal){
SetupWizard.setDataValue("controller_ip",controllerIpVal);
SetupWizard.setDataValue("controller_ip_del",controllerIpVal);
}
if(controllerIPVlanArr.controller_ip != undefined && controllerIpVal === "" && controllerIPVlanArr.controller_ip != controllerIpVal){
SetupWizard.setDataValue("controller_ip_del","");
SetupWizard.setDataValue("controller_ip",controllerIPVlanArr.controller_ip);
SetupWizard.getDataNode("controller_ip").setAttribute('flag','delete');
SetupWizard.getDataNode("controller_ip_del").setAttribute('flag','update');
}
if(controllerIPVlanArr.controller_ip === undefined && controllerIpVal === ""){
SetupWizard.setDataValue("controller_ip_del","");
SetupWizard.setDataValue("controller_ip","");
SetupWizard.getDataNode("controller_ip_del").removeAttribute('flag');
SetupWizard.getDataNode("controller_ip").removeAttribute('flag');
}
this.writeDataXmlStaticRoute();
this.writeDataXmlDHCP();
this.writeDataOSPF();
}
this.writeDataOSPF = function() {
var routerID = $.trim($("#routerId").val());
var vlans = $.trim($('#portsid').text()) === "--" ? "" : $.trim($('#portsid').text());
var ospfSts = $.trim($("#ospfStatus").val());
if(ospfRouter.router_id === routerID){
SetupWizard.setDataValue("router_id",routerID);
SetupWizard.getDataNode("router_id").removeAttribute('flag');
SetupWizard.getDataNode("router_id_del").removeAttribute('flag');
}
if(routerID !="" && ospfRouter.router_id != routerID){
SetupWizard.setDataValue("router_id",routerID);
SetupWizard.setDataValue("router_id_del",routerID);
}
if(ospfRouter.router_id != undefined && routerID === "" && ospfRouter.router_id != routerID){
SetupWizard.setDataValue("router_id_del","");
SetupWizard.setDataValue("router_id",ospfRouter.router_id);
SetupWizard.getDataNode("router_id").setAttribute('flag','delete');
SetupWizard.getDataNode("router_id_del").setAttribute('flag','update');
}
if(ospfRouter.router_id === undefined && routerID === ""){
SetupWizard.setDataValue("router_id_del","");
SetupWizard.setDataValue("router_id","");
SetupWizard.getDataNode("router_id").removeAttribute('flag');
SetupWizard.getDataNode("router_id_del").removeAttribute('flag');
}
ospfSts = ospfSts === "Enabled" ? "router ospf" : ospfSts;
if(ospfRouter.router_status === ospfSts){
SetupWizard.setDataValue("router_status",ospfSts);
SetupWizard.getDataNode("router_status").removeAttribute('flag');
SetupWizard.getDataNode("router_status_del").removeAttribute('flag');
}
if(ospfSts !="" && ospfRouter.router_status != ospfSts){
SetupWizard.setDataValue("router_status",ospfSts);
SetupWizard.setDataValue("router_status_del",ospfSts);
}
if(ospfRouter.router_status != undefined && ospfSts === "" && ospfRouter.router_status != ospfSts){
SetupWizard.setDataValue("router_status_del","");
SetupWizard.setDataValue("router_status",ospfRouter.router_status);
SetupWizard.getDataNode("router_status").setAttribute('flag','delete');
SetupWizard.getDataNode("router_status_del").setAttribute('flag','update');
}
if(ospfRouter.router_status === undefined && ospfSts === ""){
SetupWizard.setDataValue("router_status_del","");
SetupWizard.setDataValue("router_status","");
SetupWizard.getDataNode("router_status").removeAttribute('flag');
SetupWizard.getDataNode("router_status_del").removeAttribute('flag');
}
if(ospfRouter.router_vlan === vlans){
SetupWizard.setDataValue("router_vlan",vlans);
SetupWizard.getDataNode("router_vlan").removeAttribute('flag');
SetupWizard.getDataNode("router_vlan_del").removeAttribute('flag');
}
if(vlans !="" && ospfRouter.router_vlan != vlans){
SetupWizard.setDataValue("router_vlan",vlans);
SetupWizard.setDataValue("router_vlan_del",vlans);
}
if(ospfRouter.router_vlan != undefined && vlans === "" && ospfRouter.router_vlan != vlans){
SetupWizard.setDataValue("router_vlan_del","");
SetupWizard.setDataValue("router_vlan",ospfRouter.router_vlan);
SetupWizard.getDataNode("router_vlan").setAttribute('flag','delete');
SetupWizard.getDataNode("router_vlan_del").setAttribute('flag','update');
}
if(ospfRouter.router_vlan === undefined && vlans === ""){
SetupWizard.setDataValue("router_vlan_del","");
SetupWizard.setDataValue("router_vlan","");
SetupWizard.getDataNode("router_vlan").removeAttribute('flag');
SetupWizard.getDataNode("router_vlan_del").removeAttribute('flag');
}
this.$parent_div_ospf.tablePlugin('disableEdit', true);
var tableData = this.$parent_div_ospf.tablePlugin('getFullDataWithOptions');
var deletedRows = 0;
for (var i = 0; i< tableData.length; i++) {
var status = tableData[i].options.status;
tableData[i].data.group = grpGlobalArr[0];
var sn = tableData[i].options.initSerialNumber;
var id = sn;
if (sn >= 0) {
id = sn + deletedRows;
var nd = SetupWizard.getRowData(id, "dhcp_ospf");
while (nd.getAttribute("flag") == "delete") {
deletedRows++;
id++;
nd = SetupWizard.getRowData(id, "dhcp_ospf");
}
}
if (status == 'new' || status == 'modified') {
SetupWizard.setRowDataValue(id, "dhcp_ospf", tableData[i].data);
} else if (status == 'deleted') {
var nd = SetupWizard.getRowData(id, "dhcp_ospf");
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(id, "dhcp_ospf");
} else {
nd.setAttribute("flag","delete");
}
}
}
}
this.writeDataXmlStaticRoute = function() {
this.$parent_div_routing.tablePlugin('disableEdit', true);
var tableData = this.$parent_div_routing.tablePlugin('getFullDataWithOptions');
var deletedRows = 0;
for (var i = 0; i< tableData.length; i++) {
var status = tableData[i].options.status;
tableData[i].data.group = grpGlobalArr[0];
var sn = tableData[i].options.initSerialNumber;
var id = sn;
if (sn >= 0) {
id = sn + deletedRows;
var nd = SetupWizard.getRowData(id, "ip_route");
while (nd.getAttribute("flag") == "delete") {
deletedRows++;
id++;
nd = SetupWizard.getRowData(id, "ip_route");
}
}
if (status == 'new' || status == 'modified') {
tableData[i].data.ipsectunnel_old = 'true';
for(var d = 0; d < allIpRoutArr2.length; d++){
var confDestIp  = allIpRoutArr2[d].split("-")[0];
var confDestMask  = allIpRoutArr2[d].split("-")[1];
if(confDestIp === tableData[i].data.destip && confDestMask === tableData[i].data.destmask){
tableData[i].data.ipsectunnel_old = '';
}
}
SetupWizard.setRowDataValue(id, "ip_route", tableData[i].data);
} else if (status == 'deleted') {
var nd = SetupWizard.getRowData(id, "ip_route");
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(id, "ip_route");
} else {
nd.setAttribute("flag","delete");
}
}
}
}
this.writeDataXmlDHCP = function() {
this.$parent_div_dhcp.tablePlugin('disableEdit', true);
var tableData = this.$parent_div_dhcp.tablePlugin('getFullDataWithOptions');
var deletedRows = 0;
for (var i = 0; i< tableData.length; i++) {
var status = tableData[i].options.status;
tableData[i].data.group = grpGlobalArr[0];
var sn = tableData[i].options.initSerialNumber;
var modifiedArr  = [];
modifiedArr['domain_name'] = tableData[i].data.domain_name;
modifiedArr['group'] = tableData[i].data.group;;
modifiedArr['pool'] = tableData[i].data.pool;
modifiedArr['pool_type'] = tableData[i].data.pool_type;
modifiedArr['pool_type_id'] = tableData[i].data.pool_type_id;
var dhcpRange = tableData[i].data.range;
if (dhcpRange && dhcpRange.length > 0) {
if(dhcpRange.indexOf('/host') != -1){
var rangeSplit = dhcpRange.split("-");
endIp = rangeSplit[1].split("/host ");
modifiedArr['endip'] = endIp[0];
modifiedArr['host'] = endIp[1];
modifiedArr['startip'] = rangeSplit[0];
}
else if(dhcpRange.indexOf('host') != -1){
endIp = dhcpRange.split('host ');
modifiedArr['host'] = endIp[1];
}
}
var id = sn;
if (sn >= 0) {
id = sn + deletedRows;
var nd = SetupWizard.getRowData(id, "dhcp_pools");
while (nd.getAttribute("flag") == "delete") {
deletedRows++;
id++;
nd = SetupWizard.getRowData(id, "dhcp_pools");
}
}
if (status == 'new' || status == 'modified') {
SetupWizard.setRowDataValue(id, "dhcp_pools", modifiedArr);
} else if (status == 'deleted') {
var nd = SetupWizard.getRowData(id, "dhcp_pools");
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(id, "dhcp_pools");
} else {
nd.setAttribute("flag","delete");
}
}
}
}
this.summary = function() {
var str = "";
if(SetupWizard.getDataNode("domain_name_server").getAttribute('flag') != 'delete')
var controller_domain_val = SetupWizard.getDataValue("domain_name_server");
else
var controller_domain_val = "";
if(SetupWizard.getDataNode("controller_ip").getAttribute('flag') != 'delete')
var controller_vlan = SetupWizard.getDataValue("controller_ip");
else
var controller_vlan = "";
str = "Domain name server: "+controller_domain_val;
str +="<br />Controller IP VLAN: "+controller_vlan;
return str;
}
}
