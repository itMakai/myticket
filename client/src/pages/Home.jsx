import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import useEventStore from '../store/eventStore';
import EventCard from '../components/events/EventCard';
import Button from '../components/ui/Button';
import {
  IoArrowForward, IoCalendarOutline, IoPeopleOutline,
  IoSparklesOutline, IoMusicalNotesOutline, IoFootballOutline,
  IoLaptopOutline, IoBrushOutline, IoTicketOutline, IoShieldCheckmarkOutline,
  IoFlashOutline,
} from 'react-icons/io5';
import useAuthStore from '../store/authStore';

const categories = [
  {
    name: 'Music', detail: 'Live sets & new sounds',
    bg: 'from-coral-500 to-coral-600', icon: IoMusicalNotesOutline,
    query: 'Music'
  },
  {
    name: 'Sports', detail: 'Big games, bigger energy',
    bg: 'from-mint-500 to-mint-700', icon: IoFootballOutline,
    query: 'Sports'
  },
  {
    name: 'Tech', detail: 'Ideas worth sharing',
    bg: 'from-[#4f6ef7] to-[#3a50b8]', icon: IoLaptopOutline,
    query: 'Tech'
  },
  {
    name: 'Arts', detail: 'Make room for wonder',
    bg: 'from-[#f59e0b] to-[#d97706]', icon: IoBrushOutline,
    query: 'Arts'
  },
];

const steps = [
  {
    num: '01', title: 'Discover', icon: IoSparklesOutline,
    desc: 'Find events that match your interests using our powerful search and filters.',
    color: 'text-coral-500', bg: 'bg-coral-50', border: 'border-coral-100'
  },
  {
    num: '02', title: 'Book easily', icon: IoTicketOutline,
    desc: 'Secure your tickets instantly with M-Pesa or card payments.',
    color: 'text-mint-700', bg: 'bg-mint-50', border: 'border-mint-100'
  },
  {
    num: '03', title: 'Enjoy', icon: IoFlashOutline,
    desc: 'Show your digital QR ticket at the door and enjoy the experience.',
    color: 'text-[#48558d]', bg: 'bg-[#e4e8f8]', border: 'border-[#ccd0f0]'
  },
];

const SkeletonCard = () => (
  <div className="bg-white rounded-2xl border border-ink/8 overflow-hidden h-[420px] flex flex-col">
    <div className="h-52 shimmer-bg" />
    <div className="p-5 space-y-3">
      <div className="h-6 shimmer-bg rounded-lg w-3/4" />
      <div className="h-4 shimmer-bg rounded-lg w-full" />
      <div className="h-4 shimmer-bg rounded-lg w-5/6" />
    </div>
  </div>
);

const Home = () => {
  const { events, fetchEvents, isLoading } = useEventStore();
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    fetchEvents({ isFeatured: true, limit: 4 });
  }, [fetchEvents]);

  return (
    <div className="space-y-24 pb-24">

      {/* ═══ HERO ═══ */}
      <section className="bg-ink text-white px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:pt-24 md:pb-28 relative overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-coral-500/10 blur-3xl animate-float pointer-events-none" />
        <div className="absolute right-[20%] bottom-[-5rem] h-80 w-80 rounded-full bg-mint-500/8 blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-coral-500/8 blur-3xl animate-float pointer-events-none" style={{ animationDelay: '3s' }} />

        {/* Decorative rings */}
        <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border-[40px] border-coral-500/15 pointer-events-none" />
        <div className="absolute right-32 bottom-[-6rem] h-56 w-56 rounded-full border-[28px] border-mint-500/12 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
          <div className="animate-fade-in-up">
            <div className="eyebrow text-coral-300 mb-6 flex items-center gap-2">
              <IoSparklesOutline className="w-4 h-4" />
              Your next good night starts here
            </div>
            <h1 className="display-font text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95] mb-6 max-w-3xl">
              Go where the{' '}
              <span className="relative">
                <span className="text-coral-400">good energy</span>
                <span className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gradient-to-r from-coral-400 to-transparent rounded-full" />
              </span>{' '}
              is.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-xl leading-relaxed">
              Find the concerts, pop-ups, conferences, and little moments that make a city feel alive.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/events">
                <Button size="lg" className="w-full sm:w-auto text-base px-8 btn-glow animate-pulse-glow">
                  Explore events <IoArrowForward className="ml-1" />
                </Button>
              </Link>
              <Link to={isAuthenticated ? '/dashboard/create' : '/register'} state={{ from: '/dashboard/create' }}>
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/25 bg-white/8 text-white hover:bg-white/15 hover:border-white/40 text-base px-8">
                  {isAuthenticated && user?.role?.toLowerCase() === 'organizer' ? 'Create an event' : 'Host your own'}
                </Button>
              </Link>
            </div>
          </div>

          {/* Floating card */}
          <div className="hidden lg:block animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="border border-white/15 bg-white/8 backdrop-blur-md rounded-3xl p-7 rotate-1 max-w-xs ml-auto animate-float shadow-premium">
              <div className="flex items-center justify-between mb-10">
                <span className="eyebrow text-slate-400 text-[10px]">Tonight's mood</span>
                <span className="h-2.5 w-2.5 rounded-full bg-mint-400 animate-pulse shadow-glow-mint" />
              </div>
              <p className="display-font text-3xl font-bold leading-tight mb-2">A little louder.</p>
              <p className="display-font text-3xl font-bold leading-tight text-coral-400">A lot more alive.</p>
              <div className="mt-10 flex -space-x-2.5">
                {['bg-coral-300', 'bg-mint-300', 'bg-yellow-200'].map((bg, i) => (
                  <div key={i} className={`h-9 w-9 rounded-full ${bg} border-2 border-ink`} />
                ))}
                <div className="h-9 w-9 rounded-full bg-white text-ink border-2 border-ink flex items-center justify-center text-xs font-bold">+2k</div>
              </div>
              <p className="text-xs text-slate-400 mt-3">people finding their next thing</p>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 max-w-7xl mx-auto mt-16 pt-6 border-t border-white/10 grid grid-cols-3 gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          {[
            { val: '250+', label: 'things to do' },
            { val: '12k', label: 'happy ticket holders' },
            { val: '4.9/5', label: 'community rating' },
          ].map((stat) => (
            <div key={stat.label}>
              <strong className="display-font text-2xl md:text-3xl text-white">{stat.val}</strong>
              <span className="block text-slate-400 mt-1 text-sm">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ FEATURED EVENTS ═══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="eyebrow text-coral-600 mb-3">Handpicked for you</p>
            <h2 className="display-font text-3xl md:text-4xl font-bold text-ink">The good stuff, first.</h2>
            <p className="text-slate-400 mt-2">A few crowd favourites to get you out of the house.</p>
          </div>
          <Link
            to="/events"
            className="hidden sm:flex items-center gap-2 text-sm font-bold text-ink hover:text-coral-600 transition-colors group"
          >
            See everything
            <IoArrowForward className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading
            ? [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
            : events.map((event, i) => (
                <EventCard
                  key={event.id}
                  event={event}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                />
              ))
          }
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link to="/events">
            <Button variant="outline" size="md">See all events <IoArrowForward className="ml-1" /></Button>
          </Link>
        </div>
      </section>

      {/* ═══ CATEGORIES ═══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="eyebrow text-mint-700 mb-3">Find your people</p>
            <h2 className="display-font text-3xl md:text-4xl font-bold text-ink">Pick a feeling.</h2>
          </div>
          <IoPeopleOutline className="hidden sm:block text-4xl text-mint-400" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <Link
              key={cat.name}
              to={`/events?category=${cat.query}`}
              className={`bg-gradient-to-br ${cat.bg} text-white rounded-2xl p-6 md:p-8 text-left hover:-translate-y-2 hover:shadow-card-hover transition-all duration-300 animate-fade-in-up relative overflow-hidden group`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Background glow */}
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
              <cat.icon className="text-2xl mb-8 text-white/80 relative z-10" />
              <h3 className="display-font text-2xl font-bold relative z-10">{cat.name}</h3>
              <p className="text-sm mt-1 text-white/75 relative z-10">{cat.detail}</p>
              <div className="mt-4 flex items-center gap-1 text-white/60 text-xs font-semibold relative z-10 group-hover:text-white transition-colors">
                Browse <IoArrowForward className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section className="bg-white/70 py-20 border-y border-ink/8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-coral-50/30 to-mint-50/30 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="eyebrow text-coral-600 mb-3">No friction, just fun</p>
            <h2 className="display-font text-3xl md:text-4xl font-bold text-ink">From curious to committed.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-px bg-gradient-to-r from-coral-200 to-mint-200 pointer-events-none" />

            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`text-center animate-fade-in-up`}
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <div className={`relative w-20 h-20 ${step.bg} border-2 ${step.border} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm`}>
                  <step.icon className={`text-3xl ${step.color}`} />
                  <span className={`absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-white border-2 ${step.border} flex items-center justify-center text-[10px] font-black ${step.color}`}>
                    {i + 1}
                  </span>
                </div>
                <h3 className="display-font text-xl font-bold text-ink mb-3">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-ink rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-72 h-72 bg-coral-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-10 bottom-0 w-48 h-48 bg-mint-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative text-white text-center md:text-left">
            <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
              <IoShieldCheckmarkOutline className="text-coral-400 w-5 h-5" />
              <span className="eyebrow text-coral-400">Secure & instant</span>
            </div>
            <h2 className="display-font text-3xl md:text-4xl font-bold mb-3">
              Ready for your next<br />
              <span className="text-coral-400">good night out?</span>
            </h2>
            <p className="text-slate-400 max-w-md">Join thousands of people already using MyTicket to discover and book events near them.</p>
          </div>
          <div className="relative flex-shrink-0">
            <Link to="/events">
              <Button size="xl" className="btn-glow whitespace-nowrap">
                Find events now <IoArrowForward className="ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
