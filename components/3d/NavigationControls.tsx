'use client';

import React from 'react';
import { useRoomStore } from '@/store/roomStore';
import { Disclosure, Switch } from '@headlessui/react';
import { FaChevronDown, FaChevronUp, FaCube, FaStreetView, FaMapMarkedAlt, FaCompass, FaWalking, FaRuler } from 'react-icons/fa';

export default function NavigationControls() {
  const {
    navigation,
    setNavigationMode,
    updateNavigation,
    setCameraPosition,
  } = useRoomStore();
  
  // Handle navigation mode change
  const handleModeChange = (mode: 'orbit' | 'firstPerson' | 'topDown') => {
    setNavigationMode(mode);
    
    // Set appropriate camera position based on mode
    switch (mode) {
      case 'orbit':
        setCameraPosition([0, 2, 5]);
        updateNavigation('enableRotate', true);
        updateNavigation('enablePan', true);
        updateNavigation('enableZoom', true);
        break;
      case 'firstPerson':
        setCameraPosition([0, 1.7, 0]); // Eye level
        updateNavigation('enableRotate', true);
        updateNavigation('enablePan', true);
        updateNavigation('enableZoom', false);
        break;
      case 'topDown':
        setCameraPosition([0, 8, 0]); // Above the room
        updateNavigation('enableRotate', false);
        updateNavigation('enablePan', true);
        updateNavigation('enableZoom', true);
        break;
    }
  };
  
  // Make sure minPolarAngle and maxPolarAngle are properly handled
  const updatePolarAngle = (property: string, value: number) => {
    if (property === 'minPolarAngle' || property === 'maxPolarAngle') {
      // Add these properties to the navigation object if they don't exist
      updateNavigation(property as any, value);
    }
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mt-4">
      <div className="mb-4">
        <h2 className="text-xl font-bold mb-2">Navigation Controls</h2>
        <p className="text-gray-600 text-sm">
          Change how you view and navigate the 3D room
        </p>
      </div>
      
      {/* View Mode Selector */}
      <div className="mb-6">
        <h3 className="text-md font-medium mb-2">View Mode</h3>
        <div className="grid grid-cols-3 gap-2">
          <button
            className={`flex flex-col items-center justify-center p-3 rounded-md ${
              navigation.mode === 'orbit'
                ? 'bg-primary-100 border border-primary-500 text-primary-700'
                : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
            }`}
            onClick={() => handleModeChange('orbit')}
          >
            <FaCube className="text-xl mb-1" />
            <span className="text-xs font-medium">360° Orbit</span>
            <span className="text-xs text-gray-500 mt-1">Interactive rotation</span>
          </button>
          
          <button
            className={`flex flex-col items-center justify-center p-3 rounded-md ${
              navigation.mode === 'firstPerson'
                ? 'bg-primary-100 border border-primary-500 text-primary-700'
                : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
            }`}
            onClick={() => handleModeChange('firstPerson')}
          >
            <FaStreetView className="text-xl mb-1" />
            <span className="text-xs font-medium">First Person</span>
            <span className="text-xs text-gray-500 mt-1">Real-world proportions</span>
          </button>
          
          <button
            className={`flex flex-col items-center justify-center p-3 rounded-md ${
              navigation.mode === 'topDown'
                ? 'bg-primary-100 border border-primary-500 text-primary-700'
                : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
            }`}
            onClick={() => handleModeChange('topDown')}
          >
            <FaMapMarkedAlt className="text-xl mb-1" />
            <span className="text-xs font-medium">Blueprint</span>
            <span className="text-xs text-gray-500 mt-1">Architectural view</span>
          </button>
        </div>
      </div>
      
      {/* Mode-specific controls */}
      <div className="mb-6">
        <h3 className="text-md font-medium mb-2">Mode Controls</h3>
        
        {navigation.mode === 'orbit' && (
          <div className="bg-gray-50 p-3 rounded-md">
            <div className="flex items-center mb-2">
              <FaCompass className="text-primary-600 mr-2" />
              <span className="text-sm font-medium">360° Orbit Controls</span>
            </div>
            <p className="text-xs text-gray-600 mb-3">
              Click and drag to rotate the room. Use scroll wheel to zoom in/out.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-xs font-medium"
                onClick={() => setCameraPosition([0, 2, 5])}
              >
                Front View
              </button>
              <button
                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-xs font-medium"
                onClick={() => setCameraPosition([5, 2, 0])}
              >
                Side View
              </button>
              <button
                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-xs font-medium"
                onClick={() => setCameraPosition([3, 3, 3])}
              >
                Corner View
              </button>
              <button
                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-xs font-medium"
                onClick={() => setCameraPosition([-3, 3, -3])}
              >
                Opposite Corner
              </button>
            </div>
          </div>
        )}
        
        {navigation.mode === 'firstPerson' && (
          <div className="bg-gray-50 p-3 rounded-md">
            <div className="flex items-center mb-2">
              <FaWalking className="text-primary-600 mr-2" />
              <span className="text-sm font-medium">First Person Controls</span>
            </div>
            <p className="text-xs text-gray-600 mb-3">
              Use W, A, S, D keys to move. Click and drag to look around.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-xs font-medium"
                onClick={() => setCameraPosition([0, 1.7, 2])}
              >
                Room Entrance
              </button>
              <button
                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-xs font-medium"
                onClick={() => setCameraPosition([2, 1.7, 2])}
              >
                Bed View
              </button>
              <button
                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-xs font-medium"
                onClick={() => setCameraPosition([-2, 1.7, -2])}
              >
                Window View
              </button>
              <button
                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-xs font-medium"
                onClick={() => setCameraPosition([0, 1.7, -2])}
              >
                Dresser View
              </button>
            </div>
          </div>
        )}
        
        {navigation.mode === 'topDown' && (
          <div className="bg-gray-50 p-3 rounded-md">
            <div className="flex items-center mb-2">
              <FaRuler className="text-primary-600 mr-2" />
              <span className="text-sm font-medium">Blueprint Controls</span>
            </div>
            <p className="text-xs text-gray-600 mb-3">
              Pan to move around. Use scroll wheel to zoom in/out.
            </p>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-gray-700">Show Measurements</label>
              <Switch
                checked={navigation.showMeasurements || false}
                onChange={(checked) => updateNavigation('showMeasurements', checked)}
                className={`${
                  navigation.showMeasurements ? 'bg-primary-600' : 'bg-gray-300'
                } relative inline-flex h-5 w-10 items-center rounded-full`}
              >
                <span className="sr-only">Show Measurements</span>
                <span
                  className={`${
                    navigation.showMeasurements ? 'translate-x-5' : 'translate-x-1'
                  } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                />
              </Switch>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-gray-700">Show Grid</label>
              <Switch
                checked={navigation.showGrid || false}
                onChange={(checked) => updateNavigation('showGrid', checked)}
                className={`${
                  navigation.showGrid ? 'bg-primary-600' : 'bg-gray-300'
                } relative inline-flex h-5 w-10 items-center rounded-full`}
              >
                <span className="sr-only">Show Grid</span>
                <span
                  className={`${
                    navigation.showGrid ? 'translate-x-5' : 'translate-x-1'
                  } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                />
              </Switch>
            </div>
          </div>
        )}
      </div>
      
      {/* Navigation Settings */}
      <Disclosure>
        {({ open }) => (
          <>
            <Disclosure.Button className="flex w-full justify-between rounded-lg bg-gray-100 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none mb-2">
              <span>Advanced Navigation Settings</span>
              {open ? <FaChevronUp /> : <FaChevronDown />}
            </Disclosure.Button>
            <Disclosure.Panel className="px-4 pt-2 pb-4 text-sm text-gray-500">
              <div className="space-y-4">
                {/* Zoom Control */}
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Enable Zoom</label>
                  <Switch
                    checked={navigation.enableZoom}
                    onChange={(checked) => updateNavigation('enableZoom', checked)}
                    className={`${
                      navigation.enableZoom ? 'bg-primary-600' : 'bg-gray-300'
                    } relative inline-flex h-5 w-10 items-center rounded-full`}
                  >
                    <span className="sr-only">Enable Zoom</span>
                    <span
                      className={`${
                        navigation.enableZoom ? 'translate-x-5' : 'translate-x-1'
                      } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                    />
                  </Switch>
                </div>
                
                {/* Pan Control */}
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Enable Pan</label>
                  <Switch
                    checked={navigation.enablePan}
                    onChange={(checked) => updateNavigation('enablePan', checked)}
                    className={`${
                      navigation.enablePan ? 'bg-primary-600' : 'bg-gray-300'
                    } relative inline-flex h-5 w-10 items-center rounded-full`}
                  >
                    <span className="sr-only">Enable Pan</span>
                    <span
                      className={`${
                        navigation.enablePan ? 'translate-x-5' : 'translate-x-1'
                      } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                    />
                  </Switch>
                </div>
                
                {/* Rotate Control */}
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Enable Rotation</label>
                  <Switch
                    checked={navigation.enableRotate}
                    onChange={(checked) => updateNavigation('enableRotate', checked)}
                    className={`${
                      navigation.enableRotate ? 'bg-primary-600' : 'bg-gray-300'
                    } relative inline-flex h-5 w-10 items-center rounded-full`}
                  >
                    <span className="sr-only">Enable Rotation</span>
                    <span
                      className={`${
                        navigation.enableRotate ? 'translate-x-5' : 'translate-x-1'
                      } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                    />
                  </Switch>
                </div>
                
                {/* Min Distance */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Min Distance ({navigation.minDistance.toFixed(1)})
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="0.1"
                    value={navigation.minDistance}
                    onChange={(e) => updateNavigation('minDistance', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                
                {/* Max Distance */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Max Distance ({navigation.maxDistance.toFixed(1)})
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="20"
                    step="0.5"
                    value={navigation.maxDistance}
                    onChange={(e) => updateNavigation('maxDistance', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                
                {/* Movement Speed (for first-person mode) */}
                {navigation.mode === 'firstPerson' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Movement Speed ({navigation.movementSpeed?.toFixed(1) || '1.0'})
                    </label>
                    <input
                      type="range"
                      min="0.5"
                      max="3"
                      step="0.1"
                      value={navigation.movementSpeed || 1.0}
                      onChange={(e) => updateNavigation('movementSpeed', parseFloat(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                )}
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
    </div>
  );
} 