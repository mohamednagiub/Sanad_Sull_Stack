import React from 'react';
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
import { useTranslation } from 'react-i18next';
import { BookOpen, Plus, Video, Loader2, X, Lightbulb, GraduationCap } from 'lucide-react';
import { adminContentSchema, AdminContentFormValues } from '../../validation/adminContentSchema';

interface AdminContentFormProps {
  activeTab: 'article' | 'video' | 'tip' | 'course';
  loading: boolean;
  onClose: () => void;
  onSubmit: (values: AdminContentFormValues, helpers: FormikHelpers<AdminContentFormValues>) => Promise<void>;
}

const CONTENT_TABS = [
  { id: 'article', labelAr: 'المقالات الطبية', labelEn: 'Medical Articles', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'video', labelAr: 'فيديوهات توعوية', labelEn: 'Awareness Videos', icon: <Video className="w-4 h-4" /> },
  { id: 'tip', labelAr: 'نصائح يومية', labelEn: 'Daily Tips', icon: <Lightbulb className="w-4 h-4" /> },
  { id: 'course', labelAr: 'الدورات التدريبية', labelEn: 'Training Courses', icon: <GraduationCap className="w-4 h-4" /> },
];

const AdminContentForm: React.FC<AdminContentFormProps> = ({
  activeTab,
  loading,
  onClose,
  onSubmit,
}) => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const initialValues: AdminContentFormValues = {
    title: '',
    type: activeTab,
    description: '',
    category: '',
    url: '',
    duration: '',
    modules: '',
    instructor: '',
  };

  return (
    <div className={`p-8 md:p-10 ${isAr ? 'text-right' : 'text-left'}`}>
      <div className={`flex items-center justify-between mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
        <h3 className="text-2xl font-black font-display text-slate-900">
          {isAr ? 'إضافة محتوى جديد' : 'Add New Content'}
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-red-500 p-2 bg-slate-50 hover:bg-red-50 rounded-full transition-all focus:outline-none"
        >
          <X size={20} />
        </button>
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={adminContentSchema}
        onSubmit={onSubmit}
        enableReinitialize
      >
        {({ isSubmitting, values, setFieldValue }) => (
          <Form className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-black text-slate-900 mb-2">
                {isAr ? 'عنوان المحتوى' : 'Content Title'}
              </label>
              <Field
                type="text"
                name="title"
                dir="auto"
                placeholder={isAr ? 'مثال: طرق الوقاية من الانفلونزا' : 'e.g. Flu prevention'}
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold text-sm"
              />
              <ErrorMessage name="title" component="p" className="mt-1 text-xs text-red-500 font-bold" />
            </div>

            {/* Content Type */}
            <div>
              <label className="block text-sm font-black text-slate-900 mb-2">
                {isAr ? 'نوع المحتوى' : 'Content Type'}
              </label>
              <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 ${isAr ? 'dir-rtl' : ''}`}>
                {CONTENT_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFieldValue('type', tab.id)}
                    className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all font-black text-[10px] uppercase tracking-widest ${values.type === tab.id ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 bg-white text-slate-400 hover:bg-slate-50'}`}
                  >
                    {tab.icon}
                    {isAr ? tab.labelAr : tab.labelEn}
                  </button>
                ))}
              </div>
              <ErrorMessage name="type" component="p" className="mt-1 text-xs text-red-500 font-bold" />
            </div>

            {/* Dynamic Fields */}
            {values.type === 'video' && (
              <div className={`flex gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <label className="block text-sm font-black text-slate-900 mb-2">
                    {isAr ? 'المدة الزمنية' : 'Duration'}
                  </label>
                  <Field
                    type="text"
                    name="duration"
                    placeholder="مثال: 12:45"
                    dir="auto"
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-black text-slate-900 mb-2">
                    {isAr ? 'رابط الفيديو (URL)' : 'Video URL'}
                  </label>
                  <Field
                    type="url"
                    name="url"
                    placeholder="https://..."
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm text-left"
                  />
                  <ErrorMessage name="url" component="p" className="mt-1 text-xs text-red-500 font-bold" />
                </div>
              </div>
            )}

            {values.type === 'course' && (
              <>
                <div className={`flex gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <div className="flex-1">
                    <label className="block text-sm font-black text-slate-900 mb-2">
                      {isAr ? 'المحاضر' : 'Instructor'}
                    </label>
                    <Field
                      type="text"
                      name="instructor"
                      placeholder={isAr ? 'اسم المحاضر' : 'Instructor Name'}
                      dir="auto"
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm"
                    />
                    <ErrorMessage name="instructor" component="p" className="mt-1 text-xs text-red-500 font-bold" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-black text-slate-900 mb-2">
                      {isAr ? 'إجمالي المدة' : 'Total Duration'}
                    </label>
                    <Field
                      type="text"
                      name="duration"
                      placeholder={isAr ? 'مثال: 4 ساعات' : 'e.g. 4 Hours'}
                      dir="auto"
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-black text-slate-900 mb-2">
                    {isAr ? 'عدد الوحدات / الفصول' : 'Modules Count'}
                  </label>
                  <Field
                    type="text"
                    name="modules"
                    placeholder={isAr ? 'مثال: 5 وحدات متكاملة' : 'e.g. 5 Modules'}
                    dir="auto"
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm"
                  />
                  <ErrorMessage name="modules" component="p" className="mt-1 text-xs text-red-500 font-bold" />
                </div>
              </>
            )}

            {values.type === 'tip' && (
              <div>
                <label className="block text-sm font-black text-slate-900 mb-2">
                  {isAr ? 'تصنيف (Tag)' : 'Category Tag'}
                </label>
                <Field
                  type="text"
                  name="category"
                  placeholder={isAr ? 'مثال: تواصل أُسري' : 'e.g. Family Care'}
                  dir="auto"
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm"
                />
              </div>
            )}

            {values.type !== 'video' && (
              <div>
                <label className="block text-sm font-black text-slate-900 mb-2">
                  {isAr
                    ? values.type === 'tip'
                      ? 'محتوى النصيحة'
                      : values.type === 'course'
                        ? 'وصف الدورة (ماذا سيتعلم المريض)'
                        : 'محتوى المقال بالكامل'
                    : 'Description or Text'}
                </label>
                <Field
                  as="textarea"
                  name="description"
                  rows={values.type === 'tip' ? 3 : 5}
                  dir="auto"
                  placeholder={isAr ? 'اكتب المحتوى الطـبي هـنا...' : 'Write the text here...'}
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold text-sm resize-none"
                />
                <ErrorMessage name="description" component="p" className="mt-1 text-xs text-red-500 font-bold" />
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting || loading}
              className="w-full py-4 bg-primary hover:bg-primary/90 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/30 hover:shadow-primary/50 transition-all flex items-center justify-center gap-2 mt-4"
            >
              {isSubmitting || loading
                ? <Loader2 size={24} className="animate-spin" />
                : <><Plus size={20} /> {isAr ? 'نشر المحتوى للمرضى' : 'Publish to Patients'}</>
              }
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AdminContentForm;
