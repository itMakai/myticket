import React from 'react';
import { IoTicketOutline, IoCashOutline, IoCalendarOutline, IoTrendingUpOutline } from 'react-icons/io5';
import { formatCurrency } from '../../utils/formatters';

const cards = (stats) => [
  {
    title: 'Total Revenue',
    value: formatCurrency(stats?.totalRevenue || 0),
    icon: IoCashOutline,
    iconColor: 'text-mint-700',
    iconBg: 'bg-mint-100',
    borderColor: 'border-mint-100',
    trend: '+12%',
    trendUp: true,
  },
  {
    title: 'Tickets Sold',
    value: stats?.ticketsSold || 0,
    icon: IoTicketOutline,
    iconColor: 'text-coral-600',
    iconBg: 'bg-coral-100',
    borderColor: 'border-coral-100',
    trend: '+8%',
    trendUp: true,
  },
  {
    title: 'Total Events',
    value: stats?.totalEvents || 0,
    icon: IoCalendarOutline,
    iconColor: 'text-[#48558d]',
    iconBg: 'bg-[#e4e8f8]',
    borderColor: 'border-[#ccd0f0]',
    trend: 'All time',
    trendUp: null,
  },
  {
    title: 'Upcoming Events',
    value: stats?.upcomingEvents || 0,
    icon: IoTrendingUpOutline,
    iconColor: 'text-[#9a651c]',
    iconBg: 'bg-[#f8e8c9]',
    borderColor: 'border-[#e8d0a0]',
    trend: 'Scheduled',
    trendUp: null,
  },
];

const SkeletonCard = () => (
  <div className="bg-white p-6 rounded-2xl border border-ink/8 shadow-card">
    <div className="flex items-center justify-between mb-5">
      <div className="h-12 w-12 shimmer-bg rounded-xl" />
      <div className="h-5 w-14 shimmer-bg rounded-full" />
    </div>
    <div className="h-4 w-24 shimmer-bg rounded mb-3" />
    <div className="h-8 w-28 shimmer-bg rounded" />
  </div>
);

const StatsCards = ({ stats, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards(stats).map((card, i) => (
        <div
          key={i}
          className={`bg-white p-6 rounded-2xl border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 animate-fade-in-up`}
          style={{ animationDelay: `${i * 80}ms`, borderColor: 'rgba(23,33,43,0.08)' }}
        >
          <div className="flex items-center justify-between mb-5">
            <div className={`p-3 rounded-xl ${card.iconBg} ${card.iconColor}`}>
              <card.icon className="w-6 h-6" />
            </div>
            {card.trend && (
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                card.trendUp === true
                  ? 'text-mint-700 bg-mint-50'
                  : card.trendUp === false
                  ? 'text-coral-600 bg-coral-50'
                  : 'text-slate-500 bg-slate-100'
              }`}>
                {card.trend}
              </span>
            )}
          </div>
          <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider">{card.title}</h3>
          <p className="display-font text-3xl font-bold text-ink mt-1">{card.value}</p>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
