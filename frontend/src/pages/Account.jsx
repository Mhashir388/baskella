import { F, h, useState } from "../lib/react.js";
import { api, apiMessage } from "../api.js";
import { Ban } from "../components/Banner.jsx";
import { Sec } from "../components/Section.jsx";
import { ST } from "../data/constants.js";
import { pr } from "../data/products.js";
import { Admin } from "./Admin.jsx";
import { rs } from "../utils/format.js";

export function Account({S}){const[mode,sm]=useState("login"),[f,sf]=useState({name:"",email:"",pw:"",pw2:""}),[er,ser]=useState(""),[busy,sb]=useState(false);const u=k=>e=>sf({...f,[k]:e.target.value});
 if(S.user){const a=S.user.role==="admin",m=S.orders.filter(o=>o.by===S.user.name).reverse();
  return h(F,null,h(Ban,{t:a?"Admin Dashboard":"My Account"}),Sec("",h("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:20,flexWrap:"wrap",gap:10}},h("h3",null,"Hello, "+S.user.name),h("button",{className:"btn alt sm",onClick:S.logout},"Log out")),
  a?h(Admin,{S}):(m.length?m.map(o=>h("div",{className:"box",key:o.id,style:{marginBottom:14}},h("b",null,"Order #"+o.id+" · "+o.date),h("p",{style:{color:"var(--mut)"}},o.lines.map(x=>x.q+" × "+pr(x.id).n).join(", ")+" · Deliver to "+o.addr+", "+o.city),h("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}},ST.map((s,i)=>h("span",{key:s,className:"tag"+(i<=ST.indexOf(o.st)?" on":"")},s)),h("b",{style:{marginLeft:"auto"}},rs(o.total))))):h("p",null,"No orders yet. ",h("a",{href:"#shop"},"Start shopping")))))}
 const go=()=>{ser("");const em=f.email.trim().toLowerCase();
  if(!/^\S+@\S+\.\S+$/.test(em)){ser("Enter a valid email address.");return}
  if(mode==="register"){if(!f.name.trim()){ser("Enter your name.");return}if(f.pw.length<6){ser("Password must be at least 6 characters.");return}if(f.pw!==f.pw2){ser("The two passwords do not match.");return}}
  else if(!f.pw){ser("Enter your password.");return}
  sb(true);(mode==="register"?api.register(f.name.trim(),em,f.pw):api.login(em,f.pw)).then(S.login).catch(e=>ser(apiMessage(e))).finally(()=>sb(false))};
 return h(F,null,h(Ban,{t:mode==="register"?"Register":"Log in",c:"My Account"}),Sec("",h("div",{className:"box",style:{maxWidth:440,margin:"0 auto"}},
  h("div",{style:{display:"flex",gap:8,marginBottom:6}},["login","register"].map(x=>h("button",{key:x,className:"btn sm pill"+(x===mode?"":" alt"),onClick:()=>{sm(x);ser("")}},x==="login"?"Log in":"Register"))),
  mode==="register"&&h(F,null,h("label",null,"Full name"),h("input",{value:f.name,onChange:u("name"),autoComplete:"name"})),
  h("label",null,"Email"),h("input",{type:"email",value:f.email,onChange:u("email"),autoComplete:"email"}),
  h("label",null,"Password"),h("input",{type:"password",value:f.pw,onChange:u("pw"),autoComplete:mode==="login"?"current-password":"new-password",onKeyDown:e=>{if(e.key==="Enter"&&mode==="login")go()}}),
  mode==="register"&&h(F,null,h("label",null,"Confirm password"),h("input",{type:"password",value:f.pw2,onChange:u("pw2"),autoComplete:"new-password"})),
  h("div",{style:{color:"#d33",minHeight:22,marginTop:8}},er),
  h("button",{className:"btn pill",disabled:busy,onClick:go},busy?"Please wait…":mode==="login"?"Log in":"Create account"),
  h("p",{style:{color:"var(--mut)",fontSize:13}},mode==="login"?"New here? Click Register above to create an account.":"Already registered? Click Log in above."))))}
