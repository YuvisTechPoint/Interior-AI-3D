'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaArrowLeft, FaCamera, FaDownload, FaShareAlt } from 'react-icons/fa';
import dynamic from 'next/dynamic';
import { useRoomStore } from '@/store/roomStore';
import { Tab } from '@headlessui/react';

// Dynamically import the StandaloneRoom component with no SSR
const StandaloneRoom = dynamic(() => import('@/components/3d/StandaloneRoom'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] bg-gray-100 rounded-lg flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      <p className="ml-3 text-gray-600">Loading 3D visualization...</p>
    </div>
  )
});

// Dynamically import the control components
const RoomControls = dynamic(() => import('@/components/3d/RoomControls'), { ssr: false });
const ColorPaletteSelector = dynamic(() => import('@/components/3d/ColorPaletteSelector'), { ssr: false });
const LightingControls = dynamic(() => import('@/components/3d/LightingControls'), { ssr: false });
const NavigationControls = dynamic(() => import('@/components/3d/NavigationControls'), { ssr: false });

export default function VisualizePage() {
  const [showInfo, setShowInfo] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  
  const { 
    selectedWallLaminate,
    selectedFloorLaminate,
    selectedDressingLaminate,
    selectedCeilingLaminate,
    selectedBedLaminate,
    customColors,
    activeRoom,
    setActiveRoom
  } = useRoomStore();
  
  // Ensure component is mounted before accessing store
  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Handle screenshot (this would need to be implemented with a library like html-to-image)
  const handleScreenshot = () => {
    alert('Screenshot functionality would be implemented here');
  };
  
  // Handle download (this would save the current configuration)
  const handleDownload = () => {
    const configuration = {
      selectedWallLaminate: selectedWallLaminate?.id,
      selectedFloorLaminate: selectedFloorLaminate?.id,
      selectedDressingLaminate: selectedDressingLaminate?.id,
      selectedCeilingLaminate: selectedCeilingLaminate?.id,
      selectedBedLaminate: selectedBedLaminate?.id,
      customColors,
      activeRoom
    };
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(configuration));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "room-configuration.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };
  
  // Handle share (this would generate a shareable link)
  const handleShare = () => {
    alert('Share functionality would be implemented here');
  };
  
  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        <p className="ml-3 text-gray-600">Loading visualization...</p>
      </div>
    );
  }
  
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-between items-center">
          <Link href="/search" className="inline-flex items-center text-primary-600 hover:text-primary-700">
            <FaArrowLeft className="mr-2" />
            Back to Search
          </Link>
          
          <div className="flex space-x-4">
            <button 
              className="btn-secondary flex items-center"
              onClick={handleScreenshot}
            >
              <FaCamera className="mr-2" />
              Screenshot
            </button>
            <button 
              className="btn-secondary flex items-center"
              onClick={handleDownload}
            >
              <FaDownload className="mr-2" />
              Save
            </button>
            <button 
              className="btn-secondary flex items-center"
              onClick={handleShare}
            >
              <FaShareAlt className="mr-2" />
              Share
            </button>
          </div>
        </div>
        
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">3D Room Visualization</h1>
          <p className="text-lg text-gray-600">
            Visualize how different colors and materials will look in your space
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {/* 3D Room Visualization */}
            <StandaloneRoom />
            
            {/* Room Information */}
            <div className="mt-4 bg-white rounded-lg shadow-md p-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Room Dimensions</h2>
                <button 
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  onClick={() => setShowInfo(!showInfo)}
                >
                  {showInfo ? 'Hide Details' : 'Show Details'}
                </button>
              </div>
              
              {showInfo && (
                <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Room Length</p>
                    <p className="font-medium">16.5 ft</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Room Width</p>
                    <p className="font-medium">9.5 ft</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Ceiling Height</p>
                    <p className="font-medium">10 ft</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Door Size</p>
                    <p className="font-medium">31" × 74"</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Window 1 Size</p>
                    <p className="font-medium">68" × 55"</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Window 2 Size</p>
                    <p className="font-medium">44" × 54"</p>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div>
            {/* Control Tabs */}
            <Tab.Group selectedIndex={activeTab} onChange={setActiveTab}>
              <Tab.List className="flex space-x-1 rounded-xl bg-gray-100 p-1 mb-4">
                <Tab className={({ selected }) =>
                  `w-full rounded-lg py-2.5 text-sm font-medium leading-5 
                  ${selected
                    ? 'bg-primary-600 text-white shadow'
                    : 'text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                  }`
                }>
                  Materials
                </Tab>
                <Tab className={({ selected }) =>
                  `w-full rounded-lg py-2.5 text-sm font-medium leading-5 
                  ${selected
                    ? 'bg-primary-600 text-white shadow'
                    : 'text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                  }`
                }>
                  Colors
                </Tab>
                <Tab className={({ selected }) =>
                  `w-full rounded-lg py-2.5 text-sm font-medium leading-5 
                  ${selected
                    ? 'bg-primary-600 text-white shadow'
                    : 'text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                  }`
                }>
                  Lighting
                </Tab>
                <Tab className={({ selected }) =>
                  `w-full rounded-lg py-2.5 text-sm font-medium leading-5 
                  ${selected
                    ? 'bg-primary-600 text-white shadow'
                    : 'text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                  }`
                }>
                  View
                </Tab>
              </Tab.List>
              
              <Tab.Panels>
                <Tab.Panel>
                  {/* Material Controls */}
                  <RoomControls />
                </Tab.Panel>
                <Tab.Panel>
                  {/* Color Palette Controls */}
                  <ColorPaletteSelector />
                </Tab.Panel>
                <Tab.Panel>
                  {/* Lighting Controls */}
                  <LightingControls />
                </Tab.Panel>
                <Tab.Panel>
                  {/* Navigation Controls */}
                  <NavigationControls />
                </Tab.Panel>
              </Tab.Panels>
            </Tab.Group>
            
            {/* Room Type Selection */}
            <div className="bg-white rounded-lg shadow-md p-6 mt-4">
              <h2 className="text-xl font-bold mb-4 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-primary-600" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
                Room Type
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  className={`p-4 rounded-md flex flex-col items-center justify-center transition-all ${
                    activeRoom === 'livingRoom' 
                      ? 'bg-primary-100 border-2 border-primary-600 text-primary-800' 
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                  onClick={() => setActiveRoom('livingRoom')}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                  <span className="font-medium">Living Room</span>
                  <span className="text-xs text-gray-500 mt-1">16.5' × 9.5'</span>
                </button>
                <button
                  className={`p-4 rounded-md flex flex-col items-center justify-center transition-all ${
                    activeRoom === 'bedroom' 
                      ? 'bg-primary-100 border-2 border-primary-600 text-primary-800' 
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                  onClick={() => setActiveRoom('bedroom')}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2V4z" />
                    <path fillRule="evenodd" d="M4 9a1 1 0 011-1h10a1 1 0 011 1v5a2 2 0 01-2 2H6a2 2 0 01-2-2V9z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium">Bedroom</span>
                  <span className="text-xs text-gray-500 mt-1">14' × 12'</span>
                </button>
                <button
                  className={`p-4 rounded-md flex flex-col items-center justify-center transition-all ${
                    activeRoom === 'kitchen' 
                      ? 'bg-primary-100 border-2 border-primary-600 text-primary-800' 
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                  onClick={() => setActiveRoom('kitchen')}
                  disabled={!['kitchen'].includes(activeRoom)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 3a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 3a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 3a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium">Kitchen</span>
                  <span className="text-xs text-gray-500 mt-1">Coming Soon</span>
                </button>
                <button
                  className={`p-4 rounded-md flex flex-col items-center justify-center transition-all ${
                    activeRoom === 'bathroom' 
                      ? 'bg-primary-100 border-2 border-primary-600 text-primary-800' 
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                  onClick={() => setActiveRoom('bathroom')}
                  disabled={!['bathroom'].includes(activeRoom)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium">Bathroom</span>
                  <span className="text-xs text-gray-500 mt-1">Coming Soon</span>
                </button>
              </div>
              
              <div className="mt-6 p-4 bg-gray-50 rounded-md">
                <h3 className="font-medium mb-2 text-sm">Room Specifications</h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">Dimensions:</span>
                    <span className="font-medium">{activeRoom === 'bedroom' ? '14\' × 12\'' : '16.5\' × 9.5\''}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">Ceiling Height:</span>
                    <span className="font-medium">10 ft</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">Windows:</span>
                    <span className="font-medium">{activeRoom === 'bedroom' ? '1' : '2'}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">Dressing Unit:</span>
                    <span className="font-medium">7 ft</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
} 