export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

/** Hermite smoothstep between two edges. */
export const smoothstep = (edge0: number, edge1: number, value: number) => {
  const span = edge1 - edge0 || 1;
  const t = clamp((value - edge0) / span);
  return t * t * (3 - 2 * t);
};

/** Deterministic PRNG so the lattice is identical on every load. */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
