'use client';

import { useState } from 'react';
import { Disclosure, Switch } from '@headlessui/react';
import { FaChevronDown, FaChevronUp, FaDownload, FaCog, FaVrCardboard, FaGamepad, FaGlobe, FaUnity, FaFileExport, FaInfoCircle } from 'react-icons/fa';
import { SiUnrealengine } from 'react-icons/si';
import { useRoomStore } from '@/store/roomStore';

// Export optimization settings
const optimizationPresets = {
  'unreal': {
    name: 'Unreal Engine',
    polygonReduction: 0.2, // 20% reduction
    textureSize: 2048,
    lightmapUVs: true,
    normalMaps: true,
    icon: <SiUnrealengine className="mr-2" />
  },
  'unity': {
    name: 'Unity',
    polygonReduction: 0.1, // 10% reduction
    textureSize: 2048,
    lightmapUVs: true,
    normalMaps: true,
    icon: <FaUnity className="mr-2" />
  },
  'webgl': {
    name: 'WebGL',
    polygonReduction: 0.3, // 30% reduction
    textureSize: 1024,
    lightmapUVs: false,
    normalMaps: true,
    icon: <FaGlobe className="mr-2" />
  },
  'vr': {
    name: 'VR/AR',
    polygonReduction: 0.4, // 40% reduction
    textureSize: 1024,
    lightmapUVs: false,
    normalMaps: true,
    icon: <FaVrCardboard className="mr-2" />
  },
  'max-quality': {
    name: 'Maximum Quality',
    polygonReduction: 0,
    textureSize: 4096,
    lightmapUVs: true,
    normalMaps: true,
    icon: <FaCog className="mr-2" />
  },
  'balanced': {
    name: 'Balanced',
    polygonReduction: 0.2,
    textureSize: 2048,
    lightmapUVs: true,
    normalMaps: true,
    icon: <FaCog className="mr-2" />
  },
  'performance': {
    name: 'Performance',
    polygonReduction: 0.5,
    textureSize: 1024,
    lightmapUVs: false,
    normalMaps: false,
    icon: <FaCog className="mr-2" />
  }
};

// Format compatibility information
const formatCompatibility = {
  'fbx': {
    name: 'FBX',
    description: 'Industry standard for 3D content exchange',
    engines: ['Unreal Engine', 'Unity', 'Blender', 'Maya', '3ds Max'],
    preservesRigging: true,
    preservesAnimations: true,
    preservesMaterials: true
  },
  'obj': {
    name: 'OBJ',
    description: 'Widely supported 3D model format',
    engines: ['Unity', 'Blender', 'SketchUp', 'WebGL'],
    preservesRigging: false,
    preservesAnimations: false,
    preservesMaterials: true
  },
  'glb': {
    name: 'GLB',
    description: 'Optimized for web and AR/VR applications',
    engines: ['Three.js', 'WebGL', 'AR/VR platforms', 'Unity'],
    preservesRigging: true,
    preservesAnimations: true,
    preservesMaterials: true
  }
};

export default function ExportControls() {
  const [selectedFormat, setSelectedFormat] = useState<'fbx' | 'obj' | 'glb'>('glb');
  const [selectedPreset, setSelectedPreset] = useState<string>('balanced');
  const [customSettings, setCustomSettings] = useState({
    polygonReduction: 0.2,
    textureSize: 2048,
    lightmapUVs: true,
    normalMaps: true,
    embedTextures: true,
    compressTextures: true,
    optimizeGeometry: true,
    generateLODs: true
  });
  const [isExporting, setIsExporting] = useState(false);
  const [showFormatInfo, setShowFormatInfo] = useState(false);
  
  // Handle export format change
  const handleFormatChange = (format: 'fbx' | 'obj' | 'glb') => {
    setSelectedFormat(format);
  };
  
  // Handle preset change
  const handlePresetChange = (preset: string) => {
    setSelectedPreset(preset);
    
    // Update custom settings based on preset
    if (optimizationPresets[preset]) {
      setCustomSettings({
        ...customSettings,
        polygonReduction: optimizationPresets[preset].polygonReduction,
        textureSize: optimizationPresets[preset].textureSize,
        lightmapUVs: optimizationPresets[preset].lightmapUVs,
        normalMaps: optimizationPresets[preset].normalMaps
      });
    }
  };
  
  // Handle custom setting change
  const handleSettingChange = (setting: string, value: any) => {
    setCustomSettings({
      ...customSettings,
      [setting]: value
    });
    
    // Clear preset selection if custom settings are changed
    setSelectedPreset('');
  };
  
  // Handle export
  const handleExport = async () => {
    try {
      setIsExporting(true);
      
      // In a real implementation, this would:
      // 1. Capture the current state of the 3D model
      // 2. Apply optimization settings
      // 3. Convert to the selected format
      // 4. Trigger a download
      
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Show success message
      alert(`Model exported successfully in ${selectedFormat.toUpperCase()} format with ${selectedPreset} optimization!`);
      
      setIsExporting(false);
    } catch (error) {
      console.error('Error exporting model:', error);
      alert('Error exporting model. Please try again.');
      setIsExporting(false);
    }
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mt-4">
      <div className="mb-4">
        <h2 className="text-xl font-bold mb-2">Export 3D Model</h2>
        <p className="text-gray-600 text-sm">
          Export your customized bedroom in various formats for different platforms
        </p>
      </div>
      
      {/* Export Format Selection */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-md font-medium">Export Format</h3>
          <button 
            className="text-primary-600 hover:text-primary-800 text-sm flex items-center"
            onClick={() => setShowFormatInfo(!showFormatInfo)}
          >
            <FaInfoCircle className="mr-1" />
            Format Info
          </button>
        </div>
        
        {showFormatInfo && (
          <div className="bg-gray-50 p-3 rounded-md mb-3 text-sm">
            <h4 className="font-medium mb-2">Format Compatibility</h4>
            <div className="space-y-2">
              {Object.entries(formatCompatibility).map(([key, format]) => (
                <div key={key} className="pb-2 border-b border-gray-200 last:border-0">
                  <div className="font-medium">{format.name}</div>
                  <div className="text-xs text-gray-600">{format.description}</div>
                  <div className="text-xs mt-1">
                    <span className="font-medium">Compatible with:</span> {format.engines.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-3 gap-2">
          <button
            className={`px-4 py-2 rounded-md ${
              selectedFormat === 'fbx' 
                ? 'bg-primary-600 text-white' 
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
            onClick={() => handleFormatChange('fbx')}
          >
            FBX
          </button>
          <button
            className={`px-4 py-2 rounded-md ${
              selectedFormat === 'obj' 
                ? 'bg-primary-600 text-white' 
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
            onClick={() => handleFormatChange('obj')}
          >
            OBJ
          </button>
          <button
            className={`px-4 py-2 rounded-md ${
              selectedFormat === 'glb' 
                ? 'bg-primary-600 text-white' 
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
            onClick={() => handleFormatChange('glb')}
          >
            GLB
          </button>
        </div>
      </div>
      
      {/* Engine Compatibility */}
      <div className="mb-6">
        <h3 className="text-md font-medium mb-2">Engine Optimization</h3>
        <p className="text-xs text-gray-600 mb-3">
          Select the target engine to optimize your export for best compatibility
        </p>
        <div className="grid grid-cols-2 gap-2 mb-3">
          <button
            className={`flex items-center px-3 py-2 rounded-md text-left text-sm ${
              selectedPreset === 'unreal' 
                ? 'bg-primary-100 border border-primary-500 text-primary-700' 
                : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
            }`}
            onClick={() => handlePresetChange('unreal')}
          >
            <SiUnrealengine className="mr-2 text-lg" />
            <div>
              <div className="font-medium">Unreal Engine</div>
              <div className="text-xs text-gray-500">
                Optimized for UE5 workflow
              </div>
            </div>
          </button>
          <button
            className={`flex items-center px-3 py-2 rounded-md text-left text-sm ${
              selectedPreset === 'unity' 
                ? 'bg-primary-100 border border-primary-500 text-primary-700' 
                : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
            }`}
            onClick={() => handlePresetChange('unity')}
          >
            <FaUnity className="mr-2 text-lg" />
            <div>
              <div className="font-medium">Unity</div>
              <div className="text-xs text-gray-500">
                Optimized for Unity workflow
              </div>
            </div>
          </button>
          <button
            className={`flex items-center px-3 py-2 rounded-md text-left text-sm ${
              selectedPreset === 'webgl' 
                ? 'bg-primary-100 border border-primary-500 text-primary-700' 
                : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
            }`}
            onClick={() => handlePresetChange('webgl')}
          >
            <FaGlobe className="mr-2 text-lg" />
            <div>
              <div className="font-medium">WebGL</div>
              <div className="text-xs text-gray-500">
                Optimized for web performance
              </div>
            </div>
          </button>
          <button
            className={`flex items-center px-3 py-2 rounded-md text-left text-sm ${
              selectedPreset === 'vr' 
                ? 'bg-primary-100 border border-primary-500 text-primary-700' 
                : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
            }`}
            onClick={() => handlePresetChange('vr')}
          >
            <FaVrCardboard className="mr-2 text-lg" />
            <div>
              <div className="font-medium">VR/AR</div>
              <div className="text-xs text-gray-500">
                Optimized for mobile VR/AR
              </div>
            </div>
          </button>
        </div>
      </div>
      
      {/* Performance Presets */}
      <div className="mb-6">
        <h3 className="text-md font-medium mb-2">Performance Optimization</h3>
        <div className="grid grid-cols-3 gap-2">
          <button
            className={`flex flex-col items-center justify-center p-2 rounded-md ${
              selectedPreset === 'max-quality' 
                ? 'bg-primary-100 border border-primary-500 text-primary-700' 
                : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
            }`}
            onClick={() => handlePresetChange('max-quality')}
          >
            <span className="text-xs font-medium">Maximum Quality</span>
            <span className="text-xs text-gray-500">No reduction</span>
          </button>
          <button
            className={`flex flex-col items-center justify-center p-2 rounded-md ${
              selectedPreset === 'balanced' 
                ? 'bg-primary-100 border border-primary-500 text-primary-700' 
                : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
            }`}
            onClick={() => handlePresetChange('balanced')}
          >
            <span className="text-xs font-medium">Balanced</span>
            <span className="text-xs text-gray-500">20% reduction</span>
          </button>
          <button
            className={`flex flex-col items-center justify-center p-2 rounded-md ${
              selectedPreset === 'performance' 
                ? 'bg-primary-100 border border-primary-500 text-primary-700' 
                : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
            }`}
            onClick={() => handlePresetChange('performance')}
          >
            <span className="text-xs font-medium">Performance</span>
            <span className="text-xs text-gray-500">50% reduction</span>
          </button>
        </div>
      </div>
      
      {/* Advanced Settings */}
      <Disclosure>
        {({ open }) => (
          <>
            <Disclosure.Button className="flex w-full justify-between rounded-lg bg-gray-100 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none mb-4">
              <span>Advanced Settings</span>
              {open ? <FaChevronUp /> : <FaChevronDown />}
            </Disclosure.Button>
            <Disclosure.Panel className="px-4 pt-2 pb-4 text-sm text-gray-500">
              <div className="space-y-4">
                {/* Polygon Reduction */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Polygon Reduction ({(customSettings.polygonReduction * 100).toFixed(0)}%)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="0.8"
                    step="0.05"
                    value={customSettings.polygonReduction}
                    onChange={(e) => handleSettingChange('polygonReduction', parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                
                {/* Texture Size */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Texture Size
                  </label>
                  <select
                    value={customSettings.textureSize}
                    onChange={(e) => handleSettingChange('textureSize', parseInt(e.target.value))}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value={512}>512px (Low)</option>
                    <option value={1024}>1024px (Medium)</option>
                    <option value={2048}>2048px (High)</option>
                    <option value={4096}>4096px (Ultra)</option>
                  </select>
                </div>
                
                {/* Lightmap UVs */}
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Generate Lightmap UVs</label>
                  <Switch
                    checked={customSettings.lightmapUVs}
                    onChange={(checked) => handleSettingChange('lightmapUVs', checked)}
                    className={`${
                      customSettings.lightmapUVs ? 'bg-primary-600' : 'bg-gray-300'
                    } relative inline-flex h-5 w-10 items-center rounded-full`}
                  >
                    <span className="sr-only">Generate Lightmap UVs</span>
                    <span
                      className={`${
                        customSettings.lightmapUVs ? 'translate-x-5' : 'translate-x-1'
                      } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                    />
                  </Switch>
                </div>
                
                {/* Normal Maps */}
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Include Normal Maps</label>
                  <Switch
                    checked={customSettings.normalMaps}
                    onChange={(checked) => handleSettingChange('normalMaps', checked)}
                    className={`${
                      customSettings.normalMaps ? 'bg-primary-600' : 'bg-gray-300'
                    } relative inline-flex h-5 w-10 items-center rounded-full`}
                  >
                    <span className="sr-only">Include Normal Maps</span>
                    <span
                      className={`${
                        customSettings.normalMaps ? 'translate-x-5' : 'translate-x-1'
                      } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                    />
                  </Switch>
                </div>
                
                {/* Embed Textures */}
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Embed Textures</label>
                  <Switch
                    checked={customSettings.embedTextures}
                    onChange={(checked) => handleSettingChange('embedTextures', checked)}
                    className={`${
                      customSettings.embedTextures ? 'bg-primary-600' : 'bg-gray-300'
                    } relative inline-flex h-5 w-10 items-center rounded-full`}
                  >
                    <span className="sr-only">Embed Textures</span>
                    <span
                      className={`${
                        customSettings.embedTextures ? 'translate-x-5' : 'translate-x-1'
                      } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                    />
                  </Switch>
                </div>
                
                {/* Compress Textures */}
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Compress Textures</label>
                  <Switch
                    checked={customSettings.compressTextures}
                    onChange={(checked) => handleSettingChange('compressTextures', checked)}
                    className={`${
                      customSettings.compressTextures ? 'bg-primary-600' : 'bg-gray-300'
                    } relative inline-flex h-5 w-10 items-center rounded-full`}
                  >
                    <span className="sr-only">Compress Textures</span>
                    <span
                      className={`${
                        customSettings.compressTextures ? 'translate-x-5' : 'translate-x-1'
                      } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                    />
                  </Switch>
                </div>
                
                {/* Optimize Geometry */}
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Optimize Geometry</label>
                  <Switch
                    checked={customSettings.optimizeGeometry}
                    onChange={(checked) => handleSettingChange('optimizeGeometry', checked)}
                    className={`${
                      customSettings.optimizeGeometry ? 'bg-primary-600' : 'bg-gray-300'
                    } relative inline-flex h-5 w-10 items-center rounded-full`}
                  >
                    <span className="sr-only">Optimize Geometry</span>
                    <span
                      className={`${
                        customSettings.optimizeGeometry ? 'translate-x-5' : 'translate-x-1'
                      } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                    />
                  </Switch>
                </div>
                
                {/* Generate LODs */}
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Generate LODs</label>
                  <Switch
                    checked={customSettings.generateLODs}
                    onChange={(checked) => handleSettingChange('generateLODs', checked)}
                    className={`${
                      customSettings.generateLODs ? 'bg-primary-600' : 'bg-gray-300'
                    } relative inline-flex h-5 w-10 items-center rounded-full`}
                  >
                    <span className="sr-only">Generate LODs</span>
                    <span
                      className={`${
                        customSettings.generateLODs ? 'translate-x-5' : 'translate-x-1'
                      } inline-block h-3 w-3 transform rounded-full bg-white transition`}
                    />
                  </Switch>
                </div>
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
      
      {/* Export Button */}
      <button
        className={`w-full py-3 rounded-md flex items-center justify-center ${
          isExporting
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-primary-600 hover:bg-primary-700 text-white'
        }`}
        onClick={handleExport}
        disabled={isExporting}
      >
        {isExporting ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
            Exporting...
          </>
        ) : (
          <>
            <FaFileExport className="mr-2" />
            Export as {selectedFormat.toUpperCase()}
          </>
        )}
      </button>
      
      {/* Export Information */}
      <div className="mt-4 text-xs text-gray-500 bg-gray-50 p-3 rounded-md">
        <p className="mb-2">
          <strong>Note:</strong> The exported model will be optimized for efficient polygon distribution and real-time rendering.
        </p>
        <p>
          Your export will be compatible with {formatCompatibility[selectedFormat].engines.join(', ')}.
        </p>
      </div>
    </div>
  );
} 