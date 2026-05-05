__apam_monitor_js_included__ = true;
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
if(("ap" == val) || ("am" == val))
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
function ApamSearch() {
this.query = new JsxwQuery();
this.allStart = 0;
this.amStart = 0;
this.apStart = 0;
this.capStart = 0;
this.vapStart = 0;
this.pageSize = 10;
this.allSortCriteria = "";
this.apSortCriteria = "";
this.amSortCriteria = "";
this.vapSortCriteria = "";
this.capSortCriteria = "";
this.wr = null;
this.wPopAp = 0;
this.adid = null;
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
s += ApDetails.getApInfo(mac, type, ip);
break;
case "cisco":
s += ApDetails.getCapInfo(mac, type, ip);
break;
case "am":
s += ApDetails.getAmInfo(mac, type, ip);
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
s += ApDetails.getApAssoc(mac, type, i);
break;
case "cisco":
s += ApDetails.getCapAssoc(mac, type, i);
break;
default:
break;
}
return s;
}
this.populateAll = function(actdid, lnstr) {
var rix = 1;
var wr = this.wr;
var s = "<TABLE id='apam-all' class='gold-grid' " +
"cellspacing='0' style='width: 100%'>\n" +
"<TBODY>\n";
s += this.igenTR(rix++);
s += this.igenTH("all", "location", "Location");
s += this.igenTH("all", "bssid", "BSSID");
s += this.igenTH("all", "ip", "IP");
s += this.igenTH("all", "essid", "ESSID");
s += this.igenTH("all", "type", "Type");
s += this.igenTH("all", "phy-type", "PHY Type");
s += this.igenTH("all", "stations", "Stations");
s += "</TR>";
if (wr.length == 0) {
s += this.igenTR(rix++);
s += "<TD nowrap colspan='7'>None found</TD>";
s += "</TR>";
}
else {
for (var i = 0; i < wr.length; i++) {
var p = wr.all[i];
var id = i+1;
var did = "details.ap." + id;
s += this.igenTR(rix++);
s += "<TD nowrap>" + p.location + "</TD>";
var fn = "populateAll";
s += "<TD nowrap><A href=\"javascript:void(Station.findUser('" + p.mac + "'))\" class='jumpLink'>" + p.mac
+ "</A>" + "&nbsp;&nbsp;<A href=\"javascript:void(ApamSearch." + fn + "('" + did + "', 'conf'))\" class='jumpLink'>" +
"<SPAN id='" + did + "'>" + this.genDownArrow(false) + "</SPAN></A></TD>";
s += "<TD nowrap>" + p.ip + "</TD>";
s += "<TD nowrap>" + p.essid + "</TD>";
s += "<TD nowrap>" + p.type + "</TD>";
s += "<TD nowrap>" + p.phyType + "</TD>";
if(p.nSta != "N/A" && p.nSta != "0") {
var fn = "populateAll";
s += "<TD nowrap>" + p.nSta +
"&nbsp;&nbsp;<A href=\"javascript:void(ApamSearch." + fn + "('" + did + "', 'sta'))\" class='jumpLink'>" +
"<SPAN id='" + did + "'>" + this.genDownArrow(false) + "</SPAN></A></TD>";
}
else {
s += "<TD nowrap>" + p.nSta + "</TD>";
}
s += "</TR>";
if("conf" == lnstr && did == actdid) {
if(2 == this.wPopAp || 0 == this.wPopAp) {
s += this.igenTR(rix - 1, true);
s += this.getDetails(p.mac, p.type, p.ip);
this.wPopAp = 1;
}
else {
s += this.igenTR(rix - 1, false);
}
} else {
if("sta" == lnstr && did == actdid) {
if(1 == this.wPopAp || 0 == this.wPopAp) {
s += this.igenTR(rix - 1, true);
s += this.getStations(p.mac, p.type, p.ip);
this.wPopAp = 2;
}
else
s += this.igenTR(rix - 1, false);
ApMon.show("stationdisplay", false);
}
}
}
s += this.igenTR(rix++);
s += "<TD nowrap colspan='6' style='text-align: center;'>";
s += "</TD></TR>";
}
s += "</TBODY></TABLE>\n";
var div = document.getElementById("apam-all-container");
div.innerHTML = s;
this.setStart(wr.start);
this.popDetails(actdid);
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
|| otype == "am" || otype == "sap")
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
|| ("am" == otype) || ("sap" == otype)) {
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
|| otype == "am" || otype == "sap") {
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
if((0 == sstr.length) || (1 == bmatch)) {
if("sap" == otype)
bMatch = checkMatch("ap",a.type);
else if("am" == otype)
bMatch = checkMatch("am",a.type);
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
this.scGet = function(clazz) {
var s = null;
switch (clazz) {
case "probe": s = this.allCriteria; break;
case "sap": s = this.apSortCriteria; break;
case "sta": s = this.staSortCriteria; break;
}
if (s == null || s.length <= 0) {
s = this.query.getValue("sort-criteria");
if (s == null || s.length <= 0) {
switch (clazz) {
case "all":
s = "location,asc,mac,asc,ip,asc," +
"essid,asc,type,asc,phy-type,asc";
break;
case "sap":
s = "modified-time,desc,location,asc,ssid,asc," +
"bssid,asc,rap-type,asc,channel,asc,ip,asc," +
"status,asc,type,asc,ip,asc," +
"phy-type,asc,x-coord,asc,y-coord,asc," +
"power-level,asc,signal,desc,noise,asc," +
"frame-retry-rate,desc," +
"frame-low-speed-rate,desc," +
"frame-receive-error-rate,desc," +
"frame-fragmentation-rate,desc," +
"bandwidth-rate,desc";
break;
case "sta":
s = "modified-time,desc,id,asc,mac,asc," +
"rsta-type,asc,status,asc,signal,desc,noise,asc," +
"frame-retry-rate,desc," +
"frame-low-speed-rate,desc," +
"frame-receive-error-rate,desc," +
"frame-fragmentation-rate,desc," +
"bandwidth-rate,desc";
break;
}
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
switch (clazz) {
case "probe": this.allSortCriteria = s; break;
case "sap": this.apSortCriteria = s; break;
case "sta": this.staSortCriteria = s; break;
}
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
this.scGenLink = function(clazz, name, text) {
var s = "<A href='javascript:void(ApamSearch.toggleSort(\"" + clazz;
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
s += "<A href='javascript:void(ApamSearch.gotoPage(\"" + clazz +
"\", " + pl[n - 1] + "))' class='jumpLink'>Previous</A>" +
"&nbsp;&nbsp;";
}
for (var i = 0; i < n * 2 + 1; i++) {
if (i == n) {
s += (pl[i] / this.getPageSize() + 1) + "&nbsp;&nbsp;";
}
else if (pl[i] >= 0) {
s += "<A href='javascript:void(ApamSearch.gotoPage(\"" +
clazz + "\", " + pl[i] + "))' class='jumpLink'>" +
(pl[i] / this.getPageSize() + 1) + "</A>&nbsp;&nbsp;";
}
}
if (pl[n + 1] >= 0) {
s += "<A href='javascript:void(ApamSearch.gotoPage(\"" + clazz +
"\", " + pl[n + 1] + "))' class='jumpLink'>" +
"Next</A>&nbsp;&nbsp;";
}
s += "|&nbsp;&nbsp;" + (wr.start + 1) + "-" +
(wr.start + wr.length) + "&nbsp;/&nbsp;" + wr.total;
s += "&nbsp;&nbsp;";
return s;
}
this.igenPageSize = function(clazz, sz) {
var s = "<SELECT name='.input.page-size' " +
"onChange=\"WmSearch.onPageSizeChange(this, '" + clazz + "')\">" +
"<OPTION value='5'" + (sz == 5 ? " selected" : "") + ">5" +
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
var s = "<TD nowrap class='gold-box'>" + txt + "</TD>";
return s;
}
this.igenTD = function(clazz, id, txt) {
var s = "<TD nowrap>" +
this.scGenLink(clazz, id, txt) +
"</TD>";
return s;
}
this.getStart = function(clazz) {
switch (clazz) {
case "all": return this.allStart;
case "ap": return this.apStart;
case "am": return this.amStart;
case "cap": return this.capStart;
case "vap": return this.vapStart;
}
}
this.gotoPage = function(clazz, start) {
this.setStart(clazz, start);
this.search(this.getStart(clazz));
}
this.setStart = function(clazz, ix) {
switch (clazz) {
case "all": this.allStart = ix; break;
case "ap": this.apStart = ix; break;
case "am": this.amStart = ix; break;
case "cap": this.capStart = ix; break;
case "vap": this.vapStart = ix; break;
}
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
var t = document.getElementById(ApMon.apamId);
JsxwTableHelper.init(t);
t._o_iset(x.value);
}
this.changeClass = function(name) {
var t = document.getElementById(ApMon.apamId);
JsxwTableHelper.init(t);
t._o_iset("all.class", name);
}
this.onChangeClass = function(x) {
var name = x.options[x.selectedIndex].value;
this.changeClass(name);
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
var f = document.forms[ApMon.apamId + "-form"];
f.reset();
}
this.search = function(clstr, srstr) {
var subclazz = null;
var t = document.getElementById(ApMon.apamId);
JsxwTableHelper.init(t);
var sstr = srstr;
if(0 == sstr.length)
sstr = t._o_iget("all.sstr");
var clazz = clstr;
if(0 == clazz.length)
clazz = t._o_iget("all.class");
if("vap" == clazz) {
clazz = "all";
subclazz = "vap";
var substr = sstr;
sstr = "";
}
ApMon.hideAll();
ApMon.show("apam-desc", true);
ApMon.show("apam-search-container", true);
var x = ApMon.show("apam-search-desc", true);
x.innerHTML = "wait while searching...";
this.wPopAp = 0;
var xmlstr = this.getCommand(clazz, "");
var wr = WebUtil.executeCommand(xmlstr);
this.wr = this.ApamParse(wr, sstr, clazz);
if(null == subclazz && "all" == clazz)
this.addCapsToResult(sstr);
else if("vap" == subclazz) {
ApamVap.getVirtualAps(this.wr, substr);
return;
}
ApMon.show("apam-all-container", true);
this.populateAll("", "");
x.innerHTML = this.wr.length + " Found";
}
}
ApamSearch = new ApamSearch();
function ApamVap() {
this.wr = null;
this.addVapsToResult = function(vr, sstr) {
for(var i = 0; i < vr.vap.length; i++)
this.wr.vap[this.wr.vap.length] = vr.vap[i];
this.wr.total = this.wr.length = this.wr.vap.length;
}
this.checkVapLocation = function(lar, l) {
for(var i = 0; i < lar.length; i++) {
if(lar[i] == l)
return true;
}
return false;
}
this.getVirtualAps = function(ar, sstr) {
var a = null;
var lar = new Array();
this.wr = null;
for(var i = 0; i < ar.length; i++) {
a = ar.all[i];
if(("ap" == a.type) && !this.checkVapLocation(lar, a.location)) {
lar[lar.length] = a.location;
var xmlstr = ApamSearch.getCommand("vap", a.location);
var r = WebUtil.executeCommand(xmlstr);
var vr = ApamSearch.ApamParse(r, sstr, "vap");
if(vr.length == 0)
continue;
if(null == this.wr)
this.wr = vr;
else
this.addVapsToResult(vr,sstr);
}
}
var x = ApMon.show("apam-search-desc", true);
x.innerHTML = "";
if(null != this.wr)
x.innerHTML = this.wr.length + " Virtual APs found";
ApMon.show("apam-all-container", true);
this.populateVaps();
}
this.populateVaps = function() {
var rix = 1;
var wr = this.wr;
var s = "<TABLE id='apam-all' class='gold-grid' " +
"cellspacing='0' style='width: 100%'>\n" +
"<TBODY>\n";
s += ApamSearch.igenTR(rix++);
s += ApamSearch.igenTH("all", "location", "Location");
s += ApamSearch.igenTH("all", "bssid", "BSSID");
s += ApamSearch.igenTH("all", "essid", "ESSID");
s += ApamSearch.igenTH("all", "phy-type", "PHY Type");
s += ApamSearch.igenTH("all", "vlan", "Vlan Id");
s += ApamSearch.igenTH("all", "opmode", "Mode");
s += "</TR>";
if (null == wr || wr.length == 0) {
s += ApamSearch.igenTR(rix++);
s += "<TD nowrap colspan='6'>no Virtual APs found</TD>";
s += "</TR>";
}
else {
for (var i = 0; i < wr.length; i++) {
var p = wr.vap[i];
s += ApamSearch.igenTR(rix++);
s += "<TD nowrap><A href=\"javascript:void(ApamSearch.search('sap','"
+ p.location + "'))\" class='jumpLink'>" + p.location + "</A></TD>"
s += "<TD nowrap>" + p.bssid + "</TD>";
s += "<TD nowrap>" + p.essid + "</TD>";
s += "<TD nowrap>" + p.phytype + "</TD>";
s += "<TD nowrap>" + p.vlan + "</TD>";
s += "<TD nowrap>" + p.opmode + "</TD>";
s += "</TR>";
}
s += ApamSearch.igenTR(rix++);
s += "<TD nowrap colspan='6' style='text-align: center;'>";
s += "</TD></TR>";
}
s += "</TBODY></TABLE>\n";
var div = document.getElementById("apam-all-container");
div.innerHTML = s;
ApamSearch.setStart(wr.start);
}
}
ApamVap = new ApamVap();
function ApDetails() {
this.amac = null;
this.type = null;
this.ip = null;
this.ibeginTABLE = function(id) {
var s = "<TABLE class='gold-grid'" + id + "cellspacing='0' " +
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
this.getApInfo = function(mac, type, ip) {
var oe = 0;
this.amac = mac;
this.type = type;
this.ip = ip;
var s = "";
var cstr = "show ap effective-config bssid " + this.amac;
var wr = WebUtil.executeCommand(cstr);
var ar = ApamSearch.ApamParse(wr, "", "apconfig");
if(0 == ar.length) {
s += "Error getting configuration";
return s;
}
var ac = ar.apconf;
s += "<TD nowrap>&nbsp;</TD>";
s += "<TD nowrap colspan='5'>";
s += this.ibeginTABLE();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("AP Location", ac.location);
s += this.iaddTD("BSSID", ac.bssid);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Phy Type", ac.phyType);
s += this.iaddTD("Channel", ac.channel);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Essid", ac.essid);
s += this.iaddTD("OpMode", ac.opmode);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Authentication Mode", ac.amode);
s += this.iaddTD("Short Preamble",ac.pre);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("RTS Threshold", ac.rts);
s += this.iaddTD("Power",ac.power);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Max Clients", ac.maxcl);
s += this.iaddTD("Beacon Period",ac.beacon);
s += this.iendTR();
s += this.getApStats(oe);
s += this.iendTABLE();
s += "</TD></TR>";
return s;
}
this.getApAssoc = function(mac, type, ip) {
var oe = 0;
this.type = type;
this.amac = mac;
this.ip = ip;
var cstr = "show stm association " + this.amac;
var wr = WebUtil.executeCommand(cstr);
var ar = ApamSearch.ApamParse(wr, "", "apassoc");
var s = "";
if(0 == ar.length) {
s += "This AP has no stations associated with it";
return s;
}
s += "<TD nowrap>&nbsp;</TD>";
s += "<TD nowrap colspan='8'>";
s += this.ibeginTABLE();
for(var i = 0; i < ar.length; i++) {
var as = ar.apassoc[i];
s += ApamSearch.igenTR(oe++);
s += "<TD nowrap><A href=\"javascript:void(Station.findUser('" + as.mac
+ "'))\" class='jumpLink'>" + as.mac + "</A></TD>"
s += this.iaddTD("Authenticated", as.isauth);
s += this.iaddTD("Associated", as.isassoc);
s += this.iaddTD("Aid", as.aid);
s += this.iaddTD("Listen Interval", as.lint);
s += this.iendTR();
}
s += this.iendTABLE();
s += "</TD></TR>";
return s;
}
this.getApStats = function(oe) {
var cstr = "show ap stats " + this.ip + " " + this.amac;
var wr = WebUtil.executeCommand(cstr);
var ar = ApamSearch.ApamParse(wr, "", "apstats");
var s = "";
if(0 == ar.length || null == ar.apstats) {
return s;
}
var as = ar.apstats;
s += ApamSearch.igenTR(oe++);
s += "<TD nowrap colspan='4'><B>Current Status</B></TD>";
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Retry", as.retry);
s += this.iaddTD("Low Speed", as.lspeed);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Non Unicast", as.nonuni);
s += this.iaddTD("Receive Errors", as.rerr);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Fragmented", as.frag);
s += this.iaddTD("Bandwidth", as.bw);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Current Signal", as.cs);
s += this.iaddTD("Low Signal", as.ls);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("High Signal", as.hs);
s += this.iaddTD("Current Noise", as.cn);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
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
var ar = ApamSearch.ApamParse(wr, "", "capconfig");
if(0 == ar.length) {
s += "Error getting configuration";
return s;
}
var ac = ar.capconf;
s += "<TD nowrap>&nbsp;</TD>";
s += "<TD nowrap colspan='5'>";
s += this.ibeginTABLE();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("BSSID", ac.bssid);
s += this.iaddTD("Channel", ac.channel);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("ESSID", ac.essid);
s += this.iaddTD("Broadcast SSID", ac.bcast_ssid);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Authentication Mode", ac.auth);
s += this.iaddTD("Preamble Type", ac.pre);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("RTS Threshold", ac.rts);
s += this.iaddTD("Fragmentation Threshold",ac.frag);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Rates", ac.rates);
s += this.iaddTD("Beacon Period",ac.beacon);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Power", ac.power);
s += this.iaddTD("Retry",ac.retry);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Dtim", ac.dtim);
s += this.iaddTD("Max Clients",ac.maxcl);
s += this.iendTR();
s += this.getCapStats(oe);
s += this.iendTABLE();
s += "</TD></TR>";
return s;
}
this.getCapAssoc = function(mac, type, ip) {
var oe = 0;
this.amac = mac;
this.type = type;
this.ip = ip;
var cstr = "show cap association " + this.amac;
var wr = WebUtil.executeCommand(cstr);
var ar = ApamSearch.ApamParse(wr, "", "capsta");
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
s += ApamSearch.igenTR(oe++);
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
var ar = ApamSearch.ApamParse(wr, this.amac, "capstats");
var s = "";
if(0 == ar.length) {
s += "Error getting statistics information";
return s;
}
var as = ar.capstats[0];
s += ApamSearch.igenTR(oe++);
s += "<TD nowrap colspan='4'><B>Current Status</B></TD>";
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Transmit packets", as.txpkts);
s += this.iaddTD("Transmit bytes", as.txbytes);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Receive packets", as.rxpkts);
s += this.iaddTD("Receive bytes", as.rxbytes);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Transmit errors", as.txerr);
s += this.iaddTD("Receive errors", as.rxerr);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Tx Short Retries", as.txshort);
s += this.iaddTD("Tx Long Retries", as.txlong);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Wep Errors", as.weperr);
s += this.iaddTD("Signal Strength", as.strength);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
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
var ar = ApamSearch.ApamParse(wr, this.amac, "amconfig");
if(0 == ar.length) {
s += "Error getting configuration";
return s;
}
var ac = ar.amconf[0];
s += "<TD nowrap>&nbsp;</TD>";
s += "<TD nowrap colspan='5'>";
s += this.ibeginTABLE();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("BSSID", ac.bssid);
s += this.iaddTD("ESSID", ac.essid);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Transmit Power", ac.txpwr);
s += this.iaddTD("Channel", ac.channel);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Local Switch IP", ac.lms);
s += this.iaddTD("Encryption", ac.encr);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Mode", ac.mode);
s += this.iaddTD("Rates",ac.rates);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Power Management", ac.pmgmt);
s += this.iaddTD("Status",ac.status);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Beacon Interval", ac.beacon);
s += this.iaddTD("Retry",ac.retry);
s += this.iendTR();
s += this.getAmStats(oe);
s += this.iendTABLE();
s += "</TD></TR>";
return s;
}
this.getAmStats = function(oe) {
var cstr = "show am status " + this.ip;
var wr = WebUtil.executeCommand(cstr);
var ar = ApamSearch.ApamParse(wr, this.amac, "amstats");
var s = "";
if(0 == ar.length || null == ar.amstats) {
return s;
}
var as = ar.amstats;
s += ApamSearch.igenTR(oe++);
s += "<TD nowrap colspan='4'><B>Wireless LAN Interface Status</B></TD>";
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Scan", as.scan);
s += this.iaddTD("Monitor", as.monitor);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Probetype", as.probe);
s += this.iaddTD("Task", as.task);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Channel", as.channel);
s += this.iaddTD("Packets", as.packets);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += "<TD nowrap colspan='4'><B>Wired Interface Status</B></TD>";
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Mac", as.mac);
s += this.iaddTD("IP", as.ip);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Status", as.status);
s += this.iaddTD("Packets", as.wiredpkts);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += "<TD nowrap colspan='4'><B>Counters</B></TD>";;
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Number of Packets", as.gcPackets);
s += this.iaddTD("Number of Bytes", as.gcBytes);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Max PPS", as.gcMaxPps);
s += this.iaddTD("Current PPS", as.gcCurPps);
s += this.iendTR();
s += ApamSearch.igenTR(oe++);
s += this.iaddTD("Number of Interrupts", as.gcInterrupts);
s += this.iaddTD("Uptime", as.gcUptime);
s += this.iendTR();
return s;
}
}
ApDetails = new ApDetails();
function ApMon() {
this.apamId = "apam-search";
this.init = function() {
this.createPage();
this.hideAll();
this.show("displayArea", true);
var s = JsxwTextButton.newHtml(".button.search", "Search",
"ApamSearch.search('','')");
s += " ";
s +=  JsxwTextButton.newHtml(".button.reset", "Reset",
"ApamSearch.reset()");
var div = document.getElementById("apam-button");
div.innerHTML = s;
this.show("apam-search-container", true);
this.show("apam-desc", true);
this.show("apam-button", true);
ApamSearch.changeClass("all");
}
this.show = function(id, bShow) {
var x = document.getElementById(id);
if (x) x.style.display = bShow ? "" : "none";
return x;
}
this.hideAll = function() {
this.show("apam-desc", false);
this.show("apam-search-desc", false);
this.show("apam-details-desc", false);
this.show("apam-visual", false);
this.show("apam-search-container", false);
this.show("apam-all-container", false);
this.show("stationdisplay", false);
}
this.createPage = function() {
var s = "<DIV id=\"apam-desc\">" +
"This page will give a view of all the APs, Virtual APs," +
"Air Monitors and Cisco APs connected with this switch." +
"An administrator can search for any of the above based" +
"on Type (AM/AP/VAP/CAP/All), BSSID wildcard, ESSID wildcard,"+
"IP wildcard, location wildcard or phy-type (a/b/g)." +
" </DIV><P></P>" ;
s += "<!-- search table -->" +
" <DIV id=\"apam-search-container\">" +
" <FORM id=\"apam-search-form\">" +
"  <TABLE id=\"apam-search\" class=\"gold-grid\" cellspacing=\"0\""+
"  style=\"width: 100%\">" +
"    <TBODY> "+
"     <!-- apam search table --> "+
"    <TR class=\"row-odd\" _o_class=\"all\"> " +
"     <TD nowrap>" +
"     <INPUT type=\"hidden\" name=\".input.sort-criteria\">" +
"     <INPUT type=\"hidden\" name=\".input.start\" value=\"0\">" +
"         Class " +
"        </TD> " +
"        <TD nowrap> " +
"          <SELECT name=\".input.all.class\" " +
"                  onChange=\"ApamSearch.onChangeClass(this)\">" +
"            <OPTION selected value=\"all\">All " +
"            <OPTION value=\"am\">Air Monitor" +
"            <OPTION value=\"sap\">Soft AP" +
"           <OPTION value=\"cap\">Cisco AP" +
"           <OPTION value=\"vap\">Virtual AP" +
"          </SELECT>" +
"        </TD>" +
"        <TD nowrap>Filter</TD>" +
"        <TD nowrap>" +
"          <INPUT type=\"text\" name=\".input.all.sstr\"" +
"                 onBlur=\"ApamSearch.vsync(this)\" size=\"20\">" +
"        </TD></TR>" +
"     <!-- buttons -->" +
"      <TR class=\"row-even\">" +
"        <TD nowrap colspan=\"4\"" +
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
ApMon = new ApMon();
