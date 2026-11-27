/**
 * Complete list of all routes for barrana.ai
 * Used by prerender and sitemap scripts.
 *
 * Each entry: { path, priority, changefreq }
 *   priority  – sitemap priority (1.0 = homepage, 0.5 = leaf)
 *   changefreq – sitemap changefreq hint
 */

export const routes = [
  // ── Core ───────────────────────────────────────────────────────────────
  { path: "/", priority: 1.0, changefreq: "weekly" },
  { path: "/start-here", priority: 0.9, changefreq: "monthly" },
  { path: "/about", priority: 0.7, changefreq: "monthly" },
  { path: "/contact", priority: 0.7, changefreq: "monthly" },
  { path: "/privacy-policy", priority: 0.5, changefreq: "yearly" },
  { path: "/faq", priority: 0.6, changefreq: "monthly" },
  { path: "/pricing", priority: 0.7, changefreq: "monthly" },

  // ── Services ───────────────────────────────────────────────────────────
  { path: "/services", priority: 0.9, changefreq: "weekly" },
  { path: "/services/lead-response-automation", priority: 0.8, changefreq: "monthly" },
  { path: "/services/client-intake-automation", priority: 0.8, changefreq: "monthly" },
  { path: "/services/ai-receptionist", priority: 0.8, changefreq: "monthly" },
  { path: "/services/document-collection", priority: 0.8, changefreq: "monthly" },
  { path: "/services/appointment-automation", priority: 0.8, changefreq: "monthly" },
  { path: "/services/invoice-automation", priority: 0.8, changefreq: "monthly" },
  { path: "/services/workflow-automation", priority: 0.8, changefreq: "monthly" },
  { path: "/services/crm-automation", priority: 0.8, changefreq: "monthly" },
  { path: "/services/operations-reporting", priority: 0.8, changefreq: "monthly" },
  { path: "/services/after-hours-automation", priority: 0.8, changefreq: "monthly" },
  { path: "/services/ai-agents", priority: 0.8, changefreq: "monthly" },
  { path: "/services/custom-ai-systems", priority: 0.8, changefreq: "monthly" },
  { path: "/services/full-stack", priority: 0.8, changefreq: "monthly" },

  // ── Industries ─────────────────────────────────────────────────────────
  { path: "/industries", priority: 0.9, changefreq: "weekly" },
  { path: "/industries/immigration-consultants", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/accounting-firms", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/law-firms", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/contractors", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/physiotherapy-clinics", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/real-estate-teams", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/service-businesses", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/dental-offices", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/insurance-brokers", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/mortgage-brokers", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/financial-advisors", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/marketing-agencies", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/cleaning-companies", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/property-management", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/home-services", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/medical-clinics", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/veterinary-clinics", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/tutoring-education", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/auto-repair", priority: 0.8, changefreq: "monthly" },
  { path: "/industries/landscaping", priority: 0.8, changefreq: "monthly" },

  // ── Case Studies ───────────────────────────────────────────────────────
  { path: "/case-studies", priority: 0.8, changefreq: "weekly" },
  { path: "/case-studies/ccic-singapore-marine-survey", priority: 0.8, changefreq: "monthly" },
  { path: "/case-studies/immigration-practice-automation", priority: 0.8, changefreq: "monthly" },
  { path: "/case-studies/immigration-firm-north-york", priority: 0.7, changefreq: "monthly" },
  { path: "/case-studies/accounting-firm-vaughan", priority: 0.7, changefreq: "monthly" },
  { path: "/case-studies/contractor-mississauga", priority: 0.7, changefreq: "monthly" },
  { path: "/case-studies/physio-clinic-richmond-hill", priority: 0.7, changefreq: "monthly" },
  { path: "/case-studies/law-firm-toronto", priority: 0.7, changefreq: "monthly" },
  { path: "/case-studies/real-estate-team-markham", priority: 0.7, changefreq: "monthly" },
  { path: "/case-studies/dental-office-scarborough", priority: 0.7, changefreq: "monthly" },
  { path: "/case-studies/cleaning-company-etobicoke", priority: 0.7, changefreq: "monthly" },
  { path: "/case-studies/hvac-company-brampton", priority: 0.7, changefreq: "monthly" },
  { path: "/case-studies/property-management-toronto", priority: 0.7, changefreq: "monthly" },
  { path: "/case-studies/insurance-brokerage-vaughan", priority: 0.7, changefreq: "monthly" },
  { path: "/case-studies/marketing-agency-liberty-village", priority: 0.7, changefreq: "monthly" },

  // ── Locations ──────────────────────────────────────────────────────────
  { path: "/locations", priority: 0.8, changefreq: "weekly" },
  { path: "/locations/toronto", priority: 0.7, changefreq: "monthly" },
  { path: "/locations/vaughan", priority: 0.7, changefreq: "monthly" },
  { path: "/locations/mississauga", priority: 0.7, changefreq: "monthly" },
  { path: "/locations/markham", priority: 0.7, changefreq: "monthly" },
  { path: "/locations/richmond-hill", priority: 0.7, changefreq: "monthly" },
  { path: "/locations/north-york", priority: 0.7, changefreq: "monthly" },

  // ── Local Industry Pages (30 pages) ────────────────────────────────────
  { path: "/locations/vaughan/immigration-consultants", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/mississauga/immigration-consultants", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/brampton/immigration-consultants", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/vaughan/accounting-firms", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/mississauga/accounting-firms", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/markham/accounting-firms", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/mississauga/dental-clinics", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/toronto/dental-clinics", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/richmond-hill/dental-clinics", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/richmond-hill/physiotherapy", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/vaughan/physiotherapy", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/vaughan/contractors", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/mississauga/contractors", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/toronto/law-firms", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/mississauga/law-firms", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/toronto/immigration-consultants", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/north-york/immigration-consultants", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/scarborough/immigration-consultants", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/brampton/accounting-firms", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/toronto/accounting-firms", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/brampton/dental-clinics", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/vaughan/dental-clinics", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/markham/dental-clinics", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/mississauga/physiotherapy", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/brampton/contractors", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/toronto/contractors", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/vaughan/law-firms", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/brampton/law-firms", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/markham/law-firms", priority: 0.6, changefreq: "monthly" },
  { path: "/locations/richmond-hill/contractors", priority: 0.6, changefreq: "monthly" },

  // ── Resources ──────────────────────────────────────────────────────────
  { path: "/resources", priority: 0.7, changefreq: "weekly" },
  { path: "/resources/what-is-ai-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/operational-friction-map", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/automate-client-intake", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/automation-roi", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/professional-services-guide", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/integration-priority-matrix", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/pest-control-company-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/commercial-cleaning-company-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/snow-removal-lawn-care-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/electrical-contractor-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/septic-drain-cleaning-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/tire-recycling-broker-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/scrap-metal-dealer-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/portable-toilet-rental-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/grease-trap-cleaning-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/moving-company-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/charity-donation-receipt-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/faith-organization-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/food-bank-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/settlement-services-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/youth-sports-league-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/social-media-to-consultation-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/multi-location-dental-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/medical-aesthetics-clinic-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/naturopathic-clinic-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/physiotherapy-occupational-therapy-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/iv-therapy-wellness-lounge-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/personal-trainer-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/online-fitness-programme-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/coaching-business-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/wedding-photographer-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/courier-delivery-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/medical-supply-distribution-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/auto-parts-supplier-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/import-export-broker-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/catering-company-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/custom-bakery-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/meal-prep-delivery-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/private-chef-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/ghost-kitchen-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/tutoring-centre-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/language-school-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/driving-school-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/music-school-automation", priority: 0.6, changefreq: "monthly" },
  { path: "/resources/corporate-trainer-automation", priority: 0.6, changefreq: "monthly" },

  // ── Tools ──────────────────────────────────────────────────────────────
  { path: "/automation-planner", priority: 0.7, changefreq: "monthly" },
  { path: "/automation-roi-calculator", priority: 0.7, changefreq: "monthly" },

  // ── SEO/AEO Expansion ──────────────────────────────────────────────────
  { path: "/knowledge", priority: 0.6, changefreq: "weekly" },
  { path: "/playbooks", priority: 0.6, changefreq: "weekly" },
  { path: "/glossary", priority: 0.6, changefreq: "monthly" },
  { path: "/before-after", priority: 0.6, changefreq: "monthly" },
  { path: "/benchmarks", priority: 0.6, changefreq: "monthly" },
  { path: "/governance", priority: 0.6, changefreq: "monthly" },
  { path: "/templates", priority: 0.6, changefreq: "monthly" },
  { path: "/operator-insights", priority: 0.6, changefreq: "weekly" },
  { path: "/integrations", priority: 0.6, changefreq: "monthly" },

  // ── Pillar / Foundation Pages ──────────────────────────────────────────
  { path: "/solopreneurs", priority: 0.7, changefreq: "monthly" },
  { path: "/ai-adoption-small-business", priority: 0.7, changefreq: "monthly" },
  { path: "/workflow-automation-smb", priority: 0.7, changefreq: "monthly" },
  { path: "/ai-receptionist", priority: 0.7, changefreq: "monthly" },
  { path: "/human-in-the-loop-ai", priority: 0.7, changefreq: "monthly" },
  { path: "/ai-automation-industries", priority: 0.7, changefreq: "monthly" },
  { path: "/ai-automation-vaughan", priority: 0.7, changefreq: "monthly" },

  // ── Insights ───────────────────────────────────────────────────────────
  { path: "/insights/what-to-automate-first", priority: 0.6, changefreq: "monthly" },
  { path: "/insights/automation-readiness", priority: 0.6, changefreq: "monthly" },
  { path: "/insights/build-vs-buy", priority: 0.6, changefreq: "monthly" },
  { path: "/insights/when-ai-is-not-the-answer", priority: 0.6, changefreq: "monthly" },
  { path: "/insights/automation-vs-delegation", priority: 0.6, changefreq: "monthly" },

  // ── Workflows ──────────────────────────────────────────────────────────
  { path: "/workflows/lead-intake", priority: 0.6, changefreq: "monthly" },
  { path: "/workflows/appointment-booking", priority: 0.6, changefreq: "monthly" },
  { path: "/workflows/client-onboarding", priority: 0.6, changefreq: "monthly" },
  { path: "/workflows/document-collection", priority: 0.6, changefreq: "monthly" },

  // ── Articles and tool pages that were live but unlinked before Oct 2026 (audit task 6) ──
  { path: "/knowledge/lead-automation", priority: 0.5, changefreq: "monthly" },
  { path: "/knowledge/client-intake-automation", priority: 0.5, changefreq: "monthly" },
  { path: "/knowledge/ai-agents-for-small-business", priority: 0.5, changefreq: "monthly" },
  { path: "/knowledge/workflow-automation-explained", priority: 0.5, changefreq: "monthly" },
  { path: "/knowledge/top-25-automated-workflows", priority: 0.5, changefreq: "monthly" },
  { path: "/playbooks/lead-response", priority: 0.5, changefreq: "monthly" },
  { path: "/playbooks/booking-reminders", priority: 0.5, changefreq: "monthly" },
  { path: "/playbooks/client-onboarding", priority: 0.5, changefreq: "monthly" },
  { path: "/playbooks/document-collection", priority: 0.5, changefreq: "monthly" },
  { path: "/playbooks/invoice-automation", priority: 0.5, changefreq: "monthly" },
  { path: "/playbooks/after-hours-capture", priority: 0.5, changefreq: "monthly" },
  { path: "/playbooks/immigration-consultant", priority: 0.5, changefreq: "monthly" },
  { path: "/playbooks/accounting-firm", priority: 0.5, changefreq: "monthly" },
  { path: "/playbooks/contractor", priority: 0.5, changefreq: "monthly" },
  { path: "/playbooks/physiotherapy-clinic", priority: 0.5, changefreq: "monthly" },
  { path: "/operator-insights/response-time-systems-problem", priority: 0.5, changefreq: "monthly" },
  { path: "/operator-insights/hidden-cost-manual-intake", priority: 0.5, changefreq: "monthly" },
  { path: "/operator-insights/admin-hours-annual-cost", priority: 0.5, changefreq: "monthly" },
  { path: "/operator-insights/why-follow-up-fails", priority: 0.5, changefreq: "monthly" },
  { path: "/operator-insights/control-layer-boundaries", priority: 0.5, changefreq: "monthly" },
  { path: "/operator-insights/immigration-intake-field-report", priority: 0.5, changefreq: "monthly" },
  { path: "/operator-insights/immigration-consultant-automation", priority: 0.5, changefreq: "monthly" },
  { path: "/operator-insights/accounting-firm-automation", priority: 0.5, changefreq: "monthly" },
  { path: "/operator-insights/contractor-lead-automation", priority: 0.5, changefreq: "monthly" },
  { path: "/operator-insights/physiotherapy-no-show-reduction", priority: 0.5, changefreq: "monthly" },
  { path: "/operator-insights/law-firm-intake-automation", priority: 0.5, changefreq: "monthly" },
  { path: "/integrations/make-integromat", priority: 0.5, changefreq: "monthly" },
  { path: "/integrations/zapier", priority: 0.5, changefreq: "monthly" },
  { path: "/integrations/hubspot", priority: 0.5, changefreq: "monthly" },
  { path: "/integrations/jobber", priority: 0.5, changefreq: "monthly" },
  { path: "/integrations/quickbooks", priority: 0.5, changefreq: "monthly" },
  { path: "/integrations/calendly", priority: 0.5, changefreq: "monthly" },
  { path: "/integrations/jotform", priority: 0.5, changefreq: "monthly" },
  { path: "/integrations/gohighlevel", priority: 0.5, changefreq: "monthly" },
  { path: "/integrations/twilio", priority: 0.5, changefreq: "monthly" },
  { path: "/integrations/google-workspace", priority: 0.5, changefreq: "monthly" },
  // City pages without a fuller /locations page (R6, 23 Oct 2026: kept and expanded).
  { path: "/ai-automation/brampton", priority: 0.6, changefreq: "monthly" },
  { path: "/ai-automation/scarborough", priority: 0.6, changefreq: "monthly" },
  { path: "/ai-automation/oakville", priority: 0.6, changefreq: "monthly" },
  { path: "/ai-automation/etobicoke", priority: 0.6, changefreq: "monthly" },
];

/**
 * Valid application routes that should be emitted as static pages but should
 * not be added to the sitemap. This preserves direct links and campaign URLs
 * while keeping the existing indexable route inventory unchanged.
 */
export const prerenderOnlyRoutes = [
  // Noindex campaign landing pages.
  "/campaign/contractors",
  "/campaign/dental",
  "/campaign/law-firms",
  "/campaign/real-estate",
];

export const errorRoutes = ["/404"];

/**
 * Retired duplicate URLs (audit task 1 and R6). The server answers 301, the app redirects on client-side
 * navigation, and none of these appear in the sitemap. Keep all three in step by editing only this map.
 */
export const redirects = {
  "/resources/automation-playbooks": "/playbooks",
  "/resources/ai-automation-glossary": "/glossary",
  "/resources/workflow-templates": "/templates",
  "/resources/automation-benchmarks": "/benchmarks",
  "/resources/before-and-after": "/before-after",
  "/resources/roi-calculator": "/automation-roi-calculator",
  // Overlapping pages consolidated (R6, owner-approved 23 Oct 2026).
  "/ai-automation/toronto": "/locations/toronto",
  "/ai-automation/vaughan": "/locations/vaughan",
  "/ai-automation/markham": "/locations/markham",
  "/ai-automation/richmond-hill": "/locations/richmond-hill",
  "/ai-automation/mississauga": "/locations/mississauga",
  "/ai-automation/north-york": "/locations/north-york",
  "/ai-automation/toronto/immigration-consultants": "/locations/toronto/immigration-consultants",
  "/ai-automation/toronto/accounting-firms": "/locations/toronto/accounting-firms",
  "/ai-automation/toronto/contractors": "/locations/toronto/contractors",
  "/industries/clinics": "/industries/medical-clinics",
  "/industries/real-estate": "/industries/real-estate-teams",
  "/services/lead-automation": "/services/lead-response-automation",
  "/services/operations-automation": "/services/workflow-automation"
};

export const prerenderPaths = [
  ...routes.map((route) => route.path),
  ...prerenderOnlyRoutes,
  ...errorRoutes,
];
