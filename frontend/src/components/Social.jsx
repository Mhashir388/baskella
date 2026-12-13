import { h } from "../lib/react.js";
import { FB, IG } from "../data/constants.js";

export const SI='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',SF='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M14 8V6.5c0-.8.2-1.2 1.3-1.2H17V2.2C16.6 2.1 15.6 2 14.5 2 12 2 10.2 3.5 10.2 6.2V8H7.5v3.4h2.7V22H14V11.4h2.6L17 8z"/></svg>';

export const Soc=({big})=>h("span",{className:"soc"+(big?" big":"")},[["Instagram",IG,SI],["Facebook",FB,SF]].map(([n,u,s])=>h("a",{key:n,href:u,target:"_blank",rel:"noopener noreferrer","aria-label":n},h("span",{dangerouslySetInnerHTML:{__html:s}}),big&&n)));
