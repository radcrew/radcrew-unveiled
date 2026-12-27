import * as THREE from "three";
import { stackLayers } from "./stack-layers";

/**
 * The hero's 3D scene: the layers of a product (cloud, chain, AI, the app on
 * top) as glass plates pulled apart into an exploded stack. Loaded on demand by
 * `StackScene.tsx`, so three.js never ships in the main bundle.
 *
 * Each plate is a dark extruded slab with a glowing line drawing on its top
 * face, painted once into a canvas texture. Light pulses climb the corners
 * between the plates. Visitors drag to turn the stack and click a plate to lift
 * it; the hero's layer buttons do the same through `setActive`.
 *
 * Under reduced motion nothing drifts or floats: the stack is drawn once, and
 * again only while it is dragged or a plate settles after being chosen.
 */

type Options = {
  reducedMotion: boolean;
  onFirstFrame?: () => void;
  /** A plate was clicked: its index, or null when the active one was clicked again. */
  onSelect?: (index: number | null) => void;
};

export type StackSceneHandle = {
  setActive: (index: number | null) => void;
  destroy: () => void;
};

const PLATE_W = 3.2;
const PLATE_D = 2.0;
const PLATE_H = 0.07;
const GAP = 0.64;
const BASE_ROT_Y = -0.55;
const TEX_W = 1024;
const TEX_H = 640;

const rgba = (hex: string, alpha: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

const roundRectPath = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

const glow = (ctx: CanvasRenderingContext2D, color: string, blur: number) => {
  ctx.shadowColor = color;
  ctx.shadowBlur = blur;
};

/* ---------- The line drawings on each plate ---------- */

const drawProduct = (ctx: CanvasRenderingContext2D, c: string) => {
  ctx.strokeStyle = rgba(c, 0.9);
  ctx.lineWidth = 4;
  glow(ctx, c, 14);
  // A browser window with a sidebar, three stat cards and a rising chart.
  roundRectPath(ctx, 80, 80, 560, 410, 22);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(80, 132);
  ctx.lineTo(640, 132);
  ctx.moveTo(200, 132);
  ctx.lineTo(200, 490);
  ctx.stroke();
  ctx.fillStyle = rgba(c, 0.9);
  [112, 138, 164].forEach((x) => {
    ctx.beginPath();
    ctx.arc(x, 106, 7, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.lineWidth = 3;
  ctx.strokeStyle = rgba(c, 0.55);
  [176, 216, 256, 296].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(110, y);
    ctx.lineTo(172, y);
    ctx.stroke();
  });
  [230, 365, 500].forEach((x) => {
    roundRectPath(ctx, x, 158, 112, 44, 10);
    ctx.stroke();
  });
  const points: [number, number][] = [
    [232, 446],
    [292, 402],
    [352, 420],
    [412, 336],
    [472, 356],
    [532, 270],
    [608, 290],
  ];
  const area = ctx.createLinearGradient(0, 260, 0, 470);
  area.addColorStop(0, rgba(c, 0.32));
  area.addColorStop(1, rgba(c, 0));
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.lineTo(608, 470);
  ctx.lineTo(232, 470);
  ctx.closePath();
  ctx.fillStyle = area;
  ctx.shadowBlur = 0;
  ctx.fill();
  glow(ctx, c, 18);
  ctx.strokeStyle = rgba(c, 1);
  ctx.lineWidth = 5;
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();

  // A phone beside it: avatar, message lines and a button.
  ctx.lineWidth = 4;
  ctx.strokeStyle = rgba(c, 0.9);
  roundRectPath(ctx, 704, 62, 236, 476, 38);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(792, 88);
  ctx.lineTo(852, 88);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(762, 150, 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.strokeStyle = rgba(c, 0.55);
  [
    [800, 142, 900],
    [800, 162, 870],
    [736, 222, 908],
    [736, 246, 880],
    [736, 270, 900],
  ].forEach(([x1, y, x2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.stroke();
  });
  roundRectPath(ctx, 736, 306, 172, 96, 14);
  ctx.stroke();
  ctx.fillStyle = rgba(c, 0.35);
  roundRectPath(ctx, 736, 444, 172, 52, 26);
  ctx.fill();
};

const drawAi = (ctx: CanvasRenderingContext2D, c: string) => {
  // A small network converging on one agent node in the middle.
  const columns: number[][] = [
    [180, 320, 460],
    [130, 250, 390, 510],
    [320],
    [130, 250, 390, 510],
    [210, 430],
  ];
  const xs = [150, 330, 512, 694, 874];
  const nodes = columns.map((ys, col) => ys.map((y) => [xs[col], y] as const));
  ctx.lineWidth = 2;
  ctx.strokeStyle = rgba(c, 0.3);
  glow(ctx, c, 6);
  for (let col = 0; col < nodes.length - 1; col += 1) {
    nodes[col].forEach(([x1, y1]) =>
      nodes[col + 1].forEach(([x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }),
    );
  }
  glow(ctx, c, 22);
  nodes.flat().forEach(([x, y]) => {
    if (x === 512) return;
    ctx.fillStyle = rgba(c, 0.95);
    ctx.beginPath();
    ctx.arc(x, y, 13, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.lineWidth = 5;
  ctx.strokeStyle = rgba(c, 1);
  [48, 74].forEach((r, i) => {
    ctx.globalAlpha = i ? 0.45 : 1;
    ctx.beginPath();
    ctx.arc(512, 320, r, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;
  ctx.fillStyle = rgba(c, 0.9);
  ctx.beginPath();
  ctx.arc(512, 320, 22, 0, Math.PI * 2);
  ctx.fill();
};

const drawChain = (ctx: CanvasRenderingContext2D, c: string) => {
  // Five linked blocks, each with a few lines of "hash".
  const blocks = [0, 1, 2, 3, 4].map((i) => [96 + i * 172, 170 + (i % 2) * 120] as const);
  ctx.lineWidth = 6;
  ctx.strokeStyle = rgba(c, 0.6);
  glow(ctx, c, 12);
  for (let i = 0; i < blocks.length - 1; i += 1) {
    ctx.beginPath();
    ctx.moveTo(blocks[i][0] + 120, blocks[i][1] + 60);
    ctx.lineTo(blocks[i + 1][0], blocks[i + 1][1] + 60);
    ctx.stroke();
  }
  blocks.forEach(([x, y], i) => {
    ctx.lineWidth = 5;
    ctx.strokeStyle = rgba(c, 1);
    glow(ctx, c, 22);
    roundRectPath(ctx, x, y, 120, 120, 16);
    ctx.stroke();
    ctx.fillStyle = rgba(c, i === 4 ? 0.4 : 0.12);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = rgba(c, 0.65);
    glow(ctx, c, 0);
    [34, 58, 82].forEach((dy, j) => {
      ctx.beginPath();
      ctx.moveTo(x + 22, y + dy);
      ctx.lineTo(x + 98 - j * 18, y + dy);
      ctx.stroke();
    });
  });
};

const drawCloud = (ctx: CanvasRenderingContext2D, c: string) => {
  // Four server racks on one bus.
  for (let r = 0; r < 4; r += 1) {
    const x = 122 + r * 206;
    ctx.lineWidth = 4;
    ctx.strokeStyle = rgba(c, 0.9);
    glow(ctx, c, 14);
    roundRectPath(ctx, x, 86, 160, 372, 14);
    ctx.stroke();
    for (let s = 0; s < 6; s += 1) {
      const y = 104 + s * 58;
      ctx.lineWidth = 3;
      ctx.strokeStyle = rgba(c, 0.5);
      glow(ctx, c, 0);
      roundRectPath(ctx, x + 16, y, 128, 42, 8);
      ctx.stroke();
      const lit = (r * 6 + s) % 3 !== 1;
      ctx.fillStyle = rgba(c, lit ? 1 : 0.3);
      glow(ctx, c, lit ? 16 : 0);
      ctx.beginPath();
      ctx.arc(x + 124, y + 21, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.lineWidth = 4;
    ctx.strokeStyle = rgba(c, 0.7);
    glow(ctx, c, 10);
    ctx.beginPath();
    ctx.moveTo(x + 80, 458);
    ctx.lineTo(x + 80, 520);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(150, 520);
  ctx.lineTo(926, 520);
  ctx.stroke();
};

const painters = { product: drawProduct, ai: drawAi, chain: drawChain, cloud: drawCloud };

const paintPlate = (index: number) => {
  const layer = stackLayers[index];
  const canvas = document.createElement("canvas");
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  const ctx = canvas.getContext("2d")!;
  const c = layer.color;

  // A faint tint and an engineering grid, then the lit rim.
  roundRectPath(ctx, 10, 10, TEX_W - 20, TEX_H - 20, 58);
  ctx.fillStyle = rgba(c, 0.06);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = rgba(c, 0.07);
  ctx.lineWidth = 1.5;
  for (let x = 64; x < TEX_W; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, TEX_H);
    ctx.stroke();
  }
  for (let y = 64; y < TEX_H; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(TEX_W, y);
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  painters[layer.key](ctx, c);
  ctx.restore();

  ctx.lineWidth = 5;
  ctx.strokeStyle = rgba(c, 0.95);
  glow(ctx, c, 28);
  roundRectPath(ctx, 12, 12, TEX_W - 24, TEX_H - 24, 56);
  ctx.stroke();

  ctx.shadowBlur = 0;
  ctx.fillStyle = rgba(c, 0.85);
  ctx.font = "500 28px 'Geist Mono', ui-monospace, monospace";
  ctx.fillText(`0${index + 1}  ${layer.label.toUpperCase()}`, 64, TEX_H - 52);
  return canvas;
};

const paintGlow = () => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.35, "rgba(255,255,255,0.35)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  return canvas;
};

const roundedRectShape = (w: number, h: number, r: number) => {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
};

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

export const mountStackScene = (host: HTMLElement, { reducedMotion, onFirstFrame, onSelect }: Options): StackSceneHandle => {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab;";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const cameraDir = new THREE.Vector3(6.2, 4.9, 7.4).normalize();
  const target = new THREE.Vector3(0, 0.05, 0);

  scene.add(new THREE.AmbientLight(0x8a9cff, 0.7));
  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(4, 8, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x6b88ff, 1.4);
  rim.position.set(-6, -2, -4);
  scene.add(rim);

  const stack = new THREE.Group();
  stack.rotation.y = BASE_ROT_Y;
  scene.add(stack);

  const disposables: { dispose: () => void }[] = [];
  const slabGeometry = new THREE.ExtrudeGeometry(roundedRectShape(PLATE_W, PLATE_D, 0.18), {
    depth: PLATE_H,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 10,
  });
  slabGeometry.rotateX(-Math.PI / 2);
  const faceGeometry = new THREE.PlaneGeometry(PLATE_W, PLATE_D);
  faceGeometry.rotateX(-Math.PI / 2);
  disposables.push(slabGeometry, faceGeometry);

  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
  const plates = stackLayers.map((layer, index) => {
    const group = new THREE.Group();
    const slabMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0b1230,
      metalness: 0.25,
      roughness: 0.35,
      clearcoat: 1,
      clearcoatRoughness: 0.25,
      transparent: true,
      opacity: 0.8,
      emissive: new THREE.Color(layer.color),
      emissiveIntensity: 0.05,
    });
    const slab = new THREE.Mesh(slabGeometry, slabMaterial);
    slab.userData.index = index;

    const texture = new THREE.CanvasTexture(paintPlate(index));
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = maxAnisotropy;
    const faceMaterial = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const face = new THREE.Mesh(faceGeometry, faceMaterial);
    face.position.y = PLATE_H + 0.03;
    face.userData.index = index;

    group.add(slab, face);
    stack.add(group);
    disposables.push(slabMaterial, faceMaterial, texture);
    return { group, slab, face, slabMaterial, faceMaterial, lift: 0, opacity: 0.9 };
  });
  const pickables = plates.flatMap((plate) => [plate.slab, plate.face]);

  // Corner rails from the bottom plate to the top one, with pulses climbing them.
  const corners: [number, number][] = [
    [PLATE_W / 2 - 0.32, PLATE_D / 2 - 0.3],
    [-PLATE_W / 2 + 0.32, PLATE_D / 2 - 0.3],
    [PLATE_W / 2 - 0.32, -PLATE_D / 2 + 0.3],
    [-PLATE_W / 2 + 0.32, -PLATE_D / 2 + 0.3],
  ];
  const railGeometry = new THREE.BufferGeometry();
  railGeometry.setAttribute("position", new THREE.Float32BufferAttribute(new Array(corners.length * 6).fill(0), 3));
  const railMaterial = new THREE.LineBasicMaterial({ color: 0x9db2ff, transparent: true, opacity: 0.22 });
  const rails = new THREE.LineSegments(railGeometry, railMaterial);
  stack.add(rails);
  disposables.push(railGeometry, railMaterial);

  const glowTexture = new THREE.CanvasTexture(paintGlow());
  disposables.push(glowTexture);
  const pulses = corners.flatMap((corner, i) =>
    [0, 0.5].map((phase) => {
      const material = new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0xb4c4ff,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(material);
      sprite.scale.setScalar(0.22);
      stack.add(sprite);
      disposables.push(material);
      return { sprite, material, corner, phase: phase + i * 0.17 };
    }),
  );

  // A pool of light under the stack, and dust drifting up through it.
  const poolMaterial = new THREE.MeshBasicMaterial({
    map: glowTexture,
    color: 0x4a63ff,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const poolGeometry = new THREE.PlaneGeometry(7, 5);
  poolGeometry.rotateX(-Math.PI / 2);
  const pool = new THREE.Mesh(poolGeometry, poolMaterial);
  pool.position.y = -1.7 * GAP;
  stack.add(pool);
  disposables.push(poolMaterial, poolGeometry);

  const DUST = 140;
  const dustPositions = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i += 1) {
    dustPositions[i * 3] = (Math.random() - 0.5) * 7;
    dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
    dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 5;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
  const dustMaterial = new THREE.PointsMaterial({
    color: 0x9db2ff,
    size: 0.035,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  scene.add(dust);
  disposables.push(dustGeometry, dustMaterial);

  /* ---------- State ---------- */

  let active: number | null = null;
  let hovered: number | null = null;
  let time = reducedMotion ? 10 : 0;
  let spread = reducedMotion ? 1 : 0;
  let rotX = 0;
  let velY = 0;
  let lastInteraction = -Infinity;
  let dragging = false;
  let dragStart = { x: 0, y: 0 };
  let dragLast = { x: 0, y: 0 };
  let visible = true;
  let pageVisible = document.visibilityState !== "hidden";
  let frame = 0;
  let last = 0;
  let firstFrameSent = false;
  let destroyed = false;

  const resize = () => {
    const width = host.clientWidth || 1;
    const height = host.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Pull back on narrow frames so the whole stack stays in view.
    const distance = 8.4 * Math.max(1, 1 / camera.aspect);
    camera.position.copy(cameraDir).multiplyScalar(distance).add(target);
    camera.lookAt(target);
    camera.updateProjectionMatrix();
    wake();
  };

  /** Moves everything one step toward where it should be; true while anything is still moving. */
  const step = (dt: number) => {
    let moving = false;
    const settle = (k: number) => 1 - Math.exp(-dt * k);

    if (spread < 1) {
      spread = Math.min(1, spread + dt / 1.8);
      moving = true;
    }
    const spreadEased = easeOutCubic(spread);

    plates.forEach((plate, index) => {
      // The chosen plate rises and everything above it rises further, so it
      // gets clear space on both sides instead of running into its neighbour.
      const liftTarget =
        active === null
          ? hovered === index
            ? 0.1
            : 0
          : index < active
            ? 0.62
            : index === active
              ? 0.3
              : 0;
      const opacityTarget = active === null ? 0.9 : active === index ? 1 : 0.32;
      plate.lift += (liftTarget - plate.lift) * settle(9);
      plate.opacity += (opacityTarget - plate.opacity) * settle(9);
      if (Math.abs(liftTarget - plate.lift) > 0.001 || Math.abs(opacityTarget - plate.opacity) > 0.002) moving = true;
      const float = reducedMotion ? 0 : Math.sin(time * 0.9 + index * 1.1) * 0.035;
      plate.group.position.y = (1.5 - index) * GAP * spreadEased + plate.lift + float;
      plate.faceMaterial.opacity = plate.opacity;
      plate.slabMaterial.opacity = 0.55 + plate.opacity * 0.3;
      plate.slabMaterial.emissiveIntensity = active === index ? 0.14 : 0.05;
    });

    // Rails run from the bottom plate's face to the underside of the top one.
    const bottom = plates[plates.length - 1].group.position.y + PLATE_H;
    const top = plates[0].group.position.y;
    const rail = railGeometry.getAttribute("position") as THREE.BufferAttribute;
    corners.forEach(([x, z], i) => {
      rail.setXYZ(i * 2, x, bottom, z);
      rail.setXYZ(i * 2 + 1, x, top, z);
    });
    rail.needsUpdate = true;
    pulses.forEach(({ sprite, material, corner, phase }) => {
      const u = reducedMotion ? phase % 1 : (time * 0.28 + phase) % 1;
      sprite.position.set(corner[0], bottom + (top - bottom) * u, corner[1]);
      material.opacity = Math.sin(u * Math.PI) * 0.9;
    });

    if (!dragging) {
      stack.rotation.y += velY * dt;
      velY *= Math.exp(-dt * 3.5);
      if (Math.abs(velY) > 0.002) moving = true;
      if (!reducedMotion && time - lastInteraction > 2.5) {
        const drift = BASE_ROT_Y + Math.sin(time * 0.16) * 0.32;
        stack.rotation.y += (drift - stack.rotation.y) * settle(0.5);
        rotX += (0 - rotX) * settle(1.5);
      }
    }
    stack.rotation.x = rotX;

    if (!reducedMotion) {
      const positions = dustGeometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < DUST; i += 1) {
        let y = positions.getY(i) + dt * 0.06;
        if (y > 2.25) y = -2.25;
        positions.setY(i, y);
      }
      positions.needsUpdate = true;
      dust.rotation.y += dt * 0.02;
    }
    return moving || dragging;
  };

  const loop = (now: number) => {
    frame = 0;
    if (destroyed || !visible || !pageVisible) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    if (!reducedMotion) time += dt;
    const moving = step(dt);
    renderer.render(scene, camera);
    if (!firstFrameSent) {
      firstFrameSent = true;
      onFirstFrame?.();
    }
    if (!reducedMotion || moving) frame = requestAnimationFrame(loop);
    else last = 0;
  };

  function wake() {
    if (frame || destroyed || !visible || !pageVisible) return;
    last = 0;
    frame = requestAnimationFrame(loop);
  }

  /* ---------- Pointer: drag to turn, click to choose ---------- */

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pick = (event: PointerEvent): number | null => {
    const rect = canvas.getBoundingClientRect();
    ndc.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(pickables, false)[0];
    return hit ? (hit.object.userData.index as number) : null;
  };

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    dragging = true;
    dragStart = dragLast = { x: event.clientX, y: event.clientY };
    velY = 0;
    canvas.setPointerCapture(event.pointerId);
    canvas.style.cursor = "grabbing";
    wake();
  };

  const onPointerMove = (event: PointerEvent) => {
    if (dragging) {
      const dx = event.clientX - dragLast.x;
      const dy = event.clientY - dragLast.y;
      dragLast = { x: event.clientX, y: event.clientY };
      stack.rotation.y += dx * 0.008;
      velY = dx * 0.5;
      rotX = Math.max(-0.22, Math.min(0.28, rotX + dy * 0.004));
      lastInteraction = time;
      wake();
      return;
    }
    if (event.pointerType !== "mouse") return;
    const next = pick(event);
    if (next !== hovered) {
      hovered = next;
      canvas.style.cursor = next === null ? "grab" : "pointer";
      wake();
    }
  };

  const onPointerUp = (event: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    canvas.style.cursor = hovered === null ? "grab" : "pointer";
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    const moved = Math.hypot(event.clientX - dragStart.x, event.clientY - dragStart.y);
    if (moved < 6) {
      const index = pick(event);
      if (index !== null || active !== null) onSelect?.(index === active ? null : index);
    }
    lastInteraction = time;
    wake();
  };

  const onPointerLeave = () => {
    if (hovered === null) return;
    hovered = null;
    wake();
  };

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  canvas.addEventListener("pointerleave", onPointerLeave);

  /* ---------- Lifecycle ---------- */

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  visibility.observe(host);
  const onVisibilityChange = () => {
    pageVisible = document.visibilityState !== "hidden";
    if (pageVisible) wake();
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  resize();

  return {
    setActive(index) {
      active = index;
      lastInteraction = time;
      wake();
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
};
