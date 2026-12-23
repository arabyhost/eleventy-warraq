import text from "../../../_data/text.js";

export default {
  layout: "post.njk",
  tags: "posts",
  permalink: (data) => `${text[data.lang].home}${data.page.fileSlug}/`,
};
