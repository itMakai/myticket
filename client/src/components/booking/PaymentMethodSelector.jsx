import React from 'react';
import { IoPhonePortraitOutline, IoCardOutline } from 'react-icons/io5';

const PaymentMethodSelector = ({ selected, onSelect }) => {
  return (
    <div className="space-y-4">
      <p className="eyebrow text-mint-700">Choose how to pay</p><h3 className="display-font text-2xl font-bold text-ink">Payment method</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => onSelect('MPESA')}
          className={`flex items-start p-4 rounded-xl border-2 text-left transition-colors ${
            selected === 'MPESA' 
              ? 'border-mint-500 bg-mint-50' 
              : 'border-ink/10 hover:border-mint-300 bg-white'
          }`}
        >
          <div className={`p-2 rounded-xl ${selected === 'MPESA' ? 'bg-mint-100 text-mint-700' : 'bg-cream text-slate-500'}`}>
            <IoPhonePortraitOutline className="w-6 h-6" />
          </div>
          <div className="ml-4">
            <h4 className="font-semibold text-slate-900">M-Pesa</h4>
            <p className="text-sm text-slate-500 mt-1">Pay quickly via M-Pesa STK push to your phone.</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelect('STRIPE')}
          className={`flex items-start p-4 rounded-xl border-2 text-left transition-colors ${
            selected === 'STRIPE' 
              ? 'border-coral-500 bg-coral-50' 
              : 'border-ink/10 hover:border-coral-200 bg-white'
          }`}
        >
          <div className={`p-2 rounded-xl ${selected === 'STRIPE' ? 'bg-coral-100 text-coral-600' : 'bg-cream text-slate-500'}`}>
            <IoCardOutline className="w-6 h-6" />
          </div>
          <div className="ml-4">
            <h4 className="font-semibold text-slate-900">Credit / Debit Card</h4>
            <p className="text-sm text-slate-500 mt-1">Pay securely with Visa, Mastercard, or Amex.</p>
          </div>
        </button>
      </div>
    </div>
  );
};

export default PaymentMethodSelector;
