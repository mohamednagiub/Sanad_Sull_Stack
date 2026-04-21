import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { BookOpen, Plus, Image as ImageIcon, Search, Edit3, Trash2, Video, Loader2, X, Lightbulb, GraduationCap } from 'lucide-react';
import { fetchAdminContent, createAdminContent, deleteAdminContent } from '../../store/slices/adminSlice';
import Modal from '../../components/Modal';

const AdminContentPage = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const dispatch = useDispatch();
  const { content, loading, error } = useSelector((state) => state.admin);
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeTab, setActiveTab] = useState('article');
  
  const initialState = { title: '', type: 'article', description: '', category: '', url: '', duration: '', modules: '', instructor: '' };
  const [newContent, setNewContent] = useState(initialState);

  useEffect(() => {
    dispatch(fetchAdminContent());
  }, [dispatch]);

  const filteredContent = Array.isArray(content) ? content.filter(c => c.type === activeTab) : [];

  const adminTabs = [
    { id: 'article', label: isAr ? 'المقالات الطبية' : 'Medical Articles', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'video', label: isAr ? 'فيديوهات توعوية' : 'Awareness Videos', icon: <Video className="w-4 h-4" /> },
    { id: 'tip', label: isAr ? 'نصائح يومية' : 'Daily Tips', icon: <Lightbulb className="w-4 h-4" /> },
    { id: 'course', label: isAr ? 'الدورات التدريبية' : 'Training Courses', icon: <GraduationCap className="w-4 h-4" /> },
  ];

  const handleDelete = (id) => {
    if(window.confirm(isAr ? 'هل أنت متأكد من حذف هذا المحتوى نهائياً؟ سيرتفع فوراً عن أيدي المرضى.' : 'Are you sure you want to permanently delete this content? it will instantly be removed for patients.')) {
      dispatch(deleteAdminContent(id));
    }
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if(newContent.title) {
      dispatch(createAdminContent(newContent));
      setShowAddModal(false);
      setNewContent({...initialState, type: activeTab});
    }
  };

  return (
    <div className={`p-6 md:p-10 max-w-[1600px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className={isAr ? 'text-right' : ''}>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-none font-display">
            {isAr ? 'إدارة المحتوى التعليمي' : 'Educational Content'}
          </h2>
          <p className="text-slate-500 mt-2 font-bold text-sm">
            {isAr ? 'إضافة وتعديل المقالات والفيديوهات الطبية التوعوية' : 'Add and manage medical awareness articles and videos'}
          </p>
        </div>
        <button onClick={() => { setNewContent({...initialState, type: activeTab}); setShowAddModal(true); }} className="px-6 py-3.5 bg-primary text-white font-black rounded-2xl shadow-lg hover:shadow-primary/30 transition-all text-xs uppercase tracking-widest flex items-center gap-2">
          <Plus size={18} /> {isAr ? 'إضافة محتوى جديد' : 'Add New Content'}
        </button>
      </div>

      {/* Tabs Layout */}
      <div className={`flex flex-wrap items-center gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-100 ${isAr ? 'justify-end' : 'justify-start'}`}>
        {adminTabs.map((tab) => (
           <button 
             key={tab.id}
             onClick={() => setActiveTab(tab.id)}
             className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-white text-primary shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'} ${isAr ? 'flex-row-reverse' : ''}`}
           >
              {tab.icon} {tab.label}
           </button>
        ))}
      </div>

      {/* Grid */}
      {loading && filteredContent.length === 0 ? (
        <div className="flex items-center justify-center py-20"><Loader2 size={40} className="text-primary animate-spin" /></div>
      ) : error ? (
        <div className="p-10 text-center text-red-500 font-bold bg-red-50 rounded-[2.5rem]">{typeof error === 'string' ? error : 'Error loading content'}</div>
      ) : filteredContent.length === 0 ? (
        <div className="p-20 flex flex-col items-center justify-center text-center text-slate-400 font-bold bg-slate-50 border border-slate-100 rounded-[3rem]">
           <BookOpen size={48} className="text-slate-300 mb-4" />
           {isAr ? `لا يوجد محتوى (${adminTabs.find(t=>t.id===activeTab)?.label}) منشور حالياً` : 'No content published in this category'}
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
        {filteredContent.map((item) => (
          <div key={item._id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden group hover:shadow-2xl transition-all flex flex-col">
            {/* Thumbnail Placeholder */}
            <div className={`h-48 flex items-center justify-center relative overflow-hidden shrink-0 ${item.type==='video' ? 'bg-slate-900 border-b-4 border-primary' : 'bg-slate-100'}`}>
               {item.type === 'video' ? <Video size={48} className="text-white/40" /> : 
                item.type === 'tip' ? <Lightbulb size={48} className="text-orange-500/40" /> :
                item.type === 'course' ? <GraduationCap size={48} className="text-blue-500/40" /> :
                <ImageIcon size={48} className="text-primary/40" />}
               
               <div className={`absolute top-4 ${isAr ? 'right-4' : 'left-4'} px-3 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-900 shadow-sm`}>
                 {item.type}
               </div>
            </div>
            
            <div className="p-6 space-y-4 flex flex-col flex-1">
               <h3 className="text-xl font-black text-slate-900 leading-tight group-hover:text-primary transition-colors">{item.title}</h3>
               <div className={`flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest ${isAr ? 'flex-row-reverse' : ''}`}>
                  <span>{item.author}</span>
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
               </div>
               
               <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed flex-1" dir="auto">{item.description}</p>
               
               <div className={`pt-4 mt-4 border-t border-slate-50 flex items-center gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <button className="flex-1 py-3 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all">
                     <Edit3 size={16}/> {isAr ? 'عرض وتعديل' : 'View & Edit'}
                  </button>
                  <button onClick={() => handleDelete(item._id)} className="p-3 bg-red-50 hover:bg-red-500 hover:text-white text-red-500 rounded-xl transition-all outline-none">
                     <Trash2 size={16}/>
                  </button>
               </div>
            </div>
          </div>
        ))}
      </div>
      )}

      {/* Add Content Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)}>
        <div className={`p-8 md:p-10 ${isAr ? 'text-right' : 'text-left'}`}>
          <div className={`flex items-center justify-between mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
             <h3 className="text-2xl font-black font-display text-slate-900">{isAr ? 'إضافة محتوى جديد' : 'Add New Content'}</h3>
             <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-red-500 p-2 bg-slate-50 hover:bg-red-50 rounded-full transition-all focus:outline-none"><X size={20}/></button>
          </div>
          <form onSubmit={handleAddSubmit} className="space-y-6">
             <div>
                <label className="block text-sm font-black text-slate-900 mb-2">{isAr ? 'عنوان المحتوى' : 'Content Title'}</label>
                <input type="text" required value={newContent.title} onChange={(e) => setNewContent({...newContent, title: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold text-sm" dir="auto" placeholder={isAr ? 'مثال: طرق الوقاية من الانفلونزا' : 'e.g. Flu prevention'}/>
             </div>
             <div>
                <label className="block text-sm font-black text-slate-900 mb-2">{isAr ? 'نوع المحتوى' : 'Content Type'}</label>
                <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 ${isAr ? 'dir-rtl' : ''}`}>
                   {adminTabs.map((tab) => (
                      <button 
                        key={tab.id}
                        type="button" 
                        onClick={() => setNewContent({...newContent, type: tab.id})} 
                        className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all font-black text-[10px] uppercase tracking-widest ${newContent.type === tab.id ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 bg-white text-slate-400 hover:bg-slate-50'}`}
                      >
                         {tab.icon} {tab.label}
                      </button>
                   ))}
                </div>
             </div>

             
             {/* Dynamic Fields based on Type */}
             {newContent.type === 'video' && (
                <div className={`flex gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                   <div className="flex-1">
                      <label className="block text-sm font-black text-slate-900 mb-2">{isAr ? 'المدة الزمنية' : 'Duration'}</label>
                      <input type="text" placeholder="مثال: 12:45" value={newContent.duration} onChange={(e) => setNewContent({...newContent, duration: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm" dir="auto"/>
                   </div>
                   <div className="flex-1">
                      <label className="block text-sm font-black text-slate-900 mb-2">{isAr ? 'رابط الفيديو (URL)' : 'Video URL'}</label>
                      <input type="url" placeholder="https://..." value={newContent.url} onChange={(e) => setNewContent({...newContent, url: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm text-left"/>
                   </div>
                </div>
             )}

             {newContent.type === 'course' && (
                <>
                   <div className={`flex gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                      <div className="flex-1">
                         <label className="block text-sm font-black text-slate-900 mb-2">{isAr ? 'المحاضر' : 'Instructor'}</label>
                         <input type="text" required placeholder={isAr ? 'اسم المحاضر' : 'Instructor Name'} value={newContent.instructor} onChange={(e) => setNewContent({...newContent, instructor: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm" dir="auto"/>
                      </div>
                      <div className="flex-1">
                         <label className="block text-sm font-black text-slate-900 mb-2">{isAr ? 'إجمالي المدة' : 'Total Duration'}</label>
                         <input type="text" required placeholder={isAr ? 'مثال: 4 ساعات' : 'e.g. 4 Hours'} value={newContent.duration} onChange={(e) => setNewContent({...newContent, duration: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm" dir="auto"/>
                      </div>
                   </div>
                   <div>
                      <label className="block text-sm font-black text-slate-900 mb-2">{isAr ? 'عدد الوحدات / الفصول' : 'Modules Count'}</label>
                      <input type="text" required placeholder={isAr ? 'مثال: 5 وحدات متكاملة' : 'e.g. 5 Modules'} value={newContent.modules} onChange={(e) => setNewContent({...newContent, modules: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm" dir="auto"/>
                   </div>
                </>
             )}

             {newContent.type === 'tip' && (
                <div>
                   <label className="block text-sm font-black text-slate-900 mb-2">{isAr ? 'تصنيف (Tag)' : 'Category Tag'}</label>
                   <input type="text" required placeholder={isAr ? 'مثال: تواصل أُسري' : 'e.g. Family Care'} value={newContent.category} onChange={(e) => setNewContent({...newContent, category: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 outline-none transition-all font-bold text-sm" dir="auto"/>
                </div>
             )}

             {newContent.type !== 'video' && (
                <div>
                   <label className="block text-sm font-black text-slate-900 mb-2">
                     {isAr ? (newContent.type === 'tip' ? 'محتوى النصيحة' : newContent.type === 'course' ? 'وصف الدورة (ماذا سيتعلم المريض)' : 'محتوى المقال بالكامل') : 'Description or Text'}
                   </label>
                   <textarea required rows={newContent.type === 'tip' ? "3" : "5"} value={newContent.description} onChange={(e) => setNewContent({...newContent, description: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold text-sm resize-none" dir="auto" placeholder={isAr ? 'اكتب المحتوى الطـبي هـنا...' : 'Write the text here...'}></textarea>
                </div>
             )}

             <button type="submit" disabled={loading} className="w-full py-4 bg-primary hover:bg-primary/90 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/30 hover:shadow-primary/50 transition-all flex items-center justify-center gap-2 mt-4">
                {loading ? <Loader2 size={24} className="animate-spin" /> : <><Plus size={20}/> {isAr ? 'نشر المحتوى للمرضى' : 'Publish to Patients'}</>}
             </button>
          </form>
        </div>
      </Modal>

    </div>
  );
};

export default AdminContentPage;
