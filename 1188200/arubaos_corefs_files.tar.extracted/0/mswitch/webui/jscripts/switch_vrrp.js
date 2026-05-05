function masterRedundancy() {
this.isMaster = WebUtil.isMaster("boolean");
this.getDataNode = function() {
var cmd = "show master-redundancy";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var errMsg = WebUtil.isError(dataNode);
if(errMsg) {
if(errMsg.match("not configured"))
this.isConfigured = false;
}
return dataNode;
}
this.getDataObj = function() {
this.isConfigured = true;
this.dflag = false;
this.dataObj = new Object();
this.dataObj.mVrrp = "";
this.dataObj.cState = "";
this.dataObj.pIpAddr = "";
this.dataObj.pIpsec = "";
this.dataObj.certype = "";
this.dataObj.caCert = "";
this.dataObj.serCert = "";
this.dataObj.pMac = "";
this.dataObj.pSB = "";
var node = this.getDataNode();
if(this.isConfigured) {
var dataNode = node.getElementsByTagName("data");
for(var i=0; i<dataNode.length; i++) {
var nodeVal = (dataNode[i].hasChildNodes())?dataNode[i].firstChild.nodeValue:"";
var nodeStr = JsspCore.trim(WebUtil.decodeUiValue(nodeVal));
if(nodeStr.match(new RegExp("VRRP Id (.*) current state is (.*)"))) {
this.dataObj.mVrrp = RegExp.$1;
this.dataObj.cState = RegExp.$2;
} else if(nodeStr.match(new RegExp("Peer's IP Address is (.*)"))) {
this.dataObj.pIpAddr = RegExp.$1;
} else if(nodeStr.match(new RegExp("Peer's IPSEC Key is (.*)"))) {
this.dataObj.pIpsec = RegExp.$1;
} else if(nodeStr.match(new RegExp("(.*) Certificate$"))) {
this.dataObj.certype = RegExp.$1;
} else if(nodeStr.match(new RegExp("CA Certificate is (.*)"))) {
this.dataObj.caCert = RegExp.$1;
} else if(nodeStr.match(new RegExp("Server Certificate is (.*)"))) {
this.dataObj.serCert = RegExp.$1;
} else if(nodeStr.match(new RegExp("Peer's MAC Address is (.*)"))) {
this.dataObj.pMac = RegExp.$1;
} else if(nodeStr.match(new RegExp("Suite-B Algorithm is (.*)"))) {
this.dataObj.pSB = RegExp.$1;
} else ;
}
}
}
this.setDirtyflag = function() {
this.dflag = true;
WebUtil.clearPassword("pIpsec", "rpIpsec");
}
this.show = function() {
var str = "";
str = "<div class='genericcontainer' id='masterRedundancy'>";
str += "<div class='containerheader'><h3>Master Redundancy</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='40%' title='Master Switch virtual router id (1-255)'>Master VRRP</td>";
str += "<td><input type='text' name='mVrrp' ";
str += (this.isConfigured) ? "value='"+ this.dataObj.mVrrp + "' " : "";
str += "/></td></tr>";
str += "<tr><td class='labelcell' title='IP Address <A.B.C.D>'>Peer's IP Address</td>";
str += "<td><input type='text' name='pIpAddr' ";
str += " onChange='vrrp.mRedundancy.setDirtyflag()'";
str += (this.isConfigured) ? "value='"+this.dataObj.pIpAddr+"' " : "";
str += "></td></tr>";
str += "<tr><td class='labelcell'>Authentication</td>";
str += "<td>";
str += "<input class='radiocheckbox' type='radio' name='auth' " +(this.dataObj.certype==""?"checked":"") + " onClick='vrrp.mRedundancy.oncheckKeyAuthtype()' >&nbsp;IPSec Key&nbsp;&nbsp;";
str += "<input class='radiocheckbox' type='radio' name='auth' " +(this.dataObj.certype!=""?"checked":"") + " onClick='vrrp.mRedundancy.oncheckCertAuthtype()' >&nbsp;Certificate";
str += "</td></tr>";
if(this.dataObj.certype=="") {
str += "<tr id='key1'>";
} else {
str += "<tr id='key1' style='display:none;'>";
}
str +="<td class='labelcell'>Peer's IPSec Key</td>";
str += "<td>";
str += "<input type='text' style='display:none;'><input type='password' style='display:none;'></input>";
str += "<input type='password' name='pIpsec' ";
str += (this.isConfigured) ? "value='"+this.dataObj.pIpsec+"'" : "";
str += "onFocus='vrrp.mRedundancy.setDirtyflag()'";
str += "></td></tr>";
if(this.dataObj.certype==""){
str += "<tr id='key2'>";
}else{
str += "<tr id='key2' style='display:none>";
}
str += "<td class='labelcell'>Retype Peer's IPSec Key</td>";
str += "<td><input type='password' name='rpIpsec' ";
str += (this.isConfigured) ? "value='"+this.dataObj.pIpsec+"'" : "";
str += "></td></tr>";
str += "<tr id='cert1' style='display:";
str += (this.dataObj.certype==""?"none":"")+"'><td class='labelcell'>Certificate Type</td>";
str += "<td><select name='certype' onChange='vrrp.mRedundancy.oncheckCertype()'>";
str += "<option value='custom' "+(this.dataObj.certype=="Custom"?"SELECTED":"")+">Custom</option>";
str += "<option value='factory' "+(this.dataObj.certype=="Factory"?"SELECTED":"")+">Factory</option>";
str += "</select></td></tr>";
str += "<tr id='cert2' style='display:";
str += (this.dataObj.certype==""?"none":"")+"'><td class='labelcell'>Peer's MAC Address</td>";
str += "<td><input type='text' name='pMac' ";
str += (this.isConfigured) ? "value='"+this.dataObj.pMac+"'" : "";
str += "onChange='vrrp.mRedundancy.setDirtyflag()'";
str += "></td></tr>";
str += "<tr id='custcert1' style='display:";
str += (this.dataObj.certype=="Custom"?"":"none")+"'><td class='labelcell'>CA Certificate</td>";
str += "<td><input type='text' name='caCert' ";
str += (this.isConfigured) ? "value='"+this.dataObj.caCert+"'" : "";
str += "></td></tr>";
str += "<tr id='custcert2' style='display:";
str += (this.dataObj.certype=="Custom"?"":"none")+"'><td class='labelcell'>Server Certificate</td>";
str += "<td><input type='text' name='serCert' ";
str += (this.isConfigured) ? "value='"+this.dataObj.serCert+"'" : "";
str += "></td></tr>";
str += "<tr id='custcert3' style='display:";
str += (this.dataObj.certype=="Custom"?"":"none")+"'><td class='labelcell'>Suite-B Algorithm</td>";
str += "<td><select name='pSB' >";
str += "<option value='' "+(this.dataObj.pSB==""?"SELECTED":"")+">--NONE--</option>";
str += "<option value='gcm128' "+(this.dataObj.pSB=="gcm128"?"SELECTED":"")+">GCM128</option>";
str += "<option value='gcm256' "+(this.dataObj.pSB=="gcm256"?"SELECTED":"")+">GCM256</option>";
str += "</select></td></tr>";
str += "</tbody></table>";
str += "</div>";
return str;
}
this.oncheckKeyAuthtype = function() {
document.getElementById("cert1").style.display='none';
document.getElementById("cert2").style.display='none';
document.getElementById("custcert1").style.display="none";
document.getElementById("custcert2").style.display="none";
document.getElementById("custcert3").style.display="none";
document.getElementsByName("pMac")[0].value="";
document.getElementById("key1").style.display="";
document.getElementById("key2").style.display="";
}
this.oncheckCertAuthtype = function() {
document.getElementById("cert1").style.display="";
document.getElementById("cert2").style.display="";
document.getElementById("key1").style.display="none";
document.getElementById("key1").style.display="none";
document.getElementById("key2").style.display="none";
document.getElementById("key2").style.display="none";
this.oncheckCertype();
}
this.oncheckCertype = function() {
var vm = document.getElementsByName("certype")[0];
if (vm.options[vm.selectedIndex].value=="factory") {
document.getElementById("custcert1").style.display="none";
document.getElementById("custcert2").style.display="none";
document.getElementById("custcert3").style.display="none";
document.getElementsByName("caCert")[0].value="";
document.getElementsByName("serCert")[0].value="";
document.getElementsByName("pSB")[0].value="";
} else {
document.getElementById("custcert1").style.display="";
document.getElementById("custcert2").style.display="";
document.getElementById("custcert3").style.display="";
}
}
this.buildCommands = function(isView) {
var clr = "red";
var cmd = new Array();
var prefix = "master-redundancy";
var tabchr = (isView) ? "&nbsp;&nbsp;" : prefix+" ";
var masterVrrp = document.getElementsByName("mVrrp")[0];
var peerIpAddr = document.getElementsByName("pIpAddr")[0];
var peerIpsec  = document.getElementsByName("pIpsec")[0];
var rPeerIpsec = document.getElementsByName("rpIpsec")[0];
var certype = document.getElementsByName("certype")[0];
var caCert = document.getElementsByName("caCert")[0];
var serCert = document.getElementsByName("serCert")[0];
var pMac = document.getElementsByName("pMac")[0];
var pSB = document.getElementsByName("pSB")[0];
var authCtrls = document.getElementsByName("auth");
var auth = "certificate";
if (authCtrls.length > 0 && authCtrls[0].checked) {
auth = "key";
}
if(!this.isMaster && ArciHelper.swrole != "standby")
return cmd;
if(masterVrrp.value != this.dataObj.mVrrp) {
if(masterVrrp.value.length) {
if(!masterVrrp.value.match(new RegExp("^[0-9]+$")) || masterVrrp.value < 0 || masterVrrp.value > 255) {
vrrp.getResult("Invalid range (0-255) for Master VRRP value.",clr);
masterVrrp.select();
return;
}
if(!cmd.length && isView) cmd[length] = prefix;
var command = tabchr+"master-vrrp "+masterVrrp.value;
cmd[cmd.length] = command;
} else {
if(!cmd.length && isView) cmd[length] = prefix;
var command = tabchr+"no master-vrrp";
if(this.isConfigured)
cmd[cmd.length] = command;
}
}
if(peerIpAddr.value != this.dataObj.pIpAddr || this.dflag || caCert.value != this.dataObj.caCert || serCert.value != this.dataObj.serCert ||  pSB.options[pSB.selectedIndex].value != this.dataObj.pSB || pMac.value != this.dataObj.pMac) {
if(peerIpAddr.value.length) {
if(WebUtil.validateIP(peerIpAddr.value) != "") {
vrrp.getResult("Invalid Peer IP Address.",clr);
peerIpAddr.select();
return;
}
if (auth == "key" ) {
if(this.dflag) {
if(!peerIpsec.value.length) {
vrrp.getResult("Peer IPSec key cannot be empty.",clr);
peerIpsec.select();
return;
}
if(peerIpsec.value != rPeerIpsec.value) {
vrrp.getResult("Peer IPSec Keys do not match.",clr);
return;
}
}
if(!cmd.length && isView) cmd[length] = prefix;
var command = tabchr+"peer-ip-address "+peerIpAddr.value+" ipsec \"";
command += (isView) ? "******" : peerIpsec.value;
command += "\"";
cmd[cmd.length] = command;
} else {
if (pMac.value.length==0 ) {
vrrp.getResult("Peer's MAC address cannot be empty.",clr);
pMac.select();
return;
}
if (!WebUtil.validateMacAddress(pMac.value)) {
vrrp.getResult("Invalid Peer's MAC address.",clr);
pMac.select();
return;
}
if (certype.options[certype.selectedIndex].value=="factory" ) {
if(!cmd.length && isView) cmd[length] = prefix;
var command = tabchr+"peer-ip-address "+peerIpAddr.value+" ipsec-factory-cert peer-mac \"" + pMac.value + "\"";
cmd[cmd.length] = command;
} else {
if (caCert.value.length==0) {
vrrp.getResult("CA Certificate value cannot be empty.",clr);
caCert.select();
return;
}
if (serCert.value.length==0) {
vrrp.getResult("Server Certificate value cannot be empty.",clr);
serCert.select();
return;
}
if (pSB.options[pSB.selectedIndex].value=="") {
if(!cmd.length && isView) cmd[length] = prefix;
var command = tabchr+"peer-ip-address "+peerIpAddr.value+" ipsec-custom-cert peer-mac \"" + pMac.value + "\" ca-cert \"" + caCert.value + "\" server-cert \"" + serCert.value + "\"";
cmd[cmd.length] = command;
} else {
if(!cmd.length && isView) cmd[length] = prefix;
var command = tabchr+"peer-ip-address "+peerIpAddr.value+" ipsec-custom-cert peer-mac \"" + pMac.value + "\" ca-cert \"" + caCert.value + "\" server-cert \"" + serCert.value + "\" suite-b " + pSB.options[pSB.selectedIndex].value;
cmd[cmd.length] = command;
}
}
}
} else {
if(!cmd.length && isView) cmd[length] = prefix;
var command = tabchr+"no peer-ip-address";
if(this.isConfigured)
cmd[cmd.length] = command;
}
}
return cmd;
}
}
function getid(name,rtype)
{
var name    = name;
var rtype   = rtype;
this.show = function(name,isdisabled, area)
{
this.init();
var out="";
out += "<select name=\""+name+"\" "+isdisabled+">";
for (var i=0; i<this.items.length; i++) {
out += "<option value=\""+this.items[i]+"\" ";
out += ">"+this.items[i]+"</option>";
}
return out;
}
}
getid.prototype = new VlanSelection();
function InterTrackingEvt()
{
this.intertbl=null;
this.interfaceheader=new Array("Interface", "Subtract");
this.interfacedata=new Array();
interlist= new Array();
var xDoc = WebUtil.execXml ("/screens/cmnutil/execCommandReturnResult.xml?show port status");
var j=0;
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
alert ("Error getting Running config information:" + WebUtil.isError (dataNode));
return;
}
var getinter =dataNode.getElementsByTagName('c');
var J=0;
for (i=0;i<getinter.length;i++)
{
if (getinter[i].firstChild.nodeValue.match(new RegExp("^FE")))
{
var count = i;
var slot = getinter[count-1].firstChild.nodeValue
interlist[j++]="fastethernet " + slot;
}
if (getinter[i].firstChild.nodeValue.match(new RegExp("^GE")))
{
var count = i;
var slot = getinter[count-1].firstChild.nodeValue
interlist[j++]="gigabitethernet " + slot;
}
if (getinter[i].firstChild.nodeValue.match(new RegExp("^XG")))
{
var count = i;
var slot = getinter[count-1].firstChild.nodeValue
interlist[j++]="gigabitethernet " + slot;
}
}
this.selectedinter=new Array();
this.selectedinter=interlist;
var flags = new Array();
flags['add']=true;
flags['modify']=true;
flags['delete']=true;
var addable = new Array (true, true, true);
var handler = new Array();
handler['modify']="vrrp.vrrpinter.onedit";
handler['add']="vrrp.vrrpinter.addNewRow";
handler['delete']="vrrp.vrrpinter.onDelRow";
handler['cancel']="";
this.interfaceaddr=new Array();
if(vrrp.change == true)
{
var vrrpid= vrrp.pos;
var interfaceIndex = 0;
for( interfaceIndex = 0; interfaceIndex < vrrp.newObj[vrrpid].interfaceList.length; ++interfaceIndex)
{
var row = new Array();
row[this.interfaceheader[0]] = vrrp.newObj[vrrpid].interfaceList[interfaceIndex].inter;
row[this.interfaceheader[1]] = vrrp.newObj[vrrpid].interfaceList[interfaceIndex].subtract;
this.interfaceaddr.push(row);
interlist.splice((vrrp.newObj[vrrpid].interfaceList[interfaceIndex].inter),1);
}
interlist.sort();
}
this.intertbl=new lightTableObj("Tracking Interface", "master", this.interfaceheader, flags, handler, addable ,this.interfaceaddr);
this.intertbl.evtHandler.postAddNewRow=function (){};
this.intertbl.evtHandler.addNewRow= function ()
{
var buf = "<table class='datatable' width=100%><tr>";
buf += "<td width=25%><select name='newinter' ";
buf += "onchange=''>";
for(i=0;i<interlist.length;i++)
{
buf += "<option value='"+interlist[i]+ "'>" + interlist[i]+ " </option>";
}
buf += "</td>";
buf += "<td width=25%><input type=text name='newsubinter' value=''></td>";
buf += "<td width=25%><input type='button' class='button' value=' Add ' ";
buf += "onClick='vrrp.vrrpinter.onAddRow()'";
buf += "> &nbsp; ";
buf += "<input type='button' class='button' value=' Cancel ' ";
buf += "onClick='vrrp.vrrpinter.refresh()' ";
buf += "</td>";
buf += "</tr></table>";
for (var i=0; i<vrrp.vrrpinter.intertbl.tableObj.header.length; i++) {
buf += "<input type=hidden value='' name='txt_"+vrrp.vrrpinter.intertbl.tableObj.id+"_"+WebUtil.rSpace(vrrp.vrrpinter.intertbl.tableObj.header[i])+"'>";
}
return buf;
}
this.onAddRow= function(edit,index){
var reexp =/^\d+$/;
var inter, addvalinter="", subvalinter;
var rowData=new Array();
if (edit!=1){
inter = document.getElementsByName("newinter")[0];
subvalinter = document.getElementsByName("newsubinter")[0];
}else{
inter = document.getElementsByName("txt_Tracking_Interface_Interface")[0];
subvalinter = document.getElementsByName("txt_Tracking_Interface_Subtract")[0];
}
if(vrrp.validateAddSubValue(subvalinter))
{
if(edit!= 1){
var inter2 = document.getElementsByName("txt_"+this.intertbl.tableObj.id+"_"+WebUtil.rSpace(this.intertbl.tableObj.header[0]))[0];
inter2.value = inter.options[inter.selectedIndex].value;
rowData[this.interfaceheader[0]]=inter2.value;
var subval2 = document.getElementsByName("txt_"+this.intertbl.tableObj.id+"_"+WebUtil.rSpace(this.intertbl.tableObj.header[1]))[0];
subval2.value = subvalinter.value;;
rowData[this.interfaceheader[1]]=(subval2.value != null)?subval2.value:"";
this.intertbl.addRow();
interlist.splice(inter.selectedIndex,1);
interlist.sort();
}
else
{
rowData[this.interfaceheader[0]]=inter.value;
rowData[this.interfaceheader[1]]=(subvalinter.value != null)?subvalinter.value:"";
var del = index;
this.intertbl.delRow(del);
this.intertbl.addRow();
}
this.refresh();
}
}
this.refresh = function()
{       var buf = this.intertbl.show()
var vm = document.getElementById("inter");
vm.innerHTML=buf;
}
this.onDelRow = function (index,no) {
if(no !='no'){
if( !confirm( "Are you sure you want to delete?" ) ) return;
}
this.intertbl.delRow(index);
var deletedinterface = this.intertbl.getDeleted();
var deleteinterface = deletedinterface[0][vrrp.vrrpinter.interfaceheader[0]];
interlist.splice(interlist.length,0,deleteinterface);
interlist.sort();
this.refresh();
}
this.onedit = function (index) {
var rownum = index + 3;
var vm = document.getElementById("inter").getElementsByTagName("tr");
var dataArr = vrrp.vrrpinter.intertbl.getData()[index];
var column = vm[rownum].getElementsByTagName("td");
column[0].innerHTML = "<input type=text name='txt_Tracking_Interface_Interface' disabled='true' value='"+dataArr['Interface']+"'>";
column[1].innerHTML = "<input type=text name='txt_Tracking_Interface_Subtract' value='"+dataArr['Subtract']+"'>";
column[2].innerHTML = "<input type='button' class='button' value=' Update ' onClick='vrrp.vrrpinter.onAddRow(1,"+index+")'> <input type='button' class='button' value=' Cancel ' onClick='vrrp.vrrpinter.refresh()' >";
}
}
InterTrackingEvt.prototype= new tableEventHandler('vrrp.vrrpinter.intertbl.evtHandler');
function VlanTrackingEvt()
{
this.vlanheader = new Array("VLAN Id", "Subtract");
var flags = new Array();
flags['add']=true;
flags['modify']=true;
flags['delete']=true;
var addable = new Array (true, true, true, true);
var handler = new Array();
handler['modify']="vrrp.vrrpvlan.onedit";
handler['add']="vrrp.vrrpvlan.addNewRow";
handler['delete']="vrrp.vrrpvlan.onDelRow";
handler['cancel']="";
this.vlanaddr=new Array();
if(vrrp.change == true)
{
var index = vrrp.pos;
var vlanIndex=0;
for( vlanIndex = 0; vlanIndex < vrrp.newObj[index].vlansList.length; ++vlanIndex)
{
var row = new Array();
row[this.vlanheader[0]] = vrrp.newObj[index].vlansList[vlanIndex].vlanid;
row[this.vlanheader[1]] = vrrp.newObj[index].vlansList[vlanIndex].subtract;
this.vlanaddr.push(row);
}
}
this.vlantbl=new lightTableObj("Tracking VLAN", "master", this.vlanheader, flags, handler, addable ,this.vlanaddr);
this.vlantbl.evtHandler=this;
this.postAddNewRow = function (){};
this.addNewRow = function () {
var buf = "<table class='datatable' width=100%><tr>";
buf += "<td width=25%><input type=text name='newvlanid' value=''></td>";
buf += "<td width=25%><input type=text name='newsub' value=''></td>";
buf += "<td width=25%><input type='button' class='button' value=' Add ' ";
buf += "onClick='vrrp.vrrpvlan.onAddRow()'";
buf += "> &nbsp; ";
buf += "<input type='button' class='button' value=' Cancel ' ";
buf += "onClick='vrrp.vrrpvlan.refresh()' ";
buf += "</td>";
buf += "</tr></table>";
for (var i=0; i<vrrp.vrrpvlan.vlantbl.tableObj.header.length; i++)
{
buf += "<input type=hidden value='' name='txt_"+vrrp.vrrpvlan.vlantbl.tableObj.id+"_"+WebUtil.rSpace(vrrp.vrrpvlan.vlantbl.tableObj.header[i])+"'>";
}
return buf;
}
this.onAddRow= function(edit,index){
var reexp =/^\d+$/;
var flag=true;
var vlanid=null, addval="", subval="", del=index;
if (edit!=1){
vlanid = document.getElementsByName("newvlanid")[0];
subval = document.getElementsByName("newsub")[0];
}else{
vlanid = document.getElementsByName("txt_Tracking_VLAN_VLAN_Id")[0];
subval = document.getElementsByName("txt_Tracking_VLAN_Subtract")[0];
}
if(edit !=1)
{   var vlaniddata=vrrp.vrrpvlan.vlantbl.getData();
var tableIndex = 0;
for(tableIndex = 0; tableIndex < vlaniddata.length; ++tableIndex)
{
if (vlanid.value  == vlaniddata[tableIndex][vrrp.vrrpvlan.vlanheader[0]])
{
alert("VLAN Id already configured");
vlanid.focus();
return;
}
}
}
var rowData=new Array();
if(vlanid.value !=""){
if (!reexp.test(JsspCore.trim(vlanid.value)))
{
alert("Please Enter a valid VLAN Id Value");
vlanid.focus();
return false;
}
else if (!(1 <= (parseInt(vlanid.value)) && (parseInt(vlanid.value))<=4094))
{
alert("Valid VLAN Id value range: 1-4094");
vlanid.focus();
return;
}
}
else
{
alert("VLAN Id value cannot be empty");
vlanid.focus();
return;
}
if(vrrp.validateAddSubValue(subval))
{
if(edit!=1)
{
var vlan2 = document.getElementsByName("txt_"+this.vlantbl.tableObj.id+"_"+WebUtil.rSpace(this.vlantbl.tableObj.header[0]))[0];
vlan2.value = vlanid.value;
rowData[this.vlanheader[0]]=vlan2.value;
var subval2 = document.getElementsByName("txt_"+this.vlantbl.tableObj.id+"_"+WebUtil.rSpace(this.vlantbl.tableObj.header[1]))[0];
subval2.value = subval.value;;
rowData[this.vlanheader[1]]=(subval2.value != null)?subval2.value:"";
this.vlantbl.addRow();
}
else
{
rowData[this.vlanheader[0]]=vlanid.value;
rowData[this.vlanheader[1]]=(subval.value != null)?subval.value:"";
this.vlantbl.delRow(del);
this.vlantbl.addRow();
}
this.refresh();
}
}
this.refresh = function()
{
var buf = this.vlantbl.show();
var vm = document.getElementById("vlan_tracking");
vm.innerHTML=buf;
}
this.onDelRow = function (index,no)
{
if(no!='no'){
if( !confirm( "Are you sure you want to delete?" ) ) return;
}
this.vlantbl.delRow(index);
this.refresh();
}
this.onedit = function (index)
{
var rownum=index+3;
var vm=document.getElementById('vlan_tracking').getElementsByTagName("tr");
var dataArr = vrrp.vrrpvlan.vlantbl.getData()[index];
var column = vm[rownum].getElementsByTagName("td");
column[0].innerHTML = "<input type=text name='"+WebUtil.rSpace("txt_Tracking_VLAN_VLAN Id")+"' disabled='true' value='"+dataArr['VLAN Id']+"'>";
column[1].innerHTML = "<input type=text name='txt_Tracking_VLAN_Subtract' value='"+dataArr['Subtract']+"'>";
column[2].innerHTML = "<input type=button class='button' value=' Update ' onClick='vrrp.vrrpvlan.onAddRow(1,"+ index+")'> <input type=button class='button' value=' Cancel ' onClick='vrrp.vrrpvlan.refresh()'>";
}
}
VlanTrackingEvt.prototype= new tableEventHandler('vrrp.vrrpvlan.vlantbl.evtHandler');
function vrrp()
{
this.mRedundancy = new masterRedundancy();
this.htmltext="";
this.getConfigHTML=function(errstr)
{
this.mRedundancy.getDataObj();
ArciNavList.setActive( "Redundancy" );
ArciHelper.setTitle(WebUtil.switchKeyword+" Redundancy Configuration");
this.oldObj=new Array();
this.newObj=new Array();
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show vrrp");
this.dataNode = null;
if (xDoc != null)
this.dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (this.dataNodecp))
{
var msg="Error getting Virtual Router";
colour="Red";
this.resultstatus(colour,msg);
return;
}
if( this.dataNode != null ) {
this.getVrrpData();
}
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show vrrp ipv6");
this.dataNode = null;
if (xDoc != null)
this.dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (this.dataNodecp))
{
var msg="Error getting Virtual Router";
colour="Red";
this.resultstatus(colour,msg);
return;
}
if( this.dataNode != null ) {
this.getVrrpData();
}
this.showid = new getid('showvlan');
this.display(errstr);
}
this.changeIpVersion = function(version){
var ipv4add =document.getElementById('ipv4Address');
var ipv6add =document.getElementById('ipv6Address');
var authentication =document.getElementById('authentication');
if(version.value == 'ipv4'){
ipv6add.style.display = 'none';
authentication.style.display = '';
ipv4add.style.display = '';
}
else{
ipv4add.style.display = 'none';
ipv6add.style.display = '';
authentication.style.display = 'none';
}
}
this.getVrrpData =function (){
for(i=0;i<this.dataNode.childNodes.length;i++)
{
if(this.dataNode.childNodes[i].firstChild.nodeValue.search('Virtual Router')!=-1)
{
var len=this.oldObj.length;
this.oldObj[len]=new Object();
this.newObj[len]=new Object();
var val = this.dataNode.childNodes[i].firstChild.nodeValue;
var index=val.indexOf('Router ');
var name=val.substring(index+7,val.length-1);
this.oldObj[len].name=name;
this.newObj[len].name=name;
this.oldObj[len].mut = "";
this.oldObj[len].mutValue = "";
this.newObj[len].mut = "";
this.newObj[len].mutValue = "";
this.oldObj[len].vrid = "";
this.oldObj[len].vmsValue = "";
this.newObj[len].vrid = "";
this.newObj[len].vmsValue = "";
this.oldObj[len].vlansList = new Array();
this.newObj[len].vlansList = new Array();
this.oldObj[len].interfaceList = new Array();
this.newObj[len].interfaceList =      new Array();
}
if(this.dataNode.childNodes[i].firstChild.nodeValue.search('IP Address')!=-1)
{
var val =this.dataNode.childNodes[i].firstChild.nodeValue;
var index=val.indexOf('Address');
var index2=val.indexOf('MAC');
var ipadd = val.substring(index+8,index2-2);
this.oldObj[len].ipadd=ipadd;
this.newObj[len].ipadd=ipadd;
var index=val.indexOf('vlan');
var index2=val.indexOf('intIfNum');
var vlan = val.substring(index+5,val.length);
this.oldObj[len].vlan=vlan;
this.newObj[len].vlan=vlan;
this.newObj[len].version="ipv4";
this.oldObj[len].version="ipv4";
this.newObj[len].ipv6add="";
this.oldObj[len].ipv6add="";
}
else if(this.dataNode.childNodes[i].firstChild.nodeValue.search('IPv6 Address')!=-1)
{
var val=this.dataNode.childNodes[i].firstChild.nodeValue;
var index=val.indexOf('Address');
var ipv6add = val.substring(index+8,val.length);
this.oldObj[len].ipv6add=ipv6add;
this.newObj[len].ipv6add=ipv6add;
this.newObj[len].version="ipv6";
this.oldObj[len].version="ipv6";
this.newObj[len].ipadd="";
this.oldObj[len].ipadd="";
}
if(this.dataNode.childNodes[i].firstChild.nodeValue.search('vlan')!=-1)
{
var val=this.dataNode.childNodes[i].firstChild.nodeValue;
var index=val.indexOf('vlan');
var vlan = val.substring(index+5,val.length);
this.oldObj[len].vlan= vlan;
this.newObj[len].vlan=vlan;
}
if(this.dataNode.childNodes[i].firstChild.nodeValue.search('Description')!=-1)
{
var val =this.dataNode.childNodes[i].firstChild.nodeValue;
var index=val.indexOf('Description');
this.oldObj[len].description=val.substring(index+12,val.length);
this.newObj[len].description=val.substring(index+12,val.length);
}
var val =this.dataNode.childNodes[i].firstChild.nodeValue;
if(val.search('Auth type NONE')!=-1){
this.oldObj[len].authentication = this.newObj[len].authentication = "";
}
else if(val.match(new RegExp(/Auth type PASSWORD, Auth data: (.*)/))){
this.oldObj[len].authentication = this.newObj[len].authentication = RegExp.$1;
}
if(this.dataNode.childNodes[i].firstChild.nodeValue.search('Admin State')!=-1)
{
var val =this.dataNode.childNodes[i].firstChild.nodeValue;
var index=val.indexOf('Admin State');
var index2=val.indexOf('VR');
this.oldObj[len].admin=val.substring(index+12,index2-2);
this.newObj[len].admin=val.substring(index+12,index2-2);
var index=val.indexOf('VR State');
this.oldObj[len].vr=val.substring(index+9,val.length);
this.newObj[len].vr=val.substring(index+9,val.length);
}
if(this.dataNode.childNodes[i].firstChild.nodeValue.search('Priority')!=-1)
{
var val =this.dataNode.childNodes[i].firstChild.nodeValue;
var index=val.indexOf('Priority');
var index2=val.indexOf('Advertisement');
this.oldObj[len].priority=val.substring(index+9,index2-2);
this.newObj[len].priority=val.substring(index+9,index2-2);
var index=val.indexOf('Advertisement');
var index2=val.indexOf('sec,');
this.oldObj[len].advertisement=val.substring(index+14,index2-1);
this.newObj[len].advertisement=val.substring(index+14,index2-1);
if(val.indexOf('Preemption Enable')!=-1) {
this.oldObj[len].preemption="Enable";
this.newObj[len].preemption="Enable";
}
else
{
this.oldObj[len].preemption="Disable";
this.newObj[len].preemption="Disable";
}
if(val.match(new RegExp("Delay ([0-9]*)")))
{
this.oldObj[len].delay = RegExp.$1;
this.newObj[len].delay = RegExp.$1;
}
}
if(this.dataNode.childNodes[i].firstChild.nodeValue.match(new RegExp("tracking type is master-up-time, duration (.*) minutes, value (.*)"))) {
var duration = RegExp.$1;
var mutValue = RegExp.$2;
this.oldObj[len].mut = duration
this.oldObj[len].mutValue = mutValue;
this.newObj[len].mut = duration;
this.newObj[len].mutValue = mutValue;
}
if(this.dataNode.childNodes[i].firstChild.nodeValue.match(new RegExp("tracking type is vrrp-master-state, vrid (.*), value (.*)"))) {
var vrid = RegExp.$1;
var vmsValue = RegExp.$2;
this.oldObj[len].vrid = vrid;
this.oldObj[len].vmsValue = vmsValue;
this.newObj[len].vrid = vrid;
this.newObj[len].vmsValue = vmsValue;
}
if(this.dataNode.childNodes[i].firstChild.nodeValue.match(new RegExp(/tracking type is vlan, vlanid (.*), (.*) value (.*)$/))){
var vlanId = RegExp.$1;
var addsub  = RegExp.$2;
var addSubValue = RegExp.$3;
var foundVlanIdIndex = this.findIndexOfVlanId(this.oldObj[len].vlansList,vlanId)
if(foundVlanIdIndex != -1)
{
index = foundVlanIdIndex;
}
else
{
var index =  this.oldObj[len].vlansList.length;
this.oldObj[len].vlansList[index] = new Object();
this.newObj[len].vlansList[index] = new Object();
this.oldObj[len].vlansList[index].vlanid   = vlanId;
this.newObj[len].vlansList[index].vlanid   = vlanId;
this.oldObj[len].vlansList[index].subtract  = "";
this.newObj[len].vlansList[index].subtract  = "";
}
this.oldObj[len].vlansList[index].subtract   = addSubValue;
this.newObj[len].vlansList[index].subtract   = addSubValue;
}
if(this.dataNode.childNodes[i].firstChild.nodeValue.match(new RegExp("tracking type is interface, (.*), ([add|subtract]+) value (.*)")))
{
var index =  this.oldObj[len].interfaceList.length;
var inter = RegExp.$1;
var addsub = RegExp.$2;
var addSubtractValue = RegExp.$3;
var foundInterfaceIndex = this.findIndexOfinterface(this.oldObj[len].interfaceList,inter)
if(foundInterfaceIndex != -1)
{
index = foundInterfaceIndex;
}
else
{
this.oldObj[len].interfaceList[index] = new Object();
this.newObj[len].interfaceList[index] = new Object();
this.oldObj[len].interfaceList[index].inter   = inter;
this.newObj[len].interfaceList[index].inter   = inter;
this.oldObj[len].interfaceList[index].subtract  = "";
this.newObj[len].interfaceList[index].subtract  = "";
}
this.oldObj[len].interfaceList[index].subtract   = addSubtractValue;
this.newObj[len].interfaceList[index].subtract   = addSubtractValue;
}
}
}
this.display=function(errstr)
{
this.htmltext="";
this.htmltext="<h2 class='sectiontitle' align='left'><em> Advanced Services > </em> Redundancy </h2>";
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+= "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>Virtual Router Table</h3></div>";
this.htmltext+="<table class='datatable zebrastrip'>" ;
this.htmltext+="<tbody><tr><th>Router Name</th><th>IP Address</th><th>IPv6 Address</th><th>VLAN</th><th>Admin State</th><th>Operational State</th><th>Action</th></tr>";
for(var i=0;i<this.newObj.length;i++)
{
if(this.newObj[i]!=null)
this.htmltext+="<tr align='left'> <td> "+ this.newObj[i].name + "</td> <td>"+  ((this.newObj[i].ipadd)?(this.newObj[i].ipadd):"") +" </td> <td>" +((this.newObj[i].ipv6add)?(this.newObj[i].ipv6add):"") + "</td> <td>"+  this.newObj[i].vlan + "</td><td>"+  this.newObj[i].admin + "</td><td>"+  this.newObj[i].vr + "</td>  <td>  <input class='button' type='button' value='Edit' onClick='vrrp.editVrrp("+ i +")'> <input class='button' type='button' value='Delete' onClick='vrrp.ondeleteVrrp("+ i +")'></td></tr>";
}
this.htmltext+="<tr class='datatableplaintr'><td align='left' colspan='6'><input class='button' type='button' value='Add' OnClick='vrrp.addVrrp(0,0)'></td></tr>";
this.htmltext+="</table><tbody></table></div>";
this.htmltext += "<div class='genericcontainer' id='db-sync'></div>";
this.htmltext += (this.mRedundancy.isMaster || ArciHelper.swrole == "standby") ? this.mRedundancy.show() : "";
this.htmltext += HA_Config.showHAConfig();
this.htmltext += WebUtil.showApplyCommandBar("&nbsp","vrrp.toggleCommands(this)", "vrrp.onSubmit()");
var vm = WebUtil.show ('displayArea', true);
this.htmltext+="</div>";
vm.innerHTML=this.htmltext;
if(errstr!=null)
{
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
this.displayDbSync();
}
this.periodic = false;
this.dbperiod = 0;
this.displayDbSync = function()
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show database synchronize");
var dataNode = null;
if (myDoc != null) {
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing database synchronization information: "+WebUtil.isError(dataNode));
return;
}
var datanodes = dataNode.getElementsByTagName("data");
if(!datanodes) {
alert("Error accessing database synchronization information: "+WebUtil.isError(dataNode));
return;
}
for ( n = 0; n < datanodes.length; n++ )
{
var s = WebUtil.decodeUiValue(WebUtil.nodeToString(datanodes[n]));
if(s.match("Periodic")) {
this.periodic = (s.match("disabled"))? false : true;
if(this.periodic) {
var words = s.split(" ");
if(words && words.length >= 8) {
this.dbperiod = parseInt(words[7]);
}
}
else this.dbperiod = 0;
}
}
}
var tableHTML = "";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>Database Synchronization Parameters</H3></DIV>";
tableHTML +="<TABLE class=datatable>";
tableHTML +="<TBODY><TR>";
tableHTML +="<td class='labelcell' width='40%'>Enable periodic database synchronization</td><td><input class ="+
"'radiocheckbox' name = 'periodic' "+
(this.periodic?' checked ':' ')+" type =checkbox onClick='vrrp.onSynchCheck()'></td></tr>";
tableHTML +="<td class='labelcell' title='Interval in minutes <1-25200>'>Database synchronization period in minutes</td><td><input "+
"name = 'dbperiod' size=5 value="+this.dbperiod+" "+
(this.periodic?'':'disabled ')+" type =text></td></tr>";
tableHTML +="</TBODY></TABLE>";
var vm = document.getElementById("db-sync");
if(vm) {
vm.innerHTML = tableHTML;
WebUtil.show("db-sync", true);
}
}
this.onSynchCheck=function()
{
var vm = document.getElementsByName("dbperiod")[0];
var vm1 = document.getElementsByName("periodic")[0];
vm.disabled = (vm1.checked)? false : true;
}
this.ondeleteVrrp=function(index)
{
if(confirm("Are you sure you want to delete the entry?"))
{
this.newObj[index]=null;
this.display();
}
}
this.vlandroplist=function()
{
var vlanlist=new Array();
var execCommand6 = "?show vlan";
var xDocsvln = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand6);
var dataNode6 = null;
if (xDocsvln != null)
dataNode6 = WebUtil.getResult (xDocsvln);
if (WebUtil.isError (dataNode6))
{
}
var tabNode6= null;
if(	dataNode6.hasChildNodes())
tableNode6 = dataNode6.childNodes[0];
for (var n = 1; n < tableNode6.childNodes.length; n++)
{
var vlan = tableNode6.childNodes[n].childNodes[0].firstChild.nodeValue;
vlan=vlan.substring(0,vlan.length-1);
vlanlist[n-1] = vlan;
}
return vlanlist;
}
this.addVrrp = function(addedit, index) {
var vlist = new Array();
vlist= this.vlandroplist();
this.htmltext = "<DIV id=titlenbuttons>";
this.htmltext += "<h2 class='sectiontitle' align='left'><em> Advanced Services > Redundancy > </em>"
+ (addedit == 0 ? " Add Virtual Router" : "Edit (" + this.newObj[index].name + ")") + "</h2>";
this.htmltext += "<DIV id=toppagebuttons><INPUT class=button onclick=\"vrrp.display()\" type=button value=\"&laquo; Back\"></DIV></DIV>";
this.htmltext += "<div id='tabcontentscontainer'>";
this.htmltext += "<table width=100%><tr><td>";
this.htmltext +="<div class='genericcontainer'>";
this.htmltext +="<tr align='left'> <td class='labelcell'> IP Version </td> <td> <select id='ipSelector' name='ipSelector' onchange='vrrp.changeIpVersion(this)'> <option value='ipv4' checked= ''>IPv4</option> <option value='ipv6'>IPv6</option></select></td></tr></table>";
this.htmltext+="<table width=100%><tr><td>" ;
this.htmltext += "<div class='containerheader' align='left'><h3>" + (addedit == 0 ? "Add" : "Edit")
+ " Virtual Router</h3></div>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable'>" ;
this.htmltext+="<tr align='left'> <td class='labelcell' title='Virtual Router ID <1-255>'> Virtual Router Id </td> <td> <input type='text' size='15' name='vrrpid'  > </td> </tr>";
this.htmltext+="<tr align='left'> <td class='labelcell' title='Master advertise interval'> Advertisement Interval (secs) </td> <td> <input  type='text' size='15' name='advertisement'> </td> </tr>";
this.htmltext+="<tr align='left' id='authentication'> <td class='labelcell'>";
this.htmltext+="<input type='text' style='display:none;'><input type='password' style='display:none;'></input>";
this.htmltext+=" Authentication Password </td> <td> <input  type='password' size='15' name='passwd'> </td> </tr>";
this.htmltext+="<tr align='left'> <td class='labelcell' title='Text description'> Description </td> <td> <input  type='text' size='15' name='desc'> </td> </tr>";
this.htmltext+="<tr align='left' id='ipv4Address'> <td class='labelcell' title='IP Address <A.B.C.D>'> IP Address </td> <td> <input  type='text' size='15' name='ipaddr' vale=''> </td> </tr></div>";
this.htmltext+="<tr align='left' id='ipv6Address' style='display:none'><td class='labelcell'> IPv6 Address </td><td> <input type='text' size='15'  name='ipv6addr' value=''> </td> </tr>";
this.htmltext+="<tr align='left'> <td class='labelcell' title='Delay in seconds (0-60)'> Enable Router Pre-emption </td> <td>  <input type='checkbox' class='radiocheckbox' size='15' name='preempt' onClick='vrrp.enableDelay();'>&nbsp;&nbsp;<span>Delay</span>&nbsp;<input  type='text' size='4' maxlength='2' name='delay' value='' disabled> </td> </tr>";
this.htmltext+="<tr align='left'> <td class='labelcell' title='Priority level for VRRP router <1-255>'> Priority </td> <td> <input  type='text' size='15' name='priority'> </td> </tr>";
this.htmltext+="<tr align='left'> <td class='labelcell'> Admin State</td> <td>  <select size='1' name='admin'> <option value='DOWN' selected> DOWN</option><option value='UP'> UP</option></select></td> </tr>";
this.htmltext+="<tr align='left'> <td class='labelcell' title='VLAN ID <1-4094>'> VLAN </td> <td> <select size='1' name='vlan'> ";
for(i=0;i<vlist.length;i++)
{
if(addedit==0)
{
this.htmltext+="<option value='"+ vlist[i]+ "'>" + vlist[i]+ " </option>";
}
else
{
if(this.newObj[index].vlan==vlist[i])
this.htmltext+="<option value='"+ vlist[i]+ "' selected >" + vlist[i]+ " </option>";
else
this.htmltext+="<option value='"+ vlist[i]+ "'>" + vlist[i]+ " </option>";
}
}
this.htmltext+="<tr align='left'> <td class='labelcell' title='Tracking based on how long we have been MASTER'> Tracking Master Up Time </td> <td> <input  type='text' size='15' name='mut'> </td> </tr>";
this.htmltext+="<tr align='left'> <td class='labelcell'> Tracking Master Up Time Priority </td> <td> <input  type='text' size='15' name='mutpriority'> </td> </tr>";
this.htmltext+="<tr align='left'> <td class='labelcell' title='Tracking based on another vrrp's MASTER state'> Tracking VRRP Master State ID </td> <td> <input  type='text' size='15' name='vms'> </td> </tr>";
this.htmltext+="<tr align='left'> <td class='labelcell'> Tracking VRRP Master State Priority </td> <td> <input  type='text' size='15' name='vmspriority'> </td> </tr>";
this.htmltext+=" </td> </tr>";
this.htmltext+="</table></div></td></tr>";
this.htmltext+="<tr><td><div class='containerheader align='left'><h3>Tracking VLAN</h3></div>";
this.htmltext+="<div class='genericcontainer' id='vlan_tracking'>";
if(addedit==0)
this.change=false;
else
{
this.change=true;
}
this.vrrpvlan = new VlanTrackingEvt();
this.htmltext+= this.vrrpvlan.vlantbl.show();
this.htmltext+="</tr></td><tr><td><div class='containerheader' align='left'><h3>Tracking Interface</h3></div>";
this.htmltext+="<div class='genericcontainer' id='inter'>";
this.vrrpinter = new InterTrackingEvt();
this.htmltext+= this.vrrpinter.intertbl.show();
if(addedit==0)
this.htmltext+="<tr align='right'><td colspan='4' align='right'> <input type='button' value='Done' class='button' onClick='vrrp.onaddVrrp()'> <input type='button' value='Cancel' class='button' onClick='vrrp.display()'></td></tr>";
else
this.htmltext+="<tr align='right'><td colspan='4' align='right'> <input type='button' value='Done' class='button' onClick='vrrp.oneditVrrp("+ index+")'> <input type='button' value='Cancel' class='button' onClick='vrrp.display()'></td></tr>";
this.htmltext+="</table>";
this.htmltext+="<div id='result'> </div> ";
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.sortOptions(document.getElementsByName("admin")[0]);
WebUtil.sortOptions(document.getElementsByName("vlan")[0]);
}
this.enableDelay=function()
{
var isChecked = document.getElementsByName('preempt')[0].checked;
if(isChecked) {
var delayTextBox = document.getElementsByName('delay')[0];
delayTextBox.disabled = false;
if(delayTextBox.value.split(' ').join('') == "")
delayTextBox.value = 0;
} else {
document.getElementsByName('delay')[0].disabled = true;
}
}
this.getDelay=function(router)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show vrrp");
var dataNode = null;
this.preempt = null;
this.delay=null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting IKE policies");
return;
}
for(var i=0;i<dataNode.childNodes.length;i++)
{
var val=dataNode.childNodes[i].firstChild.nodeValue;
if(val.match(new RegExp("Virtual Router ([0-9]*)")))
{
var virtual_router = RegExp.$1;
if(router == virtual_router) {
for(var k=i+1;k<dataNode.childNodes.length;k++)
{
var val=dataNode.childNodes[k].firstChild.nodeValue;
if(val.indexOf("Preemption Enable")!=-1)
{
this.preempt = "Enable";
if(val.match(new RegExp("Delay ([0-9]*)")))
{
this.delay = RegExp.$1;
return this.delay;
}
else
{
this.delay=0;
return this.delay;
}
}
}
}
}
}
}
this.onaddVrrp=function()
{
var intRegExp = new RegExp("^[0-9]*$");
var ipVersion = document.getElementById('ipSelector').value;
var vrrpid1= document.getElementsByName('vrrpid')[0].value;
var advert= document.getElementsByName('advertisement')[0].value;
var description1= document.getElementsByName('desc')[0].value;
if(ipVersion == "ipv6")
{ var ipadd1="";
var authentication1="";
var ipv6add1= document.getElementsByName('ipv6addr')[0].value;
}
else
{    var ipadd1= document.getElementsByName('ipaddr')[0].value;
var authentication1= document.getElementsByName('passwd')[0].value;
var ipv6add1="";
}
var preempt1=document.getElementsByName('preempt')[0];
var delay=document.getElementsByName('delay')[0];
var priority1=document.getElementsByName('priority')[0].value;
var mut = document.getElementsByName("mut")[0].value;
var mutpriority = document.getElementsByName("mutpriority")[0].value;
var vms = document.getElementsByName("vms")[0].value;
var vmspriority = document.getElementsByName("vmspriority")[0].value;
var admin1= document.getElementsByName('admin')[0].value;
var vlan1= document.getElementsByName('vlan')[0].value;
var clr = "red";
if(isNaN(parseInt(vrrpid1))) {
this.getResult("Invalid Value for Virtual Router Id",clr);
return;
}
if((parseInt(vrrpid1)<1) || (parseInt(vrrpid1)>255)) {
this.getResult("Valid Router Id values are between 1 and 255",clr);
return;
}
if(advert.length && (!advert.match(intRegExp) || advert < 1 && advert > 60)) {
this.getResult("Invalid range (1-60) for Advertise value.", clr);
return;
}
if(description1.length > 80) {
this.getResult("Description cannot be more than 80 characters.", clr);
return;
}
if(ipVersion=="ipv4"){
if(ipadd1!="")
{
var flagip = WebUtil.validateIP(ipadd1);
if(flagip.length != 0)
{
var clrs = "red";
this.getResult("Invalid IP address",clr);
return;
}
}
} else
{
var flagip = WebUtil.validateIPv6(ipv6add1);
if(flagip.length != 0)
{
var clrs = "red";
this.getResult("Invalid IPv6 address",clrs);
return;
}
}
if(priority1.length && (!priority1.match(intRegExp) || priority1 < 1 || priority1 > 255)) {
this.getResult("Invalid range (1-255) for Priority value.", clr);
return;
}
if(!mut.match(intRegExp) || mut < 0 || mut > 1440) {
this.getResult("Invalid range (0-1440) for Master Up Time value.", clr);
return;
}
else if(mut != "" && mutpriority == ""){
this.getResult("Master Up Time Priority value can not be blank.", clr);
return;
}
else if(mutpriority != ""){
if(mutpriority.match(intRegExp) == null || mutpriority < 0 || mutpriority > 255){
this.getResult("Invalid range (0-255) for Master Up Time Priority value.", clr);
return;
}
else if((parseInt(priority1) + parseInt(mutpriority)) > 255){
this.getResult("Vrrp "+ vrrpid1 +" priority + tracking value exceeds 255.", clr);
return;
}
}
if(vms && vmspriority) {
if(!vms.match(intRegExp)) {
this.getResult("Invalid VRRP Master State ID.", clr);
return;
}
if(vmspriority.match(intRegExp) == null || vmspriority < 0 || vmspriority > 255) {
this.getResult("Invalid range (0-255) for VRRP Master State Priority value.", clr);
return;
}
} else if(!vms && !vmspriority) {
;
} else {
if(!vms) {
this.getResult("Invalid VRRP Master State ID", clr);
return;
}
if(!vmspriority) {
this.getResult("Invalid VRRP Master State Priority value.", clr);
return;
}
}
if(!delay.disabled) {
if(delay.value =="" || delay.value<0 || delay.value>60) {
var clrs = "red";
this.getResult("Delay value should be between 0 to 60.",clrs);
return;
}
}
var len=this.newObj.length;
this.newObj[len]=new Object();
this.newObj[len].name=vrrpid1;
this.newObj[len].version=ipVersion;
this.newObj[len].advertisement=advert;
this.newObj[len].authentication= authentication1;
this.newObj[len].description=description1;
this.newObj[len].ipadd=ipadd1;
this.newObj[len].ipv6add=ipv6add1;
if(preempt1.checked==true)
{
this.newObj[len].preemption='Enable';
this.newObj[len].delay=delay.value;
}
else
{
this.newObj[len].preemption='Disable';
this.newObj[len].delay=0;
}
this.newObj[len].priority=priority1;
this.newObj[len].mut = mut;
this.newObj[len].mutValue = mutpriority;
this.newObj[len].vrid = vms;
this.newObj[len].vmsValue = vmspriority;
this.newObj[len].admin=admin1;
this.newObj[len].vlan=vlan1;
this.newObj[len].vr="";
this.newObj[len].vlansList = new Array();
this.newObj[len].interfaceList = new Array();
var tempTableData = vrrp.vrrpvlan.vlantbl.getData();
var tableIndex = 0;
for(tableIndex = 0; tableIndex < tempTableData.length; ++tableIndex)
{
this.newObj[len].vlansList[tableIndex]          = new Object();
this.newObj[len].vlansList[tableIndex].vlanid   = tempTableData[tableIndex][vrrp.vrrpvlan.vlanheader[0]]
this.newObj[len].vlansList[tableIndex].subtract = tempTableData[tableIndex][vrrp.vrrpvlan.vlanheader[1]]
}
var tempTableData = vrrp.vrrpinter.intertbl.getData();
var tableIndex = 0;
for(var tableIndex = 0; tableIndex <  tempTableData.length; ++tableIndex)
{
this.newObj[len].interfaceList[tableIndex]          = new Object();
this.newObj[len].interfaceList[tableIndex].inter   = tempTableData[tableIndex][vrrp.vrrpinter.interfaceheader[0]]
this.newObj[len].interfaceList[tableIndex].subtract = tempTableData[tableIndex][vrrp.vrrpinter.interfaceheader[1]]
}
this.display();
}
this.editVrrp=function(index)
{
this.pos=index;
this.addVrrp(1,index);
var vrrpDelay = this.newObj[index].delay;
(document.getElementsByName('vrrpid')[0]).value=this.newObj[index].name;
(document.getElementsByName('vrrpid')[0]).disabled=true;
document.getElementsByName('ipSelector')[0].value=this.newObj[index].version;
document.getElementsByName('ipSelector')[0].disabled=true;
var version = document.getElementsByName('ipSelector')[0].value;
this.changeIpVersion(document.getElementsByName('ipSelector')[0]);
var clr = "red";
(document.getElementsByName('advertisement')[0]).value=this.newObj[index].advertisement;
if(version == "ipv4")
{  document.getElementsByName('ipaddr')[0].value=this.newObj[index].ipadd;
document.getElementsByName('passwd')[0].value=this.newObj[index].authentication;
document.getElementsByName('ipv6addr')[0].value="";
}
else {
document.getElementsByName('passwd')[0].value="";
document.getElementsByName('ipaddr')[0].value="";
document.getElementsByName('ipv6addr')[0].value=this.newObj[index].ipv6add;
};
document.getElementsByName('desc')[0].value=this.newObj[index].description;
document.getElementsByName("mut")[0].value = this.newObj[index].mut;
document.getElementsByName("mutpriority")[0].value = this.newObj[index].mutValue;
document.getElementsByName("vms")[0].value = this.newObj[index].vrid;
document.getElementsByName("vmspriority")[0].value = this.newObj[index].vmsValue;
var preempt1=this.newObj[index].preemption;
if(preempt1=='Enable')
{
document.getElementsByName('preempt')[0].checked=true;
document.getElementsByName('delay')[0].disabled=false;
document.getElementsByName('delay')[0].value=vrrpDelay;
}
else
{
document.getElementsByName('preempt')[0].checked=false;
document.getElementsByName('delay')[0].disabled=true;
}
(document.getElementsByName('priority')[0]).value=this.newObj[index].priority;
var admin1=this.newObj[index].admin;
if(admin1=='UP')
{
document.getElementsByName('admin')[0].value= "UP";
}
else
document.getElementsByName('admin')[0].value="DOWN";
(document.getElementsByName('vlan')[0]).value=this.newObj[index].vlan;
}
this.oneditVrrp=function(index)
{
var clr = "red";
var intRegExp = new RegExp("^[0-9]*$");
var vrrpid1=(document.getElementsByName('vrrpid')[0]).value;
var advert=	(document.getElementsByName('advertisement')[0]).value;
var description1 = document.getElementsByName("desc")[0].value;
if(advert.length && (!advert.match(intRegExp) || advert < 1 && advert > 60)) {
this.getResult("Invalid range (1-60) for Advertise value.", clr);
return;
}
if(description1.length > 80) {
this.getResult("Description cannot be more than 80 characters.", clr);
return;
}
if((document.getElementsByName('passwd')[0]).value.length >8){
this.getResult("Password cannot be more than 8 characters.", clr);
return;
}
this.newObj[index].authentication=(document.getElementsByName('passwd')[0]).value;
this.newObj[index].description=description1;
this.newObj[index].ipadd=(document.getElementsByName('ipaddr')[0]).value;
this.newObj[index].ipv6add= document.getElementsByName('ipv6addr')[0].value;
this.newObj[index].version=document.getElementsByName('ipSelector')[0].value;
if(this.newObj[index].version =="ipv4"){
if(this.newObj[index].ipadd!="")
{
if(this.newObj[index].ipadd!="0.0.0.0")
{
var flagip = WebUtil.validateIP(this.newObj[index].ipadd);
if(flagip.length != 0)
{
this.newObj[index].ipadd = this.oldObj[index].ipadd;;
var clrs = "red";
this.getResult("Invalid IP address",clrs);
return;
} else{this.newObj[index].ipv6add=""};
} else{this.newObj[index].ipv6add=""};
}
}
else{
if(this.newObj[index].ipv6add!="")
{
var flagip = WebUtil.validateIPv6(this.newObj[index].ipv6add);
if(flagip.length != 0)
{
this.newObj[index].ipv6add = this.oldObj[index].ipv6add;
var clrs = "red";
this.getResult("Invalid IPv6 adddress",clrs);
return;
} else{this.newObj[index].ipadd=""}
}
}
this.newObj[index].name=vrrpid1;
this.newObj[index].advertisement=advert;
var delay=document.getElementsByName('delay')[0];
if(!delay.disabled) {
if(delay.value =="" || delay.value<0 || delay.value>60) {
var clrs = "red";
this.getResult("Delay value should be between 0 to 60.",clrs);
return;
}
}
var preempt1=document.getElementsByName('preempt')[0];
if(preempt1.checked==true) {
this.newObj[index].preemption='Enable';
this.newObj[index].delay=delay.value;
}
else {
this.newObj[index].preemption='Disable';
this.newObj[index].delay=0;
}
var admin1=document.getElementsByName('admin')[0];
if(admin1.value=="DOWN")
this.newObj[index].admin='DOWN';
else
this.newObj[index].admin='UP';
this.newObj[index].vlan=(document.getElementsByName('vlan')[0]).value;
var priority1 = document.getElementsByName("priority")[0].value;
if(priority1.length && (!priority1.match(intRegExp) || priority1 < 1 || priority1 > 255)) {
this.getResult("Invalid range (1-255) for Priority value.", clr);
return;
}
this.newObj[index].priority=priority1;
var mut = document.getElementsByName("mut")[0].value;
var mutpriority = document.getElementsByName("mutpriority")[0].value;
if(!mut.match(intRegExp) || mut < 0 || mut > 1440) {
this.getResult("Invalid range (0-1440) for Master Up Time value.", clr);
return;
}
else if(mut != "" && mutpriority == ""){
this.getResult("Master Up Time Priority value can not be blank.", clr);
return;
}
else if(mutpriority != ""){
if(mutpriority.match(intRegExp) == null || mutpriority < 0 || mutpriority > 255){
this.getResult("Invalid range (0-255) for Master Up Time Priority value.", clr);
return;
}
else if((parseInt(priority1) + parseInt(mutpriority)) > 255){
this.getResult("Vrrp "+ vrrpid1 +" priority + tracking value exceeds 255.", clr);
return;
}
}
this.newObj[index].mut = mut;
this.newObj[index].mutValue = mutpriority;
var vms = document.getElementsByName("vms")[0].value;
var vmspriority = document.getElementsByName("vmspriority")[0].value;
if(vms && vmspriority) {
if(!vms.match(intRegExp)) {
this.getResult("Invalid VRRP Master State ID.", clr);
return;
}
if(vmspriority.match(intRegExp) == null || vmspriority < 0 || vmspriority > 255) {
this.getResult("Invalid range (0-255) for VRRP Master State Priority value.", clr);
return;
}
} else if(!vms && !vmspriority) {
;
} else {
if(!vms) {
this.getResult("Invalid VRRP Master State ID", clr);
return;
}
if(!vmspriority) {
this.getResult("Invalid VRRP Master State Priority value.", clr);
return;
}
}
this.newObj[index].vrid = vms;
this.newObj[index].vmsValue = vmspriority;
var tempTableData=vrrp.vrrpvlan.vlantbl.getData();
var tableIndex = 0;
this.newObj[index].vlansList.length = 0;
for( tableIndex = 0; tableIndex < tempTableData.length; ++tableIndex)
{
this.newObj[index].vlansList[tableIndex]          = new Object;
this.newObj[index].vlansList[tableIndex].vlanid   = tempTableData[tableIndex][vrrp.vrrpvlan.vlanheader[0]];
this.newObj[index].vlansList[tableIndex].subtract = tempTableData[tableIndex][vrrp.vrrpvlan.vlanheader[1]];
}
var tempTableData=vrrp.vrrpvlan.vlantbl.getData();
for( tableIndex = 0; tableIndex < tempTableData.length; ++tableIndex)
{
this.newObj[index].vlansList[tableIndex]          = new Object;
this.newObj[index].vlansList[tableIndex].vlanid   = tempTableData[tableIndex][vrrp.vrrpvlan.vlanheader[0]];
this.newObj[index].vlansList[tableIndex].subtract = tempTableData[tableIndex][vrrp.vrrpvlan.vlanheader[1]];
}
var tempTableData=vrrp.vrrpinter.intertbl.getData();
this.newObj[index].interfaceList.length = 0;
for( tableIndex = 0; tableIndex < tempTableData.length; ++tableIndex)
{
this.newObj[index].interfaceList[tableIndex] = new Object;
this.newObj[index].interfaceList[tableIndex].inter   =  tempTableData[tableIndex][vrrp.vrrpinter.interfaceheader[0]];
this.newObj[index].interfaceList[tableIndex].subtract = tempTableData[tableIndex][vrrp.vrrpinter.interfaceheader[1]];
}
this.display();
}
this.toggleCommands=function(srcElt)
{
this.getResult("&nbsp;", "blue");
elt = document.getElementById('commands');
if (elt.style.display == 'block')
{
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else
{
this.command();
var fillcommand="";
for(var i=0;i<this.displaycommandlist.length;i++)
{
fillcommand+=this.displaycommandlist[i]+"<br>";
}
if(this.displaycommandlist.length == 0)
fillcommand = WebUtil.noChangeMsg;
var vm=document.getElementById ('commands');
vm.innerHTML=fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
}
}
this.validate_adv = function(adv)
{
if (adv < 1 || adv > 60) {
alert("Valid advertisement interval range is 1-60 seconds.");
return 0;
}
return 1;
}
this.command=function()
{
this.commandlist=new Array();
var count=0;
this.displaycommandlist=new Array();
var displaycount=0;
var prefix_cmd = "vrrp ";
for(var i=this.oldObj.length;i<this.newObj.length;i++)
{
if(this.newObj[i]!=null)
{
if (this.newObj[i].version == "ipv6")
prefix_cmd = "vrrp ipv6 ";
else
prefix_cmd = "vrrp ";
this.displaycommandlist[displaycount++]=prefix_cmd+ this.newObj[i].name;
this.commandlist[count++]=prefix_cmd + this.newObj[i].name
if(this.newObj[i].advertisement!="")
{
if (!this.validate_adv(this.newObj[i].advertisement)) {
return;
}
this.commandlist[count++]=prefix_cmd + this.newObj[i].name + " advertise " + this.newObj[i].advertisement;
this.displaycommandlist[displaycount++]="&nbsp; advertise " + this.newObj[i].advertisement;
}
if(this.newObj[i].authentication!="")
{   if(this.newObj[i].version =="ipv4"){
this.commandlist[count++]=prefix_cmd + this.newObj[i].name + " authentication \"" + this.newObj[i].authentication+"\"";
this.displaycommandlist[displaycount++]="&nbsp; authentication " + "******";
}
}
if(this.newObj[i].description!="")
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " description \"" + this.newObj[i].description+ "\"";
this.displaycommandlist[displaycount++]="&nbsp; description \"" + this.newObj[i].description + "\"";
}
if(this.newObj[i].ipadd!=""&& this.newObj[i].ipv6add=="")
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " ip address " + this.newObj[i].ipadd;
this.displaycommandlist[displaycount++]="&nbsp; ip address " + this.newObj[i].ipadd;
}
if(this.newObj[i].ipv6add!=""&& this.newObj[i].ipadd=="")
{
this.commandlist[count++]=prefix_cmd+this.newObj[i].name + " ipv6 address " + this.newObj[i].ipv6add;
this.displaycommandlist[displaycount++]="&nbsp; ipv6 address " + this.newObj[i].ipv6add;
}
if(this.newObj[i].preemption=="Enable")
{
if(this.newObj[i].delay>0)
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " preempt delay " + this.newObj[i].delay;
this.displaycommandlist[displaycount++]="&nbsp; preempt delay " + this.newObj[i].delay ;
}
else
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " preempt " ;
this.displaycommandlist[displaycount++]="&nbsp; preempt " ;
}
}
if(this.newObj[i].priority!="")
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " priority " + this.newObj[i].priority;
this.displaycommandlist[displaycount++]="&nbsp; priority " + this.newObj[i].priority;
}
if(this.newObj[i].mut != "") {
this.commandlist[count++]=prefix_cmd+this.newObj[i].name + " tracking master-up-time " + this.newObj[i].mut + " add " + this.newObj[i].mutValue;
this.displaycommandlist[displaycount++]="&nbsp; tracking master-up-time " + this.newObj[i].mut + " add " + this.newObj[i].mutValue;
}
if(this.newObj[i].vrid != "") {
this.commandlist[count++]=prefix_cmd+this.newObj[i].name + " tracking vrrp-master-state "+this.newObj[i].vrid + " add " + this.newObj[i].vmsValue;
this.displaycommandlist[displaycount++]="&nbsp; tracking vrrp-master-state "+this.newObj[i].vrid + " add " + this.newObj[i].vmsValue;
}
if(this.newObj[i].vlan!= "")
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " vlan " + this.newObj[i].vlan;
this.displaycommandlist[displaycount++]="&nbsp; vlan " + this.newObj[i].vlan;
}
if(this.newObj[i].admin=="UP")
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " no shutdown " ;
this.displaycommandlist[displaycount++]="&nbsp; no shutdown " ;
}
if (this.newObj[i].vlansList.length !=null)
{
for(var tableIndex = 0; tableIndex < this.newObj[i].vlansList.length; ++tableIndex)
{
if(this.newObj[i].vlansList[tableIndex].subtract !="")
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name +" tracking vlan " +this.newObj[i].vlansList[tableIndex].vlanid+" sub "+this.newObj[i].vlansList[tableIndex].subtract;
this.displaycommandlist[displaycount++]="&nbsp; tracking vlan " +this.newObj[i].vlansList[tableIndex].vlanid+" sub "+this.newObj[i].vlansList[tableIndex].subtract;
}	}
}
if (this.newObj[i].interfaceList.length !=0)
{
for(var tableIndex = 0; tableIndex < this.newObj[i].interfaceList.length; ++tableIndex)
{
if(this.newObj[i].interfaceList[tableIndex].subtract != "")
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name +" tracking interface " +this.newObj[i].interfaceList[tableIndex].inter+" sub "+this.newObj[i].interfaceList[tableIndex].subtract;
this.displaycommandlist[displaycount++]="&nbsp; tracking interface " +this.newObj[i].interfaceList[tableIndex].inter+" sub "+this.newObj[i].interfaceList[tableIndex].subtract;
}
}
}
this.displaycommandlist[displaycount++]="!";
}
}
for(i=0;i<this.oldObj.length;i++)
{
if(this.newObj[i]!=null)
{
if (this.newObj[i].version == "ipv6")
prefix_cmd = "vrrp ipv6 ";
else
prefix_cmd = "vrrp ";
var flag=0;
this.displaycommandlist[displaycount++]=prefix_cmd+ this.newObj[i].name ;
if(this.newObj[i].advertisement!=this.oldObj[i].advertisement)
{
if (!this.validate_adv(this.newObj[i].advertisement)) {
return;
}
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " advertise " + this.newObj[i].advertisement;
this.displaycommandlist[displaycount++]="&nbsp; advertise " + this.newObj[i].advertisement;
flag=1;
}
if (this.newObj[i].version == "ipv4"){
if (this.newObj[i].authentication != this.oldObj[i].authentication) {
if (this.newObj[i].authentication == "") {
this.commandlist[count++] =prefix_cmd + this.newObj[i].name + " no authentication";
this.displaycommandlist[displaycount++] = "&nbsp; no authentication";
} else {
this.commandlist[count++] =prefix_cmd+ this.newObj[i].name + " authentication \""
+ this.newObj[i].authentication + "\"";
this.displaycommandlist[displaycount++] = "&nbsp; authentication "
+ "******";
}
flag = 1;
}
}
if(this.newObj[i].description!=this.oldObj[i].description)
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " description \"" + this.newObj[i].description+"\"";
this.displaycommandlist[displaycount++]="&nbsp; description \"" + this.newObj[i].description+ "\"";
flag=1;
}
if(this.newObj[i].ipadd!=this.oldObj[i].ipadd)
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " ip address " + this.newObj[i].ipadd;
this.displaycommandlist[displaycount++]="&nbsp; ip address " + this.newObj[i].ipadd;
flag=1;
}
if(this.newObj[i].ipv6add!=this.oldObj[i].ipv6add)
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " ipv6 address " + this.newObj[i].ipv6add;
this.displaycommandlist[displaycount++]="&nbsp; ipv6 address " + this.newObj[i].ipv6add;
flag=1;
}
if(this.newObj[i].preemption!=this.oldObj[i].preemption)
{
if(this.oldObj[i].preemption=="Enable")
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name +" no preempt" ;
this.displaycommandlist[displaycount++]="&nbsp; no preempt " ;
}
else
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " preempt" ;
this.displaycommandlist[displaycount++]="&nbsp; preempt";
}
flag=1;
}
if(this.newObj[i].preemption=="Enable")
{
if(this.newObj[i].delay!=this.oldObj[i].delay)
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name +" preempt delay " + this.newObj[i].delay;
this.displaycommandlist[displaycount++]="&nbsp; preempt delay " + this.newObj[i].delay ;
flag=1;
}
}
if(this.newObj[i].priority!=this.oldObj[i].priority)
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " priority " + this.newObj[i].priority;
this.displaycommandlist[displaycount++]="&nbsp; priority " + this.newObj[i].priority;
flag=1;
}
if (this.newObj[i].mut != this.oldObj[i].mut || this.newObj[i].mutValue != this.oldObj[i].mutValue) {
if (this.newObj[i].mut == "" && this.newObj[i].mutValue == "") {
this.commandlist[count++] = "vrrp " + this.newObj[i].name + " no tracking master-up-time";
this.displaycommandlist[displaycount++] = "&nbsp; no tracking master-up-time";
} else {
this.commandlist[count++] =prefix_cmd+ this.newObj[i].name + " tracking master-up-time "
+ this.newObj[i].mut + " add " + this.newObj[i].mutValue;
this.displaycommandlist[displaycount++] = "&nbsp; tracking master-up-time " + this.newObj[i].mut
+ " add " + this.newObj[i].mutValue;
}
flag = 1;
}
if (this.newObj[i].vrid != this.oldObj[i].vrid || this.newObj[i].vmsValue != this.oldObj[i].vmsValue) {
if (this.newObj[i].vrid == "" && this.newObj[i].vmsValue == "") {
this.commandlist[count++] =prefix_cmd+ this.newObj[i].name + " no tracking vrrp-master-state";
this.displaycommandlist[displaycount++] = "&nbsp; no tracking vrrp-master-state";
} else {
this.commandlist[count++] =prefix_cmd + this.newObj[i].name + " tracking vrrp-master-state "
+ this.newObj[i].vrid + " add " + this.newObj[i].vmsValue;
this.displaycommandlist[displaycount++] = "&nbsp; tracking vrrp-master-state "
+ this.newObj[i].vrid + " add " + this.newObj[i].vmsValue;
}
flag = 1;
}
if(this.newObj[i].vlan!=this.oldObj[i].vlan)
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " vlan " + this.newObj[i].vlan;
this.displaycommandlist[displaycount++]="&nbsp; vlan " + this.newObj[i].vlan;
flag=1;
}
if(this.newObj[i].admin!=this.oldObj[i].admin)
{
if(this.oldObj[i].admin=="UP")
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name +" shutdown" ;
this.displaycommandlist[displaycount++]="&nbsp; shutdown " ;
}
else
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " no shutdown" ;
this.displaycommandlist[displaycount++]="&nbsp; no shutdown";
}
flag=1;
}
if (this.newObj[i].vlansList.length != null)
{
for (vlanIndex = 0; vlanIndex < this.oldObj[i].vlansList.length; vlanIndex++)
{
var newIndex = this.findIndexOfVlanId(this.newObj[i].vlansList, this.oldObj[i].vlansList[vlanIndex].vlanid);
if(newIndex != -1)
{
if (this.newObj[i].vlansList[newIndex].subtract != this.oldObj[i].vlansList[vlanIndex].subtract)
{
if ( this.newObj[i].vlansList[newIndex].subtract == "")
{
this.commandlist[count++]=prefix_cmd+ this.oldObj[i].name + " no tracking vlan " + this.oldObj[i].vlansList[vlanIndex].vlanid + " sub"
this.displaycommandlist[displaycount++]="&nbsp; no tracking vlan " + this.oldObj[i].vlansList[vlanIndex].vlanid + " sub"
flag=1;
}
else
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " tracking vlan " + this.newObj[i].vlansList[newIndex].vlanid + " sub " + this.newObj[i].vlansList[newIndex].subtract
this.displaycommandlist[displaycount++]="&nbsp; tracking vlan " + this.newObj[i].vlansList[newIndex].vlanid + " sub " + this.newObj[i].vlansList[newIndex].subtract
flag=1;
}
}
}
else
{
if(this.oldObj[i].vlansList[vlanIndex].subtract != "")
{
this.commandlist[count++]=prefix_cmd+ this.oldObj[i].name + " no tracking vlan " + this.oldObj[i].vlansList[vlanIndex].vlanid + " sub"
this.displaycommandlist[displaycount++]="&nbsp; no tracking vlan " + this.oldObj[i].vlansList[vlanIndex].vlanid + " sub"
flag = 1;
}
}
}
for (newIndex = 0; newIndex < this.newObj[i].vlansList.length; newIndex++)
{
var oldIndex = this.findIndexOfVlanId(this.oldObj[i].vlansList, this.newObj[i].vlansList[newIndex].vlanid);
if(oldIndex == -1)
{
if (this.newObj[i].vlansList[newIndex].subtract != "")
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " tracking vlan " + this.newObj[i].vlansList[newIndex].vlanid + " sub " + this.newObj[i].vlansList[newIndex].subtract;
this.displaycommandlist[displaycount++]= "&nbsp; tracking vlan " + this.newObj[i].vlansList[newIndex].vlanid + " sub " + this.newObj[i].vlansList[newIndex].subtract;
flag=1;
}
}
}
}
else
{
for(vlanindex=0;vlanindex < this.oldObj[i].vlansList.length ;vlanindex++)
{
if (this.oldObj[i].vlansList[vlanindex].subtract != "")
{
this.commandlist[count++]=prefix_cmd+ this.oldObj[i].name + " no tracking vlan " + this.oldObj[i].vlansList[vlanIndex].vlanid + " sub "
this.displaycommandlist[displaycount++]="&nbsp; no tracking vlan " + this.oldObj[i].vlansList[vlanIndex].vlanid + " sub"
flag=1;
}
}
}
if (this.newObj[i].interfaceList.length !=null)
{
for (interfaceIndex = 0; interfaceIndex < this.oldObj[i].interfaceList.length; interfaceIndex++)
{
var newIndex = this.findIndexOfinterface(this.newObj[i].interfaceList, this.oldObj[i].interfaceList[interfaceIndex].inter);
if(newIndex != -1)
{
if (this.newObj[i].interfaceList[newIndex].subtract != this.oldObj[i].interfaceList[interfaceIndex].subtract)
{
if ( this.newObj[i].interfaceList[newIndex].subtract == "")
{
this.commandlist[count++]=prefix_cmd+ this.oldObj[i].name + " no tracking interface " + this.oldObj[i].interfaceList[interfaceIndex].inter + " sub"
this.displaycommandlist[displaycount++]="&nbsp; no tracking interface " + this.oldObj[i].interfaceList[interfaceIndex].inter + " sub"
flag=1;
}
else
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " tracking interface " + this.newObj[i].interfaceList[newIndex].inter + " sub " + this.newObj[i].interfaceList[newIndex].subtract
this.displaycommandlist[displaycount++]="&nbsp; tracking interface " + this.newObj[i].interfaceList[newIndex].inter + " sub " + this.newObj[i].interfaceList[newIndex].subtract
flag = 1;
}
}
}
else
{
if(this.oldObj[i].interfaceList[interfaceIndex].subtract != "")
{
this.commandlist[count++]=prefix_cmd+ this.oldObj[i].name + " no tracking interface " + this.oldObj[i].interfaceList[interfaceIndex].inter + " sub"
this.displaycommandlist[displaycount++]="&nbsp; no tracking interface " + this.oldObj[i].interfaceList[interfaceIndex].inter + " sub"
flag = 1;
}
}
}
for (newIndex = 0; newIndex < this.newObj[i].interfaceList.length; newIndex++)
{
var oldIndex = this.findIndexOfinterface(this.oldObj[i].interfaceList, this.newObj[i].interfaceList[newIndex].inter);
if(oldIndex == -1)
{
if(this.newObj[i].interfaceList[newIndex].subtract != "")
{
this.commandlist[count++]=prefix_cmd+ this.newObj[i].name + " tracking interface " + this.newObj[i].interfaceList[newIndex].inter + " sub " + this.newObj[i].interfaceList[newIndex].subtract
this.displaycommandlist[displaycount++]="&nbsp; tracking interface " + this.newObj[i].interfaceList[newIndex].inter + " sub " + this.newObj[i].interfaceList[newIndex].subtract
flag=1;
}
}
}
}
else
{
for(interfaceIndex=0;interfaceIndex < this.oldObj[i].interfaceList.length ;interfaceIndex++)
{
if(this.oldObj[i].interfaceList[interfaceIndex].subtact !="")
{
this.commandlist[count++]=prefix_cmd+ this.oldObj[i].name + " no tracking interface " + this.oldObj[i].interfaceList[interfaceIndex].inter + " sub";
this.displaycommandlist[displaycount++]= "&nbsp; no tracking interface " + this.oldObj[i].interfaceList[interfaceIndex].inter + " sub";
flag=1;
}
}
}
if(flag==0) {
displaycount--;
this.displaycommandlist.length = displaycount;
}
if(flag==1)
this.displaycommandlist[displaycount++]="!";
}
else
{
if(this.oldObj[i].version == "ipv6")
prefix_cmd = "vrrp ipv6 ";
else
prefix_cmd = "vrrp ";
this.commandlist[count++]=" no " + prefix_cmd + this.oldObj[i].name;
this.displaycommandlist[displaycount++]=" no " + prefix_cmd + this.oldObj[i].name;
}
}
var new_dbperiodic = document.getElementsByName("periodic")[0].checked;
if(new_dbperiodic) {
var new_dbperiod =  document.getElementsByName("dbperiod")[0].value;
if(!isFinite(parseInt(new_dbperiod)) || '0' == new_dbperiod) {
alert("Enter valid database synchronization period");
return;
}
}
if((this.periodic != new_dbperiodic) ||
(this.periodic && (parseInt(new_dbperiod) != this.dbperiod))) {
if(new_dbperiodic) {
this.commandlist[count++]="database synchronize period "+ new_dbperiod;
this.displaycommandlist[displaycount++]="database synchronize period "+ new_dbperiod;
}
else {
this.commandlist[count++]="no database synchronize";
this.displaycommandlist[displaycount++]="no database synchronize";
}
}
HA_Config.closeInlineEditHA ();
var tbl  = document.getElementById('haGroupTable');
if(tbl.rows) {
var rowCount = tbl.rows.length;
haTableNames = [];
for(var i = 1; i < rowCount; i++){
var prsntName = "";
try {
prsntName = tbl.rows[i].children[1].title;
} catch (err){
prsntName ="";
}
if(prsntName) {
haTableNames.push(prsntName);
var IPv4Arr = [];
var IPv6Arr = [];
var rs = WebUtil.getArrayElePosition(HA_Config.HAConfigName,prsntName);
if(rs == -1){
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\"";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\"";
}
var tdhrtBtThresholdHAVal = document.getElementById("tdhrtBtThresholdHA_"+prsntName).innerHTML;
var oldtdhrtBtThresholdHAVal = "";
if(HA_Config.HAConfigData[prsntName]){
oldtdhrtBtThresholdHAVal = HA_Config.HAConfigData[prsntName]["Heartbeat Threshold"];
}
if( tdhrtBtThresholdHAVal != oldtdhrtBtThresholdHAVal){
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" heartbeat-threshold "+ tdhrtBtThresholdHAVal;
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" heartbeat-threshold "+ tdhrtBtThresholdHAVal;
}
var tdHrtBtIntHAVal = document.getElementById("tdHrtBtIntHA_"+prsntName).innerHTML;
var oldtdHrtBtIntHAVal = "";
if(HA_Config.HAConfigData[prsntName]){
oldtdHrtBtIntHAVal = HA_Config.HAConfigData[prsntName]["Heartbeat Interval"];
}
if( tdHrtBtIntHAVal != oldtdHrtBtIntHAVal){
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" heartbeat-interval "+ tdHrtBtIntHAVal;
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" heartbeat-interval "+ tdHrtBtIntHAVal;
}
var HdnPSK_ = document.getElementById("HdnPSK_"+prsntName).value;
var oldHdnPSK_ = "";
if(HA_Config.HAConfigData[prsntName]){
oldHdnPSK_ = HA_Config.HAConfigData[prsntName]["Pre-shared Key"];
}
if( HdnPSK_ != oldHdnPSK_ && HdnPSK_ != "N/A" ){
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" pre-shared-key \""+ HdnPSK_+"\"";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" pre-shared-key ********";
}
if( HdnPSK_ == "N/A" && oldHdnPSK_ != "N/A") {
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\" no pre-shared-key";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\" no pre-shared-key";
}
var HAIPv4Select = document.getElementById("HAIPv4Select_"+prsntName);
var oldIPv4Arr = [];
if(HA_Config.HAConfigData[prsntName]){
oldIPv4Arr = HA_Config.HAConfigData[prsntName]["HA group-member IP address"];
}
for(var j=HAIPv4Select.options.length-1;j>=0;j--) {
var ipv4text = HAIPv4Select.options[j].text;
IPv4Arr.push(ipv4text);
var rs = WebUtil.getArrayElePosition(oldIPv4Arr,ipv4text);
if(rs == -1) {
var ipaddRole = ipv4text.split(" | ");
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" controller "+ ipaddRole[0] +" role "+ipaddRole[1]+"";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" controller "+ipaddRole[0]+" role "+ipaddRole[1]+"";
}
}
var HAIPv6Select = document.getElementById("HAIPv6Select_"+prsntName);
var oldIPv6Arr = [];
if(HA_Config.HAConfigData[prsntName]){
oldIPv6Arr = HA_Config.HAConfigData[prsntName]["HA group-member IPv6 address"];
}
for(var j=HAIPv6Select.options.length-1;j>=0;j--) {
var ipv6text = HAIPv6Select.options[j].text;
IPv6Arr.push(ipv6text)
var rs = WebUtil.getArrayElePosition(oldIPv6Arr,ipv6text);
if(rs == -1) {
var ipaddRole = ipv6text.split(" | ");
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" controller-v6 "+ ipaddRole[0] +" role "+ipaddRole[1]+"";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" controller-v6 "+ipaddRole[0]+" role "+ipaddRole[1]+"";
}
}
for(var k = 0;k<oldIPv4Arr.length;k++){
var rs = WebUtil.getArrayElePosition(IPv4Arr,oldIPv4Arr[k]);
if(rs == -1) {
var ipaddRole = oldIPv4Arr[k].split(" | ");
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" no controller "+ ipaddRole[0] +" role "+ipaddRole[1]+"";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" no controller "+ipaddRole[0]+" role "+ipaddRole[1]+"";
}
}
for(var k = 0;k<oldIPv6Arr.length;k++){
var rs = WebUtil.getArrayElePosition(IPv6Arr,oldIPv6Arr[k]);
if(rs == -1) {
var ipaddRole = oldIPv6Arr[k].split(" | ");
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" no controller-v6 "+ ipaddRole[0] +" role "+ipaddRole[1]+"";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" no controller-v6 "+ipaddRole[0]+" role "+ipaddRole[1]+"";
}
}
var enbePreHA  = document.getElementById("enbePreHA_"+prsntName);
var enbePreOld = "";
if(HA_Config.HAConfigData[prsntName]){
enbePreOld = HA_Config.HAConfigData[prsntName]["Preemption"];
}
if(enbePreOld == "Disabled" && enbePreHA.checked) {
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" preemption";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" preemption";
} else if(enbePreOld == "Enabled" && !enbePreHA.checked){
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" no preemption";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" no preemption";
}else if(!enbePreOld && enbePreHA.checked){
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" preemption";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" preemption";
}
var enbeOvrSubscriptionHA  = document.getElementById("enbeOvrSubscriptionHA_"+prsntName);
var enbeOvrSubscriptionOld = "";
if(HA_Config.HAConfigData[prsntName]){
enbeOvrSubscriptionOld = HA_Config.HAConfigData[prsntName]["Over-subscription"];
}
if(enbeOvrSubscriptionOld == "Disabled" && enbeOvrSubscriptionHA.checked) {
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" over-subscription";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" over-subscription";
} else if(enbeOvrSubscriptionOld == "Enabled" && !enbeOvrSubscriptionHA.checked){
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" no over-subscription";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" no over-subscription";
} else if(!enbeOvrSubscriptionOld && enbeOvrSubscriptionHA.checked){
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" over-subscription";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" over-subscription";
}
var enbeStateSyncHA  = document.getElementById("enbeStateSyncHA_"+prsntName);
var enbeStateSyncOld = "";
if(HA_Config.HAConfigData[prsntName]){
enbeStateSyncOld = HA_Config.HAConfigData[prsntName]["State Synchronization"];
}
if(enbeStateSyncOld == "Disabled" && enbeStateSyncHA.checked) {
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" state-sync";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" state-sync";
} else if(enbeStateSyncOld == "Enabled" && !enbeStateSyncHA.checked){
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" no state-sync";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" no state-sync";
} else if(!enbeStateSyncOld && enbeStateSyncHA.checked){
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" state-sync";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" state-sync";
}
var enbeIntCntHrtBtHA  = document.getElementById("enbeIntCntHrtBtHA_"+prsntName);
var enbeIntCntHrtBtOld = "";
if(HA_Config.HAConfigData[prsntName]){
enbeIntCntHrtBtOld = HA_Config.HAConfigData[prsntName]["Inter Controller heartbeat"];
}
if(enbeIntCntHrtBtOld == "Disabled" && enbeIntCntHrtBtHA.checked) {
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" heartbeat";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" heartbeat";
} else if(enbeIntCntHrtBtOld == "Enabled" && !enbeIntCntHrtBtHA.checked){
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" no heartbeat";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" no heartbeat";
}else if(!enbeIntCntHrtBtOld && enbeIntCntHrtBtHA.checked){
this.commandlist[count++]="ha group-profile "+"\""+prsntName+"\""+" heartbeat";
this.displaycommandlist[displaycount++]="ha group-profile "+"\""+prsntName+"\""+" heartbeat";
}
}
}
for(var k=0;k<HA_Config.HAConfigName.length;k++){
var rs = WebUtil.getArrayElePosition(haTableNames,HA_Config.HAConfigName[k]);
if(rs == -1) {
this.commandlist[count++]="no ha group-profile "+"\""+HA_Config.HAConfigName[k]+"\"";
this.displaycommandlist[displaycount++]="no ha group-profile "+"\""+HA_Config.HAConfigName[k]+"\"";
}
}
}
var HAMemberSelect    = document.getElementById("HAMemberSelect");
var HAMemberSelectVal = HAMemberSelect.options[HAMemberSelect.selectedIndex].value;
var OldHAMemberValue  = HA_Config.HAMemberValue.substring(31);
if(HAMemberSelectVal != OldHAMemberValue) {
if(!HAMemberSelectVal) {
this.commandlist[count++]="no ha group-membership "+"\""+OldHAMemberValue+"\"";
this.displaycommandlist[displaycount++]="no ha group-membership "+"\""+OldHAMemberValue+"\"";
} else {
this.commandlist[count++]="ha group-membership "+"\""+HAMemberSelectVal+"\"";
this.displaycommandlist[displaycount++]="ha group-membership "+"\""+HAMemberSelectVal+"\"";
}
}
var ecmd = this.mRedundancy.buildCommands();
if(ecmd && ecmd.length)
this.commandlist = this.commandlist.concat(ecmd);
var vcmd = this.mRedundancy.buildCommands(true);
if(vcmd && vcmd.length)
this.displaycommandlist = this.displaycommandlist.concat(vcmd);
}
this.onSubmit = function()
{
this.command();
var res='';
if(this.commandlist.length==0)
{
res=WebUtil.noChangeMsg;
var vm=WebUtil.show('commands',true);
vm.innerHTML=res;
return;
}
for (var n = 0; n < this.commandlist.length; n++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+ WebUtil.encodeText(this.commandlist[n]));
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
var errmsg = WebUtil.isError(dataNode);
var warnflag =(errmsg!=null)?(errmsg.match(/^Warning:/)):null;
if (errmsg!=null && !warnflag)
{
res+="Error processing the command: " +WebUtil.isError (dataNode)+"<br>";
}else {
if(warnflag)
res+="Warning: " +WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
this.getConfigHTML(res);
}
this.getResult = function(res,clr)
{
var tableHTML = "<font color='"+clr+"'>"+res+"</font>";
var result = document.getElementById('result');
result.innerHTML = tableHTML;
}
this.validateAddSubValue = function(sub) {
var reexp =/^\d+$/;
if(sub.value ==""){
alert("Sub value cannot be empty");
return false;
}
if(sub.value !="") {
if (!reexp.test(JsspCore.trim(sub.value))){
alert("Please Enter a valid Subtract Value");
sub.focus();
return false;
}else if (!(0 <= (parseInt(sub.value)) && (parseInt(sub.value))<256)){
alert("Valid Subtract value range 0-255");
sub.focus();
return false;
}
}
return true;
}
this.findIndexOfVlanId = function(searchArr, value)
{
var getIndex;
for ( getIndex=0 ; getIndex < searchArr.length ;getIndex++)
{
if(searchArr[getIndex].vlanid == value)
return getIndex;
}
return -1;
}
this.findIndexOfinterface = function(searchArr, value)
{
var getIndex;
for ( getIndex=0 ; getIndex < searchArr.length ;getIndex++)
{
if(searchArr[getIndex].inter == value)
return getIndex;
}
return -1;
}
}
vrrp = new vrrp();
function HA_Config(){
this.HAConfigData  = {};
this.HAConfigName  = [];
this.HAMemberValue = "";
this.isMaster               = WebUtil.isMaster("string");
this.buttonStatus           = "";
this.inputTextStatus        = "";
if (this.isMaster == "Local") {
this.buttonStatus    = "disabled='disabled'";
this.inputTextStatus = "readonly='readonly'";
}
this.showHAConfig = function(){
var str = ""
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>HA Group Configuration</h3></div>";
str +="<div id='tabContainer' class='genericcontainer'>";
str +="<div id='HAConfigScrollDiv' style='height:170px;overflow-y:scroll;' class='tablecontainer'>";
str +="<table id='haGroupTable' class='datatable zebrastrip'>";
str +="<tbody>";
str +="<tr>" ;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?show profile-list ha group-profile");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
var a = dataNode.childNodes[0].childNodes.length;
this.HAConfigData  = {};
for(var i = 1;i<a;i++){
var name = dataNode.childNodes[0].childNodes[i].childNodes[0].childNodes[0].nodeValue;
this.HAConfigData[name] = {}
this.HAConfigData[name]["name"]= name;
var xDocName = WebUtil.execXml(WebUtil.execCommandContextXml+"?show ha group-profile "+"\""+WebUtil.encodeText(name)+"\"");
var dataNodeName = null;
if (xDocName != null)
dataNodeName = WebUtil.getResult (xDocName);
var b = dataNodeName.childNodes[0].childNodes.length;
var ipv4AddRole = [];
var ipv6AddRole = [];
for(var j=1;j<b;j++) {
var para  = dataNodeName.childNodes[0].childNodes[j].childNodes[0].childNodes[0].nodeValue;
var value = dataNodeName.childNodes[0].childNodes[j].childNodes[1].childNodes[0].nodeValue;
if (para == "HA group-member IP address"){
value = value.split(" ");
value = value.join(" | ").toString();
ipv4AddRole.push(value);
if(value == "N/A") {
this.HAConfigData[name][para] = "";
} else {
this.HAConfigData[name][para] = ipv4AddRole;
}
}else if (para == "HA group-member IPv6 address"){
value = value.split(" ");
value = value.join(" | ").toString();
ipv6AddRole.push(value)
if(value == "N/A") {
this.HAConfigData[name][para] = "";
} else {
this.HAConfigData[name][para] = ipv6AddRole;
}
} else {
this.HAConfigData[name][para] = value;
}
}
}
var HATableLength = a-1;
str +="<th><input type='checkbox'  "+this.buttonStatus+" id='main_checkbox' onclick='HA_Config.checkUncheckAllHA(this,\"HACheckbox\")' class='radiocheckbox'>";
str +="<input type='hidden' value='"+HATableLength+"' id='HATableLength'>";
str +="</th>";
str +="<th width='20%'>Name</th>" ;
str +="<th>Preemption</th>" ;
str +="<th>Over <br/> subscription</th>" ;
str +="<th>State <br/>Synchronization</th>" ;
str +="<th>Inter Controller <br/>heartbeat</th>" ;
str +="<th>Heartbeat <br/>Threshold</th>" ;
str +="<th>Heartbeat <br/>Interval (ms)</th>" ;
str +="<th>Pre-shared  <br/>Key</th>" ;
str +="<th style='width:163px;'>HA "+WebUtil.switchKeyword+" IPv4</th>" ;
str +="<th style='width:197px;'>HA "+WebUtil.switchKeyword+" IPv6</th>" ;
str +="</tr>";
var m = 1;
this.HAConfigName = [];
for (var key in this.HAConfigData) {
this.HAConfigName.push(key)
str +="<tr id='row_"+m+"'>";
str +="<td><input  "+this.buttonStatus+" onclick='HA_Config.checkStatusIndHA(\"main_checkbox\",\"HACheckbox\")' value='"+m+"' class='radiocheckbox' name='HACheckbox' type='checkbox'><input type='hidden' id='HdnPSK_"+key+"' value='"+this.HAConfigData[key]["Pre-shared Key"]+"'></td>";
var dispalyKey = "";
if(key.length>18) {
dispalyKey = key.substring(0,18)+""+("...") ;
}else {
dispalyKey = key;
}
str +="<td title=\""+key+"\" id='cell_"+m+"_1'>";
if(this.isMaster == "Master") {
str +="<div id='nameDiv_"+m+"'style='color:blue;cursor:pointer;' onclick='HA_Config.inlineEditHA(this,\""+WebUtil.encodeText(key)+"\",\""+m+"\")'>"+dispalyKey+"</div>";
}else{
str +="<div id='nameDiv_"+m+"'>"+dispalyKey+"</div>";
}
str +="</td>";
var checked = "";
if(this.HAConfigData[key]["Preemption"] == "Disabled"){
checked = ""
} else {
checked = "checked='checked'";
}
str +="<td><input  "+this.buttonStatus+" id='enbePreHA_"+key+"' class='radiocheckbox' type='checkbox' "+checked+"></td>";
checked = "";
if(this.HAConfigData[key]["Over-subscription"] == "Disabled"){
checked = ""
} else {
checked = "checked='checked'";
}
str +="<td><input  "+this.buttonStatus+" id='enbeOvrSubscriptionHA_"+key+"' class='radiocheckbox' type='checkbox' "+checked+"></td>";
checked = "";
if(this.HAConfigData[key]["State Synchronization"] == "Disabled"){
checked = ""
} else {
checked = "checked='checked'";
}
str +="<td><input  "+this.buttonStatus+" id='enbeStateSyncHA_"+key+"' class='radiocheckbox' type='checkbox' "+checked+"></td>";
checked = "";
if(this.HAConfigData[key]["Inter Controller heartbeat"] == "Disabled"){
checked = ""
} else {
checked = "checked='checked'";
}
str +="<td><input  "+this.buttonStatus+" id='enbeIntCntHrtBtHA_"+key+"' class='radiocheckbox' type='checkbox' "+checked+"></td>";
str +="<td id='tdhrtBtThresholdHA_"+key+"'>"+this.HAConfigData[key]["Heartbeat Threshold"]+"</td>";
str +="<td id='tdHrtBtIntHA_"+key+"'>"+this.HAConfigData[key]["Heartbeat Interval"]+"</td>";
str +="<td id='tdPSKHA_"+key+"'>"+this.HAConfigData[key]["Pre-shared Key"]+"</td>";
str +="<td><select disabled='disabled' id='HAIPv4Select_"+key+"' size='2' style='border:0px;width:175px;overflow-y: scroll;height:35px;'>";
var ipv4Length = this.HAConfigData[key]["HA group-member IP address"].length;
for(var k=0;k<ipv4Length;k++){
str+= "<option>"+this.HAConfigData[key]["HA group-member IP address"][k]+"</option>";
}
str +="</select></td>";
str +="<td><select disabled='disabled' id='HAIPv6Select_"+key+"' size='2' style='border:0px;width:210px;overflow-y: scroll;height:35px;'>";
var ipv6Length = this.HAConfigData[key]["HA group-member IPv6 address"].length;
for(var k=0;k<ipv6Length;k++){
str+= "<option>"+this.HAConfigData[key]["HA group-member IPv6 address"][k]+"</option>";
}
str +="</select></td>";
str +="</tr>";
m++;
}
if(this.HAConfigName.length == 0){
str +="<tr id='noData'><td colspan=5>No Data</td></tr>";
}
str += "</tbody></table></div>";
str +="<div id='cpbw_div' class='cpbw_divHA'>";
str +="<input type='button' class='button' "+this.buttonStatus+" value=' Add New ' onclick='HA_Config.inlineEditHA();' id='addNewAG'>&nbsp;&nbsp;<input "+this.buttonStatus+" type='button' class='button' value=' Delete ' onclick='HA_Config.deleteData()'</div>";
str += "</div>";
str += "</div>";
var HAMemberStr = this.HAMember();
return str + HAMemberStr;
}
this.inlineEditHA = function(ele,name,rowCount){
var tdHrtBtIntHAVal = 100;
var tdhrtBtThresholdHAVal = 5
var tdPSKHAVal            ="";
if(name) {
name = decodeURIComponent(name);
tdhrtBtThresholdHAVal = document.getElementById("tdhrtBtThresholdHA_"+name).innerHTML;
tdHrtBtIntHAVal = document.getElementById("tdHrtBtIntHA_"+name).innerHTML;
tdPSKHAVal      = document.getElementById("tdPSKHA_"+name).innerHTML;
if(tdPSKHAVal == "N/A") {
tdPSKHAVal = "";
}
}
this.closeInlineEditHA ();
if(rowCount){
ele.className = "nameDivHA";
HANameDspl = "none";
}else{
HANameDspl = "block";
name = "";
}
var ipaddress = "";
var html  = "<div id='parInleEditHA' class='parInleEditHA'>";
html += "<div id='edit2ndContHA'>" +
"<div id='edit2stContHA'>" +
"<div id='nameContHA' style='display:"+HANameDspl+"'> " +
"<div>Name</div> " +
"<input  type='text' name='HAName' id='HAName' value=''>" +
"</div>" +
"<div id='editIPAddCont'>" +
"<div>HA "+WebUtil.switchKeyword+" IP address</div>" +
"<input type='text' value='' id='HAIPAddress' name='HAIPAddress'>" +
"</div>" +
"<div  id='editIPVersionCont'>" +
"<div>IP Version</div>" +
"<select id='HAIPVersion'><option value='IPv4'>IPv4</option><option value='IPv6'>IPv6</option></select>" +
"</div>" +
"<div id='editRoleCont'>" +
"<div>Role</div>" +
"<select id='HARole'>" +
"<option value='active'> active</option>" +
"<option value='standby'>standby</option>" +
"<option value='dual'>dual</option>" +
"</select>" +
"<input style='margin-left:10px;'  "+this.buttonStatus+" onclick='HA_Config.addMultiSltOpt()' type='button' value='Add' class='button'>"+
"</div>" +
"</div>" +
"<div id='edit2stContIPAdd'>" +
"<div><div class='multipleContainer' style='float:left;'>" +
"<select  multiple='multiple' style='width: 100%;height: 75px;' id='multipleIPAddress' >"+ipaddress+
"</select>" +
"</div>"+
"<div class='addRemoveButton'><br><br><br>" +
"<input  "+this.buttonStatus+" onclick='HA_Config.removeMultiSltOpt()' type='button' value='Remove' class='button'></div>"+
"</div></div>";
html +="<div id='edit3stContInpTxt'>" +
"<div style='padding-left: 15px;'>"+
"<div><span class='spanHrtThrsInt' >Heartbeat Threshold</span>: <input value="+tdhrtBtThresholdHAVal+" id=hrtBtThres type='text' "+this.inputTextStatus+"> </div>"+
"<div><span class='spanHrtThrsInt'>Heartbeat Interval</span>: <input value="+tdHrtBtIntHAVal+" id=hrtBtInt type='text' "+this.inputTextStatus+">ms </div>"+
"<div><span class='spanHrtThrsInt'>Pre-shared Key</span>: <input onclick='HA_Config.clearPSK();' value='"+tdPSKHAVal+"' id='PSK' type='password' "+this.inputTextStatus+"></div>"+
"</div></div>";
html += "<div id='edit3rdContHA'>" +
"<input class='button' "+this.buttonStatus+" onclick='HA_Config.addHADataToTable(\""+WebUtil.encodeText(name)+"\")' type='button' Value='Ok'>&nbsp;&nbsp;&nbsp;" +
"<input class='button' type='button' onclick='HA_Config.closeInlineEditHA()' Value='Cancel'>" +
"<div id='idError' style='color: red;'></div>" +
"</div>" +
"<div style='clear:both;'></div>";
html += "</div><div style='clear:both;'></div>";
html += "</div>";
if(rowCount){
var target = document.getElementById("row_"+rowCount);
var row1 = document.createElement('tr');
row1.setAttribute("id", "agEditTr");
row1.setAttribute("class", "datatableplaintr");
var cell0 = row1.insertCell(0);
cell0.setAttribute("colspan", "11");
cell0.innerHTML = html;
target.parentNode.insertBefore(row1, target.nextSibling );
var mltiIPadd = document.getElementById("multipleIPAddress");
var ipv4Select = document.getElementById("HAIPv4Select_"+name);
for(var k=0;k<ipv4Select.options.length;k++){
var opt    = document.createElement("option");
mltiIPadd.options.add(opt);
opt.text  = ipv4Select[k].text;
opt.value = ipv4Select[k].text;
}
var ipv6Select = document.getElementById("HAIPv6Select_"+name);
for(var k=0;k<ipv6Select.options.length;k++){
var opt    = document.createElement("option");
mltiIPadd.options.add(opt);
opt.text  = ipv6Select[k].text;
opt.value = ipv6Select[k].text;
}
}else{
var tbl  = document.getElementById('haGroupTable');
var lastRow = tbl.rows.length;
var row1  = tbl.insertRow(lastRow);
row1.setAttribute("id", "addNewinlineEdit");
row1.setAttribute("class", "datatableplaintr");
var cell0 = row1.insertCell(0);
cell0.setAttribute("colspan", "11");
cell0.innerHTML = html;
Obj = document.getElementById("cpbw_div");
Obj.children[0].className = "button addNewHA";
var objDiv = document.getElementById("HAConfigScrollDiv");
objDiv.scrollTop = objDiv.scrollHeight;
}
}
this.clearPSK = function(){
var obj = document.getElementById("PSK");
if ( obj && this.isMaster == "Master") {
obj.value = "";
}
}
this.closeInlineEditHA = function(){
var obj = document.getElementById("parInleEditHA");
if ( obj ) {
obj.parentNode.removeChild(obj);
}
obj = document.getElementById("agEditTr");
if ( obj ) {
obj.parentNode.removeChild(obj);
}
obj = document.getElementById("addNewinlineEdit");
if( obj ) {
obj.parentNode.removeChild(obj);
}
document.getElementById("addNewAG").className = "button";
var ln = Number(document.getElementById("HATableLength").value)+1;
for (var i=0;i<ln;i++){
var elObj = document.getElementById("nameDiv_"+i);
if(elObj)
elObj.className = "";
}
}
this.addMultiSltOpt = function(){
var ipAddress = WebUtil.trimString(document.getElementById("HAIPAddress").value);
var ipVersion = document.getElementById("HAIPVersion");
ipVersion     = ipVersion.options[ipVersion.selectedIndex].value;
var role      = document.getElementById("HARole");
role          = role.options[role.selectedIndex].value;
var rs = "";
if(ipAddress.length == 0){
return;
}
if(ipVersion == "IPv4"){
rs = WebUtil.validateIPv4(ipAddress);
if(rs.length) {
alert(rs)
return;
}
}
if(ipVersion == "IPv6"){
rs = WebUtil.validateIPv6(ipAddress);
if(rs.length) {
alert(rs)
return;
}
}
ipAddressRole = ipAddress+" | "+role;
var select = document.getElementById("multipleIPAddress");
var allIPAddress = [];
var allIPAddressValidation = [];
for(var i =select.options.length-1;i>=0;i--){
var text = select.options[i].text;
allIPAddress.push(text);
var a = text.split("|");
allIPAddressValidation.push(a[0])
}
rs = WebUtil.getArrayElePosition(allIPAddressValidation,ipAddress+" ");
if(rs != -1){
alert("HA group-member IP address already exist");
return;
}
allIPAddress.push(ipAddressRole)
select.innerHTML = "";
for(var k=allIPAddress.length-1;k>=0;k--){
var opt    = document.createElement("option");
select.options.add(opt);
opt.text  = allIPAddress[k];
opt.value = allIPAddress[k];
}
}
this.removeMultiSltOpt = function(){
var x=document.getElementById("multipleIPAddress");
var is_selected = [];
for (var i = 0; i < x.options.length; ++i)
{
is_selected[i] = x.options[i].selected;
}
i = x.options.length;
while (i--)
{
if (is_selected[i])
{
x.remove(i);
}
}
}
this.addHADataToTable = function(name){
if(name) {
name = decodeURIComponent(name);
}
var hrtBtThresInpVal = WebUtil.trimString(document.getElementById("hrtBtThres").value);
var hrtBtIntInpVal = WebUtil.trimString(document.getElementById("hrtBtInt").value);
var PSKInpVal = document.getElementById("PSK").value;
var intRegex = /^\d+$/;
if(hrtBtThresInpVal < 3 || hrtBtThresInpVal > 10 || !intRegex.test(hrtBtThresInpVal)) {
alert("Please enter valid Heartbeat Threshold value i.e between 3 to 10");
document.getElementById("hrtBtThres").focus();
return;
}
if(hrtBtIntInpVal < 100 || hrtBtIntInpVal > 1000 || !intRegex.test(hrtBtIntInpVal)) {
alert("Please enter valid Heartbeat Interval value i.e between 100 to 1000ms");
document.getElementById("hrtBtInt").focus();
return;
}
if((PSKInpVal.length < 8 || PSKInpVal.length > 32) && PSKInpVal != "") {
alert("Please enter valid Pre-shared key length i.e 8-32");
document.getElementById("PSK").focus();
return;
}
var PSKInpValOrg = PSKInpVal;
if ( PSKInpVal.length == 0 ) {
PSKInpVal = "N/A";
PSKInpValOrg = PSKInpVal;
} else {
PSKInpVal = "********";
}
if (!name) {
var name = document.getElementById("HAName").value;
if(name == ""){
alert("HA group profile name can not be blank.");
document.getElementById('HAName').focus();
return false;
}
var tbl  = document.getElementById('haGroupTable');
var noDataTr = document.getElementById("noData");
if(noDataTr) {
noDataTr.parentNode.removeChild(noDataTr);
}
var lastRow = tbl.rows.length;
if(tbl.rows) {
var rowCount = tbl.rows.length;
for(var i = 0; i < rowCount; i++){
var prsntName = "";
try{
prsntName = tbl.rows[i].children[1].title;
}catch(err){
prsntName = "";
}
if ( prsntName == name){
alert("HA group already exist.")
document.getElementById('HAName').focus();
return false;
break;
}
}
}
var row1  = tbl.insertRow(lastRow);
index = Number(document.getElementById("HATableLength").value)+1;
row1.setAttribute("id", "row_"+index);
var cell0 = row1.insertCell(0);
cell0.innerHTML = "<input  "+this.buttonStatus+" class='radiocheckbox'  onclick='HA_Config.checkStatusIndHA(\"main_checkbox\",\"HACheckbox\")' value='"+index+"' type='checkbox' name='HACheckbox'><input type='hidden' id='HdnPSK_"+name+"' value='"+PSKInpValOrg+"'>";
cell0.setAttribute("width", "3%");
var cell1 = row1.insertCell(1);
cell1.setAttribute("id", "cell_"+index+"_"+1);
var dispalyName;
if(name.length>18) {
dispalyName = name.substring(0,18)+""+("...") ;
}else {
dispalyName = name;
}
if(this.isMaster == "Master") {
cell1.innerHTML = "<div  style='color:blue;cursor:pointer;' onclick='HA_Config.inlineEditHA(this,\""+WebUtil.encodeText(name)+"\",\""+index+"\");' id='nameDiv_"+index+"' >"+dispalyName+"</div>";
} else {
cell1.innerHTML = "<div id='nameDiv_"+index+"' >"+dispalyName+"</div>";
}
cell1.setAttribute("title", name);
var cell2 = row1.insertCell(2);
cell2.innerHTML = "<input   "+this.buttonStatus+" id='enbePreHA_"+name+"' class='radiocheckbox'  type='checkbox' >";
var cell3 = row1.insertCell(3);
cell3.innerHTML = "<input  "+this.buttonStatus+" id='enbeOvrSubscriptionHA_"+name+"' class='radiocheckbox' type='checkbox' >";
var cell4 = row1.insertCell(4);
cell4.innerHTML = "<input   "+this.buttonStatus+" id='enbeStateSyncHA_"+name+"' class='radiocheckbox'  type='checkbox' >";
var cell5 = row1.insertCell(5);
cell5.innerHTML = "<input  "+this.buttonStatus+"  id='enbeIntCntHrtBtHA_"+name+"' class='radiocheckbox'  type='checkbox' >";
var cell6 = row1.insertCell(6);
cell6.setAttribute("id", "tdhrtBtThresholdHA_"+name);
cell6.innerHTML = hrtBtThresInpVal;
var cell7 = row1.insertCell(7);
cell7.setAttribute("id", "tdHrtBtIntHA_"+name);
cell7.innerHTML = hrtBtIntInpVal;
var cell8 = row1.insertCell(8);
cell8.setAttribute("id", "tdPSKHA_"+name);
cell8.innerHTML = PSKInpVal;
var cell9 = row1.insertCell(9);
cell9.innerHTML = "<select disabled='disabled' style='border:0px;width:100%;overflow-y: scroll;height:35px;' size='2' id='HAIPv4Select_"+name+"'></select>";
var cell10 = row1.insertCell(10);
cell10.innerHTML = "<div><select disabled='disabled' style='border:0px;width:100%;overflow-y: scroll;height:35px;' size='2' id='HAIPv6Select_"+name+"'></select>";
var node = document.getElementById("HATableLength");
var nodeValue = node.value ;
node.value = Number(nodeValue)+1;
} else {
var tdhrtBtThresholdHA = document.getElementById("tdhrtBtThresholdHA_"+name);
tdhrtBtThresholdHA.innerHTML = hrtBtThresInpVal;
var tdHrtBtIntHA = document.getElementById("tdHrtBtIntHA_"+name);
tdHrtBtIntHA.innerHTML = hrtBtIntInpVal;
var tdPSKHA = document.getElementById("tdPSKHA_"+name);
tdPSKHA.innerHTML = PSKInpVal;
var HdnPSK_ = document.getElementById("HdnPSK_"+name);
HdnPSK_.value = PSKInpValOrg;
}
var x=document.getElementById("multipleIPAddress");
var ipv4Option = [];
var ipv6Option = [];
for (var i = 0; i < x.options.length; ++i)
{
ipAdd         = x.options[i].text;
var ipAddRole = ipAdd.split(" | ");
rs = WebUtil.validateIPv4(ipAddRole[0]);
if(rs.length == 0){
ipv4Option.push(x.options[i]);
}else{
ipv6Option.push(x.options[i]);
}
}
var ipv4Select = document.getElementById("HAIPv4Select_"+name);
ipv4Select.innerHTML = "";
for(var k=0;k<ipv4Option.length;k++){
var opt    = document.createElement("option");
ipv4Select.options.add(opt);
opt.text  = ipv4Option[k].text;
opt.value = ipv4Option[k].text;
}
var ipv6Select = document.getElementById("HAIPv6Select_"+name);
ipv6Select.innerHTML = "";
for(var k=0;k<ipv6Option.length;k++){
var opt    = document.createElement("option");
ipv6Select.options.add(opt);
opt.text  = ipv6Option[k].text;
opt.value = ipv6Option[k].text;
}
this.closeInlineEditHA ();
}
this.getChkedBoxValue = function(){
var checkboxes = document.getElementsByName('HACheckbox');
var vals = [];
for (var i=0, n=checkboxes.length;i<n;i++) {
var indCkBox = checkboxes[i];
if (indCkBox.checked)
vals.push(indCkBox.value);
}
return vals;
}
this.deleteData = function() {
var chkedBoxVals = this.getChkedBoxValue();
for (var i=0;i<chkedBoxVals.length;i++) {
var row = document.getElementById("row_"+chkedBoxVals[i]);
row.parentNode.removeChild(row);
}
var tbl  = document.getElementById('haGroupTable');
var lastRow = tbl.rows.length;
if(lastRow == 1) {
var row1  = tbl.insertRow(lastRow);
row1.setAttribute("id", "noData");
var cell0 = row1.insertCell(0);
cell0.innerHTML = "No Data";
cell0.setAttribute("colspan", "5");
}
HA_Config.closeInlineEditHA();
}
this.checkUncheckAllHA = function(obj,name) {
var checkboxObjs = document.getElementsByName(name);
var checkedValue = "" ;
if (checkboxObjs.length) {
if (obj.checked){
checkedValue = true ;
} else {
checkedValue = false;
}
for (var i=0;i<checkboxObjs.length;i++) {
checkboxObjs[i].checked = checkedValue ;
}
}
}
this.checkStatusIndHA = function(id,name) {
var checkboxObjs = document.getElementsByName(name);
var checkedValue = "" ;
if (checkboxObjs.length) {
for (var i=0;i<checkboxObjs.length;i++) {
if (checkboxObjs[i].checked){
checkedValue = true ;
} else {
checkedValue = false;
break;
}
}
var mainCkBoxObj = document.getElementById(id);
if (checkedValue) {
mainCkBoxObj.checked = true;
} else {
mainCkBoxObj.checked = false;
}
}
}
this.HAMember = function() {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?show ha group-membership");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
var a = "";
try {
a = dataNode.childNodes[0].childNodes[0].nodeValue;
} catch(err) {
a = "";
}
this.HAMemberValue = a;
var str = "";
str += "<br><div class='containerheader'><h3>HA Member</h3></div>";
str += "<table class='datatable'>" +
"<tbody>" +
"<tr>" +
"<td width='40%' class='labelcell'>Member of HA group</td>";
str +=  "<td>";
str +=  "<select id='HAMemberSelect'>";
if (!a){
str +=  "<option selected='selected' value=''></option>";
} else {
str +=  "<option value=''></option>";
}
for(var i=0;i<HA_Config.HAConfigName.length;i++){
var sel ="";
if(a == "Controller member of HA group: "+HA_Config.HAConfigName[i]){
sel = "selected='selected'";
}
str+="<option "+sel+" value='"+HA_Config.HAConfigName[i]+"'>"+HA_Config.HAConfigName[i]+"</option>";
}
str += "</select>";
str +="</td></tr></tbody></table>";
return str;
}
}
HA_Config = new  HA_Config();
