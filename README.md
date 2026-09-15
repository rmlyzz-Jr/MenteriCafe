# Menteri Cafe POS — PWA Shell

A small, installable PWA wrapper around your existing Google Apps Script POS
(`script.google.com/.../exec`). It doesn't touch your Apps Script code at
all — it just loads it full-screen inside a mobile-first shell so it can be
**installed like a real app** on Android and iOS home screens.

Your Apps Script `doGet()` already sets
`setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)`, which is what
makes embedding it in an iframe possible. If you ever change that back to the
default, the shell will show a blank frame — keep `ALLOWALL` set.

## What's in here

| File | Purpose |
|---|---|
| `index.html` | The shell: full-viewport iframe, splash screen, install button, offline banner, iOS "Add to Home Screen" sheet |
| `manifest.webmanifest` | Makes the site installable (name, icons, theme colors, standalone display) |
| `sw.js` | Service worker — caches only the shell (offline-ready shell), **never** caches the live POS data |
| `offline.html` | Shown if the shell itself can't load with no connection |
| `icons/` | App icons (192/512, maskable variants, Apple touch icon, favicon) |

## 1. Deploy to GitHub Pages

1. Create a new GitHub repository (e.g. `menteri-cafe-pwa`).
2. Upload **all files in this folder**, keeping the `icons/` subfolder intact.
3. In the repo: **Settings → Pages → Build and deployment**
   - Source: `Deploy from a branch`
   - Branch: `main` / `(root)`
   - Save.
4. Wait ~1 minute, then open the URL GitHub gives you, e.g.
   `https://yourusername.github.io/menteri-cafe-pwa/`

GitHub Pages serves everything over HTTPS automatically — **PWAs require
HTTPS**, so no extra setup is needed.

> If you deploy under a subpath (`username.github.io/repo-name/`, which is
> the default for project pages), you don't need to change anything — every
> path in this project is relative (`./`), so it works from any subfolder.

## 2. Point it at your Apps Script app

Already done — `index.html` is pre-filled with:

```
https://script.google.com/macros/s/AKfycbx8xQOvuXphZ1-dbYoVrlHQJo8V43VTjHGWhk7r2BmxvBVTaALFz5589F8r9ezJKh-Viw/exec
```

If you ever redeploy your Apps Script project as a **new** deployment (not
"Manage deployments → Edit" on the existing one), the `/exec` URL changes.
Update it in one place:

```html
<!-- index.html -->
<iframe id="appFrame" src="PASTE_NEW_URL_HERE" ...>
```

## 3. Installing on a phone

**Android (Chrome):**
- Open the GitHub Pages URL.
- A "⬇️ Pasang Aplikasi" button appears automatically (or use Chrome's menu
  → "Install app" / "Add to Home screen").
- Tap it → the app installs with its own icon, splash screen, and no browser
  address bar.

**iPhone / iPad (Safari — required, Chrome iOS can't install PWAs):**
- Open the GitHub Pages URL in **Safari**.
- A bottom sheet appears automatically with steps, or manually:
  1. Tap the **Share** icon (square with an arrow) in the bottom toolbar.
  2. Scroll down, tap **"Add to Home Screen."**
  3. Tap **"Add."**
- The app now opens full-screen from the home screen, like a native app.

## 4. Notes & limitations

- **Internet is still required.** The POS itself (menu, stock, transactions,
  printing) lives on Google's servers — this shell only makes the *wrapper*
  installable and gives you an offline message instead of a blank white
  screen when there's no signal.
- **Geolocation** (used by the employee attendance PIN check-in) is passed
  through to the iframe via `allow="geolocation *"`. The phone will still
  show its normal OS permission prompt the first time.
- **Bluetooth thermal printing** (QZ Tray / Cleanter) works exactly as it
  does today in a normal browser tab — nothing about printing changes.
- If you want a custom domain instead of `github.io`, add a `CNAME` file
  with your domain name to the repo root and configure DNS — GitHub Pages
  supports this natively and still provides free HTTPS.
- To refresh the installed app's icon/theme after changing files here,
  bump `CACHE_VERSION` in `sw.js` so old installs pick up the new shell.
