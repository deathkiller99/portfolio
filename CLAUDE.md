# CLAUDE.md

Guidance for Claude Code (or any future contributor) working in this repository.

## Project overview

A personal portfolio site for **Sai Harsha Malla**, aimed at recruiters. It's a
**single-page static site** (`index.html`) — **Hero**, **Work**, **About**, and
**Contact** are sections stacked on one page, reached by scrolling rather than
a nav (there is no nav bar). Work's core job is to showcase three categories
of projects (**Work**, **School**, **Personal**); About holds credentials
(education, work experience), an intro, institution logos, and personal
interests; Contact holds the three contact methods. No backend, no build
step, no framework.

The site was originally four separate pages (Home/Work/About/Contact) linked
by a fixed top nav, then converted to this single-page structure. If you see
references to that old shape anywhere outside this file (old notes, etc.),
this document is the current source of truth.

## Tech stack & hosting

- Plain HTML / CSS / JavaScript. No bundler, no package.json, no dependencies.
- Font is loaded from Google Fonts (Space Grotesk) via a `<link>` in the
  page's `<head>`.
- Deploys to **Vercel** as a static site — pushing to the connected Git repo is
  the entire deploy process. Do not introduce a build step (e.g. a framework,
  a bundler) without discussing it first; the whole point of this stack is
  zero-friction editing and deployment.
- Open `index.html` directly in a browser (or serve the folder with any
  static file server) to preview changes locally. No install step is required.
- **`vercel.json`** overrides the `X-Robots-Tag` header to `all` on every
  path. Vercel auto-injects `X-Robots-Tag: noindex` on the default
  `*.vercel.app` domain (not custom domains) to keep it out of search
  engines — but that also caused LinkedIn's link-preview/"Featured" flow to
  reject the URL as invalid. Don't remove this override while the site is
  still on a `*.vercel.app` domain; if a custom domain is added later,
  it's fine to check whether the override is still needed (custom domains
  don't get the auto-noindex).
- **Live site**: https://portfolio-harsha9987.vercel.app (the stable
  project-scoped alias — use this one in profiles/links, not the
  per-deploy `portfolio-<hash>-harsha9987.vercel.app` URLs printed by each
  `vercel --prod` run).
- The page's `<head>` carries Open Graph + Twitter Card meta tags
  (`og:title`, `og:description`, `og:image`, `twitter:card`, etc.), using
  the stable production URL and `assets/photo.jpg` as the preview image. If
  the title/description changes, update these tags alongside `<title>`/the
  description `<meta>` — don't let them drift.

## File structure

```
Portfolio/
├── index.html              # The whole site: Hero → Work → About → Contact
│                            #   sections, floating theme toggle, no nav
├── css/
│   └── styles.css          # design tokens + all styling
├── js/
│   ├── projects-data.js     # project content (edit this to add/change projects) — included by index.html
│   └── script.js            # project rendering, scroll-reveal, theme toggle,
│                            #   back-to-top — all page logic
├── assets/
│   ├── photo.jpg            # used once, in the Hero section
│   ├── logos/                # institution logos used in About (essec.jpg, growthx.webp, etc.)
│   └── work/                  # PDFs (+ their cover JPEGs) for pdf-type projects, one subfolder per category:
│       ├── essec-growthx/      #   school-category PDFs (folder name kept from the old heading)
│       ├── worldline/           #   work-category PDFs
│       └── personal/             #   personal-category PDFs
├── vercel.json               # X-Robots-Tag override (see Tech stack & hosting)
└── CLAUDE.md
```

Keep this separation: **content lives in `projects-data.js` and directly in
`index.html`'s markup; logic lives in `script.js`; visual styling lives in
`styles.css`.** Don't hardcode project content into `script.js`, and don't
inline styles into the HTML.

## Single-page structure — sections, not pages

There's no nav and no other HTML files to navigate to. Everything is one
scroll down `index.html`:

1. **Hero** (`<section id="hero">`) is a two-column grid:
   - **Left column:** the name in large regular-weight serif (two lines,
     `.name-line`), then the headline in a smaller regular serif, a meta
     line (current role | school), and a "View my work ↓" text-link CTA.
     The CTA is a plain `href="#work"` anchor; smooth scrolling comes from
     `html { scroll-behavior: smooth; }`.
   - **Right column:** the portrait spans both rows and stretches to their
     height. Its top sits on the name's cap height (an em-based
     `margin-top`) and its bottom sits on the CTA. The `<img>` is absolutely
     positioned so its intrinsic height never makes the hero taller.
   - **Viewport-height scaling:** the name size (`--hero-name`), photo
     width (`--hero-photo-w`), page top padding (`--page-top`) and the
     hero's internal gaps all scale with viewport height (`svh`) as well as
     width. With width-only sizing, laptops running Windows display scaling
     (125–150%, ~540–650px of usable height) had the CTA pushed to the
     bottom edge and the photo spilling past the fold. Check any hero
     change at ~1280×540 as well as on a large monitor.
   - **Mobile:** the layout stacks in DOM order (name, photo, then text) as
     a plain `flex-direction: column`. Don't use `column-reverse`.
2. **Work** (`<section id="work">`) has a serif H2, then three static
   subsections, in this order (owner's choice): Worldline, Personal
   Projects, ESSEC. Each has a
   `.subhead` H3 and a ledger of project rows. **There is no accordion
   anymore.** Everything is always visible, since recruiters won't click to
   expand.
3. **About** (`<section id="about" class="about-section">`) wraps:
   - a visually-hidden H2 and the two intro paragraphs. Both are set in one
     identical style (regular serif, same size, colour and left edge). A
     large serif lead plus a smaller offset sans paragraph was tried, and
     the owner found the mixed fonts, sizes and alignment disjointed.
   - the Experience and Education ledgers,
   - "Outside of Work".
4. **Contact** (`<section id="contact">`) has a quiet serif line, the email
   as the one oversized serif line, then LinkedIn and phone.

**Hero and Work are both `min-height: 100vh`.** This keeps Work off-screen
until the visitor scrolls (or clicks the Hero CTA). Within that height, the
Hero's composition is vertically centred (`align-content: center`). An
early version centred much smaller content and felt empty; at the current
type scale, centring reads as deliberate.

**One type system for headings:**
- **Section heading:** a serif H2 (`.section-title`), with no eyebrow label
  above it. Small tracked-caps eyebrows were tried and dropped as a template
  tell.
- **Subsections:** every subsection uses `.subhead`. That covers Work's
  categories and About's Experience / Education / Outside of Work.
- **Project titles:** `.project-title` is one step smaller.
- **Weight:** all serif display type is weight 400. Source Serif 4 is loaded
  at 400/600 plus italic.

**Section boundaries**:
- `.projects` and `.about-section` get a `border-top` rule plus large
  spacing (`--space-10`). Top-level breaks are deliberately much bigger
  than subsection breaks.
- `.contact` has no `border-top`, removed by request (no divider between
  "Outside of Work" and Contact). It's separated by space only.

**One column grid**: `--ledger-cols` (`4fr | 6fr | 2fr`) is shared by Work's
rows and the credential rows, so every content column starts on the same x. Use it for anything new that sits in these
sections.

The floating **theme toggle** (`.theme-toggle-float`, fixed top-right) and
the bottom-right back-to-top button are the only persistent chrome. The
toggle's thumb is neutral grey and turns accent-blue only on hover. There's
deliberately no section-jump control; one was added and then removed
because it overlapped the Hero photo.

`script.js` has no per-page branching. It queries for elements and no-ops if
something isn't present.

### The inline theme-detection script

`index.html`'s `<head>` starts with an inline `<script>` (right after `<meta
charset>`, before everything else) that reads `localStorage.getItem('theme')`,
falls back to `prefers-color-scheme` if nothing's saved, and sets
`data-theme` on `<html>` synchronously. It must stay this early and inline
(not deferred, not moved into `script.js`) so the correct theme is applied
*before* the browser paints — otherwise reloading would flash dark before
switching to a saved light preference.

## Design system

All visual tokens are CSS custom properties defined once at the top of
`css/styles.css` (`:root`). When changing the look of the site, change the
token value — don't hardcode a new color/spacing value at the point of use.

- **Theme**: dark by default (background `#0a0b0f`, elevated surfaces
  `#13151c`), with a **light theme** available via `:root[data-theme="light"]`
  in `styles.css`. Light theme's background is a **warm off-white/cream**
  (`#f4efe4`, elevated `#ece7d9`, hover `#e3dcca`, border `#dcd5c2`) —
  deliberately not pure white; it was `#ffffff` originally, then warmed up
  twice by request (once to cream, then deepened further) partly for its own
  sake and partly so the light-theme ambient blue gradient (below) reads
  with more contrast against it. Both themes share the same token names
  (`--bg`, `--text`, `--accent`, etc.) — the light override block only
  changes the values, so every component that already uses the tokens works
  in both themes automatically with no special-casing. The `.theme-toggle`
  is a sliding switch (a pill track with static sun/moon icons at each end
  and a `.theme-toggle-thumb` that slides between them). It lives alone in a
  `.theme-toggle-float` wrapper (`position: fixed`, top-right corner — see
  "Single-page structure" above for why there's nothing else in that
  corner), wired up by `initThemeToggle()` in `script.js`. It flips the
  `data-theme` attribute on `<html>` and persists the choice to
  `localStorage` (`theme` key); absence of the attribute/stored value means
  dark. **The thumb's position is pure CSS**
  (`:root[data-theme="light"] .theme-toggle-thumb { left: 3px; }`, default
  `left: 29px`) driven directly off the same root attribute the inline head
  script sets before paint — not off JS/`aria-checked` — specifically so
  there's no flash or jump on page load. `initThemeToggle()` only toggles
  the attribute on click and keeps `aria-checked` (`role="switch"`) in sync
  for assistive tech; it does not touch the thumb's visual position.
- **Accent**: a single electric blue — `#3b82f6` in dark, a deeper `#1d4ed8`
  in light (for text-contrast reasons against the light background) — used
  sparingly for headings, tags, hover states, the accordion icon, the CTA
  button, and the theme-toggle thumb. Do not introduce a second accent
  color, and don't add a third color for light mode beyond this one
  deliberate shade adjustment. There's also a `--accent-rgb` token (the same
  color as a bare `R, G, B` component list, e.g. `59, 130, 246`) specifically
  so hover box-shadows can stay theme-correct via `rgba(var(--accent-rgb),
  0.4)` instead of hardcoding the dark theme's hex at the call site — every
  accent-tinted `box-shadow` in the file (`.timeline-item:hover
  .timeline-logo`, `.btn-primary:hover`, `.category:hover`,
  `.project-card:hover`) uses this pattern. Use it for any new glow/shadow
  that should use the accent color, rather than writing a new hardcoded
  `rgba(59, 130, 246, ...)`.
- **Type**: Space Grotesk (sharp, geometric sans) for everything — headings
  and body. No serif, no monospace. Max usable weight is 700 (Space Grotesk
  has no 800) — don't request a heavier weight.
- **Spacing**: an 8px-based scale (`--space-1` through `--space-8`). Use these
  variables instead of arbitrary pixel values.
- **Motion**: mostly subtle — hover states (card lift + soft accent glow,
  contact-row lift, CTA button lift), a fade/slide on the project-category
  accordion, a staggered fade-up on project cards when a category opens, and
  a soft scroll-reveal (`.reveal` class, applied to the hero, `.category`
  boxes, and the About-page sections, driven by `initScrollReveal()` in
  `script.js`) as they enter the viewport. The one more dynamic exception is
  the **ambient beams animation** (see below), which exists specifically
  because a fully static background felt too plain in dark mode — it was
  tuned down significantly from an initial version (single accent hue
  instead of multi-hue, low opacity, slow drift) to stay atmospheric rather
  than decorative. Don't add further attention-grabbing motion beyond these
  two categories.
- **Ambient background**: three layered pieces, all `position: fixed`
  (viewport-relative, not page-height-relative) and `pointer-events: none`,
  all behind real content:
  - `body::before` — a soft radial-gradient glow. In dark theme it's a
    top-right + bottom-left glow using `--accent-soft`. In light theme
    (`:root[data-theme="light"] body::before`) it's fully overridden to two
    washes rising from the **bottom-left and bottom-right corners** toward
    center, using the same accent blue at a custom `rgba(29, 78, 216, 0.15)`
    (stronger than the shared `--accent-soft` token, and a dedicated literal
    rather than changing that token, since `--accent-soft` is also used
    elsewhere for tags/hover backgrounds).
  - `body::after` — a faint grain texture (an SVG turbulence data URI at
    ~3.5% opacity, `mix-blend-mode: overlay`), same in both themes.
  - `.page-beams` — a `<canvas>` driven by `initPageBeams()` in `script.js`:
    ~10 slow-drifting, softly pulsing light beams, single accent hue
    (`hsl(217, 91%, 60%)`), heavily blurred, very low opacity. **Dark theme
    only** — `:root[data-theme="light"] .page-beams { display: none; }`,
    because the fixed blue hue didn't read well against the light
    background. `initPageBeams()` uses a `MutationObserver` on
    `<html>`'s `data-theme` attribute to start/stop the animation loop
    entirely when the theme is toggled, rather than drawing to a hidden
    canvas 60 times a second.

  All three are deliberately subtle — if any of them becomes visually
  noticeable rather than atmospheric, that's a bug, not a feature to lean
  into further.

  **Stacking-context gotcha, learned the hard way:** these all used to have
  `z-index: -1` (the natural instinct for "put this behind everything"), and
  it silently made them **completely invisible** — a real element (or even a
  pseudo-element) with a negative `z-index` inside `body` paints *behind
  `body`'s own solid background color*, not above it, once you also account
  for `body { display: flex }` making its children (`.main`, `.site-footer`)
  behave like positioned/z-indexed content rather than plain flow content.
  The fix that's now in place: `body::before`/`body::after`/`.page-beams`
  all use a small **positive** `z-index` (`0`/`1`), and `.main` and
  `.site-footer` are given an **explicitly higher** `z-index: 2` (with
  `position: relative`) so real content is guaranteed to paint above the
  ambient layers regardless of implicit flex-item/DOM-order stacking rules.
  If you ever add another fixed/absolute decorative layer, use this same
  positive-z-index-plus-explicit-content-z-index pattern — don't reach for
  `-1`, and verify with actual pixel sampling (not just "it looks fine in
  one screenshot") if you're unsure, since this bug is easy to miss in a
  quick visual check.
- **Layout**: no nav to clear anymore — `.main`'s top padding is a plain
  `var(--space-8)` (no `calc()` involving a nav height). Every section is
  part of the same centered content column, `max-width:
  var(--content-max-width)` (currently `1240px`). This only widens the
  *layout* (grids like project cards, About's two-column
  experience/education, hobby cards) — text elements (`.headline`,
  `.about-intro-text p`) keep their own readable measure; `.contact-headline`
  is forced to a single line only above a `1100px` min-width breakpoint
  (below that it wraps normally, to avoid horizontal overflow at in-between
  viewport widths).
- **Sticky footer**: `body` is a flex column (`min-height: 100vh`), `.main`
  carries `flex: 1 0 auto`, and `.site-footer` has `flex-shrink: 0`. This
  matters less now that the page is long by default (Hero and Work alone are
  each a full viewport tall), but don't break it regardless — don't change
  `.main`'s `flex` or `body`'s `display: flex` without preserving this
  behavior.
- **Hero photo**: `.hero-photo` sits to the right of the hero text on
  desktop (`assets/photo.jpg`, 280×280, rounded corners). It intentionally
  has **no colored border/glow** — a soft blue halo (`box-shadow` ring using
  `--accent-soft`) was tried and rejected ("the blue does not look good on
  the dark background"); it now just uses the same neutral card treatment as
  everything else on the site (`border: 1px solid var(--border)` + a plain
  dark drop-shadow for lift, no color). This is a different location than
  the old multi-page site's About-page photo — About no longer has a photo
  at all; `assets/photo.jpg` is now referenced once, in the Hero.

## Content conventions

- **Headline/positioning statement** (currently: *"A curious AI-native
  operator looking to own problems, solve them, and make a positive
  impact."*) is deliberately **generic and values-driven** — it does not name
  an industry (e.g. fintech, payments) or a job function. This was an
  explicit choice made with the site owner. If asked to revise the headline,
  preserve that constraint unless told otherwise.
- Credential entries (Experience, Education — in the About section) show **no
  dates** and only two lines: the organization/institution name (bold), then
  the role or degree below it. No extra detail line. Order is
  most-recent-first within each section, and Experience is listed before
  Education. Each entry also carries a small logo tile (`.timeline-logo`,
  a real institution logo image) to its left.
- Project blurbs, when present, should be short (1–2 sentences) — the card
  is a teaser, not the full case study. `blurb` is optional: for `pdf`-type
  projects especially, it's fine to omit it entirely and let the title + PDF
  preview carry the card (explicit site-owner preference — don't add
  blurbs back onto PDF projects that don't have one).
- Tone throughout: crisp, professional, no filler adjectives.
- Never invent facts about the site owner (hobbies, project details, bio
  copy) to fill a gap — use an explicit bracketed placeholder (e.g. `[Add
  hobby/interest]`) instead, so it's obvious what still needs real content.

## Project data model

Projects are plain JS objects in `js/projects-data.js`, grouped into three
arrays: `window.PROJECTS.work`, `.school`, `.personal`. `index.html` includes
this file (before `script.js`) and renders them into the Work section. Shape:

```js
{
  title: string,
  blurb: string,         // optional 1-2 sentence summary (used in place of
                         // detail.content for non-text projects)
  tags: string[],        // short labels, rendered as one quiet comma-separated
                         // line above the title (not pills)
  metric: string,        // optional — headline outcome figure for the row's
                         // right-hand column, e.g. '€37.5M'. Must already
                         // appear in the project's own text; never invent one.
  metricLabel: string,   // optional — caption under the figure
  detail: {
    type: 'text',
    content: string      // the summary paragraph
  } | {
    type: 'pdf',
    pdfUrl: string,      // path to a PDF in assets/work/<category>/
    cover: string        // optional — a small JPEG of one page of the deck,
                         // next to the PDF, used as the thumbnail
  } | {
    type: 'link',
    url: string,         // external destination (e.g. a GitHub repo)
    label: string,       // optional — primary link text (default 'View on
                         // GitHub' for github.com, else 'Open project')
    cover: string,       // optional — thumbnail JPEG, linking to `url`
    links: [{ label, url }], // optional — secondary external links
    downloadUrl: string, // optional — downloadable file in assets/work/
    downloadLabel: string // optional — defaults to 'Download file'
  }
}
```

**Every project renders as the same full-width ledger row** (`renderRow()`
in `script.js`), on the shared `--ledger-cols` grid
(`4fr | 6fr | 2fr`): tags + title on the left; the summary, deck cover or
links in the middle; the `metric` figure on the right (empty when a project
has no metric — that's intentional, don't fill it). Worldline, Personal
and ESSEC all use this one row system. An earlier version mixed
bordered cards, a 3-up cover grid and links-only rows, and read as three
templates stitched together. Don't reintroduce per-category layouts or
bordered cards.

- **`pdf`-type**: the title links to the PDF, a "PDF deck" note sits under
  it, and the middle column shows `detail.cover` on a dark `--bg-elevated`
  mat (so bright white and dark covers sit together), slightly dimmed at
  rest. The cover is also a link to the PDF, hidden from assistive tech
  because it duplicates the title link. Without a `cover`, it falls back to
  an inline iframe preview of the PDF.
- **`link`-type**: the title links to `detail.url`. The middle column holds,
  in order: the `blurb` (if any), the `detail.cover` thumbnail on the same
  mat as PDF covers (if any, linking to `detail.url`, decorative like PDF
  covers), then the links. The links are a primary text link (`detail.label`,
  defaulting to "View on GitHub ↗" or "Open project ↗"), any
  `detail.links` as quieter secondary external links with ↗, then the
  optional download link. They are siblings, never nested, because an `<a>`
  inside an `<a>` is invalid HTML. When a body holds more than one item,
  `.project-row-body > * + *` spaces them apart.
- **`text`-type**: the middle column is `detail.content`.

Use `link`-type for a project whose file format can't be previewed inline the
way a PDF can (e.g. a `.pbix` Power BI file). Link out to something that
*can* be previewed (a GitHub repo with a README/screenshots, a hosted demo)
and offer the raw file as a separate download, rather than inventing a fake
inline preview for it.

There is no `canva` type and no `icon` type. The old placeholder-thumbnail
system (outline SVG icons and letter glyphs on radial-glow tiles) was
removed in the Nov 2026 design pass because it carried no information and
read as template filler. Don't reintroduce either speculatively.

`js/script.js` renders these into the DOM on `DOMContentLoaded`. It has no
knowledge of specific projects, only of this shape. This means:

**To add a new project:** open `js/projects-data.js`, append a new object to
the correct array (`work`, `school`, or `personal`), save. Nothing else needs
to change.

**To add a PDF-backed project:** drop the PDF file into the matching
category subfolder under `assets/work/` (`essec-growthx/`, `worldline/`,
`personal/`, which mirror the three project categories). Set
`detail: { type: 'pdf', pdfUrl: 'assets/work/<category>/<filename>.pdf' }`.
Then render one representative page to a ~960px-wide JPEG next to it (same
basename, `.jpg`) and set `cover` to that path. Use the first page unless
it's illegible as a thumbnail; Telmont uses page 3, its positioning map,
because its title slide has overlapping text. The current covers were made
with PyMuPDF (`page.get_pixmap(...)`, `jpg_quality=82`) and are 30–75KB
each. Use clean, URL-safe filenames (lowercase, hyphens, no
spaces/`&`/parens). Most confidential work projects will be `text`-type
instead (no file to share).

**Large PDFs**: with covers, the page never loads the PDF itself until it is
clicked, so size only affects the click-through. A couple of the current
PDFs are 25–55MB, which is still slow to open on mobile. Flag this to the
site owner and suggest compressing before adding new ones.

**Empty categories get a "coming soon" message, not fake placeholders.**
`renderCategory()` checks `projects.length` and, if empty, renders a single
`.category-empty` message ("Some great work coming soon!"). Don't add
placeholder project objects to "fill" an empty category.

**To update credentials (education/work experience):** edit the `<li
class="timeline-item">` entries directly in `index.html`, inside the About
section's `.about-columns`. Each item is `.timeline-logo` (logo tile), then a
`.timeline-text` wrapper containing `.timeline-org` (bold) and
`.timeline-title` (role/degree). There are no dates. `.timeline-text` is
`display: contents`, so org and role sit directly on the shared
`--ledger-cols` grid: org in the first column with the logo in its left
gutter, and the role starting on the same x as Work's summaries.
Experience and Education are stacked full-width ledgers, not side-by-side
columns; side by side, a 2-item list next to a 3-item list left a visible
hole.

**About the `.timeline-logo` tiles:** each renders a real logo image from
`assets/logos/` (`essec.jpg`, `growthx.webp`, `icici-lombard.jpg`,
`manipal.jpg`, `worldline.webp`). The tile background is intentionally
white (`#fff`), because the source logos mix solid-color and
transparent/white backgrounds. There's no padding inside the tile, and logos
always show in their real colors. Grayscale/dimming by default was tried and
explicitly rejected by the site owner. Design critiques keep suggesting
monochrome logos, so treat that as the owner's call, not yours. Hovering the
row lifts the tile slightly with a soft accent glow; keep it to this single
subtle effect.

**To update contact info:** edit the Contact section in `index.html`. The
email is `.contact-primary` (the one oversized serif line, the page's
finale). LinkedIn and phone are `.contact-row` entries inside
`.contact-secondary`. The phone number is displayed grouped
(`+33 7 45 61 28 85`) while the `tel:` href stays unformatted. The footer
is just `© 2026 Sai Harsha Malla` and doesn't duplicate contact info.

## Current state / placeholders

- **`school` (heading "ESSEC") projects are real**: two PDF-backed
  projects (Telmont Marketing Strategy, UiPath Marketing Strategy), each
  `pdf`-type with a `cover` JPEG and no `blurb` (title + cover only, by
  explicit request). The heading was "ESSEC & GrowthX" until the GrowthX
  Groww teardown moved to Personal; GrowthX still appears in About's
  Education ledger.
- **`work` (Worldline) projects are real**: three `text`-type projects
  (Strategy & Business Potential — Nordics, AI Tooling for Enterprise GTM,
  SoftPOS Business Case — France). They are confidential, so there are no
  files. Each is a single ~40-60 word paragraph in `detail.content`. Nordics
  and SoftPOS carry `metric`/`metricLabel` (€37.5M / €8.37M) taken verbatim
  from their own text. AI Tooling has no figure, so its figure column stays
  empty; don't invent one. Keep new `work` entries in this word range unless
  told otherwise.
- **`personal` has three real projects**, in this order:
  - "GTM Revenue Engine — Merchant Activation" (first), `link`-type to its
    live Streamlit dashboard, with a cover (`assets/work/personal/
    gtm-revenue-engine.jpg`), GitHub and one-pager links, and a `95%`
    metric. It is an independent project about a **fictional** acquirer
    (Meridune Payments) on **synthetic** data, unrelated to Worldline. Keep
    it out of `work`, keep "fictional"/"synthetic" and "Built with Claude
    Code" in its copy, and don't add its simulated revenue figure.
  - "Groww Onboarding Breakdown", `pdf`-type with a cover, tags "Product
    Teardown, Onboarding", no `blurb`. Originally a GrowthX assignment;
    the owner moved it here from `school`.
  - "Data Jobs Dashboard — PowerBI", `link`-type pointing at its GitHub
    repo, with a download link for the raw `.pbix` (in
    `assets/work/personal/`). It has no summary yet; if the owner provides
    one, add it as `blurb`.
- **About section has real content throughout**:
  - two intro paragraphs in one matching serif style,
  - the Experience and Education ledgers, with real institution logos. The
    Worldline role reads "GTM AI Enablement Specialist" (owner's wording).
    The hero meta line keeps the shorter "GTM AI Enablement — Worldline".
  - the three "Outside of Work" items (Running, Vibe Coding, Cooking). These
    are plain text columns; the old outline icons were removed.

  The intro has two inline highlights (`.text-accent`: accent color,
  italic): "curious AI operator" in the first paragraph and "AI
  Enablement Specialist for GTM" in the second. These were chosen by the
  owner and replaced an earlier highlight on "payments and fintech". Don't
  add more.
- There is no resume/CV download button. This was an explicit choice (the
  site itself is meant to stand in for the resume).
- **Copy the owner may want to revisit** (flagged repeatedly by design
  critique; left untouched because copy is the owner's call):
  - "curious" appears in both the Hero headline and the About lead.
  - The exclamation marks in "…quick coffee chat!" and "Vibe coded this
    portfolio!".
  - "Watch this space" and "Love trying out new cuisines and recipes" are
    generic.
  - "What I've been working on lately" could be something more specific.
  - The `.edu` email is a fragile long-term contact.

## A note on `.superpowers/`

This directory contains tooling state from prior Claude Code sessions,
including leftover mockup artifacts from an earlier, unrelated brainstorming
session (different positioning — "GTM & Product Strategy, Payments" — and a
different layout, with a sidebar and no single-page structure). **That prior
direction was explicitly discarded** in favor of the design documented
above. Don't treat anything under `.superpowers/` as current project content
or direction.
