
function defineConstants () {
SIDEBAR = E('sidebar');
}
var XML_PATH = '/wizard_xml/';
var PAGE_OBJ = 'pageObject';
var MAIN_TABLE = 'main_table';
var EDITE_ELEMENT = 'div.edited';
var EVENT_CHECK_TABLE_CLICK = 'checkTableClick';
var NOT_CHECK_TABLE_CLASS = 'notCheckTable';
var CLASS_ERROR_ELEMENT = 'input-error';
var LIMIT_FOR_PAGING = 50;
var ROWS_ON_PAGE = 9;
var INDICATE_EMPTY_VALUE = '--';
var MRAP_MODELS = Array ('70','2E');
var COUNT_MENU_ITEM = 9;
var CLOSE_BUTTON_URL = '/screens/switch/config_switch_general.html';
var page;
var dataModel;
var storage;
$(document).ready(init);
function init () {
defineConstants();
page  = new ApwizardPage();
dataModel = new APDataModel();
storage = new apwizard_localStorage();
initPagesEvent();
$.fn.html_hack();
if(SetupWizard instanceof Object) {
SetupWizard.rSession.go();
}
$(document).keypress(function(e) {
if (e.keyCode == 27) {
var active_table = page.getActiveTable();
if (active_table.length > 0) active_table.editableTable('disableEditTable', false);
}
});
$(document).click(function(e) {
var active_table = page.getActiveTable();
if (active_table.length > 0) {
if ($(e.target).is('.' + NOT_CHECK_TABLE_CLASS)) {
active_table.editableTable('disableEditTable', false);
$(e.target).trigger(EVENT_CHECK_TABLE_CLICK);
} else if (active_table.editableTable('validateRow')) {
active_table.editableTable('disableEditTable', true);
$(e.target).trigger(EVENT_CHECK_TABLE_CLICK);
}
} else {
$(e.target).trigger(EVENT_CHECK_TABLE_CLICK);
}
})
$('input').clickMadeChange().keypressMadeChange();
$('select').clickMadeChange();
$('.clickMadeChange').clickMadeChange();
$('table.toggleAllCheckbox').tableAllCheckboxToggle ();
$('table.toggleRowCheckbox').tableRowCheckboxToggle ();
$('.new-group').bind('click', function() {
$(this).addClass('simple-button-click')
});
$('.button-copy').bind('click', function() {
$(this).addClass('simple-button-click')
});
$('#menu-tabs-t .tab').cancelEventBubble();
$('#menu-tabs-t .tab').click(function () {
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
copyRightObj.innerHTML = strHTML;
}
$.each(current_tab.siblings(), function() {
$(this).addClass('unselect');
})
current_tab.removeClass('unselect');
page.deleteFromWindow(E(unselect_menu_body));
page.addInWindow(E(selected_menu_body), SIDEBAR);
})
$("a.exit").attr("href", CLOSE_BUTTON_URL);
};
function disableMouseSelection(targetEl){
function selectElement (element)
{
if (element.tagName.toLowerCase()=='input') $(element).focus( function() { this.select();} );
element.onselectstart=function(){
document.onselectstart=new Function ('return true')
}
element.onmouseup=function(){
document.onselectstart=new Function ('return false')
}
}
var omitformtags=["input", "textarea", "select"];
if (typeof targetEl!="undefined") {
selectElement(targetEl);
} else {
if (typeof document.onselectstart!="undefined"){
document.onselectstart=new Function ("return false")
if (document.getElementsByTagName){
tags=document.getElementsByTagName('*');
for (j = 0; j < tags.length; j++){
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
}
function showHelpTab() {
$('#help-tab').click();
}
function showCopy(s) {
if (s) {
$('#popup-copy').show();
$('.copy').focus();
} else {
$('#popup-copy').hide();
$('.button-copy').removeClass('simple-button-click');
}
}
function remoteCredentialsTab(c) {
switch (c) {
case 1:
$(".remote-credentials-2").removeClass("selected");
$(".remote-credentials-1").addClass("selected");
$("#remote-credentials-2").hide();
$("#remote-credentials-1").show();
break;
case 2:
$(".remote-credentials-1").removeClass("selected");
$(".remote-credentials-2").addClass("selected");
$("#remote-credentials-1").hide();
$("#remote-credentials-2").show();
break;
}
$.fn.unMarkAllErrorElements();
}
function meshProfSelectTab(c) {
switch (c) {
case 1:
$(".mesh-profiles").removeClass("selected");
$(".mesh-portals").addClass("selected");
$("#mesh-profiles").hide();
$("#mesh-portals").show();
break;
case 2:
$(".mesh-portals").removeClass("selected");
$(".mesh-profiles").addClass("selected");
$("#mesh-portals").hide();
$("#mesh-profiles").show();
break;
}
$.fn.unMarkAllErrorElements();
}
function showAddNewGroup() {
$('#add-new-group').show();
$('#new-ap-group').focus();
}
function hideAddNewGroup() {
$('#add-new-group').hide();
$('.new-group').removeClass('simple-button-click');
}
function setIKAKey(a) {
switch (a) {
case "exist":
$('.EditExistingConfIKE').hide();
$(".EnterKeyForIKE").hide();
$(".ExistingConfIKE").show();
break;
case "enter":
$('.EditExistingConfIKE').hide();
$(".ExistingConfIKE").hide();
$(".EnterKeyForIKE").show();
break;
}
}
function initPagesEvent () {
$('#ap_deployment').data(PAGE_OBJ, new Page_Deployment());
$('#ap_to_configure').data(PAGE_OBJ, new Page_Configure());
$('#ap_to_configure_whitelist').data(PAGE_OBJ, new Page_Whitelist());
$('#ap-group-campus').data(PAGE_OBJ, new Page_Group());
$('#controller').data(PAGE_OBJ, new Page_Controller());
$('#ap_settings').data(PAGE_OBJ, new Page_Settings());
$('#rap_auth').data(PAGE_OBJ, new Page_Rap_Auth());
$('#user_instruction').data(PAGE_OBJ, new Page_User_Instruction());
$('#mesh_settings').data(PAGE_OBJ, new Page_Mesh_Profiles());
$('#remote_credentials').data(PAGE_OBJ, new Page_Credentials());
$('#finish_rap').data(PAGE_OBJ, new Page_Finish_Rap());
$('#finish-ready-to-configure').data(PAGE_OBJ, new Page_Finish_Ready());
}
function E (id) {
return $('#' + id);
}
function initDialogButtons($dialog, handlerOk, handlerCancel) {
$ok = $dialog.find(".buttonOK")
$ok.button({});
if (handlerOk) $ok[0].button.addHandler('ok','active', handlerOk);
$cancel = $dialog.find(".buttonCancel");
$cancel.button({});
if (handlerCancel) $cancel[0].button.addHandler('cancel','active', handlerCancel);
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
$(window).resize(reShowAddNewGroup);
setMenuHeight();
disableMouseSelection();
ff3Specific();
}
function reShowAddNewGroup() {
var show = $("#add-new-group").css("display");
if (show == 'block') {
$('#add-new-group').hide();
$('#showAddNewGroup').click();
}
}
function ff3Specific() {
if ($.browser.mozilla && $.browser.version.substr(0,3)=="1.9") {
$('#showAddNewGroup').css("height", 15).css("line-height","14px");
$('#group_for_all').css("margin-top","6px");
$('table.search-result .c2').css("width","138px");
$('table.search-result .c3').css("width","118px");
$('table.ready-ap .c3').css("width","107px");
$('#select-box-group').css("margin-left","-5px");
$('#selectbox-ip').css("margin-left","-5px");
$('#antenna').css("margin-left","-5px");
$('#external_antenna_type').css("margin-left","-5px");
$('#antenna-port-a').css("margin-left","-5px");
$('#antenna-port-g').css("margin-left","-5px");
$('#mesh-portals-select').css("margin-left","-5px");
}
}
function setMenuHeight() {
var menu = $('#menu');
menu.hide();
menu.height(0);
var empty_area =  SIDEBAR.height() - $('#menu-tabs-t').height();
var menu_li_height = Math.floor(empty_area / COUNT_MENU_ITEM);
if (menu_li_height < 30) menu_li_height = 30;
var menu_height = empty_area ;
menu.height(menu_height);
menu.show();
$('#menu .menu-item').height(menu_li_height);
$('#menu .menu-item .menu-marker').height(menu_li_height - 1);
menu_height< menu_li_height* COUNT_MENU_ITEM ? menu.css("overflow-y","scroll") : menu.css("overflow-y","hidden");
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
$.fn.clickMadeChange = function() {
return this.each(function() {
$(this).click(function(){
page.currentMenuIsLast();
});
});
};
$.fn.keypressMadeChange = function() {
return this.each(function() {
$(this).keypress(function(){
page.currentMenuIsLast();
});
});
};
$.fn.tableAllCheckboxToggle = function(options) {
var settings = {
class_main_checkbox: "main-checkbox"
};
settings = jQuery.extend(settings, options);
return this.each(function() {
var table = $(this);
table.find('.' + settings.class_main_checkbox).click(function() {
var cur_table = $(this).parents('table').find('table:first');
var status = $(this).attr('checked');
typeR = typeof(status);
if (typeR.indexOf('string') == 0) {
if (status.indexOf('true') == 0) {
value_status = true;
} else {
value_status = false;
}
} else {
value_status = status;
}
all_chebockboxs = cur_table.find("tr:visible input[@type='checkbox']");
for (var i = 0; i < all_chebockboxs.length; i++) {
all_chebockboxs[i].checked = value_status;
}
cur_table.showSelectedCheckboxes();
$.errorPopup.hide();
})
});
};
$.fn.tableRowCheckboxToggle = function(options) {
return this.each(function() {
var table = $(this);
$(this).click(function(e) {
var $target = $(e.target);
if ($target.is("td")) {
var $checkbox = $target.parent('tr').find("input[@type='checkbox']");
var status = $checkbox.attr('checked');
typeR = typeof(status);
if (typeR.indexOf('string') == 0) {
if (status.indexOf('true') == 0) {
value_status = true;
} else {
value_status = false;
}
} else {
value_status = status;
}
result = !value_status;
$checkbox[0].checked = result;
table.showSelectedCheckboxes();
} else if ($target.is("input[@type='checkbox']")) {
table.showSelectedCheckboxes();
}
$.errorPopup.hide();
});
});
};
$.fn.showSelectedCheckboxes = function(options) {
return this.each(function() {
var table = $(this);
var rows = table.find("tbody tr").not('.pattern');
var check = $('*:checked', rows);
var span = '#'+table.attr("id")+'-span';
if (table.data('data')) {
var count = check.length + (table.data('data').length - rows.length)
} else {
var count = check.length;
}
$(span).showNumberAPs(count);
if (check.length==rows.length && check.length!=0)
table.parents('.toggleAllCheckbox').find('.main-checkbox').check();
else if (check.length==0)
table.parents('.toggleAllCheckbox').find('.main-checkbox').check('off');
});
}
$.fn.processTemplate  = function(replaces, options) {
var settings = {
data_teplate       : "template",
special_char_left  : '%',
special_char_right : '%'
};
settings = jQuery.extend(settings, options);
return this.each(function() {
$this = $(this);
var template = $this.data(settings.data_teplate);
if (!template) {
template = $this.html();
$this.data(settings.data_teplate, $this.html());
}
var result = template;
$.each(replaces, function(key, value) {
result = result.replace(settings.special_char_left + key + settings.special_char_right, value) ;
})
$this.html(result);
});
}
$.fn.showNumberAPs = function(quantity, options) {
var settings = {};
settings = jQuery.extend(settings, options);
return this.each(function() {
if (quantity == 1 ) {
var ap_text = 'AP';
var is_text = 'is';
} else {
var ap_text = "APs";
var is_text = 'are';
}
$(this).processTemplate({count: quantity, AP: ap_text, is: is_text}, options);
});
}
$.fn.appendList = function(data, options, refresh, firstEl) {
var settings = {
tag: "option"
};
settings = jQuery.extend(settings, options);
if (refresh) {
if (typeof(firstEl)=='undefined') $(this).children(settings.tag).remove();
else $(this).children(settings.tag+':gt('+firstEl+')').remove();
}
for (i=0; i<data.length; i++) {
$(this).append($("<"+settings.tag+">"+data[i][0]+"</"+settings.tag+">"));
}
}
$.tableManager = {
CONST : {
DATA                   : 'data',
OPENED_PAGES           : 'opened_pages' ,
OPENED_PAGES_POSITION  : 'opened_pages_position',
PROCESSING_TR_FUNCTION : 'processingTrFunction',
SETTINGS               : 'settings',
TOTAL_PAGE             : 'total_page' ,
CURRENT_PAGE           : 'current_page'
},
getOption: function (options) {
var settings = {
rows_on_page             : ROWS_ON_PAGE,
limit_for_paging         : LIMIT_FOR_PAGING,
indicate_empty_value     : INDICATE_EMPTY_VALUE,
reset                    : true,
title_num_element        : 'span.num_title',
data_value               : 'value',
data_default_value       : 'default_value',
data_id                  : 'data_id',
class_office_cell        : 'office_cell',
class_template           : 'pattern',
check_only_changed_tr    : true,
check_only_checkboxed_tr : false,
function_after_reset_tr  : null
};
return settings = jQuery.extend(settings, options);
},
init: function ($table, data, $main_table, options, processingTrFunction ) {
$table.find('tr').not('tr:first').remove();
var settings = this.getOption (options);
this.run($table, data, $main_table, options, processingTrFunction );
var self = this;
$main_table.find('a.refresh').unbind('click').bind('click', function() {
self.refresh($table, data, $main_table, options, processingTrFunction);
if (settings.check_only_changed_tr)$table.showSelectedCheckboxes();
})
if (settings.reset) {
var $table_head = $('td.table-head', $main_table);
if ($table_head.find(EDITE_ELEMENT).length == 0) {
$reset_button = $('#pattern_reset div.edited').clone();
$table_head.append($reset_button);
$reset_button.find('a.button-reset-table').bind('click', function() {
self.reset($table, settings);
$(this).parents(EDITE_ELEMENT).hide();
var active_table = page.getActiveTable();
if (active_table.length > 0) {
active_table.editableTable('disableEditTable', false);
}
});
}
}
},
run: function ($table, data, $main_table, options, processingTrFunction ) {
if (typeof(data) == 'function') var data = data();
for (var inti = 0;  inti < data.length; inti++) {
data[inti][0] = WebUtil.parseAPNamewithSpaces(data[inti][0], true);
}
var settings = this.getOption (options);
$table.data(this.CONST.SETTINGS, settings);
if (typeof($main_table) != 'undefined') $table.data(MAIN_TABLE, $main_table);
$table.data(this.CONST.DATA, data);
$table.data(this.CONST.OPENED_PAGES, []);
$table.data(this.CONST.OPENED_PAGES_POSITION, []);
if (typeof(processingTrFunction) != 'undefined' )$table.data(this.CONST.PROCESSING_TR_FUNCTION, processingTrFunction);
if (data.length > settings.limit_for_paging && settings.limit_for_paging !=0 ) {
this.addPagerPanel($table);
this.openPage($table, 0, options);
} else {
this.deletePagerPanel($table);
this.build($table, 0);
}
this.updateTitle(data.length,$table, $main_table, settings);
},
updateTitle: function(data_length,$table, $main_table, settings) {
var $title_element = $main_table.find(settings.title_num_element);
$title_element.showNumberAPs(data_length);
if ($table.attr('id') == 'table-mac-p1')
$('#num_title-unprovisioned-aps').showNumberAPs(data_length);
},
addPagerPanel: function ($table) {
$table.data(this.CONST.CURRENT_PAGE, 0);
var totalPage = Math.ceil($table.data(this.CONST.DATA).length / $table.data(this.CONST.SETTINGS).rows_on_page);
$table.data(this.CONST.TOTAL_PAGE, totalPage);
this.deletePagerPanel($table);
var $pager_panel = $('#pattern_table_footer tr:first').clone().show();
$table.data(MAIN_TABLE).append($pager_panel);
$pager_panel.data('pager_num', $pager_panel.find('span.pageNum'));
$pager_panel.data('tfirst', $pager_panel.find('a.tfirst'));
$pager_panel.data('tprev', $pager_panel.find('a.tprev'));
$pager_panel.data('tnext', $pager_panel.find('a.tnext'));
$pager_panel.data('tlast', $pager_panel.find('a.tlast'));
var self = this;
$pager_panel.data('tfirst').bind(EVENT_CHECK_TABLE_CLICK, function() {
if ( $table.data(self.CONST.CURRENT_PAGE) > 0) $.tableManager.openPage($table, 0);
});
$pager_panel.data('tprev').bind(EVENT_CHECK_TABLE_CLICK, function() {
if ( $table.data(self.CONST.CURRENT_PAGE) > 0) $.tableManager.openPage($table, $table.data(self.CONST.CURRENT_PAGE)  - 1);
});
$pager_panel.data('tnext').bind(EVENT_CHECK_TABLE_CLICK, function() {
if ($table.data(self.CONST.CURRENT_PAGE) < ($table.data(self.CONST.TOTAL_PAGE) - 1) )
$.tableManager.openPage($table, $table.data(self.CONST.CURRENT_PAGE)  + 1);
});
$pager_panel.data('tlast').bind(EVENT_CHECK_TABLE_CLICK, function() {
if ($table.data(self.CONST.CURRENT_PAGE) < ($table.data(self.CONST.TOTAL_PAGE) - 1) )
$.tableManager.openPage($table, $table.data(self.CONST.TOTAL_PAGE)  - 1);
});
$pager_panel.find('span.pageCount').text($table.data(this.CONST.DATA).length);
$table.data('pager_panel', $pager_panel);
},
deletePagerPanel: function($table) {
var main_table = $table.data(MAIN_TABLE);
var tr_foot = $table.data(MAIN_TABLE).find('tr.tfoot');
if (tr_foot.length > 0) tr_foot.remove();
},
updatePagerPanel: function($table) {
var pager_panel = $table.data('pager_panel');
var current_page = $table.data(this.CONST.CURRENT_PAGE);
var startRowOnPage = ( $table.data(this.CONST.CURRENT_PAGE) + 0 ) * $table.data(this.CONST.SETTINGS).rows_on_page  + 1;
var endRowOnPage = startRowOnPage + $table.data(this.CONST.SETTINGS).rows_on_page - 1;
if (endRowOnPage > $table.data(this.CONST.DATA).length) endRowOnPage = $table.data(this.CONST.DATA).length;
if (startRowOnPage == endRowOnPage){
var viewRows = startRowOnPage;
} else {
var viewRows = startRowOnPage + '-' + endRowOnPage;
}
pager_panel.data('pager_num').text(viewRows);
current_page == 0 ? pager_panel.data('tfirst').addClass('tfirst-grey').removeClass('tfirst') : pager_panel.data('tfirst').removeClass('tfirst-grey').addClass('tfirst');
current_page == 0 ? pager_panel.data('tprev').addClass('tprev-grey').removeClass('tprev') : pager_panel.data('tprev').removeClass('tprev-grey').addClass('tprev');
current_page == $table.data(this.CONST.TOTAL_PAGE) - 1 ? pager_panel.data('tnext').addClass('tnext-grey').removeClass('tnext') : pager_panel.data('tnext').removeClass('tnext-grey').addClass('tnext');
current_page == $table.data(this.CONST.TOTAL_PAGE) - 1 ? pager_panel.data('tlast').addClass('tlast-grey').removeClass('tlast') : pager_panel.data('tlast').removeClass('tlast-grey').addClass('tlast');
},
openPage: function($table, page){
var settings = $table.data(this.CONST.SETTINGS);
var data = $table.data(this.CONST.DATA);
var opened_pages = $table.data(this.CONST.OPENED_PAGES);
var opened_pages_position = $table.data(this.CONST.OPENED_PAGES_POSITION);
$.each($('tr', $table), function() {
$(this).hide();
})
$table.data(this.CONST.CURRENT_PAGE, page);
if (data.length >  settings.limit_for_paging && settings.limit_for_paging !=0 ) this.updatePagerPanel($table);
var pagePosition = $.inArray(page, opened_pages);
if (pagePosition == -1) {
opened_pages.push(page) ;
current_page_Position = opened_pages.length - 1;
if (current_page_Position <= 0) {
var begin_row = 1;
} else {
var begin_row = opened_pages_position[current_page_Position - 1][1] + 1;
}
var module = data.length % settings.rows_on_page;
if (page == $table.data(this.CONST.TOTAL_PAGE) - 1 && module != 0 ) {
var end_row = begin_row + module - 1  ;
} else {
var end_row = begin_row  + settings.rows_on_page - 1 ;
}
opened_pages_position.push([begin_row, end_row]);
this.build($table, page);
} else {
var begin_row = opened_pages_position[pagePosition][0];
var end_row =  opened_pages_position[pagePosition][1];
for (var i = begin_row ; i <= end_row ; i++ ) {
$table.find('tr:eq(' + i + ')').show();
}
}
},
build: function ($table, page) {
var settings = $table.data(this.CONST.SETTINGS);
var data = $table.data(this.CONST.DATA);
var firstRow = page * settings.rows_on_page;
if (data.length > settings.limit_for_paging && settings.limit_for_paging != 0)  {
var lastRow = firstRow + settings.rows_on_page ;
if (lastRow > data.length) lastRow = data.length;
} else {
lastRow = data.length
}
var patternElement = $table.find('.' + settings.class_template);
if (patternElement.length < 1) return false;
var newElementPattern = patternElement.clone().removeClass(settings.class_template);
var newElementPattern_length = newElementPattern.get(0).cells.length;
for (rowIndex = firstRow; rowIndex < lastRow; rowIndex++ ) {
var newTrElement = newElementPattern.clone();
newTrElement.data(settings.data_id, rowIndex);
var dataIndex = 0;
for (i = 0; i < newElementPattern_length; i++ ) {
var $td = $(newTrElement.get(0).cells[i]);
if ($td.is('.' + settings.class_office_cell)) continue;
this.setTdValue($td, data[rowIndex][dataIndex], true);
dataIndex++;
}
if ($table.data(this.CONST.PROCESSING_TR_FUNCTION)) {
$table.data(this.CONST.PROCESSING_TR_FUNCTION)(newTrElement);
}
$table.append(newTrElement);
}
return true;
},
refresh: function ($table, data, $main_table, options) {
$table.find('tr').not('tr:first').remove();
this.run ( $table, data, $main_table, options );
if ($.browser.mozilla) {
$table.append($( '<tr></tr>' ));
$table.find('tr:last').remove();
}
},
reset: function(table, options) {
var settings = this.getOption (options);
var self = this;
$.each(table.editableTable('getChangedRow'), function() {
table.editableTable('isChanged', false, this.rowIndex);
$.each ($('td', $(this).not('.' + settings.class_office_cell)), function(){
var $td = $(this);
var def_value = $td.data(settings.data_default_value);
if (typeof(def_value) == 'undefined' ) def_value = '';
self.setTD($td, def_value);
})
if (settings.function_after_reset_tr) {
settings.function_after_reset_tr($(this));
}
})
},
getData: function (table, options) {
var settings = this.getOption (options);
var tableData  = [];
if (settings.check_only_changed_tr) {
var checked_tr =  table.editableTable('getChangedRow')
} else {
var checked_tr = table.find('tr').not('.' + settings.class_template);
}
var savedTr = [];
var notSavedTr = [];
$.each(checked_tr,
function(i, tr) {
var $tr = $(tr);
var selectedRow = true;
if (settings.check_only_checkboxed_tr) {
var checkbox = $('*:checkbox', $tr);
if (checkbox.length && !checkbox.get(0).checked) {
selectedRow = false;
notSavedTr.push($tr.data(settings.data_id));
}
}
if (selectedRow){
var trData = [];
$.each($tr.find('td'),
function() {
var $td = $(this);
if ( $('*:checkbox', $td).length == 0 ) {
trData.push($td.data(settings.data_value));
}
}
);
tableData.push({rowIndex:$tr.data(settings.data_id), data: trData });
if (!settings.check_only_changed_tr) savedTr.push($tr.data(settings.data_id));
}
});
if (!settings.check_only_changed_tr && !settings.check_only_checkboxed_tr) {
for (var i = 0; i < table.data(this.CONST.DATA).length ; i++) {
var position = $.inArray(i, savedTr);
if (position == -1 ) {
tableData.push({rowIndex:i, data:  table.data(this.CONST.DATA)[i] });
}
}
} else if (!settings.check_only_changed_tr && settings.check_only_checkboxed_tr) {
for (var i = 0; i < table.data(this.CONST.DATA).length ; i++) {
var position1 = $.inArray(i, savedTr);
var position2 = $.inArray(i, notSavedTr);
if (position1 == -1 && position2 == -1 ) {
tableData.push({rowIndex:i, data:  table.data(this.CONST.DATA)[i] });
}
}
}
return tableData ;
},
setTD: function ($td, value, set_default, options) {
var settings = this.getOption (options);
var flag_changeValue = false;
var old_value = $td.data(settings.data_value);
if (typeof(old_value) == 'undefined') old_value = '';
if (typeof(value) == 'undefined') value = '';
if (typeof(set_default) == 'undefined') set_default = false;
var tdChildType = $td[0].firstChild ? $td[0].firstChild.nodeType : 3 ;
if (old_value != value) {
flag_changeValue = true;
}
if ( flag_changeValue || tdChildType != 3) {
this.setTdValue($td, value, false, options)
}
if (set_default) {
$td.data(settings.data_default_value, value);
}
return flag_changeValue;
},
setTdValue: function ($td, value, set_default, options) {
var settings = this.getOption (options);
if (settings.changeInputValue) {
$td.find('input').val(value);
} else {
if (typeof(value) == 'undefined' || value == '') {
$td[0].innerHTML = settings.indicate_empty_value;
} else {
var ellipsis = $td.metadata().ellipsis;
var new_value = value;
if (ellipsis && typeof (value)!='undefined') {
if (value.length > ellipsis) {
new_value = value.substr(0, ellipsis - 3) + '...';
$td.attr('title', value);
}
}
if (settings.asterisk && value != '') {
$td[0].innerHTML = '*****';
} else {
if (JsxwUserAgent.isIE() && new_value.indexOf("<img src=") == -1 )
$td[0].innerText = new_value;
else
$td[0].innerHTML = new_value;
}
}
}
$td.data(settings.data_value, value);
if (set_default) {
$td.data(settings.data_default_value, value);
}
}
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
fileType: "new",
toSelect : 0,
fieldsNamesToSelect : [],
include_first_field : false,
group    : "Default"
};
defaults.searchOptions =  [ '*','*','*','*','*','*','*','*','*','*','*' ]
var settings = $.extend(defaults, options);
switch (settings.fileType) {
case "new":
return parseNewAP (xml_file,settings);
break;
case 'new_with_fieldsNames':
return parseNewAPWithNames (xml_file,settings);
break;
case "apsetupdata":
return parseApSetupData (xml_file,settings);
break;
case "search":
return searchAP (xml_file, settings);
break;
case "searchByGroup":
return searchGroup (xml_file, settings);
break;
case "existing_ikepsk":
return existing_ikepsk (xml_file, settings);
break;
case "reference":
return reference (xml_file);
break;
}
function searchGroup (xml_file, settings) {
var dataElements = $('r:gt(0)', xml_file);
var dataArr = [];
var indexRow = 0;
var itemIndex = 1;
var cellHeading = $('r:eq(0) c', xml_file).map(function(i,v){return $(v).text()});
var toSelect = $.map(settings.toSelect,
function(v,i){
if (typeof(v) == 'number') {
return v;
} else {
return cellHeading.index(v)
}
});
$.each(dataElements, function() {
var cellData = $('r:eq('+itemIndex+') c:eq(1)', xml_file);
if (cellData.text().toLowerCase()== settings.searchOptions[0].toLowerCase()) {
dataArr[indexRow] = []
for (var elementIndex=0; elementIndex<toSelect.length; elementIndex++)
{
var foundData = $('r:eq('+itemIndex+') c:eq('+toSelect[elementIndex]+')', xml_file);
dataArr[indexRow][elementIndex]=foundData.text();
}
indexRow++;
}
itemIndex++;
});
return dataArr;
}
function searchAP (xml_file, settings) {
var dataElements = $('aruba ap', xml_file);
var dataArr = [];
$.each(dataElements, function(itemIndex) {
dataArr[itemIndex] = [];
var t_row = dataElements[itemIndex];
for (var elementIndex=0; elementIndex < settings.toSelect.length; elementIndex++) {
var cellData = $(settings.toSelect[elementIndex], t_row);
if (settings.toSelect[elementIndex]=='strap') {
if (cellData.text()==1) {
dataArr[itemIndex][elementIndex]="remote AP";
}
else
{
var mesh = $('mesh', t_row);
if (mesh.text() == 1) dataArr[itemIndex][elementIndex]="mesh AP";
else dataArr[itemIndex][elementIndex]="campus";
}
}
else
dataArr[itemIndex][elementIndex]=cellData.text();
}
});
return dataArr;
}
function parseNewAPWithNames(xml_file, settings) {
var fieldsForSelect  = settings.fieldsNamesToSelect;
var toSelect = [];
var typeDefNodes = $('r:eq(0) c', xml_file);
for (var j = 0; j < fieldsForSelect.length; j++) {
for (var i = 0; i < typeDefNodes.length; i++) {
if ($(typeDefNodes[i]).text() == fieldsForSelect[j].fieldName) {
toSelect.push(i);
break;
}
}
}
settings.toSelect = toSelect;
return parseNewAP(xml_file,settings);
}
function parseNewAP (xml_file, settings) {
var cellHeading = $('r:eq(0) c', xml_file).map(function(i,v){return $(v).text()});
var toSelect = $.map(settings.toSelect,
function(v,i){
if (typeof(v) == 'number') {
return v;
} else {
return cellHeading.index(v)
}
});
var dataElements = $('r', xml_file);
var cellsArray = $('c', xml_file);
var countCellsInElement = cellsArray.length / dataElements.length;
var dataArr = [];
var itemIndex=0;
if (!settings.include_first_field)  var begin_r = 1;
else var begin_r = 0;
for (var num_r = begin_r; num_r < dataElements.length; num_r++) {
dataArr[itemIndex] = [];
for (var elementIndex = 0; elementIndex < toSelect.length; elementIndex++) {
var result = toSelect[elementIndex] != -1 ? $(cellsArray[( countCellsInElement * num_r )  + ( toSelect[elementIndex] * 1 )]).text() : "";
if (settings.fileType == 'new') {
dataArr[itemIndex][elementIndex] = result;
} else if (settings.fileType == 'new_with_fieldsNames') {
dataArr[itemIndex][settings.fieldsNamesToSelect[elementIndex].resultName] = result;
}
}
itemIndex++;
}
return dataArr;
}
function parseApSetupData (xml_file, settings) {
var dataElements = $('workflow row', xml_file);
var dataArr = [];
$.each(dataElements, function(itemIndex) {
dataArr[itemIndex] = [];
var t_row = dataElements[itemIndex];
for (var elementIndex=0; elementIndex < settings.toSelect.length; elementIndex++) {
var cellData = $(settings.toSelect[elementIndex], t_row);
dataArr[itemIndex][elementIndex]=cellData.text();
}
});
return dataArr;
}
function existing_ikepsk (xml_file, settings) {
var dataElements = $('t:eq(3) r', xml_file);
var dataArr = [];
$.each(dataElements, function(itemIndex) {
dataArr[itemIndex] = [];
for (var elementIndex=0; elementIndex<settings.toSelect.length; elementIndex++)
{
var cellData = $('r:eq('+(itemIndex)+') c:eq('+settings.toSelect[elementIndex]+')', xml_file);
dataArr[itemIndex][elementIndex]=cellData.text();
}
});
return dataArr;
}
function reference (xml_file) {
var dataElements = $('r', xml_file);
var itemIndex=0;
var elementIndex=0;
var dataArr = [];
$.each(dataElements, function(i) {
var cellData = $('r:eq('+(i)+') c:eq(0)', xml_file);
if (cellData.text().substring(0,8)=='ap-group') {
dataArr[elementIndex] = [];
var res = WebUtil.decodeUiValue(cellData.text()).match(/"(.*)"/);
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
var messages = [];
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
maxValue: "Enter a value less then {1}",
between: "Enter a value between {1} and {2}",
betweenEqually: "Enter a value between {1} and {2}",
empty: "Name must be set and shouldn't be longer than 32 characters",
ip: "Invalid IP Address. It should be in the format '12.34.56.78'",
name: "The name should contain {1} to {2} characters",
spaces: "White spaces not allowed at beginning/end",
gain: "Enter valid Gain value",
maxTextLength: "String should be max {1} chars long",
key: "Enter valid key",
latitude: 'Latitude format: "37 22 08.75 N" (Degrees,Minutes,Seconds,Direction)',
longitude: 'Longitude format: "37 22 08.75 E" (Degrees,Minutes,Seconds,Direction)',
altitude: "Enter valid altitude",
bearing: "Enter valid biaring",
tilt: "Enter valid tilt",
},
isValid: function(value, rules, checkAllRule) {
if (typeof(checkAllRule) == 'undefined') checkAllRule = true;
var validationErrors = [];
var self = this;
$.each(rules, function(key, data){
if (!checkAllRule && validationErrors.length > 0) return true;
var validMethod = self.method[key];
var v = [];
v[0] = value;
var allArgs = v.concat(data.args);
if (!validMethod.apply(self, allArgs)) {
if (data.message) {
var message = data.message;
} else {
var message = self.messages[key];
}
message = self.getFormatMessage(message, allArgs);
validationErrors.push({method: key, message: message } );
if (!checkAllRule) return;
};
});
return validationErrors;
},
authentication_ldap : function(value,self){
var validationErrors = [];
var valid = true;
if (value.match(/([^\\]["])/)){
valid = false;
validationErrors.push("Please prefix double quote with backslash");
}
else if (value.match(/([\\][^"])|[\\]$/ )){
valid = false;
validationErrors.push("Trailing backslash is not allowed");
}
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
betweenEqually: function(value, minVal, maxVal) {
if (value >= minVal && value <= maxVal && parseInt(value).toString().length==value.length) return true;
return false;
},
empty: function (value) {
if (value.length != 0) return true;
return false;
},
ip: function (value) {
if (value.lastIndexOf('.') == value.length - 1) return false;
var d = value.split('.');
if (d.length != 4) return false;
for (var i=0; i < 4; i++) if ((isNaN(d[i])) || (d[i]<0) || (d[i]>255) || (d[i].length>3) || (d[i]!=$.trim(d[i]))) return false;
return true;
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
key: function (value) {
if (value.length > 5 && value.length < 64) return true;
return false;
},
latitude: function (value) {
if (value.length == 0) return false;
var parts = value.split(' ');
if (parts.length != 4) return false;
var degree = parts[0];
var minute = parts[1];
var second = parts[2];
var direction = parts[3];
if (isNaN(degree) ||  isNaN(minute) || isNaN(second)) return false ;
if (degree < 1 || degree > 90 || degree.length > 2) return false;
if (degree == 90) {
if (minute != 0 || second != 0 ) return false;
} else {
if (minute < 1 || minute > 59 || minute.length > 2) return false;
if (second < 1 || second > 59 || second.length > 5) return false;
}
if (direction.indexOf("N") != 0 && direction.indexOf("S") != 0 || direction.length > 1) return false;
return true;
},
longitude: function(value) {
if (value.length == 0) return false;
var parts = value.split(' ');
if (parts.length != 4) return false;
var degree = parts[0];
var minute = parts[1];
var second = parts[2];
var direction = parts[3];
if (isNaN(degree) ||  isNaN(minute) || isNaN(second)) return false ;
if (degree < 1 || degree > 180 || degree.length > 3) return false;
if (degree == 180) {
if (minute != 0 || second != 0 ) return false;
} else {
if (minute < 1 || minute > 59 || minute.length > 2) return false;
if (second < 1 || second > 59 || second.length > 5) return false;
}
if (direction.indexOf("E") != 0 && direction.indexOf("W") != 0 || direction.length > 1) return false;
return true;
},
altitude: function (value) {
if (this.method.empty(value) && !isNaN(value) && value.length < 6) return true;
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
})(jQuery);
function Page_Configure() {
var xml_unprovisioned = 'unprovisioned_aps.xml';
var xml_ap_group_list = 'ap_group_list.xml';
var xml_aps_for_group = "aps_for_a_group.xml";
var xml_all_aps = "all_aps.xml";
var xml_search_specific_aps = 'search_specific_aps.xml';
var flag_init = false;
var active_contaner = 1;
var contaners_class = 'ap_to_configure_contaner';
var group_list;
var self = this;
this._construct = function() {
this.init();
$('#loading-panel').hide();
}
this.init = function() {
$('#ra1').check();
$('#ra2').one('click',this.initGroup);
$('#ra3').one('click',this.initSearch);
$('#ra4').one('click',this.initAll);
$('#ra1').bind('click',function () {self.toggleContaner(1)} );
$('#ra2').bind('click',function () {self.toggleContaner(2)} );
$('#ra3').bind('click',function () {self.toggleContaner(3)} );
$('#ra4').bind('click',function () {self.toggleContaner(4)} );
$('a.p1-click-here').bind('click',function () {
if ($('#c-header-title-help').text().length==0) {
$('#c-header-title-help').html($('help_header:eq(0)',page.getXmlFile()).text());
$('#c-body-help-header').html($('help_body_header:eq(0)',page.getXmlFile()).text());
$('#c-body-help-footer').html($('help_body_footer:eq(0)',page.getXmlFile()).text());
$('#c-body-help-content').html($('help_body:eq(0)',page.getXmlFile()).text());
$('#p1-click-here1').unbind('click').bind('click',function () {
self.initUnprovisioned(true);
self.hideHelp();
});
$.fn.unMarkAllErrorElements();
}
$('#c-body').hide();
$('#c-header').hide();
$('#c-body-help').show();
$('#c-header-help').show()
});
this.initInitial(true);
this.initUnprovisioned();
flag_init = true;
}
this.hideHelp = function() {
$('#c-body-help').hide();
$('#c-header-help').hide()
$('#c-body').show();
$('#c-header').show();
}
this.show = function() {
$('#ra'+active_contaner).check();
}
this.hide = function(isGoBack) {
if ($('#c-body-help').is(":visible")) {
this.hideHelp();
}
if (isGoBack) {
return true;
}
$(EDITE_ELEMENT).hide();
var menuTextLittle = " AP";
var activeTable;
var toSelect;
switch (active_contaner) {
case 1:
menuTextLittle = " New AP";
activeTable = $('#table-mac-p1');
toSelect = ['name', 'ap_group', null,'mac','model'];
var check_only_checkboxed_tr = false;
break;
case 2:
activeTable = $('#ap-defaults-scroll-p1');
toSelect = ['name', 'model', 'controller', 'ap_group'];
var check_only_checkboxed_tr = true;
break;
case 3:
activeTable = $('.search-result-p1');
toSelect = ['name', 'mac', null, 'model',  'ap_group'];
var check_only_checkboxed_tr = true;
break;
case 4:
activeTable = $('#all-ap-p1');
toSelect = ['name', 'model', 'ap_group', 'controller'];
var check_only_checkboxed_tr = true;
break;
}
if (activeTable.find('tr').not('.pattern').length >0) {
APs = $.tableManager.getData(activeTable, {check_only_changed_tr: false, check_only_checkboxed_tr: check_only_checkboxed_tr});
if (APs.length > 0) {
$.errorPopup.hide();
if (APs.length > 1) menuTextLittle += "s";
page.setMenuTextLittle(APs.length + menuTextLittle);
storage.init();
storage.initRows(APs.length);
storage.setRows(APs, toSelect, false);
storage.cloneRowsElement('name', 'old_ap_name');
return true;
}
}
$.errorPopup.show("Select at least 1 AP to configure.");
return false;
}
this.initInitial = function(buildTable, parseXML, updateGroupList){
if (!parseXML) {
var cmd = "show ap-group";
xml_f = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var toSelect = ['Name'];
group_list = $.fn.ParseXmlFile(xml_f,{toSelect : toSelect});
}
if (buildTable) $.tableManager.init($('#ap-groups-p1'), group_list, $('table.t1-ap-groups'), {limit_for_paging: 0}, this.selectDefault);
if (!updateGroupList) {
$('#apgroup').appendList(group_list,{},true,0);
} else {
$('.selectBox-group').appendList(group_list,{},true);
$('.ap-group-long').appendList(group_list,{},true);
}
}
this.selectDefault = function(tr) {
if ($(tr.get(0).cells[0]).text().toLowerCase()=='default') {
$(tr.get(0)).addClass('selected-row');
$('#ap_group').find('.group_title').text($(tr.get(0).cells[0]).text());
}
}
this.initUnprovisioned = function(firstRadio){
var toSelect = ['Name', 'Group', 'Serial #', 'Wired MAC Address', 'AP Type'];
$.tableManager.init (
$('#table-mac-p1'),
function () {
var cmd = "show ap database long unprovisioned start 0";
xml_f = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
$.fn.unMarkAllErrorElements();
var result = $.fn.ParseXmlFile(xml_f,{toSelect : toSelect });
if (result.length == 0) {
$("div.c-right-configure-some-APs").hide();
$("div.c-right-configure-null-APs").show();
} else {
$("div.c-right-configure-some-APs").show();
$("div.c-right-configure-null-APs").hide();
}
return  result;
},
$('#table_mac'),
{reset: false}
);
var APs = $.tableManager.getData($('#table-mac-p1'), {check_only_changed_tr: false});
if (!firstRadio) if (APs.length == 0) $('#ra2').click();
}
this.initGroup = function() {
$('.selectedGroupClick').bind('click', function() {
var ap_group_search=$.trim($(this).text());
ap_group_search = escape(ap_group_search);
var cmd = "show ap database long status up group " + "'" + ap_group_search + "'";
xml_f = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
$('#ap_group input[@type="checkbox"].main-checkbox')[0].checked = false;
var toSelect = ['Name', 'AP Type', 'Switch IP', 'Group'];
var searchOptions = new Array ($.trim($(this).text()));
$.tableManager.init($('#ap-defaults-scroll-p1'), $.fn.ParseXmlFile(xml_f,{toSelect : toSelect, searchOptions : searchOptions, fileType: 'searchByGroup'}),  $('#ap_group'));
var groupName = $.trim($(this).text());
if (groupName.length > 17) {
var new_value = groupName.substr(0, 14) + '...';
$('#ap_group').find('.group_title').attr('title', groupName);
$('#ap_group').find('.group_title').text(new_value);
} else {
$('#ap_group').find('.group_title').text(groupName);
}
$('#ap-defaults-scroll-p1').showSelectedCheckboxes();
$.fn.unMarkAllErrorElements();
});
$('#ap-groups-p1').bind('click', function(e) {
if ($(e.target).parent('tr').text().length > 0){
$('#ap-groups-p1').find('.selected-row').removeClass('selected-row');
$(e.target).parent('tr').addClass('selected-row');
}
});
var cmd = "show ap database long status up group default";
xml_f = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var toSelect = ['Name', 'AP Type', 'Switch IP', 'Group'];
var searchOptions = ['Default'];
$.tableManager.init($('#ap-defaults-scroll-p1'), $.fn.ParseXmlFile(xml_f,{toSelect : toSelect, searchOptions : searchOptions, fileType: 'searchByGroup'}), $('#ap_group')  , {reset: false});
$('#ap-defaults-scroll-p1').showSelectedCheckboxes();
}
this.initSearch = function () {
$('.search-ap-button').bind('click', function() {
$('#table_search_result-p1-span').text("0");
var apname = ($('#search-ap :input[@name=name]').val());
var mac =  ($('#search-ap :input[@name=mac]').val());
var deployment = ($('#search-ap :input[@name=deployment]').val());
var model =  ($('#search-ap :input[@name=model]').val());
var apgroup = ($('#search-ap :input[@name=apgroup]').val());
var esc_underscore; var esc_apname;
var search_string = "opcode=wlm-search";
search_string += "&class=apwizard";
esc_underscore = (apname.replace(/\_/g, "\\_"));
esc_apname = (esc_underscore.replace(/\%/g, "\\%"));
search_string += "&name="+escape(esc_apname.replace(/\*/g, "%"));
search_string += "&wired_mac=" + escape(mac.replace(/\*/g, "%"));
if( apgroup != "-- ANY --" )
search_string += "&apgroup=" + escape(apgroup);
if(model !="-- ANY --"){
search_string += "&aptype="+model;
}
if(deployment !="-- ANY --" ){
if(deployment == "Campus"){
search_string += "&strap=0&mesh=0";
}else if (deployment == "Remote"){
search_string += "&strap=1&mesh=0";
}else if (deployment == "Local mesh"){
search_string += "&strap=0&mesh=1";
}else if (deployment == "Remote mesh"){
search_string += "&strap=1&mesh=1";
}
}
var xml_f_dom = WmsHelper.httpGet(search_string);
xml_f= xml_f_dom.dom;
var toSelect = [ 'name','wired_mac', 'strap', 'type', 'apgroup' ];
$.tableManager.init($('table.search-result-p1'), $.fn.ParseXmlFile(xml_f,{toSelect : toSelect, fileType: 'search'}),  $('#table_search_result' ) );
$('table.search-result-p1').showSelectedCheckboxes();
$('#search-result').show();
$.fn.unMarkAllErrorElements();
});
$('table.search-result-p1').showSelectedCheckboxes();
}
this.initAll = function () {
var toSelect = ['Name', 'AP Type', 'Group', 'Switch IP'];
$.tableManager.init(
$('#all-ap-p1'),
function() {
var cmd = "show ap database long status up";
xml_f = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var result = $.fn.ParseXmlFile(xml_f,{toSelect : toSelect})
$.fn.unMarkAllErrorElements();
return  result;
},
$('#table_new_aps'),
{reset: false}
);
$('#all-ap-p1').showSelectedCheckboxes();
}
this.toggleContaner = function(active) {
active_contaner = active;
$('.' + contaners_class).hide();
$('#c' +active ).show();
$.fn.unMarkAllErrorElements();
}
this._construct();
}
function Page_Whitelist() {
var flag_init = false;
var self = this;
var usersData;
this._construct = function() {
}
this.reset = function () {
$('#whitelist_bottom_table').hide();
$('#rapsList').tablePlugin('deleteRowAll');
$('#rapsListFull').tablePlugin('deleteRowAll');
$('#rapsListGroupDefault').tablePlugin('deleteRowAll');
$('#step1_show').show();
$('#step1_hide').hide();
}
this.show = function(isGoBack) {
if (!isGoBack) {
this.reset();
}
if (!flag_init) {
this.init();
flag_init = true;
}
}
this.hide = function (isGoBack) {
if (!isGoBack) {
var isError = false;
var RAPs = [];
RAPs = this.rapsListFull.tablePlugin('getAllData');
if (!RAPs.length) {
isError = true;
$.errorPopup.show('List of RAPs need to be specified');
}
if (!isError) {
var str = ' RAP';
if (RAPs.length > 1)  str = ' RAPs';
page.setMenuTextLittle(RAPs.length + str);
var convertRAPs = [];
for (var i = 0; i < RAPs.length; i++)  {
convertRAPs.push({data: RAPs[i]});
}
storage.init();
storage.initRows(RAPs.length);
storage.setRows(convertRAPs, ['whiteList_mac', 'whiteList_name', 'whiteList_description', 'whiteList_ap_group', 'whiteList_date', 'whiteList_ap_name', 'whiteList_updated'], false);
$.fn.unMarkAllErrorElements();
}
} else {
$.fn.unMarkAllErrorElements();
}
return !isError;
}
this.init = function () {
var cmd = "show whitelist-db rap";
var xml_file = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var toSelect =  [ 0, 3, 7, 1, 8, 2 ];
usersData = $.fn.ParseXmlFile(xml_file,{toSelect : toSelect, include_first_field: true});
$.each(usersData, function(i) {
while (usersData[i].length < 4) {
usersData[i].push("");
}
var d = new Date(usersData[i][4]);
usersData[i][4] = (d.getMonth()<9 ? '0' : '') + (d.getMonth()+1) + '/' +(d.getDate()<10 ? '0' : '') +  d.getDate() + '/' + d.getFullYear();
usersData[i].push('true');
})
var self = this;
this.countRapsList = $('#countRapsList');
this.countRapsListGroupDefault = $('.countRapsListGroupDefault');
this.rapsListGroupDefault = $('#rapsListGroupDefault');
this.buttonDelete = $("#whitelist_button_delete");
this.buttonDeleteAll = $("#whitelist_button_delete_all");
this.buttonMoveRight = $("#whitelist_button_gt").clickMadeChange();
this.buttonMoveLeft = $("#whitelist_button_lt").clickMadeChange();
this.buttonMoveAllRight = $("#whitelist_button_gtgt").clickMadeChange();
this.buttonMoveAllLeft = $("#whitelist_button_ltlt").clickMadeChange();
this.rapsList = $('#rapsList');
this.rapsListFull = $('#rapsListFull');
var inputOptions = {
image: "/images/wizard-button-browse.gif",
imageheight : 26,
imagewidth : 63,
width : 157
}
if ($.browser.msie) {
inputOptions.imageheight = 28;
inputOptions.width = 134;
inputOptions.imageMarginTop =  -4;
}
$("#input_import").filestyle(inputOptions) ;
$("#whitelist_button_import").button({});
$("#whitelist_button_add").button({});
this.buttonDelete.button({init_state: "disabled"});
this.buttonDeleteAll.button({init_state: "disabled"});
this.buttonMoveRight.button({init_state: "disabled"});
this.buttonMoveLeft.button({init_state: "disabled"});
this.buttonMoveAllRight.button({init_state: "disabled"});
this.buttonMoveAllLeft.button({init_state: "disabled"});
$("#step1_show").unbind('click').click(function() {
$(this).hide();
$("#step1_hide").show();
$("#whitelist_bottom_table").show();
});
$("#step1_hide").unbind('click').click(function() {
$(this).hide();
$("#step1_show").show();
$("#whitelist_bottom_table").hide();
});
this.rapsList.tablePlugin({
useRichSelection: true,
handlerAddRow: function() {
var countRows = self.rapsList.tablePlugin('getCountRows');
self.countRapsList.text(countRows);
self.buttonDeleteAll[0].button.setState('active');
self.buttonMoveAllRight[0].button.setState('active');
},
handlerDeleteRow: function() {
var countRows = self.rapsList.tablePlugin('getCountRows');
if (countRows == 0) {
self.buttonDeleteAll[0].button.setState('disabled');
self.buttonMoveAllRight[0].button.setState('disabled');
}
self.countRapsList.text(countRows);
},
handlerSelectRow: function() {
self.buttonDelete[0].button.setState('active');
self.buttonMoveRight[0].button.setState('active');
},
handlerDeSelectRow: function() {
if ( !self.rapsList.tablePlugin('getCountSelectedRows') ) {
self.buttonDelete[0].button.setState('disabled');
self.buttonMoveRight[0].button.setState('disabled');
}
}
})
var cellsOptions = [
{
type: 'simple',
name: 'mac'
},
{
type: 'hidden',
name: 'username'
},
{
type: 'hidden',
name: 'description'
},
{
type: 'simple',
name: 'apgroup',
ellipsis: 17
},
{
type: 'simple',
name: 'date'
},
{
type: 'hidden',
name: 'ap_name'
},
{
type: 'hidden',
name: 'updated'
}
];
var cellsOptionsFull = [
{
type: 'simple',
name: 'mac'
},
{
type            : 'text',
name            : 'username',
ellipsis        : 18,
useMultiEditing : true
},
{
type            : 'text',
name            : 'description',
ellipsis        : 25,
useMultiEditing : true
},
{
type: 'hidden',
name: 'apgroup'
},
{
type: 'hidden',
name: 'date'
},
{
type            : 'text',
name            : 'ap_name',
ellipsis        : 18,
useMultiEditing : true
},
{
type: 'hidden',
name: 'updated'
}
];
this.rapsListFull.tablePlugin({
useRichSelection: true
});
this.rapsListGroupDefault.tablePlugin({
useRichSelection: true,
handlerAddRow: function() {
var countRows = self.rapsListGroupDefault.tablePlugin('getCountRows');
self.countRapsListGroupDefault.text(countRows);
self.buttonMoveAllLeft[0].button.setState('active');
},
handlerDeleteRow: function() {
var countRows = self.rapsListGroupDefault.tablePlugin('getCountRows');
self.countRapsListGroupDefault.text(countRows);
if (countRows == 0) {
self.buttonMoveAllLeft[0].button.setState('disabled');
}
},
handlerSelectRow: function() {
self.buttonMoveLeft[0].button.setState('active');
},
handlerDeSelectRow: function() {
if ( !self.rapsListGroupDefault.tablePlugin('getCountSelectedRows') ) {
self.buttonMoveLeft[0].button.setState('disabled');
}
}
})
this.rapsListFull.tablePlugin('setCellsOptions', cellsOptionsFull);
this.rapsList.tablePlugin('setCellsOptions', cellsOptions);
this.rapsListGroupDefault.tablePlugin('setCellsOptions', cellsOptions);
this.getRapsList();
this.buttonDeleteAll[0].button.addHandler('deleteAll', 'active', function() {
self.rapsList.tablePlugin('deleteRowAll');
})
this.buttonDelete[0].button.addHandler('delete', 'active', function() {
self.rapsList.tablePlugin('deleteRowSelected');
})
this.buttonMoveRight[0].button.addHandler('moveRight', 'active', function() {
var rowInfo = self.rapsList.tablePlugin('getDataSelected');
self.rapsList.tablePlugin('deleteRowSelected');
self.rapsListGroupDefault.tablePlugin('addRows', rowInfo);
self.rapsListFull.tablePlugin('addRows', rowInfo).find('tr').clickMadeChange();
})
this.buttonMoveAllRight[0].button.addHandler('moveAllRight', 'active', function() {
var rowInfo = self.rapsList.tablePlugin('getAllData');
self.rapsList.tablePlugin('deleteRowAll');
self.rapsListGroupDefault.tablePlugin('addRows', rowInfo);
self.rapsListFull.tablePlugin('addRows', rowInfo).find('tr').clickMadeChange();
})
this.buttonMoveLeft[0].button.addHandler('moveLeft', 'active', function() {
var selectedRowsNumb = self.rapsListGroupDefault.tablePlugin('getNumSelected');
for (var i = 0; i < selectedRowsNumb.length; i++) {
self.rapsList.tablePlugin('addRow', self.rapsListFull.tablePlugin('getDataByNum', selectedRowsNumb[i]) );
}
self.rapsListFull.tablePlugin('deleteRowByNum', selectedRowsNumb);
self.rapsListGroupDefault.tablePlugin('deleteRowSelected');
})
this.buttonMoveAllLeft[0].button.addHandler('moveAllLeft', 'active', function() {
var rowInfo = self.rapsListFull.tablePlugin('getAllData');
self.rapsListFull.tablePlugin('deleteRowAll');
self.rapsListGroupDefault.tablePlugin('deleteRowAll');
self.rapsList.tablePlugin('addRows', rowInfo);
})
$("#whitelist_button_import")[0].button.addHandler('#whitelist_button_import','active', this.showImportDialog);
$("#whitelist_button_add")[0].button.addHandler('#whitelist_button_add','active', this.showAddDialog);
initDialogButtons($('#import'), this.importOk, this.importCancel);
initDialogButtons($('#add_rap'), this.addRap, this.addCancel);
}
importCallback = function() {
var rapsListTable = $('#rapsList');
var dataRapsList = rapsListTable.tablePlugin('getAllData');
if (dataRapsList) {
var dataCSV = [];
var isValid = true;
var errorMessage = '';
var importSteps = [
function() {
var $result = $('#import_result').contents().find('xml');
if ($result[0]!= undefined) {
var textResult = $result[0].innerHTML;
dataCSV = csvParse(textResult);
} else {
isValid = false;
}
if (dataCSV.length == 0) {
isValid = false;
}
if (!isValid) {
errorMessage = 'The file is not correct or does not contain any data.';
}
},
function() {
for (var i = 0; i < dataCSV.length; i++) {
var originalMac = dataCSV[i][0];
dataCSV[i][0] = getAddressInMacFormat(dataCSV[i][0]);
if (dataCSV[i][0] == null) {
isValid = false;
errorMessage = originalMac + ' not correct.';
return;
}
}
},
function() {
for (var i = 0; i < dataCSV.length - 1 ; i++) {
for (var j = ( i + 1 ); j < dataCSV.length; j++) {
if (dataCSV[i][0] == dataCSV[j][0]) {
isValid = false;
errorMessage = "Duplicate entries with MAC Address " + dataCSV[i][0] + ' are found.';
return;
}
};
}
},
function() {
for (var i = 0; i < dataCSV.length; i++) {
for (var j = 0; j < dataRapsList.length; j++) {
if (dataRapsList[j][0] == dataCSV[i][0]) {
isValid = false;
errorMessage = "Mac Address " + dataCSV[i][0] + ' already entered.';
return;
}
}
}
}
];
for (var i = 0; i < importSteps.length; i++) {
importSteps[i]();
if (!isValid) {
break;
}
}
if (isValid)  {
$('#import').hide();
$("#whitelist_button_import")[0].button.setState("active");
rapsListTable.tablePlugin('addRows', dataCSV);
} else {
$.errorPopup.show(errorMessage);
}
}
}
getAddressInMacFormat =  function (strAddr) {
var macAddrRegex1 = /^[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}$/;
var macAddrRegex2 = /^[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2}$/;
var macAddrRegex3 = /^[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}$/;
var macAddrRegex4 = /^[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}$/;
if (strAddr.length == 17 && strAddr.match(macAddrRegex1)) {
} else if (strAddr.length == 17 && strAddr.match(macAddrRegex2)) {
strAddr = strAddr.replace(/,/g,":");
} else if (strAddr.length == 17 && strAddr.match(macAddrRegex3)) {
strAddr = strAddr.replace(/-/g,":");
} else if (strAddr.length == 12 && strAddr.match(macAddrRegex4)) {
strAddr = strAddr.slice(0,2) + ":" + strAddr.slice(2,4) + ":" + strAddr.slice(4,6) + ":" + strAddr.slice(6,8) + ":" +
strAddr.slice(8,10) + ":" + strAddr.slice(10,12);
} else {
return null;
}
strAddr = strAddr.replace(/A/g,"a");
strAddr = strAddr.replace(/B/g,"b");
strAddr = strAddr.replace(/C/g,"c");
strAddr = strAddr.replace(/D/g,"d");
strAddr = strAddr.replace(/E/g,"e");
strAddr = strAddr.replace(/F/g,"f");
return strAddr;
}
csvParse = function (data) {
var arr = data.split(/\n/);
var result = [];
$.each(arr, function(i) {
if ($.trim(arr[i]).length > 0) {
result.push( $.trim(arr[i]).split(',') );
}
})
return result;
}
this.getRapsList = function () {
$('#rapsList').tablePlugin('deleteRowAll');
$('#rapsListGroupDefault').tablePlugin('deleteRowAll');
$('#rapsListFull').tablePlugin('deleteRowAll');
$('#rapsList').tablePlugin('addRows', usersData);
}
this.showImportDialog = function () {
clearDialogValues($('#import'), 'file');
$('#import').show();
return true;
}
this.importOk = function () {
$.fn.unMarkAllErrorElements();
var strFunc = "importCallback";
document.registerForm.elements["callback"].value = strFunc;
document.registerForm.submit();
}
this.importCancel = function () {
$.fn.unMarkAllErrorElements();
$('#import').hide();
$("#whitelist_button_import")[0].button.setState("active");
}
this.showAddDialog = function () {
clearDialogValues($('#add_rap'));
$('#add_rap').show();
return true;
}
this.addCancel = function () {
$.fn.unMarkAllErrorElements();
$('#add_rap').hide();
$("#whitelist_button_add")[0].button.setState("active");
}
this.addRap = function () {
var result = [];
var $inputs = $('#add_rap input:text');
var valid = true;
$.each($inputs, function() {
var node_name = $.trim($(this).attr("class").replace(/text-input/i, ""));
var value = $(this).val();
if (valid) {
if (node_name == "rap_mac" || node_name == "rap_mac input-error") {
var value = getAddressInMacFormat(value);
if (value == null) {
$(this).markAsErrorElement();
$.errorPopup.show("Invalid Mac Address. It should be in the format 'ff:ff:ff:ff:ff:ff'");
valid = false;
} else {
var duplicate = false;
$.each($('#rapsList').tablePlugin('getAllData'), function() {
if (this[0] == value) {
duplicate = true;
}
});
$.each($('#rapsListGroupDefault').tablePlugin('getAllData'), function() {
if (this[0] == value) {
duplicate = true;
}
});
if (duplicate) {
$(this).markAsErrorElement();
$.errorPopup.show("Mac Address '" + value + "' already entered");
valid = false;
}
}
} else if (node_name == "rap_name") {
if (value.length > 64) {
$(this).markAsErrorElement();
$.errorPopup.show("Name shouldn't be longer than 64 characters");
valid = false;
}
} else if (node_name == "rap_desc") {
if (value.length > 64) {
$(this).markAsErrorElement();
$.errorPopup.show("Description shouldn't be longer than 64 characters");
valid = false;
}
} else if (node_name == "rap_ap_name") {
if (value.length > 64) {
$(this).markAsErrorElement();
$.errorPopup.show("AP Name shouldn't be longer than 64 characters");
valid = false;
}
}
}
result[node_name] = value;
});
if (!valid) {
return;
}
var resultInArray = [];
for (field in result) {
if (field == 'rap_ap_name')
for (i=0; i<2; i++)
resultInArray.push('');
resultInArray.push(result[ field ]);
}
$('#rapsList').tablePlugin('addRow', resultInArray);
$('#add_rap').hide();
$("#whitelist_button_add")[0].button.setState("active");
}
this._construct();
}
function Page_Deployment() {
var active_contaner = 1;
var remote_contaner = 1;
var flag_init = false;
var self = this;
var contaners_class = 'specify_deployment_contaner';
this._construct = function() {
$('#rb1').bind('click',function () {self.toggleContaner(1)});
$('#rb2').bind('click',function () {self.toggleContaner(2)});
$('#rb3').bind('click',function () {self.toggleContaner(3)});
$('#rb4').bind('click',function () {self.toggleContaner(4)});
$('#rb2-1').bind('click',function () {remote_contaner = 1;});
$('#rb2-2').bind('click',function () {remote_contaner = 2;});
this.toggleContaner(active_contaner);
$('#rb'+active_contaner).check();
}
this.reset = function () {
active_contaner = 1;
$('#rb3').removeAttr("disabled");
$('#label-rb3').removeClass('element-disabled');
$('#rb4').removeAttr("disabled");
$('#label-rb4').removeClass('element-disabled');
}
this.show = function(isGoBack) {
if (!isGoBack) {
this.reset();
this.init();
this.licenses();
}
this.toggleContaner(active_contaner);
$('#rb'+active_contaner).check();
$('#rb2-' + remote_contaner).check();
}
this.hide = function (isGoBack) {
if (!isGoBack) {
var menuTextLittle = "";
switch (active_contaner) {
case 1:
page.setBranch('lan');
menuTextLittle = 'Lan-connected APs';
break;
case 2: if ($("#rb2-1")[0].checked) {
page.setBranch('remote_user');
menuTextLittle = 'Remote - User-provisioned';
} else {
page.setBranch('remote_admin');
menuTextLittle = 'Remote - Admin-Provisioned';
}
break;
case 3:
page.setBranch('mesh');
menuTextLittle = 'LAN-connected Mesh';
break;
case 4:
page.setBranch('mesh_remote');
menuTextLittle = 'Remote Mesh';
break;
}
page.setMenuTextLittle(menuTextLittle);
$('#ap_to_configure').data(PAGE_OBJ).initInitial(false,true,true);
}
return true;
}
this.init = function () {
}
this.licenses = function () {
mesh = 1;
}
this.toggleContaner = function(active) {
$('.rb').hide();
$('.rb'+active).show();
active_contaner = active;
}
this._construct();
}
function Page_Group() {
var active_contaner = 1;
var flag_init = false;
var self = this;
var dialog_params;
var parent_group;
var mesh_warning = $('#mesh-warning');
var xml_cluster_profile_assigned = 'ap-group.xml';
var other_cluster_profiles_assigned = false;
var assigned_cluster_profile_node = 'Mesh Cluster profile';
var contaners_class = 'specify_group_contaner';
this._construct = function() {
$('#group_for_all').click(function() {$.fn.unMarkAllErrorElements()});
}
this.reset = function() {
active_contaner = 1;
this.toggleContaner (active_contaner);
$('#group_for_all').val('default');
}
this.show = function(isGoBack) {
if (!flag_init) this.init();
flag_init = true;
if (!isGoBack) {
this.reset();
var menu_branch = page.getMenuBranch();
if ( menu_branch == 'mesh' || menu_branch == 'mesh_remote') {
$('#rc1').click();
$('#ap-group-selector').hide();
} else {
$('#ap-group-selector').show();
}
this.specifyPerAp();
}
$('#rc'+active_contaner).check();
mesh_warning.hide();
}
this.hide = function (isGoBack) {
hideAddNewGroup();
var valid = true;
if (!isGoBack) {
var menu_branch = page.getMenuBranch();
var menuTextLittle = 'Manual';
var groupNode = 'ap_group';
var checkAll = true;
if (menu_branch == "remote_user") {
groupNode = 'whiteList_ap_group';
checkAll = false;
}
switch (active_contaner) {
case 1:
storage.set('forAllGroup', true);
var value = $('#group_for_all').val();
storage.setAllAp(value, groupNode);
menuTextLittle = value;
other_cluster_profiles_assigned = self.refreshClusterProfileAssigment ()
if  (other_cluster_profiles_assigned) {
if (mesh_warning.is(":visible")) {
valid = true;
mesh_warning.hide();
storage.clearMesh();
} else {
mesh_warning.fadeIn("normal");
valid = false;
}
} else {
mesh_warning.hide();
}
break;
case 2:
storage.set('forAllGroup', false);
var APs = $.tableManager.getData($('#aps-by-groups-p3'), {check_only_changed_tr: checkAll});
$.each(APs, function(){
if (this.data[2].length == 0) {
$.errorPopup.show("Specify groups for all APs");
valid = false;
return;
}
});
if (valid) storage.setRows(APs, [null, null, groupNode]);
break;
}
page.setMenuTextLittle(menuTextLittle);
}
if (valid) {
var apgroupsDistinct = [];
if (menu_branch == "remote_user") {
var ap_groups = storage.getRows(["whiteList_ap_group"]);
$.each(ap_groups, function(i){
if ($.inArray(this[0], apgroupsDistinct) == -1) {
apgroupsDistinct.push(this[0]);
}
});
if (apgroupsDistinct[0] == "") {
ap_groups = storage.getRows(["ap_group"]);
apgroupsDistinct[0] = ap_groups[0].toString();
}
}
storage.set('apgroupsDistinct', apgroupsDistinct);
$.errorPopup.hide();
}
return valid;
}
this.init = function () {
$('#rc1').bind('click',function () {self.toggleContaner(1); $.errorPopup.hide();} );
$('#rc2').bind('click',function () {self.toggleContaner(2); $.errorPopup.hide();} );
$('#group_for_all').bind('click', function() {mesh_warning.hide();});
this.specifyAllAp();
$('#showAddNewGroup').bind('click', function() {
self.showDialog("add");
mesh_warning.hide();
});
$('#showCloneGroup').bind('click', function() {
self.showDialog("clone");
mesh_warning.hide();
});
$('#showDeleteGroup').bind('click', function() {
var undeletableGroups = ["default", "NoAuthApGroup"];
var valid = true;
mesh_warning.hide();
var $groupList = $("#group_for_all");
if ($groupList.find("option").length > 1) {
parent_group = $groupList.val();
$.each (undeletableGroups, function(){
if (this.toLowerCase() == parent_group.toLowerCase()) {
$.errorPopup.show('You cannot remove group '+ this);
valid = false;
}
})
if (valid) {
if (confirm("Are you sure you want to delete group "+ parent_group + "?")) {
dataModel.addGroupData("delete", parent_group);
$("#group_for_all").find("option:selected").remove();
self.deleteFromSelect($("#apgroup"), parent_group);
self.deleteFromSelect($("#select-box-group"), parent_group);
}
}
} else {
$.errorPopup.show('You cannot remove last group');
}
});
$('a.add-new-group-ok').bind('click', function() {
self.saveGroup(dialog_params);
});
}
this.deleteFromSelect = function ($el, data) {
$.each($el.find("option"), function(){
if ($(this).text() == data) $(this).remove();
});
}
this.specifyAllAp = function() {
}
this.showDialog = function (dType) {
$.errorPopup.hide();
dialog_params = dType;
switch (dType) {
case "add":
$(".clone_row").hide();
$("#new-ap-group").val("New-AP-Group");
break;
case "clone":
$(".clone_row").show();
parent_group = $("#group_for_all").val();
$("#new-ap-group").val("copy-of-"+parent_group);
break;
}
showAddNewGroup();
}
this.saveGroup = function (params) {
params = params || "add";
var newGroupName = [];
newGroupName[0] = [];
newGroupName[0][0] = $('#add-new-group :input[@name=newGroup]').val();
var groupnames = $('#group_for_all').find("option").not('.pattern');
var exists = 0;
if (newGroupName[0][0]==$.trim(newGroupName[0][0])) {
$.each(groupnames, function(itemIndex) {
if ($(this).text().toLowerCase() == newGroupName[0][0].toLowerCase()) exists = 1;
});
if (!exists) {
if ((newGroupName[0][0].length > 0) && (newGroupName[0][0].length < 64)) {
$('#apgroup').appendList(newGroupName);
$('#select-box-group').appendList(newGroupName);
$('#group_for_all').appendList(newGroupName);
var selectLast = function() {$('#group_for_all option:last').attr('selected','selected');};
$.browser.msie ? setTimeout(selectLast,1) : selectLast();
if (params == "add") {
dataModel.addGroupData("add", newGroupName[0][0]);
} else if (params=="clone") {
var groupData = [parent_group, newGroupName[0][0]]
dataModel.addGroupData("clone", groupData);
}
} else $.errorPopup.show('Group name must be 1 - 63 chars long');
} else $.errorPopup.show('Group name "'+ newGroupName +'" already exists!');
} else $.errorPopup.show('Not a valid name');
}
this.specifyPerAp = function() {
$(EDITE_ELEMENT).hide();
var menu_branch = page.getMenuBranch();
if ( menu_branch == 'remote_user') {
var toSelect = ['whiteList_name', 'whiteList_mac', 'whiteList_ap_group'];
$(".ready-ap .c2").addClass("mac_modify_c2").text("Mac");
$(".ready-ap .sc2").addClass("mac_modify_sc2")
} else {
var toSelect = [ 'name', 'model', 'ap_group' ];
$(".ready-ap .c2").removeClass("mac_modify_c2").text("Model");
$(".ready-ap .sc2").removeClass("mac_modify_sc2")
}
var data = storage.getRows(toSelect);
$.tableManager.init($('#aps-by-groups-p3'), data, $('#table_aps_by_group'));
$('#aps-by-groups-p3').editableTable ( { shiftKey: true, ctrlKey: true } );
}
this.refreshClusterProfileAssigment = function() {
var status;
var searchOptions = storage.getRows(['ap_group'])[0][0];
var cmd = "show ap-group " + "'" + searchOptions + "'";
xml_f = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
$.each($('re t r',xml_f), function () {
if ($(this).find('c:first').text()==assigned_cluster_profile_node)
$(this).find('c:eq(1)').text()=='N/A' ? status=false : status = true;
});
if(status == null) status = false;
return status;
}
this.toggleContaner = function(active) {
active_contaner = active;
$('.' + contaners_class).hide();
$('#sgc' +active ).show();
$.fn.unMarkAllErrorElements();
}
this._construct();
}
function Page_Controller() {
var flag_init = false;
var self = this;
var contaners_class = 'specify_controller_contaner';
var active_contaner = 1;
var sw_keyword = (oem_shortname.match("Alcatel") ? "switch" : "controller");
var sw_keywordpl = (oem_shortname.match("Alcatel") ? "switches" : "controllers");
var toSelect = [] ;
this._construct = function() {
toSelect = [ 'mac', 'model', 'discovery' ];
}
this.reset = function() {
$('#manual-discovery').hide();
$('#discovery_for_all').val('');
active_contaner = 1;
this.toggleContaner (active_contaner);
}
this.show = function(isGoBack) {
if (!flag_init) this.init();
flag_init = true
if (!isGoBack) {
this.reset();
var menu_branch = page.getMenuBranch();
if ( menu_branch == 'remote_admin' || menu_branch == 'mesh_lan') {
$('#automatic-discovery').hide();
$('#rd2').trigger(EVENT_CHECK_TABLE_CLICK);
$('#rd2').click();
$('#rep1').text('Specify '+sw_keyword+' for all APs');
$('#rep2').text('Specify '+sw_keywordpl+' on a per-AP basis');
$('table.type-of-disc').css('margin', '10px 0 0 -4px');
} else {
$('#automatic-discovery').show();
$('#rd1').trigger(EVENT_CHECK_TABLE_CLICK);
$('#rd1').click();
$('#rep1').text('For all APs');
$('#rep2').text('On a per-AP basis');
$('table.type-of-disc').css('margin', '10px 0 0 -4px');
}
this.specifyPerAp();
}
if (active_contaner==1) $('#rd'+active_contaner).check();
else if (active_contaner==2) {
$('#rd2').check();
$('#re2').check();
$('#manual-discovery').setFocus();
}
else if (active_contaner==3) {
$('#rd2').check();
$('#re3').check();
}
}
this.hide = function (isGoBack) {
var isError = false;
var menuTextLittle = '';
if (!isGoBack) {
switch (active_contaner) {
case 1:
storage.set('forAllDiscovery', 'auto');
menuTextLittle = "Automatic Discovery";
break;
case 2:
var val = $('#discovery_for_all').val();
var controller_for_all = val;
var errors = $.validation.isValid(controller_for_all, {name: {args: [1, 32], message: "Enter valid "+sw_keyword}, spaces: {}});
if (errors.length > 0) {
$('#discovery_for_all').markAsErrorElement();
$.errorPopup.showValidError(errors);
isError = true;
} else {
menuTextLittle = val;
storage.set('forAllDiscovery', true);
storage.setAllAp(controller_for_all, 'discovery');
}
break;
case 3:
storage.set('forAllDiscovery', false);
var APs = $.tableManager.getData($('#table_specify_controller'), {check_only_changed_tr: false})
for (var i = 0; i < APs.length; i++) {
if (!APs[i]['data'][2]) {
isError = true;
$.errorPopup.show('Enter '+sw_keyword+' for each AP');
break;
}
}
if (!isError) {
storage.set('forAllDiscovery', false);
storage.setRows(APs, toSelect);
menuTextLittle = 'Manual Discovery';
}
break;
}
if (!isError) {
page.setMenuTextLittle(menuTextLittle);
$.fn.unMarkAllErrorElements();
this.getAPsDataFromServer();
}
} else {
$.fn.unMarkAllErrorElements();
}
return !isError;
}
this.init = function () {
$('#rd1');
$('#rd1').bind(EVENT_CHECK_TABLE_CLICK,function () { $('#manual-discovery').hide(); active_contaner = 1;} ).addClass(NOT_CHECK_TABLE_CLASS);
$('#rd2').bind(EVENT_CHECK_TABLE_CLICK,function () {$('#manual-discovery').show(); self.toggleContaner(2); $('#re2').check();}).addClass(NOT_CHECK_TABLE_CLASS);
$('#re2').bind(EVENT_CHECK_TABLE_CLICK,function () {self.toggleContaner(2)} ).addClass(NOT_CHECK_TABLE_CLASS);
$('#re3').bind(EVENT_CHECK_TABLE_CLICK,function () {self.toggleContaner(3)} );
}
this.getAPsDataFromServer = function () {
var fieldsForSelect = [
{fieldName: 'AP Name', resultName: 'name'},
{fieldName: 'IP Addr', resultName: 'ipaddress'},
{fieldName: 'Netmask', resultName: 'netmask'},
{fieldName: 'Gateway', resultName: 'gateway'},
{fieldName: 'DNS IP', resultName: 'dns_server'},
{fieldName: 'Use external antenna', resultName: 'antenna'},
{fieldName: 'Antenna for 802.11a', resultName: 'a_antenna_num'},
{fieldName: 'Antenna for 802.11g', resultName: 'g_antenna_num'},
{fieldName: 'Antenna gain for 802.11a', resultName: 'a_antenna_gain'},
{fieldName: 'Antenna gain for 802.11g', resultName: 'g_antenna_gain'},
{fieldName: 'Latitude', resultName: 'latitude'},
{fieldName: 'Longitude', resultName: 'longitude'},
{fieldName: 'Altitude', resultName: 'altitude'},
{fieldName: 'Antenna bearing for 802.11a', resultName: 'a_bearing'},
{fieldName: 'Antenna bearing for 802.11g', resultName: 'g_bearing'},
{fieldName: 'Antenna tilt angle for 802.11a', resultName: 'a_tilt_angle'},
{fieldName: 'Antenna tilt angle for 802.11g', resultName: 'g_tilt_angle'}
];
var selectedList = new Array('name');
selectedList = storage.getRows(selectedList);
var loopLength = 30;
var listLen = selectedList.length;
var numIterations = Math.ceil(listLen/loopLength);
var APDetails = new Array();
for(var i=0; i<numIterations; i++) {
var cmds = new Array();
cmds[cmds.length] = "clear provisioning-ap-list";
var startnum = i*loopLength;
var endnum = (i*loopLength)+loopLength;
for(startnum; startnum < endnum; startnum++) {
if(startnum < listLen)
cmds[cmds.length] = "provision-ap read-bootinfo ap-name " + "'" + selectedList[startnum][0] + "'";
else
break;
}
var r = WmsHelper.doCli(cmds, true);
var xml_apList = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + "show provisioning-ap-list-webui");
var newAPs = $.fn.ParseXmlFile(xml_apList,{fieldsNamesToSelect : fieldsForSelect, fileType: 'new_with_fieldsNames'});
APDetails = APDetails.concat(newAPs);
}
var empty = 'N/A';
for (var i = 0; i < APDetails.length; i++) {
var options = APDetails[i];
if (options['ipaddress'] == empty && options['netmask'] == empty && options['gateway'] == empty && options['dns_server'] == empty) {
options.ap_setting = 'DHCP';
} else {
options.ap_setting = 'Manual';
}
if (options['antenna'] == 'No') {
options['antenna'] = 'Internal';
options['a_antenna_num'] = empty;
options['g_antenna_num'] = empty;
} else {
options['antenna'] = 'External';
}
var rowNumb = storage.getRowNumbById(options['name']);
if (rowNumb >= 0) {
for (var optionsName in options) {
storage.setRowData(optionsName, rowNumb, convertEmptyValue(options[optionsName]) );
}
}
}
function convertEmptyValue(value) {
if (value == empty) {
return '';
}
return value;
}
}
this.specifyPerAp = function() {
$(EDITE_ELEMENT).hide();
var toSelect = [ 'name', 'model', 'controller' ];
$table = $('#table_specify_controller');
$.tableManager.init($table, storage.getRows(toSelect), $('#contaner_table_specify_controller'));
$table.editableTable ();
}
this.toggleContaner = function(active) {
$('.' + contaners_class).hide();
$('#cre' +active ).show();
active_contaner = active;
if (active == 2) $('#discovery_for_all').focus();
$.fn.unMarkAllErrorElements();
}
this._construct();
}
function Page_Settings() {
var flag_init = false;
var toSelectNetwork, toSelectAntenna, toSelectOutdoor ;
var changedRowIndexes = [];
var synchronizedDataIds = {
keys : [],
values : [],
setItem : function(key, value) {
var index = $.inArray(key, this.keys)
if (index == -1) {
this.keys.push(key);
this.values.push(value);
} else {
this.values[index] = value;
}
},
getItem : function(key) {
return this.values[key];
},
getKeys: function () {
return this.keys;
},
deleteItem: function(key) {
var index = $.inArray(key, this.keys);
if (index >= 0) {
this.keys.splice(index, 1);
this.values.splice(index, 1);
}
},
clear: function() {
this.keys = [];
this.values = [];
}
}
this._construct = function() {
toSelectNetwork = [ 'name', 'model', 'ap_setting', 'ipaddress', 'netmask', 'gateway','dns_server' ];
toSelectAntenna = [ 'name', 'model', 'antenna','external_antenna_type' ,'a_antenna_num' , 'g_antenna_num' , 'a_antenna_gain' , 'g_antenna_gain' ];
toSelectOutdoor = [ 'name', 'model', 'latitude','longitude','altitude','a_bearing' , 'a_tilt_angle' ,'g_bearing' , 'g_tilt_angle' ];
$('#5step_tab1').bind(EVENT_CHECK_TABLE_CLICK, {tab:1}, this.apSettSelectTab);
$('#5step_tab2').bind(EVENT_CHECK_TABLE_CLICK, {tab:2}, this.apSettSelectTab);
$('#5step_tab3').bind(EVENT_CHECK_TABLE_CLICK, {tab:3}, this.apSettSelectTab);
}
this.reset = function() {
this.apSettSelectTab(1);
}
this.show = function(isGoBack) {
$(EDITE_ELEMENT).hide();
if (!isGoBack) {
this.reset();
synchronizedDataIds.clear();
this.showOutdoor();
this.init();
this.showNetwork();
this.showAntenna();
}
}
this.init = function () {
}
this.apSettSelectTab = function(e) {
if (typeof(e) == 'number') var c = e;
else var c = e.data.tab;
var tables = ['table.ap-settings-network', 'table.ap-settings-antenna', 'table.ap-settings-outdoor'];
for (var i = 1; i <= tables.length; i++) {
if (i == c) {
$('#5step_tab'+i).addClass("selected");
$(tables[i - 1]).show();
} else {
$('#5step_tab'+i).removeClass("selected");
$(tables[i - 1]).hide();
}
}
$.errorPopup.hide();
}
var synchronizeName = function ($tr, flag_reset){
var tables = ['table_network', 'table_antenna', 'table_outdoor'];
var new_name = $tr.find('td:eq(0)').data('value');
var data_id = $tr.data('data_id');
if (flag_reset) {
synchronizedDataIds.deleteItem(data_id);
} else {
synchronizedDataIds.setItem(data_id, $tr.find('td:eq(0)').data('value'));
}
for (var y = 0; y < tables.length; y++) {
if ($tr[0].parentNode == null) continue;
if ($tr[0].parentNode.parentNode.id == tables[i]) continue;
$table = $('#' + tables[y]);
for (var i = 0; i < $table[0].rows.length; i++ ) {
var $tmp_tr = $($table[0].rows[i]);
var tmp_tr_data_id = $tmp_tr.data('data_id');
if ( tmp_tr_data_id == data_id) {
$.tableManager.setTD($tmp_tr.find('td:eq(0)'), new_name);
break;
}
}
}
}
var synchronizNewTrName = function($tr) {
var new_tr_data_id = $tr.data('data_id');
var keys = synchronizedDataIds.getKeys();
var key = $.inArray(new_tr_data_id, keys );
if (key != -1){
$.tableManager.setTD($tr.find('td:eq(0)'), synchronizedDataIds.getItem(key));
};
}
var synchronizeNameReset = function($tr) {
synchronizeName($tr, true);
}
this.showNetwork = function() {
$table = $('#table_network');
$.tableManager.init($table, storage.getRows(toSelectNetwork), $('#contaner_table_network'), {function_after_reset_tr: synchronizeNameReset}, synchronizNewTrName);
$table.editableTable ({ function_after_save_tr: synchronizeName} );
}
this.showAntenna = function() {
$table = $('#table_antenna');
var processingTr = null;
$.tableManager.init($table, storage.getRows(toSelectAntenna), $('#contaner_table_antenna'), {function_after_reset_tr: synchronizeNameReset}, this.antennaDependencies);
$table.editableTable ({ function_after_save_tr: synchronizeName} );
}
this.showOutdoor = function() {
$table = $('#table_outdoor');
$.tableManager.init($table, storage.getRows(toSelectOutdoor), $('#contaner_table_outdoor'), {function_after_reset_tr: synchronizeNameReset}, this.outdoorDependencies);
$table.editableTable ({ function_after_save_tr: synchronizeName} );
}
this.antennaDependencies = function(tr) {
synchronizNewTrName(tr);
var dependencies = [];
dependencies['internal'] = [ '41', '65', '61', '121', '121abg', '125', '125abg', 'Ortronics Wi-Jack' ];
dependencies['external'] = [ '60', '80', '85' ];
dependencies['both']    = [ '70', '120', '120abg', '124', '124abg' ];
for (j=0; j<dependencies['internal'].length; j++)
if ($(tr.get(0).cells[1]).text() == dependencies['internal'][j]) {
$(tr.get(0).cells[2]).removeClass('edit-selectbox-type-antenna').text('Internal').data('value', 'Internal').data('default_value', 'Internal');
$(tr.get(0).cells[3]).removeClass('edit-selectbox-external-type');
$(tr.get(0).cells[4]).removeClass('edit-selectbox-port');
$(tr.get(0).cells[5]).removeClass('edit-selectbox-port');
$(tr.get(0).cells[6]).removeClass('edit-gain');
$(tr.get(0).cells[7]).removeClass('edit-gain');
}
for (j=0; j<dependencies['both'].length; j++)
if ($(tr.get(0).cells[1]).text() == dependencies['both'][j]) {
if ($(tr.get(0).cells[2]).html() == 'Internal') {
$(tr.get(0).cells[2]).data('value', 'Internal').data('default_value', 'Internal');
$(tr.get(0).cells[3]).removeClass('is-editable');
$(tr.get(0).cells[4]).removeClass('is-editable');
$(tr.get(0).cells[5]).removeClass('is-editable');
$(tr.get(0).cells[6]).removeClass('is-editable');
$(tr.get(0).cells[7]).removeClass('is-editable');
}
}
for (j=0; j<dependencies['external'].length; j++)
if ($(tr.get(0).cells[1]).text() == dependencies['external'][j]) {
$(tr.get(0).cells[2]).text('External').removeClass('edit-selectbox-type-antenna').removeClass('editiable').text('External').data('value', 'External').data('default_value', 'External');
if ($(tr.get(0).cells[3]).html().length == 0) {
var data_id = $(tr).data('data_id');
storage.setRowData('antenna',data_id,'External');
storage.setRowData('a_antenna_num',data_id,'both');
storage.setRowData('g_antenna_num',data_id,'both');
$(tr.get(0).cells[3]).html('custom').data('value','custom').data('default_value', 'custom');
$(tr.get(0).cells[4]).html('both').data('value','both').data('default_value', 'both');
$(tr.get(0).cells[5]).html('both').data('value','both').data('default_value', 'both');
}
}
}
this.outdoorDependencies = function(tr) {
synchronizNewTrName(tr);
var dependencies = [];
dependencies['outdoor']  = [ '80', '85' ];
for (j=0; j<dependencies['outdoor'].length; j++)
if ($(tr.get(0).cells[1]).text() == dependencies['outdoor'][j])
{
return;
}
}
this.hide = function (isGoBack) {
if (!isGoBack) {
var isError = false;
var APs = $.tableManager.getData($('#table_network'));
changedRowIndexes = this.mergeChangedRowsIndex(changedRowIndexes, APs);
APs = $.tableManager.getData($('#table_network'), {check_only_changed_tr:false});
for (var i = 0; i < APs.length; i++) {
if (APs[i]['data'][2].toLowerCase()=='manual') {
for (var k=3; k<APs[i]['data'].length; k++) {
var errors = $.validation.isValid(APs[i]['data'][k], {ip: {}} );
if (errors.length > 0) {
this.apSettSelectTab(1);
$.errorPopup.show('Fill IPs for all fields');
isError = true;
break;
}
}
}
}
if (!isError) {
storage.setRows(APs, toSelectNetwork);
var APs = $.tableManager.getData($('#table_antenna'));
storage.setRows(APs, toSelectAntenna);
changedRowIndexes =  this.mergeChangedRowsIndex(changedRowIndexes, APs);
var APs = $.tableManager.getData($('#table_outdoor'));
storage.setRows(APs, toSelectOutdoor);
changedRowIndexes =  this.mergeChangedRowsIndex(changedRowIndexes, APs);
if (storage.getStorage()['rows'].length == 1) var ap_text = 'AP';
else var ap_text = 'APs';
page.setMenuTextLittle(changedRowIndexes.length + ' of ' +  storage.getStorage()['rows'].length + ' ' + ap_text + ' modified') ;
$.fn.unMarkAllErrorElements();
}
} else {
var active_table = page.getActiveTable();
if (active_table.length > 0) active_table.editableTable('disableEditTable', false);
$.fn.unMarkAllErrorElements();
}
return !isError;
}
this.mergeChangedRowsIndex = function(rowsIndex, APs) {
$.each(APs, function() {
if ($.inArray(this.rowIndex, rowsIndex) == -1) rowsIndex.push(this.rowIndex);
});
return rowsIndex;
}
this._construct();
}
function Page_Rap_Auth() {
var flag_init = false;
var self = this;
var serversData = [];
this._construct = function() {
}
this.reset = function() {
$("#rap_auth_checkbox_toggle").check();
$('.rap_auth_switchable').show();
$('#rap_auth_serversList').tablePlugin('deleteRowAll');
$('#auth_new').click();
}
this.show = function(isGoBack) {
if (!isGoBack) {
this.reset();
}
if (!flag_init) {
this.init();
flag_init = true;
}
}
this.hide = function (isGoBack) {
var self = this;
var valid = true;
$.errorPopup.hide();
if (!isGoBack) {
if ($('#rap_auth_checkbox_toggle').attr('checked')) {
var tableData = this.serversList.tablePlugin('getAllData');
if (tableData.length == 0 ) {
$.errorPopup.show("Select at least one auth server");
valid = false;
}
if (valid) {
var convertTableData = [];
$.each(tableData, function(i, val) {
var result = {};
for (var j = 0; j < self.cellsOptions.length; j++) {
result[self.cellsOptions[j].name] = this[j] ;
}
convertTableData.push(result);
})
storage.setAuthServers(convertTableData);
storage.set('auth_enable', "true");
}
} else {
storage.setAuthServers([]);
}
}
return valid;
}
this.init = function () {
this.buttonUp = $('#rap_auth_button_up').button({init_state: "disabled"}).notDisableTablePlugin().clickMadeChange();
this.buttonDown = $('#rap_auth_button_down').button({init_state: "disabled"}).notDisableTablePlugin().clickMadeChange();
this.buttonAdd = $("#rap_auth_button_add").button({}).clickMadeChange();
this.buttonEdit = $('#rap_auth_button_edit').button({init_state: "disabled"}).notDisableTablePlugin().clickMadeChange();
this.buttonRemove = $('#rap_auth_button_remove').button({init_state: "disabled"}).clickMadeChange();
this.editDialog = $('#edit_dialog').cancelEventBubble();
this.knownServersList = $( '#rap_auth_known_servers_list' ).tablePlugin();
$('#rap_auth_checkbox_toggle').click(function() {
if (this.checked) {
$('.rap_auth_switchable').show();
} else {
$('.rap_auth_switchable').hide();
}
});
$('#auth_known').click(function() {
$("#new_server").hide();
$("#known").show();
});
$('#auth_new').click(function() {
$("#known").hide();
$("#new_server").show();
});
this.serversList = $('#rap_auth_serversList');
this.serversList.tablePlugin({
handlerAddRow: function() {
},
handlerDeleteRow: function() {
},
handlerSelectRow: function() {
self.buttonUp[0].button.setState('active');
self.buttonDown[0].button.setState('active');
self.buttonRemove[0].button.setState('active');
self.buttonAdd[0].button.setState('disabled');
$('#auth_dialog').hide();
$("#edit_dialog").hide();
var currentServerName = self.serversList.tablePlugin('getDataSelected')[0][0];
if (currentServerName != "Internal") {
self.buttonEdit[0].button.setState('active');
}
},
handlerDeSelectRow: function() {
self.buttonUp[0].button.setState('disabled');
self.buttonDown[0].button.setState('disabled');
self.buttonEdit[0].button.setState('disabled');
self.buttonRemove[0].button.setState('disabled');
self.buttonAdd[0].button.setState('active');
$("#auth_dialog").hide();
$("#edit_dialog").hide();
}
});
this.cellsOptions = [
{
type: 'hidden',
name: 'servertype',
},
{
type: 'simple',
name: 'name',
},
{
type: 'hidden',
name: 'col2',
},
{
type: 'hidden',
name: 'col3',
},
{
type: 'hidden',
name: 'col4',
},
{
type: 'hidden',
name: 'col5',
},
{
type: 'hidden',
name: 'col6',
},
{
type: 'hidden',
name: 'col7',
},
{
type: 'hidden',
name: 'col8',
},
{
type: 'hidden',
name: 'col9',
}
];
this.serversList.tablePlugin('setCellsOptions', this.cellsOptions);
this.knownServersList.tablePlugin('setCellsOptions', this.cellsOptions);
this.getKnownServersList();
this.buttonUp[0].button.addHandler('moveUP', 'active', function() {
self.serversList.tablePlugin('moveRowSelected', true);
});
this.buttonDown[0].button.addHandler('moveDown', 'active', function() {
self.serversList.tablePlugin('moveRowSelected', false);
});
this.buttonRemove[0].button.addHandler('remove', 'active', function() {
self.serversList.tablePlugin('deleteRowSelected');
});
this.buttonEdit[0].button.addHandler('edit', 'active', this.showEditDialog);
this.buttonAdd[0].button.addHandler('add', 'active', this.showAuthDialog);
initDialogButtons($('#auth_dialog'), this.addAuthServer, this.authCancel);
initDialogButtons(this.editDialog, this.saveEditData, this.editCancel);
}
this.getKnownServersList = function () {
var toSelect =  [ 1, 0, 3, 4, 5];
var cmd = "show aaa authentication-server all";
var xml_file = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
serversData = $.fn.ParseXmlFile(xml_file,{toSelect : toSelect, include_first_field: true});
$.each(serversData, function(i) {
while (serversData[i].length < 5) {
serversData[i].push("");
}
})
this.knownServersList.tablePlugin('deleteRowAll');
this.knownServersList.tablePlugin('addRows', serversData);
}
this.getAuthParams = function(srvType, srvName) {
var cmd = "show aaa authentication-server " + srvType + " '" + srvName +"'";
var serverType = srvType.toUpperCase( );
if(serverType == "LDAP")
var toSelect =  [ 0,1];
else if (serverType == "RADIUS")
var toSelect =  [ 0, 1];
var xml_file = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var serverParam = $.fn.ParseXmlFile(xml_file,{toSelect : toSelect, include_first_field: true});
return serverParam;
}
this.authCancel = function() {
$('#auth_dialog').hide();
$.fn.unMarkAllErrorElements();
$("#rap_auth_button_add")[0].button.setState("active");
}
this.addAuthServer = function() {
var valid = true;
if ($("#auth_new")[0].checked) {
var result = [];
var $inputs = $('#auth_dialog tr:visible input:text, #auth_dialog  tr:visible input:password');
var serverType = $('input[name="auth_type"]')[0].checked ?  'radius' : 'ldap';
$.fn.unMarkAllErrorElements();
$.each($inputs, function() {
var node_name = $.trim($(this).attr("class").replace(/text-input/i, ""));
value = $(this).val();
if (valid) {
if (node_name == "server_name") {
var errors = $.validation.isValid(value, {empty: {} }, {maxTextLength: {args: [ 32 ], message: "Name1 must be set and shouldn't be longer than {1} characters"}} );
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.showValidError(errors);
valid = false;
} else {
var duplicate = false;
$.each($('#rap_auth_serversList').tablePlugin('getAllData'), function() {
if (this[0] == value) {
duplicate = true;
};
});
if (duplicate) {
$(this).markAsErrorElement();
$.errorPopup.show("Server already in the list");
valid = false;
};
};
}
if (node_name == "server_ip") {
value = $.trim(value);
var errors = $.validation.isValid(value, {ip: {}} );
if (errors.length > 0 ) {
$(this).markAsErrorElement();
$.errorPopup.showValidError(errors);
valid = false;
};
}else if (node_name == "server_port") {
var errors = $.validation.isValid(value, {betweenEqually: {args: [ 1, 65535 ], message: "Auth port must be between {1} and {2}"}} );
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.showValidError(errors);
valid = false;
}
} else if (node_name == "server_acct") {
var errors = $.validation.isValid(value, {betweenEqually: {args: [ 1, 65535 ], message: "Acct port must be between {1} and {2}"}} );
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.showValidError(errors);
valid = false;
}
}
else if (node_name == "base_dn"){
value = $.trim(value);
var errors = $.validation.authentication_ldap(value);
if ( valid && (value.length < 1)) {
$(this).markAsErrorElement();
$.errorPopup.show("Base Distinguished name must be set", this);
valid = false;
}
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.show(errors);
valid = false;
}
}
else if (node_name == "admin_dn"){
value = $.trim(value);
var errors = $.validation.authentication_ldap(value);
if ( valid && (value.length < 1)) {
$(this).markAsErrorElement();
$.errorPopup.show("Admin Distinguished name must be set", this);
valid = false;
}
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.show(errors);
valid = false;
}
}
else if (node_name == "admin_passwd") {
value = $.trim(value);
var errors = $.validation.authentication_ldap(value);
if (valid && (value.length < 1 || value.length > 64)) {
$(this).markAsErrorElement();
$.errorPopup.show("Please, specify Admin password (1-64 chars long)", this);
valid = false;
}
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.show(errors);
valid = false;
}
}
else if (node_name == "server_passw") {
var errors = $.validation.isValid(value, {name: {args: [ 1, 64 ], message: "Please, specify shared key ({1}-{2} chars long)"}} );
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.showValidError(errors);
valid = false;
}
};
};
result[node_name] = value;
});
if (valid && result["server_passw"] != result["server_passw_retype"]) {
$('#auth_dialog .server_passw_retype').markAsErrorElement();
$.errorPopup.show("Shared key and Retype key do not match");
valid = false;
}
if (valid && result["server_name"] && result["server_name"].toLowerCase() == "internal") {
$('#auth_dialog .server_name').markAsErrorElement();
$.errorPopup.show("Cannot add Internal server", this);
valid = false;
}
if (valid && result["admin_passwd"] &&  result["admin_passwd"] != result["admin_passwd_retype"]){
$('#auth_dialog .admin_passwd_retype').markAsErrorElement();
$.errorPopup.show("Admin password and retype do not match", this);
valid = false;
}
if (valid) {
$.each(serversData, function(){
if (result["server_name"].toLowerCase() == this[0].toLowerCase()) {
$('#auth_dialog .server_name').markAsErrorElement();
$.errorPopup.show("Server already in Known servers list");
valid = false;
}
});
}
if (!valid) {
return;
}
var resultInArray = [];
resultInArray.push(serverType);
for (field in result) {
if (field != 'server_passw_retype') {
resultInArray.push(result[ field ]);
}
}
$('#rap_auth_serversList').tablePlugin('addRow', resultInArray);
} else {
this.knownServersList = $( '#rap_auth_known_servers_list' );
this.serversList = $( '#rap_auth_serversList' );
var result = this.knownServersList.tablePlugin('getDataSelected',true);
if (result.length == 0) {
$.errorPopup.show("Please, select at least one server");
valid = false;
} else {
var target =  this.serversList.tablePlugin('getAllData', true);
$.each(target, function(i) {
$.each(result, function (j) {
if (target[i]['name']==result[j]['name']) {
valid = false;
$.errorPopup.show("Server already in the list");
}
if (((target[i]['servertype'].toLowerCase() == "radius") && (result[j]['servertype'].toLowerCase() == "ldap")) ||
((target[i]['servertype'].toLowerCase() == "ldap") && (result[j]['servertype'].toLowerCase() == "radius"))) {
valid = false;
$.errorPopup.show("You cannot configure a Radius and LDAP server in the same group from the wizard.", this);
}
});
});
}
if (!valid) {
return;
}
var tableData = this.knownServersList.tablePlugin('getDataSelected', true);
if(tableData.length > 0){
var serverDataStr = [];
var serverType = tableData[0]['servertype'];
var serverName =  tableData[0]['name'];
var serverData = self.getAuthParams(serverType, serverName);
if(serverType.toLowerCase() == "ldap")
serverDataStr.push(serverType.toLowerCase(),serverName,serverData[1][1],serverData[6][1],serverData[2][1],serverData[5][1],serverData[8][1],serverData[7][1],serverData[3][1],serverData[3][1]);
if(serverType.toLowerCase() == "radius")
serverDataStr.push(serverType.toLowerCase(),serverName,serverData[1][1],serverData[3][1],serverData[4][1],serverData[2][1],serverData[2][1]);
this.serversList.tablePlugin('addRow', serverDataStr);
}
}
$('#auth_dialog').hide();
$.fn.unMarkAllErrorElements();
$("#rap_auth_button_add")[0].button.setState("active");
}
this.showAuthDialog = function() {
var radWidth = $.browser.msie ? 245 : 225;
var knownWidth = $.browser.msie ? 321 : 302;
clearDialogValues($('#auth_dialog'),'text, input:password');
$('#auth_dialog').find('.server_name').focus();
var tableData = $('#rap_auth_serversList').tablePlugin('getAllData', true)
$('#auth_dialog').find('#auth_new').attr('checked', true);
$('#auth_dialog').find('#auth_known').attr('checked', false);
$('#auth_dialog').find('#new_server').show();
$('#auth_dialog').find('#known').hide();
if(tableData.length > 0){
var serverName = tableData[0]['servertype'];
if(serverName == 'radius' || serverName == 'Local'){
$('#auth_dialog').width(radWidth);
$('#auth_dialog').find('.ldap_ap').hide();
$('#auth_dialog').find('.radius_ap').show();
$('#auth_dialog').find('#auth_typeRADIUS').attr('checked', true);
$('#auth_dialog').find('#auth_typeLDAP').attr('checked', false);
$('#auth_dialog').find('#auth_typeLDAP').attr('disabled', true);
$('#auth_dialog').find('#lServer').css('color', '#A3A5A6');
$('#auth_dialog').find('.server_port').val("1812");
$('#auth_dialog').find('.server_acct').val("1813");
}
if(serverName == 'ldap'){
$('#auth_dialog').width(knownWidth);
$('#auth_dialog').find('.radius_ap').hide();
$('#auth_dialog').find('.ldap_ap').show();
$('#auth_dialog').find('#auth_typeLDAP').attr('checked', true);
$('#auth_dialog').find('#auth_typeRADIUS').attr('checked', false);
$('#auth_dialog').find('#auth_typeRADIUS').attr('disabled', true);
$('#auth_dialog').find('#rServer').css('color', '#A3A5A6');
$('#auth_dialog').find('.authport').val("389");
$('#auth_dialog').find('.key_attr').val("sAMAccountName");
$('#auth_dialog').find('.filter').val("(objectclass=*)");
$('#auth_dialog').find('.admin_passwd_retype').val("Changeme");
$('#auth_dialog').find('.admin_passwd').val("Changeme");
}
}
else{
$('#auth_dialog').find('#auth_typeRADIUS').attr('checked', true);
$('#auth_dialog').find('#auth_typeRADIUS').attr('disabled', false);
$('#auth_dialog').find('#auth_typeLDAP').attr('disabled', false);
$('#auth_dialog').find('#rServer').css('color', '');
$('#auth_dialog').find('#lServer').css('color', '');
$('#auth_dialog').find('.server_port').val("1812");
$('#auth_dialog').find('.server_acct').val("1813");
$('#auth_dialog').find('.authport').val("389");
$('#auth_dialog').find('.key_attr').val("sAMAccountName");
$('#auth_dialog').find('.filter').val("(objectclass=*)");
$('#auth_dialog').find('.admin_passwd_retype').val("Changeme");
$('#auth_dialog').find('.admin_passwd').val("Changeme");
$('#auth_dialog').find('.ldap_ap').hide();
$('#auth_dialog').find('.radius_ap').show();
$('#auth_dialog').width(radWidth);
}
$('#auth_dialog').show();
$('#auth_dialog').find('#auth_typeRADIUS').click(function(){
$('#auth_dialog').width(radWidth);
$('#auth_dialog').find('.ldap_ap').hide();
$('#auth_dialog').find('.radius_ap').show();
});
$('#auth_dialog').find('#auth_typeLDAP').click(function(){
$('#auth_dialog').width(knownWidth);
$('#auth_dialog').find('.ldap_ap').show();
$('#auth_dialog').find('.radius_ap').hide();
});
return true;
}
this.showEditDialog = function() {
var radWidth = $.browser.msie ? 245 : 225;
var knownWidth = $.browser.msie ? 321 : 302;
$('#auth_dialog').find('.server_name').focus();
var data = self.serversList.tablePlugin('getDataSelected');
var editServerName = data[0][0];
var editServerType = data[0][1];
if(editServerName == 'radius'){
$('#edit_dialog').width(radWidth);
$('#edit_dialog').find('.ldap_ap').hide();
$('#edit_dialog').find('.radius_ap').show();
self.editDialog.find('.server_name').text(data[0][1]);
self.editDialog.find('.server_type').text(editServerName);
self.editDialog.find('.server_ip').val(data[0][2] || "");
self.editDialog.find('.server_port').val(data[0][3] || "");
self.editDialog.find('.server_acct').val(data[0][4] || "");
self.editDialog.find('.server_passw').val(data[0][5] || "");
self.editDialog.find('.server_passw_retype').val(data[0][5] || "");
}
if(editServerName == 'ldap'){
$('#edit_dialog').width(knownWidth);
$('#edit_dialog').find('.radius_ap').hide();
$('#edit_dialog').find('.ldap_ap').show();
self.editDialog.find('.server_name').text(data[0][1]);
self.editDialog.find('.server_type').text(editServerName);
self.editDialog.find('.server_ip').val(data[0][2] || "");
self.editDialog.find('.base_dn').val(data[0][3] || "");
self.editDialog.find('.admin_dn').val(data[0][4] || "");
self.editDialog.find('.server_port').val(data[0][5] || "");
self.editDialog.find('.key_attr').val(data[0][6] || "");
self.editDialog.find('.filter').val(data[0][7] || "");
self.editDialog.find('.admin_passwd').val(data[0][8] || "");
self.editDialog.find('.admin_passwd_retype').val(data[0][8] || "");
}
self.editDialog.show();
return true;
}
this.saveEditData = function () {
var data = self.serversList.tablePlugin('getDataSelected');
var editServerName = data[0][0];
if(editServerName == 'radius'){
var conversion = {
server_ip: "col2",
server_port: "col3",
server_acct: "col4",
server_passw: "col5",
server_passw_retype: "col6"
}
}
if(editServerName == 'ldap'){
var conversion = {
server_ip: "col2",
base_dn: "col3",
admin_dn: "col4",
server_port: "col5",
key_attr: "col6",
filter: "col7",
admin_passwd: "col8",
admin_passwd_retype: "col9"
}
}
var valid  = true;
var result = [];
var $inputs = $('#edit_dialog tr:visible input:text, #edit_dialog tr:visible input:password');
$.each($inputs, function() {
var node_name = $.trim($(this).attr("class").replace(/text-input/i, ""));
value = $(this).val();
if (valid) {
if (node_name == "server_ip") {
value = $.trim(value);
var errors = $.validation.isValid(value, {ip: {}} );
if (errors.length > 0 ) {
$(this).markAsErrorElement();
$.errorPopup.showValidError(errors);
valid = false;
};
} else if (node_name == "server_port") {
var errors = $.validation.isValid(value, {betweenEqually: {args: [ 1, 65535 ], message: "Auth port must be between {1} and {2}"}} );
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.showValidError(errors);
valid = false;
}
} else if (node_name == "server_acct") {
var errors = $.validation.isValid(value, {betweenEqually: {args: [ 1, 65535 ], message: "Acct port must be between {1} and {2}"}} );
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.showValidError(errors);
valid = false;
}
} else if (node_name == "server_passw") {
var errors = $.validation.isValid(value, {name: {args: [ 1, 64 ], message: "Please, specify shared key ({1}-{2} chars long)"}} );
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.showValidError(errors);
valid = false;
}
}
else if (node_name == "server_passw_retype") {
var errors = $.validation.isValid(value, {name: {args: [ 1, 64 ], message: "Please, specify retype key ({1}-{2} chars long)"}} );
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.showValidError(errors);
valid = false;
}
}
else if (node_name == "base_dn"){
value = $.trim(value);
var errors = $.validation.authentication_ldap(value);
if ( valid && (value.length < 1)) {
$(this).markAsErrorElement();
$.errorPopup.show("Base Distinguished name must be set", this);
valid = false;
}
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.show(errors);
valid = false;
}
}
else if (node_name == "admin_dn"){
value = $.trim(value);
var errors = $.validation.authentication_ldap(value);
if ( valid && (value.length < 1)) {
$(this).markAsErrorElement();
$.errorPopup.show("Admin Distinguished name must be set", this);
valid = false;
}
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.show(errors);
valid = false;
}
}
else if (node_name == "admin_passwd") {
value = $.trim(value);
var errors = $.validation.authentication_ldap(value);
if (valid && (value.length < 1 || value.length > 64)) {
$(this).markAsErrorElement();
$.errorPopup.show("Please, specify Admin password (1-64 chars long)", this);
valid = false;
}
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.show(errors);
valid = false;
}
}
else if (node_name == "admin_passwd_retype") {
var errors = $.validation.isValid(value, {name: {args: [ 1, 64 ], message: "Please, specify shared key ({1}-{2} chars long)"}} );
if (errors.length > 0) {
$(this).markAsErrorElement();
$.errorPopup.showValidError(errors);
valid = false;
}
};
};
result[conversion[node_name]] = $(this).val();
});
if (valid && result[conversion["server_passw"]] != result[conversion["server_passw_retype"]]) {
$('#edit_dialog .server_passw_retype').markAsErrorElement();
$.errorPopup.show("Shared key and Retype key do not match");
valid = false;
}
if (valid && result[conversion["admin_passwd"]] != result[conversion["admin_passwd_retype"]]){
$('#edit_dialog .admin_passwd_retype').markAsErrorElement();
$.errorPopup.show("Admin password and retype do not match", this);
valid = false;
}
if (!valid) {
return;
}
delete result['sharedkey_retype'];
self.serversList.tablePlugin('setDataSelected', result);
$.fn.unMarkAllErrorElements();
self.editDialog.hide();
self.buttonEdit[0].button.setState("active");
}
this.editCancel = function () {
self.editDialog.hide();
$.fn.unMarkAllErrorElements();
self.buttonEdit[0].button.setState("active");
}
this._construct();
}
function Page_User_Instruction() {
var flag_init = false;
var self = this;
this._construct = function() {
}
this.reset = function () {
clearDialogValues($('#user_instruction'));
$('#user_instr_text').val("");
$("#user_instr_checkbox").check();
$('.switchable_user_instr').show();
}
this.show = function(isGoBack) {
if (!isGoBack) {
this.reset();
}
if (!flag_init) {
this.init();
flag_init = true;
}
}
this.hide = function (isGoBack) {
if (!isGoBack) {
return this.checkIp();
} else {
return true;
}
}
this.init = function () {
$("#user_instr_button").button({});
$("#user_instr_checkbox").click(function() {
if (this.checked) {
$('.switchable_user_instr').show();
} else {
$.errorPopup.hide();
$('.switchable_user_instr').hide();
}
});
$("#user_instr_button")[0].button.addHandler('generate', 'active', this.generateAndSave);
$('#user_instr_text').clickMadeChange();
$('#user_instr_text').maxlength( {maxCharacters: 256, status: false} );
}
this.generateAndSave = function() {
if (!self.checkIp()) return;
var strFunc = "pdfCallback";
document.generateForm.elements["callback"].value = strFunc;
document.generateForm.submit();
}
this.checkIp = function () {
$.errorPopup.hide();
var ip = $("#user_instr_ip");
if ($("#user_instr_checkbox")[0].checked && ip.val() == "") {
$.errorPopup.show("IP address or hostname must be entered");
ip.markAsErrorElement();
return false;
}
return true;
}
pdfCallback = function(strFile) {
window.open(strFile);
}
this._construct();
}
function Page_Mesh_Profiles() {
var flag_init = false;
var active_contaner=1;
var new_cluster=false;
var cluster_profile_list;
var self = this;
var assigned_cluster_profile_node = 'Mesh Cluster profile';
this.clusterLocalData = function (){
var data;
this.init = function () {
data = {};
data['new_profile'] = [];
data['profile'] = [];
data['cluster_name'] = [];
data['backhaul'] = [];
data['encryption'] = [];
data['wpa_key'] = [];
data['wpa_key_type'] = [];
}
function encryptionChange() {
var encryVal = $('#encryption-p7').val();
if(encryVal == 'opensystem') {
$('#input-wpa-key-auto').attr('disabled', 'true');
$('#input-wpa-key-auto_retype').attr('disabled', 'true');
$('#wpa-key-auto').attr('disabled', 'true');
$('#wpa-key-manual').attr('disabled', 'true');
} else  if(encryVal == 'wpa2-psk-aes') {
$('#wpa-key-auto').removeAttr('disabled');
$('#input-wpa-key-auto').removeAttr('disabled');
$('#input-wpa-key-auto_retype').removeAttr('disabled');
$('#wpa-key-manual').removeAttr('disabled');
}
}
this.setFormInit = function (profile_name) {
if (typeof(profile_name)=='undefined') profile_name = $('#cluster-profile').val();
var searchOptions = "getClusterProfileData=" + profile_name;
var cmd = "show ap mesh-cluster-profile " + profile_name;
var xml_f = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var toSelect = [ 1 ];
var xml_data = $.fn.ParseXmlFile(xml_f,{toSelect : toSelect});
$('#cluster-name').val('');
$('#input-wpa-key-auto').val('');
$('#input-wpa-key-auto_retype').val('');
data['wpa_key'] = "";
data['wpa_key_type'] = "";
data['profile'] = profile_name;
data['cluster_name'] = xml_data[0][0];
data['backhaul'] = xml_data[1][0];
data['encryption'] = xml_data[2][0];
$('#encryption-p7').change(encryptionChange);
if (xml_data[3][0].length==64)  {
data['wpa_key'] = xml_data[3][0];
data['wpa_key_type'] = 'hex';
} else {
if (xml_data[4][0]!='N/A') data['wpa_key'] = xml_data[4][0];
data['wpa_key_type'] = 'passphrase';
}
}
this.setForm = function (profile_name,update_reference) {
if (typeof(profile_name)=='undefined') profile_name = $('#cluster-profile').val();
var searchOptions = "getClusterProfileData=" + profile_name;
if (typeof(data['profile'])!='undefined') $('#cluster-profile').val(data['profile']);
$('#cluster-name').val(data['cluster_name']);
$('#band-p7').val(data['backhaul']);
$('#encryption-p7').val(data['encryption']);
$('#input-wpa-key-auto').val(data['wpa_key']);
$('#input-wpa-key-auto_retype').val(data['wpa_key']);
if (data['wpa_key_type']=='hex') {
$('#wpa-key-manual').check();
active_contaner=2;
} else {
$('#wpa-key-auto').check();
active_contaner=1;
}
if (typeof(update_reference)=='undefined') {
var cmd = "show references ap mesh-cluster-profile " + profile_name;
var xml_file = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var xml_data_reference = $.fn.ParseXmlFile(xml_file,{fileType: 'reference'});
self.setReferenceGroups ('#cluster', xml_data_reference);
}
encryptionChange();
}
this.storeData = function () {
data['profile'] = $('#cluster-profile').val();
data['new_profile'] = $('#new-cluster-profile').val();
data['cluster_name'] = $('#cluster-name').val();
data['backhaul'] = $('#band-p7').val();
data['encryption'] = $('#encryption-p7').val();
data['wpa_key'] = $('#input-wpa-key-auto').val();
if (active_contaner==1)
data['wpa_key_type'] = 'passphrase';
else
data['wpa_key_type'] = 'hex';
}
this.getData = function () {
return data;
}
this.setData = function (newData) {
data = jQuery.extend(data, newData);
}
}
this.showOtherApGroups = function (obj) {
current_id = $(obj).attr("id");
if (current_id=='radio-blue') {
$('#cluster-profile-group-list').hide();
$('#radio-profile-group-list').show();
} else if (current_id=='cluster-blue') {
$('#radio-profile-group-list').hide();
$('#cluster-profile-group-list').show();
}
var element = "#popup-other-group";
var content_height = $(element).height();
var content_wrapper_height = $('#content-wrapper').height();
if (content_wrapper_height > 400) content_wrapper_height=400;
var y = (content_wrapper_height - (content_height/2));
$(element).css("top", y + 'px');
$(element).show();
}
this.hideOtherApGroups = function() {
$("#popup-other-group").hide();
}
var existingClusterProfile = new this.clusterLocalData();
var newClusterProfile = new this.clusterLocalData();
this._construct = function() {
}
this.reset = function() {
active_contaner=1;
this.bmp1_1();
meshProfSelectTab(1);
$('#wpa-key-span').text('8-64 characters');
$('#new-cluster-profile').val('');
$('#new-radio-profile').val('');
$('#private-vlan').val('');
}
this.show = function(isGoBack) {
if (!isGoBack) {
this.reset();
this.init();
storage.setAllAp('Mesh Point', 'mesh_role');
var toSelect =  [ 'name', 'model', 'mesh_role' ];
$.tableManager.init($('#table_mesh_portal'), storage.getRows(toSelect), $('#contaner_table_mesh_portal'));
$('#table_mesh_portal').editableTable ( { shiftKey: true, ctrlKey: true} );
}
if (active_contaner==1) $('#wpa-key-auto').check();
else if (active_contaner==2) $('#wpa-key-manual').check();
$('#portal-warning').hide();
$('#mesh_portals').setFocus();
}
this.init = function () {
$('#wpa-key-auto').unbind('click').bind('click',
function () {
active_contaner=1;
$('#wpa-key-span').text('8-64 characters');
$('#wpa-key-span_retype').text('8-64 characters');
$('#input-wpa-key-auto').unMarkErrorElement();
} ).clickMadeChange();
$('#wpa-key-manual').unbind('click').bind('click',
function () {
active_contaner=2;
$('#wpa-key-span').text('64 hex digits');
$('#wpa-key-span_retype').text('64 hex digits');
$('#input-wpa-key-auto').unMarkErrorElement();
} ).clickMadeChange();
$('#bmp1-1').unbind('click').bind('click',function () { self.bmp1_1(); $.fn.unMarkAllErrorElements(); } ).clickMadeChange();
$('#bmp2-1').unbind('click').bind('click',function () { self.bmp2_1(); $.fn.unMarkAllErrorElements(); } ).clickMadeChange();
var searchOptions = "getClusterProfiles";
var cmd = "show profile-list ap mesh-cluster-profile";
xml_f = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var toSelect = [ 0 ];
cluster_profile_list = $.fn.ParseXmlFile(xml_f,{toSelect : toSelect});
$('#cluster-profile').appendList(cluster_profile_list,{},true);
$('#cluster-profile').val('default');
$('#cluster-profile').unbind('change').bind('change',function () {
self.refreshClusterProfileData ();
} );
existingClusterProfile.init();
newClusterProfile.init();
existingClusterProfile.setFormInit('default');
existingClusterProfile.setForm();
newClusterProfile.setData(existingClusterProfile.getData());
if (page.getMenuBranch() == 'mesh_remote') {
dataModel.buidSelect('remote_mesh_role', 'select.select-mesh-portals');
$('#contaner_vlan_remote_mesh_portal').show();
} else {
dataModel.buidSelect('mesh_role', 'select.select-mesh-portals');
$('#contaner_vlan_remote_mesh_portal').hide();
}
$('#table_mesh_portal').unbind('click',function() {$('#portal-warning').hide();}).bind('click', function() {$('#portal-warning').hide();});
}
this.refreshClusterProfileData = function () {
if (!new_cluster) {
existingClusterProfile.setFormInit();
existingClusterProfile.setForm();
} else if (new_cluster) {
newClusterProfile.setFormInit();
newClusterProfile.setForm({},'no');
}
}
this.bmp1_1 = function () {
if (new_cluster) {
newClusterProfile.storeData();
existingClusterProfile.setForm({},'no');
$('a#bmp1-1').addClass('button-mesh-prof-click');
$('a#bmp2-1').removeClass('button-mesh-prof-click');
$('#cluster-profile-td').width(97);
$('.meshNew').hide();
$('#cluster-profile-span').text('Profile:');
$('.meshExisting').show();
new_cluster = false;
}
}
this.bmp2_1 = function () {
if (!new_cluster) {
existingClusterProfile.storeData();
newClusterProfile.setForm({},'no');
$('a#bmp1-1').removeClass('button-mesh-prof-click');
$('a#bmp2-1').addClass('button-mesh-prof-click');
$('#cluster-profile-td').width(150);
$('.meshExisting').hide();
$('#cluster-profile-span').text('Copy settings from:');
$('.meshNew').show();
$('#new-cluster-profile')[0].focus();
new_cluster = true;
}
}
this.setReferenceGroups = function (id, data) {
var spanId = id+'-note';
if (data.length > 0) {
$(spanId+'1').text('This profile is also assigned to ');
if (data.length == 1) {
$(spanId+'2').text(data[0][0]).removeClass('underline');
$(id+"-blue").unbind();
} else {
var listId =id+'-profile-group-list';
$(listId).appendList(data,{tag: 'li'},true);
$(spanId+'2').addClass('underline').text(data.length + ' other AP Groups');
$(id+"-blue").unbind().hover(function (){ self.showOtherApGroups(this); },function(){ self.hideOtherApGroups(); });
$("#popup-other-group").unbind().hover(function (){ self.showOtherApGroups(); },function(){ self.hideOtherApGroups(); });
}
} else {
$(spanId+'1').text('This profile is not currently assigned to any other AP Groups');
$(spanId+'2').text('');
}
}
this.hide = function(isGoBack) {
var isError = false;
if (!isGoBack) {
var is_visible_tab_1 = $('#mesh-portals').is(':visible');
var cluster_name = $('#cluster-name').val();
var errors = $.validation.isValid(cluster_name, {name: {args: [1, 32], message: "Enter correct Cluster Name (Max 32 chars long)"}, spaces: {}});
if (errors.length > 0) {
if (is_visible_tab_1) meshProfSelectTab(2);
$('#cluster-name').markAsErrorElement();
$.errorPopup.showValidError(errors);
isError = true;
}
var encryVal = $('#encryption-p7').val();
if(encryVal == 'wpa2-psk-aes') {
var keyVal = $('#input-wpa-key-auto').val();
var keyRetypeVal = $('#input-wpa-key-auto_retype').val();
if($.trim(keyVal).length == 0) {
$('#input-wpa-key-auto').markAsErrorElement();
$.errorPopup.show('Enter correct WPA Passphrase');
isError = true;
}
if($.trim(keyRetypeVal).length == 0 && !isError) {
$('#input-wpa-key-auto_retype').markAsErrorElement();
$.errorPopup.show('Enter correct WPA Passphrase');
isError = true;
}
if(keyVal != keyRetypeVal && !isError) {
$('#input-wpa-key-auto').markAsErrorElement();
$.errorPopup.show('The WPA passphrase do not match');
isError = true;
}
}
if (active_contaner==1 && !isError) {
var wpa_key_auto = $('#input-wpa-key-auto').val();
if (typeof(wpa_key_auto) != 'undefined' && wpa_key_auto.length > 0) {
var errors = $.validation.isValid(wpa_key_auto, {name: {args: [8, 64], message: "Enter correct WPA Passphrase"}, spaces: {}});
if (errors.length > 0) {
if (is_visible_tab_1) meshProfSelectTab(2);
$('#input-wpa-key-auto').markAsErrorElement();
$.errorPopup.showValidError(errors);
isError = true;
}
}
} else if (active_contaner==2 && !isError) {
var wpa_key_manual = $('#input-wpa-key-auto').val();
var re_wpa_key_manual = wpa_key_manual.match(/[A-Fa-f0-9]{64}/i);
if (typeof(wpa_key_manual) != 'undefined' && wpa_key_manual.length > 0)
if (wpa_key_manual!=re_wpa_key_manual) {
if (is_visible_tab_1) meshProfSelectTab(2);
$('#input-wpa-key-auto').markAsErrorElement();
$.errorPopup.show('Enter correct WPA Hex Key');
isError = true;
}
}
if (new_cluster && !isError) {
var cluster_profile = $('#new-cluster-profile').val();
var errors = $.validation.isValid(cluster_profile, {name: {args: [1, 32], message: "Enter correct New Cluster Profile Name (Max 32 chars long)"}, spaces: {}});
if (errors.length > 0) {
if (is_visible_tab_1) meshProfSelectTab(2);
$('#new-cluster-profile').markAsErrorElement();
$.errorPopup.showValidError(errors);
isError = true;
} else {
for (var i=0; i<cluster_profile_list.length; i++)
if (cluster_profile==cluster_profile_list[i]) {
if (is_visible_tab_1) meshProfSelectTab(2);
$('#new-cluster-profile').markAsErrorElement();
$.errorPopup.show('Profile name "'+cluster_profile+'" already exists!');
isError = true;
}
}
} else if (!isError) var cluster_profile = $('#cluster-profile').val();
if (page.getMenuBranch() == 'mesh_remote') {
var vlan = $('#private-vlan').val();
var errors = $.validation.isValid(vlan, {between: {args: [ 0,4095 ], message: "Enter correct VLAN (between 1-4094)"}, spaces: {}} );
if (errors.length > 0) {
if (!is_visible_tab_1) meshProfSelectTab(1);
$('#private-vlan').markAsErrorElement();
$.errorPopup.showValidError(errors);
isError = true;
} else storage.setMesh('vlan', vlan);
}
var portal_count = 0;
var point_count = 0 ;
if (!isError) {
var APs = $.tableManager.getData($('#table_mesh_portal'), {check_only_changed_tr: false});
for (var i = 0; i < APs.length; i++) {
var mesh_role_value = APs[i]['data'][2].toLowerCase();
if ( mesh_role_value  == 'mesh portal' || mesh_role_value  == 'remote mesh portal') portal_count++;
else if (mesh_role_value  == 'mesh point') point_count++;
}
if (portal_count == 0 && !$('#portal-warning').is(':visible')) {
if (!is_visible_tab_1) meshProfSelectTab(1);
$('#portal-warning').fadeIn('normal');
isError = true;
} else {
storage.setRows(APs, [null, null,'mesh_role']);
$.fn.unMarkAllErrorElements();
$(EDITE_ELEMENT).hide();
}
}
if (!isError) {
storage.setMesh('new_cluster_profile', new_cluster);
storage.setMesh('cluster_profile', cluster_profile);
storage.setMesh('cluster_name', cluster_name);
storage.setMesh('backhaul_via', $('#band-p7').val());
storage.setMesh('encryption', $('#encryption-p7').val());
storage.setMesh('passphrase', wpa_key_auto);
storage.setMesh('hex_key', wpa_key_manual);
}
var little_text = 'Cluster: ' + cluster_profile+"<br/>";
little_text+= 'Portals: ' + portal_count;
page.setMenuTextLittle(little_text);
}
if (!isError) {
$.fn.unMarkAllErrorElements();
}
return !isError;
}
this._construct();
}
function Page_Credentials() {
var flag_init = false;
var temp_ikepsk ='';
var active_contaner1 = 1;
var active_contaner2 = 1;
var mrap_models_count;
var exist_usernames = [];
var self = this;
var ikepsk;
this._construct = function() {
}
this.reset = function() {
active_contaner1 = 1;
active_contaner2 = 1;
$('#presharedRadio').unbind('click').clickMadeChange();;
$('#certificateRadio').unbind('click').clickMadeChange();;
$('.remote-credentials-1').unbind('click');
$('.remote-credentials-2').unbind('click');
$('#remote-credentials-common').find('input[@type=text]').val('');
$('#remote-credentials-common').find('input[@type=password]').val('');
$('#usb_devicetype').val($('#usb_devicetype').find('option:first').val())
$('#ike1').unbind('click').clickMadeChange();
$('#ike2').unbind('click').clickMadeChange();
$('#ikepsk-p8').unbind('keypress').keypress( function() {$.errorPopup.hide(); } );
$('#cred-assign1').unbind('click').clickMadeChange();
$('#cred-assign2').unbind('click').clickMadeChange();
$('#EditExistingConfIKE').unbind('click');
$('#ExistingConfIKE').unbind('click');
$('.existing-ikeps-radio').unbind('click');
remoteCredentialsTab(1);
setIKAKey("exist");
$(".credentialsUnique").hide();
$(".credentialsShared").show();
$('#certificateRadio').check();
$('#remote-credentials-1 .credentials_full').hide();
$('#intDatabase-p8').check();
$('#intDatabase1-p8').check();
}
this.show = function(isGoBack) {
if (!isGoBack) {
var models = storage.getRows(['model']);
mrap_models_count = 0;
for (var i=0; i<models.length; i++)
for (var j=0; j<MRAP_MODELS.length; j++)
if (models[i]==MRAP_MODELS[j]) mrap_models_count++;
$('#ap_num1_p8').text(mrap_models_count);
this.reset();
this.init();
}
$('#ike'+active_contaner1).check();
$('#cred-assign'+active_contaner2).check();
if ($('#ike2').attr("checked")) $('#remote-credentials-1').setFocus('password');
else $('#remote-credentials-1').setFocus();
}
this.hide = function (isGoBack) {
var isError = false;
var is_visible_tab_1 = $('#remote-credentials-1').is(":visible");
var little_text = '';
if (!isGoBack) {
var certificate_based = false;
if ($('#certificateRadio').attr("checked")) {
certificate_based = true;
little_text = 'Use Certificate method<br/>';
}
if (!certificate_based) {
if ($('#ike2').attr("checked")) {
var ikepsk_new = $('#ikepsk-p8').val();
var ikepsk_confirm = $('#ikepsk-p8-confirm').val();
if (ikepsk_new == ikepsk_confirm) {
var errors = $.validation.isValid(ikepsk_new, {key: {}} );
if (errors.length > 0) {
if (!is_visible_tab_1) remoteCredentialsTab(1);
$('#ikepsk-p8').markAsErrorElement();
$.errorPopup.showValidError(errors);
isError = true;
} else {
storage.set('IKEPSK', ikepsk_new);
storage.set('use_existing', false);
little_text = 'Use Manual Preshared Key<br/>';
}
}
else {
if (!is_visible_tab_1) remoteCredentialsTab(1);
$('#ikepsk-p8-confirm').markAsErrorElement();
$.errorPopup.show('Retype key');
isError = true;
}
}
else if ($('#ike1').attr("checked")){
if (typeof(ikepsk[0])!='undefined') {
storage.set('IKEPSK', ikepsk[temp_ikepsk][0]);
storage.set('hostIP', ikepsk[temp_ikepsk][1]);
storage.set('use_existing', true);
little_text = 'Use Existing Preshared Key<br/>';
} else {
$.errorPopup.show('No global IKE pre-shared key configured');
isError = true;
}
}
if ($('#cred-assign1').attr("checked") && !isError)
{
storage.set('remoteShared', true);
var uname = $('#username-p8').val();
if (uname.length > 0 && $('#intDatabase-p8').attr("checked"))
for (var i=0; i<exist_usernames.length; i++) {
if (uname.toLowerCase() == exist_usernames[i].toString().toLowerCase()) {
if (!is_visible_tab_1) remoteCredentialsTab(1);
$('#username-p8').markAsErrorElement();
$.errorPopup.show('User "'+uname + '" already exists, please choose another name');
isError = true;
}
}
var errors = $.validation.isValid(uname, {name: {args: [1, 64], message: "Enter valid Name"}, spaces: {}});
if (errors.length > 0) {
if (!is_visible_tab_1) remoteCredentialsTab(1);
$('#username-p8').markAsErrorElement();
$.errorPopup.showValidError(errors);
isError = true;
} else {
storage.setAllAp(uname, 'remoteUsername');
little_text+='Shared User Credentials';
}
if (!isError){
var passwd = $('#password-p8').val();
var passwd_confirm = $('#password-p8-confirm').val();
if (passwd == passwd_confirm) {
var errors = $.validation.isValid(passwd, {name: {args: [6, 64], message: "Enter valid Password"}});
if (errors.length > 0) {
if (!is_visible_tab_1) remoteCredentialsTab(1);
$('#password-p8').markAsErrorElement();
$.errorPopup.showValidError(errors);
isError = true;
} else {
storage.setAllAp(passwd, 'remotePassword');
}
} else {
if (!is_visible_tab_1) remoteCredentialsTab(1);
$('#password-p8-confirm').markAsErrorElement();
$.errorPopup.show('Retype Password');
isError = true;
}
}
if ($('#intDatabase-p8').attr("checked"))
storage.set('intDB', true);
else
storage.set('intDB', false);
}
else {
var APs = $.tableManager.getData($('#unique-each-ap-scroll-p8'), {check_only_changed_tr: false});
for (var i = 0; i < APs.length; i++) {
if ((typeof(APs[i]['data'][2]) != 'undefined') && (APs[i]['data'][2].length > 0) && $('#intDatabase1-p8').attr("checked"))
for (var j=0; j<exist_usernames.length; j++) {
if (APs[i]['data'][2].toLowerCase() == exist_usernames[j].toString().toLowerCase()) {
if (!is_visible_tab_1) remoteCredentialsTab(1);
$.errorPopup.show('User "'+APs[i]['data'][2] + '" already exists, please choose another name');
isError = true;
break;
}
}
if ((!isError) && (typeof(APs[i]['data'][2]) == 'undefined' || APs[i]['data'][2].length < 1 || APs[i]['data'][2].length > 64)) {
if (!is_visible_tab_1) remoteCredentialsTab(1);
$.errorPopup.show('Fill Names for all APs');
isError = true;
break;
}
if ((!isError) && (typeof(APs[i]['data'][3]) == 'undefined' || APs[i]['data'][3].length < 6 || APs[i]['data'][3].length > 64)) {
if (!is_visible_tab_1) remoteCredentialsTab(1);
$.errorPopup.show('Fill Passwords for all APs');
isError = true;
break;
}
}
if (!isError) {
storage.setRows(APs, toSelectUnique);
storage.set('remoteShared', false);
little_text+='Unique User Credentials';
}
if ($('#intDatabase1-p8').attr("checked"))
storage.set('intDB', true);
else
storage.set('intDB', false);
}
}
storage.set('certificate_based', certificate_based);
if (!isError && (mrap_models_count>0)) {
var initString = $('#usb_initstring').val();
var errors = $.validation.isValid(initString, {maxTextLength: {args: [ 256 ], message: "Initialization string should be max 256 chars long"}, spaces: {}} );
if (errors.length > 0) {
if (is_visible_tab_1) remoteCredentialsTab(2);
$('#usb_initstring').markAsErrorElement();
$.errorPopup.showValidError(errors);
isError = true;
}
var dialString = $('#usb_dialstring').val();
var errors = $.validation.isValid(dialString, {maxTextLength: {args: [ 256 ], message: "Dial string should be max 256 chars long"}, spaces: {}} );
if (errors.length > 0) {
if (is_visible_tab_1) remoteCredentialsTab(2);
$('#usb_dialstring').markAsErrorElement();
$.errorPopup.showValidError(errors);
isError = true;
}
var device_id = $('#usb_devidentifier').val();
if (device_id.length>0) {
var re_device_id = device_id.match(/[A-Fa-f0-9]{8}/i);
if (device_id != re_device_id) {
if (is_visible_tab_1) remoteCredentialsTab(2);
$('#usb_devidentifier').markAsErrorElement();
$.errorPopup.show('Enter correct Device ID');
isError = true;
}
}
var uname = $('#usb_username').val();
if (uname.length > 0) {
var errors = $.validation.isValid(uname, {key: {message: "Enter valid PPP Name"}, spaces: {}} );
if (errors.length > 0) {
if (is_visible_tab_1) remoteCredentialsTab(2);
$('#usb_username').markAsErrorElement();
$.errorPopup.showValidError(errors);
isError = true;
}
}
var passwd = $('#usb_passwd').val();
if (passwd.length > 0 && !isError) {
if (uname.length > 0) {
var passwd_confirm = $('#usb_passwd_confirm').val();
if (passwd == passwd_confirm) {
var errors = $.validation.isValid(passwd, {key: {message: "Enter valid PPP Password"}} );
if (errors.length > 0) {
if (is_visible_tab_1) remoteCredentialsTab(2);
$('#usb_passwd').markAsErrorElement();
$.errorPopup.showValidError(errors);
isError = true;
}
} else {
if (is_visible_tab_1) remoteCredentialsTab(2);
$('#usb_passwd_confirm').markAsErrorElement();
$.errorPopup.show('Retype PPP Password');
isError = true;
}
} else {
if (is_visible_tab_1) remoteCredentialsTab(2);
$('#usb_username').markAsErrorElement();
$.errorPopup.show('Enter Username first');
isError = true;
}
}
if (!isError) {
storage.set('wirelessBackhaul', true);
storage.setAllAp(initString, 'usb_initstring');
storage.setAllAp(dialString, 'usb_dialstring');
storage.setAllAp($('#usb_devicetype').val(), 'usb_devicetype');
storage.setAllAp($('#usb_devidentifier').val(), 'usb_devidentifier');
storage.setAllAp(uname, 'usb_username');
storage.setAllAp(passwd, 'usb_passwd');
}
}
page.setMenuTextLittle(little_text);
}
if (!isError) {
$.fn.unMarkAllErrorElements();
}
return !isError;
}
this.init = function () {
$('#ike1').removeAttr('disabled');
this.initikepsk();
this.showUnique();
exist_usernames = this.loadUsersData();
$('.remote-credentials-1').bind('click',function () {
remoteCredentialsTab(1);
if ($('#ike2').attr("checked")) $('#remote-credentials-1').setFocus('password');
else $('#remote-credentials-1').setFocus();
});
if (mrap_models_count>0) $('.remote-credentials-2').removeClass('remote-credentials-2-disabled').bind('click',function () {remoteCredentialsTab(2); $('#remote-credentials-2').setFocus();} );
else $('.remote-credentials-2').addClass('remote-credentials-2-disabled');
$('#ike1').bind('click',function () {
setIKAKey("exist");
active_contaner1 = 1;
$('#ikepsk-p8').unMarkErrorElement();
$('#ikepsk-p8-confirm').unMarkErrorElement();
} );
$('#ike2').bind('click',function () {setIKAKey("enter"); active_contaner1 = 2; $('#remote-credentials-1').setFocus('password'); $.errorPopup.hide();} );
$('#cred-assign1').bind('click',function () {$(".credentialsUnique").hide(); $(".credentialsShared").show(); active_contaner2 = 1; $('#remote-credentials-1').setFocus();} );
$('#cred-assign2').bind('click',function () {
$(".credentialsShared").hide();
$(".credentialsUnique").show();
active_contaner2 = 2;
$('#username-p8').unMarkErrorElement();
$('#password-p8').unMarkErrorElement();
$('#password-p8-confirm').unMarkErrorElement();
} );
$('#presharedRadio').click( function() {
$('#remote-credentials-1 .credentials_full').show();
});
$('#certificateRadio').click( function() {
$('#remote-credentials-1 .credentials_full').hide();
});
if (typeof(ikepsk)!='undefined') {
if (ikepsk.length > 1) self.showIkepskTable();
else self.hideIkepskTable();
}
}
this.loadUsersData = function() {
var xml_local_userdb = "local_userdb.xml";
var searchOptions = "getUsernames";
var cmd = "show local-userdb";
xml_f = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var toSelect = [ 0 ];
var xml_data = $.fn.ParseXmlFile(xml_f,{toSelect : toSelect, include_first_field: true});
return xml_data;
}
this.showUnique = function() {
toSelectUnique = [ 'name', 'model', 'uname-p8', 'passwd-p8' ];
$table = $('#unique-each-ap-scroll-p8');
$.tableManager.init($table, storage.getRows(toSelectUnique),  $('.unique-each-ap'));
$table.editableTable ();
}
this.convertNetMask = function(ikepsk, row) {
for (var i=0; i<ikepsk.length;i++) {
switch (ikepsk[i][row]) {
case '8':
ikepsk[i][row]='255.0.0.0';
break;
case '16':
ikepsk[i][row]='255.255.0.0';
break;
case '24':
ikepsk[i][row]='255.255.255.0';
break;
case '32':
ikepsk[i][row]='255.255.255.255';
break;
}
}
return ikepsk;
}
this.showIkepsk = function (row) {
if (typeof(ikepsk[row])=='undefined') {
$.errorPopup.show('No global IKE pre-shared key configured');
$('.key-p8').text('');
$('.ip-p8').text('');
$('.netmask-p8').text('');
$('#ike1').attr("disabled","true");
active_contaner1 = 2;
setIKAKey("enter");
} else {
var asterisk = '';
for (var j=0; j<ikepsk[row][0].length; j++) asterisk+='*';
$('.key-p8').text(asterisk);
$('.ip-p8').text(ikepsk[row][1]);
$('.netmask-p8').text(ikepsk[row][2]);
temp_ikepsk = row;
}
}
this.showIkepskTable = function () {
$('#ExistingConfIKE').hide();
$('#EditExistingConfIKE').show();
}
this.hideIkepskTable = function () {
$('#EditExistingConfIKE').hide();
$('#ExistingConfIKE').show();
}
this.initikepsk = function () {
var xml_existing_ikepsk = "ikepsk.xml";
var query = "ExistingConfig";
var searchOptions = "existing_config="+query;
var cmd = "show crypto isakmp key";
xml_f = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var toSelect = [ 2, 0, 1 ];
ikepsk = $.fn.ParseXmlFile(xml_f,{toSelect : toSelect, fileType: 'existing_ikepsk'});
ikepsk = this.convertNetMask(ikepsk,2);
this.showIkepsk(0);
if (typeof(ikepsk[0])!='undefined' && ikepsk.length > 1) {
$.tableManager.init($('#ike-p8'), ikepsk, $('#table-editIKEkey'), {reset: false});
$('#ike-p8').find('.existing-ikeps-radio:eq(1) input').check();
$('#ike-p8').bind('click', function (e) {
var $target = $(e.target);
if ($target.is("input")) $target.check();
else $target.parent('tr').find("input[@type='radio']").check();
var radio = $('#ike-p8').find('.existing-ikeps-radio');
$.each(radio, function(i) {
if ($(this).find('input').attr('checked')) {
self.showIkepsk(i-1);
return;
}
})
});
}
}
this._construct();
}
function Page_Finish_Rap() {
var self = this;
this._construct = function() {
}
this.reset = function() {
}
this.show = function() {
this.init();
}
this.hide = function (isGoBack) {
if (!isGoBack) {
dataModel.initDataModel(storage.getStorage());
apCommandBuilder.init();
apCommandBuilder.send();
}
return true;
}
this.init = function () {
this.finish = $('#raps_finish_table');
var cellsOptions = [
{
type: 'simple',
name: 'mac_address'
},
{
type: 'simple',
name: 'user_name',
ellipsis: 16
},
{
type: 'simple',
name: 'description',
ellipsis: 43
},
{
type: 'simple',
name: 'ap_name',
ellipsis: 24
}
];
this.finish.tablePlugin( {
useSelection: false
});
this.finish.tablePlugin('setCellsOptions', cellsOptions);
var toSelect = ['whiteList_mac', 'whiteList_name', 'whiteList_description', 'whiteList_ap_name'];
var raps = storage.getRows(toSelect);
var group = storage.get('forAllGroup') ? storage.getRows(['ap_group'])[0][0] : "Misc";
$('.rap_groupname_finish').text(group);
this.finish.tablePlugin('deleteRowAll');
this.finish.tablePlugin('addRows', raps);
}
this._construct ();
}
function Page_Finish_Ready() {
var self = this;
this._construct = function() {
$('#print-settings').bind('click', function () {
$.require('/jscripts/wizard/apwizard_print_template.js');
apwizard_printPage() ;
})
}
this.reset = function() {
}
this.show = function() {
this.init();
}
this.hide = function (isGoBack) {
if (!isGoBack) {
dataModel.initDataModel(storage.getStorage());
apCommandBuilder.init();
apCommandBuilder.send();
}
return true;
}
this.init = function () {
var toSelect = [ 'name', 'model', 'ap_group' ];
var menu_branch = page.getMenuBranch();
if ( menu_branch == 'mesh' || menu_branch == 'mesh_remote') {
$('#contaner_table_finish_ready td.c5').show();
$('#table_finish_ready td.sc4').show();
toSelect.push('mesh_role');
} else {
$('#contaner_table_finish_ready td.c5').hide();
$('#table_finish_ready td.sc4').hide();
}
$table = $('#table_finish_ready');
var table_data = storage.getRows(toSelect);
$.tableManager.init($table, table_data, $('#contaner_table_finish_ready'), {reset: false});
$('#finish_num_title').showNumberAPs(table_data.length);
}
this._construct ();
}
function ApwizardPage() {
var panel;
var xml_file;
var xml_help;
var current_page;
var current_menu_num;
var menu_branch;
var elements_contaner;
var last_active_menu ;
var storage_hash;
var companyData;
var button_cancel;
var button_next;
var button_back;
var button_finish;
var setting  = {
xmlFile               : '/wizard_xml/apwizardpages.xml',
xml_help             : 'apwizard_help.xml',
default_menu_path     : 'lan',
id_headerTitle       : "c-header-title",
id_headerText        : "c-header-text",
id_helpText          : "help-content",
id_menu              : "menu",
id_panel             : 'c-panel',
id_elements_contaner : 'pclist',
menu_item            : 'menu-item',
menu_active_class    : 'menu-item-active',
disabled_menu_item   : 'disabled_menu_item',
menu_skip             : 'menu-skip',
menu_text_little     : 'span.menu-text-little',
menu_completed_class : 'menu-item-completed',
workflow_tab         : 'tab1',
button_cancel        : "#c-footer a.cancel",
button_next          : "#c-footer a.next",
button_back          : "#c-footer a.back",
button_finish         : "#c-footer a.finish",
markActiveTable_class : 'tableIsSelected'
}
this._construct = function() {
current_page = 0;
storage_hash = [];
panel = E(setting.id_panel);
elements_contaner = E(setting.id_elements_contaner);
this.initButtons();
this.receiveXML();
xml_help = $.fn.LoadXmlFile( {xmlUrl: XML_PATH + setting.xml_help} );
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
var branch = $('branch[@id=' + menu_branch + ']', xml_file);
var tasks = $('tasks task', xml_file);
var bracnhesTasks = $('item task', branch);
var activeTask = [];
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
button_cancel.bind(EVENT_CHECK_TABLE_CLICK, function(){
$('#exit_popup').show();
}).addClass(NOT_CHECK_TABLE_CLASS);
button_next.bind(EVENT_CHECK_TABLE_CLICK, this.openNextPage);
button_back.bind(EVENT_CHECK_TABLE_CLICK,  this.openBackPage).addClass(NOT_CHECK_TABLE_CLASS);
button_finish.bind(EVENT_CHECK_TABLE_CLICK, this.openNextPage).addClass(NOT_CHECK_TABLE_CLASS);
}
this.CancelToClose = function() {
button_cancel.unbind();
button_cancel.attr("href", CLOSE_BUTTON_URL);
button_cancel.addClass("close");
}
this.getCurrentPage = function () {
return current_page;
}
this.openBackPage = function() {
page.openPage(page.getCurrentPage() - 1);
}
this.openNextPage = function() {
page.openPage(page.getCurrentPage() + 1);
}
this.openPage = function(n, isGoBack) {
if (typeof(isGoBack) == 'undefined') {
n < current_page ? isGoBack = true : isGoBack = false;
}
if (!isGoBack && current_menu_num < last_active_menu) {
isGoBack = true;
}
var isError = false;
var childrens_panel = panel.children();
for (var i = 0; i < childrens_panel.length; i++) {
var children = $(childrens_panel[i]);
if (!this.deleteFromWindow(children, isGoBack)) {
isError = true;
break;
};
}
if (isError) return false;
current_page = n;
var branch = $('branch[@id=' + menu_branch + ']', xml_file);
var item = $ ('item:eq(' + n + ')',branch);
var task_id = $('task', item).text();
var page_id = $('page', item).text();
var tasks = $('tasks task', xml_file);
var task_element;
for(var y = 0; y < tasks.length; y++) {
tmp1 = $(tasks[y]);
if (tmp1.attr('id') == task_id) {
current_menu_num = y;
task_element = tmp1;
break;
}
}
if (current_menu_num > last_active_menu || !isGoBack) {
last_active_menu = current_menu_num;
if (current_menu_num > 0) storage_hash[current_menu_num] = $.cloneObj(storage);
if (current_menu_num > 0) {
var current_storage = storage_hash[current_menu_num].getStorage();
}
}
var page = $('page[@id=' + page_id + ']', task_element);
var elements_id = $('elements id', page);
this.setHeaderTitle(page.find('texts header').text());
this.setHeaderText(page.find('texts body').text());
if(page_id == "whitelist")
this.setHelpText($(task_id + "_" + page_id + ' help',xml_help).text() );
else
this.setHelpText($(task_id + ' help',xml_help).text() );
for (var i = 0; i < elements_id.length; i++) {
var id = $(elements_id[i]).text();
var element = E(id);
this.addInWindow (element, false, isGoBack);
}
this.selectMenu(current_menu_num);
this.processButton(current_menu_num, task_id, page_id);
return;
}
this.addInWindow = function (element, target, isGoBack) {
if (!target) {
target = panel;
}
target.append(element);
var page_obj = $(element).data(PAGE_OBJ);
if (page_obj) page_obj.show(isGoBack);
element.show();
}
this.deleteFromWindow = function(element, isGoBack) {
var page_hide_flage = true;
var page_obj = $(element).data(PAGE_OBJ);
if (page_obj && page_obj.hide) {
page_hide_flage = page_obj.hide(isGoBack);
}
if (page_hide_flage) {
element.hide();
elements_contaner.append(element);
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
if (current_menu_num > 0) storage = $.cloneObj( storage_hash[current_menu_num]);
var current_storage = storage.getStorage();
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
if (n == COUNT_MENU_ITEM - 1 ) {
button_next.hide();
button_finish.show();
} else {
button_next.show();
button_finish.hide();
}
if (task_id == 'finish' && page_id == 'default') {
this.unmakeClickableWorkflow();
button_finish.hide();
button_back.hide();
this.CancelToClose();
}
}
makePageHeader = function () {
var title_data = {
aruba:
{
img: '/images/aruba-apwizardlogo.jpg',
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
COUNT_MENU_ITEM = menu_titles.length;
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
this._construct ();
}
function apwizard_localStorage () {
var AUTH_SEVERS = 'authServers';
this.storage = {};
this._construct = function () {
}
this.getStorage = function () {
return this.storage;
}
this.setAuthServers = function(data) {
this.storage[AUTH_SEVERS] = {};
this.storage[AUTH_SEVERS] = data;
}
this.initRows = function (n) {
for (var i=0; i < n; i++) {
this.storage['rows'].push({});
}
}
this.clearRows = function () {
this.storage['rows'] = [];
}
this.init = function() {
this.storage = {};
this.storage['rows'] = [];
this.storage['mesh'] = [];
}
this.setRows  = function (data, elements, check_rowIndex) {
for (var i=0; i < data.length; i++) {
if (typeof(check_rowIndex) == 'undefined' && true) var rowIndex = data[i]['rowIndex'];
else var rowIndex = i;
for (var y=0; y < data[i]['data'].length; y++) {
if (elements[y] == null) continue;
this.storage['rows'][rowIndex][elements[y]] = data[i]['data'][y];
}
}
}
this.setAllAp = function (data, element) {
for (var i=0; i < this.storage['rows'].length; i++) {
this.storage['rows'][i][element] = data;
}
}
this.cloneRowsElement = function (cloned_element, new_element, processingFunction) {
for (var i=0; i < this.storage['rows'].length; i++) {
var old_value = this.storage['rows'][i][cloned_element];
if (processingFunction) {
old_value = processingFunction(old_value);
}
this.storage['rows'][i][new_element] = old_value;
}
}
this.getRows = function (elements) {
var data = [];
for (var i = 0; i < this.storage['rows'].length; i++) {
var element = [];
for (var y = 0; y < elements.length; y++) {
element.push(this.storage['rows'][i][elements[y]])
}
data.push(element);
}
return data;
}
this.getRowNumbById = function(id, _idField) {
var idField = _idField || 'name';
var result = -1
for (var i = 0; i < this.storage['rows'].length; i++) {
if (id == this.storage['rows'][i][idField]) {
result = i;
break;
}
}
return result;
}
this.set = function(element, value) {
this.storage[element] = value;
}
this.setMesh = function(element, value) {
this.storage['mesh'][element] = value;
}
this.clearMesh = function() {
this.storage['mesh'] = [];
}
this.setRowData = function(element, number, value) {
this.storage['rows'][number][element] = value;
}
this.get = function(element) {
return this.storage[element];
}
this._construct();
}
function APDataModel() {
var xmlData;
var rowsContaner;
var allSapContaner;
var rapDebugNode;
var authRadServersNode;
var authLdapServersNode;
var authServerNameNode;
var apgroupsDistinctNode;
var self = this;
var settings  = {
xmlFile      : '/wizard_xml/apsetupdata.xml',
rowsContaner : 'sap',
rowNode: 'row',
typeDef: 'typedef',
all_sap: 'all_sap',
generalParamsNode: 'general_params',
whiteListNode     : 'whitelist',
remoteParamsNode: 'remote_credentials',
usbParamsNode: 'usb_params',
finalParamsNode   : 'final_params',
meshPortalsNode   : 'mesh_portals',
meshRadio         : 'workflow mesh_radio',
meshCluster       : 'workflow mesh_cluster',
macExist   		: 'macExist'
}
this._construct = function() {
xmlData = $.fn.LoadXmlFile({xmlUrl: settings.xmlFile});
rowsContaner = $(settings.rowsContaner, xmlData);
allSapContaner = $(settings.all_sap, xmlData);
rapDebugNode = $('workflow rap_debug', xmlData);
authRadServersNode = $('workflow auth_rad_servers', xmlData);
authLdapServersNode = $('workflow auth_ldap_servers', xmlData);
authServerNameNode = $('workflow auth_server_name', xmlData);
apgroupsDistinctNode = $('workflow apgroups_distinct', xmlData);
this.buidSelect('external_antenna_type', '#external_antenna_type', [ 'a_Value', 'g_Value' ]);
this.buidSelect('antenna', '#antenna');
this.buidSelect('model', '#model');
this.buidSelect('a_antenna_num', '#antenna-port-a');
this.buidSelect('rf_band', '#band-p7');
this.buidSelect('encryption', '#encryption-p7');
this.buidSelect('usb_devicetype', '#usb_devicetype');
}
this.addGroupData = function (type, groupData) {
var params = [];
switch (type) {
case "add":
params["targetNode"] = "ap_group_params";
params["node"] = "new_ap_group";
params["key"] = "ap_group_name";
break;
case "clone":
params["targetNode"] = "ap_group_clone";
params["node"] = "clone_group";
params["key"] = ["clone_from_group", "clone_to_group"];
break;
case "delete":
params["targetNode"] = "ap_group_delete";
params["node"] = "delete_group";
params["key"] = "ap_group_name";
break;
}
var newElement = $('typedef '+ params["node"], xmlData).clone();
var row = this.createNode(settings.rowNode);
newElement.attr("rowtype",params["node"]);
if (typeof (params["key"]) == "object") {
$.each(params["key"], function(i){
$(params["key"][i], newElement).text(groupData[i]);
})
} else {
$(params["key"],newElement).text(groupData);
}
row.append(newElement);
$('workflow ' + params["targetNode"], xmlData).append(row);
}
this.buidSelect = function (src, dst, checkedAttributes) {
var select = [];
var attributes = {};
$.each($('datasrc ' + src + ' d', xmlData), function() {
var node = $(this);
var text = node.text();
var m = [];
m.push(text);
if (checkedAttributes && checkedAttributes.length > 0) {
attributes[text] = {};
for(var i = 0; i < checkedAttributes.length; i++) {
attr_value = node.attr(checkedAttributes[i]);
if (typeof(attr_value) == 'undefined') attr_value = '';
attributes[text][ checkedAttributes[i] ] = attr_value;
}
}
select.push(m);
});
$(dst).appendList(select, {}, true);
if (checkedAttributes && checkedAttributes.length > 0) {
$(dst).data('attrs', attributes);
}
}
this.getXmlData = function () {
return xmlData;
}
this.clearNode = function(node) {
$.each(node.children(), function() {
this.parentNode.removeChild(this);
});
}
this.initDataModel = function(data) {
this.clearNode(rowsContaner);
this.clearNode(allSapContaner);
this.clearNode(rapDebugNode);
this.clearNode(authRadServersNode);
this.clearNode(authLdapServersNode);
this.clearNode(authServerNameNode);
this.clearNode(apgroupsDistinctNode);
this.clearNode($(settings.meshCluster, xmlData));
this.clearNode($(settings.meshRadio, xmlData));
this.createRows(data['rows'].length);
this.insertDataInRows(data);
}
this.createNode = function (nodeName, attributes) {
var newNode = $( xmlData.createElement(nodeName) )
if (attributes) {
$.each(attributes, function(key, value){
newNode.attr(key, value);
})
}
return newNode;
}
this.appendNewNode = function (targetNode, nodeName, value, attributes) {
var newNode = this.createNode(nodeName, attributes);
targetNode.append(newNode);
if (value) {
newNode.text(value);
}
return newNode;
}
this.createRows = function (n) {
var menu_branch = page.getMenuBranch();
var row = this.createNode(settings.rowNode);
if (menu_branch == 'remote_user') {
this.appendNewNode(row, settings.whiteListNode);
} else {
this.appendNewNode(row, settings.generalParamsNode);
if (menu_branch == 'remote_admin' || menu_branch == 'mesh_remote') {
this.appendNewNode(row, settings.remoteParamsNode);
this.appendNewNode(row, settings.usbParamsNode);
}
if (menu_branch == 'mesh' || menu_branch == 'mesh_remote') {
this.appendNewNode(row, settings.meshPortalsNode);
this.appendNewNode(row, 'radio_profile_name','', {scope: 'all'});
this.appendNewNode(row, 'cluster_profile_name','', {scope: 'all'});
}
if (menu_branch == 'remote_admin') {
this.appendNewNode(row, settings.macExist);
}
this.appendNewNode(row, settings.finalParamsNode);
}
for (var i = 0; i < n; i++) {
var newRow = row.clone();
rowsContaner.append(newRow);
}
}
this.insertDataInRows = function (data) {
var self = this;
var generalParamsSimple = [
'ap_type',
'mac',
'ipaddress',
'netmask',
'gateway',
'dns_server',
'external_antenna_type',
'g_antenna_num',
'a_antenna_num',
'latitude',
'longitude',
'g_bearing',
'a_bearing',
'g_tilt_angle',
'a_tilt_angle'
];
var menu_branch = page.getMenuBranch();
this.addAuthServers(data['authServers']);
this.addNameAuthServers (data['authServers']);
this.addApgroupsDistinct (data['apgroupsDistinct'], data['auth_enable']);
if (data['forAllGroup']) {
self.appendNewNode(allSapContaner, 'ap_group', data['rows'][0]['ap_group'], {scope: 'all'} );
}
if (data['forAllDiscovery'] == 'auto') {
self.appendNewNode(allSapContaner, 'discovery', 'auto', {scope: 'all'} );
storage.setAllAp('', 'discovery');
} else if (data['forAllDiscovery']) {
self.appendNewNode(allSapContaner, 'discovery','manual', {scope: 'all'} );
self.appendNewNode(allSapContaner, 'ip_dns', data['rows'][0]['discovery'], {scope: 'all'});
}
if (menu_branch == 'remote_admin' || menu_branch == 'mesh_remote'){
self.appendNewNode(allSapContaner, 'certificate_based', data['certificate_based'] ? 'true' : 'false' , {scope: 'all'} );
if (!data['certificate_based']) {
if (data['IKEPSK']!= '' && (typeof(data['IKEPSK'])!= 'undefined')) {
self.appendNewNode(allSapContaner, 'ikepsk', data['IKEPSK'] , {scope: 'all'} );
}
if (typeof(data['use_existing'])!= 'undefined') {
if (data['use_existing']) self.appendNewNode(allSapContaner, 'use_existing', 'true' , {scope: 'all'} );
else self.appendNewNode(allSapContaner, 'use_existing', 'false' , {scope: 'all'} );
}
if (data['hostIP']!= '' && (typeof(data['hostIP'])!= 'undefined')) {
self.appendNewNode(allSapContaner, 'hostIP', data['hostIP'] , {scope: 'all'} );
}
if (data['remoteShared']) {
self.appendNewNode(allSapContaner, 'username', data['rows'][0]['remoteUsername'] , {scope: 'all'} );
self.appendNewNode(allSapContaner, 'password', data['rows'][0]['remotePassword'] , {scope: 'all'} );
self.appendNewNode(allSapContaner, 'role', '' , {scope: 'all'} );
}
if ((typeof(data['intDB'])!= 'undefined')){
if (data['remoteShared']) {
if (data['intDB']) self.appendNewNode(allSapContaner, 'internal_database', 'true' , {scope: 'all'} );
else self.appendNewNode(allSapContaner, 'internal_database', 'false' , {scope: 'all'} );
}
}
} else {
self.appendNewNode(allSapContaner, 'use_existing', '', {scope: 'all'} );
self.appendNewNode(allSapContaner, 'hostIP', '', {scope: 'all'} );
self.appendNewNode(allSapContaner, 'ikepsk', '', {scope: 'all'} );
self.appendNewNode(allSapContaner, 'username', '', {scope: 'all'} );
self.appendNewNode(allSapContaner, 'password', '', {scope: 'all'} );
self.appendNewNode(allSapContaner, 'internal_database', '', {scope: 'all'} );
}
if (data['wirelessBackhaul']) {
self.appendNewNode(allSapContaner, 'usb_devidentifier', data['rows'][0]['usb_devidentifier'] , {scope: 'all'} );
self.appendNewNode(allSapContaner, 'usb_dialstring', data['rows'][0]['usb_dialstring'] , {scope: 'all'} );
self.appendNewNode(allSapContaner, 'usb_initstring', data['rows'][0]['usb_initstring'] , {scope: 'all'} );
self.appendNewNode(allSapContaner, 'usb_devicetype', data['rows'][0]['usb_devicetype'] , {scope: 'all'} );
self.appendNewNode(allSapContaner, 'usb_username', data['rows'][0]['usb_username'] , {scope: 'all'} );
self.appendNewNode(allSapContaner, 'usb_passwd', data['rows'][0]['usb_passwd'] , {scope: 'all'} );
storage.setAllAp('', 'usb_params');
}
}
if (menu_branch == 'mesh' || menu_branch == 'mesh_remote') {
if ((typeof(data['mesh']['cluster_profile'])!= 'undefined') && (data['mesh']['cluster_profile'].length > 0)) {
var meshClusterSection = $(settings.meshCluster, xmlData);
self.appendNewNode(meshClusterSection, 'ap_group', data['rows'][0]['ap_group']);
if (data['mesh']['new_cluster_profile']) self.appendNewNode(meshClusterSection, 'new_cluster_profile', 'true');
else self.appendNewNode(meshClusterSection, 'new_cluster_profile', 'false');
self.appendNewNode(meshClusterSection, 'cluster_profile_name', data['mesh']['cluster_profile']);
self.appendNewNode(meshClusterSection, 'cluster_name', data['mesh']['cluster_name']);
self.appendNewNode(meshClusterSection, 'rf_band', data['mesh']['backhaul_via']);
self.appendNewNode(meshClusterSection, 'encryption', data['mesh']['encryption']);
self.appendNewNode(meshClusterSection, 'wpa-hexkey', data['mesh']['hex_key']);
self.appendNewNode(meshClusterSection, 'wpa-passphrase', data['mesh']['passphrase']);
self.appendNewNode(allSapContaner, 'cluster_profile_name','', {scope: 'all'});
}
if ((typeof(data['mesh']['radio_profile'])!= 'undefined') && (data['mesh']['radio_profile'].length > 0) && (menu_branch == 'mesh' || menu_branch == 'mesh_remote')) {
var meshRadioSection = $(settings.meshRadio, xmlData);
self.appendNewNode(meshRadioSection, 'ap_group', data['rows'][0]['ap_group']);
if (data['mesh']['new_radio_profile']) self.appendNewNode(meshRadioSection, 'new_radio_profile', 'true');
else self.appendNewNode(meshRadioSection, 'new_radio_profile', 'false');
self.appendNewNode(meshRadioSection, 'radio_profile_name', data['mesh']['radio_profile']);
self.appendNewNode(meshRadioSection, 'tx-power', data['mesh']['transmit_power']);
self.appendNewNode(meshRadioSection, 'max-retries', data['mesh']['retry_limit']);
self.appendNewNode(meshRadioSection, 'rts-threshold', data['mesh']['rts_threshold']);
self.appendNewNode(meshRadioSection, 'a-tx-rates', data['mesh']['a_rates']);
self.appendNewNode(meshRadioSection, 'g-tx-rates', data['mesh']['g_rates']);
if (typeof(data['mesh']['vlan'])!='undefined') self.appendNewNode(meshRadioSection, 'mpv', data['mesh']['vlan']);
self.appendNewNode(allSapContaner, 'radio_profile_name','', {scope: 'all'});
}
}
for (var i=0; i < data['rows'].length; i++) {
var row = this.getRow(i);
var rowData = data['rows'][i];
if (menu_branch == 'remote_user') {
var whiteListSection = $(settings.whiteListNode, row);
self.appendNewNode(whiteListSection, 'mac_address', rowData['whiteList_mac']);
self.appendNewNode(whiteListSection, 'user_name', rowData['whiteList_name']);
self.appendNewNode(whiteListSection, 'description', rowData['whiteList_description']);
self.appendNewNode(whiteListSection, 'ap_name', rowData['whiteList_ap_name']);
self.appendNewNode(whiteListSection, 'updated', rowData['whiteList_updated'] ? rowData['whiteList_updated'] : 'false');
self.appendNewNode(whiteListSection, 'apgroup', rowData['whiteList_ap_group']);
} else {
var generaSection = $(settings.generalParamsNode, row);
if(data['certificate_based']){
var exists = this.isMacExisting(rowData['mac'], rowData['ap_group'], rowData['name']);
if(exists==1){
if (menu_branch == 'remote_admin'){
var macExistNode = $(settings.macExist, row);
self.appendNewNode(macExistNode, 'mac_address_update', 'true');
self.appendNewNode(macExistNode, 'mac_add', rowData['mac']);
self.appendNewNode(macExistNode, 'ap_group', rowData['ap_group']);
self.appendNewNode(macExistNode, 'ap_name', rowData['name']);
}
}
}
if (menu_branch == 'remote_admin' || menu_branch == 'mesh_remote') {
var remoteSection = $(settings.remoteParamsNode, row);
var usbSection = $(settings.usbParamsNode, row);
}
if (menu_branch == 'mesh' || menu_branch == 'mesh_remote') {
var meshPortalNode = $(settings.meshPortalsNode, row);
}
var finalSection = $(settings.finalParamsNode, row);
$.each(rowData, function(key, value) {
if ($.inArray(key, generalParamsSimple) >= 0) {
if (value) {
self.appendNewNode(generaSection, key, value);
}
}
else if (key == 'name') {
if (value) {
self.appendNewNode(generaSection, 'new_ap_name', value);
self.appendNewNode(finalSection, 'new_ap_name', value);
}
}
else if (key == 'old_ap_name') {
if (value) {
self.appendNewNode(generaSection, key, value);
self.appendNewNode(finalSection, key, value);
}
}
else if (key == 'model') {
if (value) {
self.appendNewNode(generaSection, key, value);
if (data['wirelessBackhaul'] && (menu_branch == 'remote_admin' || menu_branch == 'mesh_remote')) {
for (var i=0; i<MRAP_MODELS.length; i++)
if (value == MRAP_MODELS[i]) {
self.appendNewNode(usbSection, 'usb_devidentifier', '', {scope: 'all'});
self.appendNewNode(usbSection, 'usb_dialstring', '', {scope: 'all'});
self.appendNewNode(usbSection, 'usb_initstring', '', {scope: 'all'});
self.appendNewNode(usbSection, 'usb_devicetype', '', {scope: 'all'});
self.appendNewNode(usbSection, 'usb_username', '', {scope: 'all'});
self.appendNewNode(usbSection, 'usb_passwd', '', {scope: 'all'});
}
}
if (!data['remoteShared'] && (menu_branch == 'remote_admin' || menu_branch == 'mesh_remote')) {
self.appendNewNode(remoteSection, 'ikepsk', '', {scope: 'all'});
self.appendNewNode(remoteSection, 'hostIP', '', {scope: 'all'});
self.appendNewNode(remoteSection, 'use_existing', '', {scope: 'all'});
self.appendNewNode(remoteSection, 'role', '', {scope: 'all'});
if (data['intDB']) self.appendNewNode(remoteSection, 'internal_database', 'true' , {scope: 'ap'} );
else self.appendNewNode(remoteSection, 'internal_database', 'false' , {scope: 'ap'} );
self.appendNewNode(remoteSection, 'certificate_based', '', {scope: 'all'});
}
}
}
else if (key == 'discovery') {
if ( !data['forAllDiscovery']) {
self.appendNewNode(generaSection, key, 'manual', {scope: 'ap'} );
self.appendNewNode(generaSection, 'ip_dns', value, {scope: 'ap'});
}else if ( data['forAllDiscovery'] == 'auto') {
self.appendNewNode(generaSection, key, 'auto', {scope: 'ap'} );
self.appendNewNode(generaSection, 'ip_dns', '', {scope: 'ap'});
} else {
self.appendNewNode(generaSection, key, "", {scope: 'all'} );
}
}
else if (key == 'ap_group') {
if (!data['forAllGroup']) {
self.appendNewNode(generaSection, key, value, {scope: 'ap'} );
} else {
self.appendNewNode(generaSection, key, "", {scope: 'all'} );
}
}
else if (key == 'altitude') {
if (!value) {
self.appendNewNode(generaSection, 'outdoor_ap', 'false', {rowtype: "false"} );
} else {
self.appendNewNode(generaSection, 'outdoor_ap', 'true', {rowtype: "true"} );
self.appendNewNode(generaSection, key, value);
}
}
else if (key == 'antenna') {
if (value) {
self.appendNewNode(generaSection, key, value.toLowerCase(), {rowtype: "antenna"} );
}
}
else if (key == 'a_antenna_gain' || key == "g_antenna_gain") {
if (value) {
self.appendNewNode(generaSection, key, value);
}
}
else if (key == 'ap_setting') {
if (value == 'Manual') value = 'manual';
self.appendNewNode(generaSection, key, value);
}
else if (key == 'uname-p8') {
self.appendNewNode(remoteSection, 'username', value, {scope: 'ap'});
}
else if (key == 'passwd-p8') {
self.appendNewNode(remoteSection, 'password', value, {scope: 'ap'});
}
else if (key == 'remotePassword' && (menu_branch == 'remote_admin' || menu_branch == 'mesh_remote')) {
if (data['remoteShared']) {
self.appendNewNode(remoteSection, 'ikepsk', '', {scope: 'all'});
self.appendNewNode(remoteSection, 'hostIP', '', {scope: 'all'});
self.appendNewNode(remoteSection, 'use_existing', '', {scope: 'all'});
self.appendNewNode(remoteSection, 'username', '', {scope: 'all'});
self.appendNewNode(remoteSection, 'password', '', {scope: 'all'});
self.appendNewNode(remoteSection, 'role', '', {scope: 'all'});
self.appendNewNode(remoteSection, 'internal_database', '', {scope: 'all'});
self.appendNewNode(remoteSection, 'certificate_based', '', {scope: 'all'});
}
}
else if (key == 'mesh_role') {
if (menu_branch == 'mesh') {
if (value.toLowerCase() == 'mesh point')
self.appendNewNode(meshPortalNode, key, 'mesh-point');
else if (value.toLowerCase() == 'mesh portal')
self.appendNewNode(meshPortalNode, key, 'mesh-portal');
} else if (menu_branch == 'mesh_remote') {
if (value.toLowerCase() == 'mesh point') {
self.appendNewNode(meshPortalNode, key, 'mesh-point');
$.each(remoteSection, function() {
this.parentNode.removeChild(this);
});
} else if (value.toLowerCase() == 'remote mesh portal')
self.appendNewNode(meshPortalNode, key, 'remote-mesh-portal');
}
}
})
}
}
}
this.isMacExisting = function(MAC, apgroup, apname) {
var cmd = "show whitelist-db rap mac-address " + MAC;
var dataNode = null;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (dataNode == null) {
alert("Error in getting '" + cmd + "' data: " + WebUtil.isError(dataNode));
return null;
}
if (dataNode.lastChild &&
dataNode.lastChild.firstChild &&
dataNode.lastChild.firstChild.data.match(new RegExp(/^\s*AP\s+Entries:\s+1\s*$/)))
if (dataNode.childNodes[1].lastChild.childNodes[1].firstChild.data == apgroup &&
dataNode.childNodes[1].lastChild.childNodes[2].firstChild.data == apname) {
return 0
} else {
return 1
}
else
return 2;
}
this.addAuthServers = function (authServersArray) {
if (authServersArray) {
for (var i = 0; i < authServersArray.length; i++) {
var serverInfo = authServersArray[i];
var colData = '';
if (authServersArray[i]['servertype'] == 'radius') {
var rowNode = this.appendNewNode(authRadServersNode, 'row' );
var radServersNode = this.appendNewNode(rowNode, 'rad_server' );
for(var name in serverInfo) {
if(name == 'col6' || name == 'col7' || name == 'col8' || name == 'col9' || name == 'servertype')
continue;
if(name == 'name')
colData = 'name';
else if(name == 'col2')
colData = 'ip';
else if(name == 'col3')
colData = 'authport';
else if(name == 'col4')
colData = 'accport';
else if(name == 'col5')
colData = 'sharedkey';
this.appendNewNode(radServersNode , colData , serverInfo[name] );
}
}
else {
var rowNode = this.appendNewNode(authLdapServersNode, 'row' );
var ldapServersNode = this.appendNewNode(rowNode, 'ldap_server' );
for(var name in serverInfo) {
if( name == 'col9' || name == 'servertype')
continue;
if(name == 'name')
colData = 'name';
else if(name == 'col2')
colData = 'ip';
else if(name == 'col3')
colData = 'base_dn'
else if(name == 'col4')
colData = 'admin_dn';
else if(name == 'col5')
colData = 'authport';
else if(name == 'col6')
colData = 'key_attr';
else if(name == 'col7')
colData = 'filter';
else if(name == 'col8')
colData = 'admin_passwd';
this.appendNewNode(ldapServersNode , colData, serverInfo[name] );
}
}
}
if (authServersArray.length) {
self.appendNewNode(allSapContaner, 'auth_enable', 'true', {scope: 'all'} );
} else {
}
}
};
this.addNameAuthServers = function (authServersArray) {
if (authServersArray) {
for (var i = 0; i < authServersArray.length; i++) {
var rowNode = this.appendNewNode(authServerNameNode, 'row' );
var radServersNode = this.appendNewNode(rowNode, 'server_name' );
this.appendNewNode(radServersNode , 'name', authServersArray[i].name, {'size': '1-32', vregexp: "/\\s/g"});
}
}
};
this.addApgroupsDistinct = function(groupsArray, auth_enable) {
auth_enable = auth_enable ? 'true' : '';
if(groupsArray) {
for (var i = 0; i < groupsArray.length; i++) {
var rowNode = this.appendNewNode(apgroupsDistinctNode, settings.rowNode );
var apgroupListNode = this.appendNewNode(rowNode, 'apgroup_list' );
this.appendNewNode(apgroupListNode  , 'auth_enable', auth_enable, {scope: 'all'});
this.appendNewNode(apgroupListNode , 'ap_group_name', groupsArray[i]);
}
}
};
this.getRow = function(n) {
return $(settings.rowNode + ':eq(' + n + ')', rowsContaner);
}
this._construct ();
}
(function($) {
$.ui = $.ui || {};
$.fn.editableTable = function() {
var method = typeof arguments[0] == 'string' && arguments[0];
var args = method && Array.prototype.slice.call(arguments, 1) || arguments;
var result = null;
if (method) {
var editableTable = $.data(this[0], 'editableTable');
if (editableTable) result = editableTable[method].apply(editableTable, args);
} else {
result = this.each(function() {
new $.ui.editableTable(this, args[0] || {});
});
}
return result;
};
$.ui.editableTable = function(el, options) {
var self = this;
this.options = $.extend({}, $.ui.editableTable.defaults, options);
this.element = el;
$(el).cancelEventBubble();
if (options.selected === null)
this.options.selected = null;
this.options.event += '.editableTable';
$.data(el, 'editableTable', this);
this.init(true);
};
$.ui.editableTable.defaults = {
selected             : 0,
event                : 'click',
active_row           : null,
selected_row         : [],
indicate_empty_value   : INDICATE_EMPTY_VALUE,
shiftKey             : false,
ctrlKey              : false,
selected_class       : 'selected-row',
changed_class        : 'isChanged',
function_after_save_tr: null,
highlight_title_class  : 'table-subhead-highlight',
markActiveTable_class  : 'tableIsSelected'
};
$.extend($.ui.editableTable.prototype, {
init: function(init) {
this.$tr = [];
var self = this, o = this.options;
var parentTableId = $(self.element).data(MAIN_TABLE);
this.$titleTr = parentTableId.find('tr.table-subhead').not('.not-highlight');
$(this.element).unbind('.editableTable').bind(o.event, function(e) {
var i = self;
if (self.$tr.length != self.element.rows.length ) self.$tr = $(self.element.rows);
var td = e.target;
var tr = td.parentNode;
var rowIndex = tr.rowIndex;
var activeRow = self.getActiveRow();
if (e.shiftKey && self.options.shiftKey) {
self.unMarkAllSelectRow();
var first, last;
if (activeRow > rowIndex) {
first = activeRow;
last  = rowIndex;
} else {
first = rowIndex;
last = activeRow;
}
for (i = last; i <= first; i++ ) {
self.markSelectRow(i);
}
} else if (e.ctrlKey && self.options.ctrlKey) {
if (self.isSelectedRow(rowIndex)>= 0) {
self.unMarkRow(rowIndex);
if (rowIndex == activeRow) {
self.disableEditRow(rowIndex, false);
var l = self.options.selected_row.length;
if (l > 0) {
var n = self.options.selected_row[0];
self.setActiveRow(n);
self.editRow(e.target);
} else {
self.setActiveRow(null);
}
}
} else {
self.markSelectRow(rowIndex);
self.disableEditRow(activeRow, false);
self.setActiveRow(rowIndex);
self.editRow(e.target);
}
} else {
if (self.options.selected_row.length == 1 &&  self.isSelectedRow(rowIndex)>= 0) {
if (self.validateRow(activeRow)) {
self.disableEditRow(activeRow, true);
self.unMarkAllSelectRow();
if (rowIndex == activeRow) self.setActiveRow(null);
}
} else {
if (activeRow) {
if (self.validateRow(activeRow)) {
self.disableEditRow(activeRow, true);
self.unMarkAllSelectRow();
self.markSelectRow(rowIndex);
self.setActiveRow(rowIndex);
self.editRow(e.target);
}
} else {
self.unMarkAllSelectRow();
self.markSelectRow(rowIndex);
self.setActiveRow(rowIndex);
self.editRow(e.target);
}
}
}
self.processRow();
});
},
processRow: function () {
this.highlightRows();
},
isSelectedRow: function (n) {
return $.inArray(n, this.options.selected_row);
},
unMarkAllSelectRow: function () {
this.options.selected_row = [];
},
unMarkRow: function (n) {
var index = this.isSelectedRow(n);
if (index > -1) {
this.options.selected_row.splice(index, 1);
}
},
markSelectRow: function (n) {
this.options.selected_row.push(n);
},
setActiveRow: function (n) {
if (n == null) $(this.element).removeClass(this.options.markActiveTable_class);
else $(this.element).addClass(this.options.markActiveTable_class);
this.options.active_row = n;
},
getActiveRow: function () {
return this.options.active_row ;
},
highlightRows: function () {
if (this.$tr.length > 0) this.$tr.removeClass(this.options.selected_class)
var selected_row = this.options.selected_row;
var i;
for (i = 0; i < selected_row.length; i++ ) {
this.highlightRow(selected_row[i]);
}
},
highlightRow: function (n) {
$(this.$tr[n]).addClass(this.options.selected_class);
},
isChanged: function (changed, rows) {
if ( typeof(rows) == 'number' ) var rows = [rows];
if ( typeof(rows) == 'undefined' ) {
var rows = [];
var $table = this.element;
var tbody = $('tbody', $table)[0];
for (var i = 0; i < tbody.rows.length; i++ )rows[i] = i;
}
for (var i = 0; i < rows.length; i++) {
if (changed) {
$(this.$tr[rows[i]]).addClass(this.options.changed_class);
} else {
$(this.$tr[rows[i]]).removeClass(this.options.changed_class);
}
}
},
getChangedRow: function () {
return $(this.element).find('tr.' + this.options.changed_class);
},
setHighlightTitle: function (highlight, tdIndexes) {
if (typeof(highlight) == 'undefined') highlight = false;
if (typeof(tdIndexes) == 'number') var tdIndexes = [tdIndexes] ;
if (typeof(tdIndexes) == 'undefined') {
var tdIndexes = [];
for (var i = 0; i < this.$titleTr[0].cells.length; i++) tdIndexes.push(i) ;
}
for (var i = 0; i < tdIndexes.length; i++) {
var $titleTd = $( this.$titleTr[0].cells[tdIndexes[i]] );
if (highlight) $titleTd.addClass(this.options.highlight_title_class);
else $titleTd.removeClass(this.options.highlight_title_class);
}
},
bindHighlightTitle: function (element, n) {
var self = this;
element.focus(function() { self.setHighlightTitle(true, n); });
element.blur(function () { self.setHighlightTitle(false, n); })
},
editRow: function(clickedTD) {
var activeRow = this.getActiveRow();
var self = this;
var tds = $(this.$tr[activeRow]).find("td");
$.each($(this.$tr[activeRow]).find("td"), function( ) {
var td = $(this);
self.editTd(td);
});
var childrenElement = $(clickedTD).children()[0]
if (childrenElement) childrenElement.focus();
},
editTd: function(td, notSaveOldValue) {
var self = this;
if (!notSaveOldValue) td.data('value_temp',td.data('value'));
var activeRow = this.getActiveRow();
if (td.is('.editable-ip')) {
var ip_value = td.siblings('.edit-selectbox-ip').data('value');
if (!ip_value) ip_value = td.siblings('.edit-selectbox-ip').html();
if  (ip_value == 'Manual') {
td.addClass('input-edit');
} else if (!notSaveOldValue) td.removeClass('input-edit');
}
if (td.is('.depend-type-antenna')) {
var ant_value = td.siblings('.edit-selectbox-type-antenna').find('select').val();
if (typeof(ant_value)=='undefined') ant_value = td.siblings('.antenna-type-static').data('value');
if (ant_value == 'Internal') {
td.removeClass('input-edit').removeClass('is-editable');
} else if  (ant_value == 'External') {
if (td.is('.edit-selectbox-external-type') || (td.is('.edit-selectbox-port')))
td.addClass('is-editable');
else if (td.is('.depend-external-type')) {
var external_type = td.siblings('.edit-selectbox-external-type').find('select').val();
if (external_type == 'custom') td.addClass('is-editable');
else td.removeClass('is-editable');
}
}
}
if (td.is(".edit-gain") ) {
if (td.is(".is-editable"))  td.addClass('input-edit');
else td.removeClass('input-edit');
}
if (td.is(".input-edit")) {
td.data('value_html', td.html());
var value = td.data('value');
if (!value || value == self.options.indicate_empty_value) value='';
var td_width = td.width();
td.html('<input type="text" class="little-input" value="' + value + '" />');
var $input = td.find('input');
if ($.browser.msie && $.browser.version=="7.0") $input.width(td_width - 3);
else $input.width(td_width - 2);
if ($.browser.mozilla && $.browser.version.substr(0,3)=="1.9") td.find('.little-input').css("margin-left", "-3px");
disableMouseSelection($input[0]);
$input.cancelEventBubble();
$input.keypress(function(e) {
if (e.keyCode == 13) {
if (self.validateRow(activeRow)) {
self.disableEditTable(true, activeRow);
}
}
})
this.bindHighlightTitle($input, td[0].cellIndex);
} else if (td.is(".input-passwd-change")) {
var value = td.data('value');
if (!value || value == self.options.indicate_empty_value) value='';
var td_width = td.width();
td.html('<input type="password" class="little-input change-passwd" value="' + value + '" />');
var $input = td.find('input');
$input.width(td_width - 2);
disableMouseSelection($input[0]);
$('input.change-passwd').bind('focus', function(){
$.fn.unMarkAllErrorElements();
$(this).attr("disabled","disabled");
$('#passwd-change').show();
$('#passwd-change').cancelEventBubble();
$('#ips1').focus();
$('a.change-pass-cancel').bind('click', function(){
$('#ips1').val('');
$('#ips2').val('');
$('#passwd-change').hide();
$('input.change-passwd').removeAttr("disabled");
});
$('#ips1').change( function() { $.errorPopup.hide(); } );
$('#ips2').change( function() { $.errorPopup.hide(); } );
$('a.change-pass-ok').bind('click', function(){
var passw  = $('#ips1').val();
var cpassw = $('#ips2').val();
var errors = $.validation.isValid(passw, {name: {args: [6, 64], message: "Enter correct password ({1}-{2} chars long)"}});
if (errors.length > 0) {
$('#ips1').focus();
$('#ips1').markAsErrorElement();
$.errorPopup.showValidError(errors);
} else {
if (passw == cpassw) {
$('input.change-passwd').val(passw);
$('#ips1').val('');
$('#ips2').val('');
$('a.change-pass-ok').unbind();
$('#passwd-change').hide();
$('input.change-passwd').removeAttr("disabled");
$.fn.unMarkAllErrorElements();
} else {
$('#ips2').focus();
$('#ips2').markAsErrorElement();
$.errorPopup.show('Passwords do not match');
}
}
});
});
$input.cancelEventBubble();
$input.keypress(function(e) {
if (e.keyCode == 13) {
if (self.validateRow(activeRow)) {
self.disableEditTable(true, activeRow);
}
}
})
this.bindHighlightTitle($input, td[0].cellIndex);
} else if (td.is(".edit-selectbox-1") || td.is(".edit-mesh-role")) {
td.data('value', td.html());
var selectElement = 'select.selectBox-group';
if (td.is('.edit-mesh-role')) selectElement = 'select.select-mesh-portals';
var element = $(selectElement).clone();
element.cancelEventBubble();
var options = element.get(0).options;
$.each(options, function() {
if (this.text == td.html())
this.selected = true;
})
element.change(function() {
self.disableEditTable(true, activeRow);
});
td.empty();
td.append(element);
this.bindHighlightTitle(element, td[0].cellIndex);
} else if (td.is(".edit-selectbox-ip")) {
td.data('value', td.html());
var element = $('.selectBox-ip').clone();
element.cancelEventBubble();
var options = element.get(0).options;
$.each(options, function() {
if (this.text == td.html())
this.selected = true;
})
element.change(function() {
var newValue = element.val()
if (newValue == 'Manual') {
var siblings_td = td.siblings('.editable-ip').addClass('input-edit');
$.each(siblings_td, function() {
var cell = $(this);
self.editTd(cell, true);
})
} else {
var siblings_td = td.siblings('.editable-ip');
$.each(siblings_td, function() {
var cell = $(this);
$.tableManager.setTD(cell, '');
})
siblings_td.removeClass('input-edit');
}
});
this.bindHighlightTitle(element, td[0].cellIndex);
td.empty();
td.append(element);
} else if (td.is(".edit-selectbox-type-antenna")) {
td.data('value', td.html());
var element = $('.selectBox-type-antenna').clone();
element.cancelEventBubble();
var options = element.get(0).options;
$.each(options, function() {
if (this.text == td.html())
this.selected = true;
})
element.change(function() {
var newValue = element.val()
if (newValue == 'External') {
var siblings_td = td.siblings('.depend-type-antenna').addClass('is-editable');
$.each(siblings_td, function() {
var cell = $(this);
self.editTd(cell, true);
})
} else {
var siblings_td = td.siblings('.depend-type-antenna').removeClass('is-editable');
$.each(siblings_td, function() {
$.tableManager.setTD($(this), '');
})
}
});
this.bindHighlightTitle(element, td[0].cellIndex);
td.empty();
td.append(element);
} else if (td.is(".edit-selectbox-external-type") && td.is(".is-editable")) {
var element = $('.selectBox-external-type').clone();
element.removeClass('selectBox-external-type');
element.data('attrs' , $('.selectBox-external-type').data('attrs'));
element.cancelEventBubble();
var options = element.get(0).options;
$.each(options, function() {
if (this.text == td.html())
this.selected = true;
})
if (notSaveOldValue) {
td.data('value', element.val());
} else {
td.data('value', td.html());
}
element.change(function() {
var newValue = element.val();
$.tableManager.setTD(td.siblings('.gain_a'), element.data('attrs')[newValue][ 'a_Value' ], false, {changeInputValue: true});
$.tableManager.setTD(td.siblings('.gain_g'), element.data('attrs')[newValue][ 'g_Value' ], false, {changeInputValue: true});
});
this.bindHighlightTitle(element, td[0].cellIndex);
td.empty();
td.append(element);
} else if (td.is(".edit-selectbox-port")  && td.is(".is-editable")) {
var element = $('.selectBox-port').clone();
element.removeClass('selectBox-port');
element.cancelEventBubble();
var options = element.get(0).options;
$.each(options, function() {
if (this.text == td.html())  this.selected = true;
})
if (notSaveOldValue) {
td.data('value', element.val());
} else {
td.data('value', td.html());
}
this.bindHighlightTitle(element, td[0].cellIndex);
td.empty();
td.append(element);
}
},
validateRow: function (n) {
if (typeof(n) == 'undefined') n = this.getActiveRow();
if (typeof(n) == 'undefined') return true;
var self = this;
var isError = false;
$.each($(this.$tr[n]).find("td.input-edit"), function( ) {
if (isError) return;
var $td = $(this);
var $input = $td.find('input');
var errors = [];
if ($td.is('.validation_name') && errors.length == 0) {
errors = $.validation.isValid($input.val(), {name: {args: [1, 64]}});
}
if ($td.is('.validation_username') && errors.length == 0) {
if (!$td.is('.or_empty') || ($td.is('.or_empty') && typeof($input.val())!='undefined' && $input.val().length > 0)) {
errors = $.validation.isValid($input.val(), {name: {args: [1, 64]}, spaces: {}});
}
}
if (typeof($input.val())!='undefined' && $input.val().length > 0) {
if ($td.is('.validation_ip')) {
if (!$td.is('.or_empty') || ($td.is('.or_empty') && $input.val().length > 0)) errors = $.validation.isValid($input.val(), {ip: {} });
}
if ($td.is('.validation_gain') && errors.length == 0) {
errors = $.validation.isValid($input.val(), {gain: {}, spaces: {} });
}
if ($td.is('.validation_latitude') && errors.length == 0) {
errors = $.validation.isValid($input.val(), {latitude: {}, spaces: {} });
}
if ($td.is('.validation_longitude') && errors.length == 0) {
errors = $.validation.isValid($input.val(), {longitude: {}, spaces: {} });
}
if ($td.is('.validation_altitude') && errors.length == 0) {
errors = $.validation.isValid($input.val(), {altitude: {}, spaces: {} });
}
if ($td.is('.validation_bearing') && errors.length == 0) {
errors = $.validation.isValid($input.val(), {bearing: {}, spaces: {} });
}
if ($td.is('.validation_tilt') && errors.length == 0) {
errors = $.validation.isValid($input.val(), {tilt: {}, spaces: {} });
}
if ($td.is('.validation_empty')) {
errors = $.validation.isValid($input.val(), {empty: {} });
}
}
if (errors.length > 0) {
$input.markAsErrorElement();
$.errorPopup.showValidError(errors);
isError = true;
}
});
if (!isError) $.errorPopup.hide();
return !isError;
},
disableEditTable: function(flag_save, rows) {
if (typeof(flag_save) == 'undefined') flag_save = false;
if ( typeof(rows) == 'number' ) var rows = [rows];
if (typeof(rows) == 'undefined') {
var rows = [];
rows.push(this.getActiveRow());
}
var isError = false;
if (rows.length > 0) {
for (var i = 0; i < rows.length; i++) {
this.disableEditRow(rows[i], flag_save);
}
this.setActiveRow(null);
this.unMarkAllSelectRow();
this.highlightRows();
}
return !isError;
},
disableEditRow: function (n, flag_save) {
this.setHighlightTitle(false);
var flag_changeTrValues = false;
var self = this;
if (n != null) {
$.each($(this.$tr[n]).find("td"), function( ) {
var td = $(this);
if (self.disableEditTd(td, flag_save)) flag_changeTrValues = true;
});
if (flag_changeTrValues) {
$(EDITE_ELEMENT, $(this.element).data(MAIN_TABLE)).css('display', 'inline');
}
if (flag_changeTrValues) this.isChanged(true, n);
if (self.options.function_after_save_tr && flag_save)self.options.function_after_save_tr($(this.$tr[n]));
}
},
disableEditTd: function (td, flag_save) {
var self = this;
var flag_changeValue = false;
if (td.is('.editable-ip')) {
var ip_value = td.siblings('.edit-selectbox-ip').data('value');
if  (ip_value == 'DHCP') {
td.removeClass('input-edit');
if (td.is('.if-dhcp-empty')) {
$.tableManager.setTD(td, '');
} else {
if (flag_save) $.tableManager.setTD(td, td.data('value'));
}
} else {
if (!flag_save) $.tableManager.setTD(td, td.data('value_temp'));
}
}
if (td.is('.depend-type-antenna')) {
var ant_value = td.siblings('.edit-selectbox-type-antenna').data('value');
if (ant_value == 'Internal') {
td.removeClass('input-edit').removeClass('is-editable').data('value','').html('');
} else if (ant_value == 'External') {
if (!(td.is('.depend-external-type')))
td.addClass('is-editable');
}
}
if (td.is(".input-edit")) {
var $input = td.find('input');
if (flag_save) {
var v = $input.val();
flag_changeValue = $.tableManager.setTD(td, v);
} else $.tableManager.setTD(td, td.data('value_temp'));
$input.remove();
} else if (td.is(".input-passwd-change")){
var $input = td.find('input');
if (flag_save) {
var v = $input.val();
if (v != '') {
flag_changeValue = $.tableManager.setTD(td, v, '', {asterisk: true});
}
} else {
if (td.data('value_temp') != '') {
$.tableManager.setTD(td, td.data('value_temp'), '', {asterisk: true});
}
}
$input.remove();
$('#passwd-change').hide();
} else if (td.is(".edit-selectbox-1") || td.is('.edit-mesh-role')) {
if (flag_save) {
var newValue = td.find('select').val()
var selected_row = self.options.selected_row;
self.isChanged(true, selected_row);
var index_td = td.get(0).cellIndex;
for (i = 0; i < selected_row.length; i++ ) {
var trs = $( self.$tr[selected_row[i]] );
var tds = trs.find('td:eq(' + index_td + ')');
flag_changeValue = $.tableManager.setTD(tds, newValue);
}
}
else td.html(td.data('value'));
} else if (td.is(".edit-selectbox-ip")) {
if (flag_save) {
var newValue = td.find('select').val()
var selected_row = self.options.selected_row;
var index_td = td.get(0).cellIndex;
for (i = 0; i < selected_row.length; i++ ) {
var trs = $( self.$tr[selected_row[i]] );
var tds = trs.find('td:eq(' + index_td + ')');
flag_changeValue = $.tableManager.setTD(tds, newValue);
}
}
else td.html(td.data('value'));
} else if (td.is(".edit-selectbox-type-antenna")) {
if (flag_save) {
var newValue = td.find('select').val()
var selected_row = self.options.selected_row;
var index_td = td.get(0).cellIndex;
for (i = 0; i < selected_row.length; i++ ) {
var trs = $( self.$tr[selected_row[i]] );
var tds = trs.find('td:eq(' + index_td + ')');
flag_changeValue = $.tableManager.setTD(tds, newValue);
}
}
else td.html(td.data('value'));
} else if (td.is(".edit-selectbox-external-type") && td.is(".is-editable")) {
if (flag_save) {
var newValue = td.find('select').val()
var selected_row = self.options.selected_row;
var index_td = td.get(0).cellIndex;
for (i = 0; i < selected_row.length; i++ ) {
var trs = $( self.$tr[selected_row[i]] );
var tds = trs.find('td:eq(' + index_td + ')');
flag_changeValue = $.tableManager.setTD(tds, newValue);
}
} else $.tableManager.setTD(td, td.data('value_temp'));
} else if (td.is(".edit-selectbox-port")  && td.is(".is-editable")) {
if (flag_save) {
var newValue = td.find('select').val()
var selected_row = self.options.selected_row;
var index_td = td.get(0).cellIndex;
for (i = 0; i < selected_row.length; i++ ) {
var trs = $( self.$tr[selected_row[i]] );
var tds = trs.find('td:eq(' + index_td + ')');
flag_changeValue = $.tableManager.setTD(tds, newValue);
}
} else $.tableManager.setTD(td, td.data('value_temp'));
}
return flag_changeValue;
}
});
$.require = function(jsFiles, params) {
var params = params || {};
var bType = params.browserType===false?false:true;
if (!bType){
return $;
}
var cBack = params.callBack || function(){};
var eCache = params.cache===false?false:true;
if (!$.require.loadedLib) $.require.loadedLib = {};
if (typeof jsFiles === "string") {
jsFiles = [ jsFiles ];
}
for (var n=0; n< jsFiles.length; n++) {
if (!$.require.loadedLib[jsFiles[n]]) {
$.ajax({
type: "GET",
url: jsFiles[n],
success: cBack,
dataType: "script",
cache: eCache,
async: false
});
$.require.loadedLib[jsFiles[n]] = true;
}
}
return $;
};
})(jQuery);
