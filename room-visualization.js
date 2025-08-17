import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

// Basic empty scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Basic animation loop
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

animate();

// Adjust bed position to be inside the room
function adjustBedPosition() {
    // Assuming standard single/twin bed dimensions
    const bed = {
        width: 3 * FEET_TO_METERS,     // 3 feet wide
        length: 6.5 * FEET_TO_METERS,  // 6.5 feet long
        height: 1.5 * FEET_TO_METERS   // 1.5 feet high
    };

    // Position bed against the wall with proper clearance
    const bedGeometry = new THREE.BoxGeometry(bed.width, bed.height, bed.length);
    const bedMaterial = new THREE.MeshPhongMaterial({ color: 0x808080 });
    const bedMesh = new THREE.Mesh(bedGeometry, bedMaterial);

    // Position bed inside room with proper clearance from walls
    bedMesh.position.set(
        -room.length/4,           // Centered on left side of room
        bed.height/2,            // Raised by half its height from floor
        -room.width/4            // Proper clearance from back wall
    );

    scene.add(bedMesh);
}

// Enhanced bed with more details and proper rotation
function createEnhancedBed() {
    const bedGroup = new THREE.Group();

    // Bed frame dimensions
    const bed = {
        width: 3.5 * FEET_TO_METERS,    // 3.5 feet wide
        length: 6.5 * FEET_TO_METERS,   // 6.5 feet long
        height: 1.5 * FEET_TO_METERS,   // 1.5 feet high
        headboardHeight: 3 * FEET_TO_METERS // 3 feet headboard
    };

    // Main mattress
    const mattressGeometry = new THREE.BoxGeometry(bed.width, bed.height * 0.3, bed.length);
    const mattressMaterial = new THREE.MeshPhongMaterial({ color: 0xFFFFFF });
    const mattress = new THREE.Mesh(mattressGeometry, mattressMaterial);
    mattress.position.y = bed.height * 0.7;

    // Bed frame
    const frameGeometry = new THREE.BoxGeometry(bed.width + 0.1, bed.height, bed.length + 0.1);
    const frameMaterial = new THREE.MeshPhongMaterial({ color: 0x8B4513 });
    const frame = new THREE.Mesh(frameGeometry, frameMaterial);
    frame.position.y = bed.height/2;

    // Headboard
    const headboardGeometry = new THREE.BoxGeometry(bed.width + 0.2, bed.headboardHeight, 0.1);
    const headboardMaterial = new THREE.MeshPhongMaterial({ color: 0x8B4513 });
    const headboard = new THREE.Mesh(headboardGeometry, headboardMaterial);
    headboard.position.set(0, bed.headboardHeight/2, -bed.length/2);

    // Pillows
    const pillow1 = createPillow();
    pillow1.position.set(-bed.width/4, bed.height + 0.05, -bed.length/2 + 0.3);
    const pillow2 = createPillow();
    pillow2.position.set(bed.width/4, bed.height + 0.05, -bed.length/2 + 0.3);

    // Add all parts to bed group
    bedGroup.add(frame);
    bedGroup.add(mattress);
    bedGroup.add(headboard);
    bedGroup.add(pillow1);
    bedGroup.add(pillow2);

    // New position and rotation
    bedGroup.position.set(
        -room.length/3,           // Closer to wall
        0,                        // On floor
        -room.width/3            // Closer to back wall
    );
    
    // Rotate bed to be parallel with wall (90 degrees)
    bedGroup.rotation.y = Math.PI / 2;

    return bedGroup;
}

// Create detailed pillow
function createPillow() {
    const pillowGeometry = new THREE.BoxGeometry(0.4, 0.15, 0.6);
    const pillowMaterial = new THREE.MeshPhongMaterial({ color: 0xFFFFFF });
    return new THREE.Mesh(pillowGeometry, pillowMaterial);
}

// Create enhanced bedside table
function createBedsideTable() {
    const tableGroup = new THREE.Group();
    
    // Table dimensions
    const table = {
        width: 1.5 * FEET_TO_METERS,
        depth: 1.5 * FEET_TO_METERS,
        height: 2 * FEET_TO_METERS
    };

    // Table top
    const topGeometry = new THREE.BoxGeometry(table.width, 0.05, table.depth);
    const topMaterial = new THREE.MeshPhongMaterial({ color: 0x8B4513 });
    const tableTop = new THREE.Mesh(topGeometry, topMaterial);
    tableTop.position.y = table.height;

    // Table body
    const bodyGeometry = new THREE.BoxGeometry(table.width, table.height, table.depth);
    const bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x8B4513 });
    const tableBody = new THREE.Mesh(bodyGeometry, bodyMaterial);
    tableBody.position.y = table.height/2;

    // Drawer
    const drawerGeometry = new THREE.BoxGeometry(table.width * 0.9, table.height * 0.15, table.depth * 0.9);
    const drawerMaterial = new THREE.MeshPhongMaterial({ color: 0x6B3E26 });
    const drawer = new THREE.Mesh(drawerGeometry, drawerMaterial);
    drawer.position.y = table.height * 0.7;
    drawer.position.z = -0.02;

    // Drawer handle
    const handleGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.1, 8);
    const handleMaterial = new THREE.MeshPhongMaterial({ color: 0xC0C0C0 });
    const handle = new THREE.Mesh(handleGeometry, handleMaterial);
    handle.rotation.x = Math.PI/2;
    handle.position.set(0, table.height * 0.7, table.depth/2 + 0.02);

    tableGroup.add(tableTop);
    tableGroup.add(tableBody);
    tableGroup.add(drawer);
    tableGroup.add(handle);

    // Adjust table position to match new bed orientation
    tableGroup.position.set(
        -room.length/3 + 1,      // Next to bed head
        0,                       // On floor
        -room.width/3           // Aligned with bed
    );
    
    // Match bed rotation
    tableGroup.rotation.y = Math.PI / 2;

    return tableGroup;
}

// Add window behind bed
function createWindow() {
    const windowGroup = new THREE.Group();

    // Using W1 dimensions: 68" x 55"
    const window = {
        width: 68 * INCH_TO_METERS,
        height: 55 * INCH_TO_METERS,
        depth: 0.1
    };

    // Window frame
    const frameGeometry = new THREE.BoxGeometry(window.width + 0.1, window.height + 0.1, window.depth);
    const frameMaterial = new THREE.MeshPhongMaterial({ color: 0xFFFFFF });
    const frame = new THREE.Mesh(frameGeometry, frameMaterial);

    // Window glass
    const glassGeometry = new THREE.BoxGeometry(window.width, window.height, 0.05);
    const glassMaterial = new THREE.MeshPhongMaterial({
        color: 0x88CCEE,
        transparent: true,
        opacity: 0.3
    });
    const glass = new THREE.Mesh(glassGeometry, glassMaterial);
    glass.position.z = 0.02;

    windowGroup.add(frame);
    windowGroup.add(glass);

    // Position window behind bed
    windowGroup.position.set(
        -room.length/4,                    // Aligned with bed
        room.height * 0.6,                 // Center height on wall
        -room.width/2 + window.depth/2     // On back wall
    );

    return windowGroup;
}

// Update initialization function
function initializeEnhancedRoom() {
    const bed = createEnhancedBed();
    const bedsideTable = createBedsideTable();
    
    scene.add(bed);
    scene.add(bedsideTable);

    // Add enhanced lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
    mainLight.position.set(room.length/2, room.height, room.width/2);
    mainLight.castShadow = true;
    scene.add(mainLight);

    const accentLight = new THREE.PointLight(0xffd1b3, 0.4);
    accentLight.position.set(-room.length/4, room.height * 0.8, -room.width/4);
    scene.add(accentLight);

    // Add window
    const window = createWindow();
    scene.add(window);

    // Add extra lighting from window
    const windowLight = new THREE.PointLight(0xFFFFFF, 0.4);
    windowLight.position.set(-room.length/4, room.height * 0.6, -room.width/2);
    scene.add(windowLight);
} 