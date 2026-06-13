import React, { useState } from 'react';
import { 
  BookOpen, 
  Lightbulb, 
  Video, 
  CheckCircle2, 
  Play, 
  Brain, 
  Users, 
  Activity, 
  ChevronLeft,
  Clock,
  ArrowUpRight,
  Sparkles,
  GraduationCap,
  Award,
  BookMarked,
  UserCheck,
  ChevronRight
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useTranslation } from 'react-i18next';

interface MedicalCase {
  id: number;
  key: string;
  icon: React.ReactNode;
  image: string;
  color: string;
}

interface DailyTip {
  title: string;
  content: string;
  tag: string;
  date: string;
}

interface VideoItem {
  title: string;
  category: string;
  views: string;
  duration: string;
}

interface CourseItem {
  title: string;
  desc: string;
  duration: string;
  modules: string;
  instructor: string;
}

const MedicalContentPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState('cases');
  const [selectedCase, setSelectedCase] = useState<MedicalCase | null>(null);
  const isAr = i18n.language === 'ar';

  const MEDICAL_CASES: MedicalCase[] = [
    {
      id: 1,
      key: 'alzheimer',
      icon: <Brain className="w-8 h-8" />,
      image: '/img/alzeheimer.jpg',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      id: 2,
      key: 'down',
      icon: <Users className="w-8 h-8" />,
      image: '/img/WhatsApp Image 2025-12-03 at 01.53.29_9c46d586.jpg',
      color: 'from-orange-400 to-red-500',
    },
    {
      id: 3,
      key: 'muscle',
      icon: <Activity className="w-8 h-8" />,
      image: '/img/WhatsApp Image 2025-12-03 at 02.12.12_14c975b6.jpg',
      color: 'from-emerald-400 to-teal-600',
    }
  ];

  const DAILY_TIPS = t('medical.tips_data', { returnObjects: true }) as DailyTip[];
  const VIDEOS = t('medical.videos_data', { returnObjects: true }) as VideoItem[];
  const COURSES = t('medical.courses_data', { returnObjects: true }) as CourseItem[];

  const tabs = [
    { id: 'cases', label: t('medical.tabs.encyclopedia'), icon: <BookOpen className="w-5 h-5" /> },
    { id: 'tips', label: t('medical.tabs.tips'), icon: <Lightbulb className="w-5 h-5" /> },
    { id: 'videos', label: t('medical.tabs.videos'), icon: <Video className="w-5 h-5" /> },
    { id: 'courses', label: t('medical.tabs.courses'), icon: <GraduationCap className="w-5 h-5" /> },
  ];

  return (
    <div className={`min-h-screen bg-[#fcfcfd] ${isAr ? 'text-right' : 'text-left'}`}>
      <PageHeader 
        title={t('medical.title')} 
        subtitle={t('medical.subtitle')}
      />

      <div className="container mx-auto px-4 -mt-32 relative z-20 pb-20">
        {/* Navigation Card */}
        <div className="bg-white/90 backdrop-blur-xl border border-white/40 p-2 rounded-[2.5rem] shadow-2xl flex max-w-3xl mx-auto items-center mb-20 overflow-hidden ring-1 ring-slate-200/50">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSelectedCase(null);
              }}
              className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-[2rem] transition-all duration-500 font-display ${
                activeTab === tab.id 
                ? 'bg-primary text-white shadow-xl shadow-primary/30' 
                : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {tab.icon}
              <span className="font-bold tracking-wide text-xs lg:text-sm">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="max-w-7xl mx-auto">
          {activeTab === 'cases' && (
            <div className="animate-fade-in">
              {!selectedCase ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  {MEDICAL_CASES.map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => setSelectedCase(item)}
                      className="group cursor-pointer bg-white rounded-[3rem] overflow-hidden border border-slate-100 shadow-xl hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.12)] transition-all duration-700 relative flex flex-col h-full"
                    >
                      <div className="h-72 relative overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={t(`medical.cases.${item.key}.title`)}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[2s] ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                        <div className={`absolute top-8 ${isAr ? 'right-8' : 'left-8'} bg-white/40 backdrop-blur-md border border-white/40 px-5 py-2 rounded-full text-[10px] font-black text-white tracking-[0.2em] uppercase shadow-lg`}>
                          {i18n.language === 'ar' ? 'معلومات دقيقة' : 'VERIFIED INFO'}
                        </div>
                        <div className={`absolute -bottom-8 ${isAr ? 'right-10' : 'left-10'} w-16 h-16 rounded-[1.5rem] bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-3xl transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 ring-4 ring-white`}>
                          {item.icon}
                        </div>
                      </div>
                      <div className="p-10 pt-16 flex-grow">
                        <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-3 block">{t(`medical.cases.${item.key}.category`)}</span>
                        <h3 className="text-3xl font-black text-slate-900 mb-6 font-display group-hover:text-primary transition-colors">{t(`medical.cases.${item.key}.title`)}</h3>
                        <p className="text-slate-500 leading-relaxed font-bold text-base mb-12 line-clamp-3">{t(`medical.cases.${item.key}.short`)}</p>
                        <div className={`flex items-center gap-3 pt-8 border-t border-slate-100 text-primary font-black text-xs uppercase tracking-widest group-hover:gap-5 transition-all ${isAr ? 'flex-row-reverse' : ''}`}>
                          {t('medical.explore')} 
                          <ChevronLeft className={`w-5 h-5 ${isAr ? '' : 'rotate-180'}`} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="animate-slide-in-right bg-white rounded-[3.5rem] shadow-3xl overflow-hidden border border-slate-100">
                  <div className={`h-6 w-full bg-gradient-to-r ${selectedCase.color}`}></div>
                  <div className="p-10 lg:p-24 relative">
                    <button onClick={() => setSelectedCase(null)} className={`flex items-center gap-2 text-slate-400 hover:text-primary transition-all mb-16 font-black text-xs uppercase tracking-widest group ${isAr ? 'flex-row-reverse' : ''}`}>
                      <ChevronLeft className={`w-5 h-5 group-hover:scale-125 transition-transform ${isAr ? 'rotate-180' : ''}`} /> {t('medical.back')}
                    </button>
                    <div className={`grid grid-cols-1 lg:grid-cols-2 gap-24 items-start ${isAr ? 'lg:flex-row-reverse' : ''}`}>
                       <div className={isAr ? 'order-1' : ''}>
                          <div className={`inline-flex items-center justify-center p-6 rounded-[2rem] bg-gradient-to-br ${selectedCase.color} text-white mb-10 shadow-3xl`}>
                            {selectedCase.icon}
                          </div>
                          <h2 className="text-6xl lg:text-8xl font-black text-slate-900 mb-6 font-display leading-[1]">{t(`medical.cases.${selectedCase.key}.title`)}</h2>
                          <p className="text-2xl text-primary font-bold mb-16 tracking-tight">{t(`medical.cases.${selectedCase.key}.subtitle`)}</p>
                          <div className="space-y-20">
                            <div className={`relative border-slate-100 ${isAr ? 'border-r-4 pr-12 text-right' : 'border-l-4 pl-12'}`}>
                               <h5 className={`text-2xl font-black mb-6 flex items-center gap-5 text-slate-900 ${isAr ? 'flex-row-reverse' : ''}`}>
                                  <span className={`w-4 h-4 rounded-full bg-gradient-to-br ${selectedCase.color} block`}></span> {t('medical.causes')}
                               </h5>
                               <p className="text-slate-500 text-2xl font-medium leading-relaxed">{t(`medical.cases.${selectedCase.key}.reasons`)}</p>
                            </div>
                            <div className={`relative border-slate-100 ${isAr ? 'border-r-4 pr-12 text-right' : 'border-l-4 pl-12'}`}>
                               <h5 className={`text-2xl font-black mb-6 flex items-center gap-5 text-orange-500 ${isAr ? 'flex-row-reverse' : ''}`}>
                                  <span className="w-4 h-4 rounded-full bg-orange-500 block"></span> {t('medical.symptoms')}
                               </h5>
                               <p className="text-slate-500 text-2xl font-medium leading-relaxed">{t(`medical.cases.${selectedCase.key}.symptoms`)}</p>
                            </div>
                          </div>
                       </div>
                       <div className="bg-slate-900 rounded-[4rem] p-12 lg:p-20 text-white shadow-3xl relative overflow-hidden order-2">
                          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
                          <h5 className={`text-4xl font-black mb-16 text-primary font-display flex items-center gap-6 relative z-10 ${isAr ? 'flex-row-reverse' : ''}`}>
                             <CheckCircle2 className="w-12 h-12" /> {t('medical.handling')}
                          </h5>
                          <div className="space-y-10 relative z-10">
                             {t(`medical.cases.${selectedCase.key}.handling`).split('،').map((step, i) => (
                               <div key={i} className={`flex gap-8 items-start group ${isAr ? 'flex-row-reverse text-right' : ''}`}>
                                  <div className="w-14 h-14 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-lg font-black text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-500">0{i+1}</div>
                                  <p className="text-slate-300 text-xl font-bold pt-3 group-hover:text-white transition-colors">{step.trim()}</p>
                               </div>
                             ))}
                          </div>
                          <div className={`mt-24 pt-12 border-t border-white/10 flex items-center justify-between relative z-10 ${isAr ? 'flex-row-reverse' : ''}`}>
                             <div className={isAr ? 'text-right' : ''}>
                                <p className="text-slate-500 text-xs font-black uppercase tracking-[0.4em] mb-3">{isAr ? 'دعم متوفر 24/7' : 'Support Available 24/7'}</p>
                                <p className="text-2xl font-black text-white">{t('medical.consult')}</p>
                             </div>
                             <button className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center hover:scale-110 shadow-3xl shadow-primary/40 transition-all transform hover:-rotate-12">
                                <ArrowUpRight className="w-10 h-10" />
                             </button>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'tips' && (
            <div className={`grid grid-cols-1 md:grid-cols-3 gap-10 animate-fade-in-up ${isAr ? 'flex-row-reverse' : ''}`}>
              {Array.isArray(DAILY_TIPS) && DAILY_TIPS.map((tip, idx) => {
                const tipImages = ['/img/WhatsApp Image 2025-12-03 at 02.04.46_f687a481.jpg', '/img/301177503_408798404688313_3190774056188811642_n.jpg', '/img/WhatsApp Image 2025-12-09 at 19.06.27_78fe1cf4.jpg'];
                return (
                  <div key={idx} className="group relative h-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10 rounded-[3rem]"></div>
                    <div className="h-full bg-white rounded-[3rem] border border-slate-50 shadow-xl hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] transition-all duration-700 flex flex-col relative overflow-hidden bg-gradient-to-b from-white to-slate-50/30">
                      <div className="h-64 relative overflow-hidden">
                        <img src={tipImages[idx % tipImages.length]} alt={tip.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[1.5s]" />
                        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80"></div>
                        <div className={`absolute top-6 ${isAr ? 'right-6' : 'left-6'} bg-white/20 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-[9px] font-black text-white tracking-widest uppercase`}>{tip.tag}</div>
                        <div className={`absolute -bottom-6 ${isAr ? 'right-10' : 'left-10'} w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-2xl transform transition-all group-hover:rotate-12 group-hover:scale-110 ring-4 ring-white`}><Lightbulb className="w-8 h-8" /></div>
                      </div>
                      <div className={`p-10 pt-14 flex-grow flex flex-col ${isAr ? 'text-right' : 'text-left'}`}>
                        <h3 className="text-2xl font-black text-slate-900 mb-6 font-display group-hover:text-primary transition-colors min-h-[3.5rem] leading-[1.3]">{tip.title}</h3>
                        <p className="text-slate-500 text-base font-bold mb-12 flex-grow">{tip.content}</p>
                        <div className={`flex items-center justify-between pt-8 border-t border-slate-100 ${isAr ? 'flex-row-reverse' : ''}`}>
                          <div className={`flex items-center gap-3 text-slate-400 ${isAr ? 'flex-row-reverse' : ''}`}>
                            <div className="p-2 bg-slate-50 rounded-xl"><Clock className="w-4 h-4" /></div>
                            <span className="text-[11px] font-black uppercase tracking-widest">{tip.date}</span>
                          </div>
                          <button className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest group/btn">
                             <span className="group-hover/btn:underline decoration-2 underline-offset-4">{t('medical.share_tip')}</span>
                             <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'videos' && (
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 animate-fade-in-up ${isAr ? 'flex-row-reverse' : ''}`}>
              {Array.isArray(VIDEOS) && VIDEOS.map((video, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="relative rounded-[3rem] overflow-hidden mb-8 shadow-2xl transition-all duration-1000 aspect-[16/10] border-4 border-white">
                    <img src="https://images.unsplash.com/photo-1576091160550-2173bdb999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt={video.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-60"></div>
                    <div className="absolute inset-0 flex items-center justify-center translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center text-white border border-white/20">
                        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center animate-pulse"><Play className="w-8 h-8 fill-current" /></div>
                      </div>
                    </div>
                    <div className={`absolute bottom-8 bg-black/40 backdrop-blur-md text-white text-[10px] px-4 py-2 rounded-full font-black border border-white/20 ${isAr ? 'left-8' : 'right-8'}`}>{video.duration}</div>
                  </div>
                  <div className={`px-4 ${isAr ? 'text-right' : 'text-left'}`}>
                    <div className={`flex items-center gap-4 mb-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                      <span className="text-[11px] font-black text-primary uppercase tracking-[0.3em] font-display">{video.category}</span>
                      <div className="h-1 w-1 bg-slate-200 rounded-full"></div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{video.views} {t('medical.views')}</span>
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors font-display line-clamp-1">{video.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="animate-fade-in-up space-y-16">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  {Array.isArray(COURSES) && COURSES.map((course, idx) => (
                    <div key={idx} className="group bg-white rounded-[3.5rem] border border-slate-100 shadow-xl p-1 lg:p-2 hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] transition-all duration-700 relative overflow-hidden flex flex-col md:flex-row h-full">
                       <div className="md:w-5/12 h-80 md:h-auto relative overflow-hidden rounded-[3rem]">
                          <img 
                            src={idx === 0 ? '/img/alzeheimer.jpg' : '/img/WhatsApp Image 2025-12-03 at 01.53.29_9c46d586.jpg'} 
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-all duration-[2s]" 
                            alt={course.title}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                          <div className="absolute bottom-8 left-8 right-8">
                             <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-xl text-white">
                                   <Clock size={16} />
                                </div>
                                <span className="text-sm font-black text-white">{course.duration}</span>
                             </div>
                          </div>
                       </div>
                       <div className={`md:w-7/12 p-10 lg:p-14 flex flex-col justify-between ${isAr ? 'text-right' : 'text-left'}`}>
                          <div>
                             <div className={`flex items-center gap-3 mb-6 ${isAr ? 'flex-row-reverse' : ''}`}>
                                <BookMarked className="text-primary" size={20} />
                                <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">{course.modules}</span>
                             </div>
                             <h3 className="text-3xl font-black text-slate-900 mb-6 font-display group-hover:text-primary transition-colors leading-[1.2]">{course.title}</h3>
                             <p className="text-slate-500 font-bold mb-10 leading-relaxed">{course.desc}</p>
                             <div className={`flex items-center gap-4 mb-12 ${isAr ? 'flex-row-reverse' : ''}`}>
                                <div className="w-12 h-12 rounded-full border-2 border-slate-100 p-1">
                                   <img src="/img/team-1.jpg" className="w-full h-full object-cover rounded-full" alt={course.instructor} />
                                </div>
                                <div>
                                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'المحاضر' : 'Instructor'}</p>
                                   <p className="text-sm font-black text-slate-900">{course.instructor}</p>
                                </div>
                             </div>
                          </div>
                          <button className="w-full bg-slate-900 hover:bg-primary text-white py-5 rounded-2xl font-black transition-all shadow-xl flex items-center justify-center gap-3 group/btn">
                             {isAr ? 'ابدأ الدورة الآن' : 'Start Course Now'}
                             <ChevronRight className={`w-5 h-5 ${isAr ? 'rotate-180' : ''} group-hover/btn:translate-x-2 transition-transform`} />
                          </button>
                       </div>
                    </div>
                  ))}
               </div>

               {/* Certificates Section */}
               <div className="bg-gradient-to-br from-primary to-indigo-700 rounded-[4rem] p-12 lg:p-24 text-white relative overflow-hidden shadow-3xl">
                  <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
                  <div className={`flex flex-col lg:flex-row items-center gap-16 relative z-10 ${isAr ? 'lg:flex-row-reverse text-right' : 'text-left'}`}>
                     <div className="lg:w-7/12 flex flex-col items-center lg:items-start">
                        <div className="w-20 h-20 bg-white/20 backdrop-blur-xl border border-white/20 rounded-3xl flex items-center justify-center mb-10 shadow-2xl">
                           <Award className="w-10 h-10 text-white" />
                        </div>
                        <h2 className="text-5xl lg:text-7xl font-black mb-8 font-display leading-[1.1]">{t('medical.certificates.title')}</h2>
                        <p className="text-xl lg:text-2xl text-blue-100 font-bold mb-12 max-w-2xl leading-relaxed opacity-90">{t('medical.certificates.desc')}</p>
                        <button className="bg-white text-primary px-16 py-6 rounded-3xl font-black hover:bg-slate-900 hover:text-white transition-all shadow-2xl shadow-black/20 text-lg flex items-center gap-4">
                           <UserCheck size={24} />
                           {t('medical.certificates.get_now')}
                        </button>
                     </div>
                     <div className="lg:w-5/12 flex justify-center">
                        <div className="relative group">
                           <div className="absolute inset-0 bg-white/20 blur-3xl opacity-50 group-hover:opacity-100 transition-opacity rounded-full scale-125"></div>
                           <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-[3rem] shadow-3xl rotate-3 group-hover:rotate-0 transition-all duration-700">
                              <img src="/img/ChatGPT Image Nov 30, 2025, 08_46_40 PM.png" className="w-80 h-auto rounded-[2rem] shadow-2xl" alt="Certificate Sample" />
                              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-secondary rounded-3xl flex items-center justify-center shadow-3xl transform -rotate-12 group-hover:rotate-0 transition-transform">
                                 <Sparkles className="text-white" size={40} />
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-[#0f172a] py-40 relative overflow-hidden text-center">
        <div className="container mx-auto px-4 relative z-10">
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-12 rounded-full"></div>
          <h2 className="text-white text-6xl md:text-8xl font-black mb-10 font-display tracking-tight leading-tight">{t('medical.cta_title')}</h2>
          <p className="text-slate-400 mb-20 max-w-3xl mx-auto text-xl font-bold leading-relaxed">{t('medical.cta_desc')}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-8">
            <button className="bg-primary hover:bg-white hover:text-primary text-white px-16 py-6 rounded-3xl font-black transition-all shadow-xl transform hover:-translate-y-2 font-display text-lg tracking-widest uppercase">
              {t('medical.book_now')}
            </button>
            <button className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-16 py-6 rounded-3xl font-black transition-all backdrop-blur-md font-display text-lg ring-1 ring-white/10">
              {t('medical.download_guide')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicalContentPage;
