/** Phone and tablet sizes for photos served by a host that resizes on request. */
export function heroSrcSet(src: string): string | undefined {
  if (!src.startsWith('https://images.unsplash.com/') || !/[?&]w=\d+/.test(src)) return undefined;
  return [640, 960, 1600].map((w) => `${src.replace(/([?&])w=\d+/, `$1w=${w}`).replace(/q=\d+/, 'q=70')} ${w}w`).join(', ');
}
