import { playClick, playHover } from "../core/audioEngine.js?v=r102";

export const initInputHandlers = (handler) => {
  document.addEventListener("pointerover", (event) => {
    const target = event.target.closest("button");
    if (target && !target.contains(event.relatedTarget)) playHover();
  });
  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    // Latar pop-up hanya menutup bila latarnya sendiri yang ditekan, bukan isinya.
    if (target.hasAttribute("data-action-self") && event.target !== target) return;
    if (target.getAttribute("aria-disabled") === "true") return;
    playClick();
    handler(target.dataset.action);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (document.querySelector("dialog[open]")) return;
      event.preventDefault(); handler("dismiss");
      return;
    }
    const onSplash = document.querySelector('[data-screen="splash-unipma"].is-active, [data-screen="splash-game"].is-active');
    if (onSplash && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault(); handler("skip-splash");
    }
  });
};
