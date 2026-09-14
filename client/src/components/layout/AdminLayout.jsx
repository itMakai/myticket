import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { IoGridOutline, IoPeopleOutline, IoTicketOutline, IoMenu, IoClose, IoChevronForward, IoShieldCheckmarkOutline, IoAddCircleOutline, IoCompassOutline } from 'react-icons/io5';
import Navbar from './Navbar';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { name: 'Overview', path: '/admin', icon: IoGridOutline, end: true },
    { name: 'Users', path: '/admin/users', icon: IoPeopleOutline },
    { name: 'Events', path: '/admin/events', icon: IoTicketOutline },
    { name: 'Create Event', path: '/admin/events/create', icon: IoAddCircleOutline },
    { name: 'Browse Events', path: '/events', icon: IoCompassOutline },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />

      <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
        {/* Mobile sidebar toggle */}
        <div className="md:hidden bg-ink border-b border-white/10 px-4 py-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center gap-2 text-slate-300 hover:text-white font-semibold text-sm transition-colors"
          >
            {sidebarOpen
              ? <><IoClose className="h-5 w-5" /> Close Menu</>
              : <><IoMenu className="h-5 w-5" /> Admin Menu</>
            }
          </button>
        </div>

        {/* Admin Sidebar — dark themed */}
        <aside className={`${sidebarOpen ? 'block' : 'hidden'} md:block w-full md:w-60 bg-ink text-white flex-shrink-0`}>
          <div className="p-4 h-full">
            {/* Admin badge */}
            <div className="flex items-center gap-2 px-3 mb-5 mt-1">
              <div className="h-7 w-7 rounded-lg bg-coral-500/20 flex items-center justify-center">
                <IoShieldCheckmarkOutline className="w-4 h-4 text-coral-400" />
              </div>
              <span className="eyebrow text-slate-500 text-[10px]">Admin Console</span>
            </div>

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
                        ? 'bg-coral-500/20 text-coral-300 border border-coral-500/20'
                        : 'text-slate-400 hover:text-white hover:bg-white/8'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-lg ${isActive ? 'bg-coral-500/20 text-coral-300' : 'text-slate-500 group-hover:text-slate-300'}`}>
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

export default AdminLayout;
