// Small 2D physics of rotated rectangles (separating axes and impulses) for the pile of logos.
export type Body = {
  x: number;
  y: number;
  a: number;
  vx: number;
  vy: number;
  va: number;
  hw: number;
  hh: number;
  /** A parked body stays in place until something hits it. */
  parked: boolean;
  target: { x: number; y: number } | null;
};

export const makeBody = (x: number, y: number, hw: number, hh: number, parked = false): Body => ({
  x,
  y,
  hw,
  hh,
  parked,
  a: 0,
  vx: 0,
  vy: 0,
  va: 0,
  target: null, // prettier-ignore
});

type Vec = [number, number];
const corners = (b: Body): Vec[] => {
  const c = Math.cos(b.a);
  const s = Math.sin(b.a);
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [
    b.x + i * b.hw * c - j * b.hh * s,
    b.y + i * b.hw * s + j * b.hh * c,
  ]); // prettier-ignore
};
const invMass = (b: Body) => (b.parked ? 0 : 1 / (b.hw * b.hh));
const invInertia = (b: Body) => (b.parked ? 0 : (3 * invMass(b)) / (b.hw ** 2 + b.hh ** 2));

const contains = (b: Body, [px, py]: Vec) => {
  const c = Math.cos(b.a);
  const s = Math.sin(b.a);
  const dx = px - b.x;
  const dy = py - b.y;
  return Math.abs(dx * c + dy * s) <= b.hw + 0.5 && Math.abs(dy * c - dx * s) <= b.hh + 0.5;
};

/** Impulse at the point p, the normal goes from A to B. B may be a wall (null). */
function push(A: Body, B: Body | null, [px, py]: Vec, nx: number, ny: number, share: number) {
  const rax = px - A.x, ray = py - A.y; // prettier-ignore
  const rbx = B ? px - B.x : 0, rby = B ? py - B.y : 0; // prettier-ignore
  const ma = invMass(A), ia = invInertia(A); // prettier-ignore
  const mb = B ? invMass(B) : 0, ib = B ? invInertia(B) : 0; // prettier-ignore
  const relative = () => [
    (B ? B.vx - B.va * rby : 0) - (A.vx - A.va * ray),
    (B ? B.vy + B.va * rbx : 0) - (A.vy + A.va * rax),
  ];
  const apply = (jx: number, jy: number) => {
    A.vx -= jx * ma;
    A.vy -= jy * ma;
    A.va -= (rax * jy - ray * jx) * ia;
    if (!B) return;
    B.vx += jx * mb;
    B.vy += jy * mb;
    B.va += (rbx * jy - rby * jx) * ib;
  };
  const mass = (ux: number, uy: number) =>
    ma + mb + (rax * uy - ray * ux) ** 2 * ia + (rbx * uy - rby * ux) ** 2 * ib;

  let [rx, ry] = relative();
  const vn = rx * nx + ry * ny;
  if (vn >= 0) return;
  const bounce = vn < -120 ? 0.3 : 0;
  const j = ((-(1 + bounce) * vn) / mass(nx, ny)) * share;
  apply(j * nx, j * ny);

  [rx, ry] = relative();
  const vt = -rx * ny + ry * nx;
  const jt = Math.max(-0.45 * j, Math.min(0.45 * j, (-vt / mass(-ny, nx)) * share));
  apply(-jt * ny, jt * nx);
}

function collide(A: Body, B: Body) {
  const dx = B.x - A.x;
  const dy = B.y - A.y;
  if (dx * dx + dy * dy > (Math.hypot(A.hw, A.hh) + Math.hypot(B.hw, B.hh)) ** 2) return;

  const ca = corners(A);
  const cb = corners(B);
  let depth = Infinity;
  let nx = 0;
  let ny = 0;
  for (const angle of [A.a, A.a + Math.PI / 2, B.a, B.a + Math.PI / 2]) {
    const ux = Math.cos(angle);
    const uy = Math.sin(angle);
    const pa = ca.map((p) => p[0] * ux + p[1] * uy);
    const pb = cb.map((p) => p[0] * ux + p[1] * uy);
    const overlap = Math.min(Math.max(...pa) - Math.min(...pb), Math.max(...pb) - Math.min(...pa));
    if (overlap <= 0) return;
    if (overlap < depth) {
      depth = overlap;
      const sign = dx * ux + dy * uy < 0 ? -1 : 1;
      nx = ux * sign;
      ny = uy * sign;
    }
  }

  // A hit wakes the parked body
  if (A.parked !== B.parked) {
    const moving = A.parked ? B : A;
    if (Math.hypot(moving.vx, moving.vy) > 60) A.parked = B.parked = false;
  }

  const points = [...ca.filter((p) => contains(B, p)), ...cb.filter((p) => contains(A, p))];
  if (!points.length) points.push([(A.x + B.x) / 2, (A.y + B.y) / 2]);
  for (const p of points) push(A, B, p, nx, ny, 1 / points.length);

  const total = invMass(A) + invMass(B);
  if (!total) return;
  const fix = (Math.max(depth - 0.5, 0) * 0.35) / total;
  A.x -= nx * fix * invMass(A);
  A.y -= ny * fix * invMass(A);
  B.x += nx * fix * invMass(B);
  B.y += ny * fix * invMass(B);
}

const STEPS = 4;
export function step(bodies: Body[], width: number, height: number, frame: number) {
  const dt = Math.min(frame, 1 / 30) / STEPS;
  for (let n = 0; n < STEPS; n++) {
    for (const b of bodies) {
      if (b.parked) continue;
      if (b.target) {
        b.vx = Math.max(-2600, Math.min(2600, (b.target.x - b.x) * 18));
        b.vy = Math.max(-2600, Math.min(2600, (b.target.y - b.y) * 18));
        b.va *= 0.96;
      } else {
        b.vy += 2200 * dt;
        b.va *= 0.998;
      }
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.a += b.va * dt;
    }
    for (let i = 0; i < bodies.length; i++)
      for (let j = i + 1; j < bodies.length; j++)
        if (!bodies[i].parked || !bodies[j].parked) collide(bodies[i], bodies[j]);

    for (const b of bodies) {
      // Calms bodies that are almost still, so the pile does not jitter
      if (!b.target && Math.hypot(b.vx, b.vy) < 24 && Math.abs(b.va) < 0.4) {
        b.vx *= 0.6;
        b.vy *= 0.6;
        b.va *= 0.6;
      }
      if (b.parked) continue;
      const cs = corners(b);
      const planes: [number, number, (p: Vec) => number][] = [
        [0, 1, (p) => p[1] - height],
        [0, -1, (p) => -p[1]],
        [1, 0, (p) => p[0] - width],
        [-1, 0, (p) => -p[0]],
      ];
      for (const [nx, ny, distance] of planes) {
        const hits = cs.filter((p) => distance(p) > 0);
        if (!hits.length) continue;
        for (const p of hits) push(b, null, p, nx, ny, 1 / hits.length);
        const deepest = Math.max(...hits.map(distance));
        b.x -= nx * deepest * 0.6;
        b.y -= ny * deepest * 0.6;
      }
    }
  }
}

export const transform = (b: Body, homeX: number, homeY: number) =>
  `translate(${(b.x - homeX).toFixed(2)}px, ${(b.y - homeY).toFixed(2)}px) rotate(${b.a.toFixed(4)}rad)`;
