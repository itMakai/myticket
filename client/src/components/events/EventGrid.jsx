import React from 'react';
import EventCard from './EventCard';
import { IoSearchOutline } from 'react-icons/io5';

const STAGGER_DELAYS = [0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550];

const SkeletonCard = () => (
  <div className="bg-white rounded-2xl shadow-card border border-ink/8 overflow-hidden h-[420px] flex flex-col">
    <div className="h-52 shimmer-bg" />
    <div className="p-5 flex flex-col flex-grow space-y-4">
      <div className="h-6 shimmer-bg rounded-lg w-3/4" />
      <div className="h-4 shimmer-bg rounded-lg w-full" />
      <div className="h-4 shimmer-bg rounded-lg w-5/6" />
      <div className="mt-auto pt-4 border-t border-ink/8 flex gap-3">
        <div className="h-6 w-6 shimmer-bg rounded-lg" />
        <div className="h-4 shimmer-bg rounded-lg flex-1" />
      </div>
      <div className="flex gap-3">
        <div className="h-6 w-6 shimmer-bg rounded-lg" />
        <div className="h-4 shimmer-bg rounded-lg w-2/3" />
      </div>
    </div>
  </div>
);

const EventGrid = ({ events, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!events || events.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border border-ink/8 animate-fade-in">
        <div className="h-16 w-16 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto mb-5">
          <IoSearchOutline className="h-8 w-8 text-slate-300" />
        </div>
        <h3 className="display-font text-xl font-bold text-ink mb-2">No events found</h3>
        <p className="text-slate-400">Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {events.map((event, i) => (
        <EventCard
          key={event.id}
          event={event}
          className="animate-fade-in-up"
          style={{ animationDelay: `${STAGGER_DELAYS[i % STAGGER_DELAYS.length]}ms` }}
        />
      ))}
    </div>
  );
};

export default EventGrid;
