import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Users, Calendar, CreditCard, Star, 
  ArrowUpRight, Clock, CheckCircle2, AlertCircle, Loader2,
  TrendingUp, Activity, UserPlus, FileText, ChevronRight,
  Phone, MapPin, X, Check, Heart, DollarSign, Stethoscope, Video
} from 'lucide-react';
import { fetchBookings, updateBookingStatus } from '../../store/slices/bookingSlice';
import Modal from '../../components/Modal';

const DashboardOverview = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items: bookings, loading } = useSelector((state) => state.bookings);
  const isAr = i18n.language === 'ar';

  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (user) {
      dispatch(fetchBookings({ userId: user.id || user._id, role: user.role }));
    }
  }, [user, dispatch]);

  const handleBookingClick = (booking) => {
    if (user?.role === 'doctor' && booking.status === 'pending') {
      setSelectedBooking(booking);
      setIsModalOpen(true);
    }
  };

  const handleStatusUpdate = (status) => {
    if (selectedBooking) {
      dispatch(updateBookingStatus({ id: selectedBooking.id || selectedBooking._id, status }));
      setIsModalOpen(false);
    }
  };

  const stats = {
    doctor: [
      { label: isAr ? 'إجمالي المرضى' : 'Total Patients', value: bookings.length.toString(), icon: <Users size={24}/>, color: 'text-blue-600', bg: 'bg-blue-50', growth: '+5%' },
      { label: isAr ? 'الجلسات المؤكدة' : 'Confirmed Sessions', value: bookings.filter(b => b.status === 'confirmed').length.toString(), icon: <Calendar size={24}/>, color: 'text-primary', bg: 'bg-primary/5', growth: '+12%' },
      { label: isAr ? 'التقييم العام' : 'Overall Rating', value: '4.9', icon: <Star size={24}/>, color: 'text-yellow-600', bg: 'bg-yellow-50', growth: '+0.2' }
    ],
    patient: [
      { label: isAr ? 'حجوزاتي' : 'My Bookings', value: bookings.length.toString(), icon: <Calendar size={24}/>, color: 'text-blue-600', bg: 'bg-blue-50', growth: '' },
      { label: isAr ? 'تم تأكيدها' : 'Confirmed', value: bookings.filter(b => b.status === 'confirmed').length.toString(), icon: <CheckCircle2 size={24}/>, color: 'text-green-600', bg: 'bg-green-50', growth: '' },
      { label: isAr ? 'قيد الانتظار' : 'Pending', value: bookings.filter(b => b.status === 'pending').length.toString(), icon: <AlertCircle size={24}/>, color: 'text-orange-600', bg: 'bg-orange-50', growth: '' }
    ],
    admin: [
      { label: isAr ? 'إجمالي الأطباء' : 'Total Doctors', value: '124', icon: <Stethoscope size={24}/>, color: 'text-blue-600', bg: 'bg-blue-50', growth: '+12%' },
      { label: isAr ? 'إجمالي المرضى' : 'Total Patients', value: '8,430', icon: <Heart size={24}/>, color: 'text-red-600', bg: 'bg-red-50', growth: '+5%' },
      { label: isAr ? 'إجمالي الحجوزات' : 'Global Bookings', value: '12,450', icon: <Calendar size={24}/>, color: 'text-primary', bg: 'bg-primary/5', growth: '+24%' },
      { label: isAr ? 'الإيرادات الشهرية' : 'Monthly Revenue', value: 'EGP 1.2M', icon: <DollarSign size={24}/>, color: 'text-green-600', bg: 'bg-green-50', growth: '+18%' },
    ]
  };

  const currentStats = user?.role === 'admin' ? stats.admin : (user?.role === 'doctor' ? stats.doctor : stats.patient);

  return (
    <div className={`p-4 md:p-8 max-w-[1600px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      
      {/* Welcome Header - Ultra Premium */}
      <div className="bg-slate-900 rounded-[3rem] p-10 md:p-14 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -mr-32 -mt-32 blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full -ml-20 -mb-20 blur-[80px]"></div>
        
        <div className={`relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-10 ${isAr ? 'flex-row-reverse' : ''}`}>
          <div className="space-y-4">
            <div className={`inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] ${isAr ? 'flex-row-reverse' : ''}`}>
               <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
               {isAr ? 'النظام متصل وبانتظار المواعيد' : 'System online and ready'}
            </div>
            <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight leading-tight text-white drop-shadow-sm">
               {isAr ? `أهلاً بك، د. ${user?.name}` : `Welcome back, Dr. ${user?.name}`}
            </h2>
            <p className="text-slate-300 font-bold text-lg max-w-xl">
               {isAr 
                 ? 'لوحة التحكم تمنحك نظرة شاملة على جدول أعمالك ومرضاك اليوم. نأمل لك يوماً طبياً مثمراً.' 
                 : 'Your dashboard provides a comprehensive look at your schedule and patients today. Have a productive clinical day.'}
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-4">
             <div className="w-24 h-24 rounded-[2rem] border-4 border-white/10 overflow-hidden shadow-2xl">
                <img src={user?.profileImage || `https://ui-avatars.com/api/?name=${user?.name}&background=random`} className="w-full h-full object-cover" alt="" />
             </div>
             <button className="px-6 py-3 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-xl">
                {isAr ? 'فتح الجلسات' : 'Start Sessions'}
             </button>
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
                 <h3 className={`text-2xl font-black text-slate-900 font-display ${isAr ? 'text-right' : ''}`}>{isAr ? 'النشاط المباشر للنظام' : 'Live System Activity'}</h3>
                 <div className="space-y-4">
                     <div className="flex items-center justify-between p-6 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-white hover:shadow-xl transition-all">
                         <div className={`flex items-center gap-5 ${isAr ? 'flex-row-reverse' : ''}`}>
                             <div className="p-4 bg-green-100 text-green-600 rounded-2xl shadow-sm"><Activity size={24}/></div>
                             <div className={isAr ? 'text-right' : ''}>
                                <h4 className="font-black text-slate-900">{isAr ? 'الخوادم تعمل بكفاءة' : 'Servers Online & Stable'}</h4>
                                <p className="text-xs font-bold text-slate-400">99.99% Uptime</p>
                             </div>
                         </div>
                         <div className="text-right flex flex-col items-center">
                             <div className="w-3 h-3 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)] rounded-full animate-pulse mb-2"></div>
                             <span className="text-[9px] font-black uppercase text-green-500 tracking-widest">Active</span>
                         </div>
                     </div>
                     
                     <div className="flex items-center justify-between p-6 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-white hover:shadow-xl transition-all">
                         <div className={`flex items-center gap-5 ${isAr ? 'flex-row-reverse' : ''}`}>
                             <div className="p-4 bg-primary/10 text-primary rounded-2xl shadow-sm"><Stethoscope size={24}/></div>
                             <div className={isAr ? 'text-right' : ''}>
                                <h4 className="font-black text-slate-900">{isAr ? 'أطباء نشطون الآن' : 'Active Doctors Now'}</h4>
                                <p className="text-xs font-bold text-slate-400">45 {isAr ? 'متواجدون حالياً' : 'Currently online'}</p>
                             </div>
                         </div>
                         <span className="text-3xl font-black font-display text-primary">45</span>
                     </div>
                     
                     <div className="flex items-center justify-between p-6 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-white hover:shadow-xl transition-all">
                         <div className={`flex items-center gap-5 ${isAr ? 'flex-row-reverse' : ''}`}>
                             <div className="p-4 bg-purple-100 text-purple-600 rounded-2xl shadow-sm"><Video size={24}/></div>
                             <div className={isAr ? 'text-right' : ''}>
                                <h4 className="font-black text-slate-900">{isAr ? 'جلسات فيديو جارية' : 'Ongoing Video Calls'}</h4>
                                <p className="text-xs font-bold text-slate-400">12 {isAr ? 'عيادة افتراضية' : 'Virtual clinics active'}</p>
                             </div>
                         </div>
                         <div className="flex items-center gap-3">
                            <div className="flex -space-x-4">
                               <img src="https://ui-avatars.com/api/?name=Ali&background=random" className="w-10 h-10 rounded-full border-2 border-white relative z-30" />
                               <img src="https://ui-avatars.com/api/?name=Mona&background=random" className="w-10 h-10 rounded-full border-2 border-white relative z-20" />
                               <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-black relative z-10">+10</div>
                            </div>
                         </div>
                     </div>
                 </div>
             </div>

             {/* Booking Activity Graph */}
             <div className="bg-slate-900 rounded-[3rem] p-8 md:p-10 text-white shadow-2xl relative overflow-hidden flex flex-col">
                <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                <div className={`relative z-10 flex items-center justify-between mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <h3 className="text-2xl font-black font-display">{isAr ? 'معدل الحجوزات (هذا الأسبوع)' : 'Booking Rate Matrix (Week)'}</h3>
                    <div className="p-3 bg-white/10 rounded-xl backdrop-blur"><TrendingUp className="text-green-400"/></div>
                </div>
                
                <div className="flex-1 border-2 border-white/5 bg-black/20 border-dashed rounded-[2rem] relative overflow-hidden flex items-end pt-10 px-6 pb-2 min-h-[300px]">
                    {/* Simulated Abstract Bars */}
                    <div className="w-full flex justify-around items-end h-full gap-2 md:gap-4 relative z-10">
                        <div className="w-full bg-white/5 rounded-t-xl h-[40%] hover:bg-white/20 transition-all cursor-crosshair"></div>
                        <div className="w-full bg-primary/40 rounded-t-xl h-[60%] hover:bg-primary/60 transition-all cursor-crosshair"></div>
                        <div className="w-full bg-white/5 rounded-t-xl h-[30%] hover:bg-white/20 transition-all cursor-crosshair"></div>
                        <div className="w-full bg-primary/60 rounded-t-xl h-[80%] hover:bg-primary/80 transition-all cursor-crosshair relative group">
                           <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-slate-900 px-3 py-1 rounded-lg text-xs font-black opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">240 Bookings</div>
                        </div>
                        <div className="w-full bg-white/5 rounded-t-xl h-[50%] hover:bg-white/20 transition-all cursor-crosshair"></div>
                        <div className="w-full bg-primary rounded-t-xl h-[95%] hover:scale-105 transition-transform origin-bottom shadow-[0_0_20px_rgba(var(--color-primary),0.5)] cursor-crosshair relative group">
                           <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-slate-900 px-3 py-1 rounded-lg text-xs font-black opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">315 Bookings</div>
                        </div>
                        <div className="w-full bg-white/5 rounded-t-xl h-[70%] hover:bg-white/20 transition-all cursor-crosshair"></div>
                    </div>
                </div>
                
                <div className={`relative z-10 flex justify-between uppercase tracking-widest text-[9px] font-black text-white/40 mt-4 px-8 ${isAr ? 'flex-row-reverse' : ''}`}>
                   <span>{isAr ? 'السبت' : 'Sat'}</span>
                   <span>{isAr ? 'الأحد' : 'Sun'}</span>
                   <span>{isAr ? 'الإثنين' : 'Mon'}</span>
                   <span>{isAr ? 'الثلاثاء' : 'Tue'}</span>
                   <span>{isAr ? 'الأربعاء' : 'Wed'}</span>
                   <span>{isAr ? 'الخميس' : 'Thu'}</span>
                   <span>{isAr ? 'الجمعة' : 'Fri'}</span>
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
                <div className="flex justify-center py-10"><Loader2 className="animate-spin text-primary" size={32}/></div>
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
                          <img src={`https://ui-avatars.com/api/?name=${user?.role === 'doctor' ? booking.patientName : booking.doctorName}&background=random`} className="w-full h-full object-cover" alt="" />
                       </div>
                       <div>
                          <h4 className="font-black text-slate-900 group-hover:text-primary transition-colors">{user?.role === 'doctor' ? booking.patientName : booking.doctorName}</h4>
                          <p className="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-widest">{booking.time} • {booking.date}</p>
                       </div>
                    </div>
                    <div className={`flex items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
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

        {/* Vertical Widgets */}
        <div className="space-y-8">
           {/* Quick Actions Card */}
           <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl space-y-8">
              <h3 className={`text-xl font-black text-slate-900 font-display ${isAr ? 'text-right' : ''}`}>{isAr ? 'إجراءات سريعة' : 'Quick Actions'}</h3>
              <div className="grid grid-cols-2 gap-4">
                 <QuickActionBtn icon={<UserPlus size={24}/>} label={isAr ? 'مريض جديد' : 'New Patient'} isAr={isAr} color="text-blue-500" bg="bg-blue-50" />
                 <QuickActionBtn icon={<FileText size={24}/>} label={isAr ? 'روشتة طبية' : 'Prescription'} isAr={isAr} color="text-primary" bg="bg-primary/5" />
                 <QuickActionBtn icon={<Activity size={24}/>} label={isAr ? 'التقارير' : 'Reports'} isAr={isAr} color="text-orange-500" bg="bg-orange-50" />
                 <QuickActionBtn icon={<CreditCard size={24}/>} label={isAr ? 'الفواتير' : 'Billing'} isAr={isAr} color="text-green-500" bg="bg-green-50" />
              </div>
           </div>

           {/* Health Tip Widget */}
           <div className="bg-primary rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-xl group-hover:scale-150 transition-transform"></div>
              <div className={`relative z-10 space-y-4 ${isAr ? 'text-right' : ''}`}>
                 <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                    <Activity size={24}/>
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
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        size="max-w-xl"
        title={isAr ? 'مراجعة طلب الحجز' : 'Review Booking Request'}
      >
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
              <div className={`p-4 bg-white border border-slate-100 rounded-2xl ${isAr ? 'text-right' : ''}`}>
                 <div className={`flex items-center gap-2 mb-1 text-primary ${isAr ? 'flex-row-reverse' : ''}`}>
                    <Calendar size={14}/>
                    <span className="text-[10px] font-black uppercase tracking-widest">{isAr ? 'اليوم' : 'Date'}</span>
                 </div>
                 <p className="font-black text-slate-900">{selectedBooking?.date}</p>
              </div>
              <div className={`p-4 bg-white border border-slate-100 rounded-2xl ${isAr ? 'text-right' : ''}`}>
                 <div className={`flex items-center gap-2 mb-1 text-primary ${isAr ? 'flex-row-reverse' : ''}`}>
                    <Clock size={14}/>
                    <span className="text-[10px] font-black uppercase tracking-widest">{isAr ? 'الوقت' : 'Time'}</span>
                 </div>
                 <p className="font-black text-slate-900">{selectedBooking?.time}</p>
              </div>
              <div className={`p-4 bg-white border border-slate-100 rounded-2xl col-span-2 md:col-span-1 ${isAr ? 'text-right' : ''}`}>
                 <div className={`flex items-center gap-2 mb-1 text-primary ${isAr ? 'flex-row-reverse' : ''}`}>
                    <Phone size={14}/>
                    <span className="text-[10px] font-black uppercase tracking-widest">{isAr ? 'رقم الهاتف' : 'Phone'}</span>
                 </div>
                 <p className="font-black text-slate-900" dir="ltr">{selectedBooking?.patientPhone || (isAr ? 'غير متوفر' : 'N/A')}</p>
              </div>
           </div>


           <div className="space-y-4">
              <button 
                onClick={() => handleStatusUpdate('confirmed')}
                className="w-full py-5 bg-green-500 text-white rounded-2xl font-black shadow-lg shadow-green-500/20 hover:bg-green-600 transition-all flex items-center justify-center gap-3 tracking-widest uppercase text-xs font-display"
              >
                 <Check size={20}/> {isAr ? 'قبول الموعد' : 'Approve Appointment'}
              </button>
              <button 
                onClick={() => handleStatusUpdate('cancelled')}
                className="w-full py-5 bg-white border-2 border-slate-100 text-red-500 rounded-2xl font-black hover:bg-red-50 hover:border-red-50 transition-all flex items-center justify-center gap-3 tracking-widest uppercase text-xs font-display"
              >
                 <X size={20}/> {isAr ? 'رفض الطلب' : 'Reject Request'}
              </button>
           </div>
        </div>
      </Modal>
    </div>
  );
};

const QuickActionBtn = ({ icon, label, isAr, color, bg }) => (
  <button className={`p-6 rounded-[2rem] flex flex-col items-center justify-center gap-3 transition-all hover:shadow-xl hover:scale-105 group border border-slate-50 hover:bg-white`}>
     <div className={`p-4 ${bg} ${color} rounded-2xl shadow-sm transition-all group-hover:rotate-6`}>
        {icon}
     </div>
     <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
  </button>
);

export default DashboardOverview;
