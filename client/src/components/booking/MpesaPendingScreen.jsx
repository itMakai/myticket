import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoPhonePortraitOutline } from 'react-icons/io5';
import * as paymentsApi from '../../api/payments';
import Button from '../ui/Button';

const MpesaPendingScreen = ({ bookingId }) => {
  const [status, setStatus] = useState('PENDING');
  const [timeLeft, setTimeLeft] = useState(120);
  const navigate = useNavigate();

  useEffect(() => {
    if (!bookingId) return;

    let intervalId;
    let timerId;

    const checkStatus = async () => {
      try {
        const response = await paymentsApi.getPaymentStatus(bookingId);
        const newStatus = response.data.status;
        setStatus(newStatus);
        
        if (newStatus === 'CONFIRMED' || newStatus === 'COMPLETED') {
          clearInterval(intervalId);
          clearInterval(timerId);
          setTimeout(() => navigate(`/my-tickets/${bookingId}`, { state: { confetti: true } }), 1500);
        } else if (newStatus === 'FAILED' || newStatus === 'CANCELLED') {
          clearInterval(intervalId);
          clearInterval(timerId);
        }
      } catch (error) {
        console.error('Failed to poll status', error);
      }
    };

    intervalId = setInterval(checkStatus, 3000);
    
    timerId = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalId);
          clearInterval(timerId);
          setStatus('TIMEOUT');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(intervalId);
      clearInterval(timerId);
    };
  }, [bookingId, navigate]);

  const handleRetry = () => {
    navigate(-1);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-ink/10 shadow-xl shadow-ink/5 max-w-md mx-auto mt-12 text-center">
      <div className="relative mb-8">
        <div className={`absolute inset-0 rounded-full blur-xl opacity-20 ${status === 'PENDING' ? 'bg-green-500 animate-pulse' : (status === 'CONFIRMED' ? 'bg-green-500' : 'bg-red-500')}`}></div>
        <div className={`relative p-6 rounded-2xl border-4 ${status === 'PENDING' ? 'border-mint-100 text-mint-700 bg-mint-50' : (status === 'CONFIRMED' ? 'border-mint-500 text-mint-700 bg-mint-50' : 'border-coral-100 text-coral-600 bg-coral-50')}`}>
          <IoPhonePortraitOutline className={`w-12 h-12 ${status === 'PENDING' ? 'animate-bounce' : ''}`} />
        </div>
      </div>

      <h2 className="display-font text-3xl font-bold text-ink mb-2">
        {status === 'PENDING' && 'Check your phone'}
        {(status === 'CONFIRMED' || status === 'COMPLETED') && 'Payment Successful!'}
        {(status === 'FAILED' || status === 'CANCELLED') && 'Payment Failed'}
        {status === 'TIMEOUT' && 'Request Timed Out'}
      </h2>
      
      <p className="text-slate-500 mb-8">
        {status === 'PENDING' && 'We have sent an M-Pesa prompt to your phone. Please enter your PIN to complete the payment.'}
        {(status === 'CONFIRMED' || status === 'COMPLETED') && 'Your booking has been confirmed. Redirecting...'}
        {(status === 'FAILED' || status === 'CANCELLED') && 'The payment was not successful. You can try again.'}
        {status === 'TIMEOUT' && "We didn't receive a confirmation in time. If you paid, it will be updated shortly, or you can retry."}
      </p>

      {status === 'PENDING' && (
        <div className="text-sm font-medium text-slate-600 flex items-center justify-center gap-2">
          <svg className="animate-spin h-5 w-5 text-mint-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Waiting for payment... {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
        </div>
      )}

      {(status === 'FAILED' || status === 'CANCELLED' || status === 'TIMEOUT') && (
        <Button onClick={handleRetry} className="w-full">
          Retry Payment
        </Button>
      )}
    </div>
  );
};

export default MpesaPendingScreen;
