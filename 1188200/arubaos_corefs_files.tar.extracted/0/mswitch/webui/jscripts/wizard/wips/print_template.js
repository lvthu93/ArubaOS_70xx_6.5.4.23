function wips_printPage () {
this.printNode = function (title, value, style) {
if (typeof(style)=='undefined') style='default_node';
if (typeof(value)!='undefined' && value.length > 0)
printPage.document.write("<tr class='" + style + "'><td>"+title + ": </td><td>" + value + "</td></tr>");
}
this.printNodeTitle = function (title, value, style) {
if (typeof(style)=='undefined') style='default_node_title';
if (typeof(value)!='undefined')
if (value.length==0) printPage.document.write("<tr class='" + style + "'><td colspan = 2>"+title + ":</td></tr>");
else printPage.document.write("<tr class='" + style + "'><td>"+title + ":</td><td> " + value + "</td></tr>");
}
this.nodeStart = function (style) {
if (typeof(style)=='undefined') style='default_table_node';
printPage.document.write("<table class='" + style + "'>");
}
this.nodeEnd = function () {
printPage.document.write("</table><br />");
}
this.printHTML = function (value) {
printPage.document.write(value);
}
var branch = WIPS.Page.getMenuBranch();
var data = storage.getStorage();
var num = data['rows'].length;
var logo = WIPS.Page.getCompanyData();
var printPage = window.open("","displayWindow","scrollbars,resizable=yes,width=600,height=400");
printPage.document.open();
this.printHTML("<html><head><title>AP Wizard Summary");
this.printHTML("</title><link rel='stylesheet' type='text/css' href='/clilib/apwizard_print.css' /></head><body>");
this.printHTML("<table width='100%'><tr><td><span class='page_title'>AP Configuration Report</span></td><td><img class='right' src='"+logo.img+"' /></td></tr></table><hr />");
this.printHTML("The AP Configuration Wizard has been completed for "+ num +" APs as summarized below, and the APs will be configured as soon as the <span class='highlight_text'>Configure APs Now</span> button is pressed. <br /><br />");
this.nodeStart();
this.printNode('Date & Time',Date(),'general');
this.printNode('# of APs', num.toString() ,'general');
this.printNode('Deployment Type',branch,'general');
this.nodeEnd();
if (branch.toLowerCase() == 'mesh' || branch.toLowerCase() == 'remote_mesh') {
this.nodeStart();
this.printNodeTitle('Cluster Profile fo AP Group ' + data['rows'][0]['ap_group'],'','general');
this.printNode('Name' ,data['mesh']['cluster_profile'],'general');
this.printNode('Cluster Name' ,data['mesh']['cluster_name'],'general');
this.printNode('Backhaul via' ,data['mesh']['backhaul_via'],'general');
this.printNode('Encryption' ,data['mesh']['encryption'],'general');
this.nodeEnd();
this.nodeStart();
this.printNodeTitle('Radio Profile fo AP Group ' + data['rows'][0]['ap_group'],'','general');
this.printNode('Name' ,data['mesh']['radio_profile'],'general');
this.printNode('802.11a transmit rates' ,data['mesh']['a_rates'],'general');
this.printNode('802.11g transmit rates' ,data['mesh']['g_rates'],'general');
this.printNode('Transmit power' ,data['mesh']['transmit_power'],'general');
this.printNode('RTS threshold' ,data['mesh']['rts_threshold'],'general');
this.printNode('Retry limit' ,data['mesh']['retry_limit'],'general');
this.nodeEnd();
}
for (var i=0; i<num; i++) {
this.printHTML("<br />");
this.printHTML("<table class='ap_name'><tr><td class='ap_number'>" + (i+1) + '.</td><td><img src="../images/apwizard_ap-icon.gif" /></td><td>' + data['rows'][i]['name'] + '</td></tr></table>');
this.nodeStart();
this.printNode('Model',data['rows'][i]['model']);
this.printNode('Mac',data['rows'][i]['mac']);
this.printNode('AP Group',data['rows'][i]['ap_group']);
this.printNode('Controller',data['forAllDiscovery']);
this.printNode('Mesh Role',data['rows'][i]['mesh_role']);
this.nodeEnd();
this.nodeStart();
this.printNodeTitle('IP','');
this.printNode('IP type',data['rows'][i]['ap_setting']);
this.printNode('IP Address',data['rows'][i]['ipaddress']);
this.printNode('Netmask',data['rows'][i]['netmask']);
this.printNode('Gateway',data['rows'][i]['gateway']);
this.printNode('DNS Server',data['rows'][i]['dns_server']);
this.nodeEnd();
this.nodeStart();
this.printNodeTitle('Antenna','');
this.printNode('Type',data['rows'][i]['antenna']);
this.printNode('External Type',data['rows'][i]['external_antenna_type']);
this.printNode('Port (a)',data['rows'][i]['a_antenna_num']);
this.printNode('Gain (a)',data['rows'][i]['a_antenna_gain']);
this.printNode('Port (g)',data['rows'][i]['g_antenna_num']);
this.printNode('Gain (g)',data['rows'][i]['g_antenna_gain']);
this.nodeEnd()
if (typeof(data['rows'][i]['latitude'])!='undefined') {
this.nodeStart()
this.printNodeTitle('Outdoor','');
this.printNode('Latitude',data['rows'][i]['latitude']);
this.printNode('Longitude',data['rows'][i]['longitude']);
this.printNode('Altitude',data['rows'][i]['altitude']);
if (typeof(data['rows'][i]['a_bearing'])!='undefined' && data['rows'][i]['a_bearing'].length > 0)  {
var bearing_a = "Bearing: "+ data['rows'][i]['a_bearing'];
if (typeof(data['rows'][i]['a_tilt_angle'])!='undefined' && data['rows'][i]['a_tilt_angle'].length > 0) bearing_a+=", Tilt: " + data['rows'][i]['a_tilt_angle'];
} else bearing_a ='';
this.printNode('Orientation (a)', bearing_a);
if (typeof(data['rows'][i]['g_bearing'])!='undefined' && data['rows'][i]['g_bearing'].length > 0)  {
var bearing_g = "Bearing: "+ data['rows'][i]['g_bearing'];
if (typeof(data['rows'][i]['g_tilt_angle'])!='undefined' && data['rows'][i]['g_tilt_angle'].length > 0) bearing_g+=", Tilt: " + data['rows'][i]['g_tilt_angle'];
} else bearing_g =''
this.printNode('Orientation (g)',bearing_g);
this.nodeEnd()
}
if (branch.toLowerCase() == 'remote' || branch.toLowerCase() == 'remote_mesh') {
this.nodeStart()
this.printNodeTitle('Remote Credentials','');
this.printNode('Username',data['rows'][i]['remoteUsername']);
this.printNode('Username',data['rows'][i]['uname-p8']);
if (typeof(data['rows'][i]['remotePassword'])!='undefined' || typeof(data['rows'][i]['passwd-p8'])!='undefined') this.printNode('Password','******');
this.printNode('IKE pre-shared key',data['IKEPSK']);
this.printNode('IP Address',data['hostIP']);
this.nodeEnd()
}
}
this.printHTML("</body></html>");
printPage.document.close();
printPage.focus();
printPage.print();
};
