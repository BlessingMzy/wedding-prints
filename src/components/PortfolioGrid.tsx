import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Filter, X, Grid, Heart, Sparkles, MapPin, Tag, ArrowRight } from "lucide-react";
import { PortfolioItem } from "../types";
import { PORTFOLIO } from "../data";

interface PortfolioGridProps {
  onSelectInspiredSpecs: (specs: { 
    type: string; 
    details: string; 
    estimatedCost: number;
    specsObj: any;
  }) => void;
}

export default function PortfolioGrid({ onSelectInspiredSpecs }: PortfolioGridProps) {
  // Filters
  const [selectedStyle, setSelectedStyle] = useState<string>("All");
  const [selectedType, setSelectedType] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(null);

  // Filter logic
  const filteredPortfolio = PORTFOLIO.filter((item) => {
    const styleMatch = selectedStyle === "All" || item.style === selectedStyle;
    const typeMatch = selectedType === "All" || item.type === selectedType || (selectedType === "Ensemble" && item.type === "Full Ensemble");
    return styleMatch && typeMatch;
  });

  const stylesList = ["All", "Classical Elegance", "Modern Minimalist", "Opulent Glamour", "Enchanted Forest", "Contemporary Gold"];
  const typesList = ["All", "Paper Good", "Acrylics", "Dancefloor", "Wallpaper Backdrop", "Ensemble"];

  const triggerInspiredQuote = (proj: PortfolioItem) => {
    onSelectInspiredSpecs({
      type: `${proj.type} Inspired Setup`,
      estimatedCost: proj.type === "Full Ensemble" ? 4900 : proj.type === "Dancefloor" ? 1500 : 850,
      details: `Curated inspiration based on the majestic "${proj.title}" wedding at ${proj.venue}. Style palette prefers: ${proj.colorNames.join(", ")}. Included items preferred: ${proj.productsUsed.join(", ")}.`,
      specsObj: { floorStyle: "crest", floorBg: proj.colorPalette[0], floorMonoColor: proj.colorPalette[1] || "#CA9F5D" }
    });
    setActiveProject(null);
  };

  return (
    <div id="portfolio-grid-comp" className="bg-luxury-cream py-16 sm:py-24 border-t border-gold-200/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-sans tracking-[0.25em] text-gold-600 uppercase font-semibold">Bespoke Galleries</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-luxury-charcoal mt-2">
              Curated Celebration Canvas Stories
            </h2>
            <p className="text-xs text-gray-400 font-sans mt-1">Explore real commissions featuring custom dancefloors, grand displays, and paper goods.</p>
          </div>

          {/* Core summary specs counts */}
          <div className="mt-4 md:mt-0 px-4 py-2 bg-gold-50 border border-gold-200/50 rounded-sm">
            <span className="text-[10px] font-sans uppercase text-gold-700 font-bold tracking-wider">
              DISPLAYING {filteredPortfolio.length} LUXURY COMMISSION SHOTS
            </span>
          </div>
        </div>

        {/* Advanced Filter Rail */}
        <div className="bg-luxury-white p-6 border border-gold-200/30 rounded-sm mb-10 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-gold-600 pb-2 border-b border-gold-100">
            <Filter className="h-4 w-4" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest">Filter Commission Portfolios</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Style Filters */}
            <div>
              <span className="block text-[9px] font-sans uppercase font-bold text-gray-400 mb-2">Wedding Theme Style</span>
              <div className="flex flex-wrap gap-1.5">
                {stylesList.map((st) => (
                  <button
                    key={st}
                    onClick={() => setSelectedStyle(st)}
                    className={`px-3 py-1.5 text-[10px] font-sans uppercase border rounded-xs transition-colors ${
                      selectedStyle === st ? "bg-luxury-charcoal text-luxury-white border-luxury-charcoal font-bold" : "border-gray-200 text-gray-500 hover:border-gold-300"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Type Filters */}
            <div>
              <span className="block text-[9px] font-sans uppercase font-bold text-gray-400 mb-2">Product Installation Category</span>
              <div className="flex flex-wrap gap-1.5">
                {typesList.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedType(t)}
                    className={`px-3 py-1.5 text-[10px] font-sans uppercase border rounded-xs transition-colors ${
                      selectedType === t ? "bg-luxury-charcoal text-luxury-white border-luxury-charcoal font-bold" : "border-gray-200 text-gray-500 hover:border-gold-300"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Gallery Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredPortfolio.map((item) => (
              <motion.div
                layout
                id={`portfolio-item-card-${item.id}`}
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => setActiveProject(item)}
                className="bg-luxury-white border border-gold-200/20 rounder-sm overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                {/* Image Wrap */}
                <div className="relative aspect-[3/2] overflow-hidden bg-gray-100">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/35 transition-all duration-500 z-10" />
                  <img
                    src={item.heroImage}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category Pill Tag */}
                  <span className="absolute top-3 left-3 bg-luxury-white/90 backdrop-blur-xs text-[9px] font-sans font-bold uppercase tracking-widest text-gold-700 px-2.5 py-1 z-20 shadow-xs border border-gold-200/30">
                    {item.type}
                  </span>
                </div>

                {/* Content card info */}
                <div className="p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-sans uppercase tracking-[0.15em] text-gray-400 font-bold">{item.style}</span>
                    <span className="flex items-center text-[9px] font-sans text-gray-400"><MapPin className="h-3 w-3 mr-0.5 text-gold-500" /> {item.venue.split(",")[0]}</span>
                  </div>
                  
                  <h4 className="text-base font-serif font-bold text-luxury-charcoal group-hover:text-gold-600 transition-colors line-clamp-1">{item.title}</h4>
                  <p className="text-[11px] text-gray-500 font-sans line-clamp-2">Couple: {item.couple}. {item.description}</p>
                  
                  {/* Compact Color Palette Dots bar */}
                  <div className="flex justify-between items-center pt-3 border-t border-gold-100">
                    <div className="flex space-x-1">
                      {item.colorPalette.map((col, cIdx) => (
                        <div 
                          key={cIdx} 
                          className="h-3 w-3 rounded-full border border-gray-200" 
                          style={{ backgroundColor: col }}
                          title={item.colorNames[cIdx]}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-gold-600 flex items-center group-hover:translate-x-1 transition-transform">
                      View details <ArrowRight className="h-3 w-3 ml-1" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty status */}
        {filteredPortfolio.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <span className="text-base font-serif">No custom commissions match your filters</span>
            <p className="text-xs font-sans mt-0.5">Try toggling a broader design theme style or installation option.</p>
          </div>
        )}

        {/* Portfolio Item Detail Display Drawer (AnimatePresence) */}
        <AnimatePresence>
          {activeProject && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveProject(null)}
                className="fixed inset-0 bg-[#000] z-50 cursor-pointer"
              />
              {/* Main Panel Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="fixed inset-4 sm:inset-12 lg:inset-y-16 lg:inset-x-40 bg-luxury-cream border border-gold-300/40 z-50 rounded-sm shadow-2xl overflow-y-auto p-6 sm:p-12 flex flex-col justify-between"
              >
                <div>
                  {/* Tray Header */}
                  <div className="flex justify-between items-start pb-6 border-b border-gold-200/30 mb-8">
                    <div>
                      <span className="text-[10px] font-sans uppercase tracking-widest text-gold-600 font-bold bg-gold-50 px-2 py-0.5">{activeProject.style} Theme</span>
                      <h3 className="text-2xl sm:text-3xl font-serif font-bold text-luxury-charcoal mt-1.5">{activeProject.title}</h3>
                      <p className="text-xs font-serif text-gray-500 mt-0.5">{activeProject.couple} — Married at {activeProject.venue}</p>
                    </div>
                    <button 
                      onClick={() => setActiveProject(null)}
                      className="p-2 border border-gray-250 hover:border-luxury-charcoal rounded-full"
                      aria-label="Close Project View"
                    >
                      <X className="h-5 w-5 text-gray-500" />
                    </button>
                  </div>

                  {/* Body columns */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <img 
                        src={activeProject.heroImage} 
                        alt="Hero Detail" 
                        className="w-full aspect-[4/3] object-cover rounded-sm border border-gold-100" 
                        referrerPolicy="no-referrer"
                      />
                      {/* Secondary previews thumbnails */}
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        {activeProject.detailImages.map((dimg, i) => (
                          <img 
                            key={i} 
                            src={dimg} 
                            alt={`Detail ${i}`} 
                            className="w-full aspect-square object-cover rounded-sm border border-gold-100" 
                            referrerPolicy="no-referrer"
                          />
                        ))}
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xs font-sans uppercase tracking-widest font-extrabold text-gold-700 mb-2">The Commission Narrative</h4>
                        <p className="text-xs sm:text-sm text-gray-600 font-sans leading-relaxed">{activeProject.description}</p>
                      </div>

                      {/* Items utilized list */}
                      <div>
                        <h4 className="text-xs font-sans uppercase tracking-widest font-extrabold text-gold-700 mb-2">Bespoke Touchpoints Crafted</h4>
                        <div className="flex flex-wrap gap-2">
                          {activeProject.productsUsed.map((prod, i) => (
                            <span 
                              key={i} 
                              className="text-[10px] font-sans uppercase tracking-wide bg-luxury-white border border-gold-200/40 text-luxury-charcoal px-3 py-1 rounded-sm"
                            >
                              {prod}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Unified Color Palette explanation */}
                      <div>
                        <h4 className="text-xs font-sans uppercase tracking-widest font-extrabold text-gold-700 mb-2">Studio Color Formula</h4>
                        <div className="grid grid-cols-2 gap-3 bg-luxury-white p-4 border border-gold-250 rounded-sm">
                          {activeProject.colorPalette.map((col, i) => (
                            <div key={i} className="flex items-center space-x-2">
                              <div className="h-5 w-5 rounded-full border border-gray-300" style={{ backgroundColor: col }} />
                              <span className="text-[11px] font-sans font-medium text-gray-600 uppercase">{activeProject.colorNames[i]}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

                {/* Submitting context action */}
                <div className="border-t border-gold-200/30 pt-6 mt-10 flex flex-col sm:flex-row justify-between items-center bg-gold-50/50 p-6 rounded-sm border border-gold-200">
                  <div>
                    <h4 className="text-xs font-sans uppercase tracking-widest font-bold text-gold-700">Adore Audrey & Alexander's luxurious setup?</h4>
                    <p className="text-[11px] text-gray-500 font-sans mt-0.5">Let our studio handlers clone this exact palette & installation profile for your wedding.</p>
                  </div>
                  <button
                    onClick={() => triggerInspiredQuote(activeProject)}
                    className="mt-4 sm:mt-0 flex items-center space-x-2 px-6 py-3 bg-luxury-charcoal hover:bg-gold-500 text-luxury-white hover:text-luxury-charcoal transition-colors text-xs font-sans font-bold tracking-widest uppercase rounded-sm cursor-pointer shadow-lg"
                  >
                    <Sparkles className="h-4 w-4 text-gold-300" />
                    <span>Incorporate Draft in Quote</span>
                  </button>
                </div>

              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
