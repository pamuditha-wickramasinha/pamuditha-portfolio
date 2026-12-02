# Pamuditha Wickramasinha — Portfolio

Personal portfolio site for a Senior Software Engineer. Plain HTML, CSS and JavaScript: no framework, no build step, no dependencies.

## Project structure

```
pamuditha-portfolio/
├── index.html                  # All page content (edit text here)
├── assets/
│   ├── css/styles.css          # Design tokens, layout, components, dark mode
│   ├── js/main.js              # Theme toggle, count-up, cursor glow, scroll reveal, nav highlight
│   ├── img/favicon.svg         # Browser tab icon
│   └── docs/Pamuditha_Wickramasinha_Resume.pdf   # Linked from the "Resume" buttons
├── robots.txt                  # Lets search engines index the site
├── sitemap.xml                 # Tells search engines which pages exist
└── README.md
```

## Run locally

Open `index.html` in a browser. Or, to serve it like a real website:

```powershell
python -m http.server 8000
```

Then visit http://localhost:8000.

## Editing guide

| To change… | Edit |
|---|---|
| Name, title, pitch | `index.html` → `<header class="profile">` |
| "Currently" box (update every 1–2 months) | `index.html` → `<aside class="now">` |
| Add a job | Copy a `<li class="xp">` block in the Experience section |
| Architecture diagram | The `<details class="arch">` block inside each job |
| Recommendations | `<figure class="quote">` in the Recommendations section |
| Colours | `assets/css/styles.css` → `:root` tokens (`--accent` is the teal) |
| Resume | Replace the PDF in `assets/docs/` (keep the same file name) |
| Photo | Replace `<div class="avatar">PW</div>` with `<img class="avatar" src="assets/img/photo.jpg" alt="Pamuditha Wickramasinha">` |

## Before going live: checklist

- [x] Site URL set to `https://pamuditha-wickramasinha.github.io/pamuditha-portfolio/`. If you move to a custom domain, replace it in `index.html`, `robots.txt` and `sitemap.xml`
- [ ] Add `assets/img/og-image.png` (1200×630), the preview image shown when the link is shared on LinkedIn or WhatsApp
- [ ] Set the ICAC 2023 "Read paper" link
- [ ] Check that the "Read on LinkedIn" recommendations link opens the right page
- [ ] Optional: add a profile photo

## Deploy

The site deploys automatically with **GitHub Actions** (`.github/workflows/deploy.yml`):

1. **One-time setup:** on GitHub, open the repo **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
2. Push to `main`. The workflow publishes `index.html`, `assets/`, `robots.txt` and `sitemap.xml`. README and other repo files stay off the live site.
3. Watch progress in the **Actions** tab. When it finishes, the site is live at https://pamuditha-wickramasinha.github.io/pamuditha-portfolio/
4. To re-deploy without a code change, go to Actions → "Deploy to GitHub Pages" → **Run workflow**.

### Other free hosts

- **Netlify** or **Cloudflare Pages:** connect the repo. No build command is needed, and the output directory is the root (`/`).
- **Netlify** or **Cloudflare Pages:** connect the repo or drag and drop the folder. No build command is needed, and the output directory is the root (`/`).
- **Custom domain:** buy one (e.g. `pamuditha.dev`) and point it at your host from the host's domain settings.

## What's built in

- Responsive layout (a two-column sticky profile on desktop, one column on mobile)
- Light and dark mode that follows the system setting and remembers the visitor's choice
- SEO: meta description, canonical URL, Open Graph and Twitter cards, and JSON-LD `Person` structured data
- Accessibility: skip link, landmarks, visible focus, ARIA labels, and respect for `prefers-reduced-motion`
- Print stylesheet
