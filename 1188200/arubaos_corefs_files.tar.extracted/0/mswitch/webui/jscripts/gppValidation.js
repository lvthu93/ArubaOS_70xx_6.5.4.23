;gppValidation = {
check: function(fieldName){
var errors = new Array();
if (this.rules[fieldName]){
var unformatErrors = this.rules[fieldName].apply(this, Array.prototype.slice.call(arguments).slice(1));
errors = this.formatResponse(fieldName, unformatErrors);
}
return errors;
},
rules: {
guest_username: function (value) {
var errors = $.validation.isValid(value, {
notEmpty: { args: []},
betweenTextLenght: { args: [1, 64] },
validchars: { args: []}
});
return errors;
},
guest_password: function(value1, value2) {
var errors = $.validation.isValid(value1, {
notEmpty: { args: []},
equivalent: {args: [value2], message: " The Password and Retype password fields must contain the same values"},
betweenTextLenght: { args: [6, 64]}
});
return errors;
},
guest_fullname: function (value) {
var errors = $.validation.isValid(value, {
betweenTextLenght: { args: [0, 64] }
});
return errors;
},
guest_company: function (value) {
var errors = $.validation.isValid(value, {
betweenTextLenght: { args: [0, 32] }
});
return errors;
},
guest_email: function (value) {
var errors = $.validation.isValid(value, {
email: { args: []}
});
return errors;
},
guest_phone: function (value) {
var errors = $.validation.isValid(value, {
phone: { args: []}
});
return errors;
},
comments: function (value) {
var errors = $.validation.isValid(value, {
betweenTextLenght: { args: [0, 128] }
});
return errors;
},
grantor: function (value) {
var errors = $.validation.isValid(value, {
betweenTextLenght: { args: [0, 64] }
});
return errors;
},
grantor_role: function (value) {
var errors = $.validation.isValid(value, {
betweenTextLenght: { args: [0, 31] }
});
return errors;
},
sponsor_username: function (value) {
var errors = $.validation.isValid(value, {
betweenTextLenght: { args: [0, 64] }
});
return errors;
},
sponsor_fullname: function (value) {
var errors = $.validation.isValid(value, {
betweenTextLenght: { args: [0, 64] }
});
return errors;
},
sponsor_department: function (value) {
var errors = $.validation.isValid(value, {
betweenTextLenght: { args: [0, 64] }
});
return errors;
},
sponsor_email: function (value) {
var errors = $.validation.isValid(value, {
email: { args: [] }
});
return errors;
},
start_date: function (start_value, end_value) {
var errors = new Array ();
this.chekValidDate = function (value) {
var daysOnMonth = new Array (31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31);
part = value.split(' ');
date_part = part[0].split('/');
var year = date_part[2];
var day = date_part[1];
var month = date_part[0];
if ((year % 4) == 0) daysOnMonth[1]++;
if (day> daysOnMonth[month-1]) return false;
else return true;
}
this.getCurTime = function () {
var current_time = new controller_date();
var hour = current_time.getHours()-1;
var minute = current_time.getMinutes();
var year = current_time.getFullYear();
var day = current_time.getDate();
var month = current_time.getMonth();
return month + '/' + day + '/' + year + ' ' + hour + ':' + minute;
}
this.compareDates = function (start_value, end_value) {
if (end_value == "")
return false;
var date1  = new Date(start_value);
var date2  = new Date(end_value);
if (date1 > date2) return true;
else return false;
}
if (this.compareDates(start_value,end_value)) {
errors.push ({field: 'start_date', method: "start_date", message: "Start date should be before end date!"});
}
if (!this.chekValidDate(start_value)) {
errors.push({field: 'start_date', method: "start_date", message: "Start date should not contains wrong days!"});
}
if (!this.chekValidDate(end_value)) {
errors.push({field: 'start_date', method: "start_date", message: "End date should not contains wrong days!"});
}
return errors;
},
optional_field_1: function (value) {
var errors = $.validation.isValid(value, {
betweenTextLenght: { args: [0, 64] }
});
return errors;
},
optional_field_2: function (value) {
var errors = $.validation.isValid(value, {
betweenTextLenght: { args: [0, 64] }
});
return errors;
},
optional_field_3: function (value) {
var errors = $.validation.isValid(value, {
betweenTextLenght: { args: [0, 64] }
});
return errors;
},
optional_field_4: function (value) {
var errors = $.validation.isValid(value, {
betweenTextLenght: { args: [0, 64] }
});
return errors;
}
},
formatResponse: function (fieldName, errors) {
for( var i = 0 ; i < errors.length ; i++ ){
errors[i].field = fieldName;
}
return errors;
}
};
