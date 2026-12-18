/* BluPlanet Recycling — 2026 Interactive Prototype Logic
   Zero dependencies | Accessible ARIA state | Clean Direct-to-CRM Demo */

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Mobile Navigation Drawer (Strictly closed on initial load) */
  const menuBtn = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileDrawer.classList.toggle("is-open", !expanded);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.classList.remove("is-open");
      });
    });
  }

  /* 2. Services Tabs */
  const serviceTabs = document.querySelectorAll("[data-service-tab]");
  const servicePanels = document.querySelectorAll("[data-service-panel]");

  serviceTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-service-tab");
      serviceTabs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      servicePanels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.getAttribute("data-service-panel") === target);
      });
    });
  });

  /* 3. Alberta EPR 2026 Tabs */
  const eprTabs = document.querySelectorAll("[data-epr-tab]");
  const eprPanels = document.querySelectorAll("[data-epr-panel]");

  eprTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-epr-tab");
      eprTabs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      eprPanels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.getAttribute("data-epr-panel") === target);
      });
    });
  });

  /* 4. Service Areas Interactive Strip (All 6 Alberta Municipalities) */
  const areaData = {
    calgary: {
      title: "Calgary, AB — Commercial, Multi-Family & Parkade Pull-Outs",
      desc: "Daily commercial and condo collection across all four Calgary quadrants, backed by our SE Calgary transfer station and in-house fleet maintenance shop."
    },
    airdrie: {
      title: "Airdrie, AB — Commercial & Multi-Family Waste Diversion",
      desc: "Scheduled mixed recycling, organics, and fixed-rate garbage collection for Airdrie business parks, retail centres, and condo communities."
    },
    chestermere: {
      title: "Chestermere, AB — Reliable Recycling & Organics Collection",
      desc: "Consistent weekly schedules for Chestermere commercial plazas, multi-family complexes, and lakeside developments with zero surprise fuel surcharges."
    },
    cochrane: {
      title: "Cochrane, AB — Sustainable Commercial & Condo Hauling",
      desc: "Tailored diversion programs for Cochrane businesses, hospitality venues, and townhome associations with clear waste-room signage."
    },
    okotoks: {
      title: "Okotoks, AB — Foothills Commercial & Multi-Family Service",
      desc: "Full-service mixed recycling, commercial organics, and compactor service across Okotoks and surrounding Foothills businesses."
    },
    strathmore: {
      title: "Strathmore, AB — Local Transfer Station, Bag Tags & Hauling",
      desc: "Dedicated Strathmore Alberta service (fixed from legacy 404 link & US location error): commercial hauling, curbside bag tags, and local weekend transfer support."
    }
  };

  const areaButtons = document.querySelectorAll("[data-area]");
  const areaTitle = document.getElementById("areaTitle");
  const areaDesc = document.getElementById("areaDesc");

  areaButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-area");
      const info = areaData[key];
      if (!info) return;
      areaButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      if (areaTitle) areaTitle.textContent = info.title;
      if (areaDesc) areaDesc.textContent = info.desc;
    });
  });

  /* 5. FAQ Accordion */
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-q");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".faq-q");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* 6. Hero Quote Form — Direct-to-CRM Demo (Zero AI PII Processing) */
  const quoteForm = document.getElementById("heroQuoteForm");
  const modal = document.getElementById("quoteModal");
  const closeModalBtn = document.getElementById("closeModal");
  const crmPayloadEl = document.getElementById("crmPayloadPreview");

  if (quoteForm && modal) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(quoteForm);
      const payload = {
        pipeline: "BluPlanet Calgary B2B Sales",
        route: "Direct HTTPS Webhook -> Company CRM (Zero third-party AI)",
        property_type: formData.get("propertyType") || "Multi-Family / Condo",
        municipality: formData.get("city") || "Calgary, AB",
        stream_interest: formData.get("serviceStream") || "Full 3-Stream (Recycling + Organics + Garbage)",
        scale: formData.get("scale") || "50-200 Units / Commercial",
        contact_name: "[Protected PII - Stored only in BluPlanet CRM]",
        contact_channel: "[Protected PII - Direct TLS Transfer]",
        utm_source: "organic_google_ga4_tracked",
        turnstile_verified: true
      };
      if (crmPayloadEl) {
        crmPayloadEl.textContent = JSON.stringify(payload, null, 2);
      }
      modal.classList.add("is-open");
      quoteForm.reset();
    });
  }

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", () => modal.classList.remove("is-open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("is-open");
    });
  }

  /* 7. Presentation Audit Highlights Toggle (OFF by default) */
  const auditBtn = document.getElementById("auditToggle");
  if (auditBtn) {
    auditBtn.addEventListener("click", () => {
      const active = document.body.classList.toggle("show-audit");
      auditBtn.setAttribute("aria-pressed", String(active));
      auditBtn.textContent = active ? "Audit Highlights: ON" : "Audit Highlights: OFF";
    });
  }

  /* 8. Careers Page: Department Filters, One-Click Quick Apply & Collage HR Direct Routing Demo */
  const jobFilters = document.querySelectorAll("[data-job-filter]");
  const jobCards = document.querySelectorAll("[data-job-dept]");
  const jobsCountEl = document.getElementById("jobsCount");

  if (jobFilters.length && jobCards.length) {
    jobFilters.forEach((pill) => {
      pill.addEventListener("click", () => {
        const selected = pill.getAttribute("data-job-filter");
        jobFilters.forEach((p) => {
          const active = p === pill;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-pressed", String(active));
        });
        let visible = 0;
        jobCards.forEach((card) => {
          const match = selected === "all" || card.getAttribute("data-job-dept") === selected;
          card.classList.toggle("is-hidden", !match);
          if (match) visible += 1;
        });
        if (jobsCountEl) {
          jobsCountEl.textContent = `Showing ${visible} open ${visible === 1 ? "position" : "positions"}`;
        }
      });
    });
  }

  const quickApplyBtns = document.querySelectorAll("[data-quick-apply]");
  const applyRoleSelect = document.getElementById("applyRole");
  const applyCard = document.getElementById("quickApplyCard");
  const applyNameInput = document.getElementById("applicantName");

  if (quickApplyBtns.length && applyRoleSelect && applyCard) {
    quickApplyBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const role = btn.getAttribute("data-quick-apply");
        if (role) {
          const matchOpt = Array.from(applyRoleSelect.options).find((o) => o.value === role);
          if (matchOpt) applyRoleSelect.value = role;
        }
        applyCard.scrollIntoView({ behavior: "smooth", block: "center" });
        applyCard.classList.add("is-highlighted");
        setTimeout(() => applyCard.classList.remove("is-highlighted"), 1800);
        if (applyNameInput) {
          setTimeout(() => applyNameInput.focus({ preventScroll: true }), 450);
        }
      });
    });
  }

  const careersForm = document.getElementById("careersQuickApplyForm");
  const careersModal = document.getElementById("careersModal");
  const closeCareersModalBtn = document.getElementById("closeCareersModal");
  const atsPayloadEl = document.getElementById("atsPayloadPreview");

  if (careersForm && careersModal) {
    careersForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(careersForm);
      const payload = {
        pipeline: "BluPlanet Calgary & Strathmore Direct Recruiting",
        route: "Direct HTTPS Webhook -> Collage HR ATS (Zero SafeLinks / Zero third-party AI)",
        target_role: fd.get("applyRole") || "Rear Load Truck Driver (Class 3)",
        credentials: fd.get("applicantTicket") || "Class 3 w/ Air Brakes (Q)",
        experience: fd.get("applicantExp") || "1-3 Years Experience",
        applicant_name: "[Protected PII - Stored only in Collage HR]",
        contact_channel: "[Protected PII - Direct TLS Transfer]",
        availability_note: fd.get("applicantNote") ? "[Included in HR Ticket]" : "None provided",
        source_tracking: "organic_careers_ga4_event_apply_submit",
        turnstile_verified: true
      };
      if (atsPayloadEl) {
        atsPayloadEl.textContent = JSON.stringify(payload, null, 2);
      }
      careersModal.classList.add("is-open");
      careersForm.reset();
    });
  }

  if (closeCareersModalBtn && careersModal) {
    closeCareersModalBtn.addEventListener("click", () => careersModal.classList.remove("is-open"));
    careersModal.addEventListener("click", (e) => {
      if (e.target === careersModal) careersModal.classList.remove("is-open");
    });
  }
});
