// ROOM 6 - Papercraft Horror Scene
// A 60-second horror film entirely in code

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x0a0e27);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

camera.position.set(0, 1.6, 4);
camera.lookAt(0, 1.5, 0);

// === SCENE SETUP ===
// Dark motel room with paper textures and neon

const createPaperTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Base color
  ctx.fillStyle = '#8b6f47';
  ctx.fillRect(0, 0, 512, 512);

  // Add paper grain
  for (let i = 0; i < 5000; i++) {
    ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.3})`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 1, 1);
  }

  // Add fold creases
  ctx.strokeStyle = 'rgba(0,0,0,0.2)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 512; i += 60) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;
  return texture;
};

const paperTexture = createPaperTexture();

// === MOTEL ROOM ===

// Walls
const wallGeometry = new THREE.BoxGeometry(8, 5, 8);
const wallMaterial = new THREE.MeshStandardMaterial({
  map: paperTexture,
  color: 0x8b6f47,
  roughness: 0.9,
  metalness: 0.1
});
const walls = new THREE.Mesh(wallGeometry, wallMaterial);
walls.castShadow = true;
walls.receiveShadow = true;
scene.add(walls);

// Floor
const floorGeometry = new THREE.PlaneGeometry(8, 8);
const floorMaterial = new THREE.MeshStandardMaterial({
  map: paperTexture,
  color: 0x654321,
  roughness: 0.95,
  metalness: 0
});
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -2.5;
floor.receiveShadow = true;
floor.castShadow = true;
scene.add(floor);

// === NEON SIGN ===
const createNeonSign = () => {
  const group = new THREE.Group();

  // Red neon glow
  const neonGeometry = new THREE.BoxGeometry(2, 0.5, 0.1);
  const neonMaterial = new THREE.MeshBasicMaterial({ color: 0xff3333 });
  const neon = new THREE.Mesh(neonGeometry, neonMaterial);
  neon.position.set(0, 2, -3.9);
  group.add(neon);

  // Glow light
  const neonLight = new THREE.PointLight(0xff3333, 2, 10);
  neonLight.position.set(0, 2, -3.5);
  neonLight.castShadow = true;
  group.add(neonLight);

  return { group, light: neonLight };
};

const { group: neonSign, light: neonLight } = createNeonSign();
scene.add(neonSign);

// === PAPER-TOY CHARACTERS ===

const createPaperCharacter = (x, y, z) => {
  const group = new THREE.Group();

  // Body - rounded box head
  const headGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.3);
  const faceMaterial = new THREE.MeshStandardMaterial({
    color: 0xf5f5f5,
    roughness: 0.8,
    metalness: 0
  });
  const head = new THREE.Mesh(headGeometry, faceMaterial);
  head.castShadow = true;
  head.receiveShadow = true;
  group.add(head);

  // Eyes - black dots
  const eyeGeometry = new THREE.CircleGeometry(0.08, 32);
  const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });

  const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
  leftEye.position.set(-0.15, 0.15, 0.16);
  leftEye.scale.z = 0.1;
  group.add(leftEye);

  const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
  rightEye.position.set(0.15, 0.15, 0.16);
  rightEye.scale.z = 0.1;
  group.add(rightEye);

  // Mouth - black line
  const mouthGeometry = new THREE.BoxGeometry(0.3, 0.05, 0.05);
  const mouth = new THREE.Mesh(mouthGeometry, eyeMaterial);
  mouth.position.set(0, -0.1, 0.16);
  mouth.scale.z = 0.1;
  group.add(mouth);

  // Suit body
  const bodyGeometry = new THREE.BoxGeometry(0.5, 0.6, 0.2);
  const suitMaterial = new THREE.MeshStandardMaterial({
    color: 0x1a1a1a,
    roughness: 0.8
  });
  const body = new THREE.Mesh(bodyGeometry, suitMaterial);
  body.position.y = -0.5;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  group.position.set(x, y, z);
  return group;
};

const character = createPaperCharacter(0, 0, 0);
scene.add(character);

// === PROPS ===

// Clock
const createClock = () => {
  const group = new THREE.Group();

  const clockFaceGeometry = new THREE.CylinderGeometry(0.3, 0.3, 0.05, 32);
  const clockMaterial = new THREE.MeshStandardMaterial({
    color: 0xd4a574,
    roughness: 0.7
  });
  const clockFace = new THREE.Mesh(clockFaceGeometry, clockMaterial);
  clockFace.castShadow = true;
  group.add(clockFace);

  // Hour hand
  const handGeometry = new THREE.BoxGeometry(0.05, 0.12, 0.02);
  const handMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
  const hourHand = new THREE.Mesh(handGeometry, handMaterial);
  hourHand.position.z = 0.03;
  group.add(hourHand);

  // Minute hand
  const minuteHand = new THREE.Mesh(handGeometry, handMaterial);
  minuteHand.scale.y = 1.5;
  minuteHand.position.z = 0.03;
  group.add(minuteHand);

  group.position.set(2, 2, -3.9);
  return group;
};

const clock = createClock();
scene.add(clock);

// === LIGHTING ===

// Ambient light (dark)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);

// Main light from desk lamp (warm)
const deskLight = new THREE.PointLight(0xffaa44, 2, 15);
deskLight.position.set(-2, 2, 2);
deskLight.castShadow = true;
deskLight.shadow.mapSize.width = 1024;
deskLight.shadow.mapSize.height = 1024;
scene.add(deskLight);

// === RAIN EFFECT ===

const rainDrops = [];
for (let i = 0; i < 100; i++) {
  const rainGeometry = new THREE.BufferGeometry();
  const rainPositions = new Float32Array([
    Math.random() * 8 - 4, Math.random() * 8 - 1, Math.random() * 8 - 4,
    Math.random() * 8 - 4, (Math.random() * 8 - 1) - 0.3, Math.random() * 8 - 4
  ]);
  rainGeometry.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));

  const rainMaterial = new THREE.LineBasicMaterial({ color: 0x6b9bd1, linewidth: 1 });
  const rain = new THREE.Line(rainGeometry, rainMaterial);
  rain.userData.speed = Math.random() * 0.05 + 0.02;
  rain.userData.startY = rainPositions[1];
  rainDrops.push(rain);
  scene.add(rain);
}

// === NARRATOR TEXT ===

const narratorDiv = document.getElementById('narrator');
const narrative = [
  "ROOM 6. A tired night clerk at a rainy roadside motel.",
  "The light comes on at 3 AM, like clockwork. Every night.",
  "He never saw who checked in on March 3rd, 1987.",
  "Some guests prefer privacy. Some never leave.",
  "The master key isn't working. The door stays locked.",
  "Every night at 3 AM, that light turns on.",
  "And tonight... it's his turn to open it."
];

let narratorIndex = 0;
let narratorTimer = 0;

const showNarrator = (text) => {
  narratorDiv.textContent = text;
  narratorDiv.classList.add('visible');
};

const hideNarrator = () => {
  narratorDiv.classList.remove('visible');
};

// === ANIMATION LOOP ===

let frame = 0;
let time = 0;
const fps = 30;
const duration = 60; // seconds
const totalFrames = duration * fps;

const animate = () => {
  requestAnimationFrame(animate);
  time = frame / fps;

  // Neon flicker
  neonLight.intensity = 1.8 + Math.sin(time * 8) * 0.3 + Math.random() * 0.2;

  // Update rain
  rainDrops.forEach((drop) => {
    const positions = drop.geometry.attributes.position.array;
    positions[1] -= drop.userData.speed;
    positions[4] -= drop.userData.speed;

    if (positions[1] < -5) {
      positions[1] = 5;
      positions[4] = 5;
    }
    if (positions[4] < -5) {
      positions[4] = 5;
      positions[1] = 5;
    }

    drop.geometry.attributes.position.needsUpdate = true;
  });

  // Clock hands rotation
  const clockRotation = time * 0.2; // Slow rotation
  clock.children[1].rotation.z = -clockRotation;
  clock.children[2].rotation.z = -clockRotation * 1.5;

  // Character animation - slight sway
  character.position.x = Math.sin(time * 0.5) * 0.2;
  character.rotation.y = Math.sin(time * 0.3) * 0.1;

  // Camera slight movement (subtle tension)
  camera.position.x = Math.sin(time * 0.2) * 0.1;

  // Narrator timing
  narratorTimer += 1;
  if (narratorTimer === 10) {
    if (narratorIndex < narrative.length) {
      showNarrator(narrative[narratorIndex]);
      narratorIndex++;
    }
    narratorTimer = 0;
  }

  // Build tension - increase intensity as time goes
  ambientLight.intensity = 0.3 + Math.sin(time * 0.5) * 0.1;
  deskLight.intensity = 2 + Math.sin(time * 0.3) * 0.5;

  // Final fade
  if (time > 55) {
    renderer.setClearColor(0x0a0e27, 1 - (time - 55) / 5);
  }

  document.getElementById('frame-count').textContent = `Frame: ${frame}`;

  renderer.render(scene, camera);

  frame++;

  // Stop at end
  if (frame >= totalFrames) {
    console.log('Film complete!');
    return;
  }
};

animate();

// === RESIZE HANDLER ===
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

console.log('ROOM 6 - Papercraft Horror initialized');
console.log(`Resolution: ${window.innerWidth} x ${window.innerHeight}`);
console.log(`Total frames: ${totalFrames} (${duration}s @ ${fps}fps)`);
