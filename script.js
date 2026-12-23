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
    const expEl = document.getElementById("therapist-experience");
    const footerNameEl = document.getElementById("footer-therapist-name");

    if (photoEl) photoEl.src = physio.photoPath;
    if (nameEl) nameEl.textContent = physio.name;
    if (bioEl) bioEl.textContent = physio.bio;
    if (qualEl) qualEl.textContent = physio.qualification;
    if (specEl) specEl.textContent = physio.specialization;
    if (expEl) expEl.textContent = physio.experience;
    if (footerNameEl) footerNameEl.textContent = physio.name;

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

    // Populate UPI payment box from central config
    const pay = SITE_CONFIG.bookingPayment;
    if (pay && pay.enabled) {
      const amountText = `₹${pay.amountInr}`;
      const payAmountEl = document.getElementById("payment-amount");
      const payAmountInlineEl = document.getElementById("payment-amount-inline");
      const upiIdEl = document.getElementById("upi-id-text");
      const payUpiLink = document.getElementById("pay-upi-link");
      const copyUpiBtn = document.getElementById("copy-upi-btn");

      if (payAmountEl) payAmountEl.textContent = amountText;
      if (payAmountInlineEl) payAmountInlineEl.textContent = amountText;
      if (upiIdEl) upiIdEl.textContent = pay.upiId;
      if (payUpiLink) {
        const upiParams = new URLSearchParams({
          pa: pay.upiId,
          pn: pay.payeeName,
          am: String(pay.amountInr),
          cu: "INR",
          tn: pay.note,
        });
        payUpiLink.href = `upi://pay?${upiParams.toString()}`;
        payUpiLink.textContent = `Pay ${amountText} in UPI App`;
      }
      if (copyUpiBtn) {
        copyUpiBtn.addEventListener("click", () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(pay.upiId).then(() => {
              copyUpiBtn.textContent = "Copied!";
              setTimeout(() => {
                copyUpiBtn.textContent = "Copy UPI ID";
              }, 2000);
            });
          }
        });
      }
    }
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
    const utrInput = document.getElementById("utrNumber");

    const fullNameErr = document.getElementById("fullName-error");
    const mobileErr = document.getElementById("mobileNumber-error");
    const addressErr = document.getElementById("homeAddress-error");
    const problemErr = document.getElementById("problemSelect-error");
    const dateErr = document.getElementById("preferredDate-error");
    const timeErr = document.getElementById("preferredTime-error");
    const utrErr = document.getElementById("utrNumber-error");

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
      [utrInput, utrErr],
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
      const utrVal = utrInput ? utrInput.value.trim() : "";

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

      if (SITE_CONFIG.bookingPayment && SITE_CONFIG.bookingPayment.enabled) {
        if (!/^[A-Za-z0-9]{8,24}$/.test(utrVal)) {
          setFieldError(
            utrInput,
            utrErr,
            `Please pay ₹${SITE_CONFIG.bookingPayment.amountInr} via UPI and enter a valid Transaction / UTR ID.`
          );
          firstInvalid = firstInvalid || utrInput;
        } else {
          setFieldError(utrInput, utrErr, "");
        }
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

      const paymentLines =
        SITE_CONFIG.bookingPayment && SITE_CONFIG.bookingPayment.enabled
          ? [
              `Consultation Fee: ₹${SITE_CONFIG.bookingPayment.amountInr}`,
              `UPI UTR / Ref ID: ${utrVal}`,
            ]
          : [];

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
        ...paymentLines,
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
    setupEnquiryForm();
  });
})();
