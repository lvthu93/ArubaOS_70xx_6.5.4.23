var initRNP = function () {
this.selectedProfileName = "";
}
var RemoteNodeData = {};
var selectRowSts = true;
var remoteNodeTableData = "";
var profileTableHeaderName = ["Name", "Status", "Reboot Required"];
var vlanTableHeaderName = ["Name", "VLAN ID"];
var userVlanTableHeaderName = ["VLAN ID", "Description", "NAT Inside", "BCMC Optimization", "Operstate", "IP Address", "IGMP Snooping", "Wired AAA Profile", "IP Helper Addresses"];
var uplinkVlanTableHeaderName = ["VLAN ID", "Priority", "Description", "NAT Outside", "Operstate", "IP Address", "Max Segment Size", "Service Name", "User", "OSPF Area"];
var tunnelTableHeaderName = ["Tunnel ID", "Source IP", "Destination IP", "Mode", "KeepAlive", "Tunnel IP Pool", "MTU", "Trusted", "OSPF Area"];
var ipsecMapTableHeaderName = ["Name", "Subnet", "Netmask", "Dynamically Addressed Peer Config"];
var snmpTrapTableHeaderName = ["IP Address", "SNMP Version", "Security Name", "Engine ID", "UDP Port", "Type", "Retry", "Timeout"];
var snmpUserTableHeaderName = ["User", "Authentication Protocol", "Authentication Password", "Privacy Protocol", "Privacy Password"];
var portTableHeaderName = ["Port", "Description", "Trusted", "Speed/Duplex", "Mode", "Access/Native VLAN", "Allowed Trunk VLANs", "PortFast", "BPDU Guard", "ACL Session"];
var portChTableHeaderName = ["Port-Channel ID", "Interface", "Enabled", "Description", "Trusted", "Mode", "Access/Native VLAN", "Allowed Trunk VLANs", "PortFast", "BPDU Guard", "ACL Session"];
var dialerGroupHeaderName = ["Dialer-Group", "Init-String", 'Dial-String'];
var cellularProfileHeaderName = ["Name", "Vender", 'Product', 'Serial', 'Dialer', 'TTY', 'Driver', 'Priority', 'ModeSwitch'];
var starticRouteHeaderName = ["Destination IP", "Destination Mask", 'Next Hop', 'IPSec'];
var dhcpPoolHeaderName = ["VLAN", "Pool Name", 'Domain Name', 'DNS Servers', 'IP Address Range', 'IP Helper Addresses', 'Lease', 'Option'];
var wanBCHeaderName = ["Interface", "Application", 'AppCategory', 'Exclude', 'Upstream', 'Downstream'];
var whitelistHeaderName = ["MAC Address", "Hostname", 'Branch Config Group'];
var snmpCommunityHeaderName = ["String"];
var revocationHeaderName = ["CA Cert", "OCSP URL", "OCSP Responder Certificate", "Method"];
var snmpCommunityStringData = "";
var systemConfigData = "";
var systemSnmpTrapData = "";
var systemSnmpUserData = "";
var vpnDpdData = "";
var uplinkstsData = "";
var systemServerConfigData = "";
var allVlans = [];
var aaaProfArr = [];
var model = "";
var ipSecOptDataArr = [];
var uplinkFinalData = [];
var selectedProfileName = "";
var importFileObj = [];
var modelNo = [];
if (oem_shortname.toLowerCase().match("aruba")) {
modelNo = ['7005', '7008', '7010', '7024', '7030'];
} else if (oem_shortname.toLowerCase().match("alcatel")) {
modelNo = ['OAW-4005', 'OAW-4008', 'OAW-4010', 'OAW-4024', 'OAW-4030'];
} else if (oem_shortname.toLowerCase().match("dell")) {
modelNo = ['W-7005', 'W-7008', 'W-7010', 'W-7024', 'W-7030'];
}
var profList = "";
var globalOspfArr = [];
globalOspfArr['ospfEnable'] = false;
globalOspfArr['area'] = "";
globalOspfArr['profilename'] = "";
var existingProfileAndModel = [];
var deletedProfileList = [];
var cloneProfileArray = [];
var clnProfArr = [];
var sptArr = [];
var tunnelDataOspfArr = [];
var defaultSelectedProfile = "";
var disAbleAirgroupParam = "";
var profListForProfMgmt = [];
var rnpCaCert = [];
var rnpServerCert = [];
var bulkEditNetwork = false;
var bulkEditUplinkVlan = false;
var bulkEditTimezone = false;
var isStatic = false;
var mgmtPasswordModified = false;
var oemString = (oem_shortname.toLowerCase().match("alcatel")) ? "Switch" : "Controller";
var whiteListData;
var DST_NONE = "DST_NONE";
var dst_t = {
"dst_US_CAN": ["2", "SUNDAY", "MARCH", "02:00", "FIRST", "SUNDAY", "NOVEMBER", "02:00"],
"dst_mexico": ["FIRST", "SUNDAY", "APRIL", "02:00", "LAST", "SUNDAY", "OCTOBER", "02:00"],
"dst_paraguay": ["3", "SUNDAY", "OCTOBER", "00:00", "2", "SUNDAY", "MARCH", "00:00"],
"dst_chile": ["2", "SATURDAY", "OCTOBER", "23:59", "2", "SATURDAY", "MARCH", "23:59"],
"dst_newfoundland": ["2", "SUNDAY", "MARCH", "00:01", "FIRST", "SUNDAY", "NOVEMBER", "00:01"],
"dst_brasilia": ["FIRST", "SUNDAY", "NOVEMBER", "00:00", "LAST", "SUNDAY", "FEBRUARY", "00:00"],
"dst_argentina": ["3", "SUNDAY", "OCTOBER", "00:00", "3", "SUNDAY", "MARCH", "00:00"],
"dst_greenland": ["4", "SATURDAY", "MARCH", "22:00", "4", "SATURDAY", "OCTOBER", "23:00"],
"dst_uruguay": ["FIRST", "SUNDAY", "OCTOBER", "02:00", "2", "SUNDAY", "MARCH", "02:00"],
"dst_brazil": ["3", "SUNDAY", "OCTOBER", "00:00", "3", "SUNDAY", "FEBRUARY", "00:00"],
"dst_azores": ["LAST", "SUNDAY", "MARCH", "00:00", "3", "SUNDAY", "OCTOBER", "00:00"],
"dst_UK_ireland_portugal": ["LAST", "SUNDAY", "MARCH", "02:00", "LAST", "SUNDAY", "OCTOBER", "02:00"],
"dst_cest": ["LAST", "SUNDAY", "MARCH", "00:00", "LAST", "SUNDAY", "OCTOBER", "03:00"],
"dst_wast": ["FIRST", "SUNDAY", "SEPTEMBER", "00:00", "FIRST", "SUNDAY", "APRIL", "03:00"],
"dst_jordan": ["LAST", "THURSDAY", "MARCH", "00:00", "LAST", "FRIDAY", "OCTOBER", "01:00"],
"dst_eest": ["LAST", "SUNDAY", "MARCH", "00:00", "LAST", "SUNDAY", "OCTOBER", "04:00"],
"dst_eest2": ["LAST", "SUNDAY", "MARCH", "00:00", "LAST", "SUNDAY", "OCTOBER", "00:00"],
"dst_eest3": ["LAST", "SUNDAY", "MARCH", "02:00", "LAST", "SUNDAY", "OCTOBER", "03:00"],
"dst_eest4": ["LAST", "SUNDAY", "MARCH", "03:00", "LAST", "SUNDAY", "OCTOBER", "04:00"],
"dst_israel": ["LAST", "FRIDAY", "MARCH", "02:00", "4", "SUNDAY", "SEPTEMBER", "02:00"],
"dst_azst": ["LAST", "SUNDAY", "MARCH", "04:00", "LAST", "SUNDAY", "OCTOBER", "05:00"],
"dst_australia": ["FIRST", "SUNDAY", "OCTOBER", "02:00", "FIRST", "SUNDAY", "APRIL", "03:00"],
"dst_new_zealand": ["LAST", "SUNDAY", "SEPTEMBER", "02:00", "FIRST", "SUNDAY", "APRIL", "03:00"],
"dst_fiji": ["3", "SUNDAY", "OCTOBER", "02:00", "4", "SUNDAY", "JANUARY", "03:00"],
"dst_samoa": ["LAST", "SUNDAY", "SEPTEMBER", "03:00", "FIRST", "SUNDAY", "APRIL", "04:00"],
};
var timezone = [{
"name": "International-Date-Line-West",
"timezone": "UTC-12",
"commands": ["IDLW", -12, 0, DST_NONE]
}, {
"name": "American-Samoa",
"timezone": "UTC-11",
"commands": ["SST", -11, 0, DST_NONE]
}, {
"name": "Hawaii",
"timezone": "UTC-10",
"commands": ["HST", -10, 0, DST_NONE]
}, {
"name": "Alaska",
"timezone": "UTC-09",
"commands": ["AKST", -9, 0, "AKDT", dst_t["dst_US_CAN"], -8, 0]
}, {
"name": "Pacific-Time",
"timezone": "UTC-08",
"commands": ["PST", -8, 0, "PDT", dst_t["dst_US_CAN"], -7, 0]
}, {
"name": "Mountain-Time",
"timezone": "UTC-07",
"commands": ["MST", -7, 0, "MDT", dst_t["dst_US_CAN"], -6, 0]
}, {
"name": "Central-Time",
"timezone": "UTC-06",
"commands": ["CST", -6, 0, "CDT", dst_t["dst_US_CAN"], -5, 0]
}, {
"name": "Eastern-Time",
"timezone": "UTC-05",
"commands": ["EST", -5, 0, "EDT", dst_t["dst_US_CAN"], -4, 0]
}, {
"name": "Caracas",
"timezone": "UTC-04:30",
"commands": ["VET", -4, 30, DST_NONE]
}, {
"name": "Atlantic-Time(Canada)",
"timezone": "UTC-04",
"commands": ["AST", -4, 0, "ADT", dst_t["dst_US_CAN"], -3, 0]
}, {
"name": "Newfoundland",
"timezone": "UTC-03:30",
"commands": ["NST", -3, 30, "NDT", dst_t["dst_newfoundland"], -2, 30]
}, {
"name": "Brasilia",
"timezone": "UTC-03",
"commands": ["BST", -3, 0, "BRAD", dst_t["dst_brasilia"], -2, 0]
}, {
"name": "Mid-Atlantic",
"timezone": "UTC-02",
"commands": ["FNT", -2, 0, DST_NONE]
}, {
"name": "Azores",
"timezone": "UTC-01",
"commands": ["AZOST", -1, 0, "AZOST", dst_t["dst_azores"], 0, 0]
}, {
"name": "Cape-Verde-Is",
"timezone": "UTC-01",
"commands": ["CVT", -1, 0, DST_NONE]
}, {
"name": "Coordinated-Universal-Time",
"timezone": "UTC+00",
"commands": ["UTC", 0, 0, DST_NONE]
}, {
"name": "Amsterdam",
"timezone": "UTC+01",
"commands": ["CET", 1, 0, "CEST", dst_t["dst_cest"], 2, 0]
}, {
"name": "East-Europe",
"timezone": "UTC+02",
"commands": ["EET", 2, 0, "EEST", dst_t["dst_eest3"], 3, 0]
}, {
"name": "Baghdad",
"timezone": "UTC+03",
"commands": ["MSK", 3, 0, DST_NONE]
}, {
"name": "Tehran",
"timezone": "UTC+03:30",
"commands": ["IRST", 3, 30, DST_NONE]
}, {
"name": "St.Petersburg",
"timezone": "UTC+04",
"commands": ["GST", 4, 0, DST_NONE]
}, {
"name": "Kabul",
"timezone": "UTC+04:30",
"commands": ["AFT", 4, 30, DST_NONE]
}, {
"name": "Islamabad",
"timezone": "UTC+05",
"commands": ["PKT", 5, 0, DST_NONE]
}, {
"name": "Chennai",
"timezone": "UTC+05:30",
"commands": ["IST", 5, 30, DST_NONE]
}, {
"name": "Kathmandu",
"timezone": "UTC+05:45",
"commands": ["NPT", 5, 45, DST_NONE]
}, {
"name": "Dhaka",
"timezone": "UTC+06",
"commands": ["BTT", 6, 0, DST_NONE]
}, {
"name": "Yangon",
"timezone": "UTC+06:30",
"commands": ["MMT", 6, 30, DST_NONE]
}, {
"name": "Bangkok",
"timezone": "UTC+07",
"commands": ["THA", 7, 0, DST_NONE]
}, {
"name": "Beijing",
"timezone": "UTC+08",
"commands": ["CCT", 8, 0, DST_NONE]
}, {
"name": "Tokyo",
"timezone": "UTC+09",
"commands": ["JST", 9, 0, DST_NONE]
}, {
"name": "Adelaide",
"timezone": "UTC+09:30",
"commands": ["ACST", 9, 30, "CST", dst_t["dst_australia"], 10, 30]
}, {
"name": "Sydney",
"timezone": "UTC+10",
"commands": ["AEST", 10, 0, "EST", dst_t["dst_australia"], 11, 0]
}, {
"name": "Solomon-Is.",
"timezone": "UTC+11",
"commands": ["NST", 11, 0, DST_NONE]
}, {
"name": "Fiji",
"timezone": "UTC+12",
"commands": ["NZT", 12, 0, "FJST", dst_t["dst_fiji"], 13, 0]
}, {
"name": "Samoa",
"timezone": "UTC+13",
"commands": ["TOT", 13, 0, "WST", dst_t["dst_samoa"], 14, 0]
}];
var previousPageName = "profilemanagement";
initRNP.prototype = {
updateRnpData: function () {
var rnpGrpArr = [];
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?show branch-config-group");
var dataNode = null;
if (rnpResult != null) {
dataNode = WebUtil.getResult(rnpResult);
}
if (WebUtil.isError(dataNode)) {
return;
}
if (dataNode == null) {
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++) {
var profileName = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
if (remote_node_config.getModelNo(profileName) != "") {
rnpGrpArr.push(profileName);
}
}
return rnpGrpArr;
},
getNamedVlanFromMaster: function () {
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?show vlan mapping");
var x_obj = this.parseOutput(rnpResult);
var v_map = {
"VLAN Name": "vlan_name",
"VLAN IDs": "vlan_mapping"
};
for (var i = 0; i < x_obj.rows.length; i++) {
var nvp = new Array();
for (var j = 0; j < x_obj.header.length; j++) {
if (v_map[x_obj.header[j]])
nvp[v_map[x_obj.header[j]]] = WebUtil.trimString(x_obj.rows[i][x_obj.header[j]]);
}
}
var namedVlanArr = [];
var vlanRows = x_obj.rows;
for (var p = 0; p < vlanRows.length; p++) {
if (x_obj.rows[p]['VLAN Name'] != "") {
namedVlanArr.push(x_obj.rows[p]['VLAN Name']);
}
}
return namedVlanArr;
},
parseOutput: function (dataNode) {
var obj = new Object();
obj.header = new Array();
obj.rows = new Array();
obj.data = new Array();
if (dataNode) {
var tableNode = dataNode.getElementsByTagName("t")[0];
var theader = (tableNode) ? tableNode.getElementsByTagName("th") : new Array();
var trows = (tableNode) ? tableNode.getElementsByTagName("r") : new Array();
var tdata = dataNode.getElementsByTagName("data");
if (theader[0]) {
for (var i = 0; i < theader[0].childNodes.length; i++) {
var hnode = theader[0].childNodes[i];
if (hnode.hasChildNodes()) {
obj.header[obj.header.length] = hnode.firstChild.nodeValue;
}
}
}
if (trows.length) {
for (var j = 0; j < trows.length; j++) {
var rnode = trows[j].childNodes;
var rlen = obj.rows.length;
obj.rows[rlen] = new Array();
for (var k = 0; k < rnode.length; k++) {
obj.rows[rlen][obj.header[k]] = rnode[k].hasChildNodes() ? WebUtil.decodeUiValue(rnode[k].firstChild.nodeValue) : "";
}
}
}
if (tdata.length) {
for (var l = 0; l < tdata.length; l++) {
if (tdata[l].hasChildNodes())
obj.data[obj.data.length] = tdata[l].firstChild.nodeValue;
}
}
}
return obj;
},
updateRemoteNodeData: function (profName) {
var profileName = "";
if (!profName) {
profileName = RemoteNodeData.updateRnpData()[0];
selectedProfileName = profileName;
} else {
profileName = profName;
selectedProfileName = profileName;
}
var cmd = "show branch-config-group " + profileName;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if (dataNode == null) {
return;
}
var node = dataNode.getElementsByTagName("data");
var vlanIdArr = [];
var start = false;
var onlyVlanIds = [];
var associatedAllVlanIds = [];
var vlanObj = [];
var snmpCommunityStringObj = [];
var systemGeneralObj = [];
var snmpTrapObj = [];
var snmpUserObj = [];
var systemServerObj = [];
if (ipSecOptDataArr.length > 0) ipSecOptDataArr = [];
var xmlDocBulkstate = WebUtil.execXml(WebUtil.execCommandContextXml + "? show bulkedit state config-group " + profileName);
var dataNodeXmlBulkstate = (xmlDocBulkstate) ? WebUtil.getResult(xmlDocBulkstate) : null;
if (dataNodeXmlBulkstate != null) {
var nodeBulkstate = dataNodeXmlBulkstate.getElementsByTagName("data");
var dataBulkstate = (nodeBulkstate && nodeBulkstate[2]) ? nodeBulkstate[2].childNodes[0].nodeValue : "";
if (nodeBulkstate && dataBulkstate.match("Timezone")) {
bulkEditTimezone = true;
} else {
bulkEditTimezone = false;
}
if (nodeBulkstate && dataBulkstate.match("Network")) {
bulkEditNetwork = true;
} else {
bulkEditNetwork = false;
}
}
var xmlDocBulkstate = WebUtil.execXml(WebUtil.execCommandContextXml + "? show bulkedit uplink-common-vlans config-group " + profileName);
var dataNodeXmlBulkstate = (xmlDocBulkstate) ? WebUtil.getResult(xmlDocBulkstate) : null;
if (dataNodeXmlBulkstate != null) {
var nodeBulkstate = dataNodeXmlBulkstate.getElementsByTagName("data");
var dataBulkstate = (nodeBulkstate && nodeBulkstate[2] && nodeBulkstate[2].childNodes.length > 0) ? nodeBulkstate[2].childNodes[0].nodeValue : "";
if (dataBulkstate) {
bulkEditUplinkVlan = true;
} else {
bulkEditUplinkVlan = false;
}
}
systemGeneralObj['syscontact'] = "";
systemGeneralObj['switchovertimeout'] = "15";
systemGeneralObj['mgmtUser'] = "admin";
systemGeneralObj['mgmtUserPassword'] = false;
systemServerObj['airwaveServer'] = "";
systemServerObj['aleServer'] = "";
systemServerObj['dnsServer'] = "";
systemServerObj['systemDomainName'] = "";
systemServerObj['radiusSrcInterface'] = "";
systemServerObj['UIMgmtServerCert'] = "default";
systemServerObj['clintCertServer'] = "default";
systemServerObj['loggingServer'] = [];
systemServerObj['timeZone'] = "";
systemServerObj['timeZoneDST'] = "disable";
systemServerObj['firewallVisible'] = "disable";
systemServerObj['appRf'] = "disable";
systemServerObj['urlFiltering'] = "disable";
systemServerObj['ipsecMgmtFrames'] = "disable";
systemServerObj['jumboEnable'] = "disable";
systemServerObj['jumboMtuValue'] = "";
systemServerObj['LyncOption'] = "";
systemServerObj['LyncPort'] = "";
systemServerObj['syslogNetwork'] = "";
systemServerObj['syslogSecurity'] = "";
systemServerObj['syslogSystem'] = "";
systemServerObj['syslogUser'] = "";
systemServerObj['syslogWireless'] = "";
systemServerObj['ap_debug'] = "";
systemServerObj['userDebug'] = "";
systemServerObj['airGroupStatus'] = "disable";
systemServerObj['airGroupDlnaStatus'] = "disable";
systemServerObj['airGroupMdnsStatus'] = "disable";
systemServerObj['airGroupDlnaMediaStatus'] = "disable";
systemServerObj['airGroupDlnaPrintStatus'] = "disable";
systemServerObj['airGroupDialStatus'] = "enable";
systemServerObj['airGroupGoogleCastStatus'] = "disable";
systemServerObj['airGroupItunesStatus'] = "disable";
systemServerObj['airGroupAirprintStatus'] = "enable";
systemServerObj['airGroupAirplayStatus'] = "enable";
systemGeneralObj['interfaceManagementIp'] = "";
systemGeneralObj['interfaceManagementSubnetMask'] = "";
var ipsecDataArr = [];
var certObj = [];
var certArr = [];
var userVlanObj = [];
var intMgmtObj = [];
var userVlanaaaProf = [];
var userVlanFinalObj = [];
var aaaProfile = [];
var uplinkVlanObj = [];
var uplinkVlanFinalObj = [];
var onlyVlans = [];
var tunnelFinalObj = [];
var tunnelDataArr = [];
var poolTypeTunnel = [];
var dhcpPoolDataArr = [];
var portDataArr = [];
var wanHelthCheckDataArr = [];
var wanHelthCheckDataArr_hc = [];
var wanHelthCheckFinalObj = [];
var wanHelthCheckProfileFinalObj = []
var uplinkCellularPriorityObj = "100";
var wlanOptim = [];
wlanOptim['status'] = 'Enabled';
var dhcpPoolFinalObj = [];
var portDataFinalObj = [];
var wanDataFinalObj = [];
var wanDataArr = [];
var vlanPoolDataFinalObj = [];
var onlyVlanPoolDataFinalObj = [];
var dialerGroupFinalObj = [];
var nextHopValueArr = [];
var routeACLrules = {};
var pbrTarget = [];
var controllerIPVlan = "";
var overrideNasIPVlan = "";
var dialerArr = [];
var cellularGroupFinalObj = [];
var cellularArr = [];
var vpnIpsecMapobj = [];
var vpnDpdArr = [];
var ipsecPasswordPeerMapping = [];
vpnDpdArr['dpdEnable'] = "disable";
vpnDpdArr['dpdIdleTimeout'] = "22";
vpnDpdArr['dpdRetryTimeout'] = "2";
vpnDpdArr['dpdRetryAttempt'] = "3";
var portChannelObj = [];
var airgroupFlag = false;
var uplinkstatus = "disable";
var healthcheckStatus = "enable";
var starticRouteFinalObj = [];
var starticRoutArr = [];
var starticRouteIpsecFinalObj = [];
var starticRoutIpsecArr = [];
var rnpCaCert = [];
var rnpServerCert = [];
rnpServerCert['serverCert'] = "";
rnpServerCert['authStatus'] = "disable";
rnpServerCert['cacheLifetime'] = "24";
rnpServerCert['panHost'] = "";
rnpServerCert['panCert'] = "";
rnpServerCert['panCertUser'] = "";
rnpServerCert['panCertPassword'] = "";
sptArr = [];
tunnelDataOspfArr = [];
tunnelDataOspfArr['ospf_area'] = "";
var ospfDataArr = [];
ospfDataArr['ospfEnable'] = false;
ospfDataArr['routerId'] = "";
ospfDataArr['area'] = "";
ospfDataArr['nosummary'] = "";
ospfDataArr['stub'] = "";
ospfDataArr['redistVlan'] = "";
ospfDataArr['cost'] = "";
var healthcheckIPFqdn = "";
for (var n = 0; n < node.length; n++) {
var ModifiedDataNode = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
if (node[n].childNodes[0].nodeValue.match('model')) {
var modelStr = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var ModelRegExp = /model\s(.*)/;
model = modelStr.trim().match(new RegExp(ModelRegExp))[1];
}
if (node[n].childNodes[0].nodeValue.match('vlan') && !node[n].childNodes[0].nodeValue.match('wired aaa-profile')) {
var NetworkingStr = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
if ((NetworkingStr.trim()).split(" ")[0] == 'vlan') {
var net = /vlan\s(.*)/;
var id = NetworkingStr.trim().match(new RegExp(net));
if (id[1].match(" ")) {
var secondStrAfterVlan = WebUtil.trimString(id[1].split(" ")[1]);
var firstStrAfterVlan = WebUtil.trimString(id[1].split(" ")[0]);
var rx = new RegExp(/^0*[1-9]\d*$/);
var multipleVlan = false;
if (secondStrAfterVlan.match(",") || secondStrAfterVlan.match("-")) {
multipleVlan = true;
}
if ((!isNaN(secondStrAfterVlan) && rx.test(secondStrAfterVlan) && !rx.test(firstStrAfterVlan)) || (multipleVlan)) {
vlanIdArr['id'] = id[1].split(" ")[1].trim();
vlanIdArr['name'] = id[1].split(" ")[0].trim();
vlanPoolDataFinalObj.push(vlanIdArr);
vlanIdArr = [];
}
}
}
}
if (node[n].childNodes[0].nodeValue.match('vlan') && !node[n].childNodes[0].nodeValue.match('wired aaa-profile')) {
var NetworkingStr = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
if ((NetworkingStr.trim()).split(" ")[0] == 'vlan') {
var net = /vlan\s(.*)/;
var id = NetworkingStr.trim().match(new RegExp(net));
if (!id[1].match(" ")) {
onlyVlanPoolDataFinalObj.push(id[1].trim());
}
}
}
if (ModifiedDataNode.match(new RegExp(/snmp-server community (.*)/))) {
snmpCommunityStringObj.push(RegExp.$1);
}
if (ModifiedDataNode.match(new RegExp(/syscontact (.*)/))) {
var data = RegExp.$1;
systemGeneralObj['syscontact'] = data.trim();
}
if (node[n].childNodes[0].nodeValue.match('mgmt-user')) {
var muStr = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var mu = /mgmt-user\s(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)/;
if ((muStr.match(new RegExp(mu))[2]).trim() == "root") {
var MMu_user = (muStr.match(new RegExp(mu))[1]).trim();
systemGeneralObj['mgmtUserPassword'] = true;
}
}
if (ModifiedDataNode.match(new RegExp(/master-l3redundancy switchover-timeout (.*)/))) {
var data = RegExp.$1.trim();
systemGeneralObj['switchovertimeout'] = data;
}
if (ModifiedDataNode.match(/crypto-local pki rcp (.*)/)) {
certArr['certName'] = (RegExp.$1).trim();
certArr['certOcspUrl'] = "none";
certArr['certOcspResponderCheck'] = "none";
certArr['certOcspResponderMethod'] = "";
} else if ((certArr['certName']) && (ModifiedDataNode.match(/ocsp-url (.*)/))) {
certArr['certOcspUrl'] = (RegExp.$1).trim();
} else if ((certArr['certName']) && (ModifiedDataNode.match(/ocsp-responder-cert (.*)/))) {
certArr['certOcspResponderCheck'] = (RegExp.$1).trim();
} else if ((certArr['certName']) && (ModifiedDataNode.match(/revocation-check (.*)/))) {
certArr['certOcspResponderMethod'] = (RegExp.$1).trim();
}
if (node[n].childNodes[0].nodeValue.match('!') && certArr['certName']) {
certObj.push(certArr);
certArr = [];
}
if (node[n].childNodes[0].nodeValue.match('snmp-server host')) {
var snmpTrapArr = {};
var snmpStr = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var hostRegExp = /host(?=\s)(.+?)(?=\s)/;
var snmpHost = (snmpStr.match(new RegExp(hostRegExp))[1]).trim();
var securityRegExp = /version\s(.+?)(?=\s)(.+?)(?=\s)/;
var snmp_securityStr = (snmpStr.match(new RegExp(securityRegExp))[2]).trim();
var snmp_version = (snmpStr.match(new RegExp(securityRegExp))[1]).trim();
var udpPortRegExp = /udp-port(?=\s)(.+?)(?=\s)/;
var snmpport = snmpStr.match(new RegExp(udpPortRegExp)) != null ? (snmpStr.match(new RegExp(udpPortRegExp))[1]).trim() : "";
var intervalRegExp = /interval(?=\s)(.+?)(?=\s)/;
var snmpInterval = snmpStr.match(new RegExp(intervalRegExp)) != null ? (snmpStr.match(new RegExp(intervalRegExp))[1]).trim() : "";
var retrycountRegExp = /retrycount(?=\s)(.+?)(?=\s)/;
var snmpRetrycount = snmpStr.match(new RegExp(retrycountRegExp)) != null ? (snmpStr.match(new RegExp(retrycountRegExp))[1]).trim() : "";
var engineidRegExp = /engine-id(?=\s)(.+?)(?=\s)/;
var snmpengineid = snmpStr.match(new RegExp(engineidRegExp)) != null ? (snmpStr.match(new RegExp(engineidRegExp))[1]).trim() : "";
var typeRegExp = /inform(?=\s)(.+?)/;
var snmpType = snmpStr.match(new RegExp(typeRegExp)) != null ? (snmpStr.match(new RegExp(typeRegExp))[0]).trim() : "";
snmpTrapArr['host'] = snmpHost;
if (snmp_version == "2c")
snmpTrapArr['version'] = "SNMPv2c";
else if (snmp_version == "1")
snmpTrapArr['version'] = "SNMPv1";
else if (snmp_version == "3")
snmpTrapArr['version'] = "SNMPv3";
else
snmpTrapArr['version'] = snmp_version;
snmpTrapArr['securitystr'] = snmp_securityStr;
snmpTrapArr['interval'] = snmpInterval;
snmpTrapArr['retrycount'] = snmpRetrycount;
snmpTrapArr['udpport'] = snmpport;
snmpTrapArr['engineid'] = snmpengineid;
snmpTrapArr['type'] = snmpType;
snmpTrapObj.push(snmpTrapArr);
}
if (node[n].childNodes[0].nodeValue.match('snmp-server user')) {
var snmpUserst = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var snmpUser = (snmpUserst.split(' ')[2]).trim();
var auth_protRegExp = /auth-prot\s(.+?)(?=\s)(.+?)(?=\s)/;
var snmpAuthProt = snmpUserst.match(new RegExp(auth_protRegExp)) != null ? (snmpUserst.match(new RegExp(auth_protRegExp))[1]).trim() : "";
var snmpAuthPass = snmpUserst.match(new RegExp(auth_protRegExp)) != null ? (snmpUserst.match(new RegExp(auth_protRegExp))[2]).trim() : "";
var priv_protRegExp = /priv-prot\s(.+?)(?=\s)(.+?)(?=\s)/;
var snmpPrivProt = snmpUserst.match(new RegExp(priv_protRegExp)) != null ? (snmpUserst.match(new RegExp(priv_protRegExp))[1]).trim() : "";
var snmpPrivPass = snmpUserst.match(new RegExp(priv_protRegExp)) != null ? (snmpUserst.match(new RegExp(priv_protRegExp))[2]).trim() : "";
var rnpSnmpUserDataNodeArrMu = [];
rnpSnmpUserDataNodeArrMu['snmpuser'] = snmpUser;
rnpSnmpUserDataNodeArrMu['authProtocol'] = snmpAuthProt.toUpperCase();
rnpSnmpUserDataNodeArrMu['snmppass'] = snmpAuthPass;
rnpSnmpUserDataNodeArrMu['privProtocol'] = snmpPrivProt.toUpperCase();
rnpSnmpUserDataNodeArrMu['passwordPriv'] = snmpPrivPass;
snmpUserObj.push(rnpSnmpUserDataNodeArrMu);
}
if (node[n].childNodes[0].nodeValue.match('wired aaa-profile')) {
var aaaProfDataNode = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var aaaProfRegExp = /vlan\s(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)(.*)/;
var aaaProfName = aaaProfDataNode.match(new RegExp(aaaProfRegExp))[4].trim();
var aaaProfVlan = aaaProfDataNode.match(new RegExp(aaaProfRegExp))[1].trim();
userVlanaaaProf['vlan'] = aaaProfVlan;
userVlanaaaProf['aaaprof'] = aaaProfName;
aaaProfile.push(userVlanaaaProf);
userVlanaaaProf = [];
}
if (node[n].childNodes[0].nodeValue.match('interface vlan')) {
var userVlanStr = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
userVlanObj = [];
userVlanObj['vlanid'] = (userVlanStr.split('interface vlan')[1]).trim();
userVlanObj['vlannatinside'] = "false";
userVlanObj['vlannatoutside'] = "false";
userVlanObj['vlanbcmc'] = "false";
userVlanObj['vlanoperstate'] = "down";
userVlanObj['vlanipigmp'] = "false";
userVlanObj['vlanpppoe'] = "";
userVlanObj['description'] = "";
userVlanObj['ipaddrinternal'] = "";
userVlanObj['maxsegment'] = "";
userVlanObj['servicename'] = "";
userVlanObj['username'] = "";
userVlanObj['password'] = "";
userVlanObj['helperIp'] = [];
}
if (node[n].childNodes[0].nodeValue.match('ip address internal') && userVlanObj['vlanid']) {
var ipAddrInternal = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (ipAddrInternal === "ip address internal") {
userVlanObj['ipaddrinternal'] = 'true';
userVlanObj['vlanpppoe'] = 'dhcp-pool';
}
}
if (userVlanObj['vlanid'] && node[n].childNodes[0].nodeValue.match('ip helper-address')) {
var NetworkinghelperServer = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var helperRegExp = /ip helper-address\s(.*)/;
var helperIp = NetworkinghelperServer.match(new RegExp(helperRegExp))[1];
userVlanObj['helperIp'].push(helperIp);
}
if ((node[n].childNodes[0].nodeValue).trim().match('bcmc-optimization')) {
var bcmcVlanInterface = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (bcmcVlanInterface === "bcmc-optimization") {
userVlanObj['vlanbcmc'] = 'true';
} else if (bcmcVlanInterface === "no bcmc-optimization") {
userVlanObj['vlanbcmc'] = 'false';
}
}
if (node[n].childNodes[0].nodeValue.match('operstate up')) {
var uperVlanInterface = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (uperVlanInterface === "operstate up") {
userVlanObj['vlanoperstate'] = 'up';
} else if (uperVlanInterface === "no operstate up") {
userVlanObj['vlanoperstate'] = 'down';
}
}
if (node[n].childNodes[0].nodeValue.match('ip nat inside')) {
var natVlanInterface = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (natVlanInterface === "ip nat inside") {
userVlanObj['vlannatinside'] = 'true';
} else if (natVlanInterface === "no ip nat inside") {
userVlanObj['vlannatinside'] = 'false';
}
}
if (node[n].childNodes[0].nodeValue.match('ip nat outside')) {
var natVlanInterface = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (natVlanInterface === "ip nat outside") {
userVlanObj['vlannatoutside'] = 'true';
} else if (natVlanInterface === "no ip nat outside") {
userVlanObj['vlannatoutside'] = 'false';
}
}
if (node[n].childNodes[0].nodeValue.match('pppoe-max-segment-size')) {
var maxSegment = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var maxSeg = /pppoe-max-segment-size\s(.*)/;
var maxSegmentSize = maxSegment.match(new RegExp(maxSeg))[1];
userVlanObj['maxsegment'] = maxSegmentSize;
}
if (node[n].childNodes[0].nodeValue.match('pppoe-username')) {
var pppoeUsername = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var user = /pppoe-username\s(.*)/;
var pppoeUser = pppoeUsername.match(new RegExp(user))[1];
userVlanObj['username'] = pppoeUser;
}
if (node[n].childNodes[0].nodeValue.match('pppoe-password')) {
var pppoePassword = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var pass = /pppoe-password\s(.*)/;
var pppoePass = pppoePassword.match(new RegExp(pass))[1];
userVlanObj['password'] = pppoePass;
}
if (node[n].childNodes[0].nodeValue.match('pppoe-service-name')) {
var pppoeServiceName = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var ser = /pppoe-service-name\s(.*)/;
var pppoeService = pppoeServiceName.match(new RegExp(ser))[1];
userVlanObj['servicename'] = pppoeService;
}
if (node[n].childNodes[0].nodeValue.match('ip igmp snooping')) {
var natVlanInterface = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (natVlanInterface.trim() === "ip igmp snooping") {
userVlanObj['vlanipigmp'] = 'true';
}
}
if (node[n].childNodes[0].nodeValue.match('ip address pppoe')) {
var pppoeVlanInterface = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (pppoeVlanInterface === "ip address pppoe") {
userVlanObj['vlanpppoe'] = 'pppoe';
}
}
if (node[n].childNodes[0].nodeValue.match('ip ospf area') && userVlanObj['vlanid']) {
var ipospfAreaStr = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var regExospf = /ip ospf area\s(.*)/;
var ospfArea = ipospfAreaStr.match(new RegExp(regExospf))[1];
userVlanObj['ipospfArea'] = ospfArea;
}
if (node[n].childNodes[0].nodeValue.match('ip address dhcp-client')) {
var dhcpVlanInterface = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (dhcpVlanInterface === "ip address dhcp-client") {
userVlanObj['vlanpppoe'] = 'dhcp-client';
}
}
if (node[n].childNodes[0].nodeValue.match('description')) {
var descriptionInterface = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var desc = /description\s(.*)/;
var descriptionInterface = descriptionInterface.match(new RegExp(desc))[1];
userVlanObj['description'] = descriptionInterface;
}
if (node[n].childNodes[0].nodeValue.match('!') && userVlanObj['vlanid']) {
userVlanFinalObj.push(userVlanObj);
userVlanObj = [];
}
if (node[n].childNodes[0].nodeValue.match('uplink enable')) {
uplinkstatus = "enable";
}
if (node[n].childNodes[0].nodeValue.match('uplink health-check ip')) {
var RegExphealthIPFqdn = /uplink health-check ip\s(.*)/;
var healthIPFqdn = ModifiedDataNode.match(new RegExp(RegExphealthIPFqdn))[1];
healthcheckIPFqdn = healthIPFqdn.trim();
} else if (node[n].childNodes[0].nodeValue.match('uplink health-check')) {
var health = /uplink health-check\s(.*)/;
var healthStatus = ModifiedDataNode.match(new RegExp(health))[1];
healthcheckStatus = healthStatus.trim();
}
if (node[n].childNodes[0].nodeValue.match('uplink wired vlan')) {
uplinkVlanObj = [];
uplinkVlanObj['uplinksts'] = "false";
uplinkVlanObj['priority'] = "";
uplinkVlanObj['vlanid'] = "";
uplinkVlanObj['vlanbcmc'] = "";
uplinkVlanObj['vlannatinside'] = "";
uplinkVlanObj['vlannatoutside'] = "";
uplinkVlanObj['vlanoperstate'] = "down";
uplinkVlanObj['vlanpppoe'] = "";
uplinkVlanObj['description'] = "";
uplinkVlanObj['maxsegment'] = "";
uplinkVlanObj['servicename'] = "";
uplinkVlanObj['username'] = "";
uplinkVlanObj['password'] = "";
uplinkVlanObj['ipospfArea'] = "";
var uplink = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var uplinkVal = "";
var priorityVal = "";
var uplinksts = "false";
var uplinkstr = uplink.trim().split('priority')[0];
var prioStr = uplink.trim().split('priority')[1];
if (uplinkstr) {
var expUplink = /uplink wired vlan\s(.*)/;
var uplinkVal = uplinkstr.match(new RegExp(expUplink))[1].trim();
uplinksts = "true";
}
if (prioStr) {
var priorityVal = prioStr.trim();
}
uplinkVlanObj['uplinkvlan'] = uplinkVal;
uplinkVlanObj['uplinksts'] = uplinksts;
uplinkVlanObj['priority'] = priorityVal;
uplinkVlanFinalObj.push(uplinkVlanObj);
uplinkVlanObj = [];
}
if (node[n].childNodes[0].nodeValue.match('uplink cellular priority')) {
var uplinkCellularPriorityStr = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
uplinkCellularPriorityObj = (uplinkCellularPriorityStr.split('uplink cellular priority')[1]).trim()
}
if (node[n].childNodes[0].nodeValue.match('interface tunnel')) {
var NetworkingStrTunnel = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
tunnelDataArr = [];
var regExptunnel = /interface tunnel\s(\d+)/;
var tunnelId = NetworkingStrTunnel.match(new RegExp(regExptunnel))[1];
tunnelDataArr['tunnel_id'] = tunnelId;
tunnelDataArr['tunnel_source'] = "";
tunnelDataArr['tunnel_dest'] = "";
tunnelDataArr['ospf_area'] = "";
tunnelDataArr['tunnel_mode'] = "";
tunnelDataArr['tunnel_vlan'] = "";
tunnelDataArr['tunnel_pool'] = "";
tunnelDataArr['tunnel_keepAlive'] = "";
tunnelDataArr['ipaddressinternal'] = "";
tunnelDataArr['tunnel_mtu'] = "";
tunnelDataArr['tunnel_ip'] = "";
tunnelDataArr['tunnel_netmask'] = "";
tunnelDataArr['tunnel_trusted'] = "";
tunnelDataArr['aclsession'] = "";
}
if (node[n].childNodes[0].nodeValue.match('tunnel vlan')) {
var NetworkingStrTunnelMode = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExptunnelMode = /tunnel vlan\s(.*)/;
var tunnelMode = NetworkingStrTunnelMode.match(new RegExp(regExptunnelMode))[1];
tunnelDataArr['tunnel_vlan'] = "vlan " + tunnelMode;
}
if (node[n].childNodes[0].nodeValue.match('trusted')) {
var NetworkingStrTunnelTrusted = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExptunnelTrusted = /trusted\s(.*)/;
var tunnelTrusted = NetworkingStrTunnelTrusted.trim();
tunnelDataArr['tunnel_trusted'] = tunnelTrusted;
}
if (tunnelDataArr && tunnelDataArr['tunnel_id'] && node[n].childNodes[0].nodeValue.match('ip access-group (.*) in')) {
var aclsessionStr = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var aclsessionRegExp = /ip access-group\s(.+?)(?=\s)/;
var aclsession = aclsessionStr.match(new RegExp(aclsessionRegExp))[1].trim();
tunnelDataArr['aclsession'] = aclsession;
}
if (node[n].childNodes[0].nodeValue.match('ip address') && !node[n].childNodes[0].nodeValue.match('ip address internal')) {
var NetworkingStrTunnelMode = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExptunnelMode = /ip address\s(.*)/;
var tunnelMode = NetworkingStrTunnelMode.match(new RegExp(regExptunnelMode))[1];
var arr = tunnelMode.split(" ");
tunnelDataArr['tunnel_ip'] = arr[0];
tunnelDataArr['tunnel_netmask'] = arr[1];
}
if (node[n].childNodes[0].nodeValue.match('ipv6 address') && !node[n].childNodes[0].nodeValue.match('ipv6 address internal')) {
var NetworkingStrTunnelMode = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExptunnelMode = /ipv6 address\s(.*)/;
var tunnelMode = NetworkingStrTunnelMode.match(new RegExp(regExptunnelMode))[1];
var arr = tunnelMode.split(" ");
tunnelDataArr['tunnel_ip'] = arr[0];
tunnelDataArr['tunnel_netmask'] = "";
}
if (node[n].childNodes[0].nodeValue.match('tunnel mode gre')) {
var NetworkingStrTunnelMode = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExptunnelMode = /tunnel mode gre\s(.*)/;
var tunnelMode = NetworkingStrTunnelMode.match(new RegExp(regExptunnelMode))[1];
tunnelDataArr['tunnel_mode'] = tunnelMode;
}
if (node[n].childNodes[0].nodeValue.match('tunnel keepalive')) {
var NetworkingStrTunnelkeepAlive = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExptunnelkeepAlive = /tunnel keepalive\s(.*)/;
var tunnelkeepAlive = NetworkingStrTunnelkeepAlive.match(new RegExp(regExptunnelkeepAlive))[1];
if (tunnelkeepAlive.match('cisco')) {
var tunnelKeepalive = tunnelkeepAlive;
} else {
var tunnelKeepalive = tunnelkeepAlive.split(" ")[0] + "-" + tunnelkeepAlive.split(" ")[1];
}
tunnelDataArr['tunnel_keepAlive'] = tunnelKeepalive;
}
if (node[n].childNodes[0].nodeValue.match('tunnel source')) {
var NetworkingStrTunnelSource = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExptunnelSource = /tunnel source\s(.*)/;
var tunnelSource = NetworkingStrTunnelSource.match(new RegExp(regExptunnelSource))[1];
if (tunnelSource.match('vlan')) {
var tunnelSrc = (tunnelSource.split('vlan')[1]).trim();;
} else {
var tunnelSrc = tunnelSource;
}
tunnelDataArr['tunnel_source'] = tunnelSrc;
}
if (node[n].childNodes[0].nodeValue.match('tunnel destination')) {
var NetworkingStrTunnelDest = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExptunnelDest = /tunnel destination\s(.*)/;
var tunnelDest = NetworkingStrTunnelDest.match(new RegExp(regExptunnelDest))[1];
tunnelDataArr['tunnel_dest'] = tunnelDest;
}
if (node[n].childNodes[0].nodeValue.match('ip ospf area') && (tunnelDataArr.tunnel_id != null || tunnelDataArr.tunnel_id != undefined)) {
var NetworkingStrTunnelOspfArea = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExptunnelOspfArea = /ip ospf area\s(.*)/;
var tunnelOspfAreaVal = NetworkingStrTunnelOspfArea.match(new RegExp(regExptunnelOspfArea))[1];
tunnelDataArr['ospf_area'] = tunnelOspfAreaVal.trim();
}
if (node[n].childNodes[0].nodeValue.match('ip address internal') && tunnelDataArr['tunnel_id']) {
var ipAddrInternal = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (ipAddrInternal === "ip address internal") {
tunnelDataArr['ipaddressinternal'] = 'true';
}
}
if (node[n].childNodes[0].nodeValue.match('mtu')) {
var NetworkingStrTunnelMode = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExptunnelMode = /mtu\s(.*)/;
var tunnelMode = NetworkingStrTunnelMode.match(new RegExp(regExptunnelMode))[1];
tunnelDataArr['tunnel_mtu'] = tunnelMode;
}
if (node[n].childNodes[0].nodeValue.match('!') && tunnelDataArr['tunnel_id']) {
tunnelFinalObj.push(tunnelDataArr);
tunnelDataArr = [];
}
if (node[n].childNodes[0].nodeValue.match('branch-dhcp-pool')) {
var NetworkingStrDhcpPoolName = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExpDhcpPoolName = /branch-dhcp-pool\s(.*)/;
var tunnelDhcpPoolName = NetworkingStrDhcpPoolName.match(new RegExp(regExpDhcpPoolName))[1];
dhcpPoolDataArr['dhcpPoolName'] = tunnelDhcpPoolName;
dhcpPoolDataArr['dhcpPoolType'] = "";
dhcpPoolDataArr['dhcpPoolDomainName'] = "";
dhcpPoolDataArr['dhcpPoolSource'] = "";
dhcpPoolDataArr['dhcpPoolDest'] = "";
dhcpPoolDataArr['dnsServer'] = "";
dhcpPoolDataArr['startip'] = "";
dhcpPoolDataArr['endip'] = "";
dhcpPoolDataArr['host'] = "";
dhcpPoolDataArr['pooltypevlan'] = "";
dhcpPoolDataArr['lease'] = "";
dhcpPoolDataArr['option'] = [];
dhcpPoolDataArr['helperIp'] = [];
}
if (node[n].childNodes[0].nodeValue.match('pool-type tunnel')) {
var NetworkingStrTunnelPoolType = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExpTunnelPoolType = /pool-type tunnel\s(.*)/;
var dhcpTunnelPoolType = NetworkingStrTunnelPoolType.match(new RegExp(regExpTunnelPoolType))[1];
dhcpPoolDataArr['dhcpPoolType'] = dhcpTunnelPoolType;
}
if ((dhcpPoolDataArr['dhcpPoolName']) && node[n].childNodes[0].nodeValue.match('domain-name')) {
var NetworkingStrDomainName = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExpDomainName = /domain-name\s(.*)/;
var DomainName = NetworkingStrDomainName.match(new RegExp(regExpDomainName))[1];
dhcpPoolDataArr['dhcpPoolDomainName'] = DomainName;
}
if (dhcpPoolDataArr['dhcpPoolName'] && node[n].childNodes[0].nodeValue.match('pool-type vlan')) {
var NetworkingStrPoolType = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var poolVlanRegExp = /pool-type vlan\s(.*)/;
var poolTypeVlan = NetworkingStrPoolType.match(new RegExp(poolVlanRegExp))[1];
dhcpPoolDataArr['pooltypevlan'] = poolTypeVlan;
for (var i = 0; i < userVlanFinalObj.length; i++) {
if (userVlanFinalObj[i].vlanid == poolTypeVlan) {
dhcpPoolDataArr['helperIp'] = userVlanFinalObj[i].helperIp;
break;
} else continue;
}
}
if (dhcpPoolDataArr['dhcpPoolName'] && dhcpPoolDataArr['option'] && node[n].childNodes[0].nodeValue.match(/option (.*)/)) {
var NetworkingStrOptionType = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '\"');
var poolOptionRegExp = /option\s(.*)/;
var poolOption = NetworkingStrOptionType.match(new RegExp(poolOptionRegExp))[1];
dhcpPoolDataArr['option'].push(poolOption);
}
if (dhcpPoolDataArr['dhcpPoolName'] && dhcpPoolDataArr['lease'] == "" && node[n].childNodes[0].nodeValue.match(/lease (.*)/)) {
var NetworkingStrLease = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var poolLeaseRegExp = /lease\s(.*)/;
var poolLease = NetworkingStrLease.match(new RegExp(poolLeaseRegExp))[1];
dhcpPoolDataArr['lease'] = poolLease;
}
if (dhcpPoolDataArr['dhcpPoolName'] && node[n].childNodes[0].nodeValue.match('dns-server')) {
var NetworkingStrDnsServer = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var dnsRegExp = /dns-server\s(.*)/;
var dnsServer = NetworkingStrDnsServer.match(new RegExp(dnsRegExp))[1];
dhcpPoolDataArr['dnsServer'] = dnsServer;
}
if (dhcpPoolDataArr['dhcpPoolName'] && node[n].childNodes[0].nodeValue.match('range startip') && node[n].childNodes[0].nodeValue.match('endip') && node[n].childNodes[0].nodeValue.match('hosts')) {
var dgcp_range = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exprange = /range\s(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)/;
var startIp = dgcp_range.match(new RegExp(exprange))[2].trim();
var endIp = dgcp_range.match(new RegExp(exprange))[4].trim();
var host = dgcp_range.match(new RegExp(exprange))[6].trim();
dhcpPoolDataArr['startip'] = startIp;
dhcpPoolDataArr['endip'] = endIp;
dhcpPoolDataArr['host'] = host;
}
if (node[n].childNodes[0].nodeValue.match('!') && dhcpPoolDataArr['dhcpPoolName']) {
dhcpPoolFinalObj.push(dhcpPoolDataArr);
dhcpPoolDataArr = [];
}
if (node[n].childNodes[0].nodeValue.match('controller-ip vlan')) {
var str = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var targetRegExp = /controller-ip vlan\s(.*)/;
var vlanid = str.match(new RegExp(targetRegExp))[1].trim();
controllerIPVlan = Number(vlanid);
}
if (node[n].childNodes[0].nodeValue.match('ip radius nas-ip nas-vlan')) {
var str = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var targetRegExp = /ip radius nas-ip nas-vlan\s(.*)/;
var vlanid = str.match(new RegExp(targetRegExp))[1].trim();
overrideNasIPVlan = Number(vlanid);
}
if (node[n].childNodes[0].nodeValue.match('interface vlan')) {
var mainCount = n + 1;
while (node[mainCount] && !node[mainCount].childNodes[0].nodeValue.match('!')) {
if (node[mainCount].childNodes[0].nodeValue.match('interface vlan')) {
break;
}
if (node[mainCount].childNodes[0].nodeValue.match('ip access-group')) {
var str = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var targetRegExp = /interface vlan\s(.*)/;
var vlanid = str.match(new RegExp(targetRegExp))[1].trim();
var len = pbrTarget.length;
var valueArr = [];
valueArr = node[mainCount].childNodes[0].nodeValue.trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '').split(" ");
if (valueArr.indexOf("access-group") > -1) {
pbrTarget[len] = {};
pbrTarget[len].name = valueArr[2];
pbrTarget[len].type = "vlan";
pbrTarget[len].target = vlanid;
}
}
mainCount++;
}
}
if (node[n].childNodes[0].nodeValue.match('routing-policy-map')) {
var valueArr = [];
var len = pbrTarget.length;
var valueArr = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '').split(" ");;
pbrTarget[len] = {};
pbrTarget[len].name = valueArr[4];
pbrTarget[len].type = "role";
pbrTarget[len].target = valueArr[2];
}
if (node[n].childNodes[0].nodeValue.match('ip nexthop-list')) {
var nextHopStr = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var nextHopRegExp = /ip nexthop-list\s(.*)/;
var nextHopStrName = nextHopStr.match(new RegExp(nextHopRegExp))[1].trim();
var len = nextHopValueArr.length;
var ipString = "";
var preeFail = "Disabled"
var valueArr = [];
n++;
while (node[n] && !node[n].childNodes[0].nodeValue.match('!')) {
valueArr = node[n].childNodes[0].nodeValue.trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '').split(" ");
if (valueArr.indexOf("ip") > -1) {
if (valueArr[1].match("dhcp")) {
if (valueArr.indexOf("priority") > -1) {
ipString += "vlan " + valueArr[3] + " (" + valueArr[5] + ")" + ",";
} else {
ipString += "vlan " + valueArr[3] + ",";
}
} else {
if (valueArr.indexOf("priority") > -1) {
ipString += valueArr[1] + " (" + valueArr[3] + ")" + ",";
} else {
ipString += valueArr[1] + ",";
}
}
}
if (valueArr.indexOf("preemptive-failover") > -1) {
preeFail = "Enabled";
}
n++;
}
if (ipString.indexOf(",", ipString.length - 1) > -1) {
ipString = ipString.slice(0, ipString.length - 1);
}
nextHopValueArr[len] = [];
nextHopValueArr[len][0] = nextHopStrName;
nextHopValueArr[len][1] = "";
nextHopValueArr[len][2] = preeFail;
nextHopValueArr[len][3] = "";
nextHopValueArr[len][4] = ipString;
}
if (node[n].childNodes[0].nodeValue.match('ip access-list route')) {
var str = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var nameReg = /ip access-list route\s(.*)/;
var name = str.match(new RegExp(nameReg))[1].trim();
routeACLrules[name] = [];
var len = routeACLrules[name].length;
routeACLrules[name][len] = {};
routeACLrules[name][len].name = name;
routeACLrules[name][len].action = "";
routeACLrules[name][len].application = "";
routeACLrules[name][len].dest = "";
routeACLrules[name][len].ipVersion = "IPv4";
routeACLrules[name][len].prio = "";
routeACLrules[name][len].service = "";
routeACLrules[name][len].sessiontype = "";
routeACLrules[name][len].source = "";
var valueArr = [];
n++;
var srcDesKeyArr = [
["any", 0],
["localip", 0],
["user", 1],
["host", 1],
["alias", 1],
["network", 2]
];
var serAppArr = [
["any", 0],
["app", 1],
["appcategory", 1],
["icmp", 1],
["tcp", 2],
["udp", 2]
];
while (node[n] && node[n].childNodes[0].nodeValue.trim() != "!") {
valueArr = node[n].childNodes[0].nodeValue.trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '').split(" ");
if (routeACLrules[name][len].source) {
len++;
routeACLrules[name][len] = {};
}
routeACLrules[name][len].source = valueArr[0];
routeACLrules[name][len].dest = valueArr[1];
routeACLrules[name][len].service = "";
routeACLrules[name][len].application = valueArr[3];
for (var i = 0; i < srcDesKeyArr.length; i++) {
if (srcDesKeyArr[i][0] == valueArr[0]) {
var value = valueArr[0];
valueArr.splice(0, 1);
if (srcDesKeyArr[i][1] == 1) {
value += " " + valueArr[0];
valueArr.splice(0, 1);
} else if (srcDesKeyArr[i][1] == 2) {
value += " " + valueArr[0] + " " + valueArr[1];
valueArr.splice(0, 2);
}
routeACLrules[name][len].source = value
break;
}
};
for (var i = 0; i < srcDesKeyArr.length; i++) {
if (srcDesKeyArr[i][0] == valueArr[0]) {
var value = valueArr[0];
valueArr.splice(0, 1);
if (srcDesKeyArr[i][1] == 1) {
value += " " + valueArr[0];
valueArr.splice(0, 1);
} else if (srcDesKeyArr[i][1] == 2) {
value += " " + valueArr[0] + " " + valueArr[1];
valueArr.splice(0, 2);
}
routeACLrules[name][len].dest = value
break;
}
};
for (var i = 0; i < serAppArr.length; i++) {
if (serAppArr[i][0] == valueArr[0]) {
var value = valueArr[0];
valueArr.splice(0, 1);
if (serAppArr[i][1] == 1) {
value += " " + valueArr[0];
valueArr.splice(0, 1);
} else if (serAppArr[i][1] == 2) {
value += " " + valueArr[0] + " " + valueArr[1];
valueArr.splice(0, 2);
}
routeACLrules[name][len].service = value;
break;
}
};
if (routeACLrules[name][len].service == "") {
var value = valueArr[0];
valueArr.splice(0, 1);
routeACLrules[name][len].service = value;
}
routeACLrules[name][len].action = valueArr.toString().replace(/,/g, " ");
n++;
}
}
if (node[n].childNodes[0].nodeValue.match('interface gigabitethernet') || (node[n].childNodes[0].nodeValue.match('interface cellular'))) {
var portStr = ((node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '')).trim();
var interfacetype = (node[n].childNodes[0].nodeValue.match('interface cellular')) ? "cellular" : "gigabitethernet";
var portSlot = (interfacetype != "cellular") ? (portStr.split('interface gigabitethernet')[1]).trim().split(" ")[0] : "Cellular interface";
if (!portDataFinalObj["GE-" + portSlot] && portSlot !== "Cellular interface") {
portDataFinalObj["GE-" + portSlot] = [];
}
if (!portDataFinalObj[portSlot] && portSlot == "Cellular interface") {
portDataFinalObj[portSlot] = [];
}
if ((portDataFinalObj["GE-" + portSlot] && portDataFinalObj["GE-" + portSlot]['port'] != "GE-" + portSlot) || (portSlot == "Cellular interface" && portDataFinalObj[portSlot] && portDataFinalObj[portSlot]['port'] != portSlot)) {
portDataArr = [];
portDataArr['port'] = (portSlot != "Cellular interface") ? "GE-" + portSlot : portSlot;
portDataArr['shutdown'] = 'false';
portDataArr['trusted'] = (portSlot != "Cellular interface") ? "" : "true";
portDataArr['speed'] = "auto";
portDataArr['duplex'] = "auto";
portDataArr['desc'] = "";
portDataArr['nativevlan'] = "";
portDataArr['trunkvlan'] = ""
portDataArr['portmode'] = "access";
portDataArr['portfast'] = "";
portDataArr['bpduguard'] = "";
portDataArr['accessvlan'] = "";
portDataArr['aclin'] = "";
portDataArr['aclout'] = "";
portDataArr['aclsession'] = "";
portDataArr['aclsessionvlan'] = "";
portDataArr['jumboMtu'] = "jumboMtu disable";
portDataArr['trustedVlan'] = "";
}
}
if (node[n].childNodes[0].nodeValue.match('duplex')) {
var portStr1 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var portduplex = portStr1.split('duplex')[1].trim();
portDataArr['duplex'] = portduplex;
}
if ((portDataArr['port']) && (node[n].childNodes[0].nodeValue.match('jumbo'))) {
var portStr1 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (portStr1 == "jumbo")
portDataArr['jumboMtu'] = "jumboMtu enable";
}
if ((portDataArr['port']) && (node[n].childNodes[0].nodeValue.match('shutdown'))) {
var portStr1 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (portStr1 == "shutdown")
portDataArr['shutdown'] = 'true';
}
if (node[n].childNodes[0].nodeValue.match('speed')) {
var portStr2 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var portspeed = portStr2.split('speed')[1].trim();
portDataArr['speed'] = portspeed;
}
if (node[n].childNodes[0].nodeValue.match('description')) {
var portStr3 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var portdesc = portStr3.split('description')[1].trim();
portDataArr['desc'] = portdesc;
}
if (node[n].childNodes[0].nodeValue.match('switchport trunk native vlan')) {
var portStr5 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if ((portStr5.split('switchport trunk native vlan')[0].trim()) == "")
var portnativVlan = portStr5.split('switchport trunk native vlan')[1].trim();
portDataArr['nativevlan'] = portnativVlan;
}
if (node[n].childNodes[0].nodeValue.match('switchport trunk allowed vlan')) {
var portStr6 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (portStr6.split('switchport trunk allowed vlan')[0].trim() == "")
var porttrunkVlan = portStr6.split('switchport trunk allowed vlan')[1].trim();
portDataArr['trunkvlan'] = porttrunkVlan;
}
if (node[n].childNodes[0].nodeValue.match('switchport access vlan')) {
var portStr7 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (portStr7.split('switchport access vlan')[0].trim() == "")
var portAccessVlan = portStr7.split('switchport access vlan')[1].trim();
portDataArr['accessvlan'] = portAccessVlan;
}
if (node[n].childNodes[0].nodeValue.match('trusted vlan')) {
var portStr5 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
portDataArr['trustedVlan'] = portStr5.split('trusted vlan')[1].trim();
}
else if (node[n].childNodes[0].nodeValue.match('trusted')) {
var portStr4 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (portStr4 === 'trusted')
portDataArr['trusted'] = 'true';
}
if (node[n].childNodes[0].nodeValue.match('switchport mode trunk')) {
var portStr9 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (portStr9 === 'switchport mode trunk')
portDataArr['portmode'] = 'trunk';
}
if (node[n].childNodes[0].nodeValue.match('switchport mode access')) {
var portStr19 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (portStr19 === 'switchport mode access')
portDataArr['portmode'] = 'access';
}
if (node[n].childNodes[0].nodeValue.match('spanning-tree portfast')) {
var portStr10 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (portStr10 === 'spanning-tree portfast')
portDataArr['portfast'] = 'true';
}
if (node[n].childNodes[0].nodeValue.match('spanning-tree bpduguard')) {
var portStr11 = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
if (portStr11 === 'spanning-tree bpduguard')
portDataArr['bpduguard'] = 'true';
}
if (portDataArr && portDataArr['port'] && node[n].childNodes[0].nodeValue.match('ip access-group (.*) in')) {
var aclinStr = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var aclinRegExp = /ip access-group\s(.+?)(?=\s)/;
var aclin = aclinStr.match(new RegExp(aclinRegExp))[1].trim();
portDataArr['aclin'] = aclin;
}
if (portDataArr && portDataArr['port'] && node[n].childNodes[0].nodeValue.match('ip access-group (.*) out')) {
var acloutStr = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var acloutRegExp = /ip access-group\s(.+?)(?=\s)/;
var aclout = acloutStr.match(new RegExp(acloutRegExp))[1].trim();
portDataArr['aclout'] = aclout;
}
if (portDataArr && portDataArr['port'] && node[n].childNodes[0].nodeValue.match('ip access-group (.*) session')) {
var aclsessionStr = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var aclsessionRegExp = /ip access-group\s(.+?)(?=\s)/;
var aclaclsession = aclsessionStr.match(new RegExp(aclsessionRegExp))[1].trim();
portDataArr['aclsession'] = aclaclsession;
}
if (portDataArr && portDataArr['port'] && node[n].childNodes[0].nodeValue.match('ip access-group') && node[n].childNodes[0].nodeValue.match('session') && node[n].childNodes[0].nodeValue.match('vlan')) {
var aclsessionVlanStr = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var aclsessionVlanRegExp = /ip access-group\s(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)(.*)/;
var aclaclsessionVlan = aclsessionVlanStr.match(new RegExp(aclsessionVlanRegExp))[4].trim();
portDataArr['aclsessionvlan'] = aclaclsessionVlan;
}
if (node[n].childNodes[0].nodeValue.match('!') && portDataArr['port']) {
portDataFinalObj[portDataArr['port']] = portDataArr
portDataArr = [];
}
if (node[n].childNodes[0].nodeValue.match('ip route')) {
if ((node[n].childNodes[0].nodeValue).trim().split('ip route')[0] === "") {
var iproute = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var expipr = /ip route\s(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)(.*)/;
var destIP = iproute.match(new RegExp(expipr))[1].trim();
var destMask = iproute.match(new RegExp(expipr))[2].trim();
var nextHope = iproute.match(new RegExp(expipr))[3].trim();
var nextHopeCost = iproute.match(new RegExp(expipr))[4].trim();
starticRoutArr['destip'] = destIP;
starticRoutArr['destmask'] = destMask;
starticRoutArr['nexthope'] = (nextHopeCost !== "") ? nextHope + " " + nextHopeCost : nextHope;
starticRoutArr['ipsectunnel'] = "";
starticRouteFinalObj.push(starticRoutArr);
starticRoutArr = [];
}
}
if (node[n].childNodes[0].nodeValue.match('ip route') && node[n].childNodes[0].nodeValue.match('ipsec')) {
var iproute2 = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var expipr = /ip route\s(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)/;
var destIP = iproute2.match(new RegExp(expipr))[1].trim();
var destMask = iproute2.match(new RegExp(expipr))[2].trim();
var ipsec = iproute2.match(new RegExp(expipr))[3].trim();
if (ipsec != "") {
var ipsecVal = iproute2.match(new RegExp(expipr))[4].trim();
}
starticRoutIpsecArr['destip'] = destIP;
starticRoutIpsecArr['destmask'] = destMask;
starticRoutIpsecArr['nexthope'] = "";
starticRoutIpsecArr['ipsectunnel'] = ipsecVal;
starticRouteIpsecFinalObj.push(starticRoutIpsecArr);
starticRoutIpsecArr = [];
}
if ((node[n].childNodes[0].nodeValue).trim() === 'spanning-tree') {
sptArr['spanningTree'] = 'true';
} else if ((node[n].childNodes[0].nodeValue).trim() === 'no spanning-tree') {
sptArr['spanningTree'] = 'false';
}
if (node[n].childNodes[0].nodeValue.match('spanning-tree mode')) {
var smode = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var expM = /spanning-tree mode\s(.+?)(?=\s)(.+?)(?=\s)/;
var sptmode = (smode.match(new RegExp(expM))[1]).trim();
sptArr['rnmode'] = sptmode;
}
if (node[n].childNodes[0].nodeValue.match('forward-time')) {
var ft = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var expf = /forward-time\s(.+?)(?=\s)(.+?)(?=\s)/;
var fwdTime = (ft.match(new RegExp(expf))[1]).trim();
sptArr['forward_time'] = fwdTime;
}
if (node[n].childNodes[0].nodeValue.match('hello-time')) {
var ht = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exph = /hello-time\s(.+?)(?=\s)(.+?)(?=\s)/;
var heloTime = (ht.match(new RegExp(exph))[1]).trim();
sptArr['hello_time'] = heloTime;
}
if (node[n].childNodes[0].nodeValue.match('max-age')) {
var ma = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var expm = /max-age\s(.+?)(?=\s)(.+?)(?=\s)/;
var maxAge = (ma.match(new RegExp(expm))[1]).trim();
sptArr['maxage'] = maxAge;
}
if (node[n].childNodes[0].nodeValue.match('spanning-tree priority')) {
var prio = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var expp = /spanning-tree priority\s(.+?)(?=\s)(.+?)(?=\s)/;
var priority = (prio.match(new RegExp(expp))[1]).trim();
sptArr['priority'] = priority;
}
if (node[n].childNodes[0].nodeValue.match('spanning-tree vlan') && !node[n].childNodes[0].nodeValue.match('spanning-tree vlan range')) {
var vlan = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exppVlan = /spanning-tree vlan (.*)/;
var sptVlan = (vlan.match(new RegExp(exppVlan))[1]).trim();
sptArr['vlan'] = sptVlan;
}
if (node[n].childNodes[0].nodeValue.match('spanning-tree vlan range')) {
var vlanrange = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exppVlanRange = /spanning-tree vlan range(.*)/;
var sptVlanRange = (vlanrange.match(new RegExp(exppVlanRange))[1]).trim();
sptArr['vlanrange'] = sptVlanRange;
}
if (node[n].childNodes[0].nodeValue.match('ip ospf area')) {
var NetworkingStrTunnelOspfArea = (node[n].childNodes[0].nodeValue).trim().replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var regExptunnelOspfArea = /ip ospf area\s(.*)/;
var tunnelOspfAreaStub = NetworkingStrTunnelOspfArea.match(new RegExp(regExptunnelOspfArea))[1];
tunnelDataOspfArr['ospf_area'] = tunnelOspfAreaStub.trim();
}
if (node[n].childNodes[0].nodeValue.match('mgmt-server type amp primary-server ')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /mgmt-server type amp primary-server (.*) profile (.*) /;
var airwaveServer = (data.match(new RegExp(exp))[1]).trim();
systemServerObj['airwaveServer'] = (airwaveServer) ? (airwaveServer) : "";
}
if (node[n].childNodes[0].nodeValue.match('mgmt-server type ale primary-server ')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /mgmt-server type ale primary-server (.*) profile (.*) /;
var aleServer = (data.match(new RegExp(exp))[1]).trim();
systemServerObj['aleServer'] = (aleServer) ? (aleServer) : "";
}
if (node[n].childNodes[0].nodeValue.match('ip name-server ')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /ip name-server\s(.+?)(?=\s)(.+?)(?=\s)/;
var dnsServer = (data.match(new RegExp(exp))[1]).trim();
systemServerObj['dnsServer'] = (dnsServer) ? (dnsServer) : "";
}
if (node[n].childNodes[0].nodeValue.match('ip domain-name ')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /ip domain-name\s(.*)/;
var dnsName = (data.match(new RegExp(exp))[1]).trim();
systemServerObj['systemDomainName'] = (dnsName) ? (dnsName) : "";
}
if (node[n].childNodes[0].nodeValue.match('ip radius source-interface vlan ')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /ip radius source-interface vlan\s(.+?)(?=\s)/;
var srcInterface = (data.match(new RegExp(exp))[1]).trim();
systemServerObj['radiusSrcInterface'] = (srcInterface) ? (srcInterface) : "";
}
if (node[n].childNodes[0].nodeValue.match('switch-cert ')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /switch-cert\s(.+?)(?=\s)/;
var UIMgmtServer = (data.match(new RegExp(exp))[1]).trim();
systemServerObj['UIMgmtServerCert'] = (UIMgmtServer) ? (UIMgmtServer) : "";
}
if (node[n].childNodes[0].nodeValue.match('captive-portal-cert ')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /captive-portal-cert\s(.+?)(?=\s)/;
var clintCertServer = (data.match(new RegExp(exp))[1]).trim();
systemServerObj['clintCertServer'] = (clintCertServer) ? (clintCertServer) : "";
}
if (node[n].childNodes[0].nodeValue.match('logging ')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /logging\s(.+?)(?=\s)(.+?)(?=\s)/;
var loggingServerIP = (data.match(new RegExp(exp))[1]).trim();
if (WebUtil.validateIP(loggingServerIP) == "") {
systemServerObj['loggingServer'].push(loggingServerIP);
}
}
if (!bulkEditTimezone) {
if (node[n].childNodes[0].nodeValue.match('clock timezone ')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /clock timezone\s(.+?)(?=\s)(.+?)(?=\s)/;
var timezone = (data.match(new RegExp(exp))[1]).trim();
systemServerObj['timeZone'] = (timezone) ? (timezone) : "";
}
if (node[n].childNodes[0].nodeValue.match('clock summer-time ')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /clock summer-time (.*)/;
var timeDST = (data.match(new RegExp(exp))[1]).trim();
if (timeDST)
systemServerObj['timeZoneDST'] = "enable";
}
}
if (node[n].childNodes[0].nodeValue.match('firewall-visibility')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var expY = /firewall-visibility/;
var firewallStatus = (data.match(new RegExp(expY))) ? "enable" : "disable";
systemServerObj['firewallVisible'] = firewallStatus;
}
if (node[n].childNodes[0].nodeValue.match('firewall dpi')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var expY = /firewall dpi/;
var expN = /no firewall dpi/;
var apprfStatus = ((data.match(new RegExp(expY))) ? "enable" : ((data.match(new RegExp(expN))) ? "disable" : ""));
systemServerObj['appRf'] = apprfStatus;
}
if (node[n].childNodes[0].nodeValue.match('firewall web-cc')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var expY = /firewall web-cc/;
var expN = /no firewall web-cc/;
var appWebccStatus = ((data.match(new RegExp(expY))) ? "enable" : ((data.match(new RegExp(expN))) ? "disable" : ""));
systemServerObj['urlFiltering'] = appWebccStatus;
}
if (node[n].childNodes[0].nodeValue.match('firewall ipsec-mark-mgmt-frames')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var expY = /firewall ipsec-mark-mgmt-frames/;
var expN = /no firewall ipsec-mark-mgmt-frames/;
var ipsecMgmtStatus = ((data.match(new RegExp(expY))) ? "enable" : ((data.match(new RegExp(expN))) ? "disable" : ""));
systemServerObj['ipsecMgmtFrames'] = ipsecMgmtStatus;
}
if (node[n].childNodes[0].nodeValue.match('firewall jumbo')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var expY = /firewall jumbo/;
var expN = /no firewall jumbo/;
var jumbostatus = ((data.match(new RegExp(expY))) ? "enable" : ((data.match(new RegExp(expN))) ? "disable" : ""));
systemServerObj['jumboEnable'] = jumbostatus;
if (data.indexOf("mtu") !== -1) {
var mtuData = data.split("mtu");
systemServerObj['jumboMtuValue'] = mtuData[1] ? mtuData[1].trim() : 9216;
}
if (systemServerObj['jumboEnable'] == "enable" && systemServerObj['jumboMtuValue'] == "") {
systemServerObj['jumboMtuValue'] = 9216;
}
}
if (node[n].childNodes[0].nodeValue.match('web-skype4b-listen-port ')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /web-skype4b-listen-port (.*)/;
if (data.match(new RegExp(exp))) {
systemServerObj['LyncOption'] = (RegExp.$1).trim();
}
}
if ((node[n].childNodes[0].nodeValue.match('airgroup')) && (!airgroupFlag)) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /airgroup\s(.+?)(?=\s)(.+?)(?=\s)/;
var airgroupstatus = (((data.match(new RegExp(exp))[1]).trim() == "enable") ? "enable" : (((data.match(new RegExp(exp))[1]).trim() == "disable") ? "disable" : ""));
systemServerObj['airGroupStatus'] = airgroupstatus;
if ((airgroupstatus == "enable") || (airgroupstatus == "disable")) {
airgroupFlag = true;
}
}
if (node[n].childNodes[0].nodeValue.match('airgroup dlna')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /airgroup dlna\s(.+?)(?=\s)(.+?)(?=\s)/;
var airgroupdlnastatus = (((data.match(new RegExp(exp))[1]).trim() == "enable") ? "enable" : (((data.match(new RegExp(exp))[1]).trim() == "disable") ? "disable" : ""));
systemServerObj['airGroupDlnaStatus'] = airgroupdlnastatus;
} else if (node[n].childNodes[0].nodeValue.match('airgroup mdns')) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /airgroup mdns\s(.+?)(?=\s)(.+?)(?=\s)/;
var airgroupmdnsstatus = (((data.match(new RegExp(exp))[1]).trim() == "enable") ? "enable" : (((data.match(new RegExp(exp))[1]).trim() == "disable") ? "disable" : ""));
systemServerObj['airGroupMdnsStatus'] = airgroupmdnsstatus;
} else if (ModifiedDataNode.match("airgroup service DLNA Media")) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /airgroup service DLNA Media\s(.+?)(?=\s)/;
var airgroupdlnamediastatus = (((data.match(new RegExp(exp))[1]).trim() == "enable") ? "enable" : (((data.match(new RegExp(exp))[1]).trim() == "disable") ? "disable" : ""));
systemServerObj['airGroupDlnaMediaStatus'] = airgroupdlnamediastatus;
} else if (ModifiedDataNode.match("airgroup service DLNA Print")) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /airgroup service DLNA Print\s(.+?)(?=\s)/;
var airgroupdlnaprintstatus = (((data.match(new RegExp(exp))[1]).trim() == "enable") ? "enable" : (((data.match(new RegExp(exp))[1]).trim() == "disable") ? "disable" : ""));
systemServerObj['airGroupDlnaPrintStatus'] = airgroupdlnaprintstatus;
} else if (ModifiedDataNode.match("airgroup service DIAL")) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /airgroup service DIAL\s(.+?)(?=\s)/;
var airgroupdialtatus = (((data.match(new RegExp(exp))[1]).trim() == "enable") ? "enable" : (((data.match(new RegExp(exp))[1]).trim() == "disable") ? "disable" : ""));
systemServerObj['airGroupDialStatus'] = airgroupdialtatus;
} else if (ModifiedDataNode.match("airgroup service googlecast")) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /airgroup service googlecast\s(.+?)(?=\s)/;
var airgroupgooglecaststatus = (((data.match(new RegExp(exp))[1]).trim() == "enable") ? "enable" : (((data.match(new RegExp(exp))[1]).trim() == "disable") ? "disable" : ""));
systemServerObj['airGroupGoogleCastStatus'] = airgroupgooglecaststatus;
} else if (ModifiedDataNode.match("airgroup service itunes")) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /airgroup service itunes\s(.+?)(?=\s)/;
var airgroupitunesstatus = (((data.match(new RegExp(exp))[1]).trim() == "enable") ? "enable" : (((data.match(new RegExp(exp))[1]).trim() == "disable") ? "disable" : ""));
systemServerObj['airGroupItunesStatus'] = airgroupitunesstatus;
} else if (ModifiedDataNode.match("airgroup service airprint")) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /airgroup service airprint\s(.+?)(?=\s)/;
var airgroupairprintstatus = (((data.match(new RegExp(exp))[1]).trim() == "enable") ? "enable" : (((data.match(new RegExp(exp))[1]).trim() == "disable") ? "disable" : ""));
systemServerObj['airGroupAirprintStatus'] = airgroupairprintstatus;
} else if (ModifiedDataNode.match("airgroup service airplay")) {
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
var exp = /airgroup service airplay\s(.+?)(?=\s)/;
var airgroupairplaystatus = (((data.match(new RegExp(exp))[1]).trim() == "enable") ? "enable" : (((data.match(new RegExp(exp))[1]).trim() == "disable") ? "disable" : ""));
systemServerObj['airGroupAirplayStatus'] = airgroupairplaystatus;
}
if (node[n].childNodes[0].nodeValue.match('interface mgmt')) {
var intMgmtStr = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
intMgmtObj = [];
intMgmtObj['mgmt'] = (intMgmtStr.split('interface')[1]).trim();
}
if (node[n].childNodes[0].nodeValue.match('ip address') && intMgmtObj['mgmt']) {
var ipAddrStr = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
systemGeneralObj['interfaceManagementIp'] = ipAddrStr.split(" ")[2];
systemGeneralObj['interfaceManagementSubnetMask'] = ipAddrStr.split(" ")[3];
intMgmtObj = [];
}
if (ModifiedDataNode.match(/logging level (.*) network/)) {
systemServerObj['syslogNetwork'] = (RegExp.$1).trim();
} else if (ModifiedDataNode.match(/logging level (.*) security/)) {
systemServerObj['syslogSecurity'] = (RegExp.$1).trim();
} else if (ModifiedDataNode.match(/logging level (.*) system/)) {
systemServerObj['syslogSystem'] = (RegExp.$1).trim();
} else if (ModifiedDataNode.match(/logging level (.*) user/)) {
systemServerObj['syslogUser'] = (RegExp.$1).trim();
} else if (ModifiedDataNode.match(/logging level (.*) wireless/)) {
systemServerObj['syslogWireless'] = (RegExp.$1).trim();
} else if (ModifiedDataNode.match(/logging level (.*) ap-debug/)) {
systemServerObj['ap_debug'] = (RegExp.$1).trim();
} else if (ModifiedDataNode.match(/logging level (.*) user-debug/)) {
systemServerObj['userDebug'] = (RegExp.$1).trim();
}
if (node[n].childNodes[0].nodeValue.match(/crypto-local isakmp dpd /)) {
vpnDpdArr['dpdEnable'] = "enable";
var data = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '') + " ";
if (data.match(new RegExp(/crypto-local isakmp dpd idle-timeout (.*) retry-timeout (.*) retry-attempts (.*) /))) {
vpnDpdArr['dpdIdleTimeout'] = RegExp.$1;
vpnDpdArr['dpdRetryTimeout'] = RegExp.$2;
vpnDpdArr['dpdRetryAttempt'] = RegExp.$3.trim();
}
}
if (ModifiedDataNode.match(/crypto-local isakmp key (.*) /)) {
var ipsecMap = [];
if (ModifiedDataNode.match(new RegExp(/crypto-local isakmp key (.*) address (.*) netmask (.*) /))) {
ipsecMap['password'] = RegExp.$1;
ipsecMap['peerip'] = RegExp.$2;
ipsecMap['peeripNetmask'] = "255.255.255.255";
ipsecPasswordPeerMapping.push(ipsecMap);
} else if (ModifiedDataNode.match(new RegExp(/crypto-local isakmp key (.*) fqdn-any/))) {
ipsecMap['passwordFqdnAny'] = RegExp.$1.trim();
ipsecMap['peerip'] = "0.0.0.0";
ipsecMap['peeripNetmask'] = "255.255.255.255";
ipsecPasswordPeerMapping.push(ipsecMap);
} else if (ModifiedDataNode.match(new RegExp(/crypto-local isakmp key (.*) fqdn (.*) /))) {
ipsecMap['passwordFqdnId'] = RegExp.$1;
ipsecMap['KeyMapFqdnId'] = RegExp.$2;
ipsecMap['peerip'] = "0.0.0.0";
ipsecMap['peeripNetmask'] = "255.255.255.255";
ipsecPasswordPeerMapping.push(ipsecMap);
}
}
if (ModifiedDataNode.match(/crypto-local ipsec-map (.*)/)) {
var ipsecData = ModifiedDataNode;
var expipr = /crypto-local ipsec-map\s(.+?)(?=\s)(.+?)(?=\s)/;
var name = ipsecData.match(new RegExp(expipr))[1].trim();
var priority = ipsecData.match(new RegExp(expipr))[2].trim();
ipsecDataArr = [];
ipsecDataArr['name'] = name;
ipSecOptDataArr.push(name);
ipsecDataArr['priority'] = priority;
ipsecDataArr['status'] = "enable";
ipsecDataArr['srcNat'] = "";
ipsecDataArr['srcSubnetMsk'] = "";
ipsecDataArr['srcNatType'] = "ip";
ipsecDataArr['srcNatVlan'] = "";
ipsecDataArr['dstNatType'] = "ip";
ipsecDataArr['dstNat'] = "";
ipsecDataArr['dstSubnetMsk'] = "";
ipsecDataArr['peerGateway'] = "";
ipsecDataArr['peerCert'] = "";
ipsecDataArr['securityLifetimeSec'] = "";
ipsecDataArr['securityLifetimeSecDef'] = "enable";
ipsecDataArr['securityLifetimeKB'] = ""
ipsecDataArr['securityLifetimeKBDef'] = "enable";
ipsecDataArr['version'] = "none";
ipsecDataArr['ipcompression'] = "disable";
ipsecDataArr['factoryCertAuth'] = "disable";
ipsecDataArr['ikevPolicies'] = "none";
ipsecDataArr['vlan'] = "none";
ipsecDataArr['pfs'] = "none";
ipsecDataArr['preConnect'] = "";
ipsecDataArr['trustedTunnel'] = "";
ipsecDataArr['enforceNatt'] = "";
ipsecDataArr['transformSet'] = "";
ipsecDataArr['dynamicPeer'] = "disable";
ipsecDataArr['dynamicPeerInit'] = "";
ipsecDataArr['dynamicPeerResp'] = "";
ipsecDataArr['dynamicPeerInitFqdn'] = "";
ipsecDataArr['dynamicPeerRespFqdnAllPeer'] = "";
ipsecDataArr['dynamicPeerRespFqdnPerPeerId'] = "";
ipsecDataArr['dynamicPeerRespFqdnPerPeerIdFqdn'] = "";
ipsecDataArr['peerdataForTable'] = "";
ipsecDataArr['preSharedKeyStatus'] = "enable";
ipsecDataArr['preSharedKey'] = "";
ipsecDataArr['certificateStatus'] = "disable";
ipsecDataArr['serverCert'] = "none";
ipsecDataArr['caCert'] = "none";
}
if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.trim() === "disable")) {
ipsecDataArr['status'] = "disable";
}
var srcNatType = "";
if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/src-net (.*)/))) {
ModifiedDataNode = ModifiedDataNode.trim();
var exp = /src-net (.*)/;
var srcNatType = ModifiedDataNode.match(new RegExp(exp))[1].trim();
if (srcNatType.indexOf('vlan') == -1) {
if (ModifiedDataNode.match(/src-net (.*) (.*)/)) {
ipsecDataArr['srcNat'] = RegExp.$1;
ipsecDataArr['srcSubnetMsk'] = RegExp.$2;
ipsecDataArr['srcNatType'] = "ip";
} else {
ipsecDataArr['srcNatType'] = "any";
}
} else if (srcNatType.indexOf('vlan') > -1) {
if (ModifiedDataNode.match(/src-net vlan (.*)/)) {
ipsecDataArr['srcNatVlan'] = RegExp.$1;
ipsecDataArr['srcNatType'] = "vlan";
}
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/dst-net (.*)/))) {
ModifiedDataNode = ModifiedDataNode.trim();
var exp = /dst-net (.*)/;
var dstNatType = ModifiedDataNode.match(new RegExp(exp))[1].trim();
if (dstNatType.indexOf('any') !== -1) {
ipsecDataArr['dstNatType'] = "any";
} else if (ModifiedDataNode.match(/dst-net (.*) (.*)/)) {
ipsecDataArr['dstNat'] = RegExp.$1;
ipsecDataArr['dstSubnetMsk'] = RegExp.$2;
ipsecDataArr['dstNatType'] = "ip";
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/peer-ip (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/peer-ip (.*)/)) {
ipsecDataArr['peerGateway'] = RegExp.$1;
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/peer-cert-dn (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/peer-cert-dn (.*)/)) {
ipsecDataArr['peerCert'] = RegExp.$1;
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/set security-association lifetime seconds (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/set security-association lifetime seconds (.*)/)) {
ipsecDataArr['securityLifetimeSec'] = RegExp.$1;
ipsecDataArr['securityLifetimeSecDef'] = "disable";
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/set security-association lifetime kilobytes (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/set security-association lifetime kilobytes (.*)/)) {
ipsecDataArr['securityLifetimeKB'] = RegExp.$1;
ipsecDataArr['securityLifetimeKBDef'] = "disable";
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/version (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/version (.*)/)) {
ipsecDataArr['version'] = RegExp.$1;
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/ip-compression (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/ip-compression (.*)/)) {
ipsecDataArr['ipcompression'] = RegExp.$1;
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/factory-cert-auth (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/factory-cert-auth (.*)/)) {
ipsecDataArr['factoryCertAuth'] = RegExp.$1;
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/set ikev2-policy (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/set ikev2-policy (.*)/)) {
ipsecDataArr['ikevPolicies'] = RegExp.$1;
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/set ikev1-policy (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/set ikev1-policy (.*)/)) {
ipsecDataArr['ikevPolicies'] = RegExp.$1;
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/vlan (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/vlan (.*)/)) {
ipsecDataArr['vlan'] = RegExp.$1;
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/set pfs (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/set pfs (.*)/)) {
ipsecDataArr['pfs'] = RegExp.$1;
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/pre-connect (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/pre-connect (.*)/)) {
ipsecDataArr['preConnect'] = RegExp.$1;
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/trusted (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/trusted (.*)/)) {
ipsecDataArr['trustedTunnel'] = RegExp.$1;
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/force-natt (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/force-natt (.*)/)) {
ipsecDataArr['enforceNatt'] = RegExp.$1;
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/set transform-set (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/set transform-set (.*)/)) {
ipsecDataArr['transformSet'] = RegExp.$1;
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/local-fqdn (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/local-fqdn (.*)/)) {
ipsecDataArr['dynamicPeerInitFqdn'] = RegExp.$1;
ipsecDataArr['dynamicPeer'] = "enable";
ipsecDataArr['dynamicPeerInit'] = "enable";
ipsecDataArr['peerdataForTable'] = "Initiator(" + RegExp.$1 + ")";
ipsecDataArr['dynamicPeerRespFqdnPerPeerId'] = "disable";
ipsecDataArr['dynamicPeerRespFqdnAllPeer'] = "disable";
ipsecDataArr['dynamicPeerResp'] = "disable";
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/peer-fqdn (.*)/))) {
var DataRegExp = /peer-fqdn (.*)/;
var Datafound = ModifiedDataNode.trim().match(DataRegExp);
if (Datafound) {
var passwordArraylength = ipsecPasswordPeerMapping.length;
if (Datafound[1].trim() == "any-fqdn") {
ipsecDataArr['dynamicPeer'] = "enable";
for (var i = 0; i < passwordArraylength; i++) {
if (ipsecPasswordPeerMapping[i].passwordFqdnAny && ipsecPasswordPeerMapping[i].passwordFqdnAny != "")
ipsecDataArr['preSharedKey'] = ipsecPasswordPeerMapping[i].passwordFqdnAny;
}
ipsecDataArr['peerGateway'] = "0.0.0.0";
ipsecDataArr['dynamicPeerResp'] = "enable";
ipsecDataArr['dynamicPeerRespFqdnAllPeer'] = "enable";
ipsecDataArr['dynamicPeerRespFqdnPerPeerId'] = "disable";
ipsecDataArr['dynamicPeerInit'] = "disable";
ipsecDataArr['peerdataForTable'] = "Responder(Any)";
} else if (Datafound[1].trim().match(/fqdn-id (.*)\s?/)) {
var responderfqdnId = Datafound[1].trim().split("fqdn-id")[1].trim();
if (responderfqdnId) {
ipsecDataArr['dynamicPeer'] = "enable";
ipsecDataArr['dynamicPeerResp'] = "enable";
ipsecDataArr['dynamicPeerRespFqdnAllPeer'] = "disable";
ipsecDataArr['dynamicPeerRespFqdnPerPeerId'] = "enable";
ipsecDataArr['dynamicPeerInit'] = "disable";
ipsecDataArr['dynamicPeerRespFqdnPerPeerIdFqdn'] = responderfqdnId;
for (var i = 0; i < passwordArraylength; i++) {
if (ipsecPasswordPeerMapping[i].KeyMapFqdnId && ipsecPasswordPeerMapping[i].KeyMapFqdnId == ipsecDataArr['dynamicPeerRespFqdnPerPeerIdFqdn'])
ipsecDataArr['preSharedKey'] = ipsecPasswordPeerMapping[i].passwordFqdnId;
}
ipsecDataArr['peerGateway'] = "0.0.0.0";
ipsecDataArr['peerdataForTable'] = "Responder(" + responderfqdnId + ")";
}
}
}
} else if ((ipsecDataArr) && (ipsecDataArr['name']) && (ipsecPasswordPeerMapping.length > 0) && ipsecDataArr['peerGateway'] != "0.0.0.0") {
var passwordArrayLength = ipsecPasswordPeerMapping.length;
for (var i = 0; i < passwordArrayLength; i++) {
if (ipsecPasswordPeerMapping[i].peerip && ipsecPasswordPeerMapping[i].peerip == ipsecDataArr['peerGateway'])
ipsecDataArr['preSharedKey'] = ipsecPasswordPeerMapping[i].password;
}
}
if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/set ca-certificate (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/set ca-certificate (.*)/)) {
ipsecDataArr['caCert'] = RegExp.$1;
ipsecDataArr['preSharedKeyStatus'] = "disable";
ipsecDataArr['certificateStatus'] = "enable";
}
}
if ((ipsecDataArr) && (ipsecDataArr['name']) && (ModifiedDataNode.match(/set server-certificate (.*) /))) {
ModifiedDataNode = ModifiedDataNode.trim();
if (ModifiedDataNode.match(/set server-certificate (.*)/)) {
ipsecDataArr['serverCert'] = RegExp.$1;
ipsecDataArr['preSharedKeyStatus'] = "disable";
ipsecDataArr['certificateStatus'] = "enable";
}
}
if (node[n].childNodes[0].nodeValue.match('!') && (ipsecDataArr) && ipsecDataArr['name']) {
vpnIpsecMapobj.push(ipsecDataArr)
ipsecDataArr = [];
}
var paramValue = "";
if (ModifiedDataNode.match(/interface port-channel (.*)/)) {
var portChannelArr = [];
portChannelArr['channelId'] = "Pc-" + RegExp.$1.trim();
portChannelArr['channelMember'] = [];
portChannelArr['channelMemberAdd'] = [];
portChannelArr['channelMemberDel'] = [];
portChannelArr['channelDescription'] = "";
portChannelArr['channelSpntreeBpdu'] = false;
portChannelArr['channelSpntreePortfast'] = false;
portChannelArr['channelACLSession'] = "";
portChannelArr['channelACLSessionVlan'] = "";
portChannelArr['channelStatus'] = true;
portChannelArr['channelMode'] = "access";
portChannelArr['channelAccessVlan'] = "";
portChannelArr['channelTrunkNative'] = "";
portChannelArr['channelTrunkVlan'] = "";
portChannelArr['channelTrusted'] = false;
portChannelArr['channelJumboMtu'] = "jumboMtu disable";
portChannelArr['channelTrustedVlan'] = "";
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.match(/add gigabitethernet (.*)/)) {
var paramValue = RegExp.$1.trim();
portChannelArr['channelMemberAdd'].push(paramValue);
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.match(/del gigabitethernet (.*)/)) {
var paramValue = RegExp.$1.trim();
portChannelArr['channelMemberDel'].push(paramValue);
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.match(/description (.*)/)) {
var paramValue = RegExp.$1.trim();
portChannelArr['channelDescription'] = paramValue;
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.trim() === "spanning-tree bpduguard") {
portChannelArr['channelSpntreeBpdu'] = true;
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.trim() === "spanning-tree portfast") {
portChannelArr['channelSpntreePortfast'] = true;
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.trim() === "shutdown") {
portChannelArr['channelStatus'] = false;
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.trim() === "jumbo") {
portChannelArr['channelJumboMtu'] = "jumboMtu enable";
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.trim() === "trusted") {
portChannelArr['channelTrusted'] = true;
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.trim() === "switchport mode access") {
portChannelArr['channelMode'] = "access";
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.trim() === "switchport mode trunk") {
portChannelArr['channelMode'] = "trunk";
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.match(/switchport access vlan (.*)/)) {
var paramValue = RegExp.$1.trim();
portChannelArr['channelAccessVlan'] = paramValue;
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.match(/switchport trunk allowed vlan (.*)/)) {
var paramValue = RegExp.$1.trim();
if (paramValue.match(/add (.*)/)) {
var addedVlan = RegExp.$1;
portChannelArr['channelTrunkVlan'] = portChannelArr['channelTrunkVlan'].concat(",", addedVlan);
} else if (paramValue.match(/remove (.*)/)) {
var removeVlan = RegExp.$1;
var chArr = portChannelArr['channelTrunkVlan'].split(",");
var index = chArr.indexOf(removeVlan);
if (index !== -1) {
chArr.splice(index, 1);
portChannelArr['channelTrunkVlan'] = chArr.toString();
}
} else {
portChannelArr['channelTrunkVlan'] = paramValue;
}
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.match(/switchport trunk native vlan (.*)/)) {
var paramValue = RegExp.$1.trim();
portChannelArr['channelTrunkNative'] = paramValue;
} else if (portChannelArr && portChannelArr['channelId'] && ModifiedDataNode.match(/trusted vlan (.*)/)) {
var paramValue = RegExp.$1.trim();
portChannelArr['channelTrustedVlan'] = paramValue;
}
if (portChannelArr && portChannelArr['channelId'] && (node[n].childNodes[0].nodeValue.match('ip access-group (.*) session'))) {
var pcAclsessionStr = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var pcAclsessionRegExp = /ip access-group\s(.+?)(?=\s)/;
var pcAclaclsession = pcAclsessionStr.match(new RegExp(pcAclsessionRegExp))[1].trim();
portChannelArr['channelACLSession'] = pcAclaclsession;
}
if (portChannelArr && portChannelArr['channelId'] && (node[n].childNodes[0].nodeValue.match('ip access-group') && node[n].childNodes[0].nodeValue.match('session') && node[n].childNodes[0].nodeValue.match('vlan'))) {
var pcAclsessionVlanStr = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var pcAclsessionVlanRegExp = /ip access-group\s(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)(.*)/;
var pcAclaclsessionVlan = pcAclsessionVlanStr.match(new RegExp(pcAclsessionVlanRegExp))[4].trim();
portChannelArr['channelACLSessionVlan'] = pcAclaclsessionVlan;
}
if (node[n].childNodes[0].nodeValue.match('!') && (portChannelArr) && portChannelArr['channelId']) {
portChannelObj.push(portChannelArr);
portChannelArr = [];
}
if ((node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim() == 'ip probe "default"' || (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim() == 'ip probe default') {
wanHelthCheckDataArr = [];
wanHelthCheckDataArr['helthChk'] = "default";
wanHelthCheckDataArr['mode'] = "None";
wanHelthCheckDataArr['frequency'] = "10";
wanHelthCheckDataArr['burstsize'] = "5";
wanHelthCheckDataArr['retries'] = "3";
}
if (wanHelthCheckDataArr['helthChk'] && node[n].childNodes[0].nodeValue.match('mode')) {
var wlanHcMode = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var mode = wlanHcMode.split('mode')[1].trim();
wanHelthCheckDataArr['mode'] = mode;
}
if (wanHelthCheckDataArr['helthChk'] && node[n].childNodes[0].nodeValue.match('frequency')) {
var wlanHcFrequency = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var frequency = wlanHcFrequency.split('frequency')[1].trim();
wanHelthCheckDataArr['frequency'] = frequency;
}
if (node[n].childNodes[0].nodeValue.match('burst-size')) {
var wlanHcBurstSize = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var burstSize = wlanHcBurstSize.split('burst-size')[1].trim();
wanHelthCheckDataArr['burstsize'] = burstSize;
}
if (node[n].childNodes[0].nodeValue.match('retries')) {
var wlanHcretries = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var retries = wlanHcretries.split('retries')[1].trim();
wanHelthCheckDataArr['retries'] = retries;
}
if (node[n].childNodes[0].nodeValue.match('!') && wanHelthCheckDataArr['helthChk']) {
wanHelthCheckFinalObj.push(wanHelthCheckDataArr);
wanHelthCheckDataArr = [];
}
if ((node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim() == 'ip probe health-check') {
wanHelthCheckDataArr_hc = [];
wanHelthCheckDataArr_hc['helthChk'] = "health-check";
wanHelthCheckDataArr_hc['mode'] = "None";
wanHelthCheckDataArr_hc['frequency'] = "10";
wanHelthCheckDataArr_hc['burstsize'] = "5";
wanHelthCheckDataArr_hc['retries'] = "3";
wanHelthCheckDataArr_hc['jitter'] = false;
}
if (wanHelthCheckDataArr_hc['helthChk'] && node[n].childNodes[0].nodeValue.match('mode')) {
var wlanHcMode = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var mode = wlanHcMode.split('mode')[1].trim();
wanHelthCheckDataArr_hc['mode'] = mode;
}
if (wanHelthCheckDataArr_hc['helthChk'] && node[n].childNodes[0].nodeValue.match('frequency')) {
var wlanHcFrequency = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var frequency = wlanHcFrequency.split('frequency')[1].trim();
wanHelthCheckDataArr_hc['frequency'] = frequency;
}
if (wanHelthCheckDataArr_hc['helthChk'] && node[n].childNodes[0].nodeValue.match('burst-size')) {
var wlanHcBurstSize = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var burstSize = wlanHcBurstSize.split('burst-size')[1].trim();
wanHelthCheckDataArr_hc['burstsize'] = burstSize;
}
if (wanHelthCheckDataArr_hc['helthChk'] && node[n].childNodes[0].nodeValue.match('retries')) {
var wlanHcretries = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
var retries = wlanHcretries.split('retries')[1].trim();
wanHelthCheckDataArr_hc['retries'] = retries;
}
if (wanHelthCheckDataArr_hc['helthChk'] && node[n].childNodes[0].nodeValue.match('jitter')) {
var wlanHcretries = (node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim();
wanHelthCheckDataArr_hc['jitter'] = true;
}
if (node[n].childNodes[0].nodeValue.match('!') && wanHelthCheckDataArr_hc['helthChk']) {
wanHelthCheckProfileFinalObj.push(wanHelthCheckDataArr_hc);
wanHelthCheckDataArr_hc = [];
}
if ((node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '').trim() == 'crypto-local isakmp disable-ipcomp') {
wlanOptim['status'] = 'Disabled';
}
if (node[n].childNodes[0].nodeValue.match('interface gigabitethernet') || (node[n].childNodes[0].nodeValue.match('interface cellular'))) {
var interfaceStr = ((node[n].childNodes[0].nodeValue).replace(/&#160;/gi, '').replace(/&quot;/gi, '')).trim();
var interfaceType = (interfaceStr.indexOf('interface cellular') != -1) ? 'interface cellular' : 'interface gigabitethernet';
var uplink = (interfaceType == 'interface gigabitethernet') ? (interfaceStr.split(interfaceType)[1]).trim().split(" ")[0] : 'cellular';
if (!wanDataFinalObj[uplink]) {
wanDataFinalObj[uplink] = [];
}
}
if (wanDataFinalObj[uplink] && node[n].childNodes[0].nodeValue.match('bandwidth-contract app') && !node[n].childNodes[0].nodeValue.match('bandwidth-contract exclude')) {
var str = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var StrRegExp = /bandwidth-contract(?=\s)(.+?)(?=\s)(.+?)(?=\s)(.+?)(?=\s)(.+?.*)/
var s = "";
s = str.match(new RegExp(StrRegExp));
var bc_obj = {};
bc_obj[s[1].trim()] = s[2].trim();
bc_obj["bandWidthName"] = s[3].trim();
bc_obj["type"] = s[4].trim();
wanDataFinalObj[uplink].push(bc_obj);
} else if (wanDataFinalObj[uplink] && node[n].childNodes[0].nodeValue.match('bandwidth-contract exclude')) {
var str = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var StrRegExp = /bandwidth-contract exclude(?=\s)(.+?)(?=\s)(.+?.*)/
var s = "";
s = str.match(new RegExp(StrRegExp));
var bc_obj = {};
bc_obj["exclude"] = true;
bc_obj[s[1].trim()] = s[2].trim();
wanDataFinalObj[uplink].push(bc_obj);
} else if (wanDataFinalObj[uplink] && node[n].childNodes[0].nodeValue.match('bandwidth-contract')) {
var str = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var StrRegExp = /bandwidth-contract(?=\s)(.+?)(?=\s)(.+?.*)/
var s = "";
s = str.match(new RegExp(StrRegExp));
var bc_obj = {};
bc_obj["bandWidthName"] = s[1].trim();
bc_obj["type"] = s[2].trim();
wanDataFinalObj[uplink].push(bc_obj);
}
if (node[n].childNodes[0].nodeValue.match('branch-ca-cert')) {
var caCer = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
rnpCaCert.push(caCer.split('branch-ca-cert')[1].trim())
}
if (node[n].childNodes[0].nodeValue.match('aaa auth-survivability enable')) {
var authStatus = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
if (authStatus.match(/aaa auth-survivability enable/)) {
rnpServerCert['authStatus'] = "enable";
}
}
if (node[n].childNodes[0].nodeValue.match('aaa auth-survivability cache-lifetime')) {
var authCacheLifetime = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
if (authCacheLifetime.match(/aaa auth-survivability cache-lifetime (.*)/)) {
rnpServerCert['cacheLifetime'] = RegExp.$1;
}
}
if (node[n].childNodes[0].nodeValue.match('auth-survivability server-cert')) {
var serCet = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
rnpServerCert['serverCert'] = (serCet.split('aaa auth-survivability server-cert')[1].trim());
}
if (node[n].childNodes[0].nodeValue.match(/portal (.*) cert (.*) username (.*) password (.*)/)) {
var serCet = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var panOptionRegExp = /portal (.*) cert (.*) username (.*) password (.*)/;
rnpServerCert['panHost'] = serCet.match(new RegExp(panOptionRegExp)) ? serCet.match(new RegExp(panOptionRegExp))[1] : "";
rnpServerCert['panCert'] = serCet.match(new RegExp(panOptionRegExp)) ? serCet.match(new RegExp(panOptionRegExp))[2] : "";
rnpServerCert['panCertUser'] = serCet.match(new RegExp(panOptionRegExp)) ? serCet.match(new RegExp(panOptionRegExp))[3] : "";
rnpServerCert['panCertPassword'] = serCet.match(new RegExp(panOptionRegExp)) ? serCet.match(new RegExp(panOptionRegExp))[4] : "";
}
if (node[n].childNodes[0].nodeValue.trim() == "router ospf") {
ospfDataArr['ospfEnable'] = true;
globalOspfArr['ospfEnable'] = true;
globalOspfArr['profilename'] = profileName;
}
if (node[n].childNodes[0].nodeValue.trim().match("router ospf router-id")) {
var routerIdStr = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var expRouterId = /router ospf router-id\s(.*)/;
var routerId = routerIdStr.match(new RegExp(expRouterId))[1].trim();
ospfDataArr['routerId'] = routerId;
}
if (node[n].childNodes[0].nodeValue.trim().match("router ospf area")) {
var routerAreaStr = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var expRouterArea = /router ospf area\s(.*)/;
var routerAreaVal = routerAreaStr.match(new RegExp(expRouterArea))[1].trim();
ospfDataArr['area'] = routerAreaVal.split(" ")[0] !== "" ? routerAreaVal.split(" ")[0] : routerAreaVal;
globalOspfArr['area'] = routerAreaVal.split(" ")[0] !== "" ? routerAreaVal.split(" ")[0] : routerAreaVal;
}
if (node[n].childNodes[0].nodeValue.trim().match("router ospf area") && node[n].childNodes[0].nodeValue.trim().match("stub")) {
ospfDataArr['stub'] = "stub";
}
if (node[n].childNodes[0].nodeValue.trim().match("router ospf area") && node[n].childNodes[0].nodeValue.trim().match("stub") && node[n].childNodes[0].nodeValue.trim().match("no-summary")) {
ospfDataArr['nosummary'] = "no-summary";
}
if (node[n].childNodes[0].nodeValue.trim().match("router ospf redistribute vlan")) {
var routerreDistVlanStr = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var expRouterreDistVlanStr = /router ospf redistribute vlan\s(.*)/;
var routerReDistVlan = routerreDistVlanStr.match(new RegExp(expRouterreDistVlanStr))[1].trim();
ospfDataArr['redistVlan'] = routerReDistVlan;
}
if (node[n].childNodes[0].nodeValue.trim().match("router ospf area") && node[n].childNodes[0].nodeValue.trim().match("default-cost")) {
var routerCostStr = (node[n].childNodes[0].nodeValue.trim()).replace(/&#160;/gi, '').replace(/&quot;/gi, '');
var expRouterCost = /default-cost\s(.*)/;
var routerCostVal = routerCostStr.match(new RegExp(expRouterCost))[1].trim();
ospfDataArr['cost'] = routerCostVal;
}
}
return {
profileName: profileName,
model: model,
vlanData: vlanPoolDataFinalObj,
onlyVlanData: onlyVlanPoolDataFinalObj,
aaaProfileData: aaaProfile,
snmpCommunityData: snmpCommunityStringObj,
systemGeneralData: systemGeneralObj,
oscpData: certObj,
systemTrapData: snmpTrapObj,
systemSnmpData: snmpUserObj,
userVlanData: userVlanFinalObj,
uplinkVlanData: uplinkVlanFinalObj,
systemServerData: systemServerObj,
tunnelFinalObj: tunnelFinalObj,
dhcpPoolFinalObj: dhcpPoolFinalObj,
portDataFinalObj: portDataFinalObj,
dialerGroupFinalObj: dialerGroupFinalObj,
nextHopValueArr: nextHopValueArr,
routeACLrules: routeACLrules,
controllerIPVlan: controllerIPVlan,
overrideNasIPVlan: overrideNasIPVlan,
pbrTarget: pbrTarget,
cellularGroupFinalObj: cellularGroupFinalObj,
starticRouteFinalObj: starticRouteFinalObj,
starticRouteIpsecFinalObj: starticRouteIpsecFinalObj,
remoteNodeData: node,
spanningTreeDataArr: sptArr,
vpnDpdData: vpnDpdArr,
uplinkstsData: uplinkstatus,
healthStatus: healthcheckStatus,
healthIPFqdn: healthcheckIPFqdn,
uplinkCellularPriorityObj: uplinkCellularPriorityObj,
vpnIpsecMapobj: vpnIpsecMapobj,
wanHelthCheckFinalObj: wanHelthCheckFinalObj,
wanHelthCheckProfileFinalObj: wanHelthCheckProfileFinalObj,
wlanOptim: wlanOptim,
wanDataFinalObj: wanDataFinalObj,
rnpCaCert: rnpCaCert,
rnpServerCert: rnpServerCert,
tunnelDataOspfArr: tunnelDataOspfArr,
portChannelObj: portChannelObj,
ospfDataArr: ospfDataArr
};
},
getIntersect: function (arr1, arr2) {
var temp = [];
for (var i = 0; i < arr1.length; i++) {
for (var k = 0; k < arr2.length; k++) {
if (arr1[i] == arr2[k]) {
temp.push(arr2[i]);
break;
}
}
}
return temp;
},
getConsecutiveArrayElement: function (array) {
var result = [],
temp = [],
difference;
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
getRights: function () {
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + "show rights");
var dataNode = WebUtil.getResult(xDocs);
var role_tbl = new Array()
var tbl = null;
if (dataNode != null) {
if (err = WebUtil.isError(dataNode)) {
alert("Error retrieving roles" + err);
return;
}
tbls = WebUtil.parseCliTable(xDocs);
return tbls;
}
},
getUserRoleDD: function () {
var roles = RemoteNodeData.getRights(),
str = "",
rows = roles[0].rows;
for (var v = 0; v < rows.length; v++) {
str += "<option value='" + rows[v][0] + "'>" + rows[v][0] + "</option>";
}
return str;
}
}
var RemoteNodeData = new initRNP();
