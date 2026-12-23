const DAY = { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" };
const LOCALE = { ar: "ar-EG-u-nu-latn", en: "en-GB" };
const HIJRI = { ar: "ar-SA-u-ca-islamic-umalqura-nu-latn", en: "en-GB-u-ca-islamic-umalqura" };
const PACE = { ar: 180, en: 230 }; // words a minute

const MINUTES = {
  ar: { one: () => "دقيقة واحدة", two: () => "دقيقتان", few: (n) => `${n} دقائق`, many: (n) => `${n} دقيقة`, other: (n) => `${n} دقيقة` },
  en: { one: () => "1 minute", other: (n) => `${n} minutes` },
};

export const gregorian = (date, lang) => new Intl.DateTimeFormat(LOCALE[lang], DAY).format(date);
export const hijri = (date, lang) => new Intl.DateTimeFormat(HIJRI[lang], DAY).format(date);
export const number = (value, lang) => new Intl.NumberFormat(LOCALE[lang]).format(value);
export const feedDate = (date) => new Date(date).toISOString().replace(/\.\d+Z$/, "Z");

export const plain = (html) => String(html ?? "").replace(/<small class="note">.*?<\/small>/gs, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

/** "3 دقائق": Arabic has six plural forms, and Intl knows which number takes which. */
export function readingTime(html, lang) {
  const minutes = Math.max(1, Math.round(plain(html).split(" ").length / PACE[lang]));
  const form = new Intl.PluralRules(lang).select(minutes);
  return (MINUTES[lang][form] ?? MINUTES[lang].other)(minutes);
}

/** A note that sits in the margin beside its line, and under it on a phone. */
export const note = (text) => `<small class="note">${text}</small>`;
