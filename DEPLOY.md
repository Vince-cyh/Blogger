# Deployment Guide — Cloudflare Pages

This site is designed to be deployed to **Cloudflare Pages** with zero CI configuration.
Cloudflare Pages will build & publish the site automatically on every `git push`.

## 1. Push to GitHub

```bash
# from the repo root
git add .
git commit -m "chore: initial commit"
git remote add origin git@github.com:<your-username>/blogger.git
git push -u origin main
```

## 2. Connect the repo to Cloudflare Pages

1. Sign in to <https://dash.cloudflare.com/>.
2. **Workers & Pages → Create application → Pages → Connect to Git**.
3. Select the GitHub repository you just pushed.
4. **Set up builds and deployments** with the values below.

## 3. Build configuration

| Field                   | Value                                |
| ----------------------- | ------------------------------------ |
| Framework preset        | **Astro**                            |
| Build command           | `npm run build`                      |
| Build output directory  | `dist`                               |
| Root directory          | *(leave blank — repo root)*          |
| Environment variables   | `NODE_VERSION = 20`                  |

> Cloudflare Pages auto‑detects `package.json` and runs `npm install` first.

## 4. First deploy

Click **Save and Deploy**. The first build typically takes 1–2 minutes.
You will get a `*.pages.dev` URL once it succeeds.

## 5. Custom domain (optional)

1. Go to your project → **Custom domains → Set up a custom domain**.
2. Enter your domain (e.g. `blog.example.com`).
3. Cloudflare Pages will provision an SSL certificate automatically (a few minutes).

## 6. Updating the site

Just push to `main`:

```bash
git add .
git commit -m "post: my new article"
git push
```

A new deployment is triggered automatically. Preview URLs are also generated for every non‑main branch and pull request.

## Troubleshooting

- **Build fails with `Cannot find module ...`** — ensure `package-lock.json` is committed.
- **Wrong Node version** — confirm `NODE_VERSION=20` is set in the project's environment variables.
- **Sitemap / RSS missing** — check `site` is set in `astro.config.mjs` to the production URL before building.
