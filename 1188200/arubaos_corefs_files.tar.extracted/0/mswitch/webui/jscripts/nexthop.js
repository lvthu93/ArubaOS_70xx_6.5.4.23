function nextHop() {
var nativeNextHopObj  = {} ;
var alteredNextHopObj = {} ;
var displaycommands = [];
var cliCommands     = [];
var addEditIPPriSt  = "";
var deletedNextHopNameArr = [];
this.getHTML = function() {
ArciNavList.setActive( "IP" );
var dataRows = this.getData();
var tableHTML = "";
var nameArr = [];
tableHTML +="<h2 class='sectiontitle'><em>Network > IP > </em> Nexthop</h2>";
tableHTML += ConfigSwitchHeader.getIpHeaderHTML("nexthop");
tableHTML +="<div id='tabcontentscontainer'> ";
tableHTML +="<div class='genericcontainer'> ";
tableHTML += "<table class='datatable zebrastrip'><tr class='datatableplaintr'>";
tableHTML += "<td colspan='6'><div class='containerheader' align='left'><h3>Nexthop Configuation</h3></div></td></tr>";
tableHTML += "<tr><th>Nexthop-list Name</th><th>Nexthop-list IPs </th><th>Active Nexthop IP</th><th>Preemptive Failover</th>";
tableHTML += "<th>Action</th></tr>";
for( var i=0; i<dataRows.length; i++) {
var name     = dataRows[i][0];
if (deletedNextHopNameArr.indexOf(name) > -1) {
dataRows.splice(i,1);
} else {
nameArr.push(name);
}
}
for (var key in alteredNextHopObj){
if (!nativeNextHopObj[key] && nameArr.indexOf(key) == -1) {
var len = dataRows.length;
dataRows[len]    = [];
dataRows[len][0] = key;
dataRows[len][1] = "";
dataRows[len][2] = alteredNextHopObj[key].preeFail;
dataRows[len][3] = "";
dataRows[len][4] = alteredNextHopObj[key].ipPriArr.toString();
}
}
for( var i=0; i<dataRows.length; i++) {
var ipPriArr = WebUtil.trimString(dataRows[i][4]).replace(/\ , /g,",").replace(/\, /g,",").split(",");
var name     = dataRows[i][0];
var preeFail = dataRows[i][2];
if(!alteredNextHopObj[name]) {
nativeNextHopObj[name] = {};
nativeNextHopObj[name].ipPriArr = ipPriArr;
nativeNextHopObj[name].preeFail = preeFail;
} else {
for(var k=0;k<alteredNextHopObj[name].delIPPriArr.length;k++) {
var index = ipPriArr.indexOf(alteredNextHopObj[name].delIPPriArr[k]);
if(index > -1 ) {
ipPriArr.splice(index,1);
}
}
if(ipPriArr.length == 0) {
ipPriArr = alteredNextHopObj[name].ipPriArr;
} else {
if (nativeNextHopObj[name]) {
for(var k=0;k<alteredNextHopObj[name].ipPriArr.length;k++) {
var altIPPriObj = this.returnIPriObj(alteredNextHopObj[name].ipPriArr[k]);
for (var l = 0; l < ipPriArr.length; l++) {
var orgIPPriObj = this.returnIPriObj(ipPriArr[l]);
if(altIPPriObj.ip == orgIPPriObj.ip) {
ipPriArr[l] = alteredNextHopObj[name].ipPriArr[k];
break;
} else {
ipPriArr[ipPriArr.length] = alteredNextHopObj[name].ipPriArr[k];
break;
}
}
}
} else if (alteredNextHopObj[name]) {
ipPriArr = alteredNextHopObj[name].ipPriArr;
}
}
preeFail = alteredNextHopObj[name].preeFail;
}
var str = "";
if (typeof ipPriArr === 'string') {
str = ipPriArr.replace(/ /g, "<br>")
}
str = ipPriArr.toString().replace(/,/g, "<br>");
tableHTML +="<tr align='left'>";
tableHTML +="<td>"+name+"</td>";
tableHTML += "<td>" + str + "</td>";
tableHTML +="<td>"+dataRows[i][3]+"</td>";
tableHTML += "<td>" + preeFail + "</td>";
tableHTML +="<td><input type='button' class='button' value='Edit' onclick='nextHopObj.addEdit(\"edit\" , \""+dataRows[i][0]+"\")'><input  class='button' type='button' onclick='nextHopObj.deleteNextHop(this,\""+dataRows[i][0]+"\")' value='Delete'></td>";
tableHTML +="</tr>";
}
tableHTML +="<tr  class='datatableplaintr' align='left' ><td colspan='6'><input type='button' value=' Add ' class='button' onclick='nextHopObj.addEdit()'><tr><td>";
tableHTML +="</table>";
tableHTML += WebUtil.showApplyCommandBar("", "nextHopObj.toggleCommands(this)", "nextHopObj.apply()", "");
tableHTML += "</div>";
tableHTML += "</div>";
var vm = WebUtil.show("displayArea", true);
vm.innerHTML = tableHTML;
}
this.getData = function() {
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + "show ip nexthop-list");
var data = null;
if (myDoc != null && WebUtil.parseCliTable(myDoc).length) {
dataRows = WebUtil.parseCliTable(myDoc)[0].rows;
return dataRows;
}else {
return [];
}
}
this.deleteNextHop = function(obj,name) {
obj.parentNode.parentNode.remove();
if (nativeNextHopObj[name] || alteredNextHopObj[name]) {
deletedNextHopNameArr.push(name);
delete nativeNextHopObj[name];
delete alteredNextHopObj[name];
}
}
this.addEdit = function(flag,aname) {
var name = "", preeFailSt = "checked", stName = "", ipPriArr = "", addBtnSt = "";
if(flag == "edit") {
name       = aname;
var obj    = nativeNextHopObj[name] ? nativeNextHopObj[name] : alteredNextHopObj[name];
ipPriArr   = obj.ipPriArr;
preeFail   = obj.preeFail;
stName     = "readonly disabled";
if(preeFail != "Enabled") {
preeFailSt = "";
}
}
var tableHTML = "";
tableHTML+="<h2 class='sectiontitle'><em>Network > IP > DHCP > </em> Nexthop</h2> <div align='right'> <input type='button' value='&laquo; Back ' class='button' onClick='nextHopObj.backCancle();'>";
tableHTML +="<div class='genericcontainer'> ";
tableHTML += "<table class='datatable'>";
tableHTML += "<td colspan='6'><div class='containerheader' align='left'><h3>Add Nexthop</h3></div></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Nexthop-list name</td>";
tableHTML += "<td><input "+stName+" value='"+name+"' type='text' id=nexthopName></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Nexthop IP / DHCP</td><td ><select id='nexthopIPSel' size='4'>";
for (var i=0;i<ipPriArr.length;i++){
var val = WebUtil.trimString(ipPriArr[i]);
if(alteredNextHopObj[name] && alteredNextHopObj[name].ipPriArr && nativeNextHopObj[name]) {
for(var k=0;k<alteredNextHopObj[name].delIPPriArr.length;k++){
if(val == alteredNextHopObj[name].delIPPriArr[k]) {
val = "";
break;
}
}
}
if(val == ""){
continue;
}
tableHTML += "<option value='"+val+"'>"+val+"</option>";
}
if(alteredNextHopObj[name] && alteredNextHopObj[name].ipPriArr && nativeNextHopObj[name] ) {
for(var k=0;k<alteredNextHopObj[name].ipPriArr.length;k++){
if(alteredNextHopObj[name].delIPPriArr.indexOf(alteredNextHopObj[name].ipPriArr[k]) == -1 ) {
var val = alteredNextHopObj[name].ipPriArr[k];
}
tableHTML += "<option value='"+val+"'>"+val+"</option>";
}
}
if(ipPriArr.length >= 4 ){
addBtnSt = 'disabled';
}
tableHTML +="</select> <input id='addNexthopIPBtn' type='button' "+addBtnSt+" value=' Add ' class='button' onclick='nextHopObj.addEditIP(this.value);'><input type='button' value=' Edit ' class='button' onclick='nextHopObj.addEditIP();'><input type='button' value=' Delete ' class='button' onclick='nextHopObj.deleteIP();'></td></tr>";
tableHTML += "<tr align='left' ><td class='labelcell'>Preemptive-Failover</td><td colspan='3'><input "+preeFailSt+" type='checkbox' id='preeFail'></td></tr>";
tableHTML += "<tr><td align='right' colspan='4'><div id='mainDoneCancleCont'><input type='button' value=' Done ' class='button' onclick='nextHopObj.addEditDone(\""+flag+"\")'> <input type='button' value=' Cancel ' class='button' onclick='nextHopObj.backCancle();'></div></td></tr>"
tableHTML += "</table>";
tableHTML += "<div id='addEditNextHopIPCont' style='display:none;'><div class='containerheader' align='left'><h3>Add/Edit Nexhop IP / DHCP</h3></div>";
tableHTML += '<table class="datatable"><tbody><tr><td class="labelcell">Mode</td><td><input onclick="nextHopObj.toggleStringNextHop(this.value)" checked name="nexthopIPDHCP" type="radio" value="ip">IP <input  onclick="nextHopObj.toggleStringNextHop(this.value)" name="nexthopIPDHCP" type="radio" value="dhcp">DHCP</td></tr><tr><td class="labelcell">Nexthop Value</td><td><span id="toggleStringNextHop">IP</span><input value="" type="text" id="nexthopIP">&nbsp;&nbsp;&nbsp;Priority&nbsp;<input value="" type="text" id="nexthopIPPri"></td></tr><tr><td><input type="button" value="Done " class="button" onclick="nextHopObj.addEditIPDone()"> <input type="button" value=" Cancel " class="button" onclick="nextHopObj.cancleAddEditIP()"></td></tr></tbody></table>';
tableHTML += "</div>";
tableHTML += "</div>";
var vm = WebUtil.show("displayArea", true);
vm.innerHTML = tableHTML;
}
this.toggleStringNextHop = function (value) {
if(value == "ip") {
document.getElementById("toggleStringNextHop").innerHTML = "IP";
}else{
document.getElementById("toggleStringNextHop").innerHTML = "VLAN";
}
}
this.addEditDone = function(flag) {
var name      			= WebUtil.trimString(document.getElementById("nexthopName").value);
var nexthopIPSel	    = document.getElementById("nexthopIPSel");
var preeFail  			= document.getElementById("preeFail").checked;
if(name == "") {
alert("Please enter valid Nexthop list name");
return;
}
if(nativeNextHopObj[name] && flag != "edit") {
alert("Nexthop list name "+name+" already exist.");
return;
}
var alteredIPPriArr = [];
var ipPriOptArr = [];
var delIPPriArr = [];
var eStr = "";
for(var i=0;i<nexthopIPSel.options.length;i++) {
if(!nativeNextHopObj[name] || nativeNextHopObj[name].ipPriArr.indexOf(nexthopIPSel.options[i].value) == -1 ) {
alteredIPPriArr.push(nexthopIPSel.options[i].value + eStr);
}
ipPriOptArr.push(nexthopIPSel.options[i].value);
}
if(nativeNextHopObj[name]) {
for(var i=0;i<nativeNextHopObj[name].ipPriArr.length;i++) {
if(ipPriOptArr.indexOf(nativeNextHopObj[name].ipPriArr[i]) == -1 && alteredIPPriArr.indexOf(nativeNextHopObj[name].ipPriArr[i]) == -1 ) {
delIPPriArr.push(nativeNextHopObj[name].ipPriArr[i]);
}
}
}
preeFail = preeFail ? "Enabled" : "Disabled";
if(alteredNextHopObj[name] || !nativeNextHopObj[name] || alteredIPPriArr.length > 0 || delIPPriArr.length > 0 || nativeNextHopObj[name].preeFail != preeFail) {
alteredNextHopObj[name]             = {};
alteredNextHopObj[name].ipPriArr    = alteredIPPriArr;
alteredNextHopObj[name].delIPPriArr = delIPPriArr;
alteredNextHopObj[name].preeFail    = preeFail;
}
this.getHTML();
}
this.addEditIP = function (type) {
if(type) {
this.updateIPfield();
} else {
var e = document.getElementById("nexthopIPSel");
if(!e.options[e.selectedIndex]) {
alert("Please select Nexthop IP/DHCP to Edit");
return;
}
var value = e.options[e.selectedIndex].text;
if(value.indexOf("vlan") > -1) {
value = value.split(" ")[1];
document.getElementsByName("nexthopIPDHCP")[1].checked = true;
this.toggleStringNextHop("dhcp");
}else{
document.getElementsByName("nexthopIPDHCP")[0].checked = true;
this.toggleStringNextHop("ip");
}
this.updateIPfield(value);
}
addEditIPPriSt = type;
document.getElementById("mainDoneCancleCont").style.display= "none";
document.getElementById("addEditNextHopIPCont").style.display= "block";
this.enableDisableAddIPBtn();
}
this.cancleAddEditIP = function() {
document.getElementById("mainDoneCancleCont").style.display= "block";
document.getElementById("addEditNextHopIPCont").style.display= "none";
this.updateIPfield();
}
this.updateIPfield = function(ipPri) {
var ip = "", priority = "" , ipProObj = {};
if(ipPri) {
ipProObj = this.returnIPriObj(ipPri);
ip       = ipProObj.ip;
priority = ipProObj.priority;
document.getElementById("nexthopIP").disabled = true;
} else {
document.getElementById("nexthopIP").disabled = false;
}
document.getElementById("nexthopIP").value = ip;
document.getElementById("nexthopIPPri").value = priority;
}
this.enableDisableAddIPBtn = function() {
var selectobject=document.getElementById("nexthopIPSel");
if(selectobject.options.length >= 4) {
document.getElementById("addNexthopIPBtn").disabled = true;
} else {
document.getElementById("addNexthopIPBtn").disabled = false;
}
}
this.addEditIPDone = function() {
var radioMode = document.getElementsByName("nexthopIPDHCP");
var mode      = "";
var ipDHCP    = WebUtil.trimString(document.getElementById("nexthopIP").value);
var priority  = parseInt(document.getElementById("nexthopIPPri").value);
for(var i = 0; i<radioMode.length;i++){
if(radioMode[i].checked){
mode = radioMode[i].value;
}
}
var str = WebUtil.validateIPv4(ipDHCP);
if(ipDHCP.length == 0){
alert("Please enter valid "+ mode.toUpperCase());
return;
}
if(str.length>0 && mode == "ip"){
alert(str);
return;
}
if(mode == "dhcp" && (isNaN(ipDHCP) || ipDHCP < 1 || ipDHCP > 4094)) {
alert("Please enter valid VLAN");
return;
}
var selectobject = document.getElementById("nexthopIPSel");
for( var i = 0;i<selectobject.options.length;i++) {
var value = selectobject.options[i].value;
var ipPriObj = this.returnIPriObj(value);
if(ipPriObj.ip == ipDHCP && addEditIPPriSt) {
alert("Nexthop IP already exist.");
return;
}
if(ipPriObj.ip.indexOf("vlan") > -1 && addEditIPPriSt && ipPriObj.ip == "vlan "+ipDHCP) {
alert("Nexthop VLAN already exist.");
return;
}
}
if(priority < 0 || priority > 255 || isNaN(priority)) {
alert("Please enter valid Priority range 0-255");
return;
}
var flag = document.getElementById("nexthopIP").disabled;
var selectobject=document.getElementById("nexthopIPSel");
if(flag) {
this.deleteIP(ipDHCP);
}
var value = "";
if(mode == "ip"){
value = ipDHCP;
}else{
value = "vlan "+ipDHCP;
}
var ipPri = value+"("+priority+")";
var opt = document.createElement('option');
opt.appendChild(document.createTextNode(ipPri));
opt.value = ipPri;
selectobject.appendChild(opt);
this.cancleAddEditIP();
this.enableDisableAddIPBtn();
document.getElementsByName("nexthopIPDHCP")[0].checked = true;
this.toggleStringNextHop("ip");
}
this.deleteIP = function(ip) {
this.cancleAddEditIP();
var selectobject = document.getElementById("nexthopIPSel");
if(!selectobject.options[selectobject.selectedIndex]) {
alert("Please select Nexthop IP to Delete");
return;
}
selectobject.remove(selectobject.selectedIndex);
this.enableDisableAddIPBtn();
}
this.backCancle = function() {
this.getHTML();
}
this.generateCommands = function (type) {
displaycommands = [];
cliCommands = [];
var eStr = "dhcp ";
for (var i=0;i<deletedNextHopNameArr.length;i++) {
displaycommands.push("no ip nexthop-list " + "\"" + deletedNextHopNameArr[i] + "\"");
cliCommands.push("no ip nexthop-list " + "\"" + deletedNextHopNameArr[i] + "\"");
}
for (key in alteredNextHopObj) {
var parentCLI = "ip nexthop-list " + "\"" + key + "\"";
if(type) {
displaycommands.push(parentCLI);
for(var i=0; i<alteredNextHopObj[key].delIPPriArr.length;i++) {
var ipPriObj = this.returnIPriObj(alteredNextHopObj[key].delIPPriArr[i]);
if(ipPriObj && ipPriObj.ip) {
if(ipPriObj.ip.indexOf("vlan") == -1 ) {
eStr = "";
}else{
eStr = "dhcp ";
}
displaycommands.push("no ip "+eStr+ipPriObj.ip);
}
}
for(var i=0; i<alteredNextHopObj[key].ipPriArr.length;i++) {
var ipPriObj = this.returnIPriObj(alteredNextHopObj[key].ipPriArr[i]);
if(ipPriObj && ipPriObj.ip) {
if(ipPriObj.ip.indexOf("vlan") == -1 ) {
eStr = "";
}else{
eStr = "dhcp ";
}
displaycommands.push("ip "+eStr+ipPriObj.ip +" priority "+ ipPriObj.priority);
}
}
if( alteredNextHopObj[key].preeFail != (nativeNextHopObj[key] && nativeNextHopObj[key].preeFail)) {
if(alteredNextHopObj[key].preeFail == "Enabled") {
displaycommands.push("preemptive-failover");
} else {
displaycommands.push("no preemptive-failover");
}
}
} else{
if(!nativeNextHopObj[key]) {
cliCommands.push(parentCLI);
}
for(var i=0; i<alteredNextHopObj[key].delIPPriArr.length;i++) {
var ipPriObj = this.returnIPriObj(alteredNextHopObj[key].delIPPriArr[i]);
if(ipPriObj && ipPriObj.ip) {
if(ipPriObj.ip.indexOf("vlan") == -1 ) {
eStr = "";
}else{
eStr = "dhcp ";
}
cliCommands.push(parentCLI +" no ip "+eStr+ipPriObj.ip);
}
}
for(var i=0; i<alteredNextHopObj[key].ipPriArr.length;i++) {
var ipPriObj = this.returnIPriObj(alteredNextHopObj[key].ipPriArr[i]);
if(ipPriObj && ipPriObj.ip) {
if(ipPriObj.ip.indexOf("vlan") == -1 ) {
eStr = "";
}else{
eStr = "dhcp ";
}
cliCommands.push(parentCLI +" ip "+eStr+ipPriObj.ip +" priority "+ ipPriObj.priority);
}
}
if(alteredNextHopObj[key].preeFail != (nativeNextHopObj[key] && nativeNextHopObj[key].preeFail)) {
if(alteredNextHopObj[key].preeFail == "Enabled") {
cliCommands.push(parentCLI+" preemptive-failover");
} else {
cliCommands.push(parentCLI+" no preemptive-failover");
}
}
}
}
}
this.returnIPriObj = function(ipPri) {
var ipProArr = "", ipPriobj = {};
if(ipPri) {
ipProArr = ipPri.split("(");
ipPriobj.ip       = ipProArr[0];
ipPriobj.priority = ipProArr[1].split(")")[0];
}
return ipPriobj;
}
this.toggleCommands = function(srcElt)
{
elt = document.getElementById('commands');
if (elt.style.display == 'block')
{
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else
{
this.generateCommands("view");
var fillcommand = "";
if (displaycommands.length > 0) {
for (var i = 0; i < displaycommands.length; i++)
{
fillcommand += displaycommands[i] + "<br>";
}
} else {
fillcommand = WebUtil.noChangeMsg;
}
var vm = document.getElementById('commands');
vm.innerHTML = fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
}
}
this.apply = function()
{
this.generateCommands();
var res = '';
if (cliCommands == null)
return;
if (cliCommands.length == 0) {
res = "<font color='blue'>No Changes were made</font>";
var vm = WebUtil.show('result', true);
vm.innerHTML = res;
return;
}
for (var n = 0; n < cliCommands.length; n++)
{
var xDoc =
WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cliCommands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode))
{
res += "Error processing command:" + cliCommands[n] + " >> " + WebUtil.isError(dataNode) + "<br>";
}
}
if (res.length == 0)
res = "<font color='blue'>Configuration Updated Successfully</font>";
else
res = "<font color='red'>" + res + "</font>";
var vm = WebUtil.show('result', true);
displaycommands = [];
cliCommands = [];
nativeNextHopObj  = {} ;
alteredNextHopObj = {} ;
this.getHTML();
}
this.getHTML();
}
