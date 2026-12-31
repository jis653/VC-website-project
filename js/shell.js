/**
 * js/shell.js — Shared Top Bar, Slide-Over Menu Drawer & Icon Hydration (Pages 2–6)
 */
(function () {
  "use strict";

  const MODAL_CONTENT = {
    support: {
      title: "Support & Helpline",
      html: `
        <p><strong>DISHA 24×7 Health Helpline:</strong> <a href="tel:1056">1056</a> or <a href="tel:04712552056">0471-2552056</a></p>
        <p>For OP token assistance, emergency hospital routing, or appointment queries, contact the state DISHA helpline or your selected hospital's front desk.</p>
        <p><strong>OP Registration Fee:</strong> ₹5.00 per outpatient token at Government Hospitals.</p>
      `
    },
    contact: {
      title: "Contact Directorate of Health Services",
      html: `
        <p><strong>Directorate of Health Services (DHS), Kerala</strong></p>
        <p>General Hospital Junction, Thiruvananthapuram – 695035, Kerala</p>
        <p><strong>Helpline:</strong> <a href="tel:04712552056">0471-2552056</a> / <a href="tel:1056">1056</a></p>
        <p><strong>Portal:</strong> eHealth &amp; DHS Public Service Directory</p>
      `
    },
    about: {
      title: "About the App",
      html: `
        <p>The <strong>Kerala Government Hospitals Portal</strong> is a public-service web application designed to help residents locate government hospitals across all 14 districts of Kerala, view verified hospital addresses and specialist doctors, and book ₹5.00 Outpatient (OP) tokens.</p>
        <p>Hospital and doctor records are grounded in official Directorate of Health Services (DHS) Kerala directories.</p>
      `
    },
    feedback: {
      title: "Submit Portal Feedback",
      html: `
        <form id="govFeedbackForm">
          <div style="margin-bottom:0.75rem;">
            <label for="fbName" style="display:block;font-weight:600;margin-bottom:0.25rem;">Your Name</label>
            <input id="fbName" type="text" required style="width:100%;padding:0.5rem;border:1px solid #BCCCDC;border-radius:6px;" placeholder="Enter your name" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <label for="fbMsg" style="display:block;font-weight:600;margin-bottom:0.25rem;">Feedback / Suggestion</label>
            <textarea id="fbMsg" rows="3" required style="width:100%;padding:0.5rem;border:1px solid #BCCCDC;border-radius:6px;" placeholder="Share your experience..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Send Feedback</button>
          <p id="fbStatus" style="margin-top:0.65rem;font-size:0.88rem;color:#166534;display:none;">Thank you! Your feedback has been recorded.</p>
        </form>
      `
    }
  };

  function initShell() {
    const mount = document.getElementById("govShellMount");
    if (!mount) {
      if (window.hydrateIcons) window.hydrateIcons(document);
      return;
    }

    const sectionLabel = mount.dataset.section || "Healthcare and Services";
    const fallbackUrl = mount.dataset.fallback || "districts.html";

    mount.innerHTML = `
      <header class="gov-header" role="banner">
        <button type="button" class="gov-header__btn" id="govBackBtn" aria-label="Go back">
          <span data-icon="arrow-left"></span> Back
        </button>
        <div class="gov-header__brand">
          <h1 class="gov-header__title">Kerala Government</h1>
          <span class="gov-header__sub">${sectionLabel}</span>
        </div>
        <button
          type="button"
          class="gov-header__btn"
          id="govMenuBtn"
          aria-expanded="false"
          aria-controls="govDrawer"
        >
          <span data-icon="menu"></span> Menu
        </button>
      </header>

      <div class="gov-drawer-backdrop" id="govDrawerBackdrop" hidden></div>
      <aside class="gov-drawer" id="govDrawer" aria-label="Portal Navigation" aria-hidden="true">
        <div class="gov-drawer__head">
          <h2>Portal Menu</h2>
          <button type="button" class="gov-drawer__close" id="govDrawerClose" aria-label="Close menu">
            <span data-icon="close"></span>
          </button>
        </div>
        <nav class="gov-drawer__nav">
          <span class="gov-drawer__section-label">Quick Links</span>
          <a href="districts.html" class="gov-drawer__link">All Districts <span data-icon="arrow-right"></span></a>
          <a href="receipt.html" class="gov-drawer__link">Check Receipt <span data-icon="arrow-right"></span></a>
          <a href="index.html" class="gov-drawer__link">Portal Home <span data-icon="arrow-right"></span></a>

          <span class="gov-drawer__section-label">Information &amp; Help</span>
          <button type="button" class="gov-drawer__action" data-modal="support">Support</button>
          <button type="button" class="gov-drawer__action" data-modal="feedback">Feedback</button>
          <button type="button" class="gov-drawer__action" data-modal="contact">Contact</button>
          <button type="button" class="gov-drawer__action" data-modal="about">About the App</button>
        </nav>
      </aside>

      <div class="gov-modal-backdrop" id="govModalBackdrop" hidden role="dialog" aria-modal="true" aria-labelledby="govModalTitle">
        <div class="gov-modal">
          <div class="gov-modal__head">
            <h3 id="govModalTitle"></h3>
            <button type="button" class="gov-modal__close" id="govModalClose" aria-label="Close dialog">
              <span data-icon="close"></span>
            </button>
          </div>
          <div id="govModalBody"></div>
        </div>
      </div>
    `;

    if (window.hydrateIcons) {
      window.hydrateIcons(document);
    }

    const backBtn = document.getElementById("govBackBtn");
    const menuBtn = document.getElementById("govMenuBtn");
    const drawer = document.getElementById("govDrawer");
    const backdrop = document.getElementById("govDrawerBackdrop");
    const closeBtn = document.getElementById("govDrawerClose");
    const modalBackdrop = document.getElementById("govModalBackdrop");
    const modalTitle = document.getElementById("govModalTitle");
    const modalBody = document.getElementById("govModalBody");
    const modalClose = document.getElementById("govModalClose");

    backBtn.addEventListener("click", () => {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = fallbackUrl;
      }
    });

    function openDrawer() {
      backdrop.hidden = false;
      requestAnimationFrame(() => {
        backdrop.classList.add("is-open");
        drawer.classList.add("is-open");
      });
      drawer.setAttribute("aria-hidden", "false");
      menuBtn.setAttribute("aria-expanded", "true");
      closeBtn.focus();
    }

    function closeDrawer() {
      backdrop.classList.remove("is-open");
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      menuBtn.setAttribute("aria-expanded", "false");
      setTimeout(() => {
        if (!drawer.classList.contains("is-open")) {
          backdrop.hidden = true;
        }
      }, 220);
      menuBtn.focus();
    }

    menuBtn.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);

    function openModal(key) {
      const data = MODAL_CONTENT[key];
      if (!data) return;
      closeDrawer();
      modalTitle.textContent = data.title;
      modalBody.innerHTML = data.html;
      modalBackdrop.hidden = false;
      modalClose.focus();

      if (key === "feedback") {
        const form = document.getElementById("govFeedbackForm");
        const status = document.getElementById("fbStatus");
        if (form) {
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            status.style.display = "block";
            form.reset();
          });
        }
      }
    }

    function closeModal() {
      modalBackdrop.hidden = true;
    }

    mount.querySelectorAll("[data-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.modal));
    });

    modalClose.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!modalBackdrop.hidden) closeModal();
        else if (drawer.classList.contains("is-open")) closeDrawer();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", initShell);
})();
