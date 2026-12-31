(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const data = window.KERALA_PORTAL_DATA;
    const grid = document.getElementById("hospitalsGrid");
    const heading = document.getElementById("districtHeading");
    const sub = document.getElementById("districtSub");
    const searchInput = document.getElementById("searchInput");
    const typeFilter = document.getElementById("typeFilter");
    if (!data || !grid) return;

    const params = new URLSearchParams(window.location.search);
    const districtSlug = params.get("district") || "";
    const districtObj = data.districts.find((d) => d.slug === districtSlug);

    if (districtObj) {
      heading.textContent = `${districtObj.name} — Government Hospitals`;
      sub.textContent = districtObj.note;
    } else {
      heading.textContent = "All Kerala Government Hospitals";
      sub.textContent = "Showing verified public health facilities across Kerala";
    }

    const baseList = districtObj
      ? data.hospitals.filter((h) => h.district === districtObj.slug)
      : data.hospitals;

    function render() {
      const q = (searchInput.value || "").trim().toLowerCase();
      const type = typeFilter.value;

      const filtered = baseList.filter((h) => {
        const matchesType = type === "all" || h.type === type;
        const matchesQuery =
          !q ||
          h.name.toLowerCase().includes(q) ||
          h.city.toLowerCase().includes(q) ||
          h.pincode.includes(q) ||
          h.address.toLowerCase().includes(q);
        return matchesType && matchesQuery;
      });

      if (!filtered.length) {
        grid.innerHTML = `<div class="card empty-state">No hospitals matched your search or filter. Try clearing the search box.</div>`;
        return;
      }

      grid.innerHTML = filtered
        .map(
          (h) => `
          <a class="card hospital-card" href="hospital-detail.html?district=${encodeURIComponent(h.district)}&hospital=${encodeURIComponent(h.id)}">
            <div>
              <span class="badge">${h.type}</span>
              <h3 class="hospital-card__name">${h.name}</h3>
              <div class="hospital-card__meta">
                <span><strong>City:</strong> ${h.city}</span>
                <span>&bull;</span>
                <span><strong>PIN:</strong> ${h.pincode}</span>
              </div>
              <p class="hospital-card__addr">${h.address}</p>
            </div>
            <span class="hospital-card__cta">View Doctors &amp; Book OP <span aria-hidden="true">→</span></span>
          </a>
        `
        )
        .join("");
    }

    searchInput.addEventListener("input", render);
    typeFilter.addEventListener("change", render);
    render();
  });
})();
