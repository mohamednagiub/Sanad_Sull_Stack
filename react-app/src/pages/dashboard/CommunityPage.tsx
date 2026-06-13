import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  MessageSquare, Heart, Share2, MoreHorizontal,
  Plus, Award, HelpCircle,
  CheckCircle2, Sparkles, Flame, MessageCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Modal from '../../components/Modal';
import CommunityPostForm from '../../components/forms/CommunityPostForm';
import { useCommunity } from '../../hooks/useCommunity';
import { API_BASE_URL } from '../../config';

const API_SERVER_URL = API_BASE_URL.replace('/api', '');

const CommunityPage: React.FC = () => {
  const { t } = useTranslation();
  const {
    user,
    posts,
    loading,
    isAr,
    activeTab,
    setActiveTab,
    isPostModalOpen,
    openPostModal,
    closePostModal,
    uploading,
    showSuccess,
    fileInputRef,
    handleImageUpload,
    handleCreatePost,
    handleLike,
  } = useCommunity();

  const tabs = [
    { id: 'discussions' as const, label: isAr ? 'مناقشات' : 'Discussions', icon: <MessageSquare size={18} /> },
    { id: 'qa' as const, label: isAr ? 'سؤال وجواب' : 'Q&A', icon: <HelpCircle size={18} /> },
    { id: 'stories' as const, label: isAr ? 'قصص نجاح' : 'Success Stories', icon: <Award size={18} /> },
  ];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 ${isAr ? 'flex-row-reverse' : ''}`}
      >
        <div className={isAr ? 'text-right' : 'text-left'}>
          <div className={`flex items-center gap-3 mb-2 ${isAr ? 'flex-row-reverse' : ''}`}>
            <div className="p-2 bg-primary/10 rounded-xl"><Sparkles className="text-primary" size={20} /></div>
            <h1 className="text-4xl font-black text-slate-900 font-display">{isAr ? 'مجتمع سند' : 'Sanad Community'}</h1>
          </div>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">
            {isAr ? 'تواصل، شارك، وتعلم من الآخرين' : 'Connect, share, and learn from others'}
          </p>
        </div>
        <button
          onClick={openPostModal}
          className="group flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-[2rem] font-black shadow-2xl hover:bg-primary transition-all duration-500 uppercase tracking-widest text-xs overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          <Plus size={20} className="relative z-10" />
          <span className="relative z-10">{isAr ? 'منشور جديد' : 'New Post'}</span>
        </button>
      </motion.div>

      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 ${isAr ? 'direction-rtl' : ''}`}>
        {/* Left Sidebar */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm sticky top-32">
            <h3 className="font-black text-slate-900 mb-6 uppercase tracking-widest text-[10px] flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              {isAr ? 'الأقسام' : 'Explore'}
            </h3>
            <div className="space-y-3">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-4 px-6 py-5 rounded-2xl font-black transition-all duration-500 relative group ${activeTab === tab.id ? 'bg-slate-900 text-white shadow-2xl shadow-slate-200 scale-[1.02]' : 'text-slate-400 hover:bg-slate-50'}`}
                >
                  <div className={`p-2 rounded-xl transition-colors ${activeTab === tab.id ? 'bg-white/10 text-primary' : 'bg-slate-50 text-slate-400 group-hover:bg-white group-hover:text-primary'}`}>
                    {tab.icon}
                  </div>
                  <span className="text-[11px] uppercase tracking-widest">{tab.label}</span>
                  {activeTab === tab.id && <motion.div layoutId="activeTab" className="absolute right-4 w-1.5 h-1.5 rounded-full bg-primary" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Feed */}
        <div className="lg:col-span-6 space-y-8">
          {/* Creator shortcut */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-[2.5rem] border border-slate-100 p-6 flex items-center gap-5 shadow-sm group cursor-pointer"
            onClick={openPostModal}
          >
            <div className="relative">
              <img src={user?.profileImage || `https://ui-avatars.com/api/?name=${user?.name}`} className="w-14 h-14 rounded-[1.25rem] object-cover shadow-lg" alt="Me" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
            </div>
            <div className={`flex-1 bg-slate-50 text-slate-400 font-bold py-5 px-8 rounded-[1.5rem] text-[11px] uppercase tracking-widest transition-all group-hover:bg-slate-100 ${isAr ? 'text-right' : 'text-left'}`}>
              {isAr ? 'بماذا تفكر يا ' : "What's on your mind, "}{user?.name?.split(' ')[0]}?
            </div>
          </motion.div>

          {/* Posts Feed */}
          <div className="space-y-8">
            {loading && (posts as any[]).length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
                  <Flame className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary animate-pulse" size={24} />
                </div>
                <p className="font-black text-slate-400 uppercase tracking-widest text-[10px]">{isAr ? 'جاري جلب أحدث المنشورات...' : 'Syncing with community...'}</p>
              </div>
            ) : !Array.isArray(posts) ? (
              <div className="bg-red-50 p-10 rounded-[3rem] border border-red-100 text-center">
                <p className="text-red-500 font-black text-xs uppercase tracking-widest">{isAr ? 'عذراً، حدث خطأ في الاتصال.' : 'Sync Error: Check your connection.'}</p>
              </div>
            ) : (posts as any[]).length === 0 ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-[3rem] p-20 text-center border-2 border-dashed border-slate-100">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-200">
                  <MessageSquare size={48} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-3">{isAr ? 'المكان هادئ هنا' : "It's quiet here"}</h3>
                <p className="text-slate-400 font-bold text-sm mb-10 max-w-xs mx-auto leading-relaxed">
                  {isAr ? 'كن الشخص الذي يكسر الصمت ويبدأ أول مناقشة!' : 'Be the one to break the silence and start the first discussion!'}
                </p>
                <button onClick={openPostModal} className="px-12 py-4 bg-slate-900 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-2xl hover:bg-primary transition-all">
                  {isAr ? 'ابدأ المناقشة الآن' : 'Start Discussion'}
                </button>
              </motion.div>
            ) : (
              <AnimatePresence mode="popLayout">
                {(posts as any[]).map((post, idx) => (
                  <motion.div
                    key={post._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 group"
                  >
                    <div className="p-8 md:p-10">
                      <div className={`flex items-center justify-between mb-8 ${isAr ? 'flex-row-reverse' : ''}`}>
                        <div className={`flex items-center gap-5 ${isAr ? 'flex-row-reverse' : ''}`}>
                          <div className="relative">
                            <img src={post.author?.profileImage || `https://ui-avatars.com/api/?name=${post.author?.name}`} className="w-14 h-14 rounded-[1.25rem] object-cover ring-4 ring-slate-50 shadow-md" alt={post.author?.name} />
                            <div className={`absolute -bottom-1 -right-1 p-1.5 rounded-lg border-2 border-white shadow-sm ${post.author?.role === 'doctor' ? 'bg-primary' : 'bg-secondary'}`}>
                              {post.author?.role === 'doctor' ? <Award size={12} className="text-white" /> : <Heart size={12} className="text-white" />}
                            </div>
                          </div>
                          <div className={isAr ? 'text-right' : 'text-left'}>
                            <h4 className="font-black text-slate-900 text-base">{post.author?.name}</h4>
                            <div className={`flex items-center gap-2 mt-0.5 ${isAr ? 'flex-row-reverse' : ''}`}>
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{new Date(post.createdAt).toLocaleDateString()}</span>
                              <div className="w-1 h-1 rounded-full bg-slate-200" />
                              <span className="text-[9px] font-black text-primary uppercase tracking-widest">{post.author?.role}</span>
                            </div>
                          </div>
                        </div>
                        <button className="p-3 text-slate-300 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all">
                          <MoreHorizontal size={20} />
                        </button>
                      </div>

                      <div className={`mb-10 ${isAr ? 'text-right' : 'text-left'}`}>
                        <div className={`flex items-center gap-2 mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                          <span className="px-3 py-1.5 bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-xl border border-slate-100">#{post.tag}</span>
                          <span className={`w-2 h-2 rounded-full ${post.category === 'stories' ? 'bg-orange-500' : post.category === 'qa' ? 'bg-secondary' : 'bg-primary'}`} />
                        </div>
                        <p className="text-slate-700 font-medium leading-relaxed text-xl mb-6">{post.content}</p>
                        {post.image && (
                          <div className="rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-lg mb-6">
                            <img
                              src={post.image.startsWith('http') ? post.image : `${API_SERVER_URL}${post.image}`}
                              className="w-full max-h-[500px] object-cover"
                              alt="Post"
                            />
                          </div>
                        )}
                      </div>

                      <div className={`flex items-center gap-8 pt-8 border-t border-slate-50 ${isAr ? 'flex-row-reverse' : ''}`}>
                        <button
                          onClick={() => handleLike(post._id)}
                          className={`flex items-center gap-2.5 transition-all group/btn ${post.likes?.includes(user?.id) ? 'text-red-500 scale-110' : 'text-slate-400 hover:text-red-500'}`}
                        >
                          <div className={`p-2 rounded-xl transition-colors ${post.likes?.includes(user?.id) ? 'bg-red-50' : 'group-hover/btn:bg-red-50'}`}>
                            <Heart size={20} className={post.likes?.includes(user?.id) ? 'fill-red-500' : 'group-hover/btn:fill-red-500'} />
                          </div>
                          <span className="text-xs font-black">{post.likes?.length || 0}</span>
                        </button>
                        <button className="flex items-center gap-2.5 text-slate-400 hover:text-primary transition-all group/btn">
                          <div className="p-2 rounded-xl group-hover/btn:bg-blue-50"><MessageCircle size={20} /></div>
                          <span className="text-xs font-black">{post.comments?.length || 0}</span>
                        </button>
                        <button className="flex items-center gap-2.5 text-slate-400 hover:text-secondary transition-all group/btn ml-auto">
                          <div className="p-2 rounded-xl group-hover/btn:bg-teal-50"><Share2 size={20} /></div>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
            <h3 className="font-black mb-8 uppercase tracking-widest text-[10px] text-primary flex items-center gap-2 relative z-10">
              <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
              {isAr ? 'النشاط الحالي' : 'Live Insights'}
            </h3>
            <div className="space-y-8 relative z-10">
              {[
                { user: isAr ? 'د. سارة' : 'Dr. Sarah', action: isAr ? 'نشرت قصة نجاح' : 'shared a success story', time: '2m' },
                { user: isAr ? 'محمد علي' : 'Mohamed Ali', action: isAr ? 'طرح سؤالاً طبياً' : 'asked a medical question', time: '15m' },
                { user: isAr ? 'د. أحمد' : 'Dr. Ahmed', action: isAr ? 'علق على مناقشة' : 'commented on a discussion', time: '1h' },
              ].map((activity, i) => (
                <div key={i} className={`flex items-start gap-4 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 shrink-0 flex items-center justify-center text-[10px] font-black">{activity.time}</div>
                  <p className="text-[11px] font-medium text-slate-400 leading-relaxed">
                    <span className="text-white font-black block mb-0.5">{activity.user}</span>
                    {activity.action}
                  </p>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all">
              {isAr ? 'عرض الكل' : 'View All Feed'}
            </button>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
            <h3 className="font-black text-slate-900 mb-6 uppercase tracking-widest text-[10px]">{isAr ? 'أعضاء متصلون' : 'Active Now'}</h3>
            <div className="flex flex-wrap gap-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="relative group cursor-pointer">
                  <img src={`https://ui-avatars.com/api/?name=User+${i}&background=random`} className="w-11 h-11 rounded-[1rem] object-cover ring-2 ring-slate-50 transition-transform group-hover:scale-110" alt="Member" />
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />
                </div>
              ))}
              <div className="w-11 h-11 rounded-[1rem] bg-slate-50 flex items-center justify-center text-slate-400 text-[10px] font-black border-2 border-white">+12</div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Post Modal */}
      <Modal isOpen={isPostModalOpen} onClose={closePostModal}>
        <div className="relative overflow-hidden">
          {showSuccess ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-20 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 shadow-inner">
                <CheckCircle2 size={48} className="animate-bounce" />
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-3 font-display uppercase tracking-tight">{isAr ? 'تم النشر بنجاح!' : 'Published Successfully!'}</h2>
              <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">{isAr ? 'منشورك متاح الآن للجميع' : 'Your post is now live for the community'}</p>
            </motion.div>
          ) : (
            <CommunityPostForm
              user={user}
              uploading={uploading}
              loading={loading}
              fileInputRef={fileInputRef}
              onClose={closePostModal}
              onSubmit={handleCreatePost}
              onImageUpload={handleImageUpload}
            />
          )}
        </div>
      </Modal>
    </div>
  );
};

export default CommunityPage;
