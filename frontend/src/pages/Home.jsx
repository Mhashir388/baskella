import { F, h } from "../lib/react.js";
import { IMG } from "../assets/images.js";
import { Hero3D } from "../components/Hero3D.jsx";
import { Card } from "../components/ProductCard.jsx";
import { Scroll } from "../components/Scroll.jsx";
import { Sec } from "../components/Section.jsx";
import { Soc } from "../components/Social.jsx";
import { IG } from "../data/constants.js";
import { P } from "../data/products.js";

export function Home({S}){return h(F,null,
 h("section",{className:"hero"},h(Hero3D),h("div",{className:"tx"},h("h1",null,"Make Every Moment Special With Beautiful Gift Packaging"),h("p",null,"Snack bouquets, hampers, baby gifts and wedding trays, hand-packed and delivered to your loved ones."),h("a",{className:"btn pill",href:"#shop"},"Let’s Go To Shop Now"))),
 Sec("",h("div",{className:"two"},h("div",{className:"arch"},h("img",{src:IMG.a,alt:"Blue snack bouquet"})),h("div",null,h("h2",{className:"t"},"We pack happiness, one gift at a time"),h("p",{style:{color:"var(--mut)",lineHeight:1.7}},"Tohfa is a gift packaging business. Every bouquet, hamper and tray is designed and wrapped by hand, with your message on the card."),h("a",{className:"btn pill",href:"#about"},"More About Us")))),
 Sec("",h("h2",{className:"t"},"Our best sellers"),h(Scroll,null,P.map(p=>h(Card,{p,S,key:p.id})))),
 Sec("",h("h2",{className:"t c"},"How it works"),h("div",{className:"how"},[["1","Choose a gift","Pick a bouquet, hamper or tray, or ask for a custom design."],["2","Add your message","Write a card message at checkout."],["3","We pack and deliver","Hand-wrapped and delivered to the address you give."]].map(([n,a,b])=>h("div",{className:"box",key:n},h("b",{style:{fontSize:30,color:"var(--wine)"}},n),h("h3",{style:{margin:"6px 0"}},a),h("p",{style:{color:"var(--mut)"}},b))))),
 Sec("c",h("p",{style:{fontSize:22,maxWidth:640,margin:"0 auto"}},"“The snack bouquet was the star of the party. Beautifully packed and delivered on time!”"),h("b",{style:{color:"var(--wine)"}},"AYESHA K., KARACHI")),
 Sec("",h("h2",{className:"t c"},"Follow us on Instagram & Facebook"),h("div",{className:"c",style:{marginBottom:20}},h(Soc,{big:1})),h(Scroll,null,["a","b","c","d","a","c"].map((k,i)=>h("a",{key:i,className:"igt",href:IG,target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram"},h("img",{src:IMG[k],alt:""}))))),
 Sec("",h("div",{className:"news"},h("h2",null,"To Receive Exclusive Offers!"),h("p",null,"Be the first to know about new gifts and offers."),h("form",{onSubmit:e=>{e.preventDefault();S.toast("Subscribed. Thank you!");e.target.reset()}},h("input",{type:"email",required:true,placeholder:"Your email here","aria-label":"Email"}),h("button",{className:"btn pill sm"},"Subscribe →")))))}
