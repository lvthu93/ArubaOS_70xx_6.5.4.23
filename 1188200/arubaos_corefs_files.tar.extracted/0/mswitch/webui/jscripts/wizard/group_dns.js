function group_dns(){
this.htmlStr = null;
this.dnsnames= new Array();
this.deldns = new Array();
this.getDnsList= function(pWdlan){
this.apgrps=SetupWizard.getRowData(SetupWizard.currentGroupIndex, "apgroups");
this.apgrps = (pWdlan)?pWdlan:this.apgrps;
this.dnsnd = SetupWizard.getDataNode("dns_routing", this.apgrps);
this.dnsnamend = SetupWizard.getDataNode("dns_entries", this.dnsnd);
this.dnsnames= new Array();
this.enable=(SetupWizard.getDataValue("dns_enable", this.dnsnd));
this.dnsnames.length=0;
if(this.dnsnamend.childNodes.length !=0){
for(var j=0;j < this.dnsnamend.childNodes.length;j++){
var namenode =this.dnsnamend.childNodes[j].childNodes[0];
if (namenode.getAttribute("flag")=="delete")
continue;
this.dnsnames.push(namenode.firstChild.nodeValue);
}
}
}
this.init= function(){
this.mval = this.getMenuData();
var apgrp=SetupWizard.getRowData(SetupWizard.currentGroupIndex, "apgroups");
var grpname = SetupWizard.getDataNode("grpname", apgrp);
this.getDnsList();
var styleHeaderCellData = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;nowrap;"
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
str +="<div><table cellspacing='0' cellpadding='0' width=100% class='wizard-datatable'><tbody>";
str += "<tr height='23px' class='wizard-labelcell'>";
str += "<td><input class='radiocheckbox-next' type='checkbox' onclick='SetupWizard.currPanelFunc.Showdns()' name='chk_dns'" +((this.enable=="true")?'checked':'')
+">";
str += "<label class='alignlabel'>&nbsp;"+this.mval["dns_text"]+"</label></td></tr>";
str += "<tr><td><div id='dns_div'>";
str += "<table style='margin-left: -8px' cellspacing='0' cellpadding='0' width=100% class='wizard-datatable'><tbody>";
str += "<tr height='23px'><td style='white-space:nowrap'>&nbsp;<label class='alignlabel'>&nbsp;"+this.mval["dns_names_text"]+"</label></td><td></td></tr>";
str += "<tr height='23px' class='wizard-labelcell' align='top'><td><select id='dns_text' onchange='SetupWizard.currPanelFunc.onChangeDNS()' size=10 style = 'width:745px' >";
for(var i=0 ;i < this.dnsnames.length ; i++){
str +="<option value='"+this.dnsnames[i]+"'>"+this.dnsnames[i]+"</option>";
}
str +="</select></td></tr>"
str += "</tbody></table>"
str +="</tr></tbody></table>";
str +="</div>";
str += "<br/><div id='but_div'><div class='button' id='adddns_btn' style='margin-right:15px'>Add</div>";
str +="<div class='button' id='deldns_btn'>Delete</div>";
str += "</div>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
var vm =document.getElementById('dns_div');
var vm1 =document.getElementById('but_div');
if(this.enable=="true"){
vm.style.display='block';
vm1.style.display='block';
}else{
vm.style.display='none';
vm1.style.display='none';
}
this.$addButton = $('#adddns_btn');
this.$delButton = $('#deldns_btn');
this.$addButton.button();
this.$delButton.button({init_state: "disabled"});
this.$addButton[0].button.addHandler('addDNS', 'active', function() {SetupWizard.currPanelFunc.showAddPopup()});
this.$delButton[0].button.addHandler('delDNS', 'active', function() {SetupWizard.currPanelFunc.DeleteDns()});
}
this.onChangeDNS = function() {
var bState = $('#dns_text').val() != null;
this.$delButton[0].button.setState(bState ? 'active' : 'disabled');
}
this.showAddPopup = function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
this.$addButton.popUpComponent({
controller : {
_constructorController: function() {
this.$selGroup = $("#dns_text");
this.$input = this.$body.find('input');
this.$input.addClass('add-dns');
SetupWizard.focustext();
if (this.$selGroup[0].length == 16) {
this.close();
SetupWizard.errmsg("Maximum 16 DNS server can be added");
return;
}
},
actionOk: function () {
var dnselt = this.$input[0];
var vm = this.$selGroup[0];
if (WebUtil.trimString(dnselt.value)=="") {
SetupWizard.errmsg("Please enter a valid DNS name",dnselt);
dnselt.focus();
return;
} else if ((dnselt.value.length > 128)) {
SetupWizard.errmsg("DNS name should be less than 129 characters",dnselt);
dnselt.focus();
return;
} else {
for (var i=0; i < vm.options.length; i++) {
if (dnselt.value == vm.options[i].value) {
SetupWizard.errmsg("DNS name already exists.", dnselt);
return;
}
}
}
var Hostreg = /^([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/;
if (((WebUtil.validateIP(dnselt.value)=="") || (Hostreg.test(dnselt.value))) == false) {
SetupWizard.errmsg("Please enter a valid DNS name",dnselt);
dnselt.focus();
return;
}
var option = document.createElement('option');
option.value = option.text = WebUtil.trimString(dnselt.value);
vm.options.add(option);
$("#dns_text").scrollTop($("#dns_text").outerHeight());
this.close();
}
},
view       : '<div><input type="text"/></div>',
modal      : true,
width      : 150
})
}
this.Showdns = function(){
var vm =document.getElementById('dns_div');
var vm1 =document.getElementById('but_div');
var selgrp = document.getElementById('dns_text');
if(	vm.style.display == 'block'){
selgrp.options.length = 0;
vm.style.display='none';
vm1.style.display='none';
}else{
for(var i=0 ;i < this.dnsnames.length ; i++){
selgrp.options[i]=new Option(this.dnsnames[i],this.dnsnames[i]);
}
vm.style.display='block';
vm1.style.display='block';
}
}
this.DeleteDns=function(){
var selgrp = document.getElementById('dns_text');
if(selgrp.selectedIndex== -1){
SetupWizard.errmsg("Please select a DNS server to delete");
return;
}
var self = this;
this.$delButton.popUpComponent({
controller : {
_constructorController: function() {
},
actionOk: function () {
self.deldns.push(selgrp.value);
selgrp.remove(selgrp.selectedIndex);
self.$delButton.button({init_state: "disabled"});
this.close();
}
},
view       : '#del_item',
modal      : true,
handlerClose:SetupWizard.currPanelFunc.cancel
})
$('.layout-table').css('display','inline');
this.cancel = function(){
var selgrp = document.getElementById('dns_text');
selgrp.selectedIndex = -1;
}
}
this.validate= function(){
return true;
}
this.getMenuData = function() {
var i=0, node=null, keywords=null, msrc=SetupWizard.menuXMLDoc, menu = {};
keywords = new Array("dns_text", "dns_names_text");
for(i=0; i<keywords.length; i++) {
menu[keywords[i]] = SetupWizard.getMenuValue(keywords[i], msrc);
}
return menu;
}
this.summary = function(pWdlan){
var str ="";
this.getDnsList(pWdlan);
if(SetupWizard.deploy == "default") {
str += "n/a";
} else {
str +=((this.enable == "true")?'Enabled ':'Disabled') + "<br/>";
if(eval(this.enable) == true && this.dnsnames.length > 0)
str += "Number of DNS Names: "+this.dnsnames.length+"<br/>";
}
return str;
}
this.getRowDnsIdx = function(dns_name) {
var idx=0, nvp=null;
while(nvp=SetupWizard.getRowDataValue(idx, "dns_entries", this.dnsnd)) {
if(nvp["domain_name"] == dns_name) {
return idx;
}
idx++;
}
return -1;
}
this.writeDataXML=function(){
var rowidx=0, dns_name="", nvp=new Array();
var dnssel = document.getElementById('dns_text');
var dnschk = document.getElementsByName("chk_dns")[0];
if(dnschk.checked == false)
this.deldns = this.dnsnames;
for (var i=0; i<this.deldns.length; i++) {
var rowidx = this.getRowDnsIdx(this.deldns[i]);
if(rowidx != -1){
var dnsnd = SetupWizard.getRowData(rowidx, "dns_entries", this.dnsnd);
if(dnsnd.getAttribute("flag") == "add")
SetupWizard.removeRowData(rowidx, "dns_entries", this.dnsnd);
else{
SetupWizard.setRowDataValue(rowidx,'dns_entries',null, this.dnsnd)
}
}
}
var found;
for (var i=0; i < dnssel.options.length; i++) {
dns_name = dnssel.options[i].value;
rowidx = this.getRowDnsIdx(dns_name);
if(rowidx < 0) {
SetupWizard.setRowDataValue(-1, "dns_entries", {"domain_name":dns_name}, this.dnsnd);
this.getDnsList();
}
}
if(dnschk) {
SetupWizard.setDataValue("dns_enable", dnschk.checked, this.dnsnd);
}
this.getDnsList();
}
}
