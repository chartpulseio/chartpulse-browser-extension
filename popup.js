// ChartPulse popup. Talks only to https://chartpulse.io/ext_api.php; the watchlist stays in this browser (chrome.storage.local).
const API = "https://chartpulse.io/ext_api.php", SITE = "https://chartpulse.io", MAX = 20;
const FIRST = ["^NSEI", "^GSPC", "GC=F", "BTC-USD", "EURUSD=X", "AAPL"];
const $ = id => document.getElementById(id);
let watch = FIRST, tab = "w", data = {}, seq = 0, timer;

const get = async qs => { const r = await fetch(`${API}?${qs}`); const j = await r.json(); if (!r.ok || j.error) throw new Error(j.error || r.status); return j; };
const el = (t, cls, text) => { const e = document.createElement(t); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const msg = t => $("list").replaceChildren(el("p", "msg", t));

function row(x) {
  const d = el("div", "row"), a = el("a"); a.href = `${SITE}${x.u}?utm_source=chrome-extension`; a.target = "_blank"; a.rel = "noopener";
  const up = (x.c ?? 0) >= 0;
  a.append(el("span", "n", x.n), el("span", "p", x.p ?? "–"));
  const b = el("span", "b"); b.append(el("span", x.d === "neu" ? "" : x.d, x.b), ` · ${x.k}`);
  a.append(b, el("span", `c ${up ? "up" : "down"}`, x.c == null ? "" : `${up ? "+" : "−"}${Math.abs(x.c).toFixed(2)}%`));
  const on = watch.includes(x.s), s = el("button", `star${on ? " on" : ""}`, on ? "★" : "☆"); s.type = "button";
  s.setAttribute("aria-label", `${on ? "Remove" : "Add"} ${x.n} ${on ? "from" : "to"} watchlist`);
  s.addEventListener("click", () => toggle(x)); d.append(a, s); return d;
}
function paint(L, empty) { L && L.length ? $("list").replaceChildren(...L.map(row)) : msg(empty); }
function show() {
  const q = $("q").value.trim();
  if (q) return paint(data.s, "No market matches that. Try the ticker or part of the name.");
  if (tab === "w") return paint(data.w, "Your watchlist is empty. Search a market and tap the star.");
  paint(data[tab], "No movers to show right now.");
}
async function toggle(x) {
  if (watch.includes(x.s)) watch = watch.filter(s => s !== x.s);
  else { if (watch.length >= MAX) return msg(`The watchlist holds ${MAX} markets. Remove one first.`); watch = [...watch, x.s]; }
  data.w = watch.map(s => [...(data.w || []), x].find(r => r.s === s)).filter(Boolean);
  await chrome.storage.local.set({ watch }); show();
}
async function load() {
  const n = ++seq;
  try { const j = await get(`m=1&w=${encodeURIComponent(watch.join(","))}`); if (n === seq) { data = { ...data, ...j }; show(); } }
  catch { msg("ChartPulse did not answer. Check your connection and open this again."); }
}
$("q").addEventListener("input", () => {
  clearTimeout(timer); const q = $("q").value.trim(); if (!q) { seq++; return data.w ? show() : load(); }
  timer = setTimeout(async () => { const n = ++seq; try { const j = await get(`s=${encodeURIComponent(q)}`); if (n === seq) { data.s = j.s; show(); } } catch { if (n === seq) msg("Search did not answer. Try again in a moment."); } }, 250);
});
for (const k of ["w", "up", "down"]) $(`t-${k}`).addEventListener("click", () => {
  tab = k; $("q").value = ""; for (const o of ["w", "up", "down"]) $(`t-${o}`).setAttribute("aria-selected", o === k); data[k] ? show() : load();
});
chrome.storage.local.get("watch").then(r => { if (Array.isArray(r.watch)) watch = r.watch; load(); });
