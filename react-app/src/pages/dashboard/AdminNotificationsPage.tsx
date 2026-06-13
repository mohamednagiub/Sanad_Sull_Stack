import React from 'react';
import { useTranslation } from 'react-i18next';
import { Send, CheckCircle2, History, AlertCircle } from 'lucide-react';

interface HistoryItem {
  id: number;
  title: string;
  message: string;
  target: string;
  date: string;
  status: string;
}

const AdminNotificationsPage: React.FC = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const dummyHistory: HistoryItem[] = [
    { id: 1, title: 'تحديث النظام', message: 'سيتم تحديث النظام يوم الجمعة القادم', target: 'الجميع', date: '2026-04-18', status: 'sent' },
    { id: 2, title: 'تذكير للأطباء', message: 'يرجى مراجعة الحجوزات المعلقة والتأكيد عليها', target: 'الأطباء فقط', date: '2026-04-17', status: 'sent' },
  ];

  return (
    <div className={`p-6 md:p-10 max-w-[1600px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className={isAr ? 'text-right' : ''}>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-none font-display">
            {isAr ? 'إدارة التنبيهات الشاملة' : 'Global Notifications'}
          </h2>
          <p className="text-slate-500 mt-2 font-bold text-sm">
            {isAr ? 'إرسال رسائل وتنبيهات مخصصة لجميع أو فئة محددة من المستخدمين' : 'Broadcast specific messages and alerts to targeted user groups'}
          </p>
        </div>
      </div>

      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 ${isAr ? 'lg:flex-row-reverse' : ''}`}>
        {/* Composer Form */}
        <div className="bg-white p-8 md:p-10 rounded-[3rem] border border-slate-100 shadow-2xl space-y-6">
           <div className={`flex items-center gap-4 border-b border-slate-50 pb-6 ${isAr ? 'flex-row-reverse' : ''}`}>
              <div className="p-4 bg-primary/10 text-primary rounded-2xl"><Send size={24}/></div>
              <h3 className="text-2xl font-black font-display">{isAr ? 'رسالة جديدة' : 'New Broadcast'}</h3>
           </div>
           
           <div className="space-y-5">
              <div>
                 <label className={`block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ${isAr ? 'text-right' : ''}`}>{isAr ? 'عنوان التنبيه' : 'Alert Title'}</label>
                 <input type="text" className={`w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold focus:ring-4 focus:ring-primary/10 outline-none transition-all ${isAr ? 'text-right' : ''}`} placeholder={isAr ? 'اكتب عنواناً جذاباً...' : 'Enter a catchy title...'} />
              </div>
              <div>
                 <label className={`block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ${isAr ? 'text-right' : ''}`}>{isAr ? 'نص الرسالة' : 'Message Body'}</label>
                 <textarea rows={4} className={`w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none ${isAr ? 'text-right' : ''}`} placeholder={isAr ? 'محتوى الرسالة...' : 'Type your message here...'}></textarea>
              </div>
              <div>
                 <label className={`block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ${isAr ? 'text-right' : ''}`}>{isAr ? 'الفئة المستهدفة' : 'Target Audience'}</label>
                 <div className={`flex gap-3 overflow-x-auto pb-2 no-scrollbar ${isAr ? 'flex-row-reverse' : ''}`}>
                    <label className="flex-1 cursor-pointer">
                       <input type="radio" name="target" className="peer sr-only" defaultChecked />
                       <div className="px-4 py-3 bg-white border-2 border-slate-100 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 text-center font-black text-xs text-slate-500 peer-checked:text-primary transition-all">
                          {isAr ? 'الجميع' : 'Everyone'}
                       </div>
                    </label>
                    <label className="flex-1 cursor-pointer">
                       <input type="radio" name="target" className="peer sr-only" />
                       <div className="px-4 py-3 bg-white border-2 border-slate-100 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 text-center font-black text-xs text-slate-500 peer-checked:text-primary transition-all">
                          {isAr ? 'الأطباء الأخصائيين' : 'Doctors only'}
                       </div>
                    </label>
                    <label className="flex-1 cursor-pointer">
                       <input type="radio" name="target" className="peer sr-only" />
                       <div className="px-4 py-3 bg-white border-2 border-slate-100 rounded-xl peer-checked:border-primary peer-checked:bg-primary/5 text-center font-black text-xs text-slate-500 peer-checked:text-primary transition-all">
                          {isAr ? 'المرضى فقط' : 'Patients only'}
                       </div>
                    </label>
                 </div>
              </div>
              <button className="w-full py-5 bg-primary hover:bg-secondary text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/20 flex items-center justify-center gap-3 transition-all mt-4">
                 {isAr ? 'إرسال التنبيه الآن' : 'Broadcast Now'} <Send size={18}/>
              </button>
           </div>
        </div>

        {/* Broadcast History */}
        <div className="space-y-6">
           <div className={`flex items-center gap-3 px-2 ${isAr ? 'flex-row-reverse' : ''}`}>
              <History size={20} className="text-slate-400"/>
              <h3 className="text-xl font-black font-display">{isAr ? 'سجل التنبيهات' : 'Broadcast History'}</h3>
           </div>
           
           <div className="space-y-4">
              {dummyHistory.map((item) => (
                 <div key={item.id} className={`bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-4 ${isAr ? 'text-right' : 'text-left'}`}>
                    <div className={`flex justify-between items-start ${isAr ? 'flex-row-reverse' : ''}`}>
                       <h4 className="text-lg font-black text-slate-900">{item.title}</h4>
                       <span className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[9px] font-black text-slate-400 uppercase tracking-widest">{item.date}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-500">{item.message}</p>
                    <div className={`flex items-center justify-between pt-4 border-t border-slate-50 mt-auto ${isAr ? 'flex-row-reverse' : ''}`}>
                       <span className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-1.5">
                          <AlertCircle size={14}/> {isAr ? 'تستهدف: ' : 'Target: '}{item.target}
                       </span>
                       <span className="text-[10px] font-black uppercase tracking-widest text-green-500 flex items-center gap-1.5">
                          <CheckCircle2 size={14}/> {isAr ? 'تم الإرسال' : 'Sent'}
                       </span>
                    </div>
                 </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminNotificationsPage;
