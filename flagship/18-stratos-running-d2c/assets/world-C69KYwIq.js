import{O as e,Q as t,Qt as n,W as r,X as i,Y as a,Zt as o,c as s,et as c,fn as l,k as u,y as d,z as f}from"./three-core-Ofx7gb7K.js";import{n as p}from"./three-renderer-B3ZKHIJ-.js";function m(m,h){let g=[],_=[new o,new o],v=new t(45,1,.1,100);v.position.z=6;let y=[],b=()=>{y.forEach(e=>e()),g.forEach(e=>e.dispose())};for(let e of[m,h]){let t=e.getContext(`webgl2`,{alpha:!0,antialias:!0,powerPreference:`low-power`});if(!t){b();return}let n=new p({canvas:e,context:t,alpha:!0,antialias:!0});n.setClearColor(0,0),g.push(n)}let x={time:{value:0},progress:{value:0},mouse:{value:new l},night:{value:0}},S=new c(2,2,160,1);y.push(()=>S.dispose());for(let e=0;e<27;e++){let t=e/26,r=new n({transparent:!0,depthWrite:!1,side:2,uniforms:{...x,lane:{value:t},thickness:{value:e%7==0?.007:e%5==0?.003:.0014},accent:{value:e===7?1:e%5==0?2:0}},vertexShader:`uniform float lane,time,progress,thickness;uniform vec2 mouse;
   varying vec2 vUv;
   void main(){
    vUv=uv;
    float x=position.x*1.18;
    float pace=sin(progress*6.283);
    float y=-0.405+0.26*x*x+0.16*x+(lane-.5)*(.13+.46*x*x);
    y+=sin(3.*x+lane*1.4+time*.46+progress*10.)*(.022+.1*pace);
    y+=mouse.y*.036*lane+mouse.x*.028*x+pace*.12*x;
    float z=-1.-lane*1.5;
    vec3 pos=vec3(x/projectionMatrix[0][0],(y+position.y*thickness)/projectionMatrix[1][1],-1.)*(6.-z);
    gl_Position=projectionMatrix*vec4(pos,1.);
   }`,fragmentShader:`uniform float time,lane,accent,night,progress; varying vec2 vUv;
   void main(){
    float shine=pow(.5+.5*cos(vUv.x*11.-time*1.45+lane*3.-progress*14.),6.);
    float fade=smoothstep(.02,.22,abs(vUv.x-.52));
    vec3 color=accent==1.?vec3(1.,.24,.1):accent==2.?mix(vec3(.07,.24,.73),vec3(.38,.73,1.),night):mix(vec3(.44,.61,.94),vec3(.84,.94,1.),night);
    gl_FragColor=vec4(color,fade*(.44+shine*.55)*(accent==0.?.55:1.)*(1.-.78*smoothstep(.45,.62,progress)*(1.-smoothstep(.73,.9,progress))));
   }`});y.push(()=>r.dispose());let i=new f(S,r);i.frustumCulled=!1,_[0].add(i)}let C=new n({transparent:!0,depthWrite:!1,side:2,uniforms:x,vertexShader:`
      uniform float time, progress;
      uniform vec2 mouse;
      varying vec2 v;
      void main() {
        v=uv;
        float x=position.x;
        float sweep=sin(progress*7.0);
        float y=-.42 + .28*x*x - .15*x + sweep*x*.24
          + .036*sin(3.*x+time*.74+progress*12.) + .04*mouse.y;
        y+=position.y*(.036+.12*x*x);
        gl_Position=vec4(x,y,0.,1.);
      }`,fragmentShader:`
      uniform float time,progress,night;
      varying vec2 v;
      void main(){
        float t=v.x*55.-time*2.-progress*180.;
        float glow=pow(.5+.5*cos(.26*t),8.);
        float fade=smoothstep(.13,.44,abs(v.x-.53));
        float stripe=1.-smoothstep(.013,.03,abs(v.y-.53));
        float tick=step(.88,fract(t))*step(.26,v.y)*step(v.y,.39);
        float edge=1.-smoothstep(.004,.014,abs(v.y-.42));
        float trail=exp(-abs(v.y-.53)*15.)*(.26+.46*glow);
        vec3 base=mix(vec3(.08,.25,.68),vec3(.8,.93,1.),night);
        vec3 color=mix(base,vec3(1.,.255,.09),step(.45,v.y));
        color+=vec3(.62,.82,1.)*glow*stripe;
        float open=smoothstep(.45,.58,progress)*(1.-smoothstep(.75,.9,progress));
        gl_FragColor=vec4(color,fade*min(1.,stripe+tick*.8+trail+edge)*(1.-open*.94));
      }`}),w=new f(S,C);w.frustumCulled=!1,_[1].add(w),y.push(()=>C.dispose());let T=new i(1),E=new r({roughness:.26,metalness:.32,transparent:!0,opacity:.85}),D=new u(T,E,86);D.frustumCulled=!1;for(let e=0;e<86;e++)D.setColorAt(e,new s(e%6==0?0xff4318:e%3==0?2385118:0xffffff));let O=new d(0xffffff,3);O.position.set(-4,5,3),_[1].add(D,O,new e(0xffffff,0x9baaff,2)),y.push(()=>{D.dispose(),T.dispose(),E.dispose()});let k=new a,A=1.5;function j(){v.aspect=m.clientWidth/m.clientHeight,v.updateProjectionMatrix(),g.forEach(e=>{e.setPixelRatio(Math.min(devicePixelRatio,A)),e.setSize(m.clientWidth,m.clientHeight,!1)})}return j(),{resize:j,dispose:b,economy(){A=.62,j()},draw:(e,t,n,r,i)=>{x.time.value=e,x.progress.value=t,x.mouse.value.set(n,r),x.night.value=i;for(let i=0;i<86;i++){let a=(i*.618+e*(.022+i%9*.002)+t*1.5)%1*2.4-1.2,o=i%7*.42,s=(6-o)*.414,c=-.4+a*a*.4+a*.14+Math.sin(i*45+e*.44)*(.06+.38*a*a)+Math.sin(t*12+i)*.18;k.position.set((a+n*o*.018)*s*v.aspect,(c+r*.035*o)*s,o);let l=(.002+i%8*.014/7)*Math.min(1,Math.abs(a)*1.2);k.scale.set(l*(i%5==0?13:2.8),l,l),k.rotation.set(i+e*.9,i%5==0?.05:Math.sin(i+e),Math.atan((a*.8+.14)/v.aspect)),k.updateMatrix(),D.setMatrixAt(i,k.matrix)}D.instanceMatrix.needsUpdate=!0,g.forEach((e,t)=>e.render(_[t],v))}}}export{m as arena};