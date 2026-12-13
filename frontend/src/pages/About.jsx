import { h } from "../lib/react.js";
import { IMG } from "../assets/images.js";
import { Info } from "../components/PageInfo.jsx";

export const About=()=>Info("About Us",h("div",{className:"two"},h("div",{className:"arch"},h("img",{src:IMG.b,alt:"Cozy Christmas gift box"})),h("div",null,h("h2",{className:"t"},"We are Tohfa, gift packaging made with love"),h("p",{style:{color:"var(--mut)",lineHeight:1.8}},"Tohfa is a gift packaging business. We design snack bouquets, hampers, baby gifts and wedding trays, wrap each one by hand and deliver it to your loved ones. Need something custom? Tell us your budget and theme and we will design it."))));
