'use strict';
(()=>{
const el=id=>document.getElementById(id);
const form=el('recover'), email=el('email'), code=el('code'), pass=el('password'), repeat=el('repeat');
const submit=el('submit'), change=el('switch'), status=el('status');
let busy=false, reset=false, next=0, done=false;
function clear(){code.value=pass.value=repeat.value='';}
function stage(active){
  reset=active;
  clear();
  email.readOnly=active;
  el('fields').hidden=!active;
  for(const field of [code,pass,repeat])field.disabled=!active;
  el('title').textContent=active?'Reset password':'Forgot password?';
  el('intro').textContent=active?'Enter the code from your email and choose a new password. Never share your code.':'Enter your Moonbell Odyssey account email to get a one-time code.';
  submit.textContent=active?'Reset password':'Send code';
  change.textContent=active?'Change email or request a new code':'I already have a code';
  status.textContent='';
  (active?code:email).focus();
}
function valid(){
  email.value=email.value.trim().toLowerCase();
  return email.reportValidity();
}
change.onclick=()=>{if(!busy&&!done&&(reset||valid()))stage(!reset);};
async function request(path,data,token){
  const headers={'Content-Type':'application/json',apikey:'sb_publishable_J4DtqZtNETuP0RpEXcLrRw_ggmojVrZ'};
  if(token)headers.Authorization='Bearer '+token;
  const response=await fetch('https://iigmrqehadfhmiqhhvtr.supabase.co/auth/v1/'+path,{
    method:token?'PUT':'POST',headers,body:JSON.stringify(data),credentials:'omit',
    cache:'no-store',redirect:'error',signal:AbortSignal.timeout(18000)
  });
  if(!response.ok)throw response.status;
  if(path==='verify'){
    const session=await response.json();
    if(!session.access_token)throw 401;
    return session.access_token;
  }
}
form.onsubmit=async event=>{
  event.preventDefault();
  if(busy||done||!valid())return;
  if(!reset&&Date.now()<next){status.textContent='Please wait '+Math.ceil((next-Date.now())/1000)+' seconds before requesting another code.';return;}
  if(reset&&pass.value!==repeat.value){status.textContent='Passwords do not match.';repeat.focus();return;}
  if(reset&&pass.value.length<8){status.textContent='Use at least 8 characters.';pass.focus();return;}
  busy=submit.disabled=change.disabled=true;
  email.readOnly=true;
  status.textContent=reset?'Checking your code…':'Requesting a code…';
  let updating=false;
  try{
    if(!reset){
      await request('recover',{email:email.value});
      next=Date.now()+60000;
      stage(true);
      status.textContent='If this email is registered, check your inbox and spam folder for a code.';
    }else{
      const data={email:email.value,token:code.value.trim(),type:'recovery'};
      const password=pass.value;
      clear();
      for(const field of [code,pass,repeat])field.disabled=true;
      const access=await request('verify',data);
      updating=true;
      await request('user',{password},access);
      done=form.hidden=true;
      el('title').textContent='Password updated';
      el('intro').textContent='Open Moonbell Odyssey and sign in with your new password.';
      el('title').focus();
    }
  }catch(error){
    if(updating)stage(false);
    status.textContent=error===429?'Too many attempts. Please wait before trying again.':
      updating?(error===422?'Choose a different password. Request a new code to try again.':'Update unconfirmed. Try signing in first, then request a new code if needed.'):
      reset&&[400,401,403,422].includes(error)?'Invalid or expired code. Try again or request a new code.':
      'Could not complete the request. Check your connection and try again.';
  }finally{
    busy=submit.disabled=change.disabled=false;
    email.readOnly=reset;
    if(reset&&!done)for(const field of [code,pass,repeat])field.disabled=false;
  }
};
const dialog=el('account-recovery');
if(dialog)dialog.addEventListener('close',()=>{
  if(done){
    form.reset();
    done=form.hidden=false;
    stage(false);
  }
});
window.addEventListener('pagehide',clear);
form.hidden=false;
})();
