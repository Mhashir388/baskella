import { h } from "../lib/react.js";
import { Info } from "../components/PageInfo.jsx";

export function Contact({S}){return Info("Contact",h("div",{className:"two"},h("div",null,h("h2",{className:"t"},"We love to hear from you"),h("p",{style:{color:"var(--mut)"}},"Email: hello@tohfa.pk · Phone: +92 300 1234567")),h("form",{onSubmit:e=>{e.preventDefault();S.toast("Message sent. We will reply soon.");e.target.reset()}},h("label",null,"Name"),h("input",{required:true}),h("label",null,"Email"),h("input",{type:"email",required:true}),h("label",null,"Message"),h("textarea",{required:true}),h("br"),h("br"),h("button",{className:"btn pill"},"Send message"))))}
