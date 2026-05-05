this.oldID = "";
this.excludelastSelectedRow = "";
this.bwapplastSelectedRow = "";
this.isNew = "";
this.appcategories = [];
this.webcategories = [];
this.webreputations = [];
this.apps = [];
function PolFormatter() {
this.bValid = true;
this.fmtId = function(o) {
if(null == o)
return null;
var ids = new Array();
ids[ids.length] = "name";
ids[ids.length] = o.name;
ids[ids.length] = "rtype";
ids[ids.length] = o.type;
ids[ids.length] = "rcount";
ids[ids.length] = o.rcount;
ids[ids.length] = "usage";
ids[ids.length] = o.roles;
ids[ids.length] = "action";
ids[ids.length] = "";
return ids;
}
this.get = function(o, name) {
if(null == o)
return null;
switch (name) {
case "name": return o.name;
case "rtype": return o.type;
case "rcount": return o.rcount;
case "usage": return o.roles;
default: return null;
}
}
this.fmt = function(o, name) {
if(null == o)
return null;
var out, url;
switch (name) {
case "name": return WebUtil.sgmlEntityEncode(o.name) ;
case "rtype": return o.type;
case "rcount": return o.rcount;
case "usage": return o.roles;
case "action": return this.getActionString(o);
default: return "&nbsp;";
}
}
this.details = function(o) {
return "";
}
this.getAceLength = function(o) {
var k= 0, acelength= 0;
for(k=0;k<o.aces.length;k++)
{
if(o.aces[k]!=null)
acelength++;
}
return acelength;
}
this.getActionString= function(o) {
var elabelstr = "Edit";
var policyVersion = PolicyConfig.version;
var rwflag = WmsPermissions.canRW("Configuration");
var sessionFlag = ((policyVersion == "ip")||(policyVersion == "ipv6") ||((policyVersion == "all")&&(o.type == "session")));
var pefLicFlag = WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW);
if(!rwflag ||(sessionFlag && !pefLicFlag)){
elabelstr = 'View';
}
var tableHTML = "<input class='button' type='button'  value='" + elabelstr + "'";
if(o.name=='vpn-dst-nat')
tableHTML+= " disabled";
if(!PolicyConfig.isNonSystemAccessList(o.name))
tableHTML+= " disabled";
tableHTML +=" OnClick=\"javascript:void(PolicyConfig.addEditPolicykickoff('" +
escape(o.name) + "','"+escape(o.type) +"',false))\"> ";
if(PolicyConfig.version == "eth" || PolicyConfig.version == "mac" ||
PolicyConfig.version == "standard" ||
PolicyConfig.version == "extended" || PolicyConfig.version == "qinq" ||  PolicyConfig.version == "route") {
tableHTML+="<input class='button' type='button' value='Delete'  OnClick=\"javascript:void(PolicyConfig.deletePolicy('" + escape(o.name) + "',"+o.id+",''))\"";
} else {
tableHTML+="<input class='button' type='button' value='Delete'  "+WebUtil.isMaster()+" OnClick=\"javascript:void(PolicyConfig.deletePolicy('" + escape(o.name) + "',"+o.id+",''))\"";
}
if((o.name=='guest')||
(o.name=='logon')||
(o.name=='stateful-dot1x')||
(o.name=='vpn-dst-nat')||
(o.name=='stateful-kerberos')||
(o.name=='global-geolocation-acl'))
{
tableHTML+= " disabled";
}
if(!PolicyConfig.isNonSystemAccessList(o.name))
tableHTML+= " disabled";
tableHTML+=">";
return tableHTML;
}
this.wrap = function(o, name) {
if (null == o) {
return null;
}
var retValue = false;
switch (name) {
case "usage":
retValue = true;
break;
case "rtype":
case "rcount":
case "action":
case "name":
default:
retValue = false;
}
return retValue;
}
}
var vlanArrNode = new Array();
var dr = WebUtil.executeCommand("show vlan status");
if(null != dr) {
var mr = WebUtil.parseCliTable(dr);
for(var t=0; t< mr[0].rows.length; t++){
vlanArrNode.push(mr[0].rows[t][0]);
}
}
function addToEthList(actions, ethno, wildcard, mirror, isAdded, isDeleted, justAdded) {
this.action = actions;
this.ethno  = ethno;
this.wildcard = wildcard;
this.mirror = mirror;
this.added  = (!isAdded) ? false : true;
this.deleted = (!isDeleted) ? false : true;
this.jadded  = (!justAdded) ? false : true;
}
function addToMacList(actions, host, wildcard, mirror, isAdded, isDeleted, justAdded) {
this.action = actions;
this.host   = host;
this.wildcard = wildcard;
this.mirror = mirror;
this.added  = (!isAdded) ? false : true;
this.deleted = (!isDeleted) ? false : true;
this.jadded  = (!justAdded) ? false : true;
}
function addToStdList(actions, host, wildcard, ipVersion, isAdded, isDeleted, justAdded) {
this.action = actions;
this.host   = host;
this.wildcard = wildcard;
this.ipVersion = ipVersion;
this.added  = (!isAdded) ? false : true;
this.deleted = (!isDeleted) ? false : true;
this.jadded  = (!justAdded) ? false : true;
}
function addToQinqList(actions, sv, mv, subaction, subsubaction, subaction_swap_outervlan, subsubaction_swap_innervlan, isAdded, isDeleted, justAdded) {
this.action = actions;
this.outervlan = sv;
this.innervlans = mv;
this.subaction  = subaction;
this.subaction_swap_outervlan = subaction_swap_outervlan;
this.subsubaction  = subsubaction;
this.subsubaction_swap_innervlan  = subsubaction_swap_innervlan;
this.added  = (!isAdded) ? false : true;
this.deleted = (!isDeleted) ? false : true;
this.jadded  = (!justAdded) ? false : true;
this.operations = function () {
if (this.subaction == "pop") {
if (this.subsubaction == "pop")
return "pop pop"
else if (this.subsubaction == "swap")
return "pop swap(" + this.subsubaction_swap_innervlan + ")"
} else if (this.subaction == "swap") {
var op = "";
op += "swap("+ this.subaction_swap_outervlan +")"
if (this.subsubaction == "swap")
op += " swap(" + this.subsubaction_swap_innervlan + ")"
return op
} else
return ""
}
}
function addToExtndList(actions, protocol, hostsrc, wildcardsrc, hostdest, wildcarddest, protocolOption, ipVersion, isAdded, isDeleted, justAdded) {
this.action = actions;
this.protocol = protocol;
if(protocol=='icmp' || protocol=='icmpv6') {
if(wildcardsrc && hostsrc != 'any') {
if(ipVersion=='ipv6') {
this.wildcardsrc = hostsrc + "/" + wildcardsrc;
} else {
this.wildcardsrc = hostsrc + " " + wildcardsrc;
}
this.hostsrc = "";
} else {
this.hostsrc   = hostsrc;
this.wildcardsrc = "";
}
if(wildcarddest) {
if(ipVersion=='ipv6') {
this.wildcarddest = hostdest + "/" + wildcarddest;
} else {
this.wildcarddest = hostdest + " " + wildcarddest;
}
this.hostdest = "";
} else {
this.hostdest = hostdest;
this.wildcarddest = "";
}
} else {
this.hostsrc   = hostsrc;
this.wildcardsrc = wildcardsrc;
this.hostdest = hostdest;
this.wildcarddest = wildcarddest;
}
if(protocolOption.value)
this.protocolOption = protocolOption.value;
if(protocolOption.destivalue)
this.destiprotocolOption = protocolOption.destivalue;
this.ipVersion = ipVersion;
this.added  = (!isAdded) ? false : true;
this.deleted = (!isDeleted) ? false : true;
this.jadded  = (!justAdded) ? false : true;
}
function addToGeolocList(position, actions, direction, locationType, locationName, anonymousProxy, log, mirror, isAdded, isDeleted, justAdded) {
this.position = position;
this.action = actions;
this.direction   = direction;
this.locationType = locationType;
this.locationName = locationName;
this.anonymousProxy = anonymousProxy;
this.log = log;
this.mirror = mirror;
this.added  = (!isAdded) ? false : true;
this.deleted = (!isDeleted) ? false : true;
this.jadded  = (!justAdded) ? false : true;
}
this.getPolicyNameDelimiter = function(pname) {
var delimiter = "\"";
if (pname.search("\"") > -1) {
delimiter = "\'";
} else if (pname.search("\"") > -1 && pname.search("\'") > -1) {
delimiter = "";
}
return delimiter;
}
function EthertypePolicyConfig() {
this.aclEth = new Array();
this.getCfgNode = function(polName) {
var cmd = "show ip access-list \""+polName+"\"";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
return dataNode;
}
this.getEthCfgObj = function(polName,calledFrom,copyPolicy) {
this.aclEth = new Array();
var dataNode = this.getCfgNode(polName);
var row0 = dataNode.getElementsByTagName("data");
var str = JsspCore.trim(row0[0].firstChild.nodeValue);
if(str.match(new RegExp("ip access-list (.*) (.*)"))) {
this.name = RegExp.$2;
this.type = RegExp.$1;
}
var row = dataNode.getElementsByTagName("r");
var name = "";
try {
for(var i=0; i<row.length; i++) {
var str = row[i].childNodes;
var action = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
var etype = str[2].hasChildNodes() ? str[2].firstChild.nodeValue : "";
var mirror = str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
var stretype = etype.split(" ");
var added = false;
if(calledFrom == "roles" && copyPolicy == true)
added = true;
if(etype == "any")
this.aclEth[this.aclEth.length] = new addToEthList(action, stretype[0],"", mirror,added);
else
this.aclEth[this.aclEth.length] = new addToEthList(action, stretype[0], stretype[1], mirror,added);
}
} catch(e) {}
}
this.validatePolicyName = function(polName, polType) {
var flag = true;
if(polType == "eth") {
if( polName.match(new RegExp("^[0-9]+$")) ) {
var loRange = 200;
var hiRange = 299;
flag = WebUtil.checkRange(parseInt(polName), loRange, hiRange);
var msg = "Invalid Range for Ethertype Policy Name ("+loRange+"-"+hiRange+")";
if(!flag)
return new Array(flag, msg);
}
return new Array(flag, "");
} else if(polType == "mac") {
if( polName.match(new RegExp("^[0-9]+$")) ) {
var loRange1 = 700;
var hiRange1 = 799;
var loRange2 = 1200;
var hiRange2 = 1299;
flag = (WebUtil.checkRange(parseInt(polName), loRange1, hiRange1)) || (WebUtil.checkRange(parseInt(polName), loRange2, hiRange2));
var msg = "Invalid Range for MAC Policy Name ("+loRange1+"-"+hiRange1+" or "+loRange2+"-"+hiRange2+")";
if(!flag)
return new Array(flag, msg);
}
return new Array(flag, "");
} else if(polType == "standard") {
if( polName.match(new RegExp("^[0-9]+$")) ) {
var loRange1 = 1;
var hiRange1 = 99;
var loRange2 = 1300;
var hiRange2 = 1399;
flag = (WebUtil.checkRange(parseInt(polName), loRange1, hiRange1)) || (WebUtil.checkRange(parseInt(polName), loRange2, hiRange2));
var msg = "Invalid Range for Standard Policy Name ("+loRange1+"-"+hiRange1+" or "+loRange2+"-"+hiRange2+")";
if(!flag)
return new Array(flag, msg);
}
return new Array(flag, "");
}else if(polType == "extended") {
if( polName.match(new RegExp("^[0-9]+$")) ) {
var loRange1 = 100;
var hiRange1 = 199;
var loRange2 = 2000;
var hiRange2 = 2699;
flag = (WebUtil.checkRange(parseInt(polName), loRange1, hiRange1)) || (WebUtil.checkRange(parseInt(polName), loRange2, hiRange2));
var msg = "Invalid Range for Extended Policy Name ("+loRange1+"-"+hiRange1+" or "+loRange2+"-"+hiRange2+")";
if(!flag)
return new Array(flag, msg);
}
return new Array(flag, "");
} else if(polType == "geolocation") {
return new Array(flag, "");
} else {
;
}
}
this.delEthCfg = function(polName, id) {
var node = this.aclEth[id];
var cMsg = "Are you sure you want to delete filter \"";
cMsg += node.action + " " + node.ethno + " " + node.wildcard +"?";
if(!confirm(cMsg)) return;
var vm = document.getElementById("filterTable");
node.deleted = true;
vm.innerHTML = this.showEthCfg(polName, true);
for (var n = 0; n < PolicyConfig.sessionAcls.length; n++){
if (PolicyConfig.sessionAcls[n].name == polName){
for(var k=0;k<PolicyConfig.sessionAcls[n].aces.length;k++) {
if(k==id) {
PolicyConfig.sessionAcls[n].aces[k].deleted = true;
}
}
}
}
}
this.showEthCfg = function(polName, gotData,calledFrom,copyPolicy) {
var str = "";
var ptypeSel = document.getElementsByName('ptype')[0];
if(!(ptypeSel == undefined))
ptypeSel.disabled = false;
str = "<table class='datatable zebrastrip'><tbody>";
str += "<th>Action</th><th>Ethertype Number</th><th>Subnet Bits</th><th>Mirror</th><th>Actions</th>";
if(polName) {
if(!gotData) this.getEthCfgObj(polName,calledFrom,copyPolicy);
else if(calledFrom == "roles")this.aclEth = PolicyConfig.sessionAcl.aces;
for(var i=0; i<this.aclEth.length; i++) {
var node = this.aclEth[i];
if(node.deleted) continue;
if(!(ptypeSel == undefined))
ptypeSel.disabled = true;
str += "<tr><td>"+node.action+"</td>";
str += "<td>";
str += (node.ethno != "any") ? parseInt(node.ethno) : node.ethno;
str += "</td>";
str += "<td>";
str += (node.wildcard != "" && parseInt(node.wildcard))?parseInt(node.wildcard): node.wildcard;
str += "</td>";
str += "<td>"+node.mirror+"</td>";
str += "<td><input type='button' class='button' value=' Delete ' onClick='EthPolicyConfig.delEthCfg(\""+polName+"\", "+i+")' /></td></tr>";
}
}
else
this.aclEth = new Array();
if( !polName || this.aclEth.length == 0) {
str += "<tr><td colspan='5'>None found</td></tr>";
if(!polName) polName = document.getElementsByName("pname")[0].value;
}
str += "<tr class='datatableplaintr'><td colspan='5'><input type='button' class='button' value=' Add ' onClick='EthPolicyConfig.addEthFilter(\""+polName+"\")' /></td></tr>";
str += "</tbody></table>";
return str;
}
this.addEthFilter = function(polName) {
var policyTxt = document.getElementsByName("pname")[0];
if(policyTxt) {
if(!JsspCore.trim(policyTxt.value)) {
alert("Invalid Policy name value.");
return;
}
else
var vFlag = this.validatePolicyName(policyTxt.value, "eth");
if(!vFlag[0]) {
alert(vFlag[1]);
return;
}
}
var str = "";
str = "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>IP Version</td>";
str += "<td><div id='ethVersionSelect'><select name='ip-version'>";
str += "<option value='ipv4' ";
str += (this.version == "ipv4") ? "selected" : "";
str += ">IPv4</option> ";
str += "</select></div></td></tr>";
str += "<tr><td class='labelcell'>Action</td>";
str += "<td><select name='ethAction'><option value='deny'>Deny</option><option value='permit' selected>Permit</option></select>";
str += "<tr><td class='labelcell'>Ethertype number</td>";
str += "<td><div id='ethNumSelect'><select name='ethNo' onChange='EthPolicyConfig.onChangeEthertype()'><option value='any' selected>Any</option>";
str += "<option value='enterValue'>Ethertype value</option></select>";
str += "</div></td></tr>";
str += "<tr><td class='labelcell'>Subnet bits</td>";
str += "<td><input type='text' name='Wildcard' disabled /></td></tr>";
str += "<tr><td class='labelcell'>Mirror</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='MirrorEth'/></td></tr>";
str += "<tr><td colspan='2'><input type='button' class='button' value=' Add ' onClick='EthPolicyConfig.onAddEthFilter(\""+polName+"\")' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='EthPolicyConfig.onCancelEthFilter()' /></td></tr>";
str += "</tbody></table>";
var vm = WebUtil.show ("AddFilterUI", true);
vm.firstChild.innerHTML = str;
this.onChangeEthertype();
}
this.onChangeEthertype = function() {
var str = "";
var vm = document.getElementById("ethNumSelect");
var sel = document.getElementsByName('ethNo')[0];
var wcf = document.getElementsByName("Wildcard")[0];
var selLabel = (sel.value == "enterValue") ? "selected" : "";
str = "<select name='ethNo' onChange='EthPolicyConfig.onChangeEthertype()'><option value='any'>Any</option><option value='enterValue' "+selLabel+">Enter Value</option></select>";
if(sel.value == "enterValue") {
str += "&nbsp;<input type='text' name='ethNoValue' />";
wcf.disabled = false;
wcf.style.backgroundColor = WebUtil.enabledColor;
} else {
wcf.disabled = true;
wcf.style.backgroundColor = WebUtil.disabledColor;
}
vm.innerHTML = str;
}
this.onCancelEthFilter = function() {
var vm = WebUtil.show ("AddFilterUI", false);
vm.firstChild.innerHTML = "";
}
this.onAddEthFilter = function(polName) {
if(!polName) polName = document.getElementsByName("pname")[0].value;
var obj = this.validateEthInput();
if(obj[0]) {
var act = document.getElementsByName("ethAction")[0];
this.aclEth[this.aclEth.length] = new addToEthList(act.value, obj[1].value, obj[2].value, obj[3].value, true);
this.onCancelEthFilter();
var vm = document.getElementById("filterTable");
vm.innerHTML = this.showEthCfg(polName, true);
}
}
this.validateEthInput = function() {
var ethNo = document.getElementsByName("ethNoValue")[0];
var ethSel = document.getElementsByName("ethNo")[0];
var wildCard = document.getElementsByName("Wildcard")[0];
var mirrorEth = document.getElementsByName("MirrorEth")[0];
if(ethSel.value != "any" && (ethNo.value < 0 || ethNo.value > 65535)) {
alert("Invalid Ethertype value.");
ethNo.select();
return new Array(false);
}
if(isNaN(wildCard.value)==true || wildCard.value < 0 || wildCard.value > 65535) {
alert("Invalid Wildcard bits value.");
wildCard.select();
return new Array(false);
}
var tmpObj = new Object();
tmpObj.value = "";
if(mirrorEth.checked){
tmpObj.value = "Yes";
}
if(ethSel.value == "any")
return new Array(true, ethSel, wildCard, tmpObj);
else
return new Array(true, ethNo, wildCard, tmpObj);
}
this.buildCommands = function(isView, polName, polType, bRoleadd,aces,calledFrom) {
var cmd = new Array();
var addMode = true;
var q = new JsxwQuery();
var policyName = "";
var policyType = "";
var addMode    = bRoleadd || (q.getValue("mode") == "new");
if(!polName && !polType) {
policyName = (q.getValue("policy")) ? q.getValue("policy") : document.getElementsByName("pname")[0].value;
policyName = WebUtil.decodeUiValue(policyName);
policyType = (!q.getValue("policy")) ? document.getElementsByName("ptype")[0].value : "";
if(policyType == "") {
addMode = false;
var aclObj = PolicyConfig.getAclType(policyName);
policyType = aclObj.type;
}
} else {
policyName = polName;
policyType = polType;
}
if(addMode) {
var debug = "";
for(key in this.aclEth) {
debug += "\n"+key;
}
}
var delimiter = getPolicyNameDelimiter(policyName);
var vers = policyType == "v6-sess" ? "ipv6" : "ip";
var baseCmd = vers + " access-list " + policyType + " " + delimiter + policyName + delimiter;
var tabChr = (isView) ? "&nbsp;&nbsp;&nbsp;&nbsp;" : baseCmd;
var counter = 0;
cmd[cmd.length] = baseCmd;
var node;
switch(policyType){
case "eth":
if(calledFrom == "roles")
node = aces;
else
node = this.aclEth;
break;
case "mac":
if(calledFrom == "roles")
node = aces;
else
node = MacPolicyConfig.aclMac;
break;
case "standard":
node = StdPolicyConfig.aclStd;
break;
case "extended":
node = ExtndPolicyConfig.aclExtnd;
break;
case "qinq":
node = QinQPolicyConfig.aclQinq;
break;
case "geolocation":
node = GeolocPolicyConfig.aclGeoloc;
break;
}
for(var i=0; i<node.length; i++) {
var actionCmd = (node[i].ipVersion == 'ipv6')?node[i].ipVersion +" "+node[i].action+" ":node[i].action+" ";
switch(policyType){
case "eth":
actionCmd += node[i].ethno;
actionCmd += " "+node[i].wildcard;
break;
case "mac":
actionCmd += node[i].host;
actionCmd += " "+node[i].wildcard;
break;
case "standard":
var str = node[i].host;
var tmpStr = str.split(" ");
if((tmpStr[2] == undefined)&&(str != "any")) {
if(node[i].wildcard == "") {
str = "host "+str;
}
}
actionCmd += str;
if(node[i].ipVersion=="ipv6" && node[i].wildcard != "")
actionCmd += "/"+node[i].wildcard;
else
actionCmd += " "+node[i].wildcard;
break;
case "extended":
actionCmd += node[i].protocol+" ";
if(node[i].protocol.indexOf('icmp') != -1) {
if(node[i].hostsrc) {
if (node[i].hostsrc == "any") {
actionCmd += " " + node[i].hostsrc;
} else {
actionCmd += " host " + node[i].hostsrc;
}
}
if(node[i].wildcardsrc){
actionCmd += " " + node[i].wildcardsrc;
}
if(node[i].hostdest) {
if (node[i].hostdest == "any") {
actionCmd += " " + node[i].hostdest;
} else {
actionCmd += " host " + node[i].hostdest;
}
}
if(node[i].wildcarddest){
actionCmd += " " + node[i].wildcarddest;
}
if(node[i].protocolOption)
actionCmd += " " + node[i].protocolOption;
} else {
if (node[i].hostsrc == "any") {
actionCmd += " " + node[i].hostsrc;
} else {
if((node[i].wildcardsrc == "")) {
actionCmd += " host "+node[i].hostsrc;
} else {
if(node[i].ipVersion=="ipv6" && node[i].wildcard != "") {
actionCmd += node[i].hostsrc +"/"+node[i].wildcardsrc;
} else {
actionCmd += node[i].hostsrc +" "+node[i].wildcardsrc;
}
}
}
if(node[i].protocolOption)
actionCmd += " "+node[i].protocolOption;
if (node[i].hostdest == "any") {
actionCmd += " " + node[i].hostdest;
} else {
if (node[i].wildcarddest == "") {
actionCmd += " "+" host "+node[i].hostdest;
} else {
if((node[i].ipVersion=="ipv6") && (node[i].wildcard != "")) {
actionCmd += " "+node[i].hostdest +"/"+node[i].wildcarddest;
} else {
actionCmd += " "+node[i].hostdest +" "+node[i].wildcarddest;
}
}
}
if(node[i].destiprotocolOption)
actionCmd += " "+node[i].destiprotocolOption;
}
break;
case "qinq":
actionCmd += " " + node[i].outervlan
actionCmd += " " + node[i].innervlans
if (!node[i].deleted) {
actionCmd += " " + node[i].subaction
if (node[i].subaction == "pop") {
if (node[i].subsubaction == "pop")
actionCmd += " pop"
else if (node[i].subsubaction == "swap")
actionCmd += " swap " + node[i].subsubaction_swap_innervlan
} else if (node[i].subaction == "swap") {
var op = "";
op += node[i].subaction_swap_outervlan
if (node[i].subsubaction == "swap")
op += " swap " + node[i].subsubaction_swap_innervlan
actionCmd += " " + op
}
}
break;
case "geolocation":
actionCmd += node[i].direction;
if (node[i].anonymousProxy) {
actionCmd += " anonymous_proxy";
} else {
actionCmd += " " + node[i].locationType;
if (node[i].locationName) {
actionCmd += " \"" + node[i].locationName + "\"";
}
}
if (node[i].added && !node[i].deleted) {
if (node[i].position !== null) {
actionCmd += " position " + node[i].position;
}
if (node[i].log && node[i].log != "") {
actionCmd += " log";
}
}
break;
}
if(node[i].added && !node[i].deleted) {
if(node[i].mirror && node[i].mirror != "")
actionCmd += "  mirror";
cmd[cmd.length] = tabChr + " " + actionCmd;
counter+=1;
}
else if(!node[i].added && node[i].deleted) {
cmd[cmd.length] = tabChr + " no " + actionCmd;
counter+=1;
} else if(node[i].jadded && node[i].added) {
cmd[cmd.length] = tabChr + " " + actionCmd;
counter+=1;
if((policyType == "eth" || policyType == "mac") && node[i].deleted){
cmd[cmd.length] = tabChr + " no " + actionCmd;
counter+=1;
}
}
}
if(isView) cmd[cmd.length] = "!";
if(addMode || (!addMode && counter > 0)) return cmd;
else return new Array();
}
this.copyCfgPolicy = function(polName, polType, newPolName) {
var fpList = new Array();
if(polType == "eth") {
var aclEthList = this.aclEth;
for(var i=0; i<aclEthList.length; i++) {
fpList[fpList.length] = new addToEthList(aclEthList[i].action, aclEthList[i].ethno, aclEthList[i].wildcard, aclEthList[i].mirror, aclEthList[i].added, aclEthList[i].deleted, true);
}
this.aclEth = new Array();
this.aclEth = fpList;
}
else if(polType == "mac") {
var aclMacList = MacPolicyConfig.aclMac;
for(var i=0; i<aclMacList.length; i++) {
fpList[fpList.length] = new addToMacList(aclMacList[i].action, aclMacList[i].host, aclMacList[i].wildcard, aclMacList[i].mirror, aclMacList[i].added, aclMacList[i].deleted, true);
}
MacPolicyConfig.aclMac = new Array();
MacPolicyConfig.aclMac = fpList;
}
else if(polType == "standard") {
var aclStdList = StdPolicyConfig.aclStd;
for(var i=0; i<aclStdList.length; i++) {
fpList[fpList.length] = new addToStdList(aclStdList[i].action, aclStdList[i].host, aclStdList[i].wildcard, aclStdList[i].added, aclStdList[i].deleted, true);
}
StdPolicyConfig.aclStd = new Array();
StdPolicyConfig.aclStd = fpList;
}
else if(polType == "extended") {
var aclExtndList = ExtndPolicyConfig.aclExtnd;
for(var i=0; i<aclExtndList.length; i++) {
fpList[fpList.length] = new addToExtndList(aclExtndList[i].action, aclExtndList[i].protocol, aclExtndList[i].hostsrc, aclExtndList[i].wildcardsrc, aclExtndList[i].hostdest, aclExtndList[i].wildcarddest, aclExtndList[i].protocolOption, aclExtndList[i].added, aclExtndList[i].deleted, true);
}
ExtndPolicyConfig.aclExtnd = new Array();
ExtndPolicyConfig.aclExtnd = fpList;
}
else if(polType == "geolocation") {
var aclGeolocList = GeolocPolicyConfig.aclGeoloc;
for(var i=0; i<aclGeolocList.length; i++) {
fpList[fpList.length] = new addToGeolocList(aclGeolocList[i].position, aclGeolocList[i].action, aclGeolocList[i].direction, aclGeolocList[i].locationType, aclGeolocList[i].locationName, aclGeolocList[i].anonymousProxy, aclGeolocList[i].log, aclGeolocList[i].mirror, aclGeolocList[i].added, aclGeolocList[i].deleted, true);
}
GeolocPolicyConfig.aclGeoloc = new Array();
GeolocPolicyConfig.aclGeoloc = fpList;
}
}
}
EthPolicyConfig = new EthertypePolicyConfig();
function MACPolicyConfig() {
this.aclMac = new Array();
this.getMacCfgObj = function(polName,calledFrom,copyPolicy) {
this.aclMac = new Array();
var dataNode = EthPolicyConfig.getCfgNode(polName);
var row = dataNode.getElementsByTagName("data");
var name = "";
try {
for(var i=0; i<row.length; i++) {
var str = JsspCore.trim(row[i].firstChild.nodeValue);
if(str.match(new RegExp("ip access-list (.*) (.*)"))) {
this.name = RegExp.$2;
this.type = RegExp.$1;
} else if(str.match(new RegExp("(permit|deny) (.*)"))) {
var tmpStr1 = RegExp.$2;
var hostStr1 = tmpStr1.split(" ");
var host = hostStr1[0];
var tmpMirror = "";
if(hostStr1[hostStr1.length-1] == "mirror")
tmpMirror = "Yes";
var added = false;
if(calledFrom == "roles" && copyPolicy == true)
added = true;
if(host == "host")
this.aclMac[this.aclMac.length] = new addToMacList(RegExp.$1, hostStr1[1], "", tmpMirror,added);
else {
if(host == "any")
this.aclMac[this.aclMac.length] = new addToMacList(RegExp.$1, host, "" , tmpMirror,added);
else
this.aclMac[this.aclMac.length] = new addToMacList(RegExp.$1, host, hostStr1[1], tmpMirror,added);
}
}
}
} catch(e) {}
}
this.showMacCfg = function(polName, gotData,calledFrom,copyPolicy) {
var str = "";
var ptypeSel = document.getElementsByName('ptype')[0];
if(!(ptypeSel == undefined))
ptypeSel.disabled = false;
str = "<table class='datatable zebrastrip'><tbody>";
str += "<th>Action</th><th>Host MAC Address</th><th>Subnet Bits</th><th>Mirror</th><th>Actions</th>";
if(polName) {
if(!gotData) this.getMacCfgObj(polName,calledFrom,copyPolicy);
else if(calledFrom == "roles") this.aclMac = PolicyConfig.sessionAcl.aces;
for(var i=0; i<this.aclMac.length; i++) {
var node = this.aclMac[i];
if(node.deleted) continue;
if(!(ptypeSel == undefined))
ptypeSel.disabled = true;
str += "<tr><td>"+node.action+"</td>";
str += "<td>"+node.host+"</td>";
str += "<td>"+node.wildcard+"</td>";
str += "<td>"+node.mirror+"</td>";
str += "<td><input type='button' class='button' value=' Delete ' onClick='MacPolicyConfig.delMacCfg(\""+polName+"\", "+i+")' /></td></tr>";
}
}
else
this.aclMac =  new Array();
if( !polName || this.aclMac.length == 0) {
str += "<tr><td colspan='5'>None found</td></tr>";
if(!polName) polName = document.getElementsByName("pname")[0].value;
}
str += "<tr class='datatableplaintr'><td colspan='5'><input type='button' class='button' value=' Add ' onClick='MacPolicyConfig.addMacFilter(\""+polName+"\")' /></td></tr>";
str += "</tbody></table>";
return str;
}
this.delMacCfg = function(polName, id) {
var node = this.aclMac[id];
var cMsg = "Are you sure you want to delete filter \"";
cMsg += node.action + " " + node.host + " " + node.wildcard +"?";
if(!confirm(cMsg)) return;
var vm = document.getElementById("filterTable");
node.deleted = true;
vm.innerHTML = this.showMacCfg(polName, true);
for (var n = 0; n < PolicyConfig.sessionAcls.length; n++){
if (PolicyConfig.sessionAcls[n].name == polName){
for(var k=0;k<PolicyConfig.sessionAcls[n].aces.length;k++) {
if(k==id) {
PolicyConfig.sessionAcls[n].aces[k].deleted = true;
}
}
}
}
}
this.addMacFilter = function(polName) {
var policyTxt = document.getElementsByName("pname")[0];
if(policyTxt) {
if(!JsspCore.trim(policyTxt.value)) {
alert("Invalid Policy name value.");
return;
}
else
var vFlag = EthPolicyConfig.validatePolicyName(policyTxt.value, "mac");
if(!vFlag[0]) {
alert(vFlag[1]);
return;
}
}
var str = "";
str = "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>IP Version</td>";
str += "<td><div id='macVersionSelect'><select name='ip-version'>";
str += "<option value='ipv4' ";
str += (this.version == "ipv4") ? "selected" : "";
str += ">IPv4</option> ";
str += "</select></div></td></tr>";
str += "<tr><td class='labelcell'>Action</td>";
str += "<td><select name='macAction'><option value='deny'>Deny</option><option value='permit' selected>Permit</option></select>";
str += "<tr><td class='labelcell'>MAC Address</td>";
str += "<td><div id='macSelect'><select name='macAddr' onChange='MacPolicyConfig.onChangeMac()'><option value='any' selected>Any</option>";
str += "<option value='enterHost'>Host MAC Address</option>";
str += "<option value='enterValue'>MAC Address Value</option></select>";
str += "</div></td></tr>";
str += "<tr><td class='labelcell'>Subnet bits</td>";
str += "<td><input type='text' name='Wildcard' disabled /></td></tr>";
str += "<tr><td class='labelcell'>Mirror</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='MirrorMac'/></td></tr>";
str += "<tr><td colspan='2'><input type='button' class='button' value=' Add ' onClick='MacPolicyConfig.onAddMacFilter(\""+polName+"\")' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='MacPolicyConfig.onCancelMacFilter()' /></td></tr>";
str += "</tbody></table>";
var vm = WebUtil.show ("AddFilterUI", true);
vm.firstChild.innerHTML = str;
this.onChangeMac();
}
this.onChangeMac = function() {
var str = "";
var vm = document.getElementById("macSelect");
var wc = document.getElementsByName("Wildcard")[0];
var sel = document.getElementsByName('macAddr')[0];
var selLabel = (sel.value == "enterValue") ? "selected" : "";
str = "<select name='macAddr' onChange='MacPolicyConfig.onChangeMac()'><option value='any'>Any</option>";
str += "<option value='enterHost' ";
str += (sel.value == "enterHost") ? "selected" : "";
str += ">Host MAC Address</option>";
str += "<option value='enterValue' ";
str += (sel.value == "enterValue") ? "selected" : "";
str += ">MAC Address Value</option></select>";
if(sel.value == "enterValue" || sel.value == "enterHost") {
str += "&nbsp;<input type='text' name='macValue' />";
}
if(sel.value == "any" || sel.value == "enterHost") {
wc.disabled = true;
wc.style.backgroundColor = WebUtil.disabledColor;
} else {
wc.disabled = false;
wc.style.backgroundColor = WebUtil.enabledColor;
}
vm.innerHTML = str;
}
this.onCancelMacFilter = function() {
var vm = WebUtil.show ("AddFilterUI", false);
vm.firstChild.innerHTML = "";
}
this.onAddMacFilter = function(polName) {
if(!polName) polName = document.getElementsByName("pname")[0].value;
var obj = this.validateMacInput();
if(obj[0]) {
var act = document.getElementsByName("macAction")[0];
this.aclMac[this.aclMac.length] = new addToMacList(act.value, obj[1].value, obj[2].value, obj[3].value, true);
this.onCancelMacFilter();
var vm = document.getElementById("filterTable");
vm.innerHTML = this.showMacCfg(polName, true);
}
}
this.validateMacInput = function() {
var macVal = document.getElementsByName("macValue")[0];
var macSel = document.getElementsByName("macAddr")[0];
var wildCard = document.getElementsByName("Wildcard")[0];
var mirrorMac = document.getElementsByName("MirrorMac")[0];
var macRegExp = new RegExp("^[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}$");
if(macSel.value != "any") {
if(!macVal.value.match(macRegExp)) {
alert("Invalid MAC Address value.");
macVal.select();
return new Array(false);
}
if(macSel.value != "enterHost" && !wildCard.value.match(macRegExp)) {
alert("Invalid Subnet bits value.");
wildCard.select();
return new Array(false);
}
}
var tmpObj = new Object();
tmpObj.value = "";
if(mirrorMac.checked){
tmpObj.value = "Yes";
}
if(macSel.value == "any")
return new Array(true, macSel, wildCard, tmpObj);
else
return new Array(true, macVal, wildCard, tmpObj);
}
this.buildCommands = function(isView) {
return EthPolicyConfig.buildCommands(isView);
}
}
MacPolicyConfig = new MACPolicyConfig();
function ExtndPolicyConfig() {
this.aclExtnd = new Array();
this.getHostValue = function(host_str) {
var r_host_str ="";
if(host_str.match("host")) {
r_host_str = host_str.replace("host ", "");
} else {
r_host_str = host_str;
}
return r_host_str;
}
this.getExtndCfgObj = function(polName){
this.aclExtnd = new Array();
var dataNode = EthPolicyConfig.getCfgNode(polName);
var row = dataNode.getElementsByTagName("data");
var name = "";
try {
for(var i=0; i<row.length; i++) {
if(row[i]) {
var version_string  = JsspCore.trim(row[i].firstChild.nodeValue);
if(version_string.indexOf('ipv6') == -1){
var extnd_pattern1 = new RegExp(/(permit|deny) (any|[\d]+) (any|host .*|[\d.]+ [\d.]+) (any|host .*|[\d.]+ [\d.]+)/);
var extnd_pattern2 = new RegExp(/(permit|deny) (icmp|igmp) (any|host .*) (any|host .*) (.*) (.*)/);
var extnd_pattern2_1 = new RegExp(/(permit|deny) (icmp|igmp) (any|host .*) (any|host .*) (.*)/);
var extnd_pattern3 = new RegExp(/(permit|deny) (tcp|udp) (any|host .*) (any|host .*) (.*) (.*)/);
var extnd_pattern4 = new RegExp(/(permit|deny) (tcp|udp) (any|host .*) (range [\d]+ [\d]+|eq [\d]+|gt [\d]+|lt [\d]+|neq [\d]+) (any|host .*)/);
var extnd_pattern5 = new RegExp(/(permit|deny) (tcp|udp) (any|host .*) (any|host .*) (range [\d]+ [\d]+|eq [\d]+|gt [\d]+|lt [\d]+|neq [\d]+)/);
var extnd_pattern6 = new RegExp(/(permit|deny) (tcp|udp) (any|host .*) (range [\d]+ [\d]+|eq [\d]+|gt [\d]+|lt [\d]+|neq [\d]+) (any|host .*) (range [\d]+ [\d]+|eq [\d]+|gt [\d]+|lt [\d]+|neq [\d]+)/);
var extnd_pattern7 = new RegExp(/(permit|deny) (tcp|udp) (any|host .*) (any|host .*)/);
var extnd_pattern8 = new RegExp(/(permit|deny) (icmp) (any|host .*) (.*) (.*) (.*) (.*)/);
var extnd_pattern9 = new RegExp(/(permit|deny) (icmp) (.*) (.*) (any|host .*) (.*) (.*)/);
var extnd_pattern10 = new RegExp(/(permit|deny) (icmp) (.*) (.*) (.*) (.*) (.*) (.*)/);
}else{
var extnd_pattern1 = new RegExp(/(ipv6) (permit|deny) (any|[\d]+) (any|.*) (any|.*)/);
var extnd_pattern2 = new RegExp(/(ipv6) (permit|deny) (icmpv6) (any|host .*) (any|host .*) (.*) (.*)/);
var extnd_pattern2_1 = new RegExp(/(ipv6) (permit|deny) (icmpv6) (any|host .*) (any|host .*) (.*)/);
var extnd_pattern4 = new RegExp(/(ipv6) (permit|deny) (tcp|udp) (any|.*) (range [\d]+ [\d]+|eq [\d]+|gt [\d]+|lt [\d]+|neq [\d]+) (any|host .*)/);
var extnd_pattern3 = new RegExp(/(ipv6) (permit|) (tcp|udp) (any|.*) (any|.*) (.*) (.*)/);
var extnd_pattern5 = new RegExp(/(ipv6) (permit|deny) (tcp|udp) (any|.*) (any|.*) (range [\d]+ [\d]+|eq [\d]+|gt [\d]+|lt [\d]+|neq [\d]+)/);
var extnd_pattern6 = new RegExp(/(ipv6) (permit|deny) (tcp|udp) (any|.*) (range [\d]+ [\d]+|eq [\d]+|gt [\d]+|lt [\d]+|neq [\d]+) (any|.*) (range [\d]+ [\d]+|eq [\d]+|gt [\d]+|lt [\d]+|neq [\d]+)/);
var extnd_pattern7 = new RegExp(/(ipv6) (permit|deny) (tcp|udp) (any|host .*) (any|host .*)/);
var extnd_pattern8 = new RegExp(/(ipv6) (permit|deny) (icmpv6) (any|host .*) (.*\/.*) (.*) (.*)/);
var extnd_pattern9 = new RegExp(/(ipv6) (permit|deny) (icmpv6) (.*\/.*) (any|host .*) (.*) (.*)/);
var extnd_pattern10 = new RegExp(/(ipv6) (permit|deny) (icmpv6) (.*\/.*) (.*\/.*) (.*) (.*)/);
}
}
var actions="", protocol="", hostsrc="", destsrc="", s_hostsrc="", s_destsrc="", wildcardsrc="", wildcarddest="", ipVersion="";
var prot_opt="", srcopt="", destopt="";
var protocolOption = new Object();
var str = JsspCore.trim(row[i].firstChild.nodeValue);
if(str.match(new RegExp("ip access-list (.*) (.*)"))) {
this.name = RegExp.$2;
this.type = RegExp.$1;
} else {
if(str.match(extnd_pattern1)) {
if(str.indexOf('ipv6') == -1){
ipVersion = "ipv4";
actions  = RegExp.$1;
protocol = RegExp.$2;
hostsrc  = RegExp.$3;
destsrc  = RegExp.$4;
}else{
ipVersion = RegExp.$1;
actions  = RegExp.$2;
protocol = RegExp.$3;
hostsrc  = RegExp.$4;
destsrc  = RegExp.$5;
}
if (hostsrc.match(new RegExp(/([\d.]+) ([\d.]+)/))) {
hostsrc=RegExp.$1;
wildcardsrc=RegExp.$2;
}
if (destsrc.match(new RegExp(/([\d.]+) ([\d.]+)/))) {
destsrc=RegExp.$1;
wildcarddest=RegExp.$2;
}
this.aclExtnd[this.aclExtnd.length] = new addToExtndList(actions, protocol, this.getHostValue(hostsrc), wildcardsrc, this.getHostValue(destsrc), wildcarddest, "", ipVersion);
} else if(str.match(extnd_pattern2)) {
if(str.indexOf('ipv6') == -1){
ipVersion = "ipv4";
actions  = RegExp.$1;
protocol = RegExp.$2;
hostsrc  = RegExp.$3;
destsrc  = RegExp.$4;
var p_opt1   = RegExp.$5;
var p_opt2   = RegExp.$6;
protocolOption.value = p_opt1 + " " + p_opt2;
}else{
ipVersion = RegExp.$1;
actions  = RegExp.$2;
protocol = RegExp.$3;
hostsrc  = RegExp.$4;
destsrc  = RegExp.$5;
var p_opt1   = RegExp.$6;
var p_opt2   = RegExp.$7;
protocolOption.value = p_opt1 + " " + p_opt2;
}
this.aclExtnd[this.aclExtnd.length] = new addToExtndList(actions, protocol, this.getHostValue(hostsrc), "", this.getHostValue(destsrc), "", protocolOption, ipVersion);
} else if(str.match(extnd_pattern2_1)) {
if(str.indexOf('ipv6') == -1){
ipVersion = "ipv4";
actions  = RegExp.$1;
protocol = RegExp.$2;
hostsrc  = RegExp.$3;
destsrc  = RegExp.$4;
protocolOption.value = RegExp.$5;
}else{
ipVersion = RegExp.$1;
actions  = RegExp.$2;
protocol = RegExp.$3;
hostsrc  = RegExp.$4;
destsrc  = RegExp.$5;
protocolOption.value = RegExp.$6;
}
this.aclExtnd[this.aclExtnd.length] = new addToExtndList(actions, protocol, this.getHostValue(hostsrc),"", this.getHostValue(destsrc),"",protocolOption, ipVersion);
} else if(str.match(extnd_pattern6)) {
if(str.indexOf('ipv6') == -1){
ipVersion = "ipv4";
actions  = RegExp.$1;
protocol = RegExp.$2;
hostsrc  = RegExp.$3;
hostopt  = RegExp.$4;
destsrc  = RegExp.$5;
destopt  = RegExp.$6;
protocolOption.value = hostopt;
protocolOption.destivalue = destopt;
}else{
ipVersion = RegExp.$1;
actions  = RegExp.$2;
protocol = RegExp.$3;
hostsrc  = RegExp.$4;
hostopt  = RegExp.$5;
destsrc  = RegExp.$6;
destopt  = RegExp.$7;
protocolOption.value = hostopt;
protocolOption.destivalue = destopt;
}
this.aclExtnd[this.aclExtnd.length] = new addToExtndList(actions, protocol, this.getHostValue(hostsrc), "", this.getHostValue(destsrc), "", protocolOption, ipVersion);
} else if(str.match(extnd_pattern3)) {
if(str.indexOf('ipv6') == -1){
ipVersion = "ipv4";
actions  = RegExp.$1;
protocol = RegExp.$2;
hostsrc  = RegExp.$3;
destsrc  = RegExp.$4;
var p_opt1   = RegExp.$5;
var p_opt2   = RegExp.$6;
if( RegExp.$4 == "any") {
protocolOption.destivalue = p_opt1 + " " + p_opt2;
}
}else{
ipVersion = RegExp.$1;
actions  = RegExp.$2;
protocol = RegExp.$3;
if(RegExp.$4 == "any" && RegExp.$7 == "any") {
hostsrc  = RegExp.$4;
destsrc  = RegExp.$7;
var p_opt1   = RegExp.$5;
var p_opt2   = RegExp.$6;
protocolOption.value = p_opt1 + " " + p_opt2;
} else if(RegExp.$5 == "any") {
hostsrc  = RegExp.$4;
destsrc  = RegExp.$5;
var p_opt1   = RegExp.$6;
var p_opt2   = RegExp.$7;
protocolOption.destivalue = p_opt1 + " " + p_opt2;
}
}
this.aclExtnd[this.aclExtnd.length] = new addToExtndList(actions, protocol, this.getHostValue(hostsrc), "", this.getHostValue(destsrc), "", protocolOption, ipVersion);
} else if(str.match(extnd_pattern4)) {
if(str.indexOf('ipv6') == -1){
ipVersion = "ipv4";
actions  = RegExp.$1;
protocol = RegExp.$2;
hostsrc  = RegExp.$3;
hostopt  = RegExp.$4;
destsrc  = RegExp.$5;
protocolOption.value = hostopt;
}else{
ipVersion = RegExp.$1;
actions  = RegExp.$2;
protocol = RegExp.$3;
hostsrc  = RegExp.$4;
hostopt  = RegExp.$5;
destsrc  = RegExp.$6;
protocolOption.value = hostopt;
}
this.aclExtnd[this.aclExtnd.length] = new addToExtndList(actions, protocol, this.getHostValue(hostsrc), "", this.getHostValue(destsrc), "", protocolOption, ipVersion);
} else if(str.match(extnd_pattern5)) {
if(str.indexOf('ipv6') == -1){
ipVersion = "ipv4";
actions  = RegExp.$1;
protocol = RegExp.$2;
hostsrc  = RegExp.$3;
destsrc  = RegExp.$4;
destopt  = RegExp.$5;
protocolOption.destivalue = destopt;
}else{
ipVersion = RegExp.$1;
actions  = RegExp.$2;
protocol = RegExp.$3;
hostsrc  = RegExp.$4;
destsrc  = RegExp.$5;
destopt  = RegExp.$6;
protocolOption.destivalue = destopt;
}
this.aclExtnd[this.aclExtnd.length] = new addToExtndList(actions, protocol, this.getHostValue(hostsrc), "", this.getHostValue(destsrc), "", protocolOption, ipVersion);
} else if(str.match(extnd_pattern7)) {
if(str.indexOf('ipv6') == -1){
ipVersion = "ipv4";
actions  = RegExp.$1;
protocol = RegExp.$2;
hostsrc  = RegExp.$3;
destsrc  = RegExp.$4;
}else{
ipVersion = RegExp.$1;
actions  = RegExp.$2;
protocol = RegExp.$3;
hostsrc  = RegExp.$4;
destsrc  = RegExp.$5;
}
this.aclExtnd[this.aclExtnd.length] = new addToExtndList(actions, protocol, this.getHostValue(hostsrc), "", this.getHostValue(destsrc), "", "", ipVersion);
}
else if(str.match(extnd_pattern8)) {
if(str.indexOf('ipv6') == -1){
ipVersion = "ipv4";
actions  = RegExp.$1;
protocol = RegExp.$2;
hostsrc  = RegExp.$3;
s_hostdest = RegExp.$4 + " " + RegExp.$5;
var p_opt1   = RegExp.$6;
var p_opt2   = RegExp.$7;
protocolOption.value = p_opt1 + " " + p_opt2;
}else{
ipVersion = RegExp.$1;
actions  = RegExp.$2;
protocol = RegExp.$3;
hostsrc  = RegExp.$4;
s_hostdest  = RegExp.$5 + "/" + RegExp.$6;
var p_opt1   = RegExp.$7;
var p_opt2   = RegExp.$8;
protocolOption.value = p_opt1 + " " + p_opt2;
}
this.aclExtnd[this.aclExtnd.length] = new addToExtndList(actions, protocol, this.getHostValue(hostsrc), "", this.getHostValue(destsrc), s_hostdest, protocolOption, ipVersion);
}
else if(str.match(extnd_pattern9)) {
if(str.indexOf('ipv6') == -1){
ipVersion = "ipv4";
actions  = RegExp.$1;
protocol = RegExp.$2;
s_hostsrc = RegExp.$3 + " " + RegExp.$4;
destsrc  = RegExp.$5;
var p_opt1   = RegExp.$6;
var p_opt2   = RegExp.$7;
protocolOption.value = p_opt1 + " " + p_opt2;
}else{
ipVersion = RegExp.$1;
actions  = RegExp.$2;
protocol = RegExp.$3;
s_hostsrc  = RegExp.$4 + "/" + RegExp.$5;
destsrc  = RegExp.$6;
var p_opt1   = RegExp.$7;
var p_opt2   = RegExp.$8;
protocolOption.value = p_opt1 + " " + p_opt2;
}
this.aclExtnd[this.aclExtnd.length] = new addToExtndList(actions, protocol, this.getHostValue(hostsrc), s_hostsrc, this.getHostValue(destsrc), "", protocolOption, ipVersion);
}
else if(str.match(extnd_pattern10)) {
if(str.indexOf('ipv6') == -1){
ipVersion = "ipv4";
actions  = RegExp.$1;
protocol = RegExp.$2;
s_hostsrc = RegExp.$3 + " " + RegExp.$4;
s_hostdest = RegExp.$5 + " " + RegExp.$6;
var p_opt1   = RegExp.$7;
var p_opt2   = RegExp.$8;
protocolOption.value = p_opt1 + " " + p_opt2;
}else{
ipVersion = RegExp.$1;
actions  = RegExp.$2;
protocol = RegExp.$3;
s_hostsrc  = RegExp.$4 + "/" + RegExp.$5;
s_hostdest = RegExp.$6 + "/" + RegExp.$7;
var p_opt1   = RegExp.$8;
var p_opt2   = RegExp.$9;
protocolOption.value = p_opt1 + " " + p_opt2;
}
this.aclExtnd[this.aclExtnd.length] = new addToExtndList(actions, protocol, this.getHostValue(hostsrc), s_hostsrc, this.getHostValue(destsrc), s_hostdest, protocolOption, ipVersion);
}
}
}
} catch(e) {}
}
this.showExtndCfg = function(polName, gotData){
var str = "";
var ptypeSel = document.getElementsByName('ptype')[0];
if(!(ptypeSel == undefined))
ptypeSel.disabled = false;
str = "<table class='datatable zebrastrip'><tbody>";
str += "<th>IP Version</th><th>Action</th><th>Protocol</th><th>Source</th><th>Source Subnet Bits</th><th>Destination</th><th>Destination Subnet Bits</th><th>Source Protocol Options</th><th>Destination Protocol Options</th><th>Actions</th>";
if(polName) {
if(!gotData) this.getExtndCfgObj(polName);
for(var i=0; i<this.aclExtnd.length; i++) {
if(i%2==0) var tb_color='style=background-color:#F9F9F9';
else var tb_color='style=background-color:#E2FAF9';
var node = this.aclExtnd[i];
if(node.deleted) continue;
if(!(ptypeSel == undefined))
ptypeSel.disabled = true;
if(node.ipVersion) str += "<tr><td " + tb_color +">"+node.ipVersion.toUpperCase()+"</td>"; else str += "<tr><td " + tb_color +"> -- </td>";
if(node.action) str += "<td  " + tb_color +">"+node.action+"</td>"; else str += "<td " + tb_color +"> -- </td>";
if(node.protocol) str += "<td  " + tb_color +">"+node.protocol+"</td>"; else str += "<td " + tb_color +"> -- </td>";
if(node.hostsrc) str += "<td  " + tb_color +">"+node.hostsrc+"</td>"; else str += "<td " + tb_color +"> -- </td>";
if(node.wildcardsrc) str += "<td  " + tb_color +">"+node.wildcardsrc+"</td>"; else str += "<td " + tb_color +"> -- </td>";
if(node.hostdest) str += "<td  " + tb_color +">"+node.hostdest+"</td>"; else str += "<td " + tb_color +"> -- </td>";
if(node.wildcarddest) str += "<td  " + tb_color +">"+node.wildcarddest+"</td>"; else str += "<td  " + tb_color +"> -- </td>";
if(node.protocolOption) str += "<td  " + tb_color +">"+node.protocolOption+"</td>"; else str += "<td  " + tb_color +"> -- </td>";
if(node.destiprotocolOption) str += "<td  " + tb_color +">"+node.destiprotocolOption+"</td>"; else str += "<td  " + tb_color +"> -- </td>";
str += "<td><input type='button' class='button' value=' Delete ' onClick='ExtndPolicyConfig.delExtndCfg(\""+polName+"\", "+i+")' /></td></tr>";
}
}
if( !polName || this.aclExtnd.length == 0) {
str += "<tr><td colspan='10'>None found</td></tr>";
if(!polName) polName = document.getElementsByName("pname")[0].value;
}
str += "<tr class='datatableplaintr'><td colspan='10'><input type='button' class='button' value=' Add ' onClick='ExtndPolicyConfig.addExtndFilter(\""+polName+"\")' /></td></tr>";
str += "</tbody></table>";
return str;
}
this.delExtndCfg = function(polName, id){
var node = this.aclExtnd[id];
var cMsg = "Are you sure you want to delete filter \"";
cMsg += node.action + " " + node.hostsrc + " " + node.wildcardsrc +"?";
if(!confirm(cMsg)) return;
var vm = document.getElementById("filterTable");
node.deleted = true;
vm.innerHTML = this.showExtndCfg(polName, true);
}
this.addExtndFilter = function(polName){
if(this.aclExtnd[0])
var node = this.aclExtnd[0];
else
var node = "";
var policyTxt = document.getElementsByName("pname")[0];
if(policyTxt) {
if(!JsspCore.trim(policyTxt.value)) {
alert("Invalid Policy name value.");
return;
}
else
var vFlag = EthPolicyConfig.validatePolicyName(policyTxt.value, "extended");
if(!vFlag[0]) {
alert(vFlag[1]);
return;
}
}
var str = "";
str = "<table class='datatable' id='addRulesTbl'><tbody>";
str += "<tr><td class='labelcell'>IP Version</td>";
str += "<td><div id='extndVersionSelect'><select name='ip-version' id='ip-version' onChange='ExtndPolicyConfig.populateProtocol();'";
str += ">";
str += "<option value='ipv4' ";
str += ((typeof(node)!='undefined') && (node.ipVersion == "ipv4")) ? "selected" : "";
str += ">IPv4</option><option value='ipv6' ";
str += ((typeof(node)!='undefined') && (node.ipVersion == "ipv6")) ? "selected" : "";
str += ">IPv6</option>";
str += "</select></div></td></tr>";
str += "<tr><td class='labelcell'>Action</td>";
str += "<td><select name='extndAction'><option value='deny'>Deny</option><option value='permit' selected>Permit</option></select>";
str += "<tr><td class='labelcell'>Protocol</td>";
str += "<td><div id='extndProtoSelect'>";
str += "<select name='extndProtocol' onChange='ExtndPolicyConfig.onChangeProtoExtnd()'>";
str += "<option value='exproVal'><0-255></option><option value='any' selected>Any</option>";
if((typeof(node)!='undefined') && (node.ipVersion != "ipv6")){
str += "<option value='icmp'>icmp</option>";
} else {
str += "<option value='icmpv6'>icmpv6</option>";
}
if((typeof(node)!='undefined') && (node.ipVersion != "ipv6")){
str += "<option value='igmp'>igmp</option>";
}
str += "<option value='tcp'>tcp</option><option value='udp'>udp</option></select>";
str += "</div></td></tr>";
str += "<tr  id='proto'><td class='labelcell'>Protocol Options</td><td><div id='extndProtoOpts'></div>";
str += "<tr><td class='labelcell'>Source Address</td>";
str += "<td><div id='extndSrcSelect'><select name='extndSrcAddr' onChange='ExtndPolicyConfig.onChangeSrcExtnd()'><option value='any' selected>Any</option>";
str += "<option value='extndSrcHost'>Host Address</option>";
str += "<option value='extndSrcHostValue'>Source Network Address</option></select>";
str += "</div></td></tr>";
str += "<tr><td class='labelcell'>Source Subnet bits</td>";
str += "<td><input type='text' name='WildcardSrc' disabled /></td></tr>";
str += "<tr id='sourceproto' style='display:none;'><td class='labelcell'>Source Protocol Options</td><td><div id='extndSourceProtoOpts'></div>";
str += "<tr><td class='labelcell'>Destination Address</td>";
str += "<td><div id='extndDestSelect'><select name='extndDestAddr' onChange='ExtndPolicyConfig.onChangeDestExtnd()'><option value='any' selected>Any</option>";
str += "<option value='extndDestHost'>Destination Address</option>";
str += "<option value='extndDestHostValue'>Destination Network Address</option></select>";
str += "</div></td></tr>";
str += "<tr><td class='labelcell'>Destination Subnet bits</td>";
str += "<td><input type='text' name='WildcardDest' disabled /></td></tr>";
str += "<tr id='destiproto' style='display:none;'><td class='labelcell'>Destination Protocol Options</td><td><div id='extndDestiProtoOpts'></div>";
str += "<tr  id='proto_icmp' style='display:none;'><td class='labelcell'>Protocol Options</td><td><div id='extndProtoIcmp'></div>";
str += "<tr  id='proto_icmp_code' style='display:none;'><td class='labelcell'>ICMP Code</td><td><input type='text' name='icmpCode' /> (0-255)</td>";
str += "<tr><td colspan='2'><input type='button' class='button' value=' Add ' onClick='ExtndPolicyConfig.onAddExtndFilter(\""+polName+"\")' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='ExtndPolicyConfig.onCancelExtndFilter()' /></td></tr>";
str += "</tbody></table>";
var vm = WebUtil.show ("AddFilterUI", true);
vm.firstChild.innerHTML = str;
}
this.onChangeProtoExtnd = function() {
var str = "";
var protoOpt = "";
var vm = document.getElementById("extndProtoSelect");
var vmProtoOpt = document.getElementById("extndProtoOpts");
var vmSourceProtoOpt = document.getElementById("extndSourceProtoOpts");
var vmDestiProtoOpt = document.getElementById("extndDestiProtoOpts");
var sel = document.getElementsByName('extndProtocol')[0];
switch (sel.value){
case "exproVal":
str = "<select name='extndProtocol' onChange='ExtndPolicyConfig.onChangeProtoExtnd()'><option value='exproVal' selected><0-255></option><option value='any' >Any</option><option value='icmp'>icmp</option><option value='igmp'>igmp</option><option value='tcp'>tcp</option><option value='udp'>udp</option></select>";
str = "<select name='extndProtocol' onChange='ExtndPolicyConfig.onChangeProtoExtnd()'><option value='exproVal' selected><0-255></option><option value='any' >Any</option><option value='icmp'>icmp</option><option value='igmp'>igmp</option><option value='tcp'>tcp</option><option value='udp'>udp</option></select>";
var exproHtml = "<div id='protoOpt'><input type='text' name='enterProtocolValue' /></div>";
protoOpt = exproHtml;
break;
case "any":
str = "<select name='extndProtocol' onChange='ExtndPolicyConfig.onChangeProtoExtnd()'><option value='exproVal'><0-255></option><option value='any' selected>Any</option><option value='icmp'>icmp</option><option value='igmp'>igmp</option><option value='tcp'>tcp</option><option value='udp'>udp</option></select>";
break;
case "icmp":
str = "<select name='extndProtocol' onChange='ExtndPolicyConfig.onChangeProtoExtnd()'><option value='exproVal'><0-255></option><option value='any'>Any</option><option value='icmp' selected>icmp</option><option value='igmp'>igmp</option><option value='tcp'>tcp</option><option value='udp'>udp</option></select>";
var icmpHtml = "<div id='protoOpt'><select name='icmpservicename' onChange='ExtndPolicyConfig.onChangeIcmpExtnd()'><option value='icmpVal' selected><0-255></option><option value='administratively-prohibited'>administratively-prohibited</option><option value='alternate-address'>alternate-address</option><option value='conversion-error'>conversion-error</option><option value='dod-host-prohibited'>dod-host-prohibited</option><option value='dod-net-prohibited'>dod-net-prohibited</option><option value='echo'>echo</option><option value='echo-reply'>echo-reply</option><option value='general-parameter-problem'>general-parameter-problem</option><option value='host-isolated'>host-isolated</option><option value='host-precedence-unreachable'>host-precedence-unreachable</option><option value='host-redirect'>host-redirect</option><option value='host-tos-redirect'>host-tos-redirect</option><option value='host-tos-unreachable'>host-tos-unreachable</option><option value='host-unknown'>host-unknown</option><option value='host-unreachable'>host-unreachable</option><option value='information-reply'>information-reply</option><option value='information-request'>information-request</option><option value='mask-reply'>mask-reply</option><option value='mask-request'>mask-request</option><option value='mobile-redirect'>mobile-redirect</option><option value='net-redirect'>net-redirect</option><option value='net-tos-redirect'>net-tos-redirect</option><option value='net-tos-unreachable'>net-tos-unreachable</option><option value='net-unreachable'>net-unreachable</option><option value='network-unknown'>network-unknown</option><option value='no-room-for-option'>no-room-for-option</option><option value='option-missing'>option-missing</option><option value='packet-too-big'>packet-too-big</option><option value='parameter-problem'>parameter-problem</option><option value='port-unreachable'>port-unreachable</option><option value='precedence'>precedence</option><option value='precedence-unreachable'>precedence-unreachable</option><option value='protocol-unreachable'>protocol-unreachable</option><option value='reassembly-timeout'>reassembly-timeout</option><option value='redirect'>redirect</option><option value='router-advertisement'>router-advertisement</option><option value='router-solicitation'>router-solicitation</option><option value='source-quench'>source-quench</option><option value='source-route-failed'>source-route-failed</option><option value='time-exceeded'>time-exceeded</option><option value='timestamp-reply'>timestamp-reply</option><option value='timestamp-request'>timestamp-request</option><option value='traceroute'>traceroute</option><option value='ttl-exceeded'>ttl-exceeded</option><option value='unreachable'>unreachable</option></select>";
protoOpt = icmpHtml;
protoOpt += "&nbsp; <div id='icmpOpt'><input type='text' name='icmpValue' /></div></div>";
break;
case "icmpv6":
str = "<select name='extndProtocol' onChange='ExtndPolicyConfig.onChangeProtoExtnd()'><option value='exproVal'><0-255></option><option value='any'>Any</option><option value='icmp' selected>icmp</option><option value='igmp'>igmp</option><option value='tcp'>tcp</option><option value='udp'>udp</option></select>";
var icmpHtml = "<div id='protoOpt'><select name='icmpservicename' onChange='ExtndPolicyConfig.onChangeIcmpExtnd()'><option value='icmpVal' selected><0-255></option><option value='address-unreachable'>address-unreachable</option><option value='administratively-prohibited'>administratively-prohibited</option><option value='cert-path-adv'>cert-path-adv</option><option value='cert-path-solicitation'>cert-path-solicitation</option><option value='echo-reply'>echo-reply</option><option value='echo-request'>echo-request</option><option value='ha-disc-reply'>ha-disc-reply</option><option value='ha-disc-request'>ha-disc-request</option><option value='header-field-error'>header-field-error</option><option value='hope-limit-exceeded'>hope-limit-exceeded</option><option value='icmp-node-query'>icmp-node-query</option><option value='icmp-node-resp'>icmp-node-resp</option><option value='inv-nb-adv'>inv-nb-adv</option><option value='inv-nb-solicitation'>inv-nb-solicitation</option><option value='ml-dore'>ml-dore</option><option value='ml-query'>ml-query</option><option value='ml-reply'>ml-reply</option><option value='ml-rtr-adv'>ml-rtr-adv</option><option value='ml-rtr-solicitation'>ml-rtr-solicitation</option><option value='ml-rtr-termination'>ml-rtr-termination</option><option value='ml2-report'>ml2-report</option><option value='mobile-prf-adv'>mobile-prf-adv</option><option value='mobile-prf-solicitation'>mobile-prf-solicitation</option><option value='nb-adv'>nb-adv</option><option value='nb-solicitation'>nb-solicitation</option><option value='no-route-to-dest'>no-route-to-dest</option><option value='out-of-src-addr-scope'>out-of-src-addr-scope</option><option value='packet-too-big'>packet-too-big</option><option value='port-unreachable'>port-unreachable</option><option value='reassembly-timeout'>reassembly-timeout</option><option value='redirect'>redirect</option><option value='rjt-rt2dest'>rjt-rt2dest</option><option value='rtr-adv'>rtr-adv</option><option value='rtr-renumbering'>rtr-renumbering</option><option value='rtr-solicitation'>rtr-solicitation</option><option value='src-addr-policy-fail'>src-addr-policy-fail</option><option value='unrecognized-ipv6-option'>unrecognized-ipv6-option</option><option value='unrecognized-nh-type'>unrecognized-nh-type</option></select>";
protoOpt = icmpHtml;
protoOpt += "&nbsp; <div id='icmpOpt'><input type='text' name='icmpValue' /></div></div>";
break;
case "igmp":
str = "<select name='extndProtocol' onChange='ExtndPolicyConfig.onChangeProtoExtnd()'><option value='exproVal'><0-255></option><option value='any'>Any</option><option value='icmp'>icmp</option><option value='igmp'selected>igmp</option><option value='tcp'>tcp</option><option value='udp'>udp</option></select>";
var igmpHtml = "<div id='protoOpt'><select name='igmpservicename' onChange='ExtndPolicyConfig.onChangeIgmpExtnd()'><option value='igmpVal' selected><0-15></option><option value='dvmrp'>dvmrp</option><option value='host-query'>host-query</option><option value='host-report'>host-report</option><option value='leave-group'>leave-group</option><option value='pim'>pim</option><option value='trace'>trace</option><option value='traceroute'>traceroute</option></select>";
protoOpt = igmpHtml;
protoOpt += "&nbsp; <input type='text' name='igmpValue' /></div>";
break;
case "tcp":
str += "<select name='extndProtocol' onChange='ExtndPolicyConfig.onChangeProtoExtnd()'><option value='exproVal'><0-255></option><option value='any'>Any</option><option value='icmp'>icmp</option><option value='igmp'>igmp</option><option value='tcp' selected>tcp</option><option value='udp'>udp</option></select>";
var sourceTcpHtml = "<div id='sourceProtoOpt'><select id='sourcetcpUdpSel' name='sourcetcpUdpSel' onChange=\"ExtndPolicyConfig.onChangeTcpUdpExtnd('source')\"><option value='eq' selected>eq</option><option value='gt'>gt</option><option value='lt'>lt</option><option value='neq'selected>neq</option><option value='range'>range</option></select>";
sourceProtoOpt = sourceTcpHtml;
sourceProtoOpt += "&nbsp; <input type='text' name='sourcetcpR1' /></div>";
var destiTcpHtml = "<div id='destiProtoOpt'><select id='destitcpUdpSel' name='destitcpUdpSel' onChange=\"ExtndPolicyConfig.onChangeTcpUdpExtnd('desti')\"><option value='eq' selected>eq</option><option value='established'>established</option><option value='gt'>gt</option><option value='lt'>lt</option><option value='neq'selected>neq</option><option value='range'>range</option></select>";
destiProtoOpt = destiTcpHtml;
destiProtoOpt += "&nbsp; <input type='text' name='destitcpR1' /></div>";
break;
case "udp":
str += "<select name='extndProtocol' onChange='ExtndPolicyConfig.onChangeProtoExtnd()'><option value='exproVal'><0-255></option><option value='any'>Any</option><option value='icmp'>icmp</option><option value='igmp'>igmp</option><option value='tcp'>tcp</option><option value='udp' selected>udp</option></select>";
var sourceTcpHtml = "<div id='sourceProtoOpt'><select id='sourcetcpUdpSel' name='sourcetcpUdpSel' onChange=\"ExtndPolicyConfig.onChangeTcpUdpExtnd('source')\"><option value='eq' selected>eq</option><option value='gt'>gt</option><option value='lt'>lt</option><option value='neq'selected>neq</option><option value='range'>range</option></select>";
sourceProtoOpt = sourceTcpHtml;
sourceProtoOpt += "&nbsp; <input type='text' name='sourcetcpR1' /></div>";
var destiTcpHtml = "<div id='destiProtoOpt'><select id='destitcpUdpSel' name='destitcpUdpSel' onChange=\"ExtndPolicyConfig.onChangeTcpUdpExtnd('desti')\"><option value='eq' selected>eq</option><option value='established'>established</option><option value='gt'>gt</option><option value='lt'>lt</option><option value='neq'selected>neq</option><option value='range'>range</option></select>";
destiProtoOpt = destiTcpHtml;
destiProtoOpt += "&nbsp; <input type='text' name='destitcpR1' /></div>";
break;
}
var tableNode = document.getElementById("addRulesTbl");
var hideTrue  = true;
var hideFalse = false;
if(sel.value == "tcp" || sel.value == "udp") {
vmSourceProtoOpt.innerHTML = sourceProtoOpt;
vmDestiProtoOpt.innerHTML = destiProtoOpt;
hideRow(tableNode, document.getElementById("proto_icmp"), hideTrue);
hideRow(tableNode, document.getElementById("proto_icmp_code"), hideTrue);
hideRow(tableNode, document.getElementById("proto"), hideTrue);
hideRow(tableNode, document.getElementById("sourceproto"), hideFalse);
hideRow(tableNode, document.getElementById("destiproto"), hideFalse);
} else if(sel.value == "icmp" || sel.value == "icmpv6") {
hideRow(tableNode, document.getElementById("proto_icmp"), hideFalse);
hideRow(tableNode, document.getElementById("proto_icmp_code"), hideFalse);
hideRow(tableNode, document.getElementById("proto"), hideTrue);
hideRow(tableNode, document.getElementById("sourceproto"), hideTrue);
hideRow(tableNode, document.getElementById("destiproto"), hideTrue);
document.getElementById("extndProtoIcmp").innerHTML=protoOpt;
document.getElementById("extndProtoIcmp").innerHTML=protoOpt;
} else {
vmProtoOpt.innerHTML = protoOpt;
hideRow(tableNode, document.getElementById("proto"), hideFalse);
hideRow(tableNode, document.getElementById("proto_icmp"), hideTrue);
hideRow(tableNode, document.getElementById("proto_icmp_code"), hideTrue);
hideRow(tableNode, document.getElementById("sourceproto"), hideTrue);
hideRow(tableNode, document.getElementById("destiproto"), hideTrue);
}
}
function hideRow(tableNode, rowNode, hide){
var initValue = tableNode.style.borderCollapse;
tableNode.style.borderCollapse = 'separate';
rowNode.style.display = hide ? 'none' : '';
tableNode.style.borderCollapse = initValue;
}
this.onChangeTcpUdpExtnd = function(type){
var str = "";
var selectId = (type=='source')?'sourcetcpUdpSel':'destitcpUdpSel';
var vm = document.getElementById("protoOpt");
var sourceVm = document.getElementById("sourceProtoOpt");
var destiVm = document.getElementById("destiProtoOpt");
var tcpSel = document.getElementById(selectId);
var selct = document.getElementsByName('extndProtocol')[0];
str = "<select id='"+selectId+"' name='"+selectId+"' onChange=\"ExtndPolicyConfig.onChangeTcpUdpExtnd('" + type + "')\">";
str += "<option value='eq' ";
str += (tcpSel.value == "eq") ? "selected" : "";
str += ">eq</option>";
if(selct.value == "tcp"){
str += "<option value='established' ";
str += (tcpSel.value == "established") ? "selected" : "";
str += ">established</option>";
}
str += "<option value='gt' ";
str += (tcpSel.value == "gt") ? "selected" : "";
str += ">gt</option>";
str += "<option value='lt' ";
str += (tcpSel.value == "lt") ? "selected" : "";
str += ">lt</option>";
str += "<option value='neq' ";
str += (tcpSel.value == "neq") ? "selected" : "";
str += ">neq</option>";
str += "<option value='range' ";
str += (tcpSel.value == "range") ? "selected" : "";
str += ">range</option>";
str += "</select>";
if(type=="source") {
var sourceStr = str;
sourceStr += "&nbsp; <input type='text' name='sourcetcpR1' />";
if(tcpSel.value == "range"){
sourceStr += "&nbsp; <input type='text' name='sourcetcpR2' />";
}
sourceVm.innerHTML = sourceStr;
}else if(type=="desti") {
var destiStr = str;
if(tcpSel.value != "established") {
destiStr += "&nbsp; <input type='text' name='destitcpR1' />";
} else {
destiStr += "&nbsp; <input type='text' name='destitcpR1' disabled/>";
}
if(tcpSel.value == "range"){
destiStr += "&nbsp; <input type='text' name='destitcpR2' />";
}
destiVm.innerHTML = destiStr;
}
}
this.onChangeIcmpExtnd = function(){
var str = "";
var vm = document.getElementById("protoOpt");
var vmicmp = document.getElementById("icmpOpt");
var icmpSel = document.getElementsByName('icmpservicename')[0];
if(icmpSel.value == "icmpVal"){
str += "<input type='text' name='icmpValue' />";
}
vmicmp.innerHTML = str;
}
this.onChangeIgmpExtnd = function(){
var str = "";
var vm = document.getElementById("protoOpt");
var igmpVal = document.getElementsByName('igmpValue')[0];
var igmpSel = document.getElementsByName('igmpservicename')[0];
str = "<select name='igmpservicename' onChange='ExtndPolicyConfig.onChangeIgmpExtnd()'>";
str += "<option value='igmpVal' ";
str += (igmpSel.value == "igmpVal") ? "selected" : "";
str += "><0-15></option>";
str += "<option value='dvmrp' ";
str += (igmpSel.value == "dvmrp") ? "selected" : "";
str += ">dvmrp</option>";
str += "<option value='host-query' ";
str += (igmpSel.value == "host-query") ? "selected" : "";
str += ">host-query</option>";
str += "<option value='host-report' ";
str += (igmpSel.value == "host-report") ? "selected" : "";
str += ">host-report</option>";
str += "<option value='leave-group' ";
str += (igmpSel.value == "leave-group") ? "selected" : "";
str += ">leave-group</option>";
str += "<option value='pim' ";
str += (igmpSel.value == "pim") ? "selected" : "";
str += ">pim</option>";
str += "<option value='trace' ";
str += (igmpSel.value == "trace") ? "selected" : "";
str += ">trace</option>";
str += "<option value='traceroute' ";
str += (igmpSel.value == "traceroute") ? "selected" : "";
str += ">traceroute</option>";
str += "</select>";
if(igmpSel.value == "igmpVal"){
str += "<input type='text' name='igmpValue' />";
}
vm.innerHTML = str;
}
this.onChangeDestExtnd = function() {
var str = "";
var vm = document.getElementById("extndDestSelect");
var wc = document.getElementsByName("WildcardDest")[0];
var sel = document.getElementsByName('extndDestAddr')[0];
var selLabel = (sel.value == "extndDestHostValue") ? "selected" : "";
str = "<select name='extndDestAddr' onChange='ExtndPolicyConfig.onChangeDestExtnd()'><option value='any'>Any</option>";
str += "<option value='extndDestHost' ";
str += (sel.value == "extndDestHost") ? "selected" : "";
str += ">Destination Host Address</option>";
str += "<option value='extndDestHostValue' ";
str += (sel.value == "extndDestHostValue") ? "selected" : "";
str += ">Destination Network Address</option></select>";
if(sel.value == "extndDestHostValue" || sel.value == "extndDestHost") {
str += "&nbsp;<input type='text' name='extndDestHostValue' />";
}
if(sel.value == "any" || sel.value == "extndDestHost") {
wc.disabled = true;
wc.value = "";
wc.style.backgroundColor = WebUtil.disabledColor;
} else {
wc.disabled = false;
wc.style.backgroundColor = WebUtil.enabledColor;
}
vm.innerHTML = str;
}
this.onChangeSrcExtnd = function() {
var str = "";
var vm = document.getElementById("extndSrcSelect");
var wc = document.getElementsByName("WildcardSrc")[0];
var sel = document.getElementsByName('extndSrcAddr')[0];
var selLabel = (sel.value == "extndSrcHostValue") ? "selected" : "";
str = "<select name='extndSrcAddr' onChange='ExtndPolicyConfig.onChangeSrcExtnd()'><option value='any'>Any</option>";
str += "<option value='extndSrcHost' ";
str += (sel.value == "extndSrcHost") ? "selected" : "";
str += ">Source Host Address</option>";
str += "<option value='extndSrcHostValue' ";
str += (sel.value == "extndSrcHostValue") ? "selected" : "";
str += ">Source Network Address</option></select>";
if(sel.value == "extndSrcHostValue" || sel.value == "extndSrcHost") {
str += "&nbsp;<input type='text' name='extndSrcHostValue' />";
}
if(sel.value == "any" || sel.value == "extndSrcHost") {
wc.disabled = true;
wc.value = "";
wc.style.backgroundColor = WebUtil.disabledColor;
} else {
wc.disabled = false;
wc.style.backgroundColor = WebUtil.enabledColor;
}
vm.innerHTML = str;
}
this.onCancelExtndFilter = function() {
var vm = WebUtil.show ("AddFilterUI", false);
vm.firstChild.innerHTML = "";
}
this.onAddExtndFilter = function(polName) {
if(!polName) polName = document.getElementsByName("pname")[0].value;
var obj = this.validateExtndInput();
if(obj[0]) {
var act = document.getElementsByName("extndAction")[0];
if(obj[6].destivalue) {
this.aclExtnd[this.aclExtnd.length] = new addToExtndList(act.value, obj[1].value, obj[2].value, obj[3].value, obj[4].value, obj[5].value, obj[6], obj[7], true);
} else {
this.aclExtnd[this.aclExtnd.length] = new addToExtndList(act.value, obj[1].value, obj[2].value, obj[3].value, obj[4].value, obj[5].value, obj[6], obj[7], true);
}
this.onCancelExtndFilter();
var vm = document.getElementById("filterTable");
vm.innerHTML = this.showExtndCfg(polName, true);
}
}
this.validateExtndInput = function() {
var extndSrcHostVal = document.getElementsByName("extndSrcHostValue")[0];
var extndDestHostVal = document.getElementsByName("extndDestHostValue")[0];
var extndProtocols = document.getElementsByName("extndProtocol")[0];
var extndSrcSel = document.getElementsByName("extndSrcAddr")[0];
var extndDestSel = document.getElementsByName("extndDestAddr")[0];
var wildCardSrc = document.getElementsByName("WildcardSrc")[0];
var wildCardDest = document.getElementsByName("WildcardDest")[0];
var ipVersion = document.getElementsByName("ip-version")[0];
var protoObj = new Object();
var errMsg = "";
if(ipVersion.value == "ipv4"){
var extndRegExp = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
}else{
var extndRegExp = /^([0-9a-fA-F]{0,4}\:?){0,4}(\:{2}[0-9a-fA-F]{0,4})$/;
}
var vers = (ipVersion.value == "ipv4")?"v4":"v6";
if(extndSrcSel.value != "any") {
if(errMsg = WebUtil.validateIP(JsspCore.trim(extndSrcHostVal.value), vers)) {
alert(errMsg);
extndSrcHostVal.select();
return new Array(false);
}
if(extndSrcSel.value != "extndSrcHost") {
if(wildCardSrc.value!=""){
if(vers == "v4") {
if(WebUtil.validateIP(JsspCore.trim(wildCardSrc.value), vers)){
alert("Invalid Source Subnet bits value.");
wildCardSrc.select();
return new Array(false);
}
} else {
if(isNaN(wildCardSrc.value)) {
alert("Invalid Source Subnet bits value.");
wildCardSrc.select();
return new Array(false);
} else if (wildCardSrc.value < 1 || wildCardSrc.value >128) {
alert("Invalid Source Subnet bits value.");
wildCardSrc.select();
return new Array(false);
}
}
} else {
alert("Invalid Source Subnet bits value.");
wildCardSrc.select();
return new Array(false);
}
}
}
if(extndDestSel.value != "any") {
if(errMsg = WebUtil.validateIP(JsspCore.trim(extndDestHostVal.value), vers)) {
alert(errMsg);
extndDestHostVal.select();
return new Array(false);
}
if(extndDestSel.value != "extndDestHost") {
if(wildCardDest.value!=""){
if(vers == "v4") {
if(WebUtil.validateIP(JsspCore.trim(wildCardDest.value), vers)){
alert("Invalid Source Subnet bits value.");
wildCardDest.select();
return new Array(false);
}
} else {
if(isNaN(wildCardDest.value)) {
alert("Invalid Destination Subnet bits value.");
wildCardDest.select();
return new Array(false);
} else if (wildCardDest.value < 1 || wildCardDest.value >128) {
alert("Invalid Destination Subnet bits value.");
wildCardDest.select();
return new Array(false);
}
}
} else {
alert("Invalid Destination Subnet bits value.");
wildCardDest.select();
return new Array(false);
}
}
}
switch (extndProtocols.value){
case "any":
protoObj.value = "";
break;
case "igmp":
var igmpSel = document.getElementsByName("igmpservicename")[0];
if(igmpSel.value == "igmpVal"){
var loRange = 0;
var hiRange = 15;
var flag = true;
var errMsg = "Invalid IGMP value. Should be a number in range " + loRange + "-" + hiRange + ".";
var igmpValue = document.getElementsByName("igmpValue")[0];
if (igmpValue.value.match(new RegExp("^[0-9]+$"))) {
flag = WebUtil.checkRange(parseInt(igmpValue.value, 10), loRange, hiRange);
} else {
flag = false;
}
if (!flag) {
alert(errMsg);
return new Array(false);
}
protoObj.value = igmpValue.value;
}else{
protoObj.value = igmpSel.value;
}
break;
case "tcp":
var sourcetcpSel = document.getElementsByName("sourcetcpUdpSel")[0];
var destitcpSel = document.getElementsByName("destitcpUdpSel")[0];
var r1Val = document.getElementsByName("sourcetcpR1")[0];
var loRange = 0;
var hiRange = 65535;
var flag = true;
var errMsg = "Invalid TCP value. Should be a number in range " + loRange + "-" + hiRange + ".";
if(r1Val.value!="") {
if (r1Val.value.match(new RegExp("^[0-9]+$"))) {
flag = WebUtil.checkRange(parseInt(r1Val.value, 10), loRange, hiRange);
} else {
flag = false;
}
if (sourcetcpSel.value == "range") {
var r2Val = document.getElementsByName("sourcetcpR2")[0];
if(r2Val.value != undefined){
if( r2Val.value.match(new RegExp("^[0-9]+$")) ) {
flag = WebUtil.checkRange(parseInt(r2Val.value, 10), loRange, hiRange);
} else {
flag = false;
}
} else {
falg = false;
}
if (!flag) {
alert(errMsg);
return new Array(false);
}
if (parseInt(r1Val.value, 10) > parseInt(r2Val.value, 10)) {
alert("Invalid TCP range. Lower limit can't be greater than the upper limit.");
return new Array(false);
}
protoObj.value = sourcetcpSel.value+" "+r1Val.value + " "+r2Val.value;
} else {
if (!flag) {
alert(errMsg);
return new Array(false);
}
protoObj.value = sourcetcpSel.value+" "+r1Val.value;
}
}
var r1Val = document.getElementsByName("destitcpR1")[0];
if(r1Val.value!="") {
if (r1Val.value.match(new RegExp("^[0-9]+$"))) {
flag = WebUtil.checkRange(parseInt(r1Val.value, 10), loRange, hiRange);
} else {
flag = false;
}
if (destitcpSel.value == "range") {
var r2Val = document.getElementsByName("destitcpR2")[0];
if(r2Val.value != undefined){
if( r2Val.value.match(new RegExp("^[0-9]+$")) ) {
flag = WebUtil.checkRange(parseInt(r2Val.value, 10), loRange, hiRange);
} else {
flag = false;
}
} else {
falg = false;
}
if (!flag) {
alert(errMsg);
return new Array(false);
}
if (parseInt(r1Val.value, 10) > parseInt(r2Val.value, 10)) {
alert("Invalid TCP range. Lower limit can't be greater than the upper limit.");
return new Array(false);
}
protoObj.destivalue = destitcpSel.value+" "+r1Val.value + " "+r2Val.value;
} else {
if (!flag) {
alert(errMsg);
return new Array(false);
}
protoObj.destivalue = destitcpSel.value+" "+r1Val.value;
}
}
break;
case "icmp":
var icmpSel = document.getElementsByName("icmpservicename")[0];
var icmoCode = document.getElementsByName("icmpCode")[0];
if(icmpSel.value == "icmpVal"){
var loRange = 0;
var hiRange = 255;
var flag = true;
var errMsg = "Invalid ICMP value. Should be a number in range " + loRange + "-" + hiRange + ".";
var icmpValue = document.getElementsByName("icmpValue")[0];
if(icmpValue.value.match(new RegExp("^[0-9]+$"))) {
flag = WebUtil.checkRange(parseInt(icmpValue.value, 10), loRange, hiRange);
} else {
flag = false;
}
if (!flag) {
alert(errMsg);
return new Array(false);
}
if(icmoCode.value<0 || icmoCode.value>255) {
alert("Invalid ICMP Code value. Should be a number in range of 0 to 255");
icmoCode.focus();
return new Array(false);
}
protoObj.value = icmpValue.value + " " + icmoCode.value;
}else{
protoObj.value = icmpSel.value;
}
break;
case "icmpv6":
var icmpSel = document.getElementsByName("icmpservicename")[0];
var icmoCode = document.getElementsByName("icmpCode")[0];
if(icmpSel.value == "icmpVal"){
var loRange = 0;
var hiRange = 255;
var flag = true;
var errMsg = "Invalid ICMP value. Should be a number in range " + loRange + "-" + hiRange + ".";
var icmpValue = document.getElementsByName("icmpValue")[0];
if( icmpValue.value.match(new RegExp("^[0-9]+$")) ) {
flag = WebUtil.checkRange(parseInt(icmpValue.value, 10), loRange, hiRange);
} else {
flag = false;
}
if (!flag) {
alert(errMsg);
return new Array(false);
}
if(icmoCode.value<0 || icmoCode.value>255) {
alert("Invalid ICMP Code value. Should be a number in range of 0 to 255");
icmoCode.focus();
return new Array(false);
}
protoObj.value = icmpValue.value + " " + icmoCode.value;
}else{
protoObj.value = icmpSel.value;
}
break;
case "udp":
var sourcetcpSel = document.getElementsByName("sourcetcpUdpSel")[0];
var destitcpSel = document.getElementsByName("destitcpUdpSel")[0];
var r1Val = document.getElementsByName("sourcetcpR1")[0];
var loRange = 0;
var hiRange = 65535;
var flag = true;
var errMsg = "Invalid UDP value. Should be a number in range " + loRange + "-" + hiRange + ".";
if(r1Val.value!="") {
if (r1Val.value.match(new RegExp("^[0-9]+$"))) {
flag = WebUtil.checkRange(parseInt(r1Val.value, 10), loRange, hiRange);
} else {
flag = false;
}
if (sourcetcpSel.value == "range") {
var r2Val = document.getElementsByName("sourcetcpR2")[0];
if(r2Val.value != undefined){
if( r2Val.value.match(new RegExp("^[0-9]+$")) ) {
flag = WebUtil.checkRange(parseInt(r2Val.value, 10), loRange, hiRange);
} else {
flag = false;
}
} else {
falg = false;
}
if (!flag) {
alert(errMsg);
return new Array(false);
}
if (parseInt(r1Val.value, 10) > parseInt(r2Val.value, 10)) {
alert("Invalid TCP range. Lower limit can't be greater than the upper limit.");
return new Array(false);
}
protoObj.value = sourcetcpSel.value+" "+r1Val.value + " "+r2Val.value;
} else {
if (!flag) {
alert(errMsg);
return new Array(false);
}
protoObj.value = sourcetcpSel.value+" "+r1Val.value;
}
}
var r1Val = document.getElementsByName("destitcpR1")[0];
if(r1Val.value!="") {
if (r1Val.value.match(new RegExp("^[0-9]+$"))) {
flag = WebUtil.checkRange(parseInt(r1Val.value, 10), loRange, hiRange);
} else {
flag = false;
}
if (destitcpSel.value == "range") {
var r2Val = document.getElementsByName("destitcpR2")[0];
if(r2Val.value != undefined){
if( r2Val.value.match(new RegExp("^[0-9]+$")) ) {
flag = WebUtil.checkRange(parseInt(r2Val.value, 10), loRange, hiRange);
} else {
flag = false;
}
} else {
falg = false;
}
if (!flag) {
alert(errMsg);
return new Array(false);
}
if (parseInt(r1Val.value, 10) > parseInt(r2Val.value, 10)) {
alert("Invalid UDP range. Lower limit can't be greater than the upper limit.");
return new Array(false);
}
protoObj.destivalue = destitcpSel.value+" "+r1Val.value + " "+r2Val.value;
} else {
if (!flag) {
alert(errMsg);
return new Array(false);
}
protoObj.destivalue = destitcpSel.value+" "+r1Val.value;
}
}
break;
case "exproVal":
var protoVal = document.getElementsByName("enterProtocolValue")[0];
var loRange = 0;
var hiRange = 255;
var flag = true;
var errMsg = "Invalid protocol value. Should be a number in range " + loRange + "-" + hiRange + ".";
if( protoVal.value.match(new RegExp("^[0-9]+$")) ) {
flag = WebUtil.checkRange(parseInt(protoVal.value, 10), loRange, hiRange);
} else {
flag = false;
}
if (!flag) {
alert(errMsg);
return new Array(false);
}
break;
default:
alert("Invalid protocol value.");
return new Array(false);
}
var exndProtoValue = new Object();
if(extndProtocols.value == "exproVal"){
var protoVal = document.getElementsByName("enterProtocolValue")[0];
exndProtoValue.value =  protoVal.value;
protoObj.value  = "";
}else{
exndProtoValue.value = extndProtocols.value;
}
var ipVersion = document.getElementsByName('ip-version')[0].value;
if((extndSrcSel.value == "any")&&(extndDestSel.value == "any")){
return new Array(true, exndProtoValue, extndSrcSel, wildCardSrc, extndDestSel, wildCardDest, protoObj, ipVersion);
} else if((extndSrcSel.value == "any")&&(extndDestSel.value != "any")){
return new Array(true, exndProtoValue, extndSrcSel, wildCardSrc, extndDestHostVal, wildCardDest, protoObj, ipVersion);
} else if ((extndSrcSel.value != "any")&&(extndDestSel.value == "any")){
return new Array(true, exndProtoValue, extndSrcHostVal, wildCardSrc, extndDestSel, wildCardDest, protoObj, ipVersion);
}else{
return new Array(true, exndProtoValue, extndSrcHostVal, wildCardSrc, extndDestHostVal, wildCardDest, protoObj, ipVersion);
}
}
this.buildCommands = function(isView) {
return EthPolicyConfig.buildCommands(isView);
}
this.populateProtocol = function(){
var ipVersion = document.getElementById('ip-version');
document.getElementById("extndProtoOpts").innerHTML = "";
if(ipVersion.value == 'ipv4')
document.getElementById('extndProtoSelect').innerHTML = "<select name='extndProtocol' onChange='ExtndPolicyConfig.onChangeProtoExtnd()'><option value='exproVal'><0-255></option><option value='any' selected>Any</option><option value='icmp'>icmp</option><option value='igmp'>igmp</option><option value='tcp'>tcp</option><option value='udp'>udp</option></select>";
else
document.getElementById('extndProtoSelect').innerHTML = "<select name='extndProtocol' onChange='ExtndPolicyConfig.onChangeProtoExtnd()'><option value='exproVal'><0-255></option><option value='any' selected>Any</option><option value='icmpv6'>icmpv6</option><option value='tcp'>tcp</option><option value='udp'>udp</option></select>";
}
}
ExtndPolicyConfig = new ExtndPolicyConfig();
function StdPolicyConfig() {
this.aclStd = new Array();
this.getStdCfgObj = function(polName){
this.aclStd = new Array();
var dataNode = EthPolicyConfig.getCfgNode(polName);
var row = dataNode.getElementsByTagName("data");
var name = "";
try {
for(var i=0; i<row.length; i++) {
var str = JsspCore.trim(row[i].firstChild.nodeValue);
if(str.match(new RegExp("ip access-list (.*) (.*)"))) {
this.name = RegExp.$2;
this.type = RegExp.$1;
} else {
if(!str.match(new RegExp("ipv6"))){
var exp_std1 = new RegExp(/(permit|deny) (.*) (.*)/);
var exp_std2 = new RegExp(/(permit|deny) (any)/);
}else{
var exp_std1 = new RegExp(/(ipv6) (permit|deny) (.*) (.*)/);
var exp_std2 = new RegExp(/(ipv6) (permit|deny) (any)/);
var exp_std3 = new RegExp(/(ipv6) (permit|deny) (.*)[/]{1}(.*)/);
}
if(str.match(exp_std1)){
if(str.indexOf('ipv6') == -1){
var ipVersion = "ipv4";
var action = RegExp.$1;
} else {
var ipVersion = RegExp.$1;
var action = RegExp.$2;
}
if(RegExp.$2 == "host" || RegExp.$3 == "host"){
var host = (ipVersion == "ipv4")?RegExp.$3:RegExp.$4;
this.aclStd[this.aclStd.length] = new addToStdList(action, host, "", ipVersion);
} else {
var host = (ipVersion == "ipv4")?RegExp.$2:RegExp.$3;
var wildcard = (ipVersion == "ipv4")?RegExp.$3:RegExp.$4;
this.aclStd[this.aclStd.length] = new addToStdList(RegExp.$1, host, wildcard, ipVersion);
}
}
if(str.match(exp_std2)){
if(str.indexOf('ipv6') == -1){
var ipVersion = "ipv4";
var action = RegExp.$1;
var host = RegExp.$2;
}else{
var ipVersion = RegExp.$1;
var action = RegExp.$2;
var host = RegExp.$3;
}
this.aclStd[this.aclStd.length] = new addToStdList(action, host, "", ipVersion);
}
if(str.match(exp_std3) && (exp_std3)){
var ipVersion = RegExp.$1;
var action = RegExp.$2;
var host = RegExp.$3;
var wildcard = RegExp.$4;
this.aclStd[this.aclStd.length] = new addToStdList(action, host, wildcard, ipVersion);
}
}
}
} catch(e) {}
}
this.showStdCfg = function(polName, gotData){
var str = "";
var ptypeSel = document.getElementsByName('ptype')[0];
if(!(ptypeSel == undefined))
ptypeSel.disabled = false;
str = "<table class='datatable zebrastrip'><tbody>";
str += "<th>IP Version</th><th>Action</th><th>Host Address</th><th>Subnet Bits</th><th>Actions</th>";
if(polName) {
if(!gotData) this.getStdCfgObj(polName);
for(var i=0; i<this.aclStd.length; i++) {
var node = this.aclStd[i];
if(node.deleted) continue;
if(!(ptypeSel == undefined))
ptypeSel.disabled = true;
str += "<tr><td>"+node.ipVersion.toUpperCase()+"</td>";
str += "<td>"+node.action+"</td>";
str += "<td>"+node.host+"</td>";
str += "<td>"+node.wildcard+"</td>";
str += "<td><input type='button' class='button' value=' Delete ' onClick='StdPolicyConfig.delStdCfg(\""+polName+"\", "+i+")' /></td></tr>";
}
}
if( !polName || this.aclStd.length == 0) {
str += "<tr><td colspan='5'>None found</td></tr>";
if(!polName) polName = document.getElementsByName("pname")[0].value;
}
str += "<tr class='datatableplaintr'><td colspan='5'><input type='button' class='button' value=' Add ' onClick='StdPolicyConfig.addStdFilter(\""+polName+"\")' /></td></tr>";
str += "</tbody></table>";
return str;
}
this.delStdCfg = function(polName, id){
var node = this.aclStd[id];
var cMsg = "Are you sure you want to delete filter \"";
cMsg += node.action + " " + node.host + " " + node.wildcard +"?";
if(!confirm(cMsg)) return;
var vm = document.getElementById("filterTable");
node.deleted = true;
vm.innerHTML = this.showStdCfg(polName, true);
}
this.addStdFilter = function(polName){
if(this.aclStd[0])
var node = this.aclStd[0];
else
var node = "";
var policyTxt = document.getElementsByName("pname")[0];
if(policyTxt) {
if(!JsspCore.trim(policyTxt.value)) {
alert("Invalid Policy name value.");
return;
}
else
var vFlag = EthPolicyConfig.validatePolicyName(policyTxt.value, "standard");
if(!vFlag[0]) {
alert(vFlag[1]);
return;
}
}
var str = "";
str = "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>IP Version</td>";
str += "<td><div id='stdVersionSelect'><select name='ip-version'";
str += ">";
str += "<option value='ipv4' ";
str += ((typeof(node)!='undefined') && (node.ipVersion == "ipv4")) ? "selected" : "";
str += ">IPv4</option><option value='ipv6' ";
str += ((typeof(node)!='undefined') && (node.ipVersion == "ipv6")) ? "selected" : "";
str += ">IPv6</option>";
str += "</select></div></td></tr>";
str += "<tr><td class='labelcell'>Action</td>";
str += "<td><select name='stdAction'><option value='deny'>Deny</option><option value='permit' selected>Permit</option></select>";
str += "<tr><td class='labelcell'>Host Address</td>";
str += "<td><div id='stdSelect'><select name='stdAddr' onChange='StdPolicyConfig.onChangeStd()'><option value='any' selected>Any</option>";
str += "<option value='enterHost'>Host Address</option>";
str += "<option value='enterValue'>Network Address</option></select>";
str += "</div></td></tr>";
str += "<tr><td class='labelcell'>Subnet bits</td>";
str += "<td><input type='text' name='Wildcard' disabled /></td></tr>";
str += "<tr><td colspan='2'><input type='button' class='button' value=' Add ' onClick='StdPolicyConfig.onAddStdFilter(\""+polName+"\")' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='StdPolicyConfig.onCancelStdFilter()' /></td></tr>";
str += "</tbody></table>";
var vm = WebUtil.show ("AddFilterUI", true);
vm.firstChild.innerHTML = str;
this.onChangeStd();
}
this.onChangeStd = function() {
var str = "";
var vm = document.getElementById("stdSelect");
var wc = document.getElementsByName("Wildcard")[0];
var sel = document.getElementsByName('stdAddr')[0];
var selLabel = (sel.value == "enterValue") ? "selected" : "";
str = "<select name='stdAddr' onChange='StdPolicyConfig.onChangeStd()'><option value='any'>Any</option>";
str += "<option value='enterHost' ";
str += (sel.value == "enterHost") ? "selected" : "";
str += ">Host Address</option>";
str += "<option value='enterValue' ";
str += (sel.value == "enterValue") ? "selected" : "";
str += ">Network Address</option></select>";
if(sel.value == "enterValue" || sel.value == "enterHost") {
str += "&nbsp;<input type='text' name='stdValue' />";
}
if(sel.value == "any" || sel.value == "enterHost") {
wc.disabled = true;
wc.value = "";
wc.style.backgroundColor = WebUtil.disabledColor;
} else {
wc.disabled = false;
wc.style.backgroundColor = WebUtil.enabledColor;
}
vm.innerHTML = str;
}
this.onCancelStdFilter = function() {
var vm = WebUtil.show ("AddFilterUI", false);
vm.firstChild.innerHTML = "";
}
this.onAddStdFilter = function(polName) {
if(!polName) polName = document.getElementsByName("pname")[0].value;
var obj = this.validateStdInput();
if(obj[0]) {
var act = document.getElementsByName("stdAction")[0];
this.aclStd[this.aclStd.length] = new addToStdList(act.value, obj[1].value, obj[2].value, obj[3].value, true);
this.onCancelStdFilter();
var vm = document.getElementById("filterTable");
vm.innerHTML = this.showStdCfg(polName, true);
}
}
this.validateStdInput = function() {
var stdVal = document.getElementsByName("stdValue")[0];
var stdSel = document.getElementsByName("stdAddr")[0];
var wildCard = document.getElementsByName("Wildcard")[0];
var errMsg = "";
var ipVersion = document.getElementsByName("ip-version")[0];
var vers = (ipVersion.value == "ipv4")?"v4":"v6";
if(ipVersion.value == "ipv4"){
var stdRegExp = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
}else{
var stdRegExp = /^([0-9a-fA-F]{0,4}\:?){0,4}(\:{2}[0-9a-fA-F]{0,4})$/;
}
if(stdSel.value != "any") {
if(errMsg = WebUtil.validateIP(JsspCore.trim(stdVal.value), vers)) {
alert(errMsg);
stdVal.select();
return new Array(false);
}
if(vers == "v4") {
if(stdSel.value != "enterHost" && !stdRegExp.exec(wildCard.value)) {
alert("Invalid Subnet bits value.");
wildCard.select();
return new Array(false);
}
} else {
if(!wildCard.disabled){
if((wildCard.value=="") || isNaN(wildCard.value)) {
alert("Invalid Subnet bits value.");
wildCard.select();
return new Array(false);
} else if (wildCard.value < 1 || wildCard.value >128) {
alert("Invalid Subnet bits value.");
wildCard.select();
return new Array(false);
}
}
}
}
if(stdSel.value == "any")
return new Array(true, stdSel, wildCard, ipVersion);
else
return new Array(true, stdVal, wildCard, ipVersion);
}
this.buildCommands = function(isView) {
return EthPolicyConfig.buildCommands(isView);
}
}
StdPolicyConfig = new StdPolicyConfig();
function QinQPolicyConfig() {
this.aclQinq = new Array();
this.getQinqCfgObj = function(polName){
this.aclQinq = new Array();
var dataNode = EthPolicyConfig.getCfgNode(polName);
var row0 = dataNode.getElementsByTagName("data");
var str = JsspCore.trim(row0[0].firstChild.nodeValue);
if(str.match(new RegExp("ip access-list (.*) (.*)"))) {
this.name = RegExp.$2;
this.type = RegExp.$1;
}
var row = dataNode.getElementsByTagName("r");
try {
for(var i=0; i<row.length; i++) {
var str        = row[i].childNodes;
var action     = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
var outervlan  = str[2].hasChildNodes() ? str[2].firstChild.nodeValue : "";
var innervlans = str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
var operations = str[4].hasChildNodes() ? str[4].firstChild.nodeValue : "";
if (operations.match(new RegExp(/^swap\((.+)\)\s*$/))){
this.aclQinq[this.aclQinq.length] = new addToQinqList(action, outervlan, innervlans, 'swap', null, RegExp.$1, null);
} else if (operations.match(new RegExp(/^swap\((.+)\)\s+swap\((.+)\)$/))){
this.aclQinq[this.aclQinq.length] = new addToQinqList(action, outervlan, innervlans, 'swap', 'swap', RegExp.$1, RegExp.$2);
} else if(operations.match(new RegExp(/^pop\s+pop$/))){
this.aclQinq[this.aclQinq.length] = new addToQinqList(action, outervlan, innervlans, 'pop', 'pop', null, null);
} else if(operations.match(new RegExp(/^pop\s+swap\((.+)\)$/))){
this.aclQinq[this.aclQinq.length] = new addToQinqList(action, outervlan, innervlans, 'pop', 'swap', null, RegExp.$1);
} else if(operations.match(new RegExp(/^$/))){
this.aclQinq[this.aclQinq.length] = new addToQinqList(action, outervlan, innervlans, 'none', null, null, null);
}
}
} catch(e) {}
}
this.showQinqCfg = function(polName, gotData){
var str = "";
var ptypeSel = document.getElementsByName('ptype')[0];
if(!(ptypeSel == undefined))
ptypeSel.disabled = false;
str = "<table class='datatable zebrastrip'><tbody>";
str += "<th>Action</th><th>OuterVlan</th><th>InnerVlan</th><th>Operation</th>";
if(polName) {
if(!gotData) this.getQinqCfgObj(polName);
for(var i=0; i<this.aclQinq.length; i++) {
var node = this.aclQinq[i];
if(node.deleted) continue;
if(!(ptypeSel == undefined))
ptypeSel.disabled = true;
str += "<tr><td>"+node.action+"</td>";
str += "<td>"+node.outervlan+"</td>";
str += "<td>"+node.innervlans+"</td>";
str += "<td>"+node.operations()+"</td>";
str += "<td><input type='button' class='button' value=' Delete ' onClick='QinQPolicyConfig.delQinqCfg(\""+polName+"\", "+i+")' /></td></tr>";
}
}
if( !polName || this.aclQinq.length == 0) {
str += "<tr><td colspan='5'>None found</td></tr>";
if(!polName) polName = document.getElementsByName("pname")[0].value;
}
str += "<tr class='datatableplaintr'><td colspan='5'><input type='button' class='button' value=' Add ' onClick='QinQPolicyConfig.addQinqFilter(\""+polName+"\")' /></td></tr>";
str += "</tbody></table>";
return str;
}
this.delQinqCfg = function(polName, id){
var node = this.aclQinq[id];
var cMsg = "Are you sure you want to delete filter \"";
cMsg += node.action + " " + node.outervlan + " " + " " + node.innervlans + " " + node.operations() + "?";
if(!confirm(cMsg)) return;
var vm = document.getElementById("filterTable");
node.deleted = true;
vm.innerHTML = this.showQinqCfg(polName, true);
}
this.addQinqFilter = function(polName){
if(this.aclQinq[0])
var node = this.aclQinq[0];
else
var node = "";
var policyTxt = document.getElementsByName("pname")[0];
if(policyTxt) {
if(!JsspCore.trim(policyTxt.value)) {
alert("Invalid Policy name value.");
return;
}
else
var vFlag = EthPolicyConfig.validatePolicyName(policyTxt.value, "standard");
if(!vFlag[0]) {
alert(vFlag[1]);
return;
}
}
var str = "";
str = "<table class='datatable' id='qinqtable'><tbody>";
str += "<tr><td class='labelcell'>Action</td>";
str += "<td><select name='Qinq_action'><option value='deny'>Deny</option><option value='permit' selected>Permit</option></select>";
str += "<tr><td class='labelcell'>Outer Vlan</td>";
var svobj = new VlanSelection("Qinq_outervlan");
svobj.init();
svobj.single = true;
str += "<td align='left'><div id='QinqSelect_svlan'>";
str += svobj.showAutoCompleteSection("","","","");
str += "</div></td></tr>";
str += "<tr><td class='labelcell'>Innter Vlans</td>";
var vobj = new VlanSelection("Qinq_innervlans");
vobj.init();
vobj.single = false;
str += "<td align='left'><div id='QinqSelect_mvlan'>";
var helpMessage = 'Vlan IDs will be suggested from the list of Vlans configured.You can select one or more Vlans separated by comma. To select all Vlans, please type <b>all</b>.';
str += vobj.showAutoCompleteSection("","",helpMessage,"");
str += "</div></td></tr>";
str += "<tr><td class='labelcell'>Second Action</td>";
str += "    <td><select name='Qinq_subaction' onChange='QinQPolicyConfig.onChangesaction(this)'>\
<option value='none' selected>None</option>\
<option value='pop'>Pop</option>\
<option value='swap'>Swap</option>\
</select></td>\
</tr>";
str += "<tr><td colspan='2'><input type='button' class='button' value=' Add ' onClick='QinQPolicyConfig.onAddQinqFilter(\""+polName+"\")' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='QinQPolicyConfig.onCancelQinqFilter()' /></td></tr>";
str += "</tbody></table>";
var vm = WebUtil.show ("AddFilterUI", true);
vm.firstChild.innerHTML = str;
if(document.getElementsByName('Qinq_outervlan')[0]){
WebUtil.autoComplete('Qinq_outervlan',vlanArrNode,'allowSingle','');
}
if(document.getElementsByName('Qinq_innervlans')[0]){
WebUtil.autoComplete('Qinq_innervlans',vlanArrNode,'allowMultiple','singlestrAllowOnly');
}
}
this.onChangesaction = function(self){
function contains(arr, e) {
for(var i=0;i<arr.length;i++) {
if (arr[i] == e) {
return true;
}
}
return false;
}
function aSubtract(ara1,ara2) {
var aRes = new Array() ;
for(var i=0;i<ara1.length;i++) {
if( ! (contains(ara2, ara1[i]) )) {
aRes.push(ara1[i]) ;
}
}
return aRes ;
}
function aJoin(plist) {
var aRes = new Array() ;
for(var a in plist) {
if(plist[a] instanceof Array) {
aRes = aRes.concat(plist[a]) ;
}
}
return aRes ;
}
function removeEle(ele){
var el = document.getElementById(ele);
var e;
if (el){
e = el.parentNode.parentNode;
if (e) {
e.parentNode.removeChild(e);
}
}
}
var option_name_map = {
'none': [],
'pop':  ['Qinq_subsubaction_pop'],
'swap': ['Qinq1swap1', 'Qinq_subsubaction_swap', 'Qinq2swap']
}
if (self.value != 'none') {
var Qinq_subsubaction   = document.getElementsByName('Qinq_subsubaction')[0];
var Qinq1swap1 = document.getElementsByName('Qinq1swap1')[0];
var Qinq_subsubaction = document.getElementsByName('Qinq_subsubaction')[0];
var Qinq2swap  = document.getElementsByName('Qinq2swap')[0];
var Qinq_subsubaction_pop1 = document.getElementById('Qinq_subsubaction_pop');
var tbl        = document.getElementById('qinqtable')
if (self.value == 'pop') {
if (Qinq_subsubaction_pop1 == null) {
var str = "<div name='Qinq_subsubaction_pop' id='Qinq_subsubaction_pop'>\
<select name='Qinq_subsubaction' onChange='QinQPolicyConfig.onChangesaction_swap(this)'>\
<option value='pop'>Pop</option>\
<option value='swap'>Swap</option>\
</select></div>";
var eles2rm = aSubtract(aJoin(option_name_map),option_name_map['pop']);
for (var i = 0; i < eles2rm.length; i++) {
removeEle(eles2rm[i]);
}
var tabRow1 = tbl.insertRow(tbl.rows.length - 1);
var tabCell1 = tabRow1.insertCell(0);
tabCell1.setAttribute("class", "labelcell");
tabCell1.innerHTML = 'Second Sub Action';
var tabCell2 = tabRow1.insertCell(1);
tabCell2.innerHTML = str;
}
} else if (self.value == 'swap') {
if (Qinq1swap1 == null) {
var row1str = "<div name='Qinq1swap1' id='Qinq1swap1'>";
var svobj = new VlanSelection("Qinq_subaction_swap_outervlan");
svobj.init();
svobj.single = true;
row1str += svobj.showAutoCompleteSection("","","","");
row1str += "</div>";
var row2str    = "<div name='Qinq_subsubaction_swap' id='Qinq_subsubaction_swap'>\
<select name='Qinq_subsubaction' onChange='QinQPolicyConfig.onChangesaction_swap(this)'>\
<option value=''>None</option>\
<option value='swap'>Swap</option>\
</select></div>";
var eles2rm = aSubtract(aJoin(option_name_map),option_name_map['swap']);
for (var i = 0; i < eles2rm.length; i++) {
removeEle(eles2rm[i]);
}
var tabRow2 = tbl.insertRow(tbl.rows.length - 1);
var tabCell3 = tabRow2.insertCell(0);
tabCell3.setAttribute("class", "labelcell");
tabCell3.innerHTML = 'Sub Outer Vlan';
var tabCell4 = tabRow2.insertCell(1);
tabCell4.innerHTML = row1str;
var tabRow3 = tbl.insertRow(tbl.rows.length - 1);
var tabCell5 = tabRow3.insertCell(0);
tabCell5.setAttribute("class", "labelcell");
tabCell5.innerHTML = 'Second Sub Action';
var tabCell6 = tabRow3.insertCell(1);
tabCell6.innerHTML = row2str;
if(document.getElementsByName('Qinq_subaction_swap_outervlan')[0]){
WebUtil.autoComplete('Qinq_subaction_swap_outervlan',vlanArrNode,'allowSingle','');
}
}
}
} else {
var eles2rm = aSubtract(aJoin(option_name_map),option_name_map['none']);
for (var i = 0; i < eles2rm.length; i++) {
removeEle(eles2rm[i]);
}
}
}
this.onChangesaction_swap = function(self){
var Qinq2swap  = document.getElementsByName('Qinq2swap')[0];
if (self.value == 'swap') {
if (Qinq2swap == null) {
var tbl = document.getElementById('qinqtable')
var lastRow = tbl.rows.length - 1;
var row = tbl.insertRow(lastRow);
var svobj = new VlanSelection("Qinq_subsubaction_swap_innervlan");
svobj.init();
svobj.single = true;
str = "<div name='Qinq2swap' id='Qinq2swap'>";
str += svobj.showAutoCompleteSection("","","","");
str += "</div>";
var tabRow4 = tbl.insertRow(tbl.rows.length - 1);
var tabCell7 = tabRow4.insertCell(0);
tabCell7.setAttribute("class", "labelcell");
tabCell7.innerHTML = 'Sub Inner Vlan';
var tabCell8 = tabRow4.insertCell(1);
tabCell8.innerHTML = str;
if(document.getElementsByName('Qinq_subsubaction_swap_innervlan')[0]){
WebUtil.autoComplete('Qinq_subsubaction_swap_innervlan',vlanArrNode,'allowSingle','');
}
}
} else {
Qinq2swap.parentNode.parentNode.parentNode.removeChild(Qinq2swap.parentNode.parentNode);
}
}
this.onChangeQinq = function() {
var str = "";
var vm = document.getElementById("QinqSelect");
var wc = document.getElementsByName("Wildcard")[0];
var sel = document.getElementsByName('QinqAddr')[0];
var selLabel = (sel.value == "enterValue") ? "selected" : "";
str = "<select name='QinqAddr' onChange='QinQPolicyConfig.onChangeQinq()'><option value='any'>Any</option>";
str += "<option value='enterHost' ";
str += (sel.value == "enterHost") ? "selected" : "";
str += ">Host Address</option>";
str += "<option value='enterValue' ";
str += (sel.value == "enterValue") ? "selected" : "";
str += ">Network Address</option></select>";
if(sel.value == "enterValue" || sel.value == "enterHost") {
str += "&nbsp;<input type='text' name='QinqValue' />";
}
if(sel.value == "any" || sel.value == "enterHost") {
wc.disabled = true;
wc.value = "";
wc.style.backgroundColor = WebUtil.disabledColor;
} else {
wc.disabled = false;
wc.style.backgroundColor = WebUtil.enabledColor;
}
vm.innerHTML = str;
}
this.onCancelQinqFilter = function() {
var vm = WebUtil.show ("AddFilterUI", false);
vm.firstChild.innerHTML = "";
}
this.onAddQinqFilter = function(polName) {
if(!polName) polName = document.getElementsByName("pname")[0].value;
var obj = this.validateQinqInput();
if(obj[0]) {
this.aclQinq[this.aclQinq.length] = { };
addToQinqList.apply(this.aclQinq[this.aclQinq.length - 1], obj.concat(true));
this.onCancelQinqFilter();
var vm = document.getElementById("filterTable");
vm.innerHTML = this.showQinqCfg(polName, true);
}
}
this.validateQinqInput = function() {
var actdome = [
"Qinq_action",
"Qinq_outervlan",
"Qinq_innervlans",
"Qinq_subaction",
"Qinq_subsubaction",
"Qinq_subaction_swap_outervlan",
"Qinq_subsubaction_swap_innervlan"
]
var errMsg              = "";
var vlan = ["Qinq_outervlan", "Qinq_subaction_swap_outervlan", "Qinq_subsubaction_swap_innervlan"]
for(i=0;i<3;i++) {
var els = document.getElementsByName(vlan[i]);
if (els.length > 0)
if (!els[0].value.match(/^\s*\d+\s*$/)) {
alert(vlan[i] + " not correct vlan.");
els[0].select();
return new Array(false);
}
}
var els = document.getElementsByName("Qinq_innervlans");
if (els.length > 0)
if (!(els[0].value.match(/^\s*((\d+|,)|(\d+-\d+)|\d+)\s*$/))) {
alert("Qinq innervlans not correct vlans.");
els[0].select();
return new Array(false);
}
var actdome_value = Array();
for(i=0;i<actdome.length;i++){
var els = document.getElementsByName(actdome[i]);
if (els.length > 0)
actdome_value[i] = els[0].value;
else
actdome_value[i] = null;
}
return actdome_value;
}
this.buildCommands = function(isView) {
return EthPolicyConfig.buildCommands(isView);
}
}
QinQPolicyConfig = new QinQPolicyConfig();
function GeolocPolicyConfig() {
this.countries = [
"Afghanistan",
"Aland Islands",
"Albania",
"Algeria",
"American Samoa",
"Andorra",
"Angola",
"Anguilla",
"Antarctica",
"Antigua and Barbuda",
"Argentina",
"Armenia",
"Aruba",
"Australia",
"Austria",
"Azerbaijan",
"Bahamas",
"Bahrain",
"Bangladesh",
"Barbados",
"Belarus",
"Belgium",
"Belize",
"Benin",
"Bermuda",
"Berundi",
"Bhutan",
"Bolivia, Plurinational State of",
"Bonaire, Sint Eustatius and Saba",
"Bosnia and Herzegovina",
"Botswana",
"Bouvet island",
"Brazil",
"British Indian Ocean Territory",
"Brunei Darussalam",
"Bulgaria",
"Burkina Faso",
"Cabo Verde",
"Cambodia",
"Cameroon",
"Canada",
"Cayman Islands",
"Central African Republic",
"Chad",
"Chile",
"China",
"Christmas Island",
"Cocos (Keeling) Islands",
"Colombia",
"Comoros",
"Congo",
"Congo, the Democratic Republic of the",
"Cook Islands",
"Costa Rica",
"Cote d'Ivoire",
"Crotia",
"Cuba",
"Curacao",
"Cyprus",
"Czech Republic",
"Denmark",
"Djibouti",
"Dominica",
"Dominican Republic",
"Ecuador",
"Egypt",
"El Salvador",
"Equatorial Guinea",
"Eritrea",
"Estonia",
"Ethiopia",
"Falkland Islands (Malvinas)",
"Faroe Islands",
"Fiji",
"Finland",
"France",
"Franch Polynesia",
"French Guiana",
"French Southern Territories",
"Gabon",
"Gambia",
"Georgia",
"Germany",
"Ghana",
"Gibraltar",
"Greece",
"Greenland",
"Grenada",
"Guadeloupe",
"Guam",
"Guatemala",
"Guernsey",
"Guinea",
"Guinea-Bissau",
"Guyana",
"Haiti",
"Heard Island and McDonald Islands",
"Holy See (Vatican City State)",
"Honduras",
"Hong Kong",
"Hungary",
"Iceland",
"India",
"Indonesia",
"Iran, Islamic Republic of",
"Iraq",
"Ireland",
"Isle of Man",
"Israel",
"Italy",
"Jamaica",
"Japan",
"Jersey",
"Jordan",
"Kazakhstan",
"Kenya",
"Kiribati",
"Korea, Democratic People's Republic of",
"Korea, Republic of",
"Kuwait",
"Kyrgyzstan",
"Lao People's Democratic Republic",
"Latvia",
"Lebanon",
"Lesotho",
"Liberia",
"Libya",
"Liechtenstein",
"Lithuania",
"Luxembourg",
"Macao",
"Macedonia, the former Yugoslav Republic of",
"Madagascar",
"Malawi",
"Malaysia",
"Maldives",
"Mali",
"Malta",
"Marshall Islands",
"Martinique",
"Mauritania",
"Mauritius",
"Mayotte",
"Mexico",
"Micronesia, Federated States of",
"Moldova, Republic of",
"Monaco",
"Mongolia",
"Montenegro",
"Montserrat",
"Morocco",
"Mozambique",
"Myanmar",
"Namibia",
"Nauru",
"Nepal",
"Netherlands",
"New Caledonia",
"New Zealand",
"Nicaragua",
"Niger",
"Nigeria",
"Niue",
"Norfolk Island",
"Northern Mariana Islands",
"Norway",
"Oman",
"Pakistan",
"Palau",
"Palestine, State of",
"Panama",
"Papua New Guinea",
"Paraguay",
"Peru",
"Peurto Rico",
"Philippines",
"Pitcairn",
"Poland",
"Portugal",
"Qatar",
"Reunion",
"Romania",
"Russian Federation",
"Rwanda",
"Saint Bartelemey",
"Saint Helena, Ascension and Tristan da Cunha",
"Saint Kitts and Nevis",
"Saint Lucia",
"Saint Martin (French part)",
"Saint Pierre and Miquelon",
"Saint Vincent and the Grenadines",
"Samoa",
"San Marino",
"Sao Tome and Principe",
"Saudi Arabia",
"Senegal",
"Serbia",
"Seychelles",
"Sierra Leone",
"Singapore",
"Sint Maarten (Dutch part)",
"Slovakia",
"Slovenia",
"Solomon Islands",
"Somalia",
"South Africa",
"South Georgia and the South Sandwich Islands",
"South Sudan",
"Spain",
"Sri Lanka",
"Sudan",
"Suriname",
"Svalbard and Jan Mayen",
"Swaziland",
"Sweden",
"Switzerland",
"Syrian Arab Republic",
"Taiwan, Province of China",
"Tajikistan",
"Tanzania, United Republic of",
"Thailand",
"Timor-Leste",
"Togo",
"Tokelau",
"Tonga",
"Trinidad and Tobago",
"Tunisia",
"Turkey",
"Turkmenistan",
"Turks and Caicos Islands",
"Tuvalu",
"Uganda",
"Ukraine",
"United Arab Emirates",
"United Kingdom",
"United States Minor Outlying Islands",
"United States",
"Uruguay",
"Uzbekistan",
"Vanuatu",
"Venezuela, Bolivarian Republic of",
"Vietnam",
"Virgin Islands, British",
"Virgin Islands, U.S.",
"Wallis and Futuna",
"Western Sahara",
"Yemen",
"Zambia",
"Zimbabwe"
];
this.aclGeoloc = new Array();
this.getGeolocCfgObj = function(polName,calledFrom,copyPolicy) {
this.aclGeoloc = new Array();
var dataNode = EthPolicyConfig.getCfgNode(polName);
var row0 = dataNode.getElementsByTagName("data");
var str = JsspCore.trim(row0[0].firstChild.nodeValue);
if(str.match(new RegExp("ip access-list (.*) (.*)"))) {
this.name = RegExp.$2;
this.type = RegExp.$1;
}
var row = dataNode.getElementsByTagName("r");
try {
for(var i=0; i<row.length; i++) {
var str = row[i].childNodes;
var positionStr = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
var action = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
var direction = str[2].hasChildNodes() ? str[2].firstChild.nodeValue : "";
var locationType = null;
var locationName = str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
var anonymousProxyStr = str[4].hasChildNodes() ? str[4].firstChild.nodeValue : "";
var logStr = str[5].hasChildNodes() ? str[5].firstChild.nodeValue : "";
var mirrorStr = str[6].hasChildNodes() ? str[6].firstChild.nodeValue : "";
var position = parseInt(positionStr.trim(), 10);
locationName = locationName.trim();
var anonymousProxy = anonymousProxyStr.trim() === "Yes";
if (anonymousProxy) {
locationName = null;
} else {
if (locationName === "any") {
locationType = "any";
locationName = null;
} else {
locationType = "country";
}
}
var log = logStr.trim() === "Yes";
var mirror = mirrorStr.trim() === "Yes";
var added = false;
if(calledFrom == "roles" && copyPolicy == true) {
added = true;
}
this.aclGeoloc[this.aclGeoloc.length] = new addToGeolocList(position, action, direction, locationType, locationName, anonymousProxy, log, mirror, added);
}
} catch(e) {}
}
this.showGeolocCfg = function(polName, gotData,calledFrom,copyPolicy) {
var str = "";
var ptypeSel = document.getElementsByName('ptype')[0];
if(!(ptypeSel == undefined))
ptypeSel.disabled = false;
str = "<table class='datatable zebrastrip'><tbody>";
str += "<th>Position</th><th>Action</th><th>Direction</th><th>Location</th><th>Log</th><th>Mirror</th><th>Actions</th>";
if(polName) {
if(!gotData) this.getGeolocCfgObj(polName,calledFrom,copyPolicy);
else if(calledFrom == "roles") this.aclGeoloc = PolicyConfig.sessionAcl.aces;
var position = 0;
for(var i=0; i<this.aclGeoloc.length; i++) {
var node = this.aclGeoloc[i];
if(node.deleted) {
continue;
}
if(!(ptypeSel == undefined)){
ptypeSel.disabled = true;
}
position += 1;
node.position = position;
str += "<tr>";
str += "<td>"+node.position+"</td>";
str += "<td>"+node.action+"</td>";
str += "<td>"+node.direction+"</td>";
if (node.anonymousProxy) {
str += "<td>"+"anonymous_proxy"+"</td>";
} else {
if (node.locationName) {
str += "<td>"+node.locationName+"</td>";
} else {
str += "<td>"+node.locationType+"</td>";
}
}
if (node.log) {
str += "<td>Yes</td>";
} else {
str += "<td></td>";
}
if (node.mirror) {
str += "<td>Yes</td>";
} else {
str += "<td></td>";
}
str += "<td><input type='button' class='button' value=' Delete ' onClick='GeolocPolicyConfig.delGeolocCfg(\""+polName+"\", "+i+")' /></td></tr>";
}
}
else
this.aclGeoloc =  new Array();
if( !polName || this.aclGeoloc.length == 0) {
str += "<tr><td colspan='7'>None found</td></tr>";
if(!polName) polName = document.getElementsByName("pname")[0].value;
}
str += "<tr class='datatableplaintr'><td colspan='7'><input type='button' class='button' value=' Add ' onClick='GeolocPolicyConfig.addGeolocFilter(\""+polName+"\")' /></td></tr>";
str += "</tbody></table>";
return str;
}
this.delGeolocCfg = function(polName, id) {
var node = this.aclGeoloc[id];
var cMsg = "Are you sure you want to delete filter '";
if (node.locationName) {
cMsg += node.action + " " + node.direction + " \"" + node.locationName +"\"'?";
} else {
cMsg += node.action + " " + node.direction + " " + node.locationType +"'?";
}
if(!confirm(cMsg)) return;
var vm = document.getElementById("filterTable");
node.deleted = true;
vm.innerHTML = this.showGeolocCfg(polName, true);
for (var n = 0; n < PolicyConfig.sessionAcls.length; n++){
if (PolicyConfig.sessionAcls[n].name == polName){
for(var k=0;k<PolicyConfig.sessionAcls[n].aces.length;k++) {
if(k==id) {
PolicyConfig.sessionAcls[n].aces[k].deleted = true;
}
}
}
}
}
this.addGeolocFilter = function(polName) {
var policyTxt = document.getElementsByName("pname")[0];
if(policyTxt) {
if(!JsspCore.trim(policyTxt.value)) {
alert("Invalid Policy name value.");
return;
}
else
var vFlag = EthPolicyConfig.validatePolicyName(policyTxt.value, "geolocation");
if(!vFlag[0]) {
alert(vFlag[1]);
return;
}
}
var str = "";
str = "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='180px'>Action</td>";
str += "<td><select name='geolocAction'>";
str += "<option value='deny' selected>Deny</option>";
str += "<option value='permit'>Permit</option>";
str += "</select></td></tr>";
str += "<tr><td class='labelcell' width='180px'>Direction</td>";
str += "<td><div><select name='geolocDirection'>";
str += "<option value='to' selected>To</option>";
str += "<option value='from'>From</option></select>";
str += "</div></td></tr>";
str += "<tr><td class='labelcell' width='180px'>Location</td>";
str += "<td><div>";
str += "<select name='geolocLocation' onChange='GeolocPolicyConfig.onChangeGeoloc()'>";
str += "<option value='anonymous_proxy'>Anonymous Proxy</option>";
str += "<option value='any' selected>Any</option>";
str += "<option value='country'>Country</option>";
str += "</select>&nbsp;";
str += "<select name='geolocCountry' style='display:none'>";
for (var i=0;i<this.countries.length;i++) {
str += "<option value='" + this.countries[i] + "'>" + this.countries[i] + "</option>";
}
str += "</select>";
str += "</div></td></tr>";
str += "<tr><td class='labelcell' width='180px'>Position</td>";
str += "<td><input type='text' name='geolocPosition' />";
str += "</td></tr>";
str += "<tr><td class='labelcell' width='180px'>Log</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='geolocLog' />";
str += "</td></tr>";
str += "<tr><td class='labelcell' width='180px'>Mirror</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='geolocMirror' />";
str += "</td></tr>";
str += "<tr><td colspan='2'><input type='button' class='button' value=' Add ' onClick='GeolocPolicyConfig.onAddGeolocFilter(\""+polName+"\")' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='GeolocPolicyConfig.onCancelGeolocFilter()' /></td></tr>";
str += "</tbody></table>";
var vm = WebUtil.show ("AddFilterUI", true);
vm.firstChild.innerHTML = str;
this.onChangeGeoloc();
}
this.onChangeGeoloc = function() {
var geolocLocationElem = document.getElementsByName('geolocLocation');
if (geolocLocationElem[0].value == "country") {
document.getElementsByName('geolocCountry')[0].style.display = "";
} else {
document.getElementsByName('geolocCountry')[0].style.display = "none";
}
}
this.onCancelGeolocFilter = function() {
var vm = WebUtil.show ("AddFilterUI", false);
vm.firstChild.innerHTML = "";
}
this.onAddGeolocFilter = function(polName) {
if(!polName) polName = document.getElementsByName("pname")[0].value;
var addToGeolocListObj = this.validateGeolocInput();
if(addToGeolocListObj) {
if (addToGeolocListObj.position === null) {
this.aclGeoloc[this.aclGeoloc.length] = addToGeolocListObj;
} else {
this.aclGeoloc.splice(Math.max(0, addToGeolocListObj.position -1), 0, addToGeolocListObj);
}
this.onCancelGeolocFilter();
var vm = document.getElementById("filterTable");
vm.innerHTML = this.showGeolocCfg(polName, true);
}
}
this.validateGeolocInput = function() {
var geolocPositionStr = document.getElementsByName("geolocPosition")[0].value;
var geolocAction = document.getElementsByName("geolocAction")[0].value;
var geolocDirection = document.getElementsByName("geolocDirection")[0].value;
var geolocLocation = document.getElementsByName("geolocLocation")[0].value;
var geolocLog = document.getElementsByName("geolocLog")[0].checked;
var geolocMirror = document.getElementsByName("geolocMirror")[0].checked;
var geolocPosition = null;
if (geolocPositionStr != "") {
if( geolocPositionStr.match(new RegExp("^[0-9]+$")) ) {
var geolocPosition = parseInt(geolocPositionStr, 10);
if (geolocPosition < 0 || geolocPosition > 2000) {
alert("Position must be a number between 1 and 2000.");
return null;
}
} else {
alert("Position must be a number between 1 and 2000.");
return null;
}
}
if (geolocLocation == "anonymous_proxy") {
return new addToGeolocList(geolocPosition, geolocAction, geolocDirection, null, null, true, geolocLog, geolocMirror, true);
} else if (geolocLocation == "country") {
var geolocCountry = document.getElementsByName("geolocCountry")[0].value;
return new addToGeolocList(geolocPosition, geolocAction, geolocDirection, geolocLocation, geolocCountry, false, geolocLog, geolocMirror, true);
} else  {
return new addToGeolocList(geolocPosition, geolocAction, geolocDirection, geolocLocation, null, false, geolocLog, geolocMirror, true);
}
}
this.buildCommands = function(isView) {
return EthPolicyConfig.buildCommands(isView);
}
}
GeolocPolicyConfig = new GeolocPolicyConfig();
function IpReputationConfig() {
this.denyInboundMaliciousIPAddr = false;
this.denyOutboundMaliciousIPAddr = false;
this.applyIpReputationRules = function () {
var errs = 0;
var warnstr = "";
var cmds = this.buildCommands();
if(cmds.length == 0) {
return;
}
for(var n=0; n<cmds.length;n++) {
var err = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +"?"+cmds[n]);
var dataNode = null;
if(xDoc != null) {
dataNode = WebUtil.getResult(xDoc);
}
if((err = WebUtil.isError(dataNode))) {
if(err.match(/^Warning/) || (err.match("mobility") && cmds[n].match("spoofing"))) {
warnstr = err;
}
else {
alert(err);
var errstr ="Error occurred while executing CLI command: " + cmds[n];
var resultElt = document.getElementById('result');
resultElt.innerHTML = "<span style=\"color:red;\"> " + errstr + "</span>";
errs = 1;
}
}
}
if (errs == 0) {
var resultElt = document.getElementById('result');
resultElt.innerHTML = "<span style=\"color:blue;\"> " + "Operation Performed Successfully." + " " + warnstr + "</span>";
}
var ipReputationTableNode = this.getIpReputationTableNode();
if (ipReputationTableNode) {
this.parseIpReputationParms(ipReputationTableNode);
}
};
this.parseIpReputationParms= function (tableNode) {
for (var n = 1; n < tableNode.childNodes.length; n++) {
var rowNode = tableNode.childNodes[n];
var param = JsspCore.trim(rowNode.childNodes[0].firstChild.nodeValue);
var yesnoflag = JsspCore.trim(rowNode.childNodes[1].firstChild.nodeValue);
var yesnoflag = (yesnoflag == 'Yes') ? true : false;
if(param.indexOf('Deny inbound')!=-1) {
this.denyInboundMaliciousIPAddr=yesnoflag;
}
else if(param.indexOf('Deny outbound')!=-1) {
this.denyOutboundMaliciousIPAddr=yesnoflag;
}
}
};
this.getIpReputationTableNode = function () {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show ip-reputation");
var dataNode = null;
var tableNode;
if (xDoc != null) {
dataNode = WebUtil.getResults(xDoc);
}
if (dataNode && dataNode[0]) {
if (WebUtil.isError(dataNode[0])) {
alert("Error getting ip-reputation status");
return null;
}
tableNode = dataNode[0].getElementsByTagName("t")[0];
}
return tableNode;
};
this.getReputationHTML = function (titlebar)
{
var ipReputationTableNode = this.getIpReputationTableNode();
if (ipReputationTableNode) {
this.parseIpReputationParms(ipReputationTableNode);
}
var tableHTML = "";
tableHTML += "<div class='groupbycontainer'><b>" + titlebar + "</b></div>";
tableHTML += "<p></p>";
tableHTML += "<div class='genericcontainer'>";
tableHTML += "<table class='datatable' cellpadding=0 cellspacing=0><tbody>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell' width='400px'>Deny Inbound Connections from Malicious IP Addresses</td>";
tableHTML += "<td><input type ='checkbox' class='radiocheckbox' name='denyInboundMaliciousIPAddr'";
tableHTML += (this.denyInboundMaliciousIPAddr ? " checked" : "");
tableHTML += "></td>";
tableHTML += "</tr>";
tableHTML += "<tr>";
tableHTML += "<td class='labelcell' width='400px'>Deny Outbound Connections to Malicious IP Addresses</td>";
tableHTML += "<td><input type ='checkbox' class='radiocheckbox' name='denyOutboundMaliciousIPAddr'";
tableHTML += (this.denyOutboundMaliciousIPAddr ? " checked" : "");
tableHTML += "></td>";
tableHTML += "</tr>";
tableHTML += "</tbody></table>";
tableHTML += "<p></p>";
tableHTML += "<div align='right'><input type='button' class='button' value=' Apply ' onClick='IpReputationConfig.applyIpReputationRules();' /></div>";
if(PolicyConfig.bGlobal) {
tableHTML+="<div id='result'>&nbsp;</div>";
tableHTML+="<div id='commands-container' class='genericcontainer'>";
tableHTML+="<div class='containerheader'><h3>Commands</h3><a href='javascript:void(0);' onClick='IpReputationConfig.toggleCommands(this);'>View Commands</a/></div>";
tableHTML+="<div id='commands'></div></div>";
}
tableHTML += "</div>";
return tableHTML;
};
this.toggleCommands = function (srcElt)
{
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = this.buildCommands();
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
};
this.buildCommands = function() {
var cmds = new Array();
var isDenyInboundMaliciousIPAddrCheckboxChecked = document.getElementsByName("denyInboundMaliciousIPAddr")[0].checked;
var isDenyOutboundMaliciousIPAddrCheckboxChecked = document.getElementsByName("denyOutboundMaliciousIPAddr")[0].checked;
if (isDenyInboundMaliciousIPAddrCheckboxChecked !== this.denyInboundMaliciousIPAddr) {
var cmd = "";
if (isDenyInboundMaliciousIPAddrCheckboxChecked == false) {
cmd += "no ";
}
cmd += "ip-reputation deny inbound";
cmds.push(cmd);
}
if (isDenyOutboundMaliciousIPAddrCheckboxChecked !== this.denyOutboundMaliciousIPAddr) {
var cmd = "";
if (isDenyOutboundMaliciousIPAddrCheckboxChecked == false) {
cmd += "no ";
}
cmd += "ip-reputation deny outbound";
cmds.push(cmd);
}
return cmds;
};
}
IpReputationConfig = new IpReputationConfig();
function PolicyConfig () {
this.sessionAcls = new Array ();
this.oldsessionAcls = new Array ();
this.sessionAcl = new Object ();
this.oldsessionAcl = new Object ();
this.bGlobal = false;
this.showAllRecords = false;
this.roleName = null;
this.newDestinations=new Array();
this.newServices=new Array();
this.newPools = new Array();
this.titles=new Array();
this.newDestination=null;
this.newDestinationSource=null;
this.newDestinationDest=null;
this.rightsTable= null;
this.addNewAppFlag = false;
this.addNewAppBWFlag = false;
this.addNewAppBWFlag_exld = false;
this.dpiAcls = new Array ();
this.sorter = new SrchRsltTblI();
this.sorter.sc = new Array();
this.sorter.columns = new Array("name", "Name", "rtype", "Type", "rcount", "Rule Count", "usage", "Policy Usage", "action", "Action");
this.sorter.groupBy = null;
this.sorter.groupBys = null;
this.sorter.listener = "PolicyConfig";
this.sorter.formatter = new PolFormatter();
this.sorter.bValid = true;
this.start= 0;
this.pageSize= 10;
this.sortCriteria = "";
this.pageSizes = new Array(5, 10, 25);
this.aclLabels=new Array();
this.aclLabels["ip"]="session";
this.aclLabels["eth"]="ether-type";
this.aclLabels["mac"]="mac";
this.aclLabels["ipv6"]="session";
this.aclLabels["standard"]="standard";
this.aclLabels["extended"]="extended";
this.aclLabels["qinq"]="qinq";
this.aclLabels["route"]="route";
this.aclLabels["geolocation"]="geolocation";
this.aclLabels["reputation"]="reputation";
this.aclTypes=new Array();
this.aclTypes["session"]="session";
this.aclTypes["ether-type"]="eth";
this.aclTypes["mac"]="mac";
this.aclTypes["v6-sess"]="session";
this.aclTypes["standard"]="standard";
this.aclTypes["extended"]="extended";
this.aclTypes["qinq"]="qinq";
this.aclTypes["route"]="route";
this.aclTypes["geolocation"]="geolocation";
this.aclTypes["reputation"]="reputation";
this.voipSvcMap=new Array();
this.voipSvcMap["svc-sccp"]=2000;
this.voipSvcMap["svc-sip-tcp"]=5060;
this.voipSvcMap["svc-noe"]=32512;
this.voipSvcMap["svc-rtsp"]=554;
this.voipSvcMap["svc-vocera"]=5002;
this.voipSvcMap["svc-h323-tcp"]=1720;
this.voipSvcMap["svc-h323-udp"]=1718;
this.voipSvcMap["svc-sip-udp"]=5060;
this.voipSvcMap["svc-noe-oxo"]=5000;
this.voipSvcMap["svc-svp"]=0;
this.voipSvcMap["svc-sips"]=5061;
this.AccessListObj = null;
this.selectedIpVer = 'ipv4';
this.appDetails = [];
this.appsessionact = [{
'value': "deny",
'text': 'drop'
},
{
'value': "permit",
'text': 'permit'
}];
this.ipv6sessionact = [{
'value': "deny",
'text': 'drop'
},
{
'value': "captive",
'text': 'captive'
},
{
'value': "permit",
'text': 'permit'
} ,
{
'value': 'redirect',
'text': 'redirect to tunnel'
},
{
'value': 'redirect tunnel-group',
'text': 'redirect tunnel-group'
}];
this.ipv4sessionact = [{
'value': 'deny',
'text': 'drop'
},
{
'value': 'dst-nat',
'text': 'dst-nat'
},
{
'value': 'dual-nat',
'text': 'dual-nat'
},
{
'value': 'permit',
'text': 'permit'
},
{
'value': 'redirect',
'text': 'redirect to tunnel'
},
{
'value': 'redirect tunnel-group',
'text': 'redirect tunnel-group'
},
{
'value': 'redirect-esi',
'text': 'redirect to esi'
},
{
'value': 'deny send-deny-response',
'text': 'reject'
},
{
'value': 'route',
'text': 'route'
},
{
'value': 'route dst-nat',
'text': 'route dst-nat'
},
{
'value': 'src-nat',
'text': 'src-nat'
}];
this.ipv4sessionact = [{
'value': 'deny',
'text': 'drop'
},
{
'value': 'dst-nat',
'text': 'dst-nat'
},
{
'value': 'dual-nat',
'text': 'dual-nat'
},
{
'value': 'permit',
'text': 'permit'
},
{
'value': 'redirect',
'text': 'redirect to tunnel'
},
{
'value': 'redirect tunnel-group',
'text': 'redirect tunnel-group'
},
{
'value': 'redirect-esi',
'text': 'redirect to esi'
},
{
'value': 'deny send-deny-response',
'text': 'reject'
},
{
'value': 'route',
'text': 'route'
},
{
'value': 'route dst-nat',
'text': 'route dst-nat'
},
{
'value': 'src-nat',
'text': 'src-nat'
}];
this.ipv4sessionactroute = [ {
'value': 'forward position',
'text': 'Forward Regularly'
},
{
'value': 'route ipsec-map',
'text': 'Forward to ipsec-map'
},
{
'value': 'route next-hop-list',
'text': 'Forward to next-hop-list'
},
{
'value': 'route tunnel',
'text': 'Forward to tunnel'
},
{
'value': 'route tunnel-group',
'text': 'Forward to tunnel-group'
}
];
this.checkMode = function()
{
var q = new JsxwQuery();
var mode = q.getValue("mode");
this.start= (q.getValue('start'))? parseInt(q.getValue('start')) : 0;
this.pageSize= (q.getValue('page'))?  parseInt(q.getValue('page')) : 10;
this.version= (q.getValue('version'));
if(this.version == null)
this.version="all";
switch(mode) {
case "new":
case "edit":
ArciNavList.setActive('Firewall');
this.bGlobal = true;
this.roleName = null;
this.titles=new Array();
this.titles[0]="Security";
this.titles[1]="Access Control";
this.titles[2]="Firewall Policies";
if (mode=="edit") {
this.sessionAcl=this.getSessionObjects(unescape(q.getValue('policy')), escape(q.getValue('ptype')));
this.sessionAcls.push(this.sessionAcl);
PolicyConfig.addEditPolicy(this.sessionAcl.name,false,"","policies");
} else {
PolicyConfig.addEditPolicy(null, false,"","policies");
PolicyConfig.onChangePolicyType(null, false);
}
break;
default:
PolicyConfig.displayPoliciesGlobal(this.version);
break;
}
}
this.getAclTableData = function () {
if (this.acltableData ==null) {
var cmd = "show acl acl-table";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
this.acltableData = (xDoc) ? WebUtil.getResult(xDoc) : null;
}
return this.acltableData;
}
this.getAclType = function(polName,calledFrom) {
polName = WebUtil.decodeUiValue(polName);
var dataNode = this.getAclTableData();
var row = dataNode.getElementsByTagName("r");
var propertiesMatched = true;
var acl = new Object();
acl.type = "";
acl.gotdata = false;
acl.name = polName;
try {
for(var i=0; i<row.length; i++) {
var str = row[i].childNodes;
if (str[1].hasChildNodes() && str[1].firstChild.nodeValue=="role") {
continue;
}
if (str[5].hasChildNodes() && WebUtil.decodeUiValue(str[5].firstChild.nodeValue)==polName) {
acl.type = str[1].firstChild.nodeValue;
if(acl.type == "ether-type") acl.type = "eth";
if(acl.type == "router") acl.type = "route";
}
}
if(calledFrom != "policies")
this.setCurrentSessionAcl(polName);
if(this.sessionAcl.name!= undefined && this.sessionAcl.aces.length >0 && this.sessionAcl.aces[0].added == undefined)
propertiesMatched = false;
if(calledFrom != "policies" && this.sessionAcl.name!= undefined && acl.name == this.sessionAcl.name && propertiesMatched){
if(this.sessionAcl.type == "router") {
this.sessionAcl.type = "route";
}
acl.type = this.sessionAcl.type;
if(acl.type == "ether-type") acl.type = "eth";
acl.gotdata = true;
}
} catch(e) {}
return acl;
}
this.invalidate = function()
{
PolicyConfig.sessionAcls=new Array();
PolicyConfig.sessionAcls=new Array();
PolicyConfig.sessionAcl=new Object();
PolicyConfig.oldsessionAcl=new Object();
PolicyConfig.bGlobal=false;
PolicyConfig.roleName=null;
PolicyConfig.newDestinations=new Array();
PolicyConfig.newServices=new Array();
PolicyConfig.newPools = new Array();
PolicyConfig.titles=new Array();
PolicyConfig.newDestination=null;
}
this.parseAccessList = function(obj) {
var arr = new Array();
var node = (obj) ? obj.getElementsByTagName("r") : null;
if(node) {
for(var i=0; i<node.length; i++) {
var str = node[i].childNodes;
var len = arr.length;
arr[len] = new Object();
arr[len].id         = i;
arr[len].prio       = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
arr[len].name       = str[1].hasChildNodes() ? WebUtil.decodeUiValue(str[1].firstChild.nodeValue) : "";
arr[len].type   = str[2].hasChildNodes() ? str[2].firstChild.nodeValue : "";
arr[len].location   = str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
arr[len].newAcl     = false;
arr[len].justadded  = false;
arr[len].aces       = new Array();
}
} else {
return null;
}
return arr;
}
this.parseAces = function(obj,ptype) {
var arr = new Array();
var node = (obj) ? obj.getElementsByTagName("r") : null;
if(node) {
for(var i=0; i<node.length; i++) {
var str = node[i].childNodes;
var len = arr.length;
arr[len] = new Object();
arr[len].prio    = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
arr[len].source  = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
arr[len].dest    = str[2].hasChildNodes() ? str[2].firstChild.nodeValue : "";
arr[len].service = str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
arr[len].application = str[4].hasChildNodes() ? str[4].firstChild.nodeValue : "";
if (JsspCore.trim(arr[len].application)!="") {
var appName =  arr[len].application;
if(arr[len].application.match(new RegExp("appgroup (.*)")))
appName = "appcategory "+RegExp.$1;
arr[len].service = appName;
}
arr[len].action  = str[5].hasChildNodes() ? str[5].firstChild.nodeValue : "";
if(ptype != "route") {
arr[len].timerange  = str[6].hasChildNodes() ? str[6].firstChild.nodeValue : "";
arr[len].log     = str[7].hasChildNodes() ? str[7].firstChild.nodeValue : "";
arr[len].expired = str[8].hasChildNodes() ? str[8].firstChild.nodeValue : "";
arr[len].queue   = str[9].hasChildNodes() ? str[9].firstChild.nodeValue : "";
arr[len].tos     = str[10].hasChildNodes() ? str[10].firstChild.nodeValue : "";
arr[len].dot1p   = str[11].hasChildNodes() ? str[11].firstChild.nodeValue : "";
arr[len].blist   = str[12].hasChildNodes() ? str[12].firstChild.nodeValue : "";
arr[len].mirror  = str[13].hasChildNodes() ? str[13].firstChild.nodeValue : "";
arr[len].disscan = str[14].hasChildNodes() ? str[14].firstChild.nodeValue : "";
arr[len].classifyMedia = str[15].hasChildNodes() ? str[15].firstChild.nodeValue : "";
arr[len].sessiontype = str[16].hasChildNodes() ? str[16].firstChild.nodeValue : "";
arr[len].ipVersion = (arr[len].sessiontype == 6)?"ipv6":"";
} else {
var nextHopList  = WebUtil.trimString(str[6].hasChildNodes() ? str[6].firstChild.nodeValue : "");
var ipsecMap     = WebUtil.trimString(str[7].hasChildNodes() ? str[7].firstChild.nodeValue : "");
var tunnel       = WebUtil.trimString(str[8].hasChildNodes() ? str[8].firstChild.nodeValue : "");
var tunnelGroup  = WebUtil.trimString(str[9].hasChildNodes() ? str[9].firstChild.nodeValue : "");
var actStr = nextHopList ? " next-hop-list  " + nextHopList : ipsecMap = ipsecMap ? " ipsec-map "+ ipsecMap : "";
actStr = tunnel ? " tunnel "+tunnel : actStr;
actStr = tunnelGroup ? " tunnel-group "+tunnelGroup : actStr;
arr[len].action  = str[5].hasChildNodes() ? str[5].firstChild.nodeValue +" "+actStr : "";
arr[len].sessiontype = str[10].hasChildNodes() ? str[10].firstChild.nodeValue : "";
arr[len].ipVersion = (arr[len].sessiontype == 6)?"ipv6":"";
}
}
} else
return null;
return arr;
}
this.getRolePolicyData = function (xDoc)
{
this.sessionAcls = new Array();
this.oldsessionAcls = new Array();
if(!xDoc) return;
var dataNode = xDoc.getElementsByTagName("t");
for(var i=0; i<dataNode.length; i++) {
var attr = dataNode[i].getAttribute('tn');
if(attr == "access-list List") {
this.sessionAcls = this.parseAccessList(dataNode[i]);
break;
}
}
for(var j=0; j<this.sessionAcls.length; j++) {
var s = this.sessionAcls[j];
var aclObj = this.getAclType(s.name);
if(aclObj.type == "session" || aclObj.type == "v6-sess" || aclObj.type == "route") {
for(var k=1; k<dataNode.length; k++) {
if(dataNode[k].getAttribute('tn') == s.name) {
s.aces = s.aces.concat(this.parseAces(dataNode[k],aclObj.type));
}
}
} else if(aclObj.type == "eth") {
EthPolicyConfig.getEthCfgObj(s.name);
s.aces = EthPolicyConfig.aclEth;
} else if(aclObj.type == "mac") {
MacPolicyConfig.getMacCfgObj(s.name);
s.aces = MacPolicyConfig.aclMac;
}
}
this.oldsessionAcls = new Array();
for(n=0;n<this.sessionAcls.length;n++) {
if(this.sessionAcls[n]==null)
{
continue;
}
else {
var len=this.oldsessionAcls.length;
this.oldsessionAcls[len]=new Object();
this.oldsessionAcls[len].name=this.sessionAcls[n].name;
this.oldsessionAcls[len].prio=this.sessionAcls[n].prio;
this.oldsessionAcls[len].id= this.sessionAcls[n].id;
this.oldsessionAcls[len].location=this.sessionAcls[n].location;
this.oldsessionAcls[len].roles=this.sessionAcls[n].roles;
this.oldsessionAcls[len].justadded=false;
this.oldsessionAcls[len].aces=new Array();
for(i=0;i<this.sessionAcls[n].aces.length;i++) {
this.oldsessionAcls[len].aces[i] =new Object();
this.oldsessionAcls[len].aces[i].prio =this.sessionAcls[n].aces[i].prio;
var src=JsspCore.trim(this.sessionAcls[n].aces[i].source);
if(src && src.indexOf(' ')==-1) {
if(WebUtil.validateIP(src, "all").length==0) this.sessionAcls[n].aces[i].source="host "+this.sessionAcls[n].aces[i].source;
}
var src=JsspCore.trim(this.sessionAcls[n].aces[i].dest);
if(src && src.indexOf(' ')==-1) {
if(WebUtil.validateIP(src, "all").length==0) this.sessionAcls[n].aces[i].dest="host "+this.sessionAcls[n].aces[i].dest;
}
this.oldsessionAcls[len].aces[i].source =this.sessionAcls[n].aces[i].source;
this.oldsessionAcls[len].aces[i].dest =this.sessionAcls[n].aces[i].dest;
this.oldsessionAcls[len].aces[i].service =this.sessionAcls[n].aces[i].service;
this.oldsessionAcls[len].aces[i].action =this.sessionAcls[n].aces[i].action;
this.oldsessionAcls[len].aces[i].log =this.sessionAcls[n].aces[i].log;
this.oldsessionAcls[len].aces[i].mirror =this.sessionAcls[n].aces[i].mirror;
this.oldsessionAcls[len].aces[i].queue =this.sessionAcls[n].aces[i].queue;
this.oldsessionAcls[len].aces[i].timerange=this.sessionAcls[n].aces[i].timerange;
this.oldsessionAcls[len].aces[i].disscan=this.sessionAcls[n].aces[i].disscan;
this.oldsessionAcls[len].aces[i].blist=this.sessionAcls[n].aces[i].blist;
this.oldsessionAcls[len].aces[i].tos=this.sessionAcls[n].aces[i].tos;
this.oldsessionAcls[len].aces[i].dot1p=this.sessionAcls[n].aces[i].dot1p;
this.oldsessionAcls[len].aces[i].classifyMedia = this.sessionAcls[n].aces[i].classifyMedia;
this.oldsessionAcls[len].aces[i].sessiontype = this.sessionAcls[n].aces[i].sessiontype;
this.oldsessionAcls[len].aces[i].ipVersion = this.sessionAcls[n].aces[i].ipVersion;
}
}
}
this.sessionAcl = new Object ();
this.sessionAcl.aces = new Array ();
}
this.getAclDetailsFromDoc = function(xDoc,aclname,acltype,rightsTable)
{
var sess=new Object();
sess.name=aclname;
sess.type=acltype;
sess.justadded=false;
sess.aces = new Array ();
if(sess.type == "session" || sess.type=="v6-sess" || sess.type == "route") {
var tableNode = null;
for(l=0;l<xDoc.childNodes.length;l++) {
if(xDoc.childNodes[l].nodeName!='t') continue;
if(xDoc.childNodes[l].getAttribute('tn')!=aclname) continue;
tableNode=xDoc.childNodes[l];
if (tableNode != null)
sess.aces = sess.aces.concat(this.parseAces(tableNode,sess.type));
}
} else if(sess.type == "eth") {
EthPolicyConfig.getEthCfgObj(sess.name);
sess.aces = EthPolicyConfig.aclEth;
} else if(sess.type == "mac") {
MacPolicyConfig.getMacCfgObj(sess.name);
sess.aces = MacPolicyConfig.aclMac;
} else if(sess.type == "standard") {
StdPolicyConfig.getStdCfgObj(sess.name);
sess.aces = StdPolicyConfig.aclStd;
} else if(sess.type == "extended") {
ExtndPolicyConfig.getExtndCfgObj(sess.name);
sess.aces = ExtndPolicyConfig.aclExtnd;
} else if(sess.type == "geolocation") {
GeolocPolicyConfig.getGeolocCfgObj(sess.name);
sess.aces = GeolocPolicyConfig.aclGeoloc;
} else ;
sess.roles = "";
if (rightsTable != null)
{
var dataNode = rightsTable.getElementsByTagName("r");
for(var q=0; q<dataNode.length; q++) {
var str = dataNode[q].childNodes;
var roleName = str[0].hasChildNodes() ? JsspCore.trim(str[0].firstChild.nodeValue) : "";
var aclList  = str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
var aclArr = aclList.split(',');
for(var r=0; r<aclArr.length; r++) {
if(JsspCore.trim(aclArr[r])== aclname)
sess.roles += roleName+" ";
}
}
}
if(this.bGlobal)
{
if ((sess.roles==null)||
(sess.roles.length == 0))
sess.roles = "Not Assigned";
}
return sess;
}
this.getAclDetails = function(aclname,rightsTable)
{
var aname= WebUtil.sgmlEntityEncode(aclname);
aname= WebUtil.sgmlEntityEncodeII(aname);
var sess=new Object();
var dataNode = this.getAclDetailData(aname);
sess.name=aclname;
sess.justadded=false;
sess.aces = new Array ();
var tableNode = dataNode.childNodes[1];
if (tableNode.childNodes.length == 1)
return sess;
for (k = 1; k < tableNode.childNodes.length; k++)
{
sess.aces[k - 1] = new Object ();
sess.aces[k - 1].prio = "";
sess.aces[k - 1].source = "";
sess.aces[k - 1].dest = "";
sess.aces[k - 1].service = "";
sess.aces[k - 1].action = "";
sess.aces[k - 1].opcode = "";
sess.aces[k - 1].timerange = "";
sess.aces[k - 1].log = "";
sess.aces[k - 1].mirror = "";
sess.aces[k - 1].queue = "";
sess.aces[k - 1].tos = "";
sess.aces[k - 1].dot1p = "";
sess.aces[k - 1].blist = "";
sess.aces[k - 1].disscan = "";
sess.aces[k - 1].classifyMedia = "";
if (tableNode.childNodes[k].childNodes[0].firstChild != null)
sess.aces[k - 1].prio =
tableNode.childNodes[k].childNodes[0].firstChild.
nodeValue;
if (tableNode.childNodes[k].childNodes[1].firstChild != null)
sess.aces[k - 1].source =
tableNode.childNodes[k].childNodes[1].firstChild.
nodeValue;
var src=JsspCore.trim(sess.aces[k-1].source);
if(src.indexOf(' ')==-1) {
if(WebUtil.validateIP(src, "all").length==0) sess.aces[k-1].source="host "+sess.aces[k-1].source;
}
if (tableNode.childNodes[k].childNodes[2].firstChild != null)
sess.aces[k - 1].dest =
tableNode.childNodes[k].childNodes[2].firstChild.
nodeValue;
var src=JsspCore.trim(sess.aces[k-1].dest);
if(src.indexOf(' ')==-1) {
if(WebUtil.validateIP(src, "all").length==0) sess.aces[k-1].dest="host "+sess.aces[k-1].dest;
}
if (tableNode.childNodes[k].childNodes[3].firstChild != null)
sess.aces[k - 1].service =
tableNode.childNodes[k].childNodes[3].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[4].firstChild != null) {
sess.aces[k - 1].application =
tableNode.childNodes[k].childNodes[4].firstChild.nodeValue;
if (JsspCore.trim(sess.aces[k - 1].application)!="") {
sess.aces[k - 1].service = sess.aces[k - 1].application;
}
}
if (tableNode.childNodes[k].childNodes[5].firstChild != null)
sess.aces[k - 1].action =
tableNode.childNodes[k].childNodes[5].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[6].firstChild != null)
sess.aces[k - 1].timerange =
tableNode.childNodes[k].childNodes[6].firstChild.
nodeValue;
if (tableNode.childNodes[k].childNodes[7].firstChild != null)
sess.aces[k - 1].log =
tableNode.childNodes[k].childNodes[7].firstChild.
nodeValue;
if (tableNode.childNodes[k].childNodes[13].firstChild != null)
sess.aces[k - 1].mirror =
tableNode.childNodes[k].childNodes[13].firstChild.
nodeValue;
if (tableNode.childNodes[k].childNodes[9].firstChild != null)
{
if(tableNode.childNodes[k].childNodes[9].firstChild.
nodeValue=='Low')
sess.aces[k - 1].queue ='low';
else
sess.aces[k - 1].queue ='high';
}
if (tableNode.childNodes[k].childNodes[10].firstChild != null)
sess.aces[k - 1].tos =
tableNode.childNodes[k].childNodes[10].firstChild.
nodeValue;
if (tableNode.childNodes[k].childNodes[11].firstChild != null)
sess.aces[k - 1].dot1p =
tableNode.childNodes[k].childNodes[11].firstChild.
nodeValue;
if (tableNode.childNodes[k].childNodes[12].firstChild != null)
sess.aces[k - 1].blist =
tableNode.childNodes[k].childNodes[12].firstChild.
nodeValue;
if (tableNode.childNodes[k].childNodes[14].firstChild != null)
sess.aces[k - 1].disscan =
tableNode.childNodes[k].childNodes[14].firstChild.
nodeValue;
if (tableNode.childNodes[k].childNodes[15].firstChild != null) {
sess.aces[k - 1].classifyMedia = tableNode.childNodes[k].childNodes[15].firstChild.nodeValue;
}
if (tableNode.childNodes[k].childNodes[16].firstChild != null) {
sess.aces[k - 1].sessiontype = tableNode.childNodes[k].childNodes[16].firstChild.nodeValue;
}
sess.aces[k - 1].ipVersion = (sess.aces[k - 1].sessiontype == 6)?"ipv6":"";
}
sess.roles = " ";
if (rightsTable != null)
{
if (rightsTable.childNodes.length > 1)
{
for (q = 1; q < rightsTable.childNodes.length; q++)
{
var roleName =
rightsTable.childNodes[q].childNodes[0].firstChild.
nodeValue;
var acls = "";
var aclCol =
rightsTable.childNodes[q].childNodes[3].firstChild;
if (aclCol != null)
{
if (aclCol.nodeValue.length != 0)
{
if (aclCol.nodeValue.
indexOf (this.sessionAcls[n].name) != -1)
sess.roles += roleName + " ";
}
}
}
}
}
if(this.bGlobal)
{
if(sess.roles!=null)
{
sess.roles = JsspCore.trim(sess.roles);
}
if ((sess.roles==null)||
(sess.roles.length == 0))
sess.roles = "Not Assigned";
}
return sess;
}
this.getAclRouteDetails = function(aclname,rightsTable)
{
var aname= WebUtil.sgmlEntityEncode(aclname);
aname= WebUtil.sgmlEntityEncodeII(aname);
var sess=new Object();
var dataNode = this.getAclDetailData(aname);
sess.name=aclname;
sess.justadded=false;
sess.aces = new Array ();
var tableNode = dataNode.childNodes[1];
if (tableNode.childNodes.length == 1)
return sess;
var action = "";
for (k = 1; k < tableNode.childNodes.length; k++)
{
sess.aces[k - 1] = new Object ();
sess.aces[k - 1].prio = "";
sess.aces[k - 1].source = "";
sess.aces[k - 1].dest = "";
sess.aces[k - 1].service = "";
sess.aces[k - 1].action = "";
sess.aces[k - 1].application = "";
if (tableNode.childNodes[k].childNodes[0].firstChild != null)
sess.aces[k - 1].prio =
tableNode.childNodes[k].childNodes[0].firstChild.
nodeValue;
if (tableNode.childNodes[k].childNodes[1].firstChild != null)
sess.aces[k - 1].source =
tableNode.childNodes[k].childNodes[1].firstChild.
nodeValue;
var src=JsspCore.trim(sess.aces[k-1].source);
if(src.indexOf(' ')==-1) {
if(WebUtil.validateIP(src, "all").length==0) sess.aces[k-1].source="host "+sess.aces[k-1].source;
}
if (tableNode.childNodes[k].childNodes[2].firstChild != null)
sess.aces[k - 1].dest =
tableNode.childNodes[k].childNodes[2].firstChild.
nodeValue;
var src=JsspCore.trim(sess.aces[k-1].dest);
if(src.indexOf(' ')==-1) {
if(WebUtil.validateIP(src, "all").length==0) sess.aces[k-1].dest="host "+sess.aces[k-1].dest;
}
if (tableNode.childNodes[k].childNodes[3].firstChild != null)
sess.aces[k - 1].service =
tableNode.childNodes[k].childNodes[3].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[4].firstChild != null) {
sess.aces[k - 1].application =
tableNode.childNodes[k].childNodes[4].firstChild.nodeValue;
if (JsspCore.trim(sess.aces[k - 1].application)!="") {
sess.aces[k - 1].service = sess.aces[k - 1].application;
}
}
if (tableNode.childNodes[k].childNodes[5].firstChild != null) {
action = "";
action = tableNode.childNodes[k].childNodes[5].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[6].firstChild != null && JsspCore.trim(tableNode.childNodes[k].childNodes[6].firstChild.nodeValue))
action += " next-hop-list "+tableNode.childNodes[k].childNodes[6].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[7].firstChild != null && JsspCore.trim(tableNode.childNodes[k].childNodes[7].firstChild.nodeValue))
action += " ipsec-map "+tableNode.childNodes[k].childNodes[7].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[8].firstChild != null && JsspCore.trim(tableNode.childNodes[k].childNodes[8].firstChild.nodeValue))
action += " tunnel "+tableNode.childNodes[k].childNodes[8].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[9].firstChild != null && JsspCore.trim(tableNode.childNodes[k].childNodes[9].firstChild.nodeValue))
action += " tunnel-group "+tableNode.childNodes[k].childNodes[9].firstChild.nodeValue;
sess.aces[k - 1].action = action;
}
if (tableNode.childNodes[k].childNodes[10].firstChild != null) {
sess.aces[k - 1].sessiontype = tableNode.childNodes[k].childNodes[10].firstChild.nodeValue;
}
}
sess.roles = " ";
if (rightsTable != null)
{
if (rightsTable.childNodes.length > 1)
{
for (q = 1; q < rightsTable.childNodes.length; q++)
{
var roleName =
rightsTable.childNodes[q].childNodes[0].firstChild.
nodeValue;
var acls = "";
var aclCol =
rightsTable.childNodes[q].childNodes[3].firstChild;
if (aclCol != null)
{
if (aclCol.nodeValue.length != 0)
{
if (aclCol.nodeValue.
indexOf (this.sessionAcls[n].name) != -1)
sess.roles += roleName + " ";
}
}
}
}
}
if(this.bGlobal)
{
if(sess.roles!=null)
{
sess.roles = JsspCore.trim(sess.roles);
}
if ((sess.roles==null)||
(sess.roles.length == 0))
sess.roles = "Not Assigned";
}
return sess;
}
this.getPolicyData = function (bGlobal, roleName, polname) {
if(polname)
polname= unescape(polname);
if (!bGlobal && (roleName == null)) {
this.sessionAcls = new Array ();
this.oldsessionAcls = new Array ();
return;
}
cmd_acl ="show acl acl-table";
var xDoc = WebUtil.execXml (WebUtil.execCommandsContextXml + "?" + cmd_acl);
var acl_dataNodes = null;
if (xDoc != null) acl_dataNodes = WebUtil.getResults (xDoc);
if (WebUtil.anyError (acl_dataNodes)) {
alert ("Error getting access list entries ...");
return;
}
var cmd =new Array();
if (this.version=="ip"){
cmd[cmd.length]="show ip access-list brief ipv4";
} else if (this.version=="ipv6") {
cmd[cmd.length]="show ip access-list brief ipv6";
} else {
cmd[cmd.length]="show ip access-list brief ipv4";
cmd[cmd.length]="show ip access-list brief ipv6";
}
var xDoc = WebUtil.execXml (WebUtil.execCommandsContextXml + "?" + cmd);
var dataNodes = null;
if (xDoc != null) dataNodes = WebUtil.getResults (xDoc);
if (WebUtil.anyError (dataNodes)) {
alert ("Error getting access list entries ...");
return;
}
var aclUsedBy=new Array();
for (var i=0; i<dataNodes.length; i++) {
var row = dataNodes[i].getElementsByTagName("r");
for (var n = 0; n < row.length; n++) {
var str = row[n].childNodes;
if (str[0].hasChildNodes() && str[3].hasChildNodes()) {
aclUsedBy[str[0].firstChild.nodeValue]=str[3].firstChild.nodeValue;
}
}
}
var row = acl_dataNodes[0].getElementsByTagName("r");
this.sessionAcls = new Array ();
for (n = 0; n < row.length; n++) {
var str = row[n].childNodes;
if (str[1].hasChildNodes() && str[1].firstChild.nodeValue=="role") {
continue;
}
var aclType=str[1].firstChild.nodeValue;
if (this.version!="all") {
if(aclType == "router"){
aclType = "route"
}
if (aclType!=this.aclLabels[this.version])
continue;
}
if(aclType == "geolocation" && !(WebUtil.isMaster('boolean') && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_CC))){
continue;
}
for(k = 0; k < dataNodes.length; k++) {
var verRow = dataNodes[k] ? dataNodes[k].getElementsByTagName("r") : "";
for (j = 0; j < verRow.length; j++) {
var datastr = verRow[j].childNodes;
var ACLinTab1 = str[5].hasChildNodes() ? WebUtil.decodeUiValue(str[5].firstChild.nodeValue) : "";
var ACLinTab2 = datastr[0].hasChildNodes() ? WebUtil.decodeUiValue(datastr[0].firstChild.nodeValue): "";
if (k==1 && datastr[1].hasChildNodes() && (datastr[1].firstChild.nodeValue != "session(6)" && datastr[1].firstChild.nodeValue != "extended(6)") && datastr[1].firstChild.nodeValue != "route(6)" && datastr[1].firstChild.nodeValue != "standard(6)") {
continue;
}
if(ACLinTab1==ACLinTab2) {
var m=this.sessionAcls.length;
this.sessionAcls[m] = new Object ();
this.sessionAcls[m].name = str[5].hasChildNodes() ?WebUtil.decodeUiValue(str[5].firstChild.nodeValue) : "";
var type = str[1].hasChildNodes() ? str[1].firstChild.nodeValue: "";
type = type == "router" ? "route" : type;
this.sessionAcls[m].type = type;
this.sessionAcls[m].rcount = str[3].hasChildNodes() ? (parseInt(str[3].firstChild.nodeValue)) : "0";
this.sessionAcls[m].roles = aclUsedBy[this.sessionAcls[m].name];
this.sessionAcls[m].newAcl=false;
this.sessionAcls[m].id= m;
break;
}
}
}
}
}
this.getSessionObjects = function(polname, ptype)
{
polname = WebUtil.decodeUiValue(polname);
var enn = unescape(polname);
enn=WebUtil.sgmlEntityEncodeII(enn);
enn=enn.replace(/\&quot;/g,'"').replace(/\"/g,'"')/*.replace(/\$/g,'&#36;')*/;
var saclObj=null;
var scmds = new Array();
var vers=(ptype=="v6-sess")?"ipv6":"ip";
scmds[scmds.length] = "show " + vers + " access-list \"" + enn + "\"";
var policyDetails = WebUtil.execXml (WebUtil.execCommandsContextXml + "?"+ scmds[0]);
var allDataNodes = policyDetails.getElementsByTagName("re");
if (allDataNodes!=null) {
var polDetails = null;
if (policyDetails != null)
polDetails = allDataNodes[0];
if (WebUtil.isError (polDetails))
{
alert ("Error getting access-list information "+WebUtil.isError (polDetails));
}
saclObj=this.getAclDetailsFromDoc(polDetails,polname,  ptype, this.rightsTable);
if (saclObj)
saclObj.newAcl=false;
}
return saclObj;
}
this.onChangePolicyVersion = function (ver)
{
this.version=ver;
this.getPolicyData (this.bGlobal, this.roleName);
var tableHTML = this.getPoliciesHTML ();
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
var vm = document.getElementById("pol-all");
vm.style.backgroundColor='#ddd';
var vm = document.getElementById("pol-ip");
vm.style.backgroundColor='#ddd';
var vm = document.getElementById("pol-ipv6");
vm.style.backgroundColor='#ddd';
if (ver==null) ver="all";
var vm = document.getElementById("pol-"+ver);
vm.style.backgroundColor='#eee';
}
this.getPoliciesHTML = function ()
{
if(!this.bGlobal)
return this.getPoliciesHTML2();
var heading='h2';
var tableHTML = "";
tableHTML = "<"+heading+" class='sectiontitle' align='left'><em>Security > Access Control > </em> Firewall Policies</"+heading+">";
tableHTML += ConfigSwitchHeader.getAccessControlsHeaderHTML("po");
tableHTML += "<div id='tabcontentscontainer' class='genericcontainer'>";
this.sorter.bCheck = false;
var subar = this.sessionAcls.slice(this.start, this.start+this.pageSize);
var titlebar = pMenuBar.show(this.version);
if (PolicyConfig.version == "reputation") {
tableHTML += IpReputationConfig.getReputationHTML(titlebar);
} else {
var s = WebUtil.genResultTable(this.sorter, subar, titlebar, "pol-search-result-table", this.sorter.listener,
this.start, this.pageSizes, this.pageSize, subar.length, this.sessionAcls.length);
tableHTML += s;
if(PolicyConfig.version == "eth" || PolicyConfig.version == "mac" || PolicyConfig.version == "standard" || PolicyConfig.version == "extended" || PolicyConfig.version == "route") {
tableHTML += "<table><tr><td colspan='4' align='left'><input type='button' value=' Add ' class='button' onClick=\"location='/screens/switch/config_sec_pol.html?mode=new&start="+this.start+"&page="+this.pageSize+"&version="+JsspCore.sgmlEntityEncode(this.version)+"'\"";
} else {
var localAtt = WebUtil.isMaster();
tableHTML += "<table><tr><td colspan='4' align='left'><input type='button' value=' Add '  "+localAtt+" class='button' onClick=\"location='/screens/switch/config_sec_pol.html?mode=new&start="+this.start+"&page="+this.pageSize+"&version="+JsspCore.sgmlEntityEncode(this.version)+"'\"";
}
if (PolicyConfig.version == "geolocation") {
tableHTML +=  ' disabled ';
} else {
tableHTML +=  ' enabled ';
}
tableHTML += "></td></tr></table>";
}
tableHTML += "<div id='add'></div>";
return tableHTML;
}
this.gotoPage = function(start) {
if (start < 0 || !isFinite(start)) {
start = this.start;
if (start < 0 || !isFinite(start))
start = 0;
}
this.start = start;
var t = document.getElementById("pol-search-result-table");
JsxwTableHelper.init(t);
var pageSize = parseInt(t._o_iget("page-size"));
if (!isFinite(pageSize)) pageSize = 10;
if(pageSize != this.pageSize) {
this.pageSize = pageSize;
this.start = 0;
document.getElementsByName(".input.page-size")[0].value = pageSize;
window.location.href= ArciHelper.buildFullUrl(window.location.hostname, "/screens/switch/config_sec_pol.html?start="+this.start+"&page="+this.pageSize);
return;
}
this.start = Math.floor(this.start / this.pageSize) * this.pageSize;
var div= document.getElementById("displayArea");
div.innerHTML = this.getPoliciesHTML();
WebUtil.show("displayArea", true);
return true;
}
this.getPageSize = function() {
return this.pageSize;
}
this.getPoliciesHTML2 = function () {
ArciNavList.setActive('AccControl');
var heading='h2';
if(!this.bGlobal)
heading='h3';
var tableHTML = "";
if(!this.bGlobal){
tableHTML+="<div xclass='containerheader'><ul id= 'tablist'><li id='header-ro'><a class = 'active' id ='firewall' href ='#' onclick=\"document.getElementById('bandwidthcontractDiv').style.display = 'none';document.getElementById('ptable').style.display = '';document.getElementById('firewall').className = 'active';document.getElementById('bw').className = 'last';\">Firewall Policies</a></li><li id='header-ro'><a href ='#' id ='bw' class = 'last' onclick=\"document.getElementById('ptable').style.display = 'none';document.getElementById('bandwidthcontractDiv').style.display = '';document.getElementById('bw').className = 'active last';document.getElementById('firewall').className = '';\">Bandwidth Contracts</a></li></ul></div>";
}
else
tableHTML = "<"+heading+" class='sectiontitle' align='left'><em>Security > Access Control > </em> Firewall Policies</"+heading+">";
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip' id='ptable'><tbody><tr DontDrag='true' DontDrop='true'>";
tableHTML += "<th>Name</th><th>Rule Count</th>";
if (this.bGlobal)
tableHTML += "<th>Policy Usage</th>";
else
tableHTML += "<th>Location</th></tr>";
var rowOdd = true;
var isfirewallLicensed = WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW);
var sortedSessionAcls = this.sortArrayByPrio(this.sessionAcls);
for (n = 0; n < sortedSessionAcls.length; n++)
{
if (sortedSessionAcls[n] == null)
continue;
var acelength=0;
for(k=0;k<sortedSessionAcls[n].aces.length;k++) {
if(sortedSessionAcls[n].aces[k]!=null) {
if((sortedSessionAcls[n].type == "eth" || sortedSessionAcls[n].type == "mac" || sortedSessionAcls[n].type == "session" || sortedSessionAcls[n].type == "route" || sortedSessionAcls[n].type == "geolocation") && !sortedSessionAcls[n].aces[k].deleted)
acelength++;
}
}
var rowClass = rowOdd ? 'darkrow' : 'lightrow';
rowOdd = !rowOdd;
if(sortedSessionAcls[n].type == "route") {
tableHTML +=
"<tr id='r"+n+"' DontDrag='DontDrag'><td id='r"+n+"c0'><a href='javascript:void(PolicyConfig.addEditPolicykickoff(\"" +
WebUtil.decodeUiValue(sortedSessionAcls[n].name) + "\",\""+escape(sortedSessionAcls[n].type)+"\",false))'>" +
WebUtil.decodeUiValue(sortedSessionAcls[n].name) + "</a>"+
"</td>";
}else{
tableHTML +=
"<tr id='r"+n+"' title='Drag Row to change priority' OnClick=\"javascript:void(PolicyConfig.selectRow(this))\"><td id='r"+n+"c0'><a href='javascript:void(PolicyConfig.addEditPolicykickoff(\"" +
WebUtil.decodeUiValue(sortedSessionAcls[n].name)+ "\",\""+escape(sortedSessionAcls[n].type)+"\",false))'>" +
WebUtil.decodeUiValue(sortedSessionAcls[n].name) + "</a>"+
"</td>";
}
tableHTML += "<td id='r"+n+"c1'>" + acelength + "</td>";
if (this.bGlobal)
tableHTML += "<td id='r"+n+"c2'>" + sortedSessionAcls[n].roles + "</td>";
else if (sortedSessionAcls[n].location!=null)
tableHTML+="<td id='r"+n+"c2'>"+sortedSessionAcls[n].location+"</td>";
else
tableHTML+="<td id='r"+n+"c2'>&nbsp;</td>";
tableHTML+="</tr>";
}
if (isfirewallLicensed && WmsPermissions.canRW("Configuration")) {
if(this.bGlobal)
{
tableHTML +=
"<tr DontDrag='true' DontDrop='true' class='datatableplaintr'><td colspan='4' align='left'><input type='button' value=' Add '  "+WebUtil.isMaster()+" class='button' onClick=\"location='/screens/switch/config_sec_pol.html?mode=new&start="+this.start+"&page="+JsspCore.sgmlEntityEncode(this.pageSize)+"'\""
+ SwitchMainTree.shouldEnable () + "> <input class='button' type='button' value='Delete' disabled='disabled' id='deleteFirewallPolicy' /></td></tr>";
}
else {
tableHTML +=
"<tr DontDrag='true' DontDrop='true' class='datatableplaintr'><td colspan='4' align='left'><input type='button' value=' Add '  "+WebUtil.isMaster()+" class='button' onClick='PolicyConfig.choosePolicy(null)'"
+ SwitchMainTree.shouldEnable () + "> &nbsp; <input type='button' id='upbtn' class='button' value='&#9650' disabled='disabled'  "+WebUtil.isMaster()+"\> &nbsp; <input type='button' id='downbtn' class='button' value='&#9660' disabled='disabled' "+WebUtil.isMaster()+"\> &nbsp; <input class='button' type='button' value='Delete' disabled='disabled' "+WebUtil.isMaster()+" id='deleteFirewallPolicy' /></td></tr>";
}
}
var newApphtml = this.addNewAppBWHTML('_exld');
tableHTML += "</tbody></table><div id='bandwidthcontractDiv' style ='display:none;' onclick = \"PolicyConfig.hideDiv(event,this)\" onfocus=\"PolicyConfig.hideDiv(event,this)\">";
tableHTML +="<div class='containerheader' align='left'><h3>Exceptions</h3></div><div class='datatable zebrastrip'><table class='datatable zebrastrip' id = 'excludelist'><tbody><th>Name</th><th>Type</th><tr class='datatableplaintr'><td align='left' colspan='4'><input class='button' type='button' enabled='' onclick='PolicyConfig.addException()' value=' Add '>&nbsp;&nbsp;<input id='deleteException' class='button' type='button' disabled='disabled' value='Delete' onclick='PolicyConfig.deleteException()'></td></tr></tbody></table></div>";
tableHTML+="<div id = 'newExcludeListDiv' style = 'display:none;position:relative' ><input class='radiocheckbox' style = 'position:relative;top:3px' type='radio' name='app' id='application' onclick='PolicyConfig.OnExceptionTypeChange()' checked><label >Application</label>&nbsp;";
tableHTML+="<input class='radiocheckbox' style = 'position:relative;top:3px' type='radio' name='app' id='applicationcategory' onclick='PolicyConfig.OnExceptionTypeChange()'><label>Application category</label><br><div style = 'display:inline'><br><div id = 'appDiv' xstyle = 'float:left'>Name&nbsp;<select  onchange='PolicyConfig.showaddNewAppBWHTML(this, \"_exld\");' id = 'appName'></select></div><div id = 'appCatDiv' style = 'display:none'>Name&nbsp;<select id = 'appCatName' onchange = \"PolicyConfig.resetDetails('appCatName')\"></select><a href='#' xonmouseout = \"document.getElementById('ex_detailsDiv').style.display = 'none';\" onmouseover = \"PolicyConfig.showDetails('appCatName','ex_detailsDiv')\" onclick =\"PolicyConfig.showDetails('appCatName','ex_detailsDiv')\">Details</a><select multiple  id ='ex_detailsDiv' style='display:none; xwidth: 290px; position: absolute; z-index:2;xleft: 21px; xtop: 283px;background-color: #D2DAE3;border-color: #D5D5D5;border-style: solid;border-width: 1px;box-shadow: 5px 5px 5px #888888;' onmouseover = \"PolicyConfig.showDetails('appCatName','ex_detailsDiv')\" onblur = \"document.getElementById('ex_detailsDiv').style.display = 'none';\"></select></div></div>"+ newApphtml +"<div align='right'><input class='button' type='button' enabled='' onclick='PolicyConfig.newException()' value=' Done '>&nbsp;&nbsp;<input id='' class='button' type='button'  value='Cancel' onclick='PolicyConfig.cancelException()'></div></div><br>"
tableHTML +="<div class='containerheader' align='left'><h3>Application/Web Category Bandwidth Contracts</h3></div><div class='datatable zebrastrip'><table class='datatable zebrastrip' id ='appBWList'><tbody><tr><th>Name</th><th>Type</th><th>Upstream</th><th>Downstream</th></tr><tr><td></td></tr><tr class='datatableplaintr'><td align='left' colspan='4'><input class='button' type='button' enabled='' onclick='PolicyConfig.addAppBw()' value=' Add '>&nbsp;&nbsp;<input class='button' type='button' enabled='' onclick='PolicyConfig.editAppBw()' value=' Edit ' disabled='disabled' id = 'editAppBw'>&nbsp;&nbsp;<input id='deleteAppBw' class='button' type='button' disabled='disabled' value='Delete' onclick='PolicyConfig.deleteAppBw()'></td></tr></tbody></table></div>"
tableHTML+="<div id = 'newAppBWDiv' style = 'display:none;position:relative'><input class='radiocheckbox' style = 'position:relative;top:3px' type='radio' name='bwapp' id='bwapplication' onclick='PolicyConfig.OnAppBWTypeChange()' checked><label >Application</label>&nbsp;";
var newApphtml = this.addNewAppBWHTML("");
tableHTML+="<input class='radiocheckbox' style = 'position:relative;top:3px' type='radio' name='bwapp' id='bwapplicationcategory' onclick='PolicyConfig.OnAppBWTypeChange()'><label>Application category</label><input class='radiocheckbox' style = 'position:relative;top:3px' type='radio' name='bwapp' id='bwwebcategory' onclick='PolicyConfig.OnAppBWTypeChange()'><label>Web category </label><input class='radiocheckbox' style = 'position:relative;top:3px' type='radio' name='bwapp' id='bwwebreputation' onclick='PolicyConfig.OnAppBWTypeChange()'><label>Web reputation </label><br>";
tableHTML+="<table><tbody><tr><td class='labelcell' style ='padding:1px'>Name&nbsp;</td><td><div id = 'bwappDiv'><select onchange='PolicyConfig.showaddNewAppBWHTML(this,\"\");' id = 'bwappName'></select></div><div id = 'bwappCatDiv' style = 'display:none'><select id = 'bwappCatName' onchange = \"PolicyConfig.resetDetails('bwappCatName')\"></select><a href='#' xonmouseout = \"document.getElementById('bw_detailsDiv').style.display = 'none';\" onmouseover = \"PolicyConfig.showDetails('bwappCatName','bw_detailsDiv')\" onclick =\"PolicyConfig.showDetails('bwappCatName','bw_detailsDiv')\">Details</a><select multiple  id ='bw_detailsDiv' style='display:none; xwidth: 290px; position: absolute; z-index:2;xleft: 21px; xtop: 283px;background-color: #D2DAE3;border-color: #D5D5D5;border-style: solid;border-width: 1px;box-shadow: 5px 5px 5px #888888;' onmouseover = \"PolicyConfig.showDetails('bwappCatName','bw_detailsDiv')\" onblur = \"document.getElementById('bw_detailsDiv').style.display = 'none';\"></select></div><div id = 'bwwebContDiv' style = 'display:none'><select id = 'bwwebContName'></select></div><div id = 'bwwebReptDiv' style = 'display:none'><select id = 'bwwebReptName'></select></div>"+ newApphtml +"</td></tr><tr><td class='labelcell' style ='padding:1px'>Upstream </td><td><select name='Appupbwlist'  "+WebUtil.isMaster()+" OnChange='BwContract.OnSelectBWContract(\"Appupbwlist\",\"newappcontractup\",\"up\")'></select> <div id='newappcontractup'></div></td></tr><tr><td class='labelcell' style ='padding:1px'>Downstream</td><td><select name='Appdnbwlist'  "+WebUtil.isMaster()+"  OnChange='BwContract.OnSelectBWContract(\"Appdnbwlist\",\"newappcontractdw\",\"down\")''></select><div id='newappcontractdw'></div></td></tr></tbody></table><div align='right'><input class='button' type='button' enabled='' onclick=\"PolicyConfig.newAppBW()\" value=' Done '>&nbsp;&nbsp;<input id='' class='button' type='button'  value='Cancel' onclick='PolicyConfig.cancelAppBW()'></div></div><br>"
tableHTML +="<div class='containerheader' align='left'><h3>Total Bandwidth Contracts</h3></div><table><tbody>"
tableHTML += "<tr id='bandwidth-contract'><td class='labelcell'>Upstream</td>";
tableHTML += "<td><select name='upbwlist'  "+WebUtil.isMaster()+" OnChange='BwContract.onSelect(\"up\")'></select> <select name='uppermode' "+WebUtil.isMaster()+" ><option value='per-role'>Per Role</option><option value='per-user'>Per User</option><option value='per-apgroup'>Per AP Group</option></select><div id='newcontractup'></div></td></tr>";
tableHTML += "<tr id='bandwidth-contract'><td class='labelcell'>Downstream</td>";
tableHTML += "<td><select name='dnbwlist'  "+WebUtil.isMaster()+" OnChange='BwContract.onSelect(\"dn\")'></select> <select name='dnpermode' "+WebUtil.isMaster()+" ><option value='per-role'>Per Role</option><option value='per-user'>Per User</option><option value='per-apgroup'>Per AP Group</option></select><div id='newcontractdn'></div></td></tr></tbody></table>";
tableHTML +="<br><br><div><i>Note: Application/Web category bandwidth contract will not be applied to unsupported platform</i></div></div>";
if(this.bGlobal)
tableHTML += "<div id='add'></div>";
else
tableHTML += "<div id='choosepol'></div>";
return tableHTML;
}
this.showaddNewAppBWHTML = function(elt,str) {
var selectedVlaue = elt.options[elt.selectedIndex].value;
document.getElementsByName ("bwnewappName"+str)[0].value = "";
document.getElementsByName ("bwAppCatNameNew"+str).selectedIndex = 0;
document.getElementsByName ("httpsurlhost"+str)[0].value = "";
if(selectedVlaue == "Add new Application...") {
document.getElementById("bwaddnewapp"+str).style.display = "block";
if(str == "_exld") {
this.addNewAppBWFlag_exld = true;
} else {
this.addNewAppBWFlag = true;
}
} else {
document.getElementById("bwaddnewapp"+str).style.display = "none";
if(str == "_exld") {
this.addNewAppBWFlag_exld = false;
} else {
this.addNewAppBWFlag = false;
}
}
}
this.addNewAppBWHTML = function(str){
var ext = "";
if(str == "_exld" || str == "") {
ext = "bw"
}
var newHTML = '<div id="'+ext+'addnewapp'+str+'" style="display: none;"><div class="containerheader"><h3>New Application Category</h3></div>'+
'<table class="datatable"> <tbody><tr> <td class="labelcell">Application Name</td><td><input id="'+ext+'newappName'+str+'" name="'+ext+'newappName'+str+'" maxlength="128" type="text"></td></tr>'+
'<tr><td class="labelcell">Application Category</td><td><select id="'+ext+'AppCatNameNew'+str+'" name="'+ext+'AppCatNameNew'+str+'"></select></td></tr><tr><td class="labelcell">HTTP/S URI Host</td><td><input type="text" id="httpsurlhost'+str+'" name="httpsurlhost'+str+'"></select></td></tr>';
if(ext != "bw") {
newHTML +='<tr class="darkrow"><td colspan="2"><input type="button" class="button" value="Cancel" onclick="PolicyConfig.onCancelNewDestination()"> <input type="button" class="button" value="Add" onclick="PolicyConfig.onAddNewApplication()"></td></tr>';
}
newHTML +='</tbody></table>'+
'</div>';
return newHTML;
}
this.editAppBw = function(){
this.isNew = false;
var table = document.getElementById("appBWList");
var rowNo = bwapplastSelectedRow.rowIndex;
var name = table.rows[rowNo].childNodes[0].firstChild.nodeValue;
var type = table.rows[rowNo].childNodes[1].firstChild.nodeValue;
var upstreamvalue = (table.rows[rowNo].childNodes[2].firstChild != null)?table.rows[rowNo].childNodes[2].firstChild.nodeValue:"";
var downstreamvalue = (table.rows[rowNo].childNodes[3].firstChild)?table.rows[rowNo].childNodes[3].firstChild.nodeValue:"";
document.getElementById('newAppBWDiv').style.display = '';
if(type == "app"){
document.getElementById('bwapplication').checked = true;
this.OnAppBWTypeChange();
document.getElementById('bwappName').style.display = "";
for(var i = 0;i<PolicyConfig.dpiAcls.length;i++) {
var newAppCLIArr = PolicyConfig.dpiAcls[i].split(" ");
if(newAppCLIArr[2] == name) {
this.addNewAppBWFlag = true;
break;
}
}
if(this.addNewAppBWFlag) {
document.getElementById("bwaddnewapp").style.display = "block";
document.getElementById('bwnewappName').value = name;
document.getElementById('bwAppCatNameNew').value = newAppCLIArr[4];
document.getElementById('httpsurlhost').value = newAppCLIArr[5];
document.getElementById('bwappName').disabled =  false;
document.getElementById('bwappName').selectedIndex = 0;
} else {
document.getElementById('bwappName').value = name;
}
document.getElementById('bwappName').disabled =  true;
} else if (type == "web-cc-category"){
document.getElementById('bwwebcategory').checked = true;
this.OnAppBWTypeChange();
document.getElementById('bwwebContName').style.display = "";
document.getElementById('bwwebContName').value = name;
document.getElementById('bwwebContName').disabled =  true;
} else if (type == "web-cc-reputation"){
document.getElementById('bwwebreputation').checked = true;
this.OnAppBWTypeChange();
document.getElementById('bwwebReptName').style.display = "";
document.getElementById('bwwebReptName').value = name;
document.getElementById('bwwebReptName').disabled =  true;
} else{
document.getElementById('bwapplicationcategory').checked = true;
this.OnAppBWTypeChange();
document.getElementById('bwappCatName').style.display = "";
document.getElementById('bwappCatName').value = name;
document.getElementById('bwappCatName').disabled =  true;
}
document.getElementById('bwapplication').disabled =  true;
document.getElementById('bwapplicationcategory').disabled =  true;
document.getElementById('bwwebcategory').disabled = true;
document.getElementById('bwwebreputation').disabled = true;
var downSelect = document.getElementsByName('Appdnbwlist')[0];
var upSelect = document.getElementsByName('Appupbwlist')[0];
if(downstreamvalue != ""){
for(var i=0;i<downSelect.options.length;i++){
if(downSelect.options[i].value.match(new RegExp("(.*) ((.*))")))
if(RegExp.$1 == downstreamvalue){
downSelect.value = downSelect.options[i].value;
break;
}
}
}
else
downSelect.value = "Not Enforced";
if(upstreamvalue != ""){
for(var j=0;j<upSelect.options.length;j++){
if(upSelect.options[j].value.match(new RegExp("(.*) ((.*))")))
if(RegExp.$1 == upstreamvalue){
upSelect.value = upSelect.options[j].value;
break;
}
}
}
else
upSelect.value = "Not Enforced";
}
this.hideDiv = function(event){
event = event || window.event;
var target = event.target || event.srcElement;
var ex_detailsDiv = document.getElementById('ex_detailsDiv');
var bw_detailsDiv = document.getElementById('bw_detailsDiv');
if(ex_detailsDiv.style.display != 'none' && target!= 'ex_detailsDiv')
ex_detailsDiv.style.display = 'none';
if(bw_detailsDiv.style.display != 'none' && target!= 'bw_detailsDiv')
bw_detailsDiv.style.display = 'none';
}
this.resetDetails = function(catSelect){
this.appDetails = [];
if(catSelect == 'appCatName' && document.getElementById("ex_detailsDiv").style.display == 'inline'){
this.showDetails('appCatName','ex_detailsDiv');
}
}
this.showDetails = function(select,detailsSelect){
document.getElementById(detailsSelect).style.display = 'inline';
if(this.appDetails.length == 0){
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show dpi application category '"+document.getElementById(select).value+"'");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (!WebUtil.isError (dataNode))
{
this.appDetails = new Array();
var count = 0;
if (dataNode != null)
{
var divHTML = "";
var app
var detailsSelect = document.getElementById(detailsSelect);
detailsSelect.options.length = 0;
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++)
{
app=tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
this.appDetails[count++] = app;
detailsSelect.options[detailsSelect.options.length] = new Option(app,app);
}
}
}
}
else{
var detailsSelect = document.getElementById(detailsSelect);
detailsSelect.options.length = 0;
var app;
for (n = 0; n < this.appDetails.length; n++)
{
app = this.appDetails[n];
detailsSelect.options[detailsSelect.options.length] = new Option(app,app);
}
}
}
this.newAppBW = function(){
if(document.getElementById('bwapplication').checked){
var id = this.addNewAppBWFlag ? "bwnewappName" : "bwappName";
var appName = document.getElementById(id).value;
if(this.addNewAppBWFlag) {
if(this.validateNewAppName(appName, "Application Name")) {
return;
}
var hostValue = document.getElementsByName("httpsurlhost")[0].value;
if(this.validateNewAppName(hostValue, "HTTP/S URI Host")) {
return;
}
}
var typevalue = "app";
} else if(document.getElementById('bwwebcategory').checked){
var appName = document.getElementById('bwwebContName').value;
var typevalue = "web-cc-category";
} else if(document.getElementById('bwwebreputation').checked){
var appName = document.getElementById('bwwebReptName').value;
var typevalue = "web-cc-reputation";
}
else{
var appName = document.getElementById('bwappCatName').value;
var typevalue = "appcategory";
}
var upstreamvalue = document.getElementsByName('Appupbwlist')[0].value;
var downstreamvalue = document.getElementsByName('Appdnbwlist')[0].value;
if(upstreamvalue == "Not Enforced" || upstreamvalue == "")
upstreamvalue= "";
else if(upstreamvalue.match(new RegExp("(.*) ((.*))")))
upstreamvalue = RegExp.$1;
if(downstreamvalue == "Not Enforced" || downstreamvalue == "")
downstreamvalue= "";
else if(downstreamvalue.match(new RegExp("(.*) ((.*))")))
downstreamvalue = RegExp.$1;
if(upstreamvalue == "" && downstreamvalue == ""){
alert("Please provide BW_contract for upstream or downstream");
return;
}
if(this.checkDupNewApp(appName)){
alert("App "+appName+" already added");
return;
}
var table = document.getElementById("appBWList");
if(!this.isNew)
{
var rowNo = bwapplastSelectedRow.rowIndex;
var newAppName = table.childNodes[0].childNodes[rowNo].childNodes[0].innerText;
this.deleteNewApp(newAppName);
table.deleteRow(rowNo);
}
if(document.getElementById('ex_'+appName) == null && document.getElementById('bw_'+appName) == null){
var table = document.getElementById("appBWList");
var rowcount = table.rows.length;
var newRow = table.insertRow(rowcount-1);
newRow.id = 'bw_'+appName;
newRow.onclick = function(){PolicyConfig.bwapprowSelected(this);};
var app = newRow.insertCell(0);
app.innerHTML = appName;
var type = newRow.insertCell(1);
type.innerHTML = typevalue;
var upstream = newRow.insertCell(2);
upstream.innerHTML = upstreamvalue;
var downstream = newRow.insertCell(3);
downstream.innerHTML = downstreamvalue;
document.getElementById('newAppBWDiv').style.display = 'none';
document.getElementById("deleteAppBw").disabled = true;
document.getElementById("editAppBw").disabled = true;
}
else if(document.getElementById('ex_'+appName) != null){
alert("App "+appName+" is already exists in exclude list");
return;
}
else if(document.getElementById('bw_'+appName) != null){
alert("App "+appName+" is already exists in app-based BW list");
return;
}
if(PolicyConfig.addNewAppBWFlag) {
var newAppValue = document.getElementsByName ("bwnewappName")[0].value;
var cappCatValue = document.getElementsByName ("bwAppCatNameNew")[0].value;
var httpsurlhostValue = document.getElementsByName ("httpsurlhost")[0].value;
PolicyConfig.dpiAcls[PolicyConfig.dpiAcls.length] = "dpi custom-app "+ newAppValue +" appcategory "+ cappCatValue +" "+ httpsurlhostValue;
}
}
this.deleteAppBw =  function(){
var index = bwapplastSelectedRow.rowIndex;
var newAppName = document.getElementById("appBWList").childNodes[0].childNodes[index].childNodes[0].innerText;
document.getElementById("appBWList").deleteRow(index);
document.getElementById('newAppBWDiv').style.display = 'none';
document.getElementById("deleteAppBw").disabled = true;
document.getElementById("editAppBw").disabled = true;
this.deleteNewApp(newAppName);
}
this.bwapprowSelected = function(selectedRow){
selectedRow.className = "selectedtr";
bwapplastSelectedRow.className = "";
bwapplastSelectedRow = selectedRow;
document.getElementById("deleteAppBw").disabled = false;
document.getElementById("editAppBw").disabled = false;
}
this.newException = function(){
var type = "";
if(document.getElementById('application').checked){
var id = this.addNewAppBWFlag_exld ? "bwnewappName_exld" : "appName"
var appName = document.getElementById(id).value;
if(this.addNewAppBWFlag_exld) {
if(this.validateNewAppName(appName, "Application Name")) {
return ;
}
var hostValue = document.getElementsByName("httpsurlhost_exld")[0].value;
if(this.validateNewAppName(hostValue, "HTTP/S URI Host")) {
return;
}
}
type = "app";
}
else{
var appName = document.getElementById('appCatName').value;
type = "appcategory";
}
if(document.getElementById('ex_'+appName) == null && document.getElementById('bw_'+appName) == null){
var table = document.getElementById("excludelist");
var rowcount = table.rows.length;
if(rowcount -1 <32){
var newRow = table.insertRow(rowcount-1);
newRow.id = 'ex_'+appName;
newRow.onclick = function(){PolicyConfig.excluderowSelected(this);};
var oCell = newRow.insertCell(0);
oCell.innerHTML = appName;
var oCell1 = newRow.insertCell(1);
oCell1.innerHTML = type;
document.getElementById('newExcludeListDiv').style.display = 'none';
document.getElementById('bwaddnewapp_exld').style.display = 'none';
document.getElementById("deleteException").disabled = true;
}
else{
alert('Maximum No. of Apps (or App Categories) that can have a bandwidth contract in a role is 32');
return;
}
}
else if(document.getElementById('ex_'+appName) != null){
alert("App "+appName+" is already exists in exception list");
return;
}
else if(document.getElementById('bw_'+appName) != null){
alert("App "+appName+" is already exists in Application Bandwidth Contract list");
return;
}
if(this.checkDupNewApp(appName)){
alert("App "+appName+" already added");
return;
}
if(PolicyConfig.addNewAppBWFlag_exld) {
var newAppValue = document.getElementsByName ("bwnewappName_exld")[0].value;
var cappCatValue = document.getElementsByName ("bwAppCatNameNew_exld")[0].value;
var httpsurlhostValue = document.getElementsByName ("httpsurlhost_exld")[0].value;
PolicyConfig.dpiAcls[PolicyConfig.dpiAcls.length] = "dpi custom-app "+ newAppValue +" appcategory "+ cappCatValue +" "+ httpsurlhostValue;
}
}
this.excluderowSelected = function(selectedRow){
selectedRow.className = "selectedtr";
excludelastSelectedRow.className = "";
excludelastSelectedRow = selectedRow;
document.getElementById("deleteException").disabled = false;
}
this.deleteException = function(){
var index = excludelastSelectedRow.rowIndex;
var newAppName = document.getElementById("excludelist").childNodes[0].childNodes[index].childNodes[0].innerText;
this.deleteNewApp(newAppName);
document.getElementById("excludelist").deleteRow(excludelastSelectedRow.rowIndex);
document.getElementById("deleteException").disabled = true;
}
this.deleteNewApp = function( newApp ) {
for(var i = 0;i<PolicyConfig.dpiAcls.length;i++) {
var newAppCLIArr = PolicyConfig.dpiAcls[i].split(" ");
if(newAppCLIArr[2] == newApp) {
PolicyConfig.dpiAcls.splice(i,1);
break;
}
}
}
this.checkDupNewApp = function(newApp) {
for(var i = 0;i<PolicyConfig.dpiAcls.length;i++) {
var newAppCLIArr = PolicyConfig.dpiAcls[i].split(" ");
if(newAppCLIArr[2] == newApp) {
return true;
break;
}
}
return false;
}
this.fillApps=function(appName,bwappName){
var appNameSelect = document.getElementById(appName);
var bwappNameSelect = document.getElementById(bwappName);
var cliArr = ["show dpi application all","show dpi application custom-app all"];
var apps = new Array ();
for(var i=0;i<cliArr.length;i++) {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +"?"+cliArr[i]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
alert ("Error getting applicatons");
}
if (dataNode != null) {
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++) {
if(tableNode.childNodes[n].childNodes[0] != undefined){
var app=tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
apps[apps.length] = app;
}
}
}
}
apps.sort();
for(var k = 0; k < apps.length; k++){
appNameSelect.options[appNameSelect.options.length] = new Option(apps[k],apps[k]);
bwappNameSelect.options[bwappNameSelect.options.length] = new Option(apps[k],apps[k]);
}
}
this.fillAppCategories = function(appCatName,bwappCatName,bwAppCatNameNew,bwAppCatNameNew_exld){
var appCatNameSelect = document.getElementById(appCatName);
var bwappCatNameSelect = document.getElementById(bwappCatName);
var bwAppCatNameNewSelect = document.getElementById(bwAppCatNameNew);
var bwAppCatNameNew_exldSelect = document.getElementById(bwAppCatNameNew_exld);
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show dpi application category all");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting applicaton categories");
}
var appcategories = new Array ();
if (dataNode != null)
{
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++)
{
var appcategory=tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
appcategories[appcategories.length] = appcategory;
appCatNameSelect.options[appCatNameSelect.options.length] = new Option(appcategory,appcategory);
bwappCatNameSelect.options[bwappCatNameSelect.options.length] =  new Option(appcategory,appcategory);;
bwAppCatNameNewSelect.options[bwAppCatNameNewSelect.options.length] =  new Option(appcategory,appcategory);;
bwAppCatNameNew_exldSelect.options[bwAppCatNameNew_exldSelect.options.length] =  new Option(appcategory,appcategory);;
}
}
}
this.fillWebCategories = function(bwwebContName){
var bwwebContNameSelect = document.getElementById(bwwebContName);
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show web-cc categories");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting web-cc categories");
}
var webcategories = new Array ();
if (dataNode != null)
{
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++)
{
var webcategory=tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
webcategories[webcategories.length] = webcategory;
bwwebContNameSelect.options[bwwebContNameSelect.options.length] = new Option(webcategory,webcategory);
}
}
}
this.fillWebReputation = function(bwwebReptName){
var bwwebReptNameSelect = document.getElementById(bwwebReptName);
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show web-cc reputation");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting web reputation");
}
var webreputation = new Array ();
if (dataNode != null)
{
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++)
{
var webrept=tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
webreputation[webreputation.length] = webrept;
bwwebReptNameSelect.options[bwwebReptNameSelect.options.length] = new Option(webrept,webrept);
}
}
}
this.OnExceptionTypeChange =function(){
this.resetExldAddNewApp();
if(document.getElementById('applicationcategory').checked)
{
document.getElementById("appCatDiv").style.display = '';
document.getElementById("appDiv").style.display = 'none';
}
else
{
document.getElementById("appCatDiv").style.display = 'none';
document.getElementById("appDiv").style.display = '';
}
}
this.resetExldAddNewApp = function(str) {
this.addNewAppBWFlag_exld = false;
document.getElementById('bwaddnewapp_exld').style.display = 'none';
document.getElementById('bwnewappName_exld').value= "";
document.getElementById('bwAppCatNameNew_exld').selectedIndex = 0;
document.getElementById('httpsurlhost_exld').value= "";
}
this.addException = function(){
this.resetExldAddNewApp();
document.getElementById('newExcludeListDiv').style.display = '';
}
this.cancelException = function(){
this.resetExldAddNewApp();
document.getElementById('newExcludeListDiv').style.display = 'none';
}
this.OnAppBWTypeChange =function(){
if(document.getElementById('bwapplicationcategory').checked)
{
document.getElementById("bwappCatDiv").style.display = '';
document.getElementById("bwappDiv").style.display = 'none';
document.getElementById("bwwebContDiv").style.display = 'none';
document.getElementById("bwwebReptDiv").style.display = 'none';
if(this.isNew == false)
document.getElementById('bwappCatName').disabled =  true;
else{
document.getElementById('bwappCatName').disabled =  false;
document.getElementById('bwappCatName').value = "Antivirus";
}
} else if(document.getElementById('bwwebcategory').checked){
document.getElementById("bwappCatDiv").style.display = 'none';
document.getElementById("bwappDiv").style.display = 'none';
document.getElementById("bwwebContDiv").style.display = '';
document.getElementById("bwwebReptDiv").style.display = 'none';
} else if(document.getElementById('bwwebreputation').checked) {
document.getElementById("bwappCatDiv").style.display = 'none';
document.getElementById("bwappDiv").style.display = 'none';
document.getElementById("bwwebContDiv").style.display = 'none';
document.getElementById("bwwebReptDiv").style.display = '';
}
else
{
document.getElementById("bwappCatDiv").style.display = 'none';
document.getElementById("bwappDiv").style.display = '';
document.getElementById("bwwebContDiv").style.display = 'none';
document.getElementById("bwwebReptDiv").style.display = 'none';
if(this.isNew == false)
document.getElementById('bwappName').disabled =  true;
else{
document.getElementById('bwappName').disabled =  false;
}
}
document.getElementById("bwaddnewapp").style.display = "none";
}
this.addAppBw = function(){
this.addNewAppBWFlag = false;
document.getElementById('newAppBWDiv').style.display = '';
document.getElementById('bwapplication').disabled =  false;
document.getElementById('bwapplicationcategory').disabled =  false;
document.getElementById('bwappName').value = "01net";
document.getElementById('bwapplication').checked = true;
this.OnAppBWTypeChange();
document.getElementById('bwappName').disabled =  false;
document.getElementsByName('Appdnbwlist')[0].value = "Not Enforced";
document.getElementsByName('Appupbwlist')[0].value = "Not Enforced";
document.getElementsByName('Appdnbwlist')[0].value = "Not Enforced";
this.isNew = true;
}
this.cancelAppBW = function(){
document.getElementById('newAppBWDiv').style.display = 'none';
}
this.selectRow = function(t){
var totalRows = document.getElementById ('ptable').rows.length - 2;
if(typeof(oldID).style != "undefined"){
oldID.className="";
oldID.style.cssText = "cursor:n-resize";
}
t.className="selectedtr";
var name = t.cells[0].textContent;
var location = t.cells[2].textContent;
if(this.bGlobal){
if((name=='guest')||
(name=='logon')||
(name=='stateful-dot1x')||
(name=='vpn-dst-nat')||
(name=='stateful-kerberos')){
document.getElementById('deleteFirewallPolicy').disabled = true;
}
}
else{
document.getElementById('deleteFirewallPolicy').disabled = false;
if(t.rowIndex == 1)
document.getElementById('upbtn').disabled = true;
else
document.getElementById('upbtn').disabled = false;
if(t.rowIndex == totalRows)
document.getElementById('downbtn').disabled = true;
else
document.getElementById('downbtn').disabled = false;
}
document.getElementById('deleteFirewallPolicy').onclick = function() { PolicyConfig.deletePolicy(name,t.rowIndex,location); };
document.getElementById('upbtn').onclick = function() { PolicyConfig.moveUpPolicy(t,name); };
document.getElementById('downbtn').onclick = function() { PolicyConfig.moveDownPolicy(t,name); };
oldID = t;
}
this.sortArrayByPrio = function(sessionAcl){
if(sessionAcl.length >0)
sessionAcl.sort(function(a,b){
if(a!= null && b!= null)
return a.prio - b.prio;
else if(a == null && b == null)
return 0;
else if(a == null)
return b.prio;
else if(b == null)
return a.prio;
});
return sessionAcl;
}
this.compact = function(arr) {
var retArr = new Array();
for(var i = 0; i < arr.length; i++){
if (arr[i])
retArr[retArr.length] = arr[i];
}
return retArr;
}
this.moveUpPolicy = function (_this,name){
var nextACLName = _this.previousSibling.cells[0].textContent;
var modified = 0;
for (n = 0; n < this.sessionAcls.length; n++) {
if (this.sessionAcls[n] != null && this.sessionAcls[n].name == name){
this.sessionAcls[n].prio = _this.rowIndex - 1;
modified++;
}
if (this.sessionAcls[n] != null && this.sessionAcls[n].name == nextACLName){
this.sessionAcls[n].prio = _this.rowIndex;
modified++;
}
if(modified == 2)
break;
}
_this.parentNode.insertBefore(_this,_this.previousSibling);
PolicyConfig.selectRow(document.getElementById(''+_this.id));
}
this.moveDownPolicy = function (_this,name){
_this.parentNode.insertBefore(_this.nextSibling,_this);
var previousACLName = _this.previousSibling.cells[0].textContent;
var modified = 0;
for (n = 0; n < this.sessionAcls.length; n++) {
if (this.sessionAcls[n] != null && this.sessionAcls[n].name == name){
this.sessionAcls[n].prio = _this.rowIndex;
modified++;
}
if (this.sessionAcls[n] != null && this.sessionAcls[n].name == previousACLName){
this.sessionAcls[n].prio = _this.rowIndex-1;
modified++;
}
if(modified == 2)
break;
}
PolicyConfig.selectRow(document.getElementById(''+_this.id));
}
this.deletePolicy = function (polname,index,loc) {
if (!confirm("Are you sure you want to delete the policy " + unescape(polname) + "?")) {
return;
}
if (this.bGlobal) {
var polObj = this.getAclType(unescape(polname));
var pname = unescape(polname);
var delimiter = getPolicyNameDelimiter(pname);
var vers = polObj.type == "v6-sess" ? "ipv6" : "ip";
var ptype = polObj.type != "eth" ? this.aclTypes[polObj.type] : "eth";
var command = "no " + vers + " access-list " + ptype + " " + delimiter + escape(pname) + delimiter;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + command);
dataNode = xDoc != null ? WebUtil.getResult (xDoc) : null;
if (WebUtil.isError (dataNode)) {
alert ("Error deleting policy");
return;
}
location = "/screens/switch/config_sec_pol.html?start=" + this.start + "&page=" + this.pageSize;
return;
} else {
for (n = 0; n < this.sessionAcls.length; n++) {
if (this.sessionAcls[n] == null) {
continue;
}
if (this.sessionAcls[n].name == unescape(polname) && this.sessionAcls[n].location == loc) {
this.sessionAcls[n] = null;
this.sessionAcls = this.compact(this.sessionAcls);
}
}
}
document.getElementById ('ptable').deleteRow(index);
document.getElementById('deleteFirewallPolicy').disabled = true;
document.getElementById('upbtn').disabled = true;
document.getElementById('downbtn').disabled = true;
}
this.displayRolePolicies = function (roleName,xDoc,titles)
{
this.bGlobal = false;
this.roleName = roleName;
this.titles=titles;
this.getRolePolicyData (xDoc);
}
this.displayPoliciesGlobal = function (ver)
{
ArciNavList.setActive('AccControl');
this.bGlobal = true;
this.roleName = null;
this.titles=new Array();
this.titles[0]="Security";
this.titles[1]="Access Control";
this.titles[2]="Firewall Policies";
this.version=ver;
this.getPolicyData (this.bGlobal, this.roleName);
var tableHTML = this.getPoliciesHTML ();
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
WebUtil.stopWait();
}
this.fillField = function (name, arr, addEmpty)
{
var vm = document.getElementsByName (name)[0];
vm.options.length = 0;
if (addEmpty)
vm.options[vm.options.length] = new Option ('', '');
for (n = 0; n < arr.length; n++)
vm.options[vm.options.length] = new Option (arr[n], arr[n]);
WebUtil.sortOptions(vm);
}
this.onActionChange = function ()
{
var version = document.getElementsByName ('ip-version')[0];
var v = document.getElementsByName ('action')[0];
WebUtil.show ('dstnatdiv', false);
WebUtil.show ('srcnatdiv', false);
WebUtil.show ('dualnatdiv', false);
WebUtil.show ('opcodediv', false);
WebUtil.show ('opcodediv2', false);
WebUtil.show ('opcodediv3', false);
WebUtil.show ('routediv', false);
WebUtil.show ('forwardRegulary', false);
WebUtil.show ('forwardipsecmap', false);
WebUtil.show ('forwardNextHopList', false);
switch (v.value)
{
case 'src-nat':
WebUtil.show ('srcnatdiv', true);
break;
case 'dst-nat':
case 'route dst-nat':
WebUtil.show ('dstnatdiv', true);
break;
case 'dual-nat':
WebUtil.show ('srcnatdiv', true);
WebUtil.show ('dualnatdiv', true);
break;
case 'route tunnel':
case 'redirect':
WebUtil.show ('opcodediv', true);
break;
case 'route tunnel-group':
case 'redirect tunnel-group':
WebUtil.show ('opcodediv3', true);
break;
case 'redirect-esi':
WebUtil.show ('opcodediv2', true);
this.fill_group_select("");
break;
case 'route':
WebUtil.show ('routediv', true);
break;
case 'forward position':
WebUtil.show ('forwardRegulary', true);
break;
case 'route ipsec-map':
WebUtil.show ('forwardipsecmap', true);
break;
case 'route next-hop-list':
WebUtil.show ('forwardNextHopList', true);
break;
default:
break;
}
}
this.onServiceChange = function (ptype)
{
var vm=WebUtil.show('MoreEdit',false);
vm.firstChild.innerHTML="";
var v = document.getElementsByName ('service')[0];
WebUtil.show ('servicediv', false);
WebUtil.show ('servicenamediv', false);
WebUtil.show ('serviceprotodiv', false);
WebUtil.show ('servicedivip4', false);
WebUtil.show ('serviceappdiv', false);
WebUtil.show ('dstnatdiv', false);
WebUtil.show ('srcnatdiv', false);
WebUtil.show ('dualnatdiv', false);
WebUtil.show ('opcodediv', false);
WebUtil.show ('opcodediv2', false);
WebUtil.show ('opcodediv3', false);
WebUtil.show ('routediv', false);
var armEle = document.getElementsByName("arm_scanning")[0];
if(armEle)
armEle.disabled = false;
var classMedEle = document.getElementsByName("classifyMedia")[0];
if(classMedEle)
classMedEle.disabled = false;
var appCatNameId = document.getElementsByName('appCatName')[0];
var appnameId = document.getElementsByName('appname')[0];
var webCatNameId = document.getElementsByName('webCatName')[0];
var webreputationNameId = document.getElementsByName('webreputationName')[0];
switch (v.value)
{
case 'tcp':
case 'udp':
var ipVersion = document.getElementsByName('ip-version')[0].value;
if((ipVersion == "ipv4")){
WebUtil.show ('servicediv', true);
PolicyConfig.onTUServiceChange();
}
else
WebUtil.show ('servicedivip4', true);
break;
case 'service':
WebUtil.show ('servicenamediv', true);
break;
case 'application':
WebUtil.show ('serviceappdiv', true);
document.getElementsByName('appLabel')[0].innerHTML = "Application";
if(appCatNameId) appCatNameId.style.display = 'none';
if(appnameId) appnameId.style.display = '';
if(webCatNameId) webCatNameId.style.display = 'none';
if(webreputationNameId) webreputationNameId.style.display = 'none';
break;
case 'application category':
WebUtil.show ('serviceappdiv', true);
document.getElementsByName('appLabel')[0].innerHTML = "Application Category";
if(appCatNameId) appCatNameId.style.display = '';
if(appnameId) appnameId.style.display = 'none';
if(webCatNameId) webCatNameId.style.display = 'none';
if(webreputationNameId) webreputationNameId.style.display = 'none';
break;
case 'web category/reputation':
WebUtil.show ('serviceappdiv', true);
document.getElementsByName('appLabel')[0].innerHTML = "Web Category/Reputation";
if(webCatNameId) webCatNameId.style.display = '';
if(webreputationNameId) webreputationNameId.style.display = '';
if(appCatNameId) appCatNameId.style.display = 'none';
if(appnameId) appnameId.style.display = 'none';
document.getElementsByName("arm_scanning")[0].disabled = true;
document.getElementsByName("classifyMedia")[0].disabled = true;
break;
case 'protocol':
WebUtil.show ('serviceprotodiv', true);
break;
default:
break;
}
this.ShowActionParam(ptype);
}
this.onSourceChange = function ()
{
var v = document.getElementsByName ('src')[0];
WebUtil.show ('srchostipdiv', false);
WebUtil.show ('srcnetworkdiv', false);
WebUtil.show ('srcaliasdiv', false);
switch (v.value)
{
case 'host':
WebUtil.show ('srchostipdiv', true);
break;
case 'network':
WebUtil.show ('srcnetworkdiv', true);
break;
case 'alias':
WebUtil.show ('srcaliasdiv', true);
break;
default:
break;
}
}
this.onTUServiceChange=function(){
var tuService=document.getElementsByName ('tuServiceOption')[0];
var port1 = document.getElementsByName ('port1')[0];
var port2 = document.getElementsByName ('port2')[0];
var tuServSrc = document.getElementsByName ('tuServSrc')[0];
var tuServcDest = document.getElementsByName ('tuServcDest')[0];
if(tuService.checked){
WebUtil.disableTextField(tuServSrc);
WebUtil.disableTextField(tuServcDest);
WebUtil.enableTextField(port1);
WebUtil.enableTextField(port2);
}else{
WebUtil.disableTextField(port1);
WebUtil.disableTextField(port2);
WebUtil.enableTextField(tuServSrc);
WebUtil.enableTextField(tuServcDest);
}
}
this.onDestinationChange = function ()
{
var v = document.getElementsByName ('dest')[0];
WebUtil.show ('dsthostipdiv', false);
WebUtil.show ('dstnetworkdiv', false);
WebUtil.show ('dstaliasdiv', false);
switch (v.value)
{
case 'host':
WebUtil.show ('dsthostipdiv', true);
break;
case 'network':
WebUtil.show ('dstnetworkdiv', true);
break;
case 'alias':
WebUtil.show ('dstaliasdiv', true);
break;
default:
break;
}
}
this.cancel = function ()
{
WebUtil.show ('add', false);
}
this.cleanEditDataGlobal = function()
{
this.sessionAcl=new Object();
this.oldsessionAcl=new Object();
this.bGlobal = true;
this.roleName = null;
this.newDestinations=new Array();
this.newServices=new Array();
this.newPools = new Array();
}
this.getFilterTableHTML = function (pName, copyPolicy)
{
var q = new JsxwQuery();
var PEFdisable = WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) && WmsPermissions.canRW("Configuration");
this.sessionAcl = null;
this.oldsessionAcl = null;
var start= (this.bGlobal)? this.start : 0;
var end= (this.bGlobal)? this.sessionAcls.length : this.start+this.pageSize;
if(this.showAllRecords){
this.showAllRecords = false;
start = 0;
end = this.sessionAcls.length;
}
for (n = start; n < this.sessionAcls.length && n < end; n++)
{
if (this.sessionAcl!= null) continue;
if (this.sessionAcls[n] == null || this.sessionAcls[n].aces== null) continue;
if ((this.sessionAcls[n].name == pName)&&!copyPolicy)
{
this.sessionAcl = this.sessionAcls[n];
if(this.bGlobal)
this.sessionAcl.newAcl=false;
this.oldsessionAcl = new Object();
this.oldsessionAcl.justadded=false;
this.oldsessionAcl.id= this.sessionAcl.id;
this.oldsessionAcl.name=this.sessionAcl.name;
this.oldsessionAcl.location=this.sessionAcl.location;
this.oldsessionAcl.aces=new Array();
for(i=0;i<this.sessionAcl.aces.length;i++) {
if(this.sessionAcl.aces[i]==null) continue;
this.oldsessionAcl.aces[i] =new Object();
this.oldsessionAcl.aces[i].prio =this.sessionAcl.aces[i].prio;
this.oldsessionAcl.aces[i].prio =this.sessionAcl.aces[i].prio;
var src=JsspCore.trim(this.sessionAcl.aces[i].source);
if(src.indexOf(' ')==-1) {
if(WebUtil.validateIP(src, "all").length==0) this.sessionAcl.aces[i].source="host "+this.sessionAcl.aces[i].source;
}
var src=JsspCore.trim(this.sessionAcl.aces[i].dest);
if(src.indexOf(' ')==-1) {
if(WebUtil.validateIP(src, "all").length==0) this.sessionAcl.aces[i].dest="host "+this.sessionAcl.aces[i].dest;
}
this.oldsessionAcl.aces[i].source =this.sessionAcl.aces[i].source;
this.oldsessionAcl.aces[i].dest =this.sessionAcl.aces[i].dest;
this.oldsessionAcl.aces[i].service =this.sessionAcl.aces[i].service;
this.oldsessionAcl.aces[i].action =this.sessionAcl.aces[i].action;
this.oldsessionAcl.aces[i].log =this.sessionAcl.aces[i].log;
this.oldsessionAcl.aces[i].mirror =this.sessionAcl.aces[i].mirror;
this.oldsessionAcl.aces[i].queue =this.sessionAcl.aces[i].queue;
this.oldsessionAcl.aces[i].timerange =this.sessionAcl.aces[i].timerange;
this.oldsessionAcl.aces[i].tos =this.sessionAcl.aces[i].tos;
this.oldsessionAcl.aces[i].dot1p =this.sessionAcl.aces[i].dot1p;
this.oldsessionAcl.aces[i].blist =this.sessionAcl.aces[i].blist;
this.oldsessionAcl.aces[i].disscan =this.sessionAcl.aces[i].disscan;
this.oldsessionAcl.aces[i].classifyMedia = this.sessionAcl.aces[i].classifyMedia;
this.oldsessionAcl.aces[i].sessiontype =this.sessionAcl.aces[i].sessiontype;
if(this.sessionAcl.aces[i].ipVersion == undefined)
this.sessionAcl.aces[i].ipVersion = (this.sessionAcl.aces[i].sessiontype.sessiontype == 6)?"ipv6":"";
this.oldsessionAcl.aces[i].ipVersion = this.sessionAcl.aces[i].ipVersion;
}
break;
}
}
if(copyPolicy) {
this.sessionAcl=PolicyConfig.getAclDetails(pName,null);
this.sessionAcl.newAcl=true;
this.sessionAcl.name=pName+"new";
}
if (this.sessionAcl == null)
{
this.sessionAcl = new Object ();
this.sessionAcl.name = null;
this.sessionAcl.justadded=false;
this.sessionAcl.aces = new Array ();
this.sessionAcl.newAcl=true;
}
var tableHTML = "";
tableHTML += "<table class='datatable zebrastrip' id='ftable'><tr dontdrop='true' dontdrag='true'><th>IP Version</th><th>Source</th><th>Destination</th><th>Service/Application</th>"
+ "<th>Action</th><th>Log</th><th>Mirror</th><th>Queue</th><th>Time Range</th><th>Pause ARM Scanning</th>"
+ "<th>BlackList</th><th>Classify Media</th><th>TOS</th><th>802.1p Priority</th></tr>";
var rowOdd = false;
var ptypeSel = document.getElementsByName('ptype')[0];
if(!(ptypeSel == undefined))
ptypeSel.disabled = false;
var sortedSessionAclAces = this.sortArrayByPrio(this.sessionAcl.aces);
for (n = 0; n < sortedSessionAclAces.length; n++)
{
if (sortedSessionAclAces[n] == null)
continue;
if(!(ptypeSel == undefined))
ptypeSel.disabled = true;;
var act=sortedSessionAclAces[n].action;
if(sortedSessionAclAces[n].opcode!=null)
act+=" "+sortedSessionAclAces[n].opcode;
var ipVersion = (sortedSessionAclAces[n].sessiontype=="6")?'IPv6':'IPv4';
var rowClass = rowOdd ? 'darkrow' : 'lightrow';
tableHTML += "<tr id='rs"+n+"' title='Drag Row to change priority' OnClick=\"javascript:void(PolicyConfig.selectFilterRow(this))\">"
tableHTML += "<td id='r" + n + "c0'>" + ipVersion + "</td>";
tableHTML += "<td id='r" + n + "c1'>" + sortedSessionAclAces[n].source + "</td>";
tableHTML += "<td id='r" + n + "c2'>" + sortedSessionAclAces[n].dest + "</td>";
tableHTML += "<td id='r" + n + "c3'>" + sortedSessionAclAces[n].service + "</td>";
tableHTML += "<td id='r" + n + "c4'>" + act + "</td>";
tableHTML += "<td id='r" + n + "c5'>" + sortedSessionAclAces[n].log + "</td>";
tableHTML += "<td id='r" + n + "c6'>" + sortedSessionAclAces[n].mirror + "</td>";
tableHTML += "<td id='r" + n + "c7'>" + sortedSessionAclAces[n].queue + "</td>";
tableHTML += "<td id='r" + n + "c8'>" + sortedSessionAclAces[n].timerange + "</td>";
tableHTML += "<td id='r" + n + "c9'>" + sortedSessionAclAces[n].disscan + "</td>";
tableHTML += "<td id='r" + n + "c10'>" + sortedSessionAclAces[n].blist + "</td>";
tableHTML += "<td id='r" + n + "c11'>" + sortedSessionAclAces[n].classifyMedia + "</td>";
tableHTML += "<td id='r" + n + "c12'>" + sortedSessionAclAces[n].tos + "</td>";
tableHTML += "<td id='r" + n + "c13'>" + sortedSessionAclAces[n].dot1p + "</td>";
tableHTML += "</tr>";
}
if (PEFdisable)
if(PolicyConfig.version == "eth" || PolicyConfig.version == "mac" || PolicyConfig.version == "standard" || PolicyConfig.version == "extended" || PolicyConfig.version == "route") {
tableHTML += "<tr class='datatableplaintr' dontdrop='true' dontdrag='true'><td  colspan='14' align='left'><input type='button' class='button' value='Add' name='AddFilter' onClick='PolicyConfig.addFilter()'> &nbsp; <input class='button' type='button'  " + WebUtil.isMaster() + " id='upfilterbtn' disabled='disabled' value='&#9650' />  &nbsp; <input class='button' type='button'  " + WebUtil.isMaster() + " id='downfilterbtn' disabled='disabled' value='&#9660' /> &nbsp; <input class='button'  " + WebUtil.isMaster() + " type='button' value='Delete' disabled='disabled' id='deletefilter'/></td></tr>";
} else {
tableHTML += "<tr class='datatableplaintr' dontdrop='true' dontdrag='true'><td  colspan='14' align='left'><input type='button' class='button'  "+WebUtil.isMaster()+" value='Add' name='AddFilter' onClick='PolicyConfig.addFilter()'>  &nbsp; <input class='button' type='button'  " + WebUtil.isMaster() + " id='upfilterbtn' disabled='disabled' value='&#9650' />  &nbsp; <input class='button' type='button'  " + WebUtil.isMaster() + " id='downfilterbtn' disabled='disabled' value='&#9660' /> &nbsp; <input class='button' type='button' " + WebUtil.isMaster() + " value='Delete' disabled='disabled' id='deletefilter'/></td></tr>";
}
tableHTML += "</table></td></tr>";
return tableHTML;
}
this.getFilterRouterTableHTML = function (pName, copyPolicy)
{
var q = new JsxwQuery();
var PEFdisable = WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) && WmsPermissions.canRW("Configuration");
this.sessionAcl = null;
this.oldsessionAcl = null;
var start= (this.bGlobal)? this.start : 0;
var end= (this.bGlobal)? this.sessionAcls.length : this.start+this.pageSize;
if(this.showAllRecords){
this.showAllRecords = false;
start = 0;
end = this.sessionAcls.length;
}
for (n = start; n < this.sessionAcls.length && n < end; n++)
{
if (this.sessionAcl!= null) continue;
if (this.sessionAcls[n] == null || this.sessionAcls[n].aces== null) continue;
if ((this.sessionAcls[n].name == pName)&&!copyPolicy)
{
this.sessionAcl = this.sessionAcls[n];
if(this.bGlobal)
this.sessionAcl.newAcl=false;
this.oldsessionAcl = new Object();
this.oldsessionAcl.justadded=false;
this.oldsessionAcl.id= this.sessionAcl.id;
this.oldsessionAcl.name=this.sessionAcl.name;
this.oldsessionAcl.location=this.sessionAcl.location;
this.oldsessionAcl.aces=new Array();
for(i=0;i<this.sessionAcl.aces.length;i++) {
if(this.sessionAcl.aces[i]==null) continue;
this.oldsessionAcl.aces[i] =new Object();
this.oldsessionAcl.aces[i].prio =this.sessionAcl.aces[i].prio;
this.oldsessionAcl.aces[i].prio =this.sessionAcl.aces[i].prio;
var src=JsspCore.trim(this.sessionAcl.aces[i].source);
if(src.indexOf(' ')==-1) {
if(WebUtil.validateIP(src, "all").length==0) this.sessionAcl.aces[i].source="host "+this.sessionAcl.aces[i].source;
}
var src=JsspCore.trim(this.sessionAcl.aces[i].dest);
if(src.indexOf(' ')==-1) {
if(WebUtil.validateIP(src, "all").length==0) this.sessionAcl.aces[i].dest="host "+this.sessionAcl.aces[i].dest;
}
this.oldsessionAcl.aces[i].source =this.sessionAcl.aces[i].source;
this.oldsessionAcl.aces[i].dest =this.sessionAcl.aces[i].dest;
this.oldsessionAcl.aces[i].service =this.sessionAcl.aces[i].service;
this.oldsessionAcl.aces[i].action =this.sessionAcl.aces[i].action;
this.oldsessionAcl.aces[i].sessiontype =this.sessionAcl.aces[i].sessiontype;
if(this.sessionAcl.aces[i].ipVersion == undefined)
this.sessionAcl.aces[i].ipVersion = (this.sessionAcl.aces[i].sessiontype.sessiontype == 6)?"ipv6":"";
this.oldsessionAcl.aces[i].ipVersion = this.sessionAcl.aces[i].ipVersion;
}
break;
}
}
if(copyPolicy) {
this.sessionAcl=PolicyConfig.getAclRouteDetails(pName,null);
this.sessionAcl.newAcl=true;
this.sessionAcl.name=pName+"new";
}
if (this.sessionAcl == null)
{
this.sessionAcl = new Object ();
this.sessionAcl.name = null;
this.sessionAcl.justadded=false;
this.sessionAcl.aces = new Array ();
this.sessionAcl.newAcl=true;
}
var tableHTML = "";
tableHTML += "<table class='datatable zebrastrip' id='ftable'><tr dontdrop='true' dontdrag='true'><th>IP Version</th><th>Source</th><th>Destination</th><th>Service/Application</th>"
+ "<th>Action</th></tr>";
var rowOdd = false;
var ptypeSel = document.getElementsByName('ptype')[0];
if(!(ptypeSel == undefined))
ptypeSel.disabled = false;
var sortedsessionAclAces = this.sortArrayByPrio(this.sessionAcl.aces);
for (n = 0; n < sortedsessionAclAces.length; n++)
{
if (sortedsessionAclAces[n] == null)
continue;
if(!(ptypeSel == undefined))
ptypeSel.disabled = true;;
var act=sortedsessionAclAces[n].action;
if(sortedsessionAclAces[n].opcode!=null)
act+=" "+sortedsessionAclAces[n].opcode;
var ipVersion = (sortedsessionAclAces[n].sessiontype=="6")?'IPv6':'IPv4';
var rowClass = rowOdd ? 'darkrow' : 'lightrow';
tableHTML += "<tr id='rs"+n+"' title='Drag Row to change priority' OnClick=\"javascript:void(PolicyConfig.selectFilterRow(this))\">"
tableHTML += "<td id='r" + n + "c0'>" + ipVersion + "</td>";
tableHTML += "<td id='r" + n + "c1'>" + sortedsessionAclAces[n].source + "</td>";
tableHTML += "<td id='r" + n + "c2'>" + sortedsessionAclAces[n].dest + "</td>";
tableHTML += "<td id='r" + n + "c3'>" + sortedsessionAclAces[n].service + "</td>";
tableHTML += "<td id='r" + n + "c4'>" + act + "</td>";
tableHTML += "</tr>";
}
if (PEFdisable)
var ptype = q.getValue("ptype");
if(PolicyConfig.version == "eth" || PolicyConfig.version == "mac" || PolicyConfig.version == "standard" || PolicyConfig.version == "extended" || ptype == "route" || PolicyConfig.version == "route") {
tableHTML += "<tr class='datatableplaintr' dontdrop='true' dontdrag='true'><td  colspan='13' align='left'><input type='button' class='button' value='Add' name='AddFilter' onClick='PolicyConfig.addRouterFilter()'> &nbsp; <input class='button' type='button'  " + WebUtil.isMaster() + " id='upfilterbtn' disabled='disabled' value='&#9650' />  &nbsp; <input class='button' type='button'  " + WebUtil.isMaster() + " id='downfilterbtn' disabled='disabled' value='&#9660' /> &nbsp; <input class='button'  " + WebUtil.isMaster() + " type='button' value='Delete' disabled='disabled' id='deletefilter'/></td></tr>";
} else {
tableHTML += "<tr class='datatableplaintr' dontdrop='true' dontdrag='true'><td  colspan='13' align='left'><input type='button' class='button'  "+WebUtil.isMaster()+" value='Add' name='AddFilter' onClick='PolicyConfig.addRouterFilter()'>  &nbsp; <input class='button' type='button'  " + WebUtil.isMaster() + " id='upfilterbtn' disabled='disabled' value='&#9650' />  &nbsp; <input class='button' type='button'  " + WebUtil.isMaster() + " id='downfilterbtn' disabled='disabled' value='&#9660' /> &nbsp; <input class='button' type='button' " + WebUtil.isMaster() + " value='Delete' disabled='disabled' id='deletefilter'/></td></tr>";
}
tableHTML += "</table></td></tr>";
return tableHTML;
}
this.selectFilterRow = function(t){
var totalRows = document.getElementById ('ftable').rows.length - 2;
if(typeof(oldID).style != "undefined"){
oldID.className="";
oldID.style.cssText = "cursor:n-resize";
}
t.className="selectedtr";
document.getElementById('deletefilter').disabled = false;
if(t.rowIndex == 1)
document.getElementById('upfilterbtn').disabled = true;
else
document.getElementById('upfilterbtn').disabled = false;
if(t.rowIndex == totalRows)
document.getElementById('downfilterbtn').disabled = true;
else
document.getElementById('downfilterbtn').disabled = false;
document.getElementById('deletefilter').onclick = function() { PolicyConfig.deleteFilter(t); };
document.getElementById('upfilterbtn').onclick = function() { PolicyConfig.moveUpFilter(t); };
document.getElementById('downfilterbtn').onclick = function() { PolicyConfig.moveDownFilter(t); };
oldID = t;
}
this.deleteFilter = function (_this) {
if(!confirm("Are you sure you want to delete the filter? Service: "+_this.cells[3].textContent))
return;
var ipversion;
for (n = 0; n < this.sessionAcl.aces.length; n++) {
if (this.sessionAcl.aces[n] == null) {
continue;
}
ipversion = (this.sessionAcl.aces[n].sessiontype === '6') ? '6':'4';
if ((_this.cells[0].textContent.slice(-1) == ipversion) &&
(_this.cells[1].textContent == this.sessionAcl.aces[n].source) &&
(_this.cells[2].textContent == this.sessionAcl.aces[n].dest) &&
(_this.cells[3].textContent == this.sessionAcl.aces[n].service) &&
(WebUtil.trimString(_this.cells[8].textContent) == WebUtil.trimString(this.sessionAcl.aces[n].timerange)) &&
(WebUtil.trimString(_this.cells[4].textContent) == WebUtil.trimString(this.sessionAcl.aces[n].action.replace(/&#39;/g, "\'"))) &&
(!_this.cells[7] || (WebUtil.trimString(_this.cells[7].textContent) == this.sessionAcl.aces[n].queue))
){
this.sessionAcl.aces[n] = null;
}
}
var ptypeSel = document.getElementsByName('ptype')[0];
if(!(ptypeSel == undefined))
ptypeSel.disabled = false;
for(var j=0;j<this.sessionAcl.aces.length;j++){
if(!(ptypeSel == undefined)&& (this.sessionAcl.aces[j]!= null)){
ptypeSel.disabled = true;
}
}
document.getElementById('ftable').deleteRow(_this.rowIndex);
document.getElementById('deletefilter').disabled = true;
document.getElementById('upfilterbtn').disabled = true;
document.getElementById('downfilterbtn').disabled = true;
}
this.moveUpFilter = function (_this) {
var index = (_this.rowIndex - 1);
if(document.getElementsByName('pname')[0]){
this.sessionAcl.aces = this.modifyACLPrio(this.sessionAcl.aces,_this,true);
}
else{
this.sessionAcl.aces = this.modifyACLPrio(this.sessionAcl.aces,_this,true);
}
_this.parentNode.insertBefore(_this,_this.previousSibling);
PolicyConfig.selectFilterRow(document.getElementById(''+_this.id));
}
this.moveDownFilter = function (_this) {
_this.parentNode.insertBefore(_this.nextSibling,_this);
if(document.getElementsByName('pname')[0]){
this.sessionAcl.aces = this.modifyACLPrio(this.sessionAcl.aces,_this,true);
}
else{
this.sessionAcl.aces = this.modifyACLPrio(this.sessionAcl.aces,_this,true);
}
PolicyConfig.selectFilterRow(document.getElementById(''+_this.id));
}
this.modifyACLPrio = function(aclArr,cdRow,arrowBtnClicked){
var newIndex,siblingACL,priority, sibling;
position = this.getPosition(aclArr,cdRow);
if(position!=null){
if(aclArr[position].prio < cdRow.rowIndex){
if(arrowBtnClicked){
priority = cdRow.rowIndex;
sibling = cdRow.previousSibling;
newIndex = cdRow.rowIndex -1;
}
else{
priority = cdRow.rowIndex;
var end = cdRow.rowIndex-1;
var start = 1;
}
}
else{
if(arrowBtnClicked){
priority = cdRow.rowIndex-1;
sibling = cdRow.previousSibling;
newIndex = cdRow.rowIndex;
}
else{
priority = cdRow.rowIndex;
var start = cdRow.rowIndex+1;
var end = cdRow.parentNode.rows.length-2;
}
}
}
if(position != null)aclArr[position].prio = priority;
if(!arrowBtnClicked){
for(var i = start;i<=end;i++) {
siblingACL = cdRow.parentNode.rows[i];
if(siblingACL)position = this.getPosition(aclArr,siblingACL);
if(position != null)aclArr[position].prio = i;
}
}
else{
sibling = cdRow.previousSibling;
position = this.getPosition(aclArr,sibling);
if(position != null)aclArr[position].prio = newIndex;
}
return aclArr;
}
this.getPosition = function(aclArr,cdRow){
var version = cdRow.cells[0].textContent;
var src = cdRow.cells[1].textContent;
var dest = cdRow.cells[2].textContent;
var service = cdRow.cells[3].textContent;
var action = JsspCore.trim(cdRow.cells[4].textContent);
var queue = "";
if(cdRow.cells[7]) {
queue = cdRow.cells[7].textContent;
}
for (f = 0; f < aclArr.length; f++) {
if (aclArr[f] == null) {
continue;
}
if ((version.toLowerCase() == aclArr[f].ipVersion) &&
(src == aclArr[f].source) &&
(dest == aclArr[f].dest) &&
(service == aclArr[f].service) &&
((action == aclArr[f].action)||(action == JsspCore.trim(aclArr[f].action))) &&
(queue == aclArr[f].queue)
){
return f;
}
else if ((version == "IPv4" && aclArr[f].ipVersion == "") &&
(src == aclArr[f].source) &&
(dest == aclArr[f].dest) &&
(service == aclArr[f].service) &&
((action == aclArr[f].action)||(action == JsspCore.trim(aclArr[f].action))) &&
(queue == aclArr[f].queue)
){
return f;
}
}
return null;
}
this.getAclDetailData = function (pname) {
var cmds = [];
cmds[cmds.length]="show ip access-list \"" + pname + "\"";
xDoc = WebUtil.execXml (WebUtil.execCommandsContextXml + "?" + cmds );
var dataNode = null;
var dataNodes = null;
if (xDoc != null)
dataNodes = WebUtil.getResults (xDoc);
if (WebUtil.isError (dataNodes[0])) {
if (WebUtil.isError (dataNodes[1])) {
alert ("Error getting ace entries for " + vm.value);
return;
} else {
dataNode=dataNodes[1];
}
} else {
dataNode=dataNodes[0];
}
return dataNode;
}
this.AddExistingPolicy = function(policyName) {
var m = 0;
var os = null;
var bFound = false;
var vm=document.getElementsByName('choosesel')[0];
if(!vm.checked) {
var vm=document.getElementById('errordiv');
vm.innerHTML="<font color='red'>You choose to create a new policy. Please use the appropriate \"Create\" button to create a new policy</font>";
return;
}
var vm=document.getElementsByName('policylist1')[0];
var pname=WebUtil.sgmlEntityEncode(vm.value);
pname=WebUtil.sgmlEntityEncodeII(pname);
var dataNode = null;
dataNode =  this.getAclDetailData(pname);
var pr = this.roleName ? 3 : 1;
for(n=0;n<this.sessionAcls.length;n++) {
if(this.sessionAcls[n]==null) continue;
if(this.sessionAcls[n].prio>=pr)
pr=parseInt(this.sessionAcls[n].prio)+1;
}
var v=document.getElementsByName('location1')[0];
loc = v.value;
var newlocation = loc == "" ? "default" : loc;
for(n=0;n<this.sessionAcls.length;n++) {
if(this.sessionAcls[n]==null) continue;
var val=JsspCore.trim(vm.value);
var presentloc = this.sessionAcls[n].location == "" ? "default" : this.sessionAcls[n].location.match(/^([^\/]+)(?:\/\d+)?$/)[1];
if((this.sessionAcls[n].name==vm.value) && presentloc == newlocation) {
alert("The firewall policy is already added to the role");
return;
}
}
var n=this.sessionAcls.length;
for(m=0;m<this.oldsessionAcls.length;m++) {
if(this.oldsessionAcls[m]==null) continue;
var val=JsspCore.trim(vm.value);
if(this.oldsessionAcls[m].name==vm.value) {
bFound = true;
break;
}
}
if(!bFound) {
var m=this.oldsessionAcls.length;
var os = this.oldsessionAcls[m] = new Object();
os.justadded = true;
}
this.sessionAcls[n] = new Object();
this.sessionAcls[n].id= n;
this.sessionAcls[n].aces = new Array ();
this.sessionAcls[n].justadded=false;
if(os) os.aces = new Array ();
this.sessionAcls[n].roles = " ";
if(os) os.roles = " ";
this.sessionAcls[n].newAcl=false;
if(os) os.newAcl = false;
this.sessionAcls[n].prio=pr;
if(os) os.prio = pr;
this.sessionAcls[n].name = vm.value;
if(os) os.name = vm.value;
this.sessionAcls[n].location = loc;
if(os) os.location = loc;
var tableNode = dataNode.childNodes[1];
if(dataNode.childNodes[0].firstChild.nodeValue.match(new RegExp("ip access-list (session|eth|mac|standard|extended|route) (.*)"))) {
var type = RegExp.$1;
}
this.sessionAcls[n].type = type;
if (type == "session" || type == "eth") {
for (k = 1; k < tableNode.childNodes.length; k++) {
this.sessionAcls[n].aces[k - 1] = new Object ();
this.sessionAcls[n].aces[k - 1].id= k-1;
this.sessionAcls[n].aces[k - 1].prio = "";
this.sessionAcls[n].aces[k - 1].source = "";
this.sessionAcls[n].aces[k - 1].dest = "";
this.sessionAcls[n].aces[k - 1].service = "";
this.sessionAcls[n].aces[k - 1].action = "";
this.sessionAcls[n].aces[k - 1].opcode = "";
this.sessionAcls[n].aces[k - 1].timerange = "";
this.sessionAcls[n].aces[k - 1].log = "";
this.sessionAcls[n].aces[k - 1].mirror = "";
this.sessionAcls[n].aces[k - 1].queue = "";
this.sessionAcls[n].aces[k - 1].dot1p = "";
this.sessionAcls[n].aces[k - 1].tos = "";
this.sessionAcls[n].aces[k - 1].blist = "";
this.sessionAcls[n].aces[k - 1].classifyMedia = "";
this.sessionAcls[n].aces[k - 1].ethType = "";
if(os) {
os.aces[k - 1] = new Object ();
os.aces[k - 1].prio = "";
os.aces[k - 1].source = "";
os.aces[k - 1].dest = "";
os.aces[k - 1].service = "";
os.aces[k - 1].action = "";
os.aces[k - 1].opcode = "";
os.aces[k - 1].timerange = "";
os.aces[k - 1].log = "";
os.aces[k - 1].mirror = "";
os.aces[k - 1].queue = "";
os.aces[k - 1].dot1p = "";
os.aces[k - 1].tos = "";
os.aces[k - 1].blist = "";
os.aces[k - 1].classifyMedia = "";
os.aces[k - 1].ethType = "";
}
if(type == "session") {
if (tableNode.childNodes[k].childNodes[0].firstChild != null)
this.sessionAcls[n].aces[k - 1].prio = tableNode.childNodes[k].childNodes[0].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[1].firstChild != null)
this.sessionAcls[n].aces[k - 1].source = tableNode.childNodes[k].childNodes[1].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[2].firstChild != null)
this.sessionAcls[n].aces[k - 1].dest = tableNode.childNodes[k].childNodes[2].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[3].firstChild != null)
this.sessionAcls[n].aces[k - 1].service = tableNode.childNodes[k].childNodes[3].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[4].firstChild != null) {
this.sessionAcls[n].aces[k - 1].application = tableNode.childNodes[k].childNodes[4].firstChild.nodeValue;
if (JsspCore.trim(this.sessionAcls[n].aces[k - 1].application)!="") {
this.sessionAcls[n].aces[k - 1].service = this.sessionAcls[n].aces[k - 1].application;
}
}
if (tableNode.childNodes[k].childNodes[5].firstChild != null)
this.sessionAcls[n].aces[k - 1].action = tableNode.childNodes[k].childNodes[5].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[6].firstChild != null)
this.sessionAcls[n].aces[k - 1].timerange = tableNode.childNodes[k].childNodes[6].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[7].firstChild != null)
this.sessionAcls[n].aces[k - 1].log = tableNode.childNodes[k].childNodes[7].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[9].firstChild != null)
this.sessionAcls[n].aces[k - 1].queue = tableNode.childNodes[k].childNodes[9].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[10].firstChild != null)
this.sessionAcls[n].aces[k - 1].tos = tableNode.childNodes[k].childNodes[10].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[11].firstChild != null)
this.sessionAcls[n].aces[k - 1].dot1p = tableNode.childNodes[k].childNodes[11].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[12].firstChild != null)
this.sessionAcls[n].aces[k - 1].blist = tableNode.childNodes[k].childNodes[12].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[13].firstChild != null)
this.sessionAcls[n].aces[k - 1].mirror = tableNode.childNodes[k].childNodes[13].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[14].firstChild != null)
this.sessionAcls[n].aces[k - 1].disscan = tableNode.childNodes[k].childNodes[14].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[15].firstChild != null)
this.sessionAcls[n].aces[k - 1].classifyMedia = tableNode.childNodes[k].childNodes[15].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[16].firstChild != null)
this.sessionAcls[n].aces[k - 1].sessiontype = tableNode.childNodes[k].childNodes[16].firstChild.nodeValue;
} else if (type == "eth"){
if (tableNode.childNodes[k].childNodes[0].firstChild != null)
this.sessionAcls[n].aces[k - 1].prio = tableNode.childNodes[k].childNodes[0].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[1].firstChild != null)
this.sessionAcls[n].aces[k - 1].action = tableNode.childNodes[k].childNodes[1].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[2].firstChild != null)
this.sessionAcls[n].aces[k - 1].ethType = tableNode.childNodes[k].childNodes[2].firstChild.nodeValue;
if (tableNode.childNodes[k].childNodes[3].firstChild != null)
this.sessionAcls[n].aces[k - 1].mirror = tableNode.childNodes[k].childNodes[3].firstChild.nodeValue;
}
var src=JsspCore.trim(this.sessionAcls[n].aces[k-1].source);
if(src && src.indexOf(' ')==-1) {
var ipoctets=src.split('.');
if(ipoctets.length==4)
this.sessionAcls[n].aces[k-1].source="host "+this.sessionAcls[n].aces[k-1].source;
}
var src=JsspCore.trim(this.sessionAcls[n].aces[k-1].dest);
if(src && src.indexOf(' ')==-1) {
var ipoctets=src.split('.');
if(ipoctets.length==4)
this.sessionAcls[n].aces[k-1].dest="host "+this.sessionAcls[n].aces[k-1].dest;
}
if(os) {
os.aces[k - 1].prio = this.sessionAcls[n].aces[k-1].prio;
os.aces[k - 1].source = this.sessionAcls[n].aces[k-1].source;
os.aces[k - 1].dest = this.sessionAcls[n].aces[k-1].dest;
os.aces[k - 1].service = this.sessionAcls[n].aces[k-1].service;
os.aces[k - 1].action = this.sessionAcls[n].aces[k-1].action;
os.aces[k - 1].opcode = this.sessionAcls[n].aces[k-1].opcode;
os.aces[k - 1].timerange = this.sessionAcls[n].aces[k-1].timerange;
os.aces[k - 1].log = this.sessionAcls[n].aces[k-1].log;
os.aces[k - 1].mirror = this.sessionAcls[n].aces[k-1].mirror;
os.aces[k - 1].queue = this.sessionAcls[n].aces[k-1].queue;
os.aces[k - 1].dot1p = this.sessionAcls[n].aces[k-1].dot1p;
os.aces[k - 1].tos = this.sessionAcls[n].aces[k-1].tos;
os.aces[k - 1].blist = this.sessionAcls[n].aces[k-1].blist;
os.aces[k - 1].classifyMedia = this.sessionAcls[n].aces[k-1].classifyMedia;
os.aces[k - 1].ethType = this.sessionAcls[n].aces[k-1].ethType;
os.aces[k - 1].sessiontype = this.sessionAcls[n].aces[k-1].sessiontype;
}
}
} else {
var row = dataNode.getElementsByTagName("data");
for(var k=1; k<row.length; k++) {
this.sessionAcls[n].aces[k - 1] = new Object ();
this.sessionAcls[n].aces[k - 1].id= k-1;
this.sessionAcls[n].aces[k - 1].prio = "";
this.sessionAcls[n].aces[k - 1].source = "";
this.sessionAcls[n].aces[k - 1].dest = "";
this.sessionAcls[n].aces[k - 1].service = "";
this.sessionAcls[n].aces[k - 1].action = "";
this.sessionAcls[n].aces[k - 1].opcode = "";
this.sessionAcls[n].aces[k - 1].timerange = "";
this.sessionAcls[n].aces[k - 1].log = "";
this.sessionAcls[n].aces[k - 1].mirror = "";
this.sessionAcls[n].aces[k - 1].queue = "";
this.sessionAcls[n].aces[k - 1].dot1p = "";
this.sessionAcls[n].aces[k - 1].tos = "";
this.sessionAcls[n].aces[k - 1].blist = "";
this.sessionAcls[n].aces[k - 1].classifyMedia = "";
this.sessionAcls[n].aces[k - 1].ethType = "";
if(os) {
os.aces[k - 1] = new Object ();
os.aces[k - 1].prio = "";
os.aces[k - 1].source = "";
os.aces[k - 1].dest = "";
os.aces[k - 1].service = "";
os.aces[k - 1].action = "";
os.aces[k - 1].opcode = "";
os.aces[k - 1].timerange = "";
os.aces[k - 1].log = "";
os.aces[k - 1].mirror = "";
os.aces[k - 1].queue = "";
os.aces[k - 1].dot1p = "";
os.aces[k - 1].tos = "";
os.aces[k - 1].blist = "";
os.aces[k - 1].classifyMedia = "";
os.aces[k - 1].ethType = "";
}
var str = JsspCore.trim(row[k].firstChild.nodeValue);
if(str.match(new RegExp("(permit|deny) (.*)"))) {
var tmpStr1 = RegExp.$2;
var hostStr1 = tmpStr1.split(" ");
var host = hostStr1[0];
var tmpMirror = "";
if(hostStr1[hostStr1.length-1] == "mirror") {
tmpMirror = "Yes";
}
this.sessionAcls[n].aces[k - 1].action = RegExp.$1;
if(host == "host") {
this.sessionAcls[n].aces[k - 1].macType = hostStr1[1];
} else if(host == "any"){
this.sessionAcls[n].aces[k - 1].macType = hostStr1[0];
}
this.sessionAcls[n].aces[k - 1].mirror = tmpMirror;
}
if(os) {
os.aces[k - 1].prio = this.sessionAcls[n].aces[k-1].prio;
os.aces[k - 1].source = this.sessionAcls[n].aces[k-1].source;
os.aces[k - 1].dest = this.sessionAcls[n].aces[k-1].dest;
os.aces[k - 1].service = this.sessionAcls[n].aces[k-1].service;
os.aces[k - 1].action = this.sessionAcls[n].aces[k-1].action;
os.aces[k - 1].opcode = this.sessionAcls[n].aces[k-1].opcode;
os.aces[k - 1].timerange = this.sessionAcls[n].aces[k-1].timerange;
os.aces[k - 1].log = this.sessionAcls[n].aces[k-1].log;
os.aces[k - 1].mirror = this.sessionAcls[n].aces[k-1].mirror;
os.aces[k - 1].queue = this.sessionAcls[n].aces[k-1].queue;
os.aces[k - 1].dot1p = this.sessionAcls[n].aces[k-1].dot1p;
os.aces[k - 1].tos = this.sessionAcls[n].aces[k-1].tos;
os.aces[k - 1].blist = this.sessionAcls[n].aces[k-1].blist;
os.aces[k - 1].classifyMedia = this.sessionAcls[n].aces[k-1].classifyMedia;
os.aces[k - 1].ethType = this.sessionAcls[n].aces[k-1].ethType;
os.aces[k - 1].macType = this.sessionAcls[n].aces[k-1].macType;
}
}
}
RoleConfig.editRole (this.roleName);
if(document.getElementById('ptable'))
initPTbl();
}
this.copyEditPolicy =function()
{
var vm=document.getElementsByName('choosesel')[1];
if(!vm.checked) {
var vm=document.getElementById('errordiv');
vm.innerHTML="<font color='red'>You did not choose the \"Create New Policy From Existing Policy\" Option</font>";
return;
}
vm=document.getElementsByName('policylist2')[0];
PolicyConfig.addEditPolicy(escape(vm.value),true);
}
this.cancelChoosePolicy = function()
{
WebUtil.show('choosepol',false);
}
this.isNonSystemAccessList = function(AccessListName) {
if(this.AccessListObj == null || this.AccessListObj.name.length <= 0) {
this.AccessListObj = new Object();
this.AccessListObj.name = new Array();
this.AccessListObj.type = new Array();
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show ip access-list brief");
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if (WebUtil.isError (dataNode)) {
alert ("Error getting access list entries ...");
}
var rows = dataNode.getElementsByTagName("r");
for(var i=0; i<rows.length; i++) {
var str = rows[i].childNodes;
this.AccessListObj.name[this.AccessListObj.name.length] = (str[0].hasChildNodes()) ? str[0].firstChild.nodeValue : "";
this.AccessListObj.type[this.AccessListObj.type.length] = (str[1].hasChildNodes()) ? str[1].firstChild.nodeValue : "";
}
}
for(var i=0; i<this.AccessListObj.name.length; i++) {
if(AccessListName==this.AccessListObj.name[i]) {
if(this.AccessListObj.type[i].match("not editable"))
return false;
}
}
return true;
}
this.choosePolicy = function(policyName) {
var tableHTML ="<div id='sectioncontent' class='genericcontainer'><table class='datatable'>";
tableHTML += "<tr><td><input class='radiocheckbox' type='radio' name='choosesel' checked> Choose From Configured Policies <select name='policylist1'></select> Location <input class='textbox' type='textbox' name='location1' value=''></td></tr>";
tableHTML += "<tr><td><input class='radiocheckbox' type='radio' name='choosesel'> Create New Policy From Existing Policy <select name='policylist2'></select> <input class='button' type='button' value='Create' OnClick=\"PolicyConfig.copyEditPolicy()\"></td></tr>";
tableHTML += "<tr><td><input class='radiocheckbox' type='radio' name='choosesel'> Create New Policy<input class='button' type='button' value='Create' OnClick=\"PolicyConfig.createNewPolicyForRole()\"></td></tr>";
tableHTML += "<tr><td colspan='2' align='right'><input class='button' type='button' value='Done' OnClick='PolicyConfig.AddExistingPolicy()'>&nbsp;<input class='button' type='button' value='Cancel' OnClick='PolicyConfig.cancelChoosePolicy()'></td></tr>";
tableHTML+="</table><div id='errordiv'></div><div id='policydetail'></div></div>";
var vm = WebUtil.show ('choosepol', true);
vm.innerHTML = tableHTML;
vm=document.getElementsByName('policylist1')[0];
vm1=document.getElementsByName('policylist2')[0];
cmd="show acl acl-table";
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting access list entries ...");
return;
}
var row = dataNode.getElementsByTagName("r");
for (n = 0; n < row.length; n++)
{
var str = row[n].childNodes;
if (str[1].hasChildNodes() && str[1].firstChild.nodeValue=="role") {
continue;
}
var name = str[5].hasChildNodes() ? str[5].firstChild.nodeValue : "";
var type = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
if(PolicyConfig.isNonSystemAccessList(name)) {
if(!(type.match("extended") || type.match("standard") || type.match("qinq"))) {
vm.options[vm.options.length] = new Option(name+" ("+type+")", name);
vm1.options[vm1.options.length] = new Option(name+" ("+type+")", name);
}
}
}
WebUtil.sortOptions(vm);
WebUtil.sortOptions(vm1);
document.getElementById('tabcontentscontainer').scrollTop = 9999;
}
this.captureNameChange = function()
{
var polName = document.getElementsByName('pname')[0].value;
var polType = document.getElementsByName("ptype")[0].value;
this.sessionAcl.name= polName;
this.sessionAcl.type= polType;
}
this.captureLocationChange = function()
{
this.sessionAcl.location=document.getElementsByName('location')[0].value;
}
var pName;
var cpolicy;
this.addEditPolicykickoff = function (policyName,ptype,copyPolicy)
{
policyName = WebUtil.decodeUiValue(policyName);
if(ptype == "router") {
ptype = "route";
}
pName=policyName;
cpolicy=copyPolicy;
if(this.bGlobal)
{
location="/screens/switch/config_sec_pol.html?mode=edit&policy="+policyName+"&ptype="+ptype+"&start="+this.start+"&page="+this.pageSize;
return;
}
else
setTimeout("PolicyConfig.fireAddEditPolicy('"+ptype+"')",200);
}
this.fireAddEditPolicy = function(ptype)
{
this.addEditPolicy(pName,cpolicy,ptype);
}
this.createNewPolicyForRole = function()
{
var vm=document.getElementsByName('choosesel')[2];
if(!vm.checked) {
var vm=document.getElementById('errordiv');
vm.innerHTML="<font color='red'>You did not choose the \"Create New Policy\" Option</font>";
return;
}
PolicyConfig.dpiAcls = [];
PolicyConfig.addEditPolicy(null,false);
PolicyConfig.onChangePolicyType(null, false);
}
this.addEditPolicy = function (policyName, copyPolicy, ptype,calledFrom) {
var PEFdisable = WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) && WmsPermissions.canRW("Configuration");
var aclObj = null;
if (policyName) {
aclObj = this.getAclType(policyName,calledFrom);
if(aclObj.type == ""){
aclObj.type = ptype;
aclObj.gotdata = true;
}
} else {
aclObj = new Object();
aclObj.type="session";
}
var versTarget = "all";
var policyName = aclObj.name;
var title="<em>";
for(n=0;n<this.titles.length;n++) {
title+=this.titles[n]+" > ";
}
title+="</em>";
if (policyName == null || policyName== "" || policyName== 'null') {
newtitle=title+"Add New Policy";
policyName= null;
}
else if(!copyPolicy) {
newtitle=title+"Edit ";
switch (aclObj.type){
case "session":
newtitle+= "Session";
versTarget= "ip";
break;
case "v6-sess":
newtitle+= "Session";
versTarget= "ipv6";
break;
case "eth":
newtitle+= "Ethertype";
versTarget= "eth";
break;
case "mac":
newtitle+= "MAC";
versTarget= "mac";
break;
case "standard":
newtitle+= "Standard";
versTarget= "standard";
break;
case "qinq":
newtitle+= "QinQ";
break;
case "extended":
newtitle+= "Extended";
versTarget= "extended";
break;
case "route":
newtitle+= "Route";
versTarget= "route";
break;
case "geolocation":
newtitle+= "Geolocation";
versTarget= "geolocation";
break;
default:
newtitle+= "Session";
break;
}
}
else
newtitle=title+"Add Policy";
var pName = null;
if (policyName != null) {
pName = unescape(policyName);
pName = WebUtil.decodeUiValue(pName);
}
if((policyName!=null)&&!copyPolicy)
newtitle += " (" + WebUtil.sgmlEntityEncode(pName) + ")";
if(this.bGlobal)
this.cleanEditDataGlobal();
var tableHTML = "<h2 class='sectiontitle' align='left'>"+newtitle+"</h2>";
tableHTML += ConfigSwitchHeader.getAccessControlsHeaderHTML("po");
tableHTML+="<div id='tabcontentscontainer'>";
tableHTML+="<div align='right'><input type='button' value=\"&laquo; Back\" class='button' onClick=\"PolicyConfig.cancelAddPolicy("+"\'"+JsspCore.sgmlEntityEncode(versTarget)+"\'"+")\"></div><p>";
tableHTML+="<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
if (policyName == null) {
tableHTML += "<tr class=\"darkrow\"><td>Policy Name</td>";
if(PolicyConfig.version == "eth" || PolicyConfig.version == "mac" || PolicyConfig.version == "standard" || PolicyConfig.version == "extended" || PolicyConfig.version == "route" || PolicyConfig.version == "geolocation") {
tableHTML += "<td><input type=\"text\" length=\"10\" maxlength=128 name=\"pname\" OnBlur='PolicyConfig.captureNameChange()'></td> </tr>";
} else {
tableHTML += "<td><input type=\"text\" length=\"10\" maxlength=128 name=\"pname\" "+WebUtil.isMaster()+" OnBlur='PolicyConfig.captureNameChange()'></td> </tr>";
}
tableHTML += "<tr class='darkrow'><td>Policy Type</td>";
tableHTML += "<td><select name='ptype' onChange='PolicyConfig.onChangePolicyType(\"" + WebUtil.sgmlEntityEncode(pName) + "\", false)'>";
tableHTML += "<option value='eth' ";
tableHTML += (this.version == "eth") ? "selected" : "";
tableHTML += ">Ethertype</option>";
tableHTML += "<option value='mac' ";
tableHTML += (this.version == "mac") ? "selected" : "";
tableHTML += ">MAC</option>"
if(WebUtil.isMaster("boolean")) {
tableHTML += "<option value='session' ";
tableHTML += (this.version== "ip" || this.version== "ipv6") ? "selected" : "";
tableHTML += ">Session</option>";
}
var queryLoc = window.location.search.substring(1);
var vars = queryLoc.split("&");
var fromUserRolePage=true;
for (var i=0;i<vars.length;i++) {
var pair = vars[i].split("=");
if(pair[0]=="mode" && pair[1]!="user"){
fromUserRolePage=false;
break;
}
}
if(!fromUserRolePage){
tableHTML += "<option value='standard' ";
tableHTML += (this.version == "standard") ? "selected" : "";
tableHTML += ">Standard</option>";
tableHTML += "<option value='extended'";
tableHTML += (this.version == "extended") ? "selected" : "";
tableHTML += ">Extended</option>";
}
tableHTML += "<option value='route'";
tableHTML += (this.version == "route") ? "selected" : "";
tableHTML += ">Route</option>";
tableHTML += "</select>"
tableHTML += "</td></tr>";
}
else if(!copyPolicy) {
tableHTML += "<div id='polname' style='display:none'>" + WebUtil.sgmlEntityEncode(pName) + "</div>";
}
else
{
tableHTML += "<tr class=\"darkrow\"><td>Policy Name</td>";
if(PolicyConfig.version == "eth" || PolicyConfig.version == "mac" || PolicyConfig.version == "standard" || PolicyConfig.version == "extended" || PolicyConfig.version == "geolocation") {
tableHTML += "<td><input type=\"text\" length=\"10\" maxlength=128 name=\"pname\"  value=\""+WebUtil.sgmlEntityEncode(pName)+"new\" OnBlur='PolicyConfig.captureNameChange()'></td> </tr>";
} else {
tableHTML += "<td><input type=\"text\" length=\"10\" maxlength=128 name=\"pname\"  "+WebUtil.isMaster()+" value=\""+WebUtil.sgmlEntityEncode(pName)+"new\" OnBlur='PolicyConfig.captureNameChange()'></td> </tr>";
}
tableHTML += "<tr class='darkrow'><td>Policy Type</td>";
tableHTML += "<td><select name='ptype' onChange='PolicyConfig.onChangePolicyType(\""
+ WebUtil.sgmlEntityEncode(pName) + "\", \"" + copyPolicy + "\")' disabled>";
tableHTML += "<option value='eth' ";
tableHTML += (aclObj.type == "eth") ? "selected" : "";
tableHTML += ">Ethertype</option>";
tableHTML += "<option value='mac' ";
tableHTML += (aclObj.type == "mac") ? "selected" : "";
tableHTML += ">MAC</option>";
tableHTML += "<option value='session' ";
tableHTML += (aclObj.type == "session") ? "selected" : "";
tableHTML += ">Session</option>";
tableHTML += "<option value='standard'";
tableHTML += (aclObj.type == "standard") ? "selected" : "";
tableHTML += ">Standard</option>";
tableHTML += "<option value='extended'";
tableHTML += (aclObj.type == "extended") ? "selected" : "";
tableHTML += ">Extended</option>";
tableHTML += "<option value='v6-sess'";
tableHTML += (aclObj.type == "v6-sess")? "selected" : "";
tableHTML += ">IPv6 Session</option>"
tableHTML += "<option value='route'";
tableHTML += (aclObj.type == "route") ? "selected" : "";
tableHTML += ">Route</option>";
tableHTML += "</select></td></tr>";
}
tableHTML += "<tr class=\"lightrow\"><td colspan='2'><b>Rules</b></td></tr>";
tableHTML += "<tr class=\"darkrow\"><td colspan='2'><div id='filterTable'>";
if(policyName) {
if(calledFrom != "policies")
calledFrom = "roles";
if(aclObj.type == "eth")
tableHTML += EthPolicyConfig.showEthCfg(pName,aclObj.gotdata,calledFrom,copyPolicy);
else if(aclObj.type == "mac")
tableHTML += MacPolicyConfig.showMacCfg(pName,aclObj.gotdata,calledFrom,copyPolicy);
else if(aclObj.type == "standard")
tableHTML += StdPolicyConfig.showStdCfg(pName);
else if(aclObj.type == "extended")
tableHTML += ExtndPolicyConfig.showExtndCfg(pName);
else if(aclObj.type == "qinq")
tableHTML += QinQPolicyConfig.showQinqCfg(pName);
else if(aclObj.type == "geolocation")
tableHTML += GeolocPolicyConfig.showGeolocCfg(pName);
else if(aclObj.type == "route") {
this.showAllRecords = true;
tableHTML += this.getFilterRouterTableHTML(pName, copyPolicy);
}
else{
this.showAllRecords = true;
if(aclObj.type != "eth" && aclObj.type != "mac")
tableHTML += this.getFilterTableHTML(pName, copyPolicy);
}
} else {
tableHTML += this.getFilterTableHTML(pName, copyPolicy);
}
tableHTML += "</div></td></tr>";
tableHTML += "<tr style='display:none' id='AddFilterUI'><td colspan='2' class='detailscell'></td></tr>";
tableHTML += "<tr id='MoreEdit' style='display:none'><td colspan=\"2\"></td></tr>";
tableHTML += "</table><p> </p>";
var btnLabel="Done";
if (this.bGlobal)
btnLabel="Apply";
tableHTML += "<div><i>Note: Application/Web category rules will not be applied to unsupported platforms</i></div><p></p>";
if((aclObj.type == "route" || this.version == "route") && !WebUtil.isMaster("boolean")) {
tableHTML += this.getLocalRouteHTML();
}
tableHTML += "<div align=right><input type=\"button\" value=\"" + btnLabel
+ "\" class=\"button\"  onClick=\"PolicyConfig.onAddEditPolicy(0,'" + WebUtil.sgmlEntityEncode(pName)
+ "','" + versTarget + "')\"></div>";
if(this.bGlobal) {
tableHTML+="<div id='result'>&nbsp;</div>";
tableHTML+="<div id='commands-container' class='genericcontainer'>";
tableHTML+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"PolicyConfig.ToggleCommands(this);\">View Commands</a/></div>";
tableHTML+="<div id='commands'></div></div>";
}
tableHTML += "</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
var vmPtype = document.getElementsByName("ptype")[0];
if(vmPtype)
WebUtil.sortOptions(vmPtype);
initFTbl();
}
this.getLocalRouteHTML = function () {
var roleListObj = PolicyConfig.getRoleList();
var routAccessListArr = [];
routAccessListArr = PolicyConfig.getRoutAccessLists();
var tableHTML = "";
tableHTML += '<div class="genericcontainer"><div class="containerheader"><h3>Routing Policy</h3></div>'
tableHTML += '<table class="datatable"><tbody><tr><td  style="width:125px;">User Role</td><td>';
tableHTML += '<select onchange="PolicyConfig.addNewRole(this);"  id="selectUserRole" ><option value=""></option>';
var selected = "";
for (var key in roleListObj) {
tableHTML += '<option '+selected+' value="'+roleListObj[key].name+'" >'+roleListObj[key].name+'</option>';
}
tableHTML +='</select><input type="text" style="display:none" id="addNewRoleInput"></td></tr><tr><td style="width:125px;">Route Name</td><td><select  id="selectRouteName"><option value=""></option>';
for (var i = routAccessListArr.length - 1; i >= 0; i--) {
tableHTML += '<option value="'+routAccessListArr[i]+'">'+routAccessListArr[i]+'</option>'
}
tableHTML +='</select></td></tr></tbody></table></div>';
return tableHTML;
}
this.addNewRole = function (ele) {
selectedValue = ele.options[ele.selectedIndex].value;
inputEle = document.getElementById("addNewRoleInput")
if(selectedValue == "addNewUserRole") {
WebUtil.show ("addNewRoleInput", true);
}else{
WebUtil.show ("addNewRoleInput", false);
}
}
this.getRoleList = function() {
this.roleInfo = new Array();
var xDoc =
WebUtil.execXml(WebUtil.execCommandContextXml + "?show rights");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode))
{
alert("Error getting role information:" +
WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var tableNode = dataNode.childNodes[0];
var bwContractRegExp = new RegExp("Up:(.*),Dn:(.*)");
for (n = 1; n < tableNode.childNodes.length; n++)
{
var bwContract = new Array();
var BwContractMode = new Array();
var roleName =
tableNode.childNodes[n].childNodes[0].firstChild;
if (roleName == null)
roleName = 'Invalid';
else
roleName = roleName.nodeValue;
var type = JsspCore.trim(tableNode.childNodes[n].childNodes[4].firstChild.nodeValue);
var length = this.roleInfo.length;
this.roleInfo[length] = new Object();
this.roleInfo[length].name = roleName;
this.roleInfo[length].type = type;
}
return this.roleInfo;
}
this.getRoutAccessLists = function(sessionAcl) {
var acls = new Array();
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)){
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +"?show route-access-list");
var dataNode = null;
if (xDoc != null)
dataNode =  WebUtil.parseCliTable(xDoc);
var len = dataNode[0].rows.length;
for (var i = 0;i<len;i++) {
if(dataNode[0].rows[i][0]) {
acls[acls.length]=JsspCore.trim(dataNode[0].rows[i][0]);
}
}
}
return acls;
}
this.setCurrentSessionAcl = function(pName){
this.sessionAcl =  new Object();
var start = 0;
var end = this.sessionAcls.length;
for (n = start; n < this.sessionAcls.length && n < end; n++)
{
if (this.sessionAcls[n].name == WebUtil.decodeUiValue(pName))
{
this.sessionAcl = this.sessionAcls[n];
break;
}
}
}
this.validateNewAppName = function (value, name) {
if(value.length < 1) {
alert ("Enter a valid "+name);
return true;
}
var patt = /\s/g;
var res = patt.test(value);
if(res) {
alert ("Enter a valid "+name+" without space");
}
return res;
}
this.onChangePolicyType = function(pName, copyPolicy) {
var vm = WebUtil.show ("AddFilterUI", false);
var ptype = document.getElementsByName("ptype")[0].value;
var vm    = document.getElementById("filterTable");
var str   = "";
switch(ptype) {
case "eth":
str = EthPolicyConfig.showEthCfg(null);
break;
case "mac":
str = MacPolicyConfig.showMacCfg();
break;
case "extended":
str = ExtndPolicyConfig.showExtndCfg();
break;
case "qinq":
str = QinQPolicyConfig.showQinqCfg();
break;
case "standard":
str = StdPolicyConfig.showStdCfg();
break;
case "geolocation":
str = GeolocPolicyConfig.showGeolocCfg();
break;
case "route":
str = this.getFilterRouterTableHTML(pName, copyPolicy);
break;
case "session":
default:
str = this.getFilterTableHTML(pName, copyPolicy);
break;
}
vm.innerHTML = str;
}
this.cancelAddFilter = function ()
{
WebUtil.show ("AddFilterUI", false);
}
this.onAddFilter = function ()
{
var source = '';
var dest = '';
var service = '';
var action = '';
var log = '';
var mirror = '';
var queue = '';
var ipVersion = document.getElementsByName('ip-version')[0].value;
var vmsrc = document.getElementsByName ('src')[0];
if((ipVersion == "ipv6") && (vmsrc.value == "localip")) {
alert("'" + vmsrc.value + "' cannot be used for IPv6 ACL");
return;
}
if (vmsrc.value == 'any') {
source = 'any'
} else if (vmsrc.value == 'user') {
source = 'user'
} else if (vmsrc.value == 'localip') {
source = 'localip'
} else if (vmsrc.value == 'host') {
var vm = document.getElementsByName ('srchostip')[0];
var vers=(ipVersion == "ipv4")?"v4":"v6";
if(JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Source Host IP Address.");
vm.select();
return;
}
source = 'host ' + vm.value;
} else if (vmsrc.value == 'network') {
var vm = document.getElementsByName ('sip')[0];
var vers=(ipVersion == "ipv4")?"v4":"v6";
if(JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Source Network IP Address.");
vm.select();
return;
}
source = 'network ' + vm.value;
vm = document.getElementsByName ('srcnetmask')[0];
if(vers=="v4") {
if(JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Source Network Mask.");
vm.select();
return;
}
source += " "+vm.value;
} else {
if(vm.value!=""){
if(isNaN(vm.value)) {
alert("Invalid Input for Source Network Mask.");
vm.select();
return;
} else if (vm.value < 1 || vm.value >128) {
alert("Invalid Input for Source Network Mask.");
vm.select();
return;
}
} else {
alert("Invalid Input for Source Network Mask.");
vm.select();
return;
}
source += "/"+vm.value;
}
} else if (vmsrc.value == 'alias') {
var vm = document.getElementsByName ('srcalias')[0];
source += vm.value;
}
vmsrc = document.getElementsByName ('dest')[0];
if((ipVersion == "ipv6") && (vmsrc.value == "localip")) {
alert("'" + vmsrc.value + "' cannot be used for IPv6 ACL");
return;
}
if (vmsrc.value == 'any') {
dest = "any";
} else if (vmsrc.value == 'user') {
dest = "user";
} else if (vmsrc.value == 'localip') {
dest = 'localip'
} else if (vmsrc.value == 'host') {
var vm = document.getElementsByName ('dsthostip')[0];
var vers=(ipVersion == "ipv4")?"v4":"v6";
if(JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Destination Host IP Address.");
vm.select();
return;
}
dest = "host " + vm.value;
} else if (vmsrc.value == 'network') {
var vm = document.getElementsByName ('dip')[0];
var vers=(ipVersion == "ipv4")?"v4":"v6";
if(JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Destination Network IP Address.");
vm.select();
return;
}
dest = "network " + vm.value;
vm = document.getElementsByName ('dstnetmask')[0];
if(vers=="v4") {
if(JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Destination Network Mask.");
vm.select();
return;
}
dest += " " + vm.value;
} else {
if(vm.value!=""){
if(isNaN(vm.value)) {
alert("Invalid Input for Destination Network Mask.");
vm.select();
return;
} else if (vm.value < 1 || vm.value >128) {
alert("Invalid Input for Destination Network Mask.");
vm.select();
return;
}
} else {
alert("Invalid Input for Destination Network Mask.");
vm.select();
return;
}
dest += "/" + vm.value;
}
} else if (vmsrc.value == 'alias') {
var vm = document.getElementsByName ('dstalias')[0];
dest = vm.value;
}
var intRegexp = new RegExp("^[0-9]+$");
var vmservice = document.getElementsByName ('service')[0];
if (vmservice.value == 'any')
service = "any";
else if ((vmservice.value == 'tcp') || (vmservice.value == 'udp'))
{
var ipVersion = document.getElementsByName('ip-version')[0].value;
var vers=(ipVersion == "ipv4")?"v4":"v6";
service = vmservice.value;
var tuServiceOption="tuSrvSource";
if(vers=="v6") {
tuServiceOption="tuSrvPort";
}else{
var tuService=document.getElementsByName ('tuServiceOption')[0];
if(tuService.checked)
tuServiceOption="tuSrvPort";
}
if(tuServiceOption=="tuSrvPort"){
var port1 = document.getElementsByName ('port1')[0];
if(vers=="v6") {
port1=document.getElementsByName ('port11')[0];
}
if(!port1.value.match(intRegexp) || !(port1.value >= 0 && port1.value <= 65535)) {
alert("Invalid input for Min. Port\nRange: 0-65535");
port1.select();
return;
}
var port2 = document.getElementsByName ('port2')[0];
if(vers=="v6") {
port2= document.getElementsByName ('port22')[0];
}
if(!port2.value.match(intRegexp) || !(port2.value >= 0 && port2.value <= 65535)) {
alert("Invalid input for Max. Port\nRange: 0-65535");
port2.select();
return;
}
if(parseInt(port1.value) > parseInt(port2.value)) {
alert("First port of range should be less than the last");
port1.select();
return;
}
service += " " + port1.value;
service += " " + port2.value;
}else{
var tuServSrc = document.getElementsByName ('tuServSrc')[0];
if(!tuServSrc.value.match(intRegexp) || !(tuServSrc.value >= 0 && tuServSrc.value <= 65535)) {
alert("Invalid input for source\nRange: 0-65535");
tuServSrc.select();
return;
}
var tuServcDest = document.getElementsByName ('tuServcDest')[0];
if(!tuServcDest.value.match(intRegexp) || !(tuServcDest.value >= 0 && tuServcDest.value <= 65535)) {
alert("Invalid input for destination\nRange: 0-65535");
tuServcDest.select();
return;
}
service += " " +"source "+ tuServSrc.value;
service += " dest " + tuServcDest.value;
}
}
else if (vmservice.value == 'service')
{
var vm = document.getElementsByName ('servicename')[0];
var index=vm.value.indexOf(' (');
if(index==-1)
service += " " + vm.value;
else
service += " " + vm.value.substring(0,index);
}
else if (vmservice.value == 'application')
{
var vm = document.getElementsByName ("appname")[0];
var index=vm.value.indexOf(' (');
if(index==-1)
service += " app " + vm.value;
else
service += " app " + vm.value.substring(0,index);
}
else if (vmservice.value == 'application category')
{
var vm = document.getElementsByName ('appCatName')[0];
var index=vm.value.indexOf(' (');
if(index==-1)
service += " appcategory " + vm.value;
else
service += " appcategory " + vm.value.substring(0,index);
}
else if (vmservice.value == 'web category/reputation')
{
var vm = document.getElementsByName ('webCatName')[0].value;
var vm1 = document.getElementsByName ('webreputationName')[0].value;
if(vm == "--Select--" && vm1 == "--Select--" ){
alert("Please select Web Category/Reputation");
return;
}
if(vm != "--Select--") {
service += " web-cc-category " + vm;
}
if(vm1 != "--Select--") {
service += " web-cc-reputation " + vm1;
}
}
else
{
var vm = document.getElementsByName ('serprotonum')[0];
if(!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 255) {
alert("Invalid input for IP Protocol.\nRange: 0-255");
vm.select();
return;
}
service += " " + vm.value;
}
var vmaction = document.getElementsByName ('action')[0];
var vaction = vmaction.value;
if (vaction == "redirect-esi" )
{
vaction = "redirect";
}
action += vaction;
if (vmaction.value == 'src-nat' || vmaction.value == 'dual-nat')
{
var vm = document.getElementsByName ('natpool')[0];
if (vm.value.length != 0) {
action += " pool \"" + vm.value + "\"";
}
}
if (vmaction.value == 'dst-nat' || vmaction.value == 'route dst-nat') {
var dstOptionObj = document.getElementById('dstOption');
if(dstOptionObj!=null && dstOptionObj.value == "IP") {
var vm = document.getElementsByName ('ipaddr')[0];
if(vm!=null && vm.value.length>0)
action += " ip " + vm.value;
vm = document.getElementsByName ('port')[0];
if(vm && vm.value.length && (!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 65535)) {
alert("Invalid input for Action Port.\nRange: 0-65535");
vm.select();
return;
} else {
action += " " + vm.value;
}
} else if(dstOptionObj!=null && dstOptionObj.value == "Name") {
var vm = document.getElementsByName ('dstNameInput')[0];
if(vm!=null && vm.value.length>0)
action += " name " + "'" + vm.value + "'";
vm = document.getElementsByName ('NamePort')[0];
if(vm && vm.value.length && (!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 65535)) {
alert("Invalid input for Action Port.\nRange: 0-65535");
vm.select();
return;
} else {
action += " " + vm.value;
}
}
}
if (vmaction.value == 'dual-nat')
{
vm = document.getElementsByName ('dualport')[0];
if(vm && vm.value && (!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 65535)) {
alert("Invalid input for Action Dual NAT Port.\nRange: 0-65535");
vm.select();
return;
} else {
action += (vm && vm.value)?" " + vm.value:"";
}
}
else if (vmaction.value == 'redirect-esi')
{
var vm = document.getElementsByName ('esigroup')[0];
var vm2 = document.getElementsByName ('opcoded')[0];
var vm3 = document.getElementsByName ('esi_natpool')[0];
if (vm.value == "")
{
alert("Please specify an ESI group for redirection.");
return;
}
action += " esi-group \"" + vm.value + "\" direction " + vm2.value;
if(vm3.value != "")
action += "  src-nat pool \""+vm3.value+"\" ";
}
else if (vmaction.value == 'redirect')
{
var vm = document.getElementsByName ('opcodet')[0];
if(!vm.value.match(intRegexp) || vm.value < 1 || vm.value > 2147483647) {
alert("Invalid input for Action Redirect to Tunnel.\nRange: 1-2147483647");
vm.select();
return;
}
action += " tunnel " + vm.value;
}
else if (vmaction.value == 'redirect tunnel-group')
{
var vm = document.getElementsByName ('opcodetgrp')[0];
if(vm.value==""){
alert("Select tunnel-group");
return;
}
action += " "+"\""+vm.value+"\"";
}
else if(vmaction.value == 'route')
{
var vm = document.getElementsByName ('src-nats')[0];
if(vm.checked){
action += " src-nat";
}
}
var lg=document.getElementsByName('log')[0];
if(lg.checked)
log = "Yes";
var mr=document.getElementsByName('mirror')[0];
if(mr.checked)
mirror = "Yes";
var qu = document.getElementsByName ('queue');
if (qu[0].checked)
queue = "low";
if (qu[1].checked)
queue = "high";
var tr=document.getElementsByName('timeranges')[0].value;
var disscan=document.getElementsByName('arm_scanning')[0];
var blist=document.getElementsByName('blist')[0];
if(blist.checked)
blist="Yes";
else
blist="No";
var classifyMedia = document.getElementsByName('classifyMedia')[0].checked ? "Yes" : "";
var tos=document.getElementsByName('tos')[0].value;
var dot1p=document.getElementsByName('dot1p')[0].value;
var len = this.sessionAcl.aces.length;
this.sessionAcl.aces[len] = new Object ();
this.sessionAcl.aces[len].ipVersion = (ipVersion == 'ipv6')?ipVersion:"";
this.sessionAcl.aces[len].sessiontype = (ipVersion == 'ipv6')?6:4;
this.sessionAcl.aces[len].source = source;
this.sessionAcl.aces[len].dest = dest;
this.sessionAcl.aces[len].service = service;
this.sessionAcl.aces[len].action = action;
this.sessionAcl.aces[len].log = log;
this.sessionAcl.aces[len].mirror = mirror;
this.sessionAcl.aces[len].queue = queue;
this.sessionAcl.aces[len].tos = tos;
this.sessionAcl.aces[len].dot1p = dot1p;
this.sessionAcl.aces[len].disscan = (disscan.checked) ? "Yes" : "No";
this.sessionAcl.aces[len].blist = blist;
this.sessionAcl.aces[len].classifyMedia = classifyMedia;
this.sessionAcl.aces[len].timerange = tr;
this.sessionAcl.aces[len].justadded = false;
this.sessionAcl.aces[len].newfl = true;
var prio=1;
var ptypeSel = document.getElementsByName('ptype')[0];
if(!(ptypeSel == undefined))
ptypeSel.disabled = false;
for(n=0;n<this.sessionAcl.aces.length;n++) {
if(this.sessionAcl.aces[n]==null) continue;
if(!(ptypeSel == undefined))
ptypeSel.disabled = true;
if(prio<=this.sessionAcl.aces[n].prio)
prio=parseInt(this.sessionAcl.aces[n].prio)+1;
}
this.sessionAcl.aces[len].prio = prio;
var vm = document.getElementById ('ftable');
var row=vm.insertRow(vm.childNodes[0].childNodes.length-1);
row.id="rs"+len;
row.onclick = function() { PolicyConfig.selectFilterRow(this,len); };
var cell1=row.insertCell(0);
cell1.id="r"+len+"c0";
cell1.innerHTML=(ipVersion == 'ipv6')?'IPv6':"IPv4";
var cell1=row.insertCell(1);
cell1.id="r"+len+"c1";
cell1.innerHTML=this.sessionAcl.aces[len].source;
var cell2=row.insertCell(2);
cell2.id="r"+len+"c2";
cell2.innerHTML=this.sessionAcl.aces[len].dest;
var cell3=row.insertCell(3);
cell3.id="r"+len+"c3";
cell3.innerHTML=this.sessionAcl.aces[len].service;
var cell4=row.insertCell(4);
cell4.id="r"+len+"c4";
cell4.innerHTML=this.sessionAcl.aces[len].action;
var actionView=this.sessionAcl.aces[len].action;
if(actionView.indexOf("redirect tunnel-group")==0){
actionView="redirect tunnel-group "+ document.getElementsByName ('opcodetgrp')[0].value;
cell4.innerHTML=actionView;
}
var cell5=row.insertCell(5);
cell5.id="r"+len+"c5";
cell5.innerHTML=this.sessionAcl.aces[len].log;
var cell6=row.insertCell(6);
cell6.id="r"+len+"c6";
cell6.innerHTML=this.sessionAcl.aces[len].mirror;
var cell7=row.insertCell(7);
cell7.id="r"+len+"c7";
cell7.innerHTML=this.sessionAcl.aces[len].queue;
var cell8 = row.insertCell(8);
cell8.id = "r" + len + "c8";
cell8.innerHTML = this.sessionAcl.aces[len].timerange;
var cell9 = row.insertCell(9);
cell9.id = "r" + len + "c9";
cell9.innerHTML = this.sessionAcl.aces[len].disscan;
var cell10 = row.insertCell(10);
cell10.id = "r" + len + "c10";
cell10.innerHTML = this.sessionAcl.aces[len].blist;
var cell11 = row.insertCell(11);
cell11.id = "r" + len + "c11";
cell11.innerHTML = this.sessionAcl.aces[len].classifyMedia;
var cell12 = row.insertCell(12);
cell12.id = "r" + len + "c11";
cell12.innerHTML = this.sessionAcl.aces[len].tos;
var cell13 = row.insertCell(13);
cell13.id = "r" + len + "c12";
cell13.innerHTML = this.sessionAcl.aces[len].dot1p;
WebUtil.show ("AddFilterUI", false);
if(document.getElementById('ftable'))
initFTbl();
}
this.onRouterAddFilter = function ()
{
var source = '';
var dest = '';
var service = '';
var action = '';
var ipVersion = document.getElementsByName('ip-version')[0].value;
var vmsrc = document.getElementsByName ('src')[0];
if((ipVersion == "ipv6") && (vmsrc.value == "localip")) {
alert("'" + vmsrc.value + "' cannot be used for IPv6 ACL");
return;
}
if (vmsrc.value == 'any') {
source = 'any'
} else if (vmsrc.value == 'user') {
source = 'user'
} else if (vmsrc.value == 'localip') {
source = 'localip'
} else if (vmsrc.value == 'host') {
var vm = document.getElementsByName ('srchostip')[0];
var vers=(ipVersion == "ipv4")?"v4":"v6";
if(JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Source Host IP Address.");
vm.select();
return;
}
source = 'host ' + vm.value;
} else if (vmsrc.value == 'network') {
var vm = document.getElementsByName ('sip')[0];
var vers=(ipVersion == "ipv4")?"v4":"v6";
if(JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Source Network IP Address.");
vm.select();
return;
}
source = 'network ' + vm.value;
vm = document.getElementsByName ('srcnetmask')[0];
if(vers=="v4") {
if(JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Source Network Mask.");
vm.select();
return;
}
source += " "+vm.value;
} else {
if(vm.value!=""){
if(isNaN(vm.value)) {
alert("Invalid Input for Source Network Mask.");
vm.select();
return;
} else if (vm.value < 1 || vm.value >128) {
alert("Invalid Input for Source Network Mask.");
vm.select();
return;
}
} else {
alert("Invalid Input for Source Network Mask.");
vm.select();
return;
}
source += "/"+vm.value;
}
} else if (vmsrc.value == 'alias') {
var vm = document.getElementsByName ('srcalias')[0];
source += vm.value;
}
vmsrc = document.getElementsByName ('dest')[0];
if((ipVersion == "ipv6") && (vmsrc.value == "localip")) {
alert("'" + vmsrc.value + "' cannot be used for IPv6 ACL");
return;
}
if (vmsrc.value == 'any') {
dest = "any";
} else if (vmsrc.value == 'user') {
dest = "user";
} else if (vmsrc.value == 'localip') {
dest = 'localip'
} else if (vmsrc.value == 'host') {
var vm = document.getElementsByName ('dsthostip')[0];
var vers=(ipVersion == "ipv4")?"v4":"v6";
if(JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Destination Host IP Address.");
vm.select();
return;
}
dest = "host " + vm.value;
} else if (vmsrc.value == 'network') {
var vm = document.getElementsByName ('dip')[0];
var vers=(ipVersion == "ipv4")?"v4":"v6";
if(JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Destination Network IP Address.");
vm.select();
return;
}
dest = "network " + vm.value;
vm = document.getElementsByName ('dstnetmask')[0];
if(vers=="v4") {
if(JsspCore.trim(WebUtil.validateIP(vm.value, vers))) {
alert("Invalid Input for Destination Network Mask.");
vm.select();
return;
}
dest += " " + vm.value;
} else {
if(vm.value!=""){
if(isNaN(vm.value)) {
alert("Invalid Input for Destination Network Mask.");
vm.select();
return;
} else if (vm.value < 1 || vm.value >128) {
alert("Invalid Input for Destination Network Mask.");
vm.select();
return;
}
} else {
alert("Invalid Input for Destination Network Mask.");
vm.select();
return;
}
dest += "/" + vm.value;
}
} else if (vmsrc.value == 'alias') {
var vm = document.getElementsByName ('dstalias')[0];
dest = vm.value;
}
var intRegexp = new RegExp("^[0-9]+$");
var vmservice = document.getElementsByName ('service')[0];
if (vmservice.value == 'any')
service = "any";
else if ((vmservice.value == 'tcp') || (vmservice.value == 'udp'))
{
var ipVersion = document.getElementsByName('ip-version')[0].value;
var vers=(ipVersion == "ipv4")?"v4":"v6";
service = vmservice.value;
var tuServiceOption="tuSrvSource";
if(vers=="v6") {
tuServiceOption="tuSrvPort";
}else{
var tuService=document.getElementsByName ('tuServiceOption')[0];
if(tuService.checked)
tuServiceOption="tuSrvPort";
}
if(tuServiceOption=="tuSrvPort"){
var port1 = document.getElementsByName ('port1')[0];
if(vers=="v6") {
port1=document.getElementsByName ('port11')[0];
}
if(!port1.value.match(intRegexp) || !(port1.value >= 0 && port1.value <= 65535)) {
alert("Invalid input for Min. Port\nRange: 0-65535");
port1.select();
return;
}
var port2 = document.getElementsByName ('port2')[0];
if(vers=="v6") {
port2= document.getElementsByName ('port22')[0];
}
if(!port2.value.match(intRegexp) || !(port2.value >= 0 && port2.value <= 65535)) {
alert("Invalid input for Max. Port\nRange: 0-65535");
port2.select();
return;
}
if(port1.value > port2.value) {
alert("First port of range should be less than the last");
port1.select();
return;
}
service += " " + port1.value;
service += " " + port2.value;
}else{
var tuServSrc = document.getElementsByName ('tuServSrc')[0];
if(!tuServSrc.value.match(intRegexp) || !(tuServSrc.value >= 0 && tuServSrc.value <= 65535)) {
alert("Invalid input for source\nRange: 0-65535");
tuServSrc.select();
return;
}
var tuServcDest = document.getElementsByName ('tuServcDest')[0];
if(!tuServcDest.value.match(intRegexp) || !(tuServcDest.value >= 0 && tuServcDest.value <= 65535)) {
alert("Invalid input for destination\nRange: 0-65535");
tuServcDest.select();
return;
}
service += " " +"source "+ tuServSrc.value;
service += " dest " + tuServcDest.value;
}
}
else if (vmservice.value == 'service')
{
var vm = document.getElementsByName ('servicename')[0];
var index=vm.value.indexOf(' (');
if(index==-1)
service += " " + vm.value;
else
service += " " + vm.value.substring(0,index);
}
else if (vmservice.value == 'application')
{
var vm = document.getElementsByName ("appname")[0];
var index=vm.value.indexOf(' (');
if(index==-1)
service += " app " + vm.value;
else
service += " app " + vm.value.substring(0,index);
}
else if (vmservice.value == 'application category')
{
var vm = document.getElementsByName ('appCatName')[0];
var index=vm.value.indexOf(' (');
if(index==-1)
service += " appcategory " + vm.value;
else
service += " appcategory " + vm.value.substring(0,index);
}
else
{
var vm = document.getElementsByName ('serprotonum')[0];
if(!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 255) {
alert("Invalid input for IP Protocol.\nRange: 0-255");
vm.select();
return;
}
service += " " + vm.value;
}
var vmaction = document.getElementsByName ('action')[0];
var vaction = vmaction.value;
action += vaction;
if (vmaction.value == 'forward position')
{
vm = document.getElementById ('forwardRegularlyInput');
if(vm && vm.value && (!vm.value.match(intRegexp) || vm.value < 1 || vm.value > 2000)) {
alert("Invalid input for Forward regulary position.\nRange: 1-2000");
vm.select();
return;
} else {
if (vm.value) {
action += " " + vm.value;
} else {
action = "forward";
}
}
}
else if (vmaction.value == 'route ipsec-map')
{
var vmValue = WebUtil.trimString(document.getElementById('nameofipsecmap').value);
var vm2 = document.getElementById('ipsecmapPrority');
if (vmValue == ""){
alert("Please specify ipsec-map name.");
return;
}
if ( vm2.value && (isNaN(Number(vm2.value)) || vm2.value < 1 || vm2.value > 2000)) {
alert("Invalid input for Forward to ipsec-map position.\nRange: 1-2000");
vm2.select();
return;
}
if (vm2.value) {
action += " \"" + vmValue + "\" " +" position "+vm2.value;
} else {
action += " \"" + vmValue + "\" ";
}
}
else if (vmaction.value == 'route next-hop-list') {
var vmValue = WebUtil.trimString(document.getElementById('nameofnexthoplist').value);
var vm2 = document.getElementById('nexthoplistPosition');
if (vmValue == ""){
alert("Please specify next-hop-list name.");
return;
}
if (vm2.value != "" ) {
if (isNaN(parseInt(vm2.value)) || vm2.value < 1 || vm2.value > 2000) {
alert("Invalid input for Forward to next-hop-list position.\nRange: 1-2000");
vm2.select();
return;
}
action += " \"" + vmValue + "\" position " + vm2.value;
} else {
action += " \"" + vmValue + "\"";
}
}
else if (vmaction.value == 'route tunnel')
{
var vm = document.getElementsByName ('opcodet')[0];
var vm2 = document.getElementById('tunnelIDPosition');
if(isNaN(parseInt(vm.value)) || vm.value < 1 || vm.value > 2147483647) {
alert("Invalid input for Tunnel Id.\nRange: 1-2147483647");
vm.select();
return;
}
if (vm2.value != "" ) {
if (isNaN(Number(vm2.value)) || vm2.value < 1 || vm2.value > 2000) {
alert("Invalid input for Tunnel Id position.\nRange: 1-2000");
vm2.select();
return;
}
action += " \"" + vm.value + "\" position " + vm2.value;
} else {
action += " \"" + vm.value + "\"";
}
}
else if (vmaction.value == 'route tunnel-group')
{
var vm = document.getElementsByName ('opcodetgrp')[0];
var vm2 = document.getElementById('tunnelGrpPosition');
if(vm.value==""){
alert("Select tunnel-group");
return;
}
if (vm2.value != "" ) {
if (isNaN(Number(vm2.value)) || vm2.value < 1 || vm2.value > 2000) {
alert("Invalid input for Tunnel Group position.\nRange: 1-2000");
vm2.select();
return;
}
action += " \"" + vm.value + "\" position " + vm2.value;
} else {
action += " \"" + vm.value + "\"";
}
}
var len = this.sessionAcl.aces.length;
this.sessionAcl.aces[len] = new Object ();
this.sessionAcl.aces[len].ipVersion = (ipVersion == 'ipv6')?ipVersion:"";
this.sessionAcl.aces[len].sessiontype = (ipVersion == 'ipv6')?6:4;
this.sessionAcl.aces[len].source = source;
this.sessionAcl.aces[len].dest = dest;
this.sessionAcl.aces[len].service = service;
this.sessionAcl.aces[len].action = action;
this.sessionAcl.aces[len].justadded = false;
this.sessionAcl.aces[len].newfl = true;
var prio=1;
var ptypeSel = document.getElementsByName('ptype')[0];
if(!(ptypeSel == undefined))
ptypeSel.disabled = false;
for(n=0;n<this.sessionAcl.aces.length;n++) {
if(this.sessionAcl.aces[n]==null) continue;
if(!(ptypeSel == undefined))
ptypeSel.disabled = true;
if(prio<=this.sessionAcl.aces[n].prio)
prio=parseInt(this.sessionAcl.aces[n].prio)+1;
}
this.sessionAcl.aces[len].prio = prio;
var vm = document.getElementById ('ftable');
var row=vm.insertRow(vm.childNodes[0].childNodes.length-1);
row.id="rs"+len;
row.onclick = function() { PolicyConfig.selectFilterRow(this,len); };
var cell1=row.insertCell(0);
cell1.id="r"+len+"c0";
cell1.innerHTML=(ipVersion == 'ipv6')?'IPv6':"IPv4";
var cell1=row.insertCell(1);
cell1.id="r"+len+"c1";
cell1.innerHTML=this.sessionAcl.aces[len].source;
var cell2=row.insertCell(2);
cell2.id="r"+len+"c2";
cell2.innerHTML=this.sessionAcl.aces[len].dest;
var cell3=row.insertCell(3);
cell3.id="r"+len+"c3";
cell3.innerHTML=this.sessionAcl.aces[len].service;
var cell4=row.insertCell(4);
cell4.id="r"+len+"c4";
cell4.innerHTML=this.sessionAcl.aces[len].action;
var actionView=this.sessionAcl.aces[len].action;
if(actionView.indexOf("redirect tunnel-group")==0){
actionView="redirect tunnel-group "+ document.getElementsByName ('opcodetgrp')[0].value;
cell4.innerHTML=actionView;
}
WebUtil.show ("AddFilterUI", false);
if(document.getElementById('ftable'))
initFTbl();
}
this.select_esi_group = function()
{
var eg = document.getElementsByName('opcodeg')[0];
for (var i = 0; i < eg.options.length; i++)
{
if (eg.options[i].selected)
{
var gn = eg.options[i].value;
document.getElementsByName('esigroup')[0].value = gn;
break;
}
}
}
this.fill_group_select = function(val)
{
var vm = document.getElementsByName('opcodeg')[0];
var dirs = Array("both", "forward", "reverse");
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show esi groups");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode))
{
alert("Error getting ESI group configuration:" + WebUtil.isError
(dataNode));
WebUtil.stopWait();
return ;
}
var tableNode = dataNode.childNodes[0];
for (k = 1; k < tableNode.childNodes.length; k++){
var groupname = tableNode.childNodes[k].childNodes[0].firstChild.nodeValue;
vm.options[vm.options.length] = new Option(groupname, groupname);
if (groupname == val){
vm.selectedIndex = k - 1;
}
}
vm = document.getElementsByName('opcoded')[0];
for (k = 0; k < dirs.length; k++) {
vm.options[vm.options.length] = new Option(dirs[k], dirs[k]);
}
vm.selectedIndex = 0;
}
this.addRouterFilter = function ()
{
var ptypeSel = document.getElementsByName('ptype')[0];
if (ptypeSel!=null)
this.sessionAcl.type=ptypeSel.value;
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show netservice");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting services");
}
var services = new Array ();
if (dataNode != null)
{
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++)
{
var service=tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var strType= (tableNode.childNodes[n].childNodes[4].hasChildNodes()) ? tableNode.childNodes[n].childNodes[4].firstChild.nodeValue : "";
if (this.sessionAcl.type=="v6-sess" && this.voipSvcMap[service]!=null)
continue;
if(strType.match("not editable"))
continue;
service+=" ("+tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
service+=" "+tableNode.childNodes[n].childNodes[2].firstChild.nodeValue+")";
services[services.length] = service;
}
}
for(n=0;n<PolicyConfig.newServices.length;n++)
services[services.length] =
PolicyConfig.newServices[n].name;
var appCLIArr = ["show dpi application all","show dpi application custom-app all"];
var apps = new Array ();
for(var i=0;i<appCLIArr.length;i++){
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +"?"+appCLIArr[i]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
alert ("Error getting applicatons");
}
if (dataNode != null) {
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++) {
if(tableNode.childNodes[n].childNodes[0] != undefined){
var app=tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
apps[apps.length] = app;
}
}
}
}
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show dpi application category all");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting applicaton categories");
}
var appcategories = new Array ();
if (dataNode != null)
{
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++)
{
var appcategory=tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
appcategories[appcategories.length] = appcategory;
}
this.appcategories = appcategories;
}
xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show netdestination");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting destinations");
}
var destinations = new Array ();
if (dataNode != null){
var datand = dataNode.getElementsByTagName("data");
var ndvalue = "";var destname = "";
for (var i = 0; i < datand.length ; i++){
ndvalue = (datand[i].firstChild)?datand[i].firstChild.nodeValue:"";
if (ndvalue.match("Name:")){
destname = WebUtil.trimString(ndvalue.split(":")[1]);
if(destname.match(new RegExp("(.*) [(]invert")))
destname=RegExp.$1;
else if(destname.match(new RegExp("(.*)\nDescription")))
destname=RegExp.$1;
if ((this.selectedIpVer == "ipv6") && (destname == "localip"))
continue;
destinations[destinations.length] = destname;
}
}
}
for(n=0;n<PolicyConfig.newDestinations.length;n++)
destinations[destinations.length] =
PolicyConfig.newDestinations[n].name;
xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show ip nat pool");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting nat pools");
}
var natpools = new Array ();
if (dataNode != null)
{
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++)
{
natpools[natpools.length] =
tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
}
}
for(n=0;n<PolicyConfig.newPools.length;n++)
natpools[natpools.length] =
PolicyConfig.newPools[n].name;
for(n=0;n<PolicyConfig.newPools.length;n++)
natpools[natpools.length] =
PolicyConfig.newPools[n].name;
var ipversionHTML = "";
ipversionHTML+= "<select name='ip-version' id='ip-version' onchange='PolicyConfig.ChangeSessionParam ()'>";
ipversionHTML+= "<option value='ipv4' " + ((this.selectedIpVer == 'ipv4')?'selected':'') + ">IPv4</option>";
ipversionHTML+= "<option value='ipv6' " + ((this.selectedIpVer == 'ipv6')?'selected':'') + ">IPv6</option>";
ipversionHTML+= "</select>";
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?show tunnel-group");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting tunnel group data");
}
var tunnelgrps = new Array ();
if (dataNode != null)
{
var row=dataNode.childNodes[0].childNodes;
for(var i=1; i<row.length; i++) {
var nodeStr = (row[i].hasChildNodes())? row[i].childNodes[0].childNodes[0].nodeValue : "";
if(nodeStr!="")
tunnelgrps.push(WebUtil.trimString(nodeStr));
}
}
var sourceHTML =
"<select name='src" +
"' onChange='PolicyConfig.onSourceChange()'><option value='any'>any</option><option value='user'>user</option><option value='host'>host</option><option value='localip'>localip</option><option value='network'>network</option><option value='alias'>alias</option></select>";
sourceHTML +=
"<div id='srchostipdiv" +
"' style='display:none'>Host IP<input name='srchostip' length='1'></div>";
sourceHTML +=
"<div id='srcnetworkdiv" +
"' style='display:none'><table class='layouttable'><tr><td>Host IP</td><td><input name='sip' length='1'></td></tr>";
sourceHTML +=
"<tr><td>Mask</td><td><input name='srcnetmask' length='1'></td></tr></table></div>";
sourceHTML +=
"<div id='srcaliasdiv" +
"' style='display:none'>alias <select name='srcalias' length='1'><option value='alias1'>alias1</option><option value='alias2'>alias2</option><option value='alias3'>alias3</option></select> <input type='button' class='button' value='New' OnClick='PolicyConfig.newDestination=null;PolicyConfig.AddNewDestination("+true+","+true+")'> </div>";
var destHTML =
"<select name='dest" +
"' onChange='PolicyConfig.onDestinationChange()'><option value='any'>any</option><option value='user'>user</option><option value='host'>host</option><option value='localip'>localip</option><option value='network'>network</option><option value='alias'>alias</option></select>";
destHTML +=
"<div id='dsthostipdiv" +
"' style='display:none'>Host IP <input name='dsthostip' length='1'></div>";
destHTML +=
"<div id='dstnetworkdiv" +
"' style='display:none'><table class='layouttable'><tr><td>Host IP</td><td><input name='dip' length='1'></td></tr><tr><td>Mask</td><td><input name='dstnetmask' length='1'></td></tr></table></div>";
destHTML +=
"<div id='dstaliasdiv" +
"' style='display:none'>alias <select name='dstalias' length='1'><option value='alias1'>alias1</option><option value='alias2'>alias2</option><option value='alias3'>alias3</option></select> <input type='button' class='button' value='New' OnClick='PolicyConfig.AddNewDestination("+true+","+false+")'> </div>";
var serviceHTML =
"<select name='service'" +
"' onChange='PolicyConfig.onServiceChange(\""+ this.sessionAcl.type+"\")'><option value='any'>any</option><option value='tcp'>tcp</option><option value='udp'>udp</option><option value='service'>service</option><option value='protocol'>protocol</option><option value='application'>Application</option><option value='application category'>Application category</option></select>";
serviceHTML +=
"<div id='servicedivip4" +
"' style='display:none'><table class='layouttable'><tr><td>Min Port</td><td><input name='port11' length='1'></td></tr><tr><td>Max Port</td><td><input name='port22' length='1'></td></tr></table></div>";
serviceHTML +=
"<div id='servicediv" +
"' style='display:none'><table class='layouttable'><tr><td><input type='radio' class='radiocheckbox' name='tuServiceOption' checked value='tcpSrvPort' onclick='PolicyConfig.onTUServiceChange()'>";
serviceHTML +="</td><td>Min Port</td><td><input name='port1' style='width:35px'></td><td>Max Port</td><td><input name='port2'  style='width:35px'></td></tr>";
serviceHTML +="<tr><td><input type='radio' class='radiocheckbox' name='tuServiceOption'  value='tcpSrvSource' onclick='PolicyConfig.onTUServiceChange()' >";
serviceHTML +="</td><td>Source</td><td><input name='tuServSrc' style='width:35px'></td><td>Dest</td><td><input name='tuServcDest'  style='width:35px'></td></tr></table></div>";
serviceHTML +=
"<div id='servicenamediv" +
"' style='display:none'>Service <select name='servicename' length='1'/></select> <input class='button' type='button' value='New' OnClick='PolicyConfig.AddNewService()'></div>";
serviceHTML +=
"<div id='serviceprotodiv" +
"' style='display:none'>Protocol <input type=\"text\" name='serprotonum' size='3' /></div>";
serviceHTML +=
"<div id='serviceappdiv" +
"' style='display:none'><div name = 'appLabel'>Application </div><select onchange='PolicyConfig.addNewApp(this);' name='appname' length='1'/></select><select name='appCatName' length='1'/></select>" +
"<div style ='color:red'><i>Note: Application rule will not be applied to unsupported platform</i></div></div>";
var actionHTML = "<select name='action' id='actionelt' onChange='PolicyConfig.onActionChange()'>";
actionHTML += "</select>";
actionHTML += "<div id='forwardRegulary'>Position number<input type='text' id='forwardRegularlyInput'></div>";
actionHTML += "<div id='forwardipsecmap' style='display:none'>";
actionHTML += "<table class='layouttable'><tr><td>Name of ipsec-map</td><td><input id='nameofipsecmap' length='16'></td></tr><tr><td>Position</td><td><input id='ipsecmapPrority' length='4'></td></tr></table></div>";
actionHTML += "<div id='forwardNextHopList' style='display:none'>";
actionHTML += "<table class='layouttable'><tr><td>Name of next-hop-list</td><td><input id='nameofnexthoplist' length='16'></td></tr><tr><td>Position</td><td><input id='nexthoplistPosition' length='4'></td></tr></table></div>";
actionHTML +=
"<div id='opcodediv" +
"' style='display:none'><table class='layouttable'><tr><td>Tunnel Id</td><td><input name='opcodet' size='4'></td></tr><tr><td>Position</td><td><input id='tunnelIDPosition' length='4'></td></tr></table></div>";
actionHTML +=
"<div id='opcodediv3'  style='display:none'><table class='layouttable'><tr><td>Tunnel Group</td><td>";
actionHTML +="<select name='opcodetgrp'>";
if(tunnelgrps.length==0){
actionHTML +="<option value=''>N/A</option>";
}else{
for(var i=0;i<tunnelgrps.length;i++){
actionHTML +="<option value='"+tunnelgrps[i]+"'>"+tunnelgrps[i]+"</option>";
}
}
actionHTML +="</select></td></tr><tr><td>Position</td><td><input id='tunnelGrpPosition' length='4'></td></tr></table></div>";
var tableHTML = "<table class='datatable' style='margin-top: 5px;'><tr>";
tableHTML += "<th>IP Version</th><th>Source</th><th>Destination</th><th>Service/Application</th><th>Action</th></tr>";
tableHTML += "<tr class='lightrow'><td>" + ipversionHTML + "</td><td>" + sourceHTML + "</td><td>" + destHTML + "</td><td>" + serviceHTML
+ "</td><td>" + actionHTML + "</td><tr>";
tableHTML += "<tr class='darkrow'><td colspan='13' align='right'>";
tableHTML += "<input type='button' value=' Add ' class='button' onClick=\"PolicyConfig.onRouterAddFilter()\">&nbsp;";
tableHTML += "<input type='button' value=' Cancel ' class='button' onClick='PolicyConfig.cancelAddFilter()'>&nbsp;";
tableHTML += "</td></tr>";
tableHTML += "</table>";
var vm = WebUtil.show ("AddFilterUI", true);
vm.firstChild.innerHTML = tableHTML;
this.fillField("srcalias", destinations, false);
this.fillField ("servicename", services, false);
this.fillField ("appname", apps, false);
this.fillField ('dstalias', destinations, false);
this.fillField ("appCatName", appcategories, false);
this.ShowActionParam("route");
WebUtil.sortOptions(document.getElementsByName("service")[0]);
WebUtil.sortOptions(document.getElementsByName("action")[0]);
}
this.addFilter = function ()
{
var ptypeSel = document.getElementsByName('ptype')[0];
if (ptypeSel!=null)
this.sessionAcl.type=ptypeSel.value;
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show netservice");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting services");
}
var services = new Array ();
if (dataNode != null)
{
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++)
{
var service=tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var strType= (tableNode.childNodes[n].childNodes[4].hasChildNodes()) ? tableNode.childNodes[n].childNodes[4].firstChild.nodeValue : "";
if (this.sessionAcl.type=="v6-sess" && this.voipSvcMap[service]!=null)
continue;
if(strType.match("not editable"))
continue;
service+=" ("+tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
service+=" "+tableNode.childNodes[n].childNodes[2].firstChild.nodeValue+")";
services[services.length] = service;
}
}
for(n=0;n<PolicyConfig.newServices.length;n++)
services[services.length] =
PolicyConfig.newServices[n].name;
var cliObj = {
"apps" : "show dpi application all",
"appcategories" : "show dpi application category all",
"webcategories" : "show web-cc categories",
"webreputations" : "show web-cc reputation"
}
for(key in cliObj){
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +"?" + cliObj[key]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting applicatons");
}
window[key] = new Array ();
if(key == "webcategories" || key == "webreputations") {
window[key].push("--Select--");
}
if (dataNode != null)
{
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++)
{
if(tableNode.childNodes[n].childNodes[0] != undefined){
var app=tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
window[key][window[key].length] = app;
}
}
}
}
xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show netdestination");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting destinations");
}
var destinations = new Array ();
if (dataNode != null){
var datand = dataNode.getElementsByTagName("data");
var ndvalue = "";var destname = "";
for (var i = 0; i < datand.length ; i++){
ndvalue = (datand[i].firstChild)?datand[i].firstChild.nodeValue:"";
if (ndvalue.match("Name:")){
destname = WebUtil.trimString(ndvalue.split(":")[1]);
if(destname.match(new RegExp("(.*) [(]invert")))
destname=RegExp.$1;
else if(destname.match(new RegExp("(.*)\nDescription")))
destname=RegExp.$1;
if ((this.selectedIpVer == "ipv6") && (destname == "localip"))
continue;
destinations[destinations.length] = destname;
}
}
}
for(n=0;n<PolicyConfig.newDestinations.length;n++)
destinations[destinations.length] =
PolicyConfig.newDestinations[n].name;
xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show ip nat pool");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting nat pools");
}
var natpools = new Array ();
if (dataNode != null)
{
var tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++)
{
natpools[natpools.length] =
tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
}
}
for(n=0;n<PolicyConfig.newPools.length;n++)
natpools[natpools.length] =
PolicyConfig.newPools[n].name;
xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show time-range");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting time ranges");
}
var trs = new Array ();
if (dataNode != null)
{
var tableNode = dataNode;
for (n = 0; n < tableNode.childNodes.length; n++)
{
if(tableNode.childNodes[n].nodeName!='t') continue;
var name=tableNode.childNodes[n].getAttribute('tn');
var pattern = new RegExp(/Time-Range (.*), (.*)/);
var periodic_name = "";
if(name.match(pattern)){
periodic_name = RegExp.$1;
}
trs[trs.length] = periodic_name;
}
}
for(n=0;n<PolicyConfig.newPools.length;n++)
natpools[natpools.length] =
PolicyConfig.newPools[n].name;
var ipversionHTML = "";
ipversionHTML+= "<select name='ip-version' id='ip-version' onchange='PolicyConfig.ChangeSessionParam ()'>";
ipversionHTML+= "<option value='ipv4' " + ((this.selectedIpVer == 'ipv4')?'selected':'') + ">IPv4</option>";
ipversionHTML+= "<option value='ipv6' " + ((this.selectedIpVer == 'ipv6')?'selected':'') + ">IPv6</option>";
ipversionHTML+= "</select>";
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?show tunnel-group");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting tunnel group data");
}
var tunnelgrps = new Array ();
if (dataNode != null)
{
var row=dataNode.childNodes[0].childNodes;
for(var i=1; i<row.length; i++) {
var nodeStr = (row[i].hasChildNodes())? row[i].childNodes[0].childNodes[0].nodeValue : "";
if(nodeStr!="")
tunnelgrps.push(WebUtil.trimString(nodeStr));
}
}
var sourceHTML =
"<select name='src" +
"' onChange='PolicyConfig.onSourceChange()'><option value='any'>any</option><option value='user'>user</option><option value='host'>host</option><option value='localip'>localip</option><option value='network'>network</option><option value='alias'>alias</option></select>";
sourceHTML +=
"<div id='srchostipdiv" +
"' style='display:none'>Host IP<input name='srchostip' length='1'></div>";
sourceHTML +=
"<div id='srcnetworkdiv" +
"' style='display:none'><table class='layouttable'><tr><td>Host IP</td><td><input name='sip' length='1'></td></tr>";
sourceHTML +=
"<tr><td>Mask</td><td><input name='srcnetmask' length='1'></td></tr></table></div>";
sourceHTML +=
"<div id='srcaliasdiv" +
"' style='display:none'>alias <select name='srcalias' length='1'><option value='alias1'>alias1</option><option value='alias2'>alias2</option><option value='alias3'>alias3</option></select> <input type='button' class='button' value='New' OnClick='PolicyConfig.newDestination=null;PolicyConfig.AddNewDestination("+true+","+true+")'> </div>";
var destHTML =
"<select name='dest" +
"' onChange='PolicyConfig.onDestinationChange()'><option value='any'>any</option><option value='user'>user</option><option value='host'>host</option><option value='localip'>localip</option><option value='network'>network</option><option value='alias'>alias</option></select>";
destHTML +=
"<div id='dsthostipdiv" +
"' style='display:none'>Host IP <input name='dsthostip' length='1'></div>";
destHTML +=
"<div id='dstnetworkdiv" +
"' style='display:none'><table class='layouttable'><tr><td>Host IP</td><td><input name='dip' length='1'></td></tr><tr><td>Mask</td><td><input name='dstnetmask' length='1'></td></tr></table></div>";
destHTML +=
"<div id='dstaliasdiv" +
"' style='display:none'>alias <select name='dstalias' length='1'><option value='alias1'>alias1</option><option value='alias2'>alias2</option><option value='alias3'>alias3</option></select> <input type='button' class='button' value='New' OnClick='PolicyConfig.AddNewDestination("+true+","+false+")'> </div>";
var serviceHTML =
"<select name='service'" +
"' onChange='PolicyConfig.onServiceChange()'><option value='any'>any</option><option value='tcp'>tcp</option><option value='udp'>udp</option><option value='service'>service</option><option value='protocol'>protocol</option><option value='application'>Application</option><option value='application category'>Application category</option><option value='web category/reputation'>Web category/Reputation</option></select>";
serviceHTML +=
"<div id='servicedivip4" +
"' style='display:none'><table class='layouttable'><tr><td>Min Port</td><td><input name='port11' length='1'></td></tr><tr><td>Max Port</td><td><input name='port22' length='1'></td></tr></table></div>";
serviceHTML +=
"<div id='servicediv" +
"' style='display:none'><table class='layouttable'><tr><td><input type='radio' class='radiocheckbox' name='tuServiceOption' checked value='tcpSrvPort' onclick='PolicyConfig.onTUServiceChange()'>";
serviceHTML +="</td><td>Min Port</td><td><input name='port1' style='width:35px'></td><td>Max Port</td><td><input name='port2'  style='width:35px'></td></tr>";
serviceHTML +="<tr><td><input type='radio' class='radiocheckbox' name='tuServiceOption'  value='tcpSrvSource' onclick='PolicyConfig.onTUServiceChange()' >";
serviceHTML +="</td><td>Source</td><td><input name='tuServSrc' style='width:35px'></td><td>Dest</td><td><input name='tuServcDest'  style='width:35px'></td></tr></table></div>";
serviceHTML +=
"<div id='servicenamediv" +
"' style='display:none'>Service <select name='servicename' length='1'/></select> <input class='button' type='button' value='New' OnClick='PolicyConfig.AddNewService()'></div>";
serviceHTML +=
"<div id='serviceprotodiv" +
"' style='display:none'>Protocol <input type=\"text\" name='serprotonum' size='3' /></div>";
serviceHTML +=
"<div id='serviceappdiv" +
"' style='display:none'><div name = 'appLabel'>Application </div><select onchange='PolicyConfig.addNewApp(this);' name='appname' length='1'/></select><select name='appCatName' length='1'/></select><select name='webCatName' length='1'/></select><select name='webreputationName' length='1'/></select><div style ='color:red'><i>Note: Application/Web category rules will not be applied to unsupported platforms</i></div></div>";
var actionHTML = "<select name='action' id='actionelt' onChange='PolicyConfig.onActionChange()'>";
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
{
actionHTML += "<option value='redirect-esi'>redirect to ESI group</option>";
}
actionHTML += "</select>";
actionHTML +=
"<div id='srcnatdiv" +
"' style='display:none'>NAT Pool<select name='natpool'></select> <input type='button' class='button' value='New' OnClick='PolicyConfig.AddNewPool()'></div>";
actionHTML += "<div id='dstnatdiv' style='display:none'>";
actionHTML += "<table class='layouttable'><tr><td><select id='dstOption' OnChange='PolicyConfig.changeIPName()'><option value='IP' selected>IP</option><option value='Name'>Name</option></select></td></tr></table>";
actionHTML += "<table id='dstIPTable' class='layouttable'><tr><td>IP Address </td><td><input name='ipaddr' length='16'></td></tr><tr><td>Port </td><td><input name='port' length='4'></td></tr></table>";
actionHTML += "<table id='dstNameTable' class='layouttable' style='display:none'><tr><td>Name </td><td><input name='dstNameInput' length='16'></td></tr><tr><td>Port </td><td><input name='NamePort' length='4'></td></tr></table></div>";
actionHTML +=
"<div id='dualnatdiv" +
"' style='display:none'><table class='layouttable'><tr><td>Port </td><td><input name='dualport' length='4'></td></tr></table></div>";
actionHTML +=
"<div id='opcodediv" +
"' style='display:none'>Tunnel Id <input name='opcodet' size='4'></div>";
actionHTML +=
"<div id='opcodediv3'  style='display:none'>tunnel-group";
actionHTML +="<select name='opcodetgrp'>";
if(tunnelgrps.length==0){
actionHTML +="<option value=''>N/A</option>";
}else{
for(var i=0;i<tunnelgrps.length;i++){
actionHTML +="<option value='"+tunnelgrps[i]+"'>"+tunnelgrps[i]+"</option>";
}
}
actionHTML +="</select></div>";
actionHTML +=
"<div id='opcodediv2" +
"' style='display:none'>ESI Group<input type='text' name='esigroup' value =\"\" size='10'><input type=\"button\" name=\"esibutton\" value=\"<--\" class=\"button\" onclick=\"PolicyConfig.select_esi_group()\"><select name='opcodeg'></select>";
actionHTML += "<br>Traffic Direction<select name='opcoded'></select>";
actionHTML +="<br>NAT Pool<select name='esi_natpool'></select> <input type='button' class='button' value='New' OnClick='PolicyConfig.AddNewPool()'></div>";
actionHTML += "<div id='routediv' style='display:none'> src-nat "
+ "<input class='radiocheckbox' type='checkbox' name='src-nats'>";
actionHTML +="</div>";
var trHTML="<select name='timeranges'></select>";
var blistHTML="<input class='radiocheckbox' type='checkbox' name='blist'>";
var classifyMediaHTML = "<input type='checkbox' class='radiocheckbox' name='classifyMedia'>";
var tosHTML="<select name='tos'>";
tosHTML+="<option value='' selected></option>";
for(n=0;n<=63;n++){
tosHTML+="<option value="+n+">"+n+"</option>";
}
tosHTML+="</select>";
var dot1pHTML="<select name='dot1p'>";
dot1pHTML+="<option value='' selected></option>";
for(n=0;n<=7;n++)
dot1pHTML+="<option value="+n+">"+n+"</option>";
dot1pHTML+="</select>";
var armScanHTML = "<input type='checkbox' class='radiocheckbox' name='arm_scanning' />";
var logHTML = "<input type='checkbox' class='radiocheckbox' name='log'>";
var mirrorHTML = "<input type='checkbox' class='radiocheckbox' name='mirror'>";
var queueHTML = "<input type='radio' class='radiocheckbox' name='queue' checked value='low'>Low"
+ "<input type='radio' class='radiocheckbox' name='queue' value='high'>High";
var tableHTML = "<table class='datatable' style='margin-top: 5px;'><tr>";
tableHTML += "<th>IP Version</th><th>Source</th><th>Destination</th><th>Service/Application</th><th>Action</th><th>Log</th><th>Mirror</th>"
+ "<th>Queue</th><th>Time Range</th><th>Pause ARM Scanning</th><th>Black List</th><th>Classify Media</th>"
+ "<th>TOS</th><th>802.1p Priority</th></tr>";
tableHTML += "<tr class='lightrow'><td>" + ipversionHTML + "</td><td>" + sourceHTML + "</td><td>" + destHTML + "</td><td>" + serviceHTML
+ "</td><td>" + actionHTML + "</td><td style=\"text-align: center;\">" + logHTML
+ "</td><td style=\"text-align: center;\">" + mirrorHTML + "</td><td>" + queueHTML + "</td><td>" + trHTML
+ "</td><td style=\"text-align: center;\">" + armScanHTML + "</td><td style=\"text-align: center;\">"
+ blistHTML + "</td><td style=\"text-align: center;\">" + classifyMediaHTML + "</td><td>" + tosHTML
+ "</td><td>" + dot1pHTML + "</td><tr>";
tableHTML += "<tr class='darkrow'><td colspan='13' align='right'>";
tableHTML += "<input type='button' value=' Add ' class='button' onClick=\"PolicyConfig.onAddFilter()\">&nbsp;";
tableHTML += "<input type='button' value=' Cancel ' class='button' onClick='PolicyConfig.cancelAddFilter()'>&nbsp;";
tableHTML += "</td></tr>";
tableHTML += "</table>";
var vm = WebUtil.show ("AddFilterUI", true);
vm.firstChild.innerHTML = tableHTML;
this.fillField ('srcalias', destinations, false);
this.fillField ('natpool', natpools, true);
this.fillField ('esi_natpool', natpools, true);
this.fillField ('dstalias', destinations, false);
this.fillField ("servicename", services, false);
this.fillField ("appname", apps, false);
this.fillField ("appCatName", appcategories, false);
this.fillField ("webCatName", webcategories, false);
this.fillField ("webreputationName", webreputations, false);
this.fillField ("timeranges", trs, true);
this.ShowActionParam();
WebUtil.sortOptions(document.getElementsByName("src")[0]);
WebUtil.sortOptions(document.getElementsByName("dest")[0]);
WebUtil.sortOptions(document.getElementsByName("service")[0]);
WebUtil.sortOptions(document.getElementsByName("action")[0]);
WebUtil.sortOptions(document.getElementsByName("opcodeg")[0]);
WebUtil.sortOptions(document.getElementsByName("opcoded")[0]);
}
this.addNewApp = function(elt){
var selectedVlaue = elt.options[elt.selectedIndex].value;
var html = "";
if(selectedVlaue == "Add new Application...") {
html = this.addNewAppBWHTML("_pol");
var vm=WebUtil.show('MoreEdit',true);
vm.firstChild.innerHTML=html;
document.getElementById("addnewapp_pol").style.display="block";
this.fillField ("AppCatNameNew_pol", appcategories, false);
this.addNewAppFlag = true;
} else {
var vm=WebUtil.show('MoreEdit',false);
vm.firstChild.innerHTML=html;
this.addNewAppFlag = false;
}
}
this.ChangeSessionParam = function(elt){
var ipver = document.getElementById('ip-version').value
this.selectedIpVer = ipver;
if (this.sessionAcl.type == "route"){
this.addRouterFilter();
} else {
this.addFilter();
}
}
this.ShowActionParam = function (ptype) {
var esi_lic = (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SECURITY_VPN) ||  WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW));
var actobj = document.getElementById('actionelt');
if(actobj.options.length > 0) actobj.options.length = 0;
var service = document.getElementsByName ('service')[0].value;
if(service == 'application' || service == 'application category' || service == 'web category/reputation'){
for (var i = 0; i < this.appsessionact.length; i++) {
var optn = document.createElement("option");
optn.text = this.appsessionact[i]['text'];
optn.value = this.appsessionact[i]['value'];
actobj.options.add(optn);
}
}
else{
if(ptype == "route") {
var arr = this.ipv4sessionactroute;
for (var i = 0; i < arr.length; i++) {
var optn = document.createElement("option");
optn.text = arr[i]['text'];
optn.value = arr[i]['value'];
actobj.options.add(optn);
}
}else{
if (this.selectedIpVer == 'ipv6') {
for (var i = 0; i < this.ipv6sessionact.length; i++) {
var optn = document.createElement("option");
optn.text = this.ipv6sessionact[i]['text'];
optn.value = this.ipv6sessionact[i]['value'];
actobj.options.add(optn);
}
} else if (this.selectedIpVer == 'ipv4') {
var arr = this.ipv4sessionact;
for (var i = 0; i < arr.length; i++) {
var optn = document.createElement("option");
if (!esi_lic && arr[i]['value'] == 'redirect-esi' )
continue;
optn.text = arr[i]['text'];
optn.value = arr[i]['value'];
actobj.options.add(optn);
}
}
}
}
WebUtil.sortOptions(document.getElementsByName("action")[0]);
}
this.AddNewPool = function()
{
var tableHTML="<table class='datatable'><tr><th colspan='2'>Add New NAT Pool</th></tr>";
tableHTML+="<tr class='darkrow'><td>Pool name</td>";
tableHTML+="<td><input type='text' name='poolname'></td></tr>";
tableHTML+="<tr class='lightrow'><td>Start IP Address</td><td><input type='text' name='startip'></td></tr>";
tableHTML+="<tr class='darkrow'><td>End IP Address</td><td><input type='text' name='endip'></td></tr>";
tableHTML+="<tr class='darkrow'><td colspan='2'><input type='button' class='button' value='Cancel' OnClick='PolicyConfig.onCancelNewDestination()'> <input type='button' class='button' value='Add' OnClick='PolicyConfig.onAddNewPool()'></td></tr>";
tableHTML+="</table>";
var vm=WebUtil.show('MoreEdit',true);
vm.firstChild.innerHTML=tableHTML;
}
this.AddNewDestination = function(bInit, bSourceDest)
{
if(bInit)
PolicyConfig.newDestination = (bSourceDest)? PolicyConfig.newDestinationSource :  PolicyConfig.newDestinationDest;
var tableHTML="<table class='datatable'><tr><th colspan='2'>Add New Destination</th></tr>";
tableHTML += "<tr class=\"darkrow\"><td>Destination Name</td>";
if(PolicyConfig.newDestination==null) {
PolicyConfig.newDestination=new Object();
PolicyConfig.newDestination.rules=new Array();
}
if(PolicyConfig.newDestination.name==null) {
tableHTML +=
"<td><input type=\"text\" length=\"10\" maxlength=128 name='destination' OnBlur='PolicyConfig.storeName()'></td> </tr>";
}
else
tableHTML+="<td>"+PolicyConfig.newDestination.name+"</td> </tr>";
tableHTML += "<tr><td>Invert</td><td>";
tableHTML+="<input class='radiocheckbox' type='checkbox' name='invert' OnBlur='PolicyConfig.storeInvert()'";
if(PolicyConfig.newDestination.invert)
tableHTML+=" checked";
tableHTML+="></td></tr>";
var strDesc = (PolicyConfig.newDestination.description != null) ? PolicyConfig.newDestination.description : "";
tableHTML += "<tr><td>Description</td><td><input type='textbox' name='dest_desc' value='" + strDesc + "' OnBlur='PolicyConfig.storeDesc()'></td></tr>";
tableHTML+="<tr><td><div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML+="<th>Type</th><th>IP Address/Name</th>";
var ipver = document.getElementById('ip-version').value;
if (ipver == "ipv4") {
tableHTML += "<th>NetMask/Range</th><th>Actions</th></tr>";
} else {
tableHTML += "<th>Range</th><th>Actions</th></tr>";
}
for(n=0;n<PolicyConfig.newDestination.rules.length;n++) {
if(PolicyConfig.newDestination.rules[n].del!=null) continue;
var strIPorName = "";
if(PolicyConfig.newDestination.rules[n].ipaddr != "")
strIPorName = PolicyConfig.newDestination.rules[n].ipaddr;
else if(PolicyConfig.newDestination.rules[n].name != "")
strIPorName = PolicyConfig.newDestination.rules[n].name;
tableHTML+="<tr><td>"+PolicyConfig.newDestination.rules[n].type+"</td><td>"+ strIPorName+"</td>";
if (ipver == "ipv4") {
tableHTML += "<td>"+PolicyConfig.newDestination.rules[n].netmask+"</td>";
} else {
tableHTML += "<td>"+PolicyConfig.newDestination.rules[n].range+"</td>";
}
tableHTML+="<td><input class='button' type='button' value='Delete' OnClick=\"PolicyConfig.deleteDestRule('"+n+"')\"> <input class='button' type='button' value='&#9650' OnClick=\"PolicyConfig.moveUpDestRule('"+n+"')\"> <input class='button' type='button' value='&#9660' OnClick=\"PolicyConfig.moveDownDestRule('"+n+"')\"></td></tr>";
}
tableHTML+="<tr><td align='left'><input class='button' type='button' value='Add' OnClick='PolicyConfig.addNewDestRule()'></td><td colspan='3' align='right'><input class='button' type='button' "+WebUtil.isMaster()+" value='Done' OnClick='PolicyConfig.applyChanges()'></td></tr></table>";
tableHTML+="<div id='add'></div>";
var vm=WebUtil.show('MoreEdit',true);
vm.firstChild.innerHTML = tableHTML;
}
this.onCSP = function()
{
var vm=document.getElementsByName('serproto');
if(vm[2].checked)
{
WebUtil.show('portstuff1',false);
WebUtil.show('portstuff2',false);
WebUtil.show('porttype',false);
}
else
{
WebUtil.show('portstuff1',true);
WebUtil.show('portstuff2',true);
WebUtil.show('porttype',true);
var porttype = document.getElementsByName ('port_type');
porttype[0].checked = true;
PolicyConfig.onHidePortTypes(false);
}
}
this.onHidePortTypes = function(flag){
if(flag){
WebUtil.show('portstuff1',false);
WebUtil.show('portstuff2',false);
WebUtil.show('tlistport',true);
} else {
WebUtil.show('portstuff1',true);
WebUtil.show('portstuff2',true);
WebUtil.show('tlistport',false);
}
}
this.AddNewService = function()
{
var tableHTML="<table class='datatable' width='100%'><tr><th colspan='2'>Add New Service</th></tr>";
tableHTML+="<tr class='darkrow'>";
tableHTML+="<td width='30%'>Service name</td>";
tableHTML+="<td><input type='text' maxlength=128 name='sername'></td>";
tableHTML+="</tr>";
tableHTML+="<tr class='lightrow'>";
tableHTML+="<td>Protocol</td>";
tableHTML+="<td><input type='radio' class='radiocheckbox' name='serproto' value='tcp' checked OnClick='PolicyConfig.onCSP()'>TCP ";
tableHTML+="<input type='radio' name='serproto' class='radiocheckbox' value='udp' OnClick='PolicyConfig.onCSP()'>UDP ";
tableHTML+="<input type='radio' name='serproto' class='radiocheckbox' value='' OnClick='PolicyConfig.onCSP()'>Protocol <input type='text' name='protocol'></td>";
tableHTML+="</tr>";
tableHTML+="<tr class=\"lightrow\" id=\"porttype\">";
tableHTML+="<td>Port type</td>";
tableHTML+="<td><input type=\"radio\" class=\"radiocheckbox\" name=\"port_type\" value=\"range\" onclick=\"PolicyConfig.onHidePortTypes(false)\" checked> Range ";
tableHTML+="<input type=\"radio\" class=\"radiocheckbox\" name=\"port_type\" value=\"list\" onclick=\"PolicyConfig.onHidePortTypes(true)\"> List ";
tableHTML+="</td></tr>";
tableHTML+="<tr class='darkrow' id='portstuff1'><td>Port</td><td><input type='text' name='serport'></td></tr>";
tableHTML+="<tr class='lightrow' id='portstuff2'><td>End Port</td><td><input type='text' name='serendport'></td></tr>";
tableHTML += "<tr class=\"darkrow\" id=\"tlistport\" style=\"display:none;\">";
tableHTML+="<td>Port List</td>";
tableHTML += "<td><input type=\"text\" name=\"portlist\" size=\"35\" > <span style=\"color:#666666\">(Please enter comma seperated ports e.g. 101,102,103,104,105,106) </span></td>";
tableHTML+="</tr>";
tableHTML += "<tr class=\"darkrow\" id=\"tlistport\"><td>Application Level Gateway (ALG)</td><td>";
tableHTML += "<input class='radiocheckbox' type='radio' name='alg-protocol' id='http_proxy' OnClick='PolicyConfig.onAlgChange()'>HTTP-Proxy <input class='radiocheckbox' type='radio' name='alg-protocol' id='https_proxy' OnClick='PolicyConfig.onAlgChange()' >HTTPS-Proxy <input class='radiocheckbox' type='radio' name='alg-protocol' checked id='alg-protocol-id' OnClick='PolicyConfig.onAlgChange()'>Protocol ";
tableHTML += "<select name='alg'>";
tableHTML += "<option selected='true' value=''></option>";
tableHTML += "<option value='dhcp'>dhcp</option>";
tableHTML += "<option value='dns'>dns</option>";
tableHTML += "<option value='ftp'>ftp</option>";
tableHTML += "<option value='h323'>h323</option>";
tableHTML += "<option value='noe'>noe</option>";
tableHTML += "<option value='rtsp'>rtsp</option>";
tableHTML += "<option value='sccp'>sccp</option>";
tableHTML += "<option value='sip'>sip</option>";
tableHTML += "<option value='sips'>sips</option>";
tableHTML += "<option value='svp'>svp</option>";
tableHTML += "<option value='tftp'>tftp</option>";
tableHTML += "<option value='vocera'>vocera</option>";
tableHTML += "</select>";
tableHTML += "</td> </tr>";
tableHTML+="<tr class='darkrow'>";
tableHTML+="<td colspan='2'><input type='button' class='button' value='Cancel' OnClick='PolicyConfig.onCancelNewDestination()'> ";
tableHTML+="<input type='button' class='button' value='Add' OnClick='PolicyConfig.onAddNewService()'></td></tr>";
tableHTML+="</table>";
var vm=WebUtil.show('MoreEdit',true);
vm.firstChild.innerHTML=tableHTML;
}
this.changeIPName = function() {
var dstOptionObj = document.getElementById('dstOption');
if (dstOptionObj.value == "IP") {
WebUtil.show ('dstNameTable', false);
WebUtil.show ('dstIPTable', true);
} else if (dstOptionObj.value == "Name") {
WebUtil.show ('dstNameTable', true);
WebUtil.show ('dstIPTable', false);
}
}
this.changeRuleType = function()
{
var sel=document.getElementsByName('ruletype')[0].value;
var ipver = document.getElementById('ip-version').value;
var vm;
if (ipver == "ipv4") {
vm=document.getElementsByName('netmask')[0];
if(sel=='host') {
vm.disabled=true;
vm.value='';
} else {
vm.disabled=false;
}
} else {
vm = document.getElementsByName('Range')[0];
if (sel == 'range' && vm) {
vm.disabled = false;
}
if (vm && vm.value=="override" && ipver=="ipv6") {
alert("Ipv6 is not allowed with rule type "+vm.value+".");
vm.selectedIndex = 0;
vm.focus();
return;
}
}
if(sel == "host" || sel == "network" || sel == "range") {
WebUtil.show('tr_IP',true);
WebUtil.show('tr_Mask',true);
WebUtil.show('tr_Name',false);
WebUtil.show('tr_override', false);
} else if (sel=="name") {
WebUtil.show('tr_IP',false);
WebUtil.show('tr_Mask',false);
WebUtil.show('tr_Name',true);
WebUtil.show('tr_override', false);
} else if (sel=="override"){
WebUtil.show('tr_IP',false);
WebUtil.show('tr_Mask',false);
WebUtil.show('tr_Name',false);
WebUtil.show('tr_override',true);
}
}
this.addNewDestRule = function()
{
var tableHTML= "<h3 class='sectiontitle' align='left'>Add Rule</h2>";
tableHTML+="<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr></tr>";
tableHTML+="<tr align='left'><td class='labelcell'>Rule Type</td>";
tableHTML+="<td><select name='ruletype' OnChange='PolicyConfig.changeRuleType()'><option value='host'>host</option>";
tableHTML+="<option value='name'>name</option><option value='network'>network</option><option value='range'>range</option><option value='override'>override</option></select></td></tr>";
tableHTML+="<tr><td colspan='2'><table id='tr_IP'><tr align='left'><td class='labelcell' width='40%'>IP Address</td>";
tableHTML+="<td><input type='textbox' name='iaddr' size='13'></td></tr></table></td></tr>";
if (document.getElementById('ip-version').value == "ipv4") {
tableHTML+="<tr><td colspan='2'><table id='tr_Mask'><tr align='left'><td class='labelcell' width='40%'>Network Mask/Range</td>";
tableHTML+="<td><input type='textbox' name='netmask' size='13' disabled></td></tr></table></td></tr>";
} else {
tableHTML+="<tr><td colspan='2'><table id='tr_Mask'><tr align='left'><td class='labelcell' width='40%'>Range</td>";
tableHTML+="<td><input type='textbox' name='Range' size='13' disabled></td></tr></table></td></tr>";
}
tableHTML+="<tr><td colspan='2'><table id='tr_Name'><tr align='left'><td class='labelcell' width='40%'>Name</td>";
tableHTML+="<td><input type='textbox' name='name'></td></tr></table></td></tr>";
tableHTML+="<tr><td colspan='2'><table id='tr_override'><tr align='left'><td class='labelcell' width='40%'>Vlan</td>";
var vlanArr = WebUtil.getConfiguredVlan();
tableHTML+="<td><input type='textbox' name='hostVlanId'/></td></tr>";
tableHTML+="<tr align='left'><td class='labelcell' width='40%'>Vlan Offset</td>";
tableHTML+="<td><input type='textbox' id='vlan_offset'></td></tr></table></td></tr>";
tableHTML+="<tr><td align='right' colspan='2'><input class='button' type='button' value='Cancel' OnClick='PolicyConfig.CancelNewDestRule()'> <input class='button' type='button' value='Add' OnClick='PolicyConfig.onAddNewDestRule()'></td></tr>";
tableHTML+="</table>";
var vm=WebUtil.show('add',true);
vm.innerHTML=tableHTML;
WebUtil.autoComplete('hostVlanId',vlanArr,'allowSingle','');
WebUtil.sortOptions(document.getElementsByName("ruletype")[0]);
WebUtil.show('tr_Name',false);
WebUtil.show('tr_override',false);
}
this.CancelNewDestRule = function()
{
WebUtil.show('add',false);
}
this.onAddNewDestRule = function()
{
var type=document.getElementsByName('ruletype')[0].value;
var vm = document.getElementsByName('iaddr')[0];
var iaddr = vm.value;
var nameObj = document.getElementsByName('name')[0];
var descObj = document.getElementsByName('dest_desc')[0];
var strName = (nameObj!= null)? nameObj.value:"";
var strDesc = (descObj!= null)? descObj.value:"";
var overrideVlan = document.getElementsByName('hostVlanId')[0].value.trim();
var overrideVlanOffset = document.getElementById('vlan_offset').value.trim();
var vers = (document.getElementById('ip-version').value == "ipv4")?"v4":"v6";
if ((type == "network" || type == "host" ) && (WebUtil.validateIP(iaddr,vers) != "")) {
alert ("Invalid ip address");
vm.select();
return ;
}
if ((type == "network") && vers == "v6") {
var splitipv6 = vm.value.split("/");
if ((splitipv6.length == 2) && (WebUtil.validateIP(splitipv6[0],"v6") == "")) {
if ((!splitipv6[1]) || (!splitipv6[1].match(/^[0-9]+$/)) || (splitipv6[1] < 0) || (splitipv6[1] > 128)) {
alert ("Enter Valid Network Ipaddress");
return;
}
} else {
alert ("Enter Valid Network Ipaddress");
return;
}
}
if (type == "range") {
var vm1;
vm1 = (vers == "v6") ? document.getElementsByName('Range')[0] : document.getElementsByName('netmask')[0];
if (WebUtil.validateIP(vm1.value,vers) != "") {
alert ("Invalid range address");
vm1.select();
return ;
}
}
if (type == "override") {
if(overrideVlan === "") {
alert("Please select a vlan.");
return;
} else if((overrideVlanOffset.length > 0)&& (isNaN(overrideVlanOffset)|| overrideVlanOffset < 1 || overrideVlanOffset > 254)){
alert("Please provide a valid offset No. <1-254> for host IP override or leave it blank for subnet-override.");
return;
}
};
var len=PolicyConfig.newDestination.rules.length;
var p=1;
for(k=0;k<PolicyConfig.newDestination.rules.length;k++) {
if(p<=PolicyConfig.newDestination.rules[k].prio)
p=parseInt(PolicyConfig.newDestination.rules[k].prio)+1;
}
PolicyConfig.newDestination.rules[len]=new Object();
PolicyConfig.newDestination.rules[len].prio=p;
PolicyConfig.newDestination.rules[len].type=type;
PolicyConfig.newDestination.rules[len].ipaddr=(type!=='override')?iaddr:"vlan "+overrideVlan;;
PolicyConfig.newDestination.rules[len].name=strName;
if (document.getElementById('ip-version').value == "ipv4") {
PolicyConfig.newDestination.rules[len].netmask =(type!=='override')?document.getElementsByName('netmask')[0].value:(overrideVlanOffset)?" offset "+overrideVlanOffset:"";
} else {
PolicyConfig.newDestination.rules[len].range = document.getElementsByName('Range')[0].value;
}
WebUtil.show('add',false);
PolicyConfig.AddNewDestination(false,false);
}
this.storeName= function()
{
var vm=document.getElementsByName('destination')[0];
PolicyConfig.newDestination.name=vm.value;
}
this.storeInvert= function()
{
var vm=document.getElementsByName('invert')[0];
if(vm.checked)
PolicyConfig.newDestination.invert=true;
else
PolicyConfig.newDestination.invert=false;
}
this.storeDesc = function(){
PolicyConfig.newDestination.description = document.getElementsByName('dest_desc')[0].value;
}
this.deleteDestRule = function(index)
{
if(!confirm("Are you sure you want to delete the destination rule?"))
return;
PolicyConfig.newDestination.rules[index].del="22";
PolicyConfig.AddNewDestination(false,false);
}
this.moveUpDestRule = function(index)
{
if (index == 0)
return;
for (n = index - 1; n >= 0; n--)
{
if (PolicyConfig.newDestination.rules[n] != null)
{
var sess = PolicyConfig.newDestination.rules[n];
PolicyConfig.newDestination.rules[n] = PolicyConfig.newDestination.rules[index];
PolicyConfig.newDestination.rules[index] = sess;
var prio=PolicyConfig.newDestination.rules[n].prio;
PolicyConfig.newDestination.rules[n].prio =
PolicyConfig.newDestination.rules[index].prio;
PolicyConfig.newDestination.rules[index].prio = prio;
PolicyConfig.AddNewDestination(false,false);
return;
}
}
}
this.applyChanges = function()
{
var service = (PolicyConfig.newDestination.name) ? PolicyConfig.newDestination.name : document.getElementsByName("destination")[0].value;
if (service.length == 0)
{
alert ("Enter a valid destination name");
return;
}
var vm=document.getElementsByName('invert')[0];
if(vm.checked)
PolicyConfig.newDestination.invert=true;
else
PolicyConfig.newDestination.invert=false;
PolicyConfig.newDestination.ipVersion = document.getElementById('ip-version').value;
PolicyConfig.newDestinations[PolicyConfig.newDestinations.length]=PolicyConfig.newDestination;
vm=document.getElementsByName('srcalias')[0];
for (var i=0; i<vm.options.length; i++) {
if(service.toLowerCase() == vm.options[i].value.toLowerCase()) {
alert("Destination name already exists.");
return;
}
}
WebUtil.show('add',false);
WebUtil.show('MoreEdit',false);
vm.options[vm.options.length]=new Option(service,service);
vm=document.getElementsByName('dstalias')[0];
vm.options[vm.options.length]=new Option(service,service);
}
this.getDestinationCommands = function(dest,bDisplay)
{
var service = dest.name;
var dname=WebUtil.sgmlEntityEncode(dest.name);
if(!bDisplay)
dname=WebUtil.sgmlEntityEncodeII(dname);
var commands1=new Array();
var modecommand;
if (dest.ipVersion == "ipv4") {
modecommand = "netdestination \""+dname+"\"";
} else {
modecommand = "netdestination6 \""+dname+"\"";
}
commands1[commands1.length]=modecommand;
if(dest.invert) {
if(bDisplay)
commands1[commands1.length]="\tinvert";
else
commands1[commands1.length]=modecommand+" invert";
}
else {
if(bDisplay)
commands1[commands1.length]="\tno invert";
else
commands1[commands1.length]=modecommand+" no invert";
}
var descCmd = (dest.description == undefined || dest.description == "" )?" no description":" description " +dest.description;
commands1[commands1.length] = (bDisplay) ?descCmd: modecommand + descCmd;
for(i=0;i<dest.rules.length;i++) {
var cm=''
if(bDisplay) cm='\t'; else cm=modecommand;
if(dest.rules[i].del!=null)
cm+=" no";
if (dest.rules[i].type == "override"){
cm+= (dest.rules[i].netmask)?" host":" network";
}else {
cm+=" "+dest.rules[i].type;
}
if(dest.rules[i].type == "host" || dest.rules[i].type == "network" || dest.rules[i].type == "range"|| dest.rules[i].type == "override")
cm+=" "+dest.rules[i].ipaddr;
else if(dest.rules[i].type == "name")
cm+=" "+dest.rules[i].name;
if((dest.ipVersion == "ipv4") && (dest.rules[i].netmask.length>0)) {
cm+=" "+dest.rules[i].netmask;
} else if ((dest.ipVersion == "ipv6") && (dest.rules[i].range.length>0)){
cm += " "+dest.rules[i].range;
}
cm+=" position "+dest.rules[i].prio;
commands1[commands1.length]=cm;
}
if(bDisplay) commands1[commands1.length]="!";
return commands1;
}
this.moveDownDestRule = function (index)
{
if (index == PolicyConfig.newDestination.rules.length - 1)
return;
var n=index;n++;
for (; n < PolicyConfig.newDestination.rules.length; n++)
{
if (PolicyConfig.newDestination.rules[n] != null)
{
var sess = PolicyConfig.newDestination.rules[n];
PolicyConfig.newDestination.rules[n] = PolicyConfig.newDestination.rules[index];
PolicyConfig.newDestination.rules[index] = sess;
var prio=PolicyConfig.newDestination.rules[n].prio;
PolicyConfig.newDestination.rules[n].prio =
PolicyConfig.newDestination.rules[index].prio;
PolicyConfig.newDestination.rules[index].prio = prio;
PolicyConfig.AddNewDestination(false,false);
return;
}
}
}
this.onAddNewApplication = function(){
var newAppValue = document.getElementsByName ("newappName_pol")[0].value;
if(this.validateNewAppName(newAppValue, "Application Name")) {
return;
}
var hostValue = document.getElementsByName("httpsurlhost_pol")[0].value;
if(this.validateNewAppName(hostValue, "HTTP/S URI Host")) {
return;
}
var sel = document.getElementsByName("appname")[0];
for(var i=0;i<sel.options.length;i++){
if(sel.options[i].text == newAppValue) {
alert("Application Name already exist");
return;
}
}
sel.options[sel.options.length] = new Option(newAppValue, newAppValue);
sel.value = newAppValue;
var AppCatNameNew_pol = document.getElementsByName ("AppCatNameNew_pol")[0].value;
this.dpiAcls[this.dpiAcls.length] = "dpi custom-app "+ newAppValue +" appcategory "+ AppCatNameNew_pol +" "+ hostValue;
var vm=WebUtil.show('MoreEdit',false);
vm.firstChild.innerHTML = "";
}
this.onAddNewService = function()
{
var name=document.getElementsByName('sername')[0].value;
if((name==null)||(name.length==0))
{
alert("Enter a valid service name");
return;
}
var protos=document.getElementsByName('serproto');
var proto='';
if(protos[0].checked) proto='tcp';
else if(protos[1].checked) proto='udp';
var alg=document.getElementsByName('alg')[0].value;
var http_proxy = document.getElementById('http_proxy').checked ? "http-proxy" : false;
var https_proxy = document.getElementById('https_proxy').checked ? "https-proxy" : false;;
if ((proto == 'tcp') || (proto == 'udp')) {
var porttype = document.getElementsByName ('port_type');
var selectedPorttype = porttype[0].checked?'range':'list';
var vm = "";
if(selectedPorttype=="range") {
vm = document.getElementsByName ('serport')[0];
var startPort = null;
if (vm.value && vm.value.length > 0) {
startPort = parseInt(vm.value, 10);
if (isNaN(startPort) || startPort != vm.value || startPort < 0 || startPort > 65535) {
alert("Please enter Starting Port in range 0-65535");
vm.select();
return new Array();
}
} else {
alert("Please enter Starting Port in range 0-65535");
vm.select();
return new Array();
}
vm = document.getElementsByName ('serendport')[0];
if (vm.value && vm.value.length > 0) {
var endPort = parseInt(vm.value, 10);
if (isNaN(endPort) || endPort != vm.value || endPort < 0 || endPort > 65535) {
alert("Please enter End Port in range 0-65535. (This field is optional)");
vm.select();
return new Array();
}
if (endPort < startPort) {
alert("First port of range should be less than the last");
vm.select();
return new Array();
}
}
} else {
var portCount = 0;
var portString = "";
var portlist = document.getElementsByName('portlist')[0];
if(portlist.value==""){
alert("Please enter at least one port");
portlist.select();
return;
} else {
var ports = JsspCore.trim(portlist.value);
var portsArr = ports.split(",");
if(portsArr.length>6){
alert("Please enter at most 6 ports.");
portlist.select();
return;
} else {
for(var i=0;i<portsArr.length;i++) {
var port = JsspCore.trim(portsArr[i]);
if(port) {
if (isNaN(port) || port < 0 || port > 65535) {
alert("Please enter Port " +i+ " in range 0-65535");
portlist.select();
return;
} else{
if(port)
portString +=port+",";
}
} else {
portCount++;
if(portCount==6){
alert("Please enter at least one port");
portlist.select();
return;
}
}
}
portString = JsspCore.trim(portString);
portString = portString.substring(0,portString.lastIndexOf(","));
}
}
}
} else {
var vm=document.getElementsByName('protocol')[0].value;
if((vm==null)||(vm.length==0)) {
alert("Enter a valid protocol number");
document.getElementsByName('protocol')[0].select();
return;
} else if (isNaN(vm) || vm < 0 || vm > 255) {
alert("Please enter Protocol value 0-255");
document.getElementsByName('protocol')[0].select();
return new Array();
}
proto=vm;
}
var len=PolicyConfig.newServices.length;
PolicyConfig.newServices[len]=new Object();
if(alg)
{
PolicyConfig.newServices[len].alg=alg;
}
if(http_proxy) {
PolicyConfig.newServices[len]["http-proxy"] = http_proxy;
}
if(https_proxy) {
PolicyConfig.newServices[len]["https-proxy"] = https_proxy;
}
PolicyConfig.newServices[len].name=name;
PolicyConfig.newServices[len].proto=proto;
if(selectedPorttype=="list"){
PolicyConfig.newServices[len].ports=portString;
PolicyConfig.newServices[len].porttype="list";
} else {
if(!protos[2].checked) {
PolicyConfig.newServices[len].port=startPort;
PolicyConfig.newServices[len].endport=endPort;
}
}
var vm=WebUtil.show('MoreEdit',false);
vm=document.getElementsByName('servicename')[0];
vm.options[vm.options.length]=new Option(name,name);
vm.value = name;
}
this.onCancelNewDestination = function()
{
var vm=WebUtil.show('MoreEdit',false);
var sel = document.getElementsByName("appname")[0];
if(sel){
sel.selectedIndex = 1;
}
}
this.onAlgChange = function(){
var vm = document.getElementsByName('alg-protocol');
var vm1 = document.getElementsByName('alg')[0];
if(vm[0].checked){
vm1.disabled = true;
vm1.value="";
}else if(vm[1].checked){
vm1.disabled = true;
vm1.value="";
}else {
vm1.disabled = false;
}
}
this.onAddNewPool = function()
{
var name=document.getElementsByName('poolname')[0].value;
if((name==null)||(name.length==0))
{
alert("Enter a valid pool name");
return;
}
var startip=document.getElementsByName('startip')[0].value;
if((startip==null)||(startip.length==0)||(WebUtil.validateIP(JsspCore.trim(startip))))
{
alert("Enter a valid Start IP Address");
return;
}
var endip=document.getElementsByName('endip')[0].value;
if((endip==null)||(endip.length==0)||(WebUtil.validateIP(JsspCore.trim(endip))))
{
alert("Enter a valid End IP Address");
return;
}
var len=PolicyConfig.newPools.length;
PolicyConfig.newPools[len]=new Object();
PolicyConfig.newPools[len].name=name;
PolicyConfig.newPools[len].startip=startip;
PolicyConfig.newPools[len].endip=endip;
var vm=WebUtil.show('MoreEdit',false);
vm=document.getElementsByName('natpool')[0];
vm.options[vm.options.length]=new Option(name,name);
vm1=document.getElementsByName('esi_natpool')[0];
vm1.options[vm1.options.length]=new Option(name,name);
}
this.onAddNewDestination = function()
{
var name=document.getElementsByName('destname')[0].value;
if((name==null)||(name.length==0))
{
alert("Enter a valid destination name");
return;
}
var destip=document.getElementsByName('destip')[0].value;
if((destip==null)||(destip.length==0))
{
alert("Enter a valid IP Address");
return;
}
var destmask=document.getElementsByName('destmask')[0].value;
if((destmask==null)||(destmask.length==0))
{
alert("Enter a valid IP Mask");
return;
}
var invert=document.getElementsByName('destinvert')[0];
var len=PolicyConfig.newDestinations.length;
PolicyConfig.newDestinations[len]=new Object();
PolicyConfig.newDestinations[len].name=name;
PolicyConfig.newDestinations[len].destip=destip;
PolicyConfig.newDestinations[len].destmask=destmask;
if(invert.checked)
PolicyConfig.newDestinations[len].destinvert=true;
else
PolicyConfig.newDestinations[len].destinvert=false;
var vm=WebUtil.show('MoreEdit',false);
}
this.cancelAddPolicy = function (ver)
{
if (!this.bGlobal)
{
RoleConfig.editRole (this.roleName);
if(document.getElementById('ptable'))
initPTbl();
return;
}
location="/screens/switch/config_sec_pol.html?start="+this.start+"&page="+this.pageSize+"&version="+ver;
}
this.isNetwork = function(src) {
if(src==null) return false;
var ips=src.split(' ');
var ipv6 = src.split('/');
if(ipv6.length > 1){
var msg = (WebUtil.validateIP(ipv6[0],"v6").length);
if (msg.length>0 || ipv6[1].match(/[0-9]+/) == null)
return false;
}else{
for(d=0;d<ips.length;d++) {
if(ips[d].length==0) continue;
var msg=WebUtil.validateIP(ips[d], "all");
if(msg.length>0) return false;
}
}
return true;
}
this.getPrefix = function(txt, srcdst)
{
var newtxt= txt.slice(1, txt.length-1);
if (txt == 'any') {
return "any";
} else if (txt=='localip') {
return "localip";
} else if(txt=='user') {
return "user";
} else if (txt=='mswitch') {
return "alias \"mswitch\"";
} else if ((txt.indexOf('host ') == 0) || (txt.indexOf('network ') == 0) || (txt.indexOf('alias ') == 0)) {
return txt;
} else if (PolicyConfig.isNetwork(newtxt)) {
return "network "+newtxt;
} else {
return "alias "+txt;
}
}
this.getPrefix2 = function(txt, srcdst)
{
var newtxt= txt.slice(1, txt.length-1);
if (txt == 'any') {
return "any";
} else if (txt=='localip') {
return "localip";
} else if(txt=='user') {
return "user";
} else if (txt=='mswitch') {
return "alias \"mswitch\"";
} else if ((txt.indexOf('host ') == 0) || (txt.indexOf('network ') == 0) || (txt.indexOf('alias ') == 0)) {
return txt;
} else if (PolicyConfig.isNetwork(newtxt)) {
return "network "+newtxt;
} else {
return "alias "+txt;
}
}
this.encodeAction= function(fordisplay, action) {
var a = "";
var i = action.indexOf("ssi-group");
if(-1 != i) {
var s = action.substr(i+10);
var j= s.indexOf(" direction");
var str= s.slice(0, j-1);
str = WebUtil.sgmlEntityEncode(str);
if(!fordisplay)
str = WebUtil.sgmlEntityEncodeII(str);
a = action.slice(0, i+10)+"\""+str+"\""+s.substr(j);
}
return ("" == a)? action : a;
}
this.encodeSourceDest = function(fordisplay, action)
{
if (("any" == action) || (action == "localip") || (0 == action.indexOf("host"))
|| (0 == action.indexOf("network")) || (0 == action.indexOf("mswitch"))) {
return action;
} else {
var a= WebUtil.sgmlEntityEncode(action);
if(!fordisplay)
a= WebUtil.sgmlEntityEncodeII(a);
return "\""+a+"\"";
}
}
this.getRouterAclDiffCommands = function (policyName, oldAcl, newAcl, fordisplay) {
var commands = new Array ();
var len = commands.length;
var bAclCommandAdded = false;
var delimiter = getPolicyNameDelimiter(policyName);
var pname = null;
if (fordisplay) {
pname = WebUtil.sgmlEntityEncode(policyName);
} else {
pname = escape(policyName);
}
var vers = newAcl.type == "v6-sess" ? "ipv6" : "ip";
if(newAcl.aces.length > 0 && !pname) {
alert("Enter a name for the policy");
return ["false"];
}
if(!pname) {
return ["true"];
}
var aclcommand = vers + " access-list route " + delimiter + pname + delimiter;
if (oldAcl == null) {
commands[commands.length] = aclcommand;
bAclCommandAdded = true;
for (var n = 0; n < newAcl.aces.length; n++) {
if(newAcl.aces[n]==null) continue;
var ipVersion = newAcl.aces[n].ipVersion;
var prio = newAcl.aces[n].prio;
var source = newAcl.aces[n].source;
source = this.encodeSourceDest(fordisplay, source);
var dest = newAcl.aces[n].dest;
dest = this.encodeSourceDest(fordisplay,dest);
var service = newAcl.aces[n].service;
var action = newAcl.aces[n].action;
action = this.encodeAction(fordisplay,action);
if(newAcl.aces[n].opcode!=null)
action += " " + newAcl.aces[n].opcode;
if(source!=null)
source = JsspCore.trim(source);
if(dest!=null)
dest = JsspCore.trim(dest);
if(service!=null)
service = JsspCore.trim(service);
if(action!=null)
action = JsspCore.trim(action);
var nocmd = "";
if (fordisplay)
nocmd = "\t";
else
nocmd = aclcommand + " ";
if(ipVersion){
nocmd+= JsspCore.trim(ipVersion);
nocmd += " ";
}
nocmd+=PolicyConfig.getPrefix(source,1);
nocmd += " ";
nocmd+=PolicyConfig.getPrefix(dest,2);
nocmd += " ";
if((service.indexOf('tcp')==0)||(service.indexOf('udp')==0)) {
var id=service.indexOf('-');
if(id!=-1) service=service.substring(0,id)+" "+service.substring(id+1);
nocmd += service;
}
else if (service == 'any')
nocmd += "any";
else {
if (service.match(new RegExp("app (.*)"))) {
nocmd += " app ";
queue = null;
service = RegExp.$1;
}
else if (service.match(new RegExp("appcategory (.*)"))) {
nocmd += "appcategory ";
queue = null;
service = RegExp.$1;
}
var sname=WebUtil.sgmlEntityEncode(service);
if(!fordisplay){
sname = escape(sname);
}
nocmd += '\"' + sname + '\"';
}
nocmd += " " + action;
commands[commands.length] = nocmd;
}
} else {
for (var n = 0; n < oldAcl.aces.length; n++) {
if(oldAcl.aces[n]==null) continue;
var prio = oldAcl.aces[n].prio;
var source = oldAcl.aces[n].source;
source= this.encodeSourceDest(fordisplay,source)
var dest = oldAcl.aces[n].dest;
dest= this.encodeSourceDest(fordisplay,dest);
var service = oldAcl.aces[n].service;
var action = oldAcl.aces[n].action;
action= this.encodeAction(fordisplay,action);
if(oldAcl.aces[n].opcode!=null)
action += " " + oldAcl.aces[n].opcode;
if(source!=null)
source = JsspCore.trim(source);
if(dest!=null)
dest = JsspCore.trim(dest);
if((service.indexOf('tcp')==0)||(service.indexOf('udp')==0)) {
var id=service.indexOf('-');
if(id!=-1) service=service.substring(0,id)+" "+service.substring(id+1);
}
if(service!=null)
service = JsspCore.trim(service);
if(action!=null)
action = JsspCore.trim(action);
var bFound = false;
var oldace = oldAcl.aces[n];
for (i = 0; i < newAcl.aces.length; i++)
{
var newace = newAcl.aces[i];
if(newace==null) continue;
if ((oldace.source == newace.source) &&
(oldace.dest == newace.dest) &&
(oldace.service == newace.service) &&
(oldace.action == newace.action) &&
(oldace.sessiontype == newace.sessiontype))
bFound = true;
}
if (!bFound)
{
if(!bAclCommandAdded) {
commands[commands.length]=aclcommand;
bAclCommandAdded=true;
}
var nocmd = "";
if (fordisplay)
nocmd = "\tno ";
else
nocmd = aclcommand+ " no ";
nocmd += (oldace.sessiontype == '6')?'ipv6':"";
nocmd += " ";
if(aclcommand.indexOf("ip access-list session")==-1)
{
nocmd+=PolicyConfig.getPrefix(source,1);
nocmd += " ";
nocmd+=PolicyConfig.getPrefix(dest,2);
nocmd += " ";
}
else
{
nocmd+=PolicyConfig.getPrefix2(source,1);
nocmd += " ";
nocmd+=PolicyConfig.getPrefix2(dest,2);
nocmd += " ";
}
if((service.indexOf('tcp')==0)||(service.indexOf('udp')==0)) {
var id=service.indexOf('-');
if(id!=-1) service=service.substring(0,id)+" "+service.substring(id+1);
nocmd += service;
}
else if (service == 'any')
nocmd += "any";
else {
if (service.match(new RegExp("app (.*)"))) {
nocmd += " app ";
queue = null;
service = RegExp.$1;
}
else if (service.match(new RegExp("appcategory (.*)"))) {
nocmd += "appcategory ";
queue = null;
service = RegExp.$1;
}
var sname= WebUtil.sgmlEntityEncode(service);
if(!fordisplay){
sname = escape(sname);
}
nocmd += sname;
}
if(action.indexOf("redirect tunnel-group")==0)
{
var tunnelGrpNmae=WebUtil.trimString(action.substring(21));
action="redirect tunnel-group "+"\""+tunnelGrpNmae+"\"";
}
if (action) {
action   = action.replace(/  /g," ");
}
var tmpStr = action.split(" ");
if (tmpStr[0] == "src-nat" || tmpStr[0] == "deny" || tmpStr[0] == "forward") {
action = tmpStr[0];
}
if (tmpStr[1] == "ipsec-map" || tmpStr[1] == "next-hop-list" || tmpStr[1] == "tunnel" || tmpStr[1] == "tunnel-group") {
tmpStr[0] = "route";
action = tmpStr.toString().replace(/,/g," ");
}
nocmd += " " + action;
commands[commands.length] = nocmd;
}
}
for (n = 0; n < newAcl.aces.length; n++)
{
if(newAcl.aces[n]==null) continue;
var ipVersion = newAcl.aces[n].ipVersion;
var prio = newAcl.aces[n].prio;
var source = newAcl.aces[n].source;
source= this.encodeSourceDest(fordisplay,source);
var dest = newAcl.aces[n].dest;
dest= this.encodeSourceDest(fordisplay, dest);
var service = newAcl.aces[n].service;
var action = newAcl.aces[n].action;
action= this.encodeAction(fordisplay,action);
if(newAcl.aces[n].opcode!=null)
action += " " + newAcl.aces[n].opcode;
if(source!=null)
source = JsspCore.trim(source);
if(dest!=null)
dest = JsspCore.trim(dest);
if(service!=null)
service = JsspCore.trim(service);
if(action!=null)
action = JsspCore.trim(action);
var bFound = false;
var priochanged=false;
var newace = newAcl.aces[n];
for (i = 0; i < oldAcl.aces.length; i++)
{
var oldace = oldAcl.aces[i];
if(oldace==null) continue;
if ((oldace.source == newace.source) &&
(oldace.dest == newace.dest) &&
(oldace.service == newace.service) &&
(oldace.action == newace.action) &&
(oldace.sessiontype == newace.sessiontype))
{
if(oldace.prio!=newace.prio)
{
bFound=false;
priochanged=true;
}
else
bFound=true;
}
}
if (!bFound)
{
if(!bAclCommandAdded) {
commands[commands.length]=aclcommand;
bAclCommandAdded=true;
}
var nocmd = "";
if (fordisplay)
nocmd = "\t";
else
nocmd = aclcommand+ " ";
if(ipVersion){
nocmd += ipVersion+ " ";
}
nocmd += " ";
nocmd+=PolicyConfig.getPrefix(source,1);
nocmd += " ";
nocmd+=PolicyConfig.getPrefix(dest,2);
nocmd += " ";
if((service.indexOf('tcp')==0)||(service.indexOf('udp')==0)) {
var id=service.indexOf('-');
if(id!=-1) service=service.substring(0,id)+" "+service.substring(id+1);
nocmd += service;
}
else if (service == 'any')
nocmd += "any";
else {
if (service.match(new RegExp("app (.*)"))) {
nocmd += " app ";
queue = null;
service = RegExp.$1;
}
else if (service.match(new RegExp("appcategory (.*)"))) {
nocmd += "appcategory ";
queue = null;
service = RegExp.$1;
}
var sname=WebUtil.sgmlEntityEncode(service);
if (!fordisplay) {
sname = escape(sname);
}
nocmd += '\"' + sname + '\"';
}
nocmd += " " + action;
commands[commands.length] = nocmd;
}
}
}
if (fordisplay && bAclCommandAdded) {
commands[commands.length] = "!";
}
return commands;
}
this.getAclDiffCommands = function (policyName, oldAcl, newAcl, fordisplay) {
var commands = new Array ();
var len = commands.length;
var bAclCommandAdded = false;
var delimiter = getPolicyNameDelimiter(policyName);
var pname = null;
var quotes = true;
if (fordisplay) {
pname = WebUtil.sgmlEntityEncode(policyName);
} else {
pname = escape(policyName);
}
var vers = newAcl.type == "v6-sess" ? "ipv6" : "ip";
var aclcommand = vers + " access-list session " + delimiter + pname + delimiter;
if (oldAcl == null) {
commands[commands.length] = aclcommand;
bAclCommandAdded = true;
for (var n = 0; n < newAcl.aces.length; n++) {
if(newAcl.aces[n]==null) continue;
var ipVersion = newAcl.aces[n].ipVersion;
var prio = newAcl.aces[n].prio;
var source = newAcl.aces[n].source;
source = this.encodeSourceDest(fordisplay, source);
var dest = newAcl.aces[n].dest;
dest = this.encodeSourceDest(fordisplay,dest);
var service = newAcl.aces[n].service;
var action = newAcl.aces[n].action;
action = this.encodeAction(fordisplay,action);
if(newAcl.aces[n].opcode!=null)
action += " " + newAcl.aces[n].opcode;
var log = newAcl.aces[n].log;
var mirror = newAcl.aces[n].mirror;
var queue =newAcl.aces[n].queue;
if(queue!=null)
queue =queue.toLowerCase();
if(source!=null)
source = JsspCore.trim(source);
if(dest!=null)
dest = JsspCore.trim(dest);
if(service!=null)
service = JsspCore.trim(service);
if(action!=null)
action = JsspCore.trim(action);
if(log!=null)
log = JsspCore.trim(log);
if(mirror!=null)
mirror = JsspCore.trim(mirror);
if(queue!=null)
queue = JsspCore.trim(queue);
var nocmd = "";
if (fordisplay)
nocmd = "\t";
else
nocmd = aclcommand + " ";
if(ipVersion){
nocmd+= JsspCore.trim(ipVersion);
nocmd += " ";
}
nocmd+=PolicyConfig.getPrefix(source,1);
nocmd += " ";
nocmd+=PolicyConfig.getPrefix(dest,2);
nocmd += " ";
if((service.indexOf('tcp')==0)||(service.indexOf('udp')==0)) {
var id=service.indexOf('-');
if(id!=-1) service=service.substring(0,id)+" "+service.substring(id+1);
nocmd += service;
}
else if (service == 'any')
nocmd += "any";
else {
if (service.match(new RegExp("app (.*)"))) {
nocmd += " app ";
service = RegExp.$1;
}
else if (service.match(new RegExp("appcategory (.*)"))) {
nocmd += "appcategory ";
service = RegExp.$1;
}
if (service.match(new RegExp("web-cc-category (.*)"))) {
nocmd += "web-cc-category ";
service = RegExp.$1;
quotes = false;
} else if (service.match(new RegExp("web-cc-reputation (.*)"))) {
nocmd += "web-cc-reputation ";
service = RegExp.$1;
quotes = false;
}
var sname=WebUtil.sgmlEntityEncode(service);
if(!fordisplay){
sname = escape(sname);
}
if(quotes){
nocmd += '\"' + sname + '\"';
}else {
nocmd += sname;
}
}
nocmd += " " + action;
if(!action.match(new RegExp(/^\s*route\s+dst-nat/))&&(!(action.match(new RegExp("redirect (.*) (.*) direction (.*) src-nat pool (.*)")) && (RegExp.$4)))) {
if(!(mirror == null || mirror == ""))
nocmd += " mirror";
if(newAcl.aces[n].disscan=='Yes')
nocmd += " disable-scanning";
if(newAcl.aces[n].blist=='Yes')
nocmd += " blacklist";
if (newAcl.aces[n].classifyMedia == 'Yes') {
nocmd += " classify-media";
}
if(!(log == null || log == ""))
nocmd += " log";
nocmd += " position "+prio;
if (queue != null)
nocmd += " queue "+queue;
if((newAcl.aces[n].timerange.length>0)&&(newAcl.aces[n].timerange!=" "))
nocmd += " time-range \""+newAcl.aces[n].timerange+"\"";
if((newAcl.aces[n].tos.length>0)&&(newAcl.aces[n].tos!=" "))
nocmd += " tos "+newAcl.aces[n].tos;
if((newAcl.aces[n].dot1p.length>0)&&(newAcl.aces[n].dot1p!=" "))
nocmd += " dot1p-priority "+newAcl.aces[n].dot1p;
}
commands[commands.length] = nocmd;
}
} else {
for (var n = 0; n < oldAcl.aces.length; n++) {
if(oldAcl.aces[n]==null) continue;
var prio = oldAcl.aces[n].prio;
var source = oldAcl.aces[n].source;
source= this.encodeSourceDest(fordisplay,source)
var dest = oldAcl.aces[n].dest;
dest= this.encodeSourceDest(fordisplay,dest);
var service = oldAcl.aces[n].service;
var action = oldAcl.aces[n].action;
action= this.encodeAction(fordisplay,action);
if(oldAcl.aces[n].opcode!=null)
action += " " + oldAcl.aces[n].opcode;
var log = oldAcl.aces[n].log;
var mirror = oldAcl.aces[n].mirror;
var queue = oldAcl.aces[n].queue;
if(source!=null)
source = JsspCore.trim(source);
if(dest!=null)
dest = JsspCore.trim(dest);
if((service.indexOf('tcp')==0)||(service.indexOf('udp')==0)) {
var id=service.indexOf('-');
if(id!=-1) service=service.substring(0,id)+" "+service.substring(id+1);
}
if(service!=null)
service = JsspCore.trim(service);
if(action!=null)
action = JsspCore.trim(action);
if(log!=null)
log = JsspCore.trim(log);
if(mirror!=null)
mirror = JsspCore.trim(mirror);
if(queue!=null)
queue = JsspCore.trim(queue);
var bFound = false;
var oldace = oldAcl.aces[n];
for (i = 0; i < newAcl.aces.length; i++)
{
var newace = newAcl.aces[i];
if(newace==null) continue;
if ((oldace.source == newace.source) &&
(oldace.dest == newace.dest) &&
(oldace.service == newace.service) &&
(oldace.action == newace.action) &&
(oldace.log == newace.log) &&
(oldace.mirror == newace.mirror) &&
(oldace.timerange == newace.timerange) &&
(oldace.sessiontype == newace.sessiontype) &&
(oldace.queue == newace.queue))
bFound = true;
}
if (!bFound)
{
if(!bAclCommandAdded) {
commands[commands.length]=aclcommand;
bAclCommandAdded=true;
}
var nocmd = "";
if (fordisplay)
nocmd = "\tno ";
else
nocmd = aclcommand+ " no ";
nocmd += (oldace.sessiontype == '6')?'ipv6':"";
nocmd += " ";
if(aclcommand.indexOf("ip access-list session")==-1)
{
nocmd+=PolicyConfig.getPrefix(source,1);
nocmd += " ";
nocmd+=PolicyConfig.getPrefix(dest,2);
nocmd += " ";
}
else
{
nocmd+=PolicyConfig.getPrefix2(source,1);
nocmd += " ";
nocmd+=PolicyConfig.getPrefix2(dest,2);
nocmd += " ";
}
if((service.indexOf('tcp')==0)||(service.indexOf('udp')==0)) {
var id=service.indexOf('-');
if(id!=-1) service=service.substring(0,id)+" "+service.substring(id+1);
nocmd += service;
}
else if (service == 'any')
nocmd += "any";
else {
if (service.match(new RegExp("app (.*)"))) {
nocmd += " app ";
service = RegExp.$1;
}
else if (service.match(new RegExp("appcategory (.*)"))) {
nocmd += "appcategory ";
service = RegExp.$1;
}
if (service.match(new RegExp("web-cc-category (.*)"))) {
nocmd += "web-cc-category ";
service = RegExp.$1;
} else if (service.match(new RegExp("web-cc-reputation (.*)"))) {
nocmd += "web-cc-reputation ";
service = RegExp.$1;
}
var sname= WebUtil.sgmlEntityEncode(service);
if(!fordisplay){
sname = escape(sname);
}
nocmd += sname;
}
if(action.indexOf("redirect tunnel-group")==0)
{
var tunnelGrpNmae=WebUtil.trimString(action.substring(21));
action="redirect tunnel-group "+"\""+tunnelGrpNmae+"\"";
}
var tmpStr = action.split(" ");
if (tmpStr[0] == "src-nat" || tmpStr[0] == "deny") {
action = tmpStr[0];
}
nocmd += " " + action;
commands[commands.length] = nocmd;
}
}
for (n = 0; n < newAcl.aces.length; n++)
{
if(newAcl.aces[n]==null) continue;
var ipVersion = newAcl.aces[n].ipVersion;
var prio = newAcl.aces[n].prio;
var source = newAcl.aces[n].source;
source= this.encodeSourceDest(fordisplay,source);
var dest = newAcl.aces[n].dest;
dest= this.encodeSourceDest(fordisplay, dest);
var service = newAcl.aces[n].service;
var action = newAcl.aces[n].action;
action= this.encodeAction(fordisplay,action);
if(newAcl.aces[n].opcode!=null)
action += " " + newAcl.aces[n].opcode;
var log = newAcl.aces[n].log;
var mirror = newAcl.aces[n].mirror;
var queue = newAcl.aces[n].queue;
if(source!=null)
source = JsspCore.trim(source);
if(dest!=null)
dest = JsspCore.trim(dest);
if(service!=null)
service = JsspCore.trim(service);
if(action!=null)
action = JsspCore.trim(action);
if(log!=null)
log = JsspCore.trim(log);
if(mirror!=null)
mirror = JsspCore.trim(mirror);
if(queue!=null)
queue = JsspCore.trim(queue);
var tr='';
if(newAcl.aces[n].timerange!=null)
tr=JsspCore.trim(newAcl.aces[n].timerange);
var bFound = false;
var priochanged=false;
var newace = newAcl.aces[n];
for (i = 0; i < oldAcl.aces.length; i++)
{
var oldace = oldAcl.aces[i];
if(oldace==null) continue;
if ((oldace.source == newace.source) &&
(oldace.dest == newace.dest) &&
(oldace.service == newace.service) &&
(oldace.action == newace.action) &&
(oldace.log == newace.log) &&
(oldace.mirror == newace.mirror) &&
(oldace.timerange == newace.timerange) &&
(oldace.sessiontype == newace.sessiontype) &&
(oldace.queue == newace.queue))
{
if(oldace.prio!=newace.prio)
{
bFound=false;
priochanged=true;
}
else
bFound=true;
}
}
if (!bFound)
{
if(!bAclCommandAdded) {
commands[commands.length]=aclcommand;
bAclCommandAdded=true;
}
var nocmd = "";
if (fordisplay)
nocmd = "\t";
else
nocmd = aclcommand+ " ";
if(ipVersion){
nocmd += ipVersion+ " ";
}
nocmd += " ";
nocmd+=PolicyConfig.getPrefix(source,1);
nocmd += " ";
nocmd+=PolicyConfig.getPrefix(dest,2);
nocmd += " ";
if((service.indexOf('tcp')==0)||(service.indexOf('udp')==0)) {
var id=service.indexOf('-');
if(id!=-1) service=service.substring(0,id)+" "+service.substring(id+1);
nocmd += service;
}
else if (service == 'any')
nocmd += "any";
else {
if (service.match(new RegExp("app (.*)"))) {
nocmd += " app ";
service = RegExp.$1;
}
else if (service.match(new RegExp("appcategory (.*)"))) {
nocmd += "appcategory ";
service = RegExp.$1;
}
if (service.match(new RegExp("web-cc-category (.*)"))) {
nocmd += "web-cc-category ";
service = RegExp.$1;
quotes = false;
} else if (service.match(new RegExp("web-cc-reputation (.*)"))) {
nocmd += "web-cc-reputation ";
service = RegExp.$1;
quotes = false;
}
var sname=WebUtil.sgmlEntityEncode(service);
if (!fordisplay) {
sname = escape(sname);
}
if(quotes){
nocmd += '\"' + sname + '\"';
}else {
nocmd += sname;
}
}
nocmd += " " + action;
if(!action.match(new RegExp(/^\s*route\s+dst-nat/))&&(!(action.match(new RegExp("redirect (.*) (.*) direction (.*) src-nat pool (.*)")) && (RegExp.$4)))) {
if(!(mirror == null || mirror == ""))
nocmd += " mirror";
if(newace.disscan=='Yes')
nocmd += " disable-scanning";
if(newace.blist=='Yes')
nocmd += " blacklist";
if (newace.classifyMedia == 'Yes') {
nocmd += " classify-media";
}
if(!(log == null || log == ""))
nocmd += " log";
nocmd += " position "+newace.prio;
if (queue != null)
nocmd += " queue "+queue;
if((newace.timerange.length>0)&&(newace.timerange!=" "))
nocmd += " time-range \""+newace.timerange+"\"";
if((newace.tos.length>0)&&(newace.tos!=" "))
nocmd += " tos "+newace.tos;
if((newace.dot1p.length>0)&&(newace.dot1p!=" "))
nocmd += " dot1p-priority "+newace.dot1p;
}
commands[commands.length] = nocmd;
}
}
}
if (fordisplay && bAclCommandAdded) {
commands[commands.length] = "!";
}
return commands;
}
this.getNewItemCommands = function(forDisplay)
{
var commands=new Array();
for(var i=0;i<PolicyConfig.dpiAcls.length;i++){
commands[commands.length] = PolicyConfig.dpiAcls[i];
}
for(n=0;n<PolicyConfig.newDestinations.length;n++) {
var commands1=PolicyConfig.getDestinationCommands(PolicyConfig.newDestinations[n],forDisplay);
for(k=0;k<commands1.length;k++)
commands[commands.length]=commands1[k];
}
for(n=0;n<PolicyConfig.newServices.length;n++) {
var len=commands.length;
var nname= PolicyConfig.newServices[n].name;
if (!forDisplay) {
nname = escape(nname);
}
if(PolicyConfig.newServices[n].porttype == "list") {
commands[len]="netservice \""+nname+"\" "+PolicyConfig.newServices[n].proto + " " + PolicyConfig.newServices[n].porttype;
if(PolicyConfig.newServices[n].ports!=null)
commands[len]+=" "+ PolicyConfig.newServices[n].ports;
} else {
commands[len]="netservice \""+nname+"\" "+PolicyConfig.newServices[n].proto;
if(PolicyConfig.newServices[n].port!=null)
commands[len]+=" "+ PolicyConfig.newServices[n].port;
if((PolicyConfig.newServices[n].endport!=null) && (PolicyConfig.newServices[n].endport.length!=0))
commands[len]+=" "+PolicyConfig.newServices[n].endport;
}
if((PolicyConfig.newServices[n].alg!=null))
commands[len]+=" ALG "+PolicyConfig.newServices[n].alg;
if((PolicyConfig.newServices[n]["http-proxy"] != null))
commands[len]+=" "+PolicyConfig.newServices[n]["http-proxy"];
if((PolicyConfig.newServices[n]["https-proxy"] != null))
commands[len]+=" "+PolicyConfig.newServices[n]["https-proxy"];
}
for(n=0;n<PolicyConfig.newPools.length;n++) {
var len=commands.length;
var nname=WebUtil.sgmlEntityEncode(PolicyConfig.newPools[n].name);
if(!forDisplay)
nname= WebUtil.sgmlEntityEncodeII(nname);
commands[len]="ip nat pool \""+nname+
"\" "+PolicyConfig.newPools[n].startip+" "+
PolicyConfig.newPools[n].endip;
}
return commands;
}
this.getAddEditPolicyCommands = function (fordisplay,policyType)
{
var commands = new Array ();
var policyName = '';
if (this.oldsessionAcl != null)
policyName = this.oldsessionAcl.name;
else
{
var vm = document.getElementsByName ('pname')[0];
if (vm.value.length == 0  && (policyType != "route" && !WebUtil.isMaster("boolean")))
{
alert ("Enter a name for the policy");
return;
}
policyName = vm.value;
}
var commands=this.getNewItemCommands(fordisplay);
var commands1 = [];
if(policyType == "route") {
commands1= this.getRouterAclDiffCommands(policyName,this.oldsessionAcl,
this.sessionAcl,fordisplay);
}else {
commands1= this.getAclDiffCommands(policyName,this.oldsessionAcl,
this.sessionAcl,fordisplay);
}
if(commands1) {
for(n=0;n<commands1.length;n++)
commands[commands.length]=commands1[n];
}
return commands;
}
this.onAddEditPolicy = function(okapplyflag, policyName, vers) {
var acllist = new Array();
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show ip access-list brief");
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if (WebUtil.isError (dataNode)) {
alert ("Error getting access list entries ...");
}
var rows = dataNode.getElementsByTagName("r");
for(var i = 0; i < rows.length; i++) {
acllist[acllist.length] = (rows[i].hasChildNodes()) ? rows[i].firstChild.firstChild.nodeValue : "";
}
if (this.sessionAcl.newAcl) {
for (var n = 0; n < acllist.length; n++) {
if (this.sessionAcl.name == acllist[n]) {
alert ("A Firewall Policy with the same name already exists. Change the name");
return;
}
}
}
if (this.bGlobal) {
var commands = this.buildPolicyCommands();
for (var n = 0; n < commands.length; n++) {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[n]);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if (WebUtil.isError (dataNode)) {
alert ("Error creating/editing policy:"+WebUtil.isError(dataNode));
return;
}
}
if (okapplyflag == 0) {
var q = new JsxwQuery();
if ("new" == q.getValue("mode")) {
this.start = 0;
}
location = "/screens/switch/config_sec_pol.html?start=" + this.start + "&page=" + this.pageSize + "&version=" + vers;
}
return;
} else {
var npolName = policyName;
var polType = document.getElementsByName("ptype")[0];
var editMode = false;
if (!polType) {
var polObj = this.getAclType(npolName);
if(polObj.type != "")
polType = polObj.type;
else
(polObj.name == this.sessionAcl.name)?polType=this.sessionAcl.type:"";
editMode = true;
} else {
polType = polType.value;
}
var opolName = (editMode) ? npolName : document.getElementsByName("pname")[0].value;
if (polType == "eth" || polType == "mac") {
EthPolicyConfig.copyCfgPolicy(opolName, polType, npolName);
}
var polname = '';
var vm = document.getElementsByName ('pname');
if (vm.length == 0) {
vm = document.getElementById ('polname');
polname = vm.innerHTML;
} else {
vm = document.getElementsByName ('pname')[0];
if (vm.value.length == 0) {
alert ("Enter a name for the policy");
return;
}
polname = vm.value;
}
polname = unescape(polname);
this.sessionAcl.name = polname;
this.sessionAcl.type  = polType;
if (this.sessionAcl.newAcl) {
for (var n = 0; n < acllist.length; n++) {
if (this.sessionAcl.name == acllist[n]) {
alert ("An Firewall Policy with the same name already exists. Change the name");
return;
}
}
}
var found = false;
for (var n = 0; n < this.sessionAcls.length; n++) {
if (found) continue;
if (this.sessionAcls[n] == null) continue;
if (this.sessionAcls[n].name == polname) {
found = true;
this.sessionAcl.prio = this.sessionAcls[n].prio;
this.sessionAcl.id = this.sessionAcls[n].id;
this.sessionAcl.location = this.sessionAcls[n].location;
this.sessionAcl.justadded = this.sessionAcls[n].justadded;
if (this.sessionAcl.type == "eth") {
this.sessionAcl.aces = EthPolicyConfig.aclEth;
} else if (this.sessionAcl.type == "mac") {
this.sessionAcl.aces = MacPolicyConfig.aclMac;
} else if (this.sessionAcl.type == "standard") {
this.sessionAcl.aces = StdPolicyConfig.aclStd;
} else if (this.sessionAcl.type == "extended") {
this.sessionAcl.aces =  ExtndPolicyConfig.aclExtnd;
}
this.sessionAcls[n] = this.sessionAcl;
}
}
if (!found) {
if (this.sessionAcl.prio == undefined) {
if(this.sessionAcls.length==0){
var pr = this.sessionAcls.length + 3;
}else{
if(this.sessionAcls[0].name == "global-sacl"){
var pr = this.sessionAcls.length + 1;
}
else{
var pr = parseInt(this.sessionAcls[this.sessionAcls.length-1].prio)+1;
}
}
this.sessionAcl.prio = pr;
this.sessionAcl.newAcl = true;
for (var n = 0; n < acllist.length; n++) {
if (this.sessionAcl.name == acllist[n]) {
alert ("A Firewall Policy with the same name already exists. Change the name");
return;
}
}
}
if (this.sessionAcl.location == undefined) {
this.sessionAcl.location = "";
}
if (this.sessionAcl.type == "eth") {
this.sessionAcl.aces = EthPolicyConfig.aclEth;
} else if (this.sessionAcl.type == "mac") {
this.sessionAcl.aces = MacPolicyConfig.aclMac;
} else if (this.sessionAcl.type == "standard") {
this.sessionAcl.aces = StdPolicyConfig.aclStd;
} else if (this.sessionAcl.type == "extended") {
this.sessionAcl.aces =  ExtndPolicyConfig.aclExtnd;
}
this.sessionAcls[this.sessionAcls.length] = this.sessionAcl;
}
}
RoleConfig.editRole (this.roleName);
if(document.getElementById('ptable'))
initPTbl();
}
this.buildPolicyCommands = function(isView) {
var cmd = new Array();
var q = new JsxwQuery();
var policyQueryName = q.getValue("policy");
if (policyQueryName) {
policyQueryName = decodeURI(policyQueryName);
}
var ptype = q.getValue("ptype");
var addMode = (!policyQueryName) ? true : false;
var policyType = (addMode) ? document.getElementsByName("ptype")[0].value : "";
if(policyType == "" ) {
var aclObj = this.getAclType(policyQueryName);
policyType = aclObj.type;
}
if(policyType == "eth")
cmd = EthPolicyConfig.buildCommands(isView);
else if(policyType == "mac")
cmd = MacPolicyConfig.buildCommands(isView);
else if (policyType == "standard")
cmd = StdPolicyConfig.buildCommands(isView);
else if (policyType == "extended")
cmd = ExtndPolicyConfig.buildCommands(isView);
else if (policyType == "qinq")
cmd = QinQPolicyConfig.buildCommands(isView);
else if (policyType == "geolocation")
cmd = GeolocPolicyConfig.buildCommands(isView);
else
cmd = this.getAddEditPolicyCommands(isView,policyType);
cmd = this.arrangeCmdByPos(cmd,"policyConfig");
if(!WebUtil.isMaster("boolean") && (ptype == "route" || policyType == "route") && cmd[0] != "false") {
var userRole  = document.getElementById("selectUserRole");
userRoleVal = userRole.options[userRole.selectedIndex].value;
var routeName = document.getElementById("selectRouteName");
routeNameVal = routeName.options[routeName.selectedIndex].value;
var cmdComm = "";
var ckEle = document.getElementById("enableRoutinPolicyCk");
if(!userRoleVal && routeNameVal) {
alert("Please select user role");
return;
}
if(userRoleVal && !routeNameVal) {
alert("Please select route name");
return;
}
if(userRoleVal) {
if(userRoleVal == "addNewUserRole") {
var inpVal = JsspCore.trim(document.getElementById("addNewRoleInput").value);
if(!inpVal) {
alert("Please enter New role name");
document.getElementById("addNewRoleInput").focus();
return;
}
if (-1 != inpVal.indexOf(" ")) {
alert ("Enter a valid role name without space");
return;
}
userRoleVal = inpVal;
}
}
if(userRoleVal && routeNameVal) {
cmdComm = "routing-policy-map role \""+ userRoleVal +"\" access-list \""+ routeNameVal + "\"";
}
if(cmdComm) {
cmd.push(cmdComm);
}
}
if(cmd[0] == "false" || cmd[0] == "true") {
cmd.splice(0, 1);
}
return cmd;
}
this.arrangeCmdByPos = function(commands){
var position,arrangeStart,startfound = false;
var tempArr = new Array();
var exp = new RegExp(/position (.*) queue/);
for(var i=0;i<commands.length;i++){
if(commands[i].match(exp)){
position = RegExp.$1;
tempArr[position] = commands[i];
commands[i] = "";
if(startfound == false){
arrangeStart = i;
startfound = true;
}
}
}
var initialVal=1;
for(i = arrangeStart;i<commands.length;i++){
for(var j = initialVal;j<tempArr.length;j++){
if(tempArr[j] && tempArr[j]!=""){
commands[i] = tempArr[j];
tempArr[j] = "";
initialVal = j;
break;
}
}
}
return commands;
}
this.ToggleCommands = function (srcElt)
{
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = this.buildPolicyCommands(true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
}
PolicyConfig = new PolicyConfig ();
function MenuBar(name) {
this.name=name;
this.labels=new Array("All", "IPv4 Session", "IPv6 Session", "Ethernet", "MAC", "Standard", "Extended", "Route");
this.values=new Array("all", "ip", "ipv6", "eth", "mac", "standard", "extended", "route");
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_CC)) {
if (WebUtil.isMaster('boolean')) {
this.labels.push("Geolocation");
this.values.push("geolocation");
}
this.labels.push("Reputation");
this.values.push("reputation");
}
this.title="Policies";
this._show = function (ver) {
var titlebar = "<div id=titlebar >";
titlebar += this._show(ver);
titlebar += "</div>";
return titlebar;
}
this.show = function (ver) {
var titlebar = "<table border=0 cellspacing=0 cellpadding=0 ><tr class='hmenubar'><td width=20% ><H3>"+this.title+"</H3></td>";
for (var i=0; i<this.labels.length; i++) {
titlebar += "<td nowrap id="+this.values[i]+" class='hmenubaritem'>";
if (ver==this.values[i]) {
titlebar += "<b>"+this.labels[i]+"</b></td>";
} else {
titlebar += "<A onclick='"+this.name+".onChangeSelection(\""+this.values[i]+"\")'>"+this.labels[i]+"</td>";
}
titlebar += "<td class='hmenuspacer'>|</td>";
}
titlebar += "<td width=80%>&nbsp;</td></tr></table>";
return titlebar;
}
this.onChangeSelection = function (ver) {
PolicyConfig.version=ver;
PolicyConfig.start=0;
PolicyConfig.getPolicyData (PolicyConfig.bGlobal, PolicyConfig.roleName);
var tableHTML = PolicyConfig.getPoliciesHTML ();
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
}
var pMenuBar = new MenuBar("pMenuBar");
function encodeText(s) {
return encodeURI(s).replace(/\'/g,"%27").replace(/\+/g, "%2B");
}
