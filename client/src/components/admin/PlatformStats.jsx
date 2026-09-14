import React, { useEffect, useState } from 'react';
import { IoPeopleOutline, IoTicketOutline, IoCashOutline, IoCalendarOutline, IoTrendingUpOutline } from 'react-icons/io5';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { getAdminBookings } from '../../api/admin';

const STATUS_DOT = {
  CONFIRMED: 'bg-mint-500',
  PENDING_PAYMENT: 'bg-amber-400',
  CANCELLED: 'bg-red-400',
};

const PlatformStats = ({ stats, isLoading }) => {
  const [recentBookings, setRecentBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(true);

  useEffect(() => {
    getAdminBookings({ limit: 8 })
      .then(res => setRecentBookings(res.data.data || []))
      .catch(() => {})
      .finally(() => setBookingsLoading(false));
  }, []);

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-white/70 rounded-2xl border border-ink/10" />)}
        </div>
      </div>
    );
  }

  const cards = [
    { title: 'Total Users', value: stats?.totalUsers || 0, icon: IoPeopleOutline, color: 'text-coral-600', bg: 'bg-coral-100', suffix: 'members' },
    { title: 'Total Events', value: stats?.totalEvents || 0, icon: IoCalendarOutline, color: 'text-[#48558d]', bg: 'bg-[#e4e8f8]', suffix: 'events' },
    { title: 'Total Bookings', value: stats?.totalBookings || 0, icon: IoTicketOutline, color: 'text-[#9a651c]', bg: 'bg-[#f8e8c9]', suffix: 'tickets' },
    { title: 'Total Revenue', value: formatCurrency(stats?.totalRevenue || 0), icon: IoCashOutline, color: 'text-mint-700', bg: 'bg-mint-100', suffix: 'earned' },
  ];

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-ink/10 hover:shadow-md transition-shadow">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${card.bg} ${card.color}`}>
              <card.icon className="w-5 h-5" />
            </div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{card.title}</p>
            <p className="display-font text-3xl font-bold text-ink mt-1">{card.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{card.suffix}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Bookings */}
        <div className="bg-white p-6 rounded-2xl border border-ink/10 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-8 w-8 bg-coral-100 rounded-xl flex items-center justify-center">
              <IoTrendingUpOutline className="w-4 h-4 text-coral-600" />
            </div>
            <h3 className="display-font text-lg font-bold text-ink">Recent Bookings</h3>
          </div>
          {bookingsLoading ? (
            <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-10 shimmer-bg rounded-lg"/>)}</div>
          ) : recentBookings.length === 0 ? (
            <p className="text-slate-400 text-sm">No bookings yet.</p>
          ) : (
            <div className="space-y-3">
              {recentBookings.map(b => (
                <div key={b.id} className="flex items-center justify-between py-2 border-b border-ink/5 last:border-0">
                  <div>
                    <p className="text-sm font-semibold text-ink">{b.user?.name}</p>
                    <p className="text-xs text-slate-400 line-clamp-1">{b.event?.title}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`w-2 h-2 rounded-full ${STATUS_DOT[b.status] || 'bg-slate-300'}`} />
                    <span className="text-xs font-semibold text-slate-500">{formatCurrency(b.totalPrice)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Signups */}
        <div className="bg-white p-6 rounded-2xl border border-ink/10 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-8 w-8 bg-[#e4e8f8] rounded-xl flex items-center justify-center">
              <IoPeopleOutline className="w-4 h-4 text-[#48558d]" />
            </div>
            <h3 className="display-font text-lg font-bold text-ink">Recent Signups</h3>
          </div>
          {!stats?.recentUsers?.length ? (
            <p className="text-slate-400 text-sm">No recent signups.</p>
          ) : (
            <div className="space-y-3">
              {stats.recentUsers.map(u => (
                <div key={u.id} className="flex items-center gap-3 py-2 border-b border-ink/5 last:border-0">
                  <div className="h-8 w-8 rounded-full bg-coral-100 flex items-center justify-center text-coral-600 font-bold text-sm flex-shrink-0">
                    {u.name?.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{u.name}</p>
                    <p className="text-xs text-slate-400">{u.email}</p>
                  </div>
                  <span className="ml-auto text-xs text-slate-400">{formatDate(u.createdAt)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlatformStats;
