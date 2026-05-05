var pushconfig = {};
pushconfig.rules = function (data, name, sel) {
if (data.length === 0)
return;
var rules = data;
var polName = name;
var action = {
Deny: 'deny',
deny: 'deny',
Permit: 'permit',
permit: 'permit',
Allow: 'permit'
}
for (var i = 0; i < rules.length; i++) {
var rule = rules[i];
var mainCmd = "";
var cmd = "";
var ipver = (rule.ipver === '6')?"ipv6":"";
var rep = rule.app.length ? " web-cc-reputation " + rule.app : "";
if (rule.flag === 'delete') {
mainCmd = "ip access-list session " + polName +" no "+ipver;
if(!datadef.webContentFlag){
if (rule.app.length > 0 && rule.app !== "--Select--") {
datadef.commands.push(mainCmd +" "+ rule.source + " " + rule.destination + " app " + rule.app + " " + action[rule.permit]);
} else if (rule.appcategory.length > 0 && rule.appcategory !== "--Select--" && rule.app.length === 0) {
datadef.commands.push(mainCmd + " " + rule.source + " " + rule.destination + " appcategory  " + rule.appcategory + " " + action[rule.permit]);
}
} else {
if (rule.appcategory.length > 0 && rule.appcategory !== "--Select--") {
datadef.commands.push(mainCmd +" "+ rule.source + " " + rule.destination + " web-cc-category " + rule.appcategory + rep +" " + action[rule.permit]);
} else if (rule.app.length > 0 && rule.app !== "--Select--" && rule.appcategory.length === 0) {
datadef.commands.push(mainCmd + " " + rule.source + " " + rule.destination + rep + " " + action[rule.permit]);
}
}
} else if ((rule.flag === "new") || (rule.flag === "modified")) {
var pos = "";
var dot1Pri = "";
mainCmd = "ip access-list session " + polName +" "+ipver;
if (!isNaN(rule["dot1p-priority"]))
dot1Pri = "  dot1p-priority " + rule["dot1p-priority"];
if(!datadef.webContentFlag){
if (rule.app.length > 0) {
datadef.commands.push(mainCmd + " any any app " + rule.app + " " + action[rule.permit] + dot1Pri + " position " + rule.position);
} else if (rule.appcategory.length > 0) {
datadef.commands.push(mainCmd + " any any appcategory " + rule.appcategory + " " + action[rule.permit] + dot1Pri + " position " + rule.position);
}
}else{
if (rule.appcategory.length > 0) {
datadef.commands.push(mainCmd + " any any web-cc-category " + rule.appcategory + rep + " " + action[rule.permit] + dot1Pri + " position " + rule.position);
} else if (rule.app.length > 0) {
datadef.commands.push(mainCmd + " any any" + rep + " " + action[rule.permit] + dot1Pri + " position " + rule.position);
}
}
}
}
}
pushconfig.policies = function (data) {
var policies = data;
for (key in policies) {
var policy = policies[key];
for (var i = 0; i < policy.length; i++) {
if (policy[i].flag === 'delete') {
datadef.commands.push("user-role " + key + " no access-list session " + policy[i].pol);
} else if ((policy[i].flag === "new") || (policy[i].flag === "modified")) {
datadef.commands.push("ip access-list session " + policy[i].pol);
datadef.commands.push("user-role " + key + " access-list session " + policy[i].pol + " position " + policy[i].position);
}
}
}
}
pushconfig.roles = function (data) {
var roles = data;
for (var i = 0; i < roles.length; i++) {
var role = roles[i];
if (role.flag === 'delete') {
datadef.commands.push(" no user-role " + role.rol);
} else if ((role.flag === "new") || (role.flag === "modified")) {
datadef.commands.push("user-role " + role.rol);
}
}
}
pushconfig.qos = function (data) {
pushconfig.blockCmds(data);
}
pushconfig.blockCmds = function (data) {
var rules = data.rules;
var roles = data.roles;
var policies = data.policies;
var sel = {};
datadef.commands = [];
sel["selected-appcat"] = data["selected-app-cat"];
sel["selected-application"] = data["selected-application"];
sel["selected-role"] = data["selected-role"];
pushconfig.roles(roles);
pushconfig.policies(policies);
pushconfig.rules(data["global-policy"], datadef.globalpolicy, sel, 'gobal');
for (var polName in rules) {
if (polName === datadef.globalpolicy)
continue;
pushconfig.rules(rules[polName], polName, sel);
}
pushconfig.exec();
}
pushconfig.exec = function () {
var cmds = datadef.commands;
for (var i = 0; i < cmds.length; i++) {
WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmds[i]);
}
mf.Utils.unblockPage();
mf.Utils.refreshPage();
}
pushconfig.throttleCmds = function (data) {
var globalAppBw = [];
var globalAppCatBw = [];
var allGlobalBw = {};
datadef.commands = [];
var roleBw = {};
roleBw.app = [];
roleBw.appcategory = [];
var units = {
'Kbps': 'kbits',
'Mbps': 'mbits'
};
allGlobalBw["app"] = {};
allGlobalBw["appcategory"] = {};
var appSel = data["selected-application"];
var appCatSel = data["selected-app-cat"];
globalAppBw.push(data.application);
allGlobalBw.app = globalAppBw;
allGlobalBw.appcategory = [];
globalAppCatBw.push(data["application-categories"])
allGlobalBw.appcategory = globalAppCatBw;
roleBw.appcategory.push(data["application-categories-role"]);
roleBw.app.push(data["application-role"]);
for (appkey in allGlobalBw) {
var bwdata = allGlobalBw[appkey];
appkey = datadef.webContentFlag ? datadef.appkey[appkey] : appkey;
var cmdKey = datadef.webContentFlag ? "web-cc" : "dpi";
for (var j = 0; j < bwdata.length; j++) {
var app = bwdata[j];
for (var key in app) {
for (var i = 0; i < app[key].length; i++) {
if (app[key][i].flag === "delete") {
datadef.commands.push("no "+cmdKey+" global-bandwidth-contract " + appkey + " '" + key + "' " + app[key][i].direction)
} else if ((app[key][i].flag === "new") || (app[key][i].flag === "modified")) {
if (app[key][i].flag === "modified") {
datadef.commands.push("no "+cmdKey+" global-bandwidth-contract " + appkey + " '" + key + "' " + app[key][i].direction)
}
if (app[key][i].rate !== "")
datadef.commands.push(""+cmdKey+" global-bandwidth-contract " + appkey + " '" + key + "' " + app[key][i].direction + " " + units[app[key][i].units] + " " + app[key][i].rate)
}
}
}
}
}
for (appkey in roleBw) {
var bwdata = roleBw[appkey];
appkey = datadef.webContentFlag ? datadef.appkey[appkey] : appkey;
for (var j = 0; j < bwdata.length; j++) {
var app = bwdata[j];
for (var key in app) {
for (var i = 0; i < app[key].length; i++) {
if (app[key][i].flag === "delete") {
var cmd = "user-role " + data["selected-role"];
cmd += " no bw-contract " + appkey + " " + key + " " + app[key][i].bwname + " " + app[key][i].direction;
datadef.commands.push(cmd);
cmd = "no aaa bandwidth-contract " + app[key][i].bwname;
datadef.commands.push(cmd);
} else if ((app[key][i].flag === "new") || (app[key][i].flag === "modified")) {
if (app[key][i].direction === "upstream" )
var name = data["selected-role"] + "-"+key+"-up-bw";
else
var name = data["selected-role"] + "-"+key+"-dw-bw";
var cmd = "";
if (app[key][i].rate === ""){
cmd = "user-role " + data["selected-role"];
cmd += " no bw-contract " + appkey + " " + key + " " + name + " " + app[key][i].direction;
datadef.commands.push(cmd);
} else {
cmd = "aaa bandwidth-contract " + name + " " + units[app[key][i].units] + " " + app[key][i].rate;
datadef.commands.push(cmd);
cmd = "user-role " + data["selected-role"];
cmd += " bw-contract " + appkey + " " + key + " " + name + " " + app[key][i].direction;
datadef.commands.push(cmd);
}
}
}
}
}
}
pushconfig.exec();
}
var datadef = {};
datadef.init = function () {
datadef.applicationCategoryItems = [];
datadef.applicationItems = [];
datadef.applicationByCat = {}
datadef.categoryByApp = {};
datadef.commands = [];
datadef.globalpolicy = "global-sacl";
datadef.rolePolicy = "";
datadef.pageID =  window.location.hash.split("/")[0];
datadef.webContentFlag = (datadef.pageID == "#fw_porfidio_wc") ? true:false;
datadef.headers  = [ "Application Category", "Application", "Action","Priority", "IPv4/6" ];
datadef.columns = [ "appcategory", "app", "permit", "dot1p-priority", "ipver" ];
datadef.radioLabels = ["App Category", "Application"];
if(datadef.webContentFlag){
datadef.headers  = [ "Web Category", "Reputation ", "Action", "Priority","IPv4" ];
}
datadef.appkey = {"appcategory":"web-cc-category","app":"web-cc-reputation"}
datadef.headerTitlePosition = datadef.webContentFlag ? [0,1] : [1,0];
}
datadef.get = function (filters, cmd, format, btName) {
datadef.init();
return this.defStructure(filters, cmd, format, btName)
}
datadef.appList = function () {
var appCLIArr = ["show dpi application all","show dpi application custom-app all"];
for(var n = 0; n < appCLIArr.length; n++){
var appallxml = WebUtil.execXml(WebUtil.execCommandContextXml + "?"+appCLIArr[n]);
var res = dataParser.parse(appallxml).tab_data;
for (var r = 0; r < res.length; r++) {
var tabList = res[r].data;
for (var i = 0; i < tabList.length; i++) {
var appName = tabList[i].name;
var catName = tabList[i]["app category"];
if ($.inArray(catName, datadef.applicationCategoryItems) === -1) {
datadef.applicationCategoryItems.push(catName);
datadef.applicationByCat[catName] = [];
}
datadef.applicationByCat[catName].push(appName);
datadef.categoryByApp[appName] = catName;
datadef.applicationItems.push(appName);
}
}
}
}
datadef.webCat = function () {
var appallxml = WebUtil.execXml(WebUtil.execCommandContextXml + "?show web-cc categories");
var res = dataParser.parse(appallxml).tab_data;
for (var r = 0; r < res.length; r++) {
var tabList = res[r].data;
for (var i = 0; i < tabList.length; i++) {
var appName = tabList[i].name;
if ($.inArray(appName, datadef.applicationCategoryItems) === -1) {
datadef.applicationCategoryItems.push(appName);
}
}
}
}
datadef.webRep = function () {
var appallxml = WebUtil.execXml(WebUtil.execCommandContextXml + "?show web-cc reputation");
var res = dataParser.parse(appallxml).tab_data;
for (var r = 0; r < res.length; r++) {
var tabList = res[r].data;
for (var i = 0; i < tabList.length; i++) {
var appName = tabList[i].risklevel;
if ($.inArray(appName, datadef.applicationItems) === -1) {
datadef.applicationItems.push(appName);
}
}
}
}
datadef.getBwDetails = function (name) {
var rate = '';
var xml = WebUtil.execXml(WebUtil.execCommandContextXml + "?show aaa bandwidth-contracts " + name);
var jsonObj = dataParser.parse(xml).tab_data;
for (var r = 0; r < jsonObj.length; r++) {
var tabList = jsonObj[r].data;
for (var i = 0; i < tabList.length; i++) {
rate = ((parseInt(tabList[i]["rate (bits/second)"])) / 1000);
}
}
return rate;
}
datadef.defStructure = function (applyRF, cmd, format, btName) {
if(datadef.webContentFlag){
datadef.webCat();
datadef.webRep();
}else{
datadef.appList();
}
var rolePolPattern = "apprf-rolename-sacl";
var re = new RegExp("rolename", 'g');
datadef.rolePolicy = rolePolPattern.replace(re, applyRF["role_name"]);
var data = format || 0;
var rules = {};
var pol = {};
var roles = [];
var bw = {};
var commands = [];
var globalPolicy = null;
var globalexist = false;
switch (data) {
case 0:
var xDoc = CommandBuilder.execCmdReturnResult("/screens/cmnutil/getRolePolicy.xml", true);
if (xDoc[0]) {
tmp = xDoc[1].getElementsByTagName("result");
results = new Array();
for (var i = 0; i < tmp.length; i++) {
var tAttr = CommandBuilder.findAttrVal("cmd", tmp[i]);
if (tAttr[0])
results[tAttr[1]] = tmp[i].firstChild;
}
}
var jsonObj = dataParser.parse(results["show rights"])
var tabList = jsonObj.tab_data;
var roleIndex = 0;
for (var i = 0; i < tabList.length; i++) {
var data = tabList[i].data;
for (var j = 0; j < data.length; j++) {
var role = {};
var rolename = data[j].name;
role.rol = rolename;
var polList = data[j]['acl list'].split('/,');
pol[rolename] = [];
var len = polList.length;
for (var k = 0; k < len; k++) {
var polObj = {}
if (k == (len - 1))
polObj.pol = polList[k].slice(0, (polList[k].length - 1));
else
polObj.pol = polList[k];
polObj.position = k + 1;
polObj.flag = "";
pol[rolename].push(polObj);
}
role.flag = "";
roles.push(role);
}
}
var polsxml = WebUtil.execXml(WebUtil.execCommandContextXml + "?show ip access-list brief");
var res = dataParser.parse(polsxml).tab_data;
for (var r = 0; r < res.length; r++) {
var policies = res[r].data;
for (var p = policies.length; p--;) {
var name = policies[p].name;
if (name === datadef.globalpolicy && globalPolicy !== null)
continue;
var polKey = "show ip access-list " + name;
if (results[polKey] === undefined || results[polKey] == null)
continue;
var tabList = dataParser.parse(results[polKey]).tab_data;
if (tabList.length === 0)
continue;
var polName = tabList[0].key;
rules[polName] = {};
var changePos = 0;
var defRolePol = datadef.rolePolicy;
var rulesList = [];
var permit = (btName !== 'qos') ? 'deny' : 'permit';
if (applyRF["app_name"] !== "" || applyRF["category_name"] !== "") {
if ((applyRF["role_name"] !== "" && polName === defRolePol && btName !== 'qos') ||
(applyRF["role_name"] === "" && polName === datadef.globalpolicy)) {
changePos = 2;
var permitV4Rule = {
appcategory: applyRF["category_name"],
app: applyRF["app_name"],
destination: "any",
permit: permit,
'dot1p-priority':'--',
position: 1,
ipver:"4",
flag: "new"
}
rulesList.push(permitV4Rule);
if (!datadef.webContentFlag){
var permitV6Rule = {
appcategory: applyRF["category_name"],
app: applyRF["app_name"],
destination: "any",
permit: permit,
'dot1p-priority':'--',
position: 2,
ipver:"6",
flag: "new"
}
rulesList.push(permitV6Rule);
}
}
}
for (var i = 0; i < tabList.length; i++) {
var data = tabList[i].data;
for (var j = 0; j < data.length; j++) {
var rule = {};
var appcat = "";
if (data[j].application && (data[j].application.match('app')||data[j].application.match('web-cc'))) {
appcat = data[j].application.split(" ");
if (appcat[0] === 'appcategory' && !datadef.webContentFlag) {
rule.appcategory = appcat[1];
rule.app = "";
} else if(appcat[0] === 'app' && !datadef.webContentFlag){
if (applyRF["app_name"] === appcat[1])
globalexist = true;
rule.appcategory = "";
rule.app = appcat[1];
}else if(appcat[0] === 'web-cc-category' && datadef.webContentFlag){
rule.appcategory = appcat[1];
rule.app = appcat[3]?appcat[3]:"";
}else if(appcat[0] === 'web-cc-reputation' && datadef.webContentFlag){
rule.appcategory = "";
rule.app = appcat[1];
}else{
continue;
}
} else {
rule.appcategory = "";
rule.app = "";
continue;
}
rule.permit = data[j].action;
rule['dot1p-priority'] = (data[j]['8021p'] === "") ? "--" : data[j]['8021p'];
rule.position = parseInt(data[j].priority) + changePos;
rule.source = data[j].source;
rule.destination = data[j].destination;
rule.flag = '';
rule.ipver = data[j]["ipv4/6"]
rulesList.push(rule);
}
}
if (policies[p].name === datadef.globalpolicy) {
globalPolicy = [];
globalPolicy = rulesList;
}
rules[polName] = rulesList;
}
}
return {
roles: roles,
policies: pol,
rules: rules,
"global-policy": globalPolicy,
"global-pol-name": datadef.globalpolicy,
"role-pol-name": datadef.rolePolicy,
"application-category-items": datadef.applicationCategoryItems.sort(),
"application-items": datadef.applicationItems.sort(),
"application-by-cat": datadef.applicationByCat,
"category-by-app": datadef.categoryByApp,
"pageID": datadef.pageID,
"webContentFlag": datadef.webContentFlag,
"headers": datadef.headers,
"columns": datadef.columns
}
break;
case 1:
var application = {};
var appcategories = {};
var applicationRole = {};
var appcatRole = {};
var bandwidthContracts = [{
rate: "",
direction: "upstream",
units: "Kbps",
flag: ""
}, {
rate: "",
direction: "downstream",
units: "Kbps",
flag: ""
}];
var resXml = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var jsonObj = dataParser.parse(resXml)
for (var r = 0; r < jsonObj.tab_data.length; r++) {
var tabList = jsonObj.tab_data[r].data
for (var i = 0; i < tabList.length; i++) {
var app = {};
var bw = {};
var appCat = "";
var typeKey = datadef.webContentFlag ? "web-cc category/reputation" : "application";
appCat = tabList[i][typeKey].split(" ");
bw.direction = tabList[i].direction.toLowerCase();
bw.rate = (parseInt(tabList[i]["rate (bits/second)"]) / 1000);
bw.flag = '';
bw.units = "Kbps";
if (appCat[0] === 'appcategory' || appCat[0] === 'web-cc-category') {
if (appcategories[appCat[1]] === undefined)
appcategories[appCat[1]] = [];
appcategories[appCat[1]].push(bw);
if (applyRF["app_name"] === "" && appCat[1] === applyRF["category_name"] && applyRF['role_name'] === ""){
if (bw.direction === "upstream")
bandwidthContracts[0] = bw;
else if ("downstream")
bandwidthContracts[1] = bw;
}
} else {
if (application[appCat[1]] === undefined)
application[appCat[1]] = []
application[appCat[1]].push(bw);
if (appCat[1] === applyRF["app_name"] && applyRF['role_name'] === "") {
if (bw.direction === "upstream")
bandwidthContracts[0] = bw;
else if (bw.direction === "downstream")
bandwidthContracts[1] = bw;
}
}
}
}
if (applyRF['role_name'] !== "") {
bandwidthContracts = [{
rate: "",
direction: "upstream",
units: "Kbps",
flag: ""
}, {
rate: "",
direction: "downstream",
units: "Kbps",
flag: ""
}];
var cliOutput = WebUtil.execXml(WebUtil.execCommandContextXml + "?show rights " + applyRF['role_name']);
var jsonObj = dataParser.parse(cliOutput)
for (var r = 0; r < jsonObj.tab_data.length; r++) {
var tabData = jsonObj.tab_data[r]
if (tabData.key !== 'Application BW-Contract List')
continue;
var tabList = tabData.data;
for (var i = 0; i < tabList.length; i++) {
var app = {};
var bw = {};
var appCat = "";
var name = "";
var bwName = "";
var bwCheckName = "";
var direction = "";
appCat = tabList[i].type.split(" ");
name = tabList[i].name;
bwName = tabList[i]["bw contract"];
direction = tabList[i].direction.toLowerCase();
if (direction === "upstream"){
bwCheckName = applyRF['role_name'] +"-" + name + "-up-bw";
} else if (direction === "downstream") {
bwCheckName = applyRF['role_name'] +"-"+name+"-dw-bw";
}
if (bwName !== bwCheckName)
continue;
bw.direction = direction;
bw.bwname = bwName;
bw.rate = datadef.getBwDetails(bw.bwname);
bw.flag = '';
bw.units = "Kbps";
if ((appCat[0] === 'app' && !datadef.webContentFlag )|| (appCat[0] === 'web-cc-reputation' && datadef.webContentFlag)) {
if (applicationRole[name] === undefined)
applicationRole[name] = []
applicationRole[name].push(bw);
if (name === applyRF["app_name"]) {
if (bw.direction === "upstream")
bandwidthContracts[0] = bw;
else if ("downstream") {
bandwidthContracts[1] = bw;
}
}
} else if((appCat[0] === 'appcategory' && !datadef.webContentFlag) || (appCat[0] === 'web-cc-category' && datadef.webContentFlag)){
if (appcatRole[name] === undefined)
appcatRole[name] = [];
appcatRole[name].push(bw);
if (name === applyRF["category_name"]) {
if (bw.direction === "upstream")
bandwidthContracts[0] = bw;
else if ("downstream") {
bandwidthContracts[1] = bw;
}
}
}
}
}
}
return {
"application-categories": appcategories,
"application": application,
"application-category-items": this.applicationCategoryItems.sort(),
"application-items": datadef.applicationItems.sort(),
"application-by-cat": datadef.applicationByCat,
"category-by-app": datadef.categoryByApp,
"bandwidth-contract": bandwidthContracts,
"application-categories-role": appcatRole,
"application-role": applicationRole,
"pageID": datadef.pageID,
"webContentFlag": datadef.webContentFlag,
"headers": datadef.headers,
"columns": datadef.columns
};
break;
default:
break;
}
}
