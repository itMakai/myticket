import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useEventStore from '../store/eventStore';
import EventGrid from '../components/events/EventGrid';
import EventFilters from '../components/events/EventFilters';
import Pagination from '../components/ui/Pagination';
import { IoSparklesOutline } from 'react-icons/io5';

const BrowseEvents = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { events, totalPages, fetchEvents, isLoading } = useEventStore();

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    city: searchParams.get('city') || '',
    isFree: searchParams.get('isFree') || '',
  });

  const currentPage = parseInt(searchParams.get('page') || '1');

  useEffect(() => {
    fetchEvents({ ...filters, page: currentPage, limit: 12 });
  }, [filters, currentPage, fetchEvents]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setSearchParams(params);
  };

  const handlePageChange = (page) => {
    searchParams.set('page', page.toString());
    setSearchParams(searchParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Header */}
      <div className="bg-ink text-white px-4 sm:px-6 lg:px-8 py-14 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-coral-500/10 blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 h-48 w-48 rounded-full bg-mint-500/8 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto animate-fade-in-up">
          <div className="flex items-center gap-2 eyebrow text-coral-400 mb-4">
            <IoSparklesOutline /> Find your next thing
          </div>
          <h1 className="display-font text-4xl md:text-5xl font-bold mb-3">Browse events.</h1>
          <p className="text-slate-400 max-w-lg">A calendar full of good reasons to leave the house.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10 pb-16">
        {/* Filters */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <EventFilters filters={filters} onFilterChange={handleFilterChange} />
        </div>

        <EventGrid events={events} isLoading={isLoading} />

        {!isLoading && events.length > 0 && (
          <div className="mt-12">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseEvents;
