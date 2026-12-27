import type { APIRoute, InferGetStaticPropsType } from "astro";
import sharp from "sharp";
import { logoPaths } from "@/utils/logo";

/** Corners and logo width are percentages of the icon */
const browser = { radius: 19, logo: 64 };
// iOS rounds the corners itself, and shows transparent ones in black
const apple = { radius: 0, logo: 58 };

const icons = [
  // Smaller margins, to keep the letters readable
  { size: 32, radius: 19, logo: 72 },
  { size: 128, ...browser },
  { size: 192, ...browser },
  { size: 152, ...apple },
  { size: 167, ...apple },
  { size: 180, ...apple },
];

export function getStaticPaths() {
  return icons.map(({ size, ...props }) => ({
    params: { size: String(size) },
    props: { size, ...props },
  }));
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

/** Draws the logo on a light tile, visible on both light and dark browsers. */
export const GET: APIRoute<Props> = async ({
  props: { size, radius, logo },
}) => {
  const margin = (100 - logo) / 2;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
      <rect width="100" height="100" rx="${radius}" fill="#eaeff8" />
      <g transform="translate(${margin} ${margin}) scale(${logo / 100})">
        <path d="${logoPaths.l}" fill="#18223d" />
        <path d="${logoPaths.c}" fill="#d62b3f" />
      </g>
    </svg>`;

  const png = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
