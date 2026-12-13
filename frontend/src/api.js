// All calls to the ASP.NET Core Web API live here.
const BASE = import.meta.env.VITE_API_URL || "http://localhost:5080";
const KEY = "tohfa_session"; // sessionStorage: cleared when the browser tab is closed

let session = null;
try { session = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch {}
if (session && new Date(session.expiresAt) <= new Date()) session = null;
let token = session ? session.token : "";

async function call(path, opt = {}) {
  const r = await fetch(BASE + path, {
    ...opt,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
  });
  // the server says the token is expired or invalid: log out
  if (r.status === 401 && token) { api.logout(); window.dispatchEvent(new Event("tohfa-expired")); }
  if (!r.ok) throw new Error((await r.text()) || r.status);
  return r.status === 204 ? null : r.json();
}

// turns an API error into a readable message
export const apiMessage = (e) => {
  try { return JSON.parse(e.message).message || e.message; }
  catch { return e.message === "Failed to fetch" ? "Cannot reach the server. Is the API running?" : e.message; }
};

const toProduct = (p) => ({ id: p.id, cat: p.category, n: p.name, p: p.price, cost: p.cost, img: p.img, d: p.description, inc: p.includes });
const save = (d) => {
  session = { token: d.token, role: d.role.toLowerCase(), name: d.name, expiresAt: d.expiresAt };
  token = d.token;
  try { sessionStorage.setItem(KEY, JSON.stringify(session)); } catch {}
  return { role: session.role, name: session.name, expiresAt: session.expiresAt };
};
export const getSession = () => (session ? { role: session.role, name: session.name, expiresAt: session.expiresAt } : null);

export const api = {
  async login(email, password) { return save(await call("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) })); },
  async register(name, email, password) { return save(await call("/api/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) })); },
  logout() { token = ""; session = null; try { sessionStorage.removeItem(KEY); } catch {} },
  products: () => call("/api/products").then((l) => l.map(toProduct)),
  orders: () => call("/api/orders"),
  placeOrder: (f, lines) =>
    call("/api/orders", {
      method: "POST",
      body: JSON.stringify({
        customerName: f.name, phone: f.phone, city: f.city, address: f.addr, note: f.note,
        lines: lines.map((x) => ({ productId: x.id, quantity: x.q })),
      }),
    }),
  setStatus: (id, status) => call(`/api/orders/${id}/status`, { method: "PUT", body: JSON.stringify({ status }) }),
  reportSummary: () => call("/api/reports/summary"),
};