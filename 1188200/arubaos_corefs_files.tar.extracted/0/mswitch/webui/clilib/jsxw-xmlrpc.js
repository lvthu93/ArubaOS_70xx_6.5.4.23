function JsxwXmlRpc() {
this.msXmlCodeBase = "msxml4.cab#version=4,20,9818,0";
this.checkInstallation = function(dir) {
if (!JsxwUserAgent.isIE()) return "";
try {
var x = new ActiveXObject("MsXML2.XMLHTTP");
var y = new ActiveXObject("MsXml2.DOMDocument");
if (x && y) {
return "";
}
}
catch (e) {}
if (dir) {
if (dir.lastIndexOf("/") != dir.length - 1) {
dir += "/";
}
dir += this.msXmlCodeBase;
}
else {
dir = this.msXmlCodeBase;
}
var out = "<object id='MSXML4' " +
"classid='clsid: 88d969c0-f192-11d4-a65f-0040963251e5' " +
"codebase='" + dir + "' " +
"type='application/x-oleobject' " +
"style='display: none'></object>";
return out;
}
this.createXMLHttpRequest = function() {
try {
if (window.XMLHttpRequest){
return new XMLHttpRequest();
}
else if (window.ActiveXObject) {
return new ActiveXObject("MsXML2.XMLHTTP");
}
}
catch (e) { return null; }
}
this.abort = function(x) {
if (!JsxwUserAgent.isIE()) return;
if (x) x.abort();
}
this.ieParseError = function(e) {
var s = "";
for (var i=1; i < e.linepos; i++) {
s += " ";
}
s += "^";
var r = e.reason;
if (e.line > 0) {
r += "at line " + e.line + ", character " + e.linepos + "\n" +
e.srcText + "\n" +
s;
}
return r;
}
this.parseXML = function(xml) {
if (xml.length == 0)
return null;
if (JsxwUserAgent.isIE()) {
var x = new ActiveXObject("MsXml2.DOMDocument");
x.async = false;
x.loadXML(xml);
if (x.parseError.errorCode != 0) {
alert(this.ieParseError(x.parseError));
return null;
}
return x;
}
else {
var x = new DOMParser();
return x.parseFromString(xml, "text/xml");
}
}
this.xsltTransform = function(xml, xsl, args) {
return null;
}
}
var JsxwXmlRpc = new JsxwXmlRpc();
