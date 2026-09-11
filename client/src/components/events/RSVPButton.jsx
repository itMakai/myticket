import React from 'react';
import Button from '../ui/Button';

const RSVPButton = ({ eventId, currentStatus, rsvpCount, onRsvp, isLoading }) => {
  return (
    <div className="bg-white rounded-3xl border border-ink/10 shadow-xl shadow-ink/5 p-6 text-center">
      <p className="eyebrow text-mint-700 mb-2">Free entry</p><h3 className="display-font text-2xl font-bold text-ink mb-2">Are you going?</h3>
      <p className="text-sm text-slate-500 mb-6">{rsvpCount} people are attending this event.</p>
      
      <div className="flex flex-col space-y-3">
        <Button
          variant={currentStatus === 'GOING' ? 'primary' : 'outline'}
          className={currentStatus === 'GOING' ? 'bg-green-600 hover:bg-green-700 focus:ring-green-500' : ''}
          onClick={() => onRsvp('GOING')}
          isLoading={isLoading}
        >
          Going
        </Button>
        <Button
          variant={currentStatus === 'MAYBE' ? 'primary' : 'outline'}
          className={currentStatus === 'MAYBE' ? 'bg-yellow-500 hover:bg-yellow-600 focus:ring-yellow-400' : ''}
          onClick={() => onRsvp('MAYBE')}
          isLoading={isLoading}
        >
          Maybe
        </Button>
        <Button
          variant={currentStatus === 'NOT_GOING' ? 'primary' : 'outline'}
          className={currentStatus === 'NOT_GOING' ? 'bg-slate-600 hover:bg-slate-700 focus:ring-slate-500' : ''}
          onClick={() => onRsvp('NOT_GOING')}
          isLoading={isLoading}
        >
          Not Going
        </Button>
      </div>
    </div>
  );
};

export default RSVPButton;
