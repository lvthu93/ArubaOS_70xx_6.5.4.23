this.LineSegment = function(sx, sy, ex, ey) {
this.sx = sx; this.sy = sy; this.ex = ex; this.ey = ey;
}
function Polygon() {
this.CIRCULAR_POLYGON_MIN_ANGLE = 30;
this.SLOPE_THRESHOLD = 0.0000001;
this.POINT_THRESHOLD = 0.0000001;
this.nalign = 3;
this.ls = new Array();
this.sx = Number.MAX_VALUE;
this.sy = Number.MAX_VALUE;
this.ex = Number.MIN_VALUE;
this.ey = Number.MIN_VALUE;
this.iss = function(d1, d2) {
var d = d1 - d2;
if (d < 0) d = -d;
return d <= this.SLOPE_THRESHOLD;
}
this.isp = function(x1, y1, x2, y2) {
var dx = x2 - x1, dy = y2 - y1;
if (dx < 0) dx = -dx;
if (dy < 0) dy = -dy;
return dx <= this.POINT_THRESHOLD && dy <= this.POINT_THRESHOLD;
}
this.ptcmpx = function(a, b) {
var v;
if ((v = a.x - b.x) < 0) return -1;
else if (v > 0) return 1;
else if ((v = a.y - b.y) < 0) return -1;
else if (v > 0) return 1;
else return 0;
}
this.ptcmpy = function(a, b) {
var v;
if ((v = a.y - b.y) < 0) return -1;
else if (v > 0) return 1;
else if ((v = a.x - b.x) < 0) return -1;
else if (v > 0) return 1;
else return 0;
}
this.lptsrt = function(l, pts) {
if (-1 <= l.dyx && l.dyx <= 1)
pts.sort(this.ptcmpx);
else
pts.sort(this.ptcmpy);
}
this.lscd = function(l) {
l.dyx = 0; l.dxy = 0; l.x0 = 0; l.y0 = 0;
if (l.sx == l.ex) {
l.dyx = Number.MAX_VALUE;
l.x0 = l.sx;
}
else {
l.dyx = (l.ey - l.sy) / (l.ex - l.sx);
l.y0 = l.sy - l.dyx * l.sx;
}
if (l.sy == l.ey) {
l.dxy = Number.MAX_VALUE;
l.y0 = l.sy;
}
else {
l.dxy = (l.ex - l.sx) / (l.ey - l.sy);
l.x0 = l.sx - l.dxy * l.sy;
}
}
this.li = function(o, a, b) {
o.r = 0;
var asx, aex, asy, aey, bsx, bsy, bex, bey, t;
if (a.sx <= a.ex) { asx = a.sx; aex = a.ex; }
else { asx = a.ex; aex = a.sx; }
if (a.sy <= a.ey) { asy = a.sy; aey = a.ey; }
else { asy = a.ey; aey = a.sy; }
if (b.sx <= b.ex) { bsx = b.sx; bex = b.ex; }
else { bsx = b.ex; bex = b.sx; }
if (b.sy <= b.ey) { bsy = b.sy; bey = b.ey; }
else { bsy = b.ey; bey = b.sy; }
t = this.POINT_THRESHOLD;
if (aex < bsx - t || asx > bex + t ||
aey < bsy - t || asy > bey + t)
return;
if ((this.iss(a.dyx, b.dyx) || this.iss(a.dxy, b.dxy)) &&
this.isp(0, a.y0, 0, b.y0) && this.isp(a.x0, 0, b.x0, 0)) {
var d1, d2, d3, d4;
if (-1 <= a.dyx && a.dyx <= 1) {
if (a.ex >= a.sx) {
asx = a.sx; asy = a.sy; aex = a.ex; aey = a.ey;
}
else {
asx = a.ex; asy = a.ey; aex = a.sx; aey = a.sy;
}
if (b.ex >= b.sx) {
bsx = b.sx; bsy = b.sy; bex = b.ex; bey = b.ey;
}
else {
bsx = b.ex; bsy = b.ey; bex = b.sx; bey = b.sy;
}
d1 = asx; d2 = aex; d3 = bsx; d4 = bex;
}
else {
if (a.ey >= a.sy) {
asx = a.sx; asy = a.sy; aex = a.ex; aey = a.ey;
}
else {
asx = a.ex; asy = a.ey; aex = a.sx; aey = a.sy;
}
if (b.ey >= b.sy) {
bsx = b.sx; bsy = b.sy; bex = b.ex; bey = b.ey;
}
else {
bsx = b.ex; bsy = b.ey; bex = b.sx; bey = b.sy;
}
d1 = asy; d2 = aey; d3 = bsy; d4 = bey;
}
if (this.isp(d1, 0, d3, 0) && this.isp(d2, 0, d4, 0)) {
o.r = 3;
o.x1 = asx; o.y1 = asy; o.x2 = aex; o.y2 = aey;
o.x3 = bsx; o.y3 = bsy; o.x4 = bex; o.y4 = bey;
}
else if (d2 < d3 || d4 < d1) {
;
}
else if (d1 <= d3 && d4 <= d2) {
o.r = 5;
o.x1 = asx; o.y1 = asy; o.x2 = bsx; o.y2 = bsy;
o.x3 = bex; o.y3 = bey; o.x4 = aex; o.y4 = aey;
}
else if (d3 <= d1 && d2 <= d4) {
o.r = 6;
o.x1 = bsx; o.y1 = bsy; o.x2 = asx; o.y2 = asy;
o.x3 = aex; o.y3 = aey; o.x4 = bex; o.y4 = bey;
}
else if (d2 <= d4) {
o.r = 4;
o.x1 = asx; o.y1 = asy; o.x2 = bsx; o.y2 = bsy;
o.x3 = aex; o.y3 = aey; o.x4 = bex; o.y4 = bey;
}
else {
o.r = 4;
o.x1 = bsx; o.y1 = bsy; o.x2 = asx; o.y2 = asy;
o.x3 = bex; o.y3 = bey; o.x4 = aex; o.y4 = aey;
}
return;
}
var ua, ub, ud;
ud = (b.ey - b.sy) * (a.ex - a.sx) - (b.ex - b.sx) * (a.ey - a.sy);
if (ud == 0) {
return o;
}
ua = (b.ex - b.sx) * (a.sy - b.sy) - (b.ey - b.sy) * (a.sx - b.sx);
ub = (a.ex - a.sx) * (a.sy - b.sy) - (a.ey - a.sy) * (a.sx - b.sx);
ua /= ud; ub /= ud;
if (ua < 0 || ua > 1 || ub < 0 || ub > 1) {
return o;
}
else {
o.r = 1;
o.x1 = a.sx + ua * (a.ex - a.sx);
o.y1 = a.sy + ua * (a.ey - a.sy);
if (this.isp(o.x1, o.y1, a.sx, a.sy) ||
this.isp(o.x1, o.y1, a.ex, a.ey) ||
this.isp(o.x1, o.y1, b.sx, b.sy) ||
this.isp(o.x1, o.y1, b.ex, b.ey))
o.r = 2;
return o;
}
}
this.li2 = function(o, a, x3, y3, x4, y4) {
var b = new LineSegment(x3, y3, x4, y4);
this.lscd(b);
this.li(o, a, b);
}
this.isPtIn = function(x, y) {
var c = false, ll = this.ls.length;
for (var i = 0; i < ll; i++) {
var l = this.ls[i];
if (((l.sy <= y && y < l.ey) || (l.ey <= y && y < l.sy)) &&
(x <= (l.ex - l.sx) * (y - l.sy) / (l.ey - l.sy) + l.sx))
c = !c;
}
return c;
}
this.isLineIn = function(a, bi) {
if (bi == null) bi = false;
var ll = this.ls.length, o = new Object();
for (var i = 0; i < ll; i++) {
var l = this.ls[i];
this.li(o, l, a);
if (o.r == 1 || o.r == 6) return -1;
else if (!bi && o.r == 3) return 1;
else if (o.r == 5) return 1;
else if (o.r == 4) {
if (!this.isp(o.x2, o.y2, o.x3, o.y3))
return -1;
}
}
return this.isPtIn((a.sx+a.ex)/2, (a.sy+a.ey)/2) ? 2 : 0;
}
this.isLineIn2 = function(x1, y1, x2, y2, bi) {
var a = new LineSegment(x1, y1, x2, y2);
this.lscd(a);
return this.isLineIn(a, bi);
}
this.isSimple = function() {
var lix, len = this.ls.length;
if (len <= 0) return true;
else if (len < 3) return false;
lix = 0;
for (var i = 1; i < len; i++) {
var p = this.ls[i-1];
var c = this.ls[i];
if (p.ex != c.sx || p.ey != c.sy) {
if (i - lix < 3)
return false;
var s = this.ls[lix];
if (p.ex != s.sx || p.ey != s.sy)
return false;
lix = i;
}
}
if (i - lix < 3)
return false;
var p = this.ls[len - 1];
var s = this.ls[lix];
if (p.ex != s.sx || p.ey != s.sy)
return false;
return true;
}
this.isSimple2 = function() {
if (!this.isSimple())
return false;
var l = this.ls.length, o = new Object();
for (var i = 0; i < l; i++)
this.lscd(this.ls[i]);
for (var i = 0; i < l; i++) {
for (var j = i + 1; j < l; j++) {
this.li(o, this.ls[i], this.ls[j]);
if (o.r == 1 || o.r >= 3)
return false;
}
}
return true;
}
this.clear = function() {
this.sx = Number.MAX_VALUE;
this.sy = Number.MAX_VALUE;
this.ex = Number.MIN_VALUE;
this.ey = Number.MIN_VALUE;
this.ls = new Array();
}
this.setbbox = function() {
this.sx = Number.MAX_VALUE;
this.sy = Number.MAX_VALUE;
this.ex = Number.MIN_VALUE;
this.ey = Number.MIN_VALUE;
for (var i = 0; i < this.ls.length; i++) {
var l = this.ls[i];
if (this.sx > l.sx) this.sx = l.sx;
if (this.sy > l.sy) this.sy = l.sy;
if (this.sx > l.ex) this.sx = l.ex;
if (this.sy > l.ey) this.sy = l.ey;
if (this.ex < l.sx) this.ex = l.sx;
if (this.ey < l.sy) this.ey = l.sy;
if (this.ex < l.ex) this.ex = l.ex;
if (this.ey < l.ey) this.ey = l.ey;
}
}
this.addls = function(sx, sy, ex, ey) {
this.ls[this.ls.length] = new LineSegment(sx, sy, ex, ey);
}
this.addpts = function() {
var l = arguments, o;
if (l.length < 6 || (l.length & 1) == 1) return;
for (var i = 0; i < l.length - 1; i += 2) {
if (i == l.length - 2)
o = new LineSegment(l[i], l[i+1], l[0], l[1]);
else
o = new LineSegment(l[i], l[i+1], l[i+2], l[i+3]);
this.ls[this.ls.length] = o;
}
}
this.calcAngle = function(x, y) {
var xx = Math.abs(x), yy = Math.abs(y);
var r = Math.atan2(yy, xx) * 180 / Math.PI;
if (x >= 0 && y >= 0) ;
else if (x < 0 && y >= 0) r = 180 - r;
else if (x < 0 && y < 0) r = 180 + r;
else if (x >= 0 && y < 0) r = 360 - r;
return r;
}
this.ptcv = function(pt, th, d) {
if (th <= 90) {
t = th * Math.PI / 180;
pt.x = d * Math.cos(t);
pt.y = d * Math.sin(t);
}
else if (th <= 180) {
t = (180 - th) * Math.PI / 180;
pt.x = -d * Math.cos(t);
pt.y = d * Math.sin(t);
}
else if (th <= 270) {
t = (th - 180) * Math.PI / 180;
pt.x = -d * Math.cos(t);
pt.y = -d * Math.sin(t);
}
else {
t = (360 - th) * Math.PI / 180;
pt.x = d * Math.cos(t);
pt.y = -d * Math.sin(t);
}
}
this.addCircularPts = function(cx, cy, pts) {
var x, y;
var ca = new Array();
for (var i = 0; i < pts.length - 1; i += 2) {
x = pts[i]; y = pts[i + 1];
var o = ca[ca.length] = new Object();
o.x = this.calcAngle(x, y);
o.y = Math.sqrt(x * x + y * y);
}
ca.sort(function(a, b) {
var v;
if ((v = a.x - b.x) != 0) return v;
if ((v = a.y - b.y) != 0) return v;
return 0;
});
var cb = new Array();
var cpma = this.CIRCULAR_POLYGON_MIN_ANGLE;
if (ca.length <= 1) {
var ca0 = ca[0];
for (var i = 0; i < 360; i += cpma) {
var o = cb[cb.length] = new Object();
this.ptcv(o, (ca0.x + i) % 360, ca0.y);
o.x += cx; o.y += cy;
}
}
else {
for (var i = 0; i < ca.length; i++) {
var aa, bb, dd;
aa = ca[i];
bb = ca[i == ca.length - 1 ? 0 : i + 1];
var o = cb[cb.length] = new Object();
this.ptcv(o, aa.x, aa.y);
o.x += cx; o.y += cy;
if (bb.x >= aa.x) dd = bb.x - aa.x;
else dd = bb.x + 360 - aa.x;
var n = Math.floor(dd / cpma);
if (n <= 0) continue;
var th = Math.floor(dd / n);
for (var j = 1; j < n; j++) {
var t = (aa.x + j * th) % 360;
var da = t >= aa.x ? t - aa.x : t + 360 - aa.x;
var db = bb.x >= t ? bb.x - t : bb.x + 360 - t;
var d = (da * bb.y + db * aa.y) / (da + db);
var o = cb[cb.length] = new Object();
this.ptcv(o, t, d);
o.x += cx; o.y += cy;
}
}
}
for (var i = 0; i < cb.length; i++) {
if (i == cb.length - 1)
o = new LineSegment(cb[i].x, cb[i].y, cb[0].x, cb[0].y);
else
o = new LineSegment(cb[i].x, cb[i].y, cb[i+1].x,cb[i+1].y);
this.ls[this.ls.length] = o;
}
return true;
}
this.addCircularPtsII = function() {
var pts = new Array();
for (var i = 2; i < arguments.length; i++)
pts[pts.length] = arguments[i];
return this.addCircularPts(arguments[0], arguments[1], pts);
}
this.ialignFirst = function(ls) {
for (var i = 0; i < ls.length; i++) {
if (ls[i].f == false)
return i;
}
return -1;
}
this.ialignNext = function(ls, x, y) {
for (var i = 0; i < ls.length; i++) {
if (ls[i].f)
continue;
else if (this.isp(ls[i].sx, ls[i].sy, x, y)) {
ls[i].sx = x; ls[i].sy = y;
return i;
}
else if (this.isp(ls[i].ex, ls[i].ey, x, y)) {
ls[i].ex = x; ls[i].ey = y;
return i;
}
}
return -1;
}
this.align = function() {
if (this.ls.length <= 0) return;
var len = this.ls.length, o = new Object();
for (var i = 0; i < len; i++) {
var l = this.ls[i];
l.f = false;
this.lscd(l);
}
this.ls.sort(function(a, b) {
var v = a.dyx - b.dyx;
if ((v = a.dyx - b.dyx) > 0) return 1;
else if (v < 0) return -1;
return 0;
});
for (var i = 0; i < len; i++) {
var l = this.ls[i];
if (l.f) continue;
for (var j = i + 1; j < len; j++) {
var k = this.ls[j];
if (k.f) continue;
if (!this.iss(l.dyx, k.dyx) && !this.iss(l.dxy, k.dxy))
break;
this.li(o, l, k);
if (o.r == 3 || o.r == 5)
k.f = true;
else if (o.r == 4) {
k.sx = o.x1; k.sy = o.y1; k.ex = o.x4; k.ey = o.y4;
l.f = true;
break;
}
else if (o.r == 6) {
l.f = true;
break;
}
}
}
var nls = new Array(), n = 0, ix, t;
ix = this.ialignFirst(this.ls);
while (ix != -1) {
var l = this.ls[ix];
l.f = true;
nls[nls.length] = l;
n++;
if ((ix = this.ialignNext(this.ls, l.ex, l.ey)) == -1) {
if (n < this.nalign) nls.length -= n;
else {
var s = nls[nls.length - n];
var e = nls[nls.length - 1];
if (this.isp(s.sx, s.sy, e.ex, e.ey)) {
e.ex = s.sx; e.ey = s.sy;
}
}
n = 0;
ix = this.ialignFirst(this.ls);
}
else {
var k = this.ls[ix];
if (k.sx != l.ex || k.sy != l.ey) {
t = k.ex; k.ex = k.sx; k.sx = t;
t = k.ey; k.ey = k.sy; k.sy = t;
}
}
}
if (n < this.nalign) nls.length -= n;
else {
var s = nls[nls.length - n];
var e = nls[nls.length - 1];
if (this.isp(s.sx, s.sy, e.ex, e.ey)) {
e.ex = s.sx; e.ey = s.sy;
}
}
n = 0;
this.ls = nls;
this.setbbox();
}
this.clone = function() {
var np = new Polygon();
np.sx = this.sx;
np.sy = this.sy;
np.ex = this.ex;
np.ey = this.ey;
for (var i = 0; i < this.ls.length; i++) {
var l = this.ls[i];
var k = new LineSegment(l.sx, l.sy, l.ex, l.ey);
np.ls[i] = k;
}
return np;
}
this.iicrack = function(ls, pa, pb, bReverse) {
var pts = new Array(), pt, alen, blen, o;
alen = pa.ls.length;
blen = pb.ls.length;
o = new Object();
for (var i = 0; i < alen; i++) {
var a = pa.ls[i];
pts[pts.length = 0] = pt = new Object();
pt.x = a.sx; pt.y = a.sy;
pts[pts.length] = pt = new Object();
pt.x = a.ex; pt.y = a.ey;
for (var j = 0; j < blen; j++) {
var b = pb.ls[j];
this.li(o, a, b);
switch (o.r) {
case 1:
case 2:
pts[pts.length] = pt = new Object();
pt.x = o.x1; pt.y = o.y1;
break;
case 3:
break;
case 4:
if ((o.x1 == a.sx && o.y1 == a.sy) ||
(o.x1 == a.ex && o.y1 == a.ey)) {
pts[pts.length] = pt = new Object();
pt.x = o.x1; pt.y = o.y1;
pts[pts.length] = pt = new Object();
pt.x = o.x2; pt.y = o.y2;
pts[pts.length] = pt = new Object();
pt.x = o.x3; pt.y = o.y3;
}
else {
pts[pts.length] = pt = new Object();
pt.x = o.x2; pt.y = o.y2;
pts[pts.length] = pt = new Object();
pt.x = o.x3; pt.y = o.y3;
pts[pts.length] = pt = new Object();
pt.x = o.x4; pt.y = o.y4;
}
break;
case 5:
pts[pts.length] = pt = new Object();
pt.x = o.x1; pt.y = o.y1;
pts[pts.length] = pt = new Object();
pt.x = o.x2; pt.y = o.y2;
pts[pts.length] = pt = new Object();
pt.x = o.x3; pt.y = o.y3;
pts[pts.length] = pt = new Object();
pt.x = o.x4; pt.y = o.y4;
break;
case 6:
pts[pts.length] = pt = new Object();
pt.x = o.x2; pt.y = o.y2;
pts[pts.length] = pt = new Object();
pt.x = o.x3; pt.y = o.y3;
break;
}
}
this.lptsrt(a, pts);
for (var k = 0; k < pts.length - 1; k++) {
if (this.isp(pts[k].x, pts[k].y, pts[k+1].x, pts[k+1].y)) {
pts[k+1].x = pts[k].x;
pts[k+1].y = pts[k].y;
continue;
}
var v = pb.isLineIn2(
pts[k].x, pts[k].y, pts[k+1].x, pts[k+1].y, false);
if (v >= 0) {
ls[ls.length] = l = new LineSegment(
pts[k].x, pts[k].y, pts[k+1].x, pts[k+1].y);
if (!bReverse)
l.f = 1 + (v << 4);
else
l.f = (1 << 4) + v;
}
}
}
}
this.icrack = function(ls, pa, pb) {
for (var i = 0; i < pa.ls.length; i++)
this.lscd(pa.ls[i]);
for (var i = 0; i < pb.ls.length; i++)
this.lscd(pb.ls[i]);
this.iicrack(ls, pa, pb, false);
this.iicrack(ls, pb, pa, true);
}
this.merge = function(p) {
var np = new Polygon();
for (var i = 0; i < this.ls.length; i++) {
var l = this.ls[i];
np.addls(l.sx, l.sy, l.ex, l.ey);
}
for (var i = 0; i < p.ls.length; i++) {
var l = p.ls[i];
np.addls(l.sx, l.sy, l.ex, l.ey);
}
np.align();
return np;
}
this.and = function(p) {
var np = new Polygon();
if (this.sx > p.ex || this.ex < p.sx ||
this.sy > p.ey || this.ey < p.sy)
return np;
var ls = new Array();
this.icrack(ls, this, p);
for (var i = 0; i < ls.length; i++) {
var a = ls[i].f & 0x03;
var b = ls[i].f & 0x30;
if ((a == 0x01 && b != 0) || (a != 0 && b == 0x10))
np.ls[np.ls.length] = ls[i];
}
np.align();
return np;
}
this.or = function(p) {
var np = new Polygon();
if (this.sx > p.ex || this.ex < p.sx ||
this.sy > p.ey || this.ey < p.sy)
return this.merge(p);
var ls = new Array();
this.icrack(ls, this, p);
for (var i = 0; i < ls.length; i++) {
if (ls[i].f == 0x01 || ls[i].f == 0x10 || ls[i].f == 0x11)
np.ls[np.ls.length] = ls[i];
}
np.align();
return np;
}
this.diff = function(p) {
var np = new Polygon();
if (this.sx > p.ex || this.ex < p.sx ||
this.sy > p.ey || this.ey < p.sy) {
return this.clone(p);
}
var ls = new Array();
this.icrack(ls, this, p);
for (var i = 0; i < ls.length; i++) {
if (ls[i].f == 0x01 || ls[i].f == 0x12)
np.ls[np.ls.length] = ls[i];
}
np.align();
return np;
}
this.xor = function(p) {
return this.or(p).diff(this.and(p));
}
this.toCommaSeparatedString = function() {
var out = "";
if (this.ls.length <= 1)
return out;
var l = null, lo = null;
for (var i = 0; i < this.ls.length; i++) {
lo = l;
l = this.ls[i];
if (lo != null)
out += ",";
if (lo == null || lo.ex != l.sx || lo.ey != l.sy)
out += "m," + l.sx + "," + l.sy + ",";
out += "l," + l.ex + "," + l.ey;
if (i == this.ls.length - 1 &&
(l.ex != this.ls[0].sx || l.ey != this.ls[0].sy))
out += ",m," + this.ls[0].sx + "," + this.ls[0].sy;
}
return out;
}
this.linesToCommaSeparatedString = function(c) {
if (this.ls.length <= 1) return "";
var out = "b," + c + ",0,2,90,";
for (var i = 0; i < this.ls.length; i++) {
var l = this.ls[i];
out += "m," + l.sx + "," + l.sy + "," +
"l," + l.ex + "," + l.ey + ",";
}
out += "e";
return out;
}
this.toFlashString = function() {
var out = "";
if (this.ls.length <= 1)
return out;
var l = null, lo = null;
for (var i = 0; i < this.ls.length; i++) {
lo = l;
l = this.ls[i];
if (lo == null || lo.ex != l.sx || lo.ey != l.sy)
out += "moveTo(" + l.sx + "," + l.sy + ");\n";
out += "lineTo(" + l.ex + "," + l.ey + ");\n";
if (i == this.ls.length - 1 &&
(l.ex != this.ls[0].sx || l.ey != this.ls[0].sy))
out += "moveTo(" + this.ls[0].sx + "," + this.ls[0].sy +
");\n";
}
return out;
}
this.tojs = function(vn) {
var out = "";
out += "  var " + vn + " = new Polygon();\n";
for (var i = 0; i < this.ls.length; i++) {
var l = this.ls[i];
out += "  " + vn + ".addls(" + l.sx + "," + l.sy + "," +
l.ex + "," + l.ey + ");\n";
}
out += "  " + vn + ".align();\n";
return out;
}
this.out = function(x) {
if (typeof(Jsx) == "undefined") {
WScript.StdOut.write(x);
}
else {
Jsx.print(x);
}
}
this.testme = function() {
var a = new Polygon();
a.align();
this.out(a.toCommaSeparatedString());
var b = new Polygon();
b.align();
this.out(b.toCommaSeparatedString());
var c = a.diff(b);
this.out("\nresult:\n" + c.toCommaSeparatedString());
}
}
