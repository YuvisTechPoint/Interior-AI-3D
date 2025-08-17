'use client';

import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useRoomStore } from '@/store/roomStore';
import { useLaminateTexture } from './Room';
// import { useTexture } from '@react-three/drei';

// Helper function to create a material with texture and properties
const createMaterial = (
  texture: THREE.Texture | null, 
  color: string | number, 
  metalness = 0.1, 
  roughness = 0.8, 
  normalScale = 1.0, 
  aoIntensity = 1.0
) => {
  const material = new THREE.MeshStandardMaterial({ 
    color: color,
    metalness: metalness,
    roughness: roughness,
    normalScale: new THREE.Vector2(normalScale, normalScale),
    aoMapIntensity: aoIntensity
  });
  
  if (texture) {
    material.map = texture;
    // Set texture-specific properties
    material.needsUpdate = true;
  }
  
  return material;
};

// Create a procedural fabric texture
const createFabricTexture = () => {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  
  if (context) {
    // Fill background
    context.fillStyle = '#e0e0ff';
    context.fillRect(0, 0, size, size);
    
    // Create fabric pattern
    context.strokeStyle = '#d0d0f0';
    context.lineWidth = 1;
    
    // Horizontal lines
    for (let i = 0; i < size; i += 8) {
      context.beginPath();
      context.moveTo(0, i);
      context.lineTo(size, i);
      context.stroke();
    }
    
    // Vertical lines
    for (let i = 0; i < size; i += 8) {
      context.beginPath();
      context.moveTo(i, 0);
      context.lineTo(i, size);
      context.stroke();
    }
  }
  
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  
  return texture;
};

export default function Bedroom() {
  const {
    roomDimensions,
    doorDimensions,
    windowDimensions,
    selectedWallLaminate,
    selectedFloorLaminate,
    selectedDressingLaminate,
    selectedCeilingLaminate,
    selectedBedLaminate,
    customColors,
    materialProperties,
  } = useRoomStore();
  
  // State for procedural textures
  const [fabricTexture, setFabricTexture] = useState<THREE.Texture | null>(null);
  
  // Create procedural textures on client side
  useEffect(() => {
    const texture = createFabricTexture();
    setFabricTexture(texture);
    
    return () => {
      if (texture) texture.dispose();
    };
  }, []);
  
  // Load textures for the selected laminates
  const wallTexture = useLaminateTexture(selectedWallLaminate?.image || null);
  const floorTexture = useLaminateTexture(selectedFloorLaminate?.image || null);
  const dressingTexture = useLaminateTexture(selectedDressingLaminate?.image || null);
  const ceilingTexture = useLaminateTexture(selectedCeilingLaminate?.image || null);
  const bedTexture = useLaminateTexture(selectedBedLaminate?.image || null);
  
  // Destructure dimensions for easier access
  const { length, breadth, height, dressingHeight } = roomDimensions;
  
  // Create materials with the selected textures or fallback to colors
  const wallMaterial = createMaterial(
    wallTexture, 
    customColors.wall, 
    materialProperties.wall.metalness, 
    materialProperties.wall.roughness,
    materialProperties.wall.normalScale,
    materialProperties.wall.aoIntensity
  );
  
  const floorMaterial = createMaterial(
    floorTexture, 
    customColors.floor, 
    materialProperties.floor.metalness, 
    materialProperties.floor.roughness,
    materialProperties.floor.normalScale,
    materialProperties.floor.aoIntensity
  );
  
  const dressingMaterial = createMaterial(
    dressingTexture, 
    customColors.dressingWood || customColors.dressing, 
    materialProperties.dressing.metalness, 
    materialProperties.dressing.roughness,
    materialProperties.dressing.normalScale,
    materialProperties.dressing.aoIntensity
  );
  
  // Animation for subtle movement
  const dressingRef = useRef<THREE.Group>(null);
  const bedRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    // Very subtle movement for the dressing unit
    if (dressingRef.current) {
      dressingRef.current.position.y = dressingHeight / 2 + Math.sin(state.clock.elapsedTime * 0.5) * 0.005;
    }
    
    // Very subtle movement for the bed
    if (bedRef.current) {
      bedRef.current.position.y = 0.3 + Math.sin(state.clock.elapsedTime * 0.3) * 0.003;
    }
  });
  
  // Calculate positions based on room dimensions
  const bedPosition: [number, number, number] = [length / 2 - 0.5, 0.3, breadth / 2 - 1.0];
  const wardrobePosition: [number, number, number] = [0, dressingHeight / 2, -breadth / 2 + 0.2];
  const wardrobeWidth = length * 0.7;
  const wardrobeDepth = 0.4;
  const deskPosition: [number, number, number] = [length / 3, 0.5, -breadth / 3];
  const chairPosition: [number, number, number] = [length / 3, 0.5, -breadth / 3 + 1];
  
  return (
    <group>
      {/* Floor */}
      <mesh 
        position={[0, 0, 0]} 
        rotation={[-Math.PI / 2, 0, 0]} 
        receiveShadow
      >
        <planeGeometry args={[length, breadth]} />
        <meshStandardMaterial color="#f0f0f0" metalness={0.1} roughness={0.8} />
      </mesh>
      
      {/* Ceiling */}
      <mesh 
        position={[0, height, 0]} 
        rotation={[Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[length, breadth]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      {/* Walls */}
      {/* Back wall with new window behind bed */}
      <group position={[0, height / 2, -breadth / 2]}>
        {/* Main back wall */}
        <mesh 
          position={[0, 0, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[length, height]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
        
        {/* New window behind bed */}
        <mesh 
          position={[length / 2 - 1.1, 0, 0.05]} 
          castShadow
        >
          <boxGeometry args={[windowDimensions.w2.width, windowDimensions.w2.height, 0.1]} />
          <meshStandardMaterial color="#a6d8ff" transparent opacity={0.4} />
        </mesh>
        
        {/* New window frame */}
        <mesh position={[length / 2 - 1.1, 0, 0.1]}>
          <boxGeometry args={[windowDimensions.w2.width + 0.1, windowDimensions.w2.height + 0.1, 0.05]} />
          <meshStandardMaterial color={customColors.windowFrame} />
        </mesh>
        
        {/* Light from new window */}
        <pointLight
          position={[length / 2 - 1.1, 0, 1]}
          intensity={0.8}
          color="#ffffff"
          distance={4}
          decay={2}
          castShadow
        />
      </group>
      
      {/* Front wall with door */}
      <group position={[0, height / 2, breadth / 2]}>
        {/* Left section of front wall */}
        <mesh 
          position={[-length / 4 - doorDimensions.width / 4, 0, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[length / 2 - doorDimensions.width / 2, height]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
        
        {/* Right section of front wall */}
        <mesh 
          position={[length / 4 + doorDimensions.width / 4, 0, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[length / 2 - doorDimensions.width / 2, height]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
        
        {/* Top section of front wall */}
        <mesh 
          position={[0, height / 4 + doorDimensions.height / 4, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[doorDimensions.width, height / 2 - doorDimensions.height / 2]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
        
        {/* Door */}
        <mesh 
          position={[0, -height / 4 + doorDimensions.height / 4, -0.05]} 
          castShadow
        >
          <boxGeometry args={[doorDimensions.width, doorDimensions.height, 0.1]} />
          <meshStandardMaterial color={customColors.doorFrame} />
        </mesh>
        
        {/* Door handle */}
        <mesh position={[doorDimensions.width / 3, 0, -0.1]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
      
      {/* Left wall */}
      <mesh 
        position={[-length / 2, height / 2, 0]} 
        rotation={[0, Math.PI / 2, 0]}
        castShadow 
        receiveShadow
      >
        <planeGeometry args={[breadth, height]} />
        <meshStandardMaterial color="#f5f5f5" />
      </mesh>
      
      {/* Right wall with windows */}
      <group position={[length / 2, height / 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        {/* Main right wall */}
        <mesh 
          position={[0, 0, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[breadth, height]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
        
        {/* Window 1 (W1) */}
        <mesh 
          position={[breadth / 4, 0, -0.05]} 
          castShadow
        >
          <boxGeometry args={[windowDimensions.w1.width, windowDimensions.w1.height, 0.1]} />
          <meshStandardMaterial color="#a6d8ff" transparent opacity={0.4} />
        </mesh>
        
        {/* Window 1 frame */}
        <mesh position={[breadth / 4, 0, -0.1]}>
          <boxGeometry args={[windowDimensions.w1.width + 0.1, windowDimensions.w1.height + 0.1, 0.05]} />
          <meshStandardMaterial color={customColors.windowFrame} />
        </mesh>
        
        {/* Window 2 (W2) */}
        <mesh 
          position={[-breadth / 4, 0, -0.05]} 
          castShadow
        >
          <boxGeometry args={[windowDimensions.w2.width, windowDimensions.w2.height, 0.1]} />
          <meshStandardMaterial color="#a6d8ff" transparent opacity={0.4} />
        </mesh>
        
        {/* Window 2 frame */}
        <mesh position={[-breadth / 4, 0, -0.1]}>
          <boxGeometry args={[windowDimensions.w2.width + 0.1, windowDimensions.w2.height + 0.1, 0.05]} />
          <meshStandardMaterial color={customColors.windowFrame} />
        </mesh>
      </group>
      
      {/* Dressing unit with doors and handles - Modern Wardrobe */}
      <group ref={dressingRef} position={wardrobePosition}>
        {/* Main wardrobe body - spans a portion of the wall */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[wardrobeWidth, dressingHeight, wardrobeDepth]} />
          <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
        </mesh>
        
        {/* Wardrobe doors - teal and wood alternating pattern */}
        {/* First section - left side */}
        <group position={[-wardrobeWidth * 0.3, 0, wardrobeDepth / 2 + 0.01]}>
          {/* Upper teal cabinet */}
          <mesh castShadow position={[0, dressingHeight / 3, 0]}>
            <boxGeometry args={[wardrobeWidth * 0.25, dressingHeight / 3 - 0.05, 0.02]} />
            <meshStandardMaterial color={customColors.dressing} />
          </mesh>
          
          {/* Lower wood cabinet */}
          <mesh castShadow position={[0, -dressingHeight / 6, 0]}>
            <boxGeometry args={[wardrobeWidth * 0.25, dressingHeight / 2 - 0.05, 0.02]} />
            <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
          </mesh>
          
          {/* Horizontal teal strip */}
          <mesh castShadow position={[0, 0, 0.01]}>
            <boxGeometry args={[wardrobeWidth * 0.25, 0.1, 0.01]} />
            <meshStandardMaterial color={customColors.dressing} />
          </mesh>
          
          {/* Door handles - vertical */}
          <mesh position={[wardrobeWidth * 0.1, dressingHeight / 3, 0.02]}>
            <boxGeometry args={[0.01, 0.2, 0.01]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          
          <mesh position={[wardrobeWidth * 0.1, -dressingHeight / 6, 0.02]}>
            <boxGeometry args={[0.01, 0.2, 0.01]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          
          {/* Integrated LED lighting at top */}
          <pointLight 
            position={[0, dressingHeight / 2 - 0.1, 0.3]} 
            intensity={0.5} 
            color="#ffffff" 
            distance={0.5}
            decay={2}
          />
        </group>
        
        {/* Second section - middle */}
        <group position={[0, 0, wardrobeDepth / 2 + 0.01]}>
          {/* Upper wood cabinet */}
          <mesh castShadow position={[0, dressingHeight / 3, 0]}>
            <boxGeometry args={[wardrobeWidth * 0.25, dressingHeight / 3 - 0.05, 0.02]} />
            <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
          </mesh>
          
          {/* Lower teal cabinet */}
          <mesh castShadow position={[0, -dressingHeight / 6, 0]}>
            <boxGeometry args={[wardrobeWidth * 0.25, dressingHeight / 2 - 0.05, 0.02]} />
            <meshStandardMaterial color={customColors.dressing} />
          </mesh>
          
          {/* Horizontal teal strip */}
          <mesh castShadow position={[0, 0, 0.01]}>
            <boxGeometry args={[wardrobeWidth * 0.25, 0.1, 0.01]} />
            <meshStandardMaterial color={customColors.dressing} />
          </mesh>
          
          {/* Door handles - vertical */}
          <mesh position={[wardrobeWidth * 0.1, dressingHeight / 3, 0.02]}>
            <boxGeometry args={[0.01, 0.2, 0.01]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          
          <mesh position={[wardrobeWidth * 0.1, -dressingHeight / 6, 0.02]}>
            <boxGeometry args={[0.01, 0.2, 0.01]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          
          {/* Integrated LED lighting at top */}
          <pointLight 
            position={[0, dressingHeight / 2 - 0.1, 0.3]} 
            intensity={0.5} 
            color="#ffffff" 
            distance={0.5}
            decay={2}
          />
        </group>
        
        {/* Third section - right side */}
        <group position={[wardrobeWidth * 0.3, 0, wardrobeDepth / 2 + 0.01]}>
          {/* Upper teal cabinet */}
          <mesh castShadow position={[0, dressingHeight / 3, 0]}>
            <boxGeometry args={[wardrobeWidth * 0.25, dressingHeight / 3 - 0.05, 0.02]} />
            <meshStandardMaterial color={customColors.dressing} />
          </mesh>
          
          {/* Lower wood cabinet */}
          <mesh castShadow position={[0, -dressingHeight / 6, 0]}>
            <boxGeometry args={[wardrobeWidth * 0.25, dressingHeight / 2 - 0.05, 0.02]} />
            <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
          </mesh>
          
          {/* Horizontal teal strip */}
          <mesh castShadow position={[0, 0, 0.01]}>
            <boxGeometry args={[wardrobeWidth * 0.25, 0.1, 0.01]} />
            <meshStandardMaterial color={customColors.dressing} />
          </mesh>
          
          {/* Door handles - vertical */}
          <mesh position={[wardrobeWidth * 0.1, dressingHeight / 3, 0.02]}>
            <boxGeometry args={[0.01, 0.2, 0.01]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          
          <mesh position={[wardrobeWidth * 0.1, -dressingHeight / 6, 0.02]}>
            <boxGeometry args={[0.01, 0.2, 0.01]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          
          {/* Integrated LED lighting at top */}
          <pointLight 
            position={[0, dressingHeight / 2 - 0.1, 0.3]} 
            intensity={0.5} 
            color="#ffffff" 
            distance={0.5}
            decay={2}
          />
        </group>
        
        {/* Floating shelf/desk in the middle */}
        <mesh castShadow receiveShadow position={deskPosition}>
          <boxGeometry args={[wardrobeWidth * 0.7, 0.05, 0.8]} />
          <meshStandardMaterial color={customColors.dressing} />
        </mesh>
        
        {/* Ambient lighting for the entire wardrobe */}
        <pointLight
          position={[0, dressingHeight / 2, 1]}
          intensity={0.3}
          color="#ffffff"
          distance={3}
          decay={2}
        />
      </group>
      
      {/* Bed with frame, mattress, pillows, and bedding - positioned in right corner with headboard against side wall */}
      <group ref={bedRef} position={bedPosition} rotation={[0, Math.PI / 2, 0]}>
        {/* Bed frame */}
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <boxGeometry args={[2.2, 0.3, 1.8]} />
          <meshStandardMaterial color="#f0f0f0" />
        </mesh>
        
        {/* Bed headboard - properly positioned against side wall */}
        <mesh castShadow receiveShadow position={[0.9, 0.6, 0]}>
          <boxGeometry args={[0.1, 1.2, 2.2]} />
          <meshStandardMaterial color="#f0f0f0" />
        </mesh>
        
        {/* Mattress */}
        <mesh castShadow receiveShadow position={[0, 0.4, 0]}>
          <boxGeometry args={[1.6, 0.2, 2.0]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        
        {/* Bedding */}
        <mesh castShadow receiveShadow position={[0, 0.5, 0]}>
          <boxGeometry args={[1.5, 0.05, 1.9]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        
        {/* Pillows - positioned at the head of the bed against side wall */}
        <mesh castShadow receiveShadow position={[0.7, 0.6, 0.6]}>
          <boxGeometry args={[0.4, 0.1, 0.5]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        
        <mesh castShadow receiveShadow position={[0.7, 0.6, -0.6]}>
          <boxGeometry args={[0.4, 0.1, 0.5]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        
        {/* Accent pillow - teal color to match wardrobe */}
        <mesh castShadow receiveShadow position={[0.7, 0.65, 0]}>
          <boxGeometry args={[0.4, 0.12, 0.4]} />
          <meshStandardMaterial color={customColors.dressing} />
        </mesh>
      </group>
      
      {/* Bedside table - repositioned to match rotated bed */}
      <group position={[length / 2 - 0.5, 0.4, breadth / 2 - 1.0 + 0.8]}>
        {/* Table top */}
        <mesh castShadow receiveShadow position={[0, 0.3, 0]}>
          <boxGeometry args={[0.5, 0.05, 0.5]} />
          <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
        </mesh>
        
        {/* Table legs */}
        <mesh castShadow receiveShadow position={[0.2, 0, 0.2]}>
          <boxGeometry args={[0.05, 0.6, 0.05]} />
          <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
        </mesh>
        
        <mesh castShadow receiveShadow position={[-0.2, 0, 0.2]}>
          <boxGeometry args={[0.05, 0.6, 0.05]} />
          <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
        </mesh>
        
        <mesh castShadow receiveShadow position={[0.2, 0, -0.2]}>
          <boxGeometry args={[0.05, 0.6, 0.05]} />
          <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
        </mesh>
        
        <mesh castShadow receiveShadow position={[-0.2, 0, -0.2]}>
          <boxGeometry args={[0.05, 0.6, 0.05]} />
          <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
        </mesh>
        
        {/* Table lamp */}
        <group position={[0, 0.35, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.1, 0.12, 0.05, 16]} />
            <meshStandardMaterial color="#2a2a2a" />
          </mesh>
          <mesh castShadow position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
            <meshStandardMaterial color="#2a2a2a" />
          </mesh>
          <mesh castShadow position={[0, 0.3, 0]}>
            <coneGeometry args={[0.15, 0.2, 16]} />
            <meshStandardMaterial color="#2a2a2a" />
          </mesh>
          <pointLight position={[0, 0.25, 0]} intensity={0.5} color="#ffffe0" distance={2} decay={2} />
        </group>
      </group>
      
      {/* Study table - moved to previous bed position */}
      <group position={deskPosition}>
        {/* Table top */}
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <boxGeometry args={[1.2, 0.05, 0.8]} />
          <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
        </mesh>
        
        {/* Table legs */}
        <mesh castShadow receiveShadow position={[0.5, -0.4, 0.3]}>
          <boxGeometry args={[0.05, 0.8, 0.05]} />
          <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
        </mesh>
        
        <mesh castShadow receiveShadow position={[-0.5, -0.4, 0.3]}>
          <boxGeometry args={[0.05, 0.8, 0.05]} />
          <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
        </mesh>
        
        <mesh castShadow receiveShadow position={[0.5, -0.4, -0.3]}>
          <boxGeometry args={[0.05, 0.8, 0.05]} />
          <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
        </mesh>
        
        <mesh castShadow receiveShadow position={[-0.5, -0.4, -0.3]}>
          <boxGeometry args={[0.05, 0.8, 0.05]} />
          <meshStandardMaterial color={customColors.dressingWood || '#d4b483'} />
        </mesh>
        
        {/* Desk lamp */}
        <group position={[-0.4, 0.1, -0.2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.1, 0.15, 0.05, 16]} />
            <meshStandardMaterial color="#2a2a2a" />
          </mesh>
          <mesh castShadow position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
            <meshStandardMaterial color="#2a2a2a" />
          </mesh>
          <mesh castShadow position={[0, 0.4, 0]}>
            <coneGeometry args={[0.15, 0.2, 16]} />
            <meshStandardMaterial color="#2a2a2a" />
          </mesh>
          <pointLight position={[0, 0.3, 0]} intensity={0.5} color="#ffffe0" distance={2} decay={2} />
        </group>
      </group>
      
      {/* Office chair - positioned near the desk */}
      <group position={chairPosition}>
        {/* Chair base */}
        <mesh castShadow receiveShadow position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.05, 16]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
        
        {/* Chair stem */}
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
        
        {/* Chair seat */}
        <mesh castShadow receiveShadow position={[0, 0.3, 0]}>
          <boxGeometry args={[0.5, 0.05, 0.5]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
        
        {/* Chair back */}
        <mesh castShadow receiveShadow position={[0, 0.7, -0.25]}>
          <boxGeometry args={[0.5, 0.8, 0.05]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
      </group>
      
      {/* Area rug - positioned under the desk */}
      <mesh position={[deskPosition[0], 0.01, deskPosition[2]]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2, 1.5]} />
        <meshStandardMaterial color={customColors.dressing} opacity={0.3} transparent={true} />
      </mesh>
      
      {/* Wall art */}
      <mesh position={[length / 4, height / 2 + 0.5, -breadth / 2 + 0.05]} castShadow>
        <boxGeometry args={[1.2, 0.8, 0.05]} />
        <meshStandardMaterial color="#f0f0f0" />
      </mesh>
      
      {/* Additional gate attached to the wardrobe */}
      <group position={[wardrobeWidth * 0.35, dressingHeight / 2, -breadth / 2 + 0.3]}>
        <mesh castShadow>
          <boxGeometry args={[0.8, 2, 0.05]} />
          <meshStandardMaterial color={customColors.doorFrame} />
        </mesh>
        
        {/* Gate handle */}
        <mesh position={[-0.3, 0, 0.05]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
      
      {/* Second gate opposite to the first one */}
      <group position={[-wardrobeWidth * 0.35, dressingHeight / 2, -breadth / 2 + 0.3]}>
        <mesh castShadow>
          <boxGeometry args={[0.8, 2, 0.05]} />
          <meshStandardMaterial color={customColors.doorFrame} />
        </mesh>
        
        {/* Gate handle */}
        <mesh position={[0.3, 0, 0.05]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
} 