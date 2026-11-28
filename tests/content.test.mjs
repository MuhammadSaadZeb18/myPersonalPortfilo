import test from "node:test";
import assert from "node:assert/strict";
import { mergeContent, normalizeProject } from "../src/content/normalize.mjs";

test("partial CMS documents retain missing fields without undoing deliberate removals", () => {
  const fallback = { hero: { title: "Original", description: "Description" }, socials: [{ name: "GitHub" }] };
  assert.deepEqual(mergeContent(fallback, { hero: { title: "" }, socials: [] }), {
    hero: { title: "", description: "Description" }, socials: [],
  });
  assert.deepEqual(mergeContent(fallback, null), fallback);
});

test("projects without screenshots or technologies remain safe to render", () => {
  const project = normalizeProject({ title: "New", images: [null, "https://cdn.sanity.io/test.png"], featured: true });
  assert.deepEqual(project.images, ["https://cdn.sanity.io/test.png"]);
  assert.deepEqual(project.technologies, []);
  assert.equal(project.featured, true);
  assert.deepEqual(normalizeProject({ title: "Empty" }).images, []);
});
