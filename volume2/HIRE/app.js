'use strict';
const $=s=>document.querySelector(s),root=$('#app'),dlg=$('#panel'),tip=$('#tip');
const icons={
 arr:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',up:'M6 18 18 6M6 6h12v12',next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',x:'M5 5l14 14M19 5 5 19',check:'M4 12l5 5L20 6',
 cal:'M6 5h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3ZM3 10h18M8 3v4m8-4v4',
 reset:'M4 11a8 8 0 1 1 2 7M4 4v7h7',search:'M18.5 10.5a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM16.5 16.5 22 22',
 time:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',clock:'M4 8h16M8 3V7M16 3v4M4 6h16v15H4zM8 12h2M14 12h2M8 16h2',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',ticket:'M3 6h18v4a2 2 0 1 0 0 4v4H3v-4a2 2 0 0 0 0-4ZM9 6v3m0 2v2m0 2v3',
 card:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM2 10h20M6 15h5',down:'m5 9 7 7 7-7',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 star:'m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',file:'M6 3h8l5 5v13H5V3zM14 3v6h5M9 13h6M9 17h6',
 list:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
 print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
 heart:'M20 5c-3-3-6-2-8 1-2-3-5-4-8-1-4 4-1 9 8 16 9-7 12-12 8-16Z'
};
const i=(k,n=18)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>Number(n).toLocaleString('ko-KR'),won=n=>num(n)+'원';
const dateAt=n=>{let d=new Date();d.setDate(d.getDate()+n);return d};
const md=n=>{let d=dateAt(n);return `${d.getMonth()+1}월 ${d.getDate()}일 (${'일월화수목금토'[d.getDay()]})`};
const day=(n,small=false)=>{let d=dateAt(n);return `<small>${n===0?'오늘':'일월화수목금토'[d.getDay()]}</small><b>${small?d.getMonth()+1+'/':''}${d.getDate()}</b>`};
const b=(k,title,cl='',extra='')=>`<button type="button" class="${cl}" data-a="${e(k)}" ${extra}>${title}</button>`;
const on=(v,cl='on')=>v?' '+cl:'';
const pressed=v=>`aria-pressed="${!!v}"`;
const disabled=v=>v?'disabled ':'';
const arr=(n,f)=>Array.from({length:n},(_,a)=>f(a)).join('');
const pair=(label,text)=>`<div class="pair"><span>${label}</span><strong>${text}</strong></div>`;
const dates=(start,count,chosen,key='day')=>`<div class="days">${arr(count,j=>b(key+':'+(j+start),day(j+start,dateAt(j+start).getDate()===1),on(chosen===j+start),pressed(chosen===j+start)+' aria-label="'+md(j+start)+'"'))}</div>`;
const sec=(label,text)=>`<div class="field"><label>${label}</label>${text}</div>`;
const panel=(title,html,cl='')=>{dlg.className=cl;dlg.innerHTML=`<div class="box"><div class="boxhead"><h2>${title}</h2>${b('close',i('x',20),'round','aria-label="닫기"')}</div>${html}</div>`;dlg.setAttribute('aria-label',dlg.querySelector('h2').textContent);if(!dlg.open)dlg.showModal();else dlg.querySelector('.round').focus({preventScroll:true});dlg.scrollTop=0};
const hide=()=>{if(dlg.open)dlg.close()};
let timer;
function notify(text){tip.textContent=text;tip.hidden=false;clearTimeout(timer);timer=setTimeout(()=>tip.hidden=true,2450)}
const empty=text=>`<div class="empty">${text}</div>`;
const confirmBox=(title,body,go,label)=>panel(title,`<p class="explain">${body}</p><div class="buttons">${b('close','닫기','soft')}${b(go,label,'main')}</div>`);
function draw(top=false){root.innerHTML=page();if(top)window.scrollTo(0,0)}
function done(message,top=false){hide();draw(top);if(message)notify(message)}
document.addEventListener('click',ev=>{
 const el=ev.target.closest('[data-a]');
 if(!el){if(ev.target===dlg)hide();return}
 if(el.disabled)return;
 const [op,...args]=el.dataset.a.split(':');
 if(op==='reset')return confirmBox('체험을 초기화할까요?','이번 체험에서 바꾼 내용이 사라지고 처음의 가상 데이터로 돌아갑니다.','clear','초기화');
 if(op==='clear'){reset();return done('처음 상태로 돌아왔습니다.',true)}
 if(op==='close')return hide();
 if(op==='print')return window.print();
 const area=dlg.open?dlg:root;
 act(op,...args);
 if(!el.isConnected&&area===(dlg.open?dlg:root)){
  const next=[...area.querySelectorAll('button[data-a]')].find(k=>k.dataset.a===el.dataset.a&&!k.disabled);
  if(next)next.focus({preventScroll:true});
 }
});
document.addEventListener('submit',ev=>ev.preventDefault());



const stages=['신규 지원','서류 검토','면접 예정','최종 합격','보관함'];
const jobs=['모든 직무','브랜드 디자인','3D 그래픽','공간 디자인'];
const works=[
 ['hero','FOLD','기하학과 색의 대비를 활용한 문구 브랜드의 아트 디렉션. 종이의 접힌 면과 그림자로 시각 언어를 설계했습니다.'],
 ['perfume','AMBRE','계절의 향을 표현한 패키지와 촬영 연출. 앰버 유리와 마른 나뭇가지로 빛의 질감을 살렸습니다.'],
 ['glass','ORBIT','유리 재질과 곡선을 조합한 디지털 캠페인. 투과와 반사를 강조한 3D 그래픽 시리즈입니다.'],
 ['chair','FORM 01','라운지 체어를 중심으로 구성한 쇼룸 디자인. 타일과 콘크리트의 대비로 가구를 드러냈습니다.'],
 ['helix','HELIX','반투명 레이어가 겹쳐 만들어지는 색을 연구한 전시용 타이틀 그래픽입니다. 회전하는 단면의 리듬으로 깊이감을 표현했습니다.'],
 ['sun','MORNING','모닝 티 패키지를 위해 수평선과 떠오르는 해를 하나의 모티프로 그렸습니다. 선 간격의 변화로 차가 우러나는 시간을 담았습니다.'],
 ['passage','PASSAGE','아치가 반복되는 동선과 천창으로 들어오는 빛을 중심으로 구상한 전시장 입구 콘셉트입니다.'],
 ['wave','TIDAL','독립 음반사의 재킷 그래픽입니다. 진폭과 파장을 바꿔 앨범마다 다른 파동이 생기도록 했습니다.'],
 ['mineral','MINERAL','절단된 광물의 반사면을 색면으로 나눈 타이틀 그래픽입니다. 청록과 보라의 보색 대비를 탐색했습니다.']
];
function workImage(w,large=false){
 const [key,title]=w,cls=large?'work':'cover';
 if(['hero','perfume','glass','chair'].includes(key))return `<img class="${cls}" src="${key}.webp" alt="${title} 프로젝트">`;
 const poster=(bg,s)=>`<svg class="${cls}" viewBox="0 0 480 315" aria-label="${title} 프로젝트" role="img" preserveAspectRatio="xMidYMid slice"><rect width="480" height="315" fill="${bg}"/>${s}</svg>`;
 if(key==='helix')return poster('#0a1654',arr(59,j=>`<ellipse cx="${80+5.7*j}" cy="${169+41*Math.cos(j/11)}" rx="68" ry="108" fill="none" stroke="hsl(${172+j*2.34},95%,72%)" stroke-width="5" transform="rotate(${6*j} ${80+5.7*j} ${169+41*Math.cos(j/11)})"/>`));
 if(key==='sun')return poster('#ffd989',`<circle cx="255" cy="152" r="110" fill="#f3411a"/><rect y="163" width="480" height="152" fill="#223426"/>${arr(12,j=>`<rect x="${148+j*8}" y="${166+12*j}" width="${205-16*j}" height="${9-j/2}" rx="3" fill="#ff9747"/>`)}<path d="M0 163 Q112 84 203 163 M313 163 Q402 123 480 110V163" fill="#223426"/>`);
 if(key==='passage')return poster('#ffe3bd',arr(7,j=>`<path transform="translate(264 190) scale(${.8**j}) translate(-264 -190)" fill="${['#712d21','#aa4432','#da6c44','#ffa364','#ffba79','#ffd193','#ffeecc'][j]}" fill-rule="evenodd" d="M-120 -160H650V500H-120Z M90 470V190a174 174 0 0 1 348 0V470Z"/>`)+'<path d="M0 315L240 211H310L480 315" fill="#f5bc90"/>');
 if(key==='wave')return poster('#12261a',arr(29,j=>`<path d="M-40 ${74+5*j}C110 ${-98+13*j} 158 ${427-5*j} 288 ${144-3*j}S490 ${360-j*6} 530 105" stroke="#cbff54" stroke-width="3" fill="none"/>`));
 return poster('#b6c0fc','<path d="M29 133 162 34 382 57 449 196 228 285Z" fill="#2b2794"/><path d="M29 133 162 34 181 118 228 285Z" fill="#21c6af"/><path d="M162 34 382 57 181 118Z" fill="#dcf9ef"/><path d="M181 118 382 57 295 173Z" fill="#6b50f0"/><path d="M295 173 382 57 449 196Z" fill="#98ffe3"/><path d="M295 173 228 285 449 196Z" fill="#3c75dc"/>')
}

const times=['10:00','11:30','14:00','15:30','17:00'];
let cards,tab,filter,query,focusDay,focusTime,note,stage;
function reset(){
 cards=['이지안','문태오','한여름','김소라','백지후','오혜원','서준우','김현수','이루다'].map((name,j)=>({name,id:j,r:[1,1,2,3,2,1,3,1,2][j],phase:[0,1,2,3,0,1,0,2,1][j],exp:[4,5,3,7,2,3,4,2,5][j],art:j,
 meet:j===2?[1,0]:j===7?[2,1]:null,memo:j===1?'패키지 전개 방식과 촬영 시안 검토 예정.':'',log:['지원서 접수'],pin:j===1}));
 tab=0;filter=0;query='';focusDay=1;focusTime=-1;stage=0;
}
const byPhase=n=>cards.filter(x=>x.phase===n);
const slot=x=>x.meet?md(x.meet[0])+' · '+times[x.meet[1]]:'';
const count=n=>cards.filter(x=>x.phase===n&&(!filter||x.r===filter)&&(!query||(x.name+jobs[x.r]+(works[x.art]?.[1]||'')).toLowerCase().includes(query.toLowerCase().trim())));
function tile(x,small=false){
 const w=works[x.art];
 return `<div class="candidate">
 ${b('person:'+x.id,`${w&&!small?`<figure>${workImage(w)}<figcaption>${w[1]}</figcaption></figure>`:''}<div class="bio">
 <div class="spread"><h3>${x.name}</h3>${i('up',16)}</div><small>${jobs[x.r]} · 경력 ${x.exp}년</small>
 ${x.meet?`<div class="meet">${i('time',14)}${slot(x)}</div>`:''}
 </div>`,'profile')}
 <div class="cardFoot spread">${b('pin:'+x.id,i('star',16),'pin'+on(x.pin),pressed(x.pin)+' aria-label="'+x.name+' 관심 표시"')}
 ${b('person:'+x.id,(x.phase===0?'지원서 보기':x.phase===1?'면접 예약':x.phase===2?'면접 결과':'상세 보기')+i('next',13),'quick')}</div></div>`;
}
function board(){
 if(tab===1){const upcoming=cards.filter(x=>x.meet).sort((a,b)=>a.meet[0]-b.meet[0]||a.meet[1]-b.meet[1]);
 return `<div class="agenda"><h2>면접 일정 <em>${upcoming.length}</em></h2>${upcoming.length?upcoming.map(x=>b('person:'+x.id,`<div>${md(x.meet[0])}<strong>${times[x.meet[1]]}</strong></div><div>${jobs[x.r]}<strong>${x.name}</strong></div>${i('next')}`,'appointment')).join(''):empty('예정된 면접이 없습니다.')}</div>`}
 if(tab===2||tab===3){const bag=cards.filter(x=>tab===2?x.pin:x.phase===4);return `<h2>${tab===2?'관심 지원자':'보관함'} <em>${bag.length}</em></h2>${bag.length?'<div class="bag">'+bag.map(x=>tile(x)).join('')+'</div>':empty('아직 지원자가 없습니다.')}`}
 return `<div class="filters spread"><div class="jobs">${jobs.map((z,j)=>b('job:'+j,z,on(j===filter),pressed(j===filter))).join('')}</div><label>${i('search',16)}<input id="query" type="search" autocomplete="off" aria-label="지원자 검색" placeholder="이름, 직무 또는 작업명" maxlength="35" value="${e(query)}"></label></div><div id="lanes">${lanes()}</div>`
}
function lanes(){
 const matches=[0,1,2,3].some(j=>count(j).length);
 if(!matches)return `<div class="noMatch"><h3>조건에 맞는 지원자가 없습니다</h3><p>이름, 직무 또는 작업명을 바꿔 보세요.</p>${b('nav:0','검색 조건 지우기','main')}</div>`;
 return `<div class="switches">${arr(4,j=>b('lane:'+j,stages[j]+' '+count(j).length,on(stage===j),pressed(stage===j)))}</div><div class="pipeline">${arr(4,j=>`<section class="lane l${j}${on(stage===j)}"><div class="caption"><i></i>${stages[j]} <span>${count(j).length}</span></div>${count(j).length?count(j).map(x=>tile(x)).join(''):empty('지원자가 없습니다.')}</section>`)}</div>`
}
function page(){
 return `<header><div class="wrap spread"><div class="logo"><i></i>FOLIO<span>.</span></div>
 <nav>${['채용 보드','면접 일정','관심 지원자','보관함'].map((s,j)=>b('nav:'+j,s,on(tab===j),pressed(tab===j))).join('')}</nav><span class="role">DESIGN TEAM</span></div></header>
 <div class="wrap"><div class="intro spread"><div><div class="eyebrow">CREATIVE STUDIO &nbsp; / &nbsp; DESIGN RECRUITMENT</div><h1>디자이너 채용 <sup>${cards.length-byPhase(4).length}</sup></h1></div>
 ${b('nav:1',i('cal',19)+'다음 면접 <strong>'+byPhase(2).length+'건</strong>'+i('arr'),'action')}</div>
 ${board()}</div>`
}
function person(x){
 const w=works[x.art];
 panel(x.name+' · '+stages[x.phase],`${w?`${workImage(w,true)}<h3>${w[1]}</h3><p class="explain">${w[2]}</p>`:`<div class="resume">${x.name}<span>${jobs[x.r]} · 경력 ${x.exp}년</span></div>`}
 ${pair('지원 직무',jobs[x.r])+pair('경력',x.exp+'년')+(x.meet?pair('면접 일정',slot(x)):'')}
 ${sec('내부 검토 메모',`<textarea id="note" class="input" maxlength="320" placeholder="담당 역할과 면접에서 확인할 내용을 기록하세요." aria-label="검토 메모">${e(x.memo)}</textarea>`)}
 <div class="spread">${b('memo:'+x.id,'메모 저장','minor')}${b('detailpin:'+x.id,(x.pin?'관심 해제':'관심 추가')+i('star',15),'minor')}</div>
 <div class="buttons">${x.phase===4?b('restore:'+x.id,'신규 지원으로 복원','main'):b('archive:'+x.id,'보관','soft')+
 (x.phase===0?b('review:'+x.id,'서류 검토로 이동','main'):x.phase===1?b('schedule:'+x.id,'면접 일정 잡기','main'):x.phase===2?b('schedule:'+x.id,'일정 변경','soft')+b('accept:'+x.id,'최종 합격','main'):b('return:'+x.id,'서류 검토로 복원','main'))}</div>
 <details><summary>진행 기록 · ${x.log.length}건</summary>${x.log.map((m,i)=>`<p>${i+1}. ${e(m)}</p>`).join('')}</details><p class="tiny">시연용 채용 보드입니다. 실제 지원자와 관련이 없으며 연락이나 통지는 발송되지 않습니다.</p>`,'profilePanel');
}
const taken=(d,t,id)=>cards.some(x=>x.id!==id&&x.meet&&x.meet[0]===d&&x.meet[1]===t);
let selected;
function scheduler(){
 const x=cards[selected];
 panel('면접 일정 선택',pair('지원자',x.name)+pair('면접일',md(focusDay))+'<div class="calendar">'+dates(1,7,focusDay)+'</div>'+
 `<div class="hours">${times.map((v,t)=>b('hour:'+t,v,on(focusTime===t),disabled(taken(focusDay,t,x.id))+pressed(focusTime===t))).join('')}</div>
 <p class="tiny">면접은 1시간 단위입니다. 이미 잡힌 시간은 선택할 수 없습니다.</p><br>${b('confirm',x.meet?'일정 변경 저장':'면접 확정','main wide',disabled(focusTime<0))}`)
}
function save(x){if($('#note')&&x.memo!==$('#note').value.trim()){x.memo=$('#note').value.trim();x.log.push('내부 메모 변경')}}
function move(x,n,text){x.phase=n;if(n!==2)x.meet=null;x.log.push(text);tab=n===4?3:0;filter=0;stage=n===4?0:n;query='';done(text,true)}
function act(a,v){
 const j=+v,x=cards[j];
 if(a==='nav'){tab=j;filter=0;query='';stage=0;return draw(true)}
 if(a==='job'){filter=j;stage=[0,1,2,3].find(y=>count(y).length)||0;return draw()}
 if(a==='lane'){stage=j;$('#lanes').innerHTML=lanes();return}
 if(a==='pin'||a==='detailpin'){x.pin=!x.pin;draw();if(a==='detailpin'){const old=$('#note').value;person(x);$('#note').value=old}return}
 if(a==='person')return person(x);
 if(a==='memo'){save(x);return done('검토 메모를 저장했습니다.')}
 if(['review','schedule','accept','archive','restore','return'].includes(a))save(x);
 if(a==='review'||a==='return')return move(x,1,'서류 검토로 이동했습니다.');
 if(a==='restore')return move(x,0,'신규 지원으로 복원했습니다.');
 if(a==='archive')return confirmBox('보관함으로 옮길까요?',x.name+' 님의 면접 일정이 있으면 해제합니다. 메모와 진행 기록은 남습니다.','archived:'+j,'보관');
 if(a==='archived')return move(x,4,'지원서를 보관했습니다.');
 if(a==='schedule'){selected=j;focusDay=x.meet?.[0]||1;focusTime=x.meet?.[1]??-1;return scheduler()}
 if(a==='day'){focusDay=j;focusTime=-1;return scheduler()}
 if(a==='hour'){focusTime=j;return scheduler()}
 if(a==='confirm'){
  const y=cards[selected];if(focusTime<0||taken(focusDay,focusTime,y.id))return;
  y.meet=[focusDay,focusTime];return move(y,2,slot(y)+' 면접 확정')
 }
 if(a==='accept')return confirmBox('최종 합격으로 이동할까요?',x.name+' 님의 면접이 끝났다고 가정합니다. 실제 연락은 발송하지 않습니다.','pass:'+j,'합격 확정');
 if(a==='pass')return move(x,3,'최종 합격으로 이동했습니다.')
}
document.addEventListener('input',ev=>{if(ev.target.id==='query'){query=ev.target.value;stage=[0,1,2,3].find(y=>count(y).length)||0;$('#lanes').innerHTML=lanes()}})

reset();draw();