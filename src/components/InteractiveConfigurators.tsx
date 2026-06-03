import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Footprints, Camera, FileText, Layout, ChevronRight, Check, Send, RotateCcw, Paintbrush, ArrowUpRight, HelpCircle, Loader2 } from "lucide-react";
import { Product } from "../types";

interface InteractiveConfiguratorsProps {
  initialTab?: string;
  onOpenQuoteWithSpecs: (specs: { 
    type: string; 
    details: string; 
    estimatedCost: number;
    specsObj: any;
  }) => void;
}

export default function InteractiveConfigurators({
  initialTab = "dancefloor",
  onOpenQuoteWithSpecs
}: InteractiveConfiguratorsProps) {
  const [activeTab, setActiveTab] = useState(initialTab);

  // --- COMMON SECTOR STATE ---
  const [names, setNames] = useState("Olivia & Ethan");
  const [weddingDate, setWeddingDate] = useState("October 16, 2026");
  const [venue, setVenue] = useState("The Grand Conservatory");

  // --- 1. DANCEFLOOR STATE ---
  const [floorStyle, setFloorStyle] = useState<"crest" | "initials" | "minimal">("crest");
  const [floorBg, setFloorBg] = useState("#FAF7F2"); // Cream
  const [floorMonoColor, setFloorMonoColor] = useState("#CA9F5D"); // Gold
  const [floorSize, setFloorSize] = useState<"16x16" | "20x20" | "24x24">("20x20");
  const [spotlightStrength, setSpotlightStrength] = useState(60);
  const [taglines, setTaglines] = useState<string[]>([]);
  const [selectedTagline, setSelectedTagline] = useState("Together is our favorite place to be");
  const [generatingTaglines, setGeneratingTaglines] = useState(false);

  // --- 2. WALLPAPER STATE ---
  const [wallPattern, setWallPattern] = useState<"damask" | "botanical" | "stripes" | "grid">("damask");
  const [wallBg, setWallBg] = useState("#F4ECDC"); // Sand
  const [wallForeground, setWallForeground] = useState("#9E7030"); // Gold-Ochre
  const [patternScale, setPatternScale] = useState(1);
  const [textOverlay, setTextOverlay] = useState("The Beginning of Forever");

  // --- 3. INVITATION STATE ---
  const [inviteTemplate, setInviteTemplate] = useState<"regency" | "minimal" | "gilded">("regency");
  const [cardPaperColor, setCardPaperColor] = useState("#FFFFFF");
  const [deckledEdges, setDeckledEdges] = useState(true);
  const [waxColor, setWaxColor] = useState("#C29341");
  const [inviteFont, setInviteFont] = useState("serif");
  const [draftingCopy, setDraftingCopy] = useState(false);
  const [aiDraftResults, setAiDraftResults] = useState<{ variationA: string; variationB: string } | null>(null);
  const [selectedDraft, setSelectedDraft] = useState<"A" | "B" | "default">("default");

  // --- 4. ACRYLIC STATE ---
  const [acrylicFinish, setAcrylicFinish] = useState<"clear" | "frosted" | "gold-mirror" | "ink-black">("frosted");
  const [acrylicSize, setAcrylicSize] = useState<"24x36" | "18x24" | "grand">("24x36");
  const [acrylicMount, setAcrylicMount] = useState<"standoffs" | "easel" | "chains">("standoffs");

  // AI copywriting endpoint fetch helpers
  const handleGenerateTaglines = async () => {
    if (!names) return;
    setGeneratingTaglines(true);
    try {
      const response = await fetch("/api/gemini/generate-wording", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "monogram", names }),
      });
      const resData = await response.json();
      if (resData.success && Array.isArray(resData.data)) {
        setTaglines(resData.data);
        if (resData.data.length > 0) {
          setSelectedTagline(resData.data[0]);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setGeneratingTaglines(false);
    }
  };

  const handleGenerateInvitationWording = async () => {
    if (!names) return;
    setDraftingCopy(true);
    try {
      const response = await fetch("/api/gemini/generate-wording", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "invitation",
          names,
          date: weddingDate,
          venue,
          tone: inviteTemplate === "minimal" ? "Modern & Sleek" : "Traditional & Poetic",
        }),
      });
      const resData = await response.json();
      if (resData.success && resData.data) {
        setAiDraftResults(resData.data);
        setSelectedDraft("A");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setDraftingCopy(false);
    }
  };

  // Pricing calculations
  const calculateDancefloorCost = () => {
    let base = 1500;
    if (floorSize === "16x16") base = 1200;
    if (floorSize === "24x24") base = 1950;
    if (floorStyle === "crest") base += 200;
    return base;
  };

  const calculateWallpaperCost = () => {
    return 800 + patternScale * 100;
  };

  const calculateInvitationCost = () => {
    let perSuites = 3.5;
    if (deckledEdges) perSuites += 0.8;
    if (inviteTemplate === "gilded") perSuites += 1.25;
    return Math.round(perSuites * 100); // Cost for 100
  };

  const calculateAcrylicCost = () => {
    let cost = 180;
    if (acrylicFinish === "gold-mirror") cost = 320;
    if (acrylicFinish === "ink-black") cost = 240;
    if (acrylicSize === "grand") cost += 150;
    if (acrylicMount === "standoffs") cost += 45;
    return cost;
  };

  const submitDancefloorQuote = () => {
    onOpenQuoteWithSpecs({
      type: "Dancefloor Wrapping Design",
      estimatedCost: calculateDancefloorCost(),
      details: `${floorSize}ft ${floorStyle} floor. Background color: ${floorBg}, Monogram text: "${names} — ${selectedTagline}". Reflective spotlight intensity: ${spotlightStrength}%.`,
      specsObj: { floorStyle, floorBg, floorMonoColor, floorSize, spotlightStrength, selectedTagline, names }
    });
  };

  const submitWallpaperQuote = () => {
    onOpenQuoteWithSpecs({
      type: "Custom Venue Wallpaper Backdrop",
      estimatedCost: calculateWallpaperCost(),
      details: `${wallPattern} pattern backdrop scaled to ${patternScale}x size. Colors: ${wallBg}/${wallForeground}. Banner phrase: "${textOverlay}".`,
      specsObj: { wallPattern, wallBg, wallForeground, patternScale, textOverlay }
    });
  };

  const submitInvitationQuote = () => {
    const activeText = selectedDraft === "A" && aiDraftResults ? aiDraftResults.variationA : selectedDraft === "B" && aiDraftResults ? aiDraftResults.variationB : "The honor of your presence is requested...";
    onOpenQuoteWithSpecs({
      type: "Bespoke Paper Invitation Suite",
      estimatedCost: calculateInvitationCost(),
      details: `Template Style: ${inviteTemplate}. Text layout: "${names}" with selected text pattern. Setup options: Deckled edge wraps: ${deckledEdges ? "Yes" : "No"}, wax seals color: ${waxColor}.`,
      specsObj: { inviteTemplate, cardPaperColor, deckledEdges, waxColor, inviteFont, activeText }
    });
  };

  const submitAcrylicQuote = () => {
    onOpenQuoteWithSpecs({
      type: "Acrylic Presentation Display",
      estimatedCost: calculateAcrylicCost(),
      details: `${acrylicSize} panel sized in ${acrylicFinish} plexiglas. Mounted via: ${acrylicMount} fittings. Personalized: "${names}".`,
      specsObj: { acrylicFinish, acrylicSize, acrylicMount, names }
    });
  };

  return (
    <div id="design-studio-master" className="bg-luxury-cream py-16 sm:py-24 border-t border-gold-200/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-sans tracking-[0.25em] text-gold-600 uppercase font-semibold">Artisan Playbox</span>
          <h2 className="text-2xl sm:text-4xl font-serif text-luxury-charcoal mt-2 mb-3">
            Interact with our 3D Design & Configurator Studio
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans">
            Input names, choose tactile details, compute live pricing tiers, and let our custom copywriter AI draft elegant monograms or wedding invitation wording instantaneously.
          </p>
        </div>

        {/* Global Wedding Metadata Form */}
        <div className="bg-luxury-white p-4 sm:p-6 border border-gold-200/30 rounded-sm mb-12 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-1.5">Couples Names</label>
            <input 
              type="text" 
              value={names} 
              onChange={(e) => setNames(e.target.value)} 
              className="w-full text-xs font-serif font-bold bg-luxury-cream border border-gold-200/40 p-2.5 rounded-sm focus:outline-none focus:border-gold-400"
            />
          </div>
          <div>
            <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-1.5">Wedding Date</label>
            <input 
              type="text" 
              value={weddingDate} 
              onChange={(e) => setWeddingDate(e.target.value)} 
              className="w-full text-xs font-sans bg-luxury-cream border border-gold-200/40 p-2.5 rounded-sm focus:outline-none focus:border-gold-400"
            />
          </div>
          <div>
            <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-1.5">Selected Venue</label>
            <input 
              type="text" 
              value={venue} 
              onChange={(e) => setVenue(e.target.value)} 
              className="w-full text-xs font-sans bg-luxury-cream border border-gold-200/40 p-2.5 rounded-sm focus:outline-none focus:border-gold-400"
            />
          </div>
        </div>

        {/* Configurators Tabs Selector */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {[
            { id: "dancefloor", label: "Dancefloor WRAP", icon: Footprints },
            { id: "wallpaper", label: "Wallpaper Backdrops", icon: Camera },
            { id: "invitation", label: "Invitation Suite Pack", icon: FileText },
            { id: "acrylic", label: "Acrylic Displays", icon: Layout },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-5 py-3 text-[11px] font-sans font-bold tracking-widest uppercase border transition-all ${
                  activeTab === item.id 
                    ? "bg-luxury-charcoal text-luxury-white border-luxury-charcoal" 
                    : "bg-luxury-white text-gray-500 border-gold-200/30 hover:border-gold-300"
                } rounded-sm`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-luxury-white border border-gold-200/30 rounded-sm shadow-xl overflow-hidden min-h-[500px]">
          <AnimatePresence mode="wait">
            
            {/* 1. DANCEFLOOR DESIGNER */}
            {activeTab === "dancefloor" && (
              <motion.div 
                key="dancefloor"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Visualizer Frame */}
                <div className="lg:col-span-7 bg-[#151515] p-6 sm:p-12 flex flex-col justify-between relative min-h-[400px]">
                  
                  {/* Spotlight projection effect simulation */}
                  <div 
                    className="absolute inset-0 pointer-events-none transition-all duration-500"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, rgba(250, 247, 242, ${spotlightStrength / 100}) 0%, rgba(0,0,0,0) 70%)`
                    }}
                  />

                  <div className="z-10 flex justify-between items-center text-[10px] text-gray-500 font-mono">
                    <span>3D DANCEFLOOR PROJECTION VIEW</span>
                    <span className="flex items-center"><Sparkles className="h-3 w-3 mr-1 text-gold-400" /> REALTIME RENDERING</span>
                  </div>

                  {/* Physical Floor Plate Representer */}
                  <div className="my-8 flex justify-center items-center z-10">
                    <div 
                      className="w-full max-w-sm aspect-square shadow-2xl rounded-sm p-8 flex flex-col justify-center items-center text-center transition-all duration-300 relative border overflow-hidden"
                      style={{
                        backgroundColor: floorBg,
                        borderColor: floorMonoColor + "30",
                        boxShadow: `0 25px 50px -12px rgba(0,0,0,${spotlightStrength / 120})`
                      }}
                    >
                      {/* Gloss lines highlight simulator */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none skew-x-12" />

                      {/* Outer boundary lines */}
                      <div className="absolute inset-3 border border-dashed rounded-xs opacity-50" style={{ borderColor: floorMonoColor }} />
                      <div className="absolute inset-5 border rounded-xs opacity-40" style={{ borderColor: floorMonoColor }} />

                      {floorStyle === "crest" && (
                        <div className="mb-4 text-3xl font-serif px-4 border-b pb-4 border-double" style={{ color: floorMonoColor, borderColor: floorMonoColor }}>
                          {names.split("&").map(n => n.trim()[0]).join(" & ")}
                        </div>
                      )}

                      <h4 className="text-xl sm:text-2xl font-serif font-medium tracking-wide" style={{ color: floorMonoColor }}>
                        {names}
                      </h4>

                      <p className="text-[10px] font-mono tracking-widest mt-2 uppercase" style={{ color: floorMonoColor }}>
                        {weddingDate}
                      </p>

                      <p className="text-[9px] font-sans italic opacity-85 mt-4 max-w-[80%] uppercase tracking-wider" style={{ color: floorMonoColor }}>
                         "{selectedTagline}"
                      </p>

                      {floorStyle === "minimal" && (
                        <div className="mt-4 text-xs font-mono font-bold tracking-[0.3em]" style={{ color: floorMonoColor }}>
                          M • E • X • I • C • O
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="z-10 flex justify-between items-center text-[10px] text-gray-500 font-sans uppercase">
                    <span>Dimension: {floorSize}ft wrapped gloss</span>
                    <span>Starting Est: $1,200</span>
                  </div>
                </div>

                {/* Configuration Panel */}
                <div className="lg:col-span-5 p-6 sm:p-8 space-y-6 flex flex-col justify-between bg-luxury-white">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-sans tracking-widest uppercase font-bold text-luxury-charcoal mb-0.5">Dancefloor Specifications</h3>
                      <p className="text-[11px] text-gray-500 font-sans">Handmade high-gloss heavy-gauge seamless wraps.</p>
                    </div>

                    {/* Style selects */}
                    <div>
                      <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">Monogram Crest Style</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "crest", label: "Double Crest" },
                          { id: "initials", label: "Split Serif" },
                          { id: "minimal", label: "Clean Square" },
                        ].map((st) => (
                          <button
                            key={st.id}
                            onClick={() => setFloorStyle(st.id as any)}
                            className={`px-3 py-2 text-[10px] font-sans font-bold uppercase border rounded-sm tracking-wider ${
                              floorStyle === st.id ? "border-gold-500 bg-gold-50/50 text-gold-600" : "border-gray-200 text-gray-500"
                            }`}
                          >
                            {st.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Swatches background */}
                    <div>
                      <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">Base Wrap Tone</label>
                      <div className="flex space-x-3">
                        {[
                          { val: "#FAF7F2", label: "Antique White" },
                          { val: "#FFFFFF", label: "Optical Polish" },
                          { val: "#2B3A30", label: "Forest Moss" },
                          { val: "#111111", label: "Bespoke Onyx" },
                        ].map((sw) => (
                          <button
                            key={sw.val}
                            onClick={() => setFloorBg(sw.val)}
                            className="h-8 w-8 rounded-full border border-gray-300 relative"
                            style={{ backgroundColor: sw.val }}
                            title={sw.label}
                          >
                            {floorBg === sw.val && <Check className="h-4 w-4 text-gold-600 absolute inset-0 m-auto" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Swatches ink */}
                    <div>
                      <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">Reflective Accent Fill</label>
                      <div className="flex space-x-3">
                        {[
                          { val: "#CA9F5D", label: "Champagne Leaf" },
                          { val: "#C29341", label: "Empire Gold" },
                          { val: "#000000", label: "Contrast Black" },
                          { val: "#DDA495", label: "Blush Gilt" },
                        ].map((sw) => (
                          <button
                            key={sw.val}
                            onClick={() => setFloorMonoColor(sw.val)}
                            className="h-8 w-8 rounded-full border border-gray-300 relative"
                            style={{ backgroundColor: sw.val }}
                            title={sw.label}
                          >
                            {floorMonoColor === sw.val && <Check className="h-4 w-4 text-white absolute inset-0 m-auto filter invert" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* AI Tagline Copy Generator */}
                    <div className="bg-gold-50/40 p-4 border border-gold-200/30 rounded-sm">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-gold-700 flex items-center">
                          <Sparkles className="h-3.5 w-3.5 mr-1 text-gold-500 animate-pulse" /> AI Monogram Wording Generator
                        </span>
                        <button
                          onClick={handleGenerateTaglines}
                          disabled={generatingTaglines}
                          className="text-[9px] font-sans uppercase font-bold text-gold-600 bg-white hover:bg-gold-100 border border-gold-200 px-2 py-1 rounded-sm flex items-center shadow-xs"
                        >
                          {generatingTaglines ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : "Draft AI Copy"}
                        </button>
                      </div>
                      <p className="text-[9px] text-gray-500 font-sans leading-relaxed mb-3">
                        Generate 5 distinct high-end luxury taglines specifically customized for the names in metadata panel.
                      </p>

                      {taglines.length > 0 ? (
                        <div className="space-y-2 max-h-32 overflow-y-auto">
                          {taglines.map((tg, i) => (
                            <button
                              key={i}
                              onClick={() => setSelectedTagline(tg)}
                              className={`w-full text-left p-2 border rounded-sm text-[11px] font-serif transition-colors block ${
                                selectedTagline === tg ? "bg-white border-gold-400 text-gold-700 font-bold" : "bg-white/40 border-gray-100 text-gray-600 hover:bg-white"
                              }`}
                            >
                              "{tg}"
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="text-[10px] text-gray-400 p-2 italic bg-white/50 border border-dashed rounded-sm border-gray-250">
                          No drafted taglines yet. Press "Draft AI Copy" to run.
                        </div>
                      )}
                    </div>

                    {/* Sizer */}
                    <div>
                      <div className="flex justify-between text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">
                        <span>Floor Wrap Dimensions</span>
                        <span className="text-luxury-charcoal">{floorSize} ft</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {["16x16", "20x20", "24x24"].map((sz) => (
                          <button
                            key={sz}
                            onClick={() => setFloorSize(sz as any)}
                            className={`px-3 py-2 text-[10px] font-sans uppercase border rounded-sm ${
                              floorSize === sz ? "border-luxury-charcoal bg-luxury-charcoal text-luxury-white" : "border-gray-200 text-gray-500"
                            }`}
                          >
                            {sz} ft
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Spotlight range slider */}
                    <div>
                      <div className="flex justify-between text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">
                        <span>Simulated Spotlight Strength</span>
                        <span>{spotlightStrength}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="20" 
                        max="100" 
                        value={spotlightStrength} 
                        onChange={(e) => setSpotlightStrength(Number(e.target.value))}
                        className="w-full accent-gold-500"
                      />
                    </div>

                  </div>

                  {/* Summary Pricing Footer inside configurator block */}
                  <div className="border-t border-gold-100 pt-4 mt-6">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <span className="text-[10px] font-sans uppercase tracking-widest text-gray-400">ESTIMATED PRODUCTION & SETUP RANGE</span>
                        <p className="text-xl font-serif font-bold text-luxury-charcoal">${calculateDancefloorCost().toLocaleString()}</p>
                      </div>
                      <span className="text-[9px] text-gray-400 font-mono">Includes white-glove setup</span>
                    </div>

                    <button
                      onClick={submitDancefloorQuote}
                      className="w-full flex items-center justify-center space-x-2 py-3 bg-luxury-charcoal hover:bg-gold-500 hover:text-luxury-charcoal text-luxury-white text-xs font-sans font-bold tracking-widest uppercase transition-all rounded-sm cursor-pointer"
                    >
                      <span>Proceed to Consultation Quote</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. WALLPAPER VISUALIZER */}
            {activeTab === "wallpaper" && (
              <motion.div 
                key="wallpaper"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Visualizer Frame */}
                <div className="lg:col-span-7 bg-[#222] p-8 sm:p-12 flex flex-col justify-between relative min-h-[400px]">
                  
                  {/* Big Repeat Pattern Visual Block */}
                  <div className="absolute inset-0 opacity-15 pointer-events-none transition-all duration-300"
                    style={{
                      backgroundImage: 
                        wallPattern === "damask" 
                        ? `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0 C40 20, 20 40, 0 40 C20 40, 40 60, 40 80 C40 60, 60 40, 80 40 C60 40, 40 20, 40 0 Z' stroke='${encodeURIComponent(wallForeground)}' fill='none' stroke-width='1'/%3E%3C/svg%3E")`
                        : wallPattern === "botanical"
                        ? `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 Q 30 10 30 30 T 50 50' stroke='${encodeURIComponent(wallForeground)}' fill='none' stroke-width='1.5'/%3E%3C/svg%3E")`
                        : wallPattern === "stripes"
                        ? `linear-gradient(90deg, ${wallForeground} 1px, transparent 1px)`
                        : `linear-gradient(90deg, ${wallForeground} 1.5px, transparent 1.5px), linear-gradient(0deg, ${wallForeground} 1.5px, transparent 1.5px)`,
                      backgroundSize: 
                        wallPattern === "stripes" 
                        ? `${40 * patternScale}px 100%` 
                        : `${80 * patternScale}px ${80 * patternScale}px`,
                    }}
                  />

                  <div className="z-10 flex justify-between items-center text-[10px] text-gray-400 font-mono">
                    <span>SEAMLESS PHOTO BACKDROP SIMULATOR</span>
                    <span>10FT FABRIC CANVAS SPEC</span>
                  </div>

                  {/* Backdrop Wall Representation */}
                  <div className="my-8 flex justify-center items-center z-10">
                    <div 
                      className="w-full max-w-sm aspect-[4/3] rounded-sm p-6 flex flex-col justify-end items-center text-center transition-all duration-300 border relative overflow-hidden"
                      style={{
                        backgroundColor: wallBg,
                        borderColor: wallForeground + "40",
                        boxShadow: "0 20px 40px -10px rgba(0,0,0,0.6)"
                      }}
                    >
                      {/* Repeat background scale inside the simulator panel */}
                      <div className="absolute inset-0 opacity-60 pointer-events-none transition-all duration-300"
                        style={{
                          backgroundImage: 
                            wallPattern === "damask" 
                            ? `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0 C20 10, 10 20, 0 20 C10 20, 20 30, 20 40 C20 30, 30 20, 40 20 C30 20, 20 10, 20 0 Z' stroke='${encodeURIComponent(wallForeground)}' fill='none' stroke-width='1'/%3E%3C/svg%3E")`
                            : wallPattern === "botanical"
                            ? `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M5 5 Q 15 5 15 15 T 25 25' stroke='${encodeURIComponent(wallForeground)}' fill='none' stroke-width='1.2'/%3E%3C/svg%3E")`
                            : wallPattern === "stripes"
                            ? `linear-gradient(90deg, ${wallForeground} 1px, transparent 1px)`
                            : `linear-gradient(90deg, ${wallForeground} 1px, transparent 1px), linear-gradient(0deg, ${wallForeground} 1px, transparent 1px)`,
                          backgroundSize: 
                            wallPattern === "stripes" 
                            ? `${20 * patternScale}px 100%` 
                            : `${40 * patternScale}px ${40 * patternScale}px`
                        }}
                      />

                      {/* Display center banner text */}
                      <div className="bg-luxury-white/95 px-6 py-4 rounded-sm border shadow-lg max-w-[85%] z-10 text-center border-gold-200">
                        <span className="text-[8px] font-sans uppercase tracking-[0.2em] block text-gold-600 font-bold mb-1">Olivia & Ethan</span>
                        <h4 className="text-sm font-serif font-semibold text-luxury-charcoal">{textOverlay}</h4>
                        <span className="text-[7px] font-sans uppercase block text-gray-400 mt-1">{weddingDate}</span>
                      </div>

                      {/* Simulated floor beneath the wall */}
                      <div className="absolute bottom-0 left-0 right-0 h-4 bg-gold-100 opacity-60 flex border-t border-gold-200" />
                    </div>
                  </div>

                  <div className="z-10 flex justify-between items-center text-[10px] text-gray-400 font-sans">
                    <span>Pattern: {wallPattern} seam-warp</span>
                    <span>Cost Estimate: ${calculateWallpaperCost()}</span>
                  </div>
                </div>

                {/* Configuration Panel */}
                <div className="lg:col-span-5 p-6 sm:p-8 space-y-6 flex flex-col justify-between bg-luxury-white">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-sans tracking-widest uppercase font-bold text-luxury-charcoal mb-0.5">Mural Backdrop Specs</h3>
                      <p className="text-[11px] text-gray-500 font-sans">Seam-free heavy textile wallpaper coverings.</p>
                    </div>

                    {/* Pattern selection */}
                    <div>
                      <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">Wallpaper Damask Pattern</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: "damask", label: "French Damask" },
                          { id: "botanical", label: "Sage Foliage" },
                          { id: "stripes", label: "Modern Stripes" },
                          { id: "grid", label: "Avenue Grid" },
                        ].map((p) => (
                          <button
                            key={p.id}
                            onClick={() => setWallPattern(p.id as any)}
                            className={`px-3 py-2 text-[10px] font-sans font-bold uppercase border rounded-sm tracking-wider ${
                              wallPattern === p.id ? "border-gold-500 bg-gold-50/50 text-gold-600" : "border-gray-200 text-gray-500"
                            }`}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Text overlay input */}
                    <div>
                      <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-1.5">Banner Overlay Text</label>
                      <input 
                        type="text" 
                        value={textOverlay} 
                        onChange={(e) => setTextOverlay(e.target.value)} 
                        className="w-full text-xs font-serif bg-luxury-cream border border-gold-200/40 p-2.5 rounded-sm focus:outline-none focus:border-gold-400 font-bold"
                      />
                    </div>

                    {/* BG Color Wallpaper */}
                    <div>
                      <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">Backdrop Wall Backdrop Color</label>
                      <div className="flex space-x-3">
                        {[
                          { val: "#F4ECDC", label: "Warm Sand" },
                          { val: "#FAF7F2", label: "Linen Cream" },
                          { val: "#DCE4DD", label: "Sage Forest" },
                          { val: "#FAF1EE", label: "Soft Blush" },
                        ].map((sw) => (
                          <button
                            key={sw.val}
                            onClick={() => setWallBg(sw.val)}
                            className="h-8 w-8 rounded-full border border-gray-300 relative"
                            style={{ backgroundColor: sw.val }}
                            title={sw.label}
                          >
                            {wallBg === sw.val && <Check className="h-4 w-4 text-gold-600 absolute inset-0 m-auto" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Ink Color Wallpaper */}
                    <div>
                      <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">Linen Ink Color</label>
                      <div className="flex space-x-3">
                        {[
                          { val: "#9E7030", label: "Gold Ochre" },
                          { val: "#748D7B", label: "Deep Sage" },
                          { val: "#CA7F6D", label: "Dusty Terracotta" },
                          { val: "#111111", label: "Ink Black" },
                        ].map((sw) => (
                          <button
                            key={sw.val}
                            onClick={() => setWallForeground(sw.val)}
                            className="h-8 w-8 rounded-full border border-gray-300 relative"
                            style={{ backgroundColor: sw.val }}
                            title={sw.label}
                          >
                            {wallForeground === sw.val && <Check className="h-4 w-4 text-white absolute inset-0 m-auto filter invert" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Scale slider */}
                    <div>
                      <div className="flex justify-between text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">
                        <span>Pattern Repeat Scale</span>
                        <span>{patternScale}x size</span>
                      </div>
                      <input 
                        type="range" 
                        min="0.5" 
                        max="2" 
                        step="0.05"
                        value={patternScale} 
                        onChange={(e) => setPatternScale(Number(e.target.value))}
                        className="w-full accent-gold-500"
                      />
                    </div>

                  </div>

                  {/* Summary Pricing Wallpaper */}
                  <div className="border-t border-gold-100 pt-4 mt-6">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <span className="text-[10px] font-sans uppercase tracking-widest text-gray-400">ESTIMATED PRODUCTION COST</span>
                        <p className="text-xl font-serif font-bold text-luxury-charcoal">${calculateWallpaperCost().toLocaleString()}</p>
                      </div>
                      <span className="text-[9px] text-gray-400 font-mono">10x10ft seamless size</span>
                    </div>

                    <button
                      onClick={submitWallpaperQuote}
                      className="w-full flex items-center justify-center space-x-2 py-3 bg-luxury-charcoal hover:bg-gold-500 hover:text-luxury-charcoal text-luxury-white text-xs font-sans font-bold tracking-widest uppercase transition-all rounded-sm cursor-pointer"
                    >
                      <span>Proceed with Backdrop Quote</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 3. INVITATION SUITE BUILDER */}
            {activeTab === "invitation" && (
              <motion.div 
                key="invitation"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Visualizer Frame */}
                <div className="lg:col-span-7 bg-[#cac5b8] p-6 sm:p-12 flex flex-col justify-between relative min-h-[400px]">
                  
                  <div className="z-10 flex justify-between items-center text-[10px] text-gray-700 font-mono">
                    <span>COMPOSITE PAPER PREVIEW</span>
                    <span>COTTON CARDSTOCK PRESET</span>
                  </div>

                  {/* Standard Paper sheet representation */}
                  <div className="my-[4%] flex justify-center items-center z-10">
                    <div 
                      className={`w-full max-w-sm aspect-[5/7] bg-white text-center p-6 border shadow-2xl relative transition-all duration-300 ${
                        deckledEdges ? "rounded-xs" : ""
                      }`}
                      style={{
                        backgroundColor: cardPaperColor,
                        borderWidth: inviteTemplate === "gilded" ? "4px" : "1px",
                        borderColor: inviteTemplate === "gilded" ? "#CA9F5D" : "#e8d9ba",
                        borderStyle: "solid"
                      }}
                    >
                      {/* Simulated texture overlay and deckle edge rough outline effect */}
                      {deckledEdges && (
                        <div className="absolute inset-0 border border-dashed border-gold-300/30 -m-1 pointer-events-none rounded-sm" />
                      )}

                      {/* Header Crest */}
                      <div className="mb-4 text-xs font-serif italic text-gold-600 block">
                        O & E
                      </div>

                      <div className="flex flex-col justify-center items-center h-[75%]">
                        <h4 className={`text-xl sm:text-2xl mt-1 tracking-wider text-luxury-charcoal ${
                          inviteFont === "serif" ? "font-serif" : "font-sans font-light tracking-[0.2em] uppercase"
                        }`}>
                          {names}
                        </h4>

                        {/* Wording Box */}
                        <div className="mt-4 text-[10px] font-sans text-gray-500 leading-normal max-w-[85%] border-t border-gold-100 pt-3">
                          {selectedDraft === "default" ? (
                            <>
                              <p className="italic font-serif text-gold-700 mb-1">Together with their families</p>
                              <p className="text-gray-500 mt-1">request the absolute honor of your continuous presence to celebrate twenty twenty-six</p>
                              <p className="font-bold text-luxury-charcoal mt-2 font-mono">{weddingDate}</p>
                              <p className="text-gray-500 mt-1">{venue}</p>
                            </>
                          ) : (
                            <div 
                              className="text-[9px] text-gray-600 leading-relaxed font-sans max-h-48 overflow-y-auto"
                              dangerouslySetInnerHTML={{ 
                                __html: selectedDraft === "A" && aiDraftResults 
                                  ? aiDraftResults.variationA.replace(/\n/g, "<br/>") 
                                  : aiDraftResults ? aiDraftResults.variationB.replace(/\n/g, "<br/>") : ""
                              }} 
                            />
                          )}
                        </div>
                      </div>

                      {/* Simulated Wax seal overlay */}
                      <div className="absolute bottom-4 right-4 flex items-center space-x-1.5 opacity-90">
                        <span className="text-[7px] text-gray-400 font-sans uppercase">wax closure</span>
                        <div 
                          className="h-6 w-6 rounded-full shadow-md border animate-pulse"
                          style={{
                            backgroundColor: waxColor,
                            borderColor: waxColor + "80",
                            boxShadow: `0 0 10px ${waxColor}`
                          }}
                        />
                      </div>

                    </div>
                  </div>

                  <div className="z-10 flex justify-between items-center text-[10px] text-gray-700 font-sans">
                    <span>Press Type: {inviteTemplate} deboss</span>
                    <span>Cost for 100 Suites: ${calculateInvitationCost()}</span>
                  </div>
                </div>

                {/* Configuration Panel */}
                <div className="lg:col-span-5 p-6 sm:p-8 space-y-6 flex flex-col justify-between bg-luxury-white">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-sans tracking-widest uppercase font-bold text-luxury-charcoal mb-0.5">Invitation Design Suite</h3>
                      <p className="text-[11px] text-gray-500 font-sans">Handcrafted wedding press template builder.</p>
                    </div>

                    {/* Template theme */}
                    <div>
                      <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">Printing Method Template</label>
                      <div className="grid grid-cols-3 gap-2">
                        {["regency", "minimal", "gilded"].map((t) => (
                          <button
                            key={t}
                            onClick={() => setInviteTemplate(t as any)}
                            className={`px-3 py-2 text-[10px] font-sans font-bold uppercase border rounded-sm tracking-wider ${
                              inviteTemplate === t ? "border-gold-500 bg-gold-50/50 text-gold-600" : "border-gray-200 text-gray-500"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* AI Wording generator helper */}
                    <div className="bg-gold-50/40 p-4 border border-gold-200/30 rounded-sm">
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-gold-700 flex items-center">
                          <Sparkles className="h-3.5 w-3.5 mr-1 text-gold-500" /> AI Wording Copydrafter
                        </span>
                        <button
                          onClick={handleGenerateInvitationWording}
                          disabled={draftingCopy}
                          className="text-[9px] font-sans uppercase font-bold text-gold-600 bg-white hover:bg-gold-100 border border-gold-200 px-2 py-1 rounded-sm flex items-center"
                        >
                          {draftingCopy ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : "Draft Wording"}
                        </button>
                      </div>
                      <p className="text-[9px] text-gray-500 font-sans leading-relaxed mb-3">
                        Have Gemini draft majestic invitation invitation copy with standard hospitality phrases automatically.
                      </p>

                      {aiDraftResults ? (
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={() => setSelectedDraft("A")}
                              className={`px-2 py-1.5 text-[9px] font-sans uppercase font-bold border rounded-sm ${
                                selectedDraft === "A" ? "bg-white border-gold-500 text-gold-600" : "bg-white/40 border-gray-105 hover:bg-white"
                              }`}
                            >
                              Variation A
                            </button>
                            <button
                              onClick={() => setSelectedDraft("B")}
                              className={`px-2 py-1.5 text-[9px] font-sans uppercase font-bold border rounded-sm ${
                                selectedDraft === "B" ? "bg-white border-gold-500 text-gold-600" : "bg-white/40 border-gray-105 hover:bg-white"
                              }`}
                            >
                              Variation B
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-[10px] text-gray-400 p-2 italic bg-white/50 border border-dashed rounded-sm border-gray-250">
                          Use the "Draft Wording" button to generate customized variations.
                        </div>
                      )}
                    </div>

                    {/* Font type selection */}
                    <div>
                      <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">Primary Typography Family</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: "serif", label: "Cormorant Italian Serif" },
                          { id: "sans", label: "Montserrat Architect Sans" },
                        ].map((font) => (
                          <button
                            key={font.id}
                            onClick={() => setInviteFont(font.id)}
                            className={`px-3 py-2 text-[10px] font-sans uppercase border rounded-lg ${
                              inviteFont === font.id ? "border-luxury-charcoal bg-luxury-charcoal text-luxury-white" : "border-gray-200 text-gray-500"
                            }`}
                          >
                            {font.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Deckled Edge Switch */}
                    <div className="flex justify-between items-center py-2 border-y border-gold-100">
                      <div>
                        <span className="text-[10px] font-sans uppercase font-bold text-gray-400">Deckle Torn Edges</span>
                        <p className="text-[9px] text-gray-500">Fine hand-torn feathered cotton edges (+ $80 per hundred)</p>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={deckledEdges} 
                        onChange={(e) => setDeckledEdges(e.target.checked)}
                        className="h-4 w-4 accent-gold-500"
                      />
                    </div>

                    {/* Wax Stamp Color Swatch */}
                    <div>
                      <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">Wax Seal Color Tone</label>
                      <div className="flex space-x-3">
                        {[
                          { val: "#C29341", label: "Champagne Gold" },
                          { val: "#748D7B", label: "Eucalyptus Olive" },
                          { val: "#CA7F6D", label: "Rose Dust" },
                          { val: "#111111", label: "Onyx Ink" },
                        ].map((sw) => (
                          <button
                            key={sw.val}
                            onClick={() => setWaxColor(sw.val)}
                            className="h-8 w-8 rounded-full border border-gray-300 relative animate-pulse"
                            style={{ backgroundColor: sw.val }}
                            title={sw.label}
                          >
                            {waxColor === sw.val && <Check className="h-4 w-4 text-white absolute inset-0 m-auto filter invert" />}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Summary Pricing Invitation */}
                  <div className="border-t border-gold-100 pt-4 mt-6">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <span className="text-[10px] font-sans uppercase tracking-widest text-gray-400">ESTIMATED PRODUCTION RANGE / 100 COUNT</span>
                        <p className="text-xl font-serif font-bold text-luxury-charcoal">${calculateInvitationCost()}</p>
                      </div>
                    </div>

                    <button
                      onClick={submitInvitationQuote}
                      className="w-full flex items-center justify-center space-x-2 py-3 bg-luxury-charcoal hover:bg-gold-500 hover:text-luxury-charcoal text-luxury-white text-xs font-sans font-bold tracking-widest uppercase transition-all rounded-sm cursor-pointer"
                    >
                      <span>Proceed with Invitation Quote</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 4. ACRYLIC PRINT CONFIGURATOR */}
            {activeTab === "acrylic" && (
              <motion.div 
                key="acrylic"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Visualizer Frame */}
                <div className="lg:col-span-7 bg-[#292929] p-6 sm:p-12 flex flex-col justify-between relative min-h-[400px]">
                  
                  <div className="z-10 flex justify-between items-center text-[10px] text-gray-400 font-mono">
                    <span>ACRYLIC PRINT THICKNESS SIMULATOR</span>
                    <span>10MM ULTRA-HARD THERMOPLASTIC</span>
                  </div>

                  {/* Physical Acrylic Plate Representation */}
                  <div className="my-[5%] flex justify-center items-center z-10">
                    <div 
                      className={`w-full max-w-sm aspect-[5/7] transition-all duration-500 p-8 flex flex-col justify-center items-center text-center relative border`}
                      style={{
                        backgroundColor: 
                          acrylicFinish === "clear" ? "rgba(255,255,255,0.08)" :
                          acrylicFinish === "frosted" ? "rgba(255,255,255,0.3)" :
                          acrylicFinish === "gold-mirror" ? "#e8d9ba" : "rgba(17,17,17,0.95)",
                        borderColor: "rgba(255,255,255,0.2)",
                        borderRadius: "4px",
                        boxShadow: "0 30px 60px -15px rgba(0,0,0,0.8)",
                        backdropFilter: acrylicFinish === "frosted" ? "blur(12px)" : "none",
                        color: acrylicFinish === "gold-mirror" ? "#9E7030" : "#fff"
                      }}
                    >
                      {/* Mount type holes indicators */}
                      {acrylicMount === "standoffs" && (
                        <>
                          <div className="absolute top-3 left-3 h-3.5 w-3.5 rounded-full bg-gold-400 border border-white flex items-center justify-center text-[5px] text-black">C</div>
                          <div className="absolute top-3 right-3 h-3.5 w-3.5 rounded-full bg-gold-400 border border-white flex items-center justify-center text-[5px] text-black">C</div>
                          <div className="absolute bottom-3 left-3 h-3.5 w-3.5 rounded-full bg-gold-400 border border-white flex items-center justify-center text-[5px] text-black">C</div>
                          <div className="absolute bottom-3 right-3 h-3.5 w-3.5 rounded-full bg-gold-400 border border-white flex items-center justify-center text-[5px] text-black">C</div>
                        </>
                      )}

                      <span className="text-[8px] font-sans uppercase tracking-[0.2em] opacity-60">WELCOME CHASSIS</span>
                      
                      <div className="my-4 border-t border-b border-white/20 py-4 max-w-[85%]">
                        <h4 className="text-xl sm:text-2xl font-serif">
                          {names}
                        </h4>
                        <p className="text-[9px] font-sans uppercase tracking-widest mt-1 opacity-70">to celebrate their marriage</p>
                      </div>

                      <p className="text-[10px] font-mono tracking-widest uppercase opacity-80">{weddingDate}</p>

                      {acrylicMount === "easel" && (
                        <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 h-14 w-2 bg-amber-800 border-t border-amber-900 opacity-80" style={{ transform: "rotate(45deg)" }} />
                      )}

                    </div>
                  </div>

                  <div className="z-10 flex justify-between items-center text-[10px] text-gray-400 font-sans">
                    <span>Finishing Code: {acrylicFinish} plexi</span>
                    <span>Computed Price: ${calculateAcrylicCost()}</span>
                  </div>
                </div>

                {/* Configuration Panel */}
                <div className="lg:col-span-5 p-6 sm:p-8 space-y-6 flex flex-col justify-between bg-luxury-white">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-sans tracking-widest uppercase font-bold text-luxury-charcoal mb-0.5">Acrylic Board Configuration</h3>
                      <p className="text-[11px] text-gray-500 font-sans">10mm thick shatterproof thermoplastic boards.</p>
                    </div>

                    {/* Plexiglas Select finishes */}
                    <div>
                      <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">Plexiglas Plate Tint</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: "frosted", label: "Frosted Translucent" },
                          { id: "clear", label: "Crystalline Polish" },
                          { id: "gold-mirror", label: "Gilded Mirror Gold" },
                          { id: "ink-black", label: "Opaque Dark Anthracite" },
                        ].map((ac) => (
                          <button
                            key={ac.id}
                            onClick={() => setAcrylicFinish(ac.id as any)}
                            className={`px-3 py-2 text-[10px] font-sans font-bold uppercase border rounded-sm tracking-wider ${
                              acrylicFinish === ac.id ? "border-gold-500 bg-gold-50/50 text-gold-600" : "border-gray-200 text-gray-500"
                            }`}
                          >
                            {ac.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Mount choices */}
                    <div>
                      <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">Display Mounting Option</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "standoffs", label: "Solid Copper Bolt Standoffs" },
                          { id: "easel", label: "Velvet easel stand" },
                          { id: "chains", label: "Suspended chain tags" },
                        ].map((mt) => (
                          <button
                            key={mt.id}
                            onClick={() => setAcrylicMount(mt.id as any)}
                            className={`px-2 py-2 text-[9px] font-sans uppercase border rounded-sm ${
                              acrylicMount === mt.id ? "border-luxury-charcoal bg-luxury-charcoal text-luxury-white" : "border-gray-200 text-gray-500"
                            }`}
                          >
                            {mt.id}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Sizer */}
                    <div>
                      <div className="flex justify-between text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-2">
                        <span>Board Panel Surface Size</span>
                        <span className="text-luxury-charcoal">{acrylicSize === "grand" ? "Grand Circular 36\"x36\"" : acrylicSize + " inches"}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "18x24", label: "18 x 24\"" },
                          { id: "24x36", label: "24 x 36\"" },
                          { id: "grand", label: "Grand shape" },
                        ].map((sz) => (
                          <button
                            key={sz.id}
                            onClick={() => setAcrylicSize(sz.id as any)}
                            className={`px-3 py-1.5 text-[10px] font-sans uppercase border rounded-sm ${
                              acrylicSize === sz.id ? "border-luxury-charcoal bg-luxury-charcoal text-luxury-white" : "border-gray-200 text-gray-500"
                            }`}
                          >
                            {sz.label}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Summary Pricing Acrylic */}
                  <div className="border-t border-gold-100 pt-4 mt-6">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <span className="text-[10px] font-sans uppercase tracking-widest text-gray-400">ESTIMATED PRODUCTION RANGE</span>
                        <p className="text-xl font-serif font-bold text-luxury-charcoal">${calculateAcrylicCost()}</p>
                      </div>
                      <span className="text-[9px] text-gray-400 font-mono">Premium 10mm Plexi</span>
                    </div>

                    <button
                      onClick={submitAcrylicQuote}
                      className="w-full flex items-center justify-center space-x-2 py-3 bg-luxury-charcoal hover:bg-gold-500 hover:text-luxury-charcoal text-luxury-white text-xs font-sans font-bold tracking-widest uppercase transition-all rounded-sm cursor-pointer"
                    >
                      <span>Proceed with Acrylic Quote</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
