import { h, useState } from "../lib/react.js";
import { LOGO } from "../assets/images.js";
import { Soc } from "./Social.jsx";

export function Head({S}){const[o,so]=useState(false),n=S.lines().reduce((s,x)=>s+x.q,0),L=(t,hr)=>h("li",null,h("a",{href:"#"+hr.slice(1),onClick:()=>so(false)},t));
 const D=(t,hr,k)=>h("li",null,h("a",{href:"#"+hr.slice(1),onClick:()=>so(false)},t+" ▾"),h("ul",{className:"sub"},k.map(([a,b])=>h("li",{key:a},h("a",{href:"#"+b.slice(1),onClick:()=>so(false)},a)))));
 return h("header",null,h("div",{className:"top"},h("div",{className:"wrap"},h("span",null,h("b",null,"Free shipping")," for orders over Rs. 5,000"),h(Soc))),
 h("div",{className:"wrap hd"},h("a",{className:"logo",href:"#","aria-label":"Baskella home"},h("img",{src:LOGO,alt:"Baskella",className:"logo-img"})),h("ul",{className:"menu"+(o?" on":"")},L("Home","/"),L("New Arrivals","/new"),D("Shop","/shop",[["Shop","/shop"],["Cart","/cart"],["Checkout","/checkout"],["My Account","/account"]]),D("Pages","/about",[["About Us","/about"],["FAQs","/faqs"]]),L("Contact","/contact")),
 h("div",{className:"rt"},h("a",{href:"#cart",onClick:e=>{e.preventDefault();S.openCart()}},"Cart ( "+n+" )"),h("a",{href:"#account",className:"hide"},S.user?S.user.name:"Account"),h("a",{className:"btn pill sm hide",href:"#shop"},"Shop Now"),h("button",{className:"burger",onClick:()=>so(!o),"aria-label":"Menu"},"☰"))))}
