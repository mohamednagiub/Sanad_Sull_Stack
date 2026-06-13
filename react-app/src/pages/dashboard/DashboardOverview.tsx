import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  Users, Calendar, CreditCard, Star,
  ArrowUpRight, Clock, CheckCircle2, AlertCircle, Loader2,
  TrendingUp, UserPlus, FileText, ChevronRight,
  Phone, Video, X, Check, Heart, DollarSign, Stethoscope
} from 'lucide-react';
import Modal from '../../components/Modal';
import { useDashboardOverview } from '../../hooks/useDashboardOverview';

const DashboardOverview: React.FC = () => {
  const { t } = useTranslation();
  const {
    user,
    bookings,
    loading,
    isAr,
    selectedBooking,
    isModalOpen,
    handleBookingClick,
    handleStatusUpdate,
    closeModal,
  } = useDashboardOverview();

  const stats = {
    doctor: [
      { label: isAr ? 'إجمالي المرضى' : 'Total Patients', value: bookings.length.toString(), icon: <Users size={24} />, color: 'text-blue-600', bg: 'bg-blue-50', growth: '+5%' },
      { label: isAr ? 'الجلسات المؤكدة' : 'Confirmed Sessions', value: bookings.filter(b => b.status === 'confirmed').length.toString(), icon: <Calendar size={24} />, color: 'text-primary', bg: 'bg-primary/5', growth: '+12%' },
      { label: isAr ? 'التقييم العام' : 'Overall Rating', value: '4.9', icon: <Star size={24} />, color: 'text-yellow-600', bg: 'bg-yellow-50', growth: '+0.2' },
    ],
    patient: [
      { label: isAr ? 'حجوزاتي' : 'My Bookings', value: bookings.length.toString(), icon: <Calendar size={24} />, color: 'text-blue-600', bg: 'bg-blue-50', growth: '' },
      { label: isAr ? 'تم تأكيدها' : 'Confirmed', value: bookings.filter(b => b.status === 'confirmed').length.toString(), icon: <CheckCircle2 size={24} />, color: 'text-green-600', bg: 'bg-green-50', growth: '' },
      { label: isAr ? 'قيد الانتظار' : 'Pending', value: bookings.filter(b => b.status === 'pending').length.toString(), icon: <AlertCircle size={24} />, color: 'text-orange-600', bg: 'bg-orange-50', growth: '' },
    ],
    admin: [
      { label: isAr ? 'إجمالي الأطباء' : 'Total Doctors', value: '124', icon: <Stethoscope size={24} />, color: 'text-blue-600', bg: 'bg-blue-50', growth: '+12%' },
      { label: isAr ? 'إجمالي المرضى' : 'Total Patients', value: '8,430', icon: <Heart size={24} />, color: 'text-red-600', bg: 'bg-red-50', growth: '+5%' },
      { label: isAr ? 'إجمالي الحجوزات' : 'Global Bookings', value: '12,450', icon: <Calendar size={24} />, color: 'text-primary', bg: 'bg-primary/5', growth: '+24%' },
      { label: isAr ? 'الإيرادات الشهرية' : 'Monthly Revenue', value: 'EGP 1.2M', icon: <DollarSign size={24} />, color: 'text-green-600', bg: 'bg-green-50', growth: '+18%' },
    ],
  };

  const currentStats = user?.role === 'admin' ? stats.admin : user?.role === 'doctor' ? stats.doctor : stats.patient;

  return (
    <div className={`p-4 md:p-8 max-w-[1600px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>

      {/* Welcome Header */}
      <div className="bg-slate-900 rounded-[3rem] p-10 md:p-14 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -mr-32 -mt-32 blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full -ml-20 -mb-20 blur-[80px]" />
        <div className={`relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-10 ${isAr ? 'flex-row-reverse' : ''}`}>
          <div className="space-y-4">
            <div className={`inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] ${isAr ? 'flex-row-reverse' : ''}`}>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              {isAr ? 'النظام متصل وبانتظار المواعيد' : 'System online and ready'}
            </div>
            <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight leading-tight text-white drop-shadow-sm">
              {isAr ? `أهلاً بك ${user?.name}` : `Welcome back ${user?.name}`}
            </h2>
            <p className="text-slate-300 font-bold text-lg max-w-xl">
              {isAr
                ? 'لوحة التحكم تمنحك نظرة شاملة على جدول أعمالك ومرضاك اليوم.'
                : 'Your dashboard provides a comprehensive look at your schedule and patients today.'}
            </p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="w-24 h-24 rounded-[2rem] border-4 border-white/10 overflow-hidden shadow-2xl">
              <img
                src={user?.profileImage || `https://ui-avatars.com/api/?name=${user?.name}&background=random`}
                className="w-full h-full object-cover"
                alt={user?.name}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className={`grid grid-cols-1 md:grid-cols-2 ${user?.role === 'admin' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-6`}>
        {currentStats.map((stat, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl group hover:shadow-primary/5 transition-all">
            <div className={`flex items-start justify-between mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
              <div className={`p-4 ${stat.bg} ${stat.color} rounded-2xl shadow-sm transform group-hover:rotate-3 transition-transform`}>
                {stat.icon}
              </div>
              {stat.growth && (
                <div className="flex items-center gap-1 text-green-500 font-black text-xs">
                  <TrendingUp size={14} /> {stat.growth}
                </div>
              )}
            </div>
            <h4 className="text-slate-400 font-black text-[11px] uppercase tracking-widest mb-1">{stat.label}</h4>
            <div className={`flex items-baseline gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
              <span className="text-3xl font-black text-slate-900 font-display">{stat.value}</span>
              {stat.growth && <span className="text-slate-300 font-bold text-[10px] uppercase">{isAr ? 'هذا الشهر' : 'This Month'}</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Main Dashboard Layout */}
      {user?.role === 'admin' ? (
        <div className={`grid grid-cols-1 xl:grid-cols-2 gap-8 ${isAr ? 'flex-row-reverse' : ''}`}>

          {/* Live System Activity */}
          <div className="bg-white p-8 md:p-10 rounded-[3rem] border border-slate-100 shadow-xl space-y-8">
            <h3 className={`text-2xl font-black text-slate-900 font-display ${isAr ? 'text-right' : ''}`}>
              {isAr ? 'النشاط المباشر للنظام' : 'Live System Activity'}
            </h3>
            <div className="space-y-4">
              {[
                { icon: <Activity size={24} />, bg: 'bg-green-100 text-green-600', title: isAr ? 'الخوادم تعمل بكفاءة' : 'Servers Online & Stable', sub: '99.99% Uptime', indicator: 'bg-green-500', status: 'Active' },
                { icon: <Stethoscope size={24} />, bg: 'bg-primary/10 text-primary', title: isAr ? 'أطباء نشطون الآن' : 'Active Doctors Now', sub: `45 ${isAr ? 'متواجدون حالياً' : 'Currently online'}`, value: '45' },
                { icon: <Video size={24} />, bg: 'bg-purple-100 text-purple-600', title: isAr ? 'جلسات فيديو جارية' : 'Ongoing Video Calls', sub: `12 ${isAr ? 'عيادة افتراضية' : 'Virtual clinics active'}` },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-6 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-white hover:shadow-xl transition-all">
                  <div className={`flex items-center gap-5 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <div className={`p-4 ${item.bg} rounded-2xl shadow-sm`}>{item.icon}</div>
                    <div className={isAr ? 'text-right' : ''}>
                      <h4 className="font-black text-slate-900">{item.title}</h4>
                      <p className="text-xs font-bold text-slate-400">{item.sub}</p>
                    </div>
                  </div>
                  {item.indicator && (
                    <div className="text-right flex flex-col items-center">
                      <div className={`w-3 h-3 ${item.indicator} shadow-[0_0_10px_rgba(34,197,94,0.6)] rounded-full animate-pulse mb-2`} />
                      <span className="text-[9px] font-black uppercase text-green-500 tracking-widest">{item.status}</span>
                    </div>
                  )}
                  {item.value && <span className="text-3xl font-black font-display text-primary">{item.value}</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Booking Graph */}
          <div className="bg-slate-900 rounded-[3rem] p-8 md:p-10 text-white shadow-2xl relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32" />
            <div className={`relative z-10 flex items-center justify-between mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
              <h3 className="text-2xl font-black font-display">{isAr ? 'معدل الحجوزات (هذا الأسبوع)' : 'Booking Rate Matrix (Week)'}</h3>
              <div className="p-3 bg-white/10 rounded-xl backdrop-blur"><TrendingUp className="text-green-400" /></div>
            </div>
            <div className="flex-1 border-2 border-white/5 bg-black/20 border-dashed rounded-[2rem] relative overflow-hidden flex items-end pt-10 px-6 pb-2 min-h-[300px]">
              <div className="w-full flex justify-around items-end h-full gap-2 md:gap-4 relative z-10">
                {[40, 60, 30, 80, 50, 95, 70].map((h, i) => (
                  <div key={i} className={`w-full rounded-t-xl transition-all cursor-crosshair ${h >= 80 ? 'bg-primary hover:bg-primary/80' : 'bg-white/5 hover:bg-white/20'}`} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className={`relative z-10 flex justify-between uppercase tracking-widest text-[9px] font-black text-white/40 mt-4 px-8 ${isAr ? 'flex-row-reverse' : ''}`}>
              {[isAr ? 'السبت' : 'Sat', isAr ? 'الأحد' : 'Sun', isAr ? 'الإثنين' : 'Mon', isAr ? 'الثلاثاء' : 'Tue', isAr ? 'الأربعاء' : 'Wed', isAr ? 'الخميس' : 'Thu', isAr ? 'الجمعة' : 'Fri'].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className={`grid grid-cols-1 xl:grid-cols-3 gap-8 ${isAr ? 'flex-row-reverse' : ''}`}>
          {/* Appointments Feed */}
          <div className="xl:col-span-2 space-y-6">
            <div className={`flex items-center justify-between px-4 ${isAr ? 'flex-row-reverse' : ''}`}>
              <h3 className="text-2xl font-black text-slate-900 font-display">{isAr ? 'المواعيد الأخيرة' : 'Recent Appointments'}</h3>
              <button className="p-3 bg-slate-50 text-slate-400 hover:text-primary rounded-xl transition-all border border-slate-100">
                <ChevronRight size={20} className={isAr ? 'rotate-180' : ''} />
              </button>
            </div>
            <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl p-6 space-y-4">
              {loading ? (
                <div className="flex justify-center py-10"><Loader2 className="animate-spin text-primary" size={32} /></div>
              ) : bookings.length === 0 ? (
                <div className="text-center py-20 text-slate-300 font-black uppercase tracking-widest text-xs">
                  {isAr ? 'لا توجد مواعيد اليوم' : 'No appointments scheduled today'}
                </div>
              ) : (
                bookings.slice(0, 4).map((booking, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleBookingClick(booking)}
                    className={`flex items-center justify-between p-5 rounded-[2rem] hover:bg-slate-50 transition-all border border-transparent hover:border-slate-50 group cursor-pointer ${isAr ? 'flex-row-reverse text-right' : ''}`}
                  >
                    <div className={`flex items-center gap-5 ${isAr ? 'flex-row-reverse' : ''}`}>
                      <div className="w-14 h-14 rounded-2xl bg-slate-100 overflow-hidden ring-4 ring-slate-50 group-hover:ring-primary/10 transition-all shadow-sm">
                        <img
                          src={`https://ui-avatars.com/api/?name=${user?.role === 'doctor' ? booking.patientName : booking.doctorName}&background=random`}
                          className="w-full h-full object-cover"
                          alt=""
                        />
                      </div>
                      <div>
                        <h4 className="font-black text-slate-900 group-hover:text-primary transition-colors">
                          {user?.role === 'doctor' ? booking.patientName : booking.doctorName}
                        </h4>
                        <p className="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-widest">
                          {booking.time} • {booking.date} • <span className="text-primary">{isAr ? (booking.sessionType === 'online' ? 'أونلاين' : 'عيادة') : booking.sessionType}</span>
                        </p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                      {booking.status === 'confirmed' && booking.sessionType === 'online' && (
                        <button
                          onClick={(e) => { e.stopPropagation(); window.location.href = `/dashboard/video-session/${booking.id || booking._id}`; }}
                          className="px-4 py-1.5 bg-primary text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:bg-slate-900 transition-all flex items-center gap-2"
                        >
                          <Video size={12} /> {isAr ? 'دخول' : 'Join'}
                        </button>
                      )}
                      <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-sm ${
                        booking.status === 'confirmed' ? 'bg-green-50 text-green-600 border border-green-100/50' :
                        booking.status === 'cancelled' ? 'bg-red-50 text-red-600 border border-red-100/50' :
                        'bg-orange-50 text-orange-600 border border-orange-100/50'
                      }`}>
                        {isAr ? (booking.status === 'confirmed' ? 'مؤكد' : booking.status === 'cancelled' ? 'ملغى' : 'قيد الانتظار') : booking.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Actions & Insights */}
          <div className="space-y-8">
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl space-y-8">
              <h3 className={`text-xl font-black text-slate-900 font-display ${isAr ? 'text-right' : ''}`}>{isAr ? 'إجراءات سريعة' : 'Quick Actions'}</h3>
              <div className="grid grid-cols-2 gap-4">
                <QuickActionBtn icon={<UserPlus size={24} />} label={isAr ? 'مريض جديد' : 'New Patient'} color="text-blue-500" bg="bg-blue-50" />
                <QuickActionBtn icon={<FileText size={24} />} label={isAr ? 'روشتة طبية' : 'Prescription'} color="text-primary" bg="bg-primary/5" />
                <QuickActionBtn icon={<Activity size={24} />} label={isAr ? 'التقارير' : 'Reports'} color="text-orange-500" bg="bg-orange-50" />
                <QuickActionBtn icon={<CreditCard size={24} />} label={isAr ? 'الفواتير' : 'Billing'} color="text-green-500" bg="bg-green-50" />
              </div>
            </div>

            <div className="bg-primary rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-xl group-hover:scale-150 transition-transform" />
              <div className={`relative z-10 space-y-4 ${isAr ? 'text-right' : ''}`}>
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                  <Activity size={24} />
                </div>
                <h4 className="text-xl font-black font-display">{isAr ? 'تحليلات الأداء' : 'Performance Insights'}</h4>
                <p className="text-white/60 text-sm font-bold leading-relaxed">
                  {isAr ? 'لقد زاد عدد المرضى الجدد بنسبة 15٪ هذا الأسبوع مقارنة بالأسبوع الماضي.' : 'New patients have increased by 15% this week compared to last week.'}
                </p>
                <button className="text-[10px] font-black uppercase tracking-[0.2em] underline underline-offset-8 decoration-white/20 hover:decoration-white transition-all">
                  {isAr ? 'مشاهدة التقرير الكامل' : 'Full Report'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Booking Review Modal */}
      <Modal isOpen={isModalOpen} onClose={closeModal} size="max-w-xl" title={isAr ? 'مراجعة طلب الحجز' : 'Review Booking Request'}>
        <div className="p-8 space-y-8">
          <div className={`flex items-center gap-6 p-6 bg-slate-50 rounded-[2rem] border border-slate-100 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
            <div className="w-20 h-20 rounded-2xl overflow-hidden ring-4 ring-white shadow-xl">
              <img src={`https://ui-avatars.com/api/?name=${selectedBooking?.patientName}&background=random`} className="w-full h-full object-cover" alt="" />
            </div>
            <div>
              <h4 className="text-2xl font-black text-slate-900 font-display">{selectedBooking?.patientName}</h4>
              <p className="text-slate-500 font-bold">{isAr ? 'مريض مسجل' : 'Registered Patient'}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { icon: <Calendar size={14} />, label: isAr ? 'اليوم' : 'Date', value: selectedBooking?.date },
              { icon: <Clock size={14} />, label: isAr ? 'الوقت' : 'Time', value: selectedBooking?.time },
              { icon: <Phone size={14} />, label: isAr ? 'رقم الهاتف' : 'Phone', value: selectedBooking?.patientPhone || (isAr ? 'غير متوفر' : 'N/A') },
              { icon: <Video size={14} />, label: isAr ? 'نوع الجلسة' : 'Session Type', value: isAr ? (selectedBooking?.sessionType === 'online' ? 'أونلاين (فيديو)' : 'في العيادة (زيارة)') : selectedBooking?.sessionType, span: 'col-span-2 md:col-span-3' },
            ].map((item, i) => (
              <div key={i} className={`p-4 bg-white border border-slate-100 rounded-2xl ${item.span || ''} ${isAr ? 'text-right' : ''}`}>
                <div className={`flex items-center gap-2 mb-1 text-primary ${isAr ? 'flex-row-reverse' : ''}`}>
                  {item.icon}
                  <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                </div>
                <p className="font-black text-slate-900 uppercase">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <button onClick={() => handleStatusUpdate('confirmed')} className="w-full py-5 bg-green-500 text-white rounded-2xl font-black shadow-lg shadow-green-500/20 hover:bg-green-600 transition-all flex items-center justify-center gap-3 tracking-widest uppercase text-xs font-display">
              <Check size={20} /> {isAr ? 'قبول الموعد' : 'Approve Appointment'}
            </button>
            <button onClick={() => handleStatusUpdate('cancelled')} className="w-full py-5 bg-white border-2 border-slate-100 text-red-500 rounded-2xl font-black hover:bg-red-50 hover:border-red-50 transition-all flex items-center justify-center gap-3 tracking-widest uppercase text-xs font-display">
              <X size={20} /> {isAr ? 'رفض الطلب' : 'Reject Request'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

interface QuickActionBtnProps {
  icon: React.ReactNode;
  label: string;
  color: string;
  bg: string;
}

const QuickActionBtn: React.FC<QuickActionBtnProps> = ({ icon, label, color, bg }) => (
  <button className="p-6 rounded-[2rem] flex flex-col items-center justify-center gap-3 transition-all hover:shadow-xl hover:scale-105 group border border-slate-50 hover:bg-white">
    <div className={`p-4 ${bg} ${color} rounded-2xl shadow-sm transition-all group-hover:rotate-6`}>{icon}</div>
    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
  </button>
);

// Local Activity icon (avoids conflict with lucide export)
const Activity: React.FC<{ size?: number; className?: string }> = ({ size = 24, className = '' }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);

export default DashboardOverview;
