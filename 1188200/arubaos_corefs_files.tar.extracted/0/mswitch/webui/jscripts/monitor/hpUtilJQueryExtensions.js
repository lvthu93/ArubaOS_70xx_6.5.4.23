(function ($) {
'use strict';
if (!window.console) {
window.console = {};
}
if (!window.console.error) {
window.console.error = function () {};
}
if (!window.console.log) {
window.console.log = window.console.error;
}
if (!window.console.trace) {
window.console.trace = window.console.log;
}
window.console.traceError = function (message, error) {
var params = [],
arg,
i;
for (i = 0; i < arguments.length; i+=1) {
arg = arguments[i];
params.push(arg.toString ? arg.toString() : arg);
if (arg.stack) {
params.push('\n');
params.push(arg.stack);
}
}
if (!window.console.error.apply) {
window.console.error = Function.prototype.bind.call(window.console.error, window.console);
}
window.console.error.apply(window.console, params);
};
if ($.safeEach) {
throw new Error("$.safeEach already defined!!");
} else {
$.safeEach = function (object, fn) {
if (!object) {
throw new Error('safeEach: object must not be null. Received: ' + object);
}
var key,
i,
len = object.length,
isObj = len === undefined || $.isFunction(object);
if (isObj) {
for (key in object) {
if (object.hasOwnProperty(key)) {
if (fn(key, object[key]) === false) {
break;
}
}
}
} else {
for (i = 0; i < len; i++) {
if (fn(i, object[i]) === false) {
break;
}
}
}
};
}
var NUMERIC_SYMBOLS = ['k', 'M', 'G', 'T', 'P', 'E']
if ($.scaleValue) {
throw new Error("$.safeEach already defined!!");
} else {
$.scaleValue = function (value, precision) {
if (!value) {
return value;
}
if (!precision) {
precision = 3;
}
var numValue = Number(value);
if (isNaN(numValue)) {
return value;
}
if (numValue < 1000) {
return numValue.toFixed(0);
}
var nbK = Math.floor(Math.log(numValue) / Math.log(1000));
if (nbK > NUMERIC_SYMBOLS.length) {
nbK = NUMERIC_SYMBOLS.length;
}
var scaledValue = numValue / Math.pow(1000, nbK);
var symbol = nbK > 0 ? NUMERIC_SYMBOLS[nbK - 1] : '';
return Number(scaledValue).toPrecision(precision) + symbol;
}
}
}(jQuery));
