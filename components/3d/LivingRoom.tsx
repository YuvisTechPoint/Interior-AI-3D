'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import { useRoomStore } from '@/store/roomStore';
import { useLaminateTexture } from './Room';

export default function LivingRoom() {
  const {
    roomDimensions,
    doorDimensions,
    windowDimensions,
    selectedWallLaminate,
    selectedFloorLaminate,
    selectedDressingLaminate,
  } = useRoomStore();
  
  // Load textures for the selected laminates
  const wallTexture = useLaminateTexture(selectedWallLaminate?.image || null);
  const floorTexture = useLaminateTexture(selectedFloorLaminate?.image || null);
  const dressingTexture = useLaminateTexture(selectedDressingLaminate?.image || null);
  
  // Default materials if no laminate is selected
  const defaultWallMaterial = new THREE.MeshStandardMaterial({ color: '#f5f5dc' });
  const defaultFloorMaterial = new THREE.MeshStandardMaterial({ color: '#8b5a2b' });
  const defaultDressingMaterial = new THREE.MeshStandardMaterial({ color: '#d4b483' });
  
  // Materials based on selected laminates
  const wallMaterial = wallTexture 
    ? new THREE.MeshStandardMaterial({ map: wallTexture }) 
    : defaultWallMaterial;
  
  const floorMaterial = floorTexture 
    ? new THREE.MeshStandardMaterial({ map: floorTexture }) 
    : defaultFloorMaterial;
  
  const dressingMaterial = dressingTexture 
    ? new THREE.MeshStandardMaterial({ map: dressingTexture }) 
    : defaultDressingMaterial;
  
  // Window and door materials
  const glassMaterial = new THREE.MeshStandardMaterial({ 
    color: '#a6d8ff', 
    transparent: true, 
    opacity: 0.4,
    metalness: 0.2,
    roughness: 0.1,
  });
  
  const doorMaterial = new THREE.MeshStandardMaterial({ color: '#5c4033' });
  
  // Room dimensions
  const { length, breadth, height, dressingHeight } = roomDimensions;
  
  // Position the room at the origin
  const roomPosition = [0, height / 2, 0];
  
  // Door position (centered on the front wall)
  const doorPosition = [
    -length / 2,
    doorDimensions.height / 2,
    0
  ];
  
  // Window positions
  const window1Position = [
    0,
    height / 2,
    breadth / 2
  ];
  
  const window2Position = [
    length / 2,
    height / 2,
    0
  ];
  
  // Dressing unit position (against the back wall)
  const dressingPosition = [
    length / 2 - 0.2,
    dressingHeight / 2,
    -breadth / 4
  ];
  
  return (
    <group>
      {/* Floor */}
      <mesh 
        position={[0, 0, 0]} 
        rotation={[-Math.PI / 2, 0, 0]} 
        receiveShadow
      >
        <planeGeometry args={[length, breadth]} />
        <primitive object={floorMaterial} attach="material" />
      </mesh>
      
      {/* Ceiling */}
      <mesh 
        position={[0, height, 0]} 
        rotation={[Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[length, breadth]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      {/* Walls */}
      {/* Back wall */}
      <mesh 
        position={[0, height / 2, -breadth / 2]} 
        castShadow 
        receiveShadow
      >
        <planeGeometry args={[length, height]} />
        <primitive object={wallMaterial} attach="material" />
      </mesh>
      
      {/* Front wall with door */}
      <group position={[0, height / 2, breadth / 2]}>
        {/* Left section of front wall */}
        <mesh 
          position={[-length / 4 - doorDimensions.width / 2, 0, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[length / 2 - doorDimensions.width, height]} />
          <primitive object={wallMaterial} attach="material" />
        </mesh>
        
        {/* Right section of front wall */}
        <mesh 
          position={[length / 4 + doorDimensions.width / 2, 0, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[length / 2 - doorDimensions.width, height]} />
          <primitive object={wallMaterial} attach="material" />
        </mesh>
        
        {/* Top section of front wall above door */}
        <mesh 
          position={[0, height / 2 - doorDimensions.height / 2, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[doorDimensions.width, height - doorDimensions.height]} />
          <primitive object={wallMaterial} attach="material" />
        </mesh>
        
        {/* Door */}
        <mesh 
          position={[0, -height / 2 + doorDimensions.height / 2, -0.05]} 
          castShadow
        >
          <boxGeometry args={[doorDimensions.width, doorDimensions.height, 0.1]} />
          <primitive object={doorMaterial} attach="material" />
        </mesh>
      </group>
      
      {/* Left wall with window 1 */}
      <group position={[-length / 2, height / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        {/* Bottom section of left wall */}
        <mesh 
          position={[0, -height / 4, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[breadth, height / 2]} />
          <primitive object={wallMaterial} attach="material" />
        </mesh>
        
        {/* Top section of left wall */}
        <mesh 
          position={[0, height / 4, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[breadth, height / 2]} />
          <primitive object={wallMaterial} attach="material" />
        </mesh>
        
        {/* Left section of left wall */}
        <mesh 
          position={[-breadth / 4 - windowDimensions.w1.width / 4, 0, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[breadth / 2 - windowDimensions.w1.width / 2, height]} />
          <primitive object={wallMaterial} attach="material" />
        </mesh>
        
        {/* Right section of left wall */}
        <mesh 
          position={[breadth / 4 + windowDimensions.w1.width / 4, 0, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[breadth / 2 - windowDimensions.w1.width / 2, height]} />
          <primitive object={wallMaterial} attach="material" />
        </mesh>
        
        {/* Window 1 */}
        <mesh 
          position={[0, 0, -0.05]} 
          castShadow
        >
          <boxGeometry args={[windowDimensions.w1.width, windowDimensions.w1.height, 0.1]} />
          <primitive object={glassMaterial} attach="material" />
        </mesh>
      </group>
      
      {/* Right wall with window 2 */}
      <group position={[length / 2, height / 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        {/* Bottom section of right wall */}
        <mesh 
          position={[0, -height / 4, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[breadth, height / 2]} />
          <primitive object={wallMaterial} attach="material" />
        </mesh>
        
        {/* Top section of right wall */}
        <mesh 
          position={[0, height / 4, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[breadth, height / 2]} />
          <primitive object={wallMaterial} attach="material" />
        </mesh>
        
        {/* Left section of right wall */}
        <mesh 
          position={[-breadth / 4 - windowDimensions.w2.width / 4, 0, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[breadth / 2 - windowDimensions.w2.width / 2, height]} />
          <primitive object={wallMaterial} attach="material" />
        </mesh>
        
        {/* Right section of right wall */}
        <mesh 
          position={[breadth / 4 + windowDimensions.w2.width / 4, 0, 0]} 
          castShadow 
          receiveShadow
        >
          <planeGeometry args={[breadth / 2 - windowDimensions.w2.width / 2, height]} />
          <primitive object={wallMaterial} attach="material" />
        </mesh>
        
        {/* Window 2 */}
        <mesh 
          position={[0, 0, -0.05]} 
          castShadow
        >
          <boxGeometry args={[windowDimensions.w2.width, windowDimensions.w2.height, 0.1]} />
          <primitive object={glassMaterial} attach="material" />
        </mesh>
      </group>
      
      {/* Dressing unit */}
      <mesh 
        position={dressingPosition} 
        castShadow
      >
        <boxGeometry args={[0.4, dressingHeight, breadth / 2]} />
        <primitive object={dressingMaterial} attach="material" />
      </mesh>
      
      {/* Furniture and decorations can be added here */}
      {/* Sofa */}
      <mesh 
        position={[-length / 4, 0.4, 0]} 
        castShadow
      >
        <boxGeometry args={[2, 0.8, 1]} />
        <meshStandardMaterial color="#6b8e23" />
      </mesh>
      
      {/* Coffee table */}
      <mesh 
        position={[-length / 4, 0.3, -1.5]} 
        castShadow
      >
        <boxGeometry args={[1.2, 0.6, 0.8]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
    </group>
  );
} 