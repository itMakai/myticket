import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PaymentMethodSelector from '../components/booking/PaymentMethodSelector';
import MpesaCheckout from '../components/booking/MpesaCheckout';
import StripeCheckout from '../components/booking/StripeCheckout';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { formatCurrency } from '../utils/formatters';
import { IoShieldCheckmarkOutline, IoLockClosedOutline, IoArrowBack, IoTicketOutline } from 'react-icons/io5';
import Button from '../components/ui/Button';
import useBookingStore from '../store/bookingStore';
import { toast } from '../utils/toast';

const stripePromise = loadStripe('pk_test_placeholder_key');

const steps = ['Event', 'Payment', 'Confirm'];

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('MPESA');

  const { event, selectedTickets } = location.state || {};

  if (!event || !selectedTickets || selectedTickets.length === 0) {
    navigate('/events');
    return null;
  }

  const { createBooking, isLoading } = useBookingStore();

  const totalAmount = selectedTickets.reduce((sum, item) => sum + (item.quantity * item.type.price), 0);

  const bookingData = {
    eventId: event.id,
    ticketTypeId: selectedTickets[0].ticketTypeId,
    quantity: selectedTickets[0].quantity
  };

  const handleFreeCheckout = async () => {
    try {
      const response = await createBooking({
        ...bookingData,
        paymentMethod: 'FREE'
      });
      toast.success('Ticket secured successfully!');
      navigate(`/my-tickets/${response.id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to secure ticket');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Progress bar */}
      <div className="mb-10 animate-fade-in-up">
        <div className="flex items-center justify-center gap-2 mb-6">
          {steps.map((step, i) => (
            <React.Fragment key={step}>
              <div className={`flex items-center gap-2 ${i <= 1 ? 'text-coral-600' : 'text-slate-400'}`}>
                <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  i < 1 ? 'bg-mint-500 text-white' : i === 1 ? 'bg-coral-500 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  {i < 1 ? '✓' : i + 1}
                </div>
                <span className={`text-sm font-semibold hidden sm:block ${i <= 1 ? 'text-ink' : 'text-slate-400'}`}>{step}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 max-w-16 h-px ${i < 1 ? 'bg-mint-500' : 'bg-slate-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="mb-6 animate-fade-in-up">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-slate-500 hover:text-ink font-medium transition-colors mb-4">
          <IoArrowBack className="w-4 h-4" /> Back to event
        </button>
        <p className="eyebrow text-coral-600 mb-2">Almost there</p>
        <h1 className="display-font text-4xl font-bold text-ink">Make it official.</h1>
        <p className="text-slate-400 mt-1">Secure your place and get ready for a good time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Payment / Checkout Action */}
        <div className="lg:col-span-2 space-y-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {totalAmount === 0 ? (
            <div className="bg-white p-8 rounded-3xl border border-ink/8 shadow-sm text-center">
              <div className="w-16 h-16 bg-mint-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <IoTicketOutline className="w-8 h-8 text-mint-700" />
              </div>
              <h3 className="display-font text-2xl font-bold text-ink mb-2">Free Admission</h3>
              <p className="text-slate-500 mb-8 max-w-md mx-auto">No payment is required for this ticket. Secure your spot now to receive your digital gate pass.</p>
              
              <Button 
                onClick={handleFreeCheckout} 
                isLoading={isLoading} 
                className="w-full sm:w-auto min-w-[200px]"
                size="lg"
              >
                Get Free Ticket
              </Button>
            </div>
          ) : (
            <>
              <PaymentMethodSelector selected={paymentMethod} onSelect={setPaymentMethod} />

              {paymentMethod === 'MPESA' && (
                <MpesaCheckout bookingData={bookingData} amount={totalAmount} />
              )}

              {paymentMethod === 'STRIPE' && (
                <Elements stripe={stripePromise}>
                  <StripeCheckout bookingData={bookingData} amount={totalAmount} />
                </Elements>
              )}

              {/* Security note */}
              <div className="flex items-center gap-3 px-4 py-3 bg-mint-50 rounded-xl border border-mint-100">
                <IoLockClosedOutline className="w-4 h-4 text-mint-700 flex-shrink-0" />
                <p className="text-xs text-mint-700 font-medium">
                  Your payment is encrypted and secure. We never store your payment details.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1 animate-slide-in-right">
          <div className="bg-ink text-white p-6 rounded-3xl shadow-premium sticky top-24">
            <p className="eyebrow text-coral-300 mb-1">Your order</p>
            <h3 className="display-font font-bold text-xl mb-4">Order summary</h3>

            <div className="bg-white/8 rounded-2xl p-4 mb-5">
              <p className="font-semibold text-sm text-white mb-1 line-clamp-2">{event.title}</p>
              <p className="text-xs text-slate-400">{event.city}</p>
            </div>

            <div className="space-y-3 mb-5">
              {selectedTickets.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-slate-400">{item.quantity}× {item.type.name}</span>
                  <span className="font-medium text-white">{formatCurrency(item.quantity * item.type.price)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-white/15">
              <span className="font-bold text-white">Total</span>
              <span className="text-2xl font-bold text-coral-300">{formatCurrency(totalAmount)}</span>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <IoShieldCheckmarkOutline className="w-3.5 h-3.5 text-mint-400" />
              Instant booking confirmation
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
