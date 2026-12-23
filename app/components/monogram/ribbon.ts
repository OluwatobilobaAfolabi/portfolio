/*
 * A blackletter "TA" bent out of chrome ribbon. Each stroke is a curve
 * drawn with a broad nib held at a slant: the ribbon spans from the curve to
 * the same curve moved along the nib. Because the nib also points out of the
 * page, the strokes are true ribbons in space and keep their shape on the turn.
 * They also slant through the depth, each its own way, so they are never all
 * seen edge on at once.
 */

import { STUDIO } from "./chrome";
import { CAMERA, type Design } from "./scene";

/** x and y on a 1024 grid, y down. */
type Knot = {
  at: [number, number];
  /** The same place on the ribbon's near edge. */
  near: [number, number];
  /** The way from one to the other, even where they meet in a point. */
  nib: [number, number];
  /** How much of the nib touches the page: 0 draws a point. */
  press: number;
  /** Distance towards the viewer. */
  z: number;
};

type Stroke = {
  /** x, y, then optionally the press. */
  points: ([number, number] | [number, number, number])[];
  /** The nib at the start and, if it turns, at the end. */
  nib: [number, number];
  nibEnd?: [number, number];
  /** The near edge point by point, for a stroke one nib could not draw. */
  near?: [number, number][];
  /** How far the near edge stands out from the far one. */
  lift: number;
  /** Depth of the far edge, at the start and end. */
  z: [number, number];
};

const STROKES: Stroke[] = [
  // T: the bowl
  {
    points: [
      [386, 290, 0],
      [352, 326, 0.8],
      [326, 376],
      [312, 430],
      [313, 484],
      [332, 542],
      [370, 590],
      [424, 621],
      [478, 628],
      [530, 619],
    ],
    nib: [-78, 62],
    lift: 80,
    z: [-60, -200],
  },
  // T: the short stem
  {
    points: [
      [458, 268, 0.95],
      [474, 268],
      [481, 306],
      [482, 350],
      [482, 420],
      [482, 484],
      [477, 508],
      [462, 526],
    ],
    nib: [-88, 61],
    lift: 80,
    z: [-110, -110],
  },
  // T: the bar, curled at both ends
  {
    points: [
      [281, 305, 0.95],
      [248, 307],
      [222, 296],
      [207, 271],
      [205, 236],
      [224, 192],
      [262, 160],
      [312, 152],
      [380, 164],
      [470, 188],
      [550, 208],
      [622, 216],
      [670, 210],
      [702, 191, 0.85],
      [714, 164, 0.68],
      [706, 140, 0.6],
      [684, 125, 0.54],
      [650, 127, 0.5],
    ],
    nib: [-65, 72],
    lift: 100,
    z: [90, -70],
  },
  // A: the thin leg
  {
    points: [
      [612, 372],
      [576, 464],
      [538, 562],
      [500, 660],
      [456, 774],
    ],
    nib: [-37, -12],
    lift: 30,
    z: [-70, -10],
  },
  // A: the main stem, hooked at both ends
  {
    points: [
      [634, 316],
      [642, 295],
      [658, 287],
      [672, 326],
      [702, 432],
      [746, 560],
      [792, 692],
      [816, 750],
      [852, 783],
      [883, 769, 0.92],
      [897, 740, 0.7],
      [892, 712, 0.46],
      [873, 694, 0.3],
    ],
    nib: [-84, 40],
    near: [
      [531, 394],
      [540, 374],
      [560, 370],
      [592, 400],
      [619, 474],
      [660, 600],
      [712, 752],
      [740, 815],
      [795, 843],
      [830, 824],
      [856, 782],
      [864, 738],
      [856, 712],
    ],
    lift: 80,
    z: [-30, 50],
  },
  // A: the crossbar, from behind the leg to in front of the stem
  {
    points: [
      [520, 622],
      [546, 605],
      [578, 599],
      [620, 615],
      [662, 634],
      [688, 626, 0.8],
      [700, 602, 0.1],
    ],
    nib: [-52, 62],
    nibEnd: [-60, 58],
    lift: 50,
    z: [-110, 125],
  },
  // A: the foot
  {
    points: [
      [587, 740, 0.1],
      [577, 766, 0.75],
      [544, 783],
      [496, 774],
      [430, 747],
      [368, 736],
      [314, 742],
      [272, 769, 0.92],
      [253, 812, 0.78],
      [259, 850, 0.64],
      [282, 875, 0.54],
      [319, 880, 0.44],
    ],
    nib: [-62, 67],
    lift: 85,
    z: [110, -70],
  },
];

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** A curve through `points` at `t` of the way from point `i` to the next.
    Tangents are scaled by spacing, so uneven points do not make it overshoot. */
function follow(points: number[][], i: number, t: number): [number, number] {
  const last = points.length - 1;
  const [a, b, c, d] = [-1, 0, 1, 2].map(
    (k) => points[Math.max(0, Math.min(last, i + k))],
  );
  const span = (p: number[], q: number[]) =>
    Math.sqrt(Math.hypot(q[0] - p[0], q[1] - p[1])) || 1e-3;
  const [before, here, after] = [span(a, b), span(b, c), span(c, d)];
  const along = (axis: 0 | 1) => {
    const [p, q, r, s] = [a[axis], b[axis], c[axis], d[axis]];
    const leave =
      i === 0
        ? r - q
        : here *
          ((q - p) / before - (r - p) / (before + here) + (r - q) / here);
    const arrive =
      i === last - 1
        ? r - q
        : here * ((r - q) / here - (s - q) / (here + after) + (s - r) / after);
    return (
      (2 * t ** 3 - 3 * t ** 2 + 1) * q +
      (t ** 3 - 2 * t ** 2 + t) * leave +
      (3 * t ** 2 - 2 * t ** 3) * r +
      (t ** 3 - t ** 2) * arrive
    );
  };
  return [along(0), along(1)];
}

/** Follows both edges of a stroke, `steps` knots to each point. */
function trace(
  { points, nib, nibEnd = nib, near, z }: Stroke,
  steps: number,
): Knot[] {
  const last = points.length - 1;
  // The nib has finished turning by halfway
  const nibAt = (i: number): [number, number] => {
    const turned = Math.min(1, (i / last) * 2);
    return [mix(nib[0], nibEnd[0], turned), mix(nib[1], nibEnd[1], turned)];
  };
  const nearPoints =
    near ??
    points.map(([x, y, press = 1], i) => [
      x + nibAt(i)[0] * press,
      y + nibAt(i)[1] * press,
    ]);

  return Array.from({ length: last * steps + 1 }, (_, k) => {
    const i = Math.min(last - 1, Math.floor(k / steps));
    const t = k / steps - i;
    const at = follow(points, i, t);
    const nearAt = follow(nearPoints, i, t);
    return {
      at,
      near: nearAt,
      nib: near ? [nearAt[0] - at[0], nearAt[1] - at[1]] : nibAt(i + t),
      press: mix(points[i][2] ?? 1, points[i + 1][2] ?? 1, t),
      z: mix(z[0], z[1], (i + t) / last),
    };
  });
}

const CENTRE = 519;
const UNIT = 397; // half the monogram's height becomes 1
const HALF_THICKNESS = 6.5;
const ROUNDING = 3; // of the edges

type Vector = [number, number, number];
const cross = (a: Vector, b: Vector): Vector => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const unit = (v: Vector): Vector => {
  const length = Math.hypot(...v) || 1;
  return [v[0] / length, v[1] / length, v[2] / length];
};

type ProfilePoint = {
  /** Which corner this belongs to: far or near edge, upper or lower face. */
  end: 0 | 1;
  /** From that corner, along the nib and along the face's direction. */
  offset: [number, number];
  normal: [number, number];
};

/** The ribbon cut across: a thin bar with rounded corners. */
const PROFILE: ProfilePoint[] = (
  [
    [0, Math.PI], // far, upper: turning from the edge to the face
    [1, Math.PI / 2],
    [1, 0],
    [0, -Math.PI / 2],
  ] as const
).flatMap(([end, start]) =>
  [0, 1, 2].map((step) => {
    const angle = start - (step / 2) * (Math.PI / 2);
    const [c, s] = [Math.cos(angle), Math.sin(angle)];
    const upper = start === Math.PI || start === Math.PI / 2 ? 1 : -1;
    return {
      end,
      offset: [
        (end ? -1 : 1) * ROUNDING + c * ROUNDING,
        upper * (HALF_THICKNESS - ROUNDING) + s * ROUNDING,
      ],
      normal: [c, s],
    };
  }),
);

/** The extra pair is the distance to the two nearest edges. */
function buildMesh(): Float32Array {
  const out: number[] = [];

  for (const stroke of STROKES) {
    const knots = trace(stroke, 10);
    const sections = knots.map(({ at, near: end, nib, press, z }, i) => {
      const from = knots[Math.max(0, i - 1)];
      const to = knots[Math.min(knots.length - 1, i + 1)];
      const along = unit([
        to.at[0] - from.at[0],
        from.at[1] - to.at[1],
        to.z - from.z,
      ]);
      const across: Vector = unit([nib[0], -nib[1], stroke.lift]);
      const normal = unit(cross(across, along));
      const far: Vector = [at[0] - CENTRE, CENTRE - at[1], z];
      const near: Vector = [
        end[0] - CENTRE,
        CENTRE - end[1],
        z + stroke.lift * press,
      ];
      const width = Math.hypot(...near.map((v, k) => v - far[k]));
      // Square to the face, for the edges to be lit by
      const outward = unit(cross(along, normal));
      const ring = PROFILE.map((corner) => {
        const base = corner.end ? near : far;
        const [u, w] = corner.offset;
        return {
          position: base.map(
            (v, k) => (v + across[k] * u + normal[k] * w) / UNIT,
          ),
          normal: outward.map(
            (v, k) => v * corner.normal[0] + normal[k] * corner.normal[1],
          ),
        };
      });
      return { ring, width, along };
    });

    const vertex = (
      { position, normal }: { position: number[]; normal: number[] },
      extra: [number, number],
    ) => out.push(...position, ...normal, ...extra);

    for (let i = 0; i + 1 < sections.length; i++) {
      const [a, b] = [sections[i], sections[i + 1]];
      PROFILE.forEach((_, j) => {
        const k = (j + 1) % PROFILE.length;
        // Every third side is flat: a face or an edge. The rest are corners.
        const flat = j % 3 === 2;
        const span = (section: typeof a) =>
          !flat ? 0 : j % 6 === 2 ? section.width : HALF_THICKNESS * 2;
        const start = (section: typeof a) =>
          [0, span(section)] as [number, number];
        const end = (section: typeof a) =>
          [span(section), 0] as [number, number];
        vertex(a.ring[j], start(a));
        vertex(a.ring[k], end(a));
        vertex(b.ring[k], end(b));
        vertex(a.ring[j], start(a));
        vertex(b.ring[k], end(b));
        vertex(b.ring[j], start(b));
      });
    }
    for (const [cap, way] of [
      [sections[0], -1],
      [sections[sections.length - 1], 1],
    ] as const) {
      const normal = cap.along.map((v) => v * way);
      for (let j = 1; j + 1 < PROFILE.length; j++)
        for (const k of [0, j, j + 1])
          vertex({ position: cap.ring[k].position, normal }, [3, 3]);
    }
  }
  return new Float32Array(out);
}

/** The strokes seen straight on, as SVG paths. With `inDepth`, nearer parts
    are larger, which lines them up with the metal facing front. */
export function flatOutlines(inDepth = false) {
  const project = ([x, y]: [number, number], z: number): [number, number] => {
    const size = inDepth ? CAMERA / (CAMERA - z / UNIT) : 1;
    return [CENTRE + (x - CENTRE) * size, CENTRE + (y - CENTRE) * size];
  };
  return STROKES.map((stroke) => {
    const knots = trace(stroke, 4).map(({ at, near, press, z }) => ({
      at: project(at, z),
      near: project(near, z + stroke.lift * press),
    }));
    const quads = knots.slice(1).map((to, i) => {
      const from = knots[i];
      const spots = [from.at, from.near, to.near, to.at];
      return `M${spots.map((spot) => spot.map(Math.round)).join("L")}Z`;
    });
    return quads.join("");
  });
}

const FRAGMENT = `
precision highp float;
uniform float light;
varying vec3 vNormal;
varying vec3 vWorld;
varying vec3 vLocal;
varying vec2 vExtra;

${STUDIO}
void main() {
  vec3 view = normalize(vec3(0., 0., ${CAMERA.toFixed(1)}) - vWorld);
  // A slight unevenness, so the straight strokes catch moving streaks too
  vec3 wave = vec3(
    sin(vLocal.y * 2.1 + vLocal.x * 1.3) + .5 * sin(vLocal.x * 3.7 - vLocal.y * 1.9),
    sin(vLocal.x * 1.9 - vLocal.y * 1.1 + 1.) + .5 * sin(vLocal.y * 3.3 + vLocal.x * 2.3),
    0.);
  vec3 n = normalize(normalize(vNormal) + wave * .13);
  vec3 r = reflect(-view, n);
  // Ribbons tilt far more than upright letters do. Left alone they would mirror
  // little but the white ceiling and the blue floor
  r = normalize(r * vec3(1., r.y > 0. ? .52 : .36, 1.));
  float edge = pow(1. - max(dot(n, view), 0.), 4.);
  vec3 colour = studio(r) * mix(vec3(.86, .89, .96), vec3(1.), edge);
  colour += edge * .25;

  // The rounded edges of the sheet catch the light all the way round
  float rim = 1. - smoothstep(.8, 2.2, min(vExtra.x, vExtra.y));
  colour = mix(colour, vec3(.95, .98, 1.08), rim * .4);
  // What is further back sits in the shade of what is in front
  colour *= mix(.74, 1.05, smoothstep(-.7, .3, vWorld.z));

  // On a light page the metal is a shade darker, to hold its outline
  colour *= mix(1., .72, light);
  colour = (colour * (1. + colour * .18)) / (1. + colour * .62);
  gl_FragColor = vec4(pow(colour, vec3(.8)), 1.);
}`;

/** Kept once built, so coming back to the page costs nothing. */
let mesh: Float32Array | null = null;

export const RIBBON: Design = {
  buildMesh: () => (mesh ??= buildMesh()),
  fragment: FRAGMENT,
  restingAngle: 0,
  linger: 0.42,
};
