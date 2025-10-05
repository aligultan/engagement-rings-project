'use client';
import { useState } from 'react';

const FilterBar = ({ onFilterChange }) => {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    minPopularity: '',
    maxPopularity: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleApply = () => {
    onFilterChange(filters);
  };

  const handleReset = () => {
    const emptyFilters = { minPrice: '', maxPrice: '', minPopularity: '', maxPopularity: '' };
    setFilters(emptyFilters);
    onFilterChange(emptyFilters);
  };

  return (
    <div className="mb-10">
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="inline-flex items-center gap-2 px-6 py-2.5 bg-black text-white rounded-lg hover:bg-gray-800 transition-all montserrat-medium-15"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
        {showFilters ? 'Hide Filters' : 'Show Filters'}
      </button>

      {showFilters && (
        <div className="mt-5 bg-[#FAFAFA] rounded-lg p-5 border border-gray-200">
          <div className="flex flex-wrap items-end gap-6">
            {/* Price Range */}
            <div className="flex flex-col gap-2">
              <label className="montserrat-medium-15 text-black">Price Range</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  name="minPrice"
                  value={filters.minPrice}
                  onChange={handleChange}
                  placeholder="Min"
                  className="w-28 px-3 py-2 border border-gray-300 rounded-md avenir-book-14 focus:outline-none focus:border-black bg-white"
                />
                <span className="avenir-book-14 text-gray-400">to</span>
                <input
                  type="number"
                  name="maxPrice"
                  value={filters.maxPrice}
                  onChange={handleChange}
                  placeholder="Max"
                  className="w-28 px-3 py-2 border border-gray-300 rounded-md avenir-book-14 focus:outline-none focus:border-black bg-white"
                />
              </div>
            </div>

            {/* Popularity Range */}
            <div className="flex flex-col gap-2">
              <label className="montserrat-medium-15 text-black">Popularity (0-1)</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  name="minPopularity"
                  value={filters.minPopularity}
                  onChange={handleChange}
                  placeholder="0.0"
                  step="0.1"
                  min="0"
                  max="1"
                  className="w-24 px-3 py-2 border border-gray-300 rounded-md avenir-book-14 focus:outline-none focus:border-black bg-white"
                />
                <span className="avenir-book-14 text-gray-400">to</span>
                <input
                  type="number"
                  name="maxPopularity"
                  value={filters.maxPopularity}
                  onChange={handleChange}
                  placeholder="1.0"
                  step="0.1"
                  min="0"
                  max="1"
                  className="w-24 px-3 py-2 border border-gray-300 rounded-md avenir-book-14 focus:outline-none focus:border-black bg-white"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleApply}
                className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors montserrat-medium-15"
              >
                Apply
              </button>
              <button
                onClick={handleReset}
                className="px-6 py-2 bg-white border border-gray-300 text-black rounded-lg hover:bg-gray-100 transition-colors montserrat-medium-15"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;