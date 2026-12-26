/**
 * Turns the file an admin picks into a small raster logo for the booking page
 * header. Everything is redrawn on a canvas, so an SVG becomes a plain image
 * and nothing in the file but its pixels reaches the server.
 */

const MAX_WIDTH = 480;
const MAX_HEIGHT = 160;
/** Same limit as the API (LOGO_MAX_BYTES). */
const MAX_BYTES = 60_000;

export const LOGO_ACCEPT = 'image/png,image/jpeg,image/webp,image/svg+xml';

export class LogoError extends Error {
  constructor(public readonly reason: 'type' | 'size') {
    super(reason);
  }
}

function loadImage(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.src = url;
  return img
    .decode()
    .then(() => img)
    .catch(() => {
      throw new LogoError('type');
    })
    .finally(() => URL.revokeObjectURL(url));
}

const bytesOf = (dataUrl: string) =>
  Math.floor(((dataUrl.length - dataUrl.indexOf(',') - 1) * 3) / 4);

export async function prepareLogo(file: File): Promise<string> {
  if (!LOGO_ACCEPT.split(',').includes(file.type)) throw new LogoError('type');
  const img = await loadImage(file);
  // An SVG without a size of its own is drawn at the largest allowed size.
  const width = img.naturalWidth || MAX_WIDTH;
  const height = img.naturalHeight || MAX_HEIGHT;
  const scale = Math.min(1, MAX_WIDTH / width, MAX_HEIGHT / height);

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const context = canvas.getContext('2d');
  if (!context) throw new LogoError('type');
  context.drawImage(img, 0, 0, canvas.width, canvas.height);

  // WebP keeps transparency and is small; PNG where the browser cannot write WebP.
  const attempts: [string, number | undefined][] = [
    ['image/webp', 0.92],
    ['image/webp', 0.8],
    ['image/png', undefined],
    ['image/webp', 0.6],
  ];
  for (const [type, quality] of attempts) {
    const dataUrl = canvas.toDataURL(type, quality);
    if (dataUrl.startsWith(`data:${type};`) && bytesOf(dataUrl) <= MAX_BYTES) return dataUrl;
  }
  throw new LogoError('size');
}
