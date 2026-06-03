import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart, Trash2, X, Plus, Minus, ArrowRight, Check, Sparkles, HelpCircle, Phone, Mail, AlertCircle } from "lucide-react";

// Components imports
import Navigation from "./components/Navigation";
import HeroSlider from "./components/HeroSlider";
import ServicePillars from "./components/ServicePillars";
import InteractiveConfigurators from "./components/InteractiveConfigurators";
import QuoteSystem from "./components/QuoteSystem";
import PortfolioGrid from "./components/PortfolioGrid";
import TemplateShop from "./components/TemplateShop";
import BlogJournal from "./components/BlogJournal";
import ProcessTimeline from "./components/ProcessTimeline";
import InvestmentFaq from "./components/InvestmentFaq";
import Footer from "./components/Footer";

// Types
import { Product } from "./types";
import { PRODUCTS } from "./data";

export default function App() {
  const [currentView, setCurrentView] = useState<string>("home");
  const [activePillarTab, setActivePillarTab] = useState<string>("paper");

  // Shopping Cart state
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Active section spec states (for transferring items from visualizer -> consultation form)
  const [preloadedSpecs, setPreloadedSpecs] = useState<{
    type: string;
    details: string;
    estimatedCost: number;
    specsObj: any;
  } | null>(null);

  // Smooth scroll router helper
  const handleScrollToSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Move visualizer spec settings to quote form and scroll down
  const handleOpenQuoteWithSpecs = (specs: {
    type: string;
    details: string;
    estimatedCost: number;
    specsObj: any;
  }) => {
    setPreloadedSpecs(specs);
    setTimeout(() => {
      handleScrollToSection("quote-and-consultation-wizard");
    }, 100);
  };

  // Add E-commerce card to cart list
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.product.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    // Triggers opening drawer directly for high touch feel
    setIsCartOpen(true);
  };

  // Remove card from cart list
  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Edit quantity in cart
  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const nextQ = item.quantity + delta;
            return { ...item, quantity: Math.max(1, nextQ) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  // Clear preloaded specifications
  const handleClearSpecs = () => {
    setPreloadedSpecs(null);
  };

  // Compute cart cost sums
  const calculateCartSubtotal = () => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  };

  // Compose sample pack checkout message to WhatsApp
  const executeCartCheckoutWhatsApp = () => {
    const lines = cart.map(
      (item) => `- ${item.product.name} (${item.quantity}x) — $${(item.product.price * item.quantity).toLocaleString()}`
    );
    const summary = `*The Wedding Prints — Sample Pack Cart Checkout*
👩‍❤️‍👨 Couple Names: Premium Client Registry
🛍️ Items Selection:
${lines.join("\n")}
💎 Est. Total Cost: $${calculateCartSubtotal().toLocaleString()} USD
📝 Requesting custom invoice setup for courier delivery.`;

    const encoded = encodeURIComponent(summary);
    window.open(`https://wa.me/263773092354?text=${encoded}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-luxury-cream text-luxury-charcoal relative selection:bg-gold-200 selection:text-gold-900 overflow-x-hidden">
      
      {/* Sticky header Nav master */}
      <Navigation 
        currentView={currentView}
        onNavigate={(viewId, subViewId) => {
          setCurrentView(viewId);
          if (viewId === "home") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else if (viewId === "portfolio") {
            handleScrollToSection("portfolio-grid-comp");
          } else if (viewId === "process") {
            handleScrollToSection("process-timeline-comp");
          } else if (viewId === "investment") {
            handleScrollToSection("price-faq-view");
          } else if (viewId === "journal") {
            handleScrollToSection("blog-journal-comp");
          } else if (viewId === "services") {
            if (subViewId) {
              setActivePillarTab(subViewId);
            }
            handleScrollToSection("services-pillars-view");
          }
        }}
        cart={cart}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={() => setCart([])}
        onOpenQuoteWithProduct={(prod) => {
          handleOpenQuoteWithSpecs({
            type: `${prod.name} Custom Inquiry`,
            details: `Inquiring specifications detail for: ${prod.name}. Describe customized layout requirements requested.`,
            estimatedCost: prod.price,
            specsObj: {}
          });
        }}
      />

      {/* Hero Full slider showcasing 3 pillars and CTA links */}
      <HeroSlider 
        onExplorePillar={(pillarId) => {
          setActivePillarTab(pillarId);
          handleScrollToSection("services-pillars-view");
        }}
        onNavigate={(viewId) => {
          handleScrollToSection("design-studio-master");
        }}
      />

      {/* Brand Ethos Statement Banner */}
      <section className="py-20 bg-luxury-white border-y border-gold-200/20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-gold-600 font-extrabold block mb-4">Our Creative Manifesto</span>
          <h2 className="text-2xl sm:text-3.5xl font-serif text-luxury-charcoal leading-relaxed tracking-wide italic">
            "Your wedding is not an event — it is a tactile story waiting to be printed."
          </h2>
          <div className="h-0.5 w-24 bg-gold-400 mx-auto mt-6 mb-8" />
          <p className="text-xs sm:text-sm text-gray-500 font-sans leading-relaxed max-w-2xl mx-auto">
            From the heavy indent of traditional 600gsm cotton letterpress invitations, to seamless matte backdrops and high-gloss dancefloor wraps, we coordinate your celebration's structural design language under a single unified editorial studio format.
          </p>
        </div>
      </section>

      {/* Primary Service Pillars Section (Detailed Galleries and timelines) */}
      <div id="services-pillars-view">
        <ServicePillars 
          activePillar={activePillarTab}
          onSetPillar={setActivePillarTab}
          onNavigateToCustomizer={(configId) => {
            handleScrollToSection("design-studio-master");
          }}
          onAddToCart={handleAddToCart}
          products={PRODUCTS}
        />
      </div>

      {/* 3D Configurator Interactive Box (Dancefloor, Wallpaper, Invitation, Acrylic boards) */}
      <InteractiveConfigurators 
        onOpenQuoteWithSpecs={handleOpenQuoteWithSpecs}
      />

      {/* Advanced Filterable Commission Portfolio Gallery Grid */}
      <div id="portfolio-grid-comp">
        <PortfolioGrid onSelectInspiredSpecs={handleOpenQuoteWithSpecs} />
      </div>

      {/* Physical sample kits order & Baseline Invitation Templates Material Store */}
      <div id="templates-ecom-shop-anchor">
        <TemplateShop 
          onAddToCart={handleAddToCart}
          onNavigateToCustomizer={(configId) => {
            handleScrollToSection("design-studio-master");
          }}
        />
      </div>

      {/* 5-Step Physical Journey Sequence Timeline explaining our work */}
      <div id="process-timeline-comp">
        <ProcessTimeline />
      </div>

      {/* Investment comparison plans presets & studio FAQ accordion */}
      <div id="price-faq-view">
        <InvestmentFaq onSelectPackageQuote={handleOpenQuoteWithSpecs} />
      </div>

      {/* Inspiration Blog editorial lookup with Shop this look trackers */}
      <div id="blog-journal-comp">
        <BlogJournal onShopProduct={handleAddToCart} />
      </div>

      {/* Direct multi-step consultation registry & WhatsApp automated quote dispatcher */}
      <div id="quote-and-consultation-wizard">
        <QuoteSystem 
          preloadedSpecs={preloadedSpecs}
          onClearSpecs={handleClearSpecs}
        />
      </div>

      {/* Splendid Studio Footer */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* E-COMMERCE SHOPPING CART SIDEBAR DRAWER (AnimatePresence) */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Dark background modal overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-[#000] z-[1000] cursor-pointer"
            />

            {/* Sidebar main body */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:max-w-md bg-luxury-cream border-l border-gold-350 z-[1001] shadow-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              
              {/* Drawer Top Header block */}
              <div>
                <div className="flex justify-between items-center pb-4 border-b border-gold-200">
                  <div className="flex items-center space-x-2">
                    <span className="h-2 w-2 rounded-full bg-gold-500 animate-ping" />
                    <h3 className="text-base font-sans font-extrabold uppercase tracking-widest text-luxury-charcoal">Material swatch basket</h3>
                  </div>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="p-1 px-2 border hover:border-luxury-charcoal rounded-sm text-xs font-sans uppercase tracking-wider text-gray-400 hover:text-luxury-charcoal cursor-pointer"
                  >
                    Close Drawer
                  </button>
                </div>

                {/* Items collection rendering viewport */}
                {cart.length > 0 ? (
                  <div className="my-6 space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div 
                        key={item.product.id}
                        className="flex justify-between items-center bg-luxury-white p-3 border border-gold-200/20 rounded-sm relative group"
                      >
                        <div className="flex items-center space-x-3">
                          <img 
                            src={item.product.image} 
                            alt={item.product.name} 
                            className="h-12 w-12 object-cover border border-gray-100 rounded-xs"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <h4 className="text-xs font-serif font-bold text-luxury-charcoal pr-4 truncate max-w-[150px]">{item.product.name}</h4>
                            <p className="text-[10px] text-gray-400 font-sans mt-0.5">${item.product.price.toLocaleString()} unit</p>
                          </div>
                        </div>

                        {/* Adjust quantities */}
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center border border-gray-200 rounded-sm overflow-hidden select-none">
                            <button 
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="px-2 py-0.5 text-xs text-gray-500 hover:bg-gray-100"
                            >
                              -
                            </button>
                            <span className="px-2 text-xs font-mono font-semibold text-luxury-charcoal">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="px-2 py-0.5 text-xs text-gray-500 hover:bg-gray-100"
                            >
                              +
                            </button>
                          </div>

                          {/* Delete */}
                          <button 
                            onClick={() => handleRemoveFromCart(item.product.id)}
                            className="p-1 text-red-400 hover:text-red-600 transition-colors cursor-pointer"
                            title="Delete Item"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="my-16 text-center text-gray-400 space-y-2">
                    <span className="text-base font-serif italic">Your swatch basket is empty</span>
                    <p className="text-xs font-sans">Browse physical sample kits or invitation templates to order materials.</p>
                  </div>
                )}
              </div>

              {/* Drawer Bottom calculation block */}
              {cart.length > 0 && (
                <div className="pt-6 border-t border-gold-200 space-y-4">
                  <div className="flex justify-between items-center text-sm font-sans">
                    <span className="uppercase text-gray-450 tracking-wider">Subtotal estimate</span>
                    <span className="font-serif font-extrabold text-luxury-charcoal text-lg">${calculateCartSubtotal().toLocaleString()} USD</span>
                  </div>

                  <p className="text-[9px] text-gray-550 font-sans leading-relaxed">
                    * Courier shipment limits apply. We dispatch final digital design swatches within twenty-four hours of invoicing. Includes signature sealing.
                  </p>

                  <div className="space-y-2">
                    <button
                      onClick={executeCartCheckoutWhatsApp}
                      className="w-full py-3.5 bg-emerald-600 text-luxury-white hover:bg-emerald-700 text-xs font-sans font-bold tracking-widest uppercase transition-colors rounded-sm cursor-pointer shadow-lg text-center block"
                    >
                      WhatsApp Swatch Checkout
                    </button>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="w-full py-2.5 bg-luxury-charcoal text-luxury-white hover:bg-gold-500 text-xs font-sans font-semibold tracking-widest uppercase rounded-sm cursor-pointer text-center block"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              )}

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
