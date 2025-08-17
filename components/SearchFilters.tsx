'use client';

import { Disclosure } from '@headlessui/react';
import { FaChevronDown } from 'react-icons/fa';

// Brand options based on the prompt
const brandOptions = [
  { id: 'merino', name: 'Merino' },
  { id: 'royal-touch', name: 'Royal Touch' },
  { id: 'century', name: 'Century' },
  { id: 'saket', name: 'Saket' },
  { id: 'advance', name: 'Advance' },
  { id: 'generic', name: 'Generic Catalogues' },
  // New 2024 suppliers
  { id: 'greenlam', name: 'Greenlam' },
  { id: 'formica', name: 'Formica' },
  { id: 'wilsonart', name: 'Wilsonart' },
  { id: 'abet', name: 'Abet Laminati' },
  { id: 'egger', name: 'Egger' },
  { id: 'nevamar', name: 'Nevamar' },
];

// Color options based on the prompt
const colorOptions = [
  { id: 'wooden', name: 'Wooden' },
  { id: 'blue', name: 'Blue' },
  { id: 'bluish', name: 'Bluish' },
  { id: 'off-white', name: 'Off-White' },
  { id: 'beige', name: 'Beige' },
  { id: 'glossy', name: 'Glossy' },
  // New 2024 color options
  { id: 'green', name: 'Green' },
  { id: 'sage', name: 'Sage' },
  { id: 'terracotta', name: 'Terracotta' },
  { id: 'indigo', name: 'Indigo' },
  { id: 'terrazzo', name: 'Terrazzo' },
  { id: 'toasted', name: 'Toasted' },
  { id: 'pearl', name: 'Pearlescent' },
  { id: 'bamboo', name: 'Bamboo' },
  { id: 'gradient', name: 'Gradient' },
];

// Feature options for 2024
const featureOptions = [
  { id: 'eco-friendly', name: 'Eco-Friendly' },
  { id: 'antimicrobial', name: 'Antimicrobial' },
  { id: 'synchronized', name: 'Synchronized Texture' },
  { id: 'commercial-grade', name: 'Commercial Grade' },
  { id: 'anti-fingerprint', name: 'Anti-Fingerprint' },
  { id: 'low-voc', name: 'Low VOC' },
];

// Application options for 2024
const applicationOptions = [
  { id: 'bedroom', name: 'Bedroom' },
  { id: 'kitchen', name: 'Kitchen' },
  { id: 'living-room', name: 'Living Room' },
  { id: 'office', name: 'Office Spaces' },
  { id: 'retail', name: 'Retail' },
  { id: 'hospitality', name: 'Hospitality' },
  { id: 'education', name: 'Educational' },
  { id: 'healthcare', name: 'Healthcare' },
];

interface SearchFiltersProps {
  selectedBrands: string[];
  setSelectedBrands: (brands: string[]) => void;
  selectedColors: string[];
  setSelectedColors: (colors: string[]) => void;
  selectedFeatures?: string[];
  setSelectedFeatures?: (features: string[]) => void;
  selectedApplications?: string[];
  setSelectedApplications?: (applications: string[]) => void;
}

export default function SearchFilters({
  selectedBrands,
  setSelectedBrands,
  selectedColors,
  setSelectedColors,
  selectedFeatures = [],
  setSelectedFeatures = () => {},
  selectedApplications = [],
  setSelectedApplications = () => {},
}: SearchFiltersProps) {
  const handleBrandChange = (brandId: string) => {
    if (selectedBrands.includes(brandId)) {
      setSelectedBrands(selectedBrands.filter(id => id !== brandId));
    } else {
      setSelectedBrands([...selectedBrands, brandId]);
    }
  };

  const handleColorChange = (colorId: string) => {
    if (selectedColors.includes(colorId)) {
      setSelectedColors(selectedColors.filter(id => id !== colorId));
    } else {
      setSelectedColors([...selectedColors, colorId]);
    }
  };

  const handleFeatureChange = (featureId: string) => {
    if (selectedFeatures.includes(featureId)) {
      setSelectedFeatures(selectedFeatures.filter(id => id !== featureId));
    } else {
      setSelectedFeatures([...selectedFeatures, featureId]);
    }
  };

  const handleApplicationChange = (applicationId: string) => {
    if (selectedApplications.includes(applicationId)) {
      setSelectedApplications(selectedApplications.filter(id => id !== applicationId));
    } else {
      setSelectedApplications([...selectedApplications, applicationId]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Brands Filter */}
      <Disclosure defaultOpen={true}>
        {({ open }) => (
          <>
            <Disclosure.Button className="flex w-full justify-between items-center text-left">
              <span className="text-lg font-medium">Brands</span>
              <FaChevronDown
                className={`${open ? 'transform rotate-180' : ''} transition-transform`}
              />
            </Disclosure.Button>
            <Disclosure.Panel className="pt-4 pb-2 space-y-2">
              {brandOptions.map((brand) => (
                <div key={brand.id} className="flex items-center">
                  <input
                    id={`brand-${brand.id}`}
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    checked={selectedBrands.includes(brand.id)}
                    onChange={() => handleBrandChange(brand.id)}
                  />
                  <label
                    htmlFor={`brand-${brand.id}`}
                    className="ml-2 text-sm text-gray-700"
                  >
                    {brand.name}
                  </label>
                </div>
              ))}
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>

      {/* Colors Filter */}
      <Disclosure defaultOpen={true}>
        {({ open }) => (
          <>
            <Disclosure.Button className="flex w-full justify-between items-center text-left">
              <span className="text-lg font-medium">Colors</span>
              <FaChevronDown
                className={`${open ? 'transform rotate-180' : ''} transition-transform`}
              />
            </Disclosure.Button>
            <Disclosure.Panel className="pt-4 pb-2 space-y-2">
              {colorOptions.map((color) => (
                <div key={color.id} className="flex items-center">
                  <input
                    id={`color-${color.id}`}
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    checked={selectedColors.includes(color.id)}
                    onChange={() => handleColorChange(color.id)}
                  />
                  <label
                    htmlFor={`color-${color.id}`}
                    className="ml-2 text-sm text-gray-700"
                  >
                    {color.name}
                  </label>
                </div>
              ))}
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>

      {/* Features Filter */}
      <Disclosure defaultOpen={false}>
        {({ open }) => (
          <>
            <Disclosure.Button className="flex w-full justify-between items-center text-left">
              <span className="text-lg font-medium">Features</span>
              <FaChevronDown
                className={`${open ? 'transform rotate-180' : ''} transition-transform`}
              />
            </Disclosure.Button>
            <Disclosure.Panel className="pt-4 pb-2 space-y-2">
              {featureOptions.map((feature) => (
                <div key={feature.id} className="flex items-center">
                  <input
                    id={`feature-${feature.id}`}
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    checked={selectedFeatures.includes(feature.id)}
                    onChange={() => handleFeatureChange(feature.id)}
                  />
                  <label
                    htmlFor={`feature-${feature.id}`}
                    className="ml-2 text-sm text-gray-700"
                  >
                    {feature.name}
                  </label>
                </div>
              ))}
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>

      {/* Applications Filter */}
      <Disclosure defaultOpen={false}>
        {({ open }) => (
          <>
            <Disclosure.Button className="flex w-full justify-between items-center text-left">
              <span className="text-lg font-medium">Applications</span>
              <FaChevronDown
                className={`${open ? 'transform rotate-180' : ''} transition-transform`}
              />
            </Disclosure.Button>
            <Disclosure.Panel className="pt-4 pb-2 space-y-2">
              {applicationOptions.map((application) => (
                <div key={application.id} className="flex items-center">
                  <input
                    id={`application-${application.id}`}
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    checked={selectedApplications.includes(application.id)}
                    onChange={() => handleApplicationChange(application.id)}
                  />
                  <label
                    htmlFor={`application-${application.id}`}
                    className="ml-2 text-sm text-gray-700"
                  >
                    {application.name}
                  </label>
                </div>
              ))}
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>

      {/* Reset Filters */}
      <button
        type="button"
        className="w-full py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
        onClick={() => {
          setSelectedBrands([]);
          setSelectedColors([]);
          setSelectedFeatures([]);
          setSelectedApplications([]);
        }}
      >
        Reset Filters
      </button>
    </div>
  );
} 