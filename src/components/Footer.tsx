import { Mail, Phone, MapPin, Instagram, Facebook, ArrowUp, Send, Heart } from "lucide-react";

interface FooterProps {
  onScrollToSection: (id: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="studio-footer" className="bg-luxury-white border-t border-gold-200/40 text-luxury-charcoal py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-gold-100">
          
          {/* Column 1 - Brand description */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-xl font-serif text-luxury-charcoal tracking-wider">
              The Wedding Prints<sup>®</sup>
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 font-sans leading-relaxed">
              Beyond Paper. Crafting Your Wedding's Canvas. We are a luxury full-sensory wedding print & design production studio. We forge high-touch paper suites, custom gloss dancefloor wrapping designs, and seamless textile backdrops.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="h-8 w-8 hover:bg-gold-50 border border-gold-200 flex items-center justify-center rounded-full text-gold-600 hover:text-gold-500 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="h-8 w-8 hover:bg-gold-50 border border-gold-200 flex items-center justify-center rounded-full text-gold-600 hover:text-gold-500 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2 - Links Sitemap helper */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[9px] font-sans uppercase font-bold text-gray-450 tracking-widest block pb-1 border-b border-gold-150-dot">
              Sitemap Navigation
            </span>
            <ul className="space-y-2 text-xs font-sans text-gray-500">
              <li>
                <button onClick={() => onScrollToSection("services-pillars-view")} className="hover:text-gold-600 cursor-pointer">
                  Our Service Pillars
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection("design-studio-master")} className="hover:text-gold-600 cursor-pointer">
                  Interactive Configurator Box
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection("portfolio-grid-comp")} className="hover:text-gold-600 cursor-pointer">
                  Real Commissions Stories
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection("process-timeline-comp")} className="hover:text-gold-600 cursor-pointer">
                  The 5-Step Journey
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection("quote-and-consultation-wizard")} className="hover:text-gold-600 cursor-pointer">
                  Investment & Instant Quote
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3 - Contact registry details */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-[9px] font-sans uppercase font-bold text-gray-450 tracking-widest block pb-1 border-b border-gold-150-dot">
              Studio Communication Desk
            </span>
            <ul className="space-y-4 text-xs font-sans text-gray-500">
              <li className="flex items-start space-x-2.5">
                <Mail className="h-4 w-4 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-luxury-charcoal">Design Desk Email</p>
                  <a href="mailto:hello@weddingprints.co.zw" className="hover:text-gold-600">hello@weddingprints.co.zw</a>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <Phone className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-luxury-charcoal">Direct WhatsApp Studio Hotline</p>
                  <a href="https://wa.me/263773092354" target="_blank" rel="noreferrer" className="hover:text-gold-600">+263773092354</a>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-4 w-4 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-luxury-charcoal">Studio Showroom Office</p>
                  <p className="text-gray-400">Harare, Zimbabwe</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-400 font-sans space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-1.5 justify-center sm:justify-start">
            <span>© {new Date().getFullYear()} The Wedding Prints (Pvt) Ltd. All rights reserved.</span>
            <Heart className="h-3 w-3 text-red-500 fill-red-500" />
          </div>

          <div className="flex space-x-6">
            <span className="hover:text-gold-600 cursor-pointer">Bespoke copy formulated by Gemini Copydraft</span>
            <button 
              onClick={handleScrollTop}
              className="flex items-center space-x-1 text-gold-600 hover:text-gold-500 cursor-pointer uppercase font-bold tracking-widest text-[9px]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
