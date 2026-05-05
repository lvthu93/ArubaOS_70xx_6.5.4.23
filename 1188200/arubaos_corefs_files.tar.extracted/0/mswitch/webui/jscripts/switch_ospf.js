function ospf_config () {
this.showcommands = new Array();
this.commands="";
this.enableospf = false;
this.routerid = "";
this.vlanid = "";
this.oldVlanid= new Array();
this.area = new Array();
this.origarea = new Array();
this.excluded = new Array();
this.origexcluded = new Array();
this.getHeaderHTML = function()
{
var tableHTML="<h2 class='sectiontitle' align='left'>OSPF </h2>";
tableHTML+="<div id='tabscontainer'>";
tableHTML+="<ul id='tablist'>";
tableHTML+="<li><a href='javascript:void(ospf_config.display())' class=active>OSPF</a></li>";
tableHTML+="<li><a href='javascript:void(excluded_address.display())'>Excluded-Address</a></li>";
tableHTML+="</ul>";
return tableHTML;
}
this.getdata=function(errstr)
{
ArciNavList.setActive("IP");
var xDoc =
WebUtil.execXml("/screens/cmnutil/getRunningConfig.xml"+"?8441");
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
alert("ERROR retrieving OSPF config");
return ;
}
this.enableospf = false;
this.area = new Array();
this.excluded = new Array();
this.origarea = new Array();
this.origexcluded = new Array();
var b_ospf_redist_vlan_found = false;
this.dfltinfo="";
for( var index = 0; index < dataNode.childNodes.length; index++ ) {
if( dataNode.childNodes[index].hasChildNodes()) {
var strNode  = dataNode.childNodes[index].firstChild.nodeValue;
if(strNode.match(new RegExp(/^router ospf[\s]*$/))) {
this.enableospf = true;
}
if(strNode.match(new RegExp(/^router ospf subnet exclude (.*) (.*)/))) {
var excl = new Object();
excl.network = RegExp.$1;
excl.subnet = RegExp.$2;
this.excluded.push(excl);
this.origexcluded.push(excl);
}
if(strNode.match(new RegExp(/^router ospf redistribute vlan (.*)/))) {
this.vlanid = RegExp.$1;
this.oldVlanid = this.vlanid.split(',');
b_ospf_redist_vlan_found = true;
}
if (strNode.match(new RegExp(/^router ospf default-information originate always/))){
this.dfltinfo ="checked";
}
}
}
if(!b_ospf_redist_vlan_found)
this.vlanid = "";
var xDoc =
WebUtil.execXml(WebUtil.execCommandContextXml + "?show ip ospf");
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
alert("ERROR retrieving OSPF config");
return ;
}
this.routerid = "";
for( var index = 0; index < dataNode.childNodes.length; index++ ) {
if( dataNode.childNodes[index].hasChildNodes()) {
var strNode  = dataNode.childNodes[index].firstChild.nodeValue;
if(strNode.match(new RegExp(/^Configured Router ID (.*)$/)) ||strNode.match(new RegExp(/^OSPF is currently running with Router ID (.*)$/))) {
this.routerid = RegExp.$1;
}
if(strNode.match(new RegExp(/^Area (.*)$/))) {
var area = (RegExp.$1);
if (WebUtil.validateIP(area).length == 0 || WebUtil.trimString(area).match(/^0.0.0.0$/)){
if(dospf){
this.origarea.push(dospf);
this.area.push(dospf);
}
var dospf = new Object();
dospf.area = WebUtil.trimString(area);
dospf.nssa ="No";dospf.noredist="No";dospf.nolsasummary="No";dospf.nssadfltinfo="No";
dospf.nosummary = false;
dospf.stub = false;
}
}
if(dospf){
var configareastr = strNode;
if(configareastr.match(new RegExp(/Default route cost is (.*)/)))
dospf.dfltcost= RegExp.$1;
dospf.stub =  (configareastr.match(new RegExp(/stub/)))?true:dospf.stub;
dospf.nosummary = (configareastr.match(new RegExp(/totally stub/)))?true:dospf.nosummary;
dospf.dfltcost =(dospf.dfltcost == undefined)?"":dospf.dfltcost;
dospf.nssa = (configareastr.match(new RegExp(/^[\s]Area is nssa area$/)))?"Yes":dospf.nssa;
dospf.noredist=(configareastr.match(new RegExp(/No redistribution/)))?"Yes":dospf.noredist;
dospf.nolsasummary=(configareastr.match(new RegExp(/no summary LSA/)))?"Yes":dospf.nolsasummary;
dospf.nssadfltinfo=(configareastr.match(new RegExp(/Generates NSSA default route/)))?"Yes":dospf.nssadfltinfo;
}
}
if(index == dataNode.childNodes.length - 1){
if(dospf){
this.origarea.push(dospf);
this.area.push(dospf);
}
}
}
if(this.routerid == "") {
var switchip = WebUtil.getSwitchIpNetmask();
if(switchip != null)
this.routerid = switchip.ipaddr;
}
this.display1(errstr);
}
this.display1 = function(errstr)
{
var tableHTML = "";
tableHTML+="<h2 class='sectiontitle'><em>Network > IP > </em> OSPF</h2>";
tableHTML +=ConfigSwitchHeader.getIpHeaderHTML("ospf");
tableHTML+="<div id='tabcontentscontainer'> ";
tableHTML+="<div class='genericcontainer'> ";
tableHTML += "<table class='datatable'><tr><td colspan='3'></td></tr>";
var ch = "";
if(this.enableospf) {
ch = "checked";
}
tableHTML +="<r align='left'><td class='labelcell'><b>Enable OSPF</b></td> <td> " +
"<input type=\"checkbox\" class='radiocheckbox' id='enableospf' " + ch+"> </td></tr><tr>";
tableHTML +="<tr align='left'><td class='labelcell'><b>Configured Router ID</b></td> <td> <input type=text id=\"routerid\" value='" + this.routerid + "'></td></tr>";
tableHTML +="<tr align='left'><td class='labelcell'><b>Redistribute VLAN ID</b></td> <td> <input type=text id='vlanid' value='" + this.vlanid + "'></td></tr>";
tableHTML +="<tr align='left'><td class='labelcell'><b>Default Information</b></td> <td> <input type=\"checkbox\" class='radiocheckbox' id=\"dfltinfoid\" " + this.dfltinfo + "></td></tr>";
tableHTML += "<tr><table class='datatable zebrastrip'><tr  class='datatableplaintr'>";
tableHTML += "<td colspan='9'><div class='containerheader' align='left'><h3>Area</h3></div></td></tr></table></td></tr>";
tableHTML += "<tr><td><div class='containerheader tablecontainer'><table class='datatable zebrastrip'><tr  class='datatableplaintr'><th>Network</th><th>Stub</th><th>No-summary</th><th>Default Cost</th><th>NSSA</th><th>Default Information to NSSA Area</th><th>No Redistribution to NSSA Area</th><th>No LSA Summary</th><th>Action</th></tr>";
for(var i=0;i<this.area.length;i++) {
tableHTML += "<tr align='left'><td>" + this.area[i].area + "</td><td>"+ ((this.area[i].stub==true)?"Yes":"No") + "</td><td>" + ((this.area[i].nosummary==true)?"Yes":"No") + "</td><td>"+this.area[i].dfltcost+"</td><td>"+this.area[i].nssa+"</td><td>"+this.area[i].nssadfltinfo+"</td><td>"+this.area[i].noredist+"</td><td>"+this.area[i].nolsasummary+"</td><td>"+
"<INPUT class=button onclick=\"ospf_config.onDeleteArea("+i+")\" type=button value=\" Delete \"></td></tr>";
}
tableHTML += "<tr class='datatableplaintr' align='left'><td colspan='9'><input type='button' value=' Add ' class='button' onClick ='ospf_config.onAddArea()' ></td></tr></table></div></td></tr>";
tableHTML += "<tr><td><table class='datatable zebrastrip'><tr class='datatableplaintr'>";
tableHTML += "<td colspan='3'><div class='containerheader' align='left'><h3>Excluded subnet</h3></div></td></tr></table></td></tr>";
tableHTML += "<tr><td><div class=' containerheader tablecontainer' style = 'overflow-x:auto;'><table class='datatable zebrastrip'><th>Network</th><th>Subnet</th><th>Action</th></tr>";
for(var i=0;i<this.excluded.length;i++) {
tableHTML += "<tr align='left'><td>" + this.excluded[i].network + "</td><td>" + this.excluded[i].subnet + "</td><td>" +
"<INPUT class=button onclick=\"ospf_config.onDeleteSubnet("+i+")\" type=button value=\" Delete \"></td></tr>";
}
tableHTML += "<tr class='datatableplaintr' align='left'><td colspan='3'><input type='button' value=' Add ' class='button' onClick ='ospf_config.onAddSubnet()'> </td> </tr>";
tableHTML += "</table></div></td></tr>";
tableHTML +=WebUtil.showApplyCommandBar("&nbsp","ospf_config.toggleCommands(this)","ospf_config.onSubmit()");
tableHTML+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
if(errstr!=null)
{
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.onAddSubnet = function()
{
var tableHTML = "";
tableHTML+="<h2 class='sectiontitle'><em>Network > IP > OSPF > </em> Add excluded subnet</h2> <div align='right'> <input type='button' value='&laquo; Back ' class='button' onClick='ospf_config.display1()'> </div>";
tableHTML += "<table width=100%><tr><td>";
tableHTML +="<div class='genericcontainer'> ";
tableHTML += "<table class='datatable'>";
tableHTML += "<tr align='left'><td class='labelcell'>Network</td><td colspan='3'><input type=\"text\" size='20' id='network'></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Subnet</td><td colspan='3'><input type=\"text\" size='20' id='subnet'></td></tr>";
tableHTML += "</table></tr></td><p> </p><tr><td align=right colspan='4'><input type='button' value=' Done ' class='button' onClick='ospf_config.onAddSubnetClick()'> <input type='button' value=' Cancel ' class='button' onClick=\"ospf_config.display1()\"></td></tr></table>";
tableHTML += "</div>";
tableHTML +="<div id='commandsdesc'> </div>";
tableHTML +="<div id='result'> </div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
}
this.onDeleteArea = function(index)
{
this.area.splice(index, 1);
this.display1();
}
this.onDeleteSubnet = function(index)
{
this.excluded.splice(index, 1);
this.display1();
}
this.SetSummary = function(){
var stub = document.getElementById('stub');
var nssa = document.getElementById('nssa');
var nosummary = document.getElementById('nosummary');
if (!stub.checked){
nosummary.checked = false;
nosummary.disabled = true;
nssa.disabled ="";
}else{
nosummary.disabled = "";
nssa.checked = false;
nssa.disabled = true;
this.SetNssa();
}
}
this.SetNssa = function(){
var nssa = document.getElementById('nssa');
var nosummary = document.getElementById('nolsasummary');
var noredist = document.getElementById('noredist');
var nssadfltinfo = document.getElementById('nodfltinfonssa');
var stub = document.getElementById('stub');
if (!nssa.checked){
nosummary.checked = false;
nosummary.disabled = true;
noredist.checked = false;
noredist.disabled = true;
nssadfltinfo.checked = false;
nssadfltinfo.disabled = true;
stub.disabled = "";
}else{
stub.checked = false;
stub.disabled = true;
noredist.disabled = "";
nssadfltinfo.disabled ="";nosummary.disabled="";
this.SetSummary();
}
}
this.onAddArea = function()
{
var tableHTML = "";
tableHTML+="<h2 class='sectiontitle'><em>Network > IP > OSPF > </em> Add Area</h2> <div align='right'> <input type='button' value='&laquo; Back ' class='button' onClick='ospf_config.display1()'> </div>";
tableHTML += "<table width=100%><tr><td>";
tableHTML +="<div class='genericcontainer'> ";
tableHTML += "<table class='datatable'>";
tableHTML += "<tr align='left'><td class='labelcell'>Area Network (eg. 192.168.1.1)</td><td colspan='3'><input type=\"text\" size='20' id='area'></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Default Cost</td><td colspan='3'><input id='dfltcost' type='text'></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Stub</td><td colspan='3'><input id='stub' type='checkbox' onclick ='ospf_config.SetSummary()'></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>No-summary</td><td colspan='3'><input id='nosummary' type='checkbox'  disabled></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>NSSA</td><td colspan='3'><input id='nssa' type='checkbox' onclick ='ospf_config.SetNssa()'></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Default Information</td><td colspan='3'><input id='nodfltinfonssa' type='checkbox' disabled></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>No Redistribution</td><td colspan='3'><input id='noredist' type='checkbox' disabled></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>No LSA summary</td><td colspan='3'><input id='nolsasummary' type='checkbox' disabled></td></tr>";
tableHTML += "</table></tr></td><p> </p><tr>";
tableHTML += "<td align=right colspan='4'><input type='button' value=' Done ' class='button' onClick='ospf_config.onAddAreaClick()'> <input type='button' value=' Cancel ' class='button' onClick=\"ospf_config.display1()\"></td></tr>"
tableHTML += "</table>";
tableHTML += "</div>";
tableHTML +="<div id='commandsdesc'> </div>";
tableHTML +="<div id='result'> </div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
}
this.toggleField = function( mode, type, index ) {
var labelDnsServer  = 'dnsserver';
var labelWinsServer = 'winsserver';
var generalChkbox   = "";
var generalTxtbox   = "";
if( mode == 'add' ) {
labelDnsServer+= '1'; labelWinsServer+='1';
}
if( type == 'dns' ) {
generalChkbox = document.getElementsByName('dnsChkbox')[0];
generalTxtbox = document.getElementsByName(labelDnsServer)[0];
} else if( type == 'wins' ) {
generalChkbox = document.getElementsByName('winsChkbox')[0];
generalTxtbox = document.getElementsByName(labelWinsServer)[0];
}
if( generalChkbox.checked ) {
if( generalTxtbox.value.length == 0 )
WebUtil.disableTextField( generalTxtbox );
else
generalTxtbox.disabled = true;
} else {
if( mode == 'edit' && type == 'dns' && index != null ) {
if( this.olddhcp[index].dnschkbox )
generalTxtbox.value = "";
}
WebUtil.enableTextField( generalTxtbox );
}
}
this.onAddAreaClick = function()
{
var areain = document.getElementById("area");
var nosummary = document.getElementById("nosummary");
var stub = document.getElementById("stub");
var dfltcost = document.getElementById("dfltcost").value;
var nssa = document.getElementById('nssa').checked;
var nolsasummary = document.getElementById('nolsasummary').checked;
var noredist = document.getElementById('noredist').checked;
var nssadfltinfo = document.getElementById('nodfltinfonssa').checked;
var flag=WebUtil.validateIP(areain.value);
if((flag.length>0 && !WebUtil.trimString(areain.value).match(/^0.0.0.0$/)) || WebUtil.trimString(areain.value).match(/^127.0.0.0$/)) {
this.getResult("Invalid value for network", "red");
return;
}
if(dfltcost.length > 0 && (!dfltcost.match(/^[0-9]+$/) || dfltcost <0 || dfltcost > 16777215)){
this.getResult("Enter valid Default Cost between 0 to 16777215", "red");
return;
}
var dospf = new Object();
dospf.area = WebUtil.trimString(areain.value);
dospf.nosummary = nosummary.checked;
dospf.dfltcost = dfltcost;
dospf.stub = stub.checked;
dospf.nolsasummary=(nolsasummary)?"Yes":"No";
dospf.noredist =(noredist)?"Yes":"No";
dospf.nssa =(nssa)?"Yes":"No";
dospf.nssadfltinfo = (nssadfltinfo)?"Yes":"No";
this.area.push(dospf);
ospf_config.display1();
}
this.onAddSubnetClick = function()
{
var network = document.getElementById("network");
var subnet = document.getElementById("subnet");
var flag=WebUtil.validateIP(network.value);
if(flag.length>0) {
this.getResult("Invalid value for network", "red");
return;
}
flag = WebUtil.validateMask(subnet.value);
if(flag.length>0) {
this.getResult("Invalid value for subnet", "red");
return;
}
var excl = new Object();
excl.network = WebUtil.trimString(network.value);
excl.subnet = WebUtil.trimString(subnet.value);
this.excluded.push(excl);
ospf_config.display1();
}
this.onAddCancel = function()
{
var edit=document.getElementById('add');
edit.innerHTML= " ";
}
this.cancel=function()
{
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML="";
}
this.command=function()
{
var tempcmd="";
this.commands=new Array();
var enableospfinp = document.getElementById('enableospf');
if(enableospfinp.checked != this.enableospf) {
if(enableospfinp.checked)
this.commands.push("router ospf");
else
this.commands.push("no router ospf");
}
var routeridinp = document.getElementById('routerid');
var vlanid = document.getElementById('vlanid').value;
var dfltinfoid = document.getElementById('dfltinfoid').checked;
this.commands[this.commands.length] = (dfltinfoid)?"router ospf default-information originate always":"no router ospf default-information originate";
if(/^([0-9]*[\,\-][0-9]*)*$/.test(vlanid) == false && /^[0-9]*$/.test(vlanid)==false){
this.getResult("Invalid value for VLAN ID", "red");
return "error";
}else if(vlanid != this.vlanid){
var newvlanid = vlanid.split(',');
if(WebUtil.trimString(vlanid) == "")
this.commands.push("no router ospf redistribute vlan");
else{
for(var i =0; i < this.oldVlanid.length; i++){
var found  = false;
for(var j=0; j<newvlanid.length ; j++){
if(this.oldVlanid[i] == newvlanid[j])				{
found = true;
break;
}
}
if(!found)
this.commands.push("router ospf redistribute vlan remove " + this.oldVlanid[i] );
}
for(var i =0; i < newvlanid.length ; i++){
var found  = false
for(var j=0; j<this.oldVlanid.length ; j++){
if(this.oldVlanid[j] == newvlanid[i]){
found = true;
break;
}
}
if(!found)
this.commands.push("router ospf redistribute vlan add " + newvlanid[i]);
}
}
}
if(routeridinp.value != this.routerid) {
var flag=WebUtil.validateIP(routeridinp.value);
if(flag.length>0 && routeridinp.value.length >0) {
this.getResult("Invalid value for routerid", "red");
return "error";
}
if(routeridinp.value.length >0)
this.commands.push("router ospf router-id " + routeridinp.value);
else
this.commands.push("no router ospf router-id ");
}
for(var i=0;i<this.origarea.length;i++) {
var found = false;
for(var j=0;j<this.area.length;j++) {
if(this.origarea[i].area == this.area[j].area && this.origarea[i].nosummary == this.area[j].nosummary && this.origarea[i].stub == this.area[j].stub) {
found = true;
break;
}
}
if(!found) {
this.commands.push("no router ospf area " + this.origarea[i].area);
}
}
for(var i=0;i<this.area.length;i++) {
var found = false;
for(var j=0;j<this.origarea.length;j++) {
if(this.area[i].area == this.origarea[j].area && this.origarea[j].nosummary == this.area[i].nosummary && this.origarea[j].stub == this.area[i].stub
&& this.area[i].dfltcost ==  this.origarea[j].dfltcost && this.area[i].nssa ==  this.origarea[j].nssa &&
this.area[i].noredist ==  this.origarea[j].noredist && this.area[i].nolsasummary ==  this.origarea[j].nolsasummary) {
found = true;
break;
}
}
if(!found) {
this.commands.push("router ospf area " + this.area[i].area + " "+((this.area[i].stub==true)?"stub":"") +" "+
((this.area[i].nosummary==true)?"no-summary":""));
if(this.area[i].nssa=="Yes"){
tempcmd = "router ospf area " + this.area[i].area + " nssa ";
tempcmd += ((this.area[i].nssadfltinfo=="Yes")?"default-information-originate":"")+" ";
tempcmd += ((this.area[i].noredist=="Yes")?"no-redistribution":"")+" ";
tempcmd += ((this.area[i].nolsasummary=="Yes")?"no-summary":"");
this.commands.push(tempcmd);
}
if (this.area[i].dfltcost.length > 0)
this.commands.push("router ospf area "+this.area[i].area+" default-cost "+this.area[i].dfltcost );
}
}
for(var i=0;i<this.origexcluded.length;i++) {
var found = false;
for(var j=0;j<this.excluded.length;j++) {
if(this.origexcluded[i].network == this.excluded[j].network &&
this.origexcluded[i].subnet == this.excluded[j].subnet) {
found = true;
break;
}
}
if(!found) {
this.commands.push("no router ospf subnet exclude " + this.origexcluded[i].network + " " + this.origexcluded[i].subnet);
}
}
for(var i=0;i<this.excluded.length;i++) {
var found = false;
for(var j=0;j<this.origexcluded.length;j++) {
if(this.excluded[i].network == this.origexcluded[j].network &&
this.excluded[i].subnet == this.origexcluded[j].subnet) {
found = true;
break;
}
}
if(!found) {
this.commands.push("router ospf subnet exclude " + this.excluded[i].network + " " + this.excluded[i].subnet);
}
}
return;
}
this.toggleCommands=function(srcElt)
{
elt = document.getElementById('commands');
if (elt.style.display == 'block')
{
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else
{
this.clearResult();
var result = this.command();
if(result != null)
return;
var fillcommand="";
if( this.commands.length > 0 ) {
for(var i=0;i<this.commands.length;i++)
{
fillcommand+=this.commands[i]+"<br>";
}
} else {
fillcommand = WebUtil.noChangeMsg;
}
var vm=document.getElementById ('commands');
vm.innerHTML=fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
}
}
this.onSubmit = function()
{
this.clearResult();
var result = this.command();
if(result != null)
return;
var res='';
if(this.commands==null) return;
if(this.commands.length==0) {
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for (var n = 0; n < this.commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?"+this.commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ this.commands[n] + " >> " +  WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
this.getdata(res);
}
this.clearResult = function()
{
var result = document.getElementById('result');
result.innerHTML = "";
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
}
ospf_config = new ospf_config();
