import React from 'react';
import { Link } from 'react-router-dom';
import { IoShieldOutline, IoArrowForward } from 'react-icons/io5';

const Unauthorized = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <div className="animate-fade-in-up">
        <div className="h-20 w-20 rounded-3xl bg-coral-50 border border-coral-100 flex items-center justify-center mx-auto mb-6 animate-bounce-gentle">
          <IoShieldOutline className="w-10 h-10 text-coral-400" />
        </div>
        <p className="eyebrow text-coral-600 mb-4">Access restricted</p>
        <h1 className="display-font text-4xl font-bold text-ink mb-3">
          You don't have permission<span className="text-coral-500">.</span>
        </h1>
        <p className="text-lg text-slate-400 mb-10 max-w-sm leading-relaxed">
          This page is only accessible to users with specific roles. Please contact support if you think this is an error.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-coral-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-coral-600 transition-colors shadow-sm"
          >
            Back to Home <IoArrowForward className="w-4 h-4" />
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 border-2 border-ink/15 text-ink px-6 py-3 rounded-full font-semibold hover:bg-cream transition-colors"
          >
            Sign in with a different account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
