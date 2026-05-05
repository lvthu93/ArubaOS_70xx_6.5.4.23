if (typeof (__idsdos__js_included__) == "undefined")
{
__idsdos__js_included__ = true;
function IDSDoS ()
{
var globalCommandsFlag = "FALSE";
var globalCmds = new Array();
var globalDataNode;
var idsDosParam = new Array();
var detectParametersNodeFlag = "false";
var detectParametersChannelFlag = "false";
this.URL='/screens/switch/config_ids_dos.html?mode=';
this.checkMode = function()
{
var q = new JsxwQuery();
var mode = q.getValue("mode");
var errmsg = q.getValue("msg");
switch(mode) {
case "RateAnalysis":
IDSDoS.getConfigHTML(errmsg);
break;
case "FakeAP":
IDSDoS.fakeap(errmsg);
break;
default:
IDSDoS.getConfigHTML(errmsg);
break;
}
}
this.getTableNodeHTML = function(bEdit)
{
dataNode = globalDataNode;
detectParametersNodeFlag = bEdit;
var thishtmltext="<div id='status'> </div>";
thishtmltext+="<div id='params'>";
thishtmltext+="<div class='genericcontainer'>";
thishtmltext+="<table class='datatable'>" ;
thishtmltext+="<tbody><tr><th>Frame Type</th><th>Node Threshold</th><th>Node Time(sec)</th><th>Node Quiet Time(sec)</th></tr>";
var tableNode = dataNode.childNodes[1];
var assocNThresh = tableNode.childNodes[1].childNodes[4].firstChild.nodeValue;
var assocNT = tableNode.childNodes[1].childNodes[5].firstChild.nodeValue;
var assocNQT = tableNode.childNodes[1].childNodes[6].firstChild.nodeValue;
idsDosParam[idsDosParamLength].assocNThresh = assocNThresh;
idsDosParam[idsDosParamLength].assocNT = assocNT;
idsDosParam[idsDosParamLength].assocNQT = assocNQT;
thishtmltext+="<tr><td>Association</td>";
if(bEdit) {
thishtmltext+="<td><input type='textbox' size='4' name='assocNThresh' value='"+assocNThresh+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='assocNT' value='"+assocNT+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='assocNQT' value='"+assocNQT+"'></td>";
}
else {
thishtmltext+="<td>"+assocNThresh+"</td><td>"+assocNT+"</td><td>"+assocNQT+"</td>";
}
thishtmltext+="</tr>";
var probeReqNThresh = tableNode.childNodes[4].childNodes[4].firstChild.nodeValue;
var probeReqNT = tableNode.childNodes[4].childNodes[5].firstChild.nodeValue;
var probeReqNQT = tableNode.childNodes[4].childNodes[6].firstChild.nodeValue;
idsDosParam[idsDosParamLength].probeReqNThresh = probeReqNThresh;
idsDosParam[idsDosParamLength].probeReqNT = probeReqNT;
idsDosParam[idsDosParamLength].probeReqNQT = probeReqNQT;
thishtmltext+="<tr><td>Probe Request</td>";
if(bEdit) {
thishtmltext+="<td><input type='textbox' size='4' name='probeReqNThresh' value=\'"+probeReqNThresh+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='probeReqNT' value=\'"+probeReqNT+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='probeReqNQT' value=\'"+probeReqNQT+"'></td>";
}
else {
thishtmltext+="<td>"+probeReqNThresh+"</td><td>"+probeReqNT+"</td><td>"+probeReqNQT+"</td>";
}
thishtmltext+="</tr>";
var probeResNThresh = tableNode.childNodes[5].childNodes[4].firstChild.nodeValue;
var probeResNT = tableNode.childNodes[5].childNodes[5].firstChild.nodeValue;
var probeResNQT = tableNode.childNodes[5].childNodes[6].firstChild.nodeValue;
idsDosParam[idsDosParamLength].probeResNThresh = probeResNThresh;
idsDosParam[idsDosParamLength].probeResNT = probeResNT;
idsDosParam[idsDosParamLength].probeResNQT = probeResNQT;
thishtmltext+="<tr><td>Probe Response</td>";
if(bEdit) {
thishtmltext+="<td><input type='textbox' size='4' name='probeResNThresh'  "+WebUtil.isMaster()+" value=\'"+probeResNThresh+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='probeResNT' value=\'"+probeResNT+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='probeResNQT' value=\'"+probeResNQT+"'></td>";
}
else {
thishtmltext+="<td>"+probeResNThresh+"</td><td>"+probeResNT+"</td><td>"+probeResNQT+"</td>";
}
thishtmltext+="</tr>";
var disassocNThresh = tableNode.childNodes[2].childNodes[4].firstChild.nodeValue;
var disassocNT = tableNode.childNodes[2].childNodes[5].firstChild.nodeValue;
var disassocNQT = tableNode.childNodes[2].childNodes[6].firstChild.nodeValue;
idsDosParam[idsDosParamLength].disassocNThresh = disassocNThresh;
idsDosParam[idsDosParamLength].disassocNT = disassocNT;
idsDosParam[idsDosParamLength].disassocNQT = disassocNQT;
thishtmltext+="<tr><td>Disassociation</td>";
if(bEdit) {
thishtmltext+="<td><input type='textbox' size='4' name='disassocNThresh' value=\'"+disassocNThresh+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='disassocNT' value=\'"+disassocNT+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='disassocNQT' value=\'"+disassocNQT+"'></td>";
}
else {
thishtmltext+="<td>"+disassocNThresh+"</td><td>"+disassocNT+"</td><td>"+disassocNQT+"</td>";
}
thishtmltext+="</tr>";
var authNThresh = tableNode.childNodes[6].childNodes[4].firstChild.nodeValue;
var authNT = tableNode.childNodes[6].childNodes[5].firstChild.nodeValue;
var authNQT = tableNode.childNodes[6].childNodes[6].firstChild.nodeValue;
idsDosParam[idsDosParamLength].authNThresh = authNThresh;
idsDosParam[idsDosParamLength].authNT = authNT;
idsDosParam[idsDosParamLength].authNQT = authNQT;
thishtmltext+="<tr><td>Authentication</td>";
if(bEdit) {
thishtmltext+="<td><input type='textbox' size='4' name='authNThresh' value=\'"+authNThresh+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='authNT' value=\'"+authNT+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='authNQT' value=\'"+authNQT+"'></td>";
}
else {
thishtmltext+="<td>"+authNThresh+"</td><td>"+authNT+"</td><td>"+authNQT+"</td>";
}
thishtmltext+="</tr>";
var deauthNThresh = tableNode.childNodes[3].childNodes[4].firstChild.nodeValue;
var deauthNT = tableNode.childNodes[3].childNodes[5].firstChild.nodeValue;
var deauthNQT = tableNode.childNodes[3].childNodes[6].firstChild.nodeValue;
idsDosParam[idsDosParamLength].deauthNThresh = deauthNThresh;
idsDosParam[idsDosParamLength].deauthNT = deauthNT;
idsDosParam[idsDosParamLength].deauthNQT = deauthNQT;
thishtmltext+="<tr><td>Deauthentication</td>";
if(bEdit) {
thishtmltext+="<td><input type='textbox' size='4' name='deauthNThresh' value=\'"+deauthNThresh+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='deauthNT' value=\'"+deauthNT+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='deauthNQT' value=\'"+deauthNQT+"'></td>";
}
else {
thishtmltext+="<td>"+deauthNThresh+"</td><td>"+deauthNT+"</td><td>"+deauthNQT+"</td>";
}
thishtmltext+="</tr>";
thishtmltext+="<tr><td colspan='7' align='center'>";
thishtmltext+="<input type='button' class='button' value='Edit'  "+WebUtil.isMaster()+" onclick='IDSDoS.getTableNodeHTML(true)'>";
thishtmltext+=" <input type='button' class='button' value='Cancel'  "+WebUtil.isMaster()+" OnClick='IDSDoS.getTableNodeHTML(false)'>";
thishtmltext+="</td></tr></table></div></div>";
var x = document.getElementById('detectionParametersNode');
x.innerHTML = thishtmltext;
WebUtil.stopWait();
}
this.getTableChannelHTML = function(bEdit)
{
dataNode = globalDataNode;
detectParametersChannelFlag = bEdit;
var thishtmltext="<div id='status'> </div>";
thishtmltext+="<div id='params'>";
thishtmltext+="<div class='genericcontainer'>";
thishtmltext+="<table class='datatable'>" ;
thishtmltext+="<tbody><tr><th>Frame Type</th><th>Channel Threshold</th><th>Channel Time(sec)</th><th>Channel Quiet Time(sec)</th></tr>";
var tableNode = dataNode.childNodes[1];
var assocFT = tableNode.childNodes[1].childNodes[0].firstChild.nodeValue;
var assocCThresh = tableNode.childNodes[1].childNodes[1].firstChild.nodeValue;
var assocCT = tableNode.childNodes[1].childNodes[2].firstChild.nodeValue;
var assocCQT = tableNode.childNodes[1].childNodes[3].firstChild.nodeValue;
idsDosParam[idsDosParamLength].assocFT = assocFT;
idsDosParam[idsDosParamLength].assocCThresh = assocCThresh;
idsDosParam[idsDosParamLength].assocCT = assocCT;
idsDosParam[idsDosParamLength].assocCQT = assocCQT;
thishtmltext+="<tr><td>Association</td>";
if(bEdit) {
thishtmltext+="<td><input type='textbox' size='4' name='assocCThresh' value='"+assocCThresh+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='assocCT' value='"+assocCT+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='assocCQT' value='"+assocCQT+"'></td>";
}
else {
thishtmltext+="<td>"+assocCThresh+"</td><td>"+assocCT+"</td><td>"+assocCQT+"</td>";
}
thishtmltext+="</tr>";
var probeReqFT = tableNode.childNodes[4].childNodes[0].firstChild.nodeValue;
var probeReqCThresh = tableNode.childNodes[4].childNodes[1].firstChild.nodeValue;
var probeReqCT = tableNode.childNodes[4].childNodes[2].firstChild.nodeValue;
var probeReqCQT = tableNode.childNodes[4].childNodes[3].firstChild.nodeValue;
idsDosParam[idsDosParamLength].probeReqFT = probeReqFT;
idsDosParam[idsDosParamLength].probeReqCThresh = probeReqCThresh;
idsDosParam[idsDosParamLength].probeReqCT = probeReqCT;
idsDosParam[idsDosParamLength].probeReqCQT = probeReqCQT;
thishtmltext+="<tr><td>Probe Request</td>";
if(bEdit) {
thishtmltext+="<td><input type='textbox' size='4' name='probeReqCThresh' value=\'"+probeReqCThresh+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='probeReqCT' value=\'"+probeReqCT+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='probeReqCQT' value=\'"+probeReqCQT+"'></td>";
}
else {
thishtmltext+="<td>"+probeReqCThresh+"</td><td>"+probeReqCT+"</td><td>"+probeReqCQT+"</td>";
}
thishtmltext+="</tr>";
var probeResFT = tableNode.childNodes[5].childNodes[0].firstChild.nodeValue;
var probeResCThresh = tableNode.childNodes[5].childNodes[1].firstChild.nodeValue;
var probeResCT = tableNode.childNodes[5].childNodes[2].firstChild.nodeValue;
var probeResCQT = tableNode.childNodes[5].childNodes[3].firstChild.nodeValue;
idsDosParam[idsDosParamLength].probeResFT = probeResFT;
idsDosParam[idsDosParamLength].probeResCThresh = probeResCThresh;
idsDosParam[idsDosParamLength].probeResCT = probeResCT;
idsDosParam[idsDosParamLength].probeResCQT = probeResCQT;
thishtmltext+="<tr><td>Probe Response</td>";
if(bEdit) {
thishtmltext+="<td><input type='textbox' size='4' name='probeResCThresh' value=\'"+probeResCThresh+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='probeResCT' value=\'"+probeResCT+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='probeResCQT' value=\'"+probeResCQT+"'></td>";
}
else {
thishtmltext+="<td>"+probeResCThresh+"</td><td>"+probeResCT+"</td><td>"+probeResCQT+"</td>";
}
thishtmltext+="</tr>";
var disassocFT = tableNode.childNodes[2].childNodes[0].firstChild.nodeValue;
var disassocCThresh = tableNode.childNodes[2].childNodes[1].firstChild.nodeValue;
var disassocCT = tableNode.childNodes[2].childNodes[2].firstChild.nodeValue;
var disassocCQT = tableNode.childNodes[2].childNodes[3].firstChild.nodeValue;
idsDosParam[idsDosParamLength].disassocFT = disassocFT;
idsDosParam[idsDosParamLength].disassocCThresh = disassocCThresh;
idsDosParam[idsDosParamLength].disassocCT = disassocCT;
idsDosParam[idsDosParamLength].disassocCQT = disassocCQT;
thishtmltext+="<tr><td>Disassociation</td>";
if(bEdit) {
thishtmltext+="<td><input type='textbox' size='4' name='disassocCThresh' value=\'"+disassocCThresh+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='disassocCT' value=\'"+disassocCT+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='disassocCQT' value=\'"+disassocCQT+"'></td>";
}
else {
thishtmltext+="<td>"+disassocCThresh+"</td><td>"+disassocCT+"</td><td>"+disassocCQT+"</td>";
}
thishtmltext+="</tr>";
var authFT = tableNode.childNodes[6].childNodes[0].firstChild.nodeValue;
var authCThresh = tableNode.childNodes[6].childNodes[1].firstChild.nodeValue;
var authCT = tableNode.childNodes[6].childNodes[2].firstChild.nodeValue;
var authCQT = tableNode.childNodes[6].childNodes[3].firstChild.nodeValue;
idsDosParam[idsDosParamLength].authFT = authFT;
idsDosParam[idsDosParamLength].authCThresh = authCThresh;
idsDosParam[idsDosParamLength].authCT = authCT;
idsDosParam[idsDosParamLength].authCQT = authCQT;
thishtmltext+="<tr><td>Authentication</td>";
if(bEdit) {
thishtmltext+="<td><input type='textbox' size='4' name='authCThresh' value=\'"+authCThresh+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='authCT' value=\'"+authCT+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='authCQT' value=\'"+authCQT+"'></td>";
}
else {
thishtmltext+="<td>"+authCThresh+"</td><td>"+authCT+"</td><td>"+authCQT+"</td>";
}
thishtmltext+="</tr>";
var deauthFT = tableNode.childNodes[3].childNodes[0].firstChild.nodeValue;
var deauthCThresh = tableNode.childNodes[3].childNodes[1].firstChild.nodeValue;
var deauthCT = tableNode.childNodes[3].childNodes[2].firstChild.nodeValue;
var deauthCQT = tableNode.childNodes[3].childNodes[3].firstChild.nodeValue;
idsDosParam[idsDosParamLength].deauthFT = deauthFT;
idsDosParam[idsDosParamLength].deauthCThresh = deauthCThresh;
idsDosParam[idsDosParamLength].deauthCT = deauthCT;
idsDosParam[idsDosParamLength].deauthCQT = deauthCQT;
thishtmltext+="<tr><td>Deauthentication</td>";
if(bEdit) {
thishtmltext+="<td><input type='textbox' size='4' name='deauthCThresh' value=\'"+deauthCThresh+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='deauthCT' value=\'"+deauthCT+"'></td>";
thishtmltext+="<td><input type='textbox' size='4' name='deauthCQT' value=\'"+deauthCQT+"'></td>";
}
else {
thishtmltext+="<td>"+deauthCThresh+"</td><td>"+deauthCT+"</td><td>"+deauthCQT+"</td>";
}
thishtmltext+="</tr>";
thishtmltext+="<tr><td colspan='7' align='center'>";
thishtmltext+="<input type='button' class='button' value='Edit'  "+WebUtil.isMaster()+" onclick='IDSDoS.getTableChannelHTML(true)'>";
thishtmltext+=" <input type='button' class='button' value='Cancel'  "+WebUtil.isMaster()+" OnClick='IDSDoS.getTableChannelHTML(false)'>";
thishtmltext+="</td></tr></table></div></div>";
var x = document.getElementById('detectionParametersChannel');
x.innerHTML = thishtmltext;
}
this.getHeader=function(val)
{
if(val=='f')
this.htmltext="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > Denial of Service > </em> Fake AP</h2>";
else
this.htmltext="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > Denial of Service > </em> Rate Analysis </h2>";
this.htmltext+="<div id='tabscontainer'>";
this.htmltext+="<ul id='tablist'>";
if(val!='f')
this.htmltext+="<li id='nav-1'><a href='"+IDSDoS.URL+"RateAnalysis' class=active>Rate Analysis</a></li>";
else
this.htmltext+="<li id='nav-1'><a href='"+IDSDoS.URL+"RateAnalysis' >Rate Analysis</a></li>";
if(val=='f')
this.htmltext+="<li id='nav-2'><a href='"+IDSDoS.URL+"FakeAP' class=active>Fake AP</a></li>";
else
this.htmltext+="<li id='nav-2'><a href='"+IDSDoS.URL+"FakeAP' >Fake AP</a></li>";
this.htmltext+="</ul>";
return this.htmltext;
}
this.getConfigHTML = function(msg)
{
ArciNavList.setActive('Dos');
idsDosParamLength = idsDosParam.length;
idsDosParam[idsDosParamLength] = new Object;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms ids-policy");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
return;
}
var tableNode = dataNode.childNodes[0];
this.htmltext="<div id='status'> </div>";
this.htmltext+=this.getHeader();
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>Rate Analysis</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
var rAnamoly = WebUtil.getValuePair(tableNode, "rate-check");
var rAnamolyState = "";
if( rAnamoly == "enable" )
rAnamolyState = "checked";
else rAnamolyState = "";
this.htmltext+="<tr align='left'><td width=50% class='labelcell'>Enable Rate Anomaly Checking</td>";
this.htmltext+="<td><input class='radiocheckbox' type='checkbox' name='rAnamoly'  "+WebUtil.isMaster()+" value='enable' "+rAnamolyState+"></td></tr>";
var rQuietTime = WebUtil.getValuePair(tableNode, "adhoc-quiet-time");
this.htmltext+="<tr><td colspan=2><div class='containerheader' align='left'><h3>Detection Parameters</h3></div>";
globalDataNode = dataNode;
this.htmltext+="<div id='detectionParametersChannel'></div>";
this.htmltext+="<div id='detectionParametersNode'></div>";
idsDosParam[idsDosParamLength].rAnamoly = rAnamoly;
this.htmltext+="</table></div>";
this.htmltext+=WebUtil.showApplyCommandBar(msg, "IDSDoS.toggleCommands(this, 'idsDos')", "IDSDoS.applyIDSDoS()", WebUtil.isMaster());
this.htmltext+= "</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
IDSDoS.getTableChannelHTML(false);
IDSDoS.getTableNodeHTML(false);
}
this.fakeap=function(msg)
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms ids-policy");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
return;
}
var tableNode = dataNode.childNodes[0];
this.htmltext=this.getHeader('f');
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='generic container'>";
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>Fake AP</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
var apFloodDetection = WebUtil.getValuePair(tableNode, "ap-flood-check");
var apFloodDetectionState = "";
if( apFloodDetection == "enable" )
apFloodDetectionState = "checked";
else apFloodDetectionState = "";
this.htmltext+="<tr align='left'><td class='labelcell'>Enable Fake AP Flood Detection</td>";
this.htmltext+="<td><input type='checkbox' class='radiocheckbox'  "+WebUtil.isMaster()+" name='apFloodDetection' value='enable' "+apFloodDetectionState+"></td></tr>";
var fIncTime = WebUtil.getValuePair(tableNode, "ap-flood-inc-time");
this.htmltext+="<tr align='left'><td class='labelcell'>Flood Inc Time (secs)</td>";
this.htmltext+="<td><input type='textbox' size='5'  "+WebUtil.isMaster()+" name='fIncTime' value=\'"+fIncTime+"'></td></tr>";
var fThreshold = WebUtil.getValuePair(tableNode, "ap-flood-threshold");
this.htmltext+="<tr align='left'><td class='labelcell'>Flood Threshold</td>";
this.htmltext+="<td><input type='textbox' size='5' name='fThreshold'  "+WebUtil.isMaster()+" value=\'"+fThreshold+"'></td></tr>";
var fWaitTime = WebUtil.getValuePair(tableNode, "ap-flood-wait-time");
var fQuietTime = WebUtil.getValuePair(tableNode, "ap-flood-quiet-time");
this.htmltext+="<tr align='left'><td class='labelcell'>Quiet Time (secs)</td>";
this.htmltext+="<td><input type='textbox' size='5' name='fQuietTime'  "+WebUtil.isMaster()+" value=\'"+fQuietTime+"'></td></tr>";
this.htmltext+="</table></div>";
idsDosParamLength=0;
idsDosParam[idsDosParamLength]=new Object();
idsDosParam[idsDosParamLength].apFloodDetection = apFloodDetection;
idsDosParam[idsDosParamLength].fIncTime = fIncTime;
idsDosParam[idsDosParamLength].fQuietTime = fQuietTime;
idsDosParam[idsDosParamLength].fThreshold = fThreshold;
this.htmltext+=WebUtil.showApplyCommandBar(msg,"IDSDoS.toggleCommands(this, 'fakeap')", "IDSDoS.applyfakeap()", WebUtil.isMaster());
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
}
this.applyfakeap=function()
{
var apFloodDetectionSt = "";
var fIncTimeVal = "";
var fQuietTimeVal = "";
var fThresholdVal = "";
var aCmds = new Array();
vm = document.getElementsByName('apFloodDetection')[0];
if( vm.checked )
apFloodDetectionSt = vm.value;
else apFloodDetectionSt = "disable";
vm = document.getElementsByName('fIncTime')[0];
if(vm.value == null) {
alert("Enter a valid Flood Inc Time.");
return;
}
fIncTimeVal = vm.value;
vm = document.getElementsByName('fQuietTime')[0];
if(vm.value == null) {
alert("Enter a valid Flood Quiet Time.");
return;
}
fQuietTimeVal = vm.value;
vm = document.getElementsByName('fThreshold')[0];
if(vm.value == null) {
alert("Enter a valid Flood Threshold.");
return;
}
fThresholdVal = vm.value;
if ( idsDosParam[idsDosParamLength].apFloodDetection != apFloodDetectionSt )
aCmds[aCmds.length] = "wms ids-policy ap-flood-check "+apFloodDetectionSt;
if ( idsDosParam[idsDosParamLength].fIncTime != fIncTimeVal )
aCmds[aCmds.length] = "wms ids-policy ap-flood-inc-time "+fIncTimeVal;
if ( idsDosParam[idsDosParamLength].fQuietTime != fQuietTimeVal )
aCmds[aCmds.length] = "wms ids-policy ap-flood-quiet-time "+fQuietTimeVal;
if ( idsDosParam[idsDosParamLength].fThreshold != fThresholdVal )
aCmds[aCmds.length] = "wms ids-policy ap-flood-threshold "+fThresholdVal;
if ( globalCommandsFlag == "FALSE" )
{
var myTemp = 0;
for ( myTemp = 0; myTemp < aCmds.length; myTemp++)
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + aCmds[myTemp]);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError(dataNode))
{
location=IDSDoS.URL+"FakeAP&msg=<font color='red'>Error adding wms policy : " + WebUtil.isError(dataNode)+"</font>";
return;
}
}
location=IDSDoS.URL+"FakeAP&msg=<font color='blue'>Configuration applied successfully</font>";
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.applyIDSDoS = function()
{
var tableHTML = "";
var vm;
var rAnamolySt = "";
var rQuietTimeVal = "";
var aCmds = new Array();
if ( detectParametersNodeFlag == true )
{
var assocNThreshVal = "";
var assocNTVal = "";
var assocNQTVal = "";
var probeReqNThreshVal = "";
var probeReqNTVal = "";
var probeReqNQTVal = "";
var probeResNThreshVal = "";
var probeResNTVal = "";
var probeResNQTVal = "";
var disassocNThreshVal = "";
var disassocNTVal = "";
var disassocNQTVal = "";
var authNThreshVal = "";
var authNTVal = "";
var authNQTVal = "";
var deauthNThreshVal = "";
var deauthNTVal = "";
var deauthNQTVal = "";
}
if ( detectParametersChannelFlag == true )
{
var assocCThreshVal = "";
var assocCTVal = "";
var assocCQTVal = "";
var probeReqCThreshVal = "";
var probeReqCTVal = "";
var probeReqCQTVal = "";
var probeResCThreshVal = "";
var probeResCTVal = "";
var probeResCQTVal = "";
var disassocCThreshVal = "";
var disassocCTVal = "";
var disassocCQTVal = "";
var authCThreshVal = "";
var authCTVal = "";
var authCQTVal = "";
var deauthCThreshVal = "";
var deauthCTVal = "";
var deauthCQTVal = "";
}
vm = document.getElementsByName('rAnamoly')[0];
if( vm.checked )
rAnamolySt = vm.value;
else rAnamolySt = "disable";
if ( detectParametersNodeFlag == true )
{
vm = document.getElementsByName('assocNThresh')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
assocNThreshVal = vm.value;
vm = document.getElementsByName('assocNT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
assocNTVal = vm.value;
vm = document.getElementsByName('assocNQT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
assocNQTVal = vm.value;
vm = document.getElementsByName('probeReqNThresh')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
probeReqNThreshVal = vm.value;
vm = document.getElementsByName('probeReqNT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
probeReqNTVal = vm.value;
vm = document.getElementsByName('probeReqNQT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
probeReqNQTVal = vm.value;
vm = document.getElementsByName('probeResNThresh')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
probeResNThreshVal = vm.value;
vm = document.getElementsByName('probeResNT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
probeResNTVal = vm.value;
vm = document.getElementsByName('probeResNQT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
probeResNQTVal = vm.value;
vm = document.getElementsByName('disassocNThresh')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
disassocNThreshVal = vm.value;
vm = document.getElementsByName('disassocNT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
disassocNTVal = vm.value;
vm = document.getElementsByName('disassocNQT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
disassocNQTVal = vm.value;
vm = document.getElementsByName('authNThresh')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
authNThreshVal = vm.value;
vm = document.getElementsByName('authNT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
authNTVal = vm.value;
vm = document.getElementsByName('authNQT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
authNQTVal = vm.value;
vm = document.getElementsByName('deauthNThresh')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
deauthNThreshVal = vm.value;
vm = document.getElementsByName('deauthNT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
deauthNTVal = vm.value;
vm = document.getElementsByName('deauthNQT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
deauthNQTVal = vm.value;
}
if ( detectParametersChannelFlag == true )
{
vm = document.getElementsByName('assocCThresh')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
assocCThreshVal = vm.value;
vm = document.getElementsByName('assocCT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
assocCTVal = vm.value;
vm = document.getElementsByName('assocCQT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
assocCQTVal = vm.value;
vm = document.getElementsByName('probeReqCThresh')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
probeReqCThreshVal = vm.value;
vm = document.getElementsByName('probeReqCT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
probeReqCTVal = vm.value;
vm = document.getElementsByName('probeReqCQT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
probeReqCQTVal = vm.value;
vm = document.getElementsByName('probeResCThresh')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
probeResCThreshVal = vm.value;
vm = document.getElementsByName('probeResCT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
probeResCTVal = vm.value;
vm = document.getElementsByName('probeResCQT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
probeResCQTVal = vm.value;
vm = document.getElementsByName('disassocCThresh')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
disassocCThreshVal = vm.value;
vm = document.getElementsByName('disassocCT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
disassocCTVal = vm.value;
vm = document.getElementsByName('disassocCQT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
disassocCQTVal = vm.value;
vm = document.getElementsByName('authCThresh')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
authCThreshVal = vm.value;
vm = document.getElementsByName('authCT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
authCTVal = vm.value;
vm = document.getElementsByName('authCQT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
authCQTVal = vm.value;
vm = document.getElementsByName('deauthCThresh')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
deauthCThreshVal = vm.value;
vm = document.getElementsByName('deauthCT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
deauthCTVal = vm.value;
vm = document.getElementsByName('deauthCQT')[0];
if(vm.value == null) {
alert("Enter a valid .");
return;
}
deauthCQTVal = vm.value;
}
if ( idsDosParam[idsDosParamLength].rAnamoly != rAnamolySt )
aCmds[aCmds.length] = "wms ids-policy rate-check "+rAnamolySt;
if ( detectParametersNodeFlag == true )
{
if ( idsDosParam[idsDosParamLength].assocNQT != assocNQTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param assoc node-quiet-time "+assocNQTVal;
if ( idsDosParam[idsDosParamLength].assocNThresh != assocNThreshVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param assoc node-threshold "+assocNThreshVal;
if ( idsDosParam[idsDosParamLength].assocNT != assocNTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param assoc node-time-interval "+assocNTVal;
if ( idsDosParam[idsDosParamLength].authNQT != authNQTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param auth node-quiet-time "+authNQTVal;
if ( idsDosParam[idsDosParamLength].authNThresh != authNThreshVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param auth node-threshold "+authNThreshVal;
if ( idsDosParam[idsDosParamLength].authNT != authNTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param auth node-time-interval "+authNTVal;
if ( idsDosParam[idsDosParamLength].deauthNQT != deauthNQTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param deauth node-quiet-time "+deauthNQTVal;
if ( idsDosParam[idsDosParamLength].deauthNThresh != deauthNThreshVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param deauth node-threshold "+deauthNThreshVal;
if ( idsDosParam[idsDosParamLength].deauthNT != deauthNTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param deauth node-time-interval "+deauthNTVal;
if ( idsDosParam[idsDosParamLength].disassocNQT != disassocNQTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param disassoc node-quiet-time "+disassocNQTVal;
if ( idsDosParam[idsDosParamLength].disassocNThresh != disassocNThreshVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param disassoc node-threshold "+disassocNThreshVal;
if ( idsDosParam[idsDosParamLength].disassocNT != disassocNTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param disassoc node-time-interval "+disassocNTVal;
if ( idsDosParam[idsDosParamLength].probeReqNQT != probeReqNQTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param probe-request node-quiet-time "+probeReqNQTVal;
if ( idsDosParam[idsDosParamLength].probeReqNThresh != probeReqNThreshVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param probe-request node-threshold "+probeReqNThreshVal;
if ( idsDosParam[idsDosParamLength].probeReqNT != probeReqNTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param probe-request node-time-interval "+probeReqNTVal;
if ( idsDosParam[idsDosParamLength].probeResNQT != probeResNQTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param probe-response node-quiet-time "+probeResNQTVal;
if ( idsDosParam[idsDosParamLength].probeResNThresh != probeResNThreshVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param probe-response node-threshold "+probeResNThreshVal;
if ( idsDosParam[idsDosParamLength].probeResNT != probeResNTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param probe-response node-time-interval "+probeResNTVal;
}
if ( detectParametersChannelFlag == true )
{
if ( idsDosParam[idsDosParamLength].assocCT != assocCTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param assoc channel-inc-time "+assocCTVal;
if ( idsDosParam[idsDosParamLength].assocCQT != assocCQTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param assoc channel-quiet-time "+assocCQTVal;
if ( idsDosParam[idsDosParamLength].assocCThresh != assocCThreshVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param assoc channel-threshold "+assocCThreshVal;
if ( idsDosParam[idsDosParamLength].authCT != authCTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param auth channel-inc-time "+authCTVal;
if ( idsDosParam[idsDosParamLength].authCQT != authCQTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param auth channel-quiet-time "+authCQTVal;
if ( idsDosParam[idsDosParamLength].authCThresh != authCThreshVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param auth channel-threshold "+authCThreshVal;
if ( idsDosParam[idsDosParamLength].deauthCT != deauthCTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param deauth channel-inc-time "+deauthCTVal;
if ( idsDosParam[idsDosParamLength].deauthCQT != deauthCQTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param deauth channel-quiet-time "+deauthCQTVal;
if ( idsDosParam[idsDosParamLength].deauthCThresh != deauthCThreshVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param deauth channel-threshold "+deauthCThreshVal;
if ( idsDosParam[idsDosParamLength].disassocCT != disassocCTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param disassoc channel-inc-time "+disassocCTVal;
if ( idsDosParam[idsDosParamLength].disassocCQT != disassocCQTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param disassoc channel-quiet-time "+disassocCQTVal;
if ( idsDosParam[idsDosParamLength].disassocCThresh != disassocCThreshVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param disassoc channel-threshold "+disassocCThreshVal;
if ( idsDosParam[idsDosParamLength].probeReqCT != probeReqCTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param probe-request channel-inc-time "+probeReqCTVal;
if ( idsDosParam[idsDosParamLength].probeReqCQT != probeReqCQTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param probe-request channel-quiet-time "+probeReqCQTVal;
if ( idsDosParam[idsDosParamLength].probeReqCThresh != probeReqCThreshVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param probe-request channel-threshold "+probeReqCThreshVal;
if ( idsDosParam[idsDosParamLength].probeResCT != probeResCTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param probe-response channel-inc-time "+probeResCTVal;
if ( idsDosParam[idsDosParamLength].probeResCQT != probeResCQTVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param probe-response channel-quiet-time "+probeResCQTVal;
if ( idsDosParam[idsDosParamLength].probeResCThresh != probeResCThreshVal )
aCmds[aCmds.length] = "wms ids-policy rate-frame-type-param probe-response channel-threshold "+probeResCThreshVal;
}
if ( globalCommandsFlag == "FALSE" )
{
var myTemp = 0;
for ( myTemp = 0; myTemp < aCmds.length; myTemp++)
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + aCmds[myTemp]);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError(dataNode))
{
location=IDSDoS.URL+"RateAnalysis&msg=<font color='red'>Error adding wms policy : " + WebUtil.isError(dataNode)+"</font>";
return;
}
}
location=IDSDoS.URL+"RateAnalysis&msg=<font color='blue'>Configuration applied successfully</font>";
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.toggleCommands = function(srcElt, tabVal)
{
var text = "";
var myTemp = 0;
if ( globalCommandsFlag == "FALSE" )
{	globalCommandsFlag = "TRUE";	}
else {	globalCommandsFlag = "FALSE";	}
if ( globalCommandsFlag == "TRUE" )
if ( tabVal == "fakeap" )
this.applyfakeap();
else if ( tabVal == "idsDos" )
this.applyIDSDoS();
for ( myTemp = 0; myTemp < globalCmds.length; myTemp++ )
text += globalCmds[myTemp] + "<br>";
if( text.length == 0 )
text += "NO CHANGES MADE";
elt = document.getElementById('commands');
if (elt.style.display == 'block') {
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
} else {
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
var vm = document.getElementById('commands');
vm.innerHTML = text;
}
}
}
IDSDoS = new IDSDoS();
}
