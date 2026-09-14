import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import PaymentMethodSelector from '../components/booking/PaymentMethodSelector';
import MpesaCheckout from '../components/booking/MpesaCheckout';
import StripeCheckout from '../components/booking/StripeCheckout';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { formatCurrency } from '../utils/formatters';
import {
  IoShieldCheckmarkOutline, IoLockClosedOutline, IoArrowBack,
  IoTicketOutline, IoPersonOutline, IoMailOutline, IoPhonePortraitOutline,
  IoCheckmarkCircleOutline
} from 'react-icons/io5';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import useBookingStore from '../store/bookingStore';
import useAuthStore from '../store/authStore';
import { toast } from '../utils/toast';

const stripePromise = loadStripe('pk_test_placeholder_key');

const steps = ['Event', 'Details', 'Payment', 'Confirm'];

// --- Guest Details Form ---
const GuestDetailsForm = ({ onConfirm, prefill }) => {
  const [form, setForm] = useState({
    name: prefill?.name || '',
    email: prefill?.email || '',
    phone: prefill?.phone || '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Full name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (!form.phone.trim() || form.phone.trim().length < 9) e.phone = 'Valid phone number is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onConfirm(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="bg-white p-6 rounded-3xl border border-ink/8 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <div className="h-10 w-10 bg-coral-100 rounded-xl flex items-center justify-center">
            <IoPersonOutline className="w-5 h-5 text-coral-600" />
          </div>
          <div>
            <h3 className="font-bold text-ink">Your details</h3>
            <p className="text-xs text-slate-400">We'll send your ticket and event updates here</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">Full Name</label>
            <div className="relative">
              <IoPersonOutline className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="e.g. Jane Wanjiku"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm font-medium text-ink bg-cream focus:outline-none focus:ring-2 focus:ring-coral-400 transition-all ${errors.name ? 'border-red-400 bg-red-50' : 'border-ink/15'}`}
              />
            </div>
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">Email Address</label>
            <div className="relative">
              <IoMailOutline className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="email"
                placeholder="e.g. jane@example.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm font-medium text-ink bg-cream focus:outline-none focus:ring-2 focus:ring-coral-400 transition-all ${errors.email ? 'border-red-400 bg-red-50' : 'border-ink/15'}`}
              />
            </div>
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-bold text-ink mb-1.5">Phone Number</label>
            <div className="relative">
              <IoPhonePortraitOutline className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="tel"
                placeholder="e.g. 0712345678"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm font-medium text-ink bg-cream focus:outline-none focus:ring-2 focus:ring-coral-400 transition-all ${errors.phone ? 'border-red-400 bg-red-50' : 'border-ink/15'}`}
              />
            </div>
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-ink/8">
          <p className="text-xs text-slate-400 mb-4 flex items-start gap-2">
            <IoShieldCheckmarkOutline className="w-4 h-4 text-mint-600 flex-shrink-0 mt-0.5" />
            Your ticket will be linked to this email. You can use it to access your ticket anytime via the verification link on your QR code.
          </p>
          <Button type="submit" className="w-full" size="lg">
            Continue to Payment
          </Button>
          <p className="text-center text-xs text-slate-400 mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-coral-600 font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </form>
  );
};

// --- Guest Confirmation Screen ---
const GuestConfirmation = ({ bookingId, guestEmail }) => (
  <div className="text-center py-8">
    <div className="w-20 h-20 bg-mint-100 rounded-full flex items-center justify-center mx-auto mb-5">
      <IoCheckmarkCircleOutline className="w-10 h-10 text-mint-600" />
    </div>
    <h2 className="display-font text-3xl font-bold text-ink mb-3">You're in! 🎉</h2>
    <p className="text-slate-500 max-w-sm mx-auto mb-2">
      Your ticket has been secured and is accessible via the link below.
    </p>
    <p className="text-sm text-slate-400 mb-8">
      We'll send updates to <span className="font-semibold text-ink">{guestEmail}</span>.
    </p>
    <Link
      to={`/verify/${bookingId}`}
      className="inline-flex items-center gap-2 bg-coral-500 hover:bg-coral-600 text-white font-bold px-8 py-3.5 rounded-2xl transition-colors shadow-lg hover:shadow-xl"
    >
      <IoTicketOutline className="w-5 h-5" />
      View My Ticket
    </Link>
    <p className="text-xs text-slate-400 mt-6">Save or bookmark this link to access your ticket later.</p>
  </div>
);

// ===== Main Checkout Component =====
const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('MPESA');
  const [guestStep, setGuestStep] = useState('details'); // 'details' | 'payment' | 'done'
  const [guestDetails, setGuestDetails] = useState(null);
  const [guestResult, setGuestResult] = useState(null);

  const { event, selectedTickets } = location.state || {};
  const { isAuthenticated, user } = useAuthStore();
  const { createBooking, guestCreateBooking, isLoading } = useBookingStore();

  if (!event || !selectedTickets || selectedTickets.length === 0) {
    navigate('/events');
    return null;
  }

  const totalAmount = selectedTickets.reduce((sum, item) => sum + (item.quantity * item.type.price), 0);

  const bookingData = {
    eventId: event.id,
    ticketTypeId: selectedTickets[0].ticketTypeId,
    quantity: selectedTickets[0].quantity
  };

  // ---- Authenticated user: free ticket ----
  const handleFreeCheckout = async () => {
    try {
      const response = await createBooking({ ...bookingData, paymentMethod: 'FREE' });
      toast.success('Ticket secured successfully!');
      navigate(`/my-tickets/${response.booking?.id || response.id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to secure ticket');
    }
  };

  // ---- Guest: free ticket ----
  const handleGuestFreeCheckout = async () => {
    try {
      const response = await guestCreateBooking({
        ...bookingData,
        paymentMethod: 'FREE',
        guestName: guestDetails.name,
        guestEmail: guestDetails.email,
        guestPhone: guestDetails.phone,
      });
      const result = response.booking || response;
      setGuestResult({ bookingId: result.id, guestEmail: guestDetails.email });
      setGuestStep('done');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to secure ticket');
    }
  };

  // ---- Guest: paid (MpesaCheckout / StripeCheckout get bookingData + guestDetails) ----
  const guestBookingData = guestDetails
    ? {
        ...bookingData,
        guestName: guestDetails.name,
        guestEmail: guestDetails.email,
        guestPhone: guestDetails.phone,
        isGuest: true,
      }
    : null;

  // Progress step index
  const currentStep = !isAuthenticated
    ? (guestStep === 'details' ? 1 : guestStep === 'payment' ? 2 : 3)
    : 2;

  const stepLabels = isAuthenticated ? ['Event', 'Payment', 'Confirm'] : steps;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Progress bar */}
      <div className="mb-10 animate-fade-in-up">
        <div className="flex items-center justify-center gap-2 mb-6">
          {stepLabels.map((step, i) => (
            <React.Fragment key={step}>
              <div className={`flex items-center gap-2 ${i <= currentStep - 1 ? 'text-coral-600' : 'text-slate-400'}`}>
                <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  i < currentStep - 1 ? 'bg-mint-500 text-white' : i === currentStep - 1 ? 'bg-coral-500 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  {i < currentStep - 1 ? '✓' : i + 1}
                </div>
                <span className={`text-sm font-semibold hidden sm:block ${i <= currentStep - 1 ? 'text-ink' : 'text-slate-400'}`}>{step}</span>
              </div>
              {i < stepLabels.length - 1 && (
                <div className={`flex-1 max-w-16 h-px ${i < currentStep - 1 ? 'bg-mint-500' : 'bg-slate-200'}`} />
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

      {/* ---- Guest done confirmation ---- */}
      {!isAuthenticated && guestStep === 'done' && guestResult && (
        <GuestConfirmation bookingId={guestResult.bookingId} guestEmail={guestResult.guestEmail} />
      )}

      {/* ---- Main grid (hidden when guest is in 'done' state) ---- */}
      {!((!isAuthenticated) && guestStep === 'done') && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Details or Payment */}
          <div className="lg:col-span-2 space-y-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>

            {/* GUEST: Step 1 – fill in details */}
            {!isAuthenticated && guestStep === 'details' && (
              <GuestDetailsForm
                onConfirm={(details) => { setGuestDetails(details); setGuestStep('payment'); }}
                prefill={user}
              />
            )}

            {/* GUEST: Step 2 – payment */}
            {!isAuthenticated && guestStep === 'payment' && guestDetails && (
              <>
                {/* Confirmed details summary */}
                <div className="bg-mint-50 border border-mint-200 rounded-2xl px-5 py-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-mint-700 font-bold uppercase tracking-wider mb-0.5">Booking for</p>
                    <p className="font-bold text-ink">{guestDetails.name}</p>
                    <p className="text-sm text-slate-500">{guestDetails.email} · {guestDetails.phone}</p>
                  </div>
                  <button
                    onClick={() => setGuestStep('details')}
                    className="text-xs text-coral-600 font-bold hover:underline"
                  >Edit</button>
                </div>

                {totalAmount === 0 ? (
                  <div className="bg-white p-8 rounded-3xl border border-ink/8 shadow-sm text-center">
                    <div className="w-16 h-16 bg-mint-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IoTicketOutline className="w-8 h-8 text-mint-700" />
                    </div>
                    <h3 className="display-font text-2xl font-bold text-ink mb-2">Free Admission</h3>
                    <p className="text-slate-500 mb-8 max-w-md mx-auto">No payment required. Click below to get your digital gate pass.</p>
                    <Button onClick={handleGuestFreeCheckout} isLoading={isLoading} className="w-full sm:w-auto min-w-[200px]" size="lg">
                      Get Free Ticket
                    </Button>
                  </div>
                ) : (
                  <>
                    <PaymentMethodSelector selected={paymentMethod} onSelect={setPaymentMethod} />
                    {paymentMethod === 'MPESA' && (
                      <MpesaCheckout bookingData={guestBookingData} amount={totalAmount} isGuest />
                    )}
                    {paymentMethod === 'STRIPE' && (
                      <Elements stripe={stripePromise}>
                        <StripeCheckout bookingData={guestBookingData} amount={totalAmount} isGuest />
                      </Elements>
                    )}
                    <div className="flex items-center gap-3 px-4 py-3 bg-mint-50 rounded-xl border border-mint-100">
                      <IoLockClosedOutline className="w-4 h-4 text-mint-700 flex-shrink-0" />
                      <p className="text-xs text-mint-700 font-medium">Your payment is encrypted and secure.</p>
                    </div>
                  </>
                )}
              </>
            )}

            {/* AUTHENTICATED USER */}
            {isAuthenticated && (
              <>
                {totalAmount === 0 ? (
                  <div className="bg-white p-8 rounded-3xl border border-ink/8 shadow-sm text-center">
                    <div className="w-16 h-16 bg-mint-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IoTicketOutline className="w-8 h-8 text-mint-700" />
                    </div>
                    <h3 className="display-font text-2xl font-bold text-ink mb-2">Free Admission</h3>
                    <p className="text-slate-500 mb-8 max-w-md mx-auto">No payment required. Secure your spot now to receive your digital gate pass.</p>
                    <Button onClick={handleFreeCheckout} isLoading={isLoading} className="w-full sm:w-auto min-w-[200px]" size="lg">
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
                    <div className="flex items-center gap-3 px-4 py-3 bg-mint-50 rounded-xl border border-mint-100">
                      <IoLockClosedOutline className="w-4 h-4 text-mint-700 flex-shrink-0" />
                      <p className="text-xs text-mint-700 font-medium">Your payment is encrypted and secure. We never store your payment details.</p>
                    </div>
                  </>
                )}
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
      )}
    </div>
  );
};

export default Checkout;
