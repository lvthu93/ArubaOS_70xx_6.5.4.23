(function (Highcharts, UNDEFINED) {
var each = Highcharts.each,
extend = Highcharts.extend,
merge = Highcharts.merge,
map = Highcharts.map,
pick = Highcharts.pick,
pInt = Highcharts.pInt,
defaultPlotOptions = Highcharts.getOptions().plotOptions,
seriesTypes = Highcharts.seriesTypes,
extendClass = Highcharts.extendClass,
splat = Highcharts.splat,
wrap = Highcharts.wrap,
Axis = Highcharts.Axis,
Tick = Highcharts.Tick,
Series = Highcharts.Series,
colProto = seriesTypes.column.prototype,
noop = function () {};
function Pane(options, chart, firstAxis) {
this.init.call(this, options, chart, firstAxis);
}
extend(Pane.prototype, {
init: function (options, chart, firstAxis) {
var pane = this,
backgroundOption,
defaultOptions = pane.defaultOptions;
pane.chart = chart;
if (chart.angular) {
defaultOptions.background = {};
}
pane.options = options = merge(defaultOptions, options);
backgroundOption = options.background;
if (backgroundOption) {
each([].concat(splat(backgroundOption)).reverse(), function (config) {
var backgroundColor = config.backgroundColor;
config = merge(pane.defaultBackgroundOptions, config);
if (backgroundColor) {
config.backgroundColor = backgroundColor;
}
config.color = config.backgroundColor;
firstAxis.options.plotBands.unshift(config);
});
}
},
defaultOptions: {
center: ['50%', '50%'],
size: '85%',
startAngle: 0
},
defaultBackgroundOptions: {
shape: 'circle',
borderWidth: 1,
borderColor: 'silver',
backgroundColor: {
linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
stops: [
[0, '#FFF'],
[1, '#DDD']
]
},
from: Number.MIN_VALUE,
innerRadius: 0,
to: Number.MAX_VALUE,
outerRadius: '105%'
}
});
var axisProto = Axis.prototype,
tickProto = Tick.prototype;
var hiddenAxisMixin = {
getOffset: noop,
redraw: function () {
this.isDirty = false;
},
render: function () {
this.isDirty = false;
},
setScale: noop,
setCategories: noop,
setTitle: noop
};
var radialAxisMixin = {
isRadial: true,
defaultRadialGaugeOptions: {
labels: {
align: 'center',
x: 0,
y: null
},
minorGridLineWidth: 0,
minorTickInterval: 'auto',
minorTickLength: 10,
minorTickPosition: 'inside',
minorTickWidth: 1,
plotBands: [],
tickLength: 10,
tickPosition: 'inside',
tickWidth: 2,
title: {
rotation: 0
},
zIndex: 2
},
defaultRadialXOptions: {
gridLineWidth: 1,
labels: {
align: null,
distance: 15,
x: 0,
y: null
},
maxPadding: 0,
minPadding: 0,
plotBands: [],
showLastLabel: false,
tickLength: 0
},
defaultRadialYOptions: {
gridLineInterpolation: 'circle',
labels: {
align: 'right',
x: -3,
y: -2
},
plotBands: [],
showLastLabel: false,
title: {
x: 4,
text: null,
rotation: 90
}
},
setOptions: function (userOptions) {
this.options = merge(
this.defaultOptions,
this.defaultRadialOptions,
userOptions
);
},
getOffset: function () {
axisProto.getOffset.call(this);
this.chart.axisOffset[this.side] = 0;
this.center = this.pane.center = seriesTypes.pie.prototype.getCenter.call(this.pane);
},
getLinePath: function (lineWidth, radius) {
var center = this.center;
radius = pick(radius, center[2] / 2 - this.offset);
return this.chart.renderer.symbols.arc(
this.left + center[0],
this.top + center[1],
radius,
radius,
{
start: this.startAngleRad,
end: this.endAngleRad,
open: true,
innerR: 0
}
);
},
setAxisTranslation: function () {
axisProto.setAxisTranslation.call(this);
if (this.center) {
if (this.isCircular) {
this.transA = (this.endAngleRad - this.startAngleRad) /
((this.max - this.min) || 1);
} else {
this.transA = (this.center[2] / 2) / ((this.max - this.min) || 1);
}
if (this.isXAxis) {
this.minPixelPadding = this.transA * this.minPointOffset +
(this.reversed ? (this.endAngleRad - this.startAngleRad) / 4 : 0);
}
}
},
beforeSetTickPositions: function () {
if (this.autoConnect) {
this.max += (this.categories && 1) || this.pointRange || this.closestPointRange;
}
},
setAxisSize: function () {
axisProto.setAxisSize.call(this);
if (this.center) {
this.len = this.width = this.height = this.isCircular ?
this.center[2] * (this.endAngleRad - this.startAngleRad) / 2 :
this.center[2] / 2;
}
},
getPosition: function (value, length) {
if (!this.isCircular) {
length = this.translate(value);
value = this.min;
}
return this.postTranslate(
this.translate(value),
pick(length, this.center[2] / 2) - this.offset
);
},
postTranslate: function (angle, radius) {
var chart = this.chart,
center = this.center;
angle = this.startAngleRad + angle;
return {
x: chart.plotLeft + center[0] + Math.cos(angle) * radius,
y: chart.plotTop + center[1] + Math.sin(angle) * radius
};
},
getPlotBandPath: function (from, to, options) {
var center = this.center,
startAngleRad = this.startAngleRad,
fullRadius = center[2] / 2,
radii = [
pick(options.outerRadius, '100%'),
options.innerRadius,
pick(options.thickness, 10)
],
percentRegex = /%$/,
start,
end,
open,
isCircular = this.isCircular,
ret;
if (this.options.gridLineInterpolation === 'polygon') {
ret = this.getPlotLinePath(from).concat(this.getPlotLinePath(to, true));
} else {
if (!isCircular) {
radii[0] = this.translate(from);
radii[1] = this.translate(to);
}
radii = map(radii, function (radius) {
if (percentRegex.test(radius)) {
radius = (pInt(radius, 10) * fullRadius) / 100;
}
return radius;
});
if (options.shape === 'circle' || !isCircular) {
start = -Math.PI / 2;
end = Math.PI * 1.5;
open = true;
} else {
start = startAngleRad + this.translate(from);
end = startAngleRad + this.translate(to);
}
ret = this.chart.renderer.symbols.arc(
this.left + center[0],
this.top + center[1],
radii[0],
radii[0],
{
start: start,
end: end,
innerR: pick(radii[1], radii[0] - radii[2]),
open: open
}
);
}
return ret;
},
getPlotLinePath: function (value, reverse) {
var axis = this,
center = axis.center,
chart = axis.chart,
end = axis.getPosition(value),
xAxis,
xy,
tickPositions,
ret;
if (axis.isCircular) {
ret = ['M', center[0] + chart.plotLeft, center[1] + chart.plotTop, 'L', end.x, end.y];
} else if (axis.options.gridLineInterpolation === 'circle') {
value = axis.translate(value);
if (value) {
ret = axis.getLinePath(0, value);
}
} else {
xAxis = chart.xAxis[0];
ret = [];
value = axis.translate(value);
tickPositions = xAxis.tickPositions;
if (xAxis.autoConnect) {
tickPositions = tickPositions.concat([tickPositions[0]]);
}
if (reverse) {
tickPositions = [].concat(tickPositions).reverse();
}
each(tickPositions, function (pos, i) {
xy = xAxis.getPosition(pos, value);
ret.push(i ? 'L' : 'M', xy.x, xy.y);
});
}
return ret;
},
getTitlePosition: function () {
var center = this.center,
chart = this.chart,
titleOptions = this.options.title;
return {
x: chart.plotLeft + center[0] + (titleOptions.x || 0),
y: chart.plotTop + center[1] - ({ high: 0.5, middle: 0.25, low: 0 }[titleOptions.align] *
center[2]) + (titleOptions.y || 0)
};
}
};
wrap(axisProto, 'init', function (proceed, chart, userOptions) {
var axis = this,
angular = chart.angular,
polar = chart.polar,
isX = userOptions.isX,
isHidden = angular && isX,
isCircular,
startAngleRad,
endAngleRad,
options,
chartOptions = chart.options,
paneIndex = userOptions.pane || 0,
pane,
paneOptions;
if (angular) {
extend(this, isHidden ? hiddenAxisMixin : radialAxisMixin);
isCircular =  !isX;
if (isCircular) {
this.defaultRadialOptions = this.defaultRadialGaugeOptions;
}
} else if (polar) {
extend(this, radialAxisMixin);
isCircular = isX;
this.defaultRadialOptions = isX ? this.defaultRadialXOptions : merge(this.defaultYAxisOptions, this.defaultRadialYOptions);
}
proceed.call(this, chart, userOptions);
if (!isHidden && (angular || polar)) {
options = this.options;
if (!chart.panes) {
chart.panes = [];
}
this.pane = chart.panes[paneIndex] = pane = new Pane(
splat(chartOptions.pane)[paneIndex],
chart,
axis
);
paneOptions = pane.options;
chart.inverted = false;
chartOptions.chart.zoomType = null;
this.startAngleRad = startAngleRad = (paneOptions.startAngle - 90) * Math.PI / 180;
this.endAngleRad = endAngleRad = (pick(paneOptions.endAngle, paneOptions.startAngle + 360)  - 90) * Math.PI / 180;
this.offset = options.offset || 0;
this.isCircular = isCircular;
if (isCircular && userOptions.max === UNDEFINED && endAngleRad - startAngleRad === 2 * Math.PI) {
this.autoConnect = true;
}
}
});
wrap(tickProto, 'getPosition', function (proceed, horiz, pos, tickmarkOffset, old) {
var axis = this.axis;
return axis.getPosition ?
axis.getPosition(pos) :
proceed.call(this, horiz, pos, tickmarkOffset, old);
});
wrap(tickProto, 'getLabelPosition', function (proceed, x, y, label, horiz, labelOptions, tickmarkOffset, index, step) {
var axis = this.axis,
optionsY = labelOptions.y,
ret,
align = labelOptions.align,
angle = (axis.translate(this.pos) + axis.startAngleRad + Math.PI / 2) / Math.PI * 180;
if (axis.isRadial) {
ret = axis.getPosition(this.pos, (axis.center[2] / 2) + pick(labelOptions.distance, -25));
if (labelOptions.rotation === 'auto') {
label.attr({
rotation: angle
});
} else if (optionsY === null) {
optionsY = pInt(label.styles.lineHeight) * 0.9 - label.getBBox().height / 2;
}
if (align === null) {
if (axis.isCircular) {
if (angle > 20 && angle < 160) {
align = 'left';
} else if (angle > 200 && angle < 340) {
align = 'right';
} else {
align = 'center';
}
} else {
align = 'center';
}
label.attr({
align: align
});
}
ret.x += labelOptions.x;
ret.y += optionsY;
} else {
ret = proceed.call(this, x, y, label, horiz, labelOptions, tickmarkOffset, index, step);
}
return ret;
});
wrap(tickProto, 'getMarkPath', function (proceed, x, y, tickLength, tickWidth, horiz, renderer) {
var axis = this.axis,
endPoint,
ret;
if (axis.isRadial) {
endPoint = axis.getPosition(this.pos, axis.center[2] / 2 + tickLength);
ret = [
'M',
x,
y,
'L',
endPoint.x,
endPoint.y
];
} else {
ret = proceed.call(this, x, y, tickLength, tickWidth, horiz, renderer);
}
return ret;
});
defaultPlotOptions.arearange = merge(defaultPlotOptions.area, {
lineWidth: 1,
marker: null,
threshold: null,
tooltip: {
pointFormat: '<span style="color:{series.color}">{series.name}</span>: <b>{point.low}</b> - <b>{point.high}</b><br/>'
},
trackByArea: true,
dataLabels: {
verticalAlign: null,
xLow: 0,
xHigh: 0,
yLow: 0,
yHigh: 0
},
shadow: false
});
var RangePoint = Highcharts.extendClass(Highcharts.Point, {
applyOptions: function (options, x) {
var point = this,
series = point.series,
pointArrayMap = series.pointArrayMap,
i = 0,
j = 0,
valueCount = pointArrayMap.length;
if (typeof options === 'object' && typeof options.length !== 'number') {
extend(point, options);
point.options = options;
} else if (options.length) {
if (options.length > valueCount) {
if (typeof options[0] === 'string') {
point.name = options[0];
} else if (typeof options[0] === 'number') {
point.x = options[0];
}
i++;
}
while (j < valueCount) {
point[pointArrayMap[j++]] = options[i++];
}
}
point.y = point[series.pointValKey];
if (point.x === UNDEFINED && series) {
point.x = x === UNDEFINED ? series.autoIncrement() : x;
}
return point;
},
toYData: function () {
return [this.low, this.high];
}
});
seriesTypes.arearange = Highcharts.extendClass(seriesTypes.area, {
type: 'arearange',
pointArrayMap: ['low', 'high'],
pointClass: RangePoint,
pointValKey: 'low',
translate: function () {
var series = this,
yAxis = series.yAxis;
seriesTypes.area.prototype.translate.apply(series);
each(series.points, function (point) {
if (point.y !== null) {
point.plotLow = point.plotY;
point.plotHigh = yAxis.translate(point.high, 0, 1, 0, 1);
}
});
},
getSegmentPath: function (segment) {
var highSegment = [],
i = segment.length,
baseGetSegmentPath = Series.prototype.getSegmentPath,
point,
linePath,
lowerPath,
options = this.options,
step = options.step,
higherPath;
while (i--) {
point = segment[i];
highSegment.push({
plotX: point.plotX,
plotY: point.plotHigh
});
}
lowerPath = baseGetSegmentPath.call(this, segment);
if (step) {
if (step === true) {
step = 'left';
}
options.step = { left: 'right', center: 'center', right: 'left' }[step];
}
higherPath = baseGetSegmentPath.call(this, highSegment);
options.step = step;
linePath = [].concat(lowerPath, higherPath);
higherPath[0] = 'L';
this.areaPath = this.areaPath.concat(lowerPath, higherPath);
return linePath;
},
drawDataLabels: function () {
var data = this.data,
length = data.length,
i,
originalDataLabels = [],
seriesProto = Series.prototype,
dataLabelOptions = this.options.dataLabels,
point,
inverted = this.chart.inverted;
if (dataLabelOptions.enabled || this._hasPointLabels) {
i = length;
while (i--) {
point = data[i];
point.y = point.high;
point.plotY = point.plotHigh;
originalDataLabels[i] = point.dataLabel;
point.dataLabel = point.dataLabelUpper;
point.below = false;
if (inverted) {
dataLabelOptions.align = 'left';
dataLabelOptions.x = dataLabelOptions.xHigh;
} else {
dataLabelOptions.y = dataLabelOptions.yHigh;
}
}
seriesProto.drawDataLabels.apply(this, arguments);
i = length;
while (i--) {
point = data[i];
point.dataLabelUpper = point.dataLabel;
point.dataLabel = originalDataLabels[i];
point.y = point.low;
point.plotY = point.plotLow;
point.below = true;
if (inverted) {
dataLabelOptions.align = 'right';
dataLabelOptions.x = dataLabelOptions.xLow;
} else {
dataLabelOptions.y = dataLabelOptions.yLow;
}
}
seriesProto.drawDataLabels.apply(this, arguments);
}
},
alignDataLabel: seriesTypes.column.prototype.alignDataLabel,
getSymbol: seriesTypes.column.prototype.getSymbol,
drawPoints: noop
});
defaultPlotOptions.areasplinerange = merge(defaultPlotOptions.arearange);
seriesTypes.areasplinerange = extendClass(seriesTypes.arearange, {
type: 'areasplinerange',
getPointSpline: seriesTypes.spline.prototype.getPointSpline
});
defaultPlotOptions.columnrange = merge(defaultPlotOptions.column, defaultPlotOptions.arearange, {
lineWidth: 1,
pointRange: null
});
seriesTypes.columnrange = extendClass(seriesTypes.arearange, {
type: 'columnrange',
translate: function () {
var series = this,
yAxis = series.yAxis,
plotHigh;
colProto.translate.apply(series);
each(series.points, function (point) {
var shapeArgs = point.shapeArgs;
point.plotHigh = plotHigh = yAxis.translate(point.high, 0, 1, 0, 1);
point.plotLow = point.plotY;
shapeArgs.y = plotHigh;
shapeArgs.height = point.plotY - plotHigh;
point.trackerArgs = shapeArgs;
});
},
drawGraph: noop,
pointAttrToOptions: colProto.pointAttrToOptions,
drawPoints: colProto.drawPoints,
drawTracker: colProto.drawTracker,
animate: colProto.animate
});
defaultPlotOptions.gauge = merge(defaultPlotOptions.line, {
dataLabels: {
enabled: true,
y: 15,
borderWidth: 1,
borderColor: 'silver',
borderRadius: 3,
style: {
fontWeight: 'bold'
},
verticalAlign: 'top',
zIndex: 2
},
dial: {
},
pivot: {
},
tooltip: {
headerFormat: ''
},
showInLegend: false
});
var GaugePoint = Highcharts.extendClass(Highcharts.Point, {
setState: function (state) {
this.state = state;
}
});
var GaugeSeries = {
type: 'gauge',
pointClass: GaugePoint,
angular: true,
translate: function () {
var series = this,
yAxis = series.yAxis,
center = yAxis.center;
series.generatePoints();
each(series.points, function (point) {
var dialOptions = merge(series.options.dial, point.dial),
radius = (pInt(pick(dialOptions.radius, 80)) * center[2]) / 200,
baseLength = (pInt(pick(dialOptions.baseLength, 70)) * radius) / 100,
rearLength = (pInt(pick(dialOptions.rearLength, 10)) * radius) / 100,
baseWidth = dialOptions.baseWidth || 3,
topWidth = dialOptions.topWidth || 1;
point.shapeType = 'path';
point.shapeArgs = {
d: dialOptions.path || [
'M',
-rearLength, -baseWidth / 2,
'L',
baseLength, -baseWidth / 2,
radius, -topWidth / 2,
radius, topWidth / 2,
baseLength, baseWidth / 2,
-rearLength, baseWidth / 2,
'z'
],
translateX: center[0],
translateY: center[1],
rotation: (yAxis.startAngleRad + yAxis.translate(point.y, null, null, null, true)) * 180 / Math.PI
};
point.plotX = center[0];
point.plotY = center[1];
});
},
drawPoints: function () {
var series = this,
center = series.yAxis.center,
pivot = series.pivot,
options = series.options,
pivotOptions = options.pivot,
renderer = series.chart.renderer;
each(series.points, function (point) {
var graphic = point.graphic,
shapeArgs = point.shapeArgs,
d = shapeArgs.d,
dialOptions = merge(options.dial, point.dial);
if (graphic) {
graphic.animate(shapeArgs);
shapeArgs.d = d;
} else {
point.graphic = renderer[point.shapeType](shapeArgs)
.attr({
stroke: dialOptions.borderColor || 'none',
'stroke-width': dialOptions.borderWidth || 0,
fill: dialOptions.backgroundColor || 'black',
rotation: shapeArgs.rotation
})
.add(series.group);
}
});
if (pivot) {
pivot.animate({
translateX: center[0],
translateY: center[1]
});
} else {
series.pivot = renderer.circle(0, 0, pick(pivotOptions.radius, 5))
.attr({
'stroke-width': pivotOptions.borderWidth || 0,
stroke: pivotOptions.borderColor || 'silver',
fill: pivotOptions.backgroundColor || 'black'
})
.translate(center[0], center[1])
.add(series.group);
}
},
animate: function () {
var series = this;
each(series.points, function (point) {
var graphic = point.graphic;
if (graphic) {
graphic.attr({
rotation: series.yAxis.startAngleRad * 180 / Math.PI
});
graphic.animate({
rotation: point.shapeArgs.rotation
}, series.options.animation);
}
});
series.animate = null;
},
render: function () {
this.group = this.plotGroup(
'group',
'series',
this.visible ? 'visible' : 'hidden',
this.options.zIndex,
this.chart.seriesGroup
);
seriesTypes.pie.prototype.render.call(this);
this.group.clip(this.chart.clipRect);
},
setData: seriesTypes.pie.prototype.setData,
drawTracker: seriesTypes.column.prototype.drawTracker
};
seriesTypes.gauge = Highcharts.extendClass(seriesTypes.line, GaugeSeries);
var seriesProto = Series.prototype,
mouseTrackerProto = Highcharts.MouseTracker.prototype;
seriesProto.toXY = function (point) {
var xy,
chart = this.chart,
plotX = point.plotX,
plotY = point.plotY;
point.rectPlotX = plotX;
point.rectPlotY = plotY;
point.deg = plotX / Math.PI * 180;
xy = this.xAxis.postTranslate(point.plotX, this.yAxis.len - plotY);
point.plotX = point.polarPlotX = xy.x - chart.plotLeft;
point.plotY = point.polarPlotY = xy.y - chart.plotTop;
};
function initArea(proceed, chart, options) {
proceed.call(this, chart, options);
if (this.chart.polar) {
this.closeSegment = function (path) {
var center = this.xAxis.center;
path.push(
'L',
center[0],
center[1]
);
};
this.closedStacks = true;
}
}
wrap(seriesTypes.area.prototype, 'init', initArea);
wrap(seriesTypes.areaspline.prototype, 'init', initArea);
wrap(seriesTypes.spline.prototype, 'getPointSpline', function (proceed, segment, point, i) {
var ret,
smoothing = 1.5,
denom = smoothing + 1,
plotX,
plotY,
lastPoint,
nextPoint,
lastX,
lastY,
nextX,
nextY,
leftContX,
leftContY,
rightContX,
rightContY,
distanceLeftControlPoint,
distanceRightControlPoint,
leftContAngle,
rightContAngle,
jointAngle;
if (this.chart.polar) {
plotX = point.plotX;
plotY = point.plotY;
lastPoint = segment[i - 1];
nextPoint = segment[i + 1];
if (this.connectEnds) {
if (!lastPoint) {
lastPoint = segment[segment.length - 2];
}
if (!nextPoint) {
nextPoint = segment[1];
}
}
if (lastPoint && nextPoint) {
lastX = lastPoint.plotX;
lastY = lastPoint.plotY;
nextX = nextPoint.plotX;
nextY = nextPoint.plotY;
leftContX = (smoothing * plotX + lastX) / denom;
leftContY = (smoothing * plotY + lastY) / denom;
rightContX = (smoothing * plotX + nextX) / denom;
rightContY = (smoothing * plotY + nextY) / denom;
distanceLeftControlPoint = Math.sqrt(Math.pow(leftContX - plotX, 2) + Math.pow(leftContY - plotY, 2));
distanceRightControlPoint = Math.sqrt(Math.pow(rightContX - plotX, 2) + Math.pow(rightContY - plotY, 2));
leftContAngle = Math.atan2(leftContY - plotY, leftContX - plotX);
rightContAngle = Math.atan2(rightContY - plotY, rightContX - plotX);
jointAngle = (Math.PI / 2) + ((leftContAngle + rightContAngle) / 2);
if (Math.abs(leftContAngle - jointAngle) > Math.PI / 2) {
jointAngle -= Math.PI;
}
leftContX = plotX + Math.cos(jointAngle) * distanceLeftControlPoint;
leftContY = plotY + Math.sin(jointAngle) * distanceLeftControlPoint;
rightContX = plotX + Math.cos(Math.PI + jointAngle) * distanceRightControlPoint;
rightContY = plotY + Math.sin(Math.PI + jointAngle) * distanceRightControlPoint;
point.rightContX = rightContX;
point.rightContY = rightContY;
}
if (!i) {
ret = ['M', plotX, plotY];
} else {
ret = [
'C',
lastPoint.rightContX || lastPoint.plotX,
lastPoint.rightContY || lastPoint.plotY,
leftContX || plotX,
leftContY || plotY,
plotX,
plotY
];
lastPoint.rightContX = lastPoint.rightContY = null;
}
} else {
ret = proceed.call(this, segment, point, i);
}
return ret;
});
wrap(seriesProto, 'translate', function (proceed) {
proceed.call(this);
if (this.chart.polar && !this.preventPostTranslate) {
var points = this.points,
i = points.length;
while (i--) {
this.toXY(points[i]);
}
}
});
wrap(seriesProto, 'getSegmentPath', function (proceed, segment) {
var points = this.points;
if (this.chart.polar && this.options.connectEnds !== false &&
segment[segment.length - 1] === points[points.length - 1] && points[0].y !== null) {
this.connectEnds = true;
segment = [].concat(segment, [points[0]]);
}
return proceed.call(this, segment);
});
function polarAnimate(proceed, init) {
var chart = this.chart,
animation = this.options.animation,
group = this.group,
markerGroup = this.markerGroup,
center = this.xAxis.center,
plotLeft = chart.plotLeft,
plotTop = chart.plotTop,
attribs;
if (chart.polar) {
if (chart.renderer.isSVG) {
if (animation === true) {
animation = {};
}
if (init) {
group.attrSetters.scaleX = group.attrSetters.scaleY = function (value, key) {
this[key] = value;
if (this.scaleX !== UNDEFINED && this.scaleY !== UNDEFINED) {
this.element.setAttribute('transform', 'translate(' + this.translateX + ',' + this.translateY + ') scale(' +
this.scaleX + ',' + this.scaleY + ')');
}
return false;
};
attribs = {
translateX: center[0] + plotLeft,
translateY: center[1] + plotTop,
scaleX: 0,
scaleY: 0
};
group.attr(attribs);
if (markerGroup) {
markerGroup.attrSetters = group.attrSetters;
markerGroup.attr(attribs);
}
} else {
attribs = {
translateX: plotLeft,
translateY: plotTop,
scaleX: 1,
scaleY: 1
};
group.animate(attribs, animation);
if (markerGroup) {
markerGroup.animate(attribs, animation);
}
this.animate = null;
}
}
} else {
proceed.call(this, init);
}
}
wrap(seriesProto, 'animate', polarAnimate);
wrap(colProto, 'animate', polarAnimate);
wrap(seriesProto, 'setTooltipPoints', function (proceed, renew) {
if (this.chart.polar) {
extend(this.xAxis, {
tooltipLen: 360,
tooltipPosName: 'deg'
});
}
return proceed.call(this, renew);
});
wrap(colProto, 'translate', function (proceed) {
var xAxis = this.xAxis,
len = this.yAxis.len,
center = xAxis.center,
startAngleRad = xAxis.startAngleRad,
renderer = this.chart.renderer,
start,
points,
point,
i;
this.preventPostTranslate = true;
proceed.call(this);
if (xAxis.isRadial) {
points = this.points;
i = points.length;
while (i--) {
point = points[i];
start = point.barX + startAngleRad;
point.shapeType = 'path';
point.shapeArgs = {
d: renderer.symbols.arc(
center[0],
center[1],
len - point.plotY,
null,
{
start: start,
end: start + point.pointWidth,
innerR: len - pick(point.yBottom, len)
}
)
};
this.toXY(point);
}
}
});
wrap(colProto, 'alignDataLabel', function (proceed, point, dataLabel, options, alignTo, isNew) {
if (this.chart.polar) {
var angle = point.rectPlotX / Math.PI * 180,
align,
verticalAlign;
if (options.align === null) {
if (angle > 20 && angle < 160) {
align = 'left';
} else if (angle > 200 && angle < 340) {
align = 'right';
} else {
align = 'center';
}
options.align = align;
}
if (options.verticalAlign === null) {
if (angle < 45 || angle > 315) {
verticalAlign = 'bottom';
} else if (angle > 135 && angle < 225) {
verticalAlign = 'top';
} else {
verticalAlign = 'middle';
}
options.verticalAlign = verticalAlign;
}
seriesProto.alignDataLabel.call(this, point, dataLabel, options, alignTo, isNew);
} else {
proceed.call(this, point, dataLabel, options, alignTo, isNew);
}
});
wrap(mouseTrackerProto, 'getIndex', function (proceed, e) {
var ret,
chart = this.chart,
center,
x,
y;
if (chart.polar) {
center = chart.xAxis[0].center;
x = e.chartX - center[0] - chart.plotLeft;
y = e.chartY - center[1] - chart.plotTop;
ret = 180 - Math.round(Math.atan2(x, y) / Math.PI * 180);
} else {
ret = proceed.call(this, e);
}
return ret;
});
wrap(mouseTrackerProto, 'getMouseCoordinates', function (proceed, e) {
var chart = this.chart,
ret = {
xAxis: [],
yAxis: []
};
if (chart.polar) {
each(chart.axes, function (axis) {
var isXAxis = axis.isXAxis,
center = axis.center,
x = e.chartX - center[0] - chart.plotLeft,
y = e.chartY - center[1] - chart.plotTop;
ret[isXAxis ? 'xAxis' : 'yAxis'].push({
axis: axis,
value: axis.translate(
isXAxis ?
Math.PI - Math.atan2(x, y) :
Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2)),
true
)
});
});
} else {
ret = proceed.call(this, e);
}
return ret;
});
}(Highcharts));
