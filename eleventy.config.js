import { HtmlBasePlugin } from "@11ty/eleventy";
import { feedDate, gregorian, hijri, note, number, plain, readingTime } from "./filters.js";

const font = "node_modules/@fontsource-variable/noto-naskh-arabic/files/noto-naskh-arabic-arabic-wght-normal.woff2";
const newest = (posts) => [...posts].sort((a, b) => b.date - a.date);

export default function (config) {
  config.addPlugin(HtmlBasePlugin);
  config.addPassthroughCopy({ public: "/", [font]: "/assets/naskh.woff2" });

  config.addFilter("gregorian", gregorian);
  config.addFilter("hijri", hijri);
  config.addFilter("number", number);
  config.addFilter("feedDate", feedDate);
  config.addFilter("readingTime", readingTime);
  config.addFilter("plain", plain);
  config.addShortcode("note", note);

  // The posts of one language, the newest first.
  config.addFilter("inLanguage", (posts, lang) => newest(posts.filter((post) => post.data.lang === lang)));

  // The same page in the other languages: the file with the same path inside its folder.
  config.addFilter("translations", (all, inputPath) => {
    const inside = (path) => path.replace(/^\.\/content\/[a-z]+\//, "");
    return all
      .filter((page) => /^\.\/content\/[a-z]+\//.test(page.inputPath) && inside(page.inputPath) === inside(inputPath))
      .map((page) => ({ lang: page.data.lang, url: page.url }));
  });

  // One page for each topic of each language.
  config.addCollection("topics", (api) => {
    const topics = new Map();
    for (const post of newest(api.getFilteredByTag("posts"))) {
      for (const name of post.data.topics ?? []) {
        const key = `${post.data.lang}/${name}`;
        if (!topics.has(key)) topics.set(key, { name, lang: post.data.lang, posts: [] });
        topics.get(key).posts.push(post);
      }
    }
    return [...topics.values()];
  });

  return {
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: "njk",
    dir: { input: "content", includes: "../_includes", data: "../_data", output: "_site" },
  };
}
