function escquote(s) {
if (s.match(/\s/g) || s.match(/\?/g)) {
s=s.replace(/\"/g, "\\\"");
s="\""+s+"\"";
}
return s;
}
function encodeText(s) {
return encodeURI(s).replace(/\'/g,"%27").replace(/\+/g, "%2B");
}
function decodeText(s) {
return decodeURI(s).replace(/%27/g, "'").replace(/%2B/g, "+");
}
function htmltext(s) {
return s.replace(/\"/g,"&quot;").replace(/\</g,"&lt;").replace(/\>/g,"&gt;");
}
function evdos() {
this.items = null;
this.init = function() {
if(this.items != null) return;
this.items = new Array();
var tmp = null;
var xDoc = WebUtil.execXml("/screens/wmsi/webui_sapmisc.xml");
var dataNode = (xDoc) ? xDoc.getElementsByTagName("modem") : null;
for(var i=0; i<dataNode.length; i++) {
tmp = new Array();
var wnode_c = WebUtil.getChildNodes(dataNode[i]);
for(var j=0; j<wnode_c.length; j++) {
tmp[wnode_c[j].tagName] = wnode_c[j].hasChildNodes() ? wnode_c[j].firstChild.nodeValue : "";
}
this.items.push(tmp);
}
}
this.getList = function() {
if(this.items == null) {
this.init();
}
return this.items;
}
this.getUniqueList = function(o) {
var arrDeviceType = new Array();
arrDeviceType["acm"] = "acm";
arrDeviceType["airprime"] = "airprime";
arrDeviceType["rndis"] = "rndis";
arrDeviceType["huawei-cdc"] = "huawei-cdc";
arrDeviceType["rndis-pantech-uml295"] = "rndis-pantech-uml295";
arrDeviceType["rndis-l800"] = "rndis-l800";
arrDeviceType["option-novatel-u620"] = "option-novatel-u620";
arrDeviceType["netgear-gobi"] = "netgear-gobi";
arrDeviceType["ether"] = "ether";
arrDeviceType["hso"] = "hso";
arrDeviceType["none"] = "none";
arrDeviceType["option"] = "option";
arrDeviceType["pantech-3g"] = "pantech-3g";
arrDeviceType["pantech-uml290"] = "pantech-uml290";
arrDeviceType["ptumlusbnet"] = "ptumlusbnet";
arrDeviceType["sierra-evdo"] = "sierra-evdo";
arrDeviceType["sierra-gsm"] = "sierra-gsm";
arrDeviceType["sierrausbnet"] = "sierrausbnet";
arrDeviceType["storage"] = "storage";
for(var i=0; i<o.length; i++) {
if(arrDeviceType[o[i]["device_type"]]) continue;
arrDeviceType[o[i]["device_type"]] = o[i]["device_type"];
}
return arrDeviceType;
}
this.infuseEvdoOtherOpt = function(id) {
var vm = document.getElementsByName(id)[0];
if(vm) {
vm.options[vm.options.length] = new Option("Other (Any)", "other_any", false);
}
}
this.chEvdoFieldsState = function(flag, inps) {
var div = document.getElementById("usbParams");
var field_mapping = {"ttyPath":"tty_path", "ttyControlPath":"tty_controlpath", "init_string":"init_string", "identifier":"identifier",
"dial_string":"dial_string", "evdo_types":"device_type",
"ppp_username":"ppp_username", "ppp_passwd":"ppp_passwd", "c_ppp_passwd":"ppp_passwd"};
var evdo_devicesObj = document.getElementsByName("evdo_devices")[0];
var usbmodeswitchObj = document.getElementsByName("usbmodeswitch")[0];
if(inps != null) {
evdo_devicesObj.disabled = flag;
WebUtil.enableTextField(evdo_devicesObj, flag);
}
usbmodeswitchObj.disabled = flag;
WebUtil.enableTextField(usbmodeswitchObj, flag);
var sel_device = evdo_devicesObj.options[evdo_devicesObj.selectedIndex].text;
var sapObj = null;
for(var i=0; i<this.items.length; i++) {
if(sel_device == (this.items[i].model + " (" + this.items[i].carrier + ")")) {
sapObj = this.items[i];
break;
}
}
for(var key in field_mapping) {
var vm = document.getElementsByName(key)[0];
if(vm) {
if(key == "ttyControlPath") {
vm.disabled = flag;
WebUtil.enableTextField(vm, flag);
continue;
}
if(vm.type == "text" || vm.type == "password") {
if(sapObj != null)
vm.value = eval("sapObj" + "." + field_mapping[key]);
else
vm.value = "";
} else if(vm.type == "select" || vm.type == "select-one") {
if(sapObj != null)
vm.value = eval("sapObj" + "." + field_mapping[key]);
}
vm.disabled = flag;
WebUtil.enableTextField(vm, flag);
}
}
return;
}
this.onChangeDev = function(f) {
var opts = f.options;
var val = opts[f.selectedIndex].value;
var flag = (val.match("other_any")) ? true : false;
this.chEvdoFieldsState(flag);
}
this.getSelectedIx = function(vm, str) {
if(vm == null || str == null) return 0;
for(var i=0; i<vm.options.length; i++) {
if(vm.options[i].value == str)
return i;
}
return -1;
}
this.getSelectedIxByDevType = function(vm, str) {
var index_for_other;
for(var i=0; i<vm.options.length; i++) {
if(vm.options[i].value == "other_any")
index_for_other = i;
if(vm.options[i].value == str)
return i;
}
if(str != "any")
return index_for_other;
else
return -1;
}
this.chUsbSetting = function() {
var usbSetting = document.getElementsByName("chkUSBParam")[0];
var ed = document.getElementsByName("evdo_devices")[0];
var ved = ed.options[ed.selectedIndex].value;
var vm = document.getElementsByName("cellular_priority")[0];
WebUtil.enableTextField(vm, usbSetting.checked);
vm = document.getElementsByName("ethernet_priority")[0];
WebUtil.enableTextField(vm, usbSetting.checked);
var ep = document.getElementsByName("evdo_preference")[0];
WebUtil.enableTextField(ep, usbSetting.checked);
if(usbSetting.checked && !ved.match("other_any")) {
ed.disabled = false;
WebUtil.enableTextField(ed);
} else {
}
}
this.popEvdoVals = function() {
var ap_obj = "ApProvision.apparams";
var field_mapping = {"ttyPath":"usbttypath", "ttyControlPath":"usbttycontrolpath", "init_string":"usbinitstring", "identifier":"usbdevidentifier",
"dial_string":"usbdialstring", "ppp_username":"usbusername",
"ppp_passwd":"usbpasswd", "c_ppp_passwd":"usbpasswd"};
for(var key in field_mapping) {
var d = eval(ap_obj + "." + field_mapping[key]);
var vm = document.getElementsByName(key)[0];
if(vm) {
vm.value = d;
}
}
}
this.initLoad = function() {
var ed = document.getElementsByName("evdo_devices")[0];
var et = document.getElementsByName("evdo_types")[0];
var chkUsbParam = document.getElementsByName("chkUSBParam")[0];
if(!ed || !et) return;
WebUtil.sortOptions(ed);
WebUtil.sortOptions(et);
this.infuseEvdoOtherOpt("evdo_devices");
var edix = this.getSelectedIxByDevType(ed, ApProvision.apparams.usbdevicetype);
var etix = this.getSelectedIx(et, ApProvision.apparams.usbdevicetype);
et.selectedIndex = (etix >= 0) ? etix : 0;
ed.selectedIndex = (edix >= 0) ? edix : 0;
this.onChangeDev(document.getElementsByName("evdo_devices")[0]);
if(ApProvision.apparams.usbdevicetype == "none")
chkUsbParam.checked = false;
else
chkUsbParam.checked = true;
this.popEvdoVals();
}
}
function dot1xAPs() {
this.ID = "dot1x_AP";
this._spacer = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
this._apparams = null;
this.setParams = function(apparams) {
if(this._apparams == null) {
this._apparams = {
"dot1xusername":apparams.dot1xusername,
"dot1xpasswd":apparams.dot1xpasswd,
"dot1xconfpasswd":apparams.dot1xpasswd
}
}
return;
}
this.show = function(apparams) {
var _enable = apparams.dot1xusername.length>0 && apparams.dot1xpasswd.length>0 ? true : false;
this.setParams(apparams);
var str = "";
str = "<tr><td nowrap class='labelcell' colspan='4'>";
str += "<input type='checkbox' class='radiocheckbox' ";
str += "onClick='ApProvision.dot1x_ap.onDot1xClicked()' name='dot1xmethod' ";
str += _enable ? "checked" : "";
str += " />802.1x Parameters using PEAP";
str += "</td></tr>";
str += "<tr><td width='25%' nowrap class='labelcell'>";
str += this._spacer + "User Name</td>";
str += "<td nowrap colspan='3'>";
str += "<input type='text' name='dot1xusername' value='' ";
str += "onChange=\"WebUtil.clearPassword('dot1xpasswd', 'dot1xconfpasswd')\" ";
str += "/>";
str += "</td></tr>";
str += "<tr><td width='25%' nowrap class='labelcell'>";
str += this._spacer + "Password</td>";
str += "<td nowrap>";
str += "<input type='password' name='dot1xpasswd' value='' ";
str += "onChange='WebUtil.clearPassword(\"\", \"dot1xconfpasswd\")' ";
str += "/>";
str += "</td><td nowrap class='labelcell'>Confirm Password";
str += "</td><td nowrap>";
str += "<input type='password' name='dot1xconfpasswd' value='' />";
str += "</td></tr>";
return str;
}
this.onDot1xClicked = function() {
var _i=0, _fields = ['dot1xusername', 'dot1xpasswd', 'dot1xconfpasswd'];
var _chkbox = document.getElementsByName("dot1xmethod")[0];
for(_i=0; _i<_fields.length; _i++) {
var _tmp = document.getElementsByName(_fields[_i])[0] || null;
if(_tmp == null) continue;
_tmp.value = _chkbox.checked ? this._apparams[_fields[_i]] : "";
WebUtil.enableTextField(_tmp, _chkbox.checked);
}
}
this.validate = function() {
var _chkbox   = document.getElementsByName("dot1xmethod")[0];
var _username = document.getElementsByName("dot1xusername")[0] || null;
var _passwd   = document.getElementsByName("dot1xpasswd")[0] || null;
var _cpasswd  = document.getElementsByName("dot1xconfpasswd")[0] || null;
if(_username == null || _passwd == null || _cpasswd == null) {
return true;
} else if(_chkbox.checked == false) {
return true;
}
if(_username.value.length == 0) {
alert("802.1x User Name cannot be empty");
_username.select();
return false;
} else if(_passwd.value.length == 0 || _cpasswd.value.length == 0) {
alert("802.1x Password cannot be empty");
if(_passwd.value.length == 0) {
_passwd.select();
} else if(_cpasswd.value.length == 0) {
_cpasswd.select();
}
return false;
} else if(_passwd.value != _cpasswd.value) {
alert("802.1x Password do not match");
_passwd.select();
return false;
}
return true;
}
this.buildCommand = function(isView) {
var _i=0, _fields = ['dot1xusername', 'dot1xpasswd'];
var _commands = {
"dot1xusername":"apdot1x-username",
"dot1xpasswd":"apdot1x-passwd"
}
if(this.validate() == false) {
return null;
}
var _cmd = [], _chkbox = document.getElementsByName("dot1xmethod")[0];
for(_i=0; _i<_fields.length; _i++) {
var _tmp = document.getElementsByName(_fields[_i])[0] || null;
if(_tmp == null) continue;
if(_chkbox.checked == true) {
if(_tmp.value != this._apparams[_fields[_i]]) {
_cmd.push("provision-ap "+_commands[_fields[_i]]+" \""+WebUtil.fixpasswdCMD(_tmp.value)+"\"");
}
} else {
if(this._apparams[_fields[_i]] != "") {
_cmd.push("provision-ap no "+_commands[_fields[_i]]);
}
}
}
return _cmd;
}
}
function trackSelectedAps() {
this.ap_list = new Array();
this.key_idx = -1;
this.ins_data = function(o) {
if(o.length == 0) {
return;
}
for(var i=0; i<o.length; i++) {
var key = o[i].macaddr;
if(!this.ap_list[key])
this.ap_list[key] = {"chkbox":null};
}
}
this.upd_data = function(key, chkbox_obj) {
if(this.ap_list[key]) {
this.ap_list[key]["chkbox"] = chkbox_obj.checked;
}
}
this.cp_sel_chkbox = function(o) {
var key="";
for(var i=0; i<o.length; i++) {
if(this.ap_list[o[i].macaddr]["chkbox"] != null)
o[i].is_checked = this.ap_list[o[i].macaddr]["chkbox"];
else
o[i].is_checked = false;
}
return o;
}
this.reset_sel = function() {
this.ap_list = new Array();
}
this.get_key_idx = function(tds, t_column) {
if(this.key_idx == -1) {
for(var i=0,j=0; i<t_column.length; i+=2,j++) {
if(t_column[i] == "wired-mac") {
this.key_idx = j;
break;
}
}
}
return this.key_idx;
}
this.highlightRows = function(chkboxes) {
for(var i=0; i<chkboxes.length; i++) {
var r = JsxwTableHelper.getTR(chkboxes[i]);
if(r) {
r.className = chkboxes[i].checked ? " row-selected" : r.className;
}
}
}
}
function ApProvision() {
this.summaryTable = new Array();
this.aplist = new Array();
this.bldgInfo = new Array();
this.reprovlist = new Array();
this.apparams = null;
this.prevselect = null;
this.ap_nam = "";
this.aptype = "";
this.psn = "";
this.pnm = "";
this.bReProvision = false;
this.bUnProvisioned = false;
this.duplicates= false;
this.totalClients = 0;
this.useadp =  -1;
this.refresher = null;
this.aplist_refresher = null;
this.secFlag = new Object();
this.secFlag.ikepsk = false;
this.secFlag.pappasswd = false;
this.secFlag.pppoe = false;
this.isAuthMethodOk = false;
this.apFlags="";
ArciHelper.getBasicInfo();
this.isMeshApLicensed = WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_MESH_AP);
this.pageSize = 10;
this.start = 0;
this.pageSizes = new Array(5, 10, 25, 50, 100);
this.lastSelectedRow = null;
this.locn = "";
this.ip = "";
this.dlocn= new Array();
this.status= "up";
this.pc_Aps = new trackSelectedAps();
this.sorter1 = new SrchRsltTblI();
this.sorter1.sc = new Array("apname", "asc", "apgroup", "asc", "ipaddr", "asc",
"ap-type", "asc", "wired-mac", "asc", "serial-num", "asc", "flags", "asc", "status", "asc");
var c =
"<INPUT type=\"checkbox\" class='radiocheckbox' name='checkall' onClick='ApProvision.selectAll(this)' />";
if(oem_shortname.toLowerCase() == 'dell'){
this.sorter1.columns = new Array("check", c, "apname", "AP Name", "apgroup", "AP Group",
"ipaddr", "AP IP", "ap-type", "AP Type", "wired-mac",
"AP MAC Address", "serial-num", "AP Serial Number", "service-tag" , "AP Service Tag" ,"flags", "Flags", "status", "Status");
} else {
this.sorter1.columns = new Array("check", c, "apname", "AP Name", "apgroup", "AP Group",
"ipaddr", "AP IP", "ap-type", "AP Type", "wired-mac",
"AP MAC Address", "serial-num", "AP Serial Number", "flags", "Flags", "status", "Status");
}
this.sorter1.groupBy = null;
this.sorter1.groupBys = null;
this.sorter1.listener = "ApProvision";
this.sorter1.formatter = new APRebootFormatter();
this.sorter1.bValid = true;
this.hostipdesc =
"IP Address of the WLAN "+WebUtil.switchKeyword.toLowerCase()+" from which the AP should obtain its software image.";
this.hostnamedesc =
"DNS name of the WLAN "+WebUtil.switchKeyword.toLowerCase()+" from which the AP should obtain its software image. This field must have a valid entry to ensure successful provisioning.";
this.masdesc =
"IP Address/DNS name of the WLAN "+WebUtil.switchKeyword.toLowerCase()+" from which the AP should obtain its configuration. This field is optional in a single "+WebUtil.switchKeyword.toLowerCase()+" deployment as the AP will obtain its configuration from the designated host switch.";
this.cancelCallback="";
this.srnolist=null;
this.selaplist=null;
this.bInsertIntoDB = false;
this.evdo_dev = new evdos();
this.evdo_dev.getList();
this.dot1x_ap = new dot1xAPs();
this.esc_dot = function(is) {
if(is && is.length) {
var os = is.replace(/\./g, "\\\.");
return os;
}
return "";
}
this.gotoPage = function(start)
{
if (start < 0 || !isFinite(start))
{
start = this.start;
if (start < 0 || !isFinite(start))
start = 0;
}
this.start = start;
var t = document.getElementById("ap-search-result-table");
JsxwTableHelper.init(t);
var pageSize = parseInt(t._o_iget("page-size"));
if (!isFinite(pageSize))
pageSize = 10;
if (pageSize != this.pageSize)
{
this.pageSize = pageSize;
this.start = 0;
document.getElementsByName(".input.page-size")[0].value =
pageSize;
this.reprovlist = ApReboot.getAllAps(this.locn, this.ip,
this.start, this.pageSize, this.bUnProvisioned,
this.sorter1, this.status, this.apname);
this.populateAps();
return ;
}
this.start = Math.floor(this.start / this.pageSize) * this.pageSize;
this.reprovlist = ApReboot.getAllAps(this.locn, this.ip, this.start,
this.pageSize, this.bUnProvisioned, this.sorter1, this.status, this.apname);
this.populateAps();
return true;
}
this.getPageSize = function()
{
return this.pageSize;
}
this.toggleSort = function(name)
{
SrchH.scToggleII(this.sorter1.sc, this.sorter1.groupBy, name);
this.gotoPage();
}
this.clearApList = function(warn)
{
var warn_msg =
"This will remove All APs from the provisioning list. Do you want to continue?";
if (!warn || confirm(warn_msg))
{
var cmd = "?clear provisioning-ap-list";
var dr = WebUtil.execXml(WebUtil.execCommandContextXml + cmd );
if (warn)
this.refreshAPList(this.bReProvision);
}
}
this.rebootAPs = function()
{
if (this.aplist.length)
{
for (var i = 0; i < this.aplist.length; i++)
{
var dr = WebUtil.execXml(WebUtil.execCommandContextXml
+ "?apboot ip-addr " + this.aplist[i]["Current IP"]);
if (dr)
{
var mr = WebUtil.getResult(dr);
if (WebUtil.isError(mr))
{
alert("Error programming AP: "
+WebUtil.isError(mr));
return false;
}
}
}
this.aptype = "";
}
return true;
}
this.releasePorts = function()
{
if (!this.rebootAPs())
return;
var card = parseInt(this.prevselect[0].split("/")[0]);
var cmnd = "program-ap no port-range " + this.prevselect[0];
if (this.prevselect.length == 2)
{
var highport = parseInt(this.prevselect[1].split("/")[1]);
cmnd += "-" + highport;
}
var dr = WebUtil.execXml(WebUtil.execCommandContextXml +
"?program-ap disable");
var dr = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmnd)
;
var mr = null;
if (dr != null)
mr = WebUtil.getResult(dr);
if (WebUtil.isError(mr))
{
alert("Error programming AP: " + WebUtil.isError(dataNode));
return ;
}
WebUtil.execXml(WebUtil.execCommandContextXml +
"?clear provisioning-ap-list");
this.clearAPParams();
}
this.endReProgram = function(bReProvision)
{
if (!this.configure(bReProvision))
return;
if (null != this.refresher)
clearTimeout(this.refresher);
if (this.aplist_refresher)
clearTimeout(this.aplist_refresher);
if (this.aplist==null || this.aplist.length==0 )
return ;
this.clearApList();
this.clearAPParams();
this.pc_Aps.reset_sel();
this.secFlag.ikepsk = false;
this.secFlag.pappasswd = false;
this.secFlag.pppoe = false;
this.reProvision(false, this.bUnProvisioned);
}
this.setIPOption = function(bDisable)
{
var b = document.getElementsByName('ipaddr')[0];
WebUtil.enableTextField(b, !bDisable);
if (bDisable)
b.value = "";
var b = document.getElementsByName('netmask')[0];
WebUtil.enableTextField(b, !bDisable);
if (bDisable)
b.value = "";
var b = document.getElementsByName('gatewayip')[0];
WebUtil.enableTextField(b, !bDisable);
if (bDisable)
b.value = "";
var b = document.getElementsByName('dnsip')[0];
WebUtil.enableTextField(b, !bDisable);
if (bDisable)
b.value = "";
var b = document.getElementsByName('domain')[0];
WebUtil.enableTextField(b, !bDisable);
if (bDisable)
b.value = "";
b = document.getElementsByName('ipaddrV6')[0];
WebUtil.enableTextField(b, !bDisable);
if (bDisable) b.value = "";
b = document.getElementsByName('gatewayipV6')[0];
WebUtil.enableTextField(b, !bDisable);
if (bDisable) b.value = "";
b = document.getElementsByName('dnsipV6')[0];
WebUtil.enableTextField(b, !bDisable);
if (bDisable) b.value = "";
}
this.reflectDataTftpServer = function(val)
{
document.getElementsByName('hostip')[0].value = val;
}
this.setADPOption = function(val)
{
this.useadp = val;
var b = document.getElementsByName('masterip')[0];
WebUtil.enableTextField(b, (1 == val));
if (b.disabled)
b.value = "";
var b = document.getElementsByName('hostip')[0];
WebUtil.enableTextField(b, (1 == val));
if (b.disabled)
b.value = "";
var b = document.getElementsByName('masterip')[1];
WebUtil.enableTextField(b, (2 == val));
if (b.disabled)
b.value = "";
var b = document.getElementsByName('hostname')[0];
WebUtil.enableTextField(b, (2 == val));
if (b.disabled)
b.value = "";
else
b.value = this.apparams.servername;
}
this.setDflag = function(type) {
if(type == "ipsec") {
this.secFlag.ikepsk = true;
WebUtil.clearPassword("", "confikepsk");
} else if(type == "pappasswd") {
this.secFlag.pappasswd = true;
WebUtil.clearPassword("", "confpasswd");
} else if(type == "pppoe") {
this.secFlag.pppoe = true;
WebUtil.clearPassword("", "pppoeconfpasswd");
}
}
this.checkSpaceDblQuote = function(input) {
var flag = false;
var testval = JsspCore.trim(input);
var whitespace = new RegExp("[\ ]+");
var dblQuote = new RegExp(/[\\\"]+/g);
var backSlash = new RegExp(/\\/);
if(testval && (testval.match(whitespace) != null || testval.match(dblQuote))) {
var testQ = testval.match(dblQuote);
if(testQ) {
for(var i=0; i<testQ.length; i++) {
if(testQ[i].match(backSlash) == null) {
flag = true;
break;
}
}
}
}
return flag;
}
this.buildCommands = function(toView) {
if (this.aplist_refresher)
clearTimeout(this.aplist_refresher);
var a_ext_ant = false;
var g_ext_ant = false;
var a_ant_sel = "both";
var g_ant_sel = "both";
var allsametype = true;
var cmds = new Array();
var tmpObj=document.getElementsByName('apgroup')[0];
var apgroup;
for(var i=0;i<tmpObj.length;i++) {
if(tmpObj[i].selected==true) {
apgroup=tmpObj[i].text;
break;
}
}
var masterip = document.getElementsByName('masterip')[0].value;
var masterip_h = document.getElementsByName('masterip')[1].value;
var hostip = document.getElementsByName('hostip')[0].value;
var hostname = document.getElementsByName('hostname')[0].value;
var isOutdoorAp = (WebUtil.ap_environment(WebUtil.ap_internal_model(this.apparams.aptype)) == "outdoor");
var adpOption   = document.getElementsByName("adpoption");
var selectedAPs = new Array();
for (var inti = 0; inti < this.aplist.length; inti++) {
selectedAPs[selectedAPs.length] = this.aplist[inti]["Current IP"];
if ("" == this.aptype) {
this.aptype = this.aplist[inti]["AP Type"];
this.aptype = WebUtil.getApInternal(this.aptype);
}
}
cmds[cmds.length] = "provision-ap copy-provisioning-params ap-name "+"\""+ encodeText(WebUtil.decodeUiValue(this.aplist[0]["AP Name"])) +"\"";
if (0 == selectedAPs.length) {
alert("Please select an AP to program");
return null;
}
var v = document.getElementsByName('again5')[0];
if (v) {
var again5 = v.value;
} else {
var again5 = "";
}
v = document.getElementsByName('again2')[0];
if (v) {
var again2 = v.value;
} else {
var again2 = "";
}
var optionGlobalUserObj = document.getElementsByName('optionGlobalUser');
if (((this.aptype == "") || (WebUtil.ap_local_image(this.aptype)))) {
if(optionGlobalUserObj && optionGlobalUserObj[0].checked) {
v = document.getElementsByName('ikepsk')[0];
if (v) {
var ikepsk = document.getElementsByName('ikepsk')[0].value;
} else {
var ikepsk = "";
}
v = document.getElementsByName('passwd')[0];
if (v) {
var passwd = document.getElementsByName('passwd')[0].value;
}
else {
var passwd = "";
}
v = document.getElementsByName('uname')[0];
if (v) {
var uname = document.getElementsByName('uname')[0].value;
} else {
var uname = "";
}
v = document.getElementsByName('confpasswd')[0];
if (v)
{
var confpasswd = document.getElementsByName('confpasswd')[0].value;
} else {
var confpasswd = "";
}
v = document.getElementsByName('confikepsk')[0];
if (v) {
var confikepsk = document.getElementsByName('confikepsk')[0].value;
} else {
var confikepsk = "";
}
if(ApProvision.validateIKEPSK_ifEntered() == 'notmatched'){
alert("Please enter valid Hex characters");
document.getElementsByName('ikepsk')[0].focus();
return null;
}
if (ApProvision.validateIKEPSK_ifEntered() == false) {
alert("Not all IPSec parameters are set; please set the remaining parameters");
return null;
}
}
}
if ((this.aptype == "") || WebUtil.ap_local_image(this.aptype)) {
v = document.getElementsByName('pppoesname')[0];
if (v) {
var pppoesname = document.getElementsByName('pppoesname')[0].value;
} else {
var pppoesname = "";
}
v = document.getElementsByName('pppoeuname')[0];
if (v) {
var pppoeuname = document.getElementsByName('pppoeuname')[0].value;
} else {
var pppoeuname = "";
}
v = document.getElementsByName('pppoepasswd')[0];
if (v) {
var pppoepasswd = document.getElementsByName('pppoepasswd')[0].value;
} else {
var pppoepasswd = "";
}
v = document.getElementsByName('pppoeconfpasswd')[0];
if (v) {
var pppoeconfpasswd = document.getElementsByName('pppoeconfpasswd')[0].value;
} else {
var pppoeconfpasswd = "";
}
v = document.getElementsByName('pppoechapsecret')[0];
if (v) {
var pppoechapsecret = document.getElementsByName('pppoechapsecret')[0].value;
} else {
var pppoechapsecret = "";
}
v = document.getElementsByName('pppoechapsecretconfirm')[0];
if (v) {
var pppoechapsecretconfirm = document.getElementsByName('pppoechapsecretconfirm')[0].value;
} else {
var pppoechapsecretconfirm = "";
}
if(pppoesname != "") {
if(pppoeuname == "" && pppoepasswd == "" && pppoeconfpasswd == "" && pppoechapsecret == "") {
alert("Not all PPPoE parameters are set; please set the remaining parameters");
return null;
}
}
if ((pppoeuname != "" && (pppoepasswd == "" && pppoechapsecret == "")) ||(pppoepasswd != "" && pppoeuname == ""))
{
alert("Not all PPPoE parameters are set; please set the remaining parameters");
return null;
}
}
if (document.getElementsByName('sch_mode_radio0')[0].checked &&
this.apparams.sch_mode_radio0.match('0')) {
cmds[cmds.length] = "provision-ap sch-mode-radio-0";
} else if (!document.getElementsByName('sch_mode_radio0')[0].checked && this.apparams.sch_mode_radio0.match('1')) {
cmds[cmds.length] = "provision-ap no sch-mode-radio-0";
}
if (document.getElementsByName('sch_mode_radio1')[0].checked &&
this.apparams.sch_mode_radio1.match('0')) {
cmds[cmds.length] = "provision-ap sch-mode-radio-1";
} else if (!document.getElementsByName('sch_mode_radio1')[0].checked && this.apparams.sch_mode_radio1.match('1')) {
cmds[cmds.length] = "provision-ap no sch-mode-radio-1";
}
if(WebUtil.ap_num_usbs(this.aptype)) {
var usbinitstring="", usbdevidentifier="", usbdialstring="", usbdevtype="",
usbusername="", usbpasswd="", c_usb_passwd="", usbttypath="", usbttycontrolpath="";
var field_mapping = {"usbttypath":"ttyPath", "usbttycontrolpath":"ttyControlPath", "usbinitstring":"init_string", "usbdevidentifier":"identifier",
"usbdialstring":"dial_string", "usbdevtype":"evdo_types",
"usbusername":"ppp_username", "usbpasswd":"ppp_passwd",
"c_usb_passwd":"c_ppp_passwd"};
for(var evdo_key in field_mapping) {
v = document.getElementsByName(field_mapping[evdo_key])[0];
var str = evdo_key+"=";
str += (v && v.value.length) ? "\""+v.value+"\"" : "\"\"";
str += ";";
eval(str);
}
var USBParam = document.getElementsByName('chkUSBParam');
if(USBParam[0].checked)
{
var chosen="";
var rAP=document.getElementsByName("remote_ap");
for (var i = 0; i <rAP.length; i++) {
if (rAP[i].checked) {
chosen = rAP[i].value;
}
}
var authMethods=document.getElementsByName("authMethod");
if (ApProvision.validateIKEPSKApplicable() == false) {
if((chosen == "remote" && authMethods[1].checked != true)||(chosen != "remote")) {
alert("IPSec parameters are also required for USB settings; please set the IPSec parameters");
return null;
}
}
}
}
if(WebUtil.ap_external_antenna_only(this.aptype, "")) {
var extPolar5Radio = document.getElementsByName("extPolar5Radio");
var extPolar2_4Radio = document.getElementsByName("extPolar2_4Radio");
if(extPolar5Radio[0].checked){
cmds[cmds.length] = "provision-ap a-ant-pol 0";
}  else if(extPolar5Radio[1].checked) {
cmds[cmds.length] = "provision-ap a-ant-pol 1"
}
if(extPolar2_4Radio[0].checked){
cmds[cmds.length] = "provision-ap g-ant-pol 0";
}  else if(extPolar2_4Radio[1].checked) {
cmds[cmds.length] = "provision-ap g-ant-pol 1"
}
if ((this.aptype != "") &&
WebUtil.ap_external_antenna_only(this.aptype, "A")) {
a_ext_ant = true;
} else if ((this.aptype == "") ||
WebUtil.ap_optional_external_antenna(this.aptype, "A")) {
var opt = document.getElementsByName('extantoption')[0];
if (opt.checked) {
a_ext_ant = true;
}
}
}
if ((this.aptype != "") &&
WebUtil.ap_external_antenna_only(this.aptype, "G")) {
g_ext_ant = true;
} else if ((this.aptype == "") ||
WebUtil.ap_optional_external_antenna(this.aptype, "G")) {
var opt = document.getElementsByName('extantoption')[0];
if (opt.checked) {
g_ext_ant = true;
}
}
if (a_ext_ant && WebUtil.ap_diversity(this.aptype, "A")) {
var opt = document.getElementsByName('auto_a_option')[0];
if (opt.checked) {
a_ant_sel = "both";
}
opt = document.getElementsByName('left_a_option')[0];
if (opt.checked) {
a_ant_sel = "1";
}
opt = document.getElementsByName('right_a_option')[0];
if (opt.checked) {
a_ant_sel = "2";
}
}
if (g_ext_ant && WebUtil.ap_diversity(this.aptype, "G")) {
var opt = document.getElementsByName('auto_g_option')[0];
if (opt.checked) {
g_ant_sel = "both";
}
opt = document.getElementsByName('left_g_option')[0];
if (opt.checked) {
g_ant_sel = "1";
}
opt = document.getElementsByName('right_g_option')[0];
if (opt.checked) {
g_ant_sel = "2";
}
}
var ipopt = document.getElementsByName('ipoption');
if (this.useadp && masterip == '' && '' == hostname){
alert("Invalid Configuration: Please configure either Master "+WebUtil.switchKeyword+" IP Address or Host "+WebUtil.switchKeyword+" Name");
return null ;
}
cmds[cmds.length] = "provision-ap installation "+ this.apparams.installmode;
var uplinkvlan = document.getElementsByName('uplinkvlan')[0].value;
var uVlanVal = parseInt(uplinkvlan) ;
if(("" == uplinkvlan) || uplinkvlan != uVlanVal || uVlanVal < 0 || uVlanVal > 4095){
alert("Uplink Vlan value should be between 0 and 4095");
document.getElementsByName('uplinkvlan')[0].select();
return null;
}
if(this.apparams.uplinkVlan != uVlanVal)
cmds[cmds.length] = "provision-ap uplink-vlan " + uVlanVal;
if (ipopt[1].checked || (this.apparams.bUseDHCP && !ipopt[0].checked) || (!this.apparams.bUseDHCP && ipopt[0].checked)) {
var ipaddr = document.getElementsByName('ipaddr')[0].value;
var netmask = document.getElementsByName('netmask')[0].value;
var gatewayip = document.getElementsByName('gatewayip')[0].value;
var dnsip = document.getElementsByName('dnsip')[0].value;
var domain = document.getElementsByName('domain')[0].value;
var ipaddrV6 = document.getElementsByName('ipaddrV6')[0].value;
var gatewayipV6 = document.getElementsByName('gatewayipV6')[0].value;
var dnsipV6 = document.getElementsByName('dnsipV6')[0].value;
if (ipopt[1].checked) {
if ('' == ipaddrV6 && '' == ipaddr) {
alert("Please provide either V6 or V4 IP address");
return null;
}
if ('' != ipaddr) {
if ('' == gatewayip) {
alert("Please provide valid V4 Gateway IP Address");
return null;
}
if ('' == netmask) {
alert("Please provide valid Subnet Mask");
return null;
}
}
}
if ('' == ipaddr && "" != this.apparams.ipaddr) {
cmds[cmds.length] = "provision-ap no ipaddr";
} else {
if (0 < ipaddr.length && '' != ipaddr ) {
var flag = "";
if ((flag = WebUtil.validateIP(ipaddr)) != "") {
alert("IP Address not valid");
return null;
}
if (selectedAPs.length > 1){
alert("IP Address can be configured only for a single AP");
return null;
}
cmds[cmds.length] = "provision-ap ipaddr " + ipaddr;
}
}
if ('' == ipaddrV6 && "" != this.apparams.ipaddrV6) {
cmds[cmds.length] = "provision-ap no ip6addr";
cmds[cmds.length] = "provision-ap no ip6prefix";
} else {
if (0 < ipaddrV6.length && '' != ipaddrV6 ) {
var splitipv6 = ipaddrV6.split("/");
var flag = "";
if ((flag = WebUtil.validateIP(splitipv6[0], "v6")) != "") {
alert("IPv6 Address not valid");
return null;
}
if(splitipv6[1]) {
var prefixlen = splitipv6[1];
if(prefixlen <= 0 || prefixlen > 128 || Math.ceil(prefixlen)!= prefixlen) {
alert("Enter a valid IPv6 Address/Prefix-length");
return null;
}
}
if (selectedAPs.length > 1){
alert("IP Address can be configured only for a single AP");
return null;
}
cmds[cmds.length] = "provision-ap ip6addr " + splitipv6[0];
if(splitipv6[1])
cmds[cmds.length] = "provision-ap ip6prefix " + splitipv6[1];
}
}
if ('' == netmask && "" != this.apparams.netmask) {
cmds[cmds.length] = "provision-ap no netmask";
} else {
if (0 < netmask.length && '' != netmask ) {
var flag = "";
if ((flag = WebUtil.validateIP(netmask)) != "") {
alert("Netmask not valid");
return null;
}
cmds[cmds.length] = "provision-ap netmask " + netmask;
}
}
if ('' == gatewayip && "" != this.apparams.gateway) {
cmds[cmds.length] = "provision-ap no gateway";
} else {
if (0 < gatewayip.length && '' != gatewayip ) {
var flag = "";
if ((flag = WebUtil.validateIP(gatewayip)) != "") {
alert("Gateway IP Address not valid");
return null;
}
cmds[cmds.length] = "provision-ap gateway " + gatewayip;
}
}
if ('' == gatewayipV6 && "" != this.apparams.gatewayV6) {
cmds[cmds.length] = "provision-ap no gateway6";
} else {
if (0 < gatewayipV6.length && '' != gatewayipV6) {
var flag = "";
if ((flag = WebUtil.validateIP(gatewayipV6, "v6")) != "") {
alert("Gateway IPv6 Address not valid");
return null;
}
cmds[cmds.length] = "provision-ap gateway6 " + gatewayipV6;
}
}
if (2 == this.useadp && ipopt[1].checked) {
if(('' == dnsip || '' == domain)&&('' == dnsipV6 && '' == domain)){
alert("DNS Server IP and Domain Name required!!");
return null;
}
if(('' == dnsip && '' == domain)&&('' == dnsipV6 || '' == domain)){
alert("DNS Server IPv6 and Domain Name required!!");
return null;
}
}
if ('' == dnsip && "" != this.apparams.dns) {
cmds[cmds.length] = "provision-ap no dns-server-ip";
} else {
if (0 < dnsip.length && '' != dnsip ) {
var flag = "";
if ((flag = WebUtil.validateIP(dnsip)) != "") {
alert("DNS IP Address not valid");
return null;
}
cmds[cmds.length] = "provision-ap dns-server-ip " + dnsip;
}
}
if ('' == dnsipV6 && "" != this.apparams.dnsV6) {
cmds[cmds.length] = "provision-ap no dns-server-ip6";
} else {
if (0 < dnsipV6.length && '' != dnsipV6 ) {
var flag = "";
if ((flag = WebUtil.validateIP(dnsipV6, "v6")) != "") {
alert("DNS IPv6 Address not valid");
return null;
}
cmds[cmds.length] = "provision-ap dns-server-ip6 " + dnsipV6;
}
}
if ('' == domain && "" != this.apparams.domain) {
cmds[cmds.length] = "provision-ap no domain-name";
} else {
if (0 < domain.length && '' != domain ) {
cmds[cmds.length] = "provision-ap domain-name " + domain;
}
}
}
var regexDigit = "^([0-9]+(\.[05])*)$";
if (WebUtil.ap_external_antenna(this.aptype, "A")) {
if ('' == again5) {
if (("" == again5) && a_ext_ant) {
alert("Please enter valid 5 GHz antenna gain value");
var v = document.getElementsByName('again5')[0];
v.select();
return null;
}
} else {
if (0 < again5.length && '' != again5 ) {
if(isNaN(again5)) {
alert( "Please enter a valid 5 GHz antenna gain value" );
var v = document.getElementsByName('again5')[0];
v.select();
return null;
}
cmds[cmds.length] = "provision-ap a-ant-gain " + again5;
}
}
}
if (WebUtil.ap_external_antenna(this.aptype, "G")) {
if ('' == again2) {
if (("" == again2) && g_ext_ant) {
alert("Please enter valid 2.4 GHz antenna gain value");
v = document.getElementsByName('again2')[0];
v.select();
return null;
}
} else {
if (0 < again2.length && '' != again2 ) {
if(isNaN(again2)) {
alert( "Please enter a valid 2.4 GHz antenna gain value" );
v = document.getElementsByName('again2')[0];
v.select();
return null;
}
cmds[cmds.length] = "provision-ap g-ant-gain " + again2;
}
}
}
if (WebUtil.ap_diversity(this.aptype, "A")) {
if ('' == a_ant_sel && "" != this.apparams.a_ant_sel) {
if (a_ext_ant)  {
alert("Please enter valid 5 GHz antenna selection");
return null;
}
} else {
if (0 < a_ant_sel.length && '' != a_ant_sel ) {
if (a_ant_sel=="both")
cmds[cmds.length] = "provision-ap a-antenna \"both\"";
else
cmds[cmds.length] = "provision-ap a-antenna " + a_ant_sel;
}
}
}
if (WebUtil.ap_diversity(this.aptype, "G")) {
if ('' == g_ant_sel && "" != this.apparams.g_ant_sel) {
if (g_ext_ant) {
alert("Please enter valid 2.4 GHz antenna selection");
return null;
}
} else {
if (0 < g_ant_sel.length && '' != g_ant_sel ) {
if (g_ant_sel=="both")
cmds[cmds.length] = "provision-ap g-antenna \"both\"";
else
cmds[cmds.length] = "provision-ap g-antenna " + g_ant_sel;
}
}
}
if(WebUtil.ap_num_radios(this.aptype) > 0) {
if (WebUtil.ap_optional_external_antenna(this.aptype, "G")) {
var c = "provision-ap";
c += (g_ext_ant || a_ext_ant) ? "" : " no";
c += " external-antenna";
cmds[cmds.length] = c;
}
if (WebUtil.ap_external_antenna_only(this.aptype, "")) {
var c = "provision-ap external-antenna";
cmds[cmds.length] = c;
}
else {
var intAntOpt = document.getElementsByName('intantoption')[0];
if( intAntOpt.checked )
cmds[cmds.length] = "provision-ap no external-antenna";
}
}
var authMethod = document.getElementsByName('authMethod');
if(this.isAuthMethodOk) {
var ikepskHex = document.getElementById('repType').value;
var hexReg = new RegExp( /^[0-9A-Fa-f]+$/ );
if (((this.aptype == "") || (WebUtil.ap_local_image(this.aptype)))) {
var optionGlobalUserObj = document.getElementsByName('optionGlobalUser');
if(optionGlobalUserObj && optionGlobalUserObj[0].checked) {
var addUserToDB_str = "exit $ local-userdb ";
var exists = this.isDBUserExisting(uname);
if(exists == null)
return null;
else if(exists == true)
addUserToDB_str += "modify username ";
else
addUserToDB_str += "add username ";
if (0 < uname.length && '' != uname && uname != this.apparams.papuname) {
cmds[cmds.length] = "provision-ap pap-user \"" + WebUtil.fixpasswdCMD(uname) + "\"";
addUserToDB_str += "\"" + WebUtil.fixpasswdCMD(uname) + "\"";
} else if (0 < uname.length && '' != uname && uname == this.apparams.papuname && passwd != this.apparams.pappasswd){
addUserToDB_str += "\"" + WebUtil.fixpasswdCMD(uname) + "\"";
} else {
if ('' == uname && "" != this.apparams.papuname)
cmds[cmds.length] = "provision-ap no pap-user";
}
if (0 < passwd.length && '' != passwd ) {
if (passwd != confpasswd) {
alert("IPSec passwords do not match.");
return null;
} else {
if(this.secFlag.pappasswd) {
cmds[cmds.length] = "provision-ap pap-passwd \"" + WebUtil.fixpasswdCMD(passwd) + "\"";
addUserToDB_str += " password \"" + WebUtil.fixpasswdCMD(passwd) + "\"";
}
}
} else {
if ('' == passwd && "" != this.apparams.pappasswd)
cmds[cmds.length] = "provision-ap no pap-passwd";
}
if((addUserToDB_str != "exit $ local-userdb add username " || addUserToDB_str != "exit $ local-userdb modify username ") && this.bInsertIntoDB == true)
cmds[cmds.length] = addUserToDB_str + " role ap-role";
if (0 < ikepsk.length && '' != ikepsk ) {
if (ikepsk != confikepsk) {
alert("IKE keys do not match.");
return null;
} else if(ikepskHex.toLowerCase() == 'hex-based' && ikepsk != "" && ikepsk == confikepsk && !hexReg.test(ikepsk)){
alert("Please enter valid Hex characters");
document.getElementsByName('ikepsk')[0].focus();
return null;
} else {
if(this.secFlag.ikepsk){
if(ikepskHex.toLowerCase() == 'hex-based') {
cmds[cmds.length] = "provision-ap ikepsk-hex-based";
}
if(ikepskHex.toLowerCase() == 'text-based') {
cmds[cmds.length] = "provision-ap no ikepsk-hex-based";
}
cmds[cmds.length] = "provision-ap ikepsk \"" + WebUtil.fixpasswdCMD(ikepsk) + "\"";
}
}
} else {
if ('' == ikepsk && "" != this.apparams.ikepsk) {
cmds[cmds.length] = "provision-ap no ikepsk";
}
}
}
}
if ((this.aptype == "") || WebUtil.ap_local_image(this.aptype)) {
if (0 < pppoesname.length && '' != pppoesname && pppoesname != this.apparams.pppoeservicename) {
cmds[cmds.length] = "provision-ap pppoe-service-name \"" + encodeText(pppoesname) + "\"";
} else {
if ('' == pppoesname && "" != this.apparams.pppoeservicename && this.apparams.pppoeservicename != pppoesname) {
cmds[cmds.length] = "provision-ap no pppoe-service-name";
}
}
if (0 < pppoeuname.length && '' != pppoeuname && pppoeuname != this.apparams.pppoeusername ) {
cmds[cmds.length] = "provision-ap pppoe-user \"" + encodeText(pppoeuname)+ "\"";
} else {
if ('' == pppoeuname && "" != this.apparams.pppoeusername) {
cmds[cmds.length] = "provision-ap no pppoe-user";
}
}
if (0 < pppoepasswd.length && '' != pppoepasswd ) {
if (pppoepasswd != pppoeconfpasswd) {
alert("PPPoE passwords do not match.");
return null;
} else {
if(this.secFlag.pppoe && pppoepasswd != this.apparams.pppoepasswd)
cmds[cmds.length] = "provision-ap pppoe-passwd \"" + encodeText(pppoepasswd) + "\"";
}
} else {
if ('' == pppoepasswd && "" != this.apparams.pppoepasswd) {
cmds[cmds.length] = "provision-ap no pppoe-passwd";
}
}
if (0 < pppoechapsecret.length && '' != pppoechapsecret ) {
if (pppoechapsecret != pppoechapsecretconfirm) {
alert("PPPoE CHAP Secret do not match.");
return null;
} else {
var authMethod = document.getElementsByName('authMethod');
if(authMethod[2].checked && pppoechapsecret != this.apparams.pppoechapsecret)
cmds[cmds.length] = "provision-ap pppoe-chap-secret \"" + encodeText(pppoechapsecret) + "\"";
}
} else {
if ('' == pppoechapsecret && "" != this.apparams.pppoechapsecret) {
cmds[cmds.length] = "provision-ap no pppoe-chap-secret";
}
}
}
} else {
var aparams =  this.apparams;
if(aparams.ikepsk.length > 0)
cmds[cmds.length] = "provision-ap no ikepsk";
if(aparams.papuname.length > 0)
cmds[cmds.length] = "provision-ap no pap-user";
if(aparams.pappasswd.length > 0)
cmds[cmds.length] = "provision-ap no pap-passwd";
if(aparams.pppoeservicename.length > 0)
cmds[cmds.length] = "provision-ap no pppoe-service-name";
if(aparams.pppoeusername.length > 0)
cmds[cmds.length] = "provision-ap no pppoe-user";
if(aparams.pppoepasswd.length > 0)
cmds[cmds.length] = "provision-ap no pppoe-passwd";
}
var _dot1x_cmd = this.dot1x_ap.buildCommand();
if(_dot1x_cmd == null) {
return null;
} else if(_dot1x_cmd.length > 0) {
cmds = cmds.concat(_dot1x_cmd);
}
var USBParam = document.getElementsByName('chkUSBParam');
if(WebUtil.ap_num_usbs(this.aptype)) {
if(!USBParam[0].checked || USBParam[0].disabled) {
var clean_up_cmds = new Array("usb-dev", "usb-dial", "usb-init", "usb-modeswitch",
"usb-passwd", "usb-tty", "usb-type", "usb-user", "usb-csr");
var prefix = "provision-ap no ";
for(var cuix=0; cuix<clean_up_cmds.length; cuix++) {
cmds[cmds.length] = prefix + clean_up_cmds[cuix];
}
} else {
if (0 < usbdevidentifier.length && '' != usbdevidentifier ) {
cmds[cmds.length] = "provision-ap usb-dev \"" +
encodeText(usbdevidentifier) + "\"";
} else {
if ('' == usbdevidentifier && "" != this.apparams.usbdevidentifier) {
cmds[cmds.length] = "provision-ap no usb-dev";
}
}
if (0 < usbdialstring.length && '' != usbdialstring ) {
cmds[cmds.length] = "provision-ap usb-dial \"" +
encodeText(usbdialstring) + "\"";
} else {
if ('' == usbdialstring && "" != this.apparams.usbdialstring) {
cmds[cmds.length] = "provision-ap no usb-dial";
}
}
if (0 < usbttypath.length && '' != usbttypath) {
cmds[cmds.length] = "provision-ap usb-tty \"" +
encodeText(usbttypath) + "\"";
} else {
if ('' == usbttypath && "" != this.apparams.usbttypath) {
cmds[cmds.length] = "provision-ap no usb-tty";
}
}
if (0 < usbttycontrolpath.length && '' != usbttycontrolpath) {
cmds[cmds.length] = "provision-ap usb-tty-control \"" +
encodeText(usbttycontrolpath) + "\"";
} else {
if ('' == usbttycontrolpath && "" != this.apparams.usbttycontrolpath) {
cmds[cmds.length] = "provision-ap no usb-tty-control";
}
}
if (0 < usbinitstring.length && '' != usbinitstring ) {
cmds[cmds.length] = "provision-ap usb-init \"" +
encodeText(usbinitstring) + "\"";
} else {
if ('' == usbinitstring && "" != this.apparams.usbinitstring) {
cmds[cmds.length] = "provision-ap no usb-init";
}
}
if (0 < usbdevtype.length && ('--' != usbdevtype && '' != usbdevtype)) {
if(usbdevtype.match("other_any")) {
var tmp = document.getElementsByName("evdo_types")[0];
usbdevtype = tmp.options[tmp.selectedIndex].value;
}
cmds[cmds.length] = "provision-ap usb-type \"" +
encodeText(usbdevtype) + "\"";
} else {
if (('--' == usbdevtype || '' == usbdevtype) && "" != this.apparams.usbdevicetype) {
cmds[cmds.length] = "provision-ap no usb-type";
}
}
if (0 < usbusername.length && '' != usbusername ) {
cmds[cmds.length] = "provision-ap usb-user \"" +
encodeText(usbusername) + "\"";
} else {
if ('' == usbusername && "" != this.apparams.usbusername) {
cmds[cmds.length] = "provision-ap no usb-user";
}
}
if (0 < usbpasswd.length && '' != usbpasswd ) {
if (usbpasswd != c_usb_passwd) {
alert("PPP passwords do not match.");
return null;
} else {
cmds[cmds.length] = "provision-ap usb-passwd \"" + encodeText(usbpasswd) + "\"";
}
} else {
if ('' == usbpasswd && "" != this.apparams.usbpasswd) {
cmds[cmds.length] = "provision-ap no usb-passwd";
}
}
var usbmodeswitch = document.getElementsByName('usbmodeswitch')[0].value;
if (0 < usbmodeswitch.length && '' != usbmodeswitch && usbmodeswitch != this.apparams.usbmodeswitch) {
cmds[cmds.length] = "provision-ap usb-modeswitch \"" +
encodeText(usbmodeswitch) + "\"";
} else {
if ('' == usbmodeswitch && "" != this.apparams.usbmodeswitch) {
cmds[cmds.length] = "provision-ap no usb-modeswitch";
}
}
var usbcsrkeystorage = document.getElementsByName('check_usb_storage_csrkey')[0];
if (usbcsrkeystorage.checked && this.apparams.usbcsrkeystorage && (this.apparams.usbcsrkeystorage.toLowerCase() === 'no')) {
cmds[cmds.length] = "provision-ap usb-csr";
} else if (!usbcsrkeystorage.checked && this.apparams.usbcsrkeystorage && (this.apparams.usbcsrkeystorage.toLowerCase() === 'yes')) {
cmds[cmds.length] = "provision-ap no usb-csr";
}
var evdo_preference_val = document.getElementsByName('evdo_preference')[0].value;
if (evdo_preference_val != this.apparams.evdoPref) {
cmds[cmds.length] = "provision-ap cellular_nw_preference \"" + encodeText(evdo_preference_val) + "\"";
}
var eth_prio = document.getElementsByName('ethernet_priority')[0].value;
var cel_prio = document.getElementsByName('cellular_priority')[0].value;
if((0 < eth_prio.length && "" != eth_prio) && eth_prio != this.apparams.ethPriority) {
if(eth_prio >= 0 && eth_prio <= 255) {
cmds[cmds.length] = "provision-ap link-priority-ethernet " + eth_prio;
} else {
alert("Ethernet priority should be between 0 and 255.");
return null;
}
}
if((0 < cel_prio.length && "" != cel_prio) && cel_prio != this.apparams.celPriority) {
if(cel_prio >= 0 && cel_prio <= 255) {
cmds[cmds.length] = "provision-ap link-priority-cellular " + cel_prio;
} else {
alert("Cellular priority should be between 0 and 255.");
return null;
}
}
}
}
if ('' == masterip && "" != this.apparams.masterip && masterip_h == "") {
cmds[cmds.length] = "provision-ap no master ";
} else {
if (0 < masterip.length && '' != masterip ) {
var mipFlag = false;
var flag = WebUtil.validateIP(masterip);
var flagV6 = WebUtil.validateIP(masterip, "v6");
if((flag != "") && (flagV6 != ""))
mipFlag = true;
mipFlag = (mipFlag && (masterip.length > 253 || !this.isDnsOk(masterip)));
if(mipFlag) {
alert("Master IP Address/DNS name is not valid");
return null;
} else {
cmds[cmds.length] = "provision-ap master " + masterip;
}
}
}
if ('' == hostip && "" != this.apparams.serverip) {
if ("" != this.apparams.serverip)
cmds[cmds.length] = "provision-ap no server-ip";
} else {
if(hostname == "" && this.apparams.servername != "") {
cmds[cmds.length] = "provision-ap no server-name";
}
if (0 < hostip.length && '' != hostip ) {
var flag = "";
if ((flag = WebUtil.validateIP(hostip)) != "") {
if (confirm("TFTP Server IP Address not valid.\nDo you want to revert to the existing IP Address ?")) {
document.getElementsByName('hostip')[0].value = this.apparams.serverip;
document.getElementsByName('hostip')[0].select();
}
return null;
} else {
cmds[cmds.length] = "provision-ap server-ip " + hostip;
}
}
}
if(adpOption[2].checked) {
if(hostname == "" && this.apparams.servername != "") {
cmds[cmds.length] = "provision-ap no server-name";
} else {
if (0 < hostname.length && '' != hostname ) {
if (hostname.length > 256) {
alert("Host Controller Name is greater than the max length 256");
return null;
} else {
cmds[cmds.length] = "provision-ap server-name " + hostname;
}
}
}
if(masterip_h == "" && this.apparams.masterip != "") {
cmds[cmds.length] = "provision-ap no master";
} else {
if (0 < masterip_h.length && '' != masterip_h ) {
var mipFlag = false;
var flag = WebUtil.validateIP(masterip_h);
var flagV6 = WebUtil.validateIP(masterip_h, "v6");
if((flag != "") && (flagV6 != ""))
mipFlag = true;
mipFlag = (mipFlag && (masterip_h.length > 253 || !this.isDnsOk(masterip_h)));
if(mipFlag) {
alert("Master IP Address/DNS name is not valid");
return null;
} else {
cmds[cmds.length] = "provision-ap master " + masterip_h;
}
}
}
}
var cmdslen=cmds.length;
cmds[cmds.length] = "provision-ap ap-group \"" + encodeText(apgroup) + "\"";
var apNameArr = new Array();
for( var inti=0; inti < selectedAPs.length; inti++ ) {
var sysloc = document.getElementsByName('sysloc_'+inti)[0];
var apname = document.getElementsByName('apname_'+inti)[0];
var ap_long_deg = document.getElementsByName('ap_long_deg_'+inti)[0];
var ap_long_min = document.getElementsByName('ap_long_min_'+inti)[0];
var ap_long_sec = document.getElementsByName('ap_long_sec_'+inti)[0];
var ap_long_dir = document.getElementsByName('ap_long_dir_'+inti)[0];
var ap_lat_deg  = document.getElementsByName('ap_lat_deg_'+inti)[0];
var ap_lat_min  = document.getElementsByName('ap_lat_min_'+inti)[0];
var ap_lat_sec  = document.getElementsByName('ap_lat_sec_'+inti)[0];
var ap_lat_dir  = document.getElementsByName('ap_lat_dir_'+inti)[0];
var ap_altitude = document.getElementsByName('ap_alt_'+inti)[0];
var ant_dir_a   = document.getElementsByName('ant_dir_a_'+inti)[0];
var ant_dir_g   = document.getElementsByName('ant_dir_g_'+inti)[0];
var ant_angle_a = document.getElementsByName('ant_angle_a_'+inti)[0];
var ant_angle_g = document.getElementsByName('ant_angle_g_'+inti)[0];
var selapname = "";
apNameArr = apNameArr.concat( apname.value );
if( this.isDuplicateAPName( apNameArr ) ) {
alert( "AP Name can not be duplicated." );
return;
}
if( this.checkSpaceDblQuote(apname.value) ) {
alert("Double quote (\") needs to be prefixed with backslash (\\)");
apname.select();
return;
}
if( apname.value.length > 0 && JsspCore.trim( apname.value ) != null ) {
cmds[cmds.length] = "provision-ap ap-name \"" + encodeText(apname.value) + "\"";
selapname = apname.value;
} else {
cmds[cmds.length] = "provision-ap no ap-name";
}
if( sysloc.value.length > 0 && JsspCore.trim( encodeText( sysloc.value ) ) != null )
cmds[cmds.length] = "provision-ap syslocation \"" + sysloc.value + "\"";
else
cmds[cmds.length] = "provision-ap no syslocation";
if(this.isMeshApLicensed) {
var apmesh = document.getElementsByName('apmesh_'+inti)[0];
cmds[cmds.length] = "provision-ap mesh-role "+apmesh.value;
if(apmesh.value == "remote-mesh-portal") {
if (ApProvision.validateIKEPSKApplicable() == false) {
var chosen="";
var authMethods=document.getElementsByName("authMethod");
var rAP=document.getElementsByName("remote_ap");
for (var i = 0; i <rAP.length; i++) {
if (rAP[i].checked) {
chosen = rAP[i].value;
}
}
if((chosen == "remote" && authMethods[1].checked != true)||(chosen != "remote")) {
alert("IPSec parameters are also required for Remote Mesh Portal; please set the IPSec parameters");
return null;
}
}
}
}
var chosen="";
var rAP=document.getElementsByName("remote_ap");
for (var i = 0; i <rAP.length; i++) {
if (rAP[i].checked) {
chosen = rAP[i].value;
}
}
if(chosen=="remote") {
cmds[cmds.length] = "provision-ap remote-ap";
var ap_name_cmd = "";
var authMethods=document.getElementsByName("authMethod");
var pkcs12Obj=document.getElementsByName("pkcs12");
if(authMethods[1].checked == true) {
var selmacaddr = "";
for( var i=0; i < this.srnolist.length; i++ ) {
if(selectedAPs[inti] == this.srnolist[i].ipaddr) {
selmacaddr = this.srnolist[i].macaddr;
break;
}
}
if(selapname == "")
ap_name_cmd = "";
else
ap_name_cmd = "ap-name \"" +  selapname + "\"";
var exists = ApProvision.isMacExisting(selmacaddr, apgroup, selapname);
if(exists == 1) {
cmds[cmds.length] = "exit $ whitelist-db rap modify mac-address \"" + selmacaddr + "\" ap-group \"" + apgroup + "\" " + ap_name_cmd;
} else if(exists == 2){
cmds[cmds.length] = "exit $ whitelist-db rap add mac-address \"" + selmacaddr + "\" ap-group \"" + apgroup + "\" " + ap_name_cmd;
}
if(pkcs12Obj) {
if(pkcs12Obj[0].value == "" && this.apparams.pkcs12passphrase != "") {
cmds[cmds.length] = "provision-ap no pkcs12-passphrase ";
} else {
if ('' != pkcs12Obj[0].value && pkcs12Obj[0].value != this.apparams.pkcs12passphrase)
cmds[cmds.length] = "provision-ap pkcs12-passphrase " + "'" + pkcs12Obj[0].value + "'";
}
}
}
} else {
cmds[cmds.length] = "provision-ap no remote-ap";
}
if(this.isAuthMethodOk) {
var optionGlobalUserObj = document.getElementsByName('optionGlobalUser');
var ikepsk = document.getElementsByName('ikepsk')[0].value;
var confikepsk = document.getElementsByName('confikepsk')[0].value;
if(optionGlobalUserObj[1].checked) {
if(ApProvision.validateIKEPSK_ifEntered() == 'notmatched'){
alert("Please enter valid Hex characters");
document.getElementsByName('ikepsk')[0].focus();
return null;
}
if (ApProvision.validateIKEPSK_ifEntered() == false) {
alert("Not all IPSec parameters are set; please set the remaining parameters");
return null;
}
var papUser_allAP_val = document.getElementsByName("papusername")[inti].value;
var papPwd_allAP_val = document.getElementsByName("pappasswd")[inti].value;
var papconfPwd_allAP_val = document.getElementsByName("papconf_passwd")[inti].value;
var addUserToDB_str = "exit $ local-userdb ";
var exists = this.isDBUserExisting(uname);
if(exists == null)
return null;
else if(exists == true)
addUserToDB_str += "modify username ";
else
addUserToDB_str += "add username ";
if (0 < papUser_allAP_val.length && '' != papUser_allAP_val && papUser_allAP_val != this.apparams.papuname ) {
cmds[cmds.length] = "provision-ap pap-user \"" + WebUtil.fixpasswdCMD(papUser_allAP_val) + "\"";
addUserToDB_str += "\"" + WebUtil.fixpasswdCMD(papUser_allAP_val) + "\"";
} else if (0 < papUser_allAP_val.length && '' != papUser_allAP_val && papUser_allAP_val == this.apparams.papuname
&& papPwd_allAP_val != this.apparams.pappasswd) {
addUserToDB_str += "\"" + WebUtil.fixpasswdCMD(papUser_allAP_val) + "\"";
} else {
if ('' == papUser_allAP_val && "" != this.apparams.papuname)
cmds[cmds.length] = "provision-ap no pap-user";
}
if (0 < papPwd_allAP_val.length && '' != papPwd_allAP_val ) {
if (papPwd_allAP_val != papconfPwd_allAP_val) {
alert("IPSec passwords do not match.");
return null;
} else {
if(this.secFlag.pappasswd) {
cmds[cmds.length] = "provision-ap pap-passwd \"" + WebUtil.fixpasswdCMD(papPwd_allAP_val) + "\"";
addUserToDB_str += " password \"" + WebUtil.fixpasswdCMD(papPwd_allAP_val) + "\"";
if((addUserToDB_str != "exit $ local-userdb add username " || addUserToDB_str != "exit $ local-userdb modify username ") && this.bInsertIntoDB == true)
cmds[cmds.length] = addUserToDB_str + " role ap-role";
}
}
} else {
if ('' == papPwd_allAP_val && "" != this.apparams.pappasswd) {
cmds[cmds.length] = "provision-ap no pap-passwd";
}
}
if (0 < ikepsk.length && '' != ikepsk ) {
if (ikepsk != confikepsk) {
alert("IKE keys do not match.");
return null;
} else if(ikepskHex.toLowerCase() == 'hex-based' && ikepsk != "" && ikepsk == confikepsk && !hexReg.test(ikepsk)){
alert("Please enter valid Hex characters");
document.getElementsByName('ikepsk')[0].focus();
return null;
} else {
if(this.secFlag.ikepsk)
if(ikepskHex.toLowerCase() == 'hex-based') {
cmds[cmds.length] = "provision-ap ikepsk-hex-based";
}
if(ikepskHex.toLowerCase() == 'text-based') {
cmds[cmds.length] = "provision-ap no ikepsk-hex-based";
}
cmds[cmds.length] = "provision-ap ikepsk \"" + WebUtil.fixpasswdCMD(ikepsk) + "\"";
}
} else {
if ('' == ikepsk && "" != this.apparams.ikepsk){
cmds[cmds.length] = "provision-ap no ikepsk";
}
}
}
}
var posInteger_2 = new RegExp(/^[\+]{0,1}[0-9]{1,2}$/);
var posInteger_3 = new RegExp(/^[\+]{0,1}[0-9]{1,3}$/);
var anglePattern = new RegExp(/^[\-|\+]{0,1}\d+\.{0,1}\d*$/);
var secPattern   = new RegExp(/^\d+\.{0,1}\d*$/);
if(isOutdoorAp) {
var isLatOkay = (ap_lat_deg.value.length > 0 && ap_lat_min.value.length > 0 && ap_lat_sec.value.length > 0);
var isLongOkay = (ap_long_deg.value.length > 0 && ap_long_min.value.length > 0 && ap_long_sec.value.length > 0);
if(isLatOkay && isLongOkay) {
if(!ap_lat_deg.value.match(posInteger_2) ||
parseInt(ap_lat_deg.value) < 0 ||
parseInt(ap_lat_deg.value) > 90) {
alert("Enter a valid latitude degree value (Range: 0-90)");
ap_lat_deg.select();
return null;
}
if(!ap_lat_min.value.match(posInteger_2) ||
parseInt(ap_lat_min.value) < 0 ||
parseInt(ap_lat_min.value) > 59) {
alert("Enter a valid latitude minute value (Range: 0-59)");
ap_lat_min.select();
return null;
}
if(!ap_lat_sec.value.match(secPattern) ||
parseFloat(ap_lat_sec.value) < 0) {
alert("Enter a valid latitude second value");
ap_lat_sec.select();
return null;
}
if(ap_lat_deg.value == 90 && (ap_lat_min.value != 0 || ap_lat_sec.value != 0)) {
alert("Latitude Minute/Second cannot be greater than 0");
return null;
}
if(!ap_long_deg.value.match(posInteger_3) ||
parseInt(ap_long_deg.value) < 0 ||
parseInt(ap_long_deg.value) > 180) {
alert("Enter a valid longitude degree value (Range: 0-180");
ap_long_deg.select();
return null;
}
if(!ap_long_min.value.match(posInteger_2) ||
parseInt(ap_long_min.value) < 0 ||
parseInt(ap_long_min.value) > 59) {
alert("Enter a valid longitude minute value (Range: 0-59)");
ap_long_min.select();
return null;
}
if(!ap_long_sec.value.match(secPattern) ||
parseFloat(ap_long_sec.value) < 0) {
alert("Enter a valid longitude second value");
ap_long_sec.select();
return null;
}
if(ap_long_deg.value == 180 && (ap_long_min.value != 0 || ap_long_sec.value != 0)) {
alert("Longitude Minute/Second cannot be greater than 0");
return null;
}
var lat_p = ap_lat_deg.value + " " + ap_lat_min.value + " " + ap_lat_sec.value + " " + ap_lat_dir.options[ap_lat_dir.selectedIndex].value;
var long_p = ap_long_deg.value + " " + ap_long_min.value + " " + ap_long_sec.value + " " + ap_long_dir.options[ap_long_dir.selectedIndex].value;
cmds[cmds.length] = "provision-ap latitude \""+lat_p+"\"";
cmds[cmds.length] = "provision-ap longitude \""+long_p+"\"";
} else if(!isLatOkay && !isLongOkay) {
if(this.aplist[inti]["Latitude"].toLowerCase() != "n/a" && this.aplist[inti]["Longitude"].toLowerCase() != "n/a") {
cmds[cmds.length] = "provision-ap no latitude";
cmds[cmds.length] = "provision-ap no longitude";
}
} else {
if(!isLatOkay) {
alert("Latitude cannot be empty.");
ap_latitude.select();
} else if(!isLongOkay) {
alert("Longitude cannot be empty.");
ap_longitude.select();
}
return null;
}
if(ap_altitude.value.length > 0) {
if(!ap_altitude.value.match(anglePattern)) {
alert("Enter a valid Altitude value.");
ap_altitude.select();
return null;
}
cmds[cmds.length] = "provision-ap altitude \""+ap_altitude.value+"\"";
} else {
if(this.aplist[inti]["Altitude"].toLowerCase() != "n/a") {
cmds[cmds.length] = "provision-ap no altitude";
}
}
if(ant_dir_a.value.length > 0) {
var a_dir = parseFloat(ant_dir_a.value);
if(a_dir < 0 || a_dir > 360) {
alert("Invalid value for 5GHz Antenna Bearing (Range: 0-360)");
ant_dir_a.select();
return null;
}
cmds[cmds.length] = "provision-ap a-ant-bearing "+a_dir;
} else {
if(this.aplist[inti]["Antenna bearing for 802.11a"].toLowerCase() != "n/a")
cmds[cmds.length] = "provision-ap no a-ant-bearing";
}
if(ant_dir_g.value.length > 0) {
var g_dir = parseFloat(ant_dir_g.value);
if(g_dir < 0 || g_dir > 360) {
alert("Invalid value for 2.4GHz Antenna Bearing (Range: 0-360)");
ant_dir_g.select();
return null;
}
cmds[cmds.length] = "provision-ap g-ant-bearing "+g_dir;
} else {
if(this.aplist[inti]["Antenna bearing for 802.11g"].toLowerCase() != "n/a")
cmds[cmds.length] = "provision-ap no g-ant-bearing";
}
if(ant_angle_a.value.length > 0) {
var a_angle = parseFloat(ant_angle_a.value);
if(a_angle < -90 || a_angle > 90) {
alert("Invalid value for 5GHz Antenna Tilt Angle (Range: -90 <= value <= 90)");
ant_angle_a.select();
return null;
}
cmds[cmds.length] = "provision-ap a-ant-tilt-angle "+a_angle;
} else {
if(this.aplist[inti]["Antenna tilt angle for 802.11a"].toLowerCase() != "n/a")
cmds[cmds.length] = "provision-ap no a-ant-tilt-angle";
}
if(ant_angle_g.value.length > 0) {
var g_angle = parseFloat(ant_angle_g.value);
if(g_angle < -90 || g_angle > 90) {
alert("Invalid value for 2.4GHz Antenna Tilt Angle (Range: -90 <= value <= 90)");
ant_angle_g.select();
return null;
}
cmds[cmds.length] = "provision-ap g-ant-tilt-angle "+g_angle;
} else {
if(this.aplist[inti]["Antenna tilt angle for 802.11g"].toLowerCase() != "n/a")
cmds[cmds.length] = "provision-ap no g-ant-tilt-angle";
}
}
cmds[cmds.length] = "provision-ap reprovision ap-name " + "\""+ encodeText(WebUtil.decodeUiValue(this.aplist[inti]["AP Name"])) + "\"";
}
return cmds;
}
this.isDnsOk = function(dnsEntry) {
var flag = true;
var dnsPattern = new RegExp(/^[a-zA-Z0-9][a-zA-Z0-9\-\.\_]*[a-zA-Z0-9]|[a-zA-Z]$/);
var dnsDigit = /^[0-9\.]+$/;
var dnsName = JsspCore.trim(dnsEntry);
if(dnsName && (!dnsName.match(dnsPattern) || dnsName.match(dnsDigit)))
flag = false;
return flag;
}
this.isDuplicateAPName = function( apNameData ) {
var stop = false;
for( var i=0; i<apNameData.length; i++ ) {
for( var j=(i+1); j<apNameData.length; j++ ) {
if( apNameData[i] == apNameData[j] ) stop = true;
}
if( stop ) break;
}
if( i < apNameData.length ) return true;
else return false;
}
this.configure = function(bReProvision) {
var oldtype = this.aptype;
var cmds=this.buildCommands(false);
if (cmds==null)
return false;
for (var inti = 0; inti < cmds.length; inti++) {
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?"
+ cmds[inti]);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode)) {
var display_msg = "";
var error_msg = WebUtil.isError(dataNode);
var prefix = "Error programming AP [" + cmds[inti] + "]: ";
if(error_msg.match("NOTE: For cert RAP; ap-group provisioned in RAP whitelist entry would take the highest preference") ||
error_msg.match("RAP whitelist entry will take the highest preference")) {
continue;
}
if(!error_msg.match("NOTE:") && !error_msg.match("internal AP")) {
display_msg = prefix;
}
display_msg += error_msg;
if(cmds[inti].match("local-userdb add username") != null) {
alert("Note: [" + cmds[inti] +"] " + error_msg);
} else {
alert(display_msg);
}
}
}
this.aptype = oldtype;
this.getApParameters(false, false);
var div = WebUtil.nonConfigShow("aplist", false);
div.innerHTML = this.getAPList(bReProvision);
WebUtil.nonConfigShow("aplist", true);
return true;
}
this.toggleCommands = function (srcElt) {
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
} else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = "";
var tableHTML = "";
var viewcommandlist=this.buildCommands(true);
var rexplist=new Array(new RegExp("s/provision-ap/\  /g"));
if(viewcommandlist != null && viewcommandlist.length>0) {
var buf = "";
for(var i=0; i<viewcommandlist.length; i++ )
buf += decodeText(viewcommandlist[i]) + "<br />";
elt.innerHTML = buf;
} else {
elt.innerHTML = WebUtil.noChangeMsg + "<br>";
}
}
}
this.reset = function() {
var vm = document.getElementById("apform");
if (vm)
vm.reset();
}
this.stopRefresh = function() {
if (this.aplist_refresher)
clearTimeout(this.aplist_refresher);
}
this.selectAll = function(x) {
if (this.aplist_refresher)
clearTimeout(this.aplist_refresher);
var cb = document.getElementsByName("checkb");
if (!cb)
return ;
for (var inti = 0; inti < cb.length; inti++) {
cb[inti].checked = x.checked;
this.selectRow(cb[inti]);
}
}
this.selectRow = function(x) {
if (this.aplist_refresher)
clearTimeout(this.aplist_refresher);
var r = JsxwTableHelper.getTR(x);
if (null == r) {
return ;
}
var cRow = "";
if((Math.ceil(r.rowIndex / 2) % 2) == 1){
cRow = "lightrow";
} else{
cRow = "darkrow";
}
r.className = (x.checked) ? "row-selected" : cRow;
var table_tds = r.getElementsByTagName("td");
if(table_tds && table_tds.length) {
var keyIdx = this.pc_Aps.get_key_idx(table_tds, this.sorter1.columns);
this.pc_Aps.upd_data(table_tds[keyIdx].firstChild.nodeValue, x);
}
}
this.selectRadioRow = function(x) {
if (this.lastSelectedRow && (this.lastSelectedRow != x)) {
this.selectRow(this.lastSelectedRow);
this.useadp =  -1;
}
this.selectRow(x);
this.lastSelectedRow = x;
}
this.getApParameters = function(bRelease, bReselect) {
removeNA = function(v) {
return (null == v.match("N/A")) ? v : "";
}
if(!bRelease) {
this.apparams = new Object();
this.apparams.sname = '';
this.apparams.sip = '';
this.apparams.masterip = '';
this.apparams.loc = '';
this.apparams.curripaddr = '';
this.apparams.netmask = '';
this.apparams.gateway = '';
this.apparams.ports = '';
this.apparams.dns = '';
this.apparams.domain = '';
this.apparams.ant_gain5 = '';
this.apparams.ant_gain2 = '';
this.apparams.papuname = '';
this.apparams.pappasswd = '';
this.apparams.sch_mode_radio0 = '0';
this.apparams.sch_mode_radio1 = '0';
this.apparams.ikepsk = '';
this.apparams.ext_ant = "Internal";
this.apparams.bUseDHCP = true;
this.apparams.a_ant_sel = "both";
this.apparams.g_ant_sel = "both";
this.apparams.pppoeusername = '';
this.apparams.pppoepasswd = '';
this.apparams.pppoeconfpasswd = '';
this.apparams.pppoeservicename = '';
this.apparams.meshrole = "";
this.apparams.longitude = "";
this.apparams.latitude = "";
this.apparams.altitude = "";
this.apparams.ant_dir_a  = "";
this.apparams.ant_dir_g  = "";
this.apparams.ant_angle_a = "";
this.apparams.ant_angle_g = "";
this.apparams.installmode = "default";
this.apparams.dot1xusername = "";
this.apparams.dot1xpasswd = "";
}
if(bReselect) {
var dr = WebUtil.executeCommand("show provisioning-params");
if (null != dr) {
var mr1 = dr.getElementsByTagName("r");
if (null != mr1 || mr1.length > 1) {
for( var index=0; index<mr1.length; index++ ) {
var keyStr = ( mr1[index].childNodes[0].hasChildNodes() ) ? mr1[index].childNodes[0].childNodes[0].nodeValue : "";
var keyVal = ( mr1[index].childNodes[1].hasChildNodes() ) ? mr1[index].childNodes[1].childNodes[0].nodeValue : "";
if( keyStr.toLowerCase().match( "ap name" ) != null )
this.apparams.apname = removeNA( keyVal );
if( keyStr.toLowerCase().match( "ap group" ) != null )
this.apparams.apgroup = removeNA( keyVal );
if( keyStr.toLowerCase().match( "location name" ) != null )
this.apparams.locname = removeNA( keyVal );
if( keyStr.toLowerCase().match( "snmp syslocation" ) != null )
this.apparams.sysloc = removeNA( keyVal );
if( keyStr.toLowerCase().match( "master" ) != null )
this.apparams.master = removeNA( keyVal );
if( keyStr.toLowerCase().match( "gateway" ) != null )
this.apparams.gateway = removeNA( keyVal );
if( keyStr.toLowerCase().match( "netmask" ) != null )
this.apparams.netmask = removeNA( keyVal );
if( keyStr.toLowerCase().match( "ip addr" ) != null )
this.apparams.ipaddr = removeNA( keyVal );
if( keyStr.toLowerCase().match( "dns ip" ) != null )
this.apparams.dns = removeNA( keyVal );
if( keyStr.toLowerCase().match( "domain name" ) != null )
this.apparams.domain = removeNA( keyVal );
if( keyStr.toLowerCase().match( "server name" ) != null )
this.apparams.servername = removeNA( keyVal );
if( keyStr.toLowerCase().match( "server ip" ) != null )
this.apparams.serverip = removeNA( keyVal );
if( keyStr.toLowerCase().match( "antenna gain for 802.11a" ) != null )
this.apparams.gaindot11a = removeNA( keyVal );
if( keyStr.toLowerCase().match( "antenna gain for 802.11g" ) != null )
this.apparams.gaindot11g = removeNA( keyVal );
if( keyStr.toLowerCase().match( "use external antenna" ) != null )
this.apparams.ext_ant = removeNA( keyVal );
if( keyStr.toLowerCase().match( "5ghz antenna" ) != null )
this.apparams.ant_gain5 = removeNA( keyVal );
if( keyStr.toLowerCase().match( "2ghz antenna" ) != null )
this.apparams.ant_gain2 = removeNA( keyVal );
if( keyStr.toLowerCase().match( "Single chain mode for Radio 0" ) != null )
this.apparams.sch_mode_radio0 = removeNA( keyVal );
if( keyStr.toLowerCase().match( "Single chain mode for Radio 1" ) != null )
this.apparams.sch_mode_radio1 = removeNA( keyVal );
if( keyStr.toLowerCase().match( "External antenna polarization for 5GHz Radio" ) != null )
this.apparams.extPolar5Radio = removeNA( keyVal );
if( keyStr.toLowerCase().match( "External antenna polarization for 2.4GHz Radio" ) != null )
this.apparams.extPolar2_4Radio = removeNA( keyVal );
if( keyStr.toLowerCase().match( "ike psk" ) != null )
this.apparams.ikepsk = removeNA( keyVal );
if( keyStr.toLowerCase().match( "ikepsk-hex-based" ) != null )
this.apparams.ikepskHex = removeNA( keyVal );
if( keyStr.toLowerCase().match( "PKCS12 PASSPHRASE" ) != null )
this.apparams.pkcs12passphrase = removeNA( keyVal );
if( keyStr.toLowerCase().match( "pap user name" ) != null )
this.apparams.papuname = removeNA( keyVal );
if( keyStr.toLowerCase().match( "pap password" ) != null )
this.apparams.pappasswd = removeNA( keyVal );
if( keyStr.toLowerCase().match( "pppoe user name" ) != null )
this.apparams.pppoeusername = removeNA( keyVal );
if( keyStr.toLowerCase().match( "pppoe password" ) != null )
this.apparams.pppoepasswd = removeNA( keyVal );
if( keyStr.toLowerCase().match( "pppoe service name" ) != null )
this.apparams.pppoeservicename = removeNA( keyVal );
if( keyStr.toLowerCase().match( "pppoe CHAP Secret" ) != null )
this.apparams.pppoepasswd = removeNA( keyVal );
if( keyStr.toLowerCase().match( "latitude" ) != null )
this.apparams.latitude = removeNA( keyVal );
if( keyStr.toLowerCase().match( "longitude" ) != null )
this.apparams.longitude = removeNA( keyVal );
if( keyStr.toLowerCase().match( "altitude" ) != null )
this.apparams.latitude = removeNA( keyVal );
if( keyStr.toLowerCase().match( "antenna bearing for 802.11a" ) != null )
this.apparams.ant_dir_a = removeNA( keyVal );
if( keyStr.toLowerCase().match( "antenna bearing for 802.11g" ) != null )
this.apparams.ant_dir_g = removeNA( keyVal );
if( keyStr.toLowerCase().match( "antenna tilt angle for 802.11a" ) != null )
this.apparams.ant_angle_a = removeNA( keyVal );
if( keyStr.toLowerCase().match( "Antenna tilt angle for 802.11g" ) != null )
this.apparams.ant_angle_g = removeNA( keyVal );
if( keyStr.toLowerCase().match( "Username of AP so that AP can authenticate to 802.1x using PEAP" ) != null )
this.apparams.dot1xusername = removeNA( keyVal );
if( keyStr.toLowerCase().match( "Password of AP so that AP can authenticate to 802.1x using PEAP" ) != null )
this.apparams.dot1xpasswd = removeNA( keyVal );
}
}
}
}
if ("" != this.apparams.curripaddr)
this.apparams.bUseDHCP = false;
if ((bRelease || bReselect) && "" != this.apparams.ports) {
this.prevselect = new Array();
var card = parseInt(this.apparams.ports.split("/")[0]);
var ports = this.apparams.ports.split("/")[1];
var range = ports.split("-");
if (null == range[1])
this.prevselect[this.prevselect.length] = card + "/" +
ports;
else {
this.prevselect[this.prevselect.length] = card + "/" +
range[0];
this.prevselect[this.prevselect.length] = card + "/" +
range[1];
}
if (bRelease) {
portmap.onClearAll(card);
if ("" != this.psn && "" != this.pnm) {
var cmnd = "program-ap no provisioning-subnet " +
this.psn + " " + this.pnm;
var dr = WebUtil.execXml(WebUtil.execCommandContextXml
+ "?" + cmnd);
var mr = null;
if (dr != null)
mr = WebUtil.getResult(dr);
if (WebUtil.isError(mr)) {
alert("Error programming AP: " + WebUtil.isError(mr));
return ;
}
this.psn = "";
this.pnm = "";
var psn = document.getElementsByName("psn")[0];
psn.value = "";
var pnm = document.getElementsByName("pnm")[0];
pnm.value = "";
}
this.createPage(false);
} else if (bReselect) {
portmap.prevselect = this.prevselect;
portmap.reselectPorts();
if ("" != this.psn && "" != this.pnm) {
var psn = document.getElementsByName("psn")[0];
psn.value = this.psn;
var pnm = document.getElementsByName("pnm")[0];
pnm.value = this.pnm;
}
}
}
}
this.refreshAPList = function(bReProvision) {
var div = WebUtil.nonConfigShow("aplist", true);
div.innerHTML = this.getAPList(this.bReProvision);
var div = WebUtil.nonConfigShow("aplist", false);
WebUtil.nonConfigShow("aplist", true);
}
this.readCurrentProvisioningList = function(bReProvision){
this.aplist = new Array();
var dr = WebUtil.executeCommand("show provisioning-ap-list-webui");
if (null == dr) {
alert("Error");
return false;
}
var mr = dr.getElementsByTagName("t")[0];
if ((null != mr) && (mr.childNodes.length > 1)) {
for (inti = 0; inti < mr.childNodes.length; inti++) {
var r = mr.childNodes[inti];
if(inti == 0) {
var paramList = new Array();
for (var j = 0; j < r.childNodes.length; j++) {
paramList[j] = ApReboot.nodeToString(r.childNodes[j].firstChild);
}
continue;
}
var index=-1;
for (var i=0; i<this.selaplist.length; i++) {
if (this.selaplist[i]==encodeText(WebUtil.decodeUiValue(r.childNodes[1].firstChild.nodeValue))) {
index=i;
break;
}
}
if (index==-1) continue;
this.aplist[index] = new Array();
for (var intj = 0; intj < r.childNodes.length; intj++) {
var value = ApReboot.nodeToString(r.childNodes[intj].firstChild);
this.aplist[index][paramList[intj]] = (!(value.match("N/A"))) || paramList[intj].toLowerCase() == "service tag" ? value: "";
}
}
}
if (this.aplist.length) {
if (bReProvision || this.aplist.length == 1) {
this.apparams.curripaddr  = this.aplist[0]["Current IP"];
this.apparams.apname      = this.aplist[0]["AP Name"];
this.apparams.apgroup     = this.aplist[0]["AP Group"];
this.apparams.locname     = this.aplist[0]["Location name"];
this.apparams.sysloc      = this.aplist[0]["SNMP sysLocation"];
this.apparams.masterip    = this.aplist[0]["Master"];
this.apparams.gateway     = this.aplist[0]["Gateway"];
this.apparams.gatewayV6   = this.aplist[0]["IPv6 Gateway"];
this.apparams.netmask     = this.aplist[0]["Netmask"];
this.apparams.ipaddr      = this.aplist[0]["IP Addr"];
this.apparams.ipaddrV6    = this.aplist[0]["IPv6 Addr"];
this.apparams.IPV6pref    = this.aplist[0]["IPv6 Prefix"];
this.apparams.dns         = this.aplist[0]["DNS IP"];
this.apparams.dnsV6       = this.aplist[0]["DNS IPv6"];
this.apparams.domain      = this.aplist[0]["Domain Name"];
this.apparams.servername  = this.aplist[0]["Server Name"];
this.apparams.serverip    = this.aplist[0]["Server IP"];
this.apparams.sch_mode_radio0 = this.aplist[0]["Single chain mode for Radio 0"];
this.apparams.sch_mode_radio1 = this.aplist[0]["Single chain mode for Radio 1"];
this.apparams.extPolar5Radio = this.aplist[0]["External antenna polarization for 5GHz Radio"];
this.apparams.extPolar2_4Radio = this.aplist[0]["External antenna polarization for 2.4GHz Radio"];
this.apparams.gaindot11a  = this.aplist[0]["Antenna gain for 802.11a"];
this.apparams.gaindot11g  = this.aplist[0]["Antenna gain for 802.11g"];
this.apparams.ext_ant     = (this.aplist[0]["Use external antenna"] == "No" ) ? "Internal" : "External";
this.apparams.ant_gain5   = this.aplist[0]["Antenna for 802.11a"];
this.apparams.ant_gain2   = this.aplist[0]["Antenna for 802.11g"];
this.apparams.ikepsk      = this.aplist[0]["IKE PSK"];
this.apparams.ikepskHex      = this.aplist[0]["ikepsk-hex-based"];
this.apparams.pkcs12passphrase  = this.aplist[0]["PKCS12 PASSPHRASE"];
this.apparams.papuname    = this.aplist[0]["PAP User Name"];
this.apparams.pappasswd   = this.aplist[0]["PAP Password"];
this.apparams.pppoeusername = this.aplist[0]["PPPOE User Name"];
this.apparams.pppoepasswd = this.aplist[0]["PPPOE Password"];
this.apparams.pppoeservicename  = this.aplist[0]["PPPOE Service Name"];
this.apparams.pppoechapsecret   = this.aplist[0]["PPPOE CHAP Secret"];
this.apparams.usbusername       = this.aplist[0]["USB User Name"];
this.apparams.usbpasswd         = this.aplist[0]["USB Password"];
this.apparams.usbdevicetype     = this.aplist[0]["USB Device Type"];
this.apparams.usbcsrkeystorage  = this.aplist[0]["USB CSR-Key Storage"];
this.apparams.usbdevidentifier  = this.aplist[0]["USB Device Identifier"];
this.apparams.usbdialstring     = this.aplist[0]["USB Dial String"];
this.apparams.usbinitstring     = this.aplist[0]["USB Initialization String"];
this.apparams.usbttypath        = this.aplist[0]["USB TTY device data path"];
this.apparams.usbttycontrolpath        = this.aplist[0]["USB TTY device control path"];
this.apparams.uplinkVlan        = this.aplist[0]["Uplink VLAN"];
this.apparams.remoteAP        = this.aplist[0]["Remote AP"];
this.apparams.evdoPref    = this.aplist[0]["Cellular modem network preference"];
this.apparams.ethPriority = this.aplist[0]["Link Priority Ethernet"];
this.apparams.celPriority = this.aplist[0]["Link Priority Cellular"];
this.apparams.usbmodeswitch = this.aplist[0]["USB modeswitch parameters"];
this.apparams.meshrole    = this.aplist[0]["Mesh Role"];
this.apparams.installmode = this.aplist[0]["Installation"];
this.apparams.latitude    = this.aplist[0]["Latitude"];
this.apparams.longitude   = this.aplist[0]["Longitude"];
this.apparams.altitude    = this.aplist[0]["Altitude"];
this.apparams.ant_dir_a   = this.aplist[0]["Antenna bearing for 802.11a"];
this.apparams.ant_dir_g   = this.aplist[0]["Antenna bearing for 802.11g"];
this.apparams.ant_angle_a = this.aplist[0]["Antenna tilt angle for 802.11a"];
this.apparams.ant_angle_g = this.aplist[0]["Antenna tilt angle for 802.11g"];
this.apparams.dot1xusername = this.aplist[0]["Username of AP so that AP can authenticate to 802.1x using PEAP"];
this.apparams.dot1xpasswd = this.aplist[0]["Password of AP so that AP can authenticate to 802.1x using PEAP"];
this.apparams.mesh_sae    = this.aplist[0]["Mesh SAE"];
this.apparams.aptype      = this.aplist[0]["AP Type"];
this.apparams.serialno    = this.aplist[0]["Serial #"];
this.apparams.apstate     = this.aplist[0]["AP State"];
this.apparams.a_ant_sel = this.aplist[0]["Antenna for 802.11a"];
if (this.apparams.a_ant_sel == "1") {
this.apparams.a_ant_sel = "1";
} else if (this.apparams.a_ant_sel == "2") {
this.apparams.a_ant_sel = "2";
} else {
this.apparams.a_ant_sel = "both";
}
this.apparams.g_ant_sel = this.aplist[0]["Antenna for 802.11g"];
if (this.apparams.g_ant_sel == "1") {
this.apparams.g_ant_sel = "1";
} else if (this.apparams.g_ant_sel == "2") {
this.apparams.g_ant_sel = "2";
} else {
this.apparams.g_ant_sel = "both";
}
this.apparams.ports =  this.aplist[0]["AP Name"];
}
if ("" != this.apparams.curripaddr)
this.apparams.bUseDHCP = false;
else if(!bReProvision) {
this.aptype = (this.apparams.aptype) ? this.apparams.aptype : "";
if (this.aptype != "") {
this.aptype = WebUtil.getApInternal(this.aptype);
}
}
}
return true;
}
this.getAPList = function(bReProvision) {
var isOutdoorAp = (WebUtil.ap_environment(WebUtil.ap_internal_model(this.apparams.aptype)) == "outdoor");
var s = "<DIV class='containerheader'><H2 align='left'>AP List</H2></DIV>";
s += "<table id=\"ap-list-table\" class='datatable zebrastrip'><tbody>";
s += "<tr>";
if (this.aplist.length >= 1) {
s += "<th>AP IP Address</th><th>AP Name</th><th>AP Group</th><th>SNMP System Location</th>";
s += (this.isMeshApLicensed) ? "<th>Mesh Role</th>" : "";
s += (isOutdoorAp) ? "<th>Outdoor Parameters</th>" : "";
s += "<th>AP Type</th><th>Serial Number</th>";
if(oem_shortname.toLowerCase() == 'dell') {
s += "<th>AP Service Tag</th>";
}
}
if (null == this.aplist || this.aplist.length < 1) {
s += "<tr><td colspan='4'>No APs are currently connected for provisioning</td></tr>";
} else {
var bufarr= new Array();
for (inti = 0; inti < this.aplist.length; inti++) {
var r = this.aplist[inti];
var index=-1;
for (var i=0; i<this.selaplist.length; i++) {
if (this.selaplist[i]== encodeText(WebUtil.decodeUiValue(r["AP Name"]))) {
index=i;
break;
}
}
var buf = "<tr>";
for (param_j in r) {
if ("Current IP" == param_j || "AP Name" == param_j || "AP Group" == param_j || "Location name" == param_j
|| "SNMP sysLocation" == param_j || "Mesh Role" == param_j || "Latitude" == param_j || "Longitude" == param_j
|| "Altitude" == param_j || "Antenna bearing for 802.11a" == param_j || "Antenna bearing for 802.11g" == param_j
|| "Antenna tilt angle for 802.11a" == param_j || "Antenna tilt angle for 802.11g" == param_j
|| "AP Type" == param_j || "Serial #" == param_j || "service tag" == param_j.toLowerCase())
{
if("AP Name" == param_j) {
var rawApName = htmltext(r[param_j]);
buf += "<td><input type='text' name='apname_"+index+"' maxlength='63' value=\'"+rawApName+"\' />";
} else if("SNMP sysLocation" == param_j) {
var sysloc_na = ( r[param_j].toLowerCase().match("n/a") != null ) ? "" : htmltext(r[param_j]);
var rsysloc = unescape(sysloc_na);
buf += "<td><input type=\"text\" name=\"sysloc_" + index + "\" value=\"" + rsysloc + "\" />";
} else if("Mesh Role" == param_j && this.isMeshApLicensed) {
buf += "<td>"+this.createMeshSelection(index, r[param_j], this.isMeshApLicensed);
} else if(("Latitude" == param_j || "Longitude" == param_j || "Altitude" == param_j
|| "Antenna bearing for 802.11a" == param_j || "Antenna bearing for 802.11g" == param_j
|| "Antenna tilt angle for 802.11a" == param_j || "Antenna tilt angle for 802.11g" == param_j) && isOutdoorAp)
{
var value = r[param_j].toLowerCase().match("n/a") ? "" : htmltext(r[param_j]);
if("Latitude" == param_j) {
var lat_arr = value.split(" ");
if(value == "") {
lat_arr = new Array();
for(var xx=0; xx<4; xx++)
lat_arr[xx] = "";
}
buf += "<td nowrap>Latitude: ";
buf += "<input type='text' name='ap_lat_deg_"+index+"' maxlength='3' size='3' value='"+lat_arr[0]+"' />&nbsp;deg&nbsp;";
buf += "<input type='text' name='ap_lat_min_"+index+"' maxlength='3' size='3' value='"+lat_arr[1]+"' />&nbsp;min&nbsp;";
buf += "<input type='text' name='ap_lat_sec_"+index+"' maxlength='7' size='3' value='"+lat_arr[2]+"' />&nbsp;sec&nbsp;";
buf += "<select name='ap_lat_dir_"+index+"'>";
buf += "<option value='N' "+("n" == lat_arr[3].toLowerCase() ? "selected" : "")+">N</option>";
buf += "<option value='S' "+("s" == lat_arr[3].toLowerCase() ? "selected" : "")+">S</option>";
buf += "</select><br />";
} else if("Longitude" == param_j) {
var long_arr = value.split(" ");
if(value == "") {
long_arr = new Array();
for(var xx=0; xx<4; xx++)
long_arr[xx] = "";
}
buf += "Longitude: ";
buf += "<input type='text' name='ap_long_deg_"+index+"' maxlength='3' size='3' value='"+long_arr[0]+"' />&nbsp;deg&nbsp;";
buf += "<input type='text' name='ap_long_min_"+index+"' maxlength='3' size='3' value='"+long_arr[1]+"' />&nbsp;min&nbsp;";
buf += "<input type='text' name='ap_long_sec_"+index+"' maxlength='7' size='3' value='"+long_arr[2]+"' />&nbsp;sec&nbsp;";
buf += "<select name='ap_long_dir_"+index+"'>";
buf += "<option value='E' "+("e" == long_arr[3].toLowerCase() ? "selected" : "")+">E</option>";
buf += "<option value='W' "+("w" == long_arr[3].toLowerCase() ? "selected" : "")+">W</option>";
buf += "</select><br />";
} else if("Altitude" == param_j) {
buf += "Altitude: <input type='text' name='ap_alt_"+index+"' value='"+value+"' />&nbsp;meter<br />";
} else if("Antenna bearing for 802.11a" == param_j) {
buf += "Antenna Bearing: ";
buf += "5GHz: <input type='text' name='ant_dir_a_"+index+"' size='5' value='"+value+"' />&nbsp;";
} else if("Antenna bearing for 802.11g" == param_j) {
buf += "2.4GHz: <input type='text' name='ant_dir_g_"+index+"' size='5' value='"+value+"' /><br />";
} else if("Antenna tilt angle for 802.11a" == param_j) {
buf += "Antenna Tilt-Angle: ";
buf += "5GHz: <input type='text' name='ant_angle_a_"+index+"' size='5' value='"+value+"' />&nbsp;";
} else if("Antenna tilt angle for 802.11g" == param_j) {
buf += "2.4GHz: <input type='text' name='ant_angle_g_"+index+"' size='5' value='"+value+"' /></td>";
}
} else if("Location name" != param_j) {
if("Mesh Role" == param_j && !this.isMeshApLicensed) {
continue;
}
if(("Latitude" == param_j || "Longitude" == param_j || "Altitude" == param_j
|| "Antenna bearing for 802.11a" == param_j || "Antenna bearing for 802.11g" == param_j
|| "Antenna tilt angle for 802.11a" == param_j || "Antenna tilt angle for 802.11g" == param_j) && !isOutdoorAp) {
continue;
}
buf += "<td>" + r[param_j];
buf += "</td>";
}
}
}
buf += "</tr>";
bufarr[index]=buf;
}
for (var i=0; i<bufarr.length; i++) {
s += bufarr[i];
}
}
s += "</tbody></table>";
if (null != this.aplist_refresher)
clearTimeout(this.aplist_refresher);
return s;
}
this.createMeshSelection = function(index, val, isLicensed) {
if(this.built_in_ap == null) {
this.built_in_ap = WebUtil.ap_built_in(this.aptype);
}
var str = "";
str += "<select name='apmesh_"+index+"' ";
str += (isLicensed) ? "" : "disabled";
str += " onChange='ApProvision.getSelectedApMeshRole()'>";
str += "<option value='none' ";
str += (val.toLowerCase() == "none") ? "selected" : "";
str += ">none</option>";
if(!this.built_in_ap) {
str += "<option value='mesh-point' ";
str += (val.toLowerCase() == "mesh-point") ? "selected" : "";
str += ">Mesh Point</option>";
}
str += "<option value='mesh-portal' ";
str += (val.toLowerCase() == "mesh-portal") ? "selected" : "";
str += ">Mesh Portal</option>";
if(!this.built_in_ap) {
str += "<option value='remote-mesh-portal' ";
str += (val.toLowerCase() == "remote-mesh-portal") ? "selected" : "";
str += ">Remote Mesh Portal</option>";
}
str += "</select>";
return str;
}
this.getSelectedApMeshRole = function() {
if(this.built_in_ap == null) {
this.built_in_ap = WebUtil.ap_built_in(this.aptype);
}
if(this.built_in_ap == true) {
return;
}
var hideFlag = false;
var s = document.getElementsByTagName("select");
var vm  = document.getElementById("authentication_method");
var pppoe_id = 1;
for(var i=0; i<s.length; i++) {
if(s[i].name.match("apmesh_")) {
var xs = document.getElementsByName(s[i].name)[0];
if(xs.options[xs.selectedIndex].value.toLowerCase() == "mesh-point" || xs.options[xs.selectedIndex].value.toLowerCase() == "mesh-portal" ) {
hideFlag = true;
break;
}
}
}
if(hideFlag) {
vm.style.display = "none";
this.secFlag.ikepsk = false;
this.secFlag.pappasswd = false;
this.secFlag.pppoe = false;
this.isAuthMethodOk = false;
} else {
vm.style.display = "block";
this.isAuthMethodOk = true;
var authMethod = document.getElementsByName('authMethod');
if(authMethod[0].checked) {
if(this.apparams.ikepsk.length == 0 &&
this.apparams.papuname.length == 0 &&
this.apparams.pappasswd.length == 0) {
this.secFlag.ikepsk = true;
this.secFlag.pappasswd = true;
} else {
this.secFlag.ikepsk = false;
this.secFlag.pappasswd = false;
}
}
if(authMethod[pppoe_id].checked) {
if(this.apparams.pppoeusername.length == 0 &&
this.apparams.pppoepasswd.length == 0) {
this.secFlag.pppoe = true;
} else {
this.secFlag.pppoe = false;
}
}
}
}
this.antennaselect = function(val, reprov)
{
var ant_ext = false;
if (val != "Internal" ||
WebUtil.ap_external_antenna_only(this.aptype, ""))
{
ant_ext = true;
if (reprov)
{
var s =
"<table class='datatable' cellspacing=0 cellpadding=10>";
s +=
"<tr><td nowrap class='labelcell'>5 GHz Antenna Gain (dBi)</td>";
s +=
"<td nowrap><input type=\"text\" name=\"again5\" value=\"" + this.apparams.gaindot11a + "\"></td>";
s +=
"<td nowrap class='labelcell'>2.4 GHz Antenna Gain (dBi)</td>";
s +=
"<td nowrap><input type=\"text\" name=\"again2\" value=\"" + this.apparams.gaindot11g + "\"></td></tr></table>";
s +=
"<table class='datatable' cellspacing=0 cellpadding=10>";
if (WebUtil.ap_diversity(this.aptype, "A"))
{
s += "<tr><td nowrap class='labelcell'><H1>5 Ghz Antenna</H1><INPUT type = radio index='1' class=radiocheckbox id='option_auto_a_ant' name='auto_a_option' onclick='ApProvision.diversityselect(\"A\", \"both\"," + reprov + ")'";
if (this.apparams.a_ant_sel.match("both"))
{
s += " checked";
}
s += "> Both (recommended)</td> ";
s += "<td nowrap class='labelcell'><H1>&nbsp;</H1><INPUT type = radio index='1' class=radiocheckbox id='option_left_a_ant' name='left_a_option' onclick='ApProvision.diversityselect(\"A\", \"1\"," + reprov + ")'";
if (this.apparams.a_ant_sel.match("1"))
{
s += " checked";
}
s += "> Antenna 1</td> ";
s +=
"<td nowrap class='labelcell'><H1>&nbsp;</H1><INPUT type = radio index='1' class=radiocheckbox id='option_right_a_ant' name='right_a_option' onclick='ApProvision.diversityselect(\"A\", \"2\"," + reprov + ")'";
if (this.apparams.a_ant_sel.match("2"))
{
s += " checked";
}
s +=
"> Antenna 2</td></tr>";
}
if (WebUtil.ap_diversity(this.aptype, "G"))
{
s += "<tr><td nowrap class='labelcell'><H1>2.4 Ghz Antenna</H1><INPUT type = radio index='1' class=radiocheckbox id='option_auto_g_ant' name='auto_g_option' onclick='ApProvision.diversityselect(\"G\", \"both\"," + reprov + ")'";
if (this.apparams.g_ant_sel.match("both"))
{
s += " checked";
}
s += "> Both (recommended)</td> ";
s += "<td nowrap class='labelcell'><H1>&nbsp;</H1><INPUT type = radio index='1' class=radiocheckbox id='option_left_g_ant' name='left_g_option' onclick='ApProvision.diversityselect(\"G\", \"1\"," + reprov + ")'";
if (this.apparams.g_ant_sel.match("1"))
{
s += " checked";
}
s += "> Antenna 1</td> ";
s +=
"<td nowrap class='labelcell'><H1>&nbsp;</H1><INPUT type = radio index='1' class=radiocheckbox id='option_right_g_ant' name='right_g_option' onclick='ApProvision.diversityselect(\"G\", \"2\"," + reprov + ")'";
if (this.apparams.g_ant_sel.match("2"))
{
s += " checked";
}
s +=
"> Antenna 2</td></tr>";
}
s += "</table>";
this.htmltext = s;
var vm = document.getElementById('extantinfo');
vm.innerHTML = this.htmltext;
}
if (!WebUtil.ap_external_antenna_only(this.aptype, "")) {
vm = document.getElementById('option-int-ant');
vm.checked = false;
vm = document.getElementById('option-ext-ant');
vm.checked = true;
}
this.apparams.ext_ant = "External";
if (WebUtil.ap_external_antenna_only(this.aptype, "")) {
if (!WebUtil.ap_external_antenna(this.aptype, "A")) {
vm = document.getElementsByName('again5')[0];
if(vm) WebUtil.disableTextField(vm);
vm = document.getElementsByName('auto_a_option')[0];
if(vm) vm.disabled=true;
vm = document.getElementsByName('left_a_option')[0];
if(vm) vm.disabled=true;
vm = document.getElementsByName('right_a_option')[0];
if(vm) vm.disabled=true;
}
if (!WebUtil.ap_external_antenna(this.aptype, "G")) {
vm = document.getElementsByName('again2')[0];
if(vm) WebUtil.disableTextField(vm);
vm = document.getElementsByName('auto_g_option')[0];
if(vm) vm.disabled=true;
vm = document.getElementsByName('left_g_option')[0];
if(vm) vm.disabled=true;
vm = document.getElementsByName('right_g_option')[0];
if(vm) vm.disabled=true;
}
}
} else {
var vm = document.getElementById('extantinfo');
vm.innerHTML = "";
this.apparams.ext_ant = "Internal";
vm = document.getElementById('option-ext-ant');
vm.checked = false;
vm = document.getElementById('option-int-ant');
vm.checked = true;
}
}
this.diversityselect = function(band, val, reprov) {
var ant_sel = "both";
if (band == "A") {
if (val == "both") {
ant_sel = val;
vm = document.getElementById('option_auto_a_ant');
vm.checked = true;
vm = document.getElementById('option_left_a_ant');
vm.checked = false;
vm = document.getElementById('option_right_a_ant');
vm.checked = false;
this.apparams.a_ant_sel = ant_sel;
}
else if (val == "1") {
ant_sel = val;
vm = document.getElementById('option_auto_a_ant');
vm.checked = false;
vm = document.getElementById('option_left_a_ant');
vm.checked = true;
vm = document.getElementById('option_right_a_ant');
vm.checked = false;
this.apparams.a_ant_sel = ant_sel;
} else {
ant_sel = val;
vm = document.getElementById('option_auto_a_ant');
vm.checked = false;
vm = document.getElementById('option_left_a_ant');
vm.checked = false;
vm = document.getElementById('option_right_a_ant');
vm.checked = true;
this.apparams.a_ant_sel = ant_sel;
}
} else {
if (val == "both") {
ant_sel = val;
vm = document.getElementById('option_auto_g_ant');
vm.checked = true;
vm = document.getElementById('option_left_g_ant');
vm.checked = false;
vm = document.getElementById('option_right_g_ant');
vm.checked = false;
this.apparams.g_ant_sel = ant_sel;
} else if (val == "1") {
ant_sel = val;
vm = document.getElementById('option_auto_g_ant');
vm.checked = false;
vm = document.getElementById('option_left_g_ant');
vm.checked = true;
vm = document.getElementById('option_right_g_ant');
vm.checked = false;
this.apparams.g_ant_sel = ant_sel;
} else {
ant_sel = val;
vm = document.getElementById('option_auto_g_ant');
vm.checked = false;
vm = document.getElementById('option_left_g_ant');
vm.checked = false;
vm = document.getElementById('option_right_g_ant');
vm.checked = true;
this.apparams.g_ant_sel = ant_sel;
}
}
}
this.provisionAP = function(bReProvision, bBack) {
if (null != this.refresher)
clearTimeout(this.refresher);
var i = 0;
this.aplist = new Array();
if (this.refresher)
clearTimeout(this.refresher);
if (!bReProvision) {
if (!bBack) {
this.psn = document.getElementsByName('psn')[0].value;
if ((flag = WebUtil.validateIP(this.psn)) != "") {
alert("Invalid Provisioning Subnet");
this.psn = "";
return ;
}
this.pnm = document.getElementsByName('pnm')[0].value;
if ((flag = WebUtil.validateIP(this.pnm)) != "") {
alert("Invalid Provisioning Netmask");
this.pnm = "";
return ;
}
this.prevselect = portmap.getSelectedPorts();
if (this.prevselect.length < 1 || this.prevselect.length > 2){
alert("Select a valid port range");
return ;
}
var cmnd = "program-ap port-range " + this.prevselect[0];
this.apparams.ports = this.prevselect[0];
if (this.prevselect.length == 2) {
var highport = parseInt(this.prevselect[1].split("/")
[1]);
cmnd += "-" + highport;
this.apparams.ports += "-" + highport;
}
var dr = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmnd);
var mr = null;
if (dr != null)
mr = WebUtil.getResult(dr);
if (WebUtil.isError(mr)) {
alert("Error programming AP: " + WebUtil.isError(mr));
return ;
}
var cmnd = "program-ap provisioning-subnet " + this.psn + " " + this.pnm;
var dr = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmnd);
var mr = null;
if (dr != null)
mr = WebUtil.getResult(dr);
if (WebUtil.isError(mr)) {
alert("Error programming AP: " + WebUtil.isError(mr));
return ;
}
this.readCurrentProvisioningList(bReProvision);
if ((!this.aplist) || (0 == this.aplist.length)) {
var dr = WebUtil.execXml(WebUtil.execCommandContextXml + "?program-ap enable");
var mr = null;
if (dr != null)
mr = WebUtil.getResult(dr);
if (WebUtil.isError(mr)) {
alert("Error programming AP: " + WebUtil.isError(mr));
return ;
}
}
}
} else {
var cb = document.getElementsByName("checkb");
var dr = null;
this.srnolist=new Array();
var allsametype = true;
this.aptype="";
this.clearApList(false)
for (var inti =(cb.length-1); inti >= 0; inti--) {
if (cb[inti].checked) {
if (this.aptype=="")
this.aptype=this.reprovlist[inti].aptype;
else if (this.aptype != this.reprovlist[inti].aptype) {
alert("Please select APs with same model number for multiple AP programming");
this.aptype = "";
return ;
}
this.apFlags=this.reprovlist[inti].flags;
}
}
this.selaplist=new Array;
this.built_in_ap = WebUtil.ap_built_in(this.aptype);
var apply_btn_str = "Apply";
for (var inti = 0;  inti < cb.length; inti++) {
if (cb[inti].checked) {
this.ap_nam = encodeText(WebUtil.decodeUiValue(this.reprovlist[inti].name));
var apNameParsed = WebUtil.parseAPNamewithSpaces(this.ap_nam, true);
var readBootInfoCmd = "?provision-ap read-bootinfo ap-name ";
dr = WebUtil.execXml(WebUtil.execCommandContextXml + readBootInfoCmd + "\"" + apNameParsed + "\"");
var dataNode = (dr) ? WebUtil.getResult(dr) : null;
if(dataNode && WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return null;
}
if ("" == this.aptype) {
this.aptype = this.reprovlist[inti].aptype;
this.aptype = WebUtil.getApInternal(this.aptype);
}
this.selaplist[this.selaplist.length] = apNameParsed;
this.srnolist[this.srnolist.length]=this.reprovlist[inti];
}
}
if ("" == this.ap_nam) {
alert("Please select an AP to program");
return ;
}
var mr = null;
}
if (bReProvision) {
var vm = WebUtil.nonConfigShow('status-ind', false);
if (vm) {
vm.innerHTML = "Reading AP Boot Parameters...";
WebUtil.nonConfigShow('status-ind', true);
}
while (i < 5) {
if(!this.readCurrentProvisioningList(bReProvision))
break;
if (this.aplist && this.aplist.length && this.aplist[0][20] != "In Progress")
break;
i++;
}
}
if ( -1 == this.useadp && ("" != this.apparams.masterip)  && ("" == this.apparams.servername))
this.useadp = 1;
else if ( -1 == this.useadp && "" != this.apparams.servername) {
if(this.apparams.serverip != ''){
this.useadp = 1;
} else {
this.useadp = 2;
}
} else {
this.useadp = 0;
}
var vm = WebUtil.nonConfigShow("displayArea", false);
if (!bReProvision) {
var s = this.getNavigator(
"<H2 class='sectiontitle'\><em>Wireless > AP Installation > Provision ></em> Port Range " + this.apparams.ports + "</H2>", "ApProvision.createPage(true," + this.bUnProvisioned + ")");
} else {
var s = this.getNavigator(
"<H2 class='sectiontitle'\><em>Wireless > AP Installation ></em> Provision </H2>", "ApProvision.reProvision(true," + this.bUnProvisioned + ")");
}
var apGroup = ApUtil.getApGroup();
s += ConfigSwitchHeader.getApInstallationHeaderHTML("pr");
s += "<form id=\"apform\">";
s += "<div id='tabcontentscontainer'>";
s += "<DIV class='groupcontainer' id='apparams'>";
s += "<div class='containerheader'><h2>AP Parameters</h2></div>";
s += "<table class='datatable' cellspacing='0' width='100%'><tbody>";
s += "<td class='labelcell' nowrap width='24%'>AP Group</td>";
s += "<td colspan='3'><select name='apgroup'>";
for( var apIndex=0; apIndex<apGroup.length; apIndex++ ) {
s += "<option value='"+apGroup[apIndex].name+"' ";
s += ( apGroup[apIndex].name.toLowerCase() == this.apparams.apgroup.toLowerCase() ) ? "selected" : "";
s += ">"+apGroup[apIndex].name+"</option>";
}
s += "</select></td></tr></tbody></table>";
s += "</div>";
s += "<div class='genericcontainer'>";
s += "<div class='containerheader'><h2>AP Installation Mode</h2></div>";
s += "<table class='datatable' cellspacing='0' width='100%'><tbody>";
s += "<td class='labelcell' nowrap> <input type='radio' name='installmode'  class='radiocheckbox' value='default'";
s += (this.apparams.installmode=='default')?"checked='checked'":"";
s += "onClick = 'javascript:void((ApProvision.apparams.installmode = this.value))' >Default</td>";
s += "<td class='labelcell' nowrap> <input type='radio'  class='radiocheckbox' name='installmode'";
s += (this.apparams.installmode=='indoor')?"checked='checked'":"";
s += "value='indoor' onClick = 'javascript:void((ApProvision.apparams.installmode = this.value))'>Indoor</td>";
s += "<td class='labelcell' nowrap> <input type='radio'  class='radiocheckbox' name='installmode'";
s += (this.apparams.installmode=='outdoor')?"checked='checked'":"";
s += "value='outdoor' onClick = 'javascript:void((ApProvision.apparams.installmode = this.value))'>Outdoor</td>";
s += "</tr></tabody></table></div>";
if (WebUtil.ap_num_radios(this.aptype)>0) {
s += "<DIV class='genericcontainer'>";
if (WebUtil.ap_external_antenna_only(this.aptype, "")) {
s += "<DIV class='containerheader'><H2>External Antenna Gain</H2></DIV>";
s += "<table id=\"ap-params-table\" cellspacing=\"0\" class='datatable' width=100%><tr>";
} else {
s += "<DIV class='containerheader'><H2>Antenna Parameters</H2></DIV>";
s += "<table id=\"ap-params-table\" cellspacing=\"0\" class='datatable' width=100%>";
s += "<tr><td width=25% nowrap class='labelcell' colspan='2'><H1>Antenna Selection</H1> <INPUT type = radio index='1' class=radiocheckbox id='option-int-ant' name='intantoption' onclick='ApProvision.antennaselect(\"Internal\"," + bReProvision + ")'";
if (this.apparams.ext_ant.match("Internal")) {
s += " checked";
}
s += "> Internal/Included Antenna</td> ";
s += "<td width=25% nowrap class='labelcell'><H1>&nbsp;</H1><INPUT type = radio index='1' class=radiocheckbox id='option-ext-ant' name='extantoption' onclick='ApProvision.antennaselect(\"External\"," + bReProvision + ")'";
if (this.apparams.ext_ant.match("External")) {
s += " checked";
}
if (!(WebUtil.ap_external_antenna(this.aptype, "A") || WebUtil.ap_external_antenna(this.aptype, "G") ||
WebUtil.ap_external_antenna(this.aptype, "AG"))) {
s += " disabled";
}
s += "> External Antenna</td>";
}
s += "<td class='labelcell'><div id='extantinfo'></div></td></tr>";
s += "</table></div>";
}
if(WebUtil.ap_external_antenna_only(this.aptype, ""))
{
s += "<div class='genericcontainer'>";
s += "<div class='containerheader'><h2>External Antenna Polarization</h2>";
s += "<table cellspacing=\"0\" class='datatable'><tbody>";
s += "<tr><td width=25% nowrap class='labelcell'>External antenna polarization for 5GHz Radio</td>";
s += "<td width=25% nowrap class='labelcell'><input type = radio class=radiocheckbox name='extPolar5Radio' value=0 ";
s += this.apparams.extPolar5Radio==0?'checked':'';
s += ">&nbsp; 0-CO-Polarized</td>";
s += "<td width=50% nowrap class='labelcell'><input type = radio class=radiocheckbox name='extPolar5Radio' value=1 ";
s += this.apparams.extPolar5Radio==1?'checked':'';
s += ">&nbsp; 1-Cross-Polarized</td></tr>";
s += "<tr><td width=25% nowrap class='labelcell'>External antenna polarization for 2.4GHz Radio</td>";
s += "<td width=25% nowrap class='labelcell'><input type = radio class=radiocheckbox name='extPolar2_4Radio' value=0 ";
s += this.apparams.extPolar2_4Radio==0?'checked':'';
s += "/>&nbsp; 0-CO-Polarized</td>";
s += "<td width=50% nowrap class='labelcell'><input type = radio class=radiocheckbox name='extPolar2_4Radio' value=1 ";
s += this.apparams.extPolar2_4Radio==1?'checked':'';
s += "/>&nbsp; 1-Cross-Polarized</td></tr>";
s += "</tbody></table></div></div></br>"
}
if (((this.aptype == "") || WebUtil.ap_local_image(this.aptype))) {
s += "<div class='genericcontainer' id='authentication_method'>";
s += "<div class='containerheader'><h2>Authentication Method</h2></div>";
s += "<table class='datatable'><tbody>";
s += "<tr><td width=25% nowrap class='labelcell'><H1>Remote AP " ;
s += ArciHelper.genOverlibHelp("Remote AP", "For certificate-based RAPs, no need to input the ipsec parameters. \n For PSK-based RAPs, please provide ikepsk, pap user and pap password.")+"</H1>";
var isRA= (this.apFlags.indexOf("R")!=-1);
s+="</td><td><INPUT type = radio class=radiocheckbox name='remote_ap' value='remote' ";
s += isRA ? " checked":"";
s += " onclick='ApProvision.isRemoteAP(\"yes\")'";
s += "/> Yes";
s += "<INPUT type = radio class=radiocheckbox name='remote_ap' value='not_remote' ";
s += !isRA ? " checked":"";
s += " onclick='ApProvision.isRemoteAP(\"no\")'";
s += "/>No</td><td></td><td></td></tr>";
s += "<tr><td width=25% nowrap class='labelcell'><h1>Remote AP Authentication Method</h1></td><td>";
s += "<input type=radio class=radiocheckbox onClick='ApProvision.onChangeAuthMethod(\"ipsec\")' name='authMethod'  value='ipsec'";
s += ( this.apparams.ikepsk.length && this.apparams.papuname.length && this.apparams.pappasswd.length) ? 'checked ' : '';
s += "/>Pre-shared Key" ;
s += "<input type=radio class=radiocheckbox onClick='ApProvision.onChangeAuthMethod(\"cert\")' name='authMethod' value='cert' ";
s += !( this.apparams.ikepsk.length && this.apparams.papuname.length && this.apparams.pappasswd.length) ? 'checked ' : '';
s += "/>Certificate" ;
s +="</td><td></td><td></td></tr>";
s += "<tr><td width=25% nowrap class='labelcell'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;PKCS12 Passphrase</td>";
s += "<td width=25% nowrap><input type=\"text\" name=\"pkcs12\" disabled='true' value=\"" + this.apparams.pkcs12passphrase + "\" ></td>";
s += "<td width=25% ></td>";
s += "<td width=25% nowrap></td></tr>";
var representationVal = this.apparams.ikepskHex == 'No' ? 'Text-based' : 'Hex-based';
var repOptArr = ['Text-based', 'Hex-based'];
var repOpt = "";
var repOptArrLen = repOptArr.length;
for(var k = 0; k < repOptArrLen; k++){
if(repOptArr[k] == representationVal){
repOpt +="<option value='"+repOptArr[k]+"' selected='selected'>"+repOptArr[k]+"</option>";
}else{
repOpt +="<option value='"+repOptArr[k]+"'>"+repOptArr[k]+"</option>";
}
}
s += "<tr><td width=25% nowrap class='labelcell'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Representation Type</td>";
s += "<td width=25% nowrap><select disabled id='repType' onchange='WebUtil.clearPassword(\"ikepsk\", \"confikepsk\");'>"+repOpt+"</select></td>";
s += "<td width=25% ></td>";
s += "<td width=25% nowrap></td></tr>";
s += "<tr><td width=25% nowrap class='labelcell'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;IKE PSK</td>";
s += "<td width=25% nowrap><input type=\"password\" name=\"ikepsk\" value=\"" + this.apparams.ikepsk + "\" onChange='ApProvision.setDflag(\"ipsec\")' ></td>";
s += "<td width=25% nowrap class='labelcell'>Confirm IKE PSK</td>";
s += "<td width=25% nowrap><input type=\"password\" name=\"confikepsk\" value=\"" + this.apparams.ikepsk + "\"></td></tr>";
s += "<tr><td nowrap class='labelcell' colspan='4'><H1>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;User credential assignment&nbsp;";
s += ArciHelper.genOverlibHelp("PAP Username and Password", "Provide one PAP username/password which will be applicable to all the selected APs or individually for each selected AP. Use the generate button to autogenerate these usernames/passwords");
s += "</H1>";
s += "<H4>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<INPUT type ='checkbox' checked class=radiocheckbox name='autoGenChkbox' onclick='ApProvision.enableDisableAutoGenerate()'>&nbsp;Use Automatic Generation</H4>";
s += "<H4>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<INPUT type = radio class=radiocheckbox checked name='optionGlobalUser' onclick='ApProvision.onChangeGlobalandPerAPPAP()'>&nbsp;Global User Name/Password";
s += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp";
s += "<INPUT type = radio class=radiocheckbox name='optionGlobalUser' onclick='ApProvision.onChangeGlobalandPerAPPAP()'>&nbsp;per AP User Name/Password</H4></td><td></td><td></td><td></td></tr>";
s += "<tr><td nowrap class='labelcell'><span id='globaAProw1'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;User Name</span></td>";
s += "<td nowrap colspan='3'><span id='globaAProw2'><input readonly type=\"text\" name=\"uname\" value=\"" + this.apparams.papuname + "\">";
s += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<input type=\"button\" class=\"button\" name=\"Generate\" value=\"Generate\" onclick='ApProvision.AutoGenerateUser(0)'></span></td></tr>";
s += "<tr><td nowrap class='labelcell'><span id='globaAProw3'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Password</span></td>";
s += "<td nowrap><span id='globaAProw4'><input readonly type=\"password\" name=\"passwd\" value=\"" + this.apparams.pappasswd + "\" onChange='ApProvision.setDflag(\"pappasswd\")'>";
s += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<input type=\"button\" class=\"button\" name=\"Generate\" value=\"Generate\" onclick='ApProvision.AutoGeneratePassword(0)'></span></td>";
s += "<td nowrap class='labelcell'><span id='globaAProw5'>Confirm Password</span></td>";
s += "<td nowrap><span id='globaAProw6'><input readonly type=\"password\" name=\"confpasswd\" value=\"" + this.apparams.pappasswd + "\"></span></td></tr>";
s += "<tr><td colspan='4'><span id='perAPList' style='display:none;'>";
s += "<div class='containerheader' style='margin-left:29px;width:96%;'><H2 align='left'>AP List</H2></div>";
s += "<div style='height:100px;width:96%; overflow:auto; margin-left:29px;'>";
s += "<table style='width:100%' id=\"ap-list-users\" class='datatable'>";
s += "<thead><th>&nbsp;</th><th>&nbsp;</th><th>&nbsp;</th><th><input type=\"button\" class=\"button\" name=\"Generate\" value=\"Generate\" onclick='ApProvision.AutoGenerateUser(1)'></th><th><input type=\"button\" class=\"button\" name=\"Generate\" value=\"Generate\" onclick='ApProvision.AutoGeneratePassword(1)'></th><th>&nbsp;</th></thead>";
s += "<tr><th>AP IP Address</th><th>AP Name</th><th>AP Serial No</th><th>User Name</th><th>Password</th><th>Confirm Password</th></tr><tbody>";
for (inti = 0; inti < this.aplist.length; inti++) {
var r = this.aplist[inti];
var index=-1;
for (var i=0; i<this.selaplist.length; i++) {
if (this.selaplist[i] == encodeText(WebUtil.decodeUiValue(r["AP Name"]))) {
index=i;
break;
}
}
s += "<tr>";
for (param_j in r) {
var apIP,apSerialNo,apName;
if ("Current IP" == param_j) {
apIP = r[param_j];
s += "<td>" + apIP + "</td>";
}
if("AP Name" == param_j) {
apName = r[param_j];
s += "<td>" + apName + "</td>";
}
if("Serial #" == param_j) {
apSerialNo = r[param_j];
s += "<td>" + apSerialNo + "</td>";
}
}
s += "<td><input readonly type='text' name='papusername' /></td>";
s += "<td><input readonly type='password' name='pappasswd' onChange='ApProvision.setDflag(\"pappasswd\")'/></td>";
s += "<td><input readonly type='password' name='papconf_passwd' /></td></tr>";
}
s += "</tbody></table></div></span></td></tr>";
}
s += "<tr><td nowrap class='labelcell' colspan='4'>";
s += "<input type='checkbox' class='radiocheckbox' onClick='ApProvision.onChangeAuthMethod(\"pppoe\")' name='authMethod' ";
s += (( this.apparams.pppoeusername.length && this.apparams.pppoepasswd.length)||(this.apparams.pppoechapsecret.length)) ? 'checked ' : '';
s += "/>PPPoE Parameters</td></tr>";
s += "<tr><td width=25% nowrap class='labelcell'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Service Name</td>";
s += "<td width=25% colspan='3' nowrap><input type=\"text\" name=\"pppoesname\" value=\"" + this.apparams.pppoeservicename + "\"></td></tr>";
s += "<tr><td nowrap class='labelcell'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;User Name</td>";
s += "<td nowrap colspan='3'><input type=\"text\" name=\"pppoeuname\" value=\"" + this.apparams.pppoeusername + "\"></td></tr>";
s += "<tr><td nowrap class='labelcell'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Password</td>";
s += "<td nowrap><input type=\"password\" name=\"pppoepasswd\" value=\"" + this.apparams.pppoepasswd + "\" onChange='ApProvision.setDflag(\"pppoe\")'></td>";
s += "<td nowrap class='labelcell'>Confirm Password</td>";
s += "<td nowrap><input type=\"password\" name=\"pppoeconfpasswd\" value=\"" + this.apparams.pppoepasswd + "\"></td></tr>";
s += "<tr><td nowrap class='labelcell'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;CHAP Secret</td>";
s += "<td nowrap><input type=\"password\" name=\"pppoechapsecret\" maxlength='50' value=\"" + this.apparams.pppoechapsecret + "\"></td>";
s += "<td nowrap class='labelcell'>Confirm CHAP Secret</td>";
s += "<td nowrap><input type=\"password\" name=\"pppoechapsecretconfirm\" maxlength='50' value=\"" + this.apparams.pppoechapsecret + "\"></td></tr>";
s += this.dot1x_ap.show(this.apparams);
s += "</tbody></table></div>";
s += "<p></p>";
s += "<DIV id='master_discovery' class='genericcontainer'>";
s += "<DIV class='containerheader'><H2>Master Discovery</H2></DIV>";
s += "<table id=\"adp-table\" cellspacing=\"0\" class='datatable'><tbody>";
s += "<tr><td nowrap class='labelcell'><INPUT class=radiocheckbox id='option-adp' onClick=ApProvision.setADPOption(0) type=radio name='adpoption'";
if (0 == this.useadp)
s += " checked";
s += "> Use AP Discovery Protocol</td><td colspan='3'>&nbsp;</td></tr>";
s += "<tr>";
s += "<td width=25% nowrap class='labelcell'><INPUT class=radiocheckbox id='option-masterip' onClick=ApProvision.setADPOption(1) type=radio name='adpoption'";
if (1 == this.useadp)
s += " checked";
s += "> Master " + WebUtil.switchKeyword+" IP Address/DNS name &nbsp;";
s += ArciHelper.genOverlibHelp("Master "+WebUtil.switchKeyword, this.masdesc);
s += "</td><td width=25% nowrap><input type=\"text\" name=\"masterip\" value=\"" + this.apparams.masterip + "\" onkeyup=\"ApProvision.reflectDataTftpServer(this.value);\"></td>";
s += "<td width=25% nowrap class='labelcell'>";
s += "TFTP Server &nbsp;";
s += ArciHelper.genOverlibHelp("TFTP Server", this.hostipdesc);
s += "</td><td width=25% nowrap><input type=\"text\" name=\"hostip\" value=\"" + this.apparams.serverip + "\"></td>";
s += "</tr>";
s += "<tr><td nowrap class='labelcell'><INPUT class=radiocheckbox id='option-dns' onClick=ApProvision.setADPOption(2) type=radio name='adpoption'";
if (2 == this.useadp)
s += " checked";
s += "> Host "+WebUtil.switchKeyword+" Name &nbsp;";
s += ArciHelper.genOverlibHelp("Host "+WebUtil.switchKeyword+" Name",
this.hostnamedesc);
s += "</td><td nowrap><input type=\"text\" name=\"hostname\" value=\"" + this.apparams.servername + "\"></td>";
s += "<TD width=25% nowrap class='labelcell'>Master "+WebUtil.switchKeyword+" IP Address/DNS name &nbsp;";
s += ArciHelper.genOverlibHelp("Master "+WebUtil.switchKeyword, this.masdesc);
s += "</TD><td width=25% nowrap><input type=\"text\" name=\"masterip\" value=\"" + this.apparams.masterip + "\"></TD></tr>";
s += "</tbody></table></div>";
s += "<p></p>";
s += "<DIV id='ip_settings' class='genericcontainer'>";
s += "<DIV class='containerheader'><H2>IP Settings</H2></DIV>";
s += "<table id=\"ap-ip-table\" cellspacing=\"0\" class='datatable' width='100%'>";
s += "<tbody>";
s += "<tr><td nowrap class='labelcell'>Uplink Vlan</td>";
s += "<td colspan=3><input type=\"text\" name=\"uplinkvlan\" value=\"" + this.apparams.uplinkVlan + "\"></td></tr>";
var ip_static = ("" != this.apparams.ipaddr || "" != this.apparams.ipaddrV6);
s += "<tr><td width=25% nowrap class='labelcell'><INPUT class=radiocheckbox id='option-dhcp' onClick=ApProvision.setIPOption(true) type=radio name='ipoption'";
if (!ip_static)
s += " checked";
s += ">";
s += "Obtain IP Address Using DHCP</td><td width=25%></td><td width=25%></td><td width=25%></td></tr>";
s += "<tr><td nowrap class='labelcell'><INPUT class=radiocheckbox";
if (this.aplist.length>1)
s += " DISABLED ";
s += " id='option-static' onClick=ApProvision.setIPOption(false) type=radio name='ipoption'";
if (ip_static)
s += " checked";
s += ">";
s += "Use the following IP Address</td></tr>";
var sip= ("" == this.apparams.ipaddr)? "" : this.apparams.ipaddr;
s += "<tr><td nowrap class='labelcell'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;IP Address</td>";
s += "<td nowrap><input type=\"text\" disabled='true' name=\"ipaddr\" value=\"" + sip + "\"></td>";
s += "<td nowrap class='labelcell'>Subnet Mask</td>";
s += "<td nowrap><input type=\"text\" name=\"netmask\" disabled='true' value=\"" + this.apparams.netmask + "\"></td></tr>";
s += "<tr><td nowrap class='labelcell'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Gateway IP Address</td>";
s += "<td nowrap><input type=\"text\" name=\"gatewayip\" disabled='true' value=\"" + this.apparams.gateway + "\"></td></tr>";
s += "<tr><td nowrap class='labelcell'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;DNS IP Address</td>";
s += "<td nowrap><input type=\"text\" name=\"dnsip\" value=\"" + this.apparams.dns + "\"></td>";
s += "<td nowrap class='labelcell'>Domain Name</td>";
s += "<td nowrap><input type=\"text\" name=\"domain\" value=\"" + this.apparams.domain + "\"></td></tr>";
s += "<tr><td nowrap class='labelcell'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;IPv6 Address/Prefix-length</td>";
var IPV6add_pref = this.apparams.ipaddrV6;
if(IPV6add_pref.length>0)
IPV6add_pref += "/" + this.apparams.IPV6pref;
s += "<td nowrap><input type=\"text\" name=\"ipaddrV6\" disabled='true' value=\"" + IPV6add_pref + "\"></td></tr>";
s += "<tr><td nowrap class='labelcell'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Gateway IPv6 Address</td>";
s += "<td nowrap><input type=\"text\" name=\"gatewayipV6\" disabled='true' value=\"" + this.apparams.gatewayV6 + "\"></td></tr>";
s += "<tr><td nowrap class='labelcell'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;DNS IPv6 Address</td>";
s += "<td nowrap><input type=\"text\" name=\"dnsipV6\" disabled='true' value=\"" + this.apparams.dnsV6 + "\"></td></tr>";
s += "</tbody></table></div>";
s += "<div id='sch_mode' class='genericcontainer'>";
s += "<div class='containerheader'><h2>Single Chain Mode</h2></div>";
s += "<table class='datatable' width='100%'><tbody>";
s += "<tr><td class='labelcell' width='25%'>Enable for Radio-0</td>";
s += "<td><input type='checkbox' class='radiocheckbox' ";
s += this.apparams.sch_mode_radio0.match("1") ? "checked='checked'": "";
s += " name='sch_mode_radio0'/></td>";
s += "<td class='labelcell' width='25%'>Enable for Radio-1</td>";
s += "<td><input type='checkbox' class='radiocheckbox' ";
s += this.apparams.sch_mode_radio1.match("1") ? "checked='checked'": "";
s += "name='sch_mode_radio1'/></td></tr>";
s += "</tbody></table>";
s += "</div>";
if(WebUtil.ap_num_usbs(this.aptype)) {
var tevdos = this.evdo_dev.getList();
var evdos = this.evdo_dev.getUniqueList(tevdos);
evdos["--"] = "--";
var evdo_tabs = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
s += "<div class='genericcontainer' id='usbParams'>";
s += "<div class='containerheader'><h2>USB Settings</h2></div>";
s += "<table class='datatable'><tbody>";
s += "<tr><td class='labelcell'>";
s += "<input type='checkbox' class='radiocheckbox' name='chkUSBParam' onClick='ApProvision.evdo_dev.chUsbSetting() ' />";
s += "&nbsp;USB Parameters</td></tr>";
s += "<tr><td class='labelcell' width='25%'>"+evdo_tabs+"Device</td><td>";
s += "<select name='evdo_devices' onChange='ApProvision.evdo_dev.onChangeDev(this)'>";
for(var ix_evdo=0; ix_evdo<tevdos.length; ix_evdo++) {
var dstr = tevdos[ix_evdo]["model"] + " (" + tevdos[ix_evdo]["carrier"]+")";
var vstr = tevdos[ix_evdo]["device_type"];
s += "<option value='"+vstr+"'>"+dstr+"</option>";
}
s += "</select></td>";
s += "<td class='labelcell' width='25%'>TTY Device Data Path</td>";
s += "<td width='25%'><input type='text' name='ttyPath' /></td></tr>";
s += "<tr><td class='labelcell' width='25%'>"+evdo_tabs+"TTY Device Control Path</td>";
s += "<td width='25%'><input type='text' name='ttyControlPath' /></td>";
s += "<td class='labelcell' width='25%'>Initialization String</td>";
s += "<td width='25%'><input type='text' name='init_string' maxlength='256' /></td></tr>";
s += "<tr><td class='labelcell' width='25%'>"+evdo_tabs+"Device Identifier</td>";
s += "<td width='25%'><input type='text' name='identifier' maxlength='256' /></td>";
s += "<td class='labelcell'>Device Type</td>";
s += "<td><select name='evdo_types'>";
for(ix_evdo in evdos) {
var str = evdos[ix_evdo];
s += "<option value='"+str+"'>"+str+"</option>";
}
s += "</select></td></tr>";
s += "<tr><td class='labelcell'>"+evdo_tabs+"Dial String</td>";
s += "<td><input type='text' name='dial_string' maxlength='256' /></td>";
s += "<td class='labelcell'>PPP Username</td>";
s += "<td colspan='3'><input type='text' name='ppp_username' /></td></tr>";
s += "<tr><td class='labelcell'>"+evdo_tabs+"PPP Password</td>"
s += "<td><input type='password' name='ppp_passwd' /></td>";
s += "<td class='labelcell'>Confirm PPP Password</td>";
s += "<td><input type='password' name='c_ppp_passwd' /></td></tr>";
s += "<tr><td class='labelcell'>"+evdo_tabs+"Modeswitch</td>"
s += "<td><input type='text' name='usbmodeswitch' value=\"" + this.apparams.usbmodeswitch + "\" /></td>";
s += "<td class='labelcell'></td>";
s += "<td></td></tr>";
s += "<tr><td class='labelcell'>" + evdo_tabs + "Cellular NW Preference</td>";
s += "<td><select name='evdo_preference'>";
s += "<option value='3g-only' " + (this.apparams.evdoPref == '3g-only' ? "selected": '') + ">3g-only</option>";
s += "<option value='4g-only' " + (this.apparams.evdoPref == '4g-only' ? "selected": '') + ">4g-only</option>";
s += "<option value='advanced' " + (this.apparams.evdoPref == 'advanced' ? "selected": '') + ">advanced</option>";
s += "<option value='auto' " + (this.apparams.evdoPref == 'auto' ? "selected": '') + ">auto</option>";
s += "</select></td></tr>";
s += "<tr><td class='labelcell'>"+evdo_tabs+"Link Priority Ethernet</td>"
s += "<td><input type='text' name='ethernet_priority' value=\"" + this.apparams.ethPriority + "\" /></td>";
s += "<td class='labelcell'>Link Priority Cellular</td>";
s += "<td><input type='text' name='cellular_priority' value=\"" + this.apparams.celPriority + "\" /></td></tr>";
s += "<tr><td class='labelcell'>" + evdo_tabs + "USB storage for CSR/Key</td>";
s += "<td><input type='checkbox' class='radiocheckbox' ";
s += (this.apparams.usbcsrkeystorage && this.apparams.usbcsrkeystorage.toLowerCase() === 'yes') ? "checked='checked'": "";
s += " name='check_usb_storage_csrkey' /></td></tr>";
s += "</tbody></table>";
s += "</div>";
}
s += "<div class='genericcontainer' id='aplist'>";
s += this.getAPList(bReProvision);
s += "</div>";
s += "<div id=togglecommands><br><div id=commands-container>"
s += "<div class='genericontainer' align='right'>";
s += "<INPUT type=\"button\" class=\"button\" onClick=\"ApProvision.endReProgram(" + bReProvision + ")\" name=\"Apply\"";
if(!this.built_in_ap) {
apply_btn_str += " and Reboot";
}
s += "value=\""+apply_btn_str+"\">&nbsp;<INPUT type=\"button\" class=\"button\"";
s +=
" name=\"Cancel\" value=\"Cancel\" onClick=\""+this.cancelCallback+"\"></div>";
s += "<div id='result'>&nbsp;</div>";
s += "<div class=containerheader><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"ApProvision.toggleCommands(this);\">View Commands</a></div>";
s += "<div id=commands></div>";
s += "</form>";
s += "</div></div>";
vm.innerHTML = s;
WebUtil.nonConfigShow('displayArea', true);
WebUtil.sortOptions(document.getElementsByName("apgroup")[0]);
if(WebUtil.ap_num_usbs(this.aptype)) {
this.evdo_dev.initLoad();
this.evdo_dev.chUsbSetting();
}
this.getSelectedApMeshRole();
this.dot1x_ap.onDot1xClicked();
var chosen="";
var rAP=document.getElementsByName("remote_ap");
for (var i = 0; i <rAP.length; i++) {
if (rAP[i].checked)
{
chosen = rAP[i].value;
}
}
var authMethods=document.getElementsByName("authMethod");
if(chosen=="remote") {
this.enableIpSec(true);
authMethods[0].disabled=false;
authMethods[1].disabled=false;
} else {
this.enableIpSec(false);
authMethods[0].disabled=true;
authMethods[1].disabled=true;
}
if(!this.built_in_ap) {
if (((this.aptype == "") || WebUtil.ap_local_image(this.aptype))) {
if (this.apparams.remoteAP == "Yes" && ( this.apparams.ikepsk.length && this.apparams.papuname.length && this.apparams.pappasswd.length)) {
this.onChangeAuthMethod("ipsec");
} else if (this.apparams.remoteAP == "Yes" && !( this.apparams.ikepsk.length && this.apparams.papuname.length && this.apparams.pappasswd.length)) {
this.onChangeAuthMethod("cert");
} else {
this.onChangeAuthMethod("pppoestrap");
}
}
this.setADPOption(this.useadp);
this.setIPOption(("" == this.apparams.nm));
}
if ((this.aptype == "") || WebUtil.ap_external_antenna(this.aptype, ""))
{
this.antennaselect(this.apparams.ext_ant, bReProvision);
}
if ((WebUtil.ap_diversity(this.aptype, "A") &&
((WebUtil.ap_optional_external_antenna(this.aptype, "A") &&
(this.apparams.ext_ant == "External")) ||
WebUtil.ap_external_antenna_only(this.aptype, "A"))) ||
(!bReProvision && this.aptype == ""))
{
this.diversityselect("A", this.apparams.a_ant_sel, bReProvision);
}
if ((WebUtil.ap_diversity(this.aptype, "G") &&
((WebUtil.ap_optional_external_antenna(this.aptype, "G") &&
(this.apparams.ext_ant == "External")) ||
WebUtil.ap_external_antenna_only(this.aptype, "G"))) ||
(!bReProvision && this.aptype == ""))
{
this.diversityselect("G", this.apparams.g_ant_sel, bReProvision);
}
if(this.built_in_ap) {
var vm=null, ix=0;
var __div_list__ = new Array("authentication_method", "master_discovery", "ip_settings");
for(ix=0; ix<__div_list__.length; ix++) {
vm = document.getElementById(__div_list__[ix]);
if(vm) {
vm.style.display = "none";
}
}
for(ix=0; ix<this.aplist.length; ix++) {
try{
vm = document.getElementsByName("sysloc_"+ix)[0];
WebUtil.disableTextField(vm);
} catch(e) { ; }
}
}
}
this.isRemoteAP=function(isRemote) {
var authMethods=document.getElementsByName("authMethod");
var pkcs12Obj=document.getElementsByName("pkcs12")[0];
var repType = document.getElementById("repType");
if(isRemote=="yes") {
authMethods[0].disabled=false;
authMethods[1].disabled=false;
authMethods[0].checked = true;
repType.disabled=false;
if(authMethods[1].checked == true)
WebUtil.enableTextField(pkcs12Obj);
else
WebUtil.enableTextField(pkcs12Obj, false);
this.enableIpSec(true);
if(WebUtil.ap_num_usbs(this.aptype)) {
var USBParam = document.getElementsByName('chkUSBParam')[0];
USBParam.disabled = false;
}
} else {
authMethods[0].disabled=true;
authMethods[1].disabled=true;
repType.disabled=true;
WebUtil.enableTextField(pkcs12Obj, false);
this.enableIpSec(false);
if(WebUtil.ap_num_usbs(this.aptype)) {
var USBParam = document.getElementsByName('chkUSBParam')[0];
USBParam.disabled = true;
USBParam.checked = false;
}
}
}
this.enableIpSec=function(flag) {
var ikepsk     = document.getElementsByName('ikepsk')[0];
var ikepskHex = document.getElementById('repType');
var confikepsk = document.getElementsByName('confikepsk')[0];
var uname      = document.getElementsByName('uname')[0];
var passwd     = document.getElementsByName('passwd')[0];
var confpasswd = document.getElementsByName('confpasswd')[0];
var genUser    = document.getElementsByName('Generate')[0];
var genPwd     = document.getElementsByName('Generate')[1];
var autoGenChk =document.getElementsByName("autoGenChkbox")[0];
var optionGU1= document.getElementsByName("optionGlobalUser")[0];
var optionGU2= document.getElementsByName("optionGlobalUser")[1];
var ipsecP	   = document.getElementsByName('authMethod')[0];
var papUser_allAP = document.getElementsByName("papusername");
var papPwd_allAP = document.getElementsByName("pappasswd");
var papconfPwd_allAP = document.getElementsByName("papconf_passwd");
if(flag) {
WebUtil.enableTextField(ikepsk);
WebUtil.enableTextField(confikepsk);
WebUtil.enableTextField(uname);
WebUtil.enableTextField(passwd);
WebUtil.enableTextField(confpasswd);
genUser.disabled=false;
genPwd.disabled=false;
ikepskHex.value  = this.apparams.ikepskHex == 'No' ? 'Text-based' : 'Hex-based';
ikepsk.value     = this.apparams.ikepsk;
confikepsk.value = this.apparams.ikepsk;
uname.value      = this.apparams.papuname;
passwd.value     = this.apparams.pappasswd;
confpasswd.value = this.apparams.pappasswd;
for(var j=0; j<papUser_allAP.length; j++) {
WebUtil.enableTextField(papUser_allAP[j]);
WebUtil.enableTextField(papPwd_allAP[j]);
WebUtil.enableTextField(papconfPwd_allAP[j]);
}
this.secFlag.ikepsk = false;
this.secFlag.pappasswd = false;
genUser.disabled=false;
genPwd.disabled=false;
autoGenChk.disabled=false;
optionGU1.disabled=false;
optionGU2.disabled=false;
} else {
WebUtil.enableTextField(ikepsk, false);
WebUtil.enableTextField(confikepsk, false);
WebUtil.enableTextField(uname, false);
WebUtil.enableTextField(passwd, false);
WebUtil.enableTextField(confpasswd, false);
genUser.disabled=true;
genPwd.disabled=true;
autoGenChk.disabled=true;
optionGU1.disabled=true;
optionGU2.disabled=true;
for(var j=0; j<papUser_allAP.length; j++) {
papUser_allAP[j].value = "";
papPwd_allAP[j].value = "";
papconfPwd_allAP[j].value = "";
WebUtil.enableTextField(papUser_allAP[j], false);
WebUtil.enableTextField(papPwd_allAP[j], false);
WebUtil.enableTextField(papconfPwd_allAP[j], false);
}
ikepsk.value     = "";
confikepsk.value = "";
uname.value      = "";
passwd.value     = "";
confpasswd.value = "";
}
}
this.onChangeAuthMethod = function(authType) {
var authMethod = document.getElementsByName('authMethod');
var pppoesname = document.getElementsByName('pppoesname')[0];
var pppoeuname = document.getElementsByName('pppoeuname')[0];
var pppoepasswd = document.getElementsByName('pppoepasswd')[0];
var pppoeconfpasswd = document.getElementsByName('pppoeconfpasswd')[0];
var repType = document.getElementById("repType");
var pppoe_id = 2;
var chapSecret = document.getElementsByName('pppoechapsecret')[0];
var chapSecretConf = document.getElementsByName('pppoechapsecretconfirm')[0];
if((authType.match("ipsec")||authType.match("cert"))) {
var pkcs12Obj=document.getElementsByName("pkcs12")[0];
if(authType.match("ipsec")) {
this.enableIpSec(true);
repType.disabled=false;
WebUtil.enableTextField(pkcs12Obj, false);
} else {
this.enableIpSec(false);
repType.disabled=true;
WebUtil.enableTextField(pkcs12Obj);
}
}
if(authType.match("pppoe")) {
if(authMethod[pppoe_id].checked) {
WebUtil.enableTextField(pppoesname);
WebUtil.enableTextField(pppoeuname);
WebUtil.enableTextField(pppoepasswd);
WebUtil.enableTextField(pppoeconfpasswd);
WebUtil.enableTextField(chapSecret);
WebUtil.enableTextField(chapSecretConf);
pppoesname.value      = this.apparams.pppoeservicename;
pppoeuname.value      = this.apparams.pppoeusername;
pppoepasswd.value     = this.apparams.pppoepasswd;
pppoeconfpasswd.value = this.apparams.pppoepasswd;
chapSecret.value = this.apparams.pppoechapsecret;
chapSecretConf.value = this.apparams.pppoechapsecret;
this.secFlag.pppoe = false;
} else {
WebUtil.enableTextField(pppoesname, false);
WebUtil.enableTextField(pppoeuname, false);
WebUtil.enableTextField(pppoepasswd, false);
WebUtil.enableTextField(pppoeconfpasswd, false);
WebUtil.enableTextField(chapSecret, false);
WebUtil.enableTextField(chapSecretConf, false);
pppoesname.value      = "";
pppoeuname.value      = "";
pppoepasswd.value     = "";
pppoeconfpasswd.value = "";
chapSecret.value = "";
chapSecretConf.value = "";
}
}
}
this.onChangeGlobalandPerAPPAP = function() {
var optionGlobalUserObj = document.getElementsByName('optionGlobalUser');
var showHideObj1 = document.getElementById("globaAProw1");
var showHideObj2 = document.getElementById("globaAProw2");
var showHideObj3 = document.getElementById("globaAProw3");
var showHideObj4 = document.getElementById("globaAProw4");
var showHideObj5 = document.getElementById("globaAProw5");
var showHideObj6 = document.getElementById("globaAProw6");
var showHideObj7 = document.getElementById("perAPList");
if(optionGlobalUserObj[0].checked) {
showHideObj7.style.display = "none";
showHideObj1.style.display = "";
showHideObj2.style.display = "";
showHideObj3.style.display = "";
showHideObj4.style.display = "";
showHideObj5.style.display = "";
showHideObj6.style.display = "";
} else {
showHideObj7.style.display = "";
showHideObj1.style.display = "none";
showHideObj2.style.display = "none";
showHideObj3.style.display = "none";
showHideObj4.style.display = "none";
showHideObj5.style.display = "none";
showHideObj6.style.display = "none";
}
}
this.AutoGenerateUser = function(bMultiple) {
ApProvision.setDflag("pappasswd");
var d = new Date();
if(bMultiple) {
if (this.aplist.length) {
for(var i=0; i<this.aplist.length; i++) {
var autoUser = i + "u_" + d.getTime();
document.getElementsByName("papusername")[i].value = autoUser;
}
}
} else {
var autoUser = "u_" + d.getTime();
document.getElementsByName('uname')[0].value = autoUser;
}
this.bInsertIntoDB = true;
}
this.AutoGeneratePassword = function(bMultiple) {
ApProvision.setDflag("pappasswd");
var d = new Date();
if(bMultiple) {
if (this.aplist.length) {
for(var i=0; i<this.aplist.length; i++) {
var autoPwd = "p_" + d.getTime();
document.getElementsByName("pappasswd")[i].value = autoPwd;
document.getElementsByName("papconf_passwd")[i].value = autoPwd;
}
}
} else {
var autoPwd = "p_" + d.getTime();
document.getElementsByName('passwd')[0].value = autoPwd;
document.getElementsByName('confpasswd')[0].value = autoPwd;
}
this.bInsertIntoDB = true;
}
this.enableDisableAutoGenerate = function() {
var autoGenerateChkbox = document.getElementsByName('autoGenChkbox');
var GenButtonObj = document.getElementsByName("Generate");
var ClearText1 = document.getElementsByName('uname')[0];
var ClearText2 = document.getElementsByName('passwd')[0];
var ClearText3 = document.getElementsByName('confpasswd')[0];
var ClearText4 = document.getElementsByName("papusername");
var ClearText5 = document.getElementsByName("pappasswd");
var ClearText6 = document.getElementsByName("papconf_passwd");
ClearText1.value = "";
ClearText2.value = "";
ClearText3.value = "";
if(autoGenerateChkbox[0].checked) {
for(var i=0; i<GenButtonObj.length; i++) {
GenButtonObj[i].disabled = false;
this.bInsertIntoDB = true;
}
ClearText1.readOnly = true;
ClearText2.readOnly = true;
ClearText3.readOnly = true;
for(var j=0; j<ClearText4.length; j++) {
ClearText4[j].readOnly = true;
ClearText4[j].value = "";
ClearText5[j].readOnly = true;
ClearText5[j].value = "";
ClearText6[j].readOnly = true;
ClearText6[j].value = "";
}
} else {
for(var i=0; i<GenButtonObj.length; i++) {
GenButtonObj[i].disabled = true;
this.bInsertIntoDB = false;
}
ClearText1.readOnly = false;
ClearText2.readOnly = false;
ClearText3.readOnly = false;
for(var j=0; j<ClearText4.length; j++) {
ClearText4[j].value = "";
ClearText4[j].readOnly = false;
ClearText5[j].value = "";
ClearText5[j].readOnly = false;
ClearText6[j].value = "";
ClearText6[j].readOnly = false;
}
}
}
this.isMacExisting = function(MAC, apgroup, apname) {
var cmd = "show whitelist-db rap mac-address " + MAC;
var dataNode = null;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (dataNode == null) {
alert("Error in getting '" + cmd + "' data: " + WebUtil.isError(dataNode));
return null;
}
if (dataNode.lastChild &&
dataNode.lastChild.firstChild &&
dataNode.lastChild.firstChild.data.match(new RegExp(/^\s*AP\s+Entries:\s+1\s*$/)))
if (dataNode.childNodes[1].lastChild.childNodes[1].firstChild.data == apgroup &&
dataNode.childNodes[1].lastChild.childNodes[2].firstChild.data == apname) {
return 0
} else {
return 1
}
else
return 2;
}
this.isDBUserExisting = function(User) {
var cmd;
var dataNode = null;
if (!User || User.match(new RegExp(/^\s*$/))) {
return false;
} else
cmd = "show local-userdb username " + User;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (dataNode == null) {
alert("Error in getting '" + cmd + "' data: " + WebUtil.isError(dataNode));
return null;
}
if (dataNode.lastChild &&
dataNode.lastChild.firstChild &&
dataNode.lastChild.firstChild.data.match(new RegExp(/^\s*User\s+Entries:\s+1\s*$/)))
return true;
else
return false;
}
this.validateIKEPSKApplicable = function() {
var optionGlobalUserObj = document.getElementsByName('optionGlobalUser');
var ikepsk = document.getElementsByName('ikepsk')[0].value;
var confikepsk = document.getElementsByName('confikepsk')[0].value;
if (ikepsk == "" || confikepsk == "")
return false;
if(optionGlobalUserObj[1].checked) {
var papUser_allAP = document.getElementsByName("papusername");
var papPwd_allAP = document.getElementsByName("pappasswd");
var papconfPwd_allAP = document.getElementsByName("papconf_passwd");
for(var i=0; i<papUser_allAP.length; i++) {
if (papUser_allAP[i].value == "" || papPwd_allAP[i].value == ""
|| papconfPwd_allAP[i].value == "") {
return false;
}
}
} else if(optionGlobalUserObj[0].checked) {
var uname = document.getElementsByName('uname')[0].value;
var passwd = document.getElementsByName('passwd')[0].value;
var confpasswd = document.getElementsByName('confpasswd')[0].value;
if (uname == "" || passwd == "" || confpasswd == "") {
return false;
}
}
return true;
}
this.validateIKEPSK_ifEntered = function() {
var optionGlobalUserObj = document.getElementsByName('optionGlobalUser');
var ikepsk = document.getElementsByName('ikepsk')[0].value;
var confikepsk = document.getElementsByName('confikepsk')[0].value;
var chosen="";
var rAP=document.getElementsByName("remote_ap");
for (var i = 0; i <rAP.length; i++) {
if (rAP[i].checked) {
chosen = rAP[i].value;
}
}
var authMethods=document.getElementsByName("authMethod");
if((chosen != "remote")||(chosen == "remote" && authMethods[1].checked == true)) {
return true;
}
if(optionGlobalUserObj[1].checked) {
var papUser_allAP = document.getElementsByName("papusername");
var papPwd_allAP = document.getElementsByName("pappasswd");
var papconfPwd_allAP = document.getElementsByName("papconf_passwd");
for(var i=0; i<papUser_allAP.length; i++) {
if (ikepsk != "" && confikepsk != "" && papUser_allAP[i].value != ""
&& papPwd_allAP[i].value != "" && papconfPwd_allAP[i].value != "") {
} else {
return false;
}
}
} else if (optionGlobalUserObj[0].checked) {
var hexaSts = "";
var uname = document.getElementsByName('uname')[0].value;
var passwd = document.getElementsByName('passwd')[0].value;
var confpasswd = document.getElementsByName('confpasswd')[0].value;
var ikepskHex = document.getElementById('repType').value;
var hexReg = new RegExp( /^[0-9A-Fa-f]+$/ );
if(ikepskHex.toLowerCase() == 'hex-based' && ikepsk != "" && ikepsk == confikepsk && !hexReg.test(ikepsk)){
hexaSts = 'notmatched';
return hexaSts;
}
if (ikepsk != "" && confikepsk != "" && uname != "" && confpasswd != "" && passwd != "") {
} else {
return false;
}
}
return true;
}
this.getHTML = function(bBack)
{
var q = new JsxwQuery();
var clmode = q.getValue("class");
if (!clmode || clmode == "reprovision" || clmode == "provision" )
this.reProvision(bBack, false);
else if (clmode && clmode == "unprovisioned")
this.reProvision(bBack, true);
else if (clmode && clmode == "duplicates") {
this.duplicates= true;
this.reProvision(bBack, false);
}
}
this.addProvisionSubnetForm = function() {
var s =
"<p><DIV class=genericcontainer><div class=containerheader><H3>Provisioning Subnet</H3></div>";
s += "<table class='datatable'><tbody><tr>";
s += "<td nowrap class='labelcell'>Subnet</td>";
s += "<td nowrap><input type=\"text\" name=\"psn\" value=\"" +
this.psn + "\"></td>";
s += "<td nowrap class='labelcell'>Netmask</td>";
s += "<td nowrap><input type=\"text\" name=\"pnm\" value=\"" +
this.pnm + "\"></td></tr>";
s += "</tbody></table></div></p>";
return s;
}
this.createPage = function(bBack, bUnProvisioned) {
if (this.aplist_refresher)
clearTimeout(this.aplist_refresher);
WebUtil.nonConfigShow("sidenavcontainer", false);
var vm = WebUtil.nonConfigShow("displayArea", false);
var vm = WebUtil.nonConfigShow("sidenavcontainer", true);
this.reProvision = false;
ArciNavList.setActive("AP Install");
var strHtml = "";
strHtml = "<h2 class='sectiontitle'><em> Wireless > AP Installation > </em> Provision </h2>";
strHtml += this.addProvisionSubnetForm();
var s = portmap.getHTML(false, "");
if ("" == s)
{
alert("Server returned error");
return ;
}
strHtml += s;
vm.innerHTML = s;
this.getApParameters(false, true);
this.addToolbar("ApProvision.provisionAP(false," + bBack + ")",
"ApProvision.getApParameters(true, false)");
}
this.clearAPParams = function() {
WebUtil.execXml(WebUtil.execCommandContextXml +
"?clear provisioning-params" );
}
this.cancelProvision = function(bBack, bUnProvisioned) {
this.clearApList(false);
this.pc_Aps.reset_sel();
this.reProvision(bBack, bUnProvisioned);
}
this.reProvision = function(bBack, bUnProvisioned) {
this.useadp=-1;
if (this.aplist_refresher)
clearTimeout(this.aplist_refresher);
WebUtil.nonConfigShow("sidenavcontainer", false);
WebUtil.nonConfigShow("sidenavcontainer", true);
this.bReProvision = true;
this.bUnProvisioned = bUnProvisioned;
if (!bBack)
this.ap_nam = "";
ArciNavList.setActive("AP Install");
var vm = WebUtil.show("displayArea", true);
var strHtml = "";
strHtml += "<h2 class='sectiontitle'><em> Wireless > AP Installation > </em> Provisioning </h2>";
strHtml += ConfigSwitchHeader.getApInstallationHeaderHTML("pr");
strHtml += "<div id='tabcontentscontainer'>";
strHtml += this.addSearch();
strHtml += "<div id='apdisplay' class='genericcontainer'></div>";
strHtml += "<div id='toolbar' class='containerheader'></div>";
strHtml += "<div id='status-ind' class='containerheader'></div>";
strHtml += "</div>";
vm.innerHTML = strHtml;
WebUtil.sortOptions(document.getElementsByName("apgroup")[0]);
if (!bBack)
this.reprovlist = ApReboot.getAllAps(this.locn, this.ip,
this.start, this.pageSize, this.bUnProvisioned,
this.sorter1, this.status);
this.pc_Aps.ins_data(this.reprovlist);
this.reprovlist = this.pc_Aps.cp_sel_chkbox(this.reprovlist);
this.populateAps();
if (bBack) {
var cb = document.getElementsByName("checkr");
for (var inti = 0; inti < this.reprovlist.length; inti++) {
if (this.reprovlist[inti].name == this.ap_nam) {
var j = inti;
if (cb && cb[j]) {
cb[j].checked = true;
this.selectRadioRow(cb[j]);
}
break;
}
}
}
var checkboxes = document.getElementsByName("checkb");
this.pc_Aps.highlightRows(checkboxes);
var fn = "ApProvision.cancelProvision("+bBack+", "+bUnProvisioned+")";
this.addToolbar("ApProvision.provisionAP(true," + bBack + ")", fn);
this.getApParameters(false, false);
ApReboot.toggleSearch();
}
this.showTabSelection = function(opt) {
var tableHTML = "<h2 class=sectiontitle></h2>";
var choiceNP = ("NP" == opt) ? "class=active " : "";
var choiceRP = ("RP" == opt) ? "class=active " : "";
tableHTML += "<UL id=tablist>";
tableHTML += "<LI id=header-1><A " + choiceNP +
"href=\"/screens/switch/switch_action.html?mode=actionprogramap&class=provision\">Provision</A>";
tableHTML += "<LI id=header-1><A " + choiceRP +
"href=\"/screens/switch/switch_action.html?mode=actionprogramap&class=reprovision\">Re-Provision</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
this.searchAps = function() {
this.start = 0;
this.pageSize = parseInt(document.getElementsByName(
".input.page-size")[0].value);
this.locn = "";
this.ip = "";
this.locn = document.getElementsByName('apgroup')[0].value;
this.apname = document.getElementsByName('apname')[0].value;
this.ip = document.getElementsByName('ipaddr')[0].value;
this.reprovlist = ApReboot.getAllAps(this.locn, this.ip, this.start,
this.pageSize, this.bUnProvisioned, this.sorter1, this.status, this.apname, true);
this.populateAps();
}
this.addSearch = function() {
var tableHTML =
"<DIV id=\"searchcontainer\" class='genericcontainer' style=\"display:block\">";
var apGroup = ApUtil.getApGroup();
tableHTML +=
"<DIV class='containerheader'><H3 align='left'>Search</H3><A class='searchagain' href='javascript:void(ApReboot.toggleSearch())' style='right:15px' >Hide</A></DIV>";
tableHTML += "<form id=\"rapform\">";
tableHTML +=
"<table id=\"rap-search-table\" cellspacing=\"0\" class='datatable'>";
tableHTML +=
"<TBODY><TR><TD nowrap class='labelcell'>AP Group</td>";
tableHTML += "<td nowrap><select name='apgroup'>";
tableHTML += "<option value='any'>Any</option>";
for( var i=0; i<apGroup.length; i++ ) {
tableHTML += "<option value='"+apGroup[i].name+"'>"+apGroup[i].name+"</option>";
}
tableHTML += "</select></td>";
tableHTML += "<td nowrap class='labelcell'>AP Name</td>";
tableHTML += "<td nowrap><input type='text' name='apname' size='20' /></td>";
tableHTML += "<TD nowrap class='labelcell'>IP Address</TD>";
tableHTML += "<td nowrap><input type='text' name='ipaddr' size='20' value='" + this.ip + "'></TD></TR>";
tableHTML += "</TBODY></TABLE>";
tableHTML += "<CENTER><TABLE class='datatable'><TR>";
tableHTML += "<TD align='center' colspan='4'>Number of results per page: ";
tableHTML += "<SELECT name=\".input.page-size\" onChange=\"ApProvision.searchAps()\">";
tableHTML += "<OPTION value=\"5\">5";
tableHTML += "<OPTION value=\"10\" selected>10";
tableHTML += "<OPTION value=\"25\">25";
tableHTML += "<OPTION value=\"50\">50";
tableHTML += "<OPTION value=\"100\">100";
tableHTML += "</SELECT>&nbsp;";
tableHTML += "<TD><INPUT type=\"button\" class=\"button\" onClick=\"ApProvision.searchAps()\" name=\"Search\"";
tableHTML += " value=\"Search\"></TD><TD><INPUT type=\"button\" class=\"button\"";
tableHTML += " name=\"Reset\" value=\"Reset\" onClick=\"ApReboot.reset()\"></TD>";
tableHTML += "</TR></TABLE></CENTER>";
tableHTML += "</form></DIV>";
return tableHTML;
}
this.populateAps = function() {
var div = WebUtil.nonConfigShow("apdisplay", false);
div.innerHTML = "";
this.sorter1.bCheck = false;
var s = ApReboot.genResultTable(this.sorter1, this.reprovlist, null,
"ap-search-result-table", this.sorter1.listener, this.start,
this.pageSizes, this.pageSize, this.reprovlist.length,
this.totalClients);
div.innerHTML =
"<DIV class='containerheader' id='searchlink'><H3 align='left'>Search</H3><A class='searchagain' href='javascript:void(ApReboot.toggleSearch())' style='right:15px'>Search</A></DIV>";
div.innerHTML += s;
WebUtil.nonConfigShow("apdisplay", true);
if (null != this.refresher)
clearTimeout(this.refresher);
this.refresher = setTimeout("ApProvision.reProvision(false, " + this.bUnProvisioned + ")", 60000);
}
this.addToolbar = function(fn, bfn) {
var s = "<CENTER><TABLE><TBODY>";
s += "<TR><TD ALIGN='CENTER'>";
s += "Flags: "+ApProvision.fLegend;
s += "</TD></TR><TR><TD ALIGN='CENTER'>";
s +=
"<INPUT type=\"button\" name='Enable' value=\"Provision\" class=\"button\" onClick = '" + fn + "'>";
this.cancelCallback=bfn;
s += "</TD></TR></TBODY></TABLE></CENTER>";
var div = document.getElementById("toolbar");
if (div) {
div.innerHTML = s;
WebUtil.nonConfigShow("toolbar", true);
}
}
this.getNavigator = function(t, callback) {
var s = "<DIV id='titlenbuttons'>" + t +
"<DIV id='toppagebuttons'>";
s += "</DIV></DIV>";
return s;
}
}
ApProvision = new ApProvision();
function ApReboot() {
this.aps = null;
this.pageSize = 10;
this.start = 0;
this.pageSizes = new Array(5, 10, 25, 50, 100);
this.locn = "0.0.0";
this.ip = "";
this.sorter1 = new SrchRsltTblI();
this.sorter1.sc = new Array("apname", "asc", "apgroup", "asc", "ipaddr", "asc",
"wired-mac", "asc", "ap-type", "asc", "flags", "asc");
var c =
"<INPUT type=\"checkbox\" class='radiocheckbox' name='checkall' onClick='ApProvision.selectAll(this)' />";
this.sorter1.columns = new Array("check", c, "apname", "AP Name", "apgroup", "AP Group",
"ipaddr", "AP IP", "wired-mac", "Wired MAC Address", "ap-type",
"AP Type", "flags", "Flags");
this.sorter1.groupBy = null;
this.sorter1.groupBys = null;
this.sorter1.listener = "ApReboot";
this.sorter1.formatter = new APRebootFormatter();
this.sorter1.bValid = true;
this.totalClients = 0;
this.ip = "";
this.locn = "0.0.0";
this.gotoPage = function(start) {
if (start < 0 || !isFinite(start)) {
start = this.start;
if (start < 0 || !isFinite(start))
start = 0;
}
this.start = start;
var t = document.getElementById("ap-search-result-table");
JsxwTableHelper.init(t);
var pageSize = parseInt(t._o_iget("page-size"));
if (!isFinite(pageSize))
pageSize = 10;
if (pageSize != this.pageSize) {
this.pageSize = pageSize;
this.start = 0;
document.getElementsByName(".input.page-size")[0].value =
pageSize;
this.aps = this.getAllAps(this.locn, this.ip, this.start,
this.pageSize, false, this.sorter1, "up");
this.populateAps();
return ;
}
this.start = Math.floor(this.start / this.pageSize) * this.pageSize;
this.aps = this.getAllAps(this.locn, this.ip, this.start,
this.pageSize, false, this.sorter1, "up");
this.populateAps();
return true;
}
this.getPageSize = function() {
return this.pageSize;
}
this.toggleSort = function(name) {
SrchH.scToggleII(this.sorter1.sc, this.sorter1.groupBy, name);
this.gotoPage();
}
this.rebootAP = function(cim) {
if (typeof (cim) == 'undefined')
cim = false;
var cmds = new Array();
var apgroup = document.getElementsByName('apgroup')[0].value;
var ip = document.getElementsByName('ipaddr')[0].value;
var cb = document.getElementsByName("checkb");
if (!cb)
return ;
for (var inti = 0; inti < cb.length; inti++) {
if (cb[inti].checked) {
var ipadd = this.aps[inti].ipaddr;
if(WebUtil.validateIPv4(ipadd) == "") {
cmds[cmds.length] = (cim ? "exit $ ap redeploy controller-less ip-addr " : "apboot ip-addr ") + ipadd;
} else if(WebUtil.validateIPv6(ipadd) == "") {
cmds[cmds.length] = (cim ? "exit $ ap redeploy controller-less ip6-addr " : "apboot ip6-addr ") + ipadd;
}
}
}
if (0 == cmds.length) {
alert(cim ? "Please select an AP to convert to IAP" : "Please select an AP to reboot");
return ;
}
for (inti = 0; inti < cmds.length; inti++) {
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?"
+ cmds[inti]);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode)) {
alert("Error programming AP: " + WebUtil.isError(dataNode));
return ;
}
}
alert(cim ? "Convert Initiated" : "Reboot Initiated");
this.createPage(cim);
}
this.getHTML = function(cim) {
if (typeof (cim) == 'undefined')
cim = false;
WebUtil.nonConfigShow("sidenavcontainer", false);
var vm = WebUtil.nonConfigShow("displayArea", false);
cim ? SwitchActionTree.setNavTree("Convert To Instant Mode") : SwitchActionTree.setNavTree("Reboot AP");
WebUtil.nonConfigShow("sidenavcontainer", true);
this.createPage(cim);
}
this.createPage = function(cim) {
if (typeof (cim) == 'undefined')
cim = false;
ArciHelper.setGlobalNavListII("Maintenance");
cim ? ArciNavList.setActive("CIM") : ArciNavList.setActive("RAP");
var vm = WebUtil.nonConfigShow("displayArea", true);
str = "";
str += "<h2 class=sectiontitle><em> WLAN > </em> " + (cim ? "Convert To Instant Mode" : "Reboot AP") + "</h2>";
str += "<div class='genericcontainer'>";
str += this.addSearch();
str += "<DIV id='apdisplay' class='genericontainer'></DIV>";
str += "</div>";
str += "<div id='toolbar' class='containerheader'></div>";
vm.innerHTML = str;
WebUtil.sortOptions(document.getElementsByName("apgroup")[0]);
this.locn = "";
this.ip = "";
this.aps = this.getAllAps(this.locn, this.ip, this.start,
this.pageSize, false, this.sorter1, "up");
this.populateAps();
if (0 < this.aps.length)
this.addToolbar(null, null, cim);
else
WebUtil.nonConfigShow("toolbar", false);
this.toggleSearch();
}
this.populateAps = function() {
var div = WebUtil.nonConfigShow("apdisplay", false);
div.innerHTML = "";
this.sorter1.bCheck = false;
var s = this.genResultTable(this.sorter1, this.aps, null,
"ap-search-result-table", this.sorter1.listener, this.start,
this.pageSizes, this.pageSize, this.aps.length,
this.totalClients);
div.innerHTML =
"<DIV class='containerheader' id='searchlink'><H3 align='left'>Search</H3><A class='searchagain' href='javascript:void(ApReboot.toggleSearch())' style='right:15px'>Search</A></DIV>";
div.innerHTML += s;
WebUtil.nonConfigShow("apdisplay", true);
}
this.searchAps = function() {
this.start = 0;
this.pageSize = parseInt(document.getElementsByName(
".input.page-size")[0].value);
this.ip = "";
this.locn = document.getElementsByName('apgroup')[0].value;
this.apname = document.getElementsByName('apname')[0].value;
this.aps = new Array();
this.ip = document.getElementsByName('ipaddr')[0].value;
this.aps = this.getAllAps(this.locn, this.ip, this.start,
this.pageSize, false, this.sorter1, "up", this.apname );
this.populateAps();
}
this.nodeToString = function(x)
{
var s = "";
if (x)
{
if (x.firstChild != null)
x = x.firstChild;
if (x.nodeValue != null)
s += x.nodeValue;
for (var i = x.firstChild; i != null; i = i.nextSibling)
{
s += this.nodeToString(i);
}
}
return s;
}
this.locmatch= function(l, bfl)
{
for(i= 0; i < l.length; i++) {
if(l[i] == bfl)
return true;
}
return false;
}
this.getAllAps = function(locn, ip, start, page, bUnProvisioned, sorter, status, apname, fromSearch) {
var aplist = null;
var cmdFilter = new Object();
cmdFilter.fStart = start;
cmdFilter.fPage = page;
var arrDatabaseCols = new Array();
arrDatabaseCols["apname"] = "ap-name";
arrDatabaseCols["apgroup"] = "ap-group";
arrDatabaseCols["ipaddr"] = "ap-ip";
arrDatabaseCols["ap-type"] = "ap-type";
arrDatabaseCols["wired-mac"] = "ap-mac";
arrDatabaseCols["serial-num"] = "ap-serial";
arrDatabaseCols["flags"] = "ap-flags";
arrDatabaseCols["status"] = "uptime";
cmdFilter.fSortVal  = arrDatabaseCols[sorter.sc[0]];
cmdFilter.fSortDir = sorter.sc[1] == "asc" ? "ascending" : "descending";
if((bUnProvisioned || ApProvision.duplicates) && !fromSearch) {
cmdFilter.fPage = null;
if(bUnProvisioned)
cmdFilter.fUnprov = "unprovisioned";
var tApList = ApUtil.filterOutputBy( cmdFilter );
ApProvision.fLegend = tApList.flagsLegend;
if( bUnProvisioned ) {
aplist = tApList;
ApProvision.totalClients = aplist.totalAPs;
ApReboot.totalClients = aplist.totalAPs;
} else {
aplist = new Array();
for( var x=0; x<tApList.length; x++ ) {
if(ApProvision.duplicates && tApList[x].flags.match("N") ) {
var aLength = aplist.length;
aplist[aLength] = tApList[x];
}
}
if(aplist.length > page) {
aplist = aplist.slice(start, start + page)
}
ApProvision.totalClients = aplist.length;
ApReboot.totalClients = aplist.length;
}
} else if( JsspCore.trim( ip ) != null || JsspCore.trim( apname ) != null ) {
var flag;
cmdFilter.fPage = null;
if( JsspCore.trim( ip ) != null ) {
if( ( flag = JsspCore.trim( WebUtil.validateIP( ip ) ) ) != null ) {
alert( flag );
return ApUtil.filterOutputBy( cmdFilter );
}
}
cmdFilter.fStatus = status;
cmdFilter.fGroup = locn;
tempApList = ApUtil.filterOutputBy( cmdFilter );
ApProvision.fLegend = tempApList.flagsLegend;
aplist = ApUtil.searchListFor( "ipaddr", ip, tempApList );
if( apname != null ) {
aplist = ApUtil.searchListFor( "name", apname, aplist );
}
if( aplist[0] != null ) {
ApProvision.totalClients = aplist.length;
ApReboot.totalClients = aplist.length;
var end = (start + page) < aplist.length ? (start + page) : undefined;
aplist = aplist.slice(start, end);
}
} else if( locn.length > 0 && locn != "any"  ) {
cmdFilter.fStatus = status;
cmdFilter.fGroup = locn;
aplist = ApUtil.filterOutputBy( cmdFilter );
ApProvision.fLegend = aplist.flagsLegend;
} else {
cmdFilter.fStatus = status;
aplist = ApUtil.filterOutputBy( cmdFilter );
ApProvision.fLegend = aplist.flagsLegend;
ApProvision.totalClients = aplist.totalAPs;
ApReboot.totalClients = aplist.totalAPs;
}
return aplist;
}
this.addSearch = function()
{
var apGroup = ApUtil.getApGroup();
var tableHTML =
"<DIV id=\"searchcontainer\" class='genericcontainer' style=\"display:''\">";
tableHTML +=
"<DIV class='containerheader'><H3 align='left'>Search</H3><A class='searchagain' href='javascript:void(ApReboot.toggleSearch())' style='right:15px' >Hide</A></DIV>";
tableHTML += "<form id=\"rapform\">";
tableHTML +=
"<table id=\"rap-search-table\" cellspacing=\"0\" class='datatable'>";
tableHTML +=
"<TBODY><TR><TD nowrap class='labelcell'>AP Group</td>";
tableHTML += "<td nowrap><select name='apgroup'>";
tableHTML += "<option value='any'>Any</option>";
for( var i=0; i<apGroup.length; i++ ) {
tableHTML += "<option value='"+apGroup[i].name+"'>"+apGroup[i].name+"</option>";
}
tableHTML += "</select></td>";
tableHTML += "<td nowrap class='labelcell'>AP Name</td>";
tableHTML += "<td nowrap><input type='text' name='apname' size='20' /></td>";
tableHTML += "<TD nowrap class='labelcell'>IP Address</TD>";
tableHTML += "<td nowrap><input type=\"text\" name=\"ipaddr\" size='20' value=\"" + this.ip + "\"></TD></TR>";
tableHTML += "</TBODY></TABLE>";
tableHTML += "<DIV class='formoptions'><CENTER><TABLE class='datatable'><TR>";
tableHTML += "<TD align='center' colspan='6'>Number of results per page: ";
tableHTML += "<SELECT name=\".input.page-size\" onChange=\"ApReboot.searchAps()\">";
tableHTML += "<OPTION value=\"5\">5";
tableHTML += "<OPTION value=\"10\" selected>10";
tableHTML += "<OPTION value=\"25\">25";
tableHTML += "<OPTION value=\"50\">50";
tableHTML += "<OPTION value=\"100\">100";
tableHTML += "</SELECT>&nbsp;";
tableHTML += "<TD><INPUT type=\"button\" class=\"button\" onClick=\"ApReboot.searchAps()\" name=\"Search\"";
tableHTML += " value=\"Search\"></TD><TD><INPUT type=\"button\" class=\"button\"";
tableHTML += " name=\"Reset\" value=\"Reset\" onClick=\"ApReboot.reset()\"></TD>";
tableHTML += "</TR></TABLE></CENTER>";
tableHTML += "</DIV></form></DIV>";
return tableHTML;
}
this.reset = function()
{
var vm = document.getElementById("rapform");
if (vm)
vm.reset();
var selectObj = document.getElementsByName("apgroup")[0];
for(i= 0; i < selectObj.length; i++) {
if(selectObj[i].value == "any"){
selectObj.selectedIndex = i;
break;
}
}
}
this.toggleSearch = function() {
var vm = document.getElementById("searchcontainer");
if (vm.style.display == 'block' || vm.style.display == '')
{
var sl = WebUtil.nonConfigShow("searchlink", false);
sl.innerHTML =
"<H3 align='left'>Search</H3><A class='searchagain' href='javascript:void(ApReboot.toggleSearch())' style='right:15px'>Search</A>";
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", false);
this.searchtype = "none";
}
else
{
var sl = WebUtil.nonConfigShow("searchlink", false);
sl.innerHTML = "<H3>Search Results<H3>";
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", true);
this.searchtype = "";
}
}
this.addToolbar = function (fn, bfn, cim) {
if (typeof (cim) == 'undefined')
cim = false;
var s = "<CENTER><TABLE><TBODY>";
s += "<TR><TD ALIGN='CENTER'>";
s += "Flags: "+ApProvision.fLegend;
s += "</TD></TR><TR><TD ALIGN='CENTER'>";
s += "<INPUT type=\"button\" name='Enable' value=\"" + (cim ? "Convert to IAP" : "Reboot") + "\" class=\"button\" onClick = 'ApReboot.rebootAP(" + (cim ? "cim=true" : "") + ")'>";
s += "</TD><TD>";
var div = document.getElementById("toolbar");
div.innerHTML = s;
WebUtil.nonConfigShow("toolbar", true);
}
this.genResultTable = function(srt, os, title, id, listener, start, pageSizes, pageSize, length, total) {
var out;
with(srt) {
clear();
out = "" + header(id) + headerRow();
if (os == null || os.length <= 0) {
out += emptyRow();
} else {
out += dataRows(os) + pageLinksRow(start, pageSizes,
pageSize, length, total, 4);
}
out += footer();
}
return out;
}
}
ApReboot = new ApReboot();
function ApImagePreload() {
this.activateImagePreloadStatus = false;
this.pagingInfo = new Object();
this.pagingInfo["totalAps"]           = 0;
this.pagingInfo["totalPages"]         = 0;
this.pagingInfo["currentDisplayPage"] = 0;
this.pagingInfo["startDisplayPage"]   = 0;
this.pagingInfo["endDisplayPage"]     = 0;
this.pagingInfo["rowsPerPage"]        = 10;
this.pagingInfo["countOfDisplayPageNumbers"] = 5;
this.pagingInfo["rowsPerPageArray"]          = [5,10,25,50,100];
this.isApImagePreloadStatusActive = function() {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?show ap image-preload status summary");
var dataNode = null;
if (xDocs != null){
dataNode = WebUtil.getResult (xDocs);
} else {
return null;
}
if (WebUtil.isError (dataNode)) {
return null;
}
var tables           = WebUtil.parseCliTable(xDocs);
this.summaryTable = tables;
var table            = tables[0];
var tableName        = table["name"];
var tableHeader      = table["th"];
var tableHeaderIndex = table["thixs"];
var tableRows        = table["rows"];
var row = tableRows[0];
if(row[0] == "Status" && row[1] == "Active")
return true;
else
return false;
}
this.getCommandTableRows = function(cmd,what) {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDocs != null){
dataNode = WebUtil.getResult (xDocs);
} else {
return null;
}
if (WebUtil.isError (dataNode)) {
return null;
}
var tables           = WebUtil.parseCliTable(xDocs);
if(what == "tables") {
return tables;
} else if(what == "table"){
return tables[0];
} else if(what == "rows") {
var table            = tables[0];
var tableName        = table["name"];
var tableHeader      = table["th"];
var tableHeaderIndex = table["thixs"];
var tableRows        = table["rows"];
return tableRows;
} else {
alert("unknown what in getCommandTableRows. Returning null");
return null;
}
}
this.isVersionSupportsApImagePreload = function(versionString) {
versionString.match(new RegExp(/ArubaOS (\d+.\d+.\d+.\d+)*/));
var version      = RegExp.$1;
versionArray  = version.split(".");
if( (versionArray[0] > 6) || (versionArray[0] == 6 && versionArray[1] >= 2)) {
return true;
}
return false;
}
this.showVersionBuildInfo = function(partition) {
var pInfo = this.pInfo;
var __Part0 = 0;
var __Part1 = 1;
if(partition == 0) {
buildNo   = pInfo[__Part0].buildNo;
version   = pInfo[__Part0].softwareVersion;
} else {
buildNo   = pInfo[__Part1].buildNo;
version   = pInfo[__Part1].softwareVersion;
}
var innerHTML      = "&nbsp " + version + " , " + buildNo;
document.getElementById("versionbuilddiv").innerHTML = innerHTML;
}
this.getPartitionInfo = function() {
function partInfo() {
this.devpartition="";
this.partition="";
this.devStr="";
this.defBoot="";
this.softwareVersion="";
this.buildNo="";
this.label="";
this.builtDate="";
this.majVer = 0;
this.minVer = 0;
this.maiRel = 0;
this.patch  = 0;
}
var pInfo = new Array();
var xDoc  = WmsHelper.doCliII("imageVersion");
if(xDoc) {
var rows = xDoc.result.split("\n");
try {
var arrKey = "";
for(var i=0; i<rows.length; i++) {
if(rows[i].match(new RegExp(/Partition[\ \t]+: ([0-9]+):([0-9]+) \((.*)\) (.*)/)) || rows[i].match(new RegExp(/Partition[\ \t]+: ([0-9]+):([0-9]+) \((.*)\)/))) {
var devpartition = RegExp.$1;
var partition = RegExp.$2;
var devStr    = RegExp.$3;
var defBoot   = !(RegExp.$4 == "");
arrKey = pInfo.length;
pInfo[arrKey] = new partInfo();
pInfo[arrKey].devpartition = devpartition;
pInfo[arrKey].partition = partition;
pInfo[arrKey].devStr = devStr;
pInfo[arrKey].defBoot = defBoot;
} else if(rows[i].match(new RegExp(/Software Version[\ \t]+: (.*)/))) {
pInfo[arrKey].softwareVersion = RegExp.$1;
} else if(rows[i].match(new RegExp(/Build number[\ \t]+: (.*)/))) {
pInfo[arrKey].buildNo = RegExp.$1;
} else if(rows[i].match(new RegExp(/Label[\ \t]+: (.*)/))) {
pInfo[arrKey].label = RegExp.$1;
} else if(rows[i].match(new RegExp(/Built on[\ \t]+: (.*)/))) {
pInfo[arrKey].builtDate = RegExp.$1;
}
}
} catch(e) { }
}
return pInfo;
}
this.getBrowserHeightAndWidth = function() {
var myWidth;
var myHeight;
if( typeof( window.innerWidth ) == 'number' ) {
myWidth = window.innerWidth;
myHeight = window.innerHeight;
} else if( document.documentElement && ( document.documentElement.clientWidth || document.documentElement.clientHeight ) ) {
myWidth = document.documentElement.clientWidth;
myHeight = document.documentElement.clientHeight;
} else if( document.body && ( document.body.clientWidth || document.body.clientHeight ) ) {
myWidth = document.body.clientWidth;
myHeight = document.body.clientHeight;
}
return { "height" : myHeight , "width" : myWidth };
}
this.activateApImagePreload = function() {
this.activateImagePreloadStatus = true;
this.getHTML();
}
this.showWarningPopup = function(popupObject) {
var popupsContainer = document.getElementById('popupscontainer');
var browserWidthAndHeight      = this.getBrowserHeightAndWidth();
popupsContainer.style.position = 'absolute';
popupsContainer.style.top      = "0px";
popupsContainer.style.left     = "0px";
popupsContainer.style.width    = browserWidthAndHeight.width+"px";
popupsContainer.style.height   = browserWidthAndHeight.height+"px";
popupsContainer.style.display  = '';
popupsContainer.style.background = '#ffffff';
popupsContainer.style.opacity  = '0.5';
document.getElementById('apgroupspopup').style.display = 'none';
document.getElementById('apnamespopup').style.display  = 'none';
var      warningPopup     = document.getElementById('warningpopup');
warningPopup.style.height = '150px';
warningPopup.style.width  = '400px';
warningPopupHeight = (warningPopup.style.height).split("px")[0];
warningPopupWidth  = (warningPopup.style.width).split("px")[0];
warningPopup.style.left = ( (browserWidthAndHeight.width/2)  - (warningPopupWidth/2)  ) + "px";
warningPopup.style.top  = ( (browserWidthAndHeight.height/2) - (warningPopupHeight/2) ) +"px";
warningPopup.style.display = '';
var  warningText  = "<div style='width:100%;background-color:#157dec;height:30px;'> <font color='white' size='4'> <b> " + popupObject["header"] + " </b> </font> </div> ";
warningText += "<br>  <table> <tr> <td style='width:5px;'> </td> <td> " + popupObject["msg"] + " </td> </tr> </table> ";
if(popupObject["buttons"] != null) {
warningText += "<br> <br> <div style='width:100%;' align='center'> ";
var buttons =  popupObject["buttons"];
for( var button in buttons ) {
warningText +=  " <input type='button' value='" + button + "' style='width:50px;' onclick='" + buttons[button] + "'> &nbsp ";
}
warningText += "</div>";
}
warningPopup.innerHTML = warningText;
}
this.disableApImagePreload = function() {
var popupObject = new Object();
popupObject["msg"]     = "Configuration is updating and page will refresh. &nbsp  <img src='/images/busy.gif'/>";
popupObject["header"]  = "Page Reload...";
this.showWarningPopup(popupObject);
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?exit $ ap image-preload cancel");
window.location.href = window.location.href;
}
this.applyApImagePreloadConfig = function() {
var command = "ap image-preload activate ";
if( (document.getElementsByName('apimagepreload')[1]).checked == true ) {
var popupObject = new Object();
popupObject["msg"]     = "Selecting 'No' for AP Image Preload will disable Ap Image-Preload.<br> Do you want to disable the Ap Image-preload?";
popupObject["header"]  = "Warning...";
popupObject["buttons"] = {Ok:"Javascript: ApImagePreload.disableApImagePreload();",Cancel:"Javascript: ApImagePreload.popdownAllPopups();"}
this.showWarningPopup(popupObject);
return;
}
if( (document.getElementsByName('apstopreload')[0]).checked == true ) {
command += " all-aps";
} else {
command += " specific-aps";
var apGroupsSelect = document.getElementById('apgroupsdestselect');
var apNamesSelect  = document.getElementById('apnamesdestselect');
}
if( (document.getElementsByName('imagepartition')[0]).checked == true ) {
command += " partition 0";
} else {
command += " partition 1";
}
var maxDownloads = document.getElementById('maxnoofdownloads').value;
maxDownloads = JsspCore.trim(maxDownloads);
if(maxDownloads == null || maxDownloads == "" ) {
var popupObject = new Object();
popupObject["msg"]     = "please enter 'Maximum Number of Simultaneous Download' value.";
popupObject["header"]  = "Warning...";
popupObject["buttons"] = {Ok:"Javascript: ApImagePreload.popdownAllPopups();"}
this.showWarningPopup(popupObject);
return;
} else if( maxDownloads == 0) {
var popupObject = new Object();
popupObject["msg"]     = "'Maximum Number of Simultaneous Download' value should not be '0'.";
popupObject["header"]  = "Warning...";
popupObject["buttons"] = {Ok:"Javascript: ApImagePreload.popdownAllPopups();"}
this.showWarningPopup(popupObject);
return;
} else if( maxDownloads < 0) {
var popupObject = new Object();
popupObject["msg"]     = "'Maximum Number of Simultaneous Download' value should not be a negative number.";
popupObject["header"]  = "Warning...";
popupObject["buttons"] = {Ok:"Javascript: ApImagePreload.popdownAllPopups();"}
this.showWarningPopup(popupObject);
return;
} else {
command += " max-downloads "+maxDownloads;
}
var popupObject = new Object();
popupObject["msg"]     = "Configuration is updating and page will refresh. &nbsp  <img src='/images/busy.gif'/>";
popupObject["header"]  = "Page Reload...";
this.showWarningPopup(popupObject);
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?exit $ " + command);
var dataNode = null;
var errorMessage = null;
if (xDocs != null) {
dataNode = WebUtil.getResult(xDocs);
if ( errorMessage = WebUtil.isError(dataNode)) {
ApImagePreload.popdownAllPopups();
var popupObject = new Object();
popupObject["msg"]     = errorMessage;
popupObject["header"]  = "Warning...";
popupObject["buttons"] = {Ok:"Javascript: ApImagePreload.popdownAllPopups();"}
this.showWarningPopup(popupObject);
return;
}
}
if( (document.getElementsByName('apstopreload')[1]).checked == true ) {
if( ( this.apImagePreloadConfig["status"].toLowerCase() == "active" &&  this.apImagePreloadConfig["mode"].toLowerCase() == "all aps"  )  ) {
var selectBoxes = ["apgroupsdestselect","apnamesdestselect"];
for(idx=0;idx<selectBoxes.length;idx++) {
selectBoxId = document.getElementById(selectBoxes[idx]);
for(jdx=0;jdx<selectBoxId.options.length;jdx++) {
if(selectBoxes[idx] == "apgroupsdestselect") {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?exit $ ap image-preload add ap-group "+selectBoxId.options[jdx].value);
} else {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?exit $ ap image-preload add ap-name "+selectBoxId.options[jdx].value);
}
}
}
}
}
window.location.href = window.location.href;
}
this.showSpecificApsRows= function(toggle) {
if(toggle) {
document.getElementById('apgroupsrow').style.display = '';
document.getElementById('apnamesrow').style.display  = '';
} else {
document.getElementById('apgroupsrow').style.display = 'none';
document.getElementById('apnamesrow').style.display  = 'none';
}
}
this.getElementgetPosition = function(element) {
var left = 0;
var top = 0;
if(element.offsetParent) {
while(element) {
left += element.offsetLeft;
top += element.offsetTop;
element = element.offsetParent;
}
}
return {offsetLeft: left, offsetTop: top};
}
this.findInDestList    = function(which,value) {
var selectBox  = document.getElementById(which);
for(idx=0;idx<selectBox.options.length;idx++) {
if(selectBox.options[idx].value == value) {
return true;
}
}
return false;
}
this.showApGroupsPopup = function(element) {
var popupsContainer = document.getElementById('popupscontainer');
var browserWidthAndHeight      = this.getBrowserHeightAndWidth();
popupsContainer.style.position = 'absolute';
popupsContainer.style.top      = "0px";
popupsContainer.style.left     = "0px";
popupsContainer.style.width    = browserWidthAndHeight.width+"px";
popupsContainer.style.height   = browserWidthAndHeight.height+"px";
popupsContainer.style.display  = '';
popupsContainer.style.opacity  = '0.0';
document.getElementById('apnamespopup').style.display  = 'none';
var      apGroupsAddButton = document.getElementById('apgroupsadd');
var      position          = this.getElementgetPosition(apGroupsAddButton);
var      apGroupsPopup     = document.getElementById('apgroupspopup');
apGroupsPopup.style.left = position.offsetLeft + "px";
apGroupsPopup.style.top  = (position.offsetTop+17) + "px";
apGroupsPopup.style.display = '';
var  tableHtml  = "<table>";
tableHtml += "<tr> <td> Type the AP Group Name </td> </tr>";
tableHtml += "<tr> <td> <input  id='apgrouptext' type='text' size='30' value='' style='border: 1px solid #7092BE;' > </td> </tr>";
tableHtml += "<tr> <td> or </td> </tr>";
tableHtml += "<tr> <td> select AP Group from the list </td> </tr>";
selectBox  = "<select id='apgroupssrcselect' size='6' style='width:200px;border: 1px solid #7092BE;' multiple='multiple'>";
rows       = this.getCommandTableRows("show ap-group","rows");
for(var idx=1;idx < rows.length;idx++) {
if(!this.findInDestList("apgroupsdestselect",rows[idx][0])) {
selectBox += "<option value='"+ rows[idx][0]+"'>" + rows[idx][0] + "</option>";
}
}
selectBox  += " </select>";
tableHtml += "<tr> <td> " + selectBox + " </td> </tr>";
okCancelButtons = "<input class='button' id='apgroupsok' type='button' value='Ok' style='width:65px;background-color:#E3EAEE;' onclick='ApImagePreload.copySelectedOptions(\"apgroupsok\");'> &nbsp <input class='button' id='apgroupsCancel' type='button' value='Cancel' style='width:65px;background-color:#E3EAEE;' onclick='Javascript: ApImagePreload.popdownAllPopups();' >";
tableHtml += "<tr> <td align='right'> " + okCancelButtons + " </td> </tr>";
tableHtml += "</table>";
apGroupsPopup.innerHTML = tableHtml;
}
this.refreshSelectLists  = function(which) {
var selectBox  = document.getElementById(which);
selectBox.options.length = 0;
var confTable                  = null;
var apGroupsTable              = null;
var apNamesTable               = null;
var preloadSummaryStatusTable  = null;
var preloadStatusTable         = null;
var tables                     = this.getCommandTableRows("show ap image-preload status","tables");
for(var tidx=0;tidx<tables.length;tidx++) {
switch(tables[tidx]["name"].toLowerCase()) {
case "ap image preload parameters"        : confTable                 = tables[tidx] ; break;
case "ap groups listed for preload"       : apGroupsTable             = tables[tidx] ; break;
case "ap names listed for preload"        : apNamesTable              = tables[tidx] ; break;
case "ap image preload ap status summary" : preloadSummaryStatusTable = tables[tidx] ; break;
case "ap image preload ap status"         : preloadStatusTable        = tables[tidx] ; break;
}
}
if(which == "apgroupsdestselect") {
table = apGroupsTable;
} else {
table = apNamesTable;
}
if(table != null ) {
for(idx=0;idx<table["rows"].length;idx++) {
var option       = document.createElement('option');
option.text  = table["rows"][idx][0];
option.value = table["rows"][idx][0];
try {
selectBox.add(option,null);
} catch(ex) {
selectBox.add(option);
}
}
}
}
this.copySelectedOptions = function(which) {
if(which == "apgroupsok") {
srcSelect  = "apgroupssrcselect";
destSelect = "apgroupsdestselect";
textbox    = "apgrouptext";
} else {
srcSelect  = "apnamessrcselect";
destSelect = "apnamesdestselect";
textbox    = "apnametext";
}
var srcSelectBox  = document.getElementById(srcSelect);
var destSelectBox = document.getElementById(destSelect);
var textboxValue  = document.getElementById(textbox).value;
textboxValue  = JsspCore.trim(textboxValue);
if(textboxValue == null) {
textboxValue = "";
}
if( (srcSelectBox.options.length == 0) && (textboxValue == "") ) {
if(which ==  "apgroupsok") {
alert("There are no AP Groups to copy. or enter the Ap Group name in textbox.");
return;
} else {
alert("There are no APs to copy or enter the Ap name in textbox ");
return;
}
}
var selectedCount = 0;
var selectedOptions = new Array();
for(var idx=0;idx<srcSelectBox.options.length; idx++) {
if(srcSelectBox.options[idx].selected) {
selectedOptions.push(srcSelectBox.options[idx]);
}
}
for(idx=0;idx<selectedOptions.length;idx++) {
destSelectBox.options.add(selectedOptions[idx]);
if( ( this.apImagePreloadConfig["status"].toLowerCase() == "inactive" ) || ( this.apImagePreloadConfig["status"].toLowerCase() == "active" &&  this.apImagePreloadConfig["mode"].toLowerCase() == "specific aps"  )  ) {
if(which ==  "apgroupsok") {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?exit $ ap image-preload add ap-group "+selectedOptions[idx].value);
} else {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?exit $ ap image-preload add ap-name "+selectedOptions[idx].value);
}
}
}
if( textboxValue != "") {
if( which == "apgroupsok") {
for( idx=0; idx < destSelectBox.options.length; idx++ ) {
if( destSelectBox.options[idx].value == textboxValue ) {
alert("ap-group '"+textboxValue+"' already selected");
return;
}
}
var foundFlag = 0;
for( idx=0; idx < srcSelectBox.options.length; idx++ ) {
if( srcSelectBox.options[idx].value == textboxValue ) {
foundFlag = 1;
}
}
if(foundFlag == 0 ) {
alert("ap-group '"+textboxValue+"' doesn't exist.");
return;
}
} else {
for( idx=0; idx < destSelectBox.options.length; idx++ ) {
if( destSelectBox.options[idx].value == textboxValue ) {
alert("ap-name '"+textboxValue+"' already selected");
return;
}
}
}
var option       = document.createElement('option');
option.text  = textboxValue;
option.value = textboxValue;
try {
destSelectBox.add(option,null);
} catch(ex) {
destSelectBox.add(option);
}
if( ( this.apImagePreloadConfig["status"].toLowerCase() == "inactive" ) || ( this.apImagePreloadConfig["status"].toLowerCase() == "active" &&  this.apImagePreloadConfig["mode"].toLowerCase() == "specific aps"  )  ) {
if(which ==  "apgroupsok") {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?exit $ ap image-preload add ap-group "+ textboxValue);
} else {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?exit $ ap image-preload add ap-name "+ textboxValue);
}
}
} else {
if(selectedOptions.length==0) {
if(which ==  "apgroupsok") {
alert("Please select At least one AP Group to copy or enter the AP Group name in textbox.");
return;
} else {
alert("Please select At least one AP to copy or enter the AP name in textbox.");
return;
}
}
}
this.popdownAllPopups();
}
this.removeSelectedOptions = function(which) {
if(which == "apgroupsdelete") {
destSelect = "apgroupsdestselect";
} else {
destSelect = "apnamesdestselect";
}
var destSelectBox = document.getElementById(destSelect);
if(destSelectBox.options.length == 0) {
if(which ==  "apgroupsdelete") {
alert("There are no AP Groups to Delete.");
return;
} else {
alert("There are no APs to Delete.");
return;
}
}
var selectedIndex = new Array();
for(var idx=0;idx<destSelectBox.options.length; idx++) {
if(destSelectBox.options[idx].selected) {
selectedIndex.push(idx);
}
}
for(idx=selectedIndex.length-1;idx>=0;idx--) {
if(which ==  "apgroupsdelete") {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?exit $ ap image-preload delete ap-group "+destSelectBox.options[selectedIndex[idx]].value);
} else {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?exit $ ap image-preload delete ap-name  "+destSelectBox.options[selectedIndex[idx]].value);
}
destSelectBox.remove(selectedIndex[idx]);
}
if(selectedIndex.length==0) {
if(which ==  "apgroupsdelete") {
alert("Please select At least one AP Group to Delete.");
return;
} else {
alert("Please select At least one AP to Delete.");
return;
}
}
}
this.showApNamesPopup = function(element) {
var popupsContainer = document.getElementById('popupscontainer');
var browserWidthAndHeight      = this.getBrowserHeightAndWidth();
popupsContainer.style.position = 'absolute';
popupsContainer.style.top      = "0px";
popupsContainer.style.left     = "0px";
popupsContainer.style.width    = browserWidthAndHeight.width+"px";
popupsContainer.style.height   = browserWidthAndHeight.height+"px";
popupsContainer.style.display  = '';
popupsContainer.style.opacity  = '0.0';
document.getElementById('apgroupspopup').style.display = 'none';
var      apNamesAddButton  = document.getElementById('apnamesadd');
var      position          = this.getElementgetPosition(apNamesAddButton);
var      apNamesPopup =  document.getElementById('apnamespopup');
apNamesPopup.style.left = position.offsetLeft + "px";
apNamesPopup.style.top  = (position.offsetTop+17) + "px";
apNamesPopup.style.display  = '';
var  tableHtml  = "<table>";
tableHtml += "<tr> <td> Type the AP Name </td> </tr>";
tableHtml += "<tr> <td> <input id='apnametext' type='text' size='30' value=''  style='border: 1px solid #7092BE;' > </td> </tr>";
tableHtml += "<tr> <td> or </td> </tr>";
tableHtml += "<tr> <td> select AP from the list </td> </tr>";
selectBox  = "<select id='apnamessrcselect' size='6' style='width:200px;border: 1px solid #7092BE;' multiple='multiple'>";
rows       = this.getCommandTableRows("show ap database","rows");
for(var idx=1;idx < rows.length;idx++) {
if(!this.findInDestList("apnamesdestselect",rows[idx][0])) {
selectBox += "<option value='"+ rows[idx][0]+"'>" + rows[idx][0] + "</option>";
}
}
selectBox  += " </select>";
tableHtml += "<tr> <td> " + selectBox + " </td> </tr>";
okCancelButtons = "<input class='button' id='apnamesok' type='button' value='Ok' style='width:65px;background-color:#E3EAEE;' onclick='ApImagePreload.copySelectedOptions(\"apnamesok\");'> &nbsp <input class='button' id='apnamesCancel' type='button' value='Cancel' style='width:65px;background-color:#E3EAEE;' onclick='Javascript: ApImagePreload.popdownAllPopups();' >";
tableHtml += "<tr> <td align='right'> " + okCancelButtons + " </td> </tr>";
tableHtml += "</table>";
apNamesPopup.innerHTML = tableHtml;
}
this.apImagePreloadConfig = new Object();
this.pInfo                = null;
this.getPreloadApImageActivateScreen = function(preloadStatus) {
var confTable                  = null;
var apGroupsTable              = null;
var apNamesTable               = null;
var preloadSummaryStatusTable  = null;
var preloadStatusTable         = null;
var cmd                        = "show ap image-preload status list start 0 page " + this.pagingInfo["rowsPerPage"];
var statusTable                     = this.getCommandTableRows(cmd,"tables");
var tables = this.summaryTable.concat(statusTable);
for(var tidx=0;tidx<tables.length;tidx++) {
switch(tables[tidx]["name"].toLowerCase()) {
case "ap image preload parameters"        : confTable                 = tables[tidx] ; break;
case "ap groups listed for preload"       : apGroupsTable             = tables[tidx] ; break;
case "ap names listed for preload"        : apNamesTable              = tables[tidx] ; break;
case "ap image preload ap status summary" : preloadSummaryStatusTable = tables[tidx] ; break;
case "ap image preload ap status"         : preloadStatusTable        = tables[tidx] ; break;
}
}
this.pInfo  = this.getPartitionInfo();
var  pInfo  = this.pInfo;
var __Part0 = 0;
var __Part1 = 1;
var preloadMaxDownloads = 10;
this.apImagePreloadConfig["status"] = preloadStatus;
if(preloadStatus == "Active") {
var tableName           = confTable["name"];
var tableHeader         = confTable["th"];
var tableHeaderIndex    = confTable["thixs"];
var tableRows           = confTable["rows"];
var preloadStatus       = tableRows[0][1];
var preloadMode         = tableRows[1][1];
this.apImagePreloadConfig["mode"] = preloadMode;
var preloadPartition    = tableRows[2][1];
var preloadBuild        = tableRows[3][1];
var preloadMaxDownloads = tableRows[4][1];
var preloadStartTime    = tableRows[5][1];
}
var applyButtonTable  = "<br><table style='width:98%;'> <tr align='right' > <td colspan='2' align='right'> <br> <input id='applyButton' type='button' value='Apply' class='button' style='width:65px;' onclick='ApImagePreload.applyApImagePreloadConfig();' > &nbsp &nbsp &nbsp &nbsp &nbsp </td> </tr> </table>";
var tableStart = "<table  class='datatable' width='100%'> ";
var tableEnd   = "</table>";
var radios    = "<input type='radio' class='radiocheckbox' index='1' name='apimagepreload' value='en' checked>Yes  <input type='radio' class='radiocheckbox' index='1' name='apimagepreload' value='de'>No ";
var row1      = "<tr align='left'> <td class='labelcell' style='width:30%;'> AP Image Preload </td> <td> " + radios + " </td> </tr>";
if((  preloadStatus == "Inactive" &&  pInfo[__Part0].defBoot ) || ( preloadStatus == "Active" && preloadPartition == 0) ) {
radios    = "<input type='radio' class='radiocheckbox' index='1' name='imagepartition' value='en' onclick='ApImagePreload.showVersionBuildInfo(0);' checked>Partition 0 <input type='radio' class='radiocheckbox' index='1' name='imagepartition' value='de' onclick='ApImagePreload.showVersionBuildInfo(1);'>Partition 1 ";
buildNo   = pInfo[__Part0].buildNo;
version   = pInfo[__Part0].softwareVersion;
} else if((  preloadStatus == "Inactive" &&  pInfo[__Part1].defBoot ) || ( preloadStatus == "Active" && preloadPartition == 1) ) {
radios    = "<input type='radio' class='radiocheckbox' index='1' name='imagepartition' value='en' onclick='ApImagePreload.showVersionBuildInfo(0);' >Partition 0 <input type='radio' class='radiocheckbox' index='1' name='imagepartition' value='de' onclick='ApImagePreload.showVersionBuildInfo(1);' checked>Partition 1 ";
buildNo   = pInfo[__Part1].buildNo;
version   = pInfo[__Part1].softwareVersion;
}
var innerHTML      = "&nbsp " + version + " , " + buildNo;
var applyButtonTable  = "<br><table style='width:98%;'> <tr align='right' > <td colspan='2' align='right'> <br> <input id='applyButton' type='button' value='Apply' class='button' style='width:65px;' onclick='ApImagePreload.applyApImagePreloadConfig();'> &nbsp &nbsp &nbsp &nbsp &nbsp </td> </tr> </table>";
var row2      = "<tr align='left'> <td class='labelcell' style='width:30%;'> Partition        </td> <td> " + radios + " </td> </tr>";
var row2_1    = "<tr align='left'> <td class='labelcell' style='width:30%;'> Software Version </td> <td> <div id='versionbuilddiv' > " + innerHTML + "</div> </td> </tr>";
var textbox   = "&nbsp <input type='text' value='" + preloadMaxDownloads + "' size='5' id='maxnoofdownloads'>";
var row3      = "<tr align='left'> <td class='labelcell' style='width:30%;'> Maximum Number of Simultaneous Download </td> <td> "+ textbox + "</td> </tr>";
var row3_1    = "";
if(preloadStatus == "Active") {
row3_1 = "<tr align='left'> <td class='labelcell' style='width:30%;'> Preload Start Time </td> <td> &nbsp "+ preloadStartTime + "</td> </tr>";
}
if(preloadStatus == "Inactive"  || (  preloadStatus == "Active" && preloadMode == "All APs") ) {
var allapschecked       = "checked";
var specificapschecked  = "";
} else {
var allapschecked       = "";
var specificapschecked  = "checked";
}
radios    = "<input type='radio' class='radiocheckbox' index='1' name='apstopreload' value='en' onclick='ApImagePreload.showSpecificApsRows(false);' "+allapschecked+">All APs  <input type='radio' class='radiocheckbox' index='1' name='apstopreload' value='de' onclick='ApImagePreload.showSpecificApsRows(true);' "+specificapschecked+">Specific APs ";
var row4      = "<tr align='left'> <td class='labelcell' style='width:30%;'> APs to Preload   </td> <td> " + radios + " </td> </tr>";
var apGroupsSelect  = "<select id='apgroupsdestselect' multiple='multiple' size='5' style='width:200px;border: 1px solid #7092BE;'>";
if(apGroupsTable != null) {
for(idx=0;idx<apGroupsTable["rows"].length;idx++){
apGroupsSelect += "<option value='" + apGroupsTable["rows"][idx][0] + "'> " + apGroupsTable["rows"][idx][0] + " </option>";
}
}
apGroupsSelect += "</select> ";
var apGroupsHTML   = apGroupsSelect + "<br><br> &nbsp <input class='button' id='apgroupsadd' type='button' value='Add' style='width:65px;background-color:#E3EAEE;' onclick='ApImagePreload.showApGroupsPopup();'> &nbsp <input class='button' id='apgroupsdelete' type='button' value='Delete' style='width:65px;background-color:#E3EAEE;'  onclick='ApImagePreload.removeSelectedOptions(\"apgroupsdelete\");' > <br> ";
var apNamesSelect  = "<select id='apnamesdestselect' multiple='multiple' size='5' style='width:200px;border: 1px solid #7092BE;'>";
if(apNamesTable != null) {
for(idx=0;idx<apNamesTable["rows"].length;idx++){
apNamesSelect += "<option value='" + apNamesTable["rows"][idx][0] + "'> " + apNamesTable["rows"][idx][0] + " </option>";
}
}
apNamesSelect += "</select> ";
var apNamesHTML = apNamesSelect + "<br><br> &nbsp <input  class='button' id='apnamesadd' type='button' value='Add' style='width:65px;background-color:#E3EAEE;'  onclick='ApImagePreload.showApNamesPopup();'> &nbsp <input class='button' id='apnamesdelete' type='button' value='Delete' style='width:65px;background-color:#E3EAEE;'  onclick='ApImagePreload.removeSelectedOptions(\"apnamesdelete\");' > <br> ";
if(preloadStatus == "Inactive"  || (  preloadStatus == "Active" && preloadMode == "All APs") ) {
var displayStyle = "style='display:none'";
} else {
var displayStyle = "";
}
var row5      = "<tr align='left'  " + displayStyle + " id='apgroupsrow' > <td class='labelcell' style='width:30%;'> AP Groups        </td> <td> " + apGroupsHTML + " </td> </tr>";
var row6      = "<tr align='left'  " + displayStyle + " id='apnamesrow'  > <td class='labelcell' style='width:30%;'> AP Names         </td> <td> " + apNamesHTML  + " </td> </tr>";
var configTable = tableStart + row1 + row2 + row2_1 + row3 + row3_1 + row4 + row5 + row6 + tableEnd;
var tableName        = preloadSummaryStatusTable["name"];
var tableHeader      = preloadSummaryStatusTable["th"];
var tableHeaderIndex = preloadSummaryStatusTable["thixs"];
var tableRows        = preloadSummaryStatusTable["rows"];
var apImagePreloadStatusHeader = "<br> <div class='containerheader' align='left'> <font color='black' size='2'> <b> AP Image Preload Status Summary </b> </font> </div>";
var summaryTable       = apImagePreloadStatusHeader + "<table class='datatable' width='30%'>";
var summaryTableHeader = "<tr>";
for(var idx=0;idx<tableHeader.length;idx++) {
summaryTableHeader += "<th>"+tableHeader[idx]+"</th>";
}
summaryTableHeader += " </tr>";
summaryTable       += summaryTableHeader;
this.pagingInfo["totalAps"]           = 0;
this.pagingInfo["currentDisplayPage"] = 1;
this.pagingInfo["startDisplayPage"]   = 1;
for(idx=0;idx<tableRows.length;idx++) {
summaryTable += "<tr align='left' > <td class='labelcell'>"+tableRows[idx][0]+"</td> <td>"+tableRows[idx][1]+"</td></tr>";
if( tableRows[idx][0].toLowerCase() == "total" ) {
this.pagingInfo["totalAps"] = tableRows[idx][1];
}
}
summaryTable       += "</table>";
this.pagingInfo["totalPages"]         = this.pagingInfo["totalAps"] / this.pagingInfo["rowsPerPage"] + ( ((this.pagingInfo["totalAps"] % this.pagingInfo["rowsPerPage"]) > 0)? 1 : 0 );
this.pagingInfo["endDisplayPage"]     = (this.pagingInfo["totalPages"] >= this.pagingInfo["countOfDisplayPageNumbers"] )? this.pagingInfo["startDisplayPage"] + this.pagingInfo["countOfDisplayPageNumbers"] - 1 : this.pagingInfo["totalPages"] ;
var tableName        = preloadStatusTable["name"];
var tableHeader      = preloadStatusTable["th"];
var tableHeaderIndex = preloadStatusTable["thixs"];
var tableRows        = preloadStatusTable["rows"];
var apImagePreloadStatusHeader = "<br> <br> <div class='containerheader' align='left'> <font color='black' size='2'> <b> AP Image Preload Status </b> </font> </div>";
var statusTable       = apImagePreloadStatusHeader + "<table class='datatable zebrastrip' width='100%'>";
var statusTableHeader = "<tr>";
for(var idx=0;idx<tableHeader.length;idx++) {
statusTableHeader += "<th>"+tableHeader[idx]+"</th>";
}
statusTableHeader += " </tr>";
statusTable       += statusTableHeader;
for(idx=0;idx<tableRows.length;idx++) {
statusTable += "<tr align='left' >";
for(var jdx=0;jdx<tableRows[idx].length;jdx++) {
statusTable += "<td>"+tableRows[idx][jdx]+"</td>";
}
statusTable += "</tr>";
}
statusTable     += "</table>";
var pagingDiv       = "";
if( this.pagingInfo["totalPages"] > 0 ) {
pagingDiv       =   "<br> <br> <div id='pagingdiv' align='center'> " + this.getPagingDivContents() + "</div>";
}
var statusTableDiv  =   "<div id='statustablediv'> " + statusTable + pagingDiv + "</div>";
return   configTable + applyButtonTable + summaryTable + statusTableDiv;
}
this.handleRowsPerPageChangeEvent  = function() {
var rowsperpagedropdown  = document.getElementById("rowsperpagedropdown");
var rowsperpage          = rowsperpagedropdown.options[rowsperpagedropdown.selectedIndex].value;
this.pagingInfo["rowsPerPage"]        = rowsperpage;
this.pagingInfo["currentDisplayPage"] = 1;
this.pagingInfo["startDisplayPage"]   = 1;
this.pagingInfo["totalPages"]         = this.pagingInfo["totalAps"] / this.pagingInfo["rowsPerPage"] + ( ((this.pagingInfo["totalAps"] % this.pagingInfo["rowsPerPage"]) > 0)? 1 : 0 );
this.pagingInfo["endDisplayPage"]     = (this.pagingInfo["totalPages"] >= this.pagingInfo["countOfDisplayPageNumbers"] )? this.pagingInfo["startDisplayPage"] + this.pagingInfo["countOfDisplayPageNumbers"] - 1 : this.pagingInfo["totalPages"] ;
this.updateTheStatusTable();
}
this.handlePaginationClickEvent  = function(pageNo) {
if( pageNo == -1 ) {
this.pagingInfo["currentDisplayPage"]--;
if( this.pagingInfo["currentDisplayPage"] < this.pagingInfo["startDisplayPage"] ) {
this.pagingInfo["startDisplayPage"]--;
this.pagingInfo["endDisplayPage"]--;
}
} else if(pageNo == -2) {
this.pagingInfo["currentDisplayPage"]++;
if( this.pagingInfo["currentDisplayPage"] > this.pagingInfo["endDisplayPage"] ) {
this.pagingInfo["startDisplayPage"]++;
this.pagingInfo["endDisplayPage"]++;
}
} else {
this.pagingInfo["currentDisplayPage"] = pageNo;
}
this.updateTheStatusTable();
}
this.updateTheStatusTable  = function() {
var confTable                  = null;
var apGroupsTable              = null;
var apNamesTable               = null;
var preloadSummaryStatusTable  = null;
var preloadStatusTable         = null;
var cmd                        = "show ap image-preload status list start " + (this.pagingInfo["currentDisplayPage"] - 1) * this.pagingInfo["rowsPerPage"] + " page " + this.pagingInfo["rowsPerPage"];
var statusTable = this.getCommandTableRows(cmd,"tables");
var tables = this.summaryTable.concat(statusTable);
for(var tidx=0;tidx<tables.length;tidx++) {
switch(tables[tidx]["name"].toLowerCase()) {
case "ap image preload parameters"        : confTable                 = tables[tidx] ; break;
case "ap groups listed for preload"       : apGroupsTable             = tables[tidx] ; break;
case "ap names listed for preload"        : apNamesTable              = tables[tidx] ; break;
case "ap image preload ap status summary" : preloadSummaryStatusTable = tables[tidx] ; break;
case "ap image preload ap status"         : preloadStatusTable        = tables[tidx] ; break;
}
}
var tableName        = preloadStatusTable["name"];
var tableHeader      = preloadStatusTable["th"];
var tableHeaderIndex = preloadStatusTable["thixs"];
var tableRows        = preloadStatusTable["rows"];
var apImagePreloadStatusHeader = "<br> <br> <div class='containerheader' align='left'> <font color='black' size='2'> <b> AP Image Preload Status </b> </font> </div>";
var statusTable       = apImagePreloadStatusHeader + "<table class='datatable zebrastrip' width='100%'>";
var statusTableHeader = "<tr>";
for(var idx=0;idx<tableHeader.length;idx++) {
statusTableHeader += "<th>"+tableHeader[idx]+"</th>";
}
statusTableHeader += " </tr>";
statusTable       += statusTableHeader;
for(idx=0;idx<tableRows.length;idx++) {
statusTable += "<tr align='left' >";
for(var jdx=0;jdx<tableRows[idx].length;jdx++) {
statusTable += "<td>"+tableRows[idx][jdx]+"</td>";
}
statusTable += "</tr>";
}
statusTable       += "</table>";
var pagingDiv         = "";
pagingDiv       =   "<br> <br> <div id='pagingdiv' align='center'> " + this.getPagingDivContents() + "</div>";
var statusTableDiv            = document.getElementById('statustablediv');
statusTableDiv.innerHTML  = statusTable + pagingDiv ;
}
this.getPagingDivContents = function() {
var divHTML  = "";
if( this.pagingInfo["startDisplayPage"] > 1 ) {
divHTML += "<a style='text-decoration:none;' href='javascript:void(0)' onclick='Javascript : ApImagePreload.handlePaginationClickEvent(-1);'><b>&lsaquo;&lsaquo;prev</b></a>&nbsp&nbsp";
}
for(var page=this.pagingInfo["startDisplayPage"]; page <= this.pagingInfo["endDisplayPage"] ; page++ ) {
if( page == this.pagingInfo["currentDisplayPage"] ) {
divHTML += "<b>"+page+"</b>&nbsp";
} else {
divHTML += "<a href='javascript:void(0)' onclick='Javascript : ApImagePreload.handlePaginationClickEvent("+page+");' ><b>"+page+"</b></a>&nbsp";
}
}
if( this.pagingInfo["totalPages"] > this.pagingInfo["endDisplayPage"] ) {
divHTML += "&nbsp<a style='text-decoration:none;' href='javascript:void(0)' onclick='Javascript : ApImagePreload.handlePaginationClickEvent(-2);'><b>next&rsaquo;&rsaquo;</b></a>&nbsp";
}
var temp     = this.pagingInfo["currentDisplayPage"] * this.pagingInfo["rowsPerPage"];
var startRow = temp -  this.pagingInfo["rowsPerPage"] + 1 ;
var endRow   = ( this.pagingInfo["totalAps"] < temp ) ? this.pagingInfo["totalAps"] : temp ;
divHTML += "&nbsp | " + startRow + "-" + endRow + " of " + this.pagingInfo["totalAps"] ;
divHTML += " &nbsp &nbsp &nbsp <select onchange='ApImagePreload.handleRowsPerPageChangeEvent();' id='rowsperpagedropdown' >";
for(var rows=0; rows < this.pagingInfo["rowsPerPageArray"].length;rows++) {
if( this.pagingInfo["rowsPerPageArray"][rows] == this.pagingInfo["rowsPerPage"] ) {
divHTML += "<option value='" + this.pagingInfo["rowsPerPageArray"][rows] + "' selected>" + this.pagingInfo["rowsPerPageArray"][rows] + "</option>";
} else {
divHTML += "<option value='" + this.pagingInfo["rowsPerPageArray"][rows] + "'>" + this.pagingInfo["rowsPerPageArray"][rows] + "</option>";
}
}
divHTML += "</select> <b> rows per page</b>";
return divHTML;
}
this.getHTML = function() {
WebUtil.nonConfigShow("sidenavcontainer", false);
var vm = WebUtil.nonConfigShow("displayArea", false);
SwitchActionTree.setNavTree("Preload AP Image");
WebUtil.nonConfigShow("sidenavcontainer", true);
this.createPage();
}
this.stopPropagation = function(event,element) {
if(event.stopPropagation){
event.stopPropagation();
} else {
event.cancelBubble = true;
}
}
this.popdownAllPopups = function() {
document.getElementById("popupscontainer").style.display = 'none';
document.getElementById("apgroupspopup").style.display   = 'none';
document.getElementById("apnamespopup").style.display    = 'none';
document.getElementById("warningpopup").style.display    = 'none';
}
this.createPage = function() {
ArciHelper.setGlobalNavListII("Maintenance");
ArciNavList.setActive("PreloadApImage");
var vm = WebUtil.nonConfigShow("displayArea", true);
str = "";
str += "<h2 class=sectiontitle><em> WLAN > </em> Preload AP Image</h2>";
str += "<div id='popupscontainer' style='z-index:10;' onclick='Javascript: ApImagePreload.popdownAllPopups();'>";
str +="</div>";
str += "<div id='warningpopup' style='z-index:20;width:220px;height:200px;background-color:#E0EFFA;position:absolute;top:300px;left:300px;border-right:1px solid #7092BE;border-bottom:1px solid #7092BE;border-top:1px solid white;border-left:1px solid white;display:none;'  onclick='ApImagePreload.stopPropagation(event,this);'> warning popup. </div>";
str += "<div id='apgroupspopup' style='z-index:20;width:220px;height:200px;background-color:#E0EFFA;position:absolute;top:200px;left:700px;border-right:1px solid #7092BE;border-bottom:1px solid #7092BE;border-top:1px solid white;border-left:1px solid white;display:none;' onclick='ApImagePreload.stopPropagation(event,this);'> <img src='/images/busy.gif'/> </div>";
str += "<div id='apnamespopup' style='z-index:20;width:220px;height:200px;background-color:#E0EFFA;position:absolute;top:300px;left:300px;border-right:1px solid #7092BE;border-bottom:1px solid #7092BE;border-top:1px solid white;border-left:1px solid white;display:none;'  onclick='ApImagePreload.stopPropagation(event,this);'> <img src='/images/busy.gif'/> </div>";
if(!this.isApImagePreloadStatusActive()) {
if(this.activateImagePreloadStatus) {
str += "</br>";
str += this.getPreloadApImageActivateScreen("Inactive");
str += "</div>";
vm.innerHTML = str;
return;
} else {
str += "<br> AP Image Preload status is <font color='red'> <b> Inactive </b> </font>. Click <a href='Javascript: ApImagePreload.activateApImagePreload();'>here</a> to activate AP Image Preload. </br>";
str += "</div>";
vm.innerHTML = str;
return;
}
}
str += "</br>";
str += this.getPreloadApImageActivateScreen("Active");
str += "</div>";
vm.innerHTML = str;
}
}
ApImagePreload = new ApImagePreload();
function APRebootFormatter()
{
this.bValid = true;
this.fmtId = function(o)
{
if (null == o)
return null;
var ids = new Array();
ids[ids.length] = "apname";
ids[ids.length] = o.name;
ids[ids.length] = "apgroup";
ids[ids.length] = o.apgroup;
ids[ids.length] = "ipaddr";
ids[ids.length] = o.ipaddr;
ids[ids.length] = "ap-type";
ids[ids.length] = o.aptype;
ids[ids.length] = "wired-mac";
ids[ids.length] = o.macaddr;
ids[ids.length] = "serial-num";
ids[ids.length] = o.serialno;
if(oem_shortname.toLowerCase() == 'dell'){
ids[ids.length] = "service-tag";
ids[ids.length] = o.servicetag;
}
ids[ids.length] = "flags";
ids[ids.length] = o.flags;
ids[ids.length] = "status";
ids[ids.length] = o.status;
return ids;
}
this.get = function(o, name) {
if (null == o)
return null;
switch (name) {
case "check":
return "";
case "checkr":
return "";
case "apname":
return o.name;
case "apgroup":
return o.apgroup;
case "ipaddr":
return o.ipaddr;
case "ap-type":
return o.aptype;
case "wired-mac":
return o.macaddr;
case "serial-num":
return o.serialno;
case "flags":
return o.flags;
case "status":
{
var tmp = o.status;
var tmp2=tmp.split(" ");
if(tmp2[0].toLowerCase()!="up" && tmp2[0].toLowerCase()!="down"){
return -2;
}
if(tmp2[0].toLowerCase()=="down") {
return -1;
}
var day=0;
var hour=0;
var min=0;
var sec=0;
var regExp1=/^(\d+)d:(\d+)h:(\d+)m:(\d+)s$/;
var regExp2=/^(\d+)h:(\d+)m:(\d+)s$/;
var regExp3=/^(\d+)m:(\d+)s$/;
var regExp4=/^(\d+)s$/;
if(tmp2[1].match(regExp1)) {
day=RegExp.$1;
hour=RegExp.$2;
min=RegExp.$3;
sec=RegExp.$4;
} else if(tmp2[1].match(regExp2)) {
hour=RegExp.$1;
min=RegExp.$2;
sec=RegExp.$3;
} else if(tmp2[1].match(regExp3)) {
min=RegExp.$1;
sec=RegExp.$2;
} else if(tmp2[1].match(regExp4)) {
sec=RegExp.$1;
}
return 24*60*60*parseInt(day)+60*60*parseInt(hour)+60*parseInt(min)+parseInt(sec) ;
}
default: return null;
}
}
this.fmt = function(o, name) {
if (null == o)
return null;
var out, url;
switch (name) {
case "checkr":
if(o.status != "up")
var d=  (o.status != "up")? " disabled" : "";
var s =
"<div align='center'><INPUT type=\"radio\" class='radiocheckbox' name='checkr' onClick='ApProvision.selectRadioRow(this)'"+d+" /></div>";
return s;
case "check":
var is_c = o.is_checked ? "checked" : "";
var s =
"<div align='center'><INPUT type=\"checkbox\" class='radiocheckbox' name='checkb' onClick='ApProvision.selectRow(this)' "+is_c+" /></div>";
return s;
case "apname":
return htmltext(o.name);
case "apgroup":
return htmltext(o.apgroup);
case "ipaddr":
return o.ipaddr;
case "ap-type":
return o.aptype;
case "wired-mac":
return o.macaddr;
case "serial-num":
return o.serialno;
case "service-tag":
return o.servicetag;
case "flags":
return o.flags;
case "status":
return o.status;
default: return "&nbsp;";
}
}
this.details = function(o) {
return "";
}
}
