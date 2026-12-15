/**
 * Earth to Moon distance, the way MoonToolX calculates it: Chebyshev series from JPL DE440.
 * public/data/moon.bin is a ten year excerpt (December 2026 to December 2036) of the app's moon_de440.bin.
 */
export type Ephemeris = {start: number; days: number; sets: number; order: number; c: Float64Array};

const UNIX_EPOCH_JD = 2440587.5;
const TT_MINUS_UTC = 69.184;

export async function loadEphemeris(url: string): Promise<Ephemeris> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`moon.bin: ${response.status}`);
  const buffer = await response.arrayBuffer();
  const head = new DataView(buffer);
  return {
    start: head.getFloat64(0, true),
    days: head.getFloat64(8, true),
    sets: head.getUint32(16, true),
    order: head.getUint32(20, true),
    c: new Float64Array(buffer, 24),
  };
}

/** Distance between the centres in km, or undefined outside the excerpt. */
export function distance(e: Ephemeris, ms: number): number | undefined {
  const offset = ms / 86_400_000 + UNIX_EPOCH_JD + TT_MINUS_UTC / 86_400 - e.start;
  const set = Math.floor(offset / e.days);
  if (set < 0 || set >= e.sets) return undefined;
  const t = (2 * (offset - set * e.days)) / e.days - 1;
  let sum = 0;
  for (let axis = 0; axis < 3; axis++) {
    const b = (set * 3 + axis) * e.order;
    let t0 = 1;
    let t1 = t;
    let p = e.c[b] + e.c[b + 1] * t;
    for (let n = 2; n < e.order; n++) {
      [t0, t1] = [t1, 2 * t * t1 - t0];
      p += e.c[b + n] * t1;
    }
    sum += p * p;
  }
  return Math.sqrt(sum);
}

/** Nearest and farthest point in the 12 months after `from`, sampled every 30 minutes. */
export function extremes(e: Ephemeris, from: number) {
  let near = {km: Infinity, at: from};
  let far = {km: 0, at: from};
  for (let at = from; at < from + 365 * 86_400_000; at += 1_800_000) {
    const km = distance(e, at);
    if (km === undefined) break;
    if (km < near.km) near = {km, at};
    if (km > far.km) far = {km, at};
  }
  return {near, far};
}
