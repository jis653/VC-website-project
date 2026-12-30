(() => {
  "use strict";

  // Show fallbacks for missing images, and hide the CSS skyline once art loads
  const watchImage = (img, onLoad) => {
    if (!img) return;
    const check = () => {
      const ok = img.naturalWidth > 0;
      img.classList.toggle("is-missing", !ok);
      if (ok && onLoad) onLoad();
    };
    if (img.complete) check();
    img.addEventListener("load", check);
    img.addEventListener("error", check);
  };

  watchImage(document.querySelector(".gov-logo"));
  const art = document.querySelector(".monuments-wash");
  watchImage(art, () => art.parentElement.classList.add("has-art"));

  const button = document.getElementById("enter-btn");
  if (!button) return;

  button.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    try {
      sessionStorage.setItem("portalEnteredAt", new Date().toISOString());
    } catch (error) {
      // Storage can be blocked; navigation should still work
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.classList.add("is-leaving");
    window.setTimeout(() => window.location.assign(button.href), reduced ? 0 : 350);
  });

  // Restore the page when returning with the Back button
  window.addEventListener("pageshow", () => document.body.classList.remove("is-leaving"));
})();
