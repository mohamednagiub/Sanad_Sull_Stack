import React, { useEffect, useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, MoreVertical, Phone, Mail, MapPin, FileText, Loader2, User, Droplets, Ruler, Weight } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { fetchMyPatients } from '../../store/slices/bookingSlice';
import CustomModal from '../../components/CustomModal';
import type { User as UserType } from '../../types';

// ─── Sub-components ──────────────────────────────────────────────────────────

interface PatientCardProps {
  patient: UserType;
  isAr: boolean;
  onSelect: () => void;
}

const PatientCard: React.FC<PatientCardProps> = ({ patient, isAr, onSelect }) => (
  <div className="bg-white rounded-[3rem] border border-slate-100 shadow-xl hover:shadow-primary/10 transition-all p-8 flex flex-col group relative overflow-hidden">
    <div className={`absolute top-0 ${isAr ? 'left-0' : 'right-0'} p-6`}>
      <button className="text-slate-200 hover:text-primary transition-all"><MoreVertical size={20} /></button>
    </div>
    <div className={`flex items-center gap-6 mb-8 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
      <img
        src={patient.profileImage || `https://ui-avatars.com/api/?name=${patient.name}&background=random`}
        alt={patient.name}
        className="w-20 h-20 rounded-[1.75rem] object-cover ring-4 ring-slate-50 group-hover:ring-primary/10 transition-all shadow-md"
      />
      <div>
        <h3 className="text-xl font-black text-slate-900 leading-tight group-hover:text-primary transition-colors font-display">{patient.name}</h3>
        <p className="text-[9px] font-black text-slate-400 mt-1 uppercase tracking-widest">{patient.phone || '--'}</p>
      </div>
    </div>
    <div className={`grid grid-cols-2 gap-4 mb-8 ${isAr ? 'rtl' : ''}`}>
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-50 text-center">
        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{isAr ? 'التشخيص' : 'Diagnosis'}</p>
        <p className="text-xs font-black text-primary truncate">{patient.condition || '--'}</p>
      </div>
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-50 text-center">
        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{isAr ? 'فصيلة الدم' : 'Blood'}</p>
        <p className="text-xs font-black text-red-500">{patient.bloodGroup || '--'}</p>
      </div>
    </div>
    <button
      onClick={onSelect}
      className="mt-auto w-full bg-slate-900 text-white font-black py-4 rounded-2xl shadow-lg hover:bg-primary transition-all flex items-center justify-center gap-3 text-xs uppercase tracking-widest font-display"
    >
      <FileText size={18} /> {isAr ? 'عرض السجل الطبي' : 'View Medical Record'}
    </button>
  </div>
);

interface VitalCompactProps {
  label: string;
  value: string | undefined;
  icon: React.ReactNode;
  color: string;
}

const VitalCompact: React.FC<VitalCompactProps> = ({ label, value, icon, color }) => (
  <div className="flex items-center gap-4 p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
    <div className={`p-3 ${color} rounded-xl`}>{icon}</div>
    <div>
      <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
      <span className="text-lg font-black text-slate-900">{value || '--'}</span>
    </div>
  </div>
);

interface PatientEMRProps {
  patient: UserType;
  isAr: boolean;
}

const PatientEMR: React.FC<PatientEMRProps> = ({ patient, isAr }) => (
  <div className={`space-y-8 py-4 ${isAr ? 'text-right' : 'text-left'}`}>
    <div className={`flex items-start gap-8 border-b border-slate-50 pb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
      <img src={patient.profileImage || `https://ui-avatars.com/api/?name=${patient.name}&background=random`} className="w-24 h-24 rounded-[2rem] object-cover shadow-xl" alt="" />
      <div className="flex-1 space-y-2">
        <h3 className="text-3xl font-black text-slate-900 font-display">{patient.name}</h3>
        <div className={`flex flex-wrap gap-4 text-slate-400 font-bold text-sm ${isAr ? 'flex-row-reverse' : ''}`}>
          <span className="flex items-center gap-2"><MapPin size={16} /> {patient.governorate || '--'}, {patient.city || '--'}</span>
          <span className="flex items-center gap-2"><Phone size={16} /> {patient.phone || '--'}</span>
          <span className="flex items-center gap-2"><Mail size={16} /> {patient.email}</span>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      <VitalCompact label={isAr ? 'فصيلة الدم' : 'Blood Group'} value={patient.bloodGroup} icon={<Droplets className="text-red-500" />} color="bg-red-50" />
      <VitalCompact label={isAr ? 'الطول' : 'Height'} value={patient.height ? `${patient.height} cm` : '--'} icon={<Ruler className="text-blue-500" />} color="bg-blue-50" />
      <VitalCompact label={isAr ? 'الوزن' : 'Weight'} value={patient.weight ? `${patient.weight} kg` : '--'} icon={<Weight className="text-orange-500" />} color="bg-orange-50" />
    </div>
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
        <h4 className={`text-lg font-black text-slate-800 flex items-center gap-3 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
          {isAr ? 'الحالة والتشخيص' : 'Condition & Diagnosis'}
        </h4>
        <div className="p-5 bg-slate-50 rounded-2xl border-l-4 border-primary">
          <p className="font-black text-slate-700 text-lg">{patient.condition || '--'}</p>
          <p className="mt-3 text-slate-500 text-sm italic">"{patient.conditionDetails || (isAr ? 'لا توجد تفاصيل إضافية' : 'No additional details')}"</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
          <h5 className={`text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 ${isAr ? 'text-right' : ''}`}>{isAr ? 'الأدوية الحالية' : 'Current Medications'}</h5>
          <div className="space-y-2">
            {patient.medications ? patient.medications.split(',').map((m, i) => (
              <div key={i} className={`p-4 bg-primary/5 rounded-xl border border-primary/10 text-xs font-black text-slate-700 ${isAr ? 'text-right' : ''}`}>{m.trim()}</div>
            )) : <p className="text-slate-300 italic text-sm">{isAr ? 'لا توجد أدوية مسجلة' : 'No medications recorded'}</p>}
          </div>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
          <h5 className={`text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 ${isAr ? 'text-right' : ''}`}>{isAr ? 'الحساسية والأعراض' : 'Allergies & Symptoms'}</h5>
          <div className="flex flex-wrap gap-2">
            {patient.allergies ? patient.allergies.split(',').map((a, i) => (
              <span key={i} className="px-4 py-2 bg-red-50 text-red-600 rounded-xl text-[10px] font-black border border-red-100">{a.trim()}</span>
            )) : <p className="text-slate-300 italic text-sm">{isAr ? 'لا توجد حساسية مسجلة' : 'No allergies recorded'}</p>}
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────

const PatientsPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const isAr = i18n.language === 'ar';
  const { patients, loading } = useAppSelector((state) => state.bookings);

  const [selectedPatient, setSelectedPatient] = useState<UserType | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchMyPatients());
  }, [dispatch]);

  const filteredPatients = useMemo(() =>
    (patients as UserType[]).filter(
      (p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.phone?.includes(searchTerm),
    ),
    [patients, searchTerm],
  );

  return (
    <div className={`p-4 md:p-8 max-w-[1600px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className={isAr ? 'text-right' : ''}>
          <h2 className="text-4xl font-black text-slate-900 leading-none font-display">{t('dashboard.sidebar.patients')}</h2>
          <p className="text-slate-500 mt-3 font-bold text-lg">{isAr ? 'إدارة السجلات الطبية لمرضاك' : 'Manage your patients medical records'}</p>
        </div>
      </div>

      {/* Search */}
      <div className={`flex flex-col xl:flex-row gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className="relative flex-1 group">
          <Search className={`absolute ${isAr ? 'right-6' : 'left-6'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`} size={22} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t('dashboard.patients.search_placeholder')}
            className={`w-full bg-white border border-slate-100 rounded-[2rem] py-5 ${isAr ? 'pr-16 pl-6 text-right' : 'pl-16 pr-6'} shadow-sm focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all font-bold text-slate-900`}
          />
        </div>
      </div>

      {/* Patients Grid */}
      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="w-12 h-12 text-primary animate-spin" /></div>
      ) : filteredPatients.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-slate-200">
          <User size={64} className="mx-auto text-slate-200 mb-6" />
          <p className="text-slate-400 font-black uppercase tracking-widest">{isAr ? 'لا يوجد مرضى مسجلين حتى الآن' : 'No patients registered yet'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-8">
          {filteredPatients.map((p) => (
            <PatientCard key={(p as any)._id} patient={p} isAr={isAr} onSelect={() => setSelectedPatient(p)} />
          ))}
        </div>
      )}

      {/* EMR Modal */}
      <CustomModal
        isOpen={!!selectedPatient}
        onClose={() => setSelectedPatient(null)}
        title={isAr ? 'السجل الطبي للمريض' : 'Patient Medical Record'}
        maxWidth="max-w-4xl"
      >
        {selectedPatient && <PatientEMR patient={selectedPatient} isAr={isAr} />}
      </CustomModal>
    </div>
  );
};

export default PatientsPage;
