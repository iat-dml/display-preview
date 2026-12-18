const EXPLORER = {
  map: { k: 0.84, x: -56, y: 144 }, win: { x: 428, y: 74, w: 752, h: 537 }, page: 1050,
  region: [0, 0],
  tour: [{ t: 0.3, to: "region", click: 1.3 }, { t: 3.4, to: [72, 24], click: 4.4, page: "agriculture" }, { t: 7, to: [316, 24], click: 8, page: "socio-economic" }, { t: 10.6, to: [895, 112], rest: 11.6 }],
};
function explorerView(stage) {
  const { map, win } = EXPLORER, el = document.createElement("div"), soft = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k; el.id = "explorer";
  const picture = (name, css) => `<img src="assets/explorer-${name}.png" alt="" class="${name}" style="${css}">`;
  el.innerHTML = '<div class="page">' + picture("map", `left:${map.x}px;top:${map.y}px;width:${654 * map.k}px`) + picture("title", "left:26px;top:66px;width:322px") + picture("head", "left:0;top:0;width:1200px") + picture("head-lab", "left:0;top:0;width:1200px") + "</div>" +
    `<svg viewBox="0 0 1200 675"><path class="beam"/><circle class="ring"/></svg><div class="window">${["landscape", "agriculture", "socio-economic"].map((n) => picture(n, "left:0;top:0;width:100%")).join("")}</div><svg viewBox="0 0 1200 675"><circle class="click"/><path class="pointer" d="M0 0V19.5L4.6 15.4L7.6 22.4L11 20.9L8 14.1H14.2Z"/></svg>`;
  stage.append(el); el.querySelectorAll("img").forEach((i) => i.decode().catch(() => {})); const $ = (q) => el.querySelector(q), set = (e, o) => { for (const k in o) e.setAttribute(k, o[k]); }, box = $(".window"), scale = win.w / EXPLORER.page, BIG = 2;
  const spot = (s) => (s.to === "region" ? EXPLORER.region : [win.x + s.to[0] * scale, win.y + s.to[1] * scale]);
  return { el, length: 11.6, draw(t, away = 0) {
    const T = EXPLORER.tour, open = soft(T[0].click + 0.1, T[0].click + 0.9, t) * (1 - soft(0, 0.6, away)), [rx, ry] = EXPLORER.region, seen = 1 - soft(0.35, 1, away);
    $(".page").style.opacity = seen; $(".head-lab").style.opacity = soft(T[0].click, T[0].click + 0.3, t);
    const k = Math.max(0.02, open), x = mix(rx, win.x, open), y = mix(ry, win.y, open), w = win.w * k, h = win.h * k; Object.assign(box.style, { transform: `translate(${x}px, ${y}px) scale(${k / BIG})`, opacity: Math.min(1, open * 5), willChange: open > 0 && open < 1 ? "transform" : "auto" });
    for (const s of T) if (s.page) $(`.window .${s.page}`).style.opacity = soft(s.click, s.click + 0.35, t);
    const on = soft(T[0].click - 0.3, T[0].click, t) * (1 - soft(0, 0.5, away)); set($(".ring"), { cx: rx, cy: ry, r: 25 }); $(".ring").style.opacity = on;
    set($(".beam"), { d: `M${rx + 9} ${ry - 23.3}L${x} ${y + 12 * k}M${rx + 9} ${ry + 23.3}L${x} ${y + h - 12 * k}` }); $(".beam").style.opacity = open > 0.08 ? on : 0;
    let from = [250, 470], at = from, ring = 9; for (const s of T) { const to = spot(s), e = soft(s.t, (s.click || s.rest) - 0.15, t); at = [mix(from[0], to[0], e), mix(from[1], to[1], e)]; if (s.click && t > s.click) ring = t - s.click; if (e < 1) break; from = to; }
    const p = soft(0.1, 0.5, t) * (1 - soft(0, 0.3, away)); set($(".pointer"), { transform: `translate(${at[0]} ${at[1]})` }); $(".pointer").style.opacity = p; set($(".click"), { cx: at[0], cy: at[1], r: 4 + 26 * Math.min(1, ring / 0.5) }); $(".click").style.opacity = ring < 0.5 ? (1 - ring / 0.5) * p : 0;
  } };
}
