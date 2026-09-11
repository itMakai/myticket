import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../ui/Input';
import Button from '../ui/Button';
import useBookingStore from '../../store/bookingStore';
import { toast } from '../../utils/toast';

const MpesaCheckout = ({ bookingData, amount }) => {
  const [phone, setPhone] = useState('254');
  const { createBooking, isLoading } = useBookingStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (phone.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }

    try {
      const response = await createBooking({
        ...bookingData,
        paymentMethod: 'MPESA',
        mpesaPhone: phone.startsWith('+') ? phone : `+${phone}`
      });
      navigate(`/checkout/mpesa-pending?bookingId=${response.id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to initiate payment');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-6">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h4 className="text-md font-semibold text-slate-900 mb-4">M-Pesa Details</h4>
        <Input
          label="M-Pesa Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
          placeholder="254712345678"
          helperText="Enter the M-Pesa registered number that will receive the prompt (start with 254)."
          required
        />
        <div className="mt-6">
          <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white" size="lg" isLoading={isLoading}>
            Pay with M-Pesa
          </Button>
        </div>
      </div>
    </form>
  );
};

export default MpesaCheckout;
