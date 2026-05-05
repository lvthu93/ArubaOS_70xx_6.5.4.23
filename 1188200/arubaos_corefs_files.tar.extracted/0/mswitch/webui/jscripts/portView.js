function portView ()
{
this.plist = new Array();
this.vlans = "";
this.adminstate = "";
this.poe = "";
this.trusted = "";
this.pmode = "";
this.counter = 0 ;
this.prevselect = new Array();
this.cardnumlist = new Array();
this.showcommands = new Array();
this.callFromVlanConf = false;
var vlist = new Array();
var xDocsps = "";
var xDocsvln = "";
this.toggleCheck = function(x)
{
x.value = (x.value =='X') ? '' : 'X';
}
this.getMapHtmlII = function() {
var s = "<table id=\"switch-layout\" class='datatable'>";
s += "<tbody><tr><th colspan='2'>Port Selection</th></tr><tr><td><div id=\"lc1\">";
s += "<table class=\"module\"><tbody><tr><td class=\"portscell\">";
s += "<p class=\"port-group\">24";
s += "<input onclick= 'portView.toggleCheck(this)' align='right' value=\"\" class=\"gigport-button\" image=\"/images/cross.jpg\" name=\"button124\" type=\"button\"/>";
s += "<input onclick=\"portView.onPortClick(1,25)\" align='right' value=\"\" class=\"gigport-button\" name=\"button125\" type=\"button\" /> 25</p>";
s += "<p class=\"port-group\">0";
s += "<input onclick=portView.toggleCheck(this) class=\"port-button\" value=\"\" name=\"button10\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,2)\" class=\"port-button\" value=\"\" name=\"button12\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,4)\" class=\"port-button\" value=\"\" name=\"button14\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,6)\" class=\"port-button\" value=\"\" name=\"button16\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,8)\" class=\"port-button\" value=\"\" name=\"button18\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,10)\" class=\"port-button\" value=\"\" name=\"button110\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,12)\" class=\"port-button\" value=\"\" name=\"button112\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,14)\" class=\"port-button\" value=\"\" name=\"button114\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,16)\" class=\"port-button\" value=\"\" name=\"button116\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,18)\" class=\"port-button\" value=\"\" name=\"button118\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,20)\" class=\"port-button\" value=\"\" name=\"button120\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,22)\" class=\"port-button\" value=\"\" name=\"button122\" type=\"button\" />22</p>";
s += "<p class=\"port-group\">1";
s += "<input onclick=\"portView.onPortClick(1,1)\" class=\"port-button\" value=\"\" name=\"button11\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,3)\" class=\"port-button\" value=\"\" name=\"button13\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,5)\" class=\"port-button\" value=\"\" name=\"button15\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,7)\" class=\"port-button\" value=\"\" name=\"button17\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,9)\" class=\"port-button\" value=\"\" name=\"button19\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,11)\" class=\"port-button\" value=\"\" name=\"button111\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,13)\" class=\"port-button\" value=\"\" name=\"button113\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,15)\" class=\"port-button\" value=\"\" name=\"button115\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,17)\" class=\"port-button\" value=\"\" name=\"button117\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,19)\" class=\"port-button\" value=\"\" name=\"button119\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,21)\" class=\"port-button\" value=\"\" name=\"button121\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(1,23)\" class=\"port-button\" value=\"\" name=\"button123\" type=\"button\" />23</p>";
s += "</td></tr><tr>";
s += "<td class=\"selectclearallcell\"><input id=\"selectall-1\" class=\"port-button\" value=\"\" type=\"button\" />";
s += "<label for=\"selectall-1\">Select All</label> &nbsp; <input id=\"clearall-1\" class=\"port-button\" value=\"\" type=\"button\"/>";
s += "<label for=\"clearall-1\">Clear All</label></td>";
s += "</tr></tbody></table></div></td><td><div id=\"lc2\">";
s += "<table class=\"module\"><tbody><tr><td class=\"portscell\"><p class=\"port-group\">24";
s += "<input onclick=\"portView.onPortClick(2,24)\" value=\"\" class=\"gigport-button\" image=\"/images/cross.jpg\" name=\"button224\" type=\"button\" />";
s += "<input onclick=\"portselection1.onPortClick(2,25)\" value=\"\" class=\"gigport-button\" name=\"button225\" type=\"button\" /> 25</p>";
s += "<p class=\"port-group\">0";
s += "<input onclick=portView.onPortClick(2,0) class=\"port-button\" value=\"\" name=\"button20\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,2)\" class=\"port-button\" value=\"\" name=\"button22\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,4)\" class=\"port-button\" value=\"\" name=\"button24\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,6)\" class=\"port-button\" value=\"\" name=\"button26\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,8)\" class=\"port-button\" value=\"\" name=\"button28\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,10)\" class=\"port-button\" value=\"\" name=\"button210\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,12)\" class=\"port-button\" value=\"\" name=\"button212\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,14)\" class=\"port-button\" value=\"\" name=\"button214\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,16)\" class=\"port-button\" value=\"\" name=\"button216\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,18)\" class=\"port-button\" value=\"\" name=\"button218\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,20)\" class=\"port-button\" value=\"\" name=\"button220\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,22)\" class=\"port-button\" value=\"\" name=\"button222\" type=\"button\" />22</p>";
s += "<p class=\"port-group\">1";
s += "<input onclick=\"portView.onPortClick(2,1)\" class=\"port-button\" value=\"\" name=\"button21\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,3)\" class=\"port-button\" value=\"\" name=\"button23\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,5)\" class=\"port-button\" value=\"\" name=\"button25\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,7)\" class=\"port-button\" value=\"\" name=\"button27\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,9)\" class=\"port-button\" value=\"\" name=\"button29\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,11)\" class=\"port-button\" value=\"\" name=\"button211\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,13)\" class=\"port-button\" value=\"\" name=\"button213\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,15)\" class=\"port-button\" value=\"\" name=\"button215\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,17)\" class=\"port-button\" value=\"\" name=\"button217\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,19)\" class=\"port-button\" value=\"\" name=\"button219\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,21)\" class=\"port-button\" value=\"\" name=\"button221\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(2,23)\" class=\"port-button\" value=\"\" name=\"button223\" type=\"button\" />23</p>";
s += "</td></tr><tr>";
s += "<td class=\"selectclearallcell\"><input id=\"selectall-2\" class=\"port-button\" value=\"\" type=\"button\" />";
s += "<label for=\"selectall-2\">Select All</label> &nbsp; <input id=\"clearall-2\" class=\"port-button\" value=\"\" type=\"button\"/>";
s += "<label for=\"clearall-2\">Clear All</label></td></tr></tbody></table></div></td></tr><tr>";
s += "<td><center><div class=\"supervisor-card\">Supervisor Card</center></div></td><td><div id=\"lc3\">";
s += "<table class=\"module\"><tbody><tr><td class=\"portscell\"><p class=\"port-group\">24";
s += "<input onclick=\"portView.onPortClick(3,24)\" value=\"\" class=\"gigport-button\" image=\"/images/cross.jpg\" name=\"button324\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,25)\" value=\"\" class=\"gigport-button\" name=\"button325\" type=\"button\" /> 25</p>";
s += "<p class=\"port-group\">0";
s += "<input onclick=portView.onPortClick(3,0) class=\"port-button\" value=\"\" name=\"button30\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,2)\" class=\"port-button\" value=\"\" name=\"button32\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,4)\" class=\"port-button\" value=\"\" name=\"button34\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,6)\" class=\"port-button\" value=\"\" name=\"button36\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,8)\" class=\"port-button\" value=\"\" name=\"button38\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,10)\" class=\"port-button\" value=\"\" name=\"button310\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,12)\" class=\"port-button\" value=\"\" name=\"button312\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,14)\" class=\"port-button\" value=\"\" name=\"button314\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,16)\" class=\"port-button\" value=\"\" name=\"button316\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,18)\" class=\"port-button\" value=\"\" name=\"button318\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,20)\" class=\"port-button\" value=\"\" name=\"button320\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,22)\" class=\"port-button\" value=\"\" name=\"button322\" type=\"button\" />22</p>";
s += "<p class=\"port-group\">1";
s += "<input onclick=\"portView.onPortClick(3,1)\" class=\"port-button\" value=\"\" name=\"button31\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,3)\" class=\"port-button\" value=\"\" name=\"button33\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,5)\" class=\"port-button\" value=\"\" name=\"button35\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,7)\" class=\"port-button\" value=\"\" name=\"button37\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,9)\" class=\"port-button\" value=\"\" name=\"button39\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,11)\" class=\"port-button\" value=\"\" name=\"button311\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,13)\" class=\"port-button\" value=\"\" name=\"button313\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,15)\" class=\"port-button\" value=\"\" name=\"button315\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,17)\" class=\"port-button\" value=\"\" name=\"button317\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,19)\" class=\"port-button\" value=\"\" name=\"button319\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,21)\" class=\"port-button\" value=\"\" name=\"button321\" type=\"button\" />";
s += "<input onclick=\"portView.onPortClick(3,23)\" class=\"port-button\" value=\"\" name=\"button323\" type=\"button\" />23</p>";
s += "</td></tr><tr><td class=\"selectclearallcell\"><input id=\"selectall-3\" class=\"port-button\" value=\"\" type=\"button\" />";
s += "<label for=\"selectall-3\">Select All</label> &nbsp; <input id=\"clearall-3\" class=\"port-button\" value=\"\" type=\"button\"/>";
s += "<label for=\"clearall-3\">Clear All</label></td></tr></tbody></table></div></td></tr></tbody></table>";
return s;
}
this.getMapHTML = function(cardnum)
{
var tableHTML="<map name='linecard"+cardnum+"' style='background-color:white'>";
tableHTML+="<area shape='rect' coords='21,26,31,35' onClick='portView.onPortClick(21,26,"+cardnum+",0)'>";
tableHTML+="<div id='port"+cardnum+"0'></div>";
tableHTML+="<area shape='rect' coords='17,43,31,55' onClick='portView.onPortClick(22,45,"+cardnum+",1)'>";
tableHTML+="<div id='port"+cardnum+"1'></div>";
tableHTML+="<area shape='rect' coords='33,24,46,35' onClick='portView.onPortClick(38,26,"+cardnum+",2)'>";
tableHTML+="<div id='port"+cardnum+"2'></div>";
tableHTML+="<area shape='rect' coords='32,43,46,55' onClick='portView.onPortClick(37,45,"+cardnum+",3)'>";
tableHTML+="<div id='port"+cardnum+"3'></div>";
tableHTML+="<area shape='rect' coords='48,24,62,35' onClick='portView.onPortClick(53,26,"+cardnum+",4)'>";
tableHTML+="<div id='port"+cardnum+"4'></div>";
tableHTML+="<area shape='rect' coords='50,43,63,55' onClick='portView.onPortClick(55,45,"+cardnum+",5)'>";
tableHTML+="<div id='port"+cardnum+"5'></div>";
tableHTML+="<area shape='rect' coords='65,24,78,35' onClick='portView.onPortClick(70,26,"+cardnum+",6)'>";
tableHTML+="<div id='port"+cardnum+"6'></div>";
tableHTML+="<area shape='rect' coords='65,43,79,55' onClick='portView.onPortClick(70,45,"+cardnum+",7)'>";
tableHTML+="<div id='port"+cardnum+"7'></div>";
tableHTML+="<area shape='rect' coords='82,24,95,35' onClick='portView.onPortClick(87,26,"+cardnum+",8)'>";
tableHTML+="<div id='port"+cardnum+"8'></div>";
tableHTML+="<area shape='rect' coords='81,43,95,55' onClick='portView.onPortClick(86,45,"+cardnum+",9)'>";
tableHTML+="<div id='port"+cardnum+"9'></div>";
tableHTML+="<area shape='rect' coords='97,24,111,35' onClick='portView.onPortClick(102,26,"+cardnum+",10)'>";
tableHTML+="<div id='port"+cardnum+"10'></div>";
tableHTML+="<area shape='rect' coords='97,43,111,55' onClick='portView.onPortClick(102,45,"+cardnum+",11)'>";
tableHTML+="<div id='port"+cardnum+"11'></div>";
tableHTML+="<area shape='rect' coords='115,24,129,35' onClick='portView.onPortClick(118,26,"+cardnum+",12)'>";
tableHTML+="<div id='port"+cardnum+"12'></div>";
tableHTML+="<area shape='rect' coords='115,43,129,55' onClick='portView.onPortClick(118,45,"+cardnum+",13)'>";
tableHTML+="<div id='port"+cardnum+"13'></div>";
tableHTML+="<area shape='rect' coords='131,24,145,35' onClick='portView.onPortClick(134,26,"+cardnum+",14)'>";
tableHTML+="<div id='port"+cardnum+"14'></div>";
tableHTML+="<area shape='rect' coords='132,43,145,55' onClick='portView.onPortClick(135,45,"+cardnum+",15)'>";
tableHTML+="<div id='port"+cardnum+"15'></div>";
tableHTML+="<area shape='rect' coords='147,24,161,35' onClick='portView.onPortClick(149,26,"+cardnum+",16)'>";
tableHTML+="<div id='port"+cardnum+"16'></div>";
tableHTML+="<area shape='rect' coords='147,43,161,55' onClick='portView.onPortClick(149,45,"+cardnum+",17)'>";
tableHTML+="<div id='port"+cardnum+"17'></div>";
tableHTML+="<area shape='rect' coords='164,24,177,35' onClick='portView.onPortClick(166,26,"+cardnum+",18)'>";
tableHTML+="<div id='port"+cardnum+"18'></div>";
tableHTML+="<area shape='rect' coords='164,43,177,55' onClick='portView.onPortClick(167,45,"+cardnum+",19)'>";
tableHTML+="<div id='port"+cardnum+"19'></div>";
tableHTML+="<area shape='rect' coords='180,24,193,35' onClick='portView.onPortClick(182,26,"+cardnum+",20)'>";
tableHTML+="<div id='port"+cardnum+"20'></div>";
tableHTML+="<area shape='rect' coords='180,43,193,55' onClick='portView.onPortClick(182,45,"+cardnum+",21)'>";
tableHTML+="<div id='port"+cardnum+"21'></div>";
tableHTML+="<area shape='rect' coords='195,24,210,35' onClick='portView.onPortClick(197,26,"+cardnum+",22)'>";
tableHTML+="<div id='port"+cardnum+"22'></div>";
tableHTML+="<area shape='rect' coords='195,43,210,55' onClick='portView.onPortClick(197,45,"+cardnum+",23)'>";
tableHTML+="<div id='port"+cardnum+"23'></div>";
tableHTML+="<area shape='rect' coords='120,3,158,16' onClick='portView.onGigPortClick(126,5,"+cardnum+",24)'>";
tableHTML+="<div id='port"+cardnum+"24'></div>";
tableHTML+="<area shape='rect' coords='170,3,206,16' onClick='portView.onGigPortClick(176,5,"+cardnum+",25)'>";
tableHTML+="<div id='port"+cardnum+"25'></div>";
tableHTML+="</map>";
return tableHTML;
}
this.getElementPosition = function(elemID)
{
var offsetTrail = document.getElementById(elemID);
var offsetLeft = 0;
var offsetTop = 0;
while (offsetTrail)
{
offsetLeft += offsetTrail.offsetLeft;
offsetTop += offsetTrail.offsetTop;
offsetTrail = offsetTrail.offsetParent;
}
if (navigator.userAgent.indexOf("Mac") != -1 &&
typeof document.body.leftMargin != "undefined")
{
offsetLeft += document.body.leftMargin;
offsetTop += document.body.topMargin;
}
return {left:offsetLeft, top:offsetTop};
}
this.onGigPortClick = function(x1,y1,cardnum,portnum)
{
var isThere = true;
var pno = cardnum+"/"+portnum;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
var pos=this.getElementPosition('lc'+cardnum);
var vm=WebUtil.show('port'+cardnum+""+portnum,true);
vm.style.position='absolute';
vm.style.left=pos.left+x1;
vm.style.top=pos.top+y1;
if(vm.innerHTML == "")
{
vm.innerHTML="<map name='port "+cardnum+"-"+portnum+"'><area shape='rect' coords='0,0,20,20' onClick=\"portView.onPortDeselect("+cardnum+","+portnum+")\">"+"<img src='/images/gigcross.jpg' usemap='#port "+cardnum+"-"+portnum+"'>";
var sport = cardnum+"/"+portnum;
if(this.counter == 0)
{
this.getSelectedPortDetails(sport);
this.getPortConfigScreen("");
}
else
{
this.getPortConfigScreen(sport);
this.getSelectedPortDetails("");
}
this.counter=this.counter+1;
}
else
{
vm.innerHTML = " ";
var sport="";
if(this.counter == 1)
{
this.getSelectedPortDetails(sport);
this.getPortConfigScreen("");
}
else
{
this.getSelectedPortDetails("");
}
this.counter=this.counter-1;
}
}
this.onPortDeselect = function(cardnum,portnum)
{
var vm=WebUtil.show('port'+cardnum+""+portnum,true);
vm.innerHTML = " ";
var sport="";
if(this.counter == 1)
{
this.getSelectedPortDetails(sport);
this.getPortConfigScreen("");
}
else
{
this.getSelectedPortDetails("");
}
this.counter=this.counter-1;
}
this.onPortClick = function(cardnum,portnum)
{
var isThere = true;
var pno = cardnum+"/"+portnum;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
var b = document.getElementsByName("button"+cardnum+""+portnum)[0];
b.value = (b.value == "")? "X" : "";
}
this.displayStatus = function()
{
if(this.prevselect.length > 1) {
alert("Select only a single port for this action");
return;
}
if(this.prevselect.length <= 0)
return;
var pno = this.prevselect[0];
alert(pno);
var ptype = "fastethernet";
var q = (23 <= parseInt(pno.split("/")[1]))? "fastethernet" : "gigabitethernet";
alert(q);
WebUtil.show("toolbar", false);
var vm = WebUtil.show("portheader", false);
vm.innerHTML = ApamSearch.getNavigator("<H2>Port " + pno + "::Status</H2>", "portView.display()");
WebUtil.show("portheader", true);
var vm = WebUtil.show("portmap", false);
var s = "";
var dr = WebUtil.executeCommand("show port status " + pno);
if(null == dr)
return s;
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && mr.rs.length > 0) {
s = "<TABLE class='datatable><TBODY><TR><TH colspan='2'>General</TH></TR>";
var lpart = mr.rs[0].split(",");
var w = lpart[0].split(" ");
s += "<TR><TD>Operational Status</TD><TD>"+(w[3])? w[3] : " "+"</TD></TR>";
w = lpart[1].split(" ");
s += "<TR><TD>Line Protocol</TD><TD>"+(w[3])? w[3] : " "+"</TD></TR>";
var w = mr.rs[17].split(" ");
s += "<TR><TD>POE Status</TD><TD>"+(w[6])? w[6] : " "+"</TD></TR>";
var w = mr.rs[6].split("counters");
s += "<TR><TD>Counters Last Cleared</TD><TD>"+(w[1])? w[1].substr(9) : " "+"</TD></TR>";
var w = mr.rs[7].split("changed");
s += "<TR><TD>Link Status Last Changed</TD><TD>"+(w[1])? w[1].substr(8) : " "+"</TD></TR>";
s += "</TBODY></TABLE>";
}
var dr = WebUtil.executeCommand("show spanning-tree interface " + ptype + pno);
if(null == dr)
return s;
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && mr.rs.length > 0) {
s += "<TABLE class='datatable><TBODY><TR><TH colspan='2'>Spanning Tree</TH></TR>";
var w = mr.rs[0].split(" ");
s += "<TR><TD>Status</TD><TD>"+(w[9])? w[9] : " "+"</TD></TR>";
var lpart = mr.rs[1].split(",");
var w = lpart[0].split(" ");
s += "<TR><TD>Port Path Cost</TD><TD>"+(w[3])? w[3] : " "+"</TD></TR>";
var w = lpart[1].split(" ");
s += "<TR><TD>Port Priority</TD><TD>"+(w[2])? w[2] : " "+"</TD></TR>";
var w = mr.rs[2].split(" ");
s += "<TR><TD>Designated Root Priority</TD><TD>"+(w[4])? w[4] : " "+"</TD></TR>";
s += "<TR><TD>Designated Root Address</TD><TD>"+(w[6])? w[6] : " "+"</TD></TR>";
var w = mr.rs[3].split(" ");
s += "<TR><TD>Designated Port Priority</TD><TD>"+(w[4])? w[4] : " "+"</TD></TR>";
s += "<TR><TD>Designated Port Address</TD><TD>"+(w[6])? w[6] : " "+"</TD></TR>";
var lpart = mr.rs[4].split(",");
var w = lpart[0].split(" ");
s += "<TR><TD>Designated Port</TD><TD>"+(w[3])? w[3] : " "+"</TD></TR>";
var w = lpart[1].split(" ");
s += "<TR><TD>Path Cost</TD><TD>"+(w[6])? w[6] : " "+"</TD></TR>";
var lpart = mr.rs[5].split(",");
var w = lpart[0].split(" ");
s += "<TR><TD>Message Time Timer</TD><TD>"+(w[3])? w[3] : " "+"</TD></TR>";
var w = lpart[1].split(" ");
s += "<TR><TD>Forward Delay Timer</TD><TD>"+(w[2])? w[2] : " "+"</TD></TR>";
var w = lpart[2].split(" ");
s += "<TR><TD>Hold Timer</TD><TD>"+(w[1])? w[1] : " "+"</TD></TR>";
s += "<TR><TD>Point to point </TD><TD>yes</TD></TR>";
s += "<TR><TD>Role</TD><TD>Designated</TD></TR>";
s += "</TBODY></TABLE>";
}
vm.innerHTML = s;
WebUtil.show("portmap", true);
}
this.getHTML = function(bEdit)
{
var lc1flag = false;
var lc2flag = false;
var lc3flag = false;
var execCommand = "?show port status";
xDocsps = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDocsps != null)
dataNode = WebUtil.getResult (xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
var slotport = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
slotport = slotport.substring(0,1);
if(slotport == 1)
{
lc1flag = true;
var isPresent = false;
for(var i=0;i < this.cardnumlist.length;i++)
{
if(this.cardnumlist[i] == slotport)
{
isPresent = true;
}
}
if(!isPresent)
this.cardnumlist[this.cardnumlist.length] = 1;
}
if(slotport == 2)
{
lc2flag = true;
var isPresent = false;
for(var i=0;i < this.cardnumlist.length;i++)
{
if(this.cardnumlist[i] == slotport)
{
isPresent = true;
}
}
if(!isPresent)
this.cardnumlist[this.cardnumlist.length] = 2;
}
if(slotport == 3)
{
lc3flag = true;
var isPresent = false;
for(var i=0;i < this.cardnumlist.length;i++)
{
if(this.cardnumlist[i] == slotport)
{
isPresent = true;
}
}
if(!isPresent)
this.cardnumlist[this.cardnumlist.length] = 3;
}
}
var tableHTML = "";
tableHTML+="<div id='portheader' class='containerheader'></div><div id='portmap' class='genericcontainer'><center>";
if(lc1flag && lc2flag && lc3flag)
tableHTML+=this.getMapHtmlII();
tableHTML += "</center></div>";
tableHTML+="<div id=\"toolbar\" class='containerheader'></div>";
return tableHTML;
}
this.display = function()
{
WebUtil.show("sidenavcontainer", false);
var vm = WebUtil.show("displayArea", false);
ApView.createSideTree("Ports");
WebUtil.show("sidenavcontainer", true);
vm.innerHTML=portselection.getHTML();
WebUtil.show("displayArea", true);
WebUtil.show("portmap", true);
WebUtil.show("selection-options", false);
this.addToolbar();
}
this.addToolbar = function()
{
var s = "<CENTER><TABLE><TBODY>";
s += "<TR><TD>";
s += "<INPUT type=\"button\" name='.button.Status' value=\"Status\" class=\"button\" onClick = 'portView.displayStatus()'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='.button.Profile' value=\"Profile\" class=\"button\" onClick = 'portView.displayProfile()'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='.button.Activity' value=\"Activity\" class=\"button\" onClick='portView.displayActivity()'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='.button.Diagnostics' value=\"Diagnostics\" class=\"button\" onClick='portView.displayDiag()'>";
s += "</TD></TR></TBODY></TABLE></CENTER>";
var div = document.getElementById("toolbar");
div.innerHTML = s;
WebUtil.show("toolbar", true);
}
this.selectAll = function(cardnum)
{
var top="";
var left="";
var pos=this.getElementPosition('lc'+cardnum);
for(var pno=0;pno<24;pno++)
{
var eid = "port"+cardnum+pno;
if(pno%2 == 0)
{
left = pos.left+22+(pno/2)*16;
top = pos.top+26;
}
if(pno%2 == 1 || pno == 1)
{
left = pos.left+22+((pno-1)/2)*16;
top = pos.top+45;
}
if(document.getElementsByName('lc2sall')[0].checked ||document.getElementsByName('lc3sall')[0].checked || document.getElementsByName('lc1sall')[0].checked)
{
this.prevselect[this.prevselect.length] = cardnum+"/"+pno;
var vm=WebUtil.show('port'+cardnum+""+pno,true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/cross.jpg'>";
}
}
for(pno=24;pno<26;pno++)
{
var eid = "port"+cardnum+pno;
if(pno == "24")
left = pos.left+128;
else
left = pos.left+176;
top = pos.top+5;
if(document.getElementsByName('lc2sall')[0].checked ||document.getElementsByName('lc3sall')[0].checked || document.getElementsByName('lc1sall')[0].checked)
{
this.prevselect[this.prevselect.length] = cardnum+"/"+pno;
var vm=WebUtil.show('port'+cardnum+""+pno,true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/gigcross.jpg'>";
}
else
{
var cimg=document.getElementById(eid);
cimg.innerHTML = "";
}
}
document.getElementsByName('lc2sall')[0].checked = false;
document.getElementsByName('lc3sall')[0].checked = false;
document.getElementsByName('lc1sall')[0].checked = false;
this.getPortConfigScreen();
}
this.clearAll = function(cardnum)
{
for(var pno=0;pno<26;pno++)
{
var eid = "port"+cardnum+pno;
var cimg=document.getElementById(eid);
cimg.innerHTML = "";
var pno1 = cardnum+"/"+pno;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno1)
{
this.removeElement(i,this.prevselect);
}
}
}
document.getElementsByName('lc2call')[0].checked = false;
document.getElementsByName('lc3call')[0].checked = false;
document.getElementsByName('lc1call')[0].checked = false;
}
this.getSelectedPortDetails = function(sport)
{
var det=document.getElementById('portDetails');
if(sport == "")
{
det.innerHTML = "";
return;
}
var execCommand = "?show port status "+sport;
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
return;
}
var porttype = dataNode.childNodes[0].firstChild.nodeValue;
var ptype = ""
if(porttype.search("Fa")!= -1)
ptype = "Fa";
else
ptype = "Gig";
var title = "Port "+ptype+" "+sport+" Configuration";
var execCommand1 = "?show vlan";
var dataNode1 = null;
if (xDocsvln != null)
dataNode1 = WebUtil.getResult (xDocsvln);
if (WebUtil.isError (dataNode1))
{
return;
}
var tableNode = dataNode1.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
var vlan = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var pt="";
if(tableNode.childNodes[n].childNodes[2].firstChild != null)
pt = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
if(pt != "")
{
if(pt.search(sport)!= -1)
{
vlist[n-1] = vlan;
}
}
}
var tableHTML = "";
tableHTML += "<table class=\"datatable\">";
tableHTML += "<tr><th colspan='2'>"+title+"</th></tr>";
tableHTML += "<tr class='darkrow'><td align='left'>Adminstate</td><td align='right'><input type=\"radio\" name=\"adminstate\" value='enabled'>ENABLED <input type=\"radio\" name=\"adminstate\" value='disabled'> DISABLED</td></tr>";
tableHTML += "<tr class='lightrow'><td align='left'>Power Over Ethernet</td><td align='right'><input type=\"radio\" name=\"poe\" value='enabled'>ENABLED <input type=\"radio\" name=\"poe\" value='disabled'> DISABLED</td></tr>";
tableHTML += "<tr class='darkrow'><td align='left'>Trusted</td><td align='right'><input type=\"radio\" name=\"trusted\" value='yes'>Yes <input type=\"radio\" name=\"trusted\" value='no'> No</td></tr>";
tableHTML += "<tr class='lightrow'><td align='left'>Port Mode</td><td align='right'><input type=\"radio\" name=\"pmode\" value='access' onclick=\"portView.getVlan()\"> Access <input type=\"radio\" name=\"pmode\" value='trunk' onClick=\"portView.getVlan()\">Trunk</td></tr>";
if(!this.callFromVlanConf)
{
tableHTML += "<tr class='darkrow'><td <td align='left'>Enter VLAN(S)</td><td <td align='right'><div id='getvlan'></div></td></tr>"
tableHTML += "<tr><td colspan='3' align='right'><input type=\"button\" name=\"detailsbtn\" value=\"Commands\" align='left' class=\"button\" onclick=\"portView.getDetails()\">   <input type='button' value=' Cancel ' class='button' onClick=\"portView.onPortDetCancel()\">   <input type='button' value=' Submit ' class='button' onClick='portView.submitConfigurationChanges()'></td></tr>";
}
tableHTML += "</table>";
det.innerHTML= tableHTML;
var adminstate1 = dataNode.childNodes[0].firstChild.nodeValue;
var admstate = adminstate1.split(" ");
var admstate1 = admstate[3];
var adminstate = admstate1.substr(0,admstate1.length-1);
if(adminstate =="up")
document.getElementsByName('adminstate')[0].checked = true;
else
document.getElementsByName('adminstate')[1].checked = true;
var trusted1 = dataNode.childNodes[15].firstChild.nodeValue;
var trusted2 = trusted1.split(" ");
var trusted = trusted2[3];
if(trusted =="NOT")
document.getElementsByName('trusted')[1].checked = true;
else
document.getElementsByName('trusted')[0].checked = true;
var poe ="";
var pmode = "";
if(ptype == "Fa")
{
var poe1 = dataNode.childNodes[16].firstChild.nodeValue;
var poe2 = poe1.split(" ");
poe = poe2[6];
var pmode1 = dataNode.childNodes[17].firstChild.nodeValue;
var pmode2 = pmode1.split(" ");
pmode = pmode2[4];
}
if(ptype == "Gig")
{
poe = "OFF";
var pmode1 = dataNode.childNodes[16].firstChild.nodeValue;
var pmode2 = pmode1.split(" ");
pmode = pmode2[4];
}
if(poe =="OFF")
document.getElementsByName('poe')[1].checked = true;
else
document.getElementsByName('poe')[0].checked = true;
if(pmode =="access")
{
document.getElementsByName('pmode')[0].checked = true;
this.getVlan();
}
else
{
document.getElementsByName('pmode')[1].checked = true;
this.getVlan();
}
}
this.getVlan = function()
{
var tableHTML = "";
if(document.getElementsByName('pmode')[0].checked)
{
tableHTML +="<table><tr><td><input type='text' name='vlantext' size='10'>   <input type=\"button\" name=\"addvlanbtn\" value=\"<--\" class=\"button\" onclick=\"portView.addVlan()\"> <select name='selectvlans' onClick = ''>"
for(var k=0;k < vlist.length;k++)
tableHTML += "<OPTION value= \""+vlist[k]+"\">"+vlist[k]+"</OPTION>";
tableHTML +="</select></td></tr></table>";
}
else
{
tableHTML += "<table>";
tableHTML += "<tr><td align='left' colspan='1'><input type=\"radio\" name=\"vlans\" value='allVlans' onClick='portView.makeEditableVlanFields()'>Allow All Vlans</td></tr>";
tableHTML += "<tr><td align='left' colspan='1'><input type=\"radio\" name=\"vlans\" value='allowedVlans' onClick='portView.makeEditableVlanFields()'>Allowed Vlan list</td><tr>";
tableHTML += "<tr><td colspan='1' align='right'>Allowed Vlans<input type=\"text\" size='10' name='allowVlans' disabled><input type=\"button\" name=\"addvlanbtn2\" value=\"<--\" class=\"button\" onclick=\"portView.addVlan2()\"> <select name='selectvlans2' onClick = ''>";
for(var k=0;k < vlist.length;k++)
tableHTML += "<OPTION value= \""+vlist[k]+"\">"+vlist[k]+"</OPTION>";
tableHTML +="</select></td></tr>";
tableHTML += "<tr><td colspan='1' align='right'>Disallowed Vlans<input type=\"text\" size='10' name='disallowVlans' disabled><input type=\"button\" name=\"addvlanbtn3\" value=\"<--\" class=\"button\" onclick=\"portView.addVlan3()\"> <select name='selectvlans3' onClick = ''>";
for(var k=0;k < vlist.length;k++)
tableHTML += "<OPTION value= \""+vlist[k]+"\">"+vlist[k]+"</OPTION>";
tableHTML += "</select></td></tr></table>";
}
var det=document.getElementById('getvlan');
det.innerHTML =tableHTML;
}
this.makeEditableVlanFields = function()
{
if(document.getElementsByName('vlans')[0].checked)
{
document.getElementsByName('allowVlans')[0].disabled = true
document.getElementsByName('disallowVlans')[0].disabled = true;
}
else
{
document.getElementsByName('allowVlans')[0].disabled = false;
document.getElementsByName('disallowVlans')[0].disabled = false;
}
}
this.addVlan2 = function()
{
var vlist =document.getElementsByName('selectvlans2')[0];
for (var i=0; i<vlist.options.length; i++) {
if (vlist.options[i].selected) {
var vlan = vlist.options[i].value;
if(document.getElementsByName('allowVlans')[0].value!="")
{
document.getElementsByName('allowVlans')[0].value += ","+vlan;
}
else
{
document.getElementsByName('allowVlans')[0].value = vlan;
}
}
}
}
this.addVlan3 = function()
{
var vlist =document.getElementsByName('selectvlans3')[0];
for (var i=0; i<vlist.options.length; i++) {
if (vlist.options[i].selected) {
var vlan = vlist.options[i].value;
if(document.getElementsByName('disallowVlans')[0].value!="")
{
document.getElementsByName('disallowVlans')[0].value += ","+vlan;
}
else
{
document.getElementsByName('disallowVlans')[0].value = vlan;
}
}
}
}
this.getPortConfigScreen = function(sport)
{
var cfg=document.getElementById('cfgscreen');
if(sport == "")
{
cfg.innerHTML = "";
return;
}
var tableHTML = "";
tableHTML += "<table class=\"datatable\">";
tableHTML += "<tr><th colspan='2'>Configure Selected Ports</th></tr>";
tableHTML += "<tr class='darkrow'><td align='left'>Adminstate</td><td align='right'><input type=\"radio\" name=\"adminstate1\" value='enabled'>ENABLED <input type=\"radio\" name=\"adminstate1\" value='disabled' checked> DISABLED</td></tr>";
tableHTML += "<tr class='lightrow'><td align='left'>Power Over Ethernet</td><td align='right'><input type=\"radio\" name=\"poe1\" value='enabled'>ENABLED <input type=\"radio\" name=\"poe1\" value='disabled' checked> DISABLED</td></tr>";
tableHTML += "<tr class='darkrow'><td align='left'>Trusted</td><td align='right'><input type=\"radio\" name=\"trusted1\" value='yes'>Yes <input type=\"radio\" name=\"trusted1\" value='no' checked> No</td></tr>";
tableHTML += "<tr class='lightrow'><td align='left'>Port Mode</td><td align='right'><input type=\"radio\" name=\"pmode1\" value='access' onclick=\"portView.getVlanForConfig()\" checked> Access <input type=\"radio\" name=\"pmode1\" value='trunk' onClick=\"portView.getVlanForConfig()\">Trunk</td></tr>";
if(!this.callFromVlanConf)
{
tableHTML += "<tr class='darkrow'><td align='left'>Enter VLAN(S)</td><td align='right'><div id='getvlan1'></div></td></tr>"
tableHTML += "<tr><td colspan='3' align='right'><input type=\"button\" name=\"detailsbtn\" value=\"Commands\" align='left' class=\"button\" onclick=\"portView.getDetails()\">   <input type='button' value=' Cancel ' class='button' name=\"cancelbtn1\" onClick=\"portView.onConfigScreenCancel()\">   <input type='button' value=' Submit ' class='button' name=\"submitbtn1\" onClick='portView.submitConfigurationChanges1()'></td></tr>";
}
tableHTML += "</table>";
cfg.innerHTML= tableHTML;
if(document.getElementsByName('adminstate1')[0].checked)
this.adminstate = "Enabled";
else
this.adminstate = "Disabled";
if(document.getElementsByName('poe1')[0].checked)
this.poe = "Enabled";
else
this.poe = "Disabled";
if(document.getElementsByName('trusted1')[0].checked)
this.trusted = "Yes";
else
this.trusted = "No";
if(document.getElementsByName('pmode1')[0].checked)
{
this.pmode = "access";
this.getVlanForConfig();
}
else
{
this.pmode = "trunk";
this.getVlanForConfig();
}
}
this.getVlanForConfig = function()
{
var execCommand1 = "?show vlan";
var dataNode1 = null;
if (xDocsvln != null)
dataNode1 = WebUtil.getResult (xDocsvln);
if (WebUtil.isError (dataNode1))
{
return;
}
var vlist1 = new Array();
var tableNode = dataNode1.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
var vlan = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
vlist1[n-1] = vlan;
}
var tableHTML = "";
if(document.getElementsByName('pmode1')[0].checked)
{
tableHTML +="<table><tr><td><input type='text' name='vlantext1' size='10'>   <input type=\"button\" name=\"addvlanbtn\" value=\"<--\" class=\"button\" onclick=\"portView.addVlan1()\"> <select name='selectvlans1' onClick = ''>"
for(var k=0;k < vlist1.length;k++)
tableHTML += "<OPTION value= \""+vlist1[k]+"\">"+vlist1[k]+"</OPTION>";
tableHTML +="</select></td></tr></table>";
}
else
{
tableHTML += "<table>";
tableHTML += "<tr><td colspan='2' align='left'><input type=\"radio\" name=\"vlans1\" value='allVlans' onClick='portView.makeEditableVlanFields1()'>Allow All Vlans</td></tr>";
tableHTML += "<tr><td align='left'><input type=\"radio\" name=\"vlans1\" value='allowedVlans' onClick='portView.makeEditableVlanFields1()'>Allowed Vlan list</td><tr>";
tableHTML += "<tr><td colspan='1' align='right'>Allowed Vlans<input type=\"text\" size='10' name='allowVlans1' disabled><input type=\"button\" name=\"addvlanbtn2\" value=\"<--\" class=\"button\" onclick=\"portView.addVlan4()\"> <select name='selectvlans4' onClick = ''>";
for(var k=0;k < vlist.length;k++)
tableHTML += "<OPTION value= \""+vlist[k]+"\">"+vlist[k]+"</OPTION>";
tableHTML +="</select></td></tr>";
tableHTML += "<tr><td colspan='1' align='right'>Disallowed Vlans<input type=\"text\" size='10' name='disallowVlans1' disabled><input type=\"button\" name=\"addvlanbtn3\" value=\"<--\" class=\"button\" onclick=\"portView.addVlan5()\"> <select name='selectvlans5' onClick = ''>";
for(var k=0;k < vlist.length;k++)
tableHTML += "<OPTION value= \""+vlist[k]+"\">"+vlist[k]+"</OPTION>";
tableHTML += "</select></td></tr></table>";
}
var det=document.getElementById('getvlan1');
det.innerHTML =tableHTML;
}
this.makeEditableVlanFields1 = function()
{
if(document.getElementsByName('vlans1')[0].checked)
{
document.getElementsByName('allowVlans1')[0].disabled = true
document.getElementsByName('disallowVlans1')[0].disabled = true;
}
else
{
document.getElementsByName('allowVlans1')[0].disabled = false;
document.getElementsByName('disallowVlans1')[0].disabled = false;
}
}
this.addVlan4 = function()
{
var vlist =document.getElementsByName('selectvlans4')[0];
for (var i=0; i<vlist.options.length; i++) {
if (vlist.options[i].selected) {
var vlan = vlist.options[i].value;
if(document.getElementsByName('allowVlans1')[0].value!="")
{
document.getElementsByName('allowVlans1')[0].value += ","+vlan;
}
else
{
document.getElementsByName('allowVlans1')[0].value = vlan;
}
}
}
}
this.addVlan5 = function()
{
var vlist =document.getElementsByName('selectvlans5')[0];
for (var i=0; i<vlist.options.length; i++) {
if (vlist.options[i].selected) {
var vlan = vlist.options[i].value;
if(document.getElementsByName('disallowVlans1')[0].value!="")
{
document.getElementsByName('disallowVlans1')[0].value += ","+vlan;
}
else
{
document.getElementsByName('disallowVlans1')[0].value = vlan;
}
}
}
}
this.onSelectOptionAdminState = function()
{
var pnum="";
var opt=document.getElementsByName('adminstateoption')[0];
if(this.prevselect.length > 0)
{
for(var cnumlength=0;cnumlength < this.cardnumlist.length;cnumlength++)
{
this.clearAll(this.cardnumlist[cnumlength]);
}
}
for(var cnumlength=0;cnumlength < this.cardnumlist.length;cnumlength++)
{
var cnum = this.cardnumlist[cnumlength];
if(opt.options[1].selected)
{
if(document.getElementsByName('adminstatecheck')[0].checked)
{
var adminstate ="";
var dataNode = null;
if (xDocsps != null)
dataNode = WebUtil.getResult (xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
adminstate = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
if(adminstate == "Enabled")
{
var left = "";
var top = "";
var pos=this.getElementPosition('lc'+cnum);
var eid = "port"+cnum+(n-1);
if(n < 25)
{
if((n-1)%2 == 0)
{
left = pos.left+22+((n-1)/2)*16;
top = pos.top+26;
}
if((n-1)%2 == 1 || (n-1) == 1)
{
left = pos.left+22+(((n-1)-1)/2)*16;
top = pos.top+45;
}
var vm=WebUtil.show('port'+cnum+""+(n-1),true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/cross.jpg'>";
var isThere = true;
var pno = cnum+"/"+n;
pnum=pno;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
if(n == 25 || n == 26)
{
if((n-1) == "24")
left = pos.left+128;
else
left = pos.left+176;
top = pos.top+5;
var vm=WebUtil.show('port'+cnum+""+(n-1),true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/gigcross.jpg'>";
var isThere = true;
var pno = cnum+"/"+n;
pnum=pno;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
}
}
}
}
if(opt.options[2].selected)
{
if(document.getElementsByName('adminstatecheck')[0].checked)
{
var adminstate ="";
var dataNode = null;
if (xDocsps != null)
dataNode = WebUtil.getResult (xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
adminstate = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
if(adminstate == "Disabled")
{
var left = "";
var top = "";
var pos=this.getElementPosition('lc'+cnum);
var eid = "port"+cnum+(n-1);
if(n < 25)
{
if((n-1)%2 == 0)
{
left = pos.left+22+((n-1)/2)*16;
top = pos.top+26;
}
if((n-1)%2 == 1 || (n-1) == 1)
{
left = pos.left+22+(((n-1)-1)/2)*16;
top = pos.top+45;
}
var vm=WebUtil.show('port'+cnum+""+(n-1),true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/cross.jpg'>";
var isThere = true;
var pno = cnum+"/"+n;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
if(n == 25 || n == 26)
{
if((n-1) == "24")
left = pos.left+128;
else
left = pos.left+176;
top = pos.top+5;
var vm=WebUtil.show('port'+cnum+""+(n-1),true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/gigcross.jpg'>";
var isThere = true;
var pno = cnum+"/"+n;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
}
}
}
}
}
if(pnum !="")
this.getPortConfigScreen(pnum);
else
this.getPortConfigScreen("");
}
this.onSelectOptionOperState = function()
{
var pnum="";
var opt=document.getElementsByName('operstateoption')[0];
if(this.prevselect.length > 0)
{
for(var cnumlength=0;cnumlength < this.cardnumlist.length;cnumlength++)
{
this.clearAll(this.cardnumlist[cnumlength]);
}
}
for(var cnumlength=0;cnumlength < this.cardnumlist.length;cnumlength++)
{
var cnum = this.cardnumlist[cnumlength];
if(opt.options[1].selected)
{
if(document.getElementsByName('operstatecheck')[0].checked)
{
var operstate ="";
var dataNode = null;
if (xDocsps != null)
dataNode = WebUtil.getResult (xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
operstate = tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
if(operstate == "Up")
{
var left = "";
var top = "";
var pos=this.getElementPosition('lc'+cnum);
var eid = "port"+cnum+(n-1);
if(n < 25)
{
if((n-1)%2 == 0)
{
left = pos.left+22+((n-1)/2)*16;
top = pos.top+26;
}
if((n-1)%2 == 1 || (n-1) == 1)
{
left = pos.left+22+(((n-1)-1)/2)*16;
top = pos.top+45;
}
var vm=WebUtil.show('port'+cnum+""+(n-1),true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/cross.jpg'>";
var isThere = true;
var pno = cnum+"/"+n;
pnum =pno;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
if(n == 25 || n == 26)
{
if((n-1) == "24")
left = pos.left+128;
else
left = pos.left+176;
top = pos.top+5;
var vm=WebUtil.show('port'+cnum+""+(n-1),true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/gigcross.jpg'>";
var isThere = true;
var pno = cnum+"/"+n;
pnum =pno;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
}
}
}
}
if(opt.options[2].selected)
{
if(document.getElementsByName('operstatecheck')[0].checked)
{
var operstate ="";
var dataNode = null;
if (xDocsps != null)
dataNode = WebUtil.getResult (xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
operstate = tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
if(operstate == "Down")
{
var left = "";
var top = "";
var pos=this.getElementPosition('lc'+cnum);
var eid = "port"+cnum+(n-1);
if(n < 25)
{
if((n-1)%2 == 0)
{
left = pos.left+22+((n-1)/2)*16;
top = pos.top+26;
}
if((n-1)%2 == 1 || (n-1) == 1)
{
left = pos.left+22+(((n-1)-1)/2)*16;
top = pos.top+45;
}
var vm=WebUtil.show('port'+cnum+""+(n-1),true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/cross.jpg'>";
var isThere = true;
var pno = cnum+"/"+n;
pnum =pno;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
if(n == 25 || n == 26)
{
if((n-1) == "24")
left = pos.left+128;
else
left = pos.left+176;
top = pos.top+5;
var vm=WebUtil.show('port'+cnum+""+(n-1),true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/gigcross.jpg'>";
var isThere = true;
var pno = cnum+"/"+n;
pnum=pno;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
}
}
}
}
}
if(pnum !="")
this.getPortConfigScreen(pnum);
else
this.getPortConfigScreen("");
}
this.onSelectOptionPortMode = function()
{
var pnum="";
if(this.prevselect.length > 0)
{
for(var cnumlength=0;cnumlength < this.cardnumlist.length;cnumlength++)
{
this.clearAll(this.cardnumlist[cnumlength]);
}
}
var opt=document.getElementsByName('portmodeoption')[0];
for(var cnumlength=0;cnumlength < this.cardnumlist.length;cnumlength++)
{
var cnum = this.cardnumlist[cnumlength];
this.clearAll(cnum);
if(opt.options[1].selected)
{
if(document.getElementsByName('portmodecheck')[0].checked)
{
var portmode ="";
var dataNode = null;
if (xDocsps != null)
dataNode = WebUtil.getResult (xDocsps);
if (WebUtil.isError (dataNode))
{
alert ("Error getting ports");
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
portmode = tableNode.childNodes[n].childNodes[7].firstChild.nodeValue;
if(portmode == "Access")
{
var left = "";
var top = "";
var pos=this.getElementPosition('lc'+cnum);
var eid = "port"+cnum+(n-1);
if(n < 25)
{
if((n-1)%2 == 0)
{
left = pos.left+22+((n-1)/2)*16;
top = pos.top+26;
}
if((n-1)%2 == 1 || (n-1) == 1)
{
left = pos.left+22+(((n-1)-1)/2)*16;
top = pos.top+45;
}
var vm=WebUtil.show('port'+cnum+""+(n-1),true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/cross.jpg'>";
var isThere = true;
var pno = cnum+"/"+n;
pnum =pno;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
if(n == 25 || n == 26)
{
if((n-1) == "24")
left = pos.left+128;
else
left = pos.left+176;
top = pos.top+5;
var vm=WebUtil.show('port'+cnum+""+(n-1),true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/gigcross.jpg'>";
var isThere = true;
var pno = cnum+"/"+n;
pnum =pno;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
}
}
}
}
if(opt.options[2].selected)
{
if(document.getElementsByName('portmodecheck')[0].checked)
{
var portmode ="";
var dataNode = null;
if (xDocsps != null)
dataNode = WebUtil.getResult (xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
portmode = tableNode.childNodes[n].childNodes[7].firstChild.nodeValue;
if(portmode == "Trunk")
{
var left = "";
var top = "";
var pos=this.getElementPosition('lc2');
var eid = "port"+cnum+(n-1);
if(n < 25)
{
if((n-1)%2 == 0)
{
left = pos.left+22+((n-1)/2)*16;
top = pos.top+26;
}
if((n-1)%2 == 1 || (n-1) == 1)
{
left = pos.left+22+(((n-1)-1)/2)*16;
top = pos.top+45;
}
var vm=WebUtil.show('port'+cnum+""+(n-1),true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/cross.jpg'>";
var isThere = true;
var pno = cnum+"/"+n;
pnum =pno;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
if(n == 25 || n == 26)
{
if((n-1) == "24")
left = pos.left+128;
else
left = pos.left+176;
top = pos.top+5;
var vm=WebUtil.show('port'+cnum+""+(n-1),true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/gigcross.jpg'>";
var isThere = true;
var pno = cnum+"/"+n;
pnum =pno;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
}
}
}
}
}
if(pnum !="")
this.getPortConfigScreen(pnum);
else
this.getPortConfigScreen("");
}
this.onSelectOptionVlanAssociation = function()
{
var pnum ="";
var vlan ="";
var ports ="";
var portlist = new Array();
var dataNode = null;
if(this.prevselect.length > 0)
{
for(var cnumlength=0;cnumlength < this.cardnumlist.length;cnumlength++)
{
this.clearAll(this.cardnumlist[cnumlength]);
}
}
if (xDocsvln != null)
dataNode = WebUtil.getResult (xDocsvln);
if (WebUtil.isError (dataNode))
{
alert ("Error getting ports");
return;
}
var tableNode = dataNode.childNodes[0];
var vlanlist=document.getElementsByName('vlanselection')[0];
for (var i=0; i<vlanlist.options.length; i++) {
if (vlanlist.options[i].selected) {
var svlan = vlanlist.options[i].value;
if(document.getElementsByName('vlanassociationcheck')[0].checked)
{
for (var n = 1; n < tableNode.childNodes.length; n++)
{
vlan = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
if(vlan == svlan)
{
if(tableNode.childNodes[n].childNodes[2].firstChild != null)
ports = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
if(ports != "")
{
for(var x=0;x<this.cardnumlist.length;x++)
{
var cnum = this.cardnumlist[x];
for(var x1=0;x1<26;x1++)
{
var pno=cnum+"/"+x1;
if(ports.search(pno) !=-1)
{
portlist[portlist.length] = pno;
}
}
}
}
}
}
var left = "";
var top = "";
for(var n= 0;n < portlist.length;n++)
{
var pno =portlist[n].substring(2,portlist[n].length);
var cardno = portlist[n].substring(0,1);
var pos=this.getElementPosition('lc'+cardno);
var eid = "port"+cardno+pno;
if(pno < 24)
{
if(pno%2 == 0)
{
left = pos.left+22+(pno/2)*16;
top = pos.top+26;
}
if(pno%2 == 1 || pno == 1)
{
left = pos.left+22+((pno-1)/2)*16;
top = pos.top+45;
}
var vm=WebUtil.show('port'+cardno+""+pno,true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/cross.jpg'>";
var isThere = true;
var pno1 = cardno+"/"+pno;
pnum =pno1;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno1)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno1;
}
}
if(pno == 24 || pno == 25)
{
if(pno == "24")
left = pos.left+128;
else
left = pos.left+176;
top = pos.top+5;
var vm=WebUtil.show('port'+cardno+""+pno,true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/gigcross.jpg'>";
var isThere = true;
var pno1 = cardno+"/"+pno;
pnum=pno1;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno1)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno1;
}
}
}
}
}
}
if(pnum !="")
this.getPortConfigScreen(pnum);
else
this.getPortConfigScreen("");
}
this.submitConfigurationChanges = function ()
{
this.plist = this.prevselect;
var commands = new Array ();
var value = "";
for(var i = 0; i < this.plist.length ;i++)
{
var execCommand = "?show port status "+this.plist[i];
var xDoc1 = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
return;
}
var porttype = dataNode1.childNodes[0].firstChild.nodeValue;
var ptype = ""
if(porttype.search("Fa")!= -1)
ptype = "fastethernet";
else
ptype = "gigabitethernet";
if(document.getElementsByName('adminstate')[0].checked)
this.adminstate = "Enabled";
else
this.adminstate = "Disabled";
if(document.getElementsByName('poe')[0].checked)
this.poe = "Enabled";
else
this.poe = "Disabled";
if(document.getElementsByName('trusted')[0].checked)
this.trusted = "Yes";
else
this.trusted = "No";
var vlans1 = "";
if(document.getElementsByName('pmode')[0].checked)
{
this.pmode = "access";
if(document.getElementsByName('vlantext')[0].value != "")
{
this.vlans = document.getElementsByName('vlantext')[0].value;
this.vlans = this.vlans.split(",");
}
}
else
{
this.pmode = "trunk";
if(document.getElementsByName('vlans')[0].checked)
this.vlans = "all";
else
{
this.vlans = document.getElementsByName('allowVlans')[0].value;
this.vlans = this.vlans.split(",");
vlans1 = document.getElementsByName('disallowVlans')[0].value;
}
}
if(this.adminstate == "Enabled")
commands[commands.length] = "no shutdown" ;
else
commands[commands.length] = "shutdown" ;
if(this.poe == "Enabled")
commands[commands.length] = "poe cisco" ;
else
commands[commands.length] = "no poe" ;
if(this.trusted == "Yes")
commands[commands.length] = "trusted" ;
else
commands[commands.length] = "no trusted" ;
if(this.pmode == "Access")
{
commands[commands.length] = "switchport mode access" ;
if(this.vlans != "")
{
for(var i=0;i<this.vlans.length;i++)
commands[commands.length] = "switchport access vlan "+this.vlans[i];
}
}
else
{
commands[commands.length] = "switchport mode trunk" ;
if(this.vlans != "")
{
if(this.vlans == "all")
commands[commands.length] = "switchport trunk allowed vlan all";
else
{
for(var i=0;i<this.vlans.length;i++)
commands[commands.length] = "switchport trunk allowed vlan "+this.vlans[i];
if(vlans1 != "")
{
vlans1 = vlans1.split(",");
for(var i=0;i<vlans1.length;i++)
commands[commands.length] = "switchport trunk allowed vlan remove "+vlans1[i];
}
}
}
}
this.showcommands = commands;
for (n = 0; n < commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?interface "+ptype+" "+this.plist[n]+" "+
commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error changing configuration :" + WebUtil.isError (dataNode));
return;
}
}
}
}
this.submitConfigurationChanges1 = function ()
{
this.plist = this.prevselect;
var commands = new Array ();
var value = "";
for(var i = 0; i < this.plist.length ;i++)
{
var execCommand = "?show port status "+this.plist[i];
var xDoc1 = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
return;
}
var porttype = dataNode1.childNodes[0].firstChild.nodeValue;
var ptype = ""
if(porttype.search("Fa")!= -1)
ptype = "fastethernet";
else
ptype = "gigabitethernet";
if(document.getElementsByName('adminstate1')[0].checked)
this.adminstate = "Enabled";
else
this.adminstate = "Disabled";
if(document.getElementsByName('poe1')[0].checked)
this.poe = "Enabled";
else
this.poe = "Disabled";
if(document.getElementsByName('trusted1')[0].checked)
this.trusted = "Yes";
else
this.trusted = "No";
var vlans1 = "";
if(document.getElementsByName('pmode1')[0].checked)
{
this.pmode = "access";
if(document.getElementsByName('vlantext1')[0].value != "")
{
this.vlans = document.getElementsByName('vlantext1')[0].value;
this.vlans = this.vlans.split(",");
}
}
else
{
this.pmode = "trunk";
if(document.getElementsByName('vlans1')[0].checked)
this.vlans = "all";
else
{
this.vlans = document.getElementsByName('allowVlans1')[0].value;
this.vlans = this.vlans.split(",");
vlans1 = document.getElementsByName('disallowVlans1')[0].value;
}
}
if(this.adminstate == "Enabled")
commands[commands.length] = "no shutdown" ;
else
commands[commands.length] = "shutdown" ;
if(this.poe == "Enabled")
commands[commands.length] = "poe cisco" ;
else
commands[commands.length] = "no poe" ;
if(this.trusted == "Yes")
commands[commands.length] = "trusted" ;
else
commands[commands.length] = "no trusted" ;
if(this.pmode == "Access")
{
commands[commands.length] = "switchport mode access" ;
if(this.vlans != "")
{
for(var i=0;i<this.vlans.length;i++)
commands[commands.length] = "switchport access vlan "+this.vlans[i];
}
}
else
{
commands[commands.length] = "switchport mode trunk" ;
if(this.vlans != "")
{
if(this.vlans == "all")
commands[commands.length] = "switchport trunk allowed vlan all";
else
{
for(var i=0;i<this.vlans.length;i++)
commands[commands.length] = "switchport trunk allowed vlan "+this.vlans[i];
if(vlans1 != "")
{
vlans1 = vlans1.split(",");
for(var i=0;i<vlans1.length;i++)
commands[commands.length] = "switchport trunk allowed vlan remove "+vlans1[i];
}
}
}
}
this.showcommands = commands;
for (n = 0; n < commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?interface "+ptype+" "+this.plist[n]+" "+
commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error changing configuration :" + WebUtil.isError (dataNode));
return;
}
}
}
}
this.makeEditable = function()
{
if(document.getElementsByName('adminstatecheck')[0].checked)
document.getElementsByName('adminstateoption')[0].disabled = false;
else
document.getElementsByName('adminstateoption')[0].disabled = true;
if(document.getElementsByName('operstatecheck')[0].checked)
document.getElementsByName('operstateoption')[0].disabled = false;
else
document.getElementsByName('operstateoption')[0].disabled = true;
if(document.getElementsByName('portmodecheck')[0].checked)
document.getElementsByName('portmodeoption')[0].disabled = false;
else
document.getElementsByName('portmodeoption')[0].disabled = true;
if(document.getElementsByName('vlanassociationcheck')[0].checked)
{
document.getElementsByName('vlanselection')[0].disabled = false;
var cvlans = document.getElementsByName('vlanselection')[0];
cvlans.options.length = 0;
for(var k=0;k < vlist.length;k++)
cvlans.options[cvlans.options.length] = new Option(vlist[k],vlist[k]);
}
else
document.getElementsByName('vlanselection')[0].disabled = true;
}
this.onPortDetCancel = function()
{
var canc=document.getElementById('portDetails');
canc.innerHTML=" ";
}
this.onConfigScreenCancel = function()
{
var canc1=document.getElementById('cfgscreen');
canc1.innerHTML=" ";
}
this.addVlan = function()
{
var vlist =document.getElementsByName('selectvlans')[0];
for (var i=0; i<vlist.options.length; i++) {
if (vlist.options[i].selected) {
var vlan = vlist.options[i].value;
if(document.getElementsByName('vlantext')[0].value!="")
{
document.getElementsByName('vlantext')[0].value += ","+vlan;
}
else
{
document.getElementsByName('vlantext')[0].value = vlan;
}
}
}
}
this.addVlan1 = function()
{
var vlist =document.getElementsByName('selectvlans1')[0];
for (var i=0; i<vlist.options.length; i++) {
if (vlist.options[i].selected) {
var vlan = vlist.options[i].value;
if(document.getElementsByName('vlantext1')[0].value!="")
{
document.getElementsByName('vlantext1')[0].value += ","+vlan;
}
else
{
document.getElementsByName('vlantext1')[0].value = vlan;
}
}
}
}
this.getDetails = function()
{
var details = "";
for(var i=0;i<this.showcommands.length;i++)
{
details += this.showcommands[i]+"\n";
}
if(details =="")
{
details = "you can view the commands which have been sent after you do submit";
}
var tableHTML = "";
tableHTML += "<table class=\"datatable\">";
tableHTML += "<tr class=\"lightrow\"><td colspan=\"3\">command details: </td></tr>";
tableHTML += "<tr class=\"darkrow\"><td colspan=\"3\"><TEXTAREA name=\"descrText\" rows=4 cols=40 title=\"Displays the list of information you entered\" disabled>";
tableHTML += "</TEXTAREA></td></tr>";
tableHTML += "</table>";
var desc=document.getElementById('detailsdesc');
desc.innerHTML= tableHTML;
if(document.getElementsByName('detailsbtn')[0].value == "Commands")
{
var desc=document.getElementById('detailsdesc');
desc.innerHTML= tableHTML;
document.getElementsByName('descrText')[0].value = details;
document.getElementsByName('detailsbtn')[0].value = "Close";
}
else
{
var desc=document.getElementById('detailsdesc');
desc.innerHTML= "";
document.getElementsByName('detailsbtn')[0].value = "Commands";
}
}
this.removeElement = function(elementnr,array)
{
for (var i=elementnr;i<array.length;i++) {
array[i] = array[i + 1];
}
array.length=array.length-1;
}
this.placeImageUtility = function(plist)
{
var top="";
var left="";
for(var i=0;i<plist.length;i++)
{
var pt = plist[i];
if(pt.search("Fa") != -1)
{
pt = pt.substr(2,pt.length);
}
if(pt.search("Gig")!= -1)
{
pt = pt.substr(3,pt.length);
}
var cardnum = pt.substr(0,1);
var pno = pt.substring(pt.indexOf("/")+1,pt.length);
var pos=this.getElementPosition('lc'+cardnum);
var eid = "port"+cardnum+pno;
if(pno <24)
{
if(pno%2 == 0)
{
left = pos.left+22+(pno/2)*16;
top = pos.top+26;
}
if(pno%2 == 1 || pno == 1)
{
left = pos.left+22+((pno-1)/2)*16;
top = pos.top+45;
}
var vm=WebUtil.show('port'+cardnum+""+pno,true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/cross.jpg'>";
}
if(pno == "24" || pno == "25")
{
if(pno == "24")
left = pos.left+128;
else
left = pos.left+176;
top = pos.top+5;
var vm=WebUtil.show('port'+cardnum+""+pno,true);
vm.style.position='absolute';
vm.style.left=left;
vm.style.top=top;
vm.innerHTML="<img src='/images/gigcross.jpg'>";
}
}
}
}
portView = new portView();
