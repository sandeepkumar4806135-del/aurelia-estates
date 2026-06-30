'use client';

import { useState } from 'react';

export default function SearchFilters() {
  const [propertyType, setPropertyType] = useState('');
  const [location, setLocation] = useState('');
  const [priceRange, setPriceRange] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // In a real app, this would trigger a filtered search
    console.log({ propertyType, location, priceRange });
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full max-w-4xl mx-auto bg-white rounded-xl shadow-xl p-4 sm:p-6 -mt-10 relative z-10 border border-dark-200"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Property Type */}
        <div>
          <label htmlFor="propertyType" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1.5">
            Property Type
          </label>
          <select
            id="propertyType"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-dark-200 bg-white text-dark-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
          >
            <option value="">All Types</option>
            <option value="buy">Buy</option>
            <option value="rent">Rent</option>
          </select>
        </div>

        {/* Location */}
        <div>
          <label htmlFor="location" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1.5">
            Location
          </label>
          <select
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-dark-200 bg-white text-dark-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
          >
            <option value="">All Locations</option>
            <option value="beverly-hills">Beverly Hills</option>
            <option value="hollywood-hills">Hollywood Hills</option>
            <option value="malibu">Malibu</option>
            <option value="santa-monica">Santa Monica</option>
            <option value="newport-beach">Newport Beach</option>
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label htmlFor="priceRange" className="block text-xs font-semibold text-dark-500 uppercase tracking-wider mb-1.5">
            Price Range
          </label>
          <select
            id="priceRange"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-dark-200 bg-white text-dark-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
          >
            <option value="">Any Price</option>
            <option value="0-500000">$0 - $500,000</option>
            <option value="500000-1000000">$500k - $1M</option>
            <option value="1000000-3000000">$1M - $3M</option>
            <option value="3000000-5000000">$3M - $5M</option>
            <option value="5000000+">$5M+</option>
          </select>
        </div>

        {/* Search Button */}
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full px-5 py-2.5 rounded-lg bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600 transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search
          </button>
        </div>
      </div>
    </form>
  );
}