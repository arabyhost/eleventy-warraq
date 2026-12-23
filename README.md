# Warraq · ورّاق

[![Tests](https://github.com/arabyhost/eleventy-warraq/actions/workflows/tests.yml/badge.svg)](https://github.com/arabyhost/eleventy-warraq/actions/workflows/tests.yml)

An Arabic-first blog starter for [Eleventy](https://www.11ty.dev/), with English beside it. Notes sit in the margin next to their line, the way they do in a manuscript, and fall under the line on a phone.

**[See it running](https://arabyhost.com/demo/warraq/)** · [in English](https://arabyhost.com/demo/warraq/en/)

![A post in Arabic: the text in a blue frame, its notes in red in the margin](docs/post.webp)

- **Right to left from one stylesheet.** The page turns around by itself; there is no second CSS file to keep in step.
- **Two languages, one set of files.** The same file name in `content/ar` and `content/en` makes two versions of a post. The language link opens the same post, and `hreflang` is written for you.
- **Gregorian and Hijri dates** from the one date you write. No library: Node.js knows the Umm al-Qura calendar.
- **Arabic plurals done properly** in the reading time: دقيقة واحدة, دقيقتان, 3 دقائق, 12 دقيقة.
- **Light.** One HTML file and one font a page, no JavaScript. Noto Naskh Arabic is served from your own site.
- A feed for each language, topic pages, a site map, and styles for printing.

## Start

```bash
npx degit arabyhost/eleventy-warraq my-blog
cd my-blog
npm install
npm start
```

Or press **Use this template** on GitHub. Node.js 20 or newer.

| To change | Open |
|---|---|
| Your address, name and languages | `_data/site.js` |
| The title, the description and the words of the design | `_data/text.js` |
| Colours, sizes and the width of the margin | the top of `_includes/style.css` |
| The posts | `content/ar/posts` and `content/en/posts` |

A post is a Markdown file:

```markdown
---
title: الكتابة في الهامش
description: سطر واحد يظهر في القائمة وفي نتائج البحث
date: 2026-12-20
topics: [الكتابة]
---
النص هنا. {% note "وهذه حاشية بجوار السطر." %} ثم يكمل النص.
```

For a blog in Arabic only, delete `content/en` and take `"en"` out of `languages`.

## Publish

`npm run build` writes the site to `_site`. Any static host can serve it.

For shared hosting with cPanel there is a ready workflow, [`deploy-cpanel.yml`](.github/workflows/deploy-cpanel.yml): it needs an API token and no SSH. If the blog lives in a folder, such as `example.com/blog/`, set `PATH_PREFIX=/blog/` when you build.

## بالعربية

قالب مدونة عربية لأداة Eleventy، ومعه نسخة إنجليزية. الحواشي تظهر في الهامش بجوار سطرها كما في المخطوطات، وعلى الهاتف تحت السطر. التاريخ بالميلادي والهجري، والخط من موقعك أنت، ولا يوجد أي JavaScript. [شاهد القالب يعمل](https://arabyhost.com/demo/warraq/).

للبداية: نزّل القالب بالأوامر أعلاه، ثم اكتب اسمك وعنوان موقعك في `_data/site.js`، وضع مقالاتك في `content/ar/posts`.

## Licence

MIT. The font is [Noto Naskh Arabic](https://fonts.google.com/noto/specimen/Noto+Naskh+Arabic), under the SIL Open Font License. Made by [ArabyHost](https://arabyhost.com/en/), with an AI assistant writing part of the code; every change is built and tested by the workflow above.
