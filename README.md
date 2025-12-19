# Sun Shader

An interactive WebGL shader visualization of an animated sun with dynamic corona effects, surface details, and mouse interaction.

## 🌟 Features

- **Animated Sun Core**: A glowing sun with smooth circular gradients
- **Dynamic Corona Effect**: Procedurally generated corona using fractal brownian motion (FBM) with 63 animated layers
- **Surface Detail**: Noise-based surface texture that animates over time
- **Mouse Interaction**: The sun responds to mouse movement with distortion effects
- **Glow Effect**: Atmospheric glow around the sun's perimeter
- **Fullscreen Rendering**: Responsive canvas that adapts to window size

## 🚀 Getting Started

### Prerequisites

- A modern web browser with WebGL support (Chrome, Firefox, Safari, Edge)
- A local web server (required for loading shader files due to CORS restrictions)

### Running the Project

1. **Using Python's built-in server:**
   ```bash
   python3 -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

2. **Using Node.js http-server:**
   ```bash
   npx http-server -p 8000
   ```
   Then open `http://localhost:8000` in your browser.

3. **Using VS Code Live Server:**
   - Install the "Live Server" extension
   - Right-click on `index.html` and select "Open with Live Server"

## 📁 Project Structure

```
Sunshader/
├── index.html      # Main HTML file with canvas element
├── main.js         # WebGL setup, shader loading, and rendering loop
├── vertex.glsl     # Vertex shader (fullscreen quad setup)
├── fragment.glsl   # Fragment shader (sun rendering logic)
└── README.md       # This file
```

## 🔧 Technical Details

### Shader Architecture

**Vertex Shader (`vertex.glsl`):**
- Creates a fullscreen quad covering the entire viewport
- Calculates UV coordinates for fragment shader

**Fragment Shader (`fragment.glsl`):**
- **Noise Function**: Generates pseudo-random values using trigonometric functions
- **FBM (Fractal Brownian Motion)**: Creates complex noise patterns through multiple octaves
- **Circle Function**: Creates smooth circular gradients with configurable blur
- **Corona Effect**: Combines 63 layers of animated FBM to create the sun's corona
- **Surface Detail**: Applies FBM noise to the sun's surface for texture
- **Mouse Interaction**: Calculates distance-based distortion based on mouse position

### Uniforms

- `u_time`: Animation time in seconds
- `u_resolution`: Canvas width and height
- `u_mouse`: Normalized mouse position (-1 to 1 range)

### Rendering Pipeline

1. Load vertex and fragment shader sources
2. Compile and link shaders into a WebGL program
3. Create a fullscreen quad buffer
4. Set up vertex attributes and uniform locations
5. Listen for mouse movement events
6. Render loop updates uniforms and draws the scene

## 🎨 Visual Effects

- **Color Palette**: Warm oranges and yellows (RGB: 1.0, 0.5-0.8, 0.2-0.3)
- **Animation Speed**: Time-based animation with configurable speed multipliers
- **Blur Effects**: Smooth transitions using `smoothstep` function
- **Layering**: Multiple effects combined additively for rich visual depth

## 🖱️ Interaction

Move your mouse around the screen to see the sun react with distortion effects. The mouse position is normalized to the range [-1, 1] and affects the sun's appearance in real-time.

## 🛠️ Technologies Used

- **WebGL**: Low-level 3D graphics API
- **GLSL**: OpenGL Shading Language for shader programming
- **HTML5 Canvas**: Rendering surface
- **Vanilla JavaScript**: No frameworks or dependencies

## 📝 Notes

- The project requires a local server due to browser CORS policies when loading shader files
- The shader uses `mediump` precision for better performance on mobile devices
- The corona effect uses 63 iterations for a rich, detailed appearance
- Window resize handling can be added for better responsiveness

## 🔮 Future Enhancements

Potential improvements:
- Window resize handling
- Touch support for mobile devices
- Additional interactive controls (sliders, color pickers)
- Multiple sun configurations
- Particle effects
- Post-processing effects

## 📄 License

This project is open source and available for educational and personal use.
