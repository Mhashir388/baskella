import { h } from "../lib/react.js";
import { Info } from "../components/PageInfo.jsx";

export const Faqs=()=>Info("FAQs",[["How long does delivery take?","Same day for orders placed before 2 pm in Karachi, next day elsewhere."],["Can I add a gift message?","Yes. Write it in the note field at checkout."],["How do I pay?","Cash on delivery for now. Cards and wallets are coming."],["Can I track my order?","Log in and open My Account to see the status."]].map(([a,b])=>h("details",{key:a},h("summary",null,a),h("p",null,b))));
