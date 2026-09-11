import React from 'react';
import { Link } from 'react-router-dom';
import { IoLocationOutline, IoTimeOutline, IoArrowForward } from 'react-icons/io5';
import { formatDate, formatCurrency } from '../../utils/formatters';

const EventCard = ({ event, className = '', style = {} }) => {
  const isFree = event.isFree;
  const minPrice = event.ticketTypes?.length > 0
    ? Math.min(...event.ticketTypes.map(t => t.price))
    : 0;

  const imageUrl = event.bannerImage
    ? (event.bannerImage.startsWith('http') ? event.bannerImage : `http://localhost:5000${event.bannerImage}`)
    : null;

  return (
    <Link
      to={`/events/${event.id}`}
      className={`group bg-white rounded-2xl shadow-card border border-ink/8 overflow-hidden hover:shadow-card-hover hover:-translate-y-2 transition-all duration-300 flex flex-col h-full ${className}`}
      style={style}
    >
      {/* Image */}
      <div className="relative h-52 bg-ink overflow-hidden flex-shrink-0">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-ink to-ink/80 text-coral-300 display-font text-5xl font-bold">
            {event.title?.charAt(0)}
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-white/95 backdrop-blur text-ink text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm">
            {event.category}
          </span>
          {event.isFeatured && (
            <span className="bg-coral-500 text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm">
              ⭐ Featured
            </span>
          )}
        </div>

        {/* Price badge */}
        <div className="absolute bottom-3 right-3">
          <span className={`text-sm font-bold px-3 py-1.5 rounded-full shadow-sm ${
            isFree
              ? 'bg-mint-500 text-white'
              : 'bg-coral-500 text-white'
          }`}>
            {isFree ? 'Free' : (minPrice > 0 ? `From ${formatCurrency(minPrice)}` : 'Prices TBA')}
          </span>
        </div>

        {/* Hover CTA */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="bg-white/95 backdrop-blur text-ink px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            View Event <IoArrowForward className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="display-font font-bold text-xl text-ink line-clamp-2 mb-2 group-hover:text-coral-600 transition-colors duration-200">
          {event.title}
        </h3>
        <p className="text-sm text-slate-400 line-clamp-2 mb-4 flex-grow leading-relaxed">
          {event.description}
        </p>

        <div className="mt-auto space-y-2">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <div className="h-6 w-6 rounded-lg bg-coral-50 flex items-center justify-center flex-shrink-0">
              <IoTimeOutline className="w-3.5 h-3.5 text-coral-500" />
            </div>
            <span className="truncate">{formatDate(event.startDate)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <div className="h-6 w-6 rounded-lg bg-mint-50 flex items-center justify-center flex-shrink-0">
              <IoLocationOutline className="w-3.5 h-3.5 text-mint-700" />
            </div>
            <span className="truncate">{event.venue}, {event.city}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
