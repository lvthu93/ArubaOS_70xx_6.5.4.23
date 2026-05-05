function convertDate (date, format, returnType) {
if (date != undefined && date.length == 0) return "";
USER_DATE_FORMAT = USER_DATE_FORMAT || 'M d, Y h:i';
XML_DATE_FORMAT = XML_DATE_FORMAT || 'm/d/Y H:i';
var month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
format = format || XML_DATE_FORMAT;
var d = !isNaN(new Date(date)) ? new Date(date) : new Date();
var addLeadingZero = function (value) {
return value < 10 ? '0' + value : value;
}
var correctionMonth = date instanceof Date ? 1 : 0;
if (returnType == 'xml') correctionMonth = 1;
var result = '';
var ampm = ' AM';
var hhFormat12 = false;
for (var i=0; i<format.length; i++) {
var cur = format.substr(i,1);
switch (cur) {
case 'M':
result += month[d.getMonth()];
break;
case 'm':
result += addLeadingZero(d.getMonth()+correctionMonth);
break;
case 'd':
result += addLeadingZero(d.getDate());
break;
case 'Y':
result += d.getFullYear();
break;
case 'H':
result += addLeadingZero(d.getHours());
break;
case 'h':
var hh = d.getHours();
if (hh == 0) hh= 12;
else if (hh > 12) { hh-= 12; ampm = ' PM';}
else if (hh==12) ampm = ' PM';
result += addLeadingZero(hh);
hhFormat12 = true;
break;
case 'i':
result += !hhFormat12 ? addLeadingZero(d.getMinutes()) :  addLeadingZero(d.getMinutes()) + ampm;
break;
default: result+=cur;
break;
}
}
return result;
}
