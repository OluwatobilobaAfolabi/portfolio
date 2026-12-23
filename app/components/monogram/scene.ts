/*
 * Turns a monogram on its vertical axis, in plain WebGL. What it looks like is
 * up to the design it is given: ribbon.ts, or the earlier chrome.ts.
 */

export type Design = {
  /** Position, normal, then two numbers for the fragment shader's own use. */
  buildMesh(): Float32Array;
  fragment: string;
  /** The still shown to people who ask for less motion, in radians. */
  restingAngle: number;
  /** Slows the turn at the front and back and hurries it past the sides.
      0 is an even turn; 0.5 would stop at the front. */
  linger?: number;
};

export const CAMERA = 9;
const HALF_HEIGHT = 1.28; // what the canvas shows, at the letters' centre

const VERTEX = `
attribute vec3 position;
attribute vec3 normal;
attribute vec2 extra;
uniform float angle;
uniform float aspect;
varying vec3 vNormal;
varying vec3 vWorld;
varying vec3 vLocal;
varying vec2 vExtra;
void main() {
  float c = cos(angle), s = sin(angle);
  mat3 turn = mat3(c, 0., -s, 0., 1., 0., s, 0., c);
  vec3 p = turn * position;
  vNormal = turn * normal;
  vWorld = p;
  vLocal = position;
  vExtra = extra;
  float depth = ${CAMERA.toFixed(1)} - p.z;
  float zoom = ${(CAMERA / HALF_HEIGHT).toFixed(4)};
  // near 5, far 13
  gl_Position = vec4(p.x * zoom / aspect, p.y * zoom, (18. * depth - 130.) / 8., depth);
}`;

const SECONDS_PER_TURN = 18;
export class MonogramScene {
  private frame = 0;
  private last = 0;
  private angle = 0;
  private paused = false;
  private visible = true;
  private draw: (() => void) | null = null;
  private readonly still = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );
  private readonly watchers: { disconnect(): void }[];

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly design: Design,
    private readonly onReady: () => void,
  ) {
    this.setup();

    const resize = new ResizeObserver(() => this.draw?.());
    resize.observe(canvas);
    const onScreen = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.play();
    });
    onScreen.observe(canvas);
    const theme = new MutationObserver(() => this.draw?.());
    theme.observe(document.documentElement, { attributeFilter: ["class"] });
    this.watchers = [resize, onScreen, theme];

    this.still.addEventListener("change", this.play);
    canvas.addEventListener("webglcontextlost", this.lost);
    canvas.addEventListener("webglcontextrestored", this.setup);
  }

  setPaused(paused: boolean) {
    this.paused = paused;
    this.play();
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.watchers.forEach((watcher) => watcher.disconnect());
    this.still.removeEventListener("change", this.play);
    this.canvas.removeEventListener("webglcontextlost", this.lost);
    this.canvas.removeEventListener("webglcontextrestored", this.setup);
    this.draw = null;
  }

  private lost = (event: Event) => {
    event.preventDefault();
    cancelAnimationFrame(this.frame);
    this.draw = null;
  };

  private play = () => {
    cancelAnimationFrame(this.frame);
    if (!this.draw) return;
    if (this.still.matches) this.angle = this.design.restingAngle;
    this.draw();
    this.last = 0;
    if (!this.still.matches && !this.paused && this.visible)
      this.frame = requestAnimationFrame(this.tick);
  };

  private tick = (now: number) => {
    // A long gap means the tab was hidden: carry on from where it stopped.
    const seconds = this.last ? Math.min((now - this.last) / 1000, 0.1) : 0;
    this.last = now;
    this.angle += (seconds / SECONDS_PER_TURN) * Math.PI * 2;
    this.draw?.();
    this.frame = requestAnimationFrame(this.tick);
  };

  private setup = () => {
    const { canvas } = this;
    const gl = canvas.getContext("webgl", { antialias: true });
    if (!gl) return;

    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, this.design.fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const mesh = this.design.buildMesh();
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
    ["position", "normal", "extra"].forEach((name, i) => {
      const at = gl.getAttribLocation(program, name);
      if (at < 0) return; // unused, so compiled away
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, i < 2 ? 3 : 2, gl.FLOAT, false, 32, i * 12);
    });
    gl.enable(gl.DEPTH_TEST);

    const angle = gl.getUniformLocation(program, "angle");
    const aspect = gl.getUniformLocation(program, "aspect");
    const light = gl.getUniformLocation(program, "light");

    this.draw = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(canvas.clientWidth * ratio);
      const height = Math.round(canvas.clientHeight * ratio);
      if (!width || !height) return;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const { linger = 0 } = this.design;
      gl.uniform1f(angle, this.angle - linger * Math.sin(this.angle * 2));
      gl.uniform1f(aspect, width / height);
      gl.uniform1f(
        light,
        document.documentElement.classList.contains("dark") ? 0 : 1,
      );
      gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 8);
    };
    this.onReady();
    this.play();
  };
}
