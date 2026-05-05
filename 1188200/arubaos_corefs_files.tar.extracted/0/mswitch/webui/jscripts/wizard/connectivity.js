var ipsec_dirtyflag = false;
var master_local = false;
function connectivity() {
this.model = SDModel.getDataValue("model", SDModel.datasrcNode);
this.isUsbCapable = WebUtil.isUSBCapable(this.model);
this.data = {"mode":"", "uplink_type":(new Array()),
"vlans":(new Array())};
this.mval = {}, this.prio = {"wired":"", "cell":""};
this.dummy_shkey = "********************";
this.local_auth = "";
this.init = function() {
if(master_local == false){
this.updateLocalIp();
this.updateCert();
master_local = true;
}
this.mval = this.getMenuData();
SetupWizard.setMainHeader();
var str = SetupWizard.getHeader();
var i=0, vm  = SetupWizard.getMainPanel();
this.getData();
var cert_based = ((this.data['mac_addr']!="") || (this.data["mode"] == "master"));
if (this.local_auth == "")
this.local_auth = (this.data['mac_addr']!="" )?'factory':'sharedkey';
var displayCert =  (cert_based)?'block':'none';
var displayKey =  (!cert_based)?'block':'none';
var ipv6Vlan = "";
var ipv6DataArr = new Array();
for(var b=0; b<this.data["vlans"].length; b++) {
ipv6Vlan = this.data["vlans"][b];
if(ipv6Vlan["globalprefix1"]!="" || ipv6Vlan["globalprefix2"]!="" || ipv6Vlan["globalprefix3"]!="") {
ipv6DataArr.push(ipv6Vlan["vlan_id"]);
}
}
str += "<table class='wizard-datatable' cellspacing='0' cellpadding='0' border='0' width='60%'><tbody>";
str += "<tr height='23px' class='wizard-labelcell'><td width='145px'>"+this.mval["cip_text"];
str += "</td><td colspan='2'><select name='cip_text' style='margin-left:0px;'></select></td></tr>";
str += "<tr height='23px' class='wizard-labelcell' id='ipv6_gateway'><td width='145px'>"+WebUtil.switchKeyword+" IPv6 address:"
str += "</td><td colspan='2'><select name='cip_text_ipv6' style='margin-left:0px;'></select></td></tr>";
str += "<tr height='10px' class='wizard-labelcell'><td colspan='2'></td></tr>";
str += "<tr class='wizard-labelcell' id='dynamicLabel'><td valign='bottom'>"+this.mval["dgw_text"]+"&nbsp;";
str += "</td><td colspan='2'>";
str += "<label class='alignlabel IeRadio'>";
str +=   "<input type='radio' class='radio' name='dgw_text' ";
str +=   "onClick='SetupWizard.currPanelFunc.onChangeIpDefGw()' />";
str +=   "<span class='IeRadioText'>"+this.mval['rdata2']+"</span>";
str += "</label></td></tr>";
str += "<tr height='23px' class='wizard-labelcell' id='staticLabel'><td></td><td valign='bottom' colspan='2'>";
str += "<label class='alignlabel IeRadio'>";
str +=   "<input type='radio' class='radio' name='dgw_text' ";
str +=   "onClick='SetupWizard.currPanelFunc.onChangeIpDefGw()' checked />";
str +=   "<span class='IeRadioText'>"+this.mval['rdata1']+"</span>";
str += "</label>";
str += "</td></tr>";
str += "<tr height='23px' class='wizard-labelcell' id='ipv4Label'><td></td>";
str += "<td valign='bottom'>&nbsp;&nbsp;&nbsp;&nbsp;<span>IPv4 address:</span><span class='IeTextElement'><input type='text'name='dgw_ipaddr' /></span></td></tr>";
str += "<tr height='23px' class='wizard-labelcell' id='ipv6Label'><td></td>";
str += "<td valign='bottom'><span id='spacespn'>&nbsp;&nbsp;&nbsp;&nbsp;</span>IPv6 address:<span class='IeTextElement' id='ipv6Gateway'><input type='text' name='dgw_ipv6' /></span></td></tr>";
if(this.data["mode"] == "master" || this.data["mode"] == "local") {
str += "<tr height='30px' class='wizard-labelcell'><td colspan='2'></td></tr>";
str += "<tr><td colspan='3' class='dot-bottom-border dot-bottom-border-space' valign='top'>";
if(this.data["mode"] == "master") {
str += this.mval["mc_headerText"]+"<td></tr>";
} else if(this.data["mode"] == "local") {
str += this.mval["lc_headerText"]+"<td></tr>";
}
if(this.data["mode"] == "local") {
str += "<tr height='15px' class='wizard-labelcell'><td colspan='3'></td></tr>";
str += "<tr height='23px'><td class='wizard-labelcell'>";
str += this.mval["ipaddr_text"]+"</td><td colspan='2'><input style='margin-left:0px' type='text' name='ipaddr_text' ";
str += "onChange='SetupWizard.currPanelFunc.setDirtyFlag(true)'";
str += " />";
str += "</td></tr>";
}
str +="<tr height='23px'><td>Secured Authentication: &nbsp;</td>";
if(this.data["mode"] == "local") {
str +="<td colspan='2'><label class='alignlabel'><input type='radio'";
str +=(cert_based)?"checked":"";
str +=" class ='radio' name ='local_auth_type' onclick='SetupWizard.currPanelFunc.auth_type()'/>Certificate&nbsp;&nbsp;</label>";
str +="<label class='alignlabel'><input type='radio' ";
str +=(!cert_based)?"checked":"";
str +=" class ='radio' name = 'local_auth_type' onclick='SetupWizard.currPanelFunc.auth_type()'/> Shared Key</label></td></tr>";
str += "<tr class='wizard-labelcell'><td colspan='3'>";
str += "<div id='div_cert' style='display:"+displayCert+"'><table>";
str += "<tr height='23px' class='wizard-labelcell' ><td width='126px'>";
str += "Master Mac Address:&nbsp;</td><td>&nbsp;<input type='text' name='mac_addr_text' ";
str += "value ='" + WebUtil.trimString(this.data['mac_addr'])+"'";
str += " /></td></tr></table></div>";
str += "<div id = 'div_sharedkey' style='display:"+displayKey+"'><table>";
str += "<tr height='23px' class='wizard-labelcell'><td class='shkey_space'>";
str += this.mval["shkey_text"]+"</td><td colspan='2'><input style='margin-left: 0px;' type='password' name='shkey_text' ";
str += "onChange='SetupWizard.currPanelFunc.setDirtyFlag()' ";
str += " /></td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>";
str += this.mval["re_shkey_text"]+"</td><td colspan='2'><input style='margin-left: 0px;' type='password' name='re_shkey_text' />";
str += "</td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>";
str += this.mval["lsrc_ipaddr"]+"</td><td colspan='2'><select style='margin-left: 0px;' name='lsrc_ipaddr' ";
if(!this.isUsbCapable) {
str += "onChange='SetupWizard.currPanelFunc.setDirtyFlag(true)' ";
}
str += ">";
str += "</select>";
str += "</td></tr>";
}
}
str += "</table></div>";
str += "</td></tr>";
str += "</tbody></table>";
if (this.data["mode"] == "master"){
str += "</tr><tr height='11px'><td></td></tr></tbody></table>";
str += "<div style='width:350px'><ul style='margin-left: 2px;' id = 'captivetablist'><li><a name = 'authtab' href=# class='active' onclick='SetupWizard.currPanelFunc.showauth_tab(0)'>"
str += "Certificates</a></li>";
str += "<li><a name = 'authtab' href=# onclick='SetupWizard.currPanelFunc.showauth_tab(1)'>";
str += "Shared Keys</a></li></ul>";
str +="<div  id = 'displayarea' class='tabcontentscontainer' style ='border : 1px solid #ccc;border-top:0px;margin-left: 2px;' >";
str += "<table class= 'datatable'><tr><td>";
str +=" <div id='tblShrkey' display='none'></div>";
str += "<div id='tblcert' display='none'></div>"
str += "</td></tr></table>";
str += "</div></div>";
}
if(vm) {
vm.innerHTML = str;
this.populateVlans({"cip_text":false, "lsrc_ipaddr":true});
var selVlan = document.getElementsByName("cip_text")[0].value;
this.setData();
}
if (this.data["mode"] == "master"){
this.initlocalMac();
this.fillMacTable();
this.initlocalKey();
this.fillKeyTable();
$('#tblcert').css('display', '');
}
}
this.initlocalKey  = function() {
var $parent_div = $('<div />');
this.KeyTable = $parent_div;
var cellsOptions = [
{
type: 'text',
name: 'localip',
validation: function(newValue, editObj) {
var valid = true;
if(editObj == undefined)
return valid;
if (WebUtil.validateIP(newValue)) {
SetupWizard.errmsg("Invalid IP Address.",editObj[0]);
valid = false;
}
if (valid) {
var tableData = $parent_div.tablePlugin('getAllData', true);
var currentIdx = $parent_div.tablePlugin('getNumSelected');
for (var i=0; i<tableData.length; i++) {
if (i != currentIdx) {
if (newValue == tableData[i]['localip']) {
editObj[0].select();
SetupWizard.errmsg("IP Address conflicts with another controller",editObj[0]);
valid = false;
}
}
if (!valid) break;
}
}
return valid;
}
},
{
type: 'popUp',
name: 'sharedkey',
ellipsis: 12,
indicateEmptyValue:this.dummy_shkey,
convertDisplayView: function(newValue, cellObj){
return '******';
},
isPassword: true,
validation: function(newValue, editObj) {
var valid = true;
var node = SetupWizard.getDataNode("shrkey", SDModel.typedefNode);
if (newValue.length == 0 && editObj) {
SetupWizard.errmsg("Preshared keys should be between "+node.getAttribute("size")+" characters");
return false;
}
return valid;
},
popUp_Controller: {
_constructorController: function() {
},
actionOk: function() {
var node = SetupWizard.getDataNode("shrkey", SDModel.typedefNode);
var tmp = node.getAttribute("size").split("-");
var $shrkey = $('.auth_sharedkey');
var $re_shrkey = $('.auth_retype');
if($shrkey.val().length == 0 || $shrkey.val().length < parseInt(tmp[0]) ||
$shrkey.val().length > parseInt(tmp[1])) {
SetupWizard.errmsg("Preshared keys should be between "+node.getAttribute("size")+" characters");
$shrkey.select();
return false;
} else if($shrkey.val() != $re_shrkey.val()) {
SetupWizard.errmsg("Shared keys do not match");
$re_shrkey.select();
return false;
}
this.o.callback($shrkey.val());
this.close();
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
},
popUp_View: '#connectivity_sharedkey_popup',
modal : true,
popUp_width: 1
}
]
var oemName1 = oem_shortname.match("Alcatel") ? "Switches" : "Controllers";
$parent_div.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
title_text: 'Local '+ oemName1,
scroll: 80,
height: 80,
cells_width:[150, 150],
header_names:['IP address', 'Shared Key'],
handlerSelectRow: function() {
$buttonDelete[0].button.setState('active');
SetupWizard.clearerrmsg();
},
handlerDeSelectRow: function() {
$buttonDelete.show();
$buttonDelete[0].button.setState('disabled');
$buttonNew.show();
$buttonCancel.hide();
$buttonOK.hide();
SetupWizard.clearerrmsg();
}
});
var rowOptions = {
preEditingCondition: function() {
if (!this.o.isUserFill) {
this.cells.localip.o.isEditable = false;
this.cells.sharedkey.o.isEditable = false;
}
}
};
$parent_div.tablePlugin('setRowOptions', rowOptions);
$parent_div.tablePlugin('setCellsOptions', cellsOptions);
$('#tblShrkey').empty();
$('#tblShrkey').append($parent_div);
var $containerButtons = $('<div/>');
var $buttonNew = $('<div>New</div>').addClass(NOT_DISABLE_TABLE_CLASS).button().css('margin-right', '12px');
var $buttonOK = $('<div>OK</div>').button().hide().css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide();
var $buttonDelete = $('<div>Delete</div>').addClass(NOT_DISABLE_TABLE_CLASS).button();
$buttonDelete[0].button.setState('disabled');
$buttonNew[0].button.addHandler('addRow', 'active', function() {
$parent_div.tablePlugin('addRow', ['',''], false, {
handlerDisableEdit: function(flagSave) {
if (this.o.isUserFill) {
if (!flagSave) {
}
}
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
isUserFill: true
});
$buttonNew.hide();
$buttonDelete.hide();
$(".t_wrapper").scrollTop($(".t_wrapper").outerHeight());
$buttonCancel.show();
$buttonOK.show();
$buttonDelete.hide();
});
$buttonCancel[0].button.addHandler('cancelRow', 'active', function() {
SetupWizard.clearerrmsg();
$buttonCancel.hide();
$buttonOK.hide();
$buttonNew.show();
$buttonDelete.show();
$parent_div.tablePlugin('disableEdit',false);
});
$buttonDelete[0].button.addHandler('newRow', 'active',function() {
SetupWizard.DelPopUp($buttonDelete,$parent_div,true);
$('.layout-table').css('display','inline');
});
$buttonOK[0].button.addHandler('cancelRow', 'active', function() {
SetupWizard.clearerrmsg();
$parent_div.tablePlugin('disableEdit',true);
});
this.cancel = function(){
SetupWizard.deletecancel($buttonDelete[0],$parent_div);
}
$containerButtons.append($buttonNew);
$containerButtons.append($buttonOK);
$containerButtons.append($buttonCancel);
$containerButtons.append($buttonDelete);
$('#tblShrkey').append('<br/>');
$('#tblShrkey').append($containerButtons);
$('#tblShrkey').css('display', 'none');
}
this.initlocalMac  = function() {
var $parent_div = $('<div />');
this.MacTable = $parent_div;
var cellsOptions = [
{
type: 'text',
name: 'mac_addr',
validation: function(newValue, editObj) {
var valid = true;
if (!WebUtil.validateMacAddress(newValue)) {
SetupWizard.errmsg("Invalid MAC Address.",editObj[0]);
valid = false;
}
if (valid) {
var tableData = $parent_div.tablePlugin('getAllData', true);
var currentIdx = $parent_div.tablePlugin('getNumSelected');
for (var i=0; i<tableData.length; i++) {
if (i != currentIdx) {
if (newValue == tableData[i]['mac_addr']) {
editObj[0].select();
SetupWizard.errmsg("MAC Address conflicts with another controller",editObj[0]);
valid = false;
}
}
if (!valid) break;
}
}
return valid;
}
}
]
var oemName = oem_shortname.match("Alcatel") ? "Switches" : "Controllers";
$parent_div.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
title_text: 'Local '+ oemName,
scroll: 80,
height: 80,
cells_width:[300],
header_names:['MAC address'],
handlerSelectRow: function() {
$buttonDelete[0].button.setState('active');
SetupWizard.clearerrmsg();
},
handlerDeSelectRow: function() {
$buttonDelete.show();
$buttonDelete[0].button.setState('disabled');
$buttonNew.show();
$buttonCancel.hide();
$buttonOK.hide();
SetupWizard.clearerrmsg();
}
});
var rowOptions = {
preEditingCondition: function() {
if (!this.o.isUserFill) {
this.cells.mac_addr.o.isEditable = false;
}
}
};
$parent_div.tablePlugin('setRowOptions', rowOptions);
$parent_div.tablePlugin('setCellsOptions', cellsOptions);
$('#tblcert').empty();
$('#tblcert').append($parent_div);
var $containerButtons = $('<div/>');
var $buttonNew = $('<div>New</div>').addClass(NOT_DISABLE_TABLE_CLASS).button().css('margin-right', '12px');
var $buttonOK = $('<div>OK</div>').button().hide().css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide();
var $buttonDelete = $('<div>Delete</div>').addClass(NOT_DISABLE_TABLE_CLASS).button();
$buttonDelete[0].button.setState('disabled');
$buttonNew[0].button.addHandler('addRow', 'active', function() {
$parent_div.tablePlugin('addRow', ['',''], false, {
handlerDisableEdit: function(flagSave) {
if (this.o.isUserFill) {
if (!flagSave) {
}
}
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
isUserFill: true
});
$buttonNew.hide();
$buttonDelete.hide();
$(".t_wrapper").scrollTop($(".t_wrapper").outerHeight());
$buttonCancel.show();
$buttonOK.show();
$buttonDelete.hide();
});
$buttonCancel[0].button.addHandler('cancelRow', 'active', function() {
SetupWizard.clearerrmsg();
$buttonCancel.hide();
$buttonOK.hide();
$buttonNew.show();
$buttonDelete.show();
$parent_div.tablePlugin('disableEdit',false);
});
$buttonOK[0].button.addHandler('cancelRow', 'active', function() {
SetupWizard.clearerrmsg();
$parent_div.tablePlugin('disableEdit',true);
});
$buttonDelete[0].button.addHandler('newRow', 'active',function() {
var rowsel= 0;
rowsel = $parent_div.tablePlugin('getNumSelected');
$buttonDelete.popUpComponent({
controller : {
_constructorController: function() {
},
actionOk: function () {
$parent_div.tablePlugin('deleteRowByNum',rowsel);
SetupWizard.clearerrmsg();
this.close();
}
},
view       : '#del_item',
modal      : true,
handlerClose:SetupWizard.currPanelFunc.Certcancel
})
$('.layout-table').css('display','inline');
});
this.Certcancel = function(){
SetupWizard.deletecancel($buttonDelete[0],$parent_div);
}
$containerButtons.append($buttonNew);
$containerButtons.append($buttonOK);
$containerButtons.append($buttonCancel);
$containerButtons.append($buttonDelete);
$('#tblcert').append('<br/>');
$('#tblcert').append($containerButtons);
$('#tblcert').css('display', 'none');
}
this.fillKeyTable = function() {
keynode =  SetupWizard.getDataNode("config_controller");
var i= 0;
var np=null;
this.dataSrc = new Array;
while(np=SetupWizard.getRowData(i, "ipsec_keys", keynode)) {
if(np.getAttribute("flag")=="delete") {
i++;
continue;
}
var nvp = SetupWizard.getRowDataValue(i++, "ipsec_keys", keynode);
this.dataSrc.push(nvp);
}
this.KeyTable.tablePlugin('addRows', this.dataSrc, false, {status: 'unchanged'});
}
this.fillMacTable = function() {
keynode =  SetupWizard.getDataNode("config_controller");
var i= 0;
var np=null;
this.macdataSrc = new Array();
while(np=SetupWizard.getRowData(i, "certs", keynode)) {
if(np.getAttribute("flag")=="delete") {
i++;
continue;
}
var nvp = SetupWizard.getRowDataValue(i++, "certs", keynode);
this.macdataSrc.push(nvp);
}
this.MacTable.tablePlugin('addRows', this.macdataSrc, false, {status: 'unchanged'});
}
this.showauth_tab = function (tab){
var alltab =  document.getElementsByName('authtab');
for (var i =0 ;i < (alltab.length) ; i++){
if(i == tab){
alltab[i].className = 'active';
}else{
alltab[i].className = 'link';
}
}
if (tab == 0){
this.KeyTable.tablePlugin('disableEdit',false);
$('#tblShrkey').css('display', 'none');
$('#tblcert').css('display', '');
}else {
this.MacTable.tablePlugin('disableEdit',false);
$('#tblcert').css('display', 'none');
$('#tblShrkey').css('display', '');
}
}
this.auth_type = function(tab){
var authtype = document.getElementsByName('local_auth_type');
var shkey =document.getElementsByName('shkey_text')[0];
var reshkey = document.getElementsByName('re_shkey_text')[0];
var mac_addr = document.getElementsByName('mac_addr_text')[0];
if(authtype[0].checked){
document.getElementById('div_sharedkey').style.display = 'none';
document.getElementById('div_cert').style.display = 'block';
shkey.value = "";
reshkey.value = "";
}else{
document.getElementById('div_sharedkey').style.display = 'block';
document.getElementById('div_cert').style.display = 'none';
mac_addr.value = "";
}
}
this.setDirtyFlag = function(clear_all) {
if(ipsec_dirtyflag == false) {
if(!clear_all) {
WebUtil.clearPassword("", "re_shkey_text");
} else {
WebUtil.clearPassword("shkey_text", "re_shkey_text");
}
ipsec_dirtyflag = true;
}
return;
}
this.getData = function() {
var i=0, nvp=null, tmp=null, node=null;
node = SetupWizard.getDataNode("controller_mode");
this.data["mode"] = SetupWizard.getDataValue("mode", node);
this.data["sharedkey"] = SetupWizard.getDataValue("sharedkey", node);
this.data["masterip"]  = SetupWizard.getDataValue("masterip", node);
this.data["local_vlanid"] = SetupWizard.getDataValue("local_vlanid", node);
this.data["cert_type"] = SetupWizard.getDataValue("cert_type", node);
this.data["mac_addr"]  = (this.data["cert_type"].match(/factory/i))?SetupWizard.getDataValue("mac_addr", node):"";
if(!this.data['org_auth_type'])
this.data['org_auth_type'] = this.data["cert_type"];
if (!this.data["org_mac_addr"])
this.data["org_mac_addr"] = this.data["mac_addr"];
node = SetupWizard.getDataNode("vlan_IpAddress");
tmp = SetupWizard.getDataValue("def_gw", node);
this.data["dynamicdef_gw"] = "";
if (tmp.match(/^([0-9]+.[0-9]+.[0-9]+.[0-9]+):(.*)/)){
this.data["def_gw"] = RegExp.$1;
this.data["dynamicdef_gw"] = RegExp.$2;
} else if (tmp.match(/^([0-9]+.[0-9]+.[0-9]+.[0-9]+)/)){
this.data["def_gw"] = RegExp.$1;
} else if (tmp.match(/^:(.*)/)){
this.data["def_gw"] = "dynamic";
this.data["dynamicdef_gw"] = RegExp.$1;
}
this.data["dgw_ipv6"] = SetupWizard.getDataValue("dgw_ipv6", node);
node = SetupWizard.getDataNode("port_config");
tmp = SetupWizard.getDataValue("switch_ipaddr", node);
if(tmp == "loopback") {
this.data["switch_ipaddr"] = tmp;
} else {
this.data["switch_ipaddr"] = (tmp.length > 0) ? tmp.match(/vlan (.*)/)[1] : "";
}
this.data["orig_mode"] = SetupWizard.getDataValue("roleinfo", SDModel.datasrcNode);
i=0;
var UpdatedVlanRow_uplink = SetupWizard.getUpdatedVlanRow();
while(node = UpdatedVlanRow_uplink[i]) {
if(node.getAttribute("flag") == "delete") {
i++;
continue;
}
nvp = SetupWizard.syncVlanData(i++,UpdatedVlanRow_uplink);
this.data["vlans"].push(nvp);
}
}
this.updateLocalIp = function(){
var xDoc = SDModel.getRawDataByAttrName("cmd", "show localip");
var x_obj = CommandBuilder.parseOutput(xDoc);
if(!x_obj.rows || x_obj.rows.length == 0) {
return;
}
var dloclaip = new Array();
for(var i=0;i<x_obj.rows.length;i++) {
var nvp = new Array(), vlan_pm=null;
nvp["localip"] =  WebUtil.trimString(x_obj.rows[i]['Switch IP address of the Local']);
nvp["shrkey"]=this.dummy_shkey;
dloclaip.push(nvp);
}
for(var i=0;i<dloclaip.length;i++) {
var nvp = dloclaip[i];
SetupWizard.setRowDataValue(-1, "ipsec_keys", nvp, null, false);
}
}
this.updateCert = function(){
var xDoc = SDModel.getRawDataByAttrName("cmd", "show local-cert-mac");
var x_obj = CommandBuilder.parseOutput(xDoc);
if (!x_obj.data || x_obj.rows.length == 0)
return
for(var i=0;i<x_obj.rows.length;i++) {
var nvp = new Array(), vlan_pm=null;
if(x_obj.rows[i]['Cert-Type'] == 'Factory'){
var mac = WebUtil.trimString(x_obj.rows[i]['MAC address of the Local Certificate']);
SetupWizard.setRowDataValue(-1, "certs", {'mac_addr':mac}, null, false);
}
}
}
this.setData = function() {
var key="", ix=0, d = this.collectData(true);
if(d["ref_cip_text"]) {
ix = this.getSelectIx(d["ref_cip_text"], this.data["switch_ipaddr"]);
d["ref_cip_text"].selectedIndex = (ix > -1) ? ix : 0;
}
if(isfactoryDefault && this.data["def_gw"] && this.data["def_gw"].length == 0) {
d["ref_dgw_text"][1].checked = true;
} else if(this.data["def_gw"] && this.data["def_gw"].length > 0 && this.data["def_gw"] != "dynamic") {
d["ref_dgw_ipaddr"].value = this.data["def_gw"];
if(d["ref_dgw_ipv6"])
if(d["ref_dgw_ipv6"].disabled == true)
d["ref_dgw_ipv6"].value = "";
else
if(this.data["dgw_ipv6"]!=""){
d["ref_dgw_ipv6"].value = this.data["dgw_ipv6"];
}
d["ref_dgw_text"][1].checked = true;
} else if(this.data["def_gw"] == "dynamic" && this.data["dgw_ipv6"]!="" && d["ref_dgw_ipaddr"].value==""){
if(d["ref_dgw_ipv6"]){
if(d["ref_dgw_ipv6"].disabled == true)
d["ref_dgw_ipv6"].value = "";
else
if(this.data["dgw_ipv6"]!=""){
d["ref_dgw_ipv6"].value = this.data["dgw_ipv6"];
}
}
d["ref_dgw_text"][0].checked = true;
} else {
d["ref_dgw_text"][0].checked = true;
if(this.data["dgw_ipv6"]!=""){
d["ref_dgw_ipv6"].value = this.data["dgw_ipv6"];
}
}
key = "mode";
if(this.data[key] == "local") {
d["ref_ipaddr_text"].value = this.data["masterip"];
if(this.data["orig_mode"] == this.data["mode"]) {
d["mac_addr-text"] = WebUtil.trimString(this.data['mac_addr']);
if(this.data['mac_addr'] != ""){
d["ref_shkey_text"].value = "";
d["ref_re_shkey_text"].value = "";
}else{
d["ref_shkey_text"].value = this.dummy_shkey;
d["ref_re_shkey_text"].value = this.dummy_shkey;
}
} else {
if(ipsec_dirtyflag == false ) {
d["ref_shkey_text"].value = "";
d["ref_re_shkey_text"].value = "";
d["mac_addr-text"] = '';
ipsec_dirtyflag = true;
} else {
d["ref_shkey_text"].value = this.data["sharedkey"];
d["ref_re_shkey_text"].value = this.data["sharedkey"];
d["mac_addr-text"] = WebUtil.trimString(this.data['mac_addr']);
}
}
}else if (this.data["orig_mode"] == "local"){
ipsec_dirtyflag = true;
}
this.onChangeIpDefGw();
if(d["ref_lsrc_ipaddr"]) {
ix = this.getSelectIx(d["ref_lsrc_ipaddr"], this.data["local_vlanid"]);
d["ref_lsrc_ipaddr"].selectedIndex = (ix > -1) ? ix : 0;
}
}
this.getSelectIx = function(vm, input) {
var i=0;
for(i=0; i<vm.options.length; i++) {
if(vm.options[i].value == input) {
return i;
}
}
return -1;
}
this.getMenuData = function(o) {
var i=0, node=null, keywords=null, msrc=SetupWizard.menuXMLDoc, menu = {};
if(o == null) {
keywords = new Array("cip_text", "dgw_text", "mc_headerText", "lc_headerText",
"rdata1", "rdata2", "ipaddr_text", "shkey_text", "re_shkey_text", "lsrc_ipaddr",
"sel_src_ipaddr_txt");
} else {
keywords = o;
}
for(i=0; i<keywords.length; i++) {
menu[keywords[i]] = SetupWizard.getMenuValue(keywords[i], msrc);
}
return menu;
}
this.populateVlans = function(arr) {
if(arr == null) return;
var i=0, j=0, t=null, vm=null, tvm=null, label="", value="";
for(i in arr) {
tvm = document.getElementsByName(i);
if(!tvm || !tvm[0]) continue;
vm = tvm[0];
vm.options.length = 0;
if(arr[i] == true) {
vm.options[vm.options.length] = new Option(this.mval["sel_src_ipaddr_txt"], "default");
}
for(j=0; j<this.data["vlans"].length; j++) {
t = this.data["vlans"][j];
if(i == "lsrc_ipaddr" && !t["vlan_ipaddress"].match(/\d+\.\d+\.\d+\.\d+/) && !t["vlan_ipaddress"].match(/dhcp-client/)) continue;
else if(i == "cip_text" && !t["vlan_ipaddress"].match(/\d+\.\d+\.\d+\.\d+/)) continue;
label = "IP of VLAN "+t["vlan_id"];
value = t["vlan_id"];
vm.options[vm.options.length] = new Option(label, value);
}
if(document.getElementsByName('cip_text_ipv6')[0]){
var switchVlanVal="";
if(SetupWizard.getDataNode("switch_ipv6addr_new").hasChildNodes() && SetupWizard.getDataNode("switch_ipv6addr_new").firstChild.nodeValue!="")
switchVlanVal = SetupWizard.getDataNode("switch_ipv6addr_new").hasChildNodes() ? SetupWizard.getDataNode("switch_ipv6addr_new").firstChild.nodeValue : "";
else if(SetupWizard.getDataNode("switch_ipv6addr").hasChildNodes())
switchVlanVal = SetupWizard.getDataNode("switch_ipv6addr").hasChildNodes() ? SetupWizard.getDataNode("switch_ipv6addr").firstChild.nodeValue : "";
var tipv6 = "";
var ipv6_value = "";
var ipv6_label = "";
var opts = "<option>None</option>";
for(var jk=0; jk<this.data["vlans"].length; jk++) {
tipv6 = this.data["vlans"][jk];
if(tipv6["globalprefix1"]!="" || tipv6["globalprefix2"]!="" || tipv6["globalprefix3"]!="") {
ipv6_value = tipv6["vlan_id"];
ipv6_label = "IPv6 of VLAN "+ipv6_value;
if(ipv6_value==switchVlanVal)
var sel = "selected=selected";
else
var sel = "";
opts+="<option value="+ipv6_value+" "+sel+">"+ipv6_label+"</option>";
document.getElementsByName("dgw_ipv6")[0].disabled=false;
}
}
$("select[name='cip_text_ipv6']").html(opts);
if($('[name="cip_text_ipv6"] option').length==1 && $('[name="cip_text_ipv6"]').eq(0)[0].value=='None'){
document.getElementsByName("dgw_ipv6")[0].disabled =true;
}
else{
document.getElementsByName("dgw_ipv6")[0].disabled =false;
}
}
if(i=='cip_text'){
var cmd = "show ip interface brief";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
if (xDoc != null) {
DataNode = WebUtil.getResult(xDoc);
for (var p = 0; p < DataNode.childNodes.length; p++) {
var data = DataNode.childNodes[p].firstChild.nodeValue;
if (data.match(/loopback/)) {
var ipIntRegex = new RegExp("^(vlan ([0-9.]*)|loopback)[\ ]+([0-9.]*|unassigned) / ([0-9.]*|unassigned)[\ ]+([uUpP]*|[dDoOwWnN]*)\s*(.*)$");
if (data.match(ipIntRegex)) {
var vlanstr = "";
var ipaddr = "";
vlanstr = RegExp.$1;
ipaddr = RegExp.$3;
}
break;
}
}
}
if(ipaddr.match(/\d+\.\d+\.\d+\.\d+/)){
vm.options[vm.options.length] = new Option(vlanstr+": "+ipaddr,vlanstr);
}
}
}
}
this.collectData = function(ret_ref) {
var d = {}, key="", vm=null, i=0;
var f={"cip_text":{"type":"select"}, "dgw_text":{"type":"radio"},
"dgw_ipaddr":{"type":"input"},"dgw_ipv6":{"type":"input"},"pri_uplink":{"type":"select"},
"sec_uplink":{"type":"select"}, "ipaddr_text":{"type":"input"},
"shkey_text":{"type":"password"}, "re_shkey_text":{"type":"password"},
"lsrc_ipaddr":{"type":"select"}, "uplink_man_en":{"type":"checkbox"},
"mac_addr_text":{"type":"text"}, "local_auth_type":{"type":"radio"}
};
for(key in f) {
vm = document.getElementsByName(key);
if(!vm[0]) continue;
switch(f[key]["type"]) {
case "select":
if(ret_ref) d["ref_"+key] = vm[0];
d[key] = vm[0].options[vm[0].selectedIndex].value;
break;
case "radio":
var i = 0;
while(i < vm.length && !vm[i].checked) {
i++;
}
d[key] = i;
if(ret_ref) d["ref_"+key] = vm;
break;
case "checkbox":
d[key] = vm[0].checked;
if(ret_ref) d["ref_"+key] = vm[0];
break;
case "input":
case "password":
default:
d[key] = vm[0].value;
if(ret_ref) d["ref_"+key] = vm[0];
break;
}
}
if($("input[type='text'][name='dgw_ipv6']").is(":visible") == false){
d.dgw_ipv6 = "";
}
if($("input[type='text'][name='dgw_ipaddr']").is(":visible") == false){
d.dgw_ipaddr = "";
}
return d;
}
this.onChangeIpDefGw = function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var radvm = document.getElementsByName("dgw_text");
var txtvm = document.getElementsByName("dgw_ipaddr")[0];
txtvm.disabled = radvm[0].checked;
if(radvm[0].checked) {
txtvm.value = "";
}
}
this.validate = function() {
var i=0, t=null, node=null, tmp="", d=this.collectData(true);
if(d["ref_dgw_text"][1].checked && $("input[type='radio'][name='dgw_text']").eq(1).is(":visible")!=false) {
if(d["dgw_ipaddr"].length == 0 || WebUtil.validateIP(d["dgw_ipaddr"])) {
SetupWizard.errmsg("Please enter a valid IP address.", d["ref_dgw_ipaddr"]);
d["ref_dgw_ipaddr"].select();
return false;
}
else {
var flag = false;
for(i=0; i<this.data["vlans"].length; i++) {
t = this.data["vlans"][i];
if(t["vlan_ipaddress"] == "" && t["vlan_netmask"] == "") continue;
flag = true;
var ipaddr = t["vlan_ipaddress"].split(".");
var netmask = t["vlan_netmask"].split(".");
var def_gw = d["dgw_ipaddr"].split(".");
for(var j=0; j<ipaddr.length; j++) {
var subIp = parseInt(ipaddr[j]);
var subNet = parseInt(netmask[j]);
var subGw    = parseInt(def_gw[j]);
if((subIp & subNet) != (subGw & subNet)) {
flag = false;
break;
}
}
if(flag) {
break;
}
}
if(!flag) {
SetupWizard.errmsg("Default gateway must be within one of the IP subnets.", d["ref_dgw_ipaddr"]);
d["ref_dgw_ipaddr"].select();
return false;
}
}
if(d["dgw_ipv6"]!=""){
if(d["dgw_ipv6"].length == 0 || (WebUtil.validateIPv6(d["dgw_ipv6"]))) {
SetupWizard.errmsg("Please enter a valid IPv6 address,", d["ref_dgw_ipv6"]);
d["ref_dgw_ipv6"].select();
return false;
}
if(d["dgw_ipv6"]!=""){
var ipv6GatewayAddWithoutSpace = d["dgw_ipv6"].replace(/\s+/g,"");
if(d["dgw_ipv6"].length!=ipv6GatewayAddWithoutSpace.length){
SetupWizard.errmsg("IPv6 gateway should not contain white spaces");
d["ref_dgw_ipv6"].select();
return false;
}
}
for(j=0; j<this.data["vlans"].length; j++) {
vt = this.data["vlans"][j];
var globalprefix = new Array();
if((vt["globalprefix1"] !="" || vt["globalprefix2"]!="" || vt["globalprefix3"]!="") && d["dgw_ipv6"]!="" ){
globalprefix.push(vt["globalprefix1"]);
globalprefix.push(vt["globalprefix2"]);
globalprefix.push(vt["globalprefix3"]);
}
for(var k=0;k<globalprefix.length;k++){
if(globalprefix[k]!=""){
var errMessage = WebUtil.compareIPv6Addr_IPv6Gateway(globalprefix[k],d["dgw_ipv6"]);
if(errMessage.length>0){
SetupWizard.errmsg(errMessage);
return false;
}
}
}
}
var same_network = false;
for(j=0; j<this.data["vlans"].length; j++) {
vt = this.data["vlans"][j];
var globalprefix = new Array();
if((vt["globalprefix1"] !="" || vt["globalprefix2"]!="" || vt["globalprefix3"]!="") && d["dgw_ipv6"]!="" ){
globalprefix.push(vt["globalprefix1"]);
globalprefix.push(vt["globalprefix2"]);
globalprefix.push(vt["globalprefix3"]);
}
for(var l=0;l<globalprefix.length;l++){
if(globalprefix[l]!=""){
var sarray = globalprefix[l].split("/");
str_ip = sarray[0].toUpperCase();
if(str_ip!="")
{
str_pref = sarray[1];
var str_gatewayip = d["dgw_ipv6"];
var num_pref = parseInt(str_pref);
var val_ip = WebUtil.expandIPv6Address(str_ip);
var str_bits_ip = WebUtil.getbits(val_ip);
var val_gatewayip = WebUtil.expandIPv6Address(str_gatewayip);
var str_bits_gateway = WebUtil.getbits(val_gatewayip);
if((str_bits_ip.slice(0,num_pref)).match((str_bits_gateway.slice(0,num_pref)))){
var host_str = str_bits_gateway.slice(num_pref,str_bits_gateway.length);
if(!host_str.match("1")){
SetupWizard.errmsg("Host part should not be zero in ("+d["dgw_ipv6"]+")");
return false;
}
same_network = true;
break;
}
}
}
}
}
if(same_network == true){
return true;
}else{
SetupWizard.errmsg("IP Address and Gateway: Does not belong to same network");
return false;
}
}
}
if(this.data["mode"] == "local") {
for(i=0; i<this.data["vlans"].length; i++) {
t = this.data["vlans"][i];
if(d["ipaddr_text"] == t["vlan_ipaddress"]) {
SetupWizard.errmsg("Master IP matches with VLAN "+t["vlan_id"]+" IP address", d["ref_ipaddr_text"]);
d["ref_ipaddr_text"].select();
return false;
}
}
if(d["ipaddr_text"].length == 0 || WebUtil.validateIP(d["ipaddr_text"])) {
SetupWizard.errmsg("Please enter a valid IP address");
d["ref_ipaddr_text"].select();
return false;
}
if (d["ref_local_auth_type"][0].checked && !WebUtil.validateMacAddress (d['mac_addr_text'])){
SetupWizard.errmsg("Please enter valid MAC address");
document.getElementsByName('mac_addr_text')[0].focus();
return false;
}
node = SetupWizard.getDataNode("sharedkey", SDModel.workflowNode);
tmp = node.getAttribute("size").split("-");
if(d["ref_local_auth_type"][1].checked){
if(d["shkey_text"].length == 0 || d["shkey_text"].length < parseInt(tmp[0]) ||
d["shkey_text"].length > parseInt(tmp[1])) {
SetupWizard.errmsg("Preshared keys should be between "+node.getAttribute("size")+" characters", d["ref_shkey_text"]);
d["ref_shkey_text"].select();
return false;
} else if(d["shkey_text"] != d["re_shkey_text"]) {
SetupWizard.errmsg("Shared keys do not match", d["ref_shkey_text"]);
d["ref_shkey_text"].select();
return false;
}
}
}
return true;
}
this.getRowIdx = function(in_str, s_key, tagname) {
var nvp=new Array(), r_id=0;
while((nvp = SetupWizard.getRowDataValue(r_id, tagname))) {
if(nvp[s_key] == in_str) return r_id;
else r_id++;
}
return -1;
}
this.updatesharedkeys = function(){
this.KeyTable.tablePlugin('disableEdit', true);
var tableData = SetupWizard.currPanelFunc.KeyTable.tablePlugin('getFullDataWithOptions');
var deletedRows = 0;
var nddest = null
for (var i = 0; i< tableData.length; i++) {
var status = tableData[i].options.status;
var idx = this.getRowIdx(tableData[i].data['localip'], "localip", "ipsec_keys");
if (status == 'new') {
var currIpData = [];
currIpData['localip'] = tableData[i].data['localip'];
currIpData['shrkey'] =  tableData[i].data['sharedkey'];
SetupWizard.setRowDataValue(idx, "ipsec_keys", currIpData);
} else if (status == 'deleted') {
var nd = SetupWizard.getRowData(idx, "ipsec_keys");
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(idx, "ipsec_keys");
} else {
nd.setAttribute("flag","delete");
}
}
}
}
this.updatemac = function (){
this.MacTable.tablePlugin('disableEdit', true);
var tableData = SetupWizard.currPanelFunc.MacTable.tablePlugin('getFullDataWithOptions');
var deletedRows = 0;
var nddest = null
for (var i = 0; i< tableData.length; i++) {
var status = tableData[i].options.status;
var idx = this.getRowIdx(tableData[i].data['mac_addr'], "mac_addr", "certs");
if (status == 'new') {
var currIpData = [];
currIpData['mac_addr'] = tableData[i].data['mac_addr'];
SetupWizard.setRowDataValue(idx, "certs", currIpData);
} else if (status == 'deleted') {
var nd = SetupWizard.getRowData(idx, "certs");
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(idx, "certs");
} else {
nd.setAttribute("flag","delete");
}
}
}
}
this.writeDataXML = function() {
var d = this.collectData();
SetupWizard.setDataValue("is_modified", ipsec_dirtyflag);
var certtype = document.getElementsByName('local_auth_type');
SetupWizard.setVlanPortChange("controller_ip",
SetupWizard.isSwIpaddrChanged(d["cip_text"], this.data["switch_ipaddr"]));
SetupWizard.setVlanPortChange("role",
SetupWizard.isSwRoleChanged(this.data["orig_mode"], this.data["mode"]));
if(d["cip_text"] == 'loopback')
SetupWizard.setDataValue("switch_ipaddr", d["cip_text"]);
else
SetupWizard.setDataValue("switch_ipaddr", "vlan "+d["cip_text"]);
if(document.getElementsByName('cip_text_ipv6')[0]){
var switchIpv6Val = document.getElementsByName('cip_text_ipv6')[0].value;
var extSwitchVlan = SetupWizard.getDataNode("switch_ipv6addr").hasChildNodes() ? SetupWizard.getDataNode("switch_ipv6addr").firstChild.nodeValue : "";
if(switchIpv6Val!=extSwitchVlan){
SetupWizard.setDataValue("switch_ipv6addr_new", switchIpv6Val);
}
if(switchIpv6Val == extSwitchVlan){
SetupWizard.setDataValue("switch_ipv6addr_new", "");
}
if($('[name="cip_text_ipv6"] option').length==1 && $('[name="cip_text_ipv6"]').eq(0)[0].value=='None'){
SetupWizard.setDataValue("switch_ipv6addr_new", "");
}
var newSwitchVlan = SetupWizard.getDataNode("switch_ipv6addr_new").hasChildNodes() ? SetupWizard.getDataNode("switch_ipv6addr_new").firstChild.nodeValue : "";
if(newSwitchVlan!=""){
SetupWizard.setVlanPortChange("controller_ipv6", SetupWizard.isSwIpaddrChanged(newSwitchVlan, extSwitchVlan));
}
if(newSwitchVlan==""){
SDModel.vp_changes["controller_ipv6_flags"] = false;
}
}
if(certtype && (certtype.length >0 ) && certtype[1].checked)
SetupWizard.setVlanPortChange("controller_src_ip", SetupWizard.isSwSrcIpChanged(d["lsrc_ipaddr"], this.data["local_vlanid"]));
else if (certtype && (certtype.length >0 ) && certtype[0].checked)
SetupWizard.setVlanPortChange("controller_src_ip", (WebUtil.trimString(d["mac_addr_text"]) != WebUtil.trimString(this.data["mac_addr"])));
if(d["dgw_text"] == 1 && $("input[type='radio'][name='dgw_text']").eq(1).is(":visible")!=false) {
if (this.data["def_gw"]=="dynamic" || this.data["def_gw"]!=d["dgw_ipaddr"]) {
if (this.data["dynamicdef_gw"] && this.data["dynamicdef_gw"].length>0 )
SetupWizard.setDataValue("def_gw", d["dgw_ipaddr"]+":"+this.data["dynamicdef_gw"]);
else
SetupWizard.setDataValue("def_gw", d["dgw_ipaddr"]);
}
if(d["dgw_ipv6"] !=""){
SetupWizard.setDataValue("dgw_ipv6", d["dgw_ipv6"]);
}
else{
var vlanIpAddrDataNode = SetupWizard.getDataNode('vlan_IpAddress');
var vlanIpAddrDataNodeLen = WebUtil.getChildNodes(vlanIpAddrDataNode).length;
for(var a=0;a<vlanIpAddrDataNodeLen;a++){
var existing_data_row = WebUtil.getChildNodes(vlanIpAddrDataNode)[a];
if(existing_data_row.nodeName == 'odgw_ipv6'){
existing_data_row.setAttribute("flag","update");
}
}
}
} else if(d["dgw_text"] == 0 && $("input[type='radio'][name='dgw_text']").eq(0).is(":visible")!=false){
if (this.data["def_gw"]!="dynamic") {
SetupWizard.setDataValue("def_gw", ":"+this.data["dynamicdef_gw"]);
SetupWizard.setDataValue("odef_gw", this.data["def_gw"]);
SetupWizard.setDataValue("dgw_ipv6", d["dgw_ipv6"]);
}
}
if (this.data["mode"] == "master"){
this.updatesharedkeys();
this.updatemac();
SetupWizard.setDataValue("cert_type", 'factory');
}else if(this.data["mode"] == "local") {
SetupWizard.setDataValue("local_vlanid", d["lsrc_ipaddr"]);
SetupWizard.setDataValue("masterip", d["ipaddr_text"]);
if (certtype && (certtype[1].checked && this.data["cert_type"] !="")){
SetupWizard.setDataValue("cert_type", "");
}
if(ipsec_dirtyflag == true && (d['local_auth_type'] == 1)) {
SetupWizard.setDataValue("sharedkey", d["shkey_text"]);
}
var certtypend = SetupWizard.getDataNode('cert_type');
var macnd = SetupWizard.getDataNode('mac_addr');
if(d['local_auth_type'] == 1 && certtypend.getAttribute("flag") == 'update'){
macnd.removeAttribute("flag");
SetupWizard.setDataValue("mac_addr", "");
}
if(d['local_auth_type']== 0) {
SetupWizard.setDataValue("mac_addr", d["mac_addr_text"]);
SetupWizard.setDataValue("cert_type", 'factory');
if(ipsec_dirtyflag)
SetupWizard.setDataValue('is_modified','false');
}
}
}
this.summary = function() {
this.getData();
var str = "", mval=this.getMenuData(new Array("summary_cip", "summary_dgw", "summary_mip"));
str += mval["summary_dgw"] + " ";
str += (this.data["def_gw"].length > 0) ? this.data["def_gw"] : "Dynamic";
str += "<br />";
if(this.data["mode"] == "local") {
str += mval["summary_mip"] + " ";
str += this.data["masterip"] + " <i>(for Local branch only)</i><br />";
}
return str;
}
}
