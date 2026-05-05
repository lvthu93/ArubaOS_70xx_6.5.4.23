;$.validation = {
messages : {
maxValue          : "Enter a value less then {1}",
minValue          : "Enter a value more then {1}",
between           : "Enter a value between {1} and {2}",
notEmpty          : "Value cannot be blank",
spaces            : "White spaces not allowed at beginning/end",
maxTextLength     : "String should be max {1} chars long",
betweenTextLenght : "String must be more than {1} and less or equall to {2} characters in length",
equivalent        : "Enter equivalent values",
email             : 'Enter a valid email address',
phone             : 'Use only "0-9", "()", "-", "+"',
validchars        : '% not allowed in username'
},
isValid: function(value, rules, checkAllRule) {
if (typeof(checkAllRule) == 'undefined') checkAllRule = false;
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
if(key == 'phone' && allArgs[0].length > 32){
message = self.getFormatMessage("Guest phone number can not be greater than 32 characters.", allArgs);
}else{
message = self.getFormatMessage(message, allArgs);
}
validationErrors.push({method: key, message: message } );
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
notEmpty: function (value) {
if ( value != null && value.length != 0) return true;
return false;
},
spaces: function (value) {
if (value==$.trim(value)) return true;
return false;
},
maxTextLength: function (value, maxLength) {
if (value.length < maxLength) return true;
return false;
},
betweenTextLenght: function(value, min, max) {
if (value.length == '') return true;
if (value.length >= min && value.length <= max) return true;
},
equivalent: function(value1, value2) {
if (value1 == value2) return true;
return false;
},
email: function(value) {
testresults=true
if (value.length > 0) {
value = value.toLowerCase();
var reg = /^([a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)$/;
if (reg.test(value) == false)
testresults=false;
}
return testresults;
},
validchars: function(value) {
testresults=true
if(value.length > 0) {
var filter = new RegExp(/[%]+/);
if(value.match(filter)) testresults=false
}
return testresults;
},
phone: function(value) {
testresults=true
if (value.length > 0) {
var filter = new RegExp(/^((\+)?[1-9]{1,2})?([-\s\.])?((\(\d{1,4}\))|\d{0,6})(([-\s\.])?[0-9]{1,12}){1,2}$/);
if (!filter.test(value)){
testresults=false;
}
}
return testresults;
}
}
};
