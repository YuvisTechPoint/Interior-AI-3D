import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

interface RoomVisualizationProps {
  width?: string;
  height?: string;
}

const RoomVisualization: React.FC<RoomVisualizationProps> = ({ 
  width = '100%', 
  height = '100vh' 
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [renderer, setRenderer] = useState<THREE.WebGLRenderer | null>(null);
  const [scene, setScene] = useState<THREE.Scene | null>(null);
  const [camera, setCamera] = useState<THREE.PerspectiveCamera | null>(null);
  const [controls, setControls] = useState<OrbitControls | null>(null);

  // Constants for unit conversion
  const INCH_TO_UNIT = 0.1;
  
  // Room dimensions in inches
  const roomWidth = 198; // 16.5 feet
  const roomDepth = 114; // 9.5 feet
  const roomHeight = 120; // 10 feet
  
  // Door dimensions
  const doorWidth = 31;
  const doorHeight = 74;
  
  // Window dimensions
  const window1Width = 68;
  const window1Height = 55;
  const window2Width = 44;
  const window2Height = 54;
  // New front window dimensions (matching the image)
  const frontWindowWidth = 60;
  const frontWindowHeight = 48;
  
  // Furniture dimensions (approximated from sketch)
  const dressingUnitHeight = 84; // 7 feet
  
  // Bed dimensions
  const bedWidth = 60; // 5 feet (queen size)
  const bedLength = 80; // 6.7 feet
  const bedHeight = 24; // 2 feet
  const headboardHeight = 36; // 3 feet

  // Helper function to create walls with windows or doors
  const createWall = (
    scene: THREE.Scene,
    width: number, 
    height: number, 
    depth: number, 
    posX: number, 
    posY: number, 
    posZ: number, 
    rotY = 0
  ) => {
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(width * INCH_TO_UNIT, height * INCH_TO_UNIT, depth * INCH_TO_UNIT),
      new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    wall.position.set(posX * INCH_TO_UNIT, posY * INCH_TO_UNIT, posZ * INCH_TO_UNIT);
    wall.rotation.y = rotY;
    wall.castShadow = true;
    wall.receiveShadow = true;
    scene.add(wall);
    return wall;
  };
  
  // Function to create furniture items
  const createFurniture = (
    scene: THREE.Scene,
    width: number, 
    height: number, 
    depth: number, 
    posX: number, 
    posY: number, 
    posZ: number, 
    color = 0x8B4513
  ) => {
    const furniture = new THREE.Mesh(
      new THREE.BoxGeometry(width * INCH_TO_UNIT, height * INCH_TO_UNIT, depth * INCH_TO_UNIT),
      new THREE.MeshStandardMaterial({ color: color })
    );
    furniture.position.set(posX * INCH_TO_UNIT, posY * INCH_TO_UNIT, posZ * INCH_TO_UNIT);
    furniture.castShadow = true;
    furniture.receiveShadow = true;
    scene.add(furniture);
    return furniture;
  };

  // Function to create a bed with headboard
  const createBed = (
    scene: THREE.Scene,
    width: number,
    length: number,
    height: number,
    headboardHeight: number,
    posX: number,
    posY: number,
    posZ: number,
    rotation = 0,
    frameColor = 0xf0f0f0,
    mattressColor = 0xffffff,
    headboardColor = 0xf0f0f0
  ) => {
    // Create a group to hold all bed parts
    const bedGroup = new THREE.Group();
    bedGroup.position.set(posX * INCH_TO_UNIT, posY * INCH_TO_UNIT, posZ * INCH_TO_UNIT);
    bedGroup.rotation.y = rotation;
    
    // Bed frame
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(width * INCH_TO_UNIT, (height/2) * INCH_TO_UNIT, length * INCH_TO_UNIT),
      new THREE.MeshStandardMaterial({ color: frameColor })
    );
    frame.position.set(0, (height/4) * INCH_TO_UNIT, 0);
    frame.castShadow = true;
    frame.receiveShadow = true;
    bedGroup.add(frame);
    
    // Mattress
    const mattress = new THREE.Mesh(
      new THREE.BoxGeometry((width-10) * INCH_TO_UNIT, (height/2) * INCH_TO_UNIT, (length-10) * INCH_TO_UNIT),
      new THREE.MeshStandardMaterial({ color: mattressColor })
    );
    mattress.position.set(0, (height/2 + height/4) * INCH_TO_UNIT, 0);
    mattress.castShadow = true;
    mattress.receiveShadow = true;
    bedGroup.add(mattress);
    
    // Headboard
    const headboard = new THREE.Mesh(
      new THREE.BoxGeometry(width * INCH_TO_UNIT, headboardHeight * INCH_TO_UNIT, 4 * INCH_TO_UNIT),
      new THREE.MeshStandardMaterial({ color: headboardColor })
    );
    headboard.position.set(0, (headboardHeight/2) * INCH_TO_UNIT, (length/2 - 2) * INCH_TO_UNIT);
    headboard.castShadow = true;
    headboard.receiveShadow = true;
    bedGroup.add(headboard);
    
    // Pillows
    const pillow1 = new THREE.Mesh(
      new THREE.BoxGeometry(20 * INCH_TO_UNIT, 5 * INCH_TO_UNIT, 15 * INCH_TO_UNIT),
      new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    pillow1.position.set(-15 * INCH_TO_UNIT, (height/2 + height/4 + 2.5) * INCH_TO_UNIT, (length/2 - 10) * INCH_TO_UNIT);
    pillow1.castShadow = true;
    bedGroup.add(pillow1);
    
    const pillow2 = new THREE.Mesh(
      new THREE.BoxGeometry(20 * INCH_TO_UNIT, 5 * INCH_TO_UNIT, 15 * INCH_TO_UNIT),
      new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    pillow2.position.set(15 * INCH_TO_UNIT, (height/2 + height/4 + 2.5) * INCH_TO_UNIT, (length/2 - 10) * INCH_TO_UNIT);
    pillow2.castShadow = true;
    bedGroup.add(pillow2);
    
    // Add accent pillow in teal color to match wardrobe
    const accentPillow = new THREE.Mesh(
      new THREE.BoxGeometry(15 * INCH_TO_UNIT, 6 * INCH_TO_UNIT, 15 * INCH_TO_UNIT),
      new THREE.MeshStandardMaterial({ color: 0x008080 })
    );
    accentPillow.position.set(0, (height/2 + height/4 + 3) * INCH_TO_UNIT, (length/2 - 10) * INCH_TO_UNIT);
    accentPillow.castShadow = true;
    bedGroup.add(accentPillow);
    
    scene.add(bedGroup);
    return bedGroup;
  };

  // Label positions in 3D space (using small colored spheres)
  const createLabel = (
    scene: THREE.Scene,
    x: number, 
    y: number, 
    z: number, 
    color: number
  ) => {
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(2 * INCH_TO_UNIT, 16, 16),
      new THREE.MeshBasicMaterial({ color: color })
    );
    sphere.position.set(x * INCH_TO_UNIT, y * INCH_TO_UNIT, z * INCH_TO_UNIT);
    scene.add(sphere);
    return sphere;
  };

  // Initialize the scene
  useEffect(() => {
    if (!mountRef.current) return;

    // Initialize scene, camera, and renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f0f0);
    
    const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    camera.position.set(30, 20, 30);
    
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    mountRef.current.appendChild(renderer.domElement);
    
    // Add orbit controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.25;
    
    // Add ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    // Add directional light (simulates sun)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(50, 50, 50);
    directionalLight.castShadow = true;
    scene.add(directionalLight);
    
    // Create a grid helper for visual reference
    const gridHelper = new THREE.GridHelper(50, 50);
    scene.add(gridHelper);

    // Create floor
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(roomWidth * INCH_TO_UNIT, roomDepth * INCH_TO_UNIT),
      new THREE.MeshStandardMaterial({ color: 0xEEEEEE, side: THREE.DoubleSide })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, 0);
    floor.receiveShadow = true;
    scene.add(floor);
    
    // Create ceiling
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(roomWidth * INCH_TO_UNIT, roomDepth * INCH_TO_UNIT),
      new THREE.MeshStandardMaterial({ color: 0xFFFFFF, side: THREE.DoubleSide })
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, roomHeight * INCH_TO_UNIT, 0);
    scene.add(ceiling);
    
    // Create walls with cutouts for door and windows
    
    // Front wall with door and new window
    // Left of door
    createWall(scene, doorWidth/2, roomHeight, 5, -roomWidth/4, roomHeight/2, roomDepth/2, 0);
    // Right of door
    createWall(scene, (roomWidth/2 - doorWidth/2 - frontWindowWidth/2), roomHeight, 5, roomWidth/4 - frontWindowWidth/2, roomHeight/2, roomDepth/2, 0);
    // Far right of window
    createWall(scene, (roomWidth/2 - frontWindowWidth/2), roomHeight, 5, roomWidth/4 + frontWindowWidth/2, roomHeight/2, roomDepth/2, 0);
    // Above door
    createWall(scene, doorWidth, roomHeight - doorHeight, 5, 0, roomHeight - (roomHeight - doorHeight)/2, roomDepth/2, 0);
    // Above front window
    createWall(scene, frontWindowWidth, roomHeight - frontWindowHeight - 40, 5, roomWidth/4, roomHeight - 20, roomDepth/2, 0);
    // Below front window
    createWall(scene, frontWindowWidth, 40, 5, roomWidth/4, 20, roomDepth/2, 0);
    
    // Back wall with window 1
    // Left of window 1
    createWall(scene, (roomWidth - window1Width)/2, roomHeight, 5, -roomWidth/4, roomHeight/2, -roomDepth/2, 0);
    // Right of window 1
    createWall(scene, (roomWidth - window1Width)/2, roomHeight, 5, roomWidth/4, roomHeight/2, -roomDepth/2, 0);
    // Above window 1
    createWall(scene, window1Width, roomHeight - window1Height, 5, 0, roomHeight - (roomHeight - window1Height)/2, -roomDepth/2, 0);
    // Below window 1
    createWall(scene, window1Width, window1Height/2, 5, 0, window1Height/4, -roomDepth/2, 0);
    
    // Left wall
    createWall(scene, 5, roomHeight, roomDepth, -roomWidth/2, roomHeight/2, 0, Math.PI / 2);
    
    // Right wall with window 2
    // Front of window 2
    createWall(scene, 5, roomHeight, (roomDepth - window2Width)/2, roomWidth/2, roomHeight/2, roomDepth/4, Math.PI / 2);
    // Back of window 2
    createWall(scene, 5, roomHeight, (roomDepth - window2Width)/2, roomWidth/2, roomHeight/2, -roomDepth/4, Math.PI / 2);
    // Above window 2
    createWall(scene, 5, roomHeight - window2Height, window2Width, roomWidth/2, roomHeight - (roomHeight - window2Height)/2, 0, Math.PI / 2);
    // Below window 2
    createWall(scene, 5, roomHeight/2, window2Width, roomWidth/2, roomHeight/4, 0, Math.PI / 2);
    
    // Create furniture based on sketches
    
    // Wardrobe unit (left side of the room) - matches the teal and wood wardrobe in the image
    const wardrobe = createFurniture(scene, 72, 84, 24, -roomWidth/3, 84/2, -roomDepth/3, 0xd4b483);
    
    // Add teal doors to the wardrobe
    const wardrobeDoor1 = createFurniture(scene, 23, 80, 1, -roomWidth/3 - 23, 84/2, -roomDepth/3 + 12, 0x008080);
    const wardrobeDoor2 = createFurniture(scene, 23, 80, 1, -roomWidth/3, 84/2, -roomDepth/3 + 12, 0x008080);
    const wardrobeDoor3 = createFurniture(scene, 23, 80, 1, -roomWidth/3 + 23, 84/2, -roomDepth/3 + 12, 0x008080);
    
    // Create bed with headboard against the left wall (adjusted to match the image)
    // Rotate the bed to position headboard against left wall
    const bed = createBed(
      scene,
      bedWidth,
      bedLength,
      bedHeight,
      headboardHeight,
      -roomWidth/3,  // Position against left wall
      0,             // On the floor
      0,             // Centered on z-axis
      -Math.PI/2,    // Rotate 90 degrees counterclockwise (headboard visible as in image)
      0xd4b483,      // Frame color (wooden color like in image)
      0xf9f9f9,      // Mattress color
      0x8B4513       // Headboard color (brown wood like in image)
    );
    
    // Bedside table
    const bedsideTable = createFurniture(
      scene, 
      20, 
      24, 
      20, 
      -roomWidth/3, 
      12, 
      bedWidth/2 + 10, 
      0x8B4513
    );
    
    // Desk
    const desk = createFurniture(
      scene,
      48,
      30,
      24,
      0,
      15,
      roomDepth/3,
      0xd4b483
    );
    
    // Chair
    const chair = createFurniture(
      scene,
      20,
      36,
      20,
      0,
      18,
      roomDepth/3 + 20,
      0x2a2a2a
    );
    
    // Create labels for furniture
    createLabel(scene, -roomWidth/3, 10, -roomDepth/3, 0x008080); // Wardrobe
    createLabel(scene, roomWidth/3, 10, 0, 0xf0f0f0); // Bed
    createLabel(scene, 0, 10, roomDepth/3, 0xd4b483); // Desk
    
    // Center the camera to look at the room
    camera.lookAt(0, roomHeight/2 * INCH_TO_UNIT, 0);

    // Set state
    setScene(scene);
    setCamera(camera);
    setRenderer(renderer);
    setControls(controls);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    
    animate();

    // Cleanup function
    return () => {
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Handle window resizing
  useEffect(() => {
    if (!renderer || !camera || !mountRef.current) return;

    const handleResize = () => {
      if (!mountRef.current) return;
      
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [renderer, camera]);

  return (
    <div style={{ position: 'relative', width, height }}>
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
};

export default RoomVisualization; 