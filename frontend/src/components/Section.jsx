import { h } from "../lib/react.js";

export const Sec=(c,...k)=>h("section",{className:"sec "+(c||"")},h("div",{className:"wrap"},...k));
