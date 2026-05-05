function cpWhitelist() {
var apGroup;
var APList = new Array();
var b_SearchMode = false;
var certType=new Array("switch-cert","factory-cert");
var cpAddState=new Array("approved-ready-for-cert","certified-factory-cert","unapproved-no-cert","unapproved-factory-cert");
var cpState=new Array("approved-ready-for-cert","certified-factory-cert","unapproved-no-cert","unapproved-factory-cert");
var secs;
var timerID = null;
var timerRunning = false;
var delay = 500;
var pageSize=25;
var displayPage=0;
var tableHtml="";
this.init = function() {
var vm = WebUtil.show("displayArea", true);
apGroup = ApUtil.getApGroup();
var strHtml = "";
strHtml += "<h2 class='sectiontitle'><em> Wireless > AP Installation > </em> Campus Whitelist </h2>";
strHtml += ConfigSwitchHeader.getApInstallationHeaderHTML("cpwh");
strHtml += "<div id='tabcontentscontainer'>";
strHtml += "<div id='apdisplay' class='genericcontainer'></div>";
strHtml += "</div>";
document.body.style.cursor = 'wait';
vm.innerHTML = strHtml;
this.populateWhitelist();
setTimeout("cpWhitelist.updateTableLoop()", 500);
}
this.getAllAps = function(search_string) {
var search_string = search_string?JsspCore.trim(search_string):"";
APList = new Array();
var cmd = "Show whitelist-db cpsec "+search_string;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var tableData = WebUtil.parseCliTable(myDoc);
if (tableData.length <= 0 || null == tableData[0].rows) {
alert("Error in getting '" + cmd + "' data: " + WebUtil.isError(dataNode));
return ;
}
for(var numtable = 0; numtable < tableData.length; numtable++)
{
for (var m = 0; m < tableData[numtable].rows.length; m++)
{
var mac = tableData[numtable].rows[m][0];
var ap_group = tableData[numtable].rows[m][1];
var ap_name = tableData[numtable].rows[m][2];
var revokeEnabled;
if(tableData[numtable].rows[m][3]=="Enabled")
revokeEnabled= "No";
else
revokeEnabled= "Yes";
var state = tableData[numtable].rows[m][4];
var certType = tableData[numtable].rows[m][5];
var description = tableData[numtable].rows[m][6];
var revokeText = tableData[numtable].rows[m][7];
var lastUpdate=tableData[numtable].rows[m][8];
APList.push({"MAC":mac,"APgroup":ap_group,"APname":ap_name,"RevokeEnabled":revokeEnabled,"State":state,"CertType":certType,"Description":description,"RevokeText":revokeText,"LastUpdate":lastUpdate});
}
}
}
this.addSearch = function() {
var strHtml = "";
strHtml += "<div id='searchDiv' class='containerheader'><H3 align='left'>Whitelist</H3><A class='searchagain' href='javascript:void(cpWhitelist.toggleSearch())' style='right:15px' >Search</A></div>";
strHtml += "<table id=\"wl-search-table\" cellspacing=\"0\" class='datatable' style=\"display:none\">";
strHtml += "<tbody><tr><td nowrap class='labelcell'>AP Group</td>";
strHtml += "<td nowrap><select name='apgroupSrch'>";
strHtml += "<option value='any'>Any</option>";
for( var i=0; i<apGroup.length; i++ ) {
strHtml += "<option value='"+apGroup[i].name+"'>"+apGroup[i].name+"</option>";
}
strHtml += "</select></td>";
strHtml += "<td nowrap class='labelcell'>AP Name</td>";
strHtml += "<td nowrap><input type='text' name='apnameSrch' size='20' /></td></tr>";
strHtml += "<tr><td nowrap class='labelcell'>Cert Type</td>";
strHtml += "<td nowrap><select name='certSrch'>";
strHtml += "<option value=''>Any</option>";
for(var i=0;i<certType.length;i++)
{
strHtml += "<option value='"+certType[i]+"'>"+certType[i]+"</option>";
}
strHtml += "</select></td>";
strHtml += "<td nowrap class='labelcell'>State</td>";
strHtml += "<td nowrap><select name='stateSrch'>";
strHtml += "<option value=''>Any</option>";
for(var i=0;i<cpState.length;i++)
{
strHtml += "<option value='"+cpState[i]+"'>"+cpState[i]+"</option>";
}
strHtml += "</td></tr>";
strHtml += "<tr><td nowrap class='labelcell'>AP MAC Address</td>";
strHtml += "<td nowrap><input type='text' name='macaddrSrch' size='20' value=''></td></tr>";
strHtml += "<tr><td><input type=\"button\" class=\"button\" onClick=\"cpWhitelist.searchWhitelist()\" name=\"Search\" value=\"Search\"></td>";
strHtml += "<td colspan='3'></td></tr>";
strHtml += "</tbody></table>";
return strHtml;
}
this.searchWhitelist = function() {
var e1 = document.getElementsByName('certSrch')[0];
var certVal = e1.options[e1.selectedIndex].value;
var e2 = document.getElementsByName('stateSrch')[0];
var stateVal = e2.options[e2.selectedIndex].value;
var e3 = document.getElementsByName('apgroupSrch')[0];
var apGrpVal = e3.options[e3.selectedIndex].value;
var APnameVal = document.getElementsByName('apnameSrch')[0].value;
var macVal = document.getElementsByName('macaddrSrch')[0].value;
var search_string = "";
if(apGrpVal != "any") {
search_string += "AP-Group '"+apGrpVal+"' ";
}
if(APnameVal) {
search_string += "AP-Name '"+APnameVal+"' ";
}
if(certVal != "") {
search_string += "cert-type '"+certVal+"' ";
}
if(macVal) {
search_string += "mac-address '"+macVal+"' ";
}
if(stateVal != "") {
search_string += "state '"+stateVal+"'";
}
this.getAllAps(search_string);
this.updateTable(0);
this.toggleSearch(false);
}
this.searchStringInList = function( keyword, keyvalue, apList ) {
var retList = new Array();
for( var i=0; i<apList.length; i++ ) {
var searchKey = apList[i][keyword];
if( searchKey.match( keyvalue ) != null || searchKey == keyvalue )
retList[retList.length] = apList[i];
}
APList = retList;
}
this.toggleSearch = function()
{
var vm = document.getElementById("searchDiv");
b_SearchMode = false == b_SearchMode ? true : false;
var sl = WebUtil.nonConfigShow("wl-search-table", b_SearchMode);
if(b_SearchMode)
vm.innerHTML = "<H3 align='left'>Whitelist Search</H3><A class='searchagain' href='javascript:void(cpWhitelist.toggleSearch())' style='right:15px'>Hide</A>";
else
vm.innerHTML = "<H3 align='left'>Whitelist</H3><A class='searchagain' href='javascript:void(cpWhitelist.toggleSearch())' style='right:15px'>Search</A>";
}
this.updateTableLoop=function()
{
this.getAllAps();
document.body.style.cursor = 'default';
displayPage = 0;
this.updateTable(0);
}
this.updateTable=function(begin)
{
this.mac_selected = new Array();
var vm=document.getElementById('whitelistTable');
var sHtml = "<table class='datatable zebrastrip'><tbody>";
sHtml += "<tr><th padding='2px'><input class='radiocheckbox' type='checkbox' name='selAll' onClick='cpWhitelist.onSelAll()'></th>";
sHtml += "<th>AP MAC Address</th><th>AP Group</th><th>AP Name</th><th>Cert Type</th><th>State</th><th>Description</th><th>Revoked</th><th>Revoke Text</th><th>Last Update</th></tr>";
for( var num=begin*pageSize; num<pageSize*(begin+1) ; num++ )
{
if(num<APList.length)
{
sHtml += "<tr><td width='4%' align='center' padding='2px'><input class='radiocheckbox' type='checkbox' name='APChk' value='"+APList[num].MAC+"' onClick='cpWhitelist.onSelAP()'></td>";
sHtml += "<td width='15%'>"+ APList[num].MAC +"</td>";
sHtml += "<td width='15%'>"+ APList[num].APgroup +"</td>";
sHtml += "<td width='15%'>"+ APList[num].APname +"</td>";
sHtml += "<td width='10%'>"+ APList[num].CertType +"</td>";
sHtml += "<td width='15%'>"+ APList[num].State +"</td>";
sHtml += "<td width='15%'>"+ APList[num].Description +"</td>";
sHtml += "<td width='5%'>"+ APList[num].RevokeEnabled + "</td>";
sHtml += "<td width='15%'>"+ APList[num].RevokeText + "</td>";
sHtml += "<td width='25%'>"+ APList[num].LastUpdate +"</td>";
sHtml += "</tr>";
}
}
sHtml += "<tr id='newRow' class='datatableplaintr'><td colspan='10'>&nbsp;<input id='new_Button' type='button' class='button' value=' New ' onClick='cpWhitelist.onNew()' />";
sHtml += "&nbsp;<input id='purge_Button' type='button' class='button' value=' Purge ' onClick='cpWhitelist.onPurge()' />";
sHtml += "&nbsp;<input id='modify_Button' style='display:none;' type='button' class='button' value=' Modify ' onClick='cpWhitelist.onModify()' />";
sHtml += "&nbsp;<input id='revoke_Button' style='display:none;' type='button' class='button' value=' Revoke ' onClick='cpWhitelist.onRevoke()' />";
sHtml += "&nbsp;<input id='delete_Button' style='display:none;' type='button' class='button' value=' Delete ' onClick='cpWhitelist.onDelete()' /></td></tr>";
sHtml += "<tr id='editRow1' style='display:none;' class='datatableplaintr'><td></td>";
sHtml += "<td><input type='text' id='mac' style='width:90%' /></td>";
sHtml += "<td><select id='groupList' style='width:90%'>";
sHtml += "<option value=''>-- Select --</option>";
for(var j=0; j < apGroup.length; j++) {
sHtml += "<option value='" + apGroup[j].name + "'>" + apGroup[j].name + "</option>";
}
sHtml += "</select></td>";
sHtml += "<td><input type='text' style='width: 90%' id='apname'></td>";
sHtml += "<td><select name='certSel'>" ;
for(var i=0;i<certType.length;i++)
{
sHtml += "<option value='"+certType[i]+"'>"+certType[i]+"</option>";
}
sHtml +="</select></td><td><div id='stateSelDiv'><select name='stateSel'>";
for(var i=0;i<cpState.length;i++)
{
sHtml += "<option value='"+cpState[i]+"'>"+cpState[i]+"</option>";
}
sHtml += "</select></div></td>";
sHtml += "<td><input type='text' id='desc' style='width:90%' /></td>";
sHtml +=	"<td><input class='radiocheckbox' type='checkbox' name='revokeChkBox' onClick='cpWhitelist.onSelRevoke()'/></td>";
sHtml +=	"<td><input type='text' id='revoketext' style='width:90%' /></td>";
sHtml += "</tr>";
sHtml += "<tr id='editRow2' style='display:none;' class='datatableplaintr'><td colspan='10'>&nbsp;<input id='Add_Update_Button' type='button' class='button' value=' Add ' onClick='cpWhitelist.onAdd_Update()' />";
sHtml += "&nbsp;<input type='button' class='button' value=' Cancel ' onClick='cpWhitelist.onCancel()' /></td></tr>";
sHtml += "<tr id='revokeRow1' style='display:none;'>";
sHtml += "<td></td><td></td>";
sHtml += "<td></td><td></td>";
sHtml += "<td></td><td></td>";
sHtml += "<td></td><td></td>";
sHtml += "<td><input type='text' id='revoketext2' style='width:90%' /></td><td></td>";
sHtml += "</tr>";
sHtml += "<tr id='revokeRow2' style='display:none;'><td colspan='10'>&nbsp;<input id='revokeButton' type='button' class='button' value=' Update ' onClick='cpWhitelist.onRevokeUpdate()' />";
sHtml += "&nbsp;<input type='button' class='button' value=' Cancel ' onClick='cpWhitelist.onRevokeCancel()' /></td></tr>";
if(APList.length>pageSize){
sHtml +="<tr><td colspan='10'><div>&nbsp;( Number of whitelist APs:"+APList.length+"&nbsp;)"+"<a onclick='cpWhitelist.pageDown(false)' style='display: inline;' href='javascript:void(0)'>Prev Page</a>";
sHtml +="&nbsp;&nbsp;&nbsp; <a onclick='cpWhitelist.pageDown(true)' style='display:inline;' href='javascript:void(0)'>Next Page</a>"+ "</div></td></tr>";
}
sHtml += "</tbody></table>";
vm.innerHTML=sHtml;
}
this.pageDown=function(down)
{
if(down==true)
{
displayPage++;
if(displayPage>APList.length/pageSize)
{
alert("It is already the last Page!");
displayPage--;
return;
}
}
else
{
if(displayPage==0)
{
alert("It is already the first page");
return;
}
displayPage --;
}
this.updateTable(displayPage);
}
this.populateWhitelist = function() {
var div = WebUtil.nonConfigShow("apdisplay", true);
div.innerHTML = "";
var strHtml = "<div id='cpsecconfig' class='genericcontainer'><table class='datatable'><tbody><tr align=left'><td class='labelcell' width=30%>Control Plane Security</td><td><a href='/screens/switch/control_plane_security.html'>"+ArciHelper.cpsec+"</a></td></tr></tbody></table></div>"
strHtml += "<div class='genericcontainer'>";
strHtml += this.addSearch();
strHtml +="<div class='groupbycontainer'></div>";
strHtml +="<div id='whitelistTable'> Please wait ......</div>";
strHtml +="</div>";
div.innerHTML = strHtml;
}
this.numSelected = function() {
var APChkObj = document.getElementsByName("APChk");
var num = 0;
for( var inti=0; inti < APChkObj.length; inti++ ) {
if (APChkObj[inti].checked) {
this.mac_selected[inti] = APChkObj[inti].value;
num++;
} else {
this.mac_selected[inti] = "";
}
}
return num;
}
this.onNew = function(bModify) {
var cpstate=document.getElementById("stateSelDiv");
var inHtml="<select name='stateSel'>";
if(bModify) {
for(var i=0;i<cpState.length;i++)
{
inHtml += "<option value='"+cpState[i]+"'>"+cpState[i]+"</option>";
}
inHtml +="</select>";
} else {
for(var i=0;i<cpAddState.length;i++)
{
inHtml += "<option value='"+cpAddState[i]+"'>"+cpAddState[i]+"</option>";
}
inHtml +="</select>";
}
cpstate.innerHTML=inHtml;
var stateSelObj = document.getElementsByName("stateSel")[0];
var certSelObj = document.getElementsByName("certSel")[0];
if(bModify) {
stateSelObj.disabled = false;
certSelObj.disabled = false;
} else {
stateSelObj.disabled = true;
certSelObj.disabled = true;
}
var vm = WebUtil.show ("editRow1", true);
vm = WebUtil.show ("editRow2", true);
vm = WebUtil.show ("newRow", false);
vm = WebUtil.show ("revoketext", false);
var Add_Update_ButtonObj = document.getElementById("Add_Update_Button");
var APChkObj = document.getElementsByName("APChk");
document.getElementsByName("selAll")[0].checked = false;
document.getElementsByName("selAll")[0].disabled = true;
for( var inti=0; inti < APChkObj.length; inti++ ) {
if(!bModify)
APChkObj[inti].checked = false;
APChkObj[inti].disabled = true;
}
if(bModify) {
Add_Update_ButtonObj.value = " Update ";
document.getElementById("mac").style.display = "none";
document.getElementsByName("revokeChkBox")[0].style.display = "block";
for( var intj=0; intj < APChkObj.length; intj++ ) {
if(APChkObj[intj].checked) {
if("Yes" == APList[intj].RevokeEnabled) {
document.getElementsByName("revokeChkBox")[0].checked = true;
vm = WebUtil.show ("revoketext", true);
} else {
document.getElementsByName("revokeChkBox")[0].checked = false;
vm = WebUtil.show ("revoketext", false);
}
}
}
} else {
Add_Update_ButtonObj.value = " Add ";
document.getElementById("mac").style.display = "block";
document.getElementsByName("revokeChkBox")[0].style.display = "none";
}
}
this.onCancel = function() {
var vm = WebUtil.show ("editRow1", false);
vm = WebUtil.show ("editRow2", false);
vm = WebUtil.show ("newRow", true);
var Add_Update_ButtonObj = document.getElementById("Add_Update_Button");
Add_Update_ButtonObj.value = " Add ";
var APChkObj = document.getElementsByName("APChk");
document.getElementsByName("selAll")[0].disabled = false;
document.getElementsByName("selAll")[0].checked = false;
for( var inti=0; inti < APChkObj.length; inti++ ) {
APChkObj[inti].checked = false;
APChkObj[inti].disabled = false;
}
cpWhitelist.onSelAP();
}
this.onSelAll = function() {
var APChkObj = document.getElementsByName("APChk");
var selAllObj = document.getElementsByName("selAll");
for( var inti=0; inti < APChkObj.length; inti++ ) {
if(selAllObj[0].checked)
APChkObj[inti].checked = true;
else
APChkObj[inti].checked = false;
}
cpWhitelist.onSelAP();
}
this.onSelRevoke = function() {
var RevokeChkObj = document.getElementsByName("revokeChkBox")[0];
var vm = null;
if(RevokeChkObj.checked)
vm = WebUtil.show ("revoketext", true);
else
vm = WebUtil.show ("revoketext", false);
}
this.onSelAP = function() {
var numAP =cpWhitelist.numSelected();
if(numAP == 1) {
var vm = WebUtil.show ("modify_Button", true);
vm = WebUtil.show ("delete_Button", true);
vm = WebUtil.show ("revoke_Button", true);
} else if(numAP > 1){
var vm = WebUtil.show ("modify_Button", false);
vm = WebUtil.show ("delete_Button", true);
vm = WebUtil.show ("revoke_Button", true);
} else {
var vm = WebUtil.show ("modify_Button", false);
vm = WebUtil.show ("delete_Button", false);
vm = WebUtil.show ("revoke_Button", false);
document.getElementsByName("selAll")[0].checked = false;
}
}
this.getAddressInMacFormat = function (strAddr) {
var macAddrRegex1 = /^[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}$/;
var macAddrRegex2 = /^[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2}$/;
var macAddrRegex3 = /^[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}$/;
var macAddrRegex4 = /^[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}$/;
if (strAddr.length == 17 && strAddr.match(macAddrRegex1)) {
} else if (strAddr.length == 17 && strAddr.match(macAddrRegex2)) {
strAddr = strAddr.replace(/,/g,":");
} else if (strAddr.length == 17 && strAddr.match(macAddrRegex3)) {
strAddr = strAddr.replace(/-/g,":");
} else if (strAddr.length == 12 && strAddr.match(macAddrRegex4)) {
strAddr = strAddr.slice(0,2) + ":" + strAddr.slice(2,4) + ":" + strAddr.slice(4,6) + ":" + strAddr.slice(6,8) + ":" +
strAddr.slice(8,10) + ":" + strAddr.slice(10,12);
} else {
return null;
}
strAddr = strAddr.replace(/A/g,"a");
strAddr = strAddr.replace(/B/g,"b");
strAddr = strAddr.replace(/C/g,"c");
strAddr = strAddr.replace(/D/g,"d");
strAddr = strAddr.replace(/E/g,"e");
strAddr = strAddr.replace(/F/g,"f");
return strAddr;
}
this.onAdd_Update = function() {
var Add_Update_ButtonObj = document.getElementById("Add_Update_Button");
var mac = document.getElementById("mac").value;
var eg1=document.getElementById("groupList");
var Group = eg1.options[eg1.selectedIndex].value;
var ap_name = document.getElementById("apname").value;
var e1=document.getElementsByName("certSel")[0];
var cert = e1.options[e1.selectedIndex].value;
var e2=document.getElementsByName("stateSel")[0];
var state =e2.options[e2.selectedIndex].value;
var b_revoke = document.getElementsByName("revokeChkBox")[0].checked;
var revoke_text = document.getElementById("revoketext").value;
var description = document.getElementById("desc").value;
var cmd = "";
if(WebUtil.trimString(Add_Update_ButtonObj.value) == "Add") {
if(null == JsspCore.trim(mac) || "" == JsspCore.trim(mac)) {
alert("MAC Address cannot be empty");
return;
}
mac = this.getAddressInMacFormat(mac);
if(null == mac) {
alert("Invalid Mac Address. It should be in the format 'ff:ff:ff:ff:ff:ff'");
return;
}
cmd += "Whitelist-db cpsec add mac-address " + mac;
if(!("" == JsspCore.trim(Group) || null == JsspCore.trim(Group))){
cmd += " ap-group \""+ Group +"\"";
}
if(!("" == JsspCore.trim(ap_name) || null == JsspCore.trim(ap_name)))
cmd += " ap-name \"" + ap_name +"\"";
if(!("" == JsspCore.trim(description) || null == JsspCore.trim(description)))
cmd +=" description \"" + description +"\"";
} else if(WebUtil.trimString(Add_Update_ButtonObj.value) == "Update") {
var APChkObj = document.getElementsByName("APChk");
for( var inti=0; inti < APChkObj.length; inti++ ) {
if(APChkObj[inti].checked) {
if(APList[inti].RevokeEnabled == "Yes" && !b_revoke) {
cmd += "Whitelist-db cpsec modify mac-address " + APList[inti].MAC + " mode enable";
if(!("" == JsspCore.trim(Group) || null == JsspCore.trim(Group))){
cmd += " ap-group \""+ Group +"\"";
}
if(!("" == JsspCore.trim(ap_name) || null == JsspCore.trim(ap_name)))
cmd += " ap-name \"" + ap_name +"\"";
cmd += " cert-type " + cert;
cmd +=" state "+state;
if(!("" == JsspCore.trim(description) || null == JsspCore.trim(description)))
cmd += " description \"" + description +"\"";
}
else if(APList[inti].RevokeEnabled == "No" && b_revoke)
{
if(revoke_text=="" ||revoke_text==null)
{
alert("Please input revoke text.")
return;
}
cmd += "Whitelist-db cpsec revoke mac-address " + APList[inti].MAC ;
if(!("" == JsspCore.trim(revoke_text) || null == JsspCore.trim(revoke_text)))
cmd += " revoke-text " + "'" + revoke_text + "'";
} else {
cmd += "Whitelist-db cpsec modify mac-address " + APList[inti + displayPage*25].MAC;
if(!("" == JsspCore.trim(Group) || null == JsspCore.trim(Group))){
cmd += " ap-group \""+ Group +"\"";
}
if(!("" == JsspCore.trim(ap_name) || null == JsspCore.trim(ap_name)))
cmd += " ap-name \"" + ap_name +"\"";
if(!("" == JsspCore.trim(description) || null == JsspCore.trim(description)))
cmd +=" description \"" + description +"\"";
cmd +=" cert-type "+cert;
cmd +=" state "+state;
}
}
}
}
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
var errmsg = WebUtil.isError(dataNode);
if (errmsg!=null) {
alert("Error: " + errmsg);
}
cpWhitelist.init();
}
this.onModify = function() {
cpWhitelist.onNew(true);
}
this.onPurge = function() {
if(confirm("Purge is designed to reset the white-list ONLY when device is disconnected from the network. Are you sure you still want to PURGE ?"))
{
var cmd = "Whitelist-db cpsec purge ";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
var errmsg = WebUtil.isError(dataNode);
if (errmsg!=null)
{
alert("Error: " + errmsg);
}
cpWhitelist.init();
}
}
this.onDelete = function() {
var APChkObj = document.getElementsByName("APChk");
for( var inti=0; inti < this.mac_selected.length; inti++ ) {
if(this.mac_selected[inti]!="") {
var cmd = "Whitelist-db cpsec del mac-address " + this.mac_selected[inti];
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
var errmsg = WebUtil.isError(dataNode);
if (errmsg!=null) {
alert("Error: " + errmsg);
}
}
}
cpWhitelist.init();
}
this.onRevoke=function()
{
var vm = WebUtil.show ("revokeRow1", true);
vm = WebUtil.show ("revokeRow2", true);
vm = WebUtil.show ("newRow", false);
}
this.onRevokeCancel=function()
{
var vm = WebUtil.show ("revokeRow1", false);
vm = WebUtil.show ("revokeRow2", false);
vm = WebUtil.show ("newRow", true);
}
this.onRevokeUpdate = function() {
var revoke_text=document.getElementById("revoketext2").value;
if(revoke_text=="" ||revoke_text==null)
{
alert("Please input revoke text.")
return;
}
var APChkObj = document.getElementsByName("APChk");
for( var inti=0; inti < this.mac_selected.length; inti++ ) {
if(this.mac_selected[inti]!="") {
var cmd = "Whitelist-db cpsec revoke mac-address " + this.mac_selected[inti]+" revoke-text "+revoke_text;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
var errmsg = WebUtil.isError(dataNode);
if (errmsg!=null) {
alert("Error: " + errmsg);
}
}
}
cpWhitelist.init();
}
}
cpWhitelist = new cpWhitelist();
