import React from 'react';
import { useTranslation } from 'react-i18next';
import { BarChart3, TrendingUp, PieChart, Download, Users, DollarSign, Calendar } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: 'green' | 'primary' | 'blue' | 'red';
  isAr: boolean;
  trend: string;
}

const colorMap = {
  green: { bg: 'bg-green-50', text: 'text-green-500' },
  primary: { bg: 'bg-primary/10', text: 'text-primary' },
  blue: { bg: 'bg-blue-50', text: 'text-blue-500' },
  red: { bg: 'bg-red-50', text: 'text-red-500' }
};

const KPICard: React.FC<KPICardProps> = ({ title, value, icon, color, isAr, trend }) => {
  const colorClass = colorMap[color] || colorMap.primary;
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl transition-all group">
       <div className={`flex justify-between items-start ${isAr ? 'flex-row-reverse' : ''}`}>
          <div className={`p-4 ${colorClass.bg} ${colorClass.text} rounded-2xl group-hover:scale-110 transition-transform`}>
             {icon}
          </div>
          <div className={`flex items-center gap-1 ${trend.startsWith('+') ? 'text-green-500' : 'text-red-500'} font-black text-xs bg-slate-50 px-2 py-1 rounded-lg ${isAr ? 'flex-row-reverse' : ''}`}>
             <TrendingUp size={12} className={trend.startsWith('-') ? 'rotate-180' : ''}/> {trend}
          </div>
       </div>
       <div className={`mt-6 ${isAr ? 'text-right' : 'text-left'}`}>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{title}</p>
          <p className="text-2xl font-black font-display text-slate-900">{value}</p>
       </div>
    </div>
  );
};

const AdminReportsPage: React.FC = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <div className={`p-6 md:p-10 max-w-[1600px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className={isAr ? 'text-right' : ''}>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-none font-display">
            {isAr ? 'التقارير والإحصائيات' : 'Analytics & Reports'}
          </h2>
          <p className="text-slate-500 mt-2 font-bold text-sm">
            {isAr ? 'نظرة تحليلية شاملة لأداء المنصة التشغيلي والمالي' : 'Comprehensive analytical view of operational and financial platform performance'}
          </p>
        </div>
        <button className="px-6 py-3.5 bg-slate-900 text-white font-black rounded-2xl shadow-lg hover:bg-slate-800 transition-all text-xs uppercase tracking-widest flex items-center gap-2">
          <Download size={18} /> {isAr ? 'تصدير التقرير (PDF)' : 'Export Report (PDF)'}
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         <KPICard title={isAr ? 'إجمالي الإيرادات' : 'Total Revenue'} value="240,500 ج.م" icon={<DollarSign size={24}/>} color="green" isAr={isAr} trend="+18.2%" />
         <KPICard title={isAr ? 'الحجوزات الناجحة' : 'Successful Bookings'} value="1,248" icon={<Calendar size={24}/>} color="primary" isAr={isAr} trend="+5.4%" />
         <KPICard title={isAr ? 'مرضى جدد' : 'New Patients'} value="842" icon={<Users size={24}/>} color="blue" isAr={isAr} trend="+12.0%" />
         <KPICard title={isAr ? 'معدل إلغاء الحجز' : 'Cancellation Rate'} value="4.1%" icon={<PieChart size={24}/>} color="red" isAr={isAr} trend="-1.2%" />
      </div>

      {/* Mock Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl min-h-[400px] flex flex-col">
            <div className={`flex items-center justify-between mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
               <h3 className="text-xl font-black font-display">{isAr ? 'نمو الإيرادات' : 'Revenue Growth'}</h3>
               <button className="text-primary p-2 bg-primary/10 rounded-xl"><BarChart3 size={20}/></button>
            </div>
            <div className="flex-1 bg-slate-50 border border-slate-100 border-dashed rounded-3xl flex items-center justify-center relative overflow-hidden group">
               {/* Abstract Mock Chart lines */}
               <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
               <svg viewBox="0 0 100 40" className="w-full h-full stroke-primary preserve-3d absolute bottom-0 drop-shadow-2xl opacity-70">
                 <path d="M0,40 L10,35 L20,38 L30,25 L40,30 L50,15 L60,20 L70,5 L80,10 L90,2 L100,0" fill="none" strokeWidth={1.5} vectorEffect="non-scaling-stroke"></path>
               </svg>
               <span className="relative z-10 text-slate-300 font-black uppercase tracking-widest text-xs px-4 py-2 bg-white/80 backdrop-blur rounded-xl">
                  {isAr ? 'مساحة الرسم البياني' : 'Chart Area Placeholder'}
               </span>
            </div>
         </div>

         <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl min-h-[400px] flex flex-col">
            <div className={`flex items-center justify-between mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
               <h3 className="text-xl font-black font-display">{isAr ? 'توزيع التخصصات' : 'Specialty Distribution'}</h3>
               <button className="text-orange-500 p-2 bg-orange-50 rounded-xl"><PieChart size={20}/></button>
            </div>
            <div className="flex-1 bg-slate-50 border border-slate-100 border-dashed rounded-3xl flex items-center justify-center relative overflow-hidden">
               {/* Abstract Mock Pie */}
               <div className="w-48 h-48 rounded-full border-[16px] border-orange-400 border-t-primary border-r-blue-400 shadow-2xl skew-x-12 relative rotate-45 transform transition hover:scale-105 duration-500"></div>
               <span className="absolute z-10 text-slate-300 font-black uppercase tracking-widest text-xs px-4 py-2 bg-white/80 backdrop-blur rounded-xl">
                  {isAr ? 'خريطة التخصصات' : 'Distribution Chart'}
               </span>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminReportsPage;
