'use strict';

const $=(q,scope=document)=>scope.querySelector(q);
const $$=(q,scope=document)=>Array.from(scope.querySelectorAll(q));
const icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const clock=t=>[Math.floor(t/60),Math.floor(t%60)].map(n=>String(n).padStart(2,'0')).join(':');
for(const button of $$('[data-link]')){
 const url=projectLinks[button.dataset.link].trim();
 if(!url)continue;
 button.href=url;
 button.removeAttribute('aria-disabled');
 button.querySelector('.coming-soon')?.remove();
}
const menu=$('#menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.setAttribute('aria-expanded',false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.setAttribute('aria-expanded',false)});

const fold=$('#fold-video'),cams=$('#cams-video'),movie=$('#theater'),body=$('#film-body');
// Table 9, Fold Box. Cue times include the approach, thumbnails show the contact.
// Continuous playback includes the 10-second lead-in before the first movement.
const chapters=[
 [10, 'Box pulling',         'Pull the box closer'],
 [29, 'Edge flattening',     'Flatten the upper edge'],
 [48, 'Box fixation',        'Hold the box in place'],
 [58, 'Left bottom folding', 'Fold the left bottom edge'],
 [76, 'Right bottom folding','Fold the right bottom edge'],
 [96, 'Object placement',    'Place the pumpkin inside'],
 [120,'Lid pulling',         'Pull the lid up'],
 [145,'Lid folding',         'Fold the lid over the box'],
 [174,'Front edge securing', 'Secure both front edges'],
 [201,'Final completion',    'Close and deliver the box']
];
// Frame numbers in the 25 fps film. Each thumbnail opens on the exact depicted frame.
// The table above retains the true stage boundaries for the timeline and auto-highlight.
const thumbnailFrames=[575,1000,1413,1775,2275,2850,3463,4238,4875,5350];
const stageNumber=k=>String(k+1).padStart(2,'0');
const chapterList=$('.chapter-list');
chapters.forEach(([,name,action],k)=>{
 const sec=thumbnailFrames[k]/25;
 const btn=document.createElement('button'),id=stageNumber(k);
 btn.dataset.time=sec;
 btn.title=action;
 btn.setAttribute('aria-label','Stage '+id+' of 10 · '+name+' · '+clock(sec));
 btn.innerHTML='<span class="stage-art"><img draggable="false" alt=""><small class="stage-time">'+clock(sec)+'</small></span>'+
  '<span class="stage-title"><span>'+id+'</span>'+name+'</span>';
 const photo=$('img',btn),fallback='static/images/fold-'+id+'.jpg';
 if(typeof foldPreviews!=='undefined'&&foldPreviews[k]){
  photo.addEventListener('error',()=>{photo.src=fallback},{once:true});
  photo.src=foldPreviews[k];
 }else photo.src=fallback;
 chapterList.append(btn);
});
const stageButtons=$$('button',chapterList);
const earlier=$('.stage-rail .prev'),later=$('.stage-rail .next');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let drag=null,dragged=false;
function stageWidth(){
 return stageButtons[1].getBoundingClientRect().left-stageButtons[0].getBoundingClientRect().left;
}
function scrollStages(first,animated=true){
 const left=Math.round(first)*stageWidth();
 chapterList.scrollTo({left,behavior:animated&&!reducedMotion.matches?'smooth':'instant'});
}
function stageControls(){
 earlier.disabled=chapterList.scrollLeft<1;
 later.disabled=chapterList.scrollWidth-chapterList.clientWidth-chapterList.scrollLeft<1;
}
function followStage(animated=true){
 if(drag||currentStage<0)return;
 const count=Math.round(chapterList.clientWidth/stageWidth());
 scrollStages(currentStage-Math.floor((count-1)/2),animated);
}
earlier.onclick=()=>scrollStages(chapterList.scrollLeft/stageWidth()-1);
later.onclick=()=>scrollStages(chapterList.scrollLeft/stageWidth()+1);
chapterList.addEventListener('scroll',stageControls,{passive:true});
// Leave touch gestures to the browser. A mouse drag browses the strip without seeking.
chapterList.addEventListener('pointerdown',e=>{
 dragged=false;
 if(e.pointerType!=='mouse'||e.button!==0)return;
 drag={id:e.pointerId,x:e.clientX,scroll:chapterList.scrollLeft};
 e.target.setPointerCapture(e.pointerId);
});
chapterList.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const dx=drag.x-e.clientX;
 if(!dragged&&Math.abs(dx)<5)return;
 dragged=true;
 chapterList.classList.add('dragging');
 chapterList.scrollLeft=drag.scroll+dx;
});
chapterList.addEventListener('lostpointercapture',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 drag=null;
 chapterList.classList.remove('dragging');
 if(dragged)scrollStages(chapterList.scrollLeft/stageWidth());
});
chapterList.addEventListener('click',e=>{
 if(dragged&&e.detail){e.preventDefault();e.stopPropagation()}
},true);
chapterList.addEventListener('keydown',e=>{
 const index=stageButtons.indexOf(e.target);
 if(index<0||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 e.preventDefault();
 const next=e.key==='Home'?0:e.key==='End'?stageButtons.length-1:index+(e.key==='ArrowRight'?1:-1);
 stageButtons[next]?.focus();
});
const timeline=$('#fold-player input');
const marks=chapters.map(([sec])=>{
 const fraction=sec/Number(timeline.max);
 return 'calc('+fraction*100+'% + '+(6.5-13*fraction)+'px)';
});
timeline.style.setProperty('--cues',marks.map(x=>'linear-gradient(var(--bg), var(--bg)) '+x+' center / 2px 5px no-repeat').join(','));
let currentStage=-1;
function displayStage(t){
 let k=0;
 while(k+1<chapters.length&&t>=chapters[k+1][0])k++;
 if(currentStage===k)return;
 const initial=currentStage===-1;
 currentStage=k;
 $('.shot-label').textContent=stageNumber(k)+' / 10  ·  '+chapters[k][2];
 stageButtons.forEach((el,j)=>el.setAttribute('aria-current',j===k));
 if(!initial)followStage();
}
fold.addEventListener('play',()=>followStage());
new ResizeObserver(()=>{
 if(!fold.paused)followStage(false);
 stageControls();
}).observe(chapterList);

const cameras=['Overhead','Low angle','Left wrist','Right wrist'];
$('.cameras').innerHTML=cameras.map((name,i)=>`<button aria-label="Enlarge ${name.toLowerCase()} view" class="${i===2?'selected':''}"><span class="cam-view"><img loading="lazy" src="static/images/cam${i}.jpg" alt=""><canvas width="512" height="384"></canvas><span class="zoom">${icon('full')}</span></span><small>0${i+1}</small>${name}</button>`).join('');
const pictures=$$('.cam-view canvas').map(el=>el.getContext('2d'));
let bigView,idx=2, tick=0;
function paintCameras(){
 if(cams.readyState<2)return;
 const w=cams.videoWidth/2, h=cams.videoHeight/2;
 const draw=(ctx,i)=>ctx.drawImage(cams,i%2*w,Math.floor(i/2)*h,w,h,0,0,512,384);
 pictures.forEach(draw);
 if(bigView)draw(bigView,idx);
}
function updateView(){
 cancelAnimationFrame(tick);
 paintCameras();
 if(!cams.paused)tick=requestAnimationFrame(updateView);
}
['playing','seeked','loadeddata','pause'].forEach(ev=>cams.addEventListener(ev,updateView));
const folding=makePlayer(fold,$('#fold-player'),{
 mode:'main',time:8.5,anchor:$('#fold-player'),onTime:displayStage,ready:()=>$('.cinema').classList.add('started')
});
const angles=makePlayer(cams,$('#cam-controls'),{mode:'camera',anchor:$('.cameras')});
warmMP4($('#fold-player'),fold.dataset.src);
warmMP4($('.cameras'),cams.dataset.src);
$('.cinema').onclick=folding.toggle;
stageButtons.forEach(btn=>btn.onclick=()=>folding.startAt(Number(btn.dataset.time)+.02));

const sims={libero:'LIBERO',robotwin:'RoboTwin 2.0'};
const number=n=>String(n).padStart(2,'0');
const position=(i,len)=>number(i+1)+' / '+number(len);
function arrows(label){
 return `<button class="round prev" aria-label="Previous ${label}">${icon('next')}</button><button class="round next" aria-label="Next ${label}">${icon('next')}</button>`;
}
function connectArrows(root,move){
 $('.prev',root).onclick=()=>move(-1);
 $('.next',root).onclick=()=>move(1);
}
function markSelected(el,i){$$('button',el).forEach((b,k)=>b.setAttribute('aria-pressed',i===k))}
function setupFeatures(sim){
 const name=sims[sim], root=$('#feature-'+sim);
 const set=experiments.features.filter(f=>f.sim===sim);
 let index=0,stage=3,teacher=false;
 root.innerHTML=`<div class="feature-nav">
  <h3>${name}</h3>
  <div class="change"><small class="feature-pos"></small>${arrows(name+' feature task')}</div></div>
  <p class="feature-title" aria-live="polite"></p>
  <div class="heatmaps">
   <figure><img loading="lazy" alt=""><figcaption><button class="ref" title="Toggle RGB and teacher"><span>Future RGB</span><svg viewBox="0 0 20 20"><path d="M2 6H18l-4-4M18 14H2l4 4"/></svg></button></figcaption></figure>
   <figure><img loading="lazy" alt=""><figcaption>Continued alignment</figcaption></figure>
   <figure><img loading="lazy" alt=""><figcaption>GAF-WAM</figcaption></figure>
  </div>
  <div class="switch" role="group" aria-label="${name} training stage"><button>Stage 1</button><button>Epoch 1</button><button>Epoch 3</button><button>Epoch 6</button></div>`;
 function render(){
  const f=set[index], first=teacher?'VGGT teacher':'Future RGB';
  const label=sim==='libero'?f.title:f.title.split(' · ')[0]+' · '+f.condition;
  $('.feature-title',root).textContent=label;
  $('.feature-pos',root).textContent=position(index,set.length);
  $('.ref span',root).textContent=first;
  const ref=$('.ref',root);
  ref.title='Show '+(teacher?'future RGB':'VGGT teacher');
  ref.setAttribute('aria-label',ref.title+' for '+label);
  markSelected($('.switch',root),stage);
  const sources=[teacher?f.teacher:f.rgb,f.baseline[stage],f.ours[stage]];
  $$('.heatmaps img',root).forEach((img,k)=>{
   img.src='static/images/features/'+sim+'/'+sources[k];
   img.alt=[first,'Continued alignment','GAF-WAM'][k]+' · '+label+(k?' · '+$$('.switch button',root)[stage].textContent:'');
  });
 }
 connectArrows(root,d=>{index=(index+d+set.length)%set.length;render()});
 $$('.switch button',root).forEach((b,k)=>b.onclick=()=>{stage=k;render()});
 $('.ref',root).onclick=()=>{teacher=!teacher;render()};
 render();
}

// A visible card has its own video and seek bar. Expand from the exact
// playback position, and return to the same frame when the dialog closes.
function inlineFilm(slot,film,title,poster,expand,time=0){
 slot.player?.dispose();
 slot.innerHTML=`<button class="clip"><video muted playsinline loop preload="none"></video></button>
 <div class="transport compact">
  <button class="toggle"></button>
  <input type="range" min="0" max="1" step="0.01" value="0" disabled>
  <output aria-live="off">00:00</output><span class="duration">00:00</span>
  <button class="enlarge">${icon('full')}</button>
 </div>`;
 const video=$('video',slot),clip=$('.clip',slot);
 video.dataset.src='video/'+film+'.mp4';
 video.poster=poster;
 clip.dataset.film=film;clip.dataset.title=title;
 $('input',slot).setAttribute('aria-label','Seek in '+title);
 const player=makePlayer(video,$('.transport',slot),{anchor:slot,title,time});
 slot.player=player;
 function view(){openFilm(film,title,player,poster)}
 for(const b of [clip,$('.enlarge',slot)]){
  b.setAttribute('aria-label','Enlarge '+title);
  b.onclick=expand||view;
 }
 return view;
}


// Standard evaluation stays separate from the shifted-target videos.
const filmExamples=$('#film-examples');
const methods=['LingBot-VA','Fast-WAM','X-WAM','ACG-WAM','GAF-WAM'];
function setupBenchmark(sim){
 const lib=sim==='libero',name=sims[sim],root=$('#'+sim);
 const suites=lib?['Spatial','Object','Goal','Long']:['Clean','Randomized'];
 const means=suites.map(key=>methods.map((_,i)=>{
  const s=experiments.scores[key];
  return (s.reduce((sum,row)=>sum+row[i+1],0)/s.length).toFixed(2);
 }));
 let current=lib?3:1;
 const offsets=suites.map(()=>0);
 root.insertAdjacentHTML('beforeend',`<div class="suite-tabs" role="group" aria-label="${name} subsets">${suites.map((s,i)=>`<button><span>${s}</span><b>${means[i][4]}%</b></button>`).join('')}</div>
 <div class="suite-body"><div class="sample"><div class="sample-photo">
 <div class="inline-media"></div>
 <p aria-live="polite"></p></div>
 <div class="sample-controls"><small></small>${arrows(name+' example')}</div></div>
 <div class="comparison"></div></div>
 <details class="scores"><summary></summary><div class="data-panel" tabindex="0" role="region" aria-label="Task scores"></div></details>`);
 const slot=$('.inline-media',root);
 const group=()=>experiments.examples[suites[current]];
 function photo(){
  const s=suites[current],set=group(),idx=offsets[current],f=set[idx];
  const label=`${name} · ${s} · ${f.title}`;
  inlineFilm(slot,f.film,label,f.poster,playExample);
  $('.sample-photo p',root).textContent=f.title;
  $('.sample-controls',root).hidden=set.length===1;
  $('.sample-controls small',root).textContent=position(idx,set.length);
 }
 function step(delta){
  const n=group().length;
  offsets[current]=(offsets[current]+delta+n)%n;
  photo();
 }
 function playExample(){
  const set=group(),idx=offsets[current];
  filmExamples.hidden=set.length<2;
  movie.dataset.benchmark=sim;
  $('small',filmExamples).textContent=position(idx,set.length);
  connectArrows(filmExamples,delta=>{step(delta);playExample()});
  openFilm(set[idx].film,$('.clip',slot).dataset.title,slot.player,set[idx].poster);
 }
 function render(){
  const s=suites[current],data=experiments.scores[s],avg=means[current];
  markSelected($('.suite-tabs',root),current);
  photo();
  $('.comparison',root).innerHTML=`<small>${s} / Success rate</small>`+[4,0,1,2,3].map(i=>`<div class="method-score"><span>${methods[i]}</span><b>${avg[i]}%</b><i style="--rate:${avg[i]}%"></i></div>`).join('');
  $('summary',root).innerHTML=`${s} · All ${data.length} task scores <span>${lib?50:100} trials per task</span>`;
  const panel=$('.data-panel',root);
  panel.innerHTML=`<table><caption>${name} · ${s} · Success rate (%)</caption><thead><tr><th>Task</th>${[4,0,1,2,3].map(i=>`<th>${methods[i]}</th>`).join('')}</tr></thead>
  <tbody>${data.map(row=>`<tr><th scope="row">${row[0]}</th>${[5,1,2,3,4].map(i=>`<td>${row[i]}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  panel.scrollTop=panel.scrollLeft=0;
 }
 $$('.suite-tabs button',root).forEach((b,j)=>b.onclick=()=>{if(current!==j){current=j;render()}});
 connectArrows(root,step);
 render();
}

function shiftMarker(shot,f){
 const [a,b,x,y]=f.displacement;
 const w=shot.clientWidth,h=shot.clientHeight,aspect=f.sim==='libero'?1:4/3;
 if(!w||!h)return;
 const iw=Math.max(w,h*aspect),ih=iw/aspect;
 const px=x*iw/100+(w-iw)*.12,py=y*ih/100+(h-ih)*.58;
 const angle=Math.atan2((y-b)*ih,(x-a)*iw);
 const len=w*.115,offset=.075*w;
 let sx=px-Math.cos(angle)*len*.48,sy=py-Math.sin(angle)*len*.48;
 const side=py>h*.77?-1:1;
 sx-=side*Math.sin(angle)*offset*Math.sign(Math.cos(angle));
 sy+=side*Math.abs(Math.cos(angle))*offset;
 sx=Math.min(.91*w,Math.max(.09*w,sx));sy=Math.min(.9*h,Math.max(.1*h,sy));
 const node=$('.shift',shot);
 node.setAttribute('viewBox','0 0 '+w+' '+h);
 $('use',node).setAttribute('transform','translate('+sx+' '+sy+') rotate('+(angle*180/Math.PI)+') scale('+(len/17)+') translate(-10 -10)');
}
function setupTest(sim){
 const real=sim==='real',name=real?'Real world':sims[sim];
 const set=real?[{title:'Pumpkin into box',id:'pumpkin',suite:'Fold Box'}]:experiments.tests.filter(t=>t.sim===sim);
 const row=document.createElement('article');
 row.className='test-example '+sim;row.id='test-'+sim;
 let index=0;
 row.innerHTML=`<div class="test-summary"><small class="test-suite"></small><strong>${name}</strong><span class="test-name" aria-live="polite"></span>
 <div class="test-nav">${real?'':arrows(name+' robustness example')}</div>
 </div><div class="inline-media"></div>`+
 [0,1,2].map(i=>`<button class="test-shot"><span class="shot-name">${['Before','Target moves','Recovery'][i]}</span><img loading="lazy" alt="${['Before movement','Target shifted','Recovery'][i]}">${i===1&&real?icon('next'):''}</button>`).join('');
 $('.robust-grid').append(row);
 const target=$$('.test-shot',row)[1];
 if(!real){
  target.insertAdjacentHTML('beforeend','<svg class="shift" aria-hidden="true"><use width="20" height="20" href="#next"/></svg>');
  new ResizeObserver(()=>shiftMarker(target,set[index])).observe(target);
 }
 function render(){
  if(!real)shiftMarker(target,set[index]);
  const f=set[index],label=`${name} · ${f.suite} · ${f.title}`;
  $('.test-suite',row).textContent=f.suite+(real?'':'  /  '+position(index,set.length));
  $('.test-name',row).textContent=f.title;
  $$('.test-shot img',row).forEach((img,k)=>img.src=real?`static/images/pumpkin${k}.jpg`:`static/images/${f.id}-${k}.jpg`);
  const film=f.id;
  const expand=inlineFilm($('.inline-media',row),film,label,$('.test-shot img',row).src);
  $$('.test-shot',row).forEach(b=>{
   b.onclick=expand;
   b.setAttribute('aria-label','Enlarge '+label+' · '+$('img',b).alt);
  });
 }
 if(!real)connectArrows(row,d=>{index=(index+set.length+d)%set.length;render()});
 render();
}
for(const sim of ['libero','robotwin']){
 setupFeatures(sim);setupBenchmark(sim);setupTest(sim);
}
setupTest('real');

const trials=[
 ['Fold Box','fold-168','fold',12,96,10,8.5],
 ['Place Fruit','fruit','fruit',18,95,2,5.2],
 ['Stack Blocks','blocks','blocks',16,95,4,6.4]
];
for(const [name,im,film,count,pcs,n,start] of trials){
 const article=document.createElement('article');
 article.innerHTML=`<div class="inline-media"></div>
 <span class="run-title">${name}<small>${n} stages</small></span>
 <span class="meter" style="--fraction:${count*5}%"></span><div class="run-score"><span><strong>${count}</strong> / 20 successful trials</span><span class="pcs">${pcs}% PCS</span></div>`;
 $('.trials').append(article);
 inlineFilm($('.inline-media',article),film,name,'static/images/'+im+'.jpg',null,start);
}

let onClose=()=>{};
function showFilm(title){
 $('#film-title').textContent=title;
 if(!movie.open)movie.showModal();
 syncPlayers();
}
function openFilm(id,title,source,poster=''){
 if(movie.open)onClose();
 const v=document.createElement('video');
 if(poster)v.poster=poster;
 v.dataset.src='video/'+id+'.mp4';
 v.setAttribute('aria-label',title);
 const controls=document.createElement('div');
 controls.className='transport';
 controls.innerHTML='<button class="round toggle"></button><output aria-live="off">00:00</output>'+
  '<input aria-label="Seek in video" type="range" min="0" max="1" step="0.01" value="0" disabled>'+
  '<span class="duration">00:00</span><button class="speed" aria-label="Change playback speed">1×</button>'+
  '<button class="screen" aria-label="Toggle full screen">'+icon('full')+'</button>';
 body.replaceChildren(v,controls);
 const player=makePlayer(v,controls,{rate:source.rate(),title});
 const screen=$('.screen',controls);
 screen.hidden=!document.fullscreenEnabled&&!v.webkitEnterFullscreen;
 screen.onclick=()=>{
  if(document.fullscreenElement)document.exitFullscreen();
  else if(document.fullscreenEnabled)body.requestFullscreen().catch(()=>{});
  else v.webkitEnterFullscreen?.();
 };
 v.onclick=player.toggle;
 showFilm(title);
 player.startAt(source.time());
 onClose=()=>{
  source.startAt(player.time(),player.wantsPlay(),player.rate());
  player.dispose();
 };
}
$('.expand').onclick=()=>openFilm('fold','Fold Box · Full frame',folding);
$$('.cameras button').forEach((b,i)=>b.onclick=()=>{
 idx=i;
 $$('.cameras button').forEach((other,k)=>other.classList.toggle('selected',i===k));
 const big=document.createElement('canvas');big.width=512;big.height=384;bigView=big.getContext('2d');
 const controls=$('#cam-controls');body.replaceChildren(big,controls);
 const preview=$('img',b);if(preview.complete&&preview.naturalWidth)bigView.drawImage(preview,0,0,512,384);
 paintCameras();
 showFilm('Fold Box · '+cameras[i]);
 if(!angles.wantsPlay())angles.startAt(angles.time());
 onClose=()=>{bigView=null;$('.cameras').after(controls)};
});
$('.close',movie).onclick=()=>movie.close();
movie.onclick=e=>{if(e.target===movie)movie.close()};
movie.onclose=()=>{onClose();filmExamples.hidden=true;delete movie.dataset.benchmark;body.replaceChildren();onClose=()=>{};syncPlayers()};
$('#copy-button').onclick=async()=>{
 const txt=$('#bib').textContent, el=$('#copy-button span');let done=false;
 try{await navigator.clipboard.writeText(txt);done=true}
 catch{
  const rng=document.createRange();rng.selectNodeContents($('#bib'));
  const sel=getSelection();sel.removeAllRanges();sel.addRange(rng);
  try{done=document.execCommand('copy')}catch{}
  if(done)sel.removeAllRanges();
 }
 el.textContent=done?'Copied':'Select and copy';
 setTimeout(()=>el.textContent='Copy BibTeX',2200);
};
