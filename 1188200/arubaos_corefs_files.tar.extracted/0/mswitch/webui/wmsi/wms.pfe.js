var PFP_SUPPORT_NOT = false;
function PfpError(buffer, ix, reason) {
this.line = null;
this.lineNo = 0;
this.columnNo = 0;
this.reason = reason;
this.toString = function() {
var prefix, out;
prefix = this.lineNo + ":" + this.columnNo + ": ";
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
function PfpTypes() {
this.tokenTypes = new Array();
this.tokenNames = new Array();
this.ERROR = -1;
var ix = 0;
this.NO_MORE_TOKEN = ix++;
this.LPAREN = ix++;
this.RPAREN = ix++;
this.TYPE = ix++;
this.DIR = ix++;
this.BSS = ix++;
this.STA = ix++;
this.DA = ix++;
this.SA = ix++;
this.WEP = ix++;
this.RETRY = ix++;
this.EQ = ix++;
this.NQ = ix++;
this.AND = ix++;
this.OR = ix++;
this.NOT = ix++;
this.BEACON = ix++;
this.RTS = ix++;
this.CTS = ix++;
this.DATA = ix++;
this.CTRL = ix++;
this.MGMT = ix++;
this.ACK = ix++;
this.ALL = ix++;
this.TODS = ix++;
this.FROMDS = ix++;
this.MAC = ix++;
this.BIT = ix++;
this.YES = ix++;
this.NO = ix++;
this.tokenTypes[this.LPAREN] = "\\(";
this.tokenTypes[this.RPAREN] = "\\)";
this.tokenTypes[this.TYPE] = "type";
this.tokenTypes[this.DIR] = "dir";
this.tokenTypes[this.BSS] = "bss";
this.tokenTypes[this.STA] = "sta";
this.tokenTypes[this.DA] = "da";
this.tokenTypes[this.SA] = "sa";
this.tokenTypes[this.WEP] = "wep";
this.tokenTypes[this.RETRY] = "retry";
this.tokenTypes[this.EQ] = "(eq|==|=)";
this.tokenTypes[this.NQ] = "(nq|!=)";
this.tokenTypes[this.AND] = "(and)|(&&)";
this.tokenTypes[this.OR] = "(or)|(\\|\\|)";
this.tokenTypes[this.NOT] = "(not)|(~)|(!)";
this.tokenTypes[this.BEACON] = "beacon";
this.tokenTypes[this.RTS] = "rts";
this.tokenTypes[this.CTS] = "cts";
this.tokenTypes[this.DATA] = "data";
this.tokenTypes[this.CTRL] = "ctrl";
this.tokenTypes[this.MGMT] = "mgmt";
this.tokenTypes[this.ACK] = "ack";
this.tokenTypes[this.ALL] = "all";
this.tokenTypes[this.TODS] = "tods";
this.tokenTypes[this.FROMDS] = "fromds";
this.tokenTypes[this.MAC] = "(0[xX])?((([0-9A-Fa-f][0-9A-Fa-f][:-]){5}[0-9A-Fa-f][0-9A-Fa-f])|(([0-9A-Fa-f][0-9A-Fa-f]){5}[0-9A-Fa-f][0-9A-Fa-f]))";
this.tokenTypes[this.BIT] = "[01]";
this.tokenNames[this.TYPE] = "Packet Type";
this.tokenNames[this.DIR] = "Direction";
this.tokenNames[this.BSS] = "BSSID";
this.tokenNames[this.STA] = "STA";
this.tokenNames[this.DA] = "Destination MAC";
this.tokenNames[this.SA] = "Source MAC";
this.tokenNames[this.WEP] = "WEP";
this.tokenNames[this.RETRY] = "Retry";
this.tokenNames[this.EQ] = "IS";
this.tokenNames[this.NQ] = "IS NOT";
this.tokenNames[this.AND] = "and";
this.tokenNames[this.OR] = "or";
this.tokenNames[this.NOT] = "not";
this.tokenNames[this.BEACON] = "BEACON";
this.tokenNames[this.RTS] = "RTS";
this.tokenNames[this.CTS] = "CTS";
this.tokenNames[this.DATA] = "Data";
this.tokenNames[this.CTRL] = "Control";
this.tokenNames[this.MGMT] = "Management";
this.tokenNames[this.ACK] = "ACK";
this.tokenNames[this.ALL] = "All";
this.tokenNames[this.TODS] = "To-DS";
this.tokenNames[this.FROMDS] = "From-DS";
this.tokenNames[this.YES] = "Yes";
this.tokenNames[this.NO] = "No";
}
var PfpTypes = new PfpTypes();
function Pfp(spec) {
this.spec = spec;
this.specLen = (spec != null ? spec.length : 0);
this.ix = 0;
this.len = 0;
this.t = -1;
this.token = null;
this.next = function() {
for ( ; this.ix < this.specLen; this.ix++) {
var c = this.spec.charAt(this.ix);
if (" \t\r\n".indexOf(c) < 0) {
break;
}
}
if (this.ix >= this.specLen) {
return this.t = this.NO_MORE_TOKEN;
}
for (var i = 0; i < PfpTypes.tokenTypes.length; i++) {
var re = PfpTypes.tokenTypes[i];
if (re == null || re.length <= 0) continue;
re = new RegExp(re, "");
var r;
if ((r = re.exec(this.spec.substr(this.ix))) != null &&
r.index == 0) {
if (typeof(r.lastIndex) != "undefined") {
this.ix += r.lastIndex;
}
else {
this.ix += r[0].length;
}
this.token = r[0];
return this.t = i;
}
}
throw new PfpError(this.spec, this.ix, "unknown token");
return this.t = this.ERROR;
}
this.parseTerm = function() {
var out = "";
var t;
switch ((t = this.next())) {
case PfpTypes.TYPE: case PfpTypes.DIR: case PfpTypes.STA:
case PfpTypes.BSS: case PfpTypes.DA: case PfpTypes.SA:
case PfpTypes.WEP: case PfpTypes.RETRY:
break;
default:
return "";
}
var ts = this.token;
var eq = PfpTypes.tokenNames[PfpTypes.EQ];
var tt = this.next();
switch (tt) {
case PfpTypes.EQ: eq = PfpTypes.tokenNames[PfpTypes.EQ]; break;
case PfpTypes.NQ: eq = PfpTypes.tokenNames[PfpTypes.NQ]; break;
default:
throw new PfpError(
this.spec, this.ix - this.token.length,
"expected == or !=");
break;
}
tt = this.next();
var tts = this.token;
switch (t) {
case PfpTypes.TYPE:
switch (tt) {
case PfpTypes.BEACON: case PfpTypes.RTS: case PfpTypes.CTS:
case PfpTypes.DATA: case PfpTypes.CTRL: case PfpTypes.MGMT:
case PfpTypes.ACK: case PfpTypes.ALL:
tts = PfpTypes.tokenNames[tt];
break;
default:
throw new PfpError(
this.spec, this.ix - this.token.length,
"unexpected token");
break;
}
break;
case PfpTypes.DIR:
switch (tt) {
case PfpTypes.TODS: case PfpTypes.FROMDS:
tts = PfpTypes.tokenNames[tt];
break;
default:
throw new PfpError(
this.spec, this.ix - this.token.length,
"unexpected token");
break;
}
break;
case PfpTypes.STA: case PfpTypes.BSS: case PfpTypes.DA:
case PfpTypes.SA:
switch (tt) {
case PfpTypes.MAC:
break;
default:
throw new PfpError(
this.spec, this.ix - this.token.length,
"unexpected token");
break;
}
break;
case PfpTypes.WEP: case PfpTypes.RETRY:
switch (tt) {
case PfpTypes.BIT:
with (PfpTypes) {
tt = this.token == "1" ? YES : NO;
tts = tokenNames[tt];
}
break;
default:
throw new PfpError(
this.spec, this.ix - this.token.length,
"unexpected token");
break;
}
break;
default:
throw new PfpError(
this.spec, this.ix - this.token.length,
"unexpected token");
break;
}
out = "AddPatternI('" + eq + "', '" +
PfpTypes.tokenNames[t] + "', null, '" +
tts + "');\n";
return out;
}
this.parseParen = function() {
var t = this.next();
if (t == PfpTypes.LPAREN) {
var v = this.parseOr();
if ((t = this.next()) != PfpTypes.RPAREN) {
throw new PfpError(
this.spec, this.ix - this.token.length,
"missing )");
}
return v;
}
else if (t == PfpTypes.NO_MORE_TOKEN) {
throw new PfpError(
this.spec, this.ix,
"unexpected end of string");
}
else if (t == PfpTypes.RPAREN) {
throw new PfpError(
this.spec, this.ix - this.token.length,
"unexpected )");
}
else {
this.ix -= this.token.length;
return this.parseTerm();
}
}
this.parseNot = function() {
if (!PFP_SUPPORT_NOT)
return this.parseParen();
var t;
if ((t = this.next()) == PfpTypes.NOT) {
return "BeginAndOrNot('not');\n" +
this.parseParen() +
"EndAndOrNot();\n";
}
else {
this.ix -= this.token.length;
return this.parseParen();
}
}
this.parseAnd = function() {
var l = null, r = null, t;
l = this.parseNot();
while (true) {
if ((t = this.next()) == PfpTypes.AND) {
r = this.parseNot();
l = "BeginAndOrNot('and');\n" +
l + r +
"EndAndOrNot();\n";
}
else {
this.ix -= this.token.length;
return l;
}
}
}
this.parseOr = function() {
var l = null, r = null, t;
l = this.parseAnd();
while (true) {
if ((t = this.next()) == PfpTypes.OR) {
r = this.parseAnd();
l = "BeginAndOrNot('or');\n" +
l + r +
"EndAndOrNot();\n";
}
else {
this.ix -= this.token.length;
return l;
}
}
}
this.parse = function() {
var out = "with (Pfe) {\n" +
"BeginCondition('pfe-tree');\n" +
this.parseOr() +
"EndCondition();\n" +
"}\n";
return out;
}
}
this.pfpTest = function(spec) {
var pfp = new Pfp(spec);
var t;
while ((t = pfp.next()) != PfpTypes.NO_MORE_TOKEN && t != PfpTypes.ERROR) {
Jsx.println(pfp.token);
}
pfp.ix = 0;
try { Jsx.println(pfp.parse()); }
catch (e) { Jsx.println(e.toString()); }
}
function PfePopupMenuIE(pfe) {
this.popupId = "pfe-popup-menu";
this.pfe = pfe;
this.callerObj = null;
this.callerOnClick = null;
this.onClick = function(id) {
var me = Pfe.popup;
if (me.callerOnClick == null) return;
me.callerOnClick(me.callerObj, id);
}
this.getPopup = function() {
var popup = document.getElementById(this.popupId);
popup.addEventListener("OnClick", this.onClick);
return popup;
}
this.Popup = function(baseObj, callerObj, callerOnClick, bDown) {
this.callerObj = callerObj;
this.callerOnClick = callerOnClick;
var p = this.getPopup();
var c = JsxwStdLib.getAbsPos(baseObj);
c.x -= document.body.scrollLeft;
c.y -= document.body.scrollTop;
p.Popup(c.x, c.y + baseObj.offsetHeight - 1);
}
this.RemoveAllItems = function() {
var p = this.getPopup();
p.RemoveAllItems();
}
this.AddItem = function(id, label, value, parentId) {
var p = this.getPopup();
p.AddItem(id, label, value, parentId);
}
this.AddItemII = function(id, label, parentId) {
var value = id;
var p = this.getPopup();
p.AddItem(id, label, value, parentId);
}
this.AddItemIII = function(id, parentId) {
var label = id;
var value = id;
var p = this.getPopup();
p.AddItem(id, label, value, parentId);
}
this.generatePopupMenu = function() {
var cab = "/clilib/ikcntrls.cab";
return "<OBJECT id='" + this.popupId + "'" +
" classid='clsid:F5131C24-E56D-11CF-B78A-444553540000'" +
" codebase='" + cab + "'" +
" style='display: none'></OBJECT>";
}
}
function PfePopupMenuGecko(pfe) {
this.popupId = "pfe-popup-menu";
this.pfe = pfe;
this.callerObj = null;
this.callerOnClick = null;
this.content = "";
this.onClick = function(id) {
var me = Pfe.popup;
var p = me.getPopup();
p.style.display = "none";
document.body.removeEventListener("click", this.bodyOnClick, true);
if (me.callerOnClick == null) return;
me.callerOnClick(me.callerObj, id);
}
this.getPopup = function() {
return document.getElementById(this.popupId);
}
this.bodyOnClick = function(e) {
var c;
c = JsxwStdLib.getAbsPos(e.target);
c.x = e.clientX;
c.y = e.clientY;
var p = Pfe.popup.getPopup();
var pc = JsxwStdLib.getAbsPos(p);
if (c.x < pc.x || c.x >= pc.x + p.offsetWidth ||
c.y < pc.y || c.y >= pc.y + p.offsetHeight) {
if (p.style.display != "none") {
p.style.display = "none";
}
document.body.removeEventListener("click", this.bodyOnClick, true);
}
}
this.Popup = function(baseObj, callerObj, callerOnClick, bDown) {
this.callerObj = callerObj;
this.callerOnClick = callerOnClick;
var p = this.getPopup();
var c = JsxwStdLib.getAbsPos(baseObj);
p.innerHTML = this.content;
p.style.display = "";
p.style.left = c.x;
if (bDown) {
p.style.top = c.y + baseObj.offsetHeight - 1;
}
else {
p.style.top = c.y - p.offsetHeight;
}
document.body.addEventListener("click", this.bodyOnClick, true);
}
this.RemoveAllItems = function() {
var p = this.getPopup();
this.content = "";
p.innerHTML = this.content;
}
this.AddItem = function(id, label, value, parentId) {
this.content += "<A class='pfe-popup-link' href=\"javascript:void(" +
"Pfe.popup.onClick('" + id + "'))\">" + label + "</A><BR>";
}
this.AddItemII = function(id, label, parentId) {
this.content += "<A class='pfe-popup-link' href=\"javascript:void(" +
"Pfe.popup.onClick('" + id + "'))\">" + label + "</A><BR>";
}
this.AddItemIII = function(id, parentId) {
this.content += "<A class='pfe-popup-link' href=\"javascript:void(" +
"Pfe.popup.onClick('" + id + "'))\">" + id + "</A><BR>";
}
this.generatePopupMenu = function() {
var s = "<DIV id='" + this.popupId + "' class='pfe-popup' " +
"style='position: absolute; display: none;'></DIV>";
return s;
}
}
function PfeButtonControl(pfe, context) {
this.pfe = pfe;
this.context = context;
this.listeners = null;
this.buttonOnOver = function(o) {
if (o.className == "pfe-button-disabled") return;
o.className = "pfe-button-hover";
}
this.buttonOnOut = function(o) {
if (o.className == "pfe-button-disabled") return;
o.className = "pfe-button-normal";
}
this.buttonOnDown = function(o) {
if (o.className == "pfe-button-disabled") return;
o.className = "pfe-button-down";
}
this.buttonOnUp = function(o) {
if (o.className == "pfe-button-disabled") return;
o.className = "pfe-button-hover";
}
this.buttonOnClick = function(o) {
if (o.className == "pfe-button-disabled") return;
var x = this.pfe.getTreeViewSelected();
switch (o.getAttribute("j_name")) {
case "Add": this.pfe.ishowAddMenu(o, x); break;
case "Convert": this.pfe.ishowConvertMenu(o, x); break;
case "Duplicate": this.pfe.cmdDuplicate(x); break;
case "Delete": this.pfe.cmdDelete(x); break;
case "Target": this.pfe.ishowTargetMenu(o, x, false); break;
case "MoveUp": this.pfe.cmdMoveUp(x); break;
case "MoveDown": this.pfe.cmdMoveDown(x); break;
case "LevelUp": this.pfe.cmdLevelUp(x); break;
case "LevelDown": this.pfe.cmdLevelDown(x); break;
case "Save": this.pfe.cmdSave(x); break;
case "Cancel": this.pfe.cmdCancel(x); break;
case "ToggleEditMode":
this.pfe.toggleEditMode(this.pfe.getContainer()); break;
}
}
this.AddButton = function(name, text, onclick, bDisabled) {
var cls = bDisabled ? "class='pfe-button-disabled'" :
"class='pfe-button-normal'";
if (onclick == null)
onclick = this.context + ".buttonOnClick(this)";
else
onclick = JsspCore.sgmlEsc(onclick);
var s =
"<SPAN j_name='" + name + "' " + cls +
" onMouseOver='" + this.context + ".buttonOnOver(this)'" +
" onMouseOut='" + this.context + ".buttonOnOut(this)'" +
" onMouseDown='" + this.context + ".buttonOnDown(this)'" +
" onMouseUp='" + this.context + ".buttonOnUp(this)'" +
" onClick='" + onclick + "'>" +
text +
"</SPAN>";
return s;
}
this.itemOnOver = function(o) {
if (o.className == "pfe-item-disabled" ||
o.className == "pfe-item-in-edit") return;
o.className = "pfe-item-hover";
}
this.itemOnOut = function(o) {
if (o.className == "pfe-item-disabled" ||
o.className == "pfe-item-in-edit") return;
o.className = "pfe-item-normal";
}
this.itemOnDown = function(o) {
if (o.className == "pfe-item-disabled" ||
o.className == "pfe-item-in-edit") return;
o.className = "pfe-item-down";
}
this.itemOnUp = function(o) {
if (o.className == "pfe-item-disabled" ||
o.className == "pfe-item-in-edit") return;
o.className = "pfe-item-hover";
}
this.itemOnClick = function(o) {
alert(o.getAttribute("j_name"));
}
this.AddItem = function(name, value, text, onclick, bDisplay) {
name = JsspCore.sgmlEsc(name);
value = JsspCore.sgmlEsc(value);
text = JsspCore.sgmlEsc(text);
var cls = "class=pfe-item-normal";
if (onclick == null)
onclick = this.context + ".itemOnClick(this)";
else
onclick = JsspCore.sgmlEsc(onclick);
bDisplay = (bDisplay == null || bDisplay == true) ? "" :
" style='display: none'";
var s =
"<SPAN j_name='" + name + "' j_value='" + value + "' " +
cls + bDisplay +
" onMouseOver='" + this.context + ".itemOnOver(this)'" +
" onMouseOut='" + this.context + ".itemOnOut(this)'" +
" onMouseDown='" + this.context + ".itemOnDown(this)'" +
" onMouseUp='" + this.context + ".itemOnUp(this)'" +
" onClick='" + onclick + "'>" +
text +
"</SPAN>";
return s;
}
}
function PfeNodeStatus(x) {
this.bAdd = false;
this.bConvert = false;
this.bDelete = false;
this.bMoveUp = false;
this.bMoveDown = false;
this.bLevelUp = false;
this.bLevelDown = false;
this.bTarget = false;
if (x == null) return;
var me = JsxwTreeView.iget(x);
if (me == null) return;
var prnt = JsxwTreeView.iparent(me);
if (prnt == null) return;
var prntPrnt = JsxwTreeView.iparent(prnt);
var nxt = JsxwTreeView.inext(me);
var nSiblings = 0;
var nNodeSiblings = 0;
for (var i = JsxwTreeView.ifirstChild(prnt); i != null;
i = JsxwTreeView.inext(i)) {
nSiblings++;
if (i != me && (i.getAttribute("j_name") == "and" || i.getAttribute("j_name") == "or"))
nNodeSiblings++;
}
this.bAdd = prnt.getAttribute("j_type") != "tree" && prnt.getAttribute("j_name") != "not";
this.bConvert = true;
if (prnt.getAttribute("j_type") != "tree" && (prnt.getAttribute("j_name") == "not" || nSiblings <= 2))
this.bDelete = false;
else
this.bDelete = true;
this.bMoveUp = JsxwTreeView.iprev(me) != null;
this.bMoveDown = JsxwTreeView.inext(me) != null;
if (prnt.getAttribute("j_type") == "tree" || (prntPrnt && prntPrnt.getAttribute("j_type") == "tree") ||
prnt.getAttribute("j_name") == "not" || (prntPrnt && prntPrnt.getAttribute("j_name") == "not") ||
nSiblings <= 2)
this.bLevelUp = false;
else
this.bLevelUp = true;
if (prnt.getAttribute("j_type") == "tree" || prnt.getAttribute("j_name") == "not" || nSiblings <= 2 ||
nNodeSiblings <= 0)
this.bLevelDown = false;
else
this.bLevelDown = true;
if (me.getAttribute("j_name") == "and" || me.getAttribute("j_name") == "or" || me.getAttribute("j_name") == "not" ||
me.getAttribute("j_name") == "always")
this.bTarget = false;
else
this.bTarget = true;
}
function PfeTreeViewListener(pfe) {
this.pfe = pfe;
this.onClick = function(tree, me, name, isNode, isPin, isImg) {
if (!isImg) return;
var img = this.pfe.getTreeViewNodeImage(me);
var e = this.pfe.getNodeElements(me);
if (JsxwUserAgent.isGecko()) {
if (img.previousSibling != null)
img = img.previousSibling;
}
this.pfe.ishowOpcodeMenu(img, e["opcode"]);
}
this.onDblClick = function(tree, me, name, isNode, isPin, isImg) { }
this.onExpand = function(tree, me, name) { }
this.onCollapse = function(tree, me, name) { }
this.onSelect = function(tree, me, isNode, bSelect) {
this.pfe.updateButtons(bSelect ? me : null);
}
}
function Pfe() {
this.popup = new PfePopupMenuGecko(this);
this.bc = new PfeButtonControl(this, "Pfe.bc");
this.tvl = new PfeTreeViewListener(this);
this.getContainer = function() {
return document.getElementById("pfe");
}
this.getTreeViewOrSpecContainer = function() {
var pfe = this.getContainer();
return pfe.rows[0].cells[0];
}
this.getTreeView = function() {
var x = this.getTreeViewOrSpecContainer();
if (x.firstChild.nodeName == "TEXTAREA")
return x.firstChild;
else
return x.firstChild.firstChild;
}
this.getTreeViewNodeImage = function(x) {
return x.rows[0].cells[0].lastChild;
}
this.getTreeViewSelected = function() {
var x = this.getTreeView();
return JsxwTreeView.getSelected(x);
}
this.getSpecEdit = function() {
var x = this.getTreeViewOrSpecContainer();
return x.firstChild;
}
this.getButtons = function() {
var pfe = this.getContainer();
var r = new Array();
for (var i = pfe.rows[1].cells[0].firstChild.firstChild; i != null;
i = i.nextSibling) {
if (!i.getAttribute || typeof(i.getAttribute("j_name")) != "string") continue;
r[i.getAttribute("j_name")] = i;
}
return r;
}
this.getNodeElementContainer = function(tvNode) {
return tvNode.rows[0].cells[2];
}
this.getNodeElements = function(tvNode) {
var x = this.getNodeElementContainer(tvNode);
var r = new Array();
for (var i = x.firstChild.firstChild; i != null;
i = i.nextSibling) {
var j_name = i.getAttribute("j_name");
if (typeof(j_name) != "string") continue;
r[j_name] = i;
}
return r;
}
this.updateButtons = function(x) {
function iset(btns, n, b) {
var x = btns[n];
if (x == null) return;
x.className = b ? "pfe-button-normal" : "pfe-button-disabled";
}
stat = new PfeNodeStatus(x);
btns = this.getButtons();
iset(btns, "Add", stat.bAdd);
iset(btns, "Convert", stat.bConvert);
iset(btns, "Duplicate", stat.bAdd);
iset(btns, "Delete", stat.bDelete);
iset(btns, "Target", stat.bTarget);
iset(btns, "MoveUp", stat.bMoveUp);
iset(btns, "MoveDown", stat.bMoveDown);
iset(btns, "LevelUp", stat.bLevelUp);
iset(btns, "LevelDown", stat.bLevelDown);
}
this.ishowOpcodeMenu = function(baseObj, crntObj) {
if (crntObj.getAttribute("j_name") != "opcode") return;
var stat = new PfeNodeStatus(crntObj);
this.popup.RemoveAllItems();
if (stat.bAdd) {
if (JsxwUserAgent.isIE()) {
this.popup.AddItemIII("Add", "");
this.popup.AddItemII("add and", PfpTypes.tokenNames[PfpTypes.AND], "Add");
this.popup.AddItemII("add or", PfpTypes.tokenNames[PfpTypes.OR], "Add");
if (PFP_SUPPORT_NOT)
this.popup.AddItemII("add not", PfpTypes.tokenNames[PfpTypes.NOT], "Add");
this.popup.AddItemII("add ==", PfpTypes.tokenNames[PfpTypes.EQ], "Add");
this.popup.AddItemII("add !=", PfpTypes.tokenNames[PfpTypes.NQ], "Add");
}
else {
this.popup.AddItemII("add and", "Add " + PfpTypes.tokenNames[PfpTypes.AND], "");
this.popup.AddItemII("add or", "Add " + PfpTypes.tokenNames[PfpTypes.OR], "");
if (PFP_SUPPORT_NOT)
this.popup.AddItemII("add not", "Add " + PfpTypes.tokenNames[PfpTypes.NOT], "");
this.popup.AddItemII("add ==", "Add " + PfpTypes.tokenNames[PfpTypes.EQ], "");
this.popup.AddItemII("add !=", "Add " + PfpTypes.tokenNames[PfpTypes.NQ], "");
}
}
if (stat.bConvert) {
if (JsxwUserAgent.isIE()) {
this.popup.AddItemIII("Convert", "");
this.popup.AddItemII("convert and", PfpTypes.tokenNames[PfpTypes.AND], "Convert");
this.popup.AddItemII("convert or", PfpTypes.tokenNames[PfpTypes.OR], "Convert");
if (PFP_SUPPORT_NOT)
this.popup.AddItemII("convert not", PfpTypes.tokenNames[PfpTypes.NOT], "Convert");
this.popup.AddItemII("convert ==", PfpTypes.tokenNames[PfpTypes.EQ], "Convert");
this.popup.AddItemII("convert !=", PfpTypes.tokenNames[PfpTypes.NQ], "Convert");
}
else {
this.popup.AddItemII("convert and", "Convert to " + PfpTypes.tokenNames[PfpTypes.AND], "");
this.popup.AddItemII("convert or", "Convert to " + PfpTypes.tokenNames[PfpTypes.OR], "");
if (PFP_SUPPORT_NOT)
this.popup.AddItemII("convert not", "Convert to " + PfpTypes.tokenNames[PfpTypes.NOT], "");
this.popup.AddItemII("convert ==", "Convert to " + PfpTypes.tokenNames[PfpTypes.EQ], "");
this.popup.AddItemII("convert !=", "Convert to " + PfpTypes.tokenNames[PfpTypes.NQ], "");
}
}
if (stat.bAdd)
this.popup.AddItemII("duplicate", "Duplicate", "");
if (stat.bDelete)
this.popup.AddItemII("delete", "Delete", "");
if (stat.bMoveUp)
this.popup.AddItemII("move_up", "Move Up", "");
if (stat.bMoveDown)
this.popup.AddItemII("move_down", "Move Down", "");
if (stat.bLevelUp)
this.popup.AddItemII("level_up", "Level Up", "");
if (stat.bLevelDown)
this.popup.AddItemII("level_down", "Level Down", "");
this.popup.Popup(baseObj, crntObj, this.menuOnClick, true);
}
this.ishowTargetMenu = function(baseObj, crntObj, bDown) {
var stat = new PfeNodeStatus(crntObj);
if (!stat.bTarget) return;
this.popup.RemoveAllItems();
this.popup.AddItemII("target type", PfpTypes.tokenNames[PfpTypes.TYPE], "");
this.popup.AddItemII("target dir", PfpTypes.tokenNames[PfpTypes.DIR], "");
this.popup.AddItemII("target sta", PfpTypes.tokenNames[PfpTypes.STA], "");
this.popup.AddItemII("target bss", PfpTypes.tokenNames[PfpTypes.BSS], "");
this.popup.AddItemII("target da", PfpTypes.tokenNames[PfpTypes.DA], "");
this.popup.AddItemII("target sa", PfpTypes.tokenNames[PfpTypes.SA], "");
this.popup.AddItemII("target wep", PfpTypes.tokenNames[PfpTypes.WEP], "");
this.popup.AddItemII("target retry", PfpTypes.tokenNames[PfpTypes.RETRY], "");
this.popup.Popup(baseObj, crntObj, this.menuOnClick, bDown);
}
this.ishowAddMenu = function(baseObj, crntObj) {
var stat = new PfeNodeStatus(crntObj);
if (!stat.bAdd) return;
this.popup.RemoveAllItems();
this.popup.AddItemII("add and", PfpTypes.tokenNames[PfpTypes.AND], "");
this.popup.AddItemII("add or", PfpTypes.tokenNames[PfpTypes.OR], "");
if (PFP_SUPPORT_NOT)
this.popup.AddItemII("add not", PfpTypes.tokenNames[PfpTypes.NOT], "");
this.popup.AddItemII("add ==", PfpTypes.tokenNames[PfpTypes.EQ], "");
this.popup.AddItemII("add !=", PfpTypes.tokenNames[PfpTypes.NQ], "");
this.popup.Popup(baseObj, crntObj, this.menuOnClick, false);
}
this.ishowConvertMenu = function(baseObj, crntObj) {
var stat = new PfeNodeStatus(crntObj);
if (!stat.bConvert) return;
this.popup.RemoveAllItems();
this.popup.AddItemII("convert and", PfpTypes.tokenNames[PfpTypes.AND], "");
this.popup.AddItemII("convert or", PfpTypes.tokenNames[PfpTypes.OR], "");
if (PFP_SUPPORT_NOT)
this.popup.AddItemII("convert not", PfpTypes.tokenNames[PfpTypes.NOT], "");
this.popup.AddItemII("convert ==", PfpTypes.tokenNames[PfpTypes.EQ], "");
this.popup.AddItemII("convert !=", PfpTypes.tokenNames[PfpTypes.NQ], "");
this.popup.Popup(baseObj, crntObj, this.menuOnClick, false);
}
this.ishowPatternMenu = function(baseObj, crntObj) {
this.popup.RemoveAllItems();
var x = this.getNodeElements(JsxwTreeView.iget(baseObj));
switch (x["target"].getAttribute("j_value")) {
case PfpTypes.tokenNames[PfpTypes.TYPE]:
with (PfpTypes) {
this.popup.AddItemII("pattern " + tokenNames[BEACON],
tokenNames[BEACON], "");
this.popup.AddItemII("pattern " + tokenNames[RTS],
tokenNames[RTS], "");
this.popup.AddItemII("pattern " + tokenNames[CTS],
tokenNames[CTS], "");
this.popup.AddItemII("pattern " + tokenNames[DATA],
tokenNames[DATA], "");
this.popup.AddItemII("pattern " + tokenNames[CTRL],
tokenNames[CTRL], "");
this.popup.AddItemII("pattern " + tokenNames[MGMT],
tokenNames[MGMT], "");
this.popup.AddItemII("pattern " + tokenNames[ACK],
tokenNames[ACK], "");
this.popup.AddItemII("pattern " + tokenNames[ALL],
tokenNames[ALL], "");
}
break;
case PfpTypes.tokenNames[PfpTypes.DIR]:
with (PfpTypes) {
this.popup.AddItemII("pattern " + tokenNames[TODS],
tokenNames[TODS], "");
this.popup.AddItemII("pattern " + tokenNames[FROMDS],
tokenNames[FROMDS], "");
}
break;
case PfpTypes.tokenNames[PfpTypes.STA]:
case PfpTypes.tokenNames[PfpTypes.BSS]:
case PfpTypes.tokenNames[PfpTypes.DA]:
case PfpTypes.tokenNames[PfpTypes.SA]:
break;
case PfpTypes.tokenNames[PfpTypes.WEP]:
case PfpTypes.tokenNames[PfpTypes.RETRY]:
with (PfpTypes) {
this.popup.AddItemII("pattern " + tokenNames[YES],
tokenNames[YES], "");
this.popup.AddItemII("pattern " + tokenNames[NO],
tokenNames[NO], "");
}
break;
}
this.popup.Popup(baseObj, crntObj, this.menuOnClick, true);
}
this.onOpcodeClick = function(x) {
this.ishowOpcodeMenu(x, x);
}
this.onTargetClick = function(x) {
this.ishowTargetMenu(x, x, true);
}
this.onPatternEditBlur = function(x) {
var re = new RegExp(PfpTypes.tokenTypes[PfpTypes.MAC], "");
var v = JsspCore.trim(x.value);
var r;
if ((r = re.exec(v)) != null && r[0].length == v.length) {
if (JsxwUserAgent.isIE()) {
x.parentNode.click();
}
else {
this.ionTargetParamOrPatternClick(x.parentNode);
}
}
else {
alert("value should be valid MAC address");
x.focus();
}
}
this.ionTargetParamOrPatternClick = function(x) {
var nl = this.getNodeElements(JsxwTreeView.iget(x));
if (!(nl["target"].getAttribute("j_value") ==
PfpTypes.tokenNames[PfpTypes.BSS] ||
nl["target"].getAttribute("j_value") ==
PfpTypes.tokenNames[PfpTypes.STA] ||
nl["target"].getAttribute("j_value") ==
PfpTypes.tokenNames[PfpTypes.DA] ||
nl["target"].getAttribute("j_value") ==
PfpTypes.tokenNames[PfpTypes.SA])) {
this.ishowPatternMenu(x, x);
}
else {
var xx = null;
for (var i=0; i < x.childNodes.length; i++) {
if (x.childNodes[i].nodeName == "INPUT") {
xx = x.childNodes[i];
break;
}
}
if (xx != null) {
var txt = xx.value;
x.innerHTML = JsspCore.sgmlEsc(txt);
x.setAttribute("j_value", txt);
x.className = "pfe-item-normal";
}
else {
var txt = x.getAttribute("j_value");
var l = txt.length + 1;
var s = "<INPUT type='text' class='pfe-input'" +
" size='" + l + "' " +
" onKeyDown='this.size=this.value.length + 1'" +
" onKeyUp='this.size=this.value.length + 1'" +
" onCut='this.size=this.value.length + 1'" +
" onPaste='this.size=this.value.length + 1'" +
" onBlur='Pfe.onPatternEditBlur(this)'" +
" onClick='event.cancelBubble=true'" +
" value='" + JsspCore.sgmlEsc(txt) + "'" +
">";
x.innerHTML = s;
x.className = "pfe-item-in-edit";
xx = null;
for (var i=0; i < x.childNodes.length; i++) {
if (x.childNodes[i].nodeName == "INPUT") {
xx = x.childNodes[i];
break;
}
}
if (xx != null) {
xx.focus();
xx.select();
}
}
}
}
this.onTargetParamClick = function(x) {
this.ionTargetParamOrPatternClick(x);
}
this.onPatternClick = function(x) {
this.ionTargetParamOrPatternClick(x);
}
this.BeginCondition = function(id) {
return JsxwTreeViewGeneratorII.BeginTree(false, id, id, true);
}
this.EndCondition = function() {
return JsxwTreeViewGeneratorII.EndTree();
}
this.igenOpcode = function(opcode) {
return "<DIV class='pfe-item-row'>" +
this.bc.AddItem("opcode", opcode, opcode,
"Pfe.onOpcodeClick(this)", true) +
"<B>&nbsp;</B></DIV>";
}
this.BeginAndOrNot = function(opcode) {
return JsxwTreeViewGeneratorII.BeginNode(
opcode, this.igenOpcode(opcode), true, true);
}
this.EndAndOrNot = function() {
return JsxwTreeViewGeneratorII.EndNode();
}
this.igenPattern = function(opcode, target, target_param, pattern) {
var bShowTarget = true, bShowTargetParam = false,
bShowPattern = true;
if (opcode != PfpTypes.tokenNames[PfpTypes.EQ] &&
opcode != PfpTypes.tokenNames[PfpTypes.NQ]) {
return "unknown opcode `" + opcode + "'";
}
var s = "<DIV class='pfe-item-row'>" +
this.bc.AddItem("target", target, target,
"Pfe.onTargetClick(this)",
bShowTarget) +
this.bc.AddItem("target_param", target_param,
"[" + target_param + "]",
"Pfe.onTargetParamClick(this)",
bShowTargetParam) +
"<SPAN style='display: " + (bShowTarget ? "inline" : "none") +
"' j_name='target-space'> </SPAN>" +
this.bc.AddItem("opcode", opcode, opcode.toUpperCase(),
"Pfe.onOpcodeClick(this)", true) +
"<SPAN style='display: " + (bShowPattern ? "inline" : "none") +
"' j_name='pattern-space'> </SPAN>" +
this.bc.AddItem("pattern", pattern, "" + pattern +  "",
"Pfe.onPatternClick(this)",
bShowPattern) +
"<B>&nbsp;</B></DIV>";
return s;
}
this.AddPatternI = function(opcode, target, target_param, pattern) {
with (JsxwTreeViewGeneratorII) {
return BeginLeaf(opcode) +
AddText(this.igenPattern(opcode, target, target_param,
pattern)) +
EndLeaf();
}
}
this.AddPatternII = function(opcode, target, target_param) {
with (JsxwTreeViewGeneratorII) {
return BeginLeaf(opcode) +
AddText(this.igenPattern(opcode, target, target_param, "")) +
EndLeaf();
}
}
this.AddPatternIII = function(opcode) {
with (JsxwTreeViewGeneratorII) {
return BeginLeaf(opcode) +
AddText(this.igenPattern(opcode, "version", "", "1.0")) +
EndLeaf();
}
}
this.cmdAdd = function(x, opcode, bForce, opcodeii, target,
target_param, pattern) {
switch (opcode) {
case "and": opcode = PfpTypes.tokenNames[PfpTypes.AND]; break;
case "or": opcode = PfpTypes.tokenNames[PfpTypes.OR]; break;
case "not": opcode = PfpTypes.tokenNames[PfpTypes.NOT]; break;
case "==": opcode = PfpTypes.tokenNames[PfpTypes.EQ]; break;
case "!=": opcode = PfpTypes.tokenNames[PfpTypes.NQ]; break;
}
switch (opcodeii) {
case "and": opcodeii = PfpTypes.tokenNames[PfpTypes.AND]; break;
case "or": opcodeii = PfpTypes.tokenNames[PfpTypes.OR]; break;
case "not": opcodeii = PfpTypes.tokenNames[PfpTypes.NOT]; break;
case "==": opcodeii = PfpTypes.tokenNames[PfpTypes.EQ]; break;
case "!=": opcodeii = PfpTypes.tokenNames[PfpTypes.NQ]; break;
}
if (opcodeii == null) opcodeii = PfpTypes.tokenNames[PfpTypes.EQ];
if (target == null) target = PfpTypes.tokenNames[PfpTypes.TYPE]
if (target_param == null) target_param = "";
if (pattern == null) pattern = PfpTypes.tokenNames[PfpTypes.ALL]
var stat = new PfeNodeStatus(x);
if (!bForce && !stat.bAdd) return;
var me = JsxwTreeView.iget(x);
var prnt = JsxwTreeView.iparent(me);
var nxt = JsxwTreeView.inext(me);
var o = null;
switch (opcode) {
case PfpTypes.tokenNames[PfpTypes.AND]:
case PfpTypes.tokenNames[PfpTypes.OR]:
o = JsxwTreeViewGeneratorII.insertNodeBefore(
prnt, nxt, opcode, this.igenOpcode(opcode));
JsxwTreeViewGeneratorII.appendLeaf(
o, opcodeii, this.igenPattern(opcodeii, target,
target_param, pattern));
JsxwTreeViewGeneratorII.appendLeaf(
o, PfpTypes.tokenNames[PfpTypes.EQ],
this.igenPattern(PfpTypes.tokenNames[PfpTypes.EQ],
PfpTypes.tokenNames[PfpTypes.TYPE],
"",
PfpTypes.tokenNames[PfpTypes.ALL]));
JsxwTreeView.select(JsxwTreeView.igetTree(o), o);
break;
case PfpTypes.tokenNames[PfpTypes.NOT]:
o = JsxwTreeViewGeneratorII.insertNodeBefore(
prnt, nxt, opcode, this.igenOpcode(opcode));
JsxwTreeViewGeneratorII.appendLeaf(
o, opcodeii, this.igenPattern(opcodeii, target,
target_param, pattern));
JsxwTreeView.select(JsxwTreeView.igetTree(o), o);
break;
default:
o = JsxwTreeViewGeneratorII.insertLeafBefore(
prnt, nxt, opcode,
this.igenPattern(opcode, target, target_param, pattern));
JsxwTreeView.select(JsxwTreeView.igetTree(o), o);
break;
}
this.updateButtons(o);
return o;
}
this.cmdConvert = function(x, opcode) {
var stat = new PfeNodeStatus(x);
if (!stat.bConvert) return;
switch (opcode) {
case "and": opcode = PfpTypes.tokenNames[PfpTypes.AND]; break;
case "or": opcode = PfpTypes.tokenNames[PfpTypes.OR]; break;
case "not": opcode = PfpTypes.tokenNames[PfpTypes.NOT]; break;
case "==": opcode = PfpTypes.tokenNames[PfpTypes.EQ]; break;
case "!=": opcode = PfpTypes.tokenNames[PfpTypes.NQ]; break;
}
var me = JsxwTreeView.iget(x);
x = this.getNodeElements(me);
x = x["opcode"];
var cop = x.getAttribute("j_value");
var prnt = JsxwTreeView.iparent(me);
var nxt = JsxwTreeView.inext(me);
var o = null;
if (cop == opcode) return;
me.setAttribute("j_name", opcode);
x.setAttribute("j_value", opcode);
switch (cop) {
case PfpTypes.tokenNames[PfpTypes.AND]:
case PfpTypes.tokenNames[PfpTypes.OR]:
switch (opcode) {
case PfpTypes.tokenNames[PfpTypes.AND]:
case PfpTypes.tokenNames[PfpTypes.OR]:
o = this.getNodeElementContainer(me);
o.innerHTML = this.igenOpcode(opcode);
break;
case PfpTypes.tokenNames[PfpTypes.NOT]:
o = this.getNodeElementContainer(me);
o.innerHTML = this.igenOpcode(opcode);
{
var i, j;
i = JsxwTreeView.ifirstChild(me);
if (i != null)
i = JsxwTreeView.inext(i);
for ( ; i != null; i=j) {
j = JsxwTreeView.inext(i);
JsxwTreeViewGeneratorII.remove(i);
}
}
break;
default:
o = this.cmdAdd(x, opcode, true);
JsxwTreeView.select(JsxwTreeView.igetTree(o), o);
JsxwTreeViewGeneratorII.remove(me);
break;
}
break;
case PfpTypes.tokenNames[PfpTypes.NOT]:
switch (opcode) {
case PfpTypes.tokenNames[PfpTypes.AND]:
case PfpTypes.tokenNames[PfpTypes.OR]:
o = this.getNodeElementContainer(me);
o.innerHTML = this.igenOpcode(opcode);
JsxwTreeViewGeneratorII.appendLeaf(
me, PfpTypes.tokenNames[PfpTypes.EQ],
this.igenPattern(PfpTypes.tokenNames[PfpTypes.EQ],
PfpTypes.tokenNames[PfpTypes.TYPE],
"",
PfpTypes.tokenNames[PfpTypes.ALL]));
JsxwTreeView.select(JsxwTreeView.igetTree(o), o);
break;
case PfpTypes.tokenNames[PfpTypes.NOT]:
break;
default:
o = this.cmdAdd(x, opcode, true);
JsxwTreeView.select(JsxwTreeView.igetTree(o), o);
JsxwTreeViewGeneratorII.remove(me);
break;
}
break;
default:
{
var elems = this.getNodeElements(me);
var t = elems["target"].getAttribute("j_value");
var tp = elems["target_param"].getAttribute("j_value");
var p = elems["pattern"].getAttribute("j_value");
switch (opcode) {
case PfpTypes.tokenNames[PfpTypes.AND]:
case PfpTypes.tokenNames[PfpTypes.OR]:
o = this.cmdAdd(x, opcode, true, cop, t, tp, p);
JsxwTreeView.select(JsxwTreeView.igetTree(o), o);
JsxwTreeViewGeneratorII.remove(me);
break;
case PfpTypes.tokenNames[PfpTypes.NOT]:
o = this.cmdAdd(x, opcode, true, cop, t, tp, p);
JsxwTreeView.select(JsxwTreeView.igetTree(o), o);
JsxwTreeViewGeneratorII.remove(me);
break;
default:
o = JsxwTreeViewGeneratorII.insertLeafBefore(
prnt, nxt, opcode,
this.igenPattern(opcode, t, tp, p));
JsxwTreeView.select(JsxwTreeView.igetTree(o), o);
JsxwTreeViewGeneratorII.remove(me);
break;
}
}
break;
}
this.updateButtons(o);
return o;
}
this.cmdDuplicate = function(x) {
var stat = new PfeNodeStatus(x);
if (!stat.bAdd) return;
var me = JsxwTreeView.iget(x);
var newMe = JsxwTreeViewGeneratorII.duplicate(me);
JsxwTreeView.select(JsxwTreeView.igetTree(newMe), newMe);
}
this.cmdDelete = function(x) {
var stat = new PfeNodeStatus(x);
if (!stat.bDelete) return;
var t = JsxwTreeView.igetTree(x);
JsxwTreeView.unselect(t);
var me = JsxwTreeView.iget(x);
var prnt = JsxwTreeView.iparent(me);
if (prnt.getAttribute("j_type") == "tree")
this.cmdAdd(x, PfpTypes.tokenNames[PfpTypes.EQ], true);
JsxwTreeViewGeneratorII.remove(me);
this.updateButtons(null);
}
this.cmdMoveUp = function(x) {
var stat = new PfeNodeStatus(x);
if (!stat.bMoveUp) return;
var me = JsxwTreeView.iget(x);
var prnt = JsxwTreeView.iparent(me);
var nxt = JsxwTreeView.iprev(me);
me = JsxwTreeViewGeneratorII.moveBefore(prnt, nxt, me);
JsxwTreeView.select(JsxwTreeView.igetTree(me), me);
this.updateButtons(me);
}
this.cmdMoveDown = function(x) {
var stat = new PfeNodeStatus(x);
if (!stat.bMoveDown) return;
var me = JsxwTreeView.iget(x);
var prnt = JsxwTreeView.iparent(me);
var prv = JsxwTreeView.inext(me);
prv = JsxwTreeViewGeneratorII.moveBefore(prnt, me, prv);
JsxwTreeView.select(JsxwTreeView.igetTree(me), me);
this.updateButtons(me);
}
this.cmdLevelUp = function(x) {
var stat = new PfeNodeStatus(x);
if (!stat.bLevelUp) return;
var me = JsxwTreeView.iget(x);
var prnt = JsxwTreeView.iparent(me);
var prntPrnt = JsxwTreeView.iparent(prnt);
var prntNxt = JsxwTreeView.inext(prnt);
me = JsxwTreeViewGeneratorII.moveBefore(prntPrnt, prntNxt, me);
JsxwTreeView.select(JsxwTreeView.igetTree(me), me);
this.updateButtons(me);
}
this.cmdLevelDown = function(x) {
var stat = new PfeNodeStatus(x);
if (!stat.bLevelDown) return;
var me = JsxwTreeView.iget(x);
var nPrnt = null;
for (var i = JsxwTreeView.inext(me); i != null;
i = JsxwTreeView.inext(i)) {
if (i.getAttribute("j_name") ==
PfpTypes.tokenNames[PfpTypes.AND] ||
i.getAttribute("j_name") ==
PfpTypes.tokenNames[PfpTypes.OR]) {
nPrnt = i;
break;
}
}
if (nPrnt == null) {
for (var i = JsxwTreeView.iprev(me); i != null;
i = JsxwTreeView.iprev(i)) {
if (i.getAttribute("j_name") ==
PfpTypes.tokenNames[PfpTypes.AND] ||
i.getAttribute("j_name") ==
PfpTypes.tokenNames[PfpTypes.OR]) {
nPrnt = i;
break;
}
}
}
if (nPrnt == null) return;
var nNxt = JsxwTreeView.ifirstChild(nPrnt);
me = JsxwTreeViewGeneratorII.moveBefore(nPrnt, nNxt, me);
JsxwTreeView.select(JsxwTreeView.igetTree(me), me);
this.updateButtons(me);
}
this.cmdTarget = function(x, target) {
switch (target) {
case "type":
target = PfpTypes.tokenNames[PfpTypes.TYPE]; break;
case "dir":
target = PfpTypes.tokenNames[PfpTypes.DIR]; break;
case "bss":
target = PfpTypes.tokenNames[PfpTypes.BSS]; break;
case "sta":
target = PfpTypes.tokenNames[PfpTypes.STA]; break;
case "da":
target = PfpTypes.tokenNames[PfpTypes.DA]; break;
case "sa":
target = PfpTypes.tokenNames[PfpTypes.SA]; break;
case "wep":
target = PfpTypes.tokenNames[PfpTypes.WEP]; break;
case "retry":
target = PfpTypes.tokenNames[PfpTypes.RETRY]; break;
}
var stat = new PfeNodeStatus(x);
if (!stat.bTarget) return;
var me = JsxwTreeView.iget(x);
var e = this.getNodeElements(me);
var x_target = e["target"];
var x_target_param = e["target_param"];
var x_pattern = e["pattern"];
x_target.innerHTML = target;
x_target.setAttribute("j_value", target);
x_target_param.style.display = "none";
var b = false, re = "", v, r;
switch (x_target.getAttribute("j_value")) {
case PfpTypes.tokenNames[PfpTypes.TYPE]:
with (PfpTypes) {
re = tokenNames[BEACON] + "|" + tokenNames[RTS] + "|" +
tokenNames[CTS] + "|" + tokenNames[DATA] + "|" +
tokenNames[CTRL] + "|" + tokenNames[MGMT] + "|" +
tokenNames[CTRL] + "|" + tokenNames[ACK] + "|" +
tokenNames[CTRL] + "|" + tokenNames[ALL];
}
break;
case PfpTypes.tokenNames[PfpTypes.DIR]:
with (PfpTypes) {
re = tokenNames[TODS] + "|" + tokenNames[FROMDS];
}
break;
case PfpTypes.tokenNames[PfpTypes.BSS]:
case PfpTypes.tokenNames[PfpTypes.STA]:
case PfpTypes.tokenNames[PfpTypes.DA]:
case PfpTypes.tokenNames[PfpTypes.SA]:
re = PfpTypes.tokenNames[PfpTypes.MAC]; break;
case PfpTypes.tokenNames[PfpTypes.WEP]:
case PfpTypes.tokenNames[PfpTypes.RETRY]:
re = "Yes|No"; break;
}
re = new RegExp(re, "i");
v = JsspCore.trim(x_pattern.getAttribute("j_value"));
if (v == null) v = "";
if ((r = re.exec(v)) == null || r[0].length != v.length) {
switch (x_target.getAttribute("j_value")) {
case PfpTypes.tokenNames[PfpTypes.TYPE]:
v = PfpTypes.tokenNames[PfpTypes.ALL]; break;
case PfpTypes.tokenNames[PfpTypes.DIR]:
v = PfpTypes.tokenNames[PfpTypes.FROMDS]; break;
case PfpTypes.tokenNames[PfpTypes.BSS]:
case PfpTypes.tokenNames[PfpTypes.STA]:
case PfpTypes.tokenNames[PfpTypes.DA]:
case PfpTypes.tokenNames[PfpTypes.SA]:
v = "00:00:00:00:00:00"; break;
case PfpTypes.tokenNames[PfpTypes.WEP]:
case PfpTypes.tokenNames[PfpTypes.RETRY]:
v = PfpTypes.tokenNames[PfpTypes.YES]; break;
default: v = "";
}
x_pattern.innerHTML = v;
x_pattern.setAttribute("j_value", v);
}
}
this.cmdPattern = function(x, value) {
var me = JsxwTreeView.iget(x);
var e = this.getNodeElements(me);
var x_target = e["target"];
var x_pattern = e["pattern"];
x_pattern.innerHTML = value;
x_pattern.setAttribute("j_value", value);
}
this.cmdSave = function(x) {
var e = this.getContainer();
var x = this.getSpec(this.getContainer());
if (typeof(this.listeners) != "object" || this.listeners.length <= 0) {
var pop = window.createPopup();
pop.document.body.innerHTML =
"<TABLE border=0 width=100% height=100%><TR width=100% height=100%><TD valign=top nowrap><DIV style='border: 2px solid threedshadow; overflow-x: hidden; width: 380; height: 100%; text-overflow: ellipsis; font-family: courier-new, courier'>" +
x +
"</DIV></TD></TR></TABLE>";
pop.show(10, 10, 400, 200, document.body);
}
else {
var bInteractive = document.getElementById("pfe-interactive");
var phyType = document.getElementById("pfe-phy-type");
var ip = document.getElementById("pfe-host-ip");
var port = document.getElementById("pfe-port");
var maxPackets = document.getElementById("pfe-max-packets");
var channel = document.getElementById("pfe-channel");
var maxPacketSize = document.getElementById("pfe-max-packet-size");
bInteractive = bInteractive.checked;
ip = JsspCore.trim(ip.value);
phyType = phyType.options[phyType.selectedIndex].value;
port = parseInt(port.value);
maxPackets = parseInt(maxPackets.value);
channel = channel.value;
maxPacketSize = parseInt(maxPacketSize.value);
var err = "";
if (bInteractive) {
var re = new RegExp("[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}", "");
var r;
if (ip == null || ip.length <= 0 ||
(r = re.exec(ip)) == null || r[0].length != ip.length){
err += "Invalid target ip address.\n";
}
if (!isFinite(port) || port <= 0) {
err += "Invalid port #.\n";
}
} else {
if (!isFinite(maxPackets) || maxPackets < 0) {
err += "Invalid max packets.";
}
if (!isFinite(maxPacketSize) || maxPacketSize < 0) {
err += "Invalid max packet size.";
}
}
if (err.length > 0) {
alert(err);
return;
}
for (var i in this.listeners) {
this.listeners[i].onSave(
x, phyType, channel, bInteractive, ip, port,
maxPackets, maxPacketSize);
}
}
}
this.cmdCancel = function(x) {
if (typeof(this.listeners) != "object" || this.listeners.length <= 0)
alert("do you want to cancel?");
else {
for (var i in this.listeners)
this.listeners[i].onCancel(x);
}
}
this.menuOnClick = function(x, id) {
var me = Pfe;
var a = id.split(" ");
if (a.length == 2) {
if (a[0] == "add") me.cmdAdd(x, a[1]);
else if (a[0] == "convert") me.cmdConvert(x, a[1]);
else if (a[0] == "target") me.cmdTarget(x, a[1]);
else if (a[0] == "pattern") me.cmdPattern(x, a[1]);
}
else {
switch (a[0]) {
case "duplicate": me.cmdDuplicate(x); break;
case "delete": me.cmdDelete(x); break;
case "move_up": me.cmdMoveUp(x); break;
case "move_down": me.cmdMoveDown(x); break;
case "level_up": me.cmdLevelUp(x); break;
case "level_down": me.cmdLevelDown(x); break;
}
}
Pfe.popup.callerOnClick = null;
}
this.genContainer = function(id, phyType, style) {
if (style == null) style = "";
else style = " style='" + style + "' ";
var up, down, left, right;
if (JsxwUserAgent.isIE()) {
up = "<SPAN class='pfe-webdings'>5</SPAN>";
down = "<SPAN class='pfe-webdings'>6</SPAN>";
left = "<SPAN class='pfe-webdings'>3</SPAN>";
right = "<SPAN class='pfe-webdings'>4</SPAN>";
}
else {
up = "&#9650;";
down = "&#9660;";
left = "&laquo;";
right = "&raquo;";
}
var s = this.popup.generatePopupMenu() +
"<TABLE id='" + id + "' border='0' " + style +
" class='pfe-container'" +
" j_editMode='' onContextMenu='event.returnValue = false;'>" +
"<TR width='100%' height='100%'>" +
"<TD class='pfe-panel-ii'><DIV class='pfe-panel'></DIV></TD>" +
"</TR>" +
"<TR width='100%' height='1'>" +
"<TD width='100%'>" +
"<DIV class='pfe-buttons-panel' " +
"onSelectStart='return false'>" +
this.bc.AddButton(
"Add", "Add " + down,
null, true) +
" | " +
this.bc.AddButton(
"Convert", "Convert " + down,
null, true) +
" | " +
this.bc.AddButton("Duplicate", "Dup", null, true) +
" | " +
this.bc.AddButton("Delete", "Del", null, true) +
" | " +
this.bc.AddButton(
"Target", "Target " + down,
null, true) +
" | " +
this.bc.AddButton(
"MoveUp", up,
null, true) +
" | " +
this.bc.AddButton(
"MoveDown", down,
null, true) +
" | " +
this.bc.AddButton(
"LevelUp", left,
null, true) +
" | " +
this.bc.AddButton(
"LevelDown", right,
null, true) +
" | " +
this.bc.AddButton("Save", "<B>Start</B>") +
" | " +
this.bc.AddButton("Cancel", "<B>Cancel</B>") +
" | " +
this.bc.AddButton("ToggleEditMode", "Toggle") +
"</DIV>" +
"<DIV class='pfe-buttons-panel'>" +
"<INPUT id='pfe-interactive' " +
"type='checkbox' checked style='visibility:hidden' " +
"onClick='Pfe.toggleInteractive(this)'>" +
"<SPAN id='pfe-span-interactive'>" +
"Target&nbsp;IP:&nbsp;<INPUT id='pfe-host-ip' type='text' " +
"size='12' length='32' value=''>&nbsp;| " +
"Port:&nbsp;<INPUT id='pfe-port' type='text' " +
"size='6' length='12' value='5555'>" +
"&nbsp;|</SPAN>" +
"<SPAN id='pfe-span-batch' style='display: none;'>" +
"Max # Packets: <INPUT id='pfe-max-packets' type='text' " +
"size='6' length='12' value='256'>&nbsp;| " +
"Max&nbsp;Packet&nbsp;Size:&nbsp;<INPUT id='pfe-max-packet-size' " +
"type='text' size='6' length='12' value='128'>" +
"&nbsp;|</SPAN>" +
" Channel:&nbsp;" +
"<input id='pfe-channel' size='6' type='text'>" +
" <SELECT id='pfe-phy-type'>";
if (phyType == "80211b" || phyType == "80211g") {
s += "<OPTION value='80211g' selected>802.11g</OPTION>" +
"<OPTION value='80211a'>802.11a</OPTION>";
}
else if (phyType == "80211abg") {
s += "<OPTION value='80211abg' selected>802.11a+b/g</OPTION>";
}
else {
s += "<OPTION value='80211g'>802.11g</OPTION>" +
"<OPTION value='80211a' selected>802.11a</OPTION>";
}
s += "</SELECT>" +
"</DIV>" +
"</TD>" +
"</TR>" +
"</TABLE>";
return s;
}
this.getEditMode = function(e) {
var j_editMode = e.getAttribute("j_editMode");
var em = typeof(j_editMode) == "string" ? j_editMode : "";
if (em != "tree" && em != "spec") em = "";
return em;
}
this.igetDepth = function(d) {
var s = "";
while (d-- > 0) s += "  ";
return s;
}
this.igetSpec = function(x, d) {
var dd = this.igetDepth(d);
var s = "";
if (JsxwTreeView.isTree(x)) {
s += this.igetSpec(JsxwTreeView.ifirstChild(x), d + 1);
s += "\n";
}
else if (JsxwTreeView.isNode(x)) {
if (x.getAttribute("j_name") ==
PfpTypes.tokenNames[PfpTypes.NOT]) {
s += "not " + this.igetSpec(JsxwTreeView.ifirstChild(x));
}
else {
s += "(";
for (var i = JsxwTreeView.ifirstChild(x), ii = i; i != null;
i = JsxwTreeView.inext(i)) {
var o;
switch (x.getAttribute("j_name")) {
case PfpTypes.tokenNames[PfpTypes.AND]:
o = "and"; break;
case PfpTypes.tokenNames[PfpTypes.OR]:
o = "or"; break;
}
if (ii != i) s += " " + o + " ";
s += this.igetSpec(i, d + 1);
}
s += ")";
}
}
else {
var e = this.getNodeElements(x);
var o = e["opcode"].getAttribute("j_value");
var t = e["target"].getAttribute("j_value");
var tp = JsspCore.sgmlEsc(
e["target_param"].getAttribute("j_value"), true);
var p = JsspCore.sgmlEsc(
e["pattern"].getAttribute("j_value"), true);
tp = null;
with (PfpTypes) {
switch (t) {
case tokenNames[TYPE]: t = "type"; break;
case tokenNames[DIR]: t = "dir"; break;
case tokenNames[BSS]: t = "bss"; break;
case tokenNames[STA]: t = "sta"; break;
case tokenNames[DA]: t = "da"; break;
case tokenNames[SA]: t = "sa"; break;
case tokenNames[WEP]: t = "wep"; break;
case tokenNames[RETRY]: t = "retry"; break;
}
switch (o) {
case tokenNames[AND]: o = "and"; break;
case tokenNames[OR]: o = "or"; break;
case tokenNames[NOT]: o = "not"; break;
case tokenNames[EQ]: o = "=="; break;
case tokenNames[NQ]: o = "!="; break;
}
switch (p) {
case tokenNames[BEACON]: p = "beacon"; break;
case tokenNames[RTS]: p = "rts"; break;
case tokenNames[CTS]: p = "cts"; break;
case tokenNames[DATA]: p = "data"; break;
case tokenNames[CTRL]: p = "ctrl"; break;
case tokenNames[MGMT]: p = "mgmt"; break;
case tokenNames[ACK]: p = "ack"; break;
case tokenNames[ALL]: p = "all"; break;
case tokenNames[TODS]: p = "tods"; break;
case tokenNames[FROMDS]: p = "fromds"; break;
case tokenNames[YES]: p = "1"; break;
case tokenNames[NO]: p = "0"; break;
}
}
s += t + " " + o + " " + p;
}
return s;
}
this.getSpec = function(e) {
if (e.getAttribute("j_editMode") != "edit")
return this.igetSpec(this.getTreeView(), 0);
else
return this.getSpecEdit().value;
}
this.compactTree = function(x) {
if (JsxwTreeView.isTree(x) || JsxwTreeView.isNode(x)) {
for (i = JsxwTreeView.ifirstChild(x); i != null; i = j) {
if ((x.getAttribute("j_name") == "and" || x.getAttribute("j_name") == "or") && x.getAttribute("j_name") == i.getAttribute("j_name")) {
j = JsxwTreeView.inext(i);
var k, l;
for (k = JsxwTreeView.ifirstChild(i); k != null; k = l) {
l = JsxwTreeView.inext(k);
JsxwTreeViewGeneratorII.moveBefore(x, j, k);
}
j = JsxwTreeView.inext(i);
JsxwTreeViewGeneratorII.remove(i);
}
else {
j = JsxwTreeView.inext(i);
this.compactTree(i);
}
}
}
}
this.constructSpecTree = function(e, spec) {
var code = null;
try {
var pfp = new Pfp(spec);
code = pfp.parse();
}
catch (ee) { code = null; alert(ee.toString()); }
if (code != null) {
e.setAttribute("j_editMode", "tree");
var x = this.getTreeViewOrSpecContainer();
x.innerHTML = "<DIV class='pfe-panel'>" + eval(code) +
"</DIV>";
JsxwTreeView.addListener(this.getTreeView(), "it's me",
this.tvl);
this.updateButtons(null);
this.compactTree(this.getTreeView());
}
else {
this.constructSpecEdit(e, spec);
}
}
this.constructSpecEdit = function(e, spec) {
e.setAttribute("j_editMode", "edit");
var x = this.getTreeViewOrSpecContainer();
var s = "<TEXTAREA class='pfe-edit'></TEXTAREA>";
x.innerHTML = s;
x = this.getSpecEdit();
x.value = JsspCore.trim(spec);
this.updateButtons(null);
}
this.setSpec = function(spec) {
var pfe = this.getContainer();
if (pfe.getAttribute("j_editMode") != "edit")
return this.constructSpecTree(pfe, spec);
else
return this.constructSpecEdit(pfe, spec);
}
this.setChannel = function(channel) {
var x = document.getElementById("pfe-channel");
if (x && x.options) {
for (var i = 0; i < x.options.length; i++) {
if (x.options[i].value == channel) {
x.selectedIndex = i;
break;
}
}
}
}
this.toggleEditMode = function(e) {
var spec = this.getSpec(e);
if (e.getAttribute("j_editMode") != "edit")
e.setAttribute("j_editMode", "edit");
else
e.setAttribute("j_editMode", "tree");
this.setSpec(spec);
}
this.toggleInteractive = function(x) {
var pi = document.getElementById("pfe-span-interactive");
var pb = document.getElementById("pfe-span-batch");
if (x.checked) {
pi.style.display = "";
pb.style.display = "none";
}
else {
pi.style.display = "none";
pb.style.display = "";
}
}
this.addListener = function(name, listener) {
if (typeof(this.listeners) != "object")
this.listeners = new Array();
if (this.listeners[name] == null)
this.listeners.length++;
this.listeners[name] = listener;
}
this.delListener = function(name) {
if (typeof(this.listeners) != "object")
return;
if (this.listeners[name] != null)
this.listeners--;
delete this.listeners[name];
}
this.adaptCss = function() {
if (JsxwUserAgent.isGecko()) {
for (var i = 0; i < document.styleSheets.length; i++) {
var ss = document.styleSheets[i];
for (var j = 0; j < ss.cssRules.length; j++) {
var r = ss.cssRules[j];
if (r.selectorText == "#jsxw-font-size")
r.style.fontSize = "small";
}
}
}
}
}
var Pfe = new Pfe();
Pfe.adaptCss();
