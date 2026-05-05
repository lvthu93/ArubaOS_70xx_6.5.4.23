function SrchH() {
this.isc = null;
this.ifmt = null;
this.cmp = function(a, b) {
var ta = typeof(a), tb = typeof(b);
if (ta != tb) {
if (a && a.toString) a = a.toString();
if (b && b.toString) b = b.toString();
ta = tb = "string";
}
switch (ta) {
case "object":
default:
if (a && typeof(a.toString) == "function")
a = a.toString();
if (b && typeof(b.toString) == "function")
b = b.toString();
case "string":
if (a && a.length <= 0) a = null;
if (b && b.length <= 0) b = null;
if (a == null || b == null) {
if (a != null) return -1;
else if (b != null) return 1;
return 0;
}
ta = a.toLowerCase(); tb = b.toLowerCase();
if (ta > tb) return 1;
else if (ta < tb) return -1;
return 0;
case "number":
return a - b;
case "boolean":
a = a ? 1 : 0; b = b ? 1 : 0;
return a - b;
}
}
this.scIsActive = function(sc, name) {
if (sc == null || sc.length < 2) return false;
return sc[0] == name;
}
this.scIsAsc = function(sc, name) {
if (sc == null || sc.length < 2) return false;
for (var i = 0; i < sc.length - 1; i += 2) {
if (sc[i] == name) {
return sc[i + 1] == "asc";
}
}
return false;
}
this.scGetIndex = function(sc, name) {
if (sc == null || sc.length < 2) return false;
for (var i = 0; i < sc.length - 1; i += 2) {
if (sc[i] == name) {
return i >> 1;
}
}
return -1;
}
this.scIsSortable = function(sc, name) {
if (sc == null || sc.length < 2) return false;
for (var i = 0; i < sc.length - 1; i += 2) {
if (sc[i] == name) {
return true;
}
}
return false;
}
this.iscToggle = function(sc, name, bToggle) {
if (sc == null || sc.length < 2) return false;
var ix = -1;
for (var i = 0; i < sc.length - 1; i += 2) {
if (sc[i] == name) {
ix = i;
break;
}
}
if (ix < 0) return;
else if (ix == 0) {
if (bToggle) {
sc[1] = sc[1] == "asc" ? "desc" : "asc";
}
}
else {
var a = sc[ix], b = sc[ix + 1];
for (var j = ix - 2; j >= 0; j -= 2) {
sc[j + 2] = sc[j];
sc[j + 3] = sc[j + 1];
}
sc[0] = a; sc[1] = b;
}
}
this.scToggle = function(sc, name) {
this.iscToggle(sc, name, true);
}
this.scToggleII = function(sc, groupBy, name) {
if (groupBy == null || groupBy == name) {
this.iscToggle(sc, name, true);
}
else {
if (this.scGetIndex(sc, name) == 1) {
this.iscToggle(sc, name, false);
this.iscToggle(sc, name, true);
}
else {
this.iscToggle(sc, name, false);
}
this.iscToggle(sc, groupBy, false);
}
}
this.scSetActive = function(sc, name) {
this.iscToggle(sc, name, false);
}
this.scToString = function(sc) {
var out = "";
for (var i = 0; i < sc.length - 1; i += 2) {
if (i != 0) out += ",";
out += sc[i] + "," + (sc[i + 1] == "asc" ? "asc" : "desc");
}
return out;
}
this.scFromString = function(sc, s) {
var l = s.split(",");
for (var i = 0; i < l.length; i++)
l[i] = JsspCore.trim(l[i]);
for (var i = l.length - 2; i >= 0; i -= 2) {
this.scSetActive(sc, l[i]);
if ((l[i + 1] == "asc") != this.scIsAsc(sc, l[i]))
this.scToggle(sc, l[i]);
}
}
this.icmp = function(a, b) {
var sc = SrchH.isc;
for (var i = 0; i < sc.length; i += 2) {
var dir = sc[i + 1] == "asc";
var va = null, vb = null;
if (SrchH.ifmt) {
va = SrchH.ifmt.get(a, sc[i]);
vb = SrchH.ifmt.get(b, sc[i]);
}
else {
va = eval("a." + sc[i]);
vb = eval("b." + sc[i]);
}
var v = SrchH.cmp(va, vb);
if (v != 0) {
return dir ? v : -v;
}
}
return 0;
}
this.sort = function(a, sc, fmt) {
this.isc = sc;
this.ifmt = fmt;
a.sort(this.icmp);
}
this.filter = function() {
var args = arguments;
if (args.length <= 1) return null;
var a = args[0];
var fmt = args[1];
var nvs = null;
if (args[2] instanceof Array) {
nvs = args[2];
}
else {
nvs = new Array();
for (var i = 2; i < args.length - 2; i += 3) {
nvs[nvs.length] = args[i];
nvs[nvs.length] = args[i + 1];
nvs[nvs.length] = args[i + 2];
}
}
var b = new Array();
for (var i = 0; i < a.length; i++) {
var v = true;
for (var j = 0; j < nvs.length - 2; j += 3) {
if (fmt) {
v = fmt.get(a[i], nvs[j]);
}
else {
v = eval("a[" + i + "]." + nvs[j]);
}
v = v == null ? "" : v.toString();
if (nvs[j + 2]) {
v = (v == nvs[j + 1]);
}
else {
v = (v.toLowerCase().indexOf(nvs[j + 1].toLowerCase()) >= 0);
}
if (!v)
break;
}
if (v) {
b[b.length] = a[i];
}
}
return b;
}
this.filterii = function() {
var args = arguments;
if (args.length <= 2) return null;
var a = args[0];
var fmt = args[1];
var v = args[2];
v = v == null ? "" : v.toString();
var ns = null;
if (args[3] instanceof Array) {
ns = args[3];
}
else {
ns = new Array();
for (var i = 3; i < args.length - 1; i += 2) {
ns[ns.length] = args[i];
ns[ns.length] = args[i + 1];
}
}
var b = new Array();
for (var i = 0; i < a.length; i++) {
var vv = true;
for (var j = 0; j < ns.length; j++) {
if (fmt) {
vv = fmt.get(a[i], ns[j]);
}
else {
vv = eval("a[" + i + "]." + ns[j]);
}
vv = vv == null ? "" : vv.toString();
if (ns[j + 1]) {
vv = (vv == v);
}
else {
vv = (vv.indexOf(v) >= 0);
}
if (!vv)
break;
}
if (vv) {
b[b.length] = a[i];
}
}
return b;
}
this.genPageLinks = function(start, pageSize, length, total, linkSize, listener) {
var o = new Object();
o.start = start;
o.pageSize = pageSize;
o.length = length;
o.total = total;
o.linkSize = linkSize;
o.links = new Array();
o.prev = -1;
o.next = -1;
var l = o.links;
var n = o.linkSize;
for (var i = 0; i < n * 2 + 1; i++) {
l[i] = -1;
}
for (var i = 0; i <= n; i++) {
l[n - i] = start - i * pageSize;
if (l[n - i] >= total) l[n - i] = -1;
l[n + i] = start + i * pageSize;
if (l[n + i] >= total) l[n + i] = -1;
}
o.prev = l[n - 1];
o.next = l[n + 1];
var out = "";
if (o.prev >= 0) {
out += "<A href=\"javascript:void(" + listener + ".gotoPage(" +
o.prev + "))\" class='jumpLink'>Previous</A>&nbsp;&nbsp;";
}
for (var i = 0; i < n * 2 + 1; i++) {
if (i == n) {
out += "<B>" + (o.links[i] / o.pageSize + 1) +
"</B>&nbsp;&nbsp;";
}
else if (o.links[i] >= 0) {
out += "<A href=\"javascript:void(" + listener +
".gotoPage(" + o.links[i] + "))\" class='jumpLink'>" +
(o.links[i] / o.pageSize + 1) + "</A>&nbsp;&nbsp;";
}
}
if (o.next >= 0) {
out += "<A href=\"javascript:void(" + listener + ".gotoPage(" +
o.next + "))\" class='jumpLink'>Next</A>&nbsp;&nbsp;";
}
out += "|&nbsp;&nbsp;" + (o.start + 1) + "-" +
(o.start + o.length) + "&nbsp;of&nbsp;" + o.total;
out += "&nbsp;";
return out;
}
this.genPageSizeSelect = function(name, start, pageSizes, pageSize, listener) {
if (start == null || !isFinite(start)) start = 0;
if (pageSize == null || !isFinite(pageSize)) pageSize = 10;
for (var i = 0; i < pageSizes.length; i++) {
if (pageSizes[i] >= pageSize) {
pageSize = pageSizes[i]; break;
}
}
if (pageSize >= pageSizes[pageSizes.length - 1]) {
pageSize = pageSizes[pageSizes.length - 1];
}
var out = "<" + "SELECT name='" + name + "'";
if (listener == null) {
out += ">";
}
else {
out += " onChange='" + listener + ".gotoPage(" + start + ")'>";
}
for (var i = 0; i < pageSizes.length; i++) {
out += "<" + "OPTION value='" + pageSizes[i] + "'" +
(pageSize == pageSizes[i] ? " selected" : "") + ">" +
pageSizes[i] + "</OPTION>";
}
out += "</" + "SELECT" + ">";
return out;
}
this.genSortLink = function(text, sc, name, listener) {
var out = "<A href=\"javascript:void(" + listener +
".toggleSort('" + JsspCore.sgmlEsc(name) +
"'))\" class='jumpLink'>" + text + " ";
var bActive = SrchH.scIsActive(sc, name);
if (SrchH.scIsAsc(sc, name)) {
out += ArciHelper.genUpArrow(bActive);
}
else {
out += ArciHelper.genDownArrow(bActive);
}
out += "</A>";
return out;
}
this.genSortLinkII = function(text, sc, name, groupBy, listener) {
var out = "<A href=\"javascript:void(" + listener +
".toggleSort('" + name +
"'))\" class='jumpLink'>" + text + " ";
var bActive = false;
if (groupBy == null) {
bActive = SrchH.scIsActive(sc, name);
}
else {
bActive = SrchH.scGetIndex(sc, name) <= 1;
}
if (SrchH.scIsAsc(sc, name)) {
out += ArciHelper.genUpArrow(bActive);
}
else {
out += ArciHelper.genDownArrow(bActive);
}
out += "</A>";
return out;
}
this.getDetailsButton = function(listener, bClosed) {
if (listener == null) listener = "SrchH";
var out = "<SPAN style='cursor: pointer' " +
"name='.panel.details-button' " +
"onClick='" + listener + ".toggleDetails(this)'>" +
ArciHelper.genZoomIcon(bClosed ? "in" : "out") +
"</SPAN>";
return out;
}
this.isDetailsOpen = function(x) {
var tr = JsxwTableHelper.getTR(x);
if (tr == null) return;
var t = JsxwTableHelper.getTable(tr);
if (t == null) return;
var trii = t.rows[tr.rowIndex + 1];
if (trii == null || trii.getAttribute("_o_rowType") != "details") {
return false;
}
return trii.style.display != "none";
}
this.showDetails = function(x, bShow) {
var tr = JsxwTableHelper.getTR(x);
if (tr == null) return;
var t = JsxwTableHelper.getTable(tr);
if (t == null) return;
var trii = t.rows[tr.rowIndex + 1];
if (trii == null || trii.getAttribute("_o_rowType") != "details") {
return;
}
trii.style.display = bShow ? "" : "none";
x = t._o_iretrieve("details-button", tr);
if (x && x.panel) {
x.panel.innerHTML =
ArciHelper.genZoomIcon(bShow ? "out" : "in");
}
}
this.toggleDetails = function(x) {
this.showDetails(x, !this.isDetailsOpen(x));
}
this.genGroupBySelect = function(name, gns, g, listener) {
var out = "<" + "SELECT name='" + name + "'";
if (listener == null) {
out += ">";
}
else {
out += " onChange='" + listener + ".onGroupByChange(this)'>";
}
for (var i = 0; i < gns.length - 1; i += 2) {
out += "<" + "OPTION value='" + gns[i] + "'" +
(g == gns[i] ? " selected" : "") + ">" +
gns[i + 1] + "</OPTION>";
}
out += "</" + "SELECT" + "> ";
return out;
}
this.getGroupButton = function(listener, bClosed) {
if (listener == null) listener = "SrchH";
var out = "<SPAN style='cursor: pointer' " +
"name='.panel.details-button' " +
"onClick='" + listener + ".toggleGroup(this)'>" +
ArciHelper.genZoomIcon(bClosed ? "in" : "out") +
"</SPAN>";
return out;
}
this.isGroupOpen = function(x) {
var tr = JsxwTableHelper.getTR(x);
if (tr == null) return;
var t = JsxwTableHelper.getTable(tr);
if (t == null) return;
var trii = t.rows[tr.rowIndex + 1];
if (trii == null) return;
if (trii == null || trii.getAttribute("_o_rowType") != "normal") {
return false;
}
return trii.style.display != "none";
}
this.showGroup = function(x, bShow) {
var tr = JsxwTableHelper.getTR(x);
if (tr == null) return;
var t = JsxwTableHelper.getTable(tr);
if (t == null) return;
var trii = t.rows[tr.rowIndex + 1];
if (trii == null) return;
if (trii == null || trii.getAttribute("_o_rowType") != "normal") {
return false;
}
x = t._o_iretrieve("details-button", tr);
if (x && x.panel) {
x.panel.innerHTML =
ArciHelper.genZoomIcon(bShow ? "out" : "in");
}
for (var i = tr.rowIndex + 1; i < t.rows.length; i++) {
var r = t.rows[i];
var type = r && r.getAttribute ? r.getAttribute("_o_rowType") : null;
if (type != "normal" && type != "details") break;
if (type == "details") continue;
r.style.display = bShow ? "" : "none";
var d = r.cells[0];
this.showDetails(d, bShow ? this.isDetailsOpen(d) : false);
}
}
this.toggleGroup = function(x) {
this.showGroup(x, !this.isGroupOpen(x));
}
}
var SrchH = new SrchH();
function SrchRsltTblI() {
this.sc = null;
this.columns = null;
this.groupBy = null;
this.groupBys = null;
this.bCheck = false;
this.bRadio = false;
this.listener = null;
this.formatter = null;
this.hh = new HtmlH();
this.rix = 0;
this.getNoColumns = function() {
var n = this.columns.length >> 1;
if (this.bCheck || this.bRadio) n++;
if (this.groupBy) {
var cn = null;
for (var i = 0; i < this.columns.length - 1; i += 2) {
if (this.columns[i] == this.groupBy) {
cn = this.columns[i + 1];
break;
}
}
if (!cn) n++;
}
return n;
}
this.clear = function() {
this.rix = 0;
this.hh.C();
}
this.header = function(id) {
with (this.hh) {
C();
TABLE("id", id, "class", "datatable zebrastrip", "cellspacing", "0");
return toString();
}
}
this.footer = function() {
return "</table>";
}
this.titleRow = function(title) {
var nc = this.getNoColumns();
with (this.hh) {
C();
B("div", "class", "groupbycontainer");
if (title) T("<B>" + title + "</B>");
if (this.groupBys && this.groupBys.length > 0) {
if (title) T(": ");
T("Group By ");
T(SrchH.genGroupBySelect(
".input.group-by",  this.groupBys, this.groupBy,
this.listener));
if (this.groupBy) {
T(SrchH.genSortLink(
"", this.sc, this.groupBy, this.listener));
}
}
E();
return toString();
}
}
this.headerRow = function() {
with (this.hh) {
C();
TR();
if (this.bCheck) {
TH();
B("input", "type", "checkbox", "name", ".check.all",
"class", "radiocheckbox",
"onClick", "JsxwTableHelper.checkSelectAll(this)");
E();
E();
}
else if (this.bRadio) {
TH();
B("input", "type", "radio", "name", ".check.",
"class", "radiocheckbox",
"onClick", "JsxwTableHelper.checkSelect(this)");
E();
E();
}
if (this.groupBy) {
TH();
T("&nbsp;");
E();
}
for (var i = 0; i < this.columns.length - 1; i += 2) {
var n = this.columns[i];
var t = this.columns[i + 1];
if (n != this.groupBy) {
TH();
if (SrchH.scIsSortable(this.sc, n)) {
T(SrchH.genSortLinkII(
t, this.sc, n, this.groupBy, this.listener));
}
else {
TII(t);
}
E();
}
}
E();
return toString();
}
}
this.isNewGroup = function(o, n) {
if (this.groupBy == null) return false;
if (o == null || n == null) return true;
var vo = this.formatter.get(o, this.groupBy);
var vn = this.formatter.get(n, this.groupBy);
return vo != vn;
}
this.groupBar = function(o) {
var nc = this.getNoColumns();
var ng = null;
for (var i = 0; i < this.groupBys.length - 1; i += 2) {
if (this.groupBys[i] == this.groupBy) {
ng = this.groupBys[i + 1];
break;
}
}
if (ng == null) ng = this.groupBy;
if (this.bCheck || this.bRadio) nc--;
with (this.hh) {
C();
TR("_o_rowType", "group", "class", "groupbyrow");
if (this.bCheck || this.bRadio) {
TD("nowrap", null);
T("&nbsp;");
E();
}
TD("nowrap", null);
T(SrchH.getGroupButton(this.listener, false));
E();
TD("colspan", nc - 1);
T(ng + " : " + this.formatter.fmt(o, this.groupBy));
E();
E();
return toString();
}
}
var lightRowFlag = true;
this.dataRow = function(o) {
with (this.hh) {
C();
var ids = this.formatter.fmtId(o);
var lightRowClass = "darkrow" ;
if ( lightRowFlag ) {
lightRowClass = "lightrow" ;
}
lightRowFlag  = !lightRowFlag ;
TR("_o_rowType", "normal","class",lightRowClass, ids);
if (this.bCheck) {
TD("class", "selectthiscell", "nowrap", null);
B("input", "type", "checkbox", "name", ".check.",
"class", "radiocheckbox",
"onClick", "JsxwTableHelper.checkSelect(this)");
E();
E();
}
else if (this.bRadio) {
TD("class", "selectthiscell", "nowrap", null);
B("input", "type", "radio", "name", ".check.",
"class", "radiocheckbox",
"onClick", "JsxwTableHelper.checkSelect(this)");
E();
E();
}
if (this.groupBy) {
TD("nowrap", null); T("&nbsp;"); E();
}
for (var i = 0; i < this.columns.length - 1; i += 2) {
var n = this.columns[i];
if (n != this.groupBy) {
if (this.formatter.wrap && this.formatter.wrap(o, n)) {
TD();
} else {
TD("nowrap", null);
}
TII(this.formatter.fmt(o, n));
E();
}
}
E();
return toString();
}
}
this.detailsRow = function(o) {
var nc = this.getNoColumns();
with (this.hh) {
C();
TR("_o_rowType", "details", "class", "detailsrow",
"style", "display: none");
TD("colspan", nc, "class", "detailscell");
B("DIV", "class", "details");
T(this.formatter.details(o));
E();
E();
E();
return toString();
}
}
this.dataRows = function(os) {
var out = "";
for (var i = 0; i < os.length; i++) {
var o, n;
o = i - 1 >= 0 ? os[i - 1] : null;
n = os[i];
if (this.isNewGroup(o, n)) {
out += this.groupBar(n);
}
out += this.dataRow(n) +
this.detailsRow(n);
}
return out;
}
this.emptyRow = function() {
var nc = this.getNoColumns();
with (this.hh) {
C();
TR();
TD("colspan", nc);
T("None found.");
E();
E();
return toString();
}
}
this.pageLinksRow = function(start, pageSizes, pageSize, length, total, nLinks) {
var nc = this.getNoColumns();
with (this.hh) {
C();
TR("class","datatableplaintr");
TD("colspan", nc, "style", "text-align: center");
T(SrchH.genPageLinks(
start, pageSize, length, total, nLinks,
this.listener));
T(SrchH.genPageSizeSelect(
".input.page-size", start, pageSizes,
pageSize, this.listener));
E();
E();
return toString();
}
}
this.doItAll = function(id, title, os, start, pageSizes, pageSize, length, total) {
this.clear();
var out = "" +
this.titleRow(title) +
this.header(id) +
this.headerRow();
if (os == null || os.length <= 0) {
out += this.emptyRow();
}
else {
out += this.dataRows(os) +
this.pageLinksRow(start, pageSizes, pageSize, length, total,
4);
}
out += this.footer();
return out;
}
this.doItAllII = function(id, title, os) {
this.clear();
var out = "" +
this.titleRow(title) +
this.header(id) +
this.headerRow();
if (os == null || os.length <= 0) {
out += this.emptyRow();
}
else {
out += this.dataRows(os);
}
out += this.footer();
return out;
}
}
