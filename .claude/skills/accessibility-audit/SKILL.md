---
name: accessibility-audit
description: Run a WCAG AA+ accessibility and responsiveness audit on this Astro site. Use when checking for keyboard navigation, screen reader support, focus management, color contrast, semantic HTML, ARIA usage, responsive breakpoints, touch targets, and other WCAG 2.1 Level AA requirements.
user-invocable: true
---

# Accessibility & Responsiveness Audit

Perform a comprehensive WCAG 2.1 Level AA accessibility and responsiveness audit of this Astro site. Read all layouts, pages, CSS, config files, and content. Check every item below.

## Perceivable (WCAG 1.x)

- **Text alternatives (1.1.1)**: All `<img>` tags must have descriptive `alt` attributes. Decorative images should use `alt=""`. SVG icons used as content need `aria-label` or `<title>`.
- **Captions & audio descriptions (1.2.x)**: If any `<video>` or `<audio>` elements exist, check for captions, transcripts, or audio descriptions.
- **Info and relationships (1.3.1)**: Verify semantic HTML landmarks — `<header>`, `<nav>` (with `aria-label`), `<main>` (with `id`), `<footer>`, `<article>`. Check that lists use `<ul>`/`<ol>`/`<li>`, not styled `<div>`s. Tables must use `<th>` with `scope`.
- **Meaningful sequence (1.3.2)**: DOM order must match visual order. Check that CSS doesn't reorder content in a way that breaks reading flow for screen readers.
- **Sensory characteristics (1.3.3)**: Instructions should not rely solely on shape, size, position, or color (e.g., "click the red button" or "see the sidebar").
- **Color contrast (1.4.3)**: Check all text/background color combinations against WCAG AA — 4.5:1 for normal text, 3:1 for large text (18px+ or 14px+ bold). Compute actual ratios for every color pair in the CSS.
- **Resize text (1.4.4)**: All font sizes must use `rem` or `em`, never `px`, so content scales to 200% without loss of functionality.
- **Images of text (1.4.5)**: No images should be used where real text would work.
- **Reflow (1.4.10)**: Content must be viewable at 320px width without horizontal scrolling.
- **Non-text contrast (1.4.11)**: UI components (borders, icons, form controls) must have at least 3:1 contrast against adjacent colors.
- **Text spacing (1.4.12)**: Verify no content is clipped or overlaps when line-height is set to 1.5x, letter-spacing to 0.12em, word-spacing to 0.16em, paragraph spacing to 2x font size.

## Operable (WCAG 2.x)

- **Keyboard accessible (2.1.1)**: All interactive elements must be reachable and operable via keyboard alone. No `tabindex` values greater than 0.
- **No keyboard trap (2.1.2)**: Verify focus can always move away from any component using standard keys (Tab, Shift+Tab, Escape).
- **Skip link (2.4.1)**: Is there a "Skip to content" link that becomes visible on focus and targets `<main id="...">`?
- **Page titles (2.4.2)**: Every page must have a unique, descriptive `<title>`. Check that post pages include the post title.
- **Focus order (2.4.3)**: Tab order must follow a logical reading sequence. Check for CSS `order`, `position: absolute`, or `flexbox` reversals that break focus order.
- **Link purpose (2.4.4)**: All link text must be descriptive in context. No generic "click here", "read more", or "link" text. Icon-only links need `aria-label`.
- **Heading hierarchy (2.4.6)**: Exactly one `<h1>` per page. Headings must follow logical h1 > h2 > h3 order with no skipped levels.
- **Focus visible (2.4.7)**: All interactive elements must have visible `:focus` or `:focus-visible` styles. No reliance on `:hover` alone. Check that outlines aren't removed with `outline: none` without a replacement.
- **Focus appearance (2.4.11)**: Focus indicator must have sufficient contrast and area — at least a 2px solid outline or equivalent.

## Understandable (WCAG 3.x)

- **Language (3.1.1)**: `<html>` must have a `lang` attribute.
- **Language of parts (3.1.2)**: Content in a different language than the page default should have its own `lang` attribute.
- **On focus (3.2.1)**: No context changes on focus alone (e.g., auto-redirects, form submissions).
- **On input (3.2.2)**: No unexpected context changes when interacting with form controls.
- **Error identification (3.3.1)**: If forms exist, errors must be clearly identified in text, not just by color.
- **Labels (3.3.2)**: All form inputs must have associated `<label>` elements or `aria-label`.

## Robust (WCAG 4.x)

- **Parsing (4.1.1)**: Check for duplicate IDs, unclosed tags, or malformed HTML in templates.
- **Name, role, value (4.1.2)**: Custom interactive components must expose their role, name, and state to assistive tech. Check for missing ARIA roles on non-standard elements.

## Responsiveness

- **Viewport meta**: Verify `<meta name="viewport" content="width=device-width, initial-scale=1">` is present. Must NOT include `maximum-scale=1` or `user-scalable=no` (blocks pinch-to-zoom, WCAG failure).
- **Mobile breakpoint**: CSS must have at least one responsive breakpoint (~480px) with layout adjustments.
- **Layout reflow**: Flex/grid layouts must degrade gracefully — no horizontal overflow, stacking where appropriate on small screens.
- **Touch targets**: Interactive elements must be at least 44x44px on mobile. Check link padding, button sizes, icon link hit areas.
- **Responsive images**: Any images should use `max-width: 100%` at minimum. Prefer `srcset` or `<picture>` for multiple resolutions.
- **Readable line length**: Content width should stay within ~45-80 characters for readability.

## Output Format

Present findings as:
1. **Passing** — items that are correctly implemented, with file paths
2. **Failing** — items that are missing or broken, with specific file paths and line numbers
3. **Recommendations** — suggested fixes for each failing item, with code snippets where helpful

Do NOT make any changes. This is an audit only.
