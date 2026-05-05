function Reference (name, cmd, panel) {
this.name = name;
this.panel = panel;
this.command = cmd;
this.cmdArray=new Array();
this.ctrlArray=new Array();
this.ppanel = null;
this.readonly = false;
this.lastRef = null;
this.cancel = function () {
this.cancelpopup();
if (this.ppanel)
for (var i=0; i<this.ppanel.length; i++)
WebUtil.show(this.ppanel[i], true);
}
this.cancelpopup = function () {
var popup=this.panel;
var vm = WebUtil.show(popup, false);
vm.innerHTML ="";
if (popup=="spanel4") {
var avm = document.getElementById("applystatusarea");
if (avm) avm.style.display="";
}
}
this.show = function (roleName) {
if (this.ppanel)
for (var i=0; i<this.ppanel.length; i++)
WebUtil.show(this.ppanel[i], false);
this.showpopup(roleName);
}
this.showpopup = function (roleName) {
var vm = WebUtil.show(this.panel, true);
var wframe ="";
wframe += "<table class=datatable cellspacing=0 cellpadding=0 border=0 width=100%>";
wframe += "<tr><td>";
wframe += this.getReference(roleName);
if (!this.readonly) {
var avm = document.getElementById("applystatusarea");
if (avm) avm.style.display="none";
wframe += "</td></tr>";
wframe += "<tr><td>";
wframe += WebUtil.showApplyCancelCommandBar("", this.name+".toggleRefCommands(this)", this.name+".executeRefCommands()", this.name+".cancel()", WebUtil.isMaster());
} else if (this.panel=="spanel4") {
wframe += "</td></tr>";
wframe += "<tr><td>";
wframe += "<div><div align='right'><input type='button' onclick='"+this.name+".cancel()' "+WebUtil.isMaster()+" class='button' value='Cancel' /></div></div>";
}
wframe += "</td></tr></table>";
vm.innerHTML = wframe;
this.lastRef = roleName;
}
this.getReference = function (roleName) {
var refRegExp=new RegExp("^(.*) \"(.*)\" (.*)");
var ruleRegExp=new RegExp("(.*) set-value (.*)");
var command = this.command;
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command + " '"+ WebUtil.decodeUiValue(roleName) + "'");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting reference:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
var localdict = new Array();
var content = "<table class='zebrastrip' cellspacing=0 cellpadding=0 border=0 width=100%><tbody>";
this.cmdArray.length=0;
this.ctrlArray.length=0;
for (var i=0; i<dataNode.childNodes.length; i++) {
var nodeValue=dataNode.childNodes[i].firstChild.nodeValue;
if (i==0) {
content += "<tr class='datatableplaintr'><td colspan=4><b>"+nodeValue+"</b></td></tr>";
content += "<th>Profile Type</th><th>Instances</th><th colspan=2>Parameter</th>";
}
else {
if (nodeValue != null) {
var row=WebUtil.decodeUiValue(nodeValue).match(refRegExp);
if (row!=null) {
var profname="";
if (localdict[row[1]]==null) {
for (var key in builders) {
if (builders[key].cmd==row[1]) {
localdict[row[1]] = builders[key];
break;
}
}
}
var profbuilder = localdict[row[1]];
var parm = null;
if (row[1]=="aaa server-group" || row[1]=="aaa derivation-rules user") {
for (var j=i+1; j<dataNode.childNodes.length; j++) {
var ruleValue=dataNode.childNodes[j].firstChild.nodeValue;
var row2 = ruleValue.match(ruleRegExp);
if (row2==null)
break;
row[3]=row2[1];
if (row[1]=="aaa derivation-rules user")
profname="User Rule";
else
profname=profbuilder.display;
content += "<tr><td>"+profname+"</td><td>"+JsspCore.sgmlEntityEncode(row[2])+"</td><td class=labelcell>"+row[3]+"</td><td>";
if (this.readonly)
content+=roleName;
else {
var id=row[1]+row[2]+row[3];
var roleObj = new RoleSelection(id);
content += roleObj.show(roleName);
parm=new Object();
parm.val=roleName;
parm.oval=roleName;
parm.ctype="profile";
parm.subcmd=row[3]+" set-value";
parm.name=id;
}
content+="</td></tr>";
this.cmdArray.push(row[1]+" \""+row[2]+"\" ");
this.ctrlArray.push(parm);
}
i=j-1;
} else {
for (var key1 in profbuilder.params[""]) {
if (profbuilder.params[""][key1].subcmd == JsspCore.trim(row[3])) {
parm = profbuilder.params[""][key1].clone(row[1]+row[2]+row[3]);
parm.val=roleName;
parm.oval=roleName;
break;
}
}
profname = profbuilder.display;
content += "<tr><td>"+profname+"</td><td>"+JsspCore.sgmlEntityEncode(row[2])+"</td><td class=labelcell>"+parm.label+"</td><td>"+parm.show("", this.readonly)+"</td></tr>";
this.cmdArray.push(row[1]+" \""+row[2]+"\" ");
this.ctrlArray.push(parm);
}
}
}
}
}
if (this.ctrlArray.length==0)
content += "<tr><td colspan=4>None found</td></tr>";
content += "</tbody></table>";
return content;
}
this.executeRefCommands = function() {
var res = "";
var failmsg="";
for (var i=0; i<this.cmdArray.length; i++) {
var cmd = "";
if (this.ctrlArray[i].ctype=="profile") {
var vm = document.getElementsByName(this.ctrlArray[i].name.replace(/&#32;/g," ").replace(/&quot;/g,"\""))[0];
if (vm.value != this.ctrlArray[i].oval){
var cmdStr =this.ctrlArray[i].subcmd.replace(/&#32;/g," ").replace(/&quot;/g,"\"");
if (vm.value == "--NONE--" || vm.value == "" ) {
cmd += "no "+ cmdStr + " ";
if(cmdStr !== "radius-accounting" && cmdStr !== "dot1x-server-group"){
cmd += this.ctrlArray[i].oval;
}
}else{
cmd= cmdStr + " "+ vm.value;
}
}
} else
cmd= this.ctrlArray[i].buildCommands(null, false, true);
if (cmd) {
var command = this.cmdArray[i]+cmd;
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?"+ command );
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
failmsg+="<font color='red'>Error processing command '"+htmltext(WebUtil.decodeUiValue(command))+"':"+ WebUtil.isError (dataNode)+"</font><br>";
break;
}
}
}
if (failmsg.length>0) {
res = failmsg;
} else {
if (this.lastRef)
this.showpopup(this.lastRef);
res = "<font color='blue'>Configuration Updated Successfully</font><br>";
}
vm=WebUtil.show('result',true);
vm.innerHTML=res;
}
this.toggleRefCommands = function(srcElt) {
elt=document.getElementById('commands');
if(elt.style.display=='block')
{
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else
{
elt.innerHTML="";
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var buf = "";
buf += "<table>"
buf += "<tr><td>";
var sbuf="";
for (var i=0; i<this.cmdArray.length; i++) {
if (this.ctrlArray[i].ctype=="profile") {
var vm = document.getElementsByName(this.ctrlArray[i].name.replace(/&#32;/g," ").replace(/&quot;/g,"\""))[0];
if (vm.value != this.ctrlArray[i].oval) {
var cmd ="";
var cmdStr =this.ctrlArray[i].subcmd.replace(/&#32;/g," ").replace(/&quot;/g,"\"");
if (vm.value == "--NONE--" || vm.value == "" ){
cmd += "no "+ cmdStr + " ";
if(cmdStr !== "radius-accounting" && cmdStr !== "dot1x-server-group"){
cmd += this.ctrlArray[i].oval;
}
} else {
cmd += cmdStr + " \""+ vm.value+"\"";
}
if (cmd)
sbuf += this.cmdArray[i]+ cmd + "<br>";
}
} else {
var cmd= this.ctrlArray[i].buildCommands(null, true, true);
if (cmd)
sbuf += this.cmdArray[i]+ cmd + "<br>";
}
}
if (sbuf.length==0)
sbuf = WebUtil.noChangeMsg;
buf += sbuf;
buf += "</td></tr>";
buf += "</table>";
elt.innerHTML = buf;
var vm=WebUtil.show('result',true);
vm.innerHTML="&nbsp;";
}
}
}
function ProfileReference (name, cmd, panel) {
this.name = name;
this.panel = panel;
this.command = cmd;
this.cmdArray=new Array();
this.ctrlArray=new Array();
this.ppanel = null;
this.readonly = false;
this.lastRef = null;
this.getReference = function (roleName) {
var refRegExp=new RegExp("^(.*) \"(.*)\" (.*)");
var command = this.command;
var _encoded_roleName = encodeText(escquote(decodeText(roleName)));
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command + " "+ _encoded_roleName);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting reference:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
var localdict = new Array();
var content = "<table border=1 cellspacing=0 cellpadding=0 width=100% ><tr><td>";
content += "<table class='zebrastrip' cellspacing=0 cellpadding=0 border=0 width=100%><tbody>";
this.cmdArray.length=0;
this.ctrlArray.length=0;
var titleNode=dataNode.childNodes[0];
var nodeValue="";
for (var i=0; i<titleNode.attributes.length; i++) {
if (titleNode.attributes[i].nodeName=="tn") {
nodeValue=titleNode.attributes[i].nodeValue;
break;
}
}
content += "<tr class='datatableplaintr'><td colspan=4><b>"+WebUtil.decodeUiValue(nodeValue, false)+"</b></td></tr>";
content += "<th>Profile Type</th><th>Instances</th><th colspan=2>Parameter</th>";
for (var i=0; i<dataNode.childNodes[0].childNodes.length; i++) {
if (i>0) {
nodeValue=WebUtil.decodeUiValue(dataNode.childNodes[0].childNodes[i].childNodes[0].firstChild.nodeValue);
if (nodeValue != null) {
var row;
if (nodeValue.match("voice sip"))
row=["voice sip dialplan-profile", "voice sip", "", "dialplan-profile"];
else
row=nodeValue.match(refRegExp);
if (row!=null) {
var profname="";
if (localdict[row[1]]==null) {
for (var key in builders) {
if (builders[key].cmd==row[1]) {
localdict[row[1]] = builders[key];
break;
}
}
}
var profbuilder = localdict[row[1]];
if(nodeValue.match('tacacs-accounting')){
var profbuilder = {
cmd: 'aaa tacacs-accounting server-group',
display: 'TACACS Accounting Server',
name : 'tacacs-accounting'
}
}
if(nodeValue.match('aaa server-group')){
var profbuilder = {
cmd: 'aaa authentication-server',
display: 'Server Group',
name : 'aaa server-group'
}
}
if (row[1].match("voice sip"))
this.cmdArray.push(row[1] + " ");
else
this.cmdArray.push(row[1]+" \""+row[2]+"\" ");
var parm = null;
if (row[1]=="user-role") {
profname = "User Role";
var id=row[1]+row[2]+row[3];
parm=new Object();
parm.val=roleName;
parm.oval=roleName;
parm.ctype="profile";
parm.subcmd=row[3];
parm.label=row[3];
parm.name=id;
parm.opts=new Array();
parm.opts["optional"]=true;
if (row[3] == "via") {
parm.selections=new Array("via_connection");
} else if(row[3] == 'l2sso' || row[3] == 'sso' ) {
parm.selections=new Array("sso_prof");
} else {
parm.selections=new Array("cp_auth");
}
} else if (row[1] == "aaa authentication via connection-profile" ||
row[1] == "aaa authentication via web-auth") {
profname = profbuilder.display;
var id=row[1]+row[2]+row[3];
parm=new Object();
parm.val=roleName;
parm.oval=roleName;
parm.ctype="profile";
parm.subcmd="";
parm.label="";
parm.name=id;
parm.opts=new Array();
parm.opts["optional"]=true;
parm.selections=new Array("via_connection");
this.readonly = true;
} else if (row[1] == "tacacs-accounting") {
profname = profbuilder.display;
var id=row[1]+row[2]+row[3];
parm=new Object();
parm.val=roleName;
parm.oval=roleName;
parm.ctype="profile";
parm.subcmd="";
parm.label=row[3];
parm.name=id;
parm.opts=new Array();
this.readonly = true;
} else if (row[1] == "aaa server-group") {
profname = profbuilder.display;
var id=row[1]+row[2]+row[3];
parm=new Object();
parm.val=roleName;
parm.oval=roleName;
parm.ctype="profile";
parm.subcmd="";
parm.label=row[3];
parm.name=id;
parm.opts=new Array();
this.readonly = true;
}
else {
profname = profbuilder.display;
for (var key1 in profbuilder.params) {
for (var key2 in profbuilder.params[key1]) {
if (profbuilder.params[key1][key2].subcmd == JsspCore.trim(row[3]) || row[3] == "server_group" || JsspCore.trim(row[3]) == "mesh-cluster-profile" || profbuilder.params[key1][key2].subcmd.indexOf("bw-alloc virtual-ap")!= -1) {
var r = WmsHelper.doCliII("show " + WebUtil.decodeUiValue(this.cmdArray[i - 1]));
var data = null;
if (r.status == "ok") {
if (row[3] == "server_group") {
var mr = WmsHelper.parseCliTable(r.result);
for(var n=0;n<mr[0].rows.length; n++)
{
var val = JsspCore.trim(mr[0].rows[n][0]);
if (val==roleName) {
parm=new Object();
parm.val=roleName;
parm.oval=roleName;
parm.ctype="profile";
parm.subcmd="";
parm.label="Auth Servers "+JsspCore.trim(mr[0].rows[n][1]);
parm.name=id;
parm.opts=new Array();
parm.opts["optional"]=true;
this.readonly = true;
}
}
} else {
data = WmsHelper.parseCliData(r.result);
}
} else {
alert(r.result);
}
if (row[3] != "server_group") {
parm = profbuilder.params[key1][key2].clone(row[1] + row[2] + row[3]);
if(row[3].indexOf("bw-alloc virtual-ap")!= -1)
data = null;
else
parm.val = data ? data[key2] : roleName;
parm.oval = roleName;
}
break;
}
}
}
}
this.ctrlArray.push(parm);
content += "<tr><td>"+profname+"</td><td>"+JsspCore.sgmlEntityEncode(row[2])+"</td><td class=labelcell>"+parm.label+"</td><td>";
if (parm.ctype=="profile") {
if (!this.readonly) {
builder=builders[parm.selections[0]];
builder.cmd;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + encodeText("show profile-list "+builder.cmd));
var dataNode2 = null;
if (myDoc != null)
dataNode2 = WebUtil.getResult(myDoc);
if (dataNode2==null || WebUtil.isError(dataNode2))
{
alert("Error in getting '" + cmd + "' data: " + WebUtil.isError(dataNode2));
return ;
}
var tableNode = dataNode2.childNodes[0];
content += "<select name='"+parm.name+"'>";
if (parm.opts && parm.opts["optional"])
content+="<option val='' >--NONE--</option>";
for (var k=1; k<tableNode.childNodes.length; k++) {
var val=tableNode.childNodes[k].childNodes[0].firstChild.nodeValue;
if (val==parm.oval)
content+="<option selected ";
else
content+="<option ";
content+=" value="+val+">"+val+"</option>";
}
content += "</select>";
} else {
content += parm.oval;
}
} else{
if(row[3].indexOf("bw-alloc virtual-ap")!= -1)
content +=parm.show(null,true);
else
content +=parm.show();
}
content +="</td></tr>";
}
}
}
}
if (this.ctrlArray.length==0)
content += "<tr><td colspan=4>None found</td></tr>";
content += "</tbody></table></td></tr></table>";
return content;
}
}
ProfileReference.prototype = new Reference;
allProfileReference = new ProfileReference("allProfileReference", "", "spanel4");
allProfileReference.ppanel=new Array("spanel1", "spanel2");
profileReference = new ProfileReference("profileReference", "", "spanel5");
profileReference.readonly = true;
profileReference.ppanel=new Array();
