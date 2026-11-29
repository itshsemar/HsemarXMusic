const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const FPS = 30;
const DURATION = 60; // seconds
const TOTAL_FRAMES = FPS * DURATION;
const WIDTH = 1920;
const HEIGHT = 1080;
const OUTPUT_DIR = './frames';

// Create output directory
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function renderFrames() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.createBrowserContext();
  const page = await context.newPage();

  // Set viewport
  await page.setViewportSize({ width: WIDTH, height: HEIGHT });

  // Navigate to local server
  console.log('Loading page...');
  await page.goto('http://localhost:8000', { waitUntil: 'networkidle' });

  // Wait for scene to initialize
  await page.waitForTimeout(2000);

  console.log(`Rendering ${TOTAL_FRAMES} frames...`);

  for (let i = 0; i < TOTAL_FRAMES; i++) {
    // Get current frame from renderer
    const frameData = await page.evaluate(async (frameNum) => {
      return {
        complete: window.frameComplete || false,
        progress: frameNum
      };
    }, i);

    // Take screenshot
    const paddedFrame = String(i).padStart(6, '0');
    const filename = path.join(OUTPUT_DIR, `frame_${paddedFrame}.png`);

    await page.screenshot({ path: filename, fullPage: false });

    // Progress indicator
    if ((i + 1) % 30 === 0) {
      const percent = Math.round((i + 1) / TOTAL_FRAMES * 100);
      console.log(`${percent}% complete (${i + 1}/${TOTAL_FRAMES} frames)`);
    }

    // Wait between frames (approximate frame timing)
    await page.waitForTimeout(1000 / FPS);
  }

  await browser.close();
  console.log(`\nRendering complete! Frames saved to ${OUTPUT_DIR}/`);
  console.log(`Next: Run 'npm run build-video' to compile into MP4`);
}

renderFrames().catch(err => {
  console.error('Render error:', err);
  process.exit(1);
});
