function ip_default_gw() {
this.ndefgw = {
"dynamic": {
"dhcp": {
"enable": true,
"cost": 1
},
"pppoe": {
"enable": true,
"cost": 1
},
"cell": {
"enable": true,
"cost": 1
}
},
"static": (new Array())
};
this.odefgw = {
"dynamic": {
"dhcp": {
"enable": true,
"cost": 1
},
"pppoe": {
"enable": true,
"cost": 1
},
"cell": {
"enable": true,
"cost": 1
}
},
"static": (new Array())
};
this.dnsIP = new Array();
this.ov6defgw = [];
this.nv6defgw = [];
this.init = function (ndata, odata, dnsIP) {
var key = "";
this.ndefgw["static"] = ndata["static"];
this.odefgw["static"] = odata["static"];
for (key in ndata["dynamic"]) {
if (ndata["dynamic"][key]) {
this.ndefgw["dynamic"][key]["enable"] = ndata["dynamic"][key]["enable"]
this.ndefgw["dynamic"][key]["cost"] = ndata["dynamic"][key]["cost"]
this.odefgw["dynamic"][key]["enable"] = odata["dynamic"][key]["enable"]
this.odefgw["dynamic"][key]["cost"] = odata["dynamic"][key]["cost"]
}
}
this.dnsIP = dnsIP;
}
this.show_st = function (div_id) {
var i = 0,
j = 0,
str = "",
key = "",
o = this.ndefgw["static"];
var vm = document.getElementById(div_id);
str = "<table class='datatable zebrastrip'><tbody>";
str += "<th>IP Address</th><th>Cost</th><th>Actions</th>";
for (i = 0, j = 0; i < o.length; i++) {
if (o[i]["flags"]["deleted"]) continue;
str += "<tr>";
for (key in o[i]) {
if (key == "flags") continue;
str += "<td>" + o[i][key] + "</td>";
}
str += "<td><input type='button' class='button' value=' Modify '";
str += " onClick='IP.dgw.showForm(" + i + ",\"v4\")' />&nbsp;";
str += "<input type='button' class='button' value=' Delete '";
str += "onClick='IP.dgw.delEntry(" + i + ",\"v4\")'/></td>";
str += "</tr>";
j++;
}
if(this.nv6defgw["static"]){
for (i = 0; i < this.nv6defgw["static"].length; i++) {
if (this.nv6defgw["static"][i]["flags"]["deleted"]) continue;
str += "<tr>";
for (key in this.nv6defgw["static"][i]) {
if (key == "flags") continue;
str += "<td>" + this.nv6defgw["static"][i][key] + "</td>";
}
str += "<td><input type='button' class='button' value=' Modify '";
str += " onClick='IP.dgw.showForm(" + i + ",\"v6\")' />&nbsp;";
str += "<input type='button' class='button' value=' Delete '";
str += "onClick='IP.dgw.delEntry(" + i + ",\"v6\")' /></td>";
str += "</tr>";
}
}
if (j == 0 && !this.nv6defgw["static"]) {
str += "<tr><td colspan='3'>None found</td></tr>";
}
str += "</tbody></table>";
str += "<div id='add_form'><input type='button' class='button' value=' Add '";
str += " onClick='IP.dgw.showForm()' /></div><br />";
if (vm) {
vm.innerHTML = str;
return;
}
return str;
}
this.show_dy = function () {
var str = "";
str = "<div id='static_dgw'>";
str += "<table class='datatable'><tbody>";
str += "<tr><td><input type='checkbox' class='radiocheckbox' name='dgwi_dhcp' ";
str += "onClick='IP.dgw.clickAction()'";
str += " />DHCP,&nbsp;&nbsp;cost: <input type='text' name='dhcp_cost' value='' /></td></tr>";
str += "<tr><td><input type='checkbox' class='radiocheckbox' name='dgwi_pppoe' ";
str += "onClick='IP.dgw.clickAction()'";
str += " />PPPoE,&nbsp;&nbsp;cost: <input type='text' name='pppoe_cost' value='' /></td></tr>";
str += "<tr><td><input type='checkbox' class='radiocheckbox' name='dgwi_cell' ";
str += "onClick='IP.dgw.clickAction()'";
str += " />Cellular,&nbsp;&nbsp;cost: <input type='text' name='cell_cost' value='' /></td></tr>";
str += "</tbody></table><br />";
str += "</div>";
return str;
}
this.show = function () {
var str = "";
str = "<div class='containerheader' align='left'><h3>Default Gateway</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr>";
str += "<td class='labelcell' width='20px' valign='top'>Static</td><td>";
str += "<div id='static_dgw'>" + this.show_st() + "</div>";
str += "</td></tr>";
str += "<tr>";
str += "<td class='labelcell' valign='top'>Dynamic</td><td>";
str += "<div id='dyn_dgw'>" + this.show_dy() + "</div>";
str += "</td></tr>";
str += "</tbody></table>";
return str;
}
this.dnsIPshow = function () {
var str = "";
str = "<br/><div class='containerheader' align='left'><h3>Domain Name Servers</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr>";
str += "<td>";
str += "<div id='dns_dgw'>" + this.show_dnsIP_rows() + "</div>";
str += "</td></tr>";
str += "</tbody></table>";
return str;
}
this.clearWebServerPassword = function(){
var pswrd;
pswrd=document.getElementById("proxyPasswordInput");
if(pswrd.value == "********"){
pswrd.value = "";
document.getElementById("cproxyPasswordInput").value = "";
}
}
this.oldserverInputArray=[];
this.serverInputArray=[];
this.wpCheckboxChange = function(){
var check=document.getElementById("webProxyCheckbox").checked;
WebUtil.show("webProxyDiv",check);
}
this.enableWebProxyDiv = function(){
if(!IP.dgw.oldserverInputArray[1]){
WebUtil.show("webProxyDiv",false);
document.getElementById("webProxyCheckbox").checked = false;
document.getElementById("proxyPasswordInput").value = "";
document.getElementById("cproxyPasswordInput").value = "";
}
else{
document.getElementById("webProxyCheckbox").checked = true;
}
}
this.webProxyShow = function() {
var str = "";
var counter =1;
var server = "";
var port = "";
var username = "";
var serverInputArray = IP.dgw.oldserverInputArray;
if(serverInputArray.length !=0){
server = serverInputArray[0];
port = serverInputArray[1];
username = serverInputArray[2];
}
str = "<br/><div class='containerheader' align='left'><h3>Web Proxy Servers</h3></div>";
str += "<label class='containerheader'>Enable Web Proxy Server: <input type='checkbox' value='0' id='webProxyCheckbox' onchange='IP.dgw.wpCheckboxChange()' /></label>";
str += "<br><div id='webProxyDiv'><table class='datatable' ><tbody>";
str += "<tr><td class='labelcell'>Proxy Server Name</td>";
str += "<td><input type='text' id='proxyServerNameInput' onfocus='IP.dgw.clearWebServerPassword()' value='"+server+"'/></td></tr>";
str += "<tr><td class='labelcell'>Port Number</td>";
str += "<td><input type='text' id='proxyPortNumberInput' onfocus='IP.dgw.clearWebServerPassword()' value='"+port+"'/></td></tr>";
str += "<tr><td class='labelcell'>User Name</td>";
str += "<td><input type='text' id='proxyUserNameInput' onfocus='IP.dgw.clearWebServerPassword()' value='"+username+"'/></td></tr>";
str += "<tr><td class='labelcell'>Password</td>";
str += "<td><input type='password' id='proxyPasswordInput' onfocus='IP.dgw.clearWebServerPassword()' value='********'/></td></tr>";
str += "<tr><td class='labelcell' >Confirm Password</td>";
str += "<td><input type='password' id='cproxyPasswordInput' onfocus='IP.dgw.clearWebServerPassword()' value='********'/></td></tr>";
str += "</tbody></table></div>";
str += "</div>"
return str;
}
this.show_dnsIP_rows = function (div_id) {
var i = 0,
j = 0,
str = "",
key = "",
o = this.dnsIP;
var vm = document.getElementById(div_id);
str = "<table class='datatable zebrastrip'><tbody>";
str += "<th>IP Address</th><th>Actions</th>";
for (i = 0, j = 0; i < o.length; i++) {
if (o[i]["flags"]["deleted"]) continue;
str += "<tr>";
for (key in o[i]) {
if (key == "flags") continue;
str += "<td>" + o[i][key] + "</td>";
}
str += "<td>";
str += "<input type='button' class='button' value=' Delete '";
str += "onClick='IP.dgw.delDNSIPEntry(" + i + ",\"dnsIP\")'/></td>";
str += "</tr>";
j++;
}
if (j == 0) {
str += "<tr><td colspan='2'>None found</td></tr>";
}
str += "</tbody></table>";
str += "<div id='add_dnsIP_form'><input type='button' class='button' value=' New '";
str += " onClick='IP.dgw.showDNSIPForm()' /></div>";
if (vm) {
vm.innerHTML = str;
return;
}
return str;
}
this.webProxyFormAction = function (){
var server = document.getElementById('proxyServerNameInput').value;
var username = document.getElementById('proxyUserNameInput').value;
var pswrd = document.getElementById('proxyPasswordInput').value;
var cpswrd = document.getElementById('cproxyPasswordInput').value;
var port = document.getElementById('proxyPortNumberInput').value;
if(IP.dgw.oldserverInputArray.length == 0 && !document.getElementById("webProxyCheckbox").checked){
return false;
}
if(IP.dgw.oldserverInputArray.length != 0 &&  document.getElementById("webProxyCheckbox").checked && IP.dgw.oldserverInputArray[0] == server && IP.dgw.oldserverInputArray[1] == port && IP.dgw.oldserverInputArray[2] == username &&  IP.dgw.oldserverInputArray[3] == pswrd ){
return false;
}
if(IP.dgw.oldserverInputArray.length != 0 && !document.getElementById("webProxyCheckbox").checked ){
IP.dgw.serverInputArray[0] = "";
IP.dgw.serverInputArray[1] = "";
IP.dgw.serverInputArray[2] = "";
IP.dgw.serverInputArray[3] = "";
return true;
}
if(server.trim() === ""){
alert("Please enter Proxy Server Name");
return false;
}
if(port.trim()=== ""){
alert("Please enter Port Number");
return false;
}
if(username.trim() === ""){
alert("Please enter User Name");
return false;
}
if(isNaN(port) || (port+"").length > 5){
alert("Please Enter valid Port Number");
return false;
}
else{
if(pswrd == ""){
alert("Password can not be blank");
return false;
}
if(pswrd != cpswrd){
alert("Password and Confirm Password do not match.");
return false
}
else{
IP.dgw.serverInputArray[0] = server
IP.dgw.serverInputArray[1] = port;
IP.dgw.serverInputArray[2] = username;
IP.dgw.serverInputArray[3] = pswrd;
IP.dgw.serverInputArray[4] = 0;
return true;
}
}
return false;
}
this.showDNSIPForm = function() {
var str = "",
vm = document.getElementById("add_dnsIP_form");
str = "<br /><table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>IP Address</td>";
str += "<td><input type='text' name='dnsIP_text' value='' /></td></tr>";
str += "<tr><td colspan='2'><input type='button' class='button' value=' Add '";
str += " onClick='IP.dgw.dnsIPFormAction()' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel '";
str += " onClick='IP.dgw.dnsIPHideForm()' /></td></tr>";
str += "</tbody></table>";
if (vm) {
vm.innerHTML = str;
vm.style.display = "";
document.getElementsByName("dnsIP_text")[0].focus();
}
}
this.showForm = function (ix, ver) {
var is_modify = (ix == null) ? false : true;
var str = "",
vm = document.getElementById("add_form");
var ip = "";
var cost = "";
var data = [];
if (is_modify) {
data = (ver == 'v4') ? this.ndefgw["static"] : this.nv6defgw["static"];
cost = (data[ix]["cost"]) ? data[ix]["cost"] : 1;
}
str = "<br /><table class='datatable'><tbody>";
if (!is_modify) str += "<tr><td class='labelcell'>IP Version</td><td><select id ='ipversion'><option value='v4'>IPv4</option><option value='v6'>IPv6</option></select></td></tr>";
str += "<tr><td class='labelcell'>IP Address</td>";
str += "<tr><td class='labelcell'>IP Address</td>";
if (is_modify) {
str += "<td>" + data[ix]["ipaddr"] + "</td></tr>";
} else {
str += "<td><input type='text' name='ipaddr' value='' /></td></tr>";
}
str += "<tr><td class='labelcell'>Cost</td>";
str += "<td><input type='text' name='cost' value='" + cost + "' /></td></tr>";
str += "<tr><td colspan='2'><input type='button' class='button' value='";
str += (is_modify) ? " Modify " : " Add ";
str += "' onClick='IP.dgw.formAction(";
str += (is_modify) ? ix + ",\"" + ver + "\"" : "";
str += ")' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel '";
str += " onClick='IP.dgw.hideForm()' /></td></tr>";
str += "</tbody></table>";
if (vm) {
vm.innerHTML = str;
vm.style.display = "";
if (is_modify) {
this.popVals(ver, ix, is_modify);
}
}
}
this.popImportedVals = function () {
var i = 0,
key = "",
vm = null,
vm2 = null,
chkboxes = new Array("dgwi_dhcp", "dgwi_pppoe", "dgwi_cell");
for (i = 0; i < chkboxes.length; i++) {
vm = document.getElementsByName(chkboxes[i])[0];
if (vm) {
key = chkboxes[i].replace("dgwi_", "");
vm.checked = this.ndefgw["dynamic"][key]["enable"];
vm2 = document.getElementsByName(key + "_cost")[0];
if (vm2) {
vm2.value = this.ndefgw["dynamic"][key]["cost"];
}
}
}
this.clickAction();
}
this.clickAction = function () {
var i = 0,
key = "",
vm = null,
vm2 = null,
chkboxes = new Array("dgwi_dhcp", "dgwi_pppoe", "dgwi_cell");
for (i = 0; i < chkboxes.length; i++) {
vm = document.getElementsByName(chkboxes[i])[0];
key = chkboxes[i].replace("dgwi_", "");
if (vm) {
vm2 = document.getElementsByName(key + "_cost")[0];
if (vm.checked) {
WebUtil.enableTextField(vm2);
} else if (!vm.checked) {
WebUtil.disableTextField(vm2, "");
}
}
}
}
this.popVals = function (ver, ix, is_modify) {
var i = 0,
vm = null,
keys = new Array("ipaddr", "cost");
if (is_modify) {
keys.splice(1, 0);
}
for (i = 0; i < keys.length; i++) {
vm = document.getElementsByName(keys[i])[0];
if (vm) {
vm.value = (ver == 'v4')?this.ndefgw["static"][ix][keys[i]]:this.nv6defgw["static"][ix][keys[i]];
}
}
return;
}
this.hideForm = function () {
var vm = document.getElementById("add_form");
if (vm) {
vm.innerHTML = "<input type='button' class='button' value=' New ' onClick='IP.dgw.showForm()' />";
}
}
this.dnsIPHideForm = function () {
var vm = document.getElementById("add_dnsIP_form");
if (vm) {
vm.innerHTML = "<input type='button' class='button' value=' New ' onClick='IP.dgw.showDNSIPForm()' />";
}
}
this.formAction = function (ix, ver) {
var ipver = (ver) ? ver : document.getElementById('ipversion').value;
var i = 0,
vm = null,
d = {},
is_modify = (ix == null) ? false : true;
var res = "",
keys = new Array("ipaddr", "cost");
if (is_modify == false) {
for (i = 0; i < keys.length; i++) {
vm = document.getElementsByName(keys[i])[0];
if (vm) {
if ((res = this.validate(keys[i], vm.value, ipver))[0] == true) {
d[keys[i]] = vm.value;
} else {
alert(res[1]);
vm.select();
return;
}
}
}
d["flags"] = {
"added": true,
"edited": false,
"deleted": false
};
if (ipver == 'v4') {
this.ndefgw["static"].push(d);
} else {
d['cost'] = d['cost'] ? d['cost'] : 1;
if (!this.nv6defgw["static"])
this.nv6defgw["static"]= [];
this.nv6defgw["static"].push(d);
}
} else {
keys.splice(1, 0);
d = (ipver == 'v4') ? this.ndefgw["static"][ix] : this.nv6defgw["static"][ix];
if (d["flags"]["deleted"]) return;
if (d) {
for (i = 0; i < keys.length; i++) {
vm = document.getElementsByName(keys[i])[0];
if (vm) {
if ((res = this.validate(keys[i], vm.value, ver))[0] == true) {
d[keys[i]] = vm.value;
} else {
alert(res[1]);
vm.select();
return;
}
}
}
if (!d["flags"]["added"] && !d["flags"]["edited"] && !d["flags"]["edited"]) {
d["flags"]["edited"] = true;
}
}
}
this.hideForm();
this.show_st("static_dgw");
}
this.dnsIPFormAction = function () {
var i=0; vm = null,
d = {},
found = false;
var res = "",
vm = document.getElementsByName("dnsIP_text")[0];
if (vm) {
if ((res = this.validate("dnsIP", vm.value))[0] == true) {
d["value"] = vm.value;
} else {
alert(res[1]);
vm.select();
return;
}
}
d["flags"] = {
"added": true,
"edited": false,
"deleted": false
};
for(i = 0; i < this.dnsIP.length; i++) {
if(this.dnsIP[i].value == vm.value) {
this.dnsIP[i].flags = {
"added": false,
"edited": false,
"deleted": false
}
found = true;
}
}
if(!found) {
this.dnsIP.push(d);
}
this.dnsIPHideForm();
this.show_dnsIP_rows("dns_dgw");
}
this.validate = function (key, val, ver) {
var ix = -1,
emsg = "",
rval = new Array(true, "");
var ipver = "";
ipver = ver;
switch (key) {
case "ipaddr":
emsg = "Please provide a valid IP Address.";
if (val.length == 0) {
rval = new Array(false, emsg);
} else if (val.length > 0) {
if (WebUtil.validateIP(val, ipver) != "") {
rval = new Array(false, emsg);
}
if ((ix = this.getIpDgwIndex(val, ipver)) >= 0) {
rval = new Array(false, "Duplicate IP Address already exists.");
}
}
break;
case "dnsIP":
emsg = "Please provide a valid IP Address.";
if (val.length == 0) {
rval = new Array(false, emsg);
} else if (val.length > 0) {
if (WebUtil.validateIP(val) != "") {
rval = new Array(false, emsg);
}
if ((ix = this.getDNSIpDgwIndex(val, ipver)) >= 0) {
rval = new Array(false, "Duplicate IP Address already exists.");
}
}
break;
case "cost":
default:
emsg = "Enter a valid cost value (Range: 1-255).";
if (val.length > 0) {
if (!val.match(/^\d+$/)) {
rval = new Array(false, emsg);
} else if (parseInt(val) < 1 || parseInt(val) > 255) {
rval = new Array(false, emsg);
}
}
break;
}
return rval;
}
this.getIpDgwIndex = function (ipaddr, ipver) {
var i = 0;
var olddata = [];
data = (ipver == 'v4') ? this.ndefgw["static"] : this.nv6defgw["static"]
if(data){
for (i = 0; i < data.length; i++) {
if (data[i]["ipaddr"] == ipaddr) {
return i;
}
}
}
return -1;
}
this.getDNSIpDgwIndex = function (ipaddr) {
var i = 0;
var olddata = [];
data = this.dnsIP;
if(data){
for (i = 0; i < data.length; i++) {
if (data[i]["value"] == ipaddr && !data[i].flags.deleted) {
return i;
}
}
}
return -1;
}
this.delEntry = function (ix, ver) {
var oix = -1,
d = {},
f = {};
d = (ver == 'v4') ? this.ndefgw["static"][ix] : this.nv6defgw["static"][ix];
if (d) {
oix = this.getIpDgwIndex(d["ipaddr"]);
if (!confirm("Are you sure you want to delete default gateway '" + d["ipaddr"] + "'?")) {
return;
}
if (d["flags"]["added"]) {
(ver == 'v4') ? this.ndefgw["static"].splice(oix, 1) : this.nv6defgw["static"].splice(oix, 1);
} else if (d["flags"]["edited"]) {
d["flags"] = {
"added": false,
"edited": false,
"deleted": true
};
} else if (!d["flags"]["added"] && !d["flags"]["edited"] && !d["flags"]["deleted"]) {
d["flags"] = {
"added": false,
"edited": false,
"deleted": true
};
} else if (d["flags"]["deleted"]) {
d["flags"] = {
"added": false,
"edited": false,
"deleted": true
};
}
this.show_st("static_dgw");
}
}
this.delDNSIPEntry = function (ix) {
d = {};
if (this.dnsIP) {
if (!confirm("Are you sure you want to delete DNS IP '" + this.dnsIP[ix].value + "'?")) {
return;
}
if (this.dnsIP[ix]["flags"]["added"]) {
this.dnsIP.splice(ix, 1);
} else {
this.dnsIP[ix]["flags"] = {
"added": false,
"edited": false,
"deleted": true
};
}
this.show_dnsIP_rows("dns_dgw");
}
}
this.buildCommands = function (view) {
var vm = null,
vm2 = null,
i = 0,
od = this.odefgw,
nd = this.ndefgw,
dnsIP = this.dnsIP,
cmd = new Array();
var key = "",
tcmd = "",
precmd = "ip default-gateway ";
v6precmd = "ipv6 default-gateway ";
for (i = 0; i < nd["static"].length; i++) {
var nds = nd["static"][i];
if (nds["flags"]["added"] || nds["flags"]["deleted"]) {
if (nds["flags"]["deleted"]) {
tcmd = precmd + nds["ipaddr"];
tcmd = "no " + tcmd;
} else {
tcmd = precmd + nds["ipaddr"] + " " + nds["cost"];
}
cmd.push(tcmd);
} else if (nds["flags"]["edited"]) {
var oix = this.getIpDgwIndex(nds["ipaddr"],'v4');
if (oix >= 0) {
tcmd = precmd + nds["ipaddr"] + " " + nds["cost"];
cmd.push(tcmd);
}
}
}
if (this.nv6defgw["static"]){
for (i = 0; i < this.nv6defgw["static"].length; i++) {
var nds = this.nv6defgw["static"][i];
if (nds["flags"]["added"] || nds["flags"]["deleted"]) {
if (nds["flags"]["deleted"]) {
tcmd = v6precmd + nds["ipaddr"];
tcmd = "no " + tcmd;
} else {
tcmd = v6precmd + nds["ipaddr"] + " " + nds["cost"];
}
cmd.push(tcmd);
} else if (nds["flags"]["edited"]) {
var oix = this.getIpDgwIndex(nds["ipaddr"]);
if (oix >= 0) {
tcmd = v6precmd + nds["ipaddr"] + " " + nds["cost"];
cmd.push(tcmd);
}
}
}
}
for (i in nd["dynamic"]) {
var nds = nd["dynamic"];
key = "dgwi_" + i;
vm = document.getElementsByName(key)[0];
vm2 = document.getElementsByName(i + "_cost")[0];
if (vm && vm2 && (vm.checked != nds[i]["enable"] || vm2.value != nds[i]["cost"])) {
tcmd = precmd + "import " + i;
if (vm.checked) {
tcmd += " " + vm2.value;
cmd.push(tcmd);
} else {
cmd.push("no " + tcmd);
}
}
}
for (i = 0; i < this.dnsIP.length; i++) {
precmd = "ip name-server ";
var nds = this.dnsIP[i];
if (nds["flags"]["added"] || nds["flags"]["deleted"]) {
tcmd = precmd + nds["value"];
if (nds["flags"]["deleted"]) {
tcmd = "no " + tcmd;
}
cmd.push(tcmd);
}
}
if(IP.dgw.webProxyFormAction()){
if((!document.getElementById("webProxyCheckbox").checked) ||( IP.dgw.serverInputArray[0]=="" && IP.dgw.serverInputArray[1] == "" && IP.dgw.serverInputArray[2] == "" && IP.dgw.serverInputArray[3] == "")){
cmd.push("no web-proxy");
}
else{
var tempPassword = view ? "********" : IP.dgw.serverInputArray[3].trim()
cmd.push('web-proxy server "'+IP.dgw.serverInputArray[0].trim()+'" port '+IP.dgw.serverInputArray[1]+' username "'+IP.dgw.serverInputArray[2].trim()+'" password "'+tempPassword+'"');
}
}
return cmd;
}
}
function IP() {
this.htmltext = "";
this.configType = "advanced";
this.getConfigHTML = function (errstr) {
var defgw1 = {
"dynamic": {
"dhcp": {
"enable": true,
"cost": 10
},
"pppoe": {
"enable": true,
"cost": 10
},
"cell": {
"enable": true,
"cost": 10
}
},
"static": (new Array())
};
var defgw2 = {
"dynamic": {
"dhcp": {
"enable": true,
"cost": 10
},
"pppoe": {
"enable": true,
"cost": 10
},
"cell": {
"enable": true,
"cost": 10
}
},
"static": (new Array())
};
var dnsIP = new Array();
ArciNavList.setActive("IP");
ArciHelper.setTitle("Network IP Routing Configuration");
this.oldObj = new Array();
this.newObj = new Array();
this.newipv6Obj = [];
this.oldipv6Obj = [];
this.dgw = new ip_default_gw();
this.dgw.nv6defgw["static"] = [];
this.dgw.ov6defgw["static"] = [];
var xDoc = WebUtil.execXml("/screens/cmnutil/getRunningConfig.xml" + "?8212");
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult(xDoc);
}
if (WebUtil.isError(dataNode)) {
alert("Error getting Running config information:" + WebUtil.isError(dataNode));
return;
}
for (var z = 2; z < dataNode.childNodes.length; z++) {
if (dataNode.childNodes[z].hasChildNodes()) {
var val = dataNode.childNodes[z].firstChild.nodeValue;
if (val.search("default-gateway") != -1) {
var fd = false,
fo = false;
var d = {
"ipaddr": "",
"cost": 1
};
var o = {
"dhcp": {},
"pppoe": {},
"cell": {}
};
if (val.match(/ip default-gateway import (.*) (.*)/)) {
var type = "",
tmp = RegExp.$1,
cost = parseInt(RegExp.$2);
switch (tmp) {
case "ppp":
type = "cell";
break;
default:
type = tmp;
break;
}
o[type]["enable"] = true;
o[type]["cost"] = cost;
fo = true;
} else if (val.match(/no ip default-gateway import (.*)/)) {
var type = "",
tmp = RegExp.$1,
cost = 1;
switch (tmp) {
case "ppp":
type = "cell";
break;
default:
type = tmp;
break;
}
o[type]["enable"] = false;
o[type]["cost"] = cost;
fo = true;
} else if (val.match(/ip default-gateway (.*) (.*)/)) {
d["ipaddr"] = RegExp.$1;
d["cost"] = parseInt(RegExp.$2);
fd = true;
} else if (val.match(/ip default-gateway (.*)/)) {
d["ipaddr"] = RegExp.$1;
fd = true;
} else if (val.match(/ipv6 default-gateway (.*)/)) {
var obj = [];var ipaddr_cost = [];
ipaddr_cost = RegExp.$1.split(" ");
obj = {
'ipaddr': ipaddr_cost[0],
'cost': (ipaddr_cost[1]) ? parseInt(ipaddr_cost[1]) : 1,
'flags': {
"added": false,
"edited": false,
"deleted": false
}
}
this.dgw.nv6defgw["static"][this.dgw.nv6defgw["static"].length] = obj;
this.dgw.ov6defgw["static"][this.dgw.ov6defgw["static"].length] = obj;
}
if (fd) {
d["flags"] = {
"added": false,
"edited": false,
"deleted": false
};
defgw1["static"].push(d);
defgw2["static"].push(d);
} else if (fo) {
defgw1["dynamic"][type] = o[type];
defgw2["dynamic"][type] = o[type];
}
} else if (val.search("ipv6 route") != -1) {
var len = this.oldipv6Obj.length;
this.oldipv6Obj[len] = new Object;
this.newipv6Obj[len] = new Object;
var routeinfo = val.split(' ');
this.oldipv6Obj[len].destip = routeinfo[2];
this.newipv6Obj[len].destip =  routeinfo[2];
var nullindex = val.indexOf("null");
if (nullindex != -1) {
this.oldipv6Obj[len].nullif = routeinfo[routeinfo.length-1];
this.newipv6Obj[len].nullif = routeinfo[routeinfo.length-1];
this.oldipv6Obj[len].hopip = "";
this.newipv6Obj[len].hopip = "";
this.newipv6Obj[len].vlan = "";
this.newipv6Obj[len].vlan = "";
this.oldipv6Obj[len].cost = "";
this.newipv6Obj[len].cost = "";
} else {
if (routeinfo[3] == "vlan"){
this.newipv6Obj[len].vlan = routeinfo[4];
this.oldipv6Obj[len].vlan = routeinfo[4];
this.oldipv6Obj[len].hopip = routeinfo[5];
this.newipv6Obj[len].hopip = routeinfo[5];
if (routeinfo[6]) {
this.oldipv6Obj[len].cost = routeinfo[6];
this.newipv6Obj[len].cost = routeinfo[6];
}
else {
this.oldipv6Obj[len].cost = "";
this.newipv6Obj[len].cost = "";
}
}
else{
this.newipv6Obj[len].vlan = "";
this.oldipv6Obj[len].vlan = "";
this.oldipv6Obj[len].hopip = routeinfo[3];
this.newipv6Obj[len].hopip = routeinfo[3];
if (routeinfo[4]) {
this.oldipv6Obj[len].cost = routeinfo[4];
this.newipv6Obj[len].cost = routeinfo[4];
}
else {
this.oldipv6Obj[len].cost = "";
this.newipv6Obj[len].cost = "";
}
}
}
} else if (val.search("ip route") != -1) {
var len = this.oldObj.length;
this.oldObj[len] = new Object;
this.newObj[len] = new Object;
var str = val.substring(9, val.length);
var index = str.indexOf(' ');
this.oldObj[len].destip = str.substring(0, index);
this.newObj[len].destip = str.substring(0, index);
var str1 = str.substring(index + 1, str.length);
var index = str1.indexOf(' ');
this.oldObj[len].destmask = str1.substring(0, index);
this.newObj[len].destmask = str1.substring(0, index);
var str2 = str1.substring(index + 1, str1.length)
if (str2.search("ipsec") == -1) {
if (str2.indexOf(' ') != -1) var index = str2.indexOf(' ');
else var index = str2.length;
if (str2.substring(0, index) == "null") {
this.oldObj[len].nullif = str2.substring(index + 1, str2.length);
this.newObj[len].nullif = str2.substring(index + 1, str2.length);
this.oldObj[len].hopip = "";
this.newObj[len].hopip = "";
this.oldObj[len].cost = "";
this.newObj[len].cost = "";
} else {
this.oldObj[len].hopip = str2.substring(0, index);
this.newObj[len].hopip = str2.substring(0, index);
if (str2.indexOf(' ') != -1) {
this.oldObj[len].cost = str2.substring(index + 1, str2.length);
this.newObj[len].cost = str2.substring(index + 1, str2.length);
}
else {
this.oldObj[len].cost = "";
this.newObj[len].cost = "";
}
}
this.oldObj[len].ipsec = "";
this.newObj[len].ipsec = "";
} else {
var ipseckey = "ipsec";
var strArr = str2.split(" ");
this.oldObj[len].hopip = "";
this.newObj[len].hopip = "";
this.oldObj[len].cost = "";
this.newObj[len].cost = "";
this.oldObj[len].ipsec = strArr[1];
this.newObj[len].ipsec = strArr[1];
}
}
}
}
var dnsIPXmlDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + "show ip domain-name");
var dataNode = null;
if (dnsIPXmlDoc != null) {
dataNode = WebUtil.getResult(dnsIPXmlDoc);
}
for (var z = 2; z < dataNode.childNodes.length; z++) {
if (dataNode.childNodes[z].hasChildNodes()) {
var val = dataNode.childNodes[z].firstChild.nodeValue;
if (WebUtil.validateIP(val, "") == "") {
obj = {
"value": val,
'flags': {
"added": false,
"edited": false,
"deleted": false
}
};
dnsIP.push(obj);
}
}
}
var webPrxyXmlDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + "show web-proxy");
if (dnsIPXmlDoc != null) {
var dataNode = WebUtil.getResult(webPrxyXmlDoc);
var dataNodeChildLen = dataNode.childNodes.length;
for(var z=0;z<dataNodeChildLen;z++){
IP.dgw.oldserverInputArray.push(dataNode.childNodes[z].firstChild.nodeValue.split(":")[1].trim());
}
}
this.dgw.init(defgw1, defgw2, dnsIP);
this.display(errstr);
}
this.displayTabsHeader = function () {
if (this.configType == "advanced") return ConfigSwitchHeader.getGlobalSwitchHeaderHTML("I");
else return NetworkHeader.getWlanHeader("iproute");
}
this.display = function (errstr) {
var ipver = '';var ipv6addrlen=""
this.htmltext = "";
this.htmltext += WebUtil.headerWithHelp("<h2 class='sectiontitle' align='left'><em> Network > IP > </em> IP Routing</h2>", "help_basic.html#IP_Routing");
this.htmltext += ConfigSwitchHeader.getIpHeaderHTML("ir");
this.htmltext += "<div id='tabcontentscontainer'>";
this.htmltext += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
this.htmltext += this.dgw.show();
this.htmltext += "<br />";
this.htmltext += "<div class='containerheader' align='left'><h3>IP Routes</h3></div>";
this.htmltext += "<div class='tablecontainer'><table class='datatable zebrastrip'>";
this.htmltext += "<tbody><tr><th>Destination IP Address</th><th>Destination mask</th><th>Next Hop (Forwarding Router Address) </th><th>vlan</th><th>Cost</th><th>IPSec Map Name</th><th>Null Interface</th><th> Action</th><tr>";
for (var i = 0; i < this.newObj.length; i++) {
if (this.newObj[i] != null) {
var nullif = (this.newObj[i].nullif == null) ? "" : this.newObj[i].nullif;
var cost = this.newObj[i].cost;
if (cost == "") cost = "1";
this.htmltext += "<tr align='left'> <td> " + this.newObj[i].destip + "</td> <td>" + this.newObj[i].destmask + " </td> <td>" + this.newObj[i].hopip + "</td><td>" + "" +"</td><td>" + cost + "</td><td>" + this.newObj[i].ipsec + "</td><td>" + nullif + "</td>  <td><input class='button' type='button' value='Delete' onClick='IP.ondeleteroute(\"ipv4\"," + i + ")'></td></tr>";
}
}
for (var i = 0; i < this.newipv6Obj.length; i++) {
if (this.newipv6Obj[i] != null) {
var cost = this.newipv6Obj[i].cost;
var nullif = (this.newipv6Obj[i].nullif == undefined) ? "" : this.newipv6Obj[i].nullif;
if (cost == "") cost = "1";
ipv6addrlen = this.newipv6Obj[i].destip.split('/')
this.htmltext += "<tr align='left'> <td> " + ipv6addrlen[0] + "</td> <td>"+ ipv6addrlen[1]+" </td> <td>" + this.newipv6Obj[i].hopip + "</td><td>" + this.newipv6Obj[i].vlan +"</td><td>" + cost + "</td><td> N/A </td><td> "+ nullif +" </td>  <td><input class='button' type='button' value='Delete' onClick='IP.ondeleteroute(\"ipv6\"," + i + ")'></td></tr>";                }
}
this.htmltext += "<tr class='datatableplaintr'><td align='left' colspan='7'><input class='button' type='button' value='Add' OnClick='IP.addroute(0,0)'></td><tr>";
this.htmltext += "</table></div>";
this.htmltext += this.dgw.dnsIPshow();
this.htmltext += this.dgw.webProxyShow();
this.htmltext += WebUtil.showApplyCommandBar("&nbsp;", "IP.toggleCommands(this)", "IP.onSubmit()");
this.htmltext += "</div>";
this.htmltext += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = this.htmltext;
this.dgw.enableWebProxyDiv();
this.dgw.popImportedVals();
if (errstr != null) {
var vm = WebUtil.show('result', true);
vm.innerHTML = errstr;
}
}
this.ondeleteroute = function (ipver, index) {
if (confirm("Are you sure you want to delete the entry?")) {
if (ipver == 'ipv4') this.newObj[index] = null;
else this.newipv6Obj[index] = null;
this.display();
}
}
this.getIpsecMapNode = function () {
var cmd = "show crypto-local ipsec-map";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if (WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
return dataNode;
}
this.getIpsecMapObj = function () {
var mapArr = new Array();
var node = this.getIpsecMapNode();
if (node == null) return null;
var data = node.getElementsByTagName("data");
for (var i = 0; i < data.length; i++) {
var dataStr = (data[i].hasChildNodes()) ? data[i].firstChild.nodeValue : "";
if (dataStr.match(new RegExp("Crypto Map Template\"(.*)\" (.*)"))) {
var len = mapArr.length;
mapArr[len] = new Object();
mapArr[len].name = RegExp.$1;
mapArr[len].priority = RegExp.$2;
}
}
return mapArr;
}
this.showIpsecMap = function () {
var str = "";
var obj = this.getIpsecMapObj();
str = "<select name='ipsec'>";
if (obj != null) {
for (var i = 0; i < obj.length; i++) {
str += "<option value='" + obj[i].name + "'>" + obj[i].name + "</option>";
}
}
str += "</select>";
return str;
}
this.showparam = function (ipver, addedit) {
var k = " ";
ipver = (typeof(ipver) == "string") ? ipver : ipver.value;
if (addedit != 0) k = ' disabled ';
var innerHTML = "";
innerHTML += "<table class='datatable'>";
if (ipver == 'ipv4') {
innerHTML += "<tr align='left'> <td class='labelcell' colspan='2'> Destination IP Address</td> <td> <input type='text' size='15' name='destip' " + k + "  > </td> </tr>";
innerHTML += "<tr align='left'> <td class='labelcell' colspan='2'> Destination Network Mask</td> <td> <input  type='text' size='15' name='destmask' " + k + "> </td> </tr>";
} else {
innerHTML += "<tr align='left'> <td class='labelcell' colspan='2'> Destination IP Address/Prefix-length</td> <td> <input type='text' size='15' name='destip' " + k + "  > </td> </tr>";
}
innerHTML += "<tr align='left'><td colspan='3' class='labelcell'>Forwarding Settings</td></tr>";
innerHTML += "<tr align='left'><td class='labelcell' colspan='3'><input type='radio' class='radiocheckbox' name='forwardSetting' onClick='IP.onChangeSetting(\""+ipver+"\")' checked />";
innerHTML += "Using Forwarding Router's Address</td></tr>";
innerHTML += "<tr align='left'><td width='5' class='labelcell'>&nbsp;</td><td class='labelcell'> Next Hop IP Address </td>";
if(ipver == 'ipv6')
innerHTML += " <td> <input  type='text' onblur = 'vlan_style()' size='15' name='hopip'> </td> </tr>";
else
innerHTML += " <td> <input  type='text' size='15' name='hopip'> </td> </tr>";
if (ipver == 'ipv6'){
innerHTML += "<tr id = 'vlanrow' align='left'><td width='5' class='labelcell'>&nbsp;</td><td class='labelcell'> Vlan</td>";
innerHTML += " <td> <input  type='text' size='15' name='vlan'> </td> </tr>";
}
innerHTML += "<tr align='left'><td width='5' class='labelcell'>&nbsp;</td> <td class='labelcell'> Cost </td>";
innerHTML += " <td> <input  type='text' size='15' name='cost'> </td> </tr>";
if (ipver == 'ipv4') {
innerHTML += "<tr align='left'><td class='labelcell' colspan='3'><input type='radio' class='radiocheckbox' name='forwardSetting' onClick='IP.onChangeSetting(\""+ipver+"\")' />";
innerHTML += "Using IPSec Name Map</td></tr>";
innerHTML += "<tr align='left'><td width='5' class='labelcell'>&nbsp;</td><td class='labelcell'> IPSec Name Map </td>";
innerHTML += "<td>" + this.showIpsecMap() + "</td> </tr>";
}
innerHTML += "<tr align='left'><td class='labelcell' colspan='3'><input type='radio' class='radiocheckbox' name='forwardSetting' onClick='IP.onChangeSetting(\""+ipver+"\")' />";
innerHTML += "Using Null Interface</td></tr>";
innerHTML += "</table></div>";
document.getElementById('iproute').innerHTML = innerHTML;
}
vlan_style=function()
{
var ip = document.getElementsByName("hopip")[0].value;
var flag=validateIPv6ll(ip);
if(flag.length>0)
{
document.getElementsByName("vlan")[0].disabled=false;
}
else
{
document.getElementsByName("vlan")[0].disabled=true;
document.getElementsByName("vlan")[0].value = "";
}
}
validateIPv6ll=function(ipv6lladd1)
{
var baseStr = ipv6lladd1.substring(0, 4)
var reg = /^fe[8-9a-bA-B][0-9a-bA-B]$/;
if(reg.test(baseStr) == false) {
var clrs="red"
var flag="";
}
else
var flag="valid IPv6 link local address";
return flag;
}
this.addroute = function (addedit, index) {
this.htmltext = "<DIV id=titlenbuttons>";
if (addedit == 0) this.htmltext += "<h2 class='sectiontitle' align='left'><em> Network > IP > </em> Add Static Route</h2>";
else this.htmltext += "<h2 class='sectiontitle' align='left'><em> Network > IP > </em> Edit Static Route ()</h2>";
this.htmltext += "<DIV id=toppagebuttons><INPUT class=button onclick=\"IP.display()\" type=button value=\"&laquo; Back\"></DIV></DIV>";
this.htmltext += ConfigSwitchHeader.getIpHeaderHTML("ir");
this.htmltext += "<div id='tabcontentscontainer'>";
this.htmltext += "<table width=100%>";
this.htmltext += "<tr><td class='labelcell' colspan='2'>IP Version</td><td><select id='ipversion' onchange='IP.showparam(this," + addedit + ")'><option value='ipv4'>IPv4</option><option value='ipv6'>IPv6</option></select></td></tr>";
this.htmltext += "<tr><td>";
this.htmltext += "<div class='genericcontainer' id = 'iproute'>";
this.htmltext += "</table></td></tr></div>";
this.htmltext += "<tr><td><div id='result'> </div></td></tr>";
if (addedit == 0) this.htmltext += "<tr align='right'><td colspan='4' align='right'> <input type='button' value='Done' class='button' onClick='IP.onaddroute(0,0)'> <input type='button' value='Cancel' class='button' onClick='IP.display()'></td></tr>";
else this.htmltext += "<tr align='right'><td colspan='4' align='right'> <input type='button' value='Done' class='button' onClick='IP.onaddroute(1," + index + ")'> <input type='button' value='Cancel' class='button' onClick='IP.display()'></td></tr>";
this.htmltext += "</table> </div>";
this.htmltext += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = this.htmltext;
this.showparam('ipv4', addedit);
WebUtil.sortOptions(document.getElementsByName("ipsec")[0]);
this.onChangeSetting('ipv4');
}
this.onChangeSetting = function (ipver) {
var fSetting = document.getElementsByName('forwardSetting');
var hopip = document.getElementsByName('hopip')[0];
if(ipver == 'ipv6')
var vlan = document.getElementsByName('vlan')[0];
var cost = document.getElementsByName('cost')[0];
var ipsec = document.getElementsByName('ipsec')[0];
if(ipver == 'ipv4')
WebUtil.sortOptions(ipsec);
if (fSetting[0].checked) {
if(ipver == 'ipv4'){
ipsec.value = "";
WebUtil.enableTextField(ipsec, false);
}
WebUtil.enableTextField(hopip, true);
if(ipver == 'ipv6')
WebUtil.enableTextField(vlan, true);
WebUtil.enableTextField(cost, true);
} else if (fSetting[1].checked && ipver == 'ipv4') {
hopip.value = "";
cost.value = "";
WebUtil.enableTextField(hopip, false);
WebUtil.enableTextField(cost, false);
WebUtil.enableTextField(ipsec, true);
} else {
hopip.value = "";
if(ipver == 'ipv6')
{vlan.value = "";
WebUtil.enableTextField(vlan, false);
};
cost.value = "";
WebUtil.enableTextField(hopip, false);
WebUtil.enableTextField(cost, false);
if(ipver == 'ipv4'){
ipsec.value = "";
WebUtil.enableTextField(ipsec, false);
}
}
}
this.onaddroute = function (addeditflag, index) {
var ipver = document.getElementById('ipversion');
var ip = (document.getElementsByName('destip')[0]).value;
var hopip = (document.getElementsByName('hopip')[0]).value;
if(ipver.value == 'ipv6')
var vlan = (document.getElementsByName('vlan')[0]).value;
var cost = (document.getElementsByName('cost')[0]).value;
var splitipv6 = [];
var fSetting = document.getElementsByName('forwardSetting');
var nullif = null;
var fRouter = true;
if(ipver.value == 'ipv6'){
nullif = (fSetting[1].checked) ? 0 : null;
fRouter = (fSetting[0].checked) ? true : false;
}
if (ipver.value == 'ipv4') {
var mask = (document.getElementsByName('destmask')[0]).value;
if ((document.getElementsByName('ipsec')[0]).disabled == false) var ipsec = (document.getElementsByName('ipsec')[0]).value;
else var ipsec = "";
nullif = (fSetting[2].checked) ? 0 : null;
fRouter = (fSetting[0].checked) ? true : false;
}
if (ipver.value == 'ipv4') {
var flagip = WebUtil.validateIP(ip);
if (flagip.length != 0) {
var clrs = "red";
this.getResult("Invalid Destination IP address", clrs);
return;
}
var flagip = WebUtil.validateIP(mask);
if (flagip.length != 0) {
var clrs = "red";
this.getResult("Invalid Mask address", clrs);
return;
}
if (nullif == null) {
var flagip = WebUtil.validateIP(hopip);
var ipsecFlag = JsspCore.trim(ipsec);
if (flagip.length != 0 && ipsecFlag == null) {
var clrs = "red";
this.getResult("Invalid Hop IP address or IPSec Name Map", clrs);
return;
}
}
if ((fRouter == true) && ((cost!="" && cost > 255) || (isNaN(cost)) || (cost < 1))) {
var clrs = "red";
this.getResult("Enter a valid cost value (Range: 1-255).", clrs);
return;
}
if (addeditflag == 0) {
for (n = 0; n < this.newObj.length; n++) {
if (this.newObj[n] == null) continue;
if (fSetting[0].checked) {
if ((this.newObj[n].destip == ip) && (this.newObj[n].destmask == mask) && (this.newObj[n].hopip == hopip)) {
alert("There is already a static route for this ip/mask");
return;
}
} else if (fSetting[1].checked) {
if ((this.newObj[n].destip == ip) && (this.newObj[n].destmask == mask) && (this.newObj[n].ipsec != null && this.newObj[n].ipsec != "")) {
alert("There is already a static route for this ip/mask");
return;
}
} else {
if ((this.newObj[n].destip == ip) && (this.newObj[n].destmask == mask) && (this.newObj[n].nullif == nullif)) {
alert("There is already a static route for this ip/mask");
return;
}
}
}
var len = this.newObj.length;
this.newObj[len] = new Object();
} else len = index;
this.newObj[len].destip = ip;
this.newObj[len].destmask = mask;
this.newObj[len].hopip = hopip;
this.newObj[len].cost = cost;
this.newObj[len].ipsec = ipsec;
this.newObj[len].nullif = nullif;
}
if (ipver.value == 'ipv6') {
if (addeditflag == 0) {
var flagipv6 = "Enter a valid IPv6 prefix";;
splitipv6 = ip.split('/')
if (splitipv6.length != 2) {
flagipv6 = "Enter a valid IPv6 prefix";
} else {
var prefixval = splitipv6[0];
flagipv6 = (WebUtil.validateIP(prefixval, "v6").length == 0) ? "" : flagipv6;
var prefixlen = splitipv6[1];
flagipv6 = ((prefixlen < 0 || prefixlen > 128) && flagipv6.length == 0) ? "Enter a valid IPv6 prefix" : flagipv6;
}
if (flagipv6.length != 0) {
var clrs = "red";
this.getResult(flagipv6, clrs);
return;
}
var flagipv6 = WebUtil.validateIP(hopip, 'v6');
if (flagipv6.length != 0 && nullif == null) {
var clrs = "red";
this.getResult("Invalid Next Hop IP address ", clrs);
return;
}
var llflag = validateIPv6ll(hopip);
if (llflag.length>0 && isNaN(parseInt(vlan))) {
var clrs = "red";
this.getResult("Invalid vlan ", clrs);
return;
}
if ((fRouter == true) && ((cost!="" && cost > 255) || (isNaN(cost)) || (cost < 1))) {
var clrs = "red";
this.getResult("Enter a valid cost value (Range: 1-255).", clrs);
return;
}
for (n = 0; n < this.newipv6Obj.length; n++) {
if (this.newipv6Obj[n] == null) continue;
if (this.newipv6Obj[n].destip == ip && this.newipv6Obj[n].hopip == hopip) {
alert("There is already a static route for this ipv6");
return;
}
}
var len = this.newipv6Obj.length;
this.newipv6Obj[len] = [];
} else len = index;
this.newipv6Obj[len].destip = ip;
this.newipv6Obj[len].hopip = hopip;
this.newipv6Obj[len].vlan = vlan;
this.newipv6Obj[len].cost = cost;
this.newipv6Obj[len].nullif = nullif;
}
this.display();
}
this.editroute = function (index) {
var ipver = document.getElementById('ipversion').value;
this.addroute(1, index);
if (ipver == 'ipv6') {
(document.getElementsByName('destip')[0]).value = this.newObj[index].destip;
(document.getElementsByName('destmask')[0]).value = this.newObj[index].destmask;
(document.getElementsByName('hopip')[0]).value = this.newObj[index].hopip;
(document.getElementsByName('cost')[0]).value = this.newObj[index].cost;
} else {
(document.getElementsByName('destip')[0]).value = this.newipv6Obj[index].destip;
(document.getElementsByName('hopip')[0]).value = this.newipv6Obj[index].hopip;
(document.getElementsByName('vlan')[0]).value = this.newipv6Obj[index].vlan;
(document.getElementsByName('cost')[0]).value = this.newipv6Obj[index].cost;
}
}
this.ipv6commands = function () {
for (var i = 0; i < this.newipv6Obj.length; i++) {
if (i < this.oldipv6Obj.length) {
if (this.newipv6Obj[i] == null) {
var cmd = "";
cmd = "no ipv6 route " + this.oldipv6Obj[i].destip + " ";
cmd += ( !this.oldipv6Obj[i].nullif && this.oldipv6Obj[i].vlan != "") ? "vlan " + this.oldipv6Obj[i].vlan + " " :"";
cmd += (this.oldipv6Obj[i].hopip != "") ? this.oldipv6Obj[i].hopip : "";
cmd +=  (this.oldipv6Obj[i].nullif)?' null '+this.oldipv6Obj[i].nullif:"";
this.commands[this.commands.length] = cmd;
} else {
if (this.oldipv6Obj[i].nullif != this.newipv6Obj[i].nullif || this.oldipv6Obj[i].destip != this.newipv6Obj[i].destip || this.oldipv6Obj[i].hopip != this.newipv6Obj[i].hopip || this.oldipv6Obj[i].cost != this.newipv6Obj[i].cost || this.oldipv6Obj[i].vlan != this.newipv6Obj[i].vlan) {
var cmd = "";
cmd = "ipv6 route " + this.newipv6Obj[i].destip + " ";
cmd += (this.newipv6Obj[i].vlan != "") ? "vlan " + this.newipv6Obj[i].vlan + " " :"";
cmd += (this.newipv6Obj[i].hopip != "") ? this.newipv6Obj[i].hopip + " " + this.newObj[i].cost : " ";
cmd +=  (this.newipv6Obj[i].nullif) != null?' null '+this.newipv6Obj[i].nullif:"";
this.commands[this.commands.length] = cmd;
}
}
} else if (i >= this.oldipv6Obj.length) {
if (this.newipv6Obj[i] != null) {
var cmd = "";
cmd = "ipv6 route " + this.newipv6Obj[i].destip + " ";
cmd += (this.newipv6Obj[i].vlan != "") ? "vlan " + this.newipv6Obj[i].vlan + " " :"";
cmd += (this.newipv6Obj[i].hopip != "") ? this.newipv6Obj[i].hopip + " " + this.newipv6Obj[i].cost : " ";
cmd += (this.newipv6Obj[i].nullif != null)?' null '+this.newipv6Obj[i].nullif:"";
this.commands[this.commands.length] = cmd;
}
}
}
}
this.command = function (view) {
this.commands = new Array();
var ipdgw = this.dgw.buildCommands(view);
if (ipdgw.length > 0) {
this.commands = this.commands.concat(ipdgw);
}
this.ipv6commands();
for (var i = 0; i < this.newObj.length; i++) {
if (i < this.oldObj.length) {
if (this.newObj[i] == null) {
var cmd = "";
cmd = "no ip route " + this.oldObj[i].destip + " " + this.oldObj[i].destmask + " ";
if (this.oldObj[i].nullif != null) {
cmd += "null 0";
} else {
cmd += (this.oldObj[i].hopip != "") ? this.oldObj[i].hopip : "ipsec \"" + this.oldObj[i].ipsec + "\"";
}
this.commands[this.commands.length] = cmd;
}
else {
if (this.oldObj[i].destip != this.newObj[i].destip || this.oldObj[i].destmask != this.newObj[i].destmask || this.oldObj[i].hopip != this.newObj[i].hopip || this.oldObj[i].cost != this.newObj[i].cost || this.oldObj[i].ipsec != this.newObj[i].ipsec) {
var cmd = "";
cmd = "ip route " + this.newObj[i].destip + " " + this.newObj[i].destmask + " ";
if (this.newObj[i].nullif != null) {
cmd += "null 0";
} else {
cmd += (this.newObj[i].hopip != "") ? this.newObj[i].hopip + " " + this.newObj[i].cost : "ipsec \"" + this.newObj[i].ipsec + "\"";
}
this.commands[this.commands.length] = cmd;
}
}
}
else if (i >= this.oldObj.length) {
if (this.newObj[i] != null) {
var cmd = "";
cmd = "ip route " + this.newObj[i].destip + " " + this.newObj[i].destmask + " ";
if (this.newObj[i].nullif != null) {
cmd += "null 0";
} else {
cmd += (this.newObj[i].hopip != "") ? this.newObj[i].hopip + " " + this.newObj[i].cost : "ipsec \"" + this.newObj[i].ipsec + "\"";
}
this.commands[this.commands.length] = cmd;
}
}
}
}
this.toggleCommands = function (srcElt) {
elt = document.getElementById('commands');
if (elt.style.display == 'block') {
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else {
this.command(true);
var fillcommand = "";
for (var i = 0; i < this.commands.length; i++){
fillcommand += this.commands[i] + "<br>";
}
if (fillcommand.length <= 0){
fillcommand = WebUtil.noChangeMsg;
}
var vm = document.getElementById('commands');
vm.innerHTML = fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
}
}
this.onSubmit = function () {
this.command(false);
if (this.commands == WebUtil.noChangeMsg) return;
var res = '';
if(this.commands.length === 0)
return;
for (var n = 0; n < this.commands.length; n++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + this.commands[n]);
var dataNode = null;
if (xDoc != null) dataNode = WebUtil.getResult(xDoc);
var errmsg = WebUtil.isError(dataNode);
var warnflag = (errmsg != null) ? (errmsg.match(/^Warning:/)) : null;
warnflag = (errmsg != null) ? (errmsg.match(/until a reboot/)) : null;
if (errmsg != null && !warnflag) {
res += "<font color='red'>Error processing command '" + this.commands[n] + "':" + errmsg + "</font><br>";
} else {
if (warnflag) {
res = "<font color='red'>Warning : " + errmsg + "</font><br>";
} else {
res = "<font color='blue'>Configuration Updated Successfully</font><br>";
}
}
}
var vm = WebUtil.show('result', true);
vm.innerHTML = res;
this.getConfigHTML(res);
}
this.getResult = function (res, clr) {
var tableHTML = "<font color='" + clr + "'>" + res + "</font>";
var result = document.getElementById('result');
result.innerHTML = tableHTML;
}
this.onCheckSwitchGateway = function () {
var gatewayCheckboxValue = document.getElementsByName('switchgatewaycheckbox')[0];
var switchgateway = document.getElementsByName('switchgateway')[0];
if (gatewayCheckboxValue.checked) {
switchgateway.value = "";
WebUtil.disableTextField(switchgateway);
} else {
WebUtil.enableTextField(switchgateway);
}
}
}
IP = new IP();
function Neighbor () {
this.URL="/screens/switch/config_controller.html?mode=";
this.neighborInfo=new Array();
this.display = function ()
{
var tableHTML= "<h2 class='sectiontitle' align='left'><em>Network > IP > </em> Neighbors</h2>";
tableHTML+= ConfigSwitchHeader.getIpHeaderHTML ('nb');
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody><tr>";
tableHTML += "<th>IPv6 Address</th><th>Age</th><th>Link-layer Addr</th><th> State</th><th>VLAN Interface</th><th>Actions</th></tr>";
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +"?show ipv6 neighbors");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
alert ("Error getting ipv6 neighbors");
return;
}
dataNode = WebUtil.parseCliTable(xDoc);
if(dataNode.length) {
th = dataNode[0].th;
this.neighborInfo = dataNode[0].rows;
for(var n=0; n<this.neighborInfo.length; n++) {
var neighborIp = "";
tableHTML += "<tr>";
for(var m=0; m<th.length; m++) {
if (m!= 4) {
tableHTML += "<td>"+this.neighborInfo[n][m]+"</td>";
} else {
tableHTML += "<td>"+this.neighborInfo[n][m].split(" ")[1]+"</td>";
}
if(m == 0) {
neighborIp = this.neighborInfo[n][m];
}
}
tableHTML += "<td class='actionscell'><input type=\"button\" value=\" Edit \" class=\"button\" onClick=\"Neighbor.onEditNeighbor('" + neighborIp + "','"+n+"')\""+SwitchMainTree.shouldEnable()+"><input type=\"button\" value=\" Delete \" class=\"button\" onClick=\"Neighbor.onDeleteNeighbor('"
+ neighborIp + "','"+n+"')\""+SwitchMainTree.shouldEnable()+"></td>";
tableHTML += "</tr>";
}
}
tableHTML +=
"<tr class=\"darkrow datatableplaintr\"><td colspan=\"6\"><input type=\"button\" value=\" Add \" class=\"button\" onClick=\"Neighbor.addNewNeighbor()\""+SwitchMainTree.shouldEnable()+"></td></tr>";
tableHTML += "</table></div><div style='width:100%' id=\"add\"></div>";
tableHTML += "</div>";
var vm = WebUtil.show ('displayArea', true);
ArciNavList.setActive( "IP" );
ArciHelper.setTitle("Network Ipv6 neighbors Configuration");
vm.innerHTML = tableHTML;
return tableHTML;
}
this.addNewNeighbor = function ()
{
var tableHTML = "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<th colspan=\"2\">Add New Ipv6 Neighbor</th></tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>IPv6 Address</td>";
tableHTML += "<td><input type=\"text\" name=\'IPv6 Address\' size='20'></td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Link-layer Addr</td>";
tableHTML += "<td><input type=\"text\" name='Link-layer Addr' size='20'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>VLAN Interface</td>";
tableHTML += "<td><input type=\"text\" name=\"Interface\" size='4'></td></tr>";
tableHTML += "<tr class=\"darkrow\"><td colspan=\"4\" align=\"right\"> <input type=\"button\" value=\" Done\" class=\"button\" onClick='Neighbor.onAddNeighbor(0)'>&nbsp;<input type=\"button\" value=\" Cancel \" class=\"button\" onClick=\"Neighbor.cancel()\"><div align='left' style='display:none;color:#FF0000'id='result'><div></td></tr>";
tableHTML+="<tr><td colspan=2><div id='commands-container' class='genericcontainer'>";
tableHTML+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"Neighbor.ToggleCommands(this,0);\">View Commands</a/></div>";
tableHTML+="<div id='commands'></div></div></td></tr>";
tableHTML += "</table></div>";
var vm = WebUtil.show ('add', true);
vm.innerHTML = tableHTML;
}
this.onAddNeighbor = function (isEditMode,index)
{
var commands=this.getCommands(isEditMode,index);
if(commands.length > 0) {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[0]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
var res = WebUtil.show ('result', true);
res.innerHTML = WebUtil.isError (dataNode);
return;
}
location=this.URL+"neighbors";
}
}
this.getCommands = function (isEdit, index)
{
var cmd = "ipv6 neighbor";
var l_input = new Array("IPv6 Address","Interface","Link-layer Addr");
var flag = false;
for (var i=0; i<l_input.length; i+=1) {
vms = document.getElementsByName(l_input[i])[0];
if(vms.value!= "") {
flag = true;
}
}
if (flag == false) {
var txt= "NO CHANGES MADE";
return new Array(txt);
}
if (isEdit) {
var tmp = "", vms = document.getElementsByName("Link-layer Addr")[0];
if (index >= 0) {
if (document.getElementsByName( "Link-layer Addr")[0].value == this.neighborInfo[index][2]) {
var txt= "NO CHANGES MADE";
return new Array(txt);
}
}
if(vms.value.length > 0) {
if (!WebUtil.validateMacAddress(vms.value)) {
alert("Please enter a valid link-layer address");
vms.select();
return new Array();
}else if(vms.value.length == 0) {
alert("Please enter Link-layer Addr");
vms.select();
return new Array();
} else {
cmd += " " + document.getElementsByName("IPv6 Address")[0].value + " vlan " + document.getElementsByName("Interface")[0].value + " " + vms.value ;
return new Array(cmd);
}
}
} else {
for(var i=0; i<l_input.length; i+=1) {
var tmp = "", vms = document.getElementsByName(l_input[i])[0];
if(vms) {
if(l_input[i] == "IPv6 Address") {
var val_ip_str = WebUtil.validateIPv6(vms.value);
if(val_ip_str != "" && vms.value != "0.0.0.0" ) {
alert("Please enter a valid Ipv6 address");
vms.select();
return new Array();
}
var Neighboripv6_flag = this.isNeighboripv6Exist(vms.value);
if(Neighboripv6_flag) {
alert("Neighboripv6 already exists, please enter a different Neighbor ipv6");
vms.select();
return new Array();
}
tmp = vms.value;
}
if (l_input[i] == "Interface") {
var tmp = "", vms = document.getElementsByName(l_input[i])[0];
if(vms.value.length > 0 && vms.value == parseInt(vms.value)) {
tmp = "vlan " + vms.value;
} else {
alert("Please enter a valid vLan interface");
vms.select();
return new Array();
}
}
if (l_input[i] == "Link-layer Addr") {
var tmp = "", vms = document.getElementsByName(l_input[i])[0];
if(vms.value.length > 0) {
if (!WebUtil.validateMacAddress(vms.value)) {
alert("Please enter a valid link-layer address");
vms.select();
return new Array();
}
tmp = vms.value;
}else if(vms.value.length == 0) {
alert("Please enter Link-layer Addr");
vms.select();
return new Array();
}
}
if(tmp.length > 0) {
cmd += " "+tmp;
} else {
continue;
}
}
}
return new Array(cmd);
}
}
this.isNeighboripv6Exist = function(neighboripv6) {
var i=0;
for(var i=0; i<this.neighborInfo.length; i++) {
if(this.neighborInfo[i][0] == neighboripv6) {
return true;
}
}
return false;
}
this.cancel = function () {
WebUtil.show ('add', false);
}
this.cancelEdit = function(index)
{
var vm = WebUtil.show ('add', false);
}
this.ToggleCommands = function(srcElt, isEdit, index) {
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
document.getElementById('commands').innerHTML="";
} else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = Neighbor.getCommands(isEdit, index);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++) {
text += commands[n] + "<br>";
}
}
cmdtext.innerHTML =text;
}
}
this.onEditNeighbor = function (neighborIp,index)
{
var tableHTML = "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<th colspan=\"2\">Edit ipv6 neighbor</th></tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>IPv6 Address</td>";
tableHTML += "<td><input type=\"text\" size=\"20\" name=\'IPv6 Address\' value='"+this.neighborInfo[index][0]+"' disabled='true' /></td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Link-layer Addr</td>";
tableHTML += "<td><input type=\"text\" size=\"20\" name='Link-layer Addr' value='"+this.neighborInfo[index][2]+"'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>VLAN Interface</td>";
tableHTML += "<td><input type='text' name='Interface' size='4' value='"+this.neighborInfo[index][4].split(" ")[1]+"' disabled='true'></td></tr>";
tableHTML += "<tr class=\"darkrow\"><td colspan=\"4\" align=\"right\"><input type=\"button\" value=\" Done\" class=\"button\" onClick='Neighbor.onAddNeighbor(1," +index+ ")'>&nbsp;<input type=\"button\" value=\" Cancel \" class=\"button\" onClick=\"Neighbor.cancelEdit('"+index+"')\"></td></tr>";
tableHTML+="<tr><td colspan=2><div id='commands-container' class='genericcontainer'>";
tableHTML+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"Neighbor.ToggleCommands(this,1," +index+ ");\">View Commands</a/></div>";
tableHTML+="<div id='commands'></div></div></td></tr>";
tableHTML += "</table>";
var vm = WebUtil.show ('add', true);
vm.innerHTML = tableHTML;
}
this.onDeleteNeighbor = function (neighborIp,index) {
if(!confirm("Are you sure you want to delete the ipv6 neighbor "+neighborIp+"?")) {
return;
}
var command = "no ipv6 neighbor \"" + neighborIp +"\" " +this.neighborInfo[index][4];
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode)) {
alert ("Error deleting pool:"+WebUtil.isError(dataNode));
return;
}
location=this.URL+"neighbors";
}
}
Neighbor = new Neighbor();
