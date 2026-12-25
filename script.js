(function () {
  "use strict";

  // Helper: build WhatsApp URL safely from central config
  function buildWhatsAppUrl(messageText) {
    const cleanNumber = String(SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
    const encoded = encodeURIComponent(messageText);
    return `https://wa.me/${cleanNumber}?text=${encoded}`;
  }

  // Populate dynamic content from SITE_CONFIG
  function populateSiteContent() {
    const brandNameEl = document.getElementById("brand-name");
    const brandTaglineEl = document.getElementById("brand-tagline");
    const heroBadgeEl = document.getElementById("hero-badge");
    const footerBrandEl = document.getElementById("footer-brand");
    const footerYearEl = document.getElementById("footer-year");
    const footerLocationEl = document.getElementById("footer-location");

    if (brandNameEl) brandNameEl.textContent = SITE_CONFIG.brandName;
    if (brandTaglineEl) brandTaglineEl.textContent = SITE_CONFIG.tagline;
    if (heroBadgeEl) heroBadgeEl.textContent = SITE_CONFIG.tagline;
    if (footerBrandEl) footerBrandEl.textContent = SITE_CONFIG.brandName;
    if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());
    if (footerLocationEl) {
      footerLocationEl.textContent = `Service Location: ${SITE_CONFIG.serviceLocation}`;
    }

    // Physiotherapist details
    const physio = SITE_CONFIG.physiotherapist;
    const photoEl = document.getElementById("therapist-photo");
    const nameEl = document.getElementById("therapist-name");
    const bioEl = document.getElementById("therapist-bio");
    const qualEl = document.getElementById("therapist-qualification");
    const specEl = document.getElementById("therapist-specialization");
    const certEl = document.getElementById("therapist-certifications");
    const expEl = document.getElementById("therapist-experience");
    const licSummaryEl = document.getElementById("therapist-license-summary");
    const footerNameEl = document.getElementById("footer-therapist-name");

    if (photoEl) photoEl.src = physio.photoPath;
    if (nameEl) nameEl.textContent = physio.name;
    if (bioEl) bioEl.textContent = physio.bio;
    if (qualEl) qualEl.textContent = physio.qualification;
    if (specEl) specEl.textContent = physio.specialization;
    if (certEl) certEl.textContent = physio.certifications;
    if (expEl) expEl.textContent = physio.experience;
    if (licSummaryEl && physio.license) licSummaryEl.textContent = physio.license.summary;
    if (footerNameEl) footerNameEl.textContent = physio.name;

    // License modal population
    if (physio.license) {
      const practitionerEl = document.getElementById("modal-practitioner");
      const licQualEl = document.getElementById("modal-qualification");
      const councilEl = document.getElementById("modal-council");
      const regNoEl = document.getElementById("modal-reg-no");
      const regDateEl = document.getElementById("modal-reg-date");
      const validUntilEl = document.getElementById("modal-valid-until");

      if (practitionerEl) practitionerEl.textContent = physio.license.practitionerName;
      if (licQualEl) licQualEl.textContent = physio.license.qualification;
      if (councilEl) councilEl.textContent = physio.license.council;
      if (regNoEl) regNoEl.textContent = physio.license.registrationNo;
      if (regDateEl) regDateEl.textContent = physio.license.registrationDate;
      if (validUntilEl) validUntilEl.textContent = physio.license.validUntil;
    }

    // Services cards
    const servicesGrid = document.getElementById("services-grid");
    if (servicesGrid && Array.isArray(SITE_CONFIG.services)) {
      servicesGrid.innerHTML = "";
      SITE_CONFIG.services.forEach((service, index) => {
        const card = document.createElement("article");
        card.className = "service-card";

        const iconBox = document.createElement("div");
        iconBox.className = "service-icon";
        iconBox.setAttribute("aria-hidden", "true");
        iconBox.textContent = String(index + 1).padStart(2, "0");

        const title = document.createElement("h3");
        title.textContent = service.title;

        const desc = document.createElement("p");
        desc.textContent = service.description;

        card.appendChild(iconBox);
        card.appendChild(title);
        card.appendChild(desc);
        servicesGrid.appendChild(card);
      });
    }

    // Vadodara service areas
    const areasList = document.getElementById("service-areas-list");
    if (areasList && Array.isArray(SITE_CONFIG.serviceAreas)) {
      areasList.innerHTML = "";
      SITE_CONFIG.serviceAreas.forEach((area) => {
        const li = document.createElement("li");
        li.textContent = area;
        areasList.appendChild(li);
      });
    }

    // Wire direct WhatsApp contact links from central config
    const helpUrl = buildWhatsAppUrl(SITE_CONFIG.defaultHelpMessage);
    const heroWaBtn = document.getElementById("hero-whatsapp-btn");
    const floatingWaBtn = document.getElementById("floating-whatsapp-btn");
    const footerWaLink = document.getElementById("footer-whatsapp-link");

    if (heroWaBtn) heroWaBtn.href = helpUrl;
    if (floatingWaBtn) floatingWaBtn.href = helpUrl;
    if (footerWaLink) {
      footerWaLink.href = helpUrl;
      footerWaLink.textContent = `WhatsApp: ${SITE_CONFIG.displayPhone}`;
    }
  }

  // License verification modal (tap to open)
  function setupLicenseModal() {
    const openBtn = document.getElementById("view-license-btn");
    const modal = document.getElementById("license-modal");
    const closeBtn = document.getElementById("close-license-modal");
    if (!openBtn || !modal || !closeBtn) return;

    openBtn.addEventListener("click", () => {
      modal.hidden = false;
    });
    closeBtn.addEventListener("click", () => {
      modal.hidden = true;
    });
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        modal.hidden = true;
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        modal.hidden = true;
      }
    });
  }

  // Mobile navigation toggle
  function setupMobileNav() {
    const toggleBtn = document.getElementById("nav-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggleBtn || !nav) return;

    toggleBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Local YYYY-MM-DD string for today's date
  function getTodayDateString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  // Validate Indian mobile number (10 digits starting with 6, 7, 8, or 9; optional +91 or 0 prefix)
  function normalizeIndianMobile(rawValue) {
    let digits = String(rawValue || "").replace(/[\s\-()]/g, "");
    if (digits.startsWith("+91")) {
      digits = digits.slice(3);
    } else if (digits.startsWith("91") && digits.length === 12) {
      digits = digits.slice(2);
    } else if (digits.startsWith("0") && digits.length === 11) {
      digits = digits.slice(1);
    }
    return digits;
  }

  function isValidIndianMobile(rawValue) {
    const digits = normalizeIndianMobile(rawValue);
    return /^[6-9]\d{9}$/.test(digits);
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return "";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    if (message) {
      inputEl.classList.add("invalid");
      inputEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      inputEl.classList.remove("invalid");
      inputEl.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  }

  function setupEnquiryForm() {
    const form = document.getElementById("enquiry-form");
    const dateInput = document.getElementById("preferredDate");
    if (!form || !dateInput) return;

    // Prevent past dates in date picker
    const todayStr = getTodayDateString();
    dateInput.min = todayStr;

    const fullNameInput = document.getElementById("fullName");
    const mobileInput = document.getElementById("mobileNumber");
    const addressInput = document.getElementById("homeAddress");
    const problemSelect = document.getElementById("problemSelect");
    const problemDetailsInput = document.getElementById("problemDetails");
    const timeSelect = document.getElementById("preferredTime");
    const additionalInput = document.getElementById("additionalInfo");

    const fullNameErr = document.getElementById("fullName-error");
    const mobileErr = document.getElementById("mobileNumber-error");
    const addressErr = document.getElementById("homeAddress-error");
    const problemErr = document.getElementById("problemSelect-error");
    const dateErr = document.getElementById("preferredDate-error");
    const timeErr = document.getElementById("preferredTime-error");

    const statusBox = document.getElementById("form-status");
    const manualWaLink = document.getElementById("manual-whatsapp-link");

    // Clear field errors as user types/changes
    [
      [fullNameInput, fullNameErr],
      [mobileInput, mobileErr],
      [addressInput, addressErr],
      [problemSelect, problemErr],
      [dateInput, dateErr],
      [timeSelect, timeErr],
    ].forEach(([el, errEl]) => {
      if (!el) return;
      el.addEventListener("input", () => setFieldError(el, errEl, ""));
      el.addEventListener("change", () => setFieldError(el, errEl, ""));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalid = null;
      const currentToday = getTodayDateString();
      dateInput.min = currentToday;

      const nameVal = fullNameInput.value.trim();
      const mobileVal = mobileInput.value.trim();
      const addressVal = addressInput.value.trim();
      const problemVal = problemSelect.value.trim();
      const problemDescVal = problemDetailsInput.value.trim();
      const dateVal = dateInput.value;
      const timeVal = timeSelect.value.trim();
      const additionalVal = additionalInput.value.trim();

      if (nameVal.length < 2) {
        setFieldError(fullNameInput, fullNameErr, "Please enter your full name.");
        firstInvalid = firstInvalid || fullNameInput;
      } else {
        setFieldError(fullNameInput, fullNameErr, "");
      }

      if (!isValidIndianMobile(mobileVal)) {
        setFieldError(
          mobileInput,
          mobileErr,
          "Please enter a valid 10-digit Indian mobile number (starting with 6–9)."
        );
        firstInvalid = firstInvalid || mobileInput;
      } else {
        setFieldError(mobileInput, mobileErr, "");
      }

      if (addressVal.length < 5) {
        setFieldError(
          addressInput,
          addressErr,
          "Please enter your home address or area in Vadodara."
        );
        firstInvalid = firstInvalid || addressInput;
      } else {
        setFieldError(addressInput, addressErr, "");
      }

      if (!problemVal) {
        setFieldError(
          problemSelect,
          problemErr,
          "Please select the problem you are experiencing."
        );
        firstInvalid = firstInvalid || problemSelect;
      } else {
        setFieldError(problemSelect, problemErr, "");
      }

      if (!dateVal) {
        setFieldError(dateInput, dateErr, "Please select a preferred appointment date.");
        firstInvalid = firstInvalid || dateInput;
      } else if (dateVal < currentToday) {
        setFieldError(dateInput, dateErr, "Past dates cannot be selected. Please choose today or a future date.");
        firstInvalid = firstInvalid || dateInput;
      } else {
        setFieldError(dateInput, dateErr, "");
      }

      if (!timeVal) {
        setFieldError(timeSelect, timeErr, "Please select a preferred time.");
        firstInvalid = firstInvalid || timeSelect;
      } else {
        setFieldError(timeSelect, timeErr, "");
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const formattedProblem = problemDescVal
        ? `${problemVal} (${problemDescVal})`
        : problemVal;
      const formattedAdditional = additionalVal || "None";
      const normalizedMobile = normalizeIndianMobile(mobileVal);

      const whatsappMessage = [
        "Hello, I would like to request a physiotherapy home visit.",
        "",
        `Name: ${nameVal}`,
        `Mobile: ${normalizedMobile}`,
        `Location: ${addressVal}`,
        `Problem: ${formattedProblem}`,
        `Preferred Date: ${formatDisplayDate(dateVal)}`,
        `Preferred Time: ${timeVal}`,
        `Additional Information: ${formattedAdditional}`,
        "",
        "Please contact me to discuss the appointment.",
        "",
        "Thank you.",
      ].join("\n");

      const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

      if (manualWaLink) {
        manualWaLink.href = whatsappUrl;
      }
      if (statusBox) {
        statusBox.hidden = false;
      }

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      form.reset();
      dateInput.min = getTodayDateString();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    populateSiteContent();
    setupMobileNav();
    setupLicenseModal();
    setupEnquiryForm();
  });
})();
