function rnpwizSNMP() {
this.$parent_div = $('<div />');
this.$parent_div_snmpuser = $('<div />');
var authProtocolList = [ "MD5", "SHA" ];
var privProtocolList = [ "DES", "AES" ];
var snmpVersionList = ["", "SNMPv1", "SNMPv2c", "SNMPv3" ];
var snmpTypeList = [ "", "inform"];
var macRegExp = new RegExp("^([0-9A-Fa-f])+$");
var allZeroesRegExp = new RegExp("^([0])+$");
var allOnesRegExp = new RegExp("^([fF])+$");
selectedGroup = grpGlobalArr[0];
var mgmtUserDB = {};
this.init = function() {
var snmpPasswordPopup = '<div style="display: none;"  id="snmp_password_dialog">';
snmpPasswordPopup += '<table style="clear:left"><tbody><tr> <td>Password </td></tr><tr><td>';
snmpPasswordPopup += '<input type="password" id="snmp_password" size="15" > </td> </tr> ';
snmpPasswordPopup += '<tr> <td>Retype Password</td></tr><tr><td><input type="password" id="snmp_password_retype" size="15" >';
snmpPasswordPopup += '</td></tr> </tbody></table> </div>';
SetupWizard.setMainHeader("Specify SNMP Info for <span style='color:2222cc' class='saucetxt'>"+grpGlobalArr[0]+"</span>");
var str = SetupWizard.getHeader();
str += "";
str += '<table border="0">';
str += '<tr><td>Community Strings:</td><td><input type="input" id="cummStr" size="15" ></td></tr>';
str += '<tr><td>Enable SNMP Trap:</td><td><input type="checkbox" id="enabletrap" size="15" > </td></tr> ';
str += '</table><br/>';
str += "<div id='trapReceivContent'></div><br/><br/>";
str += "<div id='snmpV3UserContent'></div>";
str += snmpPasswordPopup;
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
if(SetupWizard.getDataNode("snmpCommunityStr").getAttribute('flag') != 'delete')
$("#cummStr").val(SetupWizard.getDataValue("snmpCommunityStr"));
if(SetupWizard.getDataNode("snmpenabletrap").getAttribute('flag') != 'delete')
if(SetupWizard.getDataValue("snmpenabletrap") === 'true')
$("#enabletrap").attr("checked", true);
else
$("#enabletrap").attr("checked", false);
this.initSnmpUserTable();
this.createSnmpUserTable();
this.initTrapReceiverTable();
this.createTrapReceiverTable();
$(".t_cell_version select").live('change', function(){
if($(".t_cell_version select").val() === 'SNMPv1'){
$(".t_cell_typeSNMP select").val("");
$(".t_cell_retrycount input").attr('disabled','disabled');
$(".t_cell_retrycount input").val('');
$(".t_cell_engineid input").attr('disabled','disabled');
$(".t_cell_engineid input").val('');
$(".t_cell_interval input").attr('disabled','disabled');
$(".t_cell_interval input").val('');
$(".t_cell_type select").attr('disabled','disabled');
$(".t_cell_type select").val('');
}
if($(".t_cell_version select").val() === 'SNMPv2c'){
$(".t_cell_typeSNMP select").val("");
$(".t_cell_retrycount input").removeAttr('disabled');
$(".t_cell_engineid input").attr('disabled','disabled');
$(".t_cell_engineid input").val('');
$(".t_cell_interval input").removeAttr('disabled');
$(".t_cell_type select").removeAttr('disabled');
}
if($(".t_cell_version select").val() === 'SNMPv3'){
$(".t_cell_typeSNMP select").val("");
$(".t_cell_retrycount input").removeAttr('disabled');
$(".t_cell_engineid input").removeAttr('disabled');
$(".t_cell_interval input").removeAttr('disabled');
$(".t_cell_type select").removeAttr('disabled');
}
});
$(".t_cell_privProtocol select").live('change', function(){
if($(".t_cell_privProtocol select").val() == 'DES'){
$(".t_cell_popUp_input input").removeAttr('value');
}
});
}
this.initSnmpUserTable = function(get_cnt) {
var headerkeys_snmpUser = new Array("snmpuser", "authProtocol", "snmppass", "privProtocol", "passwordPriv");
var ix=0, cnt=0, nv=null, nd=null;
this.DataArrSnmpUser = new Array();
var indexfound = false;
nd = SetupWizard.getDataNode("rnp_snmp");
while(nv = SetupWizard.getRowData(ix++, "rnp_snmp_user", nd)) {
if(nv.getAttribute("flag") == "delete") continue;
if(!get_cnt) {
var nvp = SDModel.getRowDataValueNode(nv);
var nvpJs = this.convXml(nvp,headerkeys_snmpUser);
this.DataArrSnmpUser.push(nvpJs);
}
cnt++;
}
if(get_cnt) {
return (cnt);
}
}
this.initTrapReceiverTable = function(get_cnt) {
var headerkeysTrap = new Array("host", "version", "securitystr","engineid", "udpport", "type", "retrycount", "interval");
var ix=0, cnt=0, nv=null, nd=null;
this.DataArrTrapReceiver = new Array();
var indexfound = false;
nd = SetupWizard.getDataNode("rnp_snmp");
while(nv = SetupWizard.getRowData(ix++, "rnp_snmp_trapreceiver", nd)) {
if(nv.getAttribute("flag") == "delete") continue;
if(!get_cnt) {
var nvp = SDModel.getRowDataValueNode(nv);
if(nvp.version === '1')
nvp.version = "SNMPv1";
if(nvp.version === '2c')
nvp.version = "SNMPv2c";
if(nvp.version === '3')
nvp.version = "SNMPv3";
var nvpJs = this.convXml(nvp,headerkeysTrap);
this.DataArrTrapReceiver.push(nvpJs);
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
this.createTrapReceiverTable = function() {
var self = this;
var cellsOptions = [ {
type : 'text',
name : 'host',
validation : function(newValue, editObj) {
var valid = true;
if (newValue.length == 0) {
editObj[0].select();
SetupWizard.errmsg("IP Address  should not be empty", editObj[0]);
valid = false;
} else if (WebUtil.validateIP(newValue)) {
editObj[0].select();
SetupWizard.errmsg("Invalid IP Address. It should be in the format 'A.B.C.D'", editObj[0]);
valid = false;
}
return valid;
}
}, {
type : 'select',
name : 'version',
showEmptyField : false,
allowableValues : snmpVersionList,
validation : function(newValue, editObj) {
var valid = true;
if (newValue.length == 0) {
editObj.select();
SetupWizard.errmsg("Please select SNMP version", editObj);
valid = false;
}
return valid;
}
}, {
type : 'text',
name : 'securitystr',
ellipsis: 15,
validation : function(newValue, editObj) {
var valid = true;
if (newValue.length == 0) {
editObj[0].select();
SetupWizard.errmsg("Please provide a Security String", editObj[0]);
valid = false;
}else if(newValue.length < 4){
editObj[0].select();
SetupWizard.errmsg("Security String should be at least 4 characters.", this);
valid = false;
}
return valid;
}
},{
type : 'text',
name : 'engineid',
ellipsis: 15,
validation : function(newValue, editObj) {
var valid = true;
if (newValue!="") {
if(newValue.length > 24 || newValue.length < 10){
editObj[0].select();
SetupWizard.errmsg("SNMP engine ID should be between 5-12 octets long (10-24 hex chars. e.g. 000039e7000000a10a03cd42)", editObj[0]);
valid = false;
}else if((newValue.length % 2) != 0){
editObj[0].select();
SetupWizard.errmsg("Invalid SNMP engine ID. Some hex value provided in the engine ID doesn't complete an octet. An octet is 2 characters long.", editObj[0]);
valid = false;
}else if(newValue.match(macRegExp) == null){
editObj[0].select();
SetupWizard.errmsg("SNMP engine ID may only contain hex characters", editObj[0]);
valid = false;
}else if((parseInt(newValue.substring(0,1), 16) & 0x08) != 0){
editObj[0].select();
SetupWizard.errmsg("Invalid SNMP engine ID. Only enterprise engine ID format is supported. The first bit should be 0.", editObj[0]);
valid = false;
}else if(newValue.match(allZeroesRegExp) != null){
editObj[0].select();
SetupWizard.errmsg("Invalid SNMP engine ID. Octet values cannot be all '00'H.", editObj[0]);
valid = false;
}else if(newValue.match(allOnesRegExp) != null){
editObj[0].select();
SetupWizard.errmsg("Invalid SNMP engine ID. Octet values cannot be all 'ff'H.", editObj[0]);
valid = false;
}
}
return valid;
}
}, {
type : 'text',
name : 'udpport',
validation : function(newValue, editObj) {
var valid = true;
if (newValue != ""){
if (isNaN(newValue) || parseInt(newValue) > 65535 || parseInt(newValue) < 1) {
SetupWizard.errmsg("Please enter a valid UDP Port (1-65535)", editObj[0]);
return false;
}
}
return valid;
}
}, {
type : 'select',
name : 'type',
showEmptyField : false,
allowableValues : snmpTypeList
}, {
type : 'text',
name : 'retrycount',
showEmptyField : false,
validation : function(newValue, editObj) {
var valid = true;
var rowData = self.$parent_div.tablePlugin('getDataSelected', true);
var snmpVersion = rowData[0]['snmpVersion'];
var type = rowData[0]['typeSNMP'];
if ((snmpVersion == "SNMPv3" || snmpVersion == "SNMPv2") && type == "Inform") {
if (newValue == "") {
SetupWizard.errmsg("Please enter a valid Retry Count", editObj[0]);
valid = false;
} else {
if (isNaN(newValue)) {
SetupWizard.errmsg("Please enter a valid Retry Count", editObj[0]);
valid = false;
}
}
}
return valid;
}
}, {
type : 'text',
name : 'interval',
showEmptyField : false,
validation : function(newValue, editObj) {
var valid = true;
var rowData = self.$parent_div.tablePlugin('getDataSelected', true);
var snmpVersion = rowData[0]['snmpVersion'];
var type = rowData[0]['typeSNMP'];
if ((snmpVersion == "SNMPv3" || snmpVersion == "SNMPv2") && type == "Inform") {
if (newValue == "") {
SetupWizard.errmsg("Please enter  a valid Timeout value (secs)", editObj[0]);
valid = false;
} else {
if (isNaN(newValue)) {
SetupWizard.errmsg("Please enter  a valid Timeout value (secs)", editObj[0]);
valid = false;
}
}
}
return valid;
}
}
];
this.$parent_div.tablePlugin({
build_title : true,
build_header : true,
zero_spacing : true,
title_text : 'Trap Receivers',
scroll : 40,
height : 60,
cells_width : [100, 80, 160, 120, 60, 60, 60, 60 ],
header_names : ["IP Address", "SNMP Version", "Security name", "Engine ID", "UDP Port", "Type", "Retry", "Timeout"],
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
if (!this.o.isUserFill){
this.cells.host.o.isEditable = false;
this.cells.version.o.isEditable = false;
}
if(this.cells.version.value.current === "SNMPv2c"){
this.cells.engineid.o.isEditable = false;
this.cells.host.o.isEditable = true;
this.cells.interval.o.isEditable = true;
this.cells.retrycount.o.isEditable = true;
this.cells.securitystr.o.isEditable = true;
this.cells.type.o.isEditable = true;
this.cells.version.o.isEditable = false;
}
if(this.cells.version.value.current === "SNMPv3"){
this.cells.engineid.o.isEditable = true;
this.cells.host.o.isEditable = true;
this.cells.interval.o.isEditable = true;
this.cells.retrycount.o.isEditable = true;
this.cells.securitystr.o.isEditable = true;
this.cells.type.o.isEditable = true;
this.cells.version.o.isEditable = false;
}
if(this.cells.version.value.current === "SNMPv1"){
this.cells.interval.o.isEditable = false;
this.cells.retrycount.o.isEditable = false;
this.cells.securitystr.o.isEditable = true;
this.cells.type.o.isEditable = false;
this.cells.engineid.o.isEditable = false;
this.cells.version.o.isEditable = false;
}
},
handlerDisableEdit: function() {
var trapReceiverData = self.$parent_div.tablePlugin('getFullDataWithOptions');
for(var md=0;md<trapReceiverData.length;md++){
var selectedLineNo = self.$parent_div.tablePlugin('getNumSelected')[0];
if(selectedLineNo !=  md){
var engineid, host, interval, retrycount, securitystr, type, udpport, version;
engineid = trapReceiverData[md].data.engineid;
host = trapReceiverData[md].data.host;
interval = trapReceiverData[md].data.interval;
retrycount = trapReceiverData[md].data.retrycount;
securitystr = trapReceiverData[md].data.securitystr;
type = trapReceiverData[md].data.type;
udpport = trapReceiverData[md].data.udpport;
version = trapReceiverData[md].data.version;
var selengineid, selhost, selinterval, selretrycount, selsecuritystr, seltype, seludpport, selversion;
selengineid = trapReceiverData[selectedLineNo].data.engineid;
selhost = trapReceiverData[selectedLineNo].data.host;
selinterval = trapReceiverData[selectedLineNo].data.interval;
selretrycount = trapReceiverData[selectedLineNo].data.retrycount;
selsecuritystr = trapReceiverData[selectedLineNo].data.securitystr;
seltype = trapReceiverData[selectedLineNo].data.type;
seludpport = trapReceiverData[selectedLineNo].data.udpport;
selversion = trapReceiverData[selectedLineNo].data.version;
if(selengineid === engineid && selhost === host && interval === selinterval && retrycount === selretrycount && securitystr === selsecuritystr
&& type == seltype && udpport === seludpport && version === selversion){
SetupWizard.errmsg("Selected object already in the list.");
return false;
}
}
}
}
};
this.$parent_div.tablePlugin('setRowOptions', rowOptions);
this.$parent_div.tablePlugin('setCellsOptions', cellsOptions);
this.$parent_div.tablePlugin('addRows',this.DataArrTrapReceiver, false, {status: 'unchanged'});
$('#trapReceivContent').empty();
$('#trapReceivContent').append(this.$parent_div);
var $containerButtons = $('<div/>');
var $buttonNew = $('<div>New</div>')
.addClass(NOT_DISABLE_TABLE_CLASS)
.button()
.css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide();
var $buttonOK = $('<div>OK</div>').button().hide().css('margin-right', '12px');
$buttonNew[0].button.addHandler('newRow', 'active', function() {
self.$parent_div.tablePlugin('addRow', ['',''], false, {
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
$('#trapReceivContent').append('<br/>');
$('#trapReceivContent').append($containerButtons);
$buttonDelete[0].button.addHandler('newRow', 'active',function() {
SetupWizard.DelPopUp($buttonDelete,self.$parent_div,true);
$('.layout-table').css('display','inline');
});
this.cancel = function(){
SetupWizard.deletecancel($buttonDelete[0],self.$parent_div);
}
}
this.createSnmpUserTable = function() {
var self = this;
var cellsOptions = [
{
type : 'text',
name : 'snmpuser',
validation : function(newValue, editObj) {
var valid = true;
if (newValue.length == 0) {
editObj[0].select();
SetupWizard.errmsg("Please provide a User name ", editObj[0]);
valid = false;
}
return valid;
}
},
{
type : 'select',
name : 'authProtocol',
allowableValues : authProtocolList
},
{
type : 'popUp',
name : 'snmppass',
ellipsis : 10,
isPassword : true,
validation : function(newValue, editObj) {
var valid = true;
if (newValue.length == 0) {
editObj[0].select();
SetupWizard.errmsg("Please provide a password ", editObj[0]);
valid = false;
}
return valid;
},
popUp_Controller : {
_constructorController : function() {
this.$body.find('#snmp_password').val(this.o.initData);
this.$body.find('#snmp_password_retype').val(this.o.initData);
},
actionOk : function() {
var valid = true;
var result = [];
result["snmp_password"] = this.$body.find('#snmp_password').val();
result["snmp_password_retype"] = this.$body.find('#snmp_password_retype').val();
var value = result["snmp_password"];
if (valid) {
if ((value.length < 6)) {
SetupWizard.errmsg("Please, specify password(6 chars long)", this);
valid = false;
} else if (value.match(/([^\\]["])/)) {
valid = false;
SetupWizard.errmsg("Please prefix double quote with backslash", this);
} else if (value.match(/([\\][^"])|[\\]$/)) {
valid = false;
SetupWizard.errmsg("Trailing backslash is not allowed", this);
}
}
if (valid && result["snmp_password"] && result["snmp_password"] != result["snmp_password_retype"]) {
SetupWizard.errmsg("password and password key do not match", this.$body.find('#snmp_password_retype'));
valid = false;
}
if (!valid)
return;
this.value = result["snmp_password"];
this.o.callback(this.value);
this.close();
}
},
popUp_View : '#snmp_password_dialog',
popUp_width : 138
},
{
type : 'select',
name : 'privProtocol',
allowableValues : privProtocolList
},
{
type : 'popUp',
name : 'passwordPriv',
ellipsis : 10,
isPassword : true,
validation : function(newValue, editObj) {
var valid = true;
var rowData = self.$parent_div_snmpuser.tablePlugin('getDataSelected', true);
var privProtocol = rowData[0]['privProtocol'];
var authProtocol = rowData[0]['authProtocol'];
if (authProtocol == "" && privProtocol != "") {
SetupWizard.errmsg("Privacy Protocol cannot be configured without valid Authentication Protocol");
return false;
}
if (privProtocol != "") {
if (newValue.length == 0) {
editObj[0].select();
SetupWizard.errmsg("Please provide a password ", editObj[0]);
valid = false;
}
}
return valid;
},
popUp_Controller : {
_constructorController : function() {
this.$body.find('#snmp_password').val(this.o.initData);
this.$body.find('#snmp_password_retype').val(this.o.initData);
},
actionOk : function() {
var valid = true;
var result = [];
result["snmp_password"] = this.$body.find('#snmp_password').val();
result["snmp_password_retype"] = this.$body.find('#snmp_password_retype').val();
var value = result["snmp_password"];
if (valid) {
if ((value.length < 4)) {
SetupWizard.errmsg("Please, specify password(4 chars long)", this);
valid = false;
} else if (value.match(/([^\\]["])/)) {
valid = false;
SetupWizard.errmsg("Please prefix double quote with backslash", this);
} else if (value.match(/([\\][^"])|[\\]$/)) {
valid = false;
SetupWizard.errmsg("Trailing backslash is not allowed", this);
}
}
if (valid && result["snmp_password"] && result["snmp_password"] != result["snmp_password_retype"]) {
SetupWizard.errmsg("password and password key do not match", this.$body.find('#snmp_password_retype'));
valid = false;
}
if (!valid)
return;
this.value = result["snmp_password"];
this.o.callback(this.value);
this.close();
}
},
popUp_View : '#snmp_password_dialog',
popUp_width : 200
},
];
this.$parent_div_snmpuser.tablePlugin({
build_title : true,
build_header : true,
zero_spacing : true,
title_text : 'SNMP V3 Users',
scroll : 30,
height : 60,
cells_width : [ 200, 100, 150, 100, 150 ],
header_names : [ "User", "Auth Protocol", "Auth Password", "Privacy Protocol", "Privacy Password" ],
handlerSelectRow: function() {
$buttonDelete[0].button.setState('active');
$buttonNew[0].button.setState('disabled');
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
var rowOptions = {
preEditingCondition : function() {
if (!this.o.isUserFill)
this.cells.host.o.isEditable = false;
}
};
this.$parent_div_snmpuser.tablePlugin('setCellsOptions', cellsOptions);
this.$parent_div_snmpuser.tablePlugin('addRows',this.DataArrSnmpUser, false, {status: 'unchanged'});
$('#snmpV3UserContent').empty();
$('#snmpV3UserContent').append(this.$parent_div_snmpuser);
var $containerButtons = $('<div/>');
var $buttonNew = $('<div>New</div>')
.addClass(NOT_DISABLE_TABLE_CLASS)
.button()
.css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide();
var $buttonOK = $('<div>OK</div>').button().hide().css('margin-right', '12px');
$buttonNew[0].button.addHandler('newRow', 'active', function() {
var tableDataLen = self.$parent_div_snmpuser.tablePlugin('getAllData', true).length;
if(tableDataLen>0){
SetupWizard.errmsg("Delete the existing one or modifiy the existing record.");
return false;
}else{
self.$parent_div_snmpuser.tablePlugin('addRow', [ '', '', '', '', ''], false, {
handlerDisableEdit : function(flagSave) {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
isUserFill : true
});
$buttonNew.hide();
$buttonCancel.show();
$buttonDelete[0].button.setState('disabled');
}
});
$buttonCancel[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_snmpuser.tablePlugin('disableEdit',false);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
$buttonOK[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_snmpuser.tablePlugin('disableEdit',true);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
var $buttonDelete = $('<div>Delete</div>').button();
$buttonDelete[0].button.setState('disabled');
$buttonDelete.addClass("notDisableTable");
$containerButtons.append($buttonNew);
$containerButtons.append($buttonOK);
$containerButtons.append($buttonCancel);
$containerButtons.append($buttonDelete);
$('#snmpV3UserContent').append('<br/>');
$('#snmpV3UserContent').append($containerButtons);
$buttonDelete[0].button.addHandler('newRow', 'active',function() {
SetupWizard.DelPopUp($buttonDelete,self.$parent_div_snmpuser,true);
$('.layout-table').css('display','inline');
});
this.cancel = function(){
SetupWizard.deletecancel($buttonDelete[0],self.$parent_div_snmpuser);
}
}
this.validate = function() {
var valid = true;
if ($("#cummStr").val() != "" && $("#cummStr").val().length < 4) {
$("#cummStr").select();
SetupWizard.errmsg("Community String should be at least 4 characters.",$("#cummStr"));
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
if(snmpValArr.snmpCmmStr != $.trim($('#cummStr').val()) || snmpValArr.snmpEnableTrap != $("#enabletrap").is(':checked'))
{
this.writeDataXML();
}
}
this.writeDataXML = function() {
var CommunityString = $.trim($('#cummStr').val());
if(snmpValArr.snmpCmmStr === CommunityString){
SetupWizard.setDataValue("snmpCommunityStr",CommunityString);
SetupWizard.getDataNode("snmpCommunityStr").removeAttribute('flag');
SetupWizard.getDataNode("snmpCommunityStr_del").removeAttribute('flag');
}
if(CommunityString !="" && snmpValArr.snmpCmmStr != CommunityString){
SetupWizard.setDataValue("snmpCommunityStr",CommunityString);
SetupWizard.setDataValue("snmpCommunityStr_del",CommunityString);
}
if(snmpValArr.snmpCmmStr != undefined && CommunityString === "" && snmpValArr.snmpCmmStr != CommunityString){
SetupWizard.setDataValue("snmpCommunityStr_del","");
SetupWizard.setDataValue("snmpCommunityStr",snmpValArr.snmpCmmStr);
SetupWizard.getDataNode("snmpCommunityStr").setAttribute('flag','delete');
SetupWizard.getDataNode("snmpCommunityStr_del").setAttribute('flag','update');
}
if(snmpValArr.snmpCmmStr === undefined && CommunityString === ""){
SetupWizard.setDataValue("snmpCommunityStr_del","");
SetupWizard.setDataValue("snmpCommunityStr","");
SetupWizard.getDataNode("snmpCommunityStr_del").removeAttribute('flag');
SetupWizard.getDataNode("snmpCommunityStr").removeAttribute('flag');
}
if($("#enabletrap").is(':checked') == false)
var snmpTrapEnable = "";
else
var snmpTrapEnable = true;
if(snmpValArr.snmpEnableTrap === snmpTrapEnable){
SetupWizard.setDataValue("snmpenabletrap",snmpTrapEnable);
SetupWizard.getDataNode("snmpenabletrap").removeAttribute('flag');
SetupWizard.getDataNode("snmpenabletrap_del").removeAttribute('flag');
}
if(snmpTrapEnable !="" && snmpValArr.snmpEnableTrap != snmpTrapEnable){
SetupWizard.setDataValue("snmpenabletrap",snmpTrapEnable);
SetupWizard.setDataValue("snmpenabletrap_del",snmpTrapEnable);
}
if(snmpValArr.snmpEnableTrap != undefined && snmpTrapEnable === "" && snmpValArr.snmpEnableTrap != snmpTrapEnable){
SetupWizard.setDataValue("snmpenabletrap_del","");
SetupWizard.setDataValue("snmpenabletrap",snmpValArr.snmpEnableTrap);
SetupWizard.getDataNode("snmpenabletrap").setAttribute('flag','delete');
SetupWizard.getDataNode("snmpenabletrap_del").setAttribute('flag','update');
}
if(snmpValArr.snmpEnableTrap === undefined && snmpTrapEnable === ""){
SetupWizard.setDataValue("snmpenabletrap_del","");
SetupWizard.setDataValue("snmpenabletrap","");
SetupWizard.getDataNode("snmpenabletrap_del").removeAttribute('flag');
SetupWizard.getDataNode("snmpenabletrap").removeAttribute('flag');
}
this.writeDataXMLSnmpTrapReceiver();
this.writeDataXMLSnmpUser();
}
this.writeDataXMLSnmpTrapReceiver = function() {
var tableData = this.$parent_div.tablePlugin('getFullDataWithOptions');
var deletedRows = 0;
for (var i = 0; i< tableData.length; i++) {
var status = tableData[i].options.status;
tableData[i].data.group = grpGlobalArr[0];
var sn = tableData[i].options.initSerialNumber;
var id = sn;
if(tableData[i].data.version === 'SNMPv1')
tableData[i].data.version = '1';
else if(tableData[i].data.version === 'SNMPv2c')
tableData[i].data.version = '2c';
else if(tableData[i].data.version === 'SNMPv3')
tableData[i].data.version = '3';
if (sn >= 0) {
id = sn + deletedRows;
var nd = SetupWizard.getRowData(id, "rnp_snmp_trapreceiver");
while (nd.getAttribute("flag") == "delete") {
deletedRows++;
id++;
nd = SetupWizard.getRowData(id, "rnp_snmp_trapreceiver");
}
}
if (status == 'new' || status == 'modified') {
SetupWizard.setRowDataValue(id, "rnp_snmp_trapreceiver", tableData[i].data);
}
else if (status == 'deleted') {
var nd = SetupWizard.getRowData(id, "rnp_snmp_trapreceiver");
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(id, "rnp_snmp_trapreceiver");
} else {
nd.setAttribute("flag","delete");
}
}
}
}
this.writeDataXMLSnmpUser = function() {
this.$parent_div_snmpuser.tablePlugin('disableEdit', true);
var tableData = this.$parent_div_snmpuser.tablePlugin('getFullDataWithOptions');
var deletedRows = 0;
for (var i = 0; i< tableData.length; i++) {
var status = tableData[i].options.status;
tableData[i].data.group = grpGlobalArr[0];
var sn = tableData[i].options.initSerialNumber;
var id = sn;
if (sn >= 0) {
id = sn + deletedRows;
var nd = SetupWizard.getRowData(id, "rnp_snmp_user");
while (nd.getAttribute("flag") == "delete") {
deletedRows++;
id++;
nd = SetupWizard.getRowData(id, "rnp_snmp_user");
}
}
if (status == 'new' || status == 'modified') {
if(tableData[i].data.authProtocol === ""){
tableData[i].data.snmppass = "";
}
if(tableData[i].data.privProtocol === ""){
tableData[i].data.passwordPriv = "";
}
SetupWizard.setRowDataValue(id, "rnp_snmp_user", tableData[i].data);
} else if (status == 'deleted') {
var nd = SetupWizard.getRowData(id, "rnp_snmp_user");
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(id, "rnp_snmp_user");
} else {
nd.setAttribute("flag","delete");
}
}
}
}
this.summary = function() {
var str = "";
var DataNodeLenMms = WebUtil.getChildNodes(SetupWizard.getDataNode('mobilty_Manger_Servers')).length;
var DataNodeLenMmu = WebUtil.getChildNodes(SetupWizard.getDataNode('mgmtUsers')).length;
str = "Mangement Users: "+DataNodeLenMmu;
str +="<br />Mobility Manager Servers: "+DataNodeLenMms;
return str;
}
}
