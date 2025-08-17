'use client';

import { useState, useEffect, useRef } from '@/hooks/react-hooks';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useTexture } from '@react-three/drei';
import { useRoomStore } from '@/store/roomStore';
import * as THREE from 'three';
import { useLaminateTexture } from './Room'; // Import the useLaminateTexture hook

// Convert feet to meters for Three.js
const feetToMeters = (feet: number) => feet * 0.3048;
const inchesToMeters = (inches: number) => inches * 0.0254;

// Room dimensions in meters (converted from feet/inches) - in specified order
const roomLength = feetToMeters(16.5); // 16.5 feet - Length of Room
const roomWidth = feetToMeters(9.5); // 9.5 feet - Breadth of Room
const dressingHeight = feetToMeters(7); // 7 feet - Dressing unit Height
const ceilingHeight = feetToMeters(10); // 10 feet - Floor to Ceiling Height

// Door and window dimensions in meters (converted from inches)
const doorWidth = inchesToMeters(31); // 31 inches
const doorHeight = inchesToMeters(74); // 74 inches

// Window dimensions
const window1Width = inchesToMeters(68); // 68 inches - W1 width
const window1Height = inchesToMeters(55); // 55 inches - W1 height

const window2Width = inchesToMeters(44); // 44 inches - W2 width
const window2Height = inchesToMeters(54); // 54 inches - W2 height

// Create a simple wood texture
const createWoodTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  
  if (context) {
    // Base color
    context.fillStyle = '#8b4513';
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    // Wood grain
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * canvas.width;
      const y = 0;
      const width = 2 + Math.random() * 10;
      const height = canvas.height;
      
      context.fillStyle = `rgba(139, 69, 19, ${0.1 + Math.random() * 0.4})`;
      context.fillRect(x, y, width, height);
    }
  }
  
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  
  return texture;
};

// Create a simple fabric texture
const createFabricTexture = (color: string) => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  
  if (context) {
    // Base color
    context.fillStyle = color;
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    // Fabric pattern
    context.strokeStyle = `rgba(255, 255, 255, 0.2)`;
    context.lineWidth = 1;
    
    // Horizontal lines
    for (let i = 0; i < canvas.height; i += 8) {
      context.beginPath();
      context.moveTo(0, i);
      context.lineTo(canvas.width, i);
      context.stroke();
    }
    
    // Vertical lines
    for (let i = 0; i < canvas.width; i += 8) {
      context.beginPath();
      context.moveTo(i, 0);
      context.lineTo(i, canvas.height);
      context.stroke();
    }
    
    // Add some random patterns for floral effect
    if (color === '#4169e1') { // Only for blue bedspread
      context.fillStyle = 'rgba(255, 255, 255, 0.4)';
      for (let i = 0; i < 50; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const size = 5 + Math.random() * 15;
        
        context.beginPath();
        context.arc(x, y, size, 0, Math.PI * 2);
        context.fill();
      }
    }
  }
  
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  
  return texture;
};

// Room component
const Room = () => {
  const { 
    activeRoom, 
    selectedWallLaminate, 
    selectedFloorLaminate, 
    selectedDressingLaminate,
    materialProperties
  } = useRoomStore();
  
  // Create refs for textures
  const woodTextureRef = useRef<THREE.Texture | null>(null);
  const blueTextureRef = useRef<THREE.Texture | null>(null);
  
  // Load laminate textures
  const wallTexture = useLaminateTexture(selectedWallLaminate?.image || null);
  const floorTexture = useLaminateTexture(selectedFloorLaminate?.image || null);
  const dressingTexture = useLaminateTexture(selectedDressingLaminate?.image || null);
  
  // Initialize textures on client side
  useEffect(() => {
    woodTextureRef.current = createWoodTexture();
    blueTextureRef.current = createFabricTexture('#4169e1');
    
    return () => {
      if (woodTextureRef.current) woodTextureRef.current.dispose();
      if (blueTextureRef.current) blueTextureRef.current.dispose();
    };
  }, []);
  
  // Get material properties
  const wallProps = materialProperties.wall;
  const floorProps = materialProperties.floor;
  const dressingProps = materialProperties.dressing;
  
  // Get colors based on selected laminates or use defaults
  const wallColor = selectedWallLaminate ? '#e8e6d9' : (activeRoom === 'livingRoom' ? '#f5f5dc' : '#f5f5f5');
  const floorColor = selectedFloorLaminate ? '#8b5a2b' : (activeRoom === 'livingRoom' ? '#8b5a2b' : '#f0f0f0');
  const dressingColor = selectedDressingLaminate ? '#d4b483' : '#d4b483';
  const tealColor = '#3aa8a8';
  const pinkColor = '#FFC0CB'; // Pink color for walls like in the image
  
  // Calculate positions based on room dimensions
  // Bed moved to front-right corner (right-left corner as requested)
  const bedPosition: [number, number, number] = [roomLength / 2 - 1.5, 0.3, roomWidth / 2 - 1.5]; 
  const wardrobePosition: [number, number, number] = [-roomLength / 3, dressingHeight / 2, -roomWidth / 2 + 0.2]; // Wardrobe along back wall, moved left
  const wardrobeWidth = roomLength * 0.5; // 50% of the wall width
  const wardrobeDepth = 0.4;
  
  // Study table position - where the chair used to be
  const studyTablePosition: [number, number, number] = [roomLength / 4, 0.4, 0]; 
  const studyChairPosition: [number, number, number] = [roomLength / 4, 0.5, 0.6]; // In front of the study table
  
  // Door position (centered on front wall)
  const doorPosition: [number, number, number] = [-roomLength / 4, doorHeight / 2, roomWidth / 2 - 0.05];
  
  // Window positions - window2 positioned behind the bed
  const window1Position: [number, number, number] = [-roomLength / 2 + 0.05, ceilingHeight / 2, 0]; // W1 on left wall
  const window2Position: [number, number, number] = [roomLength / 2 - 0.05, ceilingHeight / 2, 0]; // W2 on right wall behind bed
  
  // Debug logging for textures
  useEffect(() => {
    console.log('Wall texture:', wallTexture);
    console.log('Floor texture:', floorTexture);
    console.log('Dressing texture:', dressingTexture);
    console.log('Selected wall laminate:', selectedWallLaminate);
  }, [wallTexture, floorTexture, dressingTexture, selectedWallLaminate]);
  
  return (
    <group>
      {/* Floor */}
      <mesh 
        position={[0, 0, 0]} 
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[roomLength, roomWidth]} />
        <meshStandardMaterial 
          color={floorColor} 
          map={floorTexture || undefined}
          roughness={floorProps.roughness}
          metalness={floorProps.metalness}
          normalScale={new THREE.Vector2(floorProps.normalScale, floorProps.normalScale)}
          aoMapIntensity={floorProps.aoIntensity}
        />
      </mesh>
      
      {/* Back wall */}
      <mesh 
        position={[0, ceilingHeight / 2, -roomWidth / 2]} 
        receiveShadow
      >
        <planeGeometry args={[roomLength, ceilingHeight]} />
        <meshStandardMaterial 
          color={selectedWallLaminate ? wallColor : pinkColor} 
          map={wallTexture || undefined}
          roughness={wallProps.roughness}
          metalness={wallProps.metalness}
          normalScale={new THREE.Vector2(wallProps.normalScale, wallProps.normalScale)}
          aoMapIntensity={wallProps.aoIntensity}
        />
      </mesh>
      
      {/* Front wall with door */}
      <group position={[0, ceilingHeight / 2, roomWidth / 2]}>
        {/* Main wall */}
        <mesh 
          position={[0, 0, 0]} 
          rotation={[0, Math.PI, 0]}
          receiveShadow
        >
          <planeGeometry args={[roomLength, ceilingHeight]} />
          <meshStandardMaterial 
            color={selectedWallLaminate ? wallColor : pinkColor} 
            map={wallTexture || undefined}
            roughness={wallProps.roughness}
            metalness={wallProps.metalness}
            normalScale={new THREE.Vector2(wallProps.normalScale, wallProps.normalScale)}
            aoMapIntensity={wallProps.aoIntensity}
          />
        </mesh>
        
        {/* Door cutout */}
        <mesh 
          position={[doorPosition[0], -ceilingHeight / 2 + doorHeight / 2, 0.05]} 
          rotation={[0, Math.PI, 0]}
          receiveShadow
        >
          <planeGeometry args={[doorWidth, doorHeight]} />
          <meshStandardMaterial color="#a0a0a0" transparent opacity={0.4} />
        </mesh>
      </group>
      
      {/* Left wall with window 1 */}
      <group position={[-roomLength / 2, ceilingHeight / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        {/* Main wall */}
        <mesh position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[roomWidth, ceilingHeight]} />
          <meshStandardMaterial 
            color={selectedWallLaminate ? wallColor : pinkColor} 
            map={wallTexture || undefined}
            roughness={wallProps.roughness}
            metalness={wallProps.metalness}
            normalScale={new THREE.Vector2(wallProps.normalScale, wallProps.normalScale)}
            aoMapIntensity={wallProps.aoIntensity}
          />
        </mesh>
        
        {/* Window 1 (cutout) */}
        <mesh position={[0, 0, 0.05]} receiveShadow>
          <planeGeometry args={[window1Width, window1Height]} />
          <meshStandardMaterial color="#a6d8ff" transparent opacity={0.4} />
        </mesh>
      </group>
      
      {/* Right wall with window 2 - behind the bed */}
      <group position={[roomLength / 2, ceilingHeight / 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        {/* Main wall */}
        <mesh position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[roomWidth, ceilingHeight]} />
          <meshStandardMaterial 
            color={selectedWallLaminate ? wallColor : pinkColor} 
            map={wallTexture || undefined}
            roughness={wallProps.roughness}
            metalness={wallProps.metalness}
            normalScale={new THREE.Vector2(wallProps.normalScale, wallProps.normalScale)}
            aoMapIntensity={wallProps.aoIntensity}
          />
        </mesh>
        
        {/* Window 2 (cutout) - positioned to be visible behind the bed */}
        <mesh position={[-roomWidth / 4, 0, 0.05]} receiveShadow>
          <planeGeometry args={[window2Width, window2Height]} />
          <meshStandardMaterial color="#a6d8ff" transparent opacity={0.4} />
        </mesh>
        
        {/* Window frame */}
        <mesh position={[-roomWidth / 4, 0, 0.06]} receiveShadow>
          <planeGeometry args={[window2Width + 0.1, window2Height + 0.1]} />
          <meshStandardMaterial 
            color="#8b4513" 
            transparent 
            opacity={0.8}
            map={woodTextureRef.current || undefined}
          />
        </mesh>
      </group>
      
      {/* Ceiling */}
      <mesh 
        position={[0, ceilingHeight, 0]} 
        rotation={[Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[roomLength, roomWidth]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      {/* Bedroom furniture */}
      <group>
        {/* Modern Wardrobe - along back wall, moved left */}
        <mesh 
          position={wardrobePosition} 
          castShadow
        >
          <boxGeometry args={[wardrobeWidth, dressingHeight, wardrobeDepth]} />
          <meshStandardMaterial 
            color={dressingColor} 
            map={dressingTexture || undefined}
            roughness={dressingProps.roughness}
            metalness={dressingProps.metalness}
            normalScale={new THREE.Vector2(dressingProps.normalScale, dressingProps.normalScale)}
            aoMapIntensity={dressingProps.aoIntensity}
          />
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
          <meshStandardMaterial color={tealColor} />
        </mesh>
        
        {/* Wardrobe handles */}
        {Array.from({ length: 2 }).map((_, i) => (
          <mesh 
            key={`handle-${i}`}
            position={[
              wardrobePosition[0] - wardrobeWidth / 4 + i * wardrobeWidth / 2, 
              wardrobePosition[1], 
              wardrobePosition[2] + wardrobeDepth / 2 + 0.02
            ]} 
            castShadow
          >
            <boxGeometry args={[0.02, 0.15, 0.02]} />
            <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.2} />
          </mesh>
        ))}
        
        {/* Double Bed - positioned in the front-right corner */}
        <mesh 
          position={bedPosition} 
          rotation={[0, Math.PI / 4, 0]} // Rotated 45 degrees to fit in the corner
          castShadow
        >
          <boxGeometry args={[2.5, 0.3, 2.8]} /> {/* Wider and longer for a double bed */}
          <meshStandardMaterial color="#f0f0f0" />
        </mesh>
        
        {/* Bed headboard - positioned against the wall */}
        <mesh 
          position={[bedPosition[0] + 1.0, bedPosition[1] + 0.6, bedPosition[2] - 1.0]} 
          rotation={[0, Math.PI / 4, 0]} // Rotated to match the bed
          castShadow
        >
          <boxGeometry args={[2.5, 1.2, 0.1]} /> {/* Wider for a double bed */}
          <meshStandardMaterial 
            color="#8b4513" 
            map={woodTextureRef.current || undefined}
          />
        </mesh>
        
        {/* Mattress */}
        <mesh 
          position={[bedPosition[0], bedPosition[1] + 0.15, bedPosition[2]]} 
          rotation={[0, Math.PI / 4, 0]} // Rotated to match the bed
          castShadow
        >
          <boxGeometry args={[2.3, 0.2, 2.6]} /> {/* Wider and longer for a double bed */}
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        
        {/* Blue floral bedspread */}
        <mesh 
          position={[bedPosition[0], bedPosition[1] + 0.25, bedPosition[2]]} 
          rotation={[0, Math.PI / 4, 0]} // Rotated to match the bed
          castShadow
        >
          <boxGeometry args={[2.3, 0.05, 2.6]} /> {/* Wider and longer for a double bed */}
          <meshStandardMaterial 
            color="#4169e1"
            map={blueTextureRef.current || undefined}
          />
        </mesh>
        
        {/* Pillows - two pairs for double bed */}
        <mesh 
          position={[bedPosition[0] + 0.8, bedPosition[1] + 0.35, bedPosition[2] - 0.8]} 
          rotation={[0, Math.PI / 4, 0]} // Rotated to match the bed
          castShadow
        >
          <boxGeometry args={[0.5, 0.1, 0.6]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        
        <mesh 
          position={[bedPosition[0] + 0.6, bedPosition[1] + 0.35, bedPosition[2] - 1.0]} 
          rotation={[0, Math.PI / 4, 0]} // Rotated to match the bed
          castShadow
        >
          <boxGeometry args={[0.5, 0.1, 0.6]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        
        {/* Teal accent rug under the bed */}
        <mesh 
          position={[bedPosition[0], 0.01, bedPosition[2]]} 
          rotation={[-Math.PI / 2, Math.PI / 4, 0]} // Rotated to match the bed
          receiveShadow
        >
          <planeGeometry args={[3, 2.5]} />
          <meshStandardMaterial color={tealColor} opacity={0.3} transparent={true} />
        </mesh>
        
        {/* Teal curtain above window */}
        <mesh
          position={[roomLength / 2 - 0.05, ceilingHeight - 0.5, -roomWidth / 4]}
          rotation={[0, -Math.PI / 2, 0]}
          castShadow
        >
          <boxGeometry args={[1.5, 1, 0.05]} />
          <meshStandardMaterial color={tealColor} transparent opacity={0.9} />
        </mesh>
        
        {/* Study Table */}
        <mesh
          position={studyTablePosition}
          castShadow
        >
          <boxGeometry args={[1.2, 0.8, 0.6]} />
          <meshStandardMaterial 
            color="#8b4513" 
            map={woodTextureRef.current || undefined}
          />
        </mesh>
        
        {/* Table legs */}
        {Array.from({ length: 4 }).map((_, i) => {
          const xOffset = i % 2 === 0 ? -0.5 : 0.5;
          const zOffset = i < 2 ? -0.25 : 0.25;
          return (
            <mesh
              key={`table-leg-${i}`}
              position={[
                studyTablePosition[0] + xOffset,
                studyTablePosition[1] - 0.4,
                studyTablePosition[2] + zOffset
              ]}
              castShadow
            >
              <boxGeometry args={[0.05, 0.8, 0.05]} />
              <meshStandardMaterial color="#8b4513" />
            </mesh>
          );
        })}
        
        {/* Study Chair */}
        <group position={studyChairPosition}>
          {/* Chair base */}
          <mesh castShadow position={[0, -0.25, 0]}>
            <boxGeometry args={[0.5, 0.05, 0.5]} />
            <meshStandardMaterial color="#8b4513" />
          </mesh>
          
          {/* Chair legs */}
          {Array.from({ length: 4 }).map((_, i) => {
            const xOffset = i % 2 === 0 ? -0.2 : 0.2;
            const zOffset = i < 2 ? -0.2 : 0.2;
            return (
              <mesh
                key={`chair-leg-${i}`}
                position={[xOffset, -0.5, zOffset]}
                castShadow
              >
                <boxGeometry args={[0.05, 0.5, 0.05]} />
                <meshStandardMaterial color="#8b4513" />
              </mesh>
            );
          })}
          
          {/* Chair seat */}
          <mesh castShadow position={[0, 0, 0]}>
            <boxGeometry args={[0.5, 0.05, 0.5]} />
            <meshStandardMaterial color="#8b4513" />
          </mesh>
          
          {/* Chair back */}
          <mesh castShadow position={[0, 0.4, -0.25]}>
            <boxGeometry args={[0.5, 0.8, 0.05]} />
            <meshStandardMaterial color="#8b4513" />
          </mesh>
        </group>
        
        {/* Desk lamp */}
        <group position={[studyTablePosition[0] + 0.4, studyTablePosition[1] + 0.4, studyTablePosition[2] - 0.2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.05, 0.1, 0.1, 8]} />
            <meshStandardMaterial color="#2a2a2a" />
          </mesh>
          <mesh castShadow position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
            <meshStandardMaterial color="#2a2a2a" />
          </mesh>
          <mesh castShadow position={[0.1, 0.4, 0]}>
            <coneGeometry args={[0.15, 0.2, 8]} />
            <meshStandardMaterial color="#2a2a2a" />
          </mesh>
          <pointLight position={[0.1, 0.3, 0]} intensity={0.5} color="#ffffe0" distance={2} />
        </group>
        
        {/* Books on the table */}
        <group position={[studyTablePosition[0] - 0.3, studyTablePosition[1] + 0.45, studyTablePosition[2] - 0.1]}>
          <mesh castShadow rotation={[0, 0.2, 0]}>
            <boxGeometry args={[0.2, 0.05, 0.15]} />
            <meshStandardMaterial color="#ff0000" />
          </mesh>
          <mesh castShadow position={[0, 0.05, 0]} rotation={[0, -0.1, 0]}>
            <boxGeometry args={[0.2, 0.05, 0.15]} />
            <meshStandardMaterial color="#0000ff" />
          </mesh>
          <mesh castShadow position={[0, 0.1, 0]} rotation={[0, 0.05, 0]}>
            <boxGeometry args={[0.2, 0.05, 0.15]} />
            <meshStandardMaterial color="#00ff00" />
          </mesh>
        </group>
      </group>
    </group>
  );
};

// Camera animation
const CameraAnimation = () => {
  const { camera } = useThree();
  
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.2;
    camera.position.x = Math.sin(t) * 5;
    camera.position.z = Math.cos(t) * 5;
    camera.position.y = 2 + Math.sin(t * 0.5);
    camera.lookAt(0, 1, 0);
  });
  
  return null;
};

// Main component
export default function BasicRoom() {
  const [mounted, setMounted] = useState(false);
  const [animate, setAnimate] = useState(true);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) {
    return (
      <div className="w-full h-[600px] bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }
  
  return (
    <div className="w-full h-[600px] bg-gray-100 rounded-lg overflow-hidden relative">
      <Canvas shadows camera={{ position: [0, 2, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 8, 5]} intensity={1} castShadow />
        
        {animate ? <CameraAnimation /> : <OrbitControls />}
        
        <Room />
        
        <gridHelper args={[20, 20, 'gray', 'gray']} />
      </Canvas>
      
      <button 
        className="absolute bottom-4 right-4 bg-white bg-opacity-80 px-3 py-1 rounded-md text-sm"
        onClick={() => setAnimate(!animate)}
      >
        {animate ? 'Stop Animation' : 'Start Animation'}
      </button>
      
      <div className="absolute top-4 left-4 bg-white bg-opacity-80 px-3 py-1 rounded-md text-sm">
        Room: {roomLength.toFixed(2)}m × {roomWidth.toFixed(2)}m × {ceilingHeight.toFixed(2)}m
      </div>
    </div>
  );
} 