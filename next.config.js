/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com', 'res.cloudinary.com'],
  },
  // Add webpack configuration for Three.js
  webpack: (config, { isServer }) => {
    // Resolve version conflicts
    config.resolve.alias = {
      ...config.resolve.alias,
      'three': path.resolve(__dirname, 'node_modules/three'),
    };
    
    // Patch for BatchedMesh error
    config.resolve.alias['three/src/objects/BatchedMesh'] = path.resolve(__dirname, 'patches/three-mesh-bvh-fix.js');
    
    // Add support for importing glTF files
    config.module.rules.push({
      test: /\.(glb|gltf)$/,
      use: {
        loader: 'file-loader',
        options: {
          publicPath: '/_next/static/images',
          outputPath: 'static/images',
        },
      },
    });
    
    return config;
  },
  // Transpile specific modules
  transpilePackages: [
    'three',
    '@react-three/fiber',
    '@react-three/drei',
    'three-stdlib',
    'three-mesh-bvh',
  ],
};

module.exports = nextConfig; 