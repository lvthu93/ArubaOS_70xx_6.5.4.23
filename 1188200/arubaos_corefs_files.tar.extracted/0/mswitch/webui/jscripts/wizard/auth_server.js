function authserver(){
this.htmlStr = null;
this.wlan = SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
this.headers = new Array("Name", "IP Address", "Auth Port","Acct Port", "Shared Key" );
this.headerkeys = new Array("name", "ip", "authport", "accport", "sharedkey");
this.tableId = "authServers";
this.isNew = false;
this.pagedisplay = false;
this.showmethod = function(){
var str="";
return str;
}
this.init = function() {
var str = SetupWizard.getHeader();
var servers = SetupWizard.getDataNode("servers", this.wlan);
str +=this.showmethod();
str += "<div class='wizard-labelcell'>Server Type: <input type = 'radio' class = 'radio' value = 'radius' name = 'server' onclick ='SetupWizard.currPanelFunc.showdiv(0)' > Radius &nbsp;";
str += "<input type = 'radio' class = 'radio' value = 'internal' name = 'server' onclick ='SetupWizard.currPanelFunc.showdiv(1)'> Internal";
str += "<div id = 'internal_server' style = 'display:none'></div>";
str += "<div id = 'rad_server'>"
str += "<br /><div id='uxGridHolder'></div>";
str += "</div></div>";
var vm = SetupWizard.getMainPanel();
vm.innerHTML = str;
this.setSrvType();
this.initData();
this.initGrid();
this.pagedisplay = true;
if (SetupWizard.deploy == 'remote'){
var header_text  = new wired_access();
header_text.fillHeader();
}
}
this.ShowPopup = function(func, id) {
if(!id || !func) {
alert('bad popup');
return;
}
Util.ShowPMessage("SetupWizard.currPanelFunc." + func, 0);
if (id=="authServers_addbtn") {
var vm = document.getElementsByName("txt_authServers_Name")[0];
Util.git[0] = vm;
}
var vm=document.getElementsByName("popupCancelbutton")[0];
vm.onclick=new Function ("SetupWizard.currPanelFunc.CancelPopup()");
PopupHelper.ensureVisibility();
}
this.CancelPopup = function () {
this.wTblEvtHandler.cancelNewRow(this.tableId);
Util.Kill();
}
this.setSrvType = function() {
var srvtype = (SetupWizard.getDataValue("server_type", this.wlan) == "radius" ? 0 : 1);
var selSrv = document.getElementsByName("server");
for(var i=0; i<selSrv.length; i++)
selSrv[i].checked = false;
selSrv[srvtype].checked = true;
SetupWizard.currPanelFunc.showdiv(srvtype);
}
this.initData = function() {
this.authserverDataSource = new Array();
var auth_srvr = SetupWizard.getDataNode("authentication_servers", this.wlan);
var auth_servers = auth_srvr.getElementsByTagName("row");
for(var i=0;i < auth_servers.length;i++) {
if(auth_servers[i].getAttribute("flag") == "delete") continue;
var nvp = SDModel.getRowDataValueNode(auth_servers[i]);
var srvObj = this.getRadSrvs(nvp[this.headerkeys[0]]);
if(srvObj[0] != null)
this.authserverDataSource.push(srvObj[0]);
}
}
this.initGrid = function() {
var headerWidth = new Array("100", "100", "100", "100", "100");
var addable = new Array(true, true, true, true, true);
var capability = new Array();
capability["add"]    = true;
capability["modify"] = true;
capability["delete"] = true;
var handler = new Array();
handler["add"]    = "SetupWizard.currPanelFunc.onAddRow";
handler["modify"] = "SetupWizard.currPanelFunc.onModifyRow";
handler["delete"] = "SetupWizard.currPanelFunc.onRemoveRow";
handler["cancel"] = null;
for(var i=0; i<this.authserverDataSource.length; i++) {
var row = new Array();
for(var j=0; j<this.headers.length; j++) {
row[this.headers[j]] = this.authserverDataSource[i][this.headerkeys[j]];
}
this.authserverDataSource[i] = row;
}
this.wTblEvtHandler = new wtableEventHandler("SetupWizard.currPanelFunc.wTblEvtHandler");
this.wTblEvtHandler.clearColumnHandler();
this.wTblEvtHandler.addColumnHandler(this.headers[0], "Text", null);
this.wTblEvtHandler.addColumnHandler(this.headers[1], "Text", null);
this.wTblEvtHandler.addColumnHandler(this.headers[2], "Text", null);
this.wTblEvtHandler.addColumnHandler(this.headers[3], "Text", null);
this.wTblEvtHandler.addColumnHandler(this.headers[4], "passwdPopUp", "SetupWizard.currPanelFunc.showSharedKeyDialog");
this.wTblEvtHandler.postAddNewRow = function(txtFieldName, divId, op) {
var comp = document.getElementById('btn_next');
if(comp) comp.disabled = true;
var tbl = document.getElementById(divId).childNodes[0];
var row = tbl.rows[tbl.rows.length-1];
if (op=="add") {
var vm = document.getElementById("authServers_btndiv");
var vm1 = vm.getElementsByTagName("input");
for (var i=0; i<vm1.length; i++) {
if (vm1[i].type=="button" && vm1[i].value==" Add...") {
vm1[i].name = "authServers_addbtn";
Util.git[0]=vm1[i];
break;
}
}
SetupWizard.currPanelFunc.ShowPopup("showSrvSelection", "authServers_addbtn");
row.style.visibility='hidden';
} else {
var vm = document.getElementsByName("txt_authServers_Name")[0];
vm.readOnly=true;
this.displayInline(divId);
}
for (var i=0; i<this.header.length; i++) {
if (this.coltype[i]=="PopUp" || this.coltype[i] == "passwdPopUp" || this.coltype[i] == "AuthServ") {
var txtname = "txt_"+divId+"_"+WebUtil.rSpace(this.header[i] );
Util.git[i] = document.getElementsByName(txtname)[0];
} else if(this.coltype[i]=="Checkbox" && this.colfunc[i] != null) {
var txtname = "txt_"+divId+"_"+WebUtil.rSpace(this.header[i] );
eval(this.colfunc[i]+"('"+txtname+"')");
}
}
if (op!="add") {
var txtFname = document.getElementsByName(txtFieldName)[0];
if(txtFname)
txtFname.select();
}
}
var tbl = new lightTableObj(this.tableId, "master", this.headers, capability, handler, addable, this.authserverDataSource, this.wTblEvtHandler, headerWidth);
tbl.disableCompsOnEdit = ['btn_next'];
tbl.tableObj.tableHeight=5;
tbl.tableObj.actionCol = false;
tbl.tableObj.showContent = new Array(true, true, true, true, false);
tbl.tableObj.tabletitle = "Authentication Servers";
tbl.tableObj.iswizard = true;
tbl.tableObj.btnArray[5] = " Add...";
tbl.tableObj.btnArray[4] = " Remove ";
var gridHolder = document.getElementById("uxGridHolder");
var str = "<table width='100%'><tbody>";
str += "<tr class='wizard-labelcell'><td id='authServerList' class='wdatatable'>"+tbl.show()+"</td></tr>";
str += "</tbody></table>";
gridHolder.innerHTML = str;
this.tbladp = new TableAdapter("SetupWizard.currPanelFunc.tbladp", tbl);
this.tbladp.init();
}
this.showSrvSelection = function(idx, val, type) {
if(type == "set") {
var radsrv = document.getElementsByName(WebUtil.rSpace("txt "+this.tableId+" "+this.headers[0]))[0];
var srvObj = this.getRadSrvs(radsrv.value);
var isAddMode = (srvObj[0] == null);
var i = 0, keys = "", isSelected="", selflag=false;
var str = "<table><tbody>";
str += "<tr class='wizard-labelcell'><td>";
str += "<select name='popup-radsrv' onChange='SetupWizard.currPanelFunc.onChangeAddRadSrv(this)'>";
if(isAddMode)
str += "<option value='New Auth Server'>New Auth Server</option>";
while(nvp=SetupWizard.getRowDataValue(i++, "auth_rad_servers")) {
for(keys in nvp) {
if(keys == "name") {
isSelected = (radsrv.value == nvp[keys]) ? " selected" : "";
if(isSelected.length > 0) selflag = true;
str += "<option value='"+nvp[keys]+"'"+isSelected+">"+nvp[keys]+"</option>";
}
}
}
str += "</select>";
str += "</td></tr>";
str += "</tbody></table>";
if(!isAddMode) {
for(var i=0; i<this.headers.length; i++) {
var txtId = WebUtil.rSpace("txt "+this.tableId+" "+this.headers[i]);
var txtvm = document.getElementsByName(txtId)[0];
if(this.headers[i] != "Name")  {
txtvm.disabled = isAddMode;
}
}
} else {
var authport="", acctport="";
var authportvm = document.getElementsByName(WebUtil.rSpace("txt "+this.tableId+" "+this.headers[2]))[0];
var acctportvm = document.getElementsByName(WebUtil.rSpace("txt "+this.tableId+" "+this.headers[3]))[0];
if(authportvm && authportvm.value.length == 0) {
authport = SetupWizard.getDataSrcNode("authport");
authportvm.value = authport.firstChild.nodeValue;
}
if(acctportvm && acctportvm.value.length == 0) {
acctport = SetupWizard.getDataSrcNode("accport");
acctportvm.value = acctport.firstChild.nodeValue;
}
}
return str;
} else {
var srvName = "", oSrvName="", isNMod=false, srvObj=null;
this.isNew = false;
var selSrv = document.getElementsByName("popup-radsrv")[0];
var srvName = selSrv.options[selSrv.selectedIndex].text;
if(selSrv.selectedIndex == 0) {
oSrvName = document.getElementsByName(WebUtil.rSpace("txt "+this.tableId+" "+this.headers[0]))[0].value;
if((srvObj = this.getRadSrvs(oSrvName))[0] == null) {
this.isNew = true;
var srvSrcObj = this.getRadSrvObj(oSrvName, this.headers[0]);
if(srvSrcObj != null) {
this.isNew = false;
isNMod = true;
}
} else {
this.isNew = true;
}
} else {
srvObj = this.getRadSrvs(srvName);
}
popparent = Util.git[idx];
popparent.value = srvName;
popparent.disabled=!this.isNew;
for(var i=0; i<this.headers.length; i++) {
var txtId = WebUtil.rSpace("txt "+this.tableId+" "+this.headers[i]);
var txtvm = document.getElementsByName(txtId)[0];
if(this.headers[i] != "Name")  {
if(!this.isNew && srvObj[0])
txtvm.value = srvObj[0][this.headerkeys[i]];
txtvm.disabled = (!isNMod && !this.isNew);
}
}
var RowID = "rownum_" + ((document.getElementById(this.tableId).rows.length)-1);
document.getElementById(RowID).style.visibility = "visible";
Util.Kill();
this.wTblEvtHandler.displayInline(this.tableId, true);
var vm = document.getElementsByName("txt_authServers_Name")[0];
vm.select();
return;
}
}
this.showSharedKeyDialog = function(idx, val, type) {
var srvName="", srvObj="", passwdVal="";
if(type == "set") {
srvName = document.getElementsByName(WebUtil.rSpace("txt "+this.tableId+" "+this.headers[0]))[0].value;
srvObj = this.getRadSrvObj(srvName, this.headers[0]);
passwdVal = (srvObj != null) ? srvObj[this.headers[4]] : "";
var str = "";
str = "<table><tbody>";
str += "<tr class='wizard-labelcell'><td nowrap='true'>Shared Key:</td>";
str += "<td><input type='password' class='popuptext' name='popup-passwd' value='"+passwdVal+"' ";
str += "onClick='WebUtil.clearPassword(\"popup-passwd\", \"popup-rpasswd\")'";
str += " /></td></tr>";
str += "<tr class='wizard-labelcell'><td>Retype:</td>";
str += "<td><input type='password' class='popuptext' name='popup-rpasswd' value='"+passwdVal+"' /></td></tr>";
str += "</tbody></table>";
return str;
} else {
var pwd = document.getElementsByName("popup-passwd")[0];
var rpwd = document.getElementsByName("popup-rpasswd")[0];
if(is_fipsmode && pwd.value.length< 6) {
SetupWizard.errmsg("Key value should have at least 6 characters", pwd);
return;
}
if(pwd.value.length > 48) {
SetupWizard.errmsg("Password values cannot exceed 48 characters.", pwd);
return;
} else if(pwd.value != rpwd.value) {
SetupWizard.errmsg("Password values not match.", pwd);
return;
} else if(WebUtil.checkInvalidPasswd(pwd, true)) {
return;
}
popparent = Util.git[idx];
popparent.value = pwd.value;
Util.Kill();
return;
}
}
this.onChangeAddRadSrv = function(elm) {
}
this.getRadSrvs = function(radname, searchBy) {
var searchKey = (searchBy) ? searchBy : "name";
var i=0, keys="", nvp="", rObj = null, aflag=false;
while(nvp=SetupWizard.getRowDataValue(i++, "auth_rad_servers")) {
for(keys in nvp) {
if(radname && (keys == searchKey) && (radname == nvp[keys])) {
return new Array(nvp, (i-1));
}
}
}
return new Array(null, -1);
}
this.getRadSrvObj = function(radname, searchBy) {
var datasrc = this.tbladp.tblObj.getData();
for(var i=0; i<datasrc.length; i++) {
if(datasrc[i][searchBy] == radname)
return datasrc[i];
}
return null;
}
this.validateInput = function(header, vm) {
var datasrc = this.tbladp.tblObj.getData();
if(header == "Name") {
if(this.isNew) {
var radsrvr=SDModel.workflowNode.getElementsByTagName("auth_rad_servers")[0];
for(var j=0;j<radsrvr.childNodes.length;j++) {
if(radsrvr.childNodes[j].nodeType != 1) continue;
var dname = SetupWizard.getDataValue("name", radsrvr.childNodes[j]);
if(dname == vm.value) {
SetupWizard.errmsg("Duplicate Authentication Server name", vm);
return false;
}
}
for(var j=0;j<datasrc.length;j++) {
if(datasrc[j]["Name"] == vm.value) {
SetupWizard.errmsg("Duplicate Authentication Server name", vm);
return false;
}
}
if(vm.value.length > 63) {
SetupWizard.errmsg("Authentication Server name cannot exceed 63 characters.", vm);
return false;
}
}
if(vm.value.length == 0) {
SetupWizard.errmsg("Please provide a valid server name", vm);
return false;
} else if(WebUtil.checkInvalidPasswd(vm, true)) {
return false;
}
} else if(header == "IP Address") {
var rval = WebUtil.validateIP(vm.value);
if(rval != "") {
SetupWizard.errmsg("Please provide a valid IP Address.", vm);
vm.select();
return false;
}
} else if(header == "Auth Port" || header == "Acct Port") {
if(!vm.value.match(new RegExp(/^[0-9]+$/))) {
SetupWizard.errmsg("Please enter a valid value for "+this.headers[i], vm);
vm.select();
return false;
} else if(vm.value < 1 || vm.value > 65535) {
SetupWizard.errmsg("Please enter a valid port range (range: 1-65535)");
vm.select();
return false;
}
} else if(header == "Shared Key" && this.isNew == true) {
if(vm.value=="") {
SetupWizard.errmsg("Please enter a valid shared key", vm);
vm.select();
return false;
}
}
return true;
}
this.onAddRow = function(id) {
var obj = new Array();
var flags = this.tbladp.tblObj.getFlags();
var datasrc = this.tbladp.tblObj.getData();
for(var i=0; i<this.headers.length; i++) {
var vmId = "txt_"+this.tableId+"_"+WebUtil.rSpace(this.headers[i]);
var vm = document.getElementsByName(vmId)[0];
if(vm == null) continue;
if(this.validateInput(this.headers[i], vm) == false) {
return;
}
obj[this.headers[i]] = vm.value;
for(var j=0; j<datasrc.length; j++) {
if(flags[datasrc[j].rowId] == 3) continue;
if(datasrc[j][this.headers[0]] == obj[this.headers[0]]) {
SetupWizard.errmsg("Authentication Server "+obj[this.headers[0]]+" already exists.", null);
return;
}
}
}
this.tbladp.tblObj.addRow();
var div = document.getElementById("authServerList");
div.innerHTML = this.tbladp.tblObj.show();
this.tbladp.init();
SetupWizard.clearerrmsg();
}
this.onModifyRow = function() {
var id = this.tbladp.getSelectedIndex();
this.isNew = false;
for(var i=0; i<this.headers.length; i++) {
var vmId = "txt_"+this.tableId+"_"+WebUtil.rSpace(this.headers[i]);
var vm = document.getElementsByName(vmId)[0];
if(vm == null) continue;
if(this.validateInput(this.headers[i], vm) == false) {
return;
}
}
this.tbladp.tblObj.updateRow(id);
var div = document.getElementById("authServerList");
div.innerHTML = this.tbladp.tblObj.show();
this.tbladp.init();
SetupWizard.clearerrmsg();
}
this.onRemoveRow = function() {
var id = this.tbladp.getSelectedIndex();
this.tbladp.tblObj.delRow(id);
var div = document.getElementById("authServerList");
div.innerHTML = this.tbladp.tblObj.show();
this.tbladp.init();
}
this.showdiv = function (type){
if (type == 0){
document.getElementById('rad_server').style.display = 'block';
document.getElementById('internal_server').style.display = 'none';
}
if (type == 1){
document.getElementById('internal_server').style.display = 'block';
document.getElementById('rad_server').style.display = 'none';
}
}
this.validate = function(){
var asReqCode = wzWlanFlow.getAsReq();
var srvtype   = document.getElementsByName("server");
var datasrc   = this.tbladp.tblObj.getData();
if(this.chkminsrv(asReqCode) == false)
return false;
else if(asReqCode == wzWlanFlow.USER_INPUT) {
if(wzWlanFlow.cp_enabled && srvtype[0].checked && (wzWlanFlow.internalguest == "internal")) {
if(datasrc.length == 0) {
SetupWizard.errmsg("Please configure one or more authentication servers");
return false;
}
}
}
return true;
}
this.chkminsrv = function(asReqCode){
var srvtype   = document.getElementsByName("server");
var datasrc   = this.tbladp.tblObj.getData();
if(asReqCode == wzWlanFlow.REQUIRED) {
if(srvtype[0].checked) {
if(datasrc.length == 0) {
SetupWizard.errmsg("Please configure one or more authentication servers");
return false;
}
}
}
return true;
}
this.writeDataXML = function(){
var srvtype = document.getElementsByName("server");
var dtype;
for(var j=0; j<srvtype.length; j++) {
if(srvtype[j].checked) {
SetupWizard.setDataValue("server_type", srvtype[j].value, this.wlan);
dtype = srvtype[j].value;
}
}
var datasrc = this.tbladp.tblObj.getData();
if(dtype == "internal") {
var intern = new Array();
for(var j=0;j<this.headers.length;j++) {
intern[this.headers[j]] = "";
}
intern["Name"] = "Internal";
datasrc = [intern];
}
var auth_srvr = SetupWizard.getDataNode("authentication_servers", this.wlan);
var srvrs = SetupWizard.getDataNode("servers", auth_srvr);
for(var i=0;i < srvrs.childNodes.length;i++) {
if(srvrs.childNodes[i].nodeType != 1) continue;
if(srvrs.childNodes[i].getAttribute("original") != "true") {
srvrs.removeChild(srvrs.childNodes[i]); i--; continue;
}
srvrs.childNodes[i].setAttribute("flag", "delete");
}
for(var i=0;i<datasrc.length;i++) {
var nvp = new Array();
var srvname = new Array();
for(var j=0; j<this.headerkeys.length; j++) {
nvp[this.headerkeys[j]] = this.pwdvalue;
nvp[this.headerkeys[j]] = datasrc[i][this.headers[j]];
if(this.headerkeys[j] == "name") {
srvname[this.headerkeys[j]] = datasrc[i][this.headers[j]];
}
}
var radsrv = this.getRadSrvs(nvp[this.headerkeys[0]]);
if(dtype != "internal") {
if(radsrv[0] == null) {
SetupWizard.setRowDataValue(-1, "auth_rad_servers", nvp);
} else {
SetupWizard.setRowDataValue(radsrv[1], "auth_rad_servers", nvp);
}
}
SetupWizard.setRowDataValue(-1, "servers", srvname, auth_srvr);
}
this.SetAuthMethod();
}
this.SetAuthMethod = function(){
return;
}
this.summary = function(pWlan){
var str = "";
var nvp=null, i=0, keys="";
var wlanRow = (pWlan) ? pWlan : this.wlan;
var asReqCode      = wzWlanFlow.getAsReq(wlanRow);
var srvType        = "N/A";
if(asReqCode == wzWlanFlow.REQUIRED) {
srvType = SetupWizard.getDataValue("server_type", wlanRow);
} else if(asReqCode == wzWlanFlow.USER_INPUT) {
if(wzWlanFlow.cp_enabled)
srvType = SetupWizard.getDataValue("server_type", wlanRow);
}
str +=this.rad_summary(srvType,wlanRow);
return str;
}
this.rad_summary = function(srvType,wlanRow){
var str = "Server Type: "+srvType;
if(srvType == "radius") {
var auth_srvr = SetupWizard.getDataNode("authentication_servers", wlanRow);
var auth_servers = auth_srvr.getElementsByTagName("row");
for(var i=0;i < auth_servers.length;i++) {
if(auth_servers[i].getAttribute("flag") == "delete") continue;
str += "<br>&nbsp;&nbsp;&nbsp;&nbsp;" + SetupWizard.getDataValue("name", auth_servers[i]);
}
}
return str;
}
this.onMoveRuleUp = function() {
var i=this.tbladp.getSelectedIndex();
if (i<=0) return;
this.tbladp.tblObj.moveup(i);
var div = document.getElementById("authServerList");
this.tbladp.tblObj.show(div);
this.tbladp.init();
this.tbladp.setSelectedIndex(i-1);
var tobj = this.tbladp.tblObj;
if (tobj.evtHandler.inlineEdit) {
onModifyNewRow(tobj.tableObj.id,tobj.tableObj.header[0],tobj.evtHandler,i-1);
}
}
this.onMoveRuleDn = function() {
var i=this.tbladp.getSelectedIndex();
if (i<0) return;
this.tbladp.tblObj.movedn(i);
var div = document.getElementById("authServerList");
this.tbladp.tblObj.show(div);
this.tbladp.init();
this.tbladp.setSelectedIndex(i+1);
var tobj = this.tbladp.tblObj;
if (tobj.evtHandler.inlineEdit) {
onModifyNewRow(tobj.tableObj.id,tobj.tableObj.header[0],tobj.evtHandler,i+1);
}
}
this.enableMoveRuleButtons = function() {
var i=this.tbladp.getSelectedIndex();
var nRows=this.tbladp.tblObj.tableObj.dataArr.length;
var ruleDnBtnObj = document.getElementById("moveruledn_but");
var ruleUpBtnObj = document.getElementById("moveruleup_but");
if((null == ruleDnBtnObj)||(null == ruleUpBtnObj))
{
return;
}
if(i<0 || (i == nRows-1))
{
ruleDnBtnObj.disabled = true;
}
else
{
ruleDnBtnObj.disabled = false;
}
if(i<=0)
{
ruleUpBtnObj.disabled = true;
}
else
{
ruleUpBtnObj.disabled = false;
}
}
}
