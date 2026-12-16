import{g as y,S as Y,L as ht}from"./motion-4pB49c6k.js";import{W as ut,P as mt,R as ft,t as gt}from"./three-DXoG8HDN.js";import{c6 as ze,P as vt,c7 as wt,V as E,C as Le,s as oe,aA as bt,t as yt,c8 as xt,c9 as Mt,ca as kt,cb as Ae,cc as $t,cd as St,ce as Ct,cf as Lt,cg as Oe}from"./three-core-shbuBYi5.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function o(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(a){if(a.ep)return;a.ep=!0;const r=o(a);fetch(a.href,r)}})();/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const De=([e,t,o])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(a=>{n.setAttribute(a,String(t[a]))}),o?.length&&o.forEach(a=>{const r=De(a);n.appendChild(r)}),n},At=(e,t={})=>{const n={...Be,...t};return De(["svg",n,e])};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Et=(...e)=>{const t=new Set;for(const o of e)if(typeof o=="string")for(const n of o.split(/\s+/))n&&t.add(n);return[...t].join(" ")};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee=e=>{if(e==null||typeof e!="object")return!1;for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&e[t]!=null)return!0;return!1};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pt=e=>{let t="",o=!1;for(const n of e){if(n==="-"||n==="_"||n<=" "){o=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=o?n.toUpperCase():n,o=!1}return t};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tt=e=>{const t=Pt(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vt=e=>Array.from(e.attributes).reduce((t,o)=>(t[o.name]=o.value,t),{}),Pe=e=>typeof e=="string"?e.split(" ").filter(Boolean):!e||!e.class?[]:e.class&&typeof e.class=="string"?e.class.split(" ").filter(Boolean):e.class&&Array.isArray(e.class)?e.class.filter(Boolean):[],Te=(e,{nameAttr:t,icons:o,attrs:n})=>{const a=e.getAttribute(t);if(a==null)return;const r=Tt(a),c=o[r];if(!c)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);const d=Vt(e),g=Ee(d)||Ee(n)?{}:{"aria-hidden":"true"},M={...Be,"data-lucide":a,...g,...n,...d},P=Pe(d),v=Pe(n),b=Et("lucide",`lucide-${a}`,...P,...v);b&&Object.assign(M,{class:b});const k=At(c,M);return e.parentNode?.replaceChild(k,e)};/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rt=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zt=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ot=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"}],["path",{d:"m16 9-5.5 5.5L8 12"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bt=[["path",{d:"M12 5v16"}],["path",{d:"m16 12 2 2 4-4"}],["path",{d:"M22 6V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2h4.001A2 2 0 0 0 22 17v-1.344"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dt=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const It=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18"}],["path",{d:"M16 10h.01"}],["path",{d:"M12 10h.01"}],["path",{d:"M8 10h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M8 18h.01"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ht=[["path",{d:"M8 2v3"}],["path",{d:"M16 2v3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M8 13h.01"}],["path",{d:"M12 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M8 17h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M16 17h.01"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gt=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nt=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qt=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wt=[["path",{d:"m18 16 4-4-4-4"}],["path",{d:"m6 8-4 4 4 4"}],["path",{d:"m14.5 4-5 16"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jt=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ut=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xt=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ft=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kt=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jt=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yt=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qt=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zt=[["path",{d:"M10 14v4"}],["path",{d:"M18 5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7"}],["path",{d:"M7 18h4"}],["rect",{x:"15",y:"9",width:"7",height:"12",rx:"2"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eo=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const to=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oo=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const no=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ao=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const so=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ro=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const io=[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const co=[["path",{d:"M12 4v16"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}],["path",{d:"M9 20h6"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lo=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const po=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ho=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];/**
 * @license lucide v1.93.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=({icons:e={},nameAttr:t="data-lucide",attrs:o={},root:n=document,inTemplates:a}={})=>{if(!Object.values(e).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${t}]`)).forEach(c=>Te(c,{nameAttr:t,icons:e,attrs:o})),a&&Array.from(n.querySelectorAll("template")).forEach(d=>Ie({icons:e,nameAttr:t,attrs:o,root:d.content,inTemplates:a})),t==="data-lucide"){const c=n.querySelectorAll("[icon-name]");c.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(c).forEach(d=>Te(d,{nameAttr:"icon-name",icons:e,attrs:o})))}};function uo(e){const t=new ze;t.background=new Le(3225940);for(const[a,r,c,d,g,M,P=16777215]of[[-5,6,4,8,3,6],[6,3,2,1,9,6],[1,-5,1,9,1,4,7904255],[-6,-1,-1,2,7,5],[1,4,-4,10,2,9],[0,1,7,9,1.6,2],[4,-2,-4,5,4,6,2644735]]){const v=new oe(new bt(d,g),new yt({color:new Le(P).multiplyScalar(M)}));v.position.set(a,r,c),v.lookAt(0,0,0),t.add(v)}const o=new mt(e),n=o.fromScene(t,0,.1,30,{size:256});return o.dispose(),t.children.forEach(a=>{a.geometry.dispose(),a.material.dispose()}),n.texture}function mo(e){const t=new Ct;[[-3,1.69],[-1.8,1.69],[-1.12,-.68],[-.49,1.69],[.49,1.69],[1.12,-.68],[1.8,1.69],[3,1.69],[1.86,-1.69],[.52,-1.69],[0,.15],[-.52,-1.69],[-1.86,-1.69]].forEach(([r,c],d)=>t[d?"lineTo":"moveTo"](r,c)),t.closePath();const n=new Lt(t,{depth:.84,bevelThickness:.13,bevelSize:.105,bevelSegments:7});n.center();const a=e.clone();return a.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 pos = -vViewPosition;
      float r = pos.y + .32*pos.x + .085*pos.x*pos.x + .52;
      vec3 silver = mix(vec3(.22,.29,.43),vec3(1.55),smoothstep(-2.,-.25,r));
      silver = mix(silver,vec3(.014,.024,.06),smoothstep(-.24,-.13,r));
      silver = mix(silver,vec3(.75,.86,1.),smoothstep(-.13,1.45,r));
      silver = mix(silver,vec3(.19,.26,.45),smoothstep(1.45,3.7,r));
      silver += vec3(.58)*exp(-18.*abs(r-1.48));
      outgoingLight = mix(outgoingLight, silver, smoothstep(.77,.94,normal.z));
      #include <opaque_fragment>`)},new oe(gt(n,.49),a)}const fo=[["ring","blue",-8.4,1.15,1.2,4.55,.35,-.61,.45],["box","white",-5.35,-1.64,.4,2.18,.42,.49,-.4],["bar","black",-5.1,3.48,.1,2.9,.2,.46,-.7],["loop","volt",-4.27,1.48,0,1.48,-.35,.87,-.2],["ball","chrome",-6.32,.05,1,1.03],["box","blue",-10.35,-2.86,1,2.38,.66,.28,.5],["bar","white",-11.96,2.38,.1,2.7,.34,-.45,.7],["loop","volt",-8,-3.42,.1,2.17,1.27,.14,.29],["ball","blue",-1.89,3.36,-1,1.18],["bar","blue",-2.55,-3.42,-.4,2.67,.13,.45,-1.04],["ring","black",1.55,3.94,0,2.54,.21,.49,.13],["box","blue",6.96,1.28,1,3.34,.58,-.73,.54],["ring","black",5.72,-2.39,1.45,3.25,.74,.35,-.38],["ball","white",4.15,2.82,-.1,1.73],["rib","chrome",10.93,2.12,-.25,2.36,.17,.41,-.63],["loop","volt",9.85,-1.42,1,2.92,.68,-.45,.22],["box","white",11.42,-3.04,-.1,2.1,.31,-.35,-.35],["bar","blue",8.25,-3.09,0,1.8,.23,.21,.65],["ball","chrome",3.92,-1.12,1,.94],["loop","volt",1.47,-3.41,0,1.46,.88,.28,-.15],["rib","black",-11.78,-.62,0,1.88,.54,.21,.67],["ball","blue",9.08,3.95,-.45,1.24]],go=[[-.29,.266],[.23,-.245],[-.05,.49],[.14,.25],[-.25,-.187],[-.433,-.352],[.27,.45],[-.084,-.335],[-.056,.32],[-.49,.007],[-.25,-.54],[.422,.132],[.436,-.315],[.438,.366],[-.5,.19],[.405,-.099],[-.46,.458],[.015,-.478],[.31,.296],[-.405,-.135],[-.441,-.52],[.012,-.212]],vo=[6,0,2,8,10,13,21,14,20,4,3,-1,-1,18,11,15,5,7,1,9,19,12,17,16],wo=[16,2,6,13,0,8,3,18,14,-1,-1,11,9,4,21,15,19,7,1,12,5,20,17,10];function bo(){const e=(c,d,g,M=1)=>new St({color:c,metalness:d,roughness:g,clearcoat:M,clearcoatRoughness:.12}),t={blue:e(14591,.38,.19),white:e(15791097,.13,.26,.55),black:e(1185314,.78,.21),volt:e(13172480,.12,.24),chrome:e(13556215,1,.15)};t.volt.emissive.set(7510272),t.blue.emissive.set(5496);const o=e(803583,.09,.12);o.transmission=.42,o.thickness=.5;const n={ring:new Ae(.355,.145,36,88),loop:new Ae(.456,.044,20,72),box:new ft(.86,.86,.86,6,.105),bar:new kt(.216,.568,10,36),ball:new Mt(.5,40,28),rib:new xt(.39,.39,.084,56)},a=fo.map(([c,d,g,M,P,v,b=0,k=0,S=0],A)=>{let m;if(c==="rib"){m=new $t;for(let O=-4;O<=4;O++){const B=new oe(n.rib,t[d]);B.position.y=O*.111,m.add(B)}}else m=new oe(n[c],A===8?o:t[d]);return m.scale.setScalar(v),m.rotation.set(b,k,S),{mesh:m,d:v,r:v*.46,home:new E(g,M+.22,P)}}),r=mo(t.chrome);return r.rotation.set(.12,-.28,-.11),a.push({mesh:r,d:6,r:2.8,home:new E(0,.42,1.2)}),a.map((c,d)=>({...c,base:c.mesh.rotation.clone(),v:new E,spin:new E,offset:new E,target:new E,mass:d===22?5:1}))}const yo=Oe.clamp,h=new E,ee=new E;function xo(e,t){h.subVectors(e.mesh.position,t.mesh.position);const o=h.length(),n=e.radius+t.radius-o;if(n<=0||!o)return;h.divideScalar(o);const a=t.mass/(e.mass+t.mass);e.mesh.position.addScaledVector(h,n*a),t.mesh.position.addScaledVector(h,-n*(1-a));const r=t.v.dot(h)-e.v.dot(h);if(r<=0)return;const c=1.77*r;e.v.addScaledVector(h,c*a),t.v.addScaledVector(h,-c*(1-a)),ee.set(h.y,-h.x,h.x*.42),e.spin.addScaledVector(ee,c*.23*a),t.spin.addScaledVector(ee,-c*.23*(1-a))}function Mo(e,t){const o=e.getContext("webgl2",{antialias:!0,alpha:!0});if(!o)throw Error("WebGL2 unavailable");const n=new ut({canvas:e,context:o,antialias:!0,alpha:!0}),a=new ze,r=new vt(28,1,.1,80);a.environment=uo(n),a.environmentIntensity=.76;const c=new wt(16777215,1.65);c.position.set(-4,7,4),a.add(c);const d=bo();d.forEach(i=>a.add(i.mesh));const g=new E;let M=!1,P=!0,v=0,b=0,k=24,S=9,A=!1,m=0,O=0,B=0;const $e=i=>{const p=e.getBoundingClientRect();g.set(((i.clientX-p.left)/p.width-.5)*k,(.5-(i.clientY-p.top)/p.height)*S,1)};e.onpointermove=i=>{$e(i),M=!0},e.onpointerleave=e.onpointercancel=e.onpointerup=()=>M=!1,e.onclick=i=>{$e(i);for(const p of d){h.subVectors(p.mesh.position,g);const l=(t?5:32)/(1+.12*h.length())/Math.sqrt(p.mass);h.z+=.7,p.v.addScaledVector(h.normalize(),l),p.spin.set(h.y,-h.x,.45).multiplyScalar(l*.46)}};function Se(){d.forEach((i,p)=>{const l=p===22,V=A?l?.55:.52:Math.min(1,S/8.1),N=i.home.x*k/24,q=i.home.y*S/9;if(i.target.set(N,q,i.home.z),A&&!l){const[T,de]=go[p];i.target.set(T*k,de*S,i.home.z*.65)}const C=l?0:m;if(C>0){const T=(A?wo:vo).indexOf(p),de=T%8,lt=Math.floor(T/8),dt=(de-3.5)*k/8.6,pt=(1-lt)*S*.26+.48;A?i.target.lerp(h.set((T%4-1.5)*k/4,(2.5-Math.floor(T/4))*S/7+.36,0),C):i.target.lerp(h.set(dt,pt,0),C)}if(t||(i.target.y+=Math.sin(b*.87+p*4)*.17*(1-C),i.target.x+=Math.cos(b*.73+p)*.18*(1-C)),v===2){const T=Math.sin(b*2.65-i.home.x*.55);i.target.y+=T*(l?.45:.88),i.target.z+=Math.cos(b*2.65-i.home.x*.55)*1.12}l&&A&&(i.target.y+=m*.49);const le=V*(l?1-m*.39:Oe.lerp(i.d,Math.min(i.d,1.79),C));i.radius=l?i.r*le:le*.455,i.mesh.scale.setScalar(le)})}function Ce(){const{clientWidth:i,clientHeight:p}=e;!i||!p||(n.transmissionResolutionScale=.35,n.setPixelRatio(Math.min(devicePixelRatio,2)),n.setSize(i,p,!1),r.aspect=i/p,A=r.aspect<1.48,k=A?Math.min(10,9*r.aspect):24,S=k/r.aspect,r.position.z=S/(2*Math.tan(14*Math.PI/180)),r.updateProjectionMatrix(),Se(),d.forEach(l=>l.mesh.position.copy(l.target)))}Ce(),new ResizeObserver(Ce).observe(e),new IntersectionObserver(([i])=>P=i.isIntersecting).observe(e);function ct(i){t||(b+=i),m+=((v===1?1:v===2?0:O)-m)*i*8,Se();for(const[p,l]of d.entries()){const V=l.mesh.position;if(l.v.addScaledVector(h.subVectors(l.target,V),i*(14+m*86)),M){h.subVectors(V,g);const C=l.radius+1.68-h.length();C>0&&(l.v.addScaledVector(h.normalize(),i*C*110/l.mass),l.spin.addScaledVector(ee.set(h.y,-h.x,.2),i*C*15/l.mass))}l.v.multiplyScalar(1-i*(2.95+m*11)),V.addScaledVector(l.v,i),V.z=yo(V.z,-3,3.35),l.spin.addScaledVector(l.offset,-i*(5+m*48)).multiplyScalar(1-i*(2.85+m*8)),l.offset.addScaledVector(l.spin,i);const N=(t?0:1-m)*(p===22?.064:.26),q=1-m*(p===22?.5:.85);l.mesh.rotation.set(l.base.x*q+l.offset.x+N*Math.sin(b*.66+p),l.base.y*q+l.offset.y+N*Math.sin(b*.92+p*2),l.base.z*q+l.offset.z+N*Math.sin(b*.5+p))}for(let p=1;p<d.length;p++)for(let l=0;l<p;l++)xo(d[p],d[l])}return{mode(i){v=i},progress(i){O=i},tick(i){if(!(!P||document.hidden)){for(B+=Math.min(i,50)/1e3;B>=1/120;)ct(1/120),B-=1/120;n.render(a,r)}}}}const _e=[["원페이지 랜딩",35e4,4],["기업·브랜드 홈페이지",59e4,7],["아임웹 쇼핑몰·자사몰",89e4,10],["고급 맞춤 기능·3D 브랜드",14e5,14],["24시간 긴급 오류복구",5e4,1]],He=[["1~3P",0],["4~7P",15e4],["8~12P+",35e4]],Ge=[["GSAP 스크롤 인터랙션",2e5,2],["실시간 3D WebGL 히어로",45e4,4],["맞춤 견적·예약·공단API 위젯",3e5,3],["영문 다국어 세팅",25e4,2],["네이버·구글 SEO·GEO 풀세팅",15e4,1]],L=e=>e.toLocaleString("ko-KR")+"원",ne=e=>Math.round(e/10);function ko({type:e=1,scale:t=0,extras:o=[],tax:n=!1}={}){const a=[_e[e],He[t],...[...new Set(o)].map(d=>Ge[d])],r=a.reduce((d,g)=>d+g[1],0),c=a.reduce((d,g)=>d+(g[2]||0),0);return{items:a,net:r,tax:n,total:r+(n?ne(r):0),days:c,range:c===1?"1일":c+"~"+(c+3)+"일"}}function $o(e){return["[웹인스튜디오 아임웹 제작 견적]",...e.items.map(([t,o])=>t+" · "+L(o)),"예상 금액 "+L(e.total)+" (VAT "+(e.tax?"포함":"별도")+")","자료 확정 후 영업일 기준 "+e.range,"대표 이주한 010-2789-1093"].join(`
`)}const fe=[["Paperlogy","projectnoonnu/2408-3@1.0/Paperlogy-7Bold.woff2",700],["Wanted Sans Variable","wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/complete/woff2/WantedSansVariable.woff2"],["Pretendard","orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/variable/woff2/PretendardVariable.woff2"],["SUITE","sunn-us/SUITE/fonts/variable/woff2/SUITE-Variable.woff2"],["GmarketSans","projectnoonnu/noonfonts_2001@1.1/GmarketSansMedium.woff",500],["MaruBuri","fonts-archive/MaruBuri/MaruBuri-Regular.woff2",400],["IBM Plex Sans KR","fonts-archive/IBMPlexSansKR/IBMPlexSansKR-Regular.woff2",400],["SUIT","sunn-us/SUIT/fonts/variable/woff2/SUIT-Variable.woff2"]];function Ne(e){const t=fe[e][2];return t?e===0?[400,700,800]:[t,700]:[400,500,600,700,800]}function So(e,t=700,o=20){const[n,a,r]=fe[e],c=Ne(e).includes(Number(t))?Number(t):r||700;let d=a;return e===0?d=a.replace("7Bold",{400:"4Regular",700:"7Bold",800:"8ExtraBold"}[c]):r&&c===700&&(d=a.replace(/Medium|Regular/,"Bold")),`<style>
@font-face {
  font-family: '${n}';
  src: url('https://cdn.jsdelivr.net/gh/${d}') format('${d.endsWith("woff2")?"woff2":"woff"}');
  font-weight: ${r?c:"400 800"};
  font-display: swap;
}
body, .doz_sys .widget_text_wrap, .doz_sys .widget_text_wrap p {
  font-family: '${n}', sans-serif !important;
  font-size: ${Number(o)}px !important;
  font-weight: ${c} !important;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
</style>`}const Co=["모바일 390px에서 가로 넘침 없음","네이버 서치어드바이저 등록","구글 서치콘솔 등록","메타 타이틀·디스크립션 설정","OG 카톡 미리보기 이미지 설정","상시 문의 동선·전화 버튼 배치","HTTPS·자체 도메인 연결","WebP 이미지 최적화","JSON-LD 구조화 데이터 설정","오픈 후 직접 수정 매뉴얼 보유"],Lo=["390px 화면보다 넓은 표와 이미지의 폭을 조정하세요.","네이버 서치어드바이저에서 소유권을 확인하세요.","구글 서치콘솔에 사이트맵을 제출하세요.","페이지마다 검색 제목과 설명을 작성하세요.","공유 이미지를 등록하고 카톡에서 확인하세요.","모바일에 전화 연결 버튼을 배치하세요.","자체 도메인 연결 후 HTTPS를 확인하세요.","큰 이미지를 WebP로 변환하세요.","맞춤 위젯의 SEO 생성기로 JSON-LD를 만드세요.","관리자용 수정 매뉴얼을 요청하세요."];function Ao(e){const t=Lo.filter((n,a)=>!e.includes(a)),o=100-t.length*10;return{missing:t,score:o,grade:o>=90?"S":o>=70?"A":o>=50?"B":"C"}}function Eo(e,t,o){return o?t===2||e===3?["별도 심사","사업별 지원 요건을 확인하세요."]:["지원 가능 예상",t===0||e===0?"최대 70% · 한도 3,000만 원":"최대 50% · 한도 2,000만 원"]:["가입 확인 필요","산재보험 가입 여부를 확인하세요."]}const ge=[["작업용 안전모",23e3],["산업용 장갑 10켤레",13500],["반사 안전조끼",18e3]];function Po(e){const t=ge.reduce((o,n,a)=>o+n[1]*e[a],0);return{net:t,vat:ne(t),total:t+ne(t)}}function To(e,t,o){const n=Math.min(5,Math.max(0,Math.round((t-68)/13+(e-172)/20)+o));return{size:["L","XL","2XL","3XL","4XL","5XL"][n],chest:106+n*6}}function Vo(e,t){const o={"@context":"https://schema.org","@type":"Organization",name:e.trim()||"브랜드명",description:t.trim()||"업종 소개"};return`<script type="application/ld+json">
`+JSON.stringify(o,null,2).replaceAll("<","\\u003c")+`
<\/script>`}const ve=[{img:"./works/v2027_01.webp",url:"https://webinstudio.co.kr/demos/v2027/01-gyeolchim-t33/",name:"결침 GYEOLCHIM T33",detail:"하이파이 3D 턴테이블·컨피규레이터",group:0},{img:"./works/v2027_02.webp",url:"https://webinstudio.co.kr/demos/v2027/02-kairo-arena/",name:"카이로 아레나",detail:"3D 스타디움 좌석·QR 티켓",group:0},{img:"./works/v2027_03.webp",url:"https://webinstudio.co.kr/demos/v2027/03-solace-penthouse/",name:"솔라스 한남",detail:"3D 펜트하우스·실시간 채광",group:0},{img:"./works/v2027_04.webp",url:"https://webinstudio.co.kr/demos/v2027/04-aegis-hypercar/",name:"아이기스 GT-9",detail:"3D 하이퍼카·액티브 윙",group:0},{img:"./works/v2027_05.webp",url:"https://webinstudio.co.kr/demos/v2027/05-stridex-footwear/",name:"스트라이드X X-01",detail:"5겹 3D 카본 러닝화 분해",group:0},{img:"./works/v2027_06.webp",url:"https://webinstudio.co.kr/demos/v2027/06-nova-drink/",name:"노바 보태니컬",detail:"3D 탄산 캔·팩 빌더 자사몰",group:0},{img:"./works/v2027_07.webp",url:"https://webinstudio.co.kr/demos/v2027/07-pyro-core/",name:"파이로 코어",detail:"96타워 AI 데이터센터 견적",group:0},{img:"./works/v2027_08.webp",url:"https://webinstudio.co.kr/demos/v2027/08-kinetix-freight/",name:"키네틱스 로지스",detail:"3D 항만·FCL/LCL 운임계산",group:0},{img:"./works/v2027_09.webp",url:"https://webinstudio.co.kr/demos/v2027/09-verve-tailor/",name:"베르브 아틀리에",detail:"3D 비스포크 수트 모노그램",group:0},{img:"./works/v2027_10.webp",url:"https://webinstudio.co.kr/demos/v2027/10-brasa-grill/",name:"브라사 서울",detail:"6겹 3D 와규 버거 빌더",group:0},{img:"./works/pr_demo-boldfit-mall.webp",url:"https://webinstudio.co.kr/demos/preview/demo-boldfit-mall/",name:"볼드핏 BOLDFIT",detail:"빅사이즈 D2C·5초 핏 파인더",group:1},{img:"./works/pr_demo-miru-fnb.webp",url:"https://webinstudio.co.kr/demos/preview/demo-miru-fnb/",name:"미루에프엔비",detail:"90호점 F&B·가맹 시뮬레이터",group:1},{img:"./works/pr_demo-soram-hanok.webp",url:"https://webinstudio.co.kr/demos/preview/demo-soram-hanok/",name:"소람신한옥·스테이",detail:"목구조 건축·3지역 스테이 예약",group:1},{img:"./works/pr_demo-velvetshade.webp",url:"https://webinstudio.co.kr/demos/preview/demo-velvetshade/",name:"벨벳셰이드",detail:"커튼·블라인드 10초 견적",group:1},{img:"./works/pr_demo-procure-one.webp",url:"https://webinstudio.co.kr/demos/preview/demo-procure-one/",name:"프로큐어원 MRO",detail:"관공서 다품목 견적·맞춤결제",group:2},{img:"./works/pr_workshift-hr-ai.webp",url:"https://webinstudio.co.kr/demos/preview/workshift-hr-ai/",name:"워크시프트 OS",detail:"AI 계약서·기업 업무 자동화",group:2}],we=()=>Ie({icons:{Phone:no,ArrowUpRight:zt,Menu:Jt,ArrowRight:Rt,LayoutGrid:Xt,Maximize:Kt,Orbit:oo,Grid3x3:Ut,Waves:ho,MousePointer2:eo,VolumeX:po,Volume2:lo,MonitorSmartphone:Zt,MoveHorizontal:to,ChevronsRight:Nt,Mail:Ft,Calculator:_t,Type:co,ChartNoAxesCombined:Gt,MessageCircle:Yt,Boxes:Dt,CalendarDays:Ht,CodeXml:Wt,BookOpenCheck:Bt,BadgeCheck:Ot,Shirt:io,Search:ro,ClipboardList:qt,Building2:It,Plus:ao,Minus:Qt,Copy:jt,Printer:so}}),s=e=>document.querySelector(e),x=e=>[...document.querySelectorAll(e)],u=(e,t)=>s(e).innerHTML=t,$=e=>`<i data-lucide="${e}"></i>`,f=(e,t)=>e.map(t).join(""),z=matchMedia("(prefers-reduced-motion: reduce)").matches;y.registerPlugin(Y);const _=new ht({smoothWheel:!z,lerp:.12,prevent:e=>e.closest(".ws-table-scroll,pre")});_.on("scroll",Y.update);y.ticker.lagSmoothing(0);let H;y.ticker.add((e,t)=>{_.raf(e*1e3),H?.tick(t)});let Ve;function he(e){s("#toast").textContent=e,s("#toast").classList.add("shown"),clearTimeout(Ve),Ve=setTimeout(()=>s("#toast").classList.remove("shown"),2500)}async function G(e,t="클립보드에 복사했습니다."){try{await navigator.clipboard.writeText(e)}catch{const o=document.createElement("textarea");o.value=e,o.style.position="fixed",document.body.append(o),o.select();let n=!1;try{n=document.execCommand("copy")}catch{}if(o.remove(),!n)return he("클립보드 권한을 확인해 주세요.")}he(t)}function K(e,t){x(e+" button").forEach((o,n)=>o.setAttribute("aria-pressed",n===t))}function Q(e,t,o,n=0){u(e,f(t,a=>`<button>${a}</button>`)),x(e+" button").forEach((a,r)=>a.onclick=()=>{K(e,r),o(r)}),K(e,n)}function J(e){z||e.animate([{translate:"0 7px"},{translate:"0 0"}],{duration:280,easing:"ease-out"})}const ie=[["tools-quote","calculator","셀프 견적"],["tools-font","type","무료 웹폰트"],["tools-seo","chart-no-axes-combined","SEO 진단"],["portfolio","layout-grid","149종 보기"],["contact","message-circle","바로 상담"]];u("aside",f(ie,([e,t,o])=>`<a href="#${e}">${$(t)}${o}</a>`));function be(e){s("nav").classList.toggle("open",e),s("#menu").setAttribute("aria-expanded",e)}s("#menu").onclick=()=>be(!s("nav").classList.contains("open"));const Ro=()=>s("header").offsetHeight;function qe(e,t=!1){_.resize(),_.scrollTo(e,{offset:-Ro(),immediate:t||z,duration:1.13})}function ye(e,t){const o=ie.slice(0,3).findIndex(a=>"#"+a[0]===e);o>=0&&tt(o);const n=document.getElementById(e.slice(1));n&&qe(o>=0?"#tabs":n,t)}document.addEventListener("click",e=>{e.target.closest("#menu")||be(!1);const t=e.target.closest('a[href^="#"]');t&&(e.preventDefault(),history.pushState(null,"",t.hash),ye(t.hash))});window.addEventListener("popstate",()=>ye(location.hash||"#hero"));function We(){H=null,s("#cinema").classList.add("unavailable"),u("#live","3D 미리보기 · WebGL2 지원 브라우저에서 체험하세요")}try{H=Mo(s("canvas"),z)}catch(e){console.warn(e),We()}s("canvas").addEventListener("webglcontextlost",We);let I=!1,D;function je(){if(!I)return;D??(D=new AudioContext),D.resume();const e=D.createOscillator(),t=D.createGain();e.frequency.value=880;const o=D.currentTime;t.gain.setValueAtTime(.07,o),t.gain.exponentialRampToValueAtTime(1e-4,o+.29),e.connect(t).connect(D.destination),e.start(),e.stop(o+.31)}s("#cinema").addEventListener("click",je);s("#sound").onclick=e=>{I=!I,e.currentTarget.setAttribute("aria-pressed",I),u("#sound",$(I?"volume-2":"volume-x")+"사운드 "+(I?"ON":"OFF")),we()};x(".modes button").forEach((e,t)=>e.onclick=()=>{K(".modes",t),H?.mode(t)});function Ue(e){document.body.classList.toggle("expanded",e),s("#expand").setAttribute("aria-label",e?"확대 닫기":"화면 확대"),e?_.stop():_.start()}s("#expand").onclick=()=>Ue(!document.body.classList.contains("expanded"));window.addEventListener("keydown",e=>{e.key==="Escape"&&(be(!1),Ue(!1))});const zo=[["./media/flagship_after.webp","공간에 빛을 설계하다","브랜드 사례 보기","#portfolio","3D 공간 미리보기"],["./works/pr_demo-boldfit-mall.webp","내 몸에 맞는 핏","사이즈 찾기","#code-lab","5초 핏 추천"],["./works/pr_workshift-hr-ai.webp","복잡한 신청도 한 번에","조건 조회하기","#code-lab","실시간 조건 조회"]],Xe=["① 브랜드·기업","② 쇼핑몰 D2C","③ 공단API·예약"];function Fe(e){const[t,o,n,a,r]=zo[e];s("#site").textContent=Xe[e].slice(2),s("#visual").src=t,s(".sample h3").textContent=o,s(".sample a").textContent=n+" ↗",s(".sample a").href=a,s(".sample a").onclick=()=>{e&&x("#widgets button")[e===1?2:0].click()},s(".kpi span").textContent=r,J(s(".sample"))}Q("#industries",Xe,Fe);Fe(0);const xe=s(".laser"),ue={v:50};let U=50,Me=!1;function ce(e){U=y.utils.clamp(0,100,e),s(".split").style.setProperty("--line",100-U+"%"),xe.setAttribute("aria-valuenow",Math.round(U))}ce(50);Q("#presets",["템플릿 보기 (15%)","50:50 비교","웹인스튜디오 보기 (88%)"],e=>{Me=!0,y.killTweensOf(ue);const t=ue;t.v=U,y.to(t,{v:[15,50,88][e],duration:z?0:.48,onUpdate:()=>ce(t.v)})},-1);function Ke(e,t,o=()=>{}){e.onpointerdown=n=>{n.preventDefault(),e.setPointerCapture(n.pointerId),e.focus({preventScroll:!0}),e.onpointermove=t},e.onlostpointercapture=()=>{e.onpointermove=null,o()}}function Je(e){y.killTweensOf(ue),Me=!0,K("#presets",-1),ce(e)}Ke(xe,e=>{const t=s(".split").getBoundingClientRect();Je(100*(t.right-e.clientX)/t.width)});xe.onkeydown=e=>{["ArrowLeft","ArrowRight"].includes(e.key)&&(e.preventDefault(),Je(U+(e.key==="ArrowLeft"?5:-5)))};const Oo=[["149종+","직접 눌러보는 라이브 포트폴리오","2027 실시간 3D 10선 + 업종별 웹앱·맞춤 시안","boxes"],["7~10일","자료 확정 후 빠른 정식 오픈","기획·디자인·개발·모바일 검수까지 논스톱","calendar-days"],["12년","대표 직접 기획·디자인·풀스택 개발","영업사원·재하청 0%, 카톡/전화 즉시 소통","code-xml"],["0원","오픈 후 100% 직접 수정 자립 구조","캡처 운영매뉴얼 제공 + 30일 무상 하자보수","book-open-check"]];u("#track",f(Oo,([e,t,o,n])=>`<article>${$(n)}<strong>${e}</strong><h3>${t}</h3><p>${o}</p></article>`));u(".certs",f(["KOSA 공식 SW사업자","중소기업확인서 보유","아임웹·카페24·식스샵 공식 파트너","PDF 용역계약서","전자세금계산서 100% 발행"],e=>`<span>${$("badge-check")}${e}</span>`));const Ye=["2027 실시간 3D","브랜드·쇼핑몰","B2B·맞춤 기능"],Qe='target="_blank" rel="noopener noreferrer"',Re=f(ve.slice(0,10),e=>`<a href="${e.url}" ${Qe}><img src="${e.img}" alt="${e.name}"></a>`);u(".reel",`<div>${Re}${Re}</div>`);u("#gallery",f(ve,e=>`<a href="${e.url}" ${Qe}>
  <img loading="lazy" src="${e.img}" alt="${e.name}"><div><small>${Ye[e.group]}</small>${$("arrow-up-right")}
  <h3>${e.name}</h3><p>${e.detail}</p></div></a>`));Q("#filter",["전체 (16)",...Ye.map((e,t)=>e+" ("+[10,4,2][t]+")")],e=>{x("#gallery a").forEach((t,o)=>t.hidden=e!==0&&ve[o].group!==e-1),J(s("#gallery")),Y.refresh()});!z&&matchMedia("(hover:hover)").matches&&x("#gallery a").forEach(e=>{e.onpointermove=t=>{const o=e.getBoundingClientRect(),n=(t.clientX-o.left)/o.width,a=(t.clientY-o.top)/o.height;e.style.cssText=`transform:perspective(900px) rotateX(${4-a*8}deg) rotateY(${n*9-4.5}deg);--x:${n*100}%;--y:${a*100}%`},e.onpointerleave=()=>e.removeAttribute("style")});const j=(e,t,o)=>`<label>${e}<select id="${t}">${f(o,(n,a)=>`<option value="${a}">${n}</option>`)}</select></label>`,me=(e,t,o,n,a)=>`<label>${e} <output></output><input id="${t}" type="range" min="${o}" max="${n}" value="${a}"></label>`,ae=e=>`<button class="btn primary copy">${$("copy")}${e}</button>`,w=e=>+s("#"+e).value,Ze=["정부지원·공단 조건 조회","관공서·B2B 다품목 자동 견적","체형·사이즈 5초 핏 파인더","SEO · GEO 구조화 데이터 생성"],W=[2,1,1],Bo=[j("업종","biz",["제조","건설","도소매","서비스"])+j("상시근로자 수","staff",["5인 미만","5~49인","50인 이상"])+j("산재보험","insured",["가입","미가입"])+"<small>체험용 가상 기준입니다. 실제 지원 여부는 해당 공단 공고에서 확인하세요.</small>",f(ge,([e,t],o)=>`<div class="item"><div>${e}<small>${L(t)}</small></div>
    <button data-item="${o}" data-step="-1" aria-label="${e} 감소">${$("minus")}</button><output></output><button data-item="${o}" data-step="1" aria-label="${e} 증가">${$("plus")}</button></div>`),me("키","cm",155,195,175)+me("몸무게","kg",45,125,75)+j("핏 스타일","fit",["정핏","세미오버","오버핏"])+"<small>예시 상품의 실측표를 기준으로 추천합니다.</small>",'<label>브랜드명<input id="name" value="웹인스튜디오"></label><label>업종<input id="business" value="아임웹 홈페이지 제작"></label>'];function et(e){u("#play",`<h3>${Ze[e]}</h3>${Bo[e]}<div class="result" aria-live="polite"></div>${e===1?ae("견적 요약 복사"):e===3?"<pre data-lenis-prevent></pre>"+ae("JSON-LD 복사"):""}`);const t=s("#play .result");function o(){if(e===0){const[n,a]=Eo(w("biz"),w("staff"),!w("insured"));t.innerHTML=`<b class="signal">${n}</b><strong>${a}</strong>`,J(t)}else if(e===1){const n=Po(W);x(".item output").forEach((a,r)=>a.textContent=W[r]),t.innerHTML=`공급가 ${L(n.net)} · VAT 10% ${L(n.vat)}<strong>합계 ${L(n.total)}</strong>`,s("#play .copy").onclick=()=>G(ge.map(([a],r)=>a+" × "+W[r]).join(`
`)+`
`+t.innerText)}else if(e===2){const{size:n,chest:a}=To(w("cm"),w("kg"),w("fit"));x("#play output").forEach((r,c)=>r.textContent=c?w("kg")+"kg":w("cm")+"cm"),t.innerHTML=`추천 사이즈<strong>${n} · 가슴둘레 ${a}cm</strong>`}else{const n=s("#name").value,a=s("#business").value;t.innerHTML="Google · 네이버 검색 미리보기<strong></strong>",t.lastChild.textContent=(n||"브랜드명")+" | "+(a||"업종"),s("#play pre").textContent=Vo(n,a),s("#play .copy").onclick=()=>G(s("#play pre").textContent)}}s("#play").oninput=o,x(".item button").forEach(n=>n.onclick=()=>{const{item:a,step:r}=n.dataset;W[a]=Math.max(0,W[a]+Number(r)),o()}),o(),we(),J(s("#play"))}Q("#widgets",Ze.map((e,t)=>$(["building-2","clipboard-list","shirt","search"][t])+e),et);et(0);function tt(e){K("#tabs",e),ie.slice(0,3).forEach(([t],o)=>s("#"+t).hidden=e!==o),Y.refresh()}Q("#tabs",["30초 셀프 견적","무료 웹폰트 CSS","SEO·전환율 진단"],e=>{history.replaceState(null,"","#"+ie[e][0]),tt(e)});const pe=(e,t,o=!1)=>f(t,([n,a,r],c)=>`<label class="option">
  <input type="${o?"radio":"checkbox"}" name="${e}" value="${c}" ${o&&c===(e==="type"?1:0)?"checked":""}>
  <span>${n}</span><small>${o?"":"+"}${L(a)}${r?" · "+(o?"":"+")+r+"일":""}</small></label>`),te=e=>x(`input[name="${e}"]:checked`).map(t=>+t.value);u("#tools-quote",`<div class="panel"><h3>제작 유형</h3>${pe("type",_e,!0)}
  <h3>페이지 규모</h3>${pe("pages",He,!0)}
  <h3>추가 기능</h3>${pe("extra",Ge)}</div>
  <div class="panel summary"><h3>예상 제작 견적</h3>
  <label class="option"><input id="tax" type="checkbox">VAT 포함 (10%)</label>
  <div id="total" aria-live="polite"></div>
  ${ae("이 견적 그대로 복사 (카톡·문자 전송용)")}
  <button class="btn" id="pdf">${$("printer")}공식 견적서 인쇄 / PDF 저장</button>
  <a class="btn dark" href="#contact">이 견적으로 상담하기 ↗</a>
  <small>실제 견적과 일정은 작업 범위 협의 후 확정됩니다. 아임웹 요금제와 도메인 비용은 별도입니다.</small></div>`);let se,ot=!1;function Z(e){const t=ko({type:te("type")[0],scale:te("pages")[0],extras:te("extra"),tax:s("#tax").checked});se=$o(t),u("#total",`<strong>${L(t.total)}</strong>VAT ${t.tax?"포함":"별도"} · 자료 확정 후 영업일 ${t.range}${f(t.items,([o,n])=>`<div>${o}<b>${L(n)}</b></div>`)}${t.tax?`<div>부가세<b>${L(ne(t.net))}</b></div>`:""}`),u("#print",`<h1>웹인스튜디오 제작 견적서</h1><p>${new Date().toLocaleDateString("ko-KR")} 발행 · 사업자등록번호 145-65-00656</p>${s("#total").innerHTML}<p>${s(".summary small").textContent}</p>대표 이주한 · 010-2789-1093 · webinstudio@naver.com`),e&&(ot=!0,s("#included").textContent=se,J(s("#total strong")))}Z(!1);s("#tools-quote").oninput=()=>Z(!0);s(".summary .copy").onclick=()=>{Z(!0),G(se)};s(".summary a").onclick=()=>Z(!0);s("#pdf").onclick=()=>{Z(!0),window.print()};u("#tools-font",`<div class="panel"><h3>아임웹 눈누 웹폰트 CSS 생성기</h3>
  ${j("폰트","font",fe.map(e=>e[0]))}
  <label>미리보기 문장<input id="sentence" value="아임웹인데, 아임웹 같지 않게."></label>
  <label>굵기<select id="weight"></select></label>${me("크기","size",14,64,32)}
  <div class="result" id="preview"></div></div>
  <div class="panel"><h3>아임웹 Header Code</h3><pre data-lenis-prevent></pre>${ae("스타일 코드 복사")}</div>`);function nt(){const e=Ne(w("font")),t=e.includes(w("weight"))?w("weight"):700;u("#weight",f(e,o=>`<option value="${o}">${o}</option>`)),s("#weight").value=t}nt();s("#font").addEventListener("input",nt);const at=document.createElement("style");document.head.append(at);function st(){const e=w("font"),t=w("size"),o=w("weight");s("#tools-font output").textContent=t+"px";const n=So(e,o,t);s("#tools-font pre").textContent=n,at.textContent=n.slice(7,-8).replace(/body, .+? \{/,"#preview {"),s("#preview").textContent=s("#sentence").value,s("#tools-font .copy").onclick=()=>G(n)}s("#tools-font").oninput=st;st();u("#tools-seo",`<div class="panel"><h3>SEO·전환율 10항목 자가진단</h3>${f(Co,(e,t)=>`<label class="option"><input type="checkbox" name="seo" value="${t}">${e}</label>`)}</div>
  <div class="panel summary"><div class="gauge"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" pathLength="100"/></svg><strong></strong></div>
  <h3>다음에 할 일</h3><ul></ul></div>`);function rt(){const{missing:e,score:t,grade:o}=Ao(te("seo"));s(".gauge circle").style.strokeDashoffset=100-t,u(".gauge strong",t+"점<br>"+o+"등급"),u("#tools-seo ul",f(e.length?e:["모두 완료했습니다. 정기적으로 점검해 주세요."],n=>`<li>${n}</li>`))}s("#tools-seo").oninput=rt;rt();u("table","<thead><tr><th>비교 항목</th><th>일반 템플릿 대행사</th><th>웹인스튜디오</th></tr></thead><tbody>"+f([["디자인","기성 레이아웃에 콘텐츠 교체","브랜드에 맞춘 화면 설계"],["맞춤 기능","기본 위젯 중심","견적·예약·외부 API 개발"],["진행 방식","영업·제작 담당자 분리","12년 풀스택 대표와 직접 소통"],["모바일 검수","기본 반응형 적용","기기별 화면과 동작 검수"],["오픈 후 관리","수정 건별 문의","직접 수정 매뉴얼과 30일 하자보수"]],e=>"<tr>"+f(e,t=>"<td>"+t+"</td>")+"</tr>")+"</tbody>");u("#steps",f(["무료 범위·견적 안내","PDF 용역계약서 작성","실시간 링크 검수·수정","오픈·SEO·캡처 운영매뉴얼","30일 무상 하자보수"],(e,t)=>`<li><b>0${t+1}</b>${e}</li>`));u("#faq",f([["제작 기간은 얼마나 걸리나요?","기업 홈페이지는 자료 확정 후 보통 영업일 7~10일이 걸립니다. 페이지 수와 맞춤 개발 범위에 따라 계약 전에 일정을 정합니다."],["견적 외에 추가 비용이 있나요?","아임웹 이용료와 도메인, 유료 서비스 이용료는 별도입니다. 계약 범위를 벗어나는 변경은 작업 전 비용을 안내하고 동의를 받습니다."],["오픈 후 직접 수정할 수 있나요?","사진과 문구는 아임웹 관리자에서 직접 바꿀 수 있도록 구성합니다. 화면 캡처가 담긴 운영매뉴얼을 드리며 코드 변경은 별도 문의해 주세요."],["세금계산서와 계약서를 받을 수 있나요?","PDF 용역계약서에 범위와 일정을 명시하고 전자세금계산서를 발행합니다."],["기존 아임웹 사이트 리뉴얼이나 오류 수정도 되나요?","네. 주소와 문제 화면, 원하는 변경 내용을 보내주시면 기존 사이트를 확인해 수정 범위와 일정을 안내합니다."],["맞춤 코드와 API 연동은 어디까지 가능한가요?","자동 견적, 조건 조회, 예약 등을 개발합니다. API 문서와 인증 방식, 아임웹 권한을 확인하고 별도 서버가 필요한지도 안내합니다."]],([e,t])=>`<div><button aria-expanded="false">${e}${$("plus")}</button><div><p>${t}</p></div></div>`));x("#faq button").forEach(e=>e.onclick=()=>e.setAttribute("aria-expanded",e.getAttribute("aria-expanded")!=="true"));const X=s("#swipe div"),F=s("#swipe");let R=0;function re(e){R=y.utils.clamp(0,100,e),X.setAttribute("aria-valuenow",Math.round(R)),F.style.setProperty("--fraction",R/100)}function ke(){re(100),F.classList.add("done"),s("#swipe span").textContent="상담 준비 완료",je(),G("010-2789-1093","대표 직통번호 010-2789-1093을 복사했습니다."),qe("#inquiry"),s("#inquiry input").focus({preventScroll:!0})}Ke(X,e=>{F.classList.add("dragging");const t=F.getBoundingClientRect();re((e.clientX-t.left-X.offsetWidth/2)/(t.width-X.offsetWidth)*100)},()=>{F.classList.remove("dragging"),R>=85?ke():re(0)});X.onkeydown=e=>{["Enter"," ","End","ArrowRight","ArrowLeft","Home"].includes(e.key)&&(e.preventDefault(),re(e.key==="ArrowRight"?R+10:e.key==="ArrowLeft"?R-10:e.key==="Home"?0:100),R>=85&&ke())};s("#swipe button").onclick=ke;function it(){return["안녕하세요. 아임웹 제작 상담을 신청합니다.",...x("#inquiry input").map(e=>e.parentNode.innerText.trim()+" · "+(e.value.trim()||"미정")),ot?se:""].join(`
`)}s("#brief").onclick=()=>G(it());s("#email").onclick=e=>{e.currentTarget.href="mailto:webinstudio@naver.com?subject="+encodeURIComponent("아임웹 제작 상담 신청")+"&body="+encodeURIComponent(it()),he("메일 앱에서 내용을 확인한 뒤 보내주세요.")};x("footer a").forEach(e=>{e.target="_blank",e.rel="noopener noreferrer"});we();if(!z){const e=y.matchMedia();e.add("(min-width: 1024px)",()=>(y.to("#cinema",{scale:1.055,ease:"none",immediateRender:!1,scrollTrigger:{trigger:"#hero",start:"top top",end:()=>"+="+Math.max(innerHeight*.68,document.documentElement.scrollHeight*.12),scrub:.45,immediateRender:!1,onUpdate:o=>H?.progress(Math.min(1,o.progress*3))}}),()=>H?.progress(0)));const t={v:15};y.to(t,{v:88,ease:"none",immediateRender:!1,onUpdate:()=>{Me||ce(t.v)},scrollTrigger:{trigger:".split",start:"top 85%",end:"bottom 45%",scrub:.4,immediateRender:!1}}),e.add("(min-width:1024px) and (min-height:740px)",()=>{const o=()=>s("#track").scrollWidth-s("#track").clientWidth;y.to("#track",{x:()=>-o(),ease:"none",immediateRender:!1,scrollTrigger:{trigger:"#proof-world",pin:!0,start:"top top",end:()=>"+="+o(),scrub:.7,invalidateOnRefresh:!0,immediateRender:!1}})}),y.from("#contact h2",{y:48,immediateRender:!1,scrollTrigger:{trigger:"#contact",start:"top bottom",end:"top center",scrub:!0,immediateRender:!1}})}document.fonts.ready.then(()=>{Y.refresh(),location.hash&&ye(location.hash,!0)});
