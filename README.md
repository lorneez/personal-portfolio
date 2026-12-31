# Lorne Zhang — portfolio

Personal portfolio at https://lornezhang.me. React, TypeScript and Vite; no runtime animation or UI dependencies. The editorial V2 is a single responsive page supporting legacy /career and /projects links, with a conceptual interactive systems diagram, actual product screenshots, a keyboard/swipe gallery and the existing Formspree contact integration.

## Local development

Use Node 22 (the same major version as CI and AWS Amplify). Run:

```sh
npm ci
npm run dev
npm run build
```

## Verification

The GitHub Actions workflow checks production builds for PRs and master. For local browser tests, install Python Playwright and Chromium, then run:

```sh
python -m pip install playwright
python -m playwright install chromium
npm run build
python scripts/portfolio-smoke.py
```

The smoke test checks eight viewport widths, compact navigation, all career and system controls, product preview switches, gallery swipe/keyboard behavior, field validation, mocked Formspree success and failure, reduced motion and page errors. It never sends real contact messages. Use `PORTFOLIO_URL=https://lornezhang.me/` to check production. Optionally pass `PORTFOLIO_BROWSER` for a Chromium executable and `PORTFOLIO_SCREENSHOTS` for screenshot output.

## Deployment

AWS Amplify/CloudFront serves the existing domain and builds the master branch using amplify.yml. Merge only after tests and CI succeed; verify the new page and asset hashes at the actual production domain. Do not recreate infrastructure or change DNS.

## Assets

Personal photography comes from the existing repository; WebP derivatives are used for the site. Networthing screenshots are from its unauthenticated public production landing page and show the site's example data, not the owner's personal financial information. Beauty screenshots show a new empty guest vanity from the production builder. Both captured December 30, 2026 Pacific time, with no private account data. Fonts are locally hosted Manrope and Bodoni Moda under the included SIL Open Font Licenses. Meta and TikTok icons are from Simple Icons (CC0; trademarks belong to their owners); the other employers use names, not fabricated logos.
