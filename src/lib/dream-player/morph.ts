// Blur morph between two RGBA frames of the same size: both frames are blurred, cross-faded,
// then sharpened back, so one dream dissolves into the next instead of cutting.

/** Separable box blur, applied in place via a scratch buffer. Three passes approximate a Gaussian. */
function boxBlur(pixels: Float32Array, width: number, height: number, radius: number): void {
  if (radius < 1) return;
  const scratch = new Float32Array(pixels.length);
  const span = radius * 2 + 1;
  const pass = (source: Float32Array, target: Float32Array, horizontal: boolean) => {
    const lines = horizontal ? height : width;
    const length = horizontal ? width : height;
    for (let line = 0; line < lines; line++) {
      for (let channel = 0; channel < 3; channel++) {
        const index = (position: number) => {
          const clamped = Math.min(length - 1, Math.max(0, position));
          return ((horizontal ? line * width + clamped : clamped * width + line) << 2) + channel;
        };
        let sum = 0;
        for (let offset = -radius; offset <= radius; offset++) sum += source[index(offset)] ?? 0;
        for (let position = 0; position < length; position++) {
          target[index(position)] = sum / span;
          sum += (source[index(position + radius + 1)] ?? 0) - (source[index(position - radius)] ?? 0);
        }
      }
    }
  };
  for (let iteration = 0; iteration < 3; iteration++) {
    pass(pixels, scratch, true);
    pass(scratch, pixels, false);
  }
}

const smoothstep = (t: number) => t * t * (3 - 2 * t);

/**
 * The frame at progress t in [0, 1] of a morph from `from` to `to`.
 * The blur peaks halfway (`maxRadius` pixels) and both ends are the unblurred frames.
 */
export function morphFrame(
  from: Uint8ClampedArray,
  to: Uint8ClampedArray,
  width: number,
  height: number,
  t: number,
  maxRadius = 5,
): Uint8ClampedArray<ArrayBuffer> {
  const radius = Math.round(maxRadius * Math.sin(Math.PI * Math.min(1, Math.max(0, t))));
  const a = Float32Array.from(from);
  const b = Float32Array.from(to);
  boxBlur(a, width, height, radius);
  boxBlur(b, width, height, radius);
  const mix = smoothstep(t);
  const out = new Uint8ClampedArray(from.length);
  for (let i = 0; i < out.length; i++) {
    out[i] = (i & 3) === 3 ? 255 : (a[i] ?? 0) * (1 - mix) + (b[i] ?? 0) * mix;
  }
  return out;
}
