function WmEventsSearchResult() {
this.start = 0;
this.length = 0;
this.total = 0;
this.es = null;
}
function WmEvent() {
this.id = -1;
this.mac = null;
this.probeid = -1;
this.type = -1;
this.info = null;
this.count = 0;
this.description = null;
this.modifiedTime = 0;
this.clazz = null;
}
function WmEventFormatter() {
this.bGlobalEvents = true;
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "_o_eid";
ids[ids.length] = o.id;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "id": return o.id;
case "mac": return o.mac;
case "type_name": return o.type;
case "info": return o.info;
case "count": return o.count;
case "modified-time": return o.modifiedTime;
case "clazz": return o.clazz;
default: return null;
}
}
this.fmt = function(o, name) {
var out, url;
switch (name) {
case "id":
if (o.description) {
out = o.description + "<br>" + WmEvents.descs[o.type];
}
else {
out = WmEvents.descs[o.type];
}
out = o.id + " " +
ArciHelper.genOverlibHelp(WmEvents.types[o.type], out);
return out;
case "wve":
out = "";
if (WmEvents.wve_ids[o.type]) {
var ids=WmEvents.wve_ids[o.type].split(",");
for (var i=0; i<ids.length; i++ ) {
if (i>0)
out += "<br>";
out += "<A href='javascript:void(0)' onclick='WmEvents.onclick_wve(\""+ids[i]+"\")'>"+ids[i]+"</A>";
}
}
return out;
case "mac":
if (this.bGlobalEvents) {
url = "./reports.html?mode=" + o.clazz +
"&" + (o.clazz == "ap" ? "bssid" : "mac") + "=" +
o.mac;
}
else {
url = "javascript:void(WlmSearch.isearchApSta('" +
o.clazz + "', '" + o.mac + "'))";
}
if (o.clazz == "ap" || o.clazz == "sta")
out = "<A href=\"" + url + "\">" + o.mac + "</A>";
else
out = o.mac;
return out;
case "type_name": return WmEvents.types[o.type];
case "info":
out = "";
out += o.info ? HtmlHS.esc(o.info) : "&nbsp;";
return out;
case "count":
return o.count;
case "modified-time":
return WmsHelper.formatTime(o.modifiedTime);
case "clazz":
if (o.clazz == "ap") return "AP";
else if (o.clazz == "sta") return "STA";
else return "Not Active";
default:
return "&nbsp;";
}
}
this.details = function(o) {
return "&nbsp;";
var out;
if (o.description) {
out = o.description + "<br>" + WmEvents.descs[o.type];
}
else {
out = WmEvents.descs[o.type];
}
return out;
}
}
function WmEventCategory(name, title, t1) {
this.name = name;
this.title = title;
this.types = new Array();
for (var i = 2; i < arguments.length; i++)
this.types[this.types.length] = arguments[i];
}
function WmEvents() {
var wlan_ids = 0;
var i;
this.types = new Array();
this.typesii = new Array();
this.descs = new Array();
this.cats = new Array();
this.typesSecurity = new Array();
this.typesMonitor = new Array();
this.WMS_EVENT_GENERIC = 0;
this.WMS_EVENT_RAP = 1;
this.WMS_EVENT_UAP = 2;
this.WMS_EVENT_IAP = 3;
this.WMS_EVENT_AP_IMPERSONATION = 4;
this.WMS_EVENT_STA_IMPERSONATION = 5;
this.WMS_EVENT_RESERVED_CHANNEL_VIOLATION = 6;
this.WMS_EVENT_MT_SSID_VIOLATION = 7;
this.WMS_EVENT_VALID_CHANNEL_VIOLATION = 8;
this.WMS_EVENT_OUI_VIOLATION = 9;
this.WMS_EVENT_SSID_VIOLATION = 10;
this.WMS_EVENT_SHORT_PREAMBLE_VIOLATION = 11;
this.WMS_EVENT_PRIVACY_VIOLATION = 12;
this.WMS_EVENT_DCF_ONLY_VIOLATION = 13;
this.WMS_EVENT_PCF_ONLY_VIOLATION = 14;
this.WMS_EVENT_DCF_PCF_VIOLATION = 15;
this.WMS_EVENT_IBSS_VIOLATION = 16;
this.WMS_EVENT_AP_LOAD_BALANCE = 17;
this.WMS_EVENT_USTA_VIOLATION = 18;
this.WMS_EVENT_VSTA_VIOLATION = 19;
this.WMS_EVENT_BAD_WEP_SEQUENCE_VIOLATION = 20;
this.WMS_EVENT_BAD_WEP_REPEAT_VIOLATION = 21;
this.WMS_EVENT_BAD_WEP_WEAK_KEY_VIOLATION = 22;
this.WMS_EVENT_INTERFERENCE_DETECTED = 23;
this.WMS_EVENT_FRR_EXCEEDED = 24;
this.WMS_EVENT_FRER_EXCEEDED = 25;
this.WMS_EVENT_FFR_EXCEEDED = 26;
this.WMS_EVENT_BWR_EXCEEDED = 27;
this.WMS_EVENT_FLSR_EXCEEDED = 28;
this.WMS_EVENT_FNUR_EXCEEDED = 29;
this.WMS_EVENT_STA_FAILED = 30;
this.WMS_EVENT_WPA_VIOLATION = 31;
this.WMS_EVENT_IDS_INVALID_MAC_OUI = 32;
this.WMS_EVENT_IDS_SIGNATURE_MATCH = 33;
this.WMS_EVENT_IDS_SEQ_NUM_ANOMALY = 34;
this.WMS_EVENT_IDS_OTHER = 35;
this.WMS_EVENT_IDS_CHANNEL_RATE_ANOMALY = 36;
this.WMS_EVENT_IDS_NODE_RATE_ANOMALY = 37;
this.WMS_EVENT_IDS_EAP_RATE_ANOMALY = 38;
this.WMS_EVENT_IDS_ADHOC_NETWORK = 39;
this.WMS_EVENT_IDS_FAKE_AP_FLOOD = 40;
this.WMS_EVENT_IDS_DISCONNECT_STA = 41;
this.WMS_EVENT_IDS_WIRELESS_BRIDGE = 42;
this.WMS_EVENT_STA_ASSOCIATION_TO_UAP = 43;
this.WMS_EVENT_IDS_ADHOC_BRIDGE = 44;
this.WMS_EVENT_IDS_WINDOWS_BRIDGE = 45;
this.WMS_EVENT_IDS_SIGN_NETSTUMBLER=46;
this.WMS_EVENT_IDS_SIGN_ASLEAP=47;
this.WMS_EVENT_IDS_SIGN_NULL_PROBE_RESP=48;
this.WMS_EVENT_IDS_SIGN_AIRJACK=49;
this.WMS_EVENT_IDS_SIGN_DEAUTH_BCAST=50;
this.WMS_EVENT_SUSPECT_UAP=51;
this.WMS_EVENT_HT_40MHZ_INTOLERANCE=52;
this.WMS_EVENT_HT_GREENFIELD_SUPPORTED=53;
this.WMS_EVENT_LAST=54;
this.wve_url = "www.wve.org/entries/show/";
this.wve_ids = new Array(this.WMS_EVENT_LAST);
this.wve_ids[this.WMS_EVENT_VSTA_VIOLATION]="WVE-2005-0008,WVE-2005-0019";
this.wve_ids[this.WMS_EVENT_BAD_WEP_WEAK_KEY_VIOLATION]="WVE-2005-0021";
this.wve_ids[this.WMS_EVENT_IDS_SIGNATURE_MATCH]="WVE-2005-0025,WVE-2005-0027,WVE-2006-0064,WVE-2005-0018,WVE-2005-0019,WVE-2005-0045";
this.wve_ids[this.WMS_EVENT_IDS_SEQ_NUM_ANOMALY]="WVE-2005-0061,WVE-2005-0019,WVE-2005-0008,WVE-2005-0045,WVE-2005-0046,WVE-2005-0047,WVE-2005-0048";
this.wve_ids[this.WMS_EVENT_IDS_CHANNEL_RATE_ANOMALY]="WVE-2005-0045,WVE-2005-0046,WVE-2005-0047,WVE-2005-0048,WVE-2005-0052";
this.wve_ids[this.WMS_EVENT_IDS_NODE_RATE_ANOMALY]="WVE-2005-0045,WVE-2005-0046,WVE-2005-0047,WVE-2005-0048,WVE-2005-0052";
this.wve_ids[this.WMS_EVENT_IDS_EAP_RATE_ANOMALY]="WVE-2005-0049";
this.wve_ids[this.WMS_EVENT_IDS_FAKE_AP_FLOOD]="WVE-2005-0056";
this.wve_ids[this.WMS_EVENT_IDS_DISCONNECT_STA]="WVE-2005-0045,WVE-2005-0046,WVE-2005-0048";
this.wve_ids[this.WMS_EVENT_IDS_SIGN_NETSTUMBLER]="WVE-2005-0025";
this.wve_ids[this.WMS_EVENT_IDS_SIGN_ASLEAP]="WVE-2005-0027";
this.wve_ids[this.WMS_EVENT_IDS_SIGN_AIRJACK]="WVE-2005-0018";
this.wve_ids[this.WMS_EVENT_IDS_SIGN_NULL_PROBE_RESP]="WVE-2006-0064";
this.wve_ids[this.WMS_EVENT_IDS_SIGN_DEAUTH_BCAST]="WVE-2005-0019,WVE-2005-0045";
this.onclick_wve = function (idstr) {
var newwind = window.open("http://"+this.wve_url+idstr, "wveinfo", "HEIGHT=700,WIDTH=780,resizable,scrollbars,alwaysRaised");
newwind.focus();
}
ArciHelper.getBasicInfo();
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)) {
wlan_ids = 1;
}
this.types[this.WMS_EVENT_GENERIC] = "<obsolete> OBSOLETE Generic";
this.descs[this.WMS_EVENT_GENERIC] = "<obsolete> OBSOLETE Generic";
this.types[this.WMS_EVENT_RAP] = "<obsolete> OBSOLETE Rogue AP";
this.descs[this.WMS_EVENT_RAP] = "<obsolete> OBSOLETE Rogue AP";
this.types[this.WMS_EVENT_UAP] = "Rogue AP";
this.descs[this.WMS_EVENT_UAP] = "Rogue AP <br> An Rogue AP has been detected in the enterprise network.  Rogue APs are unauthorized APs which are plugged into the Enterprise Network and provide unauthorized access to the Enterprise Network.  The policy triggering this event is always active and cannot be disabled";
this.types[this.WMS_EVENT_IAP] = "<obsolete> OBSOLETE Interfering AP";
this.descs[this.WMS_EVENT_IAP] = "<obsolete> OBSOLETE Interfering AP detected in shared air space";
if (wlan_ids) {
this.types[this.WMS_EVENT_AP_IMPERSONATION] = "AP Impersonation";
this.descs[this.WMS_EVENT_AP_IMPERSONATION] = "AP Impersonation<br>A man in the middle attack tool like Air Jack is impersonating an access point.";
this.types[this.WMS_EVENT_STA_IMPERSONATION] = "<obsolete> Station Impersonation";
this.descs[this.WMS_EVENT_STA_IMPERSONATION] = "<obsolete> Station Impersonation <br> More than one stations with the same hardware address have been detected.	 Enable or disable the policy triggering this event by modifying the setting of detect-sta-impersonation.";
this.types[this.WMS_EVENT_RESERVED_CHANNEL_VIOLATION] = "Reserved Channel Violation";
this.descs[this.WMS_EVENT_RESERVED_CHANNEL_VIOLATION] = "Reserved Channel Violation <br> An InterferingAP has been detected using a channel which the Enterprise has reserved.	Reserved channels are defined by the fields reserved-11a-channel and reserved-11b-channel.  The policy triggering this event is always active and cannot be disabled.";
this.types[this.WMS_EVENT_MT_SSID_VIOLATION] = "Reserved SSID Violation";
this.descs[this.WMS_EVENT_MT_SSID_VIOLATION] = "Reserved SSID Violation <br> An InterferingAP has been detected using an SSID which the Enterprise has reserved.  Reserved SSIDs are defined by the field valid-ssid.  The policy triggering this event is always active and cannot be disabled.";
this.types[this.WMS_EVENT_VALID_CHANNEL_VIOLATION] = "Misconfigured Channel Violation";
this.descs[this.WMS_EVENT_VALID_CHANNEL_VIOLATION] = "Misconfigured Channel Violation <br> A ValidAP has been detected using a channel which the Enterprise Administrator has not approved for use.  The ValidAP is now considered a MisconfiguredAP.  Valid channels are defined the fields valid-11a-channel and valid-11b-channel.  The policy triggering this event is always active and cannot be disabled.";
this.types[this.WMS_EVENT_OUI_VIOLATION] = "Misconfigured OUI Violation";
this.descs[this.WMS_EVENT_OUI_VIOLATION] = "Misconfigured OUI Violation <br> A ValidAP has been detected with an Organizational Unique Identifier (OUI) which the Enterprise Administrator has not approved.  The ValidAP is now considered a MisconfiguredAP.  Valid OUI's are defined by the field valid-oui.	The policy triggering this event is always active and cannot be disabled.";
this.types[this.WMS_EVENT_SSID_VIOLATION] = "Misconfigured SSID Violation";
this.descs[this.WMS_EVENT_SSID_VIOLATION] = "Misconfigured SSID Violation <br> A ValidAP has been detected with an SSID which the Enterprise Administrator has not approved.  The ValidAP is now considered a MisconfiguredAP.	Valid SSID's are defined by the field valid-ssid.  The policy triggering this event is always active and cannot be disabled.";
this.types[this.WMS_EVENT_SHORT_PREAMBLE_VIOLATION] = "Misconfigured Short Preamble Violation";
this.descs[this.WMS_EVENT_SHORT_PREAMBLE_VIOLATION] = "Misconfigured Short Preamble Violation <br> A ValidAP has been detected without support for 802.11b short-preamble, which the Enterprise Administrator requires.	 The ValidAP is now considered a MisconfiguredAP.  Enable or disable the policy triggering this event by modifying the setting of short-preamble.";
this.types[this.WMS_EVENT_PRIVACY_VIOLATION] = "Misconfigured Privacy Violation";
this.descs[this.WMS_EVENT_PRIVACY_VIOLATION] = "Misconfigured Privacy Violation <br> A ValidAP has been detected without WEP enabled, which the Enterprise Administrator requires.  The ValidAP is now considered a MisconfiguredAP.  Enable or disable the policy triggering this event by modifying the setting of privacy.";
this.types[this.WMS_EVENT_DCF_ONLY_VIOLATION] = "Misconfigured DCF-Only Violation";
this.descs[this.WMS_EVENT_DCF_ONLY_VIOLATION] = "Misconfigured DCF-Only Violation <br> A ValidAP has been detected with a coordination function other than dcf-only, which the Enterprise Administrator requires.  The ValidAP is now considered a MisconfiguredAP.  Enable or disable the policy triggering this event by modifying the setting of dcf-only.";
this.types[this.WMS_EVENT_PCF_ONLY_VIOLATION] = "Misconfigured PCF-Only Violation";
this.descs[this.WMS_EVENT_PCF_ONLY_VIOLATION] = "Misconfigured PCF-Only Violation <br> A ValidAP has been detected with a coordination function other than pcf-only, which the Enterprise Administrator requires.  The ValidAP is now considered a MisconfiguredAP.  Enable or disable the policy triggering this event by modifying the setting of pcf-only.";
this.types[this.WMS_EVENT_DCF_PCF_VIOLATION] = "Misconfigured DCF-PCF Violation";
this.descs[this.WMS_EVENT_DCF_PCF_VIOLATION] = "Misconfigured DCF-PCF Violation <br> A ValidAP has been detected with a coordination function other than dcf-pcf, which the Enterprise Administrator requires.	The ValidAP is now considered a MisconfiguredAP.  Enable or disable the policy triggering this event by modifying the setting of dcf-pcf.";
this.types[this.WMS_EVENT_IBSS_VIOLATION] = "IBSS Violation";
this.descs[this.WMS_EVENT_IBSS_VIOLATION] = "IBSS Violation<br>Protection against illegal adhoc networks has been enabled.";
}
this.types[this.WMS_EVENT_AP_LOAD_BALANCE] = "AP Load Balancing";
this.descs[this.WMS_EVENT_AP_LOAD_BALANCE] = "AP Load Balancing <br> A ValidAP has been identified as overloaded, and WMS has attempted to load-balance one or more STAs from the ValidAP.  Enable or disable the policy triggering this event by modifying the setting of ap-load-balancing.";
if (wlan_ids) {
this.types[this.WMS_EVENT_USTA_VIOLATION] = "<obsolete> OBSOLETE Unsecure Station Violation";
this.descs[this.WMS_EVENT_USTA_VIOLATION] = "<obsolete> OBSOLETE Unsecure Station associating with Valid AP";
this.types[this.WMS_EVENT_VSTA_VIOLATION] = "ValidSTA Violation";
this.descs[this.WMS_EVENT_VSTA_VIOLATION] = "ValidSTA Violation <br> A ValidSTA has been found associating with a non-ValidAP.	The policy triggering this event is always active and cannot be disabled.";
this.types[this.WMS_EVENT_BAD_WEP_SEQUENCE_VIOLATION] = "<obsolete> OBSOLETE Bad WEP Sequence";
this.descs[this.WMS_EVENT_BAD_WEP_SEQUENCE_VIOLATION] = "<obsolete> OBSOLETE Bad WEP Sequence";
this.types[this.WMS_EVENT_BAD_WEP_REPEAT_VIOLATION] = "WEP Repeat Key IV";
this.descs[this.WMS_EVENT_BAD_WEP_REPEAT_VIOLATION] = "WEP Repeat Key IV <br> A ValidSTA or ValidAP has been found with a poor WEP implementation involving a repeating Initialization Vector (IV).  Enable or disable the policy triggering this event by modifying the setting of detect-bad-wep.";
this.types[this.WMS_EVENT_BAD_WEP_WEAK_KEY_VIOLATION] = "WEP Weak Key IV";
this.descs[this.WMS_EVENT_BAD_WEP_WEAK_KEY_VIOLATION] = "WEP Weak Key IV <br> A ValidSTA or ValidAP has been found with a poor WEP implementation involving the use of weak Initialization Vectors (IV).  Enable or disable the policy triggering this event by modifying the setting of detect-bad-wep.";
}
this.types[this.WMS_EVENT_INTERFERENCE_DETECTED] = "Interference Detected";
this.descs[this.WMS_EVENT_INTERFERENCE_DETECTED] = "Interference Detected <br> A ValidSTA or ValidAP has been found among radio interference.  Enable or disable the policy triggering this event by modifying the setting of detect-interference.";
this.types[this.WMS_EVENT_FRR_EXCEEDED] = "Frame Retry Rate Exceeded";
this.descs[this.WMS_EVENT_FRR_EXCEEDED] = "Frame Retry Rate Exceeded <br> A ValidSTA or ValidAP has triggered the frame-retry-rate-exceeded threshold.	Enable, disable, or change the policy thresholds triggering this event by modifying the settings of frr-high-wm and frr-low-wm.";
this.types[this.WMS_EVENT_FRER_EXCEEDED] = "Frame Receive Error Rate Exceeded";
this.descs[this.WMS_EVENT_FRER_EXCEEDED] = "Frame Receive Error Rate Exceeded <br> A ValidSTA has triggered the frame-receive-error-rate-exceeded threshold.  Enable, disable, or change the policy thresholds triggering this event by modifying the settings of frer-high-wm and frer-low-wm.";
this.types[this.WMS_EVENT_FFR_EXCEEDED] = "Frame Fragmentation Rate Exceeded";
this.descs[this.WMS_EVENT_FFR_EXCEEDED] = "Frame Fragmentation Rate Exceeded <br> A ValidSTA or ValidAP has triggered the frame-fragmentation-rate-exceeded threshold.	Enable, disable, or change the policy thresholds triggering this event by modifying the settings of ffr-high-wm and ffr-low-wm.";
this.types[this.WMS_EVENT_BWR_EXCEEDED] = "Bandwidth Rate Exceeded";
this.descs[this.WMS_EVENT_BWR_EXCEEDED] = "Bandwidth Rate Exceeded <br> A ValidSTA or ValidAP has triggered the bandwidth-rate-exceeded threshold.  Enable, disable, or change the policy thresholds triggering this event by modifying the settings of bwr-high-wm and bwr-low-wm.";
this.types[this.WMS_EVENT_FLSR_EXCEEDED] = "Frame Low Speed Rate Exceeded";
this.descs[this.WMS_EVENT_FLSR_EXCEEDED] = "Frame Low Speed Rate Exceeded <br> A ValidSTA has triggered the low-speed-rate-exceeded threshold.	Enable, disable, or change the policy thresholds triggering this event by modifying the settings of flsr-high-wm and flsr-low-wm.";
this.types[this.WMS_EVENT_FNUR_EXCEEDED] = "Frame Non-Unicast Rate Exceeded";
this.descs[this.WMS_EVENT_FNUR_EXCEEDED] = "Frame Non-Unicast Rate Exceeded <br> A ValidSTA has triggered the frame-non-unicaste-rate-exceeded threshold.  Enable, disable, or change the policy thresholds triggering this event by modifying the settings of fnur-high-wm and fnur-low-wm.";
this.types[this.WMS_EVENT_STA_FAILED] = "Station Failed";
this.descs[this.WMS_EVENT_STA_FAILED] = "Station Failed<br> A Station has been detected as not-associated with any AccessPoint.";
if (wlan_ids) {
this.types[this.WMS_EVENT_WPA_VIOLATION] = "Misconfigured WPA Violation";
this.descs[this.WMS_EVENT_WPA_VIOLATION] = "Misconfigured WPA Violation<br>A ValidAP has been detected without WPA enabled, which the Enterprise Administrator requires. The ValidAP is now considered a MisconfiguredAP. Enable or disable the policy triggering this event by modifying the setting of WPA.";
this.types[this.WMS_EVENT_IDS_INVALID_MAC_OUI] = "IDS: Invalid MAC OUI";
this.descs[this.WMS_EVENT_IDS_INVALID_MAC_OUI] = "IDS: Invalid MAC OUI<br>A packet with an Invalid MAC OUI has been detected for its Source MAC, Destination MAC or BSSID.";
this.types[this.WMS_EVENT_IDS_SIGNATURE_MATCH] = "IDS: Signature Match";
this.descs[this.WMS_EVENT_IDS_SIGNATURE_MATCH] = "IDS: Signature Match<br>A match with one of the configured signatures has been detected.";
this.types[this.WMS_EVENT_IDS_SEQ_NUM_ANOMALY] = "IDS: Sequence Number Anomaly";
this.descs[this.WMS_EVENT_IDS_SEQ_NUM_ANOMALY] = "IDS: Sequence Number Anomaly<br>A sequence number anomaly has been detected for a node. This indicates MAC address spoofing, i.e., another machine is masquerading as this node.";
this.types[this.WMS_EVENT_IDS_OTHER] = "<obsolete> OBSOLETE IDS: Other";
this.descs[this.WMS_EVENT_IDS_OTHER] = "<obsolete> OBSOLETE IDS: Other";
this.types[this.WMS_EVENT_IDS_CHANNEL_RATE_ANOMALY] = "IDS: Channel Rate Anomaly";
this.descs[this.WMS_EVENT_IDS_CHANNEL_RATE_ANOMALY] = "IDS: Channel Rate Anomaly<br>A frame rate anomaly is detected for a channel. This could indicate a flood attack on a channel.";
this.types[this.WMS_EVENT_IDS_NODE_RATE_ANOMALY] = "IDS: Node Rate Anomaly";
this.descs[this.WMS_EVENT_IDS_NODE_RATE_ANOMALY] = "IDS: Node Rate Anomaly<br>An anomaly has been detected for a frame rate for a node. This could indicate a flood attack at/from the node.";
this.types[this.WMS_EVENT_IDS_EAP_RATE_ANOMALY] = "IDS: EAP Handshake Rate Anomaly";
this.descs[this.WMS_EVENT_IDS_EAP_RATE_ANOMALY] = "IDS: EAP Handshake Rate Anomaly<br>A anomalous number of EAP handshakes have been seen on a channel. This could indicate that a station is under a DOS attack.";
this.types[this.WMS_EVENT_IDS_ADHOC_NETWORK] = "IDS: Ad-hoc Network Detected";
this.descs[this.WMS_EVENT_IDS_ADHOC_NETWORK] = "IDS: Ad-hoc Network Detected<br>A station that is part of an Ad-hoc network has been detected. The SSID of the network and the BSS used is available.";
this.types[this.WMS_EVENT_IDS_FAKE_AP_FLOOD] = "IDS: Fake AP Flood Detected";
this.descs[this.WMS_EVENT_IDS_FAKE_AP_FLOOD] = "IDS: Fake AP Flood Detected<br>A number of spurious APs have been detected in the vicinity.";
this.types[this.WMS_EVENT_IDS_DISCONNECT_STA] = "IDS: Disconnect Station Attack";
this.descs[this.WMS_EVENT_IDS_DISCONNECT_STA] = "IDS: Disconnect Station Attack<br>An attack to disconnect a station by spoofing either the Deauth, Auth, Disassoc or Reassoc frames, has been detected.";
this.types[this.WMS_EVENT_IDS_WIRELESS_BRIDGE] = "IDS: Wireless Bridge Detected";
this.descs[this.WMS_EVENT_IDS_WIRELESS_BRIDGE] = "IDS: Wireless Bridge Detected<br>AP-AP Communication has been detected.";
this.types[this.WMS_EVENT_STA_ASSOCIATION_TO_UAP] = "Station Association to Rogue AP";
this.descs[this.WMS_EVENT_STA_ASSOCIATION_TO_UAP] = "Station is associating to a Rogue AP<br>";
this.types[this.WMS_EVENT_IDS_ADHOC_BRIDGE] = "IDS: Ad-hoc Network Bridge Detected";
this.descs[this.WMS_EVENT_IDS_ADHOC_BRIDGE] = "IDS: Ad-hoc Network Bridge Detected<br>";
this.types[this.WMS_EVENT_IDS_WINDOWS_BRIDGE] = "IDS: Windows Bridge Detected";
this.descs[this.WMS_EVENT_IDS_WINDOWS_BRIDGE] = "IDS: Windows Bridge Detected<br>";
this.types[this.WMS_EVENT_IDS_SIGN_NETSTUMBLER] = "Signature Match: Netstumbler";
this.descs[this.WMS_EVENT_IDS_SIGN_NETSTUMBLER] = this.types[this.WMS_EVENT_IDS_SIGN_NETSTUMBLER];
this.types[this.WMS_EVENT_IDS_SIGN_ASLEAP] = "Signature Match: ASLEAP";
this.descs[this.WMS_EVENT_IDS_SIGN_ASLEAP] = this.types[this.WMS_EVENT_IDS_SIGN_ASLEAP];
this.types[this.WMS_EVENT_IDS_SIGN_NULL_PROBE_RESP] = "Signature Match: Null Probe Response";
this.descs[this.WMS_EVENT_IDS_SIGN_NULL_PROBE_RESP] = this.types[this.WMS_EVENT_IDS_SIGN_NULL_PROBE_RESP];
this.types[this.WMS_EVENT_IDS_SIGN_AIRJACK] = "Signature Match: AirJack";
this.descs[this.WMS_EVENT_IDS_SIGN_AIRJACK] = this.descs[this.WMS_EVENT_IDS_SIGN_AIRJACK];
this.types[this.WMS_EVENT_IDS_SIGN_DEAUTH_BCAST] = "Signature Match: Deauth Broadcast";
this.descs[this.WMS_EVENT_IDS_SIGN_DEAUTH_BCAST] = this.types[this.WMS_EVENT_IDS_SIGN_DEAUTH_BCAST];
}
this.types[this.WMS_EVENT_SUSPECT_UAP] = "Suspected Rogue AP";
this.descs[this.WMS_EVENT_SUSPECT_UAP] = this.types[this.WMS_EVENT_SUSPECT_UAP];
this.types[this.WMS_EVENT_HT_40MHZ_INTOLERANCE] = "HT 40MHZ Intolerance Detected";
this.descs[this.WMS_EVENT_HT_40MHZ_INTOLERANCE] = this.types[this.WMS_EVENT_HT_40MHZ_INTOLERANCE];
this.types[this.WMS_EVENT_HT_GREENFIELD_SUPPORTED] = "HT Greenfield AP Detected";
this.descs[this.WMS_EVENT_HT_GREENFIELD_SUPPORTED] = this.types[this.WMS_EVENT_HT_GREENFIELD_SUPPORTED];
for (i = 0; i < this.types.length; i++) {
if (this.types[i] == undefined) {
this.types[i] = "<obsolete> Unsupported event";
}
}
for (i = 0; i < this.descs.length; i++) {
if (this.descs[i] == undefined) {
this.descs[i] = "<obsolete> Unsupported event";
}
}
var a = this.typesSecurity;
a[a.length] = this.WMS_EVENT_UAP;
if (wlan_ids) {
a[a.length] = this.WMS_EVENT_VALID_CHANNEL_VIOLATION;
a[a.length] = this.WMS_EVENT_OUI_VIOLATION;
a[a.length] = this.WMS_EVENT_SSID_VIOLATION;
a[a.length] = this.WMS_EVENT_SHORT_PREAMBLE_VIOLATION;
a[a.length] = this.WMS_EVENT_PRIVACY_VIOLATION;
a[a.length] = this.WMS_EVENT_DCF_ONLY_VIOLATION;
a[a.length] = this.WMS_EVENT_PCF_ONLY_VIOLATION;
a[a.length] = this.WMS_EVENT_DCF_PCF_VIOLATION;
a[a.length] = this.WMS_EVENT_WPA_VIOLATION;
a[a.length] = this.WMS_EVENT_STA_IMPERSONATION;
a[a.length] = this.WMS_EVENT_BAD_WEP_SEQUENCE_VIOLATION;
a[a.length] = this.WMS_EVENT_BAD_WEP_REPEAT_VIOLATION;
a[a.length] = this.WMS_EVENT_BAD_WEP_WEAK_KEY_VIOLATION;
a[a.length] = this.WMS_EVENT_IDS_INVALID_MAC_OUI;
a[a.length] = this.WMS_EVENT_IDS_SIGNATURE_MATCH;
a[a.length] = this.WMS_EVENT_IDS_SEQ_NUM_ANOMALY;
a[a.length] = this.WMS_EVENT_IDS_OTHER;
a[a.length] = this.WMS_EVENT_IDS_CHANNEL_RATE_ANOMALY;
a[a.length] = this.WMS_EVENT_IDS_NODE_RATE_ANOMALY;
a[a.length] = this.WMS_EVENT_IDS_EAP_RATE_ANOMALY;
a[a.length] = this.WMS_EVENT_IDS_ADHOC_NETWORK;
a[a.length] = this.WMS_EVENT_IDS_FAKE_AP_FLOOD;
a[a.length] = this.WMS_EVENT_IDS_DISCONNECT_STA;
a[a.length] = this.WMS_EVENT_IDS_WIRELESS_BRIDGE;
}
a[a.length] = this.WMS_EVENT_SUSPECT_UAP;
var a = this.typesMonitor;
a[a.length] = this.WMS_EVENT_AP_LOAD_BALANCE;
a[a.length] = this.WMS_EVENT_INTERFERENCE_DETECTED;
a[a.length] = this.WMS_EVENT_FRR_EXCEEDED;
a[a.length] = this.WMS_EVENT_FRER_EXCEEDED;
a[a.length] = this.WMS_EVENT_FFR_EXCEEDED;
a[a.length] = this.WMS_EVENT_BWR_EXCEEDED;
a[a.length] = this.WMS_EVENT_FLSR_EXCEEDED;
a[a.length] = this.WMS_EVENT_FNUR_EXCEEDED;
var c;
c = new WmEventCategory(
"load-balancing", "Load Balancing Events",
this.WMS_EVENT_AP_LOAD_BALANCE);
this.cats[c.name] = c;
c = new WmEventCategory(
"interference", "Interference Events",
this.WMS_EVENT_INTERFERENCE_DETECTED);
this.cats[c.name] = c;
c = new WmEventCategory(
"bandwidth-exceeded", "Bandwidth Exceeded",
this.WMS_EVENT_BWR_EXCEEDED);
this.cats[c.name] = c;
c = new WmEventCategory(
"error-threshold", "Error Threshold Exceeded",
this.WMS_EVENT_FRR_EXCEEDED,
this.WMS_EVENT_FRER_EXCEEDED,
this.WMS_EVENT_FFR_EXCEEDED,
this.WMS_EVENT_FLSR_EXCEEDED,
this.WMS_EVENT_FNUR_EXCEEDED);
this.cats[c.name] = c;
if (wlan_ids) {
c = new WmEventCategory(
"policy-violations", "Policy Violations",
this.WMS_EVENT_BAD_WEP_REPEAT_VIOLATION,
this.WMS_EVENT_BAD_WEP_WEAK_KEY_VIOLATION,
this.WMS_EVENT_SSID_VIOLATION,
this.WMS_EVENT_PRIVACY_VIOLATION,
this.WMS_EVENT_IBSS_VIOLATION,
this.WMS_EVENT_VSTA_VIOLATION,
this.WMS_EVENT_VALID_CHANNEL_VIOLATION,
this.WMS_EVENT_WPA_VIOLATION,
this.WMS_EVENT_OUI_VIOLATION,
this.WMS_EVENT_STA_ASSOCIATION_TO_UAP,
this.WMS_EVENT_MT_SSID_VIOLATION);
this.cats[c.name] = c;
c = new WmEventCategory(
"unauthorized-devices-detected", "Unauthorized Devices Detected",
this.WMS_EVENT_IDS_ADHOC_NETWORK,
this.WMS_EVENT_IDS_ADHOC_BRIDGE,
this.WMS_EVENT_IDS_WINDOWS_BRIDGE,
this.WMS_EVENT_IDS_WIRELESS_BRIDGE,
this.WMS_EVENT_IDS_INVALID_MAC_OUI,
this.WMS_EVENT_SUSPECT_UAP,
this.WMS_EVENT_UAP);
this.cats[c.name] = c;
c = new WmEventCategory(
"dos", "Denial of Service Attacks",
this.WMS_EVENT_IDS_CHANNEL_RATE_ANOMALY,
this.WMS_EVENT_IDS_NODE_RATE_ANOMALY,
this.WMS_EVENT_IDS_EAP_RATE_ANOMALY,
this.WMS_EVENT_IDS_FAKE_AP_FLOOD,
this.WMS_EVENT_IDS_DISCONNECT_STA);
this.cats[c.name] = c;
c = new WmEventCategory(
"impersonation", "Impersonation Attacks",
this.WMS_EVENT_AP_IMPERSONATION,
this.WMS_EVENT_IDS_SEQ_NUM_ANOMALY);
this.cats[c.name] = c;
c = new WmEventCategory(
"signature-pattern-matches", "Signature Pattern Matches",
this.WMS_EVENT_IDS_SIGNATURE_MATCH,
this.WMS_EVENT_IDS_SIGN_NETSTUMBLER,
this.WMS_EVENT_IDS_SIGN_DEAUTH_BCAST,
this.WMS_EVENT_IDS_SIGN_AIRJACK,
this.WMS_EVENT_IDS_SIGN_ASLEAP,
this.WMS_EVENT_IDS_SIGN_NULL_PROBE_RESP);
this.cats[c.name] = c;
}
this.sortTypes = function() {
function typeCmp(a, b) {
var sa = WmEvents.types[a];
var sb = WmEvents.types[b];
if (sa > sb) return 1;
else if (sa < sb) return -1;
return 0;
}
this.typesSecurity.sort(typeCmp);
this.typesMonitor.sort(typeCmp);
for (var i = 0; i < this.types.length; i++) {
this.typesii[i] = i;
}
this.typesii.sort(typeCmp);
}
this.parseEvents = function(x) {
x = x.getElementsByTagName("aruba");
if (x == null || x.length <= 0) return null;
x = x[0];
var r = new WmEventsSearchResult();
var es = r.es = new Array(), b, a;
for (var i = x.firstChild; i != null; i = i.nextSibling) {
if (i.tagName == null) continue;
switch (i.tagName) {
case "start": r.start = WmsHelper.nodeToInt(i); break;
case "length": r.length = WmsHelper.nodeToInt(i); break;
case "total": r.total = WmsHelper.nodeToInt(i); break;
}
}
for (var i = x.firstChild; i != null; i = i.nextSibling) {
if (i.tagName != "event") continue;
var e = es[es.length] = new WmEvent();
for (var j = i.firstChild; j != null; j = j.nextSibling) {
if (j.tagName == null) continue;
switch (j.tagName) {
case "id": e.id = WmsHelper.nodeToInt(j); break;
case "mac": e.mac = WmsHelper.nodeToString(j); break;
case "probe-id": e.probeid = WmsHelper.nodeToInt(j); break;
case "type": e.type = WmsHelper.nodeToInt(j); break;
case "info": e.info = WmsHelper.nodeToString(j); break;
case "count": e.count = WmsHelper.nodeToInt(j); break;
case "description":
e.description = WmsHelper.nodeToString(j); break;
case "modified-time":
e.modifiedTime = WmsHelper.nodeToInt(j); break;
case "clazz":
e.clazz = WmsHelper.nodeToString(j); break;
}
}
}
return r;
}
this.searchEvents = function(mode, id, types, mac, start, pageSize, sc) {
if (id <= 0 || !isFinite(id)) id = "";
else id = "" + id;
var scxml = "<sort-criteria>\n";
if (sc && sc.length > 0) {
for (var i = 0; sc && i < sc.length; i += 2) {
var n = HtmlHS.esc(sc[i]);
var v = HtmlHS.esc(sc[i + 1]);
scxml += "<" + n + ">" + v + "</" + n + ">\n";
}
}
scxml += "</sort-criteria>\n";
var x = "<?xml version='1.0'?>\n" +
"<aruba>\n" +
"<mode>" + mode + "</mode>\n" +
"<start>" + start + "</start>\n" +
"<page-size>" + pageSize + "</page-size>\n" +
"<search-criteria>\n" +
"<id>" + id + "</id>\n" +
"<mac>" + JsspCore.sgmlEsc(mac) + "</mac>\n";
for (var i = 0; types && i < types.length; i++)
x += "<type>" + types[i] + "</type>\n";
x += "</search-criteria>\n" +
scxml +
"</aruba>";
var args = "opcode=search-events&operand=" + escape(x);
var r = WmsHelper.httpGet(args);
if (r.status != 200 || !r.ok) {
alert("can't query server: " + r.reason);
return null;
}
return this.parseEvents(r.dom);
}
this.deleteEvents = function(ids) {
var nb = 100;
if (ids.length > nb) {
for (var i = 0, l = ids.length; i < l; i += nb) {
var n = nb;
if (i + n >= l)
n = l - i;
var nids = ids.slice(i, i + n - 1);
if (!this.deleteEvents(nids))
return false;
}
return true;
}
var sids = "";
for (var i = 0; i < ids.length; i++) {
if (i != 0) sids += ",";
sids += ids[i];
}
var args = "opcode=delete-events&operand=" + escape(sids);
var r = WmsHelper.httpGet(args);
if (r.status != 200 || !r.ok) {
alert("can't delete events: " + r.reason);
return false;
}
return true;
}
this.deleteAllEvents = function(id, types, mac) {
if (id <= 0 || !isFinite(id)) id = "";
else id = "" + id;
var x = "<?xml version='1.0'?>\n" +
"<aruba>\n" +
"<mode>global</mode>\n" +
"<start>0</start>\n" +
"<page-size>10</page-size>\n" +
"<search-criteria>\n" +
"<id>" + id + "</id>\n" +
"<mac>" + JsspCore.sgmlEsc(mac) + "</mac>\n";
for (var i = 0; types && i < types.length; i++)
x += "<type>" + types[i] + "</type>\n";
x += "</search-criteria>\n" + "</aruba>";
var args = "opcode=delete-all-events&operand=" + escape(x);
var r = WmsHelper.httpGet(args);
if (r.status != 200 || !r.ok) {
alert("can't query server: " + r.reason);
return false;
}
var x = r.dom.getElementsByTagName("total"), n = 0;
if (x == null || x.length <= 0) {
n = 0;
}
else {
n = WmsHelper.nodeToInt(x[0]);
}
alert(n + " event" + (n > 1 ? "s were" : " was") + " deleted.");
return true;
}
this.genEventTypeSelect = function(mode, type) {
if (type == null) type = -1;
var ts = null;
switch (mode) {
case "security": ts = this.typesSecurity; break;
case "monitor": ts = this.typesMonitor; break;
default: ts = this.typesii; break;
}
var out = "<select name='.input.event.type'>" +
"<option value='-1'" + (type == -1 ? " selected" : "") +
">Any</option>";
for (var i = 0; i < ts.length; i++) {
var ix = i;
var t = ts[i];
if (typeof(t) == "number") {
ix = t;
t = this.types[t];
}
if (t.indexOf("<obsolete>") == 0)
continue;
out += "<option value='" + ix + "'" +
(type == ix ? " selected" : "") + ">" + this.types[ix] +
"</option>";
}
out += "</select>";
return out;
}
this.genEventTypeSelectII = function() {
var ts = this.typesii;
var out = "<table id='event-type-table'>";
for (var i = 0, n = 0; i < ts.length; i++) {
var ix = i;
var t = ts[i];
if (typeof(t) == "number") {
ix = t;
t = this.types[t];
}
if (t.indexOf("<obsolete>") == 0)
continue;
n++;
if (n % 3 == 1) out += "<tr>";
out += "<td nowrap>" +
"<input type='checkbox' class='radiocheckbox' " +
"name='.input.event-type-" + ix + "' value='" + ix + "'>" +
this.types[ix] + "</td>";
if (n % 3 == 0) out += "</tr>";
}
if (n % 3  == 1) out += "<td>&nbsp;</td><td>&nbsp;</td></tr>";
else if (n % 3 == 2) out += "<td>&nbsp;</td></tr>";
out += "</table>";
return out;
}
this.genResultTable = function(srt, os, title, id, listener, start, pageSizes, pageSize, length, total, bCustom) {
var out;
with (srt) {
clear();
out = "" +
titleRow(title) +
header(id) +
headerRow();
if (os == null || os.length <= 0) {
out += emptyRow();
}
else {
out += dataRows(os) +
pageLinksRow(start, pageSizes, pageSize,
length, total, 4);
}
out += footer();
if (!ArciHelper.isReadOnlyUser()) {
with (HtmlHS) {
C();
B("div", "class", "formoptions");
B("input", "type", "button", "class", "button",
"value", "Delete Selected Events",
"onClick", listener + ".deleteEvents(this)"); E();
if (bCustom) {
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Delete Report",
"onClick", listener + ".cmdDeleteReport(this)");
E();
}
E();
out += toString();
C();
}
}
}
return out;
}
}
WmEvents = new WmEvents();
WmEvents.sortTypes();
