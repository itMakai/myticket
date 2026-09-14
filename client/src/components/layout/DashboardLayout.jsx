import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { IoGridOutline, IoAddCircleOutline, IoListOutline, IoMenu, IoClose, IoChevronForward, IoCompassOutline } from 'react-icons/io5';
import Navbar from './Navbar';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: IoGridOutline, end: true },
    { name: 'Create Event', path: '/dashboard/create', icon: IoAddCircleOutline },
    { name: 'My Events', path: '/dashboard/events', icon: IoListOutline },
    { name: 'Browse Events', path: '/events', icon: IoCompassOutline, external: true },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />

      <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
        {/* Mobile sidebar toggle */}
        <div className="md:hidden bg-white border-b border-ink/10 px-4 py-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center gap-2 text-slate-500 hover:text-ink font-semibold text-sm transition-colors"
          >
            {sidebarOpen
              ? <><IoClose className="h-5 w-5" /> Close Menu</>
              : <><IoMenu className="h-5 w-5" /> Organizer Menu</>
            }
          </button>
        </div>

        {/* Sidebar */}
        <aside
          className={`${sidebarOpen ? 'block' : 'hidden'} md:block w-full md:w-60 bg-white border-r border-ink/10 flex-shrink-0 transition-all`}
        >
          <div className="p-4 h-full">
            <p className="eyebrow text-slate-400 px-3 mb-3">Organizer</p>
            <nav className="space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.end}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-center justify-between px-3 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-coral-50 text-coral-700 shadow-sm'
                        : 'text-slate-500 hover:text-ink hover:bg-cream'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-lg ${isActive ? 'bg-coral-100 text-coral-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
                          <item.icon className="h-4 w-4" />
                        </div>
                        <span>{item.name}</span>
                      </div>
                      {isActive && <IoChevronForward className="w-4 h-4 text-coral-400" />}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto bg-cream p-4 sm:p-6 lg:p-10 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
