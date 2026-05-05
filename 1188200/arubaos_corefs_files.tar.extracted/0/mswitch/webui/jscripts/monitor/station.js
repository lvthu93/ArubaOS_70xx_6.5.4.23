function MenuBar(name) {
this.name=name;
this.labels=new Array("All", "IPv4", "IPv6");
this.values=new Array("all", "ip", "ipv6");
this.title="Clients";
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
titlebar += "<A style='cursor:hand; cursor:pointer' onclick='"+this.name+".onChangeSelection(\""+this.values[i]+"\")'>"+this.labels[i]+"</td>";
}
titlebar += "<td class='hmenuspacer'>|</td>";
}
titlebar += "<td width=80%>&nbsp;</td></tr></table>";
return titlebar;
}
this.onChangeSelection = function (ver) {
Station.client_version = ver;
WebUtil.show("devtype", Station.client_version == "all");
WebUtil.show("devtypeval", Station.client_version == "all");
Station.start = 0;
Station.searchStation();
}
}
var pMenuBar = new MenuBar("pMenuBar");
function Station ()
{
this.client_version = "ip";
this.isDisabled  = false;
this.userInfoXml = "userInfo.xml";
this.currentQuery="";
this.stationData="";
this.stationDebug=null;
this.bAuthReadPerm = true;
this.bStmReadPerm = true;
this.bMobReadPerm = true;
this.clazz = "all";
this.mac="";
this.nCurrentStations = 0;
this.lastSelectedRow = null;
this.refresher = null;
this.fromWlan = false;
this.searchStart = 1;
this.delst = 0;
this.pageSize = 10;
this.start = 0;
this.pageSizes = new Array(1,5, 10, 25, 50, 100);
this.sortCriteria = "";
this.sorter = new SrchRsltTblI();
this.sorter.sc = new Array("", "asc");;
this.sorter.columns = new Array("checkb", "", "name", "User Name","devtype","Device Type", "mac", "MAC address", "ip", "Client IP", "role", "User Role",
"auth", "Auth Type", "ssid", "ESSID", "apname", "AP Name", "phytype", "Phy Type", "age", "Age", "stat", "Roaming Status","formode","Forward Mode");
this.sorter.groupBy = null;
this.sorter.groupBys = null;
this.sorter.listener = "Station";
this.sessions = new Array();
this.sorter.formatter = new StationFormatter();
this.sorter.bValid = true;
this.cloneStationData = function() {
var clone = new Array();
for (var i = 0; i < this.stationData.length; i++) {
var rowData = new Object();
for (var field in this.stationData[i]) {
rowData[field] = this.stationData[i][field];
}
clone[clone.length] = rowData;
}
return clone;
}
this.createUserCmd = function(ver, cval, criteria, start, pageSize) {
var cmd = "";
var pagination = "";
if (!isNaN(start) && start >= 0 && pageSize)
pagination += "rows " + start + " " + pageSize;
switch(ver) {
case "ipv6":
case "ip":
var ipVer = ver == "ip" ? "ipv4" : "ipv6";
cmd = "show "+ipVer+" user-table ";
if(cval && cval.length > 0)
cmd += criteria + " \""+cval+"\" ";
break;
default:
cmd = "show user-table ";
if(cval && cval.length > 0) {
cmd += criteria+" \""+cval+"\" ";
}
break;
}
cmd += pagination;
return cmd;
}
this.deleteHotelUser=function()
{
var cmd = this.onHotelDeleteUser();
if(cmd != ""){
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var ts=WebUtil.isError(dataNode);
var tsArray=ts.split(" ");
if(tsArray[0]="0")
alert ("Deleting user:"+WebUtil.isError(dataNode));
}
this.showHotelUsers();
}
}
this.modifyHotelUser=function()
{
var cmd = this.onHotelAddUser();
if(cmd != ""){
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error modify user:"+WebUtil.isError(dataNode));
return;
}
this.showHotelUsers();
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
this.onHotelDeleteUser = function()
{
var command="exit $ aaa public-access user delete";
var mac=document.getElementById('hotel_mac').value;
if(this.validateHotelUser(mac,"1000","1000","1000")==false)
return "";
command+=" mac "+mac;
return command;
}
this.onHotelAddUser = function()
{
var command="exit $ aaa public-access user add";
var mac=document.getElementById('hotel_mac').value;
var upload=document.getElementById('hotel_upload').value;
var download=document.getElementById('hotel_download').value;
var expiry=document.getElementsByName('hotel_expiry')[0].value;
var fullname=document.getElementById('hotel_fullname').value;
if(this.validateHotelUser(mac,upload,download,expiry)==false)
return "";
command+=" mac "+mac;
var expireObj = document.getElementsByName('expiry_unit')[0];
var unit=expireObj.options[expireObj.selectedIndex].value;
command+=" expiry "+unit;
command+=" "+expiry;
var paymentObj = document.getElementById('hotel_payment');
var payment=paymentObj.options[paymentObj.selectedIndex].value;
command+=" payment-method "+payment+" ";
command+=" upstream "+upload;
command+=" downstream "+download;
var iptypeObj = document.getElementById('hotel_iptype');
var iptype=iptypeObj.options[iptypeObj.selectedIndex].value;
command+=" ip-type "+iptype+" ";
command+=" name "+fullname;
vm=document.getElementsByName('rolelist')[0];
var role=vm.options[vm.selectedIndex].value;
if(role!="")
command+=" role "+role;
return command;
}
this.getRoleList = function(field, sel)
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
field.options[0]=new Option('');
for(n=1;n<tableNode.childNodes.length;n++) {
var rowNode=tableNode.childNodes[n].childNodes[0].firstChild;
if(rowNode.nodeValue=='ap-role') continue;
if(rowNode.nodeValue=='trusted-ap') continue;
if(rowNode.nodeValue=='stateful-dot1x') continue;
if(rowNode.nodeValue=='stateful') continue;
field.options[i]= new Option(rowNode.nodeValue,rowNode.nodeValue);
if (sel != null && sel == rowNode.nodeValue)
{
field.selectedIndex = i;
}
i++;
}
}
this.parseHotelTable = function(data)
{
var row = data.getElementsByTagName("r");
var ts = new Array();
for(var i=0; i<row.length; i++) {
var str = row[i].childNodes;
o=new Object();
o.mac = (str[0].hasChildNodes()) ? str[0].firstChild.nodeValue : "";
o.ip = (str[1].hasChildNodes()) ? str[1].firstChild.nodeValue : "";
o.port = (str[2].hasChildNodes()) ? str[2].firstChild.nodeValue : "";
o.uname = (str[3].hasChildNodes()) ? str[3].firstChild.nodeValue : "";
o.upstream = (str[4].hasChildNodes()) ? str[4].firstChild.nodeValue : "";
o.downstream = (str[5].hasChildNodes()) ? str[5].firstChild.nodeValue : "";
o.aaa=(str[6].hasChildNodes()) ? str[6].firstChild.nodeValue : "";
o.exp=(str[7].hasChildNodes()) ? str[7].firstChild.nodeValue : "";
o.idle=(str[8].hasChildNodes()) ? str[8].firstChild.nodeValue : "";
o.sent=(str[9].hasChildNodes()) ? str[9].firstChild.nodeValue : "";
o.received=(str[10].hasChildNodes()) ? str[10].firstChild.nodeValue : "";
o.total=(str[11].hasChildNodes()) ? str[11].firstChild.nodeValue : "";
ts[ts.length]=o;
}
return ts;
}
this.showHotelUsers= function()
{
this.hotelData = new Array();
var cmd="show user-table public-access"
var xDoc = WebUtil.executeCommand(cmd);
var result=null;
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting user information...");
}
var mr =this.parseHotelTable(dataNode);
var header1=document.getElementById('header1');
header1.setAttribute("class", "");
var header2=document.getElementById('header2');
header2.setAttribute("class", "active");
var ihtml="<div>";
ihtml+="<table class='datatable' cellspacing='0'><tbody><tr><td class='labelcell' nowrap=''>Mac Address</td>";
ihtml+="<td nowrap=''><input type='text' id='hotel_mac'/></td><td class='labelcell' nowrap=''>Role</td><td nowrap=''><select name='rolelist'" + "></select></td></tr><tr>" ;
ihtml+=	"<td class='labelcell' nowrap=''>Expiry</td><td nowrap=''><input type='text' size='15' maxlength=128 name='hotel_expiry'><select name='expiry_unit'><option value='MINUTES'>Minutes</option>";
ihtml+="<option value='HOURS'>Hours</option><option value='DAYS'>Days</option><option value='WEEKS'>Weeks</option></select></td>";
ihtml+="<td class='labelcell' nowrap=''>Payment Method</td><td nowrap=''><select id='hotel_payment'><option value='CREDITCARD' selected='selected'>Credit Card</option><option value='FREEACCESS'>Free Access</option><option value='PMS'>PMS</option></select></td></tr>";
ihtml+="<tr><td class='labelcell' nowrap=''>Upload B/W</td><td nowrap=''><input type='text' id='hotel_upload'/></td>";
ihtml+="<td class='labelcell' nowrap=''>Download B/W</td><td nowrap=''><input type='text' id='hotel_download'/></td></tr>"
ihtml+="<tr><td class='labelcell' nowrap=''>IP Type</td><td nowrap=''><select id='hotel_iptype'><option value='PRIVATE'>Private</option><option value='PUBLIC'>Public</option></select></td>";
ihtml+="<td class='labelcell' nowrap=''>Full Name</td><td nowrap=''><input type='text' id='hotel_fullname'/></td></tr>";
ihtml+="<tr><tr><td></td><td><input class='button' type='button' value='Add/Modify' id='Update' onclick='Station.modifyHotelUser()'/></td>";
ihtml+="<td><input class='button' type='button' value='Delete' id='Delete' onclick='Station.deleteHotelUser()'/></td></tr>";
ihtml+=	"</tbody></table>";
ihtml+="</div>";
ihtml+="<div><table class='datatable'><tr>";
ihtml+="<th>Mac</th><th>IP</th><th>Port</th><th>Name</th><th>Upstream(kbps)</th><th>Downstream(kbps)</th><th>aaa state</th><th>Expiration</th><th>Idle Timeout</th>";
ihtml+="<th>Sent</th><th>Received</th><th>Total</th></tr>";
for(var i=0;i<mr.length;i++)
{
var obj=mr[i];
ihtml+="<tr onclick=\"Station.updateUser("+"'"+obj.mac+"'"+")\""+"><td>"+"<a href='javascript:void(0)'>"+ obj.mac+"</a>"+"</td><td>"+obj.ip+"</td><td>"+obj.port+"</td><td>"+obj.uname+"</td><td>"+obj.upstream+"</td><td>";
ihtml+=obj.downstream+"</td><td>"+obj.aaa+"</td><td>"+obj.exp+"</td><td>"+obj.idle+"</td><td>"+obj.sent+"</td><td>";
ihtml+=obj.received+"</td><td>"+obj.total+"</td></tr>";
}
ihtml+="</table></div>";
var hotelData=document.getElementById('tabcontentscontainer');
hotelData.innerHTML=ihtml;
this.getRoleList(document.getElementsByName('rolelist')[0], null);
WebUtil.sortOptions(document.getElementsByName("rolelist")[0]);
}
this.toMacString=function(mac)
{
var mStr=mac.split(":");
var s="";
for(var i=0;i<mStr.length;i++)
{
s+=mStr[i];
}
return s;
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
this.updateUser=function(mac)
{
document.getElementById("hotel_mac").value=mac;
var cmd = "show local-userdb-public-access";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd+" username "+this.toMacString(mac));
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error reading internal database:"+WebUtil.isError(dataNode));
}
var str= dataNode.getElementsByTagName("c");
if(str.length==8)
{
var uname = (str[0].hasChildNodes()) ? str[0].firstChild.nodeValue : "";
var fName = (str[1].hasChildNodes()) ? str[1].firstChild.nodeValue : "";
document.getElementById("hotel_fullname").value=fName;
var role = (str[2].hasChildNodes()) ? str[2].firstChild.nodeValue : "";
var expiry = (str[3].hasChildNodes()) ? str[3].firstChild.nodeValue : "";
var payment = (str[4].hasChildNodes()) ? str[4].firstChild.nodeValue : "";
if(payment=="CREDITCARD")
document.getElementById("hotel_payment").options[0].selected=true;
else if(payment=="PMS")
document.getElementById("hotel_payment").options[2].selected=true;
else
document.getElementById("hotel_payment").options[1].selected=true;
var upload = (str[5].hasChildNodes()) ? str[5].firstChild.nodeValue : "";
document.getElementById("hotel_upload").value=upload;
var download=(str[6].hasChildNodes()) ? str[6].firstChild.nodeValue : "";
document.getElementById("hotel_download").value=download;
var iptype=(str[7].hasChildNodes()) ? str[7].firstChild.nodeValue : "";
if(iptype=="PRIVATE")
document.getElementById("hotel_iptype").options[0].selected=true;
else
document.getElementById("hotel_iptype").options[1].selected=true;
this.getRoleList(document.getElementsByName('rolelist')[0], role);
WebUtil.sortOptions(document.getElementsByName("rolelist")[0]);
}
}
this.createPage = function(row, clazz, mac,essid)
{
var tableHTML = "";
if(Station.fromWlan == false) {
tableHTML = "<DIV id='displaytitle'><H2 class='sectiontitle'><em> ";
tableHTML += WebUtil.switchKeyword+" > </em>Clients</H2></DIV>";
tableHTML += "<ul id='tablist'>";
tableHTML += "<li>";
tableHTML += "<a id='header1' class='active' ";
tableHTML += "href='/screens/switch/switch_mon.html?mode=clients&class=all&mac=\"\"'>Clients</a>";
tableHTML += "</li>";
} else {
if(essid != null && essid != "") {
tableHTML += "<DIV id='displaytitle'><H2 class='sectiontitle'>WLAN > "+essid+"</H2></DIV>";
} else {
tableHTML += "<DIV id='displaytitle'></DIV>";
tableHTML += "<ul id='tablist'>";
tableHTML += "<li>";
tableHTML += "<a id='header1' class='active' ";
tableHTML += "href='/screens/switch/switch_mon.html?mode=clients&class=all&mac=\"\"'>Clients</a>";
tableHTML += "</li>";
}
}
if(essid == null || Station.fromWlan == false) {
tableHTML+="</ul>";
}
tableHTML+= (Station.fromWlan == false) ? "<div id='tabcontentscontainer'>" : "";
if(null != this.essid && "" != this.essid)
tableHTML += ApView.showTabSelection("CL", this.essid);
tableHTML +=  "<DIV id=\"searchcontainer\" class='genericcontainer' >";
tableHTML += "<DIV class='containerheader'><H3 align='left'>Search</H3><A class='searchagain' href='javascript:void(Station.toggleSearch())' style='right:15px'>Hide Search</A></DIV>";
tableHTML += "<form id=\"stationform\">";
tableHTML+="<table id=\"sta-search-table\" cellspacing=\"0\" class='datatable'>";
tableHTML+="<TBODY><TR><TD nowrap class='labelcell'>Authenticated</td>";
tableHTML+="<TD nowrap><select name=\"staclass\">";
tableHTML+="<OPTION value=''>All</OPTION>";
tableHTML+="<OPTION value='Authenticated'>Yes</OPTION>";
tableHTML+="<OPTION value='UnAuthenticated'>No</OPTION>";
tableHTML +="</SELECT></TD><TD nowrap class='labelcell'>MAC Address</TD>";
if("" == mac || mac == '""' )
tableHTML+="<td nowrap><input type=\"text\" name=\"mac\"></TD></TR>";
else
tableHTML+="<td nowrap><input type=\"text\" name=\"mac\" value=\""+JsspCore.sgmlEntityEncode(mac)+"\"></TD></TR>";
tableHTML+="<TR><TD nowrap class='labelcell'>User Name</td>";
tableHTML+="<td nowrap><input type=\"text\" name=\"user\"></TD>";
tableHTML+="<td nowrap class='labelcell'>IP Address</TD>";
tableHTML+="<td nowrap><input type=\"text\" name=\"ipaddress\"></TD></TR>";
tableHTML+="<TR><TD nowrap class='labelcell'>Role</td>";
tableHTML+="<td nowrap><input type=\"text\" name=\"role\"></TD>";
tableHTML+="<TD nowrap class='labelcell'>Auth Type</td>";
tableHTML+="<td nowrap><select name=\"channel\">";
tableHTML+="<OPTION value='All' ";
if("all" == this.clazz)
tableHTML += "selected";
tableHTML += ">All</option>";
tableHTML+="<OPTION value='web' ";
if("cp-users" == this.clazz)
tableHTML += "selected";
tableHTML += ">Captive Portal</option>";
tableHTML+="<OPTION value='dot1x' ";
if("dot1x-users" == this.clazz)
tableHTML += "selected";
tableHTML += ">802.1x</option>";
tableHTML+="<OPTION value='stateful-dot1x' ";
if("stateful-dot1x-users" == this.clazz)
tableHTML += "selected";
tableHTML += ">Stateful 802.1x</option>";
tableHTML+="<OPTION value='vpn' ";
if("vpn-users" == this.clazz)
tableHTML += "selected";
tableHTML += ">VPN</option>";
tableHTML+="<OPTION value='mac' ";
if("mac-users" == this.clazz)
tableHTML += "selected";
tableHTML += ">MAC</option>";
tableHTML+="</select></td></tr>";
tableHTML+="<TR><TD nowrap class='labelcell'>AP Name</td>";
tableHTML+="<td nowrap><input type=\"text\" name=\"loc\"></TD>";
if(!this.essid || this.essid == "") {
tableHTML+="<TD nowrap class='labelcell'>ESSID</td>";
tableHTML+="<td nowrap><input type=\"text\" name=\"essid\"></TD></TR><TR>";
}
tableHTML+="<TD nowrap class='labelcell'>BSSID</td>";
tableHTML+="<td nowrap><input type=\"text\" name=\"bssid\"></TD>";
tableHTML+="<TD id=\"devtype\" nowrap class='labelcell'>Device Type</td>";
tableHTML+="<td id=\"devtypeval\" nowrap><input type=\"text\" name=\"devtype\"></TD></TR>";
tableHTML += "</TBODY></TABLE>";
tableHTML += "<DIV class='formoptions'><TABLE class='datatable'><TR><TD>Number of results per page: ";
tableHTML+="<SELECT name=\".input.page-size\" onChange=\"Station.searchStationPre()\">";
tableHTML+="<OPTION value=\"1\">1";
tableHTML+="<OPTION value=\"5\">5";
tableHTML+="<OPTION value=\"10\" selected>10";
tableHTML+="<OPTION value=\"25\">25";
tableHTML+="<OPTION value=\"50\">50";
tableHTML+="<OPTION value=\"100\">100";
tableHTML+="</SELECT></TD>";
tableHTML+="<TD><INPUT type=\"button\" class=\"button\" onClick=\"Station.searchStationPre()\" name=\"Search\"";
tableHTML+=" value=\"Search\"></TD><TD><INPUT type=\"button\" class=\"button\"";
tableHTML+=" name=\"Reset\" value=\"Reset\" onClick=\"Station.reset()\"></TD></TR></TABLE>";
tableHTML+= "</DIV></form></DIV>";
tableHTML+= "<div id='\stationdisplay\' class='genericcontainer'><DIV class='containerheader' id='searchlink'><H3 align='left'>Search</H3><A class='searchagain' href='javascript:void(Station.toggleSearch())' style='right:15px'>Search</A></DIV></div>";
tableHTML+= "<div id=\'toolbar\' class=\"containerheader\"></div>";
tableHTML += (Station.fromWlan == false) ? "</div>" : "";
var vm = WebUtil.nonConfigShow ('displayArea', true);
vm.innerHTML = tableHTML;
WebUtil.show("devtype", Station.client_version == "all");
WebUtil.show("devtypeval", Station.client_version == "all");
}
this.display = function (row, clazz, mac,essid)
{
if(null != ApamSearch.refresher)
clearTimeout(ApamSearch.refresher);
this.clazz = clazz;
if(null == mac || '' == mac) {
this.mac = "";
mac = "";
}
this.essid = essid;
this.currentQuery="";
if(null != this.essid && "" != this.essid) {
ApView.createSideTree(this.essid);
}
else
ApView.createSideTree("Clients");
this.createPage(row, clazz, mac,essid);
if("all" != clazz || "" != mac)
this.toggleSearch();
this.searchStation(row, true, true);
if(this.essid && "" != this.essid)
this.toggleSearch();
this.addToolbar();
setTimeout( "Station.clearCheckedRadio();", 500 );
}
this.toggleSearch = function()
{
var vm = document.getElementById("searchcontainer");
if(vm.style.display == '') {
vm = document.getElementById("searchlink");
vm.innerHTML = "<H3>Search Results</H3><A href='javascript:void(Station.toggleSearch())' style='right:15px'>Search</A>";
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", false);
this.searchtype="none";
}
else {
vm = document.getElementById("searchlink");
vm.innerHTML = "<H3>Search Results</H3><A href='javascript:void(Station.toggleSearch())' style='right:15px'>Hide Search</A>";
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", true);
this.searchtype="";
}
}
this.parseVerboseAuthData = function(dataNode)
{
WebUtil.nonConfigShow("stationdisplay", false);
WebUtil.nonConfigShow("toolbar", false);
if(null == dataNode) {
return;
}
var v = dataNode.getElementsByTagName("re");
if(v && v.length >= 1)
v = v[0].firstChild.nextSibling;
else
return;
var qstart = this.stationData.length;
var o = this.stationData[this.stationData.length] = new Object();
o.apBssId="";
o.apEssId="";
o.apip=null;
o.loc= "";
o.auth = "";
o.status = "";
if(v != null) {
var s = v.firstChild.nodeValue;
var elems = s.split(",");
var celem = elems[3].split(":");
o.role = (null != celem[1])? celem[1] : " ";
var celem = elems[5].split(" ");
o.age = (null != celem[2])? celem[2] : " ";
var celem = elems[0].split(":");
o.name = (null != celem[1])? celem[1] : " ";
var celem = elems[2].split(" ");
o.mac = (null != celem[2])? celem[2] : " ";
var celem = elems[1].split(":");
o.ip = (null != celem[1])? celem[1] : " ";
if(1 < o.ip.length && ' ' == o.ip.charAt(0))
o.ip = o.ip.substr(1);
}
v = v.nextSibling;
if(v != null && v.firstChild != null && v.firstChild.nodeValue != null) {
var s = v.firstChild.nodeValue;
var elems = s.split(",");
var celem = elems[2].split(":");
o.auth = ("Web" == celem[1])? "Captive Portal" : celem[1];
}
for(var inti = 0; inti < 3; inti++)
v = v.nextSibling;
if(-1 == v.firstChild.nodeValue.indexOf("Mobility"))
v = v.nextSibling;
if(v != null && v.firstChild != null && v.firstChild.nodeValue != null) {
var s = v.firstChild.nodeValue;
if(s.match(new RegExp(/Mobility state: (.*), HA: (.*), Proxy ARP: (.*), Roaming: (.*) Tunnel ID: (.*) L3 Mob: (.*)/))) {
o.status = RegExp.$1;
} else {
var elems = s.split(",");
var srcStr = "Home Agent";
if( elems[0].match(srcStr) != null )
o.status = elems[0].substring( (elems[0].indexOf(srcStr)+srcStr.length+1), elems[0].length);
}
}
if(this.stationData.length > 0) {
this.nCurrentStations = 1;
var xDoc=
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show ap association client-mac "+this.stationData[0].mac);
var mr = ApamSearch.parseCliTable(xDoc);
if(null != mr && null != mr.ts[0] && null != mr.ts[0].rows) {
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if(this.stationData[0].apBssId.length!=0)
this.stationData[0].apBssId+=",";
this.stationData[0].apBssId+=r[1];
if(this.stationData[0].apEssId.length!=0)
this.stationData[0].apEssId+=",";
this.stationData[0].apEssId+=r[7];
this.stationData[0].loc = r[0];
this.stationData[0].phy = r[10];
}
}
}
}
this.parseStationIpData = function(node) {
this.stationData = new Array();
var obj = this.getUserTbl(node);
if(obj.rflag) {
var sd_len = this.stationData.length;
this.stationData[sd_len] = new Object();
this.stationData[sd_len].name = obj.name;
this.stationData[sd_len].mac  = obj.Mac;
this.stationData[sd_len].ip   = obj.Ip;
this.stationData[sd_len].role = obj.role.indexOf("(") > -1 ? JsspCore.trim(obj.role.split("(")[0]): obj.role;
this.stationData[sd_len].auth = obj.auth_method;
this.stationData[sd_len].apEssId = obj.Essid;
this.stationData[sd_len].loc  = obj.Location;
this.stationData[sd_len].phy  = obj.phyType;
this.stationData[sd_len].age  = obj.Age;
this.stationData[sd_len].status = obj.mobility_state;
this.stationData[sd_len].devtype = obj.deviceType;
this.stationData[sd_len].formode = obj.formode;
if(obj.Bssid)
this.stationData[sd_len].apBssId = obj.Bssid;
this.nCurrentStations = this.stationData.length;
}
}
this.parseStationDataII = function(dataNode, bSetCurrentStations) {
WebUtil.nonConfigShow("stationdisplay", false);
WebUtil.nonConfigShow("toolbar", false);
if(null == dataNode) {
return;
}
var qstart = this.stationData.length;
var mr = ApamSearch.parseCliTable(dataNode);
if (null != mr && null != mr.ts[0] && mr.ts[0].rows) {
for (var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if (this.client_version == "ip" && WebUtil.validateIP(r[0], "v4") !== "") {
continue;
}
var s = this.stationData[this.stationData.length] = new Object();
s.mac = r[1];
s.apip = null;
s.role = r[3];
s.ip = r[0];
s.name = r[2];
s.auth = "Web" == r[5] ? "Captive Portal" : r[5];
s.age = r[4];
s.loc = r[7];
s.status = r[8];
s.formode = r[11];
s.devtype = r[12];
if (s.status.indexOf("Wired") == -1) {
var p = r[9].split("/");
if(p && p.length > 3) {
s.apEssId = p[0];
for(var idx=1;idx <=(p.length-3);idx++)
s.apEssId += "/"+p[idx];
s.apBssId = p[p.length-2];
s.phy     = p[p.length-1];
} else {
s.apEssId = (p && p.length)? p[0] : "";
s.apBssId = (p && p.length > 1 && p[1])? p[1] : "";
s.phy = (p && p.length > 2 && p[2])? p[2] : "";
}
} else {
s.apEssId = r[9];
s.apBssId = "";
s.phy = "";
}
}
} else {
var cldata = this.getUserTbl(dataNode);
if(bSetCurrentStations == false) {
bSetCurrentStations = true;
}
if (cldata.Mac != null) {
var s = {
"mac":cldata.Mac,
"apip":"",
"role":cldata.Role,
"ip":cldata.Ip,
"name":cldata.name,
"auth":cldata.auth_method,
"age":cldata.Age,
"loc":cldata.Location,
"status":cldata.mobility_state,
"formode":"",
"devtype":"",
"apEssId":cldata.Essid,
"apBssId":cldata.Bssid,
"phy":cldata.phyType
};
this.stationData.push(s);
}
}
if (bSetCurrentStations) {
if (null != mr && null != mr.rs[0]) {
this.nCurrentStations = parseInt(mr.rs[0].split("/")[1]);
} else if(null == mr.rs[0]) {
this.nCurrentStations = this.stationData.length;
}
}
}
this.backFromDebug = function(r)
{
clearTimeout(this.stationDebug);
this.stationDebug = null;
Station.searchStation(r,true,true);
}
this.stopDebug = function(r,ele)
{
if(ele) {
ele.disabled=true;
}
var m = this.stationData[r].mac;
var mac = JsspCore.trim(m, " ");
var cmd = "no logging level debugging user-debug "+mac;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert("Error disabling debugging for user");
if(ele) {
ele.disabled=false;
}
return;
} else {
if(ele) {
ele.value="Stopped";
}
}
clearTimeout(this.stationDebug);
}
this.startDebug =function(row)
{
if(row == -1) {
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only one row for this action");
return;
}
}
}
}
if(row == -1) {
alert("Please select a client first");
return;
}
var client_ipaddr = this.stationData[row].ip;
var isIpv4 = (WebUtil.validateIP(client_ipaddr, "v4") == "");
if(!isIpv4) {
alert("Please select a valid IPv4 client.");
return;
}
var m = this.stationData[row].mac;
var mac = JsspCore.trim(m, " ");
var ip = this.stationData[row].ip;
clearTimeout(this.refresher);
this.refresher = null;
if(null == this.stationDebug) {
var cmd = "logging level debugging user-debug "+mac;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
if(WebUtil.isError(xDoc)) {
alert("Error enabling debugging for user");
return;
}
}
var xDoc=WebUtil.execXml ("/screens/cmnutil/userDebug.xml?"+mac+","+ip);
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if(!dataNode)
return false;
if (WebUtil.isError (dataNode))
{
alert ("Error getting user debug...:"+WebUtil.isError(dataNode));
return false;
}
var data=WebUtil.nodeToString(dataNode.childNodes[0]);
var lines=data.split('\n');
WebUtil.nonConfigShow('stationsearch',false);
WebUtil.nonConfigShow('toolbar',false);
WebUtil.nonConfigShow('searchlink', false);
var vm = document.getElementById("displaytitle");
vm.innerHTML = "";
var title = "<H2 class='sectiontitle' > <em> "+WebUtil.switchKeyword+" > Client ";
title += ("0.0.0.0" == ip)? mac : ip;
title += " \> </em> Debug</H2>";
vm.innerHTML = ApamSearch.getNavigator(title, "Station.backFromDebug("+row+")");
vm.style.display = '';
var vm=WebUtil.nonConfigShow('stationsearch',false);
var vm=WebUtil.nonConfigShow('stationdisplay',false);
var iHTML = "<table class='datatable'><tr>";
iHTML+="<th>Time</th><th>Event</th><th>Description</th></tr>";
for(n=0;n<lines.length;n++) {
if(lines[n] && lines[n].match(new RegExp(/^(.*) (.*)\[(.*)\]: \<(.*)\> \<(.*)\> \|(.*)\| (.*)/)))
iHTML += "<tr><td nowrap>"+RegExp.$1+"</td><td>"+RegExp.$2+"</td><td>"+RegExp.$7+"</td></tr>";
}
iHTML+="</table><p></p>";
iHTML+="<div><center id='stopDebugCenter'><input type=\"button\" value=\" Stop Debug \" class=\"button\" onClick=\"Station.stopDebug("+row+",this)\">&nbsp;&nbsp;</center></div>";
var vm=WebUtil.nonConfigShow('stationdisplay',true);
vm.innerHTML=iHTML;
this.stationDebug=setTimeout("Station.startDebug("+row+")",5000);
}
this.displayData = function(dataNode)
{
var iHTML = "";
var v=dataNode.nextSibling;
if(v!=null)
{
if(!v.firstChild)
return "";
var s = v.firstChild.nodeValue;
if(!s) return "";
var elems = s.split(",");
iHTML += "<TR>";
for(var inti = 0; inti < elems.length; inti++) {
var celem = elems[inti].split(":");
iHTML += "<TD><H5>"+celem[0]+"</H5></TD>";
iHTML += "<TD>"+celem[1]+"</TD>";
}
iHTML += "</TR>";
}
return iHTML;
}
this.displaySessionTable = function(dataNode)
{
var header_found = false;
var tableHTML = "<table id=\"sessions-table\" class='datatable'><tbody>";
tableHTML+="<tr><th>Source IP</th><th>Source Port</th><th>Destination IP</th><th>Destination Port</th><th>Protocol</th><th>Status</th></tr>";
var mr = ApamSearch.parseCliTable(dataNode);
if(null == mr || mr.rs.length <= 0 || mr.rs[4] == "") {
tableHTML+="<tr><td colspan='5'>No Active Sessions</td></tr>";
}
else {
for(var inti = 0; inti < mr.rs.length; inti++) {
var vals = mr.rs[inti].match(/(.\S+)/g);
if(vals == null || vals.length < 8) {
continue;
} else {
if(!vals[0].match(/(.*)\.(.*)\.(.*)\.(.*)/)) continue;
}
var sip   = WebUtil.trimString(vals[0]);
var dip   = WebUtil.trimString(vals[1]);
var proto = WebUtil.trimString(vals[2]);
var sport = WebUtil.trimString(vals[3]);
var dport = WebUtil.trimString(vals[4]);
var flags = WebUtil.trimString(vals[14]);
var status = " ";
if(flags != null) {
status = "allow";
if(flags.match(/R/)) {
status = "redirect";
} else if(flags.match(/D/)) {
status = "deny";
}
}
tableHTML+="<tr><td>"+sip+"</td>";
tableHTML+="<td>"+sport+"</td>";
tableHTML+="<td>"+dip+"</td>";
tableHTML+="<td>"+dport+"</td>";
tableHTML+="<td>"+ L3Protos.getProto(parseInt(proto))+ "</td>";
tableHTML+="<td>"+ status+ "</td>";
tableHTML +="</tr>";
}
}
tableHTML+="</tbody></table>";
return tableHTML;
}
this.displaySessionTableII = function(dataNode)
{
var tableHTML = "<table id=\"sessions-table\" class='datatable'><tbody>";
tableHTML+="<tr><th>Source IP</th><th>Source Port</th><th>Destination IP</th><th>Destination Port</th><th>Protocol</th><th>Status</th></tr>";
if(dataNode.childNodes.length==1) {
tableHTML+="<tr><td colspan='5'>No Active Sessions</td></tr>";
}
else {
for(n=1;n<dataNode.childNodes.length;n++)
{
tableHTML +="<tr>";
var index=WebUtil.nodeToString(dataNode.childNodes[n]).indexOf(':');
if(index==-1) continue;
var val=WebUtil.nodeToString(dataNode.childNodes[n]).substring(index+1);
var vals=val.split(' ');
var data='';
for(i=0;i<vals.length;i++)
{
if(vals[i].length==0) continue;
if(vals[i].charAt(0)==' ') continue;
data+=vals[i]+" ";
}
vals=data.split(' ');
var status = " ";
if(vals[8]) {
var a = vals[8].length-1;
var lbyte = parseInt(vals[8].substr(a));
a = lbyte << 31;
status = (a)? "Deny" : "Allow";
}
tableHTML+="<td>"+vals[1]+"</td>";
tableHTML+="<td>"+vals[4]+"</td>";
tableHTML+="<td>"+vals[3]+"</td>";
tableHTML+="<td>"+vals[6]+"</td>";
tableHTML+="<td>"+ L3Protos.getProto(parseInt(vals[0]))+ "</td>";
tableHTML+="<td>"+ status+ "</td>";
tableHTML +="</tr>";
}
}
tableHTML+="</tbody></table>";
return tableHTML;
}
this.populateSessions = function()
{
this.sorter.bCheck = false;
var subar = this.sessions.slice(this.start, this.start + this.pageSize);
var s = this.sorter.doItAll(
"sessions-table", "User Sessions", subar,
this.start, this.pageSizes, this.pageSize,
subar.length, this.sessions.length);
var div = document.getElementById("sessioninfo");
div.innerHTML = s;
ApView.show("sessioninfo", true);
return;
}
this.displayTable = function(dataNode, ttype)
{
var bAuth = false;
var tableNode=dataNode;
var tableHTML= "<table class='datatable'><tr>";
if("trail" == ttype) {
tableHTML += "<th>Id</th><th>"+WebUtil.switchKeyword+"</th><th>VLAN</th><th>Location</th><th>Type</th><th>Access Point</th><th>Start Time</th><th>End Time</th>";
tableHTML+="</tr>";
for(k=1;k<tableNode.childNodes.length;k++)
{
tableHTML+="<tr>";
var rowNode=tableNode.childNodes[k];
for(q=0;q<rowNode.childNodes.length;q++)
{
var fs=rowNode.childNodes[q];
if(fs!=null) {
tableHTML+="<td>"+WebUtil.nodeToString(fs)+"</td>";
}
else
tableHTML+="<td>N/A</td>";
}
tableHTML+="</tr>";
}
}
else {
if (this.userTblData==null) return "";
tableHTML += "<th>Client MAC Address</th><th>Device Type</th><th>AP Name</th><th>VLAN</th><th>ESSID</th><th>BSSID</th><th>Radio Type</th><th>Assoc. Time</th>";
tableHTML += "<tr>";
tableHTML += "<td>" + this.userTblData.Mac + "</td>";
tableHTML += "<td>" + this.userTblData.devType + "</td>";
tableHTML += "<td>" + this.userTblData.Location + "</td>";
tableHTML += "<td>" + this.userTblData.curVlan + "</td>";
tableHTML += "<td>" + this.userTblData.Essid + "</td>";
tableHTML += "<td>" + this.userTblData.Bssid + "</td>";
tableHTML += "<td>";
tableHTML += (JsspCore.trim(this.userTblData.phyType) && !this.userTblData.phyType.match(/Wired/)) ? "802.11"+this.userTblData.phyType : this.userTblData.phyType;;
tableHTML += "</td>";
tableHTML += "<td>" + this.userTblData.AssocTime + "</td>";
tableHTML+="</tr>";
bAuth = true;
}
tableHTML+="</table>";
return tableHTML;
}
this.getAuthData = function(v, role, ip)
{
if(null == v )
return "";
var iHTML = "<DIV id='authinfo' class='groupcontainer'>";
iHTML += "<DIV class='groupcontainerheader'><H3>Authentication State</H3></DIV>";
if (this.userTblData==null) {
iHTML += "</DIV>";
return iHTML;
}
iHTML += "<TABLE><TR><TD valign=\"top\">";
iHTML += "<DIV class='genericcontainer' id='authgeneral'>";
iHTML += "<DIV class='containerheader'><H3>General</H3></DIV>";
iHTML += "<TABLE class='datatable'><TBODY>";
iHTML += "<tr><td class='labelcell'>Profile</td><td>" + this.Profile + "</td></tr>";
iHTML += "<tr><td class='labelcell'>Username</td><td>" + this.userTblData.name + "</td></tr>";
v =  v.nextSibling;
if(v != null && v.firstChild != null && v.firstChild.nodeValue != null) {
var s = v.firstChild.nodeValue;
var elems = s.split(",");
iHTML += "<TR><TD class='labelcell'>User Role</TD><TD>";
var t = JsspCore.trim(this.userTblData.role.split("(")[0]);
iHTML += t + "</TD></TR>";
iHTML += "<TR><TD class='labelcell'>Age</TD><TD>";
iHTML += this.fmtAge( this.userTblData.Age ) + "</TD></TR>";
}
var v = v.nextSibling;
v = v.nextSibling;
if(v != null && v.firstChild != null && v.firstChild.nodeValue != null) {
var s = v.firstChild.nodeValue;
iHTML += "<TR><TD class='labelcell'>Authenticated</TD><TD>";
var elems = s.split(",");
var celem = elems[0].split(" ");
var t = (null != celem[1])? celem[1] : " ";
iHTML +=  t + "</TD></TR>";
iHTML += "<TR><TD class='labelcell'>Authentication Status</TD>";
var celem = elems[1].split(":");
var t = (null != celem[1])? celem[1] : " ";
iHTML += "<TD>"+ t +"</TD></TR>";
}
iHTML += "</TBODY></TABLE></DIV></TD>";
iHTML += "<TD valign=\"top\"><DIV id='authidle' class='genericcontainer'>";
iHTML += "<DIV class='containerheader'><H3>Idle Timeout</H3></DIV>";
iHTML += "<TABLE class='datatable'><TBODY>";
var v = v.nextSibling;
if (null != v.firstChild.nodeValue.match("Bandwidth")) {
v = v.nextSibling;
}
var v = v.nextSibling;
if (null != v.firstChild.nodeValue.match("VLAN Derivation")) {
v = v.nextSibling;
}
if(v != null && v.firstChild != null && v.firstChild.nodeValue != null && null != v.firstChild.nodeValue.match("ICMP")) {
var s = v.firstChild.nodeValue;
iHTML += "<TR><TD class='labelcell'>Total Number</TD>";
var elems = s.split(",");
var celem = elems[0].split(":");
var t = (null != celem[1])? celem[1] : " ";
iHTML += "<TD>"+ t +"</TD></TR>";
iHTML += "<TR><TD class='labelcell'>ICMP Requests Sent</TD>";
var celem = elems[1].split(":");
var t = (null != celem[1])? celem[1] : " ";
iHTML += "<TD>"+ t +"</TD></TR>";
iHTML += "<TR><TD class='labelcell'>ICMP Replies Received</TD>";
var celem = elems[2].split(":");
var t = (null != celem[1])? celem[1] : " ";
iHTML += "<TD>"+ t +"</TD></TR>";
}
iHTML += "</TBODY></TABLE></DIV></TD></TR></TABLE></DIV>";
return iHTML;
}
this.getAuthProfile = function(v, role, ip)
{
if(null == v)
return "";
var iHTML = "<DIV id='generalinfo' class='genericcontainer'>";
iHTML += "<DIV class='containerheader'><H3>General</H3></DIV>";
iHTML += "<TABLE class='datatable'><TBODY>";
v =  v.nextSibling;
if(v != null && v.firstChild != null && v.firstChild.nodeValue != null) {
var s = v.firstChild.nodeValue;
var elems = s.split(",");
iHTML += "<TR><TD nowrap class='labelcell'>Name</TD>";
var celem = elems[0].split(":");
var t = (null != celem[1])? celem[1] : " ";
iHTML += "<TD>"+ t +"</TD></TR>";
iHTML += "<TR><TD nowrap class='labelcell'>MAC Address</TD>";
var celem = elems[2].split(" ");
var t = (null != celem[2])? celem[2] : " ";
iHTML += "<TD>" + t +"</TD></TR>";
iHTML += "<TR><TD nowrap class='labelcell'>IP Address</TD>";
var celem = elems[1].split(":");
var t = (null != celem[1])? celem[1] : " ";
iHTML += "<TD>"+ t +"</TD></TR>";
}
iHTML += "</TBODY></TABLE></DIV>";
if(this.bAuthReadPerm) {
iHTML += "<DIV id='authinfo' class='genericcontainer'>";
iHTML += "<DIV class='containerheader'><H3>Authentication Profile</H3></DIV>";
iHTML += "<TABLE class='datatable'><TBODY>";
var v = v.nextSibling;
v = v.nextSibling;
if(v != null && v.firstChild != null && v.firstChild.nodeValue != null) {
var s = v.firstChild.nodeValue;
var elems = s.split(",");
iHTML += "<TR><TD nowrap class='labelcell'>Authentication Method</TD>";
var celem = elems[2].split(":");
var t = (null != celem[1])? celem[1] : " ";
iHTML += "<TD>"+ t +"</TD></TR>";
iHTML += "<TR><TD nowrap class='labelcell'>Authentication Protocol</TD>";
var celem = elems[3].split(":");
var t = (null != celem[1])? celem[1] : " ";
iHTML += "<TD>"+ t +"</TD></TR>";
iHTML += "<TR><TD nowrap class='labelcell'>Authentication Server</TD>";
var celem = elems[4].split(":");
var t = (null != celem[1])? celem[1] : " ";
iHTML += "<TD>"+ t +"</TD></TR>";
}
var v = v.nextSibling;
if(null != v.firstChild.nodeValue.match("Bandwidth")) {
if(v != null && v.firstChild != null && v.firstChild.nodeValue != null) {
iHTML += "<TR><TD nowrap class='labelcell'>Bandwidth</TD>";
var elems =  v.firstChild.nodeValue;
var celem = elems.split("=");
var t = (null != celem[1])? celem[1] : " ";
iHTML += "<TD>"+ t +"</TD></TR>";
v = v.nextSibling;
}
}
if(v != null && v.firstChild != null && v.firstChild.nodeValue != null) {
iHTML += "<TR><TD nowrap class='labelcell'>Role Derivation</TD>";
var elems =  v.firstChild.nodeValue;
if(elems.indexOf("Bandwidth")!=-1)
{
v=v.nextSibling;
elems = v.firstChild.nodeValue;
}
var celem = elems.split(":");
var t = (null != celem[1])? celem[1] : " ";
iHTML += "<TD>"+ t +"</TD></TR>";
}
iHTML += "</TBODY></TABLE></DIV>";
}
return iHTML;
}
this.getAssocData = function(r)
{
if(null == r)
return "";
var t = r[0];
var s = "<DIV id=\"associnfo\" class='groupcontainer'>";
s += "<DIV class = 'groupcontainerheader'><H3>Association State</H3></DIV>";
s += "<DIV id='assoctable' class='genericcontainer'>";
s += this.displayTable(t, "assoc");
s += "</DIV>";
t = (r[1])? r[1] : null;
if(null != t) {
var cvals = t.getElementsByTagName("c");
if(cvals) {
s += "<DIV id='assocstats' class='genericcontainer'>";
s += "<DIV class='containerheader'><H3>Statistics</H3></DIV>";
s += "<TABLE class='datatable' id='assoc-stats'><TBODY><TR><TH>Parameter</TH><TH>Value</TH></TR>";
for(var inti = 0; inti < cvals.length/2; inti += 2) {
s += "<tr><td class='labelcell'>"+ApamSearch.nodeToString(cvals[inti]) +"</td>";
s += "<td>"+ ApamSearch.nodeToString(cvals[inti+1]) +"</td></tr>";
}
s += "</TBODY></TABLE></DIV>";
}
}
s += "</DIV>";
return s;
}
this.getSessionData = function(r)
{
if(null == r)
return "";
var s = "<DIV id=\"sessioninfo\" class='groupcontainer'>";
s += "<DIV class='groupcontainerheader'><H3>User Firewall State</H3></DIV>";
s += "<DIV class='genericcontainer' id='firewalltable'>";
s += this.displaySessionTable(r);
s += "</DIV></DIV>";
return s;
}
this.getMobilData = function(r, mac)
{
if(null == r)
return "";
var bState = false;
var t = r.getElementsByTagName("t");
var d =  r.getElementsByTagName("data");
var s = "<DIV id=\"mobinfo\" class='groupcontainer'>";
s += "<DIV class='groupcontainerheader'><H3>Mobility State</H3></DIV>";
if(d[0]) {
bState = true;
s += "<DIV id='generalinfo' class='genericcontainer'>";
s += "<DIV class='containerheader'><H3>General</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
var rstate = WebUtil.nodeToString(d[0]);
s += "<TR><TD class='labelcell'>Roaming State</TD><TD>" + rstate + "</TD></TR>";
if(d[1] && "" != WebUtil.nodeToString(d[1])) {
var rstate = WebUtil.nodeToString(d[1]);
var url = ArciHelper.buildFullUrl(rstate,"/screens/switch/switch_mon.html?mode=clients&class=all&mac="+mac);
s += "<TR><TD class='labelcell'>Current "+WebUtil.switchKeyword+" IP Address</TD><TD><a href='"+url;
s += "'>" + rstate + "</a></TD></TR>";
}
if(t && t.length > 0) {
var cols = t[1].getElementsByTagName("c");
if(cols.length > 0) {
if(null != rstate.match("Visitor")) {
var rstate = WebUtil.nodeToString(cols[0]);
var url = ArciHelper.buildFullUrl(rstate,"/screens/switch/switch_mon.html?mode=clients&class=all&mac="+mac);
s += "<TR><TD class='labelcell'>Home Agent IP Address</TD><TD><a href='"+url;
s += "'>" + rstate + "</a></TD></TR>";
}
s += "<TR><TD class='labelcell'> DHCP State </TD><TD>" + WebUtil.nodeToString(cols[3]) + "</TD></TR>";
}
}
s += "</TBODY></TABLE></DIV>";
}
if(t && t.length > 2) {
bState = true;
s += "<DIV id='trailinfo' class='genericcontainer'>";
s += "<DIV class='containerheader'><H3>Mobility Trail</H3></DIV>";
var tname = t[2].getAttribute("tn");
var trail= t[2];
if("Trail" != tname) {
trail= null;
if(t.length == 4)
trail= t[3];
}
if(trail)
s += this.displayTable(trail, "trail");
s += "</DIV>";
}
if(!bState) {
s += "No Mobility State Found";
}
s += "</DIV>";
return s;
}
this.getMobilProfile = function(r)
{
if(null == r)
return "";
var s = "";
var t = r.getElementsByTagName("t");
if(t && t.length > 1) {
var cols = t[1].getElementsByTagName("c");
if(cols.length > 0) {
s = "<DIV id='mobinfo' class='genericcontainer'>";
s += "<DIV class='containerheader'><H3>Mobility Profile</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR><TD class='labelcell'> Home Agent </TD><TD>" + WebUtil.nodeToString(cols[0]) + "</TD></TR>";
s += "<TR><TD class='labelcell'> Home Network </TD><TD>" + WebUtil.nodeToString(cols[1]) + "</TD></TR>";
s += "<TR><TD class='labelcell'> Home VLAN </TD><TD>" + WebUtil.nodeToString(cols[2]) + "</TD></TR>";
}
s += "</TBODY></TABLE></DIV>";
}
return s;
}
this.displayStationDetails = function(infotype)
{
var row = -1;
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only one row for this action");
return;
}
}
}
if(row == -1) {
alert("Please select a client first");
return;
}
var mac = this.stationData[row].mac;
var ip = this.stationData[row].ip;
var formode = this.stationData[row].formode;
var loc = this.stationData[row].loc;
var isIpv4 = (WebUtil.validateIP(ip, "v4") == "");
if(!isIpv4) {
alert("Please select a valid IPv4 client.");
return;
}
var b = document.getElementsByName(infotype);
if(b[0]) b[0].value = "Please Wait...";
clearTimeout(this.refresher);
this.refresher = null;
var command=(ip.length==0 || null != ip.match("0.0.0.0"))?mac:mac+','+ip;
command = (formode == "bridge") ? mac + ",," + loc : "," + ip;
var xDoc = WebUtil.execXml ("/screens/cmnutil/userRecord.xml?" + command);
var result = null;
var dataNode = null;
var rn = xDoc.getElementsByTagName("re");
if( !rn && rn.length <= 0 ) {
alert( "Error obtaining information for this user" );
if(b[0]) b[0].value = infotype;
return;
}
dataNode = WebUtil.getResult( xDoc );
var dNode = dataNode.getElementsByTagName('data');
var profileString = "";
var locString     = "";
for( var i=0; i< dNode.length; i++ ) {
if( dNode[i].hasChildNodes() ) {
var node = dNode[i].childNodes[0].nodeValue;
if( node.toLowerCase().match("profiles") != null )
profileString = node;
if( node.toLowerCase().match("role assigned") != null )
locString = node;
}
}
if( profileString != "" )  {
this.Profile = this.getProfile( profileString );
this.userTblData = this.getUserTbl( dataNode );
this.userTblData.devType = this.stationData[row].devtype;
}
if(xDoc.childNodes.length==1)
result=xDoc.childNodes[0];
else
result=xDoc.childNodes[1];
WebUtil.nonConfigShow("searchcontainer", false);
var vm = WebUtil.nonConfigShow("stationdisplay", false);
vm.innerHTML = "";
WebUtil.nonConfigShow("toolbar", false);
var vm = WebUtil.nonConfigShow("displaytitle", false);
var title = "<H2 class='sectiontitle'\> <em> "+WebUtil.switchKeyword+" > Client ";
title += (null == this.stationData[row].user)? " " :  this.stationData[row].user + ", ";
title += ("0.0.0.0" == ip)? mac : ip;
title += " \> </em> "+infotype+"</H2>";
vm.innerHTML = ApamSearch.getNavigator(title,"Station.searchStation("+row+", true,true)");
var s = "";
switch(infotype) {
case "Status":
s += this.displayStatus(result, this.stationData[row].role,this.stationData[row].ip,this.stationData[row].mac, this.stationData[row].status );
break;
case "Profile":
s += this.displayProfile(result, this.stationData[row].role,this.stationData[row].ip);
break;
default:
break;
}
vm = document.getElementById("stationdisplay");
vm.innerHTML = s;
var b = document.getElementsByName(infotype);
if(b[0]) b[0].value = infotype;
WebUtil.nonConfigShow("displaytitle", true);
WebUtil.nonConfigShow("stationdisplay", true);
this.fmtDisplay( this.stationData[row].status );
}
this.fmtDisplay = function( roamStatus ) {
if( roamStatus.toLowerCase().match( "visitor" ) != null ) {
WebUtil.nonConfigShow("authidle", false);
WebUtil.nonConfigShow("mobtrail", false);
WebUtil.nonConfigShow("sessioninfo", false);
document.getElementsByName('session')[0].disabled = true;
} else if( roamStatus.toLowerCase().match( "away" ) != null )
WebUtil.nonConfigShow("assocstats", false);
}
this.getProfile = function( nodeStr ) {
var retProfile = '';
var keyword = new Array();
keyword['aaa'] = 'AAA';
keyword['dot1x'] = 'dot1x';
keyword['cp'] = 'cp';
keyword['vpn'] = 'vpn';
keyword['defRole'] = 'def role';
nodeStrArray = nodeStr.split( ',' );
var fIndex = 0;
for( var index = 0; index < nodeStrArray.length; index++ ) {
var tIndex = nodeStrArray[index].length;
if( nodeStrArray[index].match( keyword['aaa'] ) != null ) {
fIndex = nodeStrArray[index].indexOf( keyword['aaa'] ) + keyword['aaa'].length + 1;
break;
} else if( nodeStrArray[index].toLowerCase().match( keyword['dot1x'] ) != null ) {
fIndex = keyword['dot1x'].length + 1;
break;
} else if( nodeStrArray[index].toLowerCase().match( keyword['cp'] ) != null ) {
fIndex = keyword['cp'].length + 1;
break;
} else if( nodeStrArray[index].toLowerCase().match( keyword['vpn'] ) != null ) {
fIndex = keyword['vpn'].length + 1;
break;
} else if( nodeStrArray[index].toLowerCase().match( keyword['defRole'] ) != null ) {
fIndex = keyword['defRole'].length + 1;
break;
}
}
retProfile = nodeStrArray[index].substring( fIndex, tIndex );
return retProfile;
}
this.getUserTbl = function( dataNode ) {
var clientObj = new Object();
clientObj.rflag = false;
var node = dataNode.getElementsByTagName('data');
var eblRegExp = new RegExp("^Essid: (.*), Bssid: (.*) AP name/group: (.*) Phy-type: (.*) Forward Mode: (.*)");
var miRegExp  = new RegExp("^Name: (.*), IP: (.*), MAC: (.*), Age:(.*)");
var deviceTypeRegExp = new RegExp("^Overall device-id info - Index: (.*), Device: (.*)");
var roleAclRegExp = new RegExp("^Role: (.*), ACL: (.*)");
var vRegExp   = new RegExp("^Vlan default: (.*), Assigned: (.*), Current: (.*) vlan-how: (.*)");
for( var i=1; i< node.length; i++ ) {
if( node[i].hasChildNodes() ) {
var nodeStr = node[i].childNodes[0].nodeValue;
if( nodeStr.match(eblRegExp) != null ) {
clientObj.Essid = RegExp.$1;
clientObj.Bssid = RegExp.$2;
var apNameGroup = RegExp.$3.split('/');
clientObj.Location = apNameGroup[0];
clientObj.phyType = RegExp.$4;
clientObj.formode = RegExp.$5;
if(clientObj.rflag == false)
clientObj.rflag = true;
} else if( nodeStr.match(miRegExp) != null ) {
clientObj.name = RegExp.$1;
clientObj.Ip   = RegExp.$2;
clientObj.Mac  = RegExp.$3;
clientObj.Age  = RegExp.$4;
if(clientObj.rflag == false)
clientObj.rflag = true;
}  else if( nodeStr.match(roleAclRegExp)  != null) {
clientObj.role = RegExp.$1;
if(clientObj.rflag == false)
clientObj.rflag = true;
} else if( nodeStr.match("Born") != null ) {
var tStr = nodeStr;
} else if( nodeStr.match(vRegExp) != null ) {
clientObj.defVlan = RegExp.$1;
clientObj.curVlan = RegExp.$3;
if(clientObj.rflag == false)
clientObj.rflag = true;
} else if(nodeStr.match(new RegExp(/Authentication: (.*), status: (.*), method: (.*), protocol: (.*), server:(.*)/))) {
clientObj.auth_method = RegExp.$3;
if(clientObj.rflag == false)
clientObj.rflag = true;
} else if(nodeStr.match(new RegExp(/Mobility state: (.*), HA: (.*), Proxy ARP: (.*), Roaming: (.*) Tunnel ID: (.*) L3 Mob: (.*)/))) {
clientObj.mobility_state = RegExp.$1;
if(clientObj.rflag == false)
clientObj.rflag = true;
} else if (nodeStr.match(deviceTypeRegExp) != null) {
clientObj.deviceType = RegExp.$2;
}
}
}
if(tStr) {
var tiFIndex = tStr.indexOf( '(' ) + 1;
var tIndex = tStr.lastIndexOf( ')' );
clientObj.AssocTime = WebUtil.trimString( tStr.substring( tiFIndex, tIndex ) );
}
return clientObj;
}
this.fmtAge = function( ageStr ) {
var retAgeStr = '';
var ageStrArray = JsspCore.trim( ageStr ).split( ':' );
retAgeStr = parseInt( ageStrArray[0] ) + " days " + ageStrArray[1] + ":" + ageStrArray[2] + ":00";
return retAgeStr;
}
this.displayStatus = function(result, role, ip, mac, roamStatus)
{
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml + "?show ip mobile host " + mac );
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
else {
alert( "Error retrieving mobility information." );
return;
}
var isMobEnable = null;
if( dataNode.childNodes[0].childNodes[0].nodeValue.match( " WARNING " ) != null )
isMobEnable = false;
else
isMobEnable = true;
var mobData = this.constructMobData( isMobEnable, dataNode, ip, mac );
var rn = result.getElementsByTagName("re");
var sess = result.getElementsByTagName("sessions");
var s = "";
if(rn.length != 0) {
if(this.bStmReadPerm && rn[1])
s += this.getAssocData(rn[1].getElementsByTagName("t"));
if(this.bAuthReadPerm && rn[0])
s += this.getAuthData(rn[0].firstChild, role, ip);
s += this.displayMobHost( mobData );
s += this.displayMobTrail( mobData, ip );
}
if(sess && sess.length != 0) {
s += this.getSessionData(sess[0]);
}
var iHTML="<DIV class='genericcontainer' id='viewselect'><TABLE><TBODY><TR><TD>";
iHTML += this.getViewSelect((sess.length != 0)? true : false);
iHTML += "</TD></TR></TBODY></TABLE></DIV>";
iHTML += s;
return iHTML;
}
this.displayMobHost = function( mobData ) {
var mHost = mobData['hostInfo'];
var tableHTML = "";
tableHTML += "<div id='mobinfo' class='groupcontainer'>";
tableHTML += "  <div class='groupcontainerheader'><h3>Mobility State</h3></div>";
tableHTML += "  <div id='mobhost' class='genericcontainer'>";
tableHTML += "  <br /><h3>Host Information</h3>";
tableHTML += "  <table class='datatable'><tbody>";
tableHTML += "    <th>RoamingStatus</th><th>Home VLAN</th><th>Home Network</th><th>DHCP Status</th>";
for( var i=0; i< mHost.data.length; i++ ) {
tableHTML += "<tr><td>"+mHost.data[i].roamstatus+"</td>";
tableHTML += "<td>"+mHost.data[i].homevlan+"</td>";
tableHTML += "<td>"+mHost.data[i].network+"</td>";
var dhcpStr = "";
if( !mHost.data[i].isUnknown && mHost.data[i].clientname && mHost.data[i].clientipaddr && mHost.data[i].time && mHost.data[i].leasetime && mHost.data[i].dhcpipaddr) {
dhcpStr = mHost.data[i].clientname + " got " + mHost.data[i].clientipaddr + " at ";
dhcpStr += mHost.data[i].time + " for " + mHost.data[i].leasetime + " seconds from " + mHost.data[i].dhcpipaddr;
} else
dhcpStr = "Unknown";
tableHTML += "<td>"+dhcpStr+"</td></tr>";
}
if( mHost.data.length == 0 )
tableHTML += "<tr><td colspan='4'>None found.</td></tr>";
tableHTML += "  </tbody></table>";
tableHTML += " </div>";
return tableHTML;
}
this.displayMobTrail = function( mobData, usrIp ) {
var trailInfo = mobData['trailInfo'];
var tableHTML = "";
var length    = trailInfo.data.length;
tableHTML += "<div id='mobtrail'>";
tableHTML += "<h3>Trail Information</h3>";
tableHTML += "<table class='datatable'><tbody>";
tableHTML += "<th>AP Name</th><th>"+WebUtil.switchKeyword+" IP</th><th>Current VLAN</th><th>Roaming Status</th><th>Start Date</th>";
tableHTML += "<th>ESSID</th><th>BSSID</th><th>Radio Type</th>";
for( var i=0; i<length; i++ ) {
var rowSelected = ( i == (length-1) ) ? "class='row-selected'" : "";
var disp802 = (trailInfo.data[i].phytype != "" && !trailInfo.data[i].phytype.match(/Wired/)) ? "802.11" : "";
tableHTML += "<tr "+rowSelected+"><td>"+ trailInfo.data[i].apname+"</td>";
tableHTML += "<td>"+trailInfo.data[i].switchip+"</td>";
tableHTML += "<td>"+trailInfo.data[i].vlan+"</td>";
tableHTML += "<td>"+trailInfo.data[i].roamStatus+"</td>";
tableHTML += "<td>"+trailInfo.data[i].dhcpLease+"</td>";
tableHTML += "<td>"+trailInfo.data[i].essid+"</td>";
tableHTML += "<td>"+trailInfo.data[i].bssid+"</td>";
tableHTML += "<td>"+disp802+trailInfo.data[i].phytype+"</td></tr>";
}
tableHTML += "</tbody></table>";
tableHTML += "</div>";
tableHTML += "</div>";
tableHTML += "<br />";
return tableHTML;
}
this.constructMobTrailData = function( isMobEnable, userMac ) {
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml + "?show ip mobile trail " + userMac );
var trailNode = null;
var trailIndex = 0;
if( xDoc != null )
trailNode = WebUtil.getResult( xDoc );
else {
alert( "Error retrieving mobility information." );
return;
}
var mobTrail = new Object();
mobTrail.data = new Array();
var mLen = 0, newRecord=false, nodeStr="", trailFlag=false;
var result = trailNode.getElementsByTagName('data');
if(isMobEnable) {
nodeStr = result[0].hasChildNodes() ? result[0].firstChild.nodeValue : "";
} else {
nodeStr = result[1].hasChildNodes() ? result[1].firstChild.nodeValue : "";
}
if(nodeStr.match(new RegExp(/Station location trail list, (.*) location\(s\)/))) {
mobTrail.noLocation = RegExp.$1;
trailFlag = true;
}
if( trailFlag ) {
for( var i=1; i<result.length;i++ ) {
var res = result[i].hasChildNodes() ? result[i].firstChild.nodeValue : "";
if(res.match(new RegExp(/(.*) on switch (.*) Station (.*)/)) && !newRecord) {
newRecord = true;
mLen      = mobTrail.data.length;
mobTrail.data[mLen] = new Object();
mobTrail.data[mLen].apname = RegExp.$1;
mobTrail.data[mLen].switchip = RegExp.$2;
mobTrail.data[mLen].stationip = RegExp.$3;
mobTrail.data[mLen].roamStatus = "";
} else if(res.match(new RegExp(/Station IP (.*) on switch (.*)/))) {
newRecord = true;
mLen      = mobTrail.data.length;
mobTrail.data[mLen] = new Object();
mobTrail.data[mLen].apname = "";
mobTrail.data[mLen].switchip = RegExp.$2;
mobTrail.data[mLen].stationip = RegExp.$1;
mobTrail.data[mLen].roamStatus = "";
}
if(mobTrail.data[mLen]){
if(res.match(new RegExp(/Roaming Status: (.*), started (.*)/)) && newRecord) {
mobTrail.data[mLen].roamStatus = RegExp.$1;
mobTrail.data[mLen].dhcpLease  = RegExp.$2;
} else if(res.match(new RegExp(/Mobility Event: (.*)/))) {
mobTrail.data[mLen].roamStatus = RegExp.$1;
mobTrail.data[mLen].dhcpLease  = "";
}
if(res.match(new RegExp(/Local VLAN (.*), (.*)\/(.*)\/(.*)/)) && newRecord) {
mobTrail.data[mLen].vlan = RegExp.$1;
mobTrail.data[mLen].essid = RegExp.$2;
mobTrail.data[mLen].bssid = RegExp.$3;
mobTrail.data[mLen].phytype = RegExp.$4;
newRecord = false;
} else if(res.match(new RegExp(/Triggered by:/))) {
mobTrail.data[mLen].vlan = "";
mobTrail.data[mLen].essid = "";
mobTrail.data[mLen].bssid = "";
mobTrail.data[mLen].phytype = "";
newRecord = false;
}
}
}
}
return mobTrail;
}
this.constructMobData = function( isMobEnable, dataNode, userIp, userMac ) {
var nodeIndex = 0;
var hostInfo = new Object();
hostInfo.data = new Array();
var dLen;
var mobHostArray = new Array();
mobHostArray['MAC']         = new Array();
mobHostArray['IP']          = new Array();
mobHostArray['roamStatus']  = new Array();
mobHostArray['serviceTime'] = new Array();
mobHostArray['homeVlan']    = new Array();
mobHostArray['homeNetwork'] = new Array();
mobHostArray['dhcpLease']   = new Array();
mobHostArray['usrId']   = new Array();
mobHostArray['usrSwitchIp']   = new Array();
mobHostArray['usrRoamStatus']   = new Array();
mobHostArray['usrStartDate']   = new Array();
mobHostArray['currentVlan']   = new Array();
mobHostArray['Essid']   = new Array();
mobHostArray['Bssid']   = new Array();
mobHostArray['Phy']   = new Array();
var mlRegExp = new RegExp("^Mobile Host List, (.*)[\ ]*Data Ready host-entries[\ ]*(.*)$");
var miRegExp = new RegExp("([0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}) (.*)");
var rvRegExp = new RegExp("Roaming Status: (.*), Service time (.*)$");
var prRegExp = new RegExp("Proxy State: (.*)$");
var nwRegExp = new RegExp("Home VLAN (.*) on network (.*)$");
var dhlRegExp = new RegExp("DHCP lease for (.*) at (.*) for (.*) secs from (.*)$");
var dhuRegExp = new RegExp("DHCP lease unknown$");
for( nodeIndex = 0; nodeIndex < dataNode.childNodes.length; nodeIndex++ ) {
var nStr = dataNode.childNodes[nodeIndex].childNodes[0].nodeValue;
if( nStr.match(mlRegExp) != null ) {
var noHost = RegExp.$1.split(" ");
hostInfo.noHost = noHost[0];
hostInfo.noEntries = RegExp.$2;
} else if(nStr.match(miRegExp) != null ) {
dLen = hostInfo.data.length;
hostInfo.data[dLen] = new Object();
hostInfo.data[dLen].clientmacaddr = RegExp.$1;
hostInfo.data[dLen].clientipaddr  = RegExp.$2;
hostInfo.data[dLen].roamstatus  = "";
hostInfo.data[dLen].servicetime = "";
hostInfo.data[dLen].proxystate  = "";
hostInfo.data[dLen].homevlan    = "";
hostInfo.data[dLen].network     = "";
hostInfo.data[dLen].clientname  = "";
hostInfo.data[dLen].time        = "";
hostInfo.data[dLen].leasetime   = "";
hostInfo.data[dLen].dhcpipaddr  = "";
} else if(nStr.match(rvRegExp) != null ) {
hostInfo.data[dLen].roamstatus = RegExp.$1;
hostInfo.data[dLen].servicetime = RegExp.$2;
} else if(nStr.match(prRegExp) != null ) {
hostInfo.data[dLen].proxystate = RegExp.$1;
} else if(nStr.match(nwRegExp) != null ) {
hostInfo.data[dLen].homevlan = RegExp.$1;
hostInfo.data[dLen].network  = RegExp.$2;
} else if(nStr.match(dhlRegExp) != null ) {
hostInfo.data[dLen].clientname = RegExp.$1;
hostInfo.data[dLen].time       = RegExp.$2;
hostInfo.data[dLen].leasetime  = RegExp.$3;
hostInfo.data[dLen].dhcpipaddr = RegExp.$4;
} else if(nStr.match(dhuRegExp) != null )
hostInfo.data[dLen].isUnknown = true;
}
mobHostArray['hostInfo'] = hostInfo;
mobHostArray['trailInfo'] = this.constructMobTrailData(isMobEnable, userMac);
return mobHostArray;
}
this.displayProfile = function(result, role, ip)
{
var iHTML = "";
var rn = result.getElementsByTagName("re");
if(rn.length != 0) {
iHTML += this.getAuthProfile(rn[0].firstChild, role, ip);
if((this.bMobReadPerm = ApView.checkPermissions("mobility", "r"))) {
iHTML += this.getMobilProfile(rn[2]);
}
}
return iHTML;
}
this.getViewSelect = function(bSession)
{
this.bStmReadPerm = ApView.checkPermissions("stm", "r");
this.bMobReadPerm = ApView.checkPermissions("mobility", "r");
var s = "<CENTER><TABLE><TBODY>";
s += "<TR>";
if(this.bStmReadPerm) {
s += "<TD><INPUT type=\"checkbox\" class=\"radiocheckbox\" name='assoc' onClick = 'Station.toggleAssocDisplay()'";
s += " size='5' checked> Association State";
s += "</TD>";
}
if(this.bAuthReadPerm) {
s += "<TD><INPUT type=\"checkbox\" class=\"radiocheckbox\" name='auth' onClick = 'Station.toggleAuthDisplay()'";
s += " size='5' checked> Authentication State";
s += "</TD>";
}
if(this.bMobReadPerm) {
s += "<TD><INPUT type=\"checkbox\" class=\"radiocheckbox\" name='mob' onClick = 'Station.toggleMobDisplay()'";
s += " size='5' checked> Mobility State";
s += "</TD>";
}
if(bSession) {
s += "<TD><INPUT type=\"checkbox\" class=\"radiocheckbox\" name='session' onClick = 'Station.toggleSessionDisplay()'";
s += " size='5' checked> Firewall State";
s += "</TD>";
}
s += "</TR></TBODY></TABLE></CENTER>";
return s;
}
this.toggleAuthDisplay = function()
{
var vm = document.getElementById("authinfo");
if(vm.style.display == '')
WebUtil.nonConfigShow("authinfo", false);
else
WebUtil.nonConfigShow("authinfo", true);
}
this.toggleAssocDisplay = function()
{
var vm = document.getElementById("associnfo");
if(vm.style.display == '')
WebUtil.nonConfigShow("associnfo", false);
else
WebUtil.nonConfigShow("associnfo", true);
}
this.toggleMobDisplay = function()
{
var vm = document.getElementById("mobinfo");
if(null == vm)
return;
if(vm.style.display == '')
WebUtil.nonConfigShow("mobinfo", false);
else
WebUtil.nonConfigShow("mobinfo", true);
}
this.toggleSessionDisplay = function()
{
var vm = document.getElementById("sessioninfo");
if(vm) {
if(vm.style.display == '')
WebUtil.nonConfigShow("sessioninfo", false);
else
WebUtil.nonConfigShow("sessioninfo", true);
}
}
this.validateLocation = function(location)
{
var lpart = location.split(".");
if(null == lpart)
return false;
if(lpart.length > 3)
return false;
for(var inti = 0; inti < lpart.length; inti++) {
if(!isFinite(parseInt(lpart[inti])))
return false;
}
return true;
}
this.validateMac = function(mac)
{
var mpart = mac.split(":");
if(null == mpart)
return false;
if(mpart.length != 6)
return false;
for(var inti = 0; inti < mpart.length; inti++) {
if(mpart[inti].length > 2)
return false;
for(var intj = 0; intj < mpart[inti].length; intj++) {
var c = mpart[inti].substr(intj,1);
if(!isFinite(parseInt(c)) && (c < 'a' || c > 'f') ) {
return false;
}
if(isFinite(parseInt(c)) && (parseInt(c) < 0 || parseInt(c) > 9)) {
return false;
}
}
}
return true;
}
this.doLocationFilter = function(location, n)
{
var lpart = location.split(".");
if(null == lpart)
return;
for(var inti = 0; null != lpart[inti]; inti++) {
if("0" == lpart[inti])
continue;
if(null != this.stationData[n]) {
var sloc = this.stationData[n].loc.split(".");
if(null != sloc[inti] && sloc[inti] != lpart[inti]) {
this.stationData[n]=null;
}
}
}
}
this.searchStationPre = function()
{
this.stationData = "";
var vm = document.getElementById("stationdisplay");
vm.innerHTML = "<DIV class='containerheader' id='searchlink'><H3 align='left'>Search</H3><A class='searchagain' href='javascript:void(Station.toggleSearch())' style='right:15px'>Search</A></DIV>";
vm.style.display = 'none';
this.start = 0;
this.pageSize = parseInt(document.getElementsByName(".input.page-size")[0].value);
if (this.start < 0 || !isFinite(this.start)) this.start = 0;
if (this.pageSize < 0 ||!isFinite(this.pageSize)) this.pageSize = 10;
this.searchStart = 0;
this.searchStation(-1, true, true);
}
this.searchFilteredList = function(mac, ipaddr, clas, ssid, user, bssid, ipaddr, location, channel, role, criteria)
{
for(var n=0;n<this.stationData.length;n++) {
if(criteria != "role" && clas=='Authenticated') {
if((this.stationData[n].role==undefined)||
(this.stationData[n].role.indexOf('logon')!=-1)||
(this.stationData[n].role=='undefined')) {
this.stationData[n]=null;
continue;
}
}
else {
if(criteria != "role" && clas=='UnAuthenticated') {
if((this.stationData[n].role!=undefined)&&
(this.stationData[n].role.indexOf('logon')==-1)&&
(this.stationData[n].role!='undefined')) {
this.stationData[n]=null;
continue;
}
}
}
if(mac.length!=0) {
if((this.stationData[n]!=null) &&(null == this.stationData[n].mac.toLowerCase().match(mac.toLowerCase()))) {
this.stationData[n]=null;
continue;
}
}
if(user.length!=0) {
if((this.stationData[n]!=null) &&(null == this.stationData[n].name.match(user))) {
this.stationData[n]=null;
continue;
}
}
if(ipaddr.length!=0) {
if((this.stationData[n]!=null) && (null == this.stationData[n].ip.match(ipaddr))) {
this.stationData[n]=null;
continue;
}
}
if(ssid.length!=0) {
if((this.stationData[n]!=null) &&(null == this.stationData[n].apEssId.match(ssid))) {
this.stationData[n]=null;
continue;
}
}
if(bssid.length!=0) {
if((this.stationData[n]!=null) &&(null==this.stationData[n].apBssId.match(bssid))) {
this.stationData[n]=null;
continue;
}
}
if(role.length > 0) {
if((this.stationData[n].role!=undefined)&& (null == this.stationData[n].role.match(role))) {
this.stationData[n]=null;
continue;
}
}
if(criteria != "authentication-method" && channel.length!=0 && channel!="All") {
if((this.stationData[n]!=null)) {
if(channel == "web" && (null == this.stationData[n].auth.match("Web"))) {
this.stationData[n]=null;
continue;
}
else if(channel == "vpn" && (null == this.stationData[n].auth.match("VPN"))) {
this.stationData[n]=null;
continue;
}
else if(channel == "mac" && (null == this.stationData[n].auth.match("MAC"))) {
this.stationData[n]=null;
continue;
}
else if(channel == "stateful-dot1x" && (null == this.stationData[n].auth.match("Stateful"))) {
this.stationData[n]=null;
continue;
}
else if(channel == "dot1x" && this.stationData[n].auth != "802.1x") {
this.stationData[n]=null;
continue;
}
}
}
if(criteria != "location" && location.length!=0)
this.doLocationFilter(location, n);
}
var subar = this.stationData;
this.stationData = new Array();
for(intj = 0; intj < subar.length; intj++) {
if(null != subar[intj])
this.stationData[this.stationData.length] = subar[intj];
}
}
this.searchByMac = function(mac, ipaddr, clas, ssid, user, bssid, ipaddr, location, channel, role)
{
if(ipaddr.length > 0) {
var criteria = "ip";
var cval = ipaddr;
}
else {
var criteria = "mac";
var cval = mac;
}
var xDoc= WebUtil.execXml ("/screens/cmnutil/allUserRecords.xml?0,99,"+criteria+","+cval);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting user information...");
}
this.stationData = new Array();
var rn = xDoc.getElementsByTagName("re");
if(rn && rn.length >= 1) {
var tn = rn[0].getElementsByTagName("t");
if(tn.length)
this.parseStationDataII(xDoc.getElementsByTagName("res")[0], true);
else
this.parseVerboseAuthData(xDoc);
this.searchFilteredList(mac, ipaddr, clas, ssid, user, bssid, ipaddr, location, channel, role, criteria);
}
this.nCurrentStations = this.stationData.length;
}
this.searchByUserName = function(mac, ipaddr, clas, ssid, user, bssid, ipaddr, location, channel, role)
{
this.stationData = new Array();
if(this.client_version != "all") {
var cmd = this.createUserCmd(this.client_version);
cmd += " name \""+user+"\"";
var xDoc = WebUtil.executeCommand(cmd);
var result=null;
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting user information...");
}
this.parseStationDataII(xDoc, true);
} else {
var cmd1 = this.createUserCmd("ip") + " name \""+user+"\"";
var cmd2 = this.createUserCmd("ipv6") + " name \""+user+"\"";
var xDoc = WebUtil.executeCommand(cmd1);
var error = "";
if(xDoc && (error = WebUtil.isError(WebUtil.getResult(xDoc)))) {
alert(error);
}
this.parseStationDataII(xDoc, true);
}
this.searchFilteredList(mac, ipaddr, clas, ssid, user, bssid, ipaddr, location, channel, role, "name");
this.nCurrentStations = this.stationData.length;
}
this.searchStation = function(row, bQuery, bReset)
{
var macRegExp = new RegExp("^[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}$");
var criteria = "";
var cval = "";
WebUtil.nonConfigShow("stationdisplay", false);
var bSearch = false, bUseUserTable = false;
if(document.getElementsByName('staclass')[0]==null)
return;
var clas=document.getElementsByName('staclass')[0].value;
var mac=document.getElementsByName('mac')[0].value;
var user=document.getElementsByName('user')[0].value;
var bssid=document.getElementsByName('bssid')[0].value;
if(this.essid && this.essid != "")
var ssid = this.essid;
else
var ssid=document.getElementsByName('essid')[0].value;
var ipaddr=document.getElementsByName('ipaddress')[0].value;
var role = document.getElementsByName('role')[0].value;
var location=document.getElementsByName('loc')[0].value;
var channel=document.getElementsByName('channel')[0].value;
var devtype = Station.client_version == "all" ? document.getElementsByName('devtype')[0].value : "";
if(ipaddr.length > 0) {
var flag = "";
if((flag = WebUtil.validateIP(ipaddr, "all")) != "") {
alert(flag);
return;
}
}
if(mac.length > 0) {
if(!mac.match(macRegExp)) {
alert("Enter a valid MAC address");
return;
}
}
var b = document.getElementsByName("Search")[0];
if(b)
b.value = "Please wait ...";
if(bReset) {
this.searchStart = 1;
this.delst = 0;
}
if(user.length > 0) {
this.searchByUserName(mac, ipaddr, clas, ssid, user, bssid, ipaddr, location, channel, role);
bQuery = false;
bSearch = true;
}
else if(ipaddr.length > 0) {
criteria = "ip";
cval = ipaddr;
bSearch = false;
}
else if(mac.length > 0) {
criteria = "mac";
cval = mac;
bSearch = false;
}
else if(channel != "All") {
criteria = "authentication-method";
cval = channel;
if(bssid.length > 0 || ssid.length > 0 || location.length > 0 || clas != '' || role.length > 0)
bSearch = true;
}
else if(role.length > 0) {
criteria = "role";
cval = role;
if(bssid.length > 0 || ssid.length > 0 || location.length > 0 || clas != '')
bSearch = true;
}
else if(clas != '' && clas=='UnAuthenticated') {
criteria = "role";
cval = "logon";
if(bssid.length > 0 || ssid.length > 0 || location.length > 0)
bSearch = true;
}
else if(clas != '' && clas=='Authenticated') {
var criteria = "";
bSearch = true;
bQuery = true;
var dr = WebUtil.executeCommand("show user-table rows 1 1");
var res = (dr) ? WebUtil.getResult(dr) : null;
if(res != null) {
var r = res.getElementsByTagName("data");
for(var ri=0; ri<r.length; ri++) {
var str = r[ri].firstChild.nodeValue;
if(str.match(new RegExp(/User Entries: (.*)\/(.*)/))) {
this.nCurrentStations = parseInt(RegExp.$1);
break;
}
}
} else {
this.nCurrentStations = 0;
}
}
else if(location.length > 0) {
criteria = "ap-name";
cval = location;
}
else if(devtype.length > 0){
criteria = "devtype";
cval = devtype;
}
else if(ssid.length > 0 && ssid != "") {
criteria = "essid";
cval = ssid;
bUseUserTable = true;
if(bssid.length > 0)
bSearch = true;
}
else if(bssid.length > 0 && bssid != "") {
criteria = "bssid";
cval = bssid;
bUseUserTable = true;
}
if(!bSearch) {
this.stationData = new Array();
var start = this.start;
var cmd="";
if(this.client_version == "all") {
var xDoc = null, dataNode = null, error = "", ip_flag="";
if(criteria == "ip") {
if(WebUtil.validateIP(cval, "v4") == "") {
ip_flag = "ip";
} else if(WebUtil.validateIP(cval, "v6") == "") {
ip_flag = "ipv6";
}
cmd = this.createUserCmd(ip_flag, cval, criteria);
xDoc = WebUtil.executeCommand(cmd);
if(xDoc && (error = WebUtil.isError(WebUtil.getResult(xDoc)))) {
var b=document.getElementsByName("Search")[0];
if(b)  b.value = "Search";
alert(error);
}
this.parseStationIpData(WebUtil.getResult(xDoc));
} else {
var s_start = (criteria == "mac") ? null : start;
var s_pageSize = (criteria == "mac") ? null : this.pageSize;
cmd = this.createUserCmd(Station.client_version, cval, criteria, s_start, s_pageSize);
xDoc = WebUtil.executeCommand(cmd);
if(xDoc && (error = WebUtil.isError(WebUtil.getResult(xDoc)))) {
alert(error);
}
this.parseStationDataII(xDoc, true);
}
} else {
var s_start = (criteria == "ip" || criteria == "mac") ? null : start;
var s_pageSize = (criteria == "ip" || criteria == "mac") ? null : this.pageSize;
cmd = this.createUserCmd(this.client_version, cval, criteria, s_start, s_pageSize);
var xDoc = WebUtil.executeCommand(cmd);
var result=null;
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var b=document.getElementsByName("Search")[0];
if(b)  b.value = "Search";
if(dataNode.textContent!="IP address not found")
{
alert ("Error getting user information...");
}
var tableHTML = "<div id='sectioncontent'>";
tableHTML += pMenuBar.show(this.client_version);
tableHTML += "<table class='datatable zebrastrip'><tr>";
tableHTML += "<th></th><th>User Name</th><th>Device Type</th><th>MAC Address</th><th>Client IP</th>";
if((this.bAuthReadPerm = ApView.checkPermissions("auth", "r")))
tableHTML += "<th>User Role</th><th>Auth Type</th><th>ESSID</th><th>BSSID</th><th>Age</th><th>Roaming Status</th>";
tableHTML += "</tr>";
tableHTML += "<tr><td colspan='11'>No such station found in the system</td></tr>";
tableHTML += "</table></div>";
var vm = WebUtil.nonConfigShow ('stationdisplay', true);
vm.innerHTML =  "<DIV class='containerheader' id='searchlink'><H3 align='left'>Search</H3><A class='searchagain' href='javascript:void(Station.toggleSearch())' style='right:15px'>Search</A></DIV>";
vm.innerHTML += tableHTML;
this.addToolbar();
return false;
}
if(criteria == "ip") {
this.parseStationIpData(dataNode);
} else {
this.parseStationDataII(xDoc, true);
}
}
}
else {
if(bQuery) {
this.stationData = new Array();
var nSeen = 0;
var inti = 0;
do {
var qstart = this.stationData.length;
var start = this.searchStart;
var cmd="";
if(this.client_version == "all") {
var cmd1 = this.createUserCmd("ip", cval, criteria, start, this.pageSize);
var xDoc = WebUtil.executeCommand(cmd1);
var error = "";
if(xDoc && (error = WebUtil.isError(WebUtil.getResult(xDoc)))) {
alert(error);
return;
}
if(this.delst > 0)
this.parseStationDataII(xDoc, false);
else
this.parseStationDataII(xDoc, true);
} else {
cmd = this.createUserCmd(this.client_version, cval, criteria, start, this.pageSize);
var xDoc = WebUtil.executeCommand(cmd);
var result=null;
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting user information...");
}
if(this.delst > 0)
this.parseStationDataII(xDoc, false);
else
this.parseStationDataII(xDoc, true);
}
for(n=qstart;n<this.stationData.length;n++) {
if(criteria != "role" && clas=='Authenticated') {
if((this.stationData[n].role==undefined)||
(this.stationData[n].role.indexOf('logon')!=-1)||
(this.stationData[n].role=='undefined')) {
this.stationData[n]=null	;
this.delst += 1;
continue;
}
}
else {
if(criteria != "role" && clas=='UnAuthenticated') {
if((this.stationData[n].role!=undefined)&&
(this.stationData[n].role.indexOf('logon')==-1)&&
(this.stationData[n].role!='undefined')) {
this.stationData[n]=null;
this.delst += 1;
continue;
}
}
}
if(role.length > 0) {
if((this.stationData[n].role!=undefined)&& (null == this.stationData[n].role.match(role))) {
this.stationData[n]=null;
this.delst += 1;
continue;
}
}
if(ssid.length!=0) {
if((this.stationData[n]!=null) &&(null == this.stationData[n].apEssId.match(ssid))) {
this.stationData[n]=null;
this.delst += 1;
continue;
}
}
if(bssid.length!=0) {
if((this.stationData[n]!=null) &&(null==this.stationData[n].apBssId.match(bssid))) {
this.stationData[n]=null;
this.delst += 1;
continue;
}
}
if(criteria != "location" && location.length!=0)
this.doLocationFilter(location, n);
}
inti++;
var subar = this.stationData;
if(0 == qstart)
this.stationData = new Array();
else
this.stationData = subar.slice(0, qstart);
for(intj = qstart; intj < subar.length; intj++) {
if(null != subar[intj])
this.stationData[this.stationData.length] = subar[intj];
}
if(this.stationData.length + this.delst >= this.nCurrentStations) {
break;
}
this.searchStart = this.pageSize*inti;
} while((this.stationData.length < this.pageSize) && (this.searchStart < this.nCurrentStations));
this.searchStart -= (this.stationData.length - this.pageSize);
}
}
if(0 == this.stationData.length) {
var tableHTML = "<div id='sectioncontent'>";
tableHTML += pMenuBar.show(this.client_version);
tableHTML += "<table class='datatable zebrastrip'><tr>";
tableHTML += "<th></th><th>User Name</th><th>Device Type</th><th>MAC Address</th><th>Client IP</th>";
if((this.bAuthReadPerm = ApView.checkPermissions("auth", "r")))
tableHTML += "<th>User Role</th><th>Auth Type</th><th>ESSID</th><th>BSSID</th><th>Age</th><th>Roaming Status</th>";
tableHTML += "</tr>";
tableHTML += "<tr><td colspan='11'>No such station found in the system</td></tr>";
tableHTML += "</table></div>";
var vm = WebUtil.nonConfigShow ('stationdisplay', true);
vm.innerHTML =  "<DIV class='containerheader' id='searchlink'><H3 align='left'>Search</H3><A class='searchagain' href='javascript:void(Station.toggleSearch())' style='right:15px'>Search</A></DIV>";
vm.innerHTML += tableHTML;
this.addToolbar();
if(b)  b.value = "Search";
if(null != this.refresher)
clearTimeout(this.refresher);
this.refresher=setTimeout("Station.searchStation("+row+",true,true)",30000);
return;
}
if(b)
b.value = "Search";
this.populateStations(row, bSearch);
if(clas != '' ||  location.length > 0 || channel != "All" || user.length > 0 || mac.length > 0 || ipaddr.length > 0 || role.length > 0)
this.toggleSearch();
this.addToolbar();
}
this.populateStations = function(row, bSearch)
{
var vm = WebUtil.nonConfigShow("stationdisplay", false);
vm.innerHTML = "";
vm = WebUtil.nonConfigShow("displaytitle", true);
vm.innerHTML = "<H2 class='sectiontitle'><em> "+WebUtil.switchKeyword+" > </em>Clients</H2>";
WebUtil.nonConfigShow("toolbar", true);
var totalUsers = 0;
this.sorter.bCheck = false;
var subar = this.cloneStationData();
if (subar.length > this.pageSize) {
subar = subar.slice(0, this.pageSize);
}
for (var i = 0; i < subar.length; i++) {
if (subar[i].apEssId) {
subar[i].apEssId = WebUtil.parseESSIDwithSpaces(subar[i].apEssId);
}
}
totalUsers = this.nCurrentStations - this.delst;
var titleBar  = pMenuBar.show(this.client_version);
var tableHTML =  ApamSearch.genResultTable(this.sorter, subar, titleBar, "sta-search-result-table", this.sorter.listener,
this.start, this.pageSizes, this.pageSize,
subar.length, totalUsers);
var vm =document.getElementById("stationdisplay");
var scon = document.getElementById("searchcontainer");
var st= (this.srchtype == '')? "Hide Search" : "Search";
vm.innerHTML =  "<DIV class='containerheader' id='searchlink'><H3 align='left'>Search Results</H3><A class='searchagain' href='javascript:void(Station.toggleSearch())' style='right:15px'>"+st+"</A></DIV>";
vm.innerHTML += tableHTML;
WebUtil.nonConfigShow ('stationdisplay', true);
if(row >= 0) {
var checks = document.getElementsByName("checkb");
if(checks[row]) checks[row].checked = true;
Station.selectRow(checks[row]);
}
if(null != this.refresher)
clearTimeout(this.refresher);
this.refresher=setTimeout("Station.searchStation("+row+",true,true)",30000);
}
this.disabledAllButtons = function( isDisabled ) {
var bInput = document.getElementsByTagName("input");
for( var i=0; i<bInput.length; i++ ) {
if( bInput[i].type.match("button") != null ) {
var bVm = document.getElementsByName(bInput[i].name)[0];
bVm.disabled = isDisabled;
}
}
}
this.clearCheckedRadio = function() {
var rInput = document.getElementsByName("checkb");
for( var i=0; i<rInput.length; i++ ) {
rInput[i].checked = false;
}
}
this.addToolbar = function()
{
var isEnabled = (this.client_version == "ipv6") ? " disabled " : "";
var s = "<CENTER><TABLE><TBODY>";
s += "<TR><TD>";
s += "<INPUT type=\"button\" name='Status' value=\"Status\" class=\"button\" onClick = 'Station.displayStationDetails(\"Status\")' "+isEnabled+">";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='Profile' value=\"Profile\" class=\"button\" onClick = 'Station.displayStationDetails(\"Profile\")' "+isEnabled+">";
s += "</TD><TD>";
if(ApView.amuser) {
s += "<INPUT type=\"button\" name='Activity' value=\"Client Activity\" class=\"button\" onClick = 'Station.displayActivity()' "+isEnabled+">";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='Pcap' value=\"Packet Capture\" class=\"button\" onClick = 'Station.pcap()' "+isEnabled+">";
s += "</TD><TD>";
}
if(!ApView.bReadOnly) {
s += "<INPUT type=\"button\" name='Debug' value=\"Debug\" class=\"button\" onClick = 'Station.startDebug(-1)' "+isEnabled+">";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='Disconnect' value=\"Disconnect\" class=\"button\" onClick = 'Station.deauthenticateUser()'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='Blacklist' value=\"Blacklist\" class=\"button\" onClick = 'Station.blacklistUser()'>";
s += "</TD><TD>";
}
s += "<INPUT type=\"button\" name='Ping' value=\"Ping\" class=\"button\" onClick = 'Station.pingUser()' "+isEnabled+">";
s += "</TD>";
s += "<TD> <INPUT type=\"button\" name='clients' value=\"802 11K Report\" class=\"button\" onClick = 'Station.report11k()'></TD>";
s += "</TR></TBODY></TABLE></CENTER>";
var div = document.getElementById("toolbar");
div.innerHTML = s;
ApView.show("toolbar", true);
}
this.deauthenticateUser = function()
{
var ip = "";
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
var ip = this.stationData[inti].ip;
var mac = this.stationData[inti].mac;
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?exit $ aaa user logout "+ip);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if(this.stationData[inti].apBssId != "") {
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?exit $ stm kick-off-sta "+mac+" "+this.stationData[inti].apBssId);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
}
}
}
if("" == ip) {
alert("Please select a client first");
return;
}
Station.display(-1, this.clazz, this.mac);
}
this.blacklistUser = function()
{
var ip = "";
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
var ip = this.stationData[inti].ip;
var mac = this.stationData[inti].mac;
if("" != this.stationData[inti].apBssId) {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?exit $ stm add-blacklist-client "+mac);
var dataNode = null;
if(WebUtil.validateIP(ip, 'v4') == "")
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?exit $ aaa user delete "+ip);
else if(WebUtil.validateIP(ip, 'v6') == "")
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?exit $ aaa ipv6 user delete "+ip);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
}
else {
alert("This action is not possible for a this client!!!");
return;
}
}
}
if("" == ip) {
alert("Please select a client first");
return;
}
Station.display(-1, this.clazz, this.mac);
}
this.locateUser = function()
{
var row = -1;
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only one row for this action");
return;
}
}
}
if(row == -1) {
alert("Please select a client first");
return;
}
var client_ipaddr = this.stationData[row].ip;
var isIpv4 = (WebUtil.validateIP(client_ipaddr, "v4") == "");
if(!isIpv4) {
alert("Please select a valid IPv4 client.");
return;
}
if("" == this.stationData[row].apBssId) {
alert("This action cannot be performed on this client!!!");
return;
}
var b = document.getElementsByName("Locate")[0];
if(b)
b.value = "Please Wait...";
clearTimeout(this.refresher);
this.refresher = null;
var sr = ASel.realSearch(this.stationData[row].mac);
if(sr == null || sr.ams.length <= 0) {
alert("No Air Monitors found to locate this client");
if(b) b.value = "Locate";
return;
}
var fqln = null, rssi = -1;
for (var i = 0; sr && sr.ams.length > 0 && i < sr.ams.length; i++) {
var fqlnii = new FQLN(sr.ams[i].fqln);
if (sr.ams[i].signal > 0 && sr.ams[i].signal > rssi &&
fqlnii.campusName && fqlnii.campusName.length > 0 &&
fqlnii.buildingName && fqlnii.buildingName.length > 0) {
fqln = fqlnii;
rssi = sr.ams[i].signal;
}
}
var lrul = null;
if (fqln) {
lurl = "/screens/wmsi/plan.html?locator=true";
lurl += "&campus-name=" + escape(fqln.campusName) +
"&building-name=" + escape(fqln.buildingName) +
"&mac=" + this.stationData[row].mac;
}
if (!fqln || !WmsHelper.doesBuildingExist(fqln.campusName, fqln.buildingName)) {
alert("Building plan doesn't exist!");
if(b) b.value = "Locate";
return;
}
window.location.href = lurl;
}
this.report11k = function()
{
var row = -1 ;
var ip = "";
var mac = "";
var apname="";
var apbssid = "";
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
ip = this.stationData[inti].ip;
mac = this.stationData[inti].mac;
apname = this.stationData[inti].loc;
apbssid = this.stationData[inti].apBssId;
row = inti;
break;
}
}
if("" == mac){
alert("Please select a client first");
return;
}
WebUtil.nonConfigShow("searchcontainer", false);
WebUtil.nonConfigShow("toolbar", false);
var s = ApamSearch.getNavigator("<H2 class='sectiontitle'> <em>"+WebUtil.switchKeyword+" \> Client " + ip+" \> </em> 802.11K Report</H2>", "Station.searchStation("+row+",true,true)");
vm = document.getElementById("displaytitle");
vm.innerHTML = s;
div = document.getElementById("stationdisplay");
div.innerHTML = ApamSearch.displayreport(apname,mac,true,apbssid);
ApamSearch.beaconreport(mac,ip);
}
this.pingUser = function()
{
var ip = "";
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
ip = this.stationData[inti].ip;
break;
}
}
if("" == ip){
alert("Please select a client first");
return;
}
var isIpv4 = (WebUtil.validateIP(ip, "v4") == "");
if(!isIpv4) {
alert("Please select a valid IPv4 client.");
return;
}
if(ip.match("0.0.0.0"))
return;
var paramPing="ip="+ip+"&count=5&packet-size=100&df-flag=0&source=none";
var xDoc =  WebUtil.execXml("/screens/cmnutil/pingUser.xml?"+paramPing);
var dataNode = null;
if (xDoc != null) {
if (WebUtil.isError (xDoc))
{
alert ("Error pinging user ..."+WebUtil.isError(dataNode));
return;
}
var mr =  ApamSearch.parseCliTable(xDoc);
if(null != mr && null != mr.rs[0])
alert(mr.rs[0]);
}
}
this.tracerouteUser = function()
{
ApamSearch.bStopTR = false;
ApamSearch.apTRTimeout = null;
ApamSearch.last = 0;
ApamSearch.host = 0;
ApamSearch.i = 0;
var ip = "";
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
ip = this.stationData[inti].ip;
var row = inti;
break;
}
}
if("" == ip) {
alert("Please select a client first");
if(b[0]) b[0].value = "Traceroute";
return;
}
if(ip.match("0.0.0.0"))
return;
var b = document.getElementsByName("Traceroute");
if(b[0]) b[0].value = "Please Wait...";
WebUtil.nonConfigShow("toolbar", false);
var vm = WebUtil.nonConfigShow("stationdisplay", false);
vm.innerHTML = "";
var title = "<H2 class='sectiontitle'\><em> "+WebUtil.switchKeyword+" > Client " + ip;
title += " \> </em> Traceroute </H2>";
var s = ApamSearch.getNavigator(title,"Station.populateStations("+row+", true, true)");
var vm1 = WebUtil.nonConfigShow("displaytitle", false);
vm1.innerHTML = s;
vm1.style.display = "";
vm.innerHTML += "<div id=\"tresults\" class=\"genericcontainer\"><TABLE class='datatable'><TR><TH>TTL</TH><TH>Gateway</TH><TH>RTT1</TH><TH>RTT2</TH><TH>RTT3</TH></TR>";
for(var inti = 0; inti < 16; inti++) {
vm.innerHTML += "<TR id='row"+inti+"' style='display:none'><TD></TD><TD></TD><TD></TD><TD></TD><TD></TD></TR>";
}
vm.innerHTML += "</TABLE></div>";
vm.innerHTML += "<div id=\"trbutton\"></div>";
WebUtil.nonConfigShow("stationdisplay", true);
vm =  WebUtil.nonConfigShow("trbutton", true);
vm.innerHTML += "<CENTER><INPUT type=\"button\" name='StopTR' value=\"Stop Traceroute\" class=\"button\" onClick = 'Station.stopTraceroute()'></CENTER>";
if(b[0]) b[0].value = "Traceroute";
ApamSearch.loopTR(ip);
}
this.displayAMSelect = function(infotype, row, mode)
{
clearTimeout(this.refresher);
this.refresher = null;
var vm = WebUtil.nonConfigShow("displayArea", false);
vm.innerHTML = "";
var title = "<H2 class='sectiontitle'\> <em> "+WebUtil.switchKeyword+" > Client ";
title += (null == this.stationData[row].user)? " " :  this.stationData[row].user + ", ";
title += ("0.0.0.0" == this.stationData[row].ip)? this.stationData[row].mac : this.stationData[row].ip;
title += " \> </em> "+infotype+"</H2>";
var s = ApamSearch.getNavigator(title,"Station.searchStation("+row+",true,true)");
vm.innerHTML = s;
vm.innerHTML += "<div id='\stationdisplay\' class='genericcontainer'></div>";
var vm = WebUtil.nonConfigShow("displayArea", true);
ASel.showAms(this.stationData[row].mac, mode);
}
this.pcap = function()
{
var row = -1;
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only one row for this action");
return;
}
}
}
if(row == -1) {
alert("Please select a client first");
return;
}
var client_ipaddr = this.stationData[row].ip;
var isIpv4 = (WebUtil.validateIP(client_ipaddr, "v4") == "");
if(!isIpv4) {
alert("Please select a valid IPv4 client.");
return;
}
var b = document.getElementsByName("PCap")[0];
if(b)
b.value = "Please Wait...";
if(null == this.stationData[row].apip) {
if("" !=  this.stationData[row].apBssId) {
var dr = WebUtil.executeCommand("show ap bss-table bssid " + this.stationData[row].apBssId);
if(null != dr) {
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && mr.ts.length > 0 && null != mr.ts[0].rows) {
var r = mr.ts[0].rows[0];
this.stationData[row].apip = r[3];
}
}
}else {
alert("This action cannot be performed on this client!!!");
if(b) b.value = "Packet Capture";
return;
}
}
if(null != this.stationData[row].apip) {
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode=am-pcaps&am-ip="+this.stationData[row].apip+"&mac="+this.stationData[row].mac+"&ea-from=sta&ea-ip="+this.stationData[row].ip+"&ea-user=" + escape(this.stationData[row].name));
window.location.href  = url;
}
else {
if(b) b.value = "Packet Capture";
}
return;
}
this.displayActivity = function() {
var row = -1;
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only one row for this action");
return;
}
}
}
if(row == -1) {
alert("Please select a client first");
return;
}
var client_ipaddr = this.stationData[row].ip;
var isIpv4 = (WebUtil.validateIP(client_ipaddr, "v4") == "");
if(!isIpv4) {
alert("Please select a valid IPv4 client.");
return;
}
if(null == this.stationData[row].apip) {
if("" !=  this.stationData[row].apBssId) {
var dr = WebUtil.executeCommand("show ap bss-table bssid " + this.stationData[row].apBssId);
if(null != dr) {
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && mr.ts.length > 0 && null != mr.ts[0].rows) {
var r = mr.ts[0].rows[0];
this.stationData[row].apip = r[3];
}
}
} else if ("" !=  JsspCore.trim(this.stationData[row].apEssId)) {
var dr = WebUtil.executeCommand("show ap wired stats ip-addr " + this.stationData[row].apEssId
+ " client-mac " + this.stationData[row].mac);
if(dr.getElementsByTagName("re")[0] != null && dr.getElementsByTagName("re")[0].getElementsByTagName("data")[0] != null) {
var re   = dr.getElementsByTagName("re")[0].getElementsByTagName("data")[0].attributes[0].childNodes[0].data;
if( re == "This command is only applicable for Remote Access Points") {
alert("Client Activity is not applicable for wired clients connected to Campus AP.");
return;
}
}
if (null != dr) {
var mr = ApamSearch.parseCliTable(dr);
if (null != mr && mr.ts.length > 0 && null != mr.ts[0].rows) {
var r = mr.ts[0].rows;
}
}
} else {
alert("This action cannot be performed on this client!!!");
return;
}
}
if(null != this.stationData[row].apip) {
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode=am-sta&am-ip="+this.stationData[row].apip+"&mac="+this.stationData[row].mac+
"&ea-from=sta&ea-ip=" + this.stationData[row].ip +
"&ea-user=" + escape(this.stationData[row].name));
window.location.href  = url;
} else if (null != this.stationData[row].apEssId && "" != this.stationData[row].apEssId) {
var url = ArciHelper.buildFullUrl(window.location.hostname, "/screens/wmsi/monitor.am.html?mode=am-wc&am-ip="
+ this.stationData[row].apEssId.split(":")[0] + "&mac=" + this.stationData[row].mac + "&ea-from=sta&ea-ip="
+ this.stationData[row].ip + "&ea-user=" + escape(this.stationData[row].name));
window.location.href  = url;
}
}
this.displayDiag = function() {
var row = -1;
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only one row for this action");
return;
}
}
}
if(row == -1) {
alert("Please select a client first");
return;
}
var b = document.getElementsByName("Diagnostics")[0];
if(b)
b.value = "Please Wait...";
if(null == this.stationData[row].apip) {
if("" !=  this.stationData[row].apBssId) {
var dr = WebUtil.executeCommand("show ap bss-table bssid " + this.stationData[row].apBssId);
if(null != dr) {
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && mr.ts.length > 0 && null != mr.ts[0].rows) {
var r = mr.ts[0].rows[0];
this.stationData[row].apip = r[3];
}
}
}
else {
alert("This action cannot be performed on this client!!!");
if(b) b.value = "Diagnostics";
return;
}
}
if(null != this.stationData[row].apip) {
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode=am-sta&am-ip="+this.stationData[row].apip+"&mac="+this.stationData[row].mac+
"&ea-from=sta&ea-ip=" + this.stationData[row].ip +
"&ea-user=" + escape(this.stationData[row].name));
window.location.href  = url;
}
else {
if(b) b.value = "Diagnostics";
}
return;
}
this.reset = function()
{
var vm = document.getElementById("stationform");
if(vm) vm.reset();
var mac = document.getElementsByName("mac")[0];
if(mac && vm) mac.value = "";
}
this.getStationIp = function(mac)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show user-table");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting station details...");
return;
}
var tableNode=dataNode.childNodes[0];
for(n=1;n<tableNode.childNodes.length;n++) {
var tableRow=tableNode.childNodes[n];
var thisMac=WebUtil.nodeToString(tableRow.childNodes[1]);
var thisIp=WebUtil.nodeToString(tableRow.childNodes[0]);
if(thisMac==mac) return thisIp;
var stationData=new Object();
}
return null;
}
this.debugUser = function(mac)
{
alert("This feature is in development");
}
this.gotoPage = function(start) {
if (start < 0 || !isFinite(start)) {
start = this.start;
if (start < 0 || !isFinite(start))
start = 0;
}
this.start = start;
var t = document.getElementById("sta-search-result-table");
JsxwTableHelper.init(t);
var pageSize = parseInt(t._o_iget("page-size"));
if (!isFinite(pageSize)) pageSize = 10;
if(pageSize != this.pageSize) {
this.pageSize = pageSize;
document.getElementsByName(".input.page-size")[0].value = pageSize;
this.searchStationPre();
return;
}
this.start = Math.floor(this.start / this.pageSize) * this.pageSize;
var vm = WebUtil.nonConfigShow("stationdisplay", false);
vm.innerHTML = "";
this.searchStation(-1, false, false);
return true;
}
this.getPageSize = function() {
return this.pageSize;
}
this.enableButtons = function(bDisable)
{
if(this.client_version == "ipv6") return;
var b = document.getElementsByName("Activity")[0];
if(b)
b.disabled = bDisable;
var b = document.getElementsByName("Pcap")[0];
if(b)
b.disabled = bDisable;
var b = document.getElementsByName("Blacklist")[0];
if(b)
b.disabled = bDisable;
}
this.selectRow = function(x)
{
var r = JsxwTableHelper.getTR(x);
if(null == r)
return;
r.className = (x.checked)? "row-selected" : "";
if(this.lastSelectedRow && this.lastSelectedRow != x)
ApamSearch.selectRow(this.lastSelectedRow);
this.lastSelectedRow = x;
var s = "";
s = r.lastChild.lastChild.nodeValue;
if(s.toLowerCase().match("remote") != null )
this.disabledAllButtons(true);
else if(null != s.match("Associated"))
this.enableButtons(false);
else if(null != s.match("Away"))
this.enableButtons(true);
else
this.enableButtons(false);
}
}
Station = new Station ();
function StationFormatter() {
this.bValid = true;
this.fmtId = function(o) {
if(null == o)
return null;
var ids = new Array();
ids[ids.length] = "name";
ids[ids.length] = o.name;
ids[ids.length] = "mac";
ids[ids.length] = o.mac;
ids[ids.length] = "ip";
ids[ids.length] = o.ip;
ids[ids.length] = "role";
ids[ids.length] = o.role;
ids[ids.length] = "auth";
ids[ids.length] = o.auth;
ids[ids.length] = "age";
ids[ids.length] = o.age;
ids[ids.length] = "stat";
ids[ids.length] = o.status;
ids[ids.length] = "ssid";
ids[ids.length] = o.apEssId;
ids[ids.length] = "apname";
ids[ids.length] = o.loc;
ids[ids.length] = "phytype";
ids[ids.length] = o.phy;
ids[ids.length] = "bssid";
ids[ids.length] = o.apBssId;
return ids;
}
this.get = function(o, name) {
if(null == o)
return null;
switch (name) {
case "checkb": return "";
case "ip": return o.ip;
case "name": return o.name;
case "mac": return o.mac;
case "role": return o.role;
case "auth": return o.auth;
case "age": return o.age;
case "stat": return o.status;
case "ssid": return o.apEssId;
case "apname": return o.loc;
case "phytype": return o.phy;
case "bssid": return o.apBssId;
default: return null;
}
}
this.fmt = function(o, name) {
if(null == o)
return null;
var out, url;
switch (name) {
case "checkb":
var s = "<INPUT type=\"radio\" class='radiocheckbox' name='checkb' onClick='Station.selectRow(this)' />";
return s;
case "ip": return o.ip;
case "name": return o.name;
case "mac": return o.mac;
case "role": return o.role;
case "auth": return o.auth;
case "age":
var a = o.age.split(":");
if(!a || a.length == 0)
return "";
var str = "";
var unit = new Array("day(s)", "hr(s)", "min(s)");
for(i = 0; i < a.length; i++) {
if(0 == a[i].indexOf('0'))
var num = a[i].substr(1);
else
var num = parseInt(a[i]);
if(0 == num)
continue;
if("" != str) str += " ";
str += num +""+ unit[i];
}
return str;
case "stat": return o.status;
case "ssid": return o.apEssId;
case "apname": return o.loc;
case "phytype":
var tmpstr = "";
if(!(o.status == "Wired" || o.status == "Wired(Remote)" || o.status == "Wired(Remote Associated)"))
tmpstr = "802.11"+o.phy;
else
tmpstr = o.phy;
return tmpstr;
case "bssid": return o.apBssId;
case "formode" : return o.formode;
case "devtype" : return o.devtype;
default: return "&nbsp;";
}
}
this.details = function(o) {
return "";
}
}
