function TabView()
{
var htmlContent;
var tabLength;
var activeTabId;
this.setTitle=function(titles,html,contents)
{
tabLength=titles.length;
htmlContent="<div id='tab-title' class='content-tabs'><div class='left'><ul>";
htmlContent+="<li "+" onclick='tabView.makeActive(0)'"+"><a class='leftselected' id='tab0'>"+titles[0]+"</a></li>";
for( var i=1;i<titles.length;i++)
{
htmlContent+="<li "+" onclick='tabView.makeActive("+i+")'"+"><a id='tab"+i+"'>"+titles[i]+"</a></li>";
}
htmlContent+="</ul></div>";
if(html !=null &&  html!="")
htmlContent+="<div class='right' id='righttab'>"+html+"</div>";
htmlContent+="</div><div id='tab-content'>";
for(var j=0;j<contents.length;j++)
{
htmlContent+="<div id='gctabview"+j+"'>"+contents[j]+"</div>";
}
htmlContent+="</div>";
}
this.makeActive=function(tabId)
{
activeTabId=tabId;
var preview=document.getElementById("righttab");
if(tabId==2)
{
preview.style.visibility="hidden";
}
else
{
preview.style.visibility="visible";
}
for(var i=0;i<tabLength;i++)
{
if(i!=tabId)
{
if(i!=0)
document.getElementById("tab"+i).className = "";
else
document.getElementById("tab"+i).className = "left";
}
else
{
if(i!=0)
document.getElementById("tab"+i).className ="selected";
else
document.getElementById("tab"+i).className = "leftselected";
}
}
for(var j=0;j<tabLength;j++)
{
var tdDiv=document.getElementById("gctabview"+j);
if(j==tabId)
{
tdDiv.style.visibility="visible";
tdDiv.style.display="";
}
else
{
tdDiv.style.visibility="hidden";
tdDiv.style.display="none";
}
}
}
this.getHtml=function()
{
return htmlContent;
}
this.setSize=function(w,h)
{
var titleDiv=document.getElementById("tab-title")
titleDiv.style.width=w;
var contentDiv=document.getElementById("tab-content")
contentDiv.style.width=w;
var contentDiv=document.getElementById("tab-content")
contentDiv.style.height=w;
}
this.getActiveTab=function()
{
return activeTabId;
}
}
var tabView=new TabView();
