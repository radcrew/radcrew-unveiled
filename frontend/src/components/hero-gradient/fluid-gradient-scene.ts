/**
 * A slow, silk-like gradient in the brand blues, drawn by one fragment shader
 * on a full-screen triangle. Domain-warped noise gives the folds, a thin sheen
 * follows their ridges, and a little grain keeps the dark tones from banding.
 * The pointer bends the folds near it and lifts them slightly.
 *
 * Plain WebGL 1 on purpose: one quad needs no scene graph, so three.js stays
 * out of the home page bundle.
 */

const VERTEX = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT = `
precision mediump float;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPointerStrength;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  mat2 rotate = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p = rotate * p * 2.02;
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  float t = uTime * 0.045;

  vec2 toPointer = p - uPointer;
  float pull = exp(-dot(toPointer, toPointer) * 3.0) * uPointerStrength;

  vec2 q = vec2(fbm(p * 0.9 + vec2(0.0, t)), fbm(p * 0.9 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(
    fbm(p * 1.1 + 2.2 * q + vec2(1.7, 9.2) + t * 0.7),
    fbm(p * 1.1 + 2.2 * q + vec2(8.3, 2.8) - t * 0.5)
  );
  r += toPointer * pull * 0.6;

  float f = fbm(p * 0.8 + 2.4 * r);
  // Bands across the warped field read as folds of fabric: the band value
  // shades each fold and its peak becomes the lit ridge.
  float band = 0.5 + 0.5 * sin(f * 16.0 + r.x * 4.0 - t * 2.0);
  float ridge = pow(band, 12.0);
  // Brightest toward the upper right, so the headline side stays calm.
  float mask = smoothstep(-0.7, 0.5, p.x + 0.35 * p.y);

  vec3 base = vec3(0.039, 0.043, 0.051);
  vec3 navy = vec3(0.07, 0.10, 0.30);
  vec3 blue = vec3(0.36, 0.47, 1.0);
  vec3 violet = vec3(0.58, 0.38, 0.98);

  vec3 tint = mix(blue, violet, smoothstep(0.45, 0.7, q.x) * 0.6);
  vec3 color = mix(base, navy, smoothstep(0.2, 1.0, band) * (0.25 + 0.55 * mask));
  color = mix(color, tint, pow(band, 4.0) * 0.5 * mask);
  color += ridge * vec3(0.72, 0.78, 1.0) * 0.4 * mask;
  color += pull * blue * 0.2;

  color += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.025;
  gl_FragColor = vec4(color, 1.0);
}
`;

/**
 * The gradient is soft, so it renders at a fraction of the device resolution
 * and the browser scales it up. That keeps the shader cheap on large screens.
 */
const RESOLUTION_SCALE = 0.5;

type Options = { reducedMotion: boolean; onFirstFrame?: () => void };

const compile = (gl: WebGLRenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("createShader failed");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? "shader compile failed");
  }
  return shader;
};

/**
 * Mounts the gradient canvas into `host` and returns a teardown. Throws when
 * WebGL is unavailable, so the caller keeps its CSS fallback. Under reduced
 * motion it draws one still frame and ignores the pointer. It stops drawing
 * while the tab is hidden or the host is off screen.
 */
export const mountFluidGradient = (host: HTMLElement, { reducedMotion, onFirstFrame }: Options) => {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) throw new Error("WebGL unavailable");

  const program = gl.createProgram();
  if (!program) throw new Error("createProgram failed");
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("program link failed");
  gl.useProgram(program);

  // One triangle that covers the whole viewport.
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "aPosition");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uResolution = gl.getUniformLocation(program, "uResolution");
  const uTime = gl.getUniformLocation(program, "uTime");
  const uPointer = gl.getUniformLocation(program, "uPointer");
  const uPointerStrength = gl.getUniformLocation(program, "uPointerStrength");

  host.appendChild(canvas);

  const resize = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 2) * RESOLUTION_SCALE;
    canvas.width = Math.max(1, Math.round(host.clientWidth * scale));
    canvas.height = Math.max(1, Math.round(host.clientHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uResolution, canvas.width, canvas.height);
  };
  resize();

  // The pointer in the shader's space: centred, y up, one unit = canvas height.
  const pointer = { x: 0.35, y: 0.1, targetX: 0.35, targetY: 0.1, strength: 0, targetStrength: 0 };
  const onPointerMove = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    if (event.clientY < rect.top || event.clientY > rect.bottom) return;
    pointer.targetX = (event.clientX - rect.left - rect.width / 2) / rect.height;
    pointer.targetY = (rect.height / 2 - (event.clientY - rect.top)) / rect.height;
    pointer.targetStrength = 1;
  };

  // Starts mid-flow rather than at t = 0, where the noise looks least settled.
  const timeOffset = 40;
  let firstFrame = true;
  const draw = (seconds: number) => {
    pointer.x += (pointer.targetX - pointer.x) * 0.06;
    pointer.y += (pointer.targetY - pointer.y) * 0.06;
    pointer.targetStrength *= 0.985;
    pointer.strength += (pointer.targetStrength - pointer.strength) * 0.05;
    gl.uniform1f(uTime, seconds + timeOffset);
    gl.uniform2f(uPointer, pointer.x, pointer.y);
    gl.uniform1f(uPointerStrength, pointer.strength);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (firstFrame) {
      firstFrame = false;
      onFirstFrame?.();
    }
  };

  const resizeObserver = new ResizeObserver(() => {
    resize();
    if (reducedMotion) draw(0);
  });
  resizeObserver.observe(host);

  if (reducedMotion) {
    draw(0);
    return () => {
      resizeObserver.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    };
  }

  let frame = 0;
  let visible = true;
  let start = performance.now();
  let pausedAt = 0;

  const loop = (now: number) => {
    draw((now - start) / 1000);
    frame = requestAnimationFrame(loop);
  };
  const play = () => {
    if (frame || !visible || document.hidden) return;
    // Resume where it stopped instead of jumping ahead by the paused time.
    if (pausedAt) start += performance.now() - pausedAt;
    pausedAt = 0;
    frame = requestAnimationFrame(loop);
  };
  const pause = () => {
    if (!frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
    pausedAt = performance.now();
  };

  const onVisibility = () => (document.hidden ? pause() : play());
  const inView = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) play();
    else pause();
  });
  inView.observe(host);
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  play();

  return () => {
    pause();
    inView.disconnect();
    resizeObserver.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pointermove", onPointerMove);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  };
};
