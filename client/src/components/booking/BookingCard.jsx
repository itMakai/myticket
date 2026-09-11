import React from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency, formatDate, getStatusColor } from '../../utils/formatters';
import { IoCalendarOutline, IoLocationOutline, IoTicketOutline, IoArrowForward } from 'react-icons/io5';

const STATUS_STYLES = {
  CONFIRMED: 'bg-mint-100 text-mint-700',
  CANCELLED: 'bg-red-100 text-red-600',
  PENDING_PAYMENT: 'bg-yellow-100 text-yellow-700',
  REFUNDED: 'bg-slate-100 text-slate-500',
};

const BookingCard = ({ booking }) => {
  const { event, tickets, totalAmount, status, paymentMethod, id } = booking;
  const ticketCount = tickets?.reduce((acc, t) => acc + t.quantity, 0) || 0;
  const statusStyle = STATUS_STYLES[status] || 'bg-slate-100 text-slate-500';

  return (
    <Link
      to={`/my-tickets/${id}`}
      className="group block bg-white rounded-2xl border border-ink/8 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
    >
      {/* Color strip based on status */}
      <div className={`h-1.5 ${status === 'CONFIRMED' ? 'bg-mint-400' : status === 'CANCELLED' ? 'bg-red-400' : 'bg-yellow-400'}`} />

      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="display-font font-bold text-lg text-ink mb-1 truncate group-hover:text-coral-600 transition-colors">
              {event.title}
            </h3>
          </div>
          <span className={`ml-3 px-2.5 py-1 text-[11px] font-bold rounded-full flex-shrink-0 ${statusStyle}`}>
            {status.replace('_', ' ')}
          </span>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <IoCalendarOutline className="w-4 h-4 text-coral-400 flex-shrink-0" />
            <span className="truncate">{formatDate(event.startDate)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <IoLocationOutline className="w-4 h-4 text-mint-500 flex-shrink-0" />
            <span className="truncate">{event.venue}</span>
          </div>
        </div>

        <div className="bg-cream rounded-xl p-3.5 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <IoTicketOutline className="w-4 h-4 text-slate-400" />
            <div>
              <p className="text-sm font-semibold text-ink">{ticketCount}× Ticket{ticketCount !== 1 ? 's' : ''}</p>
              <p className="text-xs text-slate-400">{paymentMethod === 'FREE' ? 'Free event' : `via ${paymentMethod}`}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400">Total</p>
            <p className="font-bold text-ink">{formatCurrency(totalAmount)}</p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-end gap-1 text-xs font-bold text-slate-400 group-hover:text-coral-500 transition-colors">
          View ticket <IoArrowForward className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>
    </Link>
  );
};

export default BookingCard;
