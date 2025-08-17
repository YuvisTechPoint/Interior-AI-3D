# Interior AI 3D - Laminate Design Finder

A modern web application that helps users find the perfect laminate design for their interior projects. This application allows users to search for laminates across multiple brands with specific color combinations and features, and visualize them in 3D room environments.

## Features

- **Multi-Brand Search**: Search across Merino, Royal Touch, Century, Saket, Advance, and Generic Catalogues
- **Color Filtering**: Find laminates with specific color combinations like wooden shades with bluish patches
- **Detailed Product Pages**: View comprehensive information about each laminate design
- **3D Visualization**: See how laminates look in realistic 3D room environments with exact dimensions
- **Room Customization**: Apply different laminates to walls, floors, and dressing units
- **Multiple Room Types**: Visualize laminates in both living room and bedroom environments
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 3D Visualization

The 3D visualization feature allows users to:

- View laminates in two different room types (living room and bedroom)
- Apply different laminates to walls, floors, and dressing units
- See rooms with exact dimensions (16.5' x 9.5' with 10' ceiling height)
- Visualize doors (31" x 74") and windows (68" x 55", 44" x 54", and 60" x 48" on front wall)
- Visualize furniture including bed, wardrobe, and desk with realistic positioning
- Save and share room configurations

## Recent Updates

- **Bed Position Adjustment**: Relocated the bed to match reference image, positioning it against the left wall with visible headboard
- **New Front Window**: Added a 60" x 48" window on the front wall as shown in the reference image
- **Color Updates**: Updated bed frame and headboard colors to match the wooden tones in the reference image

## Technologies Used

- **Next.js**: React framework for server-rendered applications
- **TypeScript**: For type-safe code
- **Tailwind CSS**: For responsive and beautiful UI
- **Three.js**: For 3D visualization
- **React Three Fiber**: React renderer for Three.js
- **Framer Motion**: For smooth animations
- **Headless UI**: For accessible UI components
- **Zustand**: For state management

## Getting Started

### Prerequisites

- Node.js 14.x or higher
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/interior-ai-3d.git
   cd interior-ai-3d
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Project Structure

```
interior-ai-3d/
├── app/                  # Next.js app directory
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout component
│   ├── page.tsx          # Home page
│   ├── search/           # Search page
│   ├── visualize/        # 3D visualization page
│   └── laminate/         # Laminate detail pages
├── components/           # Reusable components
│   ├── LaminateCard.tsx  # Laminate card component
│   ├── SearchFilters.tsx # Search filters component
│   └── 3d/               # 3D visualization components
│       ├── Room.tsx      # Main 3D room component
│       ├── LivingRoom.tsx # Living room 3D model
│       ├── Bedroom.tsx   # Bedroom 3D model
│       └── RoomControls.tsx # Controls for 3D visualization
├── store/                # State management
│   └── roomStore.ts      # Store for 3D room state
├── data/                 # Data files
│   └── laminates.ts      # Sample laminate data
├── types/                # TypeScript type definitions
│   └── laminate.ts       # Laminate type definition
├── public/               # Static assets
├── tailwind.config.js    # Tailwind CSS configuration
├── next.config.js        # Next.js configuration
└── package.json          # Project dependencies
```

## Deployment

This application can be deployed to Vercel, Netlify, or any other platform that supports Next.js applications.

```bash
npm run build
# or
yarn build
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgements

- Images from Unsplash
- Icons from React Icons
- UI components from Headless UI
- 3D visualization powered by Three.js and React Three Fiber 