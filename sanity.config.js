import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { projectId, dataset } from "./src/content/config";
import { portfolio, project } from "./sanity/schema";

export default defineConfig({
  name: "saad-portfolio", title: "Saad Portfolio",
  projectId, dataset, basePath: "/studio",
  plugins: [structureTool({
    structure: (S) => S.list().title("Portfolio").items([
      S.listItem().title("Portfolio content").id("portfolio")
        .child(S.document().schemaType("portfolio").documentId("portfolio")),
      S.documentTypeListItem("project").title("Projects"),
    ]),
  })],
  schema: { types: [portfolio, project], templates: (templates) => templates.filter((t) => t.schemaType !== "portfolio") },
  document: {
    newDocumentOptions: (options) => options.filter((option) => option.templateId !== "portfolio"),
    actions: (actions, context) => context.schemaType === "portfolio"
      ? actions.filter((action) => !["delete", "duplicate", "unpublish"].includes(action.action))
      : actions,
  },
});
