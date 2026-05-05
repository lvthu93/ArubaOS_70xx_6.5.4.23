function group_controller(){
this.htmlStr = null;
this.getData= function(pWdlan){
this.apgrps=SetupWizard.getRowData(SetupWizard.currentGroupIndex, "apgroups");
this.apgrps = (pWdlan)?pWdlan:this.apgrps;
this.controllersnd = SetupWizard.getDataNode("controllers", this.apgrps);
this.dataArr= new Array();
this.dataArr.push(SetupWizard.getDataValue("primary", this.controllersnd));
this.dataArr.push(SetupWizard.getDataValue("backup", this.controllersnd));
}
this.init= function(){
var apgrp=SetupWizard.getRowData(SetupWizard.currentGroupIndex, "apgroups");
var grpname = SetupWizard.getDataNode("grpname", apgrp);
this.mval = this.getMenuData();
this.getData();
var styleHeaderCellData = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;nowrap;"
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
str +="<table cellspacing='0' cellpadding='0' class='wizard-datatable'><tbody>";
str +="<tr height='25' class='"+styleHeaderCellData+"'>";
str +="<td><label class='alignlabel'>"+this.mval["grp_primary_text"]+"</label></td>";
str +="</tr>";
str +="<tr height='25' >";
str +="<td> <input class='next' type = 'text' value='"+this.dataArr[0]+"' name = 'ctrl_params' ></td>";
str +="</tr>";
str +="<tr height='25' class='"+styleHeaderCellData+"'>";
str +="<td><label class='alignlabel'>"+this.mval["grp_backup_text"]+"</label></td>";
str +="</tr>";
str +="<tr height='25' >";
str +="<td> <input class='next' type = 'text' value='"+this.dataArr[1]+"' name = 'ctrl_params' ></td>";
str +="</tr>";
str +="</tbody></table>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
}
this.validate= function(){
var vm= document.getElementsByName('ctrl_params')
var ctrl_params_tag = new Array('primary','backup');
var err;
for(var i=0; i < ctrl_params_tag.length;i++){
var vfunc=SetupWizard.getAttribute('vfunc',ctrl_params_tag[i]);
if(vm[i].value.length == 0)
break;
if (vfunc)
err=eval("WebUtil."+vfunc +"('"+vm[i].value+"')");
if(err!=""){
SetupWizard.errmsg(err,vm[i])
vm[i].select();
return false;
}
}
return true;
}
this.getMenuData = function() {
var i=0, node=null, keywords=null, msrc=SetupWizard.menuXMLDoc, menu = {};
keywords = new Array("grp_primary_text", "grp_backup_text");
for(i=0; i<keywords.length; i++) {
menu[keywords[i]] = SetupWizard.getMenuValue(keywords[i], msrc);
}
return menu;
}
this.summary = function(pWdlan){
this.getData(pWdlan);
var str ="";
if (this.dataArr[0].length > 0)
str ="Primary "+WebUtil.switchKeyword+": "+SetupWizard.capWords(this.dataArr[0]);
if (this.dataArr[1].length > 0)
str +="<br />Backup "+WebUtil.switchKeyword+": "+SetupWizard.capWords(this.dataArr[1]);
return str;
}
this.writeDataXML=function(){
SetupWizard.setDataValue("primary",document.getElementsByName('ctrl_params')[0].value, this.controllersnd)
SetupWizard.setDataValue("backup",document.getElementsByName('ctrl_params')[1].value, this.controllersnd)
}
}
