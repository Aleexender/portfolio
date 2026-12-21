# Jung Hun Kim — Portfolio

[English](https://aleexender.github.io/portfolio/en/) · [한국어](https://aleexender.github.io/portfolio/ko/)

The root opens English unless the visitor selected Korean. Shared URLs always open the requested language. Language and dark mode preferences stay in the browser.

## Local preview

Use Node 24 LTS and npm. The production build includes both downloadable resumes, printed from the public pages with Chromium.

```sh
npm ci
npx playwright install chromium --only-shell
npm run check
npm run build
npm run preview
```

Open `/portfolio/` at the preview address. `npm run dev` serves the HTML during editing, without the build-generated PDFs.

## Publish

Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** before pushing to `main`. The Pages workflow publishes only `dist/`, not the repository root. Check both languages, direct case study URLs and the PDFs after deployment.

The same push publishes the redirect at [EC2](https://alex-portfolio.duckdns.org/). Its restricted deploy command requires the root `index.html`, `styles.css`, and `assets/`, not the Astro build. Check **Actions → Deploy portfolio to EC2** for the HTTPS file comparison. To retry, run the workflow on `main`; to roll back, revert the change and push again.

The EC2 deploy key is restricted to `/usr/local/bin/deploy-portfolio`. Changes to `.github/deploy-ec2` require a separate administrator install. Keep the Duck DNS address pointed at the instance and SSH reachable from the runner. If the server is replaced, verify its new host key before updating `PORTFOLIO_KNOWN_HOSTS`.

Keep both language versions in `src/data/` aligned. Use matching slugs and case IDs for translations. Add verified dates, roles, technologies and links to the shared catalog. The public pages and PDFs must exclude phone numbers, private source documents, customer data and internal code. Older learning materials are not part of the published site.
