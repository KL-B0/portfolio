import { getCollection } from "astro:content";

/** Projects written in the given locale, newest first. */
export async function getSortedProjects(locale: string) {
  const projects = await getCollection("projects", ({ id }) =>
    id.startsWith(`${locale}/`)
  );

  return projects.sort(
    (a, b) => b.data.releaseDate.getTime() - a.data.releaseDate.getTime()
  );
}
