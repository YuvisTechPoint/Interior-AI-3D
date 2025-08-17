import React from 'react';
import RoomVisualization from './RoomVisualization';

const App: React.FC = () => {
  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ 
        padding: '10px 20px', 
        backgroundColor: '#f0f0f0', 
        borderBottom: '1px solid #ddd',
        textAlign: 'center'
      }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold' }}>Interior AI 3D Visualization</h1>
        <p style={{ margin: '5px 0 0', fontSize: '0.9rem' }}>
          Updated: Bed repositioned against left wall with visible headboard, new front window added to match reference image
        </p>
      </header>
      <div style={{ flex: 1 }}>
        <RoomVisualization />
      </div>
    </div>
  );
};

export default App; 