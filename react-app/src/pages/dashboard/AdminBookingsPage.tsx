import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Clock, XCircle, Loader2, XSquare } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { fetchAdminBookings, updateAdminBookingStatus } from '../../store/slices/adminSlice';

const AdminBookingsPage: React.FC = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const dispatch = useAppDispatch();
  const { bookings, loading, error } = useAppSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchAdminBookings());
  }, [dispatch]);

  const handleCancelBooking = (id: string) => {
    if (window.confirm(isAr ? 'هل أنت متأكد من إلغاء هذا الحجز إدارياً؟' : 'Are you sure you want to administratively cancel this booking?')) {
      dispatch(updateAdminBookingStatus({ bookingId: id, status: 'cancelled' }));
    }
  };

  return (
    <div className={`p-6 md:p-10 max-w-[1600px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className={isAr ? 'text-right' : ''}>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-none font-display">
            {isAr ? 'إدارة جميع الحجوزات' : 'Global Bookings Management'}
          </h2>
          <p className="text-slate-500 mt-2 font-bold text-sm">
            {isAr ? 'مراقبة حركة الحجوزات وتتبع نشاط المنصة' : 'Monitor booking flow and platform scheduling activity'}
          </p>
        </div>
        <div className={`flex gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
           <div className="px-5 py-3 bg-white border border-slate-100 rounded-2xl shadow-sm flex items-center justify-between gap-4">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'إجمالي الحجوزات' : 'Total Bookings'}</span>
              <span className="text-lg font-black font-display text-slate-900">{bookings ? bookings.length : 0}</span>
           </div>
        </div>
      </div>

      {/* Unified Table */}
      <div className="bg-white border text-center border-slate-100 rounded-[2.5rem] shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className={`w-full ${isAr ? 'text-right' : 'text-left'}`}>
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'رقم الحجز' : 'Ref ID'}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'الطبيب' : 'Doctor'}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'المريض' : 'Patient'}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'الموعد' : 'Schedule'}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'الحالة' : 'Status'}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">{isAr ? 'إداري' : 'Admin'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading && (!bookings || bookings.length === 0) ? (
                 <tr>
                    <td colSpan={6} className="py-10 text-center"><Loader2 size={32} className="mx-auto animate-spin text-primary"/></td>
                 </tr>
              ) : error ? (
                 <tr>
                    <td colSpan={6} className="py-10 text-center text-red-500 font-black">{typeof error === 'string' ? error : 'حدث خطأ في تحميل البيانات'}</td>
                 </tr>
              ) : (!bookings || bookings.length === 0) ? (
                 <tr>
                    <td colSpan={6} className="py-10 text-center text-slate-400 font-black">{isAr ? 'لا توجد حجوزات مسجلة في المنصة' : 'No bookings found on the platform'}</td>
                 </tr>
              ) : (Array.isArray(bookings) ? bookings : []).map((bk) => (
                <tr key={bk._id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5 font-black text-xs text-primary uppercase tracking-widest">
                    BK-{bk._id ? bk._id.slice(-5) : ''}
                  </td>
                  <td className="px-8 py-5 font-bold text-sm text-slate-900">
                     <div className={`flex items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                        <img src={bk.doctorImage || `https://ui-avatars.com/api/?name=${bk.doctorName}&background=random`} className="w-8 h-8 rounded-lg" alt=""/>
                        <span>{bk.doctorName}</span>
                     </div>
                  </td>
                  <td className="px-8 py-5 font-bold text-sm text-slate-600">
                     <div>{bk.patientName}</div>
                     <div className="text-[10px] font-black text-slate-400 mt-1">{bk.patientPhone}</div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="text-sm font-black text-slate-900">{bk.date}</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">{bk.time}</div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-sm border ${
                      bk.status === 'confirmed' ? 'bg-green-50 text-green-600 border-green-100' :
                      bk.status === 'cancelled' ? 'bg-red-50 text-red-600 border-red-100' :
                      'bg-slate-50 text-slate-600 border-slate-100'
                    }`}>
                      {bk.status === 'confirmed' && <CheckCircle2 size={12}/>}
                      {bk.status === 'cancelled' && <XCircle size={12}/>}
                      {bk.status === 'pending' && <Clock size={12}/>}
                      {bk.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    {bk.status !== 'cancelled' && bk._id ? (
                       <button 
                         onClick={() => handleCancelBooking(bk._id!)}
                         title={isAr ? 'إلغاء الحجز إدارياً' : 'Force Cancel Booking'}
                         className="p-2 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-all focus:outline-none"
                       >
                         <XSquare size={16}/>
                       </button>
                    ) : (
                       <span className="text-[10px] font-bold text-slate-300">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminBookingsPage;
