export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addFilter("porCategoria", (lista, cat) => (lista || []).filter((p) => p.data.categoria === cat));
  eleventyConfig.addCollection("projetos", (api) =>
    api.getFilteredByGlob("src/projetos/*.md").sort((a, b) => (a.data.ordem ?? 999) - (b.data.ordem ?? 999))
  );
  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md"],
    markdownTemplateEngine: "njk",
  };
}
