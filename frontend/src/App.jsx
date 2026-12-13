import { F, h, useEffect, useRef, useState } from "./lib/react.js";
import { api, getSession } from "./api.js";
import { CartDrawer } from "./components/CartDrawer.jsx";
import { Foot } from "./components/Footer.jsx";
import { Head } from "./components/Header.jsx";
import { Gift, Rider } from "./components/Loader.jsx";
import { P, pr } from "./data/products.js";
import { useHash } from "./hooks/useHash.js";
import { About } from "./pages/About.jsx";
import { Account } from "./pages/Account.jsx";
import { Cart } from "./pages/Cart.jsx";
import { Checkout } from "./pages/Checkout.jsx";
import { Contact } from "./pages/Contact.jsx";
import { Faqs } from "./pages/Faqs.jsx";
import { Home } from "./pages/Home.jsx";
import { Product } from "./pages/Product.jsx";
import { Shop } from "./pages/Shop.jsx";

function App(){const r=useHash(),[a,b]=r.split("-"),[cart,sc]=useState({}),[user,su]=useState(getSession),[orders,so]=useState([]),[msg,sm]=useState(""),[ld,sl]=useState(1),[gx,sg]=useState(0),fr=useRef(1),[,rf]=useState(0),[apiErr,sae]=useState(""),[dr,sdr]=useState(false),[lastId,sli]=useState(0),[tick,stk]=useState(0);
 useEffect(()=>{api.products().then(l=>{P.splice(0,P.length,...l);rf(x=>x+1);sae("")}).catch(()=>sae("Cannot reach the API. Start the backend first (see README)."))},[user]);
 useEffect(()=>{if(user)api.orders().then(so).catch(()=>{});else so([])},[user]);
 useEffect(()=>{const a=setTimeout(()=>sl(2),2400),b=setTimeout(()=>sl(0),2900);return()=>{clearTimeout(a);clearTimeout(b)}},[]);
 useEffect(()=>{sdr(false)},[r]);
 useEffect(()=>{if(!user)return;const t=setTimeout(()=>S.expire(),Math.max(0,new Date(user.expiresAt)-Date.now())),f=()=>S.expire();addEventListener("tohfa-expired",f);return()=>{clearTimeout(t);removeEventListener("tohfa-expired",f)}},[user]);
 useEffect(()=>{if(fr.current){fr.current=0;return}sg(k=>k+1);const t=setTimeout(()=>sg(0),950);return()=>clearTimeout(t)},[r]);
 const toast=t=>{sm(t);clearTimeout(window.tt);window.tt=setTimeout(()=>sm(""),2300)};
 const S={cart,user,orders,toast,add:id=>{sc(c=>({...c,[id]:(c[id]||0)+1}));sli(id);stk(x=>x+1);sdr(true)},drawer:dr,lastId,tick,openCart:()=>sdr(true),closeCart:()=>sdr(false),set:(id,q)=>sc(c=>({...c,[id]:Math.max(0,q)})),lines:()=>Object.keys(cart).filter(k=>cart[k]>0).map(k=>({id:+k,q:cart[k]})),
  login:u=>{su(u);toast("Welcome, "+u.name);if(u.role==="customer"&&Object.values(cart).some(q=>q>0))location.hash="#checkout"},logout:()=>{api.logout();su(null);toast("Logged out")},expire:()=>{api.logout();su(null);toast("Your session has expired. Please log in again.");location.hash="#account"},
  place:async f=>{const o=await api.placeOrder(f,S.lines());sc({});if(user)api.orders().then(so).catch(()=>{});return o.id},
  status:(id,st)=>{so(o=>o.map(x=>x.id===id?{...x,st}:x));api.setStatus(id,st).catch(()=>toast("Could not update the status"))}};
 const pg={"":h(Home,{S}),shop:h(Shop,{S,t:"Shop"}),new:h(Shop,{S,t:"New Arrivals",rev:true}),product:h(Product,{S,id:b}),cart:h(Cart,{S}),checkout:h(Checkout,{S}),account:h(Account,{S}),about:h(About),faqs:h(Faqs),contact:h(Contact,{S})};
 if(!P.length)return h("div",{className:"ov"},h("p",{className:"ldt",style:{position:"static",padding:20,textAlign:"center"}},apiErr||"Loading…"));
 return h(F,null,h(Head,{S}),h("main",null,pg[a||""]||pg[""]),h(CartDrawer,{S}),h(Foot),ld>0&&h(Rider,{out:ld===2}),gx>0&&ld===0&&h(Gift,{key:gx}),msg&&h("div",{className:"toast",role:"status"},msg),h("button",{className:"up","aria-label":"Back to top",onClick:()=>scrollTo({top:0,behavior:"smooth"})},"↑"))}

export default App;
