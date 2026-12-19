# Changelog

## 1.0.1 (2026-12-18)

- Subscriptions list view: YouTube's Shorts row keeps its normal size. With Hide Shorts off, the list view stretched each Short to the full width of the feed.
- The popup's "Report What You're Seeing" link and the extension's homepage link use the current griffith.software addresses.
- Scheduled YouTube test: the Subscriptions check skips YouTube's own shelves, such as "Most relevant", and checks that the Shorts row keeps its size.

## 1.0.0 (2026-11-17)

First release.

- Watch Later and Add to Queue buttons on video thumbnails on the home page, the Subscriptions feed and search results, using each video's own menu. The buttons also show on YouTube's inline preview while it plays. Cards that still have YouTube's own buttons, and ads, are left alone.
- Newest First on the search results page: sorts the results YouTube has loaded by upload time, newest first, and keeps sorting as more load. Upload-time buttons apply YouTube's own filter: Last Hour, Today, This Week, This Month and This Year.
- Subscriptions list view: one video per row, in upload-time order, with a separate Hide Shorts switch.
- Self-check on every YouTube page, with a status for each fix in the popup, a "YouTube Changed This Page" message after two failed loads in a row, and a mark on the toolbar icon.
- Popup with a switch per fix, About, and settings export and import.
- Scheduled YouTube test (signed out on GitHub Actions every 6 hours, signed in daily on a test PC) that opens, updates and closes GitHub issues.
