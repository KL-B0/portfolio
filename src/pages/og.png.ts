import type { APIRoute } from "astro";
import config from "@/config";
import { generateOgImage } from "@/utils/generateOgImage";

export const GET: APIRoute = ({ url }) =>
  generateOgImage({
    title: config.site.title,
    titleSize: 72,
    titleMargin: "15px 0 31px",
    subtitle: config.site.description,
    url,
  });
