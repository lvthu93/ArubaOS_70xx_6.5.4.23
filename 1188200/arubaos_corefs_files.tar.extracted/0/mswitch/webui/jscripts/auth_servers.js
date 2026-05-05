function encodeText(s) {
var _x = WebUtil.decodeUiValue(s);
return encodeURIComponent(_x).replace(/\'/g,"%27");
}
function decodeText(s) {
return decodeURIComponent(s);
}
function checkPrintableAscii(str) {
for (var i = 0; i < str.length; i++) {
var charCode = str.charCodeAt(i);
if (charCode < 32 || charCode > 126) {
return str[i];
}
}
return true;
}
function Radius() {
this.onChangeOptions = function()
{
var valist=new Array();
var vm=document.getElementsByName('ruleactionlist')[0];
if(vm.value=='role') {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting radius attribute information:"+WebUtil.isError(dataNode));
return;
}
var tableNode=dataNode.childNodes[0];
for(n=1;n<tableNode.childNodes.length;n++) {
var roleName=JsspCore.trim(tableNode.childNodes[n].childNodes[0].firstChild.nodeValue);
valist.push(roleName);
}
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show mgmt-role");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting management-role information:"+WebUtil.isError(dataNode));
return;
}
var dn= xDoc.getElementsByTagName("r");
for(var i= 0; i < dn.length; i++) {
var str = dn[i].firstChild.hasChildNodes() ? JsspCore.trim(dn[i].firstChild.firstChild.nodeValue) : null;
if(str) {
valist.push(str);
}
}
}
else {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show vlan");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting radius attribute information:"+WebUtil.isError(dataNode));
return;
}
var tableNode=dataNode.childNodes[0];
for(n=1;n<tableNode.childNodes.length;n++) {
var roleName=JsspCore.trim(tableNode.childNodes[n].childNodes[0].firstChild.nodeValue);
valist.push(roleName);
}
}
this.displayRoleVlanOptions(vm.value, valist);
}
}
Radius = new Radius();
function RandomPassword() {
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
this.generate = function(max, type) {
var index = 0;
if(type && type == "num") index = 1;
if(this.charCol.length == 0) this.charCol = this.init();
var random = "";
for(var i=0; i<max; i++) {
var id = Math.floor(Math.random()*this.charCol[index].length);
random += this.charCol[index][id];
}
return random;
}
}
RandomPassword = new RandomPassword();
function userDetail(name, passwd, role, email, enabled, vlan, nasip, expiry, remoteip) {
this.name    = name;
this.passwd  = passwd;
this.role    = role;
this.email   = email;
this.enabled = enabled;
this.vlan    = vlan;
this.nasip   = nasip;
this.expiry  = expiry;
this.remoteip = remoteip;
}
function hotelUserDetail(mac,fullname, role, expiry, payment, upload, download, iptype)
{
this.name    = mac;
this.role    = role;
this.expiry  = expiry;
this.payment = payment;
this.upload = upload;
this.download = download;
this.iptype = iptype;
this.fullname=fullname;
}
function InternalDb()
{
this.dFlag = false;
this.roleconditionelements = new Array();
this.newroleconditionelements = new Array();
this.viewcommandlist = "";
this.curindex = 0;
this.curoffset = 0;
this.curhotelindex = 0;
this.curhoteloffset=0;
this.panel=new Array("displayArea", "displayArea", "spanel2");
this.MODE_ALL=0;
this.MODE_USER=1;
this.mode=this.MODE_ALL;
this.postchangeusercb=null;
this.maccharset = new RegExp("^([0-9A-Fa-f]{1,2}[:-]{1}){5}[0-9A-Fa-f]{1,2}$");
this.charset = new RegExp(/[\)\;\-\ \=]+/);
this.ucharset = new RegExp(/[^a-zA-Z0-9@]+/);
this.isAddUser = false;
this.isHotel=false;
this.__page_size = 100;
this.toggle_advanced = function()
{
var vm = document.getElementById("advlink");
if(vm.style.display == '') {
WebUtil.nonConfigShow("advlink", false);
WebUtil.nonConfigShow("advlink2", true);
WebUtil.nonConfigShow("advbuttons", true);
}
else {
WebUtil.nonConfigShow("advlink", true);
WebUtil.nonConfigShow("advlink2", false);
WebUtil.nonConfigShow("advbuttons", false);
}
}
this.genPageLinks = function (tableName, x, t)
{
var nNumPages = Math.ceil (parseInt(t) / this.__page_size);
var ix=0, n = x, __no_pages=15, pageLinkHtml = "";
pageLinkHtml += "<font size ='2'> ";
if(x <= Math.floor(__no_pages/2)) {
n = 1;
} else {
n = x - Math.floor(__no_pages/2);
}
if(n > 1) {
pageLinkHtml +=
"<a href=\'javascript:void(InternalDb.displayCore(" +
((n-2) * this.__page_size) + "))\' class=\'jumpLink\'>" + "Previous" + "</a>&nbsp;&nbsp;";
}
for(ix=1; n <= nNumPages; n++, ix++) {
if(n == x) {
pageLinkHtml += n + "&nbsp;&nbsp;";
} else if(n >= 1) {
pageLinkHtml +=
"<a href=\'javascript:void(InternalDb.displayCore(" +
((n - 1) * this.__page_size) + "))\' class=\'jumpLink\'>" + n + "</a>&nbsp;&nbsp;";
}
if(ix > __no_pages) break;
}
if(x != nNumPages && ix > __no_pages) {
pageLinkHtml +=
"<a href=\'javascript:void(InternalDb.displayCore(" +
(x * this.__page_size) + "))\' class=\'jumpLink\'>" + "Next" + "</a>&nbsp;&nbsp;";
}
var sn = (x - 1) * this.__page_size + 1;
var en = sn + this.__page_size - 1;
if (en > t) {
en = t;
}
pageLinkHtml += "&nbsp;|&nbsp;" + sn + "-" + en + "&nbsp;of&nbsp;" + t;
return pageLinkHtml;
}
this.import_db = function()
{
if (!confirm("This will overwrite all user entries.  Proceed?"))
{
return;
}
var name = prompt("Please enter the name of the file to import", "");
if (name == null || (name = HtmlHS.trim(name)) == null ||
name.length <= 0) {
alert("Invalid name entered; the database will not be imported.");
return false;
}
var id = escape(name);
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?exit $ local-userdb import " + id);
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
var z = WebUtil.isError(dataNode1);
if (z.match("Successfully"))
{
alert (z);
}
else
{
alert ("Error while importing database:"+WebUtil.isError (dataNode1));
return;
}
}
InternalDb.display(0);
}
this.export_db = function()
{
var name = prompt("Please enter the name of the file to export", "");
if (name == null || (name = HtmlHS.trim(name)) == null ||name=="" ||
name.length <= 0) {
return false;
}
var id = escape(name);
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?exit $ local-userdb export " + id);
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
var z = WebUtil.isError(dataNode1);
if (z.match("Successfully"))
{
alert (z);
}
else
{
alert ("Error while exporting database:"+WebUtil.isError (dataNode1));
return;
}
}
}
this.fix_db = function()
{
if (!confirm("This will re-create the database.  Please export the database prior to executing this operation.  Proceed?")) {
return;
} else {
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?exit $ local-userdb fix-database");
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
var z = WebUtil.isError(dataNode1);
if (z.match("Successfully"))
{
alert (z);
}
else
{
alert ("Error while repairing database:"+WebUtil.isError (dataNode1));
}
}
InternalDb.display(0);
}
}
this.delete_all = function()
{
if (!confirm("This will remove all users.  Proceed?")) {
return;
} else {
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?exit $ local-userdb del-all");
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
var z = WebUtil.isError(dataNode1);
if (z.match("Successfully"))
{
alert (z);
}
else
{
alert ("Error while cleaning the database:"+WebUtil.isError (dataNode1));
}
}
InternalDb.display(0);
}
}
this.getCommands = function()
{
var retCmd = new Array();
var cb=document.getElementsByName("uselocaldb")[0];
var cmd=null;
if(cb != null ) {
var uselocaldb = cb.checked;
if (uselocaldb != this.uselocaldb)
{
cmd = "aaa authentication-server internal use-local-switch";
if (!uselocaldb)
cmd = "no " + cmd;
}
}
var meTxt = document.getElementsByName("maxExpiryTxt")[0];
var mebCmd = "local-userdb maximum-expiration";
var meCmd  = null;
try {
if(meTxt != null && meTxt.value != this.maxExpiry) {
if(meTxt.value != "") meCmd = mebCmd+" "+meTxt.value;
else meCmd = "no " + mebCmd;
}
} catch(e) { alert("getCommands()"); }
if(cmd) retCmd = retCmd.concat(cmd);
if(meCmd) retCmd = retCmd.concat(meCmd);
return retCmd;
}
this.applyCommands = function ()
{
var res;
var cmd = this.getCommands();
if (cmd!=null)
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError(dataNode))
{
res ="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
res ="<font color='red'>" + res + "</font>";
} else
res="<font color='blue'>Configuration Updated Successfully</font>";
} else {
res="<font color='blue'>"+WebUtil.noChangeMsg+"</font>";
}
this.display();
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
}
this.viewCommands = function (srcElt)
{
text = this.getCommands();
if (text == null)
text = "No Changes Made.";
elt = document.getElementById('commands');
if (elt.style.display == 'block') {
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
} else {
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
var vm = document.getElementById('commands');
vm.innerHTML = text;
}
}
this.isLocalDBUsed = function ()
{
var xDocx = WebUtil.execXml (WebUtil.getRunningConfigXml+"?8214");
var uselocalDB = false;
if (xDocx != null)
dataNode = WebUtil.getResult (xDocx);
if (!WebUtil.isError (dataNode))
{
cnodes = dataNode.getElementsByTagName("cmd");
for(var i= 0; i < cnodes.length; i++)
{
if (WebUtil.nodeToString(cnodes[i]).match("internal use-local-switch"))
{
uselocalDB=true;
break;
}
}
}
return uselocalDB;
}
this.displayCore = function (offset, index)
{
this.curindex = index;
var tableHTML = "";
if (this.mode != this.MODE_USER) {
tableHTML = "<div class='genericcontainer' style='padding:5px'>";
if (this.isGuestProvisioning) {
}
if (!this.isGuestProvisioning) {
if (WebUtil.switchRole==1)
{
this.uselocaldb = this.isLocalDBUsed();
var checked = (this.uselocaldb)?"CHECKED":"";
tableHTML += "<DIV><table class=datatable><tbody>";
tableHTML += "<tr align=left><td class=labelcell >Use local switch's Internal user Database</td>";
tableHTML += "<td><input type=checkbox name=uselocaldb " + checked + "></td>";
tableHTML += "</tr></tbody></table></DIV>";
}
tableHTML += "<DIV id=\"advcontainer\" class='genericcontainer'>";
tableHTML += "<DIV id='advlink2' class='containerheader' style='position:static'><H3>Internal DB Maintenance</H3>";
tableHTML += "</DIV>";
tableHTML += "<DIV id=\"advbuttons\" class='genericcontainer'>";
if(WebUtil.switchRole == 2) {
tableHTML += "<table class='datatable'><tbody>";
tableHTML += "<tr><td class='labelcell'>Maximum Expiration</td><td>";
tableHTML += "<input type='text' name='maxExpiryTxt' />&nbsp;min</td>";
tableHTML += "</tbody></table><br />";
}
tableHTML += "&nbsp;&nbsp;<input class='button' type='button' value='Guest User Page' onclick='InternalDb.gc_page()'>";
tableHTML += "&nbsp;&nbsp;<input class='button' type='button' value='Export' onclick='InternalDb.export_db()'>";
tableHTML += "&nbsp;&nbsp;<input class='button' type='button' value='Import' onclick='InternalDb.import_db()'>";
tableHTML += "&nbsp;&nbsp;<input class='button' type='button' value='Delete All Users' onclick='InternalDb.delete_all()'>";
tableHTML += "&nbsp;&nbsp;<input class='button' type='button' value='Repair Database' onclick='InternalDb.fix_db()'>";
tableHTML += "</div>";
tableHTML += "</div>";
}
tableHTML+="<div id='localuser' class='genericcontainer'>";
}
tableHTML+=this.showUserSection(offset);
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_PWA))
{
tableHTML+=this.showHotelUser(offset);
}
if (this.mode != this.MODE_USER) {
tableHTML+="</div>";
tableHTML+="</div><div id='add'></div>";
if (!this.isGuestProvisioning) {
tableHTML += "<DIV id='advlink2' style=\"display: none;\" class='containerheader' style='position:static'><H3>Maintenance</H3>";
tableHTML += "</DIV>";
tableHTML += "<DIV id=\"advbuttons\" class='genericcontainer' style=\"display: none;\">";
tableHTML += "&nbsp;&nbsp;<input class='button' type='button' " + WebUtil.isMaster() + "value='Export' onclick='InternalDb.export_db()'>";
tableHTML += "&nbsp;&nbsp;<input class='button' type='button' " + WebUtil.isMaster() + "value='Import' onclick='InternalDb.import_db()'>";
tableHTML += "&nbsp;&nbsp;<input class='button' type='button' " + WebUtil.isMaster() + "value='Delete All Users' onclick='InternalDb.delete_all()'>";
tableHTML += "&nbsp;&nbsp;<input class='button' type='button' " + WebUtil.isMaster() + "value='Repair Database' onclick='InternalDb.fix_db()'>";
tableHTML += "</div>";
}
}
var vm;
vm=WebUtil.show(this.panel[2],true);
if(!vm) vm = WebUtil.show(this.panel[0], true);
vm.innerHTML=tableHTML;
try {
var meTxt = document.getElementsByName("maxExpiryTxt")[0];
meTxt.value = this.getMaxExpiry();
} catch(e) {}
}
this.gc_page =function()
{
var host="https://"+document.location.host+"/screens/switch/gpp.html";
window.open(host,'Guest');
}
this.getAllUsers = function() {
this.intUsers = new Array();
var start = 0;
var cmd = "show ";
cmd += (!this.isGuestProvisioning) ? "local-userdb " : "local-userdb-guest ";
cmd += "start ";
var pcmd = " page "+this.__page_size;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd+start+pcmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
this.extractData(dataNode);
var data = dataNode.getElementsByTagName("data");
var userEntries = 0;
for(var k=0; k<data.length; k++) {
if(!data[k].hasChildNodes()) continue;
if(data[k].firstChild.nodeValue.match(new RegExp("User Entries: (.*)"))) userEntries = RegExp.$1;
for(var i=1; i<(Math.ceil(userEntries/this.__page_size)); i++) {
start+=this.__page_size;
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd+start+pcmd);
dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
this.extractData(dataNode);
}
}
}
this.extractData = function(dataNode, isReturnLocalData) {
if(isReturnLocalData)
var obj = new Object();
var row = dataNode.getElementsByTagName("r");
if(!row)
row = new Array();
for(var i=0; i<row.length; i++) {
var str = row[i].childNodes;
var name = (str[0].hasChildNodes()) ? str[0].firstChild.nodeValue : "";
var passwd = (str[1].hasChildNodes()) ? str[1].firstChild.nodeValue : "";
var role = (str[2].hasChildNodes()) ? str[2].firstChild.nodeValue : "";
var email = (str[3].hasChildNodes()) ? str[3].firstChild.nodeValue : "";
var enabled = (str[4].hasChildNodes()) ? str[4].firstChild.nodeValue : "";
var vlan = "n/a"
var nasip = "n/a";
var expiry = (str[5].hasChildNodes()) ? str[5].firstChild.nodeValue : "";
var remoteip = (str[8].hasChildNodes()) ? str[8].firstChild.nodeValue : "";
if(this.isGuestProvisioning && role != "guest") continue;
if(!isReturnLocalData)
this.intUsers[name] = new userDetail(name, passwd, role, email, enabled, vlan, nasip, expiry, remoteip);
else
obj = new userDetail(name, passwd, role, email, enabled, vlan, nasip, expiry, remoteip);
}
if(isReturnLocalData)
return obj;
}
this.extractHotelData = function(dataNode, isReturnLocalData) {
if(isReturnLocalData)
var obj = new Object();
var row = dataNode.getElementsByTagName("r");
if(!row)
row = new Array();
for(var i=0; i<row.length; i++) {
var str = row[i].childNodes;
var name = (str[0].hasChildNodes()) ? str[0].firstChild.nodeValue : "";
var fullname=(str[1].hasChildNodes()) ? str[1].firstChild.nodeValue : "";
var role = (str[2].hasChildNodes()) ? str[2].firstChild.nodeValue : "";
var expiry = (str[3].hasChildNodes()) ? str[3].firstChild.nodeValue : "";
var payment = (str[4].hasChildNodes()) ? str[4].firstChild.nodeValue : "";
var upload = (str[5].hasChildNodes()) ? str[5].firstChild.nodeValue : "";
var download=(str[6].hasChildNodes()) ? str[6].firstChild.nodeValue : "";
var iptype=(str[7].hasChildNodes()) ? str[7].firstChild.nodeValue : "";
if(!isReturnLocalData)
this.hotelIntUsers[name] = new hotelUserDetail(name,fullname, role,expiry,payment,upload,download,iptype);
else
obj = new hotelUserDetail(name,fullname, role,expiry,payment,upload,download,iptype);
}
if(isReturnLocalData)
return obj;
}
this.showHotelUser=function(offset)
{
var cmd = "show local-userdb-public-access";
cmd += " start "+offset;
cmd += " page "+this.__page_size;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error reading internal database:"+WebUtil.isError(dataNode));
}
this.curhoteloffset = offset;
var uObj =  this.hotelIntUsers =new Array();
this.extractHotelData(dataNode);
var row = dataNode.getElementsByTagName("data");
var tableHTML="";
var total = 0;
tableHTML+="<div class='containerheader' style='position:static'><h3>Public-Access Users</h3></div>"
tableHTML+="<table class='datatable'><tbody>";
tableHTML+="<th>Mac</th><th>Full Name</th><th>Role</th><th>Expire</th><th>Payment</th><th>Upload</th><th>Download</th><th>IP Type</th><th>Action</th>";
for(key in uObj) {
tableHTML += "<tr><td>"+WebUtil.htmlText(uObj[key].name)+"</td><td>"+uObj[key].fullname+"</td><td>"+uObj[key].role+"</td><td>";
tableHTML += WebUtil.htmlText(uObj[key].expiry)+"</td>";
tableHTML += "<td>"+WebUtil.htmlText(uObj[key].payment)+"</td>";
tableHTML += "<td>"+WebUtil.htmlText(uObj[key].upload)+"</td>";
tableHTML += "<td>"+WebUtil.htmlText(uObj[key].download)+"</td>";
tableHTML += "<td>"+WebUtil.htmlText(uObj[key].iptype)+"</td>";
tableHTML += "<td>";
tableHTML += "<input type='button' value=' Delete ' class='button' onClick='InternalDb.onDeleteHotelUser(\""+encodeText(uObj[key].name)+"\")'>&nbsp;";
tableHTML += "<input type='button' value=' Modify ' class='button' onClick='InternalDb.modHotelUser(\""+encodeText(uObj[key].name)+"\")'</td>";
}
for(var i=0; i<row.length; i++) {
if(row[i].hasChildNodes()) {
if(row[i].firstChild.nodeValue.match(new RegExp("User Entries: (.*)"))) total = RegExp.$1;
}
}
tableHTML+="<tr class='darkrow'><td colspan='6'><input type='button' value=' Add Public-Access User' class='button' onClick='InternalDb.addNewHotelUser()'></td></tr>";
if(total > 0) {
tableHTML +=
"<TR><TD nowrap colspan='7' style='text-align: center;'>";
tableHTML += "<div id=\"internaldb_pagelinks\">";
tableHTML += this.genPageLinks("Local UserDB", (offset / this.__page_size) + 1, total);
tableHTML += "</div>";
tableHTML += "</TD></TR>";
}
tableHTML += "</tbody></table>";
return tableHTML;
}
this.showUserSection = function (offset) {
var cmd = "show ";
cmd += (!this.isGuestProvisioning) ? "local-userdb " : "local-userdb-guest ";
cmd += "start "+offset;
cmd += " page "+this.__page_size;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error reading internal database:"+WebUtil.isError(dataNode));
}
this.curoffset = offset;
var uObj = this.intUsers = new Array();
this.extractData(dataNode);
var row = dataNode.getElementsByTagName("data");
var tableHTML="";
var total = 0;
tableHTML+="<div class='containerheader' style='position:static'><h3>Users</h3></div>"
tableHTML+="<table class='datatable zebrastrip'><tbody>";
tableHTML+="<th>User Name</th><th>Password</th><th>Role</th><th>E-mail</th><th>Enabled</th><th>Expiry</th><th>IP-Address</th><th>Action</th>";
for(key in uObj) {
var enabledTxt = (uObj[key].enabled.match("Yes")) ? "Disable" : "Enable";
tableHTML += "<tr><td>"+WebUtil.htmlText(uObj[key].name)+"</td><td>******</td><td>"+uObj[key].role+"</td><td>";
tableHTML += WebUtil.htmlText(uObj[key].email)+"</td><td>"+uObj[key].enabled+"</td><td>"+uObj[key].expiry+"</td>";
tableHTML += "<td>" + uObj[key].remoteip + "</td>";
tableHTML += "<td>";
if (!this.isGuestProvisioning) {
tableHTML += "<input type='button' value=' "+enabledTxt+" ' class='button' onClick='InternalDb.onChangeModeUser(\""+escape(uObj[key].name)+"\",\""+enabledTxt+"\")'>&nbsp;";
}
tableHTML += "<input type='button' value=' Delete ' class='button' onClick='InternalDb.onDeleteUser(\""+encodeText(uObj[key].name)+"\")'>&nbsp;";
if(this.isGuestProvisioning)
tableHTML += "<input type='button' value=' Modify ' class='button' onClick='location=\"/screens/auth/guest-provisioning.html?mode=modify&un="+encodeText(uObj[key].name)+"\"'</td></tr>";
else
tableHTML += "<input type='button' value=' Modify ' class='button' onClick='InternalDb.modUser(\""+encodeText(uObj[key].name)+"\")'</td></tr>";
}
for(var i=0; i<row.length; i++) {
if(row[i].hasChildNodes()) {
if(row[i].firstChild.nodeValue.match(new RegExp("User Entries: (.*)"))) total = RegExp.$1;
}
}
if(this.isGuestProvisioning)
{
var q = new JsxwQuery();
var utype = q.getValue("utype");
tableHTML+="<tr class='darkrow datatableplaintr'><td colspan='8'><input type='button' value=' Add User' class='button' onClick='location=\"/screens/auth/guest-provisioning.html?mode=add";
if(utype == "admin")
tableHTML += "&utype="+utype;
tableHTML+="\"'></td></tr>";
}
else
tableHTML+="<tr class='darkrow datatableplaintr'><td colspan='8'><input type='button' value=' Add User' class='button' onClick='InternalDb.addNewUser()'></td></tr>";
if(total > 0) {
tableHTML +=
"<TR class='datatableplaintr'><TD nowrap colspan='8' style='text-align: center;'>";
tableHTML += "<div id=\"internaldb_pagelinks\">";
tableHTML += this.genPageLinks("Local UserDB", (offset / this.__page_size) + 1, total);
tableHTML += "</div>";
tableHTML += "</TD></TR>";
}
tableHTML += "</tbody></table>";
return tableHTML;
}
this.onChangeModeUser= function(user, enabled) {
if (!user || (invalidChar = checkPrintableAscii(user)) != true) {
alert("Invalid character \"" + invalidChar + "\" in username.");
return;
}
var command="exit $ local-userdb modify username \""+this.encryptStr(user)+"\"";
if (this.isGuestProvisioning ) {
command="exit $ local-userdb-guest modify username \""+this.encryptStr(user)+"\"";
}
if(enabled.match("Disable"))
command += " mode disable";
else
command += " mode enable";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error modifying mode for user:"+WebUtil.isError(dataNode));
return;
}
InternalDb.displayCore(this.curoffset, this.curindex);
}
this.display = function (index)
{
InternalDb.displayCore(0, index);
this.dFlag = false;
this.isAddUser = false;
}
this.displayGuestProvisioning = function() {
this.isGuestProvisioning = true;
var q = new JsxwQuery();
var mode = q.getValue("mode");
var uname = q.getValue("un");
if(mode == "add")
this.addNewUser();
else if(mode == "modify" && uname)
this.modUser(encodeText(uname));
else
this.display();
}
this.onDeleteHotelUser = function(user) {
if (!confirm("Are you sure you want to delete user " + unescape(user) + "?")) {
return;
}
var command = "exit $ local-userdb-public-access del username " + user;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + command);
var dataNode = xDoc != null ? WebUtil.getResult (xDoc) : null;
if (WebUtil.isError (dataNode)) {
var ts = WebUtil.isError(dataNode);
if (ts.length > 0) {
alert ("Error deleting user: " + WebUtil.isError(dataNode));
}
}
InternalDb.displayCore(this.curhoteloffset, this.curhotelindex);
return;
}
this.onDeleteUser= function(user)
{
user = decodeText(user);
if(!confirm("Are you sure you want to delete user "+unescape(user)+"?"))
return;
var command="exit $ ";
command += (!this.isGuestProvisioning) ? "local-userdb " : "local-userdb-guest ";
command += "del username \""+WebUtil.fixpasswdCMD(user)+"\"";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error deleting user:"+WebUtil.isError(dataNode));
return;
}
InternalDb.displayCore(this.curoffset, this.curindex);
}
this.cancel = function()
{
WebUtil.show('add',false);
}
this.getRoleList = function(field, sel) {
var i = 1;
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
alert ("Error getting role list:"+WebUtil.isError(dataNode));
return;
}
var tableNode=dataNode.childNodes[0];
field.options[field.options.length]=new Option('');
for(n=1;n<tableNode.childNodes.length;n++) {
var rowNode=tableNode.childNodes[n].childNodes[0].firstChild;
if(rowNode.nodeValue=='trusted-ap') continue;
if(rowNode.nodeValue=='stateful-dot1x') continue;
if(rowNode.nodeValue=='stateful') continue;
var strType= (tableNode.childNodes[n].childNodes[4].hasChildNodes()) ? tableNode.childNodes[n].childNodes[4].firstChild.nodeValue : "";
if(strType.match("not editable"))
continue;
field.options[field.options.length]= new Option(rowNode.nodeValue,rowNode.nodeValue);
if (sel != null && sel == rowNode.nodeValue) {
field.selectedIndex = i;
}
i++;
}
for(var i=0; i<(WmsPermissions.roles.length-1); i++) {
if(WmsPermissions.roles[i]=="no-access")
continue;
field.options[field.options.length]= new Option(WmsPermissions.roles[i],WmsPermissions.roles[i]);
}
}
this.getHotelRoleList = function(field, sel)
{
var i = 1;
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show rights");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting role list:"+WebUtil.isError(dataNode));
return;
}
var tableNode=dataNode.childNodes[0];
field.options[field.options.length]=new Option('');
for(n=1;n<tableNode.childNodes.length;n++) {
var rowNode=tableNode.childNodes[n].childNodes[0].firstChild;
if(rowNode.nodeValue=='ap-role') continue;
if(rowNode.nodeValue=='trusted-ap') continue;
if(rowNode.nodeValue=='stateful-dot1x') continue;
if(rowNode.nodeValue=='stateful') continue;
var strType= (tableNode.childNodes[n].childNodes[4].hasChildNodes()) ? tableNode.childNodes[n].childNodes[4].firstChild.nodeValue : "";
if(strType.match("not editable"))
continue;
field.options[field.options.length]= new Option(rowNode.nodeValue,rowNode.nodeValue);
if (sel != null && sel == rowNode.nodeValue)
{
field.selectedIndex = i;
}
i++;
}
}
this.getExpiryTimeCommand = function()
{
var emonth=document.getElementsByName('absemonth')[0].value;
var eday=document.getElementsByName('abseday')[0].value;
var eyear=document.getElementsByName('abseyear')[0].value;
var ehour=document.getElementsByName('absehour')[0].value;
var emin=document.getElementsByName('absemin')[0].value;
var command=" expiry time "+
parseInt(emonth,10)+"/"+
parseInt(eday,10)+"/"+
parseInt(eyear,10)+" "+
parseInt(ehour,10)+":"+
parseInt(emin,10);
return command;
}
this.addNewUser =function() {
var remove = '';
this.isHotel = false;
if (!this.isGuestProvisioning) {
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
remove = " style='display:none' ";
}
}
var tableHTML = "<div class='noprint'>";
tableHTML += "<div class='genericcontainer' style='padding:5px'>";
if (this.mode != this.MODE_USER) {
if (!this.isGuestProvisioning) {
tableHTML+="<div align='right'><input type='button' value=\"&laquo; Back\" class='button'"
+ " onClick=\"InternalDb.display()\"></div>";
} else {
tableHTML += "<div align='right'><input type='button' value=\"&laquo; Back\" class='button'"
+ " onClick='location=\"/screens/auth/guest-provisioning.html\"'></div>";
}
} else {
tableHTML += "<div class='containerheader'><h3>New User</h3></div>";
}
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<tr class='darkrow'><td width=33.33% class=labelcell>User Name</td>";
tableHTML += "<td><input type='text' maxlength=128 length='10' name='username'>&nbsp;";
tableHTML += "<input type='button' class='button' value=' Generate ' onClick='InternalDb.popRandomUsername(\"username\")' />";
tableHTML += "</td></tr>";
tableHTML += "<tr class='lightrow'><td class=labelcell>Password</td>";
tableHTML += "<td><input type='text' maxlength=128 size='20' name='password'>&nbsp;";
tableHTML += "<input type='button' class='button' value=' Generate ' onClick='InternalDb.popRandomPasswd(\"password\")' />";
tableHTML += "</td></tr>";
if (!this.isGuestProvisioning && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
tableHTML += "<tr class='darkrow'" + remove + "><td class=labelcell >Role</td>";
tableHTML += "<td><select name='rolelist'" + remove + "></select></td></tr>";
}
tableHTML += "<tr class='lightrow'><td class=labelcell >E-mail</td>";
tableHTML += "<td><input type='text' size='15' maxlength=128 name='email'></td></tr>";
tableHTML += "<tr class='darkrow'><td class=labelcell >Enabled</td>";
tableHTML += "<td><input type='checkbox' class='radiocheckbox' name='enabled' checked></td></tr>";
tableHTML += "<tr class='darkrow'><td rowspan=3 class=labelcell >Expiration</td>";
if (!this.isGuestProvisioning) {
tableHTML += "<td id='tdNoExpire'><label id='exp_noExp'><input class='radiocheckbox' type='radio'"
+ " name='chooseexpiry' onClick='InternalDb.popExpiredVals(\"no\")' checked>Entry does not expire"
+ "</label></td></tr>";
}
tableHTML+="<tr><td><label id='exp_maxExp'><input class='radiocheckbox' type='radio' name='chooseexpiry'"
+ " onClick='InternalDb.popExpiredVals(\"du\")'>Set Expiry time (mins)</label></td><td>"
+ "<input type='text' name='expmin' maxlength='7' size='7'></td></tr>";
tableHTML+="<tr><td><label id='exp_dateTimeExp'><input class='radiocheckbox' type='radio' name='chooseexpiry'"
+ " onClick='InternalDb.popExpiredVals(\"dt\")'>Set Expiry Date (mm/dd/yyyy)</label></td><td>"
+ "<input type='text' name='absemonth' maxlength='2' size='2'>/"
+ "<input type='text' name='abseday' maxlength='2' size='2'>/"
+ "<input type='text' name='abseyear' maxlength='4' size='4'>&nbsp;&nbsp;";
tableHTML += "Expiry Time(hh:mm)</td><td><input type='text' name='absehour' maxlength='2' size='2'>:"
+ "<input type='text' name='absemin' maxlength='2' size='2'></td></tr>";
tableHTML += "<tr class='lightrow'><td class=labelcell>Static Inner IP Address (for RAPs only) ";
tableHTML += "<img src=\"/images/help.trans.gif\" height=\"15\" align=\"absmiddle\" width=\"15\""
+ " onmouseout=\"nd()\" onmouseover=\"ArciHelper.showOverlibHelp(this)\""
+ " ol-text=\"This IP address is used to assign a static inner IP address to Aruba Remote Aps."
+ " If this internal DB entry is NOT for an Aruba RAP, please leave this field empty\""
+ " ol-title=\"Static Inner IP Address\"/>";
tableHTML += "</td><td><input type='text' size='15' maxlength=128 name='remoteip' /></td></tr>";
tableHTML += "</table></div>";
tableHTML += "<div align='right'>";
tableHTML += "<input type='button' value=' ";
tableHTML += "Add";
tableHTML += "' class='button' onClick='InternalDb.onAddApply(0)'>";
tableHTML += (this.isGuestProvisioning)
?
"&nbsp;<input type='button' class='button' value=' Apply and Print Preview '"
+ " onClick='InternalDb.onApplyAndPreview()' />"
:
"";
if (this.mode == this.MODE_USER) {
tableHTML += "&nbsp;<input type='button' class=button value='Cancel' onClick=\"InternalDb.display()\">";
}
tableHTML += "</div>";
tableHTML += "</div>";
var vm = WebUtil.show(this.panel[2],true);
if (!vm) {
vm = WebUtil.show(this.panel[0], true);
}
vm.innerHTML = tableHTML;
if (!this.isGuestProvisioning && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
this.getRoleList(document.getElementsByName('rolelist')[0], null);
WebUtil.sortOptions(document.getElementsByName("rolelist")[0]);
}
this.popRandomPasswd('password');
this.popRandomUsername('username');
this.maxExpiry = this.getMaxExpiry();
var cExpiry = document.getElementsByName("chooseexpiry");
cExpiry[0].checked = true;
if (this.isGuestProvisioning) {
this.popExpiredVals("du");
}
this.isAddUser = true;
}
this.addNewHotelUser =function()
{
var remove='';
this.isHotel=true;
if (!this.isGuestProvisioning) {
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
{
remove = " style='display:none' ";
}
}
var tableHTML = "<div class='noprint'>";
tableHTML += "<div class='genericcontainer' style='padding:5px'>";
if (this.mode!=this.MODE_USER) {
if (!this.isGuestProvisioning) {
tableHTML+="<div align='right'><input type='button' value=\"&laquo; Back\" class='button' onClick=\"InternalDb.display()\"></div>";
} else
tableHTML+="<div align='right'><input type='button' value=\"&laquo; Back\" class='button' onClick='location=\"/screens/auth/guest-provisioning.html\"'></div>";
} else {
tableHTML+="<div class='containerheader'><h3>New User</h3></div>";
}
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML+="<tr class='darkrow'><td width=30% class=labelcell >Mac Address</td>";
tableHTML+="<td><input type='text' maxlength=128 length='10' name='mac'>&nbsp;";
tableHTML+="</td> </tr>";
tableHTML+="<tr class='darkrow'><td width=30% class=labelcell >Full Name</td>";
tableHTML+="<td><input type='text' maxlength=128 length='10' name='fullname'>&nbsp;";
tableHTML+="</td> </tr>";
tableHTML+="<tr class='darkrow'"+"><td class=labelcell >Role</td>";
tableHTML+="<td><select name='rolelist'" + "></select></td> </tr>";
tableHTML+="<tr class='lightrow'><td class=labelcell >Expiry</td>";
tableHTML+="<td><input type='text' size='15' maxlength=128 name='expiry'><select name='expiry_unit'><option value='MINUTES'>Minutes</option>";
tableHTML+="<option value='HOURS'>Hours</option><option value='DAYS'>Days</option><option value='WEEKS'>Weeks</option></select></td></tr>";
tableHTML+="<tr class='darkrow'><td class=labelcell >Payment Method</td>";
tableHTML+="<td><select name='payment'><option value='CREDITCARD'>Credit Card</option><option value='FREEACCESS'>Free Access</option><option value='PMS'>PMS</option></select></td> </tr>";
tableHTML+="<tr class='darkrow'><td width=30% class=labelcell >Upload B/W</td>";
tableHTML+="<td><input type='text' maxlength=128 length='10' name='upload'>&nbsp;</td></tr>";
tableHTML+="<tr class='darkrow'><td width=30% class=labelcell >Download B/W</td>";
tableHTML+="<td><input type='text' maxlength=128 length='10' name='download'>&nbsp;</td></tr>";
tableHTML+="<tr class='darkrow'><td width=30% class=labelcell >IP Type</td>";
tableHTML+="<td><select name='iptype'><option value='PRIVATE'>Private</option><option value='PUBLIC'>Public</option></select></td></tr>";
tableHTML+="</table></div>";
tableHTML+="<div align='right'>";
tableHTML+="<input type='button' value=' ";
tableHTML+="Add";
tableHTML+="' class='button' onClick='InternalDb.onHotelAddApply(0)'>";
tableHTML+=(this.isGuestProvisioning) ?"&nbsp;<input type='button' class='button' value=' Apply and Print Preview ' onClick='InternalDb.onApplyAndPreview()' />" : "";
if (this.mode==this.MODE_USER) {
tableHTML+="&nbsp;<input type='button' class=button value='Cancel' onClick=\"InternalDb.display()\">";
}
tableHTML+="</div>";
tableHTML+="</div>";
var vm;
vm=WebUtil.show(this.panel[2],true);
if(!vm) vm = WebUtil.show(this.panel[0], true);
vm.innerHTML=tableHTML;
this.getHotelRoleList(document.getElementsByName('rolelist')[0], null);
WebUtil.sortOptions(document.getElementsByName("rolelist")[0]);
this.isAddUser = true;
}
this.onImgError = function() {
var vm = document.getElementById("companyLogo");
vm.innerHTML = "";
}
this.popExpiredVals = function(param) {
var expMin = document.getElementsByName("expmin")[0];
var absColl = new Array("absemonth", "abseday", "abseyear", "absehour", "absemin");
if(param == "no") {
expMin.value    = "";
for(var i=0; i<absColl.length; i++) {
var vm = document.getElementsByName(absColl[i])[0];
vm.value = "";
}
} else if(param == "du") {
expMin.value = this.maxExpiry;
for(var i=0; i<absColl.length; i++) {
var vm = document.getElementsByName(absColl[i])[0];
vm.value = "";
}
} else if(param == "dt") {
expMin.value    = "";
var maxExpMs  = this.maxExpiry * 60 * 1000;
var dObj = new Date();
var absMs     = new Date((dObj.getTime() + maxExpMs));
var absEMonth = document.getElementsByName("absemonth")[0];
var absEDay   = document.getElementsByName("abseday")[0];
var absEYear  = document.getElementsByName("abseyear")[0];
var absEHour  = document.getElementsByName("absehour")[0];
var absEMin   = document.getElementsByName("absemin")[0];
} else {}
}
this.showPreview = function() {
var logoUrl     = document.getElementsByName("gcLogoUrl")[0];
var policyText  = document.getElementsByName("gcPolicy")[0];
var whichExpiry = document.getElementsByName("chooseexpiry");
var dateStr     = "";
if(whichExpiry[0].checked) {
var expMin = document.getElementsByName("expmin")[0];
var maxExpMs  = expMin.value * 60 * 1000;
var dObj = new Date();
var absMs     = new Date((dObj.getTime() + maxExpMs));
var month = ((absMs.getMonth() + 1) < 10) ? "0"+(absMs.getMonth()+1) : (absMs.getMonth()+1);
var day   = (absMs.getDate() < 10) ? "0"+absMs.getDate() : absMs.getDate();
var year  = absMs.getFullYear();
var hour  = (absMs.getHours() < 10) ? "0"+absMs.getHours() : absMs.getHours();
var min   = (absMs.getMinutes() < 10) ? "0"+absMs.getMinutes() : absMs.getMinutes();
dateStr = month+"/"+day+"/"+year+" "+hour+":"+min;
} else if(whichExpiry[1].checked) {
var absEMonth = document.getElementsByName("absemonth")[0];
var absEDay   = document.getElementsByName("abseday")[0];
var absEYear  = document.getElementsByName("abseyear")[0];
var absEHour  = document.getElementsByName("absehour")[0];
var absEMin   = document.getElementsByName("absemin")[0];
dateStr = absEMonth.value+"/"+absEDay.value+"/"+absEYear.value+" "+absEHour.value+":"+absEMin.value;
}
var vm = document.getElementById("preview");
var str = "";
str = "<div id='pPreview'>";
str += "<table cellspacing='0' cellpadding='0' width='600px'><tbody>";
str += "<tr class='noprint'><td colspan='2' align='right' class='labelcell'>";
str += "<input type='button' class='button' name='xbutton' value=' X ' onClick='InternalDb.hidePreview()' />";
str += "</td></tr>";
str += "<tr><td colspan='2' align='center'><div id='companyLogo'><img src='"+logoUrl.value+"' border='0' width='600px' height='100px' onError='InternalDb.onImgError()' /></div></td></tr>";
str += "<tr><td colspan='2'>&nbsp;</td></tr>";
str += "<tr><td class='bigger' width='30%'>Username</td>";
str += "<td class='bigger'>"+document.getElementsByName("username")[0].value+"</span></td></tr>";
str += "<tr><td class='bigger'>Password</td>";
str += "<td class='bigger'>"+document.getElementsByName("password")[0].value+"</span></td></tr>";
str += "<tr><td class='bigger'>Expiration date/time</td>";
str += "<td class='bigger'>"+dateStr+"</span></td></tr>";
if(policyText.value != "") {
str += "<tr><td colspan='2'>&nbsp;</td></tr>";
str += "<tr><td colspan='2'>&nbsp;</td></tr>";
str += "<tr><td colspan='2'><b>Terms and Conditions</b></td></tr>";
str += "<tr><td colspan='2'><span class='smaller'>"+policyText.value+"<br /><br /><br /></span></td></tr>";
}
str += "<tr class='noprint'><td colspan='2' align='center'>";
str += "<input type='button' class='button' name='printPass' value=' Print ' onClick='window.print()' />";
str += "&nbsp;<input type='button' class='button' name='cbutton' value=' Close ' onClick='InternalDb.hidePreview()' />";
str += "</td></tr>";
str += "</tbody></table>";
str += "</div>";
if(vm) {
vm.innerHTML = str;
vm.style.top="10px";
vm.style.left="10px";
var htmlInput = document.getElementsByTagName("input");
for(var i=0; i<htmlInput.length; i++) {
if(htmlInput[i].name == "xbutton" || htmlInput[i].name == "printPass" || htmlInput[i].name == "cbutton") continue;
htmlInput[i].disabled = true;
}
}
else return str;
}
this.hidePreview = function() {
var vm = document.getElementById("preview");
vm.innerHTML = "";
vm.display = 'none';
location = "/screens/auth/guest-provisioning.html";
}
this.popRandomPasswd = function(labelId, mode) {
if(mode)
this.dFlag = true;
var vm = document.getElementsByName(labelId)[0];
if(vm.disabled) vm.disabled = false;
vm.value = RandomPassword.generate(4) + RandomPassword.generate(4, "num");
}
this.popRandomUsername = function(labelId) {
var vm = document.getElementsByName(labelId)[0];
var flag = true;
var username = "";
while (flag) {
username = "guest" + RandomPassword.generate(7, "num");
var retValue = this.detectUsernameCollision(username);
if (retValue == null) continue;
flag = retValue;
}
vm.value = username;
}
this.detectUsernameCollision = function(username) {
var collisionDetected = true;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show local-userdb username " + username);
var dataNode = xDoc != null ? dataNode = WebUtil.getResult (xDoc) : null;
if (WebUtil.isError (dataNode)) {
alert ("Error getting username information: " +  WebUtil.isError(dataNode));
return null;
}
var dataNodes = dataNode.getElementsByTagName("data");
for (var n = 1; n < dataNodes.length; n++) {
if (dataNodes[1].firstChild.nodeValue.match(/User Entries: 0/)) {
collisionDetected = false;
break;
}
}
return collisionDetected;
}
this.onAddUser = function()
{
var command=" exit $ local-userdb add username ";
if (this.isGuestProvisioning ) {
command=" exit $ local-userdb-guest add username ";
}
var vm=document.getElementsByName('username')[0];
if(!vm || vm.value.length == 0){
alert("Enter a valid user name");
vm.select();
return;
}
if ((invalidChar = checkPrintableAscii(vm.value)) != true) {
alert("Invalid character \"" + invalidChar + "\" in username.");
vm.select();
return;
}
if (WebUtil.checkInvalidPasswd(vm)) {
return;
}
command+="\""+WebUtil.fixpasswdCMD(vm.value)+"\"";
vm=document.getElementsByName('password')[0];
if(vm.value.length == 0){
alert("Invalid Password.");
vm.select();
return;
}
if(vm.value.length < 6){
alert("Password has to be at least 6 characters.");
vm.select();
return;
}
if ((invalidChar = checkPrintableAscii(vm.value)) != true) {
alert("Invalid character \"" + invalidChar + "\" in password.");
vm.select();
return;
}
if (WebUtil.checkInvalidPasswd(vm)) {
return;
}
if(this.isGuestProvisioning && (vm.value.match(this.charset) && !vm.value.match(this.maccharset))) {
alert("Invalid characters \")\", \";\", \"-\", <space>, \"=\"");
vm.select();
return;
}
var mpwdcommand =" password \"****\"";
var rpwdcommand =" password \""+ WebUtil.fixpasswdCMD(vm.value)+"\"";
var scommand = "";
if(!this.isGuestProvisioning && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
vm=document.getElementsByName('rolelist')[0];
if(vm.value.length>0) {
scommand+=" role \""+vm.value+"\"";
}
}
vm = document.getElementsByName('email')[0];
var val = JsspCore.trim(vm.value);
if (val && val.length > 0) {
if (!WebUtil.validateEmailID(val)) {
alert("Enter a valid email ID");
vm.select();
return;
}
scommand += " email '" + val + "'";
}
vm=document.getElementsByName('enabled')[0];
if(!vm.checked>0)
scommand+=" mode disable";
var exptype = document.getElementsByName("chooseexpiry");
if(exptype) {
var expId = (this.isGuestProvisioning) ? 0 : 1;
if(exptype[expId].checked) {
var vm=document.getElementsByName('expmin')[0].value;
if(!vm.match(new RegExp("^[0-9]+$"))) {
vm = 0;
}
else {
vm = parseInt(vm);
}
if (this.maxExpiry!="") {
if(!isFinite(vm) || vm < 1 || vm > 3000000) {
alert("Invalid duration, should be between 1 and 3000000");
return;
}
} else if(vm <= 0) {
alert("Enter a valid expiry duration in minutes (Min: 1)");
return;
}
scommand += " expiry duration "+vm;
}
else if(exptype[(expId+1)].checked) {
var datestr = "";
if(!(datestr = this.getExpiryTimeCommand()))
return;
scommand += datestr;
}
}
vm = document.getElementsByName('remoteip')[0];
var val = JsspCore.trim(vm.value);
if (val && val.length > 0) {
if (WebUtil.validateIP(val).length> 0) {
alert("Enter a valid IP address");
vm.select();
return;
}
if (WebUtil.checkInvalidPasswd(vm)) {
return;
}
scommand += " remote-ip \"" + WebUtil.fixpasswdCMD(val) + "\"";
}
command = command + rpwdcommand + scommand;
return command;
}
this.onAddApply = function(okapplyflag) {
var cmd = this.onAddUser();
if(cmd != null){
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error adding user:"+WebUtil.isError(dataNode));
return;
}
if(okapplyflag==0) {
if (InternalDb.postchangeusercb!=null)
InternalDb.postchangeusercb();
InternalDb.display(this.curoffset, this.curindex);
}
return true;
}else{
return false;
}
}
this.validateHotelUser=function(mac,upload,download,expiry)
{
var macRegExp = new RegExp("^[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}$");
if (!mac.match(macRegExp))
{
alert("MAC address is not valid");
return false;
}
if(isNaN(parseInt(upload))||parseInt(upload)>999999999)
{
alert("invalid upload B/W,it should be a digit less than 1000000000.");
return false;
}
if(isNaN(parseInt(download)) ||parseInt(download)>999999999)
{
alert("invalid download B/W, it should be a digit less than 1000000000.");
return false;
}
if(isNaN(parseInt(expiry)) )
{
alert("invalid expiry");
return false;
}
return true;
}
this.toMacAddress=function(address)
{
var str0=address.substr(0,2);
var str1=address.substr(2,2);
var str2=address.substr(4,2);
var str3=address.substr(6,2);
var str4=address.substr(8,2);
var str5=address.substr(10,2);
return str0+":"+str1+":"+str2+":"+str3+":"+str4+":"+str5;
}
this.onHotelAddUser = function()
{
var command="exit $ aaa public-access user add";
var mac=document.getElementsByName('mac')[0].value;
var upload=document.getElementsByName('upload')[0].value;
var download=document.getElementsByName('download')[0].value;
var expiry=document.getElementsByName('expiry')[0].value;
var fullname=document.getElementsByName('fullname')[0].value;
if(this.validateHotelUser(mac,upload,download,expiry)==false)
return;
command+=" mac "+mac;
var expireObj = document.getElementsByName('expiry_unit')[0];
var unit=expireObj.options[expireObj.selectedIndex].value;
command+=" expiry "+unit;
command+=" "+expiry;
var paymentObj = document.getElementsByName('payment')[0];
var payment=paymentObj.options[paymentObj.selectedIndex].value;
command+=" payment-method "+payment+" ";
command+=" upstream "+upload;
command+=" downstream "+download;
var iptypeObj = document.getElementsByName('iptype')[0];
var iptype=iptypeObj.options[iptypeObj.selectedIndex].value;
command+=" ip-type "+iptype+" ";
if(fullname !="")
{
command+=" name "+"\""+fullname+"\"";
}
vm=document.getElementsByName('rolelist')[0];
var r1=vm.options[vm.selectedIndex].value;
if(r1!="")
command+=" role "+r1;
return command;
}
this.onHotelAddApply = function(okapplyflag) {
var cmd = this.onHotelAddUser();
if(cmd != null){
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error adding user:"+WebUtil.isError(dataNode));
return;
}
if(okapplyflag==0) {
if (InternalDb.postchangeusercb!=null)
InternalDb.postchangeusercb();
InternalDb.display(this.curhoteloffset, this.curhotelindex);
}
return true;
}else{
return false;
}
}
this.onApplyAndPreview = function() {
var flag = this.onAddApply(1);
if(flag)
this.showPreview();
this.isAddUser = false;
}
this.encryptStr = function(inStr, isLoad, isAdd) {
var outStr = unescape(inStr);
if(!isLoad)
outStr = outStr.replace(/\\\%/g, "%");
if(isAdd)
outStr = outStr.replace(/\"/g, "\\\"");
outStr = escape(outStr).replace(/\+/g, "%2b");
return outStr;
}
this.modUser =function(uname) {
var uname = decodeText(uname);
var cmd = "show ";
cmd += (!this.isGuestProvisioning) ? "local-userdb " : "local-userdb-guest ";
cmd += "username \"" + WebUtil.fixpasswdCMD(uname) + "\"";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode)) {
alert ("Error looking up '" + uname + ":" + WebUtil.isError(dataNode));
return;
}
var obj = this.extractData(dataNode, true);
var enabled = (obj.enabled.match("Yes")) ? true : false;
var expFlag = false;
var month = "";
var day = "";
var year = "";
var hour = "";
var mins = "";
if (obj.expiry.match(new RegExp("(.*)/(.*)/(.*) (.*):(.*)"))) {
month = RegExp.$1;
day = RegExp.$2;
year = RegExp.$3;
hour = RegExp.$4;
mins = RegExp.$5;
expFlag = true;
}
var remove = '';
if (!this.isGuestProvisioning) {
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
remove = " style='display:none' ";
}
}
var tableHTML = "<div class='genericcontainer' style='padding:5px'>";
if (this.mode != this.MODE_USER) {
if (!this.isGuestProvisioning) {
tableHTML += "<div align='right'><input type='button' value=\"&laquo; Back\" class='button'"
+ " onClick=\"InternalDb.display()\"></div>";
} else {
tableHTML += "<div align='right'><input type='button' value=\"&laquo; Back\" class='button'"
+ " onClick='location=\"/screens/auth/guest-provisioning.html\"'></div>";
}
} else {
tableHTML += "<div class='containerheader'><h3>Modify User</h3></div>";
}
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<tr class='darkrow'><td width=33.33% class=labelcell>User Name</td>";
tableHTML += "<td><input type='text' maxlength=128 length='10' name='username' value='"
+ unescape(uname).replace(/\'/g, "&#39;") + "' disabled></td> </tr>";
tableHTML += "<tr class='lightrow'><td class=labelcell>Password</td>";
tableHTML += "<td><input type='text' maxlength='128' size='20' name='password' onFocus='InternalDb.setdirtyflag()'"
+ " />&nbsp;";
tableHTML += "<input type='button' class='button' value=' Generate '"
+ " onClick='InternalDb.popRandomPasswd(\"password\", \"modify\")' /></td></tr>";
if (!this.isGuestProvisioning && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
tableHTML += "<tr class='darkrow'" + remove + "><td class=labelcell>Role</td>";
tableHTML += "<td><select name='rolelist'" + remove + "></select></td> </tr>";
}
tableHTML += "<tr class='lightrow'><td class=labelcell>E-mail</td>";
tableHTML += "<td><input type='text' size='15' maxlength=128 name='email' value='"
+ WebUtil.htmlText(obj.email) + "'></td> </tr>";
tableHTML += "<tr class='darkrow'><td class=labelcell>Enabled</td>";
if (enabled == true) {
ch = " checked";
} else {
ch = "";
}
tableHTML += "<td><input type='checkbox' class='radiocheckbox' name='enabled'" + ch + "></td></tr>";
tableHTML += "<tr class='darkrow'><td rowspan=3 class=labelcell>Expiration</td>";
var status = (!JsspCore.trim(obj.expiry) && !this.isGuestProvisioning) ? "checked" : "disabled";
var status1 = (!JsspCore.trim(obj.expiry)) ? "" : "checked";
if (!this.isGuestProvisioning) {
tableHTML += "<td><label id='ex_noExpiry'><input class='radiocheckbox' type='radio' ";
tableHTML += "name='chooseexpiry' " + status;
tableHTML += ">Entry does not expire</label></td></tr>";
}
tableHTML += "<tr><td><label id='ex_maxExp'><input class='radiocheckbox' type='radio' ";
tableHTML += "name='chooseexpiry' ";
tableHTML += "onClick='InternalDb.popExpiredVals(\"du\")'>Set Expiry time (mins)</label></td><td><input type='text'"
+ " name='expmin' maxlength='7' size='7' ";
tableHTML += "></td></tr>";
tableHTML += "<tr><td><label id='ex_dateTimeExp'><input class='radiocheckbox' type='radio' ";
tableHTML += "name='chooseexpiry' " + status1;
tableHTML += " onClick='InternalDb.popExpiredVals(\"dt\")'>Set Expiry Date (mm/dd/yyyy)</label></td><td>"
+ "<input type='text' name='absemonth' maxlength='2' size='2' value='" + month + "'>/"
+ "<input type='text' name='abseday' maxlength='2' size='2' value='" + day + "'>/"
+ "<input type='text' name='abseyear' maxlength='4' size='4' value='" + year + "'>&nbsp;&nbsp;";
tableHTML += "Expiry Time(hh:mm)</td><td><input type='text' name='absehour' ";
tableHTML += "maxlength='2' size='2' value='" + hour + "'>:<input type='text' ";
tableHTML += "name='absemin' maxlength='2' size='2' value='" + mins + "' ";
tableHTML += "></td></tr>";
tableHTML += "<tr class='lightrow'><td class=labelcell>Static Inner IP Address (for RAPs only) ";
tableHTML += "<img src=\"/images/help.trans.gif\" height=\"15\" align=\"absmiddle\" width=\"15\""
+ " onmouseout=\"nd()\" onmouseover=\"ArciHelper.showOverlibHelp(this)\""
+ " ol-text=\"This IP address is used to assign a static inner IP address to Aruba Remote Aps."
+ " If this internal DB entry is NOT for an Aruba RAP, please leave this field empty\""
+ " ol-title=\"Static Inner IP Address\" />";
tableHTML += "</td><td><input type='text' size='15' maxlength=128 name='remoteip' value='" + obj.remoteip
+ "' /></td></tr>";
tableHTML += "</table></div>";
tableHTML += "<div align='right'><input type='button' value=' ";
tableHTML += "Update";
tableHTML += "' class='button' onClick='InternalDb.onModUser(0)'>";
tableHTML += (this.isGuestProvisioning)
?
"&nbsp;<input type='button' class='button' value=' Apply and Print Preview '"
+ " onClick='InternalDb.onModAndPreview()' />"
:
"";
if (this.mode == this.MODE_USER) {
tableHTML += "&nbsp;<input type='button' class=button value='Cancel' onClick=\"InternalDb.display()\">";
}
tableHTML += "</div>";
tableHTML += "</div>";
var vm = WebUtil.show(this.panel[2],true);
if (!vm) {
vm = WebUtil.show(this.panel[0], true);
}
vm.innerHTML = tableHTML;
if (!this.isGuestProvisioning && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
this.getRoleList(document.getElementsByName('rolelist')[0], obj.role);
WebUtil.sortOptions(document.getElementsByName("rolelist")[0]);
}
var passText = document.getElementsByName("password")[0];
passText.value = "******";
this.maxExpiry = this.getMaxExpiry();
var cExpiry = document.getElementsByName("chooseexpiry");
if (expFlag) {
document.getElementsByName("absemonth")[0].value = month;
document.getElementsByName("abseday")[0].value = day;
document.getElementsByName("abseyear")[0].value = year;
document.getElementsByName("absehour")[0].value = hour;
document.getElementsByName("absemin")[0].value = mins;
var exp_id = (this.isGuestProvisioning) ? 1 : 2;
cExpiry[exp_id].checked = true;
} else {
cExpiry[0].checked = true;
if (this.isGuestProvisioning) {
this.popExpiredVals("du");
}
}
}
this.modHotelUser=function(uname)
{
this.isHotel=true;
var cmd = "show ";
cmd +="local-userdb-public-access ";
cmd += "username \"" + uname + "\"";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error looking up '" + uname+ ":"+WebUtil.isError(dataNode));
return;
}
var obj = this.extractHotelData(dataNode, true);
var tableHTML = "<div class='noprint'>";
tableHTML += "<div class='genericcontainer' style='padding:5px'>";
if (this.mode!=this.MODE_USER) {
if (!this.isGuestProvisioning) {
tableHTML+="<div align='right'><input type='button' value=\"&laquo; Back\" class='button' onClick=\"InternalDb.display()\"></div>";
} else
tableHTML+="<div align='right'><input type='button' value=\"&laquo; Back\" class='button' onClick='location=\"/screens/auth/guest-provisioning.html\"'></div>";
} else {
tableHTML+="<div class='containerheader'><h3>New User</h3></div>";
}
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML+="<tr class='darkrow'><td width=30% class=labelcell >Mac Address</td>";
tableHTML+="<td><input type='text' readonly='readonly' maxlength=128 length='10' name='mac' value='"+this.toMacAddress(obj.name)+"'>";
tableHTML+="</td> </tr>";
tableHTML+="<tr class='darkrow'><td width=30% class=labelcell >Full Name</td>";
tableHTML+="<td><input type='text' maxlength=128 length='10' name='fullname' value='"+obj.fullname+"'>";
tableHTML+="</td> </tr>";
tableHTML+="<tr class='darkrow'"+"><td class=labelcell >Role</td>";
tableHTML+="<td><select name='rolelist'" + "></select></td> </tr>";
tableHTML+="<tr class='lightrow'><td class=labelcell >Expiry</td>";
tableHTML+="<td><input type='text' size='15' maxlength=128 name='expiry'><select name='expiry_unit'><option value='MINUTES'>Minutes</option>";
tableHTML+="<option value='HOURS'>Hours</option><option value='DAYS'>Days</option><option value='WEEKS'>Weeks</option></select></td></tr>";
tableHTML+="<tr class='darkrow'><td class=labelcell >Payment Method</td>";
if(obj.payment=="CREDITCARD")
tableHTML+="<td><select name='payment'><option value='CREDITCARD' selected='selected'>Credit Card</option><option value='FREEACCESS'>Free Access</option><option value='PMS'>PMS</option></select></td> </tr>";
else if(obj.payment=="PMS")
tableHTML+="<td><select name='payment'><option value='CREDITCARD'>Credit Card</option><option value='FREEACCESS'>Free Access</option><option value='PMS' selected='selected'>PMS</option></select></td> </tr>";
else
tableHTML+="<td><select name='payment'><option value='CREDITCARD'>Credit Card</option><option value='FREEACCESS' selected='selected'>Free Access</option><option value='PMS'>PMS</option></select></td> </tr>";
tableHTML+="<tr class='darkrow'><td width=30% class=labelcell >Upload B/W</td>";
tableHTML+="<td><input type='text' maxlength=128 length='10' name='upload' value='"+obj.upload+"'>&nbsp;</td></tr>";
tableHTML+="<tr class='darkrow'><td width=30% class=labelcell >Download B/W</td>";
tableHTML+="<td><input type='text' maxlength=128 length='10' name='download' value='"+obj.download+"'>&nbsp;</td></tr>";
tableHTML+="<tr class='darkrow'><td width=30% class=labelcell >IP Type</td>";
if(obj.iptype=="PRIVATE")
tableHTML+="<td><select name='iptype'><option value='PRIVATE' selected='selected'>Private</option><option value='PUBLIC'>Public</option></select></td></tr>";
else
tableHTML+="<td><select name='iptype'><option value='PRIVATE' >Private</option><option value='PUBLIC' selected='selected'>Public</option></select></td></tr>";
tableHTML+="</table></div>";
tableHTML+="<div align='right'>";
tableHTML+="<input type='button' value=' ";
if (this.mode!=this.MODE_USER) {
tableHTML+="Apply";
} else {
tableHTML+="Add";
}
tableHTML+="' class='button' onClick='InternalDb.onHotelAddApply(0)'>";
tableHTML+=(this.isGuestProvisioning) ?"&nbsp;<input type='button' class='button' value=' Apply and Print Preview ' onClick='InternalDb.onApplyAndPreview()' />" : "";
if (this.mode==this.MODE_USER) {
tableHTML+="&nbsp;<input type='button' class=button value='Cancel' onClick=\"InternalDb.display()\">";
}
tableHTML+="</div>";
tableHTML+="</div>";
var vm;
vm=WebUtil.show(this.panel[2],true);
if(!vm) vm = WebUtil.show(this.panel[0], true);
vm.innerHTML=tableHTML;
this.getHotelRoleList(document.getElementsByName('rolelist')[0], obj.role);
WebUtil.sortOptions(document.getElementsByName("rolelist")[0]);
}
this.setdirtyflag = function() {
var passText = document.getElementsByName("password")[0];
passText.value = "";
this.dFlag = true;
}
this.getMaxExpiry = function() {
var cmd = "show ";
cmd += (!this.isGuestProvisioning) ? "local-userdb " : "local-userdb-guest ";
cmd += "maximum-expiration";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
this.maxExpiry = "";
if(WebUtil.isError(dataNode)){
alert(WebUtil.isError(dataNode));
return;
}
var row = dataNode.getElementsByTagName("data");
if(row && row.length) {
for(var i=0; i<row.length; i++) {
var str = row[i].firstChild.nodeValue;
if(str.match(new RegExp("local-userdb maximum-expiration (.*)")))
this.maxExpiry = parseInt(RegExp.$1);
}
}
return this.maxExpiry;
}
this.is_fips_mode = function()
{
var xDocss = WebUtil.execXml ("/screens/cmnutil/execFPCliCommand.xml?show fipsmode");
var dataNodeSs = null;
if (xDocss != null)
dataNodeSs = WebUtil.getResult (xDocss);
if (WebUtil.isError (dataNodeSs))
{
return true;
}
if (dataNodeSs.childNodes.length > 1)
{
var z;
var tabNodeSs = dataNodeSs.childNodes[1];
z = JsspCore.trim(tabNodeSs.nodeValue);
if (z.match("FIPS-ENABLED"))
{
return true;
}
}
return false;
}
this.onModUser = function(okapplyflag)
{
var command="";
this.isHotel=false;
if (!this.isGuestProvisioning ) {
command="exit $ local-userdb modify username ";
} else {
command="exit $ local-userdb-guest modify username ";
}
var vm=document.getElementsByName('username')[0];
if(!vm || vm.value.length==0) {
alert("Enter a valid user name");
return;
}
if ((invalidChar = checkPrintableAscii(vm.value)) != true) {
alert("Invalid character \"" + invalidChar + "\" in username.");
vm.select();
return;
}
if (WebUtil.checkInvalidPasswd(vm)) {
return;
}
command+="\""+WebUtil.fixpasswdCMD(vm.value)+"\"";
if( this.dFlag ) {
vm=document.getElementsByName('password')[0];
if(vm.value.length==0 || (vm.value.length < 6 && this.is_fips_mode())) {
alert("Enter a valid user password");
vm.select();
return;
}
if ((invalidChar = checkPrintableAscii(vm.value)) != true) {
alert("Invalid character \"" + invalidChar + "\" in password.");
vm.select();
return;
}
if(this.isGuestProvisioning && (vm.value.match(this.charset) && !vm.value.match(this.maccharset))) {
alert("Invalid characters \")\", \";\", \"-\", <space>, \"=\"");
vm.select();
return;
}
command+=" password \""+ WebUtil.fixpasswdCMD(vm.value)+"\"";
}
if(!this.isGuestProvisioning && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
vm=document.getElementsByName('rolelist')[0];
if(vm.value.length>0) {
command+=" role \""+vm.value+"\"";
}
}
vm = document.getElementsByName('email')[0];
var val = JsspCore.trim(vm.value);
if (val && val.length > 0) {
if (!WebUtil.validateEmailID(val)) {
alert("Enter a valid email ID");
vm.select();
return;
}
command += " email '" + val + "'";
}
else if (val == null ||  val.length == 0) {
command+=" email \" \"";
}
vm=document.getElementsByName('enabled')[0];
if(!vm.checked) {
command+=" mode disable";
} else {
command+=" mode enable";
}
var exptype = document.getElementsByName("chooseexpiry");
var expId = (this.isGuestProvisioning) ? 0 : 1;
if(exptype) {
if(exptype[expId].checked) {
var vm=document.getElementsByName('expmin')[0].value;
if(!vm.match(new RegExp("^[0-9]+$"))) {
vm = 0;
}
else {
vm = parseInt(vm);
}
if (this.maxExpiry!="") {
if(!isFinite(vm) || vm < 1 || vm > 3000000) {
alert("Invalid duration, should be between 1 and 3000000");
return false;
}
} else if(vm <= 0) {
alert("Enter a valid expiry duration in minutes (Min: 1)");
return false;
}
command += " expiry duration "+vm;
}
else if(exptype[(expId+1)].checked) {
var datestr = "";
if(!(datestr = this.getExpiryTimeCommand()))
return;
command += datestr;
}
}
vm = document.getElementsByName('remoteip')[0];
var val = JsspCore.trim(vm.value);
if (val && val.length > 0) {
if (val != "0.0.0.0" && WebUtil.validateIP(val).length > 0) {
alert("Enter a valid IP address");
vm.select();
return;
}
if (WebUtil.checkInvalidPasswd(vm)) {
return;
}
command += " remote-ip \"" + WebUtil.fixpasswdCMD(val) + "\"";
}
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
this.dFlag = false;
if (WebUtil.isError (dataNode))
{
alert ("Error modifying user:"+WebUtil.isError(dataNode));
return;
}
if(okapplyflag==0) {
if (InternalDb.postchangeusercb!=null)
InternalDb.postchangeusercb();
InternalDb.display(this.curoffset, this.curindex);
}
return true;
}
this.onModAndPreview = function() {
var flag = this.onModUser(1);
if(flag)
this.showPreview();
}
this.moveRules = function (count, upDown)
{
var aCmd = "";
var tempObj = new Object;
var myTemp = 0;
var nullCount = 0;
var myCount = count.valueOf();
tempObj = this.roleconditionelements[myCount];
if ( upDown == "UP" )
{
while ( (myCount - ++nullCount) > 0 )
{
if ( this.roleconditionelements[myCount - nullCount] == null )
continue;
else
break;
}
if ( myCount - nullCount >= 0 )
{
myTemp = myCount - nullCount;
var pri=this.roleconditionelements[myTemp].priority;
var pri1=this.roleconditionelements[myCount].priority;
this.roleconditionelements[myCount] = this.roleconditionelements[myTemp];
this.roleconditionelements[myCount].priority=pri1;
}
else
{
alert("This already has the highest Priority.");
return;
}
}
else if ( upDown == "DOWN" )
{
while ( (parseInt(myCount) + ++nullCount) < this.roleconditionelements.length )
{
if ( this.roleconditionelements[parseInt(myCount) + nullCount] == null )
continue;
else
break;
}
if ( parseInt(myCount) + nullCount < this.roleconditionelements.length )
{
myTemp = parseInt(myCount) + nullCount;
var pri=this.roleconditionelements[myTemp].priority;
var pri1=this.roleconditionelements[myCount].priority;
this.roleconditionelements[myCount] = this.roleconditionelements[myTemp];
this.roleconditionelements[myCount].priority=pri1;
}
else
{
alert("This already has the lowest Priority.");
return;
}
}
this.roleconditionelements[myTemp] = tempObj;
this.roleconditionelements[myTemp].priority=pri;
tempObj = null;
var cmd = new Array();
{
var rolecnd=this.roleconditionelements[myCount];
if(rolecnd.condition!="value-of")
cmd[cmd.length]= "aaa derivation-rules server \""+rolecnd.servname+"\" "+rolecnd.ruleaction+" condition \""+rolecnd.attrib+"\" "+rolecnd.condition+" \""+rolecnd.operand+"\" set-value \""+rolecnd.name+"\" position "+ rolecnd.priority;
else
cmd[cmd.length]= "aaa derivation-rules server \""+rolecnd.servname+"\" "+rolecnd.ruleaction+" condition \""+rolecnd.attrib+"\" "+rolecnd.condition+" position "+ rolecnd.priority;
var rolecnd=this.roleconditionelements[myTemp];
if(rolecnd.condition!="value-of")
cmd[cmd.length]= "aaa derivation-rules server \""+rolecnd.servname+"\" "+rolecnd.ruleaction+" condition \""+rolecnd.attrib+"\" "+rolecnd.condition+" \""+rolecnd.operand+"\" set-value \""+rolecnd.name+"\" position "+ rolecnd.priority;
else
cmd[cmd.length]= "aaa derivation-rules server \""+rolecnd.servname+"\" "+rolecnd.ruleaction+" condition \""+rolecnd.attrib+"\" "+rolecnd.condition+ " position "+ rolecnd.priority;
for(var n=0;n<cmd.length;n++)
{
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd[n]);
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
alert ("Error adding derivation rules to Internal Db:"+WebUtil.isError(dataNode1));
return;
}
}
}
this.display(3);
}
this.setFlag = function( input ) {
if (!this.dFlag && input) {
this.setdirtyflag();
}
this.dFlag = input;
}
this.addRoleCondition = function()
{
this.fromaddrole = true;
this.saveservername = "Internal";
tableHTML ="";
tableHTML += "<DIV id=titlenbuttons><h2 class='sectiontitle' align='left'><em>Security > AAA Servers > InternalDb > </em> Add Server Rule</h2>";
tableHTML +="<DIV id=toppagebuttons><INPUT class=button onclick=\"InternalDb.display()\" type=button value=\" Back\"></DIV></DIV>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
{
tableHTML+="<tr><td class=labelcell>Rule Type</td><td><select name='ruleactionlist' OnChange='Radius.onChangeOptions()'><option value='role'>Role Assignment</option><option value='vlan'>Vlan Assignment</option></select></td></tr>";
rv = "Role/VLAN";
} else {
tableHTML+="<tr><td class=labelcell>Rule Type</td><td><select name='ruleactionlist' onChange='Radius.onChangeOptions()'><option value='vlan'>Vlan Assignment</option></select></td></tr>";
rv = "VLAN";
}
tableHTML+="<tr><td class=labelcell>Attribute</td><td><input type='text' name='attrlist'></td></tr>";
tableHTML+="<tr><td class=labelcell>Condition</td><td><select name='condlist' onChange='Radius.addRoleConditioncond()'><option value='contains'>contains</option><option value='ends-with'>ends-with</option><option value='equals'>equals</option><option value='not-equals'>not-equals</option><option value='starts-with'>starts-with</option><option value='value-of'>value-of</option></select></td></tr>";
tableHTML+="<tr><td class=labelcell>Value</td><td><input type='text' maxlength=128 name='operand'></td></tr>";
tableHTML+="<tr><td class=labelcell>" + rv + "</td><td><select name='name'></select></td></tr></table></div>";
tableHTML+=WebUtil.showApplyCommandBar("","InternalDb.ToggleCommands(this)","InternalDb.onApply()");
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=tableHTML;
WebUtil.sortOptions(document.getElementsByName("ruleactionlist")[0]);
WebUtil.sortOptions(document.getElementsByName("condlist")[0]);
}
this.deleteRoleCondition = function(index)
{
if(!confirm("Are you sure you want to delete this derivation rule?"))
return;
var commands1= new Array();
var rolecnd = this.roleconditionelements[index];
commands1[commands1.length]="aaa derivation-rules server \""+rolecnd.servname+"\"";
var cmd='';
if(rolecnd.condition=='value-of')
cmd=commands1[commands1.length-1]+" "+"no "+rolecnd.ruleaction+" condition \""+rolecnd.attrib+"\" "+rolecnd.condition;
else
cmd=commands1[commands1.length-1]+" "+"no "+rolecnd.ruleaction+" condition \""+rolecnd.attrib+"\" "+rolecnd.condition+" \""+rolecnd.operand+"\" set-value \""+rolecnd.name+"\"";
commands1[commands1.length]=cmd;
for(var n=0;n<commands1.length;n++)
{
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+commands1[n]);
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
alert ("Error deleting derivation rule from Internal Db:"+WebUtil.isError(dataNode1));
return;
}
}
this.removeElement(index,this.roleconditionelements);
this.display();
}
this.onRoleConditionDone = function()
{
var attrib=document.getElementsByName('attrlist')[0].value;
if(attrib=="")
{
alert("choose the attribute");
return;
}
var condition=document.getElementsByName('condlist')[0].value;
if(condition!="value-of")
{
var val=document.getElementsByName('operand')[0].value;
if(val=="")
{
alert("choose the Value");
return;
}
}
this.rolecondition = new Object();
this.rolecondition.servname = "Internal";
this.rolecondition.ruleaction = document.getElementsByName('ruleactionlist')[0].value;
this.rolecondition.attrib = document.getElementsByName('attrlist')[0].value;
this.rolecondition.condition = document.getElementsByName('condlist')[0].value;
if(this.rolecondition.condition!="value-of")
{
this.rolecondition.operand = document.getElementsByName('operand')[0].value;
this.rolecondition.name = document.getElementsByName('name')[0].value;
}
else
{
this.rolecondition.operand = "";
this.rolecondition.name = ""	;
}
this.rolecondition.priority = ++this.priority;
this.roleconditionelements[this.roleconditionelements.length] = this.rolecondition;
}
this.storeCommands = function()
{
this.rolecondition = new Object();
this.rolecondition.servname = "Internal";
this.rolecondition.ruleaction = document.getElementsByName('ruleactionlist')[0].value;
this.rolecondition.attrib = document.getElementsByName('attrlist')[0].value;
this.rolecondition.condition = document.getElementsByName('condlist')[0].value;
this.rolecondition.operand = document.getElementsByName('operand')[0].value;
this.rolecondition.name = document.getElementsByName('name')[0].value;
this.rolecondition.priority = this.priority;
var commands1 = new Array();
var rolecnd = this.rolecondition;
commands1[commands1.length]="aaa derivation-rules server \""+rolecnd.servname+"\"";
commands1[commands1.length]=commands1[0]+" "+"set "+rolecnd.ruleaction+" condition \""+rolecnd.attrib+"\" "+rolecnd.condition+" \""+rolecnd.operand+"\" set-value \""+rolecnd.name+"\"";
this.viewcommandlist = new Array();
for(var n=0;n < commands1.length;n++)
this.viewcommandlist[this.viewcommandlist.length] = commands1[n];
}
this.onApply = function()
{
var attrib=document.getElementsByName('attrlist')[0].value;
if(attrib=="")
{
alert("choose the attribute");
return;
}
var condition=document.getElementsByName('condlist')[0].value;
if(condition!="value-of")
{
var val=document.getElementsByName('operand')[0].value;
if(val=="")
{
alert("choose the Value");
return;
}
}
this.rolecondition = new Object();
this.rolecondition.servname = "Internal";
this.rolecondition.ruleaction = document.getElementsByName('ruleactionlist')[0].value;
this.rolecondition.attrib = document.getElementsByName('attrlist')[0].value;
this.rolecondition.condition = document.getElementsByName('condlist')[0].value;
this.rolecondition.operand = document.getElementsByName('operand')[0].value;
this.rolecondition.name = document.getElementsByName('name')[0].value;
this.rolecondition.priority = this.priority;
this.roleconditionelements[this.roleconditionelements.length] = this.rolecondition;
var commands1 = new Array();
var addroleconditions = new Array();
var removeroleconditions = new Array();
for( var k=0; k<this.roleconditionelements.length;k++)
{
var flag=0;
for(var j=0; j<this.newroleconditionelements.length;j++)
{
if(this.roleconditionelements[k]==this.newroleconditionelements[j])
flag=1;
}
if(flag==0)
addroleconditions[addroleconditions.length]=this.roleconditionelements[k];
}
for( var k=0; k<this.newroleconditionelements.length;k++)
{
var flag=0;
for(var j=0; j<this.roleconditionelements.length;j++)
{
if(this.newroleconditionelements[k]==this.roleconditionelements[j])
flag=1;
}
if(flag==0)
removeroleconditions[removeroleconditions.length]=this.newroleconditionelements[k];
}
for(var i=0;i<addroleconditions.length;i++)
{
var rolecnd = addroleconditions[i];
commands1[commands1.length]="aaa derivation-rules server \""+rolecnd.servname+"\"";
var cmd='';
if(rolecnd.condition=='value-of')
cmd=commands1[commands1.length-1]+" "+"set "+rolecnd.ruleaction+" condition \""+rolecnd.attrib+"\" "+rolecnd.condition;
else
cmd=commands1[commands1.length-1]+" "+"set "+rolecnd.ruleaction+" condition \""+rolecnd.attrib+"\" "+rolecnd.condition+" \""+rolecnd.operand+"\" set-value \""+rolecnd.name+"\"";
commands1[commands1.length]=cmd;
}
for(var i=0;i<removeroleconditions.length;i++)
{
var rolecnd = removeroleconditions[i];
commands1[commands1.length]="aaa derivation-rules server \""+rolecnd.servname+"\"";
var cmd='';
if(rolecnd.condition=='value-of')
cmd=commands1[commands1.length-1]+" "+"no "+rolecnd.ruleaction+" condition \""+rolecnd.attrib+"\" "+rolecnd.condition;
else
cmd=commands1[commands1.length-1]+" "+"no "+rolecnd.ruleaction+" condition \""+rolecnd.attrib+"\" "+rolecnd.condition+" \""+rolecnd.operand+"\" set-value \""+rolecnd.name+"\"";
commands1[commands1.length]=cmd;
}
for(var n=0;n<commands1.length;n++)
{
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+commands1[n]);
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
alert ("Error adding derivation rules to Internal Db:"+WebUtil.isError(dataNode1));
return;
}
}
this.display();
}
this.ToggleCommands = function(srcElt) {
elt=document.getElementById('commands');
if(elt.style.display=='block')
{
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else
{
elt.style.display='block'; 			   		srcElt.innerHTML='Hide Commands';
var commands = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
InternalDb.storeCommands();
if(this.viewcommandlist != "")
{
for (var n = 0; n < this.viewcommandlist.length; n++)
{
tableHTML += this.viewcommandlist[n] +"<br>";
}
}
tableHTML += "</td></tr>";
tableHTML +="</table>";
elt.innerHTML = tableHTML;
}
}
this.removeElement = function(elementnr,array)
{
for (var i=elementnr;i<array.length;i++) {
array[i] = array[i + 1];
}
array.length=array.length-1;
}
}
InternalDb = new InternalDb ();
function TacacsAccountSrv (){
this.tacOpt = [];
this.cmdString = [];
this.panel = new Array("displayArea", "displayArea", "spanel2");
this.display = function(){
var tacSrvname = null;
var tacMode = null;
var tacCmd = null;
var vm;
var tmpArray = [];
var dr1 = WebUtil.executeCommand("show aaa server-group");
if(null == dr1) {
return "";
}
var  mr1 = WebUtil.parseCliTable(dr1);
if(null != mr1 && null != mr1[0].rows) {
for(var i =1;i< mr1[0].rows.length;i++){
var tmp = mr1[0].rows[i][0];
tmpArray[tmpArray.length]= tmp;
}
}
var s = "<DIV class='genericcontainer'>";
s += "<DIV class='containerheader'><H3> Tacacs Accounting Server </H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR>";
if(tmpArray.length != 0){
var dr = WebUtil.executeCommand("show aaa tacacs-accounting");
if(null == dr) {
return "";
}
var mr = dr.getElementsByTagName("data");
var test;
var tmpSrv = mr[mr.length-1].firstChild.nodeValue;
var pattern2 = new RegExp(/Server-Group (.*)/);
if(tmpSrv.match(pattern2)) {
this.tacOpt[2] = htmltext(JsspCore.trim(RegExp.$1));
}
if(this.tacOpt[2] != "unconfigured"){
var tmpMode = mr[4].firstChild.nodeValue;;
var pattern = new RegExp(/Mode (.*)/);
if(tmpMode.match(pattern)) {
this.tacOpt[0] = JsspCore.trim(RegExp.$1);
}
var tmpCmd = mr[5].firstChild.nodeValue;;
var pattern1 = new RegExp(/Commands (.*)/);
if(tmpCmd.match(pattern1)) {
this.tacOpt[1] = JsspCore.trim(RegExp.$1);
}else{
this.tacOpt[1] = null;
}
}else{
this.tacOpt[2] = null;
this.tacOpt[1] = null;
this.tacOpt[0] = null;
}
s +=	"<td class='labelcell'>Server Group</td>";
s += "<td><select name='svrGrpOpt'>";
s += "<option value='no'";
if(this.tacOpt[2] == null)
s +=" selected>N/A</option>";
else
s +=">N/A</option>";
for(var j=0;j<tmpArray.length;j++){
s += "<option value='"+tmpArray[j];
if(this.tacOpt[2] == tmpArray[j])
s +="' selected>";
else
s +="'>";
s += tmpArray[j]+"</option>";
}
s += "</select></td>";
s += "</TR><TR>";
if(this.tacOpt[1]!= null){
this.cmdString = this.tacOpt[1].split(" ");
}else{
this.cmdString = [];
}
s +=	"<td class='labelcell'>Command</td>";
s += "<td><input class='radiocheckbox' name='action' type='checkbox'";
if((this.cmdString[0] == "all")||(this.cmdString[0] == "action")||(this.cmdString[1] == "action"))
s += "checked>action</td>";
else
s += ">action</td>";
s += "<td><input class='radiocheckbox' name='configuration' type='checkbox'";
if((this.cmdString[0] == "all")||(this.cmdString[0] == "configuration")||(this.cmdString[1] == "configuration"))
s += "checked>configuration</td>";
else
s += ">configuration</td>";
s += "<td><input class='radiocheckbox' name='show' type='checkbox'";
if((this.cmdString[0] == "all")||(this.cmdString[0] == "show")||(this.cmdString[1] == "show"))
s += "checked>show</td>";
else
s += ">show</td>";
s += "</TR>";
s += "<TR>";
s +=	"<td class='labelcell'>Mode</td>";
s += "<td><input class='radiocheckbox' name='tacmode' type='checkbox'";
if(this.tacOpt[0] == "Enabled")
s += " checked></td>";
else
s += "></td>"
}
s += "</TR></TBODY></DIV>";
vm = WebUtil.show(this.panel[2],true);
if(!vm) vm = WebUtil.show(this.panel[0], true);
vm.innerHTML = s;
}
this.getCommands = function(){
var cmd = null;
var tacsrvOpt = document.getElementsByName("svrGrpOpt")[0];
var tacmode = document.getElementsByName("tacmode")[0];
var tacAction = document.getElementsByName("action")[0];
var tacConfig = document.getElementsByName("configuration")[0];
var tacShow = document.getElementsByName("show")[0];
var cmdList = [];
cmd = "aaa tacacs-accounting server-group";
if(tacsrvOpt != null){
if(tacsrvOpt.value != "" || typeof(tacsrvOpt.value)!="null"){
if(tacsrvOpt.value  === 'no'){
if(!this.tacOpt[2] || tacsrvOpt.value === this.tacOpt[2]){
return;
}
cmdList[cmdList.length] = "no aaa tacacs-accounting server-group " + this.tacOpt[2];
} else {
cmd += " "+tacsrvOpt.value;
if(tacmode.checked){
var modeCmd = " mode enable";
}else{
var modeCmd = " mode disable";
}
if(!tacAction.checked && !tacConfig.checked && !tacShow.checked){
var allNoCmd = "no " + cmd + " command all";
cmdList[cmdList.length] = cmd + modeCmd;
cmdList[cmdList.length] = allNoCmd;
}else if(tacAction.checked && tacConfig.checked && tacShow.checked){
var allCmd = cmd + " command all" + modeCmd;
cmdList[cmdList.length] = allCmd;
}else{
cmdList[cmdList.length] = (tacAction.checked)?cmd + " command " + tacAction.name + modeCmd:"no " + cmd + " command " + tacAction.name;
cmdList[cmdList.length] = (tacConfig.checked)?cmd +" command " + tacConfig.name + modeCmd:"no "+ cmd +" command " + tacConfig.name;
cmdList[cmdList.length] = (tacShow.checked)?cmd +" command " + tacShow.name + modeCmd:"no "+ cmd +" command " + tacShow.name;
}
}
}else{
return;
}
return cmdList;
}
}
}
TacacsAccountSrv = new TacacsAccountSrv();
