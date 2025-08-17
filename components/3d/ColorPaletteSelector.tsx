'use client';

import React, { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { useRoomStore } from '@/store/roomStore';
import { Disclosure, Tab } from '@headlessui/react';
import { FaChevronDown, FaChevronUp, FaPalette, FaCheck } from 'react-icons/fa';

// Pre-set color themes
const colorThemes = {
  'Elegant Off-White & Beige': {
    wall: '#f5f5f0', // Off-white for walls
    accent: '#e8e6d9', // Beige accent
    ceiling: '#ffffff', // White ceiling
    floor: '#e5cda7', // Light wooden floor
    dressing: '#e8e6d9', // Beige for dressing unit
    bed: '#f5f5f5', // Light color for bed
    doorFrame: '#d7ccc8', // Light taupe for door frame
    windowFrame: '#d7ccc8', // Light taupe for window frame
    finishes: {
      wall: { metalness: 0.1, roughness: 0.7 }, // Slightly glossy walls
      floor: { metalness: 0.1, roughness: 0.8 },
      dressing: { metalness: 0.2, roughness: 0.5 }, // More glossy dressing unit
      ceiling: { metalness: 0.0, roughness: 0.95 },
      bed: { metalness: 0.05, roughness: 0.8 },
    }
  },
  'Modern Minimalist': {
    wall: '#f5f5f5', // white
    accent: '#a0c4ff', // soft blue
    ceiling: '#ffffff', // white
    floor: '#d9d9d9', // light gray
    dressing: '#e0e0e0', // light gray
    bed: '#b0b0b0', // medium gray
    doorFrame: '#d0d0d0', // light gray
    windowFrame: '#d0d0d0', // light gray
    finishes: {
      wall: { metalness: 0.0, roughness: 0.9 },
      floor: { metalness: 0.0, roughness: 0.8 },
      dressing: { metalness: 0.0, roughness: 0.7 },
      ceiling: { metalness: 0.0, roughness: 0.95 },
      bed: { metalness: 0.0, roughness: 0.8 },
    }
  },
  'Luxury Warmth': {
    wall: '#f0e6d2', // beige
    accent: '#c19a6b', // warm brown
    ceiling: '#fff8e6', // cream
    floor: '#8b5a2b', // rich wood
    dressing: '#6d4c41', // dark wood
    bed: '#795548', // medium wood
    doorFrame: '#5d4037', // dark wood
    windowFrame: '#5d4037', // dark wood
    finishes: {
      wall: { metalness: 0.1, roughness: 0.7 },
      floor: { metalness: 0.2, roughness: 0.6 },
      dressing: { metalness: 0.15, roughness: 0.5 },
      ceiling: { metalness: 0.05, roughness: 0.9 },
      bed: { metalness: 0.2, roughness: 0.6 },
    }
  },
  'Scandinavian Light': {
    wall: '#f9f9f9', // off-white
    accent: '#e6f2ff', // light blue
    ceiling: '#ffffff', // white
    floor: '#e5cda7', // light wood
    dressing: '#d7ccc8', // light taupe
    bed: '#e0e0e0', // light gray
    doorFrame: '#d7ccc8', // light taupe
    windowFrame: '#d7ccc8', // light taupe
    finishes: {
      wall: { metalness: 0.0, roughness: 0.9 },
      floor: { metalness: 0.1, roughness: 0.8 },
      dressing: { metalness: 0.05, roughness: 0.8 },
      ceiling: { metalness: 0.0, roughness: 0.95 },
      bed: { metalness: 0.05, roughness: 0.85 },
    }
  },
  'Urban Industrial': {
    wall: '#e0e0e0', // light gray
    accent: '#607d8b', // blue-gray
    ceiling: '#f5f5f5', // white
    floor: '#4e342e', // dark brown
    dressing: '#455a64', // dark blue-gray
    bed: '#5d4037', // dark brown
    doorFrame: '#37474f', // dark gray
    windowFrame: '#37474f', // dark gray
    finishes: {
      wall: { metalness: 0.2, roughness: 0.7 },
      floor: { metalness: 0.1, roughness: 0.8 },
      dressing: { metalness: 0.3, roughness: 0.6 },
      ceiling: { metalness: 0.1, roughness: 0.9 },
      bed: { metalness: 0.2, roughness: 0.7 },
    }
  },
  'Natural Calm': {
    wall: '#e8f5e9', // light mint
    accent: '#a5d6a7', // mint
    ceiling: '#f1f8e9', // light green-white
    floor: '#a1887f', // medium wood
    dressing: '#8d6e63', // medium-dark wood
    bed: '#a1887f', // medium wood
    doorFrame: '#8d6e63', // medium-dark wood
    windowFrame: '#8d6e63', // medium-dark wood
    finishes: {
      wall: { metalness: 0.0, roughness: 0.9 },
      floor: { metalness: 0.1, roughness: 0.8 },
      dressing: { metalness: 0.1, roughness: 0.7 },
      ceiling: { metalness: 0.0, roughness: 0.95 },
      bed: { metalness: 0.1, roughness: 0.8 },
    }
  }
};

// Types from roomStore
type MaterialSurface = 'wall' | 'floor' | 'dressing' | 'ceiling' | 'bed';

type FinishName = 'matte' | 'satin' | 'semiGloss' | 'gloss' | 'metallic';
type FinishType = FinishName | 'custom';

// Material finish options
const finishOptions: Record<FinishName, { metalness: number; roughness: number; label: string; description: string }> = {
  matte: { metalness: 0.0, roughness: 0.9, label: 'Matte', description: 'No shine, completely flat appearance' },
  satin: { metalness: 0.1, roughness: 0.7, label: 'Satin', description: 'Subtle, soft sheen' },
  semiGloss: { metalness: 0.2, roughness: 0.5, label: 'Semi-Gloss', description: 'Moderate shine with some reflection' },
  gloss: { metalness: 0.3, roughness: 0.3, label: 'Gloss', description: 'High shine with noticeable reflection' },
  metallic: { metalness: 0.8, roughness: 0.2, label: 'Metallic', description: 'Highly reflective with metal-like appearance' },
};

export default function ColorPaletteSelector() {
  const [activeTab, setActiveTab] = useState<'wall' | 'accent' | 'ceiling' | 'floor' | 'dressing' | 'bed' | 'frames'>('wall');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  // Track selected finish for each surface
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, FinishType>>({
    wall: 'matte',
    accent: 'matte',
    ceiling: 'matte',
    floor: 'satin',
    dressing: 'satin',
    bed: 'matte',
    frames: 'semiGloss',
  });
  
  const {
    customColors,
    setCustomColor,
    materialProperties,
    updateMaterialProperty,
    setSelectedWallLaminate,
    setSelectedFloorLaminate,
    setSelectedDressingLaminate,
    setSelectedCeilingLaminate,
    setSelectedBedLaminate,
  } = useRoomStore();
  
  // Handle color change with validation and error handling
  const handleColorChange = (color: string) => {
    try {
      // Validate the color format (should be a valid hex color)
      const isValidHexColor = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
      
      if (!isValidHexColor) {
        console.error('Invalid hex color format:', color);
        return;
      }
      
      // Apply the color to the selected surface
      setCustomColor(activeTab, color);
      
      // When changing a color, also update any selected laminate to null
      // This ensures the color is visible and not overridden by a laminate texture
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
          // For other tabs like 'frames', just apply the color
          break;
      }
      
      setSelectedTheme(null); // Clear selected theme when manually changing colors
    } catch (error) {
      console.error('Error applying color:', error);
    }
  };
  
  // Apply a pre-set theme with validation and error handling
  const applyTheme = (themeName: string) => {
    try {
      if (!colorThemes[themeName]) {
        console.error(`Theme "${themeName}" not found`);
        return;
      }
      
      const theme = colorThemes[themeName];
      
      // Clear any selected laminates first to ensure colors are visible
      setSelectedWallLaminate(null);
      setSelectedFloorLaminate(null);
      setSelectedDressingLaminate(null);
      setSelectedCeilingLaminate(null);
      setSelectedBedLaminate(null);
      
      // Apply colors after a short delay to ensure laminates are cleared
      setTimeout(() => {
        try {
          // Apply colors
          setCustomColor('wall', theme.wall);
          setCustomColor('accent', theme.accent);
          setCustomColor('ceiling', theme.ceiling);
          setCustomColor('floor', theme.floor);
          setCustomColor('dressing', theme.dressing);
          setCustomColor('bed', theme.bed);
          setCustomColor('doorFrame', theme.doorFrame);
          setCustomColor('windowFrame', theme.windowFrame);
          
          // Apply finishes
          Object.entries(theme.finishes).forEach(([surface, properties]) => {
            updateMaterialProperty(surface as MaterialSurface, 'metalness', properties.metalness);
            updateMaterialProperty(surface as MaterialSurface, 'roughness', properties.roughness);
          });
          
          setSelectedTheme(themeName);
        } catch (innerError) {
          console.error('Error applying theme properties:', innerError);
        }
      }, 100);
    } catch (error) {
      console.error('Error applying theme:', error);
    }
  };
  
  // Apply a finish to the current surface with validation and error handling
  const applyFinish = (finishName: FinishName) => {
    try {
      const finish = finishOptions[finishName];
      if (!finish) {
        console.error(`Finish "${finishName}" not found`);
        return;
      }
      
      updateMaterialProperty(activeTab, 'metalness', finish.metalness);
      updateMaterialProperty(activeTab, 'roughness', finish.roughness);
      
      // Update selected finish for this surface
      setSelectedFinishes((prev: Record<string, FinishType>) => ({
        ...prev,
        [activeTab]: finishName
      }));
    } catch (error) {
      console.error('Error applying finish:', error);
    }
  };
  
  // Determine if current material properties match a predefined finish
  const getCurrentFinish = (): FinishType => {
    return selectedFinishes[activeTab] || 'custom';
  };

  // Get label for current finish
  const getFinishLabel = (): string => {
    const currentFinish = getCurrentFinish();
    return currentFinish === 'custom' ? 'Custom' : finishOptions[currentFinish].label;
  };
  
  // Get the current color based on the active tab
  const getCurrentColor = () => {
    switch (activeTab) {
      case 'wall':
        return customColors.wall;
      case 'accent':
        return customColors.accent;
      case 'ceiling':
        return customColors.ceiling;
      case 'floor':
        return customColors.floor;
      case 'dressing':
        return customColors.dressing;
      case 'bed':
        return customColors.bed;
      case 'frames':
        return customColors.doorFrame; // Show door frame color when frames tab is active
      default:
        return '#ffffff';
    }
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mt-4">
      <div className="mb-4">
        <h2 className="text-xl font-bold mb-2">Color Palette Selector</h2>
        <p className="text-gray-600 text-sm">
          Customize colors and finishes for different surfaces in the room
        </p>
      </div>
      
      {/* Pre-set Themes */}
      <Disclosure defaultOpen={true}>
        {({ open }) => (
          <>
            <Disclosure.Button className="flex w-full justify-between rounded-lg bg-gray-100 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none mb-4">
              <div className="flex items-center">
                <FaPalette className="mr-2" />
                <span>Pre-set Color Themes</span>
              </div>
              {open ? <FaChevronUp /> : <FaChevronDown />}
            </Disclosure.Button>
            <Disclosure.Panel className="px-4 pt-2 pb-4 text-sm text-gray-500">
              <div className="grid grid-cols-2 gap-2">
                {Object.keys(colorThemes).map((themeName) => (
                  <button
                    key={themeName}
                    className={`p-2 rounded-md text-left text-xs ${
                      selectedTheme === themeName
                        ? 'bg-primary-100 border border-primary-500'
                        : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                    }`}
                    onClick={() => applyTheme(themeName)}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{themeName}</span>
                      {selectedTheme === themeName && (
                        <FaCheck className="text-primary-500" />
                      )}
                    </div>
                    <div className="flex mt-2 space-x-1">
                      {['wall', 'accent', 'floor', 'dressing'].map((key) => (
                        <div
                          key={key}
                          className="w-5 h-5 rounded-full border border-gray-300"
                          style={{ backgroundColor: colorThemes[themeName][key] }}
                        />
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
      
      {/* Surface Selector Tabs */}
      <div className="mb-4">
        <Tab.Group onChange={(index) => {
          const tabs = ['wall', 'accent', 'ceiling', 'floor', 'dressing', 'bed', 'frames'] as const;
          setActiveTab(tabs[index]);
        }}>
          <Tab.List className="flex space-x-1 rounded-xl bg-gray-100 p-1">
            {['Walls', 'Accent', 'Ceiling', 'Floor', 'Dressing', 'Bed', 'Frames'].map((category, idx) => (
              <Tab
                key={idx}
                className={({ selected }) =>
                  `w-full rounded-lg py-2 text-xs font-medium leading-5 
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
      
      {/* Color Picker */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-md font-medium">Color</h3>
          <button 
            className="text-primary-600 hover:text-primary-700 text-xs font-medium flex items-center"
            onClick={() => setShowColorPicker(!showColorPicker)}
          >
            <FaPalette className="mr-1" />
            {showColorPicker ? 'Hide Color Picker' : 'Show Color Picker'}
          </button>
        </div>
        
        <div className="flex items-center space-x-4 mb-2">
          <div 
            className="w-10 h-10 rounded-md border border-gray-300"
            style={{ backgroundColor: getCurrentColor() }}
          />
          <div>
            <p className="text-sm font-medium">{getCurrentColor().toUpperCase()}</p>
            <p className="text-xs text-gray-500">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Color
            </p>
          </div>
        </div>
        
        {showColorPicker && (
          <div className="p-4 border rounded-lg">
            <HexColorPicker 
              color={getCurrentColor()} 
              onChange={(color: string) => handleColorChange(color)} 
              className="!w-full !h-40"
            />
          </div>
        )}
      </div>
      
      {/* Material Finish Selector */}
      <div className="mb-4">
        <h3 className="text-md font-medium mb-2">Material Finish</h3>
        <p className="text-xs text-gray-500 mb-2">
          Currently selected: <span className="font-medium">{getFinishLabel()}</span> finish for {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
        </p>
        <div className="grid grid-cols-1 gap-2 mb-3">
          {(Object.entries(finishOptions) as [FinishName, typeof finishOptions[FinishName]][]).map(([name, properties]) => (
            <button
              key={name}
              className={`px-3 py-2 rounded-md text-xs font-medium flex justify-between items-center ${
                getCurrentFinish() === name 
                  ? 'bg-primary-50 border border-primary-300 text-primary-700' 
                  : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
              }`}
              onClick={() => applyFinish(name)}
            >
              <div className="flex flex-col items-start">
                <span className="font-medium">{properties.label}</span>
                <span className="text-xs text-gray-500 mt-1">{properties.description}</span>
              </div>
              {getCurrentFinish() === name && (
                <div className="bg-primary-100 p-1 rounded-full">
                  <FaCheck className="text-primary-600 text-xs" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
      
      {/* Material Properties */}
      <div className="mb-4">
        <Disclosure>
          {({ open }: { open: boolean }) => (
            <>
              <Disclosure.Button className="flex w-full justify-between rounded-lg bg-gray-100 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none mb-2">
                <h3 className="text-md font-medium">Fine-tune Properties</h3>
                {open ? <FaChevronUp /> : <FaChevronDown />}
              </Disclosure.Button>
              <Disclosure.Panel className="px-1 pt-2 pb-2">
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Metalness ({materialProperties && 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface] ? 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface].metalness.toFixed(2) : 
                        '0.00'})
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={materialProperties && 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface] ? 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface].metalness : 
                        0}
                      onChange={(e) => {
                        updateMaterialProperty(activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface, 'metalness', parseFloat(e.target.value));
                        setSelectedFinishes((prev: Record<string, FinishType>) => ({
                          ...prev,
                          [activeTab]: 'custom'
                        }));
                      }}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Roughness ({materialProperties && 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface] ? 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface].roughness.toFixed(2) : 
                        '0.80'})
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={materialProperties && 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface] ? 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface].roughness : 
                        0.8}
                      onChange={(e) => {
                        updateMaterialProperty(activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface, 'roughness', parseFloat(e.target.value));
                        setSelectedFinishes((prev: Record<string, FinishType>) => ({
                          ...prev,
                          [activeTab]: 'custom'
                        }));
                      }}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Normal Scale ({materialProperties && 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface] ? 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface].normalScale?.toFixed(2) : 
                        '1.00'})
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="2"
                      step="0.05"
                      value={materialProperties && 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface] ? 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface].normalScale || 1 : 
                        1}
                      onChange={(e) => updateMaterialProperty(activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface, 'normalScale', parseFloat(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      AO Intensity ({materialProperties && 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface] ? 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface].aoIntensity?.toFixed(2) : 
                        '1.00'})
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="2"
                      step="0.05"
                      value={materialProperties && 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface] ? 
                        materialProperties[activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface].aoIntensity || 1 : 
                        1}
                      onChange={(e) => updateMaterialProperty(activeTab === 'frames' ? 'wall' : activeTab as MaterialSurface, 'aoIntensity', parseFloat(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </div>
    </div>
  );
} 