import React from 'react';
import { CheckCircle } from 'lucide-react';
import { useCompleteProfile } from '../hooks/useCompleteProfile';
import CompleteProfileForm from '../components/forms/CompleteProfileForm';

const CompleteProfilePage: React.FC = () => {
  const {
    user,
    loading,
    authError,
    initialValues,
    previews,
    uploading,
    error,
    handleFileUpload,
    handleSubmit,
    specialties,
    provinces,
    isAr,
    t,
    availableCities,
    onGovChange
  } = useCompleteProfile();

  if (!user) return null;

  return (
    <div className={`min-h-screen pt-28 pb-20 px-4 bg-slate-50 relative overflow-hidden ${isAr ? 'text-right' : 'text-left'}`}>
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[120px]"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12 animate-fade-in">
          <div className={`inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 mb-6 text-primary font-black text-[10px] uppercase tracking-widest ${isAr ? 'flex-row-reverse' : ''}`}>
             <CheckCircle size={14} /> {t('auth.complete.welcome', { name: user.name })}
          </div>
          <h1 className="text-5xl font-black text-slate-900 mb-4 font-display tracking-tight">{t('auth.complete.title')}</h1>
          <p className="text-slate-500 text-lg font-bold">{t('auth.complete.subtitle')}</p>
        </div>

        <div className="bg-white rounded-[3.5rem] p-10 md:p-16 shadow-2xl shadow-slate-200 border border-slate-100 animate-fade-in-up">
          {(error || authError) && (
            <div className={`mb-10 p-5 bg-red-50 text-red-600 rounded-2xl font-bold border border-red-100 animate-shake flex items-center gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
               <div className="w-2 h-2 rounded-full bg-red-500"></div>
               {error || authError}
            </div>
          )}

          <CompleteProfileForm 
            initialValues={initialValues}
            onSubmit={handleSubmit}
            role={user.role}
            specialties={specialties}
            provinces={provinces}
            availableCities={availableCities}
            previews={previews}
            uploading={uploading}
            loading={loading}
            isAr={isAr}
            onFileUpload={handleFileUpload}
            onGovChange={onGovChange}
          />
        </div>
      </div>
    </div>
  );
};

export default CompleteProfilePage;
