import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import Button from '../ui/Button';
import useBookingStore from '../../store/bookingStore';
import { toast } from '../../utils/toast';

const isMockPayment = import.meta.env.VITE_MOCK_PAYMENTS !== 'false';

const StripeCheckout = ({ bookingData, amount }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { createBooking } = useBookingStore();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isMockPayment && (!stripe || !elements)) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await createBooking({
        ...bookingData,
        paymentMethod: 'STRIPE'
      });

      if (isMockPayment) {
        toast.success('Mock payment approved. Your ticket is ready.');
        navigate(`/my-tickets/${response.booking.id}`);
        return;
      }

      const { clientSecret, bookingId } = response;

      const paymentResult = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        }
      });

      if (paymentResult.error) {
        setError(paymentResult.error.message);
        toast.error(paymentResult.error.message);
      } else {
        if (paymentResult.paymentIntent.status === 'succeeded') {
          toast.success('Payment successful!');
          navigate(`/my-tickets/${bookingId}`);
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment failed');
      setError('An error occurred during payment processing.');
    } finally {
      setIsLoading(false);
    }
  };

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': { color: '#aab7c4' },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-6">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h4 className="text-md font-semibold text-slate-900 mb-4">{isMockPayment ? 'Test card payment' : 'Card Details'}</h4>
        {isMockPayment ? <div className="rounded-xl border border-mint-200 bg-mint-50 p-4 text-sm text-mint-700">Mock payments are enabled for development. No real card details are collected.</div> : <div className="p-4 border border-slate-300 rounded-md bg-slate-50"><CardElement options={cardElementOptions} /></div>}
        {error && <div className="mt-2 text-sm text-red-600">{error}</div>}
        <div className="mt-6">
          <Button 
            type="submit" 
            className="w-full" 
            size="lg" 
            isLoading={isLoading} 
            disabled={!isMockPayment && !stripe}
          >
            Pay with Card
          </Button>
        </div>
      </div>
    </form>
  );
};

export default StripeCheckout;
