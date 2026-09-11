import React, { useEffect, useState } from 'react';
import PlatformStats from '../components/admin/PlatformStats';
import { getAdminStats } from '../api/admin';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getAdminStats();
        setStats(response.data);
      } catch (error) {
        console.error('Failed to fetch admin stats', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-8">
      <div><p className="eyebrow text-coral-600 mb-2">Command centre</p><h1 className="display-font text-3xl font-bold text-ink">Platform overview</h1><p className="text-slate-500 mt-2">A quick read on what is happening across MyTicket.</p></div>
      <PlatformStats stats={stats} isLoading={isLoading} />
    </div>
  );
};

export default AdminDashboard;
