(() => {
  'use strict';
  if (self !== top) return;
  const script = document.currentScript;
  const [key, name, hint, brief, extra] = JSON.parse(script.dataset.webin);
  const compact = !!document.querySelector('.toolbox .tools > span');
  const rally = key === 'RALLY';
  const core = ['RALLY','CRM','ERP'].includes(key);
  const parent = core ? '../index.html' : '../../index.html';
  const host = document.createElement('webin-inquiry');
  const style = document.createElement('style');
  style.textContent = '@media print{webin-inquiry{display:none!important}}'+
    (key === 'ROUTE' ? '@media(min-width:871px){.console{height:calc(100dvh - 120px)}}' : '');
  document.head.append(style);
  const shade = host.attachShadow({mode:'open'});
  const icon = (path,w=18)=>'<svg width="'+w+'" height="'+w+'" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
  const back = icon('M19 12H5m6-6-6 6 6 6',16);
  const bubble = icon('M21 12a9 9 0 0 1-9 9c-1.5 0-3-.4-4.3-1.1L3 21l1.2-4.7A9 9 0 1 1 21 12ZM8 10h8m-8 4h5',17);
  const copy = icon('M8 8h12v13H8zM4 16H3V3h12v1');
  const ok = icon('m4 12 5 5 11-11');
  const close = icon('m6 6 12 12M6 18 18 6',21);
  shade.innerHTML = `<style>
:host{display:block;margin-inline-start:var(--rail,0px);font:inherit;position:relative;isolation:isolate;letter-spacing:-.02em}
*{box-sizing:border-box}a,button{color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;touch-action:manipulation}
button{border:0;background:transparent;padding:0}
:focus-visible{outline:3px solid #238cff;outline-offset:2px;border-radius:6px}
.row{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:0 clamp(18px,4.7vw,96px);background:#142b24;color:#fff;min-height:48px;font-size:14px;font-weight:660;line-height:1.3}
.row a{min-height:42px}.row span{font-size:13px;color:#e1eee8;font-weight:530}.row button{font-weight:730;min-height:42px;white-space:nowrap;color:#c5f9da}.row a:hover,.row button:hover{text-decoration:underline;text-underline-offset:4px}
:host([short]){margin:0;display:inline-flex;min-width:0}
:host([short]) .row{color:inherit;background:transparent;min-height:36px;font-size:13px;padding:0;gap:16px}
:host([short]) .row button{min-height:38px;color:inherit;font-weight:740}
:host([short]) .row span,:host([short][tools]) .row a{display:none}
:host([short]) a{min-height:38px}
dialog{border:0;box-shadow:0 20px 80px #0b1f1840;background:white;color:#142b24;text-align:left;padding:30px;margin:auto;max-width:min(488px,calc(100vw - 28px));width:100%;max-height:calc(100dvh - 40px);border-radius:16px;font-size:16px;line-height:1.55;word-break:keep-all;letter-spacing:-.025em;scrollbar-color:#97af9f #f1f5f1}
dialog::backdrop{background:#0a1716a6}
h2{font-size:24px;font-weight:780;line-height:1.25;margin:0 30px 8px 0;letter-spacing:-.035em}
p{margin:0}#hide{position:absolute;right:14px;top:15px;width:44px;height:44px;color:#334c42;border-radius:12px}
#hide:hover{background:#eaf3ee}
.sub{font-size:14px;color:#52655b;font-weight:520}
blockquote{margin:21px 0 13px;padding:18px 0;border-block:1px solid #cfddd5;font-weight:650;white-space:pre-line;user-select:text;-webkit-user-select:text;font-size:18px;line-height:1.6}
label{display:flex;align-items:center;gap:9px;min-height:42px;font-size:15px;cursor:pointer;font-weight:600}
input{accent-color:#075c43;width:19px;height:19px;margin:0}
#copy{margin:14px 0 11px;min-height:50px;background:#075c43;color:white;width:100%;font-size:16px;font-weight:720;border-radius:11px}
#copy:hover{background:#094634}#copy:active{background:#102f25}
#info{font-size:14px;color:#41594e;min-height:1.55em;font-weight:530}
#info[data-ok]{color:#056347;font-weight:690}svg{flex-shrink:0}::selection{background:#c7f2dd;color:#112e22}
@media(max-width:680px){.row{min-height:46px;font-size:13px;padding-inline:16px;gap:8px}.row span{display:none}.row button,.row a{min-height:44px}dialog{padding:23px 20px 22px}h2{font-size:21px}blockquote{font-size:17px;margin-top:15px}#hide{right:8px;top:11px}}
@media(max-width:360px){:host([short]) .row button{font-size:12px;gap:4px}:host([short]) button svg{display:none}dialog{padding-inline:16px}h2{font-size:20px}}
@media(prefers-reduced-motion:no-preference){dialog[open]{animation:unfold .2s cubic-bezier(.16,1,.3,1)}@keyframes unfold{from{clip-path:inset(0 0 10% round 16px);opacity:.45}to{clip-path:inset(0 round 16px);opacity:1}}}
</style>
<div class="row"><a href="${parent}">${back}전체 체험실</a><span></span><button type="button" aria-haspopup="dialog" aria-controls="sheet" id="ask">${bubble}${compact?'문의 예시':'문의 예시 보기'}</button></div>
<dialog id="sheet" aria-labelledby="title" aria-describedby="sub">
  <button type="button" id="hide" aria-label="닫고 체험 계속하기">${close}</button>
  <h2 id="title"></h2>
  <p class="sub" id="sub">아래 문장을 복사해 문의창에 붙여 넣고, 내 업무에 맞게 바꿔 보세요.</p>
  <blockquote tabindex="-1" id="text"></blockquote>
  <label><input type="checkbox" id="detail">세부 기능도 함께 문의하기</label>
  <button type="button" id="copy" autofocus>${copy}문의 문장 복사</button>
  <p id="info" role="status" aria-live="polite"></p>
</dialog>`;
  const find = id=>shade.getElementById(id);
  const info = find('info'), text=find('text'), btn=find('copy'), more=find('detail'), sheet=find('sheet');
  shade.querySelector('.row span').textContent = hint;
  find('title').textContent = name+' 문의 예시';
  let serial=0;
  function refresh(){
    serial++;
    text.textContent=brief+(more.checked?' '+extra:'');
    btn.innerHTML=copy+'문의 문장 복사';
    info.textContent='자동으로 전송되지 않습니다.';
    info.removeAttribute('data-ok');
  }
  more.onchange=refresh;
  find('ask').onclick=()=>{refresh();sheet.showModal();sheet.scrollTop=0};
  find('hide').onclick=()=>sheet.close();
  sheet.onclose=()=>{serial++;find('ask').focus({preventScroll:true})};
  sheet.onclick=e=>{if(e.target!==sheet)return;const b=sheet.getBoundingClientRect();if(e.clientX<b.left||e.clientY<b.top||e.clientX>b.right||e.clientY>b.bottom)sheet.close()};
  btn.onclick=async()=>{
    const stamp=++serial;
    try{
      await navigator.clipboard.writeText(text.textContent);
      if(stamp!==serial)return;
      info.setAttribute('data-ok','');
      info.textContent='복사했습니다. 상담할 곳의 문의창에 붙여 넣어 주세요.';
      btn.innerHTML=ok+'복사 완료';
    }catch{
      if(stamp!==serial)return;
      const range=document.createRange();range.selectNodeContents(text);
      text.focus({preventScroll:true});
      const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
      info.textContent='문장을 길게 눌러 복사하거나 Ctrl+C 또는 ⌘C를 눌러 주세요.';
    }
  };
  if(compact){
    host.setAttribute('tools','');host.setAttribute('short','');
    document.querySelector('.toolbox .tools > span').replaceWith(host);
  }else if(rally){
    const desktop=matchMedia('(min-width:850px)');
    const strip=document.querySelector('.r-preview');
    const previous=strip.querySelector('span');
    const place=()=>{
      host.toggleAttribute('short',desktop.matches);
      previous.hidden=desktop.matches;
      if(desktop.matches)strip.prepend(host);else document.body.prepend(host);
    };
    place();desktop.addEventListener('change',place);
  }else document.body.prepend(host);
})();
