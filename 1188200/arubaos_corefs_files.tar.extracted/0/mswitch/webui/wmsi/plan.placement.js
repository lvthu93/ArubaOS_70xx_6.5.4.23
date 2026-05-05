function RectBag(x, y, w, l) {
this.r = new Array();
this.Rect = function(x, y, w, l) {
this.x = x; this.y = y;
this.w = w; this.l = l;
}
if (w > 0 && l > 0)
this.r[this.r.length] = new this.Rect(x, y, w, l);
this.clear = function() {
this.r = new Array();
}
this.add = function(x, y, w, l) {
if (w <= 0 || l <= 0) return;
this.diff(x, y, w, l);
this.r[this.r.length] = new this.Rect(x, y, w, l);
}
this.diff = function(x, y, w, l) {
if (w <= 0 || l <= 0) return;
var a, n;
var nr = new Array();
for (var i = 0; i < this.r.length; i++) {
a = this.r[i];
if (a.x + a.w <= x || x + w <= a.x ||
a.y + a.l <= y || y + l <= a.y)
continue;
if (x <= a.x && a.x + a.w <= x + w &&
y <= a.y && a.y + a.l <= y + l) {
if (i < this.r.length - 1)
this.r[i] = this.r[this.r.length - 1];
this.r.length--;
i--;
continue;
}
var rt = new this.Rect(0, 0, 0, 0);
var rl = new this.Rect(0, 0, 0, 0);
var rr = new this.Rect(0, 0, 0, 0);
var rb = new this.Rect(0, 0, 0, 0);
rt.x = a.x; rt.w = a.w;
rt.y = a.y; rt.l = y - a.y;
rl.x = a.x; rl.w = x - a.x;
rl.y = y > a.y ? y : a.y;
rl.l = y + l < a.y + a.l ? y + l : a.y + a.l;
rl.l = rl.l - rl.y;
rr.x = x + w; rr.w = a.x + a.w - rr.x;
rr.y = rl.y; rr.l = rl.l;
rb.x = a.x; rb.w = a.w;
rb.y = y + l; rb.l = a.y + a.l - rb.y;
n = 0;
if (rt.w > 0 && rt.l > 0) {
if (n++ == 0) this.r[i] = rt;
else nr[nr.length] = rt;
}
if (rl.w > 0 && rl.l > 0) {
if (n++ == 0) this.r[i] = rl;
else nr[nr.length] = rl;
}
if (rr.w > 0 && rr.l > 0) {
if (n++ == 0) this.r[i] = rr;
else nr[nr.length] = rr;
}
if (rb.w > 0 && rb.l > 0) {
if (n++ == 0) this.r[i] = rb;
else nr[nr.length] = rb;
}
}
for (var i = 0; i < nr.length; i++) {
this.r[this.r.length] = nr[i];
}
}
this.getSize = function() {
var sz = 0;
for (var i = 0; i < this.r.length; i++) {
sz += this.r[i].w * this.r[i].l;
}
return sz;
}
}
function SsAPWorldDistanceQueue(m, n) {
this.m = m;
this.n = n;
this.sz = this.m * this.n;
this.ix = 0;
this.cnt = 0;
this.q = new Array(this.sz);
this.infinitesimal = 0.0001;
this.clear = function() {
this.rix = this.wix = 0;
}
this.add = function(v) {
this.q[this.ix] = v;
if (++this.ix >= this.sz) this.ix = 0;
this.cnt++;
}
this.iisSpinning = function(nary) {
var ix, jx, v;
for (var i = 0; i < nary; i++) {
if ((ix = this.ix + 1 + i) >= this.sz) ix = 0;
for (var j = 1; j < this.n; j++) {
if ((jx = ix + j * this.m) >= this.sz) jx = 0;
v = this.q[ix] - this.q[jx];
if (v < -this.infinitesimal || v > this.infinitesimal)
return false;
}
}
return true;
}
this.isSpinning = function() {
if (this.cnt < this.sz) return false;
for (var i = 2; i <= this.m; i++) {
if (this.iisSpinning(i)) {
return true;
}
}
return false;
}
this.toString = function() {
var out = "", ix;
for (var i = 0; i < this.sz && i < this.cnt; i++) {
if ((ix = this.ix + i + 1) >= this.sz) ix = 0;
var v = this.q[ix];
if (i != 0) out += ",";
out += v;
}
return out;
}
}
function SsAPWorld(w, l, p, ih) {
this.width = w;
this.length = l;
this.perimeter = p;
this.interFloorHeight = ih;
this.floors = new Array();
this.areas = new Array();
this.aps = new Array();
this.scaleBase = 10000;
this.scaleFactor = 1;
{
var v = w <= l ? w : l;
if (v >= this.scaleBase)
this.scaleFactor = 1;
else {
this.scaleFactor = Math.round(this.scaleBase / v);
}
}
this.width *= this.scaleFactor;
this.length *= this.scaleFactor;
this.perimeter *= this.scaleFactor;
this.interFloorHeight *= this.scaleFactor;
this.maxSteps = 1000000;
if (this.maxSteps <= 0) this.maxSteps = 1;
this.maxTime = 3600000;
this.K = 0;
this.A = 0;
this.M = 0;
this.R = 0;
this.WW = 1/32;
this.IFW = 1/243;
this.leftWall = null;
this.topWall = null;
this.rightWall = null;
this.bottomWall = null;
this.f = null;
this.fi = null;
this.nSteps = 0;
this.tStart = 0;
this.dq = new SsAPWorldDistanceQueue(4, 4);
this.fareas = null;
this.Area = function(type, x, y, z, w, l) {
this.type = type;
this.x = x; this.y = y; this.z = z; this.w = w; this.l = l;
}
this.addArea = function(type, x, y, w, l, fl) {
x *= this.scaleFactor;
y *= this.scaleFactor;
var z = fl * this.interFloorHeight;
w *= this.scaleFactor;
l *= this.scaleFactor;
if (x + w - 1 <= 0 || x >= this.width ||
y + l - 1 <= 0 || y >= this.length) {
return;
}
if (x < 0) { w -= -x; x = 0; }
if (x + w > this.width) w = this.width - x;
if (y < 0) { l -= -y; y = 0; }
if (y + l > this.length) l = this.length - y;
if (x == 0 && this.perimeter > 0) {
x -= this.perimeter; w += this.perimeter;
}
if (x + w >= this.width - 1) {
w = this.width + this.perimeter - x;
}
if (y == 0 && this.perimeter > 0) {
y -= this.perimeter; l += this.perimeter;
}
if (y + l >= this.length - 1) {
l = this.length + this.perimeter - y;
}
var a = new this.Area(type, x, y, z, w, l);
this.areas[this.areas.length] = a;
return a;
}
this.clearAreas = function() {
this.areas = new Array();
}
this.AP = function(floorid, apid, sx, sy, sz, fixed, gChannel, aChannel, data) {
this.fixed = fixed;
this.gChannel = gChannel;
this.aChannel = aChannel;
this.data = data;
this.floorid = floorid;
this.apid = apid;
this.x = this.rx = sx;
this.y = this.ry = sy;
this.z = this.rz = sz;
this.vx = this.vy = 0;
this.fx = this.fy = 0;
}
this.iaddAP = function(floorid, apid, sx, sy, sz, fixed, gChannel, aChannel, data) {
if (sx < 0) sx = 0;
if (sx >= this.width) sx = this.width - 1;
if (sy < 0) sy = 0;
if (sy >= this.length) sy = this.length - 1;
if (fixed) fixed = true;
var a = new this.AP(floorid, apid, sx, sy, sz, fixed, gChannel,
aChannel, data);
this.aps[this.aps.length] = a;
return a;
}
this.addAP = function(floorid, apid, sx, sy, fl, fixed, gChannel, aChannel, data) {
return this.iaddAP(floorid, apid, sx * this.scaleFactor,
sy * this.scaleFactor,
fl * this.interFloorHeight, fixed,
gChannel, aChannel, data);
}
this.clearAPs = function() {
this.aps = new Array();
}
this.addFloor = function(level) {
this.floors[this.floors.length] = level;
}
this.Wall = function(dir, w, l) {
this.TOP     = 1;
this.RIGHT   = 2;
this.BOTTOM  = 3;
this.LEFT    = 4;
this.dir = dir;
switch (dir) {
case this.TOP: this.x = -1; this.y = l; break;
case this.RIGHT: this.x = w; this.y = -1; break;
case this.BOTTOM: this.x = -1; this.y = -1; break;
case this.LEFT: this.x = -1; this.y = -1; break;
}
}
this.Force = function() {
this.r2 = 0;
this.x = this.y = this.z = 0;
this.w = 0;
this.f = this.fx = this.fy = 0;
}
this.getMinGap = function() {
var mg = this.width < this.length ? this.width : this.length;
var v, vx, vy;
if (this.areas == null || this.areas.length <= 0) return mg;
for (var i = 0; i < this.areas.length; i++) {
var a = this.areas[i];
if (a.type != "care-not") continue;
if (a.x - this.perimeter < mg) mg = a.x - this.perimeter;
if ((v = this.width - (a.x + a.w + this.perimeter)) > 0 &&
v < mg) mg = v;
if (a.y - this.perimeter < mg) mg = a.y - this.perimeter;
if ((v = this.length - (a.y + a.l + this.perimeter)) > 0 &&
v < mg) mg = v;
for (var j = i + 1; j < this.areas.length; j++) {
var b = this.areas[j];
if (b.type != "care-not") continue;
if (a.x <= b.x + b.w || b.x <= a.x + a.w ||
a.y <= b.y + b.l || b.y <= a.y + a.l)
continue;
if ((v = a.x + a.w - b.x) > 0 && v < mg) mg = v;
if ((v = b.x + b.w - a.x) > 0 && v < mg) mg = v;
if ((v = a.y + a.w - b.y) > 0 && v < mg) mg = v;
if ((v = b.y + b.w - a.y) > 0 && v < mg) mg = v;
}
}
if (mg < 5 * this.scaleFactor) {
mg = 5 * this.scaleFactor;
}
return mg;
}
this.initConstants = function() {
var n = this.aps.length;
D = Math.sqrt(this.width * this.width + this.length * this.length);
IS = D / (n + 1);
var a = (1 - 1/100) / 9;
var b = 1 - a * 10;
this.K = IS * IS * IS * IS * IS * IS * (a * n + b);
this.A = this.K;
this.M = IS;
var mg = this.getMinGap();
var ng = 10;
if (this.M > mg / n) this.M = mg / ng;
this.R = this.width * this.length / ng;
this.NA = n / 3;
if (this.NA < 50) this.NA = 50;
}
this.iicalcForce = function(f, a, b) {
var dx = 0, dy = 0, dz = 0;
if (b instanceof this.AP) {
f.x = b.x; f.y = b.y; f.z = b.z;
dx = a.x - b.x; dy = a.y - b.y; dz = this.IFW * (a.z - b.z);
f.r2 = dx * dx + dy * dy + dz * dz;
f.w = 1;
}
else if (b instanceof this.Area) {
dx = b.x + b.w / 2 - a.x; dy = b.y + b.l / 2 - a.y; dz = 0;
var A = dy / dx, B = 0;
f.z = a.z;
if (!isFinite(A)) {
f.x = a.x;
if (a.y <= b.y)
f.y = b.y;
else
f.y = b.y + b.l - 1;
}
else {
B = a.y - A * a.x;
while (true) {
dx = b.x + b.w / 2;
dy = b.y + b.l / 2;
f.x = b.x; f.y = A * f.x + B;
if (a.x < dx && b.y <= f.y && f.y <= b.y + b.l) {
if (b.y <= a.y && a.y <= b.y + b.l) {
f.y = a.y;
if (a.x >= f.x) f.x = a.x + 0.1;
}
break;
}
f.x = b.x + b.w; f.y = A * f.x + B;
if (a.x >= dx && b.y <= f.y && f.y <= b.y + b.l) {
if (b.y <= a.y && a.y <= b.y + b.l) {
f.y = a.y;
if (a.x <= f.x) f.x = a.x - 0.1;
}
break;
}
f.y = b.y; f.x = (f.y - B) / A;
if (a.y < dy && b.x <= f.x && f.x <= b.x + b.w) {
if (b.x <= a.x && a.x <= b.x + b.w) {
f.x = a.x;
if (a.y >= f.y) f.y = a.y + 0.1;
}
break;
}
f.y = b.y + b.l; f.x = (f.y - B) / A;
if (b.x <= a.x && a.x <= b.x + b.w) {
f.x = a.x;
if (a.y <= f.y) f.y = a.y - 0.1;
}
break;
}
}
dx = a.x - f.x; dy = a.y - f.y; dz = 0;
f.r2 = dx * dx + dy * dy;
f.w = this.WW;
}
else if (b instanceof this.Wall) {
switch (b.dir) {
case b.TOP: case b.BOTTOM:
f.x = a.x; f.z = a.z;
if (b.dir == b.BOTTOM) {
f.y = -this.perimeter;
}
else {
f.y = this.length + this.perimeter;
}
dx = 0; dz = 0;
dy = (b.dir == b.BOTTOM) ? a.y + this.perimeter: f.y - a.y;
break;
case b.RIGHT: case b.LEFT:
if (b.dir == b.LEFT) {
f.x = -this.perimeter;
}
else {
f.x = this.width + this.perimeter;
}
f.y = a.y; f.z = a.z;
dy = 0; dz = 0;
dx = (b.dir == b.LEFT) ? a.x + this.perimeter: f.x - a.x;
break;
}
f.r2 = dx * dx + dy * dy + dz * dz;
f.w = this.WW;
}
if (dx < 0) dx = -dx;
if (dy < 0) dy = -dy;
if (dz < 0) dz = -dz;
if (dx == 0 && dy == 0) {
f.f = this.K;
var th = Math.random() * Math.PI * 2;
f.fx = f.f * Math.sin(th);
f.fy = f.f * Math.cos(th);
}
else {
f.f = this.A * f.w / ( f.r2 * f.r2 * Math.sqrt(f.r2));
if (f.f > this.K || !isFinite(f.f)) f.f = this.K;
if (dz == 0) {
if (dx == 0) {
f.fx = 0; f.fy = f.f;
}
else {
var th = Math.atan(dy / dx);
f.fx = f.f * Math.cos(th); f.fy = f.f * Math.sin(th);
}
}
else {
var th = Math.atan(dz / Math.sqrt(dx * dx + dy * dy));
var ff = f.f * Math.cos(th);
if (dx == 0) {
f.fx = 0; f.fy = ff;
}
else {
th = Math.atan(dy / dx);
f.fx = ff * Math.cos(th); f.fy = ff * Math.sin(th);
}
}
}
if (a.x < f.x) f.fx = -f.fx;
if (a.y < f.y) f.fy = -f.fy;
}
this.icalcForce = function(a) {
this.f.f = this.f.fx = this.f.fy = 0;
this.iicalcForce(this.fi, a, this.leftWall);
this.f.fx += this.fi.fx; this.f.fy += this.fi.fy;
this.iicalcForce(this.fi, a, this.topWall);
this.f.fx += this.fi.fx; this.f.fy += this.fi.fy;
this.iicalcForce(this.fi, a, this.rightWall);
this.f.fx += this.fi.fx; this.f.fy += this.fi.fy;
this.iicalcForce(this.fi, a, this.bottomWall);
this.f.fx += this.fi.fx; this.f.fy += this.fi.fy;
for (var i = 0; i < this.aps.length; i++) {
if (this.aps[i] == a) continue;
this.iicalcForce(this.fi, a, this.aps[i]);
this.f.fx += this.fi.fx; this.f.fy += this.fi.fy;
}
if (this.areas != null) {
for (var i = 0; i < this.areas.length; i++) {
if (this.areas[i].type != "care-not" ||
this.areas[i].z != a.z) {
continue;
}
this.iicalcForce(this.fi, a, this.areas[i]);
this.f.fx += this.fi.fx; this.f.fy += this.fi.fy;
}
}
a.fx = this.f.fx; a.fy = this.f.fy;
}
this.calculateForce = function() {
for (var i = 0; i < this.aps.length; i++) {
var a = this.aps[i];
if (a.fixed) continue;
this.icalcForce(a);
}
}
this.boxout_old = function(a) {
a.rx = a.x; a.ry = a.y; a.rz = a.z;
if (this.areas == null) return;
for (var i = 0; i < this.areas.length; i++) {
var b = this.areas[i];
if (a.z != b.z ||
(a.rx < b.x || a.rx >= b.x + b.w ||
a.ry < b.y || a.ry >= b.y + b.l))
continue;
var dx = b.x + b.w / 2 - a.x;
var dy = b.y + b.l / 2 - a.y;
var A = dy / dx, B = 0;
if (!isFinite(A)) {
if (a.y < b.y)
a.ry = b.y - 1;
else
a.ry = b.y + b.l;
}
else {
B = a.y - A * a.x;
while (true) {
dx = b.x + b.w / 2;
dy = b.y + b.l / 2;
a.rx = b.x; a.ry = A * a.rx + B;
if (a.x < dx && b.y <= a.ry && a.ry < b.y + b.l)
break;
a.rx = b.x + b.w; a.ry = A * a.rx + B;
if (a.x >= dx && b.y <= a.ry && a.ry < b.y + b.l)
break;
a.ry = b.y; a.rx = (a.ry - B) / A;
if (a.y < dy && b.x <= a.rx && a.rx < b.x + b.w)
break;
a.ry = b.y + b.l; a.rx = (a.ry - B) / A;
break;
}
}
a.x = a.rx; a.y = a.ry;
}
}
this.iboAddPt = function(pts, x, y) {
var pt = pts[pts.length] = new Object();
pt.x = x; pt.y = y;
}
this.iboIsIn = function(x, y, a) {
return x < a.x || x >= a.x + a.w || y < a.y || y >= a.y + a.l ? false : true;
}
this.iboIsOut = function(x, y, as) {
if (x < 0 || x >= this.width || y < 0 || y >= this.length)
return false;
for (var i = 0; i < as.length; i++) {
if (this.iboIsIn(x, y, as[i]))
return false;
}
return true;
}
this.iboxout = function(a, fa, pts) {
for (var i = 0; i < pts.length; i++) {
pt = pts[i];
if ((pt.v = this.iboIsOut(pt.x, pt.y, fa)))
pt.w = (pt.x-a.x)*(pt.x-a.x) + (pt.y-a.y)*(pt.y-a.y);
}
pt = null;
for (var i = 0; i < pts.length; i++) {
if (!pts[i].v) continue;
if (pt == null || pt.w > pts[i].w)
pt = pts[i];
}
return pt;
}
this.boxout = function(a) {
a.rx = a.x; a.ry = a.y; a.rz = a.z;
var fa = this.fareas["." + a.z];
if (fa == null || fa.length == 0)
return;
var b = null;
for (var i = 0; i < fa.length; i++) {
if (this.iboIsIn(a.x, a.y, fa[i])) {
b = fa[i];
break;
}
}
if (b == null &&
a.x >= 0 && a.x < this.width && a.y >= 0 && a.y < this.length)
return;
var pts, pt;
if (b) {
pts = new Array();
this.iboAddPt(pts, b.x - 1, a.y);
this.iboAddPt(pts, b.x + b.w, a.y);
this.iboAddPt(pts, a.x, b.y - 1);
this.iboAddPt(pts, a.x, b.y + b.l);
if ((pt = this.iboxout(a, fa, pts))) {
a.x = a.rx = pt.x; a.y = a.ry = pt.y;
return;
}
}
pts = new Array();
this.iboAddPt(pts, 1, a.y);
this.iboAddPt(pts, this.width - 1, a.y);
this.iboAddPt(pts, a.x, 1);
this.iboAddPt(pts, a.x, this.length - 10);
for (var i = 0; i < fa.length; i++) {
var b = fa[i];
this.iboAddPt(pts, b.x - 1, a.y);
this.iboAddPt(pts, b.x + b.w, a.y);
this.iboAddPt(pts, a.x, b.y - 1);
this.iboAddPt(pts, a.x, b.y + b.l);
}
if ((pt = this.iboxout(a, fa, pts))) {
a.x = a.rx = pt.x; a.y = a.ry = pt.y;
return;
}
return;
}
this.move = function(ap) {
var m = 0, ox = ap.x, oy = ap.y, oz = ap.z;
ap.vx = ap.fx; ap.vy = ap.fy; ap.vz = ap.fz;
if (ap.vx > this.M) ap.vx = this.M;
if (ap.vx < -this.M) ap.vx = -this.M;
if (ap.vy > this.M) ap.vy = this.M;
if (ap.vy < -this.M) ap.vy = -this.M;
if (!ap.fixed) {
ap.x += ap.vx; ap.y += ap.vy;
if (ap.x < 0) ap.x = 0;
else if (ap.x >= this.width) ap.x = this.width - 1;
if (ap.y < 0) ap.y = 0;
else if (ap.y >= this.length) ap.y = this.length - 1;
}
ap.fx = ap.fy = ap.fz = 0;
if (!ap.fixed) {
this.boxout(ap);
}
m = Math.abs(ap.x-ox) + Math.abs(ap.y-oy) + Math.abs(ap.z-oz);
return m;
}
this.next = function(n) {
var m = 0;
if (n == null || n <= 0) n = 1;
while (n-- > 0) {
m = 0;
this.nSteps++;
this.calculateForce();
for (var i = 0; i < this.aps.length; i++) {
m += this.move(this.aps[i]);
}
}
var dist = m / this.scaleFactor;
this.dq.add(dist);
return dist;
}
this.isSpinning = function() {
var dt = (new Date()).getTime() - this.tStart;
if (dt >= this.maxTime) {
return true;
}
return this.dq.isSpinning();
}
this.iinitialPlacement = function(nf, naps) {
var z = nf * this.interFloorHeight;
var ndaps = 0;
if (this.aps != null) {
for (var i = 0; i < this.aps.length; i++) {
if (this.aps[i].z == z)
ndaps++;
}
}
if (ndaps >= naps) return;
var rb = new RectBag(0, 0, this.width, this.length);
if (this.areas != null) {
for (var i = 0; i < this.areas.length; i++) {
var a = this.areas[i];
if (a.z != z) continue;
rb.diff(a.x, a.y, a.w, a.l);
}
}
var sz = rb.getSize();
var maps = Math.round(this.width * this.length * naps / sz);
var xinc = Math.sqrt(this.width * this.width / maps);
if (xinc <= 0) xinc = 1;
var yinc = xinc * this.length / this.width;
if (yinc <= 0) yinc = 1;
function TAP(x, y) {
this.x = x; this.y = y;
this.sz = 0;
this.dist = 0;
}
var taps = new Array();
var npl = new Array();
var acc = 0, nl = Math.floor(this.length / yinc), inc = maps / nl;
for (var i = 0; i < nl; i++) {
acc += inc;
npl[i] = Math.round(acc);
}
for (var i = nl - 1; i > 0; i--) {
npl[i] -= npl[i-1];
}
var yy = this.length / nl;
var odd = false;
for (var i = 0; i < nl; i++) {
var n = npl[i];
if (n <= 0) continue;
var iw = this.width / n;
var x = iw / 2;
if ((i - 1 >= 0 && npl[i - 1] == n) ||
(i + 1 < nl && npl[i + 1] == n)) {
if (odd) x -= iw / 4;
else x += iw / 4;
odd = !odd;
}
var y = yy / 2 + yy * i;
for (var j = 0; j < n; j++, x += iw) {
var moff = 100;
var xoff = moff * Math.random() - moff / 2;
var yoff = moff * Math.random() - moff / 2;
if ((nf & 1) == 0)
taps[taps.length] = new TAP(x + xoff, y + yoff);
else
taps[taps.length] = new TAP(this.width - x - xoff,
this.length - y - yoff);
}
}
for (var i = 0; i < taps.length; i++) {
var a = taps[i];
rb.clear();
rb.add(a.x - xinc / 2, a.y - yinc / 2, xinc, yinc);
rb.diff(-this.width, 0, this.width, this.length);
rb.diff(0, -this.length, 0, this.width, this.length);
rb.diff(this.width, 0, this.width, this.length);
rb.diff(0, this.length, this.width, this.length);
if (this.aps != null) {
for (var j = 0; j < this.aps.length; j++) {
var b = this.aps[j];
if (b.z != z) continue;
rb.diff(b.x - xinc / 2, b.y - yinc / 2, xinc, yinc);
}
}
if (this.areas != null) {
for (var j = 0; j < this.areas.length; j++) {
var b = this.areas[j];
if (b.z != z) continue;
rb.diff(b.x, b.y, b.w, b.l);
}
}
a.sz = rb.getSize();
a.dist = (a.x - this.width / 2) * (a.x - this.width / 2) +
(a.y - this.length / 2) * (a.y - this.length / 2);
}
function cmp(a, b) {
var v = b.sz - a.sz;
if (v != 0) return v;
return a.dist - b.dist;
}
taps.sort(cmp);
var m = naps - ndaps;
for (var i = 0; i < taps.length && i < m; i++) {
var a = taps[i];
this.iaddAP(nf, 65536 + i, a.x, a.y,
nf * this.interFloorHeight, false, 1, 36, null);
}
}
this.initialPlacement = function(naps) {
if (naps <= 0) return;
var npf = new Array();
var tsz = 0;
var szs = new Array();
var rb = new RectBag(0, 0, 0, 0);
var apf = new Array();
for (var i = 0; i < this.floors.length; i++) {
rb.clear();
rb.add(0, 0, this.width, this.length);
var z = this.floors[i] * this.interFloorHeight;
if (this.areas != null && this.areas.length > 0) {
for (var j = 0; j < this.areas.length; j++) {
var a = this.areas[j];
if (a.z != z) continue;
rb.diff(a.x, a.y, a.w, a.l);
}
}
szs[i] = rb.getSize();
tsz += szs[i];
}
for(var i=0; i<this.aps.length; i++) {
var fid = this.aps[i].floorid;
if(!apf[fid]) apf[fid] = 0;
if(this.aps[i].fixed)
apf[fid] = apf[fid] + 1;
}
for (var i = 0; i < this.floors.length; i++) {
if (i > 0) npf[i] = npf[i-1];
else npf[i] = 0;
npf[i] += naps * szs[i] / tsz;
}
for (var i = 0; i < this.floors.length; i++) {
npf[i] = Math.round(npf[i]);
}
npf[this.floors.length - 1] = naps;
for (var i = this.floors.length - 1; i > 0; i--) {
npf[i] -= npf[i-1];
}
var caAps = 0;
for(var j=0; j<npf.length; j++) {
if(apf[(j+1)]) {
if(npf[j]< apf[(j+1)])
npf[j] = apf[(j+1)];
caAps += npf[j];
} else {
if(caAps > naps)
npf[j]=0;
else {
var leftOver = naps-caAps;
if(leftOver<npf[j])
npf[j] = leftOver;
caAps+=npf[j];
}
}
}
for (var i = 0; i < npf.length; i++) {
if (npf[i] <= 0) continue;
this.iinitialPlacement(this.floors[i], npf[i]);
}
for (var i = 0; i < this.aps.length; i++) {
if (!this.aps[i].fixed) {
this.boxout(this.aps[i]);
}
}
}
this.init = function(naps) {
this.fareas = new Array();
if (this.areas) {
for (var i = 0; i < this.areas.length; i++) {
var a = this.areas[i];
var fa = this.fareas["." + a.z];
if (fa == null) {
fa = this.fareas["." + a.z] = new Array();
}
fa[fa.length] = a;
}
}
this.initialPlacement(naps);
this.start();
}
this.start = function() {
this.initConstants();
this.dq.clear();
this.tStart = (new Date()).getTime();
this.topWall = new this.Wall(1, this.width, this.length);
this.rightWall = new this.Wall(2, this.width, this.length);
this.bottomWall = new this.Wall(3, this.width, this.length);
this.leftWall = new this.Wall(4, this.width, this.length);
this.f = new this.Force();
this.fi = new this.Force();
this.fareas = new Array();
if (this.areas) {
for (var i = 0; i < this.areas.length; i++) {
var a = this.areas[i];
var fa = this.fareas["." + a.z];
if (fa == null) {
fa = this.fareas["." + a.z] = new Array();
}
fa[fa.length] = a;
}
}
}
this.normalizeCoord = function(x, y, z) {
var r = new Object();
r.x = Math.floor(x / this.scaleFactor);
r.y = Math.floor(y / this.scaleFactor);
r.level = Math.floor(z / this.interFloorHeight / this.scaleFactor);
return r;
}
this.assignChannels = function(gchs, achs) {
function getNearest(as, x, y, z) {
if (as.length <= 0) return null;
var ix = -1, ixd = -1;
for (var i = 0; i < as.length; i++) {
var o = as[i];
var d = (o.x - x) * (o.x - x) + (o.y - y) * (o.y - y) +
(o.z - z) * (o.z - z);
if (ix < 0 || d < ixd) {
ix = i;
ixd = d;
}
}
var o = as[ix];
if (ix < as.length - 1)
as[ix] = as[as.length - 1];
as.length--;
return o;
}
if (this.aps.length <= 0) return;
if (achs) {
var nachs = new Array();
for (var i = 0; i < achs.length; i++) {
nachs[nachs.length] = achs[i];
}
if (nachs && nachs.length > 0)
achs = nachs;
}
var aa = new Array();
for (var i = 0; i < this.aps.length; i++) {
aa[i] = this.aps[i];
}
var cix = 0;
var x = getNearest(aa, this.width / 2, this.length / 2,
this.floors[this.floors.length-1] *
this.interFloorHeight / 2);
do {
if (x.fixed) continue;
x.gChannel = gchs[cix % gchs.length];
if (achs.length) {
x.aChannel = achs[cix % achs.length];
}
cix++;
} while ((x = getNearest(aa, x.x, x.y, x.z)) != null);
}
this.sort = function(gchs, achs) {
this.assignChannels(gchs, achs);
var aa = new Array();
for (var i = 0; i < this.aps.length; i++) {
aa[i] = this.aps[i];
aa[i].ty = Math.round(aa[i].y / this.scaleFactor);
}
function cmp(a, b) {
var v;
if ((v = a.z - b.z) != 0) return v;
if (Math.abs(v = a.ty - b.ty) >= 10) return v;
if ((v = Math.round(a.x) - Math.round(b.x)) != 0) return v;
return 0;
}
aa.sort(cmp);
return aa;
}
this.preCalc = function(nAps, totalUsers, usersPerAp, radius, oeFactor) {
var r = new Object();
r.n = 0;
r.nByUsers = 0;
r.nByDesiredRate = 0;
r.radiusByN = 0;
r.nByUsers = totalUsers / usersPerAp;
r.nByUsers = Math.round(r.nByUsers * oeFactor / 100);
if (r.nByUsers <= 0) r.nByUsers = 1;
var rb = new Array();
for (var i = 0; i < this.floors.length; i++) {
rb[this.floors[i] - 1] = new RectBag(
0, 0,
Math.round((this.width + this.perimeter * 2) /
this.scaleFactor),
Math.round((this.length + this.perimeter * 2) /
this.scaleFactor));
}
for (var i = 0; i < this.areas.length; i++) {
var a = this.areas[i];
if (a.type != "care-not") continue;
var z = Math.floor(a.z / this.interFloorHeight);
var x = Math.floor(a.x / this.scaleFactor);
var y = Math.floor(a.y / this.scaleFactor);
var w = Math.floor(a.w / this.scaleFactor);
var l = Math.floor(a.l / this.scaleFactor);
rb[z - 1].diff(x, y, w, l);
}
var sz = 0;
for (var i = 0; i < this.floors.length; i++) {
sz += rb[this.floors[i] - 1].getSize();
}
var n = Math.round(radius * 0.9);
n = Math.round(sz / (2.59 * n * n));
n = Math.round(n * oeFactor / 100);
if (n <= 0) n = 1;
r.nByDesiredRate = n;
if (nAps > 0) {
r.n = nAps;
}
else if (r.nByUsers > r.nByDesiredRate) {
r.n = r.nByUsers;
}
else {
r.n = r.nByDesiredRate;
}
var on = r.n * 100 / oeFactor;
r.radiusByN = Math.round(Math.sqrt(sz / (on * 2.59)) * 1.1);
return r;
}
}
if (typeof(Jsx) != "undefined") {
var rb = new RectBag(0, 8250, 11500, 1750);
rb.diff(0, 3500, 5000, 6500);
for (var i = 0; i < rb.r.length; i++) {
WScript.echo("(" + rb.r[i].x + ", " + rb.r[i].y + ", " +
rb.r[i].w + ", " + rb.r[i].l + ")");
}
}
