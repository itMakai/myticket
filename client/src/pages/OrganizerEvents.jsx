import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getOrganizerEvents } from '../api/dashboard';
import { deleteEvent } from '../api/events';
import { formatDate } from '../utils/formatters';
import { toast } from '../utils/toast';
import { IoAddCircleOutline, IoCalendarOutline, IoLocationOutline, IoPeopleOutline, IoSettingsOutline, IoTrashOutline, IoLinkOutline } from 'react-icons/io5';
import Button from '../components/ui/Button';

const STATUS_STYLES = {
  DRAFT: 'bg-slate-100 text-slate-600',
  PUBLISHED: 'bg-mint-100 text-mint-700',
  CANCELLED: 'bg-red-100 text-red-600',
  COMPLETED: 'bg-ink/10 text-ink',
};

const OrganizerEvents = () => {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await getOrganizerEvents();
      setEvents(res.data);
    } catch (error) {
      toast.error('Failed to load events');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    try {
      await deleteEvent(id);
      toast.success('Event deleted successfully');
      setEvents(events.filter(e => e.id !== id));
    } catch (error) {
      toast.error('Failed to delete event. It might have bookings.');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="eyebrow text-coral-600 mb-2">Manage</p>
          <h1 className="display-font text-3xl font-bold text-ink">My Events</h1>
        </div>
        <Link to="/dashboard/create">
          <Button className="gap-2 w-full sm:w-auto">
            <IoAddCircleOutline className="w-5 h-5" />
            Create New Event
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-3xl border border-ink/8 shadow-premium overflow-hidden">
        {isLoading ? (
          <div className="p-10 space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-20 w-full shimmer-bg rounded-xl" />
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="p-16 text-center">
            <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4">
              <IoCalendarOutline className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="display-font text-xl font-bold text-ink mb-2">No events yet</h3>
            <p className="text-slate-400 mb-6 max-w-sm mx-auto">Create your first event to start selling tickets and managing attendees.</p>
            <Link to="/dashboard/create">
              <Button>Create your first event</Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ink/8 bg-cream/50">
                  <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Event Details</th>
                  <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Tickets Sold</th>
                  <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/8">
                {events.map((event) => {
                  const soldCount = event.ticketTypes?.reduce((acc, t) => acc + t.sold, 0) || 0;
                  const capacity = event.maxCapacity;
                  const soldPercentage = capacity ? Math.min(100, Math.round((soldCount / capacity) * 100)) : 0;

                  return (
                    <tr key={event.id} className="hover:bg-cream/30 transition-colors group">
                      <td className="p-5">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-xl overflow-hidden bg-ink/5 flex-shrink-0">
                            {event.bannerImage ? (
                              <img src={event.bannerImage} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-coral-50 text-coral-300 font-bold display-font text-xl">
                                {event.title.charAt(0)}
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-ink mb-1 group-hover:text-coral-600 transition-colors line-clamp-1">{event.title}</p>
                            <div className="flex items-center gap-3 text-xs text-slate-500">
                              <span className="flex items-center gap-1"><IoCalendarOutline /> {formatDate(event.startDate)}</span>
                              <span className="flex items-center gap-1"><IoLocationOutline /> {event.venue}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-5">
                        <span className={`px-2.5 py-1 text-[11px] font-bold rounded-full ${STATUS_STYLES[event.status] || STATUS_STYLES.DRAFT}`}>
                          {event.status}
                        </span>
                      </td>
                      <td className="p-5">
                        <div className="w-full max-w-[150px]">
                          <div className="flex justify-between text-xs mb-1">
                            <span className="font-semibold text-ink">{soldCount} / {capacity}</span>
                            <span className="text-slate-400">{soldPercentage}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-cream rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${soldPercentage > 90 ? 'bg-coral-500' : 'bg-mint-500'}`} 
                              style={{ width: `${soldPercentage}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="p-5">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(`${window.location.origin}/events/${event.id}`);
                              toast.success('Shareable link copied!');
                            }}
                            className="p-2 text-slate-400 hover:text-[#48558d] hover:bg-[#e4e8f8] rounded-lg transition-colors"
                            title="Copy shareable link"
                          >
                            <IoLinkOutline className="w-5 h-5" />
                          </button>
                          <Link to={`/dashboard/events/${event.id}/attendees`} className="p-2 text-slate-400 hover:text-mint-600 hover:bg-mint-50 rounded-lg transition-colors" title="Manage Attendees">
                            <IoPeopleOutline className="w-5 h-5" />
                          </Link>
                          <Link to={`/dashboard/edit/${event.id}`} className="p-2 text-slate-400 hover:text-ink hover:bg-ink/5 rounded-lg transition-colors" title="Edit Event">
                            <IoSettingsOutline className="w-5 h-5" />
                          </Link>
                          <button onClick={() => handleDelete(event.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Event">
                            <IoTrashOutline className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizerEvents;
