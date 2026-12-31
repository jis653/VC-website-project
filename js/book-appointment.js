(function () {
  "use strict";

  function generateTokenNumber() {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `KL-OP-${num}`;
  }

  function generateReceiptId() {
    const now = new Date();
    const y = now.getFullYear().toString().slice(-2);
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const rand = Math.floor(100 + Math.random() * 900);
    return `DHS-${y}${m}${d}-${rand}`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const data = window.KERALA_PORTAL_DATA;
    const strip = document.getElementById("contextStrip");
    const form = document.getElementById("bookingForm");
    if (!data || !strip || !form) return;

    const params = new URLSearchParams(window.location.search);
    const hospitalId = params.get("hospital");
    const doctorId = params.get("doctor");

    const hospital = data.hospitals.find((h) => h.id === hospitalId);
    const doctor = hospital
      ? hospital.doctors.find((d) => d.id === doctorId)
      : undefined;

    if (!hospital || !doctor) {
      strip.innerHTML = `
        <div class="context-strip__item">
          <span class="context-strip__label">Invalid Selection</span>
          <strong>The selected hospital or doctor could not be found.</strong>
        </div>
      `;
      form.innerHTML = `
        <div class="booking-card__head">
          <a href="districts.html" class="btn btn-primary">Choose a Hospital</a>
        </div>
      `;
      return;
    }

    strip.innerHTML = `
      <div class="context-strip__item">
        <span class="context-strip__label">Hospital</span>
        <strong>${hospital.name}</strong> (${hospital.city})
      </div>
      <div class="context-strip__item">
        <span class="context-strip__label">Consulting Doctor</span>
        <strong>${doctor.name}</strong> &bull; ${doctor.department}
      </div>
    `;

    const visitDateInput = document.getElementById("visitDate");
    if (visitDateInput && !visitDateInput.value) {
      visitDateInput.value = new Date().toISOString().split("T")[0];
      visitDateInput.min = visitDateInput.value;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const fields = {
        fullName: document.getElementById("fullName"),
        age: document.getElementById("age"),
        dob: document.getElementById("dob"),
        gender: document.getElementById("gender"),
        contact: document.getElementById("contact"),
        address: document.getElementById("address")
      };

      const errors = {
        fullName: document.getElementById("errFullName"),
        age: document.getElementById("errAge"),
        dob: document.getElementById("errDob"),
        gender: document.getElementById("errGender"),
        contact: document.getElementById("errContact"),
        address: document.getElementById("errAddress")
      };

      let valid = true;

      Object.keys(fields).forEach((key) => {
        fields[key].classList.remove("is-invalid");
        errors[key].textContent = "";
      });

      if (!fields.fullName.value.trim()) {
        fields.fullName.classList.add("is-invalid");
        errors.fullName.textContent = "Please enter the patient's full name.";
        valid = false;
      }

      const ageVal = Number(fields.age.value);
      if (fields.age.value === "" || Number.isNaN(ageVal) || ageVal < 0 || ageVal > 120) {
        fields.age.classList.add("is-invalid");
        errors.age.textContent = "Enter a valid age (0–120).";
        valid = false;
      }

      if (!fields.dob.value) {
        fields.dob.classList.add("is-invalid");
        errors.dob.textContent = "Please select date of birth.";
        valid = false;
      }

      if (!fields.gender.value) {
        fields.gender.classList.add("is-invalid");
        errors.gender.textContent = "Please select gender.";
        valid = false;
      }

      const phoneDigits = fields.contact.value.replace(/\D/g, "");
      if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
        fields.contact.classList.add("is-invalid");
        errors.contact.textContent = "Enter a valid 10-digit Indian mobile number.";
        valid = false;
      }

      if (!fields.address.value.trim()) {
        fields.address.classList.add("is-invalid");
        errors.address.textContent = "Please enter the patient's address.";
        valid = false;
      }

      if (!valid) return;

      const bookingRecord = {
        receiptId: generateReceiptId(),
        tokenNumber: generateTokenNumber(),
        bookedAt: new Date().toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short"
        }),
        visitDate: visitDateInput.value || new Date().toISOString().split("T")[0],
        note: document.getElementById("note").value.trim(),
        hospital: {
          id: hospital.id,
          name: hospital.name,
          address: hospital.address,
          city: hospital.city,
          pincode: hospital.pincode,
          contact: hospital.contact || data.dishaLandline
        },
        doctor: {
          id: doctor.id,
          name: doctor.name,
          position: doctor.position,
          studies: doctor.studies,
          department: doctor.department
        },
        patient: {
          fullName: fields.fullName.value.trim(),
          age: ageVal,
          dob: fields.dob.value,
          gender: fields.gender.value,
          contact: fields.contact.value.trim(),
          address: fields.address.value.trim()
        },
        fee: {
          tokenFee: 5.0,
          subtotal: 5.0,
          total: 5.0
        }
      };

      const serialized = JSON.stringify(bookingRecord);
      sessionStorage.setItem("kerala_op_receipt", serialized);
      localStorage.setItem("kerala_op_receipt", serialized);

      window.location.href = "receipt.html";
    });
  });
})();
