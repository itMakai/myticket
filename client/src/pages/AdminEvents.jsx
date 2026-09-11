import React, { useEffect, useState } from 'react';
import EventModerationTable from '../components/admin/EventModerationTable';
import { getAdminEvents, updateEventStatus, featureEvent } from '../api/admin';
import { toast } from '../utils/toast';

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const response = await getAdminEvents();
      setEvents(response.data.events || []);
      setEvents(response.data.data || []);
    } catch (error) {
      toast.error('Failed to load events');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await updateEventStatus(id, { status });
      toast.success('Event status updated');
      fetchEvents();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleToggleFeature = async (id) => {
    try {
      await featureEvent(id);
      toast.success('Event feature status updated');
      fetchEvents();
    } catch (error) {
      toast.error('Failed to feature event');
    }
  };

  return (
    <div className="space-y-6">
      <div><p className="eyebrow text-coral-600 mb-2">Keep the calendar brilliant</p><h1 className="display-font text-3xl font-bold text-ink">Manage events</h1><p className="text-slate-500 mt-2">Review, feature, and guide what gets seen.</p></div>
      <EventModerationTable 
        events={events} 
        onUpdateStatus={handleUpdateStatus} 
        onToggleFeature={handleToggleFeature} 
        isLoading={isLoading} 
      />
    </div>
  );
};

export default AdminEvents;
