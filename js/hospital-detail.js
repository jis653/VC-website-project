(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const data = window.KERALA_PORTAL_DATA;
    const heroEl = document.getElementById("hospitalHero");
    const doctorsEl = document.getElementById("doctorsGrid");
    if (!data || !heroEl || !doctorsEl) return;

    const params = new URLSearchParams(window.location.search);
    const hospitalId = params.get("hospital");
    const hospital = data.hospitals.find((h) => h.id === hospitalId);

    if (!hospital) {
      heroEl.innerHTML = `
        <div class="hospital-hero__info">
          <h2>Hospital Not Found</h2>
          <p class="hospital-hero__addr">The selected hospital could not be found.</p>
          <a href="districts.html" class="btn btn-primary">Choose a District</a>
        </div>
      `;
      doctorsEl.innerHTML = "";
      return;
    }

    const contactNumber = hospital.contact || data.dishaLandline;

    heroEl.innerHTML = `
      <div class="hospital-hero__info">
        <span class="badge">${hospital.type}</span>
        <h2>${hospital.name}</h2>
        <p class="hospital-hero__addr">${hospital.address}</p>
        <p class="hospital-hero__addr"><strong>City:</strong> ${hospital.city} &bull; <strong>Pincode:</strong> ${hospital.pincode}</p>
      </div>
      <div class="hospital-hero__contact">
        <span class="hospital-hero__contact-label">Verified Contact</span>
        <div class="hospital-hero__phone-row">
          <a href="tel:${contactNumber.replace(/[^0-9+]/g, "")}" class="hospital-hero__phone">${contactNumber}</a>
          <button type="button" class="copy-btn" id="copyPhoneBtn">Copy</button>
        </div>
        <span class="hospital-hero__disha">DISHA Helpline: <a href="tel:1056">1056</a> / <a href="tel:04712552056">0471-2552056</a></span>
      </div>
    `;

    const copyBtn = document.getElementById("copyPhoneBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(contactNumber).then(() => {
            copyBtn.textContent = "Copied!";
            setTimeout(() => {
              copyBtn.textContent = "Copy";
            }, 1600);
          });
        }
      });
    }

    doctorsEl.innerHTML = hospital.doctors
      .map((doc) => {
        const photoMarkup = doc.image
          ? `<img src="${doc.image}" alt="${doc.name}" class="doctor-card__avatar" />`
          : "";
        return `
          <article class="card doctor-card">
            <div>
              ${photoMarkup}
              <h3 class="doctor-card__name">${doc.name}</h3>
              <p class="doctor-card__position">${doc.position}</p>
              <p class="doctor-card__studies">${doc.studies}</p>
              <span class="badge">${doc.department}</span>
            </div>
            <a
              href="book-appointment.html?hospital=${encodeURIComponent(hospital.id)}&doctor=${encodeURIComponent(doc.id)}"
              class="btn btn-primary doctor-card__btn"
            >
              Book Appointment
            </a>
          </article>
        `;
      })
      .join("");
  });
})();
