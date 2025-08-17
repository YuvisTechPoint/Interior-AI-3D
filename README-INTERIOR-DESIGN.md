# Interior Design 3D Visualization

This document provides details about the 3D visualization created for your interior design project, based on your specific room specifications and aesthetic preferences.

## Room Specifications

The 3D visualization accurately represents the following dimensions:

- **Room Length**: 16.5 feet
- **Room Breadth**: 9.5 feet
- **Floor to Ceiling Height**: 10 feet
- **Dressing Unit Height**: 7 feet
- **Door Dimensions**: 31 inches by 74 inches
- **Window 1 Dimensions (W1)**: 68 inches by 55 inches
- **Window 2 Dimensions (W2)**: 44 inches by 54 inches

## Design Aesthetic

The visualization features an elegant off-white and beige glossy combination for the walls and furnishings, creating a harmonious and sophisticated atmosphere that enhances the room's dimensions. The specific color palette includes:

- **Walls**: Off-white (#f5f5f0) with a slightly glossy finish
- **Dressing Unit**: Beige (#e8e6d9) with a glossy finish
- **Floor**: Light wooden tone (#e5cda7)
- **Ceiling**: White (#ffffff)
- **Accents**: Beige (#e8e6d9)
- **Door and Window Frames**: Light taupe (#d7ccc8)

## Using the Visualization Tool

### Accessing the Visualization

1. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

2. Open [http://localhost:3000/visualize](http://localhost:3000/visualize) in your browser to see the 3D visualization.

### Navigation Controls

The visualization offers three distinct navigation modes:

1. **360° Interactive Rotation**:
   - Click and drag to rotate the view
   - Scroll wheel to zoom in/out
   - Middle mouse button to pan

2. **First-Person Walkthrough**:
   - WASD keys for movement
   - Mouse to look around
   - Space to move up
   - Shift to move down

3. **Top-Down Blueprint Mode**:
   - View the room layout from above
   - Optional measurement display showing room dimensions

### Customization Options

You can customize various aspects of the visualization:

1. **Colors and Finishes**:
   - Apply the "Elegant Off-White & Beige" preset theme
   - Adjust individual surface colors
   - Modify material properties (glossiness, metalness, roughness)

2. **Lighting**:
   - Adjust light intensity and color
   - Change light positions
   - Toggle shadows

3. **Export Options**:
   - Save screenshots
   - Export 3D models in various formats (FBX, OBJ, GLB)
   - Optimize for different platforms

## Design Notes

The visualization focuses on creating a harmonious and elegant atmosphere that enhances the room's dimensions. The off-white and beige glossy combination provides a sophisticated look while making the space feel larger and more open.

The wooden shade with a bluish patch mentioned in your requirements is not available in the Merino, Royal Touch, Century, Saket, Advance, or Generic catalogues, as specified. Instead, we've used complementary colors and finishes that achieve a similar elegant aesthetic.

## Technical Implementation

The visualization is built using:

- **Three.js/React Three Fiber**: For 3D rendering
- **React**: For the user interface
- **Zustand**: For state management
- **Tailwind CSS**: For styling

All room dimensions are accurately converted from feet/inches to meters for the 3D rendering system, ensuring precise representation of your specifications. 