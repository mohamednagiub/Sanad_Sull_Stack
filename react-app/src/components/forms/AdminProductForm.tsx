import React, { useRef, useState } from 'react';
import { Formik, Form, Field, ErrorMessage, FormikHelpers, useFormikContext } from 'formik';
import { useTranslation } from 'react-i18next';
import {
  Plus, Loader2, X,
  DollarSign, Archive, ImagePlus, Percent, Edit,
} from 'lucide-react';
import { adminProductSchema, AdminProductFormValues } from '../../validation/adminProductSchema';
import { Product } from '../../types';

interface AdminProductFormProps {
  editProduct: Product | null;
  loading: boolean;
  onClose: () => void;
  onSubmit: (values: AdminProductFormValues, helpers: FormikHelpers<AdminProductFormValues>) => Promise<void>;
}

const CATEGORIES_EN = ['Medical Devices', 'Supplies', 'Medications', 'Rehab Gear', 'Health Tech'];
const CATEGORIES_AR = ['أجهزة طبية', 'مستلزمات', 'أدوية', 'معدات تأهيل', 'تقنية صحية'];

// ── Inner form body — standalone component so useState/useRef are valid hooks ─
interface FormFieldsProps {
  editProduct: Product | null;
  loading: boolean;
  isAr: boolean;
  categories: string[];
}

const ProductFormFields: React.FC<FormFieldsProps> = ({ editProduct, loading, isAr, categories }) => {
  const { isSubmitting, values, setFieldValue } = useFormikContext<AdminProductFormValues>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imagePreview, setImagePreview] = useState<string>(editProduct?.image || '');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
        setFieldValue('image', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <Form className="space-y-5 max-h-[65vh] overflow-y-auto pr-1">
      {/* Image Upload */}
      <div>
        <label className="block text-sm font-black text-slate-900 mb-2">
          {isAr ? 'صورة المنتج' : 'Product Image'}
        </label>
        <div
          onClick={() => fileInputRef.current?.click()}
          className="relative w-full h-40 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all overflow-hidden group"
        >
          {imagePreview ? (
            <>
              <img src={imagePreview} alt="preview" className="w-full h-full object-cover absolute inset-0 rounded-xl" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                <div className="text-white text-xs font-black flex items-center gap-2">
                  <ImagePlus size={18} /> {isAr ? 'تغيير الصورة' : 'Change Image'}
                </div>
              </div>
            </>
          ) : (
            <>
              <ImagePlus size={32} className="text-slate-300 mb-2" />
              <p className="text-xs font-black text-slate-400">
                {isAr ? 'اضغط لرفع صورة المنتج' : 'Click to upload product image'}
              </p>
              <p className="text-[10px] text-slate-300 mt-1">JPG, PNG, WEBP</p>
            </>
          )}
        </div>
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
      </div>

      {/* Name */}
      <div>
        <label className="block text-sm font-black text-slate-900 mb-2">
          {isAr ? 'اسم المنتج' : 'Product Name'}
        </label>
        <Field type="text" name="name" dir="auto"
          placeholder={isAr ? 'مثال: جهاز قياس ضغط الدم' : 'e.g. Blood Pressure Monitor'}
          className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold text-sm"
        />
        <ErrorMessage name="name" component="p" className="mt-1 text-xs text-red-500 font-bold" />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-black text-slate-900 mb-2">
          {isAr ? 'وصف المنتج' : 'Description'}
        </label>
        <Field as="textarea" rows={2} name="description" dir="auto"
          placeholder={isAr ? 'وصف مختصر للمنتج...' : 'Short product description...'}
          className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm resize-none"
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-black text-slate-900 mb-2">
          {isAr ? 'فئة المنتج' : 'Category'}
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button key={cat} type="button" onClick={() => setFieldValue('category', cat)}
              className={`px-4 py-2 rounded-xl border-2 font-black text-xs transition-all ${values.category === cat ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 bg-white text-slate-400 hover:bg-slate-50'}`}
            >
              {cat}
            </button>
          ))}
        </div>
        <ErrorMessage name="category" component="p" className="mt-1 text-xs text-red-500 font-bold" />
      </div>

      {/* Price, Stock, Discount */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-sm font-black text-slate-900 mb-2">
            <span className={`flex items-center gap-1 ${isAr ? 'flex-row-reverse' : ''}`}>
              <DollarSign size={14} /> {isAr ? 'السعر (ج.م)' : 'Price'}
            </span>
          </label>
          <Field type="number" name="price" min="0" step="0.01" placeholder="0.00"
            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm"
          />
          <ErrorMessage name="price" component="p" className="mt-1 text-xs text-red-500 font-bold" />
        </div>
        <div>
          <label className="block text-sm font-black text-slate-900 mb-2">
            <span className={`flex items-center gap-1 ${isAr ? 'flex-row-reverse' : ''}`}>
              <Archive size={14} /> {isAr ? 'الكمية' : 'Stock'}
            </span>
          </label>
          <Field type="number" name="stock" min="0" placeholder="0"
            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm"
          />
          <ErrorMessage name="stock" component="p" className="mt-1 text-xs text-red-500 font-bold" />
        </div>
        <div>
          <label className="block text-sm font-black text-slate-900 mb-2">
            <span className={`flex items-center gap-1 ${isAr ? 'flex-row-reverse' : ''}`}>
              <Percent size={14} /> {isAr ? 'الخصم %' : 'Discount %'}
            </span>
          </label>
          <Field type="number" name="discount" min="0" max="100" placeholder="0"
            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-red-400/50 outline-none transition-all font-bold text-sm"
          />
          <ErrorMessage name="discount" component="p" className="mt-1 text-xs text-red-500 font-bold" />
        </div>
      </div>

      {/* Live Price Preview */}
      {values.price && Number(values.discount) > 0 && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-between">
          <span className="text-xs font-black text-red-500 uppercase tracking-widest">
            {isAr ? 'السعر بعد الخصم' : 'Price after discount'}
          </span>
          <span className="text-xl font-black text-red-600">
            {(Number(values.price) * (1 - Number(values.discount) / 100)).toFixed(2)} {isAr ? 'ج.م' : 'EGP'}
          </span>
        </div>
      )}

      <button type="submit" disabled={isSubmitting || loading}
        className="w-full py-4 bg-primary hover:bg-primary/90 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/30 transition-all flex items-center justify-center gap-2 sticky bottom-0"
      >
        {isSubmitting || loading
          ? <Loader2 size={20} className="animate-spin" />
          : editProduct
            ? <><Edit size={18} /> {isAr ? 'حفظ التعديلات' : 'Save Changes'}</>
            : <><Plus size={18} /> {isAr ? 'إضافة المنتج للمتجر' : 'Add to Store'}</>
        }
      </button>
    </Form>
  );
};

// ── Public exported wrapper ──────────────────────────────────────────────────
const AdminProductForm: React.FC<AdminProductFormProps> = ({
  editProduct,
  loading,
  onClose,
  onSubmit,
}) => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const categories = isAr ? CATEGORIES_AR : CATEGORIES_EN;

  const initialValues: AdminProductFormValues = {
    name: editProduct?.name || '',
    description: editProduct?.description || '',
    category: editProduct?.category || '',
    price: editProduct?.price ?? ('' as unknown as number),
    stock: editProduct?.stock ?? ('' as unknown as number),
    discount: editProduct?.discount ?? ('' as unknown as number),
    image: editProduct?.image || '',
  };

  return (
    <div className={`p-8 md:p-10 ${isAr ? 'text-right' : 'text-left'}`}>
      {/* Modal Header */}
      <div className={`flex items-center justify-between mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className={isAr ? 'text-right' : ''}>
          <h3 className="text-2xl font-black font-display text-slate-900">
            {editProduct
              ? (isAr ? 'تعديل المنتج' : 'Edit Product')
              : (isAr ? 'إضافة منتج جديد' : 'Add New Product')}
          </h3>
          {editProduct && (
            <p className="text-xs font-bold text-slate-400 mt-1 truncate max-w-xs">{editProduct.name}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-red-500 p-2 bg-slate-50 hover:bg-red-50 rounded-full transition-all"
        >
          <X size={20} />
        </button>
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={adminProductSchema}
        onSubmit={onSubmit}
        enableReinitialize
      >
        <ProductFormFields
          editProduct={editProduct}
          loading={loading}
          isAr={isAr}
          categories={categories}
        />
      </Formik>
    </div>
  );
};

export default AdminProductForm;
