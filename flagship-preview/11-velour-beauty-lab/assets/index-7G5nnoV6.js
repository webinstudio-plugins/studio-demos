import{n as e,t}from"./motion-F1Znv8SK.js";import{G as n,Gt as r,R as i,Wt as a,a as o,an as s,i as c,k as l,on as u,s as d}from"./three-core-CkN0Hx4P.js";import{t as f}from"./webgl-D1_utpQW.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var p=`
varying vec3 N;
varying vec3 P;
varying vec2 vUv;
void main() {
  vUv = uv;
  N = normalMatrix * normal;
  P = (modelViewMatrix * vec4(position,1.)).xyz;
  gl_Position = projectionMatrix * vec4(P,1.);
}`,m=`
varying vec3 N;
varying vec2 vUv;
varying vec3 P;
uniform float key;
float hash(vec2 p){return fract(sin(dot(p,vec2(23.152,77.339)))*4593.315);}
void main(){
  vec3 n = normalize(N);
  float u = vUv.x, v = vUv.y;
  float rim = min(v,1.-v);
  float weave = hash(floor(gl_FragCoord.xy));
  float warp = sin(v*254.+u*5.);
  float rib = sin(u*850.)*.5+0.5;
  float a = n.x*.75+n.y*.82+n.z*.21 + key*.12+.25*sin(29.*u+v*.9);
  a += .05*sin(12.*v+10.*u)+.032*cos(20.*v-14.*u);
  float bias = .5+.5*cos(u*24.+v*1.7);
  float diffuse = clamp(.18+.50*abs(n.z)+.24*bias+.18*n.x,0.,1.);
  float spec = pow(max(0.,1.-abs(a-.47)*.94),4.);
  float glint = pow(max(0.,1.-abs(a+.58)*1.1),6.);
  vec3 c = mix(vec3(.16,.006,.038),vec3(.68,.066,.19),diffuse*diffuse);
  c += vec3(.48,.245,.20)*(spec+glint)*(.66+.34*bias);
  c *= .72+.28*smoothstep(.0,.12,rim);
  c += (weave-.5)*.043+(rib-.5)*.018+warp*.009;
  c += vec3(.29,.17,.12)*(1.-smoothstep(.0,.013,rim));
  c += .14*exp(-50000.*pow(abs(rim-.039),2.))*(.6+rib*.4);
  gl_FragColor=vec4(c,1.);
}`;function h(){let e=3439,t=new c(new Float32Array(e*3),3),n=new c(new Float32Array(e*2),2),a=new o,s=[];for(let e=0;e<=180;e++)for(let t=0;t<=18;t++){let r=e*19+t;n.setXY(r,e/180,t/18),e<180&&t<18&&s.push(r,r+18+1,r+1,r+18+1,r+18+2,r+1)}a.setIndex(s),a.setAttribute(`position`,t),a.setAttribute(`uv`,n);let l=new r({side:2,vertexShader:p,fragmentShader:m,uniforms:{key:{value:0}}}),f=new i(a,l);f.frustumCulled=!1;function h(e,n=!1){let{w:r,h:i,wrap:o,turn:s,x:c,y:f,bottleHeight:p,mobile:m,px:h,py:g}=e,_=f-p*.68,v=n?[[r*1.12,i*.69],[r*.95,i*.652],[c+p*.44,_+p*.15],[c+p*.28,_+p*.08],[c+p*.14,_+p*.04],[c-p*.04,_+p*.09],[c-p*.32,_+p*.19],[c-p*.5,_+p*.12]]:[[-r*.12,i*(.41+.12*s)],[r*.018,i*(.255+.09*s)],[r*.158,i*(.269-.022*s)],[c*.78,i*(.49-.16*o)],[c,i*(.59-.07*o)],[r*.655,i*(.683+.006*s-.045*o)],[r*.84,i*(.606+.04*s)],[r*1.005,i*(.407+.16*s)],[r*1.15,i*.43]];if(m&&n&&(v[0]=[r*1.26,i*.57],v[1]=[r*1.08,i*.54]),m&&!n){let e=f-i*.12;v.splice(0,v.length,[-r*.15,i*.44],[0,i*.34],[r*.15,i*.31],[r*.31,e-i*.09],[c,e],[r*.72,e+.052*i],[r*.86,e+.006*i],[r,i*(.32+.08*s)],[r*1.18,i*.35])}let y=new d(v.map(([e,t],n)=>new u(e,-t,Math.sin(n*1.6)*r*.035))),b=Math.min(i*.129,r*.096)*(m?1.65:1);l.uniforms.key.value=h;for(let e=0;e<=180;e++){let a=e/180,c=n?a*(.01+.99*o):a,l=y.getPoint(c),d=y.getTangent(c),f=Math.exp(-(((l.x/r-.5-h*.5)*4)**2)),p=n?.2+.91*Math.sin(c*8.2+.2):.32+1.45*Math.sin(c*10.6+.1)+3.14159*s*c+.38*f*g,m=new u(-d.y,d.x,0).normalize().applyAxisAngle(d,p),_=new u().crossVectors(d,m),v=b*(n?.51:.85+.25*Math.sin(c*9+1.8))*(1+.05*f*h);for(let n=0;n<=18;n++){let r=n/18-.5,a=v*r,o=v*(.23*r*r+.014*Math.sin(r*7+c*9)+.018*Math.cos(r*4-c*21));t.setXYZ(e*19+n,l.x+m.x*a+_.x*o,l.y+m.y*a+_.y*o+f*g*i*.019,l.z+m.z*a+_.z*o)}}t.needsUpdate=!0,a.computeVertexNormals()}return{mesh:f,shape:h}}var g=`
varying vec3 N;
varying vec3 P;
varying vec2 vUv;
uniform float key;
uniform float water;
uniform float mid;
uniform float radius;
float strip(float x,float a,float s){return exp(-abs((x-a)/s));}
void main(){
  vec3 n=normalize(N);
  vec3 eye=vec3(0.,0.,1.);
  float fresnel=.04+.96*pow(1.-abs(dot(n,eye)),5.);
  vec3 r=reflect(-eye,n);
  vec3 tr=refract(-eye,n,1./1.51);
  float x=(P.x-mid)/radius;
  float v=vUv.y;
  float cr = x+.09*tr.x+.08*key;
  float light = strip(cr,-.7,.08)+strip(cr,.83,.07)+.55*strip(cr,-.91,.02);
  float flag = strip(cr,-.81,.025)+strip(cr,.65,.045)+strip(cr,.955,.009);
  float line = strip(v,.22,.032)+strip(v,.63,.03);
  vec3 c=vec3(.915,.792,.674)+.16*r.y+.08*sin(27.*v)+.05*cos(9.*cr);
  c -= vec3(.63,.65,.66)*(flag+.75*line);
  c -= .21*strip(v,.5,.045)+.23*strip(cr,.38,.08);
  c += .09*sin(96.*v)+.36*strip(cr,-.6,.025)+.34*strip(cr,.48,.04);
  c -= .26*strip(cr,-.93,.028)+.12*strip(cr,.17,.015);
  c += .45*light+.28*strip(v,.38,.025)+.34*strip(v,.7,.022);
  c=mix(c,vec3(.36,.215,.165),fresnel*.5);
  if(n.y>.92){
    c=vec3(.985,.858,.75)+.1*cos(6.*cr+2.)+.2*light-.12*flag;
    c+=.32*strip(v,.85,.027)-.45*strip(v,.805,.017);
  }
  if(water>.5){
    float s = r.x*.7+r.y*.6;
    c=vec3(.96,.81,.69)-.5*fresnel-.52*strip(s,-.4,.17)+.45*strip(s,.04,.18);
    c+=.8*strip(s,.73,.07)+.15*r.y;
    c-=.23*strip(n.z,.4,.08);
    c+=.7*pow(max(0.,dot(r,normalize(vec3(-.4,.5,.8)))),18.);
  }
  gl_FragColor=vec4(c,water>.5?.89:n.y>.92?.52:.91);
}`;function _(e,t=!1){let n=new l(e.map(([e,t])=>new s(e,t)),160),a=new r({vertexShader:p,fragmentShader:g,transparent:!0,uniforms:{water:{value:+t},key:{value:0},mid:{value:0},radius:{value:1}}});return new i(n,a)}function v(){let e=document.querySelector(`#behind`),t=document.querySelector(`#ahead`),r=e=>new f({canvas:e,alpha:!0,antialias:!0});if(!e.getContext(`webgl2`,{antialias:!0,alpha:!0}))return;let i=r(e),o,s=new n(0,1,0,-1,.1,5e3);s.position.z=2e3;let c=new a,l=new a,u=h(),d=h(),p=_([[0,-1],[.97,-1],[.99,-.98],[.998,-.86],[1,-.78],[1,-.62],[1,-.3],[1,-.22],[.998,-.1],[.994,-.03],[.984,0],[.967,0],[.94,0],[0,0]]),m=_([[0,-1],[.44,-.95],[.76,-.73],[.96,-.42],[1,0],[.9,.39],[.67,.75],[.43,1.1],[.17,1.6],[.04,1.88],[0,2.1]],!0);c.add(u.mesh,p),l.add(d.mesh,m);function g(e,t,n){let r=Math.min(2,window.devicePixelRatio);(e.domElement.width!==Math.floor(t*r)||e.domElement.height!==Math.floor(n*r))&&(e.setPixelRatio(r),e.setSize(t,n,!1))}return document.documentElement.classList.add(`gl`),e.addEventListener(`webglcontextlost`,()=>document.documentElement.classList.remove(`gl`)),e.addEventListener(`webglcontextrestored`,()=>document.documentElement.classList.add(`gl`)),e=>{let{w:n,h:a,width:f,depth:h,x:_,y:v,drop:y,px:b}=e;s.right=n,s.bottom=-a,s.updateProjectionMatrix(),g(i,n,a),u.shape(e),p.scale.set(f/2,h,f/2),p.rotation.x=.155,p.position.set(_,-v,300),m.visible=y<1;let x=Math.min(n*(e.mobile?.021:.014),a*.021)*(1+y*.3),S=Math.min(1,(1-y)*6);m.position.set(_+f*(e.mobile?.38:.372),-v+(e.mobile?.528:.565)*a*(1-y)+x*S,500),m.scale.set(x*(2-S),x*S,x);for(let e of[p,m]){let t=e.material.uniforms;t.key.value=b,t.mid.value=e.position.x,t.radius.value=e.scale.x}i.render(c,s),d.mesh.visible=e.wrap>.001,t.hidden=!d.mesh.visible&&!m.visible,t.hidden||(o??(o=r(t)),g(o,n,a),d.mesh.visible&&d.shape(e,!0),o.render(l,s))}}var y=[{id:`parfum`,title:`Pivoine`,ko:`피브완 오 드 퍼퓸`,category:`Eau de Parfum`,variants:[[30,89e3],[50,128e3]],description:`가볍게 스치는 베르가모트 뒤로 작약 향이 피어나요. 시간이 지나면 부드러운 머스크와 젖은 풀 향이 남아요.`,notes:[[`첫 향`,`베르가모트 · 그린 리프`],[`중심 향`,`작약 · 장미`],[`잔향`,`화이트 머스크 · 시더우드`]],guide:`손목이나 목덜미에 가볍게 뿌리고 문지르지 않은 채 말려 주세요.`,detail:`향의 변화`},{id:`ampoule`,title:`Ambre`,ko:`앰버 앰플`,category:`Skin Ampoule`,variants:[[15,39e3],[30,68e3]],description:`호박빛 한 방울이 손끝에서 천천히 퍼져요. 처음엔 도톰한 제형이 피부에 펴 바르면 얇고 매끈하게 마무리돼요.`,notes:[[`제형`,`밀도 있는 젤 세럼`],[`사용감`,`촉촉하고 매끈한 마무리`],[`사용 순서`,`토너 다음, 크림 전`]],guide:`손바닥에 한두 방울 덜어 볼과 이마부터 얇게 펴 바른 뒤 손으로 가볍게 눌러 주세요.`,detail:`제형과 사용감`}],b=e=>document.querySelector(e),x=e=>`<svg aria-hidden="true"><use href="#${e}"/></svg>`;function S(e){let t=y[e];return`<span class="flacon ${t.id}"><img draggable="false" src="./assets/11-${t.id}.png" alt="">
    <span class="print"><img src="./assets/bloom.svg" alt="">VELOUR<small>LAB</small><em>${t.title}</em></span></span>`}var C=e=>e.toLocaleString(`ko-KR`)+`원`,w=b(`dialog`),T=b(`#content`),E=`velour.bag.1`;function ee(){try{return JSON.parse(localStorage.getItem(E)||`[]`).filter(({i:e,v:t,qty:n})=>[0,1].includes(e)&&[0,1].includes(t)&&Number.isInteger(n)&&n>0&&n<=99)}catch{return[]}}var D=ee(),O=0;try{O=Number(sessionStorage.getItem(`velour.selection`)===`1`)}catch{}var k=[1,1];function A(){b(`#count`).textContent=String(D.reduce((e,t)=>e+t.qty,0));try{localStorage.setItem(E,JSON.stringify(D))}catch{}}function j(e,t){b(`#dialog-title`).textContent=e,T.innerHTML=t,w.open?b(`[data-action="close"]`).focus({preventScroll:!0}):w.showModal(),T.scrollTop=0}function M(e){let t=y[e];return`<div class="options" role="group" aria-label="용량">${t.variants.map(([t],n)=>`<button data-size="${n}" data-product="${e}" aria-pressed="${k[e]===n}">${t} ml</button>`).join(``)}</div>
    <button class="filled add" data-add="${e}">장바구니 담기 <span>${C(t.variants[k[e]][1])}</span></button>`}function N(){let e=y[O];b(`.caption`).innerHTML=`<div class="kind">${e.category}</div>
    <h2>${e.title}</h2><p>${e.ko}</p>
    <button class="filled detail" data-detail="${O}">제품 보기 ${x(`right`)}</button>
    <div class="buy">${M(O)}</div>`,b(`.index`).textContent=`0`+(O+1)}function P(e){let t=y[e];j(t.ko,`<div class="photo">${S(e)}</div><div class="info">
    <h3>${t.title}</h3><p>${t.description}</p>${M(e)}
    <details open><summary>${t.detail}</summary>${t.notes.map(([e,t])=>`<p><b>${e}</b>${t}</p>`).join(``)}</details>
    <details><summary>사용법</summary><p>${t.guide}</p></details>
    <button class="line-link" data-show="${e}">메인에서 보기 ${x(`right`)}</button></div>`)}function F(e){if(!D.length){j(`장바구니`,`<div class="empty">장바구니가 비어 있어요.<a href="#collection" class="filled">컬렉션 보기</a></div>`);return}let t=D.reduce((e,{i:t,v:n,qty:r})=>e+y[t].variants[n][1]*r,0),n=T.scrollTop;j(`장바구니`,`<div class="bag-list">${D.map(({i:e,v:t,qty:n},r)=>{let i=y[e],[a,o]=i.variants[t];return`<article><div class="thumbnail">${S(e)}</div><div>
      <button data-detail="${e}" data-variant="${t}">${i.ko}</button><p>${a} ml</p>
      <div class="row"><div class="quantity"><button data-minus="${r}" aria-label="수량 줄이기" ${n===1?`disabled`:``}>−</button>${n}<button data-plus="${r}" aria-label="수량 늘리기" ${n===99?`disabled`:``}>+</button></div>
      ${C(o*n)}</div></div><button class="remove" data-remove="${r}" aria-label="${i.ko} 삭제">${x(`close`)}</button></article>`}).join(``)}</div>
    <div class="sum row" aria-live="polite">합계 <strong>${C(t)}</strong></div>
    <p class="notice">시연용 상품과 가격입니다. 실제 주문이나 결제는 이루어지지 않습니다.</p>
    <a class="filled" href="#collection">계속 쇼핑하기 ${x(`right`)}</a>`),e&&(T.scrollTop=n,b(e)?.focus({preventScroll:!0}))}function I(){j(`제품 검색`,`<input type="search" aria-label="제품명 또는 향 검색" placeholder="제품명, 향, 제형으로 검색"><div class="results" aria-live="polite"></div>`);let e=b(`input`);function t(){let t=e.value.trim().toLowerCase().replace(/\s/g,``);b(`.results`).innerHTML=y.map((e,n)=>([e.title,e.ko,e.category,e.description,...e.notes.flat()].join(` `)+(n?`스킨케어세럼앰플`:`향수퍼퓸`)).toLowerCase().replace(/\s/g,``).includes(t)?`<button data-detail="${n}"><span class="thumbnail">${S(n)}</span>${e.ko}${x(`right`)}</button>`:``).join(``)||`<p>검색 결과가 없어요. 다른 검색어를 입력해 보세요.</p>`}e.oninput=t,e.focus(),t()}function te(e){b(`.list`).innerHTML=y.map((e,t)=>`<button class="card" data-detail="${t}">
    <span class="photo">${S(t)}</span><span class="row"><span>${e.ko}</span>${x(`right`)}</span>
    <small>${e.variants[0][0]} ml · ${C(e.variants[0][1])}부터</small>
    </button>`).join(``);function t(t,n=!1){O=t,N(),e(t,n)}A(),N(),O&&e(O,!1,!0),w.addEventListener(`click`,e=>{e.target===w&&(e.clientX<w.getBoundingClientRect().left||e.clientY<w.getBoundingClientRect().top)&&w.close()}),document.addEventListener(`click`,e=>{let n=e.target.closest(`button,a`);if(!n)return;let{action:r,show:i,detail:a,size:o,product:s,add:c,remove:l,plus:u,minus:d}=n.dataset;if((n.matches(`a`)||r===`close`)&&w.close(),n.matches(`.circle`)&&t(1-O),i!==void 0&&(w.close(),O===+i&&scrollY===0?P(O):t(+i,!0)),a!==void 0&&(n.dataset.variant!==void 0&&(k[+a]=+n.dataset.variant,N()),P(+a)),r===`menu`&&j(`메뉴`,`<nav>${b(`header nav`).innerHTML}<button data-action="search">제품 검색</button></nav>`),r===`search`&&I(),r===`cart`&&F(),o!==void 0){let e=Number(s);k[e]=+o,document.querySelectorAll(`[data-product="`+e+`"]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.size===o))),document.querySelectorAll(`[data-add="`+e+`"] span`).forEach(t=>t.textContent=C(y[e].variants[+o][1]))}if(c!==void 0){let e=+c,t=k[e],n=D.find(n=>n.i===e&&n.v===t);n?n.qty=Math.min(n.qty+1,99):D.push({i:e,v:t,qty:1}),A(),F()}(l!==void 0||u!==void 0||d!==void 0)&&(l!==void 0&&D.splice(+l,1),u!==void 0&&D[+u].qty++,d!==void 0&&D[+d].qty--,A(),F(u===void 0?d===void 0?`[data-action="close"]`:`[data-minus="`+d+`"]`:`[data-plus="`+u+`"]`))})}e.registerPlugin(t);var L=b(`.stage`),R=b(`#home`),z=matchMedia(`(prefers-reduced-motion: reduce)`),ne=matchMedia(`(max-width: 700px) and (orientation:portrait)`),B={pick:0,px:0,py:0},re=e.utils.clamp(0,1);function V(e,t,n){let r=re((n-e)/(t-e));return r*r*(3-2*r)}b(`.bottles`).innerHTML=y.map((e,t)=>`<button aria-label="${e.ko} 자세히 보기" data-detail="${t}">${S(t)}</button>`).join(``),b(`.reflections`).innerHTML=y.map(e=>`<div><img src="./assets/11-${e.id}.png" alt=""></div>`).join(``),b(`.petals`).innerHTML=`<img src="./assets/11-petal.png" alt="">`.repeat(5);var ie=Array.from(document.querySelectorAll(`.petals img`)),ae=Array.from(document.querySelectorAll(`.bottles button`)),oe=Array.from(document.querySelectorAll(`.reflections div`)),se=b(`#ve`),H=b(`#lour`),ce=b(`h1`),U;try{U=v()}catch{document.documentElement.classList.remove(`gl`)}var W=0,G=0,K=0,q=!1;function J(){q||requestAnimationFrame(le),q=!0}function Y(){G=L.clientWidth,K=L.clientHeight,J()}function le(){if(q=!1,!G||!K)return;let e=ne.matches,{pick:t,px:n,py:r}=B,i=z.matches?0:W,a=V(0,.155,i),o=V(.83,1,a)*.22+V(.155,.21,i)*.78,s=V(.08,.49,i),c=V(.21,.43,i)*(1-V(.5,.67,i)),l=V(.51,.71,i)*(1-V(.77,.93,i)),u=V(.77,.97,z.matches?Math.round(W):i),d=W>.85,f=Math.min(432,e?Math.min(G*.88,K*.425):Math.min(K*.572,G*.39)),p=f*(1-.1*l-.07*u),m=Math.min(K*.054,G*.061),h=Math.min(G*(e?.76:.405),K*.81)*(1+l*.12-.07*t),g=G*((e?.5:.421)+u*(e?0:.079)+.018*l+.008*t),_=K*((e?.648:.779)-u*(e?.071:.012))+(e?0:Math.max(0,K*.53-f)*-.3),v=e=>Math.round(e*devicePixelRatio)/devicePixelRatio,y=(V(.04,.31,i)-V(.31,.58,i))*11,b=(e,t)=>L.style.setProperty(`--`+e,t+`px`);b(`x`,g),b(`y`,_),b(`width`,h),b(`depth`,m),b(`floor`,K*((e?.55:.66)-.09*i)),b(`sun`,n*G*.03),b(`light`,n*28);let x=e?12+o*112:171+96*o-64*t,S=e?372:414+58*u;se.setAttribute(`textLength`,String(S-x/2)),H.setAttribute(`x`,String(S+x/2)),H.setAttribute(`textLength`,String(1e3-S-x/2)),ce.style.top=(e?.195-.035*u:.441-.038*s)*K+`px`,L.classList.toggle(`ordering`,d);for(let e=0;e<2;e++){let n=e?t:1-t,r=l+(1-l)*n,i=p*(e?.89:1),a=i/(e?919:867),o=(e?991:934)*a,s=(e?303:489)*a,c=g+l*(e?.24:-.161)*h+(1-l)*(1-n)*(e?.21:-.16)*G,u=_+.009*i-(1-n)*(1-l)*K*.017,d=y*(e?-.6:1),f=ae[e];Object.assign(f.style,{width:s+`px`,height:o+`px`,opacity:r,transform:`translate3d(${v(c-s/2)}px,${v(u-(e?955:900)*a)}px,0) rotate(${d}deg)`,zIndex:Math.round(2*n)+``}),f.inert=r<.7,Object.assign(oe[e].style,{width:s+`px`,height:Math.min(o*.23,h*.106)+`px`,opacity:r*(1-y/13),transform:`translate3d(${c-s/2}px,${u-2}px,0)`})}let C=V(.21,.85,i),w=e?[[.735-.185*u,.284+.51*C-.097*u,.128,24+74*C,.93],[.15,.39-.082*i,.125,-62-65*i,.54],[.89,.524-.12*i,.2,63-85*i,.57],[.165,.709-.075*u,.155,9+i*6,.46],[.022,.104-.019*i,.116,8+60*i,.73]]:[[.506+.047*C-.04*l,.267+.51*C,.062,9+74*C,.85],[.205,.154-.03*i,.048,-64+100*i,.61],[.836,.193-.047*i,.088,48-71*i,.66],[.724+.014*u,.862-.014*i,.088,5+i*8,.45],[.002,.585-.08*i,.12,17-45*i,.74]];ie.forEach((e,t)=>{let[i,a,o,s,c]=w[t],l=Math.min(G*o,K*o*2);e.style.width=l+`px`,e.style.transform=`translate3d(${G*i-l*.5+n*[18,-9,13,2,-24][t]}px,${K*a-l*.5+r*[4,-12,6,0,-22][t]}px,0) rotate(${s}deg) scale(${t===1||t===3?-1:1},${c})`}),U?.({w:G,h:K,x:g,y:_,width:h,depth:m,bottleHeight:p,wrap:c,drop:a,turn:s,px:n,py:r,mobile:e})}te((t,n,r)=>{try{sessionStorage.setItem(`velour.selection`,String(t))}catch{}e.to(B,{pick:t,duration:z.matches||r?0:.66,ease:`power2.inOut`,overwrite:`auto`,onUpdate:J}),n&&window.scrollTo({top:0,behavior:`instant`})});function X(t,n){z.matches||e.to(B,{px:t,py:n,duration:.4,overwrite:`auto`,onUpdate:J})}L.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&X(e.clientX/G*2-1,e.clientY/K*2-1)}),L.addEventListener(`pointerleave`,()=>X(0,0));var Z=e=>{W=e.progress,J()},Q=t.create({trigger:R,start:`top top`,end:()=>`+=`+(R.offsetHeight-L.offsetHeight),onUpdate:Z,onRefresh:Z});b(`.down`).onclick=()=>scrollTo({top:Q.end,behavior:z.matches?`instant`:`smooth`});function $(){Y(),Q.refresh()}z.addEventListener(`change`,$),new ResizeObserver($).observe(L),Y(),t.create({trigger:`#collection`,start:`top 85`,onToggle:e=>b(`header`).classList.toggle(`paper`,e.isActive||e.progress===1)});