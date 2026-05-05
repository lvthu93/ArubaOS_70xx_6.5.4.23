function GuestProvHelp()
{
this.emailHelp=null;
this.pdHelp=null;
this.gfHelp=null;
this.init = function()
{
var hXML = WebUtil.execXml("/screens/wzxml/guestconfig-help.xml");
var v1=hXML.getElementsByTagName("gp");
this.gfHelp=hXML.getElementsByTagName("gp")[0].firstChild.nodeValue;
var v2=hXML.getElementsByTagName("pd");
this.pdHelp=hXML.getElementsByTagName("pd")[0].firstChild.nodeValue;
var v3=hXML.getElementsByTagName("email");
this.emailHelp=hXML.getElementsByTagName("email")[0].firstChild.nodeValue;
}
this.getFieldHelp=function()
{
return this.gfHelp;
}
this.getPageDesignHelp=function()
{
return this.pdHelp;
}
this.getEmailHelp=function()
{
return this.emailHelp;
}
}
var guestProvHelp=new GuestProvHelp();
guestProvHelp.init();
