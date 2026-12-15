"use strict";(()=>{var O=(e,o,t)=>()=>{if(t)throw t[0];try{return e&&(o=e(e=0)),o}catch(a){throw t=[a],a}};var _=(e,o)=>()=>{try{return o||e((o={exports:{}}).exports,o),o.exports}catch(t){throw o=0,t}};function T(e,o,t){return Math.max(o,Math.min(t,e))}function P(e,o,t){let a=T((t-e)/(o-e),0,1);return a*a*(3-2*a)}function q(){if(document.getElementById("webin-interactive-stage-css"))return;let e=document.createElement("style");e.id="webin-interactive-stage-css",e.textContent=`
    .ws-stage {
      position: relative;
      width: 100%;
      margin: 0;
      padding: 0;
      isolation: isolate;
      z-index: 2;
      font-family: 'Pretendard Variable', 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
    }
    .ws-sticky {
      position: sticky;
      top: 0;
      width: 100%;
      height: 100vh;
      height: 100dvh;
      overflow: hidden;
    }
    .ws-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    .ws-vignette {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: linear-gradient(180deg, rgba(6,8,14,0.42) 0%, transparent 24%, transparent 64%, rgba(6,8,14,0.68) 100%);
    }
    .ws-stage.is-light .ws-vignette {
      background: linear-gradient(180deg, rgba(255,255,255,0.45) 0%, transparent 20%, transparent 70%, rgba(246,248,252,0.82) 100%);
    }
    .ws-topbar {
      position: absolute;
      top: clamp(70px, 8.2vh, 94px);
      left: clamp(20px, 4vw, 56px);
      right: clamp(20px, 4vw, 56px);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      z-index: 6;
      pointer-events: none;
    }
    .ws-badge, .ws-telemetry {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 13px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      background: rgba(10, 12, 18, 0.62);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: rgba(255, 255, 255, 0.92);
    }
    .ws-stage.is-light .ws-badge,
    .ws-stage.is-light .ws-telemetry {
      background: rgba(255, 255, 255, 0.84);
      border-color: rgba(15, 23, 42, 0.14);
      color: #0f172a;
    }
    .ws-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--ws-accent, #2855e8);
      box-shadow: 0 0 12px var(--ws-accent, #2855e8);
    }
    .ws-chapters {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 4;
    }
    .ws-chapter {
      position: absolute;
      bottom: clamp(104px, 13vh, 144px);
      max-width: min(620px, 86vw);
      color: #fff;
      text-shadow: 0 4px 28px rgba(0, 0, 0, 0.58);
      will-change: opacity, transform;
    }
    .ws-stage.is-light .ws-chapter {
      color: #0e1117;
      text-shadow: 0 2px 18px rgba(255, 255, 255, 0.92);
    }
    .ws-align-left { left: clamp(22px, 5vw, 72px); text-align: left; }
    .ws-align-right { right: clamp(22px, 5vw, 72px); text-align: right; }
    .ws-align-center { left: 50%; transform: translateX(-50%); text-align: center; width: min(700px, 88vw); }
    .ws-kicker {
      display: inline-block;
      margin-bottom: 8px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--ws-accent, #2855e8);
    }
    .ws-title {
      margin: 0 0 10px 0;
      font-size: clamp(26px, 4.1vw, 54px);
      line-height: 1.12;
      font-weight: 700;
      letter-spacing: -0.025em;
    }
    .ws-desc {
      margin: 0;
      font-size: clamp(14px, 1.3vw, 17px);
      line-height: 1.6;
      opacity: 0.88;
      max-width: 52ch;
    }
    .ws-align-right .ws-desc { margin-left: auto; }
    .ws-align-center .ws-desc { margin-inline: auto; }
    .ws-hud {
      position: absolute;
      left: clamp(20px, 4vw, 56px);
      right: clamp(20px, 4vw, 56px);
      bottom: clamp(20px, 3vh, 34px);
      z-index: 6;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .ws-hud-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }
    .ws-controls-slot {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    .ws-btn {
      appearance: none;
      border: 1px solid rgba(255, 255, 255, 0.22);
      background: rgba(12, 15, 22, 0.68);
      backdrop-filter: blur(12px);
      color: #fff;
      font-size: 12px;
      font-weight: 600;
      padding: 7px 14px;
      border-radius: 999px;
      cursor: pointer;
      transition: all 0.18s ease;
    }
    .ws-btn:hover, .ws-btn.is-active {
      border-color: var(--ws-accent, #2855e8);
      background: var(--ws-accent, #2855e8);
      color: #080a0f;
    }
    .ws-stage.is-light .ws-btn {
      background: rgba(255, 255, 255, 0.88);
      border-color: rgba(15, 23, 42, 0.18);
      color: #0f172a;
    }
    .ws-stage.is-light .ws-btn:hover,
    .ws-stage.is-light .ws-btn.is-active {
      background: var(--ws-accent, #2855e8);
      color: #fff;
      border-color: var(--ws-accent, #2855e8);
    }
    .ws-track {
      position: relative;
      height: 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.18);
      overflow: hidden;
      cursor: pointer;
    }
    .ws-stage.is-light .ws-track { background: rgba(15, 23, 42, 0.14); }
    .ws-fill {
      position: absolute;
      inset: 0;
      background: var(--ws-accent, #2855e8);
      transform-origin: left center;
      transform: scaleX(0);
      will-change: transform;
    }
    @media (max-width: 768px) {
      .ws-topbar { top: 64px; }
      .ws-badge, .ws-telemetry { font-size: 10px; padding: 5px 10px; }
      .ws-chapter { bottom: 112px; }
      .ws-title { font-size: 25px; }
    }
  `,document.head.appendChild(e)}function M(e){let o=document.getElementById(e.id);if(!o)return null;q(),o.classList.add("ws-stage"),e.lightText===!1&&o.classList.add("is-light"),o.style.height=`${e.heightVh??280}vh`,o.style.background=e.bg,o.style.setProperty("--ws-accent",e.accent);let t=e.chapters.map((s,r)=>`
      <div class="ws-chapter ws-align-${s.align||"left"}" data-ch="${r}" style="opacity:${r===0?1:0}">
        <span class="ws-kicker">${s.kicker}</span>
        <h2 class="ws-title">${s.title}</h2>
        <p class="ws-desc">${s.desc}</p>
      </div>`).join("");o.innerHTML=`
    <div class="ws-sticky">
      <canvas class="ws-canvas"></canvas>
      <div class="ws-vignette" aria-hidden="true"></div>
      <div class="ws-topbar">
        <span class="ws-badge"><span class="ws-dot"></span>${e.techBadge}</span>
        <span class="ws-telemetry">SCROLL 00%</span>
      </div>
      <div class="ws-chapters">${t}</div>
      <div class="ws-hud">
        <div class="ws-hud-row">
          <div class="ws-controls-slot"></div>
        </div>
        <div class="ws-track"><div class="ws-fill"></div></div>
      </div>
    </div>
  `;let a=o.querySelector(".ws-sticky"),n=o.querySelector(".ws-canvas"),L=o.querySelector(".ws-controls-slot"),i=o.querySelector(".ws-telemetry"),c=o.querySelector(".ws-fill"),h=o.querySelector(".ws-track"),w=Array.from(o.querySelectorAll(".ws-chapter")),m=0,l=0,f={x:.5,y:.5},v="";a.addEventListener("pointermove",s=>{let r=a.getBoundingClientRect();f.x=T((s.clientX-r.left)/Math.max(1,r.width),0,1),f.y=T((s.clientY-r.top)/Math.max(1,r.height),0,1)},{passive:!0}),h.addEventListener("click",s=>{let r=h.getBoundingClientRect(),y=T((s.clientX-r.left)/Math.max(1,r.width),0,1),x=o.getBoundingClientRect().top+window.scrollY,b=Math.max(1,o.offsetHeight-window.innerHeight);window.scrollTo({top:x+y*b,behavior:"smooth"})});let g=[],d=performance.now(),p=s=>{let r=o.getBoundingClientRect(),y=Math.max(1,r.height-window.innerHeight);m=T(-r.top/y,0,1),l+=(m-l)*.14,c.style.transform=`scaleX(${l.toFixed(4)})`,v||(i.textContent=`SCROLL ${String(Math.round(l*100)).padStart(2,"0")}% \xB7 60FPS GPU`),e.chapters.forEach((u,A)=>{let S=w[A];if(!S)return;let C=A===0&&u.start<=.01?1:P(u.start-.05,u.start+.06,l),E=A===e.chapters.length-1&&u.end>=.99?1:1-P(u.end-.06,u.end+.04,l),k=T(C*E,0,1),H=(u.start+u.end)*.5,U=T((l-H)*-22,-16,16);S.style.opacity=k.toFixed(3),S.style.transform=`translate3d(0,${U.toFixed(1)}px,0)`,S.style.visibility=k<.01?"hidden":"visible"});let x=a.getBoundingClientRect(),b=(s-d)*.001;for(let u of g)u(l,b,f,x.width,x.height);requestAnimationFrame(p)};return requestAnimationFrame(p),{root:o,sticky:a,canvas:n,controlsSlot:L,telemetryEl:i,getProgress:()=>l,getMouse:()=>f,setTelemetry:s=>{v=s,i.textContent=s},onFrame:s=>g.push(s)}}var B=O(()=>{"use strict"});var D=_(()=>{B();function F(e,o,t){let a=e.createShader(o);if(e.shaderSource(a,t),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS))throw new Error("GLSL compile error: "+e.getShaderInfoLog(a));return a}function z(e,o,t){let a=e.createProgram();if(e.attachShader(a,F(e,e.VERTEX_SHADER,o)),e.attachShader(a,F(e,e.FRAGMENT_SHADER,t)),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw new Error("GLSL link error: "+e.getProgramInfoLog(a));return a}function R(e,o,t){let a=M(e);if(!a)return;let n=a.canvas.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"});if(!n)return;let i=z(n,`#version 300 es
    in vec2 aPos;
    out vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }`,o),c=n.createVertexArray();n.bindVertexArray(c);let h=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,h),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let w=n.getAttribLocation(i,"aPos");n.enableVertexAttribArray(w),n.vertexAttribPointer(w,2,n.FLOAT,!1,0,0);let m=n.getUniformLocation(i,"uRes"),l=n.getUniformLocation(i,"uTime"),f=n.getUniformLocation(i,"uScroll"),v=n.getUniformLocation(i,"uMouse"),g=t?t(a,n,i):null;a.onFrame((d,p,s,r,y)=>{let x=Math.min(window.devicePixelRatio||1,1.75),b=Math.max(1,Math.round(r*x)),u=Math.max(1,Math.round(y*x));(a.canvas.width!==b||a.canvas.height!==u)&&(a.canvas.width=b,a.canvas.height=u),n.viewport(0,0,b,u),n.useProgram(i),n.bindVertexArray(c),n.uniform2f(m,b,u),n.uniform1f(l,p),n.uniform1f(f,d),n.uniform2f(v,s.x,1-s.y),g&&g(d,p),n.drawArrays(n.TRIANGLES,0,3)})}function V(e){let o=M(e);if(!o)return;let t=o.canvas.getContext("webgl2",{antialias:!0});if(!t)return;let a=24e3,n=new Float32Array(a*4);for(let r=0;r<a;r++)n[r*4+0]=Math.random(),n[r*4+1]=Math.random(),n[r*4+2]=Math.random(),n[r*4+3]=Math.random();let c=z(t,`#version 300 es
    in vec4 aSeed;
    uniform float uTime;
    uniform float uScroll;
    uniform vec2 uMouse;
    uniform float uAspect;
    uniform float uBoost;
    out float vHeat;
    out float vAlpha;

    void main() {
      float s0 = aSeed.x;
      float s1 = aSeed.y;
      float s2 = aSeed.z;
      float s3 = aSeed.w;

      // State 0: Sprawling Raw Lead Cloud
      float a0 = s0 * 6.28318 + uTime * (0.12 + s2 * 0.16);
      float r0 = 0.25 + pow(s1, 0.6) * 1.35;
      vec3 p0 = vec3(cos(a0) * r0, (s2 - 0.5) * 1.4, sin(a0) * r0);

      // State 1: Rotating AI Scoring Magnetic Vortex Funnel
      float y1 = mix(0.82, -0.82, s1);
      float rad1 = mix(1.05, 0.12, pow(s1, 1.3)) + sin(s2 * 12.0 + uTime) * 0.04;
      float ang1 = s0 * 6.28318 + s1 * 7.5 - uTime * (0.7 + uBoost * 0.6);
      vec3 p1 = vec3(cos(ang1) * rad1, y1, sin(ang1) * rad1);

      // State 2: Focused 4-Stage Pipeline Beams
      float lane = floor(s3 * 4.0) - 1.5;
      float prog = fract(s1 + uTime * (0.14 + s2 * 0.12));
      vec3 p2 = vec3(
        mix(-1.35, 1.35, prog),
        lane * 0.34 + sin(prog * 9.0 + lane + uTime) * 0.06,
        (s0 - 0.5) * 0.24
      );

      // State 3: Closed-Won Revenue Crystal Torus-Core
      float u = s0 * 6.28318 + uTime * 0.35;
      float v = s1 * 6.28318 - uTime * 0.48;
      float R = 0.64;
      float r = 0.22 + 0.05 * sin(u * 3.0 + uTime);
      vec3 p3 = vec3((R + r * cos(v)) * cos(u), r * sin(v) * 1.25, (R + r * cos(v)) * sin(u));

      float seg = uScroll * 3.0;
      vec3 pos;
      if (seg < 1.0) {
        pos = mix(p0, p1, smoothstep(0.0, 1.0, seg));
      } else if (seg < 2.0) {
        pos = mix(p1, p2, smoothstep(0.0, 1.0, seg - 1.0));
      } else {
        pos = mix(p2, p3, smoothstep(0.0, 1.0, seg - 2.0));
      }

      // Gentle camera orbit
      float camA = uScroll * 1.8 + (uMouse.x - 0.5) * 0.85;
      float camP = (uMouse.y - 0.5) * 0.45;
      float ca = cos(camA), sa = sin(camA);
      pos.xz = mat2(ca, -sa, sa, ca) * pos.xz;
      float cp = cos(camP), sp = sin(camP);
      pos.yz = mat2(cp, -sp, sp, cp) * pos.yz;

      float z = pos.z + 2.55;
      vec2 proj = vec2(pos.x / uAspect, pos.y) * (1.72 / max(0.45, z));

      // Cursor gravitational ripple
      vec2 mNdc = (uMouse * 2.0 - 1.0);
      mNdc.y = -mNdc.y;
      vec2 dm = proj - mNdc;
      float dist = length(dm);
      proj += normalize(dm + 0.0001) * smoothstep(0.32, 0.0, dist) * 0.07;

      gl_Position = vec4(proj, 0.0, 1.0);
      gl_PointSize = clamp((2.6 + s2 * 3.2) * (1.8 / max(0.5, z)), 1.5, 7.5);
      vHeat = mix(s3, s1, uScroll);
      vAlpha = clamp(1.15 - z * 0.24, 0.18, 0.95);
    }`,`#version 300 es
    precision highp float;
    in float vHeat;
    in float vAlpha;
    out vec4 outColor;
    void main() {
      vec2 c = gl_PointCoord - 0.5;
      float d = length(c);
      if (d > 0.5) discard;
      float core = smoothstep(0.5, 0.05, d);
      vec3 cLime = vec3(0.78, 0.87, 0.39);   // 2027 Green Glow #C7DE64
      vec3 cMint = vec3(0.18, 0.84, 0.58);
      vec3 cWhite = vec3(0.96, 1.0, 0.92);
      vec3 col = mix(cMint, cLime, smoothstep(0.2, 0.85, vHeat));
      col = mix(col, cWhite, pow(core, 3.0) * 0.55);
      outColor = vec4(col * core, core * vAlpha * 0.78);
    }`),h=t.createVertexArray();t.bindVertexArray(h);let w=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,w),t.bufferData(t.ARRAY_BUFFER,n,t.STATIC_DRAW);let m=t.getAttribLocation(c,"aSeed");t.enableVertexAttribArray(m),t.vertexAttribPointer(m,4,t.FLOAT,!1,0,0);let l=t.getUniformLocation(c,"uTime"),f=t.getUniformLocation(c,"uScroll"),v=t.getUniformLocation(c,"uMouse"),g=t.getUniformLocation(c,"uAspect"),d=t.getUniformLocation(c,"uBoost"),p=0,s=document.createElement("button");s.className="ws-btn",s.textContent="\u26A1 AI \uB9AC\uB4DC \uBD80\uC2A4\uD2B8 \uAC00\uC18D",s.onclick=()=>{p=p>.5?0:1,s.classList.toggle("is-active",p>.5)},o.controlsSlot.appendChild(s),o.onFrame((r,y,x,b,u)=>{let A=Math.min(window.devicePixelRatio||1,2),S=Math.max(1,Math.round(b*A)),C=Math.max(1,Math.round(u*A));(o.canvas.width!==S||o.canvas.height!==C)&&(o.canvas.width=S,o.canvas.height=C),t.viewport(0,0,S,C),t.clearColor(.039,.047,.063,1),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE),t.useProgram(c),t.bindVertexArray(h),t.uniform1f(l,y),t.uniform1f(f,r),t.uniform2f(v,x.x,x.y),t.uniform1f(g,S/C),t.uniform1f(d,p),t.drawArrays(t.POINTS,0,a);let E=["RAW LEAD CLOUD \xB7 24,000 GPU PTS","AI SCORING VORTEX \xB7 TOP 14%","PIPELINE VELOCITY BEAMS","CLOSED-WON REVENUE CRYSTAL"];o.setTelemetry(E[Math.min(3,Math.floor(r*3.99))])})}function G(e){R(e,`#version 300 es
    precision highp float;
    uniform vec2 uRes;
    uniform float uTime;
    uniform float uScroll;
    uniform vec2 uMouse;
    uniform float uBass;
    out vec4 outColor;

    mat2 rot(float a) {
      float c = cos(a), s = sin(a);
      return mat2(c, -s, s, c);
    }

    float map(vec3 p) {
      float twist = p.z * (0.14 + uScroll * 0.22);
      p.xy *= rot(twist + uTime * 0.18);
      vec3 q = p;
      q.z = mod(q.z, 2.2) - 1.1;
      // Neon architectural portal ribs
      float ring = abs(length(q.xy) - (1.45 + 0.18 * sin(p.z * 0.8 + uTime * 2.0) + uBass * 0.25)) - 0.08;
      float rib = max(ring, abs(q.z) - 0.12);
      // Floating geometric monolith struts
      vec2 a = abs(p.xy) - vec2(1.05, 1.05);
      float bars = length(max(a, 0.0)) - 0.09;
      return min(rib, bars);
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
      vec3 ro = vec3((uMouse.x - 0.5) * 0.7, (uMouse.y - 0.5) * 0.5, uTime * 2.6 + uScroll * 18.0);
      vec3 rd = normalize(vec3(uv, 1.15));
      rd.xy *= rot(sin(uTime * 0.35 + uScroll * 3.0) * 0.14);

      vec3 col = vec3(0.012, 0.012, 0.022);
      float t = 0.0;
      vec3 pink = vec3(0.95, 0.31, 0.61);   // 2027 Pop Pink #F24E9B
      vec3 cyan = vec3(0.0, 0.90, 1.0);     // Electric Cyan #00E5FF
      vec3 volt = vec3(0.91, 1.0, 0.23);    // Acid Volt #E8FF3B

      for (int i = 0; i < 64; i++) {
        vec3 p = ro + rd * t;
        float d = map(p);
        float glow = 0.008 / (abs(d) * abs(d) + 0.004);
        float atten = exp(-t * 0.14);
        vec3 band = mix(pink, cyan, 0.5 + 0.5 * sin(p.z * 0.65 - uTime * 1.4));
        band = mix(band, volt, smoothstep(0.60, 1.0, uScroll) * (0.45 + uBass * 0.55));
        col += band * glow * atten * (0.014 + uBass * 0.018);
        t += clamp(abs(d) * 0.78, 0.05, 0.65);
        if (t > 26.0) break;
      }

      // Audio-reactive crisp horizon ring & equalizer rays
      float r = length(uv);
      float eq = sin(atan(uv.y, uv.x) * 16.0 + uTime * 3.0 + uScroll * 6.0) * (0.03 + uBass * 0.05);
      float pulseRing = exp(-abs(r - (0.28 + eq)) * 44.0);
      col += mix(pink, volt, uScroll) * pulseRing * (0.85 + uBass * 0.9);
      col += cyan * exp(-r * 6.5) * (0.28 + uBass * 0.45);
      col = 1.0 - exp(-col * 0.95);
      outColor = vec4(col, 1.0);
    }`,(t,a,n)=>{let L=a.getUniformLocation(n,"uBass"),i=null,c=!1,h=0,w=0,m=document.createElement("button");return m.className="ws-btn",m.textContent="\u{1F50A} LIVE WEB AUDIO SYNTH OFF",m.onclick=()=>{if(c)window.clearInterval(h),i?.close(),i=null,c=!1,m.classList.remove("is-active"),m.textContent="\u{1F50A} LIVE WEB AUDIO SYNTH OFF";else{let l=window.AudioContext||window.webkitAudioContext;i=new l;let f=[55,55,65.41,73.42,55,82.41,73.42,65.41],v=0,g=()=>{if(!i)return;let d=i.currentTime,p=i.createOscillator(),s=i.createGain(),r=i.createBiquadFilter();p.type="sawtooth",p.frequency.setValueAtTime(f[v%f.length],d),r.type="lowpass",r.frequency.setValueAtTime(1400,d),r.frequency.exponentialRampToValueAtTime(160,d+.24),s.gain.setValueAtTime(.14,d),s.gain.exponentialRampToValueAtTime(.001,d+.26),p.connect(r).connect(s).connect(i.destination),p.start(d),p.stop(d+.27),w=1,v++};g(),h=window.setInterval(g,234),c=!0,m.classList.add("is-active"),m.textContent="\u{1F50A} LIVE WEB AUDIO \xB7 128 BPM ON"}},t.controlsSlot.appendChild(m),(l,f)=>{w*=.9;let v=Math.pow(.5+.5*Math.sin(f*6.4),4)*.35,g=c?w:v;a.uniform1f(L,g),t.setTelemetry(`GLSL SDF RAYMARCH \xB7 ${c?"AUDIO REACTIVE 128BPM":`WARP ${Math.round(l*100)}%`}`)}})}function N(e){R(e,`#version 300 es
    precision highp float;
    uniform vec2 uRes;
    uniform float uTime;
    uniform float uScroll;
    uniform vec2 uMouse;
    out vec4 outColor;

    float wave(vec2 uv, vec2 center, float freq, float speed) {
      float d = length(uv - center);
      return sin(d * freq - uTime * speed) * exp(-d * 1.45);
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
      vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0);

      // 3-layer acoustic HIFU focal depth (1.5mm / 3.0mm / 4.5mm SMAS)
      float depth = uScroll * 3.0;
      float w1 = wave(uv, vec2(-0.35, 0.12), 18.0 + depth * 6.0, 3.2);
      float w2 = wave(uv, vec2(0.32, -0.08), 22.0 + depth * 5.0, 2.7);
      float w3 = wave(uv, m * 0.85, 26.0, 4.5);

      float field = (w1 * 0.45 + w2 * 0.45 + w3 * 0.55);
      // Translucent architectural glass contour bands
      float contour = smoothstep(0.08, 0.0, abs(fract(field * 2.4 + uScroll * 2.0) - 0.5) - 0.02);

      // Frosted porcelain + 2027 Luminous Blue #1E40AF + Ice Cyan caustics
      vec3 porcelain = vec3(0.965, 0.976, 0.992);
      vec3 mist = vec3(0.86, 0.91, 0.98);
      vec3 lumBlue = vec3(0.118, 0.251, 0.686);
      vec3 iceGlow = vec3(0.34, 0.68, 0.96);

      vec3 col = mix(porcelain, mist, smoothstep(-0.4, 0.6, field + uv.y * 0.4));
      float caustic = pow(clamp(field * 0.65 + 0.45, 0.0, 1.0), 3.0);
      col = mix(col, iceGlow, caustic * 0.34);
      col = mix(col, lumBlue, contour * (0.28 + uScroll * 0.32));

      // Precision focused ultrasound focal rings
      float ringR = mix(0.16, 0.52, uScroll);
      float focal = exp(-abs(length(uv - m * 0.35) - ringR) * 32.0);
      col = mix(col, lumBlue, focal * 0.65);

      outColor = vec4(col, 1.0);
    }`,t=>a=>{let n=(1.5+a*3).toFixed(1);t.setTelemetry(`GLSL ACOUSTIC FIELD \xB7 FOCAL DEPTH ${n}mm SMAS`)})}function W(e){R(e,`#version 300 es
    precision highp float;
    uniform vec2 uRes;
    uniform float uTime;
    uniform float uScroll;
    uniform vec2 uMouse;
    out vec4 outColor;

    mat2 rot(float a) { float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
      vec2 m = (uMouse - 0.5) * 1.2;

      vec3 col = vec3(0.035, 0.038, 0.052);
      vec3 cobalt = vec3(0.114, 0.275, 0.910); // #1D46E8
      vec3 gRed   = vec3(0.878, 0.227, 0.149); // #E03A26
      vec3 lime   = vec3(0.94, 0.92, 0.89);

      // Rotating volumetric light shafts sweeping across dark gallery
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float ang = (fi - 2.0) * 0.32 + uScroll * 2.4 - 0.9 + m.x * 0.45;
        vec2 p = (uv - vec2(m.x * 0.18, 0.15)) * rot(ang);
        float beam = exp(-abs(p.x) * (10.0 + fi * 2.5)) * smoothstep(-0.9, 0.6, p.y);
        float shimmer = 0.72 + 0.28 * sin(p.y * 8.0 - uTime * 1.8 + fi * 1.7);
        vec3 beamCol = mix(cobalt, gRed, smoothstep(0.0, 4.0, fi));
        col += beamCol * beam * shimmer * 0.46;
      }

      // Refractive glass monolith prism in center
      vec2 qp = uv * rot(uScroll * 1.6 + uTime * 0.25);
      float box = max(abs(qp.x) - 0.22, abs(qp.y) - 0.34);
      float edge = exp(-abs(box) * 42.0);
      float inside = smoothstep(0.02, -0.02, box);

      // Chromatic dispersion inside crystal monolith
      vec3 disp = vec3(
        0.5 + 0.5 * sin(qp.x * 16.0 + uTime * 1.4 + uScroll * 6.0),
        0.5 + 0.5 * sin(qp.x * 16.0 + uTime * 1.4 + uScroll * 6.0 + 1.4),
        0.5 + 0.5 * sin(qp.x * 16.0 + uTime * 1.4 + uScroll * 6.0 + 2.8)
      );
      col += inside * (disp * 0.35 + cobalt * 0.22);
      col += lime * edge * 0.85;

      // Subtle museum floor reflection horizon
      float floorMask = smoothstep(-0.22, -0.55, uv.y);
      col += floorMask * cobalt * 0.12 * (0.6 + 0.4 * sin(uv.x * 20.0 + uScroll * 12.0));
      col = 1.0 - exp(-col * 1.25);
      outColor = vec4(col, 1.0);
    }`,t=>a=>{let n=Math.round(a*180);t.setTelemetry(`WEBGL2 VOLUMETRIC PRISM \xB7 INCIDENCE ${n}\xB0`)})}function I(){let e=window.__WEBIN_WEBGL2__;e&&(e.engine==="pulsegrid"?V(e):e.engine==="soundwave"?G(e):e.engine==="lumina"?N(e):e.engine==="orbit-museum"&&W(e))}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",I):I()});D();})();
