(function(){
  if (window.__webinConvertLoaded) return;
  window.__webinConvertLoaded = true;

  var scriptEl = document.currentScript || document.querySelector('script[src*="webin-convert.js"]');
  var mode = (scriptEl && scriptEl.getAttribute('data-mode')) || 'showcase';
  var TRACK_URL = 'https://webinstudio.co.kr/demos/_track.php';
  var QUOTE_URL = 'https://webinstudio.co.kr/demos/_quick_quote.php';
  var KAKAO_URL = 'https://pf.kakao.com/_Uxkhvn/chat';
  var TEL_HREF = 'tel:01027891093';
  var PAGE_PATH = (location.pathname || '/') + (location.search ? '' : '');
  var UTM = (function(){
    try {
      var sp = new URLSearchParams(location.search);
      var parts = [];
      ['utm_source','utm_medium','utm_campaign','ref'].forEach(function(k){
        var v = sp.get(k); if (v) parts.push(k + '=' + v);
      });
      return parts.join('&');
    } catch(e){ return ''; }
  })();

  function track(ev, label) {
    try {
      var payload = JSON.stringify({
        ev: ev,
        p: PAGE_PATH,
        l: (label || '').slice(0, 140),
        r: (document.referrer || '').slice(0, 260),
        u: UTM,
        m: window.innerWidth <= 768 ? 1 : 0
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(TRACK_URL, new Blob([payload], {type: 'text/plain;charset=UTF-8'}));
      } else {
        fetch(TRACK_URL, {method: 'POST', body: payload, keepalive: true, mode: 'no-cors'}).catch(function(){});
      }
    } catch(e){}
  }

  // 1. Pageview & 50% scroll depth
  track('pv', document.title);
  var scrolled50 = false;
  window.addEventListener('scroll', function(){
    if (scrolled50) return;
    var h = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if ((window.scrollY / h) >= 0.45) {
      scrolled50 = true;
      track('scroll_50', document.title);
    }
  }, {passive: true});

  // Track clicks on demo cards, tel links, kakao links
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('pf.kakao.com') !== -1) track('kakao_click', PAGE_PATH);
    else if (href.indexOf('tel:') === 0) track('tel_click', PAGE_PATH);
    else if (mode === 'showcase' && (a.classList.contains('open-cta') || a.classList.contains('thumb-wrap') || a.closest('.card') || a.closest('.slide') || href.indexOf('preview/') !== -1 || href.indexOf('/v2027/') !== -1)) {
      var txt = (a.getAttribute('aria-label') || a.textContent || href).replace(/\s+/g, ' ').trim();
      track('demo_click', txt + ' | ' + href);
    }
  }, true);

  if (mode === 'track-only') return;

  // 2. Shared styles (scoped with #wc- prefix, zero impact on page CSS)
  var css = [
    '#wc-dock{position:fixed;right:18px;bottom:18px;z-index:99990;display:flex;align-items:center;gap:7px;padding:7px 9px;border-radius:999px;background:rgba(12,17,28,.94);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 16px 40px rgba(0,0,0,.38);font-family:Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;font-size:13px;line-height:1;letter-spacing:-.02em;color:#F8FAFC;max-width:calc(100vw - 24px);}',
    '#wc-dock a,#wc-dock button{display:inline-flex;align-items:center;justify-content:center;gap:5px;height:36px;padding:0 13px;border-radius:999px;border:0;cursor:pointer;font:700 12.5px/1 Pretendard,-apple-system,sans-serif;text-decoration:none;white-space:nowrap;transition:transform .16s ease,filter .16s ease,background .16s ease;}',
    '#wc-dock a:hover,#wc-dock button:hover{transform:translateY(-1px);filter:brightness(1.06);}',
    '#wc-dock .wc-kakao{background:#FEE500;color:#191600;}',
    '#wc-dock .wc-quote{background:#0054FE;color:#FFFFFF;}',
    '#wc-dock .wc-price{background:rgba(255,255,255,.1);color:#E2E8F0;border:1px solid rgba(255,255,255,.14);}',
    '#wc-dock .wc-tel{background:rgba(255,255,255,.07);color:#CBD5E1;padding:0 11px;font-weight:600;}',
    '#wc-dock .wc-close{background:transparent;color:#94A3B8;width:28px;height:28px;padding:0;font-size:15px;}',
    '#wc-dock.wc-mini{padding:5px 7px;gap:5px;}',
    '#wc-dock.wc-mini .wc-tag{font-size:11.5px;color:#CBD5E1;font-weight:600;padding:0 6px 0 8px;white-space:nowrap;}',
    '#wc-dock.wc-hidden{display:none!important;}',
    '.wc-backdrop{position:fixed;inset:0;z-index:99995;background:rgba(6,10,18,.72);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:16px;font-family:Pretendard,-apple-system,BlinkMacSystemFont,"Malgun Gothic",sans-serif;}',
    '.wc-backdrop.open{display:flex;}',
    '.wc-modal{width:100%;max-width:460px;background:#FFFFFF;color:#0F172A;border-radius:16px;overflow:hidden;box-shadow:0 28px 70px rgba(0,0,0,.45);word-break:keep-all;max-height:92vh;overflow-y:auto;}',
    '.wc-mhead{background:#0F172A;color:#FFFFFF;padding:18px 20px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;}',
    '.wc-mhead h3{margin:0;font-size:17px;font-weight:800;letter-spacing:-.025em;line-height:1.3;}',
    '.wc-mhead p{margin:5px 0 0;font-size:12.5px;color:#CBD5E1;line-height:1.45;}',
    '.wc-mx{background:rgba(255,255,255,.12);color:#FFFFFF;border:0;width:30px;height:30px;border-radius:8px;cursor:pointer;font-size:16px;flex-shrink:0;}',
    '.wc-mbody{padding:18px 20px 20px;}',
    '.wc-field{margin-bottom:12px;}',
    '.wc-field label{display:block;font-size:12px;font-weight:700;color:#334155;margin-bottom:5px;}',
    '.wc-field input,.wc-field select,.wc-field textarea{width:100%;box-sizing:border-box;border:1.2px solid #CBD5E1;border-radius:9px;padding:10px 12px;font:500 13.5px/1.4 Pretendard,-apple-system,sans-serif;color:#0F172A;background:#F8FAFC;outline:none;}',
    '.wc-field input:focus,.wc-field select:focus,.wc-field textarea:focus{border-color:#0054FE;background:#FFFFFF;}',
    '.wc-row2{display:grid;grid-template-columns:1fr 1fr;gap:10px;}',
    '.wc-submit{width:100%;height:44px;border:0;border-radius:10px;background:#0054FE;color:#FFFFFF;font:800 14px/1 Pretendard,-apple-system,sans-serif;cursor:pointer;margin-top:4px;}',
    '.wc-submit:disabled{opacity:.6;cursor:wait;}',
    '.wc-alt{display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:12px;border-top:1px solid #E2E8F0;font-size:12px;color:#475569;gap:8px;}',
    '.wc-alt a{color:#0054FE;font-weight:700;text-decoration:none;}',
    '.wc-status{margin-top:10px;padding:10px 12px;border-radius:9px;font-size:12.5px;font-weight:600;display:none;}',
    '.wc-status.ok{display:block;background:#ECFDF5;color:#065F46;border:1px solid #A7F3D0;}',
    '.wc-status.err{display:block;background:#FEF2F2;color:#991B1B;border:1px solid #FECACA;}',
    '.wc-tier{border:1px solid #E2E8F0;border-radius:11px;padding:11px 13px;margin-bottom:9px;background:#F8FAFC;}',
    '.wc-tier-top{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:4px;}',
    '.wc-tier-name{font-size:13.5px;font-weight:800;color:#0F172A;}',
    '.wc-tier-price{font-size:13.5px;font-weight:800;color:#0054FE;white-space:nowrap;}',
    '.wc-tier-desc{font-size:12px;color:#475569;line-height:1.45;margin:0;}',
    '.wc-trust{background:#EEF3FF;border:1px solid #C7D7FE;border-radius:10px;padding:10px 12px;font-size:12px;color:#1E293B;line-height:1.5;margin:10px 0 12px;}',
    '@media(max-width:680px){#wc-dock{left:10px;right:10px;bottom:10px;border-radius:14px;padding:6px 7px;gap:5px;justify-content:space-between;}#wc-dock a,#wc-dock button{flex:1;height:36px;padding:0 8px;font-size:11.5px;}#wc-dock .wc-tel,#wc-dock .wc-tag{display:none;}#wc-dock .wc-close{flex:0 0 26px;width:26px;}.wc-row2{grid-template-columns:1fr;}}'
  ].join('');
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  // Hide legacy #directDock so there is NEVER a duplicate floating bar
  var legacy = document.getElementById('directDock');
  if (legacy) legacy.style.display = 'none';

  // 3. Build Conversion Dock
  var dock = document.createElement('aside');
  dock.id = 'wc-dock';
  dock.setAttribute('aria-label', '웹인스튜디오 바로 상담');
  if (mode === 'imweb-preview') {
    dock.className = 'wc-mini';
    dock.innerHTML =
      '<span class="wc-tag">이 시안 맞춤 상담</span>' +
      '<a class="wc-kakao" href="' + KAKAO_URL + '" target="_blank" rel="noopener">카톡 1:1</a>' +
      '<button type="button" class="wc-quote" id="wc-open-quote">10초 견적</button>' +
      '<a class="wc-tel" href="' + TEL_HREF + '">010-2789-1093</a>' +
      '<button type="button" class="wc-close" id="wc-hide-dock" aria-label="상담 바 닫기">×</button>';
  } else {
    dock.innerHTML =
      '<a class="wc-kakao" href="' + KAKAO_URL + '" target="_blank" rel="noopener">카톡 1:1 상담</a>' +
      '<button type="button" class="wc-quote" id="wc-open-quote">10초 간편 견적</button>' +
      '<button type="button" class="wc-price" id="wc-open-price">표준 단가표</button>' +
      '<a class="wc-tel" href="' + TEL_HREF + '">010-2789-1093</a>';
  }
  document.body.appendChild(dock);

  // 4. Build 10-Second Quote Modal
  var qModal = document.createElement('div');
  qModal.className = 'wc-backdrop';
  qModal.id = 'wc-quote-modal';
  qModal.innerHTML =
    '<div class="wc-modal" role="dialog" aria-modal="true" aria-labelledby="wc-q-title">' +
      '<div class="wc-mhead">' +
        '<div><h3 id="wc-q-title">10초 간편 견적 문의</h3><p>KOSA 공식 SW사업자 · 12년 경력 대표 직접 회신(영업일 1시간 내)</p></div>' +
        '<button type="button" class="wc-mx" data-wc-close aria-label="닫기">×</button>' +
      '</div>' +
      '<div class="wc-mbody">' +
        '<form id="wc-q-form">' +
          '<div class="wc-row2">' +
            '<div class="wc-field"><label for="wc-company">성함 또는 회사명 *</label><input id="wc-company" name="company" required placeholder="예: 홍길동 / OO스튜디오"></div>' +
            '<div class="wc-field"><label for="wc-phone">연락처 *</label><input id="wc-phone" name="phone" type="tel" required placeholder="010-0000-0000"></div>' +
          '</div>' +
          '<div class="wc-row2">' +
            '<div class="wc-field"><label for="wc-type">제작 분야</label>' +
              '<select id="wc-type" name="project_type">' +
                '<option value="홈페이지·랜딩">홈페이지 · 랜딩페이지</option>' +
                '<option value="아임웹·카페24 커스텀">아임웹 · 카페24 커스텀</option>' +
                '<option value="ERP·CRM·예약시스템">맞춤 ERP · CRM · 예약</option>' +
                '<option value="3D·인터랙티브 웹">3D · 인터랙티브 웹</option>' +
                '<option value="대행사 화이트라벨 협업">대행사 화이트라벨 협업</option>' +
                '<option value="수정·유지보수">기존 사이트 수정 · 유지보수</option>' +
              '</select></div>' +
            '<div class="wc-field"><label for="wc-budget">예상 예산</label>' +
              '<select id="wc-budget" name="budget">' +
                '<option value="30~60만 원(입문/수정)">30~60만 원 (입문/수정)</option>' +
                '<option value="90~180만 원(기업/병원)" selected>90~180만 원 (기업/병원)</option>' +
                '<option value="200~400만 원(맞춤/쇼핑몰)">200~400만 원 (맞춤/쇼핑몰)</option>' +
                '<option value="500만 원 이상(ERP/앱)">500만 원 이상 (ERP/앱)</option>' +
                '<option value="미정(견적 상담 희망)">미정 (적정 견적 추천)</option>' +
              '</select></div>' +
          '</div>' +
          '<div class="wc-field"><label for="wc-msg">필요한 내용 (선택)</label><textarea id="wc-msg" name="message" rows="3" placeholder="참고 사이트나 원하시는 기능, 희망 오픈 일정을 편하게 적어주세요."></textarea></div>' +
          '<button type="submit" class="wc-submit" id="wc-q-btn">무료 견적·시안 방향 받아보기</button>' +
          '<div class="wc-status" id="wc-q-status"></div>' +
        '</form>' +
        '<div class="wc-alt">' +
          '<span>바로 채팅이 편하신가요?</span>' +
          '<a href="' + KAKAO_URL + '" target="_blank" rel="noopener">카카오톡 1:1 상담 바로가기 ↗</a>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(qModal);

  // 5. Build Transparent Price Guide Modal
  var pModal = document.createElement('div');
  pModal.className = 'wc-backdrop';
  pModal.id = 'wc-price-modal';
  pModal.innerHTML =
    '<div class="wc-modal" role="dialog" aria-modal="true" aria-labelledby="wc-p-title">' +
      '<div class="wc-mhead">' +
        '<div><h3 id="wc-p-title">웹인스튜디오 표준 제작 단가표</h3><p>VAT 별도 · 전자세금계산서 100% 발행 · 재하청 없는 대표 직접 개발</p></div>' +
        '<button type="button" class="wc-mx" data-wc-close aria-label="닫기">×</button>' +
      '</div>' +
      '<div class="wc-mbody">' +
        '<div class="wc-tier"><div class="wc-tier-top"><span class="wc-tier-name">입문 랜딩 · 기존 사이트 수정</span><span class="wc-tier-price">29만 ~ 60만 원</span></div><p class="wc-tier-desc">1페이지 원페이지 랜딩, 모바일 깨짐 보완, 속도·오류 긴급 수정, 섹션 추가 (3~5일)</p></div>' +
        '<div class="wc-tier"><div class="wc-tier-top"><span class="wc-tier-name">기업 · 병원 · 브랜드 반응형 웹</span><span class="wc-tier-price">90만 ~ 180만 원</span></div><p class="wc-tier-desc">PC·모바일 풀 반응형 5~8메뉴, 문의·예약 연동, 기본 SEO, 관리자 매뉴얼 (7~14일)</p></div>' +
        '<div class="wc-tier"><div class="wc-tier-top"><span class="wc-tier-name">아임웹 · 카페24 커스텀 자사몰</span><span class="wc-tier-price">90만 ~ 250만 원</span></div><p class="wc-tier-desc">디자인 커스텀 코드, PG/간편결제, 맞춤 견적·시뮬레이터 위젯, 상품 구조 세팅 (10~18일)</p></div>' +
        '<div class="wc-tier"><div class="wc-tier-top"><span class="wc-tier-name">맞춤 ERP · 예약시스템 · 실시간 3D 웹</span><span class="wc-tier-price">250만 ~ 500만 원+</span></div><p class="wc-tier-desc">관리자 대시보드·정산·권한 관리, DB·알림톡 연동, WebGL2 실시간 3D 인터랙션 (2~4주)</p></div>' +
        '<div class="wc-trust"><strong>거래 안심 조건</strong><br>· KOSA 등록 SW사업자 (145-65-00656) · 착수 50% / 검수 완료 후 잔금 50%<br>· 착수 전 핵심 화면 방향 사전 확인 · 오픈 후 30일 무상 하자보수</div>' +
        '<div class="wc-row2">' +
          '<button type="button" class="wc-submit" id="wc-price-to-quote" style="margin-top:0">10초 견적 신청</button>' +
          '<a href="' + KAKAO_URL + '" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;height:44px;border-radius:10px;background:#FEE500;color:#191600;font:800 13.5px/1 Pretendard,sans-serif;text-decoration:none;">카톡 1:1 상담</a>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(pModal);

  function openM(el, evName) {
    el.classList.add('open');
    track(evName, PAGE_PATH);
  }
  function closeAll() {
    qModal.classList.remove('open');
    pModal.classList.remove('open');
  }

  var btnQ = document.getElementById('wc-open-quote');
  if (btnQ) btnQ.onclick = function(){ openM(qModal, 'modal_open'); };
  var btnP = document.getElementById('wc-open-price');
  if (btnP) btnP.onclick = function(){ openM(pModal, 'price_open'); };
  var btnHide = document.getElementById('wc-hide-dock');
  if (btnHide) btnHide.onclick = function(){ dock.classList.add('wc-hidden'); };
  var btnP2Q = document.getElementById('wc-price-to-quote');
  if (btnP2Q) btnP2Q.onclick = function(){ pModal.classList.remove('open'); openM(qModal, 'modal_open'); };

  [qModal, pModal].forEach(function(m){
    m.addEventListener('click', function(e){
      if (e.target === m || (e.target.hasAttribute && e.target.hasAttribute('data-wc-close'))) closeAll();
    });
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeAll(); });

  var form = document.getElementById('wc-q-form');
  var statusBox = document.getElementById('wc-q-status');
  var submitBtn = document.getElementById('wc-q-btn');
  if (form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      submitBtn.disabled = true;
      submitBtn.textContent = '전송 중...';
      statusBox.className = 'wc-status';
      var payload = {
        company: form.company.value.trim(),
        phone: form.phone.value.trim(),
        project_type: form.project_type.value,
        budget: form.budget.value,
        message: form.message.value.trim(),
        page: location.href
      };
      track('quote_submit', payload.project_type + ' | ' + payload.budget);
      fetch(QUOTE_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload)
      }).then(function(r){ return r.json(); }).then(function(res){
        if (res && res.ok) {
          statusBox.className = 'wc-status ok';
          statusBox.textContent = res.msg || '접수되었습니다. 빠르게 연락드리겠습니다.';
          form.reset();
        } else {
          statusBox.className = 'wc-status err';
          statusBox.textContent = (res && res.msg) || '전송 중 오류가 발생했습니다. 카카오톡으로 문의해 주세요.';
        }
      }).catch(function(){
        statusBox.className = 'wc-status err';
        statusBox.textContent = '네트워크 오류입니다. 카카오톡 또는 010-2789-1093으로 바로 연락해 주세요.';
      }).finally(function(){
        submitBtn.disabled = false;
        submitBtn.textContent = '무료 견적·시안 방향 받아보기';
      });
    });
  }
})();
