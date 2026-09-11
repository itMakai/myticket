import React from 'react';
import { Link } from 'react-router-dom';
import { IoLogoTwitter, IoLogoInstagram, IoLogoLinkedin, IoTicketOutline, IoMailOutline } from 'react-icons/io5';

const Footer = () => {
  return (
    <footer className="bg-ink text-white mt-auto relative overflow-hidden">
      {/* Gradient top border */}
      <div className="h-px w-full bg-gradient-to-r from-coral-500 via-mint-500 to-coral-500 opacity-60" />

      {/* Background decoration */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-coral-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-64 h-64 bg-mint-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="display-font text-2xl font-bold tracking-tight hover:opacity-90 transition-opacity">
              My<span className="text-coral-400">Ticket</span><span className="text-coral-400">.</span>
            </Link>
            <p className="mt-4 text-sm text-slate-400 max-w-xs leading-relaxed">
              A better way to find your next good night, buy tickets, and bring people together.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-mint-400 animate-pulse" />
              <span className="text-xs text-slate-400 font-medium">Live events happening now</span>
            </div>
            <div className="mt-6 flex gap-3">
              {[
                { href: '#', icon: IoLogoTwitter, label: 'Twitter' },
                { href: '#', icon: IoLogoInstagram, label: 'Instagram' },
                { href: '#', icon: IoLogoLinkedin, label: 'LinkedIn' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-slate-400 hover:text-white hover:border-coral-500 hover:bg-coral-500/10 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="eyebrow text-slate-500 mb-5">Platform</h3>
            <ul className="space-y-3">
              {[
                { to: '/events', label: 'Browse Events' },
                { to: '/register', label: 'Create Account' },
                { to: '/login', label: 'Sign In' },
              ].map(({ to, label }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-slate-400 hover:text-coral-300 transition-colors flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-200 text-coral-500">→</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + Contact */}
          <div>
            <h3 className="eyebrow text-slate-500 mb-5">Company</h3>
            <ul className="space-y-3">
              {[
                { to: '#', label: 'Privacy Policy' },
                { to: '#', label: 'Terms of Service' },
                { to: '#', label: 'Help Center' },
              ].map(({ to, label }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-slate-400 hover:text-coral-300 transition-colors flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-200 text-coral-500">→</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <a
                href="mailto:hello@myticket.ke"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
              >
                <IoMailOutline className="w-4 h-4 text-coral-400" />
                hello@myticket.ke
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} MyTicket, Inc. All rights reserved.
          </p>
          <p className="text-xs text-slate-600 flex items-center gap-1.5">
            <IoTicketOutline className="text-coral-500 w-4 h-4" />
            Made with ❤️ in Nairobi
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
