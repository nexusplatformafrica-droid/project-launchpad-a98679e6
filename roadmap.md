# Tasks

- [ ] Copy Firebase movies and episodes, then enable verified database cutover (blocked by Firebase read quota).
- [x] Configure editable database defaults and preserve Firebase login.
- [x] Add private desktop subscription/role fallback; unit tests pass and unsigned requests are rejected.
- [ ] Verify signed-in copy and desktop paid-access flow with real records (blocked by Firebase read quota and unavailable Firebase user session).
- [ ] Distribute updated desktop installer (needs a desktop release build and a published website).

- [x] Create home-page-only dark floating App Download banner (`AppDownloadBanner`, 5s timeout, website only, opens `/app`)
- [x] Include all people from the 6 uploaded MTN banners cleanly (dark theme, zero blur, no MTN logos) in the home App Download banner
- [x] Highlight "Up to 4K HD" quality for desktop on the banner (and verify `/app` desktop copy matches)
- [x] Verify desktop & phone views of the home banner via Playwright screenshots, verify 5s auto-timeout and `/app` link, and commit