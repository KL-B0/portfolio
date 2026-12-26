/** Drawing size, with the same 12:7 ratio as the project card image */
export const COVER_WIDTH = 1200;
export const COVER_HEIGHT = 700;

const TILE = 200;
const COLUMNS = COVER_WIDTH / TILE;
/** The last row is cut in half by the bottom edge */
const ROWS = Math.ceil(COVER_HEIGHT / TILE);

export const NAVY = "#18223d";
export const RED = "#d62b3f";
const PINK = "#f3a3a4";
export const DENIM = "#5d7dc0";
export const SKY = "#bccbea";
export const WHITE = "#eef3fc";

const PALETTES = [
  { background: NAVY, tiles: [RED, SKY, DENIM, RED] },
  { background: RED, tiles: [NAVY, WHITE, PINK, NAVY] },
  { background: DENIM, tiles: [NAVY, SKY, RED, SKY] },
];

/** Changing it redraws every cover */
const SALT = "205";

export type Shape =
  { type: "quarter"; turns: number } | { type: "circle" | "square" | "dot" };

type Tile = Shape & { x: number; y: number; color: string };

export type Cover = { background: string; tiles: Tile[] };

/** FNV-1a, turns the text into a 32 bit seed */
function hash(text: string): number {
  let value = 0x811c9dc5;
  for (const char of text) {
    value = Math.imul(value ^ char.codePointAt(0)!, 0x01000193);
  }
  return value >>> 0;
}

/** Mulberry32, a small generator which always repeats the same sequence */
function createRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(items: T[], random: () => number): T {
  return items[Math.floor(random() * items.length)];
}

function pickShape(random: () => number): Shape | undefined {
  const chance = random();
  if (chance < 0.5) return { type: "quarter", turns: Math.floor(random() * 4) };
  if (chance < 0.68) return { type: "circle" };
  if (chance < 0.84) return { type: "square" };
  if (chance < 0.92) return { type: "dot" };
  // The remaining tiles show the background
  return undefined;
}

/** Draws the cover of a project: the same slug always gives the same cover. */
export function generateCover(slug: string): Cover {
  const random = createRandom(hash(slug + SALT));
  const { background, tiles: colors } = pick(PALETTES, random);

  const tiles: Tile[] = [];
  let lastColor: string | undefined;

  for (let row = 0; row < ROWS; row++) {
    for (let column = 0; column < COLUMNS; column++) {
      const color = pick(
        colors.filter(item => item !== lastColor),
        random
      );
      lastColor = color;

      const shape = pickShape(random);
      if (shape) tiles.push({ ...shape, x: column, y: row, color });
    }
  }

  return { background, tiles };
}
