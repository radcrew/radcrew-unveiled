import * as THREE from "three";
import dayMapUrl from "@/assets/globe/earth-day.webp";
import nightMapUrl from "@/assets/globe/earth-night.webp";

/*
 * The careers globe, drawn with three.js. Loaded on demand by `Globe.tsx`, so
 * three.js never ships in the main bundle.
 *
 * Textures are NASA Earth Observatory imagery, which is public domain: Blue
 * Marble Next Generation (July 2004) for the day side and Black Marble 2016 for
 * the city lights on the night side.
 *
 * The routes and their labels are illustrative. They stand for remote senior
 * teams shipping across time zones, and are not office or client locations.
 */

type LatLng = [number, number];

const HUBS = {
  sanFrancisco: [37.77, -122.42],
  toronto: [43.65, -79.38],
  newYork: [40.71, -74.01],
  saoPaulo: [-23.55, -46.63],
  lisbon: [38.72, -9.14],
  london: [51.51, -0.13],
  berlin: [52.52, 13.4],
  lagos: [6.52, 3.38],
  nairobi: [-1.29, 36.82],
  dubai: [25.2, 55.27],
  bangalore: [12.97, 77.59],
  singapore: [1.35, 103.82],
  tokyo: [35.68, 139.69],
  sydney: [-33.87, 151.21],
} satisfies Record<string, LatLng>;

type Hub = keyof typeof HUBS;

/** Each pulse carries one stage of the work, from first prototype to production at scale. */
const ROUTES: { from: Hub; to: Hub; area: string; stage: string }[] = [
  { from: "london", to: "newYork", area: "AI", stage: "Prototype" },
  { from: "berlin", to: "singapore", area: "Web3", stage: "Audit" },
  { from: "lisbon", to: "saoPaulo", area: "Product", stage: "Launch" },
  { from: "toronto", to: "berlin", area: "Data", stage: "Pipeline" },
  { from: "dubai", to: "bangalore", area: "AI", stage: "Production" },
  { from: "sanFrancisco", to: "tokyo", area: "Web3", stage: "Mainnet" },
  { from: "newYork", to: "lagos", area: "Mobile", stage: "Release" },
  { from: "singapore", to: "sydney", area: "Platform", stage: "Scale" },
  { from: "nairobi", to: "london", area: "Security", stage: "Review" },
];

const RADIUS = 1;
const CAMERA_DISTANCE = 5.4;
/** Seconds for one pulse to cross its arc and rest before the next lap. */
const CYCLE_SECONDS = 9;
/** Where in a lap the pulse head reaches the far end (see the arc shader). */
const ARRIVAL = 0.8125;
/** How long, as a share of a lap, the landing ripple and label stay up. */
const LANDING = 0.26;
const AUTO_SPIN = 0.06; // radians per second
const START_TILT = 0.32;

// Colours as sRGB triples: the custom shaders write straight to the screen.
const COBALT = new THREE.Vector3(0.36, 0.5, 1.0);
const COBALT_LIGHT = new THREE.Vector3(0.6, 0.7, 1.0);
/** Low in the west and behind the globe, so the visible face is mostly night. */
const SUN = new THREE.Vector3(1, 0.3, -0.6).normalize();

/** Latitude and longitude to a point on the sphere, matching three's sphere UVs. */
const toVector = ([lat, lng]: LatLng, radius = RADIUS) => {
  const latitude = THREE.MathUtils.degToRad(lat);
  const phi = THREE.MathUtils.degToRad(lng + 180);
  return new THREE.Vector3(
    -Math.cos(phi) * Math.cos(latitude),
    Math.sin(latitude),
    Math.sin(phi) * Math.cos(latitude),
  ).multiplyScalar(radius);
};

/** Spin that brings a longitude to face the camera. */
const spinFacing = (lng: number) => Math.PI / 2 - THREE.MathUtils.degToRad(lng + 180);

/** A great-circle arc that lifts higher the farther apart its ends are. */
const arcCurve = (a: THREE.Vector3, b: THREE.Vector3) => {
  const lift = 0.05 + a.angleTo(b) * 0.12;
  const turn = new THREE.Quaternion().setFromUnitVectors(a.clone().normalize(), b.clone().normalize());
  const step = new THREE.Quaternion();
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= 64; i++) {
    const t = i / 64;
    step.slerpQuaternions(new THREE.Quaternion(), turn, t);
    points.push(a.clone().normalize().applyQuaternion(step).multiplyScalar(RADIUS * (1 + lift * Math.sin(Math.PI * t))));
  }
  return new THREE.CatmullRomCurve3(points);
};

const earthVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const earthFragment = /* glsl */ `
  uniform sampler2D dayMap;
  uniform sampler2D nightMap;
  uniform vec3 sunDirection;
  uniform vec3 rimColor;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewDir);
    vec3 day = texture2D(dayMap, vUv).rgb;
    vec3 night = texture2D(nightMap, vUv).rgb;
    float light = dot(n, sunDirection);
    float dayAmount = smoothstep(-0.08, 0.32, light);

    vec3 dayColor = day * (0.2 + 0.95 * max(light, 0.0));
    // Blue Marble's oceans are the only blue-dominant pixels, so they double as a water mask for the sun glint.
    float ocean = smoothstep(0.03, 0.15, day.b - max(day.r, day.g));
    vec3 halfway = normalize(sunDirection + v);
    dayColor += vec3(0.95, 0.97, 1.0) * pow(max(dot(n, halfway), 0.0), 60.0) * ocean * 0.4;

    vec3 cities = pow(night, vec3(1.7)) * vec3(1.9, 1.45, 0.95);
    vec3 nightColor = night * 0.22 + cities;
    vec3 color = mix(nightColor, dayColor, dayAmount);

    // A warm band where day turns to night.
    float dusk = smoothstep(-0.05, 0.12, light) * (1.0 - smoothstep(0.12, 0.38, light));
    color += vec3(1.0, 0.5, 0.25) * dusk * 0.1;

    float rim = pow(1.0 - max(dot(n, v), 0.0), 2.4);
    color += rimColor * rim * 0.4;
    gl_FragColor = vec4(color, 1.0);
  }
`;

const atmosphereVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

// Drawn on the inside of a slightly larger sphere: brightest at the planet's
// edge, fading to nothing at the outer shell.
const atmosphereFragment = /* glsl */ `
  uniform vec3 glowColor;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float depth = clamp(-dot(vNormal, vView) / 0.46, 0.0, 1.0);
    float glow = pow(depth, 2.8) * 0.75;
    gl_FragColor = vec4(glowColor * glow, glow);
  }
`;

const arcVertex = /* glsl */ `
  varying float vAlong;
  void main() {
    vAlong = uv.x;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// The head runs from -0.3 to 1.3 over a lap, so it rests off the arc for a
// moment between passes. It crosses the far end when the lap is at ARRIVAL.
const arcFragment = /* glsl */ `
  uniform float laps;
  uniform float offset;
  uniform float still;
  uniform vec3 color;
  varying float vAlong;
  void main() {
    float head = fract(laps + offset) * 1.6 - 0.3;
    float behind = head - vAlong;
    float trail = step(0.0, behind) * (1.0 - smoothstep(0.0, 0.32, behind));
    float glow = trail * trail * (1.0 - still);
    float alpha = mix(0.26, 0.42, still) + glow;
    vec3 tint = mix(color, vec3(1.0), glow * 0.75);
    gl_FragColor = vec4(tint * alpha, alpha);
  }
`;

const rippleVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const rippleFragment = /* glsl */ `
  uniform float progress;
  uniform vec3 color;
  varying vec2 vUv;
  float ring(float r, float p) {
    return smoothstep(p - 0.16, p, r) * (1.0 - smoothstep(p, p + 0.05, r));
  }
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    float waves = ring(r, progress) + ring(r, progress * 0.6) * 0.6;
    float alpha = waves * (1.0 - progress);
    gl_FragColor = vec4(color * alpha, alpha);
  }
`;

const glowPointVertex = /* glsl */ `
  attribute float scale;
  attribute float phase;
  uniform float size;
  uniform float pixelRatio;
  uniform float time;
  uniform float twinkle;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vAlpha = mix(1.0, 0.55 + 0.45 * sin(time * 1.7 + phase), twinkle);
    gl_PointSize = size * scale * pixelRatio * (CAMERA_DISTANCE / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`.replace("CAMERA_DISTANCE", CAMERA_DISTANCE.toFixed(1));

const glowPointFragment = /* glsl */ `
  uniform vec3 color;
  uniform float opacity;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float alpha = pow(smoothstep(0.5, 0.0, d), 1.8) * opacity * vAlpha;
    gl_FragColor = vec4(color * alpha, alpha);
  }
`;

const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending } as const;

type PointsOptions = { size: number; color: THREE.Vector3; opacity?: number; twinkle?: boolean };

const glowPoints = (positions: THREE.Vector3[], pixelRatio: number, time: { value: number }, options: PointsOptions) => {
  const geometry = new THREE.BufferGeometry().setFromPoints(positions);
  geometry.setAttribute("scale", new THREE.Float32BufferAttribute(positions.map(() => 0.6 + Math.random() * 0.8), 1));
  geometry.setAttribute("phase", new THREE.Float32BufferAttribute(positions.map(() => Math.random() * Math.PI * 2), 1));
  const material = new THREE.ShaderMaterial({
    uniforms: {
      size: { value: options.size },
      pixelRatio: { value: pixelRatio },
      color: { value: options.color },
      opacity: { value: options.opacity ?? 1 },
      twinkle: { value: options.twinkle ? 1 : 0 },
      time,
    },
    vertexShader: glowPointVertex,
    fragmentShader: glowPointFragment,
    ...additive,
  });
  return new THREE.Points(geometry, material);
};

const labelClassName =
  "pointer-events-none absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-[rgb(12_14_18/0.7)] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.6)] backdrop-blur-md will-change-transform";

type MountOptions = { reducedMotion: boolean };

/**
 * Builds the globe inside `host` and returns a function that tears it down.
 * Throws when WebGL is unavailable; the caller treats that as "no globe".
 */
export const mountGlobe = (host: HTMLElement, { reducedMotion }: MountOptions) => {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0);

  const canvas = renderer.domElement;
  canvas.className = "absolute inset-0 h-full w-full cursor-grab opacity-0 transition-opacity duration-1000 active:cursor-grabbing";
  // Fades the starfield and the far side of the orbit ring into the panel.
  const mask = "radial-gradient(circle at center, #000 58%, transparent 71%)";
  canvas.style.maskImage = mask;
  canvas.style.setProperty("-webkit-mask-image", mask);
  canvas.style.touchAction = "pan-y";
  host.appendChild(canvas);

  const labelLayer = document.createElement("div");
  labelLayer.className = "pointer-events-none absolute inset-0";
  host.appendChild(labelLayer);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, CAMERA_DISTANCE);

  const time = { value: 0 };
  const laps = { value: 0 };

  // Everything fixed to the planet turns with this group.
  const planet = new THREE.Group();
  planet.rotation.set(START_TILT, spinFacing(-20), 0);
  scene.add(planet);

  const loader = new THREE.TextureLoader();
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  let loaded = 0;
  const textures = [dayMapUrl, nightMapUrl].map((url) => {
    const texture = loader.load(url, () => {
      loaded += 1;
      if (loaded === textures.length) {
        canvas.style.opacity = "1";
        render();
      }
    });
    texture.anisotropy = anisotropy;
    return texture;
  });

  planet.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS, 128, 128),
      new THREE.ShaderMaterial({
        uniforms: {
          dayMap: { value: textures[0] },
          nightMap: { value: textures[1] },
          sunDirection: { value: SUN },
          rimColor: { value: COBALT },
        },
        vertexShader: earthVertex,
        fragmentShader: earthFragment,
      }),
    ),
  );

  scene.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS * 1.13, 96, 96),
      new THREE.ShaderMaterial({
        uniforms: { glowColor: { value: COBALT } },
        vertexShader: atmosphereVertex,
        fragmentShader: atmosphereFragment,
        side: THREE.BackSide,
        ...additive,
      }),
    ),
  );

  // City beacons: a dot on the surface and a short beam of light above it.
  const hubPoints = Object.values(HUBS).map((hub) => toVector(hub, RADIUS * 1.006));
  planet.add(glowPoints(hubPoints, pixelRatio, time, { size: 9, color: COBALT_LIGHT }));
  const beamGeometry = new THREE.BufferGeometry().setFromPoints(
    Object.values(HUBS).flatMap((hub) => [toVector(hub, RADIUS * 1.004), toVector(hub, RADIUS * 1.07)]),
  );
  beamGeometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(Object.values(HUBS).flatMap(() => [0.55, 0.65, 1, 0, 0, 0]), 3),
  );
  planet.add(new THREE.LineSegments(beamGeometry, new THREE.LineBasicMaterial({ vertexColors: true, ...additive })));

  const routes = ROUTES.map((route, index) => {
    const start = toVector(HUBS[route.from]);
    const end = toVector(HUBS[route.to]);
    const offset = index / ROUTES.length;

    planet.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(arcCurve(start, end), 96, 0.0042, 6, false),
        new THREE.ShaderMaterial({
          uniforms: { laps, offset: { value: offset }, still: { value: reducedMotion ? 1 : 0 }, color: { value: COBALT } },
          vertexShader: arcVertex,
          fragmentShader: arcFragment,
          ...additive,
        }),
      ),
    );

    const ripple = new THREE.Mesh(
      new THREE.PlaneGeometry(0.18, 0.18),
      new THREE.ShaderMaterial({
        uniforms: { progress: { value: 1 }, color: { value: COBALT_LIGHT } },
        vertexShader: rippleVertex,
        fragmentShader: rippleFragment,
        ...additive,
      }),
    );
    ripple.position.copy(end).multiplyScalar(1.006);
    ripple.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), end.clone().normalize());
    planet.add(ripple);

    const label = document.createElement("div");
    label.className = labelClassName;
    label.innerHTML = `<span class="h-1.5 w-1.5 rounded-full bg-[#8AA4FF]"></span><span class="text-white/60"></span><span></span>`;
    label.children[1].textContent = route.area;
    label.children[2].textContent = route.stage;
    labelLayer.appendChild(label);

    return { end, offset, ripple, label };
  });

  // A tilted orbit with a few nodes riding it: a distributed network around the work.
  const orbit = new THREE.Group();
  orbit.rotation.set(1.18, 0, 0.42);
  scene.add(orbit);
  const ringPoints = Array.from({ length: 181 }, (_, i) => {
    const angle = (i / 180) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(angle) * 1.3, Math.sin(angle) * 1.3, 0);
  });
  const ring = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(ringPoints),
    new THREE.LineDashedMaterial({ color: "#8AA4FF", dashSize: 0.025, gapSize: 0.045, transparent: true, opacity: 0.4 }),
  );
  ring.computeLineDistances();
  orbit.add(ring);
  const nodeAngles = [0, 2.2, 4.1];
  const nodes = glowPoints(
    nodeAngles.map(() => new THREE.Vector3()),
    pixelRatio,
    time,
    { size: 16, color: COBALT_LIGHT },
  );
  orbit.add(nodes);

  // Stars behind the globe.
  const stars = Array.from({ length: 260 }, () => {
    const direction = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, -Math.random()).normalize();
    return direction.multiplyScalar(9 + Math.random() * 4);
  });
  scene.add(glowPoints(stars, pixelRatio, time, { size: 3.2, color: new THREE.Vector3(0.85, 0.88, 1), opacity: 0.7, twinkle: !reducedMotion }));

  // Drag to spin, with momentum that hands back to the slow auto-spin.
  const drag = { active: false, x: 0, y: 0, velocity: 0 };
  const onPointerDown = (event: PointerEvent) => {
    drag.active = true;
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.velocity = 0;
    canvas.setPointerCapture(event.pointerId);
    start();
  };
  const onPointerMove = (event: PointerEvent) => {
    if (!drag.active) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.velocity = dx * 0.006;
    planet.rotation.y += drag.velocity;
    planet.rotation.x = THREE.MathUtils.clamp(planet.rotation.x + dy * 0.004, 0, 0.75);
  };
  const onPointerUp = () => {
    drag.active = false;
  };
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);

  const size = { width: 0, height: 0 };
  const resize = () => {
    size.width = host.clientWidth;
    size.height = host.clientHeight;
    if (!size.width || !size.height) return;
    renderer.setSize(size.width, size.height, false);
    camera.aspect = size.width / size.height;
    camera.updateProjectionMatrix();
    render();
  };

  const world = new THREE.Vector3();
  const toCamera = new THREE.Vector3();

  const placeLabels = () => {
    planet.updateMatrixWorld();
    for (const route of routes) {
      const since = (((laps.value + route.offset - ARRIVAL) % 1) + 1) % 1;
      const landing = !reducedMotion && since < LANDING;
      const progress = landing ? since / LANDING : 1;
      (route.ripple.material as THREE.ShaderMaterial).uniforms.progress.value = progress;

      world.copy(route.end).applyMatrix4(planet.matrixWorld);
      toCamera.copy(camera.position).sub(world).normalize();
      const facing = THREE.MathUtils.smoothstep(world.clone().normalize().dot(toCamera), 0.15, 0.4);
      const shown = landing ? Math.min(1, progress / 0.12, (1 - progress) / 0.2) : 0;
      const opacity = shown * facing;
      route.label.style.opacity = opacity.toFixed(3);
      if (opacity > 0) {
        const screen = world.clone().project(camera);
        const x = ((screen.x + 1) / 2) * size.width;
        const y = ((1 - screen.y) / 2) * size.height;
        route.label.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -150%)`;
      }
    }
  };

  const render = () => {
    placeLabels();
    const positions = nodes.geometry.getAttribute("position") as THREE.BufferAttribute;
    nodeAngles.forEach((angle, index) => {
      const a = angle + time.value * (0.22 + index * 0.05);
      positions.setXYZ(index, Math.cos(a) * 1.3, Math.sin(a) * 1.3, 0);
    });
    positions.needsUpdate = true;
    renderer.render(scene, camera);
  };

  let frame = 0;
  let onScreen = false;
  let visible = false;
  let last = 0;

  const loop = (now: number) => {
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    if (!reducedMotion) {
      time.value += dt;
      laps.value += dt / CYCLE_SECONDS;
    }
    if (!drag.active) {
      drag.velocity *= 0.94;
      planet.rotation.y += drag.velocity + (reducedMotion ? 0 : AUTO_SPIN * dt);
    }
    render();
    const settling = drag.active || Math.abs(drag.velocity) > 0.0005;
    frame = visible && (!reducedMotion || settling) ? requestAnimationFrame(loop) : 0;
    if (!frame) last = 0;
  };

  function start() {
    if (!frame && visible) frame = requestAnimationFrame(loop);
  }

  // Runs only while the globe is on screen and the tab is in front.
  const updateVisibility = () => {
    visible = onScreen && !document.hidden;
    if (visible && !reducedMotion) start();
  };
  const watch = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    updateVisibility();
  });
  watch.observe(host);
  const onVisibility = updateVisibility;
  document.addEventListener("visibilitychange", onVisibility);

  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  return () => {
    cancelAnimationFrame(frame);
    watch.disconnect();
    observer.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    canvas.removeEventListener("pointerdown", onPointerDown);
    canvas.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("pointerup", onPointerUp);
    canvas.removeEventListener("pointercancel", onPointerUp);
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.Line) {
        object.geometry.dispose();
        (object.material as THREE.Material).dispose();
      }
    });
    textures.forEach((texture) => texture.dispose());
    renderer.dispose();
    canvas.remove();
    labelLayer.remove();
  };
};
