/** Fraction of fully erased pixels in the scratch layer. */
export function erasedFraction(pixels: Uint8ClampedArray): number {
  const count = Math.floor(pixels.length / 4);
  if (count === 0) return 0;
  let erased = 0;
  for (let i = 3; i < pixels.length; i += 4) {
    if (pixels[i] === 0) erased++;
  }
  return erased / count;
}