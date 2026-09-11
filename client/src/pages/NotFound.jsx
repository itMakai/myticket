import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { IoArrowForward, IoSearchOutline } from 'react-icons/io5';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-coral-100 rounded-full blur-3xl opacity-50 animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-mint-100 rounded-full blur-3xl opacity-40 animate-float-slow pointer-events-none" />

      <div className="relative animate-fade-in-up">
        <div className="relative mb-6 inline-block">
          <div className="display-font text-[140px] md:text-[180px] font-bold text-ink/8 select-none leading-none">404</div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-24 w-24 rounded-3xl bg-white shadow-card border border-ink/8 flex items-center justify-center animate-bounce-gentle">
              <IoSearchOutline className="w-12 h-12 text-slate-300" />
            </div>
          </div>
        </div>

        <p className="eyebrow text-coral-600 mb-4">Wrong turn</p>
        <h1 className="display-font text-4xl md:text-5xl font-bold text-ink mb-3">
          This page left the venue<span className="text-coral-500">.</span>
        </h1>
        <p className="text-lg text-slate-400 mb-10 max-w-md leading-relaxed">
          Oops! We couldn't find the page you're looking for. The event might have ended, or the link is broken.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button size="lg">
              Back to Home <IoArrowForward className="ml-1" />
            </Button>
          </Link>
          <Link to="/events">
            <Button size="lg" variant="outline">
              Browse Events
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
