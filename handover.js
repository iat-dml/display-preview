{
  const tell = (ask) => parent.postMessage({ step: Number(step), ask }, "*");
  const watch = (forward) => { const before = step; setTimeout(() => tell(step !== before ? null : forward ? "next" : "back"), 0); };
  addEventListener("keydown", (e) => { if (["ArrowRight", " ", "PageDown"].includes(e.key)) watch(true); if (["ArrowLeft", "PageUp"].includes(e.key)) watch(false); if (e.key === "Escape") tell("close"); }, true);
  addEventListener("click", (e) => { if (!e.target.closest("button, a")) watch(true); }, true);
  tell(null);
}
