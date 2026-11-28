import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import crypto from "node:crypto";

const root = process.cwd();
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
const content = read("src/content/defaults.json");
const projects = read("src/app/data/data.json").projectsData;
const projectFolders = ["swiftroc", "nestmart", "revo", "randomuser", "foodtuck", "vetched", "cara", "oxford", "yelp", "adan", "ak", "mentor", "mentor", "mentor", "mentor"];
function projectAsset(url, index) {
  const folder = path.join(root, "src/app/assets", projectFolders[index]);
  const remoteName = new URL(url).pathname.split("/").pop();
  const filename = fs.readdirSync(folder).find((file) => remoteName.startsWith(`${path.parse(file).name}_`));
  if (!filename) throw new Error(`No local image found for project ${projects[index].title}: ${remoteName}`);
  return pathToFileURL(path.join(folder, filename)).href;
}
const asset = (type, source) => ({
  _type: type,
  _sanityAsset: `${type}@${source.startsWith("/")
    ? pathToFileURL(path.join(root, "public", source.slice(1))).href
    : source}`,
});

// Stable keys and IDs make --missing imports safe to repeat.
function withKeys(value, field = "item") {
  if (Array.isArray(value)) return value.map((item, index) => {
    const next = withKeys(item);
    return next && typeof next === "object"
      ? { _type: `${field}Item`, ...next, _key: `item-${index}` } : next;
  });
  if (value && typeof value === "object") return Object.fromEntries(
    Object.entries(value).map(([key, child]) => [key, withKeys(child, key)]),
  );
  return value;
}

content.hero.image = asset("image", content.hero.imageUrl);
content.about.image = asset("image", content.about.imageUrl);
content.settings.resume = asset("file", content.settings.resumeUrl);
content.experience = content.experience.map((item) => ({ ...item, logoImage: asset("image", item.logo) }));

const documents = [
  withKeys({ _id: "portfolio", _type: "portfolio", ...content }),
  ...projects.map((project, index) => withKeys({
    ...project,
    _id: `project-${crypto.createHash("sha256").update(project.title).digest("hex").slice(0, 20)}`,
    _type: "project", featured: index < 3, order: index,
    cover: asset("image", projectAsset(project.img, index)),
    screenshots: (project.images || []).map((url) => asset("image", projectAsset(url, index))),
  })),
];

fs.writeFileSync(path.join(root, ".sanity-import.ndjson"), documents.map((doc) => JSON.stringify(doc)).join("\n") + "\n");
console.log(`Prepared ${documents.length} documents: portfolio settings and ${projects.length} projects, including image and PDF uploads.`);
