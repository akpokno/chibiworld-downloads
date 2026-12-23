(()=>{
  const form=document.querySelector('#player-note');
  const status=document.querySelector('#note-status');
  const button=form.querySelector('button');
  const count=document.querySelector('#characters');
  const comment=form.elements.message;
  const show=(text,bad=false)=>{
    status.classList.toggle('error',bad);
    status.textContent=text;
  };
  const counter=()=>{count.textContent=comment.value.length+' / 1200'};
  form.addEventListener('input',()=>{
    counter();
    if(!button.disabled)show('');
  });
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(button.disabled)return;
    const data=Object.fromEntries(new FormData(form));
    if(Array.from(data.message.trim()).length<5){
      show('Please add a little more detail (at least 5 characters).',true);
      comment.focus();return;
    }
    if(!/^[a-zA-Z0-9._ -]{0,20}$/.test(data.build)){
      show('Enter a version such as v32 or leave it blank.',true);
      form.elements.build.focus();return;
    }
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),12000);
    const fields=[...form.elements];
    fields.forEach(el=>el.disabled=true);
    show('Sending your note…');
    try{
      const response=await fetch('https://176.9.0.217/feedback/submit',{
        method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',
        signal:controller.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify(data)
      });
      if(response.status===429)return show('Please wait a minute before sending another note.',true);
      if(!response.ok)throw Error();
      const {ref}=await response.json();
      if(!/^[a-f0-9]{16}$/.test(ref))throw Error();
      form.reset();counter();
      show('Thank you! Your private note reached the team. Reference '+ref+'.');
    }catch{
      show('Delivery wasn’t confirmed. Your note is still here. Please try again.',true);
    }finally{
      clearTimeout(timeout);
      fields.forEach(el=>el.disabled=false);
    }
  });
  counter();button.disabled=false;
})();
