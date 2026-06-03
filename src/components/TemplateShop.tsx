import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart, Star, Check, Sparkles, Sliders, Play, AlertCircle, ShieldCheck, Mail, ArrowUpRight } from "lucide-react";
import { Product } from "../types";
import { PRODUCTS } from "../data";

interface TemplateShopProps {
  onAddToCart: (product: Product) => void;
  onNavigateToCustomizer: (customizerId: string) => void;
}

export default function TemplateShop({ onAddToCart, onNavigateToCustomizer }: TemplateShopProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Proof Approval state sandbox
  const [proofAuthorizer, setProofAuthorizer] = useState("Camille & Marcus");
  const [proofState, setProofState] = useState<"review" | "approved">("review");
  const [userWordingInput, setUserWordingInput] = useState("Olivia & Ethan await your warm attendance...");

  const filteredProducts = PRODUCTS.filter((item) => {
    return activeCategory === "all" || item.category === activeCategory;
  });

  const categories = [
    { id: "all", label: "All Items" },
    { id: "templates", label: "Paper Templates" },
    { id: "samples", label: "Physical Sample Kits" },
    { id: "packages", label: "Curated Packages" }
  ];

  return (
    <div id="templates-ecom-shop-anchor" className="bg-luxury-cream py-16 sm:py-24 border-t border-gold-200/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-sans tracking-[0.25em] text-gold-600 uppercase font-semibold">Exquisite Materials Store</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-luxury-charcoal mt-2 mb-4">
            Order Sample Kits & Select Base Templates
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans">
            Touch our heavy deckled cotton papers, select baseline invitation formats, or utilize our virtual sandbox proofing portal to approve drafts securely.
          </p>
        </div>

        {/* Categories togglers */}
        <div className="flex justify-center mb-10 border-b border-gold-200/20 pb-4">
          <div className="flex space-x-2 sm:space-x-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-[10px] sm:text-xs font-sans font-bold tracking-widest uppercase transition-all duration-300 relative ${
                  activeCategory === cat.id ? "text-gold-500 font-bold" : "text-gray-400 hover:text-luxury-charcoal"
                }`}
              >
                {cat.label}
                {activeCategory === cat.id && (
                  <motion.div layoutId="shopActiveUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-400" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Main Grid Layout - Left Column Store Catalog, Right Column Digital Proof approve sandbox */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Catalog Column */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredProducts.map((p) => (
              <div 
                id={`product-card-${p.id}`}
                key={p.id} 
                className="bg-luxury-white border border-gold-200/20 rounded-sm overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300 group"
              >
                <div>
                  {/* Photo Frame */}
                  <div className="relative aspect-[4/3] bg-gray-55 overflow-hidden">
                    <img 
                      src={p.image} 
                      alt={p.name} 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 right-3 bg-gold-400 text-luxury-white text-[9px] font-sans font-bold px-2 py-0.5 uppercase tracking-widest rounded-xs">
                      {p.category}
                    </span>
                  </div>

                  {/* Body textual */}
                  <div className="p-5 space-y-2">
                    <h4 className="text-base font-serif font-bold text-luxury-charcoal line-clamp-1">{p.name}</h4>
                    <p className="text-[11px] text-gray-500 font-sans line-clamp-2 leading-relaxed">{p.description}</p>
                    <p className="text-sm font-sans font-bold text-luxury-charcoal mt-2">${p.price.toLocaleString()}</p>
                  </div>
                </div>

                {/* Foot actions */}
                <div className="p-5 pt-0 grid grid-cols-2 gap-2 border-t border-gold-50/50 mt-4">
                  <button
                    onClick={() => onAddToCart(p)}
                    className="flex items-center justify-center space-x-1 py-2 border border-luxury-charcoal text-luxury-charcoal hover:bg-luxury-cream text-[10px] font-sans font-semibold uppercase tracking-widest rounded-xs cursor-pointer"
                  >
                    <ShoppingCart className="h-3 w-3" />
                    <span>Purchase/Add</span>
                  </button>
                  {p.hasCustomizer ? (
                    <button
                      onClick={() => onNavigateToCustomizer(p.id.includes("traditional") ? "invitation" : "acrylic")}
                      className="flex items-center justify-center space-x-1 py-2 bg-luxury-charcoal text-luxury-white hover:bg-gold-500 hover:text-luxury-charcoal text-[10px] font-sans font-semibold uppercase tracking-widest rounded-xs cursor-pointer"
                    >
                      <Sliders className="h-3 w-3" />
                      <span>Customize</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setSelectedProduct(p)}
                      className="flex items-center justify-center space-x-1 py-1.5 border border-gold-250 text-gold-600 hover:bg-gold-50 text-[10px] font-sans uppercase tracking-widest rounded-xs cursor-pointer"
                    >
                      <span>Inquire specs</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Digital Proof Approval Sandbox (Right) */}
          <div className="lg:col-span-4 bg-luxury-white border border-gold-200/30 p-6 sm:p-8 rounded-sm shadow-md flex flex-col justify-between">
            <div className="space-y-6">
              
              <div className="border-b border-gold-100 pb-3">
                <span className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-gold-700 flex items-center">
                  <Sparkles className="h-3.5 w-3.5 mr-1 text-gold-500 animate-spin" /> Live Proofing Portal
                </span>
                <h3 className="text-base font-serif font-bold text-luxury-charcoal mt-1">Digital Client Proof Sandbox</h3>
                <p className="text-[10px] text-gray-400 font-sans mt-0.5">Simulate actual draft revisions workflow here.</p>
              </div>

              {/* Simulated Invitation proof block */}
              <div className="border border-dashed border-gold-300 p-6 bg-gold-50/10 text-center relative overflow-hidden">
                
                {/* Approved watermark stamp overlay */}
                {proofState === "approved" && (
                  <motion.div 
                    initial={{ scale: 2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.85 }}
                    className="absolute inset-0 m-auto h-20 w-44 rounded-sm border-2 border-dashed border-emerald-600 text-emerald-600 flex flex-col justify-center items-center rotate-[-12deg] bg-luxury-white/95 z-20 pointer-events-none"
                  >
                    <span className="text-xs font-sans font-bold tracking-[0.25em] uppercase">APPROVED</span>
                    <span className="text-[7px] font-serif uppercase tracking-widest mt-0.5">READY FOR PRODUCTION</span>
                  </motion.div>
                )}

                <span className="text-[7px] font-sans tracking-widest uppercase text-gray-450 block mb-2">DIGITAL PROOF CARD DRAFT</span>
                <h4 className="text-xs font-serif font-bold text-luxury-charcoal">{proofAuthorizer}</h4>
                <p className="text-[8px] font-sans text-gold-500 uppercase tracking-widest mt-1">Nuptials layout</p>
                
                <div className="mt-4 pt-3 border-t border-gold-100 max-h-36 overflow-y-auto">
                  <p className="text-[10px] text-gray-500 font-serif leading-relaxed italic">
                    "{userWordingInput}"
                  </p>
                </div>
              </div>

              {/* Config fields for proof */}
              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-[9px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-1">Testing names initials</label>
                  <input 
                    type="text"
                    value={proofAuthorizer}
                    onChange={(e) => setProofAuthorizer(e.target.value)}
                    className="w-full text-[11px] font-serif bg-luxury-cream border border-gold-200/30 p-2 rounded-sm focus:outline-none focus:border-gold-400 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-1">Proof wording card mockups</label>
                  <textarea 
                    rows={2}
                    value={userWordingInput}
                    onChange={(e) => setUserWordingInput(e.target.value)}
                    className="w-full text-[10px] font-sans bg-luxury-cream border border-gold-200/30 p-2 rounded-sm focus:outline-none focus:border-gold-400"
                  />
                </div>

                {/* Toggle Approve state */}
                <div className="flex justify-between items-center py-2 bg-luxury-cream p-2 border border-gold-200/10 rounded-sm">
                  <div>
                    <span className="text-[9px] font-sans uppercase font-bold text-gray-400 block">Signoff status</span>
                    <span className="text-[10px] font-sans font-semibold text-luxury-charcoal uppercase">
                      {proofState === "approved" ? "Approved & Cast" : "Under review"}
                    </span>
                  </div>
                  <div className="flex space-x-1.5">
                    <button
                      onClick={() => setProofState("review")}
                      className={`px-2 py-1 text-[9px] font-sans uppercase border ${
                        proofState === "review" ? "bg-luxury-charcoal text-luxury-white border-luxury-charcoal" : "bg-white text-gray-500 hover:border-gold-300"
                      }`}
                    >
                      Re-review
                    </button>
                    <button
                      onClick={() => setProofState("approved")}
                      className={`px-2 py-1 text-[9px] font-sans uppercase border ${
                        proofState === "approved" ? "bg-emerald-600 text-luxury-white border-emerald-600" : "bg-white text-gray-500 hover:border-gold-300"
                      }`}
                    >
                      Seal Approve
                    </button>
                  </div>
                </div>

              </div>

            </div>

            <div className="pt-6 border-t border-gold-150 mt-8 space-y-2">
              <div className="flex items-start space-x-2 bg-gold-50 p-3.5 border border-gold-200/50 rounded-sm">
                <AlertCircle className="h-4 w-4 text-gold-500 shrink-0 mt-0.5 animate-pulse" />
                <p className="text-[9px] text-gray-500 font-sans leading-relaxed">
                  Every commissioned paper or wrap project is assigned to a physical studio design artist who coordinates revision drafts here prior to physical printing plates fabrication.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Product Spec Detail modal popup (AnimatePresence) */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-[#000] z-50 cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed right-4 bottom-4 left-4 sm:max-w-md sm:m-auto top-12 bg-luxury-cream border border-gold-250 z-50 p-6 shadow-2xl rounded-sm flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex justify-between items-center pb-3 border-b border-gold-200 mb-4">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-gold-600">Product specifications Ledger</span>
                  <button onClick={() => setSelectedProduct(null)} className="p-1.5 text-gray-400 hover:text-luxury-charcoal">
                    <Check className="h-4 w-4 text-emerald-600" />
                  </button>
                </div>

                <div className="text-center mb-6">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name} 
                    className="h-44 w-full object-cover rounded-sm border border-gold-100" 
                    referrerPolicy="no-referrer"
                  />
                  <h4 className="text-lg font-serif font-bold text-luxury-charcoal mt-3">{selectedProduct.name}</h4>
                  <p className="text-xs text-gray-500 font-sans mt-0.5">{selectedProduct.category} category</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-sans font-bold uppercase text-gray-400 block mb-1">Tactile Insets Included</span>
                    <ul className="space-y-1.5 pl-1">
                      {selectedProduct.features.map((ft, i) => (
                        <li key={i} className="text-xs text-gray-600 font-sans flex items-start">
                          <Check className="h-3.5 w-3.5 text-gold-500 mr-2 shrink-0 mt-0.5" />
                          <span>{ft}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-t border-gold-200/50 pt-4 mt-6">
                <button
                  onClick={() => {
                    onAddToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="w-full py-2.5 bg-luxury-charcoal hover:bg-gold-500 hover:text-luxury-charcoal text-luxury-white text-xs font-sans uppercase font-bold tracking-widest transition-all rounded-sm text-center cursor-pointer"
                >
                  Confirm Specifications & Add
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
