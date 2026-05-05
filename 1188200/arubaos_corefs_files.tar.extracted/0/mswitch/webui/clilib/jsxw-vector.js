var nvo = 0;
function JsxwVector() {
this.dumbLineDom = function(parent, next, sx, sy, tx, ty, thickness,
color, clockWise) {
}
this.isetPixelDom = function(parent, next, x, y, thickness, color) {
var n = document.createElement("IMG");
n._o_type = "pixel";
n._o_x = x;
n._o_y = y;
n.style.borderWidth = "0px";
n.style.position = "absolute";
n.style.backgroundColor = color;
n.style.left = x - (thickness >> 1);
n.style.top = y - (thickness >> 1);
n.style.width = thickness;
n.style.height = thickness;
n = parent.insertBefore(n, next);
nvo++;
return n;
}
this.isetPixelHtml = function(parent, next, x, y, thickness, color) {
var w, h;
x -= (thickness >> 1);
y -= (thickness >> 1);
w = thickness;
h = thickness;
nvo++;
return "<IMG _o_type='pixel' _o_x='" + x + "' _o_y='" + y + "' " +
"style='border:0px;position:absolute;" +
"background-color:" + color + ";left: " + x + ";" +
"top:" + y + ";width:" + w + ";height:" + h + "'>";
}
this.iline = function(parent, next, sx, sy, tx, ty, thickness, color) {
var out, isetPixel;
if (parent != null) {
out = new Array();
isetPixel = this.isetPixelDom;
}
else {
out = "";
isetPixel = this.isetPixelHtml;
}
var dx = tx - sx, dy = ty - sy;
if (dx < 0) dx = -dx;
if (dy < 0) dy = -dy;
var xinc = sx > tx ? -1 : 1;
var yinc = sy > ty ? -1 : 1;
if (dx >= dy) {
var dpr = dy * 2;
var dpru = dpr - dx * 2;
var p = dpr - dx;
for ( ; dx >= 0; dx--) {
if (parent != null)
out[out.length] = isetPixel(parent, next, sx, sy,
thickness, color);
else
out += isetPixel(parent, next, sx, sy, thickness,
color);
if (p > 0) {
sx += xinc;
sy += yinc;
p += dpru;
}
else {
sx += xinc;
p += dpr;
}
}
}
else {
var dpr = dx * 2;
var dpru = dpr - dy * 2;
var p = dpr - dy;
for ( ; dy >= 0; dy--) {
if (parent != null)
out[out.length] = isetPixel(parent, next, sx, sy,
thickness, color);
else
out += isetPixel(parent, next, sx, sy, thickness,
color);
if (p > 0) {
sx += xinc;
sy += yinc;
p += dpru;
}
else {
sy += yinc;
p += dpr;
}
}
}
return out;
}
this.lineHtml = function(sx, sy, tx, ty, thickness, color) {
return this.iline(null, null, sx, sy, tx, ty, thickness, color);
}
this.lineDom = function(parent, next, sx, sy, tx, ty, thickness,
color) {
return this.iline(parent, next, sx, sy, tx, ty, thickness, color);
}
this.iellipse = function(parent, next, ox, oy, rx, ry, thickness,
color) {
var out, isetPixel;
if (parent != null) {
out = new Array();
isetPixel = this.isetPixelDom;
}
else {
out = "";
isetPixel = this.isetPixelHtml;
}
var t1 = rx * rx, t2 = t1 << 1, t3 = t2 << 1;
var t4 = ry * ry, t5 = t4 << 1, t6 = t5 << 1;
var t7 = rx * t5, t8 = t7 << 1, t9 = 0;
var d1 = t2 - t7 + (t4 >> 1);
var d2 = (t1 >> 1) - t8 + t5;
var x = rx, y = 0;
while (d2 < 0) {
if (parent != null) {
out[out.length] = isetPixel(parent, next, ox+x, oy+y,
thickness, color);
out[out.length] = isetPixel(parent, next, ox+x, oy-y,
thickness, color);
out[out.length] = isetPixel(parent, next, ox-x, oy+y,
thickness, color);
out[out.length] = isetPixel(parent, next, ox-x, oy-y,
thickness, color);
}
else {
out += isetPixel(parent, next, ox+x, oy+y, thickness,
color);
out += isetPixel(parent, next, ox+x, oy-y, thickness,
color);
out += isetPixel(parent, next, ox-x, oy+y, thickness,
color);
out += isetPixel(parent, next, ox-x, oy-y, thickness,
color);
}
y++;
t9 += t3;
if (d1 < 0) {
d1 += t9 + t2;
d2 += t9;
}
else {
x--;
t8 -= t6;
d1 += t9 + t2 - t8;
d2 += t9 + t5 - t8;
}
}
do {
if (parent != null) {
out[out.length] = isetPixel(parent, next, ox+x, oy+y,
thickness, color);
out[out.length] = isetPixel(parent, next, ox+x, oy-y,
thickness, color);
out[out.length] = isetPixel(parent, next, ox-x, oy+y,
thickness, color);
out[out.length] = isetPixel(parent, next, ox-x, oy-y,
thickness, color);
}
else {
out += isetPixel(parent, next, ox+x, oy+y, thickness,
color);
out += isetPixel(parent, next, ox+x, oy-y, thickness,
color);
out += isetPixel(parent, next, ox-x, oy+y, thickness,
color);
out += isetPixel(parent, next, ox-x, oy-y, thickness,
color);
}
x--;
t8 -= t6;
if (d2 < 0) {
y++;
t9 += t3;
d2 += t9 + t5 - t8;
}
else
d2 += t5 - t8;
} while (x >= 0);
return out;
}
this.ellipseHtml = function(ox, oy, rx, ry, thickness, color) {
return this.iellipse(null, null, ox, oy, rx, ry, thickness, color);
}
this.ellipseDom = function(parent, next, ox, oy, rx, ry, thickness,
color) {
return this.iellipse(parent, next, ox, oy, rx, ry, thickness,
color);
}
this.ibezier = function(parent, next, x1, y1, x2, y2, x3, y3, x4, y4,
thickness, color) {
}
this.bezierHtml = function(x1, y1, x2, y2, x3, y3, x4, y4, thickness,
color) {
return ibezier(null, null, x1, y1, x2, y2, x3, y3, x4, y4,
thickness, color);
}
this.bezierDom = function(parent, next, x1, y1, x2, y2, x3, y3,
x4, y4, thickness, color) {
return ibezier(parent, next, x1, y1, x2, y2, x3, y3, x4, y4,
thickness, color);
}
}
JsxwVector = new JsxwVector();
function JsxwSimpleVector() {
this.CW = 0x01;
this.CCW = 0x02;
this.BEGINNING_ARROW = 0x04;
this.ENDING_ARROW = 0x08;
this.ARROW = this.BEGINNING_ARROW | this.ENDING_ARROW;
this.NORTH = 0x10;
this.EAST = 0x20;
this.SOUTH = 0x40;
this.WEST = 0x80;
this.NORTHEAST = this.NORTH | this.EAST;
this.NORTHWEST = this.NORTH | this.WEST;
this.SOUTHEAST = this.SOUTH | this.EAST;
this.SOUTHWEST = this.SOUTH | this.WEST;
if (JsxwUserAgent.isGecko()) {
this.btag = "<SPAN ";
this.etag = "</SPAN>";
}
else {
this.btag = "<IMG ";
this.etag = "";
}
this.arrowHtml = function(width, style, dir, x, y) {
var s = "";
var w = (width & 0x01) == 0 ? 2 : 1;
var w2 = ((width + 2) >> 1) + (w & 0x01);
switch (dir) {
case this.NORTH:
while (w2-- > 0) {
s += this.btag + "style='" + style +
";position:absolute;" +
"border:0;left:" + x + ";top:" + y + ";" +
"width:" + w + ";height:" + 1 + ";'>" + this.etag;
x--; y++;
w += 2;
}
break;
case this.EAST:
while (w2-- > 0) {
s += this.btag + "style='" + style +
";position:absolute;" +
"border:0;left:" + x + ";top:" + y + ";" +
"width:" + 1 + ";height:" + w + ";'>" + this.etag;
x--; y--;
w += 2;
}
break;
case this.SOUTH:
while (w2-- > 0) {
s += this.btag + "style='" + style +
";position:absolute;" +
"border:0;left:" + x + ";top:" + y + ";" +
"width:" + w + ";height:" + 1 + ";'>" + this.etag;
x--; y--;
w += 2;
}
break;
case this.WEST:
while (w2-- > 0) {
s += this.btag + "style='" + style +
";position:absolute;" +
"border:0;left:" + x + ";top:" + y + ";" +
"width:" + 1 + ";height:" + w + ";'>" + this.etag;
x++; y--;
w += 2;
}
break;
}
return s;
}
this.barHtml = function(sx, sy, ex, ey, style) {
return this.btag + "style='" + style + ";position:absolute;" +
"border:0;left:" + sx + ";" + "top:" + sy + ";" +
"width:" + (ex - sx + 1) + ";" +
"height:" + (ey - sy + 1) + ";'>" + this.etag;
}
this.lineHtml = function(width, style, flag, sx, sy, ex, ey) {
var s = "";
var aw = width + 2;
var w2 = ((aw + 2) >> 1) + (aw & 0x01);
var dir = 0;
if (sx < ex) dir |= this.EAST;
else if (sx > ex) dir |= this.WEST;
if (sy < ey) dir |= this.SOUTH;
else if (sy > ey) dir |= this.NORTH;
switch (dir) {
case this.NORTH:
if (flag & this.BEGINNING_ARROW) {
s += this.arrowHtml(aw, style, this.SOUTH, sx, sy);
sy -= w2;
}
if (flag & this.ENDING_ARROW) {
s += this.arrowHtml(aw, style, this.NORTH, ex, ey);
ey += w2;
}
if (sy > ey) {
var xx = ex - (width >> 1);
s += this.barHtml(xx, ey, xx + width - 1, sy, style);
}
break;
case this.NORTHEAST:
if (flag & this.CCW) {
if (flag & this.BEGINNING_ARROW) {
s += this.arrowHtml(aw, style, this.WEST, sx, sy);
sx += w2;
}
if (flag & this.ENDING_ARROW) {
s += this.arrowHtml(aw, style, this.NORTH, ex, ey);
ey += w2;
}
if (sx < ex) {
var xx = ex + (width >> 1), yy = sy - (width >> 1);
s += this.barHtml(sx, yy, xx, yy + width - 1, style);
}
if (sy > ey) {
var xx = ex - (width >> 1);
s += this.barHtml(xx, ey, xx + width - 1, sy, style);
}
}
else {
if (flag & this.BEGINNING_ARROW) {
s += this.arrowHtml(aw, style, this.SOUTH, sx, sy);
sy -= w2;
}
if (flag & this.ENDING_ARROW) {
s += this.arrowHtml(aw, style, this.EAST, ex, ey);
ex -= w2;
}
if (sy > ey) {
var xx = sx - (width >> 1), yy = ey - (width >> 1);
s += this.barHtml(xx, yy, xx + width - 1, sy, style);
}
if (sx < ex) {
var yy = ey - (width >> 1);
s += this.barHtml(sx, yy, ex, yy + width - 1, style);
}
}
break;
case this.EAST:
if (flag & this.BEGINNING_ARROW) {
s += this.arrowHtml(aw, style, this.WEST, sx, sy);
sx += w2;
}
if (flag & this.ENDING_ARROW) {
s += this.arrowHtml(aw, style, this.EAST, ex, ey);
ex -= w2;
}
if (sx < ex) {
var yy = ey - (width >> 1);
s += this.barHtml(sx, yy, ex, yy + width - 1, style);
}
break;
case this.SOUTHEAST:
if (flag & this.CCW) {
if (flag & this.BEGINNING_ARROW) {
s += this.arrowHtml(aw, style, this.NORTH, sx, sy);
sy += w2;
}
if (flag & this.ENDING_ARROW) {
s += this.arrowHtml(aw, style, this.EAST, ex, ey);
ex -= w2;
}
if (sy < ey) {
var xx = sx - (width >> 1), yy = ey + (width >> 1);
s += this.barHtml(xx, sy, xx + width - 1, yy, style);
}
if (sx < ex) {
var yy = ey - (width >> 1);
s += this.barHtml(sx, yy, ex, yy + width - 1, style);
}
}
else {
if (flag & this.BEGINNING_ARROW) {
s += this.arrowHtml(aw, style, this.WEST, sx, sy);
sx += w2;
}
if (flag & this.ENDING_ARROW) {
s += this.arrowHtml(aw, style, this.SOUTH, ex, ey);
ey -= w2;
}
if (sx < ex) {
var xx = ex + (width >> 1), yy = sy - (width >> 1);
s += this.barHtml(sx, yy, xx, yy + width - 1, style);
}
if (sy < ey) {
var xx = ex - (width >> 1);
s += this.barHtml(xx, sy, xx + width - 1, ey, style);
}
}
break;
case this.SOUTH:
if (flag & this.BEGINNING_ARROW) {
s += this.arrowHtml(aw, style, this.NORTH, sx, sy);
sy += w2;
}
if (flag & this.ENDING_ARROW) {
s += this.arrowHtml(aw, style, this.SOUTH, ex, ey);
ey -= w2;
}
if (sy < ey) {
var xx = sx - (width >> 1);
s += this.barHtml(xx, sy, xx + width - 1, ey, style);
}
break;
case this.SOUTHWEST:
if (flag & this.CCW) {
if (flag & this.BEGINNING_ARROW) {
s += this.arrowHtml(aw, style, this.EAST, sx, sy);
sx -= w2;
}
if (flag & this.ENDING_ARROW) {
s += this.arrowHtml(aw, style, this.SOUTH, ex, ey);
ey -= w2;
}
if (sx > ex) {
var xx = ex - (width >> 1), yy = sy - (width >> 1);
s += this.barHtml(xx, yy, sx, yy + width - 1, style);
}
if (sy < ey) {
var xx = ex - (width >> 1);
s += this.barHtml(xx, sy, xx + width - 1, ey, style);
}
}
else {
if (flag & this.BEGINNING_ARROW) {
s += this.arrowHtml(aw, style, this.NORTH, sx, sy);
sy += w2;
}
if (flag & this.ENDING_ARROW) {
s += this.arrowHtml(aw, style, this.WEST, ex, ey);
ex += w2;
}
if (sy < ey) {
var xx = sx - (width >> 1), yy = ey + (width >> 1);
s += this.barHtml(xx, sy, xx + width - 1, yy, style);
}
if (sx > ex) {
var yy = ey - (width >> 1);
s += this.barHtml(ex, yy, sx, yy + width - 1, style);
}
}
break;
case this.WEST:
if (flag & this.BEGINNING_ARROW) {
s += this.arrowHtml(aw, style, this.EAST, sx, sy);
sx -= w2;
}
if (flag & this.ENDING_ARROW) {
s += this.arrowHtml(aw, style, this.WEST, ex, ey);
ex += w2;
}
if (sx > ex) {
var yy = ey - (width >> 1);
s += this.barHtml(ex, yy, sx, yy + width - 1, style);
}
break;
case this.NORTHWEST:
if (flag & this.CCW) {
if (flag & this.BEGINNING_ARROW) {
s += this.arrowHtml(aw, style, this.SOUTH, sx, sy);
sy -= w2;
}
if (flag & this.ENDING_ARROW) {
s += this.arrowHtml(aw, style, this.WEST, ex, ey);
ex += w2;
}
if (sy > ey) {
var xx = sx - (width >> 1), yy = ey - (width >> 1);
s += this.barHtml(xx, yy, xx + width - 1, sy, style);
}
if (sx > ex) {
var yy = ey - (width >> 1);
s += this.barHtml(ex, yy, sx, yy + width - 1, style);
}
}
else {
if (flag & this.BEGINNING_ARROW) {
s += this.arrowHtml(aw, style, this.EAST, sx, sy);
sx -= w2;
}
if (flag & this.ENDING_ARROW) {
s += this.arrowHtml(aw, style, this.NORTH, ex, ey);
ey += w2;
}
if (sx > ex) {
var xx = ex - (width >> 1), yy = sy - (width >> 1);
s += this.barHtml(xx, yy, sx, yy + width - 1, style);
}
if (sy > ey) {
var xx = ex - (width >> 1);
s += this.barHtml(xx, ey, xx + width - 1, sy, style);
}
}
break;
}
return s;
}
this.polyLineHtml = function(width, style, flag, pts) {
var s = "", f, dir, sx, sy, ex, ey;
var aw = width + 2;
var w2 = ((aw + 2) >> 1) + (aw & 0x01);
for (var i = 0; i <= pts.length - 4; i += 2) {
f = flag;
if (i != 0) f &= ~this.BEGINNING_ARROW;
if (i != pts.length - 4) f &= ~this.ENDING_ARROW;
dir = 0;
sx = pts[i]; sy = pts[i + 1]; ex = pts[i + 2]; ey = pts[i + 3];
if (sx < ex) dir |= this.EAST;
else if (sx > ex) dir |= this.WEST;
if (sy < ey) dir |= this.SOUTH;
else if (sy > ey) dir |= this.NORTH;
s += this.lineHtml(width, style, f, sx, sy, ex, ey);
}
return s;
}
}
JsxwSimpleVector = new JsxwSimpleVector();
