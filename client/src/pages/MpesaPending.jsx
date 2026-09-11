import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import MpesaPendingScreen from '../components/booking/MpesaPendingScreen';
import { IoArrowBack } from 'react-icons/io5';

const MpesaPending = () => {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get('bookingId');

  if (!bookingId) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="h-16 w-16 rounded-2xl bg-coral-50 flex items-center justify-center mx-auto mb-5">
          <span className="text-3xl">🎫</span>
        </div>
        <h2 className="display-font text-xl font-bold text-ink mb-2">No booking reference found</h2>
        <p className="text-slate-400 mb-6">Please return to checkout to complete your payment.</p>
        <Link to="/events" className="flex items-center gap-2 text-sm text-coral-600 font-semibold hover:text-coral-700">
          <IoArrowBack className="w-4 h-4" /> Back to events
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-10 px-4 pb-16">
      <div className="max-w-lg mx-auto animate-fade-in-up">
        <MpesaPendingScreen bookingId={bookingId} />
      </div>
    </div>
  );
};

export default MpesaPending;
