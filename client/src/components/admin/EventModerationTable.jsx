import React from 'react';
import Button from '../ui/Button';
import { formatDate, getStatusColor } from '../../utils/formatters';

const EventModerationTable = ({ events, onUpdateStatus, onToggleFeature, isLoading }) => {
  if (isLoading) return <div className="p-8 text-center text-slate-500">Loading events...</div>;

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Event</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Organizer</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Date</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-200">
          {events?.map((event) => (
            <tr key={event.id}>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-slate-900">{event.title}</div>
                <div className="text-xs text-slate-500">{event.category} {event.isFeatured && <span className="ml-2 text-primary-600 font-semibold">Featured</span>}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                {event.organizer?.name || 'Unknown'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <select 
                  value={event.status} 
                  onChange={(e) => onUpdateStatus(event.id, e.target.value)}
                  className={`text-xs font-semibold rounded-full px-2 py-1 border-0 focus:ring-2 focus:ring-primary-500 ${getStatusColor(event.status)}`}
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                {formatDate(event.startDate)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onToggleFeature(event.id)}
                >
                  {event.isFeatured ? 'Unfeature' : 'Feature'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EventModerationTable;
