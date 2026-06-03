import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, Layers, FileText, Camera, Footprints, ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSliderProps {
  onExplorePillar: (pillar: string) => void;
  onNavigate: (view: string) => void;
}

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1600",
    title: "Experiential & Décor",
    tagline: "Your Monogram, Underlit in Champagne Brasses.",
    description: "The first dance captured on our hand-finished high-gloss white wrap floor with dual centered gold serif crests.",
    pillarId: "experience",
    buttonText: "Design Your Dancefloor",
  },
  {
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1600",
    title: "Paper & Digital Suite",
    tagline: "Unveiling Gilded Blind-Letterpress Letters.",
    description: "Experience heavy-gauge cream cotton stocks, deckled edges, transparent tracing overlays, and custom wax enclosures.",
    pillarId: "paper",
    buttonText: "Explore Invitation Suites",
  },
  {
    image: "https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&q=80&w=1600",
    title: "Photo & Display",
    tagline: "Museum-Grade Floating Acrylic Galleries.",
    description: "From curved glass escort boards to polished plexiglas directories with architectural brass standoff fixtures.",
    pillarId: "photo",
    buttonText: "Configure Displays",
  },
  {
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1600",
    title: "Luxury Backdrop Murals",
    tagline: "Woven Linen Canvas Photo Environments.",
    description: "Provide interactive physical photobooths wrapped in customized textured floral art canvases.",
    pillarId: "experience",
    buttonText: "Visualize Backdrops",
  },
];

export default function HeroSlider({ onExplorePillar, onNavigate }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <div id="homepage-hero-slider-container" className="relative h-[85vh] sm:h-[90vh] w-full overflow-hidden bg-[#0a0a0a]">
      
      {/* Slider Fades */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.85, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 z-10" />
          <img
            src={HERO_SLIDES[activeIndex].image}
            alt={HERO_SLIDES[activeIndex].title}
            className="w-full h-full object-cover select-none"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      {/* Floating Monogram Accent in backdrop (High-end aesthetic touch) */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 z-20 pointer-events-none opacity-40">
        <div className="border border-gold-300/30 rounded-full w-24 h-24 flex items-center justify-center animate-[spin_50s_linear_infinite]">
          <span className="font-serif text-[10px] uppercase tracking-[0.4em] text-gold-300">EST • 2026</span>
        </div>
      </div>

      {/* Content Inner Wrap */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end max-w-7xl mx-auto px-4 sm:px-20 pb-16 sm:pb-32">
        <div className="max-w-5xl text-left">
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            key={`tag-${activeIndex}`}
            className="text-[11px] sm:text-xs font-sans font-bold uppercase tracking-[0.35em] text-[#C5A059]"
          >
            {HERO_SLIDES[activeIndex].title}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            key={`title-${activeIndex}`}
            className="text-4xl sm:text-7xl lg:text-[100px] font-serif text-white italic leading-[1.0] tracking-tight mt-4 mb-6 font-light select-none"
          >
            {HERO_SLIDES[activeIndex].tagline.split(" ").map((word, wIdx) => {
              const isEven = wIdx % 2 === 0;
              return (
                <span key={wIdx} className={isEven ? "not-italic font-bold" : "italic mr-2 sm:mr-3 inline-block"}>
                  {word}{" "}
                </span>
              );
            })}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            key={`desc-${activeIndex}`}
            className="text-xs sm:text-[15px] sm:leading-relaxed text-gray-300 font-light font-sans max-w-xl mb-10 tracking-wide"
          >
            {HERO_SLIDES[activeIndex].description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            key={`btn-wrapper-${activeIndex}`}
            className="flex flex-wrap gap-5"
          >
            <button
              onClick={() => onExplorePillar(HERO_SLIDES[activeIndex].pillarId)}
              className="bg-[#C5A059] text-white px-8 py-4 uppercase text-xs tracking-widest font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all rounded-none cursor-pointer flex items-center space-x-2"
            >
              <span>{HERO_SLIDES[activeIndex].buttonText}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate("customizers")}
              className="border-2 border-[#C5A059] text-[#C5A059] px-8 py-4 uppercase text-xs tracking-widest font-bold hover:bg-[#C5A059] hover:text-white hover:scale-[1.02] active:scale-[0.98] transition-all rounded-none cursor-pointer flex items-center space-x-2 bg-transparent"
            >
              <Sparkles className="h-4 w-4" />
              <span>Enter Design Studio</span>
            </button>
          </motion.div>

        </div>
      </div>

      {/* Slide Navigation Buttons */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 border border-luxury-white/20 rounded-full hover:bg-luxury-white/10 text-luxury-white transition-opacity hidden sm:block"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 border border-luxury-white/20 rounded-full hover:bg-luxury-white/10 text-luxury-white transition-opacity hidden sm:block"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Progress Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`h-1.5 transition-all duration-500 rounded-full ${
              activeIndex === index ? "w-8 bg-gold-400" : "w-2 bg-luxury-white/40 hover:bg-luxury-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

    </div>
  );
}
