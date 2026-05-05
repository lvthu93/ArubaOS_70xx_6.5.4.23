function CliTable() {
var t = this;
t.name = null;
t.ths = new Array();
t.thn2i = new Array();
t.rows = new Array();
t.getName = function() { return this.name; }
t.getHeader = function(ix) { return this.ths[ix]; }
t.getHeaderColumn = function(n) {
var i = this.thn2i[n];
return i == null ? -1 : i;
}
t.getCell = function(row, col) {
return (0 <= row && row < this.rows.length && 0 <= col && col < this.rows[0].length) ? this.rows[row][col] : null;
}
}
function CliData() {
var t = this;
t.id = 0;
t.cmd = null;
t.ok = false;
t.error = null;
t.data = new Array();
t.n2v = new Array();
t.tables = new Array();
t.n2t = new Array();
t.src = null;
t.getName = function() { return this.name ; }
t.getSource = function() { return this.src; }
t.getError = function() { return this.error; }
t.getNumData = function() { return this.data.length; }
t.getName = function(ix) {
return 0 <= ix && ix < this.data.length ? this.data[ix].n : null;
}
t.getVal = function(ix) {
return 0 <= ix && ix < this.data.length ? this.data[ix].v : null;
}
t.namedVal = function(n) { return this.n2v[n]; }
t.getTable = function(ix) {
return 0 <= ix && ix < this.tables.length ? this.tables[ix] : null;
}
t.namedTable = function(n) { return this.n2t ? this.n2t[n] : null; }
}
function CliDataCollection() {
this.cds = new Array();
this.c2cd = new Array();
}
!function(open){
XMLHttpRequest.prototype.open = function (method,url,sync) {
if(method.toUpperCase() == 'GET')
url = XmlRpc.appendSessionId(url);
XmlRpc.cmd = url;
open.call(this,method,url,sync);
}
}(XMLHttpRequest.prototype.open);
!function(send){
XMLHttpRequest.prototype.send = function (data) {
if(data!= null && XmlRpc.checkCmd(XmlRpc.cmd)){
data = XmlRpc.appendSessionId(data,'data');
}
send.apply(this,arguments);
}
}(XMLHttpRequest.prototype.send);
function newsubmit(event) {
var target = event ? event.target : this;
var url = (typeof target.action == 'string')?target.action:target.getAttribute('action')
if(XmlRpc.checkCmd(url)){
var input = document.createElement("input");
input.type = "hidden";
input.name = "UIDARUBA";
input.value = XmlRpc.getCookie("SESSION");
if(target.tagName.toUpperCase()  == 'FORM')target.appendChild(input);
}
if(this._submit != undefined)this._submit();
}
window.addEventListener('submit', newsubmit, true);
HTMLFormElement.prototype._submit = HTMLFormElement.prototype.submit;
HTMLFormElement.prototype.submit = newsubmit;
function XmlRpc() {
var t = this;
t.cmd = '';
t.cmdList = ['/screens/auth/execAddUser.html','/screens/cmnutil/execCommandPostReturnResult.xml','/screens/cmnutil/execCommandReturnResult.xml',
'/screens/cmnutil/execCommandsReturnResult.xml','/screens/cmnutil/execFPCliCommand.xml','/screens/cmnutil/execMultipleCommands.xml',
'/screens/cmnutil/execSimple.xml','/screens/cmnutil/execUiQuery.xml','copyFileFromTftpServerWeb.xml','/screens/wms/wms.cgi','saveBocReboot.html',
'captiveportal_customize.html','captiveportal_import.html','config_mgmt_certificate.html','gc_config.html','wizard-cp.html','importFile.html',
'geninstrpdf.html','via_upload.html','ncftp.html','wms-os-upload.html','saveReboot.html','guestprovisioning_customize.html'];
t.url = "/screens/wms/wms.cgi";
t.login = "/screens/wms/wms.login";
t.lastError = null;
t.getCookie = function(cname)
{
var name = cname + "=";
var ca = document.cookie.split(';');
for(var i=0; i<ca.length; i++)
{
var c = ca[i].trim();
if (c.indexOf(name)==0) return c.substring(name.length,c.length);
}
return "";
}
t.checkCmd = function(url){
var cmdList = this.cmdList;
var cmdListLen = cmdList.length;
for(var i=0;i<cmdListLen;i++){
if(url.indexOf(cmdList[i]) > -1)return true;
}
return false;
}
t.appendSessionId = function(url,format){
var sid = this.getCookie("SESSION");
if(format == 'data' || (this.checkCmd(url) && url.indexOf(sid) == -1)){
if(url.indexOf('?')> -1 || format == 'data')
url = url+'&UIDARUBA='+sid;
else
url = url+'?UIDARUBA='+sid;
}
return url;
}
t.n2s = function(x) {
var s = "";
if (x.nodeValue != null) s += x.nodeValue;
for (var i = x.firstChild; i != null; i = i.nextSibling)
s += this.n2s(i);
return s;
}
t.n2i = function(x, def) {
var v = parseInt(Arci.trim(this.n2s(x)));
return isFinite(v) ? v : (def != null ? def : 0);
}
t.n2f = function(x, def) {
var v = parseFloat(Arci.trim(this.n2s(x)));
return isFinite(v) ? v : (def != null ? def : 0);
}
t.n2b = function(x) {
return Arci.trim(this.n2s(x)) == "true";
}
t.isok = function(r) {
var s = r.responseXML.getElementsByTagName("status");
return s && s.length > 0 && (s = s[0]) && s.parentNode.nodeName.toLowerCase() == "aruba" && this.n2s(s).toLowerCase() == "ok";
}
t.strerror = function(r) {
s = r.responseXML.getElementsByTagName("reason");
return s && s.length > 0 && (s = s[0]) && s.parentNode.nodeName.toLowerCase() == "aruba" ? this.n2s(s) : null;
}
t.httpRequest = function(url, args, bPost, bAsync) {
this.lastError = null;
if (url == null) url = this.url;
var r = null;
try {
if (window.XMLHttpRequest) {
r = new XMLHttpRequest();
}
else if (window.ActiveXObject) {
r = new ActiveXObject("MsXML2.XMLHTTP");
}
}
catch (e) { r = null; }
if (r == null) {
this.lastError = "Can't create XMLHttp object!";
alert(this.lastError);
return null;
}
try {
if (!bPost) {
url += "?" + args;
r.open("GET", url, bAsync ? true : false);
r.send(null);
}
else {
r.open("POST", url, bAsync ? true : false);
r.send(args);
}
}
catch (e) {
this.lastError = "error while httping: " + (e.message ? e.message : e);
return null;
}
if (!bAsync) {
if (r.status != 200) {
this.lastError = "failed to query: " + r.status;
return r;
}
if (!this.isok(r) && this.strerror(r) == "not logged on")
window.location.reload(true);
var s = r.responseXML.getElementsByTagName("error");
this.lastERror = s && s.length > 0 && (s = s[0]) && s.parentNode.nodeName.toLowerCase() == "re" ? this.n2s(s) : null;
}
return r;
}
t.httpGet = function(url, args, bAsync) {
return this.httpRequest(url, args, false, bAsync);
}
t.httpPost = function(url, args, bAsync) {
return this.httpRequest(url, args, true, bAsync);
}
t.parseXml = function(s) {
var p = null;
try {
if (window.DOMParser && !window.ActiveXObject) {
p = new DOMParser();
return p.parseFromString(s, "text/xml");
}
else if (window.ActiveXObject) {
p = new ActiveXObject("MsXML2.DOMDocument");
p.async = false;
p.loadXML(s);
return p;
}
else {
p = document.createElement("xml");
p.innerHTML = s;
return p;
}
}
catch (e) {
this.lastError = "Can't load XML document: " + (e.message ? e.message : e);
return null;
}
}
t.parseCliRe = function(s) {
var cd = new CliData();
cd.ok = false;
cd.src = s;
var x, n, v, d, ct;
if (!(x = this.parseXml(s))) return cd;
v = null;
for (var i = x.firstChild; i; i = i.nextSibling) {
if (i.nodeName.toLowerCase() == "re" && i.parentNode == x) { v = i; break; }
}
if (v == null) return null;
for (var i = v.firstChild; i; i = i.nextSibling) {
switch (i.nodeName.toLowerCase()) {
case "error": cd.error = this.n2s(i); break;
case "data": case "d":
n = i.getAttribute(i.nodeName.toLowerCase() == "d" ? "n": "name"); v = this.n2s(i);
d = cd.data[cd.data.length] = new Object(); d.n = n; d.v = v;
cd.n2v[n] = v;
break;
case "cmd":
d = cd.data[cd.data.length] = new Object(); d.n = ""; d.v = this.n2s(i);
break;
case "t":
ct = cd.tables[cd.tables.length] = new CliTable();
ct.name = i.getAttribute("tn");
for (var j = i.firstChild; j; j = j.nextSibling) {
switch (j.nodeName.toLowerCase()) {
case "th":
for (var k = j.firstChild; k; k = k.nextSibling) {
if (k.nodeName.toLowerCase() == "h") {
ct.ths[n = ct.ths.length] = v = this.n2s(k);
ct.thn2i[v] = n;
}
}
break;
case "r":
d = ct.rows[ct.rows.length] = new Array();
for (var k = j.firstChild; k; k = k.nextSibling) {
if (k.nodeName.toLowerCase() == "c")
d[d.length] = this.n2s(k);
}
break;
}
}
cd.n2t[ct.name] = ct;
break;
}
}
return cd;
}
t.parseCliAruba = function(dom) {
var x = dom.getElementsByTagName("aruba");
if (!x || x.length <= 0) return null;
for (var i = 0; i < x.length; i++) {
if (x[i].parentNode == dom) { x = x[i]; break; }
}
if (i >= x.length) return null;
var cds = new Array();
for (var i = x.firstChild; i; i = i.nextSibling) {
if (i.nodeName.toLowerCase() == "upgrade") {
upgrade = this.n2s(i);
}
if (i.nodeName.toLowerCase() == "centralizedlicwarn") {
centralizedlicwarn = this.n2s(i);
}
if (i.nodeName.toLowerCase() == "tpmcertinitstatus") {
tpmCertInitStatus = this.n2s(i);
}
if (i.nodeName.toLowerCase() == "wmsdbcorruptionwarn") {
wmsdbcorruptionwarn = this.n2s(i);
}
if (i.nodeName.toLowerCase() != "cli")
continue;
var id = null, n = null, s = null , r = null, d = null;
for (var j = i.firstChild; j; j = j.nextSibling) {
switch (j.nodeName.toLowerCase()) {
case "id":     id = this.n2i(j, 0); break;
case "cmd":    n = this.n2s(j); break;
case "status": s = this.n2s(j); break;
case "result": r = this.n2s(j); break;
}
}
if (0 <= id && r) {
if (!s || s.toLowerCase() != "error")
d = this.parseCliRe(r);
if (d) {
d.ok = true;
cds[cds.length] = d;
}
else {
cds[cds.length] = d = new CliData();
d.ok = false;
d.error = r;
}
d.id = id;
d.cmd = n;
d.src = r;
}
}
if (cds.length <= 0) return null;
var cdc = new CliDataCollection();
cdc.cds = cds;
for (var i = 0, l = cds.length; i < l; i++)
cdc.c2cd[cds[i].cmd] = cds[i];
if (centralizedlicwarn) {
cdc.c2cd["centralizedlicwarn"] = "centralizedlicwarn";
}
return cdc;
}
t.clis = function(cmds, bPost, bAsync) {
if (bPost == null) bPost = true;
var s = "<aruba>";
for (var i = 0; i < cmds.length; i++)
s += "<cli><id>" + i + "</id><cmd>" + this.sgmlEsc(cmds[i]) +
"</cmd></cli>";
s += "</aruba>";
s = "opcode=cli&operand=" + escape(s);
var r = this.httpRequest(null, s, bPost, bAsync);
if (bAsync)
return r;
if (!this.isok(r)) {
alert("Can't do cli: " + r.reason);
return null;
}
return this.parseCliAruba(r.responseXML);
}
t.cli = function(cmd, bPost, bAsync) {
var cmds = new Array();
cmds[0] = cmd;
var cdc = this.clis(cmds, bPost, bAsync);
return (cdc && cdc instanceof CliDataCollection) ? cdc.cds[0] : cdc;
}
}
XmlRpc = new XmlRpc();
