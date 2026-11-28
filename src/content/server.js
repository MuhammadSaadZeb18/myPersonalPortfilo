import "server-only";
import { cache } from "react";
import defaults from "./defaults.json";
import localProjects from "@/app/data/data.json";
import { projectId, dataset, apiVersion } from "./config";
import { mergeContent, normalizeProject } from "./normalize.mjs";

// Only published documents are served to visitors. Studio handles draft editing.
export const portfolioQuery = `{
  "portfolio": *[_type == "portfolio" && _id == "portfolio"][0]{
    ...,
    settings{..., "resumeUrl": coalesce(resume.asset->url, resumeUrl)},
    hero{..., "imageUrl": coalesce(image.asset->url, imageUrl),
      "imageWidth": coalesce(image.asset->metadata.dimensions.width, imageWidth),
      "imageHeight": coalesce(image.asset->metadata.dimensions.height, imageHeight)},
    about{..., "imageUrl": coalesce(image.asset->url, imageUrl),
      "imageWidth": coalesce(image.asset->metadata.dimensions.width, imageWidth),
      "imageHeight": coalesce(image.asset->metadata.dimensions.height, imageHeight)},
    experience[]{..., "logo": coalesce(logoImage.asset->url, logo)},
    seo{..., "imageUrl": image.asset->url}
  },
  "projects": *[_type == "project"] | order(order asc, _createdAt asc){
    _id, title, description, year, role, path, github, technologies, featured, order,
    "img": coalesce(cover.asset->url, img),
    "images": select(count(screenshots) > 0 => screenshots[].asset->url, coalesce(images, []))
  }
}`;

export const getPortfolio = cache(async () => {
  const fallbackProjects = localProjects.projectsData.map((project, index) =>
    normalizeProject({ ...project, featured: index < 3, order: index }),
  );
  try {
    const url = new URL(`https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}`);
    url.searchParams.set("query", portfolioQuery);
    url.searchParams.set("perspective", "published");
    const response = await fetch(url, {
      next: { revalidate: 60, tags: ["portfolio"] },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`Sanity returned ${response.status}`);
    const { result } = await response.json();
    if (!result || !Array.isArray(result.projects)) throw new Error("Invalid Sanity response");
    return {
      ...mergeContent(defaults, result.portfolio),
      // Once imported, an empty project list must stay empty after deletions.
      projects: result.portfolio || result.projects.length
        ? result.projects.map(normalizeProject)
        : fallbackProjects,
    };
  } catch (error) {
    console.warn("Portfolio CMS unavailable; using bundled content:", error.message);
    return { ...defaults, projects: fallbackProjects };
  }
});
