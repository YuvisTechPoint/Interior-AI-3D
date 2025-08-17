'use client';

import { useState, useEffect } from '@/hooks/react-hooks';
import { useRoomStore } from '@/store/roomStore';
import { laminateData } from '@/data/laminates';
import { Laminate } from '@/types/laminate';
import Image from 'next/image';
import { HexColorPicker } from 'react-colorful';
import { Disclosure, Tab } from '@headlessui/react';
import { FaChevronDown, FaChevronUp, FaAdjust, FaPalette, FaImage, FaRuler, FaCheck } from 'react-icons/fa';

// Define a simpler type for input events
type InputEvent = { target: { value: string } };

export default function RoomControls() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'wall' | 'floor' | 'dressing' | 'ceiling' | 'bed'>('wall');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [customColor, setCustomColor] = useState('#ffffff');
  
  // Ensure component is mounted before accessing store
  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Access store only after component is mounted
  const {
    selectedWallLaminate,
    selectedFloorLaminate,
    selectedDressingLaminate,
    selectedCeilingLaminate,
    selectedBedLaminate,
    setSelectedWallLaminate,
    setSelectedFloorLaminate,
    setSelectedDressingLaminate,
    setSelectedCeilingLaminate,
    setSelectedBedLaminate,
    materialProperties,
    updateMaterialProperty,
    activeRoom,
    setActiveRoom,
  } = useRoomStore();
  
  // Filter laminates by type (based on colors or other criteria)
  const wallLaminates = laminateData.filter(laminate => 
    laminate.colors.includes('wooden') || 
    laminate.colors.includes('blue') || 
    laminate.colors.includes('bluish')
  );
  
  const floorLaminates = laminateData.filter(laminate => 
    laminate.colors.includes('wooden')
  );
  
  const dressingLaminates = laminateData.filter(laminate => 
    laminate.colors.includes('wooden') || 
    laminate.colors.includes('luxury')
  );
  
  const ceilingLaminates = laminateData.filter(laminate => 
    laminate.colors.includes('white') || 
    laminate.colors.includes('bright')
  );
  
  const bedLaminates = laminateData.filter(laminate => 
    laminate.colors.includes('wooden') || 
    laminate.colors.includes('luxury') || 
    laminate.colors.includes('neutral')
  );
  
  // Get active laminates based on the current tab
  const getActiveLaminates = () => {
    switch (activeTab) {
      case 'wall':
        return wallLaminates;
      case 'floor':
        return floorLaminates;
      case 'dressing':
        return dressingLaminates;
      case 'ceiling':
        return ceilingLaminates;
      case 'bed':
        return bedLaminates;
      default:
        return [];
    }
  };
  
  // Handle laminate selection with proper error handling
  const handleLaminateSelect = (laminate: Laminate) => {
    if (!laminate || !laminate.id) {
      console.error('Invalid laminate selected:', laminate);
      return;
    }
    
    try {
      // Directly set the selected laminate without using setTimeout
      switch (activeTab) {
        case 'wall':
          setSelectedWallLaminate(laminate);
          break;
        case 'floor':
          setSelectedFloorLaminate(laminate);
          break;
        case 'dressing':
          setSelectedDressingLaminate(laminate);
          break;
        case 'ceiling':
          setSelectedCeilingLaminate(laminate);
          break;
        case 'bed':
          setSelectedBedLaminate(laminate);
          break;
        default:
          console.warn(`Unknown tab: ${activeTab}`);
      }
      
      // Log the selection for debugging
      console.log(`Selected ${activeTab} laminate:`, laminate);
    } catch (error) {
      console.error('Error selecting laminate:', error);
    }
  };
  
  // Handle clear laminate selection
  const handleClearLaminate = () => {
    try {
      switch (activeTab) {
        case 'wall':
          setSelectedWallLaminate(null);
          break;
        case 'floor':
          setSelectedFloorLaminate(null);
          break;
        case 'dressing':
          setSelectedDressingLaminate(null);
          break;
        case 'ceiling':
          setSelectedCeilingLaminate(null);
          break;
        case 'bed':
          setSelectedBedLaminate(null);
          break;
        default:
          console.warn(`Unknown tab: ${activeTab}`);
      }
    } catch (error) {
      console.error('Error clearing laminate:', error);
    }
  };
  
  // Get the currently selected laminate based on the active tab
  const getSelectedLaminate = () => {
    if (!mounted) return null;
    
    switch (activeTab) {
      case 'wall':
        return selectedWallLaminate;
      case 'floor':
        return selectedFloorLaminate;
      case 'dressing':
        return selectedDressingLaminate;
      case 'ceiling':
        return selectedCeilingLaminate;
      case 'bed':
        return selectedBedLaminate;
      default:
        return null;
    }
  };
  
  // Get the material properties for the active tab
  const getActiveMaterialProperties = () => {
    return materialProperties[activeTab as keyof typeof materialProperties];
  };
  
  // Handle material property changes with validation and error handling
  const handleMaterialPropertyChange = (property: string, value: number) => {
    try {
      // Validate the value based on the property
      let validatedValue = value;
      
      switch (property) {
        case 'metalness':
        case 'roughness':
          // Ensure values are between 0 and 1
          validatedValue = Math.max(0, Math.min(1, value));
          break;
        case 'normalScale':
        case 'aoIntensity':
          // Ensure values are between 0 and 2
          validatedValue = Math.max(0, Math.min(2, value));
          break;
        default:
          console.warn(`Unknown property: ${property}`);
          return;
      }
      
      // Update the property with the validated value
      updateMaterialProperty(activeTab, property, validatedValue);
    } catch (error) {
      console.error('Error updating material property:', error);
    }
  };
  
  if (!mounted) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 mt-4 flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600"></div>
        <p className="ml-3 text-gray-600">Loading controls...</p>
      </div>
    );
  }
  
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mt-4">
      <div className="mb-4">
        <h2 className="text-xl font-bold mb-2">Room Visualization Controls</h2>
        <p className="text-gray-600 text-sm">
          Customize your bedroom with different materials, textures, and finishes
        </p>
      </div>
      
      {/* Room Type Selector */}
      <div className="mb-6">
        <h3 className="text-lg font-medium mb-2">Room Type</h3>
        <div className="flex space-x-4">
          <button
            className={`px-4 py-2 rounded-md ${
              activeRoom === 'livingRoom' 
                ? 'bg-primary-600 text-white' 
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
            onClick={() => setActiveRoom('livingRoom')}
          >
            Living Room
          </button>
          <button
            className={`px-4 py-2 rounded-md ${
              activeRoom === 'bedroom' 
                ? 'bg-primary-600 text-white' 
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
            onClick={() => setActiveRoom('bedroom')}
          >
            Bedroom
          </button>
        </div>
      </div>
      
      {/* Surface Selector Tabs */}
      <div className="mb-6">
        <Tab.Group onChange={(index: number) => {
          const tabs = ['wall', 'floor', 'dressing', 'ceiling', 'bed'] as const;
          setActiveTab(tabs[index]);
        }}>
          <Tab.List className="flex space-x-2 rounded-xl bg-gray-100 p-1">
            {['Walls', 'Floor', 'Dressing', 'Ceiling', 'Bed'].map((category, idx) => (
              <Tab
                key={idx}
                className={({ selected }: { selected: boolean }) =>
                  `w-full rounded-lg py-2.5 text-sm font-medium leading-5 
                  ${selected
                    ? 'bg-primary-600 text-white shadow'
                    : 'text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                  }`
                }
              >
                {category}
              </Tab>
            ))}
          </Tab.List>
        </Tab.Group>
      </div>
      
      {/* Material Properties Controls */}
      <Disclosure defaultOpen={true}>
        {({ open }: { open: boolean }) => (
          <>
            <Disclosure.Button className="flex w-full justify-between rounded-lg bg-gray-100 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none">
              <div className="flex items-center">
                <span className="mr-2"><FaAdjust /></span>
                <span>Material Properties</span>
              </div>
              {open ? <span><FaChevronUp /></span> : <span><FaChevronDown /></span>}
            </Disclosure.Button>
            <Disclosure.Panel className="px-4 pt-4 pb-2 text-sm text-gray-500">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Metalness ({getActiveMaterialProperties().metalness.toFixed(2)})
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={getActiveMaterialProperties().metalness}
                    onChange={(e: InputEvent) => handleMaterialPropertyChange('metalness', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Roughness ({getActiveMaterialProperties().roughness.toFixed(2)})
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={getActiveMaterialProperties().roughness}
                    onChange={(e: InputEvent) => handleMaterialPropertyChange('roughness', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Normal Scale ({getActiveMaterialProperties().normalScale.toFixed(2)})
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={getActiveMaterialProperties().normalScale}
                    onChange={(e: InputEvent) => handleMaterialPropertyChange('normalScale', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    AO Intensity ({getActiveMaterialProperties().aoIntensity.toFixed(2)})
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={getActiveMaterialProperties().aoIntensity}
                    onChange={(e: InputEvent) => handleMaterialPropertyChange('aoIntensity', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
      
      {/* Selected Laminate */}
      <div className="mt-4 mb-6">
        <h3 className="text-lg font-medium mb-2">Selected Laminate</h3>
        {getSelectedLaminate() ? (
          <div className="flex items-center space-x-4">
            <div className="relative w-16 h-16 overflow-hidden rounded-md">
              <Image
                src={getSelectedLaminate()?.image || ''}
                alt={getSelectedLaminate()?.name || ''}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-medium">{getSelectedLaminate()?.name}</p>
              <p className="text-sm text-gray-600">{getSelectedLaminate()?.brand}</p>
            </div>
            <button
              className="ml-auto text-red-600 hover:text-red-800"
              onClick={handleClearLaminate}
            >
              Clear
            </button>
          </div>
        ) : (
          <p className="text-gray-500">No laminate selected for {activeTab}</p>
        )}
      </div>
      
      {/* Laminate Options */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium">Available Laminates</h3>
          <button 
            className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center px-3 py-1 rounded-full bg-primary-50 hover:bg-primary-100 transition-colors"
            onClick={() => setShowColorPicker(!showColorPicker)}
          >
            <span className="mr-2"><FaPalette /></span>
            {showColorPicker ? 'Hide Color Picker' : 'Show Color Picker'}
          </button>
        </div>
        
        {showColorPicker && (
          <div className="mb-6 p-5 border rounded-lg bg-white shadow-sm">
            <h4 className="text-sm font-medium mb-3 flex items-center">
              <span className="mr-2 text-primary-600"><FaPalette /></span>
              Custom Color Selection
            </h4>
            <div className="flex flex-col md:flex-row items-start gap-4">
              <div className="flex-grow">
                <HexColorPicker 
                  color={customColor} 
                  onChange={setCustomColor} 
                  className="!w-full !h-40"
                />
                <div className="mt-2">
                  <input 
                    type="text" 
                    value={customColor} 
                    onChange={(e: InputEvent) => setCustomColor(e.target.value)}
                    className="w-full px-3 py-2 border rounded text-sm"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center">
                <div 
                  className="w-20 h-20 rounded-md border border-gray-300 mb-3 shadow-inner"
                  style={{ backgroundColor: customColor }}
                ></div>
                <button
                  className="btn-primary text-sm px-4 py-2 w-full flex items-center justify-center"
                  onClick={() => {
                    // Create a custom laminate with the selected color
                    const customLaminate: Laminate = {
                      id: `custom-${Date.now()}`,
                      name: `Custom ${customColor.toUpperCase()}`,
                      brand: 'Custom',
                      description: 'Custom color laminate for your personalized interior design',
                      image: '', // We would need to generate an image here
                      colors: ['custom'],
                      rating: 5,
                      price: 0,
                      catalogCode: 'CUSTOM',
                      features: ['Custom Color', 'Personalized Design'],
                      availability: 'In Stock',
                    };
                    
                    handleLaminateSelect(customLaminate);
                  }}
                >
                  <span className="mr-2"><FaCheck /></span>
                  Apply Color
                </button>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-6 gap-2">
              {['#FFFFFF', '#F5F5F5', '#E0E0E0', '#BDBDBD', '#9E9E9E', '#212121', 
                '#FFCDD2', '#F8BBD0', '#E1BEE7', '#D1C4E9', '#C5CAE9', '#BBDEFB',
                '#B3E5FC', '#B2EBF2', '#B2DFDB', '#C8E6C9', '#DCEDC8', '#F0F4C3',
                '#FFF9C4', '#FFECB3', '#FFE0B2', '#FFCCBC'].map((color) => (
                <div 
                  key={color}
                  className="w-full aspect-square rounded-md border border-gray-200 cursor-pointer hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                  onClick={() => setCustomColor(color)}
                  title={color}
                ></div>
              ))}
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-h-72 overflow-y-auto p-2 bg-gray-50 rounded-lg">
          {getActiveLaminates().map((laminate) => (
            <div
              key={laminate.id}
              className={`cursor-pointer rounded-md overflow-hidden border-2 bg-white shadow-sm hover:shadow-md transition-shadow ${
                getSelectedLaminate()?.id === laminate.id
                  ? 'border-primary-600 ring-2 ring-primary-200'
                  : 'border-transparent hover:border-gray-300'
              }`}
              onClick={() => handleLaminateSelect(laminate)}
            >
              <div className="relative h-24">
                <Image
                  src={laminate.image || `https://via.placeholder.com/300/${customColor.replace('#', '')}?text=${laminate.name}`}
                  alt={laminate.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-2 bg-white">
                <p className="text-xs font-medium truncate">{laminate.name}</p>
                <p className="text-xs text-gray-600 truncate">{laminate.brand}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 