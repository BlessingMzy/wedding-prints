import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Upload, FileText, CheckCircle, ChevronRight, ChevronLeft, Send, Mail, Phone, ShieldCheck, Sparkles, AlertCircle, Loader2 } from "lucide-react";
import { CONSULTATION_SLOTS } from "../data";

interface QuoteSystemProps {
  preloadedSpecs?: {
    type: string;
    details: string;
    estimatedCost: number;
    specsObj: any;
  } | null;
  onClearSpecs: () => void;
}

export default function QuoteSystem({ preloadedSpecs, onClearSpecs }: QuoteSystemProps) {
  const [step, setStep] = useState(1);
  
  // Form State variables
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [weddingDate, setWeddingDate] = useState("");
  const [venueName, setVenueName] = useState("");
  
  // Custom installation selections
  const [reqDancefloor, setReqDancefloor] = useState(preloadedSpecs?.type.includes("Dancefloor") || false);
  const [dancefloorSize, setDancefloorSize] = useState(preloadedSpecs?.specsObj?.floorSize || "20x20");
  
  const [reqWallpaper, setReqWallpaper] = useState(preloadedSpecs?.type.includes("Wallpaper") || false);
  const [wallpaperHeight, setWallpaperHeight] = useState(10); // in ft
  
  const [reqAcrylics, setReqAcrylics] = useState(preloadedSpecs?.type.includes("Acrylic") || false);
  const [acrylicsCount, setAcrylicsCount] = useState(2);

  // Upload simulation
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; size: string }[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [designerNotes, setDesignerNotes] = useState(preloadedSpecs?.details || "");

  // Calendar
  const [selectedSlotId, setSelectedSlotId] = useState("slot_1");
  const [selectedDate, setSelectedDate] = useState("2026-06-20");

  // Load preloaded parameters if arriving from a specific configurator
  useEffect(() => {
    if (preloadedSpecs) {
      setStep(1);
      if (preloadedSpecs.type.includes("Dancefloor")) {
        setReqDancefloor(true);
        if (preloadedSpecs.specsObj?.floorSize) setDancefloorSize(preloadedSpecs.specsObj.floorSize);
      }
      if (preloadedSpecs.type.includes("Wallpaper")) {
        setReqWallpaper(true);
      }
      if (preloadedSpecs.type.includes("Acrylic")) {
        setReqAcrylics(true);
      }
      if (preloadedSpecs.details) {
        setDesignerNotes(preloadedSpecs.details);
      }
    }
  }, [preloadedSpecs]);

  // Automated pricing tier engine
  const calculateEstimate = () => {
    let price = 0;
    if (reqDancefloor) {
      if (dancefloorSize === "16x16") price += 1200;
      else if (dancefloorSize === "20x20") price += 1500;
      else price += 1950;
    }
    if (reqWallpaper) {
      price += wallpaperHeight * 85; // $85 per liner foot
    }
    if (reqAcrylics) {
      price += acrylicsCount * 180;
    }
    return price;
  };

  const handleUploadSimulate = (e: any) => {
    if (e.target.files && e.target.files.length > 0) {
      setIsUploading(true);
      setTimeout(() => {
        const file = e.target.files[0];
        setUploadedFiles(prev => [
          ...prev, 
          { name: file.name, size: `${(file.size / 1024).toFixed(1)} KB` }
        ]);
        setIsUploading(false);
      }, 1000);
    }
  };

  // Compile final message strings for email and WhatsApp integrations
  const compileSpecsMarkdown = () => {
    const dancefloorString = reqDancefloor ? `\n- 🏛️ Custom Wrapped Dancefloor: Yes (${dancefloorSize}ft)` : "";
    const wallpaperString = reqWallpaper ? `\n- 🖼️ Seamless Backdrop Wallpaper: Yes (${wallpaperHeight} ft width)` : "";
    const acrylicString = reqAcrylics ? `\n- 💎 Acrylic Panels Count: Yes (${acrylicsCount} boards)` : "";
    const slotString = `\n- 📅 Consultation: Requested ${selectedDate} at ${CONSULTATION_SLOTS.find(s => s.id === selectedSlotId)?.time || "10:00 AM"}`;

    return `*Wedding Design Specifications Profile*
👩‍❤️‍👨 Couple Names: ${clientName || "Bespoke Couple"}
📧 Contact Email: ${clientEmail || "Not provided"}
📞 Contact Phone: ${clientPhone || "Not provided"}
💒 Venue Location: ${venueName || "TBD"}
💍 Wedding Date: ${weddingDate || "TBD"}${dancefloorString}${wallpaperString}${acrylicString}${slotString}
📝 Special Design Instructions: "${designerNotes || "None provided"}"
💎 Estimated Range Computed: $${calculateEstimate()} USD`;
  };

  const executeWhatsAppSubmit = () => {
    const text = compileSpecsMarkdown();
    const encoded = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/263773092354?text=${encoded}`;
    window.open(whatsappUrl, "_blank");
  };

  const executeEmailSubmit = () => {
    const text = compileSpecsMarkdown();
    const subject = encodeURIComponent(`Premium Design Proposal Quote — ${clientName}`);
    const encodedBody = encodeURIComponent(text);
    const mailtoUrl = `mailto:hello@weddingprints.co.zw?subject=${subject}&body=${encodedBody}`;
    window.open(mailtoUrl, "_blank");
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  return (
    <div id="quote-and-consultation-wizard" className="bg-luxury-cream py-16 sm:py-24 border-t border-gold-200/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Wizard Panel layout */}
        <div className="bg-luxury-white border border-gold-200/30 rounded-sm shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Main Form Fields Column (Left) */}
          <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between border-r border-gold-100 min-h-[500px]">
            <div>
              {/* Step Sequence Bar Indicators */}
              <div className="flex justify-between items-center mb-10 pb-4 border-b border-gold-100">
                <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-gold-600">
                  Step {step} of 5 — {step === 1 ? "Services Profile" : step === 2 ? "Aesthetics & Uploads" : step === 3 ? "Design Slots" : step === 4 ? "Contact Details" : "Dispatch Channels"}
                </span>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <div 
                      key={s} 
                      className={`h-1 w-6 rounded-full transition-all duration-350 ${
                        step >= s ? "bg-gold-500" : "bg-gold-100"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Step Sections Contents */}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div 
                    key="step-1"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-serif font-bold text-luxury-charcoal">Which service installations do you require?</h3>
                      <p className="text-xs text-gray-500 font-sans mt-0.5">Toggle installations below to customize your tiered calculation estimates.</p>
                    </div>

                    {preloadedSpecs && (
                      <div className="flex justify-between items-center bg-gold-50 border border-gold-300/40 p-3.5 rounded-sm">
                        <div className="flex items-center space-x-2">
                          <Sparkles className="h-4 w-4 text-gold-500" />
                          <span className="text-[11px] font-sans text-gold-800 font-bold">Loaded: {preloadedSpecs.type} template configuration</span>
                        </div>
                        <button 
                          onClick={onClearSpecs}
                          className="text-[9px] font-sans tracking-widest uppercase text-red-600 hover:text-red-700 font-semibold"
                        >
                          Reset specs
                        </button>
                      </div>
                    )}

                    <div className="space-y-4">
                      
                      {/* 1. Dancefloors checkbox toggle */}
                      <div className={`p-4 border rounded-sm transition-all ${reqDancefloor ? "border-gold-500 bg-gold-50/20" : "border-gray-200"}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-3">
                            <input 
                              type="checkbox" 
                              checked={reqDancefloor} 
                              onChange={(e) => setReqDancefloor(e.target.checked)} 
                              className="h-4 w-4 accent-gold-500 mt-0.5"
                            />
                            <div>
                              <h4 className="text-xs font-sans tracking-wider font-bold text-luxury-charcoal uppercase">Custom Monogram Dancefloor Wrap</h4>
                              <p className="text-[10px] text-gray-500 mt-1">High-gloss white laminate wraps with full size custom crest designs.</p>
                            </div>
                          </div>
                          <span className="text-xs font-mono font-bold text-gold-600">$1,200+</span>
                        </div>

                        {reqDancefloor && (
                          <div className="mt-4 pl-7 pt-3 border-t border-gold-200/20">
                            <label className="block text-[9px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-1.5">Size Preset</label>
                            <div className="grid grid-cols-3 gap-2">
                              {["16x16", "20x20", "24x24"].map((sz) => (
                                <button
                                  key={sz}
                                  onClick={() => setDancefloorSize(sz)}
                                  className={`py-1.5 text-[10px] font-sans uppercase border rounded-xs ${
                                    dancefloorSize === sz ? "border-gold-500 bg-gold-50 text-gold-600" : "border-gray-200 text-gray-500"
                                  }`}
                                >
                                  {sz} ft
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* 2. Wallpapers backdrop toggle */}
                      <div className={`p-4 border rounded-sm transition-all ${reqWallpaper ? "border-gold-500 bg-gold-50/20" : "border-gray-200"}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-3">
                            <input 
                              type="checkbox" 
                              checked={reqWallpaper} 
                              onChange={(e) => setReqWallpaper(e.target.checked)} 
                              className="h-4 w-4 accent-gold-500 mt-0.5"
                            />
                            <div>
                              <h4 className="text-xs font-sans tracking-wider font-bold text-luxury-charcoal uppercase">Seamless Matte Backdrop Wallpaper</h4>
                              <p className="text-[10px] text-gray-500 mt-1">10ft high textile woven backdrops perfect for entrance photobooths.</p>
                            </div>
                          </div>
                          <span className="text-xs font-mono font-bold text-gold-600">$850+</span>
                        </div>

                        {reqWallpaper && (
                          <div className="mt-4 pl-7 pt-3 border-t border-gold-200/20">
                            <div className="flex justify-between items-center mb-1.5">
                              <label className="block text-[9px] font-sans font-bold uppercase tracking-wider text-gray-400">Total linear width</label>
                              <span className="text-xs font-mono font-bold text-luxury-charcoal">{wallpaperHeight} ft wide</span>
                            </div>
                            <input 
                              type="range" 
                              min="8" 
                              max="24" 
                              value={wallpaperHeight} 
                              onChange={(e) => setWallpaperHeight(Number(e.target.value))}
                              className="w-full accent-gold-500"
                            />
                          </div>
                        )}
                      </div>

                      {/* 3. Acrylic directories seating charts */}
                      <div className={`p-4 border rounded-sm transition-all ${reqAcrylics ? "border-gold-500 bg-gold-50/20" : "border-gray-200"}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-3">
                            <input 
                              type="checkbox" 
                              checked={reqAcrylics} 
                              onChange={(e) => setReqAcrylics(e.target.checked)} 
                              className="h-4 w-4 accent-gold-500 mt-0.5"
                            />
                            <div>
                              <h4 className="text-xs font-sans tracking-wider font-bold text-luxury-charcoal uppercase">Acrylic Welcome Directories & charts</h4>
                              <p className="text-[10px] text-gray-500 mt-1">Frosted or clear polished panels complete with brass bolts.</p>
                            </div>
                          </div>
                          <span className="text-xs font-mono font-bold text-gold-600">$180/ea</span>
                        </div>

                        {reqAcrylics && (
                          <div className="mt-4 pl-7 pt-3 border-t border-gold-200/20">
                            <div className="flex justify-between items-center mb-1.5">
                              <label className="block text-[9px] font-sans font-bold uppercase tracking-wider text-gray-400">Quantity of panels</label>
                              <span className="text-xs font-mono font-bold text-luxury-charcoal">{acrylicsCount} displays</span>
                            </div>
                            <div className="flex space-x-4 items-center">
                              <button 
                                onClick={() => setAcrylicsCount(prev => Math.max(1, prev - 1))} 
                                className="h-8 w-8 rounded-full border border-gray-300 text-gray-500 hover:border-gold-400 font-bold flex items-center justify-center text-sm"
                              >
                                -
                              </button>
                              <span className="text-xs font-mono font-bold text-luxury-charcoal">{acrylicsCount}</span>
                              <button 
                                onClick={() => setAcrylicsCount(prev => Math.min(10, prev + 1))} 
                                className="h-8 w-8 rounded-full border border-gray-300 text-gray-500 hover:border-gold-400 font-bold flex items-center justify-center text-sm"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div 
                    key="step-2"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-serif font-bold text-luxury-charcoal">Custom specs & inspiration files</h3>
                      <p className="text-xs text-gray-500 font-sans mt-0.5">Complement your wedding with custom uploaded images/drawings and notes.</p>
                    </div>

                    {/* Drag and drop upload simulator */}
                    <div className="border border-dashed border-gold-300 rounded-sm p-8 bg-gold-50/20 text-center flex flex-col items-center justify-center relative cursor-pointer hover:bg-gold-50/40 transition-colors">
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleUploadSimulate} 
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <Upload className="h-8 w-8 text-gold-400 mb-2 stroke-1" />
                      <p className="text-xs font-sans font-semibold text-luxury-charcoal">Drag & Drop Moodboard / Inspiration Images</p>
                      <p className="text-[10px] text-gray-500 font-sans mt-0.5">Supports PNG, JPG, PDF (max 8MB file)</p>
                      
                      {isUploading && (
                        <div className="absolute inset-0 bg-white/80 flex items-center justify-center space-x-2">
                          <Loader2 className="h-4 w-4 animate-spin text-gold-500" />
                          <span className="text-[10px] font-sans font-semibold uppercase tracking-wider text-gold-600">Simulating upload...</span>
                        </div>
                      )}
                    </div>

                    {/* Upload list */}
                    {uploadedFiles.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-[9px] font-sans uppercase tracking-widest text-gray-400 font-bold">Uploaded files list:</span>
                        {uploadedFiles.map((f, i) => (
                          <div key={i} className="flex justify-between items-center p-2.5 bg-luxury-cream border border-gold-200/20 rounded-sm">
                            <span className="text-xs font-serif text-luxury-charcoal truncate">{f.name}</span>
                            <span className="text-[10px] text-gray-500">{f.size}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Designer Notes */}
                    <div>
                      <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-1.5">Special Designer and Placement Notes</label>
                      <textarea 
                        rows={4}
                        value={designerNotes}
                        onChange={(e) => setDesignerNotes(e.target.value)}
                        placeholder="Detail specific colors, crest elements, initials, mounting boards, list sizes, or questions for your lead designer here..."
                        className="w-full text-xs font-sans bg-luxury-cream border border-gold-200/40 p-3 rounded-sm focus:outline-none focus:border-gold-400"
                      />
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div 
                    key="step-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-serif font-bold text-luxury-charcoal">Select calendar consultation slot</h3>
                      <p className="text-xs text-gray-500 font-sans mt-0.5">Complimentary 30-minute discovery call with our lead architectural partner.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Date Select picker */}
                      <div>
                        <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-1.5">Preferred Consult Date</label>
                        <input 
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full text-xs font-sans bg-luxury-cream border border-gold-200/40 p-2.5 rounded-sm focus:outline-none focus:border-gold-400"
                        />
                      </div>

                      {/* Slots list */}
                      <div>
                        <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-1.5">Available Hours</label>
                        <div className="space-y-2 select-none">
                          {CONSULTATION_SLOTS.map((sl) => (
                            <button
                              key={sl.id}
                              disabled={!sl.available}
                              onClick={() => setSelectedSlotId(sl.id)}
                              className={`w-full text-left p-2.5 text-[11px] font-sans border rounded-sm flex items-center justify-between transition-colors ${
                                !sl.available 
                                  ? "bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed" 
                                  : selectedSlotId === sl.id
                                  ? "bg-gold-50 border-gold-500 text-gold-800 font-bold"
                                  : "bg-white border-gold-200/40 text-gray-600 hover:border-gold-300"
                              }`}
                            >
                              <span>{sl.time}</span>
                              {selectedSlotId === sl.id ? (
                                <CheckCircle className="h-3.5 w-3.5 text-gold-600" />
                              ) : !sl.available ? (
                                <span className="text-[10px] font-bold text-red-500 uppercase">Reserved</span>
                              ) : (
                                <span className="text-[10px] uppercase font-bold text-gold-600">Free</span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div 
                    key="step-4"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-serif font-bold text-luxury-charcoal">Complete your contact registry</h3>
                      <p className="text-xs text-gray-500 font-sans mt-0.5">Please provide core information details to associate with your unique quote blueprint.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-1.5">Couple Name (e.g. Audrey & Alexander)</label>
                        <input 
                          type="text"
                          required
                          placeholder="Your full names"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          className="w-full text-xs font-serif bg-luxury-cream border border-gold-200/40 p-2.5 rounded-sm focus:outline-none focus:border-gold-400 font-bold"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-1.5">Email address</label>
                        <input 
                          type="email"
                          required
                          placeholder="hello@example.com"
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          className="w-full text-xs font-sans bg-luxury-cream border border-gold-200/40 p-2.5 rounded-sm focus:outline-none focus:border-gold-400"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-1.5">Phone Number / WhatsApp</label>
                        <input 
                          type="tel"
                          required
                          placeholder="+263..."
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          className="w-full text-xs font-sans bg-luxury-cream border border-gold-200/40 p-2.5 rounded-sm focus:outline-none focus:border-gold-400"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-1.5">Venue Location</label>
                        <input 
                          type="text"
                          placeholder="E.g., Chateau Grand Palace"
                          value={venueName}
                          onChange={(e) => setVenueName(e.target.value)}
                          className="w-full text-xs font-sans bg-luxury-cream border border-gold-200/40 p-2.5 rounded-sm focus:outline-none focus:border-gold-400"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-sans font-bold uppercase tracking-wider text-gray-400 mb-1.5">Planned Wedding Date</label>
                        <input 
                          type="text"
                          placeholder="E.g., October 16, 2026"
                          value={weddingDate}
                          onChange={(e) => setWeddingDate(e.target.value)}
                          className="w-full text-xs font-sans bg-luxury-cream border border-gold-200/40 p-2.5 rounded-sm focus:outline-none focus:border-gold-400"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 5 && (
                  <motion.div 
                    key="step-5"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-6 text-center py-6"
                  >
                    <div className="flex justify-center">
                      <div className="h-12 w-12 rounded-full bg-gold-50 border border-gold-300 flex items-center justify-center">
                        <ShieldCheck className="h-6 w-6 text-gold-600 animate-bounce" />
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-serif font-bold text-luxury-charcoal">Design Proposal Ready for Submission</h3>
                      <p className="text-xs text-gray-500 font-sans mt-1 max-w-sm mx-auto">
                        In accordance with your preferences, dispatch this file profile directly to our studio handlers via WhatsApp or E-mail channels.
                      </p>
                    </div>

                    <div className="bg-gold-50 border border-gold-200 p-4 rounded-sm hover:border-gold-300 transition-colors text-left font-serif text-[11px] leading-relaxed max-w-md mx-auto whitespace-pre-line text-gold-900 border-dashed">
                      {compileSpecsMarkdown()}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto pt-4">
                      <button
                        onClick={executeWhatsAppSubmit}
                        className="flex-1 flex items-center justify-center space-x-2 py-3 bg-emerald-600 text-luxury-white hover:bg-emerald-700 text-xs font-sans font-bold tracking-widest uppercase rounded-sm transition-colors cursor-pointer text-center"
                      >
                        <Phone className="h-4 w-4 mr-0.5" />
                        <span>Send via WhatsApp</span>
                      </button>
                      <button
                        onClick={executeEmailSubmit}
                        className="flex-1 flex items-center justify-center space-x-2 py-3 bg-luxury-charcoal text-luxury-white hover:bg-gold-600 text-xs font-sans font-bold tracking-widest uppercase rounded-sm transition-colors cursor-pointer text-center"
                      >
                        <Mail className="h-4 w-4 mr-0.5 text-gold-300" />
                        <span>Submit Email enquiry</span>
                      </button>
                    </div>

                    <p className="text-[9px] text-gray-400 font-sans mt-4 max-w-xs mx-auto">
                      All quotes submitted are synchronized and forwarded to hello@weddingprints.co.zw, and WhatsApp number: +263773092354
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Steppers bottom triggers */}
            <div className="flex justify-between items-center border-t border-gold-100 pt-6 mt-8">
              <button
                onClick={prevStep}
                disabled={step === 1}
                className={`flex items-center space-x-1.5 px-4 py-2 border border-gold-200/50 text-xs font-sans tracking-widest uppercase text-gray-500 rounded-sm cursor-pointer hover:bg-gold-50 ${
                  step === 1 ? "opacity-30 cursor-not-allowed" : ""
                }`}
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Back</span>
              </button>

              {step < 5 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex items-center space-x-1.5 px-5 py-2.5 bg-luxury-charcoal hover:bg-gold-600 text-luxury-white text-xs font-sans font-semibold tracking-widest uppercase rounded-sm cursor-pointer"
                >
                  <span>Continue</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    setStep(1);
                    onClearSpecs();
                  }}
                  className="text-xs font-sans uppercase font-bold tracking-widest text-gold-500 hover:text-gold-600"
                >
                  Configure new setup
                </button>
              )}
            </div>
          </div>

          {/* Collapsible pricing summary panel (Right) */}
          <div className="lg:col-span-4 bg-gold-50/50 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h4 className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-gold-700 pb-2 border-b border-gold-200">
                Live Pricing Ledger
              </h4>

              <div className="space-y-4">
                
                {reqDancefloor ? (
                  <div className="flex justify-between items-center text-xs text-gray-600 font-sans">
                    <div>
                      <p className="font-semibold text-luxury-charcoal">Dancefloor Wrap</p>
                      <p className="text-[10px] text-gray-400">Dim weigher: {dancefloorSize}ft wrapped</p>
                    </div>
                    <span className="font-mono font-bold text-luxury-charcoal">
                      ${dancefloorSize === '16x16' ? '1,200' : dancefloorSize === '20x20' ? '1,500' : '1,950'}
                    </span>
                  </div>
                ) : (
                  <p className="text-[10px] text-gray-400 italic font-sans">+ No Dancefloor toggled</p>
                )}

                {reqWallpaper ? (
                  <div className="flex justify-between items-center text-xs text-gray-600 font-sans">
                    <div>
                      <p className="font-semibold text-luxury-charcoal">Wallpaper Backdrop</p>
                      <p className="text-[10px] text-gray-400">Total width: {wallpaperHeight} ft wide</p>
                    </div>
                    <span className="font-mono font-bold text-luxury-charcoal">${wallpaperHeight * 85}</span>
                  </div>
                ) : (
                  <p className="text-[10px] text-gray-400 italic font-sans">+ No Wallpaper backdrop</p>
                )}

                {reqAcrylics ? (
                  <div className="flex justify-between items-center text-xs text-gray-600 font-sans">
                    <div>
                      <p className="font-semibold text-luxury-charcoal">Acrylic Signage</p>
                      <p className="text-[10px] text-gray-400">Quantity count: {acrylicsCount} plates</p>
                    </div>
                    <span className="font-mono font-bold text-luxury-charcoal">${acrylicsCount * 180}</span>
                  </div>
                ) : (
                  <p className="text-[10px] text-gray-400 italic font-sans">+ No Acrylic directories</p>
                )}

              </div>
            </div>

            <div className="pt-6 border-t border-gold-200 mt-12 space-y-4">
              <div className="flex justify-between text-xs font-sans uppercase font-bold text-gray-400">
                <span>ESTIMATED RANGE INTRO</span>
                <span className="text-luxury-charcoal">${calculateEstimate().toLocaleString()} USD</span>
              </div>
              
              <div className="flex space-x-2 bg-white p-3 border border-gold-200/50 rounded-sm">
                <AlertCircle className="h-4 w-4 text-gold-500 shrink-0 mt-0.5" />
                <p className="text-[9px] text-gray-500 font-sans leading-relaxed">
                  Calculated values represent production estimates. Dynamic logistics, site measurements, and local tax reductions are audited inside your scheduled consultation call.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
