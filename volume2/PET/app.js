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



const pets=[['두부','비숑 프리제','5.2kg','hero'],['콩이','토이 푸들','3.8kg','poodle'],['밤이','웰시 코기','9.6kg','corgi']];
const service=[['목욕과 드라이',35000,60,'bath','저자극 샴푸와 드라이 후 발톱을 정리해요.'],['얼굴·위생 미용',55000,90,'poodle','목욕에 얼굴과 발 주변 정리를 더해요.'],['전체 스타일링',80000,120,'hero','얼굴부터 몸 전체까지 원하는 길이로 다듬어요.']];
const paw=`<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><ellipse cx="8" cy="19" rx="5" ry="7" transform="rotate(-24 8 19)"/><ellipse cx="19" cy="10" rx="5.3" ry="7"/><ellipse cx="32" cy="11" rx="5.3" ry="7"/><ellipse cx="41" cy="21" rx="5" ry="7" transform="rotate(24 41 21)"/><path d="M10 37c0-7 8-16 14-16s14 9 14 16c0 11-9 5-14 5S10 48 10 37"/></svg>`;
const image=(x,alt='')=>`<img data-art="${x}" src="${x}.webp" alt="${e(alt)}">`;
let active,history,booking,draft,editing,screen,extras;
function fresh(){draft={day:1,hour:null,style:1,spa:false,note:''};editing=false}
function reset(){active=0;screen=0;booking=[];history=pets.map((p,n)=>({dog:n,day:-31+n*3,hour:12+n,style:n,spa:false,note:['얼굴은 동그랗게, 귀는 짧게 정리했어요.','곰돌이 모양으로 얼굴을 정리했어요.','발바닥 털을 정리하고 보습 케어를 했어요.'][n]}));fresh()}
const total=v=>service[v.style][1]+(v.dog===2?10000:0)+(v.spa?12000:0);
const minutes=v=>service[v.style][2]+(v.spa?20:0);
const fmt=h=>String(h).padStart(2,'0')+':00';
function interval(x){
 const end=x.hour*60+minutes(x);
 return fmt(x.hour)+' – '+String(Math.floor(end/60)).padStart(2,'0')+':'+String(end%60).padStart(2,'0')
}
function blocked(h){
 const len=minutes(draft),a=h*60,z=a+len;
 return z>1140||[9+(draft.day+1)%4,14+(draft.day+2)%4].some(k=>k*60<z&&k*60+60>a)||booking.some(x=>!(editing&&x.dog===active)&&x.day===draft.day&&x.hour*60<z&&x.hour*60+minutes(x)>a)
}
function card(x,live){
 const p=pets[x.dog],idx=live?booking.indexOf(x):history.indexOf(x);
 return `<article class="diary"><div class="row">${image(p[3])}<div><small>${md(x.day)} · ${interval(x)}</small><h3>${p[0]} · ${service[x.style][0]}</h3></div><em>${live?'예약 확정':'미용 완료'}</em></div>
 <div class="bill">${minutes(x)}분 · ${x.spa?'스파 포함 · ':''}${won(total(x))}</div>${x.note?`<p class="memo">${e(x.note)}</p>`:''}
 <div class="recordActions">${live?b('cancel:'+idx,'취소','soft')+b('edit:'+idx,'일정 변경','soft')+b('complete:'+idx,'미용 기록 남기기','main'):b('repeat:'+idx,'같은 미용으로 예약 '+i('arr'),'soft wide')}</div></article>`;
}
function page(){
 const dog=pets[active],existing=booking.find(r=>r.dog===active);
 const nav=`<header class="wrap spread"><div class="logo">${paw}뽀글살롱</div><nav>${b('start','미용 예약',on(!screen))}${b('history','예약·미용 기록'+(booking.length?' '+booking.length:''),on(screen))}</nav></header>`;
 if(screen)return nav+`<div class="wrap records"><h1>예약·미용 기록</h1><h2>예약한 미용 <span>${booking.length}</span></h2>${booking.length?booking.map(x=>card(x,true)).join(''):empty('예정된 미용이 없어요.')+b('start','미용 예약하기','main wide')}<h2>지난 미용</h2>${history.map(x=>card(x,false)).join('')}</div>`;
 return nav+`<div class="wrap petGrid"><aside><div class="hero dog${active}"><div class="sun" aria-hidden="true">${paw}</div><div class="word">FRESH CUT<br>HAPPY PUP!</div>${image(dog[3],dog[1]+' '+dog[0])}<h1>${dog[0]}의<br>미용하는 날</h1></div>
 <div class="pickDog"><div class="spread"><h2>우리 집 강아지</h2><span>${dog[1]} · ${dog[2]}</span></div>
 <div class="dogs">${pets.map((p,j)=>b('dog:'+j,image(p[3])+p[0],on(j===active),pressed(j===active))).join('')}</div>
 ${b('last',i('file',16)+'지난 미용 기록 보기 '+i('next',14),'old wide')}</div></aside>
 <section class="booking"><div class="spread"><h2>${editing?'미용 예약 변경':'어떤 미용을 할까요?'}</h2><span>${active===2?'중형견 요금 적용':'소형견 기준'}</span></div>
 ${existing&&!editing?`<div class="reminder"><h3>${dog[0]}의 다음 미용</h3>${card(existing,true)}</div>`:
 `<div class="services">${service.map(([title,cost,min,pic],j)=>b('style:'+j,`${image(pic)}<strong>${title}</strong><span>${j===draft.style?i('check',15):''}</span><b>${won(cost+(active===2?10000:0))}</b>`,on(j===draft.style),pressed(j===draft.style))).join('')}</div>
 <p class="note" aria-live="polite">${i('time',16)}<strong>${service[draft.style][2]}분</strong>${service[draft.style][4]}</p>
 ${b('spa',`<i>${draft.spa?i('check',16):''}</i>보습 스파 추가 <span>20분 · +12,000원</span>`,'spa wide'+on(draft.spa),pressed(draft.spa))}
 <div class="spread bookingHead"><h2>방문 날짜와 시간</h2><b>${md(draft.day)}</b></div>
 ${dates(1,7,draft.day)}
 <div class="slots">${arr(10,j=>b('time:'+(9+j),fmt(9+j),on(draft.hour===j+9),disabled(blocked(j+9))+pressed(draft.hour===j+9)))}</div>
 <div class="pay" aria-live="polite"><div><small>${draft.hour?interval(draft):'예상 금액 · '+minutes(draft)+'분'}</small><b>${won(total({...draft,dog:active}))}</b></div>
 ${b('review',draft.hour?'예약 확인 '+i('arr'):'시간을 골라 주세요','main',disabled(!draft.hour))}</div>`}</section></div>`;
}
function act(a,v){
 const j=+v;
 if(a==='history'){screen=1;fresh();return draw(true)}
 if(a==='start'||a==='dog'){
  if(!screen&&!editing&&(a==='start'||j===active))return;
  screen=0;if(a==='dog')active=j;fresh();return draw(a==='start')
 }
 if(a==='last'){const x=history.find(z=>z.dog===active);return panel('지난 미용 기록',card(x,false))}
 if(a==='style'||a==='spa'||a==='day'){
  if(a==='spa')draft.spa=!draft.spa;
  else if(a==='day'&&draft.day!==j){draft.day=j;draft.hour=null}
  else draft[a]=j;
  if(draft.hour&&blocked(draft.hour)){draft.hour=null;notify('미용 시간이 길어졌어요. 가능한 시간을 다시 선택해 주세요.')}
  return draw()
 }
 if(a==='time'){if(!blocked(j))draft.hour=j;return draw()}
 if(a==='review'){
  const p=pets[active];
  return panel(editing?'변경 내용 확인':'예약 내용 확인',pair('방문',md(draft.day)+' '+interval(draft))+pair(p[0],service[draft.style][0])+
   pair('보습 스파',draft.spa?'추가':'선택 안 함')+pair('예상 시간',minutes(draft)+'분')+pair('예상 금액',won(total({...draft,dog:active})))+
   sec('미용 요청 사항 (선택)',`<textarea class="input" aria-label="미용 요청 사항" maxlength="180" placeholder="귀는 짧게, 발은 둥글게 부탁해요.">${e(draft.note)}</textarea>`)+
   b('confirm',editing?'변경 확정':'예약 확정','main wide')+'<p class="tiny">가상 미용실입니다. 실제 예약이나 결제는 발생하지 않아요.</p>')
 }
 if(a==='confirm'){
  if(!draft.hour||blocked(draft.hour))return;
  booking=booking.filter(x=>x.dog!==active);booking.unshift({...draft,dog:active,note:$('#panel textarea').value.trim()});
  screen=1;const msg=editing?'예약을 변경했어요.':'예약이 확정됐어요.';fresh();return done(msg,true);
 }
 if(a==='edit'||a==='repeat'){
  const val=(a==='edit'?booking:history)[j];active=val.dog;screen=0;editing=a==='edit';draft={...val};
  if(!editing){
   const current=booking.find(z=>z.dog===active);
   if(current){editing=true;draft={...current,style:val.style,spa:val.spa};if(blocked(draft.hour))draft.hour=null}
   else Object.assign(draft,{day:1,hour:null,note:''})
  }
  done(a==='repeat'&&editing?'기존 예약에 지난 미용을 적용했어요. 확인 후 변경을 확정해 주세요.':'',true);return
 }
 if(a==='cancel')return confirmBox('미용 예약을 취소할까요?',md(booking[j].day)+' '+fmt(booking[j].hour)+' 예약 시간이 다시 열립니다.','void:'+j,'예약 취소');
 if(a==='void'){booking.splice(j,1);screen=1;return done('예약을 취소했어요.',true)}
 if(a==='complete'){
  const x=booking[j];return panel('미용 기록 남기기',pair(pets[x.dog][0],service[x.style][0])+'<p class="explain">예약한 날로 이동해 미용을 마쳤다고 가정하고 기록합니다.</p>'+sec('다음 방문을 위한 기록','<textarea class="input" aria-label="미용 기록" maxlength="180">얼굴은 둥글게 정리하고 발바닥 털을 다듬었어요.</textarea>')+b('finish:'+j,'완료 기록 저장','main wide'))
 }
 if(a==='finish'){const x=booking.splice(j,1)[0];history.unshift({...x,note:$('#panel textarea').value.trim()});screen=1;return done('미용 기록을 저장했어요.',true)}
}


reset();draw();