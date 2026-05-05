if (typeof (__ap_essid_js_included__) == "undefined")
{
__ap_essid_js_included__ = true;
function ApamResult() {
this.start = 0;
this.length = 0;
this.total = 0;
this.apconf = null;
this.apstats = null;
this.capconf = null;
this.amstats = null;
this.all = new Array();
this.vap = new Array();
this.apassoc = new Array();
this.capassoc = new Array();
this.capstats = new Array();
this.amconf = new Array();
}
function ApamAll() {
this.phyType = null;
this.mac = null;
this.ip = null;
this.location = "N/A";
this.type = "cisco";
this.essid = null;
this.sp = null;
this.nSta = "N/A";
this.status = null;
this.vaps = new Array();
this.setValue = function(id, val) {
var bPhy = false;
switch(id) {
case 0:
this.mac = val;
break;
case 1:
this.essid = val;
break;
case 2:
this.sp = val;
break;
case 3:
this.ip = val;
break;
case 4:
this.phyType = val;
bPhy = true;
break;
case 5:
if(("ap" == val) || ("am" == val) || ("apm" == val))
this.type = val;
break;
case 6:
this.status = val;
break;
case 8:
this.location = val;
break;
case 7:
this.nSta = val;
break;
default:
break;
}
return bPhy;
}
}
function ApConfig() {
this.location = null;
this.bssid = null;
this.phyType = null;
this.channel = null;
this.essid = null;
this.opmode = null;
this.mode = null;
this.amode = null;
this.pre = null;
this.rts = null;
this.power = null;
this.maxcl = null;
this.beacon = null;
this.setValue = function(id, val) {
switch(id) {
case 0:
this.location = val;
break;
case 1:
this.phyType = val;
break;
case 2:
this.bssid = val;
break;
case 3:
this.channel = val;
break;
case 4:
this.essid = val;
break;
case 5:
this.opmode = val;
break;
case 6:
this.mode = val;
break;
case 7:
this.amode = val;
break;
case 8:
this.pre = val;
break;
case 9:
this.rts = val;
break;
case 10:
this.power = val;
break;
case 13:
this.maxcl = val;
break;
case 14:
this.beacon = val;
break;
default:
break;
}
return false;
}
}
function ApAssoc() {
this.mac = null;
this.isauth = null;
this.isassoc = null;
this.aid = null;
this.lint = null;
this.setValue = function(id, val) {
switch(id) {
case 1:
this.mac = val;
break;
case 2:
var istr = "No";
if(val.match("y"))
istr = "Yes";
this.isauth = istr;
break;
case 3:
var istr = "No";
if(val.match("y"))
istr = "Yes";
this.isassoc = istr;
break;
case 4:
this.lint = val;
break;
case 5:
this.aid = val;
break;
default:
break;
}
return false;
}
}
function ApStats() {
this.retry = null;
this.lspeed = null;
this.nonuni = null;
this.rerr = null;
this.frag = null;
this.bw = null;
this.cs = null;
this.ls = null;
this.hs = null;
this.cn = null;
this.ln = null;
this.hn = null;
this.setValue = function(id, val) {
switch(id) {
case 0:
this.retry = val;
break;
case 1:
this.lspeed = val;
break;
case 2:
this.nonuni = val;
break;
case 3:
this.rerr = val;
break;
case 4:
this.frag = val;
break;
case 5:
this.bw = val;
break;
case 6:
this.cs = val;
break;
case 7:
this.ls = val;
break;
case 8:
this.hs = val;
break;
case 9:
this.cn = val;
break;
case 10:
this.ln = val;
break;
case 11:
this.hn = val;
break;
}
return false;
}
}
function ApVap() {
this.location = null;
this.phytype = null;
this.bssid = null;
this.essid = null;
this.vlan = null;
this.opmode = null;
this.ip = null;
this.type = "Virtual AP";
this.setValue = function(id, val) {
var bPhy = false;
switch(id) {
case 1:
this.location = val;
break;
case 2:
this.phytype = val;
bPhy = true;
break;
case 3:
this.bssid = val;
break;
case 4:
this.essid = val;
break;
case 5:
this.vlan = val;
break;
case 6:
this.opmode = val;
break;
case 7:
this.ls = val;
default:
break;
}
return bPhy;
}
}
function CapConfig() {
this.bcast_ssid = null;
this.bssid = null;
this.phyType = null;
this.channel = null;
this.essid = null;
this.auth = null;
this.retry = null;
this.frag = null;
this.pre = null;
this.rts = null;
this.power = null;
this.maxcl = null;
this.beacon = null;
this.dtim = null;
this.conncl = null;
this.rates = null;
this.setValue = function(id, val) {
switch(id) {
case 0:
this.bssid = val;
break;
case 1:
this.channel = val;
break;
case 2:
this.essid = val;
break;
case 3:
this.bcast_ssid = val;
break;
case 4:
this.auth = val;
break;
case 5:
this.pre = val;
break;
case 6:
this.rts = val;
break;
case 7:
this.frag = val;
break;
case 8:
this.beacon = val;
break;
case 9:
this.power = val;
break;
case 10:
this.retry = val;
break;
case 11:
this.dtim = val;
break;
case 12:
this.maxcl = val;
break;
case 11:
this.dtim = val;
break;
case 12:
this.maxcl = val;
break;
case 13:
this.conncl = val;
break;
case 14:
this.rates = val;
break;
default:
break;
}
return false;
}
}
function CapAssoc() {
this.mac = null;
this.isauth = null;
this.isassoc = null;
this.aid = null;
this.setValue = function(id, val) {
switch(id) {
case 0:
this.mac = val;
break;
case 1:
var istr = "No";
if(val.match("y"))
istr = "Yes";
this.isauth = istr;
break;
case 2:
var istr = "No";
if(val.match("y"))
istr = "Yes";
this.isassoc = istr;
break;
case 3:
this.aid = val;
break;
default:
break;
}
return false;
}
}
function CapStats() {
this.bssid = null;
this.txpkts = null;
this.txbytes = null;
this.txerr = null;
this.rxpkts = null;
this.rxbytes = null;
this.rxerr = null;
this.txshort = null;
this.txlong = null;
this.weperr = null;
this.strength = null;
this.qual = null;
this.setValue = function(id, val) {
switch(id) {
case 0:
this.bssid = val;
break;
case 1:
this.txpkts = val;
break;
case 2:
this.txbytes = val;
break;
case 3:
this.txerr = val;
break;
case 4:
this.rxpkts = val;
break;
case 5:
this.rxbytes = val;
break;
case 6:
this.rxerr = val;
break;
case 7:
this.txshort = val;
break;
case 8:
this.txlong = val;
break;
case 9:
this.weperr = val;
break;
case 10:
this.strength = val;
break;
case 11:
this.qual = val;
break;
default:
break;
}
return false;
}
}
function AmConfig() {
this.bssid = null;
this.txpwr = null;
this.channel = null;
this.essid = null;
this.lms = null;
this.encr = null;
this.mode = null;
this.rates = null;
this.pmgmt = null;
this.status = null;
this.retry = null;
this.beacon = null;
this.dtim = null;
this.setValue = function(id, val) {
switch(id) {
case 0:
this.bssid = val;
break;
case 1:
this.essid = val;
break;
case 2:
this.txpwr = val;
break;
case 3:
this.channel = val;
break;
case 4:
this.lms = val;
break;
case 5:
this.encr = val;
break;
case 6:
this.mode = val;
break;
case 7:
this.rates = val;
break;
case 8:
this.pmgmt = val;
break;
case 9:
this.status = val;
break;
case 10:
this.rts = val;
break;
case 11:
this.beacon = val;
break;
case 12:
this.maxcl = val;
break;
case 11:
this.dtim = val;
break;
case 12:
this.retry = val;
break;
default:
break;
}
return false;
}
}
function AmStats() {
this.bssid = null;
this.scan = null;
this.monitor = null;
this.probe = null;
this.channel = null;
this.packets = null;
this.task = null;
this.mac = null;
this.ip = null;
this.status = null;
this.wiredpkts = null;
this.gcPackets = null;
this.gcBytes = null;
this.gcInterupts = null;
this.gcMaxPps = null;
this.gcCurPps = null;
this.gcUptime = null;
this.setValue = function(id, val) {
switch(id) {
case 0:
this.bssid = val;
break;
case 1:
this.scan = val;
break;
case 2:
this.monitor = val;
break;
case 3:
this.probe = val;
break;
case 5:
this.phytype = val;
break;
case 6:
this.task = val;
break;
case 7:
this.channel = val;
break;
case 8:
this.packets = val;
break;
case 9:
this.mac = val;
break;
case 10:
this.ip = val;
break;
case 11:
this.status = val;
break;
case 12:
this.wiredpkts = val;
break;
case 13:
this.gcPackets = val;
break;
case 14:
this.gcBytes = val;
break;
case 15:
this.gcInterrupts = val;
break;
case 16:
this.gcMaxPps = val;
break;
case 17:
this.gcCurPps = val;
break;
case 18:
this.gcUptime = val;
break;
default:
break;
}
return false;
}
}
function EssidFormatter() {
this.bValid = true;
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "location";
ids[ids.length] = o.location;
ids[ids.length] = "ip";
ids[ids.length] = o.ip;
ids[ids.length] = "essid";
ids[ids.length] = o.essid;
ids[ids.length] = "bssid";
ids[ids.length] = o.mac;
ids[ids.length] = "phy-type";
ids[ids.length] = o.phyType;
ids[ids.length] = "type";
ids[ids.length] = o.type;
ids[ids.length] = "stations";
ids[ids.length] = o.nSta;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "location": return o.location;
case "bssid": return o.mac;
case "ip": return o.ip;
case "phy-type": return o.phyType;
case "type": return o.type;
case "essid": return o.essid;
case "stations": return o.nSta;
default: return null;
}
}
this.fmt = function(o, name) {
var out, url;
switch (name) {
case "location": return o.location;
case "bssid": return o.mac + SrchH.getDetailsButton("SrchH", true);
return out;
case "ip": return o.ip;
case "phy-type": return o.phyType;
case "type": return o.type;
case "essid": return o.essid;
case "stations": return o.nSta;
default: return "&nbsp;";
}
}
this.details = function(o) {
switch(o.type) {
case "ap":
var s = EssidDetails.getApInfo(o.mac, o.phyType, o.ip, o.location);
if("0" != o.nSta && "N/A" != o.nSta)
s += EssidDetails.getApAssoc(o.mac, o.type, o.ip);
return s;
case "am":
case "apm":
var s = EssidDetails.getAmInfo(o.mac, o.type, o.ip);
return s;
case "cisco":
var s = EssidDetails.getCapInfo(o.mac, o.type, o.ip);
return s;
case "Virtual AP":
var s = EssidDetails.getVapInfo(o.vaps);
return s;
}
}
}
function EssidSearch() {
this.query = new JsxwQuery();
this.allStart = 0;
this.amStart = 0;
this.apStart = 0;
this.capStart = 0;
this.vapStart = 0;
this.pageSize = 10;
this.start = 0;
this.pageSizes = new Array(2, 10, 25, 50, 100, "All");
this.sortCriteria = "";
this.clazz = "all";
this.wr = null;
this.wPopAp = 0;
this.actdid = null;
this.lnstr = null;
this.sorter = new SrchRsltTblI();
this.sorter.sc = new Array("essid","asc");
this.sorter.columns = new Array(
"location", "Location", "ip", "IP", "phy-type", "PHY Type", "essid",
"ESSID", "bssid", "BSSID", "type", "Type", "stations", "Stations");
this.sorter.groupBy = "essid";
this.sorter.groupBys = new Array("essid","ESSID");
this.sorter.listener = "EssidSearch";
this.sorter.formatter = new EssidFormatter();
this.sorter.bValid = true;
this.nodeToString = function(x) {
var s = "";
if (x.nodeValue != null) s += x.nodeValue;
for (var i = x.firstChild; i != null; i = i.nextSibling) {
s += this.nodeToString(i);
}
return s;
}
this.popDetails = function(did) {
this.adid = did;
var x = document.getElementById(did);
if (x == null) return;
var tr = JsxwTableHelper.getTR(x);
var t = JsxwTableHelper.getTable(x);
if (t == null || tr == null) return;
tr = t.rows[tr.rowIndex + 1];
if (tr.style.display == "none") {
tr.style.display = "";
x.innerHTML = this.genUpArrow(false);
}
else {
tr.style.display = "none";
this.wPopAp = 0;
x.innerHTML = this.genDownArrow(false);
}
}
this.getDetails = function(mac, type, ip) {
var s = "";
switch(type) {
case "ap":
s += EssidDetails.getApInfo(mac, type, ip);
break;
case "cisco":
s += EssidDetails.getCapInfo(mac, type, ip);
break;
case "am":
case "apm":
s += EssidDetails.getAmInfo(mac, type, ip);
break;
default:
break;
}
return s;
}
this.getStations = function(mac, type, i) {
var s = "";
switch(type) {
case "ap":
s += EssidDetails.getApAssoc(mac, type, i);
break;
case "cisco":
s += EssidDetails.getCapAssoc(mac, type, i);
break;
default:
break;
}
return s;
}
this.populateAll = function(actdid, lnstr) {
var wr = this.wr;
SrchH.sort(this.wr.all, this.sorter.sc, this.sorter.formatter);
this.sorter.bCheck = false;
var title = "";
switch(this.clazz) {
case "all": title = "Access Points/Air Monitors"; break;
case "sap": title = "Access Points"; break;
case "am": title = "Air Monitors"; break;
case "apm": title = "Air Monitors"; break;
case "cap": title = "Cisco Access Points"; break;
default: title="&nbsp;";
}
var subar = this.wr.all.slice(this.start, this.start + this.pageSize);
var s = this.sorter.doItAll(
"apam-search-result-table", title, subar,
this.start, this.pageSizes, this.pageSize,
subar.length, this.wr.all.length);
var div = document.getElementById("apam-all-container");
div.innerHTML = s;
return;
}
this.nodeToInt = function(x, def) {
if (def == null) def = 0;
var s = this.nodeToString(x);
if (s == null || s.length <= 0) return def;
s = JsspCore.trim(s);
var v = parseInt(s);
if (!isFinite(v)) v = def;
return v;
}
this.ApamParse = function(x, sstr, otype) {
x = x.getElementsByTagName("re");
if (x == null || x.length <= 0) return null;
x = x[0];
var r = new ApamResult();
var s = "";
var i = x.firstChild;
var t = i;
var nc = this.nodeToInt(x);
i = i.firstChild;
var c = i;
var nelem = 0;
var a = null;
function checkMatch(n, h, b) {
var bm = 0;
if((n == "a" || n == "b" || n == "g") && !b)
return bm;
if(h == n || (null != h.match(n)))
bm = 1;
return bm;
}
function setTotal(r, otype) {
if(otype == "all" || otype == "cap"
|| otype == "am" || otype == "apm" || otype == "sap")
r.total = r.length = r.all.length;
else if("vap" == otype)
r.total = r.length = r.vap.length;
else if("apassoc" == otype)
r.total = r.length = r.apassoc.length;
else if("capsta" == otype)
r.total = r.length = r.capassoc.length;
else if("capstats" == otype)
r.total = r.length = r.capstats.length;
else if("amconf" == otype)
r.total = r.length = r.amconf.length;
else
r.total = r.length = 1;
}
while(null != i) {
s += i.tagName;
if((i.tagName == "th") ||
(i.tagName == "re")) {
i = i.nextSibling;
continue;
}
if(i.tagName == "data") {
r.nSapSta = this.nodeToString(i);
i = i.nextSibling;
continue;
}
if(i.tagName == "t") {
i = i.firstChild;
continue;
}
if(i.tagName == "r") {
c = i;
i = i.firstChild;
continue;
}
var bMatch = 1;
if(0 != sstr.length)
bMatch = 0;
function getObject(r, otype) {
var a = null;
if(("all" == otype) || ("cap" == otype)
|| ("am" == otype) || ("sap" == otype) || ("apm" == otype)) {
a = r.all[r.all.length] = new ApamAll();
}
else if("vap" == otype) {
a = r.vap[r.vap.length] = new ApVap();
}
else if("apconfig" == otype){
a = r.apconf = new ApConfig();
}
else if("apassoc" == otype) {
a = r.apassoc[r.apassoc.length] = new ApAssoc();
}
else if("apstats" == otype){
a = r.apstats = new ApStats();
}
else if("capconfig" == otype){
a = r.capconf = new CapConfig();
}
else if("capsta" == otype) {
a = r.capassoc[r.capassoc.length] = new CapAssoc();
}
else if("capstats" == otype){
a = r.capstats[r.capstats.length] = new CapStats();
}
else if("amconfig" == otype){
a = r.amconf[r.amconf.length] = new AmConfig();
}
else if("amstats" == otype){
a = r.amstats = new AmStats();
}
return a;
}
function removeObjFromArray(r, otype) {
if(otype == "all" || otype == "cap"
|| otype == "am" || otype == "sap" || otype == "apm") {
r.all.length -= 1;
}
else if("vap" == otype) {
r.vap.length -= 1;
}
else if("capstats" == otype) {
r.capstats.length -= 1;
}
else if("amconfig" == otype) {
r.amconf.length -= 1;
}
else if("amstats" == otype) {
r.amstats = null;
}
}
if(null == a)
a = getObject(r, otype);
for(var j = 0;null != i; j++) {
var valstr = this.nodeToString(i);
var bPhy = a.setValue(nelem+j, valstr);
if(0 == bMatch)
bMatch = checkMatch(sstr, valstr, bPhy);
i = i.nextSibling;
}
if("cap" == otype)
var bPhy = a.setValue(nelem+j, "1");
if((0 == sstr.length) || (1 == bMatch)) {
if("sap" == otype)
bMatch = checkMatch("ap",a.type);
else if("am" == otype)
bMatch = checkMatch("am",a.type);
else if("apm" == otype)
bMatch = checkMatch("apm",a.type);
}
if(0 == bMatch)
removeObjFromArray(r, otype);
else if("amstats" == otype)
sstr = "";
i = c.nextSibling;
if(null == i) {
nelem = j;
c = c.parentNode;
if(null != c)
i = c.nextSibling;
}
else {
if("amstats" != otype)
a = null;
else
nelem = j;
}
}
setTotal(r, otype);
return r;
}
this.onGroupByChange = function(x) {
var n = x.options[x.selectedIndex].value;
if (n.length <= 0) n = null;
this.sorter.groupBy = n;
if (n) SrchH.scSetActive(this.sorter.sc, n);
this.gotoPage();
}
this.toggleGroup = function(x) {
SrchH.toggleGroup(x);
}
this.toggleDetails = function(x) {
SrchH.toggleDetails(x);
var t = JsxwTableHelper.getTable(x);
var r = JsxwTableHelper.getTR(x);
var rr = t.rows[r.rowIndex + 1];
if (rr && rr.getAttribute("_o_rowType") == "details" &&
rr.style.display != "none") {
var bssid = r.getAttribute("bssid");
var div = null;
for (var i = rr.cells[0].firstChild; i != null;
i = i.nextSibling) {
if (i.tagName && i.tagName.toUpperCase()=="DIV") {
for (var j = i.firstChild; j != null;
j = j.nextSibling) {
if (j.getAttribute &&
j.getAttribute("name") ==
"wlm-listening-am-list") {
div = j;
break;
}
}
if (div) break;
}
}
if (div) {
div.innerHTML = this.ipopulateListeningAms(
bssid ? true : false, bssid ? bssid : mac);
}
}
}
this.toggleStationDetails = function(x, b) {
var t = JsxwTableHelper.getTable(x);
var r = JsxwTableHelper.getTR(x);
var div = document.getElementById("Station_"+r.rowIndex+1);
Station.displayStationDetails("",b,r.rowIndex+1);
}
this.scGet = function(clazz) {
var s = null;
s = this.sortCriteria;
if (s == null || s.length <= 0) {
s = this.query.getValue("sort-criteria");
if (s == null || s.length <= 0) {
s = "location,asc,ip,asc," +
"phy-type, asc, essid,asc,bssid,asc,type,asc";
}
}
return s;
}
this.scGetArray = function(clazz) {
var s = this.scGet(clazz);
var x = s.split(",");
for (var i = 0; i < x.length; i++) {
x[i] = JsspCore.trim(x[i]);
}
return x;
}
this.scIsActive = function(clazz, name) {
var x = this.scGetArray(clazz);
return x[0] == name;
}
this.scIsAsc = function(clazz, name) {
var x = this.scGetArray(clazz);
for (var i = 0; i < x.length; i++) {
if (x[i] == name)
return x[i+1].toLowerCase() != "desc";
}
return true;
}
this.scToggle = function(clazz, name) {
var i, x = this.scGetArray(clazz);
for (i = 0; i < x.length; i++) {
if (x[i] == name)
break;
}
if (i >= x.length) return;
if (i == 0) {
x[i+1] = x[i+1].toLowerCase() == "desc" ? "asc" : "desc";
}
else {
var y = new Array(), j, k;
for (j = 0, k = 2; j < x.length; j++) {
if (i == j || j == i + 1) continue;
y[k++] = x[j];
}
y[0] = x[i]; y[1] = x[i+1];
x = y;
}
var s = "";
for (i = 0; i < x.length; i++) {
s += x[i] + (i != x.length - 1 ? "," : "");
}
this.sortCriteria = s;
}
this.scToXml = function(clazz) {
var s = "  <sort-criteria>\n";
var x = this.scGetArray(clazz);
for (var i = 0; i < x.length; i += 2) {
s += "    <" + x[i] + ">" + x[i+1] + "</" + x[i] + ">\n";
}
s += "  </sort-criteria>\n";
return s;
}
this.toggleSort = function(name) {
SrchH.scToggle(this.sorter.sc, name);
SrchH.scSetActive(this.sorter.sc, this.sorter.groupBy);
this.gotoPage();
}
this.scGenLink = function(clazz, name, text) {
var s = "<A href='javascript:void(EssidSearch.toggleSort(\"" + clazz;
s += "\",\"" + name + "\"))' class='jumpLink'>" + text + " ";
if (this.scIsAsc(clazz, name)) {
s += this.genUpArrow(this.scIsActive(clazz, name));
}
else {
s += this.genDownArrow(this.scIsActive(clazz, name));
}
s += "</A>";
return s;
}
this.genDownArrow = function(bActive) {
var s = "<SPAN class='" + (bActive ? "active-" : "");
s += "sortable-arrow-link'";
if (JsxwUserAgent.isIE()) {
s += " style='font-family: marlett'>6</SPAN>";
}
else {
s += ">&nabla;</SPAN>";
}
return s;
}
this.genUpArrow = function(bActive) {
var s = "<SPAN class='" + (bActive ? "active-" : "");
s += "sortable-arrow-link'";
if (JsxwUserAgent.isIE()) {
s += " style='font-family: marlett'>5</SPAN>";
}
else {
s += ">&Delta;</SPAN>";
}
return s;
}
this.genPageLinks = function(clazz, wr) {
var pl = new Array(); n = 4;
for (var i = 0; i < n * 2 + 1; i++) {
pl[i] = -1;
}
for (var i = 0; i <= n; i++) {
pl[n - i] = wr.start - i * this.getPageSize();
if (pl[n - i] >= wr.total) pl[n - i] = -1;
pl[n + i] = wr.start + i * this.getPageSize();
if (pl[n + i] >= wr.total) pl[n + i] = -1;
}
var s = "";
if (pl[n - 1] >= 0) {
s += "<A href='javascript:void(EssidSearch.gotoPage(\"" + clazz +
"\", " + pl[n - 1] + ",'" + this.actdid + "','" + this.lnstr + "'))' class='jumpLink'>Previous</A>" +
"&nbsp;&nbsp;";
}
for (var i = 0; i < n * 2 + 1; i++) {
if (i == n) {
s += (pl[i] / this.getPageSize() + 1) + "&nbsp;&nbsp;";
}
else if (pl[i] >= 0) {
s += "<A href='javascript:void(EssidSearch.gotoPage(\"" +
clazz + "\", " + pl[i] + "))' class='jumpLink'>" +
(pl[i] / this.getPageSize() + 1) + "</A>&nbsp;&nbsp;";
}
}
if (pl[n + 1] >= 0) {
s += "<A href='javascript:void(EssidSearch.gotoPage(\"" + clazz +
"\", " + pl[n + 1] + ", \"" + this.actdid + "\",\"" + this.lnstr + "\"))' class='jumpLink'>" +
"Next</A>&nbsp;&nbsp;";
}
s += "|&nbsp;&nbsp;" + (wr.start + 1) + "-" +
(wr.start + wr.length) + "&nbsp;/&nbsp;" + wr.total;
s += "&nbsp;&nbsp;";
return s;
}
this.igenPageSize = function(clazz, sz) {
var s = "<SELECT name='.input.page-size' " +
"onChange=\"EssidSearch.onPageSizeChange(this, '" + clazz + "')\">" +
"<OPTION value='2'" + (sz == 2 ? " selected" : "") + ">2" +
"<OPTION value='10'" + (sz == 10 ? " selected" : "") + ">10" +
"<OPTION value='25'" + (sz == 25 ? " selected" : "") + ">25" +
"<OPTION value='50'" + (sz == 50 ? " selected" : "") + ">50" +
"<OPTION value='100'" + (sz == 100 ? " selected" : "") + ">100" +
"<OPTION value='100000'" + (sz == 100000 ? " selected" : "") + ">All" +
"</SELECT>";
return s;
}
this.igenTR = function(ix, bHidden) {
return "<TR class='row-" + ((ix & 1)==0 ? "odd" : "even") + "'" +
(bHidden ? " style='display: none;'" : "") + ">";
}
this.igenTH = function(clazz, id, txt) {
var s = "<TD nowrap>" + txt + "</TD>";
return s;
}
this.igenTD = function(clazz, id, txt) {
var s = "<TD nowrap>" + txt + "</TD>";
return s;
}
this.getStart = function(clazz) {
return this.start;
}
this.gotoPage = function(start) {
var t = document.getElementById("apam-search-result-table");
JsxwTableHelper.init(t);
var tt = document.getElementById("apam-search");
JsxwTableHelper.init(tt);
if (start < 0 || !isFinite(start)) {
start = this.start;
if (start < 0 || !isFinite(start))
start = 0;
}
this.start = start;
this.pageSize = parseInt(t._o_iget("page-size"));
if (!isFinite(this.pageSize)) this.pageSize = 10;
this.start = Math.floor(this.start / this.pageSize) * this.pageSize;
tt._o_iset("page-size", this.pageSize);
this.populateAll();
return true;
}
this.setStart = function(clazz, ix) {
this.start = ix;
}
this.getPageSize = function() {
return this.pageSize;
}
this.setPageSize = function(pageSize) {
this.pageSize = pageSize;
var ts = new Array("apam-search", "apam-all", "apam-aps",
"apam-ams", "apam-caps", "apam-vaps");
for (var i = 0; i < ts.length; i++) {
var t = document.getElementById(ts[i]);
if (t == null) continue;
JsxwTableHelper.init(t);
t._o_iset("page-size", this.pageSize);
}
}
this.onPageSizeChange = function(x, clazz) {
var v = parseInt(x.options[x.selectedIndex].value);
this.setPageSize(v);
if (clazz != null) {
var t = document.getElementById("apam-" + clazz + "s");
JsxwTableHelper.init(t);
this.gotoPage(clazz, this.getStart(clazz));
}
}
this.vsync = function(x) {
var t = document.getElementById(ApEssid.apamId);
JsxwTableHelper.init(t);
t._o_iset(x.value);
}
this.changeClass = function(name) {
var t = document.getElementById(ApEssid.apamId);
JsxwTableHelper.init(t);
t._o_iset("all.class", name);
}
this.onChangeClass = function(x) {
var name = x.options[x.selectedIndex].value;
this.changeClass(name);
this.search();
}
this.changeGroup = function(name) {
var t = document.getElementById(ApEssid.apamId);
JsxwTableHelper.init(t);
t._o_iset("all.group", name);
}
this.onChangeGroup = function(x) {
var name = x.options[x.selectedIndex].value;
this.changeGroup(name);
this.search();
}
this.addCapsToResult = function(sstr) {
var xmlstr = this.getCommand("cap");
var wr = WebUtil.executeCommand(xmlstr);
var cr = this.ApamParse(wr, sstr, "cap");
if(cr.all.length > 0) {
for(var i = 0; i < cr.all.length; i++)
this.wr.all[this.wr.all.length] = cr.all[i];
this.wr.total = this.wr.length = this.wr.all.length;
}
}
this.getCommand = function(clazz, p) {
switch(clazz) {
case "all":
case "sap":
case "am":
case "apm":
var xmlstr = "show stm connectivity";
return xmlstr;
case "cap":
var xmlstr = "show cap connectivity";
return xmlstr;
case "vap":
var xmlstr = "show virt-ap location " + p;
return xmlstr;
default:
return "";
}
}
this.reset = function() {
var f = document.forms[ApEssid.apamId + "-form"];
f.reset();
}
this.search = function() {
var clazz = "all";
var sstr = "";
var t = document.getElementById(ApEssid.apamId);
JsxwTableHelper.init(t);
ApEssid.hideAll();
ApEssid.show("pagedesc", true);
var x = ApEssid.show("apam-search-desc", true);
x.innerHTML = "wait while searching...";
this.wPopAp = 0;
var xmlstr = this.getCommand(clazz, "");
var wr = WebUtil.executeCommand(xmlstr);
this.wr = this.ApamParse(wr, sstr, clazz);
if("all" == clazz || "sap" == clazz) {
ApamVap.getVirtualAps(this.wr);
}
ApEssid.show("apam-all-container", true);
this.populateAll("", "");
x.innerHTML = this.wr.length + " Found";
}
}
EssidSearch = new EssidSearch();
function ApamVap() {
this.vaps = null;
this.addVapsToResult = function(ar, vr) {
var ap = null;
for(var i = 0; i < vr.vap.length; i++) {
var vap = vr.vap[i];
for(var j = 0; j < ar.length; j++) {
ap = ar.all[j];
if(("ap" == ap.type) && (ap.location == vap.location) &&
(vap.phytype.match(ap.phyType))) {
vap.ip = ap.ip;
vap.bssid = ap.mac;
var v = this.vaps[this.vaps.length] = new ApamAll();
v.ip = vap.ip;
v.mac = vap.bssid;
v.location = vap.location;
v.essid = vap.essid;
v.phyType = vap.phytype.substr(6);
v.type = "Virtual AP";
v.nSta = 0;
v.vaps[ap.vaps.length] = vap;
}
}
}
}
this.checkVapLocation = function(lar, l) {
for(var i = 0; i < lar.length; i++) {
if(lar[i] == l)
return true;
}
return false;
}
this.getVirtualAps = function(ar) {
var a = null;
var lar = new Array();
this.wr = null;
this.vaps = new Array();
for(var i = 0; i < ar.length; i++) {
a = ar.all[i];
if(("ap" == a.type) && !this.checkVapLocation(lar, a.location)) {
lar[lar.length] = a.location;
var xmlstr = EssidSearch.getCommand("vap", a.location);
var r = WebUtil.executeCommand(xmlstr);
var vr = EssidSearch.ApamParse(r, "", "vap");
if(vr.length == 0)
continue;
this.addVapsToResult(ar, vr);
}
}
for(var i = 0; i < this.vaps.length; i++)
ar.all[ar.all.length] = this.vaps[i];
ar.total = ar.length = ar.all.length;
}
this.populateVaps = function() {
var rix = 1;
var wr = this.wr;
var s = "<TABLE id='apam-all'" +
"cellspacing='0' style='width: 100%'>\n" +
"<TBODY>\n";
s += EssidSearch.igenTR(rix++);
s += EssidSearch.igenTH("all", "location", "Location");
s += EssidSearch.igenTH("all", "bssid", "BSSID");
s += EssidSearch.igenTH("all", "essid", "ESSID");
s += EssidSearch.igenTH("all", "phy-type", "PHY Type");
s += EssidSearch.igenTH("all", "vlan", "Vlan Id");
s += EssidSearch.igenTH("all", "opmode", "Mode");
s += "</TR>";
if (null == wr || wr.length == 0) {
s += EssidSearch.igenTR(rix++);
s += "<TD nowrap colspan='6'>no Virtual APs found</TD>";
s += "</TR>";
}
else {
for (var i = 0; i < wr.length; i++) {
var p = wr.vap[i];
s += EssidSearch.igenTR(rix++);
s += "<TD nowrap><A href=\"javascript:void(EssidSearch.search('sap','"
+ p.location + "'))\" class='jumpLink'>" + p.location + "</A></TD>"
s += "<TD nowrap>" + p.bssid + "</TD>";
s += "<TD nowrap>" + p.essid + "</TD>";
s += "<TD nowrap>" + p.phytype + "</TD>";
s += "<TD nowrap>" + p.vlan + "</TD>";
s += "<TD nowrap>" + p.opmode + "</TD>";
s += "</TR>";
}
s += EssidSearch.igenTR(rix++);
s += "<TD nowrap colspan='6' style='text-align: center;'>";
s += "</TD></TR>";
}
s += "</TBODY></TABLE>\n";
var div = document.getElementById("apam-all-container");
div.innerHTML = s;
EssidSearch.setStart(wr.start);
}
}
ApamVap = new ApamVap();
function EssidDetails() {
this.amac = null;
this.type = null;
this.ip = null;
this.getDetailsButton = function(listener, bClosed, bssid) {
var out = "<SPAN style='cursor: pointer' " +
"name='.panel.details-button' " +
"onClick=\"" + listener + ".toggleStationDetails(this,'"+bssid+"')\">" +
ArciHelper.genZoomIcon(bClosed ? "in" : "out") +
"</SPAN>";
return out;
}
this.ibeginTABLE = function(id) {
var s = "<TABLE class='datazoom'" + id + "cellspacing='0' " +
"style='width: 100%'><TBODY>";
return s;
}
this.iendTABLE = function() {
return "</TBODY></TABLE>";
}
this.iendTR = function() {
return "</TR>";
}
this.iaddTD = function(n, v) {
if (v == null || (typeof(v) == "string" && v.length <= 0)) {
v = "&nbsp;";
}
if (n == null || (typeof(n) == "string" && n.length <= 0)) {
n = "&nbsp;";
}
var s = "<TD nowrap>" + n + "</TD>" + "<TD nowrap>" + v + "</TD>";
return s;
}
this.getApInfo = function(mac, type, ip, loc) {
var oe = 0;
this.amac = mac;
this.type = type;
this.ip = ip;
var s = "";
var cstr = "show ap effective-config bssid " + this.amac;
cstr += " location " + loc;
cstr += " phy-type ";
var t = ("b" == type)? "g" : type;
cstr += t;
var wr = WebUtil.executeCommand(cstr);
var ar = EssidSearch.ApamParse(wr, "", "apconfig");
if(0 == ar.length) {
s += "Error getting configuration";
return s;
}
var ac = ar.apconf;
var b = ac.location.split(".");
var bldg = parseInt(b[0]);
var cmd = "show site-survey channel-plan " + bldg + " \"" + ac.phyType.substr(6) + "\"";
var dr = WebUtil.executeCommand(cmd);
var mr = ApamSearch.parseCliTable(dr);
var cp = null;
if(null != mr && null != mr.ts[0]) {
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if(ac.location == r[0] && ac.bssid == r[1]) {
cp = r;
break;
}
}
}
with (HtmlHS) {
var attrs = new Array(
"nowrap", null, "style", "border-width: 0");
C();
TABLE("cellspacing", "0");
B("COLGROUP");
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
E();
TR()
TH(attrs, "colspan", "4"); TII("<B>Configuration</B>"); E();
E();
TR();
TD(attrs); T("<B>Configured Channel</B>"); E();
TD(attrs); TII(ac.channel); E();
TD(attrs); T("<B>Configured Power</B>"); E();
TD(attrs); TII(ac.power); E();
E();
if(null != cp) {
TR();
TD(attrs); T("<B>Current Channel</B>"); E();
TD(attrs); TII(ac.channel); E();
TD(attrs); T("<B>Current Power</B>"); E();
TD(attrs); TII(ac.power); E();
E();
}
TR();
TD(attrs); T("<B>Authentication Mode</B>"); E();
TD(attrs); TII(ac.amode); E();
TD(attrs); T("<B>OP Mode</B>"); E();
TD(attrs); TII(ac.opmode); E();
E();
TR();
TD(attrs); T("<B>RTS Threshold</B>"); E();
TD(attrs); TII(ac.rts); E();
TD(attrs); T("<B>Short Preamble</B>"); E();
TD(attrs); TII(ac.pre); E();
E();
TR();
TD(attrs); T("<B>Max Clients</B>"); E();
TD(attrs); TII(ac.maxcl); E();
TD(attrs); T("<B>Beacon Period</B>"); E();
TD(attrs); TII(ac.beacon); E();
E();
E();
return toString();
}
}
this.getApAssoc = function(mac, type, ip) {
var oe = 0;
this.type = type;
this.amac = mac;
this.ip = ip;
var cstr = "show stm association " + this.amac;
var wr = WebUtil.executeCommand(cstr);
var ar = EssidSearch.ApamParse(wr, "", "apassoc");
var s = "";
if(0 == ar.length) {
s += "This AP has no stations associated with it";
return s;
}
with (HtmlHS) {
var attrs = new Array(
"nowrap", null, "style", "border-width: 0");
C();
TABLE("cellspacing", "0");
B("COLGROUP");
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
E();
TR()
TH(attrs, "colspan", "7"); TII("<B>Associated Stations</B>"); E();
E();
var row = 0;
for(var i = 0; i < ar.length; i++) {
var as = ar.apassoc[i];
row++;
TR();
TD(attrs); T("<B>Station BSSID</B>"); E();
var s = EssidDetails.getDetailsButton("EssidSearch", true, as.mac);
TD(attrs); TII(as.mac+s); E();
TD(attrs); T("<B>Authenticated</B>"); E();
TD(attrs); TII(as.isauth); E();
TD(attrs); T("<B>Associated</B>"); E();
TD(attrs); TII(as.isassoc); E();
E();
row++;
TR("id", "Station_"+row, "style", "display: none");
TD(attrs);
E();
E();
}
E();
return toString();
}
}
this.getApStats = function(oe) {
var xmlstr = "<re><t tn=\"Frame rates\" nc=\"6\"><th><h>retry</h><h>low-speed</h><h>non-unicast</h><h>recv-error</h><h>frag</h><h>bwidth</h></th><r><c>0</c><c>0</c><c>100</c><c>0</c><c>0</c><c>6</c></r></t><t tn=\"RSSI\" nc=\"6\"><th><h>cur-signal</h><h>low-signal</h><h>high-signal</h><h>cur-noise</h><h>low-noise</h><h>high-noise</h></th><r><c>0</c><c>0</c><c>0</c><c>0</c><c>0</c><c>0</c></r></t></re>";
var wr =   JsxwXmlRpc.parseXML(xmlstr);
var ar = EssidSearch.ApamParse(wr, "", "apstats");
var s = "";
if(0 == ar.length || null == ar.apstats) {
return s;
}
var as = ar.apstats;
s += EssidSearch.igenTR(oe++);
s += "<TD nowrap colspan='4'><B>Current Status</B></TD>";
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Retry", as.retry);
s += this.iaddTD("Low Speed", as.lspeed);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Non Unicast", as.nonuni);
s += this.iaddTD("Receive Errors", as.rerr);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Fragmented", as.frag);
s += this.iaddTD("Bandwidth", as.bw);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Current Signal", as.cs);
s += this.iaddTD("Low Signal", as.ls);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("High Signal", as.hs);
s += this.iaddTD("Current Noise", as.cn);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Low Noise", as.ln);
s += this.iaddTD("High Noise", as.hn);
s += this.iendTR();
return s;
}
this.getCapInfo = function(mac, type, ip) {
var oe = 0;
this.amac = mac;
this.type = type;
this.ip = ip;
var s = "";
var cstr = "show cap configuration " + this.amac;
var wr = WebUtil.executeCommand(cstr);
var ar = EssidSearch.ApamParse(wr, "", "capconfig");
if(0 == ar.length) {
s += "Error getting configuration";
return s;
}
var ac = ar.capconf;
with (HtmlHS) {
var attrs = new Array(
"nowrap", null, "style", "border-width: 0");
C();
TABLE("cellspacing", "0");
B("COLGROUP");
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
E();
TR()
TH(attrs, "colspan", "4"); TII("<B>Configuration</B>"); E();
E();
TR();
TD(attrs); T("<B>Channel</B>"); E();
TD(attrs); TII(ac.channel); E();
TD(attrs); T("<B>Broadcast SSID</B>"); E();
TD(attrs); TII(ac.bcast_ssid); E();
E();
TR();
TD(attrs); T("<B>Authentication Mode</B>"); E();
TD(attrs); TII(ac.auth); E();
TD(attrs); T("<B>Preamble Type</B>"); E();
TD(attrs); TII(ac.pre); E();
E();
TR();
TD(attrs); T("<B>RTS Threshold</B>"); E();
TD(attrs); TII(ac.rts); E();
TD(attrs); T("<B>Fragmentation Threshold</B>"); E();
TD(attrs); TII(ac.frag); E();
E();
TR();
TD(attrs); T("<B>Rates</B>"); E();
TD(attrs); TII(ac.rates); E();
TD(attrs); T("<B>Beacon Interval</B>"); E();
TD(attrs); TII(ac.beacon); E();
E();
TR();
TD(attrs); T("<B>Power</B>"); E();
TD(attrs); TII(ac.power); E();
TD(attrs); T("<B>Retry Interval</B>"); E();
TD(attrs); TII(ac.retry); E();
E();
TR();
TD(attrs); T("<B>DTim</B>"); E();
TD(attrs); TII(ac.dtim); E();
TD(attrs); T("<B>Max Clients</B>"); E();
TD(attrs); TII(ac.maxcl); E();
E();
E();
return toString();
}
}
this.getCapAssoc = function(mac, type, ip) {
var oe = 0;
this.amac = mac;
this.type = type;
this.ip = ip;
var cstr = "show cap association " + this.amac;
var wr = WebUtil.executeCommand(cstr);
var ar = EssidSearch.ApamParse(wr, "", "capsta");
var s = "";
if(0 == ar.length) {
s += "This AP has no stations associated with it";
return s;
}
s += "<TD nowrap>&nbsp;</TD>";
s += "<TD nowrap colspan='8'>";
s += this.ibeginTABLE();
for(var i = 0; i < ar.length; i++) {
var as = ar.capassoc[i];
s += EssidSearch.igenTR(oe++);
s += "<TD nowrap><A href=\"javascript:void(Station.findUser('" + as.mac
+ "'))\" class='jumpLink'>" + as.mac + "</A></TD>";
s += this.iaddTD("Authenticated", as.isauth);
s += this.iaddTD("Associated", as.isassoc);
s += this.iaddTD("Aid", as.aid);
s += this.iendTR();
}
s += this.iendTABLE();
s += "</TD></TR>";
return s;
}
this.getCapStats = function(oe) {
var cstr = "show cap stats " + this.ip;
var wr = WebUtil.executeCommand(cstr);
this.amac = JsspCore.trim(this.amac);
var ar = EssidSearch.ApamParse(wr, this.amac, "capstats");
var s = "";
if(0 == ar.length) {
s += "Error getting statistics information";
return s;
}
var as = ar.capstats[0];
s += EssidSearch.igenTR(oe++);
s += "<TD nowrap colspan='4'><B>Current Status</B></TD>";
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Transmit packets", as.txpkts);
s += this.iaddTD("Transmit bytes", as.txbytes);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Receive packets", as.rxpkts);
s += this.iaddTD("Receive bytes", as.rxbytes);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Transmit errors", as.txerr);
s += this.iaddTD("Receive errors", as.rxerr);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Tx Short Retries", as.txshort);
s += this.iaddTD("Tx Long Retries", as.txlong);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Wep Errors", as.weperr);
s += this.iaddTD("Signal Strength", as.strength);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Signal Quality", as.qual);
s += this.iaddTD("", "");
s += this.iendTR();
return s;
}
this.getAmInfo = function(mac, type, ip) {
var oe = 0;
this.amac = mac;
this.type = type;
this.ip = ip;
var s = "";
var cstr = "show am config " + this.ip;
var wr = WebUtil.executeCommand(cstr);
this.amac = JsspCore.trim(this.amac);
var ar = EssidSearch.ApamParse(wr, this.amac, "amconfig");
if(null == ar || null == ar.amconf[0]) {
s += "Error getting configuration";
return s;
}
if(0 == ar.length) {
s += "Error getting configuration";
return s;
}
var ac = ar.amconf[0];
with (HtmlHS) {
var attrs = new Array(
"nowrap", null, "style", "border-width: 0");
C();
TABLE("cellspacing", "0");
B("COLGROUP");
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
E();
TR()
TH(attrs, "colspan", "4"); TII("<B>Configuration</B>"); E();
E();
TR();
TD(attrs); T("<B>Channel</B>"); E();
TD(attrs); TII(ac.channel); E();
TD(attrs); T("<B>Transmit Power</B>"); E();
TD(attrs); TII(ac.txpwr); E();
E();
TR();
TD(attrs); T("<B>Local Switch IP Address</B>"); E();
TD(attrs); TII(ac.lms); E();
TD(attrs); T("<B>Encryption</B>"); E();
TD(attrs); TII(ac.encr); E();
E();
TR();
TD(attrs); T("<B>Mode</B>"); E();
TD(attrs); TII(ac.mode); E();
TD(attrs); T("<B>Rates</B>"); E();
TD(attrs); TII(ac.rates); E();
E();
TR();
TD(attrs); T("<B>Power Management</B>"); E();
TD(attrs); TII(ac.pmgmt); E();
TD(attrs); T("<B>Status</B>"); E();
TD(attrs); TII(ac.status); E();
E();
TR();
TD(attrs); T("<B>Beacon Interval</B>"); E();
TD(attrs); TII(ac.beacon); E();
TD(attrs); T("<B>Retry Interval</B>"); E();
TD(attrs); TII(ac.retry); E();
E();
E();
return toString();
}
}
this.getAmStats = function(oe) {
var cstr = "show am status " + this.ip;
var wr = WebUtil.executeCommand(cstr);
var ar = EssidSearch.ApamParse(wr, this.amac, "amstats");
var s = "";
if(0 == ar.length || null == ar.amstats) {
return s;
}
var as = ar.amstats;
s += EssidSearch.igenTR(oe++);
s += "<TD nowrap colspan='4'><B>Wireless LAN Interface Status</B></TD>";
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Scan", as.scan);
s += this.iaddTD("Monitor", as.monitor);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Probetype", as.probe);
s += this.iaddTD("Task", as.task);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Channel", as.channel);
s += this.iaddTD("Packets", as.packets);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += "<TD nowrap colspan='4'><B>Wired Interface Status</B></TD>";
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Mac", as.mac);
s += this.iaddTD("IP", as.ip);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Status", as.status);
s += this.iaddTD("Packets", as.wiredpkts);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += "<TD nowrap colspan='4'><B>Counters</B></TD>";;
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Number of Packets", as.gcPackets);
s += this.iaddTD("Number of Bytes", as.gcBytes);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Max PPS", as.gcMaxPps);
s += this.iaddTD("Current PPS", as.gcCurPps);
s += this.iendTR();
s += EssidSearch.igenTR(oe++);
s += this.iaddTD("Number of Interrupts", as.gcInterrupts);
s += this.iaddTD("Uptime", as.gcUptime);
s += this.iendTR();
return s;
}
this.getVapInfo = function(vap) {
if(0 == vap.length) {
return "";
}
with (HtmlHS) {
var attrs = new Array(
"nowrap", null, "style", "border-width: 0");
C();
TABLE("cellspacing", "0");
B("COLGROUP");
B("COL", "width", "16.16%"); E();
B("COL", "width", "16.16%"); E();
B("COL", "width", "16.16%"); E();
B("COL", "width", "16.16%"); E();
B("COL", "width", "16.16%"); E();
B("COL", "width", "16.16%"); E();
E();
TR()
TH(attrs, "colspan", "7"); TII("<B>Virtual AP Configuration</B>"); E();
E();
for(var i = 0; i < vap.length; i++) {
var v = vap[i];
TR();
TD(attrs); T("<B>ESSID</B>"); E();
TD(attrs); TII(v.essid); E();
TD(attrs); T("<B>Vlan</B>"); E();
TD(attrs); TII(v.vlan); E();
TD(attrs); T("<B>OpMode</B>"); E();
TD(attrs); TII(v.opmode); E();
E();
}
E();
return toString();
}
}
}
EssidDetails = new EssidDetails();
function ApEssid() {
this.apamId = "apam-search";
this.init = function() {
this.createPage();
this.hideAll();
this.show("displayArea", true);
this.show("pagedesc", true);
EssidSearch.changeClass("all");
EssidSearch.setPageSize(10);
EssidSearch.search();
}
this.show = function(id, bShow) {
var x = document.getElementById(id);
if (x) x.style.display = bShow ? "" : "none";
return x;
}
this.hideAll = function() {
this.show("pagedesc", false);
this.show("apam-details-desc", false);
this.show("apam-visual", false);
this.show("apam-search-container", false);
this.show("apam-all-container", false);
this.show("stationdisplay", false);
}
this.createPage = function() {
var s = "<DIV id=\"pagedesc\" class=\"pagedesc\">" +
"This page will give a view of all the APs, Virtual APs" +
" and Air Monitors connected with this switch." +
" </DIV><P></P>" ;
s += "<!-- search table -->" +
" <DIV id=\"apam-search-container\">" +
" <FORM id=\"apam-search-form\">" +
"  <TABLE id=\"apam-search\" cellspacing=\"0\""+
"  style=\"width: 100%\">" +
"    <TBODY> "+
"     <!-- apam search table --> "+
"     <!-- buttons -->" +
"      <TR class=\"row-even\">" +
"        <TD nowrap colspan=\"6\"" +
"            style=\"text-align: center; padding: 5px 5px 5px p5x\">" +
"        <DIV id=\"apam-button\" style=\"display: none\"></DIV>" +
"        </TD></TR></TBODY></TABLE><P></P></FORM></DIV>" +
"        <DIV id=\"apam-search-desc\" style=\"display: none\"></DIV>" +
"        <!-- apam search result -->" +
"<DIV id=\"apam-all-container\"></DIV>" +
"<DIV id=\"stationdisplay\"></DIV>";
var div = document.getElementById("displayArea");
div.innerHTML = s;
}
}
ApEssid = new ApEssid();
}
