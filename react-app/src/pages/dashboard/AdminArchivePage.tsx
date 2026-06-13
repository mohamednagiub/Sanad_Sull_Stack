import React from 'react';
import { useTranslation } from 'react-i18next';
import { Archive, Database, DownloadCloud, History, Trash2, RefreshCcw } from 'lucide-react';

interface ArchiveItem {
  id: string;
  type: string;
  name: string;
  size: string;
  date: string;
}

const AdminArchivePage: React.FC = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const dummyArchives: ArchiveItem[] = [
    { id: 'ARC-001', type: 'Backup', name: 'Database Snapshot (Q1 2026)', size: '2.4 GB', date: '2026-03-31' },
    { id: 'ARC-002', type: 'Records', name: 'Old Patient Records (2015-2020)', size: '15.8 GB', date: '2026-01-15' },
    { id: 'ARC-003', type: 'System', name: 'Server Logs (Dec 2025)', size: '450 MB', date: '2026-01-01' },
  ];

  return (
    <div className={`p-6 md:p-10 max-w-[1600px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className={isAr ? 'text-right' : ''}>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-none font-display">
            {isAr ? 'الأرشيف والنسخ الاحتياطي' : 'System Archive & Backups'}
          </h2>
          <p className="text-slate-500 mt-2 font-bold text-sm">
            {isAr ? 'إدارة قواعد البيانات المحفوظة والملفات القديمة لضمان الأمان' : 'Manage saved databases and old records to ensure system security and compliance'}
          </p>
        </div>
        <div className={`flex gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
           <button className="px-6 py-3.5 bg-slate-900 text-white font-black rounded-2xl shadow-lg hover:bg-slate-800 transition-all text-xs uppercase tracking-widest flex items-center gap-2">
              <Database size={18} /> {isAr ? 'إنشاء نسخة احتياطية' : 'Create Backup'}
           </button>
        </div>
      </div>

      <div className={`grid grid-cols-1 xl:grid-cols-3 gap-8 ${isAr ? 'xl:flex-row-reverse' : ''}`}>
         {/* Main Archive Table */}
         <div className="xl:col-span-2 bg-white rounded-[3rem] border border-slate-100 shadow-xl overflow-hidden flex flex-col">
            <div className={`p-8 border-b border-slate-50 flex items-center justify-between ${isAr ? 'flex-row-reverse' : ''}`}>
               <div className={`flex items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <div className="p-3 bg-blue-50 text-blue-500 rounded-xl"><History size={20}/></div>
                  <h3 className="text-xl font-black font-display text-slate-900">{isAr ? 'سجل المحفوظات' : 'Vault History'}</h3>
               </div>
            </div>
            <div className="flex-1 overflow-x-auto">
               <table className={`w-full min-w-[600px] ${isAr ? 'text-right' : 'text-left'}`}>
                  <thead className="bg-slate-50/50">
                     <tr>
                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'نوع الملف' : 'Type'}</th>
                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'اسم النسخة' : 'Name'}</th>
                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'الحجم' : 'Size'}</th>
                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">{isAr ? 'إجراءات' : 'Actions'}</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                     {dummyArchives.map((arc) => (
                        <tr key={arc.id} className="hover:bg-slate-50/50 transition-colors group">
                           <td className="px-8 py-5">
                              <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-[9px] font-black uppercase tracking-widest">
                                 {arc.type}
                              </span>
                           </td>
                           <td className="px-8 py-5">
                              <p className="font-black text-slate-900 text-sm">{arc.name}</p>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{arc.date}</p>
                           </td>
                           <td className="px-8 py-5 font-black text-xs text-slate-500">{arc.size}</td>
                           <td className="px-8 py-5">
                              <div className={`flex items-center justify-center gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                                 <button className="p-2.5 bg-slate-50 hover:bg-primary hover:text-white text-slate-400 rounded-xl transition-all shadow-sm" title={isAr ? 'تنزيل' : 'Download'}><DownloadCloud size={16}/></button>
                                 <button className="p-2.5 bg-slate-50 hover:bg-orange-500 hover:text-white text-slate-400 rounded-xl transition-all shadow-sm" title={isAr ? 'استعادة' : 'Restore'}><RefreshCcw size={16}/></button>
                                 <button className="p-2.5 bg-red-50 hover:bg-red-500 hover:text-white text-red-400 rounded-xl transition-all shadow-sm" title={isAr ? 'حذف نهائي' : 'Delete'}><Trash2 size={16}/></button>
                              </div>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>

         {/* Storage Usage Widget */}
         <div className="space-y-6">
            <div className="bg-slate-900 text-white p-10 rounded-[3rem] border border-slate-800 shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 rounded-full blur-3xl -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-700"></div>
               <div className="relative z-10 space-y-8">
                  <div className={`flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                     <div className="p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur"><Archive size={28} className="text-primary"/></div>
                     <div className={isAr ? 'text-right' : ''}>
                        <h3 className="text-2xl font-black font-display">{isAr ? 'سعة التخزين' : 'Storage Capacity'}</h3>
                        <p className="text-xs font-bold text-white/50 uppercase tracking-widest mt-1">Cloud Server 01</p>
                     </div>
                  </div>
                  
                  <div className="pt-6 border-t border-white/10">
                     <div className={`flex justify-between items-end mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                        <span className="text-4xl font-black font-display">85%</span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/50">850 GB / 1 TB</span>
                     </div>
                     <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden border border-white/5 shadow-inner">
                        <div className="h-full bg-gradient-to-r from-primary to-orange-500 w-[85%] rounded-full shadow-[0_0_15px_rgba(249,115,22,0.5)]"></div>
                     </div>
                     <p className="text-xs font-bold text-white/60 mt-4 leading-relaxed text-center">
                        {isAr ? 'تحذير: سعة التخزين تقترب من الحد الأقصى. يرجى مسح الأرشيف القديم.' : 'Warning: Storage capacity is nearing its limit. Consider purging old archives.'}
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminArchivePage;
