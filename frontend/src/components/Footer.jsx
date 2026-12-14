import { h } from "../lib/react.js";
import { LOGO } from "../assets/images.js";
import { Soc } from "./Social.jsx";

export const Foot=()=>h("footer",null,h("div",{className:"ft"},h("div",{className:"wrap"},h("div",null,h("a",{className:"logo",href:"#","aria-label":"Baskella home"},h("img",{src:LOGO,alt:"Baskella",className:"logo-img on-light"})),h("p",{style:{color:"var(--mut)",fontSize:14}},"Your online destination for all things sweet and delightful.")),h("div",null,h("h4",null,"The shop"),h("a",{href:"#shop"},"Shop"),h("a",{href:"#new"},"New Arrivals"),h("a",{href:"#cart"},"Cart")),h("div",null,h("h4",null,"More info"),h("a",{href:"#about"},"About Us"),h("a",{href:"#faqs"},"FAQs")),h("div",null,h("h4",null,"Contact"),h("p",{style:{fontSize:14,color:"var(--mut)"}},"Clifton, Karachi",h("br"),"hello@baskella.pk",h("br"),"+92 300 1234567"),h(Soc,{big:1})))),h("div",{className:"cp"},"© Baskella – HashDev 2026. All rights reserved."));
