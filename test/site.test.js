import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { hijri, plain, readingTime } from "../filters.js";

const PREFIX = "/demo/warraq/";
const site = mkdtempSync(join(tmpdir(), "warraq-"));
execFileSync("npx", ["eleventy", "--quiet", `--output=${site}`], {
  env: { ...process.env, PATH_PREFIX: PREFIX, SITE_URL: "https://example.org" },
  stdio: "inherit",
});
const read = (path) => readFileSync(join(site, path), "utf8");
const pages = readdirSync(site, { recursive: true }).filter((path) => path.endsWith(".html"));

test("a known day in the Hijri calendar", () => {
  assert.match(hijri(new Date("2026-03-20"), "ar"), /^1 شوال 1447/);
  assert.match(hijri(new Date("2026-03-20"), "en"), /^1 Shawwal 1447/);
});

test("minutes take the right Arabic plural", () => {
  const words = (minutes) => "كلمة ".repeat(minutes * 180);
  assert.equal(readingTime(words(1), "ar"), "دقيقة واحدة");
  assert.equal(readingTime(words(2), "ar"), "دقيقتان");
  assert.equal(readingTime(words(5), "ar"), "5 دقائق");
  assert.equal(readingTime(words(12), "ar"), "12 دقيقة");
  assert.equal(readingTime("word", "en"), "1 minute");
});

test("notes do not count as text", () => {
  assert.equal(plain('<p>One <small class="note">two</small> three</p>'), "One three");
});

test("each page says its language and direction", () => {
  for (const page of pages) {
    const english = page.startsWith("en/");
    assert.match(read(page), english ? /<html lang="en" dir="ltr">/ : /<html lang="ar" dir="rtl">/, page);
  }
});

test("both versions of a post point at each other", () => {
  for (const page of ["writing-in-the-margin/index.html", "en/writing-in-the-margin/index.html"]) {
    assert.ok(read(page).includes(`hreflang="ar" href="https://example.org${PREFIX}writing-in-the-margin/"`), page);
    assert.ok(read(page).includes(`hreflang="en" href="https://example.org${PREFIX}en/writing-in-the-margin/"`), page);
  }
});

test("the language link opens the same post, not the first page", () => {
  assert.ok(read("writing-in-the-margin/index.html").includes(`<a href="${PREFIX}en/writing-in-the-margin/" lang="en"`));
});

test("every link inside the site opens something", () => {
  for (const page of pages) {
    for (const [, href] of read(page).matchAll(/(?:href|src)="(\/[^"#]*)"/g)) {
      assert.ok(href.startsWith(PREFIX), `${page}: ${href} misses the prefix`);
      const file = decodeURI(href.slice(PREFIX.length));
      assert.ok(existsSync(join(site, file.endsWith("/") || file === "" ? join(file, "index.html") : file)), `${page}: ${href}`);
    }
  }
});

test("the font is there and the page asks for it", () => {
  assert.ok(existsSync(join(site, "assets/naskh.woff2")));
  assert.ok(read("index.html").includes(`url("${PREFIX}assets/naskh.woff2")`));
});

test("a feed for each language, newest first", () => {
  for (const [file, first] of [["feed.xml", "الكتابة في الهامش"], ["en/feed.xml", "Writing in the margin"]]) {
    const feed = read(file);
    assert.ok(feed.startsWith("<?xml"), file);
    assert.equal(feed.match(/<entry>\s*<title>(.*?)<\/title>/)[1], first);
  }
});

test("no template code is left on a page", () => {
  for (const page of pages) assert.doesNotMatch(read(page).replace(/<pre>.*?<\/pre>/gs, ""), /\{[{%]|undefined|\[object/, page);
});
