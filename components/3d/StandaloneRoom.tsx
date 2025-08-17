'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  OrbitControls, 
  Environment, 
  PerspectiveCamera, 
  FirstPersonControls,
  SpotLight,
  PointerLockControls,
  useHelper,
  Grid,
  Text,
  Line,
  FlyControls,
  MapControls
} from '@react-three/drei';
import { useRoomStore } from '@/store/roomStore';
import dynamic from 'next/dynamic';
import * as THREE from 'three';
import React from 'react';
import { useState, useEffect, useRef } from '@/hooks/react-hooks';

// Dynamically import the room components
const Bedroom = dynamic(() => import('./Bedroom'), { ssr: false });
const LivingRoom = dynamic(() => import('./LivingRoom'), { ssr: false });

// Blueprint measurement component
function Measurements({ roomDimensions }: { roomDimensions: any }) {
  const { length, breadth, height } = roomDimensions;
  const halfLength = length / 2;
  const halfBreadth = breadth / 2;
  
  // Convert meters back to feet for display
  const metersToFeet = (meters: number) => (meters * 3.28084).toFixed(1);
  
  return (
    <group position={[0, 0.01, 0]}>
      {/* Length measurement */}
      <Line
        points={[[-halfLength, 0, -halfBreadth - 0.2], [halfLength, 0, -halfBreadth - 0.2]]}
        color="blue"
        lineWidth={1}
      />
      <Text
        position={[0, 0, -halfBreadth - 0.4]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.2}
        color="blue"
      >
        {`${metersToFeet(length)}ft`}
      </Text>
      
      {/* Breadth measurement */}
      <Line
        points={[[halfLength + 0.2, 0, -halfBreadth], [halfLength + 0.2, 0, halfBreadth]]}
        color="blue"
        lineWidth={1}
      />
      <Text
        position={[halfLength + 0.4, 0, 0]}
        rotation={[-Math.PI / 2, 0, Math.PI / 2]}
        fontSize={0.2}
        color="blue"
      >
        {`${metersToFeet(breadth)}ft`}
      </Text>
      
      {/* Height measurement */}
      <Line
        points={[[-halfLength - 0.2, 0, -halfBreadth], [-halfLength - 0.2, height, -halfBreadth]]}
        color="blue"
        lineWidth={1}
      />
      <Text
        position={[-halfLength - 0.4, height / 2, -halfBreadth]}
        rotation={[0, Math.PI / 2, 0]}
        fontSize={0.2}
        color="blue"
      >
        {`${metersToFeet(height)}ft`}
      </Text>
    </group>
  );
}

// Custom lighting component
function RoomLighting() {
  const { lighting, roomDimensions } = useRoomStore();
  
  // Get environment preset based on time of day
  const getEnvironmentPreset = () => {
    switch (lighting.timeOfDay) {
      case 'morning':
        return 'dawn';
      case 'noon':
        return 'park';
      case 'afternoon':
        return 'sunset';
      case 'evening':
        return 'night';
      default:
        return 'apartment';
    }
  };
  
  // Calculate positions based on room dimensions
  const { length, breadth, height } = roomDimensions;
  const ceilingHeight = height - 0.1; // Slightly below ceiling
  const bedPosition = [length / 3, 0.3, -breadth / 3];
  const wardrobePosition = [0, roomDimensions.dressingHeight / 2, -breadth / 2 + 0.2];
  
  return (
    <>
      {/* Natural lighting */}
      {lighting.enabled.natural && (
        <>
          <directionalLight
            position={[10, 10, 10]}
            intensity={lighting.intensity.natural}
            color={lighting.color.natural}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <Environment preset={getEnvironmentPreset()} />
        </>
      )}
      
      {/* Ceiling spotlights */}
      {lighting.enabled.ceiling && (
        <>
          {/* Main ceiling light */}
          <SpotLight
            position={[0, ceilingHeight, 0]}
            angle={0.6}
            penumbra={0.5}
            intensity={lighting.intensity.ceiling}
            color={lighting.color.ceiling}
            castShadow
            distance={20}
          />
          
          {/* Spotlight over bed area */}
          <SpotLight
            position={[bedPosition[0], ceilingHeight, bedPosition[2]]}
            angle={0.5}
            penumbra={0.5}
            intensity={lighting.intensity.ceiling * 0.8}
            color={lighting.color.ceiling}
            castShadow
            distance={15}
          />
          
          {/* Spotlight over wardrobe/desk area */}
          <SpotLight
            position={[wardrobePosition[0], ceilingHeight, wardrobePosition[2] + 1]}
            angle={0.5}
            penumbra={0.5}
            intensity={lighting.intensity.ceiling * 0.8}
            color={lighting.color.ceiling}
            castShadow
            distance={15}
          />
        </>
      )}
      
      {/* Bedside lamp - positioned near the bed in top right corner */}
      {lighting.enabled.lamp && (
        <pointLight
          position={[bedPosition[0] + 1, 1.35, bedPosition[2] - 0.5]}
          intensity={lighting.intensity.lamp}
          color={lighting.color.lamp}
          distance={3}
          decay={2}
        />
      )}
      
      {/* Ambient LED strips - positioned along the wardrobe */}
      {lighting.enabled.ambient && (
        <>
          <pointLight
            position={[wardrobePosition[0] - wardrobePosition[0] * 0.3, 0.2, wardrobePosition[2]]}
            intensity={lighting.intensity.ambient}
            color={lighting.color.ambient}
            distance={5}
            decay={2}
          />
          <pointLight
            position={[wardrobePosition[0], 0.2, wardrobePosition[2]]}
            intensity={lighting.intensity.ambient}
            color={lighting.color.ambient}
            distance={5}
            decay={2}
          />
          <pointLight
            position={[wardrobePosition[0] + wardrobePosition[0] * 0.3, 0.2, wardrobePosition[2]]}
            intensity={lighting.intensity.ambient}
            color={lighting.color.ambient}
            distance={5}
            decay={2}
          />
        </>
      )}
    </>
  );
}

// Define the keys state interface
interface KeysState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
}

// First-person controls with keyboard movement
function FirstPersonNavigation({ movementSpeed = 1.0 }) {
  const { camera } = useThree();
  const [keys, setKeys] = useState<KeysState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
    up: false,
    down: false,
  });
  
  // Set up key listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'KeyW') setKeys((keys: KeysState) => ({ ...keys, forward: true }));
      if (e.code === 'KeyS') setKeys((keys: KeysState) => ({ ...keys, backward: true }));
      if (e.code === 'KeyA') setKeys((keys: KeysState) => ({ ...keys, left: true }));
      if (e.code === 'KeyD') setKeys((keys: KeysState) => ({ ...keys, right: true }));
      if (e.code === 'Space') setKeys((keys: KeysState) => ({ ...keys, up: true }));
      if (e.code === 'ShiftLeft') setKeys((keys: KeysState) => ({ ...keys, down: true }));
    };
    
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'KeyW') setKeys((keys: KeysState) => ({ ...keys, forward: false }));
      if (e.code === 'KeyS') setKeys((keys: KeysState) => ({ ...keys, backward: false }));
      if (e.code === 'KeyA') setKeys((keys: KeysState) => ({ ...keys, left: false }));
      if (e.code === 'KeyD') setKeys((keys: KeysState) => ({ ...keys, right: false }));
      if (e.code === 'Space') setKeys((keys: KeysState) => ({ ...keys, up: false }));
      if (e.code === 'ShiftLeft') setKeys((keys: KeysState) => ({ ...keys, down: false }));
    };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);
  
  // Update camera position based on keys
  useFrame((state, delta) => {
    const speed = movementSpeed * delta;
    
    // Get camera direction vectors
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    
    // Remove vertical component for horizontal movement
    forward.y = 0;
    forward.normalize();
    right.y = 0;
    right.normalize();
    
    // Apply movement
    if (keys.forward) camera.position.addScaledVector(forward, speed);
    if (keys.backward) camera.position.addScaledVector(forward, -speed);
    if (keys.left) camera.position.addScaledVector(right, -speed);
    if (keys.right) camera.position.addScaledVector(right, speed);
    if (keys.up) camera.position.y += speed;
    if (keys.down) camera.position.y -= speed;
    
    // Limit vertical movement
    camera.position.y = Math.max(0.5, Math.min(camera.position.y, 9));
  });
  
  return <PointerLockControls />;
}

// Main component
function StandaloneRoom() {
  const { activeRoom, cameraPosition, navigation, roomDimensions } = useRoomStore();
  const controlsRef = useRef<any>();
  
  return (
    <div className="w-full h-[600px] bg-gray-100 rounded-lg overflow-hidden">
      <Canvas shadows gl={{ antialias: true, physicallyCorrectLights: true }}>
        {/* Camera */}
        <PerspectiveCamera
          makeDefault
          position={cameraPosition}
          fov={75}
          near={0.1}
          far={1000}
        />
        
        {/* Lighting */}
        <RoomLighting />
        
        {/* Controls based on navigation mode */}
        {navigation.mode === 'orbit' && (
          <OrbitControls 
            ref={controlsRef}
            enableZoom={navigation.enableZoom}
            enablePan={navigation.enablePan}
            enableRotate={navigation.enableRotate}
            minDistance={navigation.minDistance}
            maxDistance={navigation.maxDistance}
            minPolarAngle={0}
            maxPolarAngle={Math.PI / 2}
          />
        )}
        
        {navigation.mode === 'firstPerson' && (
          <FirstPersonNavigation movementSpeed={navigation.movementSpeed || 1.0} />
        )}
        
        {navigation.mode === 'topDown' && (
          <MapControls
            enableRotate={navigation.enableRotate}
            enableZoom={navigation.enableZoom}
            enablePan={navigation.enablePan}
            minDistance={navigation.minDistance}
            maxDistance={navigation.maxDistance}
          />
        )}
        
        {/* Room */}
        {activeRoom === 'livingRoom' ? <LivingRoom /> : <Bedroom />}
        
        {/* Grid for blueprint mode */}
        {navigation.mode === 'topDown' && navigation.showGrid && (
          <Grid
            position={[0, 0.01, 0]}
            args={[20, 20]}
            cellSize={1}
            cellThickness={0.5}
            cellColor="#6b7280"
            sectionSize={5}
            sectionThickness={1}
            sectionColor="#4b5563"
            fadeDistance={30}
            infiniteGrid
          />
        )}
        
        {/* Measurements for blueprint mode */}
        {navigation.mode === 'topDown' && navigation.showMeasurements && (
          <Measurements roomDimensions={roomDimensions} />
        )}
      </Canvas>
    </div>
  );
}

// Loading component
const LoadingComponent = () => {
  return (
    <div className="w-full h-[600px] bg-gray-100 rounded-lg flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      <p className="ml-3 text-gray-600">Loading 3D visualization...</p>
    </div>
  );
};

// Export with no SSR
export default dynamic(() => Promise.resolve(StandaloneRoom), { 
  ssr: false,
  loading: LoadingComponent
}); 