const $ = s => document.querySelector(s);
const title = s => s[0].toUpperCase()+s.slice(1);
const lore = [
  'Hold the front line with a shield, or trade defense for fast, sweeping sword strikes.',
  'Wield a heavy axe and shake the ground to disrupt groups of enemies.',
  'Fight from a distance with volleys of arrows and traps that slow enemies down.',
  'Strike from stealth with twin blades or wear down a group with poison.',
  'Chain spells between enemies and control space with frost and fire.',
  'Balance healing with bursts of light, then specialize in support or damage.'
];
const positions = ['single target','area','cone','line','ring','chain','self','party','ally','passive'];
const labels = ['Single target','Area','Cone','Line','Ring','Chain','Self','Party','Ally','Passive'];
const shapeLabel = shape => shape==='single' ? labels[0] : labels[positions.indexOf(shape)] || title(shape);
roster.forEach((hero,i)=>{
  const button = document.createElement('button');
  button.className = 'heroCard';
  button.innerHTML = '<span class="portrait" aria-hidden="true" style="--x:'+i%3*50+'%;--y:'+Math.floor(i/3)*100+'%"></span><strong>'+title(hero.id)+'</strong>';
  button.onclick = ()=>selectHero(i);
  $('#classesList').append(button);
});
function selectHero(i){
  const hero = roster[i];
  Array.from($('#classesList').children).forEach((el,j)=>el.setAttribute('aria-pressed',j===i));
  $('#identity').innerHTML = '<h3>'+title(hero.id)+'</h3><p>'+lore[i]+'</p><span>Basic attack · '+hero.basic+'</span>';
  $('#kits').replaceChildren();
  for(const [name,skills] of Object.entries(hero.kits)){
    const tab = document.createElement('button');
    tab.textContent = name==='starter' ? 'Starter skills' : title(name);
    tab.onclick = ()=>{
      for(const item of $('#kits').children)item.setAttribute('aria-pressed',item===tab);
      $('#skills').innerHTML=skills.map(s=>{
        const info=[s.guardPercent ? 'Passive · PvE & PvP' : shapeLabel(s.shape)];
        if(s.shape==='ring'||s.shape==='party')info.push('Radius '+s.radius+' m');
        else if(s.range)info.push('Range '+s.range+' m');
        if(s.shape==='area')info.push('Radius '+s.radius+' m');
        if(s.cap>1)info.push('Max '+s.cap);
        if(s.support&&s.duration)info.push(s.duration+'s duration');
        if(s.power)info.push('Power '+s.power+(s.hits>1?' × '+s.hits:''));
        if(s.cd)info.push(s.cd+'s cooldown');
        if(s.cost)info.push('Cost '+s.cost);
        return '<article class="skill'+(s.guardPercent?' guard':'')+'"><b>Lv. '+s.level+'</b><div><strong>'+s.name+'</strong><p>'+s.desc+'</p><div class="stats">'+info.join(' · ')+'</div></div></article>';
      }).join('');
    };
    $('#kits').append(tab);
  }
  $('#kits').firstElementChild.click();
}
selectHero(0);
const menu=$('#menu'),nav=$('#nav');
function toggle(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.textContent=open?'×':'☰';
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function updateNav(){
  const current=Array.from(document.querySelectorAll('main>section')).filter(el=>el.getBoundingClientRect().top<=window.innerHeight*.38).pop();
  for(const a of nav.children)a.classList.toggle('active',a.hash==='#'+current?.id);
}
window.addEventListener('scroll',updateNav,{passive:true});
updateNav();
