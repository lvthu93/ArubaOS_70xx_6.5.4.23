function rapWhitelist() {
var apGroup;
var APList = new Array();
var b_SearchMode = false;
var curr_page = null;
this.init = function(page) {
curr_page = page;
this.getAllAps();
apGroup = ApUtil.getApGroup();
return this.populateWhitelist();
}
this.totalRapEntries = 0;
this.getAllAps = function(search_string) {
var search_string = search_string?JsspCore.trim(search_string):"";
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
this.totalRapEntries = colsArray[1];
}
}
APList = new Array();
var cmd = "show whitelist-db rap "+search_string;
page = (curr_page)?curr_page:1;
cmd += " page "+page;
this.page = page;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var tableData = WebUtil.parseCliTable(myDoc);
if (tableData.length <= 0 || null == tableData[0].rows) {
alert("Error in getting '" + cmd + "' data: " + WebUtil.isError(dataNode));
return ;
}
for(var numtable = 0; numtable < tableData.length; numtable++) {
for (var m = 0; m < tableData[numtable].rows.length; m++) {
var num = APList.length;
APList[num] = new Object();
APList[num].MAC = tableData[numtable].rows[m][0];
APList[num].APGroup = tableData[numtable].rows[m][1];
APList[num].APName = tableData[numtable].rows[m][2];
APList[num].UserName = tableData[numtable].rows[m][3];
APList[num].RevokeText = tableData[numtable].rows[m][5];
APList[num].Description = tableData[numtable].rows[m][7];
APList[num].RevokeEnabled = "Yes" == tableData[numtable].rows[m][9] ? "No" : "Yes";
APList[num].RemoteIP = tableData[numtable].rows[m][10];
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
this.totalRapEntries = WebUtil.trimString(colsArray[1]);
break;
}
}
}
}
this.addSearch = function() {
var strHtml = "<div class='genericcontainer'>";
var apGroup = ApUtil.getApGroup();
strHtml += "<div id='searchDiv' class='containerheader'><H3 align='left'> <div id='searchDivHeader'> Number of Entries: " + this.totalRapEntries  + " </div> </H3><A class='searchagain' href='javascript:void(rapWhitelist.toggleSearch(true))' style='right:15px' >Search</A></div>";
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
strHtml += "<tr><td nowrap class='labelcell'>AP MAC Address</td>";
strHtml += "<td nowrap><input type='text' name='macaddrSrch' size='20' value=''></td>";
strHtml += "<td nowrap class='labelcell'>User Name</td>";
strHtml += "<td nowrap><input type='text' name='usernameSrch' size='20' /></td></tr>";
strHtml += "<tr><td><input type=\"button\" class=\"button\" onClick=\"rapWhitelist.searchWhitelist()\" name=\"Search\" value=\"Search\"></td>";
strHtml += "<td colspan='3'></td></tr>";
strHtml += "</tbody></table></div>";
return strHtml;
}
this.searchWhitelist = function(page) {
var apGroupVal = JsspCore.trim(document.getElementsByName('apgroupSrch')[0].value);
var apNameVal = JsspCore.trim(document.getElementsByName('apnameSrch')[0].value);
var macVal = JsspCore.trim(document.getElementsByName('macaddrSrch')[0].value);
var userVal = JsspCore.trim(document.getElementsByName('usernameSrch')[0].value);
var search_string  = "";
if(apGroupVal != "any") {
search_string = "apgroup '"+apGroupVal+"' ";
}
if(apNameVal) {
search_string += "apname '"+apNameVal+"' ";
}
if(macVal) {
search_string += "mac-address "+macVal+" ";
}
if(userVal){
search_string += "fullname '"+userVal+"'";
}
curr_page = page ? page : 1
this.getAllAps(search_string);
var div = document.createElement('div');
div.setAttribute('id', 'rapwhitelistdiv');
var search_bar = true;
var strHtml = this.populateWhitelist(search_bar);
div.innerHTML = strHtml;
var tableEle = document.getElementById("rapwhitelisttable");
if (tableEle) {
tableEle.parentNode.removeChild(tableEle);
}
var divEle = document.getElementById("rapwhitelistdiv");
if(divEle){
divEle.parentNode.removeChild(divEle);
}
document.getElementById("apdisplay").appendChild(div);
this.toggleSearch(false);
}
this.toggleSearch = function(flag)
{
var vm = document.getElementById("searchDiv");
var sl = WebUtil.nonConfigShow("wl-search-table", flag);
if(flag)
vm.innerHTML = "<H3 align='left'>Search</H3><A class='searchagain' href='javascript:void(rapWhitelist.toggleSearch(false))' style='right:15px'>Hide</A>";
else {
vm.innerHTML = "<H3 align='left'> <div id='searchDivHeader'> Number of Entries: " + this.totalRapEntries + " </div> </H3><A class='searchagain' href='javascript:void(rapWhitelist.toggleSearch(true))' style='right:15px'>Search</A>";
}
}
this.populateWhitelist = function(search_bar) {
var strHtml = "";
if(!search_bar) {
strHtml = this.addSearch();
}
strHtml += "<table id='rapwhitelisttable' class='datatable zebrastrip'><tbody>";
strHtml += "<tr><th padding='2px'><input class='radiocheckbox' type='checkbox' name='selAll'"
+ " onClick='rapWhitelist.onSelAll()'></th>";
strHtml += "<th>AP MAC Address</th><th>User Name</th><th>AP Group</th><th>AP Name</th><th>Description</th>"
+ "<th>Revoked</th><th>IP-Address</th></tr>";
for (var inti=0; inti < APList.length; inti++) {
strHtml += "<tr><td width='2%' align='center' padding='2px'><input class='radiocheckbox' type='checkbox'"
+ " name='APChk' onClick='rapWhitelist.onSelAP()'></td>";
strHtml += "<td width='12%'>"+ APList[inti].MAC +"</td>";
strHtml += "<td width='12%'>"+ APList[inti].UserName +"</td>";
strHtml += "<td width='12%'>"+ APList[inti].APGroup +"</td>";
strHtml += "<td width='12%'>"+ APList[inti].APName +"</td>";
strHtml += "<td width='25%'>"+ APList[inti].Description +"</td><td width='8%'>";
if ("Yes" == APList[inti].RevokeEnabled) {
strHtml += "<a style='cursor: hand;' title='" + APList[inti].RevokeText + "'>"
+ APList[inti].RevokeEnabled + "</a>";
}
strHtml += "</td><td width='15%'>" + APList[inti].RemoteIP + "</td></tr>";
}
strHtml += "<tr id='newRow'><td colspan='7'>&nbsp;<input id='new_Button' type='button' class='button'"
+ " value=' New ' onClick='rapWhitelist.onNew()' />";
strHtml += "&nbsp;<input id='purge_Button' type='button' class='button' value=' Purge ' onClick='rapWhitelist.onPurge()' />";
strHtml += "&nbsp;<input id='modify_Button' style='display:none;' type='button' class='button' value=' Modify '"
+ " onClick='rapWhitelist.onModify()' />";
strHtml += "&nbsp;<input id='delete_Button' style='display:none;' type='button' class='button' value=' Delete '"
+ " onClick='rapWhitelist.onDelete()' /></td></tr>";
strHtml += "<tr id='editRow1' style='display:none;'><td></td>";
strHtml += "<td><input type='text' id='mac' style='width:90%' /></td>";
strHtml += "<td><input type='text' id='User' style='width:90%' /></td>";
strHtml += "<td><select id='groupList' style='width:90%'>";
strHtml += "<option value=''>-- Select --</option>";
for(var j=0; j < apGroup.length; j++) {
strHtml += "<option value='" + apGroup[j].name + "'>" + apGroup[j].name + "</option>";
}
strHtml += "</select></td>";
strHtml += "<td><input type='text' id='apname' style='width: 90%' /></td>";
strHtml += "<td><input type='text' id='desc' style='width: 90%' /></td>";
strHtml += "<td><input class='radiocheckbox' type='checkbox' name='revokeChkBox' onClick='rapWhitelist.onSelRevoke()'/></td>"
strHtml += "<td><input type=\"text\" id=\"remoteIP\" size=\"15\" />&nbsp;"
strHtml += "<img  src=\"/images/help.trans.gif\"height=\"15\" align=\"absmiddle\" width=\"15\""
+ " onmouseout=\"nd()\" onmouseover=\"ArciHelper.showOverlibHelp(this)\""
+ " ol-text=\"This IP address is used to assign a static inner IP address to Remote APs."
+ " If this internal DB entry is NOT for a RAP, please leave this field empty\""
+ " ol-title=\"Static Inner IP Address (for RAPs only)\"/>";
strHtml += "</td></tr>";
strHtml += "<tr id='commentRow' style='display:none;'><td></td><td colspan='7'>Comment:&nbsp;"
+ " <input type='text' id='comment' style='width:90%' /></td></tr>";
strHtml += "<tr id='editRow2' style='display:none;'><td colspan='7'>&nbsp;<input id='Add_Update_Button'"
+ " type='button' class='button' value=' Add ' onClick='rapWhitelist.onAdd_Update()' />&nbsp;"
+ "<input type='button' class='button' value=' Cancel ' onClick='rapWhitelist.onCancel()' /></td></tr>";
if(this.totalRapEntries  > 0 ) {
strHtml +=
"<TR class='datatableplaintr'><TD nowrap colspan='8' style='text-align: center;'>";
strHtml += "<div id=\"internaldb_pagelinks\">";
strHtml += this.genPageLinks("rapWhitelist",this.totalRapEntries,this.entriesCount);
strHtml += "</div>";
strHtml += "</TD></TR>";
}
strHtml += "</tbody></table>";
return strHtml;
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
pageLinkHtml += "<a href=\'javascript:void(rapWhitelist.searchWhitelist(1))\' class=\'jumpLink\'>First</a>&nbsp;&nbsp;"
if(this.page != 1)
pageLinkHtml += "<a href=\'javascript:void(rapWhitelist.searchWhitelist(" +
parseInt(this.page -1)+ "))\' class=\'jumpLink\'>Previous</a>&nbsp;&nbsp;"
for(var i=startPage;i<=endPage;i++){
if(i == this.page)
pageLinkHtml += i+"&nbsp;&nbsp;";
else
pageLinkHtml += "<a href=\'javascript:void(rapWhitelist.searchWhitelist(" +
i+ "))\' class=\'jumpLink\'>" + i + "</a>&nbsp;&nbsp;"
}
if(this.page != totalPages)
pageLinkHtml += "<a href=\'javascript:void(rapWhitelist.searchWhitelist(" + parseInt(this.page +1)+ "))\' class=\'jumpLink\'>Next</a>&nbsp;&nbsp;";
if(endPage != totalPages)
pageLinkHtml += "<a href=\'javascript:void(rapWhitelist.searchWhitelist(" +totalPages+ "))\' class=\'jumpLink\'>Last</a>";
var start = parseInt((this.page-1) *50)+1;
var end = parseInt((this.page-1) *50)+entriesCount;
pageLinkHtml += "&nbsp;|&nbsp;" + start + "-" + end  + "&nbsp;of&nbsp;" + t;
return pageLinkHtml;
}
this.numSelected = function() {
var APChkObj = document.getElementsByName("APChk");
var num = 0;
for( var inti=0; inti < APChkObj.length; inti++ ) {
if (APChkObj[inti].checked) num++;
}
return num;
}
this.onPurge = function() {
if(confirm("This will purge white-list. This command should be used ONLY when the device is disconnected from the network. Do you want to proceed with the operation ?"))
{
var cmd = "Whitelist-db rap purge ";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
var errmsg = WebUtil.isError(dataNode);
if (errmsg!=null)
{
alert("Error: " + errmsg);
}
combinedWhitelist.populateWhitelist();
}
}
this.onNew = function(bModify) {
var vm = WebUtil.show ("editRow1", true);
vm = WebUtil.show ("editRow2", true);
vm = WebUtil.show ("newRow", false);
vm = WebUtil.show ("commentRow", false);
var Add_Update_ButtonObj = document.getElementById("Add_Update_Button");
var APChkObj = document.getElementsByName("APChk");
document.getElementsByName("selAll")[0].checked = false;
document.getElementsByName("selAll")[0].disabled = true;
var GroupObj = document.getElementById("groupList");
document.getElementById("mac").value = "";
document.getElementById("User").value = "";
document.getElementById("apname").value = "";
document.getElementById("desc").value = "";
document.getElementById("remoteIP").value = "";
document.getElementById("comment").value = "";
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
vm = WebUtil.show ("commentRow", true);
} else {
document.getElementsByName("revokeChkBox")[0].checked = false;
vm = WebUtil.show ("commentRow", false);
}
if(APList[intj]!= null)
GroupObj.value = APList[intj].APGroup;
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
vm = WebUtil.show ("commentRow", false);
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
rapWhitelist.onSelAP();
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
rapWhitelist.onSelAP();
}
this.onSelRevoke = function() {
var RevokeChkObj = document.getElementsByName("revokeChkBox")[0];
var vm = null;
if(RevokeChkObj.checked)
vm = WebUtil.show ("commentRow", true);
else
vm = WebUtil.show ("commentRow", false);
}
this.onSelAP = function() {
var numAP = rapWhitelist.numSelected();
if(numAP == 1) {
var vm = WebUtil.show ("modify_Button", true);
vm = WebUtil.show ("delete_Button", true);
} else if(numAP > 1){
var vm = WebUtil.show ("modify_Button", false);
vm = WebUtil.show ("delete_Button", true);
} else {
var vm = WebUtil.show ("modify_Button", false);
vm = WebUtil.show ("delete_Button", false);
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
var MAC = document.getElementById("mac").value;
var User = document.getElementById("User").value;
var Group = document.getElementById("groupList").value;
var b_revoke = document.getElementsByName("revokeChkBox")[0].checked;
var revoke_text = document.getElementById("comment").value;
var ap_name = document.getElementById("apname").value;
var description = document.getElementById("desc").value;
var remoteIP = document.getElementById("remoteIP").value;
var cmd = "";
if(WebUtil.trimString(Add_Update_ButtonObj.value) == "Add") {
if(null == JsspCore.trim(MAC) || "" == JsspCore.trim(MAC)) {
alert("MAC Address cannot be empty");
return;
}
MAC = this.getAddressInMacFormat(MAC);
if(null == MAC) {
alert("Invalid Mac Address. It should be in the format 'ff:ff:ff:ff:ff:ff'");
return;
}
if(("" == JsspCore.trim(Group) || null == JsspCore.trim(Group))){
alert("Please select AP-Group");
return;
}
cmd += "whitelist-db rap add mac-address " + MAC;
if(!("" == JsspCore.trim(Group) || null == JsspCore.trim(Group))){
cmd += " ap-group \""+ Group +"\"";
}
if(!("" == JsspCore.trim(User) || null == JsspCore.trim(User)))
cmd += " full-name "+ WebUtil.escquote(User);
if(!("" == JsspCore.trim(ap_name) || null == JsspCore.trim(ap_name)))
cmd += " ap-name " + WebUtil.escquote(ap_name);
if(!("" == JsspCore.trim(description) || null == JsspCore.trim(description)))
cmd +=  " description " + WebUtil.escquote(description);
if (!("" == JsspCore.trim(remoteIP) || null == JsspCore.trim(remoteIP))) {
cmd += " remote-ip " + "'" + remoteIP + "'";
}
} else if(WebUtil.trimString(Add_Update_ButtonObj.value) == "Update") {
var APChkObj = document.getElementsByName("APChk");
for( var inti=0; inti < APChkObj.length; inti++ ) {
if(APChkObj[inti].checked) {
if(APList[inti].RevokeEnabled == "Yes" && !b_revoke) {
if(("" == JsspCore.trim(Group) || null == JsspCore.trim(Group))){
alert("Please select AP-Group");
return;
}
cmd += "whitelist-db rap modify mac-address " + APList[inti].MAC + " mode enable";
if(!("" == JsspCore.trim(Group) || null == JsspCore.trim(Group))){
cmd += " ap-group \""+ Group +"\"";
}
if(!("" == JsspCore.trim(User) || null == JsspCore.trim(User)))
cmd += " full-name " + "'" + User + "'";
if(!("" == JsspCore.trim(ap_name) || null == JsspCore.trim(ap_name)))
cmd += " ap-name \"" + ap_name +"\"";
if(!("" == JsspCore.trim(description) || null == JsspCore.trim(description)))
cmd += " description \"" + description +"\"";
if (!("" == JsspCore.trim(remoteIP) || null == JsspCore.trim(remoteIP))) {
cmd += " remote-ip " + "'" + remoteIP + "'";
}
} else if(APList[inti].RevokeEnabled == "No" && b_revoke) {
cmd += "whitelist-db rap revoke mac-address " + APList[inti].MAC
if(!("" == JsspCore.trim(revoke_text) || null == JsspCore.trim(revoke_text)))
cmd += " revoke-comment " + "'" + revoke_text + "'";
} else {
if(("" == JsspCore.trim(Group) || null == JsspCore.trim(Group))){
alert("Please select AP-Group");
return;
}
cmd += "whitelist-db rap modify mac-address " + APList[inti].MAC;
if(!("" == JsspCore.trim(Group) || null == JsspCore.trim(Group))){
cmd += " ap-group \""+ Group +"\"";
}
if(!("" == JsspCore.trim(User) || null == JsspCore.trim(User)))
cmd += " full-name " + "'" + User + "'";
if(!("" == JsspCore.trim(ap_name) || null == JsspCore.trim(ap_name)))
cmd += " ap-name \"" + ap_name +"\"";
if(!("" == JsspCore.trim(description) || null == JsspCore.trim(description)))
cmd += " description \"" + description +"\"";
if (!("" == JsspCore.trim(remoteIP) || null == JsspCore.trim(remoteIP))) {
cmd += " remote-ip " + "'" + remoteIP + "'";
}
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
combinedWhitelist.populateWhitelist();
}
this.onModify = function() {
rapWhitelist.onNew(true);
}
this.onDelete = function() {
var APChkObj = document.getElementsByName("APChk");
for( var inti=0; inti < APChkObj.length; inti++ ) {
if(APChkObj[inti].checked) {
var cmd = "whitelist-db rap del mac-address " + APList[inti].MAC;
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
combinedWhitelist.populateWhitelist();
}
}
rapWhitelist = new rapWhitelist();
