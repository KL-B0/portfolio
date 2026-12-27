import type { APIRoute, InferGetStaticPropsType } from "astro";
import sharp from "sharp";
import { logoPath } from "@/utils/logo";

const browserSizes = [32, 128, 192];
const appleSizes = [152, 167, 180];

export function getStaticPaths() {
  return [...browserSizes, ...appleSizes].map(size => ({
    params: { size: String(size) },
    props: { size, isApple: appleSizes.includes(size) },
  }));
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = async ({ props: { size, isApple } }) => {
  // iOS shows transparent areas in black, so its icons need a background.
  // It also rounds the corners more than the logo does, which hides them.
  const background = `<rect width="100" height="100" fill="#eaeff8" />`;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
      ${isApple ? background : ""}
      <path d="${logoPath}" fill="#d62b3f" />
    </svg>`;

  const png = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
