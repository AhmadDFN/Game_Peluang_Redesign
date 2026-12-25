import { playClick, playHover } from "../core/audioEngine.js?v=nw4";

export const initInputHandlers = (handler) => {
  document.addEventListener("pointerover", (event) => {
    const target = event.target.closest("button, .choice-card");
    if (target && !target.contains(event.relatedTarget)) playHover();
  });
  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    playClick();
    handler(target.dataset.action);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (document.querySelector("dialog[open]")) return;
      event.preventDefault(); handler("go-back");
      return;
    }
    const onSplash = document.querySelector('[data-screen="splash-unipma"].is-active, [data-screen="splash-game"].is-active');
    if (onSplash && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault(); handler("skip-splash");
    }
  });
};
