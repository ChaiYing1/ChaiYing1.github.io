'use strict';

// This host may answer a byte-range request with the entire MP4. Blob URLs
// guarantee seeking even then. Overlapping views of a clip share its download.
const mediaFiles=new Map();
function obtainMP4(path){
 if(location.protocol==='file:')return Promise.resolve(path);
 if(mediaFiles.has(path))return mediaFiles.get(path).file;
 const controller=new AbortController();
 const file=fetch(path,{signal:controller.signal}).then(async response=>{
  if(!response.ok)throw Error('Video unavailable');
  const blob=await response.blob();
  if(!blob.size||blob.type.startsWith('text/'))throw Error('Invalid video');
  return URL.createObjectURL(blob.type==='video/mp4'?blob:blob.slice(0,blob.size,'video/mp4'));
 }).catch(error=>{
  if(mediaFiles.get(path)?.file===file)mediaFiles.delete(path);
  throw error;
 });
 mediaFiles.set(path,{file,controller});
 return file;
}
function releaseMP4(path){
 const item=mediaFiles.get(path);
 if(!item||Array.from(players).some(p=>p.path===path))return;
 mediaFiles.delete(path);
 item.controller.abort();
 item.file.then(url=>URL.revokeObjectURL(url),()=>{});
}
function warmMP4(anchor,path){
 if(location.protocol==='file:'||navigator.connection?.saveData||!window.IntersectionObserver)return;
 const nearby=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return;
  nearby.disconnect();
  obtainMP4(path).catch(()=>{});
 },{rootMargin:'240px'});
 nearby.observe(anchor);
}

const players=new Set();
function syncPlayers(){for(const player of players)player.sync()}
document.addEventListener('visibilitychange',syncPlayers);
window.addEventListener('pageshow',syncPlayers);

// Keep play intent separate from temporary pauses while offscreen, during a
// scrub, or behind an expanded clip. Neighboring examples can play together.
function makePlayer(v,zone,{mode='',rate=1,time=0,onTime,ready,anchor=null,title='video'}={}){
 const camera=mode==='camera',main=mode==='main',path=v.dataset.src;
 const slider=zone.querySelector('input'),toggle=zone.querySelector('.toggle');
 const output=zone.querySelector('output'),speed=zone.querySelector('.speed');
 output.setAttribute('aria-live','off');
 const end=zone.querySelector('.duration');
 const status=document.createElement('span');
 status.className='media-status';status.setAttribute('role','status');
 (zone.querySelector('.transport')||zone).append(status);
 const label=camera?'synchronized views':main?'folding sequence':title;
 let target=time,wanted=!!anchor,prepared=false,loading=false,disposed=false;
 let pointer=null,seekFrame=0,clockFrame=0,failed=false,inView=!anchor;
 let observer;
 const player={path,startAt,sync,time:()=>target,wantsPlay:()=>wanted,rate:()=>rate,dispose,toggle:togglePlayback};
 players.add(player);
 v.defaultMuted=true;v.muted=true;v.playsInline=true;v.loop=true;
 v.defaultPlaybackRate=v.playbackRate=rate;
 function allowed(){
  return !document.hidden&&(movie.open?movie.contains(zone):inView);
 }
 function display(t){
  const frame=Math.min(2815,Math.floor(t*50+.0001));
  slider.value=camera?frame:slider.disabled?0:t;
  slider.style.setProperty('--pos',(100*slider.value/slider.max)+'%');
  const text=camera?String(frame).padStart(4,'0')+' / 2815':clock(t);
  if(output.textContent!==text)output.textContent=text;
  slider.setAttribute('aria-valuetext',text);
  onTime?.(t);
 }
 function refresh(){
  const action=(wanted?'Pause ':'Play ')+label;
  toggle.setAttribute('aria-label',action);
  toggle.innerHTML=icon(wanted?'pause':'play');
  if(main)zone.querySelector('.cinema').setAttribute('aria-label',action);
  if(speed)speed.textContent=rate+'×';
  toggle.setAttribute('aria-busy',String(loading));
  const msg=failed?'Video unavailable. Press play to retry.':loading?'Loading video…':'';
  status.textContent=msg;status.hidden=!msg;
 }
 function tick(){
  cancelAnimationFrame(clockFrame);
  if(disposed||!prepared||pointer!==null||v.seeking)return;
  target=v.currentTime;
  display(target);
  if(!v.paused)clockFrame=requestAnimationFrame(tick);
 }
 function sync(){
  if(disposed)return;
  if(!wanted||!allowed()||pointer!==null){
   if(!v.paused)v.pause();
   return;
  }
  if(!prepared){prepare();return}
  if(!v.paused)return;
  v.muted=true;
  v.play().catch(err=>{
   if(!disposed&&err.name!=='AbortError'&&allowed()){wanted=false;refresh()}
  });
 }
 function applySeek(){
  if(!prepared||disposed)return;
  target=Math.max(0,Math.min(target,v.duration-.005));
  if(Math.abs(v.currentTime-target)>.0001)v.currentTime=target;
  sync();
 }
 function fail(){
  if(disposed)return;
  prepared=loading=wanted=false;
  failed=true;refresh();
 }
 function prepare(){
  if(loading||prepared||disposed)return;
  loading=true;failed=false;refresh();
  obtainMP4(path).then(url=>{
   if(disposed)return;
   v.preload='auto';
   v.src=url;
  },fail);
 }
 function startAt(t,play=true,newRate=rate){
  if(disposed)return;
  wanted=play;target=t;
  rate=newRate;
  v.defaultPlaybackRate=v.playbackRate=rate;
  if(!wanted)v.pause();
  display(t);
  if(prepared)applySeek();else prepare();
  refresh();
 }
 function togglePlayback(){
  if(wanted){wanted=false;v.pause();refresh();return}
  startAt(v.ended?0:target);
 }
 function position(){
  return camera?(slider.valueAsNumber+.5)/50:slider.valueAsNumber;
 }
 function preview(){
  if(pointer===null){startAt(position(),wanted);return}
  target=position();display(target);
  if(!prepared)prepare();
  if(!seekFrame)seekFrame=requestAnimationFrame(()=>{seekFrame=0;applySeek()});
 }
 function release(e){
  if(pointer!==e.pointerId)return;
  pointer=null;
  cancelAnimationFrame(seekFrame);seekFrame=0;
  startAt(position(),e.type==='pointerup');
 }
 slider.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return;
  pointer=e.pointerId;
  slider.setPointerCapture(e.pointerId);
  v.pause();wanted=false;refresh();
 });
 slider.addEventListener('input',preview);
 for(const event of ['pointerup','pointercancel','lostpointercapture'])slider.addEventListener(event,release);
 toggle.onclick=togglePlayback;
 if(speed)speed.onclick=()=>{
  const rates=[1,1.5,2,3,.5];
  rate=rates[(rates.indexOf(rate)+1)%rates.length];
  v.defaultPlaybackRate=v.playbackRate=rate;
  refresh();
 };
 v.onloadedmetadata=()=>{
  if(disposed)return;
  if(!Number.isFinite(v.duration)||!v.duration){fail();return}
  if(!camera){slider.max=v.duration;if(end)end.textContent=clock(v.duration)}
  slider.disabled=false;
  prepared=true;loading=false;
  v.playbackRate=rate;
  display(target);refresh();applySeek();
 };
 v.onloadeddata=()=>{if(!disposed)ready?.()};
 v.onplaying=tick;
 v.onseeked=tick;
 v.ontimeupdate=()=>{if(v.paused)tick()};
 v.onerror=fail;
 function dispose(){
  disposed=true;
  observer?.disconnect();players.delete(player);
  cancelAnimationFrame(clockFrame);cancelAnimationFrame(seekFrame);
  v.onloadedmetadata=v.onloadeddata=v.onplaying=v.onseeked=v.ontimeupdate=v.onerror=null;
  v.pause();v.removeAttribute('src');v.load();
  releaseMP4(path);
 }
 display(target);
 refresh();
 if(anchor){
  if(window.IntersectionObserver){
   observer=new IntersectionObserver(entries=>{
    inView=entries[entries.length-1].isIntersecting;
    sync();
   });
   observer.observe(anchor);
  }else{inView=true;sync()}
 }
 return player;
}
