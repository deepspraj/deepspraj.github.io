# How to write a blog post

1. Create a file in `_posts/` named `YYYY-MM-DD-short-title.md`, for example
   `_posts/2027-01-15-evaluating-rag.md`. You can do this on GitHub with **Add file > Create new file**.
2. Start the file with this header:

```yaml
---
title: "Evaluating RAG pipelines: what actually matters"
description: "One or two sentences shown on the blog list and in search results."
tags: [RAG, Evaluation, LLM]
---
```

3. Write the post in Markdown below the header. Put `<!--more-->` after your first
   paragraph if you want to control the preview text.
4. Commit. The post appears on the site in a minute or two.

## Markdown cheat sheet

```markdown
## A heading
**bold**, *italic*, `inline code`, [a link](https://example.com)

- a bullet list
1. a numbered list

> A quote

![Alt text for the image]({{ '/assets/img/my-figure.png' | relative_url }})

| Column | Column |
|--------|--------|
| cell   | cell   |
```

Code blocks with a language name get colour highlighting:

````markdown
```python
print("hello")
```
````

A highlighted tip box: `<p class="callout">Your tip here.</p>`

## Images

Put images in `assets/img/` and link them as shown above.

## Drafts

Files in a folder named `_drafts/` are not published. Move a file to `_posts/` (with a date) to publish it.
