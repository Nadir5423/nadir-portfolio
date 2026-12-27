# Nadir Ahmad — Portfolio

Personal portfolio website for **Nadir Ahmad** — Co-Founder, 7Scribes;
Ex AI/ML Trainee, NETSOL Technologies; Full-Stack Developer; Building TourGB.

Static site, no build step: `index.html`, `style.css`, `premium.css`,
`script.js` and `premium.js`.

## What's inside

- **Hero** — name, roles, tagline ("I don't just study tech. I build with it."),
  suit portrait on an orange background, links to his email, GitHub and LinkedIn.
- **About** — short point-style summary.
- **Experience** — timeline (7Scribes, NETSOL, TourGB, Student Council,
  Rah-e-Noor, tutoring).
- **Skills** — 25 skills as chips.
- **Projects (6)** — Smart Meter Reader, Islamia Public School Kuro Website,
  Chatbot, HASERIKHAN-hms, PRODUCT_CATALOG, TourGB.
  - Smart Meter Reader has **no GitHub link** — its repo is private.
  - Only the IPS website has a live-site link; Chatbot, HASERIKHAN-hms and
    PRODUCT_CATALOG link to their public GitHub repos.
- **Video work** — featured videos with playable players and poster
  thumbnails: 7Scribes Portfolio (57s), PocketSeam talking-head (33s),
  PocketSeam "Udhaar, SORTED." (7s vertical), HomeStoreLiving Winter Sale
  (20s, 1:1); plus more work: 7Scribes Documentary v6, Meet the Builders,
  Sports Wear Ad. Videos load on demand (`preload="none"`).
- **Resume** — full resume on the page (`resume.html`) and as a real PDF:
  `assets/Nadir_Ahmad_Resume.pdf` (2 pages). Both "Download resume"
  buttons link to the PDF (download attribute).
- **Contact** — his own email ahmadnadir5423@gmail.com, LinkedIn, GitHub,
  TourGB WhatsApp. 7scribes.com appears only on the 7Scribes experience entry.

## Files

```
nadir-portfolio/
├── index.html          # the portfolio (single page)
├── style.css           # all styling
├── premium.css         # premium visual overrides
├── script.js           # mobile nav + scroll reveal
├── premium.js          # premium interactions
├── resume.html         # on-page resume view (Download button links to the PDF)
├── README.md           # this file
└── assets/
    ├── Nadir_Ahmad_Resume.pdf   # real resume PDF (2 pages) — the download
    ├── photos/         # portraits, including the transparent hero cutout
    │   ├── nadir-photo-suit-orange.jpg
    │   ├── nadir-photo-full-orange.jpg
    │   └── nadir-photo-orange-clean.jpg
    ├── videos/         # 6 mp4 files (~74 MB total)
    │   ├── portfolio-7scribes.mp4   # 7Scribes Portfolio / Documentary v6 (same video, one file)
    │   ├── pocketseam-nadir.mp4
    │   ├── pocketseam-udhaar.mp4
    │   ├── homestore-winter-sale.mp4
    │   ├── meet-the-builders.mp4
    │   └── sports-wear-ad.mp4
    └── posters/        # 7 poster JPGs extracted with ffmpeg
```

Note: the 7Scribes Portfolio showreel and the 7Scribes Documentary v6
upload are byte-identical files, so one copy (`portfolio-7scribes.mp4`)
serves both cards. The HomeStoreLiving Winter Sale video appears once
only, in the featured row.

## GitHub Pages

Repo name: **nadir-portfolio** (account: Nadir5423).

1. Create the repo `Nadir5423/nadir-portfolio` on GitHub.
2. Push this folder's contents to the `main` branch.
3. GitHub → Settings → Pages → Source: **Deploy from a branch**,
   branch `main`, folder `/ (root)`.
4. The site goes live at `https://nadir5423.github.io/nadir-portfolio/`.

No build step is needed — Pages serves the static files directly.

# nadir-portfolio
