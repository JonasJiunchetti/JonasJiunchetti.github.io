const vertexSource = `#version 300 es
in vec2 corner;
out vec2 point;
void main() {
  point = corner;
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

// `point` goes from -1 to 1 across the canvas. The photo edge is near a radius of 0.48.
const fragmentSource = `#version 300 es
precision highp float;
in vec2 point;
out vec4 color;
uniform float time;
uniform float growth;
uniform vec2 pointer;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(hash(cell), hash(cell + vec2(1, 0)), f.x),
    mix(hash(cell + vec2(0, 1)), hash(cell + vec2(1, 1)), f.x),
    f.y
  );
}

void main() {
  float distanceToCenter = length(point);
  vec2 direction = point / max(distanceToCenter, 0.001);

  float drift = noise(direction * 1.1 + vec2(time * 0.16, -time * 0.11));
  float ripple = noise(direction * 2.0 - vec2(time * 0.22, time * 0.09));
  float radius = 0.5 * growth + (drift - 0.5) * 0.05 + (ripple - 0.5) * 0.016;

  // Brighter on the side of the pointer.
  float side = 0.5 + 0.5 * dot(direction, pointer);
  float strength = mix(0.45, 1.25, side) * (0.65 + 0.7 * drift);

  float offset = distanceToCenter - radius;
  float line = exp(-abs(offset) * 85.0);
  float glow = exp(-abs(offset) * (offset > 0.0 ? 9.0 : 24.0));
  float halo = exp(-max(offset, 0.0) * 4.2) * step(0.0, offset);

  vec3 ice = vec3(0.36, 0.70, 0.80);
  vec3 mint = vec3(0.66, 0.94, 0.88);
  vec3 light = line * vec3(0.93, 1.0, 0.98) + glow * mint * 0.55 + halo * ice * 0.22;
  light *= strength * growth;

  // Fade out before the canvas edge, then add grain to avoid visible bands.
  light *= 1.0 - smoothstep(0.62, 0.98, distanceToCenter);
  light *= 0.9 + 0.2 * hash(gl_FragCoord.xy + fract(time));

  color = vec4(light, clamp(max(light.r, max(light.g, light.b)), 0.0, 1.0));
}`;

function compile(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

const GROWTH_SECONDS = 1.8;

/**
 * Draws the ring until the returned function is called. Returns undefined when WebGL2 is not
 * available. `onLost` runs when the browser takes the graphics context away.
 */
export function startLightRing(canvas: HTMLCanvasElement, onLost: () => void) {
  const gl = canvas.getContext('webgl2', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return undefined;
  const program = compile(gl);
  if (!program) return undefined;

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const uniforms = {
    time: gl.getUniformLocation(program, 'time'),
    growth: gl.getUniformLocation(program, 'growth'),
    pointer: gl.getUniformLocation(program, 'pointer'),
  };

  const target = { x: 0.5, y: 0.6 };
  const pointer = { ...target };
  let frame = 0;
  let elapsed = 0;
  let previous: number | undefined;
  let onScreen = true;

  const draw = (now: number) => {
    elapsed += previous === undefined ? 0 : Math.min((now - previous) / 1000, 0.1);
    previous = now;
    pointer.x += (target.x - pointer.x) * 0.05;
    pointer.y += (target.y - pointer.y) * 0.05;

    const progress = Math.min(elapsed / GROWTH_SECONDS, 1);
    gl.uniform1f(uniforms.time, elapsed);
    gl.uniform1f(uniforms.growth, 1 - (1 - progress) ** 4);
    gl.uniform2f(uniforms.pointer, pointer.x, pointer.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frame = requestAnimationFrame(draw);
  };

  const update = () => {
    cancelAnimationFrame(frame);
    previous = undefined;
    if (onScreen && !document.hidden) frame = requestAnimationFrame(draw);
  };

  const resize = () => {
    const small = window.matchMedia('(max-width: 767px)').matches;
    const scale = Math.min(window.devicePixelRatio, small ? 1 : 1.5);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const onPointerMove = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    const x = event.clientX - (box.left + box.width / 2);
    const y = box.top + box.height / 2 - event.clientY;
    const length = Math.hypot(x, y) || 1;
    target.x = x / length;
    target.y = y / length;
  };

  const resizeObserver = new ResizeObserver(resize);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting ?? true;
    update();
  });

  const stop = () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('visibilitychange', update);
    canvas.removeEventListener('webglcontextlost', lost);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };

  const lost = () => {
    stop();
    onLost();
  };

  resizeObserver.observe(canvas);
  visibilityObserver.observe(canvas);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('visibilitychange', update);
  canvas.addEventListener('webglcontextlost', lost);
  resize();

  return stop;
}
