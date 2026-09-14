import React from 'react';
import { Link } from 'react-router-dom';
import { IoCreateOutline, IoTrashOutline, IoStarOutline, IoStar } from 'react-icons/io5';
import { formatDate } from '../../utils/formatters';

const STATUS_STYLES = {
  DRAFT: 'bg-slate-100 text-slate-600',
  PUBLISHED: 'bg-mint-100 text-mint-700',
  CANCELLED: 'bg-red-100 text-red-600',
  COMPLETED: 'bg-ink/10 text-ink',
};

const EventModerationTable = ({ events, onUpdateStatus, onToggleFeature, onDelete, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl border border-ink/8 p-8 space-y-4">
        {[1, 2, 3].map(i => <div key={i} className="h-16 shimmer-bg rounded-xl" />)}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-3xl border border-ink/8 shadow-premium">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-ink/8 bg-cream/50">
            <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Event</th>
            <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Organizer</th>
            <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
            <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
            <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/8">
          {events?.length === 0 && (
            <tr><td colSpan={5} className="p-10 text-center text-slate-400">No events found.</td></tr>
          )}
          {events?.map((event) => (
            <tr key={event.id} className="hover:bg-cream/30 transition-colors group">
              <td className="p-5">
                <div className="font-bold text-ink text-sm line-clamp-1">{event.title}</div>
                <div className="text-xs text-slate-500 flex items-center gap-2">
                  <span>{event.category}</span>
                  {event.isFeatured && <span className="text-amber-500 font-bold">⭐ Featured</span>}
                </div>
              </td>
              <td className="p-5 text-sm text-slate-500">{event.organizer?.name || 'Unknown'}</td>
              <td className="p-5">
                <select
                  value={event.status}
                  onChange={(e) => onUpdateStatus(event.id, e.target.value)}
                  className={`text-xs font-bold rounded-full px-3 py-1.5 border-0 cursor-pointer focus:ring-2 focus:ring-coral-400 ${STATUS_STYLES[event.status] || STATUS_STYLES.DRAFT}`}
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </td>
              <td className="p-5 text-sm text-slate-500">{formatDate(event.startDate)}</td>
              <td className="p-5">
                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onToggleFeature(event.id)}
                    className={`p-2 rounded-lg transition-colors ${event.isFeatured ? 'text-amber-500 hover:bg-amber-50' : 'text-slate-400 hover:text-amber-500 hover:bg-amber-50'}`}
                    title={event.isFeatured ? 'Unfeature' : 'Feature'}
                  >
                    {event.isFeatured ? <IoStar className="w-4 h-4" /> : <IoStarOutline className="w-4 h-4" />}
                  </button>
                  <Link
                    to={`/dashboard/edit/${event.id}`}
                    className="p-2 text-slate-400 hover:text-ink hover:bg-ink/5 rounded-lg transition-colors"
                    title="Edit event"
                  >
                    <IoCreateOutline className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => onDelete(event.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete event"
                  >
                    <IoTrashOutline className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EventModerationTable;
