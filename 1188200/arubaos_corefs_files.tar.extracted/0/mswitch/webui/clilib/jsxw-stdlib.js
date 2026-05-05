function JsxwUserAgent() {
this.platform = "unknown";
this.appName = "unknown";
this.appVersionString = "0.0.0";
this.appVersion = 0.0;
this.geckoVersion = null;
this.isNetscape = function() { return this.appName == "netscape"; }
this.isIE = function() { return this.appName == "ie"; }
this.isIE5 = function() {
return this.appName == "ie" && this.appVersion >= 5.0;
}
this.isOpera = function() { return this.appName == "opera"; }
this.isSafari = function() { return this.appName == "safari"; }
this.isGecko = function(version) {
if (this.geckoVersion == null) return false;
else if (version == null)
return this.geckoVersion != null;
else
return this.geckoVersion >= version;
}
this.isMacOSX = function() { return this.platform == "MacOSX"; }
this.isSupportedGecko = function() {
return this.isGecko(20020101);
}
this.isSupportedIE = function() {
return this.appName == "ie" && this.appVersion >= 6.0;
}
this.isSupportedFirefox = function() {
return this.appName == "firefox" && this.appVersion >= 2.0;
}
this.isSupportedSafari = function() {
return this.appName == "safari" && this.appVersion >= 522.11;
}
this.isSupportedSafariWithFlash = function() {
return this.appName == "safari" && this.appVersion >= 523.1;
}
if (typeof(window.navigator) == "object" &&
typeof(RegExp) == "function") {
var ua = window.navigator.userAgent.toLowerCase();
if (ua.indexOf("linux") >= 0)
this.platform = "Linux";
else if (ua.indexOf("windows") >= 0)
this.platform = "Win32";
else if (ua.indexOf("sunos") >= 0)
this.platform = "SunOS";
else if (ua.indexOf("mac os x") >= 0)
this.platform = "MacOSX";
else
this.platform = "unknown";
if (ua.indexOf("opera") >= 0) {
this.appName = "opera";
var re = new RegExp("^.*opera.([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
else if (ua.indexOf("mozilla/") == 0) {
if (ua.indexOf("(compatible; msie") >= 0) {
this.appName = "ie";
var re = new RegExp("^.*msie ([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
else if (ua.indexOf("safari") >= 0) {
this.appName = "safari";
var re = new RegExp("^.*Safari/([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
else if (ua.indexOf("Navigator") >= 0 || ua.indexOf("navigator") >= 0 || ua.indexOf("Netscape") >= 0 || ua.indexOf("netscape") >= 0  ) {
this.appName = "netscape";
var re = new RegExp("^.*[etscape|avigator]/([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
else if (ua.indexOf("firefox") >= 0 || ua.indexOf("Firefox") >= 0 ) {
this.appName = "firefox";
var re = new RegExp("^.*[f|F]irefox/([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
else if (navigator.userAgent.indexOf("Trident")>=0 && ua.indexOf("gecko") >= 0)
{	this.appName = "ie";
var ua = navigator.userAgent;
var re  = new RegExp("Trident/.*rv:([0-9]{1,}[\.0-9]{0,})");
if (re.exec(ua) != null)
this.appVersionString = parseFloat( RegExp.$1 );
}
else if (ua.indexOf("gecko") >= 0) {
this.appName = "netscape";
var re = new RegExp("^.*netscape[0-9]/([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
else {
this.appName = "netscape";
var re = new RegExp("^mozilla/([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
}
this.appVersion = parseFloat(this.appVersionString);
if (ua.indexOf("gecko") >= 0) {
var re = new RegExp("^.*gecko/([0-9]+).*$", "i");
var r = re.exec(ua);
this.geckoVersion = parseInt(RegExp.$1);
}
}
this.adaptCss = function() {
if (this.isGecko()) {
for (var i = 0; i < document.styleSheets.length; i++) {
var ss = document.styleSheets[i];
for (var j = 0; j < ss.cssRules.length; j++) {
var r = ss.cssRules[j];
if (r.selectorText == "#jsxw-mozilla-no-bold")
r.style.fontWeight = "normal";
if (r.selectorText == "#jsxw-pointer-cursor")
r.style.cursor = "pointer";
}
}
}
}
this.getMozillaCss = function() {
if (this.isGecko() && !this.isSafari()) {
for (var i = 0; i < document.styleSheets.length; i++) {
var ss = document.styleSheets[i], ix;
if (ss.href && (ix = ss.href.indexOf("jsxw-widgets.css")) >= 0) {
var sn = ss.href.substring(0, ix) +
"jsxw-widgets.mozilla.css";
document.write(
"<LINK href='" + sn + "' rel='stylesheet' " +
"type='text/css'>");
}
}
}
}
this.checkBrowser = function() {
if (!this.isSupportedIE() && !this.isSupportedFirefox() && !this.isSupportedSafari()) {
alert("Current browser version is unsupported.\n" +
"Please upgrade to one of supported browsers: IE 6+, Firefox 2+ or Safari 3+.");
}
}
}
JsxwUserAgent = new JsxwUserAgent();
JsxwUserAgent.getMozillaCss();
function JsxwStdLib() {
this.Coord = function(x, y) {
this.x = x; this.y = y;
}
this.getAbsPos = function(x) {
var o = x, ox = x.offsetLeft, oy = x.offsetTop;
while ((o = o.offsetParent) != null) {
if (typeof(o.offsetLeft) != "undefined")
ox += o.offsetLeft;
if (typeof(o.offsetLeft) != "undefined")
oy += o.offsetTop;
}
return new this.Coord(ox, oy);
}
}
JsxwStdLib = new JsxwStdLib();
function JsxwQuery() {
this.nvs = new Array();
this.isPresent = function(name) {
for (var i = 0; i < this.nvs.length; i += 2) {
if (this.nvs[i] == name) {
return true;
}
}
return false;
}
this.getValues = function(name) {
var a = new Array();
for (var i = 0; i < this.nvs.length; i += 2) {
if (this.nvs[i] == name) {
a[a.length] = this.nvs[i+1];
}
}
return a;
}
this.getValue = function(name) {
for (var i = 0; i < this.nvs.length; i += 2) {
if (this.nvs[i] == name) {
return this.nvs[i+1];
}
}
return null;
}
this.getInt = function(name, defaultValue) {
if (defaultValue == null) defaultValue = -1;
var v = this.getValue(name);
if (v && isFinite(v = parseInt(v)))
return v;
else
return defaultValue;
}
this.getInt = function(name, defaultValue) {
if (defaultValue == null) defaultValue = -1;
var v = this.getValue(name);
if (v && isFinite(v = parseFloat(v)))
return v;
else
return defaultValue;
}
var s = window.location.search;
if (JsxwUserAgent.isIE() && window.location.protocol == "file:") {
s = unescape(s);
}
if (s != null && s.length > 1) {
var six = 1, eix;
while (six < s.length) {
if ((eix = s.indexOf("&", six)) < 0)
eix = s.length;
var ss = s.substring(six, eix);
if ((vix = ss.indexOf("=")) < 0) {
this.nvs[this.nvs.length] = unescape(ss);
this.nvs[this.nvs.length] = null;
}
else {
var n = ss.substring(0, vix);
var v = ss.substring(vix + 1);
if (n == null || n.length > 0) {
this.nvs[this.nvs.length] = unescape(n);
if (v != null && v.length <= 0)
v = null;
else
v = unescape(v);
this.nvs[this.nvs.length] = v;
}
}
six = eix + 1;
}
}
}
function JsxwCookie() {
return;
}
function JsspCore() {
this.sgmlEsc = function(s) {
return s == null ? "" : s.replace(/\&/g, "&amp;").replace(/\</g, "&lt;").replace(/\>/g, "&gt;").replace(/\"/g, "&quot;").replace(/\'/g, "&#39;");
}
this.sgmlEntityEncode = this.sgmlEntityEncode2 = this.sgmlEntityEncode3 = this.sgmlEsc;
this.jsEsc = function(s) {
return s == null ? "" : s.replace(/\\/g, "\\\\").replace(/\"/g, "\\\"").replace(/\r/g, "\\r").replace(/\n/g, "\\n");
}
this.trim = function(s) {
s = (s && s.length > 0) ? s.replace("&#32;", " ") : null;
return s == null || s.length <= 0 ? null : s.replace(/^[ \t\r\n]+/, "").replace(/[ \t\r\n]+$/, "");
}
}
JsspCore = new JsspCore();
function HtmlH() {
this._s = null;
this.depth = 0;
this.stack = null;
this.trim = function(x) {
return JsspCore.trim(x, null);
}
this.esc = function(x) {
return JsspCore.sgmlEsc(x, false);
}
this.C = function() {
this._s = "";
this.depth = 0;
this.stack = new Array();
}
this.toString = function() {
return this._s;
}
this.procAttrs = function(args, six) {
for (var i = six; i < args.length; i++) {
var n = args[i];
if ((n instanceof Array) ||
(n && typeof(n) == "object" &&
typeof(n.length) == "number")) {
this.procAttrs(n, 0);
}
else {
var v = i + 1 < args.length ? args[i + 1] : null;
i++;
if (!n) continue;
if (v) {
this._s += " " + n + "=\"" + this.esc(v.toString()) +
"\"";
}
else {
this._s += " " + n;
}
}
}
}
this.B = function() {
if (arguments.length <= 0) return;
this._s += "<" + arguments[0];
this.procAttrs(arguments, 1);
this._s += ">";
this.stack[this.depth++] = arguments[0];
}
this.E = function() {
if (this.depth <= 0) return;
var v = this.stack[--this.depth];
this._s += "</" + v + ">";
}
this.T = function(t) {
this._s += t;
}
this.TE = function(t) {
this._s += this.esc(t);
}
this.TII = function(t) {
if (t == null) t = "&nbsp;";
else if (typeof(t) == "string") {
if (t.length <= 0) t = "&nbsp;";
}
this._s += t;
}
this.TEII = function(t) {
if (t == null) t = "&nbsp;";
else if (typeof(t) == "string") {
if (t.length <= 0) t = "&nbsp;";
else t = this.esc(t);
}
else {
t = this.esc(t);
}
this._s += t;
}
this.TABLE = function() {
this.B("table", arguments);
}
this.TR = function() {
this.B("tr", arguments);
}
this.TH = function() {
this.B("th", arguments);
}
this.TD = function() {
this.B("td", arguments);
}
this.C();
}
var HtmlHS = new HtmlH();
