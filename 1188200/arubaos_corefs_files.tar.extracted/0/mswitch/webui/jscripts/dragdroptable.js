var cTbl = null;
var moved = false;
function ddTbl() {
this.dObj = null;
this.mouseOffset = null;
this.table = null;
this.oY = 0;
this.initDragDropTbl = function(table) {
this.table = table;
var tblRows = table.tBodies[0].rows;
for (var k=1; k<tblRows.length; k++) {
var dontDrag = tblRows[k].getAttribute("DontDrag")
if (dontDrag == null || dontDrag == "undefined") {
this.mkDrag(tblRows[k]);
}
}
}
this.getMXY = function(tar, env){
env = env || window.event;
var dPos   = this.getElePos(tar);
var mPos   = this.mouseXY(env);
return {x:mPos.x - dPos.x, y:mPos.y - dPos.y};
}
this.mkDrag = function(ele) {
if(!ele) return;
var _this = this;
ele.onmousedown = function(env) {
var tar = getEvtSrc(env);
if (tar.tagName == 'INPUT' || tar.tagName == 'SELECT') return true;
cTbl = _this;
_this.dObj  = this;
_this.mouseOffset = _this.getMXY(this, env);
return false;
}
ele.style.cursor = "n-resize";
}
this.cRowDrop = function(tbl, dRow, mvd) {
}
this.getElePos = function(ele){
var lft = 0;
var tp  = 0;
if (ele.offsetHeight == 0) {
ele = ele.firstChild;
}
while (ele.offsetParent){
lft += ele.offsetLeft;
tp  += ele.offsetTop;
ele  = ele.offsetParent;
}
lft += ele.offsetLeft;
tp  += ele.offsetTop;
return {x:lft, y:tp};
}
this.mouseXY = function(env){
if(env.pageX || env.pageY){
return {x:env.pageX, y:env.pageY};
}
return {
x:env.clientX + document.body.scrollLeft - document.body.clientLeft,
y:env.clientY + document.body.scrollTop  - document.body.clientTop
};
}
this.getTargetRow2Drop = function(y) {
var tblRows = this.table.tBodies[0].rows;
for (var k=0; k<tblRows.length; k++) {
var tblRow = tblRows[k];
var dontDrop = tblRow.getAttribute("DontDrop");
if (dontDrop == null || dontDrop == "undefined") {
var tblRowY    = this.getElePos(tblRow).y;
var tblRowHeight = parseInt(tblRow.offsetHeight)/2;
if (tblRow.offsetHeight == 0) {
tblRowY = this.getElePos(tblRow.firstChild).y;
tblRowHeight = parseInt(tblRow.firstChild.offsetHeight)/2;
}
if ((y > tblRowY - tblRowHeight) && (y < (tblRowY + tblRowHeight))) {
return tblRow;
}
}
}
return null;
}
}
function getEvtSrc(evt) {
if (window.event) {
evt = window.event;
return evt.srcElement;
} else {
return evt.target;
}
}
function omup(env){
if (cTbl && cTbl.dObj) {
var dRow = cTbl.dObj;
cTbl.cRowDrop(cTbl.table, dRow, moved);
cTbl = null;
moved = false;
}
if (env.stopPropagation)
env.stopPropagation();
else
env.cancelBubble = true;
}
function ommove(env){
if (cTbl && cTbl.dObj) {
env   = env || window.event;
var mPos = cTbl.mouseXY(env);
var y = mPos.y - cTbl.mouseOffset.y;
if (y != cTbl.oldY) {
var mDown = y > cTbl.oldY;
cTbl.oldY = y;
cTbl.dObj.style.border = "2px solid #A0A0A0";
var cRow = cTbl.getTargetRow2Drop(y);
if (cRow) {
if (mDown && cTbl.dObj != cRow) {
cTbl.dObj.parentNode.insertBefore(cTbl.dObj, cRow.nextSibling);
moved = true;
} else if (! mDown && cTbl.dObj != cRow) {
cTbl.dObj.parentNode.insertBefore(cTbl.dObj, cRow);
moved = true;
}
}
}
if (env.stopPropagation)
env.stopPropagation();
else
env.cancelBubble = true;
return false;
}
}
