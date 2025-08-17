'use client';

import { useState, useEffect } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useRoomStore } from '@/store/roomStore';

// Simple room component that doesn't rely on problematic features
const SimplifiedRoom = () => {
  const [mounted, setMounted] = useState(false);
  const {
    roomDimensions,
    activeRoom,
  } = useRoomStore();
  
  // Calculate positions based on room dimensions
  const { length, breadth, height, dressingHeight } = roomDimensions;
  const bedPosition = [length / 3, 0.3, -breadth / 3];
  const wardrobePosition = [0, dressingHeight / 2, -breadth / 2 + 0.2];
  const wardrobeWidth = length * 0.7;
  const wardrobeDepth = 0.4;
  const chairPosition = [0, 0.5, -breadth / 2 + 1];
  
  // Only render on client side
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) {
    return (
      <div className="w-full h-[600px] bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        <p className="ml-3 text-gray-600">Loading 3D visualization...</p>
      </div>
    );
  }
  
  return (
    <div className="w-full h-[300px] bg-gray-100 rounded-lg overflow-hidden">
      <Canvas shadows camera={{ position: [10, 10, 10], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        
        {/* Floor */}
        <mesh 
          position={[0, 0, 0]} 
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[roomDimensions.length, roomDimensions.breadth]} />
          <meshStandardMaterial color="#f0f0f0" />
        </mesh>
        
        {/* Back wall */}
        <mesh 
          position={[0, roomDimensions.height / 2, -roomDimensions.breadth / 2]} 
          receiveShadow
        >
          <planeGeometry args={[roomDimensions.length, roomDimensions.height]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
        
        {/* Front wall */}
        <mesh 
          position={[0, roomDimensions.height / 2, roomDimensions.breadth / 2]} 
          rotation={[0, Math.PI, 0]}
          receiveShadow
        >
          <planeGeometry args={[roomDimensions.length, roomDimensions.height]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
        
        {/* Left wall */}
        <mesh 
          position={[-roomDimensions.length / 2, roomDimensions.height / 2, 0]} 
          rotation={[0, Math.PI / 2, 0]}
          receiveShadow
        >
          <planeGeometry args={[roomDimensions.breadth, roomDimensions.height]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
        
        {/* Right wall */}
        <mesh 
          position={[roomDimensions.length / 2, roomDimensions.height / 2, 0]} 
          rotation={[0, -Math.PI / 2, 0]}
          receiveShadow
        >
          <planeGeometry args={[roomDimensions.breadth, roomDimensions.height]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
        
        {/* Ceiling */}
        <mesh 
          position={[0, roomDimensions.height, 0]} 
          rotation={[Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[roomDimensions.length, roomDimensions.breadth]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        
        {/* Modern Wardrobe - along back wall */}
        <mesh 
          position={wardrobePosition} 
          castShadow
        >
          <boxGeometry args={[wardrobeWidth, dressingHeight, wardrobeDepth]} />
          <meshStandardMaterial color="#d4b483" />
        </mesh>
        
        {/* Teal accents on wardrobe */}
        <mesh 
          position={[
            wardrobePosition[0], 
            wardrobePosition[1] + 0.5, 
            wardrobePosition[2] + wardrobeDepth / 2 + 0.01
          ]} 
          castShadow
        >
          <boxGeometry args={[wardrobeWidth * 0.9, dressingHeight / 3, 0.02]} />
          <meshStandardMaterial color="#3aa8a8" />
        </mesh>
        
        {/* Bedroom furniture */}
        <group>
          {/* Bed - positioned in top right corner */}
          <mesh 
            position={bedPosition} 
            castShadow
          >
            <boxGeometry args={[2.2, 0.3, 1.8]} />
            <meshStandardMaterial color="#f0f0f0" />
          </mesh>
          
          {/* Bed headboard */}
          <mesh 
            position={[bedPosition[0], bedPosition[1] + 0.6, bedPosition[2] - 0.9]} 
            castShadow
          >
            <boxGeometry args={[2.2, 1.2, 0.1]} />
            <meshStandardMaterial color="#f0f0f0" />
          </mesh>
          
          {/* Mattress */}
          <mesh 
            position={[bedPosition[0], bedPosition[1] + 0.15, bedPosition[2]]} 
            castShadow
          >
            <boxGeometry args={[2, 0.2, 1.6]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          
          {/* Office chair - positioned near the desk */}
          <group position={chairPosition}>
            {/* Chair base */}
            <mesh castShadow position={[0, -0.3, 0]}>
              <cylinderGeometry args={[0.3, 0.3, 0.05, 16]} />
              <meshStandardMaterial color="#2a2a2a" />
            </mesh>
            
            {/* Chair stem */}
            <mesh castShadow position={[0, 0, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
              <meshStandardMaterial color="#2a2a2a" />
            </mesh>
            
            {/* Chair seat */}
            <mesh castShadow position={[0, 0.3, 0]}>
              <boxGeometry args={[0.5, 0.05, 0.5]} />
              <meshStandardMaterial color="#2a2a2a" />
            </mesh>
            
            {/* Chair back */}
            <mesh castShadow position={[0, 0.7, -0.25]}>
              <boxGeometry args={[0.5, 0.8, 0.05]} />
              <meshStandardMaterial color="#2a2a2a" />
            </mesh>
          </group>
          
          {/* Teal accent rug - positioned under the bed */}
          <mesh 
            position={[bedPosition[0], 0.01, bedPosition[2]]} 
            rotation={[-Math.PI / 2, 0, 0]}
            receiveShadow
          >
            <planeGeometry args={[3, 2.5]} />
            <meshStandardMaterial color="#3aa8a8" opacity={0.3} transparent={true} />
          </mesh>
        </group>
        
        {/* Grid helper for development */}
        <gridHelper args={[20, 20, 'gray', 'gray']} />
        
        {/* Controls */}
        <OrbitControls enableZoom={true} enablePan={true} enableRotate={true} />
      </Canvas>
    </div>
  );
};

export default SimplifiedRoom; 