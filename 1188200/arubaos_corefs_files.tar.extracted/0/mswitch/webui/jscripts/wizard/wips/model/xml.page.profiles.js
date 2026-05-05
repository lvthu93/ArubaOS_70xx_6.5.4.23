WIPS.Model.ProfileListProxy = function(callbackSuccess, callbackError, options) {
var settings = $.extend({}, WIPS.Model.ProfileListProxy.defaults, options);
var _parsedData = [];
var _containsData = false;
WIPS.Model.ProfileListProxy.superclass.constructor.apply(this, [ callbackSuccess, callbackError, settings ]);
}
WIPS.Model.ProfileListProxy.defaults = {
url_list : [
"general-profile"
,"unauthorized-device-profile"
,"impersonation-profile"
,"dos-profile"
,"signature-matching-profile"
]
};
extend(WIPS.Model.ProfileListProxy, WIPS.Model.BasicProxy);
$.extend(WIPS.Model.ProfileListProxy.prototype, {
getData: function() {
return this._data;
},
load: function() {
var toSelect =  [ '0', '1' ];
_parsedData = [];
for (var i=0; i<this.o.url_list.length; i++) {
var polName = WIPS.App.Storage.currentPolicy;
var cmd = "show ids " + this.o.url_list[i] +  " '" + polName + "'";
var xml_file = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var tmp_data = $.fn.ParseXmlFile(xml_file,{
toSelect : toSelect,
include_first_field: false
});
_parsedData = _parsedData.concat(tmp_data);
}
if (_parsedData.length > 0)
_containsData = true;
else
_containsData = false;
},
findByKey: function (data, key) {
var value = [];
$.each(data, function(i, pair){
if (pair[0].toLowerCase() == key.toLowerCase()) {
value.push(pair[1]);
}
});
if(key.indexOf("IDS Signature") >=0) {
var tmpKey = key.split(":")[1];
for(var i=0; i<data.length; i++) {
if(data[i][1] == tmpKey) {
value.push("true");
break;
}
}
}
if((key.indexOf("Suspected Rogue Confidence level > 90") >=0) || (key.indexOf("Suspected Rogue Confidence level > 80") >=0)) {
for(var i=0; i<data.length; i++) {
if(data[i][0] == "Suspected Rogue Containment Confidence Level") {
var tmpVal= data[i][1];
if(tmpVal == 80){
if(key.indexOf("Suspected Rogue Confidence level > 80") >=0)
value.push("true");
else if(key.indexOf("Suspected Rogue Confidence level > 90") >=0)
value.push("true");
}
if(tmpVal == 90){
if(key.indexOf("Suspected Rogue Confidence level > 90") >=0)
value.push("true");
}
break;
}
}
}
return value;
},
getValue: function(key) {
return this.findByKey(_parsedData, key);
},
containsData: function() {
return _containsData;
},
getIntrusionData: function (task_list) {
var intrusion_data = {};
var self = this;
var low_profile = "low"
var medium_profile = "medium"
var high_profile = "high"
var profile_data = [];
$.each(task_list, function(a, task){
profile_data[a] = [];
profile_data[a][low_profile] = [];
profile_data[a][medium_profile] = [];
profile_data[a][high_profile] = [];
$.each(task.data_source, function(k, data){
if(data["settings"] == 1)
{
if(profile_data[a][low_profile]) {
profile_data[a][low_profile] = profile_data[a][low_profile] + "|" + data["value"];
}
else {
profile_data[a][low_profile] =  data["value"];
}
} else if(data["settings"] == 2)
{
if(profile_data[a][medium_profile]) {
profile_data[a][medium_profile] = profile_data[a][medium_profile] + "|" + data["value"];
}
else {
profile_data[a][medium_profile] =  data["value"];
}
}
else if(data["settings"] == 3)
{
if(profile_data[a][high_profile]) {
profile_data[a][high_profile] = profile_data[a][high_profile] + "|" + data["value"];
}
else {
profile_data[a][high_profile] =  data["value"];
}
}
});
});
$.each(task_list, function(i, task){
intrusion_data[task.rlist_name] = intrusion_data[task.rlist_name] || [];
var temp_list = [];
var temp_modes = [];
$.each(task.data_source, function(i, data){
var temp = {};
temp["name"]=data["display_str"].toLowerCase();
temp["value"]=data["value"].toLowerCase();
if (self.getValue(data["display_str"])[0] == "true") {
temp["checked"]= true;
temp_list.push(data["value"]);
if ($.inArray(data["settings"], temp_modes)== -1) {
temp_modes.push(data["settings"]);
}
} else {
temp["checked"]= false;
}
intrusion_data[task.rlist_name].push(temp);
});
intrusion_data[task.list_name] = temp_list.join(":");
if (temp_modes.length >= 1) {
var cus_pro = false;
$.each(profile_data, function(z) {
if(z == i){
var low_profile_arr = [];
if(profile_data[z][low_profile]) {
if(profile_data[z][low_profile].length > 0)
low_profile_arr = self.removeSpacesfromArray(profile_data[z][low_profile].split('|'));
}
var medium_profile_arr =  [];
if(profile_data[z][medium_profile]) {
if(profile_data[z][medium_profile].length > 0)
medium_profile_arr = self.removeSpacesfromArray(profile_data[z][medium_profile].split('|'));
}
var high_profile_arr =  [];
if(profile_data[z][high_profile]) {
if(profile_data[z][high_profile].length > 0)
high_profile_arr = self.removeSpacesfromArray(profile_data[z][high_profile].split('|'));
}
if(low_profile_arr.length == temp_list.length) {
if(self.testEqualArray(low_profile_arr, temp_list)) {
intrusion_data[task.custom] = false;
intrusion_data[task.mode] = "Low";
} else {
intrusion_data[task.custom] = true;
intrusion_data[task.mode] = "Off";
}
} else if(low_profile_arr.length > temp_list.length)
{
intrusion_data[task.custom] = true;
intrusion_data[task.mode] = "Off";
} else {
var medium_arr =  medium_profile_arr.concat(low_profile_arr);
if(medium_arr.length == temp_list.length) {
if(self.testEqualArray(medium_arr, temp_list)) {
intrusion_data[task.custom] = false;
intrusion_data[task.mode] = "Medium";
} else {
intrusion_data[task.custom] = true;
intrusion_data[task.mode] = "Off";
}
} else if(medium_arr.length > temp_list.length) {
intrusion_data[task.custom] = true;
intrusion_data[task.mode] = "Off";
} else {
var high_arr =  medium_arr.concat(high_profile_arr);
if(high_arr.length == temp_list.length) {
if(self.testEqualArray(high_arr, temp_list)) {
intrusion_data[task.custom] = false;
intrusion_data[task.mode] = "High";
} else {
intrusion_data[task.custom] = true;
intrusion_data[task.mode] = "Off";
}
} else {
intrusion_data[task.custom] = true;
intrusion_data[task.mode] = "Off";
}
}
}
}
});
} else {
intrusion_data[task.custom] = false;
var val = ["Off", "Low", "Medium", "High"];
intrusion_data[task.mode] = temp_modes[0] ? val[parseInt(temp_modes[0])] : val[0];
}
});
intrusion_data.ssid = $.map(self.getValue("Valid and Protected SSIDs"), function(val) {if (val != "N/A") return [[val]];});
return intrusion_data;
},
removeSpacesfromArray : function(arr){
var new_arr = new Array();
for(var i=0;i<arr.length; i++) {
if(arr[i] != '')
new_arr.push(arr[i]);
}
return new_arr;
},
testEqualArray : function(arr_1, arr_2) {
var equal = arr_1.length == arr_2.length;
if (equal) {
$.each(arr_1, function (foo, val) {
if (!equal) return false;
if ($.inArray(val, arr_2) == -1) {
equal = false;
} else {
equal = true;
}
});
}
return equal;
}
})
