import { Icons } from "../property-icons.mjs";
import {
  globalHeaderFooterStyles,
  renderGlobalFavicons,
  renderGlobalFooter,
  renderGlobalHeader,
  renderGlobalHeaderFooterScript
} from "../global-header-footer.mjs";

// Custom beautifully stylized thin-line vector highway cloverleaf for Easy Access
const cloverleafIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="7" cy="7" r="3" />
    <circle cx="17" cy="7" r="3" />
    <circle cx="7" cy="17" r="3" />
    <circle cx="17" cy="17" r="3" />
    <path d="M12 2v20M2 12h20" />
  </svg>
`;

// Bespoke Vector: 4-Quadrant Property Lot Map
const lotIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="1"></rect>
    <path d="M12 3v18M3 12h18"></path>
    <circle cx="7.5" cy="7.5" r="1"></circle>
    <circle cx="16.5" cy="7.5" r="1"></circle>
    <circle cx="7.5" cy="16.5" r="1"></circle>
    <circle cx="16.5" cy="16.5" r="1"></circle>
  </svg>
`;

// Bespoke Vector: House with Front Porch & Pillars
const porchIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="M6 9l6-5 6 5"></path>
    <path d="M8 9v12h8V9"></path>
    <path d="M3 14h18"></path>
    <path d="M4 14v7"></path>
    <path d="M20 14v7"></path>
    <path d="M4 21h16"></path>
  </svg>
`;

// Bespoke Vector: Kitchen Stove & Oven
const ovenIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="7" width="16" height="15" rx="1"></rect>
    <path d="M4 11h16"></path>
    <rect x="7" y="14" width="10" height="5" rx="1"></rect>
    <circle cx="8" cy="9" r="0.5"></circle>
    <circle cx="12" cy="9" r="0.5"></circle>
    <circle cx="16" cy="9" r="0.5"></circle>
    <path d="M5 7V4h14v3"></path>
    <path d="M8 4v3M16 4v3"></path>
  </svg>
`;

// Missing Mockup Asset: Double Trailing Chevron
const doubleChevronIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px; margin-left: 2px;">
    <path d="M7 17l5 -5l-5 -5M13 17l5 -5l-5 -5"></path>
  </svg>
`;

// Bespoke Vector: Single Back Arrow (Premium)
const arrowLeftIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="width: 16px; height: 16px; margin-right: 4px;">
    <path d="M19 12H5M12 19l-7-7 7-7"/>
  </svg>
`;

// Bespoke Vector: Square Floorplan
const floorplanIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="1"/>
    <path d="M3 9h18M9 21V9M15 3v6"/>
  </svg>
`;

// Bespoke Vector: Real Estate Yard Sign
const yardSignIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8 22V4h12v8H8"/><path d="M4 22h16"/><path d="M11 4v-2"/><path d="M17 4v-2"/>
  </svg>
`;

// Bespoke Vector: Double Keys
const doubleKeysIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8 18l2-2v-2h2v-2h2l4-4a3.5 3.5 0 1 0-5-5l-7 7v4h2v2z"/>
    <path d="M14 18l1-1v-1h1v-1h1l2-2a2 2 0 1 0-3-3l-4 4v2h1v1z"/>
  </svg>
`;

// Bespoke Vector: Refrigerator & Cabinetry
const fridgeIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <rect x="4" y="3" width="10" height="18" rx="1"/>
    <path d="M4 10h10M7 5v3M7 12v3M14 11h6M14 15h6M14 19h6"/>
  </svg>
`;

// Bespoke Vector: Open Double Doors
const doubleDoorsIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 22h16"/><path d="M6 22V4h12v18"/><path d="M12 4v18"/>
    <path d="M10 13h1M13 13h1"/>
  </svg>
`;

// Bespoke Vector: Layered Flooring
const flooringIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2 14l10-5 10 5-10 5z"/><path d="M2 14v4l10 5 10-5v-4"/>
    <path d="M2 9l10-5 10 5-10 5z"/>
  </svg>
`;

// Bespoke Vector: Radar Target
const radarIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>
    <path d="M12 3v18M3 12h18"/>
  </svg>
`;

// Bespoke Vector: Schoolhouse Building
const schoolIcon = `
  <svg class="zyne-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 3l8 5v14H4V8l8-5z"/><path d="M12 12v10"/>
    <path d="M8 22v-4a2 2 0 0 1 4 0v4"/><path d="M12 3v4"/><circle cx="12" cy="9" r="1"/>
  </svg>
`;

export function buildRentalPage(prop, photos, visible, primaryImage, navItems) {
  const property = prop.details;
  const agent = prop.agent;
  const canonical = prop.canonical;
  const listingUrl = prop.listingUrl || agent.profileUrl;
  const priceAmount = Number(property.priceAmount);
  const priceLabel = `$${priceAmount.toLocaleString("en-US")}/month`;
  const promo = property.promo || "";

const nav = navItems.map(([label, href]) => `<a href="${href}">${label}</a>`).join("");

const tile = (photo, className = "") => {
  if (!photo) return "";

  return `
    <button class="tile ${className}" type="button" data-photo="${photo.index}">
      <img src="${photo.thumbnailSrc}" srcset="${photo.mobileThumbnailSrc} 768w, ${photo.thumbnailSrc} 1024w" sizes="(max-width: 768px) 100vw, 50vw" alt="${photo.label} at ${property.address}">
      ${
        className === "hero-photo"
          ? `<b class="status">${property.status}</b>`
          : ""
      }
    </button>
  `;
};

const item = (icon, title, copy) => `
  <article class="highlight-item">
    ${icon}
    <div>
      <h3>${title}</h3>
      <p>${copy}</p>
    </div>
  </article>
`;

const stat = (icon, value, label) => `
  <article class="stat">
    ${icon}
    <b>${value}</b>
    <small>${label}</small>
  </article>
`;

// Swapped internal node order to put Value on top of Label to align structural layout
const metric = (icon, label, value) => `
  <article>
    ${icon}
    <div class="metric-info">
      <b>${value}</b>
      <small>${label}</small>
    </div>
  </article>
`;

const feature = (icon, title, copy) => `
  <article class="feature-item">
    ${icon}
    <h3>${title}</h3>
    <p>${copy}</p>
  </article>
`;

const cleanItem = (icon, title, copy) => `
  <article class="highlight-item clean-icon">
    ${icon}
    <div>
      <h3>${title}</h3>
      <p>${copy}</p>
    </div>
  </article>
`;

const tag = (value) => `<span>${value}</span>`;

const row = (label, value) => `
  <div>
    <span>${label}</span>
    <b>${value}</b>
  </div>
`;

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "7101 Wendemere St Houston TX 77088 Rental | ZYNE Property Detail",
      url: canonical,
      description: "Three-bedroom Houston rental property detail.",
      primaryImageOfPage: primaryImage
    },
    {
      "@type": "SingleFamilyResidence",
      name: `${property.address}, ${property.city}, ${property.state} ${property.zip}`,
      url: canonical,
      image: photos.map((photo) => `https://zyne.store${photo.src}`),
      address: {
        "@type": "PostalAddress",
        streetAddress: property.address,
        addressLocality: property.city,
        addressRegion: property.state,
        postalCode: property.zip,
        addressCountry: "US"
      },
      offers: {
        "@type": "Offer",
        price: priceAmount,
        priceCurrency: "USD",
        url: canonical
      }
    }
  ]
};

const css = `
:root {
  --bg: #050505;
  --panel: #0d0d0d;
  --panel-soft: #111111;
  --gold: #c99a2e;
  --gold2: #f1d37a;
  --gold-dark: #8a6118;
  --text: #f3ecde;
  --muted: #c9c3b8;
  --muted-dark: #7e7568;
  --line: rgba(201, 154, 46, .34);
}

/* ==========================================================================
   DETERMINISTIC BLUEPRINT CROSS-PLATFORM RESET
   ========================================================================== */

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
  -moz-text-size-adjust: 100%;
  text-size-adjust: 100%;

  /* Stabilize font rasterization engines across Windows/Linux */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  font-kerning: normal;

  /* Guarantee numeric widths align identically across platforms */
  font-variant-numeric: tabular-nums;
  font-size: 16px;
}

body {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
  font-family: 'Inter var', Inter, sans-serif;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

img, picture, svg {
  display: block;
  max-width: 100%;
  height: auto;
}

a {
  color: inherit;
  text-decoration: none;
}

button, input, textarea, select {
  font: inherit;
  background: none;
  border: none;
  cursor: pointer;
}

p {
  color: var(--muted);
  font-size: 15px;
  line-height: 1.7;
}

.zyne-icon {
  width: 36px;
  height: 36px;
  color: var(--gold);
  flex: 0 0 auto;
  filter:
    drop-shadow(0 0 6px rgba(201, 154, 46, .20))
    drop-shadow(0 0 14px rgba(201, 154, 46, .08));
}

/* Global Icon Hardening: Force fine-line vector profile to erase heavy stroke anomalies */
.zyne-icon stroke,
.zyne-icon path,
.zyne-icon circle {
  stroke-width: 1.25px !important;
}

.site-header {
  height: 92px;
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--line);
  background: #050505;
  position: sticky;
  top: 0;
  z-index: 20;
}

.brand {
  display: flex;
  align-items: center;
  gap: .85rem;
  min-width: 235px;
}

.brand img {
  width: 58px;
  height: auto;
}

.brand b {
  font-family: Georgia, "Times New Roman", serif;
  color: var(--gold2);
  font-size: 2rem;
  letter-spacing: .08em;
}

.main-nav {
  display: flex;
  gap: 1.55rem;
  margin-left: auto;
  align-items: center;
}

.main-nav a,
.header-cta {
  font-size: .72rem;
  font-weight: 900;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.main-nav a {
  color: var(--text);
  opacity: .92;
}

.main-nav a:hover {
  color: var(--gold2);
}

.header-cta {
  margin-left: 1.5rem;
  border: 1px solid var(--gold);
  padding: .9rem 1.05rem;
  color: var(--gold2);
}

.header-cta:hover {
  background: rgba(201, 154, 46, .1);
}

.page {
  width: calc(100% - 3rem);
  max-width: 1440px;
  margin: 0 auto;
}

.topbar {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 2.55rem 0 1.55rem;
  font-size: .83rem;
  color: var(--muted);
}

.breadcrumbs,
.actions {
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
}

.breadcrumbs .slash {
  color: var(--muted-dark);
  opacity: 0.5;
}

.actions button {
  display: flex;
  gap: .42rem;
  align-items: center;
  background: none;
  border: 0;
  color: var(--text);
}

.actions .zyne-icon {
  width: 19px;
  height: 19px;
  color: var(--text);
  filter: none;
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.48fr) minmax(460px, .98fr);
  gap: 1.5rem;
  align-items: stretch;
}

.left {
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  min-height: 100%;
}

.photo-grid {
  height: 100%;
  min-height: 610px;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 1fr 1fr .72fr;
  gap: .58rem;
}

.tile {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--line);
  background: #10100d;
  padding: 0;
}

.tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform .45s ease, opacity .45s ease;
}

.tile:hover img {
  transform: scale(1.035);
  opacity: .92;
}

.hero-photo {
  grid-column: 1 / 3;
  grid-row: 1 / 3;
}

.status {
  position: absolute;
  left: 1rem;
  top: 1rem;
  background: linear-gradient(180deg, var(--gold2), var(--gold));
  color: #060504;
  padding: .62rem .82rem;
  text-transform: uppercase;
  font-size: .68rem;
  letter-spacing: .12em;
}

.see-all span {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  gap: .55rem;
  align-items: center;
  background: rgba(5, 5, 5, .94);
  border: 1px solid var(--gold);
  color: var(--gold2);
  padding: .75rem 1.15rem;
  white-space: nowrap;
  font-weight: 850;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
}

.see-all span .zyne-icon {
  color: var(--gold);
}

.see-all .zyne-icon,
.button .zyne-icon {
  width: 18px;
  height: 18px;
  color: currentColor;
  filter: none;
}

.summary {
  height: 100%;
  border: 1px solid var(--line);
  background:
    linear-gradient(135deg, rgba(255,255,255,.05), rgba(255,255,255,.012));
  padding: 2.6rem 2.35rem;
}

.eyebrow {
  color: var(--gold2);
  font-size: .72rem;
  font-weight: 950;
  letter-spacing: .19em;
  text-transform: uppercase;
}

h1 {
  font-size: clamp(3rem, 4vw, 4.25rem);
  line-height: .96;
  letter-spacing: -.052em;
  margin: .8rem 0 .35rem;
  font-weight: 500;
}

.location {
  font-size: 1.25rem;
  margin: 0 0 1.2rem;
}

.price {
  display: block;
  color: var(--gold2);
  font-size: clamp(2.35rem, 3.55vw, 3.25rem);
  font-weight: 850;
  margin: 0 0 1rem;
}

.promo {
  margin: -.35rem 0 1rem;
  padding: .6rem .8rem;
  border: 1px solid var(--gold);
  background: rgba(201,154,46,.09);
  color: var(--gold2);
  font-size: 13.5px;
  font-weight: 800;
  line-height: 1.4;
}

.listing-link {
  display: block;
  margin-top: .75rem;
  text-align: center;
  color: var(--gold2);
  font-size: .72rem;
  font-weight: 900;
  letter-spacing: .12em;
  text-transform: uppercase;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  border: 1px solid var(--line);
  margin: 1.35rem 0;
}

.metrics article {
  display: flex;
  align-items: center;
  gap: .95rem;
  padding: 1.2rem;
  border-right: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.metrics article:nth-child(2n) {
  border-right: 0;
}

.metrics article:nth-last-child(-n + 2) {
  border-bottom: 0;
}

.metrics .zyne-icon {
  width: 32px;
  height: 32px;
}

/* Sidebar Info Hardening: Align numbers cleanly on top, all-caps label below */
.metric-info {
  display: flex;
  flex-direction: column;
}

.metrics b {
  display: block;
  color: var(--text);
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.1;
  margin: 0;
}

.metrics small,
.overview span,
.stat small {
  display: block;
  color: var(--muted-dark);
  text-transform: uppercase;
  letter-spacing: .18em;
  font-size: .68rem;
  margin-top: .25rem;
}

.overview b {
  display: block;
  color: var(--text);
  font-size: 1.08rem;
  margin-top: .25rem;
}

.button {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: .75rem;
  width: 100%;
  min-height: 60px;
  border: 1px solid var(--gold);
  text-transform: uppercase;
  letter-spacing: .16em;
  font-size: .74rem;
  font-weight: 950;
}

.button.primary {
  background: linear-gradient(180deg, var(--gold2), var(--gold));
  color: #060504;
}

.button.primary:hover {
  background: linear-gradient(180deg, #ffe79b, #d4a63a);
}

.button.secondary {
  color: var(--gold2);
  margin-top: .85rem;
}

.button.secondary:hover {
  background: rgba(201,154,46,.09);
}

.tags {
  display: flex;
  gap: .5rem;
  flex-wrap: wrap;
  margin-top: 1.25rem;
  padding-top: 1.1rem;
  border-top: 1px solid rgba(201,154,46,.18);
}

.tags span {
  border: 1px solid var(--line);
  padding: .65rem .8rem;
  color: var(--gold2);
  text-transform: uppercase;
  letter-spacing: .11em;
  font-size: .7rem;
  font-weight: 850;
}

.agent-card {
  margin-top: 1.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(201,154,46,.28);
}

.agent-card h2 {
  margin: 0 0 1rem;
  font-size: .78rem;
  color: var(--gold2);
  text-transform: uppercase;
  letter-spacing: .18em;
  font-weight: 950;
}

.agent-profile {
  display: grid;
  grid-template-columns: 88px 1fr;
  gap: 1rem;
  align-items: center;
}

.agent-profile img {
  width: 88px;
  height: 88px;
  object-fit: cover;
  border: 1px solid rgba(201,154,46,.45);
  background: #090909;
}

.agent-profile h3 {
  margin: 0;
  font-size: 1rem;
  line-height: 1.25;
  color: var(--text);
}

.agent-badge {
  display: inline-block;
  margin-left: .45rem;
  padding: .12rem .42rem;
  border: 1px solid #3f66ff;
  background: #03117a;
  color: #fff;
  font-size: .58rem;
  font-style: italic;
  letter-spacing: .08em;
  vertical-align: middle;
}

.agent-profile p {
  margin: .22rem 0 0;
  font-size: 12.5px;
  line-height: 1.35;
  color: var(--muted);
}

.agent-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: .75rem;
  margin-top: 1rem;
}

.agent-actions a {
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--gold);
  color: var(--gold2);
  text-transform: uppercase;
  letter-spacing: .12em;
  font-size: .62rem;
  font-weight: 950;
}

.agent-actions a:hover {
  background: rgba(201,154,46,.09);
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 1px solid var(--line);
  margin: 1.35rem 0 0;
  background: rgba(255,255,255,.018);
}

.stat {
  padding: 1.45rem;
  text-align: center;
  border-right: 1px solid rgba(201,154,46,.2);
}

.stat:last-child {
  border-right: 0;
}

.stat .zyne-icon {
  width: 34px;
  height: 34px;
  margin-bottom: .7rem;
}

.stat b {
  display: block;
}

.section {
  border: 1px solid var(--line);
  background:
    linear-gradient(135deg, rgba(255,255,255,.035), rgba(255,255,255,.01));
  margin: 1.75rem 0 0;
  padding: 2.4rem 2.25rem;
}

.title {
  display: flex;
  align-items: center;
  margin-bottom: 2rem;
}

.title h2 {
  font-family: Georgia, "Times New Roman", serif;
  color: var(--gold2);
  font-size: 1.9rem;
  text-transform: uppercase;
  letter-spacing: .075em;
  margin: 0;
  display: flex;
  align-items: center;
  white-space: nowrap;
}

.title h2::after {
  content: " •";
  color: var(--gold);
  margin-left: 0.65rem;
  font-weight: 900;
}

.title-line {
  flex: 1;
  height: 1px;
  background: var(--line);
  margin-left: 1.5rem;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
}

.feature-item {
  text-align: center;
  padding: 1.25rem .75rem;
  border-right: 1px solid rgba(201,154,46,.2);
}

.feature-item:last-child {
  border-right: 0;
}

.feature-item .zyne-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 1.2rem;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--gold);
}

.feature-item h3 {
  color: var(--gold2);
  text-transform: uppercase;
  font-size: .88rem;
  line-height: 1.35;
  margin: 0 0 .55rem;
}

.feature-item p {
  font-size: 14.5px;
  line-height: 1.65;
}

.overview {
  display: grid;
  grid-template-columns: .82fr 1.18fr;
  gap: 4.5rem;
  align-items: start;
}

.overview p {
  max-width: 520px;
  font-size: 15.5px;
  line-height: 1.75;
}

/* Table Hardening: Wipe out harsh enclosed grid matrix; convert to borderless layout with horizontal row lines */
.overview-table {
  border: none;
  width: 100%;
}

.overview-table div {
  display: grid;
  grid-template-columns: 180px 1fr;
  padding: .85rem 0;
  border-bottom: 1px solid rgba(201, 154, 46, .16);
}

.overview-table div:last-child {
  border-bottom: 0;
}

.overview-table span {
  text-transform: uppercase;
  font-size: .68rem;
  letter-spacing: .12em;
  color: var(--gold2);
  font-weight: 700;
}

.overview-table b {
  font-size: .95rem;
  color: var(--text);
  font-weight: 400;
  margin-top: 0;
}

.highlight-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 56px;
  align-items: start;
}

.highlight-item {
  display: grid;
  grid-template-columns: 46px 1fr;
  gap: 18px;
  align-items: start;
  min-width: 0;
}

.highlight-item .zyne-icon {
  width: 42px;
  height: 42px;
  padding: 8px;
  border: 1px solid rgba(201,154,46,.32);
  background: rgba(201,154,46,.055);
  color: var(--gold);
}

.clean-icon .zyne-icon {
  width: 42px;
  height: 42px;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--gold);
}

.highlight-item h3 {
  margin: 0 0 8px;
  color: #f5f1e8;
  font-size: 15px;
  font-weight: 800;
}

.highlight-item p {
  margin: 0;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.65;
}

.home-features .highlight-grid {
  gap: 40px 56px;
}

/* CTA Structural Hardening: Converted layout grid to 2-columns (1fr 320px) to solve stretching and frame gold pillars */
.cta {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 3rem;
  align-items: center;
  overflow: hidden;
  border: 1px solid var(--line);
  padding: 2.5rem 3.5rem;
  margin: 2.5rem 0;
  min-height: 180px;
  background:
    radial-gradient(circle at right center, rgba(201,154,46,.18), transparent 30rem),
    linear-gradient(90deg, rgba(20,15,6,.85), rgba(10,10,8,.98) 60%, var(--bg));
}

.cta::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  width: 245px;
  height: 100%;
  background-image: url("/assets/brand/zyne-gold-pillars.png");
  background-repeat: no-repeat;
  background-position: right bottom;
  background-size: contain;
  opacity: .86;
  pointer-events: none;
}

.cta > * {
  position: relative;
  z-index: 2;
}

.cta h2 {
  font-family: Georgia, "Times New Roman", serif;
  color: var(--gold2);
  font-size: 2rem;
  line-height: 1.08;
  text-transform: uppercase;
  letter-spacing: .035em;
  margin: 0 0 .55rem;
}

.cta p {
  max-width: 640px;
  font-size: 14.5px;
  line-height: 1.55;
  margin: 0;
}

.cta .button {
  min-height: 50px;
  font-size: .68rem;
  letter-spacing: .15em;
}

.cta .button.secondary {
  margin-top: .75rem;
}

.footer {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 2rem;
  align-items: center;
  padding: 2.75rem 0 3.25rem;
  color: #837a6e;
}

.footer .brand img {
  width: 62px;
}

.footer .brand b {
  font-size: 1.8rem;
}

.footer-nav {
  display: flex;
  gap: 1.2rem;
}

.footer-nav a {
  font-size: .68rem;
  text-transform: uppercase;
  letter-spacing: .12em;
  color: var(--muted);
  font-weight: 850;
}

.socials {
  display: flex;
  gap: .7rem;
}

.socials span {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--gold);
  border-radius: 999px;
  color: var(--gold2);
}

.lightbox {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.92);
  z-index: 50;
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: .85rem;
  padding: 2rem;
}

.lightbox.open {
  display: flex;
}

.lightbox img {
  max-width: min(96vw, 1300px);
  max-height: 80vh;
  object-fit: contain;
  border: 1px solid var(--line);
}

.lightbox-caption {
  margin: 0;
  color: var(--gold2);
  font-size: .85rem;
  letter-spacing: .04em;
  text-align: center;
}

.overview-note {
  margin-top: 1.1rem;
  font-size: 13px;
  line-height: 1.55;
  color: var(--muted-dark);
}

.actions button.is-saved {
  color: var(--gold2);
  border-color: var(--gold);
}

@media print {
  .site-header, .site-footer, .topbar .actions, .lightbox, .cta .button, .agent-actions, .mobile-sticky-bar {
    display: none !important;
  }
  body {
    background: #fff !important;
    color: #111 !important;
  }
  p, span, small, b, h1, h2, h3 {
    color: #111 !important;
  }
  .page {
    width: 100%;
    max-width: none;
  }
  .section, .summary, .stats {
    border-color: #ccc !important;
    background: #fff !important;
    break-inside: avoid;
  }
}

.mobile-sticky-bar {
  display: none;
}

.lightbox button {
  position: absolute;
  background: rgba(5,5,5,.75);
  border: 1px solid var(--line);
  color: var(--gold2);
  padding: .8rem 1rem;
  text-transform: uppercase;
  letter-spacing: .12em;
  font-weight: 900;
}

.lightbox-close {
  top: 1.5rem;
  right: 1.5rem;
}

.lightbox-prev {
  left: 1.5rem;
}

.lightbox-next {
  right: 1.5rem;
}

@media (max-width: 1120px) {
  .main-nav,
  .header-cta {
    display: none;
  }

  .hero {
    grid-template-columns: 1fr;
  }

  .left {
    display: block;
  }

  .photo-grid {
    height: 560px;
    min-height: 0;
  }

  .summary {
    height: auto;
  }
}

@media (max-width: 900px) {
  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .feature-grid article {
    border-right: 0;
    border-bottom: 1px solid rgba(201,154,46,.18);
  }

  .highlight-grid,
  .home-features .highlight-grid,
  .overview,
  .footer {
    grid-template-columns: 1fr;
  }

  .cta {
    grid-template-columns: 1fr;
    padding: 1.5rem;
  }

  .cta::after {
    width: 155px;
    opacity: .28;
  }

  .footer-nav {
    flex-wrap: wrap;
  }
}

@media (max-width: 760px) {
  body header .mobile-menu-toggle {
    width: 44px;
    height: 44px;
    padding: 12px 8px;
    margin-right: -8px;
  }

  .site-header {
    height: 76px;
  }

  .brand img {
    width: 54px;
  }

  .brand b {
    font-size: 1.55rem;
  }

  .page {
    width: calc(100% - 1.25rem);
  }

  .topbar {
    align-items: stretch;
    flex-direction: column;
    padding: .95rem 0 .85rem;
    gap: .65rem;
  }

  .breadcrumbs {
    gap: .45rem;
    font-size: .78rem;
    line-height: 1.35;
  }

  .actions {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: .5rem;
    width: 100%;
  }

  .actions button {
    min-height: 40px;
    justify-content: center;
    padding: .45rem .6rem;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, .02);
    font-size: .78rem;
    touch-action: manipulation;
  }

  .hero {
    gap: 1rem;
  }

  .left {
    display: contents;
  }

  .media {
    order: 1;
  }

  .summary {
    order: 2;
    padding: 1.35rem 1.15rem;
  }

  .stats {
    order: 3;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin: 0;
  }

  .stat {
    padding: 1rem .7rem;
    border-right: 1px solid rgba(201,154,46,.2);
    border-bottom: 1px solid rgba(201,154,46,.2);
  }

  .stat:nth-child(2n) {
    border-right: 0;
  }

  .stat:nth-last-child(-n + 2) {
    border-bottom: 0;
  }

  .stat .zyne-icon {
    width: 26px;
    height: 26px;
    margin: 0 auto .45rem;
  }

  .stat b {
    font-size: .92rem;
    line-height: 1.25;
  }

  .photo-grid {
    height: auto;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: auto;
    gap: .4rem;
  }

  .hero-photo {
    grid-column: 1 / -1;
    grid-row: auto;
    height: 235px;
  }

  .status {
    left: .65rem;
    top: .65rem;
    padding: .45rem .65rem;
    font-size: .62rem;
  }

  .tile:not(.hero-photo) {
    height: 96px;
  }

  .photo-grid .tile:nth-child(3),
  .photo-grid .tile:nth-child(4),
  .photo-grid .tile:nth-child(5) {
    display: none;
  }

  .see-all span {
    padding: .45rem .62rem;
    font-size: .7rem;
    gap: .35rem;
  }

  .see-all .zyne-icon {
    width: 15px;
    height: 15px;
  }

  h1 {
    font-size: clamp(2rem, 8.2vw, 2.5rem);
    line-height: 1.02;
    margin: .45rem 0 .25rem;
  }

  .location {
    font-size: 1rem;
    margin: 0 0 .65rem;
  }

  .price {
    font-size: clamp(1.85rem, 7.6vw, 2.25rem);
    margin: 0 0 .75rem;
  }

  .metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin: 1rem 0;
  }

  .metrics article {
    padding: .85rem .7rem;
    gap: .65rem;
    border-right: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
  }

  .metrics article:nth-child(2n) {
    border-right: 0;
  }

  .metrics article:nth-last-child(-n + 2) {
    border-bottom: 0;
  }

  .metrics .zyne-icon {
    width: 24px;
    height: 24px;
  }

  .metrics b {
    font-size: 1rem;
  }

  .metrics small,
  .stat small {
    font-size: .62rem;
    letter-spacing: .12em;
  }

  .button {
    min-height: 50px;
    font-size: .72rem;
    touch-action: manipulation;
  }

  .listing-link {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 40px;
  }

  .tags {
    gap: .4rem;
    margin-top: 1rem;
    padding-top: .9rem;
  }

  .tags span {
    padding: .42rem .6rem;
    font-size: .64rem;
  }

  .agent-profile {
    grid-template-columns: 72px minmax(0, 1fr);
    gap: .85rem;
  }

  .agent-profile img {
    width: 72px;
    height: 72px;
  }

  .agent-profile a {
    display: inline-block;
    padding: 4px 0;
  }

  .agent-actions {
    gap: .55rem;
  }

  .agent-actions a {
    min-height: 44px;
    font-size: .64rem;
  }

  .section {
    margin-top: 1.15rem;
    padding: 1.35rem 1.1rem;
  }

  .title {
    flex-wrap: wrap;
    gap: .5rem;
    margin-bottom: 1.15rem;
  }

  .title h2 {
    font-size: 1.25rem;
    white-space: normal;
  }

  .title-line {
    display: none;
  }

  .feature-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .feature-item {
    padding: 1rem .55rem;
    border-right: 1px solid rgba(201,154,46,.18);
    border-bottom: 1px solid rgba(201,154,46,.18);
  }

  .feature-item:nth-child(2n) {
    border-right: 0;
  }

  .feature-item:nth-last-child(-n + 2) {
    border-bottom: 0;
  }

  .feature-item .zyne-icon {
    width: 36px;
    height: 36px;
    margin-bottom: .75rem;
  }

  .feature-item h3 {
    font-size: .8rem;
  }

  .feature-item p {
    font-size: 13.5px;
    line-height: 1.5;
  }

  .overview {
    gap: 1.5rem;
  }

  .overview-table div {
    grid-template-columns: minmax(98px, 38%) minmax(0, 1fr);
    gap: .65rem;
    align-items: baseline;
    padding: .7rem 0;
  }

  .overview-table b {
    font-size: .9rem;
    word-break: break-word;
  }

  .highlight-grid,
  .home-features .highlight-grid {
    gap: 1.15rem;
  }

  .highlight-item {
    grid-template-columns: 36px minmax(0, 1fr);
    gap: 12px;
  }

  .highlight-item .zyne-icon,
  .clean-icon .zyne-icon {
    width: 34px;
    height: 34px;
  }

  .highlight-item p {
    font-size: 14px;
    line-height: 1.55;
  }

  .cta {
    min-height: 0;
    margin: 1.25rem 0;
    padding: 1.35rem 1.15rem;
    gap: 1.15rem;
  }

  .cta::after {
    width: 120px;
    opacity: .18;
  }

  .cta h2 {
    font-size: 1.35rem;
  }

  .cta .button {
    min-height: 46px;
  }

  .footer {
    padding-bottom: calc(5.5rem + env(safe-area-inset-bottom));
  }

  .mobile-sticky-bar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 40;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    align-items: center;
    gap: .5rem;
    padding: .6rem .75rem calc(.6rem + env(safe-area-inset-bottom));
    background: rgba(7, 7, 6, .96);
    border-top: 1px solid var(--line);
    backdrop-filter: blur(14px);
    box-shadow: 0 -8px 24px rgba(0, 0, 0, .55);
  }

  body.mobile-menu-open .mobile-sticky-bar,
  body.lightbox-open .mobile-sticky-bar {
    display: none;
  }

  .mobile-sticky-price {
    min-width: 0;
  }

  .mobile-sticky-price b {
    display: block;
    color: var(--gold2);
    font-size: 1rem;
    line-height: 1.15;
    white-space: nowrap;
  }

  .mobile-sticky-price small {
    display: block;
    color: var(--muted);
    font-size: .68rem;
    letter-spacing: .04em;
    white-space: nowrap;
  }

  .mobile-sticky-btn {
    min-height: 44px;
    padding: 0 .85rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--gold);
    font-size: .68rem;
    font-weight: 900;
    letter-spacing: .1em;
    text-transform: uppercase;
    white-space: nowrap;
    touch-action: manipulation;
  }

  .mobile-sticky-btn.call {
    color: var(--gold2);
    background: rgba(201, 154, 46, .08);
  }

  .mobile-sticky-btn.tour {
    background: linear-gradient(180deg, var(--gold2), var(--gold));
    color: #060504;
  }

  .lightbox {
    padding: 4.25rem .75rem 5rem;
  }

  .lightbox img {
    max-width: 100%;
    max-height: 68dvh;
  }

  .lightbox button {
    min-height: 44px;
    min-width: 44px;
    padding: .65rem .95rem;
    font-size: .74rem;
  }

  .lightbox-close {
    top: .85rem;
    right: .85rem;
  }

  .lightbox-prev,
  .lightbox-next {
    bottom: calc(.85rem + env(safe-area-inset-bottom));
    top: auto;
  }

  .lightbox-prev {
    left: .85rem;
  }

  .lightbox-next {
    right: .85rem;
  }
}
`;

const topbar = `
  <div class="topbar">
    <div class="breadcrumbs">
      <a href="/" style="display:flex;align-items:center;">${arrowLeftIcon} Back to Listings</a>
      <span class="slash">/</span>
      <span>${property.city}, ${property.state}</span>
      <span class="slash">/</span>
      <b>${property.address}</b>
    </div>

    <div class="actions">
      <button type="button" id="action-save" aria-pressed="false">${Icons.heart} <span>Save</span></button>
      <button type="button" id="action-share">${Icons.share} <span>Share</span></button>
      <button type="button" id="action-print">${Icons.printer} <span>Print</span></button>
    </div>
  </div>
`;

// Dynamic Count Badge Modification: Stripped Mockup value fallback; badge now reflects exact image array metrics
const gallery = `
  <section class="media">
    <div class="photo-grid">
      ${tile(visible[0], "hero-photo")}
      ${tile(visible[1])}
      ${tile(visible[2])}
      ${tile(visible[3])}
      ${tile(visible[4])}

      <button class="tile see-all" type="button" data-photo="${visible[5]?.index ?? 0}">
        ${
          visible[5]
            ? `<img src="${visible[5].thumbnailSrc}" srcset="${visible[5].mobileThumbnailSrc} 768w, ${visible[5].thumbnailSrc} 1024w" sizes="(max-width: 768px) 100vw, 50vw" alt="${visible[5].label} at ${property.address}">`
            : ""
        }
        <span>${Icons.images} See all ${photos.length} photos</span>
      </button>
    </div>
  </section>
`;

const summary = `
  <aside class="summary">
    <p class="eyebrow">${property.status}</p>

    <h1>7101<br>Wendemere St</h1>

    <p class="location">${property.city}, ${property.state} ${property.zip}</p>

    <b class="price">${priceLabel}</b>
    ${promo ? `<p class="promo">${promo}</p>` : ""}

    <p>${property.description}</p>

    <div class="metrics">
      ${metric(Icons.bed, "Bedrooms", property.beds)}
      ${metric(Icons.bath, "Baths", property.baths)}
      ${metric(floorplanIcon, "Interior", property.interior)}
      ${metric(lotIcon, "Lot size", property.lot)}
    </div>

    <a class="button primary" href="${listingUrl}" target="_blank" rel="noopener noreferrer">
      Schedule a Viewing ${doubleChevronIcon}
    </a>

    <a class="button secondary" href="${listingUrl}" target="_blank" rel="noopener noreferrer">
      Request to Apply
    </a>

    <a class="listing-link" href="${listingUrl}" target="_blank" rel="noopener noreferrer">
      View full listing on HAR
    </a>

    <div class="tags">
      ${tag("Large lot")}
      ${tag("No HOA")}
      ${tag("Covered porch")}
      ${tag("Near schools")}
      ${tag("Available now")}
    </div>

    <div class="agent-card">
      <h2>Listing Agent</h2>

      <div class="agent-profile">
        <img src="${agent.photo}" alt="${agent.name}, listing agent">

        <div>
          <h3>
            ${agent.name}
            <span class="agent-badge">${agent.badge}</span>
          </h3>
          <p>${agent.brokerage}</p>
          <p>${agent.market}</p>
          ${agent.phone ? `<p><a href="${agent.phoneHref || `tel:${agent.phone.replace(/[^\d+]/g, "")}`}" style="color:var(--gold2);font-weight:700;">${agent.phone}</a></p>` : ""}
        </div>
      </div>

      <div class="agent-actions">
        <a href="${agent.profileUrl}" target="_blank" rel="noopener noreferrer">
          View Profile
        </a>

        <a href="${agent.profileUrl}" target="_blank" rel="noopener noreferrer">
          Contact Agent
        </a>
      </div>
    </div>
  </aside>
`;

const stats = `
  <section class="stats">
    ${stat(Icons.home, "Single-Family", "Property Type")}
    ${stat(yardSignIcon, "Available now", "Availability")}
    ${stat(Icons.fan, property.cooling || "Central A/C & fans", "Cooling")}
    ${stat(Icons.flame, property.heating || "Central natural gas", "Heating")}
  </section>
`;

const special = `
  <section class="section">
    <div class="title">
      <h2>What's Special</h2>
      <div class="title-line"></div>
    </div>

    <div class="feature-grid">
      ${feature(lotIcon, "Texas-size lot", "Spacious lot with plenty of outdoor potential.")}
      ${feature(porchIcon, "Covered porch", "Relax on the covered front porch with classic charm.")}
      ${feature(Icons.shieldCheck, "No HOA", "No HOA fees or restrictions for greater flexibility.")}
      ${feature(Icons.graduationCap, "Near schools", "Conveniently located near local schools and amenities.")}
      ${feature(doubleKeysIcon, "Walk-in closets", "Generous closet space in the bedrooms.")}
      ${feature(ovenIcon, "Open layout", "Open kitchen and dining flow for easy living and entertaining.")}
    </div>
  </section>
`;

const overview = `
  <section class="section">
    <div class="title">
      <h2>Property Overview</h2>
      <div class="title-line"></div>
    </div>

    <div class="overview">
      <div>
        <p>${property.description}</p>
        <p class="overview-note">
          Disclosure: Select interior photos are virtually staged to show furniture layout; the home leases unfurnished. Tours, applications, and current lease terms are handled through the listing agent on HAR (MLS #${property.mlsNumber || "13949166"}).
        </p>
      </div>

      <div class="overview-table">
        ${row("Address", `${property.address}, ${property.city}, ${property.state} ${property.zip}`)}
        ${row("MLS #", property.mlsNumber || "13949166")}
        ${row("Property type", "Single-Family Home")}
        ${row("Year built", property.yearBuilt || "1947")}
        ${row("Status", "Available Now")}
        ${row("Monthly rent", priceLabel)}
        ${row("Lease term", property.leaseTerm || "12–18 months")}
        ${row("Application fee", property.applicationFee || "$50 per adult (18+)")}
        ${row("Pets", property.pets || "Case by case")}
        ${row("Parking", property.parking || "Off-street driveway")}
        ${row("Beds", property.beds)}
        ${row("Baths", property.baths)}
        ${row("Interior", property.interior)}
        ${row("Lot size", property.lot)}
      </div>
    </div>
  </section>
`;

const homeFeatures = `
  <section class="section home-features">
    <div class="title">
      <h2>Home Features</h2>
      <div class="title-line"></div>
    </div>

    <div class="highlight-grid">
      ${cleanItem(Icons.fan, "Central A/C & ceiling fans", "Central electric air conditioning (>13 SEER) with programmable thermostat and ceiling fans")}
      ${cleanItem(Icons.flame, "Central natural gas heat", "Reliable central gas heating for winter comfort")}
      ${cleanItem(flooringIcon, "Hardwood, vinyl & carpet", "Mixed flooring across living room, kitchen, and bedrooms")}
      ${cleanItem(fridgeIcon, "Open kitchen & dining", "Functional open layout with cabinet storage")}
      ${cleanItem(doubleDoorsIcon, "Walk-in closets", "Spacious closet storage in bedrooms")}
      ${cleanItem(Icons.washingMachine, "Washer / dryer hookups", "Dedicated in-home utility room with laundry connections")}
    </div>
  </section>
`;

const neighborhood = `
  <section class="section neighborhood">
    <div class="title">
      <h2>Neighborhood Highlights</h2>
      <div class="title-line"></div>
    </div>

    <div class="highlight-grid">
      ${cleanItem(cloverleafIcon, "Easy Access", "Quick access to major highways and commuting routes")}
      ${cleanItem(radarIcon, "Local Amenities", "Close to shopping, dining, and everyday conveniences")}
      ${cleanItem(schoolIcon, "Community", "Established neighborhood with local schools nearby")}
    </div>
  </section>
`;

const cta = `
  <section class="cta">
    <div>
      <h2>Ready to call this home?</h2>
      <p>
        Schedule a private viewing or request to apply today.
        Tours and applications are handled by the listing agent on HAR.
      </p>
    </div>

    <div>
      <a id="schedule" class="button primary" href="${listingUrl}" target="_blank" rel="noopener noreferrer">
        Schedule a Viewing ${Icons.arrowRight}
      </a>

      <a id="apply" class="button secondary" href="${listingUrl}" target="_blank" rel="noopener noreferrer">
        Request to Apply
      </a>
    </div>
  </section>
`;

const mobileStickyBar = `
  <div class="mobile-sticky-bar" aria-label="Quick leasing actions">
    <div class="mobile-sticky-price">
      <b>$${priceAmount.toLocaleString("en-US")}/mo</b>
      <small>${property.beds} bd · ${property.baths} ba</small>
    </div>
    ${agent.phone ? `<a class="mobile-sticky-btn call" href="${agent.phoneHref || `tel:${agent.phone.replace(/[^\d+]/g, "")}`}">Call Agent</a>` : ""}
    <a class="mobile-sticky-btn tour" href="${listingUrl}" target="_blank" rel="noopener noreferrer">Schedule Tour</a>
  </div>
`;

const lightbox = `
  <div class="lightbox" id="lightbox" aria-hidden="true">
    <button class="lightbox-close" type="button">Close</button>
    <button class="lightbox-prev" type="button">Prev</button>
    <img alt="">
    <p class="lightbox-caption" id="lightbox-caption"></p>
    <button class="lightbox-next" type="button">Next</button>
  </div>
`;

const clientScript = `
<script>
  const photos = ${JSON.stringify(photos)};
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeButton = lightbox?.querySelector(".lightbox-close");
  const prevButton = lightbox?.querySelector(".lightbox-prev");
  const nextButton = lightbox?.querySelector(".lightbox-next");
  const saveButton = document.getElementById("action-save");
  const shareButton = document.getElementById("action-share");
  const printButton = document.getElementById("action-print");

  const saveKey = "zyne:saved:${prop.id}";
  const updateSaveUI = (saved) => {
    if (!saveButton) return;
    saveButton.classList.toggle("is-saved", saved);
    saveButton.setAttribute("aria-pressed", String(saved));
    const label = saveButton.querySelector("span");
    if (label) label.textContent = saved ? "Saved" : "Save";
  };

  try {
    updateSaveUI(window.localStorage.getItem(saveKey) === "1");
  } catch {}

  saveButton?.addEventListener("click", () => {
    const next = saveButton.getAttribute("aria-pressed") !== "true";
    try {
      window.localStorage.setItem(saveKey, next ? "1" : "0");
    } catch {}
    updateSaveUI(next);
  });

  shareButton?.addEventListener("click", async () => {
    const label = shareButton.querySelector("span");
    const shareData = {
      title: "${property.address}, ${property.city}, ${property.state} ${property.zip}",
      text: "3-bed house for rent at ${property.address} (${priceLabel})",
      url: window.location.href
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        if (label) {
          label.textContent = "Copied!";
          setTimeout(() => { label.textContent = "Share"; }, 2000);
        }
      }
    } catch {}
  });

  printButton?.addEventListener("click", () => window.print());

  let currentPhoto = 0;

  function openLightbox(index) {
    if (!photos.length || !lightbox || !lightboxImage) return;

    currentPhoto = Number(index) || 0;

    const photo = photos.find((item) => item.index === currentPhoto) || photos[0];
    const pos = photos.findIndex((item) => item.index === photo.index);

    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.label + " at ${property.address}";
    if (lightboxCaption) {
      lightboxCaption.textContent = (pos + 1) + " / " + photos.length + " · " + photo.label;
    }
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImage) return;

    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    lightboxImage.removeAttribute("src");
  }

  function movePhoto(direction) {
    if (!photos.length) return;

    const position = photos.findIndex((item) => item.index === currentPhoto);
    const nextPosition = (position + direction + photos.length) % photos.length;
    openLightbox(photos[nextPosition].index);
  }

  document.querySelectorAll("[data-photo]").forEach((button) => {
    button.addEventListener("click", () => openLightbox(button.dataset.photo));
  });

  closeButton?.addEventListener("click", closeLightbox);
  prevButton?.addEventListener("click", () => movePhoto(-1));
  nextButton?.addEventListener("click", () => movePhoto(1));

  let touchStartX = 0;
  let touchStartY = 0;
  lightbox?.addEventListener("touchstart", (event) => {
    const t = event.changedTouches?.[0];
    if (!t) return;
    touchStartX = t.clientX;
    touchStartY = t.clientY;
  }, { passive: true });
  lightbox?.addEventListener("touchend", (event) => {
    const t = event.changedTouches?.[0];
    if (!t) return;
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      movePhoto(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox?.classList.contains("open")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") movePhoto(-1);
    if (event.key === "ArrowRight") movePhoto(1);
  });
</script>
`;

return `<!doctype html>
<html lang="en">
<head>
  <link rel="stylesheet" href="/assets/fonts/fonts.css">
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#050505">

  <title>7101 Wendemere St Houston TX 77088 Rental | ZYNE Property Detail</title>
  <meta name="description" content="3-bedroom, 1-bath Houston rental bungalow on a 7,250 sqft lot with no HOA, central A/C, gas heat, covered porch, and washer/dryer hookups.">
  <meta name="robots" content="index,follow,max-image-preview:large">

  <link rel="canonical" href="${canonical}">
  ${renderGlobalFavicons()}

  <meta property="og:title" content="7101 Wendemere St Houston TX 77088 Rental | ZYNE Property Detail">
  <meta property="og:description" content="3-bedroom, 1-bath Houston rental bungalow on a 7,250 sqft lot with no HOA, central A/C, gas heat, covered porch, and washer/dryer hookups.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical}">
  <meta property="og:site_name" content="ZYNE">
  <meta property="og:image" content="${primaryImage}">

  <meta name="twitter:card" content="summary_large_image">

  <script type="application/ld+json">${JSON.stringify(schema)}</script>

  <style>${globalHeaderFooterStyles}${css}</style>
</head>

<body>
  ${renderGlobalHeader()}

  <main class="page">
    ${topbar}

    <div class="hero">
      <div class="left">
        ${gallery}
        ${stats}
      </div>

      ${summary}
    </div>

    ${special}
    ${overview}
    ${homeFeatures}
    ${neighborhood}
    ${cta}
  </main>

  ${renderGlobalFooter()}
  ${mobileStickyBar}
  ${lightbox}
  ${clientScript}
  ${renderGlobalHeaderFooterScript()}
</body>
</html>`;
}

