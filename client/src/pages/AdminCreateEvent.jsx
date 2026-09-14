import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EventForm from '../components/dashboard/EventForm';
import { createEvent } from '../api/events';
import { getUsers } from '../api/admin';
import { toast } from '../utils/toast';
import Spinner from '../components/ui/Spinner';

const AdminCreateEvent = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [organizers, setOrganizers] = useState([]);
  const [selectedOrganizerId, setSelectedOrganizerId] = useState('');
  const [fetchingOrganizers, setFetchingOrganizers] = useState(true);

  useEffect(() => {
    getUsers({ role: 'ORGANIZER', limit: 100 })
      .then(res => {
        const list = res.data.data || [];
        setOrganizers(list);
        if (list.length > 0) setSelectedOrganizerId(list[0].id);
      })
      .catch(() => toast.error('Failed to load organizers'))
      .finally(() => setFetchingOrganizers(false));
  }, []);

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    try {
      const payload = { ...formData, organizerId: selectedOrganizerId || undefined };
      await createEvent(payload);
      toast.success('Event created successfully!');
      navigate('/admin/events');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create event');
    } finally {
      setIsLoading(false);
    }
  };

  if (fetchingOrganizers) return <Spinner fullPage label="Loading..." />;

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <p className="eyebrow text-coral-600 mb-2">Admin</p>
        <h1 className="display-font text-3xl font-bold text-ink">Create Event</h1>
        <p className="text-slate-500 mt-1">Create an event and assign it to any organizer.</p>
      </div>

      {/* Organizer Selector */}
      <div className="bg-white rounded-2xl border border-ink/8 p-5 shadow-sm">
        <label className="block text-sm font-bold text-ink mb-2">
          Assign to Organizer
        </label>
        {organizers.length === 0 ? (
          <p className="text-sm text-slate-400">No organizer accounts found. <a href="/admin/users" className="text-coral-600 font-semibold hover:underline">Create one first.</a></p>
        ) : (
          <select
            value={selectedOrganizerId}
            onChange={(e) => setSelectedOrganizerId(e.target.value)}
            className="w-full border border-ink/15 rounded-xl px-4 py-2.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-coral-400 bg-cream"
          >
            {organizers.map(org => (
              <option key={org.id} value={org.id}>{org.name} ({org.email})</option>
            ))}
          </select>
        )}
      </div>

      <EventForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
};

export default AdminCreateEvent;
