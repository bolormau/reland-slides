/* Satellite stage on the GPU. melt() turns one year into another, slide() draws the comparison line, spread() lights up the newly disturbed land. */
window.Land=function(box){
  const cv=box.querySelector("canvas"),W=2880,H=1620;cv.width=W;cv.height=H;
  const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl=cv.getContext("webgl",{alpha:false,antialias:false,preserveDrawingBuffer:true});
  const g2=gl?null:cv.getContext("2d");
  const imgs={},tex={};let A=2019,B=2019,p=0,w=2,raf=0,ember=.2,dim=1,on=0;
  let U={};
  if(gl){
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
    const pr=gl.createProgram();
    gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0.,1.);}"));
    gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D A,B,M;uniform float p,w,e,d,t,m;
float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(q);q=q*2.03+7.1;a*=.5;}return s;}
void main(){vec3 a=texture2D(A,v).rgb,b=texture2D(B,v).rgb,c;
 if(w<1.5){float x=v.x-w;c=mix(a,b,smoothstep(-.0004,.0004,x));float g=exp(-abs(x)*46.);float breathe=.75+.25*sin(t*2.+v.y*7.);c+=vec3(1.,.42,.22)*g*.26*breathe;}
 else{float r=length((v-vec2(.6,.47))*vec2(1.78,1.));float k=fb(v*vec2(16.,9.)*.9)*.62+r*.42;float q=p*1.35-.08;float s=smoothstep(q+.015,q-.015,k);c=mix(a,b,s);
  float edge=exp(-abs(k-q)*30.)*step(.001,p)*step(p,.999)*e;c+=vec3(1.,.93,.82)*edge*.7;}
 if(m>.001){vec3 k=texture2D(M,v).rgb;float side=w<1.5?smoothstep(0.,.002,v.x-w):1.,act=min(1.,m*2.)*side;
  float open=smoothstep(k.g-.10,k.g+.02,m*1.16-.04),in_=k.r*open,front=exp(-abs(k.g-(m*1.16-.04))*26.)*k.r*step(m,.985);
  float line=smoothstep(.32,.0,abs(fract(k.g*7.-t*.28)-.5)),rim=smoothstep(.12,.5,k.r)*smoothstep(.93,.5,k.r)*open,pulse=.82+.18*sin(t*2.4);
  float g=dot(c,vec3(.3,.55,.15));vec3 calm=c*.94;c=mix(c,calm,act*(1.-in_));
  vec3 lit=vec3(.97,.42,.29)*(.5+g*1.02);
  c=mix(c,lit,in_*.82*act);c+=vec3(1.,.6,.42)*front*.3*act;}
 gl_FragColor=vec4(c*d,1.);}`));
    gl.linkProgram(pr);gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const l=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
    for(const k of ["A","B","M","p","w","e","d","t","m"])U[k]=gl.getUniformLocation(pr,k);
    gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);gl.uniform1i(U.M,2);
  }
  const t0=performance.now();
  function draw(){
    if(gl){if(!tex[A]||!tex[B])return;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex[A]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex[B]);
      gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tex.nm||null);gl.activeTexture(gl.TEXTURE0);gl.uniform1f(U.m,on);gl.uniform1f(U.p,p);gl.uniform1f(U.w,w);gl.uniform1f(U.e,ember);gl.uniform1f(U.d,dim);gl.uniform1f(U.t,(performance.now()-t0)/1000);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
    else{if(!imgs[A]||!imgs[B])return;g2.globalAlpha=1;g2.drawImage(imgs[A],0,0,W,H);if(w<1.5){const x=w*W;g2.drawImage(imgs[B],x,0,W-x,H,x,0,W-x,H)}else{g2.globalAlpha=p;g2.drawImage(imgs[B],0,0,W,H)}g2.globalAlpha=1;g2.fillStyle=`rgba(0,0,0,${1-dim})`;g2.fillRect(0,0,W,H)}
  }
  const io=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  function anim(ms,f,end){cancelAnimationFrame(raf);if(RM||!ms){f(1);draw();end&&end();return}const s=performance.now();const k=n=>{const t=Math.min(1,(n-s)/ms);f(t);draw();if(t<1)raf=requestAnimationFrame(k);else end&&end()};raf=requestAnimationFrame(k)}
  return {
    load(TEX){return Promise.all(Object.keys(TEX).map(y=>new Promise(r=>{const i=new Image();i.onload=()=>{imgs[y]=i;if(gl){tex[y]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex[y]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);for(const [a,b] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b)}r()};i.onerror=r;i.src=TEX[y]})))},
    show(y,d=1){cancelAnimationFrame(raf);on=0;A=B=y;p=0;w=2;dim=d;draw()},
    melt(y,ms=1600,e=.16,end){const from=p>.5?B:A;A=from;B=y;w=2;p=0;ember=e;anim(ms,t=>{p=io(t)},()=>{A=B=y;p=0;draw();end&&end()})},
    slide(a,b,x,lit=0){A=a;B=b;p=0;w=x;dim=1;on=lit;draw()},
    stop(){cancelAnimationFrame(raf)}
  };
};
