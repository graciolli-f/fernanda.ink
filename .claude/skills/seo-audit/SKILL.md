---
name: seo-audit
description: Run a comprehensive SEO audit on this Astro site. Use when checking for missing meta tags, sitemap, structured data, heading hierarchy, focus styles, color contrast, responsive breakpoints, and other web best practices.
user-invocable: true
---

# SEO Audit

Perform a comprehensive SEO and accessibility audit of this Astro site. Read all layouts, pages, CSS, config files, and content to check for the following:

## SEO Checklist

- **Sitemap**: Is `@astrojs/sitemap` installed and configured in `astro.config.mjs`? Does `robots.txt` exist and reference it?
- **Meta tags**: Check every page for `<title>`, `<meta name="description">` (should be unique per page, not a shared default), `<link rel="canonical">`, and `<meta name="keywords">`.
- **Open Graph**: Check for `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, `og:image`, `og:locale`. Post pages should also have `article:published_time`.
- **Twitter Cards**: Check for `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`.
- **Structured data**: Check for JSON-LD (`BlogPosting` schema on posts, `Person`/`WebSite` schema where appropriate). Verify all required fields are present.
- **Heading hierarchy**: Verify there is exactly one `<h1>` per page and headings follow a logical h1 > h2 > h3 order with no skipped levels.
- **Content schema**: Check that post frontmatter includes a `description` field and that it's used for per-page meta descriptions.
- **RSS feed**: Verify the RSS feed exists, includes all published posts, and has proper metadata (title, description, pubDate, link).
- **Internal linking**: Check that key pages (home, about, posts) are reachable and well-linked.
- **Image alt text**: Check all `<img>` tags for descriptive `alt` attributes.

## Output Format

Present findings as:
1. **Passing** — items that are correctly implemented
2. **Failing** — items that are missing or broken, with specific file paths and line numbers
3. **Recommendations** — suggested fixes for each failing item, with code snippets where helpful

Do NOT make any changes. This is an audit only.
