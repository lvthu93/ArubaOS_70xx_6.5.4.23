function welcome(){
this.htmlStr = null;
this.init = function(){
var str = "<h3>Welcome to the Mobility Controller Setup Wizard</h3>'"
str += "<hr>";
str += "<p> This wizard will guide you through the steps to configure this Aruba Mobility Controller and make it operational. </p>";
str +="<p> There are three high-level tasks: configuring the controller (required), installing licenses (optional), and configuring WLANs (optional)</p>";
str +="<p> The process should take from 5 minutes to 30 minutes, depending on the optional tasks you choose to perform. </p>";
str +="<p> After you have completed this Wizard, the controller will automatically reboot and become operational.</p>";
str += "<p> Before you begin, you can see a <a href='#' onclick='SetupWizard.currPanelFunc.showInfoList()'>checklist of minimum info</a> you will need, or explore <a href='#'>preview & help for each step</a>.</p>";
str += "<p>Click the <b>Begin</b> button at lower right when ready.</p>";
str += "<hr>";
str += "<div id = 'info_list' style='display:none'>";
str += "You will need to supply the following required information to complete the Wizard:";
str += "<ul list-style-image: url('images/list_arrow.jpg')>";
str += "<li>Name for this controller </li>";
str +="<li>Password for admin user and for enable mode access</li>";
str +="<li>Shared key for communication with local controllers (if configuring this controller as the master in a multi-controller deployment)</li>";
str +="<li>Shared key and IP address of master (if configuring this controller as the master in a multi-controller deployment)</li>";
str +="<li>IP address and netmask for at least 1 VLAN</li>";
str +="Optional information includes:";
str +="<li>Keys for software licenses, obtainable from <a href=’https://licensing.arubanetworks.com’> https://licensing.arubanetworks.com </a></li>";
str +="<li>SSID for each WLAN you wish to create</li>";
str +="<li>Name, IP address and shared key for any authentication servers you wish to configure</li>";
str +="<li>Logo and terms of usage text if configuring a captive portal</li><ul>";
str +="</div>";
str +="<input type = 'button' value =' Begin'  >";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
}
this.showInfoList = function(){
document.getElementById('info_list').style.display ='block';
}
this.validate = function(){
return true;
}
this.writeDataXML = function(){
}
this.summary = function(){
return "";
}
}
