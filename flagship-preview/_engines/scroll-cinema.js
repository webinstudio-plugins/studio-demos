"use strict";(()=>{function p(o,t,e){return Math.max(t,Math.min(e,o))}function u(o,t,e){let i=p((e-o)/(t-o),0,1);return i*i*(3-2*i)}var g=class{constructor(t,e){this.loadedCount=0;this.targetProgress=0;this.currentProgress=0;this.lastDrawnIndex=-1;this.chapterEls=[];this.barFill=null;this.counterEl=null;this.loaderEl=null;this.hintEl=null;this.autoPlayBtn=null;this.autoPlaying=!1;this.autoPlayRaf=0;this.dpr=1;this.cssW=0;this.cssH=0;this.root=t,this.cfg=e,this.frames=new Array(e.frameCount).fill(null),this.loaded=new Array(e.frameCount).fill(!1),this.mountDOM(),this.canvas=this.root.querySelector("canvas.wc-canvas");let i=this.canvas.getContext("2d",{alpha:!1});if(!i)throw new Error("Canvas 2D context unavailable");this.ctx=i,this.resize(),window.addEventListener("resize",()=>this.resize(),{passive:!0}),this.preloadProgressive(),this.bindInteractions(),this.loop()}mountDOM(){let t=this.cfg.heightVh??310;this.root.style.position="relative",this.root.style.height=`${t}vh`,this.root.style.background=this.cfg.bg||"#08080a",this.root.style.setProperty("--wc-accent",this.cfg.accent||"#ff5428");let e=this.cfg.chapters.map((i,r)=>`
          <div class="wc-chapter ${`wc-align-${i.align||"left"}`}" data-ch="${r}" style="opacity:${r===0?1:0}">
            <span class="wc-kicker">${i.kicker}</span>
            <h2 class="wc-title">${i.title}</h2>
            <p class="wc-desc">${i.desc}</p>
          </div>
        `).join("");this.root.innerHTML=`
      <div class="wc-sticky">
        <canvas class="wc-canvas" aria-label="${this.cfg.eyebrow||"\uC2A4\uD06C\uB864 \uC2DC\uB124\uB9C8 \uC778\uD130\uB799\uC158"}"></canvas>
        <div class="wc-vignette" aria-hidden="true"></div>
        <div class="wc-top-meta">
          <span class="wc-pill"><span class="wc-dot"></span>${this.cfg.eyebrow||"SCROLL CINEMA \xB7 1:1 SCRUB"}</span>
          <span class="wc-loader" aria-live="polite">LOADING 0%</span>
        </div>
        <div class="wc-chapters">${e}</div>
        <div class="wc-hud">
          <div class="wc-scroll-hint">
            <span class="wc-wheel"></span>
            <span>\uB9C8\uC6B0\uC2A4 \uD720\uC744 \uCC9C\uCC9C\uD788 \uB0B4\uB824 \uC7A5\uBA74\uC744 \uC9C1\uC811 \uC81C\uC5B4\uD558\uC138\uC694</span>
          </div>
          <div class="wc-controls">
            <button type="button" class="wc-autoplay" aria-pressed="false">\u25B6 \uC790\uB3D9 \uC2A4\uD06C\uB864 \uAC10\uC0C1</button>
            <span class="wc-counter">FRAME 001 / ${String(this.cfg.frameCount).padStart(3,"0")}</span>
          </div>
          <div class="wc-track" role="slider" aria-label="\uC2DC\uB124\uB9C8 \uD0C0\uC784\uB77C\uC778" tabindex="0">
            <div class="wc-fill"></div>
          </div>
        </div>
      </div>
    `,this.chapterEls=Array.from(this.root.querySelectorAll(".wc-chapter")),this.barFill=this.root.querySelector(".wc-fill"),this.counterEl=this.root.querySelector(".wc-counter"),this.loaderEl=this.root.querySelector(".wc-loader"),this.hintEl=this.root.querySelector(".wc-scroll-hint"),this.autoPlayBtn=this.root.querySelector(".wc-autoplay")}resize(){let e=this.root.querySelector(".wc-sticky").getBoundingClientRect();this.dpr=Math.min(window.devicePixelRatio||1,2),this.cssW=Math.max(1,Math.round(e.width)),this.cssH=Math.max(1,Math.round(e.height)),this.canvas.width=Math.round(this.cssW*this.dpr),this.canvas.height=Math.round(this.cssH*this.dpr),this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0),this.lastDrawnIndex=-1,this.drawBestFrame(this.currentProgress)}frameUrl(t){let e=String(t+1).padStart(3,"0");return`${this.cfg.framesDir.replace(/\/$/,"")}/f_${e}.webp`}preloadProgressive(){let t=this.cfg.frameCount,e=[0,t-1];for(let a=4;a<t-1;a+=4)e.push(a);let i=new Set(e),r=[];for(let a=0;a<t;a++)i.has(a)||r.push(a);let s=[...e,...r],n=0,c=6,d=()=>{if(n>=s.length)return;let a=s[n++],l=new Image;l.decoding="async",a===0&&(l.fetchPriority="high"),l.onload=()=>{if(this.frames[a]=l,this.loaded[a]=!0,this.loadedCount++,this.loaderEl){let h=Math.round(this.loadedCount/t*100);h>=100?(this.loaderEl.textContent=`${t}F READY \xB7 60FPS`,this.loaderEl.classList.add("is-ready")):this.loaderEl.textContent=`BUFFER ${h}%`}(a===0||Math.abs(a-Math.round(this.currentProgress*(t-1)))<=2)&&(this.lastDrawnIndex=-1,this.drawBestFrame(this.currentProgress)),d()},l.onerror=()=>{d()},l.src=this.frameUrl(a)};for(let a=0;a<c;a++)d()}findNearestLoaded(t){if(this.loaded[t])return t;let e=this.cfg.frameCount;for(let i=1;i<e;i++){if(t-i>=0&&this.loaded[t-i])return t-i;if(t+i<e&&this.loaded[t+i])return t+i}return-1}drawBestFrame(t){let e=p(Math.round(t*(this.cfg.frameCount-1)),0,this.cfg.frameCount-1),i=this.findNearestLoaded(e);if(i<0||i===this.lastDrawnIndex)return;let r=this.frames[i];if(!r||!r.naturalWidth)return;this.lastDrawnIndex=i;let s=this.cssW,n=this.cssH,c=r.naturalWidth,d=r.naturalHeight,a=Math.max(s/c,n/d),l=c*a,h=d*a,w=(s-l)*.5,m=(n-h)*.5;this.ctx.drawImage(r,w,m,l,h)}updateScrollProgress(){let t=this.root.getBoundingClientRect(),e=Math.max(1,t.height-window.innerHeight);this.targetProgress=p(-t.top/e,0,1)}updateOverlay(t){let e=this.cfg.frameCount,i=p(Math.round(t*(e-1))+1,1,e);if(this.barFill&&(this.barFill.style.transform=`scaleX(${t.toFixed(4)})`),this.counterEl&&(this.counterEl.textContent=`FRAME ${String(i).padStart(3,"0")} / ${String(e).padStart(3,"0")}`),this.hintEl){let r=1-u(.02,.14,t);this.hintEl.style.opacity=r.toFixed(3),this.hintEl.style.pointerEvents=r<.05?"none":"auto"}this.cfg.chapters.forEach((r,s)=>{let n=this.chapterEls[s];if(!n)return;let c=s===0&&r.start<=.01?1:u(r.start-.05,r.start+.06,t),d=s===this.cfg.chapters.length-1&&r.end>=.99?1:1-u(r.end-.06,r.end+.04,t),a=p(c*d,0,1),l=(r.start+r.end)*.5,h=p((t-l)*-26,-18,18);n.style.opacity=a.toFixed(3),n.style.transform=`translate3d(0, ${h.toFixed(1)}px, 0)`,n.style.visibility=a<.01?"hidden":"visible"})}bindInteractions(){let t=this.root.querySelector(".wc-track");if(t){let e=i=>{let r=t.getBoundingClientRect(),s=p((i-r.left)/Math.max(1,r.width),0,1),n=this.root.getBoundingClientRect().top+window.scrollY,c=Math.max(1,this.root.offsetHeight-window.innerHeight);window.scrollTo({top:n+s*c,behavior:"smooth"})};t.addEventListener("click",i=>e(i.clientX))}this.autoPlayBtn&&this.autoPlayBtn.addEventListener("click",()=>{if(this.autoPlaying){this.stopAutoPlay();return}this.autoPlaying=!0,this.autoPlayBtn.setAttribute("aria-pressed","true"),this.autoPlayBtn.textContent="\u23F8 \uC790\uB3D9 \uAC10\uC0C1 \uC815\uC9C0";let e=this.root.getBoundingClientRect().top+window.scrollY,i=Math.max(1,this.root.offsetHeight-window.innerHeight),r=this.targetProgress>.96?0:this.targetProgress;r===0&&window.scrollTo(0,e);let s=r,n=performance.now(),c=()=>this.stopAutoPlay();window.addEventListener("wheel",c,{once:!0,passive:!0}),window.addEventListener("touchstart",c,{once:!0,passive:!0});let d=a=>{if(!this.autoPlaying)return;let l=Math.min(.05,(a-n)/1e3);if(n=a,s+=l/6.2,s>=1){window.scrollTo(0,e+i),this.stopAutoPlay();return}window.scrollTo(0,e+s*i),this.autoPlayRaf=requestAnimationFrame(d)};this.autoPlayRaf=requestAnimationFrame(d)})}stopAutoPlay(){this.autoPlaying=!1,this.autoPlayRaf&&cancelAnimationFrame(this.autoPlayRaf),this.autoPlayBtn&&(this.autoPlayBtn.setAttribute("aria-pressed","false"),this.autoPlayBtn.textContent="\u25B6 \uC790\uB3D9 \uC2A4\uD06C\uB864 \uAC10\uC0C1")}loop(){let t=()=>{this.updateScrollProgress();let e=this.targetProgress-this.currentProgress;Math.abs(e)>25e-5?this.currentProgress+=e*.18:this.currentProgress=this.targetProgress,this.drawBestFrame(this.currentProgress),this.updateOverlay(this.currentProgress),requestAnimationFrame(t)};requestAnimationFrame(t)}};function v(){if(document.getElementById("webin-scroll-cinema-css"))return;let o=document.createElement("style");o.id="webin-scroll-cinema-css",o.textContent=`
    .wc-cinema-stage {
      width: 100%;
      margin: 0;
      padding: 0;
      z-index: 2;
      isolation: isolate;
      font-family: 'Pretendard Variable', 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
    }
    .wc-sticky {
      position: sticky;
      top: 0;
      width: 100%;
      height: 100vh;
      height: 100dvh;
      overflow: hidden;
      background: #08080a;
    }
    .wc-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    .wc-vignette {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background:
        linear-gradient(180deg, rgba(6,7,10,0.52) 0%, rgba(6,7,10,0.06) 24%, rgba(6,7,10,0.08) 66%, rgba(6,7,10,0.72) 100%),
        radial-gradient(ellipse at center, transparent 48%, rgba(6,7,10,0.42) 100%);
    }
    .wc-top-meta {
      position: absolute;
      top: clamp(72px, 8.5vh, 96px);
      left: clamp(20px, 4vw, 56px);
      right: clamp(20px, 4vw, 56px);
      display: flex;
      justify-content: space-between;
      align-items: center;
      pointer-events: none;
      z-index: 4;
    }
    .wc-pill, .wc-loader {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 13px;
      border-radius: 999px;
      background: rgba(10, 12, 16, 0.56);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: rgba(255, 255, 255, 0.92);
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }
    .wc-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--wc-accent, #ff5428);
      box-shadow: 0 0 12px var(--wc-accent, #ff5428);
    }
    .wc-loader.is-ready {
      color: rgba(255, 255, 255, 0.72);
    }
    .wc-chapters {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 3;
    }
    .wc-chapter {
      position: absolute;
      bottom: clamp(104px, 14vh, 148px);
      max-width: min(640px, 86vw);
      color: #fff;
      text-shadow: 0 4px 28px rgba(0, 0, 0, 0.65);
      will-change: opacity, transform;
    }
    .wc-align-left {
      left: clamp(22px, 5vw, 72px);
      text-align: left;
    }
    .wc-align-right {
      right: clamp(22px, 5vw, 72px);
      text-align: right;
    }
    .wc-align-center {
      left: 50%;
      transform: translateX(-50%);
      text-align: center;
      width: min(720px, 88vw);
    }
    .wc-kicker {
      display: inline-block;
      margin-bottom: 10px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--wc-accent, #ff5428);
      text-shadow: 0 2px 14px rgba(0, 0, 0, 0.85);
    }
    .wc-title {
      margin: 0 0 12px 0;
      font-size: clamp(28px, 4.4vw, 58px);
      line-height: 1.12;
      font-weight: 700;
      letter-spacing: -0.025em;
      color: #ffffff;
    }
    .wc-desc {
      margin: 0;
      font-size: clamp(14px, 1.35vw, 18px);
      line-height: 1.6;
      color: rgba(246, 247, 250, 0.88);
      max-width: 52ch;
    }
    .wc-align-right .wc-desc { margin-left: auto; }
    .wc-align-center .wc-desc { margin-inline: auto; }
    .wc-hud {
      position: absolute;
      left: clamp(20px, 4vw, 56px);
      right: clamp(20px, 4vw, 56px);
      bottom: clamp(22px, 3.2vh, 36px);
      z-index: 5;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .wc-scroll-hint {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      color: rgba(255, 255, 255, 0.88);
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.04em;
      transition: opacity 0.25s ease;
    }
    .wc-wheel {
      width: 16px;
      height: 24px;
      border-radius: 99px;
      border: 1.5px solid rgba(255,255,255,0.65);
      position: relative;
      display: inline-block;
    }
    .wc-wheel::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 5px;
      width: 3px;
      height: 6px;
      border-radius: 2px;
      background: var(--wc-accent, #ff5428);
      transform: translateX(-50%);
      animation: wcWheelBounce 1.4s ease-in-out infinite;
    }
    @keyframes wcWheelBounce {
      0%, 100% { transform: translate(-50%, 0); opacity: 1; }
      60% { transform: translate(-50%, 7px); opacity: 0.25; }
    }
    .wc-controls {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }
    .wc-autoplay {
      appearance: none;
      border: 1px solid rgba(255, 255, 255, 0.24);
      background: rgba(12, 14, 18, 0.62);
      backdrop-filter: blur(12px);
      color: #fff;
      font-size: 12px;
      font-weight: 600;
      padding: 7px 14px;
      border-radius: 999px;
      cursor: pointer;
      transition: border-color 0.2s ease, background 0.2s ease;
    }
    .wc-autoplay:hover {
      border-color: var(--wc-accent, #ff5428);
      background: rgba(20, 22, 28, 0.85);
    }
    .wc-counter {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.1em;
      color: rgba(255, 255, 255, 0.86);
      background: rgba(10, 12, 16, 0.55);
      padding: 5px 10px;
      border-radius: 6px;
      border: 1px solid rgba(255, 255, 255, 0.12);
    }
    .wc-track {
      position: relative;
      height: 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.18);
      cursor: pointer;
      overflow: hidden;
    }
    .wc-fill {
      position: absolute;
      inset: 0;
      background: var(--wc-accent, #ff5428);
      transform-origin: left center;
      transform: scaleX(0);
      will-change: transform;
    }
    @media (max-width: 768px) {
      .wc-top-meta { top: 64px; }
      .wc-pill, .wc-loader { font-size: 10px; padding: 5px 10px; }
      .wc-chapter { bottom: 112px; }
      .wc-title { font-size: 26px; }
      .wc-desc { font-size: 14px; }
      .wc-scroll-hint span:last-child { font-size: 11px; }
    }
  `,document.head.appendChild(o)}function f(){let o=window.__WEBIN_CINEMA__;!o||!o.length||(v(),o.forEach(t=>{let e=document.getElementById(t.id);e&&new g(e,t)}),setTimeout(()=>{window.ScrollTrigger?.refresh?.()},150))}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",f):f();})();
