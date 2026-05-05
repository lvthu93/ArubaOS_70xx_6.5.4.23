function gpp_utility() {
this.cmd_o = {
"prefix":"exit $ local-userdb-guest",
"guest_username":"username",
"guest_password":"password",
"guest_fullname":"guest-fullname",
"guest_company":"guest-company",
"guest_phone":"guest-phone",
"guest_email":"email",
"guest_status":"mode",
"carrier":"",
"wlan":"",
"comments":"comments",
"start_date":"start-time",
"end_date":"expiry time",
"sponsor_username":"sponsor-name",
"sponsor_fullname":"sponsor-fullname",
"sponsor_department":"sponsor-dept",
"sponsor_email":"sponsor-email",
"optional_field_1":"opt-field-1",
"optional_field_2":"opt-field-2",
"optional_field_3":"opt-field-3",
"optional_field_4":"opt-field-4",
"sendto":"send-email",
"sendtoguest":"to-guest",
"sendtosponsor":"to-sponsor"
};
this.mode  = {"add":1, "edit":2, "delete":3};
this.ADD_MODE  = 1;
this.EDIT_MODE = 2;
this.DEL_MODE  = 3;
this.xmlRpc = JsxwXmlRpc.createXMLHttpRequest();
this.xml_url = "/screens/cmnutil/execCommandPostReturnResult.xml";
this.execute = function(mode, obj) {
var error = "";
var cmd_status = this.build_cmd(mode, obj);
if( cmd_status==null ||cmd_status[0] == false) {
return false;
}
var cmd_param = "cmd=" + cmd_status[1];
if(this.xmlRpc == null) {
return new Array(false, "XmlHttpRequest object is not available!");
}
document.body.style.cursor = 'wait';
try {
this.xmlRpc.open("POST", this.xml_url, false);
this.xmlRpc.send(cmd_param);
} catch(e) {
document.body.style.cursor = 'default';
return new Array(false, "Execution failed!");
}
document.body.style.cursor = 'default';
var xDoc = this.xmlRpc.responseXML;
if(xDoc != null) {
var errorNode = xDoc.getElementsByTagName("ERROR");
if(errorNode == null || errorNode.length == 0) {
errorNode = xDoc.getElementsByTagName("error");
}
if(errorNode == null || errorNode.length == 0) {
return new Array(true, "");
}
if(!errorNode[0].hasChildNodes()) {
return new Array(false, "Syntax Error");
} else {
return new Array(false, errorNode[0].firstChild.nodeValue);
}
}
return new Array(true, "");
}
this.is_valid_len = function(str,mode) {
if(mode !=null && mode==this.EDIT_MODE)
{
if(str == null) {
return false;
}
return true;
}
else
{
if(str == null || str.length==0) {
return false;
}
return true;
}
}
this.get_cmd_mapping = function(key) {
var rstr = "";
if(key != null || key.length > 0)
rstr = this.cmd_o[key];
return rstr;
}
this.checkParameter = function (vm) {
if (vm.match(new RegExp(/\\$/))) {
alert("Trailing backslash is not allowed");
return true;
}
return false;
}
this.build_cmd = function(m, o) {
var key="", tstr="";
var cmd = new Array(this.cmd_o["prefix"]);
switch(this.mode[m]) {
case this.ADD_MODE: cmd.push("add"); break;
case this.EDIT_MODE: cmd.push("modify"); break;
case this.DEL_MODE: cmd.push("del"); break;
default:break;
}
key = "guest_username";
if(this.is_valid_len(o[key]) == false) {
return new Array(false, "Invalid username");
}
if(o[key]!=null)
{
o[key]=o[key].replace("\"","\\\"");
}
cmd.push(this.get_cmd_mapping(key) + " \"" + o[key] + "\"");
if(this.mode[m] == this.ADD_MODE ||
this.mode[m] == this.EDIT_MODE) {
if(this.is_valid_len(o[key]) == false) {
return new Array(false, "");
}
key = "guest_password";
if(o[key]!=null)
{
o[key]=o[key].replace("\"","\\\"");
}
if(this.is_valid_len(o[key]) == true) {
cmd.push(this.get_cmd_mapping(key) + " \"" + o[key] + "\"");
}
for(key in o) {
if(o[key]!=null)
{
if(this.checkParameter(o[key]))
return;
}
if(o["comments"] && key=="comments")
{
var commentsStr=o[key].split("\n");
var cStr="";
for(var ii=0;ii<commentsStr.length;ii++)
{
cStr+=commentsStr[ii]+" ";
}
o[key]=cStr;
}
if(key == "guest_username" || key == "guest_password") continue;
if(o[key]!=null)
{
o[key]=o[key].replace("\"","\\\"");
}
if(!this.is_valid_len(o[key],this.mode[m]) || !this.is_valid_len(this.cmd_o[key],this.mode[m])) {
continue;
}
if(key == "start_date" || key == "end_date") {
cmd.push(this.get_cmd_mapping(key) + " " + o[key]);
} else if(key == "guest_status" && this.mode[m] == this.EDIT_MODE) {
if(o[key].toLowerCase().match("yes")) {
cmd.push(this.get_cmd_mapping(key) + " enable");
} else if(o[key].toLowerCase().match("no")){
cmd.push(this.get_cmd_mapping(key) + " disable");
}
} else {
if(this.mode[m] == this.EDIT_MODE && o[key]=="")
cmd.push(this.get_cmd_mapping(key) + " \"" +" " + "\"");
else
cmd.push(this.get_cmd_mapping(key) + " \"" + o[key] + "\"");
}
}
}
return new Array(true, encodeURIComponent(cmd.join(" ")));
}
this.sendmail = function(o, cat) {
var to = cat.replace("_category", "");
var username = o["guest_username"], error="";
var cmd = this.get_cmd_mapping("prefix") + " " + this.get_cmd_mapping("sendto") + " \"";
cmd += username + "\" " + this.get_cmd_mapping("sendto"+to);
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(dataNode != null) {
if((error = WebUtil.isError(dataNode)) != "") {
return new Array(false, error);
}
}
return new Array(true, "");
}
this.check_username = function(str) {
var d = null;
if((d = DataManager.Guest.data) != null) {
for(var i=0; i<d.length; i++) {
if(d[i]["guest_username"] == str) {
return true;
}
}
}
return false;
}
this.genstr = function(usefor) {
var str = "";
switch(usefor) {
case "username":
str = "guest-";
str += RandomStr.generate(null, "num");
break;
case "password":
str = RandomStr.generate(4);
str += RandomStr.generate(4, "num");
break;
default:
str = RandomStr.generate();
str += RandomStr.generate(null, "num");
break;
}
return str;
}
this.generate = function(usefor) {
var rand_str = this.genstr(usefor);
while(this.check_username(rand_str) == true) {
rand_str = this.genstr(usefor);
}
return rand_str;
}
}
var GppUtility = new gpp_utility();
function RandomStr() {
this.charCol = new Array();
this.init = function() {
var numbId = 48;
var numeId = 57;
var charbId = 97;
var chareId = 122;
var charCollection = new Array();
var numCollection = new Array();
for(var i=numbId; i<= numeId; i++)
numCollection = numCollection.concat(String.fromCharCode(i));
for(i=charbId; i<= chareId; i++)
charCollection = charCollection.concat(String.fromCharCode(i));
return new Array(charCollection, numCollection);
}
this.generate = function(maximum, type) {
var index = 0;
var max = (maximum == null) ? 7 : maximum;
if(type && type == "num") index = 1;
else index = 0;
if(this.charCol.length == 0) this.charCol = this.init();
var random = "";
for(var i=0; i<max; i++) {
var id = Math.floor(Math.random()*this.charCol[index].length);
random += this.charCol[index][id];
}
return random;
}
}
var RandomStr = new RandomStr();
function controller_date(isClient) {
var month_mapping = {"Jan":1, "Feb":2, "Mar":3, "Apr":4, "May":5, "Jun":6,
"Jul":7, "Aug":8, "Sep":9, "Oct":10, "Nov":11, "Dec":12};
var obj = {"day":"", "month":1, "date":0,
"hour":0, "minute":0, "second":0, "name":"", "year":0};
if(isClient == true) {
var d = new Date();
obj["month"] = (d.getMonth()+1);
obj["date"] = d.getDate();
obj["hour"] = d.getHours();
obj["minute"] = d.getMinutes();
obj["year"]   = d.getFullYear();
} else {
var cmd = "show clock";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(dataNode != null) {
var row = dataNode.getElementsByTagName("data");
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
var tstr = str.match(new RegExp(/(.*)[\ ]+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[\ ]+(.*)[\ ]+(.*):(.*):(.*)[\ ]+(.*)[\ ]+(.*)/));
if(tstr && tstr.length > 1) {
obj["day"] = RegExp.$1;
obj["month"] = (month_mapping[RegExp.$2]);
var dateStr=RegExp.$3;
if(dateStr.charAt(0)=="0")
obj["date"]  = parseInt(dateStr.charAt(1));
else
obj["date"]  = parseInt(dateStr);
var hourStr=RegExp.$4;
if(hourStr.charAt(0)=="0")
obj["hour"]=parseInt(hourStr.charAt(1));
else
obj["hour"]  = parseInt(hourStr);
var minStr=RegExp.$5;
if(minStr.charAt(0)=="0")
obj["minute"]  = parseInt(minStr.charAt(1));
else
obj["minute"]  = parseInt(minStr);
var secStr=RegExp.$6;
if(secStr.charAt(0)=="0")
obj["second"]  = parseInt(secStr.charAt(1));
else
obj["second"]  = parseInt(secStr);
obj["name"]  = RegExp.$7;
obj["year"]  = parseInt(RegExp.$8);
}
}
}
}
this.getHours = function() {
return obj["hour"];
}
this.getMinutes = function() {
return obj["minute"];
}
this.getFullYear = function() {
return obj["year"];
}
this.getDate = function() {
return obj["date"];
}
this.getMonth = function() {
return obj["month"];
}
this.getStruct = function() {
return obj;
}
}
function gpp_utility_demo() {
this.usr_o = null;
this.init = function() {
this.create_dummy_data();
}
this.create_dummy_data = function() {
var key="", i=0, mili;
var dobj = new Date();
mili = dobj.getUTCMilliseconds();
for(key in GppUtility.cmd_o) {
if(key == "prefix") continue;
if(key == "carrier") break;
if(key == "guest_status") {
this.user_o[key] = "enable";
} else {
this.user_o[key] = key+"_"+mili;
}
}
}
this.run = function(o) {
var status = new Array()
if(this.user_o == null) {
this.user_o = new Array();
this.init();
}
if(o["add"]) {
status = GppUtility.execute("add", this.user_o);
if(status[0] == false) {
alert("GPP Utility Demo Error: "+status[1]);
}
var xxx = 0;
}
if(o["edit"]) {
status = GppUtility.execute("edit", this.user_o);
if(status[0] == false) {
alert("GPP Utility Demo Error: "+status[1]);
}
var yyy = 0;
}
if(o["delete"]) {
status = GppUtility.execute("delete", this.user_o);
if(status[0] == false) {
alert("GPP Utility Demo Error: "+status[1]);
}
var zzz = 0;
}
}
this.run_random = function() {
var uname = GppUtility.generate("username");
alert("GPP Utility Demo, generated username: "+uname);
return;
}
this.run_clock = function() {
var date, month, year, hour, minute, obj;
var d = new controller_date();
date = d.getDate();
month = d.getMonth();
year = d.getFullYear();
hour = d.getHours();
minute = d.getMinutes();
obj  = d.getStruct();
var xxx = 0;
}
}
var GppUtilityDriver = new gpp_utility_demo();
