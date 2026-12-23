/*
 * The first "TA": solid chrome letters. The letters are
 * Bricolage Grotesque's own, traced at 1000 units to the em, then given depth
 * and a rounded edge. The metal is a reflection of a studio that exists only in
 * the fragment shader, so there is nothing to download.
 */

import { CAMERA, type Design } from "./scene";

type Point = readonly [number, number];

type Letter = {
  /** Outline first, anticlockwise; then any counter, clockwise. */
  contours: Point[][];
  /** The face, as triangles between the points above in order. */
  face: number[];
  /** Where the letter starts, kerning included. */
  x: number;
};

const T: Letter = {
  x: 0,
  contours: [
    [
      [177, 0],
      [339, 0],
      [339, 530],
      [502, 530],
      [502, 662],
      [14, 662],
      [14, 530],
      [177, 530],
    ],
  ],
  face: [0, 1, 2, 0, 2, 7, 6, 7, 5, 7, 2, 4, 7, 4, 5, 2, 3, 4],
};

const A: Letter = {
  x: 428,
  contours: [
    [
      [4, 0],
      [177, 0],
      [210, 117],
      [447, 117],
      [480, 0],
      [656, 0],
      [435, 662],
      [225, 662],
    ],
    [
      [242, 231],
      [329, 538],
      [416, 231],
    ],
  ],
  face: [
    0, 1, 2, 0, 2, 8, 0, 8, 7, 8, 9, 7, 7, 9, 6, 9, 10, 6, 10, 5, 6, 10, 3, 5,
    3, 4, 5, 2, 3, 10, 2, 10, 8,
  ],
};

const CENTRE: Point = [549, 331];
const UNIT = 331; // half the cap height becomes 1
const HALF_DEPTH = 88;
const BEVEL = 20;
const BEVEL_STEPS = 6;

/** Moves every point of a contour into the letter by `distance`. */
function inset(contour: Point[], distance: number): Point[] {
  const count = contour.length;
  return contour.map((point, i) => {
    const [ax, ay] = inward(contour[(i + count - 1) % count], point);
    const [bx, by] = inward(point, contour[(i + 1) % count]);
    const mitre = distance / (1 + ax * bx + ay * by);
    return [point[0] + (ax + bx) * mitre, point[1] + (ay + by) * mitre];
  });
}

/** The unit normal of an edge, pointing into the letter. */
function inward([ax, ay]: Point, [bx, by]: Point): Point {
  const length = Math.hypot(bx - ax, by - ay);
  return [(ay - by) / length, (bx - ax) / length];
}

/** Position, normal and an unused pair, eight floats a vertex. */
function buildMesh(): Float32Array {
  const out: number[] = [];

  for (const { x, contours, face } of [T, A]) {
    const vertex = (p: Point, z: number, nx: number, ny: number, nz: number) =>
      out.push(
        (p[0] + x - CENTRE[0]) / UNIT,
        (p[1] - CENTRE[1]) / UNIT,
        z / UNIT,
        nx,
        ny,
        nz,
        0,
        0,
      );

    const faces = contours.flatMap((contour) => inset(contour, BEVEL));
    for (const side of [1, -1])
      for (const i of face) vertex(faces[i], side * HALF_DEPTH, 0, 0, side);

    for (const contour of contours) {
      // Rings from the front face, round the edge, along the side, to the back.
      const rings: { points: Point[]; z: number; flat: number; out: number }[] =
        [];
      for (const side of [1, -1])
        for (let i = 0; i <= BEVEL_STEPS; i++) {
          const step = side === 1 ? BEVEL_STEPS - i : i;
          const angle = (step / BEVEL_STEPS) * (Math.PI / 2);
          rings.push({
            points: inset(contour, BEVEL * (1 - Math.cos(angle))),
            z: side * (HALF_DEPTH - BEVEL + BEVEL * Math.sin(angle)),
            flat: side * Math.sin(angle),
            out: Math.cos(angle),
          });
        }

      contour.forEach((point, i) => {
        const j = (i + 1) % contour.length;
        const [nx, ny] = inward(point, contour[j]);
        for (let r = 0; r + 1 < rings.length; r++) {
          const corner = (ring: (typeof rings)[number], k: number) =>
            vertex(
              ring.points[k],
              ring.z,
              -nx * ring.out,
              -ny * ring.out,
              ring.flat,
            );
          const [a, b] = [rings[r], rings[r + 1]];
          corner(a, i);
          corner(b, i);
          corner(b, j);
          corner(a, i);
          corner(b, j);
          corner(a, j);
        }
      });
    }
  }
  return new Float32Array(out);
}

/** What the metal reflects. The ribbon monogram stands in the same room. */
export const STUDIO = `
float box(float v, float centre, float width, float soft) {
  return 1. - smoothstep(width, width + soft, abs(v - centre));
}

// The studio: a dark room, a bright ceiling, strip lights and a blue floor.
vec3 studio(vec3 d) {
  float turn = atan(d.x, d.z);
  vec3 room = mix(vec3(.05, .06, .09), vec3(.30, .33, .40), smoothstep(-.5, .7, d.y));
  room += vec3(1.25, 1.28, 1.35) * smoothstep(.42, .85, d.y);
  room += vec3(1.15, 1.18, 1.25) * box(turn, .55, .22, .22) * box(d.y, .1, .5, .3);
  room += vec3(.75, .80, .95) * box(turn, -.75, .10, .16) * box(d.y, .05, .6, .3);
  room += vec3(.55, .58, .68) * box(abs(turn), 2.3, .3, .4) * box(d.y, .1, .5, .4);
  room += vec3(.10, .22, .85) * smoothstep(-.12, -.7, d.y);
  return room;
}
`;

const FRAGMENT = `
precision highp float;
uniform float light;
varying vec3 vNormal;
varying vec3 vWorld;
varying vec3 vLocal;

${STUDIO}
void main() {
  vec3 view = normalize(vec3(0., 0., ${CAMERA.toFixed(1)}) - vWorld);
  // A slight unevenness, so flat faces catch moving streaks as real chrome does
  vec3 wave = vec3(
    sin(vLocal.y * 2.1 + vLocal.x * 1.3) + .5 * sin(vLocal.x * 3.7 - vLocal.y * 1.9),
    sin(vLocal.x * 1.9 - vLocal.y * 1.1 + 1.) + .5 * sin(vLocal.y * 3.3 + vLocal.x * 2.3),
    0.);
  vec3 n = normalize(normalize(vNormal) + wave * .13);
  vec3 r = reflect(-view, n);
  float edge = pow(1. - max(dot(n, view), 0.), 4.);
  vec3 colour = studio(r) * mix(vec3(.86, .89, .96), vec3(1.), edge);
  colour += edge * .25;
  // On a light page the metal is a shade darker, to hold its outline
  colour *= mix(1., .72, light);
  colour = (colour * (1. + colour * .18)) / (1. + colour * .62);
  gl_FragColor = vec4(pow(colour, vec3(.8)), 1.);
}`;

export const CHROME: Design = {
  buildMesh,
  fragment: FRAGMENT,
  restingAngle: -0.45,
};
