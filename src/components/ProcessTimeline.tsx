import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Coffee, Layers, RefreshCw, Printer, Truck, ChevronDown, CheckCircle, Sparkles } from "lucide-react";

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState<number | null>(0);

  const steps = [
    {
      title: "01. Discovery Consultation Call",
      icon: Coffee,
      subtitle: "30-Min Strategic Concept Audit",
      description: "We review your mood board, coordinate with your planner, and evaluate venue dimensions. This complimentary session outlines the structural blueprint.",
      details: [
        "Aesthetic compatibility analysis",
        "Venue footprint and sizing checklist",
        "Initial material options recommendation",
        "Custom master proposal blueprint generation"
      ]
    },
    {
      title: "02. Premium Design Proposal",
      icon: Layers,
      subtitle: "3 Structural Concepts Presented",
      description: "We cast your unique monogram in three contrasting classic serif and calligraphic styles, overlaying mock layouts on simulated ballroom floors.",
      details: [
        "Vector high-definition layout options",
        "Simulated 3D Perspective mockup images",
        "Individual paper suite typography proofing grids",
        "Transparent price worksheets for item select"
      ]
    },
    {
      title: "03. Revisions & Refinements",
      icon: RefreshCw,
      subtitle: "Securing Digital Approvals",
      description: "We revise card text, ink pigments, and floor radii back to back. Your lead planner reviews safety specs and seam offsets before final lock.",
      details: [
        "Up to 3 sets of meticulous revisions",
        "Full digital trace proofing workflow files",
        "Planner dimension verification",
        "Contract sign-off stamp protocol"
      ]
    },
    {
      title: "04. Artisan Hand-Production",
      icon: Printer,
      subtitle: "Plates Casting & Ink Setting",
      description: "We cast highweights tree-free cotton, set traditional brass plates, and run hot presses. Large vinyls are printed seamlessly on matte film.",
      details: [
        "600gsm cotton letterpress biting checks",
        "Dual-struck metallic heat sealing",
        "Gloss-laminate floor plate anti-slide coat checks",
        "Custom hand-painted deckles borders detail"
      ]
    },
    {
      title: "05. White-Glove Installation",
      icon: Truck,
      subtitle: "On-Site Delivery & Strike",
      description: "Our professional field crew travels on-site. We lay dancefloor overlays seamlessly, hoist heavy acrylic welcome arches, and level display backdrops.",
      details: [
        "Venue-coordinated load-in routing",
        "Professional seam sealers application",
        "Lighting-ready high-gloss polish reviews",
        "Post-reception safety dismantling & strike"
      ]
    }
  ];

  return (
    <div id="process-timeline-comp" className="bg-luxury-cream py-16 sm:py-24 border-t border-gold-200/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-sans tracking-[0.25em] text-gold-600 uppercase font-semibold">Our Signature Journey</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-luxury-charcoal mt-2 mb-4">
            The 5-Step Crafting Path
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans">
            We maintain rigid quality thresholds at every step of your creative journey—preserving design continuity from conceptual discovery calls all the way to white-glove site setup.
          </p>
        </div>

        {/* 5-Step Grid Vertical Timeline List */}
        <div className="space-y-4">
          {steps.map((st, sIdx) => {
            const Icon = st.icon;
            const isOpen = activeStep === sIdx;
            return (
              <div 
                key={sIdx}
                className={`bg-luxury-white border rounded-sm transition-all duration-300 overflow-hidden ${
                  isOpen ? "border-gold-400 shadow-xl" : "border-gold-200/20 hover:border-gold-300/40"
                }`}
              >
                {/* Accordion header wrapper */}
                <div 
                  onClick={() => setActiveStep(isOpen ? null : sIdx)}
                  className="p-6 flex justify-between items-center cursor-pointer select-none"
                >
                  <div className="flex items-center space-x-4">
                    <span className="h-10 w-10 bg-gold-50 border border-gold-300 text-gold-600 rounded-full flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-serif font-bold text-luxury-charcoal">{st.title}</h3>
                      <p className="text-[11px] font-sans text-gold-600 uppercase tracking-widest">{st.subtitle}</p>
                    </div>
                  </div>

                  <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-gold-600" : ""}`} />
                </div>

                {/* Animated content body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="border-t border-gold-100 bg-gold-50/10"
                    >
                      <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
                        {/* Summary description */}
                        <div className="md:col-span-7">
                          <p className="text-xs sm:text-sm text-gray-600 font-sans leading-relaxed mb-4">{st.description}</p>
                          <div className="flex space-x-2 items-center bg-gold-50 px-3 py-1.5 rounded-sm inline-flex mt-2 border border-gold-200/40">
                            <Sparkles className="h-3.5 w-3.5 text-gold-500" />
                            <span className="text-[9px] font-sans uppercase text-gold-700 tracking-wider font-semibold">Strict Creative Studio Standards Apply</span>
                          </div>
                        </div>

                        {/* Bullets items checklists */}
                        <div className="md:col-span-5 border-l border-gold-100 pl-0 md:pl-6 space-y-3">
                          <span className="block text-[9px] font-sans uppercase font-bold text-gray-450 tracking-widest mb-1">Deliverable Checklist:</span>
                          <div className="grid grid-cols-1 gap-2">
                            {st.details.map((dt, dIdx) => (
                              <div key={dIdx} className="flex items-start text-xs text-gray-500 font-sans">
                                <CheckCircle className="h-4 w-4 text-emerald-600 mr-2 shrink-0 mt-0.5" />
                                <span>{dt}</span>
                              </div>
                            ))}
                          </div>
                        </div>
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
  );
}
