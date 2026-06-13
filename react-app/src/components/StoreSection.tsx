import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star, ShoppingCart, Eye, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useStore } from '../hooks/useAppStore';
import { fetchProducts } from '../store/slices/storeSlice';
import ProductModal from './ProductModal';

interface StoreProduct {
  _id?: string;
  id?: string;
  name: string;
  price: string | number;
  cat: string;
  category?: string;
  image: string;
}

const StoreSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const { products, loading } = useStore();
  const isAr = i18n.language === 'ar';
  
  const [selectedProduct, setSelectedProduct] = useState<StoreProduct | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const categories = (t('store.categories', { returnObjects: true }) || {}) as Record<string, string>;

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Sample data to show if API is empty or during development
  const displayProducts: StoreProduct[] = products.length > 0 
    ? products.map(p => ({
        _id: p._id,
        id: p.id,
        name: p.name,
        price: p.price,
        cat: p.category || 'devices',
        category: p.category,
        image: p.image || 'https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=800'
      }))
    : [
        { name: isAr ? 'منظم ضربات القلب الذكي' : 'Smart Heart Monitor', price: '299.00', cat: 'devices', image: 'https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=800' },
        { name: isAr ? 'جهاز قياس الضغط الرقمي' : 'Digital Blood Pressure', price: '85.00', cat: 'tools', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800' },
        { name: isAr ? 'كرسي كهربائي مريح' : 'Electric Wheelchair', price: '1200.00', cat: 'rehab', image: 'https://images.unsplash.com/photo-1598124832120-56272522756a?auto=format&fit=crop&q=80&w=800' },
        { name: isAr ? 'مكملات غذائية متكاملة' : 'Complete Supplements', price: '45.00', cat: 'supplements', image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=800' }
      ];

  const handleOpenModal = (product: StoreProduct) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <section id="store" className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={`flex flex-col md:flex-row justify-between items-end mb-20 gap-8 ${isAr ? 'md:flex-row-reverse text-right' : 'text-left'}`}>
          <div className="max-w-2xl">
            <div className={`flex items-center gap-3 mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
              <div className="w-12 h-1 bg-primary rounded-full"></div>
              <span className="text-primary font-black uppercase tracking-[0.3em] text-xs font-display">{t('store.tag')}</span>
            </div>
            <h2 className={`text-5xl md:text-6xl font-black text-slate-900 mb-6 font-display tracking-tight leading-none ${isAr ? 'text-right' : 'text-left'}`}>{t('store.title')}</h2>
            <p className={`text-slate-500 text-lg font-bold leading-relaxed ${isAr ? 'text-right' : 'text-left'}`}>{t('store.subtitle')}</p>
          </div>
          <button className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black hover:bg-primary transition-all shadow-xl flex items-center gap-3 group font-display uppercase tracking-widest text-xs">
            {t('store.shop_now')}
            {isAr ? <ChevronLeft size={20} className="group-hover:-translate-x-2 transition-transform"/> : <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform"/>}
          </button>
        </div>

        {/* Categories Chips */}
        <div className={`flex flex-wrap gap-4 mb-16 ${isAr ? 'flex-row-reverse' : ''}`}>
          {Object.entries(categories).map(([key, label], idx) => (
            <button key={key} className={`px-8 py-3.5 rounded-2xl font-black transition-all border ${idx === 0 ? 'bg-primary text-white border-primary shadow-lg shadow-primary/30 scale-105' : 'bg-white text-slate-500 border-slate-100 hover:border-primary hover:text-primary hover:shadow-md'}`}>
              {label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
             <div className="relative">
                <Loader2 className="w-16 h-16 text-primary animate-spin" />
             </div>
             <p className="font-display font-black text-slate-900 tracking-[0.2em] uppercase text-sm">{t('store.loading')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {displayProducts.map((product, idx) => {
              const priceNum = typeof product.price === 'string' ? parseFloat(product.price) : product.price;
              return (
                <div key={idx} className="group h-full flex flex-col">
                  <div 
                    className="relative aspect-square rounded-[3rem] overflow-hidden mb-8 bg-slate-50 border border-slate-100 shadow-sm group-hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] transition-all duration-700 cursor-pointer"
                    onClick={() => handleOpenModal(product)}
                  >
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[1.5s]"
                    />
                    
                    {/* Overlay Actions */}
                    <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                      <button className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-900 hover:bg-primary hover:text-white transition-all transform hover:-translate-y-2 shadow-2xl">
                        <ShoppingCart size={24} />
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleOpenModal(product); }}
                        className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-900 hover:bg-primary hover:text-white transition-all transform hover:-translate-y-2 shadow-2xl"
                      >
                        <Eye size={24} />
                      </button>
                    </div>

                    <div className={`absolute top-8 ${isAr ? 'left-8' : 'right-8'} bg-white px-4 py-2 rounded-2xl shadow-2xl flex items-center gap-2 border border-slate-50`}>
                       <Star size={14} className="text-yellow-400 fill-yellow-400" />
                       <span className="text-xs font-black text-slate-900">4.9</span>
                    </div>
                    
                    {idx === 0 && (
                      <div className={`absolute top-8 ${isAr ? 'right-8' : 'left-8'} bg-secondary text-white px-4 py-2 rounded-2xl shadow-2xl text-[10px] font-black uppercase tracking-widest`}>
                         HOT
                      </div>
                    )}
                  </div>

                  <div className={`px-4 flex-grow flex flex-col ${isAr ? 'text-right' : 'text-left'}`}>
                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-3 block">{categories[product.cat] || product.cat}</span>
                    <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-primary transition-colors font-display line-clamp-1 leading-tight">{product.name}</h3>
                    <div className={`flex items-center gap-4 mt-auto ${isAr ? 'flex-row-reverse' : ''}`}>
                      <span className="text-3xl font-black text-slate-900 font-display">${priceNum}</span>
                      <span className="text-sm text-slate-400 font-bold line-through">${(priceNum * 1.2).toFixed(2)}</span>
                    </div>
                    
                    <button className="mt-8 py-4 border-2 border-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all">
                       {isAr ? 'أضف للسلة' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <ProductModal 
        product={selectedProduct} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
};

export default StoreSection;
