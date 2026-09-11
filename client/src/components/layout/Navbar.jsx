import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  IoMenu, IoClose, IoTicketOutline, IoPersonOutline,
  IoLogOutOutline, IoSpeedometerOutline, IoSettingsOutline,
  IoChevronDown, IoCalendarOutline,
} from 'react-icons/io5';
import useAuthStore from '../../store/authStore';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);

  // Scroll-aware navbar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  const userInitial = user?.name?.charAt(0).toUpperCase();

  const navLinks = [
    { to: '/events', label: 'Events' },
  ];

  return (
    <nav className={`sticky top-0 z-40 transition-all duration-300 ${
      scrolled
        ? 'bg-cream/95 backdrop-blur-xl shadow-lg shadow-ink/5 border-b border-ink/10'
        : 'bg-cream/80 backdrop-blur-md border-b border-ink/8'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[4.5rem]">
          {/* Logo + Nav links */}
          <div className="flex items-center gap-8">
            <Link to="/" className="display-font text-2xl font-bold tracking-tight text-ink group">
              My<span className="text-coral-500 group-hover:text-coral-600 transition-colors">Ticket</span><span className="text-coral-500">.</span>
            </Link>

            <div className="hidden sm:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
                    location.pathname.startsWith(link.to)
                      ? 'text-coral-600 bg-coral-50'
                      : 'text-slate-500 hover:text-ink hover:bg-ink/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-mint-700 bg-mint-50 rounded-full border border-mint-200">
                <span className="h-1.5 w-1.5 rounded-full bg-mint-500 animate-pulse" />
                Fresh picks weekly
              </span>
            </div>
          </div>

          {/* Right side: Auth */}
          <div className="hidden sm:flex items-center gap-3">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/login"
                  className="text-slate-500 hover:text-ink font-semibold text-sm px-4 py-2 rounded-full hover:bg-ink/5 transition-all"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="bg-ink text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-coral-500 transition-all duration-300 shadow-sm hover:shadow-glow-coral"
                >
                  Create account
                </Link>
              </>
            ) : (
              <div className="relative" ref={dropdownRef}>
                <button
                  id="user-menu-btn"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full hover:bg-ink/5 transition-all duration-200 group"
                >
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-coral-400 to-coral-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                    {userInitial}
                  </div>
                  <span className="text-sm font-semibold text-slate-700 group-hover:text-ink hidden md:block max-w-[120px] truncate">
                    {user?.name}
                  </span>
                  <IoChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {dropdownOpen && (
                  <div className="origin-top-right absolute right-0 mt-2 w-52 rounded-2xl shadow-premium bg-white border border-ink/10 overflow-hidden animate-scale-in">
                    {/* User info */}
                    <div className="px-4 py-3 border-b border-ink/8 bg-cream/50">
                      <p className="text-sm font-bold text-ink truncate">{user?.name}</p>
                      <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                      <span className="mt-1.5 inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-coral-100 text-coral-700">
                        {user?.role}
                      </span>
                    </div>

                    <div className="py-1">
                      <Link to="/my-tickets" className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-cream hover:text-ink transition-colors" onClick={() => setDropdownOpen(false)}>
                        <IoTicketOutline className="h-4 w-4 text-slate-400" /> My Tickets
                      </Link>
                      <Link to="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-cream hover:text-ink transition-colors" onClick={() => setDropdownOpen(false)}>
                        <IoPersonOutline className="h-4 w-4 text-slate-400" /> Profile
                      </Link>
                      {user?.role === 'organizer' && (
                        <Link to="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-cream hover:text-ink transition-colors" onClick={() => setDropdownOpen(false)}>
                          <IoSpeedometerOutline className="h-4 w-4 text-slate-400" /> Dashboard
                        </Link>
                      )}
                      {user?.role === 'admin' && (
                        <Link to="/admin" className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-cream hover:text-ink transition-colors" onClick={() => setDropdownOpen(false)}>
                          <IoSettingsOutline className="h-4 w-4 text-slate-400" /> Admin Panel
                        </Link>
                      )}
                    </div>

                    <div className="border-t border-ink/8 py-1">
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-coral-600 hover:bg-coral-50 transition-colors"
                      >
                        <IoLogOutOutline className="h-4 w-4" /> Log out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsOpen(!isOpen)}
            className="sm:hidden inline-flex items-center justify-center p-2 rounded-full text-slate-500 hover:text-ink hover:bg-ink/5 transition-all"
          >
            <div className="relative w-6 h-6">
              <IoMenu className={`absolute inset-0 h-6 w-6 transition-all duration-300 ${isOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'}`} />
              <IoClose className={`absolute inset-0 h-6 w-6 transition-all duration-300 ${isOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`sm:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-white border-t border-ink/10 px-4 py-4 space-y-1">
          <Link to="/events" className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold text-slate-600 hover:text-ink hover:bg-cream transition-colors">
            <IoCalendarOutline className="h-5 w-5" /> Events
          </Link>

          {!isAuthenticated ? (
            <div className="pt-3 border-t border-ink/8 flex flex-col gap-2">
              <Link to="/login" className="block w-full text-center px-4 py-3 border-2 border-ink/15 rounded-full text-base font-semibold text-ink hover:bg-cream transition-colors">Log in</Link>
              <Link to="/register" className="block w-full text-center px-4 py-3 rounded-full text-base font-semibold text-white bg-coral-500 hover:bg-coral-600 transition-colors shadow-sm">Create account</Link>
            </div>
          ) : (
            <div className="pt-3 border-t border-ink/8">
              <div className="flex items-center gap-3 px-4 py-2 mb-2">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-coral-400 to-coral-600 flex items-center justify-center text-white font-bold">
                  {userInitial}
                </div>
                <div>
                  <p className="font-bold text-ink text-sm">{user?.name}</p>
                  <p className="text-xs text-slate-400">{user?.email}</p>
                </div>
              </div>
              <div className="space-y-0.5">
                <Link to="/my-tickets" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-cream font-medium transition-colors"><IoTicketOutline className="h-5 w-5" /> My Tickets</Link>
                <Link to="/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-cream font-medium transition-colors"><IoPersonOutline className="h-5 w-5" /> Profile</Link>
                {user?.role === 'organizer' && <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-cream font-medium transition-colors"><IoSpeedometerOutline className="h-5 w-5" /> Dashboard</Link>}
                {user?.role === 'admin' && <Link to="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-cream font-medium transition-colors"><IoSettingsOutline className="h-5 w-5" /> Admin Panel</Link>}
                <button onClick={handleLogout} className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-coral-600 hover:bg-coral-50 font-medium transition-colors"><IoLogOutOutline className="h-5 w-5" /> Log out</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
