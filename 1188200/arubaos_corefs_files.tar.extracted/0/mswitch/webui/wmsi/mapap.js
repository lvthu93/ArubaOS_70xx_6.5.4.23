function Gap() {
this.name = null;
this.wiredMac = null;
this.ip = null;
this.apType = null;
this.serialNo = null;
this.status = null;
this.apGroup = null;
this.fqln = null;
this.mt = 0;
}
function GapFormatter() {
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "mac";
ids[ids.length] = o.wiredMac;
ids[ids.length] = "name";
ids[ids.length] = o.name;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "name": return o.name;
case "mac": return o.wiredMac;
case "ip": return o.ip;
case "ap-type": return o.apType;
case "serial-no": return o.serialNo;
case "status": return o.status;
case "ap-group": return o.apGroup;
case "fqln": return o.fqln;
case "mt": return o.mt;
default: return null;
}
}
this.fmt = function(o, name) {
switch (name) {
case "name": return HtmlHS.esc(o.name);
case "mac": return HtmlHS.esc(o.wiredMac);
case "ip": return HtmlHS.esc(o.ip);
case "ap-type": return APName.user_visible_model(o.apType)
case "serial-no": return HtmlHS.esc(o.serialNo);
case "status": return HtmlHS.esc(o.status);
case "ap-group": return HtmlHS.esc(o.apGroup);
case "fqln": return HtmlHS.esc(o.fqln);
case "mt": return WmsHelper.formatTime(o.mt);
default: return "&nbsp;";
}
}
this.details = function(o) {
return "&nbsp;"
}
}
function Campus(name) {
this.name = name;
this.bldgs = new Array();
}
function Building(name) {
this.name = name;
this.floors = new Array();
}
function Floor(name) {
this.name = name;
}
function cmpName(a, b) {
an = a.name.toLowerCase();
bn = b.name.toLowerCase();
if (an < bn) return -1;
else if (an > bn) return 1;
else return 0;
}
function APName() {
this.user_visible_model = function(s) {
var i;
for (i = 0; i < APInfo.apinfo.length; i++) {
if (s == APInfo.apinfo[i].ap_int_name) {
return APInfo.apinfo[i].ap_user_name;
}
}
return s;
}
}
var APName = new APName();
function FqlnMapper() {
this.sc = new Array();
this.srt = new SrchRsltTblI();
this.srt.sc = new Array(
"name", "asc", "mt", "desc", "mac", "asc", "ip", "asc", "ap-type", "asc",
"serial-no", "asc", "status", "asc", "fqln", "asc");
this.srt.columns = new Array(
"name", "AP Name", "mac", "Wired MAC", "serial-no", "Serial #",
"ap-type", "AP Type", "ip", "IP Address", "fqln", "FQLN",
"status", "Status", "mt", "Last Update Time");
this.srt.groupBy = null;
this.srt.groupBys = null;
this.srt.listener = "FqlnMapper";
this.srt.formatter = new GapFormatter();
this.srt.bCheck = true;
this.pageSizes = new Array(5, 10, 25, 50, 100);
this.start = 0;
this.length = 0;
this.total = 0;
this.pageSize = 10;
this.campuses = new Array();
this.search = function() {
var t = document.getElementById("search-table");
if (t) JsxwTableHelper.init(t, 1, ".check.");
this.sc["name"] = JsspCore.trim(t._o_iget("name"));
this.sc["fqln"] = JsspCore.trim(t._o_iget("fqln"));
this.sc["wired-mac"] = JsspCore.trim(t._o_iget("wired-mac"));
this.sc["serial-no"] = JsspCore.trim(t._o_iget("serial-no"));
this.sc["ip"] = JsspCore.trim(t._o_iget("ip"));
this.sc["status"] = JsspCore.trim(t._o_iget("status"));
var f = document.getElementById("search-form");
this.start = 0;
this.pageSize = parseInt(f.elements[".input.page-size"].value);
this.doRealSearch();
return false;
}
this.resetForm = function(x) {
var f = x.form;
for (var i = 0; i < f.elements.length; i++) {
var e = f.elements[i];
if (e.disabled) continue;
switch (e.tagName.toUpperCase()) {
case "INPUT":
if (e.type.toUpperCase() == "TEXT")
e.value = e.defaultValue;
break;
case "SELECT": e.selectedIndex = 0; break;
}
}
}
this.gotoPage = function(start) {
var t = document.getElementById("search-result-table");
var pageSize = parseInt(t._o_iget("page-size"));
if (start == null || start < 0 || !isFinite(start)) {
start = this.start;
if (!isFinite(start) || start < 0)
start = 0;
}
if (pageSize < 0 || !isFinite(pageSize)) pageSize = 10;
start = WmsHelper.getStartIndex(start, pageSize);
this.start = start;
this.pageSize = pageSize;
this.doRealSearch();
return true;
}
this.toggleSort = function(name) {
SrchH.scToggleII(this.srt.sc, this.srt.groupBy, name);
this.gotoPage();
}
this.toggleDetails = function(x) {
SrchH.toggleDetails(x);
}
this.toggleGroup = function(x) {
SrchH.toggleGroup(x);
}
this.onGroupByChange = function(x) {
var n = x.options[x.selectedIndex].value;
if (n.length <= 0) n = null;
this.srt.groupBy = n;
if (n) SrchH.scSetActive(this.srt.sc, n);
this.gotoPage();
}
this.doRealSearch = function() {
var args = "opcode=wlm-search-probes&start=" + this.start +
"&page-size=" + this.pageSize;
for (var i in this.sc) {
if (this.sc[i] && this.sc[i].length > 0) {
args += "&" + i + "=" + this.sc[i];
}
}
args += "&sort-criteria=" + escape(SrchH.scToString(this.srt.sc));
var r = WmsHelper.httpGet(args);
if (r.status != 200 || !r.ok) {
alert("Can't query server: " + r.reason);
return;
}
var aps = new Array();
var x = r.dom.getElementsByTagName("aruba");
if (x && x.length > 0) x = x[0];
for (var i = x.firstChild; i; i = i.nextSibling) {
switch (i.tagName) {
case "start": this.start = WmsHelper.nodeToInt(i); break;
case "length": this.length = WmsHelper.nodeToInt(i); break;
case "total": this.total = WmsHelper.nodeToInt(i); break;
case "gap":
var a = new Gap();
for (var j = i.firstChild; j; j = j.nextSibling) {
switch (j.tagName) {
case "name": a.name = WmsHelper.nodeToString(j); break;
case "wired-mac": a.wiredMac = WmsHelper.nodeToString(j); break;
case "ip": a.ip = WmsHelper.nodeToString(j); break;
case "ap-type": a.apType = WmsHelper.nodeToString(j); break;
case "serial-no": a.serialNo = WmsHelper.nodeToString(j); break;
case "status": a.status = WmsHelper.nodeToString(j); break;
case "ap-group": a.apGroup = WmsHelper.nodeToString(j); break;
case "fqln": a.fqln = WmsHelper.nodeToString(j); break;
case "mt": a.mt = WmsHelper.nodeToInt(j); break;
}
}
aps[aps.length] = a;
break;
}
}
var out = null;
with (HtmlHS) {
C();
B("div", "class", "containerheader");
T("<h3>Search Result</h3>" +
"<a class='searchagain' href=\"javascript:void(" +
"ArciHelper.toggleSearch())\">" +
"<span id='toggle-search-link' " +
"name='toggle-search-link'>" +
"Search</span></a>");
E();
out = toString();
C();
}
with (this.srt) {
clear();
out += header("search-result-table") + headerRow();
if (aps == null || aps.length <= 0) {
out += emptyRow();
}
else {
out += dataRows(aps) +
pageLinksRow(this.start, this.pageSizes, this.pageSize,
this.length, this.total, 4);
}
out += footer();
}
out = ArciHelper.nscHead + out + ArciHelper.nscTail;
var t = document.getElementById("search-result");
t.innerHTML = out;
t = document.getElementById("search-result-table");
if (t) JsxwTableHelper.init(t, 1, ".check.");
return;
}
this.loadBuildingInfo = function() {
var args = "opcode=ss-search-building&start=0&page-size=100000";
var r = WmsHelper.httpGet(args);
if (r.status != 200 || !r.ok) {
alert("Can't search building: " + r.reason);
return;
}
this.campuses = new Array();
var x = r.dom.getElementsByTagName("aruba");
if (x == null || x.length <= 0) return null;
x = x[0];
var hc = new Array();
for (var i = x.firstChild; i; i = i.nextSibling) {
if (i.tagName != "building-xg")
continue;
var campusName = null;
var buildingName = null;
var floors = new Array();
for (var j = i.firstChild; j; j = j.nextSibling) {
switch (j.tagName) {
case "campus-name": campusName = WmsHelper.nodeToString(j); break;
case "building-name": buildingName=WmsHelper.nodeToString(j); break;
case "floor-name":
floors[floors.length] = new Floor(WmsHelper.nodeToString(j));
break;
}
}
if (!campusName || !buildingName)
continue;
var b = new Building(buildingName);
b.floors = floors;
b.floors.sort(cmpName);
var c = hc[campusName];
if (c == null) {
c = new Campus(campusName);
hc[campusName] = c;
this.campuses[this.campuses.length] = c;
}
c.bldgs[c.bldgs.length] = b;
}
this.campuses.sort(cmpName);
for (var i = 0; i < this.campuses.length; i++) {
this.campuses[i].bldgs.sort(cmpName);
}
var f = document.getElementById("fqln-form");
var s = f.elements["campus"];
var out = "";
with (HtmlHS) {
C();
B("select", "name", "campus", "onchange",
"FqlnMapper.onCampusChange()");
if (this.campuses.length <= 0) {
B("option", "value", "");
T("N/A");
E();
}
else {
for (var i = 0; i < this.campuses.length; i++) {
B("option", "value", this.campuses[i].name);
T(HtmlHS.esc(this.campuses[i].name));
E();
}
}
E();
out = toString();
}
s.parentNode.innerHTML = out;
this.onCampusChange();
}
this.onCampusChange = function() {
var f = document.getElementById("fqln-form");
var s = f.elements["campus"];
var campusName = s.selectedIndex >= 0 ? s.options[s.selectedIndex].value : null;
var c = null;
for (var i = 0; campusName && i < this.campuses.length; i++) {
if (this.campuses[i].name == campusName) {
c = this.campuses[i];
break;
}
}
s = f.elements["building"];
var out = "";
with (HtmlHS) {
C();
B("select", "name", "building", "onchange",
"FqlnMapper.onBuildingChange()");
if (c == null || c.bldgs.length < 0) {
B("option", "value", "");
T("N/A");
E();
}
else {
for (var i = 0; i < c.bldgs.length; i++) {
B("option", "value", c.bldgs[i].name);
T(HtmlHS.esc(c.bldgs[i].name));
E();
}
}
E();
out = toString();
}
s.parentNode.innerHTML = out;
this.onBuildingChange();
}
this.onBuildingChange = function() {
var f = document.getElementById("fqln-form");
var s = f.elements["campus"];
var campusName = s.selectedIndex >= 0 ? s.options[s.selectedIndex].value : null;
var c = null;
for (var i = 0; campusName && i < this.campuses.length; i++) {
if (this.campuses[i].name == campusName) {
c = this.campuses[i];
break;
}
}
s = f.elements["building"];
var buildingName = s.options[s.selectedIndex].value;
var b = null;
for (var i = 0; c && i < c.bldgs.length; i++) {
if (c.bldgs[i].name == buildingName) {
b = c.bldgs[i];
break;
}
}
s = f.elements["floor"];
var out = "";
with (HtmlHS) {
C();
B("select", "name", "floor", "onchange",
"FqlnMapper.onFloorChange()");
if (c == null || b == null || b.floors.length < 0) {
B("option", "value", "");
T("N/A");
E();
}
else {
for (var i = 0; i < b.floors.length; i++) {
B("option", "value", b.floors[i].name);
T(HtmlHS.esc(b.floors[i].name));
E();
}
}
E();
out = toString();
}
s.parentNode.innerHTML = out;
this.onFloorChange();
}
this.onFloorChange = function() {
return;
}
this.setFqln = function() {
var t = document.getElementById("search-result-table");
var xs = t._o_getSelected();
var objs = new Array();
for (var i = 0; xs && i < xs.length; i++) {
var name = t.rows[xs[i]].getAttribute("name");
var mac = t.rows[xs[i]].getAttribute("mac");
if (name && name.length > 0 && mac && mac.length > 0) {
var o = objs[objs.length] = new Object();
o.name = name;
o.mac = mac;
}
}
var msg = "";
if (objs.length <= 0) {
msg += "Please select APs first!\n";
}
var f = document.getElementById("fqln-form");
var campusName = f.elements["campus"].value;
var buildingName = f.elements["building"].value;
var floorName = f.elements["floor"].value;
if (campusName == null || campusName.length <= 0) {
msg += "Campus is not selected.\n";
}
if (buildingName == null || buildingName.length <= 0) {
msg += "Building is not selected.\n";
}
if (floorName == null || floorName.length <= 0) {
msg += "Floor is not selected.\n";
}
if (msg && msg.length > 0) {
alert(msg);
return false;
}
if (!confirm("This action will reboot APs. Are you sure you want to do this?")) {
return false;
}
for (var i = 0; i < objs.length; i++) {
var o = objs[i];
var args = "opcode=ss-set-fqln&wired-mac=" + escape(o.mac) +
"&ap-name=" + escape(o.name) +
"&floor-name=" + escape(floorName) +
"&building-name=" + escape(buildingName) +
"&campus-name=" + escape(campusName);
var r = WmsHelper.httpGet(args);
if (r.status != 200 || !r.ok) {
alert("Can't set fqln for " + o.name + ": " + r.reason);
return false;
}
}
this.doRealSearch();
return false;
}
this.init = function() {
var q = new JsxwQuery();
this.doRealSearch();
this.loadBuildingInfo();
}
}
var FqlnMapper = new FqlnMapper();
