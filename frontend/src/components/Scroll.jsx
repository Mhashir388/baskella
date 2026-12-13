import { h, useRef } from "../lib/react.js";

export const Scroll=({cls,children})=>{const r=useRef(),mv=d=>r.current.scrollBy({left:d*Math.max(260,r.current.clientWidth*.7),behavior:"smooth"});
 return h("div",null,h("div",{className:"arr"},h("button",{onClick:()=>mv(-1),"aria-label":"Scroll left"},"←"),h("button",{onClick:()=>mv(1),"aria-label":"Scroll right"},"→")),h("div",{ref:r,className:"hs "+(cls||"")},children))};
