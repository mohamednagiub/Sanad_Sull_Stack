import React, { useEffect, useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Calendar, Clock, User, Phone, Video, MapPin, 
  MoreVertical, Plus, Filter, ChevronLeft, ChevronRight, 
  Check, X, Search, Loader2, FileText, CheckCircle2, AlertCircle,
  Inbox
} from 'lucide-react';
import { fetchBookings, updateBookingStatus } from '../../store/slices/bookingSlice';

const AppointmentsPage = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items: bookings, loading } = useSelector((state) => state.bookings);
  const isAr = i18n.language === 'ar';

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (user) {
      dispatch(fetchBookings({ userId: user.id || user._id, role: user.role }));
    }
  }, [user, dispatch]);

  const handleStatusUpdate = (id, status) => {
    dispatch(updateBookingStatus({ id, status }));
  };

  // Dynamic Week Generation
  const weekDays = useMemo(() => {
    const days = [];
    const today = new Date();
    // Start from Sunday of current week
    const first = today.getDate() - today.getDay();
    
    for (let i = 0; i < 7; i++) {
      const d = new Date(today.setDate(first + i));
      days.push(d);
    }
    return days;
  }, []);

  // Filtered Bookings for Selected Date
  const dayBookings = useMemo(() => {
    return bookings.filter(b => {
      const bDate = new Date(b.date);
      return bDate.toDateString() === selectedDate.toDateString() && b.status !== 'pending';
    });
  }, [bookings, selectedDate]);

  // All Pending Requests (Visible regardless of date)
  const pendingRequests = useMemo(() => {
    return bookings.filter(b => b.status === 'pending');
  }, [bookings]);

  const filteredDayBookings = dayBookings.filter(b => 
    (b.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
     b.doctorName?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className={`p-4 md:p-8 max-w-[1600px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      
      {/* Header & Stats Summary */}
      <div className={`flex flex-col xl:flex-row xl:items-center justify-between gap-8 ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className={isAr ? 'text-right' : ''}>
          <h2 className="text-4xl font-black text-slate-900 leading-none font-display">{t('dashboard.sidebar.appointments')}</h2>
          <p className="text-slate-500 mt-3 font-bold text-lg">
            {user?.role === 'doctor' 
              ? (isAr ? 'إدارة المواعيد والحالات الطبية' : 'Manage your clinical schedule and patient cases')
              : t('dashboard.appointments.subtitle')}
          </p>
        </div>
        
        {user?.role === 'doctor' && (
          <div className={`flex gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
             <QuickStat label={isAr ? 'طلبات جديدة' : 'New Requests'} value={pendingRequests.length} icon={<Inbox size={18}/>} color="orange" />
             <QuickStat label={isAr ? 'مواعيد اليوم' : 'Today\'s Sessions'} value={dayBookings.filter(b => b.status === 'confirmed').length} icon={<CheckCircle2 size={18}/>} color="primary" />
          </div>
        )}
      </div>

      {/* Main Content Layout */}
      <div className={`grid grid-cols-1 lg:grid-cols-4 gap-8 ${isAr ? 'lg:flex-row-reverse' : ''}`}>
        
        {/* Left Column - Main Schedule */}
        <div className="lg:col-span-3 space-y-10">
          
          {/* Pending Requests Room - Critical focus for doctors */}
          {user?.role === 'doctor' && pendingRequests.length > 0 && (
            <div className="space-y-6">
               <div className={`flex items-center gap-3 px-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                  <h3 className="text-xl font-black text-slate-900 font-display">
                    {isAr ? 'طلبات حجز في انتظار ردك' : 'Pending Requests Needing Your Review'}
                  </h3>
               </div>
               <div className="grid grid-cols-1 gap-4">
                  {pendingRequests.map((booking) => (
                    <AppointmentCard 
                      key={booking.id || booking._id}
                      booking={booking}
                      isAr={isAr}
                      t={t}
                      onUpdate={handleStatusUpdate}
                      role={user?.role}
                      isPendingRoom
                    />
                  ))}
               </div>
            </div>
          )}

          <div className="space-y-6">
            {/* Calendar Strip - Dynamic */}
            <div className={`flex items-center justify-between px-2 ${isAr ? 'flex-row-reverse' : ''}`}>
               <h3 className="text-xl font-black text-slate-900 font-display">{isAr ? 'جدول المواعيد المجدولة' : 'Confirmed Schedule'}</h3>
               <div className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest px-4 py-2 bg-primary/5 rounded-xl">
                  {selectedDate.toLocaleDateString(isAr ? 'ar-EG' : 'en-US', { month: 'long', year: 'numeric' })}
               </div>
            </div>

            <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
              <div className={`flex justify-between items-center gap-4 overflow-x-auto no-scrollbar ${isAr ? 'flex-row-reverse' : ''}`}>
                <button className="p-3 hover:bg-slate-50 rounded-xl transition-all border border-slate-50"><ChevronLeft size={20} className={isAr ? 'rotate-180' : ''} /></button>
                {weekDays.map((date, idx) => {
                  const isActive = date.toDateString() === selectedDate.toDateString();
                  return (
                    <div 
                      key={idx} 
                      onClick={() => setSelectedDate(date)}
                      className={`flex flex-col items-center p-5 rounded-[1.75rem] min-w-[90px] cursor-pointer transition-all ${isActive ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' : 'hover:bg-slate-50 text-slate-400'}`}
                    >
                      <span className="text-[9px] font-black uppercase tracking-widest">{date.toLocaleDateString(isAr ? 'ar-EG' : 'en-US', { weekday: 'short' })}</span>
                      <span className="text-xl font-black mt-1">{date.getDate()}</span>
                    </div>
                  );
                })}
                <button className="p-3 hover:bg-slate-50 rounded-xl transition-all border border-slate-50"><ChevronRight size={20} className={isAr ? 'rotate-180' : ''} /></button>
              </div>
            </div>

            {/* List Search & Actions */}
            <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 px-2 ${isAr ? 'flex-row-reverse' : ''}`}>
               <h4 className="font-bold text-slate-400 uppercase text-[10px] tracking-[0.2em]">
                 {isAr ? `مواعيد يوم ${selectedDate.toLocaleDateString('ar-EG', { weekday: 'long' })}` : `Sessions for ${selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}`}
               </h4>
               <div className={`relative w-full md:w-80`}>
                  <Search className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300`} size={16} />
                  <input 
                    type="text" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={t('dashboard.common.quick_search')} 
                    className={`w-full bg-white border border-slate-100 rounded-[1.25rem] py-3 ${isAr ? 'pr-11 pl-4 text-right' : 'pl-11 pr-4'} text-xs font-bold focus:ring-4 focus:ring-primary/5 outline-none transition-all shadow-sm`} 
                  />
               </div>
            </div>

            {/* Actual Appointments */}
            <div className="space-y-4">
              {loading ? (
                 <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={40} /></div>
              ) : filteredDayBookings.length === 0 ? (
                 <div className="text-center py-20 bg-white rounded-[2.5rem] border border-dashed border-slate-100">
                    <Calendar size={48} className="mx-auto text-slate-200 mb-4" />
                    <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">{isAr ? 'لا يوجد مواعيد مؤكدة لهذا اليوم' : 'No confirmed sessions for this day'}</p>
                 </div>
              ) : (
                filteredDayBookings.map((booking) => (
                  <AppointmentCard 
                    key={booking.id || booking._id}
                    booking={booking}
                    isAr={isAr}
                    t={t}
                    onUpdate={handleStatusUpdate}
                    role={user?.role}
                  />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Schedule Sidebar */}
        <div className="space-y-8">
           {/* Summary Widget */}
           <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform"></div>
              <div className="relative z-10 space-y-6">
                 <div className={`flex items-center justify-between ${isAr ? 'flex-row-reverse' : ''}`}>
                    <h4 className="text-lg font-black font-display">{isAr ? 'نظرة عامة' : 'Overview'}</h4>
                    <Calendar size={20} className="text-primary"/>
                 </div>
                 <div className="space-y-4 border-t border-white/5 pt-6">
                    <ScheduleStat label={isAr ? 'الجلسات القادمة' : 'Upcoming Sessions'} count={bookings.filter(b => b.status === 'confirmed').length} color="bg-primary" />
                    <ScheduleStat label={isAr ? 'طلبات الحجز' : 'Pending Requests'} count={pendingRequests.length} color="bg-orange-500" />
                    <ScheduleStat label={isAr ? 'مواعيد ملغاة' : 'Cancelled'} count={bookings.filter(b => b.status === 'cancelled').length} color="bg-red-500" />
                 </div>
              </div>
           </div>

           {/* Manual Booking / Actions */}
           <div className={`space-y-4`}>
              <button className="w-full py-5 bg-white border border-slate-100 text-slate-900 font-black rounded-3xl shadow-lg hover:shadow-primary/10 transition-all flex items-center justify-center gap-3 text-xs uppercase tracking-widest font-display">
                 <Filter size={18}/> {isAr ? 'تصفية المواعيد' : 'Filter Schedule'}
              </button>
              <button className="w-full py-5 bg-primary text-white font-black rounded-3xl shadow-2xl hover:bg-secondary transition-all flex items-center justify-center gap-3 text-xs uppercase tracking-widest font-display">
                 <Plus size={20}/> {isAr ? 'إضافة موعد يدوي' : 'Manual Booking'}
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};

const QuickStat = ({ label, value, icon, color }) => (
  <div className={`flex items-center gap-6 px-8 py-5 bg-white border border-slate-50 rounded-2xl shadow-sm text-${color}-600`}>
     <div className={`p-3 bg-${color}-50 rounded-xl`}>{icon}</div>
     <div>
        <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">{label}</span>
        <span className="text-2xl font-black font-display">{value}</span>
     </div>
  </div>
);

const ScheduleStat = ({ label, count, color }) => (
  <div className="flex items-center justify-between">
     <span className="text-xs font-bold text-white/50">{label}</span>
     <span className={`px-2.5 py-0.5 ${color} text-white rounded-lg text-[10px] font-black`}>{count}</span>
  </div>
);

const AppointmentCard = ({ booking, isAr, t, onUpdate, role, isPendingRoom = false }) => {
  const isDoctor = role === 'doctor';
  
  return (
    <div className={`p-6 bg-white rounded-[2rem] border transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-6 group hover:shadow-2xl hover:shadow-slate-200/50 ${booking.status === 'confirmed' ? 'border-primary ring-2 ring-primary/5' : isPendingRoom ? 'border-orange-100 bg-orange-50/20' : 'border-slate-50'} ${isAr ? 'md:flex-row-reverse' : ''}`}>
      <div className={`flex items-center gap-6 w-full md:w-auto ${isAr ? 'flex-row-reverse' : ''}`}>
        {/* Time Badge */}
        <div className={`flex flex-col items-center min-w-[70px] py-3 ${isPendingRoom ? 'bg-orange-500 text-white' : 'bg-slate-50 text-slate-900'} rounded-2xl border ${isPendingRoom ? 'border-orange-600' : 'border-slate-100 shadow-inner'}`}>
          <span className="text-lg font-black leading-none font-display">{booking.time?.split(' ')[0]}</span>
          <span className={`text-[9px] font-black uppercase mt-1 ${isPendingRoom ? 'text-white/60' : 'text-slate-400'}`}>{booking.time?.split(' ')[1]}</span>
        </div>

        {/* User Info */}
        <div className={`flex items-center gap-4 flex-grow md:flex-grow-0 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
          <div className="relative">
            <div className={`w-14 h-14 rounded-2xl bg-white overflow-hidden ring-4 ${isPendingRoom ? 'ring-orange-100' : 'ring-white'} transition-all shadow-sm`}>
               <img 
                 src={isDoctor ? `https://ui-avatars.com/api/?name=${booking.patientName}&background=random` : (booking.doctorImage || `https://ui-avatars.com/api/?name=${booking.doctorName}&background=random`)} 
                 className="w-full h-full object-cover" 
                 alt="User" 
               />
            </div>
          </div>
          <div>
            <h5 className="font-black text-slate-900 text-lg leading-tight group-hover:text-primary transition-colors">
              {isDoctor ? booking.patientName : booking.doctorName}
            </h5>
            <div className={`flex items-center gap-3 mt-1.5 text-slate-400 ${isAr ? 'flex-row-reverse' : ''}`}>
               <span className={`flex items-center gap-2 text-xs font-bold ${isAr ? 'flex-row-reverse' : ''}`}>
                  <Calendar size={12} className={isPendingRoom ? "text-orange-500" : "text-primary"}/> {booking.date}
               </span>
            </div>
          </div>
        </div>
      </div>

      <div className={`flex items-center gap-3 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-slate-50 ${isAr ? 'flex-row-reverse mr-auto' : 'ml-auto'}`}>
        {/* Status Badge */}
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-sm ${
          booking.status === 'confirmed' ? 'bg-green-50 text-green-600 border border-green-100/50' : 
          booking.status === 'cancelled' ? 'bg-red-50 text-red-600 border border-red-100/50' : 
          'bg-orange-50 text-orange-600 border border-orange-100/50'
        }`}>
          {isAr ? (booking.status === 'confirmed' ? 'مؤكد' : booking.status === 'cancelled' ? 'ملغى' : 'قيد الانتظار') : booking.status}
        </div>
        
        {/* Actions for Doctor */}
        {isDoctor && booking.status === 'pending' && (
          <div className={`flex gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
            <button onClick={() => onUpdate(booking.id || booking._id, 'confirmed')} className="p-2.5 bg-green-500 text-white rounded-xl shadow-lg hover:scale-110 active:scale-95 transition-all"><Check size={18}/></button>
            <button onClick={() => onUpdate(booking.id || booking._id, 'cancelled')} className="p-2.5 bg-red-500 text-white rounded-xl shadow-lg hover:scale-110 active:scale-95 transition-all"><X size={18}/></button>
          </div>
        )}

        {/* View EMR Shortcut for Doctor */}
        {isDoctor && (
           <button className="p-2.5 bg-slate-50 text-slate-400 hover:text-primary hover:bg-white rounded-xl border border-slate-100 hover:shadow-lg transition-all" title={isAr ? 'عرض الملف الطبي' : 'View EMR'}>
              <FileText size={18}/>
           </button>
        )}
      </div>
    </div>
  );
};

export default AppointmentsPage;
