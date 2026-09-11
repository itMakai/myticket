import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { IoClose } from 'react-icons/io5';

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-2xl',
  };

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-ink/70 backdrop-blur-sm animate-fade-in"
          onClick={onClose}
        />
        <span className="hidden sm:inline-block sm:h-screen sm:align-middle" aria-hidden="true">&#8203;</span>
        {/* Modal panel */}
        <div
          className={`inline-block transform overflow-hidden rounded-3xl bg-white text-left align-bottom shadow-premium transition-all sm:my-8 sm:w-full ${sizes[size]} sm:align-middle animate-scale-in`}
        >
          <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4">
            <h3 className="display-font text-xl font-bold leading-6 text-ink">{title}</h3>
            <button
              aria-label="Close dialog"
              onClick={onClose}
              className="rounded-full p-1.5 text-slate-400 hover:bg-cream hover:text-ink focus:outline-none transition-colors"
            >
              <IoClose className="h-5 w-5" />
            </button>
          </div>
          <div className="px-6 py-6">
            {children}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;
