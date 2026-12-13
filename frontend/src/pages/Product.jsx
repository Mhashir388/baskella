import { F, h, useState } from "../lib/react.js";
import { IMG } from "../assets/images.js";
import { Ban } from "../components/Banner.jsx";
import { Card } from "../components/ProductCard.jsx";
import { Sec } from "../components/Section.jsx";
import { P, pr } from "../data/products.js";
import { rs } from "../utils/format.js";

export function Product({S,id}){const p=pr(id),[q,sq]=useState(1);if(!p)return Sec("",h("p",null,"Product not found."));
 return h(F,null,h(Ban,{t:"Product Details",c:p.n}),Sec("",h("div",{className:"two",style:{alignItems:"start"}},h("div",{className:"pi",style:{borderRadius:16}},h("img",{src:IMG[p.img],alt:p.n})),h("div",null,h("span",{className:"tag"},p.cat),h("h2",{className:"t",style:{marginTop:12}},p.n),h("div",{className:"pp",style:{fontSize:26}},rs(p.p)),h("p",{style:{color:"var(--mut)",lineHeight:1.7}},p.d),p.inc.map(([a,l])=>h("div",{key:a,style:{marginBottom:12}},h("b",null,a),h("ul",{style:{margin:"6px 0 0",color:"var(--mut)",lineHeight:1.7}},l.map(x=>h("li",{key:x},x))))),
 h("div",{style:{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap",marginTop:16}},h("input",{type:"number",min:1,value:q,onChange:e=>sq(Math.max(1,+e.target.value)),style:{width:90},"aria-label":"Quantity"}),h("button",{className:"btn pill",onClick:()=>{for(let i=0;i<q;i++)S.add(p.id)}},"Add to cart"))))),
 Sec("",h("h2",{className:"t"},"You may also like"),h("div",{className:"g4"},P.filter(x=>x.id!==p.id).map(x=>h(Card,{p:x,S,key:x.id})))))}
