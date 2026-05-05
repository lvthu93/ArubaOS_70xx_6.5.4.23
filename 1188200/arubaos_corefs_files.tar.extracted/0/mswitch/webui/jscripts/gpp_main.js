function debug (e, dir) {
if(window.console){
if (dir)
console.dir(e);
else
console.log(e);
}
};
$(document).ready(init);
var USER_DATE_FORMAT = 'M d, Y h:i';
var XML_DATE_FORMAT = 'm/d/Y H:i';
function init () {
url.toLowerCase().indexOf('preview') > 0 ? previewMode = true : previewMode = null;
if (previewMode) {
var errmsg = "Action is not allowed in preview mode!!";
g.addGuest =
g.deleteGuest =
g.modifyGuest =
GppPage.sendEmail =
function(guest) { GppPage.showSystemMessage(errmsg); return true; }
}
var is_chrome = navigator.userAgent.toLowerCase().indexOf('chrome') > -1;
if (($.browser.mozilla) || ($.browser.msie && (parseInt($.browser.version)) > 7) || ($.browser.chrome) || ($.browser.safari) || (is_chrome)){
$(window).resize(setContentHeight);
setContentHeight();
}
GppPage.main();
function setContentHeight () {
$('#content-scroll').height(document.body.clientHeight-100);
}
}
var GppPage = {
maintable: null,
$bodyHeader: null,
$bodyTitle: null,
$bodyContent: null,
$detailsCheckBox: null,
newGuestWindow: null,
newImportWindow: null,
viewGuestWindow: null,
editGuestWindow:null,
printGuestWindow: null,
warning: null,
buttonNewGuest: null,
buttonDelete: null,
buttonPrint: null,
buttonEdit: null,
CONST: {
pagerTreshold: 25
},
main: function () {
GppPage.$detailsCheckBox = $('.show-details :checkbox').check('off');
var data = ArciHelper.setBasicInfo();
GppPage.$bodyHeader = $('#header');
GppPage.$bodyTitle = $('#title');
GppPage.$bodyContent = $('#content');
GppPage.newGuestWindow = $('#new_guest')[0];
GppPage.newImportWindow = $('#new_import')[0];
GppPage.viewGuestWindow = $('#sidebar')[0];
GppPage.editGuestWindow = $('#sidebar-edit')[0];
GppPage.printGuestWindow = $('#print-guest')[0];
GppPage.warning = $('#warning')[0];
GppPage.buttonNewGuest = $('#button_newGuest')[0];
GppPage.buttonImport = $('#button_import')[0];
GppPage.buttonDelete =  $('#button_deleteGuest')[0];
GppPage.buttonPrint =  $('#button_printGuest')[0];
GppPage.buttonEdit = $('#button_editGuest')[0];
GppPage.maintable = $('#maintable')[0];
$(GppPage.maintable).gppGrid();
GppPage.initBlockUI();
DataManager.init();
var guest_id = "";
var cmds        = new Array("arci basic-info");
var crs         = WmsHelper.doCli(cmds, true);
var mainStr     = crs[0].result;
var dataNode    = WebUtil.getResult(JsxwXmlRpc.parseXML(mainStr));
if (dataNode != null) {
guest_id = (dataNode.childNodes[0].hasChildNodes()) ? dataNode.childNodes[0].childNodes[0].nodeValue : "";
}
$('#logout_link').text("Logout "+ guest_id);
$('#logout_link').attr('href', (previewMode ? 'javascript:void(0)' : '/logout.html'));
GppPage.$detailsCheckBox.bind('click', function() {
GppPage.showDetails();
});
this.customDesign();
$(GppPage.buttonNewGuest).button({
handlerClickActive: GppPage.showNew
});
$(GppPage.buttonImport).button({
handlerClickActive: GppPage.showImport
});
$(GppPage.buttonDelete).button({
init_state: 'disabled',
handlerClickActive: GppPage.deleteGuest
});
$(GppPage.buttonPrint).button({
init_state: 'disabled',
handlerClickActive: GppPage.printGuest
});
$(GppPage.buttonEdit).button({
init_state: 'disabled',
handlerClickActive: GppPage.editGuest
});
var a=$('#title a,#title input:visible');
var b =1;
for(var p=0;p<a.length;p++){
$(a[p]).attr('tabindex',b);
b++;
}
$(GppPage.maintable).gppGrid({
handlerSelectRow      : GppPage.showDetails,
handlerDeselectRow    : GppPage.deselectRow
});
GppPage.maintable.gppGrid.construct(DataManager.Field.data, DataManager.Panel.data);
GppPage.maintable.gppGrid.refresh(DataManager.Guest);
$(GppPage.newGuestWindow).GppDialogWindow(DataManager.Panel.getData(), DataManager.Field.getData(), {
typeWindow : 'New',
title      : "New Guest",
handler_close : this.closeAddNewGuestWindow
});
$(GppPage.newImportWindow).GppDialogWindow([],[],{
typeWindow 			: 'Import',
title      			: "Import Guest List",
class_bodyContainer : "import-c",
header_show_icon	: false,
handler_close 		: this.closeImportWindow
});
$(GppPage.printGuestWindow).GppDialogWindow(
{
guest_category: {
detail      : '0x011',
fieldsList  : ['guest_password'],
id          : 'guest_category'
}
},
DataManager.Field.getData(),
{
typeWindow          : 'Print',
title               : "Print info for Guest",
class_bodyContainer : "print-guest-c",
panel_header_show   : false,
handler_close       : this.closePrintGuestWindow,
banner_img          : DataManager.Print.data[0].banner,
policy_text         : DataManager.Print.data[0].policytext
}
);
$(GppPage.editGuestWindow).GppDialogWindow(DataManager.Panel.getData(), DataManager.Field.getData(), {
typeWindow                 : 'Modify',
title                      : "Edit Guest",
handler_close              : this.closeEditGuestWindow,
class_panelContainer       : 'guest_edit' ,
class_dottedContainer      : 'dotted',
class_panelHeaderContainer : 'sidebar-block-header',
class_fieldsContainer      : 'guest_edit_table'
});
$(GppPage.viewGuestWindow).GppDialogWindow(DataManager.Panel.getData(), DataManager.Field.getData(), {
typeWindow                 : 'View',
title                      : "View Detail",
handler_close              : GppPage.hideDetails,
class_wrapContainer        : 'sidebar_wrap',
class_headerContainer      : 'sidebar-header',
class_bodyContainer        : 'sidebar_scroll',
class_panelContainer       : 'guest_info' ,
class_dottedContainer      : 'dotted',
class_panelHeaderContainer : 'sidebar-block-header',
class_fieldsContainer      : 'guest_info_table',
class_footerContainer      : 'sidebar_footer_1',
header_show_close          : true
});
$( GppPage.warning ).warning();
GppPage.disableMouseSelection();
},
closeAddNewGuestWindow: function () {
GppPage.buttonNewGuest.button.setState('active');
GppPage.unBlockUI();
return true;
},
closeImportWindow: function () {
GppPage.buttonImport.button.setState('active');
GppPage.unBlockUI();
return true;
},
closeEditGuestWindow: function () {
GppPage.buttonEdit.button.setState('active');
GppPage.showRightPane('#sidebar-edit');
GppPage.unBlockUI();
return true;
},
showNew: function () {
GppPage.blockUI();
GppPage.newGuestWindow.GppDialogWindow.show();
return true;
},
showImport: function () {
GppPage.blockUI();
GppPage.newImportWindow.GppDialogWindow.show();
return true;
},
editGuest: function () {
var index = GppPage.maintable.gppGrid.getSelectedRowIndex();
if (index == null) {
GppPage.showSystemMessage("Please, select a guest first!");
return;
}
var guestObj = DataManager.Guest.getData()[index];
GppPage.showRightPane('#sidebar-edit', true);
GppPage.editGuestWindow.GppDialogWindow.showGuestEx(guestObj, guestObj['guest_username'], GppPage.getGuestStatusImage(guestObj));
GppPage.editGuestWindow.GppDialogWindow.show();
GppPage.blockUI();
return true;
},
printGuest: function (mode, guestObj) {
var mode = mode || 'Print';
var guestObj = guestObj || {};
switch (mode) {
case 'New':
break;
case 'Modify':
break;
default:
var index = GppPage.maintable.gppGrid.getSelectedRowIndex();
if (index == null) {
GppPage.showSystemMessage("Please, select a guest first!");
return;
}
guestObj = DataManager.Guest.getData()[index];
}
GppPage.printGuestWindow.GppDialogWindow.showGuestEx(guestObj, 'Print info for guest <span class="header-print-name">' + guestObj['guest_username'] + "</span>", GppPage.getGuestStatusImage(guestObj), mode);
GppPage.printGuestWindow.GppDialogWindow.show();
GppPage.blockUI();
},
closePrintGuestWindow: function () {
GppPage.buttonPrint.button.setState('active');
GppPage.unBlockUI();
return true;
},
deleteGuest: function (realDelete) {
var index = GppPage.maintable.gppGrid.getSelectedRowIndex();
if (index == null) {
GppPage.showSystemMessage("Please, select a guest first!");
return;
}
var dataToDelete = DataManager.Guest.getData()[index];
if (typeof(realDelete) == 'undefined') {
GppPage.showConfirm ("Are you sure to delete this Guest?", GppPage.deleteGuest, GppPage.deleteGuest);
}else if (realDelete) {
var r = g.deleteGuest(dataToDelete);
if (r[0] == false) {
GppPage.showSystemMessage('Error: ' + r[1]) ;
} else {
DataManager.Guest.updateData();
GppPage.maintable.gppGrid.refresh(DataManager.Guest);
}
} else {
}
return false;
},
hideDetails: function() {
GppPage.$detailsCheckBox.check('off');
GppPage.showDetails();
},
getGuestStatusImage: function (guestObj) {
var image_src
guestObj['guest_status']=="Yes" ? image_src = '/images/gpp_guest-icon.gif' : image_src = '/images/gpp_guest-icon-disabled.gif';
return image_src;
},
showDetails: function () {
var index = GppPage.maintable.gppGrid.getSelectedRowIndex();
if (index == null) {
GppPage.showRightPane ('#sidebar');
return;
}
if (GppPage.$detailsCheckBox.attr("checked")) {
var guestObj = DataManager.Guest.getData()[index];
GppPage.showRightPane('#sidebar', true);
GppPage.viewGuestWindow.GppDialogWindow.showGuestEx(guestObj, guestObj['guest_username'], GppPage.getGuestStatusImage(guestObj));
GppPage.viewGuestWindow.GppDialogWindow.show();
} else {
GppPage.showRightPane ('#sidebar');
}
GppPage.buttonDelete.button.setState('active');
GppPage.buttonPrint.button.setState('active');
GppPage.buttonEdit.button.setState('active');
},
deselectRow: function () {
GppPage.showDetails();
GppPage.buttonDelete.button.setState('disabled');
GppPage.buttonPrint.button.setState('disabled');
GppPage.buttonEdit.button.setState('disabled');
},
showConfirm: function (question, callbackOK, callbackCancel) {
GppPage.warning.warning.show(question, callbackOK, callbackCancel);
},
showSystemMessage: function (text) {
GppPage.warning.warning.show(text);
},
showRightPane: function (rightPane, display) {
var width = $('body').width();
if (display) {
GppPage.$bodyContent.css('width', width - $(rightPane).width()-2);
$(rightPane).show();
} else {
GppPage.$bodyContent.css('width', width);
$(rightPane).hide();
}
},
customDesign: function () {
var data = DataManager.Header.data[0];
$('#header_banner').attr('src', data["banner"]);
if(data["text"].length > 75){
$('#header_title').text(data["text"].substring(0,75)+"...");
$('#header_title').attr('title', data["text"]);
}else{
$('#header_title').text(data["text"]);
}
$('#header_title').attr('style', 'color:#'+data["textcolor"]);
$('#title .show-details').attr('style', 'color:#'+data["textcolor"]);
$('#title').attr('style', 'background-color:#'+data["bgcolor"]);
},
blockUI: function() {
GppPage.$bodyHeader.block();
GppPage.$bodyTitle.block();
GppPage.$bodyContent.block();
$('#button_deleteGuest').unblock();
},
unBlockUI: function() {
GppPage.$bodyHeader.unblock();
GppPage.$bodyTitle.unblock();
GppPage.$bodyContent.unblock();
},
sendEmail: function(to) {
var guest = GppPage.viewGuestWindow.GppDialogWindow.getCurrentGuest();
var status = GppUtility.sendmail(guest, to);
if (!status[0]) {
GppPage.showSystemMessage (status[1]);
} else {
GppPage.showSystemMessage ("Mail request processed");
}
},
disableMouseSelection: function (targetEl){
function selectElement (element)
{
if (element.tagName.toLowerCase()=='input' || element.tagName.toLowerCase()=='textarea') $(element).focus( function() { this.select();} );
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
},
initBlockUI: function() {
$.blockUI.defaults.message = null
$.blockUI.defaults.fadeOut = 0,
$.blockUI.defaults.overlayCSS.backgroundColor = '#ccc';
$.blockUI.defaults.overlayCSS.opacity = '0.3';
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
