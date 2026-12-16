import { HubTextureTheme } from "../../../three/textures/hub-procedural-textures";


export interface QuoteRecord {
  id?: string;
  slug: string;
  quote: string;
  author: string;
  tags: string[];
  word_count: number;
  char_count: number;
  length: string;
}

export type Coordinate3D = [number, number, number];

/** Lists quote bundle files relative to `/quotes/`. Edit to add/remove category files. */
export interface QuotesManifest {
  version?: number;
  sources: string[];
}

/** Canonical cluster ids matching `quotes/categories/*.json` tag names; anything else ⇒ aether hub. */
export type QuoteClusterId = 'aether' | 'stoicism' | 'taoism' | 'buddhism' | 'existentialism' | 'ralphsmart';

export const QUOTE_CLUSTER_ORDER: QuoteClusterId[] = [
  'aether',
  'stoicism',
  'taoism',
  'buddhism',
  'existentialism',
  'ralphsmart'
];

export const CLUSTER_HUB_COLOR: Record<QuoteClusterId, string> = {
  aether: '#4f6cae',
  stoicism: '#5fa8dc',
  taoism: '#5eb89a',
  buddhism: '#c8935f',
  existentialism: '#9b72cf',
  ralphsmart: '#9b72cf' //Have to change this one
};

/** Procedural hub textures — one theme per cluster so you can compare vibes in-scene. */
export const CLUSTER_HUB_TEXTURE: Record<QuoteClusterId, HubTextureTheme> = {
  aether: 'nebula',
  stoicism: 'marble',
  taoism: 'water',
  buddhism: 'woven',
  existentialism: 'crystal',
  ralphsmart: 'crystal',
};

/** Corner satellites (aether stays at origin). Order maps to far “corners” of the volume. */
export const CLUSTER_CORNER: Record<
  Exclude<QuoteClusterId, 'aether'>,
  readonly [number, number, number]
> = {
  stoicism: [1, 1, 1],
  taoism: [-1, -0.85, 1],
  buddhism: [1, -0.9, -1],
  existentialism: [-1, 1, -1],
  ralphsmart: [-1, -0.9, -1]
};

export let CLUSTER_CORNER_DYNAMIC: Record<
  QuoteClusterId,
  [number, number, number]
> = {
  stoicism: [0, 0, 0],
  taoism: [0, 0, 0],
  buddhism: [0, 0, 0],
  existentialism: [0, 0, 0],
  ralphsmart: [0, 0, 0],
  aether: [0, 0, 0],
};

export const CAMERA_POSITIONS: Record<
  QuoteClusterId,
  readonly [number, number, number]
> = {
  aether: [3.33, 0.1, 0.2],
  stoicism: [12.14, 3.12, 9.86],
  taoism: [-9.49, -2.79, 11.75],
  buddhism: [11.15, -2.83, -9.41],
  existentialism: [-12.48, 3.15, -9.70],
  ralphsmart: [-12.08, -2.21, -10.33]
};

export function quoteClusterId(q: QuoteRecord): QuoteClusterId {
  const t = q.tags?.[0];
  if (
    typeof t === 'string' &&
    (QUOTE_CLUSTER_ORDER as readonly string[]).includes(t as QuoteClusterId)
  ) {
    return t as QuoteClusterId;
  }
  return 'aether';
}

export function stringToHue(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) | 0;
  }
  const hue = (Math.abs(hash) % 360) / 360;
  return hue;
}

export function authorToHue(input: string): number {
  return 0;
}

export function snapToClosestHue(hue: number): number {
  // Normalize hue so values like 1.2 or -0.1 stay within 0.0 to 1.0
  const h = ((hue % 1) + 1) % 1;

  switch (true) {
    case h < 1 / 12 || h >= 11 / 12:
      return 0.0;       // Red (0°)
    case h < 3 / 12:
      return 1 / 6;     // Yellow (~0.167 / 60°)
    case h < 5 / 12:
      return 2 / 6;     // Green (~0.333 / 120°)
    case h < 7 / 12:
      return 3 / 6;     // Cyan (0.5 / 180°)
    case h < 9 / 12:
      return 4 / 6;     // Blue (~0.667 / 240°)
    default:
      return 5 / 6;     // Magenta (~0.833 / 300°)
  }
}

export function snapToClosestHueMath(hue: number, steps = 6): number {
  const h = ((hue % 1) + 1) % 1;
  // Multiply by 6, round to nearest integer, divide by 6, and wrap 1.0 back to 0.0
  return (Math.round(h * steps) % steps) / steps;
}
