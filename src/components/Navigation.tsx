import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ShoppingBag, Send, ChevronDown, Sparkles, Inbox, PhoneCall } from "lucide-react";
import { Product } from "../types";

interface NavigationProps {
  currentView: string;
  onNavigate: (view: string, subView?: string) => void;
  cart: { product: Product; quantity: number }[];
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  onOpenQuoteWithProduct: (product: Product) => void;
}

export default function Navigation({
  currentView,
  onNavigate,
  cart,
  onRemoveFromCart,
  onClearCart,
  onOpenQuoteWithProduct
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pillarsOpen, setPillarsOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  // Quick helper to format prices
  const formatPrice = (price: number) => `$${price.toLocaleString()}`;

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Portfolio", id: "portfolio" },
    { label: "Our Process", id: "process" },
    { label: "Investment", id: "investment" },
    { label: "Journal & Lookbooks", id: "journal" },
  ];

  const pillars = [
    { label: "Paper & Digital Suite", sub: "paper", desc: "Invitations, Save-The-Dates, Blind letterpress suites" },
    { label: "Photo & Display", sub: "photo", desc: "Acrylic directories, floating photographic signages" },
    { label: "Experiential & Décor", sub: "experience", desc: "Monogram dancefloors, seamless venue wallpapers" }
  ];

  const totalCartValue = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handlePillarClick = (sub: string) => {
    setPillarsOpen(false);
    setMobileMenuOpen(false);
    onNavigate("services", sub);
  };

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header id="main-nav-header" className="sticky top-0 z-50 bg-luxury-cream/95 backdrop-blur-md border-b border-gold-100 px-4 sm:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center h-28">
          
          {/* Logo & Brand */}
          <div 
            id="brand-logo"
            onClick={() => onNavigate("home")} 
            className="flex flex-col cursor-pointer transition-opacity duration-300 hover:opacity-85 select-none"
          >
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-gold-400">
              Creative Studio
            </span>
            <span className="text-2xl sm:text-3xl font-serif tracking-tight text-luxury-charcoal leading-none mt-1">
              The Wedding Prints
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center text-[11px] uppercase tracking-widest font-semibold">
            {/* Dynamic Dropdown for Pillars */}
            <div 
              className="relative"
              onMouseEnter={() => setPillarsOpen(true)}
              onMouseLeave={() => setPillarsOpen(false)}
            >
              <button 
                id="nav-pillars-dropdown-btn"
                className={`flex items-center text-[11px] uppercase tracking-widest font-semibold transition-colors ${
                  currentView === "services" ? "text-gold-450 border-b border-gold-400 pb-1" : "text-luxury-charcoal hover:text-gold-400"
                }`}
              >
                Our Services
                <ChevronDown className={`ml-1 h-3.5 w-3.5 transition-transform duration-300 ${pillarsOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {pillarsOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 mt-2 w-80 bg-luxury-white shadow-xl border border-gold-100 py-2 z-50 rounded"
                  >
                    {pillars.map((p) => (
                      <div
                        id={`pillar-opt-${p.sub}`}
                        key={p.sub}
                        onClick={() => handlePillarClick(p.sub)}
                        className="px-4 py-3 hover:bg-gold-50 cursor-pointer transition-colors"
                      >
                        <p className="text-xs font-serif font-bold text-luxury-charcoal tracking-wider">{p.label}</p>
                        <p className="text-[10px] text-gray-500 font-sans mt-0.5">{p.desc}</p>
                      </div>
                    ))}
                    <div className="border-t border-gold-100 mt-2 pt-2 px-4 pb-2">
                      <span 
                        onClick={() => { setPillarsOpen(false); onNavigate("customizers"); }}
                        className="flex items-center text-[9px] font-sans uppercase tracking-widest text-gold-500 hover:text-gold-400 font-medium cursor-pointer"
                      >
                        <Sparkles className="h-3 w-3 mr-1.5 animate-pulse text-gold-400" />
                        Launch 3D Visualizer Studio
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navItems.map((item) => (
              <button
                id={`nav-item-${item.id}`}
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-[11px] uppercase tracking-widest font-semibold transition-all duration-350 ${
                  currentView === item.id ? "text-gold-450 border-b border-gold-400 pb-0.5" : "text-luxury-charcoal hover:text-gold-400"
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              id="nav-studios-btn"
              onClick={() => onNavigate("customizers")}
              className={`flex items-center text-[11px] uppercase tracking-widest font-bold transition-all px-4 py-2 border rounded-sm ${
                currentView === "customizers" ? "bg-gold-50 text-gold-500 border-gold-400" : "text-gold-500 border-gold-400/30 hover:bg-gold-50/50"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 mr-1.5 text-gold-400" />
              Design Studio
            </button>
          </nav>

          {/* Quick Actions (Cart & Consult CTAs) */}
          <div className="flex items-center space-x-4">
            
            {/* Cart Button */}
            <div className="relative">
              <button 
                id="cart-trigger-btn"
                onClick={() => setCartOpen(true)} 
                className="p-2 sm:p-2.5 text-luxury-charcoal hover:text-gold-400 transition-colors relative"
                aria-label="Toggle Cart Info"
              >
                <ShoppingBag className="h-5 w-5" />
                {cart.length > 0 && (
                  <span className="absolute top-1 right-1 bg-gold-400 text-luxury-white font-sans font-bold text-[9px] rounded-full h-4 w-4 flex items-center justify-center animate-bounce">
                    {cart.reduce((s, c) => s + c.quantity, 0)}
                  </span>
                )}
              </button>
            </div>

            {/* Premium Consult Action */}
            <button
              id="nav-consult-cta"
              onClick={() => onNavigate("consult")}
              className="hidden lg:flex items-center px-6 py-3.5 bg-[#2D4636] text-white text-[11px] font-sans font-semibold tracking-widest uppercase hover:bg-[#1a2d22] transition-colors duration-300 rounded-full shadow-md cursor-pointer"
            >
              <Send className="h-3.5 w-3.5 mr-1.5 text-gold-300" />
              Consultation
            </button>

            {/* Mobile Menu Icon */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-luxury-charcoal hover:text-gold-500 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-luxury-white border-t border-gold-200/30 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3 flex flex-col">
              
              <div className="border-b border-gray-100 pb-2 mb-2">
                <span className="text-[10px] font-sans tracking-widest uppercase font-bold text-gold-600 block mb-2">Our Pillars:</span>
                <div className="grid grid-cols-1 gap-2 pl-2">
                  {pillars.map((p) => (
                    <span
                      key={p.sub}
                      onClick={() => handlePillarClick(p.sub)}
                      className="text-xs font-serif font-semibold text-luxury-charcoal hover:text-gold-500 cursor-pointer block"
                    >
                      {p.label}
                    </span>
                  ))}
                </div>
              </div>

              {navItems.map((item) => (
                <button
                  id={`mobile-nav-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left text-xs font-sans tracking-widest uppercase font-medium py-1.5 transition-colors ${
                    currentView === item.id ? "text-gold-500" : "text-luxury-charcoal"
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <button
                onClick={() => { setMobileMenuOpen(false); onNavigate("customizers"); }}
                className="flex items-center text-xs font-sans tracking-widest text-gold-600 font-semibold uppercase py-2"
              >
                <Sparkles className="h-4 w-4 mr-2 text-gold-500" />
                Launch 3D Design Studio
              </button>

              <button
                onClick={() => { setMobileMenuOpen(false); onNavigate("consult"); }}
                className="w-full flex items-center justify-center space-x-2 py-3 bg-luxury-charcoal text-luxury-white text-xs font-sans tracking-widest uppercase rounded-sm"
              >
                <Send className="h-4 w-4 text-gold-300" />
                <span>Begin Custom Quote</span>
              </button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Slider Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            {/* Content panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-luxury-cream z-50 shadow-2xl p-6 flex flex-col border-l border-gold-200/40"
            >
              <div className="flex justify-between items-center pb-4 border-b border-gold-200/30">
                <div>
                  <h3 className="text-sm font-sans tracking-widest font-bold uppercase text-luxury-charcoal">Your Sample Cart</h3>
                  <p className="text-[10px] font-serif text-gray-500">Premium Wedding Goods & Kits</p>
                </div>
                <button 
                  onClick={() => setCartOpen(false)}
                  className="p-2 text-gray-400 hover:text-luxury-charcoal"
                  aria-label="Close Cart"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Items Container */}
              <div className="flex-1 overflow-y-auto py-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16 flex flex-col items-center justify-center text-gray-400">
                    <ShoppingBag className="h-10 w-10 text-gold-300 stroke-1 mb-3" />
                    <p className="text-sm font-serif">Your Cart is empty</p>
                    <p className="text-[10px] font-sans mt-1">Select stationery templates or ordering sample kits to get started.</p>
                    <button
                      onClick={() => { setCartOpen(false); onNavigate("investment"); }}
                      className="mt-6 px-4 py-2 border border-gold-300 hover:bg-gold-50 text-[10px] font-sans tracking-widest uppercase text-gold-600 font-medium"
                    >
                      Browse Samples Shop
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div 
                      key={item.product.id} 
                      className="flex space-x-3 p-3 bg-luxury-white border border-gold-200/20 rounded-sm relative group"
                    >
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        className="h-16 w-16 object-cover rounded-sm border border-gold-100" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1">
                        <span className="text-[9px] font-sans uppercase tracking-widest text-gold-600 bg-gold-50 px-1.5 py-0.5 rounded-sm">
                          {item.product.category}
                        </span>
                        <h4 className="text-xs font-serif font-bold text-luxury-charcoal mt-1 line-clamp-1">{item.product.name}</h4>
                        <p className="text-xs font-sans text-gray-600 mt-0.5">{formatPrice(item.product.price)} x {item.quantity}</p>
                        
                        <div className="flex items-center space-x-2 mt-2">
                          <button
                            onClick={() => onOpenQuoteWithProduct(item.product)}
                            className="text-[9px] font-sans tracking-widest uppercase text-gold-600 hover:text-gold-500 font-medium flex items-center"
                          >
                            <Send className="h-2.5 w-2.5 mr-1" /> Custom Quote Request
                          </button>
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => onRemoveFromCart(item.product.id)}
                        className="absolute right-2 top-2 p-1 text-gray-300 hover:text-red-500"
                        title="Remove item"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Total calculations */}
              {cart.length > 0 && (
                <div className="border-t border-gold-200/30 pt-4 space-y-3 pb-2">
                  <div className="flex justify-between text-xs font-sans font-medium uppercase tracking-wider text-gray-500">
                    <span>In-cart Total:</span>
                    <span className="font-semibold text-luxury-charcoal">{formatPrice(totalCartValue)}</span>
                  </div>
                  <p className="text-[10px] text-gray-500 leading-relaxed">
                    *Note: For large scale setups, acrylic sizes, and high-volume press discounts, our concierge automatically applies customized pricing tiers inside your final consultation review.
                  </p>

                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <button
                      onClick={onClearCart}
                      className="px-3 py-2.5 border border-red-200 text-red-600 hover:bg-red-50 text-[10px] font-sans tracking-widest uppercase font-medium rounded-sm"
                    >
                      Clear Items
                    </button>
                    <button
                      onClick={() => {
                        setCartOpen(false);
                        onNavigate("consult");
                      }}
                      className="px-3 py-2.5 bg-luxury-charcoal text-luxury-white hover:bg-gold-600 text-[10px] font-sans tracking-widest uppercase font-medium rounded-sm text-center"
                    >
                      Proceed to Quote
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
