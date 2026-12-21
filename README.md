# Jung Hun Kim — Portfolio

Public site: https://aleexender.github.io/portfolio/

A responsive, English-language portfolio for backend and product engineering roles. Built with semantic HTML and CSS, without runtime dependencies, scripts, trackers, remote fonts, or a build step.

## Preview

```sh
python3 -m http.server 8769 --bind 127.0.0.1
```

Open http://127.0.0.1:8769/. Check desktop and mobile layouts, navigation anchors, expandable case studies, project links, and keyboard focus before publishing.

## Publish

GitHub Pages serves the repository root from `main`. Push the reviewed site changes to `main`; confirm the Pages deployment and the public URL afterward. `.nojekyll` preserves direct static-file serving.

The same push also deploys `index.html`, `styles.css`, and `assets/` to [EC2](https://alex-portfolio.duckdns.org/). Check **Actions → Deploy portfolio to EC2** for the HTTPS file comparison. To retry, run the workflow on `main`; to roll back, revert the change and push again.

The EC2 deploy key is restricted to `/usr/local/bin/deploy-portfolio`. Changes to `.github/deploy-ec2` require a separate administrator install. Keep the Duck DNS address pointed at the instance and SSH reachable from the runner. If the server is replaced, verify its new host key before updating `PORTFOLIO_KNOWN_HOSTS`.

## Content and privacy

- `index.html`: profile, experience, high-level professional case studies, public learning projects, and contact links.
- `styles.css`: responsive and print styling, with reduced-motion support.
- `assets/portrait.jpg`: optimized supplied portrait with image metadata removed.
- `assets/favicon.svg`: local favicon.
- Only professional summaries are published; no employer source, private repository contents, phone number, credentials, or resume PDFs are included.
- The contact email, professional profile links, and portrait are intentionally public. GitHub receives normal hosting requests; the site adds no analytics or contact-form collection.
- Legacy Notion-export assets are retained untouched to avoid deleting unrelated historical material. The new page does not load their embeds or external widgets.

Update claims from verified career materials rather than adding estimated performance metrics. The professional case studies are summaries, not source-code samples. Personal learning projects are labeled separately from employment.

## Hosting limits

The page supplies a restrictive meta CSP and a referrer policy. GitHub Pages controls HTTP headers; repository files cannot set custom HSTS, frame-ancestors, or X-Frame-Options headers. The site has no forms, scripts, or server-side data handling.
