import { F, h, useEffect } from "../lib/react.js";
import { IMG } from "../assets/images.js";
import { pr, tot } from "../data/products.js";
import { rs } from "../utils/format.js";

// Slides in from the right whenever something is added to the cart.
export function CartDrawer({ S }) {
  useEffect(() => {
    const f = (e) => { if (e.key === "Escape") S.closeCart(); };
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  }, []);
  const l = S.lines().filter((x) => pr(x.id));
  const count = l.reduce((s, x) => s + x.q, 0);
  return h(F, null,
    h("div", { className: "dr-bg" + (S.drawer ? " on" : ""), onClick: S.closeCart }),
    h("aside", { className: "drawer" + (S.drawer ? " on" : ""), "aria-hidden": !S.drawer, "aria-label": "Shopping cart" },
      h("div", { className: "dr-hd" }, h("h3", null, "Your cart (" + count + ")"), h("button", { className: "dr-x", onClick: S.closeCart, "aria-label": "Close cart" }, "✕")),
      h("div", { className: "dr-body" }, l.length
        ? l.map((x) => h("div", { className: "dr-li", key: x.id + "-" + (S.lastId === x.id ? S.tick : 0) },
            h("img", { src: IMG[pr(x.id).img], alt: "" }),
            h("div", { style: { flex: 1, minWidth: 0 } }, h("b", null, pr(x.id).n), h("div", { className: "pp", style: { margin: "4px 0" } }, rs(pr(x.id).p)),
              h("div", { className: "dr-q" },
                h("button", { onClick: () => S.set(x.id, x.q - 1), "aria-label": "Less" }, "−"), h("span", null, x.q),
                h("button", { onClick: () => S.set(x.id, x.q + 1), "aria-label": "More" }, "+"),
                h("button", { className: "dr-rm", onClick: () => S.set(x.id, 0) }, "Remove")))))
        : h("p", { style: { color: "var(--mut)", padding: "20px 0" } }, "Your cart is empty. Add a gift to see it here.")),
      l.length > 0 && h("div", { className: "dr-ft" },
        h("div", { style: { display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 20, marginBottom: 14 } }, h("span", null, "Total"), h("span", null, rs(tot(l)))),
        h("div", { style: { display: "flex", gap: 10 } },
          h("a", { className: "btn alt pill", href: "#cart", style: { flex: 1, textAlign: "center" } }, "View cart"),
          h("a", { className: "btn pill", href: "#checkout", style: { flex: 1, textAlign: "center" } }, "Checkout")))));
}
