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



const prog=[['리포머 베이직','reformer','윤소희','기구 필라테스','리포머 기구에 익숙해지도록 동작을 천천히 연결합니다.'],['모닝 스트레치','stretch','오아름','스트레칭','매트에서 전신을 부드럽게 움직여 하루를 시작하는 수업입니다.'],['케틀벨 서킷','power','문정원','근력 운동','케틀벨을 활용한 중급 소그룹 수업입니다.'],['코어 앤 밸런스','hero','차예린','기구 필라테스','중심을 잡고 호흡에 맞춰 기구 동작을 연결합니다.']];
const hours=['08:00','10:30','14:00','18:30','20:00'],types=['전체','기구 필라테스','스트레칭','근력 운동'];
const course=(d,t)=>prog[(t+Math.abs(d-1)%2)%4];
let list,ledger,tab,chosen,filter,total,seq;
function reset(){
 list=[{d:-2,t:3,status:'출석',id:30},{d:-4,t:1,status:'출석',id:29},{d:-7,t:2,status:'출석',id:28},{d:-10,t:0,status:'출석',id:27}];
 ledger=list.map(x=>({label:course(x.d,x.t)[0],value:-1,note:md(x.d)+' · 출석'}));ledger.push({label:'그룹 클래스 수강권',value:12,note:md(-12)+' · 최초 등록'});seq=31;
 total=12;chosen=1;filter=0;tab=false;
}
const left=()=>ledger.reduce((v,x)=>v+x.value,0);
const future=x=>x.status==='예약 확정'||x.status==='대기';
const mine=(d,t)=>list.find(x=>x.d===d&&x.t===t&&x.status!=='취소');
const seats=(d,t)=>Math.max(0,[2,4,1,0,3][(t+d-1)%5]-(mine(d,t)&&mine(d,t).status!=='대기'?1:0));
const dt=(d,t)=>md(d)+' · '+hours[t];
function member(){
 return `<div class="member"><div class="spread"><span>SOLA MEMBERSHIP</span>${b('ledger','사용 내역 '+i('next',15))}</div><h2>서윤 님의 수강권</h2>
 <div class="credit" aria-live="polite"><strong>${left()}회</strong><span> / ${total}회 남음</span></div><div class="meter" aria-hidden="true">${arr(total,n=>'<i class="'+(n<left()?'active':'')+'"></i>')}</div>
 <div class="spread"><div>그룹 클래스 <br>${md(42)}까지</div>${b('charge',i('plus',16)+'수강권 추가','renew',disabled(total>=32))}</div></div>`;
}
function card(d,t,item){
 const q=course(d,t),o=item||mine(d,t),n=seats(d,t);
 return `<div class="lesson${on(!!item,'history')}"><div class="when">${item?'<small>'+md(d)+'</small>':''}<b>${hours[t]}</b><span>50분</span></div>
 <img data-art="${q[1]}" src="${q[1]}.webp" alt="${q[0]}"><div><small>${q[3]}</small><h3>${q[0]}</h3><span>${q[2]} 강사</span></div>
 <div class="capacity${on(n===1,'few')}">${item?'':n?'잔여 '+n+'석':'정원 마감'}</div>
 ${b(o?'manage:'+o.id:'open:'+t,o?.status||(n?'예약하기':'대기 신청'),'reserve'+on(!!o)+(!n&&!o?' waiting':''))}</div>`
}
function page(){
 const next=list.filter(future).sort((a,b)=>a.d-b.d||a.t-b.t)[0];
 return `<header class="wrap spread"><div class="row"><div class="logo">SOLA<i>.</i></div><span class="descriptor">PILATES<br>& FITNESS</span></div>
 <nav>${b('book','클래스 예약',on(!tab))}${b('mine','내 수업 <strong>'+list.filter(future).length+'</strong>',on(tab))}${b('ledger','수강권 내역')}</nav></header>
 <div class="wrap lead"><div class="scene"><img src="hero.webp" alt="리포머 위에서 스트레칭하는 강사"><div class="copy"><span>BUSAN &nbsp; / &nbsp; SOLA</span><h1>Move<br>in <em>balance.</em></h1></div>
 ${next?b('manage:'+next.id,'다음 일정 &nbsp; '+dt(next.d,next.t)+' '+i('up',16),'nextLesson'):'<span class="loc">'+i('pin',16)+' 해운대 마린점</span>'}</div>
 ${member()}</div>
 ${tab?`<div class="wrap planner"><div class="spread"><h2>예정된 수업</h2>${b('book','수업 더 보기 '+i('arr'))}</div>
 ${list.filter(future).length?list.filter(future).sort((a,b)=>a.d-b.d||a.t-b.t).map(x=>card(x.d,x.t,x)).join(''):empty('예약하거나 대기 중인 수업이 없습니다.')}
 <h2>수강 이력</h2>${list.filter(x=>!future(x)).map(x=>card(x.d,x.t,x)).join('')}</div>`:
 `<div class="wrap planner"><div class="spread"><h2>수업 일정</h2><span class="row">${i('cal',17)}${md(chosen)}</span></div>
 <div class="planGrid"><aside>${dates(1,7,chosen)}<div class="filters">${types.map((s,j)=>b('filter:'+j,s,on(j===filter),pressed(j===filter))).join('')}</div>
 <p>예약 시 수강권 1회가 차감됩니다. 대기는 빈자리가 나서 예약으로 전환할 때 차감됩니다.</p></aside>
 <section class="times">${hours.map((v,t)=>!filter||course(chosen,t)[3]===types[filter]?card(chosen,t):'').join('')}</section></div></div>`}`;
}
function preview(d,t,row){
 let q=course(d,t),can=seats(d,t)>0;
 let controls=row?(future(row)?`<div class="buttons">${b('cancel:'+row.id,row.status==='대기'?'대기 취소':'예약 취소','soft')}${row.status==='대기'?b('vacancy:'+row.id,'빈자리 발생 체험','main',disabled(left()===0)):b('attend:'+row.id,'출석 처리 체험','main')}</div>`:''):
 (can&&left()===0?total>=32?b('ledger','수강권 소진 · 내역 보기','main wide'):b('charge','수강권 추가','main wide'):b('reserve:'+t,can?'수강권 1회로 예약하기':'대기 신청하기','main wide'));
 panel(q[0],`<img class="coursePic" data-art="${q[1]}" src="${q[1]}.webp" alt="${q[0]}"><p class="explain">${q[4]}</p><div class="summary">${pair('일정',dt(d,t))+pair('수업',q[2]+' 강사 · 50분')+(row?pair('예약 상태',row.status):pair('잔여 좌석',seats(d,t)+'석'))+pair('보유 수강권',left()+'회')}</div>${controls}<p class="tiny">${row?.status==='대기'?'빈자리가 생긴 상황을 체험합니다. 전환하려면 수강권 1회가 필요합니다.':row?.status==='예약 확정'?'취소하면 1회가 복구됩니다. 출석 처리 후에는 취소할 수 없습니다.':'가상 수업입니다. 실제 등록이나 결제는 진행되지 않습니다.'}</p>`)
}
function log(x,op,n){ledger.unshift({label:course(x.d,x.t)[0],value:n,note:dt(x.d,x.t)+' · '+op})}
function act(a,v){
 const j=+v,x=list.find(o=>o.id===j);
 if(a==='book'||a==='mine'){tab=a==='mine';return draw(true)}
 if(a==='filter'){filter=j;return draw()}
 if(a==='day'){chosen=j;return draw()}
 if(a==='open')return preview(chosen,j);
 if(a==='manage')return preview(x.d,x.t,x);
 if(a==='ledger')return panel('수강권 내역',`<div class="balance">사용 가능 <b>${left()}회</b></div>`+ledger.map(l=>`<div class="entry spread"><div><b>${l.label}</b><small>${l.note}</small></div><strong>${l.value>0?'+':''}${l.value}회</strong></div>`).join(''));
 if(a==='charge')return panel('수강권 추가',`<p class="explain">현재 수강권에 그룹 수업 5회를 더합니다. 유효기간은 그대로 유지되며 실제 결제는 없습니다.</p><br>${pair('보유 수강권',left()+'회')+pair('추가 후',left()+5+'회')+pair('이용 기한',md(42))}<br>${b('extend','체험 수강권 5회 추가','main wide',disabled(total>=32))}`);
 if(a==='extend'&&total<32){total+=5;ledger.unshift({label:'체험 수강권 추가',value:5,note:'오늘 · 추가 등록'});return done('수강권 5회를 추가했습니다.')}
 if(a==='reserve'&&!mine(chosen,j)){
  let n=seats(chosen,j);if(n&&left()<=0)return;
  let row={id:++seq,d:chosen,t:j,status:n?'예약 확정':'대기'};list.unshift(row);if(n)log(row,'예약',-1);
  tab=true;return done(n?'예약을 확정하고 수강권 1회를 사용했습니다.':'대기 명단에 등록했습니다.',true)
 }
 if(!x||!future(x))return;
 if(a==='cancel')return confirmBox(x.status==='대기'?'대기를 취소할까요?':'예약을 취소할까요?',dt(x.d,x.t)+' '+course(x.d,x.t)[0]+' 수업입니다.','void:'+j,'취소 확정');
 if(a==='void'){if(x.status==='예약 확정')log(x,'취소 복구',1);x.status='취소';return done('취소했습니다.')}
 if(a==='attend'&&x.status==='예약 확정')return confirmBox('출석을 기록할까요?','해당 수업에 참여했다고 가정합니다. 횟수를 추가로 차감하지 않습니다.','stamp:'+j,'출석 완료');
 if(a==='stamp'&&x.status==='예약 확정'){x.status='출석';return done('수강 이력에 출석을 기록했습니다.')}
 if(a==='vacancy'&&x.status==='대기'&&left())return confirmBox('빈자리에 등록할까요?','한 자리가 비었습니다. 예약으로 전환하면 수강권 1회가 차감됩니다.','replace:'+j,'예약으로 전환');
 if(a==='replace'&&x.status==='대기'&&left()){x.status='예약 확정';log(x,'대기 전환',-1);return done('예약이 확정되었습니다.')}
}

reset();draw();