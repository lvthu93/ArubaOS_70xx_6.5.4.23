function ProgressDialog()
{
this.str="";
this.newDiv= document.createElement('div');
this.newDiv.setAttribute('id','progDiag');
this.newDiv.style.display='none';
this.newDiv.style.position="absolute";
this.newDiv.style.zIndex=500;
this.posStyle="%";
this.setContent= function(title,content,imgUrl)
{
this.str = "<table class='progressstatusbox' cellpadding='0' cellspacing='0'><tbody>";
this.str += "<th>"+title+"</th>";
this.str += "<tr><td>"+content+"</td></tr>";
if(imgUrl == null)
imgUrl='/images/progress-animated.gif';
this.str += "<tr><td><img src='"+imgUrl+"' border='0' /></td></tr>";
this.str += "<tr><td>&nbsp;</td></tr>";
this.str += "</tbody></table>";
this.newDiv.innerHTML=this.str;
}
this.show=function (x,y,pStyle,z)
{
if(!document.getElementById("progDiag"))
document.body.appendChild(this.newDiv);
if(pStyle) this.posStyle=pStyle;
this.newDiv.style.left = x + this.posStyle;
this.newDiv.style.top = y+this.posStyle;
if(z)
this.newDiv.style.zIndex = z;
this.newDiv.style.display='';
}
this.hide=function()
{
this.newDiv.style.display='none';
}
}
var progDialog=new ProgressDialog();
