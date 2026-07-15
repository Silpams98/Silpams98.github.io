# Silpa M S — Portfolio

🔗 **Live site → https://silpams98.github.io**

A modern, dark + neon single-page portfolio for a Site Reliability Engineer.
Pure HTML/CSS/JS — no build step, no dependencies. Just static files.

```
index.html      → structure & content
styles.css      → all styling (dark + neon theme)
script.js       → typing effect, scroll reveals, counters, nav
assets/         → photo.jpg and the résumé PDF live here
.nojekyll       → tells GitHub Pages to serve files as-is
```

## ✏️ How to edit the content

Everything is plain text in `index.html`. Search for the section you want and edit:

| Want to change…            | Where                                                     |
| -------------------------- | --------------------------------------------------------- |
| Name / tagline / bio       | `<!-- ===== HERO ===== -->` and `<!-- ===== ABOUT -->`    |
| Rotating words in hero     | `words` array near the top of `script.js`                 |
| Skills                     | `<!-- ===== SKILLS ===== -->` (add/remove `<li>` chips)   |
| Jobs                       | `<!-- ===== EXPERIENCE ===== -->` timeline cards          |
| Certs / education          | `<!-- ===== CREDENTIALS ===== -->`                        |
| Email / LinkedIn / GitHub  | search for `hello@example.com` and `href="#"` links       |
| Colors                     | the `:root { }` block at the top of `styles.css`          |

> **Tip:** replace `hello@example.com` (appears in a couple of places) with a real
> email, and swap the GitHub `href="#"` placeholders with a real profile URL.

## 👀 Preview locally

Open `index.html` directly in a browser, or run a tiny local server:

```bash
cd Silpa
python3 -m http.server 8000
# then open http://localhost:8000
```

## 🚀 Host on GitHub Pages (via GitHub Actions)

This repo includes `.github/workflows/deploy.yml`, which **automatically publishes the
site every time you push to `main`**. No manual build steps.

### Pick a URL first
- **User site** → `https://<username>.github.io` → name the repo **exactly** `<username>.github.io`
- **Project site** → `https://<username>.github.io/portfolio` → name the repo anything, e.g. `portfolio`

### Steps
1. **Create the repo** on GitHub → New repository → **Public** → (leave it empty, no README).
2. **Upload the code** — either:
   - **Git (recommended):**
     ```bash
     cd Silpa
     git init
     git add .
     git commit -m "Launch portfolio"
     git branch -M main
     git remote add origin https://github.com/<username>/<repo-name>.git
     git push -u origin main
     ```
   - **or Web upload:** on the empty repo page → "uploading an existing file" → drag in
     ALL files **including the hidden `.github/` folder and `.nojekyll`** (see note below).
3. **Turn on Pages:** repo **Settings → Pages → Build and deployment → Source = GitHub Actions**.
4. Open the **Actions** tab — the "Deploy portfolio to GitHub Pages" workflow runs (~1 min).
   When it's green ✅, your site is live at the URL above.

> ⚠️ **Hidden files matter.** `.github/workflows/deploy.yml` (the deploy job) and
> `.nojekyll` start with a dot and are easy to miss when zipping/uploading. Git handles
> them automatically; if you use the web uploader, make sure they're included.

## Custom domain (optional)
Add a file named `CNAME` containing your domain (e.g. `silpams.dev`), then point the
domain's DNS at GitHub Pages. Details: <https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site>
