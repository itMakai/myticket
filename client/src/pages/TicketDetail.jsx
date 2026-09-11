import React from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import Confetti from 'react-confetti';
import useBookingStore from '../store/bookingStore';
import QRTicket from '../components/booking/QRTicket';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import { toast } from '../utils/toast';
import { IoArrowBack, IoAlertCircleOutline } from 'react-icons/io5';

const STATUS_STYLES = {
  CONFIRMED: 'bg-mint-100 text-mint-700 border-mint-200',
  CANCELLED: 'bg-red-100 text-red-700 border-red-200',
  PENDING_PAYMENT: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  REFUNDED: 'bg-slate-100 text-slate-600 border-slate-200',
};

const TicketDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { currentBooking, fetchBooking, cancelBooking, isLoading } = useBookingStore();
  const [showConfetti, setShowConfetti] = React.useState(location.state?.confetti || false);

  React.useEffect(() => {
    fetchBooking(id);
    if (showConfetti) {
      const timer = setTimeout(() => setShowConfetti(false), 5500);
      return () => clearTimeout(timer);
    }
  }, [id, fetchBooking, showConfetti]);

  const handleCancel = async () => {
    if (window.confirm('Are you sure you want to cancel this booking? This action cannot be undone.')) {
      try {
        await cancelBooking(id);
        toast.success('Booking cancelled successfully');
      } catch {
        toast.error('Failed to cancel booking');
      }
    }
  };

  if (isLoading || !currentBooking) {
    return <Spinner fullPage label="Loading ticket..." />;
  }

  const isPastEvent = new Date(currentBooking.event.endDate) < new Date();
  const canCancel = currentBooking.status !== 'CANCELLED' && !isPastEvent;
  const statusStyle = STATUS_STYLES[currentBooking.status] || STATUS_STYLES.PENDING_PAYMENT;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {showConfetti && <Confetti recycle={false} numberOfPieces={500} />}

      {/* Header */}
      <div className="flex justify-between items-center mb-10 animate-fade-in-up">
        <div>
          <p className="eyebrow text-coral-600 mb-2">Your pass</p>
          <h1 className="display-font text-4xl font-bold text-ink">Ticket detail</h1>
        </div>
        <Button variant="ghost" onClick={() => navigate('/my-tickets')} className="gap-2">
          <IoArrowBack className="w-4 h-4" /> My Tickets
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* QR Ticket */}
        <div className="animate-fade-in-up">
          <QRTicket booking={currentBooking} />
        </div>

        {/* Booking info */}
        <div className="space-y-5 animate-slide-in-right">
          {/* Status card */}
          <div className="bg-white p-6 rounded-2xl border border-ink/8 shadow-card">
            <h3 className="display-font text-xl font-bold text-ink mb-5 pb-4 border-b border-ink/8">
              Booking info
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <span className="text-sm text-slate-400">Status</span>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${statusStyle}`}>
                  {currentBooking.status.replace('_', ' ')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-400">Booking ID</span>
                <span className="font-mono text-xs text-ink bg-cream px-2.5 py-1 rounded-lg">
                  {currentBooking.id.split('-')[0].toUpperCase()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-400">Payment</span>
                <span className="text-sm font-medium text-ink">{currentBooking.paymentMethod}</span>
              </div>
            </div>
          </div>

          {/* Cancel section */}
          {canCancel && (
            <div className="bg-red-50 p-6 rounded-2xl border border-red-100 animate-fade-in">
              <div className="flex items-center gap-2 mb-2">
                <IoAlertCircleOutline className="w-5 h-5 text-red-500" />
                <h3 className="text-base font-bold text-red-900">Cancel Booking</h3>
              </div>
              <p className="text-sm text-red-600 mb-4 leading-relaxed">
                If you can no longer attend, you can cancel your booking. Refunds are subject to the organizer's policy.
              </p>
              <Button variant="danger" size="sm" onClick={handleCancel}>
                Cancel Booking
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;
