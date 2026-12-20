# AI Engineer & Researcher portfolio

A personal site with a home page, Work (projects), Research (papers), Blog, About & stack, and a Resume page with a PDF download.
Dark by default (light mode toggle in the top bar), with a slow star-field background.
It runs entirely on **GitHub Pages**: no external hosting, no CMS, no paid services, no
fonts or scripts loaded from other sites. GitHub builds it for you every time you push.

## Publish it (about 5 minutes)

1. On GitHub, create a new **public** repository named `<your-username>.github.io`
   (use your exact username). This gives you the address `https://<your-username>.github.io`.
2. Upload every file and folder from this package into the repository
   (on the repo page: **Add file > Upload files**, then drag them in, then **Commit changes**).
3. Open **Settings > Pages**. Under **Build and deployment**, choose
   **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**, then **Save**.
4. Wait a minute or two, then visit `https://<your-username>.github.io`.

Using a different repo name (for example `portfolio`)? Then in `_config.yml` set
`baseurl: "/portfolio"`. The site will be at `https://<your-username>.github.io/portfolio`.

## Make it yours

| What | Where |
|---|---|
| Site title, URL, description | `_config.yml` |
| Name, headline, bio, status badge, stats, links, interests, skills (with bar levels), experience, education | `_data/profile.yml` |
| Projects, with an icon and colour per card (set `featured: true` to show on the home page) | `_data/projects.yml` |
| Papers and talks | `_data/publications.yml` |
| About-page story and research statement | `about.html`, `research.html` (top paragraph) |
| Photo | put `me.jpg` in `assets/img/` and set `avatar: "/assets/img/me.jpg"` |
| Resume | replace `assets/resume.pdf` with your own PDF (keep the same name). The download button sits in the top bar, the home page and the About page. The `/resume/` page is built from `profile.yml` and can be printed to PDF from the browser. |
| Tech-stack logos | add `icon: pytorch` (etc.) to a skill in `profile.yml`. The 40 logos available are listed in `_data/stack_icons.yml`. They're stored in the repo, from [Simple Icons](https://simpleicons.org) (CC0). |
| Colours | the variables at the top of `assets/css/main.css` |

You can edit every file directly in the GitHub website (open the file, click the pencil).
The site rebuilds on each commit.

## Write a blog post

See [WRITING-GUIDE.md](WRITING-GUIDE.md). Short version: add a file to `_posts/` named
`YYYY-MM-DD-my-title.md`, with a small header at the top, and commit.

## What's included

- Dark theme by default with a light-mode toggle
- Resume download button on every page, plus a printable online resume
- Blog with tags, tag filters, reading time, previous/next links and an RSS feed (`/feed.xml`)
- Project grid with tag filters
- Publications list grouped by year, with your name in bold
- SEO tags, social previews and a sitemap (via GitHub's built-in plugins)
- Works on phones, keyboard accessible, no JavaScript frameworks

## Preview on your own computer (optional)

Needs Ruby. Run `bundle install` then `bundle exec jekyll serve` and open http://localhost:4000.
