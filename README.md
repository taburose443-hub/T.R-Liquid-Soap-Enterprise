# T.R Liquid Soap

Website for T.R Liquid Soap, built with React, TypeScript, and Vite.

## Run locally

Requirements: Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Create a production build with `npm run build`. To preview it locally, run `npm run preview`.

## Deploy to GitHub Pages

The `Deploy to GitHub Pages` workflow builds and deploys the site whenever a change is pushed to `master`. It can also be started manually from the repository's **Actions** tab.

In the repository settings, open **Pages** and select **GitHub Actions** as the build and deployment source. After the workflow completes, GitHub Pages will show the published site URL in the workflow run and in the Pages settings.

The production build uses the repository base path, and navigation uses URL hashes so all pages work on GitHub Pages without server-side route rewrites.
