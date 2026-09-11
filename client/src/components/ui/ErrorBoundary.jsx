import React from 'react';
import { Link } from 'react-router-dom';
import { IoRefreshOutline, IoHomeOutline } from 'react-icons/io5';

class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="min-h-screen bg-cream flex items-center justify-center px-6 py-16">
        <div className="max-w-lg text-center">
          <p className="eyebrow text-coral-600 mb-4">A small detour</p>
          <h1 className="display-font text-4xl md:text-5xl font-bold text-ink mb-4">That page hit a wrong note.</h1>
          <p className="text-slate-500 leading-relaxed mb-8">Something unexpected happened while loading this view. Your account and tickets are safe.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <button type="button" onClick={this.handleRetry} className="inline-flex items-center justify-center gap-2 rounded-full bg-coral-500 px-5 py-3 font-semibold text-white hover:bg-coral-600">
              <IoRefreshOutline /> Try again
            </button>
            <Link to="/" className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-3 font-semibold text-ink hover:border-coral-500">
              <IoHomeOutline /> Back home
            </Link>
          </div>
        </div>
      </main>
    );
  }
}

export default ErrorBoundary;