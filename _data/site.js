// Everything about your site that is not a post. Change it and save.
export default {
  url: (process.env.SITE_URL || "https://example.com").replace(/\/$/, ""),
  author: "اسمك هنا",
  email: "",
  languages: ["ar", "en"], // the first one lives at /, the others at /en/ and so on
  year: new Date().getUTCFullYear(),
  // A line above every page. The demo uses it; leave it empty for no line.
  notice: process.env.SITE_NOTICE ? JSON.parse(process.env.SITE_NOTICE) : null,
};
