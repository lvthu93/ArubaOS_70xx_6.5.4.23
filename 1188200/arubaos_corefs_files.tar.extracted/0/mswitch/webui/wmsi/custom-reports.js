function CustomReport() {
this.name = null;
this.id = null;
this.type = null;
this.url = null;
this.tModified = null;
}
function CustomReportFormatter() {
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "crid";
ids[ids.length] = o.id;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "name": return o.name;
case "id": return o.id;
case "type":
switch (o.type) {
case "ap": return "1-ap";
case "sta": return "2-sta";
case "event": return "3-event";
default: return o.type;
}
break;
case "url": return o.url;
case "time": return o.tModified;
default: return null;
}
}
this.fmt = function(o, name) {
switch (name) {
case "name": return o.name;
case "id": return o.id;
case "type":
switch (o.type) {
case "ap": return "AP";
case "sta": return "Client";
case "event": return "Event";
default: return o.type;
}
break;
case "url": return o.url;
case "time": return o.tModified;
default: return null;
}
}
this.details = function(o) {
return "&nbsp;"
}
}
function CustomReports() {
this.crs = null;
this.srt = new SrchRsltTblI();
this.srt.sc = new Array(
"name", "asc", "type", "asc", "time", "desc");
this.srt.columns = new Array(
"type", "Type", "name", "Name", "url", "URL",
"time", "Modified Time");
this.srt.groupBy = null;
this.srt.listener = null;
this.srt.formatter = new CustomReportFormatter();
this.load = function() {
if (this.crs) return true;
if (!(this.crs = ArciHelper.crs)) return false;
SrchH.sort(this.crs, this.srt.sc, this.srt.formatter);
return true;
}
this.save = function() {
var out = "<aruba>\n" + "  <status>ok</status>\n";
for (var i = 0; i < this.crs.length; i++) {
var cr = this.crs[i];
if (cr == null) continue;
out += "  <cr>\n" +
"    <name>" + HtmlHS.esc(cr.name) + "</name>\n" +
"    <type>" + HtmlHS.esc(cr.type) + "</type>\n" +
"    <url>" + HtmlHS.esc(cr.url) + "</url>\n" +
"    <t>" + cr.tModified + "</t>\n" +
"  </cr>\n";
}
out += "</aruba>\n";
var args = "opcode=cr-save&operand=" + escape(out);
var r = WmsHelper.httpRequestII(WmsHelper.extCgi, args, true);
if (r.status != 200 || !r.ok) {
alert("Can't save custom reports: " + r.reason);
return false;
}
var txt = HtmlHS.trim(WmsHelper.strerror(r.dom));
if (txt && txt.length > 0)
alert(txt);
return true;
}
this.del = function(name) {
for (var i = 0; i < this.crs.length; i++) {
if (this.crs[i] && this.crs[i].name == name)
this.crs[i] = null;
}
return true;
}
this.add = function(name, type, url) {
var cr = new CustomReport();
cr.name = name;
cr.type = type;
cr.url = url;
cr.id = escape(name);
cr.tModified = Math.floor((new Date()).getTime() / 1000);
this.del(cr.name);
this.crs[this.crs.length] = cr;
return true;
}
this.has = function(name) {
if (this.crs == null) return false;
for (var i = 0; i < this.crs.length; i++) {
if (this.crs[i] && this.crs[i].name == name)
return true;
}
return false;
}
}
var CustomReports = new CustomReports();
