function aiwaveSetting(){
this.htmlStr = null;
var airwaveMsgSts = 'no';
var isMaster = SetupWizard.getDataValue("mode", SetupWizard.getDataNode("controller_mode"));
this.init = function(){
var datasrcNode = SDModel.dataXMLDoc.getElementsByTagName("datasrc")[0];
var raw_data = datasrcNode.getElementsByTagName("raw_output");
if(raw_data[0]) {
var results = raw_data[0].getElementsByTagName("result");
for(var i=0; i<results.length; i++) {
var res_attr = results[i].attributes;
for(var j=0; j<res_attr.length; j++) {
var attrname = res_attr[j].nodeName;
var attrvalue = res_attr[j].hasChildNodes()?res_attr[j].firstChild.nodeValue:res_attr[j].nodeValue;
if(attrvalue == "show mgmt-servers"){
var arr   = new Array();
arr = WebUtil.parseCliTable( WebUtil.getResult(results[i]));
if(arr[0].rows.length > 0){
for(var aip=0;aip<arr[0].rows.length;aip++){
if(arr[0].rows[aip][0] != 'ALE'){
airwaveMsgSts = 'yes';
CommandBuilder.updateTree("airWave", true);
break;
}
}
}
}
}
}
}
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
str += "<table border='0' class='wizard-datatable' cellspacing='0' cellpadding='0' >";
str += "<tr><td width='145px'>"+SetupWizard.getMenuValue('connecttoairwave')+"</td>";
str += "<td colspan='2'><label class='alignlabel'>&nbsp;&nbsp;<input type='radio' radio1 name='airwaveRadio' id='airwaveYes' class='radio' onclick='SetupWizard.currPanelFunc.connectAirWave();'>Yes</label>";
str += "&nbsp;&nbsp;&nbsp;<label class='alignlabel'><input type='radio' name='airwaveRadio' id='airwaveno' class='radio'onclick='SetupWizard.currPanelFunc.deleteAirWave();'>&nbsp;No</label></td>";
str += "</tr><tr><td width='145px'>"+SetupWizard.getMenuValue('airwaveIP')+"</td>";
str += "<td width='150px'><input type='text' class='text' name='airwaveIP'id='airwaveIP' value=''></td><td width='10px'></td>";
str += "<td height='40px'>";
str += "<div id='airMsg' style='display:none'>";
str += 'To change '+WebUtil.airWaveName+' IP address, please remove the current '+WebUtil.airWaveName+' settings by selecting "No" above.</div>';
str += "</td>";
str += "</tr></table>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
var airWaveDataNode = SetupWizard.getDataNode('airwavedata');
var airWaveDataNodeLen = WebUtil.getChildNodes(airWaveDataNode).length;
if(airWaveDataNodeLen >0){
for(var airwave=0;airwave<airWaveDataNodeLen;airwave++){
var airwave_existing_data_row = WebUtil.getChildNodes(airWaveDataNode)[airwave];
if(airwave_existing_data_row.getAttribute('flag') == 'add' || airwave_existing_data_row.getAttribute('flag') == null){
document.getElementById('airwaveIP').value = SetupWizard.getDataValue("airwave_ip", airwave_existing_data_row);
if(SetupWizard.getDataValue("airwave_connect") == 'Yes' || SetupWizard.getDataValue("airwave_connect") == ''){
document.getElementsByName("airwaveRadio")[0].checked = true;
}
else{
document.getElementsByName("airwaveRadio")[1].checked = true;
}
}
}
}else{
document.getElementsByName("airwaveRadio")[0].checked = true;
document.getElementById('airwaveIP').value = "";
document.getElementsByName("airwaveRadio")[1].disabled=true;
}
if(SetupWizard.getDataValue("airwave_connect")=='No'){
document.getElementsByName("airwaveRadio")[1].checked = true;
document.getElementById('airwaveIP').disabled = true;
document.getElementById('airwaveIP').value = SetupWizard.getDataValue("airwave_ip");
}
if(airwaveMsgSts == 'no'){
document.getElementById("airMsg").style.display="none";
document.getElementById('airwaveIP').disabled = false;
}else if(airwaveMsgSts == 'yes'){
document.getElementById("airMsg").style.display="block";
document.getElementById('airwaveIP').disabled = true;
}
}
this.deleteAirWave = function(){
SetupWizard.setDataValue("airwave_connect",'No');
document.getElementById('airwaveIP').disabled = true;
}
this.connectAirWave = function(){
SetupWizard.setDataValue("airwave_connect",'Yes');
document.getElementById('airwaveIP').disabled = false;
if(airwaveMsgSts == 'yes'){
document.getElementById('airwaveIP').disabled = true;
}
}
this.validate = function(){
var valid = true;
var airwaveIP = document.getElementById("airwaveIP");
if (WebUtil.validateIP(airwaveIP.value)){
SetupWizard.errmsg("Invalid IP Address.", airwaveIP.value);
airwaveIP.select();
valid = false;
}
return valid;
}
this.summary = function(){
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
if(SetupWizard.getDataValue("airwave_connect") == 'No'){
ip='N/A';
}
var str = "";
str = "Connect to AMP: "+SetupWizard.getDataValue("airwave_connect");
str +="<br />IP address: "+ip;
return str;
}
this.getIntersect = function(arr1, arr2) {
var temp = [];
for(var i = 0; i < arr1.length; i++){
for(var k = 0; k < arr2.length; k++){
if(arr1[i] == arr2[k]){
temp.push( arr1[i]);
break;
}
}
}
return temp;
}
this.writeDataXML = function(){
var airDataNode_del = SetupWizard.getDataNode('airwavedata');
var snmpDataNodeLen_del = WebUtil.getChildNodes(SetupWizard.getDataNode('snmpdata')).length;
var syslogDataNodeLen_del = WebUtil.getChildNodes(SetupWizard.getDataNode('syslogdata')).length;
var airDataNodeLen_del = WebUtil.getChildNodes(airDataNode_del).length;
var st = 0;
for(var p = 0; p<airDataNodeLen_del;p++){
var row1 = WebUtil.getChildNodes(airDataNode_del)[p];
if(row1 && row1.getAttribute('flag')=='delete'){
st++
}
}
if(airDataNodeLen_del == st){
SDModel.removeChildNodes(airDataNode_del);
SDModel.removeChildNodes(SetupWizard.getDataNode('snmpdata'));
SDModel.removeChildNodes(SetupWizard.getDataNode('syslogdata'));
CommandBuilder.updateTree("airWave", true);
var ntpDataNode    = SetupWizard.getDataNode('ntpdata');
var ntpDataNodeLen = WebUtil.getChildNodes(ntpDataNode).length;
for(var ntp=0;ntp<ntpDataNodeLen;ntp++){
var ntp_existing_data_row = WebUtil.getChildNodes(ntpDataNode)[ntp];
if(ntp_existing_data_row.getAttribute('flag')=='add'){
SetupWizard.removeRowData(ntp, "ntpdata");
}
}
}
var ntp_node = SetupWizard.getDataNode("ntp_server");
SDModel.removeChildNodes(ntp_node);
var newAirWaveip = document.getElementById('airwaveIP').value;
var ip = "";
var airWaveDataNode = SetupWizard.getDataNode('airwavedata');
var airWaveDataNodeLen = WebUtil.getChildNodes(airWaveDataNode).length;
if(airWaveDataNodeLen==0){
var airwaveData = []
airwaveData['airwave_ip'] = newAirWaveip;
if(isMaster !="local"){
airwaveData['airwave_wms'] = 'wms';
}
SetupWizard.setRowDataValue(-1, "airwavedata", airwaveData);
SetupWizard.setDataValue("airwave_connect",'Yes');
}
if(airWaveDataNodeLen>0){
if(SetupWizard.getDataValue("airwave_connect") == '')
SetupWizard.setDataValue("airwave_connect",'Yes');
if(document.getElementsByName("airwaveRadio")[0].checked == true){
for(var a=0;a<airWaveDataNodeLen;a++){
if(WebUtil.getChildNodes(airWaveDataNode)[a])
var data_row = WebUtil.getChildNodes(airWaveDataNode)[a];
ip = SetupWizard.getDataValue("airwave_ip", data_row);
if(data_row.getAttribute('flag') == null){
var airwaveData = []
if(ip!=newAirWaveip){
for(var airwave=0;airwave<airWaveDataNodeLen;airwave++){
var airwave_existing_data_row = WebUtil.getChildNodes(airWaveDataNode)[airwave];
if(airwave_existing_data_row.getAttribute('flag') == null){
airwave_existing_data_row.setAttribute("flag","delete");
var snmpDataNode = SetupWizard.getDataNode('snmpdata');
var snmpDataNodeLen = WebUtil.getChildNodes(snmpDataNode).length;
if(snmpDataNodeLen>0){
for(var sn=0;sn<snmpDataNodeLen;sn++){
var sn_existing_data_row = WebUtil.getChildNodes(snmpDataNode)[sn];
if(sn_existing_data_row.getAttribute('flag') == null){
var smmp_host = SetupWizard.getDataValue("smmp_host", sn_existing_data_row);
if(ip == $.trim(smmp_host)){
sn_existing_data_row.setAttribute("flag","delete");
}
}
}
}
var syslogDataNode = SetupWizard.getDataNode('syslogdata');
var syslogDataNodeLen = WebUtil.getChildNodes(syslogDataNode).length;
if(syslogDataNodeLen>0){
for(var sn=0;sn<syslogDataNodeLen;sn++){
var sys_existing_data_row = WebUtil.getChildNodes(syslogDataNode)[sn];
if(sys_existing_data_row.getAttribute('flag') == null){
var syslogip = SetupWizard.getDataValue("syslogip", sys_existing_data_row);
if(ip == $.trim(syslogip)){
sys_existing_data_row.setAttribute("flag","delete");
}
}
}
}
airwaveData['airwave_ip'] = newAirWaveip;
if(isMaster !="local"){
airwaveData['airwave_wms'] = 'wms';
}
SetupWizard.setRowDataValue(-1, "airwavedata", airwaveData);
}
if(airwave_existing_data_row.getAttribute('flag') == 'add'){
SetupWizard.removeRowData(airwave, "airwavedata");
airwaveData['airwave_ip'] = newAirWaveip;
if(isMaster !="local"){
airwaveData['airwave_wms'] = 'wms';
}
SetupWizard.setRowDataValue(-1, "airwavedata", airwaveData);
}
}
}
}
if(data_row.getAttribute('flag') == 'add'){
var airwaveData1 = []
if(ip!=newAirWaveip){
SetupWizard.removeRowData(a, "airwavedata");
airwaveData1['airwave_ip'] = newAirWaveip;
if(isMaster !="local"){
airwaveData1['airwave_wms'] = 'wms';
}
SetupWizard.setRowDataValue(-1, "airwavedata", airwaveData1);
}
}
if(data_row.getAttribute('flag') == 'delete'){
if(ip==newAirWaveip){
data_row.removeAttribute("flag");
SetupWizard.removeRowData(1, "airwavedata");
}
}
}
}
if(document.getElementsByName("airwaveRadio")[1].checked == true){
var snmpDataNode = SetupWizard.getDataNode('snmpdata');
var snmpDataNodeLen = WebUtil.getChildNodes(snmpDataNode).length;
if(snmpDataNodeLen>0){
for(var snmp=0;snmp<snmpDataNodeLen;snmp++){
var snmp_existing_data_row = WebUtil.getChildNodes(snmpDataNode)[snmp];
if(snmp_existing_data_row.getAttribute('flag') == 'add'){
snmp_existing_data_row.removeAttribute("flag");
}
}
}
var sys_log_DataNode = SetupWizard.getDataNode('syslogdata');
var sys_log_DataNodeLen = WebUtil.getChildNodes(sys_log_DataNode).length;
if(sys_log_DataNodeLen > 0){
for(var sn_rm=0;sn_rm<sys_log_DataNodeLen;sn_rm++){
var sys_existing_data = WebUtil.getChildNodes(sys_log_DataNode)[sn_rm];
if(sys_existing_data.getAttribute('flag') == 'add'){
SetupWizard.removeRowData(sn_rm, "syslogdata");
}
}
}
SetupWizard.setDataValue('airwave_connect','No');
SetupWizard.getDataNode("airwave_connect").removeAttribute('flag');
var delSyslogNode = SetupWizard.getDataNode('syslogdata');
var delairWaveDataNodeLen = WebUtil.getChildNodes(airWaveDataNode).length;
if(delairWaveDataNodeLen>0){
SDModel.removeChildNodes(airWaveDataNode);
}
var delSyslogDataNodeLen = WebUtil.getChildNodes(delSyslogNode).length;
if(delSyslogDataNodeLen>0){
SDModel.removeChildNodes(delSyslogNode);
}
var datasrcNode = SDModel.dataXMLDoc.getElementsByTagName("datasrc")[0];
var raw_data = datasrcNode.getElementsByTagName("raw_output");
var noairwaveData       = new Array();
var nologgingserveraddr = new Array();
if(raw_data[0]) {
var results = raw_data[0].getElementsByTagName("result");
for(var i=0; i<results.length; i++) {
var res_attr = results[i].attributes;
for(var j=0; j<res_attr.length; j++) {
var attrname = res_attr[j].nodeName;
var attrvalue = res_attr[j].hasChildNodes()?res_attr[j].firstChild.nodeValue:res_attr[j].nodeValue;
if(attrvalue == "show mgmt-servers"){
var arr   = new Array();
arr = WebUtil.parseCliTable( WebUtil.getResult(results[i]));
var arrlen = arr[0].rows.length;
if(arrlen > 0){
for(var p = 0 ; p < arrlen; p++){
if(arr[0].rows[p][0]!='ALE'){
noairwaveData.push($.trim(arr[0].rows[p][1]));
break;
}
}
}
}
else if(results[i].getAttribute('cmd') == "show snmp trap-hosts"){
var snmpDataDelete = [];
var delSnmpDataNode = SetupWizard.getDataNode('snmpdata');
var delSnmpDataNodeLen = WebUtil.getChildNodes(delSnmpDataNode).length;
if(delSnmpDataNodeLen>0){
var delsnmp_data_row = WebUtil.getChildNodes(delSnmpDataNode)[0];
delsnmp_data_row.setAttribute("flag","delete");
}
var arrSNMP   = new Array();
var cnt = 0;
arrSNMP = WebUtil.parseCliTable( WebUtil.getResult(results[i]));
if(arrSNMP[0].rows.length > 0){
for(var s=0;s<arrSNMP[0].rows.length;s++){
for(var t=0;t<noairwaveData.length;t++){
if($.trim(arrSNMP[0].rows[s][0]) == $.trim(noairwaveData[t])){
var snmpHost            = arrSNMP[0].rows[s][0];
var snmpVersion         = arrSNMP[0].rows[s][1];
var snmpSecurityName    = arrSNMP[0].rows[s][2];
var snmpPort            = arrSNMP[0].rows[s][3];
if(delSnmpDataNodeLen>0){
for(var snmp=0;snmp<delSnmpDataNodeLen;snmp++){
if(WebUtil.getChildNodes(delSnmpDataNode)[snmp]){
var snmp_existing_data_row = WebUtil.getChildNodes(delSnmpDataNode)[snmp];
var host = SetupWizard.getDataValue("smmp_host", snmp_existing_data_row);
break;
}
}
}
if($.trim(host)!=$.trim(snmpHost)){
if($.trim(snmpVersion) == 'SNMPv2c')
snmpVersion = '2c';
if($.trim(snmpVersion) == 'SNMPv3')
snmpVersion = '3';
snmpDataDelete['version']           =  $.trim(snmpVersion);
snmpDataDelete['smmp_host']         =  $.trim(snmpHost);
snmpDataDelete['community_string']  =  $.trim(snmpSecurityName);
snmpDataDelete['udp_port']          =  $.trim(snmpPort);
SetupWizard.setRowDataValue(-1, "snmpdata", snmpDataDelete);
var nosnmp_data_row = WebUtil.getChildNodes(delSnmpDataNode)[cnt+1];
nosnmp_data_row.setAttribute("flag","delete");
cnt++;
}
}
}
}
}
}
else if(results[i].getAttribute('cmd') == "show logging server"){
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
nologgingserveraddr.push($.trim(logServer));
}
}
}
}
}
}
}
}
for(var ar=0;ar<noairwaveData.length;ar++){
var noAirwaveData = [];
noAirwaveData['airwave_ip'] =  noairwaveData[ar];
SetupWizard.setRowDataValue(-1, "airwavedata", noAirwaveData);
var noairwave_data_row = WebUtil.getChildNodes(airWaveDataNode)[ar];
noairwave_data_row.setAttribute("flag","delete");
}
var syslogAirWaveIP = new Array();
syslogAirWaveIP = this.getIntersect(noairwaveData,nologgingserveraddr);
for(var s=0;s<syslogAirWaveIP.length;s++){
var noSysData = [];
noSysData['syslogip'] =  syslogAirWaveIP[s];
noSysData['sys_log']= 'Disabled';
SetupWizard.setRowDataValue(-1, "syslogdata", noSysData);
var nosyslog_data_row = WebUtil.getChildNodes(delSyslogNode)[s];
nosyslog_data_row.setAttribute("flag","delete");
}
}
}
}
}
