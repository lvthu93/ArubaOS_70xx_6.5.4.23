function multicast_config(){
this.showIpmulticastTab = function(which) {
var tabArray = new Array("IGMP Interface","interface",
"IGMP Proxy", "proxy-group",
"IGMP Proxy Mobility", "proxy-mobility-group",
"MLD Interface","ipv6interface",
"MLD Proxy","ipv6proxy-group",
"MLD Proxy Mobility", "ipv6proxy-mobility-group");
var str = "";
str = "<ul id='tablist'>";
for(var i=0; i<tabArray.length; i+=2) {
str += "<li id='header-"+tabArray[(i+1)]+"'><a ";
str += (which == tabArray[(i+1)]) ? "class='active'" : "";
str += "href='/screens/switch/switch_mon.html?mode=ipmulticast&which=";
str += tabArray[(i+1)]+"'>"+tabArray[i]+"</a></li>";
}
str += "</ul>";
return str
}
this.showvlan = function (type,val){
var str ="<table width='100%' class='nsc' cellpadding='0' cellspacing='0>";
str +="<tr><td class='nsc'>";
str += "<div class='containerheader'>";
if(type=="proxy-group"){
str += "<b>VLAN </b> ";
str += "<select onChange='(mobility_multicast_config.showproxy(\""+type+"\",this.value))'>";
var cmd = "show vlan";
var tbl = this.executecommand(cmd);
str +="<option value=''>ALL</option>";
for (var i = 0 ;i < tbl[0].rows.length ; i++){
str += "<option value='"+tbl[0].rows[i][0]+"'";
str += (tbl[0].rows[i][0] == val)?"selected='selected'>":">";
str += tbl[0].rows[i][0] +"</option>";
}
str += "</select>";
}
str += "&nbsp;&nbsp;<input class='button' type='submit' value=' Refresh Now'";
str +="onClick='(mobility_multicast_config.showproxy(\""+type+"\","+this.vlan+"))'></input>";
str += "</div>";
str +="</td>";
str += "</tr>";
str += "</table>";
return str;
}
this.executecommand = function(cmd){
var xDoc = WebUtil.execXml ("/screens/cmnutil/execCommandReturnResult.xml?"+cmd);
var j=0;
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
alert ("Error executing commands:"+cmd+"\n"+WebUtil.isError (dataNode));
return;
}
var tbl = WebUtil.parseCliTable(xDoc);
return tbl;
}
this.showstats = function (type){
if(type =="proxy-group")
var cmd = "show ip igmp proxy-stats ";
else if(type =="proxy-mobility-group")
cmd = "show ip igmp proxy-mobility-stats ";
else if(type =="ipv6proxy-group")
cmd = "show ipv6 mld proxy-stats ";
else if(type =="ipv6proxy-mobility-group")
cmd = "show ipv6 mld proxy-mobility-stats ";
var tbl = this.executecommand(cmd);
var	str = "<div class='genericcontainer'><div class='containerheader'><h3>"+tbl[0].name+"</h3></div><table class='datatable' width='100%'><tbody>";
str += "<th width = '50%'>Recieved Message</th><th width = '50%'> Transmitted Message</th>";
var data_rec = new Array();
var data_trans = new Array();
var data_title = [];
var trans = 0;
for (var i = 0 ; i < tbl[0].rows.length; i ++){
for(var j =0 ; j <tbl[0].rows[i].length; j++){
var val = tbl[0].rows[i][j];
if(j == 0) {
data_title.push(val);
}else if (j == 1) {
data_trans.push(val);
}else if (j == 2) {
data_rec.push(val);
}
}
}
var i = 0;j = 0;
str += "<tr valign = 'top'><td><table class='datatable zebrastrip' width='100%'>";
str += "<tr><th width = '50%'>Type</th><th width = '50%'>Value</th></tr>";
for(var i = 0 ; i <(data_rec.length); i++){
str +="<tr>";
str +="<td style='text-transform: capitalize'>"+data_title[i]+"</td><td style='text-transform: capitalize'>"+data_rec[i];
str+="</td></tr>";
}
str+="</table></td><td><table class='datatable zebrastrip' width='100%'>";
str += "<th width = '50%'>Type</th><th width = '50%'>Value</th>";
for(var i = 0 ; i <(data_trans.length); i++){
str +="<tr><td style='text-transform: capitalize'>"+data_title[i]+"</td><td style='text-transform: capitalize'>"+data_trans[i]+"</td>";
str +="</tr>";
}
str += "</table></td></tr>";
str += "</tbody></table></div>";
return str;
}
this.clearCmd = function(name,type,val){
this.vlan = val;
var cmd = "";
if(name == "MLD Group Table")
cmd += "clear ipv6 mld group";
if(name == "MLD Statistics")
cmd +="clear ipv6 mld stats-counters";
var xDoc = WebUtil.execXml ("/screens/cmnutil/execCommandReturnResult.xml?"+cmd);
var j=0;
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
alert ("Error executing commands:"+cmd+"\n"+WebUtil.isError (dataNode));
return;
}
var tbl = WebUtil.parseCliTable(xDoc);
return this.showproxy(type,this.vlan);
}
this.showproxy = function(type,val) {
this.vlan = val;
ApView.createSideTree("IP Multicast");
var cmd = "show ";
var tbl ="";
var tbl1 = "";
var tbl2 = "";
if (type == "ipv6interface"){
cmd += "ipv6 mld interface";
tbl = this.executecommand(cmd);
cmd = "show ipv6 mld gr";
tbl1 = this.executecommand(cmd);
cmd = "show ipv6 mld counters";
tbl2 = this.executecommand(cmd);
} else if(type == "interface") {
var cmd = "";
cmd = "show ip igmp interface";
tbl = this.executecommand(cmd);
cmd = "show ip igmp group";
tbl1 = this.executecommand(cmd);
cmd = "show ip igmp counter";
tbl2 = this.executecommand(cmd);
} else if(type == "proxy-group") {
if(this.vlan && this.vlan != "")
cmd +=" vlan "+this.vlan;
else {
cmd += "ip igmp ";
cmd += type;
}
tbl = this.executecommand(cmd);
}else if(type == "ipv6proxy-group") {
cmd += "ipv6 mld ";
cmd += "proxy-group";
tbl = this.executecommand(cmd);
} else if(type == "ipv6proxy-mobility-group") {
var cmd = "";
cmd = "show ipv6 mld proxy-mobility-group ";
tbl = this.executecommand(cmd);
}
else {
cmd += "ip igmp ";
cmd += type;
tbl = this.executecommand(cmd);
}
var str = "";
str = "<h2 class='sectiontitle'><em>"+WebUtil.switchKeyword+" > IP Multicast ></em>";
if(type == "interface")
str += "IGMP Interface";
else if(type == "ipv6interface")
str += "IPv6 Interface";
else if(type =="ipv6proxy-group")
str += "MLD Proxy Group";
else if(type =="ipv6proxy-mobility-group")
str +="MLD Proxy Mobility";
else if(type =="proxy-group")
str +="Proxy Group";
else if(type =="proxy-mobility-group")
str +="Proxy Mobility";
str +="</h2>";
str += this.showIpmulticastTab(type);
str += "<div id='tabcontentscontainer'>";
if(type != "interface" && type != "ipv6interface"){
str += this.showvlan(type,val);
str += this.showstats(type);
}
str += "<div class='genericcontainer'><div class='containerheader'><h3>"+tbl[0].name+"</h3></div>";
str += "<table class='datatable' width='100%'><tbody><tr>";
var width = Math.round(100/tbl[0].th.length)+"\%";
for(var i= 0 ; i < tbl[0].th.length ; i++ ){
str += "<th width='"+width+"'>"+tbl[0].th[i]+"</th>";
}
str +="</tr><tr><td colspan="+tbl[0].th.length+"><div style='overflow:auto;height:200px'><table class='datatable zebrastrip' width='100%' ><tbody>";
for (var i = 0 ; i < tbl[0].rows.length; i ++){
str +="<tr valign='top'>";
for(var j =0 ; j <tbl[0].rows[i].length; j++){
str +="<td  width='"+width+"'>"+tbl[0].rows[i][j]+"</td>"
}
str +="</tr>";
}
str += "</tbody></table></div>";
str += "</td></tr></tbody></table></div>";
if(tbl1 != ""){
str += "<div class='genericcontainer'><div class='containerheader'><h3>"+tbl1[0].name+"</h3></div>";
str += "<table class='datatable' width='100%'><tbody><tr>";
var width = Math.round(100/tbl1[0].th.length)+"\%";
for(var i= 0 ; i < tbl1[0].th.length ; i++ ){
str += "<th width='"+width+"'>"+tbl1[0].th[i]+"</th>";
}
str +="</tr><tr><td colspan="+tbl1[0].th.length+"><div style='overflow:auto;height:200px'><table class='datatable  zebrastrip' width='100%' ><tbody>";
for (var i = 0 ; i < tbl1[0].rows.length; i ++){
str +="<tr valign='top'>";
for(var j =0 ; j <tbl1[0].rows[i].length; j++){
str +="<td  width='"+width+"'>"+tbl1[0].rows[i][j]+"</td>"
}
str +="</tr>";
}
str += "</tbody></table></div>";
str += "</td></tr></tbody></table>";
if(tbl1[0].name =="MLD Group Table")
str +="<input type='button' class='button' id='clrCounter' onClick='mobility_multicast_config.clearCmd(\""+tbl1[0].name+"\",\""+type+"\",\""+val+"\")' value='Reset'/>";
str +="</div>";
}
if(tbl2 != ""){
str += "<div class='genericcontainer'><div class='containerheader'><h3>"+tbl2[0].name+"</h3></div>";
str += "<table class='datatable' width='100%'><tbody><tr>";
var width = Math.round(100/tbl2[0].th.length)+"\%";
for(var i= 0 ; i < tbl2[0].th.length ; i++ ){
str += "<th width='"+width+"'>"+tbl2[0].th[i]+"</th>";
}
str +="</tr><tr><td colspan="+tbl2[0].th.length+"><div style='overflow:auto;height:200px'><table class='datatable zebrastrip' width='100%' ><tbody>";
for (var i = 0 ; i < tbl2[0].rows.length; i ++){
str +="<tr valign='top'>";
for(var j =0 ; j <tbl2[0].rows[i].length; j++){
str +="<td  width='"+width+"'>"+tbl2[0].rows[i][j]+"</td>"
}
str +="</tr>";
}
str += "</tbody></table></div>";
str += "</td></tr></tbody></table>";
if(tbl2[0].name =="MLD Statistics")
str +="<input type='button' class='button' id='clrCounter' onClick='mobility_multicast_config.clearCmd(\""+tbl2[0].name+"\",\""+type+"\",\""+val+"\")' value='Reset'/>";
str +="</div>";
}
str += "</div>";
var vm = document.getElementById("displayArea");
if(vm) vm.innerHTML = str;
}
}
mobility_multicast_config = new multicast_config();
