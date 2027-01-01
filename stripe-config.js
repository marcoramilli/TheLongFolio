/**
 * THE LONG FOLIO — Polar.sh Merchant-of-Record & Google Tag Configuration (thelongfolio.com)
 *
 * Environment: production (Organization: the-long-folio)
 * Physical print copies (150 numbered copies/issue) are privately circulated by invitation (not sold at retail).
 * NOTE: Contains ONLY public Checkout Link URLs, Portal URL, and public Google Tag ID — never place API tokens here.
 */
window.TLF_STRIPE_CONFIG = {
  provider: "polar",
  mode: "production",
  currency: "EUR",
  portalUrl: "https://polar.sh/the-long-folio/portal",
  registryEndpointUrl: "",
  googleTagId: "GTM-NXC9QKMB",
  prices: {
    issue00Pdf: 0,
    singlePdf: 5.00,
    individualAnnual: 45.00,
    teamAnnual25: 450.00,
    enterpriseAnnual: 950.00
  },
  paymentLinks: {
    issue_00_free: "https://buy.polar.sh/polar_cl_7EoQVOphRyatHts92fzjkLe25cpvWMuAnmYX02ZFJE5",
    single_pdf: "https://buy.polar.sh/polar_cl_VdRX4NH8EuLrMCtEBy9YfVc5pOZwMKKd8QTjm4aLGuz",
    individual_annual: "https://buy.polar.sh/polar_cl_cWbC0oOj7B7MtR7qlVGEijXtDqsitCWur8pAi45c1A1",
    team_annual_25: "https://buy.polar.sh/polar_cl_8MXRCpCwEN9UUsZ0GmFTC9mvTZaSZkmXjPqDX1aCpG2",
    enterprise_annual: "https://buy.polar.sh/polar_cl_40b7uBik5u4InfwvTgngck6G276sRFtjgid1Z0uhLsS",
    print_registry_request: "https://buy.polar.sh/polar_cl_ZdK5fw9IX27IFJJQ7IOqffy2MQMD9aujjqiVQ2KcrLl"
  }
};
