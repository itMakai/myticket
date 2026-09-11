import React from 'react';
import { IoPeopleOutline, IoTicketOutline, IoCashOutline, IoCalendarOutline } from 'react-icons/io5';
import { formatCurrency } from '../../utils/formatters';

const PlatformStats = ({ stats, isLoading }) => {
  if (isLoading) {
    return <div className="animate-pulse space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[1,2,3,4].map(i => <div key={i} className="h-32 bg-white/70 rounded-2xl border border-ink/10"></div>)}
      </div>
    </div>;
  }

  const cards = [
    { title: 'Total Users', value: stats?.totalUsers || 0, icon: IoPeopleOutline, color: 'text-coral-600', bg: 'bg-coral-100' },
    { title: 'Total Events', value: stats?.totalEvents || 0, icon: IoCalendarOutline, color: 'text-[#48558d]', bg: 'bg-[#e4e8f8]' },
    { title: 'Total Bookings', value: stats?.totalBookings || 0, icon: IoTicketOutline, color: 'text-[#9a651c]', bg: 'bg-[#f8e8c9]' },
    { title: 'Total Revenue', value: formatCurrency(stats?.totalRevenue || 0), icon: IoCashOutline, color: 'text-mint-700', bg: 'bg-mint-100' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-ink/10 hover:shadow-md transition-shadow">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${card.bg} ${card.color}`}>
              <card.icon className="w-6 h-6" />
            </div>
            <h3 className="text-slate-500 text-sm font-medium">{card.title}</h3>
            <p className="display-font text-3xl font-bold text-ink mt-1">{card.value}</p>
          </div>
        ))}
      </div>
      
      {/* Real app would include charts here like User signups over time */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-ink/10">
        <h3 className="display-font text-xl font-bold text-ink mb-4">Recent platform activity</h3>
        <div className="space-y-4">
          <p className="text-slate-500 italic">Detailed charts and activity feeds would appear here in production.</p>
        </div>
      </div>
    </div>
  );
};

export default PlatformStats;
