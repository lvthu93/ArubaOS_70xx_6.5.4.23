;(function($) {
$.fn.allowSelection = function(options) {
return this.each(function() {
$(this).bind('mousedown',function(oEvent){
if(oEvent && oEvent.stopPropagation)
oEvent.stopPropagation();
else
window.event.cancelBubble = true;
});
});
}
})(jQuery);
