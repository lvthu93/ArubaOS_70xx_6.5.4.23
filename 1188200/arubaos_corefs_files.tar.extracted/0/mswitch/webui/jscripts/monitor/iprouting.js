function iprouting_monitor() {
this.configType="advanced";
this.switchRole = WebUtil.isMaster( 'String' ).toLowerCase();
this.routes = new Array();
this.getConfigHTML = function()
{
ArciNavList.setActive("IP Routing");
var q = new JsxwQuery();
}
this.showIpMonTab = function(which) {
var tabArray = new Array("Routing", "routing", "OSPF", "ospf");
var str = "";
str = "<ul id='tablist'>";
for(var i=0; i<tabArray.length; i+=2) {
str += "<li id='header-"+tabArray[(i+1)]+"'><a ";
str += (which == tabArray[(i+1)]) ? "class='active'" : "";
str += "href='/screens/switch/switch_mon.html?mode=iprouting&which=";
str += tabArray[(i+1)]+"'>"+tabArray[i]+"</a>";
}
str += "</ul>";
return str;
}
this.showOSPF = function() {
ApView.createSideTree("IP Routing");
var vm = document.getElementById("displayArea");
var str = "";
str = "<h2 class='sectiontitle'><em>"+WebUtil.switchKeyword+" > IP Routing ></em> OSPF</h2>";
str += this.showIpMonTab("ospf");
str += "<div id='tabcontentscontainer'> ";
str += "<div class='containerheader'><h3>Interfaces</h3></div>";
str += "<table class='datatable zebrastrip' width='100%'><tbody>";
str += "<th>Interface</th><th>IP</th><th>TX stats</th><th>Rx Stats</th>";
var execCommand = "?show ip ospf interface";
var xDoc =  WebUtil.execXml(WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
var intfcs=0;
if(dataNode != null && !WebUtil.isError(dataNode)) {
var newintf=true;
var intf="";
var intip="";
var inttx="";
var intrx="";
for( var index = 0; index < dataNode.childNodes.length; index++ ) {
if( dataNode.childNodes[index].hasChildNodes()) {
var strNode  = dataNode.childNodes[index].firstChild.nodeValue;
if(newintf) {
if(strNode.match(/^(\w*) (\d*) is.*$/)) {
intf=RegExp.$1 + " " + RegExp.$2;
newintf=false;
}
continue
}
if(strNode.match(/^Internet Address (.*), Mask(.*)$/)) {
intip=RegExp.$1;
continue;
}
if(strNode.match(/^Tx Stat: (.*)/)) {
inttx=RegExp.$1;
continue;
}
if(strNode.match(/^Rx Stat: (.*)/)) {
intrx=RegExp.$1;
newintf=true;
intfcs++;
str += "<tr><td>" + intf + "</td><td>" + intip + "</td><td>" + inttx + "</td><td>" + intrx + "</td>";
continue;
}
}
}
}
if(intfcs==0) {
str += "<tr><td colspan='4'>None found</td></tr>";
}
str += "</tbody></table><br>";
str += "<div class='containerheader'><h3>Neighbors</h3></div>";
str += "<table class='datatable zebrastrip' width='100%'><tbody>";
str += "<th>ID</th><th>Pri</th><th>State</th><th>Address</th><th>Interface</th>";
var execCommand = "?show ip ospf neighbor";
var xDoc =  WebUtil.execXml(WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if(dataNode != null && !WebUtil.isError( dataNode )) {
var clitable = WebUtil.parseCliTable(dataNode);
if(clitable[0] && clitable[0].rows && clitable[0].rows.length > 0) {
clitable = clitable[0].rows;
for(var i=0;i<clitable.length;i++) {
str += "<tr><td>" + clitable[i][0] + "</td><td>" + clitable[i][1] +  "</td><td>" + clitable[i][2]
+ "</td><td>" + clitable[i][3] + "</td><td>" + clitable[i][4] + "</td></tr>";
}
} else {
str += "<tr><td colspan='5'>None found</td></tr>";
}
} else {
str += "<tr><td colspan='5'>None found</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
if(vm) vm.innerHTML = str;
else return str;
}
this.showRouting = function() {
ApView.createSideTree("IP Routing");
var vm = document.getElementById("displayArea");
var str = "";
str = "<h2 class='sectiontitle'><em>"+WebUtil.switchKeyword+" > IP Routing ></em> Routing</h2>";
str += this.showIpMonTab("routing");
str += "<div id='tabcontentscontainer'> ";
str += "<div class='containerheader'><h3>Static/OSPF Routes</h3></div>";
str += "<table class='datatable zebrastrip' width='100%'><tbody>";
str += "<th>Type</th><th>Network</th><th>Via</th>";
var execCommand = "?show ip route";
var xDoc =  WebUtil.execXml(WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if(dataNode == null) {
return;
}
if( WebUtil.isError( dataNode ) ) {
alert("ERROR retrieving IP routes");
return ;
}
for( var index = 0; index < dataNode.childNodes.length; index++ ) {
if( dataNode.childNodes[index].hasChildNodes()) {
var strNode  = dataNode.childNodes[index].firstChild.nodeValue;
if(strNode.match(/^S[\*\s]*([\d\.]*).*via ([\d\.]*)/)) {
str += "<tr><td>static</td><td>" + RegExp.$1 + "</td><td>" + RegExp.$2 + "</td></tr>";
} else if(strNode.match(/^O[\*\s]*([\d\.]*).*via ([\d\.]*)/)) {
str += "<tr><td>ospf</td><td>" + RegExp.$1 + "</td><td>" + RegExp.$2 + "</td></tr>";
}
}
}
execCommand = "?show ipv6 route";
xDoc =  WebUtil.execXml(WebUtil.execCommandContextXml+execCommand);
dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if(dataNode == null) {
return;
}
if( WebUtil.isError( dataNode ) ) {
alert("ERROR retrieving IPv6 routes");
return ;
}
for( var index = 0; index < dataNode.childNodes.length; index++ ) {
if( dataNode.childNodes[index].hasChildNodes()) {
var strNode  = dataNode.childNodes[index].firstChild.nodeValue;
if(strNode.match(/^S[\*\s]*([\d\w\:]*).*via ([\d\w\:]*)/)) {
str += "<tr><td>static</td><td>" + RegExp.$1 + "</td><td>" + RegExp.$2 + "</td></tr>";
}
}
}
str += "</tbody></table>";
str += "</div>";
if(vm) vm.innerHTML = str;
else return str;
}
}
iprouting_monitor = new iprouting_monitor();
