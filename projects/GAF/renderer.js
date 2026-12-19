'use strict';
// PLY pairs share scale, rotation, opacity, and appearance. The second center
// is a quantized displacement from the first. No image or mesh is used here.
const gaussianData=(()=>{
  const pending=new Map(),cache=new Map();
  const clamp=v=>Math.max(0,Math.min(1,v));
  async function unpack(n,str){
    const decoded=atob(str),zip=new Uint8Array(decoded.length);
    for(let j=0;j<decoded.length;j++)zip[j]=decoded.charCodeAt(j);
    const stream=new Blob([zip]).stream().pipeThrough(new DecompressionStream('gzip'));
    const b=new Uint8Array(await new Response(stream).arrayBuffer());
    if(b.length!==n*32)throw Error('Incomplete 3D Gaussian pair');
    const xyz=new Float32Array(n*3),next=new Float32Array(n*3),cov=new Float32Array(n*6),base=new Float32Array(n*4),sh=new Float32Array(n*9);
    const logs=Float32Array.from({length:256},(_,j)=>Math.exp(2*(j/18-14)));
    for(let i=0;i<n;i++){
      const num=j=>(((b[i+j*n]|b[i+(j+1)*n]<<8)<<16)>>16);
      for(let j=0;j<3;j++){
        xyz[3*i+j]=num(j*2)/16384;next[3*i+j]=xyz[3*i+j]+num(6+j*2)/200000;
        base[4*i+j]=(b[i+(20+j)*n]-48)/156;
      }
      for(let j=0;j<9;j++)sh[i*9+j]=(b[i+(j+23)*n]-128)/196;
      base[4*i+3]=b[i+19*n]/255;
      // R diag(s^2) R^T, from the scalar-first normalized quaternion.
      const sx=logs[b[i+12*n]],sy=logs[b[i+13*n]],sz=logs[b[i+14*n]];
      const w=b[i+15*n]-128,x=b[i+16*n]-128,y=b[i+17*n]-128,z=b[i+18*n]-128;
      const m=2/(w*w+x*x+y*y+z*z||1);
      const a=1-m*(y*y+z*z),d=m*(x*y+w*z),g=m*(x*z-w*y);
      const c=m*(x*z+w*y),f=m*(y*z-w*x),l=1-m*(x*x+y*y);
      const h=m*(x*y-w*z),e=1-m*(x*x+z*z),k=m*(y*z+w*x);
      cov[6*i]=a*a*sx+h*h*sy+c*c*sz;
      cov[6*i+1]=a*d*sx+h*e*sy+c*f*sz;
      cov[6*i+2]=a*g*sx+h*k*sy+c*l*sz;
      cov[6*i+3]=d*d*sx+e*e*sy+f*f*sz;
      cov[6*i+4]=d*g*sx+e*k*sy+f*l*sz;
      cov[6*i+5]=g*g*sx+k*k*sy+l*l*sz;
    }
    return [xyz,next].map(pos=>({n,xyz:pos,base,sh,cov}));
  }
  window.receiveSplat=async (id,n,str)=>{
    const item=pending.get(id);if(!item)return;
    try{
      const pair=await unpack(n,str);
      cache.set(id,pair);
      if(cache.size>5)cache.delete(cache.keys().next().value);
      item.resolve(pair);
    }catch(e){item.reject(e)}
    finally{pending.delete(id)}
  };
  function load(id){
    if(cache.has(id))return Promise.resolve(cache.get(id));
    if(pending.has(id))return pending.get(id).promise;
    const item={};
    item.promise=new Promise((resolve,reject)=>{Object.assign(item,{resolve,reject})});
    pending.set(id,item);
    // Classic script chunks allow the same viewer to run offline through file://.
    const script=document.createElement('script');
    script.src='assets/splats/'+id+'.js';
    script.onload=()=>script.remove();
    script.onerror=()=>{script.remove();pending.delete(id);item.reject(Error('Missing '+id))};
    document.head.appendChild(script);
    return item.promise;
  }
  function colors({n,xyz,sh,base},eye,rgba){
    if(!rgba||rgba.length!==4*n)rgba=new Float32Array(4*n);
    for(let i=0;i<n;i++){
      const x=xyz[3*i]-eye[0],y=xyz[3*i+1]-eye[1],z=xyz[3*i+2]-eye[2],m=1/Math.sqrt(x*x+y*y+z*z);
      for(let j=0;j<3;j++){
        const off=9*i+3*j;
        rgba[4*i+j]=clamp(base[4*i+j]+m*(x*sh[off]+y*sh[off+1]+z*sh[off+2]));
      }
      rgba[4*i+3]=base[4*i+3];
    }
    return rgba;
  }
  return {load,colors};
})();

// Camera orbit relative to the fitted tabletop, in the coordinate system of the first RGB view.
function orbitCamera(yaw,pitch,target,distance,focal){
  const C=.90630779,S=.42261826;
  const map=(x,y,z)=>[x,C*y-S*z,S*y+C*z];
  const sa=Math.sin(yaw),ca=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
  const forward=map(sa*cp,sp,ca*cp),right=map(ca,0,-sa),down=map(-sa*sp,cp,-ca*sp);
  const eye=map(...target).map((v,i)=>v-distance*forward[i]);
  return {eye,forward,right,down,focal};
}
function makeRenderer(canvas,softwareOnly=false){
  const gl=!softwareOnly&&canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});
  if(!gl){
    const raster=window.makeSoft(canvas);let rgba;
    return {soft:true,draw(p,c){rgba=gaussianData.colors(p,c.eye,rgba);raster.draw({...p,rgba},c)}};
  }
  const vertex=`#version 300 es
  precision highp float;
  precision highp int;
  layout(location=0) in uint point;
  uniform highp sampler2D data;
  uniform vec3 eye,right,down,forward;
  uniform vec2 size;
  uniform float focal;
  out vec2 local;
  flat out vec4 tint;
  vec4 readAt(int p){return texelFetch(data,ivec2(p&1023,p>>10),0);}
  void main(){
    int offset=int(point)*6;
    vec4 center=readAt(offset);
    vec3 ray=center.xyz-eye;
    vec3 pos=vec3(dot(right,ray),dot(down,ray),dot(forward,ray));
    if(pos.z<0.025){gl_Position=vec4(2.,2.,0.,1.);return;}
    float f=focal/pos.z;
    vec2 pixel=pos.xy*f;
    vec4 c0=readAt(offset+1), c1=readAt(offset+2);
    mat3 cov=mat3(c0.xyz,vec3(c0.y,c0.w,c1.x),vec3(c0.z,c1.xy));
    vec3 j0=(right-forward*(pos.x/pos.z))*f;
    vec3 j1=(down-forward*(pos.y/pos.z))*f;
    float a=dot(j0,cov*j0)+.28;
    float b=dot(j1,cov*j0);
    float c=dot(j1,cov*j1)+.28;
    float diff=length(vec2(a-c,b*2.));
    vec2 ev=clamp(.5*vec2(a+c+diff,a+c-diff),vec2(.28),vec2(.014*size.x*size.x));
    vec2 axis=abs(b)<.000001?(a>c?vec2(1.,0.):vec2(0.,1.)):normalize(vec2(b,ev.x-a));
    vec2 axis2=vec2(-axis.y,axis.x);
    local=vec2((gl_VertexID & 1)==0?-1.:1.,gl_VertexID<2?-1.:1.)*min(3.,sqrt(2.*log(255.*center.a)));
    vec2 dp=mat2(axis,axis2)*(local*sqrt(ev));
    gl_Position=vec4((pixel+dp)*vec2(2.,-2.)/size,0.,1.);
    vec4 x=readAt(offset+3),y=readAt(offset+4),z=readAt(offset+5);
    vec3 v=normalize(ray);
    vec3 rgb=vec3(x.w,y.w,z.w)+vec3(dot(v,x.xyz),dot(v,y.xyz),dot(v,z.xyz));
    tint=vec4(clamp(rgb,0.,1.),center.a);
  }`;
  const fragment=`#version 300 es
  precision highp float;
  in vec2 local;
  flat in vec4 tint;
  out vec4 frag;
  void main(){
    float f=dot(local,local);
    if(f>9.)discard;
    float a=tint.a*exp(-.5*f);
    frag=vec4(a*tint.rgb,a);
  }`;
  const program=gl.createProgram();
  for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
    const s=gl.createShader(type);
    gl.shaderSource(s,source);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);gl.deleteShader(s);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const loc=Object.fromEntries(['eye','right','down','forward','size','focal'].map(k=>[k,gl.getUniformLocation(program,k)]));
  const tex=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);
  gl.enableVertexAttribArray(0);gl.vertexAttribIPointer(0,1,gl.UNSIGNED_INT,0,0);gl.vertexAttribDivisor(0,1);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0,0,0,0);
  let last=null,texture,order,depth;
  const counts=new Int32Array(65536);
  function upload(p){
    const {n,xyz,base,sh,cov}=p,h=Math.ceil(6*n/1024);
    if(!texture||texture.length<4096*h)texture=new Float32Array(4096*h);
    for(let i=0;i<n;i++){
      const j=i*24;
      texture[j]=xyz[3*i];texture[j+1]=xyz[3*i+1];texture[j+2]=xyz[3*i+2];texture[j+3]=base[4*i+3];
      for(let c=0;c<6;c++)texture[j+4+c]=cov[6*i+c];
      for(let c=0;c<3;c++){
        for(let k=0;k<3;k++)texture[j+12+4*c+k]=sh[i*9+c*3+k];
        texture[j+15+4*c]=base[4*i+c];
      }
    }
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,1024,h,0,gl.RGBA,gl.FLOAT,texture);
    order=new Uint32Array(n);depth=new Int32Array(n);last=p;
  }
  function draw(p,c){
    if(last!==p)upload(p);
    const {n,xyz}=p;
    const [x,y,z]=c.forward;
    // Exact view-space ordering to 16-bit depth buckets, independently for both panels.
    counts.fill(0);
    for(let i=0;i<n;i++){
      const d=xyz[3*i]*x+xyz[3*i+1]*y+xyz[3*i+2]*z;
      const bin=Math.min(65535,Math.max(0,(32768-d*18000)|0));
      depth[i]=bin;counts[bin]++;
    }
    let offset=0;
    for(let i=0;i<counts.length;i++){const v=counts[i];counts[i]=offset;offset+=v}
    for(let i=0;i<n;i++)order[counts[depth[i]]++]=i;
    gl.bufferData(gl.ARRAY_BUFFER,order,gl.DYNAMIC_DRAW);
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.uniform2f(loc.size,canvas.width,canvas.height);gl.uniform1f(loc.focal,c.focal);
    for(const key of ['eye','right','down','forward'])gl.uniform3fv(loc[key],c[key]);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);
  }
  return {draw,soft:false};
}
