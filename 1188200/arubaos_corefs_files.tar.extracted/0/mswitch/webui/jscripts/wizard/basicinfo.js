var ntp_list =false;
function basicinfo(){
this.htmlStr = null;
this.adminflag=(isfactoryDefault);
this.enableflag=(isfactoryDefault);
this.minpwdlen = (is_fipsmode)?6:6;
this.sw_roleinfo = "standalone";
this.hide_adminpwd = false;
this.tznames = new Array("IDLW","SST","HST","AKST","PST","MST","CST","EST","AST","NFT","BST","FST","WAT","GMT","CET","EET","MSK","IST","GST","AFT","PKT","IST","NPT","BTT","MMT","THA","CCT","JST","ACST","AEST","NCT","NZT","TOT");
this.show_dt  = true;
this.getRemoteNodeData = function(what) {
var htmlTable          = "";
var countryCodeSelectBox = this.getCountryCodeSelectBox();
var timezoneTable        = this.getTimezoneTable();
var dateTable            = this.getDateTable("date");
var timeTable            = this.getDateTable("time");
var countryCodeRow     = "<tr> <td> Country code: </td>  <td> " + countryCodeSelectBox + " </td> </tr>";
var timeZoneRow        = "<tr> <td> Timezone:     </td>  <td> " + timezoneTable   + " </td> </tr>";
var dateRow            = "<tr> <td> Date:         </td>  <td> " + dateTable            + " </td> </tr>";
var timeRow            = "<tr> <td> Time:         </td>  <td> " + timeTable            + " </td> </tr>";
htmlTable          = "<table>" + countryCodeRow + timeZoneRow + dateRow + timeRow + "</table>";
var basicInfoObject    = new Object();
basicInfoObject["countrycode"] = countryCodeSelectBox;
basicInfoObject["timezone"]    = timezoneTable;
basicInfoObject["date"]        = dateTable;
basicInfoObject["time"]        = timeTable;
return basicInfoObject;
}
this.getCountryCodeSelectBox = function() {
var countryCodeSelectBox = "<select name='countryCode'>";
var slctcountcode        = SetupWizard.getDataValue("countrycode");
var countrycodeXml       = SetupWizard.getDataSrcNode("country");
for(var i=0;i<countrycodeXml.childNodes.length;i++){
if(countrycodeXml.childNodes[i].nodeType == 1){
var tmpValue = countrycodeXml.childNodes[i].firstChild.nodeValue;
countryCodeSelectBox += "<option value='"+tmpValue+"'";
if(tmpValue == slctcountcode)
countryCodeSelectBox += "selected";
countryCodeSelectBox += ">"+tmpValue+"</option>";
}
}
countryCodeSelectBox += "</select>";
return countryCodeSelectBox;
}
this.getTimezoneTable = function() {
var timezoneTable = "";
var defTimezone= null;
var str = "<tr>";
if (defTimezone && defTimezone.length>0) {
var regexp=new RegExp("([A-Z]*)(.*) (.*)");
var tzval=defTimezone.match(regexp);
var gmtos=0 - (parseInt(tzval[2])*60+parseInt(tzval[3]));
str += "<td>"+TimeZoneInput('todaytz', tzval[1], gmtos)+"</td>";
} else
str += "<td>"+TimeZoneInput('todaytz')+"</td>";
str += "</tr>";
timezoneTable = "<table> " + str + "</table>";
return timezoneTable;
}
this.adjustTimezoneField = function() {
document.getElementById('todaytz_Offset_ID').style.vAlign='middle';
if (isfactoryDefault)
WebUtil.sortOptions(document.getElementsByName("countryCode")[0]);
var tzElName = 'tz1_1_select';
$('#todaytz_TZName_ID').hide().parent().append("<select id='"+tzElName+"'></select>")
$tzEl = $('#'+tzElName);
$gmtTzEl = $('#todaytz_Offset_ID');
for (var i=0; i<this.tznames.length; i++) {
var seltz = "";
seltz = (this.tznames[i].toLowerCase() == tzname.toLowerCase() )?'selected':"";
$tzEl.append("<option "+seltz+" >"+this.tznames[i]+"</option>")
}
var self = this;
if(tzname != "")
this.setTZ($tzEl[0],$gmtTzEl[0]);
else
this.setTZ($gmtTzEl[0],$tzEl[0]);
$gmtTzEl.change (function () {self.setTZ($gmtTzEl[0], $tzEl[0])});
$tzEl.change (function () {self.setTZ($tzEl[0], $gmtTzEl[0])});
}
this.getDateTable = function(which) {
var dateRow = "<tr>";
var timeRow = "<tr>";
var defDate="", defTime="", defTimezone="", cDate="", cTime="";
defDate=SetupWizard.getDataValue("date");
defTime=SetupWizard.getDataValue("time");
defTimezone=SetupWizard.getDataValue("timezone");
if(isfactoryDefault || (defDate.length && defTime.length)) {
tzname = defTimezone.split(" ")[0];
} else {
var rday, rmonth, rdate, rhour, rmin, rsec, rname, ryear, tzhour, tzmin;;
var wz_timezone  = SetupWizard.getDataValue("timezone");
var raw_datetime = SDModel.getRawDataByAttrName("cmd", "show clock");
var raw_timezone = SDModel.getRawDataByAttrName("cmd", "show clock timezone");
var dt_obj = CommandBuilder.parseOutput(raw_datetime);
var tz_obj = CommandBuilder.parseOutput(raw_timezone);
var dt_pattern = new RegExp(/(.*)[\ ]+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[\ ]+(.*)[\ ]+(.*):(.*):(.*)[\ ]+(.*)[\ ]+(.*)/);
var tz_pattern1 = new RegExp(/clock timezone ([a-zA-Z]*) (.*) (.*)/);
var tz_pattern2 = new RegExp(/clock timezone (.*) (.*)/);
var tz_pattern3 = new RegExp(/(.*) (.*) (.*)/);
for(var dt_i=0; dt_i<dt_obj.data.length; dt_i++) {
if(dt_obj.data[dt_i].match(dt_pattern)) {
rday   = RegExp.$1;
rmonth = RegExp.$2;
rdate  = RegExp.$3;
rhour  = RegExp.$4;
rmin   = RegExp.$5;
rsec   = RegExp.$6;
rname  = RegExp.$7;
ryear  = RegExp.$8;
}
}
if(wz_timezone.length > 0) {
if(wz_timezone.match(tz_pattern3)) {
tzname = RegExp.$1;
tzhour = RegExp.$2;
tzmin  = RegExp.$3;
}
} else {
for(var tz_i=0; tz_i<tz_obj.data.length; tz_i++) {
var tz_str = WebUtil.trimString(tz_obj.data[tz_i]);
if(tz_str.match(tz_pattern1)) {
tzname = RegExp.$1;
tzhour = RegExp.$2;
tzmin  = RegExp.$3;
} else if(tz_str.match(tz_pattern2)) {
tzname = RegExp.$1;
tzhour = RegExp.$2;
tzmin  = "0";
}
}
}
defDate = ryear +" "+ rmonth +" "+ rdate;
defTime = rhour +" "+rmin +" "+rsec;
defTimezone = tzname+tzhour+" "+tzmin;
cTime = defTime.replace(new RegExp(" ", "g"), ":");
cDate = this.fmtDate(defDate);
}
if(this.show_dt) {
var dtopt=SetupWizard.getDataValue("datetime_opt");
dateRow += "<td>";
dateRow += "<table cellpadding=0 cellspacing=0><tr>";
dateRow += "<td id='settime' nowrap>";
if (defDate && defDate.length>0) {
var cDate = this.fmtDate(defDate);
dateRow += DateInput('todaydate', true, 'MM/DD/YYYY', cDate);
} else
dateRow += DateInput('todaydate', true, 'MM/DD/YYYY');
dateRow += "</td>";
timeRow += "<td><table cellpadding=0 cellspacing=0><tr>  <td id='settime-hour' class='calselect'>";
if (defTime && defTime.length>0) {
var defTimeVal = defTime.split(" ");
defTime=new Object();
defTime.hour=defTimeVal[0];
defTime.min=defTimeVal[1];
defTime.sec=defTimeVal[2];
timeRow += ""+TimeInput('todaytime', true, defTime);
} else
timeRow += ""+TimeInput('todaytime', true);
timeRow += "</td> </tr> </table> </td> </tr>";
dateRow += "</tr></table>";
dateRow += "</td></tr>";
}
var table = "";
if(which == "date") {
table = "<table>" + dateRow + "</table>";
} else {
table = "<table>" + timeRow + "</table>";
}
return table;
}
this.populateNTP =function(){
var xDoc = SDModel.getRawDataByAttrName("cmd", "show ntp servers brief");
var x_obj = CommandBuilder.parseOutput(xDoc);
if (!x_obj.data || x_obj.data.length == 0)
return
for (var i = 0 ; i  < x_obj.data.length; i++){
var ip = $.trim(x_obj.data[i]).split('server ')[1],
ntpIpAddr = WebUtil.validateIP(WebUtil.trimString(ip));
if(ntpIpAddr.length == 0) {
SetupWizard.setRowDataValue(-1, "ntp_entries",{'server_ip':WebUtil.trimString(ip)}, null, false);
}
}
}
this.init = function(){
var tzname="";
if(!isfactoryDefault) {
if(!ntp_list)
this.populateNTP();
this.sw_roleinfo = SetupWizard.getDataValue("mode");
if(this.sw_roleinfo == "local") {
this.show_dt = false;
}
}
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
str += "<form style='margin-top:2px;'><table border=0 class='wizard-datatable' cellspacing=0px cellpadding=0 ><tbody>";
str += "<tr height='23px' class='wizard-labelcell'><td >Name:</td>";
str += "<td ><input type='text' class='text'; name='swtName' ";
var basicinfoXml = SetupWizard.getDataNode("basic_info");
var sz = SetupWizard.getMaxSize('name', basicinfoXml);
if (sz!=null)
str += " maxlength='"+ sz +"' ";
str += "value=''></td></tr>";
if (isfactoryDefault) {
str += "<tr height='23px' class='wizard-labelcell'><td>Country Code:</td>";
str += "<td><select name='countryCode'>";
var slctcountcode = SetupWizard.getDataValue("countrycode");
var countrycodeXml = SetupWizard.getDataSrcNode("country");
var dataSrc = SetupWizard.getDataSrcNode("cc_restricted").parentNode;
var isCountryRestricted = SetupWizard.getDataValue('cc_restricted', dataSrc);
for(var i=0;i<countrycodeXml.childNodes.length;i++){
if(countrycodeXml.childNodes[i].nodeType == 1){
var tmpValue = countrycodeXml.childNodes[i].firstChild.nodeValue;
if(isCountryRestricted && tmpValue === 'US') {
var usTerritory = ["US","AS","FM","GU","MH","PR","VI","MP"], usTerritoryLen = usTerritory.length;
for(var c = 0; c < usTerritoryLen; c++) {
str += "<option value='"+usTerritory[c]+"'";
if(usTerritory[c] == slctcountcode)
str += "selected";
str += ">"+usTerritory[c]+"</option>";
}
} else {
str += "<option value='"+tmpValue+"'";
if(tmpValue == slctcountcode)
str += "selected";
str += ">"+tmpValue+"</option>";
}
}
}
str += "</select>";
str += "</td></tr>";
}
if(!this.hide_adminpwd) {
str +="<tr height='11px'><td colspan=2 class='dot-bottom-border'>&nbsp;</td></tr>";
str +="<tr height='11px'><td></td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>Password for user \"Admin\":</td>";
str += "<td><input type='password' name='adminpass' ";
if (!isfactoryDefault) {
str += "onchange='SetupWizard.currPanelFunc.setAdminFlag()' ";
}
var sz = SetupWizard.getMaxSize('admin_pass', basicinfoXml);
if (sz!=null)
str += " maxlength='"+ sz +"' ";
str += "value=''/>&nbsp;";
str += "&nbsp;"+this.minpwdlen+"-"+sz+" characters </td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>Retype:</td>";
str += "<td><input type='password' name='ret_adminpass' ";
if (sz!=null)
str += " maxlength='"+ sz +"' ";
str += "value=''/>";
str +="<tr height='15px'><td></td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>Password for Enable Mode:</td>";
str += "<td><input type='password' name='enablepass' ";
if (!isfactoryDefault) {
str += "onchange='SetupWizard.currPanelFunc.setEnableFlag()' ";
}
var sz = SetupWizard.getMaxSize('enable_pass', basicinfoXml);
if (sz!=null)
str += " maxlength='"+ sz +"' ";
str += "value=''/>&nbsp;";
str += "&nbsp;"+this.minpwdlen+"-"+sz+" characters </td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>Retype:</td>";
str += "<td><input type='password' name='ret_enablepass' ";
if (sz!=null)
str += " maxlength='"+ sz +"' ";
str += "value=''/></td></tr>";
str +="<tr height='11px'><td colspan=2 class='dot-bottom-border'>&nbsp;</td></tr>";
str +="<tr height='11px'><td></td></tr>";
}
str += "<tr height='20px' class='wizard-labelcell'><td>Timezone:</td>";
if (defTimezone && defTimezone.length>0) {
var regexp=new RegExp("([A-Z]*)(.*) (.*)");
var tzval=defTimezone.match(regexp);
var gmtos=0 - (parseInt(tzval[2])*60+parseInt(tzval[3]));
str += "<td>"+TimeZoneInput('todaytz', tzval[1], gmtos)+"</td>";
} else
str += "<td>"+TimeZoneInput('todaytz')+"</td>";
str += "</tr>";
if(this.show_dt) {
str += "<tr class='wizard-labelcell' height='28px'><td style='vertical-align:middle'>Date & Time:</td>";
}
var defDate="", defTime="", defTimezone="", cDate="", cTime="";
defDate=SetupWizard.getDataValue("date");
defTime=SetupWizard.getDataValue("time");
defTimezone=SetupWizard.getDataValue("timezone");
if(isfactoryDefault || (defDate.length && defTime.length)) {
tzname = defTimezone.split(" ")[0];
} else {
var rday, rmonth, rdate, rhour, rmin, rsec, rname, ryear, tzhour, tzmin;;
var wz_timezone  = SetupWizard.getDataValue("timezone");
var raw_datetime = SDModel.getRawDataByAttrName("cmd", "show clock");
var raw_timezone = SDModel.getRawDataByAttrName("cmd", "show clock timezone");
var dt_obj = CommandBuilder.parseOutput(raw_datetime);
var tz_obj = CommandBuilder.parseOutput(raw_timezone);
var dt_pattern = new RegExp(/(.*)[\ ]+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[\ ]+(.*)[\ ]+(.*):(.*):(.*)[\ ]+(.*)[\ ]+(.*)/);
var tz_pattern1 = new RegExp(/clock timezone ([a-zA-Z]*) (.*) (.*)/);
var tz_pattern2 = new RegExp(/clock timezone (.*) (.*)/);
var tz_pattern3 = new RegExp(/(.*) (.*) (.*)/);
for(var dt_i=0; dt_i<dt_obj.data.length; dt_i++) {
if(dt_obj.data[dt_i].match(dt_pattern)) {
rday   = RegExp.$1;
rmonth = RegExp.$2;
rdate  = RegExp.$3;
rhour  = RegExp.$4;
rmin   = RegExp.$5;
rsec   = RegExp.$6;
rname  = RegExp.$7;
ryear  = RegExp.$8;
}
}
if(wz_timezone.length > 0) {
if(wz_timezone.match(tz_pattern3)) {
tzname = RegExp.$1;
tzhour = RegExp.$2;
tzmin  = RegExp.$3;
}
} else {
for(var tz_i=0; tz_i<tz_obj.data.length; tz_i++) {
var tz_str = WebUtil.trimString(tz_obj.data[tz_i]);
if(tz_str.match(tz_pattern1)) {
tzname = RegExp.$1;
tzhour = RegExp.$2;
tzmin  = RegExp.$3;
} else if(tz_str.match(tz_pattern2)) {
tzname = RegExp.$1;
tzhour = RegExp.$2;
tzmin  = "0";
}
}
}
defDate = ryear +" "+ rmonth +" "+ rdate;
defTime = rhour +" "+rmin +" "+rsec;
defTimezone = tzname+tzhour+" "+tzmin;
cTime = defTime.replace(new RegExp(" ", "g"), ":");
cDate = this.fmtDate(defDate);
}
if(this.show_dt) {
var dtopt=SetupWizard.getDataValue("datetime_opt");
str += "<td>";
str += "<table cellpadding=0 cellspacing=0 class='basiclabelvalue_allign'><tr><td nowrap>";
str += "<label class='alignlabel'>";
str += "<input type='radio' class='radio' name='datetime_opt' onclick='SetupWizard.currPanelFunc.changeDateTimeOpt(0)' ";
str += (dtopt == "0"||dtopt == "-1")?"checked":"";
str += "/>Set time to:</label></td>";
str += "<td id='settime' nowrap>";
if (defDate && defDate.length>0) {
var cDate = this.fmtDate(defDate);
str += DateInput('todaydate', true, 'MM/DD/YYYY', cDate);
} else
str += DateInput('todaydate', true, 'MM/DD/YYYY');
str += "</td><td id='settime-hour' class='calselect'>";
if (defTime && defTime.length>0) {
var defTimeVal = defTime.split(" ");
defTime=new Object();
defTime.hour=defTimeVal[0];
defTime.min=defTimeVal[1];
defTime.sec=defTimeVal[2];
str += ""+TimeInput('todaytime', true, defTime);
} else
str += ""+TimeInput('todaytime', true);
str += "</td></tr></table>";
str += "</td></tr>";
str += "<tr class='wizard-labelcell' height = '25px'><td></td>";
str += "<td>";
str += "<table cellpadding=0 cellspacing=0 class='basiclabelvalue_allign'><tr><td>";
str += "<label class='alignlabel'>";
str += "<input type='radio' class='radio' id='datetime' name='datetime_opt' onclick='SetupWizard.currPanelFunc.changeDateTimeOpt(1)' ";
str += (dtopt == "1")?"checked":"";
str += "/>Get time from NTP server:</label></td>";
str += "<td><input type='text' name='ntp_server' disabled='true' style='margin-top:1px;background-color:#ECE9D8;'";
var configuredNtpServer = $.trim(SetupWizard.getDataValue("ntp_server")).split(" ")[0],
ntpAddr = WebUtil.validateIP(WebUtil.trimString(configuredNtpServer)),
confNtp = ntpAddr.length == 0 ? configuredNtpServer : "";
str += "value='"+confNtp+"'";
str += "/></td></tr></table>";
str += "</td></tr>";
str +="<tr height='10px'><td></td></tr>";
}
if(is_fipsmode) {
var tmp_fips_mode = SetupWizard.getDataValue("en_fips_mode");
str +="<tr height='10px'><td></td></tr>"
str += "<tr height='20px' class='wizard-labelcell'><td>"+SetupWizard.getMenuValue("en_fips_cfg_txt");
str += "</td><td><label id='en_fips_cfg_yes'>";
str += "<input type='radio' class='radiocheckbox' name='en_fips_cfg' ";
str += (tmp_fips_mode == "Enabled") ? "checked" : "";
str += " />&nbsp;Enable</label>&nbsp;";
str += "<label id='en_fips_cfg_no'><input type='radio' class='radiocheckbox' ";
str += (tmp_fips_mode == "Disabled") ? "checked" : "";
str += " name='en_fips_cfg' />&nbsp;Disable</label></td></tr>";
}
str += "<tr><td><input type=hidden name='setup_date'>";
str += "<input type=hidden name='setup_time'>";
str += "<input type=hidden name='setup_timezone'></td></tr>";
str += "</tbody></table></form>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
vm = document.getElementsByName("swtName")[0];
vm.value = SetupWizard.getDataValue('name');
if(!this.hide_adminpwd) {
vm = document.getElementsByName("adminpass")[0];
vm.value = SetupWizard.getDataValue('admin_pass');
vm = document.getElementsByName("ret_adminpass")[0];
vm.value = SetupWizard.getDataValue('admin_pass');
vm = document.getElementsByName("enablepass")[0];
vm.value = SetupWizard.getDataValue('enable_pass');
vm = document.getElementsByName("ret_enablepass")[0];
vm.value = SetupWizard.getDataValue('enable_pass');
}
document.getElementById('todaytz_Offset_ID').style.vAlign='middle';
if (isfactoryDefault)
WebUtil.sortOptions(document.getElementsByName("countryCode")[0]);
if(this.show_dt) {
initDateInput('todaydate');
this.changeDateTimeOpt(eval(dtopt), true);
}
var tzElName = 'tz1_1_select';
$('#todaytz_TZName_ID').hide().parent().append("<select id='"+tzElName+"'></select>")
$tzEl = $('#'+tzElName);
$gmtTzEl = $('#todaytz_Offset_ID');
for (var i=0; i<this.tznames.length; i++) {
var seltz = "";
seltz = (this.tznames[i].toLowerCase() == tzname.toLowerCase() )?'selected':"";
$tzEl.append("<option "+seltz+" >"+this.tznames[i]+"</option>")
}
var self = this;
if(tzname != "")
this.setTZ($tzEl[0],$gmtTzEl[0]);
else
this.setTZ($gmtTzEl[0],$tzEl[0]);
$gmtTzEl.change (function () {self.setTZ($gmtTzEl[0], $tzEl[0])});
$tzEl.change (function () {self.setTZ($tzEl[0], $gmtTzEl[0])});
}
this.setTZ = function (source, dest) {
dest.options.selectedIndex = source.options.selectedIndex;
}
this.setAdminFlag = function() {
this.adminflag=true;
}
this.setEnableFlag = function() {
this.enableflag=true;
}
this.fmtDate = function(dateStr) {
var moObj = dateStr.match(/(.*) (.*) (.*)/);
var year = moObj[1];
var month = this.convertStrToMonth(moObj[2]);
var day  = moObj[3];
return (month+"/"+day+"/"+year);
}
this.changeDateTimeOpt = function(val, isInit) {
SetupWizard.clearerrmsg();
var vm1 = document.getElementsByName("ntp_server")[0];
var settime = document.getElementById("settime");
var cinput = settime.getElementsByTagName("input");
var cselect = settime.getElementsByTagName("select");
var ca = settime.getElementsByTagName("a");
var settime_hour = document.getElementById('settime-hour')
var hourselect = settime_hour.getElementsByTagName('select');
if(!isInit) vm1.value="";
vm1.disabled=(val==0||val==-1);
vm1.style.background=(val==0)?"#ECE9D8":"#FFFFFF";
if(val == 0||val==-1) {
vm1.value = "";
}
for ( var i = 0; i < hourselect.length; i++){
hourselect[i].disabled =(val==1)
}
for (var i=0; i<cinput.length; i++) {
cinput[i].disabled=(val==1);
}
for (var i=0; i<cselect.length; i++) {
cselect[i].disabled=(val==1);
}
for (var i=0; i<ca.length; i++) {
ca[i].href=(val==1)?"javascript:void(0);":"javascript:todaydate_Object.show()";
}
}
this.validate = function(){
var basicinfo = SetupWizard.getDataNode("basic_info");
var swtName = document.getElementsByName("swtName")[0];
var minlen = SetupWizard.getMinSize("name", basicinfo);
if (swtName.value.length < minlen)  {
SetupWizard.errmsg("System Name should be at least "+minlen+" character long", swtName);
swtName.select();
return;
}
if (swtName.value.match(/[\\\/<>|+$&\(\)\;\?\'\"\*]+/)) {
SetupWizard.errmsg("System Name should not have these characters \\/\"\'<>|+\$&()?*; .", swtName);
swtName.select();
return;
}
if (WebUtil.checkInvalidPasswd(swtName, true)) {
swtName.select();
return;
}
if(!this.hide_adminpwd) {
var elm_adminpwd1 = document.getElementsByName("adminpass")[0];
var elm_adminpwd2 = document.getElementsByName("ret_adminpass")[0];
var elm_enablepwd1 = document.getElementsByName("enablepass")[0];
var elm_enablepwd2 = document.getElementsByName("ret_enablepass")[0];
if (elm_adminpwd1.value!=elm_adminpwd2.value)
{
SetupWizard.errmsg("Admin passwords do not match", elm_adminpwd1);
elm_adminpwd1.select();
return false;
}
if (elm_adminpwd1.value.length < this.minpwdlen)
{
SetupWizard.errmsg("Admin password must be at least "+this.minpwdlen+" characters", elm_adminpwd1);
elm_adminpwd1.select();
return false;
}
if (elm_enablepwd1.value!=elm_enablepwd2.value)
{
SetupWizard.errmsg("Enable passwords do not match", elm_enablepwd1);
elm_enablepwd1.select();
return false;
}
if (elm_enablepwd1.value.length < this.minpwdlen)
{
SetupWizard.errmsg("Enable password must be at least "+this.minpwdlen+" characters", elm_enablepwd1);
elm_enablepwd1.select();
return false;
}
if (elm_enablepwd1.value.match(/[\ \@\?]/))
{
SetupWizard.errmsg("Enable password must not contain space, '?' and '@' character",elm_enablepwd1);
elm_enablepwd1.select();
return false;
}
if (WebUtil.checkInvalidPasswd(elm_adminpwd1, true)) {
elm_adminpwd1.select();
return;
}
if (WebUtil.checkInvalidPasswd(elm_enablepwd1, true)) {
elm_enablepwd1.select();
return;
}
}
if(this.show_dt) {
var dtopt=(document.getElementsByName('datetime_opt')[0].checked)?"0":"1";
if (dtopt==1) {
vm=document.getElementsByName("ntp_server")[0];
var trimmed_ip = WebUtil.trimString(vm.value);
var errmsg = "";
if(!trimmed_ip) {
errmsg = "Enter a Valid IP Address";
} else {
var ipv4addr = WebUtil.validateIP(WebUtil.trimString(vm.value));
var ipv6addr = WebUtil.validateIPv6(WebUtil.trimString(vm.value));
if(ipv4addr.length == 0 || ipv6addr.length == 0)
return true;
else
errmsg = "Not a Valid IPv4/IPv6 Address";
}
if (errmsg.length>0) {
SetupWizard.errmsg(errmsg, vm);
vm.select();
return false;
}
}
}
vm=document.getElementsByName("setup_timezone")[0];
osvm=document.getElementById("todaytz_Offset_ID");
tzvm=document.getElementById("todaytz_TZName_ID");
tzvm.value=this.tznames[osvm.options.selectedIndex];
var tzval=0-parseInt(osvm.value);
vm.value="GMT";
if (tzvm.value==null || tzvm.value.length<3 || tzvm.value.length>5 || tzvm.value.match('[^A-Z]')) {
SetupWizard.errmsg("Time Zone name should be three to five characters long and in upper case and contains all alphabet", tzvm);
tzvm.select();
return false;
}
vm.value=tzvm.value+" ";
if (tzval>=0) {
vm.value += "+"+Math.floor(tzval/60)+" "+tzval%60
} else {
vm.value += Math.ceil(tzval/60)+" "+tzval%60
}
if(this.show_dt) {
var hvm=document.getElementById("todaytime_Hour_ID");
var mvm=document.getElementById("todaytime_Min_ID");
var svm=document.getElementById("todaytime_Sec_ID");
var datevm=document.getElementsByName("todaydate")[0];
var timestr=hvm.value+":"+mvm.value+":"+svm.value;
var utcObj = this.getDateStruct(new Date(datevm.value).toString());
var datevmObj = datevm.value.split("/");
var datevmYear = parseInt(datevmObj[2]);
if(isNaN(datevmYear) || datevmYear < 2003 || datevmYear > 2037) {
SetupWizard.errmsg("Please enter a valid year, range: 2003-2037", null);
return false;
}
var newday = new Date(datevm.value+","+timestr);
vm=document.getElementsByName("setup_time")[0];
vm.value=hvm.value+" "+mvm.value+" "+svm.value;
vm=document.getElementsByName("setup_date")[0];
vm.value=utcObj["year"]+" "+utcObj["month"]+" "+utcObj["date"];
}
return true;
}
this.getDateStruct = function(utcStr) {
var obj = new Array();
if(utcStr.match(new RegExp(/(.*) (.*) (.*) (.*) (.*):(.*):(.*) (.*) \((.*)\)/))) {
obj["day"]      = RegExp.$1;
obj["month"]    = this.convertMonthToStr((this.convertStrToMonth(RegExp.$2)).toString());
obj["date"]     = RegExp.$3;
obj["year"]     = RegExp.$4;
obj["hour"]     = RegExp.$5;
obj["minute"]   = RegExp.$6;
obj["second"]   = RegExp.$7;
obj["timezone"] = RegExp.$8;
obj["tzstr"]    = RegExp.$9;
} else if(utcStr.match(new RegExp(/(.*) (.*) (.*) (.*):(.*):(.*) (.*) (.*)/))) {
obj["day"]      = RegExp.$1;
obj["month"]    = this.convertMonthToStr((this.convertStrToMonth(RegExp.$2)).toString());
obj["date"]     = RegExp.$3;
obj["hour"]     = RegExp.$4;
obj["minute"]   = RegExp.$5;
obj["second"]   = RegExp.$6;
obj["tzstr"]    = RegExp.$7;
obj["year"]     = RegExp.$8;
return obj;
}
return obj;
}
this.adjustGmt = function(dtStr, tzVal, key) {
var rDateStr = "", localOffset=0, utc=0, mtzVal;
switch(key) {
case "to":
var lObj = new Date(dtStr);
var hrMgmt = (tzVal/60) - (0 - lObj.getTimezoneOffset()/60);
var miMgmt = (hrMgmt - parseInt(hrMgmt))*60;
lObj.setHours(lObj.getHours()+parseInt(hrMgmt));
lObj.setMinutes(lObj.getMinutes()+miMgmt);
var utcObj = this.getDateStruct(lObj.toString());
rDateStr = utcObj["year"]+" "+utcObj["month"]+" "+utcObj["date"]+"--"+utcObj["hour"]+" "+utcObj["minute"]+" "+utcObj["second"];
break;
case "from":
var lObj = new Date(dtStr);
if(tzVal && tzVal.length > 0) {
var tzval  = tzVal.match(new RegExp(/([A-Z]*)(.*) (.*)/));
var tz     = parseInt(tzval[2])*60+parseInt(tzval[3]);
}
var hrMgmt = (tz/60) - (0 - lObj.getTimezoneOffset()/60);
var miMgmt = (hrMgmt - parseInt(hrMgmt))*60;
lObj.setHours(lObj.getHours()-parseInt(hrMgmt));
lObj.setMinutes(lObj.getMinutes()-miMgmt);
var utcObj = this.getDateStruct(lObj.toString());
rDateStr = utcObj["year"]+" "+utcObj["month"]+" "+utcObj["date"]+"--"+utcObj["hour"]+" "+utcObj["minute"]+" "+utcObj["second"];
var yyy = 0;
break;
}
return rDateStr;
}
this.convertMonthToStr = function(month) {
switch(month.toString()) {
case "1": return "january"; break;
case "2": return "february"; break;
case "3": return "march"; break;
case "4": return "april"; break;
case "5": return "may"; break;
case "6": return "june"; break;
case "7": return "july"; break;
case "8": return "august"; break;
case "9": return "september"; break;
case "10": return "october"; break;
case "11": return "november"; break;
case "12": return "december"; break;
}
}
this.convertStrToMonth = function(moStr) {
switch(moStr) {
case "january":
case "Jan": return 1; break;
case "february":
case "Feb": return 2; break;
case "march":
case "Mar": return 3; break;
case "april":
case "Apr": return 4; break;
case "may":
case "May": return 5; break;
case "june":
case "Jun": return 6; break;
case "july":
case "Jul": return 7; break;
case "august":
case "Aug": return 8; break;
case "september":
case "Sep": return 9; break;
case "october":
case "Oct": return 10; break;
case "november":
case "Nov": return 11; break;
case "december":
case "Dec": return 12; break;
}
}
this.writeDataXML = function(){
UpdateControllerData.init();
SetupWizard.setDataValue("name",document.getElementsByName('swtName')[0].value);
if (isfactoryDefault)
SetupWizard.setDataValue("countrycode",document.getElementsByName('countryCode')[0].value);
if(this.show_dt) {
var dtopt=(document.getElementsByName('datetime_opt')[0].checked)?"0":"1";
SetupWizard.setDataValue("datetime_opt",dtopt);
if(isfactoryDefault&&dtopt==0){
SetupWizard.setDataValue("datetime_opt", -1);
}
if (!isfactoryDefault && dtopt != 1) {
if (this.isSwRealClockTimeChanged()) {
SetupWizard.setDataValue("datetime_opt", -1);
if(SDModel.vp_changes)
SDModel.vp_changes["real_clock_time_flag"]=true;
}
}
SetupWizard.setDataValue("date",document.getElementsByName('setup_date')[0].value);
SetupWizard.setDataValue("time",document.getElementsByName('setup_time')[0].value);
if(dtopt == "1") {
SetupWizard.setDataValue("ntp_server",document.getElementsByName('ntp_server')[0].value);
}else {
var ntpnode= SetupWizard.getDataNode("ntp_entries")
for (var i=0;i < ntpnode.childNodes.length;i++){
var row =  ntpnode.childNodes[i];
var flag = row.getAttribute('flag');
if(flag == 'add')
SetupWizard.removeRow(i,'ntp_entries');
else
row.setAttribute('flag','delete')
}
}
}
SetupWizard.setDataValue("timezone",document.getElementsByName('setup_timezone')[0].value);
if (this.adminflag && !this.hide_adminpwd) {
SetupWizard.setDataValue("admin_pass",document.getElementsByName('adminpass')[0].value);
}
if (this.enableflag && !this.hide_adminpwd) {
SetupWizard.setDataValue("enable_pass",document.getElementsByName('enablepass')[0].value);
}
if(is_fipsmode) {
var e_fips = document.getElementsByName("en_fips_cfg")[0];
SetupWizard.setDataValue("en_fips_mode", (e_fips.checked ? "Enabled" : "Disabled"));
}
}
this.isSwRealClockTimeChanged = function() {
var xDoc = SDModel.getRawDataByAttrName("cmd", "show ntp servers brief");
var x_obj = CommandBuilder.parseOutput(xDoc);
if (x_obj.data && x_obj.data.length != 0)
return true;
var raw_datetime = SDModel.getRawDataByAttrName("cmd", "show clock");
var dt_pattern = new RegExp(/(.*)[\ ]+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[\ ]+(.*)[\ ]+(.*):(.*):(.*)[\ ]+(.*)[\ ]+(.*)/);
var dt_obj = CommandBuilder.parseOutput(raw_datetime);
var rday, rmonth, rdate, rhour, rmin, rsec, ryear;
for ( var dt_i = 0; dt_i < dt_obj.data.length; dt_i++) {
if (dt_obj.data[dt_i].match(dt_pattern)) {
rday = RegExp.$1;
rmonth = RegExp.$2;
rdate = RegExp.$3;
rhour = RegExp.$4;
rmin = RegExp.$5;
rsec = RegExp.$6;
rname = RegExp.$7;
ryear = RegExp.$8;
}
}
var defTime = parseInt(rhour, 10) + " " + parseInt(rmin, 10) + " " + parseInt(rsec, 10);
var defDate = parseInt(ryear, 10) + " " + this.convertMonthToStr((this.convertStrToMonth(rmonth)).toString()) + " " + parseInt(rdate, 10);
var curTimeVal = document.getElementsByName("setup_time")[0].value.split(" ");
var curDateVal = document.getElementsByName("setup_date")[0].value.split(" ");
var currTime = parseInt(curTimeVal[0], 10) + " " + parseInt(curTimeVal[1], 10) + " " + parseInt(curTimeVal[2], 10);
var currDate = parseInt(curDateVal[0], 10) + " " + curDateVal[1] + " " + parseInt(curDateVal[2], 10);
if (currTime != defTime || currDate != defDate)
return true;
else
return false;
}
this.summary = function(){
var str = "";
str = "Name: "+SetupWizard.getDataValue("name");
if (isfactoryDefault)
str +="<br />Country: "+SetupWizard.getDataValue("countrycode");
return str;
}
}
