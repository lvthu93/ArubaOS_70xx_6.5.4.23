function syslogSetting(){
this.htmlStr = null;
var ip = "";
var airWaveDataNode = SetupWizard.getDataNode('airwavedata');
var airWaveDataNodeLen = WebUtil.getChildNodes(airWaveDataNode).length;
for(var airwave=0;airwave<airWaveDataNodeLen;airwave++){
var airwave_existing_data_row = WebUtil.getChildNodes(airWaveDataNode)[airwave];
if(airwave_existing_data_row.getAttribute('flag') == null){
ip = SetupWizard.getDataValue("airwave_ip", airwave_existing_data_row);
}
if(airwave_existing_data_row.getAttribute('flag') == 'add'){
ip = SetupWizard.getDataValue("airwave_ip", airwave_existing_data_row);
}
}
var datasrcNode = SDModel.dataXMLDoc.getElementsByTagName("datasrc")[0];
var raw_data = datasrcNode.getElementsByTagName("raw_output");
var islogingServer = new Array();
var airwaveData_sys = new Array();
if(raw_data[0]) {
var results = raw_data[0].getElementsByTagName("result");
for(var i=0; i<results.length; i++) {
if(results[i].getAttribute('cmd') == "show mgmt-servers"){
var arr   = new Array();
arr = WebUtil.parseCliTable( WebUtil.getResult(results[i]));
var arrlen = arr[0].rows.length;
if(arrlen > 0){
for(var p = 0 ; p < arrlen; p++){
if(arr[0].rows[p][0]!='ALE'){
airwaveData_sys.push($.trim(arr[0].rows[p][1]));
break;
}
}
}
}
if(results[i].getAttribute('cmd') == "show logging server"){
if((WebUtil.getChildNodes(WebUtil.getChildNodes(results[i])[0]).length) > 0){
var sysLogHost = WebUtil.parseCliTable(WebUtil.getChildNodes(results[i])[0])[0].rows;
var childSysLog = WebUtil.getChildNodes(results[i])[0];
tables=childSysLog.childNodes;
var logServer="";
var hasTable=false;
for(var syl=0; syl<tables.length; syl++)
{
if (tables[syl].nodeName=="data") {
var serverip = null;
if (tables[syl].firstChild!=null)
serverip=tables[syl].firstChild.nodeValue;
if (serverip!=null && serverip.match(new RegExp("Remote Server:(.*)"))) {
logServer = JsspCore.trim(RegExp.$1);
islogingServer.push($.trim(logServer));
}
}
}
}
}
}
}
var ipStatus = 'no';
for(var as=0;as<airwaveData_sys.length;as++){
if(airwaveData_sys[as] == $.trim(ip)){
ipStatus = 'yes';
}
}
var sys_log     =   "";
var syslogip    =   "";
var sys_cat     =   "";
var sys_fac     =   "";
var sys_sev     =   "";
var syslogDataNode = SetupWizard.getDataNode('syslogdata');
var syslogDataNodeLen = WebUtil.getChildNodes(syslogDataNode).length;
if(syslogDataNodeLen>0){
for(var sys=0;sys<syslogDataNodeLen;sys++){
var sys_existing_data_row = WebUtil.getChildNodes(syslogDataNode)[sys];
if(sys_existing_data_row.getAttribute('flag') == null){
syslogip       = SetupWizard.getDataValue("syslogip", sys_existing_data_row);
sys_log       = SetupWizard.getDataValue("sys_log", sys_existing_data_row);
sys_cat       = SetupWizard.getDataValue("sys_cat", sys_existing_data_row);
sys_fac       = SetupWizard.getDataValue("sys_fac", sys_existing_data_row);
sys_sev       = SetupWizard.getDataValue("sys_sev", sys_existing_data_row);
}
if(sys_existing_data_row.getAttribute('flag') == 'add'){
syslogip       = SetupWizard.getDataValue("syslogip", sys_existing_data_row);
sys_log       = SetupWizard.getDataValue("sys_log", sys_existing_data_row);
sys_cat       = SetupWizard.getDataValue("sys_cat", sys_existing_data_row);
sys_fac       = SetupWizard.getDataValue("sys_fac", sys_existing_data_row);
sys_sev       = SetupWizard.getDataValue("sys_sev", sys_existing_data_row);
}
}
}
this.init = function(){
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
var optCat = "";
var optFac = "";
var optSev = "";
str +="<table border='0' class='wizard-datatable' cellspacing='0' cellpadding='0' >";
str += "<tr height='23px'><td>"+SetupWizard.getMenuValue('sysLog')+"</td>";
str += "<td><select style='margin-left:8px;width:142px' name='syslog'id='syslog'onchange='SetupWizard.currPanelFunc.changeStatus(this.value)'><option value='Enabled'>Enabled</option>";
str += "<option value='Disabled'>Disabled</select></td><td width='48px'>&nbsp;</td></tr>";
str += "<input type='hidden' id='syslogHostIp' value=''>";
str += "<tr height='23px'><td width='145px'>"+SetupWizard.getMenuValue('sysLogCategory')+"</td>";
str += "<td><select style='margin-left:8px;width:142px' name='sysLogCategory'id='sysLogCategory'>";
var srtChild1 = WebUtil.getChildNodes(SetupWizard.getDataSrcNode("syslogcategory"));
for(var i=0; i<srtChild1.length; i++) {
var optCatVal = srtChild1[i].firstChild.nodeValue == 'N/A' ? "" : srtChild1[i].firstChild.nodeValue;
var optCatTxt = srtChild1[i].firstChild.nodeValue;
optCat += "<option value="+optCatVal+">"+optCatTxt+"</option>";
}
str += optCat+"</select></td><td width='48px'>&nbsp;</td></tr>";
str += "<tr height='23px'><td width='145px'>"+SetupWizard.getMenuValue('sysLogFacility')+"</td>";
str += "<td><select style='margin-left:8px;width:142px' name='sysLogFacility'id='sysLogFacility'>";
var srtChild2 = WebUtil.getChildNodes(SetupWizard.getDataSrcNode("syslogfacility"));
for(var i=0; i<srtChild2.length; i++) {
var optFacVal = srtChild2[i].firstChild.nodeValue == 'N/A' ? "" : srtChild2[i].firstChild.nodeValue;
var optFacTxt = srtChild2[i].firstChild.nodeValue;
optFac += "<option value="+optFacVal+">"+optFacTxt+"</option>";
}
str += optFac+"</select></td><td width='48px'>&nbsp;</td></tr>";
str += "<tr height='23px'><td width='145px'>"+SetupWizard.getMenuValue('sysLogSeverity')+"</td>";
str += "<td><select style='margin-left:8px;width:142px' name='sysLogSeverity'id='sysLogSeverity'>";
var srtChild3 = WebUtil.getChildNodes(SetupWizard.getDataSrcNode("syslogseverity"));
for(var i=0; i<srtChild3.length; i++) {
var optSevVal = srtChild3[i].firstChild.nodeValue == 'N/A' ? "" : srtChild3[i].firstChild.nodeValue;
var optSevTxt = srtChild3[i].firstChild.nodeValue;
optSev += "<option value="+optSevVal+">"+optSevTxt+"</option>";
}
str += optSev+"</select></td><td width='48px'>&nbsp;</td></tr>";
str += "</tbody></table></form>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
document.getElementById('syslogHostIp').value = $.trim(ip);
var syslogStatus = SetupWizard.getDataValue("sys_log");
if(sys_log == 'Disabled' || sys_log == ""){
document.getElementById("syslog").options[1].selected = true;
document.getElementById('sysLogCategory').disabled = true;
document.getElementById('sysLogFacility').disabled = true;
document.getElementById('sysLogSeverity').disabled = true;
}
if(syslogDataNodeLen == 0){
document.getElementById("syslog").options[1].selected = true;
document.getElementById('sysLogCategory').disabled = true;
document.getElementById('sysLogFacility').disabled = true;
document.getElementById('sysLogSeverity').disabled = true;
}
if(ipStatus == 'no'){
document.getElementById("syslog").options[0].selected = true;
document.getElementById('sysLogCategory').disabled = false;
document.getElementById('sysLogFacility').disabled = false;
document.getElementById('sysLogSeverity').disabled = false;
document.getElementById('sysLogSeverity').options[4].selected = true;
}
var sysLogCategory = document.getElementById('sysLogCategory');
if($.trim(sys_cat)!=""){
for(var c=0;c<sysLogCategory.length;c++){
if(sysLogCategory.options[c].value == ($.trim(sys_cat).split(" ")[1])){
sysLogCategory.options[c].selected = true;
}
}
}
else if($.trim(sys_cat)==""){
sysLogCategory.options[0].selected = true;
}
var sysLogFacility = document.getElementById('sysLogFacility');
if($.trim(sys_fac)!=""){
for(var c=0;c<sysLogFacility.length;c++){
if(sysLogFacility.options[c].value == ($.trim(sys_fac).split(" ")[1])){
sysLogFacility.options[c].selected = true;
}
}
}
else if($.trim(sys_fac)==""){
sysLogFacility.options[0].selected = true;
}
var sysLogSeverity = document.getElementById('sysLogSeverity');
if($.trim(sys_sev)!=""){
for(var c=0;c<sysLogSeverity.length;c++){
if(sysLogSeverity.options[c].value == ($.trim(sys_sev).split(" ")[1])){
sysLogSeverity.options[c].selected = true;
}
}
}
else if($.trim(sys_sev)==""){
sysLogSeverity.options[4].selected = true;
}
var sysLogSts = document.getElementById('syslog');
if($.trim(sys_log)!=""){
for(var c=0;c<sysLogSts.length;c++){
if(sysLogSts.options[c].value == sys_log){
sysLogSts.options[c].selected = true;
}
}
}
}
this.changeStatus = function(val){
if(val == 'Disabled'){
document.getElementById('sysLogCategory').disabled = true;
document.getElementById('sysLogFacility').disabled = true;
document.getElementById('sysLogSeverity').disabled = true;
document.getElementById('sysLogCategory')[0].selected = true;
document.getElementById('sysLogFacility')[0].selected = true;
document.getElementById('sysLogSeverity')[0].selected = true;
}
else{
document.getElementById('sysLogCategory').disabled = false;
document.getElementById('sysLogFacility').disabled = false;
document.getElementById('sysLogSeverity').disabled = false;
}
}
this.validate = function(){
var valid = true;
return valid;
}
this.summary = function(){
var str = "";
if($.trim(sys_cat) == "")
var cat = "N/A";
else
var cat = $.trim(sys_cat).split(" ")[1];
if($.trim(sys_fac) == "")
var fac = "N/A";
else
var fac = $.trim(sys_fac).split(" ")[1];
if($.trim(sys_sev) == "")
var sev = "N/A";
else
var sev = $.trim(sys_sev).split(" ")[1];
if(sys_log == "")
var syslogStatus_summary = "Disabled";
else
var syslogStatus_summary = sys_log;
str = "Syslog: "+syslogStatus_summary;
str +="<br />SysLog category: "+cat;
str +="<br />SysLog facility: "+fac;
str +="<br />SysLog severity: "+sev;
return str;
}
this.writeDataXML = function(){
var sysLogDataNode = SetupWizard.getDataNode('syslogdata');
var syslogData = [];
var syslogHostIp        = document.getElementById("syslogHostIp").value;
var isSyslog_opt        = WebUtil.findSelectedIndexValue('syslog');
var sysLog_category_opt = WebUtil.findSelectedIndexValue('sysLogCategory');
var sysLog_facility_opt = WebUtil.findSelectedIndexValue('sysLogFacility');
var sysLog_severity_opt = WebUtil.findSelectedIndexValue('sysLogSeverity');
var extSyslogIp  = SetupWizard.getDataValue("syslogip", WebUtil.getChildNodes(sysLogDataNode)[0]);
var sys_log_DataNode = SetupWizard.getDataNode('syslogdata');
var sys_log_DataNodeLen = WebUtil.getChildNodes(sys_log_DataNode).length;
if(sys_log_DataNodeLen>0){
var cat = sys_cat == " " ? "" : sys_cat;
var fac = sys_fac == " " ? "" : sys_fac;
var sev = sys_sev == " " ? "" : sys_sev;
if(cat!="")
var cat1 = cat.split(" ")[2];
else
var cat1 = cat;
if(fac!="")
var fac1 = fac.split(" ")[2];
else
var fac1 = fac;
if(sev!="")
var sev1 = sev.split(" ")[2];
else
var sev1 = sev;
if($.trim(isSyslog_opt) == 'Enabled'){
if((cat1!=sysLog_category_opt) || (fac1!=sysLog_facility_opt) || (sev1!=sysLog_severity_opt)){
var sys_log_DataNode_cur = SetupWizard.getDataNode('syslogdata');
var sys_log_DataNode_curLen = WebUtil.getChildNodes(sys_log_DataNode).length;
if(sys_log_DataNode_curLen>0){
for(var sn=0;sn<sys_log_DataNode_curLen;sn++){
var sys_existing_data_row = WebUtil.getChildNodes(syslogDataNode)[sn];
if(sys_existing_data_row.getAttribute('flag') == null){
var syslogip = SetupWizard.getDataValue("syslogip", sys_existing_data_row);
if(ip == $.trim(syslogip)){
sys_existing_data_row.setAttribute("flag","delete");
}
}
}
}
if(sys_log_DataNode_curLen>0){
for(var sn_add=0;sn_add<sys_log_DataNode_curLen;sn_add++){
var sys_existing_data_row = WebUtil.getChildNodes(syslogDataNode)[sn_add];
if(sys_existing_data_row.getAttribute('flag') == 'add'){
SetupWizard.removeRowData(sn_add, "syslogdata");
}
}
}
var sysData_enable = [];
sysData_enable['syslogip']= $.trim(syslogHostIp);
sysData_enable['sys_log']  = $.trim(isSyslog_opt);
sysData_enable['sys_cat']  = sysLog_category_opt == '' ? "" : " type "+sysLog_category_opt;
sysData_enable['sys_fac']  = sysLog_facility_opt == '' ? "" : " facility "+sysLog_facility_opt;
sysData_enable['sys_sev']  = sysLog_severity_opt == '' ? "" : " severity "+sysLog_severity_opt;
SetupWizard.setRowDataValue(-1, "syslogdata", sysData_enable);
var syslogDataNode_compare = SetupWizard.getDataNode('syslogdata');
var syslogDataNode_compareLen = WebUtil.getChildNodes(syslogDataNode).length;
var syslogip_compare    = "";
var sys_log_compare     = "";
var sys_cat_compare     = "";
var sys_fac_compare     = "";
var sys_sev_compare     = "";
var syslogip_compare1   = "";
var sys_log_compare1    = "";
var sys_cat_compare1    = "";
var sys_fac_compare1    = "";
var sys_sev_compare1    = "";
for(var sys_compare=0;sys_compare<syslogDataNode_compareLen;sys_compare++){
var sys_existing_data_row_compare = WebUtil.getChildNodes(syslogDataNode)[sys_compare];
if(sys_existing_data_row_compare.getAttribute('flag') == 'delete'){
syslogip_compare      = SetupWizard.getDataValue("syslogip", sys_existing_data_row_compare);
sys_log_compare       = SetupWizard.getDataValue("sys_log", sys_existing_data_row_compare);
sys_cat_compare       = SetupWizard.getDataValue("sys_cat", sys_existing_data_row_compare);
sys_fac_compare       = SetupWizard.getDataValue("sys_fac", sys_existing_data_row_compare);
sys_sev_compare       = SetupWizard.getDataValue("sys_sev", sys_existing_data_row_compare);
}
if(sys_existing_data_row_compare.getAttribute('flag') == 'add'){
syslogip_compare1      = SetupWizard.getDataValue("syslogip", sys_existing_data_row_compare);
sys_log_compare1       = SetupWizard.getDataValue("sys_log", sys_existing_data_row_compare);
sys_cat_compare1       = SetupWizard.getDataValue("sys_cat", sys_existing_data_row_compare);
sys_fac_compare1       = SetupWizard.getDataValue("sys_fac", sys_existing_data_row_compare);
sys_sev_compare1       = SetupWizard.getDataValue("sys_sev", sys_existing_data_row_compare);
}
}
if($.trim(syslogip_compare) == $.trim(syslogip_compare1) && $.trim(sys_log_compare) == $.trim(sys_log_compare1)
&& $.trim(sys_cat_compare) == $.trim(sys_cat_compare1) && $.trim(sys_fac_compare) == $.trim(sys_fac_compare1) &&
$.trim(sys_sev_compare) == $.trim(sys_sev_compare1)){
var sys_log_DataNode_modifiy = SetupWizard.getDataNode('syslogdata');
var sys_log_DataNodeLen_modifiy = WebUtil.getChildNodes(sys_log_DataNode).length;
for(var sn_rm=0;sn_rm<sys_log_DataNodeLen_modifiy;sn_rm++){
var sys_existing_data_row2 = WebUtil.getChildNodes(syslogDataNode)[sn_rm];
if(sys_existing_data_row2.getAttribute('flag') == 'add'){
SetupWizard.removeRowData(sn_rm, "syslogdata");
}
if(sys_existing_data_row2.getAttribute('flag') == 'delete'){
sys_existing_data_row2.removeAttribute("flag");
}
}
}
}
}
else if($.trim(isSyslog_opt) == 'Disabled'){
var sys_log_DataNode_disable = SetupWizard.getDataNode('syslogdata');
var sys_log_DataNode_disable_len = WebUtil.getChildNodes(sys_log_DataNode).length;
for(var sn_dis=0;sn_dis<sys_log_DataNode_disable_len;sn_dis++){
var sys_existing_data_row_dis = WebUtil.getChildNodes(syslogDataNode)[sn_dis];
if(sys_existing_data_row_dis.getAttribute('flag') == 'add'){
SetupWizard.removeRowData(sn_dis, "syslogdata");
}
}
if(islogingServer.length>0){
for(var l=0;l<islogingServer.length;l++){
if(islogingServer[l] == $.trim(syslogHostIp)){
var syslog_disabled_data_row = WebUtil.getChildNodes(sysLogDataNode)[0];
syslog_disabled_data_row.setAttribute("flag","delete");
}
}
}
}
}
else if(sys_log_DataNodeLen==0 && $.trim(isSyslog_opt) == 'Enabled'){
var sysData = [];
sysData['syslogip']= $.trim(syslogHostIp);
sysData['sys_log']  = $.trim(isSyslog_opt);
sysData['sys_cat']  = sysLog_category_opt == '' ? "" : " type "+sysLog_category_opt;
sysData['sys_fac']  = sysLog_facility_opt == '' ? "" : " facility "+sysLog_facility_opt;
sysData['sys_sev']  = sysLog_severity_opt == '' ? "" : " severity "+sysLog_severity_opt;
SetupWizard.setRowDataValue(-1, "syslogdata", sysData);
}
}
}
function config_airwave_finish(){
this.htmlStr = null;
this.init = function(){
SetupWizard.run_command = true;
SetupWizard.setMainHeader();
var str = ""
str += SetupWizard.displaySummary();
str += "<div id='additionalSetting' style='padding-bottom:10px;'>NOTE: Additional settings will be change to ensure that all the necessary "+(WebUtil.switchKeyword).toLowerCase()+" data is reflected in "+WebUtil.airWaveName+".";
str += 'Click the "Commands to be pushed" link in above to see the full list of settings.</div>';
if(SetupWizard.getDataValue("airwave_connect")!='No'){
str += "<div id='noteSnmp' style='padding-bottom:10px;'>NOTE: Only SNMP traps consumed by "+WebUtil.airWaveName+" will be enabled -- all other traps will be disabled.</div>";
}
str += "<div id='finishMsgId'>&nbsp;<img src='/images/wizard-finish-arrow.gif'/> To complete the Wizard and apply the settings you have specified, click the <b>Finish</b> button below.</div>";
str += "<p style='display:none' id='closeMsgId'>&nbsp;<img src='/images/wizard-finish-arrow.gif'/> To return to the Configuration tab, click the <b> Close </b> button below.</p>";
str +="<div id='status_box'></div>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
}
this.validate = function(){
return true;
}
this.writeDataXML = function(){
}
this.summary = function(){
}
}
