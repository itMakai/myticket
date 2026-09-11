import React from 'react';
import { Link } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import { IoTicketOutline, IoSparklesOutline, IoShieldCheckmarkOutline } from 'react-icons/io5';

const Login = () => {
  return (
    <div className="min-h-screen flex">
      {/* Left panel – dark branding */}
      <div className="hidden lg:flex lg:w-5/12 bg-ink text-white flex-col p-12 relative overflow-hidden">
        {/* Background orbs */}
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-coral-500/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-mint-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-coral-500/5 rounded-full blur-3xl" />

        {/* Logo */}
        <Link to="/" className="relative display-font text-2xl font-bold">
          My<span className="text-coral-400">Ticket</span><span className="text-coral-400">.</span>
        </Link>

        {/* Main copy */}
        <div className="relative flex-1 flex flex-col justify-center">
          <div className="eyebrow text-coral-400 flex items-center gap-2 mb-6">
            <IoSparklesOutline /> Good to see you
          </div>
          <h2 className="display-font text-4xl font-bold leading-tight mb-4">
            Welcome back to<br />
            <span className="text-coral-400">the good stuff.</span>
          </h2>
          <p className="text-slate-400 leading-relaxed">
            Sign in to access your tickets, discover upcoming events, and manage your bookings.
          </p>

          {/* Trust badges */}
          <div className="mt-10 space-y-4">
            {[
              { icon: IoShieldCheckmarkOutline, text: 'Secure & encrypted login' },
              { icon: IoTicketOutline, text: 'Instant ticket access' },
              { icon: IoSparklesOutline, text: 'Personalized event picks' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-sm text-slate-300">
                <div className="h-8 w-8 rounded-lg bg-white/8 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-coral-400" />
                </div>
                {text}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom tagline */}
        <p className="relative text-xs text-slate-600">Made with ❤️ in Nairobi</p>
      </div>

      {/* Right panel – form */}
      <div className="flex-1 flex items-center justify-center px-4 py-12 sm:px-8 bg-cream">
        <div className="w-full max-w-md animate-fade-in-up">
          {/* Mobile logo */}
          <Link to="/" className="lg:hidden display-font text-2xl font-bold tracking-tight text-ink block mb-8">
            My<span className="text-coral-500">Ticket</span><span className="text-coral-500">.</span>
          </Link>

          <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-premium border border-ink/8">
            <div className="mb-8">
              <p className="eyebrow text-coral-600 mb-3">Welcome back</p>
              <h1 className="display-font text-3xl font-bold text-ink">Sign in to your account</h1>
              <p className="mt-3 text-sm text-slate-500">
                Don't have an account?{' '}
                <Link to="/register" className="font-bold text-coral-600 hover:text-coral-700 transition-colors">
                  Create one free
                </Link>
              </p>
            </div>
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
