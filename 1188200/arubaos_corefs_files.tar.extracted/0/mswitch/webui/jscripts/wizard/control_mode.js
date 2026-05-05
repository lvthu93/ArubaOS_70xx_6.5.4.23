var vlanCfgSynced = false;
function controllerMode(){
this.htmlStr = null;
this.mode = null;
this.sharedkey = null;
this.dhcps = new Array();
this.init = function(){
if (!vlanCfgSynced && !isfactoryDefault) {
this.dhcps = this.getDhcpData();
this.updateDefaultGateway();
this.updateVlanList();
this.updateControllerIPAddr();
var mo = this.getMasterIpCfg();
if (mo["vlan"] && mo["vlan"].length > 0) {
SetupWizard.setDataValue("local_vlanid", mo["vlan"], null, false);
}
vlanCfgSynced = true;
var model = SDModel.getDataValue("model", SDModel.datasrcNode);
var isUsbCapable = WebUtil.isUSBCapable(this.model);
SetupWizard.setDataValue("usb_capable", isUsbCapable, null, false);
SetupWizard.setDataValue("local_uplink", isUsbCapable, null, false);
this.populateLocalIpList();
}
this.mode = SetupWizard.getDataValue("mode");
}
this.getData = function() {
var dataArr = new Array("mode", "sharedkey","masterip", "cert_type","mac_addr");
var obj = [];
for(var i=0; i<dataArr.length; i++) {
obj[dataArr[i]] = SetupWizard.getDataValue(dataArr[i]);
}
return obj;
}
this.populateLocalIpList = function() {
if(isfactoryDefault) return;
var xDoc = SDModel.getRawDataByAttrName("cmd", "show localip");
var obj  = (xDoc)?WebUtil.parseCliTable(xDoc):[];
if(obj.length == 0) return;
var rows = obj[0].rows;
var ix=0, res=new Array();
for(ix=0; ix<rows.length; ix++) {
res.push(rows[ix][0]);
}
SetupWizard.setDataValue("localip_entries", res.join(","), null);
}
this.setData = function(obj) {
var obj = this.getData();
var conmode = document.getElementsByName("sday");
var conid   = -1;
for(var i=0; i<conmode.length; i++) {
conmode[i].checked = false;
}
if(obj["mode"] == "" || obj["mode"] == "standalone"|| obj["mode"] == "standby") conid = 0;
else if(obj["mode"] == "master") conid = 1;
else if(obj["mode"] == "local") conid = 2;
conmode[conid].checked = true;
}
this.localip_warn = function() {
if(isfactoryDefault) return;
SetupWizard.clearerrmsg();
var localip = SetupWizard.getDataValue("localip_entries");
var ix=0, conmode = document.getElementsByName("sday");
for(ix=0; ix<conmode.length; ix++) {
if(conmode[ix].checked) {
break;
}
}
if(ix == 0) {
if(localip.length > 0 || localip != "") {
var msg = "No Local "+WebUtil.switchKeywords+" found - "
msg     += WebUtil.switchKeyword+ " mode is set to Standalone";
msg     += ", all local IP entries will be removed. Do you want to proceed?";
SetupWizard.warnmsg(msg);
}
}
}
this.getDhcpData = function() {
var xDoc = SDModel.getRawDataByAttrName("cmd", "show ip dhcp database");
var x_obj = CommandBuilder.parseOutput(xDoc);
var parser1 = new RegExp('subnet|netmask');
var m=0;
var ret = new Array();
while(m<x_obj.data.length) {
var ddata = x_obj.data[m];
if(!ddata || ddata.indexOf('#') != 0) {
m++;
continue;
}
var dhcp = new Object();
dhcp.name = ddata.replace(/\s|#/g,'');
var found = false;
while(++m<x_obj.data.length) {
ddata = x_obj.data[m];
if(ddata.indexOf('{') >= 0) {
found = true;
break;
}
}
if(!found) {
break;
}
var dvals = ddata.split(parser1);
if(!dvals || dvals.length < 2) {
m++;
continue;
}
dhcp.subnet = '';
dhcp.netmask = '';
for(var j=0;j<dvals.length;j++) {
if(!dvals[j]) {
continue;
}
dhcp.subnet =  dvals[j].replace(/\s/g, '');
if(dhcp.subnet == '' || j+1 >= dvals.length) {
continue;
}
dhcp.netmask = dvals[j+1].replace(/\s|{/g, '');
break;
}
if(dhcp.subnet == null) {
m++;
continue;
}
while(++m<x_obj.data.length) {
ddata = x_obj.data[m];
if(ddata.indexOf('}') >= 0) {
break;
}
if(ddata.indexOf('domain-name ') >= 0) {
var dval = ddata.split('domain-name ');
dhcp.domain = dval[dval.length-1].replace(/\s|;|\"/g,'');
} else
if(ddata.indexOf('domain-name-servers') >= 0) {
var dval = ddata.split('domain-name-servers');
var dns = dval[dval.length-1].split(',');
dhcp.dns1 = dns[0].replace(/\s|;/g,'');
if(dns.length > 1) {
dhcp.dns2 = dns[1].replace(/\s|;/g,'');
}
} else
if(ddata.indexOf('netbios-name-servers') >= 0) {
var dval = ddata.split('netbios-name-servers');
var dns = dval[dval.length-1].split(',');
dhcp.wins1 = dns[0].replace(/\s|;/g,'');
if(dns.length > 1) {
dhcp.wins2 = dns[1].replace(/\s|;/g,'');
}
} else
if(ddata.indexOf('routers') >= 0) {
var dval = ddata.split('routers');
dhcp.router = dval[dval.length-1].replace(/\s|;/g,'');
}
}
ret.push(dhcp);
m++;
}
return ret;
}
this.updateDefaultGateway = function() {
var DEF_GW_REGEX = new RegExp(/S\*\s*0\.0\.0\.0\/0\s*\[\d+\/0\]\s*via\s*(\d+.\d+.\d+.\d+)\*/);
var DEF_GW_IMPORT_REGEX = new RegExp(
/Gateway of last resort is Imported from (.*) to network \d+.\d+.\d+.\d+ at cost \d+/);
var defGwImportProtocols = { cell: false, dhcp: false, pppoe: false };
var ipDefaultGateway = "";
var ipv6DefaultGateway = "";
var dinfo = "";
xDoc = CommandBuilder.execCmdReturnResult("show ip route static");
for (var i = 0; i < xDoc[1].childNodes.length; i++) {
if (!xDoc[1].childNodes[i].firstChild) continue;
var str = xDoc[1].childNodes[i].firstChild.nodeValue;
if (str.match(DEF_GW_REGEX)) {
ipDefaultGateway = RegExp.$1;
} else if (str.match(DEF_GW_IMPORT_REGEX)) {
defGwImportProtocols[RegExp.$1.toLowerCase()] = true;
}
}
for (var p in defGwImportProtocols) {
dinfo += defGwImportProtocols[p] ? "" : (dinfo.length > 0 ? "," : "") + p;
}
SetupWizard.setDataValue("odef_gw", ipDefaultGateway, null, false);
ipDefaultGateway += dinfo.length > 0 ? ":" + dinfo : "";
SetupWizard.setDataValue("def_gw", ipDefaultGateway, null, false);
xDocIPv6 = CommandBuilder.execCmdReturnResult("show ipv6 route");
for (var i = 0; i < xDocIPv6[1].childNodes.length; i++) {
if (!xDocIPv6[1].childNodes[i].firstChild) continue;
var str = xDocIPv6[1].childNodes[i].firstChild.nodeValue;
if (str.match("S*") && str.match("S*")[0]!="") {
ipv6DefaultGateway = str.split("via ")[1].split("*")[0];
}
}
SetupWizard.setDataValue("dgw_ipv6", ipv6DefaultGateway, null, false);
SetupWizard.setDataValue("odgw_ipv6", ipv6DefaultGateway, null, false);
}
this.get_ethernettype_config = function(port_obj){
var porttypes=new Array("feports", "geports");
for (var p=0; p<porttypes.length; p++){
var tbl = SDModel.workflowNode.getElementsByTagName(porttypes[p])[0];
var nodes = WebUtil.getChildNodes(tbl);
var ethernettype =  (porttypes[p] == "feports")?"fastethernet":"gigabitethernet";
for(m=0;m<nodes.length;m++) {
var nd = nodes[m];
var slotport=SetupWizard.getDataValue("slotport", nd);
if(!slotport.match("PC")){
var cmd = "show interface "+ethernettype +" "+ slotport +" switchport native-vlan";
var xDocs = CommandBuilder.execCmdReturnResult(cmd);
var temp_val = xDocs[1].childNodes[0].firstChild.nodeValue;
if(p==0) {
port_obj.feports[m] = (temp_val.split(" "))[0];
}else{
port_obj.geports[m] = (temp_val.split(" "))[0];
}
}
}
}
}
this.populateNativePort = function(vlan, portmembers, updateflag,port_obj)
{
var updflag = (updateflag==null)?true:updateflag;
if (portmembers && portmembers.length>0) {
var vals=portmembers.split(",");
var porttypes=new Array("feports", "geports");
for (var k=0; k<vals.length; k++) {
for (var p=0; p<porttypes.length; p++) {
var m=0;
var nd=null;
var tbl = SDModel.workflowNode.getElementsByTagName(porttypes[p])[0];
var nodes = WebUtil.getChildNodes(tbl);
var done = false;
var ethernettype =  (porttypes[p] == "feports")?"fastethernet":"gigabitethernet";
for(m=0;m<nodes.length;m++) {
var nd = nodes[m];
var slotport=SetupWizard.getDataValue("slotport", nd);
var access_vlan=SetupWizard.getDataValue("access_vlan", nd);
if (slotport==vals[k]) {
if (access_vlan!=null) {
var found=false;
if (access_vlan.length>0) {
var vlans=access_vlan.split(",");
for (var v=0; v<vlans.length; v++) {
if (vlans[v]==vlan) {
found=true;
break;
}
}
}
if (!found) {
if(SetupWizard.getVlanPortChange("port") == false && updflag) {
SetupWizard.setVlanPortChange("port",
SetupWizard.isPortMemberChanged(nd, vlan, false));
}
if(ethernettype=="gigabitethernet"){
native_vlan = port_obj.geports[m];
}
else{
native_vlan = port_obj.feports[m];
}
var accessvlan = vlan;
SetupWizard.setDataValue("native_vlan",native_vlan, nd, updflag);
SetupWizard.setDataValue("access_vlan",accessvlan, nd, updflag);
}
}
done = true;
break;
}
}
if(done) break;
}
}
}
}
this.updateVlanList = function() {
var xDoc = SDModel.getRawDataByAttrName("cmd", "show vlan");
var x_obj = CommandBuilder.parseOutput(xDoc);
if(!x_obj.rows || x_obj.rows.length == 0) {
return;
}
var m=0;
var vlan;
var delt = SDModel.getDataNode("vlans");
var rowNodes = delt.getElementsByTagName("row");
for(var i=0;i<rowNodes.length;i++) {
delt.removeChild(rowNodes[i]);
}
var dvlans = new Array();
for(var i=0;i<x_obj.rows.length;i++) {
var nvp = new Array(), vlan_pm=null;
nvp["vlan_id"] = WebUtil.trimString(x_obj.rows[i]['VLAN']);
nvp["vlan_name"] = WebUtil.trimString(x_obj.rows[i]['Description']);
nvp["dhcp_iphelper"] = '';
nvp['dhcp_orighelper'] = '';
nvp["dhcp_name"] = '';
nvp["dhcp_network"] = '';
nvp["dhcp_netmask"] = '';
nvp['dhcp_domain'] = '';
nvp['dhcp_dns1'] = '';
nvp['dhcp_dns2'] = '';
nvp['dhcp_wins1']= '';
nvp['dhcp_wins2'] = '';
nvp['dhcp_def_router'] = '';
nvp["vlan_dhcp"] = "none";
nvp["globalprefix1"] = "";
nvp["globalprefix2"] = "";
nvp["globalprefix3"] = "";
var ports = x_obj.rows[i]['Ports'];
if(ports) {
var aport = new Array();
var portlist = ports.split(" ");
var pregexp = new RegExp('[A-Z]+(.*)');
for (var k=0; k<portlist.length; k++) {
var pid = portlist[k].match(pregexp);
if (pid)
aport.push(pid[1]);
}
ports = '';
for(var j=0;j<aport.length;j++) {
var module = "";
var dd = aport[j].split('-');
if(dd.length <= 1) {
ports += aport[j] + ',';
continue;
}
var Ismodule = (dd[0].match(new RegExp('([0-9]+)/([0-9])+(/[0-9]+)')))?true:false;
if (Ismodule){
module =  RegExp.$2+"/";
}
var slot = aport[j].split('/');
if(slot.length <= 1) {
continue;
}
if (Ismodule) {
pf = parseInt(dd[0].split('/')[2]);
} else {
pf=parseInt(dd[0].split('/')[1]);
}
var pto=0;var st="";
if (Ismodule) {
pto = parseInt(dd[1].split('/')[1]);
} else {
pto=parseInt(dd[1]);
}
for(var k=pf;k<=pto;k++) {
st = slot[0] + '/' +module+ k;
if(ports.match(st) == null)
ports +=  st + ',';
}
}
if(ports.length > 0) {
ports = ports.substr(0, ports.length-1);
}
} else {
ports = '';
}
nvp['vlan_portMembers'] = "";
if((vlan_pm = WebUtil.trimString(ports)) != null) {
nvp['vlan_portMembers'] = vlan_pm;
}
dvlans.push(nvp);
}
xDoc = SDModel.getRawDataByAttrName("cmd", "show vlan status");
x_obj = CommandBuilder.parseOutput(xDoc);
var dhcpvlan = [];var dhcpvlanstr = ''
for(var i=0;i<x_obj.data.length;i++) {
var data = x_obj.data[i];
if(data.indexOf('DHCP is enabled') < 0 && data.indexOf('VLAN') >= 0) {
continue;
}
dhcpvlanstr = data.substr(data.indexOf('VLAN ') + 5);
dhcpvlan = WebUtil.trimString(dhcpvlanstr).split(" ");
break;
}
for(var i=0;i<x_obj.rows.length;i++) {
var nvp = dvlans[i];
nvp["vlan_ipaddress"] = '';
nvp["vlan_netmask"] = '';
if(nvp == null) continue;
nvp["nat_status"] =  (x_obj.rows[i]['Nat Inside'] == "Enabled" )?true:"";
for(var vlancount= 0; vlancount < dhcpvlan.length ; vlancount++){
if(nvp['vlan_id'] == dhcpvlan[vlancount]) {
nvp['vlan_ipaddress'] = 'dhcp-client';
nvp['vlan_netmask'] = '';
continue;
}
}
var ipcfg = x_obj.rows[i]['IPAddress'];
var ifd = ipcfg.split('/');
if(ifd.length <= 1 || ipcfg.indexOf('unassigned') >= 0 || ipcfg.indexOf('N/A') >= 0) {
nvp["vlan_oipaddress"] = '';
if(ipcfg.indexOf('N/A') >= 0) {
nvp["vlan_oipaddress"] = 'na';
}
continue;
}
nvp["vlan_oipaddress"] = WebUtil.trimString(ifd[0]);
nvp["vlan_ipaddress"] = WebUtil.trimString(ifd[0]);
nvp["vlan_netmask"] = WebUtil.trimString(ifd[1]);
}
xDoc = SDModel.getRawDataByAttrName("cmd", "vlan_iphelper");
x_obj = CommandBuilder.parseOutput(xDoc);
for(var i=0;i<x_obj.rows.length;i++) {
var vlan_id = WebUtil.trimString(x_obj.rows[i]['vlanId']);
var helperip = WebUtil.trimString(x_obj.rows[i]['dhcp']).split(' ');
for(var j=0;j<dvlans.length;j++) {
var nvp=dvlans[j];
if(nvp['vlan_id'] == vlan_id) {
nvp['vlan_dhcp'] = 'external';
nvp['dhcp_iphelper'] = helperip[0];
nvp['dhcp_orighelper'] = helperip[0]
break;
}
}
}
for(var j=0;j<this.dhcps.length;j++) {
var dhcp = this.dhcps[j];
for(var i=0;i<dvlans.length;i++) {
var nvp = dvlans[i];
if(!WebUtil.isInNetwork(dhcp.subnet, dhcp.netmask, nvp["vlan_ipaddress"])) {
continue;
}
if(nvp['dhcp_iphelper'] != '') {
continue;
}
if(dhcp.isassociated) {
alert('Warning: DHCP pool ' + dhcp.name + ' is associated with more than one vlan. ');
}
nvp['vlan_dhcp'] = 'server';
nvp["dhcp_iphelper"] = '';
nvp["dhcp_name"] = dhcp.name;
nvp["dhcp_network"] = dhcp.subnet;
nvp["dhcp_netmask"] = dhcp.netmask;
if(dhcp.domain) nvp['dhcp_domain'] = dhcp.domain;
if(dhcp.dns1) nvp['dhcp_dns1'] = dhcp.dns1;
if(dhcp.dns2) nvp['dhcp_dns2'] = dhcp.dns2;
if(dhcp.wins1) nvp['dhcp_wins1']= dhcp.wins1;
if(dhcp.wins2) nvp['dhcp_wins2'] = dhcp.wins2;
if(dhcp.router) nvp['dhcp_def_router'] = dhcp.router;
dhcp.isassociated = true;
}
}
this.ipv6indataNode =  SDModel.getRawDataByAttrName("cmd", "show ipv6 interface");
var ipv6data = new Array();
this.allipv6data = [];
var prefixcount = 0;
var vlanid = "";
var newVlan = "";
ipv6data["VLAN"] = "";
if(this.ipv6indataNode){
for (var i=0 ; i < this.ipv6indataNode.childNodes.length ; i++){
var data = this.ipv6indataNode.childNodes[i].firstChild.nodeValue;
if(data.match(/VLAN[0-9]+/i)){
prefixcount = 0;
newVlan = data.match(/VLAN([0-9]+)/i)[1];
if(newVlan != vlanid && vlanid!="")
{
this.allipv6data[ipv6data.VLAN] = ipv6data;
ipv6data = [];
}
vlanid = data.match(/VLAN([0-9]+)/i)[1];
ipv6data["VLAN"] = vlanid;
}
else if( data.match('loopback')){
vlanid = null;
}
else{
if((vlanid == ipv6data["VLAN"])){
var data_matched;
var address;
var subnet;
if(subnet = WebUtil.trimString(data).match(/([0-9A-Fa-f]{0,4}:){2}[0-9A-Fa-f]{0,4}\/([0-9]+)/)){
var glbipv6 = WebUtil.trimString(data.split(',')[0]);
ipv6data["globalprefix" + ++prefixcount] = WebUtil.trimString( glbipv6+ "/" + subnet[2]);
}
}
}
}
this.allipv6data[ipv6data.VLAN] = ipv6data;
for(key in this.allipv6data) {
if(typeof(this.allipv6data[key]["globalprefix1"]) == "undefined" && typeof(this.allipv6data[key]["linklocal"]) == "undefined") {
delete this.allipv6data[key];
}
}
}
var vlan_pools = this.updateVlanPools(true);
var vlan_rows_arr=new Array();
var port_obj = {"feports":[],"geports":[]};
this.get_ethernettype_config(port_obj);
for(var i=0;i<dvlans.length;i++) {
var nvp = dvlans[i];
for(key1 in this.allipv6data){
if(key1 == dvlans[i].vlan_id){
nvp["old_globalprefix1"] = typeof(this.allipv6data[key1].globalprefix1) == "undefined" ? "" : this.allipv6data[key1].globalprefix1;
nvp["old_globalprefix2"] = typeof(this.allipv6data[key1].globalprefix2) == "undefined" ? "" : this.allipv6data[key1].globalprefix2;
nvp["old_globalprefix3"] = typeof(this.allipv6data[key1].globalprefix3) == "undefined" ? "" : this.allipv6data[key1].globalprefix3;
nvp["globalprefix1"] = typeof(this.allipv6data[key1].globalprefix1) == "undefined" ? "" : this.allipv6data[key1].globalprefix1;
nvp["globalprefix2"] = typeof(this.allipv6data[key1].globalprefix2) == "undefined" ? "" : this.allipv6data[key1].globalprefix2;
nvp["globalprefix3"] = typeof(this.allipv6data[key1].globalprefix3) == "undefined" ? "" : this.allipv6data[key1].globalprefix3;
}
}
this.setVlanRowDataValue(nvp, i,vlan_rows_arr);
this.populateNativePort(nvp['vlan_id'], nvp['vlan_portMembers'], false,port_obj);
this.updateVlanPoolMember(nvp["vlan_id"], vlan_pools,vlan_rows_arr,i);
}
tbl = SDModel.workflowNode.getElementsByTagName("vlans")[0];
var DOC = SDModel.dataXMLDoc;
var len = vlan_rows_arr.length;
var row_arr = new Array();
for(i=0;i<len;i++){
var x = DOC.createElement("row");
row_arr[i] = x;
for(var key in vlan_rows_arr[i]){
var y = DOC.createElement(key);
x.appendChild(y);
var node=DOC.createTextNode(vlan_rows_arr[i][key]["value"]);
y.appendChild(node);
var k = vlan_rows_arr[i][key];
for(var key2 in vlan_rows_arr[i][key]){
if(key2 != "value"){
y.setAttribute(key2,k[key2]);
}
}
}
}
var fragment = DOC.createDocumentFragment();
for(i=0;i<len;i++){
fragment.appendChild(row_arr[i]);
}
tbl.appendChild(fragment);
this.updatePortTrunkInfo();
return;
}
this.updateVlanPools = function(isret) {
var is_r = (isret == null) ? false : isret;
var scmd = "show vlan mapping"
var xDoc = SDModel.getRawDataByAttrName("cmd", scmd);
if(xDoc == null && !isfactoryDefault)
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+scmd);
var x_obj = CommandBuilder.parseOutput(xDoc);
var v_map = {"VLAN Name":"vlan_name","VLAN IDs":"vlan_mapping"};
for(var i=0; i<x_obj.rows.length; i++) {
var nvp = new Array();
for(var j=0; j<x_obj.header.length; j++) {
if(v_map[x_obj.header[j]])
nvp[v_map[x_obj.header[j]]] = WebUtil.trimString(x_obj.rows[i][x_obj.header[j]]);
}
SetupWizard.setRowDataValue(-1, "vlanpools", nvp, null, false);
}
if(is_r == true) {
return x_obj;
} else {
return;
}
}
this.updateControllerIPAddr = function() {
var scmd = "show switch ip"
var xDoc = SDModel.getRawDataByAttrName("cmd", scmd);
if(xDoc == null && !isfactoryDefault)
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+scmd);
var x_obj = CommandBuilder.parseOutput(xDoc);
var cont = new Array();
var vlan_name = "";
var ipv6_vlan_name = "";
for(var i=0; i<x_obj.data.length; i++) {
var str = x_obj.data[i];
if(str.match(new RegExp(/Switch IP is from Vlan Interface: (.*)/))) {
cont["vlan_if"] = RegExp.$1;
vlan_name = "vlan "+ cont["vlan_if"];
} else if(str.match(new RegExp(/Switch IP is configured to be Vlan Interface: (.*)/))) {
cont["vlan_if"] = RegExp.$1;
vlan_name = "vlan "+ cont["vlan_if"];
}
if(str.match(new RegExp(/Switch IPv6 address is from Vlan Interface: (.*)/))) {
cont["vlan_if"] = RegExp.$1;
ipv6_vlan_name = cont["vlan_if"];
} else if(str.match(new RegExp(/Switch IPv6 address is configured to be Vlan Interface: (.*)/))) {
cont["vlan_if"] = RegExp.$1;
ipv6_vlan_name = cont["vlan_if"];
}
}
if(str.toLowerCase().match(/loopback/) && !str.toLowerCase().match(/ipv6/)) {
vlan_name = "loopback";
}
SetupWizard.setDataValue("switch_ipaddr", vlan_name, false);
SetupWizard.setDataValue("switch_ipv6addr", ipv6_vlan_name, false);
}
this.getMasterIpCfg = function() {
var str = "", mo = {"flag":false, "masterip":"", "ipsec":"******", "vlan":"", "uplink":"", "fqdn":""};
var xDoc = WebUtil.execXml(WebUtil.getRunningConfigXml + "?8226");
var node = xDoc ? WebUtil.getResult(xDoc) : null;
if (node != null) {
var dataNode = node.getElementsByTagName("cmd");
for (var i = 0; i < dataNode.length; i++) {
str = dataNode[i].hasChildNodes() ? dataNode[i].firstChild.nodeValue : "";
if (str.length == 0) {
continue;
} else if (str.match(/masterip (.*) ipsec (.*) fqdn (.*) vlan (.*)$/)) {
mo["masterip"] = RegExp.$1;
mo["fqdn"]     = RegExp.$3;
mo["vlan"]     = RegExp.$4;
mo["flag"]     = true;
} else if (str.match(/masterip (.*) ipsec (.*) fqdn (.*) (uplink)/)) {
mo["masterip"] = RegExp.$1;
mo["fqdn"]     = RegExp.$3;
mo["uplink"]   = RegExp.$4;
mo["flag"]     = true;
} else if (str.match(/masterip (.*) ipsec (.*) fqdn (.*)/)) {
mo["masterip"] = RegExp.$1;
mo["fqdn"]     = RegExp.$3;
mo["uplink"]   = "";
mo["flag"]     = true;
} else if (str.match(/masterip (.*) ipsec (.*) vlan (.*)$/)) {
mo["masterip"] = RegExp.$1;
mo["vlan"]     = RegExp.$3;
mo["flag"]     = true;
} else if (str.match(/masterip (.*) ipsec (.*) (uplink)/)) {
mo["masterip"] = RegExp.$1;
mo["uplink"]   = RegExp.$3;
mo["flag"]     = true;
} else if (str.match(/masterip (.*) ipsec/)) {
mo["masterip"] = RegExp.$1;
mo["flag"]     = true;
}
}
}
return mo;
}
this.in_array = function(needle, haystack, h_delimiter) {
if(needle == null || haystack == null) return false;
var hd = (h_delimiter == null) ? "," : h_delimiter;
var harr = haystack.split(hd);
for(var i=0; i<harr.length; i++) {
var hayn = WebUtil.trimString(harr[i]);
if(hayn.match(/([0-9]+)\-([0-9]+)/)) {
var st = parseInt(RegExp.$1);
var ed = parseInt(RegExp.$2);
for(var j=st; j<=ed; j++) {
if(j == needle) return true;
}
} else {
if(parseInt(needle) == parseInt(hayn)) {
return true;
}
}
}
return false;
}
this.getVlanIdNode = function(vlanid) {
var ix=0, nvp=null, nr=null;
while(nr=SetupWizard.getRowData(ix, "vlans")) {
nvp = SetupWizard.getRowDataValue(ix, "vlans");
if(nvp["vlan_id"] == vlanid) {
return new Array(ix, nr);
}
ix++;
}
return new Array(-1, null);
}
this.updateVlanIdPoolMember = function(vlanid, vlanpools, updateflag) {
var uflag = (updateflag == null) ? true : updateflag;
var vnh = "VLAN Name";
var vmh = "VLAN IDs";
var rows = vlanpools.rows;
var vlan_name_str = "";
for(var i=0; i<rows.length; i++) {
if(this.in_array(vlanid, rows[i][vmh], ",")) {
if(vlan_name_str.length > 0) {
vlan_name_str += ",";
}
vlan_name_str += WebUtil.trimString(rows[i][vnh]);
}
}
var idx = this.getVlanIdNode(vlanid);
if(idx[0] >= 0) {
SetupWizard.setDataValue("vlan_pool_member", vlan_name_str, idx[1], false);
}
}
this.updateVlanPoolMember = function(vlanid, vlanpools,vlan_rows_arr,idx) {
var vnh = "VLAN Name";
var vmh = "VLAN IDs";
var rows = vlanpools.rows;
var vlan_name_str = "";
for(var i=0; i<rows.length; i++) {
if(this.in_array(vlanid, rows[i][vmh], ",")) {
if(vlan_name_str.length > 0) {
vlan_name_str += ",";
}
vlan_name_str += WebUtil.trimString(rows[i][vnh]);
}
}
vlan_rows_arr[idx]["vlan_pool_member"].value = vlan_name_str;
}
this.setVlanRowDataValue = function (nvp, i,vlan_rows_arr){
var temp_row = {"vlan_id":{'type':'text','size':'1-4','range':'1-4096','value':''},
"vlan_name":{'size':'1-32','value':''},
"vlan_pool_member":{'value':''},
"vlan_oipaddress":{'value':'','size':'7-15','vfunc':'validateIP'},
"vlan_ipaddress":{'value':'','size':'7-15','vfunc':'validateIP'},
"vlan_netmask":{'value':'','size':'7-15','vfunc':'validatemask'},
"nat_status":{'value':''},
"vlan_portMembers":{'value':''},
"vlan_dhcp":{'value':''},
"pool_namedvlan":{'value':''},
"dflt_namedvlan":{'value':''},
"dhcp_orighelper":{'value':''},
"dhcp_iphelper":{'value':''},
"dhcp_name":{'value':''},
"dhcp_network":{'value':''},
"dhcp_netmask":{'value':''},
"dhcp_domain":{'value':''},
"dhcp_dns1":{'value':''},
"dhcp_dns2":{'value':''},
"dhcp_wins1":{'value':''},
"dhcp_wins2":{'value':''},
"dhcp_def_router":{'value':''},
"old_globalprefix1":{'value':''},
"old_globalprefix2":{'value':''},
"old_globalprefix3":{'value':''},
"globalprefix1":{'value':''},
"globalprefix2":{'value':''},
"globalprefix3":{'value':''}
}
vlan_rows_arr[i]=temp_row;
for(var key in nvp){
vlan_rows_arr[i][key].value=nvp[key];
}
}
this.updatePortTrunkInfo = function() {
var xDoc = SDModel.getRawDataByAttrName("cmd", "show trunk");
var x_obj = CommandBuilder.parseOutput(xDoc);
for(var i=0;i<x_obj.rows.length;i++) {
var dport = x_obj.rows[i]['Port'];
if(dport.length < 3) {
continue;
}
dport = dport.substr(2);
var vlan = x_obj.rows[i]['Vlans Allowed'];
var porttypes=new Array("feports", "geports");
for (var p=0; p<porttypes.length; p++) {
var m=0;
var nd=null;
while(nd=SetupWizard.getRowData(m++, porttypes[p])) {
var slotport=SetupWizard.getDataValue("slotport", nd)
var trunk_vlan=SetupWizard.getDataValue("trunkvlan", nd)
if (slotport==dport) {
var found=false;
if (trunk_vlan.length>0) {
var vlans=trunk_vlan.split(",");
for (var v=0; v<vlans.length; v++) {
if (vlans[v]==vlan) {
found=true;
break;
}
}
if(found) {
trunk_vlan += "," + vlan;
}
} else {
trunk_vlan = vlan;
}
SetupWizard.setDataValue("trunkvlan",trunk_vlan, nd, false);
}
}
}
}
}
this.validate = function() {
return true;
}
this.writeDataXML = function(mode){
this.mode = (this.mode == null)?SetupWizard.getDataValue("mode"):this.mode;
var modestr = (mode == undefined)?"":mode, mode_elt = document.getElementsByName("sday");
if(mode_elt.length> 0){
if(mode_elt[0].checked) {
modestr = "standalone";
} else if(mode_elt[1].checked) {
modestr = "master";
} else if(mode_elt[2].checked) {
modestr = "local";
}
}
SetupWizard.setDataValue("mode", modestr);
SetupWizard.setVlanPortChange("role",
SetupWizard.isSwRoleChanged(SetupWizard.getDataValue("mode"),
SetupWizard.getDataValue("roleinfo", SDModel.datasrcNode), false));
if(isfactoryDefault) {
var i=0, nvp=null;
if(this.mode.length > 0 && this.mode != modestr && modestr == "local") {
var ix=0;
var tbl = SetupWizard.getDataNode("vlanpools");
SDModel.removeChildNodes(tbl);
while(nvp = SetupWizard.getRowData(i++, "vlans")) {
var xxx = 0;
SetupWizard.setDataValue("vlan_pool_member", "", nvp, false);
}
}
}
}
}
var UpdateControllerData = new controllerMode();
