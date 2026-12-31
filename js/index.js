(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const hero = document.getElementById("landingHero");
    if (hero) {
      requestAnimationFrame(() => {
        hero.classList.add("is-visible");
      });
    }
  });
})();
