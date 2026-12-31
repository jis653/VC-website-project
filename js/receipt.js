(function () {
  "use strict";

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const sheet = document.getElementById("receiptSheet");
    const printBtn = document.getElementById("printReceiptBtn");
    if (!sheet) return;

    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    const raw =
      sessionStorage.getItem("kerala_op_receipt") ||
      localStorage.getItem("kerala_op_receipt");

    if (!raw) {
      sheet.innerHTML = `
        <div class="receipt-empty">
          <h2>No OP Token Receipt Found</h2>
          <p>You have not booked an appointment in this session yet.</p>
          <a href="districts.html" class="btn btn-primary">Find a Hospital &amp; Book OP</a>
        </div>
      `;
      return;
    }

    let r;
    try {
      r = JSON.parse(raw);
    } catch (error) {
      sessionStorage.removeItem("kerala_op_receipt");
      localStorage.removeItem("kerala_op_receipt");
      sheet.innerHTML = `
        <div class="receipt-empty">
          <h2>Receipt Could Not Be Read</h2>
          <p>The saved receipt is invalid or damaged. Please book a new appointment.</p>
          <a href="districts.html" class="btn btn-primary">Find a Hospital &amp; Book OP</a>
        </div>
      `;
      return;
    }

    if (!r || !r.hospital || !r.patient || !r.doctor || !r.fee) {
      sheet.innerHTML = `
        <div class="receipt-empty">
          <h2>Receipt Could Not Be Read</h2>
          <p>The saved receipt is incomplete. Please book a new appointment.</p>
          <a href="districts.html" class="btn btn-primary">Find a Hospital &amp; Book OP</a>
        </div>
      `;
      return;
    }

    const fee = {
      tokenFee: Number(r.fee.tokenFee),
      subtotal: Number(r.fee.subtotal),
      total: Number(r.fee.total)
    };

    if (!Number.isFinite(fee.tokenFee) || !Number.isFinite(fee.subtotal) || !Number.isFinite(fee.total)) {
      sheet.innerHTML = `
        <div class="receipt-empty">
          <h2>Receipt Could Not Be Read</h2>
          <p>The saved receipt contains invalid fee data. Please book a new appointment.</p>
          <a href="districts.html" class="btn btn-primary">Find a Hospital &amp; Book OP</a>
        </div>
      `;
      return;
    }

    sheet.innerHTML = `
      <header class="receipt-header">
        <div class="receipt-header__title">
          <h2>Kerala Government — Healthcare and Services</h2>
          <p>Official Outpatient (OP) Registration Token Receipt</p>
        </div>
        <div class="receipt-logos">
          <img src="assets/images/logo-1.png" alt="Government of Kerala Emblem" class="receipt-logo" />
          <img src="assets/images/logo-2.png" alt="Department of Health Services Kerala Emblem" class="receipt-logo" />
        </div>
      </header>

      <div class="token-banner">
        <div>
          <span class="receipt-label" style="display:block;font-size:0.78rem;">OP TOKEN NUMBER</span>
          <span class="token-banner__number">${escapeHtml(r.tokenNumber)}</span>
        </div>
        <div class="token-banner__meta">
          <div><strong>Receipt ID:</strong> ${escapeHtml(r.receiptId)}</div>
          <div><strong>Issued:</strong> ${escapeHtml(r.bookedAt)}</div>
          <div><strong>Visit Date:</strong> ${escapeHtml(r.visitDate)}</div>
        </div>
      </div>

      <section class="receipt-section">
        <h3>Hospital Details</h3>
        <div class="receipt-grid">
          <div class="receipt-grid__full"><span class="receipt-label">Hospital Name:</span> ${escapeHtml(r.hospital.name)}</div>
          <div class="receipt-grid__full"><span class="receipt-label">Address:</span> ${escapeHtml(r.hospital.address)}</div>
          <div><span class="receipt-label">Place / City:</span> ${escapeHtml(r.hospital.city)}</div>
          <div><span class="receipt-label">Pincode:</span> ${escapeHtml(r.hospital.pincode)}</div>
          <div class="receipt-grid__full"><span class="receipt-label">Contact:</span> ${escapeHtml(r.hospital.contact)}</div>
        </div>
      </section>

      <section class="receipt-section">
        <h3>Patient Details</h3>
        <div class="receipt-grid">
          <div><span class="receipt-label">Full Name:</span> ${escapeHtml(r.patient.fullName)}</div>
          <div><span class="receipt-label">Age / Gender:</span> ${escapeHtml(r.patient.age)} yrs / ${escapeHtml(r.patient.gender)}</div>
          <div><span class="receipt-label">Date of Birth:</span> ${escapeHtml(r.patient.dob)}</div>
          <div><span class="receipt-label">Contact:</span> ${escapeHtml(r.patient.contact)}</div>
          <div class="receipt-grid__full"><span class="receipt-label">Address:</span> ${escapeHtml(r.patient.address)}</div>
          ${r.note ? `<div class="receipt-grid__full"><span class="receipt-label">Note:</span> ${escapeHtml(r.note)}</div>` : ""}
        </div>
      </section>

      <section class="receipt-section">
        <h3>Consultation Details</h3>
        <div class="receipt-grid">
          <div><span class="receipt-label">Assigned Doctor:</span> ${escapeHtml(r.doctor.name)}</div>
          <div><span class="receipt-label">Department / Position:</span> ${escapeHtml(r.doctor.department)} (${escapeHtml(r.doctor.position)})</div>
        </div>
      </section>

      <section class="receipt-section">
        <h3>Fee Breakdown</h3>
        <table class="fee-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount (INR)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>OP Registration Token</td>
              <td>₹${fee.tokenFee.toFixed(2)}</td>
            </tr>
            <tr>
              <td>Subtotal</td>
              <td>₹${fee.subtotal.toFixed(2)}</td>
            </tr>
            <tr class="fee-table__total">
              <td>Total Payable</td>
              <td>₹${fee.total.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </section>
    `;
  });
})();
