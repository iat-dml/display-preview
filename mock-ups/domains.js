function makeDomains(root) {
  const TEXTS = [
    { word: "in", kind: "Transformative research", of: "in Living Labs", aim: "Enabling change", ask: "Which co-designed innovations address sustainability and resilience challenges in\u00a0our\u00a0regions?", fill: "#B1BE4D" },
    { word: "on", kind: "Transformation research", of: "on Living Labs", aim: "Understanding change and impacts", ask: "What changes, and how far do Living\u00a0Labs contribute\u00a0to\u00a0it?", fill: "#80BDBD" },
  ];
  const ROLES = ["word", "kind", "of", "aim", "ask"], BOLD = { word: 1, kind: 1, aim: 1 }, BASE = 40, NS = "http://www.w3.org/2000/svg", mix = (a, b, k) => a + (b - a) * k;
  const pen = document.createElement("canvas").getContext("2d"), wide = (s, role) => { pen.font = `${BOLD[role] ? 600 : 400} ${BASE}px "Segoe UI", sans-serif`; return pen.measureText(s).width / BASE; };
  const make = (tag, o, to) => { const e = document.createElementNS(NS, tag); for (const k in o) e.setAttribute(k, o[k]); to.append(e); return e; };
  const parts = TEXTS.map((T) => { const g = make("g", {}, root), rect = make("rect", { fill: T.fill }, g), words = ROLES.flatMap((role) => T[role].split(" ").map((s) => { const e = make("text", { "font-size": BASE, "font-weight": BOLD[role] ? 600 : 400, "font-family": '"Segoe UI", sans-serif', fill: "#16201d", "text-rendering": "geometricPrecision" }, g); e.textContent = s; return { role, s, e }; })); return { g, rect, words }; });
  function layout(rects, styles) {
    return parts.map((p, d) => {
      const r = rects[d], S = Array.isArray(styles) ? styles[d] : styles, room = r[2] - 2 * S.pad, at = [];
      for (const role of ROLES) { const { size, lead = size * 1.3, y } = S[role], gap = wide(" ", role) * size; let x = 0, line = 0;
        for (const w of p.words.filter((q) => q.role === role)) { const l = wide(w.s, role) * size; if (x > 0 && x + l > room + 1) { x = 0; line++; } at.push([r[0] + S.pad + x, y + line * lead, size]); x += l + gap; } }
      return { r, at };
    });
  }
  function small(rects, words) {
    return parts.map((p, d) => { const r = rects[d], b = big[d].r, k = r[2] / b[2]; return { r, at: big[d].at.map(([x, y, s], i) => (i ? [r[0] + (x - b[0]) * k, r[1] + (y - b[1]) * k, s * k] : words[d])) }; });
  }
  const big = layout([[36, 50, 558, 575, 10], [606, 50, 558, 575, 10]], { pad: 34, word: { size: 122, y: 172 }, kind: { size: 30, y: 238 }, of: { size: 30, y: 277 }, aim: { size: 30, y: 360 }, ask: { size: 32, lead: 42, y: 416 } });
  const left = layout([[36, 50, 222, 566, 8], [268, 50, 222, 566, 8]], { pad: 18, word: { size: 64, y: 116 }, kind: { size: 19, lead: 24, y: 154 }, of: { size: 19, y: 202 }, aim: { size: 19, lead: 24, y: 384 }, ask: { size: 19, lead: 25, y: 446 } });
  const turn = layout([[36, 50, 262, 575, 10], [310, 50, 854, 575, 10]], [
    { pad: 24, word: { size: 70, y: 128 }, kind: { size: 22, lead: 28, y: 176 }, of: { size: 22, y: 232 }, aim: { size: 22, y: 292 }, ask: { size: 22, y: 350 } },
    { pad: 56, word: { size: 176, y: 232 }, kind: { size: 46, y: 338 }, of: { size: 46, y: 398 }, aim: { size: 46, y: 502 }, ask: { size: 32, y: 600 } }]);
  const centre = (x, y, size, s) => [x - (wide(s, "word") * size) / 2, y, size];
  const mark = small([[40, 26, 44, 50, 5], [92, 26, 50, 50, 5]], [centre(62, 52, 24, "in"), centre(117, 52, 24, "on")]);
  function draw(a, b, k, look = [{}, {}]) {
    parts.forEach((p, d) => {
      const q = Array.isArray(k) ? k[d] : k, L = look[d], R = a[d].r.map((v, i) => mix(v, b[d].r[i], q)), show = (role) => L[role === "of" ? "kind" : role] ?? 1;
      for (const [n, v] of [["x", 0], ["y", 1], ["width", 2], ["height", 3], ["rx", 4]]) p.rect.setAttribute(n, R[v].toFixed(2)); p.rect.style.opacity = L.panel ?? 1;
      const near = q < 0.5 ? a[d] : b[d], there = Math.max(0, 1.7 * Math.abs(2 * q - 1) - 0.7);
      p.words.forEach((w, i) => { const o = show(w.role) * (i ? there : 1); w.e.style.opacity = o; w.e.style.display = o > 0.002 ? "" : "none"; if (o <= 0.002) return;
        const [x, y, s] = i ? [near.at[i][0] - near.r[0] + R[0], near.at[i][1] - near.r[1] + R[1], near.at[i][2]] : a[d].at[i].map((v, j) => mix(v, b[d].at[i][j], q)); w.e.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${(s / BASE).toFixed(4)})`); });
    });
  }
  return { big, left, turn, mark, small, draw, root };
}
