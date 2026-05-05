
var WIPS = {};
WIPS.Model = {};
WIPS.App = {};
WIPS.Globals = {
menu_items_count        : 6,
xml_path                : '/wizard_xml/',
page_obj                : 'pageObject',
main_table              : 'main_table',
edited_element          : 'div.edited',
class_error_element     : 'input-error',
indicate_empty_value    : '--',
close_button_url        : '/screens/switch/config_switch_general.html',
event_check_table_click : 'checkTableClick',
event_not_check_table   : 'notCheckTable'
};
WIPS.App.definePostLoadGlobals = function() {
WIPS.$sidebar = $('#sidebar');
}
WIPS.App.init = function() {
WIPS.App.definePostLoadGlobals();
WIPS.Page  = new WIPSPage();
$.fn.html_hack();
$(document).preventSelection();
WIPS.App.initPagesEvent();
$(document).keypress(function(e) {
if (e.keyCode == 27) {
var active_table = WIPS.Page.getActiveTable();
if (active_table.length > 0) active_table.editableTable('disableEditTable', false);
}
});
$(document).click(function(e) {
$(e.target).trigger(WIPS.Globals.event_check_table_click);
})
$('#menu-tabs-t .tab').cancelEventBubble();
$('#menu-tabs-t .tab').click(function () {
var current_tab = $(this);
if (current_tab.is('.tab1')) {
var selected_menu_body = '#menu';
var unselect_menu_body = '#help';
} else {
var selected_menu_body = '#help';
var unselect_menu_body = '#menu';
}
$.each(current_tab.siblings(), function() {
$(this).addClass('unselect');
})
current_tab.removeClass('unselect');
$(selected_menu_body).show();
$(unselect_menu_body).hide();
})
$("a.exit").attr("href", WIPS.Globals.close_button_url);
};
WIPS.App.initPagesEvent = function() {
$('#wips_rogue').data(WIPS.Globals.page_obj, new Page_Rogue());
$('#wips_policy').data(WIPS.Globals.page_obj, new Page_Policies());
$('#wips_infrastructure').data(WIPS.Globals.page_obj, new Page_Infrastructure());
$('#wips_intrusion').data(WIPS.Globals.page_obj, new Page_Intrusion());
$('#wips_protection').data(WIPS.Globals.page_obj, new Page_Protection());
$('#finish').data(WIPS.Globals.page_obj, new Page_Finish());
$('#finish_complete').data(WIPS.Globals.page_obj, new Page_Finish_Complete());
$('#loading-panel').remove();
};
WIPS.App.isObjectEmpty = function (obj) {
var found = 0;
$.each(obj, function(i) {
found = i;
});
return found == 0 ? true : false;
};
$(document).ready(WIPS.App.init);
