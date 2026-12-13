import { F, h } from "../lib/react.js";
import { IMG } from "../assets/images.js";
import { Ban } from "../components/Banner.jsx";
import { Sec } from "../components/Section.jsx";
import { pr, tot } from "../data/products.js";
import { rs } from "../utils/format.js";

export function Cart({S}){const l=S.lines();return h(F,null,h(Ban,{t:"Cart"}),Sec("",l.length?h("div",{className:"box"},l.map(x=>h("div",{key:x.id,style:{display:"flex",gap:14,alignItems:"center",padding:"12px 0",borderBottom:"1px solid var(--blush)",flexWrap:"wrap"}},h("img",{src:IMG[pr(x.id).img],alt:"",style:{width:56,height:56,objectFit:"cover",borderRadius:8}}),h("b",{style:{flex:1,minWidth:140}},pr(x.id).n),h("span",null,rs(pr(x.id).p)),h("button",{className:"btn alt sm",onClick:()=>S.set(x.id,x.q-1),"aria-label":"Less"},"−"),x.q,h("button",{className:"btn alt sm",onClick:()=>S.set(x.id,x.q+1),"aria-label":"More"},"+"))),
 h("p",{style:{fontSize:22,fontWeight:700,textAlign:"right"}},"Total: "+rs(tot(l))),h("div",{style:{textAlign:"right"}},h("a",{className:"btn pill",href:"#checkout"},"Proceed to checkout"))):h("p",null,"Your cart is empty. ",h("a",{href:"#shop"},"Browse the shop"))))}
