import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EventModerationTable from '../components/admin/EventModerationTable';
import { getAdminEvents, updateEventStatus, featureEvent, deleteAdminEvent } from '../api/admin';
import { toast } from '../utils/toast';
import Button from '../components/ui/Button';
import { IoAddCircleOutline } from 'react-icons/io5';

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const response = await getAdminEvents();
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
      setEvents(events.map(e => e.id === id ? { ...e, status } : e));
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleToggleFeature = async (id) => {
    try {
      await featureEvent(id);
      toast.success('Feature status updated');
      setEvents(events.map(e => e.id === id ? { ...e, isFeatured: !e.isFeatured } : e));
    } catch (error) {
      toast.error('Failed to feature event');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event? All bookings will also be removed.')) return;
    try {
      await deleteAdminEvent(id);
      toast.success('Event deleted');
      setEvents(events.filter(e => e.id !== id));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete event');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="eyebrow text-coral-600 mb-2">Keep the calendar brilliant</p>
          <h1 className="display-font text-3xl font-bold text-ink">Manage events</h1>
          <p className="text-slate-500 mt-2">Review, feature, and guide what gets seen.</p>
        </div>
        <Link to="/admin/events/create">
          <Button className="gap-2 w-full sm:w-auto">
            <IoAddCircleOutline className="w-5 h-5" />
            Create Event
          </Button>
        </Link>
      </div>
      <EventModerationTable
        events={events}
        onUpdateStatus={handleUpdateStatus}
        onToggleFeature={handleToggleFeature}
        onDelete={handleDelete}
        isLoading={isLoading}
      />
    </div>
  );
};

export default AdminEvents;
