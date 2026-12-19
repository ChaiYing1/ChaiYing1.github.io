'use strict';
const byId = id => document.getElementById(id);

const demo=byId('film'),movie=demo.querySelector('video'),robot=byId('robot');
function autoPlay(v){
  v.defaultMuted=true;v.muted=true;v.autoplay=true;v.loop=true;v.playsInline=true;
  v.play().catch(()=>{});
}
byId('demo').onclick=e=>{
  e.preventDefault();
  if(!movie.hasAttribute('src'))movie.src=movie.dataset.src;
  demo.showModal();
  movie.muted=false;
  movie.play().catch(error=>{
    // Direct #Demo links may need a user gesture on the native player.
    if(error.name==='NotAllowedError' && demo.open)movie.focus();
  });
};
byId('close').onclick=()=>demo.close();
demo.addEventListener('click',e=>{if(e.target===demo)demo.close()});
demo.onclose=()=>{movie.pause();byId('demo').focus({preventScroll:true})};
for(const [name,value] of [['GAF',60.4],['Act3D',53.1],['ManiGaussian',50.1],['Diffusion Policy',44.7]]){
  const row=document.createElement('div');
  row.className='bar';row.style.setProperty('--n',value+'%');
  row.innerHTML='<b>'+name+'</b><i></i><span>'+value+'%</span>';
  byId('bars').append(row);
}
const robotTasks=[['pick_apple','Place Apple','6 / 10'],['push_button','Push Button','10 / 10'],['close_door','Close Door','8 / 10'],['pick_cup','Pick Cup','7 / 10']];
for(const [id,label,score] of robotTasks){
  const b=document.createElement('button');
  const url='assets/robot/'+id;
  b.innerHTML='<video src="'+url+'.mp4" poster="'+url+'.jpg" width="960" height="540" muted autoplay loop playsinline aria-hidden="true" tabindex="-1"></video>'+label+'<span>'+score+'</span>';
  b.setAttribute('aria-pressed',id==='pick_apple');
  b.onclick=()=>{
    if(b.getAttribute('aria-pressed')!=='true'){
      byId('tasks').querySelector('[aria-pressed=true]').setAttribute('aria-pressed','false');
      b.setAttribute('aria-pressed','true');
      robot.src=url+'.mp4';robot.poster=url+'.jpg';robot.setAttribute('aria-label',label);
    }
    autoPlay(robot);
  };
  byId('tasks').append(b);
}
const toggle=byId('menu'),nav=byId('nav');
function setMenu(show){nav.classList.toggle('open',show);toggle.setAttribute('aria-expanded',show)}
toggle.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if (e.key==='Escape')setMenu(false)});
byId('copy').onclick=async ()=>{
  const text=byId('bib'),status=byId('copyLabel');
  try{
    await navigator.clipboard.writeText(text.textContent);status.textContent='Copied';
  }catch{
    const sel=getSelection();sel.removeAllRanges();const r=document.createRange();r.selectNodeContents(text);sel.addRange(r);
    if(document.execCommand('copy')){sel.removeAllRanges();status.textContent='Copied'}else status.textContent='Text selected';
  }
  setTimeout(()=>status.textContent='Copy BibTeX',2200);
};
document.querySelectorAll('main video').forEach(autoPlay);
const videoObserver=new IntersectionObserver(items=>{
  for(const item of items)if(item.isIntersecting && item.target.paused && !item.target.dataset.userPaused)autoPlay(item.target);
});
for(const v of document.querySelectorAll('main video')){
  v.addEventListener('pause',()=>{if(v.matches(':focus')&&!v.seeking&&!document.hidden)v.dataset.userPaused='1'});
  v.addEventListener('play',()=>{delete v.dataset.userPaused});
  videoObserver.observe(v);
}

// Continue to support links to the original project page's sections.
function followLegacyFragment(){
  const id=location.hash.slice(1);
  if(id==='Demo'){
    if(!demo.open)byId('demo').click();
  }else if(id==='bibtexCode'||id==='copyBibtexBtn'){
    byId('citation').scrollIntoView();
  }
}
window.addEventListener('hashchange',followLegacyFragment);
demo.addEventListener('close',()=>{
  if(location.hash==='#Demo')history.replaceState(null,'',location.pathname+location.search);
});
followLegacyFragment();
