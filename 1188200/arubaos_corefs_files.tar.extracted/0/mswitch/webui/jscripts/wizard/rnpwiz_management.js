function rnpwizManagement() {
this.$parent_div = $('<div />');
selectedGroup = grpGlobalArr[0];
var mgmtUserDB = [];
var PASSWORD_IDX = 1;
var ROLE_IDX = 2;
this.init = function() {
SetupWizard.setMainHeader("Specify Management Info for <span style='color:2222cc' class='saucetxt'>"+grpGlobalArr[0]+"</span>");
var str = SetupWizard.getHeader();
str += "<div id='mgmtUserCont'></div><br/><br/>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
this.initMgmtUserTable();
this.createRnpMgmtUsrTable();
}
this.initMgmtUserTable = function(get_cnt) {
var headerkeys_mgmtUser = new Array("user", "passwd","role");
var ix=0, cnt=0, nv=null, nd=null;
this.vlanDataArrMgmtUser = new Array();
var indexfound = false;
nd = SetupWizard.getDataNode("rnp_management");
while(nv = SetupWizard.getRowData(ix++, "mgmtUsers", nd)) {
if(nv.getAttribute("flag") == "delete") continue;
if(!get_cnt) {
var nvp = SDModel.getRowDataValueNode(nv);
var nvpJs = this.convXml(nvp,headerkeys_mgmtUser);
this.vlanDataArrMgmtUser.push(nvpJs);
}
cnt++;
}
if(get_cnt) {
return (cnt);
}
var i = 0;
while (mUsr = SetupWizard.getRowData(i, "mgmtUsers")) {
if (mUsr.getAttribute("flag") == "delete" || mUsr.getAttribute("flag") == "add") {
i++;
continue;
}
var mgmtUserData = SetupWizard.getRowDataValue(i, "mgmtUsers");
if($.trim(mgmtUserData.group) == grpGlobalArr[0] || mUsr.getAttribute('flag') == 'add'){
var userId = WebUtil.trimString(mgmtUserData["user"]);
mgmtUserDB[userId] = [ '', '', '' ];
mgmtUserDB[userId][PASSWORD_IDX] = mgmtUserData["passwd"];
mgmtUserDB[userId][ROLE_IDX] = mgmtUserData["role"];
}
i++;
}
}
this.convXml = function(o,hk) {
var ix=0, ro = [];
for(ix=0; ix<hk.length; ix++) {
ro.push(o[hk[ix]]);
}
return ro;
}
this.createRnpMgmtUsrTable = function() {
var self = this;
var userRoleList = [ "root", "readonly" ];
var cellsOptions = [ {
type : 'text',
name : 'user',
validation : function(newValue, editObj) {
var valid = true;
if (newValue.length == 0) {
editObj[0].select();
SetupWizard.errmsg("Please provide a UserName ", editObj[0]);
valid = false;
}
return valid;
}
}, {
type : 'popUp',
name : 'passwd',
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
this.$body.find('#mgmtuser_password').val("");
this.$body.find('#mgmtuser_password').val(this.o.initData);
this.$body.find('#mgmtuser_password_retype').val(this.o.initData);
},
actionOk : function() {
var valid = true;
var result = [];
result["mgmtuser_password"] = this.$body.find('#mgmtuser_password').val();
result["mgmtuser_password_retype"] = this.$body.find('#mgmtuser_password_retype').val();
var value = result["mgmtuser_password"];
var passFld = this.$body.find('#mgmtuser_password')[0];
if (valid) {
if (value.length < 6) {
SetupWizard.errmsg("Minimum length of password should be 6 characters", passFld);
valid = false;
} else if (value.match(/([^\\]["])/)) {
valid = false;
SetupWizard.errmsg("Please prefix double quote with backslash", passFld);
} else if (value.match(/([\\][^"])|[\\]$/)) {
valid = false;
SetupWizard.errmsg("Trailing backslash is not allowed", passFld);
}
}
if (valid && result["mgmtuser_password"] && result["mgmtuser_password"] != result["mgmtuser_password_retype"]) {
SetupWizard.errmsg("password and password key do not match", passFld);
valid = false;
}
if (!valid)
return;
this.value = result["mgmtuser_password"];
this.o.callback(this.value);
this.close();
}
},
popUp_View : '#mgmtusr_password_dialog',
popUp_width : 200
}, {
type : 'select',
name : 'role',
showEmptyField : false,
allowableValues : userRoleList
}];
this.$parent_div.tablePlugin({
build_title : true,
build_header : true,
zero_spacing : true,
title_text : 'Mangement Users',
scroll : 40,
height : 100,
cells_width : [ 100, 200, 80 ],
header_names : [ "Username", "Password", "Role" ],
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
var userName = this.cells.user.getValue();
if (mgmtUserDB[userName])
this.cells.user.o.isEditable = false;
},
handlerDisableEdit: function() {
var mgmtData = self.$parent_div.tablePlugin('getFullDataWithOptions');
for(var md=0;md<mgmtData.length;md++){
var selectedLineNo = self.$parent_div.tablePlugin('getNumSelected')[0];
if(selectedLineNo !=  md){
var usrName = mgmtData[md].data.user;
var userRole = mgmtData[md].data.role;
var selUserName = mgmtData[selectedLineNo].data.user;
var seluserRole = mgmtData[selectedLineNo].data.role;
if(selUserName === usrName && seluserRole === userRole){
SetupWizard.errmsg("User with same role already exists.");
return false;
}
}
}
}
};
this.$parent_div.tablePlugin('setRowOptions', rowOptions);
this.$parent_div.tablePlugin('setCellsOptions', cellsOptions);
this.$parent_div.tablePlugin('addRows',this.vlanDataArrMgmtUser, false, {status: 'unchanged'});
$('#mgmtUserCont').empty();
$('#mgmtUserCont').append(this.$parent_div);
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
$('#mgmtUserCont').append('<br/>');
$('#mgmtUserCont').append($containerButtons);
$buttonDelete[0].button.addHandler('newRow', 'active',function() {
SetupWizard.DelPopUp($buttonDelete,self.$parent_div,true);
$('.layout-table').css('display','inline');
});
this.cancel = function(){
SetupWizard.deletecancel($buttonDelete[0],self.$parent_div);
}
}
this.validate = function() {
if ($(window).data('activeTable')) {
if (!$(window).data('activeTable').tablePlugin('disableEdit')) {
return;
}
}
return true;
}
this.writeDataXML = function() {
this.writeDataXMLUsrMgmt();
}
this.writeDataXMLUsrMgmt = function() {
var tableData = this.$parent_div.tablePlugin('getFullDataWithOptions');
var deletedRows = 0;
for (var i = 0; i< tableData.length; i++) {
var status = tableData[i].options.status;
tableData[i].data.group = grpGlobalArr[0];
var sn = tableData[i].options.initSerialNumber;
var id = sn;
if (sn >= 0) {
id = sn + deletedRows;
var nd = SetupWizard.getRowData(id, "mgmtUsers");
while (nd.getAttribute("flag") == "delete") {
deletedRows++;
id++;
nd = SetupWizard.getRowData(id, "mgmtUsers");
}
}
if (status == 'new' || status == 'modified') {
SetupWizard.setRowDataValue(id, "mgmtUsers", tableData[i].data);
} else if (status == 'deleted') {
var nd = SetupWizard.getRowData(id, "mgmtUsers");
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(id, "mgmtUsers");
} else {
nd.setAttribute("flag","delete");
}
}
}
}
this.summary = function() {
var str = "";
var DataNodeLenMmu = WebUtil.getChildNodes(SetupWizard.getDataNode('mgmtUsers')).length;
str = "Mangement Users: "+DataNodeLenMmu;
return str;
}
}
