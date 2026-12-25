# Aung Khant Phyo — Portfolio

Personal portfolio website for Aung Khant Phyo, an aspiring Computer Science
student from Yangon, Myanmar. Built with HTML, CSS, JavaScript and
Bootstrap 5. Light-blue theme with a dark / light mode toggle.

## Files

```
index.html   — the whole page (sections, content, links)
style.css    — all styling: theme, layout, cards, carousels, lightbox
app.js       — theme toggle, View More, carousels, certificate lightbox
images/
  aung-khant.jpg                      — profile photo
  ged-credential.jpg                  — GED credential (OSSE, 674/800)
  cert-elementary-english.jpg         — Success Language Academy, Elementary
  cert-pre-intermediate-english.jpg   — Success Language Academy, Pre-Intermediate
  cert-ict-foundation.jpg             — YHA ICT Foundation Course
  cert-web-design-development.jpg     — YHA Web Design & Development (Fullstack)
  cert-python.jpg                     — YHA Python Programming
  cert-general-english-k-academy.jpg  — K Academy General English (4 Skills)
  cert-volunteer-nov-2026.jpg         — K Academy Volunteer, Guidance on Front Stage
```

The March 2026 volunteer certificate is intentionally **not** included: the
certificate the school issued for it is labelled "GED Course Completion",
which does not match the volunteer work, so only the correctly labelled
12 November 2026 volunteer certificate is shown.

## Run locally

```bash
python3 -m http.server
# open http://localhost:8000
```

Or just open `index.html` in a browser.

## Deploy — GitHub (public) + Vercel (free)

1. Create a **public** repository on GitHub, e.g. `My-Portfolio`
   (public, so universities and employers can see the code).
2. Push these files to it:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/aungKphyo/My-Portfolio.git
   git push -u origin main
   ```
3. In Vercel, **Add New → Project → Import** the repository. No build
   command and no framework preset are needed — it is a static site.
   Deploy, and you get a live URL like
   `https://my-portfolio-xxx.vercel.app`.
4. Every later `git push` redeploys automatically.

## Adding a project later

Add a new card in the Projects carousel in `index.html` (copy an existing
card, change the title, summary, tags and GitHub link). The carousel arrows
and pagination dots pick it up automatically. No JavaScript change is needed.
