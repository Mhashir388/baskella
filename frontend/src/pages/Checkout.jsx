import { F, h, useState } from "../lib/react.js";
import { Ban } from "../components/Banner.jsx";
import { Sec } from "../components/Section.jsx";
import { pr, tot } from "../data/products.js";
import { rs } from "../utils/format.js";

export function Checkout({S}){const l=S.lines(),[f,sf]=useState({name:S.user?S.user.name:"",phone:"",city:"Karachi",addr:"",note:""}),[e,se]=useState(""),[done,sd]=useState(null);const u=k=>ev=>sf({...f,[k]:ev.target.value});
 if(done)return Sec("c",h("h2",{className:"t"},"Order placed 🎉"),h("p",null,"Order #"+done+" is Pending. We will call you to confirm delivery."),h("a",{className:"btn pill",href:"#shop"},"Continue shopping"));
 if(!S.user)return h(F,null,h(Ban,{t:"Checkout"}),Sec("c",h("h2",{className:"t"},"Please log in to place your order"),h("p",{style:{color:"var(--mut)",marginBottom:20}},"New here? Register in a minute. Your cart items stay saved."),h("a",{className:"btn pill",href:"#account"},"Log in / Register")));
 if(!l.length)return Sec("",h("p",null,"Your cart is empty. ",h("a",{href:"#shop"},"Browse the shop")));
 return h(F,null,h(Ban,{t:"Checkout"}),Sec("",h("div",{className:"two",style:{alignItems:"start"}},h("div",{className:"box"},h("h3",null,"Delivery details"),h("label",null,"Full name"),h("input",{value:f.name,onChange:u("name")}),h("label",null,"Phone number"),h("input",{type:"tel",value:f.phone,onChange:u("phone"),placeholder:"03xx xxxxxxx"}),h("label",null,"City"),h("select",{value:f.city,onChange:u("city")},["Karachi","Lahore","Islamabad","Rawalpindi"].map(x=>h("option",{key:x},x))),h("label",null,"Address / location"),h("textarea",{value:f.addr,onChange:u("addr"),placeholder:"House, street, area, landmark"}),h("label",null,"Gift message (optional)"),h("input",{value:f.note,onChange:u("note")})),
 h("div",{className:"box"},h("h3",null,"Your order"),l.map(x=>h("p",{key:x.id},x.q+" × "+pr(x.id).n+" — "+rs(pr(x.id).p*x.q))),h("p",{style:{fontSize:20,fontWeight:700}},"Total (cash on delivery): "+rs(tot(l))),h("div",{style:{color:"#d33",minHeight:20}},e),h("button",{className:"btn pill",onClick:()=>{if(!f.name.trim()||f.phone.replace(/\D/g,"").length<10||!f.addr.trim()){se("Enter your name, a valid phone number and an address.");return}S.place(f).then(sd).catch(()=>se("Could not place the order. Is the server running?"))}},"Place order")))))}
