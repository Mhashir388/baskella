import { h } from "../lib/react.js";

export const Ban=({t,c})=>h("div",{className:"ban"},h("div",{className:"wrap"},h("h1",null,t),h("span",{className:"crumb"},h("a",{href:"#"},"Home")," › ",c||t)));
