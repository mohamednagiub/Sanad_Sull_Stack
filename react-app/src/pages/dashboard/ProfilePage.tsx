import React from 'react';
import {
  Heart, Ruler, Droplets, ShieldAlert,
  Pill, PhoneCall, MapPin, FileType, CheckCircle2,
  ArrowUpRight, ShieldCheck, Info, Loader2, Mail,
  Wifi, WifiOff, Save, Clock
} from 'lucide-react';
import { useProfile } from '../../hooks/useProfile';
import type { ConnectionStatus } from '../../types';

// ─── Status Chip ──────────────────────────────────────────────────────────────
const StatusChip: React.FC<{ status: ConnectionStatus; isAr: boolean }> = ({ status, isAr }) => {
  const configs: Record<ConnectionStatus, { cls: string; dotCls: string; label: string; spinner?: boolean }> = {
    connected: { cls: 'bg-green-500/10 text-green-400 border-green-500/20', dotCls: 'bg-green-400', label: isAr ? 'متصل' : 'Connected' },
    connecting: { cls: 'bg-amber-500/10 text-amber-400 border-amber-500/20', dotCls: '', label: isAr ? 'جاري الاتصال...' : 'Connecting...', spinner: true },
    reconnecting: { cls: 'bg-orange-500/10 text-orange-400 border-orange-500/20', dotCls: '', label: isAr ? 'إعادة اتصال...' : 'Reconnecting...', spinner: true },
    error: { cls: 'bg-red-500/10 text-red-400 border-red-500/20', dotCls: 'bg-red-400', label: isAr ? 'خطأ اتصال' : 'Connection Error' },
    disconnected: { cls: 'bg-slate-500/10 text-slate-400 border-slate-500/20', dotCls: 'bg-slate-400', label: isAr ? 'غير متصل' : 'Disconnected' },
  };
  const { cls, dotCls, label, spinner } = configs[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 ${cls} border rounded-full text-xs font-black tracking-wide`}>
      {spinner ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <span className={`w-2 h-2 rounded-full ${dotCls}`} />}
      {label}
    </span>
  );
};

// ─── Sensor Value ─────────────────────────────────────────────────────────────
const SensorValue: React.FC<{ value: number; status: ConnectionStatus }> = ({ value, status }) => {
  if (status === 'connecting') return <Loader2 className="w-10 h-10 text-teal-500 animate-spin" />;
  if (status === 'disconnected' || (status === 'error' && value === 0)) return <>--</>;
  return <>{value.toFixed(1)}</>;
};

// ─── Main Page ────────────────────────────────────────────────────────────────
const ProfilePage: React.FC = () => {
  const {
    user,
    loading,
    isAr,
    sensorData,
    isConnected,
    connectionStatus,
    connectionErrorMsg,
    espIp,
    saveStatus,
    isDiscovering,
    isSaving,
    history,
    historyLoading,
    discoverEsp32,
    handleConnectToggle,
    handleIpChange,
    saveReading,
  } = useProfile();

  if (loading && !user) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  const vitals = [
    { label: isAr ? 'فصيلة الدم' : 'Blood Group', value: user.bloodGroup || '--', icon: <Droplets className="text-red-500" />, color: 'bg-red-50' },
    { label: isAr ? 'الطول' : 'Height', value: user.height ? `${user.height} cm` : '--', icon: <Ruler className="text-blue-500" />, color: 'bg-blue-50' },
    { label: isAr ? 'الوزن' : 'Weight', value: user.weight ? `${user.weight} kg` : '--', icon: <Activity className="text-orange-500 w-6 h-6" />, color: 'bg-orange-50' },
  ];

  return (
    <div className={`p-4 md:p-8 max-w-[1400px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>

      {/* Header Profile Card */}
      <div className="bg-slate-900 rounded-[3rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full -ml-20 -mb-20 blur-3xl" />

        <div className={`relative z-10 flex flex-col md:flex-row items-center gap-10 ${isAr ? 'md:flex-row-reverse' : ''}`}>
          <div className="relative">
            <div className="w-40 h-40 rounded-[2.5rem] border-4 border-white/10 overflow-hidden shadow-2xl shadow-black/50">
              <img
                src={user.profileImage || `https://ui-avatars.com/api/?name=${user.name}&background=random`}
                className="w-full h-full object-cover"
                alt={user.name}
              />
            </div>
            <div className={`absolute -bottom-2 ${isAr ? '-left-2' : '-right-2'} bg-green-500 p-2.5 rounded-2xl border-4 border-slate-900 shadow-lg`}>
              <ShieldCheck size={20} className="text-white" />
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div className={`flex flex-wrap items-center gap-4 ${isAr ? 'justify-end' : ''}`}>
              <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight">{user.name}</h2>
              <span className="px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/5">
                {isAr ? 'مريض مسجل' : 'Registered Patient'}
              </span>
            </div>
            <div className={`flex flex-wrap items-center gap-6 text-white/60 font-bold ${isAr ? 'flex-row-reverse' : ''}`}>
              <span className="flex items-center gap-2 text-sm"><Mail size={16} className="text-primary" /> {user.email}</span>
              <span className="flex items-center gap-2 text-sm"><PhoneCall size={16} className="text-primary" /> {user.phone || '--'}</span>
              <span className="flex items-center gap-2 text-sm"><MapPin size={16} className="text-primary" /> {user.governorate || '--'}, {user.city || '--'}</span>
            </div>
          </div>

          <div className="hidden xl:block">
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/5 text-center px-10">
              <span className="block text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-2">{isAr ? 'حالة الحساب' : 'Account Status'}</span>
              <span className="text-2xl font-black text-green-400 font-display">{isAr ? 'نشط' : 'Active'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className={`grid grid-cols-1 lg:grid-cols-3 gap-8 ${isAr ? 'lg:flex-row-reverse' : ''}`}>

        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">

          {/* Vital Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {vitals.map((vital, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl flex items-center justify-between group hover:border-primary/20 transition-all cursor-default">
                <div>
                  <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{vital.label}</span>
                  <span className="text-2xl font-black text-slate-900 font-display">{vital.value}</span>
                </div>
                <div className={`${vital.color} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                  {vital.icon}
                </div>
              </div>
            ))}
          </div>

          {/* Sensor Card */}
          <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden p-8 md:p-12 space-y-8">
            <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${isAr ? 'sm:flex-row-reverse' : ''}`}>
              <div className={`flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl">
                  <Activity className={connectionStatus === 'connected' ? 'animate-pulse text-red-500' : ''} />
                </div>
                <div>
                  <div className={`flex flex-wrap items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <h3 className="text-2xl font-black text-slate-900 font-display">
                      {isAr ? 'جهاز قياس العلامات الحيوية' : 'Vital Signs Monitor'}
                    </h3>
                    <StatusChip status={connectionStatus} isAr={isAr} />
                  </div>
                  <p className="text-sm font-bold text-slate-400 mt-1">
                    {isAr ? 'قراءة النبض ونسبة الأكسجين (MAX30100)' : 'Pulse & Oxygen Monitor (MAX30100)'}
                  </p>
                  {connectionErrorMsg && (
                    <p className="text-xs text-red-500 font-bold mt-1.5 animate-pulse max-w-md">{connectionErrorMsg}</p>
                  )}
                </div>
              </div>

              {/* Connection controls */}
              <div className={`flex flex-wrap items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                <input
                  type="text"
                  value={espIp}
                  onChange={(e) => handleIpChange(e.target.value)}
                  placeholder={isAr ? 'عنوان IP الجهاز' : 'Device IP'}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 w-36 focus:outline-none focus:border-primary text-center"
                  disabled={isConnected && connectionStatus !== 'error'}
                />
                <button
                  onClick={discoverEsp32}
                  disabled={isConnected || isDiscovering}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all border border-slate-200 text-slate-600 hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {isDiscovering ? <Loader2 size={14} className="animate-spin" /> : <Activity />}
                  {isAr ? 'بحث' : 'Scan'}
                </button>
                <button
                  onClick={handleConnectToggle}
                  disabled={!espIp}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${isConnected ? 'bg-red-50 text-red-600 border border-red-100 hover:bg-red-100' : 'bg-primary text-white hover:bg-primary/95 shadow-md shadow-primary/20 disabled:opacity-40 disabled:cursor-not-allowed'}`}
                >
                  {isConnected ? <><WifiOff size={16} /> {isAr ? 'قطع الاتصال' : 'Disconnect'}</> : <><Wifi size={16} /> {isAr ? 'اتصال بالجهاز' : 'Connect'}</>}
                </button>
              </div>
            </div>

            {/* Live data */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute top-4 right-4 bg-red-100/50 p-2 rounded-xl text-red-500">
                  <Heart size={20} className={connectionStatus === 'connected' && sensorData.hr > 0 ? 'animate-bounce' : ''} />
                </div>
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{isAr ? 'معدل ضربات القلب' : 'Heart Rate'}</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-black text-slate-900 font-display">
                    <SensorValue value={sensorData.hr} status={connectionStatus} />
                  </span>
                  {connectionStatus !== 'connecting' && <span className="text-sm font-bold text-slate-400">BPM</span>}
                </div>
                {connectionStatus === 'connected' && sensorData.hr === 0 && (
                  <span className="text-[10px] font-bold text-red-500 mt-2 animate-pulse">
                    {isAr ? 'ضع إصبعك على الحساس...' : 'Place your finger on the sensor...'}
                  </span>
                )}
              </div>

              <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute top-4 right-4 bg-blue-100/50 p-2 rounded-xl text-blue-500">
                  <Droplets size={20} />
                </div>
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{isAr ? 'نسبة الأكسجين في الدم' : 'Blood Oxygen (SpO2)'}</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-black text-slate-900 font-display">
                    <SensorValue value={sensorData.spo2} status={connectionStatus} />
                  </span>
                  {connectionStatus !== 'connecting' && <span className="text-sm font-bold text-slate-400">%</span>}
                </div>
                {connectionStatus === 'connected' && sensorData.spo2 === 0 && (
                  <span className="text-[10px] font-bold text-red-500 mt-2 animate-pulse">
                    {isAr ? 'ضع إصبعك على الحساس...' : 'Place your finger on the sensor...'}
                  </span>
                )}
              </div>
            </div>

            {/* Save & History */}
            <div className="space-y-6">
              <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 ${isAr ? 'sm:flex-row-reverse' : ''}`}>
                <button
                  onClick={saveReading}
                  disabled={!isConnected || sensorData.hr === 0 || isSaving}
                  className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-teal-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl transition-all ${(!isConnected || sensorData.hr === 0 || isSaving) ? 'opacity-50 cursor-not-allowed bg-slate-300 shadow-none' : 'hover:bg-teal-700 hover:shadow-teal-600/20'}`}
                >
                  {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                  {isAr ? 'حفظ القراءة الحالية في السجل' : 'Save Current Reading'}
                </button>
                {saveStatus === 'success' && <span className="text-xs font-bold text-green-500">{isAr ? 'تم حفظ القراءة بنجاح!' : 'Reading saved successfully!'}</span>}
                {saveStatus === 'error' && <span className="text-xs font-bold text-red-500">{isAr ? 'فشل حفظ القراءة!' : 'Failed to save reading!'}</span>}
              </div>

              <div className="space-y-4">
                <h4 className={`text-sm font-black text-slate-500 uppercase tracking-widest flex items-center gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                  <Clock size={16} />
                  {isAr ? 'سجل القراءات الأخيرة' : 'Recent Readings History'}
                </h4>
                {historyLoading ? (
                  <div className="flex justify-center p-6"><Loader2 size={24} className="animate-spin text-slate-400" /></div>
                ) : history.length === 0 ? (
                  <div className="text-center p-6 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <p className="text-slate-400 text-sm font-bold">{isAr ? 'لا توجد قراءات مسجلة بعد' : 'No recorded readings yet'}</p>
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
                    <div className="max-h-[250px] overflow-y-auto divide-y divide-slate-100">
                      {history.map((record, index) => (
                        <div key={record._id || index} className={`flex items-center justify-between p-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                          <div className={`flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                            <span className="text-sm font-bold text-slate-500">#{history.length - index}</span>
                            <span className="text-xs font-bold text-slate-400">
                              {new Date(record.timestamp).toLocaleString(isAr ? 'ar-EG' : 'en-US', { dateStyle: 'short', timeStyle: 'short' })}
                            </span>
                          </div>
                          <div className={`flex items-center gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
                            <div className="flex items-center gap-1.5">
                              <Heart size={14} className="text-red-500" />
                              <span className="text-sm font-black text-slate-800">{record.hr.toFixed(1)}</span>
                              <span className="text-[10px] font-bold text-slate-400">BPM</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Droplets size={14} className="text-blue-500" />
                              <span className="text-sm font-black text-slate-800">{record.spo2.toFixed(1)}</span>
                              <span className="text-[10px] font-bold text-slate-400">%</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Medical Notes */}
          <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden p-8 md:p-12 space-y-10">
            <div>
              <div className={`flex items-center gap-4 mb-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="p-3 bg-red-100 text-red-600 rounded-2xl"><ShieldAlert size={24} /></div>
                <h3 className="text-2xl font-black text-slate-900 font-display">{isAr ? 'التشخيص الطبي الحالي' : 'Current Diagnosis'}</h3>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border-l-4 border-red-500">
                <p className="text-lg font-bold text-slate-700">{user.condition || (isAr ? 'لم يتم تحديد حالة' : 'No condition specified')}</p>
                {user.conditionDetails && <p className="mt-4 text-slate-500 leading-relaxed italic">"{user.conditionDetails}"</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h4 className={`text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 ${isAr ? 'text-right' : ''}`}>{isAr ? 'الحساسية' : 'Allergies'}</h4>
                <div className="flex flex-wrap gap-2">
                  {user.allergies ? user.allergies.split(',').map((item, i) => (
                    <span key={i} className="px-5 py-2.5 bg-red-50 text-red-600 rounded-xl text-xs font-black border border-red-100 shadow-sm">{item.trim()}</span>
                  )) : (
                    <span className="text-slate-300 font-bold italic">{isAr ? 'لا يوجد حساسية مسجلة' : 'No recorded allergies'}</span>
                  )}
                </div>
              </div>
              <div>
                <h4 className={`text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 ${isAr ? 'text-right' : ''}`}>{isAr ? 'الأدوية الحالية' : 'Current Medications'}</h4>
                <div className="space-y-3">
                  {user.medications ? user.medications.split(',').map((item, i) => (
                    <div key={i} className={`flex items-center gap-3 p-4 bg-primary/5 rounded-2xl border border-primary/10 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
                      <Pill size={18} className="text-primary" />
                      <span className="text-sm font-black text-slate-700">{item.trim()}</span>
                    </div>
                  )) : (
                    <span className="text-slate-300 font-bold italic">{isAr ? 'لا يوجد أدوية مسجلة' : 'No recorded medications'}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          <div className="bg-red-600 rounded-[3rem] p-10 text-white shadow-[0_20px_50px_rgba(220,38,38,0.3)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-xl group-hover:scale-150 transition-transform" />
            <div className="relative z-10 flex flex-col items-center text-center space-y-4">
              <div className="p-5 bg-white text-red-600 rounded-[1.5rem] shadow-2xl rotate-3"><PhoneCall size={32} /></div>
              <div>
                <h4 className="text-xl font-black font-display mb-1">{isAr ? 'جهة الاتصال للطوارئ' : 'Emergency Contact'}</h4>
                <p className="text-white/70 text-sm font-bold">{isAr ? 'في حال حدوث أي عارض طبي' : 'In case of medical emergency'}</p>
              </div>
              <div className="w-full py-4 bg-white/10 rounded-2xl border border-white/20 text-2xl font-black tracking-widest mt-2">{user.emergencyContact || '--'}</div>
            </div>
          </div>

          <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-2xl space-y-8">
            <h4 className={`text-xl font-black text-slate-900 font-display ${isAr ? 'text-right' : ''}`}>{isAr ? 'المستندات الصحية' : 'Health Documents'}</h4>
            <div className={`flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 group cursor-pointer hover:bg-white hover:border-primary/20 transition-all ${isAr ? 'flex-row-reverse text-right' : ''}`}>
              <div className="p-4 bg-white rounded-xl text-primary shadow-sm group-hover:scale-110 transition-transform"><FileType size={24} /></div>
              <div className="flex-1">
                <span className="block text-sm font-black text-slate-800">{isAr ? 'الهوية الوطنية' : 'National ID'}</span>
                <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">{isAr ? 'تم التحقق' : 'Verified'}</span>
              </div>
              <CheckCircle2 size={24} className="text-green-500" />
            </div>
            <button className="w-full py-5 bg-slate-900 text-white font-black rounded-2xl shadow-xl hover:bg-primary transition-all flex items-center justify-center gap-4 text-xs uppercase tracking-widest font-display">
              {isAr ? 'إضافة مستند جديد' : 'Upload New Document'} <ArrowUpRight size={18} />
            </button>
          </div>

          <div className="bg-slate-50 p-10 rounded-[3rem] border border-dashed border-slate-200">
            <div className="flex items-center gap-4 mb-6 text-slate-400">
              <Info size={24} />
              <h5 className="font-black text-sm uppercase tracking-widest">{isAr ? 'ملاحظة طبية' : 'Doctor Note'}</h5>
            </div>
            <p className="text-slate-400 text-xs font-bold leading-relaxed">
              {isAr ? 'المعلومات الصحية تظهر فقط لك ولأطبائك المسجلين. يتم تشفير كافة البيانات الطبية طبقاً لأعلى معايير الحماية.' : 'Health data is only visible to you and your registered doctors. All medical data is encrypted following the highest protection standards.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Inline Activity SVG to avoid lucide naming conflict
const Activity: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);

export default ProfilePage;
