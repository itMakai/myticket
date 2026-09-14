import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import useBookingStore from '../../store/bookingStore';
import { toast } from '../../utils/toast';

const MpesaCheckout = ({ bookingData, amount, isGuest = false }) => {
  const [phone, setPhone] = useState('254');
  const { createBooking, guestCreateBooking, isLoading } = useBookingStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (phone.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }

    const mpesaPhone = phone.startsWith('+') ? phone : `+${phone}`;
    const payload = { ...bookingData, paymentMethod: 'MPESA', mpesaPhone };

    try {
      let response;
      if (isGuest) {
        response = await guestCreateBooking(payload);
      } else {
        response = await createBooking(payload);
      }
      const bookingId = response.booking?.id || response.id;
      navigate(`/checkout/mpesa-pending?bookingId=${bookingId}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to initiate payment');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="bg-white p-6 rounded-3xl border border-ink/8 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <div className="h-10 w-10 rounded-xl bg-green-100 flex items-center justify-center">
            <span className="text-green-700 font-black text-sm">M</span>
          </div>
          <div>
            <h4 className="font-bold text-ink">Pay via M-Pesa</h4>
            <p className="text-xs text-slate-400">You'll receive a payment prompt on your phone</p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-bold text-ink">M-Pesa Phone Number</label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">+</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="254712345678"
              className="w-full pl-8 pr-4 py-3 rounded-xl border border-ink/15 bg-cream text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
              required
            />
          </div>
          <p className="text-xs text-slate-400">Enter the M-Pesa registered number that will receive the prompt (start with 254).</p>
        </div>

        <div className="mt-6">
          <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white" size="lg" isLoading={isLoading}>
            Pay KES {amount?.toLocaleString()} with M-Pesa
          </Button>
        </div>
      </div>
    </form>
  );
};

export default MpesaCheckout;
