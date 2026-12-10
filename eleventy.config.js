import markdownIt from "markdown-it";

const md = markdownIt({ html: false, linkify: true, typographer: true });

export default function (eleventyConfig) {
  // The CMS admin lives at the repo root (admin/) so Decap Turbo's default
  // config path "admin/config.yml" works. Copy it to /admin/ on the site.
  eleventyConfig.addPassthroughCopy("admin");
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });

  // Blog posts, newest first. Drafts are left out of the live site.
  eleventyConfig.addCollection("posts", (api) =>
    api
      .getFilteredByGlob("src/posts/*.md")
      .filter((p) => !p.data.draft)
      .sort((a, b) => b.date - a.date)
  );

  // Pages that should appear in the menu, sorted by their menu order.
  eleventyConfig.addCollection("navPages", (api) =>
    api
      .getFilteredByGlob("src/pages/*.md")
      .filter((p) => p.data.show_in_menu)
      .sort((a, b) => (a.data.menu_order ?? 99) - (b.data.menu_order ?? 99))
  );

  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("year", () => new Date().getFullYear());
  eleventyConfig.addFilter("telHref", (s) => "tel:" + String(s || "").replace(/[^\d+]/g, ""));
  eleventyConfig.addFilter("waHref", (s) => "https://wa.me/" + String(s || "").replace(/\D/g, ""));
  eleventyConfig.addFilter("excerpt", (content = "") => {
    const text = content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return text.length > 180 ? text.slice(0, 180).replace(/\s\S*$/, "") + "…" : text;
  });

  // Render a Markdown string from a CMS field.
  eleventyConfig.addFilter("md", (s) => (s ? md.render(String(s)) : ""));

  // Serve Wix-hosted photos at a sensible size and compression.
  // Local uploads pass through unchanged.
  eleventyConfig.addFilter("img", (url, w = 2000) => {
    if (!url) return "";
    const m = String(url).match(/^https:\/\/static\.wixstatic\.com\/media\/([^/]+)$/);
    return m ? `${url}/v1/fit/w_${w},h_${w},q_80/${m[1]}` : url;
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: false, // editor text is never run as template code,
    htmlTemplateEngine: "njk",
  };
}
