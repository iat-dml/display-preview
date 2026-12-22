const $ = (q) => document.querySelector(q), BUILT = SCENES.filter((s) => s.page), frame = $("#frame");
let now = -1, playAll = false;

$("#all").textContent = `Play all ${BUILT.length} scenes built so far`;
$("#date").textContent = `Last update: ${DATE}`;
CREDITS.forEach((c) => { const li = document.createElement("li"); li.textContent = c; $("#credits").append(li); });
SCENES.forEach((s) => {
  const li = document.createElement("li"), row = document.createElement(s.page ? "button" : "div"), add = (tag, text, name) => { const e = document.createElement(tag); e.textContent = text; if (name) e.className = name; row.append(e); };
  add("b", s.id); add("span", s.title, "name"); add("span", s.page ? "Open" : "Not built yet", "state"); if (s.note) add("small", s.note);
  if (s.page) { row.type = "button"; row.addEventListener("click", () => start(BUILT.indexOf(s), false)); } else row.className = "todo";
  li.append(row); $("#scenes").append(li);
});

function start(i, all) { playAll = all; $("#list").hidden = true; $("#player").hidden = false; open(i); }
function open(i, atEnd = false) {
  now = i; const s = BUILT[i]; frame.classList.add("wait"); $("#where").textContent = `${s.id}`; history.replaceState(null, "", `#${s.id}`);
  setTimeout(() => frame.contentWindow.location.replace(new URL(s.page + (atEnd ? `#${s.end}` : ""), document.baseURI)), 250);
}
function close() { now = -1; $("#player").hidden = true; $("#list").hidden = false; frame.contentWindow.location.replace("about:blank"); history.replaceState(null, "", location.pathname); if (document.fullscreenElement) document.exitFullscreen(); }

frame.addEventListener("load", () => { if (now >= 0) { frame.classList.remove("wait"); frame.contentWindow.focus(); } });
addEventListener("message", (e) => {
  if (e.source !== frame.contentWindow || now < 0) return;
  const s = BUILT[now], { step, ask } = e.data, last = Number(s.end.split("-").pop());
  $("#where").textContent = `${s.id}, step ${step + 1} of ${last + 1}`;
  if (ask === "close") close();
  if (ask === "next") { if (playAll && now < BUILT.length - 1) open(now + 1); else close(); }
  if (ask === "back" && playAll && now > 0) open(now - 1, true);
});
const press = (key) => { if (now >= 0) { frame.contentDocument.body.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true })); frame.contentWindow.focus(); } };
$("#all").addEventListener("click", () => start(0, true));
$("#next").addEventListener("click", () => press("ArrowRight")); $("#back").addEventListener("click", () => press("ArrowLeft")); $("#close").addEventListener("click", close);
$("#full").addEventListener("click", () => { document.fullscreenElement ? document.exitFullscreen() : $("#player").requestFullscreen(); frame.contentWindow.focus(); });
addEventListener("keydown", (e) => { if (now < 0 || e.target.closest("button")) return; if (["ArrowRight", "ArrowLeft", " "].includes(e.key)) { e.preventDefault(); press(e.key); } if (e.key === "Escape") close(); });
const asked = BUILT.findIndex((s) => s.id === location.hash.slice(1)); if (asked >= 0) start(asked, false);
