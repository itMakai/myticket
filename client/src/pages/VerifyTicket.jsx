import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { IoCheckmarkCircle, IoCloseCircle, IoTicketOutline, IoCalendarOutline, IoLocationOutline, IoPeopleOutline, IoTimeOutline } from 'react-icons/io5';
import { formatDate, formatCurrency } from '../utils/formatters';
import Spinner from '../components/ui/Spinner';
import api from '../api/axios';

const STATUS_CONFIG = {
  CONFIRMED: {
    icon: IoCheckmarkCircle,
    label: 'Valid Ticket',
    bg: 'bg-mint-500',
    text: 'text-white',
    badge: 'bg-mint-100 text-mint-700',
    description: 'This ticket is confirmed and valid for entry.',
  },
  PENDING_PAYMENT: {
    icon: IoTimeOutline,
    label: 'Payment Pending',
    bg: 'bg-amber-400',
    text: 'text-white',
    badge: 'bg-amber-100 text-amber-700',
    description: 'Payment has not yet been confirmed for this ticket.',
  },
  CANCELLED: {
    icon: IoCloseCircle,
    label: 'Cancelled',
    bg: 'bg-red-500',
    text: 'text-white',
    badge: 'bg-red-100 text-red-600',
    description: 'This ticket has been cancelled and is no longer valid.',
  },
};

const VerifyTicket = () => {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    api.get(`/bookings/verify/${id}`)
      .then(res => setTicket(res.data))
      .catch(err => {
        if (err.response?.status === 404) setNotFound(true);
      })
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) return <Spinner fullPage label="Verifying ticket..." />;

  if (notFound || !ticket) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <IoCloseCircle className="w-10 h-10 text-red-500" />
        </div>
        <h1 className="display-font text-3xl font-bold text-ink mb-3">Ticket Not Found</h1>
        <p className="text-slate-500 max-w-sm">This ticket ID is not in our system. Please verify the QR code is valid.</p>
        <Link to="/" className="mt-8 text-coral-600 font-semibold hover:underline">Go to Homepage</Link>
      </div>
    );
  }

  const config = STATUS_CONFIG[ticket.status] || STATUS_CONFIG.PENDING_PAYMENT;
  const StatusIcon = config.icon;
  const ticketUrl = `${window.location.origin}/verify/${id}`;

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Header */}
      <div className={`${config.bg} ${config.text} py-6 px-4 text-center`}>
        <div className="flex items-center justify-center gap-3 mb-2">
          <StatusIcon className="w-8 h-8" />
          <h1 className="display-font text-2xl font-bold">{config.label}</h1>
        </div>
        <p className="text-sm opacity-90">{config.description}</p>
      </div>

      {/* Ticket Card */}
      <div className="max-w-md mx-auto w-full px-4 py-8 space-y-6">
        <div className="bg-white rounded-3xl border border-ink/8 shadow-premium overflow-hidden">
          {/* Event banner */}
          {ticket.event?.bannerImage && (
            <div className="h-36 overflow-hidden">
              <img
                src={ticket.event.bannerImage.startsWith('http') ? ticket.event.bannerImage : `http://localhost:5000${ticket.event.bannerImage}`}
                alt={ticket.event.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6 space-y-5">
            {/* Event title */}
            <div>
              <h2 className="display-font text-2xl font-bold text-ink">{ticket.event?.title}</h2>
              <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold ${config.badge}`}>
                {ticket.status.replace('_', ' ')}
              </span>
            </div>

            {/* Holder info */}
            <div className="bg-cream rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <IoPeopleOutline className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <div>
                  <p className="font-bold text-ink">{ticket.holderName}</p>
                  <p className="text-slate-400 text-xs">{ticket.holderEmail}</p>
                </div>
              </div>
            </div>

            {/* Event details grid */}
            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-center gap-3 text-sm">
                <div className="h-8 w-8 rounded-lg bg-coral-100 flex items-center justify-center flex-shrink-0">
                  <IoCalendarOutline className="w-4 h-4 text-coral-600" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Date</p>
                  <p className="font-semibold text-ink">{formatDate(ticket.event?.startDate)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="h-8 w-8 rounded-lg bg-mint-100 flex items-center justify-center flex-shrink-0">
                  <IoLocationOutline className="w-4 h-4 text-mint-700" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Venue</p>
                  <p className="font-semibold text-ink">{ticket.event?.venue}, {ticket.event?.city}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="h-8 w-8 rounded-lg bg-[#e4e8f8] flex items-center justify-center flex-shrink-0">
                  <IoTicketOutline className="w-4 h-4 text-[#48558d]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Ticket</p>
                  <p className="font-semibold text-ink">{ticket.quantity} × {ticket.ticketType}</p>
                </div>
              </div>
            </div>

            {/* QR Code (for re-scanning) */}
            <div className="flex flex-col items-center border-t border-ink/8 pt-5">
              <QRCodeSVG value={ticketUrl} size={120} level="H" />
              <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-wider font-bold">Booking ID</p>
              <p className="font-mono text-sm font-bold text-ink">{id.split('-')[0].toUpperCase()}</p>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400">
          MyTicket · Ticket verification page · <Link to="/" className="text-coral-500 hover:underline">Visit platform</Link>
        </p>
      </div>
    </div>
  );
};

export default VerifyTicket;
