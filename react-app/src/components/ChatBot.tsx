import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { 
  MessageCircle, X, Send, Bot, User as UserIcon, 
  Loader2, RefreshCw, Maximize2, 
  Minimize2, ShieldCheck, HeartPulse, ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { API_BASE_URL } from '../config';

const CHAT_API_URL = `${API_BASE_URL}/chat`;

interface Message {
  role: 'user' | 'assistant';
  content: string;
  action?: string;
  isError?: boolean;
}

const ChatBot: React.FC = () => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const isAr = i18n.language === 'ar';

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: isAr
        ? 'مرحباً بك في سند! 👋 أنا **سند AI**، كيف يمكنني مساعدتك أنت أو عائلتك اليوم؟'
        : "Welcome to Sanad! 👋 I'm **Sanad AI**, how can I help you or your family today?",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Focus input on open
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => inputRef.current?.focus(), 500);
    }
  }, [isOpen, isMinimized]);

  const handleSendMessage = async (text: string | null = null) => {
    const content = text || input.trim();
    if (!content || isLoading) return;

    if (!text) setInput('');

    const newUserMessage: Message = { role: 'user', content };
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error communicating with AI');
      }

      if (data.action === 'BOOK_DOCTOR') {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: data.reply,
          action: 'BOOK_DOCTOR' 
        }]);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
      }

    } catch (error) {
      console.error('Chat Error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: isAr 
          ? '⚠️ عذراً، واجهت مشكلة في الاتصال. يرجى المحاولة لاحقاً.' 
          : '⚠️ Connection lost. Please try again later.',
        isError: true
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAction = (type: string) => {
    if (type === 'BOOK_DOCTOR') {
      navigate('/doctors');
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Floating Launcher */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full shadow-2xl flex items-center justify-center text-white cursor-pointer border-none"
        >
          <MessageCircle size={28} />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold">1</span>
        </motion.button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9, x: 20 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1, 
              x: 0,
              height: isMinimized ? '80px' : '620px',
              width: isMinimized ? '300px' : '400px'
            }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-white rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] border border-slate-100 flex flex-col overflow-hidden max-w-[calc(100vw-2rem)]"
            dir={isAr ? 'rtl' : 'ltr'}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 p-5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <Bot size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base leading-none">سند AI</h3>
                  <p className="text-blue-100/70 text-[10px] uppercase tracking-wider mt-1 font-bold">
                    {isAr ? 'متصل الآن' : 'ONLINE NOW'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => setIsMinimized(!isMinimized)} className="p-2 hover:bg-white/10 rounded-xl transition-colors text-white/80">
                  {isMinimized ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
                </button>
                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-xl transition-colors text-white/80">
                  <X size={20} />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages Body */}
                <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-slate-50/50 custom-scrollbar">
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                      <div className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center shadow-sm
                        ${msg.role === 'user' ? 'bg-white border border-slate-100 text-blue-600' : 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white'}`}
                      >
                        {msg.role === 'user' ? <UserIcon size={16} /> : <Bot size={16} />}
                      </div>

                      <div className="max-w-[85%] space-y-2">
                        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed
                          ${msg.role === 'user' 
                            ? 'bg-blue-600 text-white rounded-tr-none shadow-blue-100 shadow-lg' 
                            : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none shadow-sm'
                          } ${msg.isError ? 'border-red-100 bg-red-50 text-red-600' : ''}`}
                        >
                          <div className="prose prose-sm prose-slate max-w-none prose-p:my-0 prose-strong:text-inherit">
                            <ReactMarkdown>{msg.content}</ReactMarkdown>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        {msg.action === 'BOOK_DOCTOR' && (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleAction('BOOK_DOCTOR')}
                            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-50 border border-indigo-100 rounded-xl font-bold text-indigo-600 text-xs hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                          >
                            <HeartPulse size={14} />
                            {isAr ? 'انتقل لصفحة الأطباء للحجز' : 'Go to Doctors page'}
                            <ExternalLink size={12} />
                          </motion.button>
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {isLoading && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-sm">
                        <Bot size={16} />
                      </div>
                      <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                        <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
                      </div>
                    </div>
                  )}
                  <div ref={bottomRef} />
                </div>

                {/* Input Footer */}
                <div className="p-4 border-t border-slate-100 bg-white">
                  {messages.length <= 1 && (
                    <div className="flex gap-2 mb-3 overflow-x-auto pb-1 no-scrollbar">
                      {(isAr 
                        ? ['أعراض الزهايمر', 'كيف أحجز كشف؟', 'نصائح لمتلازمة داون'] 
                        : ['Alzheimer Symptoms', 'How to book?', 'Down Syndrome tips']
                      ).map(q => (
                        <button key={q} onClick={() => handleSendMessage(q)} className="whitespace-nowrap px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-full text-[10px] font-bold text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-colors">
                          {q}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="relative flex items-end gap-2">
                    <textarea
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                      placeholder={isAr ? 'اكتب رسالتك هنا...' : 'Type your message...'}
                      rows={1}
                      className="flex-1 bg-slate-100 border-none rounded-2xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all min-h-[46px] max-h-[120px] resize-none"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSendMessage()}
                      disabled={!input.trim() || isLoading}
                      className="w-11 h-11 bg-blue-600 text-white rounded-2xl flex items-center justify-center shrink-0 hover:bg-blue-700 transition-all disabled:opacity-40 shadow-lg shadow-blue-200"
                    >
                      {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} className={isAr ? 'rotate-180' : ''} />}
                    </motion.button>
                  </div>

                  <div className="flex items-center justify-between mt-3 px-1 text-[10px] font-bold text-slate-400">
                    <div className="flex items-center gap-1 uppercase tracking-tighter">
                      <ShieldCheck size={12} />
                      {isAr ? 'بياناتك مشفرة وبأمان' : 'SECURE & ENCRYPTED'}
                    </div>
                    <button onClick={() => setMessages([messages[0]])} className="hover:text-red-500 transition-colors flex items-center gap-1 uppercase">
                      <RefreshCw size={10} />
                      {isAr ? 'مسح الشات' : 'CLEAR'}
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </>
  );
};

export default ChatBot;
