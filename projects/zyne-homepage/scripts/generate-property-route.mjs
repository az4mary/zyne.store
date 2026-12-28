import { copyFile, mkdir, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { properties, navItems } from "../src/data/properties.mjs";
import { buildRentalPage } from "./templates/template-rental.mjs";
import { buildInvestmentPage } from "./templates/template-investment.mjs";

const excludedGalleryFiles = new Set([
  // Cropped maintenance reference image used only on /repair-schedule/
  "front-yard-mailbox-carport.png"
]);

const photoLabelsByFile = {
  "front.webp": "Front exterior with covered porch",
  "living-room.webp": "Living room (virtually staged)",
  "kitchen.webp": "Kitchen (AI-staged concept — see HAR for actual cabinetry)",
  "bedroom-3.webp": "Bedroom 3 / flex room (virtually staged)",
  "back-yard.webp": "Backyard on 7,250 sqft lot",
  "front-yard.webp": "Front exterior and wide lot",
  "bedroom-2.webp": "Bedroom 2 (virtually staged)",
  "bedroom-1.webp": "Bedroom 1 (virtually staged)",
  "bathroom.webp": "Full bathroom"
};

const preferredGalleryOrder = [
  "front.webp",
  "living-room.webp",
  "kitchen.webp",
  "bedroom-3.webp",
  "back-yard.webp",
  "front-yard.webp",
  "bedroom-2.webp",
  "bedroom-1.webp",
  "bathroom.webp"
];

const sorter = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

const sortGalleryFiles = (files) => {
  const rank = (name) => {
    const idx = preferredGalleryOrder.indexOf(name.toLowerCase());
    return idx === -1 ? Number.MAX_SAFE_INTEGER : idx;
  };
  return [...files].sort((a, b) => {
    const diff = rank(a) - rank(b);
    return diff !== 0 ? diff : sorter.compare(a, b);
  });
};

for (const prop of properties) {
  const route = `homedetail/${prop.id}`;
  const outputDir = join("dist", route);
  const sourceImageDir = join("public", prop.media.gallery.slice(1));
  const imageBase = prop.media.gallery;
  const thumbnailBase = prop.media.thumbnails;
  const mobileThumbnailBase = prop.media.mobileThumbnails;

  let imageFiles = [];
  try {
    const rawFiles = (await readdir(sourceImageDir, { withFileTypes: true }))
      .filter((entry) => entry.isFile() && /\.(?:jpe?g|png|webp|avif)$/i.test(entry.name))
      .map((entry) => entry.name)
      .filter((name) => !excludedGalleryFiles.has(name.toLowerCase()));
    imageFiles = sortGalleryFiles(rawFiles);
  } catch (error) {
    console.warn(`Images not loaded for ${prop.id}: ${error.message}`);
  }

  const photos = imageFiles.map((file, index) => ({
    index,
    file,
    label: photoLabelsByFile[file.toLowerCase()] || `Photo ${index + 1}`,
    src: `${imageBase}/${encodeURIComponent(file)}`,
    thumbnailSrc: `${thumbnailBase}/${encodeURIComponent(file)}`,
    mobileThumbnailSrc: `${mobileThumbnailBase}/${encodeURIComponent(file)}`
  }));

  const visible = photos.slice(0, 6);

  const primaryImage = visible[0]
    ? `https://zyne.store${visible[0].src}`
    : "https://zyne.store/assets/brand/zyne-logo-optimized.webp";

  let html = "";

  // Template Routing Logic
  if (prop.template === "rental") {
    html = buildRentalPage(prop, photos, visible, primaryImage, navItems);
  } else if (prop.template === "investment") {
    html = buildInvestmentPage(prop, photos, visible, primaryImage, navItems);
  }

  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, "index.html"), html);

  console.log(`Generated ${route}/index.html using '${prop.template}' template with ${photos.length} image(s)`);
}

// Publish unlisted (noindex) lease-up command center & AI-agent outreach feeds
// from the canonical repo source so zyne.store serves them live without adding to sitemap.xml.
const leaseUpSourceDir = join("..", "..", "homedetail", "7101-wendemere-st-houston-tx-77088", "lease-up");
const leaseUpOutputDir = join("dist", "homedetail", "7101-wendemere-st-houston-tx-77088", "lease-up");
const leaseUpPublishFiles = [
  "command-center.html",
  "agent-outreach-list.json",
  "agent-outreach-list.csv",
  "activity-state.json",
  "flyer-printable.html",
  "yard-sign-printable.html",
  "har-qr.svg"
];

await mkdir(leaseUpOutputDir, { recursive: true });
for (const fileName of leaseUpPublishFiles) {
  await copyFile(join(leaseUpSourceDir, fileName), join(leaseUpOutputDir, fileName));
}
console.log(`Published ${leaseUpPublishFiles.length} lease-up ops files to homedetail/7101-wendemere-st-houston-tx-77088/lease-up/`);
