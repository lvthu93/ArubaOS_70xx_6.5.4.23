function rnpVpnInfo(selectedProfName) {
var dpdInfo = remoteNodeTablesData.vpnDpdData;
var ipsecInfo = remoteNodeTablesData.vpnIpsecMapobj;
var opt = remote_node_config.createProfileList(selectedProfName);
var serverCertArr = remote_node_config.getServerCert();
var trustedCaCertArr = remote_node_config.getTrustedCaCert();
this.editIpsecIndex = "";
this.deletedIpsecIndex = "";
var version = null;
var RemoteNodeDataVpn = "";
RemoteNodeDataVpn += "<table><tr><td>Branch Config Group</td><td><select id='profileList_VPN' onchange='remote_node_config.changeProfile(\"VPN\",this)'>" + opt + "</select></td></tr></table><br />";
RemoteNodeDataVpn += "<div class='genericcontainer' ><div class='containerheader' align='left'><h3>IPSec Maps</h3></div>";
RemoteNodeDataVpn += "<table class='datatable zebrastrip' cellspacing=0 cellpadding=10 id='rnpIpsecTable' >";
var ipsecTableHeader = "";
for (var ul = 0; ul < ipsecMapTableHeaderName.length; ul++) {
ipsecTableHeader += "<th align='left' width='12%'>" + ipsecMapTableHeaderName[ul] + "</th>";
}
RemoteNodeDataVpn += "<tr>" + ipsecTableHeader + "</tr>";
var ipsecMapRow = "";
var RowIdx = 1;
var tikSymbol = "<img src='/images/checkmark.jpg' />";
for (var t = 0; t < ipsecInfo.length; t++) {
if (ipsecInfo[t].dstNatType == "any") {
ipsecInfo[t].dstNat = ipsecInfo[t].dstSubnetMsk = "Any";
}
ipsecMapRow = "<tr class='pointRow' id='" + RowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"rnpIpsecTable\",event, \"ipsecMap\");'><td name='crypto_name'>" + ipsecInfo[t].name + "</td><td name='crypto_dstNat'>" + ipsecInfo[t].dstNat + "</td><td name='crypto_dstSubnetMsk'>" + ipsecInfo[t].dstSubnetMsk + "</td><td name='crypto_peerdataForTable'>" + ipsecInfo[t].peerdataForTable + "</td>";
ipsecMapRow += "<td style='display:none;' name='crypto_priority'>" + ipsecInfo[t].priority + "</td><td style='display:none;' name='crypto_status'>" + ipsecInfo[t].status + "</td><td style='display:none;' name='crypto_srcNat'>" + ipsecInfo[t].srcNat + "</td><td style='display:none;' name='crypto_srcSubnetMsk'>" + ipsecInfo[t].srcSubnetMsk + "</td><td style='display:none;' name='crypto_peerGateway'>" + ipsecInfo[t].peerGateway + "</td><td style='display:none;' name='crypto_peerCert'>" + ipsecInfo[t].peerCert + "</td><td style='display:none;' name='crypto_securityLifetimeSec'>" + ipsecInfo[t].securityLifetimeSec + "</td><td style='display:none;' name='crypto_securityLifetimeSecDef'>" + ipsecInfo[t].securityLifetimeSecDef + "</td><td style='display:none;' name='crypto_securityLifetimeKB'>" + ipsecInfo[t].securityLifetimeKB + "</td><td style='display:none;' name='crypto_securityLifetimeKBDef'>" + ipsecInfo[t].securityLifetimeKBDef + "</td>";
ipsecMapRow += "<td style='display:none;' name='crypto_version'>" + ipsecInfo[t].version + "</td><td style='display:none;' name='crypto_ikevPolicies'>" + ipsecInfo[t].ikevPolicies + "</td><td style='display:none;' name='crypto_vlan'>" + ipsecInfo[t].vlan + "</td><td style='display:none;' name='crypto_pfs'>" + ipsecInfo[t].pfs + "</td><td style='display:none;' name='crypto_preConnect'>" + ipsecInfo[t].preConnect + "</td><td style='display:none;' name='crypto_trustedTunnel'>" + ipsecInfo[t].trustedTunnel + "</td><td style='display:none;' name='crypto_enforceNatt'>" + ipsecInfo[t].enforceNatt + "</td>";
ipsecMapRow += "<td style='display:none;' name='crypto_transformSet'>" + ipsecInfo[t].transformSet + "</td><td style='display:none;' name='crypto_dynamicPeer'>" + ipsecInfo[t].dynamicPeer + "</td><td style='display:none;' name='crypto_dynamicPeerInit'>" + ipsecInfo[t].dynamicPeerInit + "</td><td style='display:none;' name='crypto_dynamicPeerInitFqdn'>" + ipsecInfo[t].dynamicPeerInitFqdn + "</td><td style='display:none;' name='crypto_dynamicPeerResp'>" + ipsecInfo[t].dynamicPeerResp + "</td><td style='display:none;' name='crypto_dynamicPeerRespFqdnAllPeer'>" + ipsecInfo[t].dynamicPeerRespFqdnAllPeer + "</td><td style='display:none;' name='crypto_dynamicPeerRespFqdnPerPeerId'>" + ipsecInfo[t].dynamicPeerRespFqdnPerPeerId + "</td>";
ipsecMapRow += "<td style='display:none;' name='crypto_dynamicPeerRespFqdnPerPeerIdFqdn'>" + ipsecInfo[t].dynamicPeerRespFqdnPerPeerIdFqdn + "</td><td style='display:none;' name='crypto_preSharedKeyStatus'>" + ipsecInfo[t].preSharedKeyStatus + "</td><td style='display:none;' name='crypto_preSharedKey'>" + ipsecInfo[t].preSharedKey + "</td><td style='display:none;' name='crypto_certificateStatus'>" + ipsecInfo[t].certificateStatus + "</td><td style='display:none;' name='crypto_serverCert'>" + ipsecInfo[t].serverCert + "</td><td style='display:none;' name='crypto_caCert'>" + ipsecInfo[t].caCert + "</td><td style='display:none;' name='crypto_srcNatType'>" + ipsecInfo[t].srcNatType + "</td><td style='display:none;' name='crypto_srcNatVlan'>" + ipsecInfo[t].srcNatVlan + "</td><td style='display:none;' name='crypto_ipcompression'>" + ipsecInfo[t].ipcompression + "</td><td style='display:none;' name='crypto_factoryCertAuth'>" + ipsecInfo[t].factoryCertAuth + "</td><td style='display:none' name='crypto_dstNatType'>" + ipsecInfo[t].dstNatType + "</td></tr>";
RemoteNodeDataVpn += ipsecMapRow;
RowIdx++;
}
RemoteNodeDataVpn += "</table>";
RemoteNodeDataVpn += "<hr style='border:medium; display:none' id='horizontalLine2'>";
RemoteNodeDataVpn += "<table id='ipsecAddRow' style='display:none; background-color:#DDDDDD; width:50%; border:1px solid'>";
RemoteNodeDataVpn += "<tr><td>Name</td><td><input id='ipsecName' type='text'></td></tr>";
RemoteNodeDataVpn += "<tr><td>Disable IPSec Map</td><td><input id='ipsecStatus' type='checkbox'></td></tr>";
RemoteNodeDataVpn += "<tr><td>Priority</td><td><input id='ipsecPriority' type='text' value = '100'></td></tr>";
RemoteNodeDataVpn += "<tr><td>Source Network Type</td>";
RemoteNodeDataVpn += "<td colspan='2'><input type='radio' name='SrcType' class='radiocheckbox' id ='SrcTypeIp' onclick ='RemoteNodeCommonFunc.hostTypeSelected()'>IP Address";
RemoteNodeDataVpn += "&nbsp;&nbsp;<input type='radio' name='SrcType' class='radiocheckbox' id = 'SrcTypeVlan' onclick ='RemoteNodeCommonFunc.hostTypeSelected()'>VLAN";
RemoteNodeDataVpn += "&nbsp;&nbsp;<input type='radio' name='SrcType' class='radiocheckbox' id = 'SrcTypeAny' onclick ='RemoteNodeCommonFunc.hostTypeSelected()'>Any</td></tr>";
RemoteNodeDataVpn += "<tr id='srcNatRow'><td>Source Network</td><td><input id='ipsecSrcNat' type='text'></td></tr>";
RemoteNodeDataVpn += "<tr id='srcNatMaskRow'><td>Source Subnet Mask</td><td><input id='ipsecSrcSubNetMask' type='text'></td></tr>";
RemoteNodeDataVpn += "<tr id='srcNatVlanRow' style='display:none'><td>Source Network VLAN</td><td><select id='selectSrcNatVlan'><option value=''>None</option>";
var vlanTableData = remoteNodeTablesData.onlyVlanData;
var sortedVlanArr1 = vlanTableData.sort(function (a, b) {
return a - b;
});
var finalVlanArrForIpsec = remote_node_config.removeDuplicatesInPlace(sortedVlanArr1);
for (var i = 0; i < finalVlanArrForIpsec.length; i++) {
RemoteNodeDataVpn += "<option value =" + finalVlanArrForIpsec[i] + ">" + finalVlanArrForIpsec[i] + "</option>";
}
RemoteNodeDataVpn += "</select></td></tr>";
RemoteNodeDataVpn += "<tr><td>Destination Network Type</td>";
RemoteNodeDataVpn += "<td><input type='radio' name='dstType' class='radiocheckbox' id ='dstTypeIp' onclick ='RemoteNodeCommonFunc.dstTypeSelected()'>IP Address";
RemoteNodeDataVpn += "&nbsp;&nbsp;<input type='radio' name='dstType' class='radiocheckbox' id = 'dstTypeAny' onclick ='RemoteNodeCommonFunc.dstTypeSelected()'>Any</td></tr>";
RemoteNodeDataVpn += "<tr id='dstNatRow'><td>Destination Network</td><td><input id='ipsecDstNat' type='text'></td></tr>";
RemoteNodeDataVpn += "<tr id = 'dstNatMaskRow'><td>Destination Subnet Mask</td><td><input id='ipsecDstSubNetMask' type='text'></td></tr>";
RemoteNodeDataVpn += "<tr><td>Peer Gateway Type</td>";
RemoteNodeDataVpn += "<td><input type='radio' name='PeerType' class='radiocheckbox' id = 'PeerTypeIp'>IP";
RemoteNodeDataVpn += "<input type='radio' name='PeerType' class='radiocheckbox' id = 'PeerTypeFqdn'>FQDN</td></tr>";
RemoteNodeDataVpn += "<tr><td>Peer Gateway</td><td><input name='peer' type='text' onfocus='remote_node_config.cleanPassword()' onchange='remote_node_config.cleanPassword()' onclick='remote_node_config.cleanPassword()'></td></tr>";
RemoteNodeDataVpn += "<tr><td>Peer Certificate Subject Name</td><td><input name='peer_cert_dn' id='ipsecPeerCertName' type='text' disabled='disabled'></td></tr>";
RemoteNodeDataVpn += "<tr><td>Security Association Lifetime(seconds)</td><td><input id='ipsecSecurityLifetimeSec' name='lifetimesecs' type='text' ></td><td><input type='checkbox' name='lifetimesecsdef' onclick='remote_node_config.onChangeLifetimeDef(\"lifetimesecsdef\",\"lifetimesecs\")' checked />Default (300 - 86400 secs)</td></tr>";
RemoteNodeDataVpn += "<tr><td>Security Association Lifetime(Kilobytes)</td><td><input id='ipsecSecurityLifetimeKB' type='text' name='lifetimekb' ></td><td><input type='checkbox' name='lifetimekbdef' onclick='remote_node_config.onChangeLifetimeDef(\"lifetimekbdef\",\"lifetimekb\")' checked />Default (1000 - 1000000000 KB)</td></tr>";
RemoteNodeDataVpn += "<tr><td width='160px'>Version</td><td><select id='ipsecVersion' onchange='remote_node_config.ipsecVersionChange();'><option selected='selected' value='none'>None</option><option value='v1'>v1</option><option value='v2'>v2</option></select></td></tr>";
var display = "";
RemoteNodeDataVpn += "<tr id='ikev2_tr'><td width='160px' style='" + display + "'>IKEv Policies</td>";
RemoteNodeDataVpn += "<td id='ikev2_td'><select name=\'ikev_policies\'><option value=\"\">None</option></select></td></tr>";
RemoteNodeDataVpn += "<tr id='ikev2_ipcompressionRow'><td>IP Compression</td><td><input id='ipcompressionVpn' type='checkbox'></td></tr>";
RemoteNodeDataVpn += "<tr id='ikev2_factoryCertAuthRow'><td>Factory Certificate Authentication</td><td><input id='factoryCertAuthVpn' type='checkbox'></td></tr>";
RemoteNodeDataVpn += "<tr class=\"lightrow\"><td width='160px'>VLAN</td>";
RemoteNodeDataVpn += "<td><select name='ipsecVlan' style='width:75'>";
RemoteNodeDataVpn += "<option value=\"0\">None</option>";
var vlan4094present = false;
for (var j = 0; j < finalVlanArrForIpsec.length; j++) {
if (finalVlanArrForIpsec[j] == "4094") {
vlan4094present = true;
break;
}
}
if (!vlan4094present)
finalVlanArrForIpsec.push("4094");
for (var i = 0; i < finalVlanArrForIpsec.length; i++) {
var selected = "";
RemoteNodeDataVpn += "<option value='" + finalVlanArrForIpsec[i] + "'" + selected + "''>" + finalVlanArrForIpsec[i] + "</option>";
}
RemoteNodeDataVpn += "</select></td></tr>";
RemoteNodeDataVpn += "<tr><td>PFS</td><td><select style='width:158px;' id='ipsecPEF'><option selected='selected' value='none'>None</option><option value='group1'>group1</option><option value='group14'>group14</option><option value='group19'>group19</option><option value='group2'>group2</option><option value='group20'>group20</option></select></td></tr>";
RemoteNodeDataVpn += "<tr><td>Pre-Connect</td><td><input id='ipsecPreConnect' type='checkbox'></td></tr>";
RemoteNodeDataVpn += "<tr><td>Trusted Tunnel</td><td><input id='ipsecTrustedTunnel' type='checkbox'></td></tr>";
RemoteNodeDataVpn += "<tr><td>Enforce NATT</td><td><input id='ipsecNatt' type='checkbox'></td></tr>";
RemoteNodeDataVpn += "<tr><td>Tranform Sets</td><td><input type=\"text\" name=\"transformset\" value=\"";
RemoteNodeDataVpn += "\" length=\"15\" maxlength=\"60\"></td><td><input type=\"button\" name=\"addtransformset\" value=\"<--\" class=\"button\" onclick=\"remote_node_config.addTransformSet()\">&nbsp;<select name='selecttransformset' onClick = ''>";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show crypto ipsec transform-set");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
alert("Error getting IPSec Transform Sets:" + WebUtil.isError(dataNode));
return;
}
for (n = 0; n < dataNode.childNodes.length; n++) {
var val = dataNode.childNodes[n].firstChild.nodeValue;
if (val.match(/Transform set (.*):/))
RemoteNodeDataVpn += "<option value=\"" + RegExp.$1 + "\">" + RegExp.$1 + "</option>";
}
RemoteNodeDataVpn += "</select></td></tr>";
RemoteNodeDataVpn += "<tr><td>Dynamically Addressed Peer</td><td><input type='checkbox' class='radiocheckbox' name='dynmically_addr_peer' onClick='remote_node_config.onChangeFqdnPeerType()'/></td>";
RemoteNodeDataVpn += "<td id='ipsecDynamicPeerOption' style='display:none'><input type='radio' class='radiocheckbox' name='fqdn_opts' checked='checked' onClick='remote_node_config.onChangeFqdnPeerType();'/>Initiator <input type='radio' class='radiocheckbox' name='fqdn_opts' onClick='remote_node_config.onChangeFqdnPeerType()'/>Responder</td></tr>";
RemoteNodeDataVpn += "<tr id='ipsecDynamicPeerInit' style='display:none'><td>FQDN</td>";
RemoteNodeDataVpn += "<td><input type='text' name='fqdn_init_id' value='' /></td></tr>";
RemoteNodeDataVpn += "<tr name='ipsecDynamicPeerResponder' style='display:none'><td>FQDN</td>";
RemoteNodeDataVpn += "<td><input type='radio' class='radiocheckbox' name='fqdn_resp_opts' onClick='remote_node_config.onChangeFqdnRespPeer()'/>All Peers</td></tr>";
RemoteNodeDataVpn += "<tr name='ipsecDynamicPeerResponder' style='display:none'><td>FQDN</td>";
RemoteNodeDataVpn += "<td><input type='radio' class='radiocheckbox' name='fqdn_resp_opts' onClick='remote_node_config.onChangeFqdnRespPeer()'/>&nbsp;Per Peer ID&nbsp;<input type='text' name='fqdn_resp_peer'/></td></tr>";
RemoteNodeDataVpn += "<tr><td><input type='radio' name='assocType' checked='checked' onClick='remote_node_config.onChangeAssocType(true)'/>Pre-Shared Key</td></tr>";
RemoteNodeDataVpn += "<tr><td width='15px'>&nbsp;</td><td width='160px'>IKE Shared Secret</td><td><input id='ikepassword' name=\'key\' type='password' onfocus='remote_node_config.clearKeys()'></td></tr>";
RemoteNodeDataVpn += "<tr><td width='15px'>&nbsp;</td><td width='160px'>Verify IKE Shared Secret</td><td><input id='ikepasswordV' name=\'verifykey\' type='password'></td></tr>";
RemoteNodeDataVpn += "<tr><td><input type='radio' name='assocType' onClick='remote_node_config.onChangeAssocType(true)'/>Certificate</td></tr>";
RemoteNodeDataVpn += "<tr><td>&nbsp;</td><td>Server Certificate</td><td><select name='ike_serverCert'>";
RemoteNodeDataVpn += "<option value='none'>--NONE--</option>";
for (var i = 0; i < serverCertArr.length; i++) {
RemoteNodeDataVpn += "<option value='" + serverCertArr[i] + "'";
RemoteNodeDataVpn += ">" + serverCertArr[i] + "</option>";
}
RemoteNodeDataVpn += "<tr><td>&nbsp;</td><td>CA Certificate</td><td><select name='ike_caCert'>";
RemoteNodeDataVpn += "<option value='none'>--NONE--</option>";
for (var i = 0; i < trustedCaCertArr.length; i++) {
RemoteNodeDataVpn += "<option value='" + trustedCaCertArr[i] + "'";
RemoteNodeDataVpn += ">" + trustedCaCertArr[i] + "</option>";
}
RemoteNodeDataVpn += "<tr><td></td><td></td><td style='float:right'><input id='addNewForIpsec' type='button' value='Add' onclick='remote_node_config.getNewTableValueForTunnel(\"rnpIpsecTable\", \"ipsecMap\", \"add\")' class='button'>&nbsp;";
RemoteNodeDataVpn += "<input id='editForIpsec' type='button' value='Update' onclick='remote_node_config.getNewTableValueForTunnel(\"rnpIpsecTable\", \"ipsecMap\", \"edit\")' class='button'>&nbsp;";
RemoteNodeDataVpn += "<input type='button' value='Cancel' onclick='remote_node_config.cancelTunnelPopTable(\"rnpIpsecTable\", \"ipsecAddRow\", \"ipsecMap\")' class='button'>";
RemoteNodeDataVpn += "</td></tr>";
RemoteNodeDataVpn += "</table>";
RemoteNodeDataVpn += "<div id='containtDiv'><br />";
RemoteNodeDataVpn += "<input type='button'  name='addBtnipsecMap' value='New' onclick='remote_node_config.onAddNewRowTunnel(\"ipsecAddRow\", \"rnpIpsecTable\", \"ipsecMap\")' class='button'>&nbsp;";
RemoteNodeDataVpn += "<input type='button' name='editBtnipsecMap' value='Edit' onclick='remote_node_config.editRowValueTunnel(\"rnpIpsecTable\", \"ipsecMap\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataVpn += "<input type='button' name='deleteBtnipsecMap' value='Delete' onclick='RemoteNodeCommonFunc.deleteRow(\"rnpIpsecTable\", \"ipsecMap\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataVpn += "<input type='hidden' id='selectedRowIndxipsecMap'>";
RemoteNodeDataVpn += "</div><br />";
RemoteNodeDataVpn += "<div class='containerheader' align='left'><h3> DPD Parameters </h3></div>";
RemoteNodeDataVpn += "<div id= 'dpdPatameters'><table class='datatable' cellspacing=0 cellpadding=0 >";
RemoteNodeDataVpn += "<tr><td class='labelcell' width='30%'>Enable DPD</td>";
var dpdEnableCheckBox = ((dpdInfo.dpdEnable == "enable") ? "checked" : "");
RemoteNodeDataVpn += "<td><input type='checkbox' id='enabledpd' name='enabledpdName' " + dpdEnableCheckBox + " ";
var style_disable = ((dpdInfo.dpdEnable == "enable") ? "" : "none");
RemoteNodeDataVpn += " onClick='remote_node_config.showdpd()' /></td></tr></table>";
RemoteNodeDataVpn += "<table class='datatable' cellspacing=0 cellpadding=0 id='dpd_Tab' style='display:" + style_disable + "'>";
RemoteNodeDataVpn += "<tr><td class='labelcell' width='30%'>Idle timeout </td>";
RemoteNodeDataVpn += "<td><input class='textbox'  type='textbox' name='dpd' id='idleTimeOut'  size='10' value='" + dpdInfo.dpdIdleTimeout + "'></td></tr>";
RemoteNodeDataVpn += "<tr><td class='labelcell' width='30%'>Retry timeout </td>";
RemoteNodeDataVpn += "<td><input class='textbox'  type='textbox' name='dpd' id='retryTimeout'  size='10' value='" + dpdInfo.dpdRetryTimeout + "'></td></tr>";
RemoteNodeDataVpn += "<tr><td class='labelcell' width='30%'>Retry attempts </td>";
RemoteNodeDataVpn += "<td><input class='textbox'  type='textbox' name='dpd' id='retryAttempt' size='10' value='" + dpdInfo.dpdRetryAttempt + "'></td></tr></table></div></div>";
RemoteNodeDataVpn += "</tbody></table>";
RemoteNodeDataVpn += "<div id='containtDiv'>";
RemoteNodeDataVpn += "</div>";
RemoteNodeDataVpn += "<div id='commandBar_vpn'></div>";
RemoteNodeDataVpn += "</div>";
return {
rnpDataForVpnTab: RemoteNodeDataVpn
};
}
