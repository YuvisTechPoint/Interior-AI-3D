import { create } from 'zustand';
import { Laminate } from '@/types/laminate';

// Convert feet to meters for Three.js
const feetToMeters = (feet: number) => feet * 0.3048;
const inchesToMeters = (inches: number) => inches * 0.0254;

// Room dimensions in meters (converted from feet/inches)
const roomDimensions = {
  length: feetToMeters(16.5), // 16.5 feet
  breadth: feetToMeters(9.5), // 9.5 feet
  height: feetToMeters(10), // 10 feet (ceiling height)
  dressingHeight: feetToMeters(7), // 7 feet
};

// Door and window dimensions in meters (converted from inches)
const doorDimensions = {
  width: inchesToMeters(31), // 31 inches
  height: inchesToMeters(74), // 74 inches
};

const windowDimensions = {
  w1: {
    width: inchesToMeters(68), // 68 inches
    height: inchesToMeters(55), // 55 inches
  },
  w2: {
    width: inchesToMeters(44), // 44 inches
    height: inchesToMeters(54), // 54 inches
  },
};

// Default material properties
const defaultMaterialProperties = {
  wall: {
    metalness: 0.1,
    roughness: 0.8,
    normalScale: 1.0,
    aoIntensity: 1.0,
  },
  floor: {
    metalness: 0.2,
    roughness: 0.7,
    normalScale: 1.0,
    aoIntensity: 1.0,
  },
  dressing: {
    metalness: 0.15,
    roughness: 0.6,
    normalScale: 1.0,
    aoIntensity: 1.0,
  },
  ceiling: {
    metalness: 0.05,
    roughness: 0.9,
    normalScale: 1.0,
    aoIntensity: 1.0,
  },
  bed: {
    metalness: 0.1,
    roughness: 0.7,
    normalScale: 1.0,
    aoIntensity: 1.0,
  },
};

// Default custom colors
const defaultCustomColors = {
  wall: '#f5f5f5',
  accent: '#3aa8a8',
  ceiling: '#ffffff',
  floor: '#f0f0f0',
  dressing: '#3aa8a8',
  dressingWood: '#d4b483',
  bed: '#f5f5f5',
  doorFrame: '#3c2415',
  windowFrame: '#3aa8a8',
};

// Default lighting settings
const defaultLighting = {
  enabled: {
    natural: true,
    ceiling: false,
    lamp: false,
    ambient: false,
  },
  intensity: {
    natural: 1.0,
    ceiling: 0.8,
    lamp: 0.6,
    ambient: 0.4,
  },
  color: {
    natural: '#ffffff',
    ceiling: '#fff5e0',
    lamp: '#ffffe0',
    ambient: '#4080ff',
  },
  timeOfDay: 'noon', // 'morning', 'noon', 'afternoon', 'evening'
  preset: 'bright', // 'bright', 'evening', 'night', 'cozy'
};

// Default navigation settings
const defaultNavigation = {
  mode: 'orbit' as NavigationMode,
  enableZoom: true,
  enablePan: true,
  enableRotate: true,
  minDistance: 2.0,
  maxDistance: 10.0,
  movementSpeed: 1.0,
  showMeasurements: false,
  showGrid: false
};

// Default export settings
const defaultExportSettings = {
  format: 'glb' as 'fbx' | 'obj' | 'glb',
  preset: 'balanced',
  polygonReduction: 0.2,
  textureSize: 2048,
  lightmapUVs: true,
  normalMaps: true,
  embedTextures: true,
  compressTextures: true,
  optimizeGeometry: true,
  generateLODs: true
};

// Types for custom colors
type ColorSurface = keyof typeof defaultCustomColors;
type LightType = keyof typeof defaultLighting.enabled;
type LightingProperty = keyof typeof defaultLighting;
type NavigationMode = 'orbit' | 'firstPerson' | 'topDown';
type ExportFormat = 'fbx' | 'obj' | 'glb';
type ExportPreset = 'unreal' | 'unity' | 'webgl' | 'vr' | 'max-quality' | 'balanced' | 'performance';

interface RoomState {
  // Room configuration
  roomDimensions: typeof roomDimensions;
  doorDimensions: typeof doorDimensions;
  windowDimensions: typeof windowDimensions;
  
  // Selected laminates for different surfaces
  selectedWallLaminate: Laminate | null;
  selectedFloorLaminate: Laminate | null;
  selectedDressingLaminate: Laminate | null;
  selectedCeilingLaminate: Laminate | null;
  selectedBedLaminate: Laminate | null;
  
  // Custom colors for different surfaces
  customColors: typeof defaultCustomColors;
  
  // Material properties for different surfaces
  materialProperties: typeof defaultMaterialProperties;
  
  // Lighting settings
  lighting: typeof defaultLighting;
  
  // Navigation settings
  navigation: typeof defaultNavigation;
  
  // Export settings
  exportSettings: typeof defaultExportSettings;
  
  // Camera and view settings
  cameraPosition: [number, number, number];
  activeRoom: 'livingRoom' | 'bedroom';
  
  // Actions for laminates
  setSelectedWallLaminate: (laminate: Laminate | null) => void;
  setSelectedFloorLaminate: (laminate: Laminate | null) => void;
  setSelectedDressingLaminate: (laminate: Laminate | null) => void;
  setSelectedCeilingLaminate: (laminate: Laminate | null) => void;
  setSelectedBedLaminate: (laminate: Laminate | null) => void;
  
  // Actions for custom colors
  setCustomColor: (surface: ColorSurface, color: string) => void;
  
  // Actions for material properties
  updateMaterialProperty: (
    surface: keyof typeof defaultMaterialProperties,
    property: string,
    value: number
  ) => void;
  
  // Actions for lighting
  updateLighting: <K extends LightingProperty>(
    property: K,
    value: typeof defaultLighting[K]
  ) => void;
  setLightIntensity: (lightType: keyof typeof defaultLighting.intensity, value: number) => void;
  setLightColor: (lightType: keyof typeof defaultLighting.color, color: string) => void;
  
  // Actions for navigation
  setNavigationMode: (mode: NavigationMode) => void;
  updateNavigation: <K extends keyof typeof defaultNavigation>(
    property: K,
    value: typeof defaultNavigation[K]
  ) => void;
  
  // Actions for export settings
  setExportFormat: (format: ExportFormat) => void;
  setExportPreset: (preset: ExportPreset) => void;
  updateExportSetting: <K extends keyof typeof defaultExportSettings>(
    property: K,
    value: typeof defaultExportSettings[K]
  ) => void;
  
  // Actions for camera and view
  setCameraPosition: (position: [number, number, number]) => void;
  setActiveRoom: (room: 'livingRoom' | 'bedroom') => void;
}

export const useRoomStore = create<RoomState>((set) => ({
  // Initial state
  roomDimensions,
  doorDimensions,
  windowDimensions,
  
  selectedWallLaminate: null,
  selectedFloorLaminate: null,
  selectedDressingLaminate: null,
  selectedCeilingLaminate: null,
  selectedBedLaminate: null,
  
  customColors: defaultCustomColors,
  
  materialProperties: defaultMaterialProperties,
  
  lighting: defaultLighting,
  
  navigation: defaultNavigation,
  
  exportSettings: defaultExportSettings,
  
  cameraPosition: [0, 2, 5],
  activeRoom: 'bedroom',
  
  // Actions for laminates
  setSelectedWallLaminate: (laminate) => set({ selectedWallLaminate: laminate }),
  setSelectedFloorLaminate: (laminate) => set({ selectedFloorLaminate: laminate }),
  setSelectedDressingLaminate: (laminate) => set({ selectedDressingLaminate: laminate }),
  setSelectedCeilingLaminate: (laminate) => set({ selectedCeilingLaminate: laminate }),
  setSelectedBedLaminate: (laminate) => set({ selectedBedLaminate: laminate }),
  
  // Actions for custom colors
  setCustomColor: (surface, color) => 
    set((state) => ({
      customColors: {
        ...state.customColors,
        [surface]: color
      }
    })),
  
  // Actions for material properties
  updateMaterialProperty: (surface, property, value) => 
    set((state) => ({
      materialProperties: {
        ...state.materialProperties,
        [surface]: {
          ...state.materialProperties[surface],
          [property]: value
        }
      }
    })),
  
  // Actions for lighting
  updateLighting: (property, value) => 
    set((state) => ({
      lighting: {
        ...state.lighting,
        [property]: value
      }
    })),
  
  setLightIntensity: (lightType, value) => 
    set((state) => ({
      lighting: {
        ...state.lighting,
        intensity: {
          ...state.lighting.intensity,
          [lightType]: value
        }
      }
    })),
  
  setLightColor: (lightType, color) => 
    set((state) => ({
      lighting: {
        ...state.lighting,
        color: {
          ...state.lighting.color,
          [lightType]: color
        }
      }
    })),
  
  // Actions for navigation
  setNavigationMode: (mode) => 
    set((state) => ({
      navigation: {
        ...state.navigation,
        mode
      }
    })),
  
  updateNavigation: (property, value) => 
    set((state) => ({
      navigation: {
        ...state.navigation,
        [property]: value
      }
    })),
  
  // Actions for export settings
  setExportFormat: (format) => set((state) => ({
    exportSettings: {
      ...state.exportSettings,
      format
    }
  })),
  
  setExportPreset: (preset) => set((state) => ({
    exportSettings: {
      ...state.exportSettings,
      preset
    }
  })),
  
  updateExportSetting: (property, value) => set((state) => ({
    exportSettings: {
      ...state.exportSettings,
      [property]: value
    }
  })),
  
  // Actions for camera and view
  setCameraPosition: (position) => set({ cameraPosition: position }),
  setActiveRoom: (room) => set({ activeRoom: room }),
})); 