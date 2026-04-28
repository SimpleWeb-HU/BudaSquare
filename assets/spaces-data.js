// =============================================================
// Buda Square — available spaces data
// Single source of truth for the listing and detail pages.
// Edit this file to update any space; all pages re-render from it.
// =============================================================

window.BSQ_SPACES = [
  // ------------------------------------------------------------
  // GROUND FLOOR
  // ------------------------------------------------------------
  {
    id: "BSQ-0-B",
    name: "Ground Floor — B Wing",
    floor: 0,
    floorLabel: "Ground floor",
    sizeSqm: 134.59,        // gross sqm from PDF
    sizeNote: "gross",
    layout: "Open + cellular",
    wing: "B (next to E staircase)",
    status: "available",     // available | coming-soon | reserved
    shortDesc: "Versatile ground-level unit adjacent to the E staircase, suitable for office or service use with direct lobby access.",
    longDesc: [
      "A 134.59 m² gross unit on the ground floor of the B wing, located directly next to the E staircase. The space is partially divided, allowing for a mix of open-plan and cellular configurations.",
      "Strong street-level visibility through the southern façade. Suitable for traditional offices, client-facing operations, or service-oriented tenants. Sanitary facilities and storage spaces are integrated into the unit."
    ],
    floorplanPdf: "../floorplans/BSQ-0-floor-B.pdf",
    floorplanImage: "../floorplans/BSQ-0-floor-B.jpg",
    floorplanThumb: "../images/floor-thumbs/BSQ-0-floor-B.jpg"
  },
  {
    id: "BSQ-0-D",
    name: "Ground Floor — D Wing",
    floor: 0,
    floorLabel: "Ground floor",
    sizeSqm: 88.21,         // sum of usable rooms from PDF
    sizeNote: "net",
    layout: "Cellular (4 rooms + 2 WCs)",
    wing: "D (next to D staircase)",
    status: "available",
    shortDesc: "Pre-fitted unit with four office/treatment rooms and two WCs — turnkey for medical, consultancy, or boutique professional services.",
    longDesc: [
      "A pre-fitted unit on the ground floor of the D wing. The original layout includes two treatment/office rooms (15.87 m² and 17.81 m²), a secretariat (24.95 m²), an additional office (20.82 m²), and two separate WCs.",
      "The fit-out was originally designed for a clinic configuration with extra acoustic insulation in the practitioner rooms — equally suitable for legal, financial advisory, or any client-facing setup that benefits from acoustic separation. The layout is modifiable subject to landlord approval."
    ],
    floorplanPdf: "../floorplans/BSQ-0-floor-D.pdf",
    floorplanImage: "../floorplans/BSQ-0-floor-D.jpg",
    floorplanThumb: "../images/floor-thumbs/BSQ-0-floor-D.jpg"
  },
  {
    id: "BSQ-0-E",
    name: "Ground Floor — E Wing",
    floor: 0,
    floorLabel: "Ground floor",
    sizeSqm: 64.27,         // 44.42 + 10.90 + 8.95 from PDF (offices + kitchen)
    sizeNote: "net",
    layout: "Open + 1 cellular + kitchen",
    wing: "E (next to E staircase)",
    status: "available",
    shortDesc: "Compact unit with a generous open-plan office, one cellular workspace, dedicated kitchen and en-suite WC.",
    longDesc: [
      "A compact, well-proportioned unit on the ground floor of the E wing. The layout features a 44.42 m² open-plan office, a 10.90 m² cellular office, an 8.95 m² kitchen, and a dedicated WC.",
      "Suitable for small teams of 6–10, satellite offices, or studio-style workspaces. The unit comes with carpet flooring throughout the office areas and tiled finishes in the wet zones — see the 3D render for the spatial arrangement."
    ],
    heroImage: "../images/BSQ-0-E-render.png",  // 3D render available
    heroThumb: "../images/floor-thumbs/BSQ-0-E-render.jpg",
    floorplanPdf: "../floorplans/BSQ-0-floor-E.pdf",
    floorplanImage: "../floorplans/BSQ-0-floor-E.jpg",
    floorplanThumb: "../images/floor-thumbs/BSQ-0-floor-E.jpg"
  },

  // ------------------------------------------------------------
  // 2ND FLOOR
  // ------------------------------------------------------------
  {
    id: "BSQ-2-B",
    name: "2nd Floor — Whole Floor",
    floor: 2,
    floorLabel: "2nd floor",
    sizeSqm: 1010.91,
    sizeNote: "net",
    layout: "Multi-zone (open + cellular + meeting)",
    wing: "Full floor",
    status: "coming-soon",
    shortDesc: "Entire 2nd floor — over 1,000 m² of fully fitted-out workspace with multiple open-plan zones, meeting rooms and amenities.",
    longDesc: [
      "The full 2nd floor of Buda Square, offering 1,010.91 m² of contiguous, fitted-out workspace. The previous tenant's layout includes multiple open-plan zones of varying sizes (29 to 95 m²), four dedicated meeting rooms, a management office, an IT room, two tea kitchens, a server room, and amenity spaces.",
      "The space accommodates 60–80 workstations depending on layout density. Fit-out is in good condition and includes glass partitions, acoustic wood-slat dividers, planted areas with artificial turf, and a feature breakout zone with a games table.",
      "Available from Q3 2026 following a brief refresh. Ideal for a single tenant looking for representative HQ space."
    ],
    floorplanPdf: "../floorplans/BSQ-2-floor-B.pdf",
    floorplanImage: "../floorplans/BSQ-2-floor-B.jpg",
    floorplanThumb: "../images/floor-thumbs/BSQ-2-floor-B.jpg"
  },

  // ------------------------------------------------------------
  // 4TH FLOOR
  // ------------------------------------------------------------
  {
    id: "BSQ-4-A",
    name: "4th Floor — A Wing",
    floor: 4,
    floorLabel: "4th floor",
    sizeSqm: 182.49,
    sizeNote: "net (RICS)",
    layout: "Cellular + tea kitchen + storage",
    wing: "A",
    status: "available",
    shortDesc: "Cellular fit-out with four offices, tea kitchen, storage and shower facilities — ready for immediate move-in.",
    longDesc: [
      "A 182.49 m² (RICS net) unit on the 4th floor, currently configured as a cellular fit-out with four office rooms ranging from 12.26 m² to 33.91 m², a 38.87 m² central corridor, a 15.69 m² tea kitchen, separate WCs, a shower room, and a 14.95 m² storage area.",
      "Move-in ready as-is, or available for a soft refresh. Suitable for established teams of 15–20 that prefer a structured, room-based layout. The fit-out plans were prepared by Capstone Management."
    ],
    floorplanPdf: "../floorplans/BSQ-4-floor-A.pdf",
    floorplanImage: "../floorplans/BSQ-4-floor-A.jpg",
    floorplanThumb: "../images/floor-thumbs/BSQ-4-floor-A.jpg"
  },
  {
    id: "BSQ-4-B",
    name: "4th Floor — B Wing",
    floor: 4,
    floorLabel: "4th floor",
    sizeSqm: 198.52,
    sizeNote: "gross (net 182.30)",
    layout: "Open + reception + support spaces",
    wing: "B",
    status: "reserved",
    shortDesc: "Currently under contract negotiation — expected to become available again in 2027.",
    longDesc: [
      "A 198.52 m² gross (182.30 m² net) unit on the 4th floor's B wing, currently in active lease negotiations with a prospective tenant.",
      "The layout features a 105.22 m² primary open-space, a 23.80 m² reception area, support office and storage spaces, separate WCs, kitchen, and a wardrobe/cloak area. Expected next availability: Q1 2027 — please contact our team to express interest or join the waiting list."
    ],
    floorplanPdf: "../floorplans/BSQ-4-floor-B.pdf",
    floorplanImage: "../floorplans/BSQ-4-floor-B.jpg",
    floorplanThumb: "../images/floor-thumbs/BSQ-4-floor-B.jpg"
  },
  {
    id: "BSQ-4-C",
    name: "4th Floor — C Wing",
    floor: 4,
    floorLabel: "4th floor",
    sizeSqm: 250.74,        // 90.31 + 37.76 + 21.38 + 17.00 + 30.58 + 4.85 + 4.29 + 4.13 + 8.40 + 3.51 + 3.91 + 9.90 + smaller misc
    sizeNote: "net",
    layout: "Open + 3 cellular + amenities",
    wing: "C",
    status: "available",
    shortDesc: "Sizable open-plan unit with three cellular offices, ideal for growing teams looking for a flexible, sub-divisible workspace.",
    longDesc: [
      "A 250+ m² net unit on the 4th floor's C wing. The space combines a 90.31 m² principal open zone with three cellular offices (37.76, 21.38, and 17.00 m²) and a central corridor area, giving good flexibility for team growth or hybrid layouts.",
      "Suitable for teams of 25–40 depending on density. Several amenity rooms and storage areas are included in the unit. The space can be reconfigured subject to landlord approval — speak to our leasing team about fit-out options."
    ],
    floorplanPdf: "../floorplans/BSQ-4-floor-C.pdf",
    floorplanImage: "../floorplans/BSQ-4-floor-C.jpg",
    floorplanThumb: "../images/floor-thumbs/BSQ-4-floor-C.jpg"
  },
  {
    id: "BSQ-4-D",
    name: "4th Floor — D Wing",
    floor: 4,
    floorLabel: "4th floor",
    sizeSqm: 145,
    sizeNote: "estimated",
    layout: "Open-plan",
    wing: "D",
    status: "coming-soon",
    shortDesc: "Open-plan unit becoming available in Q4 2026 — currently undergoing fit-out renewal.",
    longDesc: [
      "An open-plan unit on the 4th floor's D wing, currently undergoing a complete fit-out renewal scheduled to complete in Q4 2026.",
      "The refreshed unit will feature new HVAC, modernised lighting, refreshed surfaces, and a layout suitable for either a single open-plan tenant or two divided units. Detailed plans and specifications will be available closer to handover — register interest with our leasing team."
    ],
    floorplanPdf: null,
    floorplanImage: null,
    floorplanThumb: null
  }
];
