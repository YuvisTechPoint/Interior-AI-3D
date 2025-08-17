'use client';

import { useState } from 'react';
import { FaSearch, FaFilter, FaChevronDown, FaCube } from 'react-icons/fa';
import { Disclosure, Transition } from '@headlessui/react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import LaminateCard from '@/components/LaminateCard';
import SearchFilters from '@/components/SearchFilters';
import { laminateData } from '@/data/laminates';

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [results, setResults] = useState(laminateData);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Filter laminates based on search query and selected filters
    const filteredResults = laminateData.filter(laminate => {
      const matchesQuery = searchQuery === '' || 
        laminate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        laminate.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesBrand = selectedBrands.length === 0 || 
        selectedBrands.includes(laminate.brand);
      
      const matchesColor = selectedColors.length === 0 || 
        selectedColors.some(color => laminate.colors.includes(color));
      
      return matchesQuery && matchesBrand && matchesColor;
    });
    
    setResults(filteredResults);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Find Your Perfect Laminate Design</h1>
            <p className="text-lg text-gray-600">
              Search for wooden laminates with bluish patches that complement off-white and beige combinations
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link href="/visualize" className="btn-secondary flex items-center">
              <FaCube className="mr-2" />
              3D Visualization
            </Link>
          </div>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for wooden laminates with bluish patches..."
                className="input pl-10"
              />
            </div>
            <button type="submit" className="btn-primary">
              Search
            </button>
            <button 
              type="button" 
              className="btn-secondary flex items-center justify-center md:hidden"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              <FaFilter className="mr-2" />
              Filters
            </button>
          </div>
        </form>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters - Mobile */}
          <Disclosure as="div" className="md:hidden">
            <Disclosure.Button className="w-full flex justify-between items-center px-4 py-2 bg-white rounded-md shadow-sm">
              <span className="font-medium">Filters</span>
              <FaChevronDown className={`${filtersOpen ? 'transform rotate-180' : ''} transition-transform`} />
            </Disclosure.Button>
            <Transition
              enter="transition duration-100 ease-out"
              enterFrom="transform scale-95 opacity-0"
              enterTo="transform scale-100 opacity-100"
              leave="transition duration-75 ease-out"
              leaveFrom="transform scale-100 opacity-100"
              leaveTo="transform scale-95 opacity-0"
            >
              <Disclosure.Panel className="px-4 pt-4 pb-2 bg-white rounded-md shadow-sm mt-2">
                <SearchFilters 
                  selectedBrands={selectedBrands}
                  setSelectedBrands={setSelectedBrands}
                  selectedColors={selectedColors}
                  setSelectedColors={setSelectedColors}
                />
              </Disclosure.Panel>
            </Transition>
          </Disclosure>

          {/* Filters - Desktop */}
          <div className="hidden md:block w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h2 className="text-lg font-bold mb-4">Filters</h2>
              <SearchFilters 
                selectedBrands={selectedBrands}
                setSelectedBrands={setSelectedBrands}
                selectedColors={selectedColors}
                setSelectedColors={setSelectedColors}
              />
              
              {/* 3D Visualization Promo */}
              <div className="mt-6 p-4 bg-primary-50 rounded-lg">
                <h3 className="font-bold mb-2 flex items-center">
                  <FaCube className="mr-2 text-primary-600" />
                  3D Visualization
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  See how laminates look in a realistic 3D room environment
                </p>
                <Link href="/visualize" className="btn-primary w-full text-center block text-sm">
                  Try It Now
                </Link>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="flex-grow">
            <div className="mb-4">
              <h2 className="text-xl font-bold">{results.length} Results</h2>
            </div>

            {results.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((laminate, index) => (
                  <motion.div
                    key={laminate.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <LaminateCard laminate={laminate} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <h3 className="text-xl font-bold mb-2">No results found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search or filters to find more laminates
                </p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedBrands([]);
                    setSelectedColors([]);
                    setResults(laminateData);
                  }}
                  className="btn-primary"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
} 