'use strict';
(()=>{
  const panel=byId('viewer'),task=byId('task'),frame=byId('frame'),time=byId('time');
  const play=byId('sync'),home=byId('home'),expand=byId('expand'),status=byId('loadStatus');
  const tasks={lift_lid:[10,8],close_microwave:[12,8],close_grill:[15,7],close_laptop:[8,4],toilet_seat_down:[13,7]};
  // Fixed per-task framing keeps both states in register throughout the observation sequence.
  const framing={
    lift_lid:[[-.119,.285,.694],1.22],
    close_microwave:[[-.058,.286,.694],1.13],
    close_grill:[[-.065,.305,.677],1.09],
    close_laptop:[[-.098,.286,.694],1.10],
    toilet_seat_down:[[-.106,.286,.694],1.17]
  };
  const canvases=[byId('now'),byId('future')];
  const views=canvases.map((canvas,i)=>{
    try{return makeRenderer(canvas)}
    catch(err){
      console.warn('Using software 3D preview',err);
      const copy=canvas.cloneNode(false);canvas.replaceWith(copy);canvases[i]=copy;
      return makeRenderer(copy,true);
    }
  });
  const cpu=views.some(v=>v.soft);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const pad=v=>String(v).padStart(2,'0');
  let pair,token=0,busy=false,active=true,elapsed=0,playing=!reduce.matches,timer,resizeNeeded=true;
  let yaw=-.115,pitch=.38,zoom=1,dyaw=0,dpitch=0,wait=0,drag=null;
  let queued=false,redraw=true,last=0,orbit=0,actualIndex=-1;
  let atRest=false;
  const startAngle=()=>{yaw=-.115;pitch=.38;zoom=1;orbit=0;dyaw=dpitch=wait=0;requestDraw()};
  function resize(){
    const w=canvases[0].clientWidth,h=canvases[0].clientHeight;
    if(!w||!h)return;
    const scale=Math.min(cpu?1:Math.max(1.3,Math.min(1.85,devicePixelRatio*1.35)),(cpu?310:896)/w);
    for(const canvas of canvases){
      canvas.width=Math.round(w*scale);
      canvas.height=Math.round(h*scale);
    }
    resizeNeeded=false;
  }
  function requestDraw(){
    redraw=true;wake();
  }
  function wake(){
    if(!queued&&active&&!document.hidden&&!demo.open&&pair){
      queued=true;requestAnimationFrame(render);
    }
  }
  function render(now){
    queued=false;
    if(!active||document.hidden||demo.open||!pair){last=0;return}
    const ms=last?Math.min(250,now-last):0;
    const moving=!drag&&!reduce.matches;
    if(redraw||!last||ms>=(cpu?132:38)){
      if(resizeNeeded)resize();
      last=now;
      if(moving&&now>wait){
        orbit+=ms*.00075;
        const amp=Math.min(1,Math.max(0,(now-wait)*.0005));
        dyaw=Math.sin(orbit)*.127*amp;
        dpitch=Math.sin(orbit*.81)*.022*amp;
      }
      const {width:w,height:h}=canvases[0];
      const [target,magnification]=framing[task.value];
      const camera=orbitCamera(yaw+dyaw,pitch+dpitch,target,1.08,Math.min(w*1.307,h*1.44)*magnification*zoom);
      for(let i=0;i<views.length;i++)views[i].draw(pair[i],camera);
      if(atRest){
        status.hidden=true;panel.setAttribute('aria-busy','false');atRest=false;
      }
      redraw=false;
    }
    if(moving)wake();
  }
  function refreshControls(){
    const verb=playing?'Pause':'Play';
    play.setAttribute('aria-label',verb+' frame sequence');play.title=verb+' frame sequence';
    play.querySelector('use').setAttribute('href',playing?'#i-pause':'#i-play');
  }
  function schedule(delay=1100){
    clearTimeout(timer);
    if(playing&&active&&!document.hidden&&!demo.open&&!drag&&!busy){
      timer=setTimeout(()=>show((actualIndex+1)%Number(frame.max)),delay);
    }
  }
  function updateFrameUI(index){
    const n=Number(frame.max);
    frame.value=index+1;
    frame.style.setProperty('--pct',100*index/(n-1)+'%');
    time.textContent=pad(index+1)+' / '+pad(n);
    frame.setAttribute('aria-valuetext','Observation '+(index+1)+' of '+n);
    [...byId('marks').children].forEach((node,i)=>node.classList.toggle('past',i<=index));
  }
  let pendingTimer;
  async function show(index,initial=false){
    clearTimeout(timer);clearTimeout(pendingTimer);
    const id=++token,key=task.value+'-'+index;
    busy=true;
    panel.setAttribute('aria-busy','true');
    updateFrameUI(index);
    pendingTimer=setTimeout(()=>{status.textContent='Loading 3D Gaussians…';status.hidden=false},300);
    try{
      const data=await gaussianData.load(key);
      if(id!==token)return;
      pair=data;actualIndex=index;
      busy=false;atRest=true;panel.dataset.pair=key;
      clearTimeout(pendingTimer);
      requestDraw();schedule(initial?4400:1100);
    }catch(e){
      if(id!==token)return;
      console.error(e);
      clearTimeout(pendingTimer);busy=false;playing=false;refreshControls();
      panel.setAttribute('aria-busy','false');
      status.hidden=false;status.textContent='Could not load this frame. Select another time or reload the page.';
    }
  }
  function choose(){
    const [n,index]=tasks[task.value];
    frame.max=n;
    byId('marks').innerHTML='<i></i>'.repeat(n);
    startAngle();show(index,true);
  }
  function freeze(){
    playing=false;clearTimeout(timer);refreshControls();
  }
  task.onchange=()=>{clearTimeout(debounce);choose()};
  let debounce;
  frame.oninput=()=>{
    freeze();
    const idx=Number(frame.value)-1;
    updateFrameUI(idx);clearTimeout(debounce);
    debounce=setTimeout(()=>show(idx),42);
  };
  frame.onchange=()=>{clearTimeout(debounce);show(Number(frame.value)-1)};
  play.onclick=()=>{
    if(playing)return freeze();
    playing=true;refreshControls();
    if(!busy)show((actualIndex+1)%Number(frame.max));
  };
  const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
  function takeOver(){
    yaw+=dyaw;pitch+=dpitch;dyaw=dpitch=orbit=0;
    wait=performance.now()+1700;
  }
  for(const canvas of canvases){
    canvas.addEventListener('pointerdown',e=>{
      if(drag||e.button!==0)return;
      clearTimeout(timer);takeOver();
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch};
      canvas.setPointerCapture(e.pointerId);
      panel.classList.add('dragging');
    });
    canvas.addEventListener('pointermove',e=>{
      if(!drag||e.pointerId!==drag.id)return;
      yaw=drag.yaw+(e.clientX-drag.x)/canvas.clientWidth*2.25;
      pitch=clamp(drag.pitch+(e.clientY-drag.y)/canvas.clientHeight*1.45,-.5,1.4);
      requestDraw();
    });
    function release(e){
      if(!drag||drag.id!==e.pointerId)return;
      drag=null;wait=performance.now()+1700;
      panel.classList.remove('dragging');
      schedule(2000);requestDraw();
    }
    for(const event of ['lostpointercapture','pointercancel','pointerup'])canvas.addEventListener(event,release);
    canvas.addEventListener('dblclick',startAngle);
    canvas.addEventListener('keydown',e=>{
      if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','+','-','='].includes(e.key))return;
      e.preventDefault();takeOver();
      if(e.key==='Home')return startAngle();
      if(e.key==='ArrowRight')yaw+=.1;if(e.key==='ArrowLeft')yaw-=.1;
      pitch=clamp(pitch+(e.key==='ArrowDown'?.08:e.key==='ArrowUp'?-.08:0),-.5,1.4);
      if(['+','-','='].includes(e.key))zoom=clamp(zoom*(e.key==='-'?.91:1.1),.72,2.6);
      requestDraw();
    });
    canvas.addEventListener('wheel',e=>{
      if(!e.ctrlKey&&!e.metaKey)return;
      e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.007),.72,2.6);requestDraw();
    },{passive:false});
    canvas.addEventListener('webglcontextlost',e=>e.preventDefault());
    canvas.addEventListener('webglcontextrestored',()=>{views[canvases.indexOf(canvas)]=makeRenderer(canvas);requestDraw()});
  }
  home.onclick=startAngle;
  function setExpanded(state){
    panel.classList.toggle('enlarged',state);
    document.body.classList.toggle('focus-3d',state);
    expand.setAttribute('aria-expanded',String(state));
    expand.setAttribute('aria-label',state?'Close expanded view':'Expand comparison');
    expand.title=expand.getAttribute('aria-label');
    expand.querySelector('path').setAttribute('d',state?'M5 5l14 14M5 19 19 5':'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5');
    resizeNeeded=true;requestDraw();expand.focus({preventScroll:true});
  }
  expand.onclick=()=>setExpanded(!panel.classList.contains('enlarged'));
  document.addEventListener('keydown',e=>{
    if(!panel.classList.contains('enlarged'))return;
    if(e.key==='Escape')setExpanded(false);
    if(e.key==='Tab'){
      if(e.shiftKey&&document.activeElement===task){e.preventDefault();frame.focus()}
      else if(!e.shiftKey&&document.activeElement===frame){e.preventDefault();task.focus()}
    }
  });
  new ResizeObserver(()=>{resizeNeeded=true;requestDraw()}).observe(canvases[0]);
  new IntersectionObserver(([item])=>{
    if(active===item.isIntersecting)return;
    active=item.isIntersecting;last=0;
    if(active){requestDraw();schedule(2200)}else clearTimeout(timer);
  }).observe(panel);
  document.addEventListener('visibilitychange',()=>{last=0;requestDraw();schedule(2000)});
  demo.addEventListener('close',()=>{requestDraw();schedule(2000)});
  reduce.onchange=e=>{if(e.matches)freeze();requestDraw()};
  panel.dataset.renderer=cpu?'cpu':'webgl2';
  choose();refreshControls();
})();
