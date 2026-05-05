var mycountrycode = null;
var cmdExec = true;
var vlanList = new Array();
function ssidvlan() {
this.htmlStr = null;
this.newlyEnter = false;
var vlanIn = new vlanipinterface();
this.vlan_items = [];
var rtwlansnd = SetupWizard.getDataNode("config_wlan");
var tbl=rtwlansnd.getElementsByTagName("wlans")[0];
var idx =SetupWizard.currRowIndex;
if (tbl !=null || idx < WebUtil.getChildNodes(tbl).length)
this.wlansnd=WebUtil.getChildNodes(tbl)[idx];
this.fwdmodeval = SetupWizard.getDataValue("fwdmode", this.wlansnd);
this.init = function() {
var showvlan;
if(isfactoryDefault == false) {
CommandBuilder.updateTree("vlanids");
}
var styleHeaderCellData = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;font-weight:bold;nowrap;"
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
var wlannode=SDModel.workflowNode.getElementsByTagName("wlans")[0];
var datamodel=WebUtil.getChildNodes(wlannode);
var basic = SetupWizard.getDataNode("basic", datamodel[SetupWizard.currRowIndex]);
var vlan = "", radioType = SetupWizard.getDataValue("radiotype", basic);
if((vlan = SetupWizard.getDataValue("wlan_vlan", basic)) == "N/A") {
vlan = "";
}
str += "<table border=0 width=100% style=\""+styleHeaderCellData+";margin-left:-3px\">";
str += "<tr><td colspan=4>";
str += "<span id='ssidArea'>";
str += "<table class='wizard-datatable' cellpadding = 0 cellspacing = 0 width='100%'><tbody>";
str += "<tr class='wizard-labelcell' height='25px'><td width='110px'>"+SetupWizard.getMenuValue('supported_bands')+"</td>";
str += "<td><select id='txt_supported_bands'>";
if(isfactoryDefault) {
mycountrycode = SetupWizard.getDataValue("countrycode");
} else {
if(mycountrycode == null) {
mycountrycode = "US";
var execCommand = "?show country";
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (!WebUtil.isError (dataNode) && dataNode.childNodes[0].childNodes[0] != null)
{
mycountrycode = dataNode.childNodes[0].childNodes[0].nodeValue;
}
}
}
var gc = RfPlanChannelList.gChannels(mycountrycode);
var ac = RfPlanChannelList.aChannels(mycountrycode);
var htgc = RfPlanChannelList.ghtChannels(mycountrycode);
var htac = RfPlanChannelList.ahtChannels(mycountrycode);
var vhtac = RfPlanChannelList.avhtChannels(mycountrycode);
var srtSb = WebUtil.getChildNodes(SetupWizard.getDataSrcNode("supported_bands"));
var sb = SetupWizard.getDataValue("supported_bands", basic);
for(var i=0; i<srtSb.length; i++) {
var sbSel = "";
var val = srtSb[i].firstChild.nodeValue;
var inter = val.replace(new RegExp("/", "g"), "").replace(/\ /g, "").replace(/\+/g, "");
inter = inter.toLowerCase() == "both(default)" ? 'all' : inter.toLowerCase() == "2.4ghzonly" ? 'g' : inter.toLowerCase() == "5ghzonly" ? 'a' : "";
if(inter == sb) {
sbSel = "selected='selected'";
}
str += "<option value='"+inter+"' "+sbSel+">"+val+"</option>";
}
str += "</select></td><tr>";
str += "<tr class='wizard-labelcell' height='25px'><td>"+SetupWizard.getMenuValue('rate_selection')+" </td>";
str += "<td><select id = 'txt_rate_selection'/>";
var rate_selection_opt = WebUtil.getChildNodes(SetupWizard.getDataSrcNode("rate_selection"));
var rateSelection = SetupWizard.getDataValue("rate_selection", basic);
for (var i=0; i < rate_selection_opt.length ; i++){
var rateSel = "";
var optvalue = rate_selection_opt[i].firstChild.nodeValue;
var inter = optvalue.replace(new RegExp("/", "g"), "").replace(/\ /g, "").replace(/\+/g, "");
inter = inter.toLowerCase();
if(inter == rateSelection) {
rateSel = "selected='selected'";
}
str += "<option value='"+inter+"' "+rateSel+">"+optvalue+"</option>";
}
str += "</select>";
str += " </td></tr>"
var sVlanSel = new VlanNameOrList("txt_ssid_table_VLAN_sel");
if(isfactoryDefault) {
sVlanSel.init = function() {
this.items = new Array();
var i=0, nvp=null;
while(nvp =SetupWizard.getRowDataValue(i++, "vlanpools")) {
var vn_label = nvp["vlan_name"]+" ("+nvp["vlan_mapping"]+")";
var vn_value = nvp["vlan_name"];
this.items.push({"label":vn_label, "value":vn_value});
}
var i=0, nvp=null;
while(nvp = SetupWizard.getRowDataValue(i++, "vlans")) {
var vn_value = nvp["vlan_id"];
this.items.push({"label":vn_value, "value":vn_value});
}
}
this.vlan_items = sVlanSel.get();
}
str += "<tr class='wizard-labelcell' height='25px'><td>"+SetupWizard.getMenuValue('vlan')+"</td><td>";
if(this.fwdmodeval =="bridge") {
str +="<input type='text' name ='txt_ssid_table_VLAN_sel' value='' />";
if(!isfactoryDefault) {
sVlanSel.init();
}
this.vlan_items = sVlanSel.get();
} else {
if(this.fwdmodeval == "split-tunnel") {
sVlanSel = new VlanSelection("txt_ssid_table_VLAN_sel");
if(isfactoryDefault) {
sVlanSel.init = function() {
this.items = [];
var i=0, nvp=null;
while(nvp = SetupWizard.getRowDataValue(i++, "vlans")) {
this.items.push(nvp["vlan_id"]);
}
}
} else {
sVlanSel.init();
}
}
sVlanSel.isAll=false;
sVlanSel.single = (this.fwdmodeval == "split-tunnel" ? true : false);
str += sVlanSel.showAutoCompleteSection(vlan,"","","");
this.vlan_items = sVlanSel.get();
}
str += "</td></tr>";
str += "</td></tr>";
str += "</tbody></table>";
str += "</span></td></tr>";
str +="</table>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
this.populateVlanIds();
if(this.fwdmodeval !="bridge" && this.fwdmodeval !="split-tunnel"){
if(document.getElementsByName('txt_ssid_table_VLAN_sel')[0]){
if(isfactoryDefault) {
this.vlan_items = sVlanSel.get();
WebUtil.getAutoCompleteVlan('txt_ssid_table_VLAN_sel',"",this.vlan_items);
}
else
{
WebUtil.getAutoCompleteVlan('txt_ssid_table_VLAN_sel',"");
}
}
}
if(this.fwdmodeval =="split-tunnel"){
if(document.getElementsByName('txt_ssid_table_VLAN_sel')[0]){
if(isfactoryDefault) {
this.vlan_items = sVlanSel.get();
WebUtil.getAutoCompleteVlan('txt_ssid_table_VLAN_sel',"",this.vlan_items,'split-tunnel');
}
else
{
WebUtil.getAutoCompleteVlan('txt_ssid_table_VLAN_sel',"onlyVlan");
}
}
}
}
this.populateVlanIds = function() {
var wlan_vlan = SetupWizard.getDataValue("wlan_vlan", this.wlansnd);
var selvlan = document.getElementsByName('txt_ssid_table_VLAN_sel')[0];
var vlanreg = /^([0-9]*[\,\-][0-9]*)*$/;
if(this.fwdmodeval == "bridge") {
var pop_vlan = 1;
if(wlan_vlan.length == 0) {
var apgrp = Util.getAPGroupNode(SetupWizard.currentGroup);
var rap_dhcp = SetupWizard.getDataNode("rap_dhcp", apgrp);
var en_dhcp = eval(SetupWizard.getDataValue("enable_dhcp", rap_dhcp));
var dhcp_vlan = SetupWizard.getDataValue("dhcp_vlan", rap_dhcp);
if(en_dhcp == true) {
pop_vlan = dhcp_vlan;
}
selvlan.value = pop_vlan;
} else {
selvlan.value = wlan_vlan;
}
} else {
if(wlan_vlan.length > 0 && wlan_vlan != "N/A") {
if((this.fwdmodeval == "tunnel" || this.fwdmodeval == "decrypt-tunnel") ||
(this.fwdmodeval == "split-tunnel" && !wlan_vlan.match(vlanreg))) {
selvlan.value = wlan_vlan;
}
}
}
}
this.summary = function(pWlan){
var wlan=(pWlan)?pWlan:SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
if (wlan) {
var basic = SetupWizard.getDataNode("basic", wlan)
var supportedBands = SetupWizard.getDataValue("supported_bands", basic)
supportedBands = supportedBands == "all" ? 'Both(default)' : supportedBands == "g" ? '2.4 GHz Only' : supportedBands == "a" ? '5 GHz Only' : "";
var suppBands = supportedBands.replace(new RegExp("/", "g"), "").replace(/\ /g, "").replace(/\+/g, "");
var wlan_vlan = SetupWizard.getDataValue('wlan_vlan', basic);
var srtChild = WebUtil.getChildNodes(SetupWizard.getDataSrcNode("supported_bands"));
for(var i=0; i<srtChild.length; i++) {
var val = srtChild[i].firstChild.nodeValue;
var inter = val.replace(new RegExp("/", "g"), "").replace(/\ /g, "").replace(/\+/g, "");
if(inter == suppBands) {
var sbSummaryValue = val;
break;
}
}
var str ="Supported Bands: " + sbSummaryValue +"<br>";
str += "VLAN: " + wlan_vlan;
return str;
}
return "";
}
this.isValidRange = function(vlan) {
var vid = parseInt(vlan);
if(vid != vlan) {
return false;
} else if(vid < 1 || vid > 4094) {
return false;
}
return true;
}
this.isValidNamedVlan = function(name) {
var ix=0;
if(!name.match(/^[a-zA-Z]+/)) {
return false;
}
for(ix=0; ix<this.vlan_items.length; ix++) {
if(this.vlan_items[ix]["value"] == name) {
return true;
}
}
return false;
}
this.validate = function() {
var apgrp = Util.getAPGroupNode(SetupWizard.currentGroup);
var selvlan = document.getElementsByName('txt_ssid_table_VLAN_sel')[0];
var vlanreg = /^([0-9]*[\,\-][0-9]*)*$/;
var numreg = /^[0-9]*$/;
var err="", val_f = true;
if(selvlan.value!=""){
var vlanLen = selvlan.value.length;
if(selvlan.value.charAt(0)==","){
err = "Please provide a valid VLAN ID";
val_f = false;
}
if(selvlan.value[vlanLen-1]==","){
err = "Please provide a valid VLAN ID";
val_f = false;
}
if((selvlan.value).match(/,,/)!=null){
err = "Please provide a valid VLAN ID";
val_f = false;
}
}
if(this.fwdmodeval == "split-tunnel") {
if(this.isValidNamedVlan(selvlan.value)) {
err = "Named VLAN only allowed for forwarding-mode tunnel or decrypt-tunnel";
val_f = false;
} else if(selvlan.value.match(vlanreg)) {
err = "split-tunnel forward-mode must have exactly one vlan configured";
val_f = false;
} else if(this.isValidRange(selvlan.value) == false) {
err = "Please provide a valid VLAN ID";
val_f = false;
} else if((Util.matchApSysNativeVlanID(selvlan.value, apgrp) == true)) {
err = "One of the provided VLAN ID matches with the AP system profile vlan ID, please enter a different VLAN ID";
val_f = false;
}
} else {
if(this.fwdmodeval == "bridge" && selvlan.value.length == 0) {
err = "Please provide a valid VLAN ID";
val_f = false;
}
if(selvlan.value.match(vlanreg)) {
var ix=0, selvlan_arr = selvlan.value.split(",");
for(ix=0; ix<selvlan_arr.length; ix++) {
if(selvlan_arr[ix].match(/(.*)\-(.*)/)) {
var svlan="", evlan="";
svlan = RegExp.$1;
evlan = RegExp.$2;
if(this.isValidRange(svlan) == false || this.isValidRange(evlan) == false) {
err = "Please provide a valid VLAN ID";
val_f = false;
break;
} else if(parseInt(evlan) < parseInt(svlan)) {
err = "Please provide a valid VLAN ID range";
val_f = false;
break;
}
} else if(!selvlan_arr[ix].match(numreg)) {
err = "Please provide a valid VLAN ID";
val_f = false;
break;
}
}
} else if(this.fwdmodeval == "bridge" && this.isValidNamedVlan(selvlan.value)) {
err = "Named VLAN only allowed for forwarding-mode tunnel or decrypt-tunnel";
val_f = false;
} else if(!selvlan.value.match(numreg)) {
err = "Please provide a valid VLAN ID";
if((this.fwdmodeval == "tunnel" || this.fwdmodeval == "decrypt-tunnel") && !this.isValidNamedVlan(selvlan.value)) {
val_f = false;
} else if(this.fwdmodeval == "bridge") {
val_f = false;
}
} else if(this.isValidRange(selvlan.value) == false) {
err = "Please provide a valid VLAN ID";
val_f = false;
}
}
if(val_f == false) {
selvlan.select();
SetupWizard.errmsg(err, selvlan);
}
return val_f;
}
this.writeDataXML = function(){
cmdExec = false;
var wlannode=SDModel.workflowNode.getElementsByTagName("wlans")[0];
var datamodel=WebUtil.getChildNodes(wlannode);
var basic = SetupWizard.getDataNode("basic", datamodel[SetupWizard.currRowIndex]);
var vlan = SetupWizard.getDataValue("wlan_vlan", basic);
var vlannd = SetupWizard.getDataNode("wlan_vlan", basic);
var fwdmodeval = SetupWizard.getDataNode("fwdmode", this.wlansnd)
var fwdmode = "";
var txt_ssid_table_VLAN_sel = document.getElementsByName('txt_ssid_table_VLAN_sel')[0];
var supported_bands_VLAN_sel = document.getElementById('txt_supported_bands').value;
var rate_selection_VLAN_sel = document.getElementById('txt_rate_selection').value;
var supportedBands = SetupWizard.getDataValue("supported_bands", basic);
var rateSelection = SetupWizard.getDataValue("rate_selection", basic);
if(supportedBands != supported_bands_VLAN_sel) {
SDModel.setDataValue("supported_bands",supported_bands_VLAN_sel ,basic);
}
if(rateSelection != rate_selection_VLAN_sel) {
SDModel.setDataValue("rate_selection",rate_selection_VLAN_sel ,basic);
}
if(vlan != txt_ssid_table_VLAN_sel.value) {
SDModel.setDataValue("wlan_vlan",txt_ssid_table_VLAN_sel.value,basic);
}
if(fwdmodeval.getAttribute("flag") == "update")
vlannd.setAttribute("execlater", "yes");
return;
}
}
