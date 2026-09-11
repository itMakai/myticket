import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventForm from '../components/dashboard/EventForm';
import { createEvent } from '../api/events';
import { toast } from '../utils/toast';
import { getErrorMessage } from '../utils/errors';

const CreateEvent = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    setSubmitError('');
    try {
      const response = await createEvent(formData);
      toast.success('Event created successfully!');
        navigate(`/dashboard/events/${response.data.id}/attendees`);
    } catch (error) {
      const message = getErrorMessage(error, 'Failed to create event');
      setSubmitError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div><p className="eyebrow text-coral-600 mb-2">Bring people together</p><h1 className="display-font text-3xl font-bold text-ink">Create a new event</h1><p className="text-slate-500 mt-2">Shape the details, set your tickets, and publish when it feels right.</p></div>
      {submitError && <div role="alert" className="rounded-2xl border border-coral-200 bg-coral-50 px-5 py-4 text-sm text-coral-700"><strong className="block mb-1">We could not publish this event</strong>{submitError}</div>}
      <EventForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
};

export default CreateEvent;
