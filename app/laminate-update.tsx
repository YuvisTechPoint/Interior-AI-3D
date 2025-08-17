'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaStar } from 'react-icons/fa';
import { laminateData, supplierUpdates, applicationRecommendations } from '@/data/laminates';
import SearchFilters from '@/components/SearchFilters';

export default function LaminateUpdate() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [selectedApplications, setSelectedApplications] = useState<string[]>([]);

  // Filter laminates based on selected filters
  const filteredLaminates = laminateData.filter((laminate) => {
    const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(laminate.brand);
    const colorMatch = selectedColors.length === 0 || laminate.colors.some(color => selectedColors.includes(color));
    const featureMatch = selectedFeatures.length === 0 || 
      selectedFeatures.every(feature => {
        if (feature === 'eco-friendly') return laminate.features.some(f => f.toLowerCase().includes('eco') || f.toLowerCase().includes('sustainable'));
        if (feature === 'antimicrobial') return laminate.features.some(f => f.toLowerCase().includes('antimicrobial') || f.toLowerCase().includes('bacterial'));
        if (feature === 'synchronized') return laminate.features.some(f => f.toLowerCase().includes('synchronized') || f.toLowerCase().includes('texture'));
        if (feature === 'commercial-grade') return laminate.features.some(f => f.toLowerCase().includes('commercial') || f.toLowerCase().includes('grade'));
        if (feature === 'anti-fingerprint') return laminate.features.some(f => f.toLowerCase().includes('fingerprint'));
        if (feature === 'low-voc') return laminate.features.some(f => f.toLowerCase().includes('voc') || f.toLowerCase().includes('emission'));
        return false;
      });
    
    // Filter by application
    const applicationMatch = selectedApplications.length === 0 || 
      selectedApplications.some(app => {
        const allRecommendations = [
          ...applicationRecommendations.residential,
          ...applicationRecommendations.commercial,
          ...applicationRecommendations.highTraffic
        ];
        
        const relevantArea = allRecommendations.find(area => area.area.toLowerCase().includes(app.replace('-', ' ')));
        return relevantArea?.recommendedLaminates.includes(laminate.name);
      });
    
    return brandMatch && colorMatch && featureMatch && applicationMatch;
  });

  // Get new 2024 laminates
  const newLaminates = laminateData.filter(laminate => laminate.catalogCode.includes('2024'));

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Laminate Materials Update 2024</h1>
      <p className="text-gray-600 mb-8">The latest information on available laminates for interior design applications</p>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar with filters */}
        <div className="lg:col-span-1">
          <div className="sticky top-4 bg-white p-4 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Filter Options</h2>
            <SearchFilters 
              selectedBrands={selectedBrands}
              setSelectedBrands={setSelectedBrands}
              selectedColors={selectedColors}
              setSelectedColors={setSelectedColors}
              selectedFeatures={selectedFeatures}
              setSelectedFeatures={setSelectedFeatures}
              selectedApplications={selectedApplications}
              setSelectedApplications={setSelectedApplications}
            />
          </div>
        </div>
        
        {/* Main content */}
        <div className="lg:col-span-3">
          {/* New Suppliers Section */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">New Suppliers & Manufacturer Updates</h2>
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-4">New Suppliers for 2024</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {supplierUpdates.newSuppliers.map((supplier) => (
                    <div key={supplier.name} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <h4 className="font-semibold">{supplier.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{supplier.specialization}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          {supplier.catalogYear} Catalog
                        </span>
                        <a href={supplier.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
                          Visit Website
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
                
                <h3 className="text-xl font-semibold mb-4">Existing Supplier Updates</h3>
                <div className="space-y-4">
                  {supplierUpdates.supplierChanges.map((change) => (
                    <div key={change.name} className="border-l-4 border-blue-500 pl-4 py-2">
                      <h4 className="font-semibold">{change.name}</h4>
                      <p className="text-sm text-gray-600">{change.update}</p>
                      <p className="text-xs text-gray-500 mt-1">New catalog available: {change.newCatalog}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
          
          {/* New Laminate Designs Section */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">New Laminate Designs for 2024</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {newLaminates.map((laminate) => (
                <div key={laminate.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48">
                    <Image
                      src={laminate.image}
                      alt={laminate.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 text-xs font-medium">
                      {laminate.brand}
                    </div>
                    {laminate.availability === 'Limited Stock' && (
                      <div className="absolute bottom-2 left-2 bg-yellow-500 text-white rounded-full px-2 py-1 text-xs font-medium">
                        Limited Stock
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold mb-1">{laminate.name}</h3>
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-400 mr-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className={i < Math.floor(laminate.rating) ? 'text-yellow-400' : 'text-gray-300'} size={14} />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">{laminate.rating.toFixed(1)}</span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{laminate.description}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {laminate.colors.map((color) => (
                        <span 
                          key={color} 
                          className="inline-block px-2 py-1 bg-gray-100 text-xs rounded-full"
                        >
                          {color}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {laminate.features.slice(0, 3).map((feature) => (
                        <span 
                          key={feature} 
                          className="inline-block px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                      {laminate.features.length > 3 && (
                        <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          +{laminate.features.length - 3} more
                        </span>
                      )}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-semibold">₹{laminate.price}/sheet</span>
                      <Link href={`/laminate/${laminate.id}`} className="text-blue-600 hover:underline text-sm">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
          
          {/* Application Recommendations Section */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Application Recommendations</h2>
            
            <div className="space-y-8">
              {/* Residential Applications */}
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="bg-blue-50 p-4 border-b">
                  <h3 className="text-xl font-semibold text-blue-800">Residential Applications</h3>
                </div>
                <div className="p-4">
                  <div className="space-y-6">
                    {applicationRecommendations.residential.map((area) => (
                      <div key={area.area} className="border-b pb-4 last:border-b-0 last:pb-0">
                        <h4 className="font-semibold text-lg mb-2">{area.area}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                          <div>
                            <h5 className="text-sm font-medium text-gray-700 mb-2">Recommended Laminates:</h5>
                            <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                              {area.recommendedLaminates.map((laminate) => (
                                <li key={laminate}>{laminate}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h5 className="text-sm font-medium text-gray-700 mb-2">Key Features:</h5>
                            <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                              {area.features.map((feature) => (
                                <li key={feature}>{feature}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Commercial Applications */}
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="bg-green-50 p-4 border-b">
                  <h3 className="text-xl font-semibold text-green-800">Commercial Applications</h3>
                </div>
                <div className="p-4">
                  <div className="space-y-6">
                    {applicationRecommendations.commercial.map((area) => (
                      <div key={area.area} className="border-b pb-4 last:border-b-0 last:pb-0">
                        <h4 className="font-semibold text-lg mb-2">{area.area}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                          <div>
                            <h5 className="text-sm font-medium text-gray-700 mb-2">Recommended Laminates:</h5>
                            <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                              {area.recommendedLaminates.map((laminate) => (
                                <li key={laminate}>{laminate}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h5 className="text-sm font-medium text-gray-700 mb-2">Key Features:</h5>
                            <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                              {area.features.map((feature) => (
                                <li key={feature}>{feature}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* High Traffic Applications */}
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="bg-purple-50 p-4 border-b">
                  <h3 className="text-xl font-semibold text-purple-800">High Traffic Applications</h3>
                </div>
                <div className="p-4">
                  <div className="space-y-6">
                    {applicationRecommendations.highTraffic.map((area) => (
                      <div key={area.area} className="border-b pb-4 last:border-b-0 last:pb-0">
                        <h4 className="font-semibold text-lg mb-2">{area.area}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                          <div>
                            <h5 className="text-sm font-medium text-gray-700 mb-2">Recommended Laminates:</h5>
                            <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                              {area.recommendedLaminates.map((laminate) => (
                                <li key={laminate}>{laminate}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h5 className="text-sm font-medium text-gray-700 mb-2">Key Features:</h5>
                            <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                              {area.features.map((feature) => (
                                <li key={feature}>{feature}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
          
          {/* All Laminates Section */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">All Available Laminates</h2>
              <span className="text-sm text-gray-600">{filteredLaminates.length} products</span>
            </div>
            
            {filteredLaminates.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-600 mb-4">No laminates match your selected filters.</p>
                <button
                  onClick={() => {
                    setSelectedBrands([]);
                    setSelectedColors([]);
                    setSelectedFeatures([]);
                    setSelectedApplications([]);
                  }}
                  className="text-blue-600 hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLaminates.map((laminate) => (
                  <div key={laminate.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-48">
                      <Image
                        src={laminate.image}
                        alt={laminate.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 text-xs font-medium">
                        {laminate.brand}
                      </div>
                      {laminate.catalogCode.includes('2024') && (
                        <div className="absolute top-2 left-2 bg-green-500 text-white rounded-full px-2 py-1 text-xs font-medium">
                          New 2024
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-bold mb-1">{laminate.name}</h3>
                      <div className="flex items-center mb-2">
                        <div className="flex text-yellow-400 mr-1">
                          {[...Array(5)].map((_, i) => (
                            <FaStar key={i} className={i < Math.floor(laminate.rating) ? 'text-yellow-400' : 'text-gray-300'} size={14} />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">{laminate.rating.toFixed(1)}</span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{laminate.description}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {laminate.colors.map((color) => (
                          <span 
                            key={color} 
                            className="inline-block px-2 py-1 bg-gray-100 text-xs rounded-full"
                          >
                            {color}
                          </span>
                        ))}
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold">₹{laminate.price}/sheet</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          laminate.availability === 'In Stock' 
                            ? 'bg-green-100 text-green-800' 
                            : laminate.availability === 'Limited Stock'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {laminate.availability}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
} 