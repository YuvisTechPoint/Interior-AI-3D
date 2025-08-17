'use client';

import { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { useRoomStore } from '@/store/roomStore';
import dynamic from 'next/dynamic';

// Dynamically import the room components to ensure they're only loaded on the client
const LivingRoom = dynamic(() => import('./LivingRoom'), { ssr: false });
const Bedroom = dynamic(() => import('./Bedroom'), { ssr: false });

// Helper component to load textures for laminates
export const useLaminateTexture = (imageUrl: string | null) => {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  
  useEffect(() => {
    if (!imageUrl) return;
    
    const loader = new THREE.TextureLoader();
    loader.load(imageUrl, (loadedTexture) => {
      loadedTexture.wrapS = THREE.RepeatWrapping;
      loadedTexture.wrapT = THREE.RepeatWrapping;
      loadedTexture.repeat.set(2, 2);
      setTexture(loadedTexture);
    });
    
    return () => {
      if (texture) texture.dispose();
    };
  }, [imageUrl]);
  
  return texture;
};

// Camera controller component
const CameraController = () => {
  const { camera } = useThree();
  const cameraPosition = useRoomStore(state => state.cameraPosition);
  
  useEffect(() => {
    camera.position.set(...cameraPosition);
    camera.lookAt(0, 0, 0);
  }, [camera, cameraPosition]);
  
  return null;
};

// Loading component
const LoadingFallback = () => (
  <div className="w-full h-full flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
  </div>
);

// Main Room component
const Room = () => {
  const activeRoom = useRoomStore(state => state.activeRoom);
  const [mounted, setMounted] = useState(false);
  
  // Only render on client side
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) {
    return <div className="w-full h-[600px] bg-gray-100 rounded-lg flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
    </div>;
  }
  
  return (
    <div className="w-full h-[600px] bg-gray-100 rounded-lg overflow-hidden">
      <Canvas shadows>
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <CameraController />
        <OrbitControls 
          enableZoom={true}
          enablePan={true}
          minDistance={2}
          maxDistance={10}
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2}
        />
        
        <Suspense fallback={null}>
          {activeRoom === 'livingRoom' ? <LivingRoom /> : <Bedroom />}
        </Suspense>
        
        {/* Grid helper for development */}
        <gridHelper args={[20, 20, 'gray', 'gray']} />
      </Canvas>
    </div>
  );
};

// Export as a dynamic component with no SSR
export default dynamic(() => Promise.resolve(Room), { ssr: false }); 