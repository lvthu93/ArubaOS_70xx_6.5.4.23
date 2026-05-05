function JsxwTreeView() {
this.imageDir = "/images/";
this.images = new Array();
this.images["trans"] = "trans.gif";
this.images["ofld"] = "doc-obfld.gif";
this.images["cfld"] = "doc-cbfld.gif";
this.images["item"] = "doc-bmk.gif";
this.images["barI"] = "bar-d.gif";
this.images["barL"] = "bar-r.gif";
this.images["barX"] = "bar-rd.gif";
this.images["minusI"] = "minus-d.gif";
this.images["minusL"] = "minus-r.gif";
this.images["minusX"] = "minus-rd.gif";
this.images["plusI"] = "plus-d.gif";
this.images["plusL"] = "plus-r.gif";
this.images["plusX"] = "plus-rd.gif";
this.images["pind"] = "pin-down.gif";
this.images["pinr"] = "pin-right.gif";
this.imgWidth = 16;
this.seperatorWidth = 5;
this.preambleWidth = 16;
this.addListener = function(t, name, listener) {
if (typeof(t.j_listeners) != "object")
t.j_listeners = new Array();
t.j_listeners[name] = listener;
t.j_listeners.length++;
}
this.delListener = function(t, name) {
if (typeof(t.j_listeners) != "object")
return;
delete t.j_listeners[name];
t.j_listeners.length--;
}
this.onClickListener = function(t, x, isPin, isImg) {
if (t == null || typeof(t.j_listeners) != "object" ||
t.j_listeners.length <= 0) return;
for (var i in t.j_listeners)
t.j_listeners[i].onClick(t, x, x.name, this.isNode(x), isPin,
isImg);
}
this.onDblClickListener = function(t, x, isPin, isImg) {
if (t == null || typeof(t.j_listeners) != "object" ||
t.j_listeners.length <= 0) return;
for (var i in t.j_listeners)
t.j_listeners[i].onDblClick(t, x, x.name, this.isNode(x),
isPin, isImg);
}
this.onExpandListener = function(t, x) {
if (t == null || typeof(t.j_listeners) != "object" ||
t.j_listeners.length <= 0) return;
for (var i in t.j_listeners)
t.j_listeners[i].onExpand(t, x, x.name);
}
this.onCollapseListener = function(t, x) {
if (t == null || typeof(t.j_listeners) != "object" ||
t.j_listeners.length <= 0) return;
for (var i in t.j_listeners)
t.j_listeners[i].onCollapse(t, x, x.name);
}
this.onSelectListener = function(t, x, bSelect) {
if (t == null || typeof(t.j_listeners) != "object" ||
t.j_listeners.length <= 0) return;
for (var i in t.j_listeners)
t.j_listeners[i].onSelect(t, x, this.isNode(x), bSelect);
}
this.is = function(x, mode) {
var j_type = x.getAttribute("j_type");
switch (mode) {
case 0: return j_type == "tree";
case 1: return j_type == "node";
case 2: return j_type == "leaf";
case 3: return j_type == "subpanel";
}
return false;
}
this.isTree = function(x) { return this.is(x, 0); }
this.isNode = function(x) { return this.is(x, 1); }
this.isLeaf = function(x) { return this.is(x, 2); }
this.isSubPanel = function(x) { return this.is(x, 3); }
this.iget = function(x) {
for ( ; x != null; x=x.parentNode) {
var j_type = x.getAttribute ? x.getAttribute("j_type") : "";
if (j_type == "tree" || j_type == "node" || j_type == "leaf")
return x;
else if (j_type == "subpanel") {
x = x.previousSibling;
j_type = x.getAttribute("j_type");
return j_type == "node" ? x : null;
}
}
return null;
}
this.igetTree = function(x) {
while (x != null) {
var j_type = x.getAttribute("j_type");
if (j_type == "tree")
return x;
x = this.iget(x.parentNode);
}
}
this.getDepth = function(x) {
var n = 0;
while ((x = this.iparent(x)) != null)
n++;
return n;
}
this.hasChildren = function(x) { return this.ifirstChild(x) != null; }
this.iparent = function(x) {
if (this.isTree(x)) return null;
return this.iget(x.parentNode);
}
this.iprev = function(x) {
while ((x = x.previousSibling) != null)
if (this.isNode(x) || this.isLeaf(x))
return x;
return null;
}
this.inext = function(x) {
while ((x = x.nextSibling) != null)
if (this.isNode(x) || this.isLeaf(x))
return x;
return null;
}
this.isubPanel = function(x) {
while ((x = x.nextSibling) != null)
if (this.isSubPanel(x))
return x;
return null;
}
this.ifirstChild = function(x) {
if (!this.isNode(x) && !this.isTree(x)) return null;
x = !this.isTree(x) ? this.isubPanel(x).firstChild : x.firstChild;
for ( ; x != null; x=x.nextSibling)
if (this.isNode(x) || this.isLeaf(x))
return x;
return null;
}
this.ilastChild = function(x) {
var x = this.ifirstChild(x);
while (x != null) {
var y = this.inext(x);
if (y == null) return x;
x = y;
}
return null;
}
this.expandSetImage = function(x, bOpen) {
var xd;
if (x.nodeName == "DIV") xd = x;
else if (x.nodeName == "TABLE") {
if (x.rows[0].cells[0].firstChild.nodeName == "IMG")
xd = x.rows[0].cells[0];
else
xd = x.rows[0].cells[1];
}
else return;
for (var y=xd.firstChild; y != null; y=y.nextSibling) {
var j_type = y.getAttribute("j_type");
if (j_type == "pin") {
y.src = bOpen ? y.getAttribute("j_minus") :
y.getAttribute("j_plus");
break;
}
}
}
this.expand = function(x) {
if (!this.isNode(x) || x.getAttribute("j_open") == "t") return;
this.onExpandListener(this.igetTree(x), x);
x.setAttribute("j_open", "t");
this.isubPanel(x).style.display = "block";
this.expandSetImage(x, true);
}
this.collapse = function(x) {
if (!this.isNode(x) || x.getAttribute("j_open") == "f") return;
this.onCollapseListener(this.igetTree(x), x);
x.setAttribute("j_open", "f");
this.isubPanel(x).style.display = "none";
this.expandSetImage(x, false);
}
this.selectSetImage = function(x, bOpen) {
var xd;
if (x.nodeName == "DIV") xd = x;
else if (x.nodeName == "TABLE") {
if (x.rows[0].cells[0].firstChild.nodeName == "IMG")
xd = x.rows[0].cells[0];
else
xd = x.rows[0].cells[1];
}
else return;
for (var y=xd.firstChild; y != null; y=y.nextSibling) {
var j_type = y.getAttribute("j_type");
if (j_type == "folder") {
y.src = bOpen ? y.getAttribute("j_open") :
y.getAttribute("j_closed");
break;
}
}
}
this.unselect = function(t) {
if (!t.j_objSel)
return;
var x = t.j_objSel;
this.onSelectListener(t, x, false);
x.setAttribute("j_sel", "f");
this.isetCss(x);
this.selectSetImage(x, false);
t.j_objSel = null;
return x;
}
this.select = function(t, x) {
if (t.j_objSel == x)
return;
this.unselect(t);
this.onSelectListener(t, x, true);
t.j_objSel = x;
x.setAttribute("j_sel", "t");
this.isetCss(x);
this.selectSetImage(x, true);
}
this.getSelected = function(t) { return t.j_objSel; }
this.isetCss = function(x) {
var mode = 0;
if (x.getAttribute("j_type") == "node") mode |= 4;
if (x.getAttribute("j_sel") == "t") mode |= 2;
if (x.getAttribute("j_state") == "hover") mode |= 1;
switch (mode) {
case 0:
x.className = "tvLeaf"; break;
case 1:
x.className = "tvLeafHover"; break;
case 2:
x.className = "tvLeafSel"; break;
case 3:
x.className = "tvLeafSelHover"; break;
case 4:
x.className = "tvNode"; break;
case 5:
x.className = "tvNodeHover"; break;
case 6:
x.className = "tvNodeSel"; break;
case 7:
x.className = "tvNodeSelHover"; break;
}
}
this.onOver = function(x) {
x = this.iget(x);
x.setAttribute("j_state", "hover");
this.isetCss(x);
}
this.onOut = function(x) {
x = this.iget(x);
x.setAttribute("j_state", "normal");
this.isetCss(x);
}
this.onDown = function(x) {
x = this.iget(x);
this.select(this.igetTree(x), x);
}
this.onUp = function(x) {
x = this.iget(x);
}
this.onClick = function(x) {
if (x.className == "tvImgI") return;
var j_type = x.getAttribute("j_type");
var isPin = j_type == "pin";
var isImg = j_type == "folder" || j_type == "item";
var x = this.iget(x);
this.onClickListener(this.igetTree(x), x, isPin, isImg);
if (isPin) {
if (x.getAttribute("j_open") == "t") this.collapse(x);
else this.expand(x);
}
}
this.onDblClick = function(x) {
if (x.className == "tvImgI") return;
var j_type = x.getAttribute("j_type");
var isPin = j_type == "pin";
var isImg = j_type == "folder" || j_type == "item";
var x = this.iget(x);
this.select(this.igetTree(x), x);
this.onDblClickListener(this.igetTree(x), x, isPin, isImg);
if (this.isNode(x)) {
if (x.getAttribute("j_open") == "t")
this.collapse(x);
else
this.expand(x);
}
}
this.onSelectStart = function() {
if (event.srcElement.nodeName != "INPUT")
return false;
else
return true;
}
this.ionOver = function() { JsxwTreeView.onOver(this); }
this.ionOut = function() { JsxwTreeView.onOut(this); }
this.ionDown = function() { JsxwTreeView.onDown(this); }
this.ionUp = function() { JsxwTreeView.onUp(this); }
this.ionClick = function() { JsxwTreeView.onClick(this); }
this.ionDblClick = function() { JsxwTreeView.onDblClick(this); }
this.ionSelect = function() { return false; }
this.iredraw = function(t, x, br) {
var j_type = x.getAttribute("j_type");
if (j_type == "node") {
;
}
else if (j_type == "leaf") {
;
}
if (br && j_type == "node") {
for (var i=this.ifirstChild(); i != null; i=this.inext(i))
this.iredraw(t, i);
}
}
this.create = function(id, bFillParent) {
}
this.destroy = function(t) {
t.removeNode(true);
}
this.prependNode = function(prnt, name, text, openFld, closedFld) {
var me = document.createElement("DIV");
}
this.appendNode = function(prnt, name, text, openFld, closedFld) {
}
this.insertAfterNode = function(prnt, prev, name, text, openFld, closedFld) {
}
this.prependLeaf = function(prnt, name, text, img) {
}
this.appendLeaf = function(prnt, name, text, img) {
}
this.insertAfterLeaf = function(prnt, prev, name, text, img) {
}
this.remove = function(me) {
}
}
function JsxwTreeViewGenerator() {
this.bUseLine = false;
this.bRootLine = false;
this.open = null;
this.closed = null;
this.item = null;
this.istatus = null;
this.cDoc = null;
this.Status = function() {
this.depth = 0;
this.states = new Array();
this.push = function(state) { this.states[this.depth++] = state; }
this.pop = function() {
if (this.depth <= 0) return false;
return this.states[--this.depth];
}
this.top = function() { return this.states[this.depth]; }
this.update = function(state) { this.states[this.depth] = state; }
this.clear = function() { this.depth = 0; this.states = new Array(); }
}
this.istatus = new this.Status();
this.cout = function(s) {
if (this.cDoc == null)
return s;
else {
this.cDoc += s;
return true;
}
}
this.igetImgName = function(n) {
if (JsxwTreeView.images[n] == null) return n;
var nn = JsxwTreeView.imageDir;
if (nn != "" && nn.charAt(nn.length - 1) != "/")
nn += "/";
return nn + JsxwTreeView.images[n];
}
this.igetPreImage = function(n, b) {
var nn = this.igetImgName(n);
return "<IMG " + (b ? "class='tvImg'" : "class='tvImgI'") +
" border='0' " + "align='absmiddle' src='" + nn + "'";
}
this.igetDummyImage = function(n) {
if (n <= 0) return "";
else return "<IMG class='tvImgI' border='0' align='absmiddle' " +
"height='1' width='" + n * JsxwTreeView.imgWidth + "'>";
}
this.igetInactivePreamble = function(isLast, isOpen, hasChildren) {
var s;
if (!this.bUseLine) {
var n = this.bRootLine ? 1 : 0;
if (this.istatus.depth > 0 && !hasChildren)
n += this.istatus.depth;
else
n += this.istatus.depth - 1;
s = this.igetDummyImage(n);
}
else {
s = "";
for (var i=this.bRootLine ? 0 : 1; i < this.istatus.depth; i++) {
if (this.istatus.states[i])
s += this.igetDummyImage(1);
else
s += this.igetPreImage("barI", false) +
" j_type=''>";
}
if (this.istatus.depth > 0 && !hasChildren)
s += this.igetPreImage(isLast ? "barL" : "barX", false) +
" j_type=''>";
}
return s;
}
this.igetNodeActivePreamble = function(isLast, isOpen, hasChildren,
ofld, cfld) {
var plusL, plusX, minusL, minusX;
var s = "";
if (ofld == null) ofld = "ofld";
if (cfld == null) cfld = "cfld";
if (!this.bUseLine) {
plusL = plusX = "pinr";
minusL = minusX = "pind";
}
else {
plusL = "plusL"; plusX = "plusX";
minusL = "minusL"; minusX = "minusX";
}
if (this.istatus.depth > 0 || this.bRootLine) {
if (hasChildren) {
if (isOpen)
s += this.igetPreImage(isLast ? minusL : minusX, true);
else
s += this.igetPreImage(isLast ? plusL : plusX, true);
}
else
s += this.igetPreImage("trans", false);
s += " j_type='pin'" +
" j_plus='" +
this.igetImgName(isLast ? plusL : plusX) + "'" +
" j_minus='" +
this.igetImgName(isLast ? minusL : minusX) + "'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'>";
}
s += this.igetPreImage(cfld, hasChildren) +
" j_type='folder'" +
" j_open='" + this.igetImgName(ofld) + "'" +
" j_closed='" + this.igetImgName(cfld) + "'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'>";
return s;
}
this.igetLeafActivePreamble = function(isLast, img) {
if (img == null) img = "item";
var s = this.igetPreImage(img, true) +
" j_type='item'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'>";
return s;
}
this.BeginTree = function(bReturnImmediately, id, name, bFillParent,
bUseLine, bRootLine, imgOpenFolder,
imgClosedFolder, imgItem) {
if (typeof(bUseLine) == "boolean")
this.bUseLine = bUseLine;
if (typeof(bRootLine) == "boolean")
this.bRootLine = bRootLine;
if (imgOpenFolder != null) this.open = imgOpenFolder;
else this.open = JsxwTreeView.images["folderOpen"];
if (imgClosedFolder != null) this.closed = imgClosedFolder;
else this.closed = JsxwTreeView.images["folderClosed"];
if (imgItem != null) this.item = imgItem;
else this.item = JsxwTreeView.images["item"];
this.istatus.clear();
var j_useLine = this.bUseLine ? "t" : "f";
var j_rootLine = this.bRootLine ? "t" : "f";
var style = bFillParent ? "height:100%" : "";
if (bReturnImmediately)
this.cDoc = null;
else
this.cDoc = "";
return this.cout(
"<DIV id='" + id + "' class='tvPanel' nowrap j_type='tree' j_treeType='i'" +
" j_name='" + escape(name) + "' j_objSel='' j_listeners=''" +
" j_useLine='" + j_useLine + "' j_rootLine='" + j_rootLine + "'" +
" onSelectStart='return JsxwTreeView.onSelectStart()'" +
" style='" + style + "'>");
}
this.EndTree = function() {
var s = "</DIV>\n";
if (this.cDoc != null)
s = this.cDoc + s;
this.istatus.clear();
this.cDoc = null;
return s;
}
this.BeginNodeBegin = function(name, isLast, isOpen, hasChildren,
ofld, cfld) {
var ipre, apre, s, nvp, j_open, j_visible;
ipre = this.igetInactivePreamble(isLast, isOpen, hasChildren);
apre = this.igetNodeActivePreamble(isLast, isOpen, hasChildren,
ofld, cfld);
j_open = isOpen ? "t" : "f";
j_visible = isOpen ? "block" : "none";
this.istatus.push(isLast);
return this.cout(
"<DIV class='tvNode' j_type='node' j_name='" + name + "' j_sel='f'" +
" j_state='normal' j_open='" + j_open + "'" +
" onMouseOver='JsxwTreeView.onOver(this)'" +
" onMouseOut='JsxwTreeView.onOut(this)'>" +
"<SPAN>" + ipre + "</SPAN>" +
apre +
"<SPAN class='tvText' j_type='text'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'" +
" onDblClick='JsxwTreeView.onDblClick(this)'>&nbsp;");
}
this.BeginNodeEnd = function(isOpen) {
var j_visible = isOpen ? "block" : "none";
return this.cout(
"</SPAN></DIV>" +
"<DIV class='tvSubPanel' j_type='subpanel' style='display:" + j_visible + "'>");
}
this.BeginNode = function(name, text, isLast, isOpen, hasChildren,
ofld, cfld) {
return this.BeginNodeBegin(name, isLast, isOpen, hasChildren, ofld,
cfld) +
this.AddText(text) + this.BeginNodeEnd(isOpen);
}
this.EndNode = function() {
var s = "</DIV>";
this.istatus.pop();
return this.cout(s);
}
this.AddNode = function(name, text, isLast, ofld, cfld) {
return this.BeginNode(name, text, isLast, false, false, ofld, cfld) +
this.EndNode();
}
this.BeginLeaf = function(name, isLast, img) {
var ipre, apre, s, nvp;
ipre = this.igetInactivePreamble(isLast, false, false);
apre = this.igetLeafActivePreamble(isLast, img);
return this.cout(
"<DIV class='tvLeaf' j_type='leaf' j_name='" + name + "' j_sel='f'" +
" j_state='normal'" +
" onMouseOver='JsxwTreeView.onOver(this)'" +
" onMouseOut='JsxwTreeView.onOut(this)'>" +
"<SPAN>" + ipre + "</SPAN>" +
apre +
"<SPAN class='tvText' j_type='text'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'" +
" onDblClick='JsxwTreeView.onDblClick(this)'>&nbsp;");
}
this.EndLeaf = function() {
return this.cout("</SPAN></DIV>");
}
this.AddLeaf = function(name, text, isLast, img) {
return this.BeginLeaf(name, isLast, img) +
this.cout(text) + this.EndLeaf();
}
this.AddText = function(text) {
return this.cout(text);
}
this.create = function(id, name, bFillParent, bUseLine, bRootLine,
imgOpenFolder, imgClosedFolder, imgItem) {
this.cDoc = null;
var div = document.createElement("DIV");
div.outerHTML =
this.BeginTree(true, id, name, bFillParent, bUseLine,
bRootLine, imgOpenFolder, imgClosedFolder,
imgItem) +
this.EndTree();
return div;
}
this.destroy = function(t) {
t.removeNode(true);
}
this.prependNode = function() {}
this.appendNode = function() {}
this.insertAfterNode = function() {}
this.prependLeaf = function() {}
this.appendLeaf = function() {}
this.insertAfterLeaf = function() {}
this.remove = function() {}
}
function JsxwTreeViewGeneratorII() {
this.open = null;
this.closed = null;
this.item = null;
this.istatus = null;
this.cDoc = null;
this.Status = function() {
this.depth = 0;
this.states = new Array();
this.push = function(state) { this.states[this.depth++] = state; }
this.pop = function() {
if (this.depth <= 0) return false;
return this.states[--this.depth];
}
this.top = function() { return this.states[this.depth]; }
this.update = function(state) { this.states[this.depth] = state; }
this.clear = function() { this.depth = 0; this.states = new Array(); }
}
this.istatus = new this.Status();
this.cout = function(s) {
if (this.cDoc == null)
return s;
else {
this.cDoc += s;
return true;
}
}
this.igetImgName = function(n) {
if (JsxwTreeView.images[n] == null) return n;
var nn = JsxwTreeView.imageDir;
if (nn != "" && nn.charAt(nn.length - 1) != "/")
nn += "/";
return nn + JsxwTreeView.images[n];
}
this.BeginTree = function(bReturnImmediately, id, name, bFillParent,
imgOpenFolder, imgClosedFolder, imgItem) {
if (imgOpenFolder != null) this.open = imgOpenFolder;
else this.open = JsxwTreeView.images["folderOpen"];
if (imgClosedFolder != null) this.closed = imgClosedFolder;
else this.closed = JsxwTreeView.images["folderClosed"];
if (imgItem != null) this.item = imgItem;
else this.item = JsxwTreeView.images["item"];
this.istatus.clear();
var style = bFillParent ? "height:100%" : "";
if (bReturnImmediately)
this.cDoc = null;
else
this.cDoc = "";
return this.cout(
"<DIV id='" + id + "' class='tvPanel' nowrap j_type='tree' j_treeType='ii'" +
" j_name='" + escape(name) + "' j_objSel='' j_listeners=''" +
" j_useLine='' j_rootLine=''" +
" onSelectStart='return JsxwTreeView.onSelectStart()'" +
" style='" + style + "'>");
}
this.EndTree = function() {
var s = "</DIV>\n";
if (this.cDoc != null)
s = this.cDoc + s;
this.istatus.clear();
this.cDoc = null;
return s;
}
this.igetPreImage = function(n, b) {
var nn = this.igetImgName(n);
return "<IMG " + (b ? "class='tvImg'" : "class='tvImgI'") +
" border='0' " + "align='absmiddle' src='" + nn + "'";
}
this.igetNodeActivePreamble = function(isOpen, hasChildren, ofld,
cfld) {
var plus, minus;
var s = "";
if (ofld == null) ofld = "ofld";
if (cfld == null) cfld = "cfld";
plus = "pinr"; minus = "pind";
if (hasChildren) {
if (isOpen)
s += this.igetPreImage(minus, true);
else
s += this.igetPreImage(plus, true);
}
s += " j_type='pin'" + " j_plus='" + this.igetImgName(plus) + "'" +
" j_minus='" + this.igetImgName(minus) + "'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'>" +
this.igetPreImage(cfld, hasChildren) +
" j_type='folder'" +
" j_open='" + this.igetImgName(ofld) + "'" +
" j_closed='" + this.igetImgName(cfld) + "'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'>";
return s;
}
this.igetLeafActivePreamble = function(img) {
if (img == null) img = "item";
var s = this.igetPreImage(img, true) +
" j_type='item'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'>";
return s;
}
this.BeginNodeBegin = function(id, isOpen, hasChildren, ofld, cfld) {
var j_open = isOpen ? "t" : "f";
var j_visible = isOpen ? "block" : "none";
var width = (this.istatus.depth + 2) * JsxwTreeView.imgWidth;
var pre = this.igetNodeActivePreamble(isOpen, hasChildren, ofld,
cfld);
var dummyPre = "";
if (!JsxwUserAgent.isIE()) {
dummyPre = "<IMG width='" + width + "' height='0' " +
"j_type='dummy' " +
"style='background-color: red; position: relative; left: -" + width + ";'>";
}
this.istatus.push(false);
return this.cout(
"<TABLE id='" + id + "' class='tvNode' j_type='node' j_name='" + id + "'" +
" j_sel='f' j_state='normal' j_open='" + j_open + "'" +
" onMouseOver='JsxwTreeView.onOver(this)'" +
" onMouseOut='JsxwTreeView.onOut(this)'" +
" width='100%' border='0' cellpadding='0' cellspacing='0'><TR>" +
"<TD nowrap align='right' valign='top' width='" + width + "'>" +
pre + dummyPre +
"</TD>" +
"<TD nowrap width='" + JsxwTreeView.seperatorWidth + "'></TD>" +
"<TD nowrap align='left' valign='top' class='tvText' j_type='txt'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'" +
" onDblClick='JsxwTreeView.onDblClick(this)'>");
}
this.BeginNodeEnd = function(isOpen) {
var j_visible = isOpen ? "block" : "none";
return this.cout(
"</TD></TR></TABLE>" +
"<DIV class='tvSubPanel' j_type='subpanel' style='display:" +
j_visible + "'>");
}
this.BeginNode = function(id, text, isOpen, hasChildren, ofld, cfld) {
return this.BeginNodeBegin(id, isOpen, hasChildren, ofld, cfld) +
this.AddText(text) + this.BeginNodeEnd(isOpen);
}
this.EndNode = function() {
var s = "</DIV>";
this.istatus.pop();
return this.cout(s);
}
this.AddNode = function(id, text, ofld, cfld) {
return this.BeginNode(id, text, true, true, ofld, cfld) +
this.EndNode();
}
this.BeginLeaf = function(id, img) {
var pre = this.igetLeafActivePreamble(img);
var width = (this.istatus.depth + 2) * JsxwTreeView.imgWidth;
var dummyPre = "";
if (!JsxwUserAgent.isIE()) {
dummyPre = "<IMG width='" + width + "' height='0' " +
"j_type='dummy' " +
"style='background-color: red; position: relative; left: -" + width + ";'>";
}
return this.cout(
"<TABLE id='" + id + "' class='tvLeaf' j_type='leaf' j_name='" + id + "'" +
" j_sel='f' j_state='normal'" +
" onMouseOver='JsxwTreeView.onOver(this)'" +
" onMouseOut='JsxwTreeView.onOut(this)'" +
" width='100%' border='0' cellpadding='0' cellspacing='0'><TR>" +
"<TD nowrap align='right' valign='top' width='" + width + "'>" +
pre + dummyPre +
"</TD>" +
"<TD nowrap width='" + JsxwTreeView.seperatorWidth + "'></TD>" +
"<TD nowrap align='left' valign='top' class='tvText' j_type='txt'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'" +
" onDblClick='JsxwTreeView.onDblClick(this)'>");
}
this.EndLeaf = function() {
return this.cout("</TD></TR></TABLE>");
}
this.AddLeaf = function(id, text, img) {
return this.BeginLeaf(id, img) +
this.cout(text) + this.EndLeaf();
}
this.AddText = function(text) {
return this.cout(text);
}
this.redraw = function(o, text, img1, img2) {
var t, bNode, bSelected, bHasChildren, bOpen, bLast;
var nImg1 = null, nImg2 = null, nText = null;
t = JsxwTreeView.igetTree(o);
bNode = JsxwTreeView.isNode(o);
bSelected = t.j_objSel == o;
bHasChildren = (bNode && JsxwTreeView.ifirstChild(o) != null);
bOpen = (bNode && o.getAttribute("j_open") == "t");
bLast = JsxwTreeView.inext(o) != null;
nText = x.rows[0].cells[1];
for (var y=x.rows[0].cells[0].firstChild; y != null; y=y.nextSibling) {
var j_type = y.getAttribute("j_type");
if (bNode) {
if (j_type == "pin")
nImg1 = y;
else if (j_type == "folder") {
nImg2 = y;
break;
}
}
else if (j_type == "item") {
nImg1 = y; nImg2 = null;
break;
}
}
if (text != null && nText != null)
nText.innerHTML = text;
if (bNode) {
if (nImg2 != null) {
if (img1 != null)
nImg2.setAttribute("j_open", this.igetImgName(img1));
if (img2 != null)
nImg2.setAttribute("j_closed", this.igetImgName(img2));
}
}
else {
if (img1 != null && nImg1 != null) {
nImg1.src = this.igetImgName(img1);
}
}
JsxwTreeView.selectSetImage(o, bSelected);
}
this.create = function(id, name, bFillParent, imgOpenFolder, imgClosedFolder,
imgItem) {
var t = document.createElement("DIV");
t.outerHTML =
this.BeginTree(id, name, bFillParent, imgOpenFolder,
imgClosedFolder, imgItem) +
this.EndTree();
return t;
}
this.destroy = function(t) {
t.removeNode(true);
}
this.iupdateWidth = function(x, bRecursive) {
var w = (JsxwTreeView.getDepth(x) + 1) * JsxwTreeView.imgWidth;
x.rows[0].cells[0].style.width = w + "px";
if (!JsxwUserAgent.isIE()) {
for (var i = x.rows[0].cells[0].firstChild; i != null; i = i.nextSibling) {
if (i.getAttribute && i.getAttribute("j_type") == "dummy")
i.style.width = w + "px";
}
}
if (bRecursive) {
for (var i = JsxwTreeView.ifirstChild(x); i != null;
i = JsxwTreeView.inext(i))
this.iupdateWidth(i, bRecursive);
}
}
this.iinsertBefore = function(prnt, next, me, bRedraw) {
if (JsxwTreeView.isNode(prnt))
prnt = JsxwTreeView.isubPanel(prnt);
if (next != null) me = prnt.insertBefore(me, next);
else me = prnt.insertBefore(me, null);
if (bRedraw) {
this.redraw(prnt);
var o = JsxwTreeView.iprev(me);
if (o != null) this.redraw(o);
o = JsxwTreeView.inext(me);
if (o != null) this.redraw(o);
}
return me;
}
this.insertNodeBefore = function(prnt, next, id, text, imgOpenFolder, imgClosedFolder) {
var dummy = document.createElement("DIV");
var od = this.istatus.depth;
this.istatus.depth = JsxwTreeView.getDepth(prnt);
dummy.innerHTML = this.AddNode(id, text, imgOpenFolder,
imgClosedFolder);
this.istatus.depth = od;
var n = dummy.removeChild(dummy.firstChild);
n = this.iinsertBefore(prnt, next, n, false);
var m = dummy.removeChild(dummy.firstChild);
m = this.iinsertBefore(prnt, next, m, false);
var w = (JsxwTreeView.getDepth(n) + 1) * JsxwTreeView.imgWidth;
n.rows[0].cells[0].style.width = w + "px";
return n;
}
this.prependNode = function(prnt, id, text, imgOpenFolder,
imgClosedFolder) {
return this.insertNodeBefore(prnt, JsxwTreeView.ifirstChild(prnt),
id, text, imgOpenFolder,
imgClosedFolder);
}
this.appendNode = function(prnt, id, text, imgOpenFolder, imgClosedFolder) {
return this.insertNodeBefore(prnt, null, id, text, imgOpenFolder,
imgClosedFolder);
}
this.insertLeafBefore = function(prnt, next, id, text, imgItem) {
var dummy = document.createElement("DIV");
var od = this.istatus.depth;
this.istatus.depth = JsxwTreeView.getDepth(prnt);
dummy.innerHTML = this.AddLeaf(id, text, imgItem);
this.istatus.depth = od;
var l = dummy.removeChild(dummy.firstChild);
l = this.iinsertBefore(prnt, next, l, false);
var w = (JsxwTreeView.getDepth(l) + 1) * JsxwTreeView.imgWidth;
l.rows[0].cells[0].style.width = w + "px";
return l;
}
this.prependLeaf = function(prnt, id, text, imgItem) {
return this.insertLeafBefore(prnt, JsxwTreeView.ifristChild(prnt),
id, text, imgItem);
}
this.appendLeaf = function(prnt, id, text, imgItem) {
return this.insertLeafBefore(prnt, null, id, text, imgItem);
}
this.remove = function(o) {
var p = JsxwTreeView.isNode(o) ? JsxwTreeView.isubPanel(o) : null;
o = o.parentNode.removeChild(o, true);
if (p != null)
p = p.parentNode.removeChild(p, true);
return o;
}
this.moveBefore = function(prnt, next, me) {
if (!JsxwTreeView.isNode(me)) {
me = me.parentNode.removeChild(me, true);
me = this.iinsertBefore(prnt, next, me, false);
this.iupdateWidth(me, true);
return me;
}
else {
var sub = JsxwTreeView.isubPanel(me);
me = me.parentNode.removeChild(me, true);
sub = sub.parentNode.removeChild(sub, true);
me = this.iinsertBefore(prnt, next, me, false);
sub = this.iinsertBefore(prnt, next, sub, false);
this.iupdateWidth(me, true);
return me;
}
}
this.duplicate = function(me) {
var prnt = JsxwTreeView.iparent(me);
if (prnt == null) return null;
var nxt = JsxwTreeView.inext(me);
if (!JsxwTreeView.isNode(me)) {
var newMe = me.cloneNode(true);
newMe = this.iinsertBefore(prnt, nxt, newMe, false);
this.iupdateWidth(newMe, true);
return newMe;
}
else {
var sub = JsxwTreeView.isubPanel(me);
var newMe = me.cloneNode(true);
var newSub = sub.cloneNode(true);
newMe = this.iinsertBefore(prnt, nxt, newMe, false);
newSub = this.iinsertBefore(prnt, nxt, newSub, false);
this.iupdateWidth(newMe, true);
return newMe;
}
}
}
function JsxwTreeViewGeneratorIII() {
this.open = null;
this.closed = null;
this.item = null;
this.istatus = null;
this.cDoc = null;
this.Status = function() {
this.depth = 0;
this.states = new Array();
this.push = function(state) { this.states[this.depth++] = state; }
this.pop = function() {
if (this.depth <= 0) return false;
return this.states[--this.depth];
}
this.top = function() { return this.states[this.depth]; }
this.update = function(state) { this.states[this.depth] = state; }
this.clear = function() { this.depth = 0; this.states = new Array(); }
}
this.istatus = new this.Status();
this.cout = function(s) {
if (this.cDoc == null)
return s;
else {
this.cDoc += s;
return true;
}
}
this.igetImgName = function(n) {
if (JsxwTreeView.images[n] == null) return n;
var nn = JsxwTreeView.imageDir;
if (nn != "" && nn.charAt(nn.length - 1) != "/")
nn += "/";
return nn + JsxwTreeView.images[n];
}
this.BeginTree = function(bReturnImmediately, id, name, bFillParent,
imgOpenFolder, imgClosedFolder, imgItem) {
if (imgOpenFolder != null) this.open = imgOpenFolder;
else this.open = JsxwTreeView.images["folderOpen"];
if (imgClosedFolder != null) this.closed = imgClosedFolder;
else this.closed = JsxwTreeView.images["folderClosed"];
if (imgItem != null) this.item = imgItem;
else this.item = JsxwTreeView.images["item"];
this.istatus.clear();
var style = bFillParent ? "height:100%" : "";
if (bReturnImmediately)
this.cDoc = null;
else
this.cDoc = "";
return this.cout(
"<DIV id='" + id + "' class='tvPanel' nowrap j_type='tree' j_treeType='iii'" +
" j_name='" + escape(name) + "' j_objSel='' j_listeners=''" +
" j_useLine='' j_rootLine=''" +
" onSelectStart='return JsxwTreeView.onSelectStart()'" +
" style='" + style + "'>");
}
this.EndTree = function() {
var s = "</DIV>\n";
if (this.cDoc != null)
s = this.cDoc + s;
this.istatus.clear();
this.cDoc = null;
return s;
}
this.igetPreImage = function(n, b) {
var nn = this.igetImgName(n);
return "<IMG " + (b ? "class='tvImg'" : "class='tvImgI'") +
" border='0' " + "align='absmiddle' src='" + nn + "'";
}
this.igetNodeActivePreamble = function(isOpen, hasChildren, ofld,
cfld) {
var plus, minus;
var s = "";
if (ofld == null) ofld = "ofld";
if (cfld == null) cfld = "cfld";
plus = "pinr"; minus = "pind";
if (hasChildren) {
if (isOpen)
s += this.igetPreImage(minus, true);
else
s += this.igetPreImage(plus, true);
}
s += " j_type='pin'" + " j_plus='" + this.igetImgName(plus) + "'" +
" j_minus='" + this.igetImgName(minus) + "'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'>" +
this.igetPreImage(cfld, hasChildren) +
" j_type='folder'" +
" j_open='" + this.igetImgName(ofld) + "'" +
" j_closed='" + this.igetImgName(cfld) + "'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'>";
return s;
}
this.igetLeafActivePreamble = function(img) {
if (img == null) img = "item";
var s = this.igetPreImage(img, true) +
" j_type='item'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'>";
return s;
}
this.BeginNodeBegin = function(id, preAmble, isOpen, hasChildren,
ofld, cfld) {
var j_open = isOpen ? "t" : "f";
var j_visible = isOpen ? "block" : "none";
var width = (this.istatus.depth + 2) * JsxwTreeView.imgWidth;
var pre = this.igetNodeActivePreamble(isOpen, hasChildren, ofld,
cfld);
this.istatus.push(false);
return this.cout(
"<TABLE id='" + id + "' class='tvNode' j_type='node' j_name='" + id + "'" +
" j_sel='f' j_state='normal' j_open='" + j_open + "'" +
" onMouseOver='JsxwTreeView.onOver(this)'" +
" onMouseOut='JsxwTreeView.onOut(this)'" +
" width='100%' border='0' cellpadding='0' cellspacing='0'><TR>" +
"<TD nowrap align='center' valign='top' width='" + JsxwTreeView.preambleWidth + "'>" + preAmble + "</TD>" +
"<TD nowrap align='right' valign='top' width='" + width + "'>" +
pre +
"</TD>" +
"<TD nowrap width='" + JsxwTreeView.seperatorWidth + "'></TD>" +
"<TD nowrap align='left' valign='top' class='tvText' j_type='txt'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'" +
" onDblClick='JsxwTreeView.onDblClick(this)'>");
}
this.BeginNodeEnd = function(isOpen) {
var j_visible = isOpen ? "block" : "none";
return this.cout(
"</TD></TR></TABLE>" +
"<DIV class='tvSubPanel' j_type='subpanel' style='display:" + j_visible + "'>");
}
this.BeginNode = function(id, preAmble, text, isOpen, hasChildren,
ofld, cfld) {
return this.BeginNodeBegin(id, preAmble, isOpen, hasChildren, ofld,
cfld) +
this.AddText(text) + this.BeginNodeEnd(isOpen);
}
this.EndNode = function() {
var s = "</DIV>";
this.istatus.pop();
return this.cout(s);
}
this.AddNode = function(id, preAmble, text, ofld, cfld) {
return this.BeginNode(id, preAmble, text, false, false, ofld, cfld) +
this.EndNode();
}
this.BeginLeaf = function(id, preAmble, img) {
var pre = this.igetLeafActivePreamble(img);
var width = (this.istatus.depth + 2) * JsxwTreeView.imgWidth;
return this.cout(
"<TABLE id='" + id + "' class='tvLeaf' j_type='leaf' j_name='" + id + "'" +
" j_sel='f' j_state='normal'" +
" onMouseOver='JsxwTreeView.onOver(this)'" +
" onMouseOut='JsxwTreeView.onOut(this)'" +
" width='100%' border='0' cellpadding='0' cellspacing='0'><TR>" +
"<TD nowrap align='center' valign='top' width='" + JsxwTreeView.preambleWidth + "'>" + preAmble + "</TD>" +
"<TD nowrap align='right' valign='top' width='" + width + "'>" +
pre +
"</TD>" +
"<TD nowrap width='" + JsxwTreeView.seperatorWidth + "'></TD>" +
"<TD nowrap align='left' valign='top' class='tvText' j_type='txt'" +
" onMouseDown='JsxwTreeView.onDown(this)'" +
" onClick='JsxwTreeView.onClick(this)'" +
" onDblClick='JsxwTreeView.onDblClick(this)'>");
}
this.EndLeaf = function() {
return this.cout("</TD></TR></TABLE>");
}
this.AddLeaf = function(id, preAmble, text, img) {
return this.BeginLeaf(id, preAmble, img) +
this.cout(text) + this.EndLeaf();
}
this.AddText = function(text) {
return this.cout(text);
}
}
var JsxwTreeView = new JsxwTreeView();
var JsxwTreeViewGenerator = new JsxwTreeViewGenerator();
var JsxwTreeViewGeneratorII = new JsxwTreeViewGeneratorII();
var JsxwTreeViewGeneratorIII = new JsxwTreeViewGeneratorIII();
