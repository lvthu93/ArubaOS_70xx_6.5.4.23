function JsxwTableHelper() {
this.init = function(t, leadingRows, checkName) {
if (t.o_clear == this._o_clear) return;
t._o_checkName = checkName;
t._o_leadingRows = leadingRows;
t._o_clear = this._o_clear;
t._o_new = this._o_new;
t._o_dup = this._o_dup;
t._o_getRowStyle = this._o_getRowStyle;
t._o_isSelected = this._o_isSelected;
t._o_remove = this._o_remove;
t._o_removeSelected = this._o_removeSelected;
t._o_move = this._o_move;
t._o_select = this._o_select;
t._o_selectAll = this._o_selectAll;
t._o_getSelected = this._o_getSelected;
t._o_resetStyles = this._o_resetStyles;
t._o_getLength = this._o_getLength;
t._o_indexFromRowIndex = this._o_indexFromRowIndex;
t._o_indexToRowIndex = this._o_indexToRowIndex;
t._o_iretrieve = this._o_iretrieve;
t._o_iretrieveAll = this._o_iretrieveAll;
t._o_iget = this._o_iget;
t._o_iset = this._o_iset;
t._o_iedit = this._o_iedit;
t._o_isave = this._o_isave
t._o_icancel = this._o_icancel;
}
this.getTable = function(x) {
for (x = x.parentNode; x != null; x = x.parentNode)
if (x.tagName && x.tagName.toUpperCase() == "TABLE")
return x;
return null;
}
this.getTR = function(x) {
for (x = x.parentNode; x != null; x = x.parentNode)
if (x.tagName.toUpperCase() == "TR")
return x;
return null;
}
this.getTD = function(x) {
for (x = x.parentNode; x != null; x = x.parentNode)
if (x.tagName.toUpperCase() == "TD")
return x;
return null;
}
this.rowCopy = function(dst, src) {
for (var i = 0; i < src.cells.length; i++) {
var sc = src.cells[i];
var dc = dst.insertCell(i);
if (JsxwUserAgent.isIE()) {
dc.align = sc.align;
dc.className = sc.className;
dc.colSpan = sc.colSpan;
dc.noWrap = sc.noWrap;
dc.rowSpan = sc.rowSpan;
dc.vAlign = sc.vAlign;
dc.width = sc.width;
dc.height = sc.height;
}
if (JsxwUserAgent.isIE()) {
for (var j = sc.firstChild; j != null; j = j.nextSibling)
dc.appendChild(j.cloneNode(true));
}
else {
dc.innerHTML = sc.innerHTML;
}
}
}
this._o_getRowStyle = function(t, ix) {
if (ix < 0 || ix >= t.rows.length) return null;
var s = t._o_isSelected(t.rows[ix]);
for (var i = ix - 1; i >= 0; i--) {
if (t.rows[i].getAttribute("_o_rowType") == "normal" &&
t.rows[i].style.display != "none") {
if (t.rows[i].className.indexOf("odd") >= 0)
return s ? "row-even-selected" : "row-even";
else
return s ? "row-odd-selected" : "row-odd";
}
}
return s ? "row-odd-selected" : "row-odd";
}
this._o_clear = function() {
for (var i = 0; i < this.rows.length; i++) {
if (this.rows[i].getAttribute("_o_rowType") == "normal") {
this.deleteRow(i);
i--;
}
}
}
this._o_new = function(ix) {
if (ix == null || ix < 0) ix = this.rows.length;
for (var i = 0; i < this.rows.length; i++) {
if (this.rows[i].getAttribute("_o_rowType") == "template") {
var or = this.rows[i];
var nr = this.insertRow(ix);
JsxwTableHelper.rowCopy(nr, or);
nr.setAttribute("_o_rowType", "normal");
this._o_resetStyles();
return nr;
}
}
var r = this.insertRow(ix);
r.setAttribute("_o_rowType", "normal");
this._o_resetStyles();
return r;
}
this._o_dup = function(which, before) {
if (which < 0 || which >= this.rows.length) return null;
if (before == null || before < 0) before = this.rows.length;
var or = this.rows[which];
var nr = this.insertRow(before);
JsxwTableHelper.rowCopy(nr, or);
nr.setAttribute("_o_rowType", "normal");
this._o_resetStyles();
return nr;
}
this._o_remove = function(ix) {
if (ix < 0 || ix >= this.rows.length) return;
this.deleteRow(ix);
this._o_resetStyles();
}
this._o_isSelected = function(r) {
if (typeof(r._o_check) != "undefined" && r._o_check != null &&
r._o_check.parentNode.parentNode == r) {
return r._o_check.checked;
}
r._o_check = null;
for (var i = 0; i < r.cells.length; i++) {
var c = r.cells[i];
for (var x = c.firstChild; x != null; x = x.nextSibling) {
if (!x.getAttribute) continue;
else if (x.getAttribute("name") == this._o_checkName) {
if (typeof(x.checked) == "boolean") {
r._o_check = x;
return x.checked;
}
else
return false;
}
}
}
return false;
}
this._o_removeSelected = function() {
var n = 0;
for (var i = 0; i < this.rows.length; i++) {
if (this._o_isSelected(this.rows[i])) {
this.deleteRow(i);
i--;
n++;
}
}
if (n > 0) this._o_resetStyles();
}
this._o_move = function(dst, src) {
if (src < 0 || src >= this.rows.length) return;
if (dst < 0 || dst > this.rows.length) dst = this.rows.length;
var or = this.rows[src];
var nr = this.insertRow(dst);
JsxwTableHelper.rowCopy(nr, or);
nr.setAttribute("_o_rowType", "normal");
if (this._o_isSelected(or))
this._o_select(nr.rowIndex, true);
this.deleteRow(or.rowIndex);
this._o_resetStyles();
}
this._o_select = function(ix, bSelect) {
if (ix < 0 || ix >= this.rows.length) return;
if (bSelect == null) bSelect = true;
var r = this.rows[ix];
if (typeof(r._o_check) != "undefined" && r._o_check != null &&
r._o_check.parentNode.parentNode == r) {
r._o_check.checked = bSelect;
r.className = this._o_getRowStyle(this, r.rowIndex);
return;
}
r._o_check = null;
for (var i = 0; r._o_check == null && i < r.cells.length; i++) {
var c = r.cells[i];
for (var x = c.firstChild; x != null; x = x.nextSibling) {
if (!x.getAttribute) continue;
if (x.getAttribute("name") == this._o_checkName) {
if (typeof(x.checked) == "boolean") {
r._o_check = x;
r._o_check.checked = bSelect;
r.className = this._o_getRowStyle(
this, r.rowIndex);
}
return;
}
}
}
}
this._o_selectAll = function(bSelect) {
for (var i = 0; i < this.rows.length; i++) {
if (this.rows[i].getAttribute("_o_rowType") == "normal" &&
this.rows[i].style.display != "none") {
this._o_select(i, bSelect);
}
}
}
this._o_getSelected = function() {
var ixs = new Array();
for (var i = 0; i < this.rows.length; i++) {
if (this._o_isSelected(this.rows[i])) {
ixs[ixs.length] = i;
}
}
return ixs.length > 0 ? ixs : null;
}
this._o_resetStyles = function() {
var oe = 0;
for (var i = 0; i < this.rows.length; i++) {
var r = this.rows[i];
if (r.getAttribute("_o_rowType") == "normal" &&
r.style.display != "none") {
oe++;
var cls;
if ((oe & 0x01) == 1) {
if (this._o_isSelected(r))
cls = "row-odd-selected";
else
cls = "row-odd";
}
else {
if (this._o_isSelected(r))
cls = "row-even-selected";
else
cls = "row-even";
}
r.className = cls;
}
}
}
this._o_getLength = function() {
var n = 0;
for (var i = 0; i < this.rows.length; i++) {
if (this.rows[i].getAttribute("_o_rowType") == "normal")
n++;
}
return n;
}
this._o_indexFromRowIndex = function(rowIndex) {
if (this._o_leadingRows && this._o_leadingRows > 0)
return rowIndex - this._o_leadingRows;
else
return rowIndex;
}
this._o_indexToRowIndex = function(index) {
if (this._o_leadingRows && this._o_leadingRows > 0)
return index + this._o_leadingRows;
else
return rowIndex;
}
this.PanelInputPair = function(panel, input) {
this.panel = panel;
this.input = input;
}
this._o_iretrieve = function(name, r) {
var panel = null, input = null;
var i = 0, eix = this.rows.length - 1;
if (r != null) i = eix = r.rowIndex;
for ( ; (panel == null || input == null) && i <= eix; i++) {
for (var j = 0;
(panel == null || input == null) &&
j < this.rows[i].cells.length;
j++) {
for (var c = this.rows[i].cells[j].firstChild;
c != null;
c = c.nextSibling) {
var n;
if (!c.getAttribute ||
(n = c.getAttribute("name")) == null)
continue;
else if (n == ".panel." + name)
panel = c;
else if (n == ".input." + name)
input = c;
}
}
}
if (panel == null && input == null) return null;
return new JsxwTableHelper.PanelInputPair(panel, input);
}
this._o_iretrieveAll = function(r) {
var panels = new Array();
var inputs = new Array();
var names = new Array();
var i = 0, eix = this.rows.length - 1;
if (r != null) i = eix = r.rowIndex;
for ( ; i <= eix; i++) {
for (var j = 0; j < this.rows[i].cells.length; j++) {
for (var c = this.rows[i].cells[j].firstChild; c != null;
c = c.nextSibling) {
var n;
if (!c.getAttribute ||
(n = c.getAttribute("name")) == null) continue;
else if (n.indexOf(".panel.") == 0) {
panels[n.substr(7)] = c;
names[n.substr(7)] = true;
}
else if (n.indexOf(".input.") == 0) {
inputs[n.substr(7)] = c;
names[n.substr(7)] = true;
}
}
}
}
var l = new Array();
for (var i in names) {
if (panels[i] != null || inputs[i] != null) {
l[i] = new JsxwTableHelper.PanelInputPair(
panels[i], inputs[i]);
l.length++;
}
}
return l.length <= 0 ? null : l;
}
this._o_iget = function(a, b) {
var p, i;
if (typeof(a) == "string") {
if ((p = this._o_iretrieve(a, b)) == null)
return null;
i = p.input; p = p.panel;
}
else { p = a; i = b; }
if (p == null && i == null) return null;
if (p != null && p.style.display != "none") {
return p.value;
}
else if (i != null && i.style.display != "none") {
return i.value;
}
else {
return p.value;
}
}
this._o_iset = function(a, b, c) {
var p, i, v;
if (typeof(a) == "string") {
if ((p = this._o_iretrieve(a, c)) == null) return;
i = p.input; p = p.panel; v = b;
}
else {
p = a; i = b; v = c;
}
if (p == null && i == null) return;
if (p != null) {
p.value = v;
p.innerHTML = v;
}
if (i != null) {
if (i.tagName.toUpperCase() != "SELECT") {
i.value = v;
i.setAttribute("value", v);
}
else {
for (var ix = 0; ix < i.options.length; ix++) {
if (i.options[ix].value == v) {
i.selectedIndex = ix;
break;
}
}
}
}
}
this._o_iedit = function(a, b) {
var p, i, v;
if (typeof(a) == "string") {
if ((p = this._o_iretrieve(a, b)) == null)
return;
i = p.input; p = p.panel;
}
else {
p = a; i = b;
}
if (p == null && i == null) return;
v = p.innerHTML;
if (i.tagName.toUpperCase() != "SELECT") {
i.value = v;
i.setAttribute("value", v);
}
else {
for (var ix = 0; ix < i.options.length; ix++) {
if (i.options[ix].value == v) {
i.selectedIndex = ix;
break;
}
}
}
p.style.display = "none";
i.style.display = "inline";
}
this._o_isave = function(a, b) {
var p, i;
if (typeof(a) == "string") {
if ((p = this._o_iretrieve(a, b)) == null)
return;
i = p.input; p = p.panel;
}
else {
p = a; i = b;
}
if (p == null && i == null) return;
p.value = i.value;
p.innerHTML = i.value;
p.style.display = "inline";
i.style.display = "none";
}
this._o_icancel = function(a, b) {
var p, i;
if (typeof(a) == "string") {
if ((p = this._o_iretrieve(a, b)) == null)
return;
i = p.input; p = p.panel;
}
else {
p = a; i = b;
}
if (p == null && i == null) return;
p.style.display = "inline";
i.style.display = "none";
}
this.checkSelect = function(x) {
var t, r;
if ((t = JsxwTableHelper.getTable(x)) == null ||
(r = JsxwTableHelper.getTR(x)) == null) return;
t._o_select(r.rowIndex, x.checked);
if (x.checked && r._o_check &&
r._o_check.type.toLowerCase() == "radio") {
for (var i = 0; i < t.rows.length; i++) {
if (i == r.rowIndex) continue;
if (t.rows[i].getAttribute("_o_rowType") == "normal" &&
t.rows[i].style.display != "none") {
t._o_select(i, false);
}
}
}
}
this.checkSelectAll = function(x) {
var t;
if ((t = JsxwTableHelper.getTable(x)) == null) return;
t._o_selectAll(x.checked);
}
this.checkCompanionSelect = function(x) {
for (var i = x.previousSibling; i != null; i = i.previousSibling) {
if (i.tagName && i.tagName.toUpperCase() == "INPUT" &&
(i.type.toUpperCase() == "CHECKBOX" ||
i.type.toUpperCase() == "RADIO")) {
i.click();
return;
}
}
}
}
JsxwTableHelper = new JsxwTableHelper();
