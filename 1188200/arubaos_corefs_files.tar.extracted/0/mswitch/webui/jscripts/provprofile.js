function encodeText(s) {
return encodeURIComponent(s).replace(/\'/g,"%27");
}
function decodeText(s) {
return decodeURIComponent(s);
}
function htmltext(s) {
return s.replace(/\"/g,"&quot;").replace(/\</g,"&lt;").replace(/\>/g,"&gt;");
}
function provisioningProfile() {
var paramList = null;
var selectedProfile = null;
this.isMasterStr = WebUtil.isMaster();
var profiles = new Array();
var usbmode = "",
apPOEPower = "",
ap2xxPOE = "",
apLLDPPSE = "";
this.init = function() {
this.getHeaderHTML();
}
this.getHeaderHTML = function() {
var vObj = new Array();
vObj[0] = new Object();
vObj[0].id = "spanel1";
vObj[0].isBorder = false;
vObj[0].height   = 100;
vObj[0].width    = 25;
vObj[1] = new Object();
vObj[1].id = "spanel2";
vObj[1].isBorder = true;
vObj[1].height   = 100;
vObj[1].width    = 75;
var spage = new scrollable( vObj, null, true );
var str = "";
str = "<h2 class='sectiontitle'><em>Wireless > AP Installation > </em> Provisioning Profiles</h2>";
str += ConfigSwitchHeader.getApInstallationHeaderHTML("pf");
str += "<div id='tabcontentscontainer'>";
str += spage.show();
str += "<div id='spanel4' style='display:none;";
str += "'></div>";
str += "</div>";
str += "<div id='commandscontainer' style='display:none;'>";
str += WebUtil.showApplyCommandBar( "&nbsp;", "provisioningProfile.toggleCommands(this)", "WebUtil.startWait(\"provisioningProfile.executeCommands()\")", WebUtil.isMaster() );
str += "<div>";
var vm  = WebUtil.show( "displayArea", true );
vm.innerHTML = str;
spage.setSize();
this.constructProfileTree( vObj[0].id, vObj[1].id );
ArciNavList.setActive("AP Install");
}
this.constructProfileTree = function( divId1, divId2 ) {
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + encodeText("show profile-list ap provisioning-profile"));
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (dataNode==null || WebUtil.isError(dataNode))
{
alert("Error in getting 'show profile-list ap provisioning-profile' data: " + WebUtil.isError(dataNode));
return ;
}
var tableNode = dataNode.childNodes[0];
profiles = new Array();
if(tableNode.childNodes) {
for (var m = 1; m < tableNode.childNodes.length; m++)
{
var key=tableNode.childNodes[m].firstChild.firstChild;
if (key==null)
profiles[profiles.length]="";
else
profiles[profiles.length]=key.nodeValue;
}
}
var vm = document.getElementById( divId1 );
var str = "";
str += "<table width='100%'><tbody>";
str += "<tr><td><span id='clikImage'><img src='/images/contract.gif' width=10 height=10 border=0 onClick=\"provisioningProfile.contract();\" onkeypress=\"provisioningProfile.contract();\"></span></td>";
str += "<td class=profilelabel><a onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\" onmouseout=\"this.style.color='#000';\"";
str += " onclick=\"provisioningProfile.showAllProfiles();\" >Provisioning Profiles</a></td></tr>";
str += "<tr><td></td><td style='border-bottom:0px;' ><table id='profilelist_table' width='100%'><tbody>";
for (var m = 0; m < profiles.length; m++)
{
str += "<tr><td class=profilelabel style='font-size:11px;'><a onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\"";
str += " onmouseout=\"this.style.color='#000';\" onclick=\"provisioningProfile.showDetail('"+ profiles[m] +"');\" >" + profiles[m] + " </a></td></tr>";
}
str += "</tbody></table>";
str += "</td></tr></tbody></table>";
vm.innerHTML = str;
this.showAllProfiles();
}
this.contract = function() {
var vm  = document.getElementById("clikImage");
var str = "<img src='/images/expand.gif' width=10 height=10 border=0 onClick=\"provisioningProfile.expand();\" onkeypress=\"provisioningProfile.expand();\">";
var HideTable = document.getElementById("profilelist_table");
HideTable.style.display = 'none';
vm.innerHTML = str;
}
this.expand = function() {
var vm  = document.getElementById("clikImage");
var str = "<img src='/images/contract.gif' width=10 height=10 border=0 onClick=\"provisioningProfile.contract();\" onkeypress=\"provisioningProfile.contract();\">";
var HideTable = document.getElementById("profilelist_table");
HideTable.style.display = 'block';
vm.innerHTML = str;
}
this.showDetail = function( profileId ) {
selectedProfile = profileId;
var vm  = document.getElementById("spanel2");
var cmd = "show ap provisioning-profile " + profileId;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + encodeText(cmd));
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (dataNode==null || WebUtil.isError(dataNode))
{
alert("Error in getting '" + cmd + "' data: " + WebUtil.isError(dataNode));
return ;
}
var tableNode = dataNode.childNodes[0];
paramList = this.parseProfileData(tableNode);
var s = "<div class='genericcontainer'>";
s += "<div class='containerheader'><h2>Provision Profile Parameters for " + profileId + "</h2></div>";
s += "<div class='tablecontainer profileTblcontainer'><table class='datatable'><tbody>";
for( var i=1; i<paramList.length; i++ ) {
s += "<tr><td width=25% nowrap class='labelcell'>" + paramList[i].key + "</td>";
if("Remote-AP" == paramList[i].key) {
s += "<td width=25% nowrap><input id=\"" + paramList[i].key + "\" type='checkbox' class='radiocheckbox'";
s += ( paramList[i].value == 'Yes') ? 'checked ' : '';
s += "/></td>";
} else if("PPPOE Password" == paramList[i].key || "USB Password" == paramList[i].key) {
s += "<td width=25% nowrap><input id=\"" + paramList[i].key + "\" type=\"password\" value=\"" + paramList[i].value + "\"></br>Retype:</br><input id=\"" + paramList[i].key + "_confirm\" type=\"password\" value=\"" + paramList[i].value + "\" ></td>";
} else if("USB power mode" == paramList[i].key) {
usbmode = paramList[i].value;
s += "<td width=25% nowrap><select id=\"" + paramList[i].key + "\">";
s += "<option value='auto'" + (usbmode == 'auto' ? ' selected' : '') + ">Auto</option>";
s += "<option value='disable'" + (usbmode == 'disable' ? ' selected' : '') + ">Disable</option>";
s += "<option value='enable'" + (usbmode == 'enable' ? ' selected' : '') + ">Enable</option>";
s += "</select></td>";
} else if("Cellular modem network preference" == paramList[i].key) {
cell_network_preference = paramList[i].value;
s += "<td width=25% nowrap><select id=\"" + paramList[i].key + "\">";
s += "<option value='3g-only'" + (cell_network_preference == '3g-only' ? ' selected' : '') + ">3g-only</option>";
s += "<option value='4g-only'" + (cell_network_preference == '4g-only' ? ' selected' : '') + ">4g-only</option>";
s += "<option value='advanced'" + (cell_network_preference == 'advanced' ? ' selected' : '') + ">advanced</option>";
s += "<option value='auto'" + (cell_network_preference == 'auto' ? ' selected' : '') + ">auto</option>";
s += "</select></td>";
} else if("Mesh Role" == paramList[i].key) {
var role = paramList[i].value;
s += "<td width=25% nowrap><select id=\"" + paramList[i].key + "\">";
s += "<option value='none' selected>None</option>";
s += "<option value='mesh-point'>Mesh Point</option>";
s += "<option value='mesh-portal'>Mesh Portal</option>";
s += "<option value='remote-mesh-portal'>Remote Mesh Portal</option>";
s += "</select></td>";
} else if("USB Device Type" == paramList[i].key) {
var selectedDeviceType = paramList[i].value;
s += this.getUSBType(selectedDeviceType, paramList[i].key);
} else if("AP LLDP PSE detection" == paramList[i].key){
apLLDPPSE = paramList[i].value;
s += "<td width=25% nowrap><select id=\"" + paramList[i].key + "\">";
s += "<option value='disabled'" + (apLLDPPSE == 'disabled' ? ' selected' : '') + ">Disable</option>";
s += "<option value='enabled'" + (apLLDPPSE == 'enabled' ? ' selected' : '') + ">Enable</option>";
s += "</select></td>";
} else {
s += "<td width=25% nowrap><input id=\"" + paramList[i].key + "\" type=\"text\" value=\"" + paramList[i].value + "\"></td>";
}
if(paramList[i+1]!= null)
{
s += "<td width=25% nowrap class='labelcell'>" + paramList[i+1].key + "</td>";
if("Remote-AP" == paramList[i+1].key) {
s += "<td width=25% nowrap><input id=\"" + paramList[i+1].key + "\" type='checkbox' class='radiocheckbox'";
s += ( paramList[i+1].value == 'Yes') ? 'checked ' : '';
s += "/></td>";
} else if("PPPOE Password" == paramList[i+1].key || "USB Password" == paramList[i+1].key) {
s += "<td width=25% nowrap><input id=\"" + paramList[i+1].key + "\" type=\"password\" value=\"" + paramList[i+1].value + "\"></br>Retype:</br><input id=\"" + paramList[i+1].key + "_confirm\" type=\"password\" value=\"" + paramList[i+1].value + "\" ></td></tr>";
} else if("USB power mode" == paramList[i+1].key) {
usbmode = paramList[i+1].value;
s += "<td width=25% nowrap><select id=\"" + paramList[i+1].key + "\">";
s += "<option value='auto'" + (usbmode == 'auto' ? ' selected' : '') + ">Auto</option>";
s += "<option value='disable'" + (usbmode == 'disable' ? ' selected' : '') + ">Disable</option>";
s += "<option value='enable'" + (usbmode == 'enable' ? ' selected' : '') + ">Enable</option>";
s += "</select></td>";
} else if("Cellular modem network preference" == paramList[i+1].key) {
cell_network_preference = paramList[i+1].value;
s += "<td width=25% nowrap><select id=\"" + paramList[i+1].key + "\">";
s += "<option value='3g-only'" + (cell_network_preference == '3g-only' ? ' selected' : '') + ">3g-only</option>";
s += "<option value='4g-only'" + (cell_network_preference == '4g-only' ? ' selected' : '') + ">4g-only</option>";
s += "<option value='advanced'" + (cell_network_preference == 'advanced' ? ' selected' : '') + ">advanced</option>";
s += "<option value='auto'" + (cell_network_preference == 'auto' ? ' selected' : '') + ">auto</option>";
s += "</select></td>";
} else if("Mesh Role" == paramList[i+1].key) {
s += "<td width=25% nowrap><select id=\"" + paramList[i+1].key + "\">";
s += "<option value='none' selected>None</option>";
s += "<option value='mesh-point'>Mesh Point</option>";
s += "<option value='mesh-portal'>Mesh Portal</option>";
s += "<option value='remote-mesh-portal'>Remote Mesh Portal</option>";
s += "</select></td></tr>";
} else if("USB Device Type" == paramList[i+1].key) {
var selectedDeviceType = paramList[i+1].value;
s += this.getUSBType(selectedDeviceType, paramList[i+1].key);
} else if("Master IP/FQDN" == paramList[i+1].key) {
s += "<td width=25% nowrap><select id='actionList' \>";
s += "<option value='set' "   + ((!paramList[i+1].value.match(new RegExp(/^\s*$/))) ? ' selected' : '') + ">Set</option>";
s += "<option value='clear' " +  (paramList[i+1].value.match(new RegExp(/^\s*$/)) ? ' selected' : '') + ">Clear</option>";
s += "</select>&nbsp;&nbsp;";
s += "<input id=\"" + paramList[i+1].key + "\" type=\"text\" value=\"" + ((paramList[i+1].value == "N/A") ? "":paramList[i+1].value) + "\"></td></tr>";
} else if("AP POE Power optimization" == paramList[i+1].key){
apPOEPower = paramList[i+1].value;
s += "<td width=25% nowrap><select id=\"" + paramList[i+1].key + "\">";
s += "<option value='disabled'" + (apPOEPower == 'disabled' ? ' selected' : '') + ">Disable</option>";
s += "<option value='enabled'" + (apPOEPower == 'enabled' ? ' selected' : '') + ">Enable</option>";
s += "</select></td>";
} else if("AP2xx prestandard POE detection" == paramList[i+1].key){
ap2xxPOE = paramList[i+1].value;
s += "<td width=25% nowrap><select id=\"" + paramList[i+1].key + "\">";
s += "<option value='disabled'" + (ap2xxPOE.toLowerCase() == 'disabled' ? ' selected' : '') + ">Disable</option>";
s += "<option value='enabled'" + (ap2xxPOE.toLowerCase() == 'enabled' ? ' selected' : '') + ">Enable</option>";
s += "</select></td>";
} else {
s += "<td width=25% nowrap><input id=\"" + paramList[i+1].key + "\" type=\"text\" value=\"" + paramList[i+1].value + "\"></td></tr>";
}
}
i=i+1;
}
s += "</tbody></table></div></div>";
if(vm) {
vm.innerHTML = s;
WebUtil.show("commandscontainer",true);
} else {
return s;
}
}
this.getUniqueList = function(o) {
var r = new Array();
var list = ["any", "ether-lte", "airprime"];
for(var i=0; i<o.length; i++) {
if(r[o[i]["device_type"]]) continue;
r[o[i]["device_type"]] = o[i]["device_type"];
list[list.length] = o[i]["device_type"];
}
return list;
}
this.getUniqueList = function(o) {
var arrDeviceType = new Array();
arrDeviceType["--"] = "--";
arrDeviceType["acm"] = "acm";
arrDeviceType["airprime"] = "airprime";
arrDeviceType["rndis"] = "rndis";
arrDeviceType["huawei-cdc"] = "huawei-cdc";
arrDeviceType["rndis-pantech-uml295"] = "rndis-pantech-uml295";
arrDeviceType["rndis-l800"] = "rndis-l800";
arrDeviceType["option-novatel-u620"] = "option-novatel-u620";
arrDeviceType["netgear-gobi"] = "netgear-gobi";
arrDeviceType["hso"] = "hso";
arrDeviceType["option"] = "option";
arrDeviceType["pantech-3g"] = "pantech-3g";
arrDeviceType["sierra-evdo"] = "sierra-evdo";
arrDeviceType["sierra-gsm"] = "sierra-gsm";
arrDeviceType["none"] = "none";
arrDeviceType["ether"] = "ether";
arrDeviceType["pantech-uml290"] = "pantech-uml290";
arrDeviceType["ptumlusbnet"] = "ptumlusbnet";
arrDeviceType["sierrausbnet"] = "sierrausbnet";
arrDeviceType["storage"] = "storage";
for(var i=0; i<o.length; i++) {
if(arrDeviceType[o[i]["device_type"]]) continue;
arrDeviceType[o[i]["device_type"]] = o[i]["device_type"];
}
return arrDeviceType;
}
this.getUSBType = function(selectedDeviceType, selectID) {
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
var devType = this.getUniqueList(this.items);
var s = "";
s += "<td width=25% nowrap><select id=\"" + selectID + "\">";
for(var d in devType) {
s += "<option value=" + d + " " +(selectedDeviceType == d ? ' selected' : '')+ ">" + d + "</option>";
}
s += "</select></td>";
return s;
}
this.showAllProfiles = function() {
var vm  = document.getElementById("spanel2");
var	str = "<div class='genericcontainer' style='padding:5px'>";
str += "<div class='staticheader'><h3>Provisioning Profile</h3></div>";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<th>Instance</th><th>Actions</th>";
for( var i=0; i<profiles.length; i++ ) {
str += "<tr><td width='40%'>"+profiles[i]+"</td>";
str += "<td><input type='button' name='referBtn' class='button' value='Show Reference' onclick=\"provisioningProfile.Util('refer', '"+ profiles[i] +"', this);\" "+this.isMasterStr+" />";
str += "&nbsp;<input type='button' class='button' value='Delete' onclick=\"provisioningProfile.Util('delete', '"+ profiles[i] +"');\" "+this.isMasterStr+" /></td></tr>";
}
if( profiles.length == 0 )
str += "<tr><td colspan='2'>None found</td></tr>";
str += "<tr class='datatableplaintr'><td colspan='2'>";
str += "<div id='addNew'><input type='text' id='newProf' style='width:150px' />&nbsp;<input type='button' class='button' value='Add' onclick=\"provisioningProfile.Util('add', '');\" "+this.isMasterStr+" /></div>";
str += "</td></tr>";
str += "</tbody></table>";
str += "</div><div id='referanceDiv'></div>";
WebUtil.show("commandscontainer",false);
if(vm) vm.innerHTML = str;
else return str;
}
this.Util = function(action, strProfile, elt) {
var cmd = "";
var dataNode = null;
if( action == "add" ) {
strProfile = document.getElementById("newProf").value;
} else if( action == "delete" ) {
if( confirm("Are you sure you want to delete profile \""+strProfile+"\"?") ) {
cmd += "no ";
}
} else if( action == "refer" ) {
var buttonObj = document.getElementsByName("referBtn");
var vm = document.getElementById("referanceDiv");
if(elt.value == "Show Reference") {
cmd = "show reference ap provisioning-profile " + strProfile;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + encodeText(cmd));
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (dataNode==null || WebUtil.isError(dataNode))
{
alert("Error in getting '" + cmd + "' data: " + WebUtil.isError(dataNode));
return ;
}
var tableNode = dataNode.childNodes[0];
var List = this.parseProfileData(tableNode);
var	s = "<div class='genericcontainer' style='padding:5px'>";
s += "<div><h2>References to Provisioning Profile - " + JsspCore.sgmlEntityEncode(strProfile) + "</h2></div>";
s += "<table class='datatable zebrastrip'><tbody>";
s += "<tr><th>Profile Type</th><th>Instances</th><th>Count</th></tr>";
for( var i=1; i<List.length; i++ ) {
var data = List[i].key.split(" ");
s += "<tr><td width=25%>" + data[0] + "</td>";
s += "<td width=25%>" + data[1] + "</td>";
s += "<td width=25%>" + List[i].value + "</td></tr>"
}
s += "</tbody></table></div></div>";
if(vm) vm.innerHTML = s;
vm.style.display = 'block';
for( var j=0; j<buttonObj.length; j++ ){
buttonObj[j].value = "Show Reference";
}
elt.value = "Hide Reference";
return;
} else if (elt.value == "Hide Reference") {
vm.style.display = 'none';
elt.value = "Show Reference";
return;
}
}
cmd += "ap provisioning-profile " + strProfile;
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd));
if( xDoc != null ) dataNode = WebUtil.getResult(xDoc);
if( WebUtil.isError(dataNode) ) {
var errVm = document.getElementById('result');
if(errVm) errVm.innerHTML = "<font color='red'>"+WebUtil.isError(dataNode)+"</font>";
else alert( WebUtil.isError(dataNode) );
return;
}
this.getHeaderHTML();
}
this.parseProfileData = function(tableNode) {
var list = new Array();
for (var m = 0; m < tableNode.childNodes.length; m++)
{
var key=tableNode.childNodes[m].firstChild.firstChild.nodeValue;
var vnode=tableNode.childNodes[m].childNodes;
var value = "";
if (vnode!=null) {
for (var i=1; i<vnode.length; i++) {
if (vnode[i].childNodes[0]!=null) {
if (i>1)
value += " ";
value += vnode[i].childNodes[0].nodeValue;
} else {
value += "";
}
}
}
var len = list.length;
list[len] = new Object();
list[len].key = key;
list[len].value = value;
}
return list;
}
this.executeCommands = function ()
{
var res = "";
try {
var vm=WebUtil.show('result',true);
var cmds = this.buildCommands();
if(null == cmds || cmds.length <= 1)
return;
var failmsg="";
for (var i=1; i<cmds.length; i++)
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + encodeText(cmds[0] + " " + cmds[i]));
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
var errmsg = WebUtil.isError(dataNode);
if (errmsg!=null)
{
failmsg+="<font color='red'>Error processing command '"+htmltext(cmds[i])+"':"+ errmsg +"</font><br>";
}
}
if (cmds.length > 0) {
if (failmsg.length>0) {
res = failmsg;
} else {
res = "<font color='blue'>Configuration Updated Successfully</font><br>";
this.getHeaderHTML();
}
}
} catch (e) {
if (e!="validate failure")
throw(e);
} finally {
WebUtil.stopWait();
vm=WebUtil.show('result',true);
vm.innerHTML=res;
WebUtil.show('commands',false);
}
}
this.toggleCommands = function (srcElt)
{
elt=document.getElementById('commands');
if(elt.style.display=='block')
{
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else
{
elt.innerHTML="";
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var buf = "";
var cbuf = "";
buf += "<table>"
buf += "<tr><td>";
var cmds = this.buildCommands();
if(null == cmds) return;
for (var j=0; j<cmds.length; j++)
{
cbuf += cmds[j] + "<br>" + "&nbsp;&nbsp;";
}
if (cmds.length<=1)
cbuf = WebUtil.noChangeMsg;
buf += cbuf;
buf += "</td></tr>";
buf += "</table>";
elt.innerHTML = buf;
var vm=WebUtil.show('result',true);
vm.innerHTML="&nbsp;";
}
}
this.buildCommands = function () {
var ncmds = new Array();
var cmds = new Array();
var isRemote = document.getElementById('Remote-AP');
var master = document.getElementById('Master IP/FQDN').value;
var strAction = document.getElementById("actionList").value;
var PPPUser = document.getElementById('PPPOE User Name').value;
var PPPPasswd = document.getElementById('PPPOE Password').value;
var PPPconfPasswd = document.getElementById('PPPOE Password_confirm').value
var PPPservice = document.getElementById('PPPOE Service Name').value;
var USBUser = document.getElementById('USB User Name').value;
var USBPasswd = document.getElementById('USB Password').value;
var USBconfPasswd = document.getElementById('USB Password_confirm').value
var USBTypes = document.getElementById('USB Device Type').value;
var APPowerMode = document.getElementById('AP POE Power optimization').value;
var APLLDP = document.getElementById('AP LLDP PSE detection').value;
var AP2xx = document.getElementById('AP2xx prestandard POE detection').value;
var USBIdent = document.getElementById('USB Device Identifier').value;
var USBDial = document.getElementById('USB Dial String').value;
var USBInit = document.getElementById('USB Initialization String').value;
var USBTTY = document.getElementById('USB TTY device data path').value;
var USBTTYControl = document.getElementById('USB TTY device control path').value;
var USBmodeswitch = document.getElementById('USB modeswitch parameters').value;
var ethernet_priority = document.getElementById('Link Priority Ethernet').value;
var cellular_priority = document.getElementById('Link Priority Cellular').value;
var network_preference = document.getElementById('Cellular modem network preference').value;
var dot1User = document.getElementById('Username of AP so that AP can authenticate to 802.1x using PEAP').value;
var dot1PWD = document.getElementById('Password of AP so that AP can authenticate to 802.1x using PEAP').value;
var uplinkVlan = document.getElementById('Uplink VLAN').value.trim();
var USBPower = document.getElementById('USB power mode')?document.getElementById('USB power mode').value:null;
var remote_index = 1;
if(isRemote) {
remote_index = remote_index+1;
if(isRemote.checked && paramList[1].value != "Yes")
cmds[cmds.length] = "remote-ap";
else if(isRemote.checked == false && paramList[1].value != "No")
cmds[cmds.length] = "no remote-ap";
}
if(strAction=="set") {
if(master.length > 0 && JsspCore.trim(master) != null && master != paramList[0+remote_index].value)
cmds[cmds.length] = "master " + strAction + " " + master;
else if((null == JsspCore.trim(master) || "" == JsspCore.trim(master)) && "N/A" != paramList[0+remote_index].value)
cmds[cmds.length] = "no master";
}else if (strAction=="clear" && !paramList[0+remote_index].value.match(new RegExp(/^\s*$/))){
cmds[cmds.length] = "master " + strAction;
}
if(PPPUser.length > 0 && JsspCore.trim(PPPUser) != null && PPPUser != paramList[1+remote_index].value)
cmds[cmds.length] = "pppoe-user " + PPPUser;
else if(null == JsspCore.trim(PPPUser) && "" != paramList[1+remote_index].value)
cmds[cmds.length] = "no pppoe-user";
if(PPPPasswd.length > 0 && JsspCore.trim(PPPPasswd) != null && PPPPasswd != paramList[2+remote_index].value) {
if(PPPPasswd != PPPconfPasswd) {
alert("PPPoE passwords do not match.");
return null;
}
cmds[cmds.length] = "pppoe-passwd " + PPPPasswd;
} else if(null == JsspCore.trim(PPPPasswd) && "" != paramList[2+remote_index].value) {
cmds[cmds.length] = "no pppoe-passwd";
}
if(PPPservice.length > 0 && JsspCore.trim(PPPservice) != null && PPPservice != paramList[3+remote_index].value)
cmds[cmds.length] = "pppoe-service-name " + PPPservice;
else if(null == JsspCore.trim(PPPservice) && "" != paramList[3+remote_index].value)
cmds[cmds.length] = "no pppoe-service-name";
if(USBUser.length > 0 && JsspCore.trim(USBUser) != null && USBUser != paramList[4+remote_index].value)
cmds[cmds.length] = "usb-user " + USBUser;
else if(null == JsspCore.trim(USBUser) && "" != paramList[4+remote_index].value)
cmds[cmds.length] = "no usb-user";
if(USBPasswd.length > 0 && JsspCore.trim(USBPasswd) != null && USBPasswd != paramList[5+remote_index].value) {
if(USBconfPasswd != USBPasswd) {
alert("USB passwords do not match.");
return null;
}
cmds[cmds.length] = "usb-passwd " + USBPasswd;
} else if(null == JsspCore.trim(USBPasswd) && "" != paramList[5+remote_index].value) {
cmds[cmds.length] = "no usb-passwd";
}
if (USBTypes != paramList[6+remote_index].value) {
if (0 < USBTypes.length && ('--' != USBTypes && '' != USBTypes)) {
cmds[cmds.length] = "usb-type \"" + encodeText(USBTypes) + "\"";
} else {
if (('--' == USBTypes || '' == USBTypes) && "" != paramList[6+remote_index].value) {
cmds[cmds.length] = "no usb-type";
}
}
}
if(APPowerMode.toLowerCase() !== apPOEPower.toLowerCase()){
cmds[cmds.length] = "ap-poe-power-optimization \"" + encodeText(APPowerMode.toLowerCase()) + "\"";
}
if(APLLDP.toLowerCase() !== apLLDPPSE.toLowerCase()) {
cmds[cmds.length] = "ap-lldp-pse-detect \"" + encodeText(APLLDP.toLowerCase()) + "\"";
}
if(AP2xx.toLowerCase() !== ap2xxPOE.toLowerCase()) {
if(AP2xx.toLowerCase() == "enabled") {
cmds[cmds.length] = "ap2xx-prestandard-poe-detection";
}
else {
cmds[cmds.length] = "no ap2xx-prestandard-poe-detection";
}
}
if (USBPower != usbmode) {
cmds[cmds.length] = "usb-power-mode \"" + encodeText(USBPower) + "\"";
}
if (network_preference != cell_network_preference) {
cmds[cmds.length] = "cellular_nw_preference " + network_preference;
}
if(USBIdent.length > 0 && JsspCore.trim(USBIdent) != null && USBIdent != paramList[7+remote_index].value)
cmds[cmds.length] = "usb-dev " + USBIdent;
else if(null == JsspCore.trim(USBIdent) && "" != paramList[7+remote_index].value)
cmds[cmds.length] = "no usb-dev";
if(USBDial.length > 0 && JsspCore.trim(USBDial) != null && USBDial != paramList[8+remote_index].value)
cmds[cmds.length] = "usb-dial " + USBDial;
else if(null == JsspCore.trim(USBDial) && "" != paramList[8+remote_index].value)
cmds[cmds.length] = "no usb-dial";
if(USBInit.length > 0 && JsspCore.trim(USBInit) != null && USBInit != paramList[9+remote_index].value)
cmds[cmds.length] = "usb-init " + USBInit;
else if(null == JsspCore.trim(USBInit) && "" != paramList[9+remote_index].value)
cmds[cmds.length] = "no usb-init";
if(USBTTY.length > 0 && JsspCore.trim(USBTTY) != null && USBTTY != paramList[10+remote_index].value)
cmds[cmds.length] = "usb-tty " + USBTTY;
else if(null == JsspCore.trim(USBTTY) && "" != paramList[10+remote_index].value)
cmds[cmds.length] = "no usb-tty";
if(USBTTYControl.length > 0 && JsspCore.trim(USBTTYControl) != null && USBTTYControl != paramList[11+remote_index].value)
cmds[cmds.length] = "usb-tty-control " + USBTTYControl;
else if(null == JsspCore.trim(USBTTYControl) && "" != paramList[11+remote_index].value)
cmds[cmds.length] = "no usb-tty-control";
if(USBmodeswitch.length > 0 && JsspCore.trim(USBmodeswitch) != null && USBmodeswitch != paramList[12+remote_index].value)
cmds[cmds.length] = "usb-modeswitch " + USBmodeswitch;
else if(null == JsspCore.trim(USBmodeswitch) && "" != paramList[12+remote_index].value)
cmds[cmds.length] = "no usb-modeswitch";
if(ethernet_priority.length > 0 && JsspCore.trim(ethernet_priority) != null && ethernet_priority != paramList[13+remote_index].value) {
if(ethernet_priority >= 0 && ethernet_priority <= 255) {
cmds[cmds.length] = "link-priority-ethernet " + ethernet_priority;
} else {
alert("Ethernet priority should be between 0 and 255.");
return null;
}
} else if(null == JsspCore.trim(ethernet_priority)) {
alert("Ethernet priority should be between 0 and 255.");
return null;
}
if(cellular_priority.length > 0 && JsspCore.trim(cellular_priority) != null && cellular_priority != paramList[14+remote_index].value) {
if(cellular_priority >= 0 && cellular_priority <= 255) {
cmds[cmds.length] = "link-priority-cellular " + cellular_priority;
} else {
alert("Cellular priority should be between 0 and 255.");
return null;
}
} else if(null == JsspCore.trim(cellular_priority)) {
alert("Cellular priority should be between 0 and 255.");
return null;
}
if(dot1User.length > 0 && JsspCore.trim(dot1User) != null && dot1User != paramList[16+remote_index].value)
cmds[cmds.length] = "apdot1x-username " + dot1User;
else if(null == JsspCore.trim(dot1User) && "" != paramList[16+remote_index].value)
cmds[cmds.length] = "no apdot1x-username";
if(dot1PWD.length > 0 && JsspCore.trim(dot1PWD) != null && dot1PWD != paramList[17+remote_index].value)
cmds[cmds.length] = "apdot1x-passwd " + dot1PWD;
else if(null == JsspCore.trim(dot1PWD) && "" != paramList[17+remote_index].value)
cmds[cmds.length] = "no apdot1x-passwd";
if(uplinkVlan.length > 0 && JsspCore.trim(uplinkVlan) != null && uplinkVlan != paramList[18+remote_index].value) {
if(("" == uplinkVlan) || uplinkVlan < 0 || uplinkVlan > 4095){
alert("Uplink Vlan value should be between 0 and 4095");
document.getElementById('Uplink VLAN').select();
return null;
} else {
cmds[cmds.length] = "uplink-vlan " + uplinkVlan;
}
}
else if(null == JsspCore.trim(uplinkVlan) && "" != paramList[18+remote_index].value)
cmds[cmds.length] = "no uplink-vlan";
if (cmds.length > 0) {
ncmds[ncmds.length] = "ap provisioning-profile \"" + selectedProfile + "\"";
ncmds = ncmds.concat(cmds);
ncmds[ncmds.length] = "reprovision" ;
}
return ncmds;
}
}
provisioningProfile = new provisioningProfile();
