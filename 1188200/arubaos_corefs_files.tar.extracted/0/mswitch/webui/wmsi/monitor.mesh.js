function AllMeshFormatter(listener) {
this.listener = listener;
this.ifs_data = WebUtil.getIfsIpaddr();
this.fmtId = function(obj) {
if(!obj) return null;
var ids = new Array();
ids[ids.length] = "name";
ids[ids.length] = obj.name;
ids[ids.length] = "group";
ids[ids.length] = obj.group;
ids[ids.length] = "status";
ids[ids.length] = obj.status;
ids[ids.length] = "ipaddr";
ids[ids.length] = obj.ipaddr;
ids[ids.length] = "aptype";
ids[ids.length] = obj.aptype;
ids[ids.length] = "swipaddr";
ids[ids.length] = obj.swipaddr;
ids[ids.length] = "role";
ids[ids.length] = obj.role;
ids[ids.length] = "action";
ids[ids.length] = "";
return ids;
}
this.get = function(obj, name) {
if(!obj) return null;
var out, url;
switch(name) {
case "name": return obj.name; break;
case "group": return obj.group; break;
case "status": return obj.status; break;
case "ipaddr": return obj.ipaddr; break;
case "aptype": return obj.aptype; break;
case "swipaddr": return obj.swipaddr; break;
case "role": return obj.role; break;
case "action": return ""; break;
default: return "&nbsp;"; break;
}
}
this.fmt = function(obj, name) {
if(!obj) return null;
var ipaddr = WebUtil.getRoutableIpaddr(window.location.hostname, obj.swipaddr, this.ifs_data);
var out, url;
switch(name) {
case "name":
if(obj.status == "up") {
return "<a href='"+ArciHelper.buildFullUrl(ipaddr, "/screens/wmsi/monitor.mesh.html?mode=mp&name="+obj.name+"&ipaddr="+obj.ipaddr)+"'>"+obj.name+"</a>";
} else {
return obj.name;
}
break;
case "group":
if(obj.status == "up") {
return "<a href='"+ArciHelper.buildFullUrl(ipaddr, "/screens/wmsi/monitor.mesh.html?mode=mp&apgroup="+obj.group)+"'>"+obj.group+"</a>";
} else {
return obj.group;
}
break;
case "status": return obj.status; break;
case "ipaddr": return obj.ipaddr; break;
case "aptype": return obj.aptype; break;
case "swipaddr":
if(obj.status == "up") {
return "<a href='"+ArciHelper.buildFullUrl(ipaddr, "/screens/wmsi/monitor.summary.html")+"'>"+ipaddr+"</a>";
} else {
return ipaddr;
}
break;
case "role": return obj.role; break;
case "action": return "<input type='button' class='button' value=' Clear ' onClick='"+this.listener+".clearAp(\""+obj.name+"\")' />"; break;
default: return "&nbsp;"; break;
}
}
this.details = function(obj) {
return "";
}
}
function AllMeshPortals() {
this.pageSize = 10;
this.start = 0;
this.pageSizes = new Array(5, 10, 25);
this.sortCriteria = "";
this.sorter = new SrchRsltTblI();
this.sorter.sc = new Array("name", "asc", "group", "asc", "status", "asc", "ipaddr", "asc", "aptype", "asc", "swipaddr", "asc", "role", "asc");
this.sorter.columns = new Array("name", "AP Name", "group", "AP Group", "status", "Status", "ipaddr", "IP Addr", "aptype", "AP Type", "swipaddr", WebUtil.switchKeyword+" IP Addr", "role", "Mesh Role", "action", "Action");
this.sorter.groupBy = null;
this.sorter.groupBys = null;
this.sorter.listener = "AMPP";
this.sorter.formatter = new AllMeshFormatter(this.sorter.listener);
this.sorter.bValid = true;
this.mpps = null;
this.sTitle = "Global Mesh Nodes";
this.refresher = null;
this.sName   = "";
this.sGroup  = "";
this.sIpaddr = "";
this.sStatus = "";
this.gotoPage = function(start) {
if(start < 0 || !isFinite(start)) {
start = this.start;
if(start < 0 || !isFinite(start)) start = 0;
}
this.start = start;
var t = document.getElementById("mpp-search-result-table");
JsxwTableHelper.init(t);
var pageSize = parseInt(t._o_iget("page-size"));
if (!isFinite(pageSize)) pageSize = 10;
if(pageSize != this.pageSize) {
this.pageSize = pageSize;
this.start = 0;
document.getElementsByName(".input.page-size")[0].value = pageSize;
this.populateMpps();
return;
}
this.start = Math.floor(this.start / this.pageSize) * this.pageSize;
this.getMpps();
this.populateMpps();
return true;
}
this.toggleSort = function(name) {
SrchH.scToggleII(this.sorter.sc, this.sorter.groupBy, name);
this.gotoPage();
}
this.doSearch = function(isParam) {
this.sStatus = "";
this.sRole = "";
var vm = null;
var q = new JsxwQuery();
vm = document.getElementsByName("ap-name")[0];
if(vm) this.sName = vm.value;
vm = document.getElementsByName("ap-group")[0];
if(vm) this.sGroup = vm.value;
vm = document.getElementsByName("ip-addr")[0];
if(vm) this.sIpaddr = vm.value;
vm = document.getElementsByName("ap-status")[0];
if(vm) this.sStatus = vm.value;
if(isParam) {
vm = q.getValue("role");
if(vm) this.sRole = vm;
vm = q.getValue("status");
if(vm) this.sStatus = vm;
}
vm = document.getElementsByName(".input.page-size")[0];
if(vm) this.pageSize = vm.value;
this.getMpps();
this.populateMpps();
}
this.doReset = function(isParam) {
var vm = null;
vm = document.getElementsByName("ap-name")[0];
if(vm) vm.value = this.sName= "";
vm = document.getElementsByName("ap-group")[0];
if(vm) {
vm.options[0].selected = true;
this.sGroup = "any";
}
vm = document.getElementsByName("ip-addr")[0];
if(vm) vm.value = this.sIpaddr = "";
vm = document.getElementsByName("ap-status")[0];
if(vm)  {
vm.options[0].selected = true;
this.sStatus = "any";
}
vm = document.getElementsByName(".input.page-size")[0];
if(vm){
vm.options[0].selected = true;
this.pageSize = 5;
}
}
this.getMpps = function() {
this.mpps = new Array();
var args = "opcode=wlm-search";
args += "&class=allmesh";
args += "&start="+this.start;
args += "&page-size="+this.pageSize;
if(this.sRole && this.sRole.length > 0)
args += "&role=mesh-"+this.sRole.toLowerCase();
if(this.sStatus && this.sStatus.length > 0 && this.sStatus != "any")
args += "&status="+this.sStatus;
if(this.sName && this.sName.length > 0)
args += "&name="+this.sName;
if(this.sGroup && this.sGroup.length > 0 && this.sGroup != "any")
args += "&apgroup="+escape(this.sGroup);
if(this.sIpaddr && this.sIpaddr.length > 0)
args += "&ip="+this.sIpaddr;
args += "&sort-criteria="+escape(SrchH.scToString(this.sorter.sc));
var r = WmsHelper.httpGet(args);
if(r.status != 200 || !r.ok) {
alert("Can't query server: "+r.reason);
return;
}
this.total = 0;
if ((x = r.dom.getElementsByTagName("total")) && x.length > 0) {
this.total = WmsHelper.nodeToInt(x[0]);
}
var aps = r.dom.getElementsByTagName("ap");
for (var i = 0; aps && i < aps.length; i++) {
var o = this.mpps[this.mpps.length] = new Object();
for (var j = aps[i].firstChild; j; j = j.nextSibling) {
switch (j.tagName) {
case "name": o.name = WmsHelper.nodeToString(j); break;
case "apgroup": o.group = WmsHelper.nodeToString(j); break;
case "amac": o.amac = WmsHelper.nodeToString(j); break;
case "bgmac": o.bgmac = WmsHelper.nodeToString(j); break;
case "wired_mac": o.wm = WmsHelper.nodeToString(j); break;
case "loc":
o.loc = WmsHelper.formatLocation(WmsHelper.nodeToInt(j)); break;
case "status": o.status = WmsHelper.nodeToString(j); break;
case "ip": o.ipaddr = WmsHelper.nodeToString(j); break;
case "type": o.aptype = WmsHelper.nodeToString(j); break;
case "lms": o.swipaddr = WmsHelper.nodeToString(j);
break;
case "role":
var tRole = WmsHelper.nodeToString(j);
o.role = (tRole == "mesh-portal") ? "Portal" : "Point";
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
case "ipsec":
o.strap = WmsHelper.nodeToString(j);
o.strap = o.strap == "0" ? "Disabled" : "Enabled";
break;
}
}
}
}
this.getPageSize = function() {
return this.pageSize;
}
this.populateMpps = function() {
var str = "";
var vm = document.getElementById("mpp-display");
SrchH.sort(this.mpps, this.sorter.sc, this.sorter.formatter);
this.sorter.bCheck = false;
var subar = this.mpps.slice(0, this.pageSize);
var s = MMH.genResultTable(this.sorter,
subar,
null,
"mpp-search-result-table",
this.sorter.listener,
this.start,
this.pageSizes,
this.pageSize,
subar.length,
this.total);
str = "<div class='containerheader' id='searchlink'>";
str += "<h3 align='left'>"+this.sTitle+"</h3>";
str += "<a class='searchagain' href='javascript:void(AMPP.toggleSearch(true))' ";
str += "style='right:15px'>Search</a></div>";
str += s;
vm.innerHTML = str;
}
this.clearAp = function(apname) {
var cmd  = "clear gap-db ap-name ";
var xDoc = null;
var warn = "This will remove the AP entry from the database. The configuration will not be affected. Proceed?";
if(!confirm(warn)) return;
if(apname)
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd+apname);
this.show();
}
this.toggleSearch = function(flag) {
WebUtil.nonConfigShow("displayArea", false);
if(flag) {
var str = "<h3 align='left'>Search Results</h3><a href='javascript:void(AMPP.toggleSearch(false))' style='right:15px'>Hide Search</a></div>";
var vmsl = WebUtil.nonConfigShow("searchlink", true);
vmsl.innerHTML = str;
WebUtil.nonConfigShow("searchcontainer", true);
} else {
var str = "<h3 align='left'>"+this.sTitle+"</h3><a href='javascript:void(AMPP.toggleSearch(true))' style='right:15px'>Search</a>";
var vmsl = WebUtil.nonConfigShow("searchlink", true);
vmsl.innerHTML = str;
WebUtil.nonConfigShow("searchcontainer", false);
}
WebUtil.nonConfigShow("displayArea", true);
}
this.show = function(isSearch) {
var vm = document.getElementById("displayArea");
var str = "";
str = MMH.showSearch(this.sTitle, this.sorter.listener);
str += "<div class='genericcontainer' id='mpp-display'></div>";
vm.innerHTML = str;
if(!isSearch) {
this.getMpps();
this.populateMpps();
} else {
this.doSearch(isSearch);
}
MMH.toggleSearch(false, this.sTitle, this.sorter.listener);
if(!this.refresher)
clearTimeout(this.refresher);
this.refresher = setTimeout("AMPP.show()", 30000);
}
}
var AMPP = new AllMeshPortals();
function MeshFormatter(listener) {
this.fmtId = function(obj) {
if(!obj) return null;
var ids = new Array();
ids[ids.length] = "name";
ids[ids.length] = obj.apname;
ids[ids.length] = "group";
ids[ids.length] = obj.apgroup;
ids[ids.length] = "ipaddr";
ids[ids.length] = obj.ipaddr;
ids[ids.length] = "type";
ids[ids.length] = obj.aptype;
ids[ids.length] = "bandchpwr";
ids[ids.length] = obj.bandchpwr;
ids[ids.length] = "enet";
ids[ids.length] = obj.enet;
ids[ids.length] = "role";
ids[ids.length] = obj.role;
ids[ids.length] = "parent";
ids[ids.length] = obj.parent;
ids[ids.length] = "nochild";
ids[ids.length] = obj.child;
ids[ids.length] = "uptime";
ids[ids.length] = obj.uptime;
}
this.get = function(obj, name) {
if(!obj) return null;
var out, url;
switch(name) {
case "chkbx": return ""; break;
case "name": return obj.apname; break;
case "group": return obj.apgroup; break;
case "ipaddr": return obj.ipaddr; break;
case "type": return obj.aptype; break;
case "bandchpwr": return obj.bandchpwr; break;
case "enet": return obj.enet; break;
case "role": return obj.role; break;
case "parent": return obj.parent; break;
case "nochild": return obj.child; break;
case "uptime": return obj.uptime; break;
default: return "&nbsp;"; break;
}
}
this.fmt = function(obj, name) {
if(!obj) return null;
var out, url;
switch(name) {
case "chkbx":
var str = "<input type='radio' class='radiocheckbox' name='selectedAp' ";
str += "onClick='"+listener+".selectedRow(this)' />";
return str;
break;
case "name": return obj.apname; break;
case "group": return obj.apgroup; break;
case "ipaddr": return obj.ipaddr; break;
case "type": return obj.aptype; break;
case "bandchpwr": return obj.bandchpwr; break;
case "enet": return obj.enet; break;
case "role": return obj.role; break;
case "parent": return obj.parent; break;
case "nochild": return obj.child; break;
case "uptime": return obj.uptime; break;
default: return "&nbsp;"; break;
}
}
this.details = function(obj) {
return "";
}
}
function NetworkMeshPoints() {
this.pageSize = 10;
this.start = 0;
this.pageSizes = new Array(5,10,25);
this.sortCriteria = "";
this.sorter = new SrchRsltTblI();
this.sorter.sc = new Array("name", "asc", "group", "asc", "ipaddr", "asc", "type", "asc", "bandchpwr", "asc", "enet", "asc", "role", "asc", "parent", "asc", "nochild", "asc", "uptime", "asc");
this.sorter.columns = new Array("chkbx", "", "name", "AP Name", "group", "AP Group", "ipaddr", "IP Addr", "type", "AP Type", "bandchpwr", "Band/Channel/EIRP/MaxEIRP", "enet", "Enet Ports", "role", "Mesh Role", "parent", "Parent", "nochild", "No. of Children", "uptime", "Uptime");
this.sorter.groupBy = null;
this.sorter.groupBys = null;
this.sorter.listener = "NMP";
this.sorter.formatter = new MeshFormatter(this.sorter.listener);
this.sTitle = "Mesh Nodes";
this.refresher = null;
this.sStatus = "";
this.sName   = "";
this.sGroup  = "";
this.sIpaddr = "";
this.toggleSort = function(name) {
SrchH.scToggleII(this.sorter.sc, this.sorter.groupBy, name);
this.gotoPage();
}
this.highlightRow = function(x) {
var r = JsxwTableHelper.getTR(x);
if(!r) return;
r.className = (x.checked) ? "row-selected" : "";
}
this.selectedRow = function(x) {
this.highlightRow(x);
if(this.lastSelectedRow && this.lastSelectedRow != x)
this.highlightRow(this.lastSelectedRow);
this.lastSelectedRow = x;
}
this.gotoPage = function(start) {
if(start < 0 || !isFinite(start)) {
start = this.start;
if(start < 0 || !isFinite(start)) start = 0;
}
this.start = start;
var t = document.getElementById("nmp-search-result-table");
JsxwTableHelper.init(t);
var pageSize = parseInt(t._o_iget("page-size"));
if (!isFinite(pageSize)) pageSize = 10;
if(pageSize != this.pageSize) {
this.pageSize = pageSize;
this.start = 0;
document.getElementsByName(".input.page-size")[0].value = pageSize;
this.populateNmps();
return;
}
this.start = Math.floor(this.start / this.pageSize) * this.pageSize;
this.populateNmps();
return true;
}
this.getPageSize = function() {
return this.pageSize;
}
this.doSearch = function(isFlag) {
var vm = null;
var q = new JsxwQuery();
var obj = new Object();
vm = document.getElementsByName("ap-name")[0];
if(vm) obj.sName = vm.value;
vm = document.getElementsByName("ap-group")[0];
if(vm) obj.sGroup = vm.value;
vm = document.getElementsByName("ip-addr")[0];
if(vm) obj.sIpaddr = vm.value;
vm = document.getElementsByName("ap-role")[0];
if(vm) obj.sRole = vm.value;
if(isFlag) {
vm = q.getValue("name");
if(vm) obj.sName = vm;
vm = q.getValue("ipaddr");
if(vm) obj.sIpaddr = vm;
vm = q.getValue("apgroup");
if(vm) obj.sGroup = vm;
}
vm = document.getElementsByName(".input.page-size")[0];
if(vm) this.pageSize = vm.value;
this.getNmps(obj);
this.populateNmps();
}
this.doReset = function(isParam) {
var vm = null;
var obj = new Object();
vm = document.getElementsByName("ap-name")[0];
if(vm) vm.value = "";
vm = document.getElementsByName("ap-group")[0];
if(vm)  vm.options[0].selected = true;
vm = document.getElementsByName("ip-addr")[0];
if(vm) vm.value = "";
vm = document.getElementsByName("ap-role")[0];
if(vm)  vm.options[0].selected = true;
vm = document.getElementsByName(".input.page-size")[0];
if(vm)  vm.options[0].selected = true;
}
this.getNmps = function(obj) {
this.nmps = ApUtil.getApMesh(obj, "active");
var x = 0;
}
this.show = function(isFlag) {
var vm = WebUtil.nonConfigShow("displayArea", true);
var tvm = document.getElementById("toppagebuttons");
var str = "";
str = MMH.showSearch(this.sTitle, this.sorter.listener);
str += "<div class='genericcontainer' id='nmp-display'></div>";
str += "<div class='containerheader' id='toolbar'></div>";
vm.innerHTML = str;
tvm.innerHTML = "";
if(!isFlag) {
this.getNmps();
this.populateNmps();
} else {
this.doSearch(isFlag);
}
MMH.toggleSearch(false, this.sTitle, this.sorter.listener);
MMH.addToolbar(this.sorter.listener);
if(!this.refresher)
clearTimeout(this.refresher);
this.refresher = setTimeout("NMP.show()", 30000);
}
this.populateNmps = function() {
var str = "";
var vm = document.getElementById("nmp-display");
SrchH.sort(this.nmps, this.sorter.sc, this.sorter.formatter);
this.sorter.bCheck = false;
var subar = this.nmps.slice(this.start, this.start+this.pageSize);
var s = MMH.genResultTable(this.sorter,
subar,
null,
"nmp-search-result-table",
this.sorter.listener,
this.start,
this.pageSizes,
this.pageSize,
subar.length,
this.nmps.length);
str = "<div class='containerheader' id='searchlink'>";
str += "<h3 align='left'>"+this.sTitle+"</h3>";
str += "<a class='searchagain' href='javascript:void(MMH.toggleSearch(false, \""+this.sTitle+"\", \""+this.sorter.listener+"\"))' ";
str += "style='right:15px'>Search</a></div>";
str += s;
vm.innerHTML = str;
}
this.getStatus = function(mode) {
if(this.refresher)
clearTimeout(this.refresher);
var row = MMH.getRowNo();
if(row == -1) return ;
if(!mode) return;
if(mode == "status")
location.href = "/screens/wmsi/monitor.mesh.html?mode=mp&action=status&id="+row;
else if(mode == "profile")
this.showAp(row, mode);
else if(mode == "topology")
this.showTopology();
}
this.showAp = function(row, mode) {
if(!mode) {
alert("Bad URL.");
location.href = "/screens/wmsi/monitor.mesh.html?mode=mp";
}
var nmpObj = this.nmps[row];
var obj = ApUtil.collectApStatus(nmpObj.ipaddr);
obj.apMeshActive = nmpObj;
if(nmpObj.bandchpwr.match(new RegExp("(.*)\/(.*)/\(.*)\/(.*)"))) {
var band = RegExp.$1;
var channel = JsspCore.trim(RegExp.$2);
var power   = RegExp.$3;
var mxpower = RegExp.$4;
if(band == "802.11a") {
nmpObj.a_ch = channel ? channel : "";
nmpObj.bg_ch = "";
nmpObj.bPhyTypeA = true;
nmpObj.bPhyTypeBG = false;
} else {
nmpObj.a_ch = "";
nmpObj.bg_ch = channel ? channel : "";
nmpObj.bPhyTypeA = false;
nmpObj.bPhyTypeBG = true;
}
}
if(nmpObj.bPhyTypeBG) {
obj.aInfo = new apConfII(nmpObj.apgroup, nmpObj.a_ch, nmpObj.bg_ch, !nmpObj.bPhyTypeA, !nmpObj.bPhyTypeBG, "a", null, nmpObj.apname);
if(!obj.aInfo.beacon) obj.aInfo.beacon = "";
if(obj.wlanInt){
for(i=0;i<obj.wlanInt.length;i++ ){
if(obj.wlanInt[i].phyType.indexOf("80211a") != -1){
obj.aInfo.channel = obj.wlanInt[i].channel;
break;
}
}
}
}
if(nmpObj.bPhyTypeA) {
obj.bgInfo = new apConfII(nmpObj.apgroup, nmpObj.a_ch, nmpObj.bg_ch, !nmpObj.bPhyTypeA, !nmpObj.bPhyTypeBG, "g", null, nmpObj.apname);
if(!obj.bgInfo.beacon) obj.bgInfo.beacon = "";
if(obj.wlanInt){
for(i=0;i<obj.wlanInt.length;i++ ){
if(obj.wlanInt[i].phyType.indexOf("80211b/g") != -1){
obj.bgInfo.channel = obj.wlanInt[i].channel;
break;
}
}
}
}
ArciHelper.setTitleII(WebUtil.switchKeyword, this.sTitle+" "+nmpObj.ipaddr, "Profile");
var vm = WebUtil.nonConfigShow("displayArea", true);
var str = "";
var cbstr = "";
switch(mode) {
case "status":
str = MMH.genShowApStatus(obj);
break;
case "profile":
str = MMH.genShowApProfile(obj, this.sorter.listener);
cbstr = "<input type='button' class='button' value=' Back ' onClick='"+this.sorter.listener+".show()' />";
break;
default:
break;
}
vm.innerHTML = str;
var tvm = document.getElementById("toppagebuttons");
if(tvm && cbstr.length)
tvm.innerHTML = cbstr;
}
this.showTopology = function() {
if(this.refresher)
clearTimeout(this.refresher);
ArciHelper.setTitleII(WebUtil.switchKeyword, this.sTitle, "Topology");
var vm = WebUtil.nonConfigShow("displayArea", true);
var tvm = document.getElementById("toppagebuttons");
var cbstr = "<input type='button' class='button' value=' Back ' onClick='"+this.sorter.listener+".show()' />";
var str = "";
str = "<div id='tabcontentscontainer'>";
str += "<table cellpadding='0' cellspacing='0' width='100%' border='0'><tbody>";
str += "<tr><td width='40%' valign='top'><div id='tree-panel'></div></td>";
str += "<td valign='top'><div id='detail-panel'></div></td></tr>";
str += "</tbody></table>";
str += "</div>";
vm.innerHTML = str;
var apObj = ApUtil.getApMesh(null, "topology");
var apTopology = this.prepareMeshTree(apObj);
this.createMeshTree(apObj, apTopology, "tree-panel");
if(tvm && cbstr.length)
tvm.innerHTML = cbstr;
}
this.prepareMeshTree = function(apObj) {
var obj = new Array();
for(key in apObj) {
var parent  = apObj[key].parent;
var noChild = parseInt(apObj[key].nochild);
var keyArr  = key.match(new RegExp("(.*)_(.*)"));
var mdom    = apObj[key].meshdomain;
if(parent != "-" && !obj[parent]) {
obj[parent] = new Object();
obj[parent].key = "";
obj[parent].role = "";
obj[parent].nochild = "";
obj[parent].children = new Array();
}
if(!obj[keyArr[1]]) {
obj[keyArr[1]] = new Object();
obj[keyArr[1]].children = new Array();
}
obj[keyArr[1]].key = key;
obj[keyArr[1]].meshdomain = mdom;
obj[keyArr[1]].name = keyArr[1];
obj[keyArr[1]].role = keyArr[2];
obj[keyArr[1]].nochild  = noChild;
if(parent != "-")
obj[parent].children[obj[parent].children.length] = obj[keyArr[1]];
}
return obj;
}
this.createMeshTree = function(apObj, obj, div_id) {
var str = "";
var vm  = document.getElementById(div_id);
var portals = this.getPortalLists(apObj);
str = "<table border='0' cellspacing='0' cellpadding='0'><tbody>";
for(var i=0; i<portals.length; i++) {
if(obj[portals[i]] && apObj[obj[portals[i]].key] && apObj[obj[portals[i]].key].parent == "-") {
var maxLvl = parseInt(this.getMeshLevel(obj[portals[i]].children)) * 2;
str += "<tr><td colspan='"+maxLvl+"'>"+this.createLinkLabel(obj[portals[i]])+"</td></tr>";
str += this.printChildren(obj[portals[i]].children, maxLvl, 0);
}
}
str += "</tbody></table>";
if(vm)
vm.innerHTML = str;
else
return str;
}
this.printChildren = function(obj, maxLvl, cLvl, isLastRow) {
var str = "";
var isLast = false;
var isMoreThanOneRows = (obj.length > 0);
var c_cell = "<td align='right'><img src='/images/menu_corner.gif' border='0' /></td>";
var t_cell = "<td align='right'><img src='/images/menu_tee.gif' border='0' /></td>";
var b_cell = "<td align='right'><img src='/images/menu_bar.gif' border='0' /></td>";
var e_cell = "<td>&nbsp;</td>";
var curLvl = (cLvl == null) ? 0 : cLvl;
for(var i=0; i<obj.length; i++) {
isLast = (i == (obj.length-1));
str += "<tr>";
if(curLvl > 0) {
for(var x=0; x<curLvl; x++) {
str += (isMoreThanOneRows && !isLastRow) ? b_cell : e_cell;
}
}
str += (isLast) ? c_cell : t_cell;
str += "<td colspan='"+(maxLvl-curLvl)+"'>"+this.createLinkLabel(obj[i])+"</td></tr>";
if(obj[i].children && obj[i].children.length > 0)
str += this.printChildren(obj[i].children, maxLvl, (cLvl+1), isLast);
}
return str;
}
this.createLinkLabel = function(obj) {
var isRecovery = (obj.meshdomain.match("^Recovery-") != null);
return ("<a href='#' onClick='"+this.sorter.listener+".displayMeshDetail(\""+obj.name+"\", \""+obj.role+"\")' "+(isRecovery?"style='color:#CC0033';":"")+">"+obj.name+"</a>");
}
this.getPortalLists = function(apObj) {
var obj = new Array();
for(var key in apObj) {
if(apObj[key] && (apObj[key].role.toLowerCase() == "portal" ||
apObj[key].role.toLowerCase() == "portal (n)" || apObj[key].role.toLowerCase() == "portal (ac)" || apObj[key].role.toLowerCase() == "point (n)" || apObj[key].role.toLowerCase() == "point (ac)" || apObj[key].role.toLowerCase() == "point" )) {
obj[obj.length] = apObj[key].apname;
}
}
return obj;
}
this.getMeshLevel = function(obj, lvl) {
lvl = (lvl != null) ? lvl : 1;
var cArr = new Array();
for(var i=0; i<obj.length; i++) {
var oLen = obj[i].nochild;
if(oLen > 0) {
lvl += this.getMeshLevel(obj[i].children, 1);
}
}
return lvl;
}
this.displayMeshDetail = function(key, role) {
var apTopObj = ApUtil.getApMesh(null, "topology");
var apObj = ApUtil.getMeshDetail(key);
var vm = document.getElementById("detail-panel");
var str = "";
str = "<table class='datatable'><tbody>";
str += "<th>Parameters</th><th>Value</th>";
if(apObj) {
str += "<tr><td class='labelcell' width='30%'>Name</td><td>"+apObj.apname+"</td></tr>";
str += "<tr><td class='labelcell'>AP Type</td><td>"+WebUtil.ap_user_visible_model(apObj.aptype)+"</td></tr>";
str += "<tr><td class='labelcell'>IP Address</td><td>"+apObj.ipaddr+"</td></tr>";
str += "<tr><td class='labelcell'>AP Group</td><td>"+apObj.apgroup+"</td></tr>";
str += "<tr><td class='labelcell'>Cluster Name</td><td>"+apTopObj[key+"_"+role].meshdomain+"</td></tr>";
str += "<tr><td class='labelcell'>Band/Channel/EIRP/MaxEIRP</td><td>"+apObj.bandchpwr+"</td></tr>";
str += "<tr><td class='labelcell'>Path Cost</td><td nowrap>"+apTopObj[key+"_"+role].pathcost+"</td></tr>";
str += "<tr><td class='labelcell'>Node Cost</td><td nowrap>"+apTopObj[key+"_"+role].nodecost+"</td></tr>";
str += "<tr><td class='labelcell'>Link Cost</td><td nowrap>"+apTopObj[key+"_"+role].linkcost+"</td></tr>";
str += "<tr><td class='labelcell'>Hop Count</td><td nowrap>"+apTopObj[key+"_"+role].hopcount+"</td></tr>";
str += "<tr><td class='labelcell'>Link Quality</td><td nowrap>"+apTopObj[key+"_"+role].linkquality+"</td></tr>";
str += "<tr><td class='labelcell'>Enet Ports</td><td>"+apObj.enet+"</td></tr>";
str += "<tr><td class='labelcell'>Mesh Role</td><td>"+apObj.role+"</td></tr>";
str += "<tr><td class='labelcell'>No. of Children</td><td>"+apObj.child+"</td></tr>";
str += "<tr><td class='labelcell'>Parent</td><td>"+apObj.parent+"</td></tr>";
str += "<tr><td class='labelcell'>Tx/Rx</td><td nowrap>"+apTopObj[key+"_"+role].txrx+"</td></tr>";
str += "<tr><td class='labelcell'>Last Update</td><td nowrap>"+apTopObj[key+"_"+role].lastupdate+"</td></tr>";
str += "<tr><td class='labelcell'>Uptime</td><td>"+apObj.uptime+"</td></tr>";
} else {
str += "<tr><td colspan='2'>None found</td></tr>";
}
str += "</tbody></table>";
if(vm)
vm.innerHTML = str;
}
this.getMeshTopologyRole = function(needle, haystack) {
for(var key in haystack) {
var keyArr = key.match(new RegExp("(.*)_(.*)"));
if(keyArr[1] == needle)
return keyArr[2];
}
return null;
}
this.getLastId = function(obj) {
var last = "";
for(key in obj)
if(JsspCore.trim(key))
last = key;
return last;
}
this.pingMeshAp = function() {
var row = MMH.getRowNo();
if(row == -1) return;
var paramPing="ip="+this.nmps[row].ipaddr+"&count=5&packet-size=100&df-flag=0&source=none";
var xDoc = WebUtil.execXml("/screens/cmnutil/pingUser.xml?"+paramPing);
var node = (xDoc) ? WebUtil.getResult(xDoc) : null;
try {
alert(node.childNodes[0].firstChild.nodeValue);
} catch(e) {
alert(e.msg ? e.msg : e);
}
}
this.amFunction = function(mode) {
var row = MMH.getRowNo();
if(row == -1) return ;
var ip = this.nmps[row].ipaddr;
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode=am-"+mode+"&am-ip="+ip);
window.location.href = url;
}
this.doMeshPcap = function() {
var row = MMH.getRowNo();
if(row == -1) return;
var obj = ApUtil.getBssTable(this.nmps[row].ipaddr);
var role = this.nmps[row].role.toLowerCase() == "portal" ? "mpp" : "mp";
if(obj.length > 1) {
var vm = WebUtil.nonConfigShow("displayArea", true);
var str = "<div class='genericcontainer'>";
str += "<table class='datatable'><tbody>";
str += "<th>ESSID</th><th>BSSID</th><th>Radio Type</th>";
for(var i=0; i<obj.length; i++) {
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode=am-pcaps&am-ip="+obj[i].ipaddr+"&mac="+obj[i].bssid+ "&ea-from="+role+"&ea-ssid=" + escape(obj[i].essid)+"&ea-ip=" + obj[i].ipaddr);
str += "<tr><td>"+obj[i].essid+"</td>";
str += "<td><a href='"+url+"'>"+obj[i].bssid+"</a></td>";
str += "<td>"+obj[i].phytype+"</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
try {
vm.innerHTML = str;
} catch(e) {}
} else {
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode=am-pcaps&am-ip="+this.nmps[row].ipaddr+"&mac="+this.nmps[row].bssid+ "&ea-from="+role+"&ea-ssid=&ea-ip=" + this.nmps[row].ipaddr);
window.location.href = url;
}
}
this.getMeshActivity = function() {
var row = MMH.getRowNo();
if(row == -1) return;
var obj = ApUtil.getBssTable(this.nmps[row].ipaddr);
var role = this.nmps[row].role.toLowerCase() == "portal" ? "mpp" : "mp";
if(obj.length > 1) {
var vm = WebUtil.nonConfigShow("displayArea", true);
var str = "<div class='genericcontainer'>";
str += "<table class='datatable'><tbody>";
str += "<th>ESSID</th><th>BSSID</th><th>Radio Type</th>";
for(var i=0; i<obj.length; i++) {
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode=am-ap&am-ip="+obj[i].ipaddr+"&mac="+obj[i].bssid+ "&ea-from="+role+"&ea-ssid=" + escape(obj[i].essid)+"&ea-ip=" + obj[i].ipaddr);
str += "<tr><td>"+obj[i].essid+"</td>";
str += "<td><a href='"+url+"'>"+obj[i].bssid+"</a></td>";
str += "<td>"+obj[i].phytype+"</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
vm.innerHTML=str;
} else {
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode=am-ap&am-ip="+this.nmps[row].ipaddr+"&mac="+this.nmps[row].bssid+ "&ea-from="+role+"&ea-ssid=&ea-ip=" + this.nmps[row].ipaddr);
window.location.href = url;
}
}
}
var NMP = new NetworkMeshPoints();
function MonitorMeshHelper() {
this.checkMode = function() {
var q = new JsxwQuery();
this.mode = q.getValue("mode");
this.isMeshLicenseOkay = true;
if(!this.isMeshLicenseOkay)
this.mode = "blah";
ArciHelper.setGlobalNavListII("Monitoring");
switch(this.mode) {
case "ampp":
var role = q.getValue("role");
ArciHelper.setTitleII("Network", "All Mesh Nodes");
MonitorCommon.setNavTree("All Mesh Nodes", "", true);
AMPP.show((role ? true : false));
break;
case "mp":
var action = q.getValue("action");
var row = q.getValue("id");
MonitorCommon.setNavTree("Mesh Nodes", "", true);
if(action == "status" || action == "profile") {
NMP.showAp(row, action);
} else if(action == "topology") {
NMP.showTopology();
} else {
var name   = q.getValue("name");
var apgroup = q.getValue("apgroup");
var ipaddr  = q.getValue("ipaddr");
var flag = (name != null || apgroup != null || ipaddr != null);
ArciHelper.setTitleII(WebUtil.switchKeyword, "Mesh Nodes");
NMP.show(flag);
}
break;
default:
location.href = "/screens/wmsi/monitor.summary.html";
break;
}
}
this.genResultTable = function(srt, os, title, id, listener, start, pageSizes, pageSize, length, total) {
var out;
with (srt) {
clear();
out = "" +
titleRow(title)+
header(id) +
headerRow();
if (os == null || os.length <= 0) {
out += emptyRow();
}
else {
out += dataRows(os) +
pageLinksRow(start, pageSizes, pageSize,
length, total, 4);
}
out += footer();
}
return out;
}
this.showSearch = function(title, listener) {
var pageSizes = new Array(5,10,25);
var apGroup   = ApUtil.getApGroup();
var ipAddVal  ="", apNameVal="", apGroupVal="", apStatusVal="", pageSeleVal="", apRoleVal="";
var apName    = document.getElementsByName("ap-name")[0];
var ipAdd     = document.getElementsByName("ip-addr")[0];
var apGroupSel= document.getElementsByName("ap-group")[0];
var apStatus  = document.getElementsByName("ap-status")[0];
var apRole    = document.getElementsByName("ap-role")[0];
var pageSele  = document.getElementsByName(".input.page-size")[0];
if (apName) {
apNameVal = apName.value;
}
if (ipAdd) {
ipAddVal = ipAdd.value;
}
if(apGroupSel) {
apGroupVal = apGroupSel.options[apGroupSel.selectedIndex].value;
}
if(apStatus) {
apStatusVal = apStatus.options[apStatus.selectedIndex].value;
}
if(apRole) {
apRoleVal = apRole.options[apRole.selectedIndex].value;
}
if(pageSele) {
pageSeleVal = pageSele.options[pageSele.selectedIndex].value;
}
var str = "";
str = "<div class='genericcontainer' id='searchcontainer'>";
str += "<div id='searchcnlnk' class='containerheader'><h3>Search Results</h3><a class='searchagain' href='javascript:void(MMH.toggleSearch(false, \""+title+"\", \""+listener+"\"))' style='right:15px'>Hide Search</a></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>AP Name</td>";
str += "<td><input type='text' name='ap-name' value='"+apNameVal+"' /></td>";
str += "<td class='labelcell'>AP Group</td>";
str += "<td><select name='ap-group'>";
var sel = "";
if(apGroupVal == 'any'){
sel = "selected";
}
str += "<option "+sel+" value='any'>Any</option>";
for(var i=0; i<apGroup.length; i++) {
sel = "";
if(apGroupVal == apGroup[i].name) {
sel = "selected"
}
str += "<option "+sel+" value='"+apGroup[i].name+"'>"+apGroup[i].name+"</option>";
}
str += "</select></td></tr>";
str += "<tr><td class='labelcell'>IP Address</td>";
str += "<td><input type='text' name='ip-addr' value='"+ipAddVal+"'/></td>";
if(listener == "AMPP") {
str += "<td class='labelcell'>Status</td>";
str += "<td><select name='ap-status'>";
var sel = "";
if(apStatusVal == 'any'){
sel = "selected";
}
str += "<option "+sel+" value='any'>Any</option>";
sel = "";
if(apStatusVal == 'down'){
sel = "selected";
}
str += "<option "+sel+" value='down'>Down</option>";
sel = "";
if(apStatusVal == 'up'){
sel = "selected";
}
str += "<option "+sel+" value='up'>Up</option>";
str += "</select></td></tr>";
} else {
str += "<td class='labelcell'>Role</td>";
str += "<td><select name='ap-role'>";
var sel = "";
if(apRoleVal == 'any'){
sel = "selected";
}
str += "<option "+sel+" value='Any'>Any</option>";
sel = "";
if(apRoleVal == 'Point'){
sel = "selected";
}
str += "<option "+sel+" value='Point'>Point</option>";
sel = "";
if(apRoleVal == 'Portal'){
sel = "selected";
}
str += "<option "+sel+" value='Portal'>Portal</option>";
str += "</select></td></tr>";
}
str += "<tr><td colspan='4' align='center'>Number of results per page: ";
str += "<select name='.input.page-size' onChange=''>";
for(var j=0; j<pageSizes.length; j++){
sel = "";
if(pageSeleVal == pageSizes[j]) {
sel = "selected";
}
str += "<option "+sel+" value='"+pageSizes[j]+"'>"+pageSizes[j]+"</option>";
}
str += "</select>&nbsp;";
str += "<input type='button' class='button' value=' Search ' onClick='"+listener+".doSearch()' />&nbsp;<input type='button' class='button' value=' Reset ' onClick='"+listener+".doReset()' /></td></tr>";
str += "</tbody></table></div>";
return str;
}
this.toggleSearch = function(flag, title, listener) {
WebUtil.nonConfigShow("displayArea", false);
if(flag) {
var str = "<h3 align='left'>Search Results</h3><a href='javascript:void(MMH.toggleSearch(false, \""+title+"\", \""+listener+"\"))' style='right:15px'>Hide Search</a></div>";
var vmsl = WebUtil.nonConfigShow("searchlink", true);
vmsl.innerHTML = str;
WebUtil.nonConfigShow("searchcontainer", true);
} else {
var str = "<h3 align='left'>"+title+"</h3><a href='javascript:void(MMH.toggleSearch(true, \""+title+"\", \""+listener+"\"))' style='right:15px'>Search</a>";
var vmsl = WebUtil.nonConfigShow("searchlink", true);
vmsl.innerHTML = str;
WebUtil.nonConfigShow("searchcontainer", false);
}
WebUtil.nonConfigShow("displayArea", true);
}
this.addToolbar = function(listener) {
var space = "&nbsp;&nbsp;";
var str = "";
str = "<table align='center'><tbody>";
str += "<tr><td>";
str += "<input type='button' class='button' value=' Profile ' onClick='"+listener+".getStatus(\"profile\")' />"+space;
str += "<input type='button' class='button' value=' Topology ' onClick='"+listener+".showTopology()' />"+space;
str += "<input type='button' class='button' value=' AP Activity ' onClick='"+listener+".getMeshActivity()' />"+space;
str += "<input type='button' class='button' value=' Packet Capture ' onClick='"+listener+".doMeshPcap()' />"+space;
str += "<input type='button' class='button' value=' Ping ' onClick='"+listener+".pingMeshAp()' />"+space;
str += "<input type='button' class='button' value=' Overview ' onClick='"+listener+".amFunction(\"overview\")' />"+space;
str += "</td></tr>";
str += "</tbody></table>";
var vm = WebUtil.nonConfigShow("toolbar", true);
vm.innerHTML = str;
}
this.getRowNo = function() {
var checkboxes = document.getElementsByName("selectedAp");
var row = -1;
for(var i=0; i<checkboxes.length; i++) {
if(checkboxes[i].checked) {
row = i;
break;
}
}
if(row == -1) {
alert("Please select an AP.");
return row;
}
return row;
}
this.genShowApStatus = function(obj) {
var str = "";
if(obj.aInfo) {
str += "<div class='groupcontainerheader'><h3>802.11a Radio</h3></div>";
str += "<div class='genericcontainer'>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>Radio Status</td><td>";
str += (obj.aInfo.onoff.match("Enabled")) ? "Up" : "Down";
str += "</td></tr>"
str += "</tbody></table><br />";
str += "<div class='containerheader'><h3>Associated Stations</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<th>MAC Address</th><th>Associated</th><th>Authenticated</th>";
str += "<th>AID</th><th>Listen Interval</th>";
var aSta = obj.apAssoc["80211a"].row;
for(var i=0; i<aSta.length; i++) {
str += "<tr><td>"+escape(aSta[i].mac)+"</td>";
str += (aSta[i].assoc == "y") ? "<td>Yes</td>" : "<td>No</td>";
str += (aSta[i].auth == "y") ? "<td>Yes</td>" : "<td>No</td>";
str += "<td>"+aSta[i].aid+"</td>";
str += "<td>"+aSta[i].lint+"</td></tr>";
}
if(aSta.length == 0)
str += "<tr><td colspan='5'>There are no stations associated with this AP on this SSID</td></tr>";
str += "</tbody></table></div><br />";
}
if(obj.bgInfo) {
str += "<div class='groupcontainerheader'><h3>802.11a Radio</h3></div>";
str += "<div class='genericcontainer'>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>Radio Status</td><td>";
str += (obj.bgInfo.onoff.match("Enabled")) ? "Up" : "Down";
str += "</td></tr>";
str += "</tbody></table><br />";
str += "<div class='containerheader'><h3>Associated Stations</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<th>MAC Address</th><th>Associated</th><th>Authenticated</th>";
str += "<th>AID</th><th>Listen Interval</th>";
var bgSta = obj.apAssoc["80211bg"].row;
for(var i=0; i<bgSta.length; i++) {
str += "<tr><td>"+escape(bgSta[i].mac)+"</td>";
str += (bgSta[i].assoc == "y") ? "<td>Yes</td>" : "<td>No</td>";
str += (bgSta[i].auth == "y") ? "<td>Yes</td>" : "<td>No</td>";
str += "<td>"+bgSta[i].aid+"</td>";
str += "<td>"+bgSta[i].lint+"</td></tr>";
}
if(bgSta.length == 0)
str += "<tr><td colspan='5'>There are no stations associated with this AP on this SSID</td></tr>";
str += "</tbody></table><br />";
str += "</div>";
}
return str;
}
this.genShowApProfile = function(obj, listener) {
var apObj = ApMeshHelper.getMeshDetail(obj.apMeshActive.apgroup);
var isRegRadioAvailable = (WebUtil.ap_num_radios(obj.apMeshActive.aptype) > 1);
var str = "";
str = "<div class='genericcontainer'>";
str += "<div class='groupcontainerheader'><h3>General</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='35%'>AP Name</td><td>"+obj.apMeshActive.apname+"</td></tr>";
str += "<tr><td class='labelcell'>MAC Address</td><td>"+obj.wiredInt[0].mac+"</td></tr>";
str += "<tr><td class='labelcell'>AP Group</td><td>"+obj.apMeshActive.apgroup+"</td></tr>";
str += "<tr><td class='labelcell'>Parent</td><td>"+obj.apMeshActive.parent+"</td></tr>";
str += "<tr><td class='labelcell'>No. of Children</td><td>"+obj.apMeshActive.child+"</td></tr>";
str += "<tr><td class='labelcell'>Access Point Type</td><td>"+obj.apMeshActive.aptype+"</td></tr>";
str += "</tbody></table><br />";
if(obj.apMeshActive.bPhyTypeA) {
str += "<div class='groupcontainerheader'><h3>802.11a Radio [Mesh]</h3></div>";
str += "<div class='containerheader'><h3>Cluster Parameters</h3></div>";
str += "<table class='datatable'><tbody>";
str += ApMeshHelper.genMeshHtml(apObj.meshDomain);
str += "</tbody></table><br />";
str += "<div class='containerheader'><h3>Radio Parameters</h3></div>";
str += "<table class='datatable'><tbody>";
str += ApMeshHelper.genMeshHtml(apObj.meshRadio);
str += "</tbody></table>";
str += "</div>";
if(isRegRadioAvailable) {
str += this.genShowRegRadio(obj, "g");
}
}
else if(obj.apMeshActive.bPhyTypeBG) {
if(isRegRadioAvailable) {
str += this.genShowRegRadio(obj, "a");
}
str += "<div class='groupcontainerheader'><h3>802.11bg Radio [Mesh]</h3></div>";
str += "<div class='containerheader'><h3>Cluster Parameters</h3></div>";
str += "<table class='datatable'><tbody>";
str += ApMeshHelper.genMeshHtml(apObj.meshDomain);
str += "</tbody></table><br />";
str += "<div class='containerheader'><h3>Radio Parameters</h3></div>";
str += "<table class='datatable'><tbody>";
str += ApMeshHelper.genMeshHtml(apObj.meshRadio);
str += "</tbody></table>";
str += "</div>";
}
return str;
}
this.genShowRegRadio = function(obj, phytype) {
var dObj = phytype == "a" ? obj.aInfo : obj.bgInfo;
var str = "";
str = "<div class='genericcontainer'>";
str += "<div class='groupcontainerheader'><h3>802.11";
str += (phytype == "a" ) ? "a" : "g";
str += " Radio [Access]</h3></div>";
str += "<table class='datatable' border='0' cellpadding='0' cellspacing='0'><tbody>";
str += "<tr><td valign='top'>";
str += "<table class='datatable'width='100%'><tbody>";
str += "<tr><td colspan='2'><div class='containerheader'><h3>System</h3></div></td></tr>";
str += "<tr><td class='labelcell' width='30%' nowrap>VLAN ID</td><td>"+((dObj.vlan == 0) ? "Default" : (dObj.vlan?dObj.vlan:"N/A"))+"</td></tr>";
str += "<tr><td class='labelcell' nowrap>Max. Clients</td><td>"+(dObj.maxcl?dObj.maxcl:"N/A")+"</td></tr>"
str += "<tr><td class='labelcell' nowrap>Hide SSID</td><td>"+(dObj.hidessid?dObj.hidessid:"N/A")+"</td></tr>"
str += "<tr><td class='labelcell' nowrap>Allow Broadcast SSID</td><td>"+((dObj.denybcast) ? "Enabled" : "Disabled")+"</td></tr>"
str += "</tbody></table>";
str += "</td><td valign='top'>";
str += "<table class='datatable'width='100%'><tbody>";
str += "<tr><td colspan='2'><div class='containerheader'><h3>Radio Parameters</h3></div></td></tr>";
str += "<tr><td class='labelcell' width='30%' nowrap>Mode</td><td>"+((dObj.mode == "mixed") ? "b/g" : dObj.mode)+"</td></tr>";
str += "<tr><td class='labelcell' nowrap>Short Radio Headers</td><td>"+(dObj.pre?dObj.pre:"N/A")+"</td></tr>";
str += "<tr><td class='labelcell' nowrap>RTS Threshold</td><td>"+(dObj.rts?dObj.rts:"N/A")+"</td></tr>";
str += "<tr><td class='labelcell' nowrap>RTS Retry Limit</td><td>"+(dObj.retry?dObj.retry:"N/A")+"</td></tr>";
str += "<tr><td class='labelcell' nowrap>DTIM Period</td><td>"+(dObj.dtim?dObj.dtim:"N/A")+"</td></tr>";
str += "<tr><td class='labelcell' nowrap>Beacon Period</td><td>"+(dObj.beacon?dObj.beacon:"N/A")+"</td></tr>";
str += "<tr><td class='labelcell' nowrap>Client Ageout Period</td><td>"+(dObj.ageout?dObj.ageout:"N/A")+"</td></tr>";
str += "</tbody></table>";
str += "</td></tr>";
str += "<tr><td valign='top'>";
str += "<table class='datatable'width='100%'><tbody>";
str += "<tr><td colspan='2'><div class='containerheader'><h3>Security</h3></div></td></tr>";
str += "<tr><td class='labelcell' width='30%' nowrap>Encryption Type</td><td>"+(dObj.opmode?dObj.opmode:"N/A")+"</td></tr>";
str += "</tbody></table>";
str += "</td><td valign='top'>";
str += "<table class='datatable' width='100%'><tbody>";
str += "<tr><td colspan='2'><div class='containerheader'><h3>Rates</h3></div></td></tr>";
str += "<tr><td class='labelcell' width='30%' nowrap>Basic Rates (Mbps)</td><td>"+(dObj.rates?dObj.rates:"N/A")+"</td></tr>";
str += "<tr><td class='labelcell' nowrap>Supported Rates (Mbps)</td><td>"+(dObj.txrates?dObj.txrates:"N/A")+"</td></tr>";
str += "</tbody></table>";
str += "</td></tr>";
str += "<tr><td valign='top'>";
str += "<table class='datatable' width='100%'><tbody>";
str += "<tr><td colspan='2'><div class='containerheader'><h3>Operation Parameters</h3></div></td></tr>";
str += "<tr><td class='labelcell' width='30%' nowrap>Channel</td><td>"+(dObj.channel?dObj.channel:"N/A")+"</td></tr>";
str += "<tr><td class='labelcell' nowrap>EIRP Level</td><td>"+(dObj.power?dObj.power:"N/A")+"</td></tr>";
str += "</tbody></table>";
str += "</td></tr>";
str += "</tbody></table>";
str += "</div>";
return str;
}
}
var MMH = new MonitorMeshHelper();
function ApMeshHelper() {
this.getApGroupDetail = function(apgroup) {
var cmd = "show ap-group \""+apgroup+"\"";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var node = (xDoc) ? WebUtil.getResult(xDoc) : null;
var rows = node.getElementsByTagName("r");
var obj  = new Object();
for(var i=0; i<rows.length; i++) {
var str = rows[i].childNodes;
var key = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
var val = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
if(key == "Mesh Radio profile")
obj.meshRadioProfile = val;
else if(key == "Mesh Cluster profile") {
if(val != "N/A") {
var data = val.match(new RegExp("(.*)[\ ]+priority(.*)"));
obj.meshDomainProfile = JsspCore.trim(data[1]);
obj.meshDomainProfilePriority = JsspCore.trim(data[2]);
}
}
}
return obj;
}
this.getMeshDomainDetail = function(pname) {
if(!pname)
return null;
var cmd = "show ap mesh-cluster-profile \""+pname+"\"";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var node = (xDoc) ? WebUtil.getResult(xDoc) : null;
var rows = node.getElementsByTagName("r");
var obj  = new Array();
for(var i=0; i<rows.length; i++) {
var str = rows[i].childNodes;
var key = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
var val = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
if(key == "Parameter" && val == "Value") continue;
if(obj[key] == null) {
if(key == "WPA Hexkey" || key == "WPA Passphrase") continue;
obj[key] = (val == "N/A" ? "" : val);
if(val == "a")  {
obj.bPhyTypeA = true;
obj.bPhyTypeBG = false;
} else {
obj.bPhyTypeA = false;
obj.bPhyTypeBG = true;
}
}
}
return obj;
}
this.getMeshRadioDetail = function(pname) {
if(!pname)
return null;
var cmd = "show ap mesh-radio-profile \""+pname+"\"";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var node = (xDoc) ? WebUtil.getResult(xDoc) : null;
var rows = node.getElementsByTagName("r");
var obj  = new Array();
for(var i=0; i<rows.length; i++) {
var str = rows[i].childNodes;
var key = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
var val = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
if(key == "Parameter" && val == "Value") continue;
if(obj[key] == null) {
obj[key] = (val == "N/A" ? "" : val);
}
}
return obj;
}
this.genMeshHtml = function(obj) {
var _key="", str = "";
for(_key in obj) {
if(_key == "bPhyTypeA" || _key == "bPhyTypeBG") continue;
str += "<tr><td class='labelcell' width='35%'>"+_key;
str += "<td>"+obj[_key]+"</td></tr>";
}
return str;
}
this.getMeshDetail = function(apgroup) {
var obj = this.getApGroupDetail(apgroup);
obj.meshDomain = this.getMeshDomainDetail(obj.meshDomainProfile);
obj.meshRadio = this.getMeshRadioDetail(obj.meshRadioProfile);
return obj;
}
}
var ApMeshHelper = new ApMeshHelper();
