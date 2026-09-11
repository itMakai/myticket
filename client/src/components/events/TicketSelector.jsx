import React, { useState, useMemo } from 'react';
import { IoAdd, IoRemove } from 'react-icons/io5';
import Button from '../ui/Button';
import { formatCurrency } from '../../utils/formatters';

const TicketSelector = ({ ticketTypes, onBook }) => {
  const [selections, setSelections] = useState({});

  const handleQuantityChange = (typeId, delta, maxAvailable) => {
    setSelections(prev => {
      const current = prev[typeId] || 0;
      const next = current + delta;
      if (next < 0 || next > maxAvailable) return prev;
      if (next === 0) {
        const { [typeId]: _, ...rest } = prev;
        return rest;
      }
      return { [typeId]: next };
    });
  };

  const totalAmount = useMemo(() => {
    return Object.entries(selections).reduce((total, [typeId, qty]) => {
      const type = ticketTypes.find(t => t.id === typeId);
      return total + (type ? type.price * qty : 0);
    }, 0);
  }, [selections, ticketTypes]);

  const totalTickets = useMemo(() => {
    return Object.values(selections).reduce((a, b) => a + b, 0);
  }, [selections]);

  const handleBook = () => {
    const selectedTickets = Object.entries(selections).map(([typeId, quantity]) => ({
      ticketTypeId: typeId,
      quantity,
      type: ticketTypes.find(t => t.id === typeId)
    }));
    onBook(selectedTickets);
  };

  return (
    <div className="bg-white rounded-3xl border border-ink/10 shadow-xl shadow-ink/5 p-6">
      <p className="eyebrow text-coral-600 mb-2">Reserve your spot</p><h3 className="display-font text-2xl font-bold text-ink mb-5">Select tickets</h3>
      <div className="space-y-4">
        {ticketTypes.map(type => {
          const available = type.quantity - type.sold;
          const isSoldOut = available <= 0;
          const selected = selections[type.id] || 0;

          return (
            <div key={type.id} className={`flex items-center justify-between p-4 rounded-2xl border ${selected > 0 ? 'border-coral-400 bg-coral-50' : 'border-ink/10'} transition-colors`}>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-slate-900">{type.name}</h4>
                  {isSoldOut && <span className="bg-coral-100 text-coral-700 text-xs font-bold px-2 py-0.5 rounded-full">Sold Out</span>}
                </div>
                <p className="text-sm text-slate-500 mt-1">{type.description}</p>
                <div className="mt-2 font-bold text-coral-600">{formatCurrency(type.price)}</div>
              </div>
              <div className="ml-4 flex items-center bg-cream rounded-xl border border-ink/10">
                <button
                  onClick={() => handleQuantityChange(type.id, -1, available)}
                  disabled={isSoldOut || selected === 0}
                  className="p-2 text-slate-500 hover:text-slate-700 disabled:opacity-50"
                >
                  <IoRemove />
                </button>
                <span className="w-8 text-center font-medium text-slate-900">{selected}</span>
                <button
                  onClick={() => handleQuantityChange(type.id, 1, available)}
                  disabled={isSoldOut || selected >= available || selected >= 10}
                  className="p-2 text-slate-500 hover:text-slate-700 disabled:opacity-50"
                >
                  <IoAdd />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-ink/10">
        <div className="flex items-center justify-between mb-4">
          <span className="text-slate-600">Total Amount</span>
          <span className="text-2xl font-bold text-slate-900">{formatCurrency(totalAmount)}</span>
        </div>
        <Button 
          className="w-full" 
          size="lg" 
          disabled={totalTickets === 0}
          onClick={handleBook}
        >
          {totalTickets > 0 ? `Book ${totalTickets} Ticket${totalTickets > 1 ? 's' : ''}` : 'Select tickets to book'}
        </Button>
      </div>
    </div>
  );
};

export default TicketSelector;
