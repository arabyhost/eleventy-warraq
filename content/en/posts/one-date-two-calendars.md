---
title: One date in two calendars
description: How the starter works out the Hijri date without a library, and when it is a day away from yours
date: 2026-12-12
topics: [The starter, Dates]
---
Two dates stand under the title of each post, Gregorian and Hijri. You write one of them at the top of the file and the starter works out the other:

```
date: 2026-12-12
```

Node.js already knows how, so there is no library to add and no table to update. {% note "Browsers and Node.js call this calendar islamic-umalqura." %} It is the Umm al-Qura calendar, the official one of Saudi Arabia.

## It can be a day away

In some countries a month begins when the new moon is seen, so their date can be a day before or after the calculation. Where the Hijri date matters, as with a fast or a feast, write it in the text yourself. {% note "To hide the Hijri date everywhere, take its line out of post.njk and list.njk." %}

## The digits

Both languages use the digits 1 2 3. For ١ ٢ ٣ in Arabic, open `filters.js` and change `latn` to `arab` in the two Arabic lines. All the dates change together.
