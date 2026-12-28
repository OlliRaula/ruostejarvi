import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (config) {
  // Lets the same build work at a domain root and under a project path (PATH_PREFIX).
  config.addPlugin(HtmlBasePlugin);
  config.addPassthroughCopy("src/doccarit");
  config.addPassthroughCopy("src/wp-content");
  config.addPassthroughCopy("src/assets");
  // The old site is finished HTML: copy it as it is, never treat it as templates.
  config.addPassthroughCopy("src/vanhat");
  config.ignores.add("src/vanhat/**");
  config.addCollection("menu", (api) =>
    api.getFilteredByGlob("src/pages/*.md").sort((a, b) => a.data.order - b.data.order),
  );
  // Editor text must never be run as a template.
  return { markdownTemplateEngine: false, dir: { input: "src" }, pathPrefix: process.env.PATH_PREFIX || "/" };
}
