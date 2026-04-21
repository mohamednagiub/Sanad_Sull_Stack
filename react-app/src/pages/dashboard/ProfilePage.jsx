import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Heart, Activity, Ruler, Weight, Droplets, ShieldAlert, 
  Pill, PhoneCall, Calendar, MapPin, FileType, CheckCircle2, 
  ChevronRight, ArrowUpRight, ShieldCheck, User, Info, Loader2, Mail
} from 'lucide-react';
import { getMe } from '../../store/slices/authSlice';

const ProfilePage = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);
  const isAr = i18n.language === 'ar';

  useEffect(() => {
    dispatch(getMe());
  }, [dispatch]);

  if (loading && !user) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  const vitals = [
    { label: isAr ? 'فصيلة الدم' : 'Blood Group', value: user.bloodGroup || '--', icon: <Droplets className="text-red-500" />, color: 'bg-red-50' },
    { label: isAr ? 'الطول' : 'Height', value: user.height ? `${user.height} cm` : '--', icon: <Ruler className="text-blue-500" />, color: 'bg-blue-50' },
    { label: isAr ? 'الوزن' : 'Weight', value: user.weight ? `${user.weight} kg` : '--', icon: <Weight className="text-orange-500" />, color: 'bg-orange-50' },
  ];

  return (
    <div className={`p-4 md:p-8 max-w-[1400px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      {/* Header Profile Card */}
      <div className="bg-slate-900 rounded-[3rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full -ml-20 -mb-20 blur-3xl"></div>
        
        <div className={`relative z-10 flex flex-col md:flex-row items-center gap-10 ${isAr ? 'md:flex-row-reverse' : ''}`}>
          <div className="relative">
            <div className="w-40 h-40 rounded-[2.5rem] border-4 border-white/10 overflow-hidden shadow-2xl shadow-black/50">
               <img 
                 src={user.profileImage || `https://ui-avatars.com/api/?name=${user.name}&background=random`} 
                 className="w-full h-full object-cover" 
                 alt={user.name} 
               />
            </div>
            <div className={`absolute -bottom-2 ${isAr ? '-left-2' : '-right-2'} bg-green-500 p-2.5 rounded-2xl border-4 border-slate-900 shadow-lg`}>
               <ShieldCheck size={20} className="text-white" />
            </div>
          </div>
          
          <div className="flex-1 space-y-4">
            <div className={`flex flex-wrap items-center gap-4 ${isAr ? 'justify-end' : ''}`}>
              <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight">{user.name}</h2>
              <span className="px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/5">
                {isAr ? 'مريض مسجل' : 'Registered Patient'}
              </span>
            </div>
            
            <div className={`flex flex-wrap items-center gap-6 text-white/60 font-bold ${isAr ? 'flex-row-reverse' : ''}`}>
               <span className="flex items-center gap-2 text-sm"><Mail size={16} className="text-primary"/> {user.email}</span>
               <span className="flex items-center gap-2 text-sm"><PhoneCall size={16} className="text-primary"/> {user.phone || '--'}</span>
               <span className="flex items-center gap-2 text-sm"><MapPin size={16} className="text-primary"/> {user.governorate || '--'}, {user.city || '--'}</span>
            </div>
          </div>
          
          <div className="hidden xl:block">
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/5 text-center px-10">
               <span className="block text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-2">{isAr ? 'حالة الحساب' : 'Account Status'}</span>
               <span className="text-2xl font-black text-green-400 font-display">{isAr ? 'نشط' : 'Active'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className={`grid grid-cols-1 lg:grid-cols-3 gap-8 ${isAr ? 'lg:flex-row-reverse' : ''}`}>
        
        {/* Left Column - Vitals and Condition */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Vital Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {vitals.map((vital, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl flex items-center justify-between group hover:border-primary/20 transition-all cursor-default">
                <div>
                  <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{vital.label}</span>
                  <span className="text-2xl font-black text-slate-900 font-display">{vital.value}</span>
                </div>
                <div className={`${vital.color} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                  {vital.icon}
                </div>
              </div>
            ))}
          </div>

          {/* Diagnosis & Medical Notes */}
          <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden p-8 md:p-12 space-y-10">
            <div>
              <div className={`flex items-center gap-4 mb-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="p-3 bg-red-100 text-red-600 rounded-2xl"><Activity size={24}/></div>
                <h3 className="text-2xl font-black text-slate-900 font-display">{isAr ? 'التشخيص الطبي الحالي' : 'Current Diagnosis'}</h3>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border-l-4 border-red-500">
                <p className="text-lg font-bold text-slate-700">{user.condition || (isAr ? 'لم يتم تحديد حالة' : 'No condition specified')}</p>
                {user.conditionDetails && <p className="mt-4 text-slate-500 leading-relaxed italic">"{user.conditionDetails}"</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               <div>
                  <h4 className={`text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 ${isAr ? 'text-right' : ''}`}>
                    {isAr ? 'الحساسية' : 'Allergies'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {user.allergies ? user.allergies.split(',').map((item, i) => (
                      <span key={i} className="px-5 py-2.5 bg-red-50 text-red-600 rounded-xl text-xs font-black border border-red-100 shadow-sm">{item.trim()}</span>
                    )) : (
                      <span className="text-slate-300 font-bold italic">{isAr ? 'لا يوجد حساسية مسجلة' : 'No recorded allergies'}</span>
                    )}
                  </div>
               </div>
               <div>
                  <h4 className={`text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 ${isAr ? 'text-right' : ''}`}>
                    {isAr ? 'الأدوية الحالية' : 'Current Medications'}
                  </h4>
                  <div className="space-y-3">
                    {user.medications ? user.medications.split(',').map((item, i) => (
                      <div key={i} className={`flex items-center gap-3 p-4 bg-primary/5 rounded-2xl border border-primary/10 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
                         <Pill size={18} className="text-primary" />
                         <span className="text-sm font-black text-slate-700">{item.trim()}</span>
                      </div>
                    )) : (
                      <span className="text-slate-300 font-bold italic">{isAr ? 'لا يوجد أدوية مسجلة' : 'No recorded medications'}</span>
                    )}
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Right Column - Sidebar Widgets */}
        <div className="space-y-8">
          {/* Emergency Card */}
          <div className="bg-red-600 rounded-[3rem] p-10 text-white shadow-[0_20px_50px_rgba(220,38,38,0.3)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-xl group-hover:scale-150 transition-transform"></div>
            <div className={`relative z-10 flex flex-col items-center text-center space-y-4`}>
              <div className="p-5 bg-white text-red-600 rounded-[1.5rem] shadow-2xl rotate-3"><PhoneCall size={32} /></div>
              <div>
                <h4 className="text-xl font-black font-display mb-1">{isAr ? 'جهة الاتصال للطوارئ' : 'Emergency Contact'}</h4>
                <p className="text-white/70 text-sm font-bold">{isAr ? 'في حال حدوث أي عارض طبي' : 'In case of medical emergency'}</p>
              </div>
              <div className="w-full py-4 bg-white/10 rounded-2xl border border-white/20 text-2xl font-black tracking-widest mt-2">{user.emergencyContact || '--'}</div>
            </div>
          </div>

          {/* Document Verification */}
          <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-2xl space-y-8">
            <h4 className={`text-xl font-black text-slate-900 font-display ${isAr ? 'text-right' : ''}`}>{isAr ? 'المستندات الصحية' : 'Health Documents'}</h4>
            
            <div className={`flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 group cursor-pointer hover:bg-white hover:border-primary/20 transition-all ${isAr ? 'flex-row-reverse text-right' : ''}`}>
              <div className="p-4 bg-white rounded-xl text-primary shadow-sm group-hover:scale-110 transition-transform"><FileType size={24} /></div>
              <div className="flex-1">
                <span className="block text-sm font-black text-slate-800">{isAr ? 'الهوية الوطنية' : 'National ID'}</span>
                <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">{isAr ? 'تم التحقق' : 'Verified'}</span>
              </div>
              <CheckCircle2 size={24} className="text-green-500" />
            </div>

            <button className="w-full py-5 bg-slate-900 text-white font-black rounded-2xl shadow-xl hover:bg-primary transition-all flex items-center justify-center gap-4 text-xs uppercase tracking-widest font-display">
               {isAr ? 'إضافة مستند جديد' : 'Upload New Document'} <ArrowUpRight size={18} />
            </button>
          </div>
          
          {/* Quick Info Card */}
          <div className="bg-slate-50 p-10 rounded-[3rem] border border-dashed border-slate-200">
             <div className="flex items-center gap-4 mb-6 text-slate-400">
                <Info size={24} />
                <h5 className="font-black text-sm uppercase tracking-widest">{isAr ? 'ملاحظة طبية' : 'Doctor Note'}</h5>
             </div>
             <p className="text-slate-400 text-xs font-bold leading-relaxed">
               {isAr ? 'المعلومات الصحية تظهر فقط لك ولأطبائك المسجلين. يتم تشفير كافة البيانات الطبية طبقاً لأعلى معايير الحماية.' : 'Health data is only visible to you and your registered doctors. All medical data is encrypted following the highest protection standards.'}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
