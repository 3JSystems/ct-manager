# CTMS Field

Streamlined Android app (installable web app, works offline) for:

1. **CTMS job records → IDNO forms.** Site address, switchgear serial, CoP, CT make/VA/class,
   ratios available and installed, fuse ratings, measured ratio (with % error), cable burden
   (calculated from length, or < 0.5 VA), date and finger signature.
   It fills the IDNO's own fillable PDF (after a one-off field mapping in Settings), or produces
   a built-in CT record PDF. Export all jobs to CSV.
2. **Site-specific RAMS.** Upload the RAMS PDFs once, then per site: enter address, tick
   the RAMS needed, sign. Output is one PDF with a signed cover page and the site address stamped
   on every page. Saved in the app, saved to the phone, and emailed through the share sheet.

## Android APK
Every push that changes the app builds an APK in GitHub Actions (`.github/workflows/android.yml`)
and publishes it to the **CTMS Field APK** release:
`https://github.com/3JSystems/ct-manager/releases/tag/apk-latest`

On the phone: open that link, download `CTMS-Field.apk`, tap it, allow "install unknown apps"
for the browser when asked. Newer builds install over the top and keep your data **as long as
they are signed with the same key**: set the `ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD`
and `ANDROID_KEY_ALIAS` repository secrets. Without them CI makes a debug-signed APK.

In the APK: "Save copy" writes to `Documents/CTMS`, "Email" opens your mail app with the PDF
attached and the default recipient filled in, the Android back button works through screens.

The Android project is in `android/` (Capacitor). `npm ci && npx cap sync android` copies `ctms/`
into it; Capacitor's CLI needs Node 24+.

## Install as a web app instead
Host this folder over HTTPS (e.g. GitHub Pages → `https://<user>.github.io/ct-manager/ctms/`),
open it in Chrome, then menu → **Install app / Add to Home screen**.

## Notes
- Data stays on the phone (IndexedDB). Use Settings → Backup to move it or share setup with colleagues.
- Word RAMS/forms must be saved as PDF first.
- Bump `VERSION` in `sw.js` when changing files so phones pick up the update.
