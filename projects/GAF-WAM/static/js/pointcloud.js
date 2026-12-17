'use strict';

(()=>{
 const view=document.querySelector('.viewer'),hit=document.querySelector('#orbit');
 const canvas=view.querySelector('canvas');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let spin=!reduced.matches,seen=true,drag=null,pitch=0,yaw=0,phase=0,raf=0,last=0,dirty=true;
 const raw=atob(window.foldGeometry);delete window.foldGeometry;
 const bytes=Uint8Array.from(raw,c=>c.charCodeAt(0)),dv=new DataView(bytes.buffer),n=bytes.length/9;
 const buf=new Float32Array(n*6);
 for(let i=0;i<n;i++)for(let d=0;d<3;d++){
  buf[i*6+d]=dv.getInt16(i*9+d*2,true)/24576;
  buf[i*6+3+d]=1-Math.exp(-1.45*(bytes[i*9+6+d]/134)**2);
 }
 // Perspective projection and color model shared by hardware and software paths.
 const w=1860,h=1448;canvas.width=w;canvas.height=h;
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power',preserveDrawingBuffer:true});
 function renderer(){
  const program=gl.createProgram();
  function shader(type,text){
   const s=gl.createShader(type);gl.shaderSource(s,text);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));
   gl.attachShader(program,s);
  }
  shader(gl.VERTEX_SHADER,`attribute vec3 xyz,rgb;
   uniform vec4 angles;varying vec3 tint;
   void main(){
    vec2 xz=mat2(angles.x,angles.y,-angles.y,angles.x)*xyz.xz;
    vec2 yz=mat2(angles.z,angles.w,-angles.w,angles.z)*vec2(xyz.y,xz.y);
    vec2 xy=mat2(0.984808,-0.173648,0.173648,0.984808)*vec2(xz.x,yz.x);
    vec2 pos=xy*vec2(1.4697,-1.88787)/(1.0+0.84*yz.y)+vec2(-0.02,0.);
    gl_Position=vec4(pos,0.,1.);
    float amber=smoothstep(.1,.35,rgb.r-rgb.b);
    gl_PointSize=4.+amber;
    tint=rgb*mix(vec3(1.03,1.06,1.08),vec3(1.17,.81,1.04),amber)*(1.-smoothstep(.91,1.,max(abs(pos.x),abs(pos.y))));
   }`);
  shader(gl.FRAGMENT_SHADER,`precision mediump float; varying vec3 tint;
   void main(){vec2 d=gl_PointCoord-vec2(0.5);float r=dot(d,d);
   gl_FragColor=vec4(tint*(0.91*exp(-11.8*r)+0.046*exp(-3.*r)),1.);}`);
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,buf,gl.STATIC_DRAW);
  ['xyz','rgb'].forEach((key,j)=>{const at=gl.getAttribLocation(program,key);gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,3,gl.FLOAT,false,24,j*12)});
  gl.clearColor(5/255,9/255,16/255,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
  const angle=gl.getUniformLocation(program,'angles');
  return (ca,sa,cb,sb)=>{gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform4f(angle,ca,sa,cb,sb);gl.drawArrays(gl.POINTS,0,n)};
 }
 function fallback(){
  const ctx=canvas.getContext('2d',{alpha:false});
  const frame=ctx.createImageData(w,h),pixels=new Uint32Array(frame.data.buffer);
  const core=new Uint32Array(n),rim=new Uint32Array(n);
  for(let i=0;i<n;i++){
   const o=i*6+3;
   for(const [pack,s] of [[core,254],[rim,159]]){
    pack[i]=0xff000000|Math.min(255,5+buf[o]*s)|Math.min(255,9+buf[o+1]*s)<<8|Math.min(255,16+buf[o+2]*s)<<16;
   }
  }
  return (ca,sa,cb,sb)=>{
   pixels.fill(0xff100905);
   for(let i=0;i<n;i++){
    let j=i*6,x=buf[j],y=buf[j+1],z=buf[j+2],a=ca*x-sa*z,b=sa*x+ca*z,c=cb*y-sb*b;
    let s=w*.73485/(1+.84*(sb*y+cb*b)),u=(w*.49+(.984808*a+.173648*c)*s)|0,v=(h*.5+(.984808*c-.173648*a)*s)|0;
    if(u<=0||v<=0||u>=w-1||v>=h-1)continue;
    let idx=v*w+u;
    pixels[idx+w]=pixels[idx-w]=pixels[idx-1]=pixels[idx+1]=rim[i];pixels[idx]=core[i];
   }
   ctx.putImageData(frame,0,0);
  }
 }
 let draw=gl?renderer():fallback();
 const basePos=view.querySelector('.flap');
 const clamp=(x,n)=>Math.max(-n,Math.min(n,x));
 function animate(t){
  raf=0;
  if(!seen||document.hidden)return;
  if(dirty||t-last>=(gl?33:70)){
   if(spin&&last)phase+=Math.min(t-last,80)*.00044;
   last=t;dirty=false;
   const a=(yaw+Math.sin(phase)*1.75-3)*Math.PI/180,b=(pitch+Math.sin(phase*1.42)*1.12+3)*Math.PI/180;
   draw(Math.cos(a),Math.sin(a),Math.cos(b),Math.sin(b));
   basePos.style.transform=`translate(${(yaw+Math.sin(phase)*1.75)*-.27}%,${(pitch+Math.sin(phase*1.42))*.41}%)`;
  }
  if(spin)raf=requestAnimationFrame(animate);
 }
 function wake(){dirty=true;if(!raf)raf=requestAnimationFrame(animate)}
 function setSpin(s){
  spin=s;last=0;wake();
 }
 function center(){pitch=yaw=phase=0;setSpin(false)}
 hit.ondblclick=center;
 hit.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return;
  hit.setPointerCapture(e.pointerId);
  yaw+=Math.sin(phase)*1.75;pitch+=Math.sin(phase*1.42)*1.12;phase=0;
  const playing=spin;setSpin(false);drag={playing,moved:false,x:e.clientX,y:e.clientY,a:yaw,b:pitch,id:e.pointerId};
 };
 hit.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<3)return;
  drag.moved=true;
  yaw=clamp(drag.a-(e.clientX-drag.x)/hit.clientWidth*27,7.5);
  pitch=clamp(drag.b+(e.clientY-drag.y)/hit.clientHeight*20,5.5);wake();
 };
 hit.onpointerup=e=>{if(drag&&e.pointerId===drag.id&&!drag.moved)setSpin(!drag.playing)};
 hit.onlostpointercapture=()=>drag=null;
 hit.onkeydown=e=>{
  if(e.key==='Home'){e.preventDefault();center();return}
  if(e.key===' '||e.key==='Enter'){e.preventDefault();setSpin(!spin);return}
  if(!e.key.startsWith('Arrow'))return;
  e.preventDefault();setSpin(false);
  yaw=clamp(yaw+(e.key==='ArrowLeft'?1:e.key==='ArrowRight'?-1:0),7.5);
  pitch=clamp(pitch+(e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0),5.5);
 };
 new IntersectionObserver(entries=>{seen=entries[0].isIntersecting;if(seen)wake()}).observe(canvas);
 document.addEventListener('visibilitychange',wake);
 reduced.addEventListener('change',()=>setSpin(!reduced.matches));
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();canvas.style.visibility='hidden'});
 canvas.addEventListener('webglcontextrestored',()=>{draw=renderer();canvas.style.visibility='';wake()});
 setSpin(spin);
})();
