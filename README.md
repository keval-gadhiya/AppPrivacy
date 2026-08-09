# Save Later

Privacy Policy and support website for the **Save Later** iOS app.

Built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS**, and
exported as a fully **static** site (`out/`) for GitHub Pages or any static host.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/privacy/` | Privacy Policy |
| `/terms/` | Terms of Use |
| `/support/` | Support |
| `/policies/` | Other apps’ privacy policies (legacy hub) |

## Contact email

Update the email in one place:

[`lib/site.ts`](./lib/site.ts) → `CONTACT_EMAIL`

## Develop & build

```bash
npm install
npm run dev            # http://localhost:3000
npm run typecheck
npm run lint
npm run build          # static export → ./out
npm run serve          # preview ./out locally
```

## Deploy (GitHub Pages)

This repo uses `output: "export"` with `basePath: "/AppPrivacy"`.

1. Set `site.url` in [`lib/site.ts`](./lib/site.ts) if your host URL changes.
2. Push to `main` — [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) builds and deploys `./out`.

For a custom domain or root hosting, remove `basePath` / `assetPrefix` from
[`next.config.mjs`](./next.config.mjs) and update `site.url`.

## Privacy notes (verified against the app)

Inspected `Day 11 - Save Later` dependencies before writing the policy:

- Local storage: Hive
- Password secrets: `flutter_secure_storage` (iOS Keychain)
- Vault unlock: `local_auth` (Face ID / Touch ID / passcode)
- Reminders: `flutter_local_notifications` (local)
- Optional metadata fetch: `http` to destination URLs
- Optional favicons: Google favicon service by domain
- No Firebase, analytics, ads, crash SDKs, or cloud auth found

---

Legacy multi-app privacy pages remain at `/privacy/<slug>/` so existing App Store
links continue to work.
