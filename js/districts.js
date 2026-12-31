(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("districtsGrid");
    const data = window.KERALA_PORTAL_DATA;
    if (!grid || !data) return;

    const counts = data.hospitals.reduce((acc, h) => {
      acc[h.district] = (acc[h.district] || 0) + 1;
      return acc;
    }, {});

    grid.innerHTML = data.districts
      .map((d) => {
        const count = counts[d.slug] || 0;
        const label = count === 1 ? "1 Hospital Listed" : `${count} Hospitals Listed`;
        return `
          <article class="card district-card">
            <div class="district-card__top">
              <div class="district-card__meta">
                <span class="badge">${label}</span>
              </div>
              <h3 class="district-card__name">${d.name}</h3>
              <p class="district-card__note">${d.note}</p>
            </div>
            <a href="hospitals.html?district=${encodeURIComponent(d.slug)}" class="btn btn-primary district-card__btn">
              Find Hospitals <span aria-hidden="true">→</span>
            </a>
          </article>
        `;
      })
      .join("");
  });
})();
