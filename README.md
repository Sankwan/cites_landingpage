# CITES Ghana landing page

Responsive static website for CITES Ghana, with light/dark/system themes, Android APK download, privacy policy, email account-deletion instructions and support information.

## Deploy on Vercel

Import this repository into Vercel. Framework preset: **Other**. Root directory: repository root. Output directory: **dist**. No install command or build command is needed. `vercel.json` includes the output directory, security headers, APK download headers and alternate policy redirects.

Git pushes to the connected production branch can trigger automatic deployment once the Vercel project is connected.

Public paths:

- `/` — landing page
- `/privacy/` — privacy policy
- `/delete-account/` — account-deletion request instructions
- `/support/` — support contact
- `/downloads/cites-ghana.apk` — direct Android download

## Update the APK

Replace `dist/downloads/cites-ghana.apk` with the approved release and update the size displayed in `dist/index.html`. The bundled file is the existing supplied release APK dated 28 November 2026; it has not been rebuilt as part of this website.

## Privacy and deletion

The policy adapts the operator-supplied published policy. Email is the only contact shown. Confirm policy terms, retention and the monitored privacy mailbox before store submission. The deletion button opens an email draft; this static site does not erase accounts or send email itself.

## Local preview

Run `python3 -m http.server 8766 --directory dist`, then open http://localhost:8766.

## Assets

Outfit fonts are self-hosted. Their license is included at `dist/assets/fonts/OFL.txt`. Phone interfaces are labelled HTML illustrations, not app screenshots. No mobile application source, credentials or release-review drafts are part of this website repository.

Netlify deployment remains supported through `netlify.toml` and the files in dist.
