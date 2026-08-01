import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Grid, Utensils, Calendar, Users, Star, ArrowLeft } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { label: 'Overview Stats', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Manage Tables', path: '/dashboard/tables', icon: Grid },
    { label: 'Manage Menu', path: '/dashboard/menu', icon: Utensils },
    { label: 'Manage Reservations', path: '/dashboard/reservations', icon: Calendar },
    { label: 'Moderate Reviews', path: '/dashboard/reviews', icon: Star }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="w-64 glass-panel border-r border-slate-800 p-6 flex flex-col justify-between shrink-0 min-h-[calc(100vh-80px)]">
      <div className="space-y-6">
        <div>
          <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">
            Admin Management
          </span>
          <h2 className="text-xl font-bold text-slate-100 font-serif mt-1">Control Panel</h2>
        </div>

        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30 shadow-md shadow-amber-500/5'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-amber-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-slate-800">
        <Link
          to="/"
          className="flex items-center space-x-2 text-xs font-medium text-slate-400 hover:text-amber-400 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Main Website</span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
