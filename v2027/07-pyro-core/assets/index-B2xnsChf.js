import{g as be,L as De}from"./motion-CBUvMEh6.js";import{W as Xe}from"./renderer-Ccntz-7e.js";import{c6 as I,M as Me,bC as Pe,c7 as Ke,ak as H,c8 as ke,an as te,av as Se,bK as Ee,D as $e,bs as Ze,al as Je,c9 as Qe,ca as et,cb as tt,cc as ot,g as nt,V as st,cd as at,P as it,ce as Z}from"./core-Dg2KWmK6.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();const Le=[8,32,128,512],q={direct:"직접 액체 냉각",immersion:"2상 액침 냉각"},oe={llm:"LLM 파인튜닝",inference:"실시간 추론 API",physics:"물리 시뮬레이션"},rt={nodes:32,cooling:"direct",workload:"llm"},A=e=>e.toLocaleString("ko-KR",{maximumFractionDigits:2});function Ce(e){const{nodes:t,cooling:n,workload:a}={...rt,...e},s=Le.indexOf(t);if(s<0||!Object.hasOwn(q,n)||!Object.hasOwn(oe,a))throw new RangeError("Invalid cluster selection");const i=n==="immersion",o=i?1.04:1.18,[d,l,p]={llm:[1,1,.87],inference:[.72,.88,.62],physics:[.91,1.08,1]}[a],c=f=>Math.round(f*100)/100;return{nodes:t,cooling:n,workload:a,pue:o,pflops:c(t*2.8125*d),kw:c(t*8.4*p*o),saving:c(100*(1-o/1.5)),quote:Math.round(t*(320*l+(i?24:0))*(1-s*.04))*1e4,speed:(.42+s*.24)*p,rings:2+s+(a==="physics"?1:a==="inference"?-1:0),intensity:(.55+s*.34)*p}}function ne(e){return[["클러스터 규모",A(e.nodes)+"노드"],["냉각 방식",q[e.cooling]+" · PUE "+e.pue],["워크로드",oe[e.workload]],["총 연산량",A(e.pflops)+" PFLOPS"],["소비전력",A(e.kw)+" kW"],["타사 대비 전력 절감률",A(e.saving)+"%"],["월 전용 리스 견적","₩"+A(e.quote)]]}function ze(e,t=""){return["PYRO COMPUTE  /  전용 클러스터 사양서","인터랙티브 데모 · 실제 계약 및 배정 효력 없음",t,...ne(e).map(n=>n.join("   ")),"동일 IT 부하, 비교 기준 PUE 1.50 · 시뮬레이션 예상값"].join(`\r
`)}const y=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t)));function je(e){return .5*(y(e,74,76)+y(e,76,79))}function ct(){const e=new I,t=[],n=[],a=new Me;function s(p,c,f,h,g,m,M){for(const w of[1,-1])t.push(a.makeScale(h,g,m).setPosition(p,c*w,f).clone()),n.push(M*w)}for(let p=0;p<48;p++){const c=-p*3.6;for(const f of[-1,1]){const h=f*(4.4+(p%4===0?.12:0));s(h,4.8,c,2.8,9.6,3.5,1);for(let g=0;g<4;g++){const m=1.24+g*2.36;s(h-1.43*f,m,c,.12,2.32,3.13,2),s(h-1.51*f,m,c+1.46,.092,2.22,.088,3),s(h-1.505*f,m,c-1.44,.068,2.19,.055,3)}s(2.67*f,.05,c,.022,.012,3.48,3),s(2.25*f,9.04,c,.04,.04,3.48,4)}s(0,9.28,c,7,.52,.42,1),s(0,9.18,c-1.7,7,.31,.24,1)}const i=new Pe;i.setAttribute("kind",new Ke(new Float32Array(n),1));const o=new H({vertexShader:`
      attribute float kind;
      varying vec3 pos, norm;
      varying vec2 vUv;
      varying float type;
      void main(){
        type=kind; vUv=uv; norm=normal;
        pos=(instanceMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      }`,fragmentShader:`
      varying vec3 pos,norm;
      varying vec2 vUv;
      varying float type;
      void main(){
        float k=abs(type);
        vec2 p=vUv;
        float d=distance(cameraPosition,pos);
        float side=abs(norm.x);
        vec3 col=vec3(.041,.037,.043)+vec3(.048)*abs(norm.z);
        float edge=min(min(p.x,1.-p.x),min(p.y,1.-p.y));
        if(k==2.){
          float band=fract(p.y*6.);
          float rim=1.-smoothstep(.0,.016,edge);
          float vent=step(.16,p.x)*step(p.x,.83)*step(.23,band)*step(band,.84);
          float lines=smoothstep(.5,.75,fract(p.x*84.))*(1.-smoothstep(9.,22.,d));
          col+=vec3(.065,.065,.073)*(.6+.4*sin(pos.y*1.8+pos.z*.65));
          col+=.16*rim+.1*step(.981,band)-.055*step(band,.08);
          col*=1.-vent*(.55+.34*lines);
          col+=vec3(.96,.12,.065)*step(abs(p.x-.11),.014)*step(abs(band-.49),.085);
          float a=abs(min(p.x,1.-p.x)-.035);
          col+=vec3(.86,.055,.028)*(.72*exp(-a*27.)+.27*exp(-a*6.));
        }
        if(k<=2.){
          float panel=abs(mod(pos.z+1.8,3.6)-1.8);
          float led=exp(-5.*abs(panel-1.46));
          col=mix(col,vec3(.036,.031,.033),1.-side);
          col+=vec3(.5,.015,.006)*led*(.48+.52*abs(norm.z));
          col+=vec3(.11,.1,.105)*pow(max(0.,cos(pos.y*1.15+pos.z*.13)),3.)*side;
        }
        if(k==3.)col=vec3(1.,.22,.12)+vec3(0.,.44,.45)*(1.-smoothstep(.05,.32,abs(p.x-.5)));
        if(k==4.)col=vec3(.29,.28,.31);
        if(k==1.)col+=vec3(.09,.07,.07)*(1.-smoothstep(0.,.024,edge));
        if(pos.y<0.){
          float grain=fract(sin(dot(floor(gl_FragCoord.xy),vec2(.127,73.1)))*437.3);
          col=col*vec3(.94,.58,.54)*(.61+.39*grain)*exp(.095*pos.y)+.018;
        }
        float fog=smoothstep(8.,90.,d);
        gl_FragColor=vec4(mix(col,vec3(.19,.012,.016),fog),1.);
      }`}),d=new ke(i,o,t.length);t.forEach((p,c)=>d.setMatrixAt(c,p)),e.add(d);const l=new te(new Se(7,190),new H({transparent:!0,depthWrite:!1,vertexShader:`varying vec3 p;
    void main(){p=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 p;
    void main(){
      vec2 g=abs(fract(p.xz/vec2(1.3,3.6)+.5)-.5);
      float seam=1.-smoothstep(0.,.004,min(g.x,g.y));
      float glow=pow(abs(p.x)/3.4,4.);
      float grain=fract(sin(dot(floor(gl_FragCoord.xy),vec2(.127,73.1)))*437.3);
      float z=abs(cameraPosition.z-p.z);
      float r=abs(p.x)/max(z,.02);
      float source=2.88/max(r,.01)+cameraPosition.z;
      float highlight=abs(mod(source+1.8,3.6)-1.8);
      float led=exp(-abs(highlight-1.46)*4.)*smoothstep(.025,.29,r)*smoothstep(0.,1.5,abs(p.x));
      glow+=led*(.36+.64*grain);
      gl_FragColor=vec4(vec3(.032,.023,.025)+seam*.09+vec3(.78,.024,.012)*glow,.34);
    }`}));return l.rotation.x=-Math.PI/2,l.position.z=-80,e.add(l),e}const lt=Math.PI*2,se=e=>new H({uniforms:{power:{value:e}},vertexShader:`
    varying vec3 N,V,P;
    void main(){
      vec4 p=vec4(position,1.);
      vec3 n=normal;
      #ifdef USE_INSTANCING
        p=instanceMatrix*p;
        n=mat3(instanceMatrix)*n;
      #endif
      P=p.xyz;
      vec4 eye=modelViewMatrix*p;
      V=-eye.xyz;
      N=normalMatrix*n;
      gl_Position=projectionMatrix*eye;
    }`,fragmentShader:`
    varying vec3 N,V,P;
    uniform float power;
    float card(vec3 r, vec3 dir, float w){
      float a=abs(dot(r,normalize(dir)));
      return (1.-smoothstep(w*.6,w,a))*.72+.28*exp(-a*6.);
    }
    void main(){
      vec3 n=normalize(N);
      vec3 v=normalize(V);
      vec3 r=reflect(-v,n);
      float edge=pow(1.-abs(dot(n,v)),3.);
      float grooves=sin(length(P.xy)*1100.+P.z*90.)*.022;
      float cut=abs(dot(normalize(P.xy+vec2(.0001)),vec2(.62,.784)));
      float sheen=.3*pow(cut,8.)+.15*(1.-smoothstep(.0,.35,cut));
      vec3 c=vec3(.068,.076,.093)+sheen+grooves;
      c+=vec3(.85,.9,1.)*(card(r,vec3(1.,.54,.2),.14)*.66+card(r,vec3(.32,1.,-.3),.055)*.56);
      c+=vec3(1.,.98,.97)*(.8*pow(max(0.,r.y),6.)+.32*edge);
      c+=vec3(1.,.025,.01)*(.63*pow(abs(r.x),12.)+card(r,vec3(1.,-.62,.2),.14)*.62);
      c*=power;
      gl_FragColor=vec4(c,1.);
    }`}),P=se(.18),J=se(.57),U=se(.98),L=new Ee({color:16718096}),dt=new Ee({color:16764352}),Q=new Map;function v(e,t,n,a,s,i,o=.012){const d=[t,n,a,o].join(",");if(!Q.has(d)){const p=t-n,c=a/2,f=[[p,-c+o],[p+o,-c],[t-o,-c],[t,-c+o],[t,c-o],[t-o,c],[p+o,c],[p,c-o],[p,-c+o]],h=new ot(f.map(g=>new nt(...g)),128);h.rotateX(Math.PI/2),Q.set(d,h)}const l=new te(Q.get(d),i);return e.add(l),l.position.z=s,l}function C(e,t,n,a,s,i,o,d,l=0){const p=new ke(new Pe(s,i,o),d,a),c=new Me;for(let f=0;f<a;f++){const h=lt*f/a;c.makeRotationZ(h).setPosition(-Math.sin(h)*t,Math.cos(h)*t,n),l&&f%l===0&&c.scale(new st(.001,.001,.001)),p.setMatrixAt(f,c)}e.add(p)}function ve(e,t){const n=new I,a=new I;n.position.x=2.07*t,e.add(n),n.add(a),v(a,.79,.785,.36,0,P,.035),v(a,.81,.06,.29,0,U),v(a,.824,.032,.055,0,L);for(const i of[1,-1]){const o=new I;i<0&&(o.rotation.y=Math.PI),a.add(o),v(o,.755,.08,.083,.194,J),v(o,.678,.019,.025,.224,L,.004),v(o,.646,.138,.092,.217,P),C(o,.579,.264,72,.033,.108,.04,U,9),v(o,.505,.064,.14,.25,U),v(o,.446,.021,.04,.294,L,.005),v(o,.417,.17,.083,.278,J),v(o,.349,.017,.022,.319,P,.003),C(o,.296,.327,12,.031,.042,.015,P),v(o,.24,.04,.17,.27,P),v(o,.202,.045,.066,.334,L),v(o,.158,.15,.052,.34,P),v(o,.105,.033,.04,.36,dt,.005),v(o,.082,.081,.045,.36,L,.005),C(o,.715,.24,48,.028,.048,.01,P,4)}const s=[];for(let i=0;i<6;i++){const o=new I,d=.947+i*.089;n.add(o);const l=i<2;v(o,d,l?.088:.041,l?.14:.043,0,i%2?U:J),v(o,d+.003,.014,l?.036:.016,0,L,.004),l&&(C(o,d-.044,.072,112,.02,.047,.012,P),C(o,d-.044,.08,32,.092,.026,.015,L,4),C(o,d+.014,0,16,.11,.025,.105,P),C(o,d+.028,0,16,.054,.012,.069,U)),s.push(o)}return(i,o)=>{a.rotation.set(.24*Math.cos(i*.84+t),-t*(.49+Math.sin(i)*.24),i*t),s.forEach((d,l)=>{d.visible=l<o;const p=i*(l%2?-.79:.63)+l*1.52;d.rotation.set(.98*Math.sin(p+t*.45),t*(.38+.92*Math.cos(p)),i*t+l)})}}function pt(){const e=new I,t=ve(e,-1),n=ve(e,1),a=new te(new Se(4.14,1.27,32,1),new H({transparent:!0,blending:Ze,premultipliedAlpha:!0,depthWrite:!1,side:$e,uniforms:{time:{value:0},gain:{value:1}},vertexShader:`varying vec2 p;
      void main(){
        p=uv;
        vec3 a=position;
        a.z=.03+.45*pow(abs(uv.x*2.-1.),6.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(a,1.);
      }`,fragmentShader:`varying vec2 p;
      uniform float time,gain;
      void main(){
        float x=p.x,y=p.y-.5;
        float intensity=0.;
        float env=sin(x*3.14159);
        for(int i=1;i<=7;i++){
          float n=float(i);
          float arc=y+.013*n*env*(sin(n*7.+time*3.+x*15.)+.45*sin(x*34.+n*time));
          intensity+=exp(-abs(arc)*320.)*.74;
        }
        float k=abs(y)/(.74+gain*.48);
        float flare=exp(-k*13.)+pow(abs(x*2.-1.),7.)*exp(-k*5.);
        float core=1.-smoothstep(.002,.017,k);
        vec3 c=vec3(1.,.036,.01)*(flare*1.32+intensity)*gain+vec3(1.,.79,.67)*core;
        gl_FragColor=vec4(c,0.);
      }`}));e.add(a);const s=[];for(let d=0;d<940;d++)s.push((Math.random()-.5)*14,(Math.random()-.5)*8,-Math.random()*4);const i=new Je;i.setAttribute("position",new Qe(s,3)),e.add(new et(i,new tt({size:.014,color:11811638,transparent:!0,opacity:.62})));let o=.7;return{group:e,update(d,l,p){o+=d*(l.speed+3*p),t(o,l.rings),n(o*.93+.69,l.rings),a.material.uniforms.time.value=o*2.4,a.material.uniforms.gain.value=l.intensity+p*2.1}}}function ft(e){const t=new Xe({antialias:!0,alpha:!0,powerPreference:"high-performance"}),n=t.domElement;n.setAttribute("aria-hidden","true");const a=new at,s=new it(44,1,.06,240),i=ct(),o=pt();a.add(i,o.group),a.fog=null;let d,l,p=0,c=0,f=0,h=0;const g=(m,M,w)=>{const O=y(m,M,w);return O*O*(3-2*O)};return{orbitState:()=>[f,h],orbit(m,M){p+=m*.009,c=Z.clamp(c+M*.008,-1.25,1.25)},render(m,M,w,O,le,Be){const S=!!le,T=le||e;n.parentElement!==T&&T.prepend(n);const G=T.clientWidth,Y=T.clientHeight;if(!G||!Y)return;const de=Math.min(2,devicePixelRatio);(G!==d||Y!==l||de!==t.getPixelRatio())&&(d=G,l=Y,t.setPixelRatio(de),t.setSize(d,l,!1));const D=S?+(m>24):g(m,23,31),X=S?0:g(m,42,49)-g(m,64,69),pe=S?0:g(m,73,76),fe=S?0:g(m,64,69)-g(m,72,75),Ve=.5+.21*X-.25*pe,qe=d/l,me=68-24*D;s.fov=me,s.setViewOffset(d,l,(.5-Ve)*d,(S?0:-.024)*l,d,l);const K=y(m,5,28),We=K<.9?K:.9+.05*(1-(1-K)**2*100),$=S?m>24?-176:-42-Be*44:2.6-We/.95*178.6;s.position.set(0,2.65,$),s.rotation.x=0,i.visible=D<1,o.group.visible=m>=19;const ue=2*Math.tan(me*Math.PI/360)*8,Ge=Math.min(ue*qe*(1-X*.42-pe*.5)/9,ue*(S?.3:.154))*(1+fe*.48+O*.05),Ye=Math.max(8,$+184);o.group.scale.setScalar(Ge),o.group.position.set(0,2.65,$-Ye),f=Z.damp(f,p,9,w),h=Z.damp(h,c,9,w);const he=S?+(m===55):X;o.group.rotation.set(h*he,f*he,(1-D)*.41+fe*.36),o.group.visible&&o.update(w,M,O),t.render(a,s)}}}const r=e=>document.querySelector(e),j=e=>[...document.querySelectorAll(e)],k=matchMedia("(max-width:959px)"),R=matchMedia("(prefers-reduced-motion: reduce)"),mt=r("#stage"),ae=r("dialog"),B=r("#simulation"),ie=ft(r("#world")),Oe=r("#test");let Ae=0,x=Ce(),u=0,b,Ie=-10,F=!0,V,Re,Ue=0;const Fe=[["nodes","클러스터 규모",Le.map(e=>[e,e+"노드"])],["cooling","냉각 방식",Object.entries(q).map(([e,t])=>[e,t+(e==="immersion"?" PUE 1.04":"")])],["workload","워크로드 프리셋",Object.entries(oe)]];for(const[e,t,n]of Fe){const a=document.createElement("fieldset");a.innerHTML="<legend>"+t+"</legend><div></div>";for(const[s,i]of n){const o=document.createElement("button");o.textContent=i,o.dataset[e]=s,o.onclick=()=>re({[e]:s}),a.lastChild.append(o)}r("#options").append(a)}function re(e){x=Ce({...x,...e});for(const[n]of Fe)j("button[data-"+n+"]").forEach(a=>a.setAttribute("aria-pressed",a.dataset[n]===String(x[n])));const t=ne(x).map(([n,a])=>"<div><span>"+n+"</span><b>"+a+"</b></div>");return r("#estimate").innerHTML=t.slice(3).join(""),r("#summary").innerHTML=t.join(""),r("#selection").textContent=x.nodes+"노드 · "+q[x.cooling]+" · ₩"+A(x.quote)+"/월",F=!0,x}re({});let ge;r("#copySpec").onclick=async()=>{const e=ze(x);let t=!1;try{await navigator.clipboard.writeText(e),t=!0}catch{const n=document.createElement("textarea");n.value=e,mt.append(n),n.select(),t=document.execCommand("copy"),n.remove()}r("#copySpec span").textContent=t?"사양서 복사 완료":"복사 실패 · 클립보드 권한 확인",clearTimeout(ge),ge=setTimeout(()=>r("#copySpec span").textContent="클러스터 사양서 복사",2200)};r("#test").onclick=()=>{Ie=Ue,r("#test span").textContent="부하 테스트 중…",r("#test").disabled=!0};let z;B.onpointerdown=e=>{e.target.closest("button")||(B.setPointerCapture(e.pointerId),z=[e.clientX,e.clientY])};B.onpointermove=e=>{z&&(ie.orbit(e.clientX-z[0],e.clientY-z[1]),z=[e.clientX,e.clientY],F=!0)};B.onlostpointercapture=()=>z=null;const ye=new Date;for(let e=1;e<=8;e++){const t=ye.getFullYear()*4+Math.floor(ye.getMonth()/3)+e;r("#quarter").add(new Option(Math.floor(t/4)+"년 "+(t%4+1)+"분기"))}function W(e){r("header").classList.toggle("open",e),r("#menu").setAttribute("aria-expanded",e)}r("#menu").onclick=()=>W(!r("header").classList.contains("open"));document.addEventListener("keydown",e=>{e.key==="Escape"&&W(!1)});j(".apply").forEach(e=>e.onclick=()=>{W(!1),r("form").hidden=!1,r("#receipt").hidden=!0,b?.stop(),document.documentElement.style.overflow="hidden",ae.showModal()});r("#close").onclick=()=>ae.close();ae.onclose=()=>{document.documentElement.style.overflow="",b?.start()};r("form").onsubmit=e=>{e.preventDefault();const t="PYRO-"+crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8,"0").toUpperCase(),n=[t,r("#region").value,r("#quarter").value].join(" · "),a=ze(x,n);try{localStorage.setItem(t,a)}catch{}r("form").hidden=!0,r("#receipt").hidden=!1,r("pre").textContent=n+`

`+ne(x).map(s=>s.join("   ")).join(`
`),r("#download").onclick=()=>{const s=document.createElement("a");s.href=URL.createObjectURL(new Blob(["\uFEFF",a],{type:"text/plain;charset=utf-8"})),s.download=t+".txt",s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),5e3)},r("#download").focus()};[4,8,15,23,11,29,18,10,20,30,12,18,9,6,13,5].forEach((e,t)=>{const n=document.createElement("i");n.style.cssText="height:"+e+"px;animation-delay:-"+t*.27+"s",r("#wave").append(n)});const ut=j(".telemetry div").map((e,t)=>{const n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("viewBox","0 0 96 14"),n.setAttribute("aria-hidden","true");const a=document.createElementNS(n.namespaceURI,"polyline");n.append(a),e.append(n);const s=e.querySelector("b"),i=Number(s.textContent),o=t===2?3:2,d=l=>i+(.27*Math.sin(l*1.79+t*3)+.21*Math.sin(l*.88+t*7))*10**-o;return l=>{const p=[];for(let c=0;c<=24;c++){const f=d(l-24+c);p.push(4*c+","+(7-(f-i)*12*10**o).toFixed(1)),c===24&&(s.textContent=f.toFixed(o))}a.setAttribute("points",p.join(" "))}});let xe=-1;const ee=[0,16,36,55,70,76,96],N=j("section"),ht=j(".slot"),Ne=r("#hud"),vt=j("nav button"),E=(e,t)=>{e.style.opacity=t,e.style.visibility=t>0?"visible":"hidden",e.inert=t<.4};function _e(e){const t=e<24?0:e<44?1:e<66?2:3;vt.forEach((n,a)=>n.classList.toggle("active",a===t)),r(".counter b").textContent="0"+(k.matches?1:t+1),r("#track").style.setProperty("--progress",(k.matches?1:t+1)*25+"%")}function gt(){const e=innerHeight*.5;let t=1/0;for(const n of ht){const a=n.getBoundingClientRect(),s=Math.abs((a.top+a.bottom)*.5-e);a.top<innerHeight&&a.bottom>0&&s<t&&(t=s,V=n,Re=ee[N.indexOf(n.parentElement)],Ae=y(a.top,innerHeight,-a.height))}isFinite(t)||(V=null),u=ee[N.findLastIndex(n=>n.getBoundingClientRect().top<=e)]||0,_e(u)}function we(e){if(F=!0,k.matches){gt();return}u=e,_e(u);const t=(g,m,M,w)=>y(u,g,m)-y(u,M,w),[n,a,s,i,o,d,l]=N;E(n,+(u<11));const p=y(u,6,11),c=Math.tan(14*Math.PI/180)*innerHeight*.5,f=p*(innerWidth+c*2+4)-c-2;n.style.clipPath="polygon("+(f+c)+"px 0,100% 0,100% 100%,"+(f-c)+"px 100%)",r(".blade").style.left=f+"px",r(".intro").style.opacity=1-y(u,4,7),E(a,t(10,13,20,24)),E(s,t(26,32,41,44)),E(i,t(44,49,63,66)),E(o,t(66,68,72,74)),E(d,y(u,73,74));const h=(1-je(u))*100+"%";r("#silicon .plate").style.clipPath="inset(0 0 0 "+h+")",r(".line").style.left=u>=79?"-1px":h,r("#silicon .labels").style.opacity=t(75,76,76.5,78),E(l,y(u,85,91)),E(Ne,1-t(42,44,65,67)-y(u,82,85)),r("#silicon img").style.transform=`scale(${1+.22*y(u,82,100)})`,r("#scroll").style.display=u<5?"":"none",r(".scale").style.opacity=1-y(u,21,28)}const Te=()=>document.documentElement.scrollHeight-innerHeight;function _(){k.matches?we(0):we(100*scrollY/Te())}function He(e,t=!1){W(!1);const n=N[ee.findLastIndex(s=>s<=e)],a=k.matches?n.offsetTop:Te()*e/100;b?b.scrollTo(a,{immediate:t,duration:1.35,force:!0}):window.scrollTo({top:a,behavior:t||R.matches?"instant":"smooth"}),t&&_()}j("[data-go]").forEach(e=>e.onclick=()=>He(Number(e.dataset.go)));function ce(){b?.destroy(),b=null;for(const e of[...N,Ne,r(".intro"),r(".blade"),r("#silicon .plate"),r(".line"),r("#silicon img"),r("#silicon .labels"),r(".scale"),r("#scroll")])e.removeAttribute("style"),e.inert=!1;!k.matches&&!R.matches&&(b=new De({autoRaf:!1,lerp:.095,smoothWheel:!0,prevent:e=>e.matches?.(".panel,.card")&&e.scrollHeight>e.clientHeight}),b.on("scroll",_)),_()}k.addEventListener("change",ce);R.addEventListener("change",ce);window.addEventListener("resize",_);window.addEventListener("scroll",()=>{b||_()},{passive:!0});ce();be.ticker.lagSmoothing(0);be.ticker.add((e,t)=>{Ue=e,b?.raf(e*1e3);const n=e-Ie;n>=2.4&&Oe.disabled&&(r("#test").disabled=!1,r("#test span").textContent="시뮬레이션 부하 테스트");const a=n<2.4?Math.sin(Math.PI*n/2.4):0,s=k.matches;if(s?!V:u<4||u>=79)return;const i=s?Re:u,o=R.matches?0:Math.floor(e*6);if(i>=26&&i<=44&&xe!==o){for(const d of ut)d(o);xe=o}!F&&(i<19||R.matches)&&!z&&!a||(ie.render(i,x,Math.min(.066,t/1e3),a,s?V:null,R.matches?.5:Ae),F=!1)});window.__PYRO_DEBUG__={seek:e=>He(Math.max(0,Math.min(100,e<=1?e*100:e)),!0),setCluster:re,getState:()=>({s:u,progress:u/100,mobile:k.matches,cluster:{...x},split:je(u),pulse:Oe.disabled,orbit:ie.orbitState()})};
