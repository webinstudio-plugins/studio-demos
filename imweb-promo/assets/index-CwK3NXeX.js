import{g as V,S as _,L as Tt}from"./motion-4pB49c6k.js";import{W as at,P as Bt,R as It,t as Dt}from"./three-Bv-F85Yd.js";import{g as rt,c6 as B,P as st,c7 as _e,c8 as Ot,aA as it,c9 as _t,S as qt,s as ie,aq as ct,ca as Ht,cb as jt,cc as Gt,by as Nt,V as O,C as We,t as Ut,cd as Xt,ce as Wt,cf as Ft,cg as Fe,ch as Yt,ci as Kt,cj as Jt,ck as Qt}from"./three-core-NCbA0rCN.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function o(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=o(a);fetch(a.href,s)}})();/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dt=([e,t,o])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(a=>{n.setAttribute(a,String(t[a]))}),o?.length&&o.forEach(a=>{const s=dt(a);n.appendChild(s)}),n},Zt=(e,t={})=>{const n={...lt,...t};return dt(["svg",n,e])};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eo=(...e)=>{const t=new Set;for(const o of e)if(typeof o=="string")for(const n of o.split(/\s+/))n&&t.add(n);return[...t].join(" ")};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ye=e=>{if(e==null||typeof e!="object")return!1;for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&e[t]!=null)return!0;return!1};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const to=e=>{let t="",o=!1;for(const n of e){if(n==="-"||n==="_"||n<=" "){o=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=o?n.toUpperCase():n,o=!1}return t};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oo=e=>{const t=to(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const no=e=>Array.from(e.attributes).reduce((t,o)=>(t[o.name]=o.value,t),{}),Ke=e=>typeof e=="string"?e.split(" ").filter(Boolean):!e||!e.class?[]:e.class&&typeof e.class=="string"?e.class.split(" ").filter(Boolean):e.class&&Array.isArray(e.class)?e.class.filter(Boolean):[],Je=(e,{nameAttr:t,icons:o,attrs:n})=>{const a=e.getAttribute(t);if(a==null)return;const s=oo(a),i=o[s];if(!i)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);const c=no(e),k=Ye(c)||Ye(n)?{}:{"aria-hidden":"true"},f={...lt,"data-lucide":a,...k,...n,...c},h=Ke(c),y=Ke(n),g=eo("lucide",`lucide-${a}`,...h,...y);g&&Object.assign(f,{class:g});const v=Zt(i,f);return e.parentNode?.replaceChild(v,e)};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ao=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ro=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const so=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"}],["path",{d:"m16 9-5.5 5.5L8 12"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const io=[["path",{d:"M12 5v16"}],["path",{d:"m16 12 2 2 4-4"}],["path",{d:"M22 6V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2h4.001A2 2 0 0 0 22 17v-1.344"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const co=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lo=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const po=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18"}],["path",{d:"M16 10h.01"}],["path",{d:"M12 10h.01"}],["path",{d:"M8 10h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M8 18h.01"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uo=[["path",{d:"M8 2v3"}],["path",{d:"M16 2v3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M8 13h.01"}],["path",{d:"M12 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M8 17h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M16 17h.01"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ho=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fo=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mo=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const go=[["path",{d:"m18 16 4-4-4-4"}],["path",{d:"m6 8-4 4 4 4"}],["path",{d:"m14.5 4-5 16"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vo=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wo=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yo=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xo=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mo=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ko=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const So=[["path",{d:"M10 14v4"}],["path",{d:"M18 5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7"}],["path",{d:"M7 18h4"}],["rect",{x:"15",y:"9",width:"7",height:"12",rx:"2"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Co=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $o=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lo=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ao=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Po=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eo=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ro=[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vo=[["path",{d:"M12 4v16"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}],["path",{d:"M9 20h6"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zo=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const To=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bo=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pt=({icons:e={},nameAttr:t="data-lucide",attrs:o={},root:n=document,inTemplates:a}={})=>{if(!Object.values(e).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${t}]`)).forEach(i=>Je(i,{nameAttr:t,icons:e,attrs:o})),a&&Array.from(n.querySelectorAll("template")).forEach(c=>pt({icons:e,nameAttr:t,attrs:o,root:c.content,inTemplates:a})),t==="data-lucide"){const i=n.querySelectorAll("[icon-name]");i.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(i).forEach(c=>Je(c,{nameAttr:"icon-name",icons:e,attrs:o})))}},Y=[{img:"./works/v2027_01.webp",url:"https://webinstudio.co.kr/demos/v2027/01-gyeolchim-t33/",name:"결침 GYEOLCHIM T33",detail:"하이파이 3D 턴테이블·컨피규레이터",group:0},{img:"./works/v2027_02.webp",url:"https://webinstudio.co.kr/demos/v2027/02-kairo-arena/",name:"카이로 아레나",detail:"3D 스타디움 좌석·QR 티켓",group:0},{img:"./works/v2027_03.webp",url:"https://webinstudio.co.kr/demos/v2027/03-solace-penthouse/",name:"솔라스 한남",detail:"3D 펜트하우스·실시간 채광",group:0},{img:"./works/v2027_04.webp",url:"https://webinstudio.co.kr/demos/v2027/04-aegis-hypercar/",name:"아이기스 GT-9",detail:"3D 하이퍼카·액티브 윙",group:0},{img:"./works/v2027_05.webp",url:"https://webinstudio.co.kr/demos/v2027/05-stridex-footwear/",name:"스트라이드X X-01",detail:"5겹 3D 카본 러닝화 분해",group:0},{img:"./works/v2027_06.webp",url:"https://webinstudio.co.kr/demos/v2027/06-nova-drink/",name:"노바 보태니컬",detail:"3D 탄산 캔·팩 빌더 자사몰",group:0},{img:"./works/v2027_07.webp",url:"https://webinstudio.co.kr/demos/v2027/07-pyro-core/",name:"파이로 코어",detail:"96타워 AI 데이터센터 견적",group:0},{img:"./works/v2027_08.webp",url:"https://webinstudio.co.kr/demos/v2027/08-kinetix-freight/",name:"키네틱스 로지스",detail:"3D 항만·FCL/LCL 운임계산",group:0},{img:"./works/v2027_09.webp",url:"https://webinstudio.co.kr/demos/v2027/09-verve-tailor/",name:"베르브 아틀리에",detail:"3D 비스포크 수트 모노그램",group:0},{img:"./works/v2027_10.webp",url:"https://webinstudio.co.kr/demos/v2027/10-brasa-grill/",name:"브라사 서울",detail:"6겹 3D 와규 버거 빌더",group:0},{img:"./works/pr_demo-boldfit-mall.webp",url:"https://webinstudio.co.kr/demos/preview/demo-boldfit-mall/",name:"볼드핏 BOLDFIT",detail:"빅사이즈 D2C·5초 핏 파인더",group:1},{img:"./works/pr_demo-miru-fnb.webp",url:"https://webinstudio.co.kr/demos/preview/demo-miru-fnb/",name:"미루에프엔비",detail:"90호점 F&B·가맹 시뮬레이터",group:1},{img:"./works/pr_demo-soram-hanok.webp",url:"https://webinstudio.co.kr/demos/preview/demo-soram-hanok/",name:"소람신한옥·스테이",detail:"목구조 건축·3지역 스테이 예약",group:1},{img:"./works/pr_demo-velvetshade.webp",url:"https://webinstudio.co.kr/demos/preview/demo-velvetshade/",name:"벨벳셰이드",detail:"커튼·블라인드 10초 견적",group:1},{img:"./works/pr_demo-procure-one.webp",url:"https://webinstudio.co.kr/demos/preview/demo-procure-one/",name:"프로큐어원 MRO",detail:"관공서 다품목 견적·맞춤결제",group:2},{img:"./works/pr_workshift-hr-ai.webp",url:"https://webinstudio.co.kr/demos/preview/workshift-hr-ai/",name:"워크시프트 OS",detail:"AI 계약서·기업 업무 자동화",group:2}],Io=`
  uniform float uVelocity, uRadius;
  varying vec2 vUv;
  varying vec3 vNormalView, vEye;
  void main(){
    vUv = uv;
    float a = position.x/uRadius;
    vec3 p = vec3(sin(a)*uRadius, position.y, (cos(a)-1.)*uRadius);
    p.z += sin(uv.x*3.14159265)*uVelocity*.39;
    p.y += (uv.x-.5)*uVelocity*.27;
    vec4 view = modelViewMatrix * vec4(p,1.);
    vEye = -view.xyz;
    vNormalView = normalMatrix*vec3(sin(a),0.,cos(a));
    gl_Position = projectionMatrix*view;
  }
`,Do=`
  uniform sampler2D uImage;
  uniform float uVelocity, uXray, uTime, uReflection;
  uniform vec2 uCursor;
  varying vec2 vUv;
  varying vec3 vNormalView, vEye;
  void main(){
    const float radius = .042;
    vec2 q = abs(vUv-.5)*vec2(1.6,1.) - vec2(.8,.5) + radius;
    float d = length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
    float aa = max(fwidth(d),.0004);
    if(d>aa) discard;
    float rim = smoothstep(-.004-aa,-.004+aa,d);
    vec3 rgb = texture2D(uImage,vUv).rgb;
    if(abs(uVelocity)>.02){
      vec2 shift = vec2(.009*uVelocity*smoothstep(.23,.5,abs(vUv.x-.5)),0.);
      rgb.r = texture2D(uImage,vUv+shift).r;
      rgb.b = texture2D(uImage,vUv-shift).b;
    }
    vec3 n = normalize(vNormalView);
    vec3 eye = normalize(vEye);
    vec3 light = normalize(vec3(uCursor*.85,1.));
    // GGX clearcoat on the bevel. Keep the image itself free of glare.
    vec3 halfDir = normalize(eye+light);
    float nv = clamp(dot(n,eye),.001,1.);
    float nl = max(dot(n,light),.001);
    float nh = max(dot(n,halfDir),0.);
    float fresnel = .04 + .96*pow(1.-nv,5.);
    const float a2 = .0144;
    float denom = nh*nh*(a2-1.)+1.;
    float distribution = a2/(3.14159265*denom*denom);
    float visibility = .5/(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
    float spec = distribution*visibility*fresnel*nl;
    rgb = mix(rgb,vec3(.04,.12,.42),fresnel-.04) + (.045+3.*spec)*rim;
    if(uXray>.5){
      vec2 cell = vUv*vec2(32.,20.);
      vec2 dist = abs(fract(cell+.5)-.5)/max(fwidth(cell),vec2(.001));
      float grid = 1.-smoothstep(.22,1.08,min(dist.x,dist.y));
      float nodes = 1.-smoothstep(.65,1.7,length(dist));
      float scan = abs(fract(vUv.y-uTime*.21+.5)-.5);
      float beam = exp(-30.*scan);
      vec3 volt = vec3(.578,1.,0.);
      vec3 cobalt = vec3(.047,.147,1.);
      float lum = dot(rgb,vec3(.2126,.7152,.0722));
      rgb = vec3(.002,.007,.034) + cobalt*(lum*.54+grid*.91+rim+beam*.34);
      rgb = mix(rgb,volt,max(nodes*.87,1.-smoothstep(.002,.005,scan)));
      rgb += volt*beam*.25;
    }
    float alpha = 1.-smoothstep(-aa,aa,d);
    if(uReflection>.5) alpha *= .23 * pow(1.-vUv.y,5.);
    gl_FragColor = vec4(rgb,alpha);
    #include <colorspace_fragment>
  }
`,Z=8.9,Oo=Math.PI*2/Y.length,Te=e=>B.euclideanModulo(e,Y.length),Qe=e=>String(e).padStart(2,"0");function _o(e,t){const{position:o,uv:n}=e.attributes;for(let a=0;a<o.count;a++){const s=n.getX(a),i=n.getY(a),c=(s-.5)*3.28/Z;o.setXYZ(a,Math.sin(c)*Z,(i-.5)*2.05+(s-.5)*t*.27,(Math.cos(c)-1)*Z+Math.sin(s*Math.PI)*t*.39)}e.computeBoundingSphere()}function qo(e,t){const o=e.getContext("webgl2",{antialias:!0,alpha:!0});if(!o)return;const n=new at({canvas:e,context:o,antialias:!0,alpha:!0}),a=new st(40,1,.1,40),s=new _e,i=new Ot,c=new it(3.28,2.05,32,20),k=c.clone(),f=new _t,h={uRadius:{value:Z},uVelocity:{value:0},uXray:{value:0},uCursor:{value:new rt},uTime:{value:0}};let y=0;const g=Y.map(({img:S},m)=>{const x=i.load(S,()=>t("#textures").textContent=++y);x.colorSpace=qt,x.anisotropy=n.capabilities.getMaxAnisotropy();const b=E=>new ie(c,new ct({uniforms:{...h,uImage:{value:x},uReflection:{value:E}},vertexShader:Io,fragmentShader:Do,transparent:!0,depthWrite:!1})),$=b(0),C=b(1);return C.position.y=-2.11,C.scale.y=-1,$.add(C),$.userData.index=m,s.add($),$});function v(){const{clientWidth:S,clientHeight:m}=e;if(!S||!m)return;const x=Math.min(devicePixelRatio,2);n.setPixelRatio(x),n.setSize(S,m,!1),t("#density").textContent="DPR "+Number(x.toFixed(2)),a.position.z=Z+4.35,a.aspect=S/m;const b=Math.max(2.49,(S<768?4.22:5.88)/a.aspect);a.fov=B.radToDeg(2*Math.atan(b/8.7)),a.updateProjectionMatrix()}return v(),new ResizeObserver(v).observe(e),{uniforms:h,pick(S){_o(k,h.uVelocity.value),f.setFromCamera(S,a);const m=g.filter(b=>b.visible);m.forEach(b=>b.geometry=k);const x=f.intersectObjects(m,!1)[0];return m.forEach(b=>b.geometry=c),x?.object.userData.index},draw(S,m,x){h.uTime.value+=x/1e3,h.uVelocity.value=m,g.forEach((b,$)=>{const C=($-S)*Oo;b.visible=Math.cos(C)>.49,b.visible&&(b.position.set(Math.sin(C)*Z,0,Math.cos(C)*Z),b.rotation.y=C)}),n.render(s,a)}}}function Ho(e,t,o){const n=p=>e.querySelector(p),a=n("#orbit"),s=n("canvas"),i=n("#orbit img");let c,k=!1,f=0,h=0,y=-1,g=0,v,S=0,m=0,x=0;const b=new rt;function $(p){if(p===y)return;y=p;const M=Y[p];n("#ordinal").textContent=Qe(p+1)+" / "+Qe(Y.length),n("#category").textContent=t[M.group],n(".project h3").textContent=M.name,n(".project p").textContent=M.detail,n("#visit").href=M.url,i.src=M.img,i.alt=M.name;const T=[["Three.js PBR","GLSL Shader","GSAP Scrub"],["D2C","Fit Finder","Size UI"],["F&B","Simulator","Franchise"],["Stay","Booking UI","3 Locations"],["D2C","Estimator","10s Quote"],["B2B","MRO","Custom Checkout"],["HR","AI Agent","Automation"]][Math.max(0,p-9)];n("#stack").innerHTML=T.map(j=>"<span>"+j+"</span>").join("")}function C(){c=null,s.hidden=n("#shader").hidden=n("#telemetry").hidden=!0,i.hidden=!1,a.tabIndex=0}if($(0),!o)try{c=qo(s,n)}catch{C()}c||C(),s.addEventListener("webglcontextlost",C),new IntersectionObserver(([p])=>k=p.isIntersecting).observe(s),n("#shader").querySelectorAll("button").forEach((p,M,T)=>p.onclick=()=>{T.forEach(j=>j.setAttribute("aria-pressed",p===j)),c.uniforms.uXray.value=M});function E(p){h=p,x=h-m,c||$(Te(Math.round(h)))}n("#next").onclick=()=>E(Math.round(h)+1),n("#prev").onclick=()=>E(Math.round(h)-1),a.onkeydown=p=>{["ArrowLeft","ArrowRight"].includes(p.key)&&(p.preventDefault(),E(Math.round(h)+(p.key==="ArrowLeft"?-1:1)))};function oe(p){const M=a.getBoundingClientRect();b.set(2*(p.clientX-M.left)/M.width-1,1-2*(p.clientY-M.top)/M.height)}return a.onpointerdown=p=>{!p.isPrimary||p.button!==0||(a.setPointerCapture(p.pointerId),v={x:p.clientX,start:h})},a.onpointermove=p=>{if(oe(p),!v)return;const M=v.x-p.clientX;Math.abs(M)>4&&E(v.start+M/Math.min(480,a.clientWidth*.58))},a.onpointerup=p=>{if(!v)return;const M=v.x-p.clientX;if(Math.abs(M)<5&&c){oe(p);const T=c.pick(b);T!=null&&E(Math.round(f+Te(T-f+8)-8))}else{const T=h-v.start;E(Math.round(v.start)+(Math.abs(M)>32&&Math.abs(T)<.5?Math.sign(M):Math.round(T)))}v=null},a.onpointercancel=()=>{v=null,E(Math.round(h))},{progress(p){m=p*(Y.length-1),S=0,v||(h=m+x)},tick(p){if(!k||!c||document.hidden)return;const M=Math.min(p,80)/1e3;S+=p,!v&&S>135&&(h=Math.round(h));const T=f;f=B.damp(f,h,v?32:14,M),Math.abs(h-f)<5e-4&&(f=h);const j=B.clamp((f-T)/Math.max(.001,M)*.105,-1,1);return g=B.damp(g,j,13,M),Math.abs(g)<.001&&!j&&(g=0),c.uniforms.uCursor.value.lerp(b,.14),$(Te(Math.round(f))),n("#telemetry b").style.transform="scaleX("+Math.abs(g)+")",c.draw(f,g,p),!0}}}function jo(e){const t=new _e;t.background=new We(3225940);for(const[a,s,i,c,k,f,h=16777215]of[[-5,6,4,8,3,6],[6,3,2,1,9,6],[1,-5,1,9,1,4,7904255],[-6,-1,-1,2,7,5],[1,4,-4,10,2,9],[0,1,7,9,1.6,2],[4,-2,-4,5,4,6,2644735]]){const y=new ie(new it(c,k),new Ut({color:new We(h).multiplyScalar(f)}));y.position.set(a,s,i),y.lookAt(0,0,0),t.add(y)}const o=new Bt(e),n=o.fromScene(t,0,.1,30,{size:256});return o.dispose(),t.children.forEach(a=>{a.geometry.dispose(),a.material.dispose()}),n.texture}function Go(e){const t=new Jt;[[-3,1.69],[-1.8,1.69],[-1.12,-.68],[-.49,1.69],[.49,1.69],[1.12,-.68],[1.8,1.69],[3,1.69],[1.86,-1.69],[.52,-1.69],[0,.15],[-.52,-1.69],[-1.86,-1.69]].forEach(([s,i],c)=>t[c?"lineTo":"moveTo"](s,i)),t.closePath();const n=new Qt(t,{depth:.84,bevelThickness:.13,bevelSize:.105,bevelSegments:7});n.center();const a=e.clone();return a.userData.center={value:new O},a.onBeforeCompile=s=>{s.uniforms.uCenter=a.userData.center,s.fragmentShader=`uniform vec3 uCenter;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 pos = -vViewPosition;
      pos.xy = (pos.xy - uCenter.xy)/uCenter.z;
      float r = pos.y + .32*pos.x + .085*pos.x*pos.x + .52;
      vec3 silver = mix(vec3(.22,.29,.43),vec3(1.55),smoothstep(-2.,-.25,r));
      silver = mix(silver,vec3(.014,.024,.06),smoothstep(-.24,-.13,r));
      silver = mix(silver,vec3(.75,.86,1.),smoothstep(-.13,1.45,r));
      silver = mix(silver,vec3(.19,.26,.45),smoothstep(1.45,3.7,r));
      silver += vec3(.58)*exp(-18.*abs(r-1.48));
      outgoingLight = mix(outgoingLight, silver, .92 * smoothstep(.77,.94,normal.z));
      #include <opaque_fragment>`)},new ie(Dt(n,.49),a)}const No=[["ring","blue",.46,.09,.8,2.25,.45,-.65,.35],["box","white",.59,.8,.5,1.24,.45,.68,-.42],["bar","black",.62,.175,.1,1.95,.2,.46,-.7],["loop","volt",.846,.225,.2,1.52,-.35,.88,-.4],["ball","chrome",.53,.24,1,.65],["box","blue",.937,.324,1,1.83,.66,.28,.52],["bar","white",.978,.49,.1,1.9,.34,-.45,.7],["loop","volt",.448,.802,.1,1.52,1.27,.14,.29],["ball","blue",.32,.18,-1,.85],["bar","blue",.684,.93,-.4,2.5,.13,.45,-1.04],["ring","black",.776,.058,0,2.2,.21,.49,.13],["box","blue",.038,.82,1,2.1,.58,-.73,.54],["ring","black",.872,.776,1.45,2.2,.74,.35,-.38],["ball","white",.713,.217,-.1,.92],["rib","chrome",.94,.045,-.25,1.68,.17,.41,-.63],["loop","volt",.99,.645,1,2.3,.68,-.45,.22],["box","white",.975,.955,-.1,1.8,.31,-.35,-.35],["bar","blue",.415,.661,0,1.48,.23,.21,.65],["ball","chrome",.76,.788,1,.84],["loop","volt",.023,.234,0,1.3,.88,.28,-.15],["rib","black",.31,.949,0,1.86,.54,.21,.67],["ball","blue",.494,.615,-.45,.78],["box","blue",.174,.065,-1,1.22,.42,.35,.43],["bar","black",.196,.819,0,1.34,.54,.22,.63],["loop","volt",.564,.94,0,.89,.4,.24,.6],["box","blue",.511,.438,-.5,.94,.72,.4,.35],["ball","white",.361,.744,-.5,.48],["ring","blue",.81,.989,-.5,1.44,.54,.4,.2]],Uo=[[.12,.18],[.8,.399],[.59,.12],[.86,.181],[.35,.15],[.986,.285],[.02,.347],[.197,.388],[.5,.406],[.017,.605],[.82,.074],[.98,.704],[.007,.44],[.717,.18],[.93,.45],[.88,.827],[.02,.768],[.43,.077],[.64,.37],[.013,.105],[.4,.89],[.052,.259],[.99,.106],[.18,.84],[.543,.81],[.23,.055],[.275,.804],[.7,.907]];function Xo(){const e=(s,i,c,k=1)=>new Kt({color:s,metalness:i,roughness:c,clearcoat:k,clearcoatRoughness:.12}),t={blue:e(14591,.38,.19),white:e(15791097,.13,.26,.55),black:e(1185314,.78,.21),volt:e(13172480,.12,.24),chrome:e(13556215,1,.15)};t.volt.emissive.set(7510272),t.blue.emissive.set(5496);const o={ring:new Fe(.355,.145,36,88),loop:new Fe(.456,.044,20,72),box:new It(.86,.86,.86,6,.105),bar:new Ft(.216,.568,10,36),ball:new Wt(.5,40,28),rib:new Xt(.39,.39,.084,56)},n=No.map(([s,i,c,k,f,h,y=0,g=0,v=0],S)=>{let m;if(s==="rib"){m=new Yt;for(let x=-4;x<=4;x++){const b=new ie(o.rib,t[i]);b.position.y=x*.111,m.add(b)}}else m=new ie(o[s],t[i]);return m.scale.setScalar(h),m.rotation.set(y,g,v),{mesh:m,d:h,r:h*.46,home:new O(c,k,f)}}),a=Go(t.chrome);return a.rotation.set(.19,-.56,-.11),n.push({mesh:a,d:6,r:2.8,home:new O(.694,.495,.7)}),n.map((s,i)=>({...s,base:s.mesh.rotation.clone(),rotation:s.mesh.rotation.clone(),v:new O,spin:new O,offset:new O,target:new O,mass:s.mesh===a?6:1,position:new O}))}const Ze=B.clamp,w=new O,Se=new O;function Wo(e,t){w.subVectors(e.position,t.position);const o=w.length(),n=e.radius+t.radius-o;if(n<=0||!o)return;w.divideScalar(o);const a=t.mass/(e.mass+t.mass);e.position.addScaledVector(w,n*a),t.position.addScaledVector(w,-n*(1-a));const s=t.v.dot(w)-e.v.dot(w);if(s<=0)return;const i=2*s;e.v.addScaledVector(w,i*a),t.v.addScaledVector(w,-i*(1-a)),Se.set(w.y,-w.x,w.x*.42),e.spin.addScaledVector(Se,i*.23*a),t.spin.addScaledVector(Se,-i*.23*(1-a))}function Fo(e){const t=e.getContext("webgl2",{antialias:!0,alpha:!0});if(!t)throw Error("WebGL2 unavailable");const o=new at({canvas:e,context:t,antialias:!0,alpha:!0}),n=new _e,a=new st(46,1,.1,80);n.environment=jo(o),n.environmentIntensity=.76;const s=new Ht(16777215,1.65);s.position.set(-4,7,4),n.add(s);const i=new jt(11983103,115,30,.54,1);i.position.set(2,4,7),n.add(i,i.target);const c=new Gt(4.4,11,40,12,!0);c.translate(0,-5.5,0),c.rotateX(-Math.PI/2);const k=new ie(c,new ct({transparent:!0,depthWrite:!1,blending:Nt,vertexShader:`
      varying float glow;
      void main(){
        vec4 p = modelViewMatrix*vec4(position,1.);
        glow = abs(dot(normalMatrix*normal,normalize(-p.xyz)))*smoothstep(0.,.38,uv.y);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying float glow;
      void main(){
        gl_FragColor=vec4(.25,.49,1.,.18*smoothstep(.04,.94,glow));
      }`}));k.position.copy(i.position),n.add(k);const f=Xo(),h=f.at(-1);f.forEach(u=>n.add(u.mesh));const y=new O;let g=!1,v=!1,S=0,m=0,x=24,b=9,$=!1,C=0,E=0,oe=0;const p=u=>{const l=e.getBoundingClientRect();y.set(((u.clientX-l.left)/l.width-.5)*x,(.5-(u.clientY-l.top)/l.height)*b,1)};e.onpointermove=u=>{p(u),g=!0},e.onpointerleave=e.onpointercancel=e.onpointerup=()=>g=!1,e.onclick=u=>{p(u);for(const l of f){w.subVectors(l.position,y);const d=32/(1+.12*w.length())/Math.sqrt(l.mass);w.z+=.7,l.v.addScaledVector(w.normalize(),d),l.spin.set(w.y,-w.x,.45).multiplyScalar(d*.46)}};function M(){const u=$?Math.min(.55,x/9):Math.min(1,x/14.6);f.forEach((l,d)=>{const A=l===h;A&&(l.base.y=$?-.3:-.56);const[G,W]=$?A?[.5,.278]:Uo[d]:[l.home.x,l.home.y],D=l.home.z*u,K=1-D/11,R=!$&&innerWidth<1120?.075:0;l.target.set((G-.5)*x*K,(.5-W+R)*b*K,D);const J=A?0:C,F=A?$?x*.105:Math.min(1.05,x*.055):u*l.d;if(J){const N=$?4:7,Q=Math.floor(d/N),xe=$?.405-Q*.054:.32-Q*.215+R;l.target.lerp(w.set(((d%N+.5)/N-.5)*x,xe*b,1.9),J)}if(l.target.y+=Math.sin(m*.87+d*4)*.115*u*(1-J),l.target.x+=Math.cos(m*.73+d)*.12*u*(1-J),S===2){const N=m*2.65-G*12;l.target.y+=Math.sin(N)*(A?.35:.88)*u,l.target.z+=Math.cos(N)*1.12*u}l.size=A?F*(1-.44*C):B.lerp(F,$?.35:1.22,J),l.radius=l.size*(A?2.31:.46)})}function T(){const{clientWidth:u,clientHeight:l}=e;!u||!l||(o.setPixelRatio(Math.min(devicePixelRatio,1.75,Math.sqrt(28e5/(u*l)))),o.setSize(u,l,!1),a.aspect=u/l,$=u<768,b=22*Math.tan(B.degToRad(23)),x=b*a.aspect,a.position.z=11,a.updateProjectionMatrix(),M(),f.forEach(d=>d.position.copy(d.target)))}T(),new ResizeObserver(T).observe(e),new IntersectionObserver(([u])=>v=u.isIntersecting).observe(e);function j(u){m+=u,C+=((S===1?1:0)-C)*u*8,M();for(const[l,d]of f.entries()){const A=d.position;if(d.v.addScaledVector(w.subVectors(d.target,A),u*(14+C*86)),g){w.subVectors(A,y);const D=d.radius+1.68-w.length();D>0&&(d.v.addScaledVector(w.normalize(),u*D*110/d.mass),d.spin.addScaledVector(Se.set(w.y,-w.x,.2),u*D*15/d.mass))}d.v.multiplyScalar(1-u*(2.95+C*11)),A.addScaledVector(d.v,u),A.z=Ze(A.z,-3,3.35),d.spin.addScaledVector(d.offset,-u*(5+C*48)).multiplyScalar(1-u*(2.85+C*8)),d.offset.addScaledVector(d.spin,u);const G=(1-C)*(d===h?.064:.26),W=1-C*(d===h?.5:.85);d.rotation.set(d.base.x*W+d.offset.x+G*Math.sin(m*.66+l),d.base.y*W+d.offset.y+G*Math.sin(m*.92+l*2),d.base.z*W+d.offset.z+G*Math.sin(m*.5+l))}for(let l=1;l<f.length;l++)for(let d=0;d<l;d++)Wo(f[l],f[d])}return{mode(u){S=u},progress(u){E=u},tick(u){if(!v||E===1||document.hidden)return;for(oe+=Math.min(u,50)/1e3;oe>=1/120;)j(1/120),oe-=1/120;const l=B.smoothstep(E,0,.35),d=B.smoothstep(E,.35,.78),A=B.smoothstep(E,.53,.95),G=g?y.x:x*.19,W=g?y.y:1;i.target.position.lerp(w.set(G,W,0),.17),k.lookAt(i.target.position),a.position.x=B.lerp(a.position.x,g?G*.05:0,.095),a.position.y=B.lerp(a.position.y,g?W*.06:0,.095),a.position.z=11-8.6*l,a.lookAt(0,0,-2);for(const[D,K]of f.entries()){const{mesh:R,position:J}=K;R.position.copy(J),R.rotation.copy(K.rotation);let F=K.size;if(K===h)R.position.lerp(w.set(0,-.52*A,-4.65+A*2),l),R.rotation.y+=l*.79+d*2.84,R.rotation.z-=l*.29+d*.58,R.rotation.x+=d*.36,F=B.lerp(F,.86+A*1.45,l),R.material.userData.center.value.set(R.position.x,R.position.y,F);else if(l){const N=D*2.4+.64*d,Q=Ze((d-D%7*.08)/.52,0,1),xe=(2.25+D%4*.46)*(1-.6*Math.sin(Q*Math.PI)+.85*Q**4);R.position.lerp(w.set(Math.cos(N)*xe,Math.sin(N)*xe,-6+D%5*.96+Q*10.5),l),R.rotation.z+=Q*2.6,F*=1-.52*l}R.scale.setScalar(F)}return o.render(n,a),!0}}}const ut=[["원페이지 랜딩",35e4,4],["기업·브랜드 홈페이지",59e4,7],["아임웹 쇼핑몰·자사몰",89e4,10],["고급 맞춤 기능·3D 브랜드",14e5,14],["24시간 긴급 오류복구",5e4,1]],ht=[["1~3P",0],["4~7P",15e4],["8~12P+",35e4]],ft=[["GSAP 스크롤 인터랙션",2e5,2],["실시간 3D WebGL 히어로",45e4,4],["맞춤 견적·예약·공단API 위젯",3e5,3],["영문 다국어 세팅",25e4,2],["네이버·구글 SEO·GEO 풀세팅",15e4,1]],H=e=>e.toLocaleString("ko-KR")+"원",$e=e=>Math.round(e/10);function Yo({type:e=1,scale:t=0,extras:o=[],tax:n=!1}={}){const a=[ut[e],ht[t],...[...new Set(o)].map(c=>ft[c])],s=a.reduce((c,k)=>c+k[1],0),i=a.reduce((c,k)=>c+(k[2]||0),0);return{items:a,net:s,tax:n,total:s+(n?$e(s):0),days:i,range:i===1?"1일":i+"~"+(i+3)+"일"}}function Ko(e){return["[웹인스튜디오 아임웹 제작 견적]",...e.items.map(([t,o])=>t+" · "+H(o)),"예상 금액 "+H(e.total)+" (VAT "+(e.tax?"포함":"별도")+")","자료 확정 후 영업일 기준 "+e.range,"대표 이주한 010-2789-1093"].join(`
`)}const qe=[["Paperlogy","projectnoonnu/2408-3@1.0/Paperlogy-7Bold.woff2",700],["Wanted Sans Variable","wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/complete/woff2/WantedSansVariable.woff2"],["Pretendard","orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/variable/woff2/PretendardVariable.woff2"],["SUITE","sunn-us/SUITE/fonts/variable/woff2/SUITE-Variable.woff2"],["GmarketSans","projectnoonnu/noonfonts_2001@1.1/GmarketSansMedium.woff",500],["MaruBuri","fonts-archive/MaruBuri/MaruBuri-Regular.woff2",400],["IBM Plex Sans KR","fonts-archive/IBMPlexSansKR/IBMPlexSansKR-Regular.woff2",400],["SUIT","sunn-us/SUIT/fonts/variable/woff2/SUIT-Variable.woff2"]];function mt(e){const t=qe[e][2];return t?e===0?[400,700,800]:[t,700]:[400,500,600,700,800]}function Jo(e,t=700,o=20){const[n,a,s]=qe[e],i=mt(e).includes(Number(t))?Number(t):s||700;let c=a;return e===0?c=a.replace("7Bold",{400:"4Regular",700:"7Bold",800:"8ExtraBold"}[i]):s&&i===700&&(c=a.replace(/Medium|Regular/,"Bold")),`<style>
@font-face {
  font-family: '${n}';
  src: url('https://cdn.jsdelivr.net/gh/${c}') format('${c.endsWith("woff2")?"woff2":"woff"}');
  font-weight: ${s?i:"400 800"};
  font-display: swap;
}
body, .doz_sys .widget_text_wrap, .doz_sys .widget_text_wrap p {
  font-family: '${n}', sans-serif !important;
  font-size: ${Number(o)}px !important;
  font-weight: ${i} !important;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
</style>`}const Qo=["모바일 390px에서 가로 넘침 없음","네이버 서치어드바이저 등록","구글 서치콘솔 등록","메타 타이틀·디스크립션 설정","OG 카톡 미리보기 이미지 설정","상시 문의 동선·전화 버튼 배치","HTTPS·자체 도메인 연결","WebP 이미지 최적화","JSON-LD 구조화 데이터 설정","오픈 후 직접 수정 매뉴얼 보유"],Zo=["390px 화면보다 넓은 표와 이미지의 폭을 조정하세요.","네이버 서치어드바이저에서 소유권을 확인하세요.","구글 서치콘솔에 사이트맵을 제출하세요.","페이지마다 검색 제목과 설명을 작성하세요.","공유 이미지를 등록하고 카톡에서 확인하세요.","모바일에 전화 연결 버튼을 배치하세요.","자체 도메인 연결 후 HTTPS를 확인하세요.","큰 이미지를 WebP로 변환하세요.","맞춤 위젯의 SEO 생성기로 JSON-LD를 만드세요.","관리자용 수정 매뉴얼을 요청하세요."];function en(e){const t=Zo.filter((n,a)=>!e.includes(a)),o=100-t.length*10;return{missing:t,score:o,grade:o>=90?"S":o>=70?"A":o>=50?"B":"C"}}function tn(e,t,o){return o?t===2||e===3?["별도 심사","사업별 지원 요건을 확인하세요."]:["지원 가능 예상",t===0||e===0?"최대 70% · 한도 3,000만 원":"최대 50% · 한도 2,000만 원"]:["가입 확인 필요","산재보험 가입 여부를 확인하세요."]}const He=[["작업용 안전모",23e3],["산업용 장갑 10켤레",13500],["반사 안전조끼",18e3]];function on(e){const t=He.reduce((o,n,a)=>o+n[1]*e[a],0);return{net:t,vat:$e(t),total:t+$e(t)}}function nn(e,t,o){const n=Math.min(5,Math.max(0,Math.round((t-68)/13+(e-172)/20)+o));return{size:["L","XL","2XL","3XL","4XL","5XL"][n],chest:106+n*6}}function an(e,t){const o={"@context":"https://schema.org","@type":"Organization",name:e.trim()||"브랜드명",description:t.trim()||"업종 소개"};return`<script type="application/ld+json">
`+JSON.stringify(o,null,2).replaceAll("<","\\u003c")+`
<\/script>`}const je=()=>pt({icons:{Phone:Lo,ArrowUpRight:ro,Menu:xo,ArrowRight:ao,LayoutGrid:wo,Orbit:$o,Grid3x3:bo,Waves:Bo,VolumeX:To,Volume2:zo,MonitorSmartphone:So,MoveHorizontal:Co,ChevronsRight:fo,Mail:yo,Calculator:po,Type:Vo,ChartNoAxesCombined:ho,MessageCircle:Mo,Boxes:co,CalendarDays:uo,CodeXml:go,BookOpenCheck:io,BadgeCheck:so,Shirt:Ro,Search:Eo,ClipboardList:mo,Building2:lo,Plus:Ao,Minus:ko,Copy:vo,Printer:Po}}),r=e=>document.querySelector(e),z=e=>[...document.querySelectorAll(e)],L=(e,t)=>r(e).innerHTML=t,q=e=>`<i data-lucide="${e}"></i>`,P=(e,t)=>e.map(t).join(""),X=matchMedia("(prefers-reduced-motion: reduce)").matches;V.registerPlugin(_);const ge=new Tt({smoothWheel:!X,lerp:.12,prevent:e=>e.closest(".ws-table-scroll,pre")});ge.on("scroll",_.update);V.ticker.lagSmoothing(0);let de,Le,he=!1,ne=0;function gt(e){const t=r(e);let o=0,n=0;return(a,s)=>{if(!s){o=n=0;return}n++&&(o+=a),o>=600&&(t.textContent=Math.round((n-1)*1e3/o)+" FPS",o=n=0)}}const rn=gt("#count"),sn=gt("#rate");V.ticker.add((e,t)=>{if(ge.raf(e*1e3),rn(t,de?.tick(t)),sn(t,Le?.tick(t)),he||ne){const o=he?V.utils.clamp(-3.5,3.5,ge.velocity*.125):0;ne+=(o-ne)*(1-Math.exp(-t/100)),!o&&Math.abs(ne)<.01&&(ne=0),r("#track").style.setProperty("--skew",ne+"deg")}});let et;function Ie(e){r("#toast").textContent=e,r("#toast").classList.add("shown"),clearTimeout(et),et=setTimeout(()=>r("#toast").classList.remove("shown"),2500)}async function ce(e,t="클립보드에 복사했습니다."){try{await navigator.clipboard.writeText(e)}catch{const o=document.createElement("textarea");o.value=e,o.style.position="fixed",document.body.append(o),o.select();let n=!1;try{n=document.execCommand("copy")}catch{}if(o.remove(),!n)return Ie("클립보드 권한을 확인해 주세요.")}Ie(t)}function le(e,t){z(e+" button").forEach((o,n)=>o.setAttribute("aria-pressed",n===t))}function be(e,t,o,n=0){L(e,P(t,a=>`<button>${a}</button>`)),z(e+" button").forEach((a,s)=>a.onclick=()=>{le(e,s),o(s)}),le(e,n)}function ve(e){X||e.animate([{translate:"0 7px"},{translate:"0 0"}],{duration:280,easing:"ease-out"})}const Ve=[["tools-quote","calculator","셀프 견적"],["tools-font","type","무료 웹폰트"],["tools-seo","chart-no-axes-combined","SEO 진단"],["portfolio","layout-grid","149종 보기"],["contact","message-circle","바로 상담"]];L("aside",P(Ve,([e,t,o])=>`<a href="#${e}">${q(t)}${o}</a>`));function Ge(e){r("nav").classList.toggle("open",e),r("#menu").setAttribute("aria-expanded",e)}r("#menu").onclick=()=>Ge(!r("nav").classList.contains("open"));const cn=()=>r("header").offsetHeight;function vt(e,t=!1){ge.resize();const o=_.getById(e.id==="portfolio"?"gallery-stage":e.id||"none");ge.scrollTo(o?o.start:e,{offset:o||["portfolio","compare-stage"].includes(e.id)?0:-cn(),immediate:t||X,duration:1.13})}function Ne(e,t){const o=Ve.slice(0,3).findIndex(a=>"#"+a[0]===e);o>=0&&$t(o);const n=document.getElementById(e.slice(1));n&&vt(o>=0?"#tabs":n,t)}document.addEventListener("click",e=>{e.target.closest("#menu")||Ge(!1);const t=e.target.closest('a[href^="#"]');t&&(e.preventDefault(),history.pushState(null,"",t.hash),Ne(t.hash))});window.addEventListener("popstate",()=>Ne(location.hash||"#hero"));function De(){de=null,r("#cinema").classList.add("unavailable")}if(X)De();else try{de=Fo(r("#cinema canvas"))}catch{De()}r("#cinema canvas").addEventListener("webglcontextlost",De);let re=!1,ae;function bt(){if(!re)return;ae??(ae=new AudioContext),ae.resume();const e=ae.createOscillator(),t=ae.createGain();e.frequency.value=880;const o=ae.currentTime;t.gain.setValueAtTime(.07,o),t.gain.exponentialRampToValueAtTime(1e-4,o+.29),e.connect(t).connect(ae.destination),e.start(),e.stop(o+.31)}r("#cinema").addEventListener("click",bt);r("#sound").onclick=e=>{re=!re,e.currentTarget.setAttribute("aria-pressed",re),L("#sound",q(re?"volume-2":"volume-x")+"사운드 "+(re?"ON":"OFF")),je()};z(".modes button").forEach((e,t)=>e.onclick=()=>{le(".modes",t),de?.mode(t)});window.addEventListener("keydown",e=>{e.key==="Escape"&&Ge(!1)});const ln=[["./media/flagship_after.webp","공간에 빛을 설계하다","브랜드 사례 보기","#portfolio","3D 공간 미리보기"],["./works/pr_demo-boldfit-mall.webp","내 몸에 맞는 핏","사이즈 찾기","#code-lab","5초 핏 추천"],["./works/pr_workshift-hr-ai.webp","복잡한 신청도 한 번에","조건 조회하기","#code-lab","실시간 조건 조회"]],wt=["① 브랜드·기업","② 쇼핑몰 D2C","③ 공단API·예약"];function yt(e){const[t,o,n,a,s]=ln[e];r("#site").textContent=wt[e].slice(2),r("#visual").src=r(".screen img").src=t,r(".screen b").textContent=o,r(".screen span").textContent=n+" ↗",r(".sample h3").textContent=o,r(".sample a").textContent=n+" ↗",r(".sample a").href=a,r(".sample a").onclick=()=>{e&&z("#widgets button")[e===1?2:0].click()},r(".kpi span").textContent=s,ve(r(".sample"))}be("#industries",wt,yt);yt(0);new ResizeObserver(([e])=>{r("#device").style.setProperty("--fit",e.contentRect.width/390)}).observe(r("#device"));const ze=r(".laser"),xt=[];if(!X){const e=document.createElement("div");e.className="fracture",e.setAttribute("aria-hidden","true");for(let t=0;t<14;t++){const o=document.createElement("i");o.style.top=t*7.1+"%",o.style.setProperty("--angle",(t%2?1:-1)*(t+5)*6+"deg"),e.append(o),xt.push(o)}r(".split").insertBefore(e,ze)}const Ae={v:50};let U=50,ee=!1;function we(e){U=V.utils.clamp(0,100,e),r(".split").classList.toggle("narrow",U<45);for(const[t,o]of xt.entries()){const n=(U+t*7.61)%18/18;o.style.transform="translate3d("+n*(24+t%4*14)+"px,"+n*n*38+"px,0) rotate("+n*193+"deg) scale("+(1-n)+")"}r(".split").classList.toggle("cutting",U>16&&U<84&&!ee),r(".split").style.setProperty("--line",100-U+"%"),ze.setAttribute("aria-valuenow",Math.round(U))}we(50);be("#presets",["템플릿 보기 (15%)","50:50 비교","웹인스튜디오 보기 (88%)"],e=>{ee=!0,V.killTweensOf(Ae);const t=Ae;t.v=U,V.to(t,{v:[15,50,88][e],duration:X?0:.48,onUpdate:()=>we(t.v)})},-1);function Mt(e,t,o=()=>{}){e.onpointerdown=n=>{n.preventDefault(),e.setPointerCapture(n.pointerId),e.focus({preventScroll:!0}),e.onpointermove=t},e.onlostpointercapture=()=>{e.onpointermove=null,o()}}function kt(e){V.killTweensOf(Ae),ee=!0,le("#presets",-1),we(e)}Mt(ze,e=>{const t=r(".split").getBoundingClientRect();kt(100*(t.right-e.clientX)/t.width)});ze.onkeydown=e=>{["ArrowLeft","ArrowRight"].includes(e.key)&&(e.preventDefault(),kt(U+(e.key==="ArrowLeft"?5:-5)))};const dn=[["149종+","직접 눌러보는 라이브 포트폴리오","2027 실시간 3D 10선 + 업종별 웹앱·맞춤 시안","boxes"],["7~10일","자료 확정 후 빠른 정식 오픈","기획·디자인·개발·모바일 검수까지 논스톱","calendar-days"],["12년","대표 직접 기획·디자인·풀스택 개발","영업사원·재하청 0%, 카톡/전화 즉시 소통","code-xml"],["0원","오픈 후 100% 직접 수정 자립 구조","캡처 운영매뉴얼 제공 + 30일 무상 하자보수","book-open-check"]];L("#track",P(dn,([e,t,o,n])=>`<article>${q(n)}<strong>${e}</strong><h3>${t}</h3><p>${o}</p></article>`));L(".certs",P(["KOSA 공식 SW사업자","중소기업확인서 보유","아임웹·카페24·식스샵 공식 파트너","PDF 용역계약서","전자세금계산서 100% 발행"],e=>`<span>${q("badge-check")}${e}</span>`));const Ue=["2027 실시간 3D","브랜드·쇼핑몰","B2B·맞춤 기능"],pn='target="_blank" rel="noopener noreferrer"';Le=Ho(r("#gallery-stage"),Ue,X);L("#gallery",P(Y,e=>`<a href="${e.url}" ${pn}>
  <img loading="lazy" src="${e.img}" alt="${e.name}"><div><small>${Ue[e.group]}</small>${q("arrow-up-right")}
  <h3>${e.name}</h3><p>${e.detail}</p></div></a>`));be("#filter",["전체 (16)",...Ue.map((e,t)=>e+" ("+[10,4,2][t]+")")],e=>{z("#gallery a").forEach((t,o)=>t.hidden=e!==0&&Y[o].group!==e-1),ve(r("#gallery")),_.refresh()});!X&&matchMedia("(hover:hover)").matches&&z("#gallery a").forEach(e=>{e.onpointermove=t=>{const o=e.getBoundingClientRect(),n=(t.clientX-o.left)/o.width,a=(t.clientY-o.top)/o.height;e.style.cssText=`transform:perspective(900px) rotateX(${4-a*8}deg) rotateY(${n*9-4.5}deg);--x:${n*100}%;--y:${a*100}%`},e.onpointerleave=()=>e.removeAttribute("style")});const ue=(e,t,o)=>`<label>${e}<select id="${t}">${P(o,(n,a)=>`<option value="${a}">${n}</option>`)}</select></label>`,Oe=(e,t,o,n,a)=>`<label>${e} <output></output><input id="${t}" type="range" min="${o}" max="${n}" value="${a}"></label>`,Pe=e=>`<button class="btn primary copy">${q("copy")}${e}</button>`,I=e=>+r("#"+e).value,St=["정부지원·공단 조건 조회","관공서·B2B 다품목 자동 견적","체형·사이즈 5초 핏 파인더","SEO · GEO 구조화 데이터 생성"],pe=[2,1,1],un=[ue("업종","biz",["제조","건설","도소매","서비스"])+ue("상시근로자 수","staff",["5인 미만","5~49인","50인 이상"])+ue("산재보험","insured",["가입","미가입"])+"<small>체험용 가상 기준입니다. 실제 지원 여부는 해당 공단 공고에서 확인하세요.</small>",P(He,([e,t],o)=>`<div class="item"><div>${e}<small>${H(t)}</small></div>
    <button data-item="${o}" data-step="-1" aria-label="${e} 감소">${q("minus")}</button><output></output><button data-item="${o}" data-step="1" aria-label="${e} 증가">${q("plus")}</button></div>`),Oe("키","cm",155,195,175)+Oe("몸무게","kg",45,125,75)+ue("핏 스타일","fit",["정핏","세미오버","오버핏"])+"<small>예시 상품의 실측표를 기준으로 추천합니다.</small>",'<label>브랜드명<input id="name" value="웹인스튜디오"></label><label>업종<input id="business" value="아임웹 홈페이지 제작"></label>'];function Ct(e){L("#play",`<h3>${St[e]}</h3>${un[e]}<div class="result" aria-live="polite"></div>${e===1?Pe("견적 요약 복사"):e===3?"<pre data-lenis-prevent></pre>"+Pe("JSON-LD 복사"):""}`);const t=r("#play .result");function o(){if(e===0){const[n,a]=tn(I("biz"),I("staff"),!I("insured"));t.innerHTML=`<b class="signal">${n}</b><strong>${a}</strong>`,ve(t)}else if(e===1){const n=on(pe);z(".item output").forEach((a,s)=>a.textContent=pe[s]),t.innerHTML=`공급가 ${H(n.net)} · VAT 10% ${H(n.vat)}<strong>합계 ${H(n.total)}</strong>`,r("#play .copy").onclick=()=>ce(He.map(([a],s)=>a+" × "+pe[s]).join(`
`)+`
`+t.innerText)}else if(e===2){const{size:n,chest:a}=nn(I("cm"),I("kg"),I("fit"));z("#play output").forEach((s,i)=>s.textContent=i?I("kg")+"kg":I("cm")+"cm"),t.innerHTML=`추천 사이즈<strong>${n} · 가슴둘레 ${a}cm</strong>`}else{const n=r("#name").value,a=r("#business").value;t.innerHTML="Google · 네이버 검색 미리보기<strong></strong>",t.lastChild.textContent=(n||"브랜드명")+" | "+(a||"업종"),r("#play pre").textContent=an(n,a),r("#play .copy").onclick=()=>ce(r("#play pre").textContent)}}r("#play").oninput=o,z(".item button").forEach(n=>n.onclick=()=>{const{item:a,step:s}=n.dataset;pe[a]=Math.max(0,pe[a]+Number(s)),o()}),o(),je(),ve(r("#play"))}be("#widgets",St.map((e,t)=>q(["building-2","clipboard-list","shirt","search"][t])+e),Ct);Ct(0);function $t(e){le("#tabs",e),Ve.slice(0,3).forEach(([t],o)=>r("#"+t).hidden=e!==o),_.refresh()}be("#tabs",["30초 셀프 견적","무료 웹폰트 CSS","SEO·전환율 진단"],e=>{history.replaceState(null,"","#"+Ve[e][0]),$t(e)});const Be=(e,t,o=!1)=>P(t,([n,a,s],i)=>`<label class="option">
  <input type="${o?"radio":"checkbox"}" name="${e}" value="${i}" ${o&&i===(e==="type"?1:0)?"checked":""}>
  <span>${n}</span><small>${o?"":"+"}${H(a)}${s?" · "+(o?"":"+")+s+"일":""}</small></label>`),Ce=e=>z(`input[name="${e}"]:checked`).map(t=>+t.value);L("#tools-quote",`<div class="panel"><h3>제작 유형</h3>${Be("type",ut,!0)}
  <h3>페이지 규모</h3>${Be("pages",ht,!0)}
  <h3>추가 기능</h3>${Be("extra",ft)}</div>
  <div class="panel summary"><h3>예상 제작 견적</h3>
  <label class="option"><input id="tax" type="checkbox">VAT 포함 (10%)</label>
  <div id="total" aria-live="polite"></div>
  ${Pe("이 견적 그대로 복사 (카톡·문자 전송용)")}
  <button class="btn" id="pdf">${q("printer")}공식 견적서 인쇄 / PDF 저장</button>
  <a class="btn dark" href="#contact">이 견적으로 상담하기 ↗</a>
  <small>실제 견적과 일정은 작업 범위 협의 후 확정됩니다. 아임웹 요금제와 도메인 비용은 별도입니다.</small></div>`);let Ee,Lt=!1;function ye(e){const t=Yo({type:Ce("type")[0],scale:Ce("pages")[0],extras:Ce("extra"),tax:r("#tax").checked});Ee=Ko(t),L("#total",`<strong>${H(t.total)}</strong>VAT ${t.tax?"포함":"별도"} · 자료 확정 후 영업일 ${t.range}${P(t.items,([o,n])=>`<div>${o}<b>${H(n)}</b></div>`)}${t.tax?`<div>부가세<b>${H($e(t.net))}</b></div>`:""}`),L("#print",`<h1>웹인스튜디오 제작 견적서</h1><p>${new Date().toLocaleDateString("ko-KR")} 발행 · 사업자등록번호 145-65-00656</p>${r("#total").innerHTML}<p>${r(".summary small").textContent}</p>대표 이주한 · 010-2789-1093 · webinstudio@naver.com`),e&&(Lt=!0,r("#included").textContent=Ee,ve(r("#total strong")))}ye(!1);r("#tools-quote").oninput=()=>ye(!0);r(".summary .copy").onclick=()=>{ye(!0),ce(Ee)};r(".summary a").onclick=()=>ye(!0);r("#pdf").onclick=()=>{ye(!0),window.print()};L("#tools-font",`<div class="panel"><h3>아임웹 눈누 웹폰트 CSS 생성기</h3>
  ${ue("폰트","font",qe.map(e=>e[0]))}
  <label>미리보기 문장<input id="sentence" value="아임웹인데, 아임웹 같지 않게."></label>
  <label>굵기<select id="weight"></select></label>${Oe("크기","size",14,64,32)}
  <div class="result" id="preview"></div></div>
  <div class="panel"><h3>아임웹 Header Code</h3><pre data-lenis-prevent></pre>${Pe("스타일 코드 복사")}</div>`);function At(){const e=mt(I("font")),t=e.includes(I("weight"))?I("weight"):700;L("#weight",P(e,o=>`<option value="${o}">${o}</option>`)),r("#weight").value=t}At();r("#font").addEventListener("input",At);const Pt=document.createElement("style");document.head.append(Pt);function Et(){const e=I("font"),t=I("size"),o=I("weight");r("#tools-font output").textContent=t+"px";const n=Jo(e,o,t);r("#tools-font pre").textContent=n,Pt.textContent=n.slice(7,-8).replace(/body, .+? \{/,"#preview {"),r("#preview").textContent=r("#sentence").value,r("#tools-font .copy").onclick=()=>ce(n)}r("#tools-font").oninput=Et;Et();L("#tools-seo",`<div class="panel"><h3>SEO·전환율 10항목 자가진단</h3>${P(Qo,(e,t)=>`<label class="option"><input type="checkbox" name="seo" value="${t}">${e}</label>`)}</div>
  <div class="panel summary"><div class="gauge"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" pathLength="100"/></svg><strong></strong></div>
  <h3>다음에 할 일</h3><ul></ul></div>`);function Rt(){const{missing:e,score:t,grade:o}=en(Ce("seo"));r(".gauge circle").style.strokeDashoffset=100-t,L(".gauge strong",t+"점<br>"+o+"등급"),L("#tools-seo ul",P(e.length?e:["모두 완료했습니다. 정기적으로 점검해 주세요."],n=>`<li>${n}</li>`))}r("#tools-seo").oninput=Rt;Rt();L("table","<thead><tr><th>비교 항목</th><th>일반 템플릿 대행사</th><th>웹인스튜디오</th></tr></thead><tbody>"+P([["디자인","기성 레이아웃에 콘텐츠 교체","브랜드에 맞춘 화면 설계"],["맞춤 기능","기본 위젯 중심","견적·예약·외부 API 개발"],["진행 방식","영업·제작 담당자 분리","12년 풀스택 대표와 직접 소통"],["모바일 검수","기본 반응형 적용","기기별 화면과 동작 검수"],["오픈 후 관리","수정 건별 문의","직접 수정 매뉴얼과 30일 하자보수"]],e=>"<tr>"+P(e,t=>"<td>"+t+"</td>")+"</tr>")+"</tbody>");L("#steps",P(["무료 범위·견적 안내","PDF 용역계약서 작성","실시간 링크 검수·수정","오픈·SEO·캡처 운영매뉴얼","30일 무상 하자보수"],(e,t)=>`<li><b>0${t+1}</b>${e}</li>`));L("#faq",P([["제작 기간은 얼마나 걸리나요?","기업 홈페이지는 자료 확정 후 보통 영업일 7~10일이 걸립니다. 페이지 수와 맞춤 개발 범위에 따라 계약 전에 일정을 정합니다."],["견적 외에 추가 비용이 있나요?","아임웹 이용료와 도메인, 유료 서비스 이용료는 별도입니다. 계약 범위를 벗어나는 변경은 작업 전 비용을 안내하고 동의를 받습니다."],["오픈 후 직접 수정할 수 있나요?","사진과 문구는 아임웹 관리자에서 직접 바꿀 수 있도록 구성합니다. 화면 캡처가 담긴 운영매뉴얼을 드리며 코드 변경은 별도 문의해 주세요."],["세금계산서와 계약서를 받을 수 있나요?","PDF 용역계약서에 범위와 일정을 명시하고 전자세금계산서를 발행합니다."],["기존 아임웹 사이트 리뉴얼이나 오류 수정도 되나요?","네. 주소와 문제 화면, 원하는 변경 내용을 보내주시면 기존 사이트를 확인해 수정 범위와 일정을 안내합니다."],["맞춤 코드와 API 연동은 어디까지 가능한가요?","자동 견적, 조건 조회, 예약 등을 개발합니다. API 문서와 인증 방식, 아임웹 권한을 확인하고 별도 서버가 필요한지도 안내합니다."]],([e,t])=>`<div><button aria-expanded="false">${e}${q("plus")}</button><div><p>${t}</p></div></div>`));z("#faq button").forEach(e=>e.onclick=()=>e.setAttribute("aria-expanded",e.getAttribute("aria-expanded")!=="true"));const fe=r("#swipe div"),me=r("#swipe");let te=0;function Re(e){te=V.utils.clamp(0,100,e),fe.setAttribute("aria-valuenow",Math.round(te)),me.style.setProperty("--fraction",te/100)}function Xe(){Re(100),me.classList.add("done"),r("#swipe span").textContent="상담 준비 완료",bt(),ce("010-2789-1093","대표 직통번호 010-2789-1093을 복사했습니다."),vt("#inquiry"),r("#inquiry input").focus({preventScroll:!0})}Mt(fe,e=>{me.classList.add("dragging");const t=me.getBoundingClientRect();Re((e.clientX-t.left-fe.offsetWidth/2)/(t.width-fe.offsetWidth)*100)},()=>{me.classList.remove("dragging"),te>=85?Xe():Re(0)});fe.onkeydown=e=>{["Enter"," ","End","ArrowRight","ArrowLeft","Home"].includes(e.key)&&(e.preventDefault(),Re(e.key==="ArrowRight"?te+10:e.key==="ArrowLeft"?te-10:e.key==="Home"?0:100),te>=85&&Xe())};r("#swipe button").onclick=Xe;function Vt(){return["안녕하세요. 아임웹 제작 상담을 신청합니다.",...z("#inquiry input").map(e=>e.parentNode.innerText.trim()+" · "+(e.value.trim()||"미정")),Lt?Ee:""].join(`
`)}r("#brief").onclick=()=>ce(Vt());r("#email").onclick=e=>{e.currentTarget.href="mailto:webinstudio@naver.com?subject="+encodeURIComponent("아임웹 제작 상담 신청")+"&body="+encodeURIComponent(Vt()),Ie("메일 앱에서 내용을 확인한 뒤 보내주세요.")};z("footer a").forEach(e=>{e.target="_blank",e.rel="noopener noreferrer"});je();const tt=r("header");_.addEventListener("refreshInit",()=>r("#daylight").style.transform="");function zt(){const e=Math.max(1,document.documentElement.scrollHeight-innerHeight);r("#ruler").style.transform="scaleX("+V.utils.clamp(0,1,scrollY/e)+")"}window.addEventListener("scroll",zt,{passive:!0});new ResizeObserver(zt).observe(document.body);function Me(){const e=tt.offsetHeight*.6,t=["#compare-stage","#tools","#process"].some(o=>{if(o==="#compare-stage"&&(_.getById("hero")?.progress??1)<.91)return!1;const n=r(o).getBoundingClientRect();return n.top<=e&&n.bottom>e});tt.classList.toggle("glass",!t)}const se=(e,t,o)=>V.utils.clamp(0,1,(e-t)/(o-t));function ot(e){de?.progress(e);const t=V.parseEase("power1.inOut")(se(e,0,.35)),o=se(e,.13,.35),n=r("#hero");n.style.setProperty("--split",t),n.style.setProperty("--fade",o),r(".intro").inert=o>=.5,r(".controls").inert=e>.32,r("#daylight").style.transform=e>.78&&e<1?"translateY("+(e-1)*160+"svh)":"",r("#compare-stage").style.clipPath=e>=1?"none":"circle("+se(e,.78,1)*72+"vmax at 50% 50%)"}function nt(e){const t=1-se(e,0,.25),o=se(e,.25,.72),n=r("#explosion");n.style.setProperty("--tilt",t),n.style.setProperty("--pop",se(e,.25,.51)),ee||we(16+68*o)}function ke(e,t,o,n){return _.create({id:e,onToggle:n,trigger:"#"+e,start:"top top",end:t,pin:!0,scrub:!0,immediateRender:!1,onUpdate:a=>o(a.progress),onRefresh:a=>o(a.progress)})}X?_.create({start:0,end:"max",onUpdate:Me,onRefresh:Me}):(V.matchMedia().add({desktop:"(min-width:1024px)",tall:"(min-height:700px)",proof:"(min-height:740px)",all:"all"},({conditions:t})=>{const{desktop:o,tall:n,proof:a}=t;if(o&&de&&(r("#daylight").classList.add("iris"),ke("hero","+=160%",ot)),o&&n&&ke("compare-stage","+=160%",nt,s=>{!s.isActive&&!s.progress&&ee&&(ee=!1,V.killTweensOf(Ae),le("#presets",-1),nt(0))}),o&&a){const s=r("#track");let i=0;const c=()=>(i=k.at(-1).offsetLeft+k.at(-1).offsetWidth-s.clientWidth,"+="+i),k=z("#track article"),f=k.map(y=>{const g=y.querySelector("strong"),v=g.textContent;return g.setAttribute("aria-label",v),g.innerHTML=v.replace(/\d/g,S=>'<span class="digit" aria-hidden="true"><i>'+[4,3,2,1,0].map(m=>(+S+m)%10).join("<br>")+"</i></span>"),g});he=ke("proof-world",c,y=>{s.style.transform="translate3d("+-i*y+"px,0,0)",r("#track-progress i").style.transform="scaleX("+y+")",f.forEach((g,v)=>{const S=k[v].offsetLeft<s.clientWidth+i*y;g.classList.toggle("rolling",S&&y>0)})},y=>he=y.isActive).isActive}return o&&!r("#orbit canvas").hidden&&ke("gallery-stage","+=240%",Le.progress),_.create({start:0,end:"max",onUpdate:Me,onRefresh:Me}),()=>{he=!1,r("#daylight").classList.remove("iris"),ot(0),r("#compare-stage").style.clipPath="",r("#explosion").removeAttribute("style"),ee||we(50),r("#track").style.transform="",z("#track strong[aria-label]").forEach(s=>s.textContent=s.getAttribute("aria-label")),Le.progress(0)}}),V.from("#contact h2",{y:48,immediateRender:!1,scrollTrigger:{trigger:"#contact",start:"top bottom",end:"top center",scrub:!0,immediateRender:!1}}));document.fonts.ready.then(()=>{_.refresh(),location.hash&&Ne(location.hash,!0)});
