'use client';

import React, { useState } from 'react';
import { useRoomStore } from '@/store/roomStore';
import { Disclosure, Switch } from '@headlessui/react';
import { FaChevronDown, FaChevronUp, FaSun, FaLightbulb, FaRegLightbulb } from 'react-icons/fa';
import { HexColorPicker } from 'react-colorful';

export default function LightingControls() {
  const {
    lighting,
    updateLighting,
    setLightColor,
    setLightIntensity,
  } = useRoomStore();
  
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [activeLightType, setActiveLightType] = useState<'natural' | 'ceiling' | 'lamp' | 'ambient'>('natural');
  
  // Handle light toggle
  const handleLightToggle = (lightType: keyof typeof lighting.enabled) => {
    updateLighting('enabled', {
      ...lighting.enabled,
      [lightType]: !lighting.enabled[lightType]
    });
  };
  
  // Handle light intensity change
  const handleIntensityChange = (lightType: keyof typeof lighting.intensity, value: number) => {
    setLightIntensity(lightType, value);
  };
  
  // Handle light color change
  const handleColorChange = (lightType: keyof typeof lighting.color, color: string) => {
    setLightColor(lightType, color);
  };
  
  // Get current light color based on active light type
  const getCurrentColor = () => {
    return lighting.color[activeLightType];
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mt-4">
      <div className="mb-4">
        <h2 className="text-xl font-bold mb-2">Lighting Controls</h2>
        <p className="text-gray-600 text-sm">
          Adjust lighting to see how materials appear in different conditions
        </p>
      </div>
      
      {/* Natural Light Controls */}
      <Disclosure defaultOpen={true}>
        {({ open }) => (
          <>
            <Disclosure.Button className="flex w-full justify-between rounded-lg bg-gray-100 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none mb-2">
              <div className="flex items-center">
                <FaSun className="mr-2" />
                <span>Natural Light</span>
              </div>
              <div className="flex items-center">
                <Switch
                  checked={lighting.enabled.natural}
                  onChange={() => handleLightToggle('natural')}
                  className={`${
                    lighting.enabled.natural ? 'bg-primary-600' : 'bg-gray-300'
                  } relative inline-flex h-5 w-10 items-center rounded-full mr-2`}
                >
                  <span className="sr-only">Enable Natural Light</span>
                  <span
                    className={`${
                      lighting.enabled.natural ? 'translate-x-5' : 'translate-x-1'
                    } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                  />
                </Switch>
                {open ? <FaChevronUp /> : <FaChevronDown />}
              </div>
            </Disclosure.Button>
            <Disclosure.Panel className="px-4 pt-2 pb-4 text-sm text-gray-500">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Intensity ({lighting.intensity.natural.toFixed(1)})
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={lighting.intensity.natural}
                    onChange={(e) => handleIntensityChange('natural', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    disabled={!lighting.enabled.natural}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time of Day
                  </label>
                  <select
                    className="w-full p-2 border border-gray-300 rounded-md"
                    value={lighting.timeOfDay}
                    onChange={(e) => updateLighting('timeOfDay', e.target.value)}
                    disabled={!lighting.enabled.natural}
                  >
                    <option value="morning">Morning</option>
                    <option value="noon">Noon</option>
                    <option value="afternoon">Afternoon</option>
                    <option value="evening">Evening</option>
                  </select>
                </div>
                
                <div>
                  <button
                    className="px-3 py-2 bg-primary-50 hover:bg-primary-100 text-primary-700 rounded-md text-xs font-medium w-full"
                    onClick={() => {
                      setActiveLightType('natural');
                      setShowColorPicker(!showColorPicker);
                    }}
                    disabled={!lighting.enabled.natural}
                  >
                    {showColorPicker && activeLightType === 'natural' ? 'Hide Color' : 'Change Light Color'}
                  </button>
                  
                  {showColorPicker && activeLightType === 'natural' && (
                    <div className="mt-2 p-2 border rounded-md">
                      <HexColorPicker
                        color={lighting.color.natural}
                        onChange={(color) => handleColorChange('natural', color)}
                        className="!w-full !h-40"
                      />
                    </div>
                  )}
                </div>
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
      
      {/* Ceiling Lights Controls */}
      <Disclosure>
        {({ open }) => (
          <>
            <Disclosure.Button className="flex w-full justify-between rounded-lg bg-gray-100 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none mb-2">
              <div className="flex items-center">
                <FaLightbulb className="mr-2" />
                <span>Ceiling Spotlights</span>
              </div>
              <div className="flex items-center">
                <Switch
                  checked={lighting.enabled.ceiling}
                  onChange={() => handleLightToggle('ceiling')}
                  className={`${
                    lighting.enabled.ceiling ? 'bg-primary-600' : 'bg-gray-300'
                  } relative inline-flex h-5 w-10 items-center rounded-full mr-2`}
                >
                  <span className="sr-only">Enable Ceiling Lights</span>
                  <span
                    className={`${
                      lighting.enabled.ceiling ? 'translate-x-5' : 'translate-x-1'
                    } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                  />
                </Switch>
                {open ? <FaChevronUp /> : <FaChevronDown />}
              </div>
            </Disclosure.Button>
            <Disclosure.Panel className="px-4 pt-2 pb-4 text-sm text-gray-500">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Intensity ({lighting.intensity.ceiling.toFixed(1)})
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={lighting.intensity.ceiling}
                    onChange={(e) => handleIntensityChange('ceiling', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    disabled={!lighting.enabled.ceiling}
                  />
                </div>
                
                <div>
                  <button
                    className="px-3 py-2 bg-primary-50 hover:bg-primary-100 text-primary-700 rounded-md text-xs font-medium w-full"
                    onClick={() => {
                      setActiveLightType('ceiling');
                      setShowColorPicker(!showColorPicker);
                    }}
                    disabled={!lighting.enabled.ceiling}
                  >
                    {showColorPicker && activeLightType === 'ceiling' ? 'Hide Color' : 'Change Light Color'}
                  </button>
                  
                  {showColorPicker && activeLightType === 'ceiling' && (
                    <div className="mt-2 p-2 border rounded-md">
                      <HexColorPicker
                        color={lighting.color.ceiling}
                        onChange={(color) => handleColorChange('ceiling', color)}
                        className="!w-full !h-40"
                      />
                    </div>
                  )}
                </div>
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
      
      {/* Bedside Lamp Controls */}
      <Disclosure>
        {({ open }) => (
          <>
            <Disclosure.Button className="flex w-full justify-between rounded-lg bg-gray-100 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none mb-2">
              <div className="flex items-center">
                <FaRegLightbulb className="mr-2" />
                <span>Bedside Lamp</span>
              </div>
              <div className="flex items-center">
                <Switch
                  checked={lighting.enabled.lamp}
                  onChange={() => handleLightToggle('lamp')}
                  className={`${
                    lighting.enabled.lamp ? 'bg-primary-600' : 'bg-gray-300'
                  } relative inline-flex h-5 w-10 items-center rounded-full mr-2`}
                >
                  <span className="sr-only">Enable Bedside Lamp</span>
                  <span
                    className={`${
                      lighting.enabled.lamp ? 'translate-x-5' : 'translate-x-1'
                    } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                  />
                </Switch>
                {open ? <FaChevronUp /> : <FaChevronDown />}
              </div>
            </Disclosure.Button>
            <Disclosure.Panel className="px-4 pt-2 pb-4 text-sm text-gray-500">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Intensity ({lighting.intensity.lamp.toFixed(1)})
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={lighting.intensity.lamp}
                    onChange={(e) => handleIntensityChange('lamp', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    disabled={!lighting.enabled.lamp}
                  />
                </div>
                
                <div>
                  <button
                    className="px-3 py-2 bg-primary-50 hover:bg-primary-100 text-primary-700 rounded-md text-xs font-medium w-full"
                    onClick={() => {
                      setActiveLightType('lamp');
                      setShowColorPicker(!showColorPicker);
                    }}
                    disabled={!lighting.enabled.lamp}
                  >
                    {showColorPicker && activeLightType === 'lamp' ? 'Hide Color' : 'Change Light Color'}
                  </button>
                  
                  {showColorPicker && activeLightType === 'lamp' && (
                    <div className="mt-2 p-2 border rounded-md">
                      <HexColorPicker
                        color={lighting.color.lamp}
                        onChange={(color) => handleColorChange('lamp', color)}
                        className="!w-full !h-40"
                      />
                    </div>
                  )}
                </div>
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
      
      {/* Ambient LED Controls */}
      <Disclosure>
        {({ open }) => (
          <>
            <Disclosure.Button className="flex w-full justify-between rounded-lg bg-gray-100 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none mb-2">
              <div className="flex items-center">
                <FaRegLightbulb className="mr-2" />
                <span>Ambient LED Strips</span>
              </div>
              <div className="flex items-center">
                <Switch
                  checked={lighting.enabled.ambient}
                  onChange={() => handleLightToggle('ambient')}
                  className={`${
                    lighting.enabled.ambient ? 'bg-primary-600' : 'bg-gray-300'
                  } relative inline-flex h-5 w-10 items-center rounded-full mr-2`}
                >
                  <span className="sr-only">Enable Ambient LEDs</span>
                  <span
                    className={`${
                      lighting.enabled.ambient ? 'translate-x-5' : 'translate-x-1'
                    } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                  />
                </Switch>
                {open ? <FaChevronUp /> : <FaChevronDown />}
              </div>
            </Disclosure.Button>
            <Disclosure.Panel className="px-4 pt-2 pb-4 text-sm text-gray-500">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Intensity ({lighting.intensity.ambient.toFixed(1)})
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={lighting.intensity.ambient}
                    onChange={(e) => handleIntensityChange('ambient', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    disabled={!lighting.enabled.ambient}
                  />
                </div>
                
                <div>
                  <button
                    className="px-3 py-2 bg-primary-50 hover:bg-primary-100 text-primary-700 rounded-md text-xs font-medium w-full"
                    onClick={() => {
                      setActiveLightType('ambient');
                      setShowColorPicker(!showColorPicker);
                    }}
                    disabled={!lighting.enabled.ambient}
                  >
                    {showColorPicker && activeLightType === 'ambient' ? 'Hide Color' : 'Change Light Color'}
                  </button>
                  
                  {showColorPicker && activeLightType === 'ambient' && (
                    <div className="mt-2 p-2 border rounded-md">
                      <HexColorPicker
                        color={lighting.color.ambient}
                        onChange={(color) => handleColorChange('ambient', color)}
                        className="!w-full !h-40"
                      />
                    </div>
                  )}
                </div>
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
      
      {/* Lighting Presets */}
      <div className="mt-4">
        <h3 className="text-md font-medium mb-2">Lighting Presets</h3>
        <div className="grid grid-cols-2 gap-2">
          <button
            className="px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-md text-xs font-medium"
            onClick={() => {
              updateLighting('preset', 'bright');
            }}
          >
            Bright Day
          </button>
          <button
            className="px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-md text-xs font-medium"
            onClick={() => {
              updateLighting('preset', 'evening');
            }}
          >
            Evening
          </button>
          <button
            className="px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-md text-xs font-medium"
            onClick={() => {
              updateLighting('preset', 'night');
            }}
          >
            Night
          </button>
          <button
            className="px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-md text-xs font-medium"
            onClick={() => {
              updateLighting('preset', 'cozy');
            }}
          >
            Cozy
          </button>
        </div>
      </div>
    </div>
  );
} 