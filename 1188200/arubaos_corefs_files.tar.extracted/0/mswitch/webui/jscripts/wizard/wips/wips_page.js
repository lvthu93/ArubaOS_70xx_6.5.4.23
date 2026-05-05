
function WIPSPage() {
var panel;
var xml_file;
var xml_help;
var current_page;
var current_menu_num;
var menu_branch;
var elements_contaner;
var last_active_menu;
var storage_hash;
var companyData;
var button_cancel;
var button_next;
var button_back;
var button_finish;
var button_close;
var self = this;
var setting  = {
xmlFile               : '/wizard_xml/wips_pages.xml',
xml_help              : 'wips_help.xml',
default_menu_path     : 'default',
id_headerTitle        : "c-header-title",
id_headerText         : "c-header-text",
id_helpText           : "help-content",
id_menu               : "menu",
id_panel              : 'c-panel',
id_elements_contaner  : 'pclist',
menu_item             : 'menu-item',
menu_active_class     : 'menu-item-active',
disabled_menu_item    : 'disabled_menu_item',
menu_skip             : 'menu-skip',
menu_text_little      : 'span.menu-text-little',
menu_completed_class  : 'menu-item-completed',
workflow_tab          : 'tab1',
button_cancel         : "#c-footer a.cancel",
button_next           : "#c-footer a.next",
button_back           : "#c-footer a.back",
button_finish         : "#c-footer a.finish",
button_close          : "#c-footer a.close",
markActiveTable_class : 'tableIsSelected'
}
this._construct = function() {
current_page = 0;
storage_hash = new Array();
panel = E(setting.id_panel);
elements_contaner = E(setting.id_elements_contaner);
$(window).resize(this.setMenuHeight);
this.initButtons();
this.receiveXML();
$('#menu-tabs-t .tab').click(this.setHelpHeight);
xml_help = $.fn.LoadXmlFile( {
xmlUrl: WIPS.Globals.xml_path + setting.xml_help
} );
}
this.setBranch = function(newBranch) {
menu_branch = newBranch;
this.processWorkflowMenu();
}
this.getMenuBranch = function() {
return menu_branch;
}
this.processWorkflowMenu = function () {
this.unmakeClickableWorkflow();
var branch = $('branch[id=' + menu_branch + ']', xml_file);
var tasks = $('tasks task', xml_file);
var bracnhesTasks = $('item', branch).find('task');
var activeTask = new Array();
for (var i = 0; i < bracnhesTasks.length; i++ ) {
activeTask.push($(bracnhesTasks[i]).text());
}
for(var y = 0; y < tasks.length; y++) {
var tmp1 = $(tasks[y]);
var indexInActiveTask = $.inArray(tmp1.attr('id'), activeTask);
if ( indexInActiveTask >= 0) {
this.makeClickableWorkflowItem(y + 1, indexInActiveTask);
} else {
this.setMenuTextLittle('', y + 1);
}
if (y > 2) E(setting.id_menu).find('.' + setting.menu_item + ':eq('+ y +')').removeClass(setting.disabled_menu_item).removeClass(setting.menu_skip);
}
};
this.getXmlFile = function() {
return xml_file;
}
this.getCompanyData = function() {
return companyData;
}
this.makeClickableWorkflowItem = function(page_num, branch_num) {
var self = this;
E(setting.id_menu).find('.' + setting.menu_item + ':eq('+ page_num +')').bind('click',function () {
if ($(this).is('.'+setting.menu_completed_class)) self.openPage(branch_num, true);
});
}
this.unmakeClickableWorkflow = function() {
E(setting.id_menu).find('.' + setting.menu_item).unbind('click');
}
this.initButtons = function() {
var selfs = this;
button_cancel = $(setting.button_cancel);
button_next = $(setting.button_next);
button_back = $(setting.button_back);
button_finish = $(setting.button_finish);
button_close = $(setting.button_close);
function showExitPopUp() {
$.blockUI({ message: $('#exit_popup'), css: {width: 220 + 'px', cursor:"auto", top: 30 + '%', left: 36 + '%'}, overlayCSS: {opacity: 0} });
$('#exit_popup').dropShadow({left: 2, top: 2, opacity: 0.4});
};
button_cancel.bind(WIPS.Globals.event_check_table_click, showExitPopUp).addClass(WIPS.Globals.event_not_check_table);
button_close.attr("href", WIPS.Globals.close_button_url)
button_next.bind(DEPEND_ON_TABLE_CLICK, this.openNextPage).addClass(DEPEND_ON_TABLE_CLASS);
button_back.bind(WIPS.Globals.event_check_table_click,  this.openBackPage).addClass(WIPS.Globals.event_not_check_table);
button_finish.bind(WIPS.Globals.event_check_table_click, this.openNextPage).addClass(WIPS.Globals.event_not_check_table);
}
this.setHelpHeight = function() {
var current_tab = $(this);
if (current_tab.is('.tab1')) {
var selected_menu_body = 'menu';
var unselect_menu_body = 'help';
document.getElementById("copyright-wrapper").style.display = "none";
} else {
var selected_menu_body = 'help';
var unselect_menu_body = 'menu';
document.getElementById("copyright-wrapper").style.display = "block";
var strHTML = ArciHelper.genCopyrightFooter(false, true);
var copyRightObj = document.getElementById("copyright-content");
var windowHeight = 0;
copyRightObj.innerHTML = strHTML;
var copyRightObjHeight = copyRightObj.offsetHeight;
var helpHeight = document.getElementById("help");
var help_contentHeight = document.getElementById("help-content");
if (typeof(window.innerHeight) == 'number')
windowHeight = window.innerHeight;
else {
if (document.body && document.body.clientHeight)
windowHeight = document.body.clientHeight;
}
var new_height  = (windowHeight - 200) + 'px';
$('#help').css("height",  new_height);
}
}
this.setMenuHeight = function() {
var selfs = this;
var menu = $('#menu');
menu.hide();
menu.height(0);
var COUNT_MENU_ITEM = 6;
SIDEBAR = E('sidebar');
var empty_area =  SIDEBAR.height() - $('#menu-tabs-t').height();
var menu_li_height = Math.floor(empty_area / COUNT_MENU_ITEM);
if (menu_li_height < 30) menu_li_height = 30;
var menu_height = empty_area ;
menu.height(menu_height);
menu.show();
$('#menu .menu-item').height(menu_li_height);
$('#menu .menu-item .menu-marker').height(menu_li_height - 1);
self.setHelpHeight();
}
this.disableNavButtons = function() {
button_next.unbind();
button_back.unbind();
}
this.enableNavButtons = function() {
button_next.bind(DEPEND_ON_TABLE_CLICK, this.openNextPage).addClass(DEPEND_ON_TABLE_CLASS);
button_back.bind(WIPS.Globals.event_check_table_click,  this.openBackPage).addClass(WIPS.Globals.event_not_check_table);
}
this.getCurrentPage = function () {
return current_page;
}
this.openBackPage = function() {
WIPS.Page.openPage(WIPS.Page.getCurrentPage() - 1);
}
this.openNextPage = function() {
WIPS.Page.openPage(WIPS.Page.getCurrentPage() + 1);
}
var CLASS_ERROR_ELEMENT = 'input-error';
$.fn.markAsErrorElement = function() {
return this.each(function() {
this.focus();
$(this).addClass(CLASS_ERROR_ELEMENT);
$(this).one('keydown', function(e){
$.errorPopup.hide();
$(this).removeClass(CLASS_ERROR_ELEMENT);
});
});
};
$.fn.unMarkErrorElement = function() {
return this.each(function() {
if ($(this).is('.' + CLASS_ERROR_ELEMENT)) {
$(this).removeClass(CLASS_ERROR_ELEMENT);
$.errorPopup.hide();
}
});
};
$.fn.unMarkAllErrorElements = function() {
$.errorPopup.hide();
$('.' + CLASS_ERROR_ELEMENT).unMarkErrorElement();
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
error_popup_class: 'popUp_errormsg',
fadeSpeed: 'normal',
separator: '. '
},
show: function (message, settings) {
var settings = jQuery.extend(this.options, settings);
var count_show_errors = 2;
$error_element = ($('.'+this.options.error_popup_class).length == 1) ? $('.'+this.options.error_popup_class) : $('#'+this.options.error_element_id);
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
var messages = [];
for (var i = 0; i < errors.length; i++) {
messages.push(errors[i].message)
}
return this.show(messages);
},
hide: function () {
if ($('.'+this.options.error_popup_class).length == 1) {
$('.'+this.options.error_popup_class).hide();
} else {
$('#'+this.options.error_element_id).hide();
}
}
}
this.openPage = function(n, isGoBack) {
if (typeof(isGoBack) == 'undefined') {
n < current_page ? isGoBack = true : isGoBack = false;
}
if (!isGoBack && current_menu_num < last_active_menu) {
isGoBack = true;
}
if (isGoBack && n==0) {
var isError = false;
var childrens_panel = panel.children();
for (var i = 0; i < childrens_panel.length; i++) {
var children = $(childrens_panel[i]);
if (!this.deleteFromWindow(children, false)) {
isError = true;
break;
};
}
} else {
var isError = false;
var childrens_panel = panel.children();
for (var i = 0; i < childrens_panel.length; i++) {
var children = $(childrens_panel[i]);
if (!this.deleteFromWindow(children, isGoBack)) {
isError = true;
break;
};
}
}
if (isError) return false;
current_page = n;
if(current_page == 6) {
wipsCommandBuilder.init();
wipsCommandBuilder.send();
}
var branch = $('branch[id=' + menu_branch + ']', xml_file);
var item = $ ('item:eq(' + n + ')', branch);
var task_id = $('task', item).text();
var page_id = $('page', item).text();
var tasks = $('tasks task', xml_file);
var task_element;
for(var y = 0; y < tasks.length; y++) {
var tmp1 = $(tasks[y]);
if (tmp1.attr('id') == task_id) {
current_menu_num = y;
task_element = tmp1;
break;
}
}
if (current_menu_num > last_active_menu || !isGoBack) {
last_active_menu = current_menu_num;
}
var page = $('page[id=' + page_id + ']', task_element);
var elements_id = page.children('elements').children('id');
this.setHeaderTitle(page.children('texts').children('header').text());
this.setHeaderText(page.children('texts').children('body').text());
this.setHelpText($(task_id + ' help',xml_help).text() );
for (var i = 0; i < elements_id.length; i++) {
var id = $(elements_id[i]).text();
var element = E(id);
this.addInWindow (element, false);
}
this.selectMenu(current_menu_num);
this.processButton(current_menu_num, task_id, page_id);
return;
}
this.addInWindow = function (element, target) {
if (!target) {
target = panel;
}
target.html(element.clone());
var page_obj = $(element).data(WIPS.Globals.page_obj);
target.data(WIPS.Globals.page_obj, page_obj);
$(window).data('activeTable', null);
$('#content-wrapper').find('.selectedWIPSName').text(WIPS.App.Storage.currentPolicy);
if (page_obj) page_obj.show();
target.checkShouldMadeChange();
}
this.deleteFromWindow = function(element, isGoBack) {
var page_hide_flage = true;
var page_obj = $(element.parent()).data(WIPS.Globals.page_obj);
if (page_obj && page_obj.hide && !isGoBack) {
page_hide_flage = page_obj.hide();
}
if (page_hide_flage) {
element.remove();
}
return page_hide_flage;
}
this.currentMenuIsLast = function() {
if (last_active_menu != current_menu_num) {
for (var ind = current_menu_num+1; ind < last_active_menu+1; ind++) {
this.setMenuTextLittle('', ind);
}
last_active_menu = current_menu_num;
this.selectMenu(current_menu_num);
if (defined(WIPS.cp().SAVED) && WIPS.cp().SAVED == 'REALLY SAVED')
return;
if (current_menu_num < 1) {
WIPS.App.Storage.currentPolicy = "";
WIPS.App.Storage.changedPolicies = {};
WIPS.App.Storage.clonedPolicies = {};
WIPS.App.Storage.newPolicies = {};
WIPS.App.Storage.deletedPolicies = {};
if (defined(WIPS.cp().policyListNum)) {
var cp = WIPS.cp();
cp = {};
}
}
else {
if (current_menu_num < 2)
if (defined(WIPS.cp().winf))
WIPS.cp().winf = {};
if (current_menu_num < 3)
if (defined(WIPS.cp().intrusion))
WIPS.cp().intrusion = {};
if (current_menu_num < 4)
if (defined(WIPS.cp().protection))
WIPS.cp().protection = {};
}
}
}
this.selectMenu = function(n) {
var workflow_tab = $('.' + setting.workflow_tab);
if (current_page == 0) {
workflow_tab.removeClass('main-background');
}  else {
workflow_tab.addClass('main-background')
}
E(setting.id_menu).find('.' + setting.menu_item + ':visible').each(function (i) {
var menu_item = $(this);
if (i <= last_active_menu && i != n ) {
menu_item.removeClass(setting.menu_active_class).addClass(setting.menu_completed_class);
if (!(menu_item.is('.'+setting.menu_skip))) {
menu_item.addClass(setting.disabled_menu_item);
}
} if (i == n) {
menu_item.removeClass(setting.menu_completed_class).addClass(setting.menu_active_class).addClass(setting.menu_skip);
} if ( i > last_active_menu ){
menu_item.removeClass(setting.menu_completed_class).removeClass(setting.menu_active_class);
}
if (( i > last_active_menu  ) && !(menu_item.is('.'+setting.menu_skip))) {
menu_item.removeClass(setting.disabled_menu_item);
}
})
}
this.setHeaderTitle = function(text){
E(setting.id_headerTitle).html(text);
}
this.setHelpText = function(text){
E(setting.id_helpText).html(text);
}
this.setHeaderText = function(text){
E(setting.id_headerText).html(text);
}
this.receiveXML = function () {
var self = this;
$.ajax({
type: 'POST',
url: setting.xmlFile,
dataType: 'xml',
error: ajaxError,
success: function(data, status){
self.ajaxSuccess(data, status);
}
});
};
this.ajaxSuccess = function (xml, status) {
if (status == 'success') {
xml_file = xml;
processXML();
this.setBranch(setting.default_menu_path);
this.openPage(0);
} else {
ajaxError(null, status);
}
};
processXML = function() {
companyData = makePageHeader();
makeMenu();
}
ajaxError = function (XMLReqObj, status) {
alert ('Sorry. Ajax error ! \n Status:' + status);
}
this.processButton = function(n, task_id, page_id) {
n == 0 ? button_back.hide() : button_back.show();
if (n == 5 && page_id == 'complete') {
button_finish.hide();
button_next.hide();
button_back.hide();
button_cancel.hide();
button_close.show();
} else if (n == 5 ) {
button_next.hide();
button_finish.show();
} else {
button_next.show();
button_cancel.show();
button_finish.hide();
button_close.hide();
}
}
makePageHeader = function () {
var title_data = {
aruba:
{
img: '/images/aruba_logo.gif',
title: 'Aruba',
alt: 'aruba-logo'
},
alcatel:
{
img: '/images/alcatel-apwizardlogo.jpg',
title: 'Alcatel-Lucent',
alt: 'alcatel-lucent-logo'
}
}
window.document.title = $("page_title", xml_file).text();
var company = $("company", xml_file).text().toLowerCase();
if (typeof(title_data[company])=='undefined') company = 'aruba';
$('#logo').attr('src',title_data[company].img).attr('alt',title_data[company].alt).attr('title',title_data[company].title);
return title_data[company];
}
makeMenu = function() {
var menu_titles = $("menu_title", xml_file);
var paternElement = $('div.template');
var rootElement = paternElement.parent();
$.each(menu_titles, function(i){
var menu_title = $(this).text();
var newElement = paternElement.clone().removeClass('template');
newElement.find('span.num').text(i + 1);
newElement.find('span.menu-text').text(menu_title);
rootElement.append(newElement);
})
}
this.setMenuTextLittle = function(text, n) {
var menu = $('#' + setting.id_menu);
if (typeof(n) == 'undefined') {
var el = menu.find('.' + setting.menu_active_class + ' ' + setting.menu_text_little);
} else {
var el = menu.find(setting.menu_text_little + ':eq(' + n + ')');
}
el.html(text);
}
this.getActiveTable = function () {
return $('#' + setting.id_panel + ' table.' + setting.markActiveTable_class);
}
this.focustext = function(el) {
if (el)
el = $(el).get(0);
var txts = el ? el.getElementsByTagName("input") : document.getElementsByTagName("input");
for (var i = 0; i < txts.length; i++) {
var txt = txts[i];
if (txt.type == "text" || txt.type == "password") {
if (txt.offsetWidth > 0 && !txt.disabled) {
setTimeout(function() {
if (typeof txt =='object') {
$(txt).trigger('mouseup');
txt.select();
}
}, 10);
return;
}
}
}
}
this._construct ();
}
