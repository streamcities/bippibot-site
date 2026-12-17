# How to add an AI tip

Each post is one Markdown file. The site reads `content/ai-tips/` at build time and publishes every file that is not marked draft. Posts show up on `/ai-tips`, newest date first.

You do not edit the sitemap. It picks up published posts on its own.

## Add a post

1. Create a new file at `content/ai-tips/<slug>.md`.
   The slug is the web address. Use lowercase letters, numbers, and hyphens only.
   Example: `content/ai-tips/bakery-weekly-special.md` becomes `/ai-tips/bakery-weekly-special`.
2. Paste the frontmatter below at the top of the file, then fill it in.
3. Write the post under the frontmatter.
4. Keep `draft: true` on the file until the post is approved.
5. When it is approved, delete the `draft` line (or set `draft: false`).
6. Add one line for the new post under `## AI for Regular People` in `public/llms.txt`, in the same style as the lines already there.
7. Open a pull request. The next build publishes the post, adds it to the index, and adds `/ai-tips/<slug>` to the sitemap.

`content/ai-tips/README.md` is these instructions. It is not a post. Do not rename it.

## Frontmatter

```yaml
---
title: A plain title
date: 2026-12-17
audience: Bakeries
description: One or two sentences. This is the summary on the list page and the search description.
draft: true
---
```

| Field | Required | What to put |
| --- | --- | --- |
| `title` | Yes | The page heading. Do not repeat it as a heading in the body. |
| `date` | Yes | A real day, written `YYYY-MM-DD`. Newer dates appear first. If two posts share a date, they are ordered by filename, A to Z. |
| `audience` | Yes | A short label, such as `Pizza shops` or `Everyday life`. `category` is accepted as another name for the same field. |
| `description` | Yes | One or two sentences. Shown on `/ai-tips` and used as the meta description. |
| `draft` | No | `draft: true` keeps the file in the repo and off the site. Drafts are left out of the index, the post URL, and the sitemap. Remove the line to publish. |

Keep each value on one line. If a value contains a colon, wrap it in quotes.

## What you can write in the body

- Paragraphs, separated by a blank line.
- `##` for a section and `###` for a smaller section. The title comes from `title`, so do not add a `#` heading.
- Bullet lists (`- item`) and numbered lists (`1. item`).
- `**bold**`, `*italic*`, `` `code` ``, and links written as `[text](https://example.com)`.
- A fenced code block for the example prompt. Start and end it with three backticks.
- A quote line, starting with `>`, for a warning the reader should not miss.

## Copy checklist

- Plain-spoken. Say what to do.
- Call the tool an AI assistant. Do not call it an agent.
- No hype words such as revolutionary, game-changing, supercharge, or unleash.
- No invented stats, percentages, hours saved, or results.
- No made-up customer names, businesses, testimonials, logos, or prices. Use placeholders like `[shop name]` and `[price]` when the reader must fill in their own fact.
- No Presurgi branding or links. No GoHighLevel.
- For a clinic or doctor's office, say plainly not to paste private patient health information into a public AI tool.
