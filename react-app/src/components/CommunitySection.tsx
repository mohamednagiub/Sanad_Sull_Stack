import React, { useState } from 'react';
import { 
  Users, 
  MessageSquare, 
  HelpCircle, 
  Heart, 
  Share2, 
  MessageCircle, 
  ChevronRight, 
  PlusCircle, 
  Quote,
  ThumbsUp,
  Search
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Post {
  id: number;
  author: string;
  role: string;
  content: string;
  likes: number;
  comments: number;
  time: string;
  avatar: string;
}

interface Question {
  id: number;
  q: string;
  answers: number;
  solved: boolean;
}

interface Story {
  id: number;
  quote: string;
  author: string;
  tag: string;
}

const CommunitySection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState('posts');
  const isAr = i18n.language === 'ar';

  const posts: Post[] = [
    {
      id: 1,
      author: isAr ? 'أحمد محمود' : 'Ahmed Mahmoud',
      role: isAr ? 'ولي أمر' : 'Parent',
      content: isAr ? 'كيف بدأت رحلة طفلك مع جلسات التخاطب؟ محتاج نصائح للبداية.' : 'How did your child start speech therapy sessions? Need advice for the beginning.',
      likes: 24,
      comments: 12,
      time: isAr ? 'منذ ساعة' : '1h ago',
      avatar: 'https://i.pravatar.cc/150?u=1'
    },
    {
      id: 2,
      author: isAr ? 'سارة علي' : 'Sara Ali',
      role: isAr ? 'أخصائية تربوية' : 'Education Specialist',
      content: isAr ? 'أهمية الروتين اليومي لأطفال التوحد وكيف يقلل من نوبات القلق.' : 'The importance of daily routine for autistic children and how it reduces anxiety attacks.',
      likes: 56,
      comments: 8,
      time: isAr ? 'منذ 3 ساعات' : '3h ago',
      avatar: 'https://i.pravatar.cc/150?u=2'
    }
  ];

  const questions: Question[] = [
    {
      id: 1,
      q: isAr ? 'ما هي أفضل التمارين لتقوية عضلات اليد؟' : 'What are the best exercises to strengthen hand muscles?',
      answers: 5,
      solved: true
    },
    {
      id: 2,
      q: isAr ? 'متى يجب البدء في برامج التدخل المبكر؟' : 'When should early intervention programs start?',
      answers: 14,
      solved: false
    }
  ];

  const stories: Story[] = [
    {
      id: 1,
      quote: isAr ? 'لم أتخيل أبداً أن طفلي سيتحدث، لكن بالصبر والتدريب المستمر تحقق المستحيل.' : "I never imagined my child would speak, but with patience and continuous training, the impossible happened.",
      author: isAr ? 'أم يحيى' : "Yahya's Mother",
      tag: isAr ? 'قصة نجاح' : 'Success Story'
    }
  ];

  const tabs = t('community.tabs', { returnObjects: true }) as Record<string, string> || {};

  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/5 blur-[100px] rounded-full translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className={`flex flex-col lg:flex-row gap-20 ${isAr ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Left Side: Text & Navigation */}
          <div className="lg:w-5/12">
            <div className={`flex items-center gap-3 mb-6 ${isAr ? 'flex-row-reverse' : ''}`}>
               <div className="w-12 h-1 bg-primary rounded-full"></div>
               <span className="text-primary font-black uppercase tracking-[0.3em] text-xs font-display">{t('community.tag')}</span>
            </div>
            <h2 className={`text-5xl lg:text-6xl font-black text-slate-900 mb-10 font-display leading-[1.1] ${isAr ? 'text-right' : 'text-left'}`}>{t('community.title')}</h2>
            <p className={`text-slate-500 text-xl font-bold mb-16 leading-relaxed ${isAr ? 'text-right' : 'text-left'}`}>{t('community.subtitle')}</p>
            
            <div className="space-y-4">
              {Object.keys(tabs).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`w-full p-6 rounded-[2rem] flex items-center gap-6 transition-all duration-500 border-2 ${
                    activeTab === key 
                    ? 'bg-white border-primary shadow-2xl shadow-primary/10' 
                    : 'bg-transparent border-transparent text-slate-400 hover:text-slate-600'
                  } ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${activeTab === key ? 'bg-primary text-white scale-110 rotate-3' : 'bg-white text-slate-400 shadow-sm'}`}>
                    {key === 'posts' && <MessageSquare size={24} />}
                    {key === 'qa' && <HelpCircle size={24} />}
                    {key === 'stories' && <Heart size={24} />}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-lg font-black ${activeTab === key ? 'text-slate-900' : 'text-slate-400'}`}>{tabs[key]}</h4>
                    <p className={`text-xs font-bold opacity-60 ${isAr ? 'text-right' : 'text-left'}`}>
                       {t(`community.desc_${key}`)}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <button className="mt-16 w-full bg-slate-900 text-white py-6 rounded-3xl font-black hover:bg-primary transition-all shadow-xl flex items-center justify-center gap-4 group font-display uppercase tracking-widest text-sm">
               <PlusCircle size={24} />
               {t('community.join')}
            </button>
          </div>

          {/* Right Side: Dynamic Content Area */}
          <div className="lg:w-7/12">
            <div className="bg-white/40 backdrop-blur-xl border border-white rounded-[4rem] p-10 lg:p-14 shadow-3xl min-h-[600px] relative">
               
               {/* Search Bar */}
               <div className="relative mb-12">
                  <Search className={`absolute ${isAr ? 'right-6' : 'left-6'} top-1/2 -translate-y-1/2 text-slate-400`} size={20} />
                  <input 
                    type="text" 
                    placeholder={t('community.search')} 
                    className={`w-full bg-white border border-slate-100 rounded-2xl py-5 ${isAr ? 'pr-14 pl-6 text-right' : 'pl-14 pr-6'} focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all font-bold text-slate-900 shadow-sm`}
                  />
               </div>

               {activeTab === 'posts' && (
                 <div className="space-y-8 animate-fade-in">
                    {posts.map(post => (
                      <div key={post.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-50 shadow-sm hover:shadow-xl transition-all duration-500">
                         <div className={`flex items-start gap-4 mb-6 ${isAr ? 'flex-row-reverse' : ''}`}>
                            <img src={post.avatar} className="w-14 h-14 rounded-2xl object-cover shadow-md" alt="" />
                            <div className={isAr ? 'text-right' : ''}>
                               <h5 className="font-black text-slate-900">{post.author}</h5>
                               <span className="text-[10px] font-black text-primary uppercase tracking-widest">{post.role}</span>
                            </div>
                            <span className={`text-[10px] text-slate-300 font-bold ${isAr ? 'mr-auto' : 'ml-auto'}`}>{post.time}</span>
                         </div>
                         <p className={`text-slate-600 text-lg font-medium leading-relaxed mb-8 ${isAr ? 'text-right' : 'text-left'}`}>{post.content}</p>
                         <div className={`flex items-center gap-8 pt-6 border-t border-slate-50 ${isAr ? 'flex-row-reverse' : ''}`}>
                            <button className="flex items-center gap-2 text-slate-400 hover:text-red-500 transition-colors">
                               <ThumbsUp size={18} />
                               <span className="text-sm font-black">{post.likes}</span>
                            </button>
                            <button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors">
                               <MessageCircle size={18} />
                               <span className="text-sm font-black">{post.comments}</span>
                            </button>
                            <button className={`text-slate-400 hover:text-slate-900 transition-colors ${isAr ? 'mr-auto' : 'ml-auto'}`}>
                               <Share2 size={18} />
                            </button>
                         </div>
                      </div>
                    ))}
                 </div>
               )}

               {activeTab === 'qa' && (
                 <div className="space-y-6 animate-fade-in">
                    {questions.map(q => (
                      <div key={q.id} className={`p-8 rounded-[2.5rem] bg-white border ${q.solved ? 'border-primary/20 bg-primary/[0.02]' : 'border-slate-50'} shadow-sm flex items-center justify-between gap-6 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
                         <div className="flex-grow">
                            <h5 className="text-xl font-black text-slate-900 mb-2 font-display">{q.q}</h5>
                            <div className={`flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                               <span className="text-xs font-bold text-slate-400">{q.answers} {t('community.answers')}</span>
                               {q.solved && (
                                 <span className="text-[10px] bg-primary/20 text-primary px-3 py-1 rounded-full font-black uppercase tracking-wider">
                                   {t('community.solved')}
                                 </span>
                               )}
                            </div>
                         </div>
                         <button className="w-12 h-12 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-inner">
                            <ChevronRight size={20} className={isAr ? 'rotate-180' : ''} />
                         </button>
                      </div>
                    ))}
                    <button className="w-full border-2 border-dashed border-slate-200 p-8 rounded-[2.5rem] text-slate-400 font-black hover:border-primary hover:text-primary hover:bg-primary/5 transition-all flex items-center justify-center gap-3 font-display uppercase tracking-widest text-xs">
                       <PlusCircle size={20} />
                       {t('community.ask_btn')}
                    </button>
                 </div>
               )}

               {activeTab === 'stories' && (
                 <div className="space-y-8 animate-fade-in">
                    {stories.map(story => (
                      <div key={story.id} className="relative">
                         <Quote className={`absolute -top-4 ${isAr ? '-right-4' : '-left-4'} text-primary/10 w-24 h-24 -z-0`} />
                         <div className="bg-white p-12 rounded-[3.5rem] shadow-xl relative z-10 border border-slate-50">
                            <span className="text-[10px] font-black bg-secondary/10 text-secondary px-4 py-1.5 rounded-full uppercase tracking-widest mb-8 inline-block">
                               {story.tag}
                            </span>
                            <p className={`text-2xl font-bold text-slate-800 leading-relaxed mb-10 italic ${isAr ? 'text-right' : 'text-left'}`}>
                               "{story.quote}"
                            </p>
                            <div className={`flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                               <div className="w-12 h-12 bg-slate-100 rounded-full shadow-inner"></div>
                               <h6 className="font-black text-slate-900">{story.author}</h6>
                            </div>
                         </div>
                      </div>
                    ))}
                    <button className="w-full bg-gradient-to-r from-primary to-secondary text-white py-6 rounded-3xl font-black shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 font-display uppercase tracking-widest text-sm">
                       {t('community.share_story')}
                    </button>
                 </div>
               )}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
