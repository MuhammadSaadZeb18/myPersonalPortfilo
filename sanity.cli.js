import { defineCliConfig } from "sanity/cli";
import { projectId, dataset } from "./src/content/config";

export default defineCliConfig({ api: { projectId, dataset } });
