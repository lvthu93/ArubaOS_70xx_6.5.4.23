function PageControl(url, curpage, defpagesize, totalsize) {
this.url=url;
this.curpage=curpage;
this.startnum = curpage * defpagesize + 1;
if ((totalsize%defpagesize)>0) {
this.lastpage=parseInt((totalsize/defpagesize)+"");;
} else {
this.lastpage = parseInt((totalsize/defpagesize-1)+"");
}
this.numentries = (totalsize >= (this.startnum + defpagesize))?(this.startnum+defpagesize):(totalsize+1);
this.show = function () {
var tableHTML = "<div id=pager>";
var url = this.url;
var curpage=this.curpage;
var lastpage=this.lastpage;
var startpage=0;
var endpage=lastpage;
if (curpage>2) {
startpage=curpage-2;
}
if ((curpage+2)<lastpage) {
if (lastpage < 4)
endpage=lastpage;
else {
if (curpage<2) {
endpage=4;
} else {
endpage=curpage+2;
}
}
} else {
if (lastpage <= 4)
startpage=0;
else
startpage=lastpage-4;
}
if (startpage<endpage){
if (curpage>0) {
tableHTML += "<a href='"+url+"0'>&lt;&lt;</a>&nbsp;&nbsp;";
tableHTML += "<a href='"+url+(curpage-1)+"'>&lt;</a>";
}
for (var i=startpage; i<(endpage+1); i++) {
if (i==curpage) {
tableHTML += "&nbsp;&nbsp;"+(i+1);
} else {
tableHTML += "&nbsp;&nbsp;<a href='"+url+i+"'>"+(i+1)+"</a>";
}
}
if (curpage<lastpage) {
tableHTML += "&nbsp;&nbsp;<a href='"+url+(curpage+1)+"'>&gt;</a>";
tableHTML += "&nbsp;&nbsp;<a href='"+url+lastpage+"'>&gt;&gt;</a>";
}
}
tableHTML += "</div>";
return tableHTML;
}
};
function vlan_config ()
{
}
vlan_config = new vlan_config();
function vlanselection()
{
var xDocsvs = "";
var dh = "";
this.helperaddr ="";
this.newhelperaddr ="";
var var1="";
var var2="";
var var3="";
var var4="";
var lastpage=0;
var curpage=0;
var defpagesize=100;
var ipAddrType = null;
this.portlist1="";
this.portlist2="";
this.viewcommandlist="";
this.oldipaddr = "";
this.oldmask = "";
this.osrcnat = false;
this.oProxyArp = false;
this.oSuppressArp = false;
this.pppoeInfo = new Array;
var vlanIndex = -1;
var vlanPrio = 0;
this.vMode  = "";
this.vlanId = "";
this.oigmp = false;
this.oiroute = false;
this.osnoop = false;
this.oproxy = false;
this.omldsnoop = false;
this.omldproxy = false;
this.odhcppool = "";
this.obandwidthcontracts ="";
this.oaccessgroup ="";
this.obcmc = false;
this.oldospfinfo;
var model = WebUtil.getSwitchModel();
this.isModelOk = (model != "Aruba800" && model != "Aruba200");
this.ipv6details = [];
this.oldipv6prefix = [];
this.oldnd = [];
this.option_82_intf = "";
this.option_82= "";
this.mtu=1500;
this.curvlanid = null;
this.build_type = WebUtil.getBuildType(WebUtil.getSwitchModel());
initiprefix = false;
this.oldDhcpPoolName = "";
this.nd_params_id = [
{'id':'nd_reachttime',
'type':'text',
'validate':'0-3600000',
'func':null,'error':"Enter valid Reachable time between 0-3,600,000",
'cli':'ipv6 nd reachable-time'
},
{'id':'nd_retranstime',
'type':'text',
'validate':'',
'func':null,
'error':'Enter valid Retransmit time',
'cli':'ipv6 nd retransmit-time'
},
{'id':'nd_ra',
'type':'checkbox',
'validate':'none',
'func':null,
'cli':'ipv6 nd ra enable'
},
{'id':'nd_ra_dns',
'type':'list',
'error':'Enter valid IPv6 DNS server',
'validate':'func',
'func':'WebUtil.validateIPv6',
'cli':'ipv6 nd ra dns'
},
{'id':'nd_ra_hop',
'type':'text',
'error':'Enter valid hop limit between 1-255',
'validate':'1-255',
'func':null,
'cli':'ipv6 nd ra hop-limit'
},
{'id':'nd_ra_inter',
'type':'text',
'error':'Enter valid interval between 4-1800',
'validate':'4-1800',
'func':null,
'cli':'ipv6 nd ra interval',
'sub' : {'id':'nd_ra_inter_min',
'type':'text',
'error':'Enter valid interval between 3-1350',
'validate':'3-1350',
'func':null
}
},
{'id':'nd_ra_dhcp',
'type':'checkbox',
'error':'Enter valid ',
'validate':'none',
'func':null,
'cli':'ipv6 nd ra managed-config-flag'
},
{'id':'nd_ra_life',
'type':'text',
'error':'Enter valid life time between 0-9000',
'validate':'0-9000',
'func':null,
'cli':'ipv6 nd ra life-time'
},
{'id':'nd_ra_mtu',
'type':'text',
'error':'Enter valid MTU option value between 1280-1500',
'validate':'1280-1500',
'func':null,
'cli':'ipv6 nd ra mtu'
},
{'id':'nd_ra_dhcp_o',
'type':'checkbox',
'validate':'none',
'func':null,
'cli':'ipv6 nd ra other-config-flag'
},
{'id':'nd_ra_prefix',
'type':'list',
'error':'Enter valid IPv6 prefix',
'validate':'func',
'func':'WebUtil.validateIpv6Prefix',
'cli':'ipv6 nd ra prefix'
}
]
this.nd_params_name = [
{'name':'nd_ra_pref',
'type':'radio',
'cli' : 'ipv6 nd ra preference'
}
]
this.vlanRangeMap = {};
this.checkMode = function() {
var q = new JsxwQuery();
this.vMode = q.getValue("page");
var mode = q.getValue("vlan");
var sptVlanIdInst = q.getValue("sptvlaninst");
if (val = q.getValue("curpage")){
curpage = parseInt(val);
}
var sActive = (this.vMode.indexOf("vlan") > -1) ? "VLANs" : "IP";
ArciNavList.setActive( sActive );
if(mode==null)
vlanselection.display();
else if(mode.indexOf('new')!=-1) {
vlanselection.onAddNewVlan();
} else if(mode == "addSptVlan" || mode == "editSptVlan"){
vlanselection.ShowSpanningTree(mode, sptVlanIdInst)
} else {
vlanselection.display();
vlanselection.onEditVlan(mode);
}
}
this.getVlanObj = function() {
var tableNode = null;
var arrNode = new Array();
var arrVlanId = new Array();
var execCommand = '';
var dataNode = null;
var execCommand = "?show vlan status";
xDocsvs = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
if (xDocsvs != null) {
dataNode = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNode)) {
return;
}
tableNode = dataNode.childNodes[0];
for(var i = 1; i < dataNode.childNodes.length; i++) {
if (dataNode.childNodes[i] != null) {
arrNode[arrNode.length] = dataNode.childNodes[i].childNodes[0].nodeValue;
var searchString = "vlan ";
var strTmp = arrNode[arrNode.length-1];
arrVlanId[arrVlanId.length] = strTmp.substring((strTmp.toLowerCase().indexOf(searchString) + searchString.length),
strTmp.length);
}
}
return new Array(tableNode, arrVlanId, arrNode);
}
this.fromAdd = false;
this.findOffset = function(vm, div) {
var offset = new Object;
offset.left = vm.offsetLeft;
offset.top = vm.offsetTop;
var parent = div.offsetParent;
while ((vm=vm.offsetParent).tagName!="BODY") {
if (JsxwUserAgent.isIE() && vm==parent)
break;
offset.left += (vm.offsetLeft);
offset.top += (vm.offsetTop);
if (vm.parentNode && vm.parentNode.tagName=="DIV")
offset.top -= vm.parentNode.scrollTop;
}
return offset;
}
this.checkVlanStr = function (vstr) {
var vlanstrs = vstr.split(",");
var regexp = new RegExp("([0-9]+)\-([0-9]+)");
for (var i=0; i< vlanstrs.length; i++) {
var vlanstr=vlanstrs[i];
var vl="";
if (vl=vlanstr.match(regexp)) {
if (this.checkVlanStr(vl[1]) && this.checkVlanStr(vl[2])) {
if (parseInt(vl[1]) > parseInt(vl[2])) {
return false;
}
} else {
return false;
}
} else {
var vlan = parseInt(vlanstr);
if (vlan != vlanstr || vlan<1 || vlan>4096) {
return false;
}
}
}
return true;
}
this.addVlanRange = function (elt, mode) {
var dispErrStr = null;
if (elt.name == "vlanROK") {
var vm = document.getElementsByName("vlanrange")[0];
if (!this.checkVlanStr(vm.value)) {
alert("Invalid VLAN Range format");
vm.select();
return;
}
var cmds = [];
var vlanRange = vm.value;
if (mode != "del") {
var wired_auth_prof = document.getElementsByName("wired_auth_prof")[0].value;
if  (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_PWA))
var hospmode        = document.getElementsByName("hospmode")[0].checked;
if (!this.vlanRangeMap[vlanRange]) {
cmds[cmds.length] = "vlan range \"" + vlanRange + "\" " +
(wired_auth_prof ? "wired aaa-profile \"" + wired_auth_prof + "\"" : "")
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_PWA))
cmds[cmds.length] = "vlan range \"" + vlanRange + "\" " +
(hospmode ? "public-access" : "");
} else {
if (wired_auth_prof != this.vlanRangeMap[vlanRange]["wiredAuthProf"]) {
if (wired_auth_prof) {
cmds[cmds.length] = "vlan range \"" + vlanRange + "\" wired aaa-profile \"" + wired_auth_prof + "\"";
} else {
cmds[cmds.length] = "no vlan range \"" + vlanRange + "\" wired aaa-profile";
}
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_PWA)) {
if (hospmode != this.vlanRangeMap[vlanRange]["hospmode"]) {
if (hospmode) {
cmds[cmds.length] = "vlan range \"" + vlanRange + "\" public-access";
} else {
cmds[cmds.length] = "no vlan range \"" + vlanRange + "\" public-access";
}
}
}
}
} else {
cmds[cmds.length] = "no vlan range \"" + vlanRange + "\"";
}
for (var n = 0; n < cmds.length; n++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmds[n]);
var dataNode = xDoc != null ? WebUtil.getResult(xDoc) : null;
if (WebUtil.isError(dataNode)) {
dispErrStr = WebUtil.isError(xDoc) + " (Vlan Range: " + vlanRange + ")";
}
}
this.popupdiv.close();
this.display();
if (dispErrStr) {
this.getResult(dispErrStr, 'red');
}
} else {
this.popupdiv.close();
}
}
this.addDeleteBulkVlans = function (elt, mode) {
this.popupdiv = new PopupWin("popup");
this.popupdiv.modal = true;
this.popupdiv.bordercolor = "#cccccc #cccccc #cccccc #cccccc";
this.popupdiv.init();
this.popupdiv.bg.style.width = document.body.clientWidth + "px";
var offset = this.findOffset(elt, this.popupdiv.div);
this.popupdiv.show(offset.left, offset.top, 700);
var vm = document.getElementById("popup");
var buf = "<table cellspacing=10 cellpadding=5><tr><td>" + (mode == "add" ? "Add/Edit " : "Delete ");
buf += "VLAN Range:</td><td><select onchange=\"vlanselection.selectWiredAuthProfile(this, '" + mode + "')\">";
buf += "<option value=\"\"></option>";
var xDoc = WebUtil.execXml("/screens/cmnutil/getRunningConfig.xml?8212");
var dataNode = xDoc != null ? WebUtil.getResult(xDoc) : null;
var err;
if (err = WebUtil.isError(dataNode)) {
alert("Error getting configured VLAN ranges. " + err);
return;
}
if (!dataNode) {
alert("Error getting configured VLAN ranges.");
return;
}
var VLAN_RANGE_REGEX = new RegExp(/^vlan range (\d+-\d+)/);
var WIRED_AUTH_REGEX = new RegExp(/wired aaa-profile "([^"]+)"/);
var PUBLIC_ACCESS_REGEX = new RegExp(/public-access/);
for (var n = 0; n < dataNode.childNodes.length; n++) {
var cmd = dataNode.childNodes[n].firstChild;
if (cmd == null) {
continue;
}
if (cmd.nodeValue.match(VLAN_RANGE_REGEX) != null) {
var vlanRange = RegExp.$1;
var wiredAuthProf = "";
var hospmode = false;
if (cmd.nodeValue.match(WIRED_AUTH_REGEX) != null) {
wiredAuthProf = RegExp.$1;
}
buf += "<option value=\"" + vlanRange + "\">" + vlanRange + "</option>";
if (cmd.nodeValue.match(PUBLIC_ACCESS_REGEX) != null) {
hospmode = true;
}
this.vlanRangeMap[vlanRange] = {};
this.vlanRangeMap[vlanRange]["wiredAuthProf"] = wiredAuthProf;
this.vlanRangeMap[vlanRange]["hospmode"] = hospmode;
}
}
buf += "<option value=\"newRange\">Specify a VLAN Range</option>";
buf += "</select></td></tr>";
buf += "<tr><td></td><td><input type=text name=vlanrange value=\"\" style=\"display: none;\"></td></tr>";
if (mode == "add") {
buf += "<tr><td>Wired AAA Profile:&nbsp;</td>";
buf += "<td>" + this.showWiredAuthProfile() + "</td></tr>";
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_PWA)) {
buf += "<tr><td>Public-Access:</td>";
buf += "<td><input type=\"checkbox\" class=\"radiocheckbox\" name=\"hospmode\"></td></tr>";
}
}
buf += "<tr align=left><td colspan=\"2\">";
buf += "<input type=button class=button value=\"OK\" name=\"vlanROK\""
+ " onclick='vlanselection.addVlanRange(this, \"" + mode + "\")'>&nbsp;&nbsp;";
buf += "<input type=button class=button value=\"Cancel\" name=\"vlanRCancel\""
+ " onclick='vlanselection.addVlanRange(this, \"" + mode + "\")'></td></tr></table>";
vm.innerHTML = buf;
vm.style.borderStyle = "solid solid solid solid";
vm.style.top = offset.top + "px";
vm.style.left = offset.left + "px";
}
this.selectWiredAuthProfile = function(selEl, mode) {
var selectedOption = selEl.options[selEl.selectedIndex].value;
if (selectedOption == "newRange") {
var vm = document.getElementsByName('vlanrange')[0];
vm.value = "";
vm.style.display = "";
if (mode != "del") {
vm = document.getElementsByName('wired_auth_prof')[0];
vm.options[0].selected = true;
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_PWA)) {
document.getElementsByName('hospmode')[0].checked = false;
}
}
} else {
var vm = document.getElementsByName('vlanrange')[0];
vm.value = selectedOption;
vm.style.display = "none";
if (mode != "del") {
vm = document.getElementsByName('wired_auth_prof')[0];
for (var n = 0; n < vm.options.length; n++) {
if (selectedOption == "" && n == 0
|| vm.options[n].value == this.vlanRangeMap[selectedOption]["wiredAuthProf"]) {
vm.options[n].selected = true;
break;
}
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_PWA))
document.getElementsByName('hospmode')[0].checked = this.vlanRangeMap[selectedOption] ? this.vlanRangeMap[selectedOption]["hospmode"] : false;
}
}
}
this.showWiredAuthProfile = function(wiredAuthProf) {
var cmd = "show aaa profile";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = xDoc != null ? WebUtil.getResult(xDoc) : null;
var err;
if (err = WebUtil.isError(dataNode)) {
alert(err);
return;
}
var str = "";
var rows  = dataNode.getElementsByTagName("r");
str = "<select name=\"wired_auth_prof\"><option value=\"\">N/A</option>";
for (var i = 1; i < rows.length; i++) {
var val = rows[i].childNodes[0].hasChildNodes() ? rows[i].childNodes[0].childNodes[0].nodeValue : "";
var selStr = wiredAuthProf != null && wiredAuthProf == val ? "selected" : "";
str += "<option value=\"" + val + "\" " + selStr + ">" + val + "</option>";
}
str += "</select>";
return str;
}
this.display = function() {
this.viewcommandlist = new Array();
var d = !WmsPermissions.canRW("Configuration") ? " disabled" : "";
var arrNode = new Array();
var vlanIdList = new Array();
var dataNode = null;
var execCommand = "?show ipv6 ra status";
xDocsvs = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
if (xDocsvs != null) {
dataNode = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNode)) {
return;
}
if (this.vMode != "vlan_pools") {
var t_vlanObj = this.getVlanObj();
var tableNode = t_vlanObj[0];
vlanIdList = t_vlanObj[1];
arrNode = t_vlanObj[2];
}
var tableHTML = "";var ipv6addrlen = 1;
if (this.vMode == "vlan")  {
tableHTML = "<h2 class='sectiontitle' align='left'><em>Network > </em>VLAN ID</h2>";
tableHTML += ConfigSwitchHeader.getVlanHeaderHTML("v");
} else if (this.vMode == "vlan_pools") {
tableHTML = "<h2 class='sectiontitle' align='left'><em>Network > </em>VLAN Pool</h2>";
tableHTML += ConfigSwitchHeader.getVlanHeaderHTML("vp");
tableHTML += vlanName.show();
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
return;
} else if (this.vMode == "vlan_spt") {
tableHTML = "<h2 class='sectiontitle' align='left'><em>Network > </em>Spanning-tree</h2>";
tableHTML += ConfigSwitchHeader.getVlanHeaderHTML();
tableHTML += vlanselection.ShowSpanningTree(this.vMode);
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
return;
} else {
tableHTML = "<h2 class='sectiontitle' align='left'><em>Network > IP > </em>IP Interface</h2>";
tableHTML += ConfigSwitchHeader.getIpHeaderHTML("ii");
}
tableHTML += "<div id=\"tabcontentscontainer\">";
tableHTML += "<div id='sectioncontent' class='genericcontainer tablecontainer' ><table class='datatable zebrastrip'><tbody>";
tableHTML += "<TH>VLAN ID</TH>";
tableHTML += "<TH>IPv4 Address</TH>";
tableHTML += "<TH>IPv4 Net Mask</TH>";
tableHTML += "<TH>IPv6 Address </TH>";
tableHTML += "<TH>Associated Ports</TH>";
tableHTML += "<TH>AAA Profile</TH>";
tableHTML += "<TH>Admin State</TH>";
tableHTML += "<TH>Operation State</TH>";
tableHTML += "<TH>Mode</TH>";
tableHTML += "<TH>Actions</TH>";
var url = "/screens/switch/config_switch_vlan.html?page=" + this.vMode + "&curpage=";
var pagectrl = new PageControl(url, curpage, defpagesize, (tableNode.childNodes.length - 1));
var numentries = pagectrl.numentries;
var startnum = pagectrl.startnum;
for (var n = startnum; n < numentries; n++) {
var vlanid = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var vlanIdStatus = '';
for (var  j= 0; j < arrNode.length; j++) {
var vlanIdArr = vlanIdList[j].split(" ");
for (var i = 0; i < vlanIdArr.length; i++) {
if (parseInt(vlanIdArr[i]) == vlanid) {
if (arrNode[j].toLowerCase().match("dhcp ") != null) {
vlanIdStatus = " (DHCP)";
} else if (arrNode[j].toLowerCase().match("pppoe ") != null) {
vlanIdStatus = " (PPPoE)";
}
}
}
}
var ipaddr = "";
var ipaddress = "";
var mask = "";
var pt = "";
var adminstate = "";
var operstate = "";
var mode = "";
var srcnat = "";
var ports = "";
var wiredAuthProf = "";
if (tableNode.childNodes[n].childNodes[1].hasChildNodes()) {
ipaddr = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
}
if (ipaddr == "unassigned/unassigned") {
ipaddr = "";
}
if (ipaddr != "") {
var ipNmask = new RegExp("^[\ ]*([0-9.]+)/([0-9.]+)");
if (ipaddr.match(ipNmask)) {
ipaddress = RegExp.$1;
mask = RegExp.$2;
} else {
ipaddress = "";
mask = "";
}
}
if (tableNode.childNodes[n].childNodes[2].hasChildNodes()) {
adminstate = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
}
if (tableNode.childNodes[n].childNodes[3].hasChildNodes()) {
operstate = tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
}
if (tableNode.childNodes[n].childNodes[6].firstChild.nodeValue != null) {
mode = tableNode.childNodes[n].childNodes[6].firstChild.nodeValue;
}
if (tableNode.childNodes[n].childNodes[7].firstChild != null) {
pt = tableNode.childNodes[n].childNodes[7].firstChild.nodeValue;
}
if (tableNode.childNodes[n].childNodes[8].firstChild != null) {
wiredAuthProf = tableNode.childNodes[n].childNodes[8].firstChild.nodeValue;
}
var portlist = new Array();
if (pt != "") {
var plist = pt.split(" ");
for (var i = 0; i < plist.length;i++) {
var prt = plist[i];
if (prt.search("FE") != -1) {
portlist[portlist.length] = prt;
}
if (prt.search("GE") != -1) {
portlist[portlist.length] = prt;
}
if (prt.search("XG") != -1) {
portlist[portlist.length] = prt;
}
if (prt.search("Pc") != -1) {
portlist[portlist.length] = prt;
}
}
}
var plist = '';
var range = '';
var z = 0;
var p1 = '';
for (var k = 0; k < portlist.length; k++) {
plist += portlist[k] + ",";
if ((k + 1) % 20 == 0) {
plist += "<p>";
}
}
this.getIpv6Info(vlanid);
var linklc = this.ipv6data["linklocal"] != undefined?1:0;
ipv6addrlen = linklc;
ipv6addrlen += (this.ipv6data["prefixcount"])?(this.ipv6data["prefixcount"]):0;
plist = plist.substring(0, plist.length - 1);
tableHTML += "<TR>";
tableHTML += "<TD valign='top'>" + vlanid + " " + vlanIdStatus + "</TD>";
tableHTML += "<TD valign='top'>" + ipaddress + "</TD>";
tableHTML += "<TD valign='top'>" + mask + "</TD>";
tableHTML += "<TD valign='top'>";
if(ipv6addrlen > 0){
tableHTML += "<select style='border:0px;width:100%' disabled='true' size= "+ipv6addrlen+">";
if(this.ipv6data["linklocal"] != undefined)
tableHTML += "<option>"+((this.ipv6data['linklocal'])?this.ipv6data['linklocal']+" "+ this.ipv6data['linklocaldup']:"")+"</option>";
if(this.ipv6data["prefixcount"]){
for (key in this.ipv6data){
if (key.match("globalprefix")){
tableHTML += "<option>"+this.ipv6data[key]+"</option>";
}
}
}
tableHTML += "</select>";
}
tableHTML += "</TD>";
tableHTML += "<TD valign='top'>" + plist + "</TD>";
tableHTML += "<TD valign='top'>" + wiredAuthProf + "</TD>";
tableHTML += "<TD valign='top'>" + adminstate + "</TD>";
tableHTML += "<TD valign='top'>" + operstate + "</TD>";
tableHTML += "<TD valign='top'>" + mode + "</TD>";
tableHTML += "<TD class=actionscell valign='center'>";
if (adminstate.toLowerCase() == "enabled") {
tableHTML += "<input class=button onclick=\"vlanselection.onChangeVlanState('" + vlanid
+ "', 'down')\" type=button value=\" Disable \" /> ";
} else if ((adminstate.toLowerCase() == "disabled")) {
tableHTML += "<input class=button onclick=\"vlanselection.onChangeVlanState('" + vlanid
+ "', 'up')\" type=button value=\" Enable \" /> "
}
tableHTML += "<INPUT class=button onclick=\"location='/screens/switch/config_switch_vlan.html?page="
+ JsspCore.sgmlEntityEncode(this.vMode) + "&vlan=" + n + "'\" type=button value=\" Edit \">";
if (this.vMode == "vlan") {
var vlanid1 = JsspCore.trim(vlanid);
tableHTML += "&nbsp;<INPUT class=button onclick=\"vlanselection.onDeleteVlan('" + vlanid
+ "',"+((ipaddress!="")?"'"+ipaddress+"'":null)+")\" type=button value=\" Delete \"";
if (!WmsPermissions.canRW("Configuration") || parseInt(JsspCore.trim(vlanid1)) == 1) {
tableHTML +=" disabled";
}
tableHTML += ">";
}
tableHTML += "</TD></TR>";
}
if (this.vMode == "vlan") {
tableHTML += "<TR class='datatableplaintr'><TD align='left' colspan=\"10\">";
tableHTML += "<INPUT class=button onclick=\"location='/screens/switch/config_switch_vlan.html?page=";
tableHTML += JsspCore.sgmlEntityEncode(this.vMode) + "&vlan=new'\" type=button value=\"Add a VLAN\">&nbsp;";
tableHTML += "<INPUT class=button onclick=\"vlanselection.addDeleteBulkVlans(this, 'add')\"";
tableHTML += " type=button value=\"Add/Edit Bulk VLANs\">&nbsp;";
tableHTML += "<INPUT class=button onclick=\"vlanselection.addDeleteBulkVlans(this, 'del')\"";
tableHTML += " type=button value=\"Delete Bulk VLANs\">";
tableHTML += "</TD></TR>";
}
tableHTML += "<TR class='datatableplaintr'><TD align='center' colspan=10>";
tableHTML += pagectrl.show();
tableHTML += "</TD></TR>";
tableHTML += "<tr class='datatableplaintr'><td id='result' align='left' colspan='10'></td></tr>";
tableHTML += "</tbody></table></div>";
tableHTML +="</DIV>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
}
this.onChangeRAState = function(){
var ipvar_ra = document.getElementById('ipv6_ra_ser');
var cmd = (ipvar_ra.checked)?"":'no'
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+cmd+" ipv6 global-ra enable");
var dataNode = null;
var errstr = "";
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)){
errstr+="Error occured while executing CLI command :" +commands1[n]+":"+WebUtil.isError(dataNode)+"<p>";
}
if(errstr == ""){
var res = "Operation Performed Successfully";
var clr = "blue";
this.getResult(res,clr);
} else {
this.getResult(errstr,'red');
}
}
this.onChangeVlanState = function(vlanId, mode) {
var modeStr = "";
var errStr  = "Disabling";
if(mode.toLowerCase() == 'up') {
modeStr = " no";
errStr = "Enabling";
}
var xmlCmd = "?interface vlan " + vlanId + modeStr + " shutdown";
var xDoc   = WebUtil.execXml( WebUtil.execCommandContextXml + xmlCmd );
var dataNode = null;
if( xDoc != null)
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
var dispErrStr = WebUtil.isError( xDoc ) + " ( Vlan ID: " + vlanId + " )";
this.getResult( dispErrStr, 'red' );
return;
}
this.display();
}
this.showDetail = function(index) {
var dataNode = null;
if (xDocsvs != null)
{
dataNode = WebUtil.getResult (xDocsvs);
}
if (WebUtil.isError (dataNode))
{
alert ("Error getting information:" + WebUtil.isError (dataNode));
return;
}
var tableNode = dataNode.childNodes[0];
var vlanid = tableNode.childNodes[index].childNodes[0].firstChild.nodeValue;
var ipaddr = tableNode.childNodes[index].childNodes[1].firstChild.nodeValue;
var ipaddress = ipaddr.substring(0,ipaddr.indexOf("/"));
var mask = ipaddr.substring(ipaddr.indexOf("/")+1,ipaddr.length);
var portcount = tableNode.childNodes[index].childNodes[4].firstChild.nodeValue;
var tableHTML = "";
tableHTML +="<DIV id=displayArea>";
tableHTML +="<DIV id=titlenbuttons>";
tableHTML +="<H2 class=sectiontitle>VLAN Detail :"+vlanid+"</H2>";
tableHTML +="<DIV id=toppagebuttons><INPUT class=button onclick=\"location='/screens/switch/config_switch_vlan.html'\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML +="<DIV class=genericcontainer id=vlan-details>";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>Details</H3></DIV>";
tableHTML +="<TABLE class=datatable>";
tableHTML +="<TBODY>";
tableHTML +="<TR>";
tableHTML +="  <TD class=labelcell>VLAN ID</TD>";
tableHTML +="  <TD>"+vlanid+"</TD></TR>";
tableHTML +="<TR>";
tableHTML +="  <TD class=labelcell>IP Address</TD>";
tableHTML +="  <TD>"+ipaddress+"</TD></TR>";
tableHTML +="<TR>";
tableHTML +="  <TD class=labelcell>Net Mask</TD>";
tableHTML +="  <TD>"+mask+"</TD></TR>";
tableHTML +="<TR>";
tableHTML +="  <TD class=labelcell>Port Count</TD>";
tableHTML +="  <TD>"+portcount+"</TD></TR>";
tableHTML +="</TBODY></TABLE></DIV></DIV>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
}
this.onAddNewVlan = function() {
this.fromAdd = true;
this.helperaddr = new Array();
this.newhelperaddr = new Array();
var tableHTML = "";
tableHTML +="<div id=titlenbuttons>";
if (this.vMode == "vlan") {
tableHTML +=" <H2 class=sectiontitle align=left><em>Network > VLAN > </em>Add New VLAN </H2>";
} else {
tableHTML +=" <H2 class=sectiontitle align=left><em>Network > IP > IP Interface > </em>Add New VLAN </H2>";
}
tableHTML += "<div id=toppagebuttons>";
tableHTML += "<INPUT class=button onclick=\"location='/screens/switch/config_switch_vlan.html?page=";
tableHTML += JsspCore.sgmlEntityEncode(this.vMode) + "'\" type=button value=\"&laquo; Back\"></div></div>";
tableHTML += "<table width=100% class=datatable><tr><td valign=top align=left rowspan=2 width=50%>";
tableHTML += "<div class=genericcontainer id=vlan-edit><div class=containerheader>";
tableHTML += "<h3>Configuration</h3></div><table class='datatable'><tbody><tr>";
tableHTML += "<td class=labelcell colspan='2'>VLAN ID</td><td><input name='vlanidtext1'></td></tr>";
if (this.isModelOk) {
tableHTML +="<tr><td class='labelcell' colspan='2'>Associate with</td>";
tableHTML +="<td><label id='portOpt'><input type='radio' class='radiocheckbox' name='portOptions'"
+ " onClick='vlanselection.onChangePortOpts()' checked />Port</label>&nbsp;<label id='portChOpt'>"
+ "<input type='radio' class='radiocheckbox' name='portOptions'"
+ " onClick='vlanselection.onChangePortOpts(true)' />Port-Channel</label></td></tr>";
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_PWA)) {
tableHTML += "<tr id=hosparea1><td class='labelcell' colspan='2'>Public-Access</td>";
tableHTML +="<td><input type='checkbox' class='radiocheckbox' name='hospmode'/></td></tr>";
}
tableHTML += "<tr><td class=labelcell colspan=2>Wired AAA Profile</td><td>" + this.showWiredAuthProfile()
+ "</td></tr>";
var isOpt82 = (this.option_82) ? "checked" : "";
tableHTML += "<tr><td class='labelcell' colspan=2>Option-82</td><td> <input class='radiocheckbox' type=checkbox "
+ isOpt82 + "  name='option82'></td></tr>";
tableHTML += "<tr id='portChRow'><td class='labelcell' colspan='2'>Port-Channel ID</td>";
tableHTML += "<td><select name='portChannelId' onChange='vlanselection.onChangePortChId()'>";
for (var poch = portChView.minPortCh; poch <= portChView.maxPortCh; poch++) {
tableHTML += "<option value='" + poch + "'>" + poch + "</option>";
}
tableHTML += "</select></td></tr>";
}
if (this.vMode == "ipi") {
tableHTML += "<tr><td colspan='3' class='labelcell'>IP Settings</td></tr>";
tableHTML +="<TR>";
tableHTML += "<td class='labelcell' colspan='3'><input type='radio' class='radiocheckbox' name='vlanRadioGroup' value='1' onclick='vlanselection.onChangeConfig();' />Obtain an IP address from DHCP</td>";
tableHTML += "</tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'><input type='checkbox' class='radiocheckbox' name='client_id' onclick='vlanselection.onCheckClientId();'/></td>";
tableHTML += "<td class='labelcell'>Client ID</td>";
tableHTML += "<td><input type='text' name='client_id_ascii_val' /></td></tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell' colspan='3'><input type='radio' class='radiocheckbox' name='vlanRadioGroup' value='3' onClick='vlanselection.onChangeConfig();' />Obtain an IP address with PPPoE</td>";
tableHTML += "</tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>Service name</td>";
tableHTML += "<td><input type='text' name='servicenametext1' /></td></tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>Username</td>";
tableHTML += "<td><input type='text' name='usernametext1' /></td></tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>Password</td>";
tableHTML += "<td><input type='password' name='passwordtext1' /></td></tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>Confirm Password</td>";
tableHTML += "<td><input type='password' name='confirmpasswordtext1' /></td></tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell' colspan='3'><input type='radio' class='radiocheckbox' name='vlanRadioGroup' value='2' onClick='vlanselection.onChangeConfig();' checked />Use the following IP address</td></tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>IP Address</td>";
tableHTML += "<td><input type='text' name='ipaddresstext1' /></td></tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>Net Mask</td>";
tableHTML += "<td><input type='text' name='netmasktext1' /></td></tr>";
tableHTML += "</tbody></table></div>";
tableHTML +="</td><td valign=top align=left>";
tableHTML += "<div id=dhcp-addresses class=genericcontainer>";
tableHTML += "<div class=containerheader>";
tableHTML += "<H3>DHCP Helper Addresses</H3></div>";
tableHTML += "<TABLE class='datatable'>";
tableHTML += "<TBODY>";
tableHTML += "<TR>";
tableHTML += "<TD colSpan=2><div id='adddhcp'><INPUT class=button type=button onclick='vlanselection.onAddDHCPHelper()' ";
tableHTML += "value=\"Add\" name=addhelperbtn1></div></TD></TR></TBODY></TABLE></div>";
tableHTML += "</td></tr>";
tableHTML += "<TR><TD><div id=dhcp-helper></div></TD></TR>";
tableHTML += "<TR><TD><select name='option82'><option value='0'>None</option><option value='mac'>Mac</option><option value='mac essid'>Mac Essid</option></select></TD></TR>";
tableHTML += "<TR><TD class='labelcell' width='20%'>MTU [1280 - 1500]</TD><TD><input type = 'text' name='mtu' maxlength = '4'></TD></TR>";
tableHTML += "<TR><TD class='labelcell' width='20%'>Enable Suppress ARP</TD><TD><INPUT class='radiocheckbox' type=checkbox name='suppressArpcb'></TD></TR>";
tableHTML += "<tr><td valign=top align=left>";
tableHTML += "<div class=genericcontainer id='src-nat' align=left></div>";
tableHTML += "</td></tr>";
tableHTML += "<tr><td valign=top align=left>";
tableHTML += "<div class=genericcontainer id='proxyArp' align=left></div>";
tableHTML += "</td></tr>";
}
tableHTML += "</TBODY></TABLE></DIV>";
tableHTML += "<tr><td valign='top' align='left'>&nbsp;";
tableHTML += "</td></tr><tr><td colspan='2'>";
tableHTML += "<div id='vlan-port-selection' align=left></div>";
tableHTML += "</td></tr></table>";
tableHTML += WebUtil.showApplyCommandBar("&nbsp", "vlanselection.ToggleCommands(this)",
"vlanselection.onSubmitVlanConfiguration()");
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
if (this.vMode == "ipi") {
dh = document.getElementById('dhcp-helper');
dh.innerHTML = "";
this.getSrcNATHTML("src-nat", false, false);
this.getSrcProxyArpHTML("proxyArp", false);
this.setSuppressArp("suppressArpcb",false);
this.getHelperHTML();
this.getIGMPHTML("igmp", false, false);
this.getIRouteHTML("iroute", true);
this.getMLDHTML("mld", false);
this.getOSPFHTML("ospf");
this.onChangeConfig();
}
if (this.isModelOk) {
this.onChangePortOpts();
portselection.prevselect.length = 0;
}
this.getPortSelectionDialog();
}
this.onChangePortOpts = function(isUpdate, isAdd) {
portselection.prevselect = new Array();
var pChOpts = document.getElementsByName("portOptions");
var pChRow  = document.getElementById("portChRow");
if(pChOpts[0].checked) {
pChRow.style.display = "none";
portselection.prevselect.length = 0;
this.getPortSelectionDialog();
portChannel.disablePortChannelSelection(false);
} else {
pChRow.style.display = "";
if(isUpdate)
this.onChangePortChId();
portChannel.disablePortChannelSelection(true);
}
}
this.onChangePortChId = function() {
var vm = document.getElementsByName("portChannelId")[0];
var pchId = parseInt(vm.options[vm.selectedIndex].value);
portChannel.showSelectedPorts(true, "vlan-port-selection", pchId);
}
this.getRadioIndex = function( radioGroup ) {
for( var index = 0; index < radioGroup.length; index++ ) {
if( radioGroup[index].checked )
return index;
}
}
this.getOspfInfo = function( vlan ) {
var execCommand = "?show ip ospf interface vlan " + vlan;
var xDoc =  WebUtil.execXml(WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
this.oldospfinfo = new Object();
this.oldospfinfo.ospf_key = "";
this.oldospfinfo.enabled = false;
this.oldospfinfo.ospf_cost = 1;
this.oldospfinfo.ospf_dead = 40;
this.oldospfinfo.ospf_hello = 10;
this.oldospfinfo.ospf_prio = 1;
this.oldospfinfo.ospf_retransmit = 5;
this.oldospfinfo.ospf_transmitdelay = 1;
this.oldospfinfo.auth_enabled=false;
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
if(strNode.match(new RegExp(/Auth Type (.*), Md5 Key (.*),/))) {
this.oldospfinfo.auth_enabled= true;
this.oldospfinfo.ospf_keyid = RegExp.$2;
this.oldospfinfo.ospf_key = "******"
}
}
}
return;
}
this.getPppoeInfo = function() {
var execCommand = "?show ip pppoe-info";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml + execCommand );
var dataNode = null;
if(xDoc != null)
dataNode = WebUtil.getResult( xDoc );
if(WebUtil.isError( dataNode ))
{
alert( "Error getting PPPoE Information" );
return;
}
var keyword = new Array( "PPPoE username: ", "PPPoE password: ", "PPPoE service name: ", "<NONE>", "PPPoE VLAN: ", "PPPoE is " );
var pppoeInfo = new Array();
for( var index = 0; index < dataNode.childNodes.length; index++ ) {
var strNode = dataNode.childNodes[index].childNodes[0].nodeValue;
if( strNode.match( keyword[0] ) != null ) {
pppoeInfo[pppoeInfo.length] = new Array();
pppoeInfo[pppoeInfo.length - 1]['servicename'] = "";
pppoeInfo[pppoeInfo.length - 1]['username'] = "";
pppoeInfo[pppoeInfo.length - 1]['password'] = "";
pppoeInfo[pppoeInfo.length - 1]['vlanid'] = "";
pppoeInfo[pppoeInfo.length - 1]['status'] = "";
var username = JsspCore.trim( strNode.substring( keyword[0].length, strNode.length ) );
if( username.match( keyword[3] ) == null ){
if(username=='&lt;NONE&gt;' || username=='&lt;HIDDEN&gt;' || username=='NONE')
pppoeInfo[pppoeInfo.length - 1]['username'] = "";
else
pppoeInfo[pppoeInfo.length - 1]['username'] = username;
}
} else if( strNode.match( keyword[1] ) != null ) {
var password = JsspCore.trim( strNode.substring( keyword[1].length, strNode.length ) );
if( password.match( keyword[3] ) == null ){
if(password=='&lt;NONE&gt;' || password=='&lt;HIDDEN&gt;' || password=='NONE')
pppoeInfo[pppoeInfo.length - 1]['password'] = "";
else
pppoeInfo[pppoeInfo.length - 1]['password'] = password;
}
} else if( strNode.match( keyword[2] ) != null ) {
var servicename = JsspCore.trim( strNode.substring( keyword[2].length, strNode.length ) );
if( servicename.match( keyword[3] ) == null ){
if(servicename=='&lt;NONE&gt;' || servicename=='&lt;HIDDEN&gt;' || servicename=='NONE')
pppoeInfo[pppoeInfo.length - 1]['servicename'] = "";
else
pppoeInfo[pppoeInfo.length - 1]['servicename'] = servicename;
}
} else if( strNode.match( keyword[4] ) != null ) {
var vlanid = JsspCore.trim( strNode.substring( keyword[4].length, strNode.length ) );
if( vlanid.match( keyword[3] ) == null )
pppoeInfo[pppoeInfo.length - 1]['vlanid'] = vlanid;
} else if( strNode.match( keyword[5] ) != null ) {
var status = JsspCore.trim( strNode.substring( keyword[5].length, strNode.length ) );
if( status.match( keyword[3] ) == null )
pppoeInfo[pppoeInfo.length - 1]['status'] = status;
}
}
return pppoeInfo;
}
this.onCheckClientId = function() {
var client_id_ascii_val = document.getElementsByName("client_id_ascii_val")[0];
var clientId = document.getElementsByName("client_id")[0];
client_id_ascii_val.value = "";
if(clientId.checked)
{
WebUtil.enableTextField( client_id_ascii_val );
}
else
{
WebUtil.disableTextField( client_id_ascii_val );
}
}
this.onChangeConfig = function() {
var vlanRadioGroup = document.getElementsByName('vlanRadioGroup');
var vlanRadioIndex = this.getRadioIndex( vlanRadioGroup );
var servicename = document.getElementsByName('servicenametext1')[0];
var username    = document.getElementsByName('usernametext1')[0];
var password    = document.getElementsByName('passwordtext1')[0];
var confirmpass = document.getElementsByName('confirmpasswordtext1')[0];
var ipaddress   = document.getElementsByName('ipaddresstext1')[0];
var netmask     = document.getElementsByName('netmasktext1')[0];
var vlanipv6 = document.getElementsByName('vlanipv6')[0];
var ipv6linklocal   = document.getElementsByName('ipv6linklocal')[0];
var ipv6prefixlist = document.getElementById('ipv6glb');
var client_id_ascii_val = document.getElementsByName("client_id_ascii_val")[0];
var clientId = document.getElementsByName("client_id")[0];
if( this.pppoeInfo.length <= 0 )
this.pppoeInfo = this.getPppoeInfo();
switch( vlanRadioIndex ) {
case 0:
clientId.disabled = false;
servicename.value = "";
username.value = "";
password.value = "";
confirmpass.value = "";
ipaddress.value = "";
netmask.value = "";
WebUtil.disableTextField( servicename );
WebUtil.disableTextField( username );
WebUtil.disableTextField( password );
WebUtil.disableTextField( confirmpass );
WebUtil.disableTextField( ipaddress );
WebUtil.disableTextField( netmask );
document.getElementById('dhcp-addresses').style.display = 'none';
break;
case 1:
client_id_ascii_val.value = "";
WebUtil.disableTextField( client_id_ascii_val );
clientId.checked = false;
clientId.disabled = true;
for( var i=0; i<this.pppoeInfo.length; i++ ) {
if(this.pppoeInfo[i].vlanid == this.vlanId) {
vlanIndex = i;
break;
}
}
if(vlanIndex != -1) {
servicename.value = this.pppoeInfo.length > 0 ? this.pppoeInfo[vlanIndex]['servicename'] : "";
username.value    = this.pppoeInfo.length > 0 ? this.pppoeInfo[vlanIndex]['username'] : "";
password.value    = this.pppoeInfo.length > 0 ? this.pppoeInfo[vlanIndex]['password'] : "";
confirmpass.value = this.pppoeInfo.length > 0 ? this.pppoeInfo[vlanIndex]['password'] : "";
}
WebUtil.enableTextField( servicename );
WebUtil.enableTextField( username );
WebUtil.enableTextField( password );
WebUtil.enableTextField( confirmpass );
ipaddress.value = "";
netmask.value = "";
WebUtil.disableTextField( ipaddress );
WebUtil.disableTextField( netmask );
document.getElementById('dhcp-addresses').style.display = 'none';
break;
case 2:
default:
client_id_ascii_val.value = "";
WebUtil.disableTextField( client_id_ascii_val );
clientId.checked = false;
clientId.disabled = true;
servicename.value = "";
username.value = "";
password.value = "";
confirmpass.value = "";
WebUtil.disableTextField( servicename );
WebUtil.disableTextField( username );
WebUtil.disableTextField( password );
WebUtil.disableTextField( confirmpass );
WebUtil.enableTextField( ipaddress );
WebUtil.enableTextField( netmask );
document.getElementById('dhcp-addresses').style.display = 'block';
break;
}
}
this.getPortSelectionDialog = function() {
portselection.callFromVlan1Conf = true;;
var pd=document.getElementById('vlan-port-selection');
pd.innerHTML = portselection.getHTML("cfgVlan");
}
this.oldcode='';
this.cancelledDHCPHelper = function() {
var vm=document.getElementById('adddhcp');
vm.innerHTML=vlanselection.oldcode;
}
this.addedDHCPHelper = function() {
var vm=document.getElementsByName('dhcpaddr')[0];
var flagip = WebUtil.validateIP(vm.value);
if(flagip.length != 0)
{
var clrs = "red";
this.getResult("Add Helper Address :"+flagip,clrs);
return;
}
if(vm.value == "" || vm.value == null) return;
for(n=0;n<vlanselection.helperaddr.length;n++)
{
if(vlanselection.helperaddr[n]==vm.value)
{
alert(vm.value+" is already added as a DHCP helper address");
return;
}
}
this.helperaddr[this.helperaddr.length] = vm.value;
var vm=document.getElementById('adddhcp');
vm.innerHTML=this.oldcode;
this.getHelperHTML();
}
this.onAddDHCPHelper = function() {
var vm=document.getElementById('adddhcp');
vlanselection.oldcode=vm.innerHTML;
var tableHTML="<input type='textbox' length='10' name='dhcpaddr'> <input class='button' type='button' value='Add' OnClick='vlanselection.addedDHCPHelper()'> <input class='button' type='button' value='Cancel' OnClick='vlanselection.cancelledDHCPHelper()'>";
vm.innerHTML=tableHTML;
}
this.getHelperHTML = function() {
var dh = document.getElementById('dhcp-helper');
dh.innerHTML = "";
var tableHTML ="";
tableHTML +="<TABLE class=datatable>";
tableHTML +="<TBODY>";
if(this.helperaddr.length ==0)
{
tableHTML +="<TR>";
if(this.vMode == "ipi")
tableHTML +="<TD><INPUT name=helperaddresstext1 value=\"No Helper Addresses Configured\" disabled></TD></TR>";
else
tableHTML +="<TD>Helper Addresses Configured</TD></TR>";
}
else
{
for(var n=0;n < this.helperaddr.length;n++)
{
var ipiMode = (this.vMode == "ipi");
var csStr = (ipiMode) ? "colspan='2'" : "";
tableHTML +="<TR>";
if( ipiMode ) {
tableHTML +="<TD><INPUT "+csStr+" name=helperaddresstext"+n+" value=\""+this.helperaddr[n]+"\" disabled></TD>";
tableHTML +="<TD class=actionscell>";
tableHTML += "<INPUT class=button onclick='vlanselection.onDeleteDHCPHelperAddr1("+n+")' type=button value=Delete name=delhelperbtn1></TD>";
}
tableHTML += "</tr>";
}
}
tableHTML +="</TBODY></TABLE>";
dh.innerHTML += tableHTML;
}
this.getData = function (cmd, parser, errmsg) {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null, emsg = "";
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if ((emsg = WebUtil.isError (dataNode)))
{
if(cmd.match(/show vlan status (.*)/) && emsg.match(/Retrieving Vlan Interface Config/)) {
return;
} else if (errmsg)  {
alert (errmsg);
}
return;
}
if (!dataNode) {
return;
}
var tableNode = dataNode;
for (i = 0; i < tableNode.childNodes.length; i++)
{
var rowdata = tableNode.childNodes[i];
if (rowdata.firstChild && rowdata.firstChild.nodeValue) {
for (key in parser) {
var exp1 = new RegExp(/\Soverridden by proxy-ra actual (.*)s\)/);
var exp2 = new RegExp(/\Sactual (.*)s\)/);
if(key == "nd_ra_detail1" && rowdata.firstChild.nodeValue.search(exp1)!=-1){
var valArr = rowdata.firstChild.nodeValue.split(',');
valArr[0]= valArr[0].replace(exp1,"").slice(0,-1);
valArr[2] = valArr[2].replace(exp2,"").slice(0,-1);
rowdata.firstChild.nodeValue = valArr.toString();
}
nval = rowdata.firstChild.nodeValue.match(parser[key].regexp);
if (nval!=null){
if(parser[key].multiple){
if(parser[key].vals == undefined){
parser[key].vals = [];
}
parser[key].vals.push(nval);
}else {
parser[key].vals=nval;
}
}
}
}
}
return parser;
}
this.getVlanDetail = function (vlanId) {
var cmd = "show vlan status "+ vlanId;
var parser=new Array();
parser["igmp"] = new Object();
parser["igmpport"]= new Object();
parser["inter"] = new Object();
parser["mld"] = new Object();
parser["igmp"].regexp = "^(IGMP) (Snooping|Proxy)? *[\ ]*is enabled on this interface";
parser["igmpport"].regexp = "^IGMP Proxy is enabled on this interface, upstream port is (.*)";
parser["inter"].regexp = "^Routing interface is (.*), Forwarding mode is (.*) \nDirected broadcast is (.*), BCMC Optimization (.*) ProxyARP (.*) Suppress ARP (.*)";
parser["mld"].regexp = "^(MLD) (Snooping|Proxy)*[\ ]*is enabled on this interface";
parser["bcmc"] = new Object();
parser["bcmc"].regexp = "^Routing interface is (.*), Forwarding mode is (.*) \nDirected broadcast is (.*), BCMC Optimization (.*) ProxyARP (.*) Suppress ARP (.*)";
parser["bandwidthcontracts"] = new Object();
parser["bandwidthcontracts"].regexp = "^A Bandwidth contract by name (.*) of (.*) Kbits/sec is enforced on multicast traffic";
var errmsg = "Error getting status on VLAN "+ vlanId;
this.getData(cmd, parser, errmsg);
this.osnoop =  parser["igmp"].vals && parser["igmp"].vals[2]=="Snooping";
this.oproxy =  parser["igmp"].vals && parser["igmp"].vals[2]=="Proxy";
this.oigmpport= (parser["igmpport"].vals)?JsspCore.trim(parser["igmpport"].vals[1]):"";
if(parser["inter"].vals != null) {
this.oiroute = (parser["inter"].vals && parser["inter"].vals[2] == "enable");
} else {
this.oiroute = true;
}
this.obcmc =  parser["bcmc"].vals!= undefined && parser["bcmc"].vals &&  parser["bcmc"].vals[4] == "enable";
if(parser["bandwidthcontracts"].vals != null) {
this.obandwidthcontracts = (parser["bandwidthcontracts"].vals);
} else {
this.obandwidthcontracts = "none";
};
this.oProxyArp = parser["bcmc"].vals!= undefined && parser["bcmc"].vals &&  parser["bcmc"].vals[5] == "enable";
this.oSuppressArp = parser["bcmc"].vals!= undefined && parser["bcmc"].vals &&  parser["bcmc"].vals[6] == "enable";
this.omldsnoop =  parser["mld"].vals && parser["mld"].vals[2]=="Snooping";
this.omldproxy =  parser["mld"].vals && parser["mld"].vals[2]=="Proxy";
this.odhcppool = this.oldDhcpPoolName;
}
this.portlist = function(igmpport,isMLDProxy) {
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
for (var i=0;i<getinter.length;i++)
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
interlist[j++]="Gigabitethernet " + slot;
}
if (getinter[i].firstChild.nodeValue.match(new RegExp("^XG")))
{
var count = i;
var slot = getinter[count-1].firstChild.nodeValue
interlist[j++]="Gigabitethernet " + slot;
}
}
interlist.sort();
var name = (isMLDProxy)?'mldproxyport':'proxyport';
var out = "<select name='"+name+"' onchange=''>";
for(var i=0;i<interlist.length;i++)
{
out += "<option value='"+interlist[i];
if(igmpport == interlist[i].toLowerCase())
out +="' selected >" + interlist[i]+ " </option>";
else
out +="'>" + interlist[i]+ " </option>";
}
out += "</select>";
return out;
}
this.onClickIGMP = function(ctrl){
var vm1 = document.getElementById("snoopcb");
var vm2 = document.getElementById("proxycb");
var vm3 = document.getElementsByName("proxyport")[0];
var vm4 = document.getElementsByName("portChannelId")[0];
var vm5 = document.getElementsByName("proxyRadio")[0];
var vm6 = document.getElementsByName("proxyRadio")[1];
if(!ctrl.checked){
vm1.disabled = true;
vm2.disabled = true;
vm3.disabled = true;
vm4.disabled = true;
vm5.disabled = true;
vm6.disabled = true;
this.igmpEnable = false;
} else {
vm1.disabled = false;
vm2.disabled = false;
if(vm2.checked){
vm3.disabled = false;
vm4.disabled = false;
vm5.disabled = false;
vm6.disabled = false;
}
this.igmpEnable = true;
}
}
this.onClickIGMPAndMLD = function (ctrl,isMLD) {
if(isMLD){
var vm = "";
var vm1 = document.getElementsByName("mldsnoopcb")[0];
var vm2 = document.getElementsByName("mldproxycb")[0];
var vm3 = document.getElementsByName("mldproxyport")[0];
var vm4 = document.getElementsByName("mldportChannelId")[0];
var vm5 = document.getElementsByName("mldproxyRadio")[0];
var vm6 = document.getElementsByName("mldproxyRadio")[1];
}
else{
var vm1 = document.getElementById("snoopcb");
var vm2 = document.getElementById("proxycb");
var vm3 = document.getElementsByName("proxyport")[0];
var vm4 = document.getElementsByName("portChannelId")[0];
var vm5 = document.getElementsByName("proxyRadio")[0];
var vm6 = document.getElementsByName("proxyRadio")[1];
}
if(ctrl == vm1){
if(vm2.checked == true){
vm2.checked = !ctrl.checked;
}
}else{
if(vm1.checked == true)
vm1.checked = !ctrl.checked;
}
vm3.disabled = (vm2.disabled == true || vm2.checked == false)?true:false;
vm4.disabled = (vm2.disabled == true || vm2.checked == false)?true:false;
vm5.disabled = vm3.disabled;
vm6.disabled= vm4.disabled;
}
this.getIGMPHTML = function(panel, snoop, proxy,igmpport) {
var dh = document.getElementById(panel);
dh.innerHTML = "";
var tableHTML ="";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>IGMP</H3></DIV>";
tableHTML +="<TABLE width=100% class=datatable>";
tableHTML +="<TBODY>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="Enable IGMP";
tableHTML +="</TD><TD class=labelcell>";
ischecked = ((snoop)||(proxy))?"CHECKED":"";
tableHTML +="<INPUT class='radiocheckbox' type=checkbox "+ischecked+" id=igmpcb onchange='vlanselection.onClickIGMP(this)'>";
tableHTML +="<TR><TD class=labelcell>";
tableHTML +="Enable IGMP Snooping";
tableHTML +="</TD><TD class=labelcell>";
ischecked = (snoop)?"CHECKED":"";
tableHTML +="<INPUT class='radiocheckbox' type='radio' "+ischecked+" " + " id='snoopcb' name='ipIgmp' onclick='vlanselection.onClickIGMPAndMLD(this)'>";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell>";
tableHTML +="Enable IGMP Proxy";
tableHTML +="</TD><TD class=labelcell>";
ischecked = (proxy)?"CHECKED":"";
tableHTML +="<INPUT class='radiocheckbox' type='radio' "+ischecked+" " + " id='proxycb' name='ipIgmp' onclick='vlanselection.onClickIGMPAndMLD(this)'></TD></TR>";
tableHTML +="<tr><td class=labelcell><input type='radio' class='radiocheckbox' name='proxyRadio' checked=checked/>&nbsp;Interface&nbsp;"+this.portlist(igmpport)+"</td>";
var sval = 0;
tableHTML += "<td class=labelcell><input type='radio' class='radiocheckbox' name='proxyRadio'/>&nbsp;Port-Channel ID&nbsp;<select name='portChannelId' " + isDisabled+ ">";
for(var i=0; i<8; i++)
tableHTML += "<option value='"+i+"' "+(i==sval?"selected":"")+">"+i+"</option>";
tableHTML += "</select></td></tr>";
tableHTML += "<tr><td></td></tr>";
tableHTML +="</TBODY></TABLE>";
dh.innerHTML += tableHTML;
vlanselection.onClickIGMP(document.getElementById("igmpcb"));
if (document.getElementById("proxycb").checked == false){
document.getElementsByName("proxyport")[0].disabled = true;
document.getElementsByName("proxyRadio")[0].disabled = true;
document.getElementsByName("proxyRadio")[1].disabled = true;
}
var interfaceStr = this.oigmpport;
if(interfaceStr.match("port-channel")!=null){
document.getElementsByName("proxyRadio")[1].checked = true;
var pch = interfaceStr.split("port-channel ")[1];
var pchSel = document.getElementsByName("portChannelId")[0];
pchSel.value = pch;
} else if(interfaceStr.match("fastethernet")!=null){
document.getElementsByName("proxyRadio")[1].checked = true;
var pch = interfaceStr.split("/")[2];
var pchSel = document.getElementsByName("portChannelId")[0];
pchSel.value = pch;
} else {
document.getElementsByName("proxyRadio")[0].checked = true;
}
}
this.popMLDProxyDetails = function(){
var mldTable = document.getElementById("mldProxyRow");
var htmlTxt = "<input type='radio' class='radiocheckbox' name='mldproxyRadio' checked=checked/>&nbsp;Interface&nbsp;"+this.portlist(this.omldport,true);
mldTable.innerHTML = htmlTxt;
if (document.getElementsByName("mldproxycb")[0].checked == false){
document.getElementsByName("mldproxyport")[0].disabled = true;
document.getElementsByName("mldproxyRadio")[1].disabled = true;
document.getElementsByName("mldproxyRadio")[0].disabled = true;
}
var interfaceStr = this.omldport;
if(this.omldport){
if(interfaceStr.match("port-channel")!=null){
document.getElementsByName("mldproxyRadio")[1].checked = true;
var pch = interfaceStr.split("port-channel ")[1];
var pchSel = document.getElementsByName("mldportChannelId")[0];
pchSel.value = pch;
} else {
document.getElementsByName("mldproxyRadio")[0].checked = true;
}
}
}
this.popDHCPPool = function(){
var cmd ="show ipv6 dhcp database";
var j=0,selectedTxt;
var dhcpPool = document.getElementsByName("dhcpPool")[0];
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null, emsg = "";
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if ((errmsg = WebUtil.isError (dataNode)))
{
alert (errmsg);
return;
}
var tableNode = dataNode;
var opt = document.createElement("option");
opt.text = "--None--";
opt.value = 'none';
dhcpPool.options.add(opt);
for (i = 0; i < tableNode.childNodes.length; i++)
{
if(tableNode.childNodes[i].firstChild.nodeValue.match(new RegExp(/#(.*)/)) != null)
{
poolname = JsspCore.trim(RegExp.$1);
opt = document.createElement("option");
opt.text = poolname;
opt.value = poolname;
dhcpPool.options.add(opt);
}
}
dhcpPool.value = this.odhcppool;
}
this.getIRouteHTML = function(panel, iroute) {
var vm = document.getElementById(panel);
var str = "";
str = "<div class='containerheader'><h3>Inter-VLAN Routing</h3></div>";
str += "<table width='100%' class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='50%'>Enable Inter-VLAN Routing</td>";
str += "<td class='labelcell'><input type='checkbox' class='radiocheckbox' name='iroutecb' ";
str += (iroute) ? "checked" : "";
str += "/></td></tr>";
str += "</tbody></table>";
vm.innerHTML = str;
}
this.getAccessListHTML = function(panel,oaccessgroup) {
var aclArr = this.getRoutAccessLists();
var vm = document.getElementById(panel);
var str = "";
str = "<div class='containerheader'><h3>Route Access-list to interface</h3></div>";
str += "<table width='100%' class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='50%'>Route ACL name</td>";
str += "<td class='labelcell'>";
str += "<select id='accessGroupTxt'> ";
str += "<option value=''></option>";
for(var i=0;i<aclArr.length;i++) {
str += "<option value='"+aclArr[i]+"' ";
str += (oaccessgroup == aclArr[i]) ? "selected" : "";
str += 	">"+aclArr[i]+"</option>";
}
str += "</select></td>";
str += "<td class='labelcell'>";
str += "in";
str += "</td>";
str += "</tr>";
str += "</tbody></table>";
vm.innerHTML = str;
}
this.getSrcNATData = function () {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?show ip nat pool");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting pools");
return;
}
var tableNode = dataNode.childNodes[0];
var poolInfo = new Array();
for (n = 1; n < tableNode.childNodes.length; n++)
{
var rowdata = tableNode.childNodes[n];
var poolname = rowdata.childNodes[0].firstChild.nodeValue;
var startip = rowdata.childNodes[1].firstChild.nodeValue;
var endip = rowdata.childNodes[2].firstChild.nodeValue;
var length=poolInfo.length;
poolInfo[length]=new Object();
poolInfo[length].poolname=poolname;
poolInfo[length].startip=startip;
poolInfo[length].endip=endip;
}
return poolInfo;
}
this.getBandwidthContract = function () {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "? show aaa bandwidth-contracts");
var dataNode = null;
var BandwidthInfo  = new Array();
if(xDoc != null)
dataNode = WebUtil.getResult( xDoc );
if(WebUtil.isError( dataNode ) ) {
alert ("Error getting bandwidth contract information:"+WebUtil.isError(dataNode));
return;
}
var result = dataNode.getElementsByTagName('r');
var aLength = result.length;
var value = "";
for( var i=0; i< aLength ; i++ ) {
BandwidthInfo[i] = new Object();
BandwidthInfo[i].name   = result[i].childNodes[0].childNodes[0].nodeValue;
value = result[i].childNodes[2].childNodes[0].nodeValue/1000;
BandwidthInfo[i].value = BandwidthInfo[i].name+" ("+value+"kbps)";
}
return BandwidthInfo;
}
this.onClickSrcNAT = function (ctrl) {
var vm = document.getElementsByName("natpool")[0];
if (vm!=null) {
vm.disabled = !ctrl.checked;
vm.selectedIndex=0;
}
}
this.setSuppressArp = function(srcCb,oSuppressArp){
var vm = document.getElementsByName("suppressArpcb")[0];
vm.checked = oSuppressArp;
}
this.getSrcProxyArpHTML = function(panel, srcProxy){
var dh = document.getElementById(panel);
dh.innerHTML = "";
var tableHTML ="";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>Local-proxy ARP</H3></DIV>";
tableHTML +="<TABLE width=100% class=datatable>";
tableHTML +="<TBODY>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="Enable local-proxy ARP";
tableHTML +="</TD><TD class=labelcell>";
ischecked = (srcProxy)?"CHECKED":"";
tableHTML +="<INPUT class='radiocheckbox' type=checkbox "+ischecked+" name='proxyArpcb'>";
tableHTML +="</TD></TR>";
tableHTML +="</TBODY></TABLE>";
dh.innerHTML += tableHTML;
}
this.getSrcNATHTML = function(panel, srcnatinside, srcnatoutside) {
var dh = document.getElementById(panel);
dh.innerHTML = "";
var tableHTML ="";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>NAT</H3></DIV>";
tableHTML +="<TABLE width=100% class=datatable>";
tableHTML +="<TBODY>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="Enable source NAT inside for this VLAN";
tableHTML +="</TD><TD class=labelcell>";
ischecked = (srcnatinside)?"CHECKED":"";
tableHTML +="<INPUT class='radiocheckbox' type=checkbox "+ischecked+" name=srcnatcb onclick='vlanselection.onClickSrcNAT(this)'>";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="Enable source NAT outside for this VLAN";
tableHTML +="</TD><TD class=labelcell>";
ischecked = (srcnatoutside)?"CHECKED":"";
tableHTML +="<INPUT class='radiocheckbox' type=checkbox "+ischecked+" name=srcnatcb onclick='vlanselection.onClickSrcNAT(this)'>";
tableHTML +="</TD></TR>";
tableHTML +="</TBODY></TABLE>";
dh.innerHTML += tableHTML;
}
this.getBCMCHTML = function(panel, bcmc) {
var dh = document.getElementById(panel);
dh.innerHTML = "";
var tableHTML ="";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>BCMC (Broadcast-Multicast) Optimization</H3></DIV>";
tableHTML +="<TABLE width=100% class=datatable>";
tableHTML +="<TBODY>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="Enable BCMC Optimization";
tableHTML +="</TD><TD class=labelcell>";
ischecked = (bcmc)?"CHECKED":"";
tableHTML +="<INPUT class='radiocheckbox' type='checkbox' " + ischecked + " name='bcmccb' />";
tableHTML +="</TBODY></TABLE>";
dh.innerHTML += tableHTML;
}
this.getBandwidthContractHTML = function(panel, bwContract) {
var dh = document.getElementById(panel);
dh.innerHTML = "";
var tableHTML ="";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>Bandwidth Contract </H3></DIV>";
tableHTML +="<TABLE width=100% class=datatable>";
tableHTML +="<TBODY>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +=" Bandwidth contract name";
tableHTML +="</TD><TD class=labelcell>";
tableHTML +="<SELECT name=bwContractList>";
var BandwidthInfo=this.getBandwidthContract();
var aLength=BandwidthInfo.length;
tableHTML +="<option value='none'>None</option>";
for(var n=0;n < aLength;n++)
{
tableHTML += "<option value='"+BandwidthInfo[n].name+"' ";
tableHTML += (bwContract[1] == BandwidthInfo[n].name) ? "selected" : "";
tableHTML += ">"+BandwidthInfo[n].value+"</option>";
}
tableHTML +="</SELECT></TD></TR>";
tableHTML +="</TBODY></TABLE>";
dh.innerHTML += tableHTML;
}
this.OSPFCOMPS = ['ospf_chk_auth', 'ospf_auth','ospf_key', 'ospf_cost', 'ospf_dead', 'ospf_hello', 'ospf_prio', 'ospf_retransmit', 'ospf_transmitdelay', 'ospf_keyid','ospf_area'];
this.onClickOspf = function() {
var enable=document.getElementById('ospf_enable');
var vm = document.getElementById('ospf_chk_auth');
for(var i=0;i<this.OSPFCOMPS.length;i++) {
var comp = document.getElementById(this.OSPFCOMPS[i]);
if(this.OSPFCOMPS[i] == 'ospf_auth' || this.OSPFCOMPS[i] == 'ospf_keyid' || this.OSPFCOMPS[i] == 'ospf_key'){
comp.disabled = !vm.checked;
continue;
}
if(this.OSPFCOMPS[i] == 'ospf_chk_auth'){
comp.checked = enable.checked;
}
comp.disabled = !enable.checked;
}
}
this.getOSPFHTML = function(panel, ospf) {
var dh = document.getElementById(panel);
dh.innerHTML = "";
var tableHTML ="";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>OSPF</H3></DIV>";
tableHTML +="<TABLE width=100% class=datatable><tbody>";
var disabled="";
var ischecked="CHECKED";
var keyid = this.oldospfinfo.ospf_keyid;
var auth_checked = "";
md5_display = "DISABLED";
if(ospf && !ospf.enabled) {
disabled="DISABLED";
ischecked="";
}
if(ospf && this.oldospfinfo.auth_enabled && this.oldospfinfo.auth_enabled == true){
auth_checked= 'CHECKED';
md5_display="";
}
tableHTML +="<TR><TD class=labelcell width=50%>Enable OSPF</td><td><input id=ospf_enable type=checkbox onclick='vlanselection.onClickOspf()' " + ischecked + "></td></tr>";
tableHTML +="<TR><TD class=labelcell width=50%>Area Network (eg. 192.168.1.1)</td><td><input id=ospf_area type=text value='" + ospf.ospf_area + "' " + disabled + "></input></td></tr>";
tableHTML +="<TR><TD class=labelcell width=50%>Authentication</td><td><input type = 'checkbox' id='ospf_chk_auth' "+auth_checked+" onclick='vlanselection.onClickOspf_Auth()'/>&nbsp;<select id=ospf_auth " + md5_display + "><option value='Message-digest'>Message-digest</option></select></td></tr>";
tableHTML +="<TR><TD class=labelcell width=50%>Message-digest Key</td><td>" +
"Key [1-255]&nbsp;<input id=ospf_keyid value='"+keyid+"' " +md5_display+" size=4 maxlength=3 onblur='vlanselection.ClearKeypwd()'></input><br>Password&nbsp;<input id=ospf_key type=password value='" + ospf.ospf_key + "' " + md5_display + "onClick='vlanselection.ClearKeypwd(this)'></input></td></tr>";
tableHTML +="<TR><TD class=labelcell width=50%>Cost [1-65535]</td><td><input id=ospf_cost type=text value='" + ospf.ospf_cost + "' " + disabled + "></input></td></tr>";
tableHTML +="<TR><TD class=labelcell width=50%>Dead Interval [1-65535]</td><td><input id=ospf_dead type=text value='" + ospf.ospf_dead + "' " + disabled + "></input></td></tr>";
tableHTML +="<TR><TD class=labelcell width=50%>Hello Interval [1-65535]</td><td><input id=ospf_hello type=text value='" + ospf.ospf_hello + "' " + disabled + "></input></td></tr>";
tableHTML +="<TR><TD class=labelcell width=50%>Priority [0-255]</td><td><input id=ospf_prio type=text value='" + ospf.ospf_prio + "' " + disabled + "></input></td></tr>";
tableHTML +="<TR><TD class=labelcell width=50%>Retransmit Interval [1-65535]</td><td><input id=ospf_retransmit type=text value='" + ospf.ospf_retransmit + "' " + disabled + "></input></td></tr>";
tableHTML +="<TR><TD class=labelcell width=50%>Transmit Delay [1-65535]</td><td><input id=ospf_transmitdelay type=text value='" + ospf.ospf_transmitdelay + "' " + disabled + "></input></td></tr>";
tableHTML +="</TBODY></table>";
dh.innerHTML += tableHTML;
}
this.ClearKeypwd = function(pwd) {
var ospf_keyid =document.getElementById('ospf_keyid');
var pwdelt = (pwd)?pwd:document.getElementById('ospf_key');
if (this.oldospfinfo.ospf_keyid != WebUtil.trimString(ospf_keyid.value))
pwdelt.value="";
if(pwd)
pwdelt.value="";
}
this.onClickOspf_Auth =function() {
var vm = document.getElementById('ospf_chk_auth');
var elt = document.getElementById('ospf_auth');
elt.disabled = !vm.checked;
var elt = document.getElementById('ospf_key');
elt.disabled = !vm.checked;
var elt = document.getElementById('ospf_keyid');
elt.disabled = !vm.checked;
}
this.onDeleteDHCPHelperAddr1 = function(index) {
if(!confirm("Are you sure you want to delete the DHCP Helper Address?"))
return;
var deladdr = document.getElementsByName('helperaddresstext'+index)[0].value;
for(var n=0;n < this.helperaddr.length;n++)
{
if(deladdr == this.helperaddr[n])
{
this.removeElement(n,this.helperaddr);
}
}
this.getHelperHTML();
}
this.onDeleteDHCPHelperAddr2 = function() {
if(!confirm("Are you sure you want to delete the DHCP Helper Address?"))
return;
document.getElementsByName('helperaddresstext2')[0].value ="";
}
this.onDeleteDHCPHelperAddr3 = function() {
if(!confirm("Are you sure you want to delete the DHCP Helper Address?"))
return;
document.getElementsByName('helperaddresstext3')[0].value ="";
}
this.onDeleteDHCPHelperAddr4 = function() {
if(!confirm("Are you sure you want to delete the DHCP Helper Address?"))
return;
document.getElementsByName('helperaddresstext4')[0].value ="";
}
this.onSubmitVlanConfiguration = function () {
var vlanid = document.getElementsByName('vlanidtext1')[0].value;
if((vlanid == "") || isNaN(vlanid) || parseInt(vlanid) < 1 || parseInt(vlanid) > 4094){
var clrs = "red";
this.getResult(" Enter a VLAN ID in the range 1-4094 ",clrs);
document.getElementsByName('vlanidtext1')[0].select();
document.body.style.cursor = "auto";
return;
}
var res = "The configuration changes may take a while... Please wait";
var clr = "blue";
this.getResult(res,clr);
document.body.style.cursor = "wait";
window.setTimeout("vlanselection.onSubmitVlanConfigurationWrap()",1000);
}
this.onSubmitSptVlanConfiguration = function () {
if(this.isValuesCorrect){
var res = "The configuration changes may take a while... Please wait";
var clr = "blue";
this.getResult(res,clr);
document.body.style.cursor = "wait";
}
if(this.vMode == "vlan_spt")
window.setTimeout("vlanselection.onSubmitSptVlanConfigurationWrap()",1000);
}
this.onSubmitSptVlanConfigurationWrap = function() {
var cmd = new Array ();
var errstr = '';
vlanselection.validateSptOptions();
cmd = vlanselection.SpanningTreeVlan(this.vlanid);
if(cmd) {
for (var n = 0; n < cmd.length; n++) {
var command = JsspCore.trim(cmd[n]);
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
errstr+="Error occurred while executing CLI command :" + command + ":"+WebUtil.isError(dataNode)+"<p>";
var clrs = "red";
this.getResult(errstr,clrs);
document.body.style.cursor = "auto";
return;
}
}
}
if(this.isValuesCorrect){
var res = "The configuration changes may take a while... Please wait";
var clr = "blue";
this.getResult(res,clr);
document.body.style.cursor = "wait";
document.body.style.cursor = "auto";
if(errstr == "") {
res = "Operation Performed Successfully";
clr = "blue";
this.getResult(res,clr);
} else {
clrs = "red";
this.getResult(errstr,clrs);
}
document.body.style.cursor = "auto";
location="/screens/switch/config_switch_vlan.html?page="+this.vMode;
}
}
this.onSubmitVlanConfigurationWrap = function() {
var commands = new Array ();
var commands1 = new Array();
var prevselect = new Array();
var errstr = '';
var result = document.getElementById('result');
result.innerHTML = "";
var vlanid = document.getElementsByName('vlanidtext1')[0].value;
if( this.vMode == "ipi" ) {
var vlanRadioGroup = document.getElementsByName('vlanRadioGroup');
var vlanRadioIndex = this.getRadioIndex( vlanRadioGroup );
var servicename = document.getElementsByName('servicenametext1')[0];
var username = document.getElementsByName('usernametext1')[0];
var password = document.getElementsByName('passwordtext1')[0];
var confirmpassword = document.getElementsByName('confirmpasswordtext1')[0];
var ipaddress = document.getElementsByName('ipaddresstext1')[0].value ;
var mask = document.getElementsByName('netmasktext1')[0].value ;
}
prevselect = portselection.prevselect;
if(vlanid == "")
{
var clrs = "red";
this.getResult(" A valid VLAN ID must be entered",clrs);
document.getElementsByName('vlanidtext1')[0].select();
document.body.style.cursor = "auto";
return;
}
if(vlanid != "")
{
if(parseInt(vlanid) < 1 || parseInt(vlanid) > 4094)
{
var clrs = "red";
this.getResult(" Enter a VLAN ID in the range 1-4094 ",clrs);
document.body.style.cursor = "auto";
return;
}
var execCommand = "?show vlan";
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + execCommand);
var dataNode = xDoc != null ? WebUtil.getResult (xDoc) : null;
if (WebUtil.isError (dataNode)) {
alert ("Error getting VLANs.");
return;
}
for (var tableNode = dataNode.childNodes[0], n = 1; n < tableNode.childNodes.length; n++) {
if (vlanid == JsspCore.trim(tableNode.childNodes[n].childNodes[0].firstChild.nodeValue)) {
alert("VLAN '" + vlanid + "' already exist.");
document.getElementsByName('vlanidtext1')[0].select();
document.body.style.cursor = "auto";
return;
}
}
var vlancommand="interface vlan " + vlanid;
commands[commands.length] = "vlan " + vlanid;
var hospmode = document.getElementsByName('hospmode')[0];
if (hospmode && hospmode.checked) {
commands[commands.length-1] += " public-access";
}
var wiredAuthProf = document.getElementsByName('wired_auth_prof')[0];
if (wiredAuthProf && wiredAuthProf.value != "") {
commands[commands.length] = "vlan " + vlanid + " wired aaa-profile \"" + wiredAuthProf.value + "\"";
}
var option82 = document.getElementsByName("option82")[0];
if ( option82 && (this.option_82 != option82.checked)) {
if (option82.checked == false) {
commands[commands.length] = "no vlan " + vlanid + " option-82 ";
} else {
commands[commands.length] = "vlan " + vlanid + " option-82 ";
}
}
}
if( this.vMode == "ipi" ) {
var ipver = document.getElementById('ipprotocol').value;
if(ipver.value == 'ipv4'){
if( vlanRadioIndex == 2 ) {
if(ipaddress != "" && mask != "")
{
var flagip = WebUtil.validateIP(ipaddress);
if (flagip.length != 0)
{
var clrs = "red";
this.getResult(flagip,clrs);
document.body.style.cursor = "auto";
return;
}
var flagmask = WebUtil.validateMask(mask);
if (flagmask.length != 0)
{
var clrs = "red";
this.getResult(flagmask,clrs);
document.body.style.cursor = "auto";
return;
}
flagip = WebUtil.validateReservedIP(ipaddress);
if (flagip.length != 0)
{
var clrs = "red";
this.getResult(flagip, clrs);
document.body.style.cursor = "auto";
return;
}
commands[commands.length] = vlancommand+" "+"ip address "+ipaddress+" "+mask;
}
var addhelper = new Array();
var removehelper = new Array();
for( var k=0; k<this.helperaddr.length;k++)
{
var flag=0;
for(var j=0; j<this.newhelperaddr.length;j++)
{
if(this.helperaddr[k]==this.newhelperaddr[j])
flag=1;
}
if(flag==0)
addhelper[addhelper.length]=this.helperaddr[k];
}
for( var k=0; k<this.newhelperaddr.length;k++)
{
var flag=0;
for(var j=0; j<this.helperaddr.length;j++)
{
if(this.newhelperaddr[k]==this.helperaddr[j])
flag=1;
}
if(flag==0)
removehelper[removehelper.length]=this.newhelperaddr[k];
}
for(var i=0;i<addhelper.length;i++)
commands[commands.length] = vlancommand+" "+"ip helper-address "+addhelper[i];
for(var i=0;i<removehelper.length;i++)
commands[commands.length] = vlancommand+" "+"no ip helper-address "+removehelper[i];
} else if( vlanRadioIndex == 1 ) {
var errclr = 'red';
var errFlag = false;
if( username.value == "" ) {
errMsg = " Username can not be empty. ";
username.select();
errFlag = true;
} else if( password.value == "" ) {
errMsg = " Password can not be empty. ";
password.select();
errFlag = true;
} else if( confirmpassword.value == "" ) {
errMsg = " Confirm Password can not be empty. ";
confirmpassword.select();
errFlag = true;
} else if( password.value!= confirmpassword.value ) {
errMsg = " Passwords do not match. ";
password.select();
errFlag = true;
}
if( errFlag ) {
this.getResult( errMsg, errclr );
document.body.style.cursor = "auto";
return;
}
commands[commands.length] = vlancommand + " " + "ip address pppoe";
if( servicename.value != "" ) {
if( servicename.value != this.pppoeInfo[vlanIndex]['servicename'] )
commands[commands.length] = vlancommand + " " + "ip pppoe-service-name \"" + WebUtil.fixpasswdCMD(servicename.value)+"\"";
} else {
if( this.pppoeInfo[vlanIndex]['servicename'] != "" )
commands[commands.length] = vlancommand + " " + "no ip pppoe-service-name";
}
if( username.value!= this.pppoeInfo[vlanIndex]['username'] )
commands[commands.length] = vlancommand + " " + "ip pppoe-username \"" + WebUtil.fixpasswdCMD(username.value) + "\"";
if( password.value != this.pppoeInfo[vlanIndex]['password'] )
commands[commands.length] = vlancommand + " " + "ip pppoe-password \"" + WebUtil.fixpasswdCMD(password.value) + "\"";
}
else
{
var clientId = document.getElementsByName("client_id")[0];
if(clientId.checked)
{
var strAsciival = JsspCore.trim(document.getElementsByName("client_id_ascii_val")[0].value);
if(null != strAsciival)
{
commands[commands.length] = vlancommand + " ip address dhcp-client client-id " + strAsciival;
}
else
{
commands[commands.length] = vlancommand + " ip address dhcp-client client-id"
}
}
else
{
commands[commands.length] = vlancommand + " ip address dhcp-client";
}
}
var srcnatcb = document.getElementsByName("srcnatcb")[0];
if (srcnatcb.checked) {
commands[commands.length] = vlancommand+" ip nat inside";
}
else {
commands[commands.length] = vlancommand+" no ip nat inside";
}
var srcnatoutsidecb = document.getElementsByName("srcnatcb")[1];
if (srcnatoutsidecb.checked) {
commands[commands.length] = vlancommand+" ip nat outside";
}
else {
commands[commands.length] = vlancommand+" no ip nat outside";
}
var proxyArpcb = document.getElementsByName("proxyArpcb")[0];
if (proxyArpcb.checked)
commands[commands.length] = vlancommand+" ip local-proxy-arp";
else
commands[commands.length] = vlancommand+" no ip local-proxy-arp";
} else {
}
} else {
var portOpt = document.getElementsByName("portOptions");
var portChId = document.getElementsByName("portChannelId")[0];
if(portOpt.length == 0 || portOpt[0].checked){
for(var k=0;k<prevselect.length;k++)
{
var port = prevselect[k];
var slot = port.substring(0,1);
var xDoc1 ="";
var slotnum = parseInt(slot);
if(portselection.xDocsps1 && portselection.xDocsps1[slotnum])
{
xDoc1 = portselection.xDocsps1[slotnum];
}
else
xDoc1 = portselection.xDocsps;
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
return;
}
var tabNode = dataNode1.childNodes[0];
var pmode ="";
var ptype ="";
var porttype="";
for (var i = 1; i < tabNode.childNodes.length; i++)
{
var pt = tabNode.childNodes[i].childNodes[0].firstChild.nodeValue;
if(port == pt)
{
ptype = tabNode.childNodes[i].childNodes[1].firstChild.nodeValue;
pmode = tabNode.childNodes[i].childNodes[7].firstChild.nodeValue;
break;
}
}
if(ptype == "FE")
porttype = "fastethernet";
else
porttype = "gigabitethernet";
var portcommand = "interface "+porttype+" "+port;
commands1[commands1.length] = portcommand;
if(pmode == "Access")
commands1[commands1.length] = portcommand+" "+"switchport access vlan "+vlanid;
if(pmode == "Trunk")
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"switchport trunk allowed vlan add "+vlanid;
}
}else {
var newPchId = portChId.options[portChId.selectedIndex].value;
var portchCmd =  "interface port-channel "+portChId.options[portChId.selectedIndex].value;
commands1[commands1.length] =  portchCmd
commands1[commands1.length] = portchCmd +" "+ "switchport access vlan "+vlanid;
}
}
for (var n = 0; n < commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?"+commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
errstr+="Error occurred while executing CLI command :" +commands[n]+":"+WebUtil.isError(dataNode)+"<p>";
var err = WebUtil.isError (dataNode);
if(err==null) continue;
if(err.search("VLAN Already Created")!= -1)
{
var clrs = "red";
this.getResult(err,clrs);
document.body.style.cursor = "auto";
return;
}
}
}
for (var n = 0; n < commands1.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?"+commands1[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
errstr+="Error occurred while executing CLI command :" +commands1[n]+":"+WebUtil.isError(dataNode)+"<p>";
}
}
this.viewcommandlist = new Array();
for(var g=0; g<commands.length;g++)
{
this.viewcommandlist[this.viewcommandlist.length]=commands[g];
}
for(var h=0; h<commands1.length;h++)
{
this.viewcommandlist[this.viewcommandlist.length]=commands1[h];
}
document.body.style.cursor = "auto";
if(errstr == "")
{
var res = "Operation Performed Successfully";
var clr = "blue";
this.getResult(res,clr);
vlanselection.display();
}
else
{
var clrs = "red";
this.getResult(errstr,clrs);
}
document.body.style.cursor = "auto";
}
this.onAddCancel = function() {
vlanselection.display();
}
this.onEditVlan = function(n) {
this.assocType = "";
this.assocPchId = "";
this.fromAdd = false;
this.helperaddr = new Array();
this.glbunicastaddr = [];
this.newhelperaddr = new Array();
this.vObj = new Object();
this.option_82 = "";
var execCommand1 = "?show vlan";
var xDoc1 = WebUtil.execXml (WebUtil.execCommandContextXml + execCommand1);
var dataNode1 = null;
if (xDoc1 != null) {
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1)) {
alert ("Error getting ports");
return;
}
this.pchObj = new Object();
var vlist = new Array();
var tableNode1 = dataNode1.childNodes[0];
var isTrusted = true;
var vlan = tableNode1.childNodes[n].childNodes[0].firstChild.nodeValue;
var pt = "";
if (tableNode1.childNodes[n].childNodes[2].firstChild != null) {
pt = tableNode1.childNodes[n].childNodes[2].firstChild.nodeValue;
}
this.vObj.wiredAuthProf = JsspCore.trim(tableNode1.childNodes[n].childNodes[3].firstChild.nodeValue);
this.vObj.wiredAuthProf = this.vObj.wiredAuthProf == "N/A" ? "" : this.vObj.wiredAuthProf;
this.option_82 = JsspCore.trim(tableNode1.childNodes[n].childNodes[4].firstChild.nodeValue);
this.option_82 = (this.option_82 == 'Enabled') ? true : false;
var portlist = new Array();
if( this.vMode == "vlan") {
if(JsspCore.trim(pt) && JsspCore.trim(pt).match(new RegExp(/^Pc([0-7])$/))) {
this.assocPchId = parseInt(RegExp.$1);
this.pchObj.pchCfg = portChannel.getPortChannelObj(this.assocPchId);
this.pchObj.pchTrunk = portChannel.getPortChTrunk(this.assocPchId);
if(!portChannel.portStatus)
var portStatus = portChannel.getPortStatus();
for(var pcKey in this.pchObj.pchCfg.memberPort) {
portlist[portlist.length] = portStatus[pcKey].ptype+pcKey;
}
this.assocType = "port-channel";
} else if(pt != "") {
var plist = JsspCore.trim(pt).split(" ");
for(var i=0; i<plist.length;i++)
{
var range = false;
var str='';
var prt = plist[i];
if(prt.search("FE") != -1 || prt.search("GE") != -1 || prt.search("XG") != -1)
{
if(prt.indexOf("/") != -1 && prt.indexOf("-") != -1)
{
range = true;
}
if(range)
{
if(prt.search("FE") != -1)
{
str ="FE";
prt =prt.substr("FE".length,prt.length);
}
else if(prt.search("GE") != -1)
{
str ="GE";
prt =prt.substr("GE".length,prt.length);
}
else if(prt.search("XG") != -1)
{
str ="XG";
prt =prt.substr("XG".length,prt.length);
}
var module = 0;
if((this.build_type == "porfidio")||(this.build_type == "grappa")||(this.build_type == "grozdova")||(this.build_type == "ouzo")) {
var matched_port = null;
if((matched_port = prt.match(/(.*)\/(.*)\/(.*)\-(.*)\/(.*)/)) != null) {
var slotno = matched_port[1];
module     = matched_port[2];
var pnumber = matched_port[3];
var rangenumber = matched_port[5];
}
} else {
var slotno = prt.substring(0,prt.indexOf("/"));
var pnumber =prt.substring(prt.indexOf("/")+1,prt.indexOf("-"));
var rangenumber = prt.substring(prt.indexOf("-")+1,prt.length);
}
for(var x2=parseInt(pnumber);x2<=parseInt(rangenumber);x2++)
{
var cport1 = str+slotno+"/"+x2;
if((this.build_type == "porfidio")||(this.build_type == "grappa")||(this.build_type == "grozdova")||(this.build_type == "ouzo")) {
cport1 = str+slotno+"/"+module+"/"+x2;
}
portlist[portlist.length] = cport1;
}
}
else
{
portlist[portlist.length] = prt;
}
}
}
this.assocType = "port";
}
}
this.getIpv6Info(vlan);
var tableHTML = "";
tableHTML += "<DIV id=titlenbuttons>";
tableHTML += "<H2 class=sectiontitle align=left><em>";
tableHTML += (this.vMode == "vlan" ) ? "Network > VLAN" : "Network > IP > IP Interface";
tableHTML += " > </em>Edit VLAN (" + vlan + ")</H2>";
tableHTML += "<DIV id=toppagebuttons>";
tableHTML += "<INPUT class=button onclick=\"location='/screens/switch/config_switch_vlan.html?page=";
tableHTML += JsspCore.sgmlEntityEncode(this.vMode) + "'\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<table width=100% class='datatable'>";
if(this.vMode == "ipi"){
tableHTML += "<tr><td align=left colspan ='9' >";
tableHTML+="<tr ><td class=labelcell>IP version</td><td><select id='ipprotocol' onchange='vlanselection.ChangeIpVer(this)'><option checked value='ipv4'> IPv4</option><option  value='ipv6'> IPv6</option></option></select></td>";
tableHTML += "</td><TR>";
tableHTML += "<TD class=labelcell>VLAN ID</TD>";
tableHTML += "<TD><INPUT name=vlanidtext1 disabled></TD></TR>";
}
tableHTML += "<tr id='ipv4col1'><td valign=top align=left rowspan=2 width=50%>";
if (this.vMode == "ipi") {
tableHTML += "<DIV class=genericcontainer id=vlan-edit style ='width:100%'>";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>Details</H3></DIV>";
tableHTML += "<TABLE class=datatable>";
tableHTML += "<TBODY>";
tableHTML += "<TR><td class='labelcell' colspan='3'>";
tableHTML += "<input type='radio' class='radiocheckbox' name='vlanRadioGroup' value='1'";
tableHTML += " onclick='vlanselection.onChangeConfig();' ";
tableHTML += "/>Obtain an IP address from DHCP</td>";
tableHTML += "</tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'><input type='checkbox' class='radiocheckbox' name='client_id'";
tableHTML += " onclick='vlanselection.onCheckClientId();'";
tableHTML += "/>&nbsp;Client ID</td>";
tableHTML += "<td><input type='text' name='client_id_ascii_val' /></td></tr>";
tableHTML += "<tr><td class='labelcell' colspan='3'>";
tableHTML += "<input type='radio' class='radiocheckbox' name='vlanRadioGroup' value='3'";
tableHTML += " onclick='vlanselection.onChangeConfig();' ";
tableHTML += "/>Obtain an IP address with PPPoE</td>";
tableHTML += "</tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>Service name</td>";
tableHTML += "<td><input type='text' name='servicenametext1' /></td></tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>Username</td>";
tableHTML += "<td><input type='text' name='usernametext1' /></td></tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>Password</td>";
tableHTML += "<td><input type='password' name='passwordtext1' /></td></tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>Confirm Password</td>";
tableHTML += "<td><input type='password' name='confirmpasswordtext1' /></td></tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell' colspan='2'><input type='radio' class='radiocheckbox' name='vlanRadioGroup' ";
tableHTML += "value='2' onClick='vlanselection.onChangeConfig();' />Use the following IP address</td>";
tableHTML += "<td>";
tableHTML += "</td></tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>IP Address</td>";
tableHTML += "<td><input type='text' name='ipaddresstext1' /></td></tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>Net Mask</td>";
tableHTML += "<td><input type='text' name='netmasktext1' /></td></tr>";
tableHTML += "</tr>";
tableHTML += "</tbody></table>";
tableHTML +=    "</div>";
tableHTML += "</td><td valign=top align=left>";
} else {
if (this.isModelOk) {
tableHTML += "<table class='datatable'><tbody>";
tableHTML += "<tr><td class='labelcell'>Associated with</td>";
tableHTML += "<TD><label id='portOpt'><input type='radio' class='radiocheckbox' name='portOptions'";
tableHTML += " onClick='vlanselection.onChangePortOpts()' checked />Port</label>&nbsp;";
tableHTML += "<label id='portChOpt'><input type='radio' class='radiocheckbox' name='portOptions'";
tableHTML += " onClick='vlanselection.onChangePortOpts(true)' />Port-Channel</label></td></tr>";
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_PWA)) {
tableHTML += "<tr id=hosparea1><td class='labelcell'>Public-Access</td>";
tableHTML +="<TD><input type='checkbox' class='radiocheckbox' name='hospmode'/></td></tr>";
}
tableHTML += "<tr><td class=labelcell>Wired AAA Profile</td><td>";
tableHTML += this.showWiredAuthProfile(this.vObj.wiredAuthProf) + "</td></tr>";
var isOpt82 = (this.option_82) ? "checked" : "";
tableHTML += "<tr><td class='labelcell' >Option-82</td><td> <input class='radiocheckbox' type=checkbox " + isOpt82 + "  name='option82'></td></tr>";
tableHTML += "<tr id='portChRow'><td class='labelcell'>Port-Channel ID</td>";
tableHTML += "<td><select name='portChannelId' onChange='vlanselection.onChangePortChId()'>";
for (var poch = portChView.minPortCh; poch <= portChView.maxPortCh; poch++) {
tableHTML += "<option value='" + poch + "'>" + poch + "</option>";
}
tableHTML += "</select></td></tr>";
tableHTML += "</tbody></table>";
}
tableHTML += "</td><td valign=top align=left></td></tr>";
}
var execCommand1 = "?show interface vlan " + vlan;
var xDoc1 = WebUtil.execXml (WebUtil.execCommandContextXml + execCommand1);
var dataNode2 = null;
var option_82_intf = "";
var onatoutside = false;
var mtu = 1500;
var mac_selected = "";
var mace_selected = "";
var apnamee_selected = "";
var extDhcpPool = "";
if (xDoc1 != null) {
dataNode2 = WebUtil.getResult (xDoc1);
}
if(dataNode2!=null) {
if (WebUtil.isError (dataNode2)) {
alert ("Error getting ports");
return;
}
var rows = dataNode2.getElementsByTagName('data');
for (var i = 0; i < rows.length; i++) {
if (rows[i].firstChild != null) {
var str = rows[i].firstChild.nodeValue;
if (str.indexOf("DHCP Option-82 is configured on this Interface") != -1) {
option_82_intf = true;
}
if(str.match(new RegExp(/MTU (.*) bytes/))!=null){
mtu = RegExp.$1;
}
if(str.match(new RegExp(/DHCPv6 pool/))!=null){
extDhcpPool = str.match(new RegExp(/[^ ]*$/))[0];
}
if(str.indexOf("IP NAT Outside is enabled on this interface")!=-1) {
onatoutside = true;
}
}
}
}
this.onatoutside = onatoutside;
this.option_82_intf=option_82_intf;
this.mtu = mtu;
this.oldDhcpPoolName = extDhcpPool;
if (this.vMode == "ipi") {
tableHTML += "<DIV class=genericcontainer id=dhcp-addresses>";
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3>DHCP Helper Addresses</H3></DIV>";
tableHTML += "<TABLE class=datatable>";
tableHTML += "<TBODY>";
tableHTML += "<TR><TD><DIV id=dhcp-helper></DIV></TD></TR>";
tableHTML += "<TR><TD colSpan=2  class='labelcell'><div id='adddhcp'>";
tableHTML += "<INPUT class=button type=button onclick='vlanselection.onAddDHCPHelper()' value=\"Add\" name=addhelperbtn1>";
tableHTML += "</div></TD></TR>";
tableHTML += "</TBODY></TABLE></DIV>";
tableHTML += "</td></tr><tr id='ipv4col2'><td valign=top align=left>";
tableHTML += "<div class='genericcontainer'><div id='igmp' align=left></div>";
tableHTML += "<div id='src-nat' align=left></div>";
tableHTML += "<div id='proxyArp' align=left></div>";
tableHTML += "<div id='iroute' align=left></div>";
tableHTML += "<div id='ospf' align=left></div></div>";
tableHTML += "</td></tr>";
tableHTML += "<div id='ipv6Div' align=left></div>";
tableHTML += this.getipv6HTML(WebUtil.trimString(vlan), this.omldsnoop, this.omldproxy, this.omldport, this.oldnd);
var isOpt82 = (this.option_82_intf) ? "checked" : "";
tableHTML += "<tr id='ipCommonCol1'><td valign=top align=left></td><td valign=top align=left><table width='100%' class='datatable'>";
tableHTML += "<TR><TD class='labelcell' width='25%'>Option-82</TD><TD  class='labelcell'> <input class='radiocheckbox' type=checkbox " + isOpt82 + " name='option_82_intf'>";
tableHTML += "</TD></TR>";
tableHTML += "<TR><TD class='labelcell' width='25%%'>MTU [1280 - 1500]</TD><TD  class='labelcell'><input name='mtu' value = " + mtu + " maxlength = '4'>";
tableHTML += "</TD></TR>";
var ischecked = (this.oSuppressArp) ? "CHECKED" : "";
tableHTML += "<TR><TD class='labelcell' width='25%'>Enable Suppress ARP</TD><TD  class='labelcell'><INPUT class='radiocheckbox' type=checkbox " + ischecked + " name='suppressArpcb'>";
tableHTML += "</TD></TR></table>";
tableHTML += "</td></tr>";
tableHTML += "<tr id='ipCommonCol2'><td valign=top align=left></td><td valign=top align=left>";
tableHTML += "<div id='bcmc' align=left></div>";
tableHTML += "<div id='bwContract' align=left></div>";
tableHTML += "<div id='accessGroup' align=left></div>";
tableHTML += "</td></tr>";
tableHTML += "</table></div>";
tableHTML += "</td></tr>";
tableHTML += "</table>";
} else {
tableHTML += "</TBODY></TABLE></DIV>";
tableHTML += "<tr><td valign='top' align='left'>&nbsp;";
tableHTML += "</td></tr><tr><td colspan='2'>";
tableHTML += "<div id='vlan-port-selection' align=left></div>";
tableHTML += "</td></tr></table>";
}
tableHTML += WebUtil.showApplyCommandBar("&nbsp","vlanselection.ToggleCommands(this)",
"vlanselection.onSubmitVlanConfigurationForEdit()");
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
this.showlinkloaladdress();
this.showipvglbaddress();
var execCommand = "?show vlan status";
var dataNode = null;
if (xDocsvs != null) {
dataNode = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNode)) {
alert ("Error getting information:" + WebUtil.isError(dataNode));
return;
}
var tableNode = dataNode.childNodes[0];
var ipaddr = "";
var ipaddress = "";
var mask = "";
var mode = "";
if (tableNode.childNodes[n].childNodes[1].firstChild != null) {
ipaddr = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
}
if (tableNode.childNodes[n].childNodes[5].firstChild != null) {
srcnat = tableNode.childNodes[n].childNodes[5].firstChild.nodeValue;
}
if (tableNode.childNodes[n].childNodes[6].firstChild != null) {
mode = tableNode.childNodes[n].childNodes[6].firstChild.nodeValue;
}
this.vObj.hospmode = (mode == "Public-Access");
if (ipaddr == "unassigned/unassigned") {
ipaddr = "";
}
if (ipaddr != "") {
var ipNmask = new RegExp("^[\ ]*([0-9.]+)/([0-9.]+)");
if( ipaddr.match( ipNmask ) ) {
ipaddress = RegExp.$1;
mask = RegExp.$2;
this.vObj = new Object();
this.vObj.ipAddr = ipaddress;
this.vObj.netmask = mask;
} else {
ipaddress = "";
mask = "";
}
}
var xDoc1 = WebUtil.execXml("/screens/cmnutil/getRunningConfig.xml?8212");
var dataNode1 = null;
if (xDoc1 != null) {
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1)) {
alert ("Error getting Running config information:" +
WebUtil.isError (dataNode1));
return;
}
vlan = vlan.substr(0,vlan.indexOf(" "));
var haddress = new Array();
ipAddrType = new Object();
for(var k=0;k < dataNode1.childNodes.length;k++)
{
var searchstr = "interface vlan ";
var vStr = new RegExp("^[a-zA-Z ]*([0-9]+)");
var vlanid = "";
if(dataNode1.childNodes[k].firstChild != null)
vlanid = dataNode1.childNodes[k].firstChild.nodeValue;
if(vlanid != "")
{
if(vlanid.indexOf(searchstr) != -1)
{
if( vlanid.match( vStr ) != null )
var vln = RegExp.$1;
if(vln == vlan)
{
haddress.length = 0;
this.radDhcpClient = "null";
for(var m=k+1;m < dataNode1.childNodes.length;m++) {
var helpaddr = dataNode1.childNodes[m].firstChild.nodeValue;
if(helpaddr == "!") {
if( this.radDhcpClient == "null" ) {
ipAddrType.ipStatic = true;
this.radDhcpClient = false;
}
break;
}
if(helpaddr.match(new RegExp(/ipv6 mld proxy (.*)/))){
this.omldport = RegExp.$1;
}
if(helpaddr.search("ip helper-address ")!= -1)
{
haddress[haddress.length] = helpaddr.substring(("ip helper-address ").length,helpaddr.length);
this.helperaddr[this.helperaddr.length] =helpaddr.substring(("ip helper-address ").length,helpaddr.length);
this.newhelperaddr[this.newhelperaddr.length] =helpaddr.substring(("ip helper-address ").length,helpaddr.length);
}
if(helpaddr.search("no trusted")!=-1)
{
isTrusted=false;
}
if(helpaddr.search("ip address") != -1)
{
var helpaddrArray = helpaddr.split( ' ' );
if( helpaddrArray[2].toLowerCase() == "dhcp-client" ) {
ipAddrType.ipDhcp = true;
this.radDhcpClient = true;
if(null != helpaddrArray[3])
{
if(helpaddrArray[3].toLowerCase() == "client-id")
{
ipAddrType.clientId = true;
if(null != helpaddrArray[4])
{
ipAddrType.asciiVal = helpaddrArray[4];
}
}
}
} else if( helpaddrArray[2].toLowerCase() == "pppoe" ) {
ipAddrType.ipPPPoE = true;
this.radDhcpClient = true;
} else {
ipAddrType.ipStatic = true;
this.radDhcpClient = false;
}
}
if(helpaddr.match(new RegExp(/ip access-group (.*)/))){
var value = RegExp.$1;
this.oaccessgroup = value.split("\"")[1];
}
}
}
}
if(vlanid.indexOf("uplink wired vlan " + vlan) != -1) {
var strPriority = vlanid;
var PrioObj = strPriority.match(new RegExp("uplink wired vlan " + vlan + " priority (.*)"));
if(PrioObj!= null) vlanPrio = PrioObj[1];
}
}
}
this.vlanId = vlan;
if( this.vMode == "vlan" ) {
var str = "";
str = "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>VLAN ID</td>";
str += "<td>"+vlan+"</td></tr>";
if( ipAddrType.ipDhcp )
str+= "<tr><td class='labelcell'>IP Address</td><td>Imported from DHCP</td></tr>";
else if(ipAddrType.ipPPPoE && this.pppoeInfo.length > 0) {
str += "<tr><td class='labelcell'>Service Name</td>";
str += "<td>"+this.pppoeInfo[vlanIndex]['servicename']+"</td></tr>";
str += "<tr><td class='labelcell'>User Name</td>";
str += "<td>"+this.pppoeInfo[vlanIndex]['username']+"</td></tr>";
str += "<tr><td class='labelcell'>Password</td>";
str += "<td>"+this.pppoeInfo[vlanIndex]['password']+"</td></tr>";
} else {
str += "<tr><td class='labelcell'>IP Address</td>";
str += "<td>"+ipaddress+"</td></tr>";
str += "<tr><td class='labelcell'>Netmask</td>";
str += "<td>"+mask+"</td></tr>";
}
str += "<tr><td class='labelcell'>Source NAT</td><td>"+srcnat+"</td>";
str += "</tbody></table>";
if(this.isModelOk) {
if(this.assocType == "port-channel") {
var selPortOpt = document.getElementsByName("portOptions");
var selPortChId = document.getElementsByName("portChannelId")[0];
selPortOpt[1].checked = true;
selPortChId.selectedIndex = this.assocPchId;
}
this.onChangePortOpts(true);
}
this.getSelectedPorts(portlist);
var vlanTrustGroup = document.getElementsByName('vlanTrust');
if(!isTrusted)
{
vlanTrustGroup[0].checked=false;
}
vm = document.getElementsByName("hospmode")[0];
if (vm !=null) {
vm.checked=this.vObj.hospmode;
}
} else {
document.getElementsByName('vlanidtext1')[0].value = vlan;
document.getElementsByName('ipaddresstext1')[0].value = ipaddress;
document.getElementsByName('netmasktext1')[0].value = mask;
this.osrcnat = (srcnat.match("Enable")!=null);
this.getVlanDetail(vlan);
var vlanRadioGroup = document.getElementsByName('vlanRadioGroup');
if( ipAddrType.ipPPPoE ) vlanRadioGroup[1].checked = true;
else if( ipAddrType.ipDhcp || ipAddrType.ipStatic )
{
if(ipaddress || ipAddrType.ipStatic)
{
vlanRadioGroup[2].checked = true;
}
else
{
vlanRadioGroup[0].checked = true;
if(ipAddrType.clientId)
{
document.getElementsByName('client_id')[0].checked = true;;
var client_id_ascii_val = document.getElementsByName("client_id_ascii_val")[0];
if(null != ipAddrType.asciiVal)
{
client_id_ascii_val.value = ipAddrType.asciiVal;
WebUtil.enableTextField( client_id_ascii_val );
}
else
{
client_id_ascii_val.value = "";
WebUtil.disableTextField( client_id_ascii_val );
}
}
}
}
else vlanRadioGroup[2].checked = true;
this.oldipaddr = ipaddress;
this.oldmask = mask;
this.getOspfInfo(vlan);
this.getSrcNATHTML("src-nat", this.osrcnat, this.onatoutside);
this.getSrcProxyArpHTML("proxyArp", this.oProxyArp);
this.setSuppressArp("suppressArpcb",this.oSuppressArp);
this.getIGMPHTML("igmp", this.osnoop, this.oproxy,this.oigmpport);
this.getIRouteHTML("iroute", this.oiroute);
this.getBCMCHTML("bcmc", this.obcmc);
this.getBandwidthContractHTML("bwContract",this.obandwidthcontracts);
this.getAccessListHTML("accessGroup",this.oaccessgroup);
this.getOSPFHTML("ospf", this.oldospfinfo);
this.onChangeConfig();
this.getHelperHTML();
this.popMLDProxyDetails();
this.popDHCPPool();
}
}
this.ChangeIpVer = function(ipver){
var ipv4col=[]; ipv6col = [];
ipv4col[ipv4col.length]    = document.getElementById('ipv4col1');
ipv4col[ipv4col.length] = document.getElementById('ipv4col2');
ipv6col[ipv6col.length] = document.getElementById('ipv6col1');
if(ipver.value == 'ipv4'){
for( var i =0; i < ipv6col.length; i ++){
ipv6col[i].style.display = 'none';
}
for( var i =0; i < ipv4col.length; i ++){
ipv4col[i].style.display = '';
}
}else{
for( var i =0; i < ipv4col.length; i ++){
ipv4col[i].style.display = 'none';
}
for( var i =0; i < ipv6col.length; i ++){
ipv6col[i].style.display = '';
}
}
}
this.showlinkloaladdress = function(){
var linkip = (this.ipv6data['linklocal'])?this.ipv6data['linklocal']:"";
var ipv6linklocal = document.getElementsByName('ipv6linklocal');
if (ipv6linklocal.length > 0) {
ipv6linklocal[0].value = linkip;
}
}
this.showipvglbaddress = function(cmderror){
var ipvgblcont = document.getElementById('ipv6glb');
var noglbipv6cont = document.getElementById('noglbipv6');
if (!ipvgblcont) return;
ipvgblcont.length = 0;
ipvgblcont.size= this.ipv6data["prefixcount"];
var glblist = this.ipv6data;
if(!this.ipv6data["prefixcount"]){
ipvgblcont.style.display= 'none';
noglbipv6cont.style.display= 'block';
}else{
for (key in this.ipv6data){
if (key.match("globalprefix")){
var optn = document.createElement("option");
optn.text = this.ipv6data[key];
if(initiprefix == false)
this.oldipv6prefix[this.oldipv6prefix.length] = this.ipv6data[key];
ipvgblcont.options.add(optn);
}
}
}
initiprefix = true;
}
this.getipv6HTML = function(vlanid,snoop,proxy,mldport){
this.getIpv6Info(vlanid);
this.curvlanid = vlanid;
var tableHTML ="";
tableHTML += "<tr id = 'ipv6col1' style ='display:none'>";
tableHTML += "<td valign='top' style='width:50%'>";
tableHTML += "<DIV class=genericcontainer style ='width:100%'>";
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3>Details</H3></DIV>";
tableHTML += "<TABLE class=datatable>";
tableHTML += "<TBODY>";
tableHTML += "<td class='labelcell' colspan='3'><input type='radio' class='radiocheckbox' name='vlanipv6' value='ip' onClick='vlanselection.onChangeConfig();' checked />Use the following IP address</td></tr>";
tableHTML += "<tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>Link Local Address</td>";
tableHTML += "<td ><input type='text' name='ipv6linklocal'></input></td>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell' rowspan= '3'>IP Address/Prefix-length </td>";
tableHTML += "<td>";
if(this.ipv6data["globalprefix1"]){
tableHTML += "<select id = 'noglbipv6' style='width:100%;display:none;'><option>NONE</option></select>";
tableHTML += "<select id = ipv6glb style='width:100%'>";
}else{
tableHTML += "<select id = 'noglbipv6' style='width:100%;'><option>NONE</option></select>";
tableHTML += "<select id = ipv6glb style='width:100%;display:none;'>";
}
tableHTML += "</select>";
tableHTML += "</td></tr>";
tableHTML += "<tr><td class='labelcell'>&nbsp;</td>";
tableHTML += "<td ><input type='text' name='ipv6prefix' ></input>";
tableHTML += "<input type ='checkbox' value='eui' name='format'> EUI64 Format</input></td></tr>";
tableHTML += "<tr><td class='labelcell'>&nbsp;</td><td><input class='button' type='button' id='addgbladdr' onclick='vlanselection.AddIpv6Prefix()'value ='Add'><input class='button' type='button' name='delgbladdr' value ='Delete' onclick='vlanselection.DelIpv6Prefix()'>";
tableHTML += "</td></tr>";
tableHTML += "</TBODY></TABLE>";
tableHTML += "<DIV class=containerheader>";
tableHTML += "<H3>DHCP server</H3></DIV>";
tableHTML += "<table class = 'datatable'><tbody><tr><td class = 'labelcell' width = '42%'>DHCP pool&nbsp;&nbsp;&nbsp;</td><td class = 'xlabelcell'><select name = 'dhcpPool'></select></td></tr></tbody></table>";
tableHTML += "</div></td>";
tableHTML += "<td valign='top' style='width:50%'>";
tableHTML += "<DIV class=genericcontainer style ='width:100%'>";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>MLD</H3></DIV>";
tableHTML +="<TABLE width=100% class=datatable>";
tableHTML +="<TBODY>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="Enable MLD Snooping";
tableHTML +="</TD><TD class=labelcell>";
ischecked = (snoop)?"CHECKED":"";
tableHTML +="<INPUT class='radiocheckbox' type=checkbox " + ischecked +" name='mldsnoopcb' onclick='vlanselection.onClickIGMPAndMLD(this,true)'>";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell>";
tableHTML +="Proxy";
tableHTML +="</TD><TD class=labelcell>";
ischecked = (proxy)?"CHECKED":"";
isDisabled = (proxy)?"":"DISABLED";
tableHTML +="<INPUT class='radiocheckbox' type=checkbox "+ischecked+" name=mldproxycb onclick='vlanselection.onClickIGMPAndMLD(this,true)'></TD></TR>";
tableHTML +="<tr><td class='labelcell'><div id = 'mldProxyRow'></div></td>";
var sval = 0;
tableHTML += "<td class=labelcell><input type='radio' class='radiocheckbox' name='mldproxyRadio'/>&nbsp;Port-Channel ID&nbsp;<select name='mldportChannelId' " + isDisabled+ ">";
for(var i=0; i<8; i++)
tableHTML += "<option value='"+i+"' "+(i==sval?"selected":"")+">"+i+"</option>";
tableHTML += "</select></td></tr>";
tableHTML += "<tr><td></td></tr>";
tableHTML +="</TBODY></TABLE>";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>Neighbor Discovery</H3></DIV>";
tableHTML +="<TABLE width=100% class=datatable>";
tableHTML +="<TBODY>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="Reachable Time";
tableHTML +="</TD><TD class=labelcell>";
tableHTML +="<INPUT type=text value = '"+this.oldnd['nd_reachttime']+"' id = 'nd_reachttime'>";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +=" Retransmit Time";
tableHTML +="</TD><TD class=labelcell>";
tableHTML +="<INPUT type=text value = '"+this.oldnd['nd_retranstime']+"' id = 'nd_retranstime'>";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="Enable Router Advertisements (RA)";
tableHTML +="</TD><TD class=labelcell>";
tableHTML +="<INPUT class='radiocheckbox' type=checkbox "+this.oldnd['nd_ra']+" id='nd_ra'>";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell width=50% rowspan= '2'>";
tableHTML +="Recursive DNS Server </td>";
tableHTML += "<td>";
if(this.oldnd["nd_ra_dns"].length>0){
tableHTML += "<select id = 'noradns' multiple=6 style='width:75%;display:none;'><option>NONE</option></select>";
tableHTML += "<select id = nd_ra_dns style='width:75%' multiple=6> ";
for (var k=0 ; k < this.oldnd["nd_ra_dns"].length; k++){
tableHTML += "<option value = '"+this.oldnd["nd_ra_dns"][k]+"'>"+this.oldnd["nd_ra_dns"][k]+"</option>";
}
}else{
tableHTML += "<select id = 'noradns' style='width:75%;' multiple=6><option>NONE</option></select>";
tableHTML += "<select id = nd_ra_dns style='width:75%;display:none;' multiple=6>";
}
tableHTML += "</select><input class='button' type='button' style='vertical-align:top' name='delgnddns' value ='Delete' onclick='vlanselection.DelRADNS()'>";
tableHTML += "</td></tr>";
tableHTML += "<tr>";
tableHTML += "<td ><input type='text' id='nd_dns_val' value='' ></input>";
tableHTML += "&nbsp;<input class='button' type='button' id='addradns' onclick='vlanselection.AddRADNS()'value ='Add'>";
tableHTML += "</td></tr>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="RA hop-limit";
tableHTML +="</TD><TD class=labelcell>";
tableHTML +="<INPUT value='"+this.oldnd['nd_ra_hop']+"' type=text id='nd_ra_hop'>";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="RA Interval(sec)";
tableHTML +="</TD><TD class=labelcell>";
tableHTML +="<INPUT type=text value = '"+this.oldnd['nd_ra_inter']+"'  id='nd_ra_inter' maxlength = '4'>";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="RA Minimum Interval(sec)";
tableHTML +="</TD><TD class=labelcell>";
tableHTML +="<INPUT type=text value = '"+this.oldnd['nd_ra_inter_min']+"'  id='nd_ra_inter_min' maxlength = '4'>";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="RA Lifetime";
tableHTML +="</TD><TD class=labelcell>";
tableHTML +="<INPUT type=text value = '"+this.oldnd['nd_ra_life']+"'  id='nd_ra_life'>";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="DHCP for Address";
tableHTML +="</TD><TD class=labelcell>";
tableHTML +="<INPUT class='radiocheckbox' type=checkbox "+this.oldnd['nd_ra_dhcp']+" id='nd_ra_dhcp'>";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="RA MTU Option";
tableHTML +="</TD><TD class=labelcell>";
tableHTML +="<INPUT type=text value = '"+this.oldnd['nd_ra_mtu']+"'  id='nd_ra_mtu'>";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="DHCP for Other Address";
tableHTML +="</TD><TD class=labelcell>";
tableHTML +="<INPUT class='radiocheckbox' type=checkbox "+this.oldnd['nd_ra_dhcp_o']+ " id='nd_ra_dhcp_o'>";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell width=50%>";
tableHTML +="Router Preference";
tableHTML +="</TD><TD class=labelcell>";
tableHTML +="<INPUT class='radiocheckbox' type=radio value = 'high' name='nd_ra_pref' "+((this.oldnd['nd_ra_pref'] == 'high')?" checked ":"")+">High ";
tableHTML +="<INPUT class='radiocheckbox' type=radio value = 'medium' name='nd_ra_pref'"+((this.oldnd['nd_ra_pref'] == 'medium')?" checked ":"")+">Medium ";
tableHTML +="<INPUT class='radiocheckbox' type=radio value = 'low' name='nd_ra_pref'"+((this.oldnd['nd_ra_pref'] == 'low')? " checked ":"")+">Low";
tableHTML +="</TD></TR>";
tableHTML +="<TR><TD class=labelcell width=50% rowspan= '2'>";
tableHTML +="IPv6 RA Prefix </td>";
tableHTML += "<td>";
if(this.oldnd["nd_ra_prefix"].length>0){
tableHTML += "<select id = 'noraprefix' multiple=6 style='width:75%;display:none;'><option>NONE</option></select>";
tableHTML += "<select id = nd_ra_prefix style='width:75%' multiple=6> ";
for (var k=0 ; k < this.oldnd["nd_ra_prefix"].length; k++){
tableHTML += "<option value = '"+this.oldnd["nd_ra_prefix"][k]+"'>"+this.oldnd["nd_ra_prefix"][k]+"</option>";
}
}else{
tableHTML += "<select id = 'noraprefix' style='width:75%;' multiple=6><option>NONE</option></select>";
tableHTML += "<select id = nd_ra_prefix style='width:75%;display:none;' multiple=6>";
}
tableHTML += "</select><input class='button' type='button' style='vertical-align:top' name='delndprefix' value ='Delete' onclick='vlanselection.DelRAPrefix()'>";
tableHTML += "</td></tr>";
tableHTML += "<tr>";
tableHTML += "<td ><input type='text' id='nd_prefix_val' value='' ></input>";
tableHTML += "&nbsp;<input class='button' type='button' id='addraprefix' onclick='vlanselection.AddRAPrefix()'value ='Add'>";
tableHTML += "</td></tr>";
tableHTML +="</TBODY></TABLE>";
tableHTML += "</div>";
tableHTML += "</td>";
tableHTML += "</tr>";
return tableHTML;
}
this.DelIpv6Prefix = function(){
var i;
var prefixlist = document.getElementById('ipv6glb');
var nogblipv6= document.getElementById('noglbipv6');
if(prefixlist == null || prefixlist.length == 0){
return;
}
prefixlist.remove(prefixlist.selectedIndex);
prefixlist.setAttribute('size',prefixlist.length);
if(prefixlist.length == 0){
nogblipv6.style.display = 'inline';
prefixlist.style.display = 'none';
}
prefixlist.selectedIndex =0;
}
this.DelRADNS = function(){
var oList = document.getElementById("nd_ra_dns");
if (oList.selectedIndex == -1)
return;
var oOption = oList.options[oList.selectedIndex];
oList.removeChild(oOption);
return;
}
this.AddRADNS = function(){
var elt = document.getElementById('nd_dns_val');
var oList = document.getElementById("nd_ra_dns");
var obj = this.nd_params_id[3];
if(elt.value == ""){
this.getResult( this.nd_params_id[3]['error'],'red');
elt.focus();
return;
}else if(oList.length == 2){
this.getResult( "Max 2 RA DNS can be configured",'red');
return
}
var evalfunc = eval(obj['func']);
var msg = evalfunc(elt.value);
var nd_dns = document.getElementById('nd_ra_dns');
if(msg != ""){
this.getResult( this.nd_params_id[3]['error'],'red');
elt.focus();
return;
}
for(var i = 0 ; i < nd_dns.options.length; i++ ){
if(elt.value ==nd_dns.options[i].value){
alert(elt.value+" is already configured");
return;
}
}
var optn = document.createElement("option");
optn.text = elt.value ;
optn.value = elt.value ;
document.getElementById('noradns').style.display = 'none';
nd_dns.style.display = 'inline';
nd_dns.options.add(optn);
elt.value = "";
}
this.DelRAPrefix = function(){
var oList = document.getElementById("nd_ra_prefix");
if (oList.selectedIndex == -1)
return;
var oOption = oList.options[oList.selectedIndex];
oList.removeChild(oOption);
return;
}
this.AddRAPrefix = function(){
var elt = document.getElementById('nd_prefix_val');
var oList = document.getElementById("nd_ra_prefix");
var obj = this.nd_params_id[10];
if(elt.value == ""){
this.getResult( this.nd_params_id[10]['error'],'red');
elt.focus();
return;
}else if(oList.length == 6){
this.getResult( "max RA prefix already configured",'red');
return
}
var evalfunc = eval(obj['func']);
var msg = evalfunc(elt.value);
var nd_prefix = document.getElementById('nd_ra_prefix');
if(msg != ""){
this.getResult( this.nd_params_id[10]['error'],'red');
elt.focus();
return;
}
for(var i = 0 ; i < nd_prefix.options.length; i++ ){
if(elt.value ==nd_prefix.options[i].value){
alert(elt.value+" is already configured");
return;
}
}
var optn = document.createElement("option");
optn.text = elt.value ;
optn.value = elt.value ;
document.getElementById('noraprefix').style.display = 'none';
nd_prefix.style.display = 'inline';
nd_prefix.options.add(optn);
elt.value = "";
}
this.AddIpv6Prefix = function() {
var vm=document.getElementsByName('ipv6prefix')[0];
var ipv6prefixlist = document.getElementById('ipv6glb');
if(ipv6prefixlist.length == 3){
alert("Max IPv6 address limit reached for interface. Please delete an existing IPv6 address and try again");
vm.value="";
return;
}
var prefixlist = document.getElementById('ipv6glb');
var splitipv6 = vm.value.split("/");
var flagipv6 = "Enter a valid IPv6 Address/Prefix-length";
var ip = '';
var format = document.getElementsByName('format')[0];
var nogblipv6= document.getElementById('noglbipv6');
this.getResult("");
if(splitipv6.length == 2){
var prefixval = splitipv6[0];
flagipv6 = (WebUtil.validateIP(prefixval,"v6").length ==0)?"":flagipv6;
var prefixlen = splitipv6[1];
flagipv6 = ((!prefixlen.match(new RegExp(/^[0-9]+$/)) || (prefixlen < 0 || prefixlen > 128)) && flagipv6.length == 0)?"Enter a valid IPv6 Address/Prefix-length":flagipv6;
}
if(flagipv6 !=""){
this.getResult(flagipv6,"red");
vm.focus();
return;
}
for(key in this.ipv6data){
if (key.match("globalprefix")){
if(vm.value ==this.ipv6data[key]){
alert(vm.value+" is already configured");
return;
}
}
}
var optn = document.createElement("option");
ip = (format.checked == true)?vm.value+" [EUI]":vm.value;
optn.text = ip;
optn.value = ip;
nogblipv6.style.display = 'none';
prefixlist.style.display = 'inline';
prefixlist.options.add(optn);
prefixlist.setAttribute('size',prefixlist.length);
vm.value=""
format.checked = false;
}
this.getIpv6Info = function(vlan){
initiprefix = false;
this.oldipv6prefix = [];
this.ipv6data = [];
var prefixcount = 0;
var vlanid = "";
var cmd;
var parser=[];
var dataNode = null;
if (!this.ipv6indataNode) {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show ipv6 interface");
if (xDoc != null)
this.ipv6indataNode = WebUtil.getResult(xDoc);
}
this.ipv6data["VLAN"] = "";
this.ipv6data["linklocaldup"] = "";
this.ipv6data["linklocal"] = "";
this.ipv6data["prefixcount"] = prefixcount +1;
if(this.ipv6indataNode){
for (var i=0 ; i < this.ipv6indataNode.childNodes.length ; i++){
var data = this.ipv6indataNode.childNodes[i].firstChild.nodeValue;
if(data.match(/VLAN[0-9]+/i)){
prefixcount = 0;
vlanid = data.match(/VLAN([0-9]+)/i)[1];
if(vlanid == vlan){
this.ipv6data["VLAN"] = vlanid;
}
} else if( data.match('loopback')){
vlanid = null;
}else {
if((vlanid == this.ipv6data["VLAN"])){
var data_matched;
var address;
var subnet;
if(data_matched = data.match(/(fe[8-9a_bA-B])/)){
this.ipv6data["linklocaldup"]="";
var linkLocal = data;
var linkLocalAddress = linkLocal.split("link-local address is");
this.ipv6data["linklocal"] = WebUtil.trimString(linkLocalAddress[1]);
}else if (subnet = data.match(/([0-9A-Fa-f]{0,4}:){2}[0-9A-Fa-f]{0,4}\/([0-9]+)/)){
if(data.match("DUP"))
this.ipv6data["linklocaldup"] = "[DUP]";
var glbipv6 = WebUtil.trimString(data.split(',')[0]);
this.ipv6data["globalprefix" + ++prefixcount] = WebUtil.trimString( glbipv6+ "/" + subnet[2]);
this.ipv6data["prefixcount"] = prefixcount;
}
}
}
}
if (WebUtil.isError (this.ipv6indataNode))
{
alert ("Error getting Ipv6 details ...");
return;
}
}
cmd = "show vlan status "+ vlan;
parser["mld"] = new Object();
parser["mld"].regexp = "^(MLD) (Snooping|Proxy)*[\ ]*is enabled on this interface";
this.getData(cmd, parser, "");
this.omldsnoop =  parser["mld"].vals && parser["mld"].vals[2]=="Snooping";
this.omldproxy =  parser["mld"].vals && parser["mld"].vals[2]=="Proxy";
cmd = 'show ipv6 ra status vlan '+ vlan;
var nd_ra_parser = [];
nd_ra_parser["nd_ra"] = [];nd_ra_parser["nd_ra_detail1"]=[];nd_ra_parser["nd_ra_detail2"]=[];nd_ra_parser["nd_ra_detail3"]=[];
nd_ra_parser["nd_ra_detailprefix"]=[];nd_ra_parser["nd_ra_detaildns"]=[];
nd_ra_parser["nd_ra"].regexp = new RegExp(/s*IPv6 Router Advertisements are (.*)/);
nd_ra_parser["nd_ra_detail1"].regexp  = new RegExp(/\s*Interval (.*)s, MTU (.*), Life Time (.*)s, Hop Limit (.*)/);
nd_ra_parser['nd_ra_detail2'].regexp = new RegExp(/\s*Preference (.*), Neighbor Reachable Time (.*)ms, Neighbor Retransmit Time (.*)ms/);
nd_ra_parser['nd_ra_detail3'].regexp = new RegExp(/\s*Managed Config Flag (.*), Other Config Flag (.*)/);
nd_ra_parser['nd_ra_detailprefix'].regexp = new RegExp(/^\s*(([0-9A-Fa-f]{0,4}:{0,2})+)\/[0-9]+$/);
nd_ra_parser['nd_ra_detailprefix'].multiple = true
nd_ra_parser['nd_ra_detaildns'].regexp = new RegExp(/^\s*(([0-9A-Fa-f]{0,4}:{0,2})+)$/);
nd_ra_parser['nd_ra_detaildns'].multiple = true;
var nd_ra_info = this.getData(cmd, nd_ra_parser, "");
this.oldnd['nd_ra'] = "";
this.oldnd['nd_reachttime']= "";
this.oldnd['nd_retranstime'] = "";
this.oldnd['nd_ra_dns'] = new Array();
this.oldnd['nd_ra_hop'] = "";
this.oldnd['nd_ra_inter'] = "";
this.oldnd['nd_ra_inter_min'] = "";
this.oldnd['nd_ra_dhcp'] = "";
this.oldnd['nd_ra_dhcp_o'] =  "";
this.oldnd['nd_ra_life'] = "";
this.oldnd['nd_ra_mtu'] = "";
this.oldnd['nd_ra_prefix'] = new Array();
this.oldnd['nd_ra_pref'] = "";
if((nd_ra_info["nd_ra"].vals && nd_ra_info['nd_ra_detail2'].vals)){
var	temp_nd_ra_detail1 = [];
temp_nd_ra_detail1["nd_ra_detail1"] = [];
temp_nd_ra_detail1["nd_ra_detail1"] = nd_ra_info["nd_ra_detail1"];
if( nd_ra_info["nd_ra_detail1"].vals == undefined){
temp_nd_ra_detail1["nd_ra_detail1"].regexp  = new RegExp(/\s*Interval (.*)s, MTU (.*), Life Time (.*)\(Not a default router\), Hop Limit (.*)/);
this.getData(cmd, temp_nd_ra_detail1, "");
}
var raInterval = temp_nd_ra_detail1["nd_ra_detail1"].vals[1].split('-');
this.oldnd['nd_ra'] = (nd_ra_info["nd_ra"].vals[1] == 'enabled')?'checked':"";
this.oldnd['nd_reachttime']= nd_ra_info['nd_ra_detail2'].vals[2];
this.oldnd['nd_retranstime'] = nd_ra_info['nd_ra_detail2'].vals[3];
this.oldnd['nd_ra_hop'] = temp_nd_ra_detail1["nd_ra_detail1"].vals[4];
this.oldnd['nd_ra_inter'] = raInterval[1];
this.oldnd['nd_ra_inter_min'] = raInterval[0];
this.oldnd['nd_ra_dhcp'] = (nd_ra_info['nd_ra_detail3'].vals[1] == 'set')?'checked' : "";
this.oldnd['nd_ra_dhcp_o'] = (WebUtil.trimString(nd_ra_info['nd_ra_detail3'].vals[2]) == 'set')?'checked' : "";
this.oldnd['nd_ra_life'] = temp_nd_ra_detail1["nd_ra_detail1"].vals[3];
this.oldnd['nd_ra_mtu'] = (temp_nd_ra_detail1["nd_ra_detail1"].vals[2] == 'not set')?"":temp_nd_ra_detail1["nd_ra_detail1"].vals[2];
this.oldnd['nd_ra_prefix'] = new Array() ;
this.oldnd['nd_ra_dns'] = new Array();
this.oldnd['nd_ra_pref'] = nd_ra_info['nd_ra_detail2'].vals[1];
var dns = (nd_ra_info['nd_ra_detaildns'].vals)?nd_ra_info['nd_ra_detaildns'].vals:[];
var prefix = (nd_ra_info['nd_ra_detailprefix'].vals)?nd_ra_info['nd_ra_detailprefix'].vals:[];
for (var i=0; i <dns.length;i++ ){
this.oldnd['nd_ra_dns'].push(WebUtil.trimString(dns[i][0]));
}
for (var i=0; i <prefix.length;i++ ){
this.oldnd['nd_ra_prefix'].push(WebUtil.trimString(prefix[i][0]));
}
}
}
this.getSessionAccessLists = function(sessionAcl) {
var acls=new Array();
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)){
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show session-access-list");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting access list entries ...");
return;
}
for(n=0;n<dataNode.childNodes.length;n++) {
if(dataNode.childNodes[n].hasChildNodes()) {
var d_aclname = JsspCore.trim(dataNode.childNodes[n].firstChild.nodeValue);
if(d_aclname.length > 0)
acls[acls.length]=d_aclname;
}
}
}
return acls;
}
this.getRoutAccessLists = function(sessionAcl) {
var acls=new Array();
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)){
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +"?show route-access-list");
var dataNode = null;
if (xDoc != null)
dataNode =  WebUtil.parseCliTable(xDoc);
var len = dataNode[0].rows.length;
for (var i = 0;i<len;i++) {
if(dataNode[0].rows[i][0]) {
acls[acls.length]=JsspCore.trim(dataNode[0].rows[i][0]);
}
}
}
return acls;
}
this.getSelectedPorts = function(portlist) {
portselection.prevselect.length = 0;
this.getPortSelectionDialog();
this.portlist1 = new Array();
this.portlist2 = new Array();
for(var f=0; f <portlist.length;f++)
{
var sport=portlist[f];
var sport1 = sport;
if(sport.search("FE") != -1)
sport = sport.substr("FE".length,sport.length);
else if (sport.search("GE") != -1)
sport = sport.substr("GE".length,sport.length);
else if (sport.search("XG") != -1)
sport = sport.substr("XG".length,sport.length);
var m = portselection.get_smp(sport);
var cardnum = m[0], module = m[1], portnum = m[2];
for(var b =0;b < portselection.vslots1.length;b++)
{
if(cardnum == portselection.vslots1[b])
{
this.portlist1[this.portlist1.length] = sport1;
this.portlist2[this.portlist2.length] = sport;
}
}
}
portselection.fromVlanConf(this.portlist1);
}
this.getDHCPCommands =  function(vlancommand,commands){
var dhcpPool = document.getElementsByName("dhcpPool")[0].value;
if(dhcpPool != this.odhcppool){
if(dhcpPool == "none")
commands[commands.length] = vlancommand +" no ipv6 dhcp server";
else
commands[commands.length] = vlancommand +" ipv6 dhcp server \""+dhcpPool+"\"";
}
}
this.getMLDCommands = function(vlancommand,commands){
var snoopcb = document.getElementsByName("mldsnoopcb")[0];
var proxycb = document.getElementsByName("mldproxycb")[0];
var proxyport = document.getElementsByName("mldproxyport")[0].value;
var portChannelId = document.getElementsByName("mldportChannelId")[0].value;
var proxyRadio = document.getElementsByName("mldproxyRadio");
if(!snoopcb.checked && !proxycb.checked){
if (this.omldsnoop) commands[commands.length] = vlancommand +" no ipv6 mld snooping";
if (this.omldproxy) commands[commands.length] = vlancommand +" no ipv6 mld proxy";
}else if (snoopcb.checked) {
if (this.omldproxy) commands[commands.length] = vlancommand +" no ipv6 mld proxy";
if (!this.omldsnoop) commands[commands.length] = vlancommand +" ipv6 mld snooping";
} else if (proxycb.checked){
if (this.omldsnoop) commands[commands.length] = vlancommand +" no ipv6 mld snooping";
if(proxyRadio[0].checked) {
if( this.omldport != proxyport.toLowerCase()) {
commands[commands.length] = vlancommand +" ipv6 mld proxy " + proxyport;
}
} else {
if( this.omldport != "port-channel " + portChannelId) {
commands[commands.length] = vlancommand +" ipv6 mld proxy port-channel " + portChannelId;
}
}
}
}
this.getOspfCommands = function(vlancommand, commands) {
var ospf_enable = document.getElementById('ospf_enable');
var ospf_key = document.getElementById('ospf_key');
var ospf_keyid = document.getElementById('ospf_keyid');
var ospf_cost = document.getElementById('ospf_cost');
var ospf_dead = document.getElementById('ospf_dead');
var ospf_hello = document.getElementById('ospf_hello');
var ospf_prio = document.getElementById('ospf_prio');
var ospf_retransmit = document.getElementById('ospf_retransmit');
var ospf_transmitdelay = document.getElementById('ospf_transmitdelay');
var ospf_chk_auth = document.getElementById('ospf_chk_auth');
var ospf_area = document.getElementById('ospf_area');
if(this.oldospfinfo.enabled != ospf_enable.checked) {
if(ospf_enable.checked) {
commands[commands.length] = vlancommand + " ip ospf";
} else {
commands[commands.length] = vlancommand + " no ip ospf";
commands[commands.length] = vlancommand + " no ip ospf area";
}
}
if(ospf_chk_auth.checked != this.oldospfinfo.auth_enabled){
if(ospf_chk_auth.checked) {
commands[commands.length] = vlancommand + " ip ospf authentication message-digest";
commands[commands.length] = vlancommand + " ip ospf message-digest-key "+ ospf_keyid.value+" " + ospf_key.value;
}else{
commands[commands.length] = vlancommand + " no ip ospf authentication";
commands[commands.length] = vlancommand + " no ip ospf message-digest-key \"" + ospf_keyid.value +"\"";
}
}
if(this.oldospfinfo.ospf_key != WebUtil.trimString(ospf_key.value) || this.oldospfinfo.ospf_keyid != WebUtil.trimString(ospf_keyid.value)) {
commands[commands.length] = vlancommand + " ip ospf message-digest-key "+ ospf_keyid.value+ " \"" + ospf_key.value + "\"";
}
if(this.oldospfinfo.ospf_area != WebUtil.trimString(ospf_area.value)) {
commands[commands.length] = vlancommand + " ip ospf area " + ospf_area.value;
}
if(this.oldospfinfo.ospf_cost != WebUtil.trimString(ospf_cost.value)) {
commands[commands.length] = vlancommand + " ip ospf cost " + ospf_cost.value;
}
if(this.oldospfinfo.ospf_dead != WebUtil.trimString(ospf_dead.value)) {
commands[commands.length] = vlancommand + " ip ospf dead-interval " + ospf_dead.value;
}
if(this.oldospfinfo.ospf_hello != WebUtil.trimString(ospf_hello.value)) {
commands[commands.length] = vlancommand + " ip ospf hello-interval " + ospf_hello.value;
}
if(this.oldospfinfo.ospf_prio != WebUtil.trimString(ospf_prio.value)) {
commands[commands.length] = vlancommand + " ip ospf priority " + ospf_prio.value;
}
if(this.oldospfinfo.ospf_retransmit != WebUtil.trimString(ospf_retransmit.value)) {
commands[commands.length] = vlancommand + " ip ospf retransmit-interval " + ospf_retransmit.value;
}
if(this.oldospfinfo.ospf_transmitdelay != WebUtil.trimString(ospf_transmitdelay.value)) {
commands[commands.length] = vlancommand + " ip ospf transmit-delay " + ospf_transmitdelay.value;
}
}
this.validateSptOptions = function () {
this.vlanid = "";
this.vlanForwardTime = "";
this.vlanHelloTime = "";
this.vlanMaxAge = "";
this.vlanPriority = "";
if(this.editingSptParam){
if (document.getElementsByName("spt-vlan").length > 0)
this.vlanid = document.getElementsByName("spt-vlan")[0].value;
this.vlanForwardTime = document.getElementsByName("vlan-forward-time")[0];
this.vlanHelloTime = document.getElementsByName("vlan-hello-time")[0];
this.vlanMaxAge = document.getElementsByName("vlan-max-age")[0];
this.vlanPriority = document.getElementsByName("vlan-priority")[0];
}
this.isValuesCorrect = true;
if (this.sptMode != "rapid" && this.editingSptParam) {
if(this.vlanid == "" && this.sptMode == "rapid-pvst") {
alert("Please enter VLAN value");
document.getElementsByName("spt-vlan")[0].select();
this.isValuesCorrect = false;
return this.isValuesCorrect;
} else {
if(this.vlanid.match(new RegExp("-")) || this.vlanid.match(new RegExp(","))) {
if (!this.checkVlanStr(this.vlanid)) {
alert("Invalid VLAN Range format");
document.getElementsByName("spt-vlan")[0].select();
this.isValuesCorrect = false;
return this.isValuesCorrect;
}
} else {
if((isNaN(this.vlanid)) || (parseInt(this.vlanid) < 1 || parseInt(this.vlanid) > 4094)) {
alert("Invalid VLAN Range format");
document.getElementsByName("spt-vlan")[0].select();
this.isValuesCorrect = false;
return this.isValuesCorrect;
}
}
}
}
if(this.vlanForwardTime.value) {
if((isNaN(this.vlanForwardTime.value)) || (this.vlanForwardTime.value < 4 || this.vlanForwardTime.value > 30)) {
alert("Invalid forward time, Range (4-30)");
this.vlanForwardTime.select();
this.isValuesCorrect = false;
return this.isValuesCorrect;
}
}
if(this.vlanHelloTime.value) {
if((isNaN(this.vlanHelloTime.value)) || (this.vlanHelloTime.value < 1 || this.vlanHelloTime.value > 10)) {
alert("Invalid hello time, Range (1-10)");
this.vlanHelloTime.select();
this.isValuesCorrect = false;
return this.isValuesCorrect;
}
}
if(this.vlanMaxAge.value) {
if((isNaN(this.vlanMaxAge.value)) || (this.vlanMaxAge.value < 6 || this.vlanMaxAge.value > 40)) {
alert("Invalid max age, Range (6-40)");
this.vlanMaxAge.select();
this.isValuesCorrect = false;
return this.isValuesCorrect;
}
}
if(this.vlanPriority.value) {
if((isNaN(this.vlanPriority.value)) || (this.vlanPriority.value < 0 || this.vlanPriority.value > 65535)) {
alert("Invalid priority, Range (0-65535)");
this.vlanPriority.select();
this.isValuesCorrect = false;
return this.isValuesCorrect;
}
}
}
this.sptStoreCommands = function() {
var commands = new Array ();
vlanselection.validateSptOptions();
if(this.isValuesCorrect) {
commands = vlanselection.SpanningTreeVlan(this.vlanid);
if(commands) {
this.viewcommandlist = new Array();
for(var g=0; g<commands.length;g++)
this.viewcommandlist[this.viewcommandlist.length]=commands[g];
}
}
}
this.storeCommands = function() {
var commands = new Array ();
var commands1 = new Array();
var prevselect = new Array();
var prevselect1 = new Array();
if( this.vMode == "ipi" ) {
var vlanid = document.getElementsByName('vlanidtext1')[0].value;
var vprio = document.getElementsByName('vlanPrioText')[0];
var vlanRadioGroup = document.getElementsByName('vlanRadioGroup');
var vlanRadioIndex = this.getRadioIndex(vlanRadioGroup);
var servicename = document.getElementsByName('servicenametext1')[0];
var username = document.getElementsByName('usernametext1')[0];
var password = document.getElementsByName('passwordtext1')[0];
var confirmpassword = document.getElementsByName('confirmpasswordtext1')[0];
var ipaddress = document.getElementsByName('ipaddresstext1')[0].value ;
var mask = document.getElementsByName('netmasktext1')[0].value ;
var ipver = document.getElementById('ipprotocol').value;
var ipv6linklocal = document.getElementsByName('ipv6linklocal')[0].value ;
var ipv6prefixlist = document.getElementById('ipv6glb');
} else {
var vlanid = null;
if (this.isModelOk) {
var portOpt = document.getElementsByName("portOptions");
var portChId = document.getElementsByName("portChannelId")[0];
if (portOpt[0].checked && this.assocType == "port-channel") {
this.portlist2 = new Array();
}
}
if (document.getElementsByName('vlanidtext1')[0] == null) {
vlanid = this.vlanId;
} else {
vlanid = document.getElementsByName('vlanidtext1')[0].value;
var execCommand = "?show vlan";
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + execCommand);
var dataNode = xDoc != null ? WebUtil.getResult (xDoc) : null;
if (WebUtil.isError (dataNode)) {
alert ("Error getting VLANs.");
return;
}
for (var tableNode = dataNode.childNodes[0], n = 1; n < tableNode.childNodes.length; n++) {
if (vlanid == JsspCore.trim(tableNode.childNodes[n].childNodes[0].firstChild.nodeValue)) {
alert("VLAN '" + vlanid + "' already exist.");
document.getElementsByName('vlanidtext1')[0].select();
document.body.style.cursor = "auto";
return;
}
}
}
if (this.portlist2 == "") {
prevselect = portselection.prevselect;
} else {
for (var g = 0; g < portselection.prevselect.length; g++) {
var isThere = true;
for (var h = 0; h < this.portlist2.length; h++) {
if (this.portlist2[h] == portselection.prevselect[g]) {
isThere = false;
break;
}
}
if (isThere) {
prevselect[prevselect.length] = portselection.prevselect[g];
}
}
for (var d = 0; d < this.portlist2.length; d++) {
var isThere = true;
for (var f = 0; f < portselection.prevselect.length; f++) {
if (this.portlist2[d] == portselection.prevselect[f]) {
isThere = false;
break;
}
}
if (isThere) {
prevselect1[prevselect1.length] = this.portlist2[d];
}
}
}
}
if (vlanid == "" || isNaN(vlanid) || parseInt(vlanid) < 0 || parseInt(vlanid) > 4094) {
alert("Please enter valid VLAN ID");
return;
}
var hospmode = document.getElementsByName('hospmode')[0];
var wiredAuthProf = document.getElementsByName("wired_auth_prof")[0];
if (this.fromAdd) {
commands[commands.length] = "vlan " + vlanid;
if (hospmode && hospmode.checked) {
commands[commands.length - 1] += " public-access";
}
if (wiredAuthProf && wiredAuthProf.value != "") {
commands[commands.length] = "vlan " + vlanid + " wired aaa-profile \"" + wiredAuthProf.value + "\"";
}
} else {
if (hospmode && this.vObj.hospmode != hospmode.checked) {
commands[commands.length] = (hospmode.checked ? "vlan " : "no vlan ") + vlanid + " public-access";
}
if (wiredAuthProf && this.vObj.wiredAuthProf != wiredAuthProf.value) {
if (wiredAuthProf.value == "") {
commands[commands.length] = "no vlan " + vlanid + " wired aaa-profile";
} else {
commands[commands.length] = "vlan " + vlanid + " wired aaa-profile \"" + wiredAuthProf.value + "\"";
}
}
var option82 = document.getElementsByName("option82")[0];
if (option82 && (this.option_82 != option82.checked)) {
if (option82.checked) {
commands[commands.length] = "vlan " + vlanid + " option-82 ";
} else {
commands[commands.length] = "no vlan " + vlanid + " option-82 ";
}
}
}
var vlancommand = "interface vlan " + vlanid;
if (vprio && vlanPrio != -1 && vlanPrio != vprio.value) {
if (vprio.value <= 0 || vprio.value > 255) {
alert("Priority should be between 1 and 255.");
vprio.select();
}
commands[commands.length] = "uplink wired vlan " + vlanid + " priority " + vprio.value;
}
if (this.vMode == "ipi") {
if(ipver == 'ipv4') {
if (vlanRadioIndex == 2) {
if (ipAddrType.ipPPPoE) {
commands[commands.length] = vlancommand + " " + "no ip pppoe-username";
commands[commands.length] = vlancommand + " " + "no ip pppoe-password";
commands[commands.length] = vlancommand + " " + "no ip pppoe-service-name";
}
if (ipaddress != "" && mask != "" && (ipaddress != this.vObj.ipAddr || mask != this.vObj.netmask)) {
commands[commands.length] = vlancommand + " ip address " + ipaddress + " " + mask;
}
if (ipaddress == "" && mask == "") {
if ((this.oldipaddr != "" && this.oldmask != "") || this.radDhcpClient == true ) {
commands[commands.length] = "no ip address";
}
}
} else if (vlanRadioIndex == 1) {
if (ipAddrType.ipStatic) {
commands[commands.length] = vlancommand + " " + "no ip address";
}
if (username.value == "") {
alert("Username can not be empty.");
username.select();
return;
} else if (password.value == "") {
alert("Password can not be empty.");
password.select();
return;
} else if (WebUtil.checkInvalidPasswd(password)) {
return;
} else if (confirmpassword.value == "") {
alert("Confirm password can not be empty.");
confirmpassword.select();
return;
} else if (password.value != confirmpassword.value) {
alert("Passwords do not match.");
password.select();
return;
}
commands[commands.length] = "ip address pppoe";
if(servicename.value != "") {
if(this.pppoeInfo.length <= 0 || vlanIndex == -1 || servicename.value != this.pppoeInfo[vlanIndex]['servicename']) {
commands[commands.length] = vlancommand + " " + "ip pppoe-service-name " + servicename.value;
}
} else {
if(this.pppoeInfo.length > 0 && vlanIndex != -1 && this.pppoeInfo[vlanIndex]['servicename'] != "") {
commands[commands.length] = vlancommand + " " + "no ip pppoe-service-name";
}
}
if(this.pppoeInfo.length <= 0 || vlanIndex == -1  || username.value != this.pppoeInfo[vlanIndex]['username'])
commands[commands.length] = vlancommand + " " + "ip pppoe-username " + username.value;
if(this.pppoeInfo.length <= 0 || vlanIndex == -1  || password.value != this.pppoeInfo[vlanIndex]['password'] ) {
var maskPasswd = "";
for (var passIndex = 0; passIndex < password.value.length; passIndex++) {
maskPasswd += "*";
}
commands[commands.length] = vlancommand + " " + "ip pppoe-password " + maskPasswd;
}
}
else if (vlanRadioIndex == 0) {
if (ipAddrType.ipPPPoE) {
commands[commands.length] = vlancommand + " " + "no ip pppoe-username";
commands[commands.length] = vlancommand + " " + "no ip pppoe-password";
commands[commands.length] = vlancommand + " " + "no ip pppoe-service-name";
} else if (ipAddrType.ipStatic) {
commands[commands.length] = vlancommand + " " + "no ip address";
}
var clientId = document.getElementsByName("client_id")[0];
if (clientId.checked) {
var strAsciival = JsspCore.trim(document.getElementsByName("client_id_ascii_val")[0].value);
if (null != strAsciival) {
commands[commands.length] = vlancommand + " ip address dhcp-client client-id " + strAsciival;
}
else {
commands[commands.length] = vlancommand + " ip address dhcp-client client-id"
}
} else {
commands[commands.length] = vlancommand + " ip address dhcp-client";
}
}
var addhelper = new Array();
var removehelper = new Array();
for (var k = 0; k < this.helperaddr.length; k++) {
var flag = 0;
for (var j = 0; j < this.newhelperaddr.length; j++) {
if(this.helperaddr[k] == this.newhelperaddr[j])
flag = 1;
}
if (flag == 0) {
addhelper[addhelper.length] = this.helperaddr[k];
}
}
for (var k = 0; k < this.newhelperaddr.length; k++) {
var flag = 0;
for (var j = 0; j < this.helperaddr.length; j++) {
if (this.newhelperaddr[k] == this.helperaddr[j]) {
flag = 1;
}
}
if (flag == 0) {
removehelper[removehelper.length] = this.newhelperaddr[k];
}
}
if (vlanRadioIndex == 2) {
for (var i = 0; i < addhelper.length; i++) {
commands[commands.length] = "ip helper-address " + addhelper[i];
}
for (var i = 0; i < removehelper.length; i++) {
commands[commands.length] = "no ip helper-address " + removehelper[i];
}
}
var srcnatcb = document.getElementsByName("srcnatcb")[0];
if (srcnatcb != null && srcnatcb.checked != this.osrcnat){
if (srcnatcb.checked) {
commands[commands.length] = vlancommand + " ip nat inside";
} else {
commands[commands.length] = vlancommand + " no ip nat inside";
}
}
var srcnatoutsidecb = document.getElementsByName("srcnatcb")[1];
if (srcnatoutsidecb != null && srcnatoutsidecb.checked != this.onatoutside){
if (srcnatoutsidecb.checked) {
commands[commands.length] = vlancommand + " ip nat outside";
} else {
commands[commands.length] = vlancommand + " no ip nat outside";
}
}
var proxyArpcb = document.getElementsByName("proxyArpcb")[0];
if (proxyArpcb != null && proxyArpcb.checked != this.oProxyArp){
if (proxyArpcb.checked) {
commands[commands.length] = vlancommand + " ip local-proxy-arp";
} else {
commands[commands.length] = vlancommand + " no ip local-proxy-arp";
}
}
var snoopcb = document.getElementById("snoopcb");
var proxycb = document.getElementById("proxycb");
var proxyport = document.getElementsByName("proxyport")[0].value;
var portChannelId = document.getElementsByName("portChannelId")[0].value;
var proxyRadio = document.getElementsByName("proxyRadio");
if (this.oigmp == "undefined" || this.oigmp == undefined) {
this.oigmp = false;
}
if(this.igmpEnable){
if(this.igmpEnable && (!snoopcb.checked) && (!proxycb.checked)){
alert("Please enable IGMP Proxy or IGMP Snooping");
return;
}
if (snoopcb!=null && snoopcb.checked!=this.osnoop || proxycb!=null && proxycb.checked!=this.oproxy || this.oigmpport != proxyport.toLowerCase()) {
if (!snoopcb.checked && !proxycb.checked) {
if (this.osnoop) commands[commands.length] = vlancommand +" no ip igmp proxy";
if (this.oproxy) commands[commands.length] = vlancommand +" no ip igmp snooping";
} else if (snoopcb.checked) {
if (this.oproxy) commands[commands.length] = vlancommand +" no ip igmp proxy";
if (!this.osnoop) commands[commands.length] = vlancommand +" ip igmp snooping";
} else if (proxycb.checked){
if (this.osnoop) commands[commands.length] = vlancommand +" no ip igmp snooping";
if(proxyRadio[0].checked) {
if( this.oigmpport != proxyport.toLowerCase()) {
commands[commands.length] = vlancommand +" ip igmp proxy " + proxyport;
}
} else {
if( this.oigmpport != "port-channel " + portChannelId) {
commands[commands.length] = vlancommand +" ip igmp proxy port-channel " + portChannelId;
}
}
}
}
} else{
if (this.oproxy) commands[commands.length] = vlancommand +" no ip igmp proxy";
if (this.osnoop) commands[commands.length] = vlancommand +" no ip igmp snooping";
}
this.getOspfCommands(vlancommand, commands);
var iroutecb = document.getElementsByName("iroutecb")[0];
if (iroutecb != null && iroutecb.checked != this.oiroute) {
if (iroutecb.checked) {
commands[commands.length] = "  ip routing";
} else {
commands[commands.length] = "  no ip routing";
}
}
}
else {
for(var i = 0 ; i < this.nd_params_name.length; i++){
var eltobj= document.getElementsByName(this.nd_params_name[i]['name']);
var obj = this.nd_params_name[i];
for (var k= 0 ; k < eltobj.length ; k++){
var param_val = ""
if(eltobj[k].checked && eltobj[k].value != this.oldnd[this.nd_params_name[i]['name']]){
param_val = eltobj[k].value
commands[commands.length] = vlancommand + " " + obj['cli'] + " " + param_val;
}
}
}
for (var i = 0; i < this.nd_params_id.length; i++){
var obj =this.nd_params_id[i];
var flag = true;
var param_val = '';
var cli = '';
var eltobj= document.getElementById(this.nd_params_id[i]['id']);
if(!eltobj || eltobj.disabled == true)
continue;
if(this.nd_params_id[i].sub){
var subParamelt = document.getElementById(this.nd_params_id[i].sub.id);
var subParam = subParamelt.value;
if(!subParamelt || subParamelt.disabled == true)
continue;
} else
var subParam = "";
switch (obj['type'])
{
case 'list':
for (var k=0 ; k < this.oldnd[this.nd_params_id[i]['id']].length ; k++){
var found = false;
for (var j=0 ; j < eltobj.length; j++){
if(eltobj[j].value == this.oldnd[this.nd_params_id[i]['id']][k]){
found = true
break;
}else
found = false
}
if (found == false){
commands[commands.length] = vlancommand + " no " + obj['cli'] + " " +  this.oldnd[this.nd_params_id[i]['id']][k];
}
}
for (var k=0 ; k < eltobj.length ; k++){
var found = false;
for (var j=0 ; j < this.oldnd[this.nd_params_id[i]['id']].length; j++){
if(eltobj[k].value == this.oldnd[this.nd_params_id[i]['id']][j]){
found = true
break;
}else
found = false
}
if (found == false){
commands[commands.length] = vlancommand + " " + obj['cli'] + " " + eltobj[k].value;
}
}
break;
case 'text':
if(eltobj.value == this.oldnd[this.nd_params_id[i].id]) {
if (this.nd_params_id[i].sub){
if (subParam == this.oldnd[this.nd_params_id[i].sub.id])
continue;
} else
continue;
}
if (this.nd_params_id[i].sub && (subParam != this.oldnd[this.nd_params_id[i].sub.id]))
{
var range = this.nd_params_id[i].sub['validate'].split('-');
if(this.nd_params_id[i].sub['validate'] == 'func'){
if(subParam == "")
continue;
var evalfunc = eval(this.nd_params_id[i].sub['func']);
var msg = evalfunc(subParam);
if(msg != ""){
this.getResult( this.nd_params_id[i].sub['error'],'red');
document.getElementById(this.nd_params_id[i].sub.id).focus();
return;
}
}else if (range){
if((subParam > parseInt(range[1]) || subParam < parseInt(range[0])) && subParam != "")
flag = false;
else if (subParam.match(new RegExp(/^[0-9]+$/)) == null && subParam != "")
flag = false;
if (flag == false){
this.getResult( this.nd_params_id[i].sub['error'],'red');
document.getElementById(this.nd_params_id[i].sub.id).focus();
return;
}
}
}
var range = obj['validate'].split('-');
if(obj['validate'] == 'func'){
if(eltobj.value == "")
continue;
var evalfunc = eval(obj['func']);
var msg = evalfunc(eltobj.value);
if(msg != ""){
this.getResult( this.nd_params_id[i]['error'],'red');
eltobj.focus();
return;
}
}else if (range){
if((eltobj.value > parseInt(range[1]) || eltobj.value < parseInt(range[0])) && eltobj.value != "")
flag = false;
else if (eltobj.value.match(new RegExp(/^[0-9]+$/)) == null && eltobj.value != "")
flag = false;
if (flag == false){
this.getResult( this.nd_params_id[i]['error'],'red');
eltobj.focus();
return;
}
}
param_val = eltobj.value;
cli =  (eltobj.value != "")?  obj['cli']: ' no ' + obj['cli'];
if(this.nd_params_id[i].sub && subParam != this.oldnd[this.nd_params_id[i].sub.id]) {
commands[commands.length] = vlancommand + " " + cli + " " + param_val + " " + subParam;
} else
commands[commands.length] = vlancommand + " " + cli + " " + param_val;
break;
case 'checkbox':
var oldCheckBoxValue=this.oldnd[this.nd_params_id[i]['id']]=="checked"?true:false;
if(oldCheckBoxValue!=eltobj.checked){
cli = (eltobj.checked == true)?  obj['cli']: ' no ' + obj['cli'];
commands[commands.length] = vlancommand + " " + cli + " " + param_val;
}
break;
}
}
if (ipv6linklocal !="" && this.ipv6data['linklocal'] != ipv6linklocal){
commands[commands.length] = vlancommand+" "+"ipv6 address "+ipv6linklocal+" "+ "link-local";
}
for(var ipnum =0 ; ipnum < this.oldipv6prefix.length ; ipnum++){
var val = WebUtil.trimString(this.oldipv6prefix[ipnum].split('[EUI]')[0]);
var foundip = false;
for(var ip =0 ; ip < ipv6prefixlist.length ; ip++){
foundip = false;
var v6val = ipv6prefixlist[ip].value.split(" ");
if(v6val[0] == val){
foundip = true;
break;
}
}
if(foundip == false)
commands[commands.length] = vlancommand+" "+"no ipv6 address "+val;
}
for(var ipnum =0 ; ipnum < ipv6prefixlist.length ; ipnum++){
var v6val = ipv6prefixlist[ipnum].value.split(" ");
var foundip = false;
for(var ip =0 ; ip < this.oldipv6prefix.length ; ip++){
foundip = false;
var val = WebUtil.trimString(this.oldipv6prefix[ip].split('[EUI]')[0]);
if(v6val[0] == val){
foundip = true;
break;
}
}
if(foundip == false){
if(v6val[1] && v6val[1] == "[EUI]")
commands[commands.length] = vlancommand+" "+"ipv6 address "+v6val[0]+" "+"eui-64";
else
commands[commands.length] = vlancommand+" "+"ipv6 address "+ipv6prefixlist[ipnum].value;
}
}
this.getDHCPCommands(vlancommand,commands);
this.getMLDCommands(vlancommand,commands);
}
var option_82_intf = document.getElementsByName("option_82_intf")[0];
if(this.option_82_intf != option_82_intf.checked){
if(option_82_intf.checked == false) {
commands[commands.length] = vlancommand + " no option-82 ";
} else {
commands[commands.length] = vlancommand + " option-82 ";
}
}
var mtu = document.getElementsByName("mtu")[0].value;
if(isNaN(mtu) || mtu < 1280 || mtu >1500){
alert("Range of MTU is 1280 - 1500 bytes.");
document.getElementsByName("mtu")[0].select();
return;
}
else if(mtu != this.mtu)
commands[commands.length] = vlancommand + " mtu " + mtu;
var suppressArpcb = document.getElementsByName("suppressArpcb")[0];
if (suppressArpcb != null && suppressArpcb.checked != this.oSuppressArp){
if (suppressArpcb.checked) {
commands[commands.length] = vlancommand + " suppress-arp";
} else {
commands[commands.length] = vlancommand + " no suppress-arp";
}
}
var bcmccb = document.getElementsByName("bcmccb")[0];
if (bcmccb != null && bcmccb.checked != this.obcmc) {
if (bcmccb.checked) {
commands[commands.length] = vlancommand + " bcmc-optimization";
} else {
commands[commands.length] = vlancommand + " no bcmc-optimization";
}
}
var bwContractList = document.getElementsByName("bwContractList")[0];
var bwContract = (this.obandwidthcontracts == "none") ? this.obandwidthcontracts :this.obandwidthcontracts[1] ;
if (bwContractList != null && bwContractList.value != bwContract) {
if (bwContractList.value!= "none") {
commands[commands.length] =vlancommand+" bandwidth-contract \""+bwContractList.value+"\"";
} else {
commands[commands.length] = vlancommand + " no bandwidth-contract";
}
}
var accessGroupTxtVal = document.getElementById("accessGroupTxt").value;
if (accessGroupTxtVal != "" && this.oaccessgroup != accessGroupTxtVal) {
commands[commands.length] =vlancommand+"  ip access-group \""+accessGroupTxtVal+"\"" +" in";
} else if(accessGroupTxtVal == ""){
if (this.oaccessgroup != "") {
commands[commands.length] = vlancommand + " no ip access-group \""+this.oaccessgroup+"\"" +" in";
}
}
if (commands.length>0) {
vlancmd = new Array(vlancommand);
commands = vlancmd.concat(commands);
}
} else {
var portOpt = document.getElementsByName("portOptions");
var portChId = document.getElementsByName("portChannelId")[0];
if(portOpt.length == 0 || portOpt[0].checked) {
if(this.assocType == "port-channel") {
commands1[commands1.length] = "interface port-channel "+portChId.options[portChId.selectedIndex].value;
if(this.pchObj.pchTrunk) {
commands1[commands1.length] = "switchport trunk allowed vlan remove "+vlanid;
} else {
commands1[commands1.length] = "no switchport access vlan";
}
}
for(var k=0;k<prevselect.length;k++)
{
var port = prevselect[k];
var slot = port.substring(0,1);
var xDoc1 ="";
var slotnum = parseInt(slot);
if(portselection.xDocsps1 && portselection.xDocsps1[slotnum])
{
xDoc1 = portselection.xDocsps1[slotnum];
}
else
xDoc1 = portselection.xDocsps
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
return;
}
var tabNode = dataNode1.childNodes[0];
var pmode ="";
var ptype ="";
var porttype="";
for (var i = 1; i < tabNode.childNodes.length; i++)
{
var pt = tabNode.childNodes[i].childNodes[0].firstChild.nodeValue;
if(port == pt)
{
ptype = tabNode.childNodes[i].childNodes[1].firstChild.nodeValue;
pmode = tabNode.childNodes[i].childNodes[7].firstChild.nodeValue;
break;
}
}
if(ptype == "FE")
porttype = "fastethernet";
else
porttype = "gigabitethernet";
var portcommand = "interface "+porttype+" "+port;
commands1[commands1.length] = portcommand;
if(pmode == "Access")
commands1[commands1.length] = "switchport access vlan "+vlanid;
if(pmode == "Trunk")
commands1[commands1.length] = "switchport trunk allowed vlan add "+vlanid;
}
for(var l=0;l<prevselect1.length;l++)
{
var port = prevselect1[l];
var slot = port.substring(0,1);
var xDoc1 ="";
var slotnum = parseInt(slot);
if(portselection.xDocsps1 && portselection.xDocsps1[slotnum])
{
xDoc1 = portselection.xDocsps1[slotnum];
}
else
xDoc1 = portselection.xDocsps;
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
return;
}
var tabNode = dataNode1.childNodes[0];
var pmode ="";
var ptype ="";
var porttype="";
for (var i = 1; i < tabNode.childNodes.length; i++)
{
var pt = tabNode.childNodes[i].childNodes[0].firstChild.nodeValue;
if(port == pt)
{
ptype = tabNode.childNodes[i].childNodes[1].firstChild.nodeValue;
pmode = tabNode.childNodes[i].childNodes[7].firstChild.nodeValue;
break;
}
}
if(ptype == "FE")
porttype = "fastethernet";
else
porttype = "gigabitethernet";
var portcommand = "interface "+porttype+" "+port;
commands1[commands1.length] = portcommand;
if(pmode == "Access")
{
if(porttype =="gigabitethernet")
commands1[commands1.length] = "no switchport access vlan";
else
commands1[commands1.length] = "no switchport access vlan";
}
if(pmode == "Trunk")
commands1[commands1.length] = "switchport trunk allowed vlan remove "+vlanid;
}
} else {
var newPchId = portChId.options[portChId.selectedIndex].value;
commands1[commands1.length] = "interface port-channel "+portChId.options[portChId.selectedIndex].value;
commands1[commands1.length] = "swichport access vlan "+vlanid;
}
}
this.viewcommandlist = new Array();
for (var g = 0; g < commands.length; g++) {
this.viewcommandlist[this.viewcommandlist.length] = commands[g];
} for (var h = 0; h < commands1.length; h++) {
this.viewcommandlist[this.viewcommandlist.length] = commands1[h];
}
}
this.ShowSpanningTree = function(mode, sptVlanIdInst) {
var tableHTML = "";
var VLANIdInst = "";
var sptVlanArray = new Array();
var vlanIdInst = "";
var helloTime = "";
var maxAge = "";
var forwardDelay =""
var priority = ""
var string = "";
var attribute = "";
var execCommand = "?show spanning-tree" + ((sptVlanIdInst && sptVlanIdInst != "global" && sptVlanIdInst != "new") ? (" vlan " + sptVlanIdInst) : "");
var xDocsvs = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDocsvs != null) {
dataNode = WebUtil.getResult (xDocsvs);
}
this.sptMode = this.oldsptMode = (dataNode.childNodes.length > 7) ? "rapid-pvst" : "rapid"
if (WebUtil.isError (dataNode)) {
if (dataNode.firstChild.firstChild.data.match(new RegExp(/^\s*Spanning-Tree\s*is\s*disabled\s*$/))) {
return "<div>\
<div id=titlenbuttons>\
<H2 class=sectiontitle align=left><em>Network > Spanning Tree > </em></H2><br/>\
<H3>" + dataNode.firstChild.firstChild.data +"</H3>\
</div>\
</div>";
} else {
alert("Error: " + dataNode.firstChild.firstChild.data);
return ""
}
}
if(mode=="addSptVlan" || mode=="editSptVlan") {
this.editingSptParam = true;
if(sptVlanIdInst && sptVlanIdInst != "new") {
for (var i=0;i<dataNode.childNodes.length ; i++ )
{
var attribute = dataNode.childNodes[i].attributes[0].nodeValue;
if(attribute == "T1"){
string = dataNode.childNodes[i].firstChild.nodeValue;
if (string.match(new RegExp(/Spanning Tree instance for vlan (.*)/)))
vlanIdInst = RegExp.$1
} else if (attribute == "T2") {
string = dataNode.childNodes[i].firstChild.nodeValue;
if (string.match(new RegExp(/Bridge Identifier has priority (.*), address/)))
priority = RegExp.$1;
} else if (attribute == "T3") {
string = dataNode.childNodes[i].firstChild.nodeValue;
if (string.match(new RegExp(/Configured hello time (.*), max age (.*), forward delay (.*)/))){
helloTime = RegExp.$1;
maxAge = RegExp.$2;
forwardDelay = RegExp.$3;
}
}
}
}
tableHTML += "<div>";
tableHTML +="<div id=titlenbuttons>";
if( mode == "addSptVlan" )
tableHTML +=" <H2 class=sectiontitle align=left><em>Network > Spanning Tree > </em>Add New VLAN Instance</H2>";
else {
tableHTML +=" <H2 class=sectiontitle align=left><em>Network > Spanning Tree > </em>Edit VLAN Instance</H2>";
}
tableHTML +="<div id=toppagebuttons>";
tableHTML += "<INPUT class=button onclick=\"location='/screens/switch/config_switch_vlan.html?page=";
tableHTML += JsspCore.sgmlEntityEncode(this.vMode) + "'\" type=button value=\"&laquo; Back\"></div></div>";
tableHTML += "<table width=100% class=datatable>";
tableHTML += "<TBODY>";
tableHTML += "<tr><TD height='15'></TD></tr>";
if (sptVlanIdInst != "global") {
tableHTML += "<tr><TD class='labelcell' >VLAN</TD>";
tableHTML += "<TD><input type='text' name='spt-vlan' size='12' maxlength='10' value='" + vlanIdInst + "'/></TD></TR>";
}
tableHTML += "<tr><TD class='labelcell' width='40%'>Forward time</TD>";
tableHTML += "<TD><input type='text' name='vlan-forward-time' size='5' maxlength='2' value='" + forwardDelay + "'/></TD></TR>";
tableHTML += "<tr><TD class='labelcell'>Hello time</TD>";
tableHTML += "<TD><input type='text' name='vlan-hello-time' size='5' maxlength='2' value='" + helloTime + "'/></TD></TR>";
tableHTML += "<tr><TD class='labelcell'>Max age</TD>";
tableHTML += "<TD><input type='text' name='vlan-max-age' size='5' maxlength='2' value='" + maxAge + "'/></TD></TR>";
tableHTML += "<tr><TD class='labelcell'>Priority</TD>";
tableHTML += "<TD><input type='text' name='vlan-priority' size='5' maxlength='5' value='" + priority + "'/></TD></TR>";
tableHTML += "</TBODY></TABLE>"
tableHTML += "</div>";
tableHTML += WebUtil.showApplyCommandBar("&nbsp","vlanselection.ToggleCommands(this)", "vlanselection.onSubmitSptVlanConfiguration()");
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
} else {
this.editingSptParam = false;
var hideRapidBlock = "";
var hidePVSTBlock = "";
tableHTML += "<div id=\"tabcontentscontainer\">";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><div><table class='datatable'><tbody>";
tableHTML += "<tr><td><table><tbody>";
tableHTML += "<tr>";
if((!dataNode.childNodes.length) || dataNode.childNodes.length == 7) {
tableHTML += "<td>&nbsp;&nbsp;<input type=\"radio\" name=\"modeType\" class=\"radiocheckbox\" value=\"rapid\" onClick=\"vlanselection.onModeOptions(" + true + ")\" checked >&nbsp;Rapid"
tableHTML += "&nbsp;&nbsp;&nbsp;"
tableHTML += "<input type=\"radio\" name=\"modeType\" class=\"radiocheckbox\" value=\"rapid-pvst\" onClick=\"vlanselection.onModeOptions(" + false + ")\">&nbsp;Rapid-PVST</td>";
hidePVSTBlock = "style=\"display:none;\"";
}
else if(dataNode.childNodes.length > 7) {
tableHTML += "<td>&nbsp;&nbsp;<input type=\"radio\" name=\"modeType\" class=\"radiocheckbox\" value=\"rapid\" onClick=\"vlanselection.onModeOptions(" + true + ")\">&nbsp;Rapid&nbsp;&nbsp;&nbsp;<input type=\"radio\" name=\"modeType\" class=\"radiocheckbox\" value=\"rapid-pvst\" onClick=\"vlanselection.onModeOptions(" + false + ")\" checked>&nbsp;Rapid-PVST</td>";
}
tableHTML += "</tr>";
tableHTML += "</tbody></table></td></tr>";
tableHTML += "<tr id='add_pvst' " + hidePVSTBlock + ">";
tableHTML += "<TD colspan=''><INPUT class=button id=\"add_new_instance\" onclick=\"location='/screens/switch/config_switch_vlan.html?page=" + JsspCore.sgmlEntityEncode(this.vMode) + "&vlan=addSptVlan&sptvlaninst=new'\" type=button value=\" Add New Instance \"></TD>";
tableHTML += "</tr>";
tableHTML += "</tbody></table></div>";
tableHTML += "<div id=\"vlandetail\"><table class='datatable zebrastrip'><tbody>";
if(dataNode.childNodes.length > 0) {
var j = 0;
if(dataNode.childNodes.length > 7)
var isModeRapid = true;
else
var isModeRapid = false;
for (var i=0;i<dataNode.childNodes.length ; i++ ) {
var attribute = dataNode.childNodes[i].attributes[0].nodeValue;
if(attribute == "T1"){
string = dataNode.childNodes[i].firstChild.nodeValue;
if (string.match(new RegExp(/Spanning Tree instance for vlan (.*)/))){
var vlanIdInst = RegExp.$1
}
} else if (attribute == "T2") {
string = dataNode.childNodes[i].firstChild.nodeValue;
if (string.match(new RegExp(/Bridge Identifier has priority (.*), address/)))
var priority = RegExp.$1;
} else if (attribute == "T3") {
string = dataNode.childNodes[i].firstChild.nodeValue;
if (string.match(new RegExp(/Configured hello time (.*), max age (.*), forward delay (.*)/))){
var helloTime = RegExp.$1;
var maxAge = RegExp.$2;
var forwardDelay = RegExp.$3;
}
}
if(attribute == "T7") {
sptVlanArray[j] = new Array();
sptVlanArray[j].vlanidinstance = (vlanIdInst)?vlanIdInst : null;
sptVlanArray[j].forwarddelay = (forwardDelay)?forwardDelay:"";
sptVlanArray[j].hellotime = (helloTime)?helloTime:"";
sptVlanArray[j].maxage = (maxAge)?maxAge:"";
sptVlanArray[j].priority = (priority)?priority:"";
vlanIdInst = "";
helloTime = "";
maxAge = "";
forwardDelay ="";
priority = ""
attribute = ""
j++;
continue;
}
}
this.globalvlan = ((sptVlanArray.length == 0) || (sptVlanArray[0].vlanidinstance == null));
tableHTML += "<tr><TD height='10' colspan=6></TD></tr>";
if (sptVlanArray[0].vlanidinstance != null)
tableHTML += "<tr><TH>VLAN ID Instance</TH>";
tableHTML += "<TH>Forward Time</TH>";
tableHTML += "<TH>Hello Time</TH>";
tableHTML += "<TH>Max Age</TH>";
tableHTML += "<TH>Priority</TH>";
tableHTML += "<TH colspan=2>Action</TH></tr>";
if(sptVlanArray) {
for (var n=0;n<sptVlanArray.length; n++ ) {
tableHTML += "<TR>";
if (sptVlanArray[0].vlanidinstance != null)
tableHTML += "<TD align=center>" + sptVlanArray[n].vlanidinstance + "</TD>";
tableHTML += "<TD align=center>" + sptVlanArray[n].forwarddelay + "</TD>";
tableHTML += "<TD align=center>" + sptVlanArray[n].hellotime + "</TD>";
tableHTML += "<TD align=center>" + sptVlanArray[n].maxage + "</TD>";
tableHTML += "<TD align=center>" + sptVlanArray[n].priority + "</TD>";
if(isModeRapid) {
tableHTML += "<TD align=center><INPUT class=button onclick=\"location='/screens/switch/config_switch_vlan.html?page=" + JsspCore.sgmlEntityEncode(this.vMode) + "&vlan=editSptVlan&sptvlaninst="+ sptVlanArray[n].vlanidinstance +"'\" type=button value=\" Edit \">";
tableHTML += "&nbsp;<INPUT class=button onclick=\"vlanselection.onDeleteSptVlan('" + sptVlanArray[n].vlanidinstance + "')\" type=button value=\" Delete \"></TD>";
} else {
tableHTML += "<TD align=center><INPUT class=button onclick=\"location='/screens/switch/config_switch_vlan.html?page=" + JsspCore.sgmlEntityEncode(this.vMode) + "&vlan=editSptVlan&sptvlaninst=" + (sptVlanArray[n].vlanidinstance != null ? sptVlanArray[n].vlanidinstance : "global") +"'\" type=button value=\" Edit \">";
}
tableHTML += "</TR>";
}
}
}
else {
tableHTML += "<TR>";
tableHTML += "<TD colspan=6>VLAN Instance is not configured</TD>";
tableHTML += "</TR>";
}
tableHTML +="</tbody></table></div>"
tableHTML += "<table><tbody>"
tableHTML += "<tr><TD height='10' colspan=6></TD></tr>";
tableHTML += "<tr  id='add_rapid_apply' " + hideRapidBlock + "><TD colspan=2>";
tableHTML += WebUtil.showApplyCommandBar("&nbsp","vlanselection.ToggleCommands(this)", "vlanselection.onSubmitSptVlanConfiguration()");
tableHTML += "</TD></tr>";
tableHTML += "</table></tbody>"
tableHTML += "</div>";
return tableHTML;
}
}
this.onModeOptions = function(flag){
var rapid = document.getElementsByName('modeType')[0].checked;
this.sptMode = rapid ? "rapid" : "rapid-pvst";
document.getElementById('vlandetail').style.display = this.oldsptMode != this.sptMode ? "none" : "block"
if(flag == true) {
document.getElementById('add_pvst').style.display = "none";
} else {
document.getElementById('add_pvst').style.display = "";
}
}
this.onDeleteSptVlan = function(index) {
if(!confirm("Are you sure you want to delete vlan "+index+"?"))
return;
var execCommand = "?no spanning-tree vlan "+index;
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDocsvs);
}
if (WebUtil.isError (dataNode))
{
alert ("Error deleting spanning-tree vlan:" + WebUtil.isError (dataNode));
return;
}
location="/screens/switch/config_switch_vlan.html?page="+this.vMode;
}
this.SpanningTreeVlan = function(vlanValue) {
var commands = new Array();
if (this.oldsptMode != this.sptMode) {
commands[commands.length] = "spanning-tree mode " + this.sptMode;
}
var mode = q.getValue("vlan");
if(mode == "addSptVlan" || mode == "editSptVlan"){
if (vlanValue) {
if(vlanValue.match(new RegExp("-")) || vlanValue.match(new RegExp(","))) {
commands[commands.length] = "spanning-tree vlan range " + vlanValue;
} else {
commands[commands.length] = "spanning-tree vlan " + vlanValue;
}
vlanValue = "vlan " + vlanValue;
}
if(this.vlanForwardTime.value) {
commands[commands.length] = "spanning-tree " + vlanValue + " forward-time " + this.vlanForwardTime.value;
} else {
commands[commands.length] = "no spanning-tree " + vlanValue + " forward-time";
}
if(this.vlanHelloTime.value) {
commands[commands.length] = "spanning-tree " + vlanValue + " hello-time  " + this.vlanHelloTime.value;
} else {
commands[commands.length] = "no spanning-tree " + vlanValue + " hello-time";
}
if(this.vlanMaxAge.value) {
commands[commands.length] = "spanning-tree " + vlanValue + " max-age  " + this.vlanMaxAge.value;
} else {
commands[commands.length] = "no spanning-tree " + vlanValue + " max-age";
}
if(this.vlanPriority.value) {
commands[commands.length] = "spanning-tree " + vlanValue + " priority  "+ this.vlanPriority.value;
} else {
commands[commands.length] = "no spanning-tree " + vlanValue + " priority";
}
}
if (!commands.length) commands[commands.length] ="NO CHANGES MADE";
return commands;
}
this.onSubmitVlanConfigurationForEdit = function () {
var res = "The configuration changes may take a while... Please wait";
var clr = "blue";
this.getResult(res,clr);
document.body.style.cursor = "wait";
window.setTimeout("vlanselection.onSubmitVlanConfigurationForEditWrap()",1000);
}
this.onSubmitVlanConfigurationForEditWrap = function() {
var commands = new Array (),
commands1 = new Array(),
prevselect = new Array(),
prevselect1 = new Array(),
errstr ='';
var result = document.getElementById('result');
result.innerHTML = "";
if( this.vMode == "ipi" ) {
var vlanid = document.getElementsByName('vlanidtext1')[0].value ;
var vprio = document.getElementsByName('vlanPrioText')[0] ;
var vlanRadioGroup = document.getElementsByName('vlanRadioGroup');
var vlanRadioIndex = this.getRadioIndex( vlanRadioGroup );
var servicename = document.getElementsByName('servicenametext1')[0];
var username = document.getElementsByName('usernametext1')[0];
var password = document.getElementsByName('passwordtext1')[0];
var confirmpassword = document.getElementsByName('confirmpasswordtext1')[0];
var ipaddress = document.getElementsByName('ipaddresstext1')[0] ;
var mask = document.getElementsByName('netmasktext1')[0];
var ipv6linklocal = document.getElementsByName('ipv6linklocal')[0] ;
var ipv6prefixlist = document.getElementById('ipv6glb');
var ipver = document.getElementById('ipprotocol');
}
else {
var vlanid = null;
vlanid = ( document.getElementsByName('vlanidtext1')[0] != null ) ? document.getElementsByName('vlanidtext1')[0].value : this.vlanId;
if (this.portlist2=="") {
prevselect = portselection.prevselect;
}
else {
for(var g=0;g<portselection.prevselect.length;g++) {
var isThere = true;
for(var h=0;h<this.portlist2.length;h++) {
if(this.portlist2[h] == portselection.prevselect[g]) {
isThere = false;
break;
}
}
if(isThere) {
prevselect[prevselect.length] = portselection.prevselect[g];
}
}
for(var d=0;d<this.portlist2.length;d++) {
var isThere = true;
for(var f=0;f<portselection.prevselect.length;f++)
{
if(this.portlist2[d] == portselection.prevselect[f])
{
isThere = false;
break;
}
}
if(isThere)
{
prevselect1[prevselect1.length] = this.portlist2[d];
}
}
}
}
if (vlanid == "") {
var clrs = "red";
this.getResult("A VLAN ID must be entered",clrs);
document.body.style.cursor = "auto";
return;
}
var vlancommand= "interface vlan "+vlanid;
if (this.vMode == "ipi") {
if(ipver.value == 'ipv4') {
var ospfints = ['ospf_cost', 1, 65535, 'Cost',
'ospf_dead', 1, 65535, 'Dead Interval',
'ospf_hello', 1, 65535, 'Hello Interval',
'ospf_prio', 0, 255, 'Priority',
'ospf_retransmit', 1, 65535, 'Retransmit Interval',
'ospf_transmitdelay', 1, 65535, 'Transmit Delay'];
var ospf_area = document.getElementById('ospf_area');
var ospf_enabled = document.getElementById('ospf_enable');
var ospf_auth_enabled = document.getElementById('ospf_chk_auth');
var ospf_key_pwd = document.getElementById('ospf_key');
if(WebUtil.validateIP(ospf_area.value).length>0  && ospf_enabled.checked && !WebUtil.trimString(ospf_area.value).match(/^0.0.0.0$/) || WebUtil.trimString(ospf_area.value).match(/^127.0.0.0$/)) {
this.getResult("Invalid value for Area network", "red");
return;
}
if (ospf_enabled.checked && ospf_auth_enabled.checked && WebUtil.trimString(ospf_key_pwd.value).length == 0){
this.getResult("Please enter a valid key password", "red");
return;
}
for(var i=0;i<ospfints.length;i+=4) {
var obj = document.getElementById(ospfints[i]);
if(isNaN(obj.value) || parseInt(obj.value) < ospfints[i+1] || parseInt(obj.value) > ospfints[i+2]) {
this.getResult("Please enter a valid OSPF " + ospfints[i+3], "red");
document.body.style.cursor = "auto";
return;
}
}
if( vlanRadioIndex == 2 ) {
if (ipAddrType.ipPPPoE) {
commands[commands.length] = vlancommand + " " + "no ip pppoe-username";
commands[commands.length] = vlancommand + " " + "no ip pppoe-password";
commands[commands.length] = vlancommand + " " + "no ip pppoe-service-name";
}
if(ipaddress.value != "" && mask.value != "")
{
var flagip = WebUtil.validateIP(ipaddress.value);
if(flagip.length != 0) {
var clrs = "red";
this.getResult(flagip,clrs);
document.body.style.cursor = "auto";
ipaddress.focus();
return;
}
var flagmask = WebUtil.validateMask(mask.value);
if(flagmask.length != 0) {
var clrs = "red";
this.getResult(flagmask,clrs);
document.body.style.cursor = "auto";
return;
}
flagip = WebUtil.validateReservedIP(ipaddress.value);
if (flagip.length != 0)
{
var clrs = "red";
this.getResult(flagip, clrs);
document.body.style.cursor = "auto";
ipaddress.focus();
return;
}
if (ipaddress.value != this.vObj.ipAddr || mask.value != this.vObj.netmask)
{
commands[commands.length] = vlancommand+" "+"ip address "+ipaddress.value+" "+mask.value;
}
}
if(ipaddress.value == "" && mask.value == "")
{
if( (this.oldipaddr != "" && this.oldmask != "") || (this.radDhcpClient == true) )
commands[commands.length] = vlancommand+" "+"no ip address";
}
}
else if( vlanRadioIndex == 1 ) {
if (ipAddrType.ipStatic) {
commands[commands.length] = vlancommand+ " " + " no ip address";
}
var errclr = 'red';
var errFlag = false;
if( username.value == "" ) {
errMsg = " Username can not be empty. ";
username.select();
errFlag = true;
}
else if( password.value == "" ) {
errMsg = " Password can not be empty. ";
password.select();
errFlag = true;
}
else if( WebUtil.checkInvalidPasswd(password)) {
errFlag = true;
}
else if( confirmpassword.value == "" ) {
errMsg = " Confirm Password can not be empty. ";
confirmpassword.select();
errFlag = true;
}
else if( password.value != confirmpassword.value ) {
errMsg = " Passwords do not match. ";
password.select();
errFlag = true;
}
if( errFlag ) {
this.getResult( errMsg, errclr );
document.body.style.cursor = "auto";
return;
}
commands[commands.length] = vlancommand + " " + "ip address pppoe";
if( servicename.value != "" ) {
if(this.pppoeInfo.length <= 0 || vlanIndex == -1  || servicename.value != this.pppoeInfo[vlanIndex]['servicename'] )
commands[commands.length] = vlancommand + " " + "ip pppoe-service-name \"" + WebUtil.fixpasswdCMD(servicename.value)+"\"";
}
else {
if(this.pppoeInfo.length > 0 && vlanIndex != -1  && this.pppoeInfo[vlanIndex]['servicename'] != "" )
commands[commands.length] = vlancommand + " " + "no ip pppoe-service-name";
}
if(this.pppoeInfo.length <= 0 || vlanIndex == -1  || username.value != this.pppoeInfo[vlanIndex]['username'] )
commands[commands.length] = vlancommand + " " + "ip pppoe-username \"" + WebUtil.fixpasswdCMD(username.value) + "\"";
if(this.pppoeInfo.length <= 0 || vlanIndex == -1  || password.value != this.pppoeInfo[vlanIndex]['password'] )
commands[commands.length] = vlancommand + " " + "ip pppoe-password \"" + WebUtil.fixpasswdCMD(password.value) + "\"";
}
else {
if (ipAddrType.ipPPPoE) {
commands[commands.length] = vlancommand + " " + "no ip pppoe-username";
commands[commands.length] = vlancommand + " " + "no ip pppoe-password";
commands[commands.length] = vlancommand + " " + "no ip pppoe-service-name";
}
else if (ipAddrType.ipStatic) {
commands[commands.length] = vlancommand + " " + "no ip address";
}
var clientId = document.getElementsByName("client_id")[0];
if(clientId.checked) {
var strAsciival = JsspCore.trim(document.getElementsByName("client_id_ascii_val")[0].value);
if(null != strAsciival) {
commands[commands.length] = vlancommand + " ip address dhcp-client client-id " + strAsciival;
} else {
commands[commands.length] = vlancommand + " ip address dhcp-client client-id"
}
}
else {
commands[commands.length] = vlancommand + " ip address dhcp-client";
}
}
if(vprio) {
var tempVal = parseInt(vprio.value);
if(vlanPrio != tempVal) {
if(tempVal != vprio.value || tempVal <= 0 || tempVal > 255) {
alert( "Priority should be between 1 and 255." );
vprio.select();
return;
} else {
commands[commands.length] = "uplink wired vlan " + vlanid + " priority " + tempVal;
}
}
}
var addhelper = new Array();
var removehelper = new Array();
for( var k=0; k<this.helperaddr.length;k++)
{
var flag=0;
for(var j=0; j<this.newhelperaddr.length;j++)
{
if(this.helperaddr[k]==this.newhelperaddr[j])
flag=1;
}
if(flag==0)
addhelper[addhelper.length]=this.helperaddr[k];
}
for( var k=0; k<this.newhelperaddr.length;k++)
{
var flag=0;
for(var j=0; j<this.helperaddr.length;j++)
{
if(this.newhelperaddr[k]==this.helperaddr[j])
flag=1;
}
if(flag==0)
removehelper[removehelper.length]=this.newhelperaddr[k];
}
for(var i=0;i<addhelper.length;i++)
commands[commands.length] = vlancommand+" "+"ip helper-address "+addhelper[i];
for(var i=0;i<removehelper.length;i++)
commands[commands.length] = vlancommand+" "+"no ip helper-address "+removehelper[i];
var srcnatcb = document.getElementsByName("srcnatcb")[0];
if (srcnatcb!=null && srcnatcb.checked!=this.osrcnat){
if (srcnatcb.checked)
commands[commands.length] = vlancommand+" ip nat inside";
else
commands[commands.length] = vlancommand+" no ip nat inside";
}
var srcnatoutsidecb = document.getElementsByName("srcnatcb")[1];
if (srcnatoutsidecb!=null && srcnatoutsidecb.checked!=this.onatoutside){
if (srcnatoutsidecb.checked)
commands[commands.length] = vlancommand+" ip nat outside";
else
commands[commands.length] = vlancommand+" no ip nat outside";
}
var proxyArpcb = document.getElementsByName("proxyArpcb")[0];
if (proxyArpcb!=null && proxyArpcb.checked!=this.oProxyArp){
if (proxyArpcb.checked)
commands[commands.length] = vlancommand+" ip local-proxy-arp";
else
commands[commands.length] = vlancommand+" no ip local-proxy-arp";
}
var snoopcb = document.getElementById("snoopcb");
var proxycb = document.getElementById("proxycb");
var proxyport = document.getElementsByName("proxyport")[0].value;
var portChannelId = document.getElementsByName("portChannelId")[0].value;
var proxyRadio = document.getElementsByName("proxyRadio");
if(this.igmpEnable){
if(this.igmpEnable && (!snoopcb.checked) && (!proxycb.checked)){
var errMsg = "Please enable IGMP Proxy or IGMP Snooping";
var errclr = 'red'
this.getResult( errMsg, errclr );
document.body.style.cursor = "auto";
return;
}
if (snoopcb!=null && snoopcb.checked!=this.osnoop || proxycb!=null && proxycb.checked!=this.oproxy || this.oigmpport != proxyport.toLowerCase()) {
if(!snoopcb.checked && !proxycb.checked){
if (this.osnoop) commands[commands.length] = vlancommand +" no ip igmp proxy";
if (this.oproxy) commands[commands.length] = vlancommand +" no ip igmp snooping";
}
else if (snoopcb.checked) {
if (this.oproxy) commands[commands.length] = vlancommand +" no ip igmp proxy";
if (!this.osnoop) commands[commands.length] = vlancommand +" ip igmp snooping";
}
else if (proxycb.checked){
if (this.osnoop) commands[commands.length] = vlancommand +" no ip igmp snooping";
if(proxyRadio[0].checked) {
if( this.oigmpport != proxyport.toLowerCase()) {
commands[commands.length] = vlancommand +" ip igmp proxy " + proxyport;
}
}
else {
if( this.oigmpport != "port-channel " + portChannelId) {
commands[commands.length] = vlancommand +" ip igmp proxy port-channel " + portChannelId;
}
}
}
}
}
else {
if (this.oproxy) commands[commands.length] = vlancommand +" no ip igmp proxy";
if (this.osnoop) commands[commands.length] = vlancommand +" no ip igmp snooping";
}
this.getOspfCommands(vlancommand, commands);
var iroutecb = document.getElementsByName("iroutecb")[0];
if(iroutecb != null && iroutecb.checked != this.oiroute) {
if(iroutecb.checked)
commands[commands.length] = vlancommand + " ip routing";
else
commands[commands.length] = vlancommand + " no ip routing";
}
}
else {
var linkLocalAddress = ipv6linklocal.value;
if (linkLocalAddress !="" && this.ipv6data['linklocal'] != linkLocalAddress ){
if(WebUtil.validateIPv6(linkLocalAddress).length> 0) {
this.getResult("Enter valid Link Local address","red");
ipv6linklocal.focus();
return;
}
else {
var baseStr = linkLocalAddress.substring(0, 4)
var reg = /^fe[8-9a-bA-B][0-9a-bA-B]$/;
if(reg.test(baseStr) == false) {
this.getResult("Enter valid Link Local address","red");
ipv6linklocal.focus();
return;
}
}
commands[commands.length] = vlancommand+" "+"ipv6 address "+ipv6linklocal.value+" "+"link-local";
}
for(var ipnum =0 ; ipnum < ipv6prefixlist.length ; ipnum++){
var v6val = ipv6prefixlist[ipnum].value.split(" ");
var foundip = false;
for(var ip =0 ; ip < this.oldipv6prefix.length ; ip++){
foundip = false;
var val = WebUtil.trimString(this.oldipv6prefix[ip].split('[EUI]')[0]);
if(v6val[0] == val){
foundip = true;
break;
}
}
if(foundip == false){
if(v6val[1] && v6val[1] == "[EUI]")
commands[commands.length] = vlancommand+" "+"ipv6 address "+v6val[0]+" "+"eui-64";
else
commands[commands.length] = vlancommand+" "+"ipv6 address "+ipv6prefixlist[ipnum].value;
}
}
this.getMLDCommands(vlancommand,commands);
this.getDHCPCommands(vlancommand,commands);
for(var i = 0 ; i < this.nd_params_name.length; i++){
var eltobj= document.getElementsByName(this.nd_params_name[i]['name']);
var obj = this.nd_params_name[i];
for (var k= 0 ; k < eltobj.length ; k++){
var param_val = ""
if(eltobj[k].checked && eltobj[k].value != this.oldnd[this.nd_params_name[i]['name']]){
param_val = eltobj[k].value
commands[commands.length] = vlancommand + " " + obj['cli'] + " " + param_val;
}
}
}
for (var i = 0; i < this.nd_params_id.length; i++){
var obj = this.nd_params_id[i];
var flag = true;
var param_val = '';
var cli = '';
var eltobj= document.getElementById(this.nd_params_id[i]['id']);
if(!eltobj || eltobj.disabled == true)
continue;
if(this.nd_params_id[i].sub){
var subParamelt = document.getElementById(this.nd_params_id[i].sub.id);
var subParam = subParamelt.value;
if(!subParamelt || subParamelt.disabled == true)
continue;
}
else
var subParam = "";
switch (obj['type']) {
case 'list':
for (var k=0 ; k < this.oldnd[this.nd_params_id[i]['id']].length ; k++){
var found = false;
for (var j=0 ; j < eltobj.length; j++){
if(eltobj[j].value == this.oldnd[this.nd_params_id[i]['id']][k]){
found = true
break;
}
else
found = false
}
if (found == false){
commands[commands.length] = vlancommand + " no " + obj['cli'] + " " +  this.oldnd[this.nd_params_id[i]['id']][k];
}
}
for (var k=0 ; k < eltobj.length ; k++){
var found = false;
for (var j=0 ; j < this.oldnd[this.nd_params_id[i]['id']].length; j++){
if(eltobj[k].value == this.oldnd[this.nd_params_id[i]['id']][j]){
found = true
break;
}
else
found = false
}
if (found == false){
commands[commands.length] = vlancommand + " " + obj['cli'] + " " + eltobj[k].value;
}
}
break;
case 'text':
if(eltobj.value == this.oldnd[this.nd_params_id[i].id]) {
if (this.nd_params_id[i].sub){
if (subParam == this.oldnd[this.nd_params_id[i].sub.id])
continue;
} else
continue;
}
if (this.nd_params_id[i].sub && (subParam != this.oldnd[this.nd_params_id[i].sub.id]))
{
var range = this.nd_params_id[i].sub['validate'].split('-');
if(this.nd_params_id[i].sub['validate'] == 'func'){
if(subParam == "")
continue;
var evalfunc = eval(this.nd_params_id[i].sub['func']);
var msg = evalfunc(subParam);
if(msg != ""){
this.getResult( this.nd_params_id[i].sub['error'],'red');
document.getElementById(this.nd_params_id[i].sub.id).focus();
return;
}
}
else if (range){
if((subParam > parseInt(range[1]) || subParam < parseInt(range[0])) && subParam != "")
flag = false;
else if (subParam.match(new RegExp(/^[0-9]+$/)) == null && subParam != "")
flag = false;
if (flag == false){
this.getResult( this.nd_params_id[i].sub['error'],'red');
document.getElementById(this.nd_params_id[i].sub.id).focus();
return;
}
}
}
var range = obj['validate'].split('-');
if(obj['validate'] == 'func'){
if(eltobj.value == "")
continue;
var evalfunc = eval(obj['func']);
var msg = evalfunc(eltobj.value);
if(msg != ""){
this.getResult( this.nd_params_id[i]['error'],'red');
eltobj.focus();
return;
}
}else if (range){
if((eltobj.value > parseInt(range[1]) || eltobj.value < parseInt(range[0])) && eltobj.value != "")
flag = false;
else if (eltobj.value.match(new RegExp(/^[0-9]+$/)) == null && eltobj.value != "")
flag = false;
if (flag == false){
this.getResult( this.nd_params_id[i]['error'],'red');
eltobj.focus();
return;
}
}
param_val = eltobj.value;
cli =  (eltobj.value != "")?  obj['cli']: ' no ' + obj['cli'];
if(this.nd_params_id[i].sub && subParam != this.oldnd[this.nd_params_id[i].sub.id]) {
commands[commands.length] = vlancommand + " " + cli + " " + param_val + " " + subParam;
}
else
commands[commands.length] = vlancommand + " " + cli + " " + param_val;
break;
case 'checkbox':
var oldCheckBoxValue=this.oldnd[this.nd_params_id[i]['id']]=="checked"?true:false;
if(oldCheckBoxValue!=eltobj.checked){
cli = (eltobj.checked == true)?  obj['cli']: ' no ' + obj['cli'];
commands[commands.length] = vlancommand + " " + cli + " " + param_val;
}
break;
}
}
for(var ipnum =0 ; ipnum < this.oldipv6prefix.length ; ipnum++){
var val = WebUtil.trimString(this.oldipv6prefix[ipnum].split('[EUI]')[0]);
var foundip = false;
for(var ip =0 ; ip < ipv6prefixlist.length ; ip++){
foundip = false;
var v6val = ipv6prefixlist[ip].value.split(" ");
if(v6val[0] == val){
foundip = true;
break;
}
}
if(foundip == false)
commands[commands.length] = vlancommand+" "+"no ipv6 address "+val;
}
}
var option_82_intf = document.getElementsByName("option_82_intf")[0];
if(option_82_intf && (this.option_82_intf != option_82_intf.checked)){
if(option_82_intf.checked == false) {
commands[commands.length] = vlancommand + " no option-82 ";
} else {
commands[commands.length] = vlancommand + " option-82 ";
}
}
var mtu = document.getElementsByName("mtu")[0].value;
if(isNaN(mtu) || mtu < 1280 || mtu >1500){
this.getResult("Range of MTU is 1280 - 1500 bytes.", "red");
return;
}
else if(mtu != this.mtu)
commands[commands.length] = vlancommand + " mtu " + mtu;
var suppressArpcb = document.getElementsByName("suppressArpcb")[0];
if (suppressArpcb!=null && suppressArpcb.checked!=this.oSuppressArp){
if (suppressArpcb.checked)
commands[commands.length] = vlancommand+" suppress-arp";
else
commands[commands.length] = vlancommand+" no suppress-arp";
}
var bcmccb = document.getElementsByName("bcmccb")[0];
if(bcmccb!=null && bcmccb.checked!=this.obcmc) {
if (bcmccb.checked)
commands[commands.length] = vlancommand + " bcmc-optimization";
else
commands[commands.length] = vlancommand + " no bcmc-optimization";
}
var bwContractList = document.getElementsByName("bwContractList")[0];
var bwContract = (this.obandwidthcontracts == "none") ? this.obandwidthcontracts :this.obandwidthcontracts[1] ;
if (bwContractList != null && bwContractList.value != bwContract) {
if (bwContractList.value!= "none") {
commands[commands.length] =vlancommand+" bandwidth-contract \""+bwContractList.value+"\"";
}
else {
commands[commands.length] = vlancommand + " no bandwidth-contract";
}
}
var accessGroupTxtVal = document.getElementById("accessGroupTxt").value;
if (accessGroupTxtVal != "" && this.oaccessgroup != accessGroupTxtVal) {
commands[commands.length] =vlancommand+"  ip access-group \""+accessGroupTxtVal+"\"" +" in";
} else if(accessGroupTxtVal == ""){
if (this.oaccessgroup != "") {
commands[commands.length] = vlancommand + " no ip access-group \""+this.oaccessgroup+"\"" +" in";
}
}
if (commands.length>0) {
vlancmd = new Array(vlancommand);
commands = vlancmd.concat(commands);
}
}
else {
var portOpt = document.getElementsByName("portOptions");
var portChId = document.getElementsByName("portChannelId")[0];
if(portOpt.length == 0 || portOpt[0].checked) {
if(this.assocType == "port-channel") {
var portChannel_id = portChId.options[portChId.selectedIndex].value;
if(this.pchObj.pchTrunk) {
commands1[commands1.length] = "interface port-channel "+portChannel_id+" switchport trunk allowed vlan remove "+vlanid;
} else {
commands1[commands1.length] = "interface port-channel "+portChannel_id+" no switchport access vlan";
}
}
var vm1 = document.getElementsByName("hospmode")[0];
if (vm1 && this.vObj.hospmode != vm1.checked) {
commands1[commands1.length] = (vm1.checked ? "vlan " : "no vlan ") + vlanid + " public-access";
}
var vm1 = document.getElementsByName('wired_auth_prof')[0];
if (vm1 && this.vObj.wiredAuthProf != vm1.value) {
if (vm1.value == "") {
commands1[commands1.length] = "no vlan " + vlanid + " wired aaa-profile";
} else {
commands1[commands1.length] = "vlan " + vlanid + " wired aaa-profile \"" + vm1.value + "\"";
}
}
var option82 = document.getElementsByName("option82")[0];
if ( option82 && (this.option_82 != option82.checked)) {
if (option82.checked == false) {
commands[commands.length] = "no vlan " + vlanid + " option-82 ";
} else {
commands[commands.length] = "vlan " + vlanid + " option-82 ";
}
}
for (var k = 0; k < prevselect.length; k++)
{
var port = prevselect[k];
var slot = port.substring(0,1);
var xDoc1 ="";
var slotnum = parseInt(slot);
if(portselection.xDocsps1 && portselection.xDocsps1[slotnum])
{
xDoc1 = portselection.xDocsps1[slotnum];
}
else
xDoc1 = portselection.xDocsps;
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
return;
var tabNode = dataNode1.childNodes[0];
var pmode ="";
var ptype ="";
var porttype="";
for (var i = 1; i < tabNode.childNodes.length; i++)
{
var pt = tabNode.childNodes[i].childNodes[0].firstChild.nodeValue;
if(port == pt)
{
ptype = tabNode.childNodes[i].childNodes[1].firstChild.nodeValue;
pmode = tabNode.childNodes[i].childNodes[7].firstChild.nodeValue;
break;
}
}
if(ptype == "FE")
porttype = "fastethernet";
else
porttype = "gigabitethernet";
var portcommand = "interface "+porttype+" "+port;
commands1[commands1.length] = portcommand;
if(pmode == "Access")
commands1[commands1.length] = portcommand+" "+"switchport access vlan "+vlanid;
if(pmode == "Trunk")
commands1[commands1.length] = portcommand+" "+"switchport trunk allowed vlan add "+vlanid;
}
for(var l=0;l<prevselect1.length;l++)
{
var port = prevselect1[l];
var slot = port.substring(0,1);
var xDoc1 ="";
var slotnum = parseInt(slot);
if(portselection.xDocsps1 && portselection.xDocsps1[slotnum])
{
xDoc1 = portselection.xDocsps1[slotnum];
}
else
xDoc1 = portselection.xDocsps;
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
return;
}
var tabNode = dataNode1.childNodes[0];
var pmode ="";
var ptype ="";
var porttype="";
for (var i = 1; i < tabNode.childNodes.length; i++)
{
var pt = tabNode.childNodes[i].childNodes[0].firstChild.nodeValue;
if(port == pt)
{
ptype = tabNode.childNodes[i].childNodes[1].firstChild.nodeValue;
pmode = tabNode.childNodes[i].childNodes[7].firstChild.nodeValue;
break;
}
}
if(ptype == "FE")
porttype = "fastethernet";
else
porttype = "gigabitethernet";
var portcommand = "interface "+porttype+" "+port;
commands1[commands1.length] = portcommand;
if(pmode == "Access")
{
if(porttype =="gigabitethernet")
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"no switchport access vlan";
else
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"no switchport access vlan";
}
if(pmode == "Trunk")
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"switchport trunk allowed vlan remove "+vlanid;
}
}
else {
var newPchId = portChId.options[portChId.selectedIndex].value;
if(this.assocPchId != newPchId) {
if(this.assocPchId != "")
commands1[commands1.length] = "interface port-channel "+this.assocPchId +" no switchport access vlan";
commands1[commands1.length] = "interface port-channel "+newPchId +" switchport access vlan " +vlanid ;
}
}
}
var rebootmsg = "";
for (var n = 0; n < commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?"+commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
errstr+="Error/Warning occurred while executing CLI command :" +commands[n]+":"+WebUtil.isError(dataNode)+"<p>";
if (rebootmsg =="" && new RegExp(/After a reboot, the new switch IP will be/).test(errstr)){
rebootmsg= WebUtil.isError(dataNode);
errstr="";
}
}
}
for (var n = 0; n < commands1.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?"+commands1[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
errstr+="Error occurred while executing CLI command :" +commands1[n]+":"+WebUtil.isError(dataNode)+"<p>";
}
}
if (rebootmsg != ""){
alert (rebootmsg);
}
document.body.style.cursor = "auto";
if(errstr == "") {
var res = "Operation Performed Successfully";
var clr = "blue";
vlanselection.display();
this.getResult(res,clr);
location="/screens/switch/config_switch_vlan.html?page="+this.vMode;
} else {
var clrs = "red";
var ipProtObj = document.getElementById('ipprotocol');
if(ipProtObj && ipProtObj.value == 'ipv6'){
this.getIpv6Info(this.curvlanid)
this.showlinkloaladdress();
this.showipvglbaddress('error');
}
this.getResult(errstr,clrs);
}
document.body.style.cursor = "auto";
}
this.getVlanMapping = function() {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?show vlan mapping");
var tbl  = (xDoc) ? WebUtil.parseCliTable(xDoc) : null;
return tbl[0];
}
this.isVlanIdAssocWithName = function(id) {
var i=0, j=0, mapObj = this.getVlanMapping();
var vlan_ids_ix = mapObj.thixs["VLAN IDs"];
var vlan_name_ix = mapObj.thixs["VLAN Name"];
var flag=true, msg="", vn_cont = new Array();
for(i=0; i<mapObj.rows.length; i++) {
var r = mapObj.rows[i];
var vids = r[vlan_ids_ix].split(",");
for(j=0; j<vids.length; j++) {
if(parseInt(vids[j]) == parseInt(id)) {
vn_cont.push(WebUtil.trimString(r[vlan_name_ix]));
if(flag) {
flag = false;
}
break;
}
}
}
if(!flag) {
msg = "Error deleting vlan: VLAN "+id+" is associated with the following\nnamed VLAN: "+vn_cont.toString();
}
return {"flag":flag, "msg":msg};
}
this.onDeleteVlan = function(index,ipv4add) {
if(!confirm("Are you sure you want to delete vlan "+index+"?"))
return;
var isVlanDelOk = this.isVlanIdAssocWithName(index);
if(!isVlanDelOk["flag"]) {
alert(isVlanDelOk["msg"]);
return;
}
if (ipv4add !=null){
var execCommand = "?interface vlan "+index+" no ip address";
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
alert ("Error deleting vlan ip address:" + WebUtil.isError (dataNode));
return;
}
}
this.getIpv6Info(index);
for (key in this.ipv6data){
if (key.match("globalprefix")){
var execCommand = "?interface vlan "+index+" no ipv6 address "+this.ipv6data[key];
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode) && (WebUtil.isError (dataNode).match("Switch IP Address is removed. Switch should be rebooted now") == null)){
alert ("Error deleting vlan ipv6 address:" + WebUtil.isError (dataNode));
return;
}
}
}
var xDoc1 =
WebUtil.execXml("/screens/cmnutil/getRunningConfig.xml"+"?8212");
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
alert ("Error getting Running config information:" +
WebUtil.isError (dataNode1));
return;
}
var vlan = JsspCore.trim(index);
var haddress = new Array();
for(var k=0;k < dataNode1.childNodes.length;k++)
{
var searchstr = "interface vlan ";
var vStr = new RegExp("^[a-zA-Z ]*([0-9]+)");
var vlanid = "";
if(dataNode1.childNodes[k].firstChild != null)
vlanid = dataNode1.childNodes[k].firstChild.nodeValue;
if(vlanid != "")
{
if(vlanid.indexOf(searchstr) != -1)
{
if( vlanid.match( vStr ) != null )
var vln = this.vlanId = RegExp.$1;
if(vln == vlan)
{
haddress.length = 0;
for(var m=k+1;m < dataNode1.childNodes.length;m++)
{
var helpaddr = dataNode1.childNodes[m].firstChild.nodeValue;
if(helpaddr == "!")
break;
if(helpaddr.search("ip helper-address ")!= -1)
{
haddress[haddress.length] = helpaddr.substring(("ip helper-address ").length,helpaddr.length);
}
}
}
}
}
}
for(var i=0;i<haddress.length;i++)
{
var execCommand = "?interface vlan "+vlan+" "+"no ip helper-address "+haddress[i];
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
alert ("Error deleting helperaddress:" + WebUtil.isError (dataNode));
return;
}
}
var execCommand = "?no interface vlan "+index;
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
alert ("Error deleting vlan:" + WebUtil.isError (dataNode));
return;
}
var execCommand = "?no vlan "+index;
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
alert ("Error deleting vlan:" + WebUtil.isError (dataNode));
return;
}
location="/screens/switch/config_switch_vlan.html?page="+this.vMode;
}
this.getResult = function(res,clr) {
var tableHTML = "";
tableHTML += "<table>";
tableHTML += "<tr><td>";
tableHTML += "<div><font color='"+clr+"'>"+res+"</font></div>";
tableHTML += "</td></tr>";
tableHTML +="</table>";
var vm = document.getElementById('result');
vm.innerHTML = tableHTML;
}
this.onOk = function() {
var ok = document.getElementById('result');
ok.innerHTML = " ";
}
this.removeElement = function(elementnr,array) {
for (var i=elementnr;i<array.length;i++) {
array[i] = array[i + 1];
}
array.length=array.length-1;
}
this.ToggleCommands = function(srcElt) {
var elt = document.getElementById('commands');
if (document.getElementsByName('modeType').length) {
var rapid = document.getElementsByName('modeType')[0].checked;
this.sptMode = rapid ? "rapid" : "rapid-pvst";
}
if (elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
} else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
if (this.vMode == "vlan_spt") {
vlanselection.sptStoreCommands();
} else {
vlanselection.storeCommands();
}
if (this.viewcommandlist != "") {
var t = 0;
for (var n = 0; n < this.viewcommandlist.length; n++) {
if (n == 0) {
tableHTML += this.viewcommandlist[n] + "<br>";
} else {
if (this.viewcommandlist[n].search("interface") != -1) {
if (n != 1) {
tableHTML += "!" + "<br>";
}
t = 0;
tableHTML += this.viewcommandlist[n] + "<br>" + "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
}
else
{
if (t == 0) {
tableHTML += this.viewcommandlist[n] +"<br>";
} else {
tableHTML += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + this.viewcommandlist[n] + "<br>";
}
t++;
}
}
}
} else {
tableHTML += WebUtil.noChangeMsg;
}
tableHTML += "</td></tr>";
tableHTML +="</table>";
elt.innerHTML = tableHTML;
}
}
}
vlanselection = new vlanselection();
