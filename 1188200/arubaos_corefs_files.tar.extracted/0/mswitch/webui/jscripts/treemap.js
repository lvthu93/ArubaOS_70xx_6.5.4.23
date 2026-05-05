var TreemapUtils = {};
var Treemap = {};
var TreemapSingleRow = {};
(function() {
"use strict";
TreemapUtils.isArray = function(arr) {
return arr && arr.constructor === Array;
};
TreemapUtils.sumArray = function(arr) {
var sum = 0;
var i;
for (i = 0; i < arr.length; i++) {
sum += arr[i];
}
return sum;
};
})();
(function() {
"use strict";
Treemap.generate = function(){
function Container(xoffset, yoffset, width, height) {
this.xoffset = xoffset;
this.yoffset = yoffset;
this.height = height;
this.width = width;
this.shortestEdge = function () {
return Math.min(this.height, this.width);
};
this.getCoordinates = function (row) {
var coordinates = [];
var subxoffset = this.xoffset, subyoffset = this.yoffset;
var areawidth = TreemapUtils.sumArray(row) / this.height;
var areaheight = TreemapUtils.sumArray(row) / this.width;
var i;
if (this.width >= this.height) {
for (i = 0; i < row.length; i++) {
coordinates.push([subxoffset, subyoffset, subxoffset + areawidth, subyoffset + row[i] / areawidth]);
subyoffset = subyoffset + row[i] / areawidth;
}
} else {
for (i = 0; i < row.length; i++) {
coordinates.push([subxoffset, subyoffset, subxoffset + row[i] / areaheight, subyoffset + areaheight]);
subxoffset = subxoffset + row[i] / areaheight;
}
}
return coordinates;
};
this.cutArea = function (area, min_size) {
var newcontainer;
var min_size = min_size || 0;
if (this.width >= this.height) {
var areawidth = area / this.height;
var newwidth = this.width - areawidth;
if (newwidth < min_size) {
newwidth = min_size;
}
newcontainer = new Container(this.xoffset + areawidth, this.yoffset, newwidth, this.height);
} else {
var areaheight = area / this.width;
var newheight = this.height - areaheight;
if (newheight < min_size) {
newheight = min_size;
}
newcontainer = new Container(this.xoffset, this.yoffset + areaheight, this.width, newheight);
}
return newcontainer;
};
}
function normalize(data, area) {
var normalizeddata = [];
var sum = TreemapUtils.sumArray(data);
var multiplier = area / sum;
var i;
for (i = 0; i < data.length; i++) {
normalizeddata[i] = data[i] * multiplier;
}
return normalizeddata;
}
function treemapMultidimensional(data, width, height, xoffset, yoffset, min_size) {
xoffset = (typeof xoffset === "undefined") ? 0 : xoffset;
yoffset = (typeof yoffset === "undefined") ? 0 : yoffset;
var min_size = min_size || 0;
var mergeddata = [];
var mergedtreemap;
var results = [];
var i;
if(TreemapUtils.isArray(data[0])) {
for(i=0; i<data.length; i++) {
mergeddata[i] = sumMultidimensionalArray(data[i]);
}
mergedtreemap = treemapSingledimensional(mergeddata, width, height, xoffset, yoffset, min_size);
for(i=0; i<data.length; i++) {
results.push(treemapMultidimensional(data[i], mergedtreemap[i][2] - mergedtreemap[i][0], mergedtreemap[i][3] - mergedtreemap[i][1], mergedtreemap[i][0], mergedtreemap[i][1], min_size));
}
} else {
results = treemapSingledimensional(data,width,height, xoffset, yoffset, min_size);
}
return results;
}
function treemapSingledimensional(data, width, height, xoffset, yoffset, min_size) {
xoffset = (typeof xoffset === "undefined") ? 0 : xoffset;
yoffset = (typeof yoffset === "undefined") ? 0 : yoffset;
var min_size = min_size || 0;
var rawtreemap = squarify(normalize(data, width * height), [], new Container(xoffset, yoffset, width, height), [], min_size);
return flattenTreemap(rawtreemap);
}
function flattenTreemap(rawtreemap) {
var flattreemap = [];
var i, j;
for (i = 0; i < rawtreemap.length; i++) {
for (j = 0; j < rawtreemap[i].length; j++) {
flattreemap.push(rawtreemap[i][j]);
}
}
return flattreemap;
}
function squarify(data, currentrow, container, stack, min_size) {
var length;
var nextdatapoint;
var newcontainer;
var min_size = min_size || 0;
if (data.length === 0) {
stack.push(container.getCoordinates(currentrow));
return;
}
length = container.shortestEdge();
nextdatapoint = data[0];
if (improvesRatio(currentrow, nextdatapoint, length)) {
currentrow.push(nextdatapoint);
squarify(data.slice(1), currentrow, container, stack, min_size);
} else {
newcontainer = container.cutArea(TreemapUtils.sumArray(currentrow), min_size);
stack.push(container.getCoordinates(currentrow));
squarify(data, [], newcontainer, stack, min_size);
}
return stack;
}
function improvesRatio(currentrow, nextnode, length) {
var newrow;
if (currentrow.length === 0) {
return true;
}
newrow = currentrow.slice();
newrow.push(nextnode);
var currentratio = calculateRatio(currentrow, length);
var newratio = calculateRatio(newrow, length);
return currentratio >= newratio;
}
function calculateRatio(row, length) {
var min = Math.min.apply(Math, row);
var max = Math.max.apply(Math, row);
var sum = TreemapUtils.sumArray(row);
return Math.max(Math.pow(length, 2) * max / Math.pow(sum, 2), Math.pow(sum, 2) / (Math.pow(length, 2) * min));
}
function sumMultidimensionalArray(arr) {
var i, total = 0;
if(TreemapUtils.isArray(arr[0])) {
for(i=0; i<arr.length; i++) {
total += sumMultidimensionalArray(arr[i]);
}
} else {
total = TreemapUtils.sumArray(arr);
}
return total;
}
return treemapMultidimensional;
}();
})();
(function() {
"use strict";
TreemapSingleRow.generate = function(){
function generate(data, width, height, xoffset, yoffset, min_size) {
var nodes = [];
var sum = TreemapUtils.sumArray(data);
var multiplier = width / sum;
var y1 = yoffset;
var y2 = height + yoffset;
var x = xoffset;
for (var i = 0; i < data.length; i++) {
var w = data[i] * multiplier;
var x1 = x;
var x2 = x + w;
nodes.push([x1, y1, x2, y2]);
x = x + w;
}
return nodes;
}
return generate;
}();
})();
(function() {
"use strict";
Treemap.draw = function(){
function isArray(arr) {
return arr && arr.constructor === Array;
}
function isFunction(func) {
return func && func.constructor === Function;
}
function mergeProperties(originalproperties, newproperties) {
var property;
for (property in newproperties) {
if (newproperties.hasOwnProperty(property)) {
originalproperties[property] = newproperties[property];
}
}
return originalproperties;
}
function drawTreemap(paper, boxes, labels, titles, styles, index, eventHandlers) {
var i,j;
var newindex;
var label;
var title;
if(isArray(boxes[0][0])) {
for(i=0; i<boxes.length; i++) {
newindex = index.slice();
newindex.push(i);
drawTreemap(paper, boxes[i],labels, titles, styles, newindex);
}
} else {
for(i=0; i<boxes.length; i++) {
newindex = index.slice();
newindex.push(i);
label = labels;
title = titles;
for(j=0; j<newindex.length; j++){
label = label[newindex[j]];
if (typeof label == 'undefined') {
label = '';
}
title = title ? title[newindex[j]] : null;
}
styles.draw(boxes[i], label, newindex, title, eventHandlers);
}
}
}
function draw(element, type, width, height, data, labels, titles, styles, eventHandlers, min_size) {
var paper, background, nodes, labelFormatter, boxDrawer;
styles = (typeof styles === "undefined") ? [] : styles;
labelFormatter = function () {
var averagelabelsize = totalLabelLength(labels) / countLabels(labels);
function totalLabelLength(arr) {
var i, total = 0;
if(isArray(arr[0])) {
for(i=0; i<arr.length; i++) {
total += totalLabelLength(arr[i]);
}
} else {
for (i = 0; i<arr.length; i++){
total += arr[i].length;
}
}
return total;
}
function countLabels(arr) {
var i, total = 0;
if(isArray(arr[0])) {
for(i=0; i<arr.length; i++) {
total += countLabels(arr[i]);
}
} else {
for (i = 0; i<arr.length; i++){
total += 1;
}
}
return total;
}
function fontSize(width, height) {
var area = width*height;
var arearoot = Math.pow(area, 0.5);
var size = arearoot / averagelabelsize;
return Math.max(Math.min( size, 20), 10);
}
function style(coordinates, index) {
return { "fill" : "#FCFCFC", "font-size": fontSize(coordinates[2] - coordinates[0], coordinates[3] - coordinates[1] )};
}
return style;
}();
var boxFormatter = function (coordinates, index) {
var colors = ["hsb(0,1,0.4)", "hsb(0.2,1,0.4)", "hsb(0.4,1,0.4)", "hsb(0.6,1,0.4)", "hsb(0.8,1,0.4)"];
var color = (index.length === 1) ? colors[2] : colors[(index[0] + 2) % 5];
return  { "stroke": "FEFEFE", "fill" : color};
};
boxDrawer = function () {
function drawbox(coordinates, label, newindex, title, eventHandlers) {
function addHandlers(obj, eventHandlers) {
if (typeof eventHandlers !== "undefined") {
if (eventHandlers.click)
obj.click(eventHandlers.click);
if (eventHandlers.mouseover)
obj.mouseover(eventHandlers.mouseover);
if (eventHandlers.mouseover)
obj.mouseout(eventHandlers.mouseout);
}
}
var x1=coordinates[0], y1=coordinates[1], x2=coordinates[2], y2=coordinates[3];
var box, text;
var boxattr, labelattr;
var rgbobj;
box = paper.rect(x1, y1, x2 - x1, y2 - y1);
boxattr = isFunction(styles.box) ? styles.box(coordinates, newindex) : styles.box;
boxattr = mergeProperties(boxFormatter(coordinates, newindex), boxattr);
if (title) {
boxattr = mergeProperties(boxattr, {title:title});
}
if ("fill-opacity" in boxattr) {
rgbobj = Raphael.getRGB(boxattr.fill);
if (!rgbobj.error) {
boxattr.fill = "rgba(" + rgbobj.r + "," + rgbobj.g + "," + rgbobj.b + "," + boxattr['fill-opacity'] + ")";
}
}
box.attr(boxattr);
box.data("idx", newindex[0]);
box.node.setAttribute("class","box");
addHandlers(box, eventHandlers);
text = paper.text((x1 + x2) / 2, (y1 + y2) / 2, label);
labelattr = isFunction(styles.label) ? styles.label(coordinates, newindex) : styles.label;
labelattr = mergeProperties(labelFormatter(coordinates, newindex), labelattr);
text.attr(labelattr);
text.data("idx", newindex[0]);
text.node.setAttribute("class","box");
addHandlers(text, eventHandlers);
if(text.getBBox().width > x2-x1 && text.getBBox().width <= y2-y1) {
text.rotate(-90);
}
if(text.getBBox().width > x2-x1 || text.getBBox().height > y2-y1) {
text.remove();
}
}
return drawbox;
}();
styles.background = (typeof styles.background  === "undefined") ? {} : styles.background;
styles.label = (typeof styles.label  === "undefined") ? {} : styles.label;
styles.box = (typeof styles.box  === "undefined") ? {} : styles.box;
styles.draw = (typeof styles.draw  === "undefined") ? boxDrawer : styles.draw;
styles.paddings = (typeof styles.paddings  === "undefined") ? {left:0, right:0, top:0, bottom:0} : styles.paddings;
var new_width  = width - (styles.paddings.left + styles.paddings.right);
var new_height = height - (styles.paddings.top + styles.paddings.bottom);
paper = new Raphael(element, width, height);
background = paper.rect(styles.paddings.left, styles.paddings.top, new_width, new_height);
background.attr(styles.background);
if (type == 'treemapSingleRow') {
nodes = TreemapSingleRow.generate(data, new_width, new_height, styles.paddings.left, styles.paddings.top, min_size);
} else {
nodes = Treemap.generate(data, new_width, new_height, styles.paddings.left, styles.paddings.top, min_size);
}
drawTreemap(paper, nodes, labels, titles, styles, [], eventHandlers);
return paper;
}
return draw;
}();
})();
