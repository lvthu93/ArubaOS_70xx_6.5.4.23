function final_finish(){
this.configwlan=SetupWizard.getDataNode("config_wlan");
this.configwiredlan=SetupWizard.getDataNode("config_wiredlan");
this.layoutsummary = function (sTitle, content) {
var str = "";
if($.browser.msie == true) {
str += "<li style='line-height: 25px;'>";
} else {
str += "<li style='line-height: 20px;'>";
}
if (SetupWizard.deploy == "remote") {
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
} else {
str += "<span class='finalcompletedsubtask'><b>";
str += sTitle + "</b></span><br />";
str += "<span class='finalsummary'>";
str += content;
str += "</span><br />";
str += "<span class='finalsummary'></span>";
}
str += "</li>";
return str;
}
this.getSummary = function(tasknum, grpnode) {
var subtaskList = SetupWizard.getSubtaskLists(tasknum);
var str = "", si=0, i=0, nvp="", sid=0, wzid=1; var ssid;
if(this.getTaskId("config_wlan") == tasknum) {
var wlannode=null;
var wlans = [];
if (grpnode) {
var j=0;
while (wlannvp=SetupWizard.getRowDataValue(j++, "wlans", grpnode)) {
var found = false;
var wlan = null;
var m=0;
while (wlan = SetupWizard.getRowData(m, "wlans", this.configwlan)) {
ssid = SetupWizard.getDataValue("ssid", wlan);
if (ssid == wlannvp["wlan_name"]) {
found = true;
break;
}
m++;
}
if (found) {
wlans.push(SetupWizard.getRowData(m, "wlans", this.configwlan));
}
}
} else {
wlannode=SDModel.workflowNode.getElementsByTagName("wlans")[0];
wlans = WebUtil.getChildNodes(wlannode);
}
if (wlans!=null && wlans.length>0) {
if (SetupWizard.deploy == "remote") {
str +="<div class='finalcompletedtask'><table cellpadding =0 cellspacing = 0 border =0 width=100% height=100% ><tr><td class='finalcompletedtasknum' style='text-align:center'>"+(tasknum+1)+"</td>";
str +="<td class='completedtask finalcompletedtask'>";
str+=WebUtil.getChildNodes(SetupWizard.menuData[tasknum])[0].getAttribute("title");
str+="</td></tr></table> </div>"
}
for(var wctr=0;wctr<wlans.length;wctr++) {
if(wlans[wctr].nodeType != 1) continue;
var nvp = wlans[wctr];
if(isfactoryDefault && nvp.getAttribute("flag") == "delete") continue;
var oper = "";
if(nvp.getAttribute("flag") == "delete") {
oper = "Deleted";
} else if(nvp.getAttribute("flag") == "add"){
oper = "Created";
} else {
oper = "Modified";
}
if (wzid > 1) {
str += "<div class='final_finish_bottom_border' style='width: 500px; margin-bottom: 20px;'></div>";
}
str += "<table border=0 cellspacing=0 cellpadding=0 width=100%><tr>"
+ "<td class='finalcompletedsubtask' style='padding-left:10px;padding-right:10px;'>"
+ "<div class='final_finish_bottom_border'><span style=\"float: left;\">WLAN " + wzid
+ "</span> <span style=\"float: right; font-style: italic;\">(" + oper
+ ")</span></div></td></tr><tr><td height='5px'></td></tr></table>";
var extr = "";
if(oper == "Deleted") extr = "list-style-image:url(\"/images/wizard-grey-bullet.gif\")";
str += "<ul style='padding-top:0px;margin:0px;margin-left:25px;padding-left:0px;" + extr +"'>";
for(si=0; si<subtaskList.length; si++) {
var subtaskCnodes = WebUtil.getChildNodes(subtaskList[si]);
for(i=0; i<subtaskCnodes.length; i++) {
if(subtaskCnodes[i].tagName.match("finish")) continue;
var sTitle = subtaskCnodes[i].attributes[0].nodeValue;
var func = eval("new "+subtaskCnodes[i].attributes[1].nodeValue);
str += SetupWizard.layoutsummary(si+1, sTitle, func.summary(nvp));
}
}
wzid+=1;
str += "<div class='dividerLineFinalFinis'></div>";
str += "</ul>";
}
}
} else if(this.getTaskId("config_wiredlan") == tasknum) {
var wlannode=null;
var wlans = [];
if (grpnode) {
var j=0;
var m=0;
while (wlannvp=SetupWizard.getRowDataValue(j++, "wiredlans", grpnode)) {
var found = false;
while (nvp = SetupWizard.getRowDataValue(m, "wiredlans", this.configwiredlan)) {
wiredid = nvp["wiredid"];
if (wiredid == wlannvp["wiredlan_name"]) {
found = true;
break;
}
m++;
}
if (found) {
wlans.push(SetupWizard.getRowData(m, "wiredlans", this.configwiredlan));
}
}
} else {
wlannode=SDModel.workflowNode.getElementsByTagName("wiredlans")[0];
wlans = WebUtil.getChildNodes(wlannode);
}
if (wlans!=null && wlans.length>0) {
str +="<div class='finalcompletedtask'><table cellpadding =0 cellspacing = 0 border =0 width=100% height=100% ><tr><td class='finalcompletedtasknum' style='text-align:center'>"+(tasknum+1)+"</td>";
str +="<td class='completedtask finalcompletedtask'>";
str+=WebUtil.getChildNodes(SetupWizard.menuData[tasknum])[0].getAttribute("title");
str+="</td></tr></table> </div>"
for(var wctr=0;wctr<wlans.length;wctr++) {
if(wlans[wctr].nodeType != 1) continue;
var nvp = wlans[wctr];
if(isfactoryDefault && nvp.getAttribute("flag") == "delete") continue;
var oper = "";
if(nvp.getAttribute("flag") == "delete") {
oper = "Deleted";
} else if(nvp.getAttribute("flag") == "add"){
oper = "Created";
} else {
oper = "Modified";
}
if (wzid > 1) {
str += "<div class='final_finish_bottom_border' style='width: 500px; margin-bottom: 20px;'/>";
}
str += "<table border=0 cellspacing=0 cellpadding=0 width=100%><tr>"
+ "<td class='finalcompletedsubtask' style='padding-left:10px;padding-right:10px;'>"
+ "<div class='final_finish_bottom_border'><span style=\"float: left;\">Wired LAN "
+ wzid + "</span> <span style=\"float: right; font-style: italic;\">(" + oper
+ ")</span></div></td></tr><tr><td height='5px'></td></tr></table>";
var extr = "";
if(oper == "Deleted") extr = "list-style-image:url(\"/images/wizard-grey-bullet.gif\")";
}
}
} else if(this.getTaskId("config_raps") == tasknum) {
var wlannode=null;
var wlans = [];
if (grpnode) {
var j=0;
var m=0;
var grpname = SetupWizard.getDataValue("grpname", grpnode);
var found = false;
while (rapnvp=SetupWizard.getRowDataValue(j, "raps", this.configrap)) {
if (grpname == rapnvp["groupname"]) {
wlans.push(SetupWizard.getRowData(j, "raps", this.configrap));
}
j++;
}
} else {
wlannode=SDModel.workflowNode.getElementsByTagName("wiredlans")[0];
wlans = WebUtil.getChildNodes(wlannode);
}
if (wlans!=null && wlans.length>0) {
str +="<div class='finalcompletedtask'><table cellpadding =0 cellspacing = 0 border =0 width=100% height=100% ><tr><td class='finalcompletedtasknum' style='text-align:center'>"+(tasknum+1)+"</td>";
str +="<td class='completedtask finalcompletedtask'>";
str+=WebUtil.getChildNodes(SetupWizard.menuData[tasknum])[0].getAttribute("title");
str+="</td></tr></table> </div>"
for(var wctr=0;wctr<wlans.length;wctr++) {
if(wlans[wctr].nodeType != 1) continue;
var nvp = wlans[wctr];
if(isfactoryDefault && nvp.getAttribute("flag") == "delete") continue;
var oper = "";
if(nvp.getAttribute("flag") == "delete") {
oper = "Deleted";
} else if(nvp.getAttribute("flag") == "add"){
oper = "Created";
} else {
oper = "Modified";
}
if (wzid > 1) {
str += "<div class='final_finish_bottom_border' style='width: 500px; margin-bottom: 20px;'/>";
}
str += "<table border=0 cellspacing=0 cellpadding=0 width=100%><tr>"
+ "<td class='finalcompletedsubtask' style='padding-left:10px;padding-right:10px;'>"
+ "<div class='final_finish_bottom_border'><span style=\"float: left;\">RAP Set " + wzid
+ "</span> <span style=\"float: right; font-style: italic;\">(" + oper
+ ")</span></div></td></tr><tr><td height='5px'></td></tr></table>";
var extr = "";
if(oper == "Deleted") extr = "list-style-image:url(\"/images/wizard-grey-bullet.gif\")";
str += "<ul style='padding-top:0px;margin:0px;margin-left:25px;padding-left:0px;" + extr +"'>";
for(si=0; si<subtaskList.length; si++) {
var subtaskCnodes = WebUtil.getChildNodes(subtaskList[si]);
for(i=0; i<subtaskCnodes.length; i++) {
if(subtaskCnodes[i].tagName.match("finish")) continue;
var sTitle = subtaskCnodes[i].attributes[0].nodeValue;
var func = eval("new "+subtaskCnodes[i].attributes[1].nodeValue);
str += SetupWizard.layoutsummary(si+1, sTitle, func.summary(nvp));
}
}
wzid+=1;
str += "</ul>";
}
}
} else if(this.getTaskId("config_apgroup") == tasknum) {
var grpnode=null;
grpnode=SDModel.workflowNode.getElementsByTagName("apgroups")[0];
grps = WebUtil.getChildNodes(grpnode);
if (grps!=null && grps.length>0) {
str +="<div class='finalcompletedtask'><table cellpadding =0 cellspacing = 0 border =0 width=100% height=100% ><tr><td class='finalcompletedtasknum' style='text-align:center'>"+(tasknum+1)+"</td>";
str +="<td class='completedtask finalcompletedtask'>";
str+=WebUtil.getChildNodes(SetupWizard.menuData[tasknum])[0].getAttribute("title");
str+="</td></tr></table> </div>"
for(var wctr=0;wctr<grps.length;wctr++) {
if(grps[wctr].nodeType != 1) continue;
var nvp = grps[wctr];
if(isfactoryDefault && nvp.getAttribute("flag") == "delete") continue;
var oper = "";
if(nvp.getAttribute("flag") == "delete") {
oper = "Deleted";
} else if(nvp.getAttribute("flag") == "add"){
oper = "Created";
} else {
oper = "Modified";
}
str += "<table border=0 cellspacing=0 cellpadding=0 width=100%><tr>"
+ "<td class='finalcompletedsubtask' style='padding-left:10px;padding-right:10px;'>"
+ "<div class='final_finish_bottom_border'><span style=\"float: left;\">Group " + wzid
+ "</span> <span style=\"float: right; font-style: italic;\">"
+ "</span></div></td></tr><tr><td height='5px'></td></tr></table>";
var extr = "";
var extr = "";
if(oper == "Deleted") extr = "list-style-image:url(\"/images/wizard-grey-bullet.gif\")";
str += "<ul style='padding-top:0px;margin:0px;margin-left:25px;padding-left:0px;" + extr +"'>";
for(si=0; si<subtaskList.length; si++) {
var subtaskCnodes = WebUtil.getChildNodes(subtaskList[si]);
for(i=0; i<subtaskCnodes.length; i++) {
if(subtaskCnodes[i].tagName.match("finish")) continue;
var sTitle = subtaskCnodes[i].attributes[0].nodeValue;
var func = eval("new "+subtaskCnodes[i].attributes[1].nodeValue);
str += SetupWizard.layoutsummary(si+1, sTitle, func.summary(nvp));
}
}
wzid+=1;
str += "<div class='dividerLineFinalFinis'></div>";
str += "</ul>";
}
for (var ti = 1; ti <= 5; ti++) {
if (this.getTaskId("config_wlan") == tasknum + ti
|| this.getTaskId("config_wiredlan") == tasknum + ti
|| this.getTaskId("config_raps") == tasknum + ti) {
str += this.getSummary(tasknum + ti, grps[wctr]);
} else {
break;
}
}
}
} else {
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
}
return str;
}
this.init=function(){
var str= "";
SetupWizard.run_command = true;
var panel= document.getElementById('panel');
panel.style.backgroundColor='#eff2f4';
if (SetupWizard.currTaskID != SetupWizard.menuData.length-1 && (SetupWizard.subtaskTagname.nodeName != "config_wiredlan_finish")){
SetupWizard.setMainHeader()
if(SetupWizard.deploy != 'remote')
str += SetupWizard.getHeader();
}
var i=0;
var nvp=null;
var vlan1 = "127.0.0.1";
var UpdatedVlanRow_ff = SetupWizard.getUpdatedVlanRow();
for(var a2=0;a2<UpdatedVlanRow_ff.length;a2++){
if(UpdatedVlanRow_ff[a2].childNodes[0].hasChildNodes()){
if (UpdatedVlanRow_ff[a2].childNodes[0].firstChild.nodeValue=="1") {
vlan1 = UpdatedVlanRow_ff[a2].childNodes[4].hasChildNodes() ? UpdatedVlanRow_ff[a2].childNodes[4].firstChild.nodeValue : "";
break;
}
}
}
var finalFinishNode ="";
if (isfactoryDefault) {
finalFinishNode = SetupWizard.menuXMLDoc.getElementsByTagName('final_finish_top')[0];
}
if(isfactoryDefault){
var deployModeRadio = document.getElementsByName("masterdeploymode");
for (var j = 0; j < deployModeRadio.length; j++) {
if (deployModeRadio[j].checked) {
var deployMode = deployModeRadio[j].value;
break;
}
}
if(deployMode == 'campuswlans')
var finishPageTitle = 'Campus WLAN Wizard Configuration Summary';
else if(deployMode == 'remoteaccesspoints')
var finishPageTitle = 'Remote Access Points Wizard Configuration Summary';
}
else{
if(SetupWizard.deploy == 'remote' )
var finishPageTitle = 'Remote Access Points Wizard Configuration Summary';
else
var finishPageTitle = 'Campus WLAN Wizard Configuration Summary';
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
if(SetupWizard.en_task_list["config_controller"]) {
str +="<tr valign='top'align ='left'>";
str +="<td colspan=3 class='finalcompletedsubtask' width='32%'>";
str +="<div class='finalcompletedtask'><table cellpadding =0 cellspacing = 0 border =0 width=100% height=100% ><tr><td class='finalcompletedtasknum' style='text-align:center'>1</td>";
str +="<td class='completedtask finalcompletedtask'>";
str+=WebUtil.getChildNodes(SetupWizard.menuData[i])[0].getAttribute("title");
str +="</td></tr></table></div>"
if(SetupWizard.currTaskID >= i)
str +="<div style='padding-top:5px;float:left'>"+this.getSummary(this.getTaskId("config_controller"))+"</div></td>";
str +="</tr>";
}
if(SetupWizard.en_task_list["config_rap_controller"]) {
str +="<tr valign='top'align ='left'>";
str +="<td colspan=3 class='finalcompletedsubtask' width='32%'>";
str +="<div class='finalcompletedtask'><table cellpadding =0 cellspacing = 0 border =0 width=100% height=100% ><tr><td class='finalcompletedtasknum' style='text-align:center'>1</td>";
str +="<td class='completedtask finalcompletedtask'>";
str+=WebUtil.getChildNodes(SetupWizard.menuData[i])[0].getAttribute("title");
str +="</td></tr></table></div>"
if(SetupWizard.currTaskID >= i)
str +="<div style='padding-top:5px;float:left'>"+this.getSummary(this.getTaskId("config_rap_controller"))+"</div></td>";
str +="</tr>";
}
if(SetupWizard.en_task_list["config_wlan"] && !SetupWizard.en_task_list["config_wiredlan"]) {
str +="<tr valign='top'align ='left'>";
str +="<td colspan=3 class='finalcompletedsubtask' width='32%'>";
if(SetupWizard.currTaskID >= i)
str +="<div style='padding-top:5px;float:left'>"+this.getSummary(this.getTaskId("config_wlan"))+"</div></td>";
str +="</tr>";
}
if(SetupWizard.en_task_list["config_apgroup"] && SetupWizard.getDataValue("mode") != "local") {
str +="<tr valign='top'align ='left'>";
if (isfactoryDefault) {
str +="<td colspan=3 class='finalcompletedsubtask' width='100%'>";
if(SetupWizard.currTaskID >= this.getTaskId("config_apgroup"))
str +="<div style='padding-top:5px;float:left;width:100%;'>"+this.getSummary(this.getTaskId("config_apgroup"))+"</div></td>";
} else {
i = 1;
str +="<td colspan=3 width ='100%'>"+this.getSummary(i)+"</td>";
}
str +="</tr>";
}
if(SetupWizard.en_task_list["config_ap"]) {
str +="<tr valign='top'align ='left'>";
if (isfactoryDefault) {
i=2;
str +="<td colspan=3 class='finalcompletedsubtask' width='32%'>";
str +="<div class='finalcompletedtask'><table cellpadding =0 cellspacing = 0 border =0 width=100% height=100% ><tr><td class='finalcompletedtasknum' style='text-align:center'>"+(this.getTaskId('config_ap')+1)+"</td>";
str +="<td class='completedtask finalcompletedtask'>";
str+=WebUtil.getChildNodes(SetupWizard.menuData[this.getTaskId("config_ap")])[0].getAttribute("title");
str+="</td></tr></table> </div>"
if(SetupWizard.currTaskID >= i)
str +="<div style='padding-top:5px;float:left'>"+this.getSummary(this.getTaskId("config_ap"))+"</div></td>";
} else {
}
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
