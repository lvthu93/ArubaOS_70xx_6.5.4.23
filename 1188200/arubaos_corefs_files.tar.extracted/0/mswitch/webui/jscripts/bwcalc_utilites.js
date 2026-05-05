function disableMouseSelection (targetEl){
function selectElement (element)
{
if (typeof(element.length)!='undefined') {
$element = $(element);
} else {
$element = $([element]);
}
$.each($element, function(i, element) {
if (element.tagName.toLowerCase()=='input' || element.tagName.toLowerCase()=='textarea') $(element).focus( function() { this.select();} );
element.onselectstart=function(){
document.onselectstart=new Function ('return true')
}
element.onmouseup=function(){
document.onselectstart=new Function ('return false')
}
})
}
var omitformtags=["input", "textarea", "select"];
if (typeof targetEl!="undefined") {
selectElement(targetEl);
} else {
if (typeof document.onselectstart!="undefined"){
document.onselectstart=new Function ("return false")
if (document.getElementsByTagName){
tags=document.getElementsByTagName('*');
for (j = 0; j < tags.length; j++) {
for (i = 0; i < omitformtags.length; i++)
if (tags[j].tagName.toLowerCase()==omitformtags[i])
selectElement(tags[j]);
}
}
} else {
document.onmousedown= function (e) {
if (e.target.tagName.toLowerCase()=='input') $(e.target).focus( function() { this.select();} );
for (i = 0; i < omitformtags.length; i++)
if (omitformtags[i]==(e.target.tagName.toLowerCase()))
return;
return false;
}
document.onmouseup=new Function ('return true');
}
}
};
;(function ($) {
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
};
$.fn.setValues = function(values, options) {
var settings = {};
settings = jQuery.extend(settings, options);
return this.each(function() {
var $this = $(this);
$this.empty();
$this.append('<option value="null"> - Select - </option>');
for (var i = 0; i < values.length; i++) {
var label = values[i];
var value = values[i];
if (typeof(values[i]) == 'object') {
var label = values[i].label;
var value = values[i].value;
}
$this.append('<option value=' + value + '>' + label + '</option>');
}
$this.trigger('change');
});
};
$.fn.getVal = function(options) {
var settings = {};
settings = jQuery.extend(settings, options);
var value;
if (this[0].tagName == "INPUT" && this[0].type == "checkbox") {
value = this[0].checked;
} else {
value = this.val();
}
return value;
}
$.fn.enterOnlyDigits = function(options) {
var settings = {};
settings = jQuery.extend(settings, options);
return this.each(function() {
var $this = $(this);
$this.keydown(function(e){
var key =  e.keyCode ;
if (e.ctrlKey || e.altKey || key < 32) {
return true;
}
if ((key >= 48 && key <= 57) || (key >= 96 && key <= 105)) {
return true;
}
return false;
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
})(jQuery);
