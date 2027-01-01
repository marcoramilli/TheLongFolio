/**
 * THE LONG FOLIO — GDPR / Google Consent Mode v2 & Click Telemetry (GTM-NXC9QKMB)
 *
 * - Permanently denies all advertising/remarketing storage (ad_storage, ad_user_data, ad_personalization).
 * - Enables statistical measurement (analytics_storage) ONLY when the visitor consents.
 * - Supports both static <head> gtm.js?id=GTM-NXC9QKMB and dynamic GTM-* / G-* IDs in stripe-config.js.
 * - Tracks reader CTA, checkout, portal, and reading-desk clicks via dataLayer / gtag events.
 */
(function () {
  const STORAGE_KEY = "tlf_analytics_consent_v2";
  const cfg = window.TLF_STRIPE_CONFIG || {};
  const tagId = String(cfg.googleTagId || "GTM-NXC9QKMB").trim();

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  if (!window.gtag) {
    window.gtag = gtag;
  }

  function getSavedChoice() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (_) {
      return null;
    }
  }

  function setSavedChoice(val) {
    try {
      localStorage.setItem(STORAGE_KEY, val);
    } catch (_) {}
  }

  const alreadyInHead = Boolean(
    tagId && document.querySelector('script[src*="' + tagId + '"]')
  );

  if (!alreadyInHead) {
    const initialChoice = getSavedChoice();
    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: initialChoice === "granted" ? "granted" : "denied",
      wait_for_update: 500
    });

    if (tagId && /^GTM-[A-Z0-9]+$/i.test(tagId)) {
      window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(tagId);
      document.head.appendChild(s);
      window.gtag("js", new Date());
    } else if (tagId && /^(?:G|GT)-[A-Z0-9]+$/i.test(tagId)) {
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(tagId);
      document.head.appendChild(s);
      window.gtag("js", new Date());
      window.gtag("config", tagId, {
        anonymize_ip: true,
        allow_google_signals: false,
        allow_ad_personalization_signals: false
      });
    }
  }

  function updateStatusLabel() {
    const el = document.getElementById("cookieCurrentStatus");
    if (!el) return;
    const c = getSavedChoice();
    el.textContent = c === "granted"
      ? "Current preference: Statistical Google Tag accepted."
      : (c === "denied" ? "Current preference: Statistical cookies declined." : "Current preference: Not yet selected (defaults to denied).");
  }

  function applyChoice(choice) {
    setSavedChoice(choice);
    window.gtag("consent", "update", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: choice === "granted" ? "granted" : "denied"
    });
    const banner = document.getElementById("tlfConsentBanner");
    if (banner) banner.remove();
    updateStatusLabel();
  }

  function showBanner(force) {
    if (!force && (!tagId || getSavedChoice())) return;
    let banner = document.getElementById("tlfConsentBanner");
    if (banner) banner.remove();

    banner = document.createElement("aside");
    banner.id = "tlfConsentBanner";
    banner.className = "tlf-consent-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Statistical cookie consent");

    const p = document.createElement("p");
    p.innerHTML = 'We use <strong>Google Tag</strong> solely for aggregated readership statistics (zero advertising). See <a href="terms.html" style="text-decoration:underline;">Terms &amp; Privacy</a>.';

    const row = document.createElement("div");
    row.className = "tlf-consent-actions";

    const bAccept = document.createElement("button");
    bAccept.type = "button";
    bAccept.className = "btn btn-ink btn-sm";
    bAccept.textContent = "Accept Statistics";
    bAccept.addEventListener("click", () => applyChoice("granted"));

    const bDecline = document.createElement("button");
    bDecline.type = "button";
    bDecline.className = "btn btn-paper btn-sm";
    bDecline.textContent = "Decline";
    bDecline.addEventListener("click", () => applyChoice("denied"));

    row.append(bAccept, bDecline);
    banner.append(p, row);
    document.body.appendChild(banner);
  }

  // Delegated click telemetry for every CTA, button, link, and Reading Desk interaction
  document.addEventListener("click", function (ev) {
    const target = ev.target && ev.target.closest ? ev.target.closest("button, a, [data-select-issue]") : null;
    if (!target) return;
    if (target.closest("#tlfConsentBanner")) return;

    const sectionEl = target.closest("section, header, footer, aside, [role='dialog']");
    const sectionId = (sectionEl && (sectionEl.id || sectionEl.tagName.toLowerCase())) || "page";
    const label = (target.textContent || target.getAttribute("aria-label") || target.getAttribute("title") || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 90);
    const sku = target.getAttribute("data-stripe-sku") || "";
    const issueSel = target.getAttribute("data-select-issue") || "";
    const tierToggle = target.getAttribute("data-b2b-tier") || "";
    const isPortal = target.hasAttribute("data-portal-link");
    const href = target.getAttribute("href") || "";

    let category = "ui_interaction";
    if (sku || target.id === "openPrintRegistryBtn" || target.id === "openPrintRegistryBtnSlot") {
      category = "checkout_cta";
    } else if (isPortal) {
      category = "subscriber_portal";
    } else if (issueSel || target.closest("#spreadTabs") || target.id === "prevSpread" || target.id === "nextSpread") {
      category = "reading_desk";
    } else if (tierToggle) {
      category = "license_tier_toggle";
    } else if (href) {
      category = "navigation";
    }

    window.gtag("event", "tlf_click", {
      event_category: category,
      cta_label: label,
      cta_id: target.id || "",
      cta_sku: sku || (target.id.indexOf("PrintRegistry") !== -1 ? "print_registry_request" : ""),
      cta_section: sectionId,
      link_url: href
    });
  }, { passive: true });

  document.querySelectorAll("[data-manage-cookies]").forEach((btn) => {
    btn.addEventListener("click", () => showBanner(true));
  });

  updateStatusLabel();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => showBanner(false));
  } else {
    showBanner(false);
  }
})();
