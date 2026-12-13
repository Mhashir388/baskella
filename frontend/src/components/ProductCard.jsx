import { h } from "../lib/react.js";
import { IMG } from "../assets/images.js";
import { rs } from "../utils/format.js";

export function Card({p,S}){const tilt=e=>{const b=e.currentTarget.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;e.currentTarget.style.transform=`perspective(700px) rotateY(${x*14}deg) rotateX(${-y*14}deg)`};
 return h("div",{className:"pc",onMouseMove:tilt,onMouseLeave:e=>e.currentTarget.style.transform=""},h("a",{href:"#product-"+p.id,className:"pi","aria-label":p.n},h("img",{src:IMG[p.img],alt:p.n})),h("div",{className:"pn"},h("small",null,"★★★★★"),h("a",{href:"#product-"+p.id},p.n),h("div",{className:"pp"},rs(p.p))),h("button",{className:"btn sm pill",onClick:()=>S.add(p.id)},"Add to cart"))}
