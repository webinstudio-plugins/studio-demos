(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=(e,t=document)=>t.querySelector(e),t=(e,t=document)=>Array.from(t.querySelectorAll(e)),n=e=>String(e).padStart(2,`0`),r=matchMedia(`(prefers-reduced-motion:reduce)`),i=e=>Math.min(1,Math.max(e,0)),a=[`hero`,`curatorial`,`galleries`,`artists`,`optical-lab`,`programs`,`tickets`],o=[`빛의 궤적`,`전시 소개`,`전시실`,`참여 작가`,`빛 실험실`,`프로그램`,`관람 안내`],s=[`Trace of Light`,`Exhibition`,`Galleries`,`Artists`,`Optical Lab`,`Programs`,`Visit`],c=`<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 16 16 4M4 4H16V16"/></svg>`,l=`<a href="#hero" class="logo" aria-label="Orbit Museum 처음으로"><img src="./orbit.svg" width="45" height="45" alt="">ORBIT<br>MUSEUM</a>`,u=`<button class="pill book">예매하기 <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 16 16 4M4 4H16V16"/></svg></button>`,d=(e=!1)=>a.slice(1).map((t,n)=>`<a href="#${t}">${o[n+1]}${e?`<em>`+s[n+1]+`</em>`:``}</a>`).join(``),f=e=>`<div class="eyebrow"><span>${n(e+4)}　 /　 ${o[e]}</span><span>ORBIT MUSEUM　 +　 2027</span></div><h2>${s[e]}</h2>`,p=(e,t)=>`<img src="./assets/ed_${e}.webp" loading="eager" width="1600" height="${e===`exhibition_catalog`?1150:900}" alt="${t}">`;function m(t,n,r=!1){let i=e(`dialog`);i.className=r?`wide`:``,i.innerHTML=`<div class="dhead"><strong id="dtitle">${t}</strong><button aria-label="닫기" class="close">×</button></div><div class="dbody">${n}</div>`,e(`.close`).onclick=()=>i.close(),i.open||i.showModal(),i.scrollTop=0,e(`.close`).focus({preventScroll:!0})}var h,g,_=[],v=!1;function y(t,n=110){!h&&t&&(h=new AudioContext,g=h.createGain(),g.gain.value=0,g.connect(h.destination),_=[1,1.005,1.5,2,2.99,4.01].map((e,t)=>{let r=h.createOscillator(),i=h.createGain();i.gain.value=.24/(t+1);let a=h.createOscillator(),o=h.createGain();return o.gain.value=i.gain.value*.6,a.frequency.value=.065+t*.027,a.connect(o).connect(i.gain),a.start(),r.frequency.value=e*n,r.connect(i).connect(g),r.start(),r})),v=t,t&&(h.resume(),_.forEach((e,t)=>e.frequency.setTargetAtTime(n*[1,1.005,1.5,2,2.99,4.01][t],h.currentTime,.32))),g&&g.gain.setTargetAtTime(t?.34:0,h.currentTime,.14),e(`.sound span`).textContent=t?`Sound on`:`Sound off`,e(`.sound`).setAttribute(`aria-pressed`,String(t))}var b=()=>v;function x(e){if(!v||h.state!==`running`)return;let t=h.currentTime;for(let n of[1,2.01]){let r=h.createOscillator();r.frequency.value=e*n;let i=h.createGain();i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(.065/n,t+.012),i.gain.exponentialRampToValueAtTime(1e-4,t+.6),r.connect(i).connect(g),r.start(t),r.stop(t+.62)}}function S(){let e=matchMedia(`(hover:hover) and (pointer:fine)`),t=null;function n(){t?.style.removeProperty(`--mx`),t?.style.removeProperty(`--my`),t=null}document.addEventListener(`pointermove`,i=>{if(!e.matches||r.matches||i.pointerType!==`mouse`)return;let a=i.target.closest(`.pill,.roomPhoto,.hall,.stillWater,.passageView,.artist`);if(a!==t&&n(),!a)return;t=a;let o=a.getBoundingClientRect(),s=(i.clientX-o.left)/o.width,c=(i.clientY-o.top)/o.height;a.style.setProperty(`--mx`,s.toFixed(3)),a.style.setProperty(`--my`,c.toFixed(3))},{passive:!0}),document.documentElement.addEventListener(`pointerleave`,n),window.addEventListener(`blur`,n)}function C(){S();let n=t(`header nav a`),r;function i(){r?.disconnect(),r=new IntersectionObserver(e=>{for(let t of e){let e=n.find(e=>e.getAttribute(`href`)===`#`+t.target.id);t.isIntersecting?e?.setAttribute(`aria-current`,`location`):e?.removeAttribute(`aria-current`)}},{rootMargin:`-90px 0px -${Math.max(0,innerHeight-92)}px 0px`});for(let t of a.slice(1))r.observe(e(`#`+t))}i(),addEventListener(`resize`,i),e(`.sound`).onclick=()=>y(!v),e(`.menu`).onclick=()=>m(`ORBIT MUSEUM`,`<div class="mobileNav">${d(!0)}${u}</div>`);let o=e(`dialog`);o.onclick=e=>{e.target===o&&e.clientX<o.getBoundingClientRect().left&&o.close()},document.addEventListener(`click`,e=>{let t=e.target;t.closest(`a[href^="#"]`)&&o.close(),t.closest(`.book,.look,.artist,.cover,.make`)?x(440):t.closest(`.paging button,.presets button,.filters button,.chapters button,[data-room],.add,summary`)&&x(660)}),document.addEventListener(`visibilitychange`,()=>{h&&v&&(document.hidden?h.suspend():h.resume())})}var w=[[`한서린`,`Seorin Han`,`KR`,`광학 유리 · 백색광`,`03. 20`,`빛의 단면`,`유리를 갈아 내는 동안 가장 오래 들여다본 곳은 모서리였다. 손톱만 한 사면 하나가 맞은편 벽에 사람 키만 한 무지개를 걸었다.`,`가공 전의 유리 조각과 완성된 렌즈를 한 광원에 나란히 놓고, 연마 각도가 벽에 남기는 차이를 보여 줍니다.`],[`스틸 에어`,`Still Air`,`DK`,`레이저 · 안개`,`04. 03`,`푸른 간격`,`안개가 걷히면 두 줄의 빛만 남는다. 그 사이를 지나는 몸이 잠시 복도의 폭을 알려 준다.`,`코펜하겐에서 빛과 무대 장치를 다루는 두 사람이 복도의 설계 도면을 펼칩니다. 관객이 지나갈 자리는 어떻게 정했을까요?`],[`미즈노 레이`,`Rei Mizuno`,`JP`,`직물 · 다채널 영상`,`04. 24`,`천의 뒷면`,`얇은 천에 영상을 비추면 절반은 새어 나간다. 그 절반이 다음 천에 도착할 때까지의 거리를 조금씩 바꿨다.`,`작업실에서 가져온 세 종류의 천에 같은 영상을 투사합니다. 직조 방식에 따라 달라지는 가장자리를 살펴봅니다.`],[`루프 노르`,`Loup Nord`,`FR`,`수면 · 반사경`,`05. 15`,`고요의 반경`,`천장에서 내려다본 고리는 둥글다. 수면에 비친 고리는 누군가의 발걸음이 멎어야 비로소 둥글어진다.`,`물 위에 빛을 띄우기까지 거친 실험을 소개합니다. 초기 모형의 수조를 얕게 만든 이유도 들려줍니다.`],[`아이라 베일`,`Ira Vale`,`GB`,`선형 조명 · 제어 신호`,`06. 12`,`남은 선`,`해가 진 뒤에도 창틀이 잠시 눈에 남는다. 그 잔상과 같은 속도로 어두워지는 선을 만들고 싶었다.`,`밝기가 다른 두 개의 선을 번갈아 보며 잔상이 머무는 시간을 직접 기록합니다.`],[`파동 기록실`,`Wave Office`,`KR / DE`,`공간 음향 · 합성기`,`07. 10`,`벽의 주파수`,`복도 한가운데서 양쪽 벽을 향해 소리를 보냈다. 돌아오는 소리를 따라 걸으며 각 방의 조율을 마쳤다.`,`다섯 전시실의 잔향을 따로 듣고 하나씩 겹쳐 봅니다. 같은 음도 방이 바뀌면 길이와 결이 달라집니다.`]],T=[[`굴절의 방`,`Refraction`,`prism_sculpture`,`12`,`낮음`,`유리 고리의 왼편에서 시작해 천천히 반대쪽으로 걸어 보세요. 바닥의 색 띠가 먼저 움직입니다.`,`천장에 매달린 투명한 고리와 바닥에 흩어진 빛`],[`빛의 회랑`,`Light Passage`,`laser_corridor`,`8`,`보통`,`두 벽을 따라 뻗은 선이 만나는 지점에 시선을 두세요. 걸음에 따라 안개 속 빛의 두께가 달라집니다.`,`푸른빛과 보랏빛이 양옆으로 길게 이어지는 복도`],[`간섭의 정원`,`Interference`,`light_hall`,`15`,`높음`,`천장에 드리운 얇은 막 사이로 색이 번집니다. 두 번째 막 뒤에서 보면 앞면에서 보이지 않던 무늬가 나타납니다.`,`여러 겹의 천을 통과하는 분홍빛과 파란빛`],[`물의 거울`,`Still Water`,`mirror_water`,`10`,`낮음`,`천창 아래의 벤치에 앉아 파문이 잦아들기를 기다려 보세요. 수면 아래로 전시장이 한 층 더 생깁니다.`,`수면 위에 거꾸로 비친 원형 조명과 천창`],[`영원의 수평선`,`Ever Horizon`,``,`15`,`보통`,`가느다란 수평선이 눈높이에서 천천히 사라집니다. 불이 꺼지고 남은 잔상까지가 마지막 작품입니다.`,`얇은 수평선에서 여러 갈래로 퍼지는 빛`]],E=[`M12 12H152V126H12Z`,`M166 12H413V78H166Z`,`M268 93V196H413V93Z`,`M253 93H179V143H151V238H253Z`,`M137 142H12V238H137Z`],D=[[82,68],[286,46],[341,144],[201,181],[74,189]],O=`<section id="curatorial" class="paper">
 <figure class="hall">${p(`light_hall`,T[2][6])}<figcaption><small>HALL 03　 /　 REI MIZUNO</small><em>Interference</em></figcaption></figure>
 <div class="wrap essay">
 <div class="eyebrow"><span>05　 /　 큐레이터 서문</span>CURATORIAL NOTE</div>
 <h2>빛은 공간에 닿을 때<br>비로소 시간이 된다<span>.</span></h2>
 <div class="columns"><em>Trace of Light<br>Seoul, 2027</em>
 <div><p>첫 방에 걸린 유리 고리를 한 바퀴 도는 데 얼마나 걸릴까요? 한쪽 벽에 걸린 무지개를 발견한 사람은 걸음을 늦춥니다. 바닥의 빛을 밟으며 걷는 사람은 어느새 방을 두 바퀴째 돌고 있습니다.</p>
 <p>여섯 팀의 작가는 빛이 머무는 자리를 만들었습니다. 얇은 천을 지난 색은 다음 천 위에 포개지고, 수면에 비친 동그라미는 발소리가 그친 뒤에야 제 모양을 되찾습니다. 다섯 개의 방을 나서는 동안 한 번쯤 뒤를 돌아보세요. 들어올 때는 보이지 않던 것이 거기에 있습니다.</p></div>
 <div lang="en"><p>How long does it take to walk around a glass ring? Someone spots a rainbow on the wall and stops. Someone else follows a patch of light across the floor and has already begun a second lap.</p>
 <p>Six artists and collectives have built places for light to linger. Colour bleeds through one veil onto the next. A circle reflected in water takes its shape again only after the footsteps stop. Look back as you leave each room. What did you miss on the way in?</p></div></div>
 </div></section>
<section id="galleries" class="wrap gallery">
 <div class="passageView">
 ${p(`laser_corridor`,T[1][6])}
 ${f(2)}
 <div class="summary"><p>다섯 전시실을 둘러보는 데 약 60분이 걸립니다.<br>평면도에서 방을 골라 관람 순서를 정해 보세요.</p>
 <a href="#exhibit" data-room="1"><small>HALL 02</small>빛의 회랑 ${c}</a></div>
 </div>
 <div class="mapGrid"><div id="exhibit" aria-live="polite"></div>
 <aside><div class="eyebrow"><span>전시관 평면도</span> FLOOR PLAN　 /　 1F</div>
 <svg viewBox="0 0 425 255" class="plan" aria-label="전시실 선택">
 ${E.map((e,t)=>`<g data-room="${t}" role="button" aria-label="${T[t][0]}" tabindex="0"><path d="${e}"/><text x="${D[t][0]}" y="${D[t][1]+7}">0${t+1}</text></g>`).join(``)}
 <path class="passage" d="M152 65H166M346 78V93M253 158H268M137 185H151"/>
 <path class="guide" d="M0 65H63M102 65H199V46H265M307 46H346V124M322 144H299V158H228M179 185H97M50 189H0"/>
 </svg>
 <div class="roomList">${T.map((e,t)=>`<button data-room="${t}"><small>0${t+1}</small>${e[0]}<span>${e[3]} min</span>${c}</button>`).join(``)}</div>
 </aside></div>
 <div class="itinerary"><small>MY ROUTE　 /　 나의 동선</small><div id="order"></div><button class="clear">초기화 ↺</button></div>
</section>`;function k(){let n=0,i=[];function a(){e(`#order`).innerHTML=i.length?i.map(e=>`<button data-stop="${e}" aria-label="${T[e][0]} 삭제">0${e+1} ×</button>`).join(` → `)+`<span>약 ${i.reduce((e,t)=>e+Number(T[t][3]),0)}분</span>`:`전시실을 선택한 뒤 내 동선에 추가하세요.`,e(`.add`).textContent=i.includes(n)?`내 동선에서 빼기 −`:`내 동선에 추가 +`,t(`[data-stop]`).forEach(e=>e.onclick=()=>o(+e.dataset.stop))}function o(e){i.includes(e)?i.splice(i.indexOf(e),1):i.push(e),a()}function s(i){n=i;let[s,c,l,u,d,f,m]=T[i],h=w[i];e(`#exhibit`).innerHTML=`
   <figure class="roomPhoto">${l?p(l,m):`<canvas class="distance" width="1280" height="800" aria-label="`+m+`"></canvas>`}<small>HALL　0${i+1}</small></figure>
   <div class="facts"><small>약 ${u}분　 /　 음량 ${d}</small><small>${c}</small></div>
   <h3>${s}</h3><p>${f}</p>
   <blockquote>“${h[6]}”<cite>${h[0]}　 /　 ${h[1]}</cite></blockquote>
   <button class="pill add"></button>`,l||A(),r.matches||e(`#exhibit .facts`).animate([{opacity:.3,transform:`translateY(5px)`},{opacity:1,transform:`none`}],320),e(`.add`).onclick=()=>o(i),t(`[data-room]`).forEach(e=>e.setAttribute(`aria-pressed`,String(i===Number(e.dataset.room)))),a()}t(`[data-room]`).forEach(e=>{e.onclick=()=>s(+e.dataset.room),e.tagName===`g`&&(e.onkeydown=t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),s(+e.dataset.room))})}),e(`.clear`).onclick=()=>{i.length=0,a()},s(0)}function A(){let t=e(`.distance`).getContext(`2d`);t.fillStyle=`#060812`,t.fillRect(0,0,1280,800),t.globalCompositeOperation=`lighter`;for(let e=0;e<120;e++)t.beginPath(),t.strokeStyle=`hsla(`+(195+e*.38)+`,90%,60%,.24)`,t.moveTo(0,404+e*.38),t.bezierCurveTo(528,240+e*2,790,556-e*2,1280,320+e*.34),t.stroke();let n=t.createRadialGradient(666,404,0,666,404,530);n.addColorStop(0,`#fff`),n.addColorStop(.04,`#ffd398`),n.addColorStop(.3,`#a34518`),n.addColorStop(1,`#000`),t.scale(1,.38),t.translate(0,660),t.fillStyle=n,t.fillRect(0,-400,1280,1800),t.fillStyle=`#ffdab6`,t.fillRect(0,403,1280,4)}var j=`<section id="artists"><div class="artistStage">
 <div class="wrap">${f(3)}
 <div class="summary"><p>여섯 팀의 작업 노트와 대화 일정</p>
 <div class="paging"><button aria-label="이전 작가">←</button><button aria-label="다음 작가">→</button></div></div></div>
 <div class="track">${w.map((e,t)=>`<button class="artist" data-index="${t}"><canvas width="840" height="710" aria-label="${e[5]}"></canvas>
 <div class="facts"><small>0${t+1}　 /　 ${e[2]}</small><small>${e[3]}</small></div>
 <h3>${e[1]}${c}</h3><span>${e[0]}</span></button>`).join(``)}</div>
 <div class="rail" aria-hidden="true"></div>
</div></section>`;function M(e,t,n=0){let r=n*.4,i=[204,20,269,164,36,223][t];e.fillStyle=[`#031426`,`#150906`,`#130d24`,`#031515`,`#170d05`,`#080a20`][t],e.fillRect(0,0,840,710),e.save(),e.translate(420,355),e.globalCompositeOperation=`lighter`,e.rotate([-.52,.27,-.32,0,.76,-.5][t]+.09*Math.sin(r));for(let n=0;n<230;n++){let a=n/230,o=i+42*Math.cos(4*a+r);e.lineWidth=.8+n%3*.28,e.beginPath(),e.strokeStyle=`hsla(${o},96%,${42+20*Math.sin(a*33)}%,${.08+.36*Math.sin(n*.057+r)**2})`;let s=1+n*1.52;switch(t){case 0:e.ellipse(0,0,125+s*.59,280,Math.PI*.6*a+r*.2,0,7);break;case 1:e.moveTo(-580,-400+a*800),e.lineTo(100*Math.sin(a*4+r),135*Math.cos(a*10+r)),e.lineTo(570,500-1100*a);break;case 2:e.moveTo(-630,a*430-450),e.bezierCurveTo(180,880-1900*a,-290,-730+a*1560,630,150*Math.sin(a*5+r));break;case 3:e.ellipse(0,120-255*a,330-130*Math.sin(6*a+r),100+70*a,0,0,7);break;case 4:e.moveTo(-460,a*750-300),e.quadraticCurveTo(60,120*Math.sin(a*15+r),500,-530+a*410);break;case 5:for(let t=-600;t<=600;t+=5)e.lineTo(t,220*Math.sin(a*6+t*.01+r)*Math.cos(t*.003)+(a-.5)*330)}e.stroke()}e.restore()}function N(e,t){let n=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n.disconnect(),t())},{rootMargin:`1000px`});n.observe(e)}function P(){let n=e(`#artists`),a=e(`.artistStage`),o=e(`.track`),s=t(`.artist`),l=matchMedia(`(min-width: 900px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)`),u=()=>n.offsetHeight-a.offsetHeight,d=e(`.rail`),f=()=>Math.max(1,o.scrollWidth-o.clientWidth);function p(){d.style.setProperty(`--fraction`,String(o.scrollLeft/f()));let e=t(`.artistStage .paging button`);e[0].disabled=o.scrollLeft<1,e[1].disabled=o.scrollLeft>=f()-1}o.addEventListener(`scroll`,p,{passive:!0});function h(){if(!l.matches)return p();let e=i((-n.getBoundingClientRect().top+68)/u())*3,t=i((e%1-.17)/.66);o.scrollLeft=(Math.floor(e)+t*t*(3-2*t))*f()/3}addEventListener(`scroll`,h,{passive:!0}),addEventListener(`resize`,h),h(),p();function g(e){let t=Math.round(i(e/f())*3)/3;l.matches?scrollTo({top:n.offsetTop-68+t*u(),behavior:`smooth`}):o.scrollTo({left:e,behavior:r.matches?`instant`:`smooth`})}t(`.paging button`).forEach((e,t)=>e.onclick=()=>g(o.scrollLeft+(t?1:-1)*(s[1].offsetLeft-s[0].offsetLeft))),s.forEach((t,n)=>{let i=e(`canvas`,t).getContext(`2d`);N(t,()=>M(i,n));let a=0;t.onpointerenter=e=>{if(e.pointerType!==`mouse`||r.matches)return;let t=0,o=performance.now();function s(e){e-t>45&&(M(i,n,(e-o)*.001),t=e),a=requestAnimationFrame(s)}a=requestAnimationFrame(s)},t.onpointerleave=()=>cancelAnimationFrame(a),t.onfocus=()=>{t.matches(`:focus-visible`)&&g(t.offsetLeft-s[0].offsetLeft)},t.onclick=()=>{let t=w[n];m(t[1]+`　/　`+t[0],`
    <canvas class="preview" width="840" height="710"></canvas>
    <div class="facts"><small>${t[2]}　 /　 ${t[3]}</small><button class="listen">▷ 소리 듣기</button></div>
    <h3>〈${t[5]}〉</h3><p>${t[6]}</p>
    <hr><small>Artist talk　 /　 ${t[4]}　15:00</small>
    <p>${t[7]}</p><p>1층 포럼 · 40분 · 전시 티켓 소지자 자유 입장</p>
    <a href="#galleries" class="pill roomGo">${n===5?`전시실 둘러보기`:T[n][0]+` 보기`} ${c}</a>`),e(`.roomGo`).onclick=()=>e(`.roomList button:nth-child(`+(n%5+1)+`)`).click();let i=e(`.preview`).getContext(`2d`),a=e(`dialog`),o=!1,s=b(),l=0;function u(e){i.canvas.isConnected&&a.open&&((e-l>48||!e)&&(M(i,n,e*.001),l=e),r.matches||requestAnimationFrame(u))}u(0),e(`.listen`).onclick=()=>{o=!o,y(o||s,o?[130,82,147,98,196,73][n]:110),e(`.listen`).textContent=o?`Ⅱ 소리 끄기`:`▷ 소리 듣기`},a.addEventListener(`close`,()=>{o&&y(s)},{once:!0})}})}var F=[[`파장`,`Wavelength`,380,700,1,486,`nm`],[`굴절률`,`Refractive index`,1.33,2.42,.01,1.52,``],[`위상`,`Harmonic phase`,0,360,1,64,`°`]],I=`<section class="wrap" id="optical-lab">${f(4)}
 <div class="labGrid">
 <canvas width="1200" height="1500" class="poster" aria-label="빛의 간섭 무늬가 그려진 나만의 전시 포스터"></canvas>
 <div class="desk"><small>STUDY　 /　 λ</small>
 <h3>나만의 빛 포스터</h3><p>파장을 옮겨 색을 고르세요. 굴절률을 높이면 빛이 안쪽으로 휘고, 위상을 바꾸면 선들이 만나는 자리가 달라집니다.</p>
 <div class="presets">${[`물`,`유리`,`다이아몬드`].map((e,t)=>`<button aria-pressed="${t===1}">${e}　${[1.33,1.52,2.42][t]}</button>`).join(``)}</div>
 ${F.map(([e,t,n,r,i,a,o])=>`<label>${e}　<small>${t}</small><output></output><input aria-label="${e}" type="range" min="${n}" max="${r}" step="${i}" value="${a}"></label>`).join(``)}
 <div class="saveRow"><button class="pill download">포스터 저장 ↓</button><button class="reset">초기화 ↺</button></div><small>PNG　 /　 1200 × 1500</small><details class="notes"><summary>무늬가 생기는 원리</summary><p>원 둘레의 점 2,450개에서 선을 하나씩 그립니다. 굴절률은 선이 꺾이는 각도를, 위상은 곡선의 시작 위치를 정합니다. 선을 겹쳐 그리면 빛이 모인 곳이 하얗게 드러납니다. 이 포스터는 광학 현상을 응용한 그래픽입니다.</p></details></div>
 </div></section>`;function L(){let n=e(`.poster`),r=n.getContext(`2d`),i=t(`.desk input`),a=t(`.desk output`),o=t(`.presets button`);function s(){let[e,t,n]=i.map((e,t)=>(a[t].textContent=e.value+` `+F[t][6],+e.value));o.forEach((e,n)=>e.setAttribute(`aria-pressed`,String(t===[1.33,1.52,2.42][n])));let s=n*Math.PI/180,c=e<=440?276-(e-380)*.7:e<510?234-(e-440)*1.48:e<580?130-(e-510)*1.18:Math.max(0,48-(e-580)*.69);r.fillStyle=`#030612`,r.fillRect(0,0,1200,1500),r.save(),r.translate(600,745),r.globalCompositeOperation=`lighter`;let l=r.createRadialGradient(0,0,20,0,0,650);l.addColorStop(0,`hsla(${c},95%,25%,.62)`),l.addColorStop(1,`#0000`),r.fillStyle=l,r.fillRect(-600,-745,1200,1500);for(let e=0;e<2450;e++){let n=e*Math.PI/1225,i=Math.asin(Math.sin(3*n+s)/t),a=n+Math.PI+2*i+.7*Math.cos(2*n-s),o=510+80*Math.cos(3*n);r.beginPath(),r.moveTo(Math.cos(n)*o,Math.sin(n)*o),r.quadraticCurveTo(420*Math.sin(2*n+s),390*Math.cos(3*n),o*Math.sin(a),o*Math.cos(a)),r.strokeStyle=`hsla(${c+36*Math.sin(n*2)},92%,${50+17*Math.cos(6*n)}%,${.06+.085*Math.cos(8*n)**2})`,r.lineWidth=1.35,r.stroke()}r.restore(),r.fillStyle=`#fff`,r.font=`27px JetBrains`,r.fillText(`ORBIT MUSEUM`,60,88),r.fillText(`SEOUL   /   2027`,880,88),r.font=`103px Cormorant`,r.fillText(`TRACE of LIGHT`,55,1360),r.font=`25px JetBrains`,r.fillText(`λ  `+e+` nm      n  `+t.toFixed(2)+`      φ  `+n+`°`,60,1440),r.font=`30px Pretendard`,r.fillText(`빛의 궤적`,1015,1440)}let c=0;i.forEach(e=>e.oninput=()=>{cancelAnimationFrame(c),c=requestAnimationFrame(s)}),o.forEach((e,t)=>e.onclick=()=>{i[1].value=String([1.33,1.52,2.42][t]),s()}),e(`.reset`).onclick=()=>{i.forEach(e=>e.value=e.defaultValue),s()},e(`.download`).onclick=()=>{s();let e=document.createElement(`a`);e.href=n.toDataURL(`image/png`),e.download=`Orbit-`+i.map(e=>e.value).join(`-`)+`.png`,e.click()},N(n,()=>document.fonts.ready.then(s))}var R={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8};function z(e){this.mode=R.MODE_8BIT_BYTE,this.data=e}z.prototype={getLength:function(){return this.data.length},write:function(e){for(var t=0;t<this.data.length;t++)e.put(this.data.charCodeAt(t),8)}};for(var B={glog:function(e){if(e<1)throw Error(`glog(`+e+`)`);return B.LOG_TABLE[e]},gexp:function(e){for(;e<0;)e+=255;for(;e>=256;)e-=255;return B.EXP_TABLE[e]},EXP_TABLE:Array(256),LOG_TABLE:Array(256)},V=0;V<8;V++)B.EXP_TABLE[V]=1<<V;for(var V=8;V<256;V++)B.EXP_TABLE[V]=B.EXP_TABLE[V-4]^B.EXP_TABLE[V-5]^B.EXP_TABLE[V-6]^B.EXP_TABLE[V-8];for(var V=0;V<255;V++)B.LOG_TABLE[B.EXP_TABLE[V]]=V;function H(e,t){if(e.length===void 0)throw Error(e.length+`/`+t);for(var n=0;n<e.length&&e[n]===0;)n++;this.num=Array(e.length-n+t);for(var r=0;r<e.length-n;r++)this.num[r]=e[r+n]}H.prototype={get:function(e){return this.num[e]},getLength:function(){return this.num.length},multiply:function(e){for(var t=Array(this.getLength()+e.getLength()-1),n=0;n<this.getLength();n++)for(var r=0;r<e.getLength();r++)t[n+r]^=B.gexp(B.glog(this.get(n))+B.glog(e.get(r)));return new H(t,0)},mod:function(e){if(this.getLength()-e.getLength()<0)return this;for(var t=B.glog(this.get(0))-B.glog(e.get(0)),n=Array(this.getLength()),r=0;r<this.getLength();r++)n[r]=this.get(r);for(var i=0;i<e.getLength();i++)n[i]^=B.gexp(B.glog(e.get(i))+t);return new H(n,0).mod(e)}};var U={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},W={PATTERN_POSITION_TABLE:[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],G15:1335,G18:7973,G15_MASK:21522,getBCHTypeInfo:function(e){for(var t=e<<10;W.getBCHDigit(t)-W.getBCHDigit(W.G15)>=0;)t^=W.G15<<W.getBCHDigit(t)-W.getBCHDigit(W.G15);return(e<<10|t)^W.G15_MASK},getBCHTypeNumber:function(e){for(var t=e<<12;W.getBCHDigit(t)-W.getBCHDigit(W.G18)>=0;)t^=W.G18<<W.getBCHDigit(t)-W.getBCHDigit(W.G18);return e<<12|t},getBCHDigit:function(e){for(var t=0;e!==0;)t++,e>>>=1;return t},getPatternPosition:function(e){return W.PATTERN_POSITION_TABLE[e-1]},getMask:function(e,t,n){switch(e){case U.PATTERN000:return(t+n)%2==0;case U.PATTERN001:return t%2==0;case U.PATTERN010:return n%3==0;case U.PATTERN011:return(t+n)%3==0;case U.PATTERN100:return(Math.floor(t/2)+Math.floor(n/3))%2==0;case U.PATTERN101:return t*n%2+t*n%3==0;case U.PATTERN110:return(t*n%2+t*n%3)%2==0;case U.PATTERN111:return(t*n%3+(t+n)%2)%2==0;default:throw Error(`bad maskPattern:`+e)}},getErrorCorrectPolynomial:function(e){for(var t=new H([1],0),n=0;n<e;n++)t=t.multiply(new H([1,B.gexp(n)],0));return t},getLengthInBits:function(e,t){if(1<=t&&t<10)switch(e){case R.MODE_NUMBER:return 10;case R.MODE_ALPHA_NUM:return 9;case R.MODE_8BIT_BYTE:case R.MODE_KANJI:return 8;default:throw Error(`mode:`+e)}else if(t<27)switch(e){case R.MODE_NUMBER:return 12;case R.MODE_ALPHA_NUM:return 11;case R.MODE_8BIT_BYTE:return 16;case R.MODE_KANJI:return 10;default:throw Error(`mode:`+e)}else if(t<41)switch(e){case R.MODE_NUMBER:return 14;case R.MODE_ALPHA_NUM:return 13;case R.MODE_8BIT_BYTE:return 16;case R.MODE_KANJI:return 12;default:throw Error(`mode:`+e)}else throw Error(`type:`+t)},getLostPoint:function(e){var t=e.getModuleCount(),n=0,r=0,i=0;for(r=0;r<t;r++)for(i=0;i<t;i++){for(var a=0,o=e.isDark(r,i),s=-1;s<=1;s++)if(!(r+s<0||t<=r+s))for(var c=-1;c<=1;c++)i+c<0||t<=i+c||(s!==0||c!==0)&&o===e.isDark(r+s,i+c)&&a++;a>5&&(n+=3+a-5)}for(r=0;r<t-1;r++)for(i=0;i<t-1;i++){var l=0;e.isDark(r,i)&&l++,e.isDark(r+1,i)&&l++,e.isDark(r,i+1)&&l++,e.isDark(r+1,i+1)&&l++,(l===0||l===4)&&(n+=3)}for(r=0;r<t;r++)for(i=0;i<t-6;i++)e.isDark(r,i)&&!e.isDark(r,i+1)&&e.isDark(r,i+2)&&e.isDark(r,i+3)&&e.isDark(r,i+4)&&!e.isDark(r,i+5)&&e.isDark(r,i+6)&&(n+=40);for(i=0;i<t;i++)for(r=0;r<t-6;r++)e.isDark(r,i)&&!e.isDark(r+1,i)&&e.isDark(r+2,i)&&e.isDark(r+3,i)&&e.isDark(r+4,i)&&!e.isDark(r+5,i)&&e.isDark(r+6,i)&&(n+=40);var u=0;for(i=0;i<t;i++)for(r=0;r<t;r++)e.isDark(r,i)&&u++;var d=Math.abs(100*u/t/t-50)/5;return n+=d*10}},G={L:1,M:0,Q:3,H:2};function K(e,t){this.totalCount=e,this.dataCount=t}K.RS_BLOCK_TABLE=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],K.getRSBlocks=function(e,t){var n=K.getRsBlockTable(e,t);if(n===void 0)throw Error(`bad rs block @ typeNumber:`+e+`/errorCorrectLevel:`+t);for(var r=n.length/3,i=[],a=0;a<r;a++)for(var o=n[a*3+0],s=n[a*3+1],c=n[a*3+2],l=0;l<o;l++)i.push(new K(s,c));return i},K.getRsBlockTable=function(e,t){switch(t){case G.L:return K.RS_BLOCK_TABLE[(e-1)*4+0];case G.M:return K.RS_BLOCK_TABLE[(e-1)*4+1];case G.Q:return K.RS_BLOCK_TABLE[(e-1)*4+2];case G.H:return K.RS_BLOCK_TABLE[(e-1)*4+3];default:return}};function q(){this.buffer=[],this.length=0}q.prototype={get:function(e){var t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)==1},put:function(e,t){for(var n=0;n<t;n++)this.putBit((e>>>t-n-1&1)==1)},getLengthInBits:function(){return this.length},putBit:function(e){var t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}};function J(e,t){this.typeNumber=e,this.errorCorrectLevel=t,this.modules=null,this.moduleCount=0,this.dataCache=null,this.dataList=[]}J.prototype={addData:function(e){var t=new z(e);this.dataList.push(t),this.dataCache=null},isDark:function(e,t){if(e<0||this.moduleCount<=e||t<0||this.moduleCount<=t)throw Error(e+`,`+t);return this.modules[e][t]},getModuleCount:function(){return this.moduleCount},make:function(){if(this.typeNumber<1){var e=1;for(e=1;e<40;e++){for(var t=K.getRSBlocks(e,this.errorCorrectLevel),n=new q,r=0,i=0;i<t.length;i++)r+=t[i].dataCount;for(var a=0;a<this.dataList.length;a++){var o=this.dataList[a];n.put(o.mode,4),n.put(o.getLength(),W.getLengthInBits(o.mode,e)),o.write(n)}if(n.getLengthInBits()<=r*8)break}this.typeNumber=e}this.makeImpl(!1,this.getBestMaskPattern())},makeImpl:function(e,t){this.moduleCount=this.typeNumber*4+17,this.modules=Array(this.moduleCount);for(var n=0;n<this.moduleCount;n++){this.modules[n]=Array(this.moduleCount);for(var r=0;r<this.moduleCount;r++)this.modules[n][r]=null}this.setupPositionProbePattern(0,0),this.setupPositionProbePattern(this.moduleCount-7,0),this.setupPositionProbePattern(0,this.moduleCount-7),this.setupPositionAdjustPattern(),this.setupTimingPattern(),this.setupTypeInfo(e,t),this.typeNumber>=7&&this.setupTypeNumber(e),this.dataCache===null&&(this.dataCache=J.createData(this.typeNumber,this.errorCorrectLevel,this.dataList)),this.mapData(this.dataCache,t)},setupPositionProbePattern:function(e,t){for(var n=-1;n<=7;n++)if(!(e+n<=-1||this.moduleCount<=e+n))for(var r=-1;r<=7;r++)t+r<=-1||this.moduleCount<=t+r||(0<=n&&n<=6&&(r===0||r===6)||0<=r&&r<=6&&(n===0||n===6)||2<=n&&n<=4&&2<=r&&r<=4?this.modules[e+n][t+r]=!0:this.modules[e+n][t+r]=!1)},getBestMaskPattern:function(){for(var e=0,t=0,n=0;n<8;n++){this.makeImpl(!0,n);var r=W.getLostPoint(this);(n===0||e>r)&&(e=r,t=n)}return t},createMovieClip:function(e,t,n){var r=e.createEmptyMovieClip(t,n),i=1;this.make();for(var a=0;a<this.modules.length;a++)for(var o=a*i,s=0;s<this.modules[a].length;s++){var c=s*i;this.modules[a][s]&&(r.beginFill(0,100),r.moveTo(c,o),r.lineTo(c+i,o),r.lineTo(c+i,o+i),r.lineTo(c,o+i),r.endFill())}return r},setupTimingPattern:function(){for(var e=8;e<this.moduleCount-8;e++)this.modules[e][6]===null&&(this.modules[e][6]=e%2==0);for(var t=8;t<this.moduleCount-8;t++)this.modules[6][t]===null&&(this.modules[6][t]=t%2==0)},setupPositionAdjustPattern:function(){for(var e=W.getPatternPosition(this.typeNumber),t=0;t<e.length;t++)for(var n=0;n<e.length;n++){var r=e[t],i=e[n];if(this.modules[r][i]===null)for(var a=-2;a<=2;a++)for(var o=-2;o<=2;o++)Math.abs(a)===2||Math.abs(o)===2||a===0&&o===0?this.modules[r+a][i+o]=!0:this.modules[r+a][i+o]=!1}},setupTypeNumber:function(e){for(var t=W.getBCHTypeNumber(this.typeNumber),n,r=0;r<18;r++)n=!e&&(t>>r&1)==1,this.modules[Math.floor(r/3)][r%3+this.moduleCount-8-3]=n;for(var i=0;i<18;i++)n=!e&&(t>>i&1)==1,this.modules[i%3+this.moduleCount-8-3][Math.floor(i/3)]=n},setupTypeInfo:function(e,t){for(var n=this.errorCorrectLevel<<3|t,r=W.getBCHTypeInfo(n),i,a=0;a<15;a++)i=!e&&(r>>a&1)==1,a<6?this.modules[a][8]=i:a<8?this.modules[a+1][8]=i:this.modules[this.moduleCount-15+a][8]=i;for(var o=0;o<15;o++)i=!e&&(r>>o&1)==1,o<8?this.modules[8][this.moduleCount-o-1]=i:o<9?this.modules[8][15-o-1+1]=i:this.modules[8][15-o-1]=i;this.modules[this.moduleCount-8][8]=!e},mapData:function(e,t){for(var n=-1,r=this.moduleCount-1,i=7,a=0,o=this.moduleCount-1;o>0;o-=2)for(o===6&&o--;;){for(var s=0;s<2;s++)if(this.modules[r][o-s]===null){var c=!1;a<e.length&&(c=(e[a]>>>i&1)==1),W.getMask(t,r,o-s)&&(c=!c),this.modules[r][o-s]=c,i--,i===-1&&(a++,i=7)}if(r+=n,r<0||this.moduleCount<=r){r-=n,n=-n;break}}}},J.PAD0=236,J.PAD1=17,J.createData=function(e,t,n){for(var r=K.getRSBlocks(e,t),i=new q,a=0;a<n.length;a++){var o=n[a];i.put(o.mode,4),i.put(o.getLength(),W.getLengthInBits(o.mode,e)),o.write(i)}for(var s=0,c=0;c<r.length;c++)s+=r[c].dataCount;if(i.getLengthInBits()>s*8)throw Error(`code length overflow. (`+i.getLengthInBits()+`>`+s*8+`)`);for(i.getLengthInBits()+4<=s*8&&i.put(0,4);i.getLengthInBits()%8!=0;)i.putBit(!1);for(;!(i.getLengthInBits()>=s*8||(i.put(J.PAD0,8),i.getLengthInBits()>=s*8));)i.put(J.PAD1,8);return J.createBytes(i,r)},J.createBytes=function(e,t){for(var n=0,r=0,i=0,a=Array(t.length),o=Array(t.length),s=0;s<t.length;s++){var c=t[s].dataCount,l=t[s].totalCount-c;r=Math.max(r,c),i=Math.max(i,l),a[s]=Array(c);for(var u=0;u<a[s].length;u++)a[s][u]=255&e.buffer[u+n];n+=c;var d=W.getErrorCorrectPolynomial(l),f=new H(a[s],d.getLength()-1).mod(d);o[s]=Array(d.getLength()-1);for(var p=0;p<o[s].length;p++){var m=p+f.getLength()-o[s].length;o[s][p]=m>=0?f.get(m):0}}for(var h=0,g=0;g<t.length;g++)h+=t[g].totalCount;for(var _=Array(h),v=0,y=0;y<r;y++)for(var b=0;b<t.length;b++)y<a[b].length&&(_[v++]=a[b][y]);for(var x=0;x<i;x++)for(var S=0;S<t.length;S++)x<o[S].length&&(_[v++]=o[S][x]);return _};var Y=[`전체`,`도슨트 투어`,`사운드 공연`,`작가와의 대화`],X=[[1,`수 — 일`,`11:00`,`빛을 따라 걷는 한 시간`,`1층 로비`,`60분`,`첫 방의 유리 고리부터 마지막 수평선까지 도슨트와 함께 걷습니다. 전시 시작 10분 전 로비의 파란 원에서 만나요.`],[1,`토 · 일`,`14:00`,`어린이와 함께 보는 빛`,`1층 로비`,`40분`,`손바닥에 비친 색을 따라가며 첫 세 방을 둘러봅니다. 마지막에는 작은 종이 프리즘을 접어 봅니다. 보호자와 함께 참여해 주세요.`],[2,`금요일`,`19:30`,`After Light · 소리의 잔상`,`HALL 05`,`35분`,`전시실 조명이 꺼지면 파동 기록실이 다섯 개의 방에서 채집한 소리를 연주합니다. 공연 중에는 입장이 어렵습니다.`],...w.map(e=>[3,e[4],`15:00`,e[0]+` · `+e[5],`1층 포럼`,`40분`,e[7]])],ee=[[`빛을 접는 손`,`한서린의 작업 노트`,`prism_sculpture`,`연마대의 물을 닦고 유리 아래 놓인 종이를 들여다봤다. 모서리마다 작은 밝은 점이 생겼다. 종이를 한 뼘만 내려도 점이 선으로 이어졌다.`],[`천과 천 사이`,`미즈노 레이의 작업 노트`,`light_hall`,`첫 번째 천에서 색을 모두 붙잡으면 그 뒤는 어둡다. 한 장씩 빼면서 빛이 끝까지 가 닿는 자리를 찾았다. 네 번째 천 앞에서 멈췄다.`],[`원의 무게`,`루프 노르의 작업 노트`,`mirror_water`,`물을 채우기 전에는 천장을 올려다보는 사람이 많았다. 물을 채운 다음 날부터 사람들은 고개를 숙인 채 방에 들어왔다.`]],te=`<section class="wrap paper" id="programs">${f(5)}
 <div class="summary"><p>전시 연계 프로그램</p><small>MAR — AUG　 /　 2027</small></div>
 <div class="filters">${Y.map((e,t)=>`<button aria-pressed="${!t}">${e}</button>`).join(``)}</div>
 <div class="events"></div>
 <div class="shop">
 <button class="cover" aria-label="도록 펼쳐 보기">${p(`exhibition_catalog`,`은빛 고리가 새겨진 검은 양장 전시 도록`)}</button>
 <div><small>MUSEUM SHOP　 /　 EDITION OF 500</small>
 <h3>빛의 궤적<br><em>Exhibition Catalogue</em></h3>
 <p>전시장을 짓기 전의 스케치부터 불을 켠 첫날의 사진까지. 여섯 팀의 작업 노트와 전시실별 설치 도면을 한 권에 담았습니다.</p>
 <dl><dt>사양</dt><dd>양장 · 192쪽 · 210 × 280 mm</dd><dt>언어</dt><dd>한국어 · English</dd><dt>판매처</dt><dd>1층 아트숍 · 38,000원</dd></dl>
 <button class="pill look">도록 미리보기 ${c}</button>
 </div></div>
</section>`;function ne(){let n=t(`.filters button`);function r(t){n.forEach((e,n)=>e.setAttribute(`aria-pressed`,String(t===n))),e(`.events`).innerHTML=X.filter(e=>!t||e[0]===t).map(([e,t,n,r,i,a,o])=>`
  <details><summary><time>${t}　${n}</time><small>${Y[+e]}</small><strong>${r}</strong><span>${i} · ${a}</span></summary>
  <div><p>${o}</p><p>해당일 전시 티켓으로 참여할 수 있습니다. 현장에서 선착순으로 입장합니다.</p></div></details>`).join(``)}r(0),n.forEach((e,t)=>e.onclick=()=>r(t));function i(e){let[n,r,a,o]=ee[e];m(`전시 도록　 /　 미리보기`,`<article class="spread">${p(a,n)}<small>PLATE　0${e+1}　 /　 ${r}</small><h3>${n}</h3><p>${o}</p>
   <div class="paging"><button aria-label="앞장">←</button>0${e+1}　/　03<button aria-label="뒷장">→</button></div></article>`,!0),t(`dialog .paging button`).forEach((t,n)=>t.onclick=()=>i((e+(n?1:2))%3))}e(`.cover`).onclick=e(`.look`).onclick=()=>i(0)}var Z=[[`성인`,18e3],[`청소년`,12e3],[`어린이`,8e3]],Q=e=>e.toLocaleString(`ko-KR`)+`원`,re=`<section id="tickets" class="wrap">${f(6)}
 <div class="visitGrid"><div><h3>관람 시간</h3><p>화 — 일　10:00 – 18:00<br>금요일　10:00 – 21:00<br>매주 월요일 휴관</p>
 <small>2027. 03. 12　—　08. 29</small></div>
 <div><h3>관람료</h3>${Z.map(([e,t])=>`<div class="cost"><span>${e}</span>${Q(t)}</div>`).join(``)}${u}</div>
 </div>
 <div class="access">
 <div><small>GETTING HERE　 /　 SEOUL</small><h3>오르빗 뮤지엄</h3><p>서울 성동구 성수동 · 1층 특별전시관</p>
 <p>성수역 3번 출구에서 직진한 뒤 두 번째 골목에서 오른쪽으로 돌아오세요. 광장 너머 둥근 창이 있는 건물이 전시관입니다.</p>
 <small>가상 전시관 약도　 /　 도보 약 8분</small></div>
 <svg viewBox="0 0 600 370" role="img" aria-label="성수역 3번 출구에서 오른쪽 두 번째 골목을 지나 광장 맞은편 오르빗 뮤지엄으로 이어지는 약도">
 <path d="M0 85H600M0 172H600M0 289H600M118 0V370M227 0V370M334 0V370M512 0V370M436 0V172M0 225H227M334 346L600 223" stroke="#343843" stroke-width="12" fill="none"/>
 <path d="M118 85H334V248H410" stroke="#9ccaff" stroke-dasharray="6 6" stroke-width="3" fill="none"/>
 <circle cx="118" cy="85" r="10" fill="#74e8b2"/><circle cx="428" cy="248" r="31" fill="#1d46e8"/><image href="./orbit.svg" x="408" y="228" width="40" height="40"/>
 <g fill="white" font-size="17"><text x="58" y="59">성수역 3번 출구</text><text x="352" y="312">ORBIT MUSEUM</text><text x="262" y="223">광장</text></g></svg>
 </div>
 <div class="info">
 <a class="stillWater" href="#exhibit" data-room="3">${p(`mirror_water`,T[3][6])}
 <span><small>HALL 04　 /　 LOUP NORD</small><em>Still Water ${c}</em></span></a>
 <div><h3>관람 전 안내</h3>${[[`관람 시간과 휴관일`,`화요일부터 일요일까지 오전 10시에 문을 엽니다. 오후 6시 폐관이며 마지막 입장은 오후 5시입니다. 금요일에는 오후 9시까지 관람할 수 있고 마지막 입장은 오후 7시입니다. 매주 월요일은 쉽니다.`],[`어린이 동반 관람`,`어린이 요금은 만 4~12세, 청소년 요금은 만 13~18세에 적용합니다. 만 4세 미만은 보호자와 함께 무료로 입장합니다.`],[`빛과 소리에 민감한 관람객`,`2실에는 안개와 레이저가, 3실에는 밝기가 변하는 영상과 큰 소리가 있습니다. 두 방을 건너뛰려면 입구에서 안내 직원에게 말씀해 주세요.`],[`이동과 휴식`,`전시실은 모두 1층에 있습니다. 4실에는 벤치가 있고 로비에는 휠체어 대여소와 물품 보관함이 있습니다.`],[`촬영 안내`,`개인 소장용 사진은 플래시를 끄고 촬영해 주세요. 삼각대와 셀카봉은 로비에 보관해 주세요. 금요일 공연 중에는 촬영할 수 없습니다.`]].map(([e,t])=>`<details><summary>${e}</summary><p>${t}</p></details>`).join(``)}</div></div>
</section>
<footer><svg class="echo" aria-hidden="true" viewBox="0 0 1400 620" preserveAspectRatio="none">
 <defs><linearGradient id="edge"><stop stop-color="#725cff"/><stop offset=".35" stop-color="#87eaff"/><stop offset=".55" stop-color="#fcf7e7"/><stop offset=".72" stop-color="#ff9380"/><stop offset="1" stop-color="#764cff"/></linearGradient></defs>
 ${Array.from({length:36},(e,t)=>`<ellipse cx="700" cy="310" rx="${900-t*6}" ry="${152+t*2.3}" transform="rotate(${t*.52-20} 700 310)" opacity="${.13+.1*Math.cos(t*.39)}"/>`).join(``)}
 </svg><div class="footTop">${l}<a href="#hero">맨 위로 ↑</a></div>
 <div class="wordmark">TRACE <em>of</em> LIGHT</div>
 <div class="footTop"><span>빛의 궤적　 2027</span><nav>${d()}</nav></div>
 <p>가상 전시 프로젝트입니다. 참여 작가, 일정, 요금, 장소는 예시이며 실제 예매나 결제는 이루어지지 않습니다.</p>
</footer>`;function ie(){let r=3,i=12,a=`10:00`,o=[1,0,0],s=()=>new Date(2027,r-1,i),l=()=>`2027.${n(r)}.${n(i)}`,u=()=>o.reduce((e,t,n)=>e+t*Z[n][1],0),d=()=>o.reduce((e,t)=>e+t,0),f=()=>o.map((e,t)=>e?Z[t][0]+` `+e+`명`:``).filter(Boolean).join(` · `);function p(e,t){return!(e===3&&t<12||e===8&&t>29||new Date(2027,e-1,t).getDay()===1)}function h(){let n=[`10:00`,`11:00`,`12:00`,`13:00`,`14:00`,`15:00`,`16:00`,`17:00`];s().getDay()===5&&n.push(`18:00`,`19:00`),n.includes(a)||(a=n[0]),e(`.slots`).innerHTML=n.map(e=>`<button aria-pressed="${e===a}">${e}</button>`).join(``),t(`.slots button`).forEach(e=>e.onclick=()=>{a=e.textContent,t(`.slots button`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),_()})}function g(){let a=new Date(2027,r-1,1).getDay(),o=new Date(2027,r,0).getDate();e(`.month`).textContent=`2027. `+n(r),e(`.days`).innerHTML=[...`일월화수목금토`].map(e=>`<span>`+e+`</span>`).join(``)+`<span></span>`.repeat(a)+Array.from({length:o},(e,t)=>`<button ${p(r,t+1)?``:`disabled`} aria-pressed="${t+1===i}" aria-label="${r}월 ${t+1}일">${t+1}</button>`).join(``),t(`.days button`).forEach((e,n)=>e.onclick=()=>{i=n+1,t(`.days button`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),h(),_()}),t(`.months button`).forEach((e,t)=>{e.disabled=t?r===8:r===3,e.onclick=()=>{for(r+=t?1:-1,i=1;!p(r,i);)i++;g()}}),h(),_()}function _(){e(`.pay`).textContent=l()+`　`+a+`　 /　 `+d()+`명　 `+Q(u()),e(`.make`).disabled=!d(),t(`.quantity`).forEach((n,r)=>{e(`span`,n).textContent=String(o[r]),t(`button`,n).forEach((e,t)=>{e.disabled=t?d()>=6:o[r]===0,e.onclick=()=>{o[r]+=t?1:-1,_()}})})}function v(){m(`전시 예매　 /　 Tickets`,`<small>예매 체험용 · 실제 결제 및 입장 불가</small>
  <div class="months"><button aria-label="이전 달">←</button><strong class="month"></strong><button aria-label="다음 달">→</button></div>
  <div class="days"></div>
  <h4>입장 시간</h4><div class="slots"></div>
  <h4>관람 인원　 <small>최대 6명</small></h4>
  ${Z.map(([e,t])=>`<div class="cost">${e}　${Q(t)}<div class="quantity"><button aria-label="${e} 줄이기">−</button><span></span><button aria-label="${e} 늘리기">+</button></div></div>`).join(``)}
  <div class="pay" aria-live="polite"></div><button class="pill make">QR 티켓 미리보기 ${c}</button>`),g(),e(`.make`).onclick=y}function y(){if(!d())return;let t=new J(0,1);t.addData(`DEMO ONLY / ORBIT `+l()+` `+a+` / A-Y-C `+o.join(`-`)+` / KRW `+u()),t.make();let n=t.getModuleCount(),r=``;for(let e=0;e<n;e++)for(let i=0;i<n;i++)t.isDark(e,i)&&(r+=`M`+(i+4)+` `+(e+4)+`h1v1h-1z`);m(`QR 티켓 미리보기`,`<div class="stub"><small>ORBIT MUSEUM　 /　 SAMPLE</small><h2>Trace <em>of</em> Light</h2><p>빛의 궤적 2027</p><h3>${l()}　${a}</h3><p>${f()}<br>${Q(u())}</p>
  <svg role="img" aria-label="체험용 입장권 QR" viewBox="0 0 ${n+8} ${n+8}" shape-rendering="crispEdges"><path d="${r}"/></svg>
  <p>체험용 티켓입니다.<br>결제되지 않았으며 실제 입장에 쓸 수 없습니다.</p></div>
  <button class="pill edit">날짜와 인원 변경</button>`),e(`.edit`).onclick=v}document.addEventListener(`click`,e=>{e.target.closest(`.book`)&&v()})}var ae=`#version 300 es\r
precision highp float;\r
out vec4 outColor;\r
uniform vec2 size;\r
uniform vec4 state; // time, scroll, wavelength, drag\r
uniform vec2 pointer;\r
uniform float selected;\r
uniform sampler2D lettering;\r
#define t state.x\r
#define progress state.y\r
#define wave state.z\r
#define PI 3.14159265\r
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}\r
float sat(float x){return clamp(x,0.,1.);}\r
float sq(float a){return a*a;}\r
float line(float d,float width){return 1./(1.+sq(d/width));}\r
vec3 spectrum(float x){return .54+.46*cos(6.28318*(x+vec3(.16,.5,.79)));}\r
float hash(vec2 uv){vec3 p=fract(uv.xyx*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}\r
float split,field,portal,closeup;\r
mat3 basis[3];\r
float ring(vec3 p,int i){\r
 p=basis[i]*p;\r
 float r=length(p.xy);\r
 vec2 d=vec2(r-.82,p.z);\r
 if(field>0.){\r
   float a=atan(p.y,p.x);\r
   d+=field*vec2(-.185*sin(5.*a+t*.45+float(i)*2.),.22*sin(3.*a+t*.6));\r
 }\r
 float band=float(i)-1.;\r
 d.y-=band*mix(.13,.33,split);\r
 d.x+=abs(band)*.012;\r
 float b=.038;\r
 vec2 w=abs(d)-vec2(.145,.019);\r
 float torus=length(max(w,0.))+min(max(w.x,w.y),0.)-b;\r
 if(portal<.001)return torus;\r
 vec3 boxP=p-vec3(band*.78,0.,band*.26);\r
 boxP.xz=turn(.55+band*.5)*boxP.xz;\r
 // Polish a twisted, eight-sided blank with oblique cuts at both ends.\r
 boxP.xz=turn(.37*boxP.y)*boxP.xz;\r
 vec2 facet=abs(boxP.xz);\r
 float side=max(max(facet.x-.19,facet.y-.22),dot(facet,vec2(.7071))-.246);\r
 float tip=abs(boxP.y+.27*boxP.x)-.99;\r
 float prism=max(max(side,tip),.74*(side+tip+.11))-.019;\r
 return mix(torus,prism,portal);\r
}\r
vec2 map(vec3 p){\r
 float a=ring(p,0),b=ring(p,1),c=ring(p,2);\r
 return a<b&&a<c?vec2(a,0.):b<c?vec2(b,1.):vec2(c,2.);\r
}\r
vec3 studio(vec3 d, vec3 p){\r
 float y=d.y+.26*d.x+.19*sin(4.*d.z+p.x*2.)+.08*p.y;\r
 vec3 base=vec3(.013,.021,.052);\r
 base+=vec3(.08,.21,.64)*line(y+.26,.085);\r
 base+=vec3(1.35,1.44,1.7)*(line(y-.48,.082)+line(y+.63,.018)+line(y+.16,.008));\r
 base+=vec3(.72,.86,1.)*(line(d.x-.57,.025)+.38*line(d.x+.85,.15));\r
 base+=vec3(1.,.86,.75)*line(d.z+.64,.036);\r
 base+=vec3(.2,.42,1.)*line(y-.1,.056);\r
 base+=vec3(.87,.34,.12)*line(y+.37,.023)+vec3(.09,.68,.76)*line(d.z-.55,.026);\r
 return base;\r
}\r
vec3 glass(vec3 p,vec3 rd,int i){\r
 vec2 e=vec2(.00055,0.);\r
 vec3 n=normalize(vec3(ring(p+e.xyy,i)-ring(p-e.xyy,i),ring(p+e.yxy,i)-ring(p-e.yxy,i),ring(p+e.yyx,i)-ring(p-e.yyx,i)));\r
 vec3 local=basis[i]*p;\r
 float az=atan(local.y,local.x);\r
 float rad=length(local.xy);\r
 float bands=rad*340.+local.z*58.+.45*sin(az*17.);\r
 float grooved=1.-smoothstep(.02,.14,abs(rad-.82));\r
 n=normalize(n+(.038*p*sin(bands)*grooved+.016*sin(az*80.)*vec3(1.,.4,0.))*(1.-portal*.88));\r
 float v=abs(dot(rd,n)),f=.045+.955*pow(1.-min(v,1.),4.);\r
 vec3 refl=reflect(rd,n);\r
 vec3 internal=refract(rd,n,.655);\r
 // Follow a ray inside the selected pane until the next air boundary.\r
 float travel=.004;\r
 for(int k=0;k<12;k++){float h=-ring(p+internal*travel,i);if(h<.0003)break;travel+=h*.86;}\r
 vec3 q=p+internal*travel;\r
 vec3 m=-normalize(vec3(ring(q+e.xyy,i)-ring(q-e.xyy,i),ring(q+e.yxy,i)-ring(q-e.yxy,i),ring(q+e.yyx,i)-ring(q-e.yyx,i)));\r
 vec3 transmitted=vec3(0.);\r
 for(int k=0;k<3;k++){\r
   float ior=1.48+float(k)*.038+.012*wave;\r
   vec3 ir=refract(rd,n,1./ior);\r
   vec3 exitRay=refract(ir,m,ior);\r
   if(dot(exitRay,exitRay)<.01)exitRay=reflect(ir,m);\r
   transmitted[k]=studio(exitRay,q)[k];\r
 }\r
 float fringe=.5+.5*cos(bands);\r
 float edge=pow(1.-min(v,1.),2.);\r
 vec3 c=studio(refl,p)*(.39+.61*f)+transmitted*(.58-.35*f);\r
 c+=vec3(.64,.81,1.)*edge*.66;\r
 float u=sin(az*2.+1.)*.37+rad*.87+local.z*1.9+wave*.42+v*.34;\r
 c+=pow(spectrum(u),vec3(2.))*(.038+1.1*line(sin(az*3.+rad*2.+wave*2.),.34))*(.16+fringe*.35+.35*edge);\r
 c+=vec3(.75,.87,1.)*(.027*fringe+pow(fringe,24.)*.26)*grooved;\r
 c+=vec3(.72,.83,1.)*pow(max(0.,dot(refl,normalize(vec3(-.55,.68,.38)))),65.)*4.;\r
 float filaments=pow(.5+.5*sin(az*192.),24.)*.104;\r
 c+=vec3(.84,.91,1.)*(filaments+2.4*line(rad-.66,.0025)+1.8*line(rad-.959,.002));\r
 c+=pow(spectrum(u*.8),vec3(3.))*line(sin(az*3.+rad*1.7+wave*2.),.19)*.32;\r
 c+=portal*(.13+.42*line(local.y-.55,.18))*spectrum(local.y*.48+local.x*.6+wave*.54);\r
 return pow(c,vec3(1.56))*.79;\r
}\r
vec3 flare(vec2 p){\r
 float d=length(p);\r
 return vec3(.56,.8,1.)*(1.8*line(d,.024)+.36*line(d,.12)+line(p.y,.002)*line(p.x,.25)+line(p.x,.001)*line(p.y,.08));\r
}\r
void main(){\r
 vec2 uv=gl_FragCoord.xy/size;\r
 float asp=size.x/size.y;\r
 bool narrow=asp<.99;\r
 float s=progress;\r
 split=smoothstep(.025,.29,s);\r
 field=smoothstep(.17,.32,s)*(1.-smoothstep(.365,.492,s));\r
 portal=smoothstep(.38,.493,s)*(1.-smoothstep(.71,.87,s));\r
 float end=smoothstep(.725,.945,s);\r
 closeup=sin(PI*smoothstep(.075,.296,s))+.59*sin(PI*smoothstep(.64,.865,s));\r
 vec2 center=narrow?vec2(.525-.05*portal,.68):vec2(mix(.686-.037*portal,.5,end),.484);\r
 center.x=mix(center.x,.5,closeup);\r
 float scale=narrow?min(.204,asp*(.47-.097*split-.02*end)):min(.387,asp*.267);\r
 if(!narrow)scale*=1.-.105*split+.105*end;\r
 vec2 xy=(uv-center)*vec2(asp,1.)/scale;\r
 xy-=pointer*.027;\r
 vec2 z=xy;\r
 vec3 tint=spectrum(wave*.81+.07);\r
 vec3 cold=vec3(.12,.33,1.);\r
 vec3 blue=mix(cold,tint,.2);\r
 float glow=exp(-dot(z,z)*.85);\r
 vec3 c=vec3(.009,.014,.028)+blue*.075*glow;\r
 c+=cold*.115*line(z.y+.12-z.x*.24,.55)*exp(-abs(z.x)*.8);\r
 float curve=length(z*vec2(1.,1.22));\r
 c+=blue*(.086+.028*sin(curve*52.+t*.28+s*PI))*glow*split;\r
 c+=vec3(.19,.27,.74)*line(curve-1.,.28)*(.24+.15*field);\r
 // Fan of light emerging from the prism, with a bright caustic fold.\r
 if(portal>0.){\r
   vec2 v=turn(.48)*z;\r
   float ray=(v.y-.07*sin(v.x*3.+t*.2))/(.35+abs(v.x));\r
   vec3 hue=spectrum(ray*.64+.14+wave*.3);\r
   c+=portal*hue*(.28*line(ray,.26)+.58*line(ray,.008)+.16*line(ray+.06,.015))\r
      *(.72+.28*sin(112.*ray)) * exp(-abs(v.x)*.53);\r
 }\r
 float typeMix=max(1.-smoothstep(.009,.039,abs(s-.205)),1.-smoothstep(.009,.039,abs(s-.428)));\r
 typeMix=max(typeMix,1.-smoothstep(.009,.039,abs(s-.765)));\r
 vec2 page=vec2((uv.x-.5)/.96,.5-uv.y)*vec2(1.,4./asp)+.5;\r
 page.y=page.y*.5+((s>.3&&s<.6)?0.:.5);\r
 if(typeMix>0. && abs(uv.y-.5)<asp*.125) c+=vec3(.72,.82,1.)*typeMix*texture(lettering,page).a;\r
 c*=1.-.22*exp(-length(z-pointer)*2.);\r
 for(int i=0;i<3;i++){\r
   float j=float(i)-1.;\r
   float a=mix(.61+.05*sin(t*.26),.1,portal)+split*j*.52+.56*s+pointer.x*.055;\r
   float b=mix(.825+.08*cos(t*.23),.3,portal)+split*(i==0?.524:i==1?1.309:-.785)+pointer.y*.07;\r
   if(i==1)b+=state.w;\r
   if(selected==float(i)){b*=.1;a*=.35;}\r
   b=mix(b,.3+j*.3,end);\r
   mat2 A=turn(a),B=turn(b);\r
   basis[i]=mat3(B[0].x,0.,B[0].y,0.,1.,0.,B[1].x,0.,B[1].y)*mat3(A[0],0.,A[1],0.,0.,0.,1.);\r
 }\r
 float dawn=smoothstep(.805,.935,s);\r
 xy.y*=1.+dawn*(narrow?.35:1.85);\r
 float zoom=(1.+.86*closeup+.032*sin(t*.31)*split)*(1.-.2*split+.42*end);\r
 vec3 ro=vec3(0.,0.,4.);\r
 vec3 rd=normalize(vec3(xy/zoom,-4.));\r
 float angle=end*1.55+.08*sin(t*.27)*split;\r
 ro.yz=turn(angle)*ro.yz;rd.yz=turn(angle)*rd.yz;\r
 float path=2.18;\r
 float dist=10.;\r
 int id=-1;\r
 for(int j=0;j<78;j++){\r
   vec2 hit=map(ro+path*rd);\r
   dist=min(dist,hit.x);\r
   if(hit.x<.0011){id=int(hit.y);break;}\r
   path+=hit.x*mix(.91,.48,field);\r
   if(path>5.9)break;\r
 }\r
 vec2 beam=turn(-.245)*z;\r
 float h=beam.y+.08;\r
 float start=smoothstep(-1.55,-.36,beam.x);\r
 float fan=sat(beam.x+.46);\r
 float disperse=h/(.0001+.25*fan);\r
 vec3 beams=(blue*.55+vec3(.2,.25,.3))*(line(h,.002)+.22*line(h,.024)+.06*line(h,.16));\r
 beams+=pow(spectrum(disperse*.43+wave*.2+.4),vec3(1.7))*(line(disperse,.68)*(.38+.115*sin(82.*disperse+t*.35))+.44*line(disperse+.4,.025))*fan;\r
 c+=beams*start*(1.-split);\r
 if(id>=0){\r
   vec3 p=ro+path*rd;\r
   c=glass(p,rd,id);\r
   vec2 bent=page+vec2(.048*p.z,.026*sin(p.x*7.));\r
   if(typeMix>0. && abs(uv.y-.5)<asp*.11)c+=vec3(.25,.36,.48)*typeMix*texture(lettering,bent).a;\r
 }\r
 else c+=blue*(.148*line(dist,.04)+.26*line(dist,.005));\r
 c+=(flare(beam+vec2(.59,.08))+1.27*flare(beam-vec2(.795,-.08)))*(1.-split);\r
 // interference envelopes and refracted horizon\r
 if(split>.0){\r
   float horizon=z.y+.05;\r
   for(int k=0;k<9;k++){\r
     float f=float(k)/8.;\r
     float dy=horizon-mix(.55,.043,end)*sin(z.x*3.1+t*.45+f*2.)-.07*cos(z.x*4.+t*.42+f*2.5)-.095*f;\r
     c+=mix(blue,spectrum(f*.4+wave*.5),.55)*(.19*line(dy,.006)+.035*line(dy,.065))*(field+end);\r
   }\r
   c+=end*(flare(vec2(z.x*.25,horizon))+vec3(.3,.58,1.)*line(horizon,.003));\r
 }\r
 if(dawn>.001){\r
   float horizon=z.y+.05;\r
   float depth=max(.001,-horizon);\r
   float ray=sin(9.*z.x/(.55+depth)+1.9*sin(t*.42+z.x*3.));\r
   float stria=sin(12./(.14+depth)+ray+t*.42);\r
   float foot=1.-smoothstep(-.012,.005,horizon);\r
   float ripple=sin(48./(.16+depth)+2.*ray+t*.38)+.58*sin(27.*z.x+91.*depth+stria);\r
   float pool=abs(z.x+.15*ripple+.06*ray);\r
   vec3 stone=mix(vec3(.43,.59,.98),vec3(.02,.045,.13),sqrt(sat(depth*1.17)));\r
   stone+=vec3(1.,.52,.23)*line(pool,.31)*line(depth,.4);\r
   stone+=vec3(.16,.2,.36)*ray*line(depth,.3)+.035*stria;\r
   stone+=vec3(1.,.85,.63)*line(ripple,.17)*line(pool,.6)*line(depth,.28);\r
   if(id<0)c+=dawn*(stone*foot+vec3(.11,.22,.41)*line(horizon,.33));\r
   c+=dawn*vec3(1.,.65,.39)*line(horizon,.032)*1.4;\r
   c*=1.-.6*dawn*smoothstep(.36,1.3,depth);\r
 }\r
 c=1.-exp(-c*1.23);\r
 c+=.016*(hash(gl_FragCoord.xy)-.5);\r
 outColor=vec4(c,1.);\r
}\r
`;function oe(e){let t=e.getContext(`webgl2`,{antialias:!1,alpha:!1}),n=t.createProgram();function r(e,r){let i=t.createShader(e);if(t.shaderSource(i,r),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(i));t.attachShader(n,i)}if(r(t.VERTEX_SHADER,`#version 300 es
void main(){
 vec2 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(uv*2.-1.,0.,1.);
}`),r(t.FRAGMENT_SHADER,ae.trim()),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw Error(t.getProgramInfoLog(n));t.useProgram(n);let i=e=>t.getUniformLocation(n,e),a=t.getExtension(`WEBGL_debug_renderer_info`),o=a&&/swiftshader|llvmpipe|software|basic render/i.test(t.getParameter(a.UNMASKED_RENDERER_WEBGL)),[s,c,l,u]=[`size`,`state`,`pointer`,`selected`].map(i);return t.bindTexture(t.TEXTURE_2D,t.createTexture()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,null),{software:o,projectType(){let e=document.createElement(`canvas`);e.width=2048,e.height=1024;let n=e.getContext(`2d`);n.fillStyle=`white`,n.font=`620px Cormorant`,n.textAlign=`center`;for(let[e,t]of[`TRACE`,`LIGHT`].entries()){let r=n.measureText(t);n.fillText(t,1024,e*512+256+(r.actualBoundingBoxAscent-r.actualBoundingBoxDescent)/2,1980)}t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e)},draw(n,r,i,a,d,f,p,m){let h=e.clientWidth,g=e.clientHeight,_=Math.min(devicePixelRatio*1.2,Math.sqrt((m?o?156e3:106e4:2304e3)/(h*g))),v=Math.round(h*_),y=Math.round(g*_);(e.width!==v||e.height!==y)&&(e.width=v,e.height=y,t.viewport(0,0,v,y)),t.uniform2f(s,v,y),t.uniform4f(c,n,r,i,a),t.uniform2f(l,d,f),t.uniform1f(u,p),t.drawArrays(t.TRIANGLES,0,3)}}}var se=[`Refraction`,`Interference`,`Reflection`,`Horizon`],$=[0,.328,.612,.99],ce=[`굴절`,`간섭`,`반사`,`수평선`],le=`<div id="hero"><div class="stage">
 <div class="fallback"></div><canvas class="lens" tabindex="0" aria-label="세 겹의 유리 고리. 좌우 화살표로 가운데 고리의 축을 기울이세요."></canvas>
 <canvas class="dust" aria-hidden="true"></canvas>
 <section class="act opening">
 <div class="over"><i class="spark"></i>Special Exhibition</div>
 <h1 lang="en"><span>TRACE</span><span><em>of</em> LIGHT</span></h1>
 <div class="k-title">빛의 궤적 <b>2027</b></div>
 <div class="date">2027. 03. 12 <i></i> 08. 29</div>
 </section>
 <section class="act phenomenon"><small>02　 /　 파동의 간섭</small><h2>Inter<em>ference</em></h2>
 <p>고리를 드래그해 빛이 겹치는 각도를 바꿔 보세요.</p>
 <div class="rings">${[`외곽`,`중앙`,`안쪽`].map((e,t)=>`<button data-ring="${t}">0${t+1}　${e} ${c}</button>`).join(``)}</div></section>
 <section class="act mirror"><small>03　 /　 반사의 회랑</small><h2>Reflec<em>tion</em></h2>
 <p>번호를 눌러 전시실을 둘러보세요.</p><div class="route">${[1,2,3,4,5].map(e=>`<a href="#exhibit" data-room="${e-1}" aria-label="전시실 0${e}">0${e}</a>`).join(``)}</div></section>
 <section class="act horizon"><small>04　 /　 영원의 수평선</small><h2>The <em>Horizon</em></h2><div><a href="#curatorial">전시 소개 ↓</a>${u}</div></section>
 <div class="instruments"><div class="chapters"><button class="back" aria-label="이전 장">‹</button><button class="next" aria-label="다음 장">›</button><span class="chapter">01　/　04</span><b>Refraction</b></div>
 <button class="descend" aria-label="다음 장으로 스크롤">SCROLL <svg viewBox="0 0 12 30" width="12" height="30" fill="none" stroke="currentColor"><path d="M6 0v29m-5-6 5 6 5-6"/></svg></button>
 <label class="spectrum"><span>Wavelength</span><output>489 nm</output><input type="range" aria-label="빛의 파장" min="380" max="700" value="489"></label></div>
 </div></div>`;function ue(){let n=e(`.stage`),a=e(`#hero`),o=e(`.lens`),s=e(`.dust`),c=s.getContext(`2d`),l=e(`.spectrum input`),u=t(`.act`),d;function f(){try{d=oe(o),document.fonts.load(`200px Cormorant`).then(()=>{d?.projectType(),E=!0}),o.hidden=!1}catch{h()}}let p=e(`.phenomenon p`).textContent;function h(){o.hidden=!0,d=void 0,g(),e(`.phenomenon p`).textContent=`번호를 눌러 고리마다 빛이 어떻게 달라지는지 살펴보세요.`}function g(){let t=n.clientWidth<.99*n.clientHeight?`portrait-`:``;e(`.fallback`).style.backgroundImage=`url("./assets/plate-${t}${n.dataset.act||0}.webp")`}f(),o.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),h()}),o.addEventListener(`webglcontextrestored`,()=>{f(),d&&(e(`.phenomenon p`).textContent=p),E=!0});let _=0,v=-1,y=.340625,b=0,x=-1,S=0,C=0,w=!1,T=0,E=!0,D=0,O=-1e4,k=!1,A=0,j=0,M=1,N=e=>scrollTo({top:e>3?a.offsetHeight:$[e<0?3:e]*(a.offsetHeight-n.offsetHeight),behavior:r.matches?`instant`:`smooth`});e(`.back`).onclick=()=>N(v-1),e(`.next`).onclick=()=>N((v+1)%4),e(`.descend`).onclick=()=>N(v+1),t(`[data-ring]`).forEach((n,r)=>n.onclick=()=>{x=x===r?-1:r,E=!0,t(`[data-ring]`).forEach((e,t)=>e.setAttribute(`aria-pressed`,String(x===t))),x!==-1&&m(`LENS　 /　 0`+(r+1),`<h3>${[`외곽 고리`,`중앙 고리`,`안쪽 고리`][r]}</h3><p>${[`바깥쪽 유리의 모서리를 따라가는 흰 선을 눈으로 좇아 보세요. 정면에서 보면 하나였던 선이 비스듬히 돌아서면 두 가닥으로 갈라집니다.`,`이 고리의 축은 손끝을 따라 기울어집니다. 해설을 닫고 좌우로 드래그하면 뒤쪽 고리와 겹치는 자리에서 색이 짙어집니다.`,`다른 두 고리와 반대 방향으로 기울인 유리입니다. 고리 너머를 통과한 빛은 파장에 따라 조금씩 다른 길로 나갑니다.`][r]}</p><button class="pill release">고리 정렬 풀기</button>`),x!==-1&&(e(`.release`).onclick=()=>{x=-1,E=!0,n.setAttribute(`aria-pressed`,`false`),e(`dialog`).close()})});function P(t){y=(t-380)/320,l.value=``+t,e(`.spectrum output`).textContent=t+` nm`,E=!0}l.oninput=()=>P(+l.value),o.onkeydown=e=>{(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(e.preventDefault(),b+=e.key===`ArrowLeft`?-.12:.12,E=!0)},o.onpointerdown=e=>{o.setPointerCapture(e.pointerId),T=e.clientX,w=!0,x=-1,t(`[data-ring]`).forEach(e=>e.setAttribute(`aria-pressed`,`false`))},o.onlostpointercapture=()=>w=!1,o.onpointermove=e=>{w&&(b+=(e.clientX-T)/A*4,T=e.clientX),S=e.clientX/A*2-1,C=1-e.clientY/j*2,P(Math.round(380+i(e.clientX/A)*320))},e(`.fallback`).onpointermove=o.onpointermove;let F=Array.from({length:340},()=>[Math.random(),Math.random(),Math.random()]);function I(e){c.clearRect(0,0,A,j),c.fillStyle=`#c4e4ff`,F.forEach(([t,n,r])=>{c.globalAlpha=(.34+.29*Math.sin(e*.7+500*t))*r,c.beginPath(),c.arc((t*A+S*r*19+A*(1+r*_*.26))%A,(n*j-r*_*j*1.5+2*j+C*r*18+e*r*1.5)%j,.25+r*.84,0,7),c.fill()}),c.save();let t=Math.sin(_*Math.PI*2.4)*A*.55;c.translate(.64*A+S*14+t,j*(.55-_*.14)-C*16),c.rotate(-.38+_*1.5);let n=A*.85,r=c.createLinearGradient(-n,0,n,0);[`#2095ff00`,`#528bff`,`#d7ebff`,`#7edaff`,`#7b99ff00`].forEach((e,t)=>r.addColorStop(t/4,e)),c.strokeStyle=r;for(let t=0;t<4;t++)c.globalAlpha=(t===0?.31:.087)*(.8+.2*Math.sin(e*.45)),c.lineWidth=(t?.55:.85)*M,c.beginPath(),c.ellipse(0,0,n,j*(.172+.012*t),0,0,Math.PI*2),c.stroke(),t||(c.lineWidth=26,M=c.isPointInStroke((S+1)*A/2,(1-C)*j/2)?2:1);c.restore()}let L=0,R=0,z=0,B=!0;function V(){let t=i(scrollY/(a.offsetHeight-n.offsetHeight));e(`header`).classList.toggle(`solid`,scrollY>30),(R!==t||B)&&(R=t,(B||r.matches||d?.software||Math.abs(L-t)>.12||t===1)&&(L=R,B=!1,H(t)))}function H(a){_=a,E=!0;let o=[0,.205,.428,.765,1],s=a<o[1]?0:a<o[2]?1:a<o[3]?2:3;v!==s&&(v=s,e(`.chapter`).textContent=`0`+(s+1)+`　/　04`,e(`.chapters b`).textContent=se[s],e(`.descend`).setAttribute(`aria-label`,ce[s]+` 다음으로`),n.dataset.act=String(s),d||g(),s!==1&&(x=-1,t(`[data-ring]`).forEach(e=>e.setAttribute(`aria-pressed`,`false`)))),u.forEach((e,t)=>{let n=d?.024:0,c=Math.min(t?i((a-o[t]-n)/.033):1,t<3?i((o[t+1]-a-n)/.041):1),l=s!==t||!!d&&c<.1;l!==e.inert&&(e.inert=l),e.style.opacity=String(d?c:1),e.style.transform=r.matches?`none`:`translateY(${($[t]-a)*14}svh)`}),e(`.opening`).style.setProperty(`--split`,r.matches?`0`:String(Math.min(a,.21)))}function U(){A=n.clientWidth,j=n.clientHeight,s.width=A,s.height=j,d||g(),E=!0,V()}addEventListener(`resize`,U),addEventListener(`scroll`,V,{passive:!0}),U();let W=0;function G(t){if(requestAnimationFrame(G),scrollY>=a.offsetHeight||document.hidden)return;L!==R&&(L+=(R-L)*(1-Math.exp(-Math.min(64,t-z)/68)),Math.abs(L-R)<6e-5&&(L=R),H(L)),z=t;let n=r.matches?0:t*64e-5;if((E||!r.matches&&t-W>32)&&(I(n),W=t),!d){E&&(e(`.fallback`).style.filter=`hue-rotate(`+(y-.34)*120+`deg)`),E=!1;return}E&&(D=t,k=!1);let i=t-D<185&&O>=0&&!r.matches;if(E||!i&&!k||!d.software&&!r.matches&&t-O>31){if(d.software&&i&&t-O<72)return;d.draw(d.software?0:n,_,y,b,S,C,x,i),k=!i,E=!1,O=t}}requestAnimationFrame(G)}e(`#app`).innerHTML=`
<a class="skip" href="#curatorial">전시 소개로 건너뛰기</a>
<header>${l}<nav>${d()}</nav>
<div class="actions"><button class="sound" aria-label="전시 음악" aria-pressed="false"><i>${[5,12,18,9,15,7,4].map(e=>`<b style="height:`+e+`px"></b>`).join(``)}</i><span>Sound off</span></button>${u}<button class="menu" aria-label="메뉴 열기"></button></div></header>
<main>${le}${O}${j}${I}${te}${re}</main><dialog aria-labelledby="dtitle"></dialog>`,C(),ue(),k(),P(),L(),ne(),ie();