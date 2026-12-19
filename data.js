/* =========================================================================
   NOON TEMPLATES — product data
   --------------------------------------------------------------------------
   This is the ONLY file you edit to add or change products.
   Each template object:

     {
       id:        short unique slug,
       name:      display name,
       platform:  "framer" | "figma" | "canva" | "wordpress",
       category:  short label shown under the name (e.g. "SaaS · Landing page"),
       price:     number in USD (0 = free),
       desc:      one-line description,
       tags:      ["Responsive", "Dark mode", ...],
       theme:     { bg, accent, light }  colours for the CSS preview mockup,
       demoUrl:   live preview URL ("" until you publish a demo),
       buyUrl:    checkout URL from Polar / Framer Marketplace ("" until ready),
       status:    "available" | "coming-soon"
     }

   When a product is ready to sell:
     1. Set status to "available".
     2. Paste your Polar checkout URL (or Framer Marketplace URL) into buyUrl.
     3. Paste your live demo URL into demoUrl.
   The buy button links out automatically. Until buyUrl is filled, it shows a
   "checkout connecting" message so the store never sends people to a dead link.
   ========================================================================= */

const TEMPLATES = [
  {
    id: "sola",
    name: "Sola",
    platform: "framer",
    category: "SaaS · Landing page",
    price: 49,
    desc: "A bold, animated landing page for SaaS and AI startups. Pricing, features, testimonials — all wired.",
    tags: ["Responsive", "Animated", "CMS"],
    theme: { bg: "#1e1b4b", accent: "#6366f1", light: "#a5b4fc" },
    demoUrl: "",
    buyUrl: "",
    status: "available"
  },
  {
    id: "mono",
    name: "Mono",
    platform: "framer",
    category: "Portfolio · Creative",
    price: 39,
    desc: "A minimal, type-led portfolio for designers and developers. Built to make the work the hero.",
    tags: ["Responsive", "Dark mode", "Fast"],
    theme: { bg: "#18181b", accent: "#e4e4e7", light: "#a1a1aa" },
    demoUrl: "",
    buyUrl: "",
    status: "available"
  },
  {
    id: "safari",
    name: "Safari",
    platform: "framer",
    category: "Restaurant · Hospitality",
    price: 45,
    desc: "A warm, image-forward template for restaurants and cafes. Menu, reservations, gallery included.",
    tags: ["Responsive", "CMS", "Reservations"],
    theme: { bg: "#1c1410", accent: "#d97706", light: "#fbbf24" },
    demoUrl: "",
    buyUrl: "",
    status: "available"
  },
  {
    id: "grid",
    name: "Grid",
    platform: "figma",
    category: "UI Kit · SaaS",
    price: 35,
    desc: "A 120-component SaaS UI kit — buttons, inputs, cards, dashboards. Auto-layout, variants, tokens.",
    tags: ["Auto-layout", "Variants", "Tokens"],
    theme: { bg: "#1a103d", accent: "#8b5cf6", light: "#c4b5fd" },
    demoUrl: "",
    buyUrl: "",
    status: "available"
  },
  {
    id: "bloom",
    name: "Bloom",
    platform: "canva",
    category: "Social media pack",
    price: 19,
    desc: "60 editable Canva templates for Instagram, stories and reels. Cohesive, on-brand, drag-to-edit.",
    tags: ["60 designs", "Editable", "Instagram"],
    theme: { bg: "#2a0a1e", accent: "#ec4899", light: "#f9a8d4" },
    demoUrl: "",
    buyUrl: "",
    status: "available"
  },
  {
    id: "afya",
    name: "Afya",
    platform: "framer",
    category: "Health · Local business",
    price: 49,
    desc: "A clean, trustworthy template for clinics, pharmacies and health practices. Appointments built in.",
    tags: ["Responsive", "Appointments", "CMS"],
    theme: { bg: "#042f2e", accent: "#14b8a6", light: "#5eead4" },
    demoUrl: "",
    buyUrl: "",
    status: "coming-soon"
  },
  {
    id: "pulse",
    name: "Pulse",
    platform: "figma",
    category: "Mobile app · Fintech",
    price: 29,
    desc: "A fintech mobile app mockup set — onboarding, dashboard, transactions. iPhone frames included.",
    tags: ["Mobile", "Fintech", "Dark mode"],
    theme: { bg: "#2d0f14", accent: "#f43f5e", light: "#fda4af" },
    demoUrl: "",
    buyUrl: "",
    status: "coming-soon"
  },
  {
    id: "pitch",
    name: "Pitch",
    platform: "canva",
    category: "Pitch deck · Startup",
    price: 25,
    desc: "A 24-slide investor pitch deck in Canva. Problem, market, traction, ask — designed to raise.",
    tags: ["24 slides", "Editable", "Investor-ready"],
    theme: { bg: "#2a1c08", accent: "#f59e0b", light: "#fcd34d" },
    demoUrl: "",
    buyUrl: "",
    status: "coming-soon"
  },
  {
    id: "brick",
    name: "Brick",
    platform: "wordpress",
    category: "Theme · Agency",
    price: 59,
    desc: "A lightweight block theme for agencies and studios. No page-builder bloat, Core Web Vitals friendly.",
    tags: ["Block theme", "Fast", "WooCommerce-ready"],
    theme: { bg: "#0f172a", accent: "#38bdf8", light: "#7dd3fc" },
    demoUrl: "",
    buyUrl: "",
    status: "coming-soon"
  }
];
