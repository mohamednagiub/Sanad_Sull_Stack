import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Star, Search, Loader2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { fetchUsers, toggleDoctorFeature } from '../../store/slices/adminSlice';
import { API_BASE_URL } from '../../config';

const API_SERVER_URL = API_BASE_URL.replace('/api', '');

const AdminFeaturedDoctorsPage: React.FC = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  
  const dispatch = useAppDispatch();
  const { users, loading, error } = useAppSelector((state) => state.admin);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const doctors = (Array.isArray(users) ? users : []).filter(u => u.role === 'doctor');
  const featuredCount = doctors.filter(d => d.isFeatured).length;

  const filteredDoctors = doctors.filter(d => 
    d.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.specialty?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggle = (id: string) => {
    dispatch(toggleDoctorFeature(id));
  };

  return (
    <div className={`p-6 md:p-10 max-w-[1600px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className={isAr ? 'text-right' : ''}>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-none font-display">
            {isAr ? 'أطباء الصفحة الرئيسية' : 'Featured Doctors'}
          </h2>
          <p className="text-slate-500 mt-2 font-bold text-sm">
            {isAr ? 'إدارة الأطباء المتميزين وعرضهم في الواجهة الرئيسية للمنصة' : 'Manage top doctors to feature on the platform\'s homepage'}
          </p>
        </div>
      </div>

      <div className={`flex flex-col lg:flex-row gap-8 ${isAr ? 'lg:flex-row-reverse' : ''}`}>
         {/* Featured Spots Left/Right Panel */}
         <div className="w-full lg:w-1/3 space-y-6">
            <div className="bg-slate-900 rounded-[3rem] p-8 text-white relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/20 rounded-full -mr-16 -mt-16 blur-2xl"></div>
               <div className={`relative z-10 flex flex-col items-center text-center space-y-4`}>
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 shadow-inner">
                     <Star size={32} fill="currentColor" className="text-yellow-400" />
                  </div>
                  <div>
                     <h3 className="text-2xl font-black font-display">{isAr ? 'الأطباء المميزون' : 'Featured Spots'}</h3>
                     <p className="text-sm font-bold text-slate-400 mt-2">
                        {isAr ? 'المساحات المتاحة في الصفحة الرئيسية' : 'Available slots on home page'}
                      </p>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-3 overflow-hidden mt-4">
                     <div className="bg-yellow-400 h-full rounded-full transition-all duration-1000" style={{ width: `${(featuredCount / 4) * 100}%` }}></div>
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{featuredCount} / 4 {isAr ? 'مُستخدم' : 'Used'}</p>
               </div>
            </div>
            
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl text-sm font-black text-center shadow-inner">
                {typeof error === 'string' ? error : 'An error occurred'}
              </div>
            )}
         </div>

         {/* Selection Table */}
         <div className="w-full lg:w-2/3 space-y-4">
            {/* Search */}
            <div className={`relative w-full`}>
               <Search className={`absolute top-1/2 -translate-y-1/2 text-slate-400 ${isAr ? 'right-5' : 'left-5'}`} size={18} />
               <input 
                 type="text" 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 placeholder={isAr ? 'ابحث عن طبيب لتمييزه بالاسم أو التخصص...' : 'Search doctor by name or specialty...'} 
                 className={`w-full bg-white border border-slate-100 rounded-3xl py-4 ${isAr ? 'pr-14 pl-4 text-right' : 'pl-14 pr-4'} text-sm font-bold shadow-sm focus:ring-4 focus:ring-primary/5 outline-none`} 
               />
            </div>

            {/* List */}
            {loading && doctors.length === 0 ? (
               <div className="flex justify-center p-10"><Loader2 size={40} className="animate-spin text-primary" /></div>
            ) : filteredDoctors.length === 0 ? (
               <div className="p-10 text-center text-slate-400 font-bold bg-white rounded-3xl border border-slate-100">{isAr ? 'لا يوجد أطباء متوفرين' : 'No doctors available'}</div>
            ) : (
            <div className="grid grid-cols-1 gap-4 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
               {filteredDoctors.map((doc) => (
                  <div key={doc._id} className={`flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-white rounded-3xl border ${doc.isFeatured ? 'border-yellow-200 ring-2 ring-yellow-50 shadow-lg' : 'border-slate-100'} hover:shadow-md transition-all ${isAr ? 'sm:flex-row-reverse text-right' : ''}`}>
                     <div className={`flex items-center gap-5 w-full sm:w-auto ${isAr ? 'flex-row-reverse' : ''}`}>
                        <div className="relative shrink-0">
                           <div className="w-16 h-16 rounded-2xl bg-slate-100 overflow-hidden ring-4 ring-white shadow-sm">
                              {doc.profileImage ? (
                                <img src={`${API_SERVER_URL}${doc.profileImage}`} alt={doc.name} className="w-full h-full object-cover"/>
                              ) : (
                                <img src={`https://ui-avatars.com/api/?name=${doc.name}&background=random`} alt="" className="w-full h-full object-cover"/>
                              )}
                           </div>
                           {doc.isFeatured && (
                              <div className={`absolute -top-2 ${isAr ? '-right-2' : '-left-2'} bg-yellow-400 text-white p-1.5 rounded-full border-2 border-white shadow-md animate-bounce`}>
                                 <Star size={12} fill="currentColor"/>
                              </div>
                           )}
                        </div>
                        <div className="flex-1">
                           <h4 className="text-xl font-black text-slate-900 leading-tight">{doc.name}</h4>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{doc.specialty || (isAr ? 'طبيب متخصص' : 'Specialist')}</p>
                        </div>
                     </div>

                     <div className={`flex items-center gap-4 w-full sm:w-auto justify-end ${isAr ? 'flex-row-reverse' : ''}`}>
                        <button 
                          onClick={() => doc._id && handleToggle(doc._id)}
                          className={`w-full sm:w-auto px-5 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                           doc.isFeatured 
                           ? 'bg-red-50 text-red-500 hover:bg-red-500 hover:text-white border border-red-100' 
                           : 'bg-primary text-white hover:bg-secondary shadow-lg'
                        }`}>
                           {doc.isFeatured ? (isAr ? 'إزالة التمييز' : 'Remove Feature') : (isAr ? 'تمييز الطبيب' : 'Feature Doctor')}
                        </button>
                     </div>
                  </div>
               ))}
            </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default AdminFeaturedDoctorsPage;
