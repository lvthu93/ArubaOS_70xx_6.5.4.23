function encodeText(s) {
return encodeURIComponent(s).replace(/\'/g,"%27");
}
function decodeText(s) {
return decodeURIComponent(s);
}
function htmltext(s) {
return s.replace(/\'/g, "&#39;").replace(/\"/g,"&quot;").replace(/\</g,"&lt;").replace(/\>/g,"&gt;");
}
function buildCal(scanfortoday, curmonth, curyear, cM, cH, cDW, cD, isToday){
var mn=['January','February','March','April','May','June','July','August','September','October','November','December'];
var dim=[31,0,31,30,31,30,31,31,30,31,30,31];
var oD = new Date(curyear, curmonth-1, 1);
oD.od=oD.getDay()+1;
var todaydate=new Date()
if(!scanfortoday)
scanfortoday=(curyear==todaydate.getFullYear() && curmonth==todaydate.getMonth()+1)? todaydate.getDate() : 0
curmonth = parseInt(curmonth);
curyear  = parseInt(curyear);
var prevDate = scanfortoday+", ";
prevDate += (curmonth == 1) ? "12, "+(curyear-1) : (curmonth-1)+", "+curyear;
var nextDate = scanfortoday+", ";
nextDate += (curmonth == 12) ? "1, "+(curyear+1) : (curmonth+1)+", "+curyear;
dim[1]=(((oD.getFullYear()%100!=0)&&(oD.getFullYear()%4==0))||(oD.getFullYear()%400==0))?29:28;
var t='<table class="'+cM+'" cols="7" cellpadding="1" cellspacing="0" style="border:1px solid black"><tr align="center">';
t+='<td colspan="7" align="center" class="'+cH+'" style="border-bottom:1px solid black"><a href="#" onClick="ClockConfig.showCalendar('+prevDate;
t+=')"><img src="/images/prev.gif" border="0"></a>&nbsp;&nbsp;&nbsp;';
t+=mn[curmonth-1]+' '+curyear;
t+='&nbsp;&nbsp;&nbsp;<a href="#" onClick="ClockConfig.showCalendar('+nextDate+')"><img src="/images/next.gif" border="0"></a></td></tr><tr align="center">';
for(s=0;s<7;s++)t+='<td class="'+cDW+'" style="border-bottom:1px solid black"><b>'+"SMTWTFS".substr(s,1)+'</b></td>';
t+='</tr><tr align="center">';
for(i=1;i<=42;i++){
var x=((i-oD.od>=0)&&(i-oD.od<dim[curmonth-1]))? '<a href="#" class="alink" onClick="ClockConfig.popSelectedDate('+(i-oD.od+1)+', '+curmonth+', '+curyear+')">'+(i-oD.od+1)+'</a>' : '&nbsp;';
if (x==scanfortoday && curmonth == (todaydate.getMonth()+1))
x='<b>'+x+'</b>'
t+='<td class="'+cD+'">'+x+'</td>';
if(((i)%7==0)&&(i<36))t+='</tr><tr align="center">';
}
t+='</tr><tr><td colspan="7" align="center"><a href="#" class="alink" onClick="ClockConfig.hideCalendar()">[ Close ]</a></td></tr></table>';
return t;
}
function AccessControl()
{
this.htmltext=null;
this.rolesmodules=null;
this.newrolesmodules="";
this.oldroles=null;
this.newroles=null;
this.rolename="";
this.addflag=0;
this.viewcommandlist="";
this.commandslist="";
this.xDocsmr="";
this.fromEditRole = false;
this.editRoleValue ="";
this.dynList = new dynamicList("AccessControl", "dynList");
this.dis_locAuth = null;
this.console_block =  null;
ArciHelper.getBasicInfo();
var isDisable = (WmsPermissions.canRW("Configuration")) ? "" : "style='display:none'";
if(WmsPermissions.role == "standard"){
isDisable = "style='display:none'";
}
var auth = new Object();
var oldAuth = new Object();
auth.mac = new Array();
oldAuth.mac = new Array();
var testValue = "";
var index = -1;
var roleValue = "";
this.commonCollection = new Array("username");
this.webcertCollection = new Array("certList", "certSerialNo", "webcertRole");
this.pubkeyCollection  = new Array("pubkeyCertName","pubkeyRevCheckpoint","pubkeyRole","pubkeyCopy");
this.regularCollection = new Array("passwd", "confirmpasswd", "upassRole");
this.getHeaderHTML=function(resultstr)
{
this.dirtyflag = false;
WebUtil.stopWait();
this.rolename="";
this.viewonlyrole = false;
this.oviewonlyrole = false;
this.htmltext = WebUtil.headerWithHelp("<h2 class='sectiontitle' align='left'><em> Management > </em> Administration</h2>", "help_basic.html#Access_Control");
this.htmltext += "<div id='tabcontentscontainer'>";
this.htmltext += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
this.htmltext+="<tr><td><div id ='users'> </div></td></tr>";
this.htmltext+="<tr><td><div id ='userstatsDiv'> </div></td></tr>";
this.htmltext+="<tr><td><div id ='roles1'> </div></td></tr>";
this.htmltext+="<tr><td><div id='authServerTable'></div></td></tr>";
this.htmltext+="<tr><td><div id='spanel2'></div></td></tr>";
this.htmltext+="</table>";
this.htmltext+=WebUtil.showApplyCommandBar("&nbsp;","AccessControl.authToggleCommands(this)","AccessControl.applyChange()", "");
this.htmltext+="</div>";
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
if (resultstr && resultstr.length>0) {
var vm = WebUtil.show ('result', true);
vm.innerHTML=resultstr
}
AccessControl.users();
AccessControl.userstats();
AccessControl.authServerTable();
ArciNavList.setActive( "Access Control" );
ArciHelper.setTitle("Management Administration Configuration");
var ft=document.getElementsByName("mgmt_server_groupfail_thru")[0];
if(!WebUtil.isMaster("boolean"))
{
ft.disabled=true;
}
}
this.authServerTable = function()
{
profileHelper.manage();
this.mgmt_prof = profileHelper.getProfileObject("mgmt_auth")
profileHelper.manage(this.mgmt_prof);
this.mgmt_prof.expctrl.state = 1;
var isEnabled = false;
var isConsoleBlock = false;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show mgmt-user local-authentication-mode");
var dataNode = null;
if (myDoc != null){
dataNode = WebUtil.getResult(myDoc);
var str = WebUtil.nodeToString(dataNode.childNodes[0].firstChild);
if(str.match(new RegExp("(Enabled)"))){
isEnabled = true;
}
}
myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show mgmt-user console");
dataNode = null;
if (myDoc != null){
dataNode = WebUtil.getResult(myDoc);
var str = WebUtil.nodeToString(dataNode.childNodes[0].firstChild);
if(str.match(new RegExp("(Blocked)"))){
isConsoleBlock = true;
}
}
if (this.mgmt_prof!=null ) {
var x=document.getElementById ('authServerTable');
this.htmltext="<div class='containerheader' align='left'><h3>Management Authentication Servers</h3></div><br>";
this.htmltext += "<div id='sectioncontent' class='genericcontainer'>";
var hstr = "<table class='datatable'><tbody>";
hstr += "<tr><td class='labelcell'width=30%>Allow Local Authentication</td>";
hstr += "<td><input type='checkbox' class='radiocheckbox' name='dis_localAuth'";
if(isEnabled)
hstr += "checked";
hstr += ">";
this.htmltext += hstr;
this.htmltext += "</td></tr></tbody></table>";
var cstr = "<table class='datatable'><tbody>";
cstr += "<tr><td class='labelcell'width=30%>Block serial console access</td>";
cstr += "<td><input type='checkbox' class='radiocheckbox' id='consoleBlock'";
if(isConsoleBlock)
cstr += "checked";
cstr += ">";
this.htmltext += cstr;
this.htmltext += "</td></tr></tbody></table>";
this.htmltext+=this.mgmt_prof.showDetail();
this.htmltext += "</div>";
x.innerHTML=this.htmltext;
this.htmltext = "";
for (var i=0; i<this.mgmt_prof.ctrls.length; i++) {
if (this.mgmt_prof.ctrls[i].ctype == "profile") {
prof = this.mgmt_prof.ctrls[i].val;
prof.getData(prof.sprof, false, false);
this.mgmt_prof.evt.proflist.add(prof);
this.htmltext+=prof.showDetail(prof.sprof);
}
}
var y=document.getElementById ('spanel2');
y.innerHTML=this.htmltext;
this.dis_locAuth = isEnabled;
this.console_block = isConsoleBlock;
}
}
this.storeCommands= function(viewOnly)
{
var cmd= new Array();
var disLoc_auth = document.getElementsByName("dis_localAuth")[0];
var consoleBlocked = document.getElementById("consoleBlock");
var str = "";
if(disLoc_auth.checked != this.dis_locAuth){
if(disLoc_auth.checked == true) {
str = "no mgmt-user localauth-disable";
} else{
str = "mgmt-user localauth-disable";
}
cmd[cmd.length]= str;
}
if(consoleBlocked.checked != this.console_block){
if(consoleBlocked.checked == true) {
str = "mgmt-user console-block";
} else{
str = "no mgmt-user console-block";
}
cmd[cmd.length]= str;
}
var proflist = profileHelper.proflist.getArray();
try {
for (var i=0; i<proflist.length; i++) {
var cmds = proflist[i].buildCommands(viewOnly);
if (cmds.length > 0)
cmd=cmd.concat(cmds);
}
} catch (e) {
alert(e);
}
return cmd;
}
this.applyChange= function()
{
var disLoc_auth = document.getElementsByName("dis_localAuth")[0];
var str = "";
var failmsg="";
if(disLoc_auth.checked != this.dis_locAuth){
if(disLoc_auth.checked == true) {
str = "no mgmt-user localauth-disable";
} else{
str = "mgmt-user localauth-disable";
}
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + str);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode)) {
failmsg+="<font color='red'>"+ WebUtil.isError (dataNode)+"</font><br>";
}
}
var console = document.getElementById("consoleBlock");
str = "";
if(console.checked != this.console_block){
if(console.checked == true) {
str = "mgmt-user console-block";
} else{
str = "no mgmt-user console-block";
}
myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + str);
dataNode = null;
if(myDoc != null){
dataNode = WebUtil.getResult(myDoc);
}
if (WebUtil.isError(dataNode)) {
failmsg+="<font color='red'>"+ WebUtil.isError (dataNode)+"</font><br>";
}
}
profileHelper.executeCommands();
var resultstr = "";
var vm = WebUtil.show("result", true);
if (failmsg.length>0) {
resultstr = failmsg;
} else{
if("" == vm.innerHTML) {
resultstr = "<font color='blue'>Configuration Updated Successfully</font><br>";
} else {
resultstr = vm.innerHTML;
}
}
this.getHeaderHTML(resultstr);
initdragdrop();
}
this.addAuthServerFromList = function()
{
var authServer = "";
var serverType = "";
var ipAddr = "";
var displayCombo = "";
var authServerFlag = false;
this.htmltext = "";
this.htmltext += "<br><table>";
this.htmltext+="<tr><td colspan='2'><div class='containerheader' align='left'><h3>Choose an Authentication Server</h3></div></td></tr>";
this.htmltext += "<tr><td><SELECT name=\"authServerName\">";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var tableNode = dataNode.childNodes[0];
for ( n = 1; n < tableNode.childNodes.length; n++)
{
authServer = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
for ( m = 1; m < auth.mac.length; m++ )
{
if(auth.mac[m]==null) continue;
if ( auth.mac[m].macName == authServer )
{
authServerFlag = true;
break;
}
}
if ( authServerFlag == true )
{
authServerFlag = false;
continue;
}
serverType = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
ipAddr = tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
displayCombo = authServer+"(Server Type:"+serverType+" IP Address:"+ipAddr+")";
this.htmltext += "<option value='"+authServer+"'>"+displayCombo+"</option>";
}
this.htmltext += "</SELECT></td><td>&nbsp;&nbsp;<input type=\"button\" name=\"add\" value=\"Add\" class=\"button\" "+WebUtil.isMaster()+" onclick=\"AccessControl.addAuthServerToMAC()\" align=\"left\">&nbsp;<input type=\"button\" name=\"cancel\" value=\"Cancel\" class=\"button\" onclick=\"AccessControl.cancelAuthServerToMAC()\" align=\"left\"></td></tr></table>";
var x=document.getElementById ('authServerFromList');
x.innerHTML=this.htmltext;
WebUtil.sortOptions(document.getElementsByName("authServerName")[0]);
}
this.deleteMac = function (myMacCount)
{
if(!confirm("Are you sure you want to delete the authentication server?"))
return;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "? no aaa mgmt-authentication auth-server " + auth.mac[myMacCount].macName);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError(dataNode))
{
alert("Error deleting Authentication MAC policy : " + WebUtil.isError(dataNode));
msgFlag = false;
}
else
auth.mac[myMacCount] = null;
AccessControl.authServerTable();
}
this.cancelAuthServerToMAC = function()
{
this.htmltext = "";
this.htmltext+="<table><tr><td colspan=\"6\"><input type=\"button\" name=\"add\" value=\"Add\" "+WebUtil.isMaster()+" class=\"button\" onclick=\"AccessControl.addAuthServerFromList()\" align=\"left\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td></tr></table>";
var x=document.getElementById ('authServerFromList');
x.innerHTML=this.htmltext;
}
this.addAuthServerToMAC = function()
{
var vm;
var authServer;
var authServerName;
var authServerNameFlag = false;
var aCmd = "";
vm = document.getElementsByName('authServerName')[0];
if(vm.value == null)
{
alert("Enter a valid .");
return;
}
authServerName = vm.value;
for ( n = 1; n < auth.mac.length; n++ )
{
if ( auth.mac[n] == null )
continue;
if ( auth.mac[n].macName == authServerName )
{
authServerNameFlag = true;
break;
}
}
if ( authServerNameFlag == true )
{
alert("This authentication Server is part of MAC Authentication.");
return;
}
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var tableNode = dataNode.childNodes[0];
var m = 0;
for ( m = 1; m < tableNode.childNodes.length; m++)
{
if ( authServerName == tableNode.childNodes[m].childNodes[1].firstChild.nodeValue )
{
break;
}
}
n = auth.mac.length;
auth.mac[n] = new Object();
auth.mac[n].macPri = tableNode.childNodes[m].childNodes[0].firstChild.nodeValue;
auth.mac[n].macName = tableNode.childNodes[m].childNodes[1].firstChild.nodeValue;
auth.mac[n].macType = tableNode.childNodes[m].childNodes[2].firstChild.nodeValue;
auth.mac[n].macIPAddr = tableNode.childNodes[m].childNodes[3].firstChild.nodeValue;
auth.mac[n].macAuthPort = tableNode.childNodes[m].childNodes[4].firstChild.nodeValue;
auth.mac[n].macStatus = tableNode.childNodes[m].childNodes[5].firstChild.nodeValue;
auth.mac[n].macInService = tableNode.childNodes[m].childNodes[6].firstChild.nodeValue;
auth.mac[n].macApplied = WebUtil.nodeToString(tableNode.childNodes[m].childNodes[7]);
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "? aaa mgmt-authentication auth-server " + auth.mac[n].macName);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError(dataNode))
{
alert("Error adding Authentication MAC policy : " + WebUtil.isError(dataNode));
msgFlag = false;
auth.mac.length --;
}
AccessControl.authServerTable();
}
this.moveMac = function (count, upDown)
{
var aCmd = "";
var tempObj = new Object;
var myTemp = 0;
var nullCount = 0;
var myCount = count.valueOf();
tempObj = auth.mac[myCount];
if ( upDown == "UP" )
{
while ( (myCount - ++nullCount) > 0 )
{
if ( auth.mac[myCount - nullCount] == null )
continue;
else
break;
}
if ( myCount - nullCount > 0 )
{
myTemp = myCount - nullCount;
auth.mac[myCount] = auth.mac[myTemp];
}
else
{
alert("This already has the highest Priority.");
return;
}
}
else if ( upDown == "DOWN" )
{
while ( (parseInt(myCount) + ++nullCount) < auth.mac.length )
{
if ( auth.mac[parseInt(myCount) + nullCount] == null )
continue;
else
break;
}
if ( parseInt(myCount) + nullCount < auth.mac.length )
{
myTemp = parseInt(myCount) + nullCount;
auth.mac[myCount] = auth.mac[myTemp];
}
else
{
alert("This already has the lowest Priority.");
return;
}
}
auth.mac[myTemp] = tempObj;
tempObj = null;
AccessControl.authServerTable();
}
this.roles=function()
{
xDocsmr = WebUtil.execXml (WebUtil.execCommandContextXml+"?show mgmt-role");
dataNode = null;
if (xDocsmr != null)
dataNode = WebUtil.getResult (xDocsmr);
if(WebUtil.isError (dataNode))
{
if ((WebUtil.isError (dataNode))!="No Roles defined")
{
alert ("Error getting Management Roles");
return;
}
}
this.htmltext="<div class='containerheader' align='left'><h3>Management Roles</h3></div>";
this.htmltext += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
this.htmltext+="<tr><th >Name</th><th width=30%> Action</th> </tr>";
if(dataNode!=null) {
var rownum=0;
if(dataNode.childNodes.length>3)
for(i=0;i<dataNode.childNodes.length;i+=4)
{
var roleVar=dataNode.childNodes[i];
var roleVal=roleVar.firstChild.nodeValue;
var roleName= roleVal.split(' ');
var newroleName=roleVal.split(' ');
var rowcolour=(rownum%2==0) ? 'darkrow':'lightrow';
this.htmltext+="<TR class=" + rowcolour + "> <TD> " + newroleName[1]+ "</td> <td class='actionscell'>  <input type='button' value='Edit' name='EditRole' class='button' onclick='AccessControl.editRole("+rownum+")' "+WebUtil.isMaster()+"> <input type='button' value='Delete' name='DeleteRole' class='button' onclick=\"AccessControl.deleteRole('"+newroleName[1]+"')\" "+WebUtil.isMaster()+"> </td></tr>";
rownum=rownum+1;
}
}
this.htmltext+="<tr class='lightrow'><td colspan='2' align='left'><input type='button' value='Add' name= 'AddRole' class='button' onClick ='AccessControl.AddRole(1,null)' "+WebUtil.isMaster()+"></td></tr>";
this.htmltext+="</tbody></table></div>";
this.rolesmodules=new Array();
this.newrolesmodules=new Array();
var vm=document.getElementById ('roles1');
vm.innerHTML=this.htmltext;
}
this.deleteRole = function(role)
{
if(!confirm("Are you sure you want to delete the management role?"))
return;
var xDoc =  WebUtil.execXml (WebUtil.execCommandContextXml+"?no mgmt-role \""+role+"\"");
var dataNode1 = null;
if (xDoc != null)
dataNode1 = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode1))
{
alert ("Error deleting Management Roles" );
return;
}
this.getHeaderHTML();
}
this.AddRole=function(index,rolename)
{
if(index==1)
{
this.addflag=1;
}
else if(index==2)
{
this.addflag=2;
}
this.htmltext ="<DIV id=titlenbuttons>";
if(rolename==null)
this.htmltext+="<H2 class=sectiontitle><em>Management > Administration ></em> Add Role</H2>";
else
this.htmltext+="<H2 class=sectiontitle><em>Management > Administration ></em> Edit Role("+rolename+")</H2>";
this.htmltext +="<DIV id=toppagebuttons><INPUT class=button onclick=\"AccessControl.getHeaderHTML()\" type=button value=\" Back\"></DIV></DIV>";
this.htmltext += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
this.htmltext+="<tr class='darkrow'><td>Role Name</td>";
this.htmltext+="<td><input type='text' maxlength=128 length='15' name='rolename'";
if(rolename!=null)
this.htmltext+=" disabled";
this.htmltext+="></td> </tr>";
this.htmltext+="<tr><td>View-Only Role <input type='checkbox' class='radiocheckbox' name='viewonly' ";
if(this.viewonlyrole==true)
this.htmltext+=" checked ";
this.htmltext+=" OnClick='AccessControl.onViewOnly()'></td></tr>";
this.htmltext+="<tr><td colspan=2><font color='blue'>(All module permission information will be ignored if the role is made View-Only)</font></td></tr>";
this.htmltext+="<tr class ='lightrow'> <td colspan=3><div class=containerheader><h3>Modules</h3></div></td></tr>";
this.htmltext+="<tr> <th> Management Module</th> <th>Access Permissions </th> <th> Action </th></tr>";
var length=this.rolesmodules.length;
var lengthmodule=this.rolesmodules.length;
for (n=0 ;n<this.rolesmodules.length; n++)
{
var rowcolour=(n%2==0) ? 'lightrow':'darkrow';
var name=JsspCore.trim(this.rolesmodules[n].module);
if(name=='fpapps') name='layer2/3';
this.htmltext+="<TR class=" + rowcolour + " id='Module"+n+"'> <TD> " + name + " </td><td>" + this.rolesmodules[n].access + "  </td><td><input type='button' value='Delete' name='DeleteRole' class='button' onclick='AccessControl.deleteModule("+n+")'></td> </tr>";
}
this.htmltext+="<tr class='lightrow'> <td colspan='3' align='left' > <input type='button' value='Add' name= 'AddModule' class='button' ";
if(this.viewonlyrole==true)
this.htmltext+=" disabled ";
this.htmltext+=" onClick='AccessControl.AddModule()' >" ;
this.htmltext+="</tbody></table></div> <div id='addmod'> </div>";
this.htmltext+=WebUtil.showApplyCommandBar("&nbsp;","AccessControl.ToggleCommands(this)","AccessControl.AddRoleAdd()");
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
if(this.editRoleValue!="")
{
var rolename=(document.getElementsByName('rolename')[0]);
rolename.value=this.editRoleValue;
}
if(this.rolename!="")
{
var rolename=(document.getElementsByName('rolename')[0]);
rolename.value=this.rolename;
}
}
this.AddModule=function()
{
this.rolename=(document.getElementsByName('rolename')[0]).value;
if(this.rolename!="")
{
this.htmltext ="<DIV id=titlenbuttons>";
this.htmltext+="<H2 class=sectiontitle><em>Management > Administration > Add Role ></em> Add Module</H2>";
this.htmltext +="<DIV id=toppagebuttons><INPUT class=button onclick=\"AccessControl.AddRole()\" type=button value=\" Back\"></DIV></DIV>";
this.htmltext += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
this.htmltext+=" <tr> <th> Management-Module </th> <th> Access Permissions </th></tr>";
this.htmltext+="<tr> <td> <select  name= 'module' size ='1'>";
var mgmtmodule1 = new Array();
mgmtmodule1[mgmtmodule1.length] ="aaa";
mgmtmodule1[mgmtmodule1.length] ="am";
mgmtmodule1[mgmtmodule1.length] ="auth";
mgmtmodule1[mgmtmodule1.length] ="dhcpd";
mgmtmodule1[mgmtmodule1.length] ="ike";
mgmtmodule1[mgmtmodule1.length] ="l2tpd";
mgmtmodule1[mgmtmodule1.length] ="layer2/3";
mgmtmodule1[mgmtmodule1.length] ="local-userdb";
mgmtmodule1[mgmtmodule1.length] ="mobility";
mgmtmodule1[mgmtmodule1.length] ="mobility-agent";
mgmtmodule1[mgmtmodule1.length] ="mobility-server";
mgmtmodule1[mgmtmodule1.length] ="ntpd";
mgmtmodule1[mgmtmodule1.length] ="pptpd";
mgmtmodule1[mgmtmodule1.length] ="sapm";
mgmtmodule1[mgmtmodule1.length] ="snmp";
mgmtmodule1[mgmtmodule1.length] ="stm";
mgmtmodule1[mgmtmodule1.length] ="super-user";
mgmtmodule1[mgmtmodule1.length] ="wms";
for(var i=0;i<mgmtmodule1.length; i++) {
var val=mgmtmodule1[i];
this.htmltext+="<option value='" + val+ "'> " + mgmtmodule1[i] + "</option>";
}
this.htmltext+="</td>";
this.htmltext+="<td> <select  name= 'access' size ='1'><option value='read'> read</option> <option value='write'>write</option><option value='read write'>read-write</option></td></tr>";
this.htmltext+="<tr class='lightrow'><td colspan='2' align='right'><input type='button' value='Done' name= 'AddModuleAdd' class='button' onClick='AccessControl.AddModuleAdd()' ></td></tr>";
this.htmltext+="</tbody></table></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.sortOptions(document.getElementsByName("module")[0]);
WebUtil.sortOptions(document.getElementsByName("access")[0]);
}
else
{ alert("please enter the value of Role Name");}
}
this.deleteModule = function(index)
{
if(!confirm("Are you sure you want to delete the management module from the role?"))
return;
this.rolesmodules[index].del=true;
WebUtil.show('Module'+index,false);
}
this.AddModuleAdd=function()
{
var length=this.rolesmodules.length;
var module=(document.getElementsByName('module')[0]).value;
var access=(document.getElementsByName('access')[0]).value;
this.rolesmodules[length] = new Object();
this.rolesmodules[length].module=module;
this.rolesmodules[length].access=access;
var length1=this.newrolesmodules.length;
this.newrolesmodules[length1] = new Object();
this.newrolesmodules[length1].module=module;
this.newrolesmodules[length1].access=access;
this.AddRole();
}
this.AddModuleCancel=function()
{
this.htmltext= " ";
var vm=document.getElementById ('addmod');
vm.innerHTML=this.htmltext;
}
this.onViewOnly = function()
{
var val=document.getElementsByName('viewonly')[0];
this.viewonlyrole=val.checked;
if(val.checked)
{
document.getElementsByName('AddModule')[0].disabled=true;
}
else
document.getElementsByName('AddModule')[0].disabled=false;
}
this.AddRoleAdd=function()
{
this.rolename=(document.getElementsByName('rolename')[0]).value;
this.getCommands(null);
for(i=0;i <this.commands.length; i++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+this.commands[i]);
var dataNode=WebUtil.getResult(xDoc);
if(WebUtil.isError(dataNode)) {
alert("Error updating management role:"+WebUtil.isError(dataNode));
}
}
this.rolename="";
this.getHeaderHTML();
}
this.getCommands=function(viewC)
{
this.rolename=(document.getElementsByName('rolename')[0]).value;
this.commands=new Array();
var val=document.getElementsByName('viewonly')[0];
if(val.checked && (this.oviewonlyrole==true))
{
return;
}
var rolecmd="mgmt-role \""+this.rolename+"\"";
this.commands[this.commands.length] =rolecmd;
if(val.checked && (this.oviewonlyrole!=true))
{
if(viewC)
{
this.commands[this.commands.length]=
"&nbsp;permit view-only";
}
else {
this.commands[this.commands.length]=
rolecmd+ " permit view-only";
}
return;
}
else if(!val.checked && (this.oviewonlyrole==true))
{
if(viewC)
{
this.commands[this.commands.length]=
"&nbsp;no permit view-only";
}
else {
this.commands[this.commands.length]=
rolecmd+" no permit view-only";
}
}
for(var j=0; j<this.rolesmodules.length;j++)
{
if(this.rolesmodules[j].del!=true)
continue;
var name=this.rolesmodules[j].module;
if(name=='layer2/3') name='fpapps';
if(viewC) {
if(this.rolesmodules[j].access=='read_write')
{
if(name=='super-user')
this.commands[this.commands.length] = "&nbsp;no permit " + name;
else
this.commands[this.commands.length] = "&nbsp;no permit " + name + " read write";
}
else {
if(name=='super-user')
this.commands[this.commands.length] = "&nbsp;no permit " + name;
else
this.commands[this.commands.length] = "&nbsp;no permit " + name + " " + this.rolesmodules[j].access+"";
}
}
else {
if(this.rolesmodules[j].access=='read_write')
{
if(name=='super-user')
this.commands[this.commands.length] = rolecmd+" no permit " + name;
else
this.commands[this.commands.length] = rolecmd+" no permit " + name + " read write";
}
else {
if(name=='super-user')
this.commands[this.commands.length] = rolecmd+" no permit " + name;
else
this.commands[this.commands.length] = rolecmd+" no permit " + name + " " + this.rolesmodules[j].access+"";
}
}
}
var addedroles = new Array();
for( var k=0; k<this.newrolesmodules.length;k++)
{
var flag=0;
for(var j=0; j<this.rolesmodules.length;j++)
{
if(this.newrolesmodules[k]==this.rolesmodules[j])
flag=1;
}
if(flag==0)
addedroles[addedroles.length]=this.newrolesmodules[k];
}
for(var i=0; i<addedroles.length;i++)
{
if(viewC) {
if(addedroles[i].module=='super-user')
this.commands[this.commands.length] = "&nbsp;permit " + addedroles[i].module;
else
this.commands[this.commands.length] = "&nbsp;permit " + addedroles[i].module + " " + addedroles[i].access+"";
}
else {
if(addedroles[i].module=='super-user')
this.commands[this.commands.length] = rolecmd+" permit " + addedroles[i].module;
else
this.commands[this.commands.length] = rolecmd+" permit " + addedroles[i].module + " " + addedroles[i].access;
}
}
if(viewC)
this.commands[this.commands.length] ="!";
}
this.AddRoleCancel=function()
{
if(this.addflag==1)
this.roles();
if(this.addflag==2)
this.AddUser();
}
this.editRole = function(index)
{
var xDocsmr1 = WebUtil.execXml (WebUtil.execCommandContextXml+"?show mgmt-role")
this.viewonlyrole=false;
var dataNode = null;
if (xDocsmr1 != null)
dataNode = WebUtil.getResult (xDocsmr1);
if(WebUtil.isError (dataNode))
{
if ((WebUtil.isError (dataNode))!="No Roles defined")
{
alert ("Error getting Management Roles");
return;
}
}
var roleVar ="";
if(index==0)
roleVar=dataNode.childNodes[index];
else
{
index = index*4;
roleVar=dataNode.childNodes[index];
}
var roleVal=roleVar.firstChild.nodeValue;
var roleName= roleVal.split(' ');
var newroleName=roleVal.split(' ');
this.editRoleValue = newroleName[1];
var xDocsmrn = WebUtil.execXml (WebUtil.execCommandContextXml+"?show mgmt-role \"" + this.editRoleValue+"\"")
var dataNode1 = null;
if (xDocsmrn != null)
dataNode1 = WebUtil.getResult (xDocsmrn);
if(WebUtil.isError (dataNode1))
{
if ((WebUtil.isError (dataNode1))!="No Roles defined")
{
alert ("Error getting Management Roles");
return;
}
}
var tabNode =dataNode1.childNodes[2];
var length=this.rolesmodules.length;
for(var n=1; n<tabNode.childNodes.length; n++)
{
var module=JsspCore.trim(tabNode.childNodes[n].childNodes[0].firstChild.nodeValue);
if(module=='view-only') {
this.viewonlyrole=true;
this.oviewonlyrole=true;
} else {
this.rolesmodules[length]= new Object();
this.rolesmodules[length].module =JsspCore.trim(tabNode.childNodes[n].childNodes[0].firstChild.nodeValue);
this.rolesmodules[length].access =JsspCore.trim(tabNode.childNodes[n].childNodes[1].firstChild.nodeValue.toLowerCase());
length++;
}
}
this.AddRole(1,this.editRoleValue);
this.editRoleValue = "";
}
this.getMgmtUsersNode = function() {
var cmd = "show mgmt-user,show mgmt-user ssh-pubkey,show mgmt-user webui-cacert";
var xDoc = WebUtil.execXml(WebUtil.execCommandsContextXml+"?"+cmd);
var dataNode = (xDoc) ? xDoc.getElementsByTagName("re") : null;
return dataNode;
}
this.getMgmtUsersObj = function() {
var dataNode = this.getMgmtUsersNode();
this.mgmtUsers = new Object();
this.mgmtUsers.userPass  = new Array();
this.mgmtUsers.webCert   = new Array();
this.mgmtUsers.sshPubkey = new Array();
for(var j=0; j<dataNode.length; j++) {
var tableNode = dataNode[j].getElementsByTagName("t");
if(!tableNode[0]){continue;}
if(tableNode[0].getAttribute('tn') == "Management User Table") {
var utRow = tableNode[0].getElementsByTagName("r");
var upMgmt = this.mgmtUsers.userPass;
for(var a=0; a<utRow.length; a++) {
var nodeStr = utRow[a].childNodes;
var username = nodeStr[0].hasChildNodes() ? JsspCore.trim(nodeStr[0].firstChild.nodeValue) : "";
var passwd   = nodeStr[1].hasChildNodes() ? nodeStr[1].firstChild.nodeValue : "";
var role     = nodeStr[2].hasChildNodes() ? JsspCore.trim(nodeStr[2].firstChild.nodeValue) : "";
var status   = nodeStr[3].hasChildNodes() ? nodeStr[3].firstChild.nodeValue : "";
if(!upMgmt[encodeText(username)]) {
upMgmt[encodeText(username)] = new Object();
upMgmt[encodeText(username)].username = username;
upMgmt[encodeText(username)].passwd = passwd;
upMgmt[encodeText(username)].role   = role;
upMgmt[encodeText(username)].status = status;
}
}
} else if(tableNode[0].getAttribute('tn') == "Management WebUI Certificate User Table") {
var wcRow = tableNode[0].getElementsByTagName("r");
var wcMgmt = this.mgmtUsers.webCert;
for(var b=0; b<wcRow.length; b++) {
var nodeStr = wcRow[b].childNodes;
var cacert  = nodeStr[0].hasChildNodes() ? JsspCore.trim(nodeStr[0].firstChild.nodeValue) : "";
var serial  = nodeStr[1].hasChildNodes() ? JsspCore.trim(nodeStr[1].firstChild.nodeValue) : "";
var username = nodeStr[2].hasChildNodes() ? JsspCore.trim(nodeStr[2].firstChild.nodeValue) : "";
var role    = nodeStr[3].hasChildNodes() ? JsspCore.trim(nodeStr[3].firstChild.nodeValue) : "";
var status  = nodeStr[4].hasChildNodes() ? nodeStr[4].firstChild.nodeValue : "";
if(!wcMgmt[cacert+"_"+serial]) {
wcMgmt[cacert+"_"+serial] = new Object();
wcMgmt[cacert+"_"+serial].cacert = cacert;
wcMgmt[cacert+"_"+serial].serial = serial;
wcMgmt[cacert+"_"+serial].username = username;
wcMgmt[cacert+"_"+serial].role   = role;
wcMgmt[cacert+"_"+serial].status = status;
}
}
} else if(tableNode[0].getAttribute('tn') == "SSH Public Key Management User Table") {
var pkRow = tableNode[0].getElementsByTagName("r");
var pkMgmt = this.mgmtUsers.sshPubkey;
for(var c=0; c<pkRow.length; c++) {
var nodeStr = pkRow[c].childNodes;
var clientcert = nodeStr[0].hasChildNodes() ? JsspCore.trim(nodeStr[0].firstChild.nodeValue) : "";
var username   = nodeStr[1].hasChildNodes() ? JsspCore.trim(nodeStr[1].firstChild.nodeValue) : "";
var role       = nodeStr[2].hasChildNodes() ? JsspCore.trim(nodeStr[2].firstChild.nodeValue) : "";
var status     = nodeStr[3].hasChildNodes() ? nodeStr[3].firstChild.nodeValue : "";
var revocationCheckpoint = nodeStr[4].hasChildNodes() ? JsspCore.trim(nodeStr[4].firstChild.nodeValue) : "";
if(!pkMgmt[username]) {
pkMgmt[username] = new Object();
pkMgmt[username].clientcert = clientcert;
pkMgmt[username].username   = username;
pkMgmt[username].role       = role;
pkMgmt[username].status     = status;
pkMgmt[username].revocationCheckpoint     = revocationCheckpoint;
}
}
}
}
}
this.returnUserLists = function(debugOn) {
var regMgmt = this.mgmtUsers.userPass;
var sshMgmt = this.mgmtUsers.sshPubkey;
var webMgmt = this.mgmtUsers.webCert;
var debug = "";
debug = "Walking username/password";
for(key in regMgmt) {
debug += "\nUsername: "+regMgmt[key].username+" :: Password: "+regMgmt[key].passwd+" :: role: ";
debug += regMgmt[key].role+" :: Status: "+regMgmt[key].status;
debug += "\n === === === === === === === === ===";
}
if(debugOn)
alert(debug);
debug = "Walking the WebUI CA Certificate";
for(webkey in webMgmt) {
debug += "\nUsername: "+webMgmt[webkey].username+" :: role: ";
debug += webMgmt[webkey].role+" :: Status: "+webMgmt[webkey].status;
debug += " :: CA Certificate: "+webMgmt[webKey].cacert+" :: Client Cert. Serial: "+webMgmt[webKey].serial;
debug += "\n === === === === === === === === ===";
}
if(debugOn)
alert(debug);
debug = "Walking the SSH Public Key";
for(sshkey in sshMgmt) {
debug += "\nUsername: "+sshMgmt[sshkey].username+" :: role: ";
debug += sshMgmt[sshkey].role+" :: Client Certificate: "+sshMgmt[sshkey].clientcert+" :: Status: "+sshMgmt[sshkey].status;
debug += "\n === === === === === === === === ===";
}
if(debugOn)
alert(debug);
}
this.users = function() {
this.getMgmtUsersObj();
var regMgmt = this.mgmtUsers.userPass;
var sshMgmt = this.mgmtUsers.sshPubkey;
var webMgmt = this.mgmtUsers.webCert;
this.htmltext = "<div class='containerheader' align='left'><h3>Management Users</h3></div>";
this.htmltext += "<div id='sectioncontent' class='genericcontainer'>";
this.htmltext += "<div class =' tablecontainer'>";
this.htmltext += "<table class='datatable zebrastrip'><tbody>";
this.htmltext += "<th>Name</th><th>WebUI CA Certificate</th><th>Client Certificate Serial No</th><th>SSH Public Key Certificate</th><th>SSH Revocation Checkpoint</th><th>Role</th><th width='20%'>Actions</th>";
for(regKey in regMgmt) {
var isEditable = (regMgmt[regKey].username == "admin") ? "disabled" : "";
this.htmltext += "<tr><td>"+htmltext(regMgmt[regKey].username)+"</td>";
this.htmltext += "<td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td> <td> &nbsp </td>";
this.htmltext += "<td>"+regMgmt[regKey].role+"</td>";
this.htmltext += "<td><input type='button' class='button' ";
this.htmltext += "value=' Edit ' name='EditUser' onClick='AccessControl.EditUser(\""+encodeText(regMgmt[regKey].username)+"\")' "+isDisable+"/>&nbsp;";
this.htmltext += "<input type='button' class='button' value=' Delete ' name='DeleteUser' onClick='AccessControl.deleteUser(\""+encodeText(regMgmt[regKey].username)+"\")' "+((isDisable.length == 0) ? isEditable : isDisable)+"/></td></tr>";
this.htmltext += "</tr>";
}
for(webKey in webMgmt) {
this.htmltext += "<tr><td>"+htmltext(webMgmt[webKey].username)+"</td>";
this.htmltext += "<td>"+webMgmt[webKey].cacert+"</td><td>"+webMgmt[webKey].serial+"</td><td>";
var clientCert = (sshMgmt[webKey] && (sshMgmt[webKey].username == webMgmt[webKey].username && sshMgmt[webKey].role == webMgmt[webKey].role)) ? sshMgmt[webKey].clientcert : "";
this.htmltext += htmltext(clientCert);
this.htmltext += "</td>";
this.htmltext += "<td> &nbsp </td>";
this.htmltext += "<td>"+webMgmt[webKey].role+"</td>";
this.htmltext += "<td><input type='button' class='button' value=' Edit ' name='EditUser' disabled='disabled' onClick='AccessControl.EditUser(\""+encodeText(webMgmt[webKey].username)+"\", true)' />&nbsp;";
this.htmltext += "<input type='button' class='button' value=' Delete ' name='DeleteUser' onClick='AccessControl.deleteUser(\""+encodeText(webMgmt[webKey].username)+"\", \""+webMgmt[webKey].cacert+"\", \""+webMgmt[webKey].serial+"\", \""+htmltext(clientCert)+"\")' /></td>";
this.htmltext += "</tr>";
}
for(sshKey in sshMgmt) {
if(!webMgmt[sshKey]) {
this.htmltext += "<tr><td>"+htmltext(sshMgmt[sshKey].username)+"</td>";
this.htmltext += "<td>&nbsp;</td><td>&nbsp;</td>";
this.htmltext += "<td>"+sshMgmt[sshKey].clientcert+"</td>";
this.htmltext += "<td>"+sshMgmt[sshKey].revocationCheckpoint+"</td>";
this.htmltext += "<td>"+sshMgmt[sshKey].role+"</td>";
this.htmltext += "<td><input type='button' class='button' value=' Edit ' name='EditUser' onClick='AccessControl.EditUser(\""+encodeText(sshMgmt[sshKey].username)+"\", true)' />&nbsp;";
this.htmltext += "<input type='button' class='button' value=' Delete ' name='DeleteUser' onClick='AccessControl.deleteUser(\""+encodeText(sshMgmt[sshKey].username)+"\", \"\", \"\", \""+sshMgmt[sshKey].clientcert+"\")' /></td>";
this.htmltext += "</tr>";
}
}
this.htmltext +="</table></div>";
this.htmltext+="<table><tr class='lightrow datatableplaintr'><td colspan='7' align='left'><input type='button' value='Add' name= 'AddUser' class='button' onClick='AccessControl.AddUser(null)' "+isDisable+"></td></tr>";
this.htmltext += "</tbody></table>";
this.htmltext += "</div>";
var vm=document.getElementById ('users');
vm.innerHTML=this.htmltext;
}
this.userstats = function() {
var strHTML = "";
var cmd = "show aaa password-policy mgmt statistics";
var xDoc = WebUtil.execXml(WebUtil.execCommandsContextXml+"?"+cmd);
var tableData = (xDoc) ? xDoc.getElementsByTagName("r") : null;
var UserList = new Array();
for(var numtable = 0; numtable < tableData.length; numtable++) {
var num = UserList.length;
UserList[num] = new Object();
var wnode_c = WebUtil.getChildNodes(tableData[numtable]);
UserList[num].Cacert = wnode_c[0].hasChildNodes() ? wnode_c[0].firstChild.nodeValue : "";
UserList[num].Serial = wnode_c[1].hasChildNodes() ? wnode_c[1].firstChild.nodeValue : "";
UserList[num].Clientcert = wnode_c[2].hasChildNodes() ? wnode_c[2].firstChild.nodeValue : "";
UserList[num].User = wnode_c[3].hasChildNodes() ? wnode_c[3].firstChild.nodeValue : "";
UserList[num].Role = wnode_c[4].hasChildNodes() ? wnode_c[4].firstChild.nodeValue : "";
UserList[num].FailedAttempts = wnode_c[5].hasChildNodes() ? wnode_c[5].firstChild.nodeValue : "";
UserList[num].LoginTime = wnode_c[6].hasChildNodes() ? wnode_c[6].firstChild.nodeValue : "";
UserList[num].Status = wnode_c[7].hasChildNodes() ? wnode_c[7].firstChild.nodeValue : "";
}
strHTML = "<div class='containerheader' align='left'><h3>Management User Statistics</h3></div>";
strHTML += "<div id='sectioncontent' class='genericcontainer'>";
strHTML += "<table class='datatable'><tbody>";
strHTML += "<th>WebUI CA Certificate</th><th>Client Certificate Serial No</th><th>SSH Public Key Certificate</th><th>User</th><th>Role</th><th>Failed Attempts</th><th>Login Time Stamp</th><th>Status</th>";
for (var inti=0; inti < UserList.length; inti++) {
strHTML += "<tr><td width='10%'>"+ UserList[inti].Cacert +"</td>";
strHTML += "<td width='15%'>"+ UserList[inti].Serial +"</td>";
strHTML += "<td width='15%'>"+ UserList[inti].Clientcert +"</td>";
strHTML += "<td width='10%'>"+ UserList[inti].User +"</td>";
strHTML += "<td width='10%'>"+ UserList[inti].Role +"</td>";
strHTML += "<td width='10%'>"+ UserList[inti].FailedAttempts +"</td>";
strHTML += "<td width='20%'>"+ UserList[inti].LoginTime +"</td>";
strHTML += "<td width='10%'>"+ UserList[inti].Status +"</td></tr>";
}
strHTML += "</tbody></table>";
strHTML += "</div>";
var vm=document.getElementById ('userstatsDiv');
vm.innerHTML = strHTML;
}
this.clearPassword = function(id1, id2) {
var vm1 = (id1) ? document.getElementsByName(id1)[0] : null;
var vm2 = (id2) ? document.getElementsByName(id2)[0] : null;
try {
if(!this.dirtyflag) {
if(vm1) vm1.value = "";
if(vm2) vm2.value = "";
this.setdirtyflag(true);
}
} catch(e) { alert(e.message); }
}
this.setdirtyflag = function(flag) {
this.dirtyflag = flag;
}
this.getRevocationCheckpoints = function() {
var revCheckArray    = new Array();
revCheckArray[0] = "none";
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?show crypto-local pki rcp");
var dataNode = null;
if (xDocs != null){
dataNode = WebUtil.getResult (xDocs);
} else {
return revCheckArray;
}
if (WebUtil.isError (dataNode)) {
return revCheckArray;
}
var tables           = WebUtil.parseCliTable(xDocs);
var table            = tables[0];
var tableName        = table["name"];
var tableHeader      = table["th"];
var tableHeaderIndex = table["thixs"];
var tableRows        = table["rows"];
for(var idx=0;idx<tableRows.length;idx++) {
revCheckArray[idx+1] = tableRows[idx][tableHeaderIndex["Name"]];
}
return revCheckArray;
}
this.AddUser=function(uname)
{
this.addflag=1;
this.htmltext ="<DIV id=titlenbuttons>";
if(uname==null)
this.htmltext+="<H2 class=sectiontitle><em>Management > Administration ></em> Add User</H2>";
else
this.htmltext+="<H2 class=sectiontitle><em>Management > Administration ></em> Edit User("+uname+")</H2>";
var emptyColumnTxt = uname ? "" : "<td class='labelcell' width='10px'>&nbsp;</td>";
var tabChr         = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
this.htmltext +="<DIV id=toppagebuttons><INPUT class=button onclick=\"AccessControl.getHeaderHTML()\" type=button value=\" Back\"></DIV></DIV>";
this.htmltext += "<div id='tabcontentscontainer'>";
this.htmltext += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
if (uname) {
if (!uname || this.mgmtUsers.userPass[encodeText(uname)]) {
this.htmltext += "<tr><th colspan='3' align='left'> Conventional User Account";
this.htmltext += "<input type='hidden' name='userType' value='reg' />";
this.htmltext += "</th> </tr>";
} else if (!uname || !this.mgmtUsers.userPass[encodeText(uname)]) {
this.htmltext += "<tr><th colspan='3' align='left'> Certificate Management";
this.htmltext += "<input type='hidden' name='userType' value='sec' />";
this.htmltext += "</th> </tr>";
}
} else
this.htmltext += "<tr><th colspan='3' align='left'> Add User</th> </tr>";
this.htmltext+="<tr class='darkrow'>"+emptyColumnTxt+"<td class=labelcell width='25%'><div align='left'>User Name</div></td>";
this.htmltext+="<td><div align='left'><input type='text' maxlength=16 length='15' name='username'";
if(uname)
this.htmltext+=" disabled";
this.htmltext+=" /> </div> </td> </tr>";
if (!uname || this.mgmtUsers.userPass[encodeText(uname)]) {
if(!uname) {
this.htmltext += "<tr><td colspan='3' class='labelcell'>";
this.htmltext += "<label id='conv_usr'>";
this.htmltext += "<input type='radio' class='radiocheckbox' name='userType' value='reg'";
this.htmltext += " onClick='AccessControl.onChangeUserType(\"checkbox\", null)'";
this.htmltext += " checked />";
this.htmltext += "Conventional User Accounts</label></td></tr>";
}
this.htmltext+="<tr class='lightrow'>"+emptyColumnTxt+"<td class=labelcell ><div align='left'> Password </div> </td>";
this.htmltext+="<td><div align='left'><input type='password' maxlength=128 length='15' name='passwd' onFocus='AccessControl.clearPassword(\"passwd\", \"confirmpasswd\")'> </div> </td> </tr>";
this.htmltext+="<tr class='darkrow'>"+emptyColumnTxt+"<td class=labelcell ><div align='left'> Confirm Password </div> </td>";
this.htmltext+="<td> <div align='left'> <input type='password' maxlength=128 length='15' name='confirmpasswd' onFocus='AccessControl.clearPassword(\"\", \"confirmpasswd\")'> </div> </td> </tr>";
this.htmltext+="<tr class='lightrow'>"+emptyColumnTxt+"<td class=labelcell> <div align='left'> Role </div> </td>";
this.htmltext+="<td> <div align='left'>"+this.showRoleMgmt("upassRole", uname);
}
if (!uname || !this.mgmtUsers.userPass[encodeText(uname)]) {
this.htmltext += "<tr><td colspan='3' class='labelcell'><label id='cert_usr'>";
if(!uname) {
this.htmltext += "<input type='radio' class='radiocheckbox' name='userType' value='sec' ";
this.htmltext += " onClick='AccessControl.onChangeUserType(\"checkbox\", null)' />";
this.htmltext += "Certificate Management</label></td></tr>";
}
this.htmltext+="<tr>"+emptyColumnTxt+"<td class='labelcell'><label id='webui_mgmt'><input type='checkbox' class='radiocheckbox' ";
this.htmltext+="name='webCert' onClick='AccessControl.enableCertMgmtFields(\"webCert\"";
if (uname) this.htmltext+=", true";
this.htmltext+=")' />WebUI Certificate</label></td>";
this.htmltext+= "<td class='labelcell'><label id='webui_mgmt_ext'><input type='checkbox' class='radiocheckbox' ";
this.htmltext+= "name='extWebCert' onClick='AccessControl.enableCertMgmtFields(\"extWebCert\"";
if (uname) this.htmltext+=", true";
this.htmltext+= ")' /><i>Use external authentication server to authenticate</i></label></td></tr>";
this.htmltext+="<tr>"+emptyColumnTxt+"<td class='labelcell'>"+tabChr+"Role</td><td>";
this.htmltext+=this.showRoleMgmt("webcertRole", uname);
this.htmltext+="</td></tr>";
this.htmltext+="<tr>"+emptyColumnTxt+"<td class='labelcell'>"+tabChr+"Client Certificate Serial No.</td><td><input type='text' name='certSerialNo' maxlength='64' disabled /></td></tr>";
this.htmltext+="<tr>"+emptyColumnTxt+"<td class='labelcell'>"+tabChr+"Trusted CA Certificate Name</td>";
this.htmltext+="<td>";
CertMgr.getCertObj("TrustedCA", true);
var cObj = CertMgr.cList;
this.htmltext+="<select name='certList'>";
this.htmltext+="<option value='default'>Default</option>";
for(key in cObj) {
this.htmltext += "<option value='"+cObj[key].name+"'>"+cObj[key].name+"</option>";
}
this.htmltext+="</select>";
this.htmltext+= "</td></tr>";
this.htmltext+="<tr>"+emptyColumnTxt+"<td class='labelcell'><label id='ssh_mgmt'><input type='checkbox' class='radiocheckbox' name='cliPubkey' ";
this.htmltext+="onClick='AccessControl.enableCertMgmtFields(\"cliPubkey\"";
if (uname) this.htmltext+=", true";
this.htmltext+=")' />SSH Public Key</label></td><td class='labelcell'><label id='copy_mgmt'>";
this.htmltext+="<input type='checkbox' class='radiocheckbox' name='pubkeyCopy' onClick='AccessControl.copyWebCertInfo()' /><i>Copy The WebUI Certificate Management Information ";
this.htmltext+="(role)</i></label></td></tr>";
this.htmltext+="<tr>"+emptyColumnTxt+"<td class='labelcell'>"+tabChr+"Role</td><td>";
this.htmltext+=this.showRoleMgmt("pubkeyRole");
this.htmltext+="</td></tr>";
this.htmltext+="<tr>"+emptyColumnTxt+"<td class='labelcell'>"+tabChr+"Client Certificate name</td>";
this.htmltext+="<td>";
this.htmltext+="<select name='pubkeyCertName'>";
CertMgr.getCertObj("PublicCert", true);
var cObj1 = CertMgr.cList;
for(key1 in cObj1)
this.htmltext+="<option value='"+cObj1[key1].name+"'>"+cObj1[key1].name+"</option>";
this.htmltext+="</select></td></tr>";
this.htmltext+="<tr>"+emptyColumnTxt+"<td class='labelcell'>"+tabChr+"Revocation Checkpoint</td>";
this.htmltext+="<td>";
this.htmltext+="<select name='pubkeyRevCheckpoint'>";
var revCheckArray = this.getRevocationCheckpoints();
for(var idx=0;idx<revCheckArray.length;idx++)
this.htmltext+="<option value='"+revCheckArray[idx]+"'>"+revCheckArray[idx]+"</option>";
this.htmltext+="</select></td></tr>";
}
this.htmltext+="<tr><td colspan='3'>"+WebUtil.showApplyCommandBar("&nbsp","AccessControl.userToggleCommands(this)","WebUtil.startWait(\"AccessControl.AddUserAdd()\")")+"</td></tr>";
this.htmltext+="</tbody></table></DIV></div></DIV>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
var certList_element = document.getElementsByName("certList")[0];
if (certList_element) WebUtil.sortOptions(certList_element);
var pubkeyCertName_element = document.getElementsByName("pubkeyCertName")[0];
if (pubkeyCertName_element) WebUtil.sortOptions(pubkeyCertName_element);
var pubkeyRevCheckpoint_element = document.getElementsByName("pubkeyRevCheckpoint")[0];
if(pubkeyRevCheckpoint_element) WebUtil.sortOptions(pubkeyRevCheckpoint_element);
if(!uname) this.onChangeUserType(null, uname);
this.rolesmodules=new Array()
}
this.showRoleMgmt = function(id, username) {
var isForAdd = (username == null);
var str = "";
str = "<select name='"+id+"' ";
str += (isForAdd) ? "" : "onChange='AccessControl.clearPassword(\"passwd\", \"confirmpasswd\")'";
str += ">";
for(var i=0; i<(WmsPermissions.roles.length-1); i++) {
str += "<option value='"+WmsPermissions.roles[i]+"'>"+WmsPermissions.roles[i]+"</option>";
}
str += "</select>";
return str;
}
this.onChangeUserType = function(mode, uname) {
var rSel = document.getElementsByName("userType");
var addMode = (uname) ? false : true;
var secCollection = new Array("webCert", "cliPubkey");
secCollection = secCollection.concat(this.webcertCollection);
secCollection = secCollection.concat(this.pubkeyCollection);
var i=0;
for(var i=0; i<rSel.length; i++)
if(rSel[i].checked) break;
for(var a=0; a<this.commonCollection.length; a++) {
var commonVm = document.getElementsByName(this.commonCollection[a])[0];
commonVm.disabled = uname ? true : false;
commonVm.style.backgroundColor = uname ? WebUtil.disabledColor : WebUtil.enabledColor;
}
try {
if(rSel[i]&&rSel[i].value == "reg") {
for(var a=0; a<this.regularCollection.length; a++) {
var regVm = document.getElementsByName(this.regularCollection[a])[0];
regVm.disabled = false;
regVm.style.backgroundColor = WebUtil.enabledColor;
}
for(var b=0; b<secCollection.length; b++) {
var secVm = document.getElementsByName(secCollection[b])[0];
if(secVm.type == "checkbox") secVm.checked = false;
secVm.disabled = true;
if(secVm.name == "delbutton" || secVm.name == "addbutton" || secVm.name == "myInput") continue;
secVm.value    = "";
secVm.style.backgroundColor = WebUtil.disabledColor;
}
var extCert=document.getElementsByName("extWebCert")[0];
extCert.disabled=true;
WebUtil.sortOptions(document.getElementsByName("upassRole")[0]);
} else {
for(var a=0; a<this.regularCollection.length; a++) {
var regVm = document.getElementsByName(this.regularCollection[a])[0];
if(regVm){
regVm.disabled = true;
regVm.value    = "";
regVm.style.backgroundColor = WebUtil.disabledColor;
}
}
for(var b=0; b<secCollection.length; b++) {
var secVm = document.getElementsByName(secCollection[b])[0];
if(mode && mode == "checkbox" && ( secVm.type == "text" || secVm.type == "select-one" || secVm.name == "pubkeyCopy")) continue;
if(secVm.name == "webCert") {
secVm.checked = true;
this.enableCertMgmtFields("webCert");
}
secVm.disabled = false;
secVm.style.backgroundColor = WebUtil.enabledColor;
}
WebUtil.sortOptions(document.getElementsByName("webcertRole")[0]);
WebUtil.sortOptions(document.getElementsByName("pubkeyRole")[0]);
}
} catch(e) {}
}
this.enableCertMgmtFields = function(id, editMode) {
var checkVm = document.getElementsByName(id)[0];
if(id=="extWebCert")
{
var extCert=document.getElementsByName("extWebCert")[0];
var clipubkey=document.getElementsByName("cliPubkey")[0];
var cpKey=document.getElementsByName("pubkeyCopy")[0];
for(var i=0; i<this.webcertCollection.length; i++) {
var wVm = document.getElementsByName(this.webcertCollection[i])[0];
if(editMode && this.webcertCollection[i] == "username")
wVm.disabled = true;
else {
if(extCert.checked==true)
{
if(this.webcertCollection[i]=="certList")
{
wVm.disabled=false;
wVm.style.backgroundColor =WebUtil.enabledColor;
}
else
{
wVm.disabled=true;
wVm.style.backgroundColor =WebUtil.disabledColor;
}
}
else
{
wVm.disabled = false;
wVm.style.backgroundColor = WebUtil.enabledColor;
}
}
}
if(extCert.checked)
{
cpKey.checked=false;
cpKey.disabled=true;
}
else
{
cpKey.disabled=!clipubkey.checked;
}
}
else if(id == "webCert") {
var cpVm = document.getElementsByName("cliPubkey")[0];
var extCert=document.getElementsByName("extWebCert")[0];
extCert.checked=checkVm.checked;
extCert.disabled=!checkVm.checked;
for(var i=0; i<this.webcertCollection.length; i++) {
var wVm = document.getElementsByName(this.webcertCollection[i])[0];
if(editMode && this.webcertCollection[i] == "username")
wVm.disabled = true;
else {
if(extCert.checked==true)
{
if(this.webcertCollection[i]=="certList")
{
wVm.disabled=false;
wVm.style.backgroundColor =WebUtil.enabledColor;
}
else
{
wVm.disabled=true;
wVm.style.backgroundColor =WebUtil.disabledColor;
}
}
else
{
wVm.disabled = !checkVm.checked;
wVm.style.backgroundColor = (checkVm.checked) ? WebUtil.enabledColor : WebUtil.disabledColor;
}
}
}
} else if(id == "cliPubkey") {
for(var j=0; j<this.pubkeyCollection.length; j++) {
var pVm = document.getElementsByName(this.pubkeyCollection[j])[0];
var tVm = document.getElementsByName("webCert")[0];
var extVm=document.getElementsByName("extWebCert")[0];
if(!tVm.checked && this.pubkeyCollection[j] == "pubkeyCopy" )
{
pVm.disabled = true;
}
else if(extVm.checked && this.pubkeyCollection[j] == "pubkeyCopy")
{
pVm.disabled=true;
}
else  {
if(editMode && this.pubkeyCollection[j] == "username")
pVm.disabled = true;
else {
pVm.disabled = !checkVm.checked;
pVm.style.backgroundColor = (checkVm.checked) ? WebUtil.enabledColor : WebUtil.disabledColor;
}
}
}
}
if(!editMode){
var rSel = document.getElementsByName("userType");
var webCert = document.getElementsByName("webCert");
var extWebCert = document.getElementsByName("extWebCert");
var clipubkey=document.getElementsByName("cliPubkey");
var usernameElem=document.getElementsByName('username')[0];
if(webCert[0].checked && extWebCert[0].checked){
usernameElem.disabled = true;
document.getElementById('result').innerHTML = "";
usernameElem.style.backgroundColor= WebUtil.disabledColor;
}
if(webCert[0].checked == false && extWebCert[0].checked == false){
usernameElem.disabled = true;
usernameElem.style.backgroundColor= WebUtil.disabledColor;
}
if((extWebCert[0].checked == false&& webCert[0].checked == true)
||clipubkey[0].checked){
usernameElem.disabled = false;
usernameElem.style.backgroundColor= WebUtil.enabledColor;
}
}
}
this.copyWebCertInfo = function() {
var copyVm = document.getElementsByName("pubkeyCopy")[0];
var username = "";
var selectedRoleIndex = -1;
if(copyVm.checked) {
for(var i=0; i<this.webcertCollection.length; i++) {
if(this.webcertCollection[i].match("Role"))
selectedRoleIndex = document.getElementsByName(this.webcertCollection[i])[0].selectedIndex;
}
}
for(var j=0; j<this.pubkeyCollection.length; j++) {
if(this.pubkeyCollection[j].match("Role")) {
var rvm = document.getElementsByName(this.pubkeyCollection[j])[0];
rvm.selectedIndex = (copyVm.checked) ? selectedRoleIndex : 0;
rvm.disabled = copyVm.checked;
}
}
}
this.EditUser=function(uname, flag)
{
this.AddUser(decodeText(uname));
if(!flag) {
var cUsrLists = this.mgmtUsers.userPass;
if(cUsrLists[uname]) {
document.getElementsByName("username")[0].value = WebUtil.decodeUiValue(cUsrLists[uname].username, true);
document.getElementsByName("passwd")[0].value = "";
document.getElementsByName("confirmpasswd")[0].value = ""
var urole = document.getElementsByName('upassRole')[0];
urole.value = cUsrLists[uname].role;
var userType = document.getElementsByName("userType");
userType[0].checked = true;
this.onChangeUserType(null, uname);
urole.disabled = (cUsrLists[uname].username == "admin");
}
} else {
var wUsrLists = this.mgmtUsers.webCert;
var sUsrLists = this.mgmtUsers.sshPubkey;
var userType_element = document.getElementsByName("userType")[1];
if (userType_element) userType_element.checked = true;
this.onChangeUserType(null, uname);
var webCert_user_detail;
var webCert_user_detail_found = false;
for(var p in wUsrLists) {
if (wUsrLists[p].username == uname) {
webCert_user_detail = wUsrLists[p];
webCert_user_detail_found = true;
break;
}
}
if(webCert_user_detail_found) {
document.getElementsByName("username")[0].value = webCert_user_detail.username;
document.getElementsByName("username")[0].disable = true;
document.getElementsByName("webcertRole")[0].value  = webCert_user_detail.role;
document.getElementsByName("certSerialNo")[0].value = webCert_user_detail.serial;
document.getElementsByName("certList")[0].value     = webCert_user_detail.cacert;
} else
document.getElementsByName("webCert")[0].checked = false;
this.enableCertMgmtFields("webCert", true);
if(sUsrLists[uname]) {
document.getElementsByName("cliPubkey")[0].checked = true;
document.getElementsByName("pubkeyCertName")[0].value = sUsrLists[uname].clientcert;
document.getElementsByName("pubkeyRevCheckpoint")[0].value = sUsrLists[uname].revocationCheckpoint;
if(wUsrLists[uname]) {
if(wUsrLists[uname].username == sUsrLists[uname].username && wUsrLists[uname].role == sUsrLists[uname].role)
document.getElementsByName("pubkeyCopy")[0].checked = true;
this.copyWebCertInfo();
} else {
document.getElementsByName("username")[0].value = sUsrLists[uname].username;
document.getElementsByName("pubkeyRole")[0].value     = sUsrLists[uname].role;
}
} else
document.getElementsByName("cliPubkey")[0].checked = false;
this.enableCertMgmtFields("cliPubkey", true);
var certSerialNo=document.getElementsByName("certSerialNo")[0];
var extCert=document.getElementsByName("extWebCert")[0];
if(certSerialNo.value.length>0)
extCert.checked=false;
else
extCert.checked=true;
this.enableCertMgmtFields("extWebCert", true);
}
}
this.deleteUser = function(user, cacert, serial, clcert)
{
if(!confirm("Are you sure you want to delete the user?")) return;
var commands = "AccessControl.onDeleteUser('"+user+"', '"+(cacert?cacert:"")+"', '"+(serial?serial:"")+"', '"+(clcert?clcert:"")+"')";
WebUtil.startWait(commands);
}
this.onDeleteUser = function(_user, cacert, serial, clcert) {
var user = WebUtil.decodeUiValue(decodeText(_user));
var cmd = new Array();
if(!cacert && !serial && !clcert)
cmd[cmd.length] = "no mgmt-user \""+user+"\"";
else {
if(cacert != "" && serial != "")
cmd[cmd.length] = "no mgmt-user webui-cacert \""+cacert+"\" serial \""+serial+"\" \""+user+"\"";
if(clcert != "")
cmd[cmd.length] = "no mgmt-user ssh-pubkey client-cert \""+clcert+"\" \""+user+"\"";
if(cacert!="" && serial=="")
cmd[cmd.length] = "no mgmt-user webui-cacert \""+cacert+"\"";
}
for(var i=0; i<cmd.length; i++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd[i]);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var eMsg = "";
if(WebUtil.isError(dataNode)) {
eMsg += "<font color='red'>"+WebUtil.isError(dataNode)+"</font><br />";
}
}
if(eMsg.length == 0) {
eMsg = "<font color='blue'>Configuration is Updated Successfully.</font>";
if(this.isWebServerNeedRestart(cacert, true)) {
eMsg += "<br /><font color='red'>Restarting web server, it takes a few seconds for";
eMsg += " a web server to come back up.<br />Click <a href=\"javascript:void(window.location.reload())\">here</a> to reconnect.</font>";
}
}
this.getHeaderHTML(eMsg);
}
this.isWebServerNeedRestart = function(certname, reinit) {
var flag = false;
if(!certname)
return flag;
if(reinit)
this.getMgmtUsersObj();
var webCertUsers = this.mgmtUsers.webCert
for(key in webCertUsers) {
if(webCertUsers[key].cacert == certname) {
return !(webCertUsers[key].cacert == certname)
}
}
return !flag;
}
this.AddUserCancel=function()
{
this.addflag=0;
this.htmltext= " ";
var vm=document.getElementById ('addeddel');
vm.innerHTML=this.htmltext;
}
this.AddUserAdd=function()
{
this.errlist=new Array();
this.usercommands(false);
if(this.errlist.length > 0) {
this.showResult(this.errlist);
return;
}
var showWarning = false;
var userType = document.getElementsByName("userType");
var str =  "<br /><font color='red'>Restarting web server, it takes a few seconds for a web server to come back up.<br>";
str += " Click <a href=\"javascript:void(window.location.reload())\">here</a> to reconnect</font>";
if (userType.length != 1) {
for(var a=0; a<userType.length; a++)
if(userType[a].checked) break;
} else {
var a = 0;
}
if(userType[a].value == "reg") {
for(var b=0; b<this.commandslist.length; b++) {
var result = this.commandslist[b].match(new RegExp("^uid=(.*)&passwd=(.*)&role=(.*)"));
if (result!=null) {
var iframe = document.getElementById("addUser_frame");
var iframeDoc=iframe.contentWindow.document;
var username = result[1];
var passwd = result[2];
var role = result[3];
if(null == username || "" == username) {
alert("Invalid User Name");
return;
} else {
if(username == "passwd" || username == "root" ||
username == "serial" ||
username == "arubasecretadmin" ||
username == "nobody") {
alert("User: "+username+" is not permitted.");
return;
}
}
if(null == passwd || "" == passwd) {
alert("Invalid Password");
return;
}
if(null == role || "" == role) {
alert("Invalid Role");
return;
}
iframeDoc.getElementsByName("username")[0].value=result[1];
iframeDoc.getElementsByName("passwd")[0].value=result[2];
iframeDoc.getElementsByName("role")[0].value=result[3];
var iframeForm = iframeDoc.getElementById("addUser");
var input = document.createElement("input");
input.type = "hidden";
input.name = "UIDARUBA";
input.value = WebUtil.getCookie("SESSION");
iframeForm.appendChild(input);
iframeForm.submit();
}
str = "";
}
} else {
for(var c=0; c<this.commandslist.length; c++) {
if(this.commandslist[c].match(new RegExp("webui-cacert (.*) serial (.*)"))) {
var certname = RegExp.$1.replace(/\"/g, '');
showWarning = this.isWebServerNeedRestart(certname, false);
}
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+this.commandslist[c]);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
this.errlist[this.errlist.length] = "<font color='red'>"+WebUtil.isError(dataNode) + "</font>";
}
}
this.showResult(this.errlist, str, showWarning);
}
}
this.showResult = function (errlist, str, showWarning) {
if(errlist.length == 0) {
var eMsg = "<font color='blue'>Configuration is Updated Successfully.</font>";
if(showWarning) {
eMsg = eMsg + str;
WebUtil.stopWait();
var vm = document.getElementById("result");
vm.innerHTML = eMsg;
} else {
this.getHeaderHTML(eMsg);
}
} else {
WebUtil.stopWait();
this.errlist=errlist;
this.dispError();
}
}
this.usercommands = function(isView)
{
this.commandslist = new Array();
this.errlist      = new Array();
var userType = document.getElementsByName("userType");
var baseCmd  = "";
if (userType.length != 1) {
for(var a=0; a<userType.length; a++)
if(userType[a].checked) break;
} else {
var a = 0;
}
var isDisabled = document.getElementsByName('username')[0].disabled;
var username = JsspCore.trim((document.getElementsByName('username')[0]).value);
if(!isDisabled && (!username || username.length == 0 || WebUtil.isInvalidStr(username))) {
this.errlist[this.errlist.length] = "Invalid Username.";
return;
} else {
if(username == "passwd" || username == "root" ||
username == "serial" || username == "arubasecretadmin" ||
username == "nobody") {
alert("User: "+username+" is not permitted.");
return;
}
}
if(userType[a].value == "reg") {
var passwd=JsspCore.trim((document.getElementsByName('passwd')[0]).value);
var cpasswd=JsspCore.trim((document.getElementsByName('confirmpasswd')[0]).value);
var role=(document.getElementsByName('upassRole')[0]).value;
if(!passwd) {
this.errlist[this.errlist.length] = "Invalid Password.";
return;
} else {
if(passwd.length < 6) {
this.errlist[this.errlist.length] = "Password has to be at least 6 characters.";
return;
}
if(passwd != cpasswd) {
this.errlist[this.errlist.length] = "Password and Confirm Password do not match.";
return;
}
if (WebUtil.isInvalidStr(passwd)) {
this.errlist[this.errlist.length] = "Invalid Password.";
return;
}
}
if(passwd.length == 0) {
alert("Invalid Password");
return;
}
if(passwd != cpasswd) {
alert("Password do not match.");
return;
}
if(isView)
this.commandslist[this.commandslist.length] ='mgmt-user "' + username + '" "'+ role + '" ****** ';
else
this.commandslist[this.commandslist.length] = "uid="+username+"&passwd="+passwd+"&role="+role;
} else {
var webOpt  = document.getElementsByName("webCert")[0];
var extwebcert=document.getElementsByName("extWebCert")[0];
var secOpt  = document.getElementsByName("cliPubkey")[0];
var webColl = new Array("certList", "certSerialNo", "username", "webcertRole");
var secColl = new Array("pubkeyCertName","username","pubkeyRole","pubkeyRevCheckpoint");
var data = new Array();
if(webOpt.checked && !extwebcert.checked) {
baseCmd     = "mgmt-user webui-cacert ";
data = new Array();
for(var i=0; i<webColl.length; i++) {
var vm = document.getElementsByName(webColl[i])[0];
if(vm.length == 0 || vm.value == "") {
var type = "";
if(webColl[i].match("Role")) type = "Role";
else if(webColl[i].match("SerialNo")) type = "Client Certificate Serial Number";
else if(webColl[i].match("List")) type = "Trusted CA Certificate";
else ;
this.errlist[this.errlist.length] = "Invalid Input for "+type;
vm.select();
return;
}
if(webColl[i].match("SerialNo" && !extwebcert.checked)) {
if(!vm.value.match(new RegExp("^[0-9a-fA-F]+$"))) {
this.errlist[this.errlist.length] = "Invalid Input for Client Certificate Serial Number";
vm.select();
return;
}
}
data[vm.name] = JsspCore.trim(vm.value);
}
for(key in data) {
baseCmd += (key.toLowerCase().match("serialno")) ? "serial " : "";
baseCmd += "\""+data[key] + "\" ";
}
this.commandslist[this.commandslist.length] = baseCmd;
}
if(webOpt.checked && extwebcert.checked) {
var cert=JsspCore.trim(document.getElementsByName("certList")[0].value);
this.commandslist[this.commandslist.length] = "mgmt-user webui-cacert "+cert;
}
if(secOpt.checked) {
baseCmd = "mgmt-user ssh-pubkey ";
data = new Array();
for(var j=0; j<secColl.length; j++) {
var vm = document.getElementsByName(secColl[j])[0];
if(vm.length == 0 || vm.value == "") {
var type = "";
if(secColl[j].match("CertName")) type = "Client Certificate Name";
else if(secColl[j].match("Role")) type = "Role";
if(type)
{
this.errlist[this.errlist.length] = "Invalid Input for "+type;
return;
}
}
data[vm.name] = JsspCore.trim(vm.value);
}
for(key in data) {
if( key == "pubkeyRevCheckpoint" ) {
if(data[key] &&data[key] != "none") {
baseCmd+= "rcp " + "\"" +data[key] + "\"";
}
continue;
}
baseCmd += (key.toLowerCase().match("certname")) ? "client-cert " : "";
baseCmd += "\""+data[key]+"\" ";
}
this.commandslist[this.commandslist.length] = baseCmd;
}
}
}
this.dispError = function(mode) {
var vm = document.getElementById("result");
var str = "";
for(var i=0; i<this.errlist.length; i++)
str += "<font color='red'>"+this.errlist[i]+"</font><br />";
if(vm && !mode)
vm.innerHTML = str;
else
return str;
}
this.userToggleCommands = function(srcElt) {
elt=document.getElementById('commands');
if(elt.style.display=='block')
{
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else
{
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
AccessControl.usercommands(true);
if(this.errlist.length) this.dispError();
else {
this.viewcommandlist=this.commandslist;
if(this.viewcommandlist != "")
{
for (var n = 0; n < this.viewcommandlist.length; n++)
{
tableHTML += this.viewcommandlist[n]+"<br>";
}
} else {
tableHTML += WebUtil.noChangeMsg;
}
tableHTML += "</td></tr>";
tableHTML +="</table>";
elt.innerHTML = tableHTML;
}
}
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
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
AccessControl.getCommands(true);
for (var n = 0; n < this.commands.length; n++)
{
tableHTML += this.commands[n]+"<br>";
}
}
tableHTML += "</td></tr>";
tableHTML +="</table>";
elt.innerHTML = tableHTML;
}
this.authToggleCommands = function(srcElt) {
elt=document.getElementById('commands');
if(elt.style.display=='block')
{
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else
{
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
var viewcommandlist = this.storeCommands(true);
if(viewcommandlist != "")
{
for (var n = 0; n < viewcommandlist.length; n++)
{
tableHTML += viewcommandlist[n] +"<br>";
}
}
else
tableHTML += WebUtil.noChangeMsg;
tableHTML += "</td></tr>";
tableHTML +="</table>";
elt.innerHTML = tableHTML;
}
}
}
AccessControl=new AccessControl();
function SnmpConfig()
{
this.htmltext=null;
this.oldsyslocation= "";
this.newsyslocation= "";
this.oldsyscontact="";
this.newsyscontact="";
this.oldhostname="";
this.newhostname="";
this.oldcommunity="";
this.newcommunity="";
this.oldtrapchkvalue="true";
this.newtrapchkvalue="true";
this.oldhost="";
this.newhost="";
this.olduser="";
this.newuser=new Array();
this.commandlistsnmp= "";
this.viewcommandlist="";
this.clicked =0;
this.savehostname="";
this.savesyslocation="";
this.savesyscontact ="";
this.savecommunity = "";
this.savetrapchkvalue ="";
this.fromAddHost = false;
this.fromAddUser = false;
this.defaultretrycount="3";
this.defaulttimeout="60";
this.defaultudpport="162";
this.fips_mode = WebUtil.getFipsMode();
var char_length = 4;
this.getGlobalManagementHeaderHTML = function (channel)
{
var tableHTML = "";
var choiceSnmp = "";
var choiceAccess = "";
var choiceSyslog = "";
var choiceClock = "";
if(channel == "snmp")
{
choiceSnmp = "class=active ";
}
else if ( channel == "access")
choiceAccess = "class=active ";
else if ( channel == "syslog")
choiceSyslog = "class=active ";
else if ( channel == "clock")
choiceClock = "class=active ";
tableHTML += "<UL id=tablist>";
tableHTML += "<LI id=header-1><A "+choiceSnmp+"href=\"javascript:void(SnmpConfig.getHeaderHTML())\">SNMP</A>";
tableHTML += "<LI id=header-2><A "+choiceSyslog+"href=\"javascript:void(logging.display())\">Logging</A>";
tableHTML += "<LI id=header-3><A "+choiceClock+"href=\"javascript:void(ClockConfig.show())\">Clock</A>";
tableHTML += "<LI id=header-4><A "+choiceAccess+"href=\"javascript:void(AccessControl.getHeaderHTML())\">Access Control</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
this.fillobj=function()
{
this.oldcommunity=new Array();
this.newcommunity=new Array();
this.oldhost=new Array();
this.newhost=new Array();
this.newuser=new Array();
this.olduser=new Array();
this.clicked=0;
this.oldtrapchkvalue = "true";
this.newtrapchkvalue = "true";
var xDoc = WebUtil.execXml("/screens/cmnutil/getRunningConfig.xml?"+8236);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert("Error getting SNMP Config:"+WebUtil.isError (dataNode));
return;
}
this.oldsyslocation="";
this.newsyslocation="";
this.oldsyscontact="";
this.newsyscontact="";
for(n=1;n<dataNode.childNodes.length;n++)
{
var node=JsspCore.trim(dataNode.childNodes[n].firstChild.nodeValue);
var nodeValue=node.split(' ');
if(nodeValue[0]=="syslocation")
{
var index=node.indexOf("\"");
var lindex=node.lastIndexOf("\"");
var nodeVal=node.substring(index+1, lindex);
this.oldsyslocation=nodeVal;
this.newsyslocation=nodeVal;
}
if(nodeValue[0]=="syscontact")
{
var index=node.indexOf("\"");
var lindex=node.lastIndexOf("\"");
var nodeVal=node.substring(index+1, lindex);
this.oldsyscontact=nodeVal;
this.newsyscontact=nodeVal;
}
if (nodeValue[1]=="community")
{
node.match(new RegExp(/^\s*snmp-server\s+community\s+"(.*)"\s*$/))
this.oldcommunity[this.oldcommunity.length]= RegExp.$1;
this.newcommunity[this.newcommunity.length]= RegExp.$1;
}
}
var xDoc = WebUtil.execXml("/screens/cmnutil/getRunningConfig.xml?"+8440);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert("Error getting SNMP Config:"+WebUtil.isError (dataNode));
return;
}
for(n=1;n<dataNode.childNodes.length;n++)
{
var node=JsspCore.trim(dataNode.childNodes[n].firstChild.nodeValue);
var nodeValue=node.split(' ');
if(node.indexOf("no snmp-server enable trap")!=-1)
{
this.oldtrapchkvalue = "false";
this.newtrapchkvalue = "false";
}
else if(node.indexOf("snmp-server enable trap")!=-1)
{
this.oldtrapchkvalue = "true";
this.newtrapchkvalue = "true";
}
}
this.getSnmpUserObj();
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?show snmp trap-hosts");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert("Error getting SNMP Config:"+WebUtil.isError (dataNode));
return;
}
var tableNode = dataNode.childNodes[0];
for(n=1;n<tableNode.childNodes.length;n++)
{
rec = tableNode.childNodes[n].childNodes;
var length=this.oldhost.length;
this.oldhost[length]=new Object;
this.newhost[length]=new Object;
this.oldhost[length].ip=JsspCore.trim(rec[0].firstChild.nodeValue);
this.newhost[length].ip=this.oldhost[length].ip;
var version=rec[1].firstChild.nodeValue;
if (version.match(new RegExp("SNMPv(1|2c|3)")))
{
this.oldhost[length].version=RegExp.$1;
this.newhost[length].version=this.oldhost[length].version;
}
this.oldhost[length].commstr=JsspCore.trim(rec[2].firstChild.nodeValue);
this.newhost[length].commstr=this.oldhost[length].commstr
this.oldhost[length].port=rec[3].firstChild.nodeValue;
this.newhost[length].port=this.oldhost[length].port;
this.oldhost[length].traptype=rec[4].firstChild.nodeValue;
this.newhost[length].traptype=this.oldhost[length].traptype;
this.oldhost[length].timeout=rec[5].firstChild.nodeValue;
this.newhost[length].timeout=this.oldhost[length].timeout;
this.oldhost[length].retry=rec[6].firstChild.nodeValue;
this.newhost[length].retry=this.oldhost[length].retry;
}
var xDoc1 = WebUtil.execXml("/screens/cmnutil/changeHostName.xml");
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
alert("Error in getting hostname");
return;
}
if(dataNode1 != null)
{
this.oldhostname = " ";
this.newhostname = " ";
if(dataNode1.childNodes.length && dataNode1.childNodes[0].nodeValue != null)
{
this.oldhostname = dataNode1.childNodes[0].nodeValue;
this.newhostname = dataNode1.childNodes[0].nodeValue;
}
}
}
this.getSnmpUserNode = function() {
var cmd = "show snmp user-table";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
return dataNode;
}
this.getSnmpUserObj = function() {
var node = this.getSnmpUserNode();
var row = node.getElementsByTagName("r");
for(var i=0; i<row.length; i++) {
var col = row[i].childNodes;
var user = new Object();
user.username = (col[0].hasChildNodes()) ? JsspCore.trim(WebUtil.decodeUiValue(col[0].firstChild.nodeValue)) : "";
user.aprot    = (col[1].hasChildNodes()) ? ((col[1].firstChild.nodeValue == "NONE") ? "" : col[1].firstChild.nodeValue) : "";
user.pprot    = (col[2].hasChildNodes()) ? ((col[2].firstChild.nodeValue == "NONE") ? "" : col[2].firstChild.nodeValue) : "";
user.type     = (col[3].hasChildNodes()) ? col[3].firstChild.nodeValue : "";
this.olduser[this.olduser.length] = user;
var newuser = new Object();
for(key in user)
{
newuser[key] = user[key];
}
this.newuser[this.newuser.length] = newuser;
}
}
this.changeVersion = function () {
var vsel=document.getElementsByName('version')[0];
var vm=document.getElementById('secstring');
if (parseInt(vsel.value) == 3)
{
vm.innerHTML = "SNMP V3 User";
} else {
vm.innerHTML = "Security String";
}
this.showTrapType();
}
this.showTrapType=function()
{
var vsel=document.getElementsByName('version')[0];
var vm=document.getElementById('traptype');
var vm1=document.getElementById('inform');
var vm2=document.getElementById('trapform');
if (parseInt(vsel.value)>1)
{
vm.style.display="";
this.showInform();
} else {
vm.style.display="none";
vm1.style.display="none";
vm2.style.display="none";
}
}
this.showInform=function()
{
var tsel=document.getElementsByName('traptype');
var vm=document.getElementById('inform');
var vm2=document.getElementById('trapform');
var vsel=document.getElementsByName('version')[0];
for (var i=0; i<tsel.length; i++)
{
if (tsel[i].checked)
{
if (tsel[i].value=="Trap") {
vm.style.display="none";
if(parseInt(vsel.value)==3) {
vm2.style.display="";
} else {
vm2.style.display="none";
}
} else {
vm.style.display="";
vm2.style.display="none";
}
break;
}
}
}
this.getHeaderHTML=function(err)
{
generalMgmt.fipsBuild =false;
generalMgmt.isFipsBuild();
if(generalMgmt.fipsBuild)
char_length=6;
ArciNavList.setActive("SNMP");
ArciHelper.setTitle("SNMP Configuration");
if(this.clicked==0)
{
this.fillobj();
this.clicked++;
}
this.htmltext="";
this.htmltext += WebUtil.headerWithHelp("<h2 class='sectiontitle' align='left'><em> Management > </em> SNMP</h2>", "help_basic.html#SNMP");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<table width=100%><tr><td>";
this.htmltext+="<div id='logging-config' class='genericcontainer'> ";
this.htmltext+="<div class='containerheader' align='left'><h3>System Group</h3></div>";
this.htmltext+="<table class='datatable'>" ;
if(!this.fromAddHost && !this.fromAddUser)
{
this.htmltext+="<tr align='left'> <td class='labelcell'> Host Name</td> <td> <input type ='text' name= 'hostname2' maxlength=128 size='20'  value =\"" + JsspCore.sgmlEntityEncode2(this.newhostname) + "\"></td></tr>";
this.htmltext+="<tr align='left'> <td class='labelcell'> System Contact</td> <td> <input type ='text' name= 'syscontact' maxlength=128 size='20' value =\"" + JsspCore.sgmlEntityEncode2(this.newsyscontact) + "\" ></td></tr>";
this.htmltext+="<tr align='left'> <td class='labelcell'> System Location </td> <td> <input type ='text' name= 'syslocation' maxlength=128 size='20' value =\"" + JsspCore.sgmlEntityEncode2(this.newsyslocation) + "\" ></td></tr>";
this.htmltext+="<tr align='left'> <td class='labelcell'>   Read Community Strings </td> <td> <table> <tr align='left'><td rowspan='2'><select id='community' name='community' size='4'>";
for(i=0;i<this.newcommunity.length;i++)
{
this.htmltext+="<option value='" + this.newcommunity[i] + "'>" + JsspCore.sgmlEntityEncode2(this.newcommunity[i]) + "</option>";
}
}
else
{
this.htmltext+="<tr align='left'> <td class='labelcell'> Host Name</td> <td> <input type ='text' name= 'hostname2' size='20'  maxlength=128 value =\"" + JsspCore.sgmlEntityEncode2(this.savehostname) + "\"></td></tr>";
this.htmltext+="<tr align='left'> <td class='labelcell'> System Contact</td> <td> <input type ='text' name= 'syscontact' size='20' maxlength=128 value =\"" +  JsspCore.sgmlEntityEncode2(this.savesyscontact) + "\" ></td></tr>";
this.htmltext+="<tr align='left'> <td class='labelcell'> System Location </td> <td> <input type ='text' name= 'syslocation' size='20' maxlength=128 value =\"" + JsspCore.sgmlEntityEncode2(this.savesyslocation) + "\" ></td></tr>";
this.htmltext+="<tr align='left'> <td class='labelcell'>   Read Community Strings </td> <td> <table> <tr align='left'><td rowspan='2'><select id='community' name='community' size='4'>";
for(i=0;i<this.savecommunity.length;i++)
{
this.htmltext+="<option value='" + this.savecommunity[i] + "'>" +  JsspCore.sgmlEntityEncode2(this.savecommunity[i]) + "</option>";
}
}
this.htmltext+="</select> </td> <td ><input type ='button' name='addcommunity' value='Add' class='button' onClick='SnmpConfig.addcommunity()' >" + " " + "<input type=text name='textcommunity' maxlength=128 size='11'> </td></tr> <tr align='left'><td> <input type ='button' name='deletecommunity' value='Delete' class='button' onClick='SnmpConfig.deletecommunity()' ></td> </tr></table></td></tr>";
this.htmltext+="<tr align='left'> <td class='labelcell'>Enable Trap Generation</td><td><INPUT class=radiocheckbox id=trapchk type=checkbox name=trapchk></td> </tr>" ;
this.htmltext+="<tr><td colspan=2>";
this.htmltext+="</table></div></td></tr><tr><td>";
this.htmltext+="<div class='genericcontainer'> ";
this.htmltext+="<div class='containerheader' align='left'><h3>Trap Receivers</h3></div>";
this.htmltext+="<table class='datatable zebrastrip'  >" ;
this.htmltext+="<tr > <th> IP Address </th> <th> SNMP Version</th> <th> SECURITY NAME </th><th>UDP Port </th><th>Type</th><th>Retry</th><th>Timeout</th><th> Action</th></tr>";
var rowcount=0;
for (var i=0;i<this.newhost.length;i++)
{
if(this.newhost[i]!=null)
{
var rowcolour=(rowcount%2==0) ? 'darkrow':'lightrow';
var ver='SNMPv3';;
if (this.newhost[i].version=="1")
ver='SNMPv1';
else if (this.newhost[i].version=="2c")
ver='SNMPv2c';
this.htmltext+="<TR > <td >" + this.newhost[i].ip + "</td><td>  " + ver + "</td><td> " + JsspCore.sgmlEntityEncode2(this.newhost[i].commstr) + "</td> <td> " + this.newhost[i].port + "</td>";
this.htmltext +="<TD>"+this.newhost[i].traptype+"</TD>";
this.htmltext +="<TD>"+this.newhost[i].retry+"</TD>";
this.htmltext +="<TD>"+this.newhost[i].timeout+"</TD>";
this.htmltext +="<TD class=actionscell valign='top'>";
this.htmltext +="<INPUT class=button onclick=\"SnmpConfig.deletehost("+i+")\" type=button value=\" Delete \" ";
this.htmltext +=(this.newhost[i].traptype.toLowerCase().match("mms")) ? "disabled" : "";
this.htmltext +="></TD></tr>";
rowcount++;
}
}
this.htmltext+="<tr class='datatableplaintr' align='left'><td colspan='8'><input type='button' value='Add' class='button' onClick='SnmpConfig.addhost()'> </td></tr>";
this.htmltext+="<tr class='datatableplaintr'><td><div id='SnmpServerEdit' style='display:none'>";
this.htmltext+="<div class='genericcontainer'> ";
this.htmltext+="<table class='datatable datatableplain' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr><td width=50% class='labelcell'><div align='left'>IP Address </div></td>";
this.htmltext+="<td><div align='left'><input type='text' length='15' name='ipaddr'></div> </td> </tr>";
this.htmltext+="<tr><td class='labelcell'><div align='left'> Version</div></td>";
this.htmltext+="<td><div align='left'><select name='version' size='1' onChange='SnmpConfig.changeVersion()'> <option value='1'>SNMPv1</option><option value='2c'>SNMPv2c</option><option value='3'>SNMPv3</option></select></div></td></tr>";
this.htmltext+="</table>";
this.htmltext+="<div id=traptype style='display:none'>";
this.htmltext+="<table class='datatable datatableplain' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr><td class='labelcell'width=50% ><div align='left'>Type</div></td>";
this.htmltext+="<td width=25%><div align='left'><input type=radio name=traptype value=Trap CHECKED onclick='SnmpConfig.showInform()'>Trap </div></td><td width=25%><div align='left'><input type=radio name=traptype value=Inform onclick='SnmpConfig.showInform()'> Inform</div></td> </tr>";
this.htmltext+="</table>";
this.htmltext+="</div>";
this.htmltext+="<div id=trapform style='display:none'>";
this.htmltext+="<table class='datatable datatableplain' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr ><td width=50% class='labelcell'><div align='left'> SNMP Engine ID</div> </td>";
this.htmltext+="<td><div align='left'><input type='text' length='80' name='engid' value=''></div></td> </tr>";
this.htmltext+="</table>";
this.htmltext+="</div>";
this.htmltext+="<div id=inform style='display:none'>";
this.htmltext+="<table class='datatable datatableplain' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr><td width=50% class='labelcell'><div align='left'>Retry Count</div></td>";
this.htmltext+="<td ><div align='left'><input name='retry' type=text value='" + this.defaultretrycount + "'></div></td> </tr>";
this.htmltext+="<tr><td class='labelcell'><div align='left'>Timeout Interval (sec)</div></td>";
this.htmltext+="<td ><div align='left'><input name='timeout' type=text value='" + this.defaulttimeout + "'></div></td> </tr>";
this.htmltext+="</table>";
this.htmltext+="</div>";
this.htmltext+="<table class='datatable datatableplain' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr ><td width=50% class='labelcell'><div id=\"secstring\" align='left'>Security String</div></td>";
this.htmltext+="<td><div align='left'><input type='text' maxlength=128 length='15' name='word'></div></td> </tr>";
this.htmltext+="<tr ><td class='labelcell'><div align='left'> UDP Port</div> </td>";
this.htmltext+="<td><div align='left'><input type='text' length='15' name='udpport' value="+ this.defaultudpport + "></div></td> </tr>";
this.htmltext+="<tr ><td colspan='2' align='right'><input type='button' value=' Add' class='button' onClick='SnmpConfig.addhostadd()' >&nbsp;";
this.htmltext+="<input type='button' value=' Cancel' class='button' onClick='SnmpConfig.addhostcancel()' > </td></tr>";
this.htmltext+="</table></td></tr>";
this.htmltext+="</table></div></td></tr><tr><td>";
this.htmltext+="<div id='add'> </div>";
this.htmltext+="<tr><td colspan=2>";
this.htmltext+="<div class='genericcontainer'> ";
this.htmltext+="<div class='containerheader' align='left'><h3>SNMPV3 Users</h3></div>";
this.htmltext+="<table class='datatable zebrastrip'  >" ;
this.htmltext+="<tr > <th> User </th> <th> Authentication Protocol</th><th>Privacy Protocol </th><th>Type</th><th> Action </th></tr>";
var rowcount1=0;
for (var i=0;i<this.newuser.length;i++)
{
if(this.newuser[i]!=null)
{
if(this.newuser[i].aprot == undefined)
this.newuser[i].aprot = "";
if(this.newuser[i].aprotpwd == undefined)
this.newuser[i].aprotpwd = "";
if(this.newuser[i].pprot == undefined)
this.newuser[i].pprot = "";
if(this.newuser[i].pprotpwd == undefined)
this.newuser[i].pprotpwd = "";
var rowcolour=(rowcount1%2==0) ? 'darkrow':'lightrow';
this.htmltext+="<TR > <td >" + JsspCore.sgmlEntityEncode2(this.newuser[i].username) + "</td><td>  " + this.newuser[i].aprot;
this.htmltext += "</td><td> " + this.newuser[i].pprot + "</td><td>" + this.newuser[i].type + "</td>";
this.htmltext +="<TD class=actionscell valign='top'>";
this.htmltext +="<INPUT class=button onclick=\"SnmpConfig.modifyuser("+i+")\" type=button value=\" Edit \" ";
this.htmltext += (this.newuser[i].type.toLowerCase().match("mms")) ? "disabled" : "";
this.htmltext +=">";
this.htmltext +="<INPUT class=button onclick=\"SnmpConfig.deleteuser("+i+")\" type=button value=\" Delete \" ";
this.htmltext += (this.newuser[i].type.toLowerCase().match("mms")) ? "disabled" : "";
this.htmltext +="></TD></tr>";
rowcount1++;
}
}
this.htmltext+="<tr class='datatableplaintr' align='left'><td colspan='5'><input type='button' value='Add' class='button' onClick='SnmpConfig.addUser()'> </td></tr>";
this.htmltext+="<tr class='datatableplaintr'><td><div id='snmpuseradd' style='display:none'>";
this.htmltext+="</div></td></tr>";
this.htmltext+="</table></div></td></tr>";
this.htmltext+="<tr><td>";
err = (err) ? err : "&nbsp;";
this.htmltext+=WebUtil.showApplyCommandBar(err,"SnmpConfig.ToggleCommands(this)","SnmpConfig.submit()");
this.htmltext+="</td></tr></table> </div>";
this.htmltext+="</div>";
var vm=WebUtil.show ('snmpuseradd', false);
vm = WebUtil.show ('displayArea', true);
WebUtil.stopWait();
vm.innerHTML=this.htmltext;
WebUtil.sortOptions(document.getElementsByName("community")[0]);
WebUtil.sortOptions(document.getElementsByName("version")[0]);
if(!this.fromAddHost)
{
if(this.newtrapchkvalue =="true")
document.getElementsByName('trapchk')[0].checked = true;
if(this.newtrapchkvalue =="false")
document.getElementsByName('trapchk')[0].checked = false;
}
else
{
if(this.savetrapchkvalue =="true")
document.getElementsByName('trapchk')[0].checked = true;
if(this.savetrapchkvalue =="false")
document.getElementsByName('trapchk')[0].checked = false;
}
}
this.canceladduser = function()
{
WebUtil.show('snmpuseradd',false);
}
this.addcommunity=function()
{
var textcommunity=(document.getElementsByName('textcommunity')[0]).value;
if(textcommunity=="")
alert("Pls. enter the community");
else if(textcommunity.length < char_length)
alert("Community string should be at least "+ char_length+ " characters");
else
{
var community=(document.getElementsByName('community')[0]);
community.options[community.options.length] = new Option(textcommunity,textcommunity);
(document.getElementsByName('textcommunity')[0]).value="";
}
}
this.deletecommunity=function()
{
var community=(document.getElementsByName('community')[0]);
if (community.value=="")
alert("Pls. Select the item from the combo box");
else
{
var elements = new Array();
var community = document.getElementsByName('community')[0];
for(var i=0;i<community.options.length;i++)
{
if(!community.options[i].selected)
{
elements[elements.length] = community.options[i].value;
}
}
community.options.length =0;
for(var j=0;j<elements.length;j++)
{
community.options[community.options.length] = new Option(elements[j],elements[j]);
}
}
}
this.addhost=function()
{
this.fromAddHost = true;
this.savehostname=(document.getElementsByName('hostname2')[0]).value;
this.savesyslocation=(document.getElementsByName('syslocation')[0]).value;
this.savesyscontact=(document.getElementsByName('syscontact')[0]).value;
this.savecommunity = new Array();
var community = document.getElementsByName('community')[0];
for(var i=0;i<community.options.length;i++)
{
this.savecommunity[this.savecommunity.length] = community.options[i].value;
}
if(document.getElementById('trapchk').checked)
this.savetrapchkvalue ="true";
else
this.savetrapchkvalue ="false";
var vm = WebUtil.show ('SnmpServerEdit', true);
}
this.addhostcancel=function()
{
WebUtil.show ('SnmpServerEdit', false);
}
this.addhostadd=function()
{
var ipadd = (document.getElementsByName('ipaddr')[0]).value;
var ipv4addr = WebUtil.validateIP(WebUtil.trimString(ipadd));
var ipv6addr = WebUtil.validateIPv6(WebUtil.trimString(ipadd));
if(ipv4addr.length && ipv6addr.length) {
alert("Not a Valid IPv4/IPv6 Address");
document.getElementsByName('ipaddr')[0].select();
return;
}
var version=(document.getElementsByName('version')[0]).value;
var hostword = (document.getElementsByName('word')[0]).value;
if(hostword=="")
{
alert("Please enter security string");
document.getElementsByName('word')[0].select();
return;
}else if (version != "3" && hostword.length < char_length){
alert( "Security String should be at least "+char_length+" characters." );
document.getElementsByName('word')[0].select();
return;
}else if (version == "3" && hostword.length == 0){
alert( "SNMP V3 User must be provided.");
document.getElementsByName('word')[0].select();
return;
}
var udpport = (document.getElementsByName('udpport')[0]).value;
if(isNaN(udpport) || parseInt(udpport)>65535 || parseInt(udpport)<1)
{
alert("Please enter a valid UDP Port (1-65535)");
document.getElementsByName('udpport')[0].select();
return;
}
var tsel=document.getElementsByName('traptype');
var traptype="Trap";
var retry="N/A";
var timeout="N/A";
var engid="";
for (var i=0; i<tsel.length; i++)
{
if (tsel[i].checked)
{
if (tsel[i].value=="Inform")
{
traptype=tsel[i].value;
retry = (document.getElementsByName('retry')[0]).value;
if(isNaN(retry))
{
alert("Please enter a valid Retry Count");
document.getElementsByName('retry')[0].select();
return;
}
timeout = (document.getElementsByName('timeout')[0]).value;
if(isNaN(timeout))
{
alert("Please enter a valid Timeout value (secs)");
document.getElementsByName('timeout')[0].select();
return;
}
} else if(tsel[i].value=="Trap" && version == "3") {
engid = (document.getElementsByName('engid')[0]).value;
reason = "";
var macRegExp = new RegExp("^([0-9A-Fa-f])+$");
var allZeroesRegExp = new RegExp("^([0])+$");
var allOnesRegExp = new RegExp("^([fF])+$");
if(engid == "") {
reason = "Please enter a valid SNMP engine ID";
} else if(engid.length > 24 || engid.length < 10) {
reason = "SNMP engine ID should be between 5-12 octets long (10-24 hex chars. eg. 8000052301A9FEA48)";
} else if((engid.length % 2) != 0) {
reason = "Invalid SNMP engine ID. Some hex value provided in the engine ID doesn't complete an octet. An octet is 2 characters long."
} else if(engid.match(macRegExp) == null) {
reason = "SNMP engine ID may only contain hex characters";
}
else if(engid.match(allZeroesRegExp) != null) {
reason = "Invalid SNMP engine ID. Octet values cannot be all '00'H."
} else if(engid.match(allOnesRegExp) != null) {
reason = "Invalid SNMP engine ID. Octet values cannot be all 'ff'H."
}
if(reason != "") {
alert(reason);
document.getElementsByName('engid')[0].select();
return;
}
}
}
}
var length=this.newhost.length;
this.newhost[length]=new Object;
this.newhost[length].ip=ipadd;
this.newhost[length].version=version;
this.newhost[length].commstr=hostword;
this.newhost[length].port=udpport;
this.newhost[length].traptype=traptype;
this.newhost[length].retry=retry;
this.newhost[length].timeout=timeout;
this.newhost[length].engid=engid;
SnmpConfig.getHeaderHTML();
}
this.deletehost=function(index)
{
if(!confirm("Are you sure you want to delete the trap receiver?"))
return;
this.newhost[index]=null;
this.getHeaderHTML();
}
this.addUser=function(user,index)
{
this.fromAddUser = true;
this.savehostname=(document.getElementsByName('hostname2')[0]).value;
this.savesyslocation=(document.getElementsByName('syslocation')[0]).value;
this.savesyscontact=(document.getElementsByName('syscontact')[0]).value;
this.savecommunity = new Array();
var community = document.getElementsByName('community')[0];
for(var i=0;i<community.options.length;i++)
{
this.savecommunity[this.savecommunity.length] = community.options[i].value;
}
if(document.getElementById('trapchk').checked)
this.savetrapchkvalue ="true";
else
this.savetrapchkvalue ="false";
var s="<table class='datatable datatableplain' cellspacing=0 cellpadding=10 >" ;
s+="<tr><td class='labelcell'><div align='left'>User Name </div></td>";
var uName="";
var disAble="";
if(user!=null)
{
uName=user.username;
disAble=" disabled";
}
s += "<td><div align='left'><input type='text' maxlength=128 length='15' name='username' value='" + uName
+ "' " + disAble + "></div> </td> </tr>";
var aprotocal="";
if(user!=null)
aprotocal=user.aprot;
s+="<tr ><td class='labelcell'><div align='left'>Authentication Protocol </div></td>";
s+="<td><div align='left'><select name='aprot' size='1'> <option></option>";
if(this.fips_mode == "disabled")
{
if(aprotocal=='MD5')
s+="<option value='MD5' selected='selected'>MD5</option>";
else
s+="<option value='MD5'>MD5</option>";
}
if(aprotocal=='SHA')
s+="<option value='SHA' selected='selected'>SHA</option></select></div></td> </tr>";
else
s+="<option value='SHA'>SHA</option></select></div></td> </tr>";
s+="<tr ><td class='labelcell'><div align='left'>Authentication Protocol Password </div></td>";
s+="<td><div align='left'><input type='password' maxlength=128 length='15' name='aprotpwd' onFocus='WebUtil.clearPassword(\"aprotpwd\", \"reaprotpwd\")'></div></td> </tr>";
s+="<tr ><td class='labelcell'><div align='left'>Retype Authentication Protocol Password </div></td>";
s+="<td><div align='left'><input type='password' maxlength=128 length='15' name='reaprotpwd'></div></td> </tr>";
s+="<tr ><td class='labelcell'><div align='left'>Privacy Protocol </div></td>";
var pprotocal="";
if(user!=null)
pprotocal=user.pprot;
s+="<td><div align='left'><select name='pprot' size='1'> <option></option>";
if(this.fips_mode == "disabled")
{ if(pprotocal=='DES')
s+="<option value='DES' selected='selected'>DES</option>";
else
s+="<option value='DES'>DES</option>";
}
if(pprotocal=='AES')
s+="<option value='AES' selected='selected'>AES</option></select></div></td> </tr>";
else
s+="<option value='AES'>AES</option></select></div></td> </tr>";
s+="<tr ><td class='labelcell'><div align='left'>Privacy Protocol Password </div></td>";
s+="<td><div align='left'><input type='password' maxlength=128 length='15' name='pprotpwd' onFocus='WebUtil.clearPassword(\"pprotpwd\", \"repprotpwd\")'></div></td> </tr>";
s+="<tr ><td class='labelcell'><div align='left'>Retype Privacy Protocol Password </div></td>";
s+="<td><div align='left'><input type='password' maxlength=128 length='15' name='repprotpwd'></div></td> </tr>";
if(user==null)
s+="<tr ><td colspan='2' align='right'><input type='button' value=' Add' class='button' onClick='SnmpConfig.adduseradd(-1)' >";
else
s+="<tr ><td colspan='2' align='right'><input type='button' value=' Done' class='button' onClick='SnmpConfig.adduseradd("+index+")' >";
s+="&nbsp;<input type='button' value=' Cancel' class='button' onClick='SnmpConfig.canceladduser()' > </td></tr>";
s+="</table>"
var vm=WebUtil.show ('snmpuseradd', true);
vm.innerHTML=s;
}
this.adduseradd=function(index)
{
var username = (document.getElementsByName('username')[0]).value;
var aprot=(document.getElementsByName('aprot')[0]).value;
var aprotpwdctrl = document.getElementsByName('aprotpwd')[0];
var aprotpwd = (aprotpwdctrl!=null)?aprotpwdctrl.value:null;
var aprotrepwd = (document.getElementsByName('reaprotpwd')[0]).value;
var pprot = (document.getElementsByName('pprot')[0]).value;
var pprotpwdctrl = document.getElementsByName('pprotpwd')[0];
var pprotpwd = (pprotpwdctrl!=null)?pprotpwdctrl.value:null;
var pprotrepwd = (document.getElementsByName('repprotpwd')[0]).value;
var duplicateUser = false;
if(username==null || username.length == 0)
{
alert("Please enter Username.");
return;
}
if(index==-1)
{
for (var i=0;i<this.newuser.length;i++)
{
if(this.newuser[i]!=null)
{
if(this.newuser[i].username == username)
{
duplicateUser = true;
break;
}
}
}
if(duplicateUser == true)
{
alert("User already exist");
var usr = document.getElementsByName("username")[0];
usr.select();
return;
}
}
if( (null != aprot && "" != aprot) && ("" == aprotpwd || null == aprotpwd)) {
alert("Enter valid Authentication Protocol Password");
return;
}
if (WebUtil.checkInvalidPasswd(aprotpwdctrl)) {
return;
}
if (null != aprot && "" != aprot){
if(aprotpwd.length < char_length ) {
alert( "Authentication Protocol Password should be at least "+char_length+" characters." );
return;
}else if( aprotpwd != aprotrepwd ) {
alert( "Authentication Protocol Password do not match." );
return;
}
}
if( (null == aprot || "" == aprot) && (null != pprot && "" != pprot)) {
alert("Privacy Protocol cannot be configured without valid Authentication Protocol");
return;
}
if( (null != pprot && "" != pprot) && ("" == pprotpwd || null == pprotpwd)) {
alert("Enter valid Privacy Protocol Password");
return;
}
if (WebUtil.checkInvalidPasswd(pprotpwdctrl)) {
return;
}
if(null != pprot && "" != pprot){
if( pprotpwd.length <char_length ) {
alert( "Privacy Protocol Password should be at least "+char_length+" characters." );
return;
}
if( pprotpwd != pprotrepwd ) {
alert( "Privacy Protocol Password do not match." );
return;
}
}
var length;
if(index==-1)
{
length=this.newuser.length;
this.newuser[length]=new Object;
this.newuser[length].newuser = true;
}
else
length=index;
this.newuser[length].username =username;
this.newuser[length].aprot =aprot;
this.newuser[length].aprotpwd =aprotpwd;
this.newuser[length].pprot =pprot;
this.newuser[length].pprotpwd =pprotpwd;
this.newuser[length].type = "";
SnmpConfig.getHeaderHTML();
}
this.deleteuser=function(index)
{
if(!confirm("Are you sure you want to delete the SNMPv3 User?"))
return;
this.removeElement(index,this.newuser);
this.getHeaderHTML();
}
this.modifyuser=function(index)
{
var user=this.newuser[index];
this.addUser(user,index);
}
this.fixString = function(s)
{
s=s.replace(/"/g,"\\\"");
s=escape(s);
s=s.replace(/\+/g,"%2B");
return s;
}
this.commands=function(toDisplay)
{
function validate_sysvalues(oldv, newv) {
return (oldv.length > 0 && newv.length == 0);
}
var deletecommunitys=new Array();
var addcommunitys= new Array();
this.commandlistsnmp=new Array();
var count=0;
this.newhostname =(document.getElementsByName('hostname2')[0]).value;
this.newsyslocation=(document.getElementsByName('syslocation')[0]).value;
this.newsyscontact=(document.getElementsByName('syscontact')[0]).value;
this.newhostname=(document.getElementsByName('hostname2')[0]).value;
if (validate_sysvalues(this.oldsyslocation,this.newsyslocation)) {
alert("Please enter the value of syslocation");
document.getElementsByName('syslocation')[0].focus();
return;
}
if (validate_sysvalues(this.oldsyscontact,this.newsyscontact)) {
alert("Please enter the value of syscontact");
document.getElementsByName('syscontact')[0].focus();
return;
}
if((typeof(this.oldhostname)!='null' || this.oldhostname !='') && (typeof(this.newhostname)=='null' || this.newhostname =='')){
alert("Please enter the value of Host Name");
document.getElementsByName('hostname2')[0].focus();
return;
}else if(this.oldhostname!=this.newhostname)
this.commandlistsnmp[count++]="hostname \""+ this.fixString(this.newhostname)+"\"";
if(this.oldsyslocation!=this.newsyslocation)
this.commandlistsnmp[count++]="syslocation \""+ this.fixString(this.newsyslocation)+"\"";
if(this.oldsyscontact!=this.newsyscontact)
this.commandlistsnmp[count++]="syscontact \"" +
this.fixString(this.newsyscontact)+"\"";
this.newcommunity = new Array();
var community = document.getElementsByName('community')[0];
for(var i=0;i<community.options.length;i++)
{
this.newcommunity[this.newcommunity.length] = community.options[i].value;
}
for( var k=0; k<this.oldcommunity.length;k++)
{
var flag=0;
for(var j=0; j<this.newcommunity.length;j++)
{
if(this.oldcommunity[k]==this.newcommunity[j])
flag=1;
}
if(flag==0)
deletecommunitys[deletecommunitys.length]=this.oldcommunity[k];
}
for( var k=0; k<this.newcommunity.length;k++)
{
var flag=0;
for(var j=0; j<this.oldcommunity.length;j++)
{
if(this.newcommunity[k]==this.oldcommunity[j])
flag=1;
}
if(flag==0)
addcommunitys[addcommunitys.length]=this.newcommunity[k];
}
for(var i=0; i<addcommunitys.length;i++)
this.commandlistsnmp[count++]="snmp-server community \"" + WebUtil.fixpasswdCMD(addcommunitys[i])+"\"";
for(var i=0;i<deletecommunitys.length;i++)
this.commandlistsnmp[count++]="no snmp-server community \"" + WebUtil.fixpasswdCMD(deletecommunitys[i])+"\"";
if(document.getElementById('trapchk').checked)
this.newtrapchkvalue ="true";
else
this.newtrapchkvalue ="false";
if(this.newtrapchkvalue != this.oldtrapchkvalue)
{
if(document.getElementById('trapchk').checked)
this.commandlistsnmp[count++]="snmp-server enable trap";
else
this.commandlistsnmp[count++]="no snmp-server enable trap";
}
for(var i=0;i<this.oldhost.length;i++)
{
var version= this.oldhost[i].version;
if(this.newhost[i]==null)
{
this.commandlistsnmp[count++]="no snmp-server host \""+ this.oldhost[i].ip+"\" "+ " version "+ version + " \"" + this.fixString(this.oldhost[i].commstr)+"\" udp-port " + this.oldhost[i].port;
}
}
for(var i=0;i<this.newuser.length;i++)
{
for (var j=0;j<this.olduser.length; j++){
if (this.newuser[i].username == this.olduser[j].username){
if (this.newuser[i].aprot != this.olduser[j].aprot && this.newuser[i].aprot == ""){
this.commandlistsnmp[count++]= "snmp-server user \"" + this.fixString(this.newuser[i].username)+"\"";
}else if(this.newuser[i].aprot == this.olduser[j].aprot && this.newuser[i].pprot != this.olduser[j].pprot &&
this.newuser[i].pprot==""){
cmd= "snmp-server user \"" + this.fixString(this.newuser[i].username)+"\" "+ "auth-prot " + this.newuser[i].aprot+ " \"";
cmd3="\"";
var finalCmd = (toDisplay) ? cmd + "*******" + cmd3 : cmd + this.fixString(this.newuser[i].aprotpwd) +cmd3;
this.commandlistsnmp[count++]= finalCmd;
}
else if (this.newuser[i].pprot != this.olduser[j].pprot && this.newuser[i].pprotpwd != ""){
cmd= "snmp-server user \"" + this.fixString(this.newuser[i].username)+"\" "+ "auth-prot " + this.newuser[i].aprot+ " \"";
cmd2="\" "+ " priv-prot " + this.newuser[i].pprot+" \"";
cmd3="\"";
var finalCmd = (toDisplay) ? cmd + "******"+ cmd2 + "******" + cmd3 : cmd + this.fixString(this.newuser[i].aprotpwd) + cmd2 + this.fixString(this.newuser[i].pprotpwd) + cmd3;
this.commandlistsnmp[count++]= finalCmd;
}
else if(this.newuser[i].aprot != this.olduser[j].aprot && this.newuser[i].aprotpwd != "" && this.newuser[i].pprot =="")
{ cmd= "snmp-server user \"" + this.fixString(this.newuser[i].username)+"\" "+ "auth-prot " + this.newuser[i].aprot+ " \"";
cmd3="\"";
var finalCmd = (toDisplay) ? cmd + "*******" + cmd3 : cmd + this.fixString(this.newuser[i].aprotpwd) +cmd3;
this.commandlistsnmp[count++]= finalCmd;
}
else if(this.newuser[i].aprot != this.olduser[j].aprot && this.newuser[i].aprotpwd != ""){
cmd= "snmp-server user \"" + this.fixString(this.newuser[i].username)+"\" "+ "auth-prot " + this.newuser[i].aprot+" \"";
cmd2="\" "+ " priv-prot " + this.newuser[i].pprot+" \"";
cmd3="\"";
var finalCmd = (toDisplay) ? cmd + "******"+ cmd2 + "******" + cmd3 : cmd + this.fixString(this.newuser[i].aprotpwd) + cmd2 + this.fixString(this.newuser[i].pprotpwd) + cmd3;
this.commandlistsnmp[count++]= finalCmd;
}else if(this.newuser[i].aprot == this.olduser[j].aprot && this.newuser[i].pprot == this.olduser[j].pprot){
if(this.newuser[i].aprotpwd != "" && this.newuser[i].pprotpwd != "")
{ cmd= "snmp-server user \"" + this.fixString(this.newuser[i].username)+"\" "+ "auth-prot " + this.newuser[i].aprot +" \"";
cmd2="\" "+ " priv-prot " + this.newuser[i].pprot+" \"";
cmd3="\"";
var finalCmd = (toDisplay) ? cmd +"******"+ cmd2 + "******" + cmd3 : cmd + this.fixString(this.newuser[i].aprotpwd) + cmd2 + this.fixString(this.newuser[i].pprotpwd) + cmd3;
this.commandlistsnmp[count++]= finalCmd;}
if(this.newuser[i].aprotpwd != "" && this.newuser[i].pprotpwd == "")
{cmd= "snmp-server user \"" + this.fixString(this.newuser[i].username)+"\" "+ "auth-prot " + this.newuser[i].aprot+ " \"";
cmd3="\"";
var finalCmd = (toDisplay) ? cmd + "*******" + cmd3 : cmd + this.fixString(this.newuser[i].aprotpwd) +cmd3;
this.commandlistsnmp[count++]= finalCmd;
}
}
}
}
}
for(var i=this.oldhost.length;i<this.newhost.length;i++)
{
if(this.newhost[i]!=null)
{
var ipv4addr = WebUtil.validateIP(WebUtil.trimString(this.newhost[i].ip));
var ipv6addr = WebUtil.validateIPv6(WebUtil.trimString(this.newhost[i].ip));
if(ipv4addr.length && ipv6addr.length) {
var clrs = "red";
this.getResult(flagip,clrs);
document.body.style.cursor = "auto";
return;
}
var version= this.newhost[i].version;
var informstr="";
if (this.newhost[i].traptype=="Inform")
{
informstr="inform interval "+this.newhost[i].timeout;
informstr+=" retrycount "+this.newhost[i].retry;
}
if (version == "3" && this.newhost[i].traptype=="Trap") {
informstr+=" engine-id " + this.newhost[i].engid;
}
this.commandlistsnmp[count++]= "snmp-server host \"" + this.newhost[i].ip+"\" "+ " version " + version+ " \"" + this.fixString(this.newhost[i].commstr)+"\"  udp-port " + this.newhost[i].port + " " + informstr;
}
}
for( var k=0; k<this.olduser.length;k++)
{
var flag=0;
for(var j=0; j<this.newuser.length;j++)
{
if(this.olduser[k].username == this.newuser[j].username)
flag=1;
}
if(flag==0)
this.commandlistsnmp[count++]= "no snmp-server user \"" + this.fixString(this.olduser[k].username)+"\"";
}
for( var k=0; k<this.newuser.length;k++){
if(this.newuser[k].newuser == true){
if (this.newuser[k].pprot != ""){
cmd= "snmp-server user \"" + this.fixString(this.newuser[k].username)+"\" "+ "auth-prot " + this.newuser[k].aprot+ " \"";
cmd2="\" "+ " priv-prot " + this.newuser[k].pprot+" \"";
cmd3="\"";
var fcmd = (toDisplay) ? cmd + "*******"+ cmd2 + "********" + cmd3 : cmd + this.fixString(this.newuser[k].aprotpwd) + cmd2 + this.fixString(this.newuser[k].pprotpwd)+cmd3;
this.commandlistsnmp[count++]= fcmd;
}else if (this.newuser[k].aprot != ""){
cmd= "snmp-server user \"" + this.fixString(this.newuser[k].username)+"\" "+ "auth-prot " + this.newuser[k].aprot+ " \"";
cmd3="\"";
var fcmd = (toDisplay) ? cmd + "*******" + cmd3 : cmd + this.fixString(this.newuser[k].aprotpwd) +cmd3;
this.commandlistsnmp[count++]= fcmd;
}else if(this.newuser[k].aprot == "" ){
this.commandlistsnmp[count++]= "snmp-server user \"" + this.fixString(this.newuser[k].username)+"\"";
}
}
}
}
this.submit=function()
{
this.commands(false);
var errstr='';
this.fromAddHost=false;
if (ArciHelper.isReadOnlyUser()) {
alert("You don't have permission to apply configuration changes to this page");
this.fillobj();
this.getHeaderHTML("<font color='red'>You don't have permission to apply configuration changes to this page</font>");
return ;
}
else {
for (var n = 0; n < this.commandlistsnmp.length; n++)
{
var xDoc = null;
if (this.commandlistsnmp[n].match(/^hostname/)) {
xDoc =
WebUtil.execXml (WebUtil.execFPCliCommandXml + "?"+this.commandlistsnmp[n]);
}
xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?"+this.commandlistsnmp[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
var err=WebUtil.isError (dataNode);
if (err)
{
errstr+="Error occurred while executing CLI command :" +this.commandlistsnmp[n]+" : "+err+"<p>";
}
}
if(errstr == "")
{
this.fillobj();
this.getHeaderHTML("<font color='blue'>Operation Performed Successfully</font>");
return;
}
else
{
this.fillobj();
this.getHeaderHTML("<font color='red'>"+errstr+"</font>");
}
}
}
this.cancel=function()
{
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=" ";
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
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
SnmpConfig.commands(true);
this.viewcommandlist=this.commandlistsnmp;
if(this.viewcommandlist != "")
{
for (var n = 0; n < this.viewcommandlist.length; n++)
{
var z = this.viewcommandlist[n];
z = unescape(z);
z = z.replace(/</g,"&lt;");
z = z.replace(/>/g,"&gt;");
tableHTML += z+"<br>";
}
}
tableHTML += "</td></tr>";
tableHTML +="</table>";
elt.innerHTML = tableHTML;
}
}
this.getResult = function(res,clr)
{
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td><font color='"+clr+"'>"+res+"</font>";
tableHTML += "</td></tr>";
tableHTML +="</table>";
var result = document.getElementById('result');
result.innerHTML = tableHTML;
}
this.removeElement = function(elementnr,array)
{
for (var i=elementnr;i<array.length;i++) {
array[i] = array[i + 1];
}
array.length=array.length-1;
}
}
SnmpConfig = new SnmpConfig();
function facObj(facName,facVal,desc,parent,stype) {
this.facName=facName;
this.facVal=facVal;
this.desc=desc;
this.parent=parent;
this.stype=stype;
this.oval="N/A";
this.nval="N/A";
this.buildCommands = function () {
var cmds=new Array();
if (this.oval!=this.nval) {
if (this.nval=="N/A") {
cmd="no logging level "+this.oval+" ";
} else {
cmd="logging level "+this.nval+" ";
}
if (this.parent!=null)
cmd += this.parent + " subcat ";
cmd += this.facName;
cmds.push(cmd);
}
return cmds;
}
}
function Logging(name)
{
this.name=name;
this.mode=null;
this.loggingserveraddr ="";
this.newloggingserveraddr ="";
this.loggingfacility = "";
this.loggingfacilities = new Array("local0","local1","local2","local3","local4","local5","local6","local7");
this.loggingSeverity = new Array("emergencies","alerts","critical","errors","warnings","notifications","informational","debugging");
this.enumSType = new Array();
this.facilities = new Array();
this.debugfacilities = new Array();
this.dprocesses = new Array();
this.processes = new Array();
this.processes["ap_stm"] = new facObj("ap_stm", 000, "Logging for Station Management on the Access Points Connected to the switch");
this.processes["errorlog"] = new facObj("errorlog", 000, "Logging for System errors or critical information");
this.processes["sapd"] = new facObj("sapd", 000, "Logging for SAPD on the Access Points Connected to the switch");
this.processes["audittrail"] = new facObj("audittrail", 000, "Logging for Audit Trail");
this.subcat = new Array();
this.tbl=null;
this.indent="&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
this.selectList = new Array();
this.srvheader=new Array("IP Address", "Category", "Logging Facility", "Severity", "Format","Source Interface Vlan");
this.dheader  = new Array("Facility Type", "Value", "Level", "Sub Category", "Process" );
this.nDebug = new Array();
this.tikSymbol = "<img src='/images/checkmark.jpg' />";
this.sortList = new Array();
this.configuredVlan = new Array();
this.init = function () {
this.configuredVlan = WebUtil.getConfiguredVlan(true);
this.configuredVlan.push("N/A");
var xDoc =
WebUtil.execXml("/screens/cmnutil/loginfo.xml");
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if ( WebUtil.isError(dataNode) != null )
{
alert ("Error getting logging structure information:" +
WebUtil.isError (dataNodels));
return;
}
var buf ="";
for(var i=0; i < dataNode.childNodes.length; i++)
{
if (dataNode.childNodes[i].getAttribute('tn')=="arubaFacilities") {
tableNode = dataNode.childNodes[i];
for (var j=1; j<tableNode.childNodes.length; j++) {
name = tableNode.childNodes[j].childNodes[0].firstChild.nodeValue;
val = tableNode.childNodes[j].childNodes[1].firstChild.nodeValue;
desc = tableNode.childNodes[j].childNodes[3].firstChild.nodeValue;
isT = tableNode.childNodes[j].childNodes[4].firstChild.nodeValue;
isD = tableNode.childNodes[j].childNodes[5].firstChild.nodeValue;
this.processes[name]=new facObj(name,val,desc);
if (isD=="0" && isT=="0") {
this.facilities[name]=new facObj(name,val,desc);
} else if (isD=="1" && isT=="0") {
} else {
this.dprocesses[name]=new facObj(name, val, desc);
}
}
} else if (dataNode.childNodes[i].getAttribute('tn')=="arubaSubCat") {
tableNode = dataNode.childNodes[i];
for (var j=1; j<tableNode.childNodes.length; j++) {
fac = tableNode.childNodes[j].childNodes[0].firstChild.nodeValue;
name = tableNode.childNodes[j].childNodes[1].firstChild.nodeValue;
val = tableNode.childNodes[j].childNodes[2].firstChild.nodeValue;
desc = tableNode.childNodes[j].childNodes[3].firstChild.nodeValue;
facName = "";
for (k in this.facilities) {
if (this.facilities[k].facVal==fac) {
facName = this.facilities[k].facName;
break;
}
}
if (this.subcat[fac]==null) {
this.subcat[fac]=new Array();
}
this.subcat[fac][name]=new facObj(name,val,desc,facName);
}
} else if (dataNode.childNodes[i].getAttribute('tn')=="arubaDebugFacilities") {
tableNode = dataNode.childNodes[i];
for (var j=1; j<tableNode.childNodes.length; j++) {
name = tableNode.childNodes[j].childNodes[0].firstChild.nodeValue;
desc = tableNode.childNodes[j].childNodes[1].firstChild.nodeValue;
val = tableNode.childNodes[j].childNodes[2].firstChild.nodeValue;
stype = tableNode.childNodes[j].childNodes[3].firstChild.nodeValue;
this.debugfacilities[name]=new facObj(name,val,desc,null,stype);
}
} else if (dataNode.childNodes[i].getAttribute('tn')=="sKeyTypes_e") {
tableNode = dataNode.childNodes[i];
for (var j=1; j<tableNode.childNodes.length; j++) {
name = tableNode.childNodes[j].childNodes[0].firstChild.nodeValue;
val = tableNode.childNodes[j].childNodes[1].firstChild.nodeValue;
this.enumSType[val]=name;
}
}
}
}
this.getLoggingLevelData = function () {
var xDoc = WebUtil.execXml ("/screens/cmnutil/execFPCliCommand.xml"+"?show logging level verbose");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if(WebUtil.isError (dataNode))
{
alert ("Error getting logging levels");
return;
}
for (f in this.subcat) {
for (s in this.subcat[f]) {
this.subcat[f][s].oval = "N/A";
this.subcat[f][s].nval = "N/A";
}
}
var tableNode=dataNode.childNodes[1].childNodes[0];
for(var i=1;i<tableNode.childNodes.length; i++)
{
rowData = tableNode.childNodes[i];
fac = this.facilities[rowData.childNodes[0].firstChild.nodeValue];
if (fac!=null) {
subcatVal = rowData.childNodes[2].firstChild.nodeValue;
if (subcatVal != "N/A") {
subcat = this.subcat[fac.facVal][subcatVal];
if (subcat != null) {
subcat.oval = rowData.childNodes[1].firstChild.nodeValue;
subcat.nval = subcat.oval;
}
} else {
fac.oval = rowData.childNodes[1].firstChild.nodeValue;
fac.nval = fac.oval;
}
}
}
}
this.getLoggingServerData = function () {
var xDoc = WebUtil.execXml ("/screens/cmnutil/execFPCliCommand.xml?show logging facility");
this.configuredVlan = WebUtil.getConfiguredVlan(true);
this.configuredVlan.push("N/A");
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
alert ("Error getting Running config information:" +
WebUtil.isError (dataNode));
return;
}
for(var z=0;z < dataNode.childNodes.length;z++)
{
var logfac ="";
if(dataNode.childNodes[z].firstChild != null) {
logfac = dataNode.childNodes[z].childNodes[0].firstChild.nodeValue;
if(logfac.match(new RegExp("Remote Logging Facility is (.*)")))
{
this.loggingfacility = RegExp.$1;
}
}
}
var xDocls = WebUtil.execXml ("/screens/cmnutil/execCommandReturnResult.xml"+"?show logging server");
var dataNodels = null;
if (xDocls != null)
{
dataNodels = WebUtil.getResult (xDocls);
}
if ( WebUtil.isError(dataNodels) != null )
{
alert ("Error getting Running config information:" +
WebUtil.isError (dataNodels));
return;
}
this.loggingserveraddr = new Array();
tables=dataNodels.childNodes;
var logServer="",
hasTable=false,
sourceInterface = "";
var tempIP = "";
var tempSI = "";
for(var i=0; i<tables.length; i++)
{
if (tables[i].nodeName=="data") {
sourceInterface = "";
tempSI = "";
var serverip = null;
if (tables[i].firstChild!=null)
serverip=tables[i].firstChild.nodeValue;
if (serverip!=null && serverip.match(new RegExp("Remote Server:(.*)"))) {
logServer = JsspCore.trim(RegExp.$1);
logServer = logServer.split(",");
hasTable=false;
if(logServer[1]){
sourceInterface =logServer[1].split(":")[1];
tempIP = logServer[0];
tempSI = logServer[1].split(":")[1].trim();
}
else{
sourceInterface = "";
}
logServer =logServer[0];
} else if (!hasTable){
var row = new Array();
row["IP Address"]=logServer;
row["Category"]="";
row["Logging Facility"]="";
row["Severity"]="";
row["Format"]="";
this.loggingserveraddr.push(row);
}
} else if (tables[i].nodeName=="t") {
hasTable = true;
rowData = tables[i].childNodes;
for (var j=1; j<rowData.length; j++) {
var row = new Array();
locfac=rowData[j].childNodes[0].firstChild.nodeValue;
remfac=rowData[j].childNodes[2].firstChild.nodeValue;
severit=rowData[j].childNodes[1].firstChild.nodeValue;
cefFormat = (rowData[j].childNodes[3].firstChild.nodeValue.toLowerCase() == "enabled")?1:0;
rfcFormat = (rowData[j].childNodes[4].firstChild.nodeValue.toLowerCase() == "enabled")?1:0;
row[this.srvheader[5]] = tempSI;
sourceInterface = "";
row[this.srvheader[0]]=logServer;
row[this.srvheader[1]]=locfac;
row[this.srvheader[2]]=remfac;
row[this.srvheader[3]]=severit;
row[this.srvheader[4]]="";
if(cefFormat){
row[this.srvheader[4]]="CEF";
}
if(rfcFormat){
row[this.srvheader[4]]="RFC 3164";
}
this.loggingserveraddr.push(row);
}
}
}
flags = new Array();
flags['add']=true;
flags['modify']=true;
flags['delete']=true;
addable = new Array (true, true, true, true,true);
handler = new Array(logging.onEditRow);
handler['modify']="logging.onEditRow";
handler['delete']="logging.onDelRow";
handler['add']="";
handler['cancel']="";
this.sortList["newfac"] = true;
this.sortList["newlogfac"] = true;
this.tbl=new lightTableObj("logServer", "master", this.srvheader, flags, handler, addable, this.loggingserveraddr );
this.tbl.evtHandler=this;
}
this.onCancel = function () {
if( this.tbl.tableObj.id == "debugLog" ) this.displayDiagnosticDebug();
else this.displayServer();
}
this.onDelRow = function (index) {
if( !confirm( "Are you sure you want to delete?" ) ) return;
this.tbl.delRow(index);
if( this.tbl.tableObj.id == "debugLog" ) this.displayDiagnosticDebug();
else this.displayServer();
}
this.onEditRow = function (index) {
var vm = document.getElementById("logServer").getElementsByTagName("tr");
var dataArr = this.tbl.getData()[index];
var column = vm[index].getElementsByTagName("td");
var check = WebUtil.validateIPv6(dataArr['IP Address']) == "" ?"IPv6":"IPv4";
var ipv4select=check =="IPv4"?"selected":"";
var ipv6select=check =="IPv6"?"selected":"";
column[0].innerHTML ="<select id='loggingIpType"+index+"'  onchange='logging.ipAddressTypeCheck("+index+")'><option "+ipv4select+">IPv4</option><option "+ipv6select+">IPv6</option></select>";
column[0].innerHTML += "<input type=text style='width:120px' name='newip"+index+"'  value='"+dataArr['IP Address']+"'>";
var catogry=dataArr['Category'];
var cStr="<select name='newfac"+index+"' ";
cStr+= "onchange='logging.changefac(this,true)'>";
cStr+= "<option value=''>N/A</option>";
var i;
for (i in this.facilities)
{
var selected="";
if(catogry==this.facilities[i].facName)
selected="selected";
cStr+= "<option value='"+this.facilities[i].facName+"' "+selected+">";
cStr+= this.facilities[i].facName;
cStr+= "</option>";
}
for (i in this.debugfacilities) {
if(this.debugfacilities[i].facName == 'bssid-debug' ||this.debugfacilities[i].facName =='essid-debug')
continue;
var selected="";
if(catogry==this.debugfacilities[i].facName)
selected="selected";
cStr += "<option value='"+this.debugfacilities[i].facName+"' "+selected+">";
cStr += this.debugfacilities[i].facName;
cStr += "</option>";
}
column[1].innerHTML =cStr ;
var facility=dataArr['Logging Facility'];
var d="";
if(catogry==""||catogry=="N/A")
d="DISABLED";
var fStr="<select name='newlogfac"+index+"' "+d+">";
fStr+= "<option value=''>N/A</option>";
for (var i=0; i<this.loggingfacilities.length; i++)
{
var selected="";
if(facility==this.loggingfacilities[i])
selected="selected";
fStr += "<option value='"+this.loggingfacilities[i]+"' "+selected+">";
fStr += this.loggingfacilities[i];
fStr+= "</option>";
}
column[2].innerHTML = fStr;
var severity=dataArr['Severity'];
var SevStr="<select name='newlogSev"+index+"'>";
SevStr+= "<option value=''>N/A</option>";
for (var j=0; j<this.loggingSeverity.length; j++) {
var selected="";
if(severity==this.loggingSeverity[j])
selected="selected";
SevStr+= "<option value='"+this.loggingSeverity[j]+"' "+selected+">";
SevStr+= this.loggingSeverity[j];
SevStr+= "</option>";
}
SevStr+= "</select>";
column[3].innerHTML = SevStr;
var cefFormatStatus = "",
rfcFormatStatus = "",
sourceInterfaceVar = "";
if(dataArr['Format']== "CEF"){
cefFormatStatus="checked";
}
else if(dataArr['Format'] == "RFC 3164"){
rfcFormatStatus ="checked";
}
var cefFormatStr = "<input type = 'checkbox' "+cefFormatStatus+" id = 'newlogcefformat"+index+"' "+"onchange='logging.FormatCheck(1,"+index+")'"+"></input>";
var rfcFormatStr = "<input type = 'checkbox' "+rfcFormatStatus+" id = 'newlogrfcformat"+index+"' "+"onchange='logging.FormatCheck(2,"+index+")'"+"></input>";
column[4].innerHTML = cefFormatStr+"CEF"+rfcFormatStr+"RFC 3164";
sourceInterfaceVar = "<select id='editSourceInterface"+index+"''>";
for (var i = this.configuredVlan.length - 1; i >= 0; i--) {
var selected = dataArr['Source Interface Vlan'].trim() == this.configuredVlan[i] ? "selected" : "";
var optionValue = this.configuredVlan[i] != "N/A" ? +this.configuredVlan[i]:"";
sourceInterfaceVar += "<option value='"+optionValue+"'"+selected+">"+this.configuredVlan[i]+"</option>";
}
sourceInterfaceVar += "</select>";
column[5].innerHTML = sourceInterfaceVar;
column[6].innerHTML = "<input type='button' class='button' value=' Update ' onClick='logging.onUpdateRow("+index+")'> <input type='button' class='button' value=' Cancel ' onClick='logging.updateCancel("+index+")' >";
document.getElementById("newlogrfcformat"+index).disabled = (check == "IPv6") ? true:false;
}
this.updateCancel = function(index){
var vm = document.getElementById("logServer").firstChild;
var vmchilds =vm.childNodes;
for(var i=0;i<6;i++){
vmchilds[index].childNodes[i].innerHTML = this.tbl.getData()[index][this.srvheader[i]];
}
vmchilds[index].childNodes[6].innerHTML = '<input type="button" class="button" value=" Edit " onclick="logging.onEditRow('+index+')">&nbsp;<input type="button" class="button" value=" Delete " onclick="logging.onDelRow('+index+')">';
}
this.FormatCheck = function(type,index){
var cef = document.getElementById("newlogcefformat"+index);
var rfc = document.getElementById("newlogrfcformat"+index);
if(type == 1 && cef.checked){
rfc.checked = false;
}
if(type ==2 && rfc.checked){
cef.checked = false;
}
}
this.onUpdateRow=function(row)
{
var vm = document.getElementsByName("newip"+row)[0];
var ipType = document.getElementById("loggingIpType"+row).value;
if (ipType == "IPv4" && (WebUtil.validateIPv4(vm.value) != ""))  {
alert("invalid IPv4 Address");
vm.select();
return;
}
if (ipType == "IPv6" && (WebUtil.validateIPv6(vm.value) != ""))  {
alert("invalid IPv6 Address");
vm.select();
return;
}
var rowData=new Array();
rowData[this.srvheader[0]]=vm.value;
var vm = document.getElementsByName("newfac"+row)[0];
rowData[this.srvheader[1]]=vm.options[vm.selectedIndex].value;
var vm = document.getElementsByName("newlogfac"+row)[0];
rowData[this.srvheader[2]]=vm.options[vm.selectedIndex].value;
vm = document.getElementsByName("newlogSev"+row)[0];
rowData[this.srvheader[3]]=vm.options[vm.selectedIndex].value;
vm = document.getElementById("newlogcefformat"+row);
var vmm = document.getElementById("newlogrfcformat"+row);
rowData[this.srvheader[4]]="";
if(vm.checked){
rowData[this.srvheader[4]]="CEF";
}
if(vmm.checked){
rowData[this.srvheader[4]]="RFC 3164";
}
vm = document.getElementById("editSourceInterface"+row);
rowData[this.srvheader[5]]=vm.value;
this.tbl.getData()[row]=rowData;
for(var i=0; i<this.tbl.getData().length; i++)
{
if(this.tbl.getData()[i][this.srvheader[0]] == this.tbl.getData()[row][this.srvheader[0]])
this.tbl.getData()[i][this.srvheader[5]]=rowData[this.srvheader[5]];
this.displayUpdatedRow(i);
}
}
this.displayUpdatedRow = function (row){
var vm = document.getElementById("logServer").firstChild;
var vmchilds =vm.childNodes;
var newtr = vmchilds[row].cloneNode(true);
for(var i=0;i<6;i++){
newtr.childNodes[i].innerHTML = this.tbl.getData()[row][this.srvheader[i]];
}
newtr.childNodes[6].innerHTML ='<input type="button" class="button" value=" Edit " onclick="logging.onEditRow('+row+')">&nbsp;<input type="button" class="button" value=" Delete " onclick="logging.onDelRow('+row+')">';
vm.replaceChild(newtr,vmchilds[row]);
}
this.onAddRow = function () {
if( this.tbl.tableObj.id == "debugLog" ) {
var rowData = new Array();
var tableId = this.tbl.tableObj.id;
var dFac = document.getElementsByName("dFac")[0];
var tObjFac = document.getElementsByName("txt_"+tableId+"_"+WebUtil.rSpace(this.tbl.tableObj.header[0]))[0];
tObjFac.value = dFac.value;
rowData[this.dheader[0]] = tObjFac.value;
var dVal = document.getElementsByName("dValue")[0];
var tObjVal = document.getElementsByName("txt_"+tableId+"_"+WebUtil.rSpace(this.tbl.tableObj.header[1]))[0];
tObjVal.value = dVal.value;
rowData[this.dheader[2]] = tObjVal.value;
var dLvl = document.getElementsByName("dLevel")[0];
var tObjLvl = document.getElementsByName("txt_"+tableId+"_"+WebUtil.rSpace(this.tbl.tableObj.header[2]))[0];
tObjLvl.value = dLvl.value;
rowData[this.dheader[1]] = tObjLvl.value;
var dLvl = document.getElementsByName("dSubcat")[0];
var tObjLvl = document.getElementsByName("txt_"+tableId+"_"+WebUtil.rSpace(this.tbl.tableObj.header[3]))[0];
tObjLvl.value = dLvl.value;
rowData[this.dheader[3]] = tObjLvl.value;
var dLvl = document.getElementsByName("dProcess")[0];
var tObjLvl = document.getElementsByName("txt_"+tableId+"_"+WebUtil.rSpace(this.tbl.tableObj.header[4]))[0];
tObjLvl.value = dLvl.value;
rowData[this.dheader[4]] = tObjLvl.value;
var macRegExp = new RegExp("^[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}$");
var sRegExp  = new RegExp("SEARCH_BY_(.*)");
var searchBy = this.enumSType[this.debugfacilities[dFac.value].stype];
if( searchBy.match(sRegExp) != null ) {
var searchStr = RegExp.$1;
switch( searchStr.toLowerCase() ) {
case "name":
case "string":
if(dVal.value.length <= 0) {
alert( "Input cannot be empty." );
dVal.select();
return;
}
break;
case "mac":
if(dVal.value.match(macRegExp) == null ) {
alert( "Invalid "+searchStr );
dVal.select();
return;
}
break;
case "ip":
if(JsspCore.trim(WebUtil.validateIP(dVal.value)) != null ) {
alert( "Invalid IP Address." );
dVal.select();
return;
}
break;
case "int":
if(dVal.value.match(intRegExp) == null ) {
alert( "Invalid Integer." );
dVal.select();
return;
}
break;
}
}
this.tbl.addRow();
this.displayDiagnosticDebug();
} else {
var vm = document.getElementsByName("newip")[0];
var ipType = document.getElementById("loggingIpType").value;
if(ipType == "IPv4" && WebUtil.validateIPv4(vm.value) != ""){
alert("invalid IPv4 Address");
vm.select();
return;
}
if(ipType == "IPv6" && WebUtil.validateIPv6(vm.value) != ""){
alert("invalid IPv6 Address");
vm.select();
return;
}
var rowData=new Array();
var vm2 = document.getElementsByName("txt_"+this.tbl.tableObj.id+"_"+WebUtil.rSpace(this.tbl.tableObj.header[0]))[0];
vm2.value = vm.value;
rowData[this.srvheader[0]]=vm2.value;
var vm = document.getElementsByName("newfac")[0];
var vm2 = document.getElementsByName("txt_"+this.tbl.tableObj.id+"_"+WebUtil.rSpace(this.tbl.tableObj.header[1]))[0];
vm2.value = vm.options[vm.selectedIndex].value;
rowData[this.srvheader[1]]=vm2.value;
var vm = document.getElementsByName("newlogfac")[0];
var vm2 = document.getElementsByName("txt_"+this.tbl.tableObj.id+"_"+WebUtil.rSpace(this.tbl.tableObj.header[2]))[0];
vm2.value = vm.options[vm.selectedIndex].value;
rowData[this.srvheader[2]]=vm2.value;
vm = document.getElementsByName("newlogSev")[0];
vm2 = document.getElementsByName("txt_"+this.tbl.tableObj.id+"_"+WebUtil.rSpace(this.tbl.tableObj.header[3]))[0];
vm2.value = vm.options[vm.selectedIndex].value;
rowData[this.srvheader[3]]=vm2.value;
vm = document.getElementById("newlogcefformat");
var vmm = document.getElementById("newlogrfcformat");
vm2 = document.getElementsByName("txt_"+this.tbl.tableObj.id+"_"+WebUtil.rSpace(this.tbl.tableObj.header[4]))[0];
vm2.value = "";
if(vm.checked){
vm2.value = "CEF";
}
if(vmm.checked){
vm2.value = "RFC 3164";
}
rowData[this.srvheader[4]] = vm2.value;
vm = document.getElementById("newSourceInterface");
vm2 = document.getElementsByName("txt_"+this.tbl.tableObj.id+"_"+WebUtil.rSpace(this.tbl.tableObj.header[5]))[0];
vm2.value = vm.options[vm.selectedIndex].value;
rowData[this.srvheader[5]]=vm2.value;
newRows = this.tbl.getData();
for (var i=0; i<newRows.length; i++) {
if (this.tbl.compareRow(newRows[i],rowData)) {
alert("Entry already exists");
return;
}
}
this.tbl.addRow();
for(var i=0; i<this.tbl.getData().length; i++)
{
if(this.tbl.getData()[i][this.srvheader[0]] == document.getElementsByName("txt_"+this.tbl.tableObj.id+"_"+WebUtil.rSpace(this.tbl.tableObj.header[0]))[0].value)
this.tbl.getData()[i][this.srvheader[5]]=rowData[this.srvheader[5]];
}
this.displayServer();
}
}
this.postAddNewRow = function(txtFieldName) {
}
this.changefac = function (elt,isModify) {
var vm;
if(isModify==true)
vm=document.getElementsByName("newlogfac1")[0];
else
vm=document.getElementsByName("newlogfac")[0];
if (elt.selectedIndex==0){
vm.selectedIndex=0;
} else {
}
}
this.popSubcat = function() {
var dFacSel = document.getElementsByName("dFac")[0];
var vm = document.getElementById("subcatDiv");
var str = "";
str = "<select name='dSubcat'>";
str += "<option value=''></option>";
str += "<option value='all'>all</option>";
str += (dFacSel.value.match("user-debug")) ? "<option value='configuration'>configuration</option>" : "";
str += "</select>";
if(vm) {
vm.innerHTML = str;
}
}
this.addNewRow= function (id ) {
var buf="";
if( id == "debugLog" ) {
var key;
buf += "<table class='datatable' width='100%'><tbody>";
buf += "<tr><td width='16%'><select name='dFac' onChange='logging.popSubcat()'>";
for( key in this.debugfacilities ) {
if(key == "essid-debug" || key == "bssid-debug") continue;
buf += "<option value='"+key+"'>"+key+"</option>";
}
buf += "</select></td>";
buf += "<td width='16%'><input type='text' name='dValue' /></td>";
buf += "<td width='16%'><select name='dLevel'>";
buf += "<option value='alerts'>Alerts</option>";
buf += "<option value='critical'>Critical</option>";
buf += "<option value='debugging'>Debugging</option>";
buf += "<option value='emergencies'>Emergencies</option>";
buf += "<option value='errors'>Errors</option>";
buf += "<option value='informational'>Informational</option>";
buf += "<option value='notifications'>Notifications</option>";
buf += "<option value='warnings'>Warnings</option>";
buf += "</select></td>";
buf += "<td width='13%'><div id='subcatDiv'><select name='dSubcat'><option value=''></option><option value='all'>all</option></select></div></td>";
buf += "<td width='13%'><select name='dProcess'>";
buf += "<option value=''></option>";
for( pkey in this.dprocesses)
buf += "<option value='"+pkey+"'>"+pkey+"</option>";
buf += "</select></td>";
buf += "<td width='13%'><input type='button' class='button' value=' Add '";
buf += " onClick='logging.onAddRow()'>&nbsp;";
buf += "<input type='button' class='button' value=' Cancel '";
buf += " onClick='logging.onCancel()'></td></tr>";
buf += "</tbody></table>";
} else {
buf += "<table class='datatable' width=100%><tr>";
buf += "<td width=13%><select id='loggingIpType' onchange='logging.ipAddressTypeCheck()'><option>IPv4</option><option>IPv6</option></select>";
buf +="<input type=text style='width:110px' name='newip' value='' ></td>";
buf += "<td width=15%><select name='newfac' ";
buf += "onchange='logging.changefac(this,false)'>";
buf += "<option value=''>N/A</option>";
for (i in this.facilities) {
buf += "<option value='"+this.facilities[i].facName+"'>";
buf += this.facilities[i].facName;
buf += "</option>";
}
for (i in this.debugfacilities) {
if(this.debugfacilities[i].facName == 'bssid-debug' ||this.debugfacilities[i].facName =='essid-debug')
continue;
buf += "<option value='"+this.debugfacilities[i].facName+"'>";
buf += this.debugfacilities[i].facName;
buf += "</option>";
}
buf += "</td>";
buf += "<td width=15%><select name='newlogfac'>";
buf += "<option value=''>N/A</option>";
for (var i=0; i<this.loggingfacilities.length; i++) {
buf += "<option value='"+this.loggingfacilities[i]+"'>";
buf += this.loggingfacilities[i];
buf += "</option>";
}
buf += "</td>";
buf += "<td width=12%><select name='newlogSev'>";
buf += "<option value=''>N/A</option>";
for (var i=0; i<this.loggingSeverity.length; i++) {
buf += "<option value='"+this.loggingSeverity[i]+"'>";
buf += this.loggingSeverity[i];
buf += "</option>";
}
buf += "</td>";
buf += "<td width=13%><input type='checkbox' id='newlogcefformat' "+"onchange = 'logging.newRowFormatcheck(1)'"+" >CEF</input> <input type='checkbox' id='newlogrfcformat' "+"onchange = 'logging.newRowFormatcheck(2)'"+" >RFC 3164</input></td>"
buf += "<td width=10%>";
buf += "<td><select id='newSourceInterface'>";
for (var i = this.configuredVlan.length - 1; i >= 0; i--) {
sourceInterfaceValue = this.configuredVlan[i] != "N/A" ? this.configuredVlan[i] : "";
buf += "<option value='"+sourceInterfaceValue+"'>"+this.configuredVlan[i]+"</option>";
}
buf += "</select></td>"
buf += "<td><input type='button' class='button' value=' Add ' ";
buf += "onClick='logging.onAddRow()'";
buf += "> &nbsp; ";
buf += "<input type='button' class='button' value=' Cancel ' ";
buf += "onClick='logging.onCancel()' >";
buf += "</td>";
buf += "</tr></table>";
}
for (var i=0; i<this.tbl.tableObj.header.length; i++) {
buf += "<input type=hidden value='' name='txt_"+this.tbl.tableObj.id+"_"+WebUtil.rSpace(this.tbl.tableObj.header[i])+"'>";
}
return buf;
}
this.ipAddressTypeCheck = function(index){
if(index === undefined){
index= "";
}
var ipType=document.getElementById("loggingIpType"+index).value;
if(ipType == "IPv6"){
document.getElementById("newlogrfcformat"+index).checked = false;
document.getElementById("newlogrfcformat"+index).disabled = true;
}
else{
document.getElementById("newlogrfcformat"+index).disabled = false;
}
}
this.newRowFormatcheck = function(type){
var rfc=document.getElementById("newlogrfcformat");
var cef=document.getElementById("newlogcefformat");
if(type == 2 && rfc.checked ){
cef.checked=false;
}
if(type == 1 && cef.checked ){
rfc.checked=false;
}
}
this.getLoggingHeaderHTML = function (tabselect)
{
var tableHTML = "";
var choice1 = "";
var choice2 = "";
this.mode = tabselect;
if(tabselect == "server") {
choice1 = "class=active ";
} else if (tabselect == "level") {
choice2 = "class=active ";
}
tableHTML += "<UL id=tablist>";
tableHTML += "<LI id=header1><A "+choice1+"href=\"javascript:void(logging.displayServer())\">Servers</A>";
tableHTML += "<LI id=header2><A "+choice2+"href=\"javascript:void(logging.displayInitialLevel())\">Levels</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
this.display = function ( uMode ) {
this.init();
if( uMode == "diag_debug" ) return this.displayInitialDebug();
else return this.displayInitialServer();
}
this.getDebugData = function() {
var cmd = "show debug";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+cmd );
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
this.nDebug = new Array();
var row = dataNode.getElementsByTagName("r");
for( var i=0; i<row.length; i++ ) {
var temp = new Array();
temp[this.dheader[0]] = (row[i].childNodes[0].hasChildNodes()) ? row[i].childNodes[0].childNodes[0].nodeValue : "";
temp[this.dheader[2]] = (row[i].childNodes[1].hasChildNodes()) ? row[i].childNodes[1].childNodes[0].nodeValue : "";
temp[this.dheader[1]] = (row[i].childNodes[2].hasChildNodes()) ? row[i].childNodes[2].childNodes[0].nodeValue : "";
temp[this.dheader[3]] = (row[i].childNodes[3].hasChildNodes()) ? row[i].childNodes[3].childNodes[0].nodeValue : "";
temp[this.dheader[4]] = (row[i].childNodes[4].hasChildNodes()) ? row[i].childNodes[4].childNodes[0].nodeValue : "";
this.nDebug.push(temp);
}
flags = new Array();
flags['add']=true;
flags['modify']=false;
flags['delete']=true;
addable = new Array (true, true, true, true,true);
handler = new Array();
handler['modify']="";
handler['delete']="logging.onDelRow";
handler['add']="";
handler['cancel']="";
this.sortList["dFac"] = true;
this.sortList["dLevel"] = true;
this.tbl=new lightTableObj("debugLog", "master", this.dheader, flags, handler, addable, this.nDebug )
this.tbl.evtHandler=this;
}
this.showDebugData = function() {
var nDebug = this.nDebug;
var str    = "";
str = "<div class='genericcontainer'>";
str += "<table class='datatable'><tbody>";
str += "<th>Type</th><th>Value</th><th>Level</th><th>Actions</th>";
for( var i=0; i<nDebug.length; i++ ) {
str += "<tr><td>"+nDebug[i].facility+"</td>";
str += "<td>"+nDebug[i].dbgvalue+"</td>";
str += "<td>"+nDebug[i].level+"</td>";
str += "<td><input type='button' class='button' value='Delete' onClick='logging.deleteDebug()' /></td></tr>";
}
str += "</tbody></table>";
str += "</div>";
return str;
}
this.displayInitialDebug = function(errstr, clr) {
this.getDebugData();
this.displayDiagnosticDebug(errstr, clr);
}
this.displayDiagnosticDebug = function( msg, clr ) {
ArciNavList.setActive("DbgLog");
ArciHelper.setTitle("Debug Config");
var dispMsg = (msg) ? "<font color='"+clr+"'>"+msg+"</font>" : "&nbsp;";
var tableHTML = "";
tableHTML = "<h2 class='sectiontitle'><em>Network ></em> Debug Config</h2>";
tableHTML += "<div class='genericcontainer'>";
tableHTML += this.tbl.show();
tableHTML += WebUtil.showApplyCommandBar( dispMsg, "logging.ToggleCommands(this)", "logging.onApply()" );
tableHTML += "</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
}
this.displayInitialServer = function (errstr, clr) {
this.getLoggingServerData();
this.displayServer(errstr, clr);
}
this.displayServer = function(errstr,clr)
{
ArciNavList.setActive("Logging");
ArciHelper.setTitle("Logging Configuration");
var tableHTML = "";
tableHTML += WebUtil.headerWithHelp("<h2 class='sectiontitle' align='left'><em> Management > </em> Logging Servers</h2>", "help_basic.html#LoggingServer");
tableHTML +=this.getLoggingHeaderHTML("server");
tableHTML +="<div id='tabcontentscontainer'>";
tableHTML +="<DIV id=loggingfacility class='genericcontainer'>";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>Logging Facility</H3></DIV>";
tableHTML +="<table class='datatable'><tbody>";
tableHTML +="<TR align=left ><TD class='labelcell'>Logging Facility</TD>";
tableHTML +="<TD><SELECT name='logfac' >";
for (var i=0; i<this.loggingfacilities.length; i++)
{
tableHTML += "<OPTION value=\""+this.loggingfacilities[i]+"\"";
if (this.loggingfacility == this.loggingfacilities[i])
tableHTML += "SELECTED";
tableHTML += ">" + this.loggingfacilities[i] + "</OPTION>";
}
tableHTML +="</TBODY></TABLE></DIV>";
tableHTML +="<DIV id=loggingserver>";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>Logging Servers</H3></DIV>";
tableHTML += this.tbl.show();
if (errstr==null || errstr=="") {
errstr="&nbsp";
} else {
errstr="<font color='"+clr+"'>"+errstr+"</font>";
}
tableHTML +=WebUtil.showApplyCommandBar(errstr,"logging.ToggleCommands(this)","logging.onApply()");
tableHTML +="</DIV>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
WebUtil.sortOptions(document.getElementsByName("logfac")[0]);
}
this.displayInitialLevel = function (errstr, clr) {
this.getLoggingLevelData();
this.displayLevel(errstr, clr);
}
this.displayLevel = function(errstr, clr)
{
ArciNavList.setActive("Logging");
ArciHelper.setTitle("Logging Configuration");
var tableHTML = "";
tableHTML += WebUtil.headerWithHelp("<h2 class='sectiontitle' align='left'><em> Management > </em> Logging Levels</h2>", "help_basic.html#LoggingLevel");
tableHTML +=this.getLoggingHeaderHTML("level");
tableHTML +="<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'>";
tableHTML += "<table class='datatable'><tbody>";
tableHTML +="<tr>";
tableHTML +="<form id='logform'>";
tableHTML +="<TABLE class='datatable zebrastrip'>";
tableHTML +="<TBODY>";
tableHTML +="<TR>";
tableHTML +="<TH width=10%><INPUT class=radiocheckbox type=checkbox name=selectAll onclick='logging.onSelectAll()'>&nbsp;Select All</TH><TH width=40%>Category/SubCategory</TH><TH width=50%>Logging Level</TH>";
tableHTML +="</TR>";
for (i in this.facilities) {
selname = this.facilities[i].facName;
tableHTML +="<TR><TD><INPUT class=radiocheckbox type=checkbox name='log_"+this.facilities[i].facName+"' onclick='logging.getSeverityScreen(this)'></TD><TD><H3>"+this.facilities[i].desc+"</H3></TD><TD>"+this.facilities[i].nval+"</TD></TR>";
this.selectList.push(new Array(selname, this.facilities[i]));
subcats = this.subcat[this.facilities[i].facVal];
if (subcats != null) {
for (j in subcats) {
selname = this.facilities[i].facName+"/"+subcats[j].facName;
tableHTML +="<TR><TD><INPUT class=radiocheckbox type=checkbox name='log_"+selname+"' onclick='logging.getSeverityScreen(this)'></TD><TD>"+this.indent+subcats[j].facName+"</TD><TD>"+subcats[j].nval+"</TD></TR>";
this.selectList.push(new Array(selname, subcats[j]));
}
}
}
tableHTML +="</TBODY></TABLE>";
tableHTML +="</tr>";
tableHTML += "<tr><td><div id='severity'></div></td></tr>";
tableHTML +="</tbody></table></form></div>";
if (errstr==null || errstr=="") {
errstr="&nbsp";
} else {
errstr="<font color='"+clr+"'>"+errstr+"</font>";
}
tableHTML +=WebUtil.showApplyCommandBar(errstr,"logging.ToggleCommands(this)","logging.onApply()");
tableHTML +="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
}
this.getLoggingHTML = function()
{
var ls = document.getElementById('logging-server');
ls.innerHTML = "";
var tableHTML ="";
tableHTML +="<TABLE class=datatable>";
tableHTML +="<TBODY>";
if(this.newloggingserveraddr.length ==0)
{
tableHTML +="<TR>";
tableHTML +="<TD><INPUT name=loggingaddresstext value=\"No Server Addresses Configured\" disabled></TD></TR>";
}
else
{
for(var n=0;n < this.newloggingserveraddr.length;n++)
{
tableHTML +="<TR>";
tableHTML +="<TD><INPUT name=loggingaddrtext"+n+" value=\""+this.newloggingserveraddr[n]+"\" disabled></TD>";
tableHTML +="<TD class=actionscell><INPUT class=button onclick='logging.onDeleteLoggingServer("+n+")' type=button value=Delete name=delservererbtn></TD></TR>";
}
}
tableHTML +="</TBODY></TABLE>";
ls.innerHTML = tableHTML;
}
this.onSelectAll = function()
{
var cb= document.getElementsByName("selectAll")[0];
var ischeck = cb.checked;
for (var i=0; i<this.selectList.length; i++) {
var cb= document.getElementsByName("log_"+this.selectList[i][0])[0];
cb.checked= ischeck;
}
if (ischeck) {
this.showSeverityScreen();
} else {
WebUtil.show("severity", false);
}
}
this.getSeverityScreen = function(srcElt)
{
if (srcElt.checked) {
this.showSeverityScreen();
} else {
var cb= document.getElementsByName("selectAll")[0];
cb.checked = false;
var found=false;
for (var i=0; i<this.selectList.length; i++) {
var cb= document.getElementsByName("log_"+this.selectList[i][0])[0];
if (cb.checked) {
found=true;
break;
}
}
if (!found) {
WebUtil.show("severity", false);
}
}
}
this.showSeverityScreen = function () {
var tableHTML ="";
tableHTML +="<DIV class=genericcontainer id=severity-scr>";
tableHTML +="<TABLE class=datatable>";
tableHTML +="<TBODY>";
tableHTML +="<TR>";
tableHTML +="<TD><b>Logging Level</b> <select name='debuglevelselect' size ='1' onClick = ''>";
tableHTML +="<OPTION value ='none'>N/A</OPTION>";
tableHTML +="<OPTION value ='emergencies'>Emergencies</OPTION><OPTION value ='alerts'>Alerts</OPTION><OPTION value ='critical'>Critical</OPTION><OPTION value ='errors'>Errors</OPTION><OPTION value ='warnings'>Warnings</OPTION>";
tableHTML +="<OPTION value ='notifications'>Notifications</OPTION><OPTION value ='informational'>Informational</OPTION><OPTION value ='debugging'>Debugging</OPTION>";
tableHTML +="</select>&nbsp;&nbsp;<INPUT class=button id=done type=button value='Done' onClick='logging.onSeverityDone()'>   <INPUT class=button id=delete type=button value='Cancel' onClick='logging.onSeverityScreenCancel()'>";
tableHTML +="</TR>";
tableHTML +="</TBODY></TABLE></DIV>";
var ssc=WebUtil.show("severity", true);
ssc.innerHTML = tableHTML;
var vm = document.getElementsByName("debuglevelselect")[0];
}
this.isDebuggingLevel = function( debuglvl ) {
var retFlag     = ( debuglvl.toLowerCase().match( "debugging" ) != null ) ? true : false;
return retFlag;
}
this.onSeverityDone = function(index)
{
var debuglvl ="";
var setDebugCmd = "debug ";
var unsetDebugCmd = "no debug ";
var xDoc = WmsHelper.doCliII("softwareVersion");
var debug = document.getElementsByName('debuglevelselect')[0];
for(var j=0;j<debug.options.length;j++)
{
if(debug.options[j].selected)
debuglvl = debug.options[j].value;
}
if(debuglvl != "")
{
for(var k=0;k<this.selectList.length;k++)
{
if(debuglvl != "none")
{
if(document.getElementsByName("log_"+this.selectList[k][0])[0].checked)
{
this.selectList[k][1].nval=debuglvl;
}
}
else
{
if(document.getElementsByName("log_"+this.selectList[k][0])[0].checked)
{
this.selectList[k][1].nval="N/A";
}
}
}
}
this.displayLevel();
}
this.buildCommands = function() {
if( this.tbl.tableObj.id == "debugLog" ) {
return this.buildDebugCommands();
} else {
if (this.mode=="level") {
return this.buildLvlCommands();
} else {
return this.buildSrvCommands();
}
}
}
this.buildSrvCommands = function() {
cmds = new Array();
var vm = document.getElementsByName("logfac")[0];
if (vm) {
if (vm.options[vm.selectedIndex].value != this.loggingfacility)
cmds.push("logging facility " + vm.options[vm.selectedIndex].value);
}
newRows = this.tbl.getData();
oldRows = this.loggingserveraddr;
tmpRows = new Array();
var noLoggingCmdIPs =  new Array();
var noLogCount = 0;
for (var i=0; i<oldRows.length; i++) {
var found = false;
for (var j=0; j<newRows.length; j++) {
if (this.tbl.compareRow(oldRows[i], newRows[j])) {
found=true;
break;
}
}
if (!found) {
found = false;
for (var j=0; j<tmpRows.length; j++) {
if (tmpRows[j]==oldRows[i][this.srvheader[0]]) {
found = true;
break;
}
}
if (found)
continue;
found = false;
for (var j=0; j<newRows.length; j++) {
if (newRows[j][this.srvheader[0]] == oldRows[i][this.srvheader[0]]) {
found = true;
break;
}
}
if (found) {
if(!checkIPAlreadyNologged(noLoggingCmdIPs,oldRows[i][this.srvheader[0]])){
var strCmd = "no logging "+oldRows[i][this.srvheader[0]] + " ";
cmds.push(strCmd);
noLoggingCmdIPs[noLogCount++] = oldRows[i][this.srvheader[0]];
}
} else {
cmds.push("no logging "+oldRows[i][this.srvheader[0]]);
tmpRows.push(oldRows[i][this.srvheader[0]]);
noLoggingCmdIPs[noLogCount++] = oldRows[i][this.srvheader[0]];
}
}
}
var loggingCmdRows = new Array();
var logCmdCount=0;
for (var i=0; i<newRows.length; i++) {
var found = false;
for (var j=0; j<oldRows.length; j++) {
if (this.tbl.compareRow(newRows[i], oldRows[j])) {
found=true;
break;
}
}
if (!found) {
cmds.push(this.buildLoggingCmd(newRows[i]));
loggingCmdRows[logCmdCount++] = newRows[i];
}
}
for (var ipcount=0;ipcount<noLoggingCmdIPs.length;ipcount++){
for(var rowcount=0; rowcount<newRows.length; rowcount++){
if(noLoggingCmdIPs[ipcount] == newRows[rowcount][this.srvheader[0]]){
found = false;
for(var logrowcount=0;logrowcount<loggingCmdRows.length;logrowcount++){
if (this.tbl.compareRow(loggingCmdRows[logrowcount], newRows[rowcount])){
found = true;
break;
}
}
if(!found){
cmds.push(this.buildLoggingCmd(newRows[rowcount]));
}
}
}
}
return cmds;
}
function checkIPAlreadyNologged(noLoggingCmdIPs,IP){
for(var ipcount=0;ipcount<noLoggingCmdIPs.length;ipcount++){
if(noLoggingCmdIPs[ipcount] == IP)
return true;
}
return false;
}
this.buildLoggingCmd = function(row){
var strCmd = "logging "+row[this.srvheader[0]] + " ";
if(row[this.srvheader[1]] &&(row[this.srvheader[1]]!=="All"))
strCmd += " type " + row[this.srvheader[1]];
if(row[this.srvheader[2]])
strCmd += " facility " + row[this.srvheader[2]];
if(row[this.srvheader[3]] &&(row[this.srvheader[3]]!=="All"))
strCmd += " severity " + row[this.srvheader[3]];
if(row[this.srvheader[4]] &&(row[this.srvheader[4]]!=="")){
if(row[this.srvheader[4]] == "CEF")
strCmd += " format cef";
else
strCmd += " bsd-standard";
}
if(row[this.srvheader[5]]){
strCmd +=" source-interface "+row[this.srvheader[5]];
}
return strCmd;
}
this.buildLvlCommands = function()
{
cmds = new Array();
for (i in this.facilities) {
cmds=cmds.concat(this.facilities[i].buildCommands());
subcat=this.subcat[this.facilities[i].facVal];
if (subcat!=null) {
for (j in subcat) {
cmds=cmds.concat(subcat[j].buildCommands());
}
}
}
return cmds;
}
this.buildDebugCommands = function() {
var cmds = new Array();
var nRows = this.tbl.getData();
var oRows = this.nDebug;
for( var i=0; i<oRows.length; i++ ) {
var found = false;
for( var j=0; j<nRows.length; j++ ) {
if( this.tbl.compareRow(oRows[i], nRows[j]) ) {
found = true; break;
}
}
if( !found ) {
var tcmd = "no logging level " + oRows[i][this.dheader[2]] + " " +oRows[i][this.dheader[0]] + " " + oRows[i][this.dheader[1]];
tcmd += (oRows[i][this.dheader[3]] != "" && oRows[i][this.dheader[3]] != "N/A") ? " subcat "+oRows[i][this.dheader[3]] : "";
tcmd += (oRows[i][this.dheader[4]] != "" && oRows[i][this.dheader[4]] != "N/A") ? " process "+oRows[i][this.dheader[4]] : "";
cmds.push(tcmd);
}
}
for( var i=0; i<nRows.length; i++ ) {
var found = false;
for( var j=0; j<oRows.length; j++ ) {
if( this.tbl.compareRow(nRows[i], oRows[j]) ) {
found = true; break;
}
}
if( !found ) {
var tcmd = "logging level " + nRows[i][this.dheader[2]] + " " +nRows[i][this.dheader[0]] + " " + nRows[i][this.dheader[1]];
tcmd += (nRows[i][this.dheader[3]] != "") ? " subcat "+nRows[i][this.dheader[3]] : "";
tcmd += (nRows[i][this.dheader[4]] != "") ? " process "+nRows[i][this.dheader[4]] : "";
cmds.push(tcmd);
}
}
return cmds;
}
this.onSeverityScreenCancel = function()
{
var cb= document.getElementsByName("selectAll")[0];
cb.checked=false;
for (var i=0; i<this.selectList.length; i++) {
var cb= document.getElementsByName("log_"+this.selectList[i][0])[0];
cb.checked= false;
}
WebUtil.show("severity", false);
}
this.onApply = function()
{
var errstr ='';
if (ArciHelper.isReadOnlyUser()) {
alert("You don't have permission to change the logging configuration.");
return;
}
cmds = this.buildCommands();
for (var n = 0; n < cmds.length; n++)
{
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmds[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
errstr +="Error occurred while executing CLI command: " +cmds[n]+" - "+WebUtil.isError(dataNode) + "<br />";
}
}
if(errstr == "")
{
var res = "Operation Performed Successfully";
var clr = "blue";
if( this.tbl.tableObj.id == "debugLog" )
this.displayInitialDebug(res, clr);
else {
if (this.mode=="level") {
this.displayInitialLevel(res,clr);
} else {
this.displayInitialServer(res,clr);
}
}
}
else
{
var clr = "red";
if( this.tbl.tableObj.id == "debugLog" )
this.displayInitialDebug(errstr, clr);
else {
if (this.mode=="level") {
this.displayInitialLevel(errstr,clr);
} else {
this.displayInitialServer(errstr,clr);
}
}
}
document.body.style.cursor = "auto";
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
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
cmds = this.buildCommands();
if(cmds != "")
{
for (var n = 0; n < cmds.length; n++)
{
tableHTML += cmds[n]+"<br>";
}
} else {
tableHTML += WebUtil.noChangeMsg;
}
tableHTML += "</td></tr>";
tableHTML +="</table>";
elt.innerHTML = tableHTML;
}
}
this.getResult = function(res,clr)
{
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td><font color='"+clr+"'>"+res+"</font>";
tableHTML += "</td></tr>";
tableHTML +="</table>";
var result = document.getElementById('result');
result.innerHTML = tableHTML;
}
this.removeElement = function(elementnr,array)
{
for (var i=elementnr;i<array.length;i++) {
array[i] = array[i + 1];
}
array.length=array.length-1;
}
}
Logging.prototype = new tableEventHandler("evtlogging");
logging = new Logging("logging");
function ClockConfig() {
this.moArray = new Array("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");
this.mopArray = new Array();
this.mopArray["Jan"] = 0;
this.mopArray["Feb"] = 1;
this.mopArray["Mar"] = 2;
this.mopArray["Apr"] = 3;
this.mopArray["May"] = 4;
this.mopArray["Jun"] = 5;
this.mopArray["Jul"] = 6;
this.mopArray["Aug"] = 7;
this.mopArray["Sept"] = 8;
this.mopArray["Oct"] = 9;
this.mopArray["Nov"] = 10;
this.mopArray["Dec"] = 11;
this.moAbArray = new Array("january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december");
this.daArray = new Array(31,28,31,30,31,30,31,31,30,31,30,31);
this.ntpservers = new Array();
this.deletedNTPServers=new Array();
this.newntpservers = new Array();
this.ntp_auth_status = false;
this.newntpidentification = new Array();
this.tzs = new Array();
this.stime='';
this.tz='';
this.isClockChanged = false;
this.giveWarning = false;
this.getSwitchClock = function() {
var obj = new Object();
var cmd = "show clock";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var row = dataNode.getElementsByTagName("data");
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
var myStr = str.match(new RegExp(/(.*)[\ ]+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[\ ]+(.*)[\ ]+(.*):(.*):(.*)[\ ]+(.*)[\ ]+(.*)/));
if(myStr && myStr.length > 1) {
obj.sDay   = RegExp.$1;
obj.sMonth = RegExp.$2;
obj.sDate  = RegExp.$3;
obj.sHour  = RegExp.$4;
obj.sMin   = RegExp.$5;
obj.sSec   = RegExp.$6;
obj.sName  = RegExp.$7;
obj.sYear  = RegExp.$8;
}
}
return obj;
}
this.show = function() {
this.isClockChanged = false;
ArciNavList.setActive( "Clock" );
ArciHelper.setTitle("Clock Configuration");
var tableHTML = "";
var setWidth = '30%';
var dObj = this.getSwitchClock();
this.oldtz='';
this.tz='';
this.oldstime='';
this.stime='';
var myDoc = WebUtil.execXml (WebUtil.execFPCliCommandXml + "?show clock timezone");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the time zone information : "+WebUtil.isError(dataNode));
return;
}
for(n=0;n<dataNode.childNodes.length;n++)
{
if(dataNode.childNodes[n].childNodes.length>0)
{
this.oldtz=dataNode.childNodes[n].childNodes[0].firstChild.nodeValue;
this.tz=this.oldtz;
}
}
myDoc = WebUtil.execXml (WebUtil.execFPCliCommandXml + "?show clock summer-time");
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing summer time information : "+WebUtil.isError(dataNode));
return;
}
for(n=0;n<dataNode.childNodes.length;n++)
{
if(dataNode.childNodes[n].childNodes.length>0)
{
this.oldstime=dataNode.childNodes[n].childNodes[0].firstChild.nodeValue;
this.stime=this.oldstime;
}
}
myDoc = WebUtil.execXml (WebUtil.execCommandsContextXml + "?show ntp servers brief");
var dataNode3 = null;
dataNode3 = WebUtil.getResult (myDoc);
if (WebUtil.isError (dataNode3))
{
alert ("Error getting information:" + WebUtil.isError (dataNode3));
}
this.ntpservers = new Array();
this.newntpservers = new Array();
for(var k=0;k<dataNode3.childNodes.length;k++)
{
if(dataNode3.childNodes[k].firstChild != null) {
if(dataNode3.childNodes[k].firstChild.nodeValue != null) {
var ntpserver = dataNode3.childNodes[k].firstChild.nodeValue;
if(!(ntpserver.search("The switch ip is not configured") !== -1 || ntpserver.search("No Upstream NTP servers configured") !== -1))
{
var authkey = null;
if(ntpserver.indexOf('key')!=-1) {
authkey = ntpserver.substring(ntpserver.indexOf('key')+4)
} else {
authkey = "--";
}
ntpserver = ntpserver.split(" ");
var iburstMode = ntpserver[2].toLowerCase();
ntpserver = ntpserver[1];
var nsLength = this.ntpservers.length;
var newNsLength = this.newntpservers.length;
this.ntpservers[nsLength] = new Object();
this.ntpservers[nsLength].ipaddr = ntpserver;
this.ntpservers[nsLength].iburst = ( iburstMode.match("iburst") != null );
this.ntpservers[nsLength].authkey = authkey;
this.newntpservers[newNsLength] = new Object();
this.newntpservers[newNsLength].ipaddr = ntpserver;
this.newntpservers[newNsLength].iburst = ( iburstMode.match("iburst") != null );
this.newntpservers[newNsLength].authkey = authkey;
}
}
}
}
myDoc = WebUtil.execXml (WebUtil.execCommandsContextXml + "?show ntp status");
var dataNode4 = null;
dataNode4 = WebUtil.getResult (myDoc);
if (WebUtil.isError (dataNode4))
{
alert ("Error getting information:" + WebUtil.isError (dataNode4));
}
for(var k=0;k<dataNode4.childNodes.length;k++) {
if(dataNode4.childNodes[k].firstChild != null) {
if(dataNode4.childNodes[k].firstChild.nodeValue != null) {
var ntpstatus = dataNode4.childNodes[k].firstChild.nodeValue;
if(ntpstatus.indexOf("Authentication:")!=-1) {
var ntpAuthStatus = ntpstatus.split(':');
this.ntp_auth_status = ((JsspCore.trim(ntpAuthStatus[1])) == 'disabled')?false:true;
break;
}
}
}
}
myDoc = WebUtil.execXml (WebUtil.execCommandsContextXml + "?show ntp authentication-keys");
var dataNode5 = null;
dataNode5 = WebUtil.getResult (myDoc);
if (WebUtil.isError (dataNode5))
{
alert ("Error getting information:" + WebUtil.isError (dataNode5));
}
this.ntpauthkey = new Array();
this.newntpidentification = new Array();
for(var k=2;k<dataNode5.childNodes.length;k++)
{
if(dataNode5.childNodes[k].firstChild != null) {
if(dataNode5.childNodes[k].firstChild.nodeValue != null) {
var ntpserver = dataNode5.childNodes[k].firstChild.nodeValue;
ntpserver = JsspCore.trim(ntpserver);
if(ntpserver.match(new RegExp("([0-9]*) (.*)"))) {
var key = JsspCore.trim(RegExp.$1);
var md5 = JsspCore.trim(RegExp.$2);
var nsLength = this.ntpauthkey.length;
var newNsLength = this.newntpidentification.length;
this.ntpauthkey[nsLength] = new Object();
this.ntpauthkey[nsLength].key = key;
this.ntpauthkey[nsLength].md5 = md5;
this.newntpidentification[newNsLength] = new Object();
this.newntpidentification[newNsLength].key = key;
this.newntpidentification[newNsLength].md5 = md5;
}
}
}
}
myDoc = WebUtil.execXml (WebUtil.execCommandsContextXml + "?show ntp trusted-keys");
var dataNode6 = null;
dataNode6 = WebUtil.getResult (myDoc);
if (WebUtil.isError (dataNode6))
{
alert ("Error getting information:" + WebUtil.isError (dataNode6));
}
this.ntptrustkey = new Array();
this.newntptrustkey = new Array();
for(var k=0;k<dataNode6.childNodes.length;k++)
{
if(dataNode6.childNodes[k].firstChild != null) {
if(dataNode6.childNodes[k].firstChild.nodeValue != null) {
var ntptrut = dataNode6.childNodes[k].firstChild.nodeValue;
ntptrut = JsspCore.trim(ntptrut);
if(ntptrut) {
var nsLength = this.ntptrustkey.length;
var newNsLength = this.newntptrustkey.length;
this.ntptrustkey[nsLength] = new Object();
this.ntptrustkey[nsLength].trusted_key = ntptrut;
this.newntptrustkey[newNsLength] = new Object();
this.newntptrustkey[newNsLength].trusted_key = ntptrut;
}
}
}
}
this.tzs=this.tz.split(' ');
if(this.tzs.length<5) this.tzs[4]= 0;
tableHTML = WebUtil.headerWithHelp("<h2 class='sectiontitle' align='left'><em> Management > </em> Clock</h2>", "help_basic.html#Clock");
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML+="<div class='genericcontainer'>";
tableHTML+="<div class='containerheader' align='left'><h3>NTP Authentication</h3></div>";
tableHTML+="<table class='datatable'>";
if(this.ntp_auth_status) {
var ntp_enable_is_checked = 'checked';
var ntp_disable_is_checked = '';
} else {
var ntp_enable_is_checked = '';
var ntp_disable_is_checked = 'checked';
}
tableHTML +="<tr align='left'><td class='labelcell' width='"+setWidth+"'>Enable <input type='radio' name='ntp_auth' class='radiocheckbox' onClick='ClockConfig.onShowHide(true)' " + ntp_enable_is_checked + " /></td>";
tableHTML +="<td class='labelcell' width='"+setWidth+"'>Disable <input type='radio' name='ntp_auth' class='radiocheckbox' onClick='ClockConfig.onShowHide(false)' " + ntp_disable_is_checked + "/>";
tableHTML +="</td></tr>";
tableHTML+="</table>";
tableHTML+="</div>";
tableHTML+="<div class='genericcontainer'>";
tableHTML+="<div class='containerheader' align='left'><h3>NTP Servers</h3></div>";
tableHTML+="<div id='ntp_server_tb' align='left'></div>";
tableHTML+="<table>";
tableHTML +="<tr><td colspan='5' align='left'><input type='button' name='addntpbtn' value=' New ' class='button' onclick='ClockConfig.onAddNTP()';";
tableHTML += WebUtil.isMaster() + "/></td></tr>";
tableHTML += "</table>";
tableHTML += "<div id='addntp'></div><div id='detailsdesc'></div>";
tableHTML += "</div>";
tableHTML+="<div class='genericcontainer' id='key_authentication' style='display:none;'>";
tableHTML+="<div class='containerheader' align='left'><h3>NTP Identification Keys</h3></div>";
tableHTML+="<div id='ntp_auth_tb' align='left'></div>";
tableHTML+="<table class='datatable'>";
tableHTML +="<tr>";
tableHTML +="<td align='left' class='labelcell' width='30%'>Identification Key</td>";
tableHTML +="<td><input type='text' name='auth_key' id='auth_key_id'/></td>";
tableHTML +="</tr>";
tableHTML +="<tr><td align='left' class='labelcell' width='30%'>Md5 Secret</td>";
tableHTML +="<td><input type='text' name='md5_key' id='md5_key_id'></td></tr>";
tableHTML +="<tr><td></td><td align='left'><input type='button' name='addntpbtn' value='Add' class='button' onclick='ClockConfig.onAddNTPAuth(null)'></td></tr>";
tableHTML +="</table>";
tableHTML += "<div id='addntp'></div><div id='detailsdesc'></div>";
tableHTML += "</div>";
tableHTML+="<div class='genericcontainer' id='key_trusted' style='display:none;'>";
tableHTML+="<div class='containerheader' align='left'><h3>NTP Trusted Keys</h3></div>";
tableHTML+="<div id='ntp_trusted_tb' align='left'></div>";
tableHTML+="<table class='datatable'>";
tableHTML +="<tr><td align='left' class='labelcell' width='30%'>Trusted Key</td>";
tableHTML +="<td><input type='text' name='trusted_key'></td><td colspan='2'></td></tr>";
tableHTML +="<tr><td></td><td align='left'><input type='button' name='addntpbtn' value='Add' class='button' onclick='ClockConfig.onAddTrustedKey(null)'></td></tr>";
tableHTML +="</table>";
tableHTML += "<div id='addntp'></div><div id='detailsdesc'></div>";
tableHTML += "</div>";
this.tzs=this.tz.split(' ');
if(this.tzs.length<5)
this.tzs[4]= 0;
tableHTML += "<div id='swClock' class='genericcontainer'>";
tableHTML += "<div class='containerheader'><h3>"+WebUtil.switchKeyword+" Date/Time</h3></div>";
tableHTML += "<table class='datatable'><tbody>";
tableHTML += "<tr><td class='labelcell' width='"+setWidth+"'>Date</td>";
tableHTML += "<td><select name='dMonth' onChange='ClockConfig.popNoOfDays()'>";
for(var mo=0; mo<this.moArray.length; mo++) {
var isMoSelected = this.moArray[mo] == dObj.sMonth ? "selected" : "";
tableHTML += "<option value='"+this.moArray[mo]+"' "+isMoSelected+">"+this.moArray[mo]+"</option>";
}
tableHTML += "</select>&nbsp;";
tableHTML += "<select name='dDay' onChange='ClockConfig.setClockFlag()'>";
var noOfDays = this.daArray[(this.mapMonthToNum(dObj.sMonth)-1)];
for(var da=1; da<=noOfDays; da++) {
var isDaSelected = da == dObj.sDate ? "selected" : "";
tableHTML += "<option value='"+da+"' "+isDaSelected+">"+da+"</option>";
}
tableHTML += "</select>&nbsp;";
tableHTML += "<input type='text' name='dYear' size='4' value='"+dObj.sYear+"' onChange='ClockConfig.popNoOfDays()' />&nbsp;";
tableHTML += "<a href='#' onClick='ClockConfig.showCalendar()' name='calAnchor'><img src='/images/calendar.jpg' border='0' /></a>";
tableHTML += "<div id='calInput-section' style='position:absolute;z-index:5000'></div>";
tableHTML += "</td></tr>";
tableHTML += "<tr><td class='labelcell'>Time (hh:mm:ss)</td>";
tableHTML += "<td>";
tableHTML += "<select name='tHour' onChange='ClockConfig.setClockFlag()'>";
for(var hr=0; hr<24; hr++) {
var isCurHr = (dObj.sHour == hr) ? "selected" : "";
tableHTML += "<option value='"+hr+"' "+isCurHr+">"+hr+"</option>";
}
tableHTML += "</select>:";
tableHTML += "<select name='tMin' onChange='ClockConfig.setClockFlag()'>";
for(var min=0; min<60; min++) {
var isCurMin = (dObj.sMin == min) ? "selected" : "";
tableHTML += "<option value='"+min+"' "+isCurMin+">"+min+"</option>";
}
tableHTML += "</select>:";
tableHTML += "<select name='tSec' onChange='ClockConfig.setClockFlag()'>";
for(var sec=0; sec<60; sec++) {
var isCurSec = (dObj.sSec == sec) ? "selected" : "";
tableHTML += "<option value='"+sec+"' "+isCurSec+">"+sec+"</option>";
}
tableHTML += "</select>";
tableHTML += "</td></tr>";
tableHTML += "<tr><td class='labelcell'>Use Client Machine's setting</td>";
tableHTML += "<td><input type='checkbox' class='radiocheckbox' name='cmSetting' onClick='ClockConfig.disableFields()' /></td></tr>";
tableHTML += "</tbody></table>";
tableHTML += "</div>";
tableHTML+="<div id='tz' class='genericcontainer'>";
tableHTML +="<div class='containerheader' align='left'><h3>Time Zone</h3></div>";
tableHTML+="<table class='datatable'>";
tableHTML +="<tr align='left'><td class='labelcell' width='"+setWidth+"'>Name</td><td ><input type='text' name='tzname' maxlength=5 size=10 value='"+this.tzs[2]+"'></td></tr>";
tableHTML +="<tr align='left'><td class='labelcell'>Hour Offset from GMT</td><td ><input type='textbox' name='tzhours' maxlength=3 value='"+this.tzs[3]+"' size='3'></td></tr>";
tableHTML +="<tr align='left'><td class='labelcell'>Minute Offset from GMT</td><td ><input type='text' name='tzminutes' maxlength=2 value='"+this.tzs[4]+"' size=2'></td></tr></table></div>";
tableHTML+="<div id='tz' class='genericcontainer'>";
tableHTML +="<div class='containerheader' align='left'><h3>Summer Time</h3></div>";
tableHTML+="<table class='datatable'>";
tableHTML +="<tr align='left'><td class='labelcell' width='"+setWidth+"'>Adjust Clock in Summer </td><td ><input type='radio' class='radiocheckbox' index=1 name='dst-enabled' onclick='ClockConfig.dst_enable(true)'>Enabled</td><td><input type='radio' class='radiocheckbox' name='dst-disabled' onclick='ClockConfig.dst_enable(false)'>Disabled</td></tr></table>";
tableHTML +="<div align='left' id='dst-info'></div></div>";
tableHTML +=WebUtil.showApplyCommandBar("&nbsp;", "ClockConfig.ToggleCommands(this)", "WebUtil.startWait(\"ClockConfig.onUpdate()\");");
tableHTML += "</div><br />";
var x = document.getElementById ('displayArea');
if(x) {
x.innerHTML = tableHTML;
}
var ntp_auth_status = document.getElementsByName('ntp_auth');
if(ntp_auth_status[0].checked) {
document.getElementById('key_authentication').style.display='';
document.getElementById('key_trusted').style.display='';
} else {
document.getElementById('key_authentication').style.display='none';
document.getElementById('key_trusted').style.display='none';
}
this.dst_enable(this.stime.match(/not enabled/) ? false : true);
ClockConfig.netServerTable(this.ntpservers);
ClockConfig.netAuthTable(this.ntpauthkey);
ClockConfig.netTrustedTable(this.newntptrustkey);
}
this.netServerTable = function(ntpservers) {
this.ntpServerHtml = "";
this.ntpServerHtml+="<table class='datatable zebrastrip'>";
this.ntpServerHtml+="<tr><th>Server IP</th><th>Burst</th><th>Authentication Key</th><th>Action</th></tr>";
for(var j=0;j<ntpservers.length;j++) {
var brust = (ntpservers[j].iburst) ? " (iburst)" : "--";
this.ntpServerHtml+="<tr><td>" + ntpservers[j].ipaddr + "</td><td>" + brust + "</td><td>" + ntpservers[j].authkey + "</td>";
this.ntpServerHtml+="<td><input type='button' name='delntpbtn' value='Delete' class='button' onclick='ClockConfig.onDeleteNTP(\""+ ntpservers[j].ipaddr +"\","+j+")'";
this.ntpServerHtml += WebUtil.isMaster() + "/>&nbsp;";
this.ntpServerHtml += "<input type='button' name='editntpbtn' value='Edit' class='button' onclick='ClockConfig.onEditNTP("+j+")'";
this.ntpServerHtml += WebUtil.isMaster() + "/>";
this.ntpServerHtml += "</td></tr>";
}
this.ntpServerHtml+="</table>";
document.getElementById('ntp_server_tb').innerHTML = this.ntpServerHtml;
}
this.netAuthTable = function(ntpauth) {
this.ntpAuthHtml = "";
this.ntpAuthHtml+="<table class='datatable zebrastrip'>";
this.ntpAuthHtml+="<tr><th>Identification Key</th><th>MD5 Secret</th><th>Action</th></tr>";
if(ntpauth.length>0) {
for(var j=0;j<ntpauth.length;j++) {
this.ntpAuthHtml+="<tr><td>" + ntpauth[j].key + "</td><td>" + ntpauth[j].md5 + "</td>";
this.ntpAuthHtml+="<td><input type='button' name='delntpbtn' value='Delete' class='button' onclick='ClockConfig.onDeleteNTPAuth(\""+ ntpauth[j].key +"\","+j+")'";
this.ntpAuthHtml += WebUtil.isMaster() + "/>&nbsp;";
this.ntpAuthHtml += "</td></tr>";
}
} else {
this.ntpAuthHtml+="<tr><td colspan='3'>No Record Found</td></tr>";
}
this.ntpAuthHtml+="</table>";
document.getElementById('ntp_auth_tb').innerHTML = this.ntpAuthHtml;
document.getElementById('auth_key_id').value = "";
document.getElementById('md5_key_id').value = "";
}
this.netTrustedTable = function(ntptrust) {
this.ntpAuthHtml = "";
this.ntpAuthHtml+="<table class='datatable zebrastrip'>";
this.ntpAuthHtml+="<tr><th>Trusted Key</th><th>Action</th></tr>";
if(ntptrust.length>0) {
for(var j=0;j<ntptrust.length;j++) {
this.ntpAuthHtml+="<tr><td>" + ntptrust[j].trusted_key + "</td>";
this.ntpAuthHtml+="<td><input type='button' name='delntpbtn' value='Delete' class='button' onclick='ClockConfig.onDeleteTrusted(\""+ ntptrust[j].trusted_key +"\","+j+")'";
this.ntpAuthHtml += WebUtil.isMaster() + "/>&nbsp;";
this.ntpAuthHtml += "</td></tr>";
}
} else {
this.ntpAuthHtml+="<tr><td colspan='3'>No Record Found</td></tr>";
}
this.ntpAuthHtml+="</table>";
document.getElementById('ntp_trusted_tb').innerHTML = this.ntpAuthHtml;
document.getElementsByName('trusted_key')[0].value = "";
}
this.onShowHide = function(flag) {
if(flag) {
if(document.getElementById('addntp').innerHTML != "") {
var str = "<input type='text' name='keyauth' maxlenght='5' size='8'>";
document.getElementById('key_auth_td').innerHTML = str;
document.getElementById('key_auth_id').style.display="";
}
document.getElementById('key_authentication').style.display="";
document.getElementById('key_trusted').style.display="";
} else {
if(document.getElementById('addntp').innerHTML != "") {
document.getElementById('key_auth_id').style.display='none';
}
document.getElementById('key_authentication').style.display="none";
document.getElementById('key_trusted').style.display="none";
}
}
this.ToggleCommands = function(srcElt) {
var resVm = document.getElementById("result");
elt=document.getElementById('commands');
if(elt.style.display=='block')
{
elt.style.display='none';
srcElt.innerHTML='View Commands';
resVm.innerHTML = "&nbsp;";
}
else
{
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
if (ArciHelper.isReadOnlyUser()) {
alert("You do not have permission to change the clock setting.");
WebUtil.stopWait();
return;
}
ClockConfig.storeCommands(true);
if(this.viewcommandlist != "")
{
for (var n = 0; n < this.viewcommandlist.length; n++)
{
tableHTML += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + this.viewcommandlist[n] +"<br />";
}
}
if( this.viewcommandlist.length == 0 )
tableHTML += WebUtil.noChangeMsg;
tableHTML += "</td></tr>";
tableHTML +="</table>";
elt.innerHTML = tableHTML;
var errMsg = "";
if(this.isClockChanged) {
errMsg += "<font color='red'>WARNING: Changing the system clock will require a reboot of the controller.</font>";
}
if(this.giveWarning) {
if (errMsg.length > 0) {
errMsg += "<br>"
}
errMsg += "<font color='red'>WARNING: The new clock values will expire the current session.</font>";
}
if (errMsg.length > 0) {
resVm.innerHTML = errMsg;
}
}
}
this.storeCommands = function(viewOnly) {
this.viewcommandlist = new Array();
var commands = new Array();
commands.length = 0;
var bLocal=(WebUtil.isMaster()==' disabled ')?' ':null;
var ntp_auth_status = document.getElementsByName('ntp_auth');
if(this.ntp_auth_status != ntp_auth_status[0].checked) {
if(ntp_auth_status[0].checked) {
commands[commands.length] = 'ntp authenticate';
} else {
commands[commands.length] = 'no ntp authenticate';
}
}
var olist = this.ntpservers;
var nlist = this.newntpservers;
for(var i=0; i<olist.length; i++) {
var count = 0;
while(count < nlist.length && olist[i].ipaddr != nlist[count].ipaddr)
count++;
if(count >= nlist.length)
commands[commands.length] = "no ntp server \"" + olist[i].ipaddr + "\"";
}
for(var i=0; i<nlist.length; i++) {
var count = 0;
while(count < olist.length && (nlist[i].ipaddr != olist[count].ipaddr || nlist[i].iburst != olist[count].iburst ||  nlist[i].authkey != olist[count].authkey))
count++;
if(count >= olist.length) {
var cmd = "ntp server \"" + this.newntpservers[i].ipaddr + "\" ";
cmd += (this.newntpservers[i].iburst) ? "iburst" : "";
if(!(this.newntpservers[i].authkey == "" || this.newntpservers[i].authkey == "--"))
cmd += " key " + this.newntpservers[i].authkey;
commands[commands.length] = cmd;
}
}
if(commands.length)
{
if(bLocal!=null) {
var clrs = "red";
this.getResult("NTP Configuration can be done only on the master switch",clrs);
return;
}
}
var auth_key_olist = this.ntpauthkey;
var auth_key_nlist = this.newntpidentification;
for(var i=0; i<auth_key_olist.length; i++) {
var count = 0;
while(count < auth_key_nlist.length && auth_key_olist[i].key != auth_key_nlist[count].key)
count++;
if(count >= auth_key_nlist.length)
commands[commands.length] = "no ntp authentication-key \"" + auth_key_olist[i].key + "\"";
}
for(var i=0; i<auth_key_nlist.length; i++) {
var count = 0;
while(count < auth_key_olist.length && (auth_key_nlist[i].key != auth_key_olist[count].key))
count++;
if(count >= auth_key_olist.length) {
var cmd = "ntp authentication-key " + this.newntpidentification[i].key + " md5 " + this.newntpidentification[i].md5;
commands[commands.length] = cmd;
}
}
var trust_key_olist = this.ntptrustkey;
var trust_key_nlist = this.newntptrustkey;
for(var i=0; i<trust_key_olist.length; i++) {
var count = 0;
while(count < trust_key_nlist.length && trust_key_olist[i].trusted_key != trust_key_nlist[count].trusted_key)
count++;
if(count >= trust_key_nlist.length)
commands[commands.length] = "no ntp trusted-key \"" + trust_key_olist[i].trusted_key + "\"";
}
for(var i=0; i<trust_key_nlist.length; i++) {
var count = 0;
while(count < trust_key_olist.length && (trust_key_nlist[i].trusted_key != trust_key_olist[count].trusted_key))
count++;
if(count >= trust_key_olist.length) {
var cmd = "ntp trusted-key " + this.newntptrustkey[i].trusted_key;
commands[commands.length] = cmd;
}
}
var bClockCmd = "clock set ";
var aClockCmd = "";
var vm = document.getElementsByName("cmSetting")[0];
if(vm.checked) {
var dateObj = new Date();
aClockCmd += dateObj.getFullYear()+" "+this.moAbArray[dateObj.getMonth()]+" "+dateObj.getDate()+" "+dateObj.getHours()+" "+dateObj.getMinutes()+" "+dateObj.getSeconds();
} else {
if(this.isClockChanged) {
var swClock = this.getSwitchClock();
var year = document.getElementsByName("dYear")[0];
var month = document.getElementsByName("dMonth")[0];
var day = document.getElementsByName("dDay")[0];
var hour = document.getElementsByName("tHour")[0];
var min = document.getElementsByName("tMin")[0];
var sec = document.getElementsByName("tSec")[0];
if(swClock.sDate != day.value || swClock.sMonth != month.value || swClock.sYear != year.value || swClock.sHour != hour.value || swClock.sMin != min.value || swClock.sSec != sec.value) {
aClockCmd += year.value+" "+this.moAbArray[(this.mapMonthToNum(month.value)-1)]+" "+day.value+" "+hour.value+" "+min.value+" "+sec.value;
var user_stamp = new Date(parseInt(year.value), this.mopArray[month.value], parseInt(day.value), parseInt(hour.value), parseInt(min.value), parseInt(sec.value));
var sw_stamp = new Date(parseInt(swClock.sYear), this.mopArray[swClock.sMonth], parseInt(swClock.sDate), parseInt(swClock.sHour), parseInt(swClock.sMin), parseInt(swClock.sSec));
this.giveWarning = (Math.round(((user_stamp.getTime() - sw_stamp.getTime()) / (60*1000))) >= WebUtil.maxWebSession);
}
}
}
if(aClockCmd.length)
commands[commands.length] = bClockCmd+aClockCmd;
var var1 = document.getElementsByName('tzname')[0];
var var2 = document.getElementsByName('tzhours')[0];
var var3 = document.getElementsByName('tzminutes')[0];
if (var1.value == '') {
alert("Enter a name for the time zone");
WebUtil.stopWait();
return;
}
if (!var2.value) {
alert("Enter hours offset from UTC for time zone");
WebUtil.stopWait();
return;
} else if (!(parseInt(var2.value) >= -23 && parseInt(var2.value) <= 23)) {
alert("Time Zone hours should be between -23 and 23");
WebUtil.stopWait();
return;
}
if (!var3.value) {
alert("Enter minutes offset from UTC for time zone");
WebUtil.stopWait();
return;
} else if (!(parseInt(var3.value) >= 0 && parseInt(var3.value) <= 59)) {
alert("Time Zone minutes should be between 0 and 59");
WebUtil.stopWait();
return;
}
var var3=document.getElementsByName('tzminutes')[0];
if(var3.value == 0)
var newtz="clock timezone "+var1.value+" "+var2.value;
else
var newtz="clock timezone "+var1.value+" "+var2.value+" "+var3.value;
if(JsspCore.trim(this.oldtz)!=JsspCore.trim(newtz))
{
if (ArciHelper.isReadOnlyUser()) {
alert("You do not have permission to change the timezone setting.");
WebUtil.stopWait();
return;
}
commands[commands.length]=newtz;
}
var vm = document.getElementsByName('dst-enabled')[0];
if (vm.checked)
{
var var1 = document.getElementsByName('stimename')[0];
var var2 = document.getElementsByName('stimehours')[0];
var var3 = document.getElementsByName('stimeminutes')[0];
if (var1.value == '') {
alert("Enter a name for the summer time zone");
WebUtil.stopWait();
return;
}
if (!var2.value) {
alert("Enter hours offset from UTC for the summer time zone");
WebUtil.stopWait();
return;
} else if (!(parseInt(var2.value) >= -23 && parseInt(var2.value) <= 23)) {
alert("Time Zone hours should be between -23 and 23");
WebUtil.stopWait();
return;
}
if (!var3.value) {
alert("Enter minutes offset from UTC for the summer time zone");
WebUtil.stopWait();
return;
} else if (!(parseInt(var3.value) >= 0 && parseInt(var3.value) <= 59)) {
alert("Time Zone minutes should be between 0 and 59");
WebUtil.stopWait();
return;
}
var nsm = document.getElementsByName('stimesmonth')[0];
var nswk = document.getElementsByName('stimesweek')[0];
var nsd = document.getElementsByName('stimesday')[0];
var nem = document.getElementsByName('stimeemonth')[0];
var newk = document.getElementsByName('stimeeweek')[0];
var ned = document.getElementsByName('stimeeday')[0];
var nst = document.getElementsByName('stimeshour')[0];
if (!this.valtime(nst.value)) {
alert("Starting time should be in the form HH:MM");
WebUtil.stopWait();
return;
}
var net = document.getElementsByName('stimeehour')[0];
if (!this.valtime(net.value)) {
alert("Ending time should be in the form HH:MM");
WebUtil.stopWait();
return;
}
if(nswk.value == newk.value && nsd.value == ned.value && nsm.value == nem.value) {
alert("Start and end date/time cannot be the same.");
WebUtil.stopWait();
return;
}
var newstime="clock summer-time "+var1.value+" recurring "+
nswk.value + " " + nsd.value + " " +  nsm.value + " " +
nst.value + " " + newk.value + " " + ned.value + " " +
nem.value + " " + net.value + " " + var2.value+" "+
var3.value;
if(JsspCore.trim(this.oldstime)!=JsspCore.trim(newstime))
{
if (ArciHelper.isReadOnlyUser()) {
alert("You do not have permission to change the summer time setting.");
WebUtil.stopWait();
return;
}
commands[commands.length] = newstime;
}
}
else
{
var newstime = "no clock summer-time";
if (this.oldstime != '') {
if (JsspCore.trim(this.oldstime).match(/not enabled/) == null) {
if (ArciHelper.isReadOnlyUser()) {
alert("You do not have permission to change the summer time setting.");
WebUtil.stopWait();
return;
}
commands[commands.length] = newstime;
}
}
}
this.viewcommandlist = commands;
}
this.valtime = function(tim)
{
var r=/^[-]?\d?\d:\d?\d$/;
if(! r.test(tim)) return false;
var tcm = tim.split(":");
if (tcm.length != 2)
{
return false;
}
if ((parseInt(tcm[0], 10) < -23) ||
(parseInt(tcm[0], 10) > 23))
{
return false;
}
if ((parseInt(tcm[1], 10) < 0) ||
(parseInt(tcm[1], 10) > 59))
{
return false;
}
return true;
}
this.valtime2 = function(tim)
{
var r=/^[-]?\d?\d:\d?\d$/;
if(! r.test(tim)) return false;
var tcm = tim.split(":");
if (tcm.length != 2)
{
return false;
}
if ((parseInt(tcm[0], 10) < 0) ||
(parseInt(tcm[0], 10) > 23))
{
return false;
}
if ((parseInt(tcm[1], 10) < 0) ||
(parseInt(tcm[1], 10) > 59))
{
return false;
}
return true;
}
function showValidMsg(msg){
alert(msg);
WebUtil.stopWait();
}
this.onUpdate = function()
{
if (ArciHelper.isReadOnlyUser()) {
showValidMsg("You do not have permission to change the clock setting.");
return;
}
var commands = new Array();
var errstr = "";
var res='';
var cmd = '';
var var1 = document.getElementsByName('tzname')[0];
var var2 = document.getElementsByName('tzhours')[0];
var var3 = document.getElementsByName('tzminutes')[0];
if (var1.value == ''){
showValidMsg("Enter a name for the time zone");
return;
}
if (!var2.value){
showValidMsg("Enter hours offset from UTC for time zone");
return;
}
else if ((!(parseInt(var2.value) >= -23 && parseInt(var2.value) <= 23))||(var2.value.search(/[.]/g)!= -1)){
showValidMsg("Time Zone hours should be between -23 and 23");
return;
}
if (!var3.value){
showValidMsg("Enter minutes offset from UTC for time zone");
return;
}
else if ((!(parseInt(var3.value) >= 0 && parseInt(var3.value) <= 59))||(var3.value.search(/[.]/g)!= -1)){
showValidMsg("Time Zone minutes should be between 0 and 59");
return;
}
var ntp_auth_status = document.getElementsByName('ntp_auth');
if(this.ntp_auth_status != ntp_auth_status[0].checked) {
if(ntp_auth_status[0].checked) {
commands[commands.length] = 'ntp authenticate';
} else {
commands[commands.length] = 'no ntp authenticate';
}
}
var olist = this.ntpservers;
var nlist = this.newntpservers;
for(var i=0; i<olist.length; i++) {
var count = 0;
while(count < nlist.length && olist[i].ipaddr != nlist[count].ipaddr)
count++;
if(count >= nlist.length)
commands[commands.length] = "no ntp server \"" + olist[i].ipaddr + "\"";
}
for(var i=0; i<nlist.length; i++) {
var count = 0;
while(count < olist.length && (nlist[i].ipaddr != olist[count].ipaddr || nlist[i].iburst != olist[count].iburst  ||  nlist[i].authkey != olist[count].authkey))
count++;
if(count >= olist.length) {
var cmd = "ntp server \"" + this.newntpservers[i].ipaddr + "\" ";
cmd += (this.newntpservers[i].iburst) ? "iburst" : "";
if(!(this.newntpservers[i].authkey == "" || this.newntpservers[i].authkey == "--"))
cmd += " key " + this.newntpservers[i].authkey;
commands[commands.length] = cmd;
}
}
var auth_key_olist = this.ntpauthkey;
var auth_key_nlist = this.newntpidentification;
for(var i=0; i<auth_key_olist.length; i++) {
var count = 0;
while(count < auth_key_nlist.length && auth_key_olist[i].key != auth_key_nlist[count].key)
count++;
if(count >= auth_key_nlist.length)
commands[commands.length] = "no ntp authentication-key \"" + auth_key_olist[i].key + "\"";
}
for(var i=0; i<auth_key_nlist.length; i++) {
var count = 0;
while(count < auth_key_olist.length && (auth_key_nlist[i].key != auth_key_olist[count].key))
count++;
if(count >= auth_key_olist.length) {
var cmd = "ntp authentication-key " + this.newntpidentification[i].key + " md5 " + this.newntpidentification[i].md5;
commands[commands.length] = cmd;
}
}
var trust_key_olist = this.ntptrustkey;
var trust_key_nlist = this.newntptrustkey;
for(var i=0; i<trust_key_olist.length; i++) {
var count = 0;
while(count < trust_key_nlist.length && trust_key_olist[i].trusted_key != trust_key_nlist[count].trusted_key)
count++;
if(count >= trust_key_nlist.length)
commands[commands.length] = "no ntp trusted-key \"" + trust_key_olist[i].trusted_key + "\"";
}
for(var i=0; i<trust_key_nlist.length; i++) {
var count = 0;
while(count < trust_key_olist.length && (trust_key_nlist[i].trusted_key != trust_key_olist[count].trusted_key))
count++;
if(count >= trust_key_olist.length) {
var cmd = "ntp trusted-key " + this.newntptrustkey[i].trusted_key;
commands[commands.length] = cmd;
}
}
var bClockCmd = "exit $ clock set ";
var aClockCmd = "";
var vm = document.getElementsByName("cmSetting")[0];
if(vm.checked) {
var dateObj = new Date();
aClockCmd += dateObj.getFullYear()+" "+this.moAbArray[dateObj.getMonth()]+" "+dateObj.getDate()+" "+dateObj.getHours()+" "+dateObj.getMinutes()+" "+dateObj.getSeconds();
} else {
if(this.isClockChanged) {
var swClock = this.getSwitchClock();
var year = document.getElementsByName("dYear")[0];
var month = document.getElementsByName("dMonth")[0];
var day = document.getElementsByName("dDay")[0];
var hour = document.getElementsByName("tHour")[0];
var min = document.getElementsByName("tMin")[0];
var sec = document.getElementsByName("tSec")[0];
if(swClock.sDate != day.value || swClock.sMonth != month.value || swClock.sYear != year.value || swClock.sHour != hour.value || swClock.sMin != min.value || swClock.sSec != sec.value) {
aClockCmd += year.value+" "+this.moAbArray[(this.mapMonthToNum(month.value)-1)]+" "+day.value+" "+hour.value+" "+min.value+" "+sec.value;
var user_stamp = new Date(parseInt(year.value), this.mopArray[month.value], parseInt(day.value), parseInt(hour.value), parseInt(min.value), parseInt(sec.value));
var sw_stamp = new Date(parseInt(swClock.sYear), this.mopArray[swClock.sMonth], parseInt(swClock.sDate), parseInt(swClock.sHour), parseInt(swClock.sMin), parseInt(swClock.sSec));
this.giveWarning = (Math.round(((user_stamp.getTime() - sw_stamp.getTime()) / (60*1000))) >= WebUtil.maxWebSession);
}
}
}
if(this.giveWarning) {
if(!confirm("The new clock values will expire the current session. Do you want to proceed?")) {
WebUtil.stopWait();
this.show();
return;
}
}
if(aClockCmd.length) {
if (!confirm("Changing the system clock will require a reboot of the controller. Do you want to proceed?")) {
WebUtil.stopWait();
this.show();
return;
}
commands[commands.length] = bClockCmd+aClockCmd;
}
var var3=document.getElementsByName('tzminutes')[0];
var showRes=WebUtil.show('result',true);
if(var1.value.length < 3|| var1.value.length>5 || var1.value.search(':')==0) {
res="<font color='red'>Time Zone name should be 3 to 5 characters long and should not start with a leading ':' </font>";
showRes.innerHTML=res;
return;
}
else if(var1.value.match(/[0-9]/g)){
res="<font color='red'>Enter a valid timezone name without numeric characters.</font>";
showRes.innerHTML=res;
return;
}
var newtz="clock timezone "+var1.value+" "+var2.value+" "+var3.value;
if(JsspCore.trim(this.oldtz)!=JsspCore.trim(newtz))
{
cmd = "?" + newtz;
var myDoc = WebUtil.execXml (WebUtil.execFPCliCommandXml +cmd);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult (myDoc);
if (WebUtil.isError (dataNode))
{
res="<font color='red'>Error changing configuration :" + WebUtil.isError (dataNode)+"</font>";
showRes.innerHTML=res;
return;
}
}
var vm = document.getElementsByName('dst-enabled')[0];
if (vm.checked) {
var var1 = document.getElementsByName('stimename')[0];
var var2 = document.getElementsByName('stimehours')[0];
var var3 = document.getElementsByName('stimeminutes')[0];
if (var1.value.length < 3 || var1.value.length > 5) {
res="<font color='red'>Time Zone name should be 3 to 5 characters long</font>";
showRes.innerHTML=res;
return;
}
if (var1.value == '') {
alert("Enter a name for the summer time zone");
WebUtil.stopWait();
return;
}
if (!var2.value) {
alert("Enter hours offset from UTC for the summer time zone");
WebUtil.stopWait();
return;
} else if (!(parseInt(var2.value) >= -23 && parseInt(var2.value) <= 23)) {
alert("Time Zone hours should be between -23 and 23");
WebUtil.stopWait();
return;
}
if (!var3.value) {
alert("Enter minutes offset from UTC for the summer time zone");
WebUtil.stopWait();
return;
} else if (!(parseInt(var3.value) >= 0 && parseInt(var3.value) <= 59)) {
alert("Time Zone minutes should be between 0 and 59");
WebUtil.stopWait();
return;
}
var nsm = document.getElementsByName('stimesmonth')[0];
var nswk = document.getElementsByName('stimesweek')[0];
var nsd = document.getElementsByName('stimesday')[0];
var nem = document.getElementsByName('stimeemonth')[0];
var newk = document.getElementsByName('stimeeweek')[0];
var ned = document.getElementsByName('stimeeday')[0];
var nst = document.getElementsByName('stimeshour')[0];
if (!this.valtime2(nst.value)) {
alert("Starting time should be in the form HH:MM");
WebUtil.stopWait();
return;
}
var net = document.getElementsByName('stimeehour')[0];
if (!this.valtime2(net.value)) {
alert("Ending time should be in the form HH:MM");
WebUtil.stopWait();
return;
}
if(nswk.value == newk.value && nsd.value == ned.value && nsm.value == nem.value) {
alert("Start and end date/time cannot be the same.");
WebUtil.stopWait();
return;
}
var newstime="clock summer-time "+var1.value+" recurring "+
nswk.value + " " + nsd.value + " " +  nsm.value + " " +
nst.value + " " + newk.value + " " + ned.value
+ " " +  nem.value + " " + net.value + " "
+ var2.value + " " + var3.value;
if(JsspCore.trim(this.oldstime)!=JsspCore.trim(newstime)) {
var myDoc = WebUtil.execXml (WebUtil.execFPCliCommandXml +"?" + newstime);
var dataNode = null;
if (myDoc != null) {
dataNode = WebUtil.getResult (myDoc);
this.oldstime = newstime;
}
if (WebUtil.isError (dataNode)) {
res="<font color='red'>" + WebUtil.isError (dataNode)+"</font>";
showRes.innerHTML=res;
return;
}
}
} else {
var newstime = "no clock summer-time";
if(this.oldstime != "" && (JsspCore.trim(this.oldstime)!=JsspCore.trim(newstime))) {
var myDoc = WebUtil.execXml (WebUtil.execFPCliCommandXml +"?" + newstime);
var dataNode = null;
if (myDoc != null) {
dataNode = WebUtil.getResult (myDoc);
this.oldstime = newstime;
}
if (WebUtil.isError (dataNode)) {
res="<font color='red'>"+ WebUtil.isError (dataNode)+"</font>";
showRes.innerHTML=res;
return;
}
}
}
for (var n = 0; n < commands.length; n++) {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+commands[n]);
if(this.giveWarning) {
window.location = "/screens/wms/wms.login";
}
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
var clrs = "red";
errstr =WebUtil.isError (dataNode);
this.getResult(errstr,clrs);
res="<font color='red'>"+errstr+"</font>";
showRes.innerHTML=res;
WebUtil.stopWait();
return;
}
}
this.deletedNTPServers=new Array();
this.show();
WebUtil.stopWait();
var showRes=WebUtil.show('result',true);
res="<font color=blue>Configuration Updated successfully</font>";
showRes.innerHTML=res;
}
this.onAddNTP = function()
{
var ntp_auth_radio = document.getElementsByName('ntp_auth');
var tableHTML = "";
tableHTML+="<table class='datatable'>";
tableHTML +="<tr><td align='left' class='labelcell' width='30%'>Enter NTP Server</td>";
tableHTML += "<td><input type='text' name='ntpaddrtext'></td></tr>";
tableHTML +="<tr><td align='left' class='labelcell' width='30%'>iburst mode</td>";
tableHTML += "<td><input type='checkbox' name='ntpaddrcheck'></td></tr>";
tableHTML +="<tr id='key_auth_id' style='display:none;'>";
tableHTML += "<td align='left' class='labelcell' width='30%'>Key Identification</td>";
tableHTML += "<td id='key_auth_td'></td>";
tableHTML +="</tr>";
tableHTML +="<tr><td></td><td align='left'><input type='button' name='addntpbtn' value='Add' class='button' onclick='ClockConfig.onAddNTPServer(null)'>&nbsp;<input type='button' value=' Cancel ' class='button' onClick='ClockConfig.onAddNTPCancel()'></td></tr>";
tableHTML +="</table>";
var ntp = document.getElementById('addntp');
ntp.innerHTML = tableHTML;
var str = "<input type='text' name='keyauth' maxlenght='5' size='8'>";
document.getElementById('key_auth_td').innerHTML = str;
document.getElementById('key_auth_id').style.display="";
document.getElementsByName('addntpbtn')[0].style.display='none';
}
this.onEditNTP = function(index) {
var ipaddr = this.newntpservers[index].ipaddr;
var burst = (this.newntpservers[index].iburst);
var authkey = (this.newntpservers[index].authkey == "--") ? "" : this.newntpservers[index].authkey;
var ntp_auth_radio = document.getElementsByName('ntp_auth');
var tableHTML = "";
tableHTML+="<table class='datatable'>";
tableHTML +="<tr><td align='left' class='labelcell' width='30%'>Enter NTP Server</td>";
tableHTML += "<td><input type='text' name='ntpaddrtext' value='"+ipaddr+"' readonly></td></tr>";
tableHTML +="<tr><td align='left' class='labelcell' width='30%'>iburst mode</td>";
if(burst) {
tableHTML += "<td><input type='checkbox' name='ntpaddrcheck' checked></td></tr>";
} else {
tableHTML += "<td><input type='checkbox' name='ntpaddrcheck'></td></tr>";
}
tableHTML +="<tr id='key_auth_id' style='display:none;'>";
tableHTML += "<td align='left' class='labelcell' width='30%'>Key Identification</td>";
tableHTML += "<td id='key_auth_td'></td>";
tableHTML +="</tr>";
tableHTML +="<tr><td></td><td align='left'><input type='button' name='addntpbtn' value='Update' class='button' onclick='ClockConfig.onAddNTPServer("+index+")'>&nbsp;<input type='button' value=' Cancel ' class='button' onClick='ClockConfig.onAddNTPCancel()'></td></tr>";
tableHTML +="</table>";
var ntp = document.getElementById('addntp');
ntp.innerHTML = tableHTML;
var str = "<input type='text' name='keyauth' maxlenght='5' size='8' value=\""+authkey+"\">";
document.getElementById('key_auth_td').innerHTML = str;
document.getElementById('key_auth_id').style.display="";
document.getElementsByName('addntpbtn')[0].style.display='none';
}
this.onDeleteNTP = function(ntpaddr,j)
{
if(!confirm("Are you sure you want to delete the NTP Server?"))
return;
for(var j=0;j<this.newntpservers.length;j++) {
if(ntpaddr == this.newntpservers[j].ipaddr) {
this.removeElement(j);
break;
}
}
ClockConfig.netServerTable(this.newntpservers);
}
this.onDeleteNTPAuth = function(auth_key,j)
{
if(!confirm("Are you sure you want to delete the NTP Identification Key?"))
return;
for(var j=0;j<this.newntpidentification.length;j++) {
if(auth_key == this.newntpidentification[j].key) {
for (var i=j;i<this.newntpidentification.length;i++) {
this.newntpidentification[i] = this.newntpidentification[i + 1];
}
this.newntpidentification.length = this.newntpidentification.length-1;
break;
}
}
ClockConfig.netAuthTable(this.newntpidentification);
}
this.onDeleteTrusted = function(trust_key,j) {
if(!confirm("Are you sure you want to delete the NTP Trusted Key?"))
return;
for(var j=0;j<this.newntptrustkey.length;j++) {
if(trust_key == this.newntptrustkey[j].trusted_key) {
for (var i=j;i<this.newntptrustkey.length;i++) {
this.newntptrustkey[i] = this.newntptrustkey[i + 1];
}
this.newntptrustkey.length = this.newntptrustkey.length-1;
break;
}
}
ClockConfig.netTrustedTable(this.newntptrustkey);
}
this.removeElement = function(elementnr)
{
for (var i=elementnr;i<this.newntpservers.length;i++) {
this.newntpservers[i] = this.newntpservers[i + 1];
}
this.newntpservers.length=this.newntpservers.length-1;
}
this.onAddNTPServer = function(index)
{
var ntpaddr = document.getElementsByName('ntpaddrtext')[0].value;
var iburstmode = document.getElementsByName('ntpaddrcheck')[0];
var ntp_auth_radio = document.getElementsByName('ntp_auth');
var authkey = null;
authkey = document.getElementsByName('keyauth')[0].value;
var dispStr = ntpaddr;
dispStr += (iburstmode.checked) ? " (iburst)" : "";
var flagip="";
var arrayIP = new Array;
arrayIP=ntpaddr.split (".");
if (arrayIP.length == 4)
{
if(parseInt(arrayIP[0])==127)
{
flagip="127.*.*.* is reserved.";
}
else if(parseInt(arrayIP[0])==0 && parseInt(arrayIP[1])==0
&& parseInt(arrayIP[2])==0 && parseInt(arrayIP[3])==0)
{
flagip = "";
}
else
{
flagip=WebUtil.validateIP(ntpaddr);
}
}
else
{
flagip=WebUtil.validateIP(ntpaddr,"v6");
}
if(flagip.length != 0)
{
flagip="Enter a Valid IP Address";
var clrs = "red";
this.getResult("Add NTP Server Address :"+flagip,clrs);
return;
}
if(authkey != null) {
if(authkey<0 || authkey>65535)
{
var clrs = "red";
this.getResult("Identification key value should be between 1 to 65535",clrs);
return;
}
else if(isNaN(authkey))
{
var clrs = "red";
this.getResult("Identification key value should be between 1 to 65535",clrs);
return;
}
}
var count = 0;
while(count<this.newntpservers.length && this.newntpservers[count].ipaddr != ntpaddr)
count++;
if(index!=null)
{
this.newntpservers[index].ipaddr = ntpaddr;
this.newntpservers[index].iburst = (iburstmode.checked);
if(authkey != null) {
this.newntpservers[index].authkey = authkey;
} else {
this.newntpservers[index].authkey = "--";
}
}
else
{
var newNsLength = this.newntpservers.length;
this.newntpservers[newNsLength] = new Object();
this.newntpservers[newNsLength].ipaddr = ntpaddr;
this.newntpservers[newNsLength].iburst = (iburstmode.checked);
if(authkey != null) {
this.newntpservers[newNsLength].authkey = authkey;
} else {
this.newntpservers[newNsLength].authkey = "--";
}
}
var ntp = document.getElementById('addntp');
ntp.innerHTML = " ";
document.getElementsByName('addntpbtn')[0].style.display='';
this.getResult("","red");
ClockConfig.netServerTable(this.newntpservers);
}
this.onAddNTPCancel = function()
{
var ntp = document.getElementById('addntp');
ntp.innerHTML = "";
document.getElementsByName('addntpbtn')[0].style.display='';
this.getResult("","red");
}
this.onAddNTPAuth = function(index)
{
var auth_key = document.getElementsByName('auth_key')[0].value;
var md5_key = document.getElementsByName('md5_key')[0].value;
if(auth_key == ""){
var clrs = "red";
this.getResult("Identification key value cannot be blank.",clrs);
return;
}
else{
if(auth_key<0 || auth_key>65535)
{
var clrs = "red";
this.getResult("Identification key value should be between 1 to 65535.",clrs);
return;
}
else if(isNaN(auth_key))
{
var clrs = "red";
this.getResult("Identification key value should be between 1 to 65535.",clrs);
return;
}
}
if(md5_key == ""){
var clrs = "red";
this.getResult("Md5 Secret value cannot be blank.",clrs);
return;
}
var length = this.newntpidentification.length;
this.newntpidentification[length] = new Object();
this.newntpidentification[length].key = auth_key;
this.newntpidentification[length].md5 = md5_key;
document.getElementById('auth_key_id').value="";
document.getElementById('md5_key_id').value="";
ClockConfig.netAuthTable(this.newntpidentification);
}
this.onAddTrustedKey = function(index)
{
var trusted_key = document.getElementsByName('trusted_key')[0].value;
if(trusted_key != null) {
if(trusted_key<1 || trusted_key>65535)
{
alert("Trusted key value should be between 1 to 65535");
document.getElementsByName('trusted_key')[0].focus();
return;
}
else if(isNaN(trusted_key))
{
alert("Trusted key value should be between 1 to 65535");
document.getElementsByName('trusted_key')[0].focus();
return;
}
}
var length = this.newntptrustkey.length;
this.newntptrustkey[length] = new Object();
this.newntptrustkey[length].trusted_key = trusted_key;
document.getElementsByName('trusted_key')[0].value = "";
ClockConfig.netTrustedTable(this.newntptrustkey);
}
this.getResult = function(res,clr)
{
var tableHTML1 = "";
tableHTML1 += "<font color='"+clr+"'>"+res+"</font><br />";
var result = document.getElementById('result');
result.innerHTML = tableHTML1;
}
this.dst_enable = function(enflag)
{
var tableHTML = "";
var showRes=WebUtil.show('result',true);
showRes.innerHTML = "<br />";
var stimes=this.stime.split(' ');
if (enflag == false)
{
var vm = document.getElementsByName('dst-enabled')[0];
vm.checked = false;
var vm = document.getElementsByName('dst-disabled')[0];
vm.checked = true;
stimes[0] = "no";
stimes[1] = "clock";
stimes[2] = "summer-time";
}
else
{
var vm = document.getElementsByName('dst-enabled')[0];
vm.checked = true;
var vm = document.getElementsByName('dst-disabled')[0];
vm.checked = false;
if (this.stime.match(/not enabled/)) {
stimes[0] = "clock";
stimes[1] = "summer-time";
stimes[2] = "PDT";
stimes[3] = "recurring";
stimes[4] = "first";
stimes[5] = "sunday";
stimes[6] = "april";
stimes[7] = "02:00";
stimes[8] = "last";
stimes[9] = "sunday";
stimes[10] = "october";
stimes[11] = "02:00";
stimes[12] = "";
stimes[13] = "";
}
else if(stimes.length<6)
{
stimes[stimes.length] = "first";
stimes[stimes.length] = "sunday";
stimes[stimes.length] = "april";
stimes[stimes.length] = "02:00";
stimes[stimes.length] = "last";
stimes[stimes.length] = "sunday";
stimes[stimes.length] = "october";
stimes[stimes.length] = "02:00";
stimes[stimes.length] = "";
stimes[stimes.length] = "";
}
else
{
if (stimes.length < 13)
{
stimes[stimes.length] = "";
}
if (stimes.length < 14)
{
stimes[stimes.length] = "";
}
}
var summerTimeHour = (stimes[12] == "") ? 0 : stimes[12];
var summerTimeMinute = (stimes[13] == "") ? 0 : stimes[13];
tableHTML+="<table class='datatable'>";
tableHTML +="<tr align='left'><td class='labelcell'>Summer Offset from UTC</td><td>Summer Time Zone Name &nbsp; <input type='text' name='stimename' maxlength=5 size=10 value='"+stimes[2]+"'> Hours(-23 to 23)&nbsp;<input type='textbox' name='stimehours' maxlength=3 value='"+summerTimeHour+"' size='3'> Minutes(0-59)&nbsp; <input type='text' name='stimeminutes' maxlength=2 value='"+summerTimeMinute+"' size=2'></td></tr>"
tableHTML += "<tr align='left'><td class='labelcell'>Recurrence</td><td>"
tableHTML += "&nbsp Starting week<select name='stimesweek'>"
tableHTML += "</select>";
tableHTML += "&nbsp Starting day<select name='stimesday'>"
tableHTML += "</select>";
tableHTML += "&nbsp Starting month<select name='stimesmonth'>"
tableHTML += "</select>";
tableHTML += "Starting hour<input type='text' name='stimeshour' maxlength=6 size=10 value='"+stimes[7]+"'></td></tr>"
tableHTML += "<tr align='left'><td class='labelcell'>&nbsp;<td>Ending week&nbsp;&nbsp;<select name='stimeeweek'>"
tableHTML += "</select>";
tableHTML += "&nbsp Ending day&nbsp;&nbsp;<select name='stimeeday'>"
tableHTML += "</select>";
tableHTML += "&nbsp Ending month&nbsp;&nbsp;<select name='stimeemonth'>"
tableHTML += "</select>";
tableHTML += "&nbsp Ending hour&nbsp;&nbsp;<input type='text' name='stimeehour' maxlength=6 size=10 value='"+stimes[11]+"'></td>"
tableHTML += "</tr></table>";
}
var vm = document.getElementById('dst-info');
vm.innerHTML = tableHTML;
if (enflag)
{
this.fill_week_select("stimesweek", stimes[4]);
this.fill_week_select("stimeeweek", stimes[8]);
this.fill_day_select("stimesday", stimes[5]);
this.fill_day_select("stimeeday", stimes[9]);
this.fill_month_select("stimesmonth", stimes[6]);
this.fill_month_select("stimeemonth", stimes[10]);
}
}
this.fill_week_select = function(tag, val)
{
var vm = document.getElementsByName(tag)[0];
var weeks = new Array( "First", "Week 1", "Week 2", "Week 3", "Week 4", "Last");
var weekvals = new Array( "first", "1", "2", "3", "4", "last");
if (vm)
{
var i = 0;
for (i = 0; i < 6; i++)
{
vm.options[vm.options.length] = new Option(weeks[i],weekvals[i]);
if (weekvals[i] == val)
{
vm.selectedIndex = i;
}
}
}
}
this.fill_day_select = function(tag, val)
{
var vm = document.getElementsByName(tag)[0];
var days = new Array( "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat");
var dayvals = new Array( "sunday", "monday", "tuesday", "wednesday",
"thursday", "friday", "saturday");
if (vm)
{
var i = 0;
for (i = 0; i < 7; i++)
{
vm.options[vm.options.length] = new Option(days[i],dayvals[i]);
if (dayvals[i] == val)
{
vm.selectedIndex = i;
}
}
}
}
this.fill_month_select = function(tag, val)
{
var vm = document.getElementsByName(tag)[0];
var mons = new Array("January", "February", "March", "April", "May",
"June", "July", "August", "September", "October", "November",
"December");
var monvals = new Array("january", "february", "march", "april", "may",
"june", "july", "august", "september", "october", "november",
"december");
if (vm)
{
var i = 0;
for (i = 0; i < 12; i++)
{
vm.options[vm.options.length] = new Option(mons[i],monvals[i]);
if (monvals[i] == val)
{
vm.selectedIndex = i;
}
}
}
}
this.mapMonthToNum = function(word) {
var cMonth = 0;
switch(word) {
case "Jan": cMonth=1; break;
case "Feb": cMonth=2; break;
case "Mar": cMonth=3; break;
case "Apr": cMonth=4; break;
case "May": cMonth=5; break;
case "Jun": cMonth=6; break;
case "Jul": cMonth=7; break;
case "Aug": cMonth=8; break;
case "Sep": cMonth=9; break;
case "Oct": cMonth=10; break;
case "Nov": cMonth=11; break;
case "Dec": cMonth=12; break;
}
return cMonth;
}
this.showCalendar = function(cDate, cMonth, cYear) {
var sDate = "";
var sYear = "";
if(!cDate) {
var dObj = this.getSwitchClock();
var vmDay   = document.getElementsByName("dDay")[0];
var vmMonth = document.getElementsByName("dMonth")[0];
var vmYear  = document.getElementsByName("dYear")[0];
if(vmDay.value != dObj.sDate || vmMonth.value != dObj.sMonth || vmYear.value != dObj.sYear) {
sDate = vmDay.value;
cMonth = this.mapMonthToNum(vmMonth.value);
sYear = vmYear.value;
} else {
sDate = dObj.sDate;
sYear = dObj.sYear;
cMonth = this.mapMonthToNum(dObj.sMonth);
}
}
var aCal = document.getElementsByName("calAnchor")[0];
var vm = document.getElementById("calInput-section");
if(vm) {
var aCalPos = this.findPosition(aCal);
vm.style.width= (18*7)+'px';
vm.style.left = aCalPos.cLeft+20+"px";
vm.style.top  = aCalPos.cTop+"px";
if(!cDate)
vm.innerHTML  = buildCal(sDate, cMonth, sYear, "", "labelcell", "", "tdcal", false);
else
vm.innerHTML  = buildCal(cDate, cMonth, cYear, "", "labelcell", "", "tdcal", true);
vm.style.display  = "block";
}
}
this.hideCalendar = function() {
var vm = document.getElementById("calInput-section");
vm.innerHTML = "";
vm.style.display = "none";
}
this.popSelectedDate = function(curdate, curmonth, curyear) {
this.setClockFlag();
curdate  = parseInt(curdate);
curmonth = parseInt(curmonth);
curyear  = parseInt(curyear);
var vmDay   = document.getElementsByName("dDay")[0];
var vmMonth = document.getElementsByName("dMonth")[0];
var vmYear  = document.getElementsByName("dYear")[0];
for(var da=0; da<vmDay.options.length; da++) {
if(vmDay.options[da].value == curdate)
vmDay.selectedIndex = da;
}
for(var mo=0; mo<vmMonth.options.length; mo++) {
if(this.mapMonthToNum(vmMonth.options[mo].value) == curmonth)
vmMonth.selectedIndex = mo;
}
vmYear.value = curyear;
this.hideCalendar();
}
this.findPosition = function(obj) {
var pos = new Object();
var curleft = curtop = 0;
if (obj.offsetParent) {
curleft = obj.offsetLeft
curtop = obj.offsetTop
while (obj = obj.offsetParent) {
curleft += obj.offsetLeft
curtop += obj.offsetTop
}
}
pos.cLeft = curleft;
pos.cTop  = curtop;
return pos;
}
this.disableFields = function() {
var ucmSetting = document.getElementsByName("cmSetting")[0];
var cArray = new Array("dDay", "dMonth", "dYear", "calAnchor", "tHour", "tMin", "tSec");
for(var i=0; i<cArray.length; i++) {
var vm = document.getElementsByName(cArray[i])[0];
if(vm) vm.disabled = ucmSetting.checked;
}
}
this.popNoOfDays = function(type) {
this.setClockFlag();
var vmDay = document.getElementsByName("dDay")[0];
var vmMonth = document.getElementsByName("dMonth")[0];
var vmYear  = document.getElementsByName("dYear")[0];
var oVal = vmDay.value;
vmDay.options.length = 0;
var noOfDays = this.daArray[(this.mapMonthToNum(vmMonth.value)-1)];
if(vmMonth.value.toLowerCase() == "feb" && (vmYear.value%4) == 0)
noOfDays+=1;
for(var i=0; i<noOfDays; i++) {
vmDay.options[i] = new Option((i+1), (i+1), false, ((i+1)==oVal));
}
}
this.setClockFlag = function() {
if(!this.isClockChanged)
this.isClockChanged = true;
}
}
ClockConfig = new ClockConfig();
function ThresholdConfig() {
this.oldThresholdConfig = null;
this.viewcommandlist    = new Array();
this.newThresholdConfig = null;
this.onUpdate = function() {
if (ArciHelper.isReadOnlyUser()) {
alert("You do not have permission to change the clock setting.");
WebUtil.stopWait();
return;
}
if(!this.validateAndStoreCommands()) {
return;
}
if(this.viewcommandlist.length == 0) {
WebUtil.stopWait();
var showRes=WebUtil.show('result',true);
res="<font color=red>No changes made.</font>";
showRes.innerHTML=res;
return;
}
for (var n = 0; n < this.viewcommandlist.length; n++) {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+this.viewcommandlist[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
var clrs = "red";
errstr =WebUtil.isError (dataNode);
this.getResult(errstr,clrs);
res="<font color='red'>"+errstr+"</font>";
showRes.innerHTML=res;
WebUtil.stopWait();
return;
}
}
this.show();
WebUtil.stopWait();
var showRes=WebUtil.show('result',true);
res="<font color=blue>Configuration updated successfully.</font>";
showRes.innerHTML=res;
}
this.ToggleCommands = function(srcElt) {
if(!this.validateAndStoreCommands()) {
return;
}
var resVm = document.getElementById("result");
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
resVm.innerHTML = "&nbsp;";
}
else{
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
if (ArciHelper.isReadOnlyUser()) {
alert("You do not have permission to change the threshold setting.");
WebUtil.stopWait();
return;
}
if(this.viewcommandlist != "") {
for (var n = 0; n < this.viewcommandlist.length; n++) {
tableHTML += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" + this.viewcommandlist[n] +"<br />";
}
}
if( this.viewcommandlist.length == 0 )
tableHTML += WebUtil.noChangeMsg;
tableHTML += "</td></tr>";
tableHTML +="</table>";
elt.innerHTML = tableHTML;
}
}
this.validateAndStoreCommands = function() {
this.viewcommandlist = new Array();
for(var idx=1;idx<this.oldThresholdConfig.length;idx++) {
var newValue = document.getElementById(this.oldThresholdConfig[idx]["id"]).value;
if(newValue < 1 || newValue > 100 ) {
alert("'"+this.oldThresholdConfig[idx]["column"]+ "' is percentage. The value should not be less than 1 or greater than 100");
return false;
} else if( this.oldThresholdConfig[idx]["value"] != newValue ){
this.viewcommandlist[this.viewcommandlist.length] = this.oldThresholdConfig[idx]["cmd"] + newValue;
}
}
return true;
}
this.getThresholdValues = function() {
var valuesArray = new Array();
var valueObject = new Array();
var cmd = "show threshold all";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return null;
}
var tables           = WebUtil.parseCliTable(xDoc);
var table            = tables[0];
var tableName        = table["name"];
var tableHeader      = table["th"];
var tableHeaderIndex = table["thixs"];
var tableRows        = table["rows"];
var tabHeaderName    = (oem_shortname.match("Alcatel")) ? tableName.replace("Controller", WebUtil.switchKeyword) : tableName;
valueObject["tableName"] = tabHeaderName;
valuesArray[0]           = valueObject;
for(var idx=0;idx<tableRows.length;idx++) {
valueObject = new Array();
valueObject["column"] = tableRows[idx][0];
valueObject["value"]  = tableRows[idx][1].split(" ")[0];
valueObject["id"]     = valueObject["column"];
valuesArray[idx+1]    = valueObject;
switch (tableRows[idx][0]){
case "Datapath CPU":
valueObject["cmd"]    = "threshold datapath-cpu ";
break;
case "Controlpath CPU":
valueObject["cmd"]    = "threshold controlpath-cpu ";
break;
case "Controlpath Memory":
valueObject["cmd"]    = "threshold controlpath-memory ";
break;
case "Total Tunnels":
valueObject["cmd"]    = "threshold total-tunnel-capacity ";
break;
case "Total Users":
valueObject["cmd"]    = "threshold user-capacity ";
break;
case "Total APs":
valueObject["cmd"]    = "threshold no-of-APs ";
break;
case "Total Locals":
valueObject["cmd"]    = "threshold no-of-locals ";
break;
case "default":
valueObject["cmd"]    = valueObject["column"].toLowerCase()+" ";
break;      }
}
return valuesArray;
}
this.show = function() {
this.oldThresholdConfig = this.getThresholdValues();
var displayAreaHtml =  "";
displayAreaHtml =  WebUtil.headerWithHelp("<h2 class='sectiontitle' align='left'><em> Management > </em> Threshold </h2>", "help_basic.html#Clock");
displayAreaHtml += "<div id='tabcontentscontainer'>";
displayAreaHtml+="<div id='tz' class='genericcontainer'>";
displayAreaHtml +="<div class='containerheader' align='left'><h3>" + this.oldThresholdConfig[0]["tableName"] + "</h3>";
displayAreaHtml +="</div>";
displayAreaHtml+="<table class='datatable'>";
for(var idx=1;idx<this.oldThresholdConfig.length;idx++) {
displayAreaHtml +="<tr align='left'><td class='labelcell' style='width:30%;'>" + this.oldThresholdConfig[idx]["column"] + "</td><td ><input type='text' id='" + this.oldThresholdConfig[idx]["id"] + "' value='" + this.oldThresholdConfig[idx]["value"] + "' size='4' maxlength='3'>%</td></tr>";
}
displayAreaHtml+="</table>";
displayAreaHtml+="</div>";
displayAreaHtml +=WebUtil.showApplyCommandBar("&nbsp;", "ThresholdConfig.ToggleCommands(this)", "WebUtil.startWait(\"ThresholdConfig.onUpdate()\");");
displayAreaHtml += "</div> <br/>";
var x = document.getElementById ('displayArea');
if(x) {
x.innerHTML = displayAreaHtml;
}
}
}
ThresholdConfig = new ThresholdConfig();
var lcdMenu = function() {
var data       = [];
var form_label = [];
var is_allowed = null;
function _get_data() {
var cmd  = "show lcd-menu";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
data = WebUtil.parseCliTable(xDoc) || [];
return data;
}
function _is_allowed() {
if(is_allowed != null) return is_allowed;
var switchModel = WebUtil.getSwitchModel();
var buildType = WebUtil.getBuildType(switchModel);
if((buildType == "porfidio")||(buildType == "grappa")||(buildType == "grozdova")||(buildType == "palinka")||(buildType == "amarula"))
is_allowed = true;
else
is_allowed = false;
return is_allowed;
}
function __set_form_label(label, value) {
if(form_label[label] == null) {
form_label[label] = value;
}
return ;
}
function __gen_checkbox_id(label, value) {
var rslt = [];
var _lbl = label.replace(/\ /g, "_");
rslt["enable"] = _lbl;
rslt["disable"] = _lbl;
__set_form_label(_lbl, value);
return rslt;
}
function __get_form_values() {
var lbl = "", vm, form_data=[];
for(lbl in form_label) {
vm = document.getElementsByName(lbl);
form_data[lbl] = (vm[0].checked) ? "enabled" : "disabled";
}
return form_data;
}
function _build_cmd(is_view) {
var form_data = __get_form_values(), cli_root = "lcd-menu";
var k = 0, commands = [], prefix = (is_view ? "&nbsp;&nbsp;&nbsp;" : cli_root);
if(_is_allowed() == false) {
return commands;
}
for(k=0; k<data[0].rows.length; k++) {
var lbl = data[0].rows[k][0];
var val = data[0].rows[k][1];
var key = lbl.replace(/\ /g, "_");
if(form_data[key] != null && val != form_data[key]) {
if(commands.length == 0 && is_view) {
commands.push(cli_root);
}
if(form_data[key] == "enabled") {
commands.push(prefix+" no disable "+lbl);
} else {
commands.push(prefix+" disable "+lbl);
}
}
}
if(commands.length > 0 && is_view) {
commands.push("!");
}
return commands;
}
function __label_display(str) {
var ix = 0, subs = ["menu", "maintenance", "upgrade-image"];
var _substr = "", _out = (str+''), _space = "&nbsp;&nbsp;&nbsp;";
for(ix=0; ix<subs.length; ix++) {
_substr += (_substr.length ? " " : "");
_substr += subs[ix];
if(str.length == subs[ix].length) {
return _out;
} else if(str == _substr) {
return _out;
}
_out = _out.replace(subs[ix], _space);
}
return _out;
}
function __ucwords(str) {
return (str + '').replace(/^([a-z])|\s+([a-z])/g, function ($1) {
return $1.toUpperCase();
});
}
function _show(divId) {
if(_is_allowed() == false) return "";
data = _get_data();
var str = "", idx = 1, ixh = 0;
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>LCD Menu</h3></div>";
str += "<table class='datatable'><tbody>";
for(idx=(data[0].rows.length-1); idx>0; idx--) {
var row = data[0].rows[idx];
str += "<tr>";
for(ixh=0; ixh<row.length; ixh++) {
switch(ixh) {
case 0:
str += "<td class='labelcell' width='30%'>";
str += __ucwords(__label_display(row[ixh])) + "</td>";
break;
case 1:
var k = "", lbl = __gen_checkbox_id(row[ixh-1], row[ixh]);
str += "<td>";
for(k in lbl) {
str += "<label id='lbl_"+lbl[k]+"'>";
str += "<input type='radio' class='radiocheckbox' name='"+lbl[k]+"'";
if((row[ixh] == "enabled" && k == "enable")||(row[ixh] == "disabled" && k == "disable"))
str += "checked='checked'"
str += " />&nbsp; "+k+"</label>&nbsp;";
}
str += "</td>";
break;
default:
break;
}
}
str += "</tr>";
}
str += "</tbody></table>";
str += "</div>";
if(divId != null) {
var vm = document.getElementById(divId);
vm.innerHTML = str;
return ;
}
return str;
}
return {
get_data: function() {
return _get_data();
},
show: function(divId) {
return _show(divId);
},
build_commands: function(is_view) {
return _build_cmd(is_view);
}
}
} ();
function generalMgmt() {
this.getTelnetNode = function() {
var cmd = "show telnet";
var xDoc = WebUtil.execXml( WebUtil.execFPCliCommandXml+"?"+cmd );
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
var err = "";
if( err = WebUtil.isError(dataNode) ) {
alert( err );
return;
}
return dataNode;
}
this.getTelnetObj = function() {
this.o   = new Object();
var node = this.getTelnetNode();
var row  = node.getElementsByTagName("data");
var cliRegExp = new RegExp("telnet cli is (.*)");
var soeRegExp = new RegExp("telnet soe is (.*)");
for( var i=0; i<row.length; i++ ) {
if(row[i].childNodes[0].nodeValue.match(cliRegExp) != null ) this.o.tcli = RegExp.$1;
else if( row[i].childNodes[0].nodeValue.match(soeRegExp) != null ) this.o.tsoe = RegExp.$1;
else ;
}
}
this.getMmsNode = function() {
var cmd = "show mobility-managers";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
var err = "";
if( err = WebUtil.isError(dataNode ) ) {
alert( err );
return ;
}
return dataNode;
}
this.getMmsObj = function() {
var tmgrData = WebUtil.isEMSEnabled(true);
this.mgrData = tmgrData[1];
this.oldMgr = new Array();
this.newMgr = new Array();
var node = this.getMmsNode();
var row = node.getElementsByTagName("r");
var data = node.getElementsByTagName("data");
for(var i=0; i<row.length; i++) {
var col = row[i].childNodes;
var len = this.oldMgr.length;
var mgr = new Object();
mgr.host     = (col[0].hasChildNodes()) ? col[0].firstChild.nodeValue : "";
mgr.username = (col[1].hasChildNodes()) ? col[1].firstChild.nodeValue : "";
mgr.port     = (col[2].hasChildNodes()) ? col[2].firstChild.nodeValue : "";
mgr.interval = (col[3].hasChildNodes()) ? col[3].firstChild.nodeValue : "";
mgr.retry    = (col[4].hasChildNodes()) ? col[4].firstChild.nodeValue : "";
mgr.rtlsport = (col[5].hasChildNodes()) ? col[5].firstChild.nodeValue : "";
mgr.active   = (col[6].hasChildNodes()) ? col[6].firstChild.nodeValue : "";
mgr.deleted  = false;
mgr.edited   = false;
this.oldMgr[len] = mgr;
this.newMgr[len] = mgr;
}
}
this.getMgmtSrvrsNode = function() {
var cmd = "show mgmt-servers";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
var err = "";
if( err = WebUtil.isError(dataNode ) ) {
alert( err );
return ;
}
return dataNode;
}
this.getMgmtSrvrsObj = function() {
this.AirWave = new Array();
this.XC = new Array();
var node = this.getMgmtSrvrsNode();
var row = node.getElementsByTagName("r");
var data = node.getElementsByTagName("data");
var x=0;y=0;
for(var i=0; i<row.length; i++) {
var mgr = new Object();
var col = row[i].childNodes;
mgr.deleted = false;
mgr.addedNew = false;
mgr.serverType = (col[0].hasChildNodes()) ? col[0].firstChild.nodeValue : "";
var ip = (col[1].hasChildNodes()) ? col[1].firstChild.nodeValue : "";
mgr.serverProfile  = (col[2].hasChildNodes()) ? col[2].firstChild.nodeValue : "";
if(mgr.serverType == "AirWave"){
mgr.airwaveIP = ip;
this.AirWave[x++] = mgr;
}
else if(mgr.serverType == "ALE"){
mgr.XCIP = ip;
this.XC[y++] = mgr;
}
}
}
this.getWebServerNode = function() {
var cmd = "show web-server profile";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
return dataNode;
}
this.getWebServerObj = function() {
var dataNode = this.getWebServerNode();
this.o.wsObj = new Object();
var row = dataNode.getElementsByTagName("r");
for(var i=0; i<row.length; i++) {
var nodeStr = row[i].childNodes;
var param   = nodeStr[0].hasChildNodes() ? WebUtil.decodeUiValue(nodeStr[0].firstChild.nodeValue) : "";
var value   = nodeStr[1].hasChildNodes() ? nodeStr[1].firstChild.nodeValue : "";
if(param == "Cipher Suite Strength") this.o.wsObj.cipherSuiteLength = value;
else if(param == "SSL/TLS Protocol Config") this.o.wsObj.sslProtCfg = value;
else if(param == "Switch Certificate") this.o.wsObj.switchCertificate = value;
else if(param == "Captive Portal Certificate") this.o.wsObj.cpCertificate = value;
else if(param == "IDP Certificate") this.o.wsObj.idpCertificate = value;
else if(param == "User session timeout <30-3600> (seconds)") this.o.wsObj.timeoutSesVal = value;
else if(param == "User absolute session timeout <30-3600> (seconds)") this.o.wsObj.timeoutAbsoluteSesVal = value;
else if(param.match("Web Skype4B Listen Protocol/Port Config")) this.o.wsObj.lynclisteningport = value;
else if(param == "Enable WebUI access on HTTPS port (443)") this.o.wsObj.stdHttps = value;
else if(param == "Management user's WebUI access method") {
this.o.wsObj.upassAccessMethod = false;
this.o.wsObj.certAccessMethod  = false;
if(value.match("username/password")) this.o.wsObj.upassAccessMethod = true;
if(value.match("certificate")) this.o.wsObj.certAccessMethod = true;
} else ;
}
}
this.getSshNode = function() {
var cmd = "show ssh";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
return dataNode;
}
this.getSshObj = function(mode) {
var obj = new Object();
var dataNode = this.getSshNode();
var data = dataNode.getElementsByTagName("data");
for(var i=0; i<data.length; i++) {
var nodeStr = data[i].firstChild.nodeValue;
if(nodeStr.match(new RegExp("DSA (.*)"))) obj.dsa = RegExp.$1;
else if(nodeStr.match("Mgmt User Authentication Method (.*)")) {
obj.upassMethod = false;
obj.pubkeyMethod  = false;
obj.bothMethod  = false;
var authMethod = RegExp.$1;
if(authMethod.match('username/password public-key')) obj.bothMethod = true;
else if(authMethod.match("username/password")) obj.upassMethod = true;
else if(authMethod.match("public-key")) obj.pubkeyMethod = true;
}
else if(nodeStr.match("Ciphers (.*)")) {
obj.cbcCipher = false;
obj.ctrCipher  = false;
obj.bothCipher  = false;
var cipherMethod = RegExp.$1;
if((cipherMethod.search(new RegExp("aes([0-9]*)-ctr")) !== -1) &&
(cipherMethod.search(new RegExp("aes([0-9]*)-cbc")) !== -1)) obj.bothCipher = true;
else if((cipherMethod.search(new RegExp("aes([0-9]*)-ctr")) !== -1)) obj.ctrCipher = true;
else if((cipherMethod.search(new RegExp("aes([0-9]*)-cbc")) !== -1)) obj.cbcCipher = true;
}
else if(nodeStr.match("MACs (.*)")) {
obj.sha1 = true;
obj.sha96  = false;
var macMethod = RegExp.$1;
if(macMethod.match('hmac-sha1,hmac-sha1-96')) obj.sha96 = true;
}
}
if(!mode) {
this.o.sshObj = new Object();
this.o.sshObj = obj;
} else
return obj;
}
this.init = function() {
if(!this.fipsBuild)
this.getTelnetObj();
this.getWebServerObj();
this.getSshObj();
}
this.popValues = function() {
if(!this.fipsBuild) {
var tcli = document.getElementsByName("telnetCli")[0];
tcli.checked = ( this.o.tcli.match("enabled") ) ? true : false;
}
var stdHttps = document.getElementsByName("stdHttps")[0];
stdHttps.checked = eval( this.o.wsObj.stdHttps );
CertMgr.getCertObj("ServerCert", true);
var cList = CertMgr.cList;
var tugcMms  = document.getElementsByName("ugcMms")[0];
var sshUpass = document.getElementById("sshUpass"),
sshCcert = document.getElementById("sshCcert"),
sshBoth = document.getElementById("sshBoth"),
cbcCipher = document.getElementById("cbcCipher"),
ctrCipher = document.getElementById("ctrCipher"),
bothCipher = document.getElementById("bothCipher"),
sha1 = document.getElementsByName("sha1")[0],
sha96 = document.getElementsByName("sha96")[0];
var webUpass = document.getElementsByName("webuiUpass")[0];
var webCcert = document.getElementsByName("webuiCcert")[0];
var swCert   = document.getElementsByName("certName")[0];
var cpCert   = document.getElementsByName("cpServerCert")[0];
var idpCert = document.getElementsByName("idpServerCert")[0];
var swSel    = -1;
var cpSel    = -1;
var idpSel   = -1;
sshUpass.checked = this.o.sshObj.upassMethod;
sshCcert.checked = this.o.sshObj.pubkeyMethod;
sshBoth.checked = this.o.sshObj.bothMethod;
cbcCipher.checked = this.o.sshObj.cbcCipher;
ctrCipher.checked = this.o.sshObj.ctrCipher;
bothCipher.checked = this.o.sshObj.bothCipher;
sha1.checked = this.o.sshObj.sha1;
sha96.checked = this.o.sshObj.sha96;
webUpass.checked = this.o.wsObj.upassAccessMethod;
webCcert.checked = this.o.wsObj.certAccessMethod;
for(i=0; i<swCert.options.length; i++) {
if(swCert.options[i].value == this.o.wsObj.switchCertificate) {
swSel = i;
break;
}
}
for(j=0; j<cpCert.options.length; j++) {
if(swCert.options[j].value == this.o.wsObj.cpCertificate) {
cpSel = j;
break;
}
}
for(j=0; j<idpCert.options.length; j++) {
if(swCert.options[j].value == this.o.wsObj.idpCertificate) {
idpSel = j;
break;
}
}
swSel = (swSel == -1 || swSel == swCert.options.length) ? 0 : swSel;
cpSel = (cpSel == -1 || cpSel == swCert.options.length) ? 0 : cpSel;
idpSel = (idpSel == -1 || idpSel == swCert.options.length) ? 0 : idpSel;
swCert.options[swSel].selected = true;
cpCert.options[cpSel].selected = true;
idpCert.options[idpSel].selected = true;
}
this.toggleCommands = function(srcElem) {
var cmdDiv = document.getElementById('commands');
var resDiv = document.getElementById('result');
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "View Commands";
} else {
var tempCliCmds = this.storeCommands(true);
var dispCliCmds = "";
for( var x=0; x<tempCliCmds.length; x++ )
dispCliCmds += tempCliCmds[x] + "<br />";
dispCliCmds = ( dispCliCmds.length == 0 ) ? WebUtil.noChangeMsg : dispCliCmds;
var vm = document.getElementById('commands');
vm.innerHTML = dispCliCmds;
cmdDiv.style.display = 'block';
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "Hide Commands";
}
}
this.storeCommands = function( isView ) {
var baseMMgrCmd = "mobility-manager";
var baseAirWaveCmd = "mgmt-server type amp primary-server";
var baseXCCmd = "mgmt-server type ale primary-server";
var cmd = new Array();
if(!this.fipsBuild) {
var tcli = document.getElementsByName("telnetCli")[0];
}
var tstdHttps = document.getElementsByName("stdHttps")[0];
var tugcMms   = document.getElementsByName("ugcMms")[0];
var tsshUpass = document.getElementById("sshUpass"),
tsshCcert = document.getElementById("sshCcert"),
tsshCbc = document.getElementById("cbcCipher"),
tsshCtr = document.getElementById("ctrCipher"),
tsshSha96 = document.getElementsByName("sha96")[0];
var twebUpass = document.getElementsByName("webuiUpass")[0];
var twebCcert = document.getElementsByName("webuiCcert")[0];
var webCertName = document.getElementsByName("certName")[0];
var cpCertName = document.getElementsByName("cpServerCert")[0];
var idpCertName = document.getElementsByName("idpServerCert")[0];
var timeoutSesName = document.getElementsByName("timeoutSes")[0];
var timeoutAbsoluteSesName = document.getElementsByName("absolutetimeoutSes")[0];
var webLyncLsnPrt = document.getElementById("webLyncLsnPrt");
var web_ciphers = document.getElementsByName("web_ciphers")[0];
var lcd_commands = lcdMenu.build_commands(isView);
var ugcMMS = (this.mgrData && this.mgrData.cfgUpdate.toLowerCase().match("enabled")) ? true : false;
for(var x=0; x<this.oldMgr.length; x++) {
if(this.newMgr[x].deleted) {
cmd[cmd.length] = "no "+baseMMgrCmd+ " "+this.newMgr[x].host;
} else if(this.newMgr[x].edited) {
var tcmd = baseMMgrCmd + " " + this.newMgr[x].host + " user \"" + this.newMgr[x].username + "\" ";
tcmd += (isView) ? "\"******\"" : "\"" + WebUtil.fixpasswdCMD(this.newMgr[x].authKey) + "\"";
tcmd += (this.newMgr[x].port) ? " udp-port " + this.newMgr[x].port : "";
tcmd += (this.newMgr[x].interval) ? " interval " + this.newMgr[x].interval : "";
tcmd += (this.newMgr[x].retry) ? " retrycount " + this.newMgr[x].retry : "";
tcmd += (this.newMgr[x].rtlsport) ? " rtls " + this.newMgr[x].rtlsport : "";
cmd[cmd.length] = tcmd;
}
}
for(var y=this.oldMgr.length ; y<this.newMgr.length; y++) {
if(!this.newMgr[y].deleted) {
var tcmd = baseMMgrCmd + " " + this.newMgr[y].host + " user \"" + this.newMgr[y].username + "\" ";
tcmd += (isView) ? "\"******\"" : "\"" + this.newMgr[y].authKey + "\"";
tcmd += (this.newMgr[y].port) ? " udp-port " + this.newMgr[y].port : "";
tcmd += (this.newMgr[y].interval) ? " interval " + this.newMgr[y].interval : "";
tcmd += (this.newMgr[y].retry) ? " retrycount " + this.newMgr[y].retry : "";
tcmd += (this.newMgr[y].rtlsport) ? " rtls " + this.newMgr[y].rtlsport : "";
cmd[cmd.length] = tcmd;
}
}
for(var x=0; x<this.AirWave.length; x++) {
if(this.AirWave[x].deleted) {
var tcmd = "no "+baseAirWaveCmd + " "+ this.AirWave[x].airwaveIP;
cmd[cmd.length] = tcmd;
}
if(this.AirWave[x].addedNew) {
var tcmd = baseAirWaveCmd + " "+ this.AirWave[x].airwaveIP+" profile "+this.AirWave[x].serverProfile;
cmd[cmd.length] = tcmd;
}
}
for(var x=0; x<this.XC.length; x++) {
if(this.XC[x].deleted) {
var tcmd = "no "+baseXCCmd + " "+ this.XC[x].XCIP;
cmd[cmd.length] = tcmd;
}
if(this.XC[x].addedNew) {
var tcmd = baseXCCmd + " "+ this.XC[x].XCIP+" profile "+this.XC[x].serverProfile;
cmd[cmd.length] = tcmd;
}
}
if(!this.fipsBuild) {
var telnetCli = (this.o.tcli.match("enabled")) ? true : false;
if( tcli.checked != telnetCli ) {
var bTcmd = "telnet cli";
if( tcli.checked )
cmd[cmd.length] = bTcmd;
else
cmd[cmd.length] = "no " + bTcmd;
}
}
var stdHttps = this.o.wsObj.stdHttps;
if (tstdHttps && ((tstdHttps.checked+"") != this.o.wsObj.stdHttps)) {
var https_cmd = "web-server profile";
https_cmd += (tstdHttps.checked ? " " : " no ");
https_cmd += "web-https-port-443";
cmd[cmd.length] = https_cmd;
}
var sshUpass = this.o.sshObj.upassMethod,
sshCcert = this.o.sshObj.pubkeyMethod,
sshBoth = this.o.sshObj.bothMethod,
sshCbc = this.o.sshObj.cbcCipher,
sshCtr = this.o.sshObj.ctrCipher,
sshSha96 = this.o.sshObj.sha96;
var webUpass = this.o.wsObj.upassAccessMethod;
var webCcert = this.o.wsObj.certAccessMethod;
var webCertificate = this.o.wsObj.switchCertificate;
var idpCertificate = this.o.wsObj.idpCertificate;
var cpCertificate = this.o.wsObj.cpCertificate;
var webTCertificate = this.o.wsObj.timeoutSesVal;
var webTAbsoluteCertificate = this.o.wsObj.timeoutAbsoluteSesVal;
var weblynclisteningport = this.o.wsObj.lynclisteningport;
var ciphers = this.o.wsObj.cipherSuiteLength;
var bSshCmd = "ssh mgmt-auth ",
bSshCipher = "ssh disable-ciphers ",
bSshMac = "ssh disable-mac";
var bWebCmd = "web-server profile mgmt-auth ";
if(tsshUpass.checked != sshUpass || tsshCcert.checked != sshCcert) {
if(tsshUpass.checked){
cmd[cmd.length] = bSshCmd + "username/password";
cmd[cmd.length] = "no " + bSshCmd + "public-key";
}else if(tsshCcert.checked){
cmd[cmd.length] = bSshCmd + "public-key";
cmd[cmd.length] = "no " + bSshCmd + "username/password";
}else{
cmd[cmd.length] = bSshCmd + "username/password";
cmd[cmd.length] = bSshCmd + "public-key";
}
}
if(tsshCbc.checked != sshCbc || tsshCtr.checked != sshCtr) {
if(tsshCbc.checked) {
cmd[cmd.length] = bSshCipher + "aes-ctr";
} else if(tsshCtr.checked) {
cmd[cmd.length] = bSshCipher + "aes-cbc";
} else {
cmd[cmd.length] = "no " + bSshCipher;
}
}
if(tsshSha96.checked != sshSha96) {
cmd[cmd.length] = tsshSha96.checked ? "no " + bSshMac : bSshMac + " hmac-sha1-96";
}
if(twebUpass.checked != webUpass || twebCcert.checked != webCcert) {
if(!twebUpass.checked && !twebCcert.checked) {
cmd[cmd.length] = "web-server profile no mgmt-auth";
} else if(!twebCcert.checked && twebCcert.checked != webCcert)
cmd[cmd.length] = bWebCmd + "username/password";
else if(!twebUpass.checked && twebUpass.checked != webUpass)
cmd[cmd.length] = bWebCmd + "certificate";
else
cmd[cmd.length] = bWebCmd + "username/password certificate";
}
if(webCertName.value != webCertificate) {
if(isView) {
cmd[cmd.length] = "web-server profile no switch-cert";
cmd[cmd.length] = "web-server profile switch-cert "+webCertName.value;
} else
cmd[cmd.length] = "web-server profile no switch-cert $ web-server profile switch-cert "+webCertName.value;
}
if(cpCertName.value != cpCertificate) {
if(isView) {
cmd[cmd.length] = "web-server profile no captive-portal-cert";
cmd[cmd.length] = "web-server profile captive-portal-cert "+cpCertName.value;
} else
cmd[cmd.length] = "web-server profile no captive-portal-cert $ web-server profile captive-portal-cert "+cpCertName.value;
}
if(idpCertName.value != idpCertificate) {
if(isView) {
cmd[cmd.length] = "web-server profile no idp-cert";
cmd[cmd.length] = "web-server profile idp-cert "+idpCertName.value;
} else
cmd[cmd.length] = "web-server profile no idp-cert $ web-server profile idp-cert "+idpCertName.value;
}
if (timeoutSesName.value != webTCertificate) {
if ((timeoutSesName.value<30) || (timeoutSesName.value>3600) || (timeoutSesName.value.match(/^[0-9]+$/)==null)) {
alert("WebUI Session Timer: Enter values between 30 and 3600");
timeoutSesName.focus();
} else{
cmd[cmd.length] = "web-server profile session-timeout " +timeoutSesName.value;
}
}
if (timeoutAbsoluteSesName.value != webTAbsoluteCertificate) {
if (timeoutAbsoluteSesName.value && ((timeoutAbsoluteSesName.value<30) || (timeoutAbsoluteSesName.value>3600) || (timeoutAbsoluteSesName.value.match(/^[0-9]+$/)==null))) {
alert("WebUI Session Timer: Enter values between 30 and 3600");
timeoutAbsoluteSesName.focus();
} else {
if(timeoutAbsoluteSesName.value){
cmd[cmd.length] = "web-server profile absolute-session-timeout " +timeoutAbsoluteSesName.value;
} else {
cmd[cmd.length] = "web-server profile no absolute-session-timeout";
}
}
}
var select_id = document.getElementById("webLyncHTTPHTTPS");
var selectValue = select_id.options[select_id.selectedIndex].value;
webLyncLsnPrtCrtVal = selectValue+":"+webLyncLsnPrt.value;
if(webLyncLsnPrt.value == "0" ) {
alert("Web Skype4B listening port:Enter values between 1024 and 65535");
} else if (webLyncLsnPrtCrtVal != weblynclisteningport.toLowerCase()) {
if(webLyncLsnPrt.value.length){
if ((webLyncLsnPrt.value<1024) || (webLyncLsnPrt.value>65535) || (webLyncLsnPrt.value.match(/^[0-9]+$/)==null)) {
alert("Web Skype4B listening port:Enter values between 1024 and 65535");
} else {
webLyncLsnPrtCrtVal = webLyncLsnPrtCrtVal.split(":");
cmd[cmd.length] = "web-server profile web-skype4b-listen-port " +webLyncLsnPrtCrtVal[0]+" "+webLyncLsnPrtCrtVal[1];
}
} else if ("N/A" != weblynclisteningport) {
cmd[cmd.length] = "web-server profile no web-skype4b-listen-port";
}
}
if(web_ciphers.value != ciphers) {
if(web_ciphers.value == 0) {
cmd[cmd.length] = "web-server profile no cipher";
} else
cmd[cmd.length] = "web-server profile cipher "+web_ciphers.value;
}
if(lcd_commands.length) {
cmd = cmd.concat(lcd_commands);
}
return cmd;
}
this.onApply = function() {
var cmd = this.storeCommands(false);
var err = new Array();
var showWarning = false;
var msg = "";
if(cmd.length == 0){
return;
}
for(var i=0; i<cmd.length; i++ ) {
var execXml = WebUtil.execCommandContextXml;
if (cmd[i].match("telnet cli")) {
execXml = WebUtil.execFPCliCommandXml;
} else if(cmd[i].match("web-server")) {
showWarning = true;
}
var xDoc = WebUtil.execXml( execXml+"?"+cmd[i] );
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
if( WebUtil.isError(dataNode) )
err[err.length] = WebUtil.isError(dataNode);
}
if( err.length == 0 ) {
if(showWarning) {
msg = "<font color='blue'>Configuration Updated Successfully.</font>";
msg += "<br /><font color='red'>Restarting web server, it takes a few seconds for a web server to come back up.<br>";
msg += " Click <a href=\"javascript:void(window.location.reload())\">here</a> to reconnect</font>";
var vm = document.getElementById("result");
vm.innerHTML = msg;
} else
msg = "Configuration Updated Successfully.";
} else {
for( var j=0; j<err.length; j++ ) {
msg += err[j] + " ";
}
}
if(!showWarning) {
var url = location.protocol+"//"+location.hostname+location.pathname+"?mode=gmgmt&msg="+msg;
window.location=url;
}
}
this.onAddNewMgr = function(index) {
var editFlag = (index != null);
var obj = new Object();
var textCollection = new Array("mmsIpAddr", "", "usrname", "", "interval", "", "retrycount", "", "udpPort", "1-65535", "rtlsport", "1-65535");
var passCollection = new Array("authKey", "reauthKey");
var vmCollection = document.getElementsByTagName("input");
var vmInput = new Array();
for(var i=0; i<vmCollection.length; i++) {
vmInput[vmCollection[i].name] = vmCollection[i].name;
}
for(var j=0; j<textCollection.length; j+=2) {
if(vmInput[textCollection[j]]) {
var vm = document.getElementsByName(textCollection[j])[0];
if(vm.name == "mmsIpAddr") {
if(JsspCore.trim(WebUtil.validateIP(vm.value))) {
alert("Invalid IP Address.");
vm.select();
return;
}
obj.host = vm.value;
} else if(vm.name == "usrname") {
if(!JsspCore.trim(vm.value)) {
alert("Invalid Username.");
vm.select();
return;
}
obj.username = vm.value;
} else if(vm.name == "udpPort") {
var range = textCollection[(j+1)].match(new RegExp("(.*)-(.*)"));
var loRange = parseInt(RegExp.$1);
var hiRange = parseInt(RegExp.$2);
var val = JsspCore.trim(vm.value);
if( val && (parseInt(val)!=val || parseInt(val) < loRange || parseInt(val) > hiRange)) {
alert("Invalid input range ("+loRange+"-"+hiRange+")");
vm.select();
return;
}
obj.port = (vm.value) ? vm.value : "";
} else if(vm.name == "rtlsport") {
var range = textCollection[(j+1)].match(new RegExp("(.*)-(.*)"));
var loRange = parseInt(RegExp.$1);
var hiRange = parseInt(RegExp.$2);
var val = JsspCore.trim(vm.value);
if( val && (parseInt(val)!=val || parseInt(val) < loRange || parseInt(val) > hiRange)) {
alert("Invalid input range ("+loRange+"-"+hiRange+")");
vm.select();
return;
}
obj.rtlsport = (vm.value) ? vm.value : "";
} else if(vm.name == "interval") {
if(isNaN(vm.value)) {
alert("Invalid Interval");
vm.select();
return;
}
obj.interval = vm.value;
} else if(vm.name == "retrycount") {
if(isNaN(vm.value)) {
alert("Invalid Retry Count");
vm.select();
return;
}
obj.retry = vm.value;
}
}
}
for(var k=0; k<passCollection.length; k+=2) {
if(vmInput[passCollection[k]]) {
var vm1 = document.getElementsByName(passCollection[k])[0];
var vm2 = document.getElementsByName(passCollection[(k+1)])[0];
var errStr = (passCollection[k] == "authKey") ? "SNMP Password " : "";
if(!JsspCore.trim(vm1.value)) {
alert(errStr+"cannot be empty.");
vm1.select();
return;
}
if (WebUtil.checkInvalidPasswd(vm1)) {
return;
}
if(vm1.value != vm2.value) {
alert(errStr+"do not match.");
vm1.select();
return;
}
if(vm1.name == "authKey") obj.authKey = vm1.value;
}
}
obj.active = "";
if(editFlag) {
obj.edited = true;
this.newMgr[index] = obj;
} else {
obj.rtlsport = (obj.rtlsport=="") ? "" : obj.rtlsport;
obj.port = (obj.port=="") ? "" : obj.port;
obj.interval = (obj.interval != "") ? obj.interval : "";
obj.retry = (obj.retry != "") ? obj.retry : "";
obj.deleted = false;
obj.edited = false;
this.newMgr[this.newMgr.length] = obj;
}
this.cancelNewMgr();
this.getHeaderHTML(null, true);
}
this.clearAll = function(type) {
if(type) {
if(type == "all" || (type == "retype" && !this.authflag)) {
WebUtil.clearPassword("authKey", "reauthKey");
this.authflag = true;
} else {
this.authflag = true;
WebUtil.clearPassword("", "reauthKey");
}
}
}
this.addNewMgr = function(i) {
this.authflag = false; this.privflag = false;
var editFlag = (i != null);
if(editFlag)
this.authflag = true;
var vm  = document.getElementById("newMgr");
var str = "";
str = "<table class='datatable datatableplain'><tbody>";
str += "<tr><td class='labelcell' width='30%'>MMS Server IP Address</td>";
str += "<td><input type='text' name='mmsIpAddr' ";
str += (editFlag) ? "value='"+JsspCore.trim(this.newMgr[i].host)+"' disabled" : "";
str += (editFlag) ? " onChange='generalMgmt.clearAll(\"all\")' " : "";
str += "/></td>";
str += "<td class='labelcell' width='30%'>Username</td>";
str += "<td><input type='text' name='usrname' ";
str += (editFlag) ? "value='"+JsspCore.trim(this.newMgr[i].username)+"' disabled" : "";
str += (editFlag) ? " onChange='generalMgmt.clearAll(\"all\")' " : "";
str += "/></td></tr>";
str += "<tr><td class='labelcell'>SNMP Password</td>";
str += "<td><input type='password' name='authKey' ";
str += (editFlag) ? "value=''" : "";
str += (editFlag) ? " onFocus='generalMgmt.clearAll(\"all\")' " : "";
str += "/></td>";
str += "<td class='labelcell'>Retype SNMP Password</td>";
str += "<td><input type='password' name='reauthKey' ";
str += (editFlag) ? "value=''" : "";
str += (editFlag) ? " onFocus='generalMgmt.clearAll(\"retype\")' " : "";
str += "/></td></tr>";
str += "<tr><td class='labelcell'>Interval</td>";
str += "<td><input type='text' name='interval' ";
str += (editFlag) ? "value='"+this.newMgr[i].interval.replace(/^\s+/, '').replace(/\s+$/, '')+"'" : "";
str += (editFlag) ? " onChange='generalMgmt.clearAll(\"all\")' " : "";
str += "/></td>";
str += "<td class='labelcell'>Retry Count</td>";
str += "<td><input type='text' name='retrycount' ";
str += (editFlag) ? "value='"+this.newMgr[i].retry.replace(/^\s+/, '').replace(/\s+$/, '')+"'" : "";
str += (editFlag) ? " onChange='generalMgmt.clearAll(\"all\")' " : "";
str += "/></td></tr>";
str += "<tr><td class='labelcell'>UDP Port</td>";
str += "<td><input type='text' name='udpPort' ";
str += (editFlag) ? "value='"+this.newMgr[i].port.replace(/^\s+/, '').replace(/\s+$/, '')+"'" : "";
str += (editFlag) ? " onChange='generalMgmt.clearAll(\"all\")' " : "";
str += "/></td>";
str += "<td class='labelcell'>RTLS Port</td>";
str += "<td><input type='text' name='rtlsport' ";
str += (editFlag) ? "value='"+this.newMgr[i].rtlsport.replace(/^\s+/, '').replace(/\s+$/, '')+"'" : "";
str += (editFlag) ? " onChange='generalMgmt.clearAll(\"all\")' " : "";
str += "/></td></tr>";
str += "<tr><td>&nbsp;</td>";
str += "<td colspan='3'><input type='button' class='button' value=";
str += (editFlag) ? "' Update '" : "' Add ' ";
str += "onClick='";
str += (editFlag) ? "generalMgmt.onAddNewMgr("+i+")" : "generalMgmt.onAddNewMgr()";
str += "' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='generalMgmt.cancelNewMgr()' /></td></tr>";
str += "</tbody></table>";
vm.innerHTML = str;
}
this.cancelNewMgr = function() {
var vm = document.getElementById("newMgr");
vm.innerHTML = "<input type='button' class='button' value=' New ' onClick='generalMgmt.addNewMgr()' />";
}
this.deleteMgr = function(i) {
if(this.newMgr[i]) {
if(!confirm("Are you sure you want to delete MMS Host "+this.newMgr[i].host+"?")) return;
this.newMgr[i].deleted = true;
this.getHeaderHTML(null, true);
}
}
this.isFipsBuild = function() {
var dr = WmsHelper.doCliII("softwareVersion");
if(null == dr)
return "";
var lines = dr.result.split("\n");
for(var i=0; i<lines.length; i++) {
var str = (lines[i]) ? lines[i] : "";
if(str.match(new RegExp(/(.*) \(MODEL: (.*)\), Version (.*)/))) {
var osName = RegExp.$1;
var model  = RegExp.$2;
var version = RegExp.$3;
if(version.match("FIPS")) {
this.fipsBuild = true;
break;
}
}
}
return;
}
this.onaddNewAirWaveServer = function(index) {
var airWaveObj = new Object();
var primaryServerIp  = document.getElementById("primaryServer");
var primaryServerProfile = document.getElementById('profileList').value;
if(primaryServerIp.value ==""){
alert("Primary Server cannot be blank.");
primaryServerIp.select();
return false;
}else{
if(JsspCore.trim(WebUtil.validateIP(primaryServerIp.value))) {
alert("Invalid IP Address.");
primaryServerIp.select();
return false;
}
}
airWaveObj.airwaveIP = primaryServerIp.value;
airWaveObj.serverProfile = primaryServerProfile;
airWaveObj.addedNew = true;
this.AirWave[this.AirWave.length] = airWaveObj;
this.getHeaderHTML(null, true);
}
this.getProfileList = function(){
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show profile-list mgmt-server profile");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
var profileOption = "";
if(dataNode.hasChildNodes()){
var dataNodeLen = dataNode.childNodes[0].childNodes.length;
var dataNodeVal = dataNode.childNodes[0].childNodes;
for(var at=1;at<dataNodeLen;at++){
var val = dataNodeVal[at]
var attrvalue = val.hasChildNodes()?val.childNodes[0].firstChild.nodeValue:"";
if(attrvalue!="" && attrvalue!="default-ale" && attrvalue!="default-amp"){
profileOption+="<option value="+attrvalue+">"+attrvalue+"</option>";
}
}
}
return profileOption;
}
this.addNewAirWaveServer = function(i){
var profileOptions = this.getProfileList();
var vm  = document.getElementById("airwaveServer");
var str = "";
str = "<table class='datatable datatableplain'><tbody>";
str += "<tr><td class='labelcell' width='248px'>Primary Server</td>";
str += "<td><input type='text' name='primaryServer' id='primaryServer' value=''/></td></tr>";
str += "<tr><td class='labelcell' width='248px'>Profile List</td>";
str += "<td><select type='text' name='profileList' id='profileList'/><option>default-amp</option>"+profileOptions+"</select></td></tr>";
str += "<tr><td>&nbsp;</td>";
str += "<td colspan='3' align='right'><input type='button' class='button' value=' Add ' onClick='generalMgmt.onaddNewAirWaveServer()'";
str += "' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='generalMgmt.cancelNewAirWaveServer()'/></td></tr>";
str += "</tbody></table>";
vm.innerHTML = str;
}
this.cancelNewAirWaveServer = function() {
var vm = document.getElementById("airwaveServer");
vm.innerHTML = "<input type='button' class='button' value=' New ' onClick='generalMgmt.addNewAirWaveServer()' />";
}
this.deleteAirWaveServer = function(i) {
if(this.AirWave[i]) {
if(!confirm("Are you sure you want to delete the AirWave Server "+this.AirWave[i].airwaveIP+"?")) return;
this.AirWave[i].deleted = true;
this.getHeaderHTML(null, true);
}
}
this.onaddNewXCServer = function(index) {
var XCObj = new Object();
var primaryServerIp  = document.getElementById("XCprimaryServer");
var aleServerProfile = document.getElementById('aleProfileList').value;
if(primaryServerIp.value ==""){
alert("Primary Server cannot be blank.");
primaryServerIp.select();
return false;
}else{
if(JsspCore.trim(WebUtil.validateIP(primaryServerIp.value))) {
alert("Invalid IP Address.");
primaryServerIp.select();
return false;
}
}
XCObj.XCIP = primaryServerIp.value;
XCObj.serverProfile = aleServerProfile;
XCObj.addedNew = true;
this.XC[this.XC.length] = XCObj;
this.getHeaderHTML(null, true);
}
this.addNewXCServer = function(i){
var profileOptions = this.getProfileList();
var vm  = document.getElementById("XCServer");
var str = "";
str = "<table class='datatable datatableplain'><tbody>";
str += "<tr><td class='labelcell' width='248px'>Primary Server</td>";
str += "<td><input type='text' name='XCprimaryServer' id='XCprimaryServer' value=''/></td></tr>";
str += "<tr><td class='labelcell' width='248px'>Profile List</td>";
str += "<td><select type='text' name='aleProfileList' id='aleProfileList'/><option>default-ale</option>"+profileOptions+"</select></td></tr>";
str += "<tr><td>&nbsp;</td>";
str += "<td colspan='3' align='right'><input type='button' class='button' value=' Add ' onClick='generalMgmt.onaddNewXCServer()'";
str += "' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='generalMgmt.cancelNewXCServer()'/></td></tr>";
str += "</tbody></table>";
vm.innerHTML = str;
}
this.cancelNewXCServer = function() {
var vm = document.getElementById("XCServer");
vm.innerHTML = "<input type='button' class='button' value=' New ' onClick='generalMgmt.addNewXCServer()' />";
}
this.deleteXCServer = function(i) {
if(this.XC[i]) {
if(!confirm("Are you sure you want to delete the ALE Server "+this.XC[i].XCIP+"?")) return;
this.XC[i].deleted = true;
this.getHeaderHTML(null, true);
}
}
this.getHeaderHTML = function( msg, isInit ) {
this.fipsBuild = false;
this.isFipsBuild();
var q = new JsxwQuery();
var errmsg = (msg==null)?q.getValue("msg"):null;
var dispMsg = (errmsg) ? WebUtil.sgmlEntityEncode(errmsg) : "&nbsp;";
if (dispMsg.match("Configuration Updated Successfully")) {
dispMsg = "<font color=blue>"+dispMsg;
} else {
dispMsg = "<font color=red>"+dispMsg;
}
dispMsg += "</font>";
this.o  = new Object();
this.init();
if(!isInit) {
this.getMmsObj();
this.getMgmtSrvrsObj();
}
var vm = document.getElementById("displayArea");
var str = "";
str = WebUtil.headerWithHelp("<h2 class='sectiontitle' align='left'><em> Management > </em> General</h2>", "help_basic.html#General");
str += "<div id='tabcontentscontainer'>";
str += "<table class='datatable'><tbody>";
if(!this.fipsBuild) {
str += "<tr><td class='labelcell'>Management Telnet Access</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='telnetCli' /></td></tr>";
}
str += "<tr><td class='labelcell'>WebUI HTTPS Port (443) Access</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='stdHttps' /></td></tr>";
str += "</tbody></table>";
str += "<br /><div class='genericcontainer'>";
str += "<div class='containerheader'><h3>SSH (Secure Shell) Authentication Method</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>SSH Authentication</td>";
str += "<td><label class='alignlabel'><input type='radio' id='sshUpass' name='sshAuth' value = 'sshUpass'/>User Credentials</label>";
str += "<label class='alignlabel'><input type='radio' id='sshCcert' name='sshAuth' value = 'sshCcert'/>Client Public Key</label>";
str += "<label class='alignlabel'><input type='radio' id='sshBoth' name='sshAuth' value = 'sshBoth'/>Both</label></td></tr>";
str += "<tr><td class='labelcell' width='30%'>Encryption</td>";
str += "<td><label class='alignlabel'><input type='radio' id='cbcCipher' name='sshCipher' value = 'cbcCipher'/>AES-CBC</label>";
str += "<label class='alignlabel'><input type='radio' id='ctrCipher' name='sshCipher' value = 'ctrCipher'/>AES-CTR</label>";
str += "<label class='alignlabel'><input type='radio' id='bothCipher' name='sshCipher' value = 'bothCipher'/>Both</label></td></tr>";
str += "<tr><td class='labelcell' width='30%'>Authentication</td>";
str += "<td><label class='alignlabel'><input type='checkbox' class='radiocheckbox' name='sha1' value = 'sha1' disabled/>HMAC-SHA1</label>";
str += "<label class='alignlabel'><input type='checkbox' class='radiocheckbox' name='sha96' value = 'sha96'/>HMAC-SHA1-96</label></td></tr>";
str += "</tbody></table>";
str += "</div>";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>WebUI Management Authentication Method</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Username and Password</td>";
str += "<td><input type='checkbox' class='radiocheckbox' value='upass' name='webuiUpass' /></td></tr>";
str += "<tr><td class='labelcell'>Client Certificate</td>";
str += "<td><input type='checkbox' class='radiocheckbox' value='cert' name='webuiCcert' /></td></tr>";
str += "<tr><td class='labelcell'>Server Certificate</td>";
CertMgr.getCertObj("ServerCert", true);
str += "<td><select name='certName'>";
str += "<option value='default'>Default</option>";
for(key in CertMgr.cList) {
str += "<option value='"+CertMgr.cList[key].name+"'>";
str += CertMgr.cList[key].name+"</option>";
}
str += "</select></td></tr>";
str += "</tbody></table>";
str += "</div>";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>WebUI Session Timer</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Idle session timeout</td>";
str += "<td><input type='text' name='timeoutSes' value=" +this.o.wsObj.timeoutSesVal+ " style='width:50px;'/>(seconds)</td></tr>";
str += "<tr><td class='labelcell' width='30%'>Absolute session timeout</td>";
str += "<td><input type='text' name='absolutetimeoutSes' value=" +this.o.wsObj.timeoutAbsoluteSesVal+ " style='width:50px;'/>(seconds)</td></tr>";
str += "</tbody></table>";
str += "</div>";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Captive Portal Certificate</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Server Certificate</td>";
str += "<td><select name='cpServerCert'>";
str += "<option value='default'>Default</option>";
for(cpKey in CertMgr.cList) {
str += "<option value='"+CertMgr.cList[cpKey].name+"'>";
str += CertMgr.cList[cpKey].name+"</option>";
}
str += "</select></td></tr>";
str += "</tbody></table>";
str += "</div>";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>IDP Server Certificate</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Server Certificate</td>";
str += "<td><select name='idpServerCert'>";
str += "<option value='default'>Default</option>";
for(cpKey in CertMgr.cList) {
str += "<option value='"+CertMgr.cList[cpKey].name+"'>";
str += CertMgr.cList[cpKey].name+"</option>";
}
str += "</select></td></tr>";
str += "</tbody></table>";
str += "</div>";
var cipher = JsspCore.trim(this.o.wsObj.cipherSuiteLength);
if(cipher=="high") {
var highSelected = "selected";
} else if(cipher=="low") {
var lowSelected = "selected";
} else if(cipher=="medium") {
var mediumSelected = "selected";
}
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Configure Cipher LOW/MEDIUM/HIGH</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Web Server Ciphers</td>";
str += "<td><select name='web_ciphers'>";
str += "<option value='0'></option>";
str += "<option value='high' " + highSelected + " >High</option>";
str += "<option value='medium' " + mediumSelected + " >Medium</option>";
str += "<option value='low' " + lowSelected + " >Low</option>";
str += "</select></td></tr>";
str += "</tbody></table>";
str += "</div>";
str += lcdMenu.show();
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Configure Skype4B</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Web Skype4B listening port</td>";
str += "<td>";
var lynclisteningportVal = this.o.wsObj.lynclisteningport;
if(lynclisteningportVal != "N/A") {
lynclisteningportVal = lynclisteningportVal.split(":");
} else {
lynclisteningportVal = [];
lynclisteningportVal[0] = "http";
lynclisteningportVal[1] = "";
}
var selectedHTTP = "selected",selectedHTTPS = "";
if(lynclisteningportVal[0].toLowerCase() == "https"){
selectedHTTP  = "";
selectedHTTPS = "selected";
}
str += "<select id='webLyncHTTPHTTPS'>";
str += "<option "+selectedHTTP+" value='http'>HTTP</option>";
str += "<option "+selectedHTTPS+" value='https'>HTTPS</option>";
str += "</select>";
str += "&nbsp;<input type='text' value='"+lynclisteningportVal[1]+"' id='webLyncLsnPrt'>";
str += "</td></tr>";
str += "</tbody></table>";
str += "</div>";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Mobility Manager Servers</h3></div>";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<th>Host</th><th>Username</th><th>Port</th><th>Interval</th><th>Retry</th><th>RTLS Port</th><th>Active</th><th>Actions</th>";
for(var i=0; i<this.newMgr.length; i++) {
if(!this.newMgr[i].deleted) {
str += "<tr><td>"+this.newMgr[i].host+"</td>";
str += "<td>"+this.newMgr[i].username+"</td>";
str += "<td>"+this.newMgr[i].port+"</td>";
str += "<td>"+this.newMgr[i].interval+"</td>";
str += "<td>"+this.newMgr[i].retry+"</td>";
str += "<td>"+this.newMgr[i].rtlsport+"</td>";
str += "<td>"+this.newMgr[i].active+"</td>";
str += "<td><input type='button' class='button' value=' Delete ' onClick='generalMgmt.deleteMgr("+i+")' />";
str += "</td></tr>";
}
}
if(this.newMgr.length == 0)
str += "<tr class='datatableplaintr'><td colspan='8' >None found</td></tr>";
str += "<tr class='datatableplaintr'><td colspan='8' >";
str += "<div id='newMgr'><input type='button' class='button' value=' New ' onClick='generalMgmt.addNewMgr()' /></div>";
str += "</td></tr>";
str += "</tbody></table>";
str += "</div>";
str += "<div>";
str += "<div class='genericcontainer' style='width:50%;'>";
str += "<div class='containerheader'><h3>AirWave Servers</h3></div>";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<th>Primary Server</th><th>Profile</th><th>Action</th>";
for(var i=0; i<this.AirWave.length; i++) {
if(!this.AirWave[i].deleted) {
str += "<tr><td align='left'>"+this.AirWave[i].airwaveIP+"</td>";
str += "<td align='left'>"+this.AirWave[i].serverProfile+"</td>";
str += "<td align='center'><input type='button' class='button' value=' Delete ' onClick='generalMgmt.deleteAirWaveServer("+i+")' /></td></tr>";
}
}
str += "<tr class='datatableplaintr' ><td colspan='3'>";
str += "<div id='airwaveServer' style='text-align:left'><input type='button' class='button' value=' New ' onClick='generalMgmt.addNewAirWaveServer()' /></div>";
str += "</td></tr>";
str += "</tbody></table>";
str += "</div>";
str += "<div class='genericcontainer' style='width:50%;'>";
str += "<div class='containerheader'><h3>Analytics and Location Engines</h3></div>";
str += "<table class='datatable zebrastrip' xstyle = 'width:90%'><tbody>";
str += "<th>Primary Server</th><th>Profile</th><th>Action</th>";
for(var i=0; i<this.XC.length; i++) {
if(!this.XC[i].deleted) {
str += "<tr><td align='left'>"+this.XC[i].XCIP+"</td>";
str += "<td align='left'>"+this.XC[i].serverProfile+"</td>";
str += "<td align='center'><input type='button' class='button' value=' Delete ' onClick='generalMgmt.deleteXCServer("+i+")' /></td></tr>";
}
}
str += "<tr class='datatableplaintr' ><td colspan='3'>";
str += "<div id='XCServer' style='text-align:left'><input type='button' class='button' value=' New ' onClick='generalMgmt.addNewXCServer()' /></div>";
str += "</td></tr>";
str += "</tbody></table>";
str += "</div>";
str += "</div>";
str += WebUtil.showApplyCommandBar( dispMsg, "generalMgmt.toggleCommands(this)", "generalMgmt.onApply()" );
str += "</div>";
vm.innerHTML = str;
ArciNavList.setActive("General");
WebUtil.sortOptions(document.getElementsByName("certName")[0]);
WebUtil.sortOptions(document.getElementsByName("cpServerCert")[0]);
WebUtil.sortOptions(document.getElementsByName("idpServerCert")[0]);
this.popValues();
}
}
generalMgmt = new generalMgmt();
