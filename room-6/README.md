# ROOM 6 - Papercraft Horror

A 60-second horror film entirely generated in code using three.js. No cameras, no Blender, no AI image generators—just pure procedural graphics.

## The Story

**ROOM 6**: A tired night clerk at a rainy roadside motel. The light comes on at 3 AM, like clockwork. Every night. He never saw who checked in on March 3rd, 1987. Some guests prefer privacy. Some never leave.

## What You Get

- **three.js scene**: Procedurally generated motel room with paper textures and neon lighting
- **Paper-toy characters**: 3D geometric figures with printed faces and suits
- **Atmospheric effects**: Rain, flickering neon signs, dynamic lighting
- **Full 60-second film**: 1,800 frames at 30fps (1920x1080)
- **Narrator**: Text-based narrative that unfolds during the film
- **Horror aesthetic**: Dark colors, motel decay, creeping dread

## Setup Instructions

### 1. Install Dependencies

```bash
cd room-6
npm install
```

You'll need:
- Node.js (for frame rendering)
- ffmpeg (for video compilation)
- Python 3 (for local server)

### 2. Run Development Server

```bash
npm run dev
```

Then open http://localhost:8000 in your browser. The scene will animate and play through the narrative.

### 3. Configure Your Story

Edit `scene.js` to customize:
- **narrative array**: Change the narrator dialogue
- **character positions/appearances**: Modify `createPaperCharacter()`
- **room layout**: Adjust wall colors, props, lighting
- **animations**: Change timing in the `animate()` function
- **lighting**: Adjust colors and intensities of lights

### 4. Render Frames to Video

Once you're happy with your scene:

```bash
npm run render
npm run build-video
```

This creates:
1. **frames/** directory with 1,800 PNG images
2. **output.mp4** - your complete 60-second film

## Project Structure

```
room-6/
├── index.html          # Main page with three.js canvas
├── scene.js            # All animation and 3D scene logic
├── render.js           # Frame capture script using Playwright
├── package.json        # Dependencies and build scripts
└── README.md           # This file
```

## Key Files Explained

### index.html
- Sets up the canvas and basic UI
- Loads three.js from CDN
- Displays narrator text and frame counter

### scene.js
Contains:
- **Scene setup**: Three.js initialization, camera, renderer
- **Paper textures**: Procedurally generated canvas textures
- **Environment**: Motel room geometry, walls, floor
- **Props**: Clock, neon sign, lighting
- **Characters**: Paper-toy figure with animated movement
- **Effects**: Rain animation
- **Narrative**: Text display timing
- **Animation loop**: 60-second timeline with tension building

### render.js
Uses Playwright to:
- Launch a headless browser
- Navigate to your scene
- Capture each frame as PNG
- Save to frames/ directory

## Customization Ideas

### Story Variants (from ROOM 6 PDF)
- **A Lighthouse**: Only the beam moves, something gets closer each night
- **A Night Bus**: Every seat fills up stop by stop, but nobody ever gets off
- **A Hospital Ward**: Twelve beds, thirteen patients
- **A Ski Lodge**: Footprints lead to the door, none lead away

### Visual Customization
- Change paper texture grain and color
- Add more props (photos, furniture, signs)
- Modify character design (add clothes, change proportions)
- Create multiple characters with different animations
- Add shadow effects and depth
- Change lighting colors and positions

### Animation Enhancements
- Character walk cycles
- Door opening/closing
- Light flickering patterns
- Morphing shapes
- Particle effects (dust, fog)
- Text appearing on walls

## Tips for Best Results

1. **Resolution**: Rendered at 1920×1080 for good quality
2. **Performance**: Adjust render settings if capturing seems slow
3. **Lighting**: Horror works better with contrast—keep some areas dark
4. **Timing**: Narrative should build tension gradually
5. **Audio**: Add a narrator voice and sound effects in post (use ffmpeg)

## Adding Audio Later

After rendering video:

```bash
# Add narrator voice (ElevenLabs, etc.)
# Add sound effects (Pixabay)
# Mix audio and video
ffmpeg -i output.mp4 -i narrator.mp3 -i effects.mp3 -filter_complex "[1][2]amix=inputs=2:duration=first[a]" -map 0:v -map "[a]" -c:v copy -c:a aac final.mp4
```

## Technical Details

- **three.js**: Free 3D library for WebGL rendering
- **Playwright**: Headless browser automation for frame capture
- **ffmpeg**: Video codec and frame-to-video compilation
- **Canvas API**: Used for procedural texture generation
- **WebGL**: Rendered entirely on GPU

## Performance Notes

- Rendering 1,800 frames takes ~15-30 minutes depending on hardware
- Each frame is a full 1920×1080 PNG screenshot
- Total output size: ~5-10GB uncompressed (compressed MP4 is ~50-100MB)
- Requires good graphics card for smooth real-time preview

## License

MIT - Use for personal projects, education, art, or anything creative.

## Credits

Inspired by the ROOM 6 workflow by @Aygramm_, demonstrating that you don't need expensive 3D software or cameras to make cinematic horror.

---

**Now go make your own papercraft horror film.**
