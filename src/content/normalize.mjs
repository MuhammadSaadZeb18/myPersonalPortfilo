// Merge missing fields while preserving intentional empty strings and arrays.
export function mergeContent(fallback, content) {
  if (content == null) return fallback;
  if (Array.isArray(content)) return content;
  if (typeof content !== "object") return content;
  const result = { ...fallback };
  for (const [key, value] of Object.entries(content)) {
    result[key] = mergeContent(fallback?.[key], value);
  }
  return result;
}

export function normalizeProject(project) {
  return {
    ...project,
    images: project.images?.filter(Boolean) || [],
    technologies: project.technologies || [],
    featured: project.featured === true,
  };
}
