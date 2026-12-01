# Gospelhope David Oquong — portfolio redesign V3

A complete static website intended for GitHub Pages. No framework or package installation is needed. Extract the ZIP and open `index.html`, or serve the folder locally with `python3 -m http.server 8000` and open http://localhost:8000.

## Pages
- `index.html`: overview, work filters, affiliations, research, career and education
- `ibm.html`, `cloudmon.html`, `bark.html`: public-facing case studies
- `research.html`: publication library

## Visual sources and limitations
- IBM 8-bar logo: https://github.com/gilbarbara/logos/blob/main/logos/ibm.svg (bundled).
- Toyota mark: https://github.com/simple-icons/simple-icons/blob/develop/icons/toyota.svg (bundled).
- Bark.com: verified mark certificate asset https://ctlogs.dev/bimi/2294925323ef4eb2/logo.svg (external).
- GoodShape: site icon via Google favicon service (external); replace with the official wordmark when available.
- Nestlé text logo: https://commons.wikimedia.org/wiki/File:Nestle_textlogo_black.svg (external).
- University logos: https://commons.wikimedia.org/wiki/File:NU_Wordmark_Bh.svg and https://commons.wikimedia.org/wiki/File:University_of_Hertfordshire_Logo.svg (external). Check branding permissions before publishing.
- IBM public product screenshot referenced from https://www.ibm.com/products/concert/network-observability; displays a clearly labeled illustrative topology instead if remote image unavailable. Confirm permission and availability before publishing.
- CloudMon architecture diagram: authored from https://github.com/gospelhope/cloudmon/blob/main/README.md and project descriptions. It is not a dashboard screenshot. Team contribution is stated.
- CloudCost Tracker preview: screenshot rendered from the dashboard sections in https://github.com/gospelhope/cloudcost-tracker/blob/main/index.html and its matching CSS, using sample values set by the repository's JavaScript. No live cloud account data.
- External brand assets were not downloadable in this environment; fallback labels are included. Verify appearance online, and obtain local copies of approved logos before release. No generated stock imagery.

## Before publishing
Confirm exact Google Scholar profile URL (currently links to a search), research details, career dates/titles, public-safe IBM case study language, and logo permissions. No private customer data or internal IBM screenshots are included. The existing live site and main branch were not modified.

## Testing
Chromium local render with inlined CSS/JS/assets: desktop and mobile layout, filter behavior, mobile menu, architecture explorer and page render tested. External requests blocked in test environment. GitHub Pages deployment not tested.

## V3.1 changes
Hero display name: Gospelhope David. Boston location only. IBM role display: Product Management (AI & Network). Expanded case study covering AI, network observability/telemetry, synthetic monitoring, cloud monitoring, and APIs. Public IBM product images are linked from IBM pages; offline or blocked requests fall back to labeled local SVG concept diagrams. Images are illustrative context, not personally authored IBM screens.

## V3.2 — visual-first homepage
Four public IBM product visual references appear immediately after the company strip. Each attempts the supplied image URL, then the original IBM source. Local technical illustrations are explicitly labeled when remote images fail. The exact remote image bytes could not be downloaded in the authoring environment; for reliable production hosting, save the four original images locally (with appropriate rights) and replace the URLs. The IBM detail page is optional and concise. No live GitHub changes have been made.

## V3.3 — real visual sources
The AI chip illustration supplied by the portfolio owner is bundled as `assets/ai-chip.jpg`. Confirm the illustration's redistribution rights before public deployment. The three other IBM cards point to official IBM image URLs and product pages, with no fabricated flowcharts. Remote image downloads were blocked, so the other three screenshots are not bundled. If the host fails, the card provides a direct link to the original rather than a fake dashboard. To make all images self-contained, save approved original images into `assets/` as `network-observability.jpg`, `synthetic-monitoring.jpg`, and `cloud-monitoring.jpg` (use JPEG format); the site automatically prefers these files when present. IBM screenshots are product context, not claimed as the owner's own interface designs.

## V3.4
Compact, continuously moving company-logo strip with pause/resume, hover pause, and reduced-motion support. Existing image availability limitations remain.

Project previews: Bark public homepage screenshot from https://www.mypresences.com/service/bark/ (external image; product context). Expense Tracker preview is an SVG recreation of the repository's Home, Header and Analytics components using sample values, not a captured live dashboard. See https://github.com/gospelhope/Expense-Tracker-Application.
