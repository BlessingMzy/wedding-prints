import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Calendar, Clock, ChevronRight, X, ArrowUpRight, Sparkles, AlertCircle, Check } from "lucide-react";
import { BlogArticle, Product } from "../types";
import { BLOG, PRODUCTS } from "../data";

interface BlogJournalProps {
  onShopProduct: (product: Product) => void;
}

export default function BlogJournal({ onShopProduct }: BlogJournalProps) {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Design Tips", "Display Ideas", "Inspiration", "Guides"];

  const filteredArticles = BLOG.filter((item) => {
    return selectedCategory === "All" || item.category === selectedCategory;
  });

  const getProductById = (id: string): Product | undefined => {
    return PRODUCTS.find((p) => p.id === id);
  };

  const handleShopLook = (prodId: string) => {
    const prod = getProductById(prodId);
    if (prod) {
      onShopProduct(prod);
      setActiveArticle(null);
    }
  };

  return (
    <div id="blog-journal-comp" className="bg-luxury-cream py-16 sm:py-24 border-t border-gold-200/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-sans tracking-[0.25em] text-gold-600 uppercase font-semibold text-center block">The Golden Journal</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-luxury-charcoal mt-2 mb-3">
            Inspirations, Planners & Design Intel
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-sans">
            Read our targeted guides discussing the structural logistics of wrap dancefloors, custom acrylic seating layout charts, and luxury gold-stamping setups.
          </p>
        </div>

        {/* Categories togglers */}
        <div className="flex justify-center mb-10 overflow-x-auto whitespace-nowrap pb-2 scrollbar-none">
          <div className="flex space-x-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 text-[10px] font-sans uppercase font-bold tracking-widest border transition-all ${
                  selectedCategory === cat 
                    ? "bg-luxury-charcoal text-luxury-white border-luxury-charcoal" 
                    : "bg-white text-gray-500 border-gold-200/20 hover:border-gold-300"
                } rounded-sm`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog layout grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((art) => (
            <div 
              key={art.id} 
              id={`blog-card-${art.id}`}
              onClick={() => setActiveArticle(art)}
              className="bg-luxury-white border border-gold-200/10 rounded-sm overflow-hidden flex flex-col justify-between hover:shadow-lg hover:border-gold-300/40 transition-all duration-300 cursor-pointer group"
            >
              <div>
                <div className="relative aspect-[16/10] bg-gray-50 overflow-hidden">
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors z-10" />
                  <img 
                    src={art.image} 
                    alt={art.title} 
                    className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500" 
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-luxury-white/95 text-gold-700 font-sans text-[8px] font-extrabold uppercase px-2 py-0.5 border border-gold-100 z-20">
                    {art.category}
                  </span>
                </div>

                <div className="p-6 space-y-2">
                  <div className="flex space-x-4 text-[9px] text-gray-400 font-sans">
                    <span className="flex items-center"><Calendar className="h-3 w-3 mr-1 text-gold-500" /> {art.publishedDate}</span>
                    <span className="flex items-center"><Clock className="h-3 w-3 mr-1 text-gold-500" /> {art.readTime}</span>
                  </div>
                  <h4 className="text-base font-serif font-bold text-luxury-charcoal leading-snug group-hover:text-gold-600 transition-colors line-clamp-2">
                    {art.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 font-sans leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-gold-50 flex justify-between items-center text-[10px] uppercase font-sans font-bold tracking-widest text-gold-600 group-hover:text-gold-500">
                <span>Read entire lookbook</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Read Article Detail Modal (AnimatePresence) */}
        <AnimatePresence>
          {activeArticle && (
            <>
              {/* Backdrop */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveArticle(null)}
                className="fixed inset-0 bg-[#000] z-50 cursor-pointer"
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="fixed inset-x-4 bottom-4 top-12 sm:max-w-xl sm:m-auto bg-luxury-cream border border-gold-250 p-6 sm:p-10 shadow-2xl rounded-sm flex flex-col justify-between overflow-y-auto z-50"
              >
                <div>
                  <div className="flex justify-between items-start pb-4 border-b border-gold-200/30 mb-6">
                    <div>
                      <span className="text-[9px] font-sans uppercase font-bold text-gold-600 bg-gold-50 px-2 py-0.5">{activeArticle.category}</span>
                      <h3 className="text-lg sm:text-xl font-serif font-bold text-luxury-charcoal mt-1">{activeArticle.title}</h3>
                      <p className="text-[10px] text-gray-400 mt-1">{activeArticle.publishedDate} — {activeArticle.readTime}</p>
                    </div>
                    <button onClick={() => setActiveArticle(null)} className="p-2 border rounded-full hover:border-luxury-charcoal cursor-pointer">
                      <X className="h-4 w-4 text-gray-400 hover:text-luxury-charcoal" />
                    </button>
                  </div>

                  {/* Body text styled nicely */}
                  <div className="space-y-4 font-serif text-xs sm:text-sm text-gray-600 leading-relaxed max-h-96 overflow-y-auto">
                    <img 
                      src={activeArticle.image} 
                      alt="Banner" 
                      className="w-full aspect-[16/9] object-cover rounded-sm mb-4 border border-gold-100" 
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Simplified render markdown parser mock */}
                    <div className="space-y-2 whitespace-pre-line text-xs sm:text-sm font-sans">
                      {activeArticle.content}
                    </div>
                  </div>
                </div>

                {/* Inspired shop look hook container */}
                {activeArticle.shopLookProducts && activeArticle.shopLookProducts.length > 0 && (
                  <div className="border-t border-gold-200 pt-5 mt-6 bg-gold-50/40 p-4 rounded-sm border border-gold-200">
                    <span className="text-[9px] font-sans uppercase tracking-widest text-gold-600 font-extrabold flex items-center mb-3">
                      <Sparkles className="h-3 w-3 mr-1 text-gold-500 animate-bounce" /> SHOP THIS LOOKBOOK INSPIRATION
                    </span>
                    <div className="space-y-2">
                      {activeArticle.shopLookProducts.map((pId) => {
                        const prodItem = getProductById(pId);
                        if (!prodItem) return null;
                        return (
                          <div key={pId} className="flex justify-between items-center bg-white p-3 border border-gold-100 rounded-sm">
                            <div className="flex items-center space-x-2.5">
                              <img src={prodItem.image} alt={prodItem.name} className="h-10 w-10 object-cover rounded-xs border border-gray-100" referrerPolicy="no-referrer" />
                              <div>
                                <h5 className="text-[11px] font-serif font-bold text-luxury-charcoal">{prodItem.name}</h5>
                                <p className="text-[9px] text-gray-400 font-sans">${prodItem.price}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleShopLook(pId)}
                              className="px-3 py-1 bg-luxury-charcoal hover:bg-gold-500 text-luxury-white hover:text-luxury-charcoal text-[9px] font-sans uppercase tracking-wide font-bold rounded-xs transition-colors cursor-pointer"
                            >
                              Add Swatch
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
