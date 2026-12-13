import { CATS } from "../data/constants.js";
import { F, h, useState } from "../lib/react.js";
import { Ban } from "../components/Banner.jsx";
import { Card } from "../components/ProductCard.jsx";
import { Sec } from "../components/Section.jsx";
import { P } from "../data/products.js";

export function Shop({S,t,rev}){const[c,sc]=useState("All"),[q,sq]=useState(""),[o,so]=useState("def");
 let l=P.filter(x=>(c==="All"||x.cat===c)&&x.n.toLowerCase().includes(q.toLowerCase()));if(rev)l=l.slice().reverse();if(o==="lo")l=l.slice().sort((a,b)=>a.p-b.p);if(o==="hi")l=l.slice().sort((a,b)=>b.p-a.p);
 return h(F,null,h(Ban,{t}),Sec("",h("div",{className:"bar"},h("select",{value:c,onChange:e=>sc(e.target.value),"aria-label":"Category"},["All",...CATS].map(x=>h("option",{key:x},x))),h("input",{placeholder:"Search",value:q,onChange:e=>sq(e.target.value),"aria-label":"Search"}),h("select",{value:o,onChange:e=>so(e.target.value),"aria-label":"Sort"},h("option",{value:"def"},"Default sorting"),h("option",{value:"lo"},"Price: low to high"),h("option",{value:"hi"},"Price: high to low"))),
 h("p",{style:{color:"var(--mut)"}},"Showing "+l.length+" results"),h("div",{className:"g4"},l.map(p=>h(Card,{p,S,key:p.id})))))}
