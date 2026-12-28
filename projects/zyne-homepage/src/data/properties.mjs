const wendemereMedia = Object.freeze({
  gallery: "/assets/catalog/properties/7101-wendemere-st/gallery",
  thumbnails: "/assets/catalog/properties/7101-wendemere-st/thumbnails",
  mobileThumbnails: "/assets/catalog/properties/7101-wendemere-st/thumbnails-mobile"
});

export const properties = [
  {
    id: "7101-wendemere-st-houston-tx-77088",
    template: "rental", // The routing key
    canonical: "https://zyne.store/homedetail/7101-wendemere-st-houston-tx-77088/",
    // Official MLS listing: tours, contact and applications are handled here.
    listingUrl: "https://www.har.com/homedetail/7101-wendemere-st-houston-tx-77088/11143299",
    media: wendemereMedia,
    details: {
      address: "7101 Wendemere St",
      city: "Houston",
      state: "TX",
      zip: "77088",
      // Keep in sync with the HAR/MLS list price. Displayed price, JSON-LD Offer and
      // route validation all derive from this single number.
      priceAmount: 1495,
      // Optional move-in special banner. Leave null until the owner approves it AND it
      // is live on HAR, e.g. "January special: $300 off your first full month when you sign by Jan 8, 2027".
      promo: null,
      beds: "3",
      baths: "1 full",
      interior: "1,064 sqft",
      lot: "7,250 sqft",
      status: "For Rent · Active",
      mlsNumber: "13949166",
      yearBuilt: "1947",
      cooling: "Central A/C & fans",
      heating: "Central natural gas",
      parking: "Off-street driveway",
      leaseTerm: "12–18 months",
      applicationFee: "$50 per adult (18+)",
      pets: "Case by case (conditional deposit)",
      description: "A classic 1947 three-bedroom bungalow on an oversized 7,250 sqft fenced lot with no HOA. Features central electric A/C (>13 SEER), central natural gas heat, covered front porch, off-street driveway parking, spacious 17×14 living room, 14×14 primary bedroom with en-suite bath, open kitchen/dining layout, and indoor utility room with washer/dryer hookups. Zoned to A-rated Carver High School and B-rated Drew Academy (Aldine ISD), near Winzer Park and I-45."
    },
    // Confirmed handover from Carissa Weber (same brokerage, BHGRE Gary Greene) to Shantel Landry
    // on active MLS #13949166 (verified live on HAR.com Dec 28, 2026).
    agent: {
      name: "Shantel Landry",
      badge: "PLATINUM",
      brokerage: "Better Homes and Gardens Real Estate",
      market: "Gary Greene - The Woodlands",
      phone: "(832) 309-5129",
      phoneHref: "tel:+18323095129",
      profileUrl: "https://www.har.com/shantel-landry/agent_SCLandry",
      photo: "/assets/catalog/agents/shantel-landry.svg"
    }
  },
  {
    id: "7101-wendemere",
    template: "investment",
    media: wendemereMedia,
    status: "For Sale",
    address: "7101 Wendemere St",
    city: "Houston",
    state: "TX",
    zip: "77088",
    price: "$150,000",
    description: "Seller-financed Acres Homes investment opportunity with a 6.51% negotiated note, 20% down payment, oversized 7,250 sqft lot, zero HOA, and a value-add path toward $1,700/month target rent.",
    agentName: "Shantel Landry",
    brokerage: "Better Homes and Gardens Real Estate<br>Gary Greene - The Woodlands",
    agentImage: "/assets/catalog/agents/shantel-landry.svg",
    agent: {
      name: "Shantel Landry",
      badge: "PLATINUM",
      brokerage: "Better Homes and Gardens Real Estate",
      market: "Gary Greene - The Woodlands",
      phone: "(832) 309-5129",
      profileUrl: "https://www.har.com/shantel-landry/agent_SCLandry",
      photo: "/assets/catalog/agents/shantel-landry.svg"
    }
  }
];

export const navItems = [
  ["Services", "/services/"],
  ["Visibility", "/grow-my-visibility/"],
  ["Brand", "/build-my-brand/"],
  ["Business", "/improve-my-business/"],
  ["AI", "/use-ai/"],
  ["Conversion", "/convert-more-clients/"],
  ["Intelligence", "/intelligence/"],
  ["Delivery", "/delivery/"]
];
