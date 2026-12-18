# Hukam MP3 — Official Dedicated Website (`ytmp3.likehukam.com`)

Dedicated product landing page for **Hukam MP3 (v2.0.0)** — an ultra-fast, private, zero-ad Windows YouTube to MP3 desktop app built by [Hukam Labs](https://labs.likehukam.com/).

## Direct Downloads Included
Both Windows binaries are hosted directly in `public/downloads/` for instant CDN delivery (with `_headers` configured for Cloudflare Pages):
- `/downloads/HukamYTMP3Downloader-Setup-v2.0.0.exe` (~2.97 MB — Windows NSIS Setup)
- `/downloads/HukamYTMP3Downloader.exe` (~10.44 MB — Portable Executable)

## Local Development & Build
```bash
npm install
npm run dev      # local preview
npm run build    # production build -> dist/
```

## Deploying to `ytmp3.likehukam.com` (Cloudflare Pages)
1. Connect this repository (`hellohukam/hukam-mp3-website`) in Cloudflare Pages.
2. Set **Build command** to `npm run build` and **Build output directory** to `dist`.
3. Add custom domain `ytmp3.likehukam.com` in Cloudflare Pages → Custom Domains.
