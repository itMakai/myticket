import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import EventForm from '../components/dashboard/EventForm';
import { getEvent, updateEvent } from '../api/events';
import { toast } from '../utils/toast';
import Spinner from '../components/ui/Spinner';

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [eventData, setEventData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const fetchEventData = async () => {
      try {
        const response = await getEvent(id);
        setEventData({
          ...response.data,
          startDate: response.data.startDate.slice(0, 16),
          endDate: response.data.endDate.slice(0, 16)
        });
      } catch (error) {
        toast.error('Failed to load event data');
        navigate('/dashboard');
      } finally {
        setIsLoading(false);
      }
    };
    fetchEventData();
  }, [id, navigate]);

  const handleSubmit = async (formData) => {
    setIsUpdating(true);
    try {
      await updateEvent(id, formData);
      toast.success('Event updated successfully!');
      navigate('/dashboard/events');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update event');
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) return <Spinner fullPage />;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div><p className="eyebrow text-coral-600 mb-2">Keep it fresh</p><h1 className="display-font text-3xl font-bold text-ink">Edit event</h1><p className="text-slate-500 mt-2">Update the details, tickets, or timing before your next crowd arrives.</p></div>
      <EventForm initialData={eventData} onSubmit={handleSubmit} isLoading={isUpdating} />
    </div>
  );
};

export default EditEvent;
