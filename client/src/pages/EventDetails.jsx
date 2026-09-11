import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { IoLocationOutline, IoCalendarOutline, IoShareSocialOutline, IoArrowBack, IoPeopleOutline } from 'react-icons/io5';
import useEventStore from '../store/eventStore';
import useAuthStore from '../store/authStore';
import TicketSelector from '../components/events/TicketSelector';
import RSVPButton from '../components/events/RSVPButton';
import Spinner from '../components/ui/Spinner';
import { formatDate } from '../utils/formatters';
import { getMyRsvp, saveRsvp } from '../api/events';
import { getErrorMessage } from '../utils/errors';
import { toast } from '../utils/toast';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentEvent, fetchEvent, clearCurrentEvent, isLoading } = useEventStore();
  const { isAuthenticated } = useAuthStore();

  const [rsvpStatus, setRsvpStatus] = useState('NOT_GOING');
  const [rsvpLoading, setRsvpLoading] = useState(false);

  useEffect(() => {
    fetchEvent(id);
    if (isAuthenticated) {
      getMyRsvp(id).then((response) => {
        if (response.data?.status) setRsvpStatus(response.data.status);
      }).catch(() => {});
    }
    return () => clearCurrentEvent();
  }, [id, fetchEvent, clearCurrentEvent, isAuthenticated]);

  if (isLoading || !currentEvent) {
    return <Spinner fullPage label="Loading event..." />;
  }

  const handleBook = (selectedTickets) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/events/${id}` } } });
      return;
    }
    navigate('/checkout', { state: { event: currentEvent, selectedTickets } });
  };

  const handleRsvp = async (status) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/events/${id}` } } });
      return;
    }
    setRsvpLoading(true);
    saveRsvp(id, status).then(() => {
      setRsvpStatus(status);
      setRsvpLoading(false);
      toast.success('RSVP updated.');
    }).catch((error) => {
      setRsvpLoading(false);
      toast.error(getErrorMessage(error, 'Could not update your RSVP.'));
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: currentEvent.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied!');
    }
  };

  const imageUrl = currentEvent.bannerImage
    ? (currentEvent.bannerImage.startsWith('http') ? currentEvent.bannerImage : `http://localhost:5000${currentEvent.bannerImage}`)
    : null;

  return (
    <div className="pb-20 bg-cream min-h-screen">
      {/* Hero image */}
      <div className="w-full h-72 md:h-[30rem] bg-ink relative overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={currentEvent.title}
            className="w-full h-full object-cover opacity-75"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-ink via-ink/90 to-ink/80 text-coral-300 display-font text-8xl font-bold">
            {currentEvent.title?.charAt(0) || '?'}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur text-white px-4 py-2 rounded-full text-sm font-semibold transition-all"
        >
          <IoArrowBack className="w-4 h-4" /> Back
        </button>

        {/* Share button */}
        <button
          onClick={handleShare}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 h-10 w-10 flex items-center justify-center bg-white/15 hover:bg-white/25 backdrop-blur text-white rounded-full transition-all"
          aria-label="Share event"
        >
          <IoShareSocialOutline className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6 animate-fade-in-up">
            <div className="bg-white rounded-3xl p-6 md:p-10 shadow-premium border border-ink/8">
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="bg-coral-100 text-coral-700 text-xs font-bold px-3 py-1.5 rounded-full">
                  {currentEvent.category}
                </span>
                {currentEvent.isFeatured && (
                  <span className="bg-mint-100 text-mint-700 text-xs font-bold px-3 py-1.5 rounded-full">
                    ⭐ Featured
                  </span>
                )}
                {currentEvent.isFree && (
                  <span className="bg-mint-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    Free Event
                  </span>
                )}
              </div>

              <h1 className="display-font text-4xl md:text-5xl font-bold text-ink mb-3 leading-tight">
                {currentEvent.title}
              </h1>
              <p className="text-slate-400 mb-8 flex items-center gap-2">
                <IoPeopleOutline className="w-4 h-4" />
                Organized by{' '}
                <span className="font-semibold text-ink">{currentEvent.organizer?.name}</span>
              </p>

              {/* Date + Location grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-4 bg-cream rounded-2xl p-5 border border-ink/6">
                  <div className="h-10 w-10 rounded-xl bg-coral-100 flex items-center justify-center flex-shrink-0">
                    <IoCalendarOutline className="w-5 h-5 text-coral-600" />
                  </div>
                  <div>
                    <p className="font-bold text-ink text-sm">Date and Time</p>
                    <p className="text-slate-600 text-sm mt-0.5">{formatDate(currentEvent.startDate)}</p>
                    <p className="text-xs text-slate-400 mt-0.5">to {formatDate(currentEvent.endDate)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 bg-cream rounded-2xl p-5 border border-ink/6">
                  <div className="h-10 w-10 rounded-xl bg-mint-100 flex items-center justify-center flex-shrink-0">
                    <IoLocationOutline className="w-5 h-5 text-mint-700" />
                  </div>
                  <div>
                    <p className="font-bold text-ink text-sm">Location</p>
                    <p className="text-slate-600 text-sm mt-0.5">{currentEvent.venue}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{currentEvent.address}, {currentEvent.city}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="display-font text-2xl font-bold text-ink mb-4">About this event</h3>
                <div className="prose max-w-none text-slate-600 whitespace-pre-wrap leading-relaxed text-sm">
                  {currentEvent.description}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 animate-slide-in-right">
              {currentEvent.isFree ? (
                <RSVPButton
                  eventId={currentEvent.id}
                  currentStatus={rsvpStatus}
                  rsvpCount={currentEvent._count?.rsvps || 0}
                  onRsvp={handleRsvp}
                  isLoading={rsvpLoading}
                />
              ) : (
                <TicketSelector
                  ticketTypes={currentEvent.ticketTypes || []}
                  onBook={handleBook}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
