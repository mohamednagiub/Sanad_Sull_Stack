import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { 
  Clock, Calendar, CheckCircle, AlertCircle, Loader2, 
  LogIn, CreditCard, MapPin, ShieldCheck, DollarSign, Star, Video, Building
} from 'lucide-react';
import { createBooking } from '../store/slices/bookingSlice';
import Modal from './Modal';
import { useAppDispatch, useAppSelector } from '../hooks/useAppStore';

interface DoctorInfo {
  _id?: string;
  id?: string;
  userId?: string;
  name: string;
  image?: string;
  role?: string;
  province?: string;
  consultationPrice?: number;
  schedule?: Array<{
    day: string;
    enabled: boolean;
    start: string;
    end: string;
  }>;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctor: DoctorInfo | null;
  initialSessionType?: 'clinic' | 'online';
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, doctor, initialSessionType = 'clinic' }) => {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);
  const { loading } = useAppSelector((state) => state.bookings);
  const isAr = i18n.language === 'ar';
  
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [sessionType, setSessionType] = useState<'clinic' | 'online'>(initialSessionType);
  
  useEffect(() => {
    setSessionType(initialSessionType);
  }, [initialSessionType, isOpen]);

  const [availableSlots, setAvailableSlots] = useState<string[]>([]);

  // Generate next 14 days
  const getNext14Days = (): Date[] => {
    const days: Date[] = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const dates = getNext14Days();

  // Generate slots for selected date based on doctor's schedule
  useEffect(() => {
    if (selectedDate) {
      const dayIndex = selectedDate.getDay();
      const daysEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const daysAr = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
      
      const defaultSchedule = [
        { day: 'Sunday', enabled: true, start: '09:00', end: '17:00' },
        { day: 'Monday', enabled: true, start: '09:00', end: '17:00' },
        { day: 'Tuesday', enabled: true, start: '09:00', end: '17:00' },
        { day: 'Wednesday', enabled: true, start: '09:00', end: '17:00' },
        { day: 'Thursday', enabled: true, start: '09:00', end: '17:00' },
        { day: 'Friday', enabled: true, start: '09:00', end: '17:00' },
        { day: 'Saturday', enabled: true, start: '09:00', end: '17:00' },
      ];

      const activeSchedule = (doctor?.schedule && doctor.schedule.length > 0) ? doctor.schedule : defaultSchedule;
      const daySchedule = activeSchedule.find(s => 
        s.day === daysEn[dayIndex] || s.day === daysAr[dayIndex]
      );
      
      if (daySchedule && daySchedule.enabled) {
        const slots: string[] = [];
        const start = parseInt(daySchedule.start.split(':')[0]) || 9;
        const end = parseInt(daySchedule.end.split(':')[0]) || 17;
        
        for (let hour = start; hour < end; hour++) {
          slots.push(`${hour}:00`);
          slots.push(`${hour}:30`);
        }
        setAvailableSlots(slots);
      } else {
        setAvailableSlots([]);
      }
      setSelectedTime(null);
    }
  }, [selectedDate, doctor]);

  const handleBooking = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (selectedDate && selectedTime && doctor) {
      await dispatch(createBooking({
        doctorId: doctor.userId || doctor._id || doctor.id || '',
        doctorName: doctor.name,
        patientId: user.id || user._id || '',
        patientName: user.name,
        patientPhone: user.phone || '',
        time: selectedTime,
        date: selectedDate.toISOString().split('T')[0],
        sessionType,
        price: doctor.consultationPrice || 0,
      }));
      setStep(2);
    }
  };

  const handleClose = () => {
    setStep(1);
    setSelectedDate(null);
    setSelectedTime(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="max-w-2xl" noPadding>
      <div className="flex flex-col h-full max-h-[90vh]">
        {!user ? (
           <div className="p-12 text-center space-y-6">
              <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                 <AlertCircle size={48} />
              </div>
              <h3 className="text-3xl font-black text-slate-900 font-display">{isAr ? 'يجب تسجيل الدخول' : 'Access Restricted'}</h3>
              <p className="text-slate-500 font-bold leading-relaxed text-lg">
                {isAr ? 'يرجى تسجيل الدخول إلى حسابك لتتمكن من جدولة جلسة مع هذا الخبير.' : 'Please sign in to your account to schedule a session with this specialist.'}
              </p>
              <button 
                onClick={() => navigate('/login')}
                className="w-full bg-slate-900 text-white py-6 rounded-2xl font-black shadow-2xl hover:bg-primary transition-all flex items-center justify-center gap-4 group font-display uppercase tracking-widest text-xs"
              >
                 <LogIn size={20} className="group-hover:-translate-x-1 transition-transform" />
                 {isAr ? 'انتقل لصفحة الدخول' : 'Go to Login'}
              </button>
           </div>
        ) : step === 1 ? (
          <>
            {/* Header with Doctor Info */}
            <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
               <div className={`relative z-10 flex items-center gap-6 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
                  <img src={doctor?.image} className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white/10" alt="" />
                  <div>
                     <div className={`flex items-center gap-2 mb-1 ${isAr ? 'flex-row-reverse' : ''}`}>
                        <ShieldCheck size={14} className="text-primary" />
                        <span className="text-[10px] font-black text-primary uppercase tracking-widest">{doctor?.role || 'Specialist'}</span>
                     </div>
                     <h2 className="text-3xl font-black font-display leading-none">{doctor?.name}</h2>
                     <div className={`flex items-center gap-4 mt-3 text-white/40 font-bold text-xs ${isAr ? 'flex-row-reverse' : ''}`}>
                        <span className="flex items-center gap-1.5"><MapPin size={12}/> {doctor?.province}</span>
                        <span className="flex items-center gap-1.5"><Star size={12} className="text-yellow-400 fill-yellow-400"/> 4.9</span>
                     </div>
                  </div>
                  <div className={`ml-auto ${isAr ? 'mr-auto ml-0' : ''} text-center bg-white/5 p-4 rounded-3xl border border-white/10 backdrop-blur-md`}>
                     <p className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-1">{isAr ? 'سعر الجلسة' : 'Session Price'}</p>
                     <p className="text-2xl font-black text-primary font-display flex items-baseline gap-1">
                        {doctor?.consultationPrice || 350} <span className="text-xs">{isAr ? 'ج.م' : 'EGP'}</span>
                     </p>
                  </div>
               </div>
            </div>

            {/* Content Body */}
            <div className="flex-grow overflow-y-auto p-8 space-y-10 custom-scrollbar">
               
               {/* Date Selection */}
               <div>
                  <div className={`flex items-center justify-between mb-6 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
                     <h3 className="text-lg font-black text-slate-900 font-display uppercase tracking-widest">{isAr ? 'اختر اليوم' : 'Select Date'}</h3>
                     <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{isAr ? 'التالي 14 يوم' : 'Next 14 Days'}</span>
                  </div>
                  <div className={`flex gap-4 overflow-x-auto pb-4 no-scrollbar scroll-smooth ${isAr ? 'flex-row-reverse' : ''}`}>
                     {dates.map((date, idx) => (
                       <button 
                         key={idx}
                         onClick={() => setSelectedDate(date)}
                         className={`shrink-0 w-20 py-5 rounded-2xl flex flex-col items-center justify-center transition-all border-2 ${
                           selectedDate?.toDateString() === date.toDateString()
                           ? 'bg-primary border-primary text-white shadow-xl shadow-primary/20 scale-105'
                           : 'bg-white border-slate-100 text-slate-400 hover:border-primary/20'
                         }`}
                       >
                          <span className="text-[10px] font-black uppercase tracking-widest mb-1">{date.toLocaleDateString(isAr ? 'ar-EG' : 'en-US', { weekday: 'short' })}</span>
                          <span className="text-xl font-black font-display leading-none">{date.getDate()}</span>
                       </button>
                     ))}
                  </div>
               </div>

               {/* Time Selection */}
               <div>
                  <div className={`flex items-center justify-between mb-6 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
                     <h3 className="text-lg font-black text-slate-900 font-display uppercase tracking-widest">{isAr ? 'اختر الموعد' : 'Select Time'}</h3>
                     {selectedDate && <span className="text-[10px] font-black text-primary uppercase tracking-widest">{selectedDate.toLocaleDateString(isAr ? 'ar-EG' : 'en-US', { month: 'long', day: 'numeric' })}</span>}
                  </div>
                  {!selectedDate ? (
                     <div className="py-10 text-center border-2 border-dashed border-slate-100 rounded-[2rem] text-slate-300 font-bold">
                        {isAr ? 'يرجى اختيار اليوم أولاً لرؤية المواعيد المتاحة' : 'Please select a date first to see available times'}
                     </div>
                  ) : availableSlots.length > 0 ? (
                     <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                        {availableSlots.map((time, idx) => (
                          <button 
                            key={idx}
                            onClick={() => setSelectedTime(time)}
                            className={`py-4 rounded-xl font-black text-sm transition-all border-2 ${
                              selectedTime === time
                              ? 'bg-slate-900 border-slate-900 text-white shadow-lg'
                              : 'bg-white border-slate-100 text-slate-500 hover:border-primary/30'
                            }`}
                          >
                             {time}
                          </button>
                        ))}
                     </div>
                  ) : (
                    <div className="py-10 text-center border-2 border-dashed border-red-50 rounded-[2rem] text-red-300 font-bold bg-red-50/10">
                       {isAr ? 'لا يوجد مواعيد متاحة في هذا اليوم' : 'No available slots for this day'}
                    </div>
                  )}
               </div>
            </div>

            {/* Footer Actions */}
            <div className={`p-8 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
               <div className={isAr ? 'text-right' : 'text-left'}>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{isAr ? 'إجمالي الدفع' : 'Total Payment'}</p>
                  <p className="text-2xl font-black text-slate-900 font-display">{doctor?.consultationPrice || 350} <span className="text-xs font-bold text-slate-400 leading-none">{isAr ? 'ج.م' : 'EGP'}</span></p>
               </div>
               <button 
                 disabled={!selectedTime || loading}
                 onClick={handleBooking}
                 className={`flex-grow h-16 rounded-2xl font-black text-white shadow-2xl transition-all flex items-center justify-center gap-4 tracking-widest uppercase text-xs font-display ${
                   selectedTime && !loading ? 'bg-primary hover:bg-slate-900 shadow-primary/30' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                 }`}
               >
                  {loading ? <Loader2 className="animate-spin" /> : <CreditCard size={18} />}
                  {isAr ? 'تأكيد الحجز والدفع' : 'Confirm & Pay'}
               </button>
            </div>
          </>
        ) : (
          <div className="p-16 text-center space-y-10 animate-fade-in">
             <div className="w-32 h-32 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner ring-8 ring-green-50/50">
                <CheckCircle size={64} className="animate-bounce-slow" />
             </div>
             <div>
                <h3 className="text-4xl font-black text-slate-900 font-display mb-6 tracking-tight">{isAr ? 'تم بنجاح!' : 'Booking Requested!'}</h3>
                <p className="text-slate-500 font-bold text-xl leading-relaxed max-w-sm mx-auto">
                   {isAr 
                    ? 'لقد تم إرسال طلب حجزك بنجاح. سيتم توجيهك الآن لإتمام عملية الدفع.'
                    : 'Your appointment request has been sent. You will now be redirected to complete the payment.'}
                </p>
             </div>
             <button 
               onClick={handleClose}
               className="w-full bg-slate-900 text-white py-6 rounded-2xl font-black hover:bg-primary transition-all shadow-xl uppercase tracking-widest text-xs font-display mt-8"
             >
                {isAr ? 'حسناً، إغلاق' : 'Got it, Close'}
             </button>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default BookingModal;
