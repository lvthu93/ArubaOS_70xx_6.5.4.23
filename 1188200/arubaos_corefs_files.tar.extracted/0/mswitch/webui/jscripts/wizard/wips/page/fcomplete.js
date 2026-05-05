
function Page_Finish_Complete() {
var self = this;
self.show = function() {
this.initCopy();
}
self.hide = function () {
var isError = false;
return !isError;
}
self.initCopy = function () {
self.start();
}
self.start = function () {
self.$applying_process = $('#content-wrapper #finish_complete #applying_process');
self.$applying_finish  = $('#content-wrapper #finish_complete #applying_finish')
self.$c = $("#content-wrapper #finish_complete");
self.$c.show();
setTimeout(function() {self.applying_process();},3000);
}
self.applying_process = function () {
self.show_applying_result(self.exampleErrorListGenerator());
}
self.exampleErrorListGenerator = function() {
var errorList = unescape(wipsCommandBuilder.errStr).split(",");
var cObj = wipsCommandBuilder.cmdObj;
var errorArr = new Array;
for(var i=0; i<errorList.length; i++) {
var tmpArr = errorList[i].split("##");
if("Item not in list" == tmpArr[1] || "Item already present" == tmpArr[1])
continue;
if(cObj[tmpArr[0]-1].match("cfg-valid-11") != null && tmpArr[1].match("Item") != null)
continue;
errorArr[errorArr.length] = cObj[tmpArr[0]-1] + " : " + tmpArr[1];
}
return errorArr;
}
self.show_errors_log = function (errorList) {
if (errorList.length > 0) {
var error_msg = '';
$.each(errorList, function(e, text) {
error_msg += '<p>' + text + '</p>';
});
$('#error_log').addClass("allowSelection");
$('#error_log').html(error_msg);
$('#error_container').show();
}
}
self.show_applying_result = function (errorList) {
self.show_errors_log(errorList);
$('#finish_sum_disp_switch').toggle(
function () {
$('#finish_sum_disp_switch').text('Hide configuration summary');
$('#finish_complete_summary').show();
},
function () {
$('#finish_sum_disp_switch').text('Show configuration summary');
$('#finish_complete_summary').hide();
}
);
$summary = buildReadable(document);
self.$c.find('.wips_finish_summaryview').addClass("allowSelection");
self.$c.find('.wips_finish_summaryview').append($summary);
self.$applying_process.hide();
self.$applying_finish.show();
}
}
