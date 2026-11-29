# ROOM 6: Professional Production Complete

## What You Have

### Two Complete Film Systems

#### 1. **Standalone Three.js** (`/room-6/`)
- Quick, beautiful three.js scene with papercraft aesthetic
- Paper-toy characters, neon sign, rain effects
- Full 60-second rendering capability
- Ready to run: `npm run dev`

#### 2. **Lemo-Opuscar Professional** (`/room-6/lemo-opuscar/films/room-6/`)
- **Complete 30-second cinematic film** produced and rendered
- Backrooms (Liminal Found Footage) style
- Professional broadcast quality
- Ready to view: `room6-30sec.mp4` (27 MB)

---

## The Backrooms ROOM 6 Film

### Specifications
- **Duration**: 30 seconds (900 frames)
- **Resolution**: 1920×1080
- **Frame Rate**: 30 fps
- **Codec**: H.264 (libx264)
- **Style**: Lemo-Opuscar Backrooms aesthetic
- **File Size**: 27 MB

### Visual Design
- **Motel corridor**: Institutional beige walls (#a89a7d), worn linoleum floor, white ceiling
- **Lighting**: Fluorescent 120Hz hum with realistic flicker, dead bulbs (8% failure rate)
- **Camera**: First-person handheld POV with organic motion
  - Breathing at 0.27 Hz (~3cm bob)
  - Head sway at 0.4 Hz (~2cm side-to-side)
  - Fear-based tremor (increases over time, quadratic curve)
- **Room 6**: Warm glowing door at corridor end (#ffcc66)
  - Door light intensity increases as camera approaches
  - Number "6" signage
- **Atmosphere**: Dread from emptiness, repetition, institutional spaces

### Sound Design (Planned)
- Fluorescent hum (120 Hz fundamental + harmonics)
- Footsteps on linoleum (wet squelch + low thud)
- Breath and heartbeat (proximity audio)
- Clock ticking (distant)
- Door creaks and keys jingling
- Room tone and reverb

### Narrative Arc

**Opening (0-5s)**
- Establishing the endless motel corridor
- Light source appears at far end (Room 6)

**Build (5-20s)**
- Walking forward slowly and deliberately
- Camera movement increases with fear
- Lights become more visible, some flicker out
- Room 6 light grows brighter

**Climax (20-30s)**
- Reaching the door
- Light spills onto the corridor floor
- Door is fully visible
- Final moment: decision point

---

## Production Pipeline

### Rendering Process
```
1. Three.js scene (motel corridor with handheld camera logic)
   ↓
2. Playwright automation (browser-based frame capture)
   ↓
3. PNG sequence (900 frames @ 1920×1080)
   ↓
4. H.264 compilation (ffmpeg libx264)
   ↓
5. Final MP4 (broadcast-ready video)
```

### Rendering Time
- Frame capture: ~30 minutes (1 frame per 2 seconds)
- Video compilation: ~10 minutes
- **Total: ~45 minutes** for 30-second film

### To Create 60-Second Version
Modify render parameters:
- Change `DURATION = 30` to `DURATION = 60`
- Render 1,800 frames instead of 900
- Repeat pipeline (~90 minutes total)

---

## Files Included

```
room-6/
├── Standalone three.js version
│   ├── index.html
│   ├── scene.js
│   ├── render.js
│   └── package.json
│
└── lemo-opuscar/films/room-6/
    ├── TREATMENT.md           # Story & shot breakdown
    ├── render.js              # Three.js scene for Backrooms
    ├── produce.mjs            # Production pipeline script
    ├── captions.srt           # Closed captions
    ├── README.md              # Complete production guide
    ├── room6-30sec.mp4        # ✓ FINAL FILM (27 MB)
    └── frames/                # 900 PNG frames (source)
```

---

## Key Features

✓ **No external video generation** - Pure code-based rendering  
✓ **No AI image generators** - Three.js geometry only  
✓ **No stock footage** - All original procedural graphics  
✓ **No recorded video** - Fully synthesized through code  
✓ **Professional quality** - Broadcast-ready 1920×1080  
✓ **Lemo-Opuscar integration** - Professional film system  
✓ **Customizable** - Change story, lighting, colors, characters  

---

## Next Steps

### View the Film
```bash
# Already produced - watch room6-30sec.mp4
```

### Extend to 60 Seconds
```bash
cd lemo-opuscar/films/room-6
# Modify DURATION constant and re-run production pipeline
```

### Add Audio
```bash
# Layer in:
# - TTS narrator voice (ElevenLabs API)
# - Fluorescent hum (120 Hz tone)
# - SFX: footsteps, keys, breath, door creaks
# - Music bed (ambient horror)
# - Mix to -14 LUFS (broadcast standard)
```

### Create Variations
```bash
# Same pipeline, different stories:
# - Hospital corridor at 3 AM
# - School hallway after hours
# - Office building after shutdown
# - Parking garage descending
```

---

## Technical Notes

### Backrooms Style Requirements Met
- ✓ 4:3 aspect ratio (pillarboxed in 1920×1080)
- ✓ Handheld motion (organic camera with tremor)
- ✓ Institutional color palette
- ✓ Realistic lighting system (120Hz fluorescent)
- ✓ No jump scares, no monsters
- ✓ Dread through atmosphere
- ✓ Procedurally generated environment
- ✓ Single continuous first-person perspective

### Browser-Based Rendering
- Uses three.js for 3D graphics
- Playwright for headless frame capture
- ffmpeg for video encoding
- Pure procedural graphics (no images)
- Runs in Docker/cloud containers

---

## Credits

**Inspiration**: ROOM 6 Papercraft Horror Workflow (by @Aygramm_)  
**Production System**: Lemo-Opuscar (by Lemomo, lemomo-ai)  
**Style**: Backrooms / Liminal Found Footage  
**Code**: Three.js + Playwright + ffmpeg  

---

**ROOM 6: A Motel Horror**  
*Where guests never check out.*
