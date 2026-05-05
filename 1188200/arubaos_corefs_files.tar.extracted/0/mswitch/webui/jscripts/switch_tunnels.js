function TunnelInterfaces()
{
this.iFaceData=new Array();
this.maxKaInterval = 86400;
this.minKaInterval = 1;
this.defKaInterval = 10;
this.maxKaRetries = 1023;
this.minKaRetries = 0;
this.defKaRetries = 3;
this.oldospfinfo;
this.tunnelGroupAddEdit  = false;
this.tunnelGroupModifySt = "";
this.tunnelGroupMbrId    = "";
this.checkMode = function()
{
ArciNavList.setActive( "IP" );
ArciHelper.setTitle("Network GRE Tunnels Configuration");
var q = new JsxwQuery();
if(q.nvs[0] == "tunnel" || q.nvs[0] == undefined) {
var mode = q.getValue("tunnel");
if(mode==null)
TunnelInterfaces.display();
else if(mode.indexOf('new')!=-1){
TunnelInterfaces.editTunnel(null);
}else {
TunnelInterfaces.getTunnelInfo();
TunnelInterfaces.editTunnel(mode);
}
}else if(q.nvs[0] == "tunnelGroup"){
this.tunnelGroupAddEdit = true;
var mode = q.getValue("tunnelGroup");
var tunnelGrpMem = q.getValue("tunnelGrpMem");
var tunnelPreeFailMode = q.getValue("tunnelPreeFailMode");
var tunnelGroupMode = q.getValue("mode");
if(mode.indexOf('new')!=-1){
this.tunnelGroupModifySt = "new";
TunnelInterfaces.editTunnelGroup(null);
this.tunnelGroupMbrId    = "";
this.tunnelPreeFailMode  = "";
this.tunnelGroupMode  = "";
}else {
this.tunnelGroupModifySt = "old";
if(tunnelGrpMem == "Empty"){
tunnelGrpMem = "";
}
this.tunnelGroupMbrId   = tunnelGrpMem;
this.tunnelPreeFailMode = tunnelPreeFailMode;
this.tunnelGroupMode  = tunnelGroupMode;
TunnelInterfaces.editTunnelGroup(mode,tunnelGrpMem,tunnelPreeFailMode,tunnelGroupMode);
}
}
}
this.getOspfInfo = function( tunnel ) {
var xDoc = null;
if(tunnel != null) {
var execCommand = "?show ip ospf interface tunnel " + tunnel;
xDoc =  WebUtil.execXml(WebUtil.execCommandContextXml+execCommand);
}
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
this.oldospfinfo = new Object();
this.oldospfinfo.ospf_key = "";
this.oldospfinfo.enabled = false;
this.oldospfinfo.ospf_cost = 10;
this.oldospfinfo.ospf_dead = 40;
this.oldospfinfo.ospf_hello = 10;
this.oldospfinfo.ospf_prio = 1;
this.oldospfinfo.ospf_retransmit = 5;
this.oldospfinfo.ospf_transmitdelay = 1;
this.oldospfinfo.auth_enabled="";
this.oldospfinfo.ospf_keyid = 1;
this.oldospfinfo.ospf_area = "";
if(dataNode == null) {
return;
}
if( WebUtil.isError( dataNode ) ) {
return ;
}
for( var index = 0; index < dataNode.childNodes.length; index++ ) {
if( dataNode.childNodes[index].hasChildNodes()) {
var strNode  = dataNode.childNodes[index].firstChild.nodeValue;
if(strNode.match(new RegExp(/\sArea (.*)/))) {
this.oldospfinfo.ospf_area = RegExp.$1;
}
if(strNode.match(new RegExp(/Cost: (.*)/))) {
this.oldospfinfo.ospf_cost = RegExp.$1;
this.oldospfinfo.enabled = true;
continue;
}
if(strNode.match(new RegExp(/Transmit Delay is (.*) sec/))) {
this.oldospfinfo.ospf_transmitdelay = RegExp.$1;
}
if(strNode.match(new RegExp(/Priority (.*)/))) {
this.oldospfinfo.ospf_prio = RegExp.$1;
}
if(strNode.match(new RegExp(/Hello (.*), Dead (.*), Retransmit (.*)/))) {
this.oldospfinfo.ospf_hello = RegExp.$1;
this.oldospfinfo.ospf_dead = RegExp.$2;
this.oldospfinfo.ospf_retransmit = RegExp.$3;
}
}
if(strNode.match(new RegExp(/Auth Type (.*), Md5 Key (.*),/))) {
this.oldospfinfo.auth_enabled= true;
this.oldospfinfo.ospf_keyid = RegExp.$2;
this.oldospfinfo.ospf_key = "*****";
}
}
return;
}
this.getTunnelInfo = function ()
{
this.iFaceData=new Array();
var xDoc =
WebUtil.execXml (WebUtil.getRunningConfigXml+"?8212");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting Tunnel Information");
return;
}
var childNode=dataNode.firstChild;
while(childNode!=null) {
var fS=childNode.firstChild;
if(fS!=null) {
var val=JsspCore.trim(fS.nodeValue);
var index=val.indexOf("interface tunnel ");
if(index!=-1) {
var obj=new Object();
obj.tunnelId='N/A';
obj.shutdown=false;
obj.source='Not Configured';
obj.vlan='Not Configured';
obj.destination='Not Configured';
obj.ipaddr='Not Configured';
obj.ipmask='Not Configured';
obj.ttrusted = false;
obj.tunnelmtu = 'Not Configured';
obj.acl = "";
obj.mode="ip";
obj.kaInterval=null;
obj.kaRetries=null;
obj.tunnelId=val.substring(17);
childNode=childNode.nextSibling;
var mp=null;
while((childNode!=null)&&
(childNode.firstChild!=null) &&
(JsspCore.trim(childNode.firstChild.nodeValue)!="!")) {
var val= JsspCore.trim(childNode.firstChild.nodeValue);
if(val.indexOf("ip address ")!=-1  || val.indexOf("ipv6 address ")!=-1) {
if(val.indexOf("ip address ")!=-1){
index=val.indexOf("ip address ");
val=val.substring(11);
var vals=val.split(' ');
obj.ipaddr=vals[0];
obj.ipmask=vals[1];}
else{
index=val.indexOf("ipv6 address ");
val=val.substring(13);
var vals=val.split(' ');
obj.ipaddr=vals[0];
}
}
else if(val.indexOf("ip ospf area")!=-1) {
var arrVal = val.split(" ");
obj.ospf_area=arrVal[3];
obj.enabled = true;
}
else if(val.indexOf("ip ospf message-digest-key")!= -1) {
var arrVal = val.split(" ");
obj.auth_enabled=true;
obj.ospf_keyid=arrVal[3];
obj.ospf_key="*****";
}
else if(val.indexOf("no shutdown")!=-1) {
obj.shutdown=false;
}
else if(val.indexOf("shutdown")!=-1) {
obj.shutdown=true;
} else if(val.indexOf("trusted") != -1) {
obj.ttrusted = true;
} else if(val.indexOf("no trusted") != -1) {
obj.ttrusted = false;
} else if(val.indexOf("tunnel destination ")!=-1) {
index=val.indexOf("tunnel destination ");
if(val.indexOf("tunnel destination ipv6")==-1)
obj.destination=val.substring(19);
else
obj.destination=val.substring(24);
}
else if(val.indexOf("tunnel source ")!=-1) {
index=val.indexOf("tunnel source ");
if(val.indexOf("tunnel source ipv6")==-1)
obj.source=val.substring(14);
else
obj.source=val.substring(19);
} else if(val.match(new RegExp("mtu (.*)"))) {
obj.tunnelmtu = RegExp.$1;
} else if(mp=val.match(new RegExp("tunnel mode gre (.*)"))) {
obj.mode=mp[1];
} else if (val.match(new RegExp("ip access-group (.*) (.*)")))
{
obj.acl=RegExp.$1;
} else if(mp=val.match(new RegExp("tunnel keepalive"))) {
if (mp=val.match(new RegExp("tunnel keepalive (.*) (.*)"))) {
obj.kaInterval=mp[1];
obj.kaRetries=mp[2];
} else {
obj.kaInterval=this.defKaInterval;
obj.kaRetries=this.defKaRetries;
}
} else if(val.match(new RegExp("[T|t]unnel vlan (.*)")))
obj.vlan = RegExp.$1;
childNode=childNode.nextSibling;
}
this.iFaceData[this.iFaceData.length]=obj;
}
}
if(childNode!=null)
childNode=childNode.nextSibling;
}
}
this.display = function ()
{
var tableHTML= "<h2 class='sectiontitle' align='left'><em> Network > IP > </em> GRE Tunnels</h2>";
tableHTML+=ConfigSwitchHeader.getIpHeaderHTML("gt");
this.iFaceData=new Array();
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer gretunnelparentdiv'><table class='datatable zebrastrip'><tbody><tr>";
tableHTML +=
"<th>ID</th><th>IP Address</th><th>Source</th>"+
"<th>Destination</th><th>Action</th></tr>";
this.getTunnelInfo();
for(var n=0;n<this.iFaceData.length;n++) {
var obj=this.iFaceData[n];
var mask= (WebUtil.validateIP(obj.ipaddr).length==0)? "/" + obj.ipmask :"";
tableHTML+="<tr><td>"+obj.tunnelId+"</td><td>"+obj.ipaddr+ mask +"</td><td>"+obj.source+"</td><td>"+
obj.destination+"</td><td>"+
"<input class='button' type='button' value='Edit' "+
"OnClick=\"location='/screens/switch/config_switch_tunnels.html?tunnel="+obj.tunnelId+"'\">"+
" <input class=button type='button' value='Delete' "+
"OnClick=\"TunnelInterfaces.deleteTunnel('"+obj.tunnelId+"')"+
"\"</td></tr>";
}
tableHTML+="<tr class='datatableplaintr'><td colspan='6' align='left'>"+
"<input class='button' type='button' value='Add' "+
"OnClick=\"location='/screens/switch/config_switch_tunnels.html?tunnel=new'\" ></td></tr></table>";
tableHTML+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
this.getTunnelGroupInfo();
}
this.getTunnelGroupInfo = function () {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show tunnel-group");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
alert ("Error getting Tunnel Information");
return;
}
this.displayTunnelGroupInfo(dataNode);
}
this.displayTunnelGroupInfo = function (dataNode) {
var html = " ";
html+= "<br><br><div class='genericcontainer gretunnelgrpparentdiv' id='sectioncontentTunnelGroup'><table class='datatable zebrastrip'><tbody>";
html+= "<tr><th>Tunnel Group</th>";
html+= "<th>Mode</th>";
html+= "<th>Tunnel Group Id</th>";
html+= "<th>Preemptive-Failover</th>";
html+= "<th>Active Tunnel Id</th>";
html+= "<th>Tunnel Members</th>";
html+= "<th>Action</th></tr>";
if(dataNode.childNodes.length) {
if(dataNode.childNodes[0].childNodes[0].nodeValue == "No Tunnel Groups configured" && dataNode.childNodes.length <2){
html+= "<tr><td colspan='6' >No data</td></tr>";
}
for(var j=1;j<dataNode.childNodes[0].childNodes.length;j++){
var dataNodeValue = dataNode.childNodes[0].childNodes[j];
html+= "<tr>";
var tunnelGroupName = dataNodeValue.childNodes[0].childNodes[0].nodeValue;
value=title=tunnelGroupName;
if(value.lenght>18){
value = value.substr(0,18)+"...";
}
html+= "<td title='"+title+"'>"+value+"</td>";
var tunnelGroupModeVal = "";
if(dataNodeValue.childNodes[1].childNodes[0]) {
tunnelGroupModeVal = dataNodeValue.childNodes[1].childNodes[0].nodeValue;
}
html+= "<td>"+tunnelGroupModeVal+"</td>";
var tunnelGroupid = "";
if(dataNodeValue.childNodes[2].childNodes[0]) {
tunnelGroupid = dataNodeValue.childNodes[2].childNodes[0].nodeValue;
}
html+= "<td>"+tunnelGroupid+"</td>";
var preemptiveFailover = dataNodeValue.childNodes[3].childNodes[0].nodeValue;
html+= "<td>"+preemptiveFailover+"</td>";
var tunnelGroupActId = "";
if(dataNodeValue.childNodes[4].childNodes[0]) {
tunnelGroupActId = dataNodeValue.childNodes[4].childNodes[0].nodeValue;
}
html+= "<td>"+tunnelGroupActId+"</td>";
var tunnelGroupMemb = "";
if(dataNodeValue.childNodes[5].childNodes[0]) {
tunnelGroupMemb = WebUtil.trimString(dataNodeValue.childNodes[5].childNodes[0].nodeValue);
tunnelGroupMemb = tunnelGroupMemb.split("   ");
tunnelGroupMemb = WebUtil.trimString(tunnelGroupMemb.toString());
}
if(!tunnelGroupMemb) {
tunnelGroupMemb = "";
}
html+= "<td>"+tunnelGroupMemb+"</td>";
html+= "<td><input onclick='location=\"/screens/switch/config_switch_tunnels.html?tunnelGroup="+WebUtil.encodeText(tunnelGroupName)+"&tunnelGrpMem="+tunnelGroupMemb+"&mode="+tunnelGroupModeVal+"&tunnelPreeFailMode="+preemptiveFailover+"\"'  type='button' class='button' value='Edit'>&nbsp;<input onclick='TunnelInterfaces.deleteTunnelGroup(\""+encodeURIComponent(tunnelGroupName)+"\",this);' type='button' class='button' value='Delete'></td>";
html+= "</tr>";
}
}else{
html+= "<tr class='datatableplaintr'><td colspan='7' >No data</td></tr>";
}
html+= "<tr class='datatableplaintr'><td colspan='7' ><input  onclick='location=\"/screens/switch/config_switch_tunnels.html?tunnelGroup=new\"' type='button' class='button' value='Add'></td></tr></tbody></table>";
html+= "</div>";
var vm = document.getElementById("tabcontentscontainer");
vm.innerHTML += html;
}
this.deleteTunnelGroup = function(groupName, ele){
var groupName = decodeURIComponent(groupName);
groupName     = WebUtil.decodeUiValue(groupName);
var rs = confirm("Are you sure you want to delete the tunnel group "+groupName+"?");
if(rs){
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?no tunnel-group "+WebUtil.escquote(groupName));
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
alert ("Error deleting tunnel group");
return;
}else{
var tr              = ele.parentNode.parentNode;
var afterDelChldLen = tr.parentNode.children.length;
if(afterDelChldLen < 4){
var newElement = document.createElement('tr');
newElement.innerHTML ="<td colspan='6' >No data</td>";
tr.parentNode.insertBefore(newElement, tr.nextSibling );
}
tr.parentNode.removeChild(tr);
}
}
}
this.editTunnelGroup = function(id,tunnelGrpMem,tunnelPreeFailMode,tunnelGroupMode) {
var allTunelGroupMember = [];
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show ip interface brief");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
for(var i=0;i<dataNode.childNodes.length;i++){
var str = dataNode.childNodes[i].childNodes[0].nodeValue;
if(str.match("tunnel")){
var pattern = /[0-9]+/;
var matches = str.match(pattern);
allTunelGroupMember.push(matches[0]);
}
}
var tableHTML= "<h2 class='sectiontitle' align='left'><em>Network > IP > </em> ";
if(id!=null)
tableHTML+=" Edit Tunnel Group("+JsspCore.sgmlEntityEncode(id)+")</h2>";
else
tableHTML+=" Add Tunnel Group</h2>";
tableHTML+= ConfigSwitchHeader.getIpHeaderHTML("gt");
tableHTML+= "<div id='tabcontentscontainer'>";
tableHTML+="<div align='right'><input type='button' value=\"&laquo; Back\" class='button' onClick=\"location='/screens/switch/config_switch_tunnels.html'\"></div><br />";
tableHTML +="<div id='sectioncontent' class='genericcontainer'><table class='datatable' ><tbody>";
tableHTML+="<tr><td class=labelcell>Tunnel Group Name</td>";
if(id != null){
tableHTML+="<td><input id='tunnelgroupname' disabled readonly type='text' value='"+id+"'></td></tr>";
} else {
tableHTML+="<td><input id='tunnelgroupname' type='text' ></td></tr>";
}
var checkedL3 = 'checked="checked"';
var checkedL2 = '';
if (tunnelGroupMode == "L2") {
checkedL2 = 'checked="checked"';
checkedL3 = "";
}
tableHTML+="<tr><td class=labelcell>Mode</td>";
tableHTML+= "<td><input class='radiocheckbox' style='position:relative;top:3px' "+checkedL2+" type='radio' name='tunnelmode' id='l2'><label for='l2TunnelGrp'>L2</label>&nbsp;<input class='radiocheckbox' style='position:relative;top:3px' "+checkedL3+" type='radio' name='tunnelmode' id='l3TunnelGrp' ><label for='l3'>L3</label></td></tr>";
tableHTML+="<tr><td class=labelcell>Tunnel Group Member</td>";
var tunnelGroupMember = "";
if (id != null ) {
tunnelGroupMember = tunnelGrpMem;
}
if(tunnelGroupMember == "undefined" || tunnelGroupMember == "Empty" || tunnelGroupMember == null){
tunnelGroupMember = "";
}
tableHTML+="<td><input id='tunnelGroupMemberTxt' name='tunnelGroupMemberTxt' type='text' value='"+tunnelGroupMember+"'></td></tr>";
tableHTML+="<tr><td class=labelcell>Enable Preemptive-Failover Mode </td>";
var checked = "checked";
if(tunnelPreeFailMode == "enabled") {
checked = "checked";
} else if(tunnelPreeFailMode == "disabled"){
checked = "";
}
tableHTML+="<td><input "+checked+" id='tunnelPreeFailMode' name='tunnelPreeFailMode' class='radiocheckbox' type='checkbox' ></td></tr>";
tableHTML+="</tbody></table></div>";
tableHTML+=WebUtil.showApplyCommandBar("&nbsp;","TunnelInterfaces.ToggleCommands(this,'"+WebUtil.encodeText(id)+"')","TunnelInterfaces.onEdit(\""+WebUtil.encodeText(id)+"\")");
tableHTML+= "</div>";
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=tableHTML;
WebUtil.autoComplete("tunnelGroupMemberTxt",allTunelGroupMember,'allowMultiple','singlestrAllowOnly');
}
this.showHeartBeatConfig = function () {
var vm = document.getElementsByName("keepalive")[0];
var area1 = document.getElementById("kaInterval_area");
var area2 = document.getElementById("kaRetries_area");
var tableNode = area1.parentNode.parentNode;
var initValue = tableNode.style.borderCollapse;
tableNode.style.borderCollapse = 'separate';
if (vm && vm.checked) {
area1.style.display="";
area2.style.display="";
} else {
area1.style.display="none";
area2.style.display="none";
}
tableNode.style.borderCollapse = initValue;
}
this.clearCounters= function(tid) {
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?exit$clear counters tunnel "+tid);
this.showCounters(tid);
}
this.showCounters= function(tid) {
var area1 = document.getElementById("ka_stats_col");
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show interface tunnel "+tid);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError (dataNode)) {
alert("Error getting Heartbeat information");
return;
}
var allNodes=dataNode.getElementsByTagName("data");
if (allNodes) {
for (var i=0; i<allNodes.length; i++) {
var output = WebUtil.nodeToString(allNodes[i]);
if (output && (mp=output.match(new RegExp("Heartbeats sent (.*)"))!=null)) {
output += "&nbsp;&nbsp;<input type='button' class='button' value='Clear Counters' onclick='TunnelInterfaces.clearCounters("+tid+")'>";
area1.innerHTML=output;
}
}
}
}
this.showHeartBeatStats = function (srcElt, tid) {
var row = document.getElementById("ka_stats_row");
if(row.style.display=='none') {
row.style.display='';
srcElt.innerHTML='Hide Statistics';
this.showCounters(tid);
} else {
row.style.display='none';
srcElt.innerHTML='Show Statistics';
}
}
this.cleanSelectedValue = function() {
var vm = document.getElementsByName("tunnelsource");
var tSrcIpAddr = document.getElementsByName("tsrcip")[0];
var tSrcVlan   = document.getElementsByName("vlanTxt")[0];
var c  = 0;
while(c<vm.length && !vm[c].checked)
c++;
if(c == 0) {
tSrcIpAddr.value = "";
tSrcVlan.value = "";
} else if(c == 1)
tSrcVlan.value = "";
else if(c == 2){
tSrcIpAddr.value = "";
tSrcVlan.value = "";
}
else if(c == 3)
tSrcIpAddr.value = "";
}
this.modeChange = function(mode, proto,event) {
var isL2 = (mode=="l2");
var isL3 = (mode=="l3");
var protonum = (proto==null)?1:proto;
var vm = document.getElementsByName("ipaddr")[0];
if (isL2) {
vm.value="";
document.getElementById("aclRow").style.display = "none";
} else {
document.getElementById("aclRow").style.display = "";
}
vm.disabled=!isL3;
var vm = document.getElementsByName("ipmask")[0];
vm.value=(isL2)?"":"255.255.255.255";
vm.disabled=!isL3;
var vm = document.getElementsByName("tunvlan")[0];
if (isL3) vm.value="";
vm.disabled=!isL2;
var vm = document.getElementsByName("protocol")[0];
vm.value=(isL3)?"":protonum;
vm.disabled=!isL2;
var vm = document.getElementById('ospf_enable');
this.onClickOspf(event);
vm.disabled=!isL3;
}
this.onClickOspf = function(event)
{
var ospfcomps = [ 'ospf_area','ospf_chk_auth','ospf_auth', 'ospf_key', 'ospf_cost', 'ospf_dead', 'ospf_hello', 'ospf_prio', 'ospf_retransmit', 'ospf_transmitdelay', 'ospf_keyid'];
var enable=document.getElementById('ospf_enable');
var vm = document.getElementById('ospf_chk_auth');
for(var i=0;i<ospfcomps.length;i++) {
var comp = document.getElementById(ospfcomps[i]);
if(ospfcomps[i] == 'ospf_auth' || ospfcomps[i] == 'ospf_keyid' || ospfcomps[i] == 'ospf_key'){
comp.disabled = !vm.checked;
continue;
}
if(event && ospfcomps[i] == 'ospf_chk_auth'){
comp.checked = enable.checked;
}
comp.disabled = !enable.checked;
}
}
this.editTunnel = function(id)
{
this.getOspfInfo(id);
var vobj = new VlanSelection("vlanTxt");
vobj.isAll = false;
vobj.isTableMode = false;
vobj.single = true;
var tobj = new VlanSelection("tunvlan");
tobj.isAll = false;
tobj.isTableMode = false;
var tableHTML= "<h2 class='sectiontitle' align='left'><em> "+
"Network > IP > </em> ";
if(id!=null)
tableHTML+=" Edit GRE Tunnel ("+JsspCore.sgmlEntityEncode(id)+")</h2>";
else
tableHTML+=" Add GRE Tunnel </h2>";
tableHTML+= ConfigSwitchHeader.getIpHeaderHTML("gt");
tableHTML+= "<div id='tabcontentscontainer'>";
tableHTML+="<div align='right'><input type='button'"+
" value=\"&laquo; Back\" class='button' "+
" onClick=\"location='/screens/switch/config_switch_tunnels.html'\"></div><br />";
tableHTML +="<div id='sectioncontent' class='genericcontainer'><table class='datatable' ><tbody>";
tableHTML+="<tr><td class='lablecell'>IPversion</td>";
tableHTML+="<td><select id='ipprotocol' onclick='hidemask(null)' name='ipversion'><option value='ipv4' > IPv4</option><option value='ipv6' > IPv6</option></select></td></tr>";
tableHTML+="<tr><td class=labelcell>Tunnel ID</td>";
tableHTML+="<td><input type='text' size='10' name='tunnelid'";
if(id!=null)
tableHTML+=" value="+id+" disabled></td> </tr>";
else
tableHTML+=" ></td> </tr>";
tableHTML+="<tr><td class=labelcell>Mode</td>";
tableHTML+="<td><input class='radiocheckbox' style = 'position:relative;top:3px' type='radio' name='tmode' id='l2' onclick='TunnelInterfaces.modeChange(\"l2\",null,event)'><label for='l2'>L2</label>&nbsp;";
tableHTML+="<input class='radiocheckbox' style = 'position:relative;top:3px' type='radio' name='tmode' id='l3' onclick='TunnelInterfaces.modeChange(\"l3\",null,event)'><label for='l3'>L3</label></td></tr>";
tableHTML+="<tr><td class=labelcell>IP Address</td>";
tableHTML+="<td><input type='textbox' name='ipaddr' length='10'></td></tr>";
tableHTML+="<tr id='maskrow'><td class=labelcell>IP Mask</td>";
tableHTML+="<td><input type='text' maxlength='64' value='255.255.255.255' length='10' name='ipmask'></td> </tr>";
tableHTML+="<tr><td class=labelcell>Protocol Number</td>";
tableHTML+="<td><input type='text' size='10' name='protocol' value='1'></td></tr>";
tableHTML+="<tr><td class=labelcell>VLAN</td>";
tableHTML+="<td>"+tobj.showAutoCompleteSection("","","","");+"</td></tr>";
tableHTML+="<tr><td class=labelcell>Enabled</td>";
tableHTML+="<td><input class='radiocheckbox' type='checkbox' name='tunnelenabled' checked></td> </tr>";
tableHTML+="<tr><td class=labelcell>Trusted</td>";
tableHTML+="<td><input class='radiocheckbox' type='checkbox' name='tunnelTrusted'></td> </tr>";
tableHTML+="<tr><td class=labelcell>MTU</td>";
tableHTML+="<td><input type='text' size='10' name='tunnelMtu' maxlength = '4'></td> </tr>";
tableHTML+="<tr><td class=labelcell>Tunnel Source</td>";
tableHTML+="<td><input class='radiocheckbox' style = 'position:relative;top:3px' type='radio' "+
" name='tunnelsource' onClick='TunnelInterfaces.cleanSelectedValue()' checked />Loopback <br />"+
"<input class='radiocheckbox' style = 'position:relative;top:3px' type='radio' "+
" name='tunnelsource' onClick='TunnelInterfaces.cleanSelectedValue()' />IP Address "+
"<input type='textbox' length='16' name='tsrcip'><br />" +
"<input class='radiocheckbox' style = 'position:relative;top:3px' type='radio' "+
" name='tunnelsource' onClick='TunnelInterfaces.cleanSelectedValue()' />Controller IP Address "+
" <br />" +
"<input class='radiocheckbox' style = 'position:relative;top:3px' type='radio' "+
" name='tunnelsource' onClick='TunnelInterfaces.cleanSelectedValue()' />VLAN "+
"<span id='vlan_help'>"+
vobj.showAutoCompleteSection("","","","");
"<span>" +
" </td> </tr>";
tableHTML+="<tr><td class=labelcell>Tunnel Destination</td>";
tableHTML+="<td><input type='textbox' name='tdestip'></td></tr>";
tableHTML +="<tr id=\"aclRow\"><td class='labelcell'>Route ACL name</td>";
tableHTML += "<td><select name='accessGroupTxt'>";
tableHTML += "<option value=''>none</option>";
var acls=new Array();
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)){
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +"?show route-access-list");
var dataNode = null;
if (xDoc != null)
dataNode =  WebUtil.parseCliTable(xDoc);
var len = dataNode[0].rows.length;
for (var i = 0;i<len;i++) {
if(dataNode[0].rows[i][0]) {
acls.push(JsspCore.trim(dataNode[0].rows[i][0]));
}
}
}
for (m = 0; m < acls.length; m++) {
tableHTML += "<option value='"+acls[m]+"' ";
tableHTML +=  ">"+acls[m]+"</option>";
}
tableHTML += "</select> in</td></tr>";
tableHTML+="<tr><td class=labelcell>Enable Heartbeats&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>";
tableHTML+="<td><input type='checkbox' name='keepalive' onclick='TunnelInterfaces.showHeartBeatConfig()'>";
tableHTML+="&nbsp;&nbsp;<a id='kaStatLink' href='javascript:void(0)' style='display:none' onclick='TunnelInterfaces.showHeartBeatStats(this,"+id+")' >Show Statistics</a></td>";
tableHTML+="</td></tr>";
tableHTML+="<tr id='ka_stats_row' style='display:none;'><td class='labelcell'></td>";
tableHTML+="<td id='ka_stats_col'></td>";
tableHTML+="</tr>";
tableHTML+="<tr id='kaInterval_area' style='display:none;'>";
tableHTML+="<td class='labelcell'>Heartbeat Interval (secs)</td>";
tableHTML+="<td><input type='textbox' value='"+this.defKaInterval+"' name='kaInterval'></td>";
tableHTML+="</tr>";
tableHTML+="<tr id='kaRetries_area' style='display:none;'>";
tableHTML+="<td class='labelcell'>Heartbeat Retries</td>";
tableHTML+="<td><input type='textbox' value='"+this.defKaRetries+"' name='kaRetries'></td>";
tableHTML+="</tr>";
tableHTML +="<tr><td colspan=2><DIV class=containerheader><H3>OSPF</H3></DIV></td></tr>";
var disabled="";
var ischecked="CHECKED";
var auth_checked = 	(this.oldospfinfo.auth_enabled)?"CHECKED":"";
md5_display = (auth_checked=="CHECKED")?"":"DISABLED";
if(this.oldospfinfo && !this.oldospfinfo.enabled) {
disabled="DISABLED";
ischecked="";
}
tableHTML +="<TR><TD class=labelcell>Enable OSPF</td><td><input id=ospf_enable type=checkbox onclick='TunnelInterfaces.onClickOspf(event)' " + ischecked + "></td></tr>"
tableHTML +="<TR><TD class=labelcell width=50%>Area Network (eg. 192.168.1.1)</td><td><input id=ospf_area type=text value='" + this.oldospfinfo.ospf_area + "' " + disabled + "></input></td></tr>";
tableHTML +="<TR><TD class=labelcell width=50%>Authentication</td><td><input type = 'checkbox' id='ospf_chk_auth' "+auth_checked+" onclick='TunnelInterfaces.onClickOspf_Auth()'/>&nbsp;<select id=ospf_auth " + md5_display + "><option value='Message-digest'>Message-digest</option></select></td></tr>";
tableHTML +="<TR><TD class=labelcell>Message-digest Key</td><td>" +
"Key [1-255]&nbsp;<input id=ospf_keyid value='"+this.oldospfinfo.ospf_keyid+"' " +md5_display+" size=4 maxlength=3 onblur='TunnelInterfaces.ClearKeypwd()'></input><br>Password&nbsp;<input id=ospf_key type=password value='" + this.oldospfinfo.ospf_key + "' " + md5_display + " onClick='TunnelInterfaces.ClearKeypwd(this)'></input></td></tr>";
tableHTML +="<TR><TD class=labelcell>Cost [1-65535]</td><td><input id=ospf_cost type=text value='" + this.oldospfinfo.ospf_cost + "' " + disabled + "></input></td></tr>";
tableHTML +="<TR><TD class=labelcell>Dead Interval [1-65535]</td><td><input id=ospf_dead type=text value='" + this.oldospfinfo.ospf_dead + "' " + disabled + "></input></td></tr>";
tableHTML +="<TR><TD class=labelcell>Hello Interval [1-65535]</td><td><input id=ospf_hello type=text value='" + this.oldospfinfo.ospf_hello + "' " + disabled + "></input></td></tr>";
tableHTML +="<TR><TD class=labelcell>Priority [0-255]</td><td><input id=ospf_prio type=text value='" + this.oldospfinfo.ospf_prio + "' " + disabled + "></input></td></tr>";
tableHTML +="<TR><TD class=labelcell>Retransmit Interval [1-65535]</td><td><input id=ospf_retransmit type=text value='" + this.oldospfinfo.ospf_retransmit + "' " + disabled + "></input></td></tr>";
tableHTML +="<TR><TD class=labelcell>Transmit Delay [1-65535]</td><td><input id=ospf_transmitdelay type=text value='" + this.oldospfinfo.ospf_transmitdelay + "' " + disabled + "></input></td></tr>";
tableHTML+="</table></div>";
var encodeId = id === null ? id : JsspCore.sgmlEntityEncode(id);
tableHTML+=WebUtil.showApplyCommandBar("&nbsp;","TunnelInterfaces.ToggleCommands(this,"+encodeId+")","TunnelInterfaces.onEdit("+encodeId+")");
tableHTML+= "</div>";
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=tableHTML;
document.getElementById("ipprotocol").onclick=function(){hidemask(vobj);};
var imgElement = document.getElementsByName("vlanTxt")[0].nextSibling.nextSibling;
imgElement.style.position = "relative";
imgElement.style.top = "3px";
var vlanArrNode = new Array();
var dr = WebUtil.executeCommand("show vlan status");
if(null != dr) {
var mr = WebUtil.parseCliTable(dr);
for(var t=0; t< mr[0].rows.length; t++){
vlanArrNode.push(mr[0].rows[t][0]);
}
}
if(document.getElementsByName('tunvlan')[0]){
WebUtil.autoComplete('tunvlan',vlanArrNode,'allowMultiple','singlestrAllowOnly');
}
if(document.getElementsByName('vlanTxt')[0]){
WebUtil.autoComplete('vlanTxt',vlanArrNode,'allowSingle','');
}
if(id!=null) {
for(n=0;n<this.iFaceData.length;n++) {
if(parseInt(id)==parseInt(this.iFaceData[n].tunnelId)) {
var obj=this.iFaceData[n];
var vm=document.getElementsByName('tmode');
if (obj.mode.substring(0,2)!="ip") {
vm[0].checked=true;
this.modeChange("l2", obj.mode);
} else {
vm[1].checked=true;
this.modeChange("l3");
}
vm=document.getElementById("ipprotocol");
if(WebUtil.validateIP(obj.ipaddr,"v6").length==0||WebUtil.validateIP(obj.destination,"v6").length==0||WebUtil.validateIP(obj.source,"v6").length==0)
vm.value="ipv6";
else vm.value="ipv4";
document.getElementById("ipprotocol").disabled=true;
if(vm.value=="ipv6")
{
document.getElementById("maskrow").style.display='none';
document.getElementById("aclRow").style.display='none';
document.getElementById("vlan_help").innerHTML = vobj.showAutoCompleteSection("","","v6","");
var vlanArrNode = new Array();
var dr = WebUtil.executeCommand("show vlan status");
if(null != dr) {
var mr = WebUtil.parseCliTable(dr);
for(var t=0; t< mr[0].rows.length; t++){
vlanArrNode.push(mr[0].rows[t][0]);
}
}
if(document.getElementsByName('vlanTxt')[0]){
WebUtil.autoComplete('vlanTxt',vlanArrNode,'allowSingle','');
}
}
var xDoc =WebUtil.execXml (WebUtil.execCommandContextXml + "?show switch ip");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting  switch ip:"+WebUtil.isError(dataNode));
return;
}
var nodev4 = dataNode.getElementsByTagName("data")[0].childNodes[0].nodeValue;
var cont_ipv4 = nodev4.substring(19);
if(cont_ipv4[cont_ipv4.length-1]=='\n')
cont_ipv4 = cont_ipv4.substring(0,cont_ipv4.length-1);
var nodev6 = dataNode.getElementsByTagName("data")[2].childNodes[0].nodeValue;
var cont_ipv6 = nodev6.substring(21);
if(cont_ipv6[cont_ipv6.length-1]=='\n')
cont_ipv6 = cont_ipv6.substring(0,cont_ipv6.length-1);
if(obj.ipaddr!='Not Configured') {
var vm=document.getElementsByName('ipaddr')[0];
vm.value=obj.ipaddr;
}
if(obj.ipmask!='Not Configured') {
var vm=document.getElementsByName('ipmask')[0];
vm.value=obj.ipmask;
}
if(obj.vlan!='Not Configured') {
var vm=document.getElementsByName('tunvlan')[0];
vm.value=obj.vlan;
}
if(obj.tunnelmtu != 'Not Configured') {
var vm = document.getElementsByName('tunnelMtu')[0];
vm.value = obj.tunnelmtu;
}
if(obj.acl != '') {
var vm = document.getElementsByName('accessGroupTxt')[0];
vm.value = obj.acl;
}
var vm=document.getElementsByName('tunnelenabled')[0];
vm.checked=!obj.shutdown;
var vm = document.getElementsByName('tunnelTrusted')[0];
vm.checked = obj.ttrusted;
if(obj.source!='Not Configured') {
if(obj.source=='loopback')
{
var vm=document.getElementsByName('tunnelsource')[0];
vm.checked=true;
}
else if(obj.source == cont_ipv6 || obj.source == cont_ipv4)
{
var vm=document.getElementsByName('tunnelsource')[2];
vm.checked=true;
}
else if (WebUtil.validateIP(obj.source,"v6").length==0 || WebUtil.validateIP(obj.source).length==0) {
var vm=document.getElementsByName('tunnelsource')[1];
vm.checked=true;
var vm=document.getElementsByName('tsrcip')[0];
vm.value=obj.source;
}
else {
var vm=document.getElementsByName('tunnelsource')[3];
vm.checked=true;
var xx=JsspCore.trim(obj.source.substring(5));
document.getElementsByName("vlanTxt")[0].value = xx;
}
}
if(obj.destination!='Not Configured') {
var vm=document.getElementsByName('tdestip')[0];
vm.value=obj.destination;
}
if(obj.kaInterval!=null) {
var vm=document.getElementsByName('keepalive')[0];
vm.checked=true;
this.showHeartBeatConfig();
vm=document.getElementById("kaStatLink");
vm.style.display="";
vm=document.getElementsByName('kaInterval')[0];
vm.value=obj.kaInterval;
}
if(obj.kaRetries!=null) {
var vm=document.getElementsByName('kaRetries')[0];
vm.value=obj.kaRetries;
}
if(obj.ospf_area!=null) {
var disabled=false;
var ischecked=true;
if(obj && !obj.enabled) {
disabled=true;
ischecked=false;
}
var area=document.getElementById('ospf_area');
area.value=obj.ospf_area;
area.disabled = disabled;
var ospfChk=document.getElementById('ospf_enable');
ospfChk.checked = ischecked;
this.oldospfinfo.enabled = true;
this.oldospfinfo.ospf_area = obj.ospf_area;
}
if(obj.ospf_keyid!=null) {
var auth_checked = (obj.auth_enabled)?true:false;
var msg_display = (auth_checked)?false:true;
var keyId=document.getElementById('ospf_keyid');
keyId.value=obj.ospf_keyid;
keyId.disabled = msg_display;
var key=document.getElementById('ospf_key');
key.value=obj.ospf_key;
key.disabled = msg_display;
var authchk =document.getElementById('ospf_chk_auth');
authchk.checked = auth_checked;
var auth =document.getElementById('ospf_auth');
auth.disabled = msg_display;
this.oldospfinfo.ospf_keyid = obj.ospf_keyid;
this.oldospfinfo.ospf_key = obj.ospf_key;
this.oldospfinfo.auth_enabled = obj.auth_enabled;
}
this.onClickOspf();
}
}
} else {
var vm=document.getElementsByName('tmode');
vm[1].checked=true;
this.modeChange("l3");
}
}
this.ClearKeypwd = function(pwd){
var ospf_keyid =document.getElementById('ospf_keyid');
var pwdelt = (pwd)?pwd:document.getElementById('ospf_key');
if (this.oldospfinfo.ospf_keyid != WebUtil.trimString(ospf_keyid.value))
pwdelt.value="";
if(pwd)
pwdelt.value="";
}
this.onClickOspf_Auth =function(){
var vm = document.getElementById('ospf_chk_auth');
var elt = document.getElementById('ospf_auth');
elt.disabled = !vm.checked;
var elt = document.getElementById('ospf_key');
elt.disabled = !vm.checked;
var elt = document.getElementById('ospf_keyid');
elt.disabled = !vm.checked;
}
this.onEdit = function(id)
{
var commands=this.getCommands(id,false);
if (commands == null)
{
return;
}
for(n=0;n<commands.length;n++) {
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
if(WebUtil.isError(dataNode).indexOf("Warning:")> -1){
TunnelInterfaces.printResult("<font color='red'>"+WebUtil.isError(dataNode)+"</font>");
return;
}
TunnelInterfaces.printResult("<font color='red'>Error configuring "+
" tunnel:"+commands[n]+":" + WebUtil.isError (dataNode)+"</font>");
return;
}
}
location='/screens/switch/config_switch_tunnels.html';
}
this.printResult = function(err)
{
var vm=WebUtil.show('result',true);
vm.innerHTML=err;
}
this.getOspfCommands = function(precommand, commands) {
var ospf_enable = document.getElementById('ospf_enable');
var ospf_key = document.getElementById('ospf_key');
var ospf_cost = document.getElementById('ospf_cost');
var ospf_dead = document.getElementById('ospf_dead');
var ospf_hello = document.getElementById('ospf_hello');
var ospf_prio = document.getElementById('ospf_prio');
var ospf_retransmit = document.getElementById('ospf_retransmit');
var ospf_transmitdelay = document.getElementById('ospf_transmitdelay');
var ospf_keyid = document.getElementById('ospf_keyid');
var ospf_chk_auth = document.getElementById('ospf_chk_auth');
var ospf_area = document.getElementById('ospf_area');
if(this.oldospfinfo.enabled != ospf_enable.checked) {
if(ospf_enable.checked) {
commands[commands.length] = precommand + " ip ospf";
} else {
commands[commands.length] = precommand + " no ip ospf";
commands[commands.length] = precommand + " no ip ospf area";
}
}
if(ospf_chk_auth.checked != this.oldospfinfo.auth_enabled){
if(ospf_chk_auth.checked) {
commands[commands.length] =  precommand + " ip ospf authentication message-digest";
}
else{
commands[commands.length] =  precommand + " no ip ospf authentication";
commands[commands.length] =  precommand + " no ip ospf message-digest-key " + ospf_keyid.value;
}
}
if(this.oldospfinfo.ospf_area != WebUtil.trimString(ospf_area.value)) {
commands[commands.length] = precommand + " ip ospf area " + ospf_area.value;
}
if(ospf_chk_auth.checked == true){
if(this.oldospfinfo.ospf_key != WebUtil.trimString(ospf_key.value) || this.oldospfinfo.ospf_keyid != WebUtil.trimString(ospf_keyid.value)) {
commands[commands.length] = precommand + " ip ospf message-digest-key "+ ospf_keyid.value+ " \"" + ospf_key.value + "\"";
}
}
if(this.oldospfinfo.ospf_cost != WebUtil.trimString(ospf_cost.value)) {
commands[commands.length] = precommand + " ip ospf cost " + ospf_cost.value;
}
if(this.oldospfinfo.ospf_dead != WebUtil.trimString(ospf_dead.value)) {
commands[commands.length] = precommand + " ip ospf dead-interval " + ospf_dead.value;
}
if(this.oldospfinfo.ospf_hello != WebUtil.trimString(ospf_hello.value)) {
commands[commands.length] = precommand + " ip ospf hello-interval " + ospf_hello.value;
}
if(this.oldospfinfo.ospf_prio != WebUtil.trimString(ospf_prio.value)) {
commands[commands.length] = precommand + " ip ospf priority " + ospf_prio.value;
}
if(this.oldospfinfo.ospf_retransmit != WebUtil.trimString(ospf_retransmit.value)) {
commands[commands.length] = precommand + " ip ospf retransmit-interval " + ospf_retransmit.value;
}
if(this.oldospfinfo.ospf_transmitdelay != WebUtil.trimString(ospf_transmitdelay.value)) {
commands[commands.length] = precommand + " ip ospf transmit-delay " + ospf_transmitdelay.value;
}
}
this.getCommands = function(id, bDisplay)
{
var  commands=new Array();
if(this.tunnelGroupAddEdit) {
var tunnelGroupName = JsspCore.sgmlEntityEncode(WebUtil.trimString(document.getElementById("tunnelgroupname").value));
var mainCommSt = false;
if(this.tunnelGroupModifySt == "new") {
if(tunnelGroupName.length < 1){
TunnelInterfaces.printResult("<font color='red'>Please enter Tunnel Group Name</font>");
return;
}
if(bDisplay){
commands[commands.length]="tunnel-group "+tunnelGroupName;
mainCommSt = true;
}else{
commands[commands.length]="tunnel-group "+"\""+tunnelGroupName+"\"";
mainCommSt = true;
}
}
var tunnelGroupMenberIdNew = WebUtil.trimString(document.getElementById("tunnelGroupMemberTxt").value).split(",");
var tunnelGroupMenberIdOld = [];
if(this.tunnelGroupMbrId){
var tunnelGroupMenberIdOld = this.tunnelGroupMbrId.split(",");
}
var tunnelGroupMenberIdToAdd    = WebUtil.getSingleArrDiff(tunnelGroupMenberIdNew,tunnelGroupMenberIdOld);
var tunnelGroupMenberIdToRemove = WebUtil.getSingleArrDiff(tunnelGroupMenberIdOld,tunnelGroupMenberIdNew);
var tunnelModeRadio = document.getElementsByName('tunnelmode');
var tunnelModeRadioVal  = "L3";
if (tunnelModeRadio[0].checked) {
tunnelModeRadioVal = "L2";
} else if(tunnelModeRadio[1].checked){
tunnelModeRadioVal = "L3";
}
if (this.tunnelGroupMode != tunnelModeRadioVal) {
if(mainCommSt == false){
commands[commands.length]="tunnel-group "+tunnelGroupName;
mainCommSt = true;
}
if(bDisplay) {
commands[commands.length]="&nbsp;&nbsp;&nbsp;mode "+tunnelModeRadioVal.toLowerCase();
} else {
commands[commands.length]="tunnel-group "+"\""+tunnelGroupName+"\" mode "+tunnelModeRadioVal.toLowerCase();
}
}
for(var i=0;i<tunnelGroupMenberIdToAdd.length;i++) {
if(Number(tunnelGroupMenberIdToAdd[i])) {
if(mainCommSt == false){
commands[commands.length]="tunnel-group "+tunnelGroupName;
mainCommSt = true;
}
if(bDisplay){
commands[commands.length]="&nbsp;&nbsp;&nbsp;tunnel "+tunnelGroupMenberIdToAdd[i];
}else{
commands[commands.length]="tunnel-group "+"\""+tunnelGroupName+"\" tunnel "+tunnelGroupMenberIdToAdd[i];
}
}else if(tunnelGroupMenberIdToAdd[i].length>0){
TunnelInterfaces.printResult("<font color='red'>Please enter Tunnel Group Member as integer</font>");
return;
}
}
for(var i=0;i<tunnelGroupMenberIdToRemove.length;i++) {
if(Number(tunnelGroupMenberIdToRemove[i])) {
if(mainCommSt == false){
commands[commands.length]="tunnel-group "+tunnelGroupName;
mainCommSt = true;
}
if(bDisplay){
commands[commands.length]="&nbsp;&nbsp;&nbsp;no tunnel "+tunnelGroupMenberIdToRemove[i];
}else{
commands[commands.length]="tunnel-group "+"\""+tunnelGroupName+"\" no tunnel "+tunnelGroupMenberIdToRemove[i];
}
}else if(tunnelGroupMenberIdToRemove[i].length>0){
TunnelInterfaces.printResult("<font color='red'>Please enter Tunnel Group Member as integer</font>");
return;
}
}
var tunnelPreeFailModeSt = document.getElementById("tunnelPreeFailMode").checked;
var st = "";
if(tunnelPreeFailModeSt) {
st = "enabled";
} else {
st = "disabled";
}
if(this.tunnelPreeFailMode != st) {
if(mainCommSt == false){
commands[commands.length]="tunnel-group "+tunnelGroupName;
mainCommSt = true;
}
if(st == "disabled"){
if(bDisplay) {
commands[commands.length]="&nbsp;&nbsp;&nbsp;no preemptive-failover";
} else {
commands[commands.length]="tunnel-group "+"\""+tunnelGroupName+"\" no preemptive-failover";
}
} else {
if(bDisplay) {
commands[commands.length]="&nbsp;&nbsp;&nbsp;preemptive-failover";
} else {
commands[commands.length]="tunnel-group "+"\""+tunnelGroupName+"\" preemptive-failover";
}
}
}
return commands;
}
var tunnelid=document.getElementsByName('tunnelid')[0].value;
var tmode=document.getElementsByName('tmode');
var ipaddr=document.getElementsByName('ipaddr')[0].value;
var ipmask=document.getElementsByName('ipmask')[0].value;
var protocol=document.getElementsByName('protocol')[0].value;
var vlan=document.getElementsByName('tunvlan')[0].value;
var tenabled=document.getElementsByName('tunnelenabled')[0].checked;
var ttrusted = document.getElementsByName('tunnelTrusted')[0].checked;
var tunnelmtu = document.getElementsByName('tunnelMtu')[0].value;
var vm   = document.getElementsByName('accessGroupTxt')[0];
var acl = vm.options[vm.selectedIndex].value;
var tdestip=document.getElementsByName('tdestip')[0].value;
var iska=document.getElementsByName('keepalive')[0].checked;
var vm=document.getElementsByName('kaInterval')[0];
var kaInterval=(iska)?vm.value:null;
var vm = document.getElementsByName('kaRetries')[0];
var kaRetries=(iska)?vm.value:null;
TunnelInterfaces.printResult("");
var tunnelSource = document.getElementsByName("tunnelsource");
var tsource=0;
var tsrcip=document.getElementsByName("tsrcip")[0].value;
var tvlan=document.getElementsByName("vlanTxt")[0].value;
var ipver=document.getElementById("ipprotocol").value;
var ver= (ipver=="ipv4")?"":"v6";
var prefix= (ver=="")?"":"ipv6";
var mask= (ver=="")?" "+ipmask:"";
while(tsource < tunnelSource.length && !tunnelSource[tsource].checked)
tsource++;
if(isNaN(parseInt(tunnelid))) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid tunnel "+
"ID. Valid Tunnel IDs are between 1 and 16777215</font>");
return;
}
if((parseInt(tunnelid)<1)||(parseInt(tunnelid)>16777215)) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid tunnel "+
"ID. Valid Tunnel IDs are between 1 and 16777215</font>");
return;
}
if (kaInterval!=null && kaRetries!=null) {
if (kaInterval.length>0 || kaRetries.length>0) {
var num=parseInt(kaInterval);
if (num!=kaInterval || num>this.maxKaInterval || num < this.minKaInterval ) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid Heartbeat Interval value between "+this.minKaInterval+" and "+ this.maxKaInterval+"</font>");
return;
}
var num=parseInt(kaRetries);
if (num!=kaRetries || num>this.maxKaRetries || num <this.minKaRetries) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid Heartbeat Retries value between "+this.minKaRetries+" and "+ this.maxKaRetries+"</font>");
return;
}
}
}
var modecmd="interface tunnel "+tunnelid;
if(ipaddr.length>0) {
if(WebUtil.validateIP(ipaddr,ver).length>0) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid IP Address"+
"</font>");
return;
}
if(ver=="v6")
{
if(validateIPv6ll(ipaddr).length>0){
TunnelInterfaces.printResult("<font color='red'>IPv6 Address shouldn't be local"+
"</font>");
return;
}
}
if(WebUtil.validateIP(ipaddr,ver).length>0){
if(ipmask.length==0) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid Mask"+
"</font>");
return;
}
if(WebUtil.validateMask(ipmask).length>0) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid Mask"+
"</font>");
return;
}
}
}
if (protocol!=null && protocol.length>0) {
var num=parseInt(protocol);
if(num!=protocol || num>65535 || num<0) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid protocol number (0-65535)"+
"</font>");
return;
}
}
if (tunnelmtu!=null && tunnelmtu.length>0) {
var build_type = WebUtil.getBuildType(WebUtil.getSwitchModel());
if(build_type == "porfidio")
var maxRange = 9216;
else
var maxRange = 1500;
if ((tunnelmtu.match(/[^0-9]/)) || (tunnelmtu<1024) || (tunnelmtu>maxRange)) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid Tunnel MTU. Valid Tunnel MTU is between 1024 and "+maxRange+"."+
"</font>");
return;
}
}
if (vlan!=null && vlan.length>0) {
if (vlan.match(/[^0-9,-]/)) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid VLANs string"+
"</font>");
return;
}
var vlans = vlan.match(/[0-9]+/g);
for (var i=0; i<vlans.length; i++) {
var num=parseInt(vlans[i]);
if(num>4095 || num<0) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid VLAN (1-4094)"+
"</font>");
return;
}
}
}
if (tvlan!=null && tvlan.length>0) {
var num=parseInt(tvlan);
if(num!=tvlan || num>4095 || num<0) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid tunnel source VLAN (1-4094)"+
"</font>");
return;
}
}
if(ver=="v6" && tsource==1 && tsrcip==tdestip){
TunnelInterfaces.printResult("<font color='red'>tunnel source and destination IPv6 addresses can't be the same</font>");
return;
}
if(tdestip.length>0) {
if(WebUtil.validateIP(tdestip,ver).length>0) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid "+
" Destination IP Address</font>");
return;
}
}
if(ver=="v6")
{
if(validateIPv6ll(tdestip).length>0){
TunnelInterfaces.printResult("<font color='red'>IPv6 Destination Address shouldn't be local"+
"</font>");
return;
}
}
if(tsource==1) {
if(tsrcip.length==0) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid "+
" Source IP Address</font>");
return;
}
if(WebUtil.validateIP(tsrcip,ver).length>0) {
TunnelInterfaces.printResult("<font color='red'>Enter a valid "+
" Source IP Address</font>");
return;
}
}
else if(tsource==3) {
if(tvlan=='') {
TunnelInterfaces.printResult("<font color='red'>Choose a Source"+
" VLAN</font>");
return;
}
}
if(ver=="v6")
{
if(tsource==1)
if(validateIPv6ll(tsrcip).length>0){
TunnelInterfaces.printResult("<font color='red'>IPv6 source Address shouldn't be local"+
"</font>");
return;
}
}
var ospfints = ['ospf_cost', 1, 65535, 'Cost',
'ospf_dead', 1, 65535, 'Dead Interval',
'ospf_hello', 1, 65535, 'Hello Interval',
'ospf_prio', 0, 255, 'Priority',
'ospf_retransmit', 1, 65535, 'Retransmit Interval',
'ospf_transmitdelay', 1, 65535, 'Transmit Delay'];
var ospf_enabled = document.getElementById('ospf_enable');
var ospf_area = document.getElementById('ospf_area');
var ospf_auth_enabled = document.getElementById('ospf_chk_auth');
var ospf_key_pwd = document.getElementById('ospf_key');
var ospf_key_id = document.getElementById('ospf_keyid');
if(WebUtil.validateIP(ospf_area.value, "v4", true).length>0 && ospf_enabled.checked) {
TunnelInterfaces.printResult("<font color='red'>Invalid value for Area network</font>");
return;
}
if(ospf_enabled.checked && ospf_auth_enabled.checked && isNaN(ospf_key_id.value)) {
TunnelInterfaces.printResult("<font color='red'>Invalid value for Key</font>");
return;
}
if (ospf_enabled.checked && ospf_auth_enabled.checked && WebUtil.trimString(ospf_key_pwd.value).length == 0){
TunnelInterfaces.printResult("<font color='red'>Please enter a valid key password</font>");
return;
}
for(var i=0;i<ospfints.length;i+=4) {
var obj = document.getElementById(ospfints[i]);
if(isNaN(obj.value) || parseInt(obj.value) < ospfints[i+1] || parseInt(obj.value) > ospfints[i+2]) {
TunnelInterfaces.printResult("<font color='red'>Please enter a valid OSPF " + ospfints[i+3] + "</font>");
return;
}
}
if(id==null) {
commands[commands.length]=modecmd;
var mode = (tmode[0].checked)?protocol:"ip"+ ver ;
if(bDisplay)
commands[commands.length]="&nbsp;tunnel mode gre "+mode;
else
commands[commands.length]=modecmd+" tunnel mode gre "+mode;
if(tenabled) {
if(bDisplay)
commands[commands.length]="&nbsp;no shutdown";
else
commands[commands.length]=modecmd+" no shutdown";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;shutdown";
else
commands[commands.length]=modecmd+" shutdown";
}
if(ttrusted) {
if(bDisplay) {
commands[commands.length]="&nbsp;trusted";
} else {
commands[commands.length]=modecmd+" trusted";
}
}
if(ipaddr.length>0) {
if(bDisplay)
commands[commands.length]="&nbsp;ip"+	ver	+ " address "+ "\""+ipaddr+"\"" + mask;
else
commands[commands.length]=modecmd+" ip" + ver + " address "+
"\""+ipaddr+"\""+mask;
}
if(tunnelmtu.length>0) {
if(bDisplay) {
commands[commands.length]="&nbsp;mtu "+tunnelmtu;
}
else {
commands[commands.length]=modecmd+" mtu " +tunnelmtu;
}
}
if(tsource==0)
{
if(bDisplay)
commands[commands.length]="&nbsp;tunnel source "+ prefix + " loopback";
else
commands[commands.length]=modecmd+" tunnel source "+prefix +
" loopback";
}
else if(tsource==1) {
if(bDisplay)
commands[commands.length]="&nbsp;tunnel source "+ prefix + " " + tsrcip;
else
commands[commands.length]=modecmd+" tunnel source "+ prefix + " " +
tsrcip;
}
else if(tsource==2) {
if(bDisplay)
commands[commands.length]="&nbsp;tunnel source "+ prefix + " " + "controller-ip " ;
else
commands[commands.length]=modecmd+" tunnel source "+ prefix + " " + "controller-ip "
;
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;tunnel source "+ prefix + " vlan \""+tvlan+"\"";
else
commands[commands.length]=modecmd+
" tunnel source "+ prefix + " vlan \""+tvlan+"\"";
}
if (vlan!=null && vlan.length>0) {
if(bDisplay)
commands[commands.length]="&nbsp;tunnel vlan \""+vlan+"\"";
else
commands[commands.length]=modecmd+
" tunnel vlan \""+vlan+"\"";
}
if(tdestip.length>0) {
if(bDisplay)
commands[commands.length]="&nbsp;tunnel destination "+ prefix +" "+ "\""+tdestip+"\"";
else
commands[commands.length]=modecmd+
" tunnel destination "+ prefix +" "+ "\""+tdestip+"\"";
}
if (iska) {
if(bDisplay)
commands[commands.length]="&nbsp;tunnel keepalive "+kaInterval+" " + kaRetries;
else
commands[commands.length]=modecmd+"$"+modecmd+" tunnel keepalive "+kaInterval+" " + kaRetries;
}
if(obj.acl != acl && acl!=="") {
if(bDisplay) {
commands[commands.length] = "&nbsp;ip  access-group \"" + acl+"\" in";
} else {
commands[commands.length] = modecmd+" ip  access-group \"" + acl+"\" in";
}
}
if(bDisplay)
commands[commands.length]="!";
this.getOspfCommands(modecmd, commands);
}
else {
for(n=0;n<this.iFaceData.length;n++) {
if(parseInt(id)==parseInt(this.iFaceData[n].tunnelId)) {
var obj=this.iFaceData[n];
var mode = (tmode[0].checked)?protocol:("ip"+ ver) ;
commands[commands.length]=modecmd;
if((ipaddr.length>0) &&((obj.ipaddr!=ipaddr)||
(obj.ipmask!=ipmask))) {
var l2cmd=null;
var l3cmd=null;
if (obj.ipaddr!=ipaddr){
if(bDisplay)
l3cmd="&nbsp;ip"+ver+ " address "+ipaddr+ mask;
else
l3cmd=modecmd+" ip" + ver + " address "+
ipaddr+mask;
}}
if ((ipaddr.length==0) && obj.ipaddr!="Not Configured") {
if(bDisplay)
l3cmd="&nbsp;no ip" + ver+" address";
else
l3cmd=modecmd+" no ip" + ver+" address";
}
if((vlan.length>0) && (obj.vlan!=vlan)) {
if(bDisplay)
l2cmd="&nbsp;tunnel vlan \""+vlan + "\"";
else
l2cmd=modecmd+" tunnel vlan "+ vlan;
} else if ((vlan.length==0) && obj.vlan!="Not Configured"){
if(bDisplay)
l2cmd="&nbsp;no tunnel vlan \""+obj.vlan + "\"";
else
l2cmd=modecmd+" no tunnel vlan "+ obj.vlan;
}
var modeChanged=null;
if(tmode[0].checked && (obj.mode.substring(0,2)=="ip"|| protocol!=obj.mode)) {
modeChanged = protocol;
}
if(tmode[1].checked && obj.mode.substring(0,2)!="ip") {
modeChanged = "ip"+ver;
}
if (iska) {
if ((kaInterval!=obj.kaInterval || kaRetries != obj.kaRetries)) {
if(bDisplay)
commands[commands.length]="&nbsp;tunnel keepalive "+kaInterval+" " + kaRetries;
else
commands[commands.length]=modecmd+"$"+modecmd+" tunnel keepalive "+kaInterval+" " + kaRetries;
}
} else {
if (obj.kaInterval != null || obj.kaRetries != null) {
if(bDisplay)
commands[commands.length]="&nbsp;no tunnel keepalive";
else
commands[commands.length]=modecmd+"$"+modecmd+" no tunnel keepalive";
}
}
if (modeChanged!=null) {
if (modeChanged.substring(0,2)=="ip") {
if (l2cmd!=null)
commands[commands.length]=l2cmd;
} else {
if (l3cmd!=null)
commands[commands.length]=l3cmd;
}
if(bDisplay)
commands[commands.length]="&nbsp;tunnel mode gre "+modeChanged;
else
commands[commands.length]=modecmd+"$"+modecmd+" tunnel mode gre "+modeChanged;
if (modeChanged.substring(0,2)=="ip") {
if (l3cmd!=null)
commands[commands.length]=l3cmd;
} else {
if (l2cmd!=null)
commands[commands.length]=l2cmd;
}
} else {
if (l2cmd!=null)
commands[commands.length]=l2cmd;
if (l3cmd!=null)
commands[commands.length]=l3cmd;
}
if(tenabled && obj.shutdown) {
if(bDisplay)
commands[commands.length]="&nbsp;no shutdown";
else
commands[commands.length]=modecmd+" no shutdown";
}
else if(!tenabled && !obj.shutdown) {
if(bDisplay)
commands[commands.length]="&nbsp;shutdown";
else
commands[commands.length]=modecmd+" shutdown";
}
if(ttrusted && !obj.ttrusted) {
if(bDisplay) {
commands[commands.length]="&nbsp;trusted";
}	else {
commands[commands.length]=modecmd+" trusted";
}
} else if(!ttrusted && obj.ttrusted) {
if(bDisplay) {
commands[commands.length]="&nbsp;no trusted";
}	else {
commands[commands.length]=modecmd+" no trusted";
}
}
if(obj.tunnelmtu != tunnelmtu) {
if (tunnelmtu.length == 0) {
if(bDisplay) {
commands[commands.length] = "&nbsp;no mtu " ;
} else {
commands[commands.length] = modecmd+" no mtu ";
}
} else {
if(bDisplay) {
commands[commands.length] = "&nbsp;mtu " + tunnelmtu;
} else {
commands[commands.length] = modecmd+" mtu " + tunnelmtu;
}
}
}
if(obj.acl != acl) {
if (obj.acl && acl.length == 0) {
if(bDisplay) {
commands[commands.length] = "&nbsp;no ip access-group  \"" + obj.acl+"\" in" ;
} else {
commands[commands.length] = modecmd+" no ip access-group  \"" + obj.acl+"\" in";
}
} else if(acl) {
if(bDisplay) {
commands[commands.length] = "&nbsp;ip  access-group \"" + acl+"\" in";
} else {
commands[commands.length] = modecmd+" ip  access-group \"" + acl+"\" in";
}
}
}
var tv='';
if(tsource==0)
tv='loopback';
else if(tsource==1)
tv=tsrcip;
else if(tsource==2)
tv="controller-ip"
else
tv="vlan "+tvlan;
var cmd = " tunnel ";
cmd += "source ";
if (ver!="")
cmd+=" ipv6 "
if(tv!=obj.source) {
if(bDisplay) {
commands[commands.length]="&nbsp;"+cmd+tv;
}
else
commands[commands.length]=modecmd+cmd+
tv;
}
if(tdestip!=obj.destination && obj.destination!="Not Configured")
if(tdestip=="")
{
if(bDisplay)
commands[commands.length]="&nbsp;no tunnel destination "+prefix;
else
commands[commands.length]=modecmd+" no tunnel "+
"destination "+prefix;
}
if(tdestip!=obj.destination && tdestip != "") {
if(bDisplay)
commands[commands.length]="&nbsp;tunnel destination "+prefix+" "+tdestip;
else
commands[commands.length]=modecmd+" tunnel "+
"destination "+prefix+" "+tdestip;
}
if (commands.length==1) {
commands.length=0;
} else {
if(bDisplay)
commands[commands.length]="!";
}
}
}
this.getOspfCommands(modecmd, commands);
}
return commands;
}
this.ToggleCommands = function(srcElt,id) {
document.getElementById("result").innerHTML = "&nbsp;";
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = this.getCommands (id,true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
if (commands.length > 0) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
} else {
text += WebUtil.noChangeMsg;
}
}
cmdtext.innerHTML = text;
}
}
this.deleteTunnel = function(id)
{
if(confirm("Are you sure you want to delete the tunnel "+id+"?"))
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?"+
"no interface tunnel "+id);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert("Error deleting tunnel "+WebUtil.isError(dataNode));
}
TunnelInterfaces.display();
}
}
}
this.validateIPv6ll=function(ipv6lladd1)
{
var baseStr = ipv6lladd1.substring(0, 4)
var reg = /^fe[8-9a-bA-B][0-9a-bA-B]$/;
if(reg.test(baseStr) == false) {
var clrs="red"
var flag="";
}
else
var flag="valid IPv6 link local address";
return flag;
}
this.hidemask=function(obj)
{
if  (document.getElementById("ipprotocol").value=="ipv6"){
document.getElementById("maskrow").style.display='none';
document.getElementById("aclRow").style.display='none';
if(obj!=null){
document.getElementById("vlan_help").innerHTML = obj.showAutoCompleteSection("","","v6","");
var vlanArrNode = new Array();
var dr = WebUtil.executeCommand("show vlan status");
if(null != dr) {
var mr = WebUtil.parseCliTable(dr);
for(var t=0; t< mr[0].rows.length; t++){
vlanArrNode.push(mr[0].rows[t][0]);
}
}
if(document.getElementsByName('vlanTxt')[0]){
WebUtil.autoComplete('vlanTxt',vlanArrNode,'allowSingle','');
}
}
}
else{
document.getElementById("maskrow").style.display="";
document.getElementById("aclRow").style.display='';
if(obj!=null){
document.getElementById("vlan_help").innerHTML = obj.showAutoCompleteSection("","","","");
var vlanArrNode = new Array();
var dr = WebUtil.executeCommand("show vlan status");
if(null != dr) {
var mr = WebUtil.parseCliTable(dr);
for(var t=0; t< mr[0].rows.length; t++){
vlanArrNode.push(mr[0].rows[t][0]);
}
}
if(document.getElementsByName('vlanTxt')[0]){
WebUtil.autoComplete('vlanTxt',vlanArrNode,'allowSingle','');
}
}
}
}
TunnelInterfaces = new TunnelInterfaces();
