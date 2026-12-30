'use strict';
(()=>{
  const dialog=document.querySelector('#account-recovery');
  const form=dialog.querySelector('#recover');
  if(!dialog.showModal||form.hidden)return;
  for(const a of document.querySelectorAll('a[href="forgot-password.html"]')){
    a.setAttribute('aria-haspopup','dialog');
    a.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      dialog.showModal();
      dialog.scrollTop=0;
      dialog.querySelector(form.hidden?'#title':dialog.querySelector('#email').readOnly?'#code':'#email').focus({preventScroll:true});
    });
  }
  for(const b of dialog.querySelectorAll('.close-form,.home'))b.onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{
    for(const input of dialog.querySelectorAll('input'))if(input.id!=='email')input.value='';
  });
})();
