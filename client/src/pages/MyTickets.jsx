import React, { useEffect, useState } from 'react';
import useBookingStore from '../store/bookingStore';
import BookingCard from '../components/booking/BookingCard';
import Spinner from '../components/ui/Spinner';
import { getErrorMessage } from '../utils/errors';
import { toast } from '../utils/toast';
import { IoTicketOutline, IoArrowForward } from 'react-icons/io5';
import { Link } from 'react-router-dom';

const TABS = ['UPCOMING', 'PAST', 'CANCELLED'];

const MyTickets = () => {
  const { bookings, fetchBookings, isLoading, error } = useBookingStore();
  const [activeTab, setActiveTab] = useState('UPCOMING');

  useEffect(() => {
    fetchBookings().catch((requestError) => {
      if (requestError.response?.status !== 401) {
        toast.error(getErrorMessage(requestError, 'We could not load your tickets.'));
      }
    });
  }, [fetchBookings]);

  const filteredBookings = bookings.filter(b => {
    const isPast = new Date(b.event.endDate) < new Date();
    if (activeTab === 'CANCELLED') return b.status === 'CANCELLED';
    if (activeTab === 'PAST') return isPast && b.status !== 'CANCELLED';
    return !isPast && b.status !== 'CANCELLED';
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10 animate-fade-in-up">
        <p className="eyebrow text-coral-600 mb-3">Your plans</p>
        <h1 className="display-font text-4xl md:text-5xl font-bold text-ink">My tickets.</h1>
        <p className="text-slate-400 mt-2">Everything you have coming up, all in one place.</p>
      </div>

      {/* Animated tab switcher */}
      <div className="relative flex gap-1 mb-8 bg-white/70 rounded-xl p-1 border border-ink/8 w-fit animate-fade-in" style={{ animationDelay: '0.1s' }}>
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative px-5 py-2 text-sm font-semibold rounded-lg transition-all duration-300 z-10 ${
              activeTab === tab ? 'text-white' : 'text-slate-500 hover:text-ink'
            }`}
          >
            {activeTab === tab && (
              <span className="absolute inset-0 bg-coral-500 rounded-lg shadow-sm animate-scale-in" />
            )}
            <span className="relative">{tab.charAt(0) + tab.slice(1).toLowerCase()}</span>
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-44 shimmer-bg rounded-2xl" />
          ))}
        </div>
      ) : error ? (
        <div role="alert" className="text-center py-16 bg-white rounded-3xl border border-coral-100 shadow-card animate-fade-in-up">
          <div className="h-16 w-16 rounded-2xl bg-coral-50 flex items-center justify-center mx-auto mb-5">
            <IoTicketOutline className="h-8 w-8 text-coral-300" />
          </div>
          <h3 className="display-font text-xl font-bold text-ink mb-2">Could not load your tickets</h3>
          <p className="text-slate-400 mb-6">Your session may have expired. Please sign in again.</p>
          <Link to="/login">
            <button className="bg-coral-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-coral-600 transition-colors">Sign in again</button>
          </Link>
        </div>
      ) : filteredBookings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBookings.map((booking, i) => (
            <div key={booking.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
              <BookingCard booking={booking} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-ink/8 animate-fade-in-up">
          <div className="h-16 w-16 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto mb-5">
            <IoTicketOutline className="h-8 w-8 text-slate-300" />
          </div>
          <h3 className="display-font text-xl font-bold text-ink mb-2">
            No {activeTab.toLowerCase()} tickets
          </h3>
          <p className="text-slate-400 mb-8">You don't have any tickets in this category.</p>
          {activeTab === 'UPCOMING' && (
            <Link to="/events" className="inline-flex items-center gap-2 bg-coral-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-coral-600 transition-colors shadow-sm">
              Find events <IoArrowForward className="w-4 h-4" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default MyTickets;
