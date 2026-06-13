import React from 'react';
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
import { useTranslation } from 'react-i18next';
import {
  X, Image as ImageIcon, Send, Loader2, Trash2,
} from 'lucide-react';
import { communityPostSchema, CommunityPostFormValues } from '../../validation/communityPostSchema';
import { API_BASE_URL } from '../../config';

const API_SERVER_URL = API_BASE_URL.replace('/api', '');

interface CommunityPostFormProps {
  user: { name?: string; profileImage?: string } | null;
  uploading: boolean;
  loading: boolean;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onClose: () => void;
  onSubmit: (values: CommunityPostFormValues, helpers: FormikHelpers<CommunityPostFormValues>) => Promise<void>;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>, setFieldValue: (field: string, value: unknown) => void) => void;
}

const POST_TAGS = [
  { id: 'Discussion', labelAr: 'مناقشة', labelEn: 'Discussion' },
  { id: 'Question', labelAr: 'سؤال', labelEn: 'Question' },
  { id: 'Success', labelAr: 'نجاح', labelEn: 'Success' },
  { id: 'Tip', labelAr: 'نصيحة', labelEn: 'Tip' },
];

const INITIAL_VALUES: CommunityPostFormValues = {
  content: '',
  tag: 'Discussion',
  image: null,
};

const CommunityPostForm: React.FC<CommunityPostFormProps> = ({
  user,
  uploading,
  loading,
  fileInputRef,
  onClose,
  onSubmit,
  onImageUpload,
}) => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <Formik
      initialValues={INITIAL_VALUES}
      validationSchema={communityPostSchema}
      onSubmit={onSubmit}
    >
      {({ isSubmitting, values, setFieldValue }) => (
        <div className="p-8 md:p-12">
          <div className={`flex items-center justify-between mb-12 ${isAr ? 'flex-row-reverse' : ''}`}>
            <div className={isAr ? 'text-right' : 'text-left'}>
              <h2 className="text-3xl font-black text-slate-900 font-display uppercase tracking-tight mb-1">
                {isAr ? 'مشاركة فكرتك' : 'Share Your Thought'}
              </h2>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[9px]">
                {isAr ? 'اكتب منشورك وسيراه مجتمع سند' : 'Your post will be visible to everyone on Sanad'}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-3 bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-2xl transition-all shadow-sm"
            >
              <X size={24} />
            </button>
          </div>

          <Form className="space-y-10">
            <div className={`flex gap-5 ${isAr ? 'flex-row-reverse' : ''}`}>
              <img
                src={user?.profileImage || `https://ui-avatars.com/api/?name=${user?.name}`}
                className="w-12 h-12 rounded-2xl object-cover shadow-md shrink-0"
                alt="Me"
              />
              <div className="flex-1 relative">
                <Field
                  as="textarea"
                  name="content"
                  placeholder={isAr ? 'بماذا تفكر؟...' : "What's on your mind today?"}
                  className={`w-full min-h-[200px] bg-slate-50/50 border-2 border-slate-100 rounded-[2rem] p-8 text-slate-900 font-medium text-lg outline-none focus:ring-8 focus:ring-primary/5 focus:bg-white focus:border-primary/20 transition-all resize-none shadow-inner ${isAr ? 'text-right' : 'text-left'}`}
                  autoFocus
                />
                {values.image && (
                  <div className="mt-6 relative rounded-2xl overflow-hidden group">
                    <img
                      src={`${API_SERVER_URL}${values.image}`}
                      className="w-full max-h-[300px] object-cover"
                      alt="Preview"
                    />
                    <button
                      type="button"
                      onClick={() => setFieldValue('image', null)}
                      className="absolute top-4 right-4 p-2 bg-red-600 text-white rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
                <div className={`absolute bottom-6 ${isAr ? 'left-8' : 'right-8'} text-[10px] font-black text-slate-300 uppercase tracking-widest`}>
                  {(values.content?.length || 0)} / 1000
                </div>
              </div>
            </div>
            <ErrorMessage name="content" component="p" className="text-xs text-red-500 font-bold -mt-6" />

            {/* Tags + Image + Submit */}
            <div className={`flex flex-col md:flex-row items-center gap-6 pt-6 border-t border-slate-50 ${isAr ? 'md:flex-row-reverse' : ''}`}>
              <div className={`flex flex-wrap gap-2 flex-1 justify-center md:justify-start ${isAr ? 'flex-row-reverse' : ''}`}>
                {POST_TAGS.map((tag) => (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => setFieldValue('tag', tag.id)}
                    className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${values.tag === tag.id ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-400 border-slate-100 hover:border-primary hover:text-primary'}`}
                  >
                    {isAr ? tag.labelAr : tag.labelEn}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={(e) => onImageUpload(e, setFieldValue)}
                  className="hidden"
                  accept="image/*"
                />
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="p-4 bg-slate-50 text-slate-400 hover:text-primary hover:bg-white rounded-2xl transition-all border border-slate-100 shadow-sm"
                  title="Add Image"
                >
                  {uploading ? <Loader2 size={24} className="animate-spin" /> : <ImageIcon size={24} />}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || loading || uploading}
                  className="px-12 py-5 bg-primary text-white rounded-[1.5rem] font-black shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100 flex items-center gap-3 uppercase tracking-widest text-[11px] min-w-[180px] justify-center"
                >
                  {isSubmitting || loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                  {isAr ? 'نشر المنشور' : 'Publish Post'}
                </button>
              </div>
            </div>
            <ErrorMessage name="tag" component="p" className="text-xs text-red-500 font-bold" />
          </Form>
        </div>
      )}
    </Formik>
  );
};

export default CommunityPostForm;
