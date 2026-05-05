(function($) {
var init = false;
var cash = [];
$.fn.clickAway = function(options) {
var settings = {
};
settings = $.extend(settings, options);
if (!init) {
$(document).bind('click',function(e, target){
var target = target || e.target;
for (var i = 0; i < cash.length; i++) {
if (target != cash[i][0]) {
cash[i].trigger('clickAway');
}
}
});
}
init = true;
return this.each(function() {
var $e = $(this);
cash.push($e);
});
};
})(jQuery);
