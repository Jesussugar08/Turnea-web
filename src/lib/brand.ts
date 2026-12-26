import type { CSSProperties } from 'react';

/**
 * A clinic's own look on its booking page: one main colour and a small logo.
 * Keep the colour rules in step with Turnea_api/src/lib/brand.ts.
 */

export const HEX_COLOR = /^#[0-9a-f]{6}$/;

/** Turnea's bottle green, used when a clinic has no colour of its own. */
export const TURNEA_GREEN = '#0b5a4e';

/** The page background the colour is drawn on as text (mist). */
const PAGE_BACKGROUND = '#eef3f1';

function channels(hex: string): [number, number, number] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}

function luminance(hex: string): number {
  const [r, g, b] = channels(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

/** `amount` of `to` mixed into `hex`, both #rrggbb. */
export function mix(hex: string, to: string, amount: number): string {
  const a = channels(hex);
  const b = channels(to);
  return `#${a
    .map((v, i) =>
      Math.round(v + (b[i]! - v) * amount)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}

/** The pale tint used behind selected and hovered choices. */
export const softTint = (hex: string) => mix(hex, '#ffffff', 0.86);

/**
 * The colour carries white text (buttons, header) and is itself text on the
 * page and on its tint, so it must reach 4.5:1 against all of them.
 */
export function isReadableBrandColor(hex: string): boolean {
  return (
    HEX_COLOR.test(hex) &&
    contrast(hex, '#ffffff') >= 4.5 &&
    contrast(hex, PAGE_BACKGROUND) >= 4.5 &&
    contrast(hex, softTint(hex)) >= 4.5
  );
}

const rgbChannels = (hex: string) => channels(hex).join(' ');

/**
 * Theme variables that repaint everything drawn with the primary colour
 * inside the element they are set on. Undefined for Turnea's own look.
 */
export function brandStyle(hex: string | null | undefined): CSSProperties | undefined {
  if (!hex || !isReadableBrandColor(hex)) return undefined;
  return {
    '--color-primary': rgbChannels(hex),
    '--color-primary-hover': rgbChannels(mix(hex, '#000000', 0.25)),
    '--color-primary-soft': rgbChannels(softTint(hex)),
  } as CSSProperties;
}
