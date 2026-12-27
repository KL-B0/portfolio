import { experimental_getFontFileURL, fontData } from "astro:assets";
import satori from "satori";
import sharp from "sharp";
import { getFontPathByWeight } from "./getFontPathByWeight";
import { logoPaths } from "./logo";

type Element = Exclude<Parameters<typeof satori>[0], string>;

/** Shorthand for the element objects Satori expects */
function el(type: string, props: Record<string, unknown>): Element {
  return { key: null, type, props };
}

async function loadFont(weight: 400 | 700, url: URL) {
  const path = getFontPathByWeight(fontData["--font-ibm-plex-serif"], weight);
  if (path === undefined) throw new Error("Cannot find the font path.");

  const response = await fetch(experimental_getFontFileURL(path, url));
  return {
    name: "IBM Plex Serif",
    data: await response.arrayBuffer(),
    weight,
    style: "normal" as const,
  };
}

type OgImageOptions = {
  title: string;
  titleSize: number;
  /** Vertical margins of the title */
  titleMargin: string;
  subtitle: string;
  /** Part of the subtitle in bold, shown after it */
  subtitleBold?: string;
  /** Request URL, needed to resolve the font files */
  url: URL;
};

/** Renders the social image shared by the homepage and the project pages. */
export async function generateOgImage({
  title,
  titleSize,
  titleMargin,
  subtitle,
  subtitleBold,
  url,
}: OgImageOptions): Promise<Response> {
  const fonts = await Promise.all([loadFont(400, url), loadFont(700, url)]);

  const svg = await satori(
    el("div", {
      style: {
        background: "#111728",
        color: "#e3e9f6",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      },
      children: [
        el("svg", {
          width: 160,
          height: 160,
          viewBox: "0 0 100 100",
          children: [
            el("path", {
              d: logoPaths.l,
              fill: "#e3e9f6",
            }),
            el("path", {
              d: logoPaths.c,
              fill: "#d03346",
            }),
          ],
        }),
        el("p", {
          style: { fontSize: titleSize, fontWeight: 700, margin: titleMargin },
          children: title,
        }),
        el("p", {
          style: { fontSize: 28, margin: "0 0 12px", whiteSpace: "pre" },
          children: subtitleBold
            ? [
                subtitle,
                el("span", {
                  style: { fontWeight: 700 },
                  children: subtitleBold,
                }),
              ]
            : subtitle,
        }),
      ],
    }),
    { width: 1200, height: 630, embedFont: true, fonts }
  );

  const png = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
}
