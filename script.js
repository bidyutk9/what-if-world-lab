
/* =====================================================
   WHAT IF? — WORLD LAB
   3D SIMULATION ENGINE
   Created by Bidyut Kalita
   bidyutscreations
===================================================== */

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// =====================================================
// 1. DOM ELEMENTS
// =====================================================

const $ = (id) => document.getElementById(id);

const ui = {
  container: $("threeCanvas"),
  loading: $("loadingScreen"),
  title: $("worldTitle"),
  description: $("worldDescription"),
  status: $("statusText"),
  clock: $("clockDisplay"),

  gravity: $("gravitySlider"),
  gravityValue: $("gravityValue"),
  gravityStat: $("gravityStat"),

  weather: $("weatherSelect"),
  time: $("timeSlider"),
  timeValue: $("timeValue"),
  speed: $("speedSlider"),
  speedValue: $("speedValue"),

  temperature: $("temperatureStat"),
  atmosphere: $("atmosphereStat"),

  rotate: $("rotateBtn"),
  pause: $("pauseBtn"),

  random: $("randomBtn"),
  reset: $("resetBtn"),
  save: $("saveBtn"),
  share: $("shareBtn"),

  help: $("helpBtn"),
  fullscreen: $("fullscreenBtn"),
  modal: $("helpModal"),
  closeHelp: $("closeHelp"),
  toast: $("toast")
};

// =====================================================
// 2. SIMULATION STATE
// =====================================================

const state = {
  experiment: "normal",
  gravity: 100,
  weather: "clear",
  time: 12,
  speed: 1,
  autoRotate: true,
  paused: false,
  elapsed: 0,
  temperature: 22
};

const presets = {
  normal: {
    title: "Our Normal World",
    description: "Explore a familiar planet under normal conditions.",
    gravity: 100,
    weather: "clear",
    time: 12,
    temperature: 22,
    atmosphere: "Normal",
    planet: "normal"
  },

  gravity: {
    title: "Low Gravity",
    description: "What happens when gravity becomes much weaker?",
    gravity: 25,
    weather: "clear",
    time: 12,
    temperature: 22,
    atmosphere: "Normal",
    planet: "normal"
  },

  storm: {
    title: "Storm World",
    description: "A planet covered by dramatic atmospheric activity.",
    gravity: 100,
    weather: "storm",
    time: 16,
    temperature: 18,
    atmosphere: "Unstable",
    planet: "storm"
  },

  night: {
    title: "Endless Night",
    description: "Explore a world without direct daylight.",
    gravity: 100,
    weather: "clear",
    time: 0,
    temperature: -12,
    atmosphere: "Dark",
    planet: "night"
  },

  sunny: {
    title: "Solar World",
    description: "Experience a brighter and warmer planet.",
    gravity: 100,
    weather: "clear",
    time: 14,
    temperature: 38,
    atmosphere: "Clear",
    planet: "sunny"
  },

  alien: {
    title: "Alien World",
    description: "Explore a fictional world beyond our familiar environment.",
    gravity: 65,
    weather: "fog",
    time: 18,
    temperature: -35,
    atmosphere: "Alien",
    planet: "alien"
  }
};

const experimentNames = Object.keys(presets);

// =====================================================
// 3. THREE.JS INITIALIZATION
// =====================================================

let scene, camera, renderer, controls;
let planet, cloudLayer, atmosphere, sunLight;
let stars, orbiters = [], weatherParticles;
let weatherMaterial;
let planetMaterial;
let cloudMaterial;
let clock;
let animationFrame;
let lightningTimer = 0;
let lightningFlash = 0;
let resizeObserver;

const WORLD_RADIUS = 2.5;

function init() {
  if (!ui.container) {
    throw new Error("3D container not found.");
  }

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x080d19);

  camera = new THREE.PerspectiveCamera(
    45,
    ui.container.clientWidth / ui.container.clientHeight,
    0.1,
    200
  );

  camera.position.set(0, 3.5, 9);

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: "high-performance"
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(
    ui.container.clientWidth,
    ui.container.clientHeight
  );

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  ui.container.appendChild(renderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.045;
  controls.minDistance = 4;
  controls.maxDistance = 14;
  controls.enablePan = false;

  clock = new THREE.Clock();

  addLights();
  addStars();
  createPlanet();
  createClouds();
  createAtmosphere();
  createOrbiters();
  createWeather();

  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(ui.container);

  window.addEventListener("resize", resize);

  setTimeout(() => {
    ui.loading.classList.add("hidden");
  }, 800);

  applyExperiment("normal", false);

  animate();
}

// =====================================================
// 4. LIGHTING
// =====================================================

function addLights() {
  const ambient = new THREE.AmbientLight(0x8fa8dc, 1.0);
  scene.add(ambient);

  sunLight = new THREE.DirectionalLight(0xffedc2, 3.0);
  sunLight.position.set(6, 4, 5);
  scene.add(sunLight);

  const rimLight = new THREE.PointLight(0x637dff, 25, 20);
  rimLight.position.set(-5, 2, -4);
  scene.add(rimLight);
}

// =====================================================
// 5. STAR FIELD
// =====================================================

function addStars() {
  const count = 2500;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const radius = 35 + Math.random() * 45;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] =
      radius * Math.sin(phi) * Math.cos(theta);

    positions[i * 3 + 1] =
      radius * Math.cos(phi);

    positions[i * 3 + 2] =
      radius * Math.sin(phi) * Math.sin(theta);
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  const material = new THREE.PointsMaterial({
    color: 0xd9e8ff,
    size: 0.09,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true
  });

  stars = new THREE.Points(geometry, material);
  scene.add(stars);
}

// =====================================================
// 6. PROCEDURAL PLANET TEXTURE
// =====================================================

function createPlanetTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;

  const ctx = canvas.getContext("2d");

  const image = ctx.createImageData(
    canvas.width,
    canvas.height
  );

  for (let i = 0; i < image.data.length; i += 4) {
    const variation = Math.random() * 18;

    image.data[i] = 16 + variation;
    image.data[i + 1] = 65 + variation;
    image.data[i + 2] = 105 + variation;
    image.data[i + 3] = 255;
  }

  ctx.putImageData(image, 0, 0);

  // Procedural continent shapes

  const continents = [
    { x: 250, y: 270, rx: 190, ry: 230 },
    { x: 520, y: 580, rx: 110, ry: 190 },
    { x: 900, y: 260, rx: 220, ry: 145 },
    { x: 1250, y: 580, rx: 250, ry: 190 },
    { x: 1650, y: 300, rx: 210, ry: 230 },
    { x: 1900, y: 690, rx: 130, ry: 110 }
  ];

  continents.forEach((c, index) => {
    ctx.beginPath();

    const points = 30;

    for (let i = 0; i <= points; i++) {
      const angle = (i / points) * Math.PI * 2;
      const variation = 0.78 + Math.random() * 0.38;

      const x =
        c.x + Math.cos(angle) * c.rx * variation;

      const y =
        c.y + Math.sin(angle) * c.ry * variation;

      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.closePath();

    const shades = [
      "#438c58",
      "#4d9a65",
      "#8b9b55",
      "#647d4b",
      "#a1a56b"
    ];

    ctx.fillStyle = shades[index % shades.length];
    ctx.fill();

    ctx.strokeStyle = "rgba(170,210,150,0.18)";
    ctx.lineWidth = 9;
    ctx.stroke();
  });

  // Polar ice

  const iceGradient = ctx.createLinearGradient(
    0, 0, 0, canvas.height
  );

  iceGradient.addColorStop(0, "rgba(225,245,255,0.9)");
  iceGradient.addColorStop(0.12, "rgba(225,245,255,0)");
  iceGradient.addColorStop(0.85, "rgba(225,245,255,0)");
  iceGradient.addColorStop(1, "rgba(225,245,255,0.8)");

  ctx.fillStyle = iceGradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  return texture;
}

// =====================================================
// 7. CREATE PLANET
// =====================================================

function createPlanet() {
  const geometry = new THREE.SphereGeometry(
    WORLD_RADIUS,
    96,
    96
  );

  planetMaterial = new THREE.MeshStandardMaterial({
    map: createPlanetTexture(),
    roughness: 0.9,
    metalness: 0.02
  });

  planet = new THREE.Mesh(geometry, planetMaterial);
  scene.add(planet);
}

// =====================================================
// 8. CLOUD LAYER
// =====================================================

function createCloudTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;

  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, 1024, 512);

  for (let i = 0; i < 750; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 512;
    const radius = 4 + Math.random() * 22;

    ctx.fillStyle = `rgba(255,255,255,${0.025 + Math.random() * 0.10})`;

    ctx.beginPath();
    ctx.ellipse(
      x,
      y,
      radius * 1.8,
      radius,
      Math.random(),
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  return new THREE.CanvasTexture(canvas);
}

function createClouds() {
  const geometry = new THREE.SphereGeometry(
    WORLD_RADIUS * 1.012,
    72,
    72
  );

  cloudMaterial = new THREE.MeshStandardMaterial({
    map: createCloudTexture(),
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  cloudLayer = new THREE.Mesh(geometry, cloudMaterial);
  scene.add(cloudLayer);
}

// =====================================================
// 9. ATMOSPHERE
// =====================================================

function createAtmosphere() {
  const geometry = new THREE.SphereGeometry(
    WORLD_RADIUS * 1.09,
    64,
    64
  );

  const material = new THREE.ShaderMaterial({
    uniforms: {
      glowColor: {
        value: new THREE.Color(0x43baff)
      }
    },

    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;

      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,

    fragmentShader: `
      uniform vec3 glowColor;
      varying vec3 vNormal;
      varying vec3 vPosition;

      void main() {
        float intensity = pow(
          0.72 - dot(
            normalize(vNormal),
            normalize(vPosition)
          ),
          3.0
        );

        gl_FragColor = vec4(
          glowColor,
          clamp(intensity, 0.0, 0.8)
        );
      }
    `,

    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false
  });

  atmosphere = new THREE.Mesh(geometry, material);
  scene.add(atmosphere);
}

// =====================================================
// 10. ORBITING OBJECTS
// =====================================================

function createOrbiters() {
  const colors = [
    0x9b7bff,
    0x52e1ed,
    0xffb76c,
    0x65dfae
  ];

  for (let i = 0; i < 4; i++) {
    const geometry = new THREE.IcosahedronGeometry(
      0.12 + i * 0.018,
      1
    );

    const material = new THREE.MeshStandardMaterial({
      color: colors[i],
      emissive: colors[i],
      emissiveIntensity: 0.35,
      roughness: 0.3
    });

    const object = new THREE.Mesh(geometry, material);

    object.userData = {
      angle: (i / 4) * Math.PI * 2,
      baseRadius: 3.35 + i * 0.25,
      speed: 0.16 + i * 0.035,
      height: (i % 2 === 0 ? 1 : -1) * 0.7,
      offset: Math.random() * 10
    };

    orbiters.push(object);
    scene.add(object);
  }
}

// =====================================================
// 11. WEATHER SYSTEM
// =====================================================

function createWeather() {
  const count = 1400;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  weatherMaterial = new THREE.PointsMaterial({
    color: 0xbce7ff,
    size: 0.035,
    transparent: true,
    opacity: 0,
    depthWrite: false
  });

  weatherParticles = new THREE.Points(
    geometry,
    weatherMaterial
  );

  scene.add(weatherParticles);
}

function updateWeather(dt) {
  const positions =
    weatherParticles.geometry.attributes.position;

  const weather = state.weather;

  let fallSpeed = 0;

  if (weather === "rain" || weather === "storm") {
    fallSpeed = weather === "storm" ? 5 : 3;
    weatherMaterial.color.set(0x9bdcff);
    weatherMaterial.size = 0.045;
    weatherMaterial.opacity = 0.8;
  } else if (weather === "snow") {
    fallSpeed = 0.7;
    weatherMaterial.color.set(0xffffff);
    weatherMaterial.size = 0.065;
    weatherMaterial.opacity = 0.95;
  } else if (weather === "fog") {
    weatherMaterial.color.set(0xc6d4e5);
    weatherMaterial.size = 0.09;
    weatherMaterial.opacity = 0.15;
  } else {
    weatherMaterial.opacity = 0;
  }

  for (let i = 0; i < positions.count; i++) {
    let x = positions.getX(i);
    let y = positions.getY(i);
    let z = positions.getZ(i);

    if (weather === "rain" || weather === "storm" || weather === "snow") {
      y -= fallSpeed * dt;

      if (weather === "snow") {
        x += Math.sin(state.elapsed * 2 + i) * dt * 0.25;
      }

      if (y < -6) {
        y = 6;
        x = (Math.random() - 0.5) * 12;
        z = (Math.random() - 0.5) * 12;
      }
    } else if (weather === "fog") {
      x += Math.sin(state.elapsed + i) * dt * 0.1;
    }

    positions.setXYZ(i, x, y, z);
  }

  positions.needsUpdate = true;
}

// =====================================================
// 12. EXPERIMENT SYSTEM
// =====================================================

function applyExperiment(name, announce = true) {
  if (!presets[name]) return;

  state.experiment = name;

  const p = presets[name];

  state.gravity = p.gravity;
  state.weather = p.weather;
  state.time = p.time;
  state.temperature = p.temperature;

  ui.gravity.value = p.gravity;
  ui.weather.value = p.weather;
  ui.time.value = p.time;

  document.querySelectorAll(".experiment").forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.experiment === name
    );
  });

  ui.title.textContent = p.title;
  ui.description.textContent = p.description;

  const colorPresets = {
    normal: 0x438cbb,
    gravity: 0x438cbb,
    storm: 0x51677e,
    night: 0x233c70,
    sunny: 0x68a7c6,
    alien: 0x8c59c8
  };

  planetMaterial.color.set(colorPresets[name]);

  atmosphere.material.uniforms.glowColor.value.set(
    name === "alien" ? 0xbb66ff :
    name === "storm" ? 0x7995b9 :
    name === "night" ? 0x5369ff :
    name === "sunny" ? 0xffb85e :
    0x43baff
  );

  cloudMaterial.opacity =
    name === "storm" ? 0.52 :
    name === "night" ? 0.18 : 0.34;

  if (announce) {
    showToast(`${p.title} activated`);
  }

  updateInterface();
}

// =====================================================
// 13. INTERFACE UPDATES
// =====================================================

function updateInterface() {
  ui.gravityValue.textContent = `${state.gravity}%`;
  ui.gravityStat.textContent =
    `${(9.8 * state.gravity / 100).toFixed(2)} m/s²`;

  ui.timeValue.textContent = formatTime(state.time);

  ui.speedValue.textContent = `${state.speed}×`;

  ui.temperature.textContent =
    `${state.temperature.toFixed(1)}°C`;

  const atmosphereNames = {
    clear: "Normal",
    rain: "Rainy",
    storm: "Stormy",
    snow: "Snow",
    fog: "Foggy"
  };

  ui.atmosphere.textContent =
    atmosphereNames[state.weather];

  ui.gravity.value = state.gravity;
  ui.weather.value = state.weather;
  ui.time.value = state.time;
  ui.speed.value = state.speed;
}

function formatTime(value) {
  const hours = Math.floor(value) % 24;
  const minutes = Math.floor((value % 1) * 60);

  const period = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 || 12;

  return `${displayHour}:${String(minutes).padStart(2, "0")} ${period}`;
}

// =====================================================
// 14. GRAVITY CONTROL
// =====================================================

ui.gravity.addEventListener("input", () => {
  state.gravity = Number(ui.gravity.value);
  state.experiment = "custom";

  ui.title.textContent = "Custom Universe";
  ui.description.textContent =
    "You are changing the physical conditions of this world.";

  updateInterface();
});

// =====================================================
// 15. WEATHER CONTROL
// =====================================================

ui.weather.addEventListener("change", () => {
  state.weather = ui.weather.value;
  state.experiment = "custom";

  ui.title.textContent = "Custom Weather Experiment";
  ui.description.textContent =
    `Atmospheric conditions changed to ${state.weather}.`;

  updateInterface();
});

// =====================================================
// 16. TIME CONTROL
// =====================================================

ui.time.addEventListener("input", () => {
  state.time = Number(ui.time.value);
  state.experiment = "custom";

  updateInterface();
  updateSun();
});

// =====================================================
// 17. SPEED CONTROL
// =====================================================

ui.speed.addEventListener("input", () => {
  state.speed = Number(ui.speed.value);
  updateInterface();
});

// =====================================================
// 18. DAY AND NIGHT
// =====================================================

function updateSun() {
  const angle = (state.time / 24) * Math.PI * 2;

  const x = Math.cos(angle) * 7;
  const y = Math.sin(angle) * 5;
  const z = 4;

  sunLight.position.set(x, y, z);

  const daylight = Math.max(0, Math.sin(angle));

  sunLight.intensity = 0.2 + daylight * 3.4;

  sunLight.color.set(
    daylight > 0.3 ? 0xffe8c0 : 0x728bd9
  );

  scene.background.set(
    daylight < 0.15 ? 0x030716 : 0x080d19
  );

  ui.clock.textContent = formatTime(state.time);
}

// =====================================================
// 19. EXPERIMENT BUTTONS
// =====================================================

document.querySelectorAll(".experiment").forEach(btn => {
  btn.addEventListener("click", () => {
    applyExperiment(btn.dataset.experiment);
  });
});

ui.random.addEventListener("click", () => {
  const options = experimentNames.filter(
    name => name !== state.experiment
  );

  const choice =
    options[Math.floor(Math.random() * options.length)];

  applyExperiment(choice);
});

ui.reset.addEventListener("click", () => {
  applyExperiment("normal");

  state.speed = 1;
  state.elapsed = 0;
  state.paused = false;
  state.autoRotate = true;

  ui.pause.innerHTML = "<span>Ⅱ</span> Pause";
  ui.rotate.innerHTML = "<span>⟳</span> Auto Rotate";

  controls.autoRotate = true;

  updateInterface();
  showToast("World restored to normal");
});

// =====================================================
// 20. AUTO ROTATION
// =====================================================

ui.rotate.addEventListener("click", () => {
  state.autoRotate = !state.autoRotate;
  controls.autoRotate = state.autoRotate;

  ui.rotate.innerHTML = state.autoRotate
    ? "<span>⟳</span> Auto Rotate"
    : "<span>⟳</span> Manual Rotate";
});

// =====================================================
// 21. PAUSE SIMULATION
// =====================================================

ui.pause.addEventListener("click", () => {
  state.paused = !state.paused;

  ui.pause.innerHTML = state.paused
    ? "<span>▶</span> Resume"
    : "<span>Ⅱ</span> Pause";

  ui.status.textContent = state.paused
    ? "SIMULATION PAUSED"
    : "WORLD READY";

  if (state.paused) clock.getDelta();
});

// =====================================================
// 22. SAVE EXPERIMENT
// =====================================================

ui.save.addEventListener("click", () => {
  const data = {
    experiment: state.experiment,
    gravity: state.gravity,
    weather: state.weather,
    time: state.time,
    speed: state.speed,
    temperature: state.temperature,
    savedAt: new Date().toISOString()
  };

  try {
    localStorage.setItem(
      "whatIfWorldLab",
      JSON.stringify(data)
    );

    showToast("Your experiment has been saved!");
  } catch (error) {
    showToast("Unable to save. Check browser storage.");
  }
});

// =====================================================
// 23. SHARE EXPERIMENT
// =====================================================

ui.share.addEventListener("click", async () => {
  const data = {
    experiment: state.experiment,
    gravity: state.gravity,
    weather: state.weather,
    time: state.time,
    speed: state.speed,
    temperature: state.temperature
  };

  const encoded = btoa(
    unescape(
      encodeURIComponent(JSON.stringify(data))
    )
  );

  const shareURL =
    `${location.href.split("#")[0]}#world=${encoded}`;

  const shareText =
    `I created a world in WHAT IF? World Lab!\n` +
    `Gravity: ${state.gravity}%\n` +
    `Weather: ${state.weather}\n` +
    `Explore my experiment: ${shareURL}`;

  try {
    if (navigator.share) {
      await navigator.share({
        title: "My WHAT IF? World",
        text: shareText,
        url: shareURL
      });
    } else {
      await navigator.clipboard.writeText(shareText);
      showToast("Experiment link copied!");
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      try {
        await navigator.clipboard.writeText(shareURL);
        showToast("Link copied!");
      } catch {
        showToast("Unable to copy link. Try HTTPS.");
      }
    }
  }
});

// =====================================================
// 24. LOAD SHARED EXPERIMENT
// =====================================================

function loadSharedExperiment() {
  if (!location.hash.startsWith("#world=")) return;

  try {
    const encoded = location.hash.slice(7);

    const data = JSON.parse(
      decodeURIComponent(
        escape(atob(encoded))
      )
    );

    state.experiment = "custom";
    state.gravity = THREE.MathUtils.clamp(
      Number(data.gravity) || 100, 0, 200
    );

    state.weather = [
      "clear", "rain", "storm", "snow", "fog"
    ].includes(data.weather) ? data.weather : "clear";

    state.time = THREE.MathUtils.clamp(
      Number(data.time) || 12, 0, 24
    );

    state.speed = THREE.MathUtils.clamp(
      Number(data.speed) || 1, 0, 10
    );

    state.temperature = Number(data.temperature) || 22;

    ui.title.textContent = "Shared Custom Universe";
    ui.description.textContent =
      "You are exploring another creator's world.";

    updateInterface();

    showToast("Shared world loaded!");
  } catch (error) {
    showToast("Invalid shared experiment link.");
  }
}

// =====================================================
// 25. FULLSCREEN
// =====================================================

ui.fullscreen.addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch {
    showToast("Fullscreen is not available.");
  }
});

// =====================================================
// 26. HELP MODAL
// =====================================================

ui.help.addEventListener("click", () => {
  ui.modal.classList.remove("hidden");
});

ui.closeHelp.addEventListener("click", () => {
  ui.modal.classList.add("hidden");
});

ui.modal.addEventListener("click", (event) => {
  if (event.target === ui.modal) {
    ui.modal.classList.add("hidden");
  }
});

// =====================================================
// 27. TOAST NOTIFICATIONS
// =====================================================

let toastTimeout;

function showToast(message) {
  ui.toast.textContent = message;
  ui.toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    ui.toast.classList.remove("show");
  }, 2600);
}

// =====================================================
// 28. WEATHER AND LIGHTNING EFFECTS
// =====================================================

function updateLightning(dt) {
  if (state.weather !== "storm") {
    lightningFlash = 0;
    sunLight.intensity = Math.max(0.2, sunLight.intensity);
    return;
  }

  lightningTimer -= dt;

  if (lightningTimer <= 0) {
    lightningTimer = 2 + Math.random() * 6;
    lightningFlash = 0.9;
  }

  if (lightningFlash > 0) {
    lightningFlash -= dt * 3;

    sunLight.intensity =
      3 + Math.max(0, lightningFlash) * 12;
  }
}

// =====================================================
// 29. ANIMATION LOOP
// =====================================================

function animate() {
  animationFrame = requestAnimationFrame(animate);

  const dt = Math.min(clock.getDelta(), 0.05);

  if (!state.paused) {
    state.elapsed += dt;

    // Planet rotation
    planet.rotation.y += dt * 0.045;

    // Cloud movement
    cloudLayer.rotation.y += dt * 0.065;

    // Orbiting objects
    const gravityFactor = Math.sqrt(
      Math.max(state.gravity, 5) / 100
    );

    orbiters.forEach((object, index) => {
      const data = object.userData;

      data.angle +=
        dt * data.speed * gravityFactor;

      const radius =
        data.baseRadius +
        (100 - state.gravity) * 0.003;

      object.position.set(
        Math.cos(data.angle) * radius,
        data.height + Math.sin(state.elapsed * 1.5 + data.offset) * 0.18,
        Math.sin(data.angle) * radius
      );

      object.rotation.x += dt * 0.8;
      object.rotation.y += dt * 1.1;
    });

    // Weather
    updateWeather(dt);

    // World clock
    if (state.speed > 0) {
      state.time = (state.time + dt * state.speed * 0.08) % 24;

      ui.time.value = state.time;
      ui.timeValue.textContent = formatTime(state.time);
    }

    updateSun();
    updateLightning(dt);

    stars.rotation.y += dt * 0.002;

  }

  controls.update();
  renderer.render(scene, camera);
}

// =====================================================
// 30. RESPONSIVE RENDERING
// =====================================================

function resize() {
  if (!renderer || !camera || !ui.container) return;

  const width = ui.container.clientWidth;
  const height = ui.container.clientHeight;

  if (!width || !height) return;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
}

// =====================================================
// 31. RESTORE SAVED EXPERIMENT
// =====================================================

function restoreSavedExperiment() {
  try {
    const saved = localStorage.getItem("whatIfWorldLab");

    if (!saved) return;

    const data = JSON.parse(saved);

    if (presets[data.experiment]) {
      applyExperiment(data.experiment, false);
    }

    state.gravity = THREE.MathUtils.clamp(
      Number(data.gravity) || 100, 0, 200
    );

    state.weather = [
      "clear", "rain", "storm", "snow", "fog"
    ].includes(data.weather) ? data.weather : "clear";

    state.time = THREE.MathUtils.clamp(
      Number(data.time) || 12, 0, 24
    );

    state.speed = THREE.MathUtils.clamp(
      Number(data.speed) || 1, 0, 10
    );

    state.temperature = Number(data.temperature) || 22;

    state.experiment = "custom";

    ui.title.textContent = "Restored Universe";
    ui.description.textContent =
      "Your previously saved experiment has been restored.";

    updateInterface();

  } catch (error) {
    console.warn("Saved experiment could not be restored.", error);
  }
}

// =====================================================
// 32. START APPLICATION
// =====================================================

try {
  init();
  loadSharedExperiment();

  if (!location.hash.startsWith("#world=")) {
    restoreSavedExperiment();
  }

  updateSun();
  updateInterface();

  console.log(
    "%c WHAT IF? — WORLD LAB ",
    "background:#7657dd;color:white;padding:8px;font-weight:bold;"
  );

  console.log(
    "Created by Bidyut Kalita | bidyutscreations"
  );

} catch (error) {
  console.error("World Lab initialization failed:", error);

  ui.loading.innerHTML = `
    <strong>Unable to create your universe.</strong>
    <span>Please check your internet connection and reload.</span>
  `;

  ui.status.textContent = "SIMULATION ERROR";
}
