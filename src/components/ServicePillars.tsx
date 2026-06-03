import { motion } from "motion/react";
import { Sparkles, FileText, Camera, Footprints, CheckCircle, ArrowRight, DollarSign } from "lucide-react";
import { Product } from "../types";

interface ServicePillarsProps {
  activePillar: string;
  onSetPillar: (pillar: string) => void;
  onNavigateToCustomizer: (customizerId: string) => void;
  onAddToCart: (product: Product) => void;
  products: Product[];
}

export default function ServicePillars({
  activePillar,
  onSetPillar,
  onNavigateToCustomizer,
  onAddToCart,
  products
}: ServicePillarsProps) {

  // Simple filter for representative products in each category
  const filterProductsForPillar = (pillarId: string) => {
    if (pillarId === "paper") {
      return products.filter((p) => p.category === "templates" || p.id === "sample_kit_essential");
    } else if (pillarId === "photo") {
      return products.filter((p) => p.id === "sample_kit_experiential" || p.id === "pkg_minimalist");
    } else {
      return products.filter((p) => p.id === "pkg_full_luxury" || p.category === "packages");
    }
  };

  const pillarDetails: Record<string, {
    title: string;
    icon: any;
    tagline: string;
    about: string;
    startingAt: string;
    features: string[];
    customizerId: string;
    customizerHint: string;
    steps: string[];
  }> = {
    paper: {
      title: "Paper & Digital Suite",
      icon: FileText,
      tagline: "Uncompromising cotton stationery and seamless digital RSVPs.",
      about: "We combine artisanal letterpress casting, heavy cotton cardstock textures, wax stamp seals, and customized gold metallic foil trims to capture the sensory essence of old-world tactile grace.",
      startingAt: "$340 (Suites for 100 Guests)",
      features: [
        "100% Tree-free soft cotton cardstocks (up to 600gsm thickness)",
        "Traditional hand-carved copper dye plates for letterpress deep-bite indentation",
        "Dual-struck hot metallic foil press accents available in 5 gold tones",
        "Includes unified digital proofing & guest list address layout guides",
        "Sourced handmade translucent botanical and vellum envelopes"
      ],
      customizerId: "invitation",
      customizerHint: "Compose Invitation Mockup",
      steps: [
        "Select card type (Regency, Minimalist, Gilded Fleur)",
        "Configure cardstock weights, edge decks, and wax colors",
        "Review instant dynamic layouts in real-time layout viewer",
        "Request physical sample kits with actual paper swatches"
      ]
    },
    photo: {
      title: "Photo & Display",
      icon: Camera,
      tagline: "Sleek floating directory panels and high-gloss acrylic displays.",
      about: "Shatter expectations with our museum-grade clear and frosted acrylic displays. Framed by custom raw copper standoffs or brass hardware, they turn reception seating layouts into high-fashion architectural moments.",
      startingAt: "$250 (Seating Boards & Directories)",
      features: [
        "Thick shatter-resistant custom plexiglas panels (up to 10mm gauge)",
        "Precision laser-burn borders for ultra-smooth glass-like edge gloss",
        "Available tints: frosted opaque, clear crystalline, mirrored-rose, mirrored-brass",
        "Pre-drilled mounting options with solid heavyweight offset hardware included",
        "Coordinated individual table cards and seating layouts"
      ],
      customizerId: "acrylic",
      customizerHint: "Configure Acrylic Panel Specs",
      steps: [
        "Choose size dimensions (Standard 24x36\", Grand, or Custom shapes)",
        "Choose transparent finishes (frosted, clear, tinted gold, or dark anthracite)",
        "Specify solid copper, modern black, or brass standoff screws",
        "Upload client graphics array or utilize hand-drawn studio calligraphies"
      ]
    },
    experience: {
      title: "Experiential & Décor",
      icon: Footprints,
      tagline: "Bespoke monogrammed dancefloor wrappers and grand textile wallpapers.",
      about: "Make the venue truly yours. We print and secure giant, full-color seamless dancefloor vinyl wraps and cohesive textured photo alcove backdrops that anchor the aesthetic rhythm of the evening.",
      startingAt: "$1,850 (Bespoke wrapped setups)",
      features: [
        "Ultra-high tensile non-slip protective laminate wrap layers",
        "Gigantic seamless format printers producing 100% crisp monograms",
        "Matte woven floral wall coverings with dense, rich ink reproduction",
        "Integrated venue dimension audits and placement checks",
        "Inclusive standard delivery, professional crew installation, and post-event strike"
      ],
      customizerId: "dancefloor",
      customizerHint: "Open Dancefloor Designer",
      steps: [
        "Measure and key in dancefloor size parameters (e.g. 20x20ft)",
        "Upload custom family monogram or generate initials in gold serif text",
        "Toggle borders, background creams, and gloss reflections in 3D simulator",
        "Submit dimensions to initiate coordinator booking flow"
      ]
    }
  };

  const details = pillarDetails[activePillar] || pillarDetails.paper;
  const ActiveIcon = details.icon;

  return (
    <div id="service-pillars-section" className="bg-luxury-cream py-16 sm:py-24 border-t border-gold-200/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-sans tracking-[0.25em] text-gold-600 uppercase font-semibold">Our Studio Pillars</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-luxury-charcoal mt-3 mb-4">
            Bespoke Craftsmanship For Every Touchpoint
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans leading-relaxed">
            From the physical envelopes arriving in guest mailboxes to the vast glossy dancefloors under custom spotlight designs, we create structural and aesthetic continuity.
          </p>
        </div>

        {/* Pillar Selector Tabs */}
        <div className="flex justify-center border-b border-gold-200/30 mb-12">
          <div className="flex space-x-2 sm:space-x-8">
            {Object.keys(pillarDetails).map((key) => {
              const item = pillarDetails[key];
              const TabIcon = item.icon;
              return (
                <button
                  id={`pillar-tab-trigger-${key}`}
                  key={key}
                  onClick={() => onSetPillar(key)}
                  className={`flex items-center space-x-2 pb-4 text-xs tracking-widest font-sans uppercase font-bold relative transition-all duration-300 ${
                    activePillar === key ? "text-gold-500 font-bold" : "text-gray-400 hover:text-luxury-charcoal"
                  }`}
                >
                  <TabIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.title}</span>
                  {activePillar === key && (
                    <motion.div 
                      layoutId="activePillarTabUnderline" 
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-400"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Pillar Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Description */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-gold-50 px-3 py-1.5 rounded-sm border border-gold-100">
              <ActiveIcon className="h-4 w-4 text-gold-600" />
              <span className="text-[10px] font-sans uppercase tracking-widest text-gold-600 font-semibold">Pillar Specs</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif text-luxury-charcoal tracking-tight leading-tight">
              {details.title}
            </h3>

            <p className="text-xs sm:text-sm font-serif italic text-gold-600">
              "{details.tagline}"
            </p>

            <p className="text-xs sm:text-sm text-gray-600 font-sans leading-relaxed">
              {details.about}
            </p>

            {/* Starting price block */}
            <div className="flex items-center space-x-2 py-2 border-y border-gold-200/30">
              <DollarSign className="h-4 w-4 text-gold-500" />
              <span className="text-[11px] font-sans uppercase tracking-widest font-bold text-luxury-charcoal">
                INVESTMENT RANGE: {details.startingAt}
              </span>
            </div>

            {/* Features checkmarks list */}
            <ul className="space-y-2 pt-2">
              {details.features.map((feat, i) => (
                <li key={i} className="flex items-start text-xs text-gray-500 font-sans">
                  <CheckCircle className="h-3.5 w-3.5 text-gold-400 mr-2.5 mt-0.5 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {/* Interactive Tool Button CTA */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <button
                id={`pillar-customize-${details.customizerId}`}
                onClick={() => onNavigateToCustomizer(details.customizerId)}
                className="flex items-center justify-center space-x-2 px-5 py-3 bg-luxury-charcoal text-luxury-white hover:bg-gold-500 hover:text-luxury-charcoal transition-colors text-xs font-sans font-bold tracking-widest uppercase rounded-sm shadow-md cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-gold-300" />
                <span>{details.customizerHint}</span>
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </button>
            </div>

          </div>

          {/* Right Column "How it works" and Highlight Portfolio products */}
          <div className="lg:col-span-7 bg-luxury-white p-6 sm:p-10 border border-gold-200/30 rounded-sm shadow-lg">
            
            {/* Step Sequence Timeline */}
            <div className="mb-8">
              <h4 className="text-xs font-sans tracking-widest uppercase font-bold text-luxury-charcoal mb-5 pb-2 border-b border-gold-100">
                Design & Setup Timeline
              </h4>
              <div className="space-y-4">
                {details.steps.map((st, sIdx) => (
                  <div key={sIdx} className="flex items-baseline space-x-4 border-l-2 border-[#C5A059]/30 pl-4 py-1">
                    <span className="text-[#C5A059] font-serif italic text-xl font-bold shrink-0">
                      0{sIdx + 1}
                    </span>
                    <p className="text-xs text-gray-600 font-sans font-medium leading-relaxed">{st}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Representative Sample Products Box */}
            <div>
              <h4 className="text-xs font-sans tracking-widest uppercase font-bold text-luxury-charcoal mb-4">
                Recommended Samples & Materials Swatches
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filterProductsForPillar(activePillar).map((prod) => (
                  <div 
                    key={prod.id} 
                    className="p-3 bg-luxury-cream border border-gold-200/20 rounded-sm flex items-start space-x-3 hover:border-gold-300/60 transition-colors"
                  >
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
                      className="h-14 w-14 object-cover rounded-sm border border-gold-100 shrink-0" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="text-[11px] font-serif font-bold text-luxury-charcoal truncate">{prod.name}</h5>
                      <p className="text-[10px] text-gold-600 font-sans mt-0.5">${prod.price}</p>
                      <button
                        onClick={() => onAddToCart(prod)}
                        className="text-[9px] font-sans uppercase tracking-widest text-luxury-charcoal hover:text-gold-500 font-bold mt-2 flex items-center block transition-colors"
                      >
                        Order Sample Kit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
