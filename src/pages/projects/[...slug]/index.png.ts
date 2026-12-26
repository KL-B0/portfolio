import type { APIRoute, InferGetStaticPropsType } from "astro";
import config from "@/config";
import { generateOgImage } from "@/utils/generateOgImage";
import { getProjectSlug } from "@/utils/getProjectPaths";
import { getSortedProjects } from "@/utils/getSortedProjects";

export async function getStaticPaths() {
  const projects = await getSortedProjects("en");

  return projects
    .filter(({ data }) => !data.ogImage)
    .map(({ id, data }) => ({
      params: { slug: getProjectSlug(id) },
      props: { title: data.title },
    }));
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = ({ props, url }) =>
  generateOgImage({
    title: props.title,
    titleSize: 60,
    titleMargin: "18px 0 23px",
    subtitle: "by  ",
    subtitleBold: config.site.author,
    url,
  });
