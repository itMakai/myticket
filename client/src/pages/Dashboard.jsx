import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatsCards from '../components/dashboard/StatsCards';
import SalesChart from '../components/dashboard/SalesChart';
import { getStats, getOrganizerEvents } from '../api/dashboard';
import { formatDate } from '../utils/formatters';
import { getErrorMessage } from '../utils/errors';
import { toast } from '../utils/toast';
import { IoAddCircleOutline, IoArrowForward, IoCalendarOutline } from 'react-icons/io5';
import Button from '../components/ui/Button';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoadError('');
      setIsLoading(true);
      try {
        const [statsRes, eventsRes] = await Promise.all([
          getStats(),
          getOrganizerEvents({ limit: 5 })
        ]);
        setStats(statsRes.data);
        setEvents(eventsRes.data);
      } catch (error) {
        setLoadError(getErrorMessage(error, 'We could not load your dashboard.'));
        toast.error(getErrorMessage(error, 'We could not load your dashboard.'));
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <p className="eyebrow text-coral-600 mb-2">Your creative headquarters</p>
          <h1 className="display-font text-3xl font-bold text-ink">Organizer Dashboard</h1>
        </div>
        <Link to="/dashboard/create">
          <Button className="gap-2">
            <IoAddCircleOutline className="w-5 h-5" />
            Create Event
          </Button>
        </Link>
      </div>

      {loadError && (
        <div role="alert" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-coral-200 bg-coral-50 px-5 py-4 text-coral-700">
          <span>{loadError}</span>
          <button type="button" onClick={() => window.location.reload()} className="font-bold underline underline-offset-4 whitespace-nowrap">
            Try again
          </button>
        </div>
      )}

      <StatsCards stats={stats} isLoading={isLoading} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-ink/8 shadow-card">
          <h3 className="display-font text-xl font-bold text-ink mb-6">Revenue Overview</h3>
          <SalesChart data={stats?.revenueData || []} type="line" />
        </div>

        {/* Recent events */}
        <div className="bg-white p-6 rounded-2xl border border-ink/8 shadow-card">
          <div className="flex items-center justify-between mb-5">
            <h3 className="display-font text-xl font-bold text-ink">Recent Events</h3>
            <IoCalendarOutline className="w-5 h-5 text-slate-300" />
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-16 shimmer-bg rounded-xl" />
              ))}
            </div>
          ) : events.length > 0 ? (
            <div className="space-y-2">
              {events.map(event => (
                <div key={event.id} className="flex items-center justify-between p-3 hover:bg-cream rounded-xl border border-transparent hover:border-ink/8 transition-all duration-200 group">
                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm text-ink truncate max-w-[130px] group-hover:text-coral-600 transition-colors">{event.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{formatDate(event.startDate)}</p>
                  </div>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <Link
                      to={`/dashboard/edit/${event.id}`}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      Edit
                    </Link>
                    <Link
                      to={`/dashboard/events/${event.id}/attendees`}
                      className="px-3 py-1.5 text-xs font-semibold text-coral-600 bg-coral-50 hover:bg-coral-100 rounded-lg transition-colors"
                    >
                      Attendees
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-slate-400">
              <IoCalendarOutline className="w-8 h-8 mx-auto mb-3 text-slate-200" />
              <p className="text-sm">No events created yet.</p>
            </div>
          )}

          <Link
            to="/dashboard/events"
            className="flex items-center justify-center gap-1 mt-5 text-sm text-slate-500 hover:text-ink font-medium transition-colors group"
          >
            View all events
            <IoArrowForward className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
