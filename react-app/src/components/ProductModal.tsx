import React from 'react';
import { ShoppingCart, Star, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Modal from './Modal';

interface ProductInfo {
  _id?: string;
  id?: string;
  name: string;
  price: string | number;
  image?: string;
  cat?: string;
  category?: string;
}

interface ProductModalProps {
  product: ProductInfo | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose }) => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  if (!product) return null;

  const displayCategory = product.cat || product.category || '';
  const priceValue = typeof product.price === 'string' ? parseFloat(product.price) : product.price;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="max-w-5xl">
      <div className="flex flex-col md:flex-row h-full">
        {/* Left: Product Image */}
        <div className="w-full md:w-1/2 h-[350px] md:h-auto bg-slate-50 relative overflow-hidden group">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
        </div>

        {/* Right: Product Details */}
        <div className={`w-full md:w-1/2 p-10 md:p-14 ${isAr ? 'text-right' : 'text-left'}`}>
          <div className={`flex items-center gap-3 mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
             <span className="px-5 py-2 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl border border-primary/20">
               {displayCategory}
             </span>
             <div className="flex items-center gap-2 ml-auto">
                <Star size={18} className="text-yellow-400 fill-yellow-400" />
                <span className="text-sm font-black text-slate-900 font-display">4.9</span>
             </div>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-display leading-tight tracking-tight">{product.name}</h2>
          
          <div className={`flex items-baseline gap-4 mb-10 ${isAr ? 'flex-row-reverse' : ''}`}>
             <span className="text-5xl font-black text-primary font-display">${priceValue}</span>
             <span className="text-xl text-slate-300 font-bold line-through">${(priceValue * 1.2).toFixed(2)}</span>
          </div>

          <p className="text-slate-500 font-bold text-lg leading-relaxed mb-12">
            {isAr 
              ? 'تم تصميم هذا المنتج بعناية فائقة لضمان دقة النتائج الطبية وسهولة الاستخدام المنزلي والسريري. يعتمد على أحدث التقنيات لضمان سلامتكم وراحتكم التامة.'
              : 'This product is designed with extreme care to ensure medical accuracy and ease of home and clinical use. It relies on the latest technology to ensure your safety and complete comfort.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
             <div className="p-6 bg-slate-50 rounded-[2rem] flex flex-col items-center gap-3 text-center group hover:bg-primary/5 transition-all shadow-sm border border-slate-100">
                <ShieldCheck className="text-primary" size={28} />
                <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{isAr ? 'ضمان عامين' : '2-Year Warranty'}</span>
             </div>
             <div className="p-6 bg-slate-50 rounded-[2rem] flex flex-col items-center gap-3 text-center group hover:bg-primary/5 transition-all shadow-sm border border-slate-100">
                <Truck className="text-primary" size={28} />
                <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{isAr ? 'شحن سريع' : 'Fast Shipping'}</span>
             </div>
             <div className="p-6 bg-slate-50 rounded-[2rem] flex flex-col items-center gap-3 text-center group hover:bg-primary/5 transition-all shadow-sm border border-slate-100">
                <RefreshCcw className="text-primary" size={28} />
                <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{isAr ? 'إرجاع مجاني' : 'Free Returns'}</span>
             </div>
          </div>

          <div className={`flex flex-col sm:flex-row gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
             <button className="flex-2 bg-slate-900 text-white py-6 px-10 rounded-2xl font-black hover:bg-primary transition-all shadow-2xl flex items-center justify-center gap-4 group uppercase tracking-widest text-xs font-display flex-[2]">
                <ShoppingCart size={24} className="group-hover:rotate-12 transition-transform" />
                {isAr ? 'أضف إلى السلة' : 'Add to Cart'}
             </button>
             <button className="flex-1 px-8 py-6 border-2 border-slate-100 rounded-2xl font-black hover:border-primary hover:text-primary transition-all text-slate-400 uppercase tracking-widest text-[10px] font-display flex-[1]">
                {isAr ? 'المواصفات' : 'Specs'}
             </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ProductModal;
