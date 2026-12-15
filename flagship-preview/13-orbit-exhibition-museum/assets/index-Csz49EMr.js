(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  gl_Position = vec4(p,0.,1.);
}`,t=`#version 300 es
precision highp float;
out vec4 frag;
uniform vec2 resolution, origin, mouse;
uniform float scale, phase, portal, floorY;
float sq(float x){return x*x;}
float bell(float x){return exp(-x*x);}
float hash(vec2 p){
  vec3 p3 = fract(vec3(p.xyx)*.1031);
  p3 += dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
const vec3 blue = vec3(.065,.246,1.);
`,n=t+`
void main(){
  vec2 uv=gl_FragCoord.xy/resolution;
  vec2 p=(uv-origin)*resolution/scale;
  float noise=hash(gl_FragCoord.xy)-.5;
  float h=(uv.y-floorY)*resolution.y/scale;
  float x=p.x;
  float z=abs(x);
  float m=length((uv-mouse)*resolution/scale);
  float shine=1.-.36*bell(m*2.);
  vec3 col=vec3(.022,.025,.041);
  float ray=bell(x*.84)*bell((h-.7)*.85);
  col+=vec3(.054,.094,.19)*ray;
  col+=vec3(.035,.06,.11)*bell(x*.68)*bell((h-1.5)*1.6);
  float slit=abs(z-portal);
  col+=blue*(.32*exp(-slit*4.)+.48*exp(-slit*20.)+.6*exp(-slit*90.))*exp(-abs(h-.32)*1.4);
  col+=vec3(.6,.86,1.)*exp(-slit*480.)*exp(-abs(h-.3)*2.);
  col+=blue*(.85*bell((h-.11)*3.8)+.28*bell((h-.2)*1.7))*bell(x*.69);
  // Two overlapping wave fronts projected on the wall
  for(int i=0;i<2;i++){
    float k=float(i);
    float curve=.48+.18*sin(2.7*x+phase+k*.8)+.12*x+.15*sin(1.85*x-phase);
    float width=.16+.13*cos(x*2.+k*1.6+phase);
    float d=(h-curve)/width;
    float a=d*32.+phase*4.;
    float aa=1.-smoothstep(.8,3.1,fwidth(a));
    float waves=pow(.5+.5*cos(a),5.)*aa;
    col+=vec3(.06,.21,.64)*(.07+.64*waves)*bell(d)*smoothstep(0.,.18,h)*bell(x*.57);
  }
  if(h<0.){
    float depth=-h;
    float grain=hash(vec2(floor(gl_FragCoord.x*.18),gl_FragCoord.y))-.5;
    float sx=x*(1.+depth*.9)+grain*.08;
    float streak=exp(-abs(sx)*3.)+.3*exp(-abs(sx)*.95);
    col=vec3(.023,.028,.049)+blue*(.52*streak+.45*exp(-depth*14.)*bell(x*.75))*exp(-depth*3.);
    col+=vec3(.26,.45,.95)*bell(sx*10.)*exp(-depth*5.);
    col*=1.+(grain*.30+noise*.2)*exp(-depth*2.);
    float lines=abs(fract(x/(depth+.15)*.52)-.5);
    col*=.86+.14*smoothstep(.0,.007,lines);
  }
  col+=(blue*.9+vec3(.38,.54,.75)*bell(x*2.))*exp(-abs(h)*270.)*bell(x*.77);
  col*=shine;
  col+=blue*.28*exp(-abs(h-.085)*35.)*bell(x*.6);
  // Fine suspended specks
  vec2 cell=p*24.;
  float star=hash(floor(cell));
  col+=vec3(.52,.68,1.)*smoothstep(.91,1.,star)*bell(length(fract(cell)-.5)*21.)*bell(x*.5)*smoothstep(.02,.4,h);
  col+=noise*.024;
  frag=vec4(col,1.);
}`,r=t+`
uniform mat3 rot[3];
uniform vec3 rings[3];
uniform float focus;
uniform float pixel;
uniform float spread;
const vec3 view=vec3(0.,0.,1.);

vec3 center(int i){return vec3(0.,0.,spread*float(1-i));}
// Rounded lathed band. Local Z follows the symmetry axis.
float band(vec3 q, vec3 spec){
  vec2 d=abs(vec2(length(q.xy)-spec.x,q.z))-spec.yz+.018;
  return min(max(d.x,d.y),0.)+length(max(d,0.))-.018;
}
float field(vec3 p, out int id){
  float dist=100.;
  for(int i=0;i<3;i++){
    float d=band(rot[i]*(p-center(i)),rings[i]);
    if(d<dist){dist=d;id=i;}
  }
  return dist;
}
float panel(float v,float start,float end,float blur){
  return smoothstep(start-blur,start+blur,v)*(1.-smoothstep(end-blur,end+blur,v));
}
vec3 studio(vec3 r, vec3 p){
  // Long gallery softboxes, dark flags and a blue strip just above the floor
  float a=r.y+.28*r.x+.13*sin(6.*r.x+2.*p.z)+.23*p.y;
  float b=r.x-.32*r.z+.15*p.x;
  vec3 silver=vec3(.91,.942,1.);
  vec3 env=vec3(.023,.028,.043);
  env+=silver*(.79*panel(a,.29,.76,.058)*(.65+.35*sin(a*13.+.7))
              +.45*panel(a,.82,1.5,.15)+.8*panel(a,.20,.24,.012));
  env+=silver*(1.12*panel(b,-.89,-.72,.035)+.38*panel(b,.57,.84,.09)+.8*panel(b,.87,.96,.02))*smoothstep(-.6,.82,r.y+.4);
  env+=vec3(.54,.63,.83)*(.6*bell((a+.48)*7.)+.19*bell((a+.5)*2.));
  env+=blue*(1.1*bell((a+.89)*5.)+.95*bell((a+.19)*16.)+.3*bell((a+.14)*4.));
  env+=vec3(.55,.78,1.)*bell((a+.21)*75.);
  return env;
}
vec3 shade(vec3 p,int id,float grit){
  mat3 basis=rot[id];
  vec3 q=basis*(p-center(id));
  vec3 spec=rings[id];
  vec2 v=vec2(length(q.xy)-spec.x,q.z);
  vec2 delta=abs(v)-spec.yz+.018;
  vec2 n=sign(v)*normalize(max(delta,vec2(.000001)));
  vec3 normal=normalize(transpose(basis)*vec3(normalize(q.xy)*n.x,n.y));
  vec3 r=reflect(-view,normal);
  float rim=pow(1.-abs(normal.z),3.);
  vec3 color=studio(r,p)*.88;
  float side=abs(n.x);
  float u=mix(v.x/spec.y,v.y/spec.z,side);
  float axis=atan(q.y,q.x);
  float face=sin(axis*3.+float(id)*1.8+.8)+.62*sin(axis*6.-.5);
  // Brushed directional finish and bevel highlights
  float brush=hash(vec2(floor(u*120.),float(id)))-.5;
  color*=.86+.16*u+.085*grit+.12*brush;
  color+=vec3(.77,.83,.96)*(.025+.28*bell((face+.86)*1.55))*(.85-.23*u);
  color+=vec3(.7,.78,.98)*(.26*rim+.05*abs(u));
  color+=vec3(1.)*pow(abs(2.*n.x*n.y),7.)*(.38+.29*sin(axis*5.));
  float edge=abs(u+.65);
  color*=1.-.55*bell(edge*25.);
  color+=vec3(.65,.74,.96)*bell((edge-.044)*48.)*.45;
  float ao=1.;
  for(int j=0;j<3;j++)if(j!=id){
    float d=max(0.,band(rot[j]*(p-center(j)),rings[j]));
    ao*=1.-.86*exp(-d*9.);
    color+=blue*exp(-d*6.)*.36;
  }
  color*=ao; color=pow(max(color,vec3(0.)),vec3(1.19));
  color+=blue*.18*rim;
  // Recessed light channels on the inner rims
  float track=abs(v.y-.012);
  float lit=side*(1.-smoothstep(-.03,.0,v.x));
  color+=lit*(blue*(.27+.98*exp(-track*29.))+vec3(.58,.78,1.)*(1.-smoothstep(.006,.012,track)));
  if(id==1){
    float line=abs(v.x+.015);
    color+=(1.-side)*(blue*(.42+.95*exp(-line*42.))+vec3(.67,.94,1.)*(1.-smoothstep(.009,.015,line)));
  }
  return color;
}
void main(){
  vec2 uv=gl_FragCoord.xy/resolution;
  float grit=hash(gl_FragCoord.xy)-.5;
  float h=(uv.y-floorY)*resolution.y/scale;
  bool mirror=h<0.;
  if(mirror){
    uv.y=floorY*2.-uv.y;
    uv.x+=grit*.009;
    uv.y+=.022*(hash(gl_FragCoord.yx)-.5);
  }
  vec2 xy=(uv-origin)*resolution/scale;
  if(length(xy)>1.48)discard;
  vec3 p=vec3(xy,1.62);
  float closest=1.,coverage=0.;
  int id=0;
  vec3 hit=p;
  for(int i=0;i<88;i++){
    float d=field(p,id);
    if(d<closest){closest=d;hit=p;}
    if(d<pixel*.38 || p.z< -1.62)break;
    p.z-=d;
  }
  vec3 col=blue;
  float opacity=.24*exp(-closest*29.);
  if(closest<pixel*1.4){
    field(hit,id);
    coverage=1.-smoothstep(pixel*.38,pixel*1.4,closest);
    col=shade(hit,id,grit);
    opacity=mix(opacity,1.,coverage);
  }
  if(mirror)opacity*=.21*exp(h*5.)*(.82+.36*grit);
  frag=vec4(col,opacity);
}`,i=e=>Math.max(0,Math.min(1,e));function a(e,t,n){let r=i((n-e)/(t-e));return r*r*(3-2*r)}var o=Math.PI/180;function s(t,n){let r=t.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!1,antialias:!1,depth:!1});if(!r)throw Error(`WebGL2 unavailable`);let i=r.createProgram();for(let[t,a]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,n]]){let e=r.createShader(t);if(r.shaderSource(e,a),r.compileShader(e),!r.getShaderParameter(e,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(e));r.attachShader(i,e)}if(r.linkProgram(i),!r.getProgramParameter(i,r.LINK_STATUS))throw Error(r.getProgramInfoLog(i));return r.useProgram(i),{canvas:t,gl:r,loc:e=>r.getUniformLocation(i,e)}}function c(e){let t=document.querySelector(`#wall`),i=document.querySelector(`#metal`),c,l;function u(){try{c=s(t,n),l=s(i,r),document.body.classList.remove(`fallback`)}catch(e){document.body.classList.add(`fallback`),console.warn(e)}}let d=``;u();for(let n of[t,i])n.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),document.body.classList.add(`fallback`)}),n.addEventListener(`webglcontextrestored`,()=>{d=``,u(),e()});return(e,n,r,i,s)=>{let u=t.clientWidth,f=t.clientHeight,p=a(.035,.28,e),m=a(.51,.68,e),h=+(r>=0),g=s?.5:.688-.188*p+.15*h,_=s?.35+.2*p+.155*h:.515+.018*p,v=Math.min(u*(s?.375:.244),f*(s?.225:.35)),y=a(.17,.25,e)-a(.25,.36,e),b=(v+(Math.min(u*(s?.367:.264),f*(s?.177:.264))-v)*p)*(1+y*.075-m*.5-h*(s?.23:.06)),x=_-(1.015+p*.24)*b/f;if(document.body.classList.contains(`fallback`)){let t=document.querySelector(`#backup`);t.style.cssText=`left:`+g*100+`%;top:`+(1-_)*100+`%;width:`+b*2.5+`px;transform:translate(-50%,-50%) rotate(`+90*e+`deg)`,t.querySelectorAll(`ellipse`).forEach((e,t)=>{e.setAttribute(`ry`,String(r===t?Number(e.getAttribute(`rx`)):t===1?10+80*Math.abs(Math.cos((54+n)*o)):[58,48,37][t]))});return}let S=window.devicePixelRatio||1,C=[e,n,r,u,f,S].join(`/`);for(let t of[c,l]){if(t===l&&d===C)continue;let{canvas:s,gl:c,loc:m}=t,h=Math.round(u*S),v=Math.round(f*S);if((s.width!==h||s.height!==v)&&(s.width=h,s.height=v,c.viewport(0,0,h,v)),c.clear(c.COLOR_BUFFER_BIT),c.uniform2f(m(`resolution`),h,v),c.uniform2f(m(`origin`),g,_),c.uniform2f(m(`mouse`),i[0],i[1]),c.uniform1f(m(`scale`),b*S),c.uniform1f(m(`floorY`),x),c.uniform1f(m(`phase`),Math.PI*a(0,.55,e)),c.uniform1f(m(`portal`),3.5*a(.15,.315,e)),t===l){let t=a(.12,.535,e),i=a(.25,.365,e)*(1-a(.365,.47,e)),s=32*p,l=[],u=[];for(let e=0;e<3;e++){let a=([44,-53,11][e]+[30,75,-45][e]*t)*o,c=([62,54,-73][e]+(e===1?n:0))*(1-i)*(r===e?0:1)*o,d=Math.cos(a),f=Math.sin(a),p=Math.cos(c),m=Math.sin(c),h=s*o*(1-i)*(r===e?0:1),g=Math.cos(h),_=Math.sin(h);l.push(d*g,-f*p*g+m*_,f*m*g+p*_,f,d*p,-d*m,-d*_,f*p*_+m*g,-f*m*_+p*g);let v=[1.095,.876,1.228][e];u.push(v+(1.07-v)*i+(r===e?1.21-v:0),[.065,.071,.042][e],[.115,.108,.079][e])}c.uniformMatrix3fv(m(`rot[0]`),!1,l),c.uniform3fv(m(`rings[0]`),u),c.uniform1f(m(`spread`),i*.31),c.uniform1f(m(`pixel`),1/(b*S))}c.drawArrays(c.TRIANGLES,0,3)}d=C}}var l=[{name:`빛의 틈`,en:`Slit of Light`,text:`바닥에서 솟은 푸른 선을 따라가 보세요. 고리 안쪽에 닿은 빛이 금속의 결을 타고 번집니다. 선 하나가 어디까지 넓어질 수 있을까요?`},{name:`겹친 원`,en:`Convergence`,text:`고리 사이로 시선을 옮기다 보면 세 원이 잠깐 하나로 포개집니다. 가장자리에서 가느다란 빛이 갈라지는 순간, 고리 사이의 거리가 드러납니다.`},{name:`남은 궤적`,en:`Afterimage`,text:`낮게 기운 고리가 바닥에 긴 호를 그립니다. 고리에서 눈을 떼고 발밑을 내려다보세요. 반사된 푸른빛이 다음 전시실로 이어집니다.`}],u=e=>document.getElementById(e),d=e=>`0`+(e+1),f=`<svg class="icon up"><use href="#arrow"/></svg>`,p=document.querySelector(`dialog`);function m(e,t=``){p.className=t,u(`content`).innerHTML=e,p.open||p.showModal(),p.scrollTop=0}function h(e,t){try{return JSON.parse(localStorage.getItem(`orbit27.`+e)??`null`)??t}catch{return t}}function g(e,t){try{return localStorage.setItem(`orbit27.`+e,JSON.stringify(t)),!0}catch{return!1}}var _=[0,1,2],v=h(`order`,[]);(!Array.isArray(v)||v.some(e=>!_.includes(e))||new Set(v).size!==v.length)&&(v=[]);var y=()=>[...v,..._.filter(e=>!v.includes(e))],b=()=>y().map(e=>l[e].name).join(` → `),x=[[165,284],[387,169],[602,282]];function S(){return`<div class="floor">
  <svg viewBox="0 0 760 500" aria-hidden="true">
    <defs>
      <linearGradient id="base" x2=".8" y2="1"><stop stop-color="#0f2369"/><stop offset=".55" stop-color="#1237ac"/><stop offset="1" stop-color="#142052"/></linearGradient>
      <linearGradient id="glass" x2="0" y2="1"><stop stop-color="#b2ccff" stop-opacity=".54"/><stop offset="1" stop-color="#5985ff" stop-opacity=".13"/></linearGradient>
      <pattern id="grid" width="76" height="38" patternUnits="userSpaceOnUse"><path d="M0 19 38 0 76 19 38 38Z" stroke="#9ebeff" stroke-opacity=".17" fill="none"/></pattern>
    </defs>
    <path d="M24 258 380 80 736 258v22L380 458 24 280Z" fill="#0f225d" stroke="#618dff"/>
    <path id="plane" d="M24 258 380 80 736 258 380 436Z" fill="url(#base)" stroke="#cadaff" stroke-width="2"/>
    
    <path d="M24 258 380 80 736 258 380 436Z" fill="url(#grid)"/>
    <g fill="url(#glass)" stroke="#aec8ff" stroke-linejoin="round">
      <path d="M24 258V190L380 12v68Z M380 12 736 190v68L380 80Z"/>
      <path d="M238 151v-58l86 43v58Z M523 151v-58l-86 43v58Z M286 283v-58l94 47v58Z M380 330v-58l94-47v58Z"/>
      <path d="M24 258v-44l310 155v44Z M426 413v-44l310-155v44Z"/>
    </g>
    <path pathLength="1" id="trail" stroke-linejoin="round" stroke-linecap="round" fill="none" stroke-width="3" stroke="#e1faff"/>
    <text x="380" y="479" fill="#bed4ff" font-size="14" text-anchor="middle" letter-spacing="4">입구</text>
  </svg>
  ${x.map(([e,t],n)=>`<button data-art="${n}" class="pin" aria-label="${l[n].name} 해설" style="left:${e/7.6}%;top:${t/5}%">${d(n)}</button>`).join(``)}
  </div>`}function C(){let e=y(),t=[[380,436],[380,374]];e[0]===1&&t.push([246,308],[246,240]),e.forEach((n,r)=>{let i=e[r-1];Math.abs(n-i)===2&&t.push([380,222]),t.push(x[n])}),u(`trail`).setAttribute(`d`,`M`+t.map(e=>e.join(` `)).join(`L`)),u(`sequence`).innerHTML=e.map((t,n)=>`<div class="piece">
    <button data-art="${t}"><span>${d(t)}</span> ${l[t].name} ${f}</button>
    <div>${[-1,1].map(r=>`<button aria-label="${l[t].name} 순서 ${r===1?`뒤로`:`앞으로`}" data-move="${n},${r}" ${e[n+r]===void 0?`disabled`:``}><svg class="icon" style="transform:rotate(${r===1?0:180}deg)"><use href="#arrow"/></svg></button>`).join(``)}</div></div>`).join(``);let n=e[0];u(`itinerary`).innerHTML=`<button data-art="${n}"><strong>${d(n)} &nbsp; ${l[n].name}</strong>${f}</button><p>${l[n].text}</p><button class="route-link" data-to=".72">${b()} &nbsp; ↗</button>`,g(`order`,v)}function w(e){u(`numbers`).innerHTML=l.map(({name:e},t)=>`<button data-art="${t}"><span class="round">${d(t)}</span>${e}</button>`).join(``),u(`map`).innerHTML=`${S()}<div class="route">
    <div class="eyebrow"><i></i>EXHIBITION MAP</div><h2>관람 동선</h2>
    <p>해설을 연 순서대로 이어집니다. <br>화살표로 관람 순서를 바꿀 수 있습니다.</p>
    <div id="sequence" aria-live="polite"></div>
    <div class="actions"><button id="reset">순서 초기화</button><button data-to="1">관람 안내 ${f}</button></div>
    </div>`,C(),u(`reset`).onclick=()=>{v=[],C()},u(`intro`).onclick=()=>m(`<div class="eyebrow"><i></i>SPECIAL EXHIBITION</div>
    <h2 id="dialog-title">빛의 궤적 2027</h2><h3>TRACE OF LIGHT</h3>
    <p>서 있는 자리를 조금 옮기면 세 개의 고리가 한 원으로 보입니다. 오르빗 뮤지엄 특별전 《빛의 궤적 2027》은 이 짧은 순간에서 출발합니다.</p>
    <p>화면을 아래로 내리며 고리가 포개지는 지점을 찾아보세요. 가운데 고리는 좌우로 드래그하거나 방향키로 기울일 수 있습니다.</p>
    <button class="primary" data-to=".43">작품 해설 보기 ${f}</button>`),p.querySelector(`.close`).onclick=()=>p.close(),p.onclick=e=>{if(e.target===p){let t=p.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&p.close()}},p.onclose=()=>e(-1),document.addEventListener(`click`,t=>{let n=t.target.closest(`button`);if(!n)return;if(n.dataset.move){let[e,t]=n.dataset.move.split(`,`).map(Number);v=y(),v.splice(e+t,0,v.splice(e,1)[0]),C(),document.querySelector(`[data-move="${e+t},${-t}"]`).focus({preventScroll:!0})}if(n.dataset.art===void 0)return;let r=Number(n.dataset.art);v.includes(r)||v.push(r),C(),e(r);let i=l[r];m(`<div class="eyebrow"><i></i>WORK ${d(r)}</div>
      <h2 id="dialog-title">${i.name}</h2><h3>${i.en}</h3>
      <p>${i.text}</p>
      <div class="others">${l.map((e,t)=>`<button class="round" data-art="${t}" aria-label="${e.name}" aria-pressed="${r===t}">${d(t)}</button>`).join(``)}</div>
      <button class="primary" data-to=".72">내 동선 보기 ${f}</button>`,`guide`)})}var T=[`10:00`,`12:00`,`14:00`,`16:00`],E=[];for(let e=Date.UTC(2027,2,12);e<=Date.UTC(2027,5,27);e+=864e5){let t=new Date(e);t.getUTCDay()!==1&&E.push(t.toISOString().slice(0,10))}function D(e){let t=new Date(e+`T12:00:00`);return`${t.getMonth()+1}월 ${t.getDate()}일 (${`일월화수목금토`[t.getDay()]})`}function O(){let e=h(`plan`,null);!e||E.includes(e.date)&&T.includes(e.time)&&[1,2,3,4,5,6].includes(e.count)||(e=null),u(`visit`).innerHTML=`<div class="info">
    <div class="eyebrow"><i></i>PLAN YOUR VISIT</div>
    <h2>관람 안내</h2>
    <dl>
      <dt>전시 기간</dt><dd>2027. 03. 12 — 06. 27</dd>
      <dt>장소</dt><dd>오르빗 뮤지엄 특별전시실</dd>
      <dt>관람 시간</dt><dd>10:00 — 18:00 &nbsp; <span>월요일 휴관</span></dd>
    </dl>
    <div id="itinerary"></div>
  </div>
  <form id="planner">
    <h3>관람 회차 선택</h3>
    <p>예시 일정입니다. 선택한 계획은 이 브라우저에만 저장되며 실제 입장 예약은 진행되지 않습니다.</p>
    <label for="date">관람일</label>
    <select id="date" required>${E.map(e=>`<option value="${e}">2027년 ${D(e)}</option>`).join(``)}</select>
    <fieldset><legend>입장 시간</legend>
      ${T.map(e=>`<label><input type="radio" name="time" value="${e}"><span>${e}</span></label>`).join(``)}
    </fieldset>
    <div class="count"><span>관람 인원</span><div>
      <button type="button" id="less" aria-label="인원 줄이기">−</button>
      <output id="count"></output>
      <button type="button" id="more" aria-label="인원 늘리기">+</button>
    </div></div>
    <button class="primary" id="save">관람 계획 저장 ${f}</button>
    <button type="button" id="existing">저장한 계획 보기</button>
  </form>
  <footer><span>© 2027 ORBIT MUSEUM</span><button data-to="0">처음으로 ↑</button></footer>`;let t=u(`date`);t.value=e?.date??E[0],document.querySelector(`input[value="`+(e?.time??T[0])+`"]`).checked=!0;let n=e?.count??1;function r(){u(`count`).textContent=n+`명`,u(`less`).disabled=n<=1,u(`more`).disabled=n>=6,u(`existing`).hidden=!e}r(),u(`less`).onclick=()=>{n--,r()},u(`more`).onclick=()=>{n++,r()};function i(t=!0){if(!e)return;let{date:n,time:i,count:a,route:o}=e;m(`<div class="eyebrow"><i></i>ORBIT MUSEUM</div>
      <h2 id="dialog-title">나의 관람 계획</h2>
      <h3>빛의 궤적 2027</h3>
      <p>2027년 ${D(n)} &nbsp; ${i} &nbsp; · &nbsp; ${a}명<br>오르빗 뮤지엄 특별전시실<br><span id="saved-route"></span></p>
      <p>${t?`이 브라우저에 저장했습니다.`:`브라우저에서 저장을 허용하지 않아 지금만 볼 수 있습니다.`} 입장권으로 사용할 수 없습니다.</p>
      <button id="export" class="primary">캘린더 파일 받기 ↓</button><button id="remove">저장한 계획 삭제</button>`),u(`saved-route`).textContent=o,u(`remove`).onclick=()=>{e=null,g(`plan`,null),r(),p.close()},u(`export`).onclick=()=>{let e=n.replace(/-/g,``)+`T`+i.replace(`:`,``)+`00`,t=new Date().toISOString().replace(/[-:]/g,``).split(`.`)[0]+`Z`,r=[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//Orbit Museum//Visit//KO`,`BEGIN:VEVENT`,`UID:`+e+`@orbit.local`,`DTSTAMP:`+t,`DTSTART;TZID=Asia/Seoul:`+e,`SUMMARY:빛의 궤적 2027 관람 계획 (`+a+`명)`,`LOCATION:오르빗 뮤지엄 특별전시실`,`DESCRIPTION:`+o.replace(/[\\;\r\n,]/g,``)+`\\n입장 예약 아님`,`END:VEVENT`,`END:VCALENDAR`,``].join(`\r
`),s=document.createElement(`a`);s.href=URL.createObjectURL(new Blob([r],{type:`text/calendar;charset=utf-8`})),s.download=`orbit-`+n+`.ics`,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),1e3)}}u(`existing`).onclick=()=>i(),u(`planner`).onsubmit=a=>{a.preventDefault(),e={date:t.value,time:document.querySelector(`input:checked`).value,count:n,route:b()},i(g(`plan`,e)),r()}}var k=matchMedia(`(prefers-reduced-motion: reduce)`),A=matchMedia(`(max-width: 760px)`),j=c(V),M=0,N=0,P=-1,F=[-1,-1],I=null,L=()=>u(`track`).offsetHeight,R=()=>i(scrollY/L()),z=u(`drag`),B=``;function V(){M||(M=requestAnimationFrame(W))}function H(e,t){let n=u(e);n.style.opacity=String(t),n.inert=t<.45,n.style.visibility=t<=0?`hidden`:`visible`}function U(e){let t=a(.49,.625,e),n=a(.59,.675,e);if(H(`arc`,a(.49,.52,e)*(1-a(.664,.693,e))),e<.49||e>.693)return;let r=-190+t*550,i=document.querySelector(`.floor svg`).getBoundingClientRect(),o=(i.left+i.width/2)*1e3/innerWidth,s=(i.top+i.height*436/500)*800/innerHeight,c=(e,t)=>e+(t-e)*n,l=[`M`,c(r-60,o),c(850,s),`Q`,c(r+720,o),c(375,s-24),c(r-320,o),c(-20,s-48)];document.querySelector(`#arc path`).setAttribute(`d`,l.join(` `))}function W(){M=0;let e=R(),t=A.matches,n=[e,P,innerWidth,innerHeight,devicePixelRatio].join(`/`);if(B===n){e<.66&&j(e,N,P,F,t);return}B=n;let r=a(.035,.28,e),i=a(.547,.66,e),o=1-a(.015,.165,e),s=P<0;document.body.classList.toggle(`light`,scrollY>L()-innerHeight+document.querySelector(`header`).clientHeight*.45),H(`poster`,s?o:0),u(`poster`).style.transform=`translate(`+-28*r+`%,-50%)`,H(`explore`,o),H(`gesture`,s?o:0),H(`gallery`,1-i),u(`gallery`).style.setProperty(`--shade`,String(r)),H(`works`,s?a(.155,.245,e)*(1-a(.505,.57,e)):0),H(`utilities`,s?1-a(.49,.57,e):0),H(`map`,a(.558,.65,e)),u(`map`).style.transform=`translateY(`+(1-a(.57,.68,e))*15+`%)`;let c=u(`projection`);c.style.opacity=String(a(.12,.26,e)*.56),c.style.transform=`translate(-52%,-50%) perspective(1400px) rotateY(`+(-15+27*r)+`deg) scaleX(`+(.87+.37*a(.17,.535,e))+`)`,k.matches||U(e),u(`trail`).style.strokeDasharray=(k.matches?1:a(.646,.717,e))+` 1`,document.querySelectorAll(`nav [data-to]`).forEach((t,n)=>t.classList.toggle(`current`,[e>.16&&e<.58,e>=.58&&e<.86,e>=.86][n])),z.style.top=t?46-r*21+`%`:`12%`,z.style.left=t?`5%`:44-20*r+`%`,z.inert=i>.1,i<1&&j(e,N,P,F,t)}function G(e){I=null,p.open&&p.close(),window.scrollTo({top:e*L(),behavior:k.matches?`instant`:`smooth`})}function K(e=!1){u(`menu`).setAttribute(`aria-expanded`,String(e)),document.body.classList.toggle(`expanded`,e)}O(),w(e=>{e>=0?(I===null&&(I=scrollY),window.scrollTo(0,L()*.43)):I!==null&&(window.scrollTo(0,I),I=null),P=e,V()}),u(`plan`).onclick=()=>{A.matches?u(`planner`).scrollIntoView({behavior:k.matches?`instant`:`smooth`}):G(1),u(`date`).focus({preventScroll:!0})},document.addEventListener(`click`,e=>{let t=e.target.closest(`button`);K(t===u(`menu`)&&!document.body.classList.contains(`expanded`)),t?.dataset.to&&G(+t.dataset.to)}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&K()}),addEventListener(`resize`,()=>{K(),V()}),addEventListener(`scroll`,V,{passive:!0}),addEventListener(`pageshow`,V);var q=null;function J(e){N=Math.min(120,Math.max(-120,e)),z.setAttribute(`aria-valuenow`,String(Math.round(N))),V()}z.onkeydown=e=>{[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key)&&(e.preventDefault(),J(e.key===`Home`?-120:e.key===`End`?120:N+([`ArrowLeft`,`ArrowDown`].includes(e.key)?-5:5)))},z.onpointerdown=e=>{z.setPointerCapture(e.pointerId),q={x:e.clientX,y:e.clientY,start:N}},z.onlostpointercapture=()=>{q=null},addEventListener(`pointermove`,e=>{P>=0||R()>.64||(k.matches||(F=[e.clientX/innerWidth,1-e.clientY/innerHeight]),q?J(q.start+(e.clientX-q.x-(e.clientY-q.y)*.35)*230/innerWidth):!k.matches&&e.pointerType===`mouse`&&V())}),document.documentElement.onpointerleave=()=>{F=[-1,-1],V()};var Y;u(`sound`).onclick=async()=>{if(!Y){Y=new AudioContext;for(let e of[110,164.8,220,220.4,329.63,440.2]){let t=Y.createOscillator(),n=Y.createGain(),r=Y.createOscillator(),i=Y.createGain();t.frequency.value=e,r.frequency.value=e/2460,i.gain.value=.013,n.gain.value=.017,r.connect(i).connect(n.gain),t.connect(n).connect(Y.destination),r.start(),t.start()}}let e=u(`sound`).getAttribute(`aria-pressed`)!==`true`;e?await Y.resume():await Y.suspend(),u(`sound`).setAttribute(`aria-pressed`,String(e)),u(`status`).textContent=e?`SOUND ON`:`SOUND OFF`},document.fullscreenEnabled||(u(`full`).style.display=`none`),u(`full`).onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),document.onfullscreenchange=()=>u(`full`).setAttribute(`aria-label`,document.fullscreenElement?`전체 화면 종료`:`전체 화면`),V();