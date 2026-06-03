import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Check, Star, ShieldCheck, Mail, ArrowUpRight, HelpCircle } from "lucide-react";
import { PackagePreset, FAQItem } from "../types";
import { PACKAGES, FAQS } from "../data";

interface InvestmentFaqProps {
  onSelectPackageQuote: (specs: { 
    type: string; 
    details: string; 
    estimatedCost: number;
    specsObj: any;
  }) => void;
}

export default function InvestmentFaq({ onSelectPackageQuote }: InvestmentFaqProps) {
  const [openFaqQuestion, setOpenFaqQuestion] = useState<string | null>(FAQS[0]?.question || null);

  const initiatePackageSetup = (pkg: PackagePreset) => {
    onSelectPackageQuote({
      type: `${pkg.name} Package Curated Selection`,
      estimatedCost: pkg.startingPrice,
      details: `Selected base package setup blueprint: ${pkg.name}. Highlights of inclusions: ${pkg.includes.join(", ")}. Standard production timelines apply.`,
      specsObj: { floorStyle: "crest", floorSize: "20x20", names: "Audrey & Alexander" }
    });
  };

  return (
    <div id="investment-faq-section" className="bg-luxury-cream py-16 sm:py-24 border-t border-gold-200/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-sans tracking-[0.25em] text-gold-600 uppercase font-semibold text-center block">Clear Transparency</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-luxury-charcoal mt-2 mb-4">
            Curated Packages & Studio FAQs
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans">
            Review base package structures or read comprehensive answers regarding site installation, vector monogram handoffs, print plate proof revisions timelines, and courier logistics.
          </p>
        </div>

        {/* 1. Curated Packages Grid Comparison cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {PACKAGES.map((pkg) => {
            const isCouture = pkg.id === "package_couture";
            return (
              <div 
                id={`package-preset-card-${pkg.id}`}
                key={pkg.id}
                className={`bg-luxury-white border rounded-sm overflow-hidden flex flex-col justify-between shadow-md relative ${
                  isCouture ? "border-gold-500 shadow-xl ring-1 ring-gold-400" : "border-gold-200/25"
                }`}
              >
                {/* Popular highlight pill */}
                {isCouture && (
                  <span className="absolute top-4 right-4 bg-gold-400 text-luxury-white text-[8px] font-sans font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-sm">
                    Most Commissioned
                  </span>
                )}

                <div className="p-6 sm:p-8 space-y-4">
                  <div>
                    <span className="text-[9px] font-sans uppercase font-bold text-gray-400 block mb-1">Standard preset</span>
                    <h4 className="text-lg font-serif font-bold text-luxury-charcoal">{pkg.name}</h4>
                    <p className="text-[11px] text-gray-500 font-sans leading-relaxed mt-1">{pkg.subtitle}</p>
                  </div>

                  <div className="border-y border-gold-100 py-4 flex items-baseline">
                    <span className="text-xs font-sans text-gray-500 uppercase tracking-wider mr-1">from</span>
                    <span className="text-3xl font-serif font-extrabold text-luxury-charcoal">${pkg.startingPrice.toLocaleString()}</span>
                    <span className="text-xs font-sans text-gray-450 ml-1">USD</span>
                  </div>

                  <div className="space-y-2 pt-2">
                    <span className="block text-[9px] font-sans uppercase font-bold text-gray-450 tracking-wider mb-2">Package Inclusions:</span>
                    {pkg.includes.map((inc, i) => (
                      <div key={i} className="flex items-start text-xs text-gray-600 font-sans">
                        <Check className="h-4 w-4 text-gold-500 mr-2 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>

                </div>

                <div className="p-6 pt-0 mt-4">
                  <button
                    onClick={() => initiatePackageSetup(pkg)}
                    className={`w-full py-2.5 text-xs font-sans font-bold tracking-widest uppercase transition-all rounded-sm cursor-pointer border text-center ${
                      isCouture 
                        ? "bg-luxury-charcoal hover:bg-gold-500 text-luxury-white hover:text-luxury-charcoal border-luxury-charcoal" 
                        : "border-gold-400 hover:bg-gold-50 text-gold-600"
                    }`}
                  >
                    Select baseline config
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 2. Structured FAQ List Drawer Accordions */}
        <div className="max-w-4xl mx-auto space-y-12">
          
          <div className="text-center">
            <span className="text-xs font-sans tracking-[0.25em] text-gold-600 uppercase font-bold flex items-center justify-center">
              <HelpCircle className="h-4 w-4 mr-1 text-gold-500 animate-bounce" /> Frequently Asked Questions
            </span>
          </div>

          <div className="space-y-4">
            {FAQS.map((fItem) => {
              const isOpen = openFaqQuestion === fItem.question;
              return (
                <div 
                  key={fItem.question}
                  className="bg-luxury-white border border-gold-200/20 rounded-sm overflow-hidden"
                >
                  {/* Title Toggle bar */}
                  <div 
                    onClick={() => setOpenFaqQuestion(isOpen ? null : fItem.question)}
                    className="p-5 flex justify-between items-center cursor-pointer select-none"
                  >
                    <span className="text-sm font-serif font-bold text-luxury-charcoal pr-4">
                      {fItem.question}
                    </span>
                    <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-gold-600" : ""}`} />
                  </div>

                  {/* Body slide panels */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="border-t border-gold-100 bg-gold-50/10"
                      >
                        <div className="p-5 text-xs sm:text-sm text-gray-500 font-sans leading-relaxed">
                          {fItem.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
}
