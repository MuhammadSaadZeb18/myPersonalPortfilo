import { defineType } from "sanity";
import defaults from "../src/content/defaults.json";
import { iconOptions } from "../src/content/icons";

const text = (name, title, required = false) => ({
  name, title, type: "string",
  ...(required ? { validation: (Rule) => Rule.required() } : {}),
});
const paragraph = (name, title) => ({ name, title, type: "text", rows: 4 });
const image = (name, title) => ({ name, title, type: "image", options: { hotspot: true } });
const link = (name, title, required = false) => ({
  name, title, type: "url",
  validation: (Rule) => {
    const rule = Rule.uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] });
    return required ? rule.required() : rule;
  },
});
const strings = (name, title) => ({ name, title, type: "array", of: [{ type: "string" }] });
const icon = { name: "icon", title: "Icon", type: "string", options: { list: iconOptions } };
const dimensions = ["imageWidth", "imageHeight"].map((name) => ({ name, type: "number", hidden: true }));
const object = (name, title, fields) => ({ name, title, type: "object", fields });
const items = (name, title, fields, previewField) => ({
  name, title, type: "array", of: [{
    type: "object", name: `${name}Item`, fields,
    preview: { select: { title: previewField } },
  }],
});
const groupNames = ["settings", "hero", "projects", "skills", "experience", "services", "education", "about", "footer", "seo", "labels"];

function initialContent(value, field = "item") {
  if (Array.isArray(value)) return value.map((item, index) => typeof item === "object"
    ? { _type: `${field}Item`, ...initialContent(item), _key: `${field}-${index}` }
    : item);
  if (value && typeof value === "object") return Object.fromEntries(
    Object.entries(value).map(([key, child]) => [key, initialContent(child, key)]),
  );
  return value;
}

export const portfolio = defineType({
  name: "portfolio", title: "Portfolio content", type: "document",
  groups: groupNames.map((name) => ({ name, title: name[0].toUpperCase() + name.slice(1) })),
  initialValue: () => initialContent(defaults),
  fields: [
    { ...object("settings", "Site settings", [
      text("name", "Your full name", true), text("logo", "Logo text", true),
      text("email", "Email address"), text("phone", "Phone display text"),
      link("phoneHref", "Call link (tel:+923...)"), link("whatsappUrl", "WhatsApp link"),
      { name: "resume", title: "Résumé PDF", type: "file", options: { accept: "application/pdf" } },
      { ...link("resumeUrl", "Existing résumé URL"), description: "Used when no PDF is uploaded." },
      text("resumeLabel", "Résumé button text"),
      items("socials", "Social links (drag to reorder)", [text("name", "Name", true), icon, link("url", "Profile URL", true)], "name"),
      items("navigation", "Navigation links (drag to reorder)", [text("name", "Label", true), link("href", "Link or /#section", true)], "name"),
    ]), group: "settings" },
    { ...object("hero", "Hero", [
      text("title", "Title", true), paragraph("description", "Description"),
      image("image", "Portrait"), text("imageAlt", "Image description"), ...dimensions,
      link("imageUrl", "Existing image URL (used until an image is uploaded)"),
    ]), group: "hero" },
    { ...object("headings", "Section headings", Object.entries(defaults.headings).map(([name]) =>
      name === "projectsIntro" ? paragraph(name, "Featured projects introduction") : text(name, name.replace(/([A-Z])/g, " $1")),
    )), description: "Project entries are managed from Projects in the sidebar.", group: "projects" },
    { ...items("skills", "Skills (drag to reorder)", [text("name", "Skill name", true), icon], "name"), group: "skills" },
    { ...items("experience", "Experience (drag to reorder)", [
      text("role", "Job title", true), text("company", "Company", true),
      image("logoImage", "Company logo"), link("logo", "Existing logo URL"),
      text("location", "Location and work arrangement"), text("duration", "Dates"),
      strings("points", "Responsibilities"),
    ], "company"), group: "experience" },
    { ...items("services", "Services (drag to reorder)", [
      text("title", "Title", true), paragraph("description", "Description"), icon,
    ], "title"), group: "services" },
    { ...items("education", "Education (drag to reorder)", [
      text("degree", "Degree", true), text("institute", "Institution"),
      text("grade", "Grade / CGPA"), text("year", "Dates"), icon,
    ], "degree"), group: "education" },
    { ...object("about", "About", [
      text("heading", "Section heading"), text("title", "Introduction"),
      strings("paragraphs", "Paragraphs"), image("image", "Photo"), ...dimensions,
      text("imageAlt", "Image description"), link("imageUrl", "Existing image URL"),
    ]), group: "about" },
    { ...object("footer", "Footer", Object.keys(defaults.footer).map((name) =>
      name === "intro" ? paragraph(name, "Introduction") : text(name, name.replace(/([A-Z])/g, " $1")),
    )), group: "footer" },
    { ...object("seo", "Search and social sharing", [
      text("title", "Page title"), paragraph("description", "Meta description"), image("image", "Social sharing image"),
    ]), group: "seo" },
    { ...object("labels", "Buttons and interface text", Object.keys(defaults.labels).map((name) =>
      text(name, name.replace(/([A-Z])/g, " $1")),
    )), group: "labels" },
  ],
  preview: { prepare: () => ({ title: "Portfolio content" }) },
});

export const project = defineType({
  name: "project", title: "Project", type: "document",
  initialValue: { featured: false, order: 100, technologies: [], screenshots: [] },
  fields: [
    text("title", "Title", true), paragraph("description", "Description"),
    { ...image("cover", "Cover image"), validation: (Rule) => Rule.custom((value, context) =>
      value?.asset || context.document?.img ? true : "Upload a cover image or provide an existing cover URL."),
    }, link("img", "Existing cover image URL"),
    { name: "screenshots", title: "Screenshots (drag to reorder)", type: "array", of: [image("screenshot", "Screenshot")] },
    { ...strings("images", "Existing screenshot URLs"), description: "Used only when no screenshots have been uploaded." },
    text("year", "Year"), text("role", "Your role"), strings("technologies", "Technologies"),
    link("path", "Live demo URL", true), link("github", "GitHub URL"),
    { name: "featured", title: "Show on the home page", type: "boolean" },
    { name: "order", title: "Display order (lowest first)", type: "number", validation: (Rule) => Rule.required().integer() },
  ],
  orderings: [{ title: "Display order", name: "displayOrder", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "year", media: "cover" } },
});
