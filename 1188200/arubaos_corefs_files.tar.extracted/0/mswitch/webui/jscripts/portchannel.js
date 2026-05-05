
function SACLSelection (name, rtype) {
this.name = name;
this.items = null;
this.scmd = "show session-access-list";
this.indexcol = null;
this.typecol = null;
this.rtype=rtype;
this.ccmd = "";
this.init = function () {
this.items=new Array();
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+this.scmd);
var dataNode = WebUtil.getResult(xDocs);
var tbl = null;
if (dataNode != null) {
if (err=WebUtil.isError (dataNode)) {
alert("Error retrieving roles" + err);
return;
}
var rows=dataNode.getElementsByTagName("data");
for (var i=0; i< rows.length; i++) {
this.items.push(rows[i].firstChild.nodeValue);
}
}
}
}
SACLSelection.prototype = new RoleSelection();
var saclSelectObj = new SACLSelection("globalsacl");
saclSelectObj.init();
var vlanSelectObj = new VlanSelection("globalVlan");
vlanSelectObj.init();
function portChannelMember(ptype, port, module, slot, adminStat, protStat) {
this.ptype  = JsspCore.trim(ptype);
this.port   = port;
this.module = module;
this.slot   = slot;
this.adminStatus    = adminStat;
this.protocolStatus = protStat;
}
function portChannelTrunk(pname, allowed, active, native) {
this.portName = pname;
this.allowedVlan = JsspCore.trim(allowed);
this.activeVlan  = JsspCore.trim(active);
this.nativeVlan  = JsspCore.trim(native);
}
function portChannelSpanTree(port, status, cost, priority, pfast, bpduGuard, prole) {
this.port     = port;
this.status   = status;
this.cost     = cost;
this.priority = priority;
this.pfast    = pfast;
this.bpduGuard = bpduGuard;
this.prole = prole;
}
function portchannel() {
this.isXsecLisenced = WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_XSEC);
this.isSgwLicensed  = WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW);
this.obj = new Object();
this.header  = new Array("MAC Address", "Key", "VLAN IDs", "MTU");
this.name = "portChannel";
this.tableElemId = "xsecP2pTable";
this.portStatus  = null;
this.intRegExp = new RegExp(/^[0-9]+$/);
this.inputArray = new Array("portEnable", "portDesc", "portTrusted", "sptCost", "sptPriority", "sptEnable", "sptPortFast", "sptBpduGuard", "portMode", "untrustedVlan", "policyVlan", "tvlan", "vlansessaclselect", "sessionVlan");
this.build_type = WebUtil.getBuildType(WebUtil.getSwitchModel());
if(WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula"))
this.inputArray[this.inputArray.length] = "jumboMtu";
if(this.isSgwLicensed) {
this.inputArray[this.inputArray.length] = "roleSelect";
this.inputArray[this.inputArray.length] = "firewallTraffic";
}
if(this.isXsecLisenced) {
this.inputArray[this.inputArray.length] = "xSecVlanId";
this.inputArray[this.inputArray.length] = "xsecP2pTable";
}
this.getVlanForPortChannelObjInAcessMode=function(portId){
var vlanId=-1;
var xDoc = WebUtil.execXml(WebUtil.getRunningConfigXml+"?8212");
var node = (xDoc) ? WebUtil.getResult(xDoc) : null;
var cmds = node.getElementsByTagName("cmd");
var pchId = -1;
var sFlag = false;
for ( var i = 0; i < cmds.length; i++) {
var str = cmds[i].hasChildNodes() ? cmds[i].firstChild.nodeValue : "";
if (!sFlag && str.match(new RegExp(/interface port-channel (.*)/))) {
pchId = RegExp.$1;
sFlag = true;
} else if (sFlag && str.match(new RegExp(/switchport access vlan (.*)/))) {
if (pchId == portId) {
return RegExp.$1;
}
} else if (sFlag && str == "!") {
sFlag = false;
}
}
return vlanId;
}
this.getPortChannelObj = function(portId, isCounters) {
if(WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula"))
this.jumboStatus = portselection.checkJumboStatus();
var obj = new Object();
var cmd = "show interface port-channel "+portId;
cmd += (isCounters) ? " counters" : "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var nodes = dataNode.getElementsByTagName("data");
var isMemberPort = false;
var isCounterRx = false;
var isCounterTx = false;
var counterRegExp = /PC [0-7]:[\ ]+([0-9]+.)[\ ]+([0-9]+.)[\ ]+([0-9]+.)[\ ]+(.*)/;
obj.mode = "access";
obj.jumboMtu = false;
var vlanIDAceessMode=this.getVlanForPortChannelObjInAcessMode(portId);
if (vlanIDAceessMode != -1) {
obj.vlan = parseInt(vlanIDAceessMode, 10);
} else {
obj.vlan = "";
}
for(var i=0; i<nodes.length; i++) {
var str = nodes[i].hasChildNodes() ? WebUtil.decodeUiValue(nodes[i].firstChild.nodeValue) : "";
if (str.match(new RegExp(/Description: (.*)/))){
obj.pchdescp = RegExp.$1;
} else if(str.match(new RegExp(/Port-Channel (.*) is administratively (.*)/))) {
obj.pcid = parseInt(RegExp.$1);
obj.status = RegExp.$2;
} else if(str.match(new RegExp(/Hardware is (.*), address is (.*) \(bia (.*)\)/))) {
obj.hardware = RegExp.$1;
obj.hardware_addr = RegExp.$2;
obj.hardware_bia  = RegExp.$3;
} else if(str.match(new RegExp(/Spanning Tree is (.*)/))) {
obj.spantree = RegExp.$1;
}
else if(str.match(new RegExp(/Switchport priority: (.*)/))) {
obj.dot1p = parseInt(RegExp.$1);
}else if(str.match("Jumbo Support is enabled on this interface MTU")) {
obj.jumboMtu = true;
}
else if(str.match("Member port:")) {
isMemberPort = true;
obj.memberPort = new Array();
} else if(str.match(new RegExp(/link status last changed (.*) day (.*) hr (.*) min (.*) sec/))) {
obj.linkStatDay    = parseInt(RegExp.$1);
obj.linkStatHr     = parseInt(RegExp.$2);
obj.linkStatMin    = parseInt(RegExp.$3);
obj.linkStatSec    = parseInt(RegExp.$4);
} else if(str.match(new RegExp(/(.*) packets input, (.*) bytes/))) {
obj.packetInput    = parseInt(RegExp.$1);
obj.packetByte     = parseInt(RegExp.$2);
} else if(str.match(new RegExp(/Received (.*) broadcasts, (.*) runts, (.*) giants, (.*) throttles/))) {
obj.rxBroadcast    = parseInt(RegExp.$1);
obj.rxRunts        = parseInt(RegExp.$2);
obj.rxGiants       = parseInt(RegExp.$3);
obj.rxThrottles    = parseInt(RegExp.$4);
} else if(str.match(new RegExp(/(.*) input error bytes, (.*) CRC, (.*) frame/))) {
obj.inErrorBytes   = parseInt(RegExp.$1);
obj.inCrc          = parseInt(RegExp.$2);
obj.inFrame        = parseInt(RegExp.$3);
} else if(str.match(new RegExp(/(.*) multicast, (.*) unicast/))) {
obj.multicast      = parseInt(RegExp.$1);
obj.unicast        = parseInt(RegExp.$2);
} else if(str.match(new RegExp(/(.*) packets output, (.*) bytes/))) {
obj.outPackets     = parseInt(RegExp.$1);
obj.outBytes       = parseInt(RegExp.$2);
} else if(str.match(new RegExp(/(.*) output errors bytes, (.*) deferred/))) {
obj.outErrorBytes  = parseInt(RegExp.$1);
obj.outDeferred    = parseInt(RegExp.$2);
} else if(str.match(new RegExp(/(.*) collisions, (.*) late collisions, (.*) throttles/))) {
obj.collisions     = parseInt(RegExp.$1);
obj.lateCollisions = parseInt(RegExp.$2);
obj.throttles      = parseInt(RegExp.$3);
} else if(str.match(new RegExp(/Port-Channel (.*) is (.*)/))) {
obj.isTrusted      = RegExp.$2.toLowerCase() == "trusted" ? true : false;
} else if((!isCounterRx || !isCounterTx) && str.match(new RegExp(/Port[\ ]+([a-zA-Z]+.)[\ ]+([a-zA-Z]+.)[\ ]+([a-zA-Z]+.)[\ ]+([a-zA-Z]+.)/))) {
var octet = JsspCore.trim(RegExp.$1);
var unicast = JsspCore.trim(RegExp.$2);
var multicast = JsspCore.trim(RegExp.$3);
var broadcast = JsspCore.trim(RegExp.$4);
isCounterRx = (octet == "InOctets");
isCounterTx = (octet == "OutOctets");
} else if((isCounterRx || isCounterTx) && str.match(new RegExp(counterRegExp))) {
if(isCounterRx) {
obj.inOctets = RegExp.$1;
obj.inUnicastPckts = RegExp.$2;
obj.inMulticastPckts = RegExp.$3;
obj.inBroadcastPckts = RegExp.$4;
isCounterRx = false;
} else {
obj.outOctets = RegExp.$1;
obj.outUnicastPckts = RegExp.$2;
obj.outMulticastPckts = RegExp.$3;
obj.outBroadcastPckts = RegExp.$4;
isCounterTx = false;
}
} else if(isMemberPort) {
if(WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
if(str.match(new RegExp(/(.*) (.*)\/(.*)\/(.*), Admin is (.*), line protocol is (.*)/))) {
var ptype  = RegExp.$1;
var slot   = RegExp.$2;
var module = RegExp.$3;
var port   = RegExp.$4;
var adminStatus = RegExp.$5;
var protStatus  = RegExp.$6;
var slport = slot+"/"+module+"/"+port;
obj.memberPort[slport] = new portChannelMember(ptype, port, module, slot, adminStatus, protStatus);
}
} else {
if(str.match(new RegExp(/(.*) (.*)\/(.*), Admin is (.*), line protocol is (.*)/))) {
var ptype = RegExp.$1;
var slot = RegExp.$2;
var port = RegExp.$3;
var adminStatus = RegExp.$4;
var protStatus  = RegExp.$5;
var slport = slot+"/"+port;
obj.memberPort[slport] = new portChannelMember(ptype, port, 0, slot, adminStatus, protStatus);
}
}
if(str.match("Last clearing of \"show interface\" counters (.*) day (.*) hr (.*) min (.*) sec")) {
isMemberPort = false;
obj.clearDay = parseInt(RegExp.$1);
obj.clearHr  = parseInt(RegExp.$2);
obj.clearMin = parseInt(RegExp.$3);
obj.clearSec = parseInt(RegExp.$4);
}
}
}
if(isCounters) {
var count = portChView.getTotalSelectedPortCh();
if(count == 1) {
var cmd = "show lacp "+ portId + " counters";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var tableData = WebUtil.parseCliTable(xDoc);
var LACP = new Array();
if (tableData.length >= 1 && null != tableData[0].rows) {
for (var m = 0; m < tableData[0].rows.length; m++) {
var oLen = LACP.length;
LACP[oLen] = new Object();
LACP[oLen].Port = tableData[0].rows[m][0];
LACP[oLen].LACPDUTx = tableData[0].rows[m][1];
LACP[oLen].LACPDURx = tableData[0].rows[m][2];
LACP[oLen].MrkrTx = tableData[0].rows[m][3];
LACP[oLen].MrkrRx = tableData[0].rows[m][4];
LACP[oLen].MrkrRspTx = tableData[0].rows[m][5];
LACP[oLen].MrkrRspRx = tableData[0].rows[m][6];
}
obj.LACP = LACP;
} else {
obj.LACP = null;
}
}
}
return obj;
}
this.getPortChRunningCfg = function(id) {
var xDoc = WebUtil.execXml(WebUtil.getRunningConfigXml+"?8212");
var node = (xDoc) ? WebUtil.getResult(xDoc) : null;
var cmds = node.getElementsByTagName("cmd");
var obj  = new Array();
var pchId = -1;
var pcId  = parseInt(id);
var sFlag = false;
for(var i=0; i<cmds.length; i++) {
var str = cmds[i].hasChildNodes() ? cmds[i].firstChild.nodeValue : "";
if(!sFlag && str.match(new RegExp(/interface port-channel (.*)/))) {
pchId = RegExp.$1;
obj[pchId] = new Object();
obj[pchId].id = pchId;
obj[pchId].role = "";
obj[pchId].traffic = "in";
sFlag = true;
} else if(sFlag && str.match(new RegExp(/no trusted vlan (.*)/))) {
obj[pchId].notrusted = new Array();
for(var nVlan=0; nVlan<vlanSelectObj.items.length; nVlan++) {
obj[pchId].notrusted[vlanSelectObj.items[nVlan]] = true;
obj[pchId].trusted = false;
}
} else if(sFlag && str.match(new RegExp(/trusted vlan (.*)/))) {
obj[pchId].notrusted = new Array();
for(var nVlan=0; nVlan<vlanSelectObj.items.length; nVlan++) {
obj[pchId].notrusted[vlanSelectObj.items[nVlan]] = (!this.inRange(RegExp.$1, vlanSelectObj.items[nVlan]));
obj[pchId].trusted = RegExp.$1;
}
} else if(sFlag && str.match(new RegExp(/ip access-group \"(.*)\" session vlan (.*)/))) {
if (!obj[pchId].acl)
obj[pchId].acl = new Array();
obj[pchId].acl[RegExp.$2] = RegExp.$1;
if (! obj[pchId].sessionPolicyVlanSingle) {
obj[pchId].sessionPolicyVlanSingle = RegExp.$2;
}
} else if(sFlag && str.match(new RegExp(/ip access-group \"(.*)\" (.*)/))) {
obj[pchId].role = RegExp.$1;
obj[pchId].traffic = RegExp.$2;
} else if(sFlag && str == "!") {
sFlag = false;
}
}
return (obj[pcId]?obj[pcId]:null);
}
this.inRange = function(rangestr, key) {
var tokens=rangestr.split(",");
for (var i=0; i<tokens.length; i++) {
var subtoken=tokens[i].split("-")
if (subtoken.length>1) {
if (parseInt(subtoken[0])<=parseInt(key) && parseInt(subtoken[1])>=parseInt(key))
return true;
} else {
if (parseInt(subtoken[0])==parseInt(key))
return true;
}
}
return false;
}
this.getPortChXsecP2p = function(id) {
var obj  = new Array();
var cmd  = "show interface port-channel "+id+" xsec point-to-point";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var node = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(!node) return obj;
var rows = node.getElementsByTagName("r");
for(var i=0; i<rows.length; i++) {
var str     = rows[i].childNodes;
var tempArr = new Array();
tempArr[this.header[0]] = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
tempArr[this.header[1]] = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
tempArr[this.header[3]] = str[2].hasChildNodes() ? str[2].firstChild.nodeValue : "";
tempArr[this.header[2]] = str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
obj.push(tempArr);
}
return obj;
}
this.getPortChLACP = function(portId) {
var count = portChView.getTotalSelectedPortCh();
if (count > 1) return;
var obj  = new Object();
var cmd = "show lacp "+ portId + " internal";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var tableData = WebUtil.parseCliTable(xDoc);
var internalObj = new Array();
if (tableData.length >= 1 && null != tableData[0].rows) {
for (var m = 0; m < tableData[0].rows.length; m++) {
var oLen = internalObj.length;
internalObj[oLen] = new Object();
internalObj[oLen].Port = tableData[0].rows[m][0];
internalObj[oLen].Flags = tableData[0].rows[m][1];
internalObj[oLen].Pri = tableData[0].rows[m][2];
internalObj[oLen].AdminKey = tableData[0].rows[m][3];
internalObj[oLen].OperKey = tableData[0].rows[m][4];
internalObj[oLen].State = tableData[0].rows[m][5];
internalObj[oLen].Num = tableData[0].rows[m][6];
internalObj[oLen].Status = tableData[0].rows[m][7];
}
obj.internalObj = internalObj;
} else {
obj.internalObj = null;
}
var cmd = "show lacp "+ portId + " neighbor";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var tableData = WebUtil.parseCliTable(xDoc);
var neighbor = new Array();
if (tableData.length >= 1 && null != tableData[0].rows) {
for (var m = 0; m < tableData[0].rows.length; m++) {
var oLen = neighbor.length;
neighbor[oLen] = new Object();
neighbor[oLen].Port = tableData[0].rows[m][0];
neighbor[oLen].Flags = tableData[0].rows[m][1];
neighbor[oLen].Pri = tableData[0].rows[m][2];
neighbor[oLen].OperKey = tableData[0].rows[m][3];
neighbor[oLen].State = tableData[0].rows[m][4];
neighbor[oLen].Num = tableData[0].rows[m][5];
neighbor[oLen].DevId = tableData[0].rows[m][6];
}
obj.neighbor = neighbor;
} else {
obj.neighbor = null;
}
if(obj.neighbor == null || obj.internalObj == null)
return null;
else
return obj;
}
this.getPortChTrunk = function(id) {
var cmd = "show trunk";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : "";
var rows = dataNode.getElementsByTagName("r");
var obj  = new Array();
var pcId = "Pc "+id;
for(var i=0; i<rows.length; i++) {
var str = rows[i].childNodes;
var portName    = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : portName;
var allowedVlan = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
var activeVlan  = str[2].hasChildNodes() ? str[2].firstChild.nodeValue : "";
var nativeVlan  = str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
if(!obj[portName]) {
obj[portName] = new portChannelTrunk(portName, allowedVlan, activeVlan, nativeVlan)
} else {
obj[portName].allowedVlan += (allowedVlan != "") ? "," + allowedVlan : "";
obj[portName].activeVlan += (activeVlan != "") ? "," + activeVlan : "";
obj[portName].nativeVlan += "";
}
}
return (obj[pcId]?obj[pcId]:null);
}
this.getPortChSpanTree = function(id) {
var cmd = "show spantree";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var rows=[], headers = [];
if(dataNode != null) {
rows = dataNode.getElementsByTagName("r");
headers = dataNode.getElementsByTagName("h");
}
var obj  = new Array();
var pcId = "Pc "+id;
var h_index = [];
for (var i=0;i < headers.length;i++){
if(headers[i].firstChild.nodeValue == "Port" ){
h_index['port']= i;
}else if ( headers[i].firstChild.nodeValue == "State" ){
h_index['state']= i;
}else if ( headers[i].firstChild.nodeValue == "Cost" ){
h_index['cost']= i;
}else if (headers[i].firstChild.nodeValue == "Prio" ){
h_index['prio']= i;
}else if (headers[i].firstChild.nodeValue == "PortFast" ){
h_index['portfast']= i;
}else if (headers[i].firstChild.nodeValue == "BpduGuard" ){
h_index['bpduGuard']= i;
}else if (headers[i].firstChild.nodeValue == "Role" ){
h_index['prole']= i;
}
}
for(var i=0; i<rows.length; i++) {
var str = rows[i].childNodes;
var portInfo ="",state = "",cost = "",priority = "",portFast ="", bpduGuard = "", portrole ="";
if(str[h_index['port']]){
portInfo = str[h_index['port']].hasChildNodes() ? str[h_index['port']].firstChild.nodeValue : "";
}
if(str[h_index['state']]){
state    = str[h_index['state']].hasChildNodes() ? str[h_index['state']].firstChild.nodeValue : "";
}
if(str[h_index['cost']]) {
cost     = str[h_index['cost']].hasChildNodes() ? parseInt(str[h_index['cost']].firstChild.nodeValue) : "";
}
if(str[h_index['prio']]){
priority = str[h_index['prio']].hasChildNodes() ? parseInt(str[h_index['prio']].firstChild.nodeValue) : "";
}
if(str[h_index['portfast']]) {
portFast = str[h_index['portfast']].hasChildNodes() ? str[h_index['portfast']].firstChild.nodeValue : "";
}
if(str[h_index['bpduGuard']]) {
bpduGuard = str[h_index['bpduGuard']].hasChildNodes() ? str[h_index['bpduGuard']].firstChild.nodeValue : "";
}
if(str[h_index['prole']]){
portrole = str[h_index['prole']].hasChildNodes() ? str[h_index['prole']].firstChild.nodeValue : "";
}
if(!portInfo.match("Pc ")) continue;
if(!obj[portInfo])
obj[portInfo] = new portChannelSpanTree(portInfo, state, cost, priority, portFast, bpduGuard, portrole);
}
return (obj[pcId]?obj[pcId]:null);
}
this.getInterfacePcSpanTree = function(id) {
var cmd  = "show spanning-tree interface port-channel "+id;
var xDoc = WebUtil.executeCommand(cmd);
var node = ApamSearch.parseCliTable(xDoc);
var lines = (node.rs.length > 0 ) ? node.rs[0].split("\n") : new Array();
var obj  = new Object();
obj.pcid       = id;
obj.portNo     = "N/A";
obj.status     = "N/A";
obj.pcost      = 0;
obj.ppriority  = "N/A";
obj.drootprio  = "N/A";
obj.drootaddr  = "N/A";
obj.dbriprio   = "N/A";
obj.dbriaddr   = "N/A";
obj.dport      = "N/A";
obj.dportpcost = "N/A";
obj.tmsgage    = "N/A";
obj.tfwddelay  = "N/A";
obj.thold      = "N/A";
obj.cbpduRx    = "N/A";
obj.cbpduTx    = "N/A";
for(var i=0; i<lines.length; i++) {
var str = lines[i] ? lines[i] : "";
if(str.match(new RegExp(/Interface Port-Channel (.*) \(port (.*)\) in Spanning tree is (.*)/))) {
obj.pcid = RegExp.$1;
obj.portNo = parseInt(RegExp.$2);
obj.status = RegExp.$3;
} else if(str.match(new RegExp(/Port path cost (.*), Port priority (.*) Role (.*)/))) {
obj.pcost = parseInt(RegExp.$1);
obj.ppriority = parseInt(RegExp.$2);
obj.prole=RegExp.$3;
} else if(str.match(new RegExp(/Designated root has priority (.*) address (.*)/))) {
obj.drootprio = parseInt(RegExp.$1);
obj.drootaddr = RegExp.$2;
} else if(str.match(new RegExp(/Designated bridge has priority (.*) address (.*)/))) {
obj.dbriprio = parseInt(RegExp.$1);
obj.dbriaddr = RegExp.$2;
} else if(str.match(new RegExp(/Designated port is (.*), path cost (.*)/))) {
obj.dport = parseInt(RegExp.$1);
obj.dportpcost = parseInt(RegExp.$2);
} else if(str.match(new RegExp(/Timers:[\ \t]+message age (.*), forward delay (.*), hold (.*)/))) {
obj.tmsgage = parseInt(RegExp.$1);
obj.tfwddelay = parseInt(RegExp.$2);
obj.thold   = parseInt(RegExp.$3);
} else if(str.match(new RegExp(/Counts:[\ \t]+BPDUs received (.*), sent (.*)/))) {
obj.cbpduRx = parseInt(RegExp.$1);
obj.cbpduTx = parseInt(RegExp.$2);
}
}
return obj;
}
this.getPortStatus = function() {
var cmd  = "show port status";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var node = (xDoc) ? WebUtil.getResult(xDoc) : null;
var obj  = new Array();
var rows = node.getElementsByTagName("r");
for(var i=0; i<rows.length; i++) {
var str = rows[i].childNodes;
var slport = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
var ptype  = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
if(!obj[slport]) {
obj[slport] = new Object();
obj[slport].slport = slport;
obj[slport].ptype  = ptype;
}
}
return obj;
}
this.getPortChData = function(pchId) {
var obj = new Object();
obj.pchCfg     = this.getPortChannelObj(pchId);
obj.runningCfg = this.getPortChRunningCfg(pchId);
obj.xsecCfg    = this.getPortChXsecP2p(pchId);
obj.pchTrunk   = this.getPortChTrunk(pchId);
obj.pchSpTree  = this.getPortChSpanTree(pchId);
return obj;
}
var globalSpanningTreeStatus = "";
this.showCfgPortCh = function() {
var vm = document.getElementById("pchCfg");
var pId = document.getElementsByName("portChannelId")[0];
var pchId = pId.options[pId.selectedIndex].value;
var str = "";
if (vm) this.obj = this.getPortChData(pchId);
this.displayResult("");
globalSpanningTreeStatus = "";
if (!this.getPortChSpanTree(pchId))
globalSpanningTreeStatus = "disabled";
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Configure Port-Channel "+pchId+"</h3></div>";
str += "<table class='datatable' width='100%' cellpadding='0' cellspacing='0'><tbody>";
str += "<tr><td class='labelcell' colspan='2' width='30%'>Enable Port-Channel</td>";
str += "<td width='315px'><input type='checkbox' class='radiocheckbox' name='portEnable' /></td></tr>";
str += "<tr><td class='labelcell' colspan='2'>Make Port-Channel Trusted</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='portTrusted' /></td></tr>";
str += "<tr><td class='labelcell' colspan='2'>Description</td>";
str += "<td><input type='text' value= '' name='portDesc' /></td></tr>";
str += "<tr><td class='labelcell' colspan='3'>Spanning Tree</td></tr>";
str += "<tr><td class='labelcell'>&nbsp;</td><td class='labelcell'>Enable</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='sptEnable' onClick='portChannel.setSptFields()' " + globalSpanningTreeStatus + " /></td></tr>";
str += "<tr><td class='labelcell' width='5'>&nbsp;</td><td class='labelcell'>Port Cost</td>";
str += "<td><input type='text' name='sptCost' maxlength ='5' " + globalSpanningTreeStatus + " /></td></tr>";
str += "<tr><td class='labelcell'>&nbsp;</td><td class='labelcell'>Port Priority</td>";
str += "<td><input type='text' name='sptPriority' maxlength ='3' " + globalSpanningTreeStatus + " /></td></tr>";
str += "<tr><td class='labelcell'>&nbsp;</td><td class='labelcell'>Port Fast</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='sptPortFast' " + globalSpanningTreeStatus + " /></td></tr>";
str += "<tr><td class='labelcell'>&nbsp;</td><td class='labelcell'>BPDU Guard</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='sptBpduGuard' " + globalSpanningTreeStatus + " /></td></tr>";
str += "<tr><td class='labelcell' colspan='2'>Port-Channel Mode</td>";
str += "<td><label id='portModeAccess'><input type='radio' class='radiocheckbox' name='portMode' onClick='portChannel.popPortMode()' checked />Access</label>&nbsp;<label id='portModeTrunk'><input type='radio' class='radiocheckbox' name='portMode' onClick='portChannel.popPortMode()' />Trunk</label></td></tr>";
str += "<tr id='pchaccess'><td class='labelcell'>&nbsp;</td><td id='portModeLabel0' class='labelcell'></td><td id='portModeValue0'></td></tr>";
str += "<tr id='pchtrunk1'><td class='labelcell'>&nbsp;</td><td id='portModeLabel1' class='labelcell'></td><td id='portModeValue1'></td></tr>";
str += "<tr id='pchtrunk2'><td class='labelcell'>&nbsp;</td><td id='portModeLabel2' class='labelcell'></td><td id='portModeValue2'></td></tr>";
str += "<tr id='pchtrunk3'><td class='labelcell'>&nbsp;</td><td id='portModeLabel3' class='labelcell'></td><td id='portModeValue3'></td></tr>";
str += "<tr id='pchvlan1'><td class='labelcell'>&nbsp;</td><td id='portModeLabelA2' class='labelcell'></td><td id='portModeValueA2'></td></tr>";
if(this.isSgwLicensed) {
str += "<tr id='pchvlan2'><td class='labelcell'>&nbsp;</td><td id='portModeLabelA3' class='labelcell'></td><td id='portModeValueA3'></td><td id='portModeVlanA3'></td></tr>";
var roleObj = portselection.getStdExtdAccessLists(true);
str += "<tr>"
str += "<td class='labelcell' colspan='2'>Firewall Policy</td>";
var role = (this.obj.runningCfg && this.obj.runningCfg.role) || "";
str += "<td><select name='roleSelect'>";
str += "<option value=''>--NONE--</option>";
for (i=0;i<roleObj.length;i++) {
str += "<OPTION value= \""+roleObj[i][0]+"\"";
if (role == roleObj[i][0])
str += " selected ";
str += ">"+roleObj[i][0]+"</OPTION>";
}
str += "</select></td>";
str += "</tr>";
str += "<tr><td class='labelcell' colspan='2'>Firewall Policy Traffic</td>";
str += "<td><label id='polTrIn'><input type='radio' class='radiocheckbox' name='firewallTraffic' checked />Inbound Traffic</label>&nbsp;<label id='polTrOut'><input type='radio' class='radiocheckbox' name='firewallTraffic' />Outbound Traffic</label>&nbsp;<label id='polTrSession'><input type='radio' class='radiocheckbox' name='firewallTraffic' />Session</label></td></tr>";
}
if(WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
str += "<tr><td class='labelcell' colspan='2'>Enable Jumbo MTU</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='jumboMtu' /></td></tr>";
}
if(this.isXsecLisenced) {
var vlanObj1 = new VlanSelection("xSecVlanId");
vlanObj1.isTableMode = false;
vlanObj1.isAll       = false;
vlanObj1.single      = true;
vlanObj1.init();
var vlObj1 = vlanObj1.get();
var vlanObj2 = new VlanSelection("xSecP2pVlanId");
vlanObj2.isTableMode = false;
vlanObj2.isAll       = false;
vlanObj2.single      = true;
str += "<tr><td class='labelcell' colspan='2'>xSec VLAN ID</td><td>";
str += "<select name='xSecVlanId'>";
str += "<option value='--none--'>--NONE--</option>";
for(var v1=0; v1<vlObj1.length; v1++)
str += "<option value='"+vlObj1[v1]+"'>"+vlObj1[v1]+"</option>";
str += "</select>";
str += "</td></tr></table>";
str += "<table class='datatable' width='100%' cellpadding='0' cellspacing='0'></tbody><tr><td class='labelcell' colspan='3'>xSec Point-to-point</td></tr>";
str += "<tr><td colspan='3'><div id='xsecP2pTable'></div></td></tr>";
}
if(vm) {
vm.innerHTML = str;
this.popPortChValues();
this.popPortMode();
this.setSptFields();
this.showSelectedPorts();
globalSpanningTreeStatus=document.getElementsByName("sptEnable")[0].checked?"":"disabled";
if((WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) && !this.jumboStatus){
this.displayResult("Jumbo frames is disabled in firewall",false);
}
} else {
return str;
}
}
this.showSelectedPorts = function(isVlanCfg, divId, pchId) {
var vm = "";
if(isVlanCfg) {
this.obj = this.getPortChData(pchId);
vm = document.getElementById(divId);
vm.innerHTML = portselection.getHTML("cfgVlan");
} else {
vm = document.getElementById("pchPortSelection");
vm.innerHTML = portselection.getHTML("cfgPortChannel");
}
var mbport = this.obj.pchCfg.memberPort;
this.portlist1 = new Array();
portselection.prevselect = new Array();
var sport ="";
for(var key in mbport) {
for(var j=0; j<portselection.vslots1.length; j++) {
if(mbport[key].slot == portselection.vslots1[j])
sport = ((WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) ?
mbport[key].ptype+mbport[key].slot+"/"+mbport[key].module+"/"+mbport[key].port :
mbport[key].ptype+mbport[key].slot+"/"+mbport[key].port);
this.portlist1[this.portlist1.length] = sport;
}
if(portselection.model == 'Aruba6000' && (portselection.vslots1.length > 1))
portselection.prevselect[portselection.prevselect.length] = key;
}
portselection.fromVlanConf(this.portlist1);
}
this.popPortMode = function() {
var pMode = document.getElementsByName("portMode");
var pchMode = new Array("pchaccess", "pchtrunk1", "pchtrunk2", "pchtrunk3", "pchvlan1", "pchvlan2");
var vm = "";
var index = -1;
var str = "";
var xHide = "";
if(this.isXsecLisenced)
this.popPortChXsecValues(pMode);
if(pMode[0].checked) {
var pModeLabel = document.getElementById('portModeLabel0');
var pModeValue = document.getElementById('portModeValue0');
var vlanObj = new VlanSelection("vlanId");
vlanObj.isTableMode = false;
vlanObj.isAll       = false;
vlanObj.single      = true;
vlanObj.isListOnly      = true;
xHide = "";
vlanObj.items = vlanSelectObj.items;
pModeLabel.innerHTML = "VLAN ID";
pModeValue.innerHTML = vlanObj.showAutoCompleteSection(this.obj.pchCfg.vlan,"","","");
var pModeLabel = document.getElementById('portModeLabelA2');
var pModeValue = document.getElementById('portModeValueA2');
var buf = "";
buf += "<input name='tvlan' type=checkbox class=checkbox";
if (this.obj.runningCfg && this.obj.runningCfg.notrusted && this.obj.runningCfg.notrusted[this.obj.pchCfg.vlan])
buf +=" "
else
buf +=" CHECKED "
buf +="/></td></tr>"
pModeLabel.innerHTML = "Make VLAN trusted";
pModeValue.innerHTML = buf;
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
var pModeLabel = document.getElementById('portModeLabelA3');
var pModeValue = document.getElementById('portModeValueA3');
var pModeVlan  = document.getElementById('portModeVlanA3');
pModeVlan.style.display = "";
var saclObj = new SACLSelection("vlansessaclselect");
var sessionVlanSelectObj = new VlanSelection("sessionVlan");
sessionVlanSelectObj.init();
sessionVlanSelectObj.single = true;
saclObj.items = saclSelectObj.items;
saclObj.isTableMode = false;
saclObj.isAll       = false;
saclObj.single      = true;
xHide = "";
pModeLabel.innerHTML = "VLAN Firewall Policy";
var buf = null;
if (this.obj.runningCfg && this.obj.runningCfg.acl)
buf = this.obj.runningCfg.acl[this.obj.pchCfg.vlan];
pModeValue.innerHTML = saclObj.show(this.obj.runningCfg && this.obj.runningCfg.acl && this.obj.runningCfg.acl[ this.obj.runningCfg.sessionPolicyVlanSingle ]);
pModeVlan.innerHTML = sessionVlanSelectObj.showAutoCompleteSection(this.obj.runningCfg && this.obj.runningCfg.sessionPolicyVlanSingle,'isLable',"","");
}
var vlanArrNode = new Array();
var dr = WebUtil.executeCommand("show vlan status");
if(null != dr) {
var mr = WebUtil.parseCliTable(dr);
for(var t=0; t< mr[0].rows.length; t++){
vlanArrNode.push(mr[0].rows[t][0]);
}
}
if(document.getElementsByName('vlanId_sel')[0]){
WebUtil.autoComplete('vlanId_sel',vlanArrNode,'allowSingle','');
}
if(document.getElementsByName('sessionVlan')[0]){
WebUtil.autoComplete('sessionVlan',vlanArrNode,'allowSingle','');
}
} else if(pMode[1].checked) {
var str = "";
var vlanObj1 = new VlanSelection("nativeVlanId");
vlanObj1.isTableMode = false;
vlanObj1.isAll       = false;
vlanObj1.single      = true;
vlanObj1.items = vlanSelectObj.items
var vlanObj2 = new VlanSelection("allowedVlanId");
vlanObj2.isTableMode = false;
vlanObj2.isAll       = true;
vlanObj2.items = vlanSelectObj.items
var vlanObj3 = new VlanSelection("disallowedVlanId");
vlanObj3.isTableMode = false;
vlanObj3.isAll       = false;
xHide = "none";
vlanObj3.items = vlanSelectObj.items
for(var pmi=1; pmi<4; pmi++) {
var pmlvm = document.getElementById("portModeLabel"+pmi);
var pmvvm = document.getElementById("portModeValue"+pmi);
var opchTrunk = this.obj.pchTrunk;
if(pmi == 1) {
pmlvm.innerHTML = "Native VLAN ID";
pmvvm.innerHTML = vlanObj1.showAutoCompleteSection((opchTrunk?opchTrunk.nativeVlan:""),"","","");
} else if(pmi == 2) {
pmlvm.innerHTML = "Allowed VLAN ID";
var helpMessage = 'Vlan IDs will be suggested from the list of Vlans configured.You can select one or more Vlans separated by comma. To select all Vlans, please type <b>all</b>.';
pmvvm.innerHTML = vlanObj2.showAutoCompleteSection("","",helpMessage,"");
if(opchTrunk && opchTrunk.allowedVlan) {
var vobj2 = document.getElementsByName("allowedVlanId")[0];
vobj2.value = (opchTrunk?opchTrunk.allowedVlan.toLowerCase():"");
}
} else if(pmi == 3) {
pmlvm.innerHTML = "Disallowed VLAN ID";
pmvvm.innerHTML = vlanObj3.showAutoCompleteSection("","","","");
}
}
var pModeLabel = document.getElementById('portModeLabelA2');
var pModeValue = document.getElementById('portModeValueA2');
pModeLabel.innerHTML = "Untrusted VLAN(s)";
var buf = "";
buf += "<table><tr><td><select name='untrustedVlan' style='width:120px;'size='5' onclick='portChView.onclickSelect(this)' >";
if (this.obj.runningCfg && this.obj.runningCfg.notrusted) {
var utvlist = this.obj.runningCfg.notrusted;
for (var key in utvlist) {
if(utvlist[key])
buf += "<option value='"+key+"'>"+key+"</option>";
}
}
buf += "</select></td></tr>";
buf += "<tr><td><div id='area6a'><input type=\"button\" name=\"addvlanbtn6\" value=\"New\" class=\"button\" onclick=\"portChView.addVlan6()\">&nbsp;";
buf += "<input type=\"button\" name=\"rmvvlanbtn6\" value=\"Remove\" class=\"button\" onclick=\"portChView.rmvVlan6()\" style='display:none'></div><div id='area6b'></td></tr></table>";
pModeValue.innerHTML = buf;
var pModeLabel = document.getElementById('portModeLabelA3');
var pModeValue = document.getElementById('portModeValueA3');
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)){
document.getElementById("portModeVlanA3").style.display = "none";
buf = "";
buf += "<table><tr><td><select name='policyVlan' style='width:120px;' size='5' onclick='portChView.onclickSelect(this)' >";
if (this.obj.runningCfg && this.obj.runningCfg.acl) {
var acllist = this.obj.runningCfg.acl;
for (var key in acllist) {
var val = key+","+acllist[key];
buf += "<option value='"+val+"'>"+val+"</option>";
}
}
buf += "</select></td></tr>";
buf += "<tr><td><div id='area7a'><input type=\"button\" name=\"addvlanbtn7\" value=\"New\" class=\"button\" onclick=\"portChView.addVlan7()\" >&nbsp;";
buf += "<input type=\"button\" name=\"editvlanbtn7\" value=\"Edit\" class=\"button\" onclick=\"portChView.addVlan7(3)\" style='display:none'>&nbsp;";
buf += "<input type=\"button\" name=\"rmvvlanbtn7\" value=\"Remove\" class=\"button\" onclick=\"portChView.rmvVlan7()\" style='display:none'></div><div id='area7b'></td></tr></table></td></tr>";
pModeLabel.innerHTML = "VLAN Firewall Policy";
pModeValue.innerHTML = buf
}
var vlanArrNode_trunk = new Array();
var dr = WebUtil.executeCommand("show vlan status");
if(null != dr) {
var mr = WebUtil.parseCliTable(dr);
for(var t=0; t< mr[0].rows.length; t++){
vlanArrNode_trunk.push(mr[0].rows[t][0]);
}
}
if(document.getElementsByName('nativeVlanId')[0]){
WebUtil.autoComplete('nativeVlanId',vlanArrNode_trunk,'allowSingle','');
}
if(document.getElementsByName('allowedVlanId')[0]){
WebUtil.autoComplete('allowedVlanId',vlanArrNode_trunk,'allowMultiple','allStrAllow');
}
if(document.getElementsByName('disallowedVlanId')[0]){
WebUtil.autoComplete('disallowedVlanId',vlanArrNode_trunk,'allowMultiple','allStrAllow');
}
}
for(var pchi=0; pchi<pchMode.length; pchi++) {
var pchvm = document.getElementById(pchMode[pchi]);
if(pMode[0].checked) {
if(pchi == 0 )
pchvm.style.display = "";
else if (pchi < 4)
pchvm.style.display = "none";
} else if(pMode[1].checked) {
if(pchi == 0 )
pchvm.style.display = "none";
else if (pchi < 4)
pchvm.style.display = "";
}
}
}
this.popPortChValues = function() {
var port_mode = null;
for(var i=0; i<this.inputArray.length; i++) {
var vm = document.getElementsByName(this.inputArray[i]);
switch(this.inputArray[i]) {
case "portEnable":
vm[0].checked = (this.obj.pchCfg.status == "up");
break;
case "portTrusted":
vm[0].checked = this.obj.pchCfg.isTrusted;
break;
case "portDesc":
vm[0].value = "";
if(this.obj.pchCfg.pchdescp)
vm[0].value = this.obj.pchCfg.pchdescp;
break;
case "sptCost":
vm[0].value = "";
if(this.obj.pchSpTree)
vm[0].value = this.obj.pchSpTree.cost;
else {
vm[0].style.backgroundColor = WebUtil.disabledColor;
vm[0].disabled = true;
}
break;
case "sptPriority":
vm[0].value = "";
if(this.obj.pchSpTree)
vm[0].value = this.obj.pchSpTree.priority;
else {
vm[0].style.backgroundColor = WebUtil.disabledColor;
vm[0].disabled = true;
}
break;
case "sptEnable":
if(this.obj.pchSpTree)
{
if(this.obj.pchSpTree.status=='Off')
vm[0].checked = false;
else if(this.obj.pchSpTree.status=='Discarding' && (this.obj.pchSpTree.pfast == 'Disable' || this.obj.pchSpTree.pfast == 'Enable'))
vm[0].checked = true;
else if(this.obj.pchSpTree.status=='Forwarding' && (this.obj.pchSpTree.pfast == 'Disable' || this.obj.pchSpTree.pfast == 'Enable'))
vm[0].checked = true;
}
break;
case "sptPortFast":
if(this.obj.pchSpTree)
{
vm[0].checked = (this.obj.pchSpTree.pfast == 'Disable')?false:true;
}
break;
case "sptBpduGuard":
if(this.obj.pchSpTree)
{
vm[0].checked = (this.obj.pchSpTree.bpduGuard == 'Disable')?false:true;
}
break;
case "roleSelect":
if(this.obj.runningCfg) {
for(var k=0; k<vm[0].options.length; k++) {
if(vm[0].options[k].value == this.obj.runningCfg.role)
break;
}
if(k < vm[0].options.length)
vm[0].options[k].selected = true;
}
break;
case "firewallTraffic":
if(this.obj.runningCfg) {
var _tr = this.obj.runningCfg.traffic;
if(_tr == "in")
vm[0].checked = true;
else if(_tr == "out")
vm[1].checked = true;
else
vm[2].checked = true;
}
break;
case "portMode":
port_mode = vm;
if(this.obj.pchTrunk) {
vm[1].checked = true;
this.obj.opchMode = "trunk";
} else {
vm[0].checked = true;
this.obj.opchMode = "access";
}
break;
case "xSecVlanId":
break;
case "jumboMtu":
vm[0].checked = this.obj.pchCfg.jumboMtu;
break;
}
}
}
this.setSptFields = function() {
var sptArray = new Array("sptCost", "sptPriority", "sptPortFast", "sptBpduGuard");
var sptEn    = document.getElementsByName("sptEnable")[0];
for(var i=0; i<sptArray.length; i++) {
var vm = document.getElementsByName(sptArray[i])[0];
vm.disabled = !sptEn.checked;
vm.style.backgroundColor = !sptEn.checked ? WebUtil.disabledColor : WebUtil.enabledColor;
}
}
this.popPortChXsecValues = function(port_mode) {
var tableElem = document.getElementById(this.tableElemId);
var isShowAll = !port_mode[1].checked;
var str = "";
var counter = 0;
var addable = new Array();
var mcont   = new Array();
var flags = new Array();
var handler = new Array();
flags["add"] = true;
flags["modify"] = false;
flags["delete"] = true;
handler["modify"] = "";
handler["delete"] = "portChannel.onDeleteRow";
handler["add"] = "";
if(isShowAll) {
addable = new Array(true, true, true, true);
this.header  = new Array("MAC Address", "Key", "VLAN IDs", "MTU");
mcont = new Array(true, false, true, true);
} else {
addable = new Array(true, true);
this.header  = new Array("MAC Address");
mcont = new Array(true);
}
this.tbl = new lightTableObj("xsecP2pLightTable", "master", this.header, flags, handler, addable, this.obj.xsecCfg);
this.tbl.tableObj.showContent = mcont;
this.tbl.evtHandler = this;
tableElem.innerHTML = this.tbl.show();
}
this.onCancel = function() {
var tableElem = document.getElementById(this.tableElemId);
tableElem.innerHTML = this.tbl.show();
}
this.onDeleteRow = function(index) {
if(!confirm("Are you sure you want to delete?")) return;
var tableElem = document.getElementById(this.tableElemId);
this.tbl.delRow(index);
tableElem.innerHTML = this.tbl.show();
}
this.addNewRow = function(id) {
var str = "";
str += "<table class='datatable' width='100%'><tbody>";
str += "<tr><td width='20%'><input type='text' name='xsecP2pMacAddr' /></td>";
str += "<td width='20%'><input type='password' name='xsecP2pKey' /></td>";
str += "<td width='20%'><input type='text' name='xsecP2pVlanIds' /></td>";
str += "<td width='20%'><input type='text' name='xsecP2pMtu' /></td>";
str += "<td width='20%'><input type='button' class='button' value=' Add ' onClick='portChannel.onAddRow()' />&nbsp;<input type='button' class='button' value=' Cancel ' onClick='portChannel.onCancel()' /></td></tr>";
str += "</tbody></table>";
for(var i=0; i<this.tbl.tableObj.header.length; i++)
str += "<input type='hidden' value='' name='txt_"+id+"_"+WebUtil.rSpace(this.tbl.tableObj.header[i])+"' />";
return str;
}
this.onAddRow = function() {
var macRegExp = new RegExp("^[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}$");
var tableElem = document.getElementById(this.tableElemId);
var rowData = new Array();
var macAddr = document.getElementsByName("xsecP2pMacAddr")[0];
var xsecKey = document.getElementsByName("xsecP2pKey")[0];
var vlanIds = document.getElementsByName("xsecP2pVlanIds")[0];
var mtu     = document.getElementsByName("xsecP2pMtu")[0];
if(!macAddr.value.match(macRegExp)) {
alert("Please provide a valid MAC Address.");
macAddr.select();
return;
}
if(xsecKey.value.length != 16) {
alert("XSec Key length should be 16 bytes.");
xsecKey.select();
return;
}
if (WebUtil.checkInvalidPasswd(xsecKey)) {
return;
}
if(vlanIds.value.length <= 0) {
alert("Please provide VLAN IDs.");
vlanIds.select();
return;
}
var ltObj   = this.tbl.tableObj;
var ltMacAddr = document.getElementsByName("txt_"+ltObj.id+"_"+WebUtil.rSpace(ltObj.header[0]))[0];
var ltXsecKey = document.getElementsByName("txt_"+ltObj.id+"_"+WebUtil.rSpace(ltObj.header[1]))[0];
var ltVlanIds = document.getElementsByName("txt_"+ltObj.id+"_"+WebUtil.rSpace(ltObj.header[2]))[0];
var ltMtu     = document.getElementsByName("txt_"+ltObj.id+"_"+WebUtil.rSpace(ltObj.header[3]))[0];
ltMacAddr.value = macAddr.value;
ltXsecKey.value = xsecKey.value;
ltVlanIds.value = vlanIds.value;
ltMtu.value     = mtu.value;
this.tbl.addRow();
tableElem.innerHTML = this.tbl.show();
}
this.postAddNewRow = function(txtFieldName) {
}
this.show = function(sval, errmsg) {
var str = "";
var vm = document.getElementById("displayArea");
portselection.callFromVlan1Conf = true;
str = "<table class='body' cellpadding='0' cellspacing='0'><tr class='main'><td class='main-content'>";
str += WebUtil.headerWithHelp("<h2 class='sectiontitle'><em>Network > </em> Port-Channel</h2>", "help_basic.html#Port");
str += ConfigSwitchHeader.getPortHeaderHTML("ch");
str += "<div id='tabcontentscontainer'>";
str += "<table><tbody><tr><td class='labelcell'>Port-Channel ID</td>";
str += "<td><select name='portChannelId' onChange='portChannel.showCfgPortCh()'>";
for(var i=0; i<8; i++)
str += "<option value='"+i+"' "+(i==sval?"selected":"")+">"+i+"</option>";
str += "</select>";
str += "</td></tr></tbody></table>";
str += "<div id='pchDisplayArea'>";
str += "<div id='pchPortSelection'></div>";
str += "<div id='pchCfg'></div>";
str += "</div><br />";
str += WebUtil.showApplyCommandBar("&nbsp;", "portChannel.toggleCommands(this)", "portChannel.onApply()");
str += "</div>";
str += "</td></tr></table>";
if(vm) {
vm.innerHTML = str;
ArciNavList.setActive( "Ports" );
this.showCfgPortCh();
if (errmsg) {
var vm = document.getElementById("result");
if (vm)
vm.innerHTML = errmsg;
}
} else {
return str;
}
}
this.displayResult = function(str, isOk) {
str = (str == "") ? "&nbsp;" : str;
var vm = document.getElementById("result");
var fontclr = (!isOk) ? "<font color='red'>" : "<font color='blue'>";
vm.innerHTML = fontclr+str+"</font>";
}
this.isSamePortType = function(obj) {
var flag = true;
var msg  = "";
var ptype = "";
for(var i=0; i<obj.length; i++) {
if(ptype == "") {
ptype = this.portStatus[obj[i]].ptype;
} else {
if(ptype != this.portStatus[obj[i]].ptype) {
flag = false;
msg = "Slot/Port: "+obj[i]+" speed does not match Port-Channel "+this.obj.pchCfg.pcid+" member ports";
break;
}
}
}
return new Array(flag, msg);
}
this.buildCommands = function(isView) {
this.displayResult("");
if(!this.portStatus)
this.portStatus = this.getPortStatus();
var cmds  = new Array();
var prefixCmd = "interface port-channel "+this.obj.pchCfg.pcid;
var wspace = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
var errStr= "";
var pslot = portselection.prevselect;
var tpcmd = "";
var oSelPorts = this.obj.pchCfg.memberPort;
var isSameType = this.isSamePortType(pslot);
if(cmds.length == 0 && isView)
cmds[cmds.length] = prefixCmd;
if(isSameType[0]) {
for(var a=0; a<pslot.length; a++) {
var pslot_type = this.portStatus[pslot[a]].ptype;
if(!oSelPorts[pslot[a]]) {
tpcmd = (isView) ? wspace+"add ":prefixCmd+" add ";
tpcmd += (pslot_type == "FE") ? "fastethernet " : "gigabitethernet ";
tpcmd += pslot[a];
cmds[cmds.length] = tpcmd;
}
}
} else {
this.displayResult(isSameType[1]);
return new Array();
}
for(var ospKey in oSelPorts) {
var pslot_type = oSelPorts[ospKey].ptype;
var found = false;
for(var b=0; b<pslot.length; b++) {
if(pslot[b] == ospKey) {
found = true;
break;
}
}
if(!found) {
tpcmd = (isView) ? wspace+"del ":prefixCmd+" del ";
tpcmd += (pslot_type == "FE") ? "fastethernet " : "gigabitethernet ";
tpcmd += ospKey;
cmds[cmds.length] = tpcmd;
}
}
for(var c=0; c<this.inputArray.length; c++) {
var vm = document.getElementsByName(this.inputArray[c]);
switch(this.inputArray[c]) {
case "portEnable":
var opEnable = (this.obj.pchCfg.status == "up");
var npEnable = vm[0].checked;
if(npEnable != opEnable) {
if(npEnable)
cmds[cmds.length] = (isView) ? wspace+"no shutdown" : prefixCmd+" no shutdown";
else
cmds[cmds.length] = (isView) ? wspace+"shutdown" : prefixCmd+" shutdown";
}
break;
case "portDesc":
if (vm[0].value !== this.obj.pchCfg.pchdescp){
if (vm[0].value !== ""){
tpcmd = (isView) ? wspace+"description " : prefixCmd+" description ";
tpcmd += "\""+vm[0].value+"\"";
cmds[cmds.length] = tpcmd;
} else {
tpcmd = (isView) ? wspace+"no description" : prefixCmd+" no description";
cmds[cmds.length] = tpcmd;
}
}
break;
case "portTrusted":
if(vm[0].checked != this.obj.pchCfg.isTrusted) {
if(vm[0].checked)
cmds[cmds.length] = (isView) ? wspace+"trusted" : prefixCmd+" trusted";
else
cmds[cmds.length] = (isView) ? wspace+"no trusted" : prefixCmd+" no trusted";
}
break;
case "jumboMtu":
if(vm[0].checked != this.obj.pchCfg.jumboMtu) {
if(vm[0].checked)
cmds[cmds.length] = (isView) ? wspace+"jumbo" : prefixCmd+" jumbo";
else
cmds[cmds.length] = (isView) ? wspace+"no jumbo" : prefixCmd+" no jumbo";
}
break;
case "sptCost":
if(this.obj.pchSpTree && vm[0].value != this.obj.pchSpTree.cost) {
if(!vm[0].value.match(this.intRegExp) || parseInt(vm[0].value) < 1 || parseInt(vm[0].value) > 65535) {
this.displayResult("Invalid Input for Spanning Tree Cost (Range: 1-65535)");
vm[0].select();
return new Array();
} else {
tpcmd = (isView) ? wspace+"spanning-tree cost " : prefixCmd+" spanning-tree cost ";
tpcmd += vm[0].value;
cmds[cmds.length] = tpcmd;
}
}
break;
case "sptPriority":
if(this.obj.pchSpTree && vm[0].value != this.obj.pchSpTree.priority) {
if(!vm[0].value.match(this.intRegExp) || parseInt(vm[0].value) < 0 || parseInt(vm[0].value) > 255) {
this.displayResult("Invalid Input for Spanning Tree Priority (Range: 0-255)");
vm[0].select();
return new Array();
} else {
tpcmd = (isView) ? wspace+"spanning-tree port-priority " : prefixCmd+" spanning-tree port-priority ";
tpcmd += vm[0].value;
cmds[cmds.length] = tpcmd;
}
}
break;
case "sptEnable":
var compStpEnable=vm[0].checked?"":"disabled";
if(this.obj.pchSpTree&& compStpEnable!=globalSpanningTreeStatus) {
if(vm[0].checked)
cmds[cmds.length] = (isView) ? wspace+"spanning-tree" : prefixCmd+" spanning-tree";
else if(!vm[0].checked)
cmds[cmds.length] = (isView) ? wspace+"no spanning-tree" : prefixCmd+" no spanning-tree";
}
break;
case "sptPortFast":
var compSptPortFast=vm[0].checked?"Enable":"Disable";
if(!vm[0].disabled){
if(this.obj.pchSpTree && compSptPortFast != this.obj.pchSpTree.pfast) {
if(vm[0].checked) {
cmds[cmds.length] = (isView) ? wspace+"spanning-tree portfast" : prefixCmd+" spanning-tree portfast";
} else {
cmds[cmds.length] = (isView) ? wspace+"no spanning-tree portfast" : prefixCmd+" no spanning-tree portfast";
}
}
}
break;
case "sptBpduGuard":
var compSptBPDUGuard=vm[0].checked?"Enable":"Disable";
if(!vm[0].disabled){
if(this.obj.pchSpTree && compSptBPDUGuard != this.obj.pchSpTree.bpduGuard) {
if(vm[0].checked) {
cmds[cmds.length] = (isView) ? wspace+"spanning-tree bpduguard" : prefixCmd+" spanning-tree bpduguard";
} else {
cmds[cmds.length] = (isView) ? wspace+"no spanning-tree bpduguard" : prefixCmd+" no spanning-tree bpduguard";
}
}
}
break;
case "portMode":
if(vm[0].checked) {
var vlanIds = document.getElementsByName("vlanId_sel")[0];
var swmode = "switchport mode access";
if(this.obj.opchMode != "access")
cmds[cmds.length] = (isView) ? wspace+swmode : prefixCmd+" "+swmode;
if(!vlanIds.value.match(this.intRegExp) && vlanIds.value !="")  {
this.displayResult("Invalid Input for VLAN ID");
vm[0].select();
return new Array();
} else if(this.obj.pchCfg.vlan != vlanIds.value){
if (vlanIds.value!=""){
var swvlan = "switchport access vlan ";
tpcmd = (isView) ? wspace+swvlan : prefixCmd+" "+swvlan;
cmds[cmds.length] = tpcmd+vlanIds.value;
} else {
var commd="no switchport access vlan ";
tpcmd = (isView) ? wspace+commd : prefixCmd+" "+commd;
cmds[cmds.length] =tpcmd;
}
}
} else if(vm[1].checked) {
var naVlan = document.getElementsByName("nativeVlanId")[0];
var alVlan = document.getElementsByName("allowedVlanId")[0];
var daVlan = document.getElementsByName("disallowedVlanId")[0];
var trmode = "switchport mode trunk";
var trvlan = " switchport trunk ";
var isAdded = (this.obj.opchMode == "trunk");
var isNeeded = true;
if(!this.obj.pchTrunk || naVlan.value != this.obj.pchTrunk.nativeVlan) {
if(!isAdded) {
isAdded = true;
cmds[cmds.length] = (isView) ? wspace+trmode : prefixCmd+" "+trmode;
}
tpcmd = trvlan+"native vlan ";
if(naVlan.value != "")
cmds[cmds.length] = (isView) ? wspace+tpcmd+naVlan.value : prefixCmd+" "+tpcmd+naVlan.value;
else {
if(this.obj.pchTrunk != null && naVlan.value == "")
cmds[cmds.length] = (isView) ? wspace+"no "+tpcmd : prefixCmd+" no "+tpcmd;
}
}
var oldallowedVlan="";
if(this.obj.pchTrunk&&this.obj.pchTrunk.allowedVlan)
oldallowedVlan=this.obj.pchTrunk.allowedVlan.toLowerCase();
if(!this.obj.pchTrunk || alVlan.value !=oldallowedVlan ) {
if(!isAdded) {
isAdded = true;
cmds[cmds.length] = (isView) ? wspace+trmode : prefixCmd+" "+trmode;
}
tpcmd = trvlan+"allowed vlan ";
if(alVlan.value != "") {
if(alVlan.value == "all") {
if(daVlan.value != "") {
tpcmd += "except "+daVlan.value;
isNeeded = false;
} else {
tpcmd += "all";
}
} else {
tpcmd += alVlan.value;
}
cmds[cmds.length] = (isView) ? wspace+tpcmd : prefixCmd+" "+tpcmd;
} else {
if(this.obj.pchTrunk != null && alVlan.value != "")
cmds[cmds.length] = (isView) ? wspace+"no "+tpcmd : prefixCmd+" no "+tpcmd;
}
}
if(daVlan.value != "" && isNeeded) {
if(!isAdded) {
isAdded = true;
cmds[cmds.length] = (isView) ? wspace+trmode : prefixCmd+" "+trmode;
}
tpcmd = trvlan + "allowed vlan remove ";
cmds[cmds.length] = (isView) ? wspace+tpcmd+daVlan.value : prefixCmd+tpcmd+daVlan.value;
}
}
break;
case "roleSelect":
var rscmd = "ip access-group ";
var selTraffic = document.getElementsByName("firewallTraffic");
if(this.obj.runningCfg && this.obj.runningCfg.role) {
var selPolicy  = vm[0].options[vm[0].selectedIndex].value;
if(this.obj.runningCfg.role != selPolicy) {
var isDel = (selPolicy == "");
if(!isDel) {
tpcmd = (isView) ? wspace+rscmd : prefixCmd+" "+rscmd;
tpcmd += "\""+selPolicy+"\" ";
if(selTraffic[0].checked)
tpcmd += "in";
else if(selTraffic[1].checked)
tpcmd += "out";
else if(selTraffic[2].checked)
tpcmd += "session";
} else {
tpcmd = (isView) ? wspace+"no "+rscmd : prefixCmd+" no "+rscmd;
tpcmd += "\""+this.obj.runningCfg.role+"\"";
tpcmd += this.obj.runningCfg.traffic;
}
cmds[cmds.length] = tpcmd;
}
} else {
if(vm[0].options[vm[0].selectedIndex].value != "") {
tpcmd = (isView) ? wspace+rscmd : prefixCmd+" "+rscmd;
tpcmd += "\""+vm[0].options[vm[0].selectedIndex].value+"\" ";
if(selTraffic[0].checked)
tpcmd += "in";
else if(selTraffic[1].checked)
tpcmd += "out";
else if(selTraffic[2].checked)
tpcmd += "session";
cmds[cmds.length] = tpcmd;
}
}
break;
case "untrustedVlan":
case "tvlan":
var cname = this.inputArray[c];
var vm1 = document.getElementsByName(cname)[0];
if(vm1!=null)
{
var utvs = null;
if (this.obj.runningCfg && this.obj.runningCfg.notrusted) {
utvs = this.obj.runningCfg;
}
if (cname == "tvlan") {
var vlanIds = document.getElementsByName("vlanId_sel")[0];
if(utvs){
if (!utvs.notrusted && !vm1.checked ) {
rscmd = "no trusted vlan "+vlanIds.value;
cmds[cmds.length] = (isView) ? wspace + rscmd :  prefixCmd + " " + rscmd ;
}
}
} else {
for (var i=0; i<vm1.options.length; i++) {
if(utvs){
if (!utvs.notrusted && !utvs.notrusted[vm1.options[i].value]) {
rscmd = "no trusted vlan "+vm1.options[i].value;
cmds[cmds.length] = (isView) ? wspace + rscmd :  prefixCmd + " " + rscmd ;
}
}
}
}
if (utvs) {
if (cname == "tvlan") {
for (var key in utvs.notrusted) {
var vlanIds = document.getElementsByName("vlanId_sel")[0];
if(vm1.checked) {
if( !utvs.trusted ) {
rscmd = "trusted vlan "+ vlanIds.value ;
} else {
rscmd = "trusted vlan \""+ utvs.trusted +","+ vlanIds.value +"\"";
}
}
else if(!vm1.checked)
rscmd = "no trusted vlan " + vlanIds.value;
if (key!=vlanIds.value) continue;
if (utvs.notrusted[key]==vm1.checked) {
cmds[cmds.length] = (isView) ? wspace + rscmd :  prefixCmd + " " + rscmd ;
}
}
} else {
var tVlaList = new Array();
var uVlaList = new Array();
for (var key in utvs.notrusted) {
var found = false;
for (var i=0; i<vm1.options.length; i++) {
if (vm1.options[i].value == key) {
found=true;
break;
}
}
if (!found) {
if(utvs.notrusted[key])
tVlaList[tVlaList.length] = key;
} else {
rscmd = "no trusted vlan "+ key;
if(!utvs.notrusted[key] || !utvs.trusted)
uVlaList[uVlaList.length] = rscmd;
}
}
if(!utvs.trusted && tVlaList.length>0) {
cmds[cmds.length] = (isView) ? wspace + " trusted vlan 1-4094" :  prefixCmd + " trusted vlan \"1-4094" +"\"";
} else if(utvs.trusted && tVlaList.length>0) {
rscmd = "trusted vlan \""+ utvs.trusted;
for(var i=0; i<tVlaList.length; i++) {
rscmd += ","+ tVlaList[i];
}
cmds[cmds.length] = (isView) ? wspace + rscmd + "\"" :  prefixCmd + " " + rscmd + "\"";
}
for(var i=0; i<uVlaList.length; i++) {
cmds[cmds.length] = (isView) ? wspace + uVlaList[i] :  prefixCmd + " " + uVlaList[i];
}
}
}  else if(cname == "tvlan") {
var vlanIds = document.getElementsByName("vlanId_sel")[0];
if(!vlanIds.value.match(this.intRegExp) || vlanIds.value =="")  {
} else {
if(this.obj.pchCfg.vlan == vlanIds.value){
var swvlan = "switchport access vlan ";
tpcmd = (isView) ? wspace+swvlan : prefixCmd+" "+swvlan;
cmds[cmds.length] = tpcmd+vlanIds.value;
}
if(vm1.checked) {
rscmd = "trusted vlan "+ vlanIds.value ;
} else {
rscmd = "no trusted vlan "+ vlanIds.value ;
}
cmds[cmds.length] = (isView) ? wspace + rscmd :  prefixCmd + " " + rscmd ;
}
}
}
break;
case "vlansessaclselect":
case "policyVlan":
var cname = this.inputArray[c];
var vm2 = document.getElementsByName(cname)[0];
if(vm2!=null)
{
var acl = null;
if (this.obj.runningCfg && this.obj.runningCfg.acl) {
acl = this.obj.runningCfg.acl;
}
var aclregexp = new RegExp("^([0-9]+),(.*)");
if (cname == "vlansessaclselect") {
var vlanIds = document.getElementsByName("sessionVlan")[0];
var noCmdExec = false;
var IPCmdEXec = false;
if (vm2.value=="")
{
if( acl && acl[vlanIds.value]) {
rscmd = "no ip access-group \""+acl[vlanIds.value]+"\" session vlan "+vlanIds.value;
cmds[cmds.length] = (isView) ? wspace + rscmd :  prefixCmd + " " + rscmd ;
noCmdExec = true;
}
}
else{
if(!(!acl || !acl[vlanIds.value]|| (acl[vlanIds.value]!=vm2.value && vm2.value!="" )))
{
break;
}
var found = false;
if (acl) {
var vlanIds = document.getElementsByName("sessionVlan")[0].value;
var policyacl = document.getElementsByName("vlansessaclselect")[0].value;
for (var i=0; i<acl.length; i++) {
if (acl[i] && (i != vlanIds || acl[i] != policyacl)) {
rscmd = "no ip access-group \""+ acl[i] +"\" session vlan "+ i;
cmds[cmds.length] = (isView) ? wspace + rscmd :  prefixCmd + " " + rscmd ;
}
}
}
vlanIds = document.getElementsByName("sessionVlan")[0];
if( !acl || !acl[vlanIds.value]|| (acl[vlanIds.value]!=vm2.value && vm2.value!="" )) {
if (!vlanIds.value.match(/[0-9]+/)) {
alert("No vlan selected.")
vlanIds.select();
return 0;
}
if (vlanIds.value.match(',') || vlanIds.value.match(';')) {
alert("Only one vlan allowed.")
vlanIds.select();
return 0;
}
rscmd = "ip access-group \""+vm2.value+"\" session vlan "+vlanIds.value;
IPCmdEXec = true;
cmds[cmds.length] = (isView) ? wspace + rscmd :  prefixCmd + " " + rscmd ;
}
}
} else {
for (var i=0; i<vm2.options.length; i++) {
var aclarray = vm2.options[i].value.match(aclregexp);
if (aclarray) {
if (!acl || !acl[aclarray[1]] || acl[aclarray[1]]!=aclarray[2]) {
rscmd = "ip access-group \""+aclarray[2]+"\" session vlan "+aclarray[1];
cmds[cmds.length] = (isView) ? wspace + rscmd :  prefixCmd + " " + rscmd ;
}
}
}
}
if (acl) {
if(cname == "policyVlan") {
for(var key in acl){
var found = false;
for(var optcount = 0;optcount<vm2.options.length;optcount++){
var aclarray = vm2.options[optcount].value.match(aclregexp);
if(aclarray[1] == key){
found = true;
break;
}
}
if(!found){
rscmd = "no ip access-group \""+acl[key]+"\" session vlan "+key;
cmds[cmds.length] = (isView) ? wspace + rscmd :  prefixCmd + " " + rscmd ;
}
}
}
}
}
break;
}
}
if(this.isXsecLisenced) {
var xsec_vlan = document.getElementsByName("xSecVlanId")[0];
var sel_xsec_vlan = xsec_vlan.options[xsec_vlan.selectedIndex].value;
if(sel_xsec_vlan != "--none--") {
tpcmd = (isView) ? wspace : prefixCmd+" ";
tpcmd += "xsec vlan "+sel_xsec_vlan;
cmds[cmds.length] = tpcmd;
}
var xscmd = "xsec point-to-point ";
var nRows = this.tbl.getData();
var oRows = (this.obj.xsecCfg) ? this.obj.xsecCfg : new Array();
var found = false;
for(var d=0; d<oRows.length; d++) {
found = false;
for(var e=0; e<nRows.length; e++) {
if(oRows[d][this.header[0]] == nRows[e][this.header[0]]) {
found = true; break;
}
}
if(!found) {
cmds[cmds.length] = (isView) ? wspace+"no "+xscmd+oRows[d][this.header[0]] : prefixCmd+" no "+xscmd+oRows[d][this.header[0]];
}
}
for(var f=0; f<nRows.length; f++) {
found = false;
for(var g=0; g<oRows.length; g++) {
if(nRows[f][this.header[0]] == oRows[g][this.header[0]]) {
found = true; break;
}
}
if(!found) {
var prefix = (isView) ? wspace : prefixCmd+" ";
cmds[cmds.length] = prefix+xscmd+nRows[f][this.header[0]]+" \""+(!isView?WebUtil.fixpasswdCMD(nRows[f][this.header[1]]):"******")+"\" allowed vlan "+nRows[f][this.header[2]]+" "+(nRows[f][this.header[3]]?nRows[f][this.header[3]]:"");
}
}
}
return cmds;
}
this.disablePortChannelSelection = function(isDisable) {
var inputArray = document.getElementsByTagName("input");
for(var i=0; i<inputArray.length; i++) {
if(inputArray[i].className == "port-button" ||
inputArray[i].className == "gigport-button") {
inputArray[i].disabled = isDisable;
}
}
}
this.toggleCommands = function(srcElem) {
var vm_cmd = document.getElementById("commands");
if(vm_cmd.style.display == "block") {
vm_cmd.style.display = "none";
srcElem.innerHTML = "View Commands";
} else {
var cmds = this.buildCommands(true);
var strcmds = "";
for(var i=0; i<cmds.length; i++) {
strcmds += cmds[i]+"<br />";
}
if(cmds.length <= 1)
strcmds = WebUtil.noChangeMsg;
else
strcmds += "!";
vm_cmd.style.display = "block";
vm_cmd.innerHTML = strcmds;
srcElem.innerHTML = "Hide Commands";
}
}
this.onApply = function() {
var cmds = this.buildCommands();
var pId  = document.getElementsByName("portChannelId")[0];
var msg  = "";
for(var i=0; i<cmds.length; i++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmds[i]);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var errstr   = WebUtil.isError(dataNode);
if(errstr) {
if(msg.length == 0) msg = "<font color='red'>";
msg += errstr+"<br />";
}
}
if(cmds.length >0){
if(msg.length == 0)
msg = "<font color='blue'>Configuration Changes Applied Successfully</font>";
else
msg += "</font>";
this.show(pId.options[pId.selectedIndex].value, msg);
}
}
}
portchannel.prototype = new tableEventHandler("evtportchannel");
ArciHelper.getBasicInfo();
var portChannel = new portchannel();
function portchview() {
this.minPortCh = 0;
this.maxPortCh = 7;
this.selectedPc = new Array();
this.display = function() {
ApView.createSideTree("Ports");
var vm = document.getElementById("displayArea");
var str = "";
str += "<h2 class='sectiontitle'><em>"+WebUtil.switchKeyword+" > </em>Port-Channel</h2>";
str += portmap.getMonPortHeaderHTML("mon_pch");
str += "<div id='tabcontentscontainer'>";
str += "<div id='portChDisplayArea'></div>";
str += "<div id='toolbar' class='containerheader'></div>";
str += "</div>";
if(vm) {
vm.innerHTML = str;
this.showPortCh();
this.addToolbar();
this.setSelectedPortCh();
} else {
return str;
}
}
this.getTotalSelectedPortCh = function() {
var count = 0;
for(key in this.selectedPc) {
if(this.selectedPc[key])
count+=1;
}
return count;
}
this.getSelectedPortChObj = function(isCfg, isSpt, isTrunk, isLACP) {
var obj = new Array();
for(key in this.selectedPc) {
if(this.selectedPc[key]) {
var oLen = obj.length;
obj[oLen] = new Object();
if(isCfg)
obj[oLen].pchObj = portChannel.getPortChannelObj(key);
else
obj[oLen].pchObj = portChannel.getPortChannelObj(key, true);
if(isSpt) {
obj[oLen].pchSpt = portChannel.getPortChSpanTree(key);
obj[oLen].pchIntSpt = portChannel.getInterfacePcSpanTree(key);
}
if(isTrunk)
obj[oLen].pchTr = portChannel.getPortChTrunk(key);
if(isLACP)
obj[oLen].pchLACP = portChannel.getPortChLACP(key);
}
}
return obj;
}
this.setSelectedPortCh = function() {
for(var i=this.minPortCh; i<=this.maxPortCh; i++) {
var vm = document.getElementsByName("pchId_"+i)[0];
if(this.selectedPc[i])
vm.style.backgroundColor = portmap.selPortColor;
else
vm.style.backgroundColor = portmap.portColor;
}
}
this.onPortChClick = function(pchId) {
if(!this.selectedPc[pchId])
this.selectedPc[pchId] = true;
var vm = document.getElementsByName("pchId_"+pchId)[0];
if(vm.style.backgroundColor.nospace() != portmap.selPortColor) {
vm.style.backgroundColor = portmap.selPortColor;
} else {
vm.style.backgroundColor = portmap.portColor;
this.selectedPc[pchId] = false;
}
}
this.onSelectAllPortCh = function() {
for(var i=this.minPortCh; i<=this.maxPortCh; i++) {
var vm = document.getElementsByName("pchId_"+i)[0];
vm.style.backgroundColor = portmap.selPortColor;
this.selectedPc[i] = true;
}
}
this.onClearAllPortCh = function() {
for(var i=this.minPortCh; i<=this.maxPortCh; i++) {
var vm = document.getElementsByName("pchId_"+i)[0];
vm.style.backgroundColor = portmap.portColor;
this.selectedPc[i] = false;
}
}
this.showPortCh = function() {
var vm = document.getElementById("portChDisplayArea");
var str = "";
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Port-Channel Selection</h3></div>";
str += "<div id='tabcontentscontainer'>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>Port-Channel ID</td><td>";
for(var a=this.minPortCh; a<=this.maxPortCh; a++) {
str += "<input type='button' class='port-button' name='pchId_"+a+"' value=' "+a+" ' onClick='portChView.onPortChClick("+a+")' />&nbsp;";
}
str += "</td></tr>";
str += "<tr><td colspan='2'>&nbsp;</td></tr>";
str += "<tr><td colspan='2' align='center'>";
str += "<input type='button' class='port-button' onClick='portChView.onSelectAllPortCh()' />&nbsp;<label id='onSelAllPc'>Select All</label>&nbsp;&nbsp;&nbsp;&nbsp;<input type='button' class='port-button' onClick='portChView.onClearAllPortCh()' />&nbsp;<label id='onClAllPc'>Clear All</label>";
str += "</td></tr>";
str += "</tbody></table></div>";
str += "</div>";
if(vm)
vm.innerHTML = str;
else
return str;
}
this.genericShow = function(mode, divId) {
var str   = "";
var cmstr = "";
var title = "";
var obj   = null;
var count = this.getTotalSelectedPortCh();
var vm = (!divId) ? document.getElementById("displayArea") : document.getElementById(divId);
if(count == 0) {
alert("Please select a Port-Channel.");
return;
}
var isSingle = (count == 1);
if(mode == "status") {
title = "Status";
obj   = this.getSelectedPortChObj(true, true, false, true);
cmstr = this.genStatusShow(obj, isSingle);
} else if(mode == "profile") {
title = "Profile";
obj   = this.getSelectedPortChObj(true, true, true);
cmstr = this.genProfileShow(obj, isSingle);
} else if(mode == "activity") {
title = "Activity";
obj   = this.getSelectedPortChObj(false);
cmstr = this.genActivityShow(obj, isSingle);
} else if(mode == "diagnostics") {
title = "Diagnostics";
obj   = this.getSelectedPortChObj(true);
cmstr = this.genDiagnosticShow(obj, isSingle);
}
str = "<div id='titlenbuttons'>";
str += "<h2 class='sectiontitle'><em>"+WebUtil.switchKeyword+" > Port-Channel > </em>"+title+"</h2>";
str += "<div id='toppagebuttons'><input type='button' class='button' value=' Back ' onClick='portChView.display()' /></div>";
str += "</div>";
str += portmap.getMonPortHeaderHTML("mon_pch");
str += "<div id='tabcontentscontainer'>";
str += cmstr;
if(vm) {
var tvm = document.getElementById("toolbar");
tvm.style.display = "none";
vm.innerHTML = str;
} else
return str;
}
this.genStatusShow = function(obj, isSingle) {
var str = "";
if(isSingle) {
str += "<table class='datatable' width='100%'><tbody>";
str += "<tr><td valign='top' width='50%'>";
if(obj[0].pchObj) {
var pcObj = obj[0].pchObj;
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>General</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>Operational Status</td>";
str += "<td>"+pcObj.status+"</td></tr>";
str += "<tr><td class='labelcell'>Counters Last Changed</td>";
str += "<td>"+pcObj.clearDay+" day "+pcObj.clearHr+" hr "+pcObj.clearMin+" min "+pcObj.clearSec+" sec</td></tr>";
str += "<tr><td class='labelcell'>Link Status Last Changed</td>";
str += "<td>"+pcObj.linkStatDay+" day "+pcObj.linkStatHr+" hr "+pcObj.linkStatMin+" min "+pcObj.linkStatSec+" sec</td></tr>";
str += "</tbody></table>";
str += "</div>";
}
str += "</td><td valign='top'>";
if(obj[0].pchSpt) {
var spObj = obj[0].pchSpt;
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Spanning Tree</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>Status</td>";
str += "<td>"+spObj.status+"</td></tr>";
str += "<tr><td class='labelcell'>Cost</td>";
str += "<td>"+spObj.cost+"</td></tr>";
str += "<tr><td class='labelcell'>Priority</td>";
str += "<td>"+spObj.priority+"</td></tr>";
str += "<tr><td class='labelcell'>Role</td>";
str += "<td>"+spObj.prole+"</td></tr>";
str += "<tr><td class='labelcell'>Port Fast</td>";
str += "<td>"+spObj.pfast+"</td></tr>";
str += "</tbody></table>";
str += "</div>";
}
if(obj[0].pchLACP) {
str += "</td></tr></tbody></table>";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>LACP Internal Table</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<th>Port</th><th>Flags</th><th>Pri</th>";
str += "<th>AdminKey</th><th>OperKey</th>";
str += "<th>State</th><th>Num</th><th>Status</th>";
var Obj = obj[0].pchLACP.internalObj;
for(var i=0; i<Obj.length; i++) {
var internalObj = Obj[i];
str += "<tr><td>"+internalObj.Port+"</td><td>"+internalObj.Flags+"</td><td>"+internalObj.Pri+"</td><td>"+internalObj.AdminKey+"</td><td>"+internalObj.OperKey+"</td><td>"+internalObj.State+"</td><td>"+internalObj.Num+"</td><td>"+internalObj.Status+"</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>LACP Neighbor Table</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<th>Port</th><th>Flags</th><th>Pri</th>";
str += "<th>OperKey</th>";
str += "<th>State</th><th>Num</th><th>Dev Id</th>";
var Obj = obj[0].pchLACP.neighbor;
for(var i=0; i<Obj.length; i++) {
var neighbor = Obj[i];
str += "<tr><td>"+neighbor.Port+"</td><td>"+neighbor.Flags+"</td><td>"+neighbor.Pri+"</td><td>"+neighbor.OperKey+"</td><td>"+neighbor.State+"</td><td>"+neighbor.Num+"</td><td>"+neighbor.DevId+"</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
}
} else {
str += "<div class='genericcontainer'>";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<th>Port-Channel</th><th>Admin Status</th>";
str += "<th>Spanning Tree</th><th>802.1p Priority</th>";
for(var i=0; i<obj.length; i++) {
str += "<tr><td>"+obj[i].pchObj.pcid+"</td><td>"+obj[i].pchObj.status+"</td>";
str += "<td>"+obj[i].pchObj.spantree+"</td>";
str += "<td>"+obj[i].pchObj.dot1p+"</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
}
return str;
}
this.genProfileShow = function(obj, isSingle) {
var str = "";
if(isSingle) {
var counter = 0;
var pcObj   = obj[0].pchObj;
var pcObjMp = obj[0].pchObj.memberPort;
var pcObjSp = obj[0].pchIntSpt;
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>General</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>Hardware</td><td>"+pcObj.hardware+"</td></tr>";
str += "<tr><td class='labelcell'>MAC Address</td><td>"+pcObj.hardware_addr+" (bia "+pcObj.hardware_bia+")</td></tr>";
str += "<tr><td class='labelcell'>Description</td><td>"+pcObj.pchdescp+"</td></tr>";
str += "<tr><td class='labelcell'>802.1p Priority</td><td>"+pcObj.dot1p+"</td></tr>";
str += "<tr><td class='labelcell'>Trusted</td><td>"+(pcObj.isTrusted?"Yes":"No")+"</td></tr>";
str += "<tr><td class='labelcell'>Mode</td><td>"+(pcObj.pchTr?"Trunk":"Access")+"</td></tr>";
str += "</tbody></table>";
str += "</div><br />";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Member Port</h3></div>";
str += "<table class='datatable zebrastrip'><tbody>";
var buildType = WebUtil.getBuildType(WebUtil.getSwitchModel());
if(WebUtil.in_array(buildType, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
str += "<th>Port Type</th><th>Slot/Module/Port</th><th>Admin State</th><th>Operational State</th>";
} else  {
str += "<th>Port Type</th><th>Slot/Port</th><th>Admin State</th><th>Operational State</th>";
}
for(mpKey in pcObjMp) {
if(WebUtil.in_array(buildType, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
str += "<tr><td>"+pcObjMp[mpKey].ptype+"</td><td>"+pcObjMp[mpKey].slot+"/"+pcObjMp[mpKey].module + "/" +
pcObjMp[mpKey].port+"</td><td>"+pcObjMp[mpKey].adminStatus+"</td><td>"+pcObjMp[mpKey].protocolStatus+"</td></tr>";
} else {
str += "<tr><td>"+pcObjMp[mpKey].ptype+"</td><td>"+pcObjMp[mpKey].slot+"/"+pcObjMp[mpKey].port+"</td><td>"+pcObjMp[mpKey].adminStatus+"</td><td>"+pcObjMp[mpKey].protocolStatus+"</td></tr>";
}
counter+=1;
}
if(counter == 0)
str += "<tr><td colspan='4'>None found</td></tr>";
str += "</tbody></table>";
str += "</div><br />";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Spanning Tree</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>Port-Channel Port Path Cost</td><td>"+pcObjSp.pcost+"</td></tr>";
str += "<tr><td class='labelcell'>Port-Channel Port Priority</td><td>"+pcObjSp.ppriority+"</td></tr>";
str += "<tr><td class='labelcell'>Designated Root Priority</td><td>"+pcObjSp.drootprio+"</td></tr>";
str += "<tr><td class='labelcell'>Designated Root Address</td><td>"+pcObjSp.drootaddr+"</td></tr>";
str += "<tr><td class='labelcell'>Designated Port Priority</td><td>"+pcObjSp.dbriprio+"</td></tr>";
str += "<tr><td class='labelcell'>Designated Port Address</td><td>"+pcObjSp.dbriaddr+"</td></tr>";
str += "<tr><td class='labelcell'>Designated Port </td><td>"+pcObjSp.dport+"</td></tr>";
str += "<tr><td class='labelcell'>Path Cost</td><td>"+pcObjSp.dportpcost+"</td></tr>";
str += "<tr><td class='labelcell'>Message Age Timer</td><td>"+pcObjSp.tmsgage+"</td></tr>";
str += "<tr><td class='labelcell'>Forward Delay Timer</td><td>"+pcObjSp.tfwddelay+"</td></tr>";
str += "<tr><td class='labelcell'>Hold Timer</td><td>"+pcObjSp.thold+"</td></tr>";
str += "<tr><td class='labelcell'>BPDU Received Count</td><td>"+pcObjSp.cbpduRx+"</td></tr>";
str += "<tr><td class='labelcell'>BPDU Sent Count</td><td>"+pcObjSp.cbpduTx+"</td></tr>";
str += "</tbody></table>";
str += "</div>";
} else {
str = "<div class='genericcontainer'>";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<th>Port-Channel</th><th>Trusted</th><th>Mode</th><th>Member Ports</th>";
for(var i=0; i<obj.length; i++) {
var mpstr = "";
str += "<tr><td>"+obj[i].pchObj.pcid+"</td><td>"+(obj[i].pchObj.isTrusted?"Yes":"No")+"</td>";
str += "<td>"+(obj[i].pchTr?"Trunk":"Access");
str += "</td><td>";
for(key in obj[i].pchObj.memberPort) {
mpstr += (mpstr.length != 0) ? ", " : "";
mpstr += obj[i].pchObj.memberPort[key].ptype +" "+key;
}
str += mpstr;
str += "</td></tr>";
}
str += "</div>";
}
return str;
}
this.genActivityShow = function(obj, isSingle) {
var str = "";
if(isSingle) {
var pcObj = obj[0].pchObj;
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>In Counters</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>Octets</td><td>"+pcObj.inOctets+"</td></tr>";
str += "<tr><td class='labelcell'>Unicast Packets</td><td>"+pcObj.inUnicastPckts+"</td></tr>";
str += "<tr><td class='labelcell'>Multicast Packets</td><td>"+pcObj.inMulticastPckts+"</td></tr>";
str += "<tr><td class='labelcell'>Broadcast Packets</td><td>"+pcObj.inBroadcastPckts+"</td></tr>";
str += "</tbody></table>";
str += "</div><br />";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Out Counters</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>Octets</td><td>"+pcObj.outOctets+"</td></tr>";
str += "<tr><td class='labelcell'>Unicast Packets</td><td>"+pcObj.outUnicastPckts+"</td></tr>";
str += "<tr><td class='labelcell'>Multicast Packets</td><td>"+pcObj.outMulticastPckts+"</td></tr>";
str += "<tr><td class='labelcell'>Broadcast Packets</td><td>"+pcObj.outBroadcastPckts+"</td></tr>";
str += "</tbody></table>";
str += "</div>";
if(pcObj.LACP != null) {
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>LACP Counters</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<th>Port</th><th>LACPDUTx</th><th>LACPDURx</th>";
str += "<th>MrkrTx</th><th>MrkrRx</th>";
str += "<th>MrkrRspTx</th><th>MrkrRspRx</th>";
var Obj = pcObj.LACP;
for(var i=0; i<Obj.length; i++) {
var objstr = Obj[i];
str += "<tr><td>"+objstr.Port+"</td><td>"+objstr.LACPDUTx+"</td><td>"+objstr.LACPDURx+"</td><td>"+objstr.MrkrTx+"</td><td>"+objstr.MrkrRx+"</td><td>"+objstr.MrkrRspTx+"</td><td>"+objstr.MrkrRspRx+"</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
}
} else {
str += "<div class='genericcontainer'>";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<th>Port Channel</th><th>Rx Octets</th><th>Rx Unicast Pkts</th>";
str += "<th>Rx Multicast Pkts</th><th>Rx Broadcast Pkts</th>";
str += "<th>Tx Octets</th><th>Tx Unicast Pkts</th>";
str += "<th>Tx Multicast Pkts</th><th>Tx Broadcast Pkts</th>";
for(var i=0; i<obj.length; i++) {
var objstr = obj[i].pchObj;
str += "<tr><td>"+i+"</td><td>"+objstr.inOctets+"</td><td>"+objstr.inUnicastPckts+"</td><td>"+objstr.inMulticastPckts+"</td><td>"+objstr.inBroadcastPckts+"</td><td>"+objstr.outOctets+"</td><td>"+objstr.outUnicastPckts+"</td><td>"+objstr.outMulticastPckts+"</td><td>"+objstr.outBroadcastPckts+"</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
}
return str;
}
this.genDiagnosticShow = function(obj, isSingle) {
var str = "";
if(isSingle) {
var pcObj = obj[0].pchObj;
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Error Counters</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>Input Error Bytes</td>";
str += "<td>"+pcObj.inErrorBytes+"</td></tr>";
str += "<tr><td class='labelcell'>CRC Error</td>";
str += "<td>"+pcObj.inCrc+"</td></tr>";
str += "<tr><td class='labelcell'>Frames</td>";
str += "<td>"+pcObj.inFrame+"</td></tr>";
str += "<tr><td class='labelcell'>Output Error Bytes</td>";
str += "<td>"+pcObj.outErrorBytes+"</td></tr>";
str += "<tr><td class='labelcell'>Deferred</td>";
str += "<td>"+pcObj.outDeferred+"</td></tr>";
str += "<tr><td class='labelcell'>Collisions</td>";
str += "<td>"+pcObj.collisions+"</td></tr>";
str += "<tr><td class='labelcell'>Late Collisions</td>";
str += "<td>"+pcObj.lateCollisions+"</td></tr>";
str += "<tr><td class='labelcell'>Throttles</td>";
str += "<td>"+pcObj.throttles+"</td></tr>";
str += "</tbody></table>";
str += "</div>";
} else {
str += "<div class='genericcontainer'>";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<th>Port-Channel</th><th>Input Error Bytes</th><th>CRC Error</th><th>Frames</th><th>Output Error Bytes</th><th>Deferred</th><th>Collisions</th><th>Late Collisions</th><th>Throttles</th>";
for(var i=0; i<obj.length; i++) {
var pcstr = obj[i].pchObj;
str += "<tr><td>"+i+"</td><td>"+pcstr.inErrorBytes+"</td><td>"+pcstr.inCrc+"</td><td>"+pcstr.inFrame+"</td><td>"+pcstr.outErrorBytes+"</td><td>"+pcstr.outDeferred+"</td><td>"+pcstr.collisions+"</td><td>"+pcstr.lateCollisions+"</td><td>"+pcstr.throttles+"</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
}
return str;
}
this.addToolbar = function() {
var vm = document.getElementById("toolbar");
var str = "";
str = "<center>";
str += "<table><tbody>";
str += "<tr><td><input type='button' class='button' value=' Status ' onClick='portChView.genericShow(\"status\")' /></td>";
str += "<td><input type='button' class='button' value=' Profile ' onClick='portChView.genericShow(\"profile\")' /></td>";
str += "<td><input type='button' class='button' value=' Activity ' onClick='portChView.genericShow(\"activity\")' /></td>";
str += "<td><input type='button' class='button' value=' Diagnostics ' onClick='portChView.genericShow(\"diagnostics\")' /></td></tr>";
str += "</tbody></table>";
str += "</center>";
if(vm)
vm.innerHTML = str;
else
return str;
}
this.clrselect = function (eltname) {
var vm = document.getElementsByName(eltname)[0];
vm.selectedIndex = -1;
}
this.clrtxt = function (eltname) {
var vm = document.getElementsByName(eltname)[0];
vm.value = "";
}
this.addVlan6 = function(flag)
{
var vma=document.getElementById("area6a");
var vmb=document.getElementById("area6b");
if (!flag) {
var tableHTML = "";
tableHTML += "<table><tr><td>VLAN:&nbsp;";
tableHTML += "<input type='text' size=4 name='uvlan' onclick='portChView.clrselect(\"selectUtVlan\")' value=''> or ";
tableHTML += "<select class=vlanselect name='selectUtVlan' onClick = 'portChView.clrtxt(\"uvlan\")' >";
tableHTML += "<OPTION value=''></OPTION>";
var vlist = vlanSelectObj.items;
for(var k=0;k < vlist.length;k++)
tableHTML += "<OPTION value= \""+vlist[k]+"\">"+vlist[k]+"</OPTION>";
tableHTML +="</select></td></tr><tr><td>";
tableHTML +="<input type=\"button\" value=\"Add\" class=\"button\" onclick=\"portChView.addVlan6(1)\" />&nbsp;";
tableHTML +="<input type=\"button\" value=\"Cancel\" class=\"button\" onclick=\"portChView.addVlan6(2)\" />";
tableHTML +="</td></tr></table>";
vmb.innerHTML=tableHTML;
} else {
if (flag==1) {
var vm1 = document.getElementsByName("uvlan")[0];
var vm2 = document.getElementsByName("selectUtVlan")[0];
if (vm1.value==vm2.value) return;
var vlanstr = (vm1.value=="")?vm2.value:vm1.value;
var vlan = parseInt(vlanstr);
if (vlan != vlanstr || vlan<1 || vlan>4096) {
alert("Invalid VLAN ID");
vm1.select();
return;
}
var vm = document.getElementsByName("untrustedVlan")[0];
for (var i=0; i<vm.options.length; i++) {
if (vm.options[i].value == vlan) {
vm.selectedIndex = i;
return;
}
}
try {
vm.add(new Option(vlan, vlan), null);
} catch (e) {
vm.add(new Option(vlan, vlan));
}
return;
}
}
vma.style.display=(flag)?"":"none";
vmb.style.display=(flag)?"none":"";
}
this.rmvVlan6 = function() {
var vm = document.getElementsByName("untrustedVlan")[0];
vm.remove(vm.selectedIndex);
this.onclickSelect(vm);
}
this.rmvVlan7 = function() {
var vm = document.getElementsByName("policyVlan")[0];
vm.remove(vm.selectedIndex);
this.onclickSelect(vm);
}
this.editVlanPolicy = function() {
var vm1=document.getElementsByName("uvlan2")[0];
var vm2 = document.getElementsByName("selectUtVlan2")[0];
var vm3 = document.getElementsByName("selectVlanPol")[0];
var vm = document.getElementsByName("policyVlan")[0];
var aclregexp = new RegExp("^([0-9]+),(.*)");
var vlanarray=vm.value.match(aclregexp);
vm1.value=vlanarray[1];
for (var i=0; i<vm3.options.length; i++) {
if (vm3.options[i].value==vlanarray[2]) {
vm3.selectedIndex=i;
break;
}
}
vm1.disabled=true;
vm2.disabled=true;
}
this.addVlan7 = function(flag)
{
var vma=document.getElementById("area7a");
var vmb=document.getElementById("area7b");
if (!flag || flag==3) {
var tableHTML = "";
tableHTML += "<table><tr><td>VLAN:&nbsp;";
tableHTML += "<input type='text' size=4 name='uvlan2' onclick='portChView.clrselect(\"selectUtVlan2\")' value=''> or ";
tableHTML += "<select class=vlanselect name='selectUtVlan2' onClick = 'portChView.clrtxt(\"uvlan2\")' >";
tableHTML += "<OPTION value=''></OPTION>";
var vlist = vlanSelectObj.items;
for(var k=0;k < vlist.length;k++)
tableHTML += "<OPTION value= \""+vlist[k]+"\">"+vlist[k]+"</OPTION>";
tableHTML +="</select></td></tr>";
var sessacl = saclSelectObj.items;
tableHTML += "<tr><td>Policy:&nbsp;<select name='selectVlanPol' onClick = '' >";
for(var r=0;r<sessacl.length;r++)
{
tableHTML += "<OPTION value=\""+sessacl[r]+"\"";
tableHTML += ">"+sessacl[r]+"</OPTION>";
}
tableHTML += "</select></td></tr><tr><td>";
tableHTML +="<input type=\"button\" value=\"";
if (!flag) {
tableHTML +="Add";
} else {
tableHTML +="Update";
}
tableHTML +="\" class=\"button\" onclick=\"portChView.addVlan7(1)\" />&nbsp;";
tableHTML +="<input type=\"button\" value=\"Cancel\" class=\"button\" onclick=\"portChView.addVlan7(2)\" />";
tableHTML +="</td></tr></table>";
vmb.innerHTML=tableHTML;
} else {
if (flag==1) {
var vm1 = document.getElementsByName("uvlan2")[0];
var vm2 = document.getElementsByName("selectUtVlan2")[0];
var vm3 = document.getElementsByName("selectVlanPol")[0];
if (vm1.value==vm2.value) return;
var vlanstr = (vm1.value=="")?vm2.value:vm1.value;
var vlan = parseInt(vlanstr);
if (vlan != vlanstr || vlan<1 || vlan>4096) {
alert("Invalid VLAN ID");
vm1.select();
return;
}
var optstr = vlan + "," + vm3.value;
var aclregexp = new RegExp("^"+vlan+",(.*)");
var vm = document.getElementsByName("policyVlan")[0];
for (var i=0; i<vm.options.length; i++) {
if (vm.options[i].value.match(aclregexp)) {
vm.options[i].text=optstr;
vm.options[i].value=optstr;
vm.selectedIndex = i;
showHideVmaVmb(vma,vmb,flag);
return;
}
}
try {
vm.add(new Option(optstr, optstr), null);
} catch (e) {
vm.add(new Option(optstr, optstr));
}
showHideVmaVmb(vma,vmb,flag);
return;
}
}
showHideVmaVmb(vma,vmb,flag);
if (flag==3) {
this.editVlanPolicy();
}
}
function showHideVmaVmb(vma,vmb,flag){
if(flag && flag!=3){
vma.style.display= "";
vmb.style.display="none";
}
else{
vma.style.display= "none";
vmb.style.display="";
}
}
this.onclickSelect = function(elt) {
var todisplay = (elt.selectedIndex==-1)?"none":"";
if (elt.name=="policyVlan") {
var area7a = document.getElementById("area7a");
var area7b = document.getElementById("area7b");
if (area7a.style.display=="none") {
this.editVlanPolicy();
} else {
var vm1 = document.getElementsByName("editvlanbtn7")[0];
var vm2 = document.getElementsByName("rmvvlanbtn7")[0];
vm1.style.display = todisplay;
vm2.style.display = todisplay;
}
} else if (elt.name=="untrustedVlan") {
var vm1 = document.getElementsByName("rmvvlanbtn6")[0];
vm1.style.display = todisplay;
}
}
}
var portChView = new portchview();
