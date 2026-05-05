function ClientFormatter() {
this.bValid = true;
this.fmtId = function(o) {
if(null == o)
return null;
var ids = new Array();
ids[ids.length] = "mac";
ids[ids.length] = o.mac;
ids[ids.length] = "ip";
ids[ids.length] = o.ip;
ids[ids.length] = "cName";
ids[ids.length] = o.cName;
ids[ids.length] = "method";
ids[ids.length] = o.method;
ids[ids.length] = "role";
ids[ids.length] = o.role;
ids[ids.length] = "cSwitch";
ids[ids.length] = o.cSwitch;
ids[ids.length] = "roaming";
ids[ids.length] = o.roaming;
ids[ids.length] = 'apName';
ids[ids.length] = o.apName;
ids[ids.length] = "essid";
ids[ids.length] = o.essid;
return ids;
}
this.get = function(o, name) {
if(null == o)
return null;
switch (name) {
case "ip": return o.ip;
case "cName": return o.cName;
case "mac": return o.mac;
case "role": return o.role;
case "method": return o.method ;
case "roaming": return o.roaming;
case "cSwitch": return o.cSwitch;
case "apName": return o.apName;
case "essid": return o.essid;
default: return null;
}
}
this.fmt = function(o, name) {
if(null == o)
return null;
var out, url;
switch (name) {
case "ip": return o.ip;
case "cName": return o.cName;
case "mac":
if("" != o.cSwitch)
return "<a href='"+ArciHelper.buildFullUrl(o.cSwitch,"/screens/switch/switch_mon.html?mode=clients&class=all&mac="+o.mac)+"'>"+o.mac+"</a>";
else
return o.mac;
case "role": return o.role;
case "method": return o.method;
case "roaming": return o.roaming;
case "devtype" : return o.devtype;
case "apName": return o.apName;
case "essid": return o.essid;
case "cSwitch": return "<a href='https://"+o.cSwitch+":4343/screens/wmsi/monitor.summary.html'"+"'>"+o.cSwitch+"</a>"
default: return "&nbsp;";
}
}
this.details = function(o) {
return "";
}
}
function APFormatter() {
this.bValid = true;
this.ifs_data = WebUtil.getIfsIpaddr();
this.fmtId = function(o) {
if(null == o)
return null;
var ids = new Array();
ids[ids.length] = "apip";
ids[ids.length] = o.apip;
ids[ids.length] = "outerip";
ids[ids.length] = o.outerip;
ids[ids.length] = "lmsip";
ids[ids.length] = o.lmsip;
ids[ids.length] = "bg";
ids[ids.length] = o.bgmac;
ids[ids.length] = "a";
ids[ids.length] = o.amac;
ids[ids.length] = "wm";
ids[ids.length] = o.wm;
ids[ids.length] = "name";
ids[ids.length] = o.name;
ids[ids.length] = "apgroup";
ids[ids.length] = o.apgroup;
ids[ids.length] = "acpow";
ids[ids.length] = o.achan;
ids[ids.length] = "bgcpow";
ids[ids.length] = o.bgchan;
ids[ids.length] = "ahttype";
ids[ids.length] = o.ahttype;
ids[ids.length] = "bghttype";
ids[ids.length] = o.bghttype;
ids[ids.length] = "aradiotype";
ids[ids.length] = o.aradiotype;
ids[ids.length] = "bgradiotype";
ids[ids.length] = o.bgradiotype;
ids[ids.length] = "acl";
ids[ids.length] = o.acl;
ids[ids.length] = "bgcl";
ids[ids.length] = o.bgcl;
ids[ids.length] = "strap";
ids[ids.length] = o.strap;
ids[ids.length] = "status";
ids[ids.length] = o.status;
return ids;
}
this.get = function(o, name) {
if(null == o)
return null;
switch (name) {
case "apip": return o.apip;
case "outerip": return o.outerip;
case "lmsip": return o.lmsip;
case "bgmac": return o.bgmac;
case "amac": return o.amac;
case "wm": return o.wm;
case "name": return o.name;
case "apgroup": return o.apgroup;
case "type": return o.type;
case "loc": return o.loc;
case "acpow": return o.achan;
case "ahttype": return o.ahttype;
case "aradiotype": return o.aradiotype;
case "bgcpow": return o.bgchan;
case "bghttype": return o.bghttype;
case "bgradiotype": return o.bgradiotype;
case "acl": return o.acl;
case "bgcl": return o.bgcl;
case "strap": return o.strap;
case "status": return o.status;
default: return null;
}
}
this.fmt = function(o, name) {
if(null == o)
return null;
var aht = "";
var bht = "";
var astandard = "-";
var bstandard = "-";
if(o.ahttype != "none"){
if((o.ahttype).split("-")[0] == 'HT')
aht = 'n';
else if((o.ahttype).split("-")[0] == 'VHT')
aht = 'ac';
var origVal = (o.ahttype).split("-")[1];
var val = parseInt(origVal,10);
if(isNaN(val)) {
astandard = aht+"("+origVal+")";
}else{
astandard = aht+"("+val+"MHz)";
}
}
if(o.bghttype != "none"){
if((o.bghttype).split("-")[0] == 'HT')
bht = 'n';
if((o.bghttype).split("-")[0] == 'VHT')
bht = 'ac';
var origValb = (o.bghttype).split("-")[1];
var valb = parseInt(origValb,10);
if(isNaN(valb)) {
bstandard = bht+"("+origValb+")";
}else{
bstandard = bht+"("+valb+"MHz)";
}
}
var out, url;
var hostip = WebUtil.getRoutableIpaddr(window.location.hostname, o.lmsip, this.ifs_data);
switch (name) {
case "apip": return o.apip;
case "outerip": return o.outerip;
case "lmsip":
if("up" == o.status)
return "<a href='"+ArciHelper.buildFullUrl(hostip,"/screens/wmsi/monitor.summary.html?mode=summary")+"'>"+o.lmsip+"</a>";
else
return o.lmsip;
case "apgroup":
if( o.status == "up" )
return "<a href='"+ArciHelper.buildFullUrl(hostip,"/screens/switch/switch_mon.html?mode=wlan&group="+o.apgroup)+"'>"+o.apgroup+"</a>";
else
return o.apgroup;
case "loc":
if("up" == o.status)
return "<a href='"+ArciHelper.buildFullUrl(hostip,"/screens/switch/switch_mon.html?mode=wlan&loc="+o.loc+"&ip="+o.apip)+"'>"+o.loc+"</a>";
else
return o.loc;
case "a": return o.amac;
case "bg": return o.bgmac;
case "name":
if( o.status == "up")
return "<a href='"+ArciHelper.buildFullUrl(hostip,"/screens/switch/switch_mon.html?mode=wlan&name="+o.name+"&ip="+o.apip)+"'>"+o.name+"</a>";
else
return o.name;
case "type": return o.type;
case "acpow":
if(o.aradiotype == "disabled") {
return o.aradiotype;
} else {
return o.achan;
}
case "bgcpow":
if(o.bgradiotype == "disabled") {
return o.bgradiotype;
} else {
return o.bgchan;
}
case "ahttype":
if(o.aradiotype == "disabled") {
return o.aradiotype;
} else {
return astandard;
}
case "bghttype":
if(o.bgradiotype == "disabled") {
return o.bgradiotype;
} else {
return bstandard;
}
case "acl":
if(o.aradiotype == "disabled") {
return "0";
} else {
return o.acl;
}
case "bgcl":
if(o.bgradiotype == "disabled") {
return "0";
} else {
return o.bgcl;
}
case "strap": return o.strap;
case "status": return o.status;
case "probe-whack":  return "<input type=\"button\" class=\"button\" onClick='AllAps.clearAp(\""+o.amac+"\",\""+o.bgmac+"\",\""+o.wm+"\")' name=\"clear-probe\" value=\"Clear\">";
default: return "&nbsp;";
}
}
this.details = function(o) {
return "";
}
}
function AllApMon ()
{
this.aps = null;
this.pageSize = 10;
this.start = 0;
this.total = 0;
this.pageSizes = new Array(5, 10, 25, 50, 100, 1000);
this.sortCriteria = "";
this.refresher = null;
this.sname="";
this.sip="";
this.sloc="";
this.ipsec= false;
this.sorter1 = new SrchRsltTblI();
this.sorter1.sc = new Array("name", "asc", "apgroup", "asc", "status", "asc", "apip", "outerip", "asc", "type", "asc", "lmsip", "asc", "bgcpow", "asc", "bghttype", "asc", "acpow", "asc", "ahttype", "asc", "strap", "asc", "probe-whack");
this.sorter1.columns = new Array("name", "Name", "apgroup", "AP Group", "status", "Status", "apip", "AP IP", "outerip", "Outer AP IP", "type", "AP Type", "lmsip", "Switch IP", "bgcl", "2.4GHz clients",
"bgcpow", "2.4GHz channel", "bghttype", "2.4GHz standard", "acl", "5GHz clients", "acpow", "5GHz channel", "ahttype", "5GHz standard", "strap", "IPSEC", "probe-whack", "Actions");
this.sorter1.groupBy = null;
this.sorter1.groupBys = null;
this.sorter1.listener = "AllAps";
this.sorter1.formatter = new APFormatter();
this.sorter1.bValid = true;
this.srch= false;
this.gotoPage = function(start) {
this.searchAps(start);
return true;
}
this.getPageSize = function() {
return this.pageSize;
}
this.toggleSort = function(name) {
SrchH.scToggleII(this.sorter1.sc, this.sorter1.groupBy, name);
this.gotoPage();
}
this.populateAps = function() {
var div = WebUtil.nonConfigShow("apdisplay", false);
div.innerHTML = "";
var st= (this.srch)? "Hide Search" : "Search";
this.sorter1.bCheck = false;
var s = ApamSearch.genResultTable(
this.sorter1, this.aps, null, "ap-search-result-table",
this.sorter1.listener, this.start, this.pageSizes, this.pageSize,
this.aps.length, this.total);
div.innerHTML =  "<DIV class='containerheader' id='searchlink'><H3 align='left'>Global APs</H3><A class='searchagain' href='javascript:void(AllAps.toggleSearch())' style='right:15px'>"+st+"</A></DIV>";
div.innerHTML += s;
WebUtil.nonConfigShow("apdisplay", true);
if(null != this.refresher)
clearTimeout(this.refresher);
this.refresher = setTimeout("NetMon.display(\"All Access Points\", " + "\"" + this.status + "\")", 60000);
var tableObj = document.getElementById("ap-search-result-table");
tableObj.className = "datatable monitor_accesspoints zebrastrip";
}
this.toggleSearch = function()
{
WebUtil.nonConfigShow('displayArea', false);
var vm = document.getElementById("searchcontainer");
if(vm.style.display == '') {
var sl = WebUtil.nonConfigShow("searchlink", false);
this.title = sl.innerHTML = "<H3 align='left'>Global APs</H3><A class='searchagain' href='javascript:void(AllAps.toggleSearch())' style='right:15px'>Search</A>";
this.srch= false;
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", false);
}
else {
var sl = WebUtil.nonConfigShow("searchlink", false);
this.title = sl.innerHTML = "<H3 align='left'>Global APs</H3><A class='searchagain' href='javascript:void(AllAps.toggleSearch())' style='right:15px'>Hide Search</A>";
this.srch= true;
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", true);
WebUtil.sortOptions(document.getElementsByName("apgroup")[0]);
WebUtil.sortOptions(document.getElementsByName("down-status")[0]);
}
WebUtil.nonConfigShow('displayArea', true);
}
this.showSearch = function(status)
{
var apGroupArr = ApUtil.getApGroup();
var tableHTML = "<DIV id=\"searchcontainer\" class='genericcontainer'>";
tableHTML += "<DIV id='searchcnlnk' class='containerheader'><H3>AP Selection</H3><A class='searchagain' href='javascript:void(AllAps.toggleSearch())' style='right:15px'>Hide Search</A></DIV>";
tableHTML += "<form id=\"gblform\">";
tableHTML +="<table id=\"gbl-search-table\" cellspacing=\"0\" class='datatable'>";
tableHTML +="<tbody><tr><td nowrap class='labelcell'>AP Name</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"apname\" value=\""+this.sname+"\"></td>";
tableHTML +="<td nowrap class='labelcell'>AP Group</TD>";
tableHTML += "<td nowrap><select name='apgroup' onChange='AllAps.searchAps(0)'>";
tableHTML += "<option value='any'>Any</option>";
for( var i=0; i<apGroupArr.length; i++ ) {
tableHTML += "<option value='"+apGroupArr[i].name+"'"
if (this.apgroup==apGroupArr[i].name)
tableHTML +="SELECTED";
tableHTML +=">"+apGroupArr[i].name+"</option>";
}
tableHTML += "</select></td>";
tableHTML +="<td nowrap class='labelcell'>Status</TD>";
tableHTML +="<td nowrap><select name=\"down-status\" onChange=\"AllAps.searchAps(0)\">"
tableHTML +="<OPTION value=\"up\" ";
if (status=="up")
tableHTML +="SELECTED";
tableHTML +=">Up";
tableHTML +="<OPTION value=\"down\" ";
if (status=="down")
tableHTML +="SELECTED";
tableHTML +=">Down";
tableHTML +="<OPTION value=\"\" ";
if (status==""||status=="any")
tableHTML +="SELECTED";
tableHTML +=">Any";
tableHTML += "</select></td></tr>";
tableHTML += "<TR><TD nowrap class='labelcell'>AP IP Address</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"ipaddress\" value=\""+this.sip+"\"></TD></TR>";
tableHTML +="<tr><TD align='center' colspan='4'>Number of results per page: ";
tableHTML +="<SELECT name=\".input.page-size\" onChange=\"AllAps.searchAps(0)\">";
tableHTML +="<OPTION value=\"5\">5";
tableHTML +="<OPTION value=\"10\" selected>10";
tableHTML +="<OPTION value=\"25\">25";
tableHTML +="<OPTION value=\"50\">50";
tableHTML +="<OPTION value=\"100\">100";
tableHTML +="<OPTION value=\"1000\">1000";
tableHTML +="</SELECT>&nbsp;";
tableHTML += "<INPUT type=\"button\" class=\"button\"";
tableHTML += " onClick=\"AllAps.searchAps(0)\" name=\"Search\" value=\"Search\">";
tableHTML += "&nbsp;<INPUT type=\"button\" class=\"button\"";
tableHTML +=" name=\"Reset\" value=\"Reset\" onClick=\"NetMon.reset()\"></td></tr>";
tableHTML += "</TBODY></TABLE></form></DIV>";
return tableHTML;
}
this.searchAps = function(start) {
this.start = (isFinite(start) && start > 0) ? start : 0;
var t = document.getElementById("ap-search-result-table");
if (t) {
JsxwTableHelper.init(t);
var pageSize = parseInt(t._o_iget("page-size"));
if (!isFinite(pageSize)) pageSize = 10;
if(pageSize != this.pageSize) {
this.pageSize = pageSize;
this.start = 0;
document.getElementsByName(".input.page-size")[0].value = pageSize;
}
}
this.getNetworkAps();
WebUtil.nonConfigShow("displayArea", true);
this.populateAps();
var t = document.getElementById("ap-search-result-table");
if (t)
JsxwTableHelper.init(t);
}
this.getNetworkAps = function(srcApname) {
var vlanips = new Array();
var dr = WebUtil.executeCommand("show vlan status");
if(null != dr) {
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && mr.ts[0] && mr.ts[0].rows.length) {
for(inti = 0; inti < mr.ts[0].rows.length; inti++) {
var vip = mr.ts[0].rows[inti][1].split("/");
if(vip && vip[0])
vlanips[vlanips.length] = vip[0];
}
}
}
function checkInterfaceIps(ip)
{
for(var intk = 0; intk < vlanips.length; intk++) {
if(ip == vlanips[intk])
return window.location.hostname;
}
return ip;
}
var x = document.getElementsByName(".input.page-size");
if (x && x.length > 0) this.pageSize = parseInt(x[0].value);
if (this.pageSize <= 0) this.pageSize = 10;
x = document.getElementsByName("down-status");
if (x && x.length > 0) this.status = JsspCore.trim(x[0].value);
if (this.status == null) this.status = "";
if(srcApname != undefined){
this.sname = JsspCore.trim(srcApname);
}else{
x = document.getElementsByName("apname");
if (x && x.length > 0) this.sname = JsspCore.trim(x[0].value);
}
if (this.sname == null) this.sname = "";
x = document.getElementsByName('apgroup');
if( x && x.length > 0 ) this.apgroup = JsspCore.trim(x[0].value );
if( this.apgroup == null ) this.apgroup = "";
x = document.getElementsByName("ipaddress");
if (x && x.length > 0) this.sip = JsspCore.trim(x[0].value);
if (this.sip == null) this.sip = "";
var args = "opcode=wlm-search";
args += "&class=" + (!AllAps.ipsec ? "probes" : "straps");
args += "&start=" + this.start;
args += "&page-size=" + this.pageSize;
if (this.status && this.status.length > 0)
args += "&status=" + escape(this.status);
if (this.sname && this.sname.length > 0)
args += "&name=" + escape(this.sname);
if( this.apgroup && this.apgroup.length > 0 ) {
if( this.apgroup != "any" )
args += "&apgroup=" + escape(this.apgroup);
}
if (this.sip && this.sip.length > 0)
args += "&ip=" + escape(this.sip);
args += "&sort-criteria="+escape(SrchH.scToString(this.sorter1.sc));
var r = WmsHelper.httpGet(args);
if (r.status != 200 || !r.ok) {
alert("Can't query server: " + r.reason);
return;
}
this.total = 0;
if ((x = r.dom.getElementsByTagName("total")) && x.length > 0) {
this.total = WmsHelper.nodeToInt(x[0]);
}
this.aps = new Array();
var aps = r.dom.getElementsByTagName("ap");
var dash = "-";
for (var i = 0; aps && i < aps.length; i++) {
var o = this.aps[this.aps.length] = new Object();
for (var j = aps[i].firstChild; j; j = j.nextSibling) {
switch (j.tagName) {
case "name": o.name = WmsHelper.nodeToString(j); break;
case "apgroup": o.apgroup = WmsHelper.nodeToString(j); break;
case "amac": o.amac = WmsHelper.nodeToString(j); break;
case "ahttype": o.ahttype = WmsHelper.nodeToString(j); break;
case "aradiotype": o.aradiotype = WmsHelper.nodeToString(j); break;
case "bgmac": o.bgmac = WmsHelper.nodeToString(j); break;
case "bghttype": o.bghttype = WmsHelper.nodeToString(j); break;
case "bgradiotype": o.bgradiotype = WmsHelper.nodeToString(j); break;
case "wired_mac": o.wm = WmsHelper.nodeToString(j); break;
case "loc":
o.loc = WmsHelper.formatLocation(WmsHelper.nodeToInt(j)); break;
case "status": o.status = this.setCPSecLink(WmsHelper.nodeToString(j)); break;
case "ip": o.apip = WmsHelper.nodeToString(j); break;
case "outerip":
o.outerip = WmsHelper.nodeToString(j);
if(o.outerip == "0.0.0.0") o.outerip = "N/A";
break;
case "type": o.type = WmsHelper.nodeToString(j); break;
case "lms": o.lmsip = WmsHelper.nodeToString(j);
break;
case "acl": o.acl = WmsHelper.nodeToInt(j); break;
case "ach":
if ((o.achan = WmsHelper.nodeToInt(j)) <= 0)
o.achan = "";
break;
case "gcl": o.bgcl = WmsHelper.nodeToInt(j); break;
case "gch":
if ((o.bgchan = WmsHelper.nodeToInt(j)) <= 0)
o.bgchan = "";
break;
case "ipsec":
o.strap = WmsHelper.nodeToString(j);
o.strap = o.strap == "0" ? "Disabled" : "Enabled";
break;
}
}
if( o.status == "down" ) {
o.ahttype = "none";
o.aradiotype = dash;
o.acl = dash;
o.achan = dash;
o.bgcl = dash;
o.bghttype = "none";
o.bgradiotype = dash;
o.bgchan = dash;
o.strap = dash;
}
}
return;
}
this.setCPSecLink=function(x)
{
if (x.match("denied")) {
return "<A href='/screens/switch/config_cpwhitelist.html'>"+x+"</A>";
} else {
return x;
}
}
this.clearAp = function(amac, bgmac, wired_mac)
{
var warn_msg = "This will remove the AP entry from the database. The configuration will not be affected.  Proceed?"
if (!confirm(warn_msg))
{
return;
}
if (amac)
{
cmd = "clear wms probe "+amac;
var dr = WebUtil.executeCommand(cmd);
}
if (bgmac)
{
cmd = "clear wms probe "+bgmac;
var dr = WebUtil.executeCommand(cmd);
}
if(wired_mac) {
cmd = "clear gap-db wired-mac "+wired_mac;
var dr = WebUtil.executeCommand(cmd);
}
NetMon.display("All Access Points", this.status);
return;
}
}
AllAps = new AllApMon();
function NetworkMonitor ()
{
this.status = "up";
this.refresher = null;
this.clients = null;
this.totalClients=0;
this.pageSize = 10;
this.start = 0;
this.pageSizes = new Array(5, 10, 15);
this.sortCriteria = "";
this.sorter = new SrchRsltTblI();
this.sorter.sc = new Array("cName", "asc","devtype","asc", "mac", "asc", "ip", "asc", "role", "asc",
"apName","asc","essid","asc","cSwitch", "asc","method", "asc","roaming", "asc" );
this.sorter.columns = new Array("cName", "User Name","devtype","Device Type", "mac", "MAC Address", "ip", "Client IP", "role", "User Role",
"apName","AP Name","essid","Essid","cSwitch", "Current "+WebUtil.switchKeyword, "method", "Auth Type", "roaming", "Roaming Status");
this.sorter.groupBy = null;
this.sorter.groupBys = null;
this.sorter.listener = "NetMon";
this.sorter.formatter = new ClientFormatter();
this.sorter.bValid = true;
this.authmeth = new Array("","dot1x","mac","stateful-dot1x","vpn","web","dot1x-machine");
this.phyType=new Array("","a","b","g");
this.opType=new Array("","or","not");
this.user = "";
this.phy=0;
this.mac = "";
this.ip =  "";
this.role = "";
this.method = 0;
this.essid= "";
this.bssid="";
this.cSwitch = "";
this.apName="";
this.devtype="";
this.srch= true;
this.op=0;
this.macRegExp2 = new RegExp("^[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}$");
this.rInfo="Global Clients";
this.cloneClients = function() {
var clone = new Array();
for (var i = 0; i < this.clients.length; i++) {
var rowData = new Object();
for (var field in this.clients[i]) {
rowData[field] = this.clients[i][field];
}
clone[clone.length] = rowData;
}
return clone;
}
this.getSoftwareVersion = function()
{
var dr = WmsHelper.doCliII("softwareVersion");
if(null == dr)
return "";
var lines = dr.result.split("\n");
var w = lines[1].split(" ");
return (w && w[4])? w[4] : "";
}
this.getLpbkIp = function () {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+
"?show switch ip")
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (dataNode == null || WebUtil.isError (dataNode))
{
alert ("Error getting information:" + WebUtil.isError (dataNode));
return;
}
if (dataNode.childNodes.length>0 && dataNode.childNodes[1]!=null) {
var lpbkStr = dataNode.childNodes[1].firstChild.nodeValue;
var lpbkIpStr = dataNode.childNodes[0].firstChild.nodeValue;
var regexp = new RegExp("Switch IP Address: (.*)");
if (lpbkStr.match("Loopback interface") && lpbkIpStr.match(regexp)) {
return RegExp.$1;
}
return null;
}
}
this.getNetworkSwitches = function( page, i_status )
{
if(i_status == null)
this.status="any";
else
this.status=i_status;
var pageNo = ( page == null ) ? 1 : page;
var s = "<DIV class='genericcontainer'>";
s += "<DIV class='containerheader'><H3> Network "+WebUtil.switchKeywords+" </H3></DIV>";
s += "<TABLE class='datatable zebrastrip'><TBODY>";
var xDoc = WebUtil.execXml("/screens/wmsi/master_key.xml");
var dataNode = WebUtil.getResult(xDoc);
var durl = "/screens/wmsi/monitoring.html";
var mr=null, inti=0, ixh=0, murl = durl;
if(dataNode && dataNode.childNodes.length > 0) {
murl += "?mlcl_redir=" + dataNode.childNodes[0].nodeValue;
}
dr = WebUtil.executeCommand("show switches " + pageNo);
if(null == dr) {
return "";
}
if((mr = WebUtil.parseCliTable(dr)) == null) {
return "";
}
if(null != mr[0] && null != mr[0].rows) {
s += "<TR class='lightrow'>";
for(inti=0; inti<mr[0].th.length; inti++) {
s += "<TH>"+mr[0].th[inti]+"</TH>";
}
s += "</TR>";
var __status_idx = mr[0].thixs["Status"];
var __model_idx  = mr[0].thixs["Type"];
var modelIndex  = mr[0].thixs["Model"];
for(inti = 0; inti < mr[0].rows.length; inti++) {
var r = mr[0].rows[inti];
var modelName=r[modelIndex];
var hostip = r[0];
var reurl = durl;
if (this.lpbkip && hostip == this.lpbkip) {
hostip = location.hostname;
}
if(this.status != "any" && this.status != r[__status_idx]) continue;
if(WmsPermissions.role == "read-only" || (r[__model_idx] != "local" && r[__model_idx] != "master" && r[3] != "standby")) {
reurl = murl;
}
if(WebUtil.isSwitch(modelName)) {
if(dataNode && dataNode.childNodes.length > 0)
reurl= "/screens/wmsi/monitoring.html?mlcl_redir=" + dataNode.childNodes[0].nodeValue+"#cv_summary";
else
reurl= "/";
}
s += "<TR>";
for(ixh=0; ixh<mr[0].th.length; ixh++) {
switch(ixh) {
case 0:
s+="<TD><a href='#' onclick='window.open(\"" +ArciHelper.buildFullUrl(r[ixh],reurl)+"\")'>"+r[ixh]+"</a></TD>";
break;
default:
s += "<TD>" + r[ixh] + "</TD>";
break;
}
}
s += "</TR>";
}
}
s += "</TBODY></TABLE></DIV><p></p><p></p>";
return s;
}
this.getNwSwLinkFooter = function( currPageNo ) {
var strHtml = "<div align='center'>";
var xDoc = WebUtil.executeCommand( "show switches summary" );
var pageSize = 100;
var dataNode = xDoc.getElementsByTagName('data');
for( var i=0; i< dataNode.length; i++ ) {
var nodeStr = dataNode[i].childNodes[0].nodeValue;
if( nodeStr.toLowerCase().match( "number of local switches" ) != null ) {
var nodeStrArr = nodeStr.split(':');
var totalSwitchNo= parseInt( nodeStrArr[1] ) + 1;
break;
}
}
var numberOfPage = Math.ceil( totalSwitchNo / pageSize );
if (numberOfPage==1) {
strHtml += "</div>";
return strHtml;
}
strHtml += ( currPageNo == 1 ) ? "" : "<a href='/screens/switch/switch_mon.html?mode=nwswitches&page="+(currPageNo-1)+"'><< Prev</a>";
for( var j=1; j<= numberOfPage; j++ )
strHtml += ( currPageNo != j ) ? "&nbsp;<a href='/screens/switch/switch_mon.html?mode=nwswitches&page="+j+"'>" + j + "</a>&nbsp;" : "&nbsp;<b>"+j+"</b>&nbsp;";
strHtml += ( currPageNo == numberOfPage ) ? "" : "<a href='/screens/switch/switch_mon.html?mode=nwswitches&page="+(currPageNo+1)+"'>Next >></a>";
strHtml += "</div>";
return strHtml;
}
this.getAuthMethSelect = function()
{
var tableHTML ="<SELECT name=\"method\">";
for(var inti = 0; inti < this.authmeth.length; inti++) {
tableHTML +="<OPTION value="+inti;
if(inti == this.method)
tableHTML += " selected";
tableHTML += ">"+this.authmeth[inti];
}
tableHTML +="</SELECT>";
return tableHTML;
}
this.getPhySelect = function()
{
var tableHTML ="<SELECT name=\"phy\">";
for(var i = 0; i < this.phyType.length; i++) {
tableHTML +="<OPTION value="+i;
if(i == this.phy)
tableHTML += " selected";
tableHTML += ">"+this.phyType[i];
}
tableHTML +="</SELECT>";
return tableHTML;
}
this.getOpSelect = function()
{
var tableHTML ="<SELECT name=\"op\">";
for(var i = 0; i < this.opType.length; i++) {
tableHTML +="<OPTION value="+i;
if(i == this.op)
tableHTML += " selected";
tableHTML += ">"+this.opType[i];
}
tableHTML +="</SELECT>";
return tableHTML;
}
this.reset = function()
{
var div = document.getElementById("gblform");
if(div)
div.reset();
var selectEle = document.getElementsByName("apgroup")[0];
if(selectEle) {
var optArray = selectEle.children;
for(var i=0;i<optArray.length;i++){
var ele = optArray[i];
if(ele.value == "any"){
selectEle.options[i].selected  = true;
}
}
}
document.getElementsByName("apname")[0].value ="";
document.getElementsByName("ipaddress")[0].value ="";
var selectEle = document.getElementsByName("down-status")[0];
if(selectEle) {
var optArray = selectEle.children;
for(var i=0;i<optArray.length;i++){
var ele = optArray[i];
if(ele.value == ""){
selectEle.options[i].selected  = true;
}
}
}
}
this.searchOnEnterKey = function(mozchar){
if(typeof(mozchar)!='undefined')
var KeyID = mozchar;
else
var KeyID = (window.event) ? event.keyCode : e.keyCode
if(KeyID == 13)
NetMon.searchClient();
else
return;
}
this.showSearch = function()
{
var tableHTML = "<DIV id=\"searchcontainer\" class='genericcontainer'>";
tableHTML += "<DIV id='searchcnlnk' class='containerheader'><H3>Client Selection</H3><A class='searchagain' href='javascript:void(NetMon.toggleSearch())' style='right:15px'>Hide Search</A></DIV>";
tableHTML += "<form id=\"gblform\">";
tableHTML +="<table id=\"gbl-search-table\" cellspacing=\"0\" class='datatable'>";
tableHTML +="<tbody><tr><td nowrap class='labelcell'>Phy Type</TD>";
tableHTML +="<td nowrap>"+this.getPhySelect()+"</TD>";
tableHTML +="<TD nowrap class='labelcell'>MAC Address</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"umac\" value=\""+this.mac+"\" onKeyUp='NetMon.searchOnEnterKey(event.which);'></TD></tr>";
tableHTML +="<tbody><tr><td nowrap class='labelcell'>User Name</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"user\" value=\""+this.user+"\" onKeyUp='NetMon.searchOnEnterKey(event.which);'></td>";
tableHTML += "<TD nowrap class='labelcell'>IP Address</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"ipaddress\" value=\""+this.ip+"\" onKeyUp='NetMon.searchOnEnterKey(event.which);'></TD></TR>";
tableHTML +="<TR><TD nowrap class='labelcell'>Role</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"role\" value=\""+this.role+"\" onKeyUp='NetMon.searchOnEnterKey(event.which);'></TD>";
tableHTML += "<TD nowrap class='labelcell'>Auth Type</TD>";
tableHTML +="<td nowrap>"+this.getAuthMethSelect()+"</TD></TR>";
tableHTML +="<TR><TD nowrap class='labelcell'>AP Name</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"apName\" value=\""+this.apName+"\" onKeyUp='NetMon.searchOnEnterKey(event.which);'></TD>";
tableHTML += "<TD nowrap class='labelcell'>ESSID</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"essid\" value=\""+this.essid+"\" onKeyUp='NetMon.searchOnEnterKey(event.which);'></TD></TR>";
tableHTML +="<TR><TD nowrap class='labelcell'>BSSID</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"bssid\" value=\""+this.bssid+"\" onKeyUp='NetMon.searchOnEnterKey(event.which);'></TD>";
tableHTML += "<TD nowrap class='labelcell'>Current " +WebUtil.switchKeyword+"</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"cSwitch\" value=\""+this.cSwitch+"\" onKeyUp='NetMon.searchOnEnterKey(event.which);'></TD></TR>";
tableHTML += "<TR><TD nowrap class='labelcell'>Query Operator</TD>";
tableHTML +="<td nowrap>"+this.getOpSelect()+"</TD>";
tableHTML += "<TD nowrap class='labelcell'>Device Type</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"devtype\" value=\""+this.devtype+"\" onKeyUp='NetMon.searchOnEnterKey(event.which);'></TD></TR>";
tableHTML +="<tr><TD align='center' colspan='4'>Number of results per page: ";
tableHTML +="<SELECT name=\".input.page-size\" onChange=\"NetMon.gotoPage(0)\">";
tableHTML +="<OPTION value=\"5\">5";
tableHTML +="<OPTION value=\"10\" selected>10";
tableHTML +="<OPTION value=\"15\">15";
tableHTML +="</SELECT>&nbsp;";
tableHTML += "<INPUT type=\"button\" class=\"button\" id=\"search\"";
tableHTML += " onClick=\"NetMon.searchClient()\" name=\"Search\" value=\"Search\">";
tableHTML += "&nbsp;<INPUT type=\"button\" class=\"button\"";
tableHTML +=" name=\"Reset\" value=\"Reset\" onClick=\"NetMon.reset()\"></td></tr>";
tableHTML += "</TBODY></TABLE></form></DIV>";
tableHTML += "<DIV class='genericcontainer' id='stationdisplay'></DIV>";
return tableHTML;
}
this.toggleButtons= function(b)
{
var b1= document.getElementById("search");
if(b1!=null)
b1.disabled=b;
}
this.searchClient=function()
{
this.getNetworkClients(true);
}
this.populateClients = function()
{
var div = WebUtil.nonConfigShow("stationdisplay", false);
div.innerHTML = "";
var st= (this.srch)? "Hide Search" : "Search";
SrchH.sort(this.clients, this.sorter.sc, this.sorter.formatter);
this.sorter.bCheck = false;
this.pageSize=parseInt(document.getElementsByName(".input.page-size")[0].value);
var l = this.start + this.pageSize;
if (l > this.totalClients)
{
l = this.totalClients - this.start;
}
else
{
l = this.pageSize;
}
var subar = this.cloneClients().slice(this.start, this.start+l);
for (var i = 0; i < subar.length; i++) {
if (subar[i].essid) {
subar[i].essid = WebUtil.parseESSIDwithSpaces(subar[i].essid);
}
}
var s = ApamSearch.genResultTable(this.sorter, subar, null, "client-search-result-table", this.sorter.listener,
this.start, this.pageSizes, this.pageSize, subar.length, this.totalClients);
div.innerHTML =  "<DIV class='containerheader' id='searchlink'><H3 align='left' id ='rInfo'>"+this.rInfo+"</H3><A class='searchagain' href='javascript:void(NetMon.toggleSearch())' style='right:15px'>"+st+"</A></DIV>";
div.innerHTML += s;
WebUtil.nonConfigShow("stationdisplay", true);
}
this.getNetworkClients = function(sflag)
{
this.clients = new Array();
var cmd = "show global-user-table list";
if(sflag != null && sflag == true) {
this.start = 0;
}
this.op=document.getElementsByName("op")[0].value;
this.user = document.getElementsByName("user")[0].value;
this.mac = document.getElementsByName("umac")[0].value;
this.ip = document.getElementsByName("ipaddress")[0].value;
this.role =  document.getElementsByName('role')[0].value;
this.method =  document.getElementsByName('method')[0].value;
this.apName=  document.getElementsByName('apName')[0].value;
this.essid =  document.getElementsByName('essid')[0].value;
this.cSwitch= document.getElementsByName("cSwitch")[0].value;
this.phy=document.getElementsByName('phy')[0].value;
this.bssid=document.getElementsByName('bssid')[0].value;
this.pageSize=parseInt(document.getElementsByName(".input.page-size")[0].value);
this.devtype=document.getElementsByName('devtype')[0].value;
if(this.op!=0 && this.op!=null)
{
cmd=cmd+" "+this.opType[this.op];
}
if(this.user!=""&& this.user!=null)
{
var regEx = /\+/gi;
if(this.user.match(regEx)) {
var userStr = escape(this.user).replace(/\+/g, "%2B")
} else {
var userStr = escape(this.user);
}
cmd=cmd+" name "+"\""+userStr+"\"";
}
if(this.mac!="" && this.mac!=null)
{
if(!this.mac.match(this.macRegExp2))
{
alert("Invalid input for MAC address!");
return;
}
cmd=cmd+" mac "+this.mac;
}
if(this.ip!="" && this.ip!=null)
{
if(!WebUtil.validateIPv4(this.ip)=="")
{
alert("Invalid input for IP Address");
return;
}
cmd=cmd+" ip "+this.ip;
}
if(this.role!="" && this.role!=null)
{
cmd=cmd+" role "+"\""+this.role+"\"";
}
if(this.devtype!="" && this.devtype!=null)
{
cmd=cmd+" devtype "+"\""+this.devtype+"\"";
}
if(this.method!=0 && this.method!=null)
{
cmd=cmd+" authentication-method "+this.authmeth[this.method];
}
if(this.phy!=0 && this.phy!=null)
{
cmd=cmd+" phy-type "+this.phyType[this.phy];
}
if(this.apName!="" && this.apName!=null)
{
cmd=cmd+" ap-name "+"\""+this.apName+"\"";
}
if(this.essid!="" && this.essid!=null)
{
cmd=cmd+" essid "+"\""+this.essid+"\"";
}
if(this.cSwitch!="" && this.cSwitch!=null)
{
if(!WebUtil.validateIPv4(this.cSwitch)=="")
{
alert("Invalid input for Current "+WebUtil.switchKeyword+". It should be a valid IP address.");
return;
}
cmd=cmd+" current-switch "+this.cSwitch;
}
if(this.bssid!="" && this.bssid!=null)
{
if(!this.bssid.match(this.macRegExp2))
{
alert("Bssid should be a valid MAC address!");
return;
}
cmd=cmd+" bssid "+this.bssid;
}
this.toggleButtons(true);
var dr = WebUtil.executeCommand(cmd);
if(this.refresher== null)
{
progDialog.setContent("","Please wait...<br/>Retrieving All WLAN Clients data.");
progDialog.show(15,40);
}
if(null == dr)
{
progDialog.hide();
if(this.refresher!=null)
clearTimeout(this.refresher);
this.refresher=null;
return "";
}
var mr = ApamSearch.parseCliTable(dr);
if(mr.ts.length==0)
{
var m="";
for(var i=0;i<mr.rs.length;i++)
m=m+mr.rs[i];
if(m.match(new RegExp("^The master.* is collecting information from local.*$")))
m=m.split(".")[0];
else
{
progDialog.hide();
alert(m);
return;
}
progDialog.setContent("",m+".Please wait...");
this.refresher = setTimeout("NetMon.getNetworkClients()", 10000);
return;
}
if(null != mr) {
if(null != mr.ts[0] && null != mr.ts[0].rows) {
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
var o = this.clients[this.clients.length] = new Object();
o.ip = r[0];
o.mac = r[1];
o.cName = r[2];
o.cSwitch = r[3];
o.role = r[4];
o.age = r[5];
o.method=r[6];
o.vpn=r[7];
o.apName=r[8];
o.roaming=r[9];
o.essid=r[10];
o.bssid=r[11];
o.phy=r[12];
o.profile=r[13];
o.devtype=r[14];
}
}
if(null != mr.rs && null != mr.rs[2])
this.totalClients=this.clients.length;
}
if(this.refresher!=null)
clearTimeout(this.refresher);
this.refresher=null;
progDialog.hide();
this.populateClients();
var d=document.getElementById("rInfo");
if(null!=mr.rs && null!=mr.rs[1])
this.rInfo="Global Clients"+"("+mr.rs[1]+")";
else
this.rInfo="Global Clients";
d.innerHTML=this.rInfo;
this.toggleButtons(false);
}
this.showWmsRouLocal = function(mode)
{
var div = WebUtil.nonConfigShow("displayArea", false);
ApView.createSideTree(mode);
div.innerHTML ="<DIV><H2 class='sectiontitle'><em> "+WebUtil.switchKeyword+" </em> > "+mode+"</H2></DIV>";
div.innerHTML += this.getWmsRouters("");
WebUtil.nonConfigShow("displayArea", true);
}
this.showSrchAps = function (_mode,apname)  {
var div = WebUtil.nonConfigShow("displayArea", false);
ApView.createSideTree(_mode);
div.innerHTML ="<DIV><H2 class='sectiontitle'><em> Network </em> > "+_mode+"</H2></DIV>";
div.innerHTML += AllAps.showSearch();
div.innerHTML += "<DIV class='genericcontainer' id='apdisplay'>" +
"</DIV>";
AllAps.getNetworkAps(apname);
AllAps.populateAps();
WebUtil.nonConfigShow("displayArea", true);
if(!AllAps.srch)
AllAps.toggleSearch();
}
this.getWmsRouters = function(configMode)
{
var s = "<DIV class='genericcontainer'>";
s += "<DIV class='containerheader'><H3> All Routers </H3></DIV>";
s += "<TABLE class='datatable zebrastrip'><TBODY>";
s += "<TR><TH>Router MAC</TH><th>AP</th></TR>"
var hostUrl = window.location;
var dr = WebUtil.executeCommand("show wms routers");
if(null == dr) {
return "";
}
var  mr = ApamSearch.parseCliTable(dr);
if(mr.ts.length > 0){
if(null != mr && null != mr.ts[0].rows) {
for(var i =0;i< mr.ts.length;i++){
var str = mr.ts[i].name;
var tmpStr = str.split(" ");
var aplink = "";
for(var inti = 0; inti < mr.ts[i].rows.length; inti++) {
var wap = mr.ts[i].rows[inti];
s += "<TR><TD valign='top'>" + wap[0] + "</TD>";
s += "<TD>";
if(configMode == "Network")
s += "<a href='"+ArciHelper.buildFullUrl(hostUrl.hostname,"/screens/switch/switch_mon.html?mode=allAp&name="+wap[1])+"'>"+wap[1]+"</a>";
else
s += "<a href='"+ArciHelper.buildFullUrl(hostUrl.hostname,"/screens/switch/switch_mon.html?mode=wlan&name="+wap[1])+"'>"+wap[1]+"</a>";
s += "</TD></TR>";
}
}
}
}
s += "</TBODY></TABLE></DIV><p></p><p></p>";
return s;
}
this.display = function(mode, status)
{
var div = WebUtil.nonConfigShow("displayArea", false);
ApView.createSideTree(mode);
div.innerHTML ="<DIV><H2 class='sectiontitle'><em> Network </em> > "+mode+"</H2></DIV>";
if(null != mode.match(WebUtil.switchKeywords)) {
var q = new JsxwQuery();
var page = parseInt( q.getValue("page") );
page = isNaN( page ) ? 1 : page;
div.innerHTML += this.getNetworkSwitches( page, status );
div.innerHTML += this.getNwSwLinkFooter( page );
WebUtil.nonConfigShow("displayArea", true);
}else if(null != mode.match("Routers")) {
div.innerHTML += this.getWmsRouters("Network");
WebUtil.nonConfigShow("displayArea", true);
}
else if(null != mode.match("Wired Access")) {
div.innerHTML += AllGps.showSearch();
this.status = status;
AllGps.ipsec= (null == mode.match("IPSEC"))? false: true;
div.innerHTML += AllGps.getNetworkGPs(status);
WebUtil.nonConfigShow("displayArea", true);
AllGps.populateGps(status);
if(!AllGps.srch)
AllGps.toggleSearch();
}
else if(null != mode.match("Access")) {
div.innerHTML += AllAps.showSearch(status);
this.status = status;
AllAps.ipsec= (null == mode.match("IPSEC"))? false: true;
div.innerHTML += "<DIV class='genericcontainer' id='apdisplay'>" +
"</DIV>";
AllAps.searchAps(0);
if(!AllAps.srch)
AllAps.toggleSearch();
}
else if(null != mode.match("Clients")) {
div.innerHTML += this.showSearch();
WebUtil.nonConfigShow("displayArea", true);
this.getNetworkClients();
this.populateClients();
}
else
return;
}
this.toggleSearch = function()
{
WebUtil.nonConfigShow('displayArea', false);
var vm = document.getElementById("searchcontainer");
var sl = WebUtil.nonConfigShow("searchlink", false);
if(sl==null)
return;
if(vm.style.display == '') {
this.title = sl.innerHTML = "<H3 align='left'>"+this.rInfo+"</H3><A class='searchagain' href='javascript:void(NetMon.toggleSearch())' style='right:15px'>Search</A>";
this.srch= false;
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", false);
}
else {
this.title = sl.innerHTML = "<H3 align='left'>"+this.rInfo+"</H3><A class='searchagain' href='javascript:void(NetMon.toggleSearch())' style='right:15px'>Hide Search</A>";
this.srch= true;
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", true);
}
WebUtil.nonConfigShow('displayArea', true);
}
this.gotoPage = function(start) {
if (start < 0 || !isFinite(start)) {
start = this.start;
if (start < 0 || !isFinite(start))
start = 0;
}
this.start = start;
var t = document.getElementById("client-search-result-table");
JsxwTableHelper.init(t);
var pageSize = parseInt(t._o_iget("page-size"));
if (!isFinite(pageSize)) pageSize = 10;
if(pageSize != this.pageSize) {
this.pageSize = pageSize;
this.start = 0;
document.getElementsByName(".input.page-size")[0].value = pageSize;
}
this.start = Math.floor(this.start / this.pageSize) * this.pageSize;
this.populateClients();
return true;
}
this.getPageSize = function() {
return this.pageSize;
}
this.toggleSort = function(name) {
SrchH.scToggleII(this.sorter.sc, this.sorter.groupBy, name);
this.gotoPage();
}
this.lpbkip = this.getLpbkIp();
}
NetMon = new NetworkMonitor();
