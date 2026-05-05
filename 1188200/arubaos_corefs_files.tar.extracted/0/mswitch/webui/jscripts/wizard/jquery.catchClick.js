(function($) {
$.fn.catchClick = function(options) {
var settings = {}
settings = $.extend(settings, $.fn.catchClick.defaults, options);
return this.each(function() {
$(this).click(function(oEvent){
if(oEvent && oEvent.stopPropagation)
oEvent.stopPropagation();
else
window.event.cancelBubble = true;
if (!settings.cancelBubble) {
if (settings.throwToParent) {
$(this.parentNode).trigger('click', [this]);
} else {
$(document).trigger('click', [this]);
}
}
});
});
}
$.fn.catchClick.defaults = {
cancelBubble: false,
throwToParent: false
};
})(jQuery);
