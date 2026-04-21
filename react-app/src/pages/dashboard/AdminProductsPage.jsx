import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  ShoppingBag, Plus, Package, Trash2, Loader2, X,
  Search, DollarSign, Archive, Edit, ImagePlus, Tag, Percent
} from 'lucide-react';
import {
  fetchAdminProducts, createAdminProduct,
  deleteAdminProduct, updateAdminProduct
} from '../../store/slices/adminSlice';
import Modal from '../../components/Modal';

const CATEGORIES_AR = ['أجهزة طبية', 'مستلزمات', 'أدوية', 'معدات تأهيل', 'تقنية صحية'];
const CATEGORIES_EN = ['Medical Devices', 'Supplies', 'Medications', 'Rehab Gear', 'Health Tech'];

const EMPTY_FORM = { name: '', price: '', category: '', stock: '', discount: '', description: '', image: '' };

const AdminProductsPage = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.admin);
  const fileInputRef = useRef(null);

  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null); // null = add mode, object = edit mode
  const [searchTerm, setSearchTerm] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => { dispatch(fetchAdminProducts()); }, [dispatch]);

  // When edit modal opens, populate form
  useEffect(() => {
    if (editProduct) {
      setForm({
        name: editProduct.name || '',
        price: editProduct.price || '',
        category: editProduct.category || '',
        stock: editProduct.stock || '',
        discount: editProduct.discount || '',
        description: editProduct.description || '',
        image: editProduct.image || '',
      });
      setImagePreview(editProduct.image || null);
    } else {
      setForm(EMPTY_FORM);
      setImagePreview(null);
    }
  }, [editProduct]);

  const filteredProducts = (Array.isArray(products) ? products : []).filter(p =>
    p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: products.length,
    lowStock: (Array.isArray(products) ? products : []).filter(p => p.stock < 10).length,
    totalValue: (Array.isArray(products) ? products : []).reduce((sum, p) => {
      const discounted = p.price * (1 - (p.discount || 0) / 100);
      return sum + discounted * p.stock;
    }, 0),
  };

  // Convert file to base64
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
      setForm(f => ({ ...f, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.category) return;
    const payload = {
      name: form.name,
      price: parseFloat(form.price),
      category: form.category,
      stock: parseInt(form.stock) || 0,
      discount: parseFloat(form.discount) || 0,
      description: form.description,
      image: form.image || '',
    };
    if (editProduct) {
      dispatch(updateAdminProduct({ productId: editProduct._id, productData: payload }));
    } else {
      dispatch(createAdminProduct(payload));
    }
    setShowModal(false);
    setEditProduct(null);
    setForm(EMPTY_FORM);
    setImagePreview(null);
  };

  const openAdd = () => { setEditProduct(null); setShowModal(true); };
  const openEdit = (prod) => { setEditProduct(prod); setShowModal(true); };

  const handleDelete = (id) => {
    if (window.confirm(isAr ? 'هل أنت متأكد من حذف هذا المنتج نهائياً؟' : 'Permanently delete this product?')) {
      dispatch(deleteAdminProduct(id));
    }
  };

  const closeModal = () => { setShowModal(false); setEditProduct(null); setForm(EMPTY_FORM); setImagePreview(null); };

  const categories = isAr ? CATEGORIES_AR : CATEGORIES_EN;

  return (
    <div className={`p-6 md:p-10 max-w-[1600px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>

      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className={isAr ? 'text-right' : ''}>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-none font-display">
            {isAr ? 'إدارة المنتجات الطبية' : 'Medical Products'}
          </h2>
          <p className="text-slate-500 mt-2 font-bold text-sm">
            {isAr ? 'إدارة المخزون والتسعير للمتجر الإلكتروني' : 'Manage inventory and pricing for the platform e-store'}
          </p>
        </div>
        <button onClick={openAdd} className="px-6 py-3.5 bg-primary text-white font-black rounded-2xl shadow-lg hover:shadow-primary/30 transition-all text-xs uppercase tracking-widest flex items-center gap-2">
          <Plus size={18} /> {isAr ? 'إضافة منتج' : 'Add Product'}
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: isAr ? 'إجمالي المنتجات' : 'Total Products', value: stats.total, icon: <ShoppingBag size={22}/>, color: 'text-primary', bg: 'bg-primary/10' },
          { label: isAr ? 'مخزون منخفض' : 'Low Stock Items', value: stats.lowStock, icon: <Archive size={22}/>, color: 'text-orange-500', bg: 'bg-orange-50' },
          { label: isAr ? 'قيمة المخزون' : 'Stock Value', value: `${stats.totalValue.toLocaleString('ar-EG', {maximumFractionDigits: 0})} ${isAr ? 'ج.م' : 'EGP'}`, icon: <DollarSign size={22}/>, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ].map((s, i) => (
          <div key={i} className={`flex items-center gap-4 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm ${isAr ? 'flex-row-reverse' : ''}`}>
            <div className={`w-12 h-12 ${s.bg} rounded-2xl flex items-center justify-center ${s.color} shrink-0`}>{s.icon}</div>
            <div className={isAr ? 'text-right' : ''}>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{s.label}</p>
              <p className="text-2xl font-black text-slate-900 font-display leading-none mt-1">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className={`absolute top-1/2 -translate-y-1/2 text-slate-400 ${isAr ? 'right-5' : 'left-5'}`} size={18} />
        <input
          type="text" value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={isAr ? 'ابحث عن منتج بالاسم أو الفئة...' : 'Search products by name or category...'}
          className={`w-full bg-white border border-slate-100 rounded-3xl py-4 ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'} text-sm font-bold shadow-sm focus:ring-4 focus:ring-primary/5 outline-none`}
        />
      </div>

      {/* Grid */}
      {loading && products.length === 0 ? (
        <div className="flex items-center justify-center py-24"><Loader2 size={48} className="text-primary animate-spin" /></div>
      ) : filteredProducts.length === 0 ? (
        <div className="p-20 flex flex-col items-center justify-center text-center text-slate-400 font-bold bg-slate-50 border border-slate-100 rounded-[3rem]">
          <Package size={56} className="text-slate-200 mb-4" />
          {isAr ? 'لا يوجد منتجات، اضغط "إضافة منتج" لإضافة أول منتج.' : 'No products yet. Click "Add Product" to get started!'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in-up">
          {filteredProducts.map((prod) => {
            const discountedPrice = prod.discount ? prod.price * (1 - prod.discount / 100) : null;
            return (
              <div key={prod._id} className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xl group hover:shadow-2xl transition-all duration-500 flex flex-col">
                {/* Image */}
                <div className="h-44 bg-slate-50 flex items-center justify-center relative overflow-hidden group-hover:bg-primary/5 transition-colors">
                  {prod.image ? (
                    <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  ) : (
                    <Package size={64} strokeWidth={1} className="text-slate-200 group-hover:text-primary/40 transition-colors" />
                  )}
                  {prod.stock < 10 && (
                    <div className={`absolute top-3 ${isAr ? 'left-3' : 'right-3'} bg-orange-100 text-orange-600 px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest shadow-sm`}>
                      {isAr ? 'مخزون منخفض' : 'Low Stock'}
                    </div>
                  )}
                  {prod.discount > 0 && (
                    <div className={`absolute top-3 ${isAr ? 'right-3' : 'left-3'} bg-red-500 text-white px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest shadow-sm`}>
                      -{prod.discount}%
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className={`p-5 flex-1 flex flex-col ${isAr ? 'text-right' : ''}`}>
                  <span className="text-[9px] font-black uppercase tracking-widest text-primary mb-1.5 block">{prod.category}</span>
                  <h3 className="text-base font-black text-slate-900 leading-tight mb-1 group-hover:text-primary transition-colors line-clamp-2">{prod.name}</h3>
                  {prod.description && <p className="text-xs text-slate-400 font-bold mb-3 line-clamp-2">{prod.description}</p>}

                  <div className="mt-auto pt-4 flex items-end justify-between border-t border-slate-50">
                    <div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">{isAr ? 'السعر' : 'Price'}</span>
                      <div className={`flex items-center gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                        {discountedPrice ? (
                          <>
                            <span className="text-xl font-black font-display text-primary leading-none">{discountedPrice.toFixed(0)} <span className="text-xs text-slate-400">{isAr ? 'ج.م' : 'EGP'}</span></span>
                            <span className="text-sm line-through text-slate-300 font-bold">{prod.price}</span>
                          </>
                        ) : (
                          <span className="text-xl font-black font-display text-slate-900 leading-none">{prod.price} <span className="text-xs text-slate-400">{isAr ? 'ج.م' : 'EGP'}</span></span>
                        )}
                      </div>
                    </div>
                    <div className={isAr ? 'text-right' : 'text-right'}>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">{isAr ? 'المتاح' : 'Stock'}</span>
                      <span className={`text-xl font-black leading-none ${prod.stock < 10 ? 'text-orange-500' : 'text-slate-900'}`}>{prod.stock}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className={`border-t border-slate-50 flex bg-slate-50/50 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <button
                    onClick={() => openEdit(prod)}
                    className="flex-1 py-3 text-slate-400 hover:text-primary hover:bg-white font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
                  >
                    <Edit size={14}/> {isAr ? 'تعديل' : 'Edit'}
                  </button>
                  <div className="w-px bg-slate-100"></div>
                  <button
                    onClick={() => handleDelete(prod._id)}
                    className="flex-1 py-3 text-red-400 hover:text-red-600 hover:bg-red-50 font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
                  >
                    <Trash2 size={14}/> {isAr ? 'حذف' : 'Delete'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal isOpen={showModal} onClose={closeModal}>
        <div className={`p-8 md:p-10 ${isAr ? 'text-right' : 'text-left'}`}>
          {/* Modal Header */}
          <div className={`flex items-center justify-between mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
            <div className={isAr ? 'text-right' : ''}>
              <h3 className="text-2xl font-black font-display text-slate-900">
                {editProduct ? (isAr ? 'تعديل المنتج' : 'Edit Product') : (isAr ? 'إضافة منتج جديد' : 'Add New Product')}
              </h3>
              {editProduct && <p className="text-xs font-bold text-slate-400 mt-1 truncate max-w-xs">{editProduct.name}</p>}
            </div>
            <button onClick={closeModal} className="text-slate-400 hover:text-red-500 p-2 bg-slate-50 hover:bg-red-50 rounded-full transition-all"><X size={20}/></button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 max-h-[65vh] overflow-y-auto pr-1">
            {/* Image Upload */}
            <div>
              <label className="block text-sm font-black text-slate-900 mb-2">{isAr ? 'صورة المنتج' : 'Product Image'}</label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="relative w-full h-40 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all overflow-hidden group"
              >
                {imagePreview ? (
                  <>
                    <img src={imagePreview} alt="preview" className="w-full h-full object-cover absolute inset-0 rounded-xl" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                      <div className="text-white text-xs font-black flex items-center gap-2"><ImagePlus size={18}/> {isAr ? 'تغيير الصورة' : 'Change Image'}</div>
                    </div>
                  </>
                ) : (
                  <>
                    <ImagePlus size={32} className="text-slate-300 mb-2" />
                    <p className="text-xs font-black text-slate-400">{isAr ? 'اضغط لرفع صورة المنتج' : 'Click to upload product image'}</p>
                    <p className="text-[10px] text-slate-300 mt-1">JPG, PNG, WEBP</p>
                  </>
                )}
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-black text-slate-900 mb-2">{isAr ? 'اسم المنتج' : 'Product Name'}</label>
              <input
                type="text" required
                value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}
                placeholder={isAr ? 'مثال: جهاز قياس ضغط الدم' : 'e.g. Blood Pressure Monitor'}
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold text-sm"
                dir="auto"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-black text-slate-900 mb-2">{isAr ? 'وصف المنتج' : 'Description'}</label>
              <textarea
                rows="2"
                value={form.description} onChange={(e) => setForm({...form, description: e.target.value})}
                placeholder={isAr ? 'وصف مختصر للمنتج...' : 'Short product description...'}
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm resize-none"
                dir="auto"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-black text-slate-900 mb-2">{isAr ? 'فئة المنتج' : 'Category'}</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button key={cat} type="button" onClick={() => setForm({...form, category: cat})}
                    className={`px-4 py-2 rounded-xl border-2 font-black text-xs transition-all ${form.category === cat ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 bg-white text-slate-400 hover:bg-slate-50'}`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price, Stock, Discount */}
            <div className={`grid grid-cols-3 gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
              <div>
                <label className="block text-sm font-black text-slate-900 mb-2">
                  <span className={`flex items-center gap-1 ${isAr ? 'flex-row-reverse' : ''}`}><DollarSign size={14}/> {isAr ? 'السعر (ج.م)' : 'Price'}</span>
                </label>
                <input type="number" required min="0" step="0.01"
                  value={form.price} onChange={(e) => setForm({...form, price: e.target.value})}
                  placeholder="0.00"
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-black text-slate-900 mb-2">
                  <span className={`flex items-center gap-1 ${isAr ? 'flex-row-reverse' : ''}`}><Archive size={14}/> {isAr ? 'الكمية' : 'Stock'}</span>
                </label>
                <input type="number" min="0"
                  value={form.stock} onChange={(e) => setForm({...form, stock: e.target.value})}
                  placeholder="0"
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-black text-slate-900 mb-2">
                  <span className={`flex items-center gap-1 ${isAr ? 'flex-row-reverse' : ''}`}><Percent size={14}/> {isAr ? 'الخصم %' : 'Discount %'}</span>
                </label>
                <input type="number" min="0" max="100"
                  value={form.discount} onChange={(e) => setForm({...form, discount: e.target.value})}
                  placeholder="0"
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-red-400/50 outline-none transition-all font-bold text-sm"
                />
              </div>
            </div>

            {/* Live Price Preview */}
            {form.price && form.discount > 0 && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-between">
                <span className="text-xs font-black text-red-500 uppercase tracking-widest">{isAr ? 'السعر بعد الخصم' : 'Price after discount'}</span>
                <span className="text-xl font-black text-red-600">
                  {(parseFloat(form.price) * (1 - parseFloat(form.discount) / 100)).toFixed(2)} {isAr ? 'ج.م' : 'EGP'}
                </span>
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-4 bg-primary hover:bg-primary/90 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/30 transition-all flex items-center justify-center gap-2 sticky bottom-0"
            >
              {loading ? <Loader2 size={20} className="animate-spin" /> : editProduct
                ? <><Edit size={18}/> {isAr ? 'حفظ التعديلات' : 'Save Changes'}</>
                : <><Plus size={18}/> {isAr ? 'إضافة المنتج للمتجر' : 'Add to Store'}</>
              }
            </button>
          </form>
        </div>
      </Modal>

    </div>
  );
};

export default AdminProductsPage;
