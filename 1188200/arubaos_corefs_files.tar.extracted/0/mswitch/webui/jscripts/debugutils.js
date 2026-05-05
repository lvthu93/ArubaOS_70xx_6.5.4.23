function DebugPing ()
{
this.pingXml = "pingIp.xml";
this.display = function ()
{
var iHTML="<CENTER><H2>Ping IP Address</H2>";
iHTML+="<table class=\"gold-grid\" CELLSPACING=0 nowrap ><tr class=\"row-odd\">";
iHTML+="<td>IP Address to Ping</td><td><input type=\"text\" name=\"PingIP\"></td></tr><tr class=\"row-even\"><td>Number of 100 byte packets to Send</td><td><select size=\"1\" name=\"SendCount\"><OPTION>5</OPTION><OPTION>10</OPTION><OPTION>15</OPTION><OPTION>25</OPTION></SELECT></td></tr><tr class=\"row-odd\"><td colspan=2 ><input class=\"gold\"type=\"button\" name=\"ping\" value=\"Start Ping\" onClick=\"DebugPing.doPing()\"></td></tr></table><p><p><p><div id=\"pingresult\"></div></CENTER>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = iHTML;
}
this.doPing = function()
{
var vm=WebUtil.show('pingresult',true);
var ipAddrField=document.getElementsByName("PingIP")[0];
var sendCountField=document.getElementsByName("SendCount")[0];
if(ipAddrField.value.length==0) {
alert("Enter an IP Address to ping");
return;
}
vm.innerHTML="Please wait while the switch pings the IP Address...";
var xDoc = WebUtil.execXml (this.pingXml+"?"+ipAddrField.value+","+sendCountField.value);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error executing ping command");
return;
}
var lines=dataNode.firstChild.nodeValue.split('\n');
var resultHTML="";
for(n=0;n<lines.length;n++)
resultHTML+="<p>"+lines[n];
vm.innerHTML=dataNode.firstChild.nodeValue;
}
}
DebugPing = new DebugPing ();
function DebugTr ()
{
this.trXml = "trIp.xml";
this.display = function ()
{
var iHTML="<CENTER><H2>TraceRoute IP Address</H2>";
iHTML+="<table class=\"gold-grid\" CELLSPACING=0 nowrap ><tr class=\"row-odd\">";
iHTML+="<td>IP Address to Trace the route for</td><td><input type=\"text\" name=\"TrIP\"></td></tr><tr class=\"row-odd\"><td colspan=2 ><input class=\"gold\"type=\"button\" name=\"tr\" value=\"Start TraceRoute\" onClick=\"DebugTr.doTr()\"></td></tr></table><p><p><p><div id=\"trresult\"></div></CENTER>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = iHTML;
}
this.doTr = function()
{
var vm=WebUtil.show('trresult',true);
var ipAddrField=document.getElementsByName("TrIP")[0];
if(ipAddrField.value.length==0) {
alert("Enter an IP Address to trace route");
return;
}
vm.innerHTML="Please wait while the switch trace route's the IP Address...";
var xDoc = WebUtil.execXml (this.trXml+"?"+ipAddrField.value);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error executing trace route command");
return;
}
var lines=dataNode.firstChild.nodeValue.split('\n');
var resultHTML="";
for(n=0;n<lines.length;n++)
resultHTML+="<p>"+lines[n];
vm.innerHTML=resultHTML;
}
}
DebugTr = new DebugTr ();
