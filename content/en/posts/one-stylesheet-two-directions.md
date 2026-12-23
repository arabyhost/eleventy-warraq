---
title: One stylesheet, two directions
description: How the whole page turns around between Arabic and English without a second file
date: 2026-12-03
topics: [The starter, CSS]
---
An Arabic site used to need a second stylesheet in which each `left` became `right`. Every change left a line behind, and a button turned up in the wrong place.

This starter has one file. The trick is to describe a place by the reading: the start and the end of the line, instead of its left and its right. {% note "The start is the right side of the page in Arabic and the left side in English." %}

```css
.note {
  float: inline-end;
  padding-inline-start: .9rem;
  border-inline-start: 2px solid;
}
```

The note falls on the left of the Arabic page and on the right of the English one, from the same lines.

## What stays as it is

Some things run from left to right in every language: commands, file names, phone numbers, web addresses. One line keeps code in order:

```css
code { direction: ltr; unicode-bidi: isolate; }
```

`isolate` is the part that matters. It stops the full stop or the bracket next to the code from jumping to the other end. {% note "For a phone number in the middle of an Arabic sentence, use the bdi element." %}
