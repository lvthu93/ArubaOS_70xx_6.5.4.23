var _initfirst= false;
function group_dhcp(){
this.htmlStr = null;
this.getData = function(){
this.apgrps=SetupWizard.getRowData(SetupWizard.currentGroupIndex, "apgroups");
this.rapdhcp = SetupWizard.getDataNode("rap_dhcp", this.apgrps);
this.dataArr = new Array();
this.dataArr['dhcpen'] = SetupWizard.getDataValue("enable_dhcp", this.rapdhcp)
this.dataArr['dhcpstart'] = SetupWizard.getDataValue("dhcp_pool_start", this.rapdhcp)
this.dataArr['dhcpend'] = SetupWizard.getDataValue("dhcp_pool_end", this.rapdhcp)
this.dataArr['dhcpmask'] = SetupWizard.getDataValue("dhcp_pool_mask", this.rapdhcp)
this.dataArr['dhcpgateway'] = SetupWizard.getDataValue("dhcp_gateway", this.rapdhcp)
this.dataArr['dhcpvlan'] = SetupWizard.getDataValue("dhcp_vlan", this.rapdhcp)
if(this.dataArr['dhcpvlan']!="")
this.dataArr['dhcpen'] = "true";
this.dataArr['olddhcpserver'] = SetupWizard.getDataValue("dhcp_olddnsserver", this.rapdhcp)
this.dataArr['dhcpleasetime'] = SetupWizard.getDataValue("dhcp_leasetime", this.rapdhcp)
}
this.updateNewDnsServer = function(){
if(_initfirst == false){
_initfirst = true;
SetupWizard.setDataValue("dhcp_newdnsserver", this.dataArr['olddhcpserver'],this.rapdhcp,false);
}
this.dataArr['newdhcpserver'] = SetupWizard.getDataValue("dhcp_newdnsserver", this.rapdhcp)
}
this.init= function(){
this.mval = this.getMenuData();
var apgrp=SetupWizard.getRowData(SetupWizard.currentGroupIndex, "apgroups");
var grpname = SetupWizard.getDataNode("grpname", apgrp);
var styleHeaderCellData = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;nowrap;"
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
this.getData ();
this.updateNewDnsServer();
str += "<table cellspacing='0' cellpadding='0' class='wizard-datatable'><tbody>";
str += "<tr height='23px' class='wizard-labelcell'>";
str += "<td><input class='radiocheckbox-next' type='checkbox' onclick='SetupWizard.currPanelFunc.Showdhcp()' name='int_dhcp'"+((this.dataArr['dhcpen']=="true")?'checked':'')+">";
str += "&nbsp;Use internal DHCP server</td></tr>";
str += "<tr colspan='2'><td><div id='dhcp_div'>";
str += "<table cellspacing='0' cellpadding='0' class='wizard-datatable'><tbody>";
str += "<tr height='10px'><td></td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>DHCP pool start:</td>";
str += "<td><input type='text' name='dhcp_params' ";
var maxlen = SetupWizard.getMaxSize('dhcp_pool_start');
if (maxlen!=null) str += " maxlength='"+ maxlen +"' ";
str += "value='"+this.dataArr['dhcpstart']+"'/>&nbsp;";
str += "</td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>DHCP pool end:</td>";
str += "<td><input type='text' name='dhcp_params' ";
var maxlen = SetupWizard.getMaxSize('dhcp_pool_end');
if (maxlen!=null) str += " maxlength='"+ maxlen +"' ";
str += "value='"+this.dataArr['dhcpend']+"'/>&nbsp;";
str += "</td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>DHCP pool netmask:</td>";
str += "<td><input type='text' name='dhcp_params' ";
var maxlen = SetupWizard.getMaxSize('dhcp_pool_mask');
if (maxlen!=null) str += " maxlength='"+ maxlen +"' ";
str += "value='"+this.dataArr['dhcpmask']+"'/>&nbsp;";
str += "</td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>Default router:</td>";
str += "<td><input type='text' name='dhcp_params' ";
var maxlen = SetupWizard.getMaxSize('dhcp_gateway');
if (maxlen!=null) str += " maxlength='"+ maxlen +"' ";
str += "value='"+this.dataArr['dhcpgateway']+"'/>&nbsp;";
str += "</td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>DNS server:</td>";
str += "<td><input type='text' name='dhcp_params' ";
var maxlen = SetupWizard.getMaxSize('dhcp_newdnsserver');
if (maxlen!=null) str += " maxlength='"+ maxlen +"' ";
str += "value='"+this.dataArr['newdhcpserver']+"'/>&nbsp;";
str += "</td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>VLAN ID:</td>";
str += "<td><input type='text' name='dhcp_params' ";
var maxlen = SetupWizard.getMaxSize('dhcp_vlan');
if (maxlen!=null) str += " maxlength='"+ maxlen +"' ";
str += "value='"+this.dataArr['dhcpvlan']+"'/>&nbsp;";
str += "</td></tr>";
str += "<tr class='wizard-labelcell' height='28px'><td style='vertical-align:middle'>DHCP Lease time:</td>";
str += "<td nowrap style='vertical-align:middle;padding-left:8px'><table cellpadding=0 cellspacing=0><tr><td>";
str += "<input type=radio class='radio' name='dhcp_time'"+((this.dataArr['dhcpleasetime'].length>0 && this.dataArr['dhcpleasetime'] !=0)?' checked ':'')+" onclick='SetupWizard.currPanelFunc.leasetime()'>";
str += "<label class='alignlabel'>&nbsp;Limit to:</label>";
str += "<input size ='9' type=text"+((this.dataArr['dhcpleasetime'] > 0)?(' value='+this.dataArr['dhcpleasetime']):' value ="30" disabled ')+" id='dhcp_leasetime' name='dhcp_params'><label class='alignlabel'>&nbsp; Days</label></td></tr></table></td></tr>";
str += "<tr><td></td>";
str += "<td style='padding-left:8px'><input type=radio class='radio' name='dhcp_time'"+((this.dataArr['dhcpleasetime'].length == 0 || this.dataArr['dhcpleasetime'] ==0)?' checked ':'')+" onclick='SetupWizard.currPanelFunc.leasetime(0)'>";
str += "<label class='alignlabel'>&nbsp;No Limit</label></td></tr>";
str +="</td></tr></tbody></table>";
str +="</div>";
str +="</tbody></table>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
var cvm = document.getElementsByName("int_dhcp")[0];
var vm =document.getElementById('dhcp_div');
cvm.disabled = false;
if(this.dataArr['dhcpen']=="true")
vm.style.display='block';
else
vm.style.display='none';
this.leasetime();
}
this.leasetime = function(){
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var vm = document.getElementsByName('dhcp_time');
if(vm[0].checked == true)
document.getElementById('dhcp_leasetime').disabled=false;
else
document.getElementById('dhcp_leasetime').disabled=true;
}
this.Showdhcp=function(){
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var vm =document.getElementById('dhcp_div');
if(vm.style.display == 'block'){
vm.style.display='none';
}
else{
vm.style.display='block';
}
SetupWizard.focustext(vm);
}
this.getMenuData = function(o) {
var i=0, node=null, keywords=null, msrc=SetupWizard.menuXMLDoc, menu = {};
if(o == null) {
keywords = new Array('dhcp_enable_text','dhcp_pool_start_text','dhcp_pool_end_text','dhcp_pool_mask_text','dhcp_gateway_text','dhcp_dnsserver_text','dhcp_vlan_text','dhcp_lease_text');
} else {
keywords = o;
}
for(i=0; i<keywords.length; i++) {
menu[keywords[i]] = SetupWizard.getMenuValue(keywords[i], msrc);
}
return menu;
}
this.checkRange= function (Ip1,Ip2,Ip3,IPmask){
var start;var end;
var ipval1 = Ip1.split('.');
var ipval2 = Ip2.split('.');
var ipval3 = Ip3.split('.');
var ipmask = IPmask.split('.');
start= WebUtil.Ip2Num(ipval1);
end = WebUtil.Ip2Num(ipval2);
if(parseInt(ipmask[0]) < 255){
SetupWizard.errmsg("Netmask should be at least: \"255.0.0.0\"");
return false;
}
for ( var i=0 ; i < ipval1.length ;i++){
var b1 = (parseInt(ipval1[i]) & parseInt(ipmask[i]));
var b2 = (parseInt(ipval2[i]) & parseInt(ipmask[i]));
var b3 = (parseInt(ipval3[i]) & parseInt(ipmask[i]));
if( (b1 == b3) && (b1 == b2) && (b3 == b2))
continue;
SetupWizard.errmsg("DHCP pool start, DHCP pool end and Default router should belong to same subnet");
return false;
}
if(start > end){
SetupWizard.errmsg("DHCP pool start should be less than DHCP pool end ");
return false;
}
return true;
}
this.validate = function(){
if(document.getElementById('dhcp_div').style.display == 'block'){
var err;
var limitelt = document.getElementsByName('dhcp_time')[0];
var vm = document.getElementsByName('dhcp_params');
var dhcp_params_tag = new Array('dhcp_pool_start','dhcp_pool_end','dhcp_pool_mask','dhcp_gateway','dhcp_newdnsserver','dhcp_vlan','dhcp_leasetime');
for(var i=0;i < dhcp_params_tag.length;i++){
var vfunc=SetupWizard.getAttribute('vfunc',dhcp_params_tag[i]);
if(dhcp_params_tag[i] != 'dhcp_newdnsserver' && vm[i].value == ""){
err= "Please enter a Valid value";
SetupWizard.errmsg(err,vm[i]);
return false;
}
if (vfunc){
var str= vm[i].value;
var dns_val = str.split(",");
for (var k = 0; k < dns_val.length ; k++){
err=eval("WebUtil."+vfunc +"('"+dns_val[k]+"')");
}
}
var rng = SetupWizard.getValidRange(dhcp_params_tag[i]);
if(rng != null){
if (parseInt(rng[0]) > vm[i].value || vm[i].value >parseInt(rng[1]) || (!vm[i].value.match(new RegExp(/^[0-9]+$/)))) {
if(dhcp_params_tag[i] == "dhcp_leasetime"){
if(limitelt.checked == true)
err = ("Value should be between "+rng[0]+" and "+rng[1]);
}else
err = ("Value should be between "+rng[0]+" and "+rng[1]);
}
}
if(dhcp_params_tag[i] == "dhcp_vlan" &&
vm[i].value.length > 0 &&
Util.matchApSysNativeVlanID(vm[i].value)) {
err = "VLAN ID match with AP system profile native VLAN ID value, please enter a different value";
}else if ((dhcp_params_tag[i] == "dhcp_vlan") && (!/^[0-9]*$/.test(vm[i].value))){
err = "Please enter a Valid VLAN ID";
}
if (dhcp_params_tag[i] == 'dhcp_newdnsserver' && vm[i].value == "")
err="";
if(err !=""){
SetupWizard.errmsg(err,vm[i])
vm[i].select();
return false;
}
}
if(this.checkRange(vm[0].value,vm[1].value,vm[3].value,vm[2].value) == false)
return false;
}
return true;
}
this.summary = function(pWdlan){
var mval=this.getMenuData();
this.getData();
if(pWdlan)
this.rapdhcp = pWdlan;
if(this.rapdhcp == null) {
var apgrp = SetupWizard.getAPGroupNode(SetupWizard.currentGroup);
this.rapdhcp = SetupWizard.getDataNode("rap_dhcp", apgrp);
}
var keywords = new Array("dhcp_pool_start_text","dhcp_pool_end_text","dhcp_pool_mask_text","dhcp_gateway_text","dhcp_dnsserver_text","dhcp_vlan_text","dhcp_lease_text");
var str="";
var dhcp_params_tag = new Array('dhcp_pool_start','dhcp_pool_end','dhcp_pool_mask','dhcp_gateway','dhcp_newdnsserver','dhcp_vlan','dhcp_leasetime');
if(SetupWizard.deploy == "default") {
str = "n/a";
} else {
if(this.dataArr['dhcpen']== 'true') {
for(var i=0;i < dhcp_params_tag.length;i++){
str += mval[keywords[i]]+" "+SetupWizard.getDataValue(dhcp_params_tag[i],this.rapdhcp)+"<br/>";
}
}
}
return str;
}
this.getMenuData = function() {
var i=0, node=null, keywords=null, msrc=SetupWizard.menuXMLDoc, menu = {};
keywords = new Array("dhcp_enable_text", "dhcp_pool_start_text","dhcp_pool_end_text","dhcp_pool_mask_text","dhcp_gateway_text","dhcp_dnsserver_text","dhcp_vlan_text","dhcp_lease_text");
for(i=0; i<keywords.length; i++) {
menu[keywords[i]] = SetupWizard.getMenuValue(keywords[i], msrc);
}
return menu;
}
this.writeDataXML=function(){
var dhcp_params_tag = new Array('dhcp_pool_start','dhcp_pool_end','dhcp_pool_mask','dhcp_gateway','dhcp_newdnsserver','dhcp_vlan','dhcp_leasetime');
var vm = document.getElementsByName('dhcp_params');
var olddnsserverval = SetupWizard.getDataValue('dhcp_olddnsserver',this.rapdhcp);
var olddnsservernd = SetupWizard.getDataNode('dhcp_olddnsserver',this.rapdhcp);
for(var i =0 ; i < dhcp_params_tag.length; i++ ){
if(document.getElementById('dhcp_div').style.display == 'block'){
if(dhcp_params_tag[i] == 'dhcp_newdnsserver'){
if(vm[i].value !=""){
SetupWizard.setDataValue('enable_dhcp_dns','true', this.rapdhcp)
SetupWizard.setDataValue(dhcp_params_tag[i],vm[i].value, this.rapdhcp)
}else{
SetupWizard.setDataValue('enable_dhcp_dns','false', this.rapdhcp);
SetupWizard.setDataValue(dhcp_params_tag[i],"", this.rapdhcp);
}
}else if(dhcp_params_tag[i] == 'dhcp_leasetime' ){
var timeval=document.getElementsByName('dhcp_time')[0];
if (timeval.checked == true)
SetupWizard.setDataValue(dhcp_params_tag[i],vm[i].value, this.rapdhcp)
else
SetupWizard.setDataValue(dhcp_params_tag[i],0, this.rapdhcp)
}else
SetupWizard.setDataValue(dhcp_params_tag[i],vm[i].value, this.rapdhcp)
}
}
var newdnsservernd = SetupWizard.getDataNode('dhcp_newdnsserver',this.rapdhcp);
if(newdnsservernd.getAttribute("flag") == "update" && olddnsserverval !="")
olddnsservernd.setAttribute("flag","update");
if(document.getElementById('dhcp_div').style.display == 'block')
SetupWizard.setDataValue('enable_dhcp','true', this.rapdhcp)
else{
SetupWizard.setDataValue('enable_dhcp','false', this.rapdhcp)
SetupWizard.setDataValue('dhcp_vlan',"", this.rapdhcp)
}
}
wzWlanFlow.vlan = SetupWizard.getDataValue("dhcp_vlan", this.rapdhcp);
}
