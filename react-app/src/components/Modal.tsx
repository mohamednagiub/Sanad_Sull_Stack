import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  size?: string;
  noPadding?: boolean;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, title, size = 'max-w-4xl' }) => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-md transition-opacity duration-500 animate-fade-in"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div 
        className={`bg-white w-full ${size} rounded-[3rem] overflow-hidden shadow-2xl relative z-10 animate-scale-up border border-white/20`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header (Optional) */}
        {title && (
          <div className={`p-8 border-b border-slate-50 flex items-center justify-between ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
            <h3 className="text-2xl font-black text-slate-900 font-display">{title}</h3>
            <button 
              onClick={onClose}
              className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:bg-red-50 hover:text-red-500 transition-all"
            >
              <X size={20} />
            </button>
          </div>
        )}

        {/* Close Button (If no title) */}
        {!title && (
          <button 
            onClick={onClose}
            className={`absolute top-6 ${isAr ? 'left-6' : 'right-6'} z-50 p-3 bg-white/80 backdrop-blur-md text-slate-900 rounded-2xl hover:bg-primary hover:text-white transition-all shadow-xl border border-slate-100`}
          >
            <X size={24} />
          </button>
        )}

        {/* Content */}
        <div className="max-h-[85vh] overflow-y-auto custom-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
