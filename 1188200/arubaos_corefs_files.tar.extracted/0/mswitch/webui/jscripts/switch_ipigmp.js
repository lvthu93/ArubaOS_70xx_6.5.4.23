function ip_igmp() {
this.data = {};
this.init = null;
this.mcast = [];
this.ipv6mld = {
"robustness-variable": {
"label": "Robustness Variable",
"cli": "robustness-variable <robustness-variable>",
"type": "text",
"name": "rv",
"license": "",
"platform": "all",
"value": "",
"startRange":2,
"endRange":10,
"alertMsz":"Configure robustness-variable (2-10)",
"prefix": "ipv6 mld"
},
"query-interval": {
"label": "Query Interval (second)",
"cli": "query-interval <query-interval>",
"type": "text",
"name": "qi",
"license": "",
"platform": "all",
"value": "",
"startRange":1,
"endRange":65535,
"alertMsz":"Configure query-interval in seconds (1-65535)",
"prefix": "ipv6 mld"
},
"query-response-interval": {
"label": "Query Response Interval (in 1/10 second)",
"cli": "query-response-interval <query-response-interval>",
"type": "text",
"name": "qri",
"license": "",
"platform": "all",
"value": "",
"startRange":1,
"endRange":65535,
"alertMsz":"Configure query-response-interval in 1/10 seconds (1-65535)",
"prefix": "ipv6 mld"
},
"startip":{
"label": "SSM Range Start-IP (FF3X::XXXX:XXXX)",
"cli": "ssm-range <startip>",
"type": "text",
"name": "ssmstart",
"license":"",
"platform":"all",
"value":"",
"prefix": "ipv6 mld",
"isMultipleParam":true,
"multipleParamList":"startip,maskip",
"datatype":"IPv6 Address",
"default-cli":"no ssm-range"
},
"maskip":{
"label": "SSM Range End-IP (FF3X::XXXX:XXXX)",
"cli": "<maskip>",
"type": "text",
"name": "ssmend",
"license": "",
"platform":"all",
"value":"",
"prefix": "ipv6 mld",
"isMultipleParam":true,
"multipleParamList":"startip,maskip",
"datatype":"IPv6 Address",
"default-cli":"no ssm-range"
}
};
this.model = WebUtil.getSwitchModel();
this.platform = {
"all": "all",
"nebbiolo": "nebbiolo"
};
this.vars = {
"robustness-variable": {
"label": "Robustness Variable",
"cli": "robustness-variable <robustness-variable>",
"type": "text",
"name": "rv",
"license": "",
"platform": "all",
"value": "",
"startRange":2,
"endRange":10,
"alertMsz":"Configure robustness-variable (2-10)",
"prefix": "ip igmp"
},
"query-interval": {
"label": "Query Interval (second)",
"cli": "query-interval <query-interval>",
"type": "text",
"name": "qi",
"license": "",
"platform": "all",
"value": "",
"startRange":1,
"endRange":65535,
"alertMsz":"Configure query-interval in seconds (1-65535)",
"prefix": "ip igmp"
},
"query-response-interval": {
"label": "Query Response Interval (in 1/10 second)",
"cli": "query-response-interval <query-response-interval>",
"type": "text",
"name": "qri",
"license": "",
"platform": "all",
"value": "",
"startRange":1,
"endRange":65535,
"alertMsz":"Configure query-response-interval in 1/10 seconds (1-65535)",
"prefix": "ip igmp"
},
"startup-query-interval": {
"label": "Startup Query Interval",
"cli": "startup-query-interval <startup-query-interval>",
"type": "text",
"name": "sqi",
"license": "",
"platform": "all",
"value": "",
"startRange":1,
"endRange":65535,
"alertMsz":"Configure startup-query-interval in seconds (1-65535)",
"prefix": "ip igmp"
},
"startup-query-count": {
"label": "Startup Query Count",
"cli": "startup-query-count <startup-query-count>",
"type": "text",
"name": "sqc",
"license": "",
"platform": "all",
"value": "",
"startRange":1,
"endRange":65535,
"alertMsz":"Configure startup-query-count (1-65535)",
"prefix": "ip igmp"
},
"last-member-query-interval": {
"label": "Last Member Query Interval (second)",
"cli": "last-member-query-interval <last-member-query-interval>",
"type": "text",
"name": "lmqi",
"license": "",
"platform": "all",
"value": "",
"startRange":1,
"endRange":65535,
"alertMsz":"Configure last-member-query-interval in seconds (1-65535)",
"prefix": "ip igmp"
},
"last-member-query-count": {
"label": "Last Member Query Count",
"cli": "last-member-query-count <last-member-query-count>",
"type": "text",
"name": "lmqc",
"license": "",
"platform": "all",
"value": "",
"startRange":1,
"endRange":65535,
"alertMsz":"Configure last-member-query-count (1-65535)",
"prefix": "ip igmp"
},
"version-1-router-present-timeout": {
"label": "Version 1 Router Present Timeout (second)",
"cli": "version-1-router-present-timeout <version-1-router-present-timeout>",
"type": "text",
"name": "ver1",
"license": "",
"platform": "all",
"value": "",
"startRange":1,
"endRange":65535,
"alertMsz":"Configure version-1-router-present-timeout in seconds (1-65535)",
"prefix": "ip igmp"
},
"version-2-router-present-timeout": {
"label": "Version 2 Router Present Timeout (second)",
"cli": "version-2-router-present-timeout <version-2-router-present-timeout>",
"type": "text",
"name": "ver2",
"license": "",
"platform": "all",
"value": "",
"startRange":1,
"endRange":65535,
"alertMsz":"Configure version-2-router-present-timeout in seconds (1-65535)",
"prefix": "ip igmp"
},
"max-members-per-group": {
"label": "Max Members Per Group",
"cli": "max-members-per-group <max-members-per-group>",
"type": "text",
"name": "maxmem",
"license": "",
"platform": "all",
"value": "",
"startRange":1,
"endRange":65535,
"alertMsz":"Configure maximum members per group (1-65535)",
"prefix": "ip igmp"
},
"startip":{
"label": "SSM Range Start-IP (232.XXX.XXX.XXX)",
"cli": "ssm-range <startip>",
"type": "text",
"name": "ssmstart",
"license":"",
"platform":"all",
"value":"",
"prefix": "ip igmp",
"isMultipleParam":true,
"multipleParamList":"startip,maskip",
"datatype":"IP Address",
"default-cli":"no ssm-range"
},
"maskip":{
"label": "SSM Range Mask-IP (255.XXX.XXX.XXX)",
"cli": "<maskip>",
"type": "text",
"name": "ssmend",
"license": "",
"platform":"all",
"value":"",
"prefix": "ip igmp",
"isMultipleParam":true,
"multipleParamList":"startip,maskip",
"datatype":"IP Address",
"default-cli":"no ssm-range"
}
};
this.getdata = function (forceinit) {
if (this.init != null && !forceinit) return;
var rs = null,
xDoc = null,
node = null;
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show ip igmp config");
node = xDoc ? WebUtil.getResult(xDoc) : null;
if (node) {
rs = WebUtil.parseCliTable(xDoc);
var _ix = 0,
_row = rs[0].rows;
for (_ix = 0; _ix < _row.length; _ix++) {
if (this.vars[_row[_ix][0]] != null) {
this.vars[_row[_ix][0]]["value"] = _row[_ix][1];
}
else if (this.vars[_row[_ix][0]] == null && _row[_ix][0]=="ssm-range" )
{ var data=_row[_ix][1];
var index =data.indexOf('(IP, Mask)');
if(index != -1){
data =data.substring(index+12,data.length-1);
var ssmip = data.split(',');
this.vars["startip"]["value"]=WebUtil.trimString(ssmip[0]);
this.vars["maskip"]["value"]=WebUtil.trimString(ssmip[1]);
}else
{ this.vars["startip"]["value"]="232.0.0.0";
this.vars["maskip"]["value"]="255.0.0.0";
}
}
}
}
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show ipv6 mld config");
node = xDoc ? WebUtil.getResult(xDoc) : null;
if (node) {
rs = WebUtil.parseCliTable(xDoc);
var _ix = 0,
_row = rs[0].rows;
for (_ix = 0; _ix < _row.length; _ix++) {
if (this.ipv6mld[_row[_ix][0]] != null) {
this.ipv6mld[_row[_ix][0]]["value"] = _row[_ix][1];
}
else if (this.vars[_row[_ix][0]] == null && _row[_ix][0]=="ssm-range" )
{ var data=_row[_ix][1];
var index =data.indexOf('X');
if(index != -1){
this.ipv6mld["startip"]["value"]="FF30::4000:1";
this.ipv6mld["maskip"]["value"]="FF3F::FFFF:FFFF";
}
else
{var ssmip = data.split('-');
this.ipv6mld["startip"]["value"]=WebUtil.trimString(ssmip[0]);
this.ipv6mld["maskip"]["value"]=WebUtil.trimString(ssmip[1]);}
}
}
}
this.mcast[this.mcast.length] = this.vars;
this.mcast[this.mcast.length] = this.ipv6mld;
}
this.isPlatformCapable = function () {
if (this.model == null) {
this.model = WebUtil.getSwitchModel();
}
switch (this.model) {
case "Aruba3200":
case "Aruba3400":
case "Aruba3600":
case "Aruba6000":
case "Aruba3200-8":
case "Aruba3400-32":
case "Aruba3600-64":
return true;
break;
default:
return false;
break;
}
return false;
}
this.build = function (div) {
var _key = "",
str = "<div class='genericcontainer'>";
str += "<div align=left class=containerheader><h3>IGMP</h3></div>";
str += "<table class='datatable'><tbody>";
for (_key in this.vars) {
var _lic_installed = true,
_platform = true,
wvar = this.vars[_key];
if (wvar["license"].length > 0) {
_lic_installed = WebUtil.isLicenseKeyInstalled(wvar["license"]);
}
if (wvar["platform"] == "nebbiolo") {
_platform = this.isPlatformCapable();
}
if (!_lic_installed || !_platform) continue;
str += "<tr>";
str += "<td class='labelcell' width='30%'>" + wvar["label"] + "</td>";
str += "<td><input type='" + wvar["type"] + "' name='" + wvar["name"] + "' /></td>";
str += "</tr>";
}
str += "</tbody></table>";
str += "<div align=left class=containerheader><h3>MLD</h3></div>";
str += "<table class='datatable'><tbody>";
for (key in this.ipv6mld) {
wvar = this.ipv6mld[key];
str += "<tr>";
str += "<td class='labelcell' width='30%'>" + wvar["label"] + "</td>";
str += "<td><input type='" + wvar["type"] + "' name='" + wvar["name"] + "' /></td>";
str += "</tr>";
}
str += "</tbody></table></div>";
str += "</div>";
var vm = document.getElementById(div);
if (vm) {
vm.innerHTML = str;
return;
}
return str;
}
this.toggleCommands = function (elt) {
var c = document.getElementById("commands");
var r = document.getElementById("result");
if (r.style.display == "block") {
r.style.display = "none";
r.innerHTML = "";
}
if (c.style.display == "block") {
c.style.display = "none";
elt.innerHTML = "View Commands";
} else {
var i = 0,
cmd = this.buildCommands(true),
dcmd = "";
if (cmd && cmd.length > 0) {
dcmd += cmd.join("<br />");
} else {
dcmd = WebUtil.noChangeMsg;
}
c.style.display = "block";
c.innerHTML = dcmd;
elt.innerHTML = "Hide Commands";
}
}
this.apply = function () {
this.flag =true;
var _ix = 0,
_err = "",
_cmd = this.buildCommands();
var xDoc = null,
node = null;
for (_ix = 0; _ix < _cmd.length; _ix++) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + _cmd[_ix]);
node = xDoc ? WebUtil.getResult(xDoc) : null;
if (node){
if (_err = WebUtil.isError(node)) {
this.show(true, _err, 2);
this.flag=false;
break;
}
}
}
if(this.flag ==true)
{ var _succ = "Configuration Updated Successfully";
this.show(true, _succ, 1);}
}
this.buildCommands = function (view) {
var _key = "",
_vm = null,
_ssnRange = null,
_wvar = null,
_pattern = "",
_lic_installed = null;
var command = new Array(),
_prefix = "",
_cmd = "";
var index = 0;
for (var i = 0; i < this.mcast.length; i++) {
var multipleCmd =false;
for (_key in this.mcast[i]) {
index = i;
_cmd = "", _lic_installed = true, _platform = true;
_wvar = this.mcast[i][_key];
_prefix = _wvar["prefix"];
_vm = document.getElementsByName(this.mcast[i][_key]["name"])[index];
if (_wvar["license"].length > 0) {
_lic_installed = WebUtil.isLicenseKeyInstalled(_wvar["license"]);
}
if (_wvar["platform"] == "nebbiolo") {
_platform = this.isPlatformCapable();
}
if (_vm && _lic_installed && _platform) {
if (_wvar["type"] == "text" && _vm.value != _wvar["value"]) {
if(_wvar["datatype"] == "IP Address"){
if(_wvar["name"] == "ssmstart"){
_ssnRange = document.getElementsByName(this.mcast[i]["maskip"]["name"])[index];
}
else if(_wvar["name"] == "ssmend"){
_ssnRange = document.getElementsByName(this.mcast[i]["startip"]["name"])[index];
}
if (_vm.value.length == 0  && _ssnRange.value.length != 0){
alert("Please provide a valid IP address for IGMP " + _wvar["label"]);
_vm.select();
return;
}
if (_vm.value.length != 0) {
var flagip = WebUtil.validateIP(_vm.value);
if(flagip.length != 0)
{
alert("Please provide a valid IP address for IGMP " + _wvar["label"]);
_vm.select();
return;
}
}
}
else if(_wvar["datatype"] == "IPv6 Address") {
if(_wvar["name"] == "ssmstart") {
_ssnRange = document.getElementsByName(this.mcast[i]["maskip"]["name"])[index];
}
else if(_wvar["name"] == "ssmend"){
_ssnRange = document.getElementsByName(this.mcast[i]["startip"]["name"])[index];
}
if (_vm.value.length == 0 && _ssnRange.value.length != 0){
alert("Please provide a valid IPv6 address for MLD " + _wvar["label"]);
_vm.select();
return;
}
if (_vm.value.length != 0){
var flagip = WebUtil.validateIPv6(_vm.value);
if(flagip.length != 0)
{
alert("Proper format for MLD SSM Start IP is FF3X::XXXX:XXXX & Mask IP is FF3X::XXXX:XXXX where X lie between 1-F in hexadecimal");
_vm.select();
return;
}
}
}
else if (_vm.value.length == 0 || !_vm.value.match(/[0-9]+/) || parseInt(_vm.value) < 0 || (_vm.value) < _wvar["startRange"] || (_vm.value) > _wvar["endRange"] || isNaN(_vm.value) ) {
alert( _wvar["alertMsz"]);
_vm.select();
return (new Array());
}
_pattern = "<" + _key + ">";
if(_wvar["isMultipleParam"] == true) {
if(multipleCmd == false) {
multipleCmd = true;
var data=_wvar["multipleParamList"],
dataArr = data.split(","),
option="",
pattern="",
cmd="",
element="";
for(var j=0 ; j<dataArr.length ; j++)
{
option = this.mcast[i][dataArr[j]];
element = document.getElementsByName(option["name"])[index];
if(element.value == "") {
_cmd += " "+option["default-cli"] ;
break;
}
else {
pattern = "<" + dataArr[j] + ">";
cmd = option["cli"].replace(pattern, element.value);
_cmd += " "+cmd ;
}
}
}
}
else
_cmd = _wvar["cli"].replace(_pattern, _vm.value);
}
else if (_wvar["type"] == "checkbox") {
var _checked = _wvar["value"] == "Disabled" ? false : true;
if (_checked != _vm.checked) {
_cmd = (_vm.checked) ? _wvar["cli"] : "no " + _wvar["cli"];
}
}
}
if (_cmd.length > 0) {
command.push(_prefix + " " + _cmd);
}
}
}
return command;
}
this.show = function (forceinit, _msg, _type) {
ArciNavList.setActive("IP")
this.getdata(forceinit);
var color = ((_type && _type == 1) ? "blue" : "red");
var msg = ((_msg != null && _msg.length > 0) ? ("<font color='" + color + "'>" + _msg + "</font>") : "");
var str = "";
str = "<h2 class='sectiontitle' align='left'><em>Network > IP > </em>Mutlicast Routing</h2>";
str += ConfigSwitchHeader.getIpHeaderHTML("igmp");
str += "<div id='tabcontentscontainer'>";
str += this.build();
str += WebUtil.showApplyCommandBar(msg, "IpIgmp.toggleCommands(this)", "IpIgmp.apply()", "");
str += "</div>";
var vm = WebUtil.show("displayArea", true);
vm.innerHTML = str;
this.pop_vals();
}
this.pop_vals = function () {
var _key = "",
vm = null;
var index = 0;
for (var i = 0; i < this.mcast.length; i++) {
index = i;
for (_key in this.mcast[i]) {
vm = document.getElementsByName(this.mcast[i][_key]["name"])[index];
if (vm) {
if (this.mcast[i][_key]["type"] == "text") {
vm.value = this.mcast[i][_key]["value"];
} else if (this.mcast[i][_key]["type"] == "checkbox") {
var _checked = this.mcast[i][_key]["value"] == "Disabled" ? false : true;
vm.checked = _checked;
}
}
}
}
return;
}
}
var IpIgmp = new ip_igmp();
