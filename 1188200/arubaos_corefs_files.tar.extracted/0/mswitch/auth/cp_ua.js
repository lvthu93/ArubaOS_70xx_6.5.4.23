if(typeof(__cp_ua_js_included__) == 'undefined') {
    __cp_ua_js_included = true;

    function cp_ua() {
        this.div_ids = new Array('user-agreement', 'logins');
        this.cp_a_type = null;
        this.init = function(cp_a_type) {
            if(this.cp_a_type == null)
                this.cp_a_type = cp_a_type;
        }
        this.show_forms = function(isUa, isDisabled) {
            var __user_agreement = (!isUa) ? true : false;
            var __cmp_str = (__user_agreement) ? this.div_ids[0] : this.div_ids[1];
            var vm=null, vmid=null;
            for(var i=0; i<this.div_ids.length; i++) {
                var div_id = this.div_ids[i];
                var div_ref = document.getElementById(div_id);
                var disp_str = (div_id.match(__cmp_str)) ? 'block' : 'none';
                if(div_ref) {
                    div_ref.style.display = disp_str;
                }
            }
            if(__user_agreement) {
                if(this.cp_a_type.match("user")) {
                    vmid = "user";
                } else if(this.cp_a_type.match("email")) {
                    vmid = "guest";
                }
                if((vm = document.getElementById("user"))) {
                    vm.focus(); 
                }
            }
            this.ed_fields(isDisabled);
        }
        this.ed_fields = function(flag) {   /* Enable/Disable fields */
            var inputs = document.getElementsByTagName('input');
            for(var j=0; j<inputs.length; j++) {
                var vm = inputs[j];
                if(vm) {
                    vm.disabled = flag;
                }
            }
            return;
        }
    }
    var CpUa = new cp_ua();
}
