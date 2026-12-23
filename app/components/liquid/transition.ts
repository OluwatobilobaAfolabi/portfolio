/*
 * The liquid way into a case study. The artwork grows from its card to fill the
 * window while it starts to ripple, melts, then tears open onto the new page.
 * It is one canvas laid over everything, so the pages know nothing about it.
 */

const GROW = 760; // ms, card to full window
const MELT = 1300; // ms, still picture to full liquid
const OPEN = 1150; // ms, liquid to clear page
/** The most one frame may move things on, so a slow frame is never a jump. */
const LONGEST_FRAME = 1000 / 30;
/** How long to wait for the page's first image before opening anyway. */
const IMAGE_WAIT = 600;
/** How long to wait for the page itself. */
const PAGE_WAIT = 8000;

const VERTEX = `#version 300 es
in vec2 corner;
void main() { gl_Position = vec4(corner, 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D art;
uniform vec2 window;
uniform vec4 frame;    // left, top, width, height
uniform float artShape;
uniform float time;
uniform float melt;    // 0 still, 1 liquid
uniform float open;    // 0 closed, 1 gone
out vec4 colour;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float layers(vec2 p) {
  return noise(p) * .68 + noise(p * 2.03 + 7.3) * .26 + noise(p * 4.1 + 2.9) * .06;
}

void main() {
  vec2 at = vec2(gl_FragCoord.x, window.y - gl_FragCoord.y);
  float unit = min(window.x, window.y);
  vec2 p = at / unit * 2.1;

  // Noise bent by noise, which folds the picture the way liquid does
  vec2 bend = vec2(layers(p + time * .3), layers(p.yx + 5.2 - time * .26));
  vec2 flow = vec2(layers(p + bend * 2.6 + 1.7), layers(p + bend * 2.6 + 9.2)) - .5;

  // The frame's own edge wobbles a little, the picture inside it a lot
  vec2 edge = (at + flow * unit * .14 * melt - frame.xy) / frame.zw;
  vec2 reach = min(edge, 1. - edge) * frame.zw;
  float inside = clamp(min(reach.x, reach.y) + .5, 0., 1.);
  if (inside <= 0.) { colour = vec4(0.); return; }

  float shape = frame.z / frame.w;
  vec2 cover = shape > artShape ? vec2(1., artShape / shape) : vec2(shape / artShape, 1.);
  vec2 local = (at - frame.xy) / frame.zw;
  vec2 pull = flow * (melt * .72 + open * .3);
  vec2 uv = (local + pull - .5) * cover + .5;
  vec3 ink = vec3(texture(art, uv + pull * .007).r,
                  texture(art, uv).g,
                  texture(art, uv - pull * .007).b);

  // Light catching the folds
  float height = layers(p + bend * 2.6 + 1.7);
  vec2 slope = vec2(dFdx(height), dFdy(height)) * unit;
  float shine = pow(clamp(dot(normalize(vec3(-slope * .35, 1.)), normalize(vec3(-.5, .6, .62))), 0., 1.), 14.);
  ink += shine * .3 * melt;

  // Opens where the liquid is thinnest, with a bright lip around each hole
  float depth = clamp((height - .22) / .56, 0., 1.);
  float level = mix(-.12, 1.12, open);
  float soft = max(fwidth(depth) * 1.5, .008);
  float cover2 = smoothstep(level - soft, level + soft, depth);
  float lip = (1. - smoothstep(0., .1, depth - level)) * smoothstep(0., .15, open);
  ink = mix(ink, ink * .55 + .32, lip * .7);

  float alpha = inside * cover2;
  colour = vec4(ink * alpha, alpha);
}`;

type Box = { left: number; top: number; width: number; height: number };

let running = false;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
/** Starts and stops with no jolt: speed and acceleration are both zero. */
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** Built once and kept, so only the first page pays for the shaders. */
let scene: Scene | null = null;

/** Gets the effect ready while the visitor is reading, not when they click. */
export function warmUp() {
  scene ??= createScene();
}

/**
 * Plays the transition from `from`, calling `navigate` once the artwork covers
 * the window. Without WebGL 2 it simply navigates.
 */
export function flowInto(
  artwork: HTMLCanvasElement,
  from: Box,
  navigate: () => void,
) {
  if (running) return;
  warmUp();
  if (!scene) {
    navigate();
    return;
  }

  const { canvas, load, draw, rest } = scene;
  running = true;
  load(artwork);
  document.body.append(canvas);

  const leaving = location.pathname;
  let last = performance.now();
  let clock = 0;
  let arrived = 0;
  let opened = 0;

  let left = false;
  const leave = () => {
    if (left) return;
    left = true;
    navigate();
  };
  // Frames stop in a hidden tab; this gets the visitor to the page regardless
  setTimeout(leave, GROW * 3);

  const tick = () => {
    const now = performance.now();
    clock += Math.min(now - last, LONGEST_FRAME);
    last = now;

    if (!arrived && location.pathname !== leaving) arrived = now;
    if (!opened && clock > GROW) {
      const image = document.querySelector<HTMLImageElement>("main img");
      const shown =
        arrived &&
        now > arrived &&
        (!image || image.complete || now - arrived > IMAGE_WAIT);
      if (shown || clock > PAGE_WAIT) {
        opened = clock;
        // The page is on its way in, so let it be used
        canvas.style.pointerEvents = "none";
      }
    }

    const open = opened ? clamp((clock - opened) / OPEN) : 0;
    if (open === 1) {
      running = false;
      canvas.remove();
      rest();
      return;
    }

    const grow = ease(clamp(clock / GROW));
    // Overshoots the window, so the wobbling edge ends up out of sight
    const spill = 0.1 * Math.min(innerWidth, innerHeight);
    const mix = (a: number, b: number) => a + (b - a) * grow;
    draw({
      frame: {
        left: mix(from.left, -spill),
        top: mix(from.top, -spill),
        width: mix(from.width, innerWidth + spill * 2),
        height: mix(from.height, innerHeight + spill * 2),
      },
      time: clock / 1000,
      melt: ease(clamp(clock / MELT)),
      open: ease(open),
    });
    // Only once the window is covered, so the change of page is never seen
    if (clock >= GROW) leave();
    requestAnimationFrame(tick);
  };
  tick();
}

type Frame = { frame: Box; time: number; melt: number; open: number };

type Scene = {
  canvas: HTMLCanvasElement;
  load(artwork: HTMLCanvasElement): void;
  draw(state: Frame): void;
  /** Hands back the memory between transitions. */
  rest(): void;
};

function createScene(): Scene | null {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;z-index:100";
  const gl = canvas.getContext("webgl2", { antialias: false });
  if (!gl) return null;
  // The next link makes a new one
  canvas.addEventListener("webglcontextlost", () => (scene = null));

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "corner");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle that covers the window
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    window: at("window"),
    frame: at("frame"),
    artShape: at("artShape"),
    time: at("time"),
    melt: at("melt"),
    open: at("open"),
  };
  let texture: WebGLTexture | null = null;

  // Some drivers only finish compiling on the first draw
  gl.drawArrays(gl.TRIANGLES, 0, 3);

  return {
    canvas,
    load(artwork) {
      canvas.style.pointerEvents = "auto";
      texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        artwork,
      );
      // Smaller copies to read from where the liquid squeezes the picture, or
      // fine detail would turn jagged and shimmer
      gl.generateMipmap(gl.TEXTURE_2D);
      const set = (name: number, value: number) =>
        gl.texParameteri(gl.TEXTURE_2D, name, value);
      set(gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      // Mirrored, so liquid pulled in from past the edge is still picture
      set(gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
      set(gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
      gl.uniform1f(uniforms.artShape, artwork.width / artwork.height);
    },
    draw({ frame, time, melt, open }) {
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      const width = Math.round(innerWidth * ratio);
      const height = Math.round(innerHeight * ratio);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.uniform2f(uniforms.window, width, height);
      gl.uniform4f(
        uniforms.frame,
        frame.left * ratio,
        frame.top * ratio,
        frame.width * ratio,
        frame.height * ratio,
      );
      gl.uniform1f(uniforms.time, time);
      gl.uniform1f(uniforms.melt, melt);
      gl.uniform1f(uniforms.open, open);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    rest() {
      gl.deleteTexture(texture);
      canvas.width = canvas.height = 1;
    },
  };
}
