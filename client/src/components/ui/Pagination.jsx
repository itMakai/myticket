import React from 'react';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages = [];
    const range = 2;
    for (let i = Math.max(1, currentPage - range); i <= Math.min(totalPages, currentPage + range); i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-1.5 py-6">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="h-9 w-9 flex items-center justify-center rounded-full border border-ink/15 bg-white text-slate-500 hover:bg-coral-50 hover:text-coral-600 hover:border-coral-200 disabled:opacity-40 disabled:pointer-events-none transition-all duration-200"
      >
        <IoChevronBack className="w-4 h-4" />
      </button>

      {getPages()[0] > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="h-9 px-3.5 flex items-center justify-center rounded-full border border-ink/15 bg-white text-sm text-slate-600 hover:bg-coral-50 hover:text-coral-600 hover:border-coral-200 transition-all duration-200"
          >1</button>
          {getPages()[0] > 2 && <span className="text-slate-400 px-1">…</span>}
        </>
      )}

      {getPages().map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`h-9 px-3.5 flex items-center justify-center rounded-full text-sm font-semibold transition-all duration-200 ${
            p === currentPage
              ? 'bg-coral-500 text-white shadow-glow-coral border border-coral-500'
              : 'border border-ink/15 bg-white text-slate-600 hover:bg-coral-50 hover:text-coral-600 hover:border-coral-200'
          }`}
        >
          {p}
        </button>
      ))}

      {getPages()[getPages().length - 1] < totalPages && (
        <>
          {getPages()[getPages().length - 1] < totalPages - 1 && <span className="text-slate-400 px-1">…</span>}
          <button
            onClick={() => onPageChange(totalPages)}
            className="h-9 px-3.5 flex items-center justify-center rounded-full border border-ink/15 bg-white text-sm text-slate-600 hover:bg-coral-50 hover:text-coral-600 hover:border-coral-200 transition-all duration-200"
          >{totalPages}</button>
        </>
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="h-9 w-9 flex items-center justify-center rounded-full border border-ink/15 bg-white text-slate-500 hover:bg-coral-50 hover:text-coral-600 hover:border-coral-200 disabled:opacity-40 disabled:pointer-events-none transition-all duration-200"
      >
        <IoChevronForward className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Pagination;
