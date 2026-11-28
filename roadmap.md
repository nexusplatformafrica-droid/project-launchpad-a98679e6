# Tasks

- [ ] Copy Firebase movies and episodes, then enable verified database cutover (blocked by Firebase read quota).
- [ ] Configure editable database defaults and preserve Firebase login.
- [ ] Add private desktop subscription/role fallback in the new database and verify it.

- [x] Create home-page-only dark floating App Download banner (`AppDownloadBanner`, 5s timeout, website only, opens `/app`)
- [x] Include all people from the 6 uploaded MTN banners cleanly (dark theme, zero blur, no MTN logos) in the home App Download banner
- [x] Highlight "Up to 4K HD" quality for desktop on the banner (and verify `/app` desktop copy matches)
- [x] Verify desktop & phone views of the home banner via Playwright screenshots, verify 5s auto-timeout and `/app` link, and commit