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



const classes=[['Yellow A','파닉스 기초','14:00',180000],['Blue B','리딩 입문','15:30',220000],['Green C','스토리 회화','17:00',240000]];
const labels=['미확인','출석','지각','결석'],methods=['카드','계좌 이체','현금'];
let room,tab,date,data,events,method,filter;
function reset(){
 room=0;tab=0;date=0;filter=0;events=[];method=0;
 data='이서아 김도윤 오다인 최서준 윤봄 박민지 우지후 권하온 송시우 한예린 백가람 최율 임서희 이재이 최도하 김리안 정연우 유로아 김별 장하준 나예원 이수아 오여름 조이현'.split(' ').map((name,j)=>({name,j,r:Math.floor(j/8),att:[j%4===1?2:1,1,(j%8)<3?0:(j%8===5?2:1)],paid:j%4===0?0:j%4===2?100000:classes[Math.floor(j/8)][3]}));
}
const group=()=>data.filter(x=>x.r===room);
const status=x=>x.att[date+2];
const remain=x=>classes[x.r][3]-x.paid;
const money=()=>group().reduce((n,x)=>n+remain(x),0);
const attended=()=>group().filter(x=>[1,2].includes(status(x))).length;
const avatar=x=>`<span class="avatar c${x.j%4}">${e(x.name.length>1?x.name.slice(1,2):x.name)}</span>`;
const entry=(x,label,c)=>events.unshift({id:x.j,name:x.name,label,c,room:x.r,order:events.length+1});
function row(x){
 const state=status(x),n=remain(x);
 return `<div class="student">${b('profile:'+x.j,avatar(x)+'<b>'+e(x.name)+'</b>'+i('next',13),'identity')}
 ${tab===0?`<div class="marks">${[1,2,3].map(k=>b('mark:'+x.j+':'+k,labels[k],'mk mk'+k+on(k===state),pressed(k===state)+' aria-label="'+e(x.name)+' '+labels[k]+'"')).join('')}</div><span class="status s${state}">${labels[state]}</span>`:
 `<div class="money"><span>수납 ${won(x.paid)}</span><b>${n?won(n)+' 남음':'납부 완료'}</b></div>${b(n?'pay:'+x.j:'profile:'+x.j,n?'수납 등록':'상세 보기',n?'main':'soft')}`}</div>`
}
function journal(entries){
 return entries.length?entries.map((val,j)=>`<div class="event"><div><small>${classes[val.room][0]} · 기록 ${String(val.order).padStart(2,'0')}</small><h3>${e(val.name)}</h3></div><b>${e(val.label)}</b>${val.c&&!val.cancelled?b('undo:'+events.indexOf(val),'수납 취소','link'):val.cancelled?'<small>취소됨</small>':''}</div>`).join(''):empty('기록이 없습니다. 출석이나 수납을 등록해 보세요.')
}
function progress(list){
 const tuition=classes[room][3]*list.length,received=tuition-money();
 const settled=tab===1;
 const counts=[1,2,3,0].map(k=>list.filter(x=>status(x)===k).length);
 const paid=[received,tuition-received],total=settled?tuition:list.length;
 const segments=(settled?paid:counts).map((n,k)=>n?`<i class="mark${k}" style="flex:${n}"></i>`:'').join('');
 const summary=settled?'수납률 '+Math.round(100*received/tuition)+'%':(counts[3]?'확인 '+(total-counts[3])+' / '+total+'명':'모두 확인');
 const legends=settled?['수납 '+won(received),'미수 '+won(money())]:[1,2,3,0].map((k,j)=>labels[k]+' '+counts[j]);
 return `<div class="progress${on(settled,'paid')}" aria-live="polite"><div class="spread"><b>${summary}</b><div class="keys">${legends.map((label,j)=>`<span><i class="mark${j}"></i>${label}</span>`).join('')}</div></div><div class="track" aria-hidden="true">${segments}</div></div>`;
}
function page(){
 const cl=classes[room],list=group();
 const filtered=filter?list.filter(x=>tab===0?status(x)===0:remain(x)>0):list;
 const absent=list.filter(x=>status(x)===3).length;
 const open=list.filter(x=>!status(x)).length;
 return `<div class="wrap">
 <header class="spread"><div class="brand">owl<span>club</span><i>.</i></div><div class="staff">${i('user',17)} 민아 선생님</div></header>
 <div class="board"><aside><h2>우리 반</h2>${classes.map(([t,k,h],j)=>b('class:'+j,`<i></i><div><b>${t}</b><small>${k} · ${h}</small></div>`,'class c'+j+on(room===j),pressed(room===j))).join('')}
 ${b('add',i('plus')+'원생 등록','add')}</aside>
 <section><div class="hero c${room}"><img src="owl.webp" alt="책을 읽는 부엉이 캐릭터"><div><span>OWL CLUB &nbsp; / &nbsp; 어린이 영어학원</span><h1>${cl[0]} <small>${cl[1]} · ${cl[2]}</small></h1>
 <div class="facts"><div>등원<b>${attended()}명 <small>/ ${list.length}명</small></b></div><div>결석<b>${absent}명</b></div>${b('unpaid','이번 달 미수금 '+i('up',14)+'<b>'+won(money())+'</b>','debt')}</div></div></div>
 <nav>${['출석부','수납 관리','변경 기록'].map((s,j)=>b('tab:'+j,s,on(j===tab),pressed(j===tab))).join('')}</nav>
 <div class="paper"><div class="spread head">${tab===0?`<div class="date">${b('day:'+(date-1),i('prev'),'round',disabled(date===-2)+' aria-label="전날"')}<b>${md(date)}</b>${b('day:'+(date+1),i('next'),'round',disabled(!date)+' aria-label="다음 날"')}</div>${b('all',i('check',16)+(open?'미확인 '+open+'명 출석':'확인 완료'),'main',disabled(!open))}`:
 tab===1?`<h2>${dateAt(0).getMonth()+1}월 수강료</h2><span>1인당 ${won(cl[3])}</span>`:`<h2>이번 체험 기록</h2><span>최신순</span>`}</div>
 ${tab!==2?`${progress(list)}<div class="spread intro"><b>원생 ${filtered.length}명</b>${b('filter',(filter?'전체 보기':tab===0?'미확인만 보기':'미수납만 보기')+' '+i('list',15),'link',pressed(filter))}</div>
 ${filtered.length?filtered.map(row).join(''):empty('해당하는 원생이 없습니다.')}
 <p class="tiny">${tab===0?'지각도 등원 인원에 포함합니다. 선택한 항목을 다시 누르면 미확인으로 돌아갑니다.':'체험용 장부입니다. 실제 결제와 안내 문자는 발생하지 않습니다.'}</p>`:journal(events.filter(x=>x.room===room))}
 </div></section></div></div>`;
}
function record(x,k){const before=status(x);x.att[date+2]=k;entry(x,md(date)+' · '+labels[before]+' → '+labels[k])}
function pay(x){
 panel(e(x.name)+' · 수납 등록',pair('등록 반',classes[x.r][0])+pair('남은 수강료',won(remain(x)))+sec('이번 수납액 (원)',`<input id="amount" type="number" inputmode="numeric" class="input" aria-label="수납액" min="1" max="${remain(x)}" step="1" value="${remain(x)}">`)+sec('수납 방법','<div class="ways">'+methods.map((z,k)=>b('method:'+k,z,on(k===method),pressed(k===method))).join('')+'</div>')+'<div id="remaining" aria-live="polite">기록 후 미수금 0원</div><p id="error" role="alert"></p>'+b('save:'+x.j,'장부에 수납 기록','main wide')+'<p class="tiny">모의 수납이며 실제 결제되지 않습니다.</p>');
 $('#amount').addEventListener('input',ev=>{
  const n=Number(ev.target.value),valid=Number.isSafeInteger(n)&&n>0&&n<=remain(x);
  $('#remaining').textContent=valid?'기록 후 미수금 '+won(remain(x)-n):'';
  $('#error').textContent=valid?'':'1원부터 '+won(remain(x))+'까지 정수로 입력하세요.';
 })
}
function act(op,v,w){
 const j=Number(v),x=data[j];
 if(op==='class'){room=j;filter=0;return draw()}
 if(op==='tab'){tab=j;filter=0;return draw()}
 if(op==='unpaid'){tab=1;filter=money()>0;return draw()}
 if(op==='filter'){filter=!filter;return draw()}
 if(op==='day'){date=j;return draw()}
 if(op==='mark'){record(x,status(x)===+w?0:+w);return draw()}
 if(op==='all')return confirmBox('미확인 원생을 출석 처리할까요?',md(date)+' '+classes[room][0]+'반의 출석·지각·결석 기록은 그대로 둡니다.','batch','출석 처리');
 if(op==='batch'){group().filter(y=>!status(y)).forEach(y=>record(y,1));filter=0;return done('출석을 기록했습니다.')}
 if(op==='profile'){
  return panel(e(x.name)+' · 원생 카드',pair('소속',classes[x.r][0])+pair('이번 달 수강료',won(classes[x.r][3]))+pair('수납 누계',won(x.paid))+pair('미수금',won(remain(x)))+(remain(x)?b('pay:'+j,'수납 등록','main wide'):'')+'<h3 class="past">최근 출석</h3>'+x.att.map((k,i)=>pair(md(i-2),labels[k])).join('')+'<h3 class="past">변경 기록</h3>'+journal(events.filter(l=>l.id===j)))
 }
 if(op==='pay'){method=0;return pay(x)}
 if(op==='method'){method=j;document.querySelectorAll('.ways button').forEach((el,n)=>{el.className=on(n===j);el.setAttribute('aria-pressed',String(n===j))});return}
 if(op==='save'){const amt=Number($('#amount').value);if(!Number.isSafeInteger(amt)||amt<=0||amt>remain(x))return $('#error').textContent='1원부터 '+won(remain(x))+'까지 정수로 입력하세요.';
 x.paid+=amt;entry(x,methods[method]+' · '+won(amt)+' 수납',amt);return done('수납 내역을 등록했습니다.')}
 if(op==='undo'){const z=events[j];return confirmBox('수납 기록을 취소할까요?',e(z.name)+' 원생의 미수금에 '+won(z.c)+'을 다시 더합니다.','reverse:'+j,'수납 취소')}
 if(op==='reverse'){const z=events[j];if(z.cancelled||!z.c)return;z.cancelled=true;data[z.id].paid-=z.c;entry(data[z.id],won(z.c)+' 수납 취소');return done('수납을 취소했습니다.')}
 if(op==='add')return panel('원생 등록',pair('등록 반',classes[room][0])+pair('월 수강료',won(classes[room][3]))+sec('가상 이름','<input class="input" id="name" aria-label="가상 이름" placeholder="예시 이름을 입력하세요" maxlength="9">')+'<p id="error" role="alert"></p>'+b('create','원생 등록','main wide')+'<p class="tiny">가상 이름만 입력하세요. 실제 개인정보는 입력하지 마세요.</p>');
 if(op==='create'){let name=$('#name').value.trim();if(!name||group().some(x=>x.name===name))return $('#error').textContent='반에 등록되지 않은 이름을 입력하세요.';const t={name,j:data.length,r:room,att:[0,0,0],paid:0};data.push(t);entry(t,'원생 등록');filter=0;return done('원생을 등록했습니다.')}
}

reset();draw();