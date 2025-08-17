'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaStar, FaArrowLeft, FaCheck, FaCube } from 'react-icons/fa';
import { laminateData } from '@/data/laminates';
import { Laminate } from '@/types/laminate';
import { notFound } from 'next/navigation';
import { useRoomStore } from '@/store/roomStore';

export default function LaminateDetailPage({ params }: { params: { id: string } }) {
  const [laminate, setLaminate] = useState<Laminate | null>(null);
  const [loading, setLoading] = useState(true);
  const [relatedLaminates, setRelatedLaminates] = useState<Laminate[]>([]);
  
  // Get the setSelectedWallLaminate function from the room store
  const setSelectedWallLaminate = useRoomStore(state => state.setSelectedWallLaminate);
  const setSelectedFloorLaminate = useRoomStore(state => state.setSelectedFloorLaminate);
  const setSelectedDressingLaminate = useRoomStore(state => state.setSelectedDressingLaminate);

  useEffect(() => {
    // Find the laminate with the matching ID
    const foundLaminate = laminateData.find(item => item.id === params.id);
    
    if (foundLaminate) {
      setLaminate(foundLaminate);
      
      // Find related laminates (same brand or similar colors)
      const related = laminateData
        .filter(item => 
          item.id !== params.id && 
          (item.brand === foundLaminate.brand || 
           item.colors.some(color => foundLaminate.colors.includes(color)))
        )
        .slice(0, 3);
      
      setRelatedLaminates(related);
    }
    
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!laminate) {
    notFound();
  }
  
  // Function to handle visualizing the laminate in 3D
  const handleVisualize = (surfaceType: 'wall' | 'floor' | 'dressing') => {
    switch (surfaceType) {
      case 'wall':
        setSelectedWallLaminate(laminate);
        break;
      case 'floor':
        setSelectedFloorLaminate(laminate);
        break;
      case 'dressing':
        setSelectedDressingLaminate(laminate);
        break;
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link href="/search" className="inline-flex items-center text-primary-600 hover:text-primary-700">
            <FaArrowLeft className="mr-2" />
            Back to Search
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-6">
            {/* Laminate Image */}
            <div className="relative h-80 md:h-full min-h-[400px] rounded-lg overflow-hidden">
              <Image
                src={laminate.image}
                alt={laminate.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 text-sm font-medium">
                {laminate.brand.charAt(0).toUpperCase() + laminate.brand.slice(1)}
              </div>
            </div>

            {/* Laminate Details */}
            <div>
              <h1 className="text-3xl font-bold mb-2">{laminate.name}</h1>
              
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={i < laminate.rating ? 'text-yellow-400' : 'text-gray-300'} />
                  ))}
                </div>
                <span className="text-gray-600">{laminate.rating.toFixed(1)}</span>
              </div>
              
              <p className="text-gray-700 mb-6">{laminate.description}</p>
              
              <div className="mb-6">
                <h2 className="text-lg font-bold mb-2">Colors</h2>
                <div className="flex flex-wrap gap-2">
                  {laminate.colors.map((color) => (
                    <span 
                      key={color} 
                      className="inline-block px-3 py-1 bg-gray-100 rounded-full text-sm"
                    >
                      {color.charAt(0).toUpperCase() + color.slice(1)}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="mb-6">
                <h2 className="text-lg font-bold mb-2">Features</h2>
                <ul className="grid grid-cols-2 gap-2">
                  {laminate.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <FaCheck className="text-green-500 mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mb-6">
                <h2 className="text-lg font-bold mb-2">Specifications</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-600 text-sm">Catalog Code</p>
                    <p className="font-medium">{laminate.catalogCode}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Price</p>
                    <p className="font-medium">₹{laminate.price} per sheet</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Availability</p>
                    <p className={`font-medium ${
                      laminate.availability === 'In Stock' 
                        ? 'text-green-600' 
                        : laminate.availability === 'Limited Stock' 
                          ? 'text-yellow-600' 
                          : 'text-red-600'
                    }`}>
                      {laminate.availability}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="btn-primary flex-1">Request Sample</button>
                  <button className="btn-secondary flex-1">Contact Dealer</button>
                </div>
                
                {/* 3D Visualization Section */}
                <div className="mt-2 p-4 bg-primary-50 rounded-lg">
                  <h3 className="font-bold mb-2 flex items-center">
                    <FaCube className="mr-2 text-primary-600" />
                    Visualize in 3D
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    See how this laminate looks in a realistic 3D room environment
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    <Link 
                      href="/visualize" 
                      className="btn-secondary text-sm py-2 text-center"
                      onClick={() => handleVisualize('wall')}
                    >
                      Apply to Walls
                    </Link>
                    <Link 
                      href="/visualize" 
                      className="btn-secondary text-sm py-2 text-center"
                      onClick={() => handleVisualize('floor')}
                    >
                      Apply to Floor
                    </Link>
                    <Link 
                      href="/visualize" 
                      className="btn-secondary text-sm py-2 text-center"
                      onClick={() => handleVisualize('dressing')}
                    >
                      Apply to Dressing
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Laminates */}
        {relatedLaminates.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Similar Laminates You Might Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedLaminates.map((related) => (
                <Link key={related.id} href={`/laminate/${related.id}`} className="card group h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={related.image}
                      alt={related.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 text-xs font-medium">
                      {related.brand.charAt(0).toUpperCase() + related.brand.slice(1)}
                    </div>
                  </div>
                  <div className="p-4 flex-grow">
                    <h3 className="text-lg font-bold mb-1">{related.name}</h3>
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-400 mr-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className={`text-xs ${i < related.rating ? 'text-yellow-400' : 'text-gray-300'}`} />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">{related.rating.toFixed(1)}</span>
                    </div>
                    <p className="text-gray-600 text-sm line-clamp-2">{related.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
} 