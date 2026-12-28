import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import {
  catalogProducts,
  categories,
  deliveryFamilies,
  intelligenceProductIds
} from "../src/data/products.js";
import { properties } from "../src/data/properties.mjs";

const errors = [];
const forbiddenPhrases = [
  "Schedule a Free Call",
  "Book a Free Consultation",
  "Get a Free Strategy Session",
  "Talk to Sales",
  "Contact Us for Pricing",
  "Request a Free Audit"
];

const assertFile = async (route) => {
  const path = join("dist", route, "index.html");
  try {
    await access(path);
    return await readFile(path, "utf8");
  } catch {
    errors.push(`Missing generated route: /${route}/`);
    return "";
  }
};

const assertIncludes = (html, route, snippets) => {
  for (const snippet of snippets) {
    if (!html.includes(snippet)) errors.push(`/${route}/ missing required content: ${snippet}`);
  }
};

const assertOneH1 = (html, route) => {
  const matches = html.match(/<h1[\s>]/g) || [];
  if (matches.length !== 1) errors.push(`/${route}/ expected exactly one H1, found ${matches.length}`);
};

const assertNoForbiddenPhrases = (html, route) => {
  for (const phrase of forbiddenPhrases) {
    if (html.includes(phrase)) errors.push(`/${route}/ contains prohibited CTA language: ${phrase}`);
  }
};

const sarCurrencyMarker = `currency-symbol">${String.fromCodePoint(0x20C1)}</span>282.50`;

const assertSchema = (html, route, snippets = []) => {
  assertIncludes(html, route, ["application/ld+json", ...snippets]);
};

const allRouteHtml = [];

for (const category of categories) {
  const html = await assertFile(category.slug);
  allRouteHtml.push([category.slug, html]);
  assertOneH1(html, category.slug);
  assertSchema(html, category.slug, ["CollectionPage", "ItemList"]);
  assertIncludes(html, category.slug, [
    category.title,
    category.description,
    "Buyer problem:",
    category.problemStatement,
    "Compare Products",
    "Recommended starting point:",
    "Product comparison",
    "Product ladder",
    "How to choose",
    "Available services",
    "Category FAQ",
    "Related growth paths",
    "Secure checkout is completed through Stan Store",
    "Are these free consultations?",
    "Where does checkout happen?",
    "Can I compare services before buying?",
    "What happens after purchase?"
  ]);

  for (const productId of category.productIds) {
    const product = catalogProducts.find((item) => item.id === productId);
    if (product && !html.includes(product.name)) errors.push(`/${category.slug}/ missing category product: ${product.name}`);
    if (product && !html.includes(product.internalUrl)) errors.push(`/${category.slug}/ missing internal product link: ${product.internalUrl}`);
  }

  if (category.id === "use-ai") {
    assertIncludes(html, category.slug, ["View Realtor GPT Products", "/use-ai/realtor-gpt/"]);
  }
}

const services = await assertFile("services");
allRouteHtml.push(["services", services]);
assertOneH1(services, "services");
assertSchema(services, "services", ["CollectionPage", "ItemList"]);
assertIncludes(services, "services", ["ZYNE Paid Services", "Product comparison", "Every product links to a ZYNE detail page", "Secure checkout is completed through Stan Store"]);

const intelligence = await assertFile("intelligence");
allRouteHtml.push(["intelligence", intelligence]);
assertOneH1(intelligence, "intelligence");
assertSchema(intelligence, "intelligence", ["CollectionPage", "ItemList"]);
assertIncludes(intelligence, "intelligence", ["ZYNE Intelligence", "Before execution comes intelligence.", "Product comparison", "Recommended Intelligence Sequence", "Collection questions", "Secure checkout is completed through Stan Store"]);
for (const productId of intelligenceProductIds) {
  const product = catalogProducts.find((item) => item.id === productId);
  if (product && !intelligence.includes(product.name)) errors.push(`/intelligence/ missing product: ${product.name}`);
}

const delivery = await assertFile("delivery");
allRouteHtml.push(["delivery", delivery]);
assertOneH1(delivery, "delivery");
assertSchema(delivery, "delivery", ["CollectionPage", "ItemList"]);
assertIncludes(delivery, "delivery", ["ZYNE Delivery", "From strategy to execution.", "Product comparison", "Service families", "Delivery Service Families", "Collection questions", "Secure checkout is completed through Stan Store"]);
for (const family of deliveryFamilies) {
  if (!delivery.includes(family.name)) errors.push(`/delivery/ missing delivery family: ${family.name}`);
}

const realtorGpt = await assertFile(join("use-ai", "realtor-gpt"));
allRouteHtml.push([join("use-ai", "realtor-gpt"), realtorGpt]);
assertOneH1(realtorGpt, join("use-ai", "realtor-gpt"));
assertSchema(realtorGpt, join("use-ai", "realtor-gpt"), ["CollectionPage", "ItemList"]);
assertIncludes(realtorGpt, "use-ai/realtor-gpt", ["Realtor GPT Products", "real estate agents and teams", "Product comparison", "Secure checkout is completed through Stan Store"]);

const repairSchedule = await assertFile("repair-schedule");
allRouteHtml.push(["repair-schedule", repairSchedule]);
assertOneH1(repairSchedule, "repair-schedule");
assertSchema(repairSchedule, "repair-schedule", ["WebPage", "Repair Schedule"]);
assertIncludes(repairSchedule, "repair-schedule", [
  "Repair Schedule",
  "Posted 09/11/2026",
  "Tentative repair schedule",
  "Phase 1",
  "Safety &amp; Baseline",
  "Replace and test all security devices/detectors",
  "November 2026 - May 2027",
  "Interior Cosmetics &amp; Comfort",
  "Broken fence repaired (cosmetic)",
  "July - August 2029",
  "Planning assumptions",
  "/assets/catalog/properties/7101-wendemere-st/gallery/front.webp",
  "/assets/catalog/properties/7101-wendemere-st/thumbnails-mobile/front.webp",
  "/assets/catalog/properties/7101-wendemere-st/gallery/living-room.webp",
  "/assets/catalog/properties/7101-wendemere-st/gallery/front-yard.webp",
  "/assets/catalog/properties/7101-wendemere-st/gallery/front-yard-mailbox-carport.png"
]);

const customDelivery = await assertFile(join("delivery", "custom"));
allRouteHtml.push([join("delivery", "custom"), customDelivery]);
assertOneH1(customDelivery, join("delivery", "custom"));
assertSchema(customDelivery, join("delivery", "custom"), ["WebPage", "Custom Delivery"]);
assertIncludes(customDelivery, "delivery/custom", [
  "Custom Delivery",
  "View bill",
  "Invoice preview",
  "Delivery Fee",
  "View breakdown",
  "Pay now",
  "Task",
  "Duration",
  "Rate",
  "Cost",
  "SAR 282.50",
  "Approx. USD",
  "$75.33",
  "Continue to Stan",
  "Stan checkout",
  "This is a read-only bill preview."
]);

const propertyRoute = join("homedetail", "7101-wendemere-st-houston-tx-77088");
const propertyDetail = await assertFile(propertyRoute);
allRouteHtml.push([propertyRoute, propertyDetail]);

assertOneH1(propertyDetail, propertyRoute);
assertSchema(propertyDetail, propertyRoute, ["SingleFamilyResidence", "Offer"]);

const rentalProperty = properties.find((prop) => prop.id === "7101-wendemere-st-houston-tx-77088");
const rentalPriceAmount = Number(rentalProperty?.details?.priceAmount);
if (!Number.isFinite(rentalPriceAmount) || rentalPriceAmount <= 0) {
  errors.push(`/${propertyRoute}/ has no valid details.priceAmount in properties.mjs`);
}
const rentalPriceLabel = `$${rentalPriceAmount.toLocaleString("en-US")}/month`;

const propertyMain = propertyDetail.match(/<main[\s\S]*?<\/main>/i)?.[0] || "";
if (!propertyMain) {
  errors.push(`/${propertyRoute}/ is missing a <main> container`);
}
if (propertyMain.includes("/services/executive-briefing/")) {
  errors.push(`/${propertyRoute}/ leasing CTAs must not point to /services/executive-briefing/`);
}
if (propertyDetail.includes("front-yard-mailbox-carport.png")) {
  errors.push(`/${propertyRoute}/ must not show the maintenance-only mailbox crop in the rental gallery`);
}
if (propertyDetail.includes("Electric ceiling fan")) {
  errors.push(`/${propertyRoute}/ must show Central A/C instead of Electric ceiling fan`);
}
if (!propertyDetail.includes(`"price":${rentalPriceAmount}`)) {
  errors.push(`/${propertyRoute}/ JSON-LD Offer price does not match priceAmount ${rentalPriceAmount}`);
}
if (!propertyDetail.includes('property="og:image" content="https://zyne.store/assets/catalog/properties/7101-wendemere-st/gallery/front.webp"')) {
  errors.push(`/${propertyRoute}/ og:image must use front.webp as the hero exterior photo`);
}
if (rentalProperty?.details?.promo && !propertyDetail.includes(rentalProperty.details.promo)) {
  errors.push(`/${propertyRoute}/ is missing the configured promo banner`);
}

if (propertyDetail.includes("Carissa Weber") || propertyDetail.includes("agent_WEBERC")) {
  errors.push(`/${propertyRoute}/ must list active agent Shantel Landry instead of Carissa Weber`);
}

assertIncludes(propertyDetail, propertyRoute, [
  "7101 Wendemere St",
  "Houston, TX 77088",
  rentalPriceLabel,
  rentalProperty?.listingUrl || "https://www.har.com/homedetail/7101-wendemere-st-houston-tx-77088/11143299",
  "View full listing on HAR",
  "For Rent · Active",
  "Schedule a Viewing",
  "Request to Apply",
  "Listing Agent",
  "Shantel Landry",
  "PLATINUM",
  "Better Homes and Gardens Real Estate",
  "Gary Greene - The Woodlands",
  "(832) 309-5129",
  "https://www.har.com/shantel-landry/agent_SCLandry",
  "/assets/catalog/agents/shantel-landry.svg",
  "/assets/brand/zyne-gold-pillars.png",
  "See all 9 photos",
  "Central A/C",
  "virtually staged",
  "13949166",
  "max-width: 1440px",
  "grid-template-columns: minmax(0, 1.48fr) minmax(460px, .98fr)",
  "width: 88px",
  "Wendemere St"
]);

const buyRoute = join(propertyRoute, "buy");
const buyDetail = await assertFile(buyRoute);
allRouteHtml.push([buyRoute, buyDetail]);

assertSchema(buyDetail, buyRoute, ["SingleFamilyResidence", "Offer"]);
if (buyDetail.includes("Carissa Weber") || buyDetail.includes("agent_WEBERC")) {
  errors.push(`/${buyRoute}/ must list active agent Shantel Landry instead of Carissa Weber`);
}
assertIncludes(buyDetail, buyRoute, [
  "<body class=\"buy-route\">",
  "id=\"main-content\"",
  "class=\"buy-page-stack desktop-buy-pages\"",
  "class=\"buy-page-stack mobile-buy-pages\"",
  "data-mobile-menu-open",
  "id=\"mobile-menu\"",
  "<footer class=\"footer\">",
  "REQUEST INVESTMENT PACKET",
  "CONTACT LISTING AGENT",
  "Shantel Landry",
  "https://www.har.com/shantel-landry/agent_SCLandry",
  "mailto:lisibeth@zyne.store",
  "tel:+18323095129",
  "1 of 9",
  "/assets/catalog/agents/shantel-landry.svg"
]);

const leaseUpDir = join("dist", propertyRoute, "lease-up");
try {
  const ccHtml = await readFile(join(leaseUpDir, "command-center.html"), "utf8");
  assertIncludes(ccHtml, `${propertyRoute}/lease-up/command-center.html`, [
    'content="noindex, nofollow"',
    "Shantel Landry",
    "agent-outreach-list.json",
    "Copy Filtered Emails",
    "Live Activity &amp; Follow-Ups",
    "Import AI Update JSON",
    "Email Failed / Bounced"
  ]);
  const agentJsonRaw = await readFile(join(leaseUpDir, "agent-outreach-list.json"), "utf8");
  const agentJson = JSON.parse(agentJsonRaw);
  const emailReadyCount = (agentJson.agents || []).filter((a) => a.email && !a.do_not_email).length;
  if ((agentJson.agents || []).length !== 38) {
    errors.push(`/${propertyRoute}/lease-up/agent-outreach-list.json expected 38 agents, found ${(agentJson.agents || []).length}`);
  }
  if (emailReadyCount < 36) {
    errors.push(`/${propertyRoute}/lease-up/agent-outreach-list.json expected >=36 verified emails, found ${emailReadyCount}`);
  }
  if (agentJsonRaw.includes("$1,195") || agentJsonRaw.includes("$1,150")) {
    errors.push(`/${propertyRoute}/lease-up/agent-outreach-list.json must not expose future step-down rent tiers`);
  }
  const activityStateRaw = await readFile(join(leaseUpDir, "activity-state.json"), "utf8");
  const activityState = JSON.parse(activityStateRaw);
  if (activityState.schema_version !== 1 || !activityState.agents || !Array.isArray(activityState.activities)) {
    errors.push(`/${propertyRoute}/lease-up/activity-state.json has invalid schema`);
  }
  await access(join(leaseUpDir, "agent-outreach-list.csv"));
  await access(join(leaseUpDir, "flyer-printable.html"));
  await access(join(leaseUpDir, "yard-sign-printable.html"));
  await access(join(leaseUpDir, "har-qr.svg"));
  const sitemapXml = await readFile(join("dist", "sitemap.xml"), "utf8").catch(() => "");
  if (sitemapXml.includes("lease-up")) {
    errors.push("sitemap.xml must not index unlisted lease-up ops files");
  }
} catch (error) {
  errors.push(`Lease-up ops bundle validation failed: ${error.message}`);
}

for (const product of catalogProducts) {
  const route = join("services", product.slug);
  const html = await assertFile(route);
  allRouteHtml.push([route, html]);
  assertOneH1(html, route);
  assertSchema(html, route, ["Offer", String(product.priceValue), product.currency || "USD"]);
  assertIncludes(html, route, [
    product.name,
    product.price,
    product.timeline,
    "Product positioning:",
    "Who it is for:",
    product.bestFor,
    "Buyer problem:",
    "Purchase this service",
    "What is included",
    "Deliverables",
    "What you receive",
    "Decision outcomes",
    "Timeline and revisions",
    "Buyer responsibilities",
    "What you need to provide",
    "Scope exclusions",
    "What is not included",
    "Refund and scope handling",
    "/refund-policy/",
    "Related products",
    "Product FAQ",
    "Common purchase questions",
    "Where does checkout happen?",
    "What happens after purchase?",
    "Are results guaranteed?",
    "What does the buyer need to provide?",
    "How do revisions work?",
    "Final checkout note",
    "Secure checkout is completed through Stan Store",
    "data-event=\"product_page_view\"",
    "data-event=\"refund_policy_click\""
  ]);

  if (product.checkoutStatus === "live" && product.stanCheckoutUrl) {
    assertIncludes(html, route, [
      "Checkout on Stan Store",
      "Purchase This Service",
      product.stanCheckoutUrl,
      "data-event=\"product_buy_now_click\"",
      "data-event=\"stan_store_redirect_click\"",
      "data-destination-type=\"stan_checkout\""
    ]);
  } else if (html.includes("Checkout on Stan Store") || html.includes("stan_store_redirect_click")) {
    errors.push(`/${route}/ renders external checkout controls while checkout is not live`);
  }
}

for (const route of ["privacy", "terms", "refund-policy"]) {
  const html = await assertFile(route);
  allRouteHtml.push([route, html]);
  assertOneH1(html, route);
  assertSchema(html, route, ["WebPage"]);
  assertIncludes(html, route, ["Legal and checkout clarity", "Secure checkout is completed through Stan Store"]);
}

for (const [route, html] of allRouteHtml) {
  assertNoForbiddenPhrases(html, route);
}

if (errors.length) {
  console.error("Generated route validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Generated route validation passed: ${catalogProducts.length} products, ${categories.length} growth paths, collection pages, subroutes, and policy routes.`);
