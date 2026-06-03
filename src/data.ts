import { Product, PortfolioItem, BlogArticle, FAQItem, PackagePreset, ConsultationSlot } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "suite_traditional_luxe",
    name: "The Regency Invitation Suite",
    category: "templates",
    price: 380,
    description: "Centuries-old classic design featuring elegant deckled edges, high-contrast serif typography, and textured blind letterpress. Crafted for standard 100-guest gatherings.",
    features: [
      "Custom textured cotton paper (300gsm)",
      "Vellum overlays with hand-painted gold leaf edges",
      "Traditional blind-debossed letterpress detailing",
      "Full digital proof and content revision protocol",
      "Matching luxury wax seal in Champagne Gold"
    ],
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600",
    hasCustomizer: true
  },
  {
    id: "suite_modern_monochrome",
    name: "The Obsidian Minimalist Pack",
    category: "templates",
    price: 340,
    description: "Sleek, high-contrast, double-layered black cotton cardstock with crisp white silk screen ink. Sophisticated grid layout designed for avant-garde boutique weddings.",
    features: [
      "Heavy industrial matte-black paper (600gsm)",
      "High-density white silk screen print",
      "Included translucent luxury tracing jacket",
      "Asymmetric RSVP card layout",
      "Geometric customized envelope liner"
    ],
    image: "https://images.unsplash.com/photo-1544078751-58feb2d78f54?auto=format&fit=crop&q=80&w=600",
    hasCustomizer: true
  },
  {
    id: "suite_antique_gold",
    name: "The Gilded Fleur Suite",
    category: "templates",
    price: 420,
    description: "Opulent Italian scroll-inspired margins paired with double-struck metallic hot foil pressing on warm cream handmade cardstock.",
    features: [
      "Warm deckled cotton stock (350gsm)",
      "Dual gold-foil tone impressions (Champagne and Antique Brass)",
      "Calligraphy font optimization done by hand",
      "Monogrammed envelope flap closures",
      "Digital guest address layout integration"
    ],
    image: "https://images.unsplash.com/photo-1607190074257-dd4b7af0359f?auto=format&fit=crop&q=80&w=600",
    hasCustomizer: true
  },
  {
    id: "sample_kit_essential",
    name: "Classic Paper & Texture Sample Kit",
    category: "samples",
    price: 15,
    description: "Examine our luxury paper weights, press methods, and gold foil finishes in your own hands. Features 12 distinct cards, envelopes, and wax-seal samples.",
    features: [
      "100% credit towards your final invitation package",
      "Cotton weights comparison (150gsm, 300gsm, 600gsm)",
      "Actual hot metallic foil swatches (Rose, Yellow, and Champagne Gold)",
      "Swatches of translucent vellum & velvet liners",
      "Bonus preview of size options and card finishes"
    ],
    image: "https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&q=80&w=600",
    hasCustomizer: false
  },
  {
    id: "sample_kit_experiential",
    name: "Luxury Materials Swatch Ledger (Acrylic & Vinyl)",
    category: "samples",
    price: 35,
    description: "Curated collection of solid components including thick acrylic chips, high-gloss dancefloor wrap samples, and textured backdrop samples.",
    features: [
      "Thick frosted, clear, and mirrored-gold acrylic chips",
      "Custom dancefloor vinyl wrap thickness feelers",
      "Printed backdrop matte-woven sample piece",
      "Full metallic signage hardware sample",
      "Exclusive consult-prep measurement grid"
    ],
    image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=600",
    hasCustomizer: false
  },
  {
    id: "pkg_minimalist",
    name: "Modern Atelier Paper & Signage Package",
    category: "packages",
    price: 1250,
    description: "Cohesive minimalist design for couples who value seamless architectural continuity from the post-box to the reception check-in. Standard 80 couples.",
    features: [
      "Full Invitation Suite (Invites + RSVPs + Detail Cards + Envelopes)",
      "Acrylic Welcome Signage & Easel installation setup kit",
      "Individual printed dining menus for guests",
      "Premium table stand name chips",
      "Digital proofing with dedicated personal studio designer"
    ],
    image: "https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&q=80&w=600",
    hasCustomizer: true
  },
  {
    id: "pkg_full_luxury",
    name: "The Sovereign Hall Immersive Package",
    category: "packages",
    price: 4900,
    description: "An ultimate experiential curation uniting your paper suite, large-scale customized floor installations, and bespoke photo backdrops.",
    features: [
      "Premium Letterpress Gold Invitation Suite for up to 150 guests",
      "Bespoke Monogram Printed Full-Wrap Dancefloor (up to 24x24ft size)",
      "High-End Double-Sided Photo Backdrop wallpaper wrap",
      "Ultimate Acrylic Seating Chart & Matching tabletop numbers",
      "White-Glove installation coordination and consultation support"
    ],
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600",
    hasCustomizer: true
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: "port_1",
    title: "Celestial Glasshouse Nuptials",
    couple: "Audrey & Alexander",
    style: "Modern Minimalist",
    type: "Full Ensemble",
    colorPalette: ["#FFFFFF", "#EADEC9", "#2B3A30", "#111111"],
    colorNames: ["Pristine White", "Muted Gold", "Deep Forest Green", "Deep Charcoal"],
    venue: "The Chicago Botanical Conservatory",
    description: "Our team transformed the historic glass pavilion with bespoke high-gloss botanical danceboard outlines, glowing acrylic display directories, and delicate blind-pressed sage menus that echoed the wild botanical foliage of the dome.",
    productsUsed: ["Regency Invitation Suite", "Bespoke Monogram Printed Floor", "Custom Acrylic Directory", "Botanical Dining Menus"],
    heroImage: "https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&q=80&w=1200",
    detailImages: [
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: "port_2",
    title: "Chateau Grandeur in Gilded Blush",
    couple: "Camille & Marcus",
    style: "Classical Elegance",
    type: "Dancefloor",
    colorPalette: ["#FAF1EE", "#EADEC9", "#DDA495", "#815A25"],
    colorNames: ["Blush Petal", "Soft Sand", "Dusk Rose", "Antique Brass"],
    venue: "Oheka Castle, Long Island",
    description: "Centered perfectly in the grand ballroom was an immaculate, hand-painted 32-foot gloss gold-foil concentric monogram floor. Flanked by high-density rosewood acrylic signage and coordinated blush invitation envelopes with gold leaf edges.",
    productsUsed: ["Bespoke Monogram Printed Floor", "Gilded Fleur Suite", "Blush Acrylic Signage"],
    heroImage: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=1200",
    detailImages: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: "port_3",
    title: "Urban Industrial Minimal Monolith",
    couple: "Taylor & Jordan",
    style: "Modern Minimalist",
    type: "Acrylics",
    colorPalette: ["#111111", "#FFFFFF", "#7F8E83", "#000000"],
    colorNames: ["Ink Black", "Optical White", "Cement Gray", "True Ebony"],
    venue: "The Wythe Steel Foundry",
    description: "A stark historical contrast. Double-layered jet-black acrylic dining charts hung elegantly from steel rigging, matching the custom-built grid layout invitation cards in textured high-density monochrome envelopes.",
    productsUsed: ["Obsidian Minimalist Pack", "Custom Acrylic Directory", "Mirrored Black Placecards"],
    heroImage: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=1200",
    detailImages: [
      "https://images.unsplash.com/photo-1507504038482-76210452405d?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: "port_4",
    title: "Opulent Baroque Rosewood",
    couple: "Vivienne & Maximillian",
    style: "Opulent Glamour",
    type: "Wallpaper Backdrop",
    colorPalette: ["#111111", "#CA7F6D", "#EADEC9", "#581C1C"],
    colorNames: ["Jet", "Antique Blush", "Brass Foil", "Deep Merlot"],
    venue: "The Plaza Hotel, NYC",
    description: "A majestic display of velvet textures. We created an 18-foot seamless photo alcove wrapped in luxury deep-damask textured wallpaper, accompanied by acrylic seating indicators reflecting the floral rose crystal lights.",
    productsUsed: ["High-End Wedding Wallpaper", "Mirrored Rose Gold Directory", "Foil Menu Collections"],
    heroImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200",
    detailImages: [
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1544078751-58feb2d78f54?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: "port_5",
    title: "High-Fashion Brass & Sage Manor",
    couple: "Eleanor & Sterling",
    style: "Contemporary Gold",
    type: "Paper Good",
    colorPalette: ["#748D7B", "#EADEC9", "#FFFFFF", "#2F3E34"],
    colorNames: ["Olive Sage", "Burnished Gold", "Linen White", "Forest Spruce"],
    venue: "Biltmore Estate Conservatory",
    description: "Featuring our customized suite paper, the wedding was a study in contemporary tone pairings. Menus, invites, and table settings adopted heavy cotton texture pressed with dual gold-foil impressions and wrapped in sage-brushed translucent vellum jackets.",
    productsUsed: ["Gilded Fleur Suite", "Table Stand Name Chips", "Gold Foil Table Boards"],
    heroImage: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&q=80&w=1200",
    detailImages: [
      "https://images.unsplash.com/photo-1510076857177-7470066c132a?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1520854221256-17451cc35dcd?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: "port_6",
    title: "Emerald & Gold Enchantment",
    couple: "Gemma & David",
    style: "Enchanted Forest",
    type: "Full Ensemble",
    colorPalette: ["#2B3A30", "#dac08e", "#FFFFFF", "#CA9F5D"],
    colorNames: ["Emerald", "Pale Gold", "White Canvas", "Classic Walnut"],
    venue: "Redwood Meadow Sanctuary",
    description: "Deep emerald-toned background materials set against warm brass monograms created an enchanted wonderland vibe. Elements extended from rich gold debossed letterpress suites to a seamless forest-floor gloss dance path.",
    productsUsed: ["Regency Invitation Suite", "Bespoke Monogram Printed Floor", "Seating Charts"],
    heroImage: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=1200",
    detailImages: [
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: "port_7",
    title: "Mirrored Ivory Waterfront",
    couple: "Tessa & Nicholas",
    style: "Classical Elegance",
    type: "Acrylics",
    colorPalette: ["#FFFFFF", "#FAF7F2", "#EADEC9", "#7F8E83"],
    colorNames: ["Pure Ivory", "Warm Alabaster", "Matte Gold", "Pale Lichen"],
    venue: "The Lake Como Palace Garden",
    description: "Mirroring the spectacular water landscape of Lake Como, we crafted custom-cut curved acrylic welcome shields, standing transparent floor directories, and delicate calligraphed linen envelopes that looked as light as the alpine atmosphere.",
    productsUsed: ["Regency Invitation Suite", "Acrylic Seating Archways", "Handmade Paper Placecards"],
    heroImage: "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&q=80&w=1200",
    detailImages: [
      "https://images.unsplash.com/photo-1607190074257-dd4b7af0359f?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600"
    ]
  }
];

export const BLOG: BlogArticle[] = [
  {
    id: "blog_1",
    title: "10 Unique Wedding Display Ideas for Modern Couples",
    excerpt: "Break away from traditional standard poster boards. From curved floating acrylic screens to velvet drapery backdrops, here is how to curate your venue lobby.",
    category: "Display Ideas",
    readTime: "5 min read",
    publishedDate: "May 28, 2026",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600",
    content: "## The Lobby as a Prologue\n\nYour wedding entrance is more than a checkpoint—it sets the entire expectation loop of the evening. Moving beyond simple wooden easel portraits, elite wedding planners are using material layered configurations to build sculptural moments.\n\n### 1. The Curved Acrylic Amphitheater\nCreate three distinct semi-transparent frosted acrylic arches of varying heights (7ft, 6ft, and 5ft), overlayered to create physical depth. Use gold calligraphy for alphabetized names. It interacts with lighting incredibly.\n\n### 2. Live Botanical Wallpaper wraps\nWrap a standard lobby bulkhead in custom-printed matte floral pattern wallpaper that seamlessly aligns with actual eucalyptus vines growing out of the base.\n\n### 3. Backlit Velvet Pillars\nMount soft plush velvet board grids on wooden pillars, highlighting the menu and welcome schedules in delicate inset metallic letters.",
    shopLookProducts: ["suite_traditional_luxe", "pkg_minimalist"]
  },
  {
    id: "blog_2",
    title: "The Ultimate Guide to Custom Acrylic Seating Charts",
    excerpt: "Learn how thickness, tint, and hardware choice change the visual energy of reception signage in modern ballroom structures.",
    category: "Design Tips",
    readTime: "7 min read",
    publishedDate: "May 15, 2026",
    image: "https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&q=80&w=600",
    content: "## Mastering the Transparent Medium\n\nAcrylic is a wonderful substitute for paper, but selecting the improper specifications can result in a flimsy look or catastrophic light glare. Here is what you need to consider before placing your order:\n\n### 1. Panel Thickness Matters\nAvoid 2mm or 3mm acrylics for freestanding signs. They warp under hot reception spotlights. Specify a minimum of 6mm (1/4 inch) for medium signs, and 10mm for massive entrance installations. It delivers that signature glass-like visual weight.\n\n### 2. Choosing the Proper Finish\n- **Frosted Acrylic**: Ideal for busy background rooms. It scatters the light, ensuring guest names are readable from any angle.\n- **Polished Clear**: Creates a high-end float effect. Best used in front of solid greenery walls.\n- **Bronze / Mirror-Gold Tint**: Absolute glamor. Doubles as a photo-op reflection of the ballroom.",
    shopLookProducts: ["pkg_minimalist"]
  },
  {
    id: "blog_3",
    title: "Designing Your Dream Dancefloor: Vinyl Wrap vs. Classic Monogram Overlay",
    excerpt: "Everything you need to know about safety, design resolution, and dancefloor dimensional calculation before committing to a bespoke vinyl wrap.",
    category: "Guides",
    readTime: "8 min read",
    publishedDate: "May 02, 2026",
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=600",
    content: "## The Focal Point of the Performance\n\nYour dancefloor is where the first dance occurs, the toasts are framed, and the wildest group memories are immortalized. Here is how we print and construct premium floor installations.\n\n### Full Matte Wraps\nA complete white matte vinyl wrap covers the hotel floor entirely. It forms a clean, seamless canvas for beautiful ambient lighting to project onto. Your monogram or floral crest is printed directly into the high-tensile material, preventing scuffing during heels-on contact.\n\n### Concentric Metallic Overlays\nIf you love the natural hardwood grain of your venue floor, we lay a high-gauge die-cut golden crest directly in the center. This creates a brilliant, reflective focus-point when the couple steps in.",
    shopLookProducts: ["pkg_full_luxury"]
  },
  {
    id: "blog_4",
    title: "Why Sample Kits are the Secret Weapon of High-End Stationery Planning",
    excerpt: "How touch, light reflection, and weight influence paper selections in professional wedding planning workflows.",
    category: "Guides",
    readTime: "4 min read",
    publishedDate: "April 20, 2026",
    image: "https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&q=80&w=600",
    content: "## The Haptic Experience of Luxury\n\nIn an increasingly digital world, the physical texture of your wedding stationery carries enormous emotional weight. It indicates the tactile luxury of the event to guests weeks in advance. Here's why ordering a physical sample kit is essential:\n\n- **Feathered Cotton Feels**: Feel the difference between 300gsm single-ply and 600gsm double-ply cotton boards.\n- **Weight Testing**: Test how envelopes feel in the fingers when carrying dual inserts.\n- **Indentation Depth**: Run your fingertips over authentic letterpress ink debossing versus flat screenprinting.",
    shopLookProducts: ["sample_kit_essential"]
  },
  {
    id: "blog_5",
    title: "How to Choose the Perfect Luxury Wallpaper Backdrop",
    excerpt: "Elevate your photobooth with textured wallpaper, fabric overlays, and customized seamless murals that tie the wedding theme together.",
    category: "Display Ideas",
    readTime: "6 min read",
    publishedDate: "April 11, 2026",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600",
    content: "## Defining Your Backdrop Canvas\n\nWedding photo structures should never look like temporary pop-up tents. Our studio patterns are printed on a thick woven linen substrate, ensuring zero light bleed-through, completely flat seams, and rich color reproduction.\n\n- Highlighted Monograms.\n- Fine Fabric Tensions.\n- Matte Floral Murals.",
    shopLookProducts: ["pkg_full_luxury"]
  },
  {
    id: "blog_6",
    title: "Foil Pressing vs. Digital Printing: What's the Difference?",
    excerpt: "A technical breakdown of metallic leaf impressions versus ink-based gold detailing. Decide what fits your layout goals.",
    category: "Design Tips",
    readTime: "5 min read",
    publishedDate: "March 30, 2026",
    image: "https://images.unsplash.com/photo-1607190074257-dd4b7af0359f?auto=format&fit=crop&q=80&w=600",
    content: "## The Physics of Metalli-detailing\n\nLet's break down how standard gold ink is vastly different from authentic heat-pressed metallic foil in premium design applications.",
    shopLookProducts: ["suite_antique_gold"]
  },
  {
    id: "blog_7",
    title: "Eco-Conscious Wedding luxury: Recycled Cottons and Seed Paper trends",
    excerpt: "How our modern creative studio blends eco-responsibility with heavy tactile print details and matching raw botanical envelope linings.",
    category: "Inspiration",
    readTime: "6 min read",
    publishedDate: "March 15, 2026",
    image: "https://images.unsplash.com/photo-1510076857177-7470066c132a?auto=format&fit=crop&q=80&w=600",
    content: "## Green Luxury is the New Standard\n\nExplore how recycled cotton linters from the garment industry can be re-constituted into the heaviest, most luxurious wedding stationery cardstock available.",
    shopLookProducts: ["suite_traditional_luxe"]
  },
  {
    id: "blog_8",
    title: "Curating a Flawless Day-Of Suite: From Escort Cards to Thank Yous",
    excerpt: "Create a continuous visual flow starting with your save-the-dates all the way through to personalized printed chocolate package cards.",
    category: "Inspiration",
    readTime: "7 min read",
    publishedDate: "February 27, 2026",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc35dcd?auto=format&fit=crop&q=80&w=600",
    content: "## The Micro-Details of Guest Cohesiveness\n\nWe outline a flawless chronology of paper and display interactions designed to make your guests feel pampered from the moment they check into their rooms.",
    shopLookProducts: ["pkg_minimalist"]
  },
  {
    id: "blog_9",
    title: "Aisle Runners of the Aristocracy: Monogrammed Pathway Vinyl Wraps",
    excerpt: "Step down a runway of pure design. Everything you need to know about non-slip printed glossy vinyl floors leading to the altar.",
    category: "Display Ideas",
    readTime: "5 min read",
    publishedDate: "February 12, 2026",
    image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=600",
    content: "## Making the Entrance Grand\n\nYour walk toward the altar is a dramatic runway moment. We break down custom non-slip printed pathways designed to mimic classical stone marble inlay or soft floral petals.",
    shopLookProducts: ["pkg_full_luxury"]
  },
  {
    id: "blog_10",
    title: "Customizing Acrylic Photo Displays Post-Wedding",
    excerpt: "Repurpose your beautiful wedding reception signs and photographs into museum-quality custom frame fixtures inside your living room gallery.",
    category: "Design Tips",
    readTime: "4 min read",
    publishedDate: "January 14, 2026",
    image: "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&q=80&w=600",
    content: "## From Celebration to Heirloom\n\nDo not pack your custom signage in basement storage boxes. Discover how to adapt clear and frosted acrylic displays with matching brass screw offsets to enhance modern apartment entry walls.",
    shopLookProducts: ["sample_kit_experiential"]
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "When should we order our invitation suites?",
    answer: "We recommend initiating design 6 to 8 months prior to your wedding date. This allows 4 weeks of design fine-tuning, 3 weeks of hand-manufacturing, and plenty of time to send out Save-the-Dates and receive guest RSVPs comfortably.",
    category: "Timeline"
  },
  {
    question: "How do your custom installation services work for dancefloors and wallpapers?",
    answer: "Once you secure your booking, we coordinate directly with your venue and planner to review floor dimensions, seam plans, safety guidelines, and delivery. Our professional white-glove crew handles the physical installation and post-event removal cleanly.",
    category: "Custom Services"
  },
  {
    question: "Do you supply digital proofs before final printing?",
    answer: "Yes, always. Every project is assigned to a specific studio designer. You will get access to a digital proof approval dashboard to preview font choices, layouts, and copy before any printing plates or vinyl plates are cast.",
    category: "E-Commerce & Proofs"
  },
  {
    question: "What is your consultation policy?",
    answer: "Initial consultation is a complimentary 30-minute discovery call where we review your mood board, color palette, venue requirements, and budget framework to formulate a customized master proposal.",
    category: "General"
  }
];

export const PACKAGES: PackagePreset[] = [
  {
    id: "pkg_1",
    name: "The Classic Paper Suite",
    subtitle: "Tactile Elegance",
    startingPrice: 850,
    highlight: false,
    includes: [
      "Assigned Personal Lead Designer",
      "Custom 2-Piece Invitation Suite",
      "Gold-Stamped Foil Monogram Accents",
      "Heavyweight Linen Paper Stock (320gsm)",
      "Digital Client Proofing Board Access"
    ],
    description: "Our signature foundational paper goods experience. Perfect for classic couples wanting clean aesthetics and superb tactile finishes."
  },
  {
    id: "pkg_2",
    name: "The Full Experiential Ensemble",
    subtitle: "Masterpiece Transformation",
    startingPrice: 5900,
    highlight: true,
    includes: [
      "Custom Monogram Invitation Suite",
      "Custom Wrap Dancefloor (Up to 24x24ft)",
      "Curated 10ft Wallpaper Backdrop Wrap",
      "Transparent Seating Directory with easel",
      "White-glove layout delivery & install crew coordination"
    ],
    description: "Position yourself as our ultimate creative partner. This package weaves your luxury branding from the physical mailboxes through to large-scale floor wraps."
  },
  {
    id: "pkg_3",
    name: "Acrylic & Grand Gallery Display",
    subtitle: "High-Fashion Signage",
    startingPrice: 1950,
    highlight: false,
    includes: [
      "10mm Thick Glass Welcome Board",
      "Coordinated alphabetical Seating Charts",
      "Frosted table layout indicator cards",
      "Stately metal hardware framing mounts",
      "On-site installation layout template"
    ],
    description: "A contemporary sleek layout replacing paper day-of elements with floating, glossy high-density glass and copper structures."
  }
];

export const CONSULTATION_SLOTS: ConsultationSlot[] = [
  { id: "slot_1", time: "10:00 AM — Reserved for Discoveries", available: true },
  { id: "slot_2", time: "11:30 AM — Curated Mood board Reviews", available: true },
  { id: "slot_3", time: "01:30 PM — Large Installation Reviews", available: false },
  { id: "slot_4", time: "03:00 PM — Fine Stationery Paper Reviews", available: true },
  { id: "slot_5", time: "04:30 PM — Wrap & Monogram Floor Reviews", available: true }
];
