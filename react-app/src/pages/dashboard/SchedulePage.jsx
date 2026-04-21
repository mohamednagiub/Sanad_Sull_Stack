import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Clock, Calendar, Save, CheckCircle2, AlertCircle, 
  Trash2, Plus, ArrowRight, ShieldCheck, Info,
  Moon, Sun, Coffee, Loader2
} from 'lucide-react';
import { updateProfile, getMe } from '../../store/slices/authSlice';

const SchedulePage = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);
  const isAr = i18n.language === 'ar';

  const defaultSchedule = [
    { day: isAr ? 'الأحد' : 'Sunday', enabled: true, start: '09:00', end: '17:00' },
    { day: isAr ? 'الاثنين' : 'Monday', enabled: true, start: '09:00', end: '17:00' },
    { day: isAr ? 'الثلاثاء' : 'Tuesday', enabled: true, start: '09:00', end: '17:00' },
    { day: isAr ? 'الأربعاء' : 'Wednesday', enabled: true, start: '09:00', end: '17:00' },
    { day: isAr ? 'الخميس' : 'Thursday', enabled: true, start: '09:00', end: '17:00' },
    { day: isAr ? 'الجمعة' : 'Friday', enabled: false, start: '00:00', end: '00:00' },
    { day: isAr ? 'السبت' : 'Saturday', enabled: false, start: '00:00', end: '00:00' },
  ];

  const [availability, setAvailability] = useState(defaultSchedule);
  const [saveStatus, setSaveStatus] = useState(null);

  useEffect(() => {
    dispatch(getMe());
  }, [dispatch]);

  useEffect(() => {
    if (user?.schedule && user.schedule.length > 0) {
      setAvailability(user.schedule);
    }
  }, [user]);

  const toggleDay = (index) => {
    const newAv = [...availability];
    newAv[index] = { ...newAv[index], enabled: !newAv[index].enabled };
    setAvailability(newAv);
  };

  const updateTime = (index, field, value) => {
    const newAv = [...availability];
    newAv[index] = { ...newAv[index], [field]: value };
    setAvailability(newAv);
  };

  const handleSave = async () => {
    setSaveStatus('saving');
    try {
      await dispatch(updateProfile({ schedule: availability })).unwrap();
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  return (
    <div className={`p-4 md:p-8 max-w-[1400px] mx-auto space-y-10 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      
      {/* Refined Header */}
      <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 px-4 ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className={isAr ? 'text-right' : ''}>
           <div className={`inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-lg text-[10px] font-black text-primary uppercase tracking-widest mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
              <ShieldCheck size={14}/> {isAr ? 'إدارة المواعيد' : 'Schedule Management'}
           </div>
           <h2 className="text-4xl font-black text-slate-900 leading-none font-display">{isAr ? 'جدول المواعيد الخاص بك' : 'Your Practice Schedule'}</h2>
           <p className="text-slate-500 mt-3 font-bold text-lg">{isAr ? 'قم بتنظيم ساعات عملك الأسبوعية بكل سهولة' : 'Easily organize your weekly clinical hours'}</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={loading || saveStatus === 'saving'}
          className="bg-slate-900 text-white font-black py-4 px-10 rounded-2xl shadow-xl hover:bg-primary transition-all flex items-center gap-3 text-xs uppercase tracking-widest font-display disabled:opacity-50"
        >
           {saveStatus === 'saving' ? <Loader2 size={18} className="animate-spin" /> : <Save size={18}/>}
           {saveStatus === 'success' ? (isAr ? 'تم الحفظ!' : 'Saved!') : (isAr ? 'حفظ التغييرات' : 'Save Changes')}
        </button>
      </div>

      {/* Grid Based Availability */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {availability.map((item, idx) => (
          <div 
            key={idx} 
            className={`group relative bg-white p-7 rounded-[2.5rem] border transition-all duration-500 ${
              item.enabled 
                ? 'border-slate-100 shadow-xl hover:shadow-primary/10 hover:border-primary/20' 
                : 'border-dashed border-slate-200 opacity-60 bg-slate-50/50'
            }`}
          >
            {/* Header of Card */}
            <div className={`flex justify-between items-center mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
               <span className="text-xl font-black text-slate-900 font-display">{item.day}</span>
               
               {/* Custom Toggle Switch */}
               <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={item.enabled} 
                    onChange={() => toggleDay(idx)} 
                  />
                  <div className="w-12 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
               </label>
            </div>

            {/* Time Slot Inputs */}
            {item.enabled ? (
              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className={`block text-[10px] font-black text-slate-400 uppercase tracking-widest ${isAr ? 'text-right' : ''}`}>
                       {isAr ? 'وقت البدء' : 'Start Time'}
                    </label>
                    <div className="relative">
                       <Clock className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-primary`} size={16}/>
                       <input 
                          type="time" 
                          value={item.start} 
                          onChange={(e) => updateTime(idx, 'start', e.target.value)}
                          className={`w-full bg-slate-50 border border-slate-100 rounded-xl py-3 ${isAr ? 'pr-12' : 'pl-12'} text-sm font-black text-slate-700 focus:ring-4 focus:ring-primary/10 focus:bg-white outline-none transition-all`}
                       />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className={`block text-[10px] font-black text-slate-400 uppercase tracking-widest ${isAr ? 'text-right' : ''}`}>
                       {isAr ? 'وقت الانتهاء' : 'End Time'}
                    </label>
                    <div className="relative">
                       <Moon className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-secondary`} size={16}/>
                       <input 
                          type="time" 
                          value={item.end} 
                          onChange={(e) => updateTime(idx, 'end', e.target.value)}
                          className={`w-full bg-slate-50 border border-slate-100 rounded-xl py-3 ${isAr ? 'pr-12' : 'pl-12'} text-sm font-black text-slate-700 focus:ring-4 focus:ring-secondary/10 focus:bg-white outline-none transition-all`}
                       />
                    </div>
                 </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-slate-300 border-2 border-dashed border-slate-100 rounded-3xl">
                 <Coffee size={32} className="mb-3 opacity-20"/>
                 <span className="text-[10px] font-black uppercase tracking-widest">
                   {isAr ? 'يوم عطلة' : 'Weekend / Off'}
                 </span>
              </div>
            )}

            {/* Subtle Overlay on Disabled */}
            {!item.enabled && <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] rounded-[2.5rem] pointer-events-none"></div>}
          </div>
        ))}

        {/* Action Card - Quick Setup */}
        <div className="bg-primary/5 border-2 border-dashed border-primary/20 p-8 rounded-[2.5rem] flex flex-col items-center justify-center text-center space-y-4 hover:bg-primary hover:text-white group transition-all cursor-pointer">
           <div className="p-4 bg-white rounded-2xl text-primary shadow-sm group-hover:scale-110 transition-transform">
              <Plus size={32}/>
           </div>
           <div>
              <h5 className="font-black text-lg font-display">{isAr ? 'إضافة استراحة' : 'Add Break'}</h5>
              <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest leading-relaxed">
                 {isAr ? 'تخصيص أوقات للراحة' : 'Define mid-day breaks'}
              </p>
           </div>
        </div>
      </div>

      {/* Info Notice */}
      <div className={`p-8 bg-slate-900 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden ${isAr ? 'md:flex-row-reverse' : ''}`}>
         <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl"></div>
         <div className={`flex items-center gap-5 relative z-10 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
            <div className="p-3 bg-white/10 rounded-xl border border-white/10"><Info size={24}/></div>
            <div>
               <p className="font-black text-sm">{isAr ? 'تنبيه هام' : 'Important Note'}</p>
               <p className="text-white/50 text-xs font-bold mt-1 line-clamp-1">
                  {isAr ? 'التعديلات على ساعات العمل لا تؤثر على المواعيد التي تم تأكيدها مسبقاً.' : 'Changes to working hours do not affect appointments that have already been confirmed.'}
               </p>
            </div>
         </div>
         <button className="px-8 py-3 bg-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-primary transition-all relative z-10">
            {isAr ? 'فهمت ذلك' : 'Got it'}
         </button>
      </div>
    </div>
  );
};

export default SchedulePage;
