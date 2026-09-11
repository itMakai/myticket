import React from 'react';
import { Link } from 'react-router-dom';
import RegisterForm from '../components/auth/RegisterForm';
import { IoTicketOutline, IoSparklesOutline, IoCalendarOutline, IoPeopleOutline } from 'react-icons/io5';

const Register = () => {
  return (
    <div className="min-h-screen flex">
      {/* Left panel – dark branding */}
      <div className="hidden lg:flex lg:w-5/12 bg-ink text-white flex-col p-12 relative overflow-hidden">
        {/* Background orbs */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-mint-500/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-coral-500/10 rounded-full blur-3xl" />

        {/* Logo */}
        <Link to="/" className="relative display-font text-2xl font-bold">
          My<span className="text-coral-400">Ticket</span><span className="text-coral-400">.</span>
        </Link>

        {/* Main copy */}
        <div className="relative flex-1 flex flex-col justify-center">
          <div className="eyebrow text-mint-400 flex items-center gap-2 mb-6">
            <IoSparklesOutline /> Join the good stuff
          </div>
          <h2 className="display-font text-4xl font-bold leading-tight mb-4">
            Your next adventure<br />
            <span className="text-mint-400">starts here.</span>
          </h2>
          <p className="text-slate-400 leading-relaxed">
            Create a free account to book tickets, RSVP to events, and never miss out on what's happening near you.
          </p>

          {/* Feature highlights */}
          <div className="mt-10 space-y-4">
            {[
              { icon: IoTicketOutline, text: 'Instant e-tickets delivered to you', color: 'text-coral-400' },
              { icon: IoCalendarOutline, text: 'Track all your upcoming events', color: 'text-mint-400' },
              { icon: IoPeopleOutline, text: 'Connect with your community', color: 'text-yellow-400' },
            ].map(({ icon: Icon, text, color }) => (
              <div key={text} className="flex items-center gap-3 text-sm text-slate-300">
                <div className="h-8 w-8 rounded-lg bg-white/8 flex items-center justify-center flex-shrink-0">
                  <Icon className={`w-4 h-4 ${color}`} />
                </div>
                {text}
              </div>
            ))}
          </div>
        </div>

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
              <p className="eyebrow text-mint-700 mb-3">Create account</p>
              <h1 className="display-font text-3xl font-bold text-ink">Join MyTicket today</h1>
              <p className="mt-3 text-sm text-slate-500">
                Already have an account?{' '}
                <Link to="/login" className="font-bold text-coral-600 hover:text-coral-700 transition-colors">
                  Sign in
                </Link>
              </p>
            </div>
            <RegisterForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
