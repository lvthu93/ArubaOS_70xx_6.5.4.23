var grpGlobalArr = [];
var newGrp = [];
var rnpGrpArr = [];
var selectedGroup = "";
var confTunnelId = [];
var sptArr = [];
var mmsArr = [];
var portArrd = [];
var controllerIPVlanArr = [];
var snmpValArr = [];
var updateRNP =function(){}
var allIpRoutArr  = [];
var allIpRoutArr2  = [];
var	a = [];
var existingClone = false;
var ospfRouter = [];
updateRNP.prototype = {
getRecordIdx : function(key,val,tagname,nd) {
var node = (nd != null) ? nd : SDModel.workflowNode;
var rootNode = node.getElementsByTagName(tagname)[0];
if(rootNode ==null) return -1;
var rowNodes = WebUtil.getChildNodes(rootNode);
for(var i=0;i<rowNodes.length;i++) {
var currnv = SDModel.getRowDataValueNode(rowNodes[i]);
if(currnv[key] == val)
return i;
}
return -1;
},
toObject : function(arr){
var rv = {};
for (var i = 0; i < arr.length; ++i)
if (arr[i] !== undefined)
rv[arr[i]] = arr[i];
return rv;
},
assoArrtoObject : function(_Array){
var _Object = new Object();
for(var key in _Array){
_Object[key] = _Array[key];
}
return _Object;
},
toArray : function(_Object){
var _Array = new Array();
for(var name in _Object){
_Array[name] = _Object[name];
}
return _Array;
},
associativeArrDifferences : function(obj1, obj2){
var result = "";
$.each(obj1, function (key, value) {
if (!obj2.hasOwnProperty(key) || obj2[key] !== obj1[key]) {
result = value;
}
});
return result;
},
getConsecutiveArrayElement : function(array){
var result = [], temp = [], difference;
for (var i = 0; i < array.length; i += 1) {
if (difference !== (array[i] - i)) {
if (difference !== undefined) {
result.push(temp);
temp = [];
}
difference = array[i] - i;
}
temp.push(array[i]);
}
if (temp.length) {
result.push(temp);
}
return result;
},
arr_diff : function(a1, a2)
{
var a=[], diff=[];
for(var i=0;i<a1.length;i++)
a[a1[i]]=true;
for(var i=0;i<a2.length;i++)
if(a[a2[i]]) delete a[a2[i]];
else a[a2[i]]=true;
for(var k in a)
diff.push(k);
return diff;
},
updateRnpData : function(){
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?show remote-node-profile");
var dataNode = null;
if (rnpResult != null){
dataNode = WebUtil.getResult (rnpResult);
}
if (WebUtil.isError (dataNode)) {
return;
}
if(dataNode == null)
{
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++) {
var grpname = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
rnpGrpArr.push(grpname);
}
updateRemoteNodeProf.getRnpGroup(rnpGrpArr);
},
getRnpGroup: function(grpsName){
for(var r=0;r<rnpGrpArr.length;r++){
var cmd = "show remote-node-profile "+grpsName[r];
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(dataNode == null)
{
return;
}
var node = dataNode.getElementsByTagName("data");
var model = "";
for(var n=0;n<node.length;n++) {
if(node[n].childNodes[0].nodeValue.match('model')){
model = $.trim(node[n].childNodes[0].nodeValue).split(" ")[1];
break;
}
}
var rnpGrpDataNode = SetupWizard.getDataNode('rnp_basic_info');
var rnpGrpDataNodeArr     = [];
var rngroupname = grpsName[r];
rnpGrpDataNodeArr['rngroupname'] = rngroupname;
rnpGrpDataNodeArr['rngroupmodel'] = model;
SetupWizard.setRowDataValue(-1, "rnp_basic_info", rnpGrpDataNodeArr);
var rnpGrp_existing_data_row = WebUtil.getChildNodes(rnpGrpDataNode);
for(var f=0;f<rnpGrp_existing_data_row.length;f++){
rnpGrp_existing_data_row[f].removeAttribute("flag");
}
}
},
updateDataModel: function(grpName,model){
var rnpGrpDataNodeMms = SetupWizard.getDataNode('mobilty_Manger_Servers');
var DataNodeLenMms = WebUtil.getChildNodes(rnpGrpDataNodeMms).length;
if(DataNodeLenMms>0){
SDModel.removeChildNodes(rnpGrpDataNodeMms);
}
var rnpGrpDataNodeMu = SetupWizard.getDataNode('mgmtUsers');
var DataNodeLenMmu = WebUtil.getChildNodes(rnpGrpDataNodeMu).length;
if(DataNodeLenMmu>0){
SDModel.removeChildNodes(rnpGrpDataNodeMu);
}
var rnpGrpDataNodeNetworking = SetupWizard.getDataNode('rnp_networking_vlanspool');
var DataNodeNetworkingLen = WebUtil.getChildNodes(rnpGrpDataNodeNetworking).length;
if(DataNodeNetworkingLen>0){
SDModel.removeChildNodes(rnpGrpDataNodeNetworking);
}
var rnpGrpDataNodeSnmp = SetupWizard.getDataNode('rnp_snmp_trapreceiver');
var DataNodeSnmpLen = WebUtil.getChildNodes(rnpGrpDataNodeSnmp).length;
if(DataNodeSnmpLen>0){
SDModel.removeChildNodes(rnpGrpDataNodeSnmp);
}
var rnpGrpDataNodeSnmpUser = SetupWizard.getDataNode('rnp_snmp_user');
var DataNodeSnmUserpLen = WebUtil.getChildNodes(rnpGrpDataNodeSnmpUser).length;
if(DataNodeSnmUserpLen>0){
SDModel.removeChildNodes(rnpGrpDataNodeSnmpUser);
}
var rnpospfDataNode = SetupWizard.getDataNode('dhcp_ospf');
var DataNodeOspfLen = WebUtil.getChildNodes(rnpospfDataNode).length;
if(DataNodeOspfLen>0){
SDModel.removeChildNodes(rnpospfDataNode);
}
var rnpGrpDataNodeNetworkingVlanids = SetupWizard.getDataNode('rnp_networking_vlansid');
var DataNodeNetworkingVlansLen = WebUtil.getChildNodes(rnpGrpDataNodeNetworkingVlanids).length;
if(DataNodeNetworkingVlansLen>0){
SDModel.removeChildNodes(rnpGrpDataNodeNetworkingVlanids);
}
var rnpGrpDataNodeRut = SetupWizard.getDataNode('ip_route');
var DataNodeLenRut = WebUtil.getChildNodes(rnpGrpDataNodeRut).length;
if(DataNodeLenRut>0){
SDModel.removeChildNodes(rnpGrpDataNodeRut);
}
var rnpGrpDataNode_dhcp_pools = SetupWizard.getDataNode('dhcp_pools');
var DataNodeLen_rnpGrpDataNode_dhcp_pools = WebUtil.getChildNodes(rnpGrpDataNode_dhcp_pools).length;
if(DataNodeLen_rnpGrpDataNode_dhcp_pools>0){
SDModel.removeChildNodes(rnpGrpDataNode_dhcp_pools);
}
var rnpGrpDataNode_tunnel = SetupWizard.getDataNode('rnp_networking_tunnel');
var DataNodeLen_rnpGrpDataNode_tunnel = WebUtil.getChildNodes(rnpGrpDataNode_tunnel).length;
if(DataNodeLen_rnpGrpDataNode_tunnel>0){
SDModel.removeChildNodes(rnpGrpDataNode_tunnel);
}
var rnpGrpDataNodePort = SetupWizard.getDataNode('geports');
var DataNodePortLen = WebUtil.getChildNodes(rnpGrpDataNodePort).length;
if(DataNodePortLen>0){
SDModel.removeChildNodes(rnpGrpDataNodePort);
}
if(SetupWizard.getDataNode('spanningTree').firstChild)
SetupWizard.getDataNode('spanningTree').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('rnmode').firstChild)
SetupWizard.getDataNode('rnmode').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('forward_time').firstChild)
SetupWizard.getDataNode('forward_time').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('hello_time').firstChild)
SetupWizard.getDataNode('hello_time').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('maxage').firstChild)
SetupWizard.getDataNode('maxage').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('priority').firstChild)
SetupWizard.getDataNode('priority').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('forward_time_del').firstChild)
SetupWizard.getDataNode('forward_time_del').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('hello_time_del').firstChild)
SetupWizard.getDataNode('hello_time_del').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('maxage_del').firstChild)
SetupWizard.getDataNode('maxage_del').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('priority_del').firstChild)
SetupWizard.getDataNode('priority_del').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('domain_name_server').firstChild)
SetupWizard.getDataNode('domain_name_server').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('controller_ip').firstChild)
SetupWizard.getDataNode('controller_ip').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('snmpCommunityStr').firstChild)
SetupWizard.getDataNode('snmpCommunityStr').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('snmpenabletrap').firstChild)
SetupWizard.getDataNode('snmpenabletrap').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('router_id').firstChild)
SetupWizard.getDataNode('router_id').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('router_vlan').firstChild)
SetupWizard.getDataNode('router_vlan').firstChild.nodeValue = "";
if(SetupWizard.getDataNode('router_status').firstChild)
SetupWizard.getDataNode('router_status').firstChild.nodeValue = "";
if(existingClone && grpName.match("Copy-of-")){
grpName = grpName.split("Copy-of-")[1];
}
var cmd = "show remote-node-profile "+grpName;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(dataNode == null)
{
return;
}
var node = dataNode.getElementsByTagName("data");
var dhcpRangeArryData = [];
var portDataArr = [];
var tunnelDataArr = [];
var spanningTreeDataArr = [];
var portSts = false;
if(existingClone){
SetupWizard.setDataValue("group_o", "Copy-of-"+grpName);
}else{
SetupWizard.setDataValue("group_o", grpName);
SetupWizard.getDataNode("group_o").removeAttribute('flag');
}
portArrd = [];
sptArr	= [];
controllerIPVlanArr	 = [];
ospfRouter = [];
snmpValArr = [];
allIpRoutArr2 = [];
a = [];
allIpRoutArr = [];
var start = false;
var vlanIdArr = {};
var onlyVlanIds = [];
var associatedAllVlanIds = [];
for(var n=0;n<node.length;n++) {
if(node[n].childNodes[0].nodeValue.match('mobility-manager')){
var mmsStr = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var reIp 			= /mobility-manager(?=\s)(.+?)(?=\s)/;
var re_user_pass 	= /user\s(.+?)(?=\s)(.+?)(?=\s)/;
var re_interval 	= /interval(?=\s)(.+?)(?=\s)/;
var re_retrycount 	= /retrycount(?=\s)(.+?)(?=\s)/;
var re_rtls 		= /rtls(?=\s)(.+?)(?=\s)/;
var re_udp_port 	= /udp-port(?=\s)(.+?)(?=\s)/;
var MMS_host 		= $.trim(mmsStr.match(new RegExp(reIp))[1]);
var MMS_username 	= $.trim(mmsStr.match(new RegExp(re_user_pass))[1]);
var MMS_snmppass 	= $.trim(mmsStr.match(new RegExp(re_user_pass))[2]);
var MMS_port 		= mmsStr.match(new RegExp(re_udp_port))!= null ? $.trim(mmsStr.match(new RegExp(re_udp_port))[1]) : "";
var MMS_interval 	= mmsStr.match(new RegExp(re_interval)) != null ? $.trim(mmsStr.match(new RegExp(re_interval))[1]) : "";
var MMS_retry 		= mmsStr.match(new RegExp(re_retrycount)) != null ? $.trim(mmsStr.match(new RegExp(re_retrycount))[1]) : "";
var MMS_rtlsport 	= mmsStr.match(new RegExp(re_rtls)) != null ? $.trim(mmsStr.match(new RegExp(re_rtls))[1]) : "";
var rnpGrpDataNodeArrMms = [];
rnpGrpDataNodeArrMms['group'] = grpName;
rnpGrpDataNodeArrMms['host'] = MMS_host;
rnpGrpDataNodeArrMms['username'] = MMS_username;
rnpGrpDataNodeArrMms['port'] = MMS_port;
rnpGrpDataNodeArrMms['interval'] = MMS_interval;
rnpGrpDataNodeArrMms['retry'] = MMS_retry;
rnpGrpDataNodeArrMms['rtlsport'] = MMS_rtlsport;
rnpGrpDataNodeArrMms['snmppass'] = MMS_snmppass;
SetupWizard.setRowDataValue(-1, "mobilty_Manger_Servers", rnpGrpDataNodeArrMms);
var rnpGrp_existing_data_row_mms = WebUtil.getChildNodes(rnpGrpDataNodeMms);
for(var f=0;f<rnpGrp_existing_data_row_mms.length;f++){
rnpGrp_existing_data_row_mms[f].removeAttribute("flag");
}
mmsArr = rnpGrpDataNodeArrMms;
}
if(node[n].childNodes[0].nodeValue.match('mgmt-user')){
var muStr = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var mu 			= /mgmt-user\s(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)/;
var MMu_user 	= $.trim(muStr.match(new RegExp(mu))[1]);
var MMS_pass 	= $.trim(muStr.match(new RegExp(mu))[3]);
var MMS_role 	= $.trim(muStr.match(new RegExp(mu))[2]);
var rnpGrpDataNodeArrMu = [];
rnpGrpDataNodeArrMu['group'] = grpName;
rnpGrpDataNodeArrMu['user'] = MMu_user;
rnpGrpDataNodeArrMu['passwd'] = MMS_pass;
rnpGrpDataNodeArrMu['role'] = MMS_role;
if(existingClone){
rnpGrpDataNodeArrMu['group'] = 'Copy-of-'+grpName;
SetupWizard.setRowDataValue(-1, "mgmtUsers", rnpGrpDataNodeArrMu);
}else{
SetupWizard.setRowDataValue(-1, "mgmtUsers", rnpGrpDataNodeArrMu);
var rnpGrp_existing_data_row_mu = WebUtil.getChildNodes(rnpGrpDataNodeMu);
for(var u=0;u<rnpGrp_existing_data_row_mu.length;u++){
rnpGrp_existing_data_row_mu[u].removeAttribute("flag");
}
}
}
if(node[n].childNodes[0].nodeValue.match('snmp-server community')){
var snmpCmmStr = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var communityStr = $.trim(snmpCmmStr.split(' ')[2]);
if(existingClone){
SetupWizard.setDataValue("snmpCommunityStr",communityStr);
}else{
SetupWizard.setDataValue("snmpCommunityStr",communityStr);
SetupWizard.getDataNode("snmpCommunityStr").removeAttribute('flag');
snmpValArr['snmpCmmStr'] = communityStr;
}
}
if(node[n].childNodes[0].nodeValue.match('snmp-server enable')){
var snmpTrapStr = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var trapEnable = $.trim(snmpTrapStr.split(' ')[2])!= "" ? true :false;
if(existingClone){
SetupWizard.setDataValue("snmpenabletrap",trapEnable);
}else{
SetupWizard.setDataValue("snmpenabletrap",trapEnable);
SetupWizard.getDataNode("snmpenabletrap").removeAttribute('flag');
snmpValArr['snmpEnableTrap'] = trapEnable;
}
}
if(node[n].childNodes[0].nodeValue.match('snmp-server host')){
var snmpStr = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var hostRegExp = /host(?=\s)(.+?)(?=\s)/;
var snmpHost = $.trim(snmpStr.match(new RegExp(hostRegExp))[1]);
var securityRegExp = /version\s(.+?)(?=\s)(.+?)(?=\s)/;
var snmp_securityStr 	= $.trim(snmpStr.match(new RegExp(securityRegExp))[2]);
var snmp_version 	= $.trim(snmpStr.match(new RegExp(securityRegExp))[1]);
var udpPortRegExp = /udp-port(?=\s)(.+?)(?=\s)/;
var snmpport = snmpStr.match(new RegExp(udpPortRegExp)) != null ? $.trim(snmpStr.match(new RegExp(udpPortRegExp))[1]) : "";
var intervalRegExp = /interval(?=\s)(.+?)(?=\s)/;
var snmpInterval = snmpStr.match(new RegExp(intervalRegExp)) != null ? $.trim(snmpStr.match(new RegExp(intervalRegExp))[1]) : "";
var retrycountRegExp = /retrycount(?=\s)(.+?)(?=\s)/;
var snmpRetrycount = snmpStr.match(new RegExp(retrycountRegExp)) != null ? $.trim(snmpStr.match(new RegExp(retrycountRegExp))[1]) : "";
var engineidRegExp = /engine-id(?=\s)(.+?)(?=\s)/;
var snmpengineid = snmpStr.match(new RegExp(engineidRegExp)) != null ? $.trim(snmpStr.match(new RegExp(engineidRegExp))[1]) : "";
var typeRegExp = /inform(?=\s)(.+?)/;
var snmpType = snmpStr.match(new RegExp(typeRegExp)) != null ? $.trim(snmpStr.match(new RegExp(typeRegExp))[0]) : "";
var rnpSnmpDataNodeArrMu = [];
rnpSnmpDataNodeArrMu['group'] = grpName;
rnpSnmpDataNodeArrMu['host'] = snmpHost;
rnpSnmpDataNodeArrMu['version'] = snmp_version;
rnpSnmpDataNodeArrMu['securitystr'] = snmp_securityStr;
rnpSnmpDataNodeArrMu['interval'] = snmpInterval;
rnpSnmpDataNodeArrMu['retrycount'] = snmpRetrycount;
rnpSnmpDataNodeArrMu['udpport'] = snmpport;
rnpSnmpDataNodeArrMu['engineid'] = snmpengineid;
rnpSnmpDataNodeArrMu['type'] = snmpType;
if(existingClone){
rnpSnmpDataNodeArrMu['group'] = 'Copy-of-'+grpName;
SetupWizard.setRowDataValue(-1, "rnp_snmp_trapreceiver", rnpSnmpDataNodeArrMu);
}else{
SetupWizard.setRowDataValue(-1, "rnp_snmp_trapreceiver", rnpSnmpDataNodeArrMu);
var rnpSnmp_existing_data_row = WebUtil.getChildNodes(rnpGrpDataNodeSnmp);
for(var s=0;s<rnpSnmp_existing_data_row.length;s++){
rnpSnmp_existing_data_row[s].removeAttribute("flag");
}
}
}
if(node[n].childNodes[0].nodeValue.match('snmp-server user')){
var snmpUserst = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var snmpUser = $.trim(snmpUserst.split(' ')[2]);
var auth_protRegExp = /auth-prot\s(.+?)(?=\s)(.+?)(?=\s)/;
var snmpAuthProt = snmpUserst.match(new RegExp(auth_protRegExp)) != null ? $.trim(snmpUserst.match(new RegExp(auth_protRegExp))[1]) : "";
var snmpAuthPass = snmpUserst.match(new RegExp(auth_protRegExp)) != null ? $.trim(snmpUserst.match(new RegExp(auth_protRegExp))[2]): "";
var priv_protRegExp = /priv-prot\s(.+?)(?=\s)(.+?)(?=\s)/;
var snmpPrivProt = snmpUserst.match(new RegExp(priv_protRegExp)) != null ? $.trim(snmpUserst.match(new RegExp(priv_protRegExp))[1]): "";
var snmpPrivPass = snmpUserst.match(new RegExp(priv_protRegExp)) != null ? $.trim(snmpUserst.match(new RegExp(priv_protRegExp))[2]): "";
var rnpSnmpUserDataNodeArrMu = [];
rnpSnmpUserDataNodeArrMu['group'] = grpName;
rnpSnmpUserDataNodeArrMu['snmpuser'] = snmpUser;
rnpSnmpUserDataNodeArrMu['authProtocol'] = snmpAuthProt.toUpperCase();
rnpSnmpUserDataNodeArrMu['snmppass'] = snmpAuthPass;
rnpSnmpUserDataNodeArrMu['privProtocol'] = snmpPrivProt.toUpperCase();
rnpSnmpUserDataNodeArrMu['passwordPriv'] = snmpPrivPass;
if(existingClone){
rnpSnmpUserDataNodeArrMu['group'] = 'Copy-of-'+grpName;
SetupWizard.setRowDataValue(-1, "rnp_snmp_user", rnpSnmpUserDataNodeArrMu);
}else{
SetupWizard.setRowDataValue(-1, "rnp_snmp_user", rnpSnmpUserDataNodeArrMu);
var rnpSnmpUser_existing_data_row = WebUtil.getChildNodes(rnpGrpDataNodeSnmpUser);
for(var s=0;s<rnpSnmpUser_existing_data_row.length;s++){
rnpSnmpUser_existing_data_row[s].removeAttribute("flag");
}
}
}
if(node[n].childNodes[0].nodeValue.match('router ospf area')){
var ospfUserst = ($.trim(node[n].childNodes[0].nodeValue)).replace(/&#32;/gi , '').replace(/&quot;/gi, '');
var ospfArea = $.trim(ospfUserst.split('router ospf area')[1]);
var rnpOspf = [];
rnpOspf['group'] = grpName;
rnpOspf['ospf_area'] = ospfArea;
if(existingClone){
rnpOspf['group'] = 'Copy-of-'+grpName;
SetupWizard.setRowDataValue(-1, "dhcp_ospf", rnpOspf);
}else{
SetupWizard.setRowDataValue(-1, "dhcp_ospf", rnpOspf);
var rnpOspf_existing_data_row = WebUtil.getChildNodes(rnpospfDataNode);
for(var os=0;os<rnpOspf_existing_data_row.length;os++){
rnpOspf_existing_data_row[os].removeAttribute("flag");
}
}
}
if(node[n].childNodes[0].nodeValue.match('router ospf router-id')){
var ospfRouterStr = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var router_id = $.trim(ospfRouterStr.split('router-id')[1]);
if(existingClone){
SetupWizard.setDataValue("router_id",router_id);
}else{
SetupWizard.setDataValue("router_id",router_id);
SetupWizard.getDataNode("router_id").removeAttribute('flag');
ospfRouter['router_id'] = router_id;
}
}
if(node[n].childNodes[0].nodeValue.match('router ospf redistribute vlan')){
var ospfRouterVlanStr = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var router_vlan = $.trim(ospfRouterVlanStr.split('vlan')[1]);
if(existingClone){
SetupWizard.setDataValue("router_vlan",router_vlan);
}else{
SetupWizard.setDataValue("router_vlan",router_vlan);
SetupWizard.getDataNode("router_vlan").removeAttribute('flag');
ospfRouter['router_vlan'] = router_vlan;
}
}
if($.trim(node[n].childNodes[0].nodeValue) === 'router ospf'){
if(existingClone){
SetupWizard.setDataValue("router_status","router ospf");
}else if($.trim(node[n].childNodes[0].nodeValue).split('router ospf')[1] === ""){
SetupWizard.setDataValue("router_status","router ospf");
SetupWizard.getDataNode("router_status").removeAttribute('flag');
ospfRouter['router_status'] = "router ospf";
}
else{
SetupWizard.setDataValue("router_status","");
SetupWizard.getDataNode("router_status").removeAttribute('flag');
ospfRouter['router_status'] = "";
}
}
if(node[n].childNodes[0].nodeValue.match('vlan')){
var NetworkingStr = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
if($.trim(NetworkingStr).split(" ")[0] == 'vlan'){
var net 			= /vlan\s(.+?)(?=\s)(.+?)(?=\s)/;
var rnpGrpDataNodeArrNet = [];
var rnpGrpDataNodeArrNet1 = [];
var name 	= $.trim(NetworkingStr.match(new RegExp(net))[1]);
var id 	= $.trim(NetworkingStr.match(new RegExp(net))[2]);
var numberRegex = /^[+-]?\d+(\.\d+)?([eE][+-]?\d+)?$/;
if(id && name){
start = true;
if(vlanIdArr[name]){
vlanIdArr[name] += ","+id;
}else {
vlanIdArr[name] = id;
}
continue;
}else if(name && id === ""){
onlyVlanIds.push(name);
}
}
}
else {
if(start){
start = false;
var st = "";
for(var key in vlanIdArr){
var vlArr = (vlanIdArr[key].split(','));
var copyVlanArr = [];
for(var d = 0; d < vlArr.length; d++){
if(vlArr[d].match('-')){
var rangeLowVal = parseInt(vlArr[d].split('-')[0]);
var rangeUpVal = parseInt(vlArr[d].split('-')[1]);
for(var w = rangeLowVal; w <= rangeUpVal; w++){
copyVlanArr.push(w.toString()) ;
}
}else{
copyVlanArr.push(vlArr[d].toString()) ;
}
}
var uniqueVlanArr = copyVlanArr.filter(function(itm,i,copyVlanArr){
return i == copyVlanArr.indexOf(itm);
});
var sortedVlanArr = uniqueVlanArr.sort(function(a,b){
return parseInt(a)-parseInt(b)
});
for(var p = 0; p < sortedVlanArr.length; p++){
rnpGrpDataNodeArrNet1['group'] = grpName;
rnpGrpDataNodeArrNet1['vlanname'] = key;
rnpGrpDataNodeArrNet1['vlanid'] = parseInt(sortedVlanArr[p]);
SetupWizard.setRowDataValue(-1, "rnp_networking_vlansid", rnpGrpDataNodeArrNet1);
var rnpGrp_existing_data_row_net1 = WebUtil.getChildNodes(rnpGrpDataNodeNetworkingVlanids);
for(var u=0;u<rnpGrp_existing_data_row_net1.length;u++){
rnpGrp_existing_data_row_net1[u].removeAttribute("flag");
}
}
var finalVlanArr = this.getConsecutiveArrayElement(sortedVlanArr);
var vlanStr = [];
for(var f = 0;f<finalVlanArr.length; f++){
if(finalVlanArr[f].length > 1){
var UpVal = finalVlanArr[f][finalVlanArr[f].length-1];
var LowVal = finalVlanArr[f][0];
vlanStr.push(LowVal+"-"+UpVal);
}else{
vlanStr.push(finalVlanArr[f]);
}
}
rnpGrpDataNodeArrNet['group'] = grpName;
rnpGrpDataNodeArrNet['vlan_name'] = key;
rnpGrpDataNodeArrNet['vlan_id'] = vlanStr.toString();
rnpGrpDataNodeArrNet['vlan_name_id'] = key+" "+vlanStr.toString();
rnpGrpDataNodeArrNet['vlan_id_del'] = vlanStr.toString();
rnpGrpDataNodeArrNet['vlan_name_del'] = key;
associatedAllVlanIds.push(vlanStr)
if(existingClone){
rnpGrpDataNodeArrNet['group'] = 'Copy-of-'+grpName;
SetupWizard.setRowDataValue(-1, "rnp_networking_vlanspool", rnpGrpDataNodeArrNet);
}else{
SetupWizard.setRowDataValue(-1, "rnp_networking_vlanspool", rnpGrpDataNodeArrNet);
var rnpGrp_existing_data_row_net = WebUtil.getChildNodes(rnpGrpDataNodeNetworking);
for(var u=0;u<rnpGrp_existing_data_row_net.length;u++){
rnpGrp_existing_data_row_net[u].removeAttribute("flag");
}
}
}
}
}
if(node[n].childNodes[0].nodeValue.match('interface tunnel')){
var NetworkingStrTunnel = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
tunnelDataArr = [];
if($.trim(NetworkingStrTunnel).split(" ")[1] === 'tunnel' && $.trim(NetworkingStrTunnel).split(" ")[0] ==='interface' ){
var regExptunnel			= /interface tunnel\s(.+?)(?=\s)(.+?)(?=\s)/;
var tunnelId 	= $.trim(NetworkingStrTunnel.match(new RegExp(regExptunnel))[1]);
tunnelDataArr['group'] = grpName;
tunnelDataArr['tunnel_id'] = tunnelId;
tunnelDataArr['tunnel_source'] = "";
tunnelDataArr['tunnel_dest'] = "";
tunnelDataArr['tunnel_source_del'] = "";
tunnelDataArr['tunnel_dest_del'] = "";
tunnelDataArr['ospf_area'] = "";
confTunnelId.push(tunnelId);
}
}
if(node[n].childNodes[0].nodeValue.match('tunnel source')){
var tunnleData 	= $.trim((node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, ''));
var dt = $.trim(tunnleData.split('tunnel source')[1]);
tunnelDataArr['tunnel_source'] = $.trim(dt);
tunnelDataArr['tunnel_source_del'] = $.trim(dt);
}
if(node[n].childNodes[0].nodeValue.match('tunnel destination')){
var tunnleDestData 	= $.trim((node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, ''));
var td = $.trim(tunnleDestData.split('tunnel destination')[1]);
tunnelDataArr['tunnel_dest'] = $.trim(td);
tunnelDataArr['tunnel_dest_del'] = $.trim(td);
}
if(node[n].childNodes[0].nodeValue.match('ip ospf area')){
var ospfAreaData 	= $.trim((node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, ''));
var ad = $.trim(ospfAreaData.split('ip ospf area')[1]);
tunnelDataArr['ospf_area'] = $.trim(ad);
tunnelDataArr['ospf_area_del'] = $.trim(ad);
}
if(node[n].childNodes[0].nodeValue.match('!') && tunnelDataArr['tunnel_id']){
if(existingClone){
tunnelDataArr['group'] = 'Copy-of-'+grpName;
SetupWizard.setRowDataValue(-1, "rnp_networking_tunnel", tunnelDataArr);
}else{
SetupWizard.setRowDataValue(-1, "rnp_networking_tunnel", tunnelDataArr);
var rnpGrp_existing_data_row_tunnel = WebUtil.getChildNodes(rnpGrpDataNode_tunnel);
for(var tnl=0;tnl<rnpGrp_existing_data_row_tunnel.length;tnl++){
rnpGrp_existing_data_row_tunnel[tnl].removeAttribute("flag");
}
}
tunnelDataArr = [];
}
if($.trim(node[n].childNodes[0].nodeValue) ==='spanning-tree'){
if(existingClone){
SetupWizard.setDataValue("spanningTree",'true');
}else{
SetupWizard.setDataValue("spanningTree",'true');
sptArr['spanningTree'] = 'true';
SetupWizard.getDataNode("spanningTree").removeAttribute('flag');
}
}
else if($.trim(node[n].childNodes[0].nodeValue) ==='no spanning-tree'){
if(existingClone){
SetupWizard.setDataValue("spanningTree",'false');
}else{
SetupWizard.setDataValue("spanningTree",'false');
SetupWizard.getDataNode("spanningTree").removeAttribute('flag');
}
sptArr['spanningTree'] = 'false';
}
if(node[n].childNodes[0].nodeValue.match('spanning-tree mode')){
var smode = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var expM 			= /spanning-tree mode\s(.+?)(?=\s)(.+?)(?=\s)/;
var sptmode 	= $.trim(smode.match(new RegExp(expM))[1]);
if(existingClone){
SetupWizard.setDataValue("rnmode",sptmode);
}else{
SetupWizard.setDataValue("rnmode",sptmode);
SetupWizard.getDataNode("rnmode").removeAttribute('flag');
sptArr['rnmode'] = sptmode;
}
}
if(node[n].childNodes[0].nodeValue.match('forward-time')){
var ft = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var expf 			= /forward-time\s(.+?)(?=\s)(.+?)(?=\s)/;
var fwdTime 	= $.trim(ft.match(new RegExp(expf))[1]);
if(existingClone){
SetupWizard.setDataValue("forward_time",fwdTime);
}else{
SetupWizard.setDataValue("forward_time",fwdTime);
SetupWizard.getDataNode("forward_time").removeAttribute('flag');
sptArr['forward_time'] = fwdTime;
}
}
if(node[n].childNodes[0].nodeValue.match('hello-time')){
var ht = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var exph 			= /hello-time\s(.+?)(?=\s)(.+?)(?=\s)/;
var heloTime 	= $.trim(ht.match(new RegExp(exph))[1]);
if(existingClone){
SetupWizard.setDataValue("hello_time",heloTime);
}else{
SetupWizard.setDataValue("hello_time",heloTime);
SetupWizard.getDataNode("hello_time").removeAttribute('flag');
sptArr['hello_time'] = heloTime;
}
}
if(node[n].childNodes[0].nodeValue.match('max-age')){
var ma = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var expm 			= /max-age\s(.+?)(?=\s)(.+?)(?=\s)/;
var maxAge 	= $.trim(ma.match(new RegExp(expm))[1]);
if(existingClone){
SetupWizard.setDataValue("maxage",maxAge);
}else{
SetupWizard.setDataValue("maxage",maxAge);
SetupWizard.getDataNode("maxage").removeAttribute('flag');
sptArr['maxage'] = maxAge;
}
}
if(node[n].childNodes[0].nodeValue.match('spanning-tree priority')){
var prio = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var expp 			= /spanning-tree priority\s(.+?)(?=\s)(.+?)(?=\s)/;
var priority 	= $.trim(prio.match(new RegExp(expp))[1]);
if(existingClone){
SetupWizard.setDataValue("priority",priority);
}else{
SetupWizard.setDataValue("priority",priority);
SetupWizard.getDataNode("priority").removeAttribute('flag');
sptArr['priority'] = priority;
}
}
if(node[n].childNodes[0].nodeValue.match('controller-ip vlan')){
var controller_ip_str = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var exp_controller_ip = /controller-ip vlan\s(.+?)(?=\s)(.+?)(?=\s)/;
var exp_controller_ip_val 	= $.trim(controller_ip_str.match(new RegExp(exp_controller_ip))[1]);
if(existingClone){
SetupWizard.setDataValue("controller_ip",exp_controller_ip_val);
}else{
SetupWizard.setDataValue("controller_ip",exp_controller_ip_val);
SetupWizard.getDataNode("controller_ip").removeAttribute('flag');
controllerIPVlanArr['controller_ip'] = exp_controller_ip_val;
}
}
if(node[n].childNodes[0].nodeValue.match('ip name-server')){
var controller_ip_name_server_str = (node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var exp_controller_ip_name_server = /ip name-server\s(.+?)(?=\s)(.+?)(?=\s)/;
var exp_controller_ip_server_val 	= $.trim(controller_ip_name_server_str.match(new RegExp(exp_controller_ip_name_server))[1]);
if(existingClone){
SetupWizard.setDataValue("domain_name_server",exp_controller_ip_server_val);
}else{
SetupWizard.setDataValue("domain_name_server",exp_controller_ip_server_val);
SetupWizard.getDataNode("domain_name_server").removeAttribute('flag');
controllerIPVlanArr['domain_name_server'] = exp_controller_ip_server_val;
}
}
if(node[n].childNodes[0].nodeValue.match('ip route')){
if($.trim(node[n].childNodes[0].nodeValue).split('ip route')[0] === ""){
var iproute 	= ($.trim(node[n].childNodes[0].nodeValue)).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var expipr 		= /ip route\s(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)/;
var destIP 		= $.trim(iproute.match(new RegExp(expipr))[1]);
var destMask 	= $.trim(iproute.match(new RegExp(expipr))[2]);
var nextHope 	= $.trim(iproute.match(new RegExp(expipr))[3]);
var rnpGrpDataNodeArrIpRoute = [];
rnpGrpDataNodeArrIpRoute['group'] = grpName;
rnpGrpDataNodeArrIpRoute['destip'] = destIP;
rnpGrpDataNodeArrIpRoute['destmask'] = destMask;
rnpGrpDataNodeArrIpRoute['nexthope'] = nextHope;
rnpGrpDataNodeArrIpRoute['oldnexthope'] = nextHope;
rnpGrpDataNodeArrIpRoute['ipsectunnel'] = "";
allIpRoutArr.push(destIP+"-"+destMask);
if(existingClone){
rnpGrpDataNodeArrIpRoute['group'] = 'Copy-of-'+grpName;
SetupWizard.setRowDataValue(-1, "ip_route", rnpGrpDataNodeArrIpRoute);
}else{
SetupWizard.setRowDataValue(-1, "ip_route", rnpGrpDataNodeArrIpRoute);
var rnpGrp_existing_data_row_iproute = WebUtil.getChildNodes(rnpGrpDataNodeRut);
for(var rut=0;rut<rnpGrp_existing_data_row_iproute.length;rut++){
rnpGrp_existing_data_row_iproute[rut].removeAttribute("flag");
}
}
}
}
if(node[n].childNodes[0].nodeValue.match('ip route') && node[n].childNodes[0].nodeValue.match('ipsec')){
var iproute2 	= ($.trim(node[n].childNodes[0].nodeValue)).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var expipr 		= /ip route\s(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)/;
var destIP2 		= $.trim(iproute2.match(new RegExp(expipr))[1]);
var destMask2 	= $.trim(iproute2.match(new RegExp(expipr))[2]);
allIpRoutArr2.push(destIP2+"-"+destMask2);
}
if(node[n].childNodes[0].nodeValue.match('remote-node-dhcp-pool')){
dhcpRangeArryData = [];
if($.trim(node[n].childNodes[0].nodeValue).split('remote-node-dhcp-pool')[0] === ""){
var iproute_dhcp 	= ($.trim(node[n].childNodes[0].nodeValue)).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var expdhcp 		= /remote-node-dhcp-pool\s(.+?)(?=\s)/;
var dhcpPool  		= $.trim(iproute_dhcp.match(new RegExp(expdhcp))[1]);
dhcpRangeArryData['pool'] = dhcpPool;
dhcpRangeArryData['group'] = grpName;
dhcpRangeArryData['pool_type'] = "";
dhcpRangeArryData['pool_type_id'] = "";
dhcpRangeArryData['domain_name'] = "";
}
}
if(node[n].childNodes[0].nodeValue.match('pool-type')){
if($.trim(node[n].childNodes[0].nodeValue).split('pool-type')[0] === ""){
var iproute_pt 	= ($.trim(node[n].childNodes[0].nodeValue)).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var exppt 		= /pool-type\s(.+?)(?=\s)(.+?)(?=\s)/;
var dhcpPoolType= $.trim(iproute_pt.match(new RegExp(exppt))[1]);
var poolid  	= $.trim(iproute_pt.match(new RegExp(exppt))[2]);
dhcpRangeArryData['pool_type'] = dhcpPoolType;
dhcpRangeArryData['pool_type_id'] = poolid;
}
}
if(node[n].childNodes[0].nodeValue.match('domain-name')){
if($.trim(node[n].childNodes[0].nodeValue).split('domain-name')[0] === ""){
var iproute_dn 	= ($.trim(node[n].childNodes[0].nodeValue)).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var expdhcp_dn 	= /domain-name\s(.+?)(?=\s)/;
var domainName  = $.trim(iproute_dn.match(new RegExp(expdhcp_dn))[1]);
dhcpRangeArryData['domain_name'] = domainName;
}
}
if(node[n].childNodes[0].nodeValue.match('range')){
if($.trim(node[n].childNodes[0].nodeValue).split('range')[0] === ""){
var dgcp_range 	= ($.trim(node[n].childNodes[0].nodeValue)).replace(/&#32;/gi , '').replace(/&quot;/gi, '')+" ";
var exprange 		= /range\s(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)/;
var startIp 		= $.trim(dgcp_range.match(new RegExp(exprange))[2]);
var endIp 		= $.trim(dgcp_range.match(new RegExp(exprange))[4]);
var host 		= $.trim(dgcp_range.match(new RegExp(exprange))[6]);
dhcpRangeArryData['startip'] = startIp;
dhcpRangeArryData['endip'] = endIp;
dhcpRangeArryData['host'] = host;
}
}
if(node[n].childNodes[0].nodeValue.match('!') && dhcpRangeArryData['pool']){
if(existingClone){
dhcpRangeArryData['group'] = 'Copy-of-'+grpName;
SetupWizard.setRowDataValue(-1, "dhcp_pools", dhcpRangeArryData);
}else{
SetupWizard.setRowDataValue(-1, "dhcp_pools", dhcpRangeArryData);
var rnpGrp_existing_data_row_dhcp_pool = WebUtil.getChildNodes(rnpGrpDataNode_dhcp_pools);
for(var f=0;f<rnpGrp_existing_data_row_dhcp_pool.length;f++){
rnpGrp_existing_data_row_dhcp_pool[f].removeAttribute("flag");
}
}
dhcpRangeArryData = [];
}
if(node[n].childNodes[0].nodeValue.match('interface gigabitethernet')){
var portStr 	= $.trim((node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, ''));
portDataArr = [];
var portSlot = $.trim(portStr.split('interface gigabitethernet')[1]).split(" ")[0];
portDataArr['group'] = grpName;
portDataArr['port'] = portSlot;
portArrd.push(portSlot);
portSts = true;
portDataArr['slotport']= "GE-"+portSlot;
portDataArr['porttype']= "gigabitethernet";
portDataArr['trustedrn'] = "";
portDataArr['portduplex'] = "";
portDataArr['portspeed']= "";
portDataArr['desc']= "";
portDataArr['native_vlan']= "";
portDataArr['trunkvlan']= ""
portDataArr['portmode'] = "";
}
if(node[n].childNodes[0].nodeValue.match('duplex')){
var portStr1 	= $.trim((node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, ''));
var portduplex = $.trim(portStr1.split('duplex')[1]);
portDataArr['portduplex']= portduplex;
}
if(node[n].childNodes[0].nodeValue.match('speed')){
var portStr2 	= $.trim((node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, ''));
var portspeed = $.trim(portStr2.split('speed')[1]);
portDataArr['portspeed']= portspeed;
}
if(node[n].childNodes[0].nodeValue.match('description')){
var portStr3 	= $.trim((node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, ''));
var portdesc = $.trim(portStr3.split('description')[1]);
portDataArr['desc']= portdesc;
}
if(node[n].childNodes[0].nodeValue.match('switchport trunk native vlan')){
var portStr5 	= $.trim((node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, ''));
if($.trim(portStr5.split('switchport trunk native vlan')[0])=="")
var portnativVlan = $.trim(portStr5.split('switchport trunk native vlan')[1]);
portDataArr['native_vlan']= portnativVlan;
}
if(node[n].childNodes[0].nodeValue.match('switchport trunk allowed vlan')){
var portStr6 	= $.trim((node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, ''));
if($.trim(portStr6.split('switchport trunk allowed vlan')[0])=="")
var porttrunkVlan = $.trim(portStr6.split('switchport trunk allowed vlan')[1]);
portDataArr['trunkvlan']= porttrunkVlan;
}
if(node[n].childNodes[0].nodeValue.match('trusted')){
var portStr4 	= $.trim((node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, ''));
if(portStr4 === 'trusted')
portDataArr['trustedrn']= 'true';
}
if(node[n].childNodes[0].nodeValue.match('switchport mode trunk')){
var portStr9 	= $.trim((node[n].childNodes[0].nodeValue).replace(/&#32;/gi , '').replace(/&quot;/gi, ''));
if(portStr9 === 'switchport mode trunk')
portDataArr['portmode']= 'true';
}
if(node[n].childNodes[0].nodeValue.match('!') && portDataArr['slotport']){
if(existingClone){
portDataArr['group'] = 'Copy-of-'+grpName;
SetupWizard.setRowDataValue(-1, "geports", portDataArr);
}else{
SetupWizard.setRowDataValue(-1, "geports", portDataArr);
var rnpGrp_existing_data_row_port = WebUtil.getChildNodes(rnpGrpDataNodePort);
for(var fp=0;fp<rnpGrp_existing_data_row_port.length;fp++){
rnpGrp_existing_data_row_port[fp].removeAttribute("flag");
}
}
portDataArr = [];
}
}
var associatedAllVlanIdsArr = associatedAllVlanIds.toString().split(',');
var associatedVlanArr = [];
for(var av = 0;av< associatedAllVlanIdsArr.length;av++){
if(associatedAllVlanIdsArr[av].match('-')){
var rangeLowVal_as = parseInt(associatedAllVlanIdsArr[av].split('-')[0]);
var rangeUpVal_as = parseInt(associatedAllVlanIdsArr[av].split('-')[1]);
for(var w = rangeLowVal_as; w <= rangeUpVal_as; w++){
associatedVlanArr.push(w.toString()) ;
}
}else{
associatedVlanArr.push(associatedAllVlanIdsArr[av].toString()) ;
}
}
var uniqueVlanArr1 = associatedVlanArr.filter(function(itm,i,associatedVlanArr){
return i == associatedVlanArr.indexOf(itm);
});
var sortedVlanArr1 = uniqueVlanArr1.sort(function(a,b){
return parseInt(a)-parseInt(b)
});
var	extarVlanIds = [];
$.each(onlyVlanIds, function(idx, value){
if ($.inArray(value,sortedVlanArr1) == -1) {
extarVlanIds.push(value);
}
});
var notAssociaterVlans = [];
for(var m1 = 0; m1 < extarVlanIds.length; m1++){
notAssociaterVlans['group'] = grpName;
notAssociaterVlans['vlanid'] = parseInt(extarVlanIds[m1]);
SetupWizard.setRowDataValue(-1, "rnp_networking_vlansid", notAssociaterVlans);
var difvlan_data_row1 = WebUtil.getChildNodes(rnpGrpDataNodeNetworkingVlanids);
for(var r1=0;r1<difvlan_data_row1.length;r1++){
difvlan_data_row1[r1].removeAttribute("flag");
}
}
if(portSts === false){
portArrd = [];
}
$.each(allIpRoutArr2, function(idx, value){
if ($.inArray(value,allIpRoutArr) == -1) {
a.push(value);
}
});
for(var d = 0;d < a.length; d++){
var rnpGrpDataNodeArrIpRoute2 = [];
rnpGrpDataNodeArrIpRoute2['group'] = grpName;
rnpGrpDataNodeArrIpRoute2['destip'] = a[d].split("-")[0];
rnpGrpDataNodeArrIpRoute2['destmask'] = a[d].split("-")[1];
rnpGrpDataNodeArrIpRoute2['nexthope'] = "";
rnpGrpDataNodeArrIpRoute2['ipsectunnel'] = 'true';
if(existingClone){
rnpGrpDataNodeArrIpRoute2['group'] = 'Copy-of-'+grpName;
SetupWizard.setRowDataValue(-1, "ip_route", rnpGrpDataNodeArrIpRoute2);
}else{
SetupWizard.setRowDataValue(-1, "ip_route", rnpGrpDataNodeArrIpRoute2);
var rnpGrp_existing_data_row_ipsectunnel = WebUtil.getChildNodes(rnpGrpDataNodeRut);
for(var rut2=0;rut2<rnpGrp_existing_data_row_ipsectunnel.length;rut2++){
rnpGrp_existing_data_row_ipsectunnel[rut2].removeAttribute("flag");
}
}
}
var commonIpRoute = $.grep(allIpRoutArr, function(element) {
return $.inArray(element, allIpRoutArr2 ) !== -1;
});
var rnpGrpDataNodeRut1 = SetupWizard.getDataNode('ip_route');
var DataNodeLenRut1 = WebUtil.getChildNodes(rnpGrpDataNodeRut).length;
for(var c=0;c<commonIpRoute.length;c++){
for(var r = 0; r< DataNodeLenRut1; r++){
if(rnpGrpDataNodeRut1.childNodes[r].childNodes[1].firstChild.nodeValue == commonIpRoute[c].split("-")[0] && rnpGrpDataNodeRut1.childNodes[r].childNodes[2].firstChild.nodeValue == commonIpRoute[c].split("-")[1]){
var rnpGrpDataNodeArrIpRoute3 = [];
rnpGrpDataNodeArrIpRoute3['group'] = grpName;
rnpGrpDataNodeArrIpRoute3['destip'] = rnpGrpDataNodeRut1.childNodes[r].childNodes[1].firstChild.nodeValue;
rnpGrpDataNodeArrIpRoute3['destmask'] = rnpGrpDataNodeRut1.childNodes[r].childNodes[2].firstChild.nodeValue;
rnpGrpDataNodeArrIpRoute3['nexthope'] = rnpGrpDataNodeRut1.childNodes[r].childNodes[3].firstChild.nodeValue;
rnpGrpDataNodeArrIpRoute3['oldnexthope'] = rnpGrpDataNodeRut1.childNodes[r].childNodes[3].firstChild.nodeValue;
rnpGrpDataNodeArrIpRoute3['ipsectunnel'] = 'true';
rnpGrpDataNodeRut1.childNodes[r].remove();
if(existingClone){
rnpGrpDataNodeArrIpRoute3['group'] = 'Copy-of-'+grpName;
SetupWizard.setRowDataValue(-1, "ip_route", rnpGrpDataNodeArrIpRoute3);
}else{
SetupWizard.setRowDataValue(-1, "ip_route", rnpGrpDataNodeArrIpRoute3);
var rnpGrp_existing_data_row_ipsectunnel3 = WebUtil.getChildNodes(rnpGrpDataNodeRut);
for(var rut3=0;rut3<rnpGrp_existing_data_row_ipsectunnel3.length;rut3++){
rnpGrp_existing_data_row_ipsectunnel3[rut3].removeAttribute("flag");
}
}
}
}
}
this.updatePortDetails(grpName, model);
},
updateRemoteNodeList: function(){
var rnpNodeList = SetupWizard.getDataNode('rnp_node_list');
var rnpNodeListLen = WebUtil.getChildNodes(rnpNodeList).length;
if(rnpNodeListLen>0){
SDModel.removeChildNodes(rnpNodeList);
}
var cmd_node_list = "show local-userdb-remote-node";
var xDoc_node_list = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd_node_list);
var dataNode_node_list = (xDoc_node_list) ? WebUtil.getResult(xDoc_node_list) : null;
if(dataNode_node_list == null)
{
return;
}
var cliOPNodeList = WebUtil.parseCliTable(dataNode_node_list);
var cliRowOpNodeList = cliOPNodeList[0].rows;
for(nl = 0;nl<cliRowOpNodeList.length;nl++){
var renodeNodeLisrArr = [];
for(var a=0;a<cliRowOpNodeList[nl].length;a++){
renodeNodeLisrArr['macaddr'] = cliRowOpNodeList[nl][0];
renodeNodeLisrArr['hostname'] = cliRowOpNodeList[nl][2];
renodeNodeLisrArr['remotegroup'] = cliRowOpNodeList[nl][1];
renodeNodeLisrArr['old_hostname'] = cliRowOpNodeList[nl][2]
renodeNodeLisrArr['old_remotegroup'] = cliRowOpNodeList[nl][1]
}
SetupWizard.setRowDataValue(-1, "rnp_node_list", renodeNodeLisrArr);
var existing_data_node_list = WebUtil.getChildNodes(rnpNodeList);
for(var u=0;u<existing_data_node_list.length;u++){
existing_data_node_list[u].removeAttribute("flag");
}
}
},
updatePortDetails : function(grn, model){
var portArr = [];
var f = 0;
if(model === '3x00'){
portArr = ['1/0','1/1','1/2','1/3'];
}
if(model === '7010'){
f = 18;
}
if(model === '7030'){
f = 8;
}
if(model === '7005'){
f = 4;
}
if(model === '7110'){
f = 48;
}
for( var p = 0; p < f; p++){
var port = '0/0/'+p;
portArr.push(port);
}
var portsToBeConf = [];
$.each(portArr, function(i,e) {
if ($.inArray(e, portArrd) == -1) portsToBeConf.push(e);
});
if(portsToBeConf.length >= portArr.length){
var portDataArr1 = [];
for(var pp = 0;pp<portsToBeConf.length;pp++){
portDataArr1['group'] = grn;
portDataArr1['port'] = portsToBeConf[pp];
portDataArr1['slotport']= "GE-"+portsToBeConf[pp];
portDataArr1['porttype']= "gigabitethernet";
portDataArr1['trustedrn'] = "";
portDataArr1['portduplex'] = "";
portDataArr1['portspeed']= "";
portDataArr1['desc']= "";
portDataArr1['native_vlan']= "";
portDataArr1['trunkvlan']= ""
portDataArr1['portmode'] = "";
SetupWizard.setRowDataValue(-1, "geports", portDataArr1);
var ndp = SetupWizard.getRowData(pp, "geports");
ndp.removeAttribute("flag");
}
}
else if(portsToBeConf.length<portArr.length){
var portDataArr2 = [];
for(var pt = 0; pt < portsToBeConf.length; pt++){
portDataArr2['group'] = grn;
portDataArr2['port'] = portsToBeConf[pt];
portDataArr2['slotport']= "GE-"+portsToBeConf[pt];
portDataArr2['porttype']= "gigabitethernet";
portDataArr2['trustedrn'] = "";
portDataArr2['portduplex'] = "";
portDataArr2['portspeed']= "";
portDataArr2['desc']= "";
portDataArr2['native_vlan']= "";
portDataArr2['trunkvlan']= ""
portDataArr2['portmode'] = "";
SetupWizard.setRowDataValue(-1, "geports", portDataArr2);
}
for(var pn = 0; pn<portsToBeConf.length;pn++){
var ndt = SetupWizard.getRowData(pn, "geports");
ndt.removeAttribute("flag");
}
}
},
getIntersect : function(arr1,arr2) {
var temp = [];
for(var i = 0; i < arr1.length; i++){
for(var k = 0; k < arr2.length; k++){
if(arr1[i] == arr2[k]){
temp.push(arr2[i]);
break;
}
}
}
return temp;
}
}
var updateRemoteNodeProf = new updateRNP();
