import { WORDMARK } from './wordmark';

// The dot grid, wave, colours and curtain are ported from the loader on viciad.org.
const BOUNDS = [4, 4, 140.28, 28];
const DIM = [255, 255, 255, 0.09], LIT = [109, 44, 148, 1];
const LEVELS = 16;
const clamp = (v) => Math.min(Math.max(v, 0), 1);
const curtain = (v) => (v < 0.5 ? 8 * v ** 4 : 1 - (2 - 2 * v) ** 4 / 2);
// Seconds: the loader lifts, the tower scene runs, the hero holds, the loader returns.
const LIFT = 5.1, SCENE = 5.6, SCENE_LENGTH = 13.5, BACK = 23.4, LOOP = 24.1;
// Caption in and out, on the scene's 0 to 100 scale
const CAPTIONS = [[16, 29], [34, 47], [54, 66]];

// The tower: geometry, camera path and line drawing ported from the homepage of viciad.org.
const ROOF = 33.1, X0 = 6.856, Z0 = 5.999, BAY = 1.714;
const mix = (a, b, t) => a + (b - a) * t;
const plus = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const times = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => times(a, 1 / (Math.hypot(...a) || 1));
// When each line is drawn, 0 to 1: low floors first
const rise = (y, x = 0) => 0.78 * clamp(y / ROOF) + (x + X0) / (2 * X0) * 0.006;

function buildTower(high) {
  const main = [], fine = [], anno = [], labels = [];
  const seg = (to, a, b, order) => to.push(a[0], a[1], a[2], b[0], b[1], b[2], order);
  const box = (to, [x0, y0, z0], [x1, y1, z1], when) => {
    for (const y of [y0, y1]) {
      seg(to, [x0, y, z0], [x1, y, z0], when(y, x0)); seg(to, [x1, y, z0], [x1, y, z1], when(y, x1));
      seg(to, [x1, y, z1], [x0, y, z1], when(y, x0)); seg(to, [x0, y, z1], [x0, y, z0], when(y, x0));
    }
    for (const [x, z] of [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) seg(to, [x, y0, z], [x, y1, z], when(y0, x));
  };
  const ring = (to, x0, x1, z0, z1, y, order) => {
    seg(to, [x0, y, z0], [x1, y, z0], order); seg(to, [x1, y, z0], [x1, y, z1], order);
    seg(to, [x1, y, z1], [x0, y, z1], order); seg(to, [x0, y, z1], [x0, y, z0], order);
  };
  const jib = (a, b, width, o0, o1) => {
    const d = plus(b, times(a, -1)), dir = unit(d), len = Math.hypot(...d);
    const side = unit(cross(dir, Math.abs(dir[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), up = unit(cross(side, dir));
    const n = Math.max(2, Math.round(len / (1.1 * width)));
    const at = (t) => {
      const c = plus(a, times(dir, len * t)), w = width * mix(1, 0.35, t);
      return [plus(c, times(side, w / 2)), plus(c, times(side, -w / 2)), plus(c, times(up, 0.85 * w))];
    };
    for (let i = 0; i < n; i++) {
      const p = at(i / n), q = at((i + 1) / n), o = mix(o0, o1, i / n);
      for (let k = 0; k < 3; k++) { seg(main, p[k], q[k], o); seg(fine, p[k], q[(k + 1) % 3], o); seg(fine, q[k], q[(k + 1) % 3], o); }
    }
  };
  const crane = ({ base, mast, w, angle, reach, counter, cable, order: [o0, o1] }) => {
    const s = o1 - o0, n = Math.max(1, Math.round(mast / w)), step = mast / n, c = w / 2;
    const feet = [[-c, -c], [c, -c], [c, c], [-c, c]];
    for (let i = 0; i < n; i++) {
      const y = base[1] + i * step, y2 = y + step, o = mix(o0, o0 + 0.55 * s, i / n);
      for (let k = 0; k < 4; k++) {
        const a = feet[k], b = feet[(k + 1) % 4], P = (f, h) => [base[0] + f[0], h, base[2] + f[1]];
        seg(main, P(a, y), P(a, y2), o); seg(fine, P(a, y2), P(b, y2), o);
        if (high || k % 2 === 0) { seg(fine, P(a, y), P(b, y2), o); seg(fine, P(b, y), P(a, y2), o); }
      }
    }
    const top = [base[0], base[1] + mast, base[2]];
    box(main, plus(top, [-0.8 * w, 0, -0.8 * w]), plus(top, [0.8 * w, 0.9 * w, 0.8 * w]), () => o0 + 0.56 * s);
    const g = angle * Math.PI / 180, hub = plus(top, [0, 0.9 * w, 0]), tip = plus(hub, [Math.cos(g) * reach, Math.sin(g) * reach, 0]);
    jib(hub, tip, 0.9 * w, o0 + 0.6 * s, o0 + 0.9 * s);
    const back = plus(hub, [(Math.cos(g) >= 0 ? -1 : 1) * counter, 0.2, 0]);
    seg(main, hub, back, o0 + 0.62 * s);
    box(main, plus(back, [-0.35, -0.7, -0.35]), plus(back, [0.35, 0, 0.35]), () => o0 + 0.64 * s);
    const peak = plus(hub, [0, 3 * w, 0]);
    seg(main, hub, peak, o0 + 0.66 * s); seg(fine, peak, tip, o0 + 0.92 * s); seg(fine, peak, back, o0 + 0.92 * s);
    if (cable !== null) seg(fine, tip, [tip[0], cable, tip[2]], o0 + 0.97 * s);
  };
  const xs = Array.from({ length: 9 }, (_, i) => -X0 + BAY * i), zs = Array.from({ length: 8 }, (_, i) => -Z0 + BAY * i);
  // 24 floors: columns, slab edges, rails, beams
  for (let f = 0; f < 24; f++) {
    const y = f + 1;
    xs.forEach((x, i) => zs.forEach((z, k) => { if (i === 0 || i === 8 || k === 0 || k === 7) seg(main, [x, f, z], [x, y, z], rise(f + 0.35, x)); }));
    const edges = [];
    for (let i = 0; i < 8; i++) edges.push([[xs[i], y, Z0], [xs[i + 1], y, Z0]], [[xs[i], y, -Z0], [xs[i + 1], y, -Z0]]);
    for (let i = 0; i < 7; i++) edges.push([[-X0, y, zs[i]], [-X0, y, zs[i + 1]]], [[X0, y, zs[i]], [X0, y, zs[i + 1]]]);
    for (const [a, b] of edges) {
      const o = rise(y, a[0]);
      seg(main, a, b, o); seg(fine, plus(a, [0, -0.14, 0]), plus(b, [0, -0.14, 0]), o);
      if (high) seg(fine, plus(a, [0, 0.32, 0]), plus(b, [0, 0.32, 0]), o + 0.002);
    }
    if (high || f % 2 === 1) for (let k = 1; k < 7; k++) for (let i = 0; i < 8; i++) seg(fine, [xs[i], y, zs[k]], [xs[i + 1], y, zs[k]], rise(y, xs[i]));
  }
  // Two wrapped bands
  for (const [y0, y1] of [[6.1, 7.6], [8.3, 9.8]]) {
    const x = X0 + 0.35, z = Z0 + 0.35, d = high ? 1 : 2;
    ring(main, -x, x, -z, z, y0, rise(y0)); ring(main, -x, x, -z, z, y1, rise(y1)); ring(fine, -x, x, -z, z, (y0 + y1) / 2, rise(y1));
    for (let a = -x; a <= x + 0.01; a += d) for (const b of [-z, z]) seg(fine, [a, y0, b], [a, y1, b], rise(y0, a));
    for (let b = -z; b <= z + 0.01; b += d) for (const a of [-x, x]) seg(fine, [a, y0, b], [a, y1, b], rise(y0, a));
  }
  // Neighbouring block
  {
    const when = (y, x) => rise(y, x) + 0.004, d = high ? 0.8 : 1.6;
    box(main, [-15.5, 0, -3], [-8.5, 18, 3.5], when);
    for (let y = high ? 0.5 : 1; y < 18; y += high ? 0.5 : 1) ring(fine, -15.5, -8.5, -3, 3.5, y, when(y, -15.5));
    for (const [a, b] of [[[-15.5, 3.5], [-8.5, 3.5]], [[-8.5, -3], [-8.5, 3.5]], [[-15.5, -3], [-8.5, -3]], [[-15.5, -3], [-15.5, 3.5]]]) {
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (let s = d; s < len - 0.01; s += d) {
        const x = mix(a[0], b[0], s / len), z = mix(a[1], b[1], s / len);
        for (let y = 0; y < 18; y += 2) seg(fine, [x, y, z], [x, Math.min(y + 2, 18), z], when(y, x));
      }
    }
  }
  // Core above the roof
  box(main, [-2.4, 24, -2.4], [2.4, 29.4, 2.4], rise);
  for (let y = 25; y < 29.4; y++) ring(main, -2.4, 2.4, -2.4, 2.4, y, rise(y));
  for (let d = high ? 0.9 : 1.8, x = -2.4 + d; x < 2.4; x += d) for (const z of [2.4, -2.4]) seg(fine, [x, 24, z], [x, 29.4, z], rise(25, x));
  box(main, [-3.4, 24, -1.2], [-2.4, 29, 1.2], rise);
  box(main, [-2.9, 29.4, -2.9], [2.9, ROOF, 2.9], rise);
  for (let d = high ? 0.45 : 0.9, y = 29.4 + d; y < ROOF; y += d) ring(fine, -2.9, 2.9, -2.9, 2.9, y, rise(y));
  for (let d = high ? 0.7 : 1.4, x = -2.9 + d; x < 2.9; x += d) seg(fine, [x, 29.4, 2.9], [x, ROOF, 2.9], rise(30.4, x));
  ring(main, -3.2, 3.2, -3.2, 3.2, ROOF, rise(ROOF));
  crane({ base: [-7.856, 0, Z0 + 0.9], mast: 19.4, w: 0.75, angle: 67, reach: 14.8, counter: 2.6, cable: 25, order: [0.78, 0.89] });
  crane({ base: [X0 - 1, 24, -2.1], mast: 1.6, w: 0.6, angle: 61, reach: 9.6, counter: 2.2, cable: 0, order: [0.89, 0.95] });
  crane({ base: [0.3, ROOF, 0], mast: 3, w: 0.6, angle: 118, reach: 9, counter: 3, cable: null, order: [0.955, 1] });
  jib([-2.7, ROOF, 2.7], [-4.3, 35.7, 2.7], 0.35, 0.945, 0.955);
  jib([2.7, ROOF, 2.7], [4.2, 35, 2.7], 0.35, 0.945, 0.955);
  // Levels, grid letters, ground grid
  const m = X0 + 2.2;
  seg(anno, [m, 0, Z0], [m, 24, Z0], 0);
  for (let y = 0; y <= 24; y += 5) { seg(anno, [m - 0.4, y, Z0], [m + 0.4, y, Z0], 0); if (y) labels.push(['LVL ' + String(y).padStart(2, '0'), [m + 0.7, y, Z0]]); }
  seg(anno, [m - 0.4, 24, Z0], [m + 0.4, 24, Z0], 0);
  labels.push(['ROOF +24.00', [m + 0.7, 24, Z0]]);
  seg(anno, [-X0, 25.6, Z0], [X0, 25.6, Z0], 0);
  xs.forEach((x, i) => { seg(anno, [x, 25.3, Z0], [x, 25.9, Z0], 0); labels.push([String.fromCharCode(65 + i), [x, 26.5, Z0]]); });
  for (let v = -24; v <= 24; v += 4) { seg(anno, [v, 0, -24], [v, 0, 24], 0); seg(anno, [-24, 0, v], [24, 0, v], 0); }
  return { main, fine, anno, labels };
}

// The camera starts low inside the frame, orbits up and out, and lands on the photograph's viewpoint
const FINAL = { pos: [111.318, 8.298, 105.845], look: 8.298, fov: 14.097, sx: 0.6976, sy: 0.8748 };
const DEG = Math.PI / 180, AZ = Math.atan2(FINAL.pos[0], FINAL.pos[2]);
//        at    azimuth              radius  height  look  fov  screen x, y
const PATH = [
  [0, AZ - 120 * DEG, 17, 4, 5, 42, 0.5, 0.5],
  [0.214, AZ - 0.86 * 120 * DEG, 26, 8, 9, 42, 0.5, 0.5],
  [0.786, AZ - 22 * DEG, 54, 30, 20, 38, 0.5, 0.5],
  [1, AZ, Math.hypot(FINAL.pos[0], FINAL.pos[2]), FINAL.pos[1], FINAL.look, FINAL.fov, FINAL.sx, FINAL.sy]];
function along(t, k) {
  let i = 0;
  while (i < PATH.length - 2 && t > PATH[i + 1][0]) i++;
  const a = PATH[i], b = PATH[i + 1], span = b[0] - a[0], u = clamp((t - a[0]) / span);
  const slope = (n) => (n === 0 || n === PATH.length - 1 ? 0 : (PATH[n + 1][k] - PATH[n - 1][k]) / (PATH[n + 1][0] - PATH[n - 1][0]));
  const u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * a[k] + (u3 - 2 * u2 + u) * slope(i) * span + (3 * u2 - 2 * u3) * b[k] + (u3 - u2) * slope(i + 1) * span;
}

const VERTEX = `
attribute vec2 corner; attribute vec3 a; attribute vec3 b; attribute float order;
uniform mat4 view; uniform vec4 lens; uniform vec2 size; uniform float width, draw, near, far;
varying float fade;
void main() {
  vec4 p = view * vec4(a, 1.0), q = view * vec4(b, 1.0);
  float shown = clamp((draw - order) / 0.025, 0.0, 1.0);
  q.xyz = mix(p.xyz, q.xyz, shown);
  fade = mix(0.32, 1.0, 1.0 - clamp((-p.z - near) / (far - near), 0.0, 1.0));
  if (shown <= 0.0 || (p.z > -0.5 && q.z > -0.5)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  if (p.z > -0.5) p.xyz = mix(p.xyz, q.xyz, (-0.5 - p.z) / (q.z - p.z));
  if (q.z > -0.5) q.xyz = mix(q.xyz, p.xyz, (-0.5 - q.z) / (p.z - q.z));
  vec2 s = (p.xy * lens.xy) / -p.z + lens.zw, e = (q.xy * lens.xy) / -q.z + lens.zw;
  vec2 d = (e - s) * size; d = length(d) > 0.0001 ? normalize(d) : vec2(1.0, 0.0);
  vec2 at = mix(s, e, corner.x) + vec2(-d.y, d.x) * corner.y * width / size;
  gl_Position = vec4(at, 0.0, 1.0);
}`;
const FRAGMENT = `
precision mediump float; uniform float opacity; varying float fade;
void main() { gl_FragColor = vec4(vec3(opacity * fade), opacity * fade); }`;

class Tower {
  constructor(canvas) {
    const gl = canvas.getContext('webgl', { antialias: true, alpha: false });
    const inst = gl && gl.getExtension('ANGLE_instanced_arrays');
    if (!inst) return;
    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader);
    });
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    this.canvas = canvas; this.gl = gl; this.inst = inst;
    this.uni = {};
    ['view', 'lens', 'size', 'width', 'draw', 'near', 'far', 'opacity'].forEach((n) => { this.uni[n] = gl.getUniformLocation(program, n); });
    this.attr = ['corner', 'a', 'b', 'order'].map((n) => gl.getAttribLocation(program, n));
    this.attr.forEach((n) => gl.enableVertexAttribArray(n));
    this.corners = this.buffer([0, -1, 1, -1, 0, 1, 1, 1]);
    const built = buildTower(canvas.clientWidth > 700);
    this.labels = built.labels;
    this.sets = [['anno', 0.8], ['fine', 0.85], ['main', 1.25]].map(([name, width]) => ({ name, width, data: this.buffer(built[name]), count: built[name].length / 7 }));
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 1);
    this.quality = 1;
    this.ready = true;
  }
  ease() {
    this.slow = (this.slow || 0) + 1;
    if (this.slow > 8 && this.quality > 0.5) { this.quality -= 0.25; this.slow = 0; }
  }
  buffer(values) {
    const b = this.gl.createBuffer();
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, b);
    this.gl.bufferData(this.gl.ARRAY_BUFFER, new Float32Array(values), this.gl.STATIC_DRAW);
    return b;
  }
  render(c, draw, anno) {
    const { gl, inst, uni, attr, canvas } = this;
    const w = canvas.clientWidth, h = canvas.clientHeight, ratio = Math.min(window.devicePixelRatio || 1, 2) * this.quality;
    if (!w || !h) return;
    const W = Math.round(w * ratio), H = Math.round(h * ratio);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    gl.viewport(0, 0, W, H);
    const [az, radius, y, look, fov, sx, sy] = [1, 2, 3, 4, 5, 6, 7].map((k) => along(c, k));
    const eye = [Math.sin(az) * radius, y, Math.cos(az) * radius];
    const back = unit([eye[0], eye[1] - look, eye[2]]), right = unit(cross([0, 1, 0], back)), up = cross(back, right);
    const dot = (v) => -(v[0] * eye[0] + v[1] * eye[1] + v[2] * eye[2]);
    const view = [right[0], up[0], back[0], 0, right[1], up[1], back[1], 0, right[2], up[2], back[2], 0, dot(right), dot(up), dot(back), 1];
    // The scene is framed at 1280 by 720 and cropped to cover, like the photograph
    const cover = Math.max(w / 1280, h / 720), vw = w / cover, vh = h / cover;
    const ox = (1280 - vw) / 2 + (0.5 - sx) * 1280, oy = (720 - vh) / 2 + (0.5 - sy) * 720;
    const t = Math.tan(fov * DEG / 2), a = 1280 / 720;
    const left = -a * t + (ox * 2 * a * t) / 1280, top = t - (oy * 2 * t) / 720, fw = (2 * a * t * vw) / 1280, fh = (2 * t * vh) / 720;
    const lens = [2 / fw, 2 / fh, -(2 * left + fw) / fw, -(2 * top - fh) / fh];
    const dist = Math.hypot(eye[0], eye[1] - 14, eye[2]);
    const thin = Math.max(Math.min(w / 1280, 1), 0.6);
    gl.uniformMatrix4fv(uni.view, false, view); gl.uniform4fv(uni.lens, lens); gl.uniform2f(uni.size, w, h);
    gl.uniform1f(uni.near, dist - 16); gl.uniform1f(uni.far, dist + 16);
    gl.clear(gl.COLOR_BUFFER_BIT);
    for (const set of this.sets) {
      const opacity = set.name === 'main' ? 0.95 : set.name === 'fine' ? 0.5 : 0.55 * anno;
      if (opacity <= 0) continue;
      gl.uniform1f(uni.opacity, opacity); gl.uniform1f(uni.width, set.width * thin); gl.uniform1f(uni.draw, set.name === 'anno' ? 1 : draw);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.corners); gl.vertexAttribPointer(attr[0], 2, gl.FLOAT, false, 0, 0); inst.vertexAttribDivisorANGLE(attr[0], 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, set.data);
      [[1, 3, 0], [2, 3, 12], [3, 1, 24]].forEach(([n, size, at]) => { gl.vertexAttribPointer(attr[n], size, gl.FLOAT, false, 28, at); inst.vertexAttribDivisorANGLE(attr[n], 1); });
      inst.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 4, set.count);
    }
    this.project = (p) => {
      const v = [0, 1, 2].map((k) => view[k] * p[0] + view[4 + k] * p[1] + view[8 + k] * p[2] + view[12 + k]);
      return v[2] > -0.5 ? null : [((v[0] * lens[0]) / -v[2] + lens[2] + 1) / 2 * w, (1 - (v[1] * lens[1]) / -v[2] - lens[3]) / 2 * h];
    };
  }
}

// Runs the panel's loop. At rest every layer is hidden, so the homepage shows.
export class HeroLoop {
  /**
   * @param {HTMLElement} el the panel
   * @param {string} font the family the site uses, for the floor labels
   */
  constructor(el, font) {
    this.el = el;
    this.font = font;
    this.t = 0;
    this.progress = 0;
    this.dots = [];
    this.paused = false;
    this.seen = false;
    this.quiet = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.sync = this.sync.bind(this);
    this.quiet.addEventListener('change', this.sync);
    // Play while a good part of the panel is on screen. Watch the panel, not the logo: the curtain clips the logo away.
    this.watch = new IntersectionObserver((e) => { this.seen = e[e.length - 1].intersectionRatio >= 0.3; this.sync(); }, { threshold: [0, 0.3] });
    this.size = new ResizeObserver(() => { this.place(); if (!this.quiet.matches) this.draw(0, true); });
    this.canvas = el.querySelector('[data-dots]');
    this.tower = new Tower(el.querySelector('[data-tower]'));
    this.watch.observe(el);
    this.size.observe(this.canvas);
    this.place();
    if (!this.quiet.matches) this.draw(0);
    this.sync();
  }
  /** @param {boolean} paused */
  setPaused(paused) {
    this.paused = paused;
    this.sync();
  }
  stop() {
    cancelAnimationFrame(this.raf);
    this.watch.disconnect();
    this.size.disconnect();
    this.quiet.removeEventListener('change', this.sync);
  }
  // Put one whole dot at every grid point that falls inside the wordmark
  place() {
    const w = this.canvas.clientWidth;
    if (!w) return;
    const [x0, y0, x1, y1] = BOUNDS;
    const scale = w / (x1 - x0);
    const pitch = Math.max(0.58, 3.4 / scale);
    const ratio = Math.max(Math.min(window.devicePixelRatio || 1, 3), 2);
    const ctx = this.canvas.getContext('2d');
    this.w = w;
    this.h = (y1 - y0) * scale;
    this.r = 0.36 * pitch * scale;
    this.canvas.width = Math.round(this.w * ratio);
    this.canvas.height = Math.round(this.h * ratio);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const shape = new Path2D(WORDMARK);
    this.dots = [];
    for (let y = y0 + pitch / 2; y < y1; y += pitch) {
      for (let x = x0 + pitch / 2; x < x1; x += pitch) {
        if (!ctx.isPointInPath(shape, x, y)) continue;
        const u = (x - x0) / (x1 - x0);
        this.dots.push({ x: (x - x0) * scale, y: (y - y0) * scale, u, a: clamp((1.14 * this.progress - u) / 0.14) });
      }
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  // A soft edge crosses the word; each dot eases toward it, brightening and growing slightly
  paint(dt) {
    const ctx = this.canvas.getContext('2d');
    const ease = 1 - 0.8 ** (dt * 60);
    const layers = Array.from({ length: LEVELS + 1 }, () => new Path2D());
    for (const d of this.dots) {
      d.a += (clamp((1.14 * this.progress - d.u) / 0.14) - d.a) * ease;
      const r = this.r * (1 + 0.18 * d.a);
      const layer = layers[Math.round(LEVELS * d.a)];
      layer.moveTo(d.x + r, d.y);
      layer.arc(d.x, d.y, r, 0, 2 * Math.PI);
    }
    ctx.clearRect(0, 0, this.w, this.h);
    layers.forEach((layer, n) => {
      const c = DIM.map((v, k) => v + (LIT[k] - v) * (n / LEVELS));
      ctx.fillStyle = 'rgba(' + c.join(',') + ')';
      ctx.fill(layer);
    });
  }
  sync() {
    cancelAnimationFrame(this.raf);
    if (this.quiet.matches) {
      this.el.querySelectorAll('[data-loader], [data-caption], [data-labels]').forEach((s) => { s.style.opacity = 0; });
      this.el.querySelector('[data-hero]').style.opacity = 1;
      return;
    }
    if (this.paused || !this.seen) return;
    let last = 0;
    const tick = (now) => {
      const step = last ? (now - last) / 1000 : 0;
      // Slow machine: keep to real time and draw the tower at a lower resolution
      if (step > 0.045 && this.t > SCENE) this.tower.ease();
      this.draw(Math.min(step, 0.6));
      last = now;
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }
  draw(dt, force) {
    this.t = (this.t + dt) % LOOP;
    const t = this.t;
    const back = clamp((t - BACK) / (LOOP - BACK));
    const lift = back > 0 ? 0 : clamp(t - LIFT);
    const loader = this.el.querySelector('[data-loader]');
    const mark = this.el.querySelector('[data-mark]');
    if (t >= BACK) {
      if (this.progress) { this.progress = 0; this.dots.forEach((d) => { d.a = 0; }); }
    } else if (t < LIFT) {
      this.progress += (Math.min(t / 4, 1) - this.progress) * (1 - 0.93 ** (dt * 60));
      if (t >= 4 && this.progress > 0.985) this.progress = 1;
    }
    loader.style.opacity = t >= BACK ? back : lift < 1 ? 1 : 0;
    loader.style.clipPath = 'inset(0 0 ' + curtain(lift) * 100 + '% 0)';
    const out = 1 - (1 - clamp((t - LIFT) / 0.7)) ** 2;
    mark.style.opacity = back > 0 ? 1 : 1 - out;
    mark.style.transform = 'translateY(' + (back > 0 ? 0 : -24 * out) + 'px)';
    if (force || t < LIFT + 1 || t >= BACK) {
      this.paint(dt);
      this.el.querySelector('[data-count]').textContent = String(Math.round(this.progress * 100)).padStart(3, '0') + '%';
    }
    if (t >= LIFT - 0.1) this.scene(t);
  }
  // The homepage's scroll timeline, played by time: p runs 0 to 100
  scene(t) {
    const find = (n) => this.el.querySelector('[data-' + n + ']');
    const s = clamp((t - SCENE) / SCENE_LENGTH), soft = 0.08;
    const p = 100 * (s < soft ? (s * s) / (2 * soft) : s - soft / 2) / (1 - soft / 2);
    const part = (a, b) => clamp((p - a) / (b - a));
    const sketch = 1 - part(70, 78);
    const anno = part(55, 60) * (1 - part(64, 70));
    const intro = 0.07 * (1 - (1 - clamp((t - LIFT - 0.2) / 2.4)) ** 2);
    const live = this.tower.ready;
    find('tower').style.opacity = live ? sketch : 0;
    if (live && sketch > 0) this.tower.render(part(0, 70), Math.max(1.03 * part(0, 58), intro), anno);
    const v = part(78, 88), reveal = -15 + 130 * (v < 0.5 ? 2 * v * v : 1 - 2 * (1 - v) ** 2);
    const mask = 'linear-gradient(to top, #000 ' + (reveal - 14) + '%, transparent ' + reveal + '%)';
    const photo = find('photo');
    photo.style.webkitMaskImage = mask;
    photo.style.maskImage = mask;
    find('flash').style.opacity = 0.35 * part(78, 81) * (1 - part(85, 90));
    find('hero').style.opacity = part(93, 99);
    this.el.querySelectorAll('[data-caption]').forEach((el, n) => {
      const [a, b] = CAPTIONS[n], enter = 1 - (1 - part(a, a + 3)) ** 3, leave = part(b, b + 2.5) ** 2;
      el.style.opacity = enter * (1 - leave);
      el.style.transform = 'translateY(' + (28 * (1 - enter) - 28 * leave) + 'px)';
    });
    this.label(find('labels'), live ? anno : 0);
  }
  // Floor levels and grid letters that follow the structure
  label(canvas, anno) {
    canvas.style.opacity = anno;
    if (anno <= 0) return;
    const w = canvas.clientWidth, h = canvas.clientHeight, ratio = Math.max(window.devicePixelRatio || 1, 2), ctx = canvas.getContext('2d');
    if (canvas.width !== Math.round(w * ratio)) { canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.font = Math.max(6, Math.min(10, w / 120)) + 'px ' + this.font;
    ctx.letterSpacing = '0.18em';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    for (const [text, at] of this.tower.labels) { const q = this.tower.project(at); if (q) ctx.fillText(text, q[0], q[1]); }
  }
}
