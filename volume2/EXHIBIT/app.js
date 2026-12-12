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



const shots=[['hero','건너는 사람','횡단보도 위를 걷는 사람에게 비스듬한 빛이 닿는 순간.'],['stairs','올라가는 선','오후의 계단이 푸른 벽 위에 한 번 더 그려졌다.'],['ocean','경계의 파도','물결과 물결이 갈라진 사이로 빨간 부표가 떠 있다.'],['window','마지막 불빛','창 하나를 남기고 도시가 어둠 속으로 들어간다.']];
const hours=['10:00','11:30','13:00','14:30','16:00','17:30'],prices=[16000,10000],tickets=['일반','청소년'];
let pic,date,time,qty,list,view,seq;
function reset(){pic=0;date=1;time=-1;qty=[1,0];list=[];view=false;seq=7020}
const price=q=>q[0]*prices[0]+q[1]*prices[1];
const heads=q=>q[0]+q[1];
const room=(d,t)=>[12,5,0,16,3,8][(t+d-1)%6]-list.filter(x=>x.day===d&&x.slot===t&&x.status!=='취소').reduce((n,z)=>n+heads(z.qty),0);
const pretty=q=>q.map((v,j)=>v?tickets[j]+' '+v+'매':'').filter(Boolean).join(' · ');
const step=(q,j)=>`<div class="spread tier"><div><strong>${tickets[j]}</strong><small>${j?'만 7~18세':'만 19세 이상'} · ${won(prices[j])}</small></div><div class="counter">${b('minus:'+j,i('minus',16),'',disabled(!q[j])+' aria-label="'+tickets[j]+' 줄이기"')}<b>${q[j]}</b>${b('plus:'+j,i('plus',16),'',disabled(heads(q)>=Math.min(6,time<0?6:room(date,time)))+' aria-label="'+tickets[j]+' 늘리기"')}</div></div>`;
function photo(x,wide=false){
 const [file,title]=shots[x];
 return `<img data-art="${file}" src="${file}.webp" alt="전시 이미지 ${title}"><div class="photoLine" aria-live="polite"><div>0${x+1} / 04 <span>${title}</span></div><div class="row">${b('prev',i('back',20),'circle','aria-label="이전 작품"')}${b('next',i('arr',20),'circle','aria-label="다음 작품"')}</div></div>`;
}
function poster(){
 return `<div class="poster">${photo(pic)}<div class="edition"><span>FRAME GALLERY</span><span>PHOTO SERIES &nbsp; 01</span></div>${b('art:'+pic,i('up',17)+'작품 크게 보기','zoom')}<div class="title"><h1>시선의 틈</h1><em>Between Lines</em></div><div class="venue"><span>프레임 갤러리 · 성수 1관</span>${b('about','전시 소개 '+i('up',15))}</div></div>`
}
function reserve(){
 return `<article class="order"><div class="spread"><h2>관람 예매</h2><span class="stamp">TIME SLOT</span></div>
 <div class="spread dateLabel"><b>관람일</b><span>${md(date)}</span></div>${dates(1,7,date)}
 <div class="spread dateLabel"><b>입장 시간</b><small>90분 관람</small></div>
 <div class="slotList">${hours.map((h,j)=>{const left=room(date,j);return b('time:'+j,h+'<small>'+(left?left+'석':'마감')+'</small>',on(time===j)+on(left>0&&left<=3,'few'),disabled(!left||heads(qty)>left)+pressed(time===j)+' aria-label="'+h+' '+(left?'잔여 '+left+'석':'마감')+'"')}).join('')}</div>
 <div class="spread dateLabel"><b>인원</b><small>${time<0?'한 번에 최대 6매':hours[time]+' · 최대 '+Math.min(6,room(date,time))+'매'}</small></div>
 ${step(qty,0)+step(qty,1)}
 <div class="orderFooter" aria-live="polite"><div class="spread"><span>${time<0?'총 ':hours[time]+' 입장 · '}${heads(qty)}매</span><strong>${won(price(qty))}</strong></div>
 ${b('review',time<0?'입장 시간을 선택하세요':heads(qty)?'예매 확인 '+i('arr'):'인원을 선택하세요','main wide',disabled(time<0||!heads(qty)))}
 <p>체험용 전시입니다. 실제 결제나 입장은 불가능합니다.</p></div></article>`;
}
function page(){
 return `<header class="wrap spread"><div class="brand">FRAME<span>®</span></div><nav>${b('browse','전시 예매',on(!view))}${b('list',i('ticket',18)+'내 티켓 '+list.filter(x=>x.status==='발권 완료').length,on(view))}</nav></header>`+
 (view?`<section class="wrap issued"><div class="spread"><h1>내 티켓</h1>${b('browse','다른 회차 예매 '+i('plus',16))}</div>
 ${list.length?list.map((t,id)=>b('ticket:'+id,`<img src="${shots[t.art][0]}.webp" alt=""><div><small>FRAME / ${t.code}</small><h3>시선의 틈</h3><span>${md(t.day)} · ${hours[t.slot]} · ${heads(t.qty)}매</span></div><em>${t.status}</em>${i('next')}`,'ticketRow wide')).join(''):empty('아직 발권한 티켓이 없습니다.')+b('browse','전시 예매하기','main wide')}</section>`:
 `<section class="wrap gallery">${poster()}${reserve()}</section>
 <section class="wrap previews"><h2>전시 미리보기 <sup>04</sup></h2><div>${shots.map(([f,t],j)=>b('art:'+j,`<img data-art="${f}" src="${f}.webp" alt="${t}"><div class="spread">0${j+1} &nbsp; ${t} ${i('up',16)}</div>`)).join('')}</div></section>`)
}
function bar(n){
 const code=['nnnwwnwnn','wnnwnnnnw','nnwwnnnnw','wnwwnnnnn','nnnwwnnnw','wnnwwnnnn','nnwwwnnnn','nnnwnnwnw','wnnwnnwnn','nnwwnnwnn','nwnnwnwnn'];
 let x=8,z='';for(const a of [10,...String(n).split('').map(Number),10]){code[a].split('').forEach((c,j)=>{const w=c==='n'?1:3;if(j%2===0)z+=`<rect x="${x}" width="${w}" height="20"/>`;x+=w});x++}
 return `<svg viewBox="0 0 ${x+8} 20" width="100%" aria-label="시연 티켓 번호 ${n}">${z}</svg>`
}
function pass(j){
 let t=list[j],valid=t.status==='발권 완료';
 panel('모바일 티켓',`<div class="pass"><div class="passImage"><img src="${shots[t.art][0]}.webp" alt=""><strong>시선의 틈</strong></div><div class="spread"><b>FRAME / ${t.code}</b><em>${t.status}</em></div>
 ${pair('관람 일시',md(t.day)+' '+hours[t.slot])+pair('장소','프레임 갤러리 성수 1관')+pair('관람객',pretty(t.qty))+pair('예매 금액',won(price(t.qty)))}
 <div class="barcode">${valid?bar(t.code):'<strong>'+t.status+'</strong>'}<small>DEMO TICKET · 입장 효력 없음</small></div></div>
 ${valid?b('door:'+j,'입장 처리 체험 '+i('arr'),'main wide'):''}
 <div class="spread bottom">${b('print',i('print',17)+' 인쇄') }${valid?b('cancel:'+j,'예매 취소'):b('close','닫기')}</div>`,'ticketPanel')
}
function act(op,a){
 const j=+a;
 if(['prev','next'].includes(op)){pic=(pic+(op==='prev'?3:1))%4;if(dlg.open)act('art',String(pic));else $('.poster').outerHTML=poster();return}
 if(op==='art'){pic=j;$('.poster').outerHTML=poster();return panel(shots[j][1],`<div class="artImg">${photo(j,true)}</div><p class="tiny">${shots[j][2]}</p>`,'viewer')}
 if(op==='about')return panel('시선의 틈',`<p class="explain">거리와 바다, 계단과 창문을 가로지르는 선을 따라 걷는 사진전입니다. 일상에서 스쳐 지나가는 빛과 사람의 거리를 네 장의 이미지에 담았습니다.</p><br>${pair('전시장','프레임 갤러리 성수 1관')+pair('관람 시간','10:00 - 19:00')+pair('회차당 관람','90분')}<p class="tiny">가상 전시와 AI로 만든 작품입니다.</p>`)
 if(op==='browse'||op==='list'){view=op==='list';return draw(true)}
 if(op==='day'&&date!==j){date=j;time=-1}
 if(op==='time'){if(!room(date,j)||room(date,j)<heads(qty))return;time=j}
 if(op==='plus'||op==='minus')qty[j]+=op==='plus'?1:-1;
 if(op==='review')return panel('예매 확인',pair('전시','시선의 틈')+pair('일시',md(date)+' '+hours[time])+pair('관람객',pretty(qty))+pair('예매 금액',won(price(qty)))+'<p class="tiny">실제 결제 없이 체험 티켓을 발권합니다.</p><div class="buttons">'+b('close','수정','soft')+b('issue','티켓 발권','main')+'</div>');
 if(op==='issue'){
  if(time<0||!heads(qty)||heads(qty)>room(date,time))return;
  list.unshift({day:date,slot:time,qty:[...qty],status:'발권 완료',code:++seq,art:pic});
  view=true;time=-1;qty=[1,0];done('',true);return pass(0)
 }
 if(op==='ticket')return pass(j);
 if(op==='cancel')return confirmBox('예매를 취소할까요?','티켓이 취소되면 해당 회차의 잔여 좌석이 복구됩니다.','void:'+j,'취소 확정');
 if(op==='door')return confirmBox('입장 처리할까요?','모의 입장 후에는 티켓을 취소하거나 다시 사용할 수 없습니다.','use:'+j,'입장 처리');
 if(op==='void'||op==='use'){
  if(list[j].status!=='발권 완료')return;
  list[j].status=op==='void'?'취소':'입장 완료';return done('티켓 상태를 변경했습니다.');
 }
 draw()
}

document.addEventListener('keydown',ev=>{
 if(view||(dlg.open&&!dlg.classList.contains('viewer')))return;
 if(ev.key!=='ArrowLeft'&&ev.key!=='ArrowRight')return;
 if(!ev.target.closest('.poster,.viewer'))return;
 ev.preventDefault();
 const dir=ev.key==='ArrowLeft'?'prev':'next';
 act(dir);
 (dlg.open?dlg:root).querySelector('[data-a="'+dir+'"]').focus({preventScroll:true});
});
let startTouch;
document.addEventListener('touchstart',ev=>{
 startTouch=ev.target.closest('.poster,.artImg')&&ev.touches.length===1?ev.touches[0]:null
},{passive:true});
document.addEventListener('touchend',ev=>{
 if(!startTouch||ev.touches.length)return;
 let end=ev.changedTouches[0],dx=end.clientX-startTouch.clientX,dy=end.clientY-startTouch.clientY;
 startTouch=null;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*2)act(dx<0?'next':'prev')
},{passive:true});
document.addEventListener('touchcancel',()=>startTouch=null);

reset();draw();