function final_finish(){
this.layoutsummary = function (sTitle, content) {
var str = "";
if($.browser.msie == true) {
str += "<li style='line-height: 25px;'>";
} else {
str += "<li style='line-height: 20px;'>";
}
if (SetupWizard.deploy == "rnprofile") {
str += "<table cellspaing=0 cellpadding=0><tr valign=top ><td style='width:200px;'>";
str += "<span class='finalcompletedsubtask'><b>";
str += sTitle + "</b></span>";
str += "</td><td>";
str += "<span class='finalsummary'>";
str += content;
str += "</span><br />";
str += "</td></tr><tr><td colspan=2>";
str += "<span class='finalsummary'></span>";
str += "</td></tr></table>";
}
str += "</li>";
return str;
}
this.getSummary = function(tasknum, grpnode) {
var subtaskList = SetupWizard.getSubtaskLists(tasknum);
var str = "", si=0, i=0, nvp="", sid=0, wzid=1; var ssid;
str += "<ul style='padding-top:0px;margin:0px;margin-left:25px; padding-left:0px;'>";
for(si=0; si<subtaskList.length; si++) {
var subtaskCnodes = WebUtil.getChildNodes(subtaskList[si]);
for(i=0; i<subtaskCnodes.length; i++) {
if(subtaskCnodes[i].tagName.match("finish")) continue;
var sTitle = subtaskCnodes[i].attributes[0].nodeValue;
var func = eval("new "+subtaskCnodes[i].attributes[1].nodeValue);
str += SetupWizard.layoutsummary(si+1, sTitle, func.summary());
}
}
str += "</ul>";
return str;
}
this.init=function(){
var str= "";
if(SetupWizard.deploy == 'rnprofile' )
var finishPageTitle = 'RN Wizard Configuration Summary';
SetupWizard.run_command = true;
var panel= document.getElementById('panel');
panel.style.backgroundColor='#eff2f4';
if (SetupWizard.currTaskID != SetupWizard.menuData.length-1 && (SetupWizard.subtaskTagname.nodeName != "config_wiredlan_finish")){
SetupWizard.setMainHeader()
if(SetupWizard.deploy != 'rnprofile')
str += SetupWizard.getHeader();
}
str += "<div class='wizard-datatable' style='width:100%;'>";
str += "<div id='fresults' style='display:none'>  </div>";
if($.browser.msie == true)
str += "<div id='fsummary' style='width: 99%;'>";
else
str += "<div id='fsummary' style='width: 99%;'>";
str += "<table border=0 cellspacing=0 cellpadding=0 width=100%>";
str += "<tr><td width=50% id='fsumtitle'>";
var now = new Date();
var datestr = now.toDateString();
var timestr = now.toLocaleTimeString();
str += ""+finishPageTitle+" </td><td style='width:30%' id='fsumdate'>"+timestr + "," +  datestr;
str += "</td><td id='fsumlogo' align='right'>";
if(!oem_shortname.toLowerCase().match("dell")){
str += "<img src='/images/arubalogo.gif' width='122px' height='28px'/>";
}
str += "</td> </tr>";
str += "<tr><td class='final_finish_header_top_border' colspan='3'>&nbsp;</td></tr>";
var i=0;
if(SetupWizard.en_task_list["config_rnprofile"]) {
str +="<tr valign='top'align ='left'>";
str +="<td colspan=3 class='finalcompletedsubtask' width='32%'>";
str +="<div class='finalcompletedtask'><table cellpadding =0 cellspacing = 0 border =0 width=100% height=100% ><tr><td class='finalcompletedtasknum' style='text-align:center'>1</td>";
str +="<td class='completedtask finalcompletedtask'>";
str+=WebUtil.getChildNodes(SetupWizard.menuData[0])[0].getAttribute("title");
str +="</td></tr></table></div>"
if(SetupWizard.currTaskID >= i)
str +="<div style='padding-top:5px;float:left'>"+this.getSummary(this.getTaskId("config_rnprofile"))+"</div></td>";
str +="</tr>";
}
if(SetupWizard.en_task_list["config_rnpnodes"]) {
str +="<tr valign='top'align ='left'>";
str +="<td colspan=3 class='finalcompletedsubtask' width='32%'>";
str +="<div class='finalcompletedtask'><table cellpadding =0 cellspacing = 0 border =0 width=100% height=100% ><tr><td class='finalcompletedtasknum' style='text-align:center'>2</td>";
str +="<td class='completedtask finalcompletedtask'>";
str+=WebUtil.getChildNodes(SetupWizard.menuData[1])[0].getAttribute("title");
str +="</td></tr></table></div>"
if(SetupWizard.currTaskID >= i)
str +="<div style='padding-top:5px;float:left'>"+this.getSummary(this.getTaskId("config_rnpnodes"))+"</div></td>";
str +="</tr>";
}
str += "<tr><td id='init_ff_page' height='13px' colspan='5'></td></tr></table>";
str += "</div>";
if (isfactoryDefault) {
var finalFinishNode = SetupWizard.menuXMLDoc.getElementsByTagName('final_finish_bottom')[0];
str += "<div id='status_box'></div>";
}
str += "</div>";
return  str;
}
this.getTaskId = function(taskname) {
var id = -1;
for(var i=0; i<SetupWizard.menuData.length; i++) {
var cnode = WebUtil.getChildNodes(SetupWizard.menuData[i])[0].tagName;
if(cnode == taskname)
return i;
}
return id;
}
this.validate = function(){
return true;
}
this.writeDataXML = function() {}
this.summary = function(){
return "";
}
}
