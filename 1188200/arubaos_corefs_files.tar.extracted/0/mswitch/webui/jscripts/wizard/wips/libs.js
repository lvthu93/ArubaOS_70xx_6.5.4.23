
function E (id) {
return $('#' + id);
}
function clone(obj) {
if(obj == null || typeof(obj) != 'object')
return obj;
var temp = new obj.constructor();
for(var key in obj)
temp[key] = clone(obj[key]);
return temp;
}
function defined(obj) {
return (typeof obj != 'undefined');
}
function initDialogButtons ($dialog, handlerOk, handlerCancel) {
var $ok = $dialog.find(".buttonOK")
$ok.button({});
if (handlerOk) $ok[0].button.clickHandler(handlerOk);
var $cancel = $dialog.find(".buttonCancel");
$cancel.button({});
if (handlerCancel) $cancel[0].button.clickHandler(handlerCancel);
}
function clearDialogValues ($dialog, type) {
type = type || 'text';
$dialog.find('input:'+type).val("");
}
function debug (e) {
if(window.console) console.debug(e);
}
(function($) {
$.cloneObj = function (obj){
if(obj == null || typeof(obj) != 'object')
return obj;
var temp = new obj.constructor();
for(var key in obj)
temp[key] = $.cloneObj(obj[key]);
return temp;
}
$.fn.html_hack = function()
{
init();
function init () {
$(window).resize(setMenuHeight);
setMenuHeight();
}
function setMenuHeight() {
var menu = $('#menu');
menu.hide();
menu.height(0);
var empty_area =  WIPS.$sidebar.height() - $('#menu-tabs-t').height();
var menu_li_height = Math.floor(empty_area / WIPS.Globals.menu_items_count);
if (menu_li_height < 30) menu_li_height = 30;
var menu_height = empty_area ;
menu.height(menu_height);
menu.show();
$('#menu .menu-item').height(menu_li_height);
$('#menu .menu-item .menu-marker').height(menu_li_height - 1);
menu_height< menu_li_height * WIPS.Globals.menu_items_count ? menu.css("overflow-y","scroll") : menu.css("overflow-y","hidden");
var text_little = $('.menu-item .menu-text-little');
if ( menu_height < 472 ) {
text_little.addClass('displayNone');
} else {
text_little.removeClass('displayNone');
}
}
};
$.fn.check = function(mode) {
var mode = mode || 'on';
return this.each(function() {
switch(mode) {
case 'on':
this.checked = true;
break;
case 'off':
this.checked = false;
break;
case 'toggle':
this.checked = !this.checked;
break;
}
});
};
$.fn.ellipsis = function (value, maxLength) {
return this.each(function() {
var ellipsisValue = value;
if (value!= undefined) {
if (value.length > maxLength) {
ellipsisValue = value.substr(0, maxLength - 3) + '...';
if ($(this)) {
$(this).attr('title', value);
}
}
$(this).text(ellipsisValue);
};
});
};
$.fn.cancelEventBubble = function (options) {
return this.each(function() {
$(this).click(function(oEvent){
if(oEvent && oEvent.stopPropagation)
oEvent.stopPropagation();
else
window.event.cancelBubble = true;
});
});
};
$.fn.checkShouldMadeChange = function() {
this.find('input').clickMadeChange().keypressMadeChange();
this.find('select').clickMadeChange();
this.find('.buttonPE').clickMadeChange();
this.find('.clickMadeChange').clickMadeChange();
}
$.fn.clickMadeChange = function() {
return this.each(function() {
$(this).click(function(){
WIPS.Page.currentMenuIsLast();
});
});
};
$.fn.keypressMadeChange = function() {
return this.each(function() {
$(this).keypress(function(){
WIPS.Page.currentMenuIsLast();
});
});
};
$.fn.LoadXmlFile = function(options) {
var xml_file = 0;
var settings = {
xmlUrl: null,
searchOptions: null,
ajaxOptions : {
type     : 'POST',
dataType : 'xml',
async: false,
error: ajaxError,
success  : ajaxSuccess
}
};
settings = jQuery.extend(settings, options);
if (!settings.xmlUrl) return false;
settings.ajaxOptions.url = settings.xmlUrl;
settings.ajaxOptions.data = settings.searchOptions;
$.ajax(settings.ajaxOptions);
function ajaxSuccess (xml, status) {
if (status == 'success') {
xml_file = xml;
} else {
ajaxError(null, status);
}
};
function ajaxError  (XMLReqObj, status) {
alert ('Sorry !  Ajax error ! \n Status:' + status);
}
return xml_file;
};
$.fn.ParseXmlFile = function(xml_file, options) {
var defaults = {
fileType            : "new",
toSelect            : '0',
include_first_field : false,
group               : "Default"
};
defaults.searchOptions = new Array ('*','*','*','*','*','*','*','*','*','*','*')
var settings = $.extend(defaults, options);
switch (settings.fileType) {
case "new":
return parseNewAP (xml_file,settings);
break;
case "wips_setupdata":
return parseApSetupData (xml_file,settings);
break;
}
function parseNewAP (xml_file, settings) {
var dataElements = $('r', xml_file);
var cellsArray = $('c', xml_file);
var countCellsInElement = cellsArray.length / dataElements.length;
var dataArr = new Array();
var itemIndex = 0;
if (!settings.include_first_field)  var begin_r = 1;
else var begin_r = 0;
for (var num_r = begin_r; num_r < dataElements.length; num_r++) {
dataArr[itemIndex] = new Array();
for (var elementIndex = 0; elementIndex < settings.toSelect.length; elementIndex++) {
dataArr[itemIndex][elementIndex] = $(cellsArray[( countCellsInElement * num_r )  + ( settings.toSelect[elementIndex] * 1 )]).text();
}
itemIndex++;
}
return dataArr;
}
function reference (xml_file) {
var dataElements = $('r', xml_file);
var itemIndex=0;
var elementIndex=0;
var dataArr = new Array();
$.each(dataElements, function(i) {
var cellData = $('r:eq('+(i)+') c:eq(0)', xml_file);
if (cellData.text().substring(0,8)=='ap-group') {
dataArr[elementIndex] = new Array();
var res = cellData.text().match(/"(.*)"/);
dataArr[elementIndex][0]=res[1];
elementIndex++;
}
});
return dataArr;
}
}
$.fn.markAsErrorElement = function() {
return this.each(function() {
this.focus();
$(this).addClass(WIPS.Globals.class_error_element);
$(this).one('keydown', function(e){
$.errorPopup.hide();
$(this).removeClass(WIPS.Globals.class_error_element);
});
});
};
$.fn.unMarkErrorElement = function() {
return this.each(function() {
if ($(this).is('.' + WIPS.Globals.class_error_element)) {
$(this).removeClass(WIPS.Globals.class_error_element);
$.errorPopup.hide();
}
});
};
$.fn.unMarkAllErrorElements = function() {
$.errorPopup.hide();
$('.' + WIPS.Globals.class_error_element).unMarkErrorElement();
}
$.fn.setFocus = function(option) {
if (typeof(option)=='undefined') option='text';
var result = false;
var f = $(this).find('input:'+option+':visible:first');
setTimeout(function() {
f.select();
if ((typeof(f)!='undefined') && (f.length>0)) result = true;
}
, 20);
return result;
}
$.errorPopup = {
options: {
error_element_id: 'error',
fadeSpeed: 'normal',
separator: '. '
},
show: function (message, settings) {
var settings = jQuery.extend(this.options, settings);
var count_show_errors = 2;
$error_element = $('#'+this.options.error_element_id);
var format_message = message;
if (typeof(message) == 'object') {
format_message = '';
for (var i = 0; i < count_show_errors; i++) {
if (message[i]) {
if (format_message) format_message += this.options.separator;
format_message += message[i];
}
}
}
if ($error_element.is(":visible")) {
var fadeSpeed = settings.fadeSpeed;
$error_element.fadeOut(fadeSpeed, function() {
$error_element.text(format_message);
$error_element.fadeIn(fadeSpeed);
} ) ;
} else {
$error_element.text(format_message);
$error_element.show();
}
},
showValidError: function(errors) {
var messages = new Array();
for (var i = 0; i < errors.length; i++) {
messages.push(errors[i].message)
}
return this.show(messages);
},
hide: function () {
$('#'+this.options.error_element_id).hide();
}
}
$.validation = {
messages : {
name: "The name should contain {1} to {2} characters"
},
isValid: function(value, rules, checkAllRule) {
if (typeof(checkAllRule) == 'undefined') checkAllRule = true;
var validationErrors = new Array();
var self = this;
$.each(rules, function(key, data){
if (!checkAllRule && validationErrors.length > 0) return true;
var validMethod = self.method[key];
var v = new Array();
v[0] = value;
var allArgs = v.concat(data.args);
if (!validMethod.apply(self, allArgs)) {
if (data.message) {
var message = data.message;
} else {
var message = self.messages[key];
}
message = self.getFormatMessage(message, allArgs);
validationErrors.push({
method: key,
message: message
} );
if (!checkAllRule) return;
};
});
return validationErrors;
},
getFormatMessage: function(message, args) {
for(var i = 0; i < args.length; i++) {
message = message.replace(new RegExp('\\{' + i + '\\}', 'g'), args[i]);
}
return message;
},
method: {
maxValue: function(value, maxVal) {
if ( value < maxVal ) return true ;
return false;
},
minValue: function(value, minVal) {
if ( value > minVal ) return true ;
return false;
},
between: function(value, minVal, maxVal) {
if (value > minVal && value < maxVal && parseInt(value).toString().length==value.length) return true;
return false;
},
empty: function (value) {
if (value.length != 0) return true;
return false;
},
name: function (value, minVal, maxVal) {
if (value.length >= minVal && value.length <= maxVal) return true;
return false;
},
spaces: function (value) {
if (value==$.trim(value)) return true;
return false;
},
gain: function (value) {
if (isNaN(value)) return false;
var parts = value.split('.');
if (parts.length > 2 || parts[0].length > 2) return false;
if (parts.length > 1)
if (parts[1].length != 1 || parts[0].length == 0 || parts[1].length == 0) return false;
if (value >=0 && value <=63) return true;
return false;
},
maxTextLength: function (value, maxLength) {
if (value.length >= 0 && value.length < maxLength) return true;
return false;
},
bearing: function (value) {
if (!isNaN(value) && value > 0 && value <= 180 && value.length < 4) return true;
return false;
},
tilt: function (value) {
if (!isNaN(value) && value.length > 0 && value >= -90 && value <= 90 && value.length < 4) return true;
return false;
}
}
}
$.ui = $.ui || {};
})(jQuery);
