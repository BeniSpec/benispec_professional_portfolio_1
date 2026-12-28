# Benat Siraj Ahmed: Portfolio (Vite + TypeScript)

Dark, terminal-style portfolio in the same purple / pink / green theme as the GitHub profile.
No UI framework: just Vite, TypeScript and hand-written CSS (about 40 KB in total).

## Run it on your computer

```bash
npm install
npm run dev        # opens http://localhost:5173
npm run build      # creates the finished site in /dist
npm run preview    # test the built site locally
```

Needs Node.js 18 or newer.

## Where to edit what

| To change… | Edit this file |
|---|---|
| Email, GitHub, LinkedIn, resume links, analytics code, typing-effect roles | `src/config.ts` |
| Projects (cards, filters, links) | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Journey / timeline | `src/data/timeline.ts` |
| Certificates everyone sees | `src/data/certificates.seed.ts` |
| About text, hero text, section headings | `index.html` |
| Colours, fonts, spacing | `src/styles/tokens.css` (and the other files in `src/styles/`) |
| Photo | replace `public/images/profile-avatar.jpg` (a square head-and-shoulders crop works best) |

## Publish it

**Option A: simplest (no build tools needed).**
Upload the contents of the ready-made site folder (`index.html`, `assets/`, `images/`, `favicon.svg`) to the root of your GitHub Pages repo. Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

**Option B: automatic builds.**
Put this whole project in the repo, then Settings → Pages → Source: **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.
Do not mix A and B in the same repo.

## Analytics (GoatCounter)

Create a free site at goatcounter.com, then put its code in `src/config.ts` (`goatcounterCode`). Leave it as `""` to switch analytics off. It does nothing on localhost.

## Certificates

Click the lock icon in the Certificates section and enter the owner passcode.
Certificates you add are saved in **your browser only**. To show them to everyone:
1. Click **Export** in the admin panel.
2. Copy the entries into `src/data/certificates.seed.ts`, and put each image in `public/images/`, pointing `image` at `assetUrl("images/your-file.png")`.
3. Rebuild and publish.

**Changing the passcode:** the code stores only a SHA-256 fingerprint of it (in `src/modules/certificates/admin.ts`). Run the one-liner in the comment above `ADMIN_PASSCODE_SHA256` in your browser console to get the fingerprint of a new passcode. This is a light deterrent on a static site, not real security. Never reuse a password from anywhere else.
