function DataGrid()
{
var htmlStr;
var tableId;
var colFormat;
this.setData=function(id,tbTitle,header,lens,format,attribs,rows,superheader,superCol)
{
tableId=id;
colFormat=format;
htmlStr="<table class='configTB'"+"' cellspacing='0'>";
htmlStr+="<thead><tr><td class='table-title' colspan='"+header.length+"'><span class='table-title-str'>"+tbTitle+"</span></td></tr></thead>";
htmlStr+="<tbody><tr>";
if(superheader!=null)
{
for(var i=0;i<superheader.length;i++)
{
if(superheader[i]=="")
htmlStr+="<td class='tbHeader' colspan='"+superCol[i]+"'>"+superheader[i]+"</td>";
else
htmlStr+="<td class='tbHeader' align='center' style='border-bottom:1px solid #FFFFFF;'  colspan='"+superCol[i]+"'>"+superheader[i]+"</td>";
}
htmlStr+="</tr><tr>";
}
for(var i=0;i<header.length;i++)
{
htmlStr+="<td class='tbHeader' style='width:"+lens[i]+"px'"+">"+header[i]+"</td>";
}
htmlStr+="</tr>";
htmlStr+="<tr><td colspan='"+header.length+"'>"+"<div id='"+id+"Div"+"'>";
htmlStr+="<table class='configTB zebrastrip' id='"+id+"'> <tbody>";
var attribute=attribs[0];
for(var i=0;i<rows.length;i++)
{
var row=rows[i];
var type=row.type;
var isDetailChecked=true;
if(type =="title")
{
className="title"
}
else
{
className="data";
}
htmlStr+="<tr class='"+className+"'>";
for(var j=0;j<format.length;j++)
{
attribute=attribs[j+1];
var value=row[attribute];
var w=(lens[j]);
var tdStr="";
var clickF="dataGrid"+".click("+i+","+j+");"
var onChangeF="dataGrid"+".labelOnChange("+i+");"
var align="left";
if(format[j]=="text")
{
tdStr=value;
}
if(format[j]=="text_edit")
{
tdStr="<input class='"+className+"' "+"type='text' value='"+value+"' onChange="+"'"+onChangeF+"'/>";
}
else if(format[j]=="checkbox")
{
var clickCBF="dataGrid"+".clickCheckBox("+i+","+j+");"
var hexValue=parseInt(value,16);
var visible=hexValue & 0x100;
var checked= hexValue & 0x010;
var ro=hexValue &0x001;
var checkedStr="checked";
align="center";
if(checked ==0)
{
checkedStr="";
if(j==2)
isDetailChecked=false;
}
if(visible==0)
{
tdStr="";
}
else
{
if(ro==0)
{
if(isDetailChecked==false &&j==3)
tdStr="<input type='checkbox' class='tbCheckbox' "+checkedStr+"disabled='true'"+"style='visibility:hidden'"+" onclick='"+clickCBF+"'/>";
else
tdStr="<input type='checkbox' class='tbCheckbox' "+checkedStr+" onclick='"+clickCBF+"'/>";
}
else
{
tdStr="<img src='/images/table-checkmark.gif'/>";
}
}
}
htmlStr+="<td class='"+attribute+"' align='"+align+"' style='width:"+w+"px'>"+tdStr+"</td>";
}
htmlStr+="</tr>"
}
htmlStr+="</tbody></table></div></tbody></table>";
}
this.getTableId=function()
{
return tableId;
}
this.getHtml=function()
{
return htmlStr;
}
this.postprocess=function(arr)
{
}
};
var dataGrid=new DataGrid();
