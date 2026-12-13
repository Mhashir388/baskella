import * as THREE from "three";
import { F, h, useEffect, useRef } from "../lib/react.js";
import { IMG } from "../assets/images.js";

export function Hero3D(){const r=useRef(),go=useRef(()=>{});useEffect(()=>{try{return(()=>{
 if(!THREE)return;const el=r.current,R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.toneMapping=THREE.ACESFilmicToneMapping;R.outputEncoding=THREE.sRGBEncoding;el.appendChild(R.domElement);
 const S=new THREE.Scene(),G=new THREE.Group(),C=new THREE.PerspectiveCamera(40,1,.1,60),K=["a","b","c","d"],cards=[],H=4,L=new THREE.TextureLoader();S.add(G);
 K.forEach(k=>{const g=new THREE.Group(),fr=new THREE.Mesh(new THREE.BoxGeometry(1,1,.12),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.35,clearcoat:.7})),ph=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}));ph.position.z=.07;g.add(fr,ph);g.visible=false;G.add(g);cards.push(g);
  L.load(IMG[k],t=>{t.encoding=THREE.sRGBEncoding;t.anisotropy=4;const a=t.image.width/t.image.height;ph.material.map=t;ph.material.needsUpdate=true;ph.scale.set(a*H,H,1);fr.scale.set(a*H+.3,H+.3,1);g.userData.ok=1})});
 S.add(new THREE.AmbientLight(0xffffff,.9));const dl=new THREE.DirectionalLight(0xffffff,1.2);dl.position.set(3,6,8);S.add(dl);
 const n=260,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=(Math.random()-.5)*24;pos[i*3+1]=(Math.random()-.3)*10;pos[i*3+2]=Math.random()*8-6}
 const pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pos,3));const pm=new THREE.PointsMaterial({color:0xffe9a8,size:.09,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}),pts=new THREE.Points(pg,pm);S.add(pts);
 let cur=0,tgt=0,t=0,mx=0,id;go.current=d=>{tgt+=d};const auto=setInterval(()=>{tgt+=1},3800),mv=e=>{const b=el.getBoundingClientRect();mx=(e.clientX-b.left)/b.width-.5};el.addEventListener("pointermove",mv);
 const rz=()=>{const w=el.clientWidth,hh=el.clientHeight;R.setSize(w,hh);C.aspect=w/hh;C.updateProjectionMatrix();G.scale.setScalar(w<700?.55:1)};rz();addEventListener("resize",rz);
 const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
 const loop=()=>{id=requestAnimationFrame(loop);if(!still)t+=.012;cur+=(tgt-cur)*.06;
  cards.forEach((g,i)=>{let d=((i-cur)%4+4)%4;if(d>2)d-=4;const a=Math.abs(d);g.visible=!!g.userData.ok&&a<1.9;g.position.set(d*3.4,Math.sin(t+i)*.06,-a*1.6+(1-Math.min(1,a))*.8);g.rotation.y=-d*.45+mx*.2;g.scale.setScalar(1-.12*Math.min(1,a))});
  pts.rotation.y=t*.03;pm.opacity=.65+.3*Math.sin(t*3);C.position.set(mx*.9,2.2,11);C.lookAt(0,1.8,0);R.render(S,C)};loop();
 return()=>{clearInterval(auto);cancelAnimationFrame(id);removeEventListener("resize",rz);el.removeEventListener("pointermove",mv);R.dispose();el.removeChild(R.domElement)}})()}catch(err){}},[]);
 return h(F,null,h("div",{ref:r,className:"c3d","aria-hidden":true}),h("div",{className:"hnav"},h("button",{onClick:()=>go.current(-1),"aria-label":"Previous photo"},"←"),h("button",{onClick:()=>go.current(1),"aria-label":"Next photo"},"→")))}
