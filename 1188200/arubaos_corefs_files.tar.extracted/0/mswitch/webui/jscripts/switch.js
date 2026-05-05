function SwitchInfo ()
{
this.getSwitchInfoXml = "switchInfo.xml";
this.display = function ()
{
self.status = "Getting System Information ...";
var xDoc = WebUtil.execXml (SwitchInfo.getSwitchInfoXml,false,false,true);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting system information...");
return;
}
var iHTML = WebUtil.getDataHTML (dataNode,false,true);
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = "<CENTER><H2>Switch Information</H2>"+iHTML+"</CENTER>";
}
}
SwitchInfo = new SwitchInfo ();
function SwitchInventory ()
{
this.getXml = "switchInventory.xml";
this.display = function ()
{
self.status = "Getting System Inventory ...";
var xDoc = WebUtil.execXml (WebUtil.execShellCommandContextXml+"?moduleStatus");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting system Inventory...");
return;
}
var iHTML = WebUtil.getDataHTML (dataNode,true,true);
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = "<CENTER><H2>Switch Inventory</H2>"+iHTML+"</CENTER>";
}
}
SwitchInventory = new SwitchInventory ();
function SwitchLogs ()
{
this.logContentsXml="logContents.xml";
this.display = function ()
{
var iHTML = "<CENTER><H2>Switch Logs</H2>";
iHTML+="Log File<select name=\"logtype\"><option selected></option>";
iHTML+="<option>abc</option>";
iHTML+="</select>Maximum Lines<select name=\"displaySize\">";
iHTML+="<option>50</option><option>100</option><option>200</option></select><input class=\"gold\" type=\"button\" name=\"Display\" value=\"Display\" onClick=\"SwitchLogs.displayLog()\"><div id=\"logDisplay\"></div></CENTER>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = iHTML;
var xDoc = WebUtil.execXml (WebUtil.execShellCommandContextXml+"?ls /var/log/oslog/*.log");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting log list ...");
return;
}
var sel=document.getElementsByName('logtype')[0];
for(n=0;n<dataNode.childNodes.length;n++) {
var v=dataNode.childNodes[n].childNodes[0].nodeValue;
if(v.split('.').length!=2) continue;
var index=v.lastIndexOf('/');
v=v.substring(index+1);
index=v.lastIndexOf('.');
sel.options[sel.options.length]=new Option(v.substring(0,index));
}
}
this.displayLog = function()
{
var fileName=document.getElementsByName('logtype')[0].value;
var numLines=document.getElementsByName('displaySize')[0].value;
var command="cData:tail -n "+numLines+" /var/log/oslog/"+fileName+".log";
var xDoc = WebUtil.execXml (WebUtil.execShellCommandContextXml+"?"+command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting log list ...");
return;
}
var tableHTML="<CENTER><H4>Event Log:"+fileName+"</H4>";
tableHTML+=WebUtil.getCDataHTML(dataNode,"");
tableHTML+="</CENTER>";
var vm = WebUtil.show ('logDisplay', true);
vm.innerHTML = tableHTML;
}
}
SwitchLogs = new SwitchLogs ();
function SwitchState ()
{
this.logContentsXml="logContents.xml";
this.display = function ()
{
var command="cData:cat /proc/meminfo";
var xDoc = WebUtil.execXml (WebUtil.execShellCommandContextXml+"?"+command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting log list ...");
return;
}
var tableHTML="<CENTER><H4>Memory State</H4>";
tableHTML+=WebUtil.getCDataHTML(dataNode,"");
tableHTML+="</CENTER>";
command="cData:acpuload";
xDoc = WebUtil.execXml (WebUtil.execShellCommandContextXml+"?"+command);
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting log list ...");
return;
}
tableHTML+="<CENTER><H4>CPU Load</H4>";
tableHTML+=WebUtil.getCDataHTML(dataNode,"");
tableHTML+="</CENTER>";
command="cData:netstat -a";
xDoc = WebUtil.execXml (WebUtil.execShellCommandContextXml+"?"+command);
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting log list ...");
return;
}
tableHTML+="<CENTER><H4>NetStat</H4>";
tableHTML+=WebUtil.getCDataHTML(dataNode,"");
tableHTML+="</CENTER>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
}
}
SwitchState = new SwitchState ();
