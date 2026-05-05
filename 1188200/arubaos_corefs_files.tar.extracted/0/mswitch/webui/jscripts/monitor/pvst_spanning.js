function pvst_spanning (){
this.execcommand = function (cmd,format){
var xDoc = WebUtil.execXml ("/screens/cmnutil/execCommandReturnResult.xml?"+cmd);
var j=0;
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
alert ("Error executing commands:" + WebUtil.isError (dataNode));
return;
}
if(format == 'table')
dataNode = WebUtil.parseCliTable(xDoc);
return dataNode;
}
this.portlist = function() {
interlist= new Array();
var dataNode = this.execcommand("show port status");
var getinter =dataNode.getElementsByTagName('c');
var j=0;
for (i=0;i<getinter.length;i++)
{
if (getinter[i].firstChild.nodeValue.match(new RegExp("^FE")))
{
var count = i;
var slot = getinter[count-1].firstChild.nodeValue
interlist[j++]="Fastethernet " + slot;
}
if (getinter[i].firstChild.nodeValue.match(new RegExp("^GE")))
{
var count = i;
var slot = getinter[count-1].firstChild.nodeValue
interlist[j++]="Gigabitethernet " + slot;
}
if (getinter[i].firstChild.nodeValue.match(new RegExp("^XG")))
{
var count = i;
var slot = getinter[count-1].firstChild.nodeValue
interlist[j++]="Gigabitethernet " + slot;
}
}
interlist.sort();
var out = "<tr><td>Port <select name='interface' onchange='pvst_spanning.ShowSpanningTree(this)'>";
for(i=0;i<interlist.length;i++)
{
out += "<option value='"+interlist[i];
out +="'>" + interlist[i]+ " </option>";
}
out += "</select></td></tr>";
return out;
}
this.portchannlelist = function (){
var out = " <tr><td>Port Channel ID <select name='interface' onchange='pvst_spanning.ShowSpanningTree(this)'>";
for(i=0;i<8;i++)
{
out += "<option value='"+i;
out +="'>" + i+ " </option>";
}
out += "</select></td></tr>";
return out;
}
this.ShowSpanningTree = function (elt){
var tbl = null; var out = "";var cmd="";
if(elt.value.match(new RegExp (/ethernet/)))
cmd = "show spanning-tree interface "+elt.value;
else
cmd = "show spanning-tree interface port-channel "+elt.value;
tbl = this.execcommand (cmd , "table");
out ="<table class='datatable' >";
if(tbl && tbl[0]){
out +=WebUtil.displayheader(tbl);
out += WebUtil.displayrows(tbl);
}
out +="</table>";
document.getElementById('spanningtree').innerHTML = out;
}
this.init = function(){
ApView.createSideTree("Ports");
var vm = document.getElementById("displayArea");
var out = "";
out += "<h2 class='sectiontitle'><em>"+WebUtil.switchKeyword+" > </em>PVST Spanning tree</h2>";
out +=portmap.getMonPortHeaderHTML("mon_span");
out += "<div id='tabcontentscontainer'>";
out += "<div class='genericcontainer'> PVST Spanning tree &nbsp;&nbsp;<input type='radio'name ='opt' class='radiocheckbox' onclick='pvst_spanning.displaySel(this)' value='port'/> Port";
out += "&nbsp;&nbsp;<input type='radio' class='radiocheckbox' name ='opt' onclick='pvst_spanning.displaySel(this)' value='portchannel'/> Port Channel";
out += "<br/> <br/><div id = 'selport'></div>";
out += "</div>";
out += "</div>";
vm.innerHTML = out;
}
this.displaySel = function(sel){
var elt = document.getElementById('selport');
var out = "<table><tr><td></td></tr>";
if(sel.value == 'port')
out += this.portlist();
else
out += this.portchannlelist();
out +="<tr><td></td></tr>";
out += "<tr><td><div id = 'spanningtree'></div></td></tr>";
out +="</table>";
elt.innerHTML = out;
this.ShowSpanningTree(document.getElementsByName('interface')[0]);
}
}
var pvst_spanning = new pvst_spanning();
