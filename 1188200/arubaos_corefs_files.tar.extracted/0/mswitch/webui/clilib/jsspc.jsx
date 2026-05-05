var __jsspc_jsx_included__;
if (typeof(__jsspc_jsx_included__) == "undefined") {
__jsspc_jsx_included__ = true;
function JsspCError(fileName, buffer, ix, reason) {
this.fileName = fileName;
this.line = null;
this.lineNo = 0;
this.columnNo = 0;
this.reason = reason;
this.toString = function() {
var prefix, out;
prefix = (this.fileName ? this.fileName+":" : "") + this.lineNo +
":" + this.columnNo + ": ";
out = prefix + this.reason + "\n";
out += prefix + this.line + "\n";
out += prefix;
var i, j, k, n = this.line.length;
for (i = j = 0; i < n && i < this.columnNo; i++) {
if (this.line.charAt(i) == '\t') {
for (k = (j + 8) & ~7; j < k; j++)
out += ".";
continue;
}
out += ".";
j++;
}
out += "^\n";
return out;
}
this.lineNo = 1;
var i = 0, j, lix = 0;
while (i <= ix) {
if ((j = buffer.indexOf("\n", i)) < 0 ||
j > ix)
break;
else {
this.lineNo++;
lix = i = j + 1;
}
}
if ((j = buffer.indexOf("\n", lix)) > lix)
this.line = buffer.substring(lix, j);
else
this.line = buffer.substr(lix);
this.columnNo = ix - lix;
}
function JsspCTag(s) {
this.name = null;
this.nv = new Array();
function Tokenizer(s) {
this.s = s;
this.pos = 0;
this.len = 0;
this.result = null;
this.sep = " \t\r\n=";
this.compact = function(s) {
var l, c, rst = "", sq = false, dq = false, bq = false;
l = s.length;
for (var i = 0; i < l; i++) {
c = s.charAt(i);
if (bq) { bq = false; rst += c; }
else if (c == '\\') bq = true;
else if (sq) {
if (c == '\'') sq = false;
else rst += c;
}
else if (dq) {
if (c == '"') dq = false;
else rst += c;
}
else {
if (c == '\'') sq = true;
else if (c == '"') dq = false;
else rst += c;
}
}
return rst;
}
this.next = function() {
var ix, sq = false, dq = false, bq = false, l = this.s.length;
var c;
this.pos += this.len;
this.len = 0;
this.result = null;
while (this.pos < l) {
c = this.s.charAt(this.pos);
if (this.s.charAt(this.pos) == '=') {
this.result = "=";
this.len = 1;
return 2;
}
else if (this.sep.indexOf(c) < 0)
break;
this.pos++;
}
if (this.pos >= l)
return 0;
ix = this.pos;
while (ix < l) {
c = this.s.charAt(ix);
if (this.sep.indexOf(c) >= 0 && !sq && !dq && !bq)
break;
if (bq) bq = false;
else if (c == '\\') bq = true;
else if (sq) {
if (c == '\'') sq = false;
}
else if (dq) {
if (c == '"') dq = false;
}
else {
if (c == '\'') sq = true;
else if (c == '"') dq = true;
}
ix++;
}
if ((this.len = ix - this.pos) <= 0)
return 0;
this.result = this.compact(this.s.substring(this.pos, ix));
return bq || sq || dq ? -1 : 1;
}
}
var token = new Tokenizer(s), st = 0, n = null;
while (st != 4) {
r = token.next();
if (r == -1)
throw new JsspCError(null, s, token.pos, "unterminated string");
switch (st) {
case 0:
switch (r) {
case 0: throw new JsspCError(null, s, token.pos,
"tag name should be specified");
case 1: st = 1; this.name = token.result; break;
case 2: throw new JsspCError(null, s, token.pos,
"= without name");
}
break;
case 1:
switch (r) {
case 0: st = 4; break;
case 1: st = 2; n = token.result; break;
case 2: throw new JsspCError(null, s,
token.pos, "= without name");
}
break;
case 2:
switch (r) {
case 0: st = 4; this.nv[n.toLowerCase()] = null; break;
case 1: st = 2; this.nv[n.toLowerCase()] = null;
n = token.result; break;
case 2: st = 3; break;
}
break;
case 3:
switch (r) {
case 0: throw new JsspCError(null, s, token.pos,
"value should be specified");
case 1: st = 1; this.nv[n.toLowerCase()] = token.result; break;
case 2: throw new JsspCError(null, s, token.pos,
"= while waiting value");
}
break;
}
}
}
function __unnamed_function() {
this.jsEsc = function(s, inline) {
var i, l = s? s.length:0, out = "", c = "";
if (l <= 0) return "";
if (!inline) out += "\"";
for (i = 0; i < l; i++) {
c = s.charAt(i);
switch (c) {
case '\\': out += "\\\\"; break;
case '"': out += "\\\""; break;
case '<': out += "<\" + \""; break;
case '>': out += "\" + \">"; break;
case '\r':
if (i < l - 1 && s.charAt(i + 1) == '\n')
break;
case '\n':
if (inline)
out += "\\n";
else {
if (i == l - 1) out += "\\n\"";
else out += "\\n\" +\n    \"";
}
break;
default: out += c; break;
}
}
if (!inline && c != "\r" && c != "\n")
out += "\"";
return out;
}
this.sgmlEntityEncode = function(s, bNewLine) {
if (s == null || s.length <= 0) return "";
var l = s.length, out = "";
for (var i = 0; i < l; i++) {
var c = s.charAt(i);
switch (c) {
case '<': out += "&lt;"; break;
case '>': out += "&gt;"; break;
case '&': out += "&amp;"; break;
case '"': out += "&quot;"; break;
case '\'': out += "&#39;"; break;
case '+': out += "&#43;"; break;
case '\r':
if (i < l - 1 && s.charAt(i + 1) == '\n')
break;
case '\n':
if (bNewLine) {
out += "&#" + s.charCodeAt(i) + ";";
break;
}
default:
out += c; break;
}
}
return out;
}
this.sgmlEntityEncode2 = function(s, bNewLine) {
if (s == null || s.length <= 0) return "";
var l = s.length, out = "";
for (var i = 0; i < l; i++) {
var c = s.charAt(i);
switch (c) {
case '<': out += "&lt;"; break;
case '>': out += "&gt;"; break;
case '&': out += "&amp;"; break;
case '"': out += "&quot;"; break;
case '\'': out += "&#39;"; break;
case '\r':
if (i < l - 1 && s.charAt(i + 1) == '\n')
break;
case '\n':
if (bNewLine) {
out += "&#" + s.charCodeAt(i) + ";";
break;
}
default:
out += c; break;
}
}
return out;
}
this.sgmlEntityEncode3 = function(s, bNewLine) {
if (s == null || s.length <= 0) return "";
var l = s.length, out = "";
for (var i = 0; i < l; i++) {
var c = s.charAt(i);
switch (c) {
case '<': out += "&lt;"; break;
case '>': out += "&gt;"; break;
case '&': out += "&"; break;
case '"': out += "&quot;"; break;
case '\'': out += "&#39;"; break;
case '\r':
if (i < l - 1 && s.charAt(i + 1) == '\n')
break;
case '\n':
if (bNewLine) {
out += "&#" + s.charCodeAt(i) + ";";
break;
}
default:
out += c; break;
}
}
return out;
}
this.trim = function(s, ws) {
if (s == null) return null;
var x, y, l = s.length;
if (ws == null) ws = " \t\r\n";
for (x = 0; x < l; x++)
if (ws.indexOf(s.charAt(x)) < 0)
break;
for (y = l - 1; y > 0; y--)
if (ws.indexOf(s.charAt(y)) < 0)
break;
return x <= y ? s.substring(x, y + 1) : null;
}
this.checkCompiler = function(page) {
if (typeof(page) == "undefined" || page == null ||
typeof(page.write) != "function" ||
typeof(page.clear) != "function" ||
typeof(page.isClosed) != "function" ||
typeof(page.close) != "function" ||
typeof(page.resume) != "function" ||
typeof(page.procDirective) != "function")
return false;
else
return true;
}
}
var JsspCore = new __unnamed_function();
function JsspC() {
this.fileName = null;
this.jsspText = null;
this.jsFromJsspText = null;
this.textFromJs = null;
this.pageInfo = null;
this.headers = null;
this.closed = false;
this.getPageInfo = function(name) {
if (this.pageInfo == null) return null;
return this.pageInfo[name.toUpperCase()];
}
this.addPageInfo = function(name, value) {
if (this.pageInfo == null) this.pageInfo = new Array();
this.pageInfo[name.toUpperCase()] = value;
}
this.removePageInfo = function(name) {
if (this.pageInfo == null) return null;
delete this.pageInfo[name.toUpperCase()];
}
this.getHeader = function(name) {
if (this.headers == null) return null;
return this.headers[name.toUpperCase()];
}
this.addHeader = function(name, value) {
if (this.headers == null) this.headers = new Array();
this.headers[name.toUpperCase()] = value;
}
this.removeHeader = function(name) {
if (this.headers == null) return null;
delete this.headers[name.toUpperCase()];
}
this.write = function(s) {
if (!this.closed) this.textFromJs += s;
}
this.clear = function(s) {
if (!this.closed) this.textFromJs = "";
}
this.isClosed = function() { return this.closed; }
this.close = function() { this.closed = true; }
this.resume = function() { this.closed = false; }
this.init = function() {
this.jsspText = null;
this.jsFromJsspText = "";
this.textFromJs = "";
this.pageInfo = null;
this.headers = null;
this.addPageInfo("contentType", "text/html; charset=iso-8859-1");
this.addPageInfo("errorPage", null);
this.addPageInfo("isErrorPage", false);
}
this.page = function(nv) {
for (var i in nv)
this.addPageInfo(i, nv[i]);
return false;
}
this.include = function(nv) {
var fileName = nv["file"];
if (fileName == null)
throw "can't open file: " + fileName;
var s = Jsx.readFile(fileName);
if (s == null || s.length <= 0)
return false;
else {
var bEnd = JsspCore.icompile(this, s);
return bEnd;
}
}
this.forward = function(nv) {
var fileName = nv["file"];
if (fileName == null)
throw "can't open file: " + fileName;
this.jsFromJsspText += "  if (!page.isClosed()) page.clear();\n";
this.compileFile(fileName, true);
this.jsFromJsspText += "  if (!page.isClosed()) page.close();\n";
return true;
}
this.procDirective = function(name, nv) {
var r = false;
switch (name.toLowerCase()) {
case "page": r = this.page(nv); break;
case "include": r = this.include(nv); break;
case "forward": r = this.forward(nv); break;
default: throw new JsspCError(this.fileName, this.jsspText, 0,
"unknown tag: " + name);
}
return r;
}
this.compileString = function(fileName, jsspText, bNoInit) {
if (bNoInit) {
JsspCore.compile(this, jsspText);
return null;
}
else {
this.init();
JsspCore.compile(this, jsspText);
var page = this;
eval(page.jsFromJsspText);
var out = "";
if (this.getPageInfo("contentType") != null)
out += "Content-Type: " + this.getPageInfo("contentType") +
"\r\n";
for (var i in this.headers) {
if (this.headers[i] != null)
out += i + ": " + this.headers[i] + "\r\n";
}
out += "\r\n";
out += this.textFromJs;
return out;
}
}
this.compileFile = function(fileName, bNoInit) {
if (!bNoInit)
this.fileName = fileName;
else
this.fileName += "->" + fileName;
this.jsspText = Jsx.readFile(fileName);
return this.compileString(fileName, this.jsspText, bNoInit);
}
this.usage = function(progName) {
var pn;
if (progName == null) progName = "jsspc.jsx";
if ((pn = progName.lastIndexOf("/")) ||
(pn = progName.lastIndexOf("\\")))
pn++;
else
pn = progName;
Jsx.print(
"`jsspc' is a JSSP (JavaScript Server Page) compiler.\n" +
"\n" +
"Usage: " + progName + "[-h] jssp-file\n" +
"\n" +
"Options:\n" +
" -h:                   show help screen and exit\n" +
"\n" +
"(C)opyright 2002 Proudhon, all rights reserved.\n");
}
this.main = function(args) {
var withHttp = false;
var jsspFile = null;
for (var i = 0; i < args.length; i++) {
var c = args[i].charAt(0);
if (c != '-')
jsspFile = args[i++];
else {
var ci = i;
for (var j = 1; i == ci && j < args[i].length; j++) {
switch (args[i].charAt(j)) {
case 'h':
usage(Jsx.scriptName);
return 1;
default:
Jsx.print("unknown options: -" + args[i].charAt(j) +
"\n");
usage(Jsx.scriptName);
return 1;
}
}
}
}
if (jsspFile == null) {
this.usage(Jsx.scriptName);
return 1;
}
var jsspc = new JsspC();
try {
var s = jsspc.compileFile(jsspFile);
Jsx.print(s);
}
catch (e) {
if (e instanceof JsspCError)
Jsx.print("error handling required: " + e.toString() +
"\n");
else
Jsx.print("error handling required: " + Jsx.exmsg(e) +
"\n");
}
return 0;
}
}
if (typeof(Jsx) != "undefined") {
var jc = new JsspC();
jc.main(Jsx.arguments);
}
}
