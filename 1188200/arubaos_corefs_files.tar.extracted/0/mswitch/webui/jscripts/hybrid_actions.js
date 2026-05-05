function HybridFileManagement()
{
this.htmltext=null;
this.firstscreenselection=null;
this.deletefile=function()
{
ArciNavList.setActive('HybridManage');
this.htmltext="<h2 class='sectiontitle'> <em> Hybrid &gt; </em> Manage Files</h2>";
this.htmltext+=" <div class='genericcontainer'> <div class='containerheader' align='left'><h3>File List</h3></div>";
var xDoc = WebUtil.execXml ("/screens/hybrid/hybrid_list.xml");
if (xDoc != null)
var dataNode = WebUtil.getResult (xDoc);
var filelist = [];
var filelist1 = [];
if (!WebUtil.isError(dataNode))
{
var filelistvar=dataNode.getElementsByTagName("config");
if(filelistvar && filelistvar[0]) {
var filelistval= WebUtil.nodeToString(filelistvar[0]);
filelist=filelistval.split('\n');
}
var filelistvar=dataNode.getElementsByTagName("image");
if(filelistvar && filelistvar[0]) {
var filelistval= WebUtil.nodeToString(filelistvar[0]);
filelist1=filelistval.split('\n');
}
}
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'>";
var idis = "";
var ichk = "";
if (filelist.length <= 1) {
idis = "disabled";
} else {
ichk = "checked";
}
this.htmltext+= " <td ><input class='radiocheckbox' type='radio' name='fs' id='fselcon' "+ichk+" "+idis+">Hybrid Configs</td>";
this.htmltext+= " <td ><select name= 'fileflashselection' size ='5' "+idis+">";
for(var i=0; i<filelist.length-1 ; i++)
{
this.htmltext+="<option value='"+ filelist[i] + "'>" + filelist[i] + " </option>";
}
if (filelist.length <= 1) {
this.htmltext+="<option value='none'>No config files</option>";
}
this.htmltext+="</select></td></tr>";
this.htmltext+="<tr align='left'>";
idis = "";
ichk = "";
if (filelist1.length <= 1) {
idis = "disabled";
} else if (filelist.length <= 1) {
ichk = "checked";
}
this.htmltext+= " <td ><input class='radiocheckbox' type='radio' name='fs' id='fselimg' "+ichk+" "+idis+">Hybrid Images</td>";
this.htmltext+= " <td ><select name= 'fileflashselectioni' size ='5' "+idis+">";
for(var i=0; i<filelist1.length-1 ; i++)
{
this.htmltext+="<option value='"+ filelist1[i] + "'>" + filelist1[i] + " </option>";
}
if (filelist1.length <= 1) {
this.htmltext+="<option value='none'>No image files</option>";
}
this.htmltext+="</select></td></tr></table></div> <p> </p> <p> </p> ";
idis = "";
if (filelist1.length == 1 && filelist.length == 1) {
idis = "disabled";
}
this.htmltext+=" <input type='button' value='Delete' name='filefinish' class='button' onClick='HybridFileManagement.deletefilescreen()' "+idis+"> <p>" ;
this.htmltext+="<div id='status'> </div> ";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.sortOptions(document.getElementsByName("fileflashselection")[0]);
WebUtil.sortOptions(document.getElementsByName("fileflashselectioni")[0]);
WebUtil.stopWait();
}
this.deletefilescreen=function()
{
var folder= "config";
var flashfolder=document.getElementsByName('fs');
if(flashfolder[0].checked) {
this.flashfile=(document.getElementsByName('fileflashselection')[0]).value;
}
else {
this.flashfile=(document.getElementsByName('fileflashselectioni')[0]).value;
folder= "image";
}
if(this.flashfile=="")
{
return;
}
else
{
var answer = confirm ("Are you sure you want to delete the "+folder+" file "+this.flashfile+"?")
if (answer)
{
var xDoc = WebUtil.execXml ("/screens/hybrid/hybrid_delete.xml?"+ this.flashfile);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
return;
}
else
{
if(flashfolder[0].checked)
var exaddress=(document.getElementsByName('fileflashselection')[0]);
else
var exaddress=(document.getElementsByName('fileflashselectioni')[0]);
var elements = new Array();
for(var i=0;i<exaddress.options.length;i++)
{
if(!exaddress.options[i].selected)
{
elements[elements.length] = exaddress.options[i].value;
}
}
exaddress.options.length =0;
for(var j=0;j<elements.length;j++)
{
exaddress.options[exaddress.options.length] = new Option(elements[j],elements[j]);
}
window.location.reload();
}
}
}
}
this.getHeader = function(choice)
{
var choicefile="";
var choicecopy="";
var choicedelete="";
if(choice=="f")
choicefile=" class = active ";
else if(choice=="c")
choicecopy=" class=active "  ;
else
choicedelete=" class=active "  ;
tableHTML="<div id='tabscontainer'>";
tableHTML+="<ul id='tablist'>";
tableHTML+="<li><a href='javascript:void(HybridFileManagement.getHeaderHTML(0))'" + choicefile +"  >Copy Files</a></li>";
tableHTML+="<li><a href='javascript:void(HybridFileManagement.deletefile())'" + choicedelete + ">Delete Files</a></li>";
tableHTML+="</ul>";
return tableHTML;
}
this.cancel=function()
{
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=" ";
}
}
HybridFileManagement=new HybridFileManagement();
