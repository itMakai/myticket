import React, { useState, useEffect } from 'react';
import { IoSearchOutline, IoCloseCircle } from 'react-icons/io5';
import Input from '../ui/Input';
import Button from '../ui/Button';

const CATEGORIES = ['All', 'Music', 'Sports', 'Tech', 'Business', 'Arts', 'Food', 'Other'];

const EventFilters = ({ filters, onFilterChange }) => {
  const [localSearch, setLocalSearch] = useState(filters.search || '');

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== filters.search) {
        onFilterChange({ ...filters, search: localSearch });
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [localSearch, filters, onFilterChange]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    onFilterChange({
      ...filters,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleClear = () => {
    setLocalSearch('');
    onFilterChange({ search: '', category: '', city: '', isFree: '' });
  };

  const selectedCategory = filters.category || 'All';
  const hasFilters = localSearch || (filters.category && filters.category !== 'All') || filters.city || filters.isFree;

  return (
    <div className="bg-white/90 backdrop-blur-md p-5 rounded-2xl border border-ink/8 shadow-card space-y-4">
      {/* Search + City row */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <IoSearchOutline className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search events..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-ink/15 bg-cream/50 text-sm font-medium text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-all"
          />
          {localSearch && (
            <button onClick={() => setLocalSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-ink transition-colors">
              <IoCloseCircle className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="w-full md:w-44">
          <input
            type="text"
            placeholder="City"
            name="city"
            value={filters.city || ''}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-ink/15 bg-cream/50 text-sm font-medium text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2 items-center">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat || (cat === 'All' && !filters.category);
          return (
            <button
              key={cat}
              onClick={() => onFilterChange({ ...filters, category: cat === 'All' ? '' : cat })}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                isActive
                  ? 'bg-ink text-white shadow-sm'
                  : 'bg-cream text-slate-500 hover:bg-ink/10 hover:text-ink border border-ink/12'
              }`}
            >
              {cat}
            </button>
          );
        })}

        <div className="ml-auto flex items-center gap-3">
          <label className="flex items-center gap-2 cursor-pointer select-none text-sm text-slate-600 font-medium">
            <div className="relative">
              <input
                type="checkbox"
                name="isFree"
                checked={filters.isFree === true || filters.isFree === 'true'}
                onChange={(e) => onFilterChange({ ...filters, isFree: e.target.checked ? 'true' : '' })}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-200 peer-checked:bg-coral-500 rounded-full transition-colors duration-200 peer-focus:ring-2 peer-focus:ring-coral-500 peer-focus:ring-offset-1" />
              <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 peer-checked:translate-x-4" />
            </div>
            Free only
          </label>

          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={handleClear} className="text-slate-400 hover:text-coral-600 text-xs">
              Clear all
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventFilters;
