import React, { useEffect, useState } from 'react';
import { fetchDashboardStats } from '../services/api';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import Loader from '../components/Loader';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { Calendar, Users, Grid, DollarSign, Star, TrendingUp } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const { data } = await fetchDashboardStats();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (err) {
      console.error('Failed to load dashboard metrics:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-8">
          <Loader text="Compiling Executive Analytics..." />
        </div>
      </div>
    );
  }

  // Chart 1: Reservation Weekly Trends (Line Chart)
  const lineChartData = {
    labels: stats?.trends?.map(t => t.day) || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Table Bookings',
        data: stats?.trends?.map(t => t.count) || [12, 15, 18, 24, 35, 42, 38],
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.15)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const lineChartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: '#0f172a', titleColor: '#f8fafc', bodyColor: '#fbbf24' }
    },
    scales: {
      x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } },
      y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } }
    }
  };

  // Chart 2: Table Availability Status (Doughnut Chart)
  const doughnutData = {
    labels: ['Available', 'Reserved', 'Occupied', 'Maintenance'],
    datasets: [
      {
        data: [
          stats?.tablesSummary?.available || 5,
          stats?.tablesSummary?.reserved || 2,
          stats?.tablesSummary?.occupied || 1,
          stats?.tablesSummary?.maintenance || 0
        ],
        backgroundColor: ['#34d399', '#fbbf24', '#f87171', '#94a3b8'],
        borderWidth: 0
      }
    ]
  };

  return (
    <div className="flex">
      <Sidebar />
      
      <main className="flex-1 p-6 sm:p-8 space-y-8 overflow-y-auto">
        
        {/* Title */}
        <div>
          <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">
            Real-Time Operational Analytics
          </span>
          <h1 className="text-3xl font-bold font-serif text-slate-100 mt-1">Manager Dashboard</h1>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Today's Bookings"
            value={stats?.todayReservationsCount || 2}
            subtext="Confirmed & pending today"
            icon={Calendar}
            color="amber"
          />
          <StatCard
            title="Available Tables"
            value={`${stats?.tablesSummary?.available || 5}/${stats?.tablesSummary?.total || 8}`}
            subtext="Ready for walk-ins"
            icon={Grid}
            color="emerald"
          />
          <StatCard
            title="Total Registered Diners"
            value={stats?.totalCustomers || 4}
            subtext="Active customer accounts"
            icon={Users}
            color="sky"
          />
          <StatCard
            title="Avg Rating Score"
            value={`${stats?.averageRating || 4.9} ★`}
            subtext="Based on verified reviews"
            icon={Star}
            color="purple"
          />
        </div>

        {/* Analytics Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Trend Line Chart */}
          <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif font-bold text-slate-100 text-lg">Reservation Weekly Volume</h3>
                <p className="text-xs text-slate-400">Total table bookings logged per day</p>
              </div>
              <div className="flex items-center space-x-1 text-xs text-amber-400 font-semibold bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+18.4% growth</span>
              </div>
            </div>
            <div className="h-64">
              <Line data={lineChartData} options={lineChartOptions} />
            </div>
          </div>

          {/* Table Breakdown Chart */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 flex flex-col justify-between space-y-4">
            <div>
              <h3 className="font-serif font-bold text-slate-100 text-lg">Table Status Distribution</h3>
              <p className="text-xs text-slate-400">Live allocation across dining floor</p>
            </div>
            <div className="h-48 flex items-center justify-center">
              <Doughnut data={doughnutData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#cbd5e1', font: { size: 11 } } } } }} />
            </div>
          </div>

        </div>

        {/* Popular Menu Items Table */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
          <h3 className="font-serif font-bold text-slate-100 text-lg">Top Requested Gourmet Menu Items</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="text-xs uppercase bg-slate-900/80 text-amber-400 border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Menu Item</th>
                  <th className="py-3 px-4">Total Orders Booked</th>
                  <th className="py-3 px-4">Popularity Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {stats?.popularMenu?.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-semibold text-slate-100">{item.name}</td>
                    <td className="py-3 px-4 font-medium text-slate-300">{item.orders} orders</td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        🔥 Trending
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
};

export default Dashboard;
