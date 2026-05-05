function combinedWhitelist() {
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
var curr_page_cap = null;
var hrefStatus   = "campusAP";
var buttonStatus = "Status";
this.init = function(page) {
curr_page_cap = page;
var vm = WebUtil.show("displayArea", true);
apGroup = ApUtil.getApGroup();
var strHtml = "";
strHtml += "<h2 class='sectiontitle'><em> Wireless > AP Installation > </em> Whitelist </h2>";
strHtml += ConfigSwitchHeader.getApInstallationHeaderHTML("cwh");
strHtml += "<div id='tabcontentscontainer'>";
strHtml += "<div id='apdisplay' class='genericcontainer'></div>";
strHtml += "</div>";
vm.innerHTML = strHtml;
this.populateWhitelist();
}
this.totalCapEntries = 0;
this.changeStatusEntriesButtonStatus = function(button) {
if(button.value=="Entries>>") {
button.value = "<<Status";
buttonStatus = "Entries";
} else {
button.value = "Entries>>";
buttonStatus = "Status";
}
this.populateWhitelist();
}
this.changeHyperlinkStatus = function(hyperlink) {
var campusApColumn =  document.getElementById("campusAPcolumn");
var remoteApColumn =  document.getElementById("remoteAPcolumn");
if(hyperlink == "campusAP" ){
campusApColumn.innerHTML = "<h1> Campus AP </h1>";
remoteApColumn.innerHTML = "<a href='javascript:combinedWhitelist.changeHyperlinkStatus(\"remoteAP\");' > <h1> Remote AP </h1> </a>";
hrefStatus = "campusAP";
} else {
remoteApColumn.innerHTML = "<h1> Remote AP </h1>";
campusApColumn.innerHTML = "<a href='javascript:combinedWhitelist.changeHyperlinkStatus(\"campusAP\");' > <h1> Campus AP </h1> </a>";
hrefStatus = "remoteAP";
}
this.populateWhitelist();
}
this.addWhitelistHeader= function() {
var strHtml  = "<div class='genericcontainer'> <table class='datatable'> <tbody> <tr align=left' height='25'> ";
strHtml += "<td class='labelcell' width='10%'><h1>Whitelist</h1></td> ";
if(hrefStatus == "campusAP" ){
strHtml += "<td class='labelcell' width='10%' > <div id='campusAPcolumn'> <h1> Campus AP </h1> </div> </td>";
strHtml += "<td class='labelcell' width='10%' > <div id='remoteAPcolumn'> <a href='javascript:combinedWhitelist.changeHyperlinkStatus(\"remoteAP\");' > <h1> Remote AP </h1> </a> </div> </td>";
} else {
strHtml += "<td class='labelcell' width='10%' > <div id='campusAPcolumn'> <a href='javascript:combinedWhitelist.changeHyperlinkStatus(\"campusAP\");' > <h1> Campus AP </h1> </a> </div> </td>";
strHtml += "<td class='labelcell' width='10%' > <div id='remoteAPcolumn'> <h1> Remote AP </h1> </div> </td>";
}
if( buttonStatus == "Status" ) {
strHtml += "<td class='labelcell' width='70%' align='right' > <input type='button' class='button' id='statusEntriesControlButton' value='Entries>>' onclick='combinedWhitelist.changeStatusEntriesButtonStatus(this);'> </td>";
} else {
strHtml += "<td class='labelcell' width='70%' align='right' > <input type='button' class='button' id='statusEntriesControlButton' value='<<Status' onclick='combinedWhitelist.changeStatusEntriesButtonStatus(this);'> </td>";
}
strHtml += "</tr></tbody></table></div>";
return strHtml;
}
this.getAllAps = function(search_string) {
var search_string = search_string?JsspCore.trim(search_string):"";
APList = new Array();
var cmd = "Show whitelist-db cpsec "+search_string;
page = (curr_page_cap)?curr_page_cap:1;
cmd += " page "+page;
this.page = page;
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
this.entriesCount = APList.length;
var dataNode = null;
if (myDoc != null){
dataNode = WebUtil.getResult (myDoc);
}
if (WebUtil.isError (dataNode)) {
return "Error";
}
var node = dataNode.getElementsByTagName("data");
for(var i=0; i<node.length; i++) {
if(node[i].firstChild) {
var row = node[i].firstChild.nodeValue ;
var colsArray = row.split(":");
if(colsArray.length != 2)
continue;
if(WebUtil.trimString(colsArray[0]) == "Total Search Entries") {
this.totalCapEntries = WebUtil.trimString(colsArray[1]);
break;
}
}
}
}
this.addSearch = function() {
var strHtml = "";
strHtml += "<div id='searchDiv' class='containerheader'><H3 align='left'> <div id='searchDivHeader'> Number of Entries: Unknown </div> </H3><A class='searchagain' href='javascript:void(combinedWhitelist.toggleSearch(true))' style='right:15px' >Search</A></div>";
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
strHtml += "<tr><td><input type=\"button\" class=\"button\" onClick=\"combinedWhitelist.searchWhitelist()\" name=\"Search\" value=\"Search\"></td>";
strHtml += "<td colspan='3'></td></tr>";
strHtml += "</tbody></table>";
return strHtml;
}
this.searchWhitelist = function(page) {
var Group = document.getElementsByName('apgroupSrch')[0];
var apGroupVal = JsspCore.trim(Group.options[Group.selectedIndex].value);
var apNameVal = JsspCore.trim(document.getElementsByName('apnameSrch')[0].value);
var e1 = document.getElementsByName('certSrch')[0];
var certVal = e1.options[e1.selectedIndex].value;
var e2 = document.getElementsByName('stateSrch')[0];
var stateVal = e2.options[e2.selectedIndex].value;
var macVal = JsspCore.trim(document.getElementsByName('macaddrSrch')[0].value);
var search_string = "";
if(apGroupVal != "any") {
search_string += "AP-Group '"+apGroupVal+"' ";
}
if(apNameVal) {
search_string += "AP-Name '"+apNameVal+"' ";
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
curr_page_cap = page ? page : 1;
this.getAllAps(search_string);
this.updateTable();
this.toggleSearch(false);
}
this.toggleSearch = function(flag)
{
var vm = document.getElementById("searchDiv");
var sl = WebUtil.nonConfigShow("wl-search-table", flag);
if(flag) {
vm.innerHTML = "<H3 align='left'> <div id='searchDivHeader'>Whitelist Search</div></H3><A class='searchagain' href='javascript:void(combinedWhitelist.toggleSearch(false))' style='right:15px'>Hide</A>";
} else {
vm.innerHTML = "<H3 align='left'> <div id='searchDivHeader'> Number of Entries: " + this.totalCapEntries + " </div></H3><A class='searchagain' href='javascript:void(combinedWhitelist.toggleSearch(true))' style='right:15px'>Search</A>";
}
}
this.updateTable=function()
{
this.mac_selected = new Array();
var vm=document.getElementById('whitelistTable');
var sHtml = "<table class='datatable zebrastrip'><tbody>";
sHtml += "<tr><th padding='2px'><input class='radiocheckbox' type='checkbox' name='selAll' onClick='combinedWhitelist.onSelAll()'></th>";
sHtml += "<th>AP MAC Address</th><th>AP Group</th><th>AP Name</th><th>Cert Type</th><th>State</th><th>Description</th><th>Revoked</th><th>Revoke Text</th><th>Last Update</th></tr>";
for( var num=0; num<APList.length ; num++ )
{
if(num<APList.length)
{
sHtml += "<tr><td width='4%' align='center' padding='2px'><input class='radiocheckbox' type='checkbox' name='APChk' value='"+APList[num].MAC+"' onClick='combinedWhitelist.onSelAP()'></td>";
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
sHtml += "<tr id='newRow' class='datatableplaintr'><td colspan='10'>&nbsp;<input id='new_Button' type='button' class='button' value=' New ' onClick='combinedWhitelist.onNew()' />";
sHtml += "&nbsp;<input id='purge_Button' type='button' class='button' value=' Purge ' onClick='combinedWhitelist.onPurge()' />";
sHtml += "&nbsp;<input id='modify_Button' style='display:none;' type='button' class='button' value=' Modify ' onClick='combinedWhitelist.onModify()' />";
sHtml += "&nbsp;<input id='revoke_Button' style='display:none;' type='button' class='button' value=' Revoke ' onClick='combinedWhitelist.onRevoke()' />";
sHtml += "&nbsp;<input id='delete_Button' style='display:none;' type='button' class='button' value=' Delete ' onClick='combinedWhitelist.onDelete()' /></td></tr>";
sHtml += "<tr id='editRow1' style='display:none;'><td></td>";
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
sHtml +=	"<td><input class='radiocheckbox' type='checkbox' name='revokeChkBox' onClick='combinedWhitelist.onSelRevoke()'/></td>";
sHtml +=	"<td><input type='text' id='revoketext' style='width:90%' /></td>";
sHtml += "<td></td></tr>";
sHtml += "<tr id='editRow2' style='display:none;'><td colspan='10'>&nbsp;<input id='Add_Update_Button' type='button' class='button' value=' Add ' onClick='combinedWhitelist.onAdd_Update()' />";
sHtml += "&nbsp;<input type='button' class='button' value=' Cancel ' onClick='combinedWhitelist.onCancel()' /></td></tr>";
sHtml += "<tr id='revokeRow1' style='display:none;'><td></td>";
sHtml += "<td></td><td></td>";
sHtml += "<td></td><td></td>";
sHtml += "<td></td><td></td>";
sHtml += "<td></td>";
sHtml += "<td><input type='text' id='revoketext2' style='width:90%' /></td><td></td>";
sHtml += "</tr>";
sHtml += "<tr id='revokeRow2' style='display:none;'><td colspan='10'>&nbsp;<input id='revokeButton' type='button' class='button' value=' Update ' onClick='combinedWhitelist.onRevokeUpdate()' />";
sHtml += "&nbsp;<input type='button' class='button' value=' Cancel ' onClick='combinedWhitelist.onRevokeCancel()' /></td></tr>";
if(this.totalCapEntries > 0 ) {
sHtml +=
"<TR class='datatableplaintr'><TD nowrap colspan='10' style='text-align: center;'>";
sHtml += "<div id=\"internaldb_pagelinks\">";
sHtml += this.genPageLinks("rapWhitelist",this.totalCapEntries,this.entriesCount);
sHtml += "</div>";
sHtml += "</TD></TR>";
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
this.showWhitelistEntries = function() {
var button = document.getElementById("statusEntriesControlButton");
this.changeStatusEntriesButtonStatus(button);
}
this.populateWhitelist = function(page) {
var div = WebUtil.nonConfigShow("apdisplay", true);
div.innerHTML = "";
var strHtml =  this.addWhitelistHeader();
if( buttonStatus == "Status" && hrefStatus == "campusAP" ) {
strHtml += "<div id='cpsecconfig' class='genericcontainer'><table class='datatable'><tbody>";
strHtml += "<tr align=left'><td class='labelcell' width=30%>Control Plane Security</td><td><a href='/screens/switch/control_plane_security.html'>"+ArciHelper.cpsec+"</a></td></tr>";
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?show whitelist-db cpsec-status");
var dataNode = null;
if (xDocs != null){
dataNode = WebUtil.getResult (xDocs);
}
if (WebUtil.isError (dataNode)) {
return "Error";
}
var node = dataNode.getElementsByTagName("data");
for(var i=0; i<node.length; i++) {
var row = node[i].firstChild.nodeValue ;
var colsArray = row.split(":");
if(colsArray.length != 2)
continue;
if(colsArray[0] == "Total entries") {
this.totalCapEntries = colsArray[1];
strHtml += "<tr align=left'><td class='labelcell' width=30%> " + colsArray[0] + " </td><td> <a href='javascript: combinedWhitelist.showWhitelistEntries(); ' >" + colsArray[1] + " </a> </td></tr>";
}
else {
strHtml += "<tr align=left'><td class='labelcell' width=30%> " + colsArray[0] + " </td><td> " + colsArray[1] + " </td></tr>";
}
}
strHtml += "</tbody></table></div>";
strHtml += cpsec.initHtml(true,"capwhitelist");
}
else if( buttonStatus == "Entries" && hrefStatus == "campusAP" ) {
strHtml += "<div class='genericcontainer'>";
strHtml += this.addSearch();
strHtml +="<div class='groupbycontainer'></div>";
strHtml +="<div id='whitelistTable'> Please wait ......</div>";
strHtml +="</div>";
}
else if( buttonStatus == "Status" && hrefStatus == "remoteAP" ) {
strHtml += "<div id='cpsecconfig' class='genericcontainer'><table class='datatable'><tbody>";
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?show whitelist-db rap-status");
var dataNode = null;
if (xDocs != null){
dataNode = WebUtil.getResult (xDocs);
}
if (WebUtil.isError (dataNode)) {
return "Error";
}
var node = dataNode.getElementsByTagName("data");
for(var i=0; i<node.length; i++) {
var row = node[i].firstChild.nodeValue ;
var colsArray = row.split(":");
if(colsArray.length != 2)
continue;
if(colsArray[0] == "Total entries") {
strHtml += "<tr align=left'><td class='labelcell' width=30%> " + colsArray[0] + " </td><td> <a href='javascript: combinedWhitelist.showWhitelistEntries(); ' >" + colsArray[1] + " </a> </td></tr>";
}
else {
strHtml += "<tr align=left'><td class='labelcell' width=30%> " + colsArray[0] + " </td><td> " + colsArray[1] + " </td></tr>";
}
}
strHtml += "</tbody></table></div>";
strHtml += cpsec.initHtml(true,"rapwhitelist");
}
else if( buttonStatus == "Entries" && hrefStatus == "remoteAP" ) {
strHtml += "<div class='genericcontainer'>";
strHtml += rapWhitelist.init(page);
strHtml +="</div>";
}
div.innerHTML = strHtml;
if( buttonStatus == "Entries" && hrefStatus == "campusAP" ) {
this.getAllAps();
this.updateTable();
var searchDivHeader = document.getElementById('searchDivHeader');
searchDivHeader.innerHTML = "Number of Entries: "+ this.totalCapEntries;
curr_page_cap = page;
}
}
this.genPageLinks = function (tableName,t,entriesCount)
{
var totalPages;
var pageLinkHtml = "<font size ='2'> ";
if(t< 50)
totalPages = 1;
else
{
totalPages = (t%50 == 0)?t/50:parseInt(t/50)+1;
}
var startPage,endPage;
startPage = (this.page <= 6)?1:this.page-5;
if(this.page>= totalPages-4 && this.page<=totalPages)
endPage = totalPages;
else
endPage = this.page+4
if(startPage != 1)
pageLinkHtml += "<a href=\'javascript:void(combinedWhitelist.searchWhitelist(1))\' class=\'jumpLink\'>First</a>&nbsp;&nbsp;"
if(this.page != 1)
pageLinkHtml += "<a href=\'javascript:void(combinedWhitelist.searchWhitelist(" +
parseInt(this.page -1)+ "))\' class=\'jumpLink\'>Previous</a>&nbsp;&nbsp;"
for(var i=startPage;i<=endPage;i++){
if(i == this.page)
pageLinkHtml += i+"&nbsp;&nbsp;";
else
pageLinkHtml += "<a href=\'javascript:void(combinedWhitelist.searchWhitelist(" +
i+ "))\' class=\'jumpLink\'>" + i + "</a>&nbsp;&nbsp;"
}
if(this.page != totalPages)
pageLinkHtml += "<a href=\'javascript:void(combinedWhitelist.searchWhitelist(" + parseInt(this.page +1)+ "))\' class=\'jumpLink\'>Next</a>&nbsp;&nbsp;";
if(endPage != totalPages)
pageLinkHtml += "<a href=\'javascript:void(combinedWhitelist.searchWhitelist(" +totalPages+ "))\' class=\'jumpLink\'>Last</a>";
var start = parseInt((this.page-1) *50)+1;
var end = parseInt((this.page-1) *50)+entriesCount;
pageLinkHtml += "&nbsp;|&nbsp;" + start + "-" + end  + "&nbsp;of&nbsp;" + t;
return pageLinkHtml;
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
combinedWhitelist.onSelAP();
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
combinedWhitelist.onSelAP();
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
var numAP =combinedWhitelist.numSelected();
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
combinedWhitelist.init();
}
this.onModify = function() {
combinedWhitelist.onNew(true);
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
combinedWhitelist.init();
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
combinedWhitelist.init();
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
combinedWhitelist.init();
}
}
combinedWhitelist = new combinedWhitelist();
