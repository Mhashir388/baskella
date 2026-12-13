import { F, h } from "../lib/react.js";
import { Ban } from "./Banner.jsx";
import { Sec } from "./Section.jsx";

export const Info=(t,...k)=>h(F,null,h(Ban,{t}),Sec("",...k));
