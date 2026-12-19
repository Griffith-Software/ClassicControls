// SPDX-License-Identifier: LicenseRef-Apache-2.0-with-Commons-Clause
// Copyright (c) 2026 Griffith Software — https://griffith.software

// A small stand-in for YouTube's search page, served at https://www.youtube.com/ during the
// browser test. It uses YouTube's element names so the real rules in data/fixes.json apply.
// `broken: true` leaves out the results list the Newest First fix needs (its "anchor").

const VIDEOS = [
  ['a1', 'Older video', '3 weeks ago', '3w ago'],
  ['a2', 'Newest video', '5 minutes ago', '5 min ago'],
  ['a3', 'Middle video', '2 days ago', '2d ago'],
  ['a4', 'Recent video', '7 hours ago', '7h ago'],
  ['a5', 'Old video', '1 year ago', '1y ago']
];

function card([id, title, label, short]) {
  return `
  <ytd-video-renderer data-id="${id}">
    <div id="dismissible">
      <ytd-thumbnail style="display:block;position:relative;width:240px;height:135px;background:#888">
        <a id="thumbnail" href="/watch?v=${id}" style="display:block;width:100%;height:100%"></a>
      </ytd-thumbnail>
      <div class="text">
        <a id="video-title" href="/watch?v=${id}">${title}</a>
        <div id="metadata-line"><span>1K views</span><span aria-label="${label}">${short}</span></div>
        <div id="menu"><ytd-menu-renderer><yt-icon-button id="button"><button aria-label="Action menu">⋮</button></yt-icon-button></ytd-menu-renderer></div>
      </div>
    </div>
  </ytd-video-renderer>`;
}

// A stand-in for the Subscriptions feed: a grid of videos with YouTube's "Most relevant" and
// Shorts shelves in the middle of it.
export function subsPage() {
  const item = ([id, title, , short]) => `
    <ytd-rich-item-renderer data-id="${id}"><yt-lockup-view-model><div>
      <a class="ytLockupViewModelContentImage" href="/watch?v=${id}"></a>
      <div class="ytLockupViewModelMetadata"><h3>${title}</h3>
        <span class="ytContentMetadataViewModelMetadataText">1K</span>
        <span class="ytContentMetadataViewModelMetadataText">${short}</span></div>
    </div></yt-lockup-view-model></ytd-rich-item-renderer>`;
  const short = (n) => `<ytd-rich-item-renderer data-short="${n}"><ytm-shorts-lockup-view-model><a href="/shorts/s${n}"></a></ytm-shorts-lockup-view-model></ytd-rich-item-renderer>`;
  const shelf = (attr, inner) => `<ytd-rich-section-renderer><div id="content"><ytd-rich-shelf-renderer ${attr}><div id="contents">${inner}</div></ytd-rich-shelf-renderer></div></ytd-rich-section-renderer>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Subscriptions - YouTube</title>
<style>
  body { font-family: Arial, sans-serif; margin: 0; }
  ytd-rich-grid-renderer, ytd-rich-section-renderer, ytd-rich-shelf-renderer, ytd-rich-item-renderer, yt-lockup-view-model { display: block; }
  ytd-rich-section-renderer { width: 100%; }
  #contents { display: flex; flex-wrap: wrap; }
  ytd-rich-item-renderer { width: 30%; margin: 0 1% 20px; }
  [is-shorts] ytd-rich-item-renderer { width: 18%; margin: 0 1% 20px; }
  .ytLockupViewModelContentImage { display: block; aspect-ratio: 16 / 9; background: #888; }
  ytm-shorts-lockup-view-model a { display: block; aspect-ratio: 9 / 16; background: #666; }
</style></head>
<body><ytd-app><ytd-page-manager><ytd-browse page-subtype="subscriptions"><ytd-rich-grid-renderer><div id="contents">
  ${VIDEOS.slice(0, 2).map(item).join('')}
  ${shelf('', item(['m1', 'Relevant video', '', '1d ago']) + item(['m2', 'Relevant video 2', '', '10h ago']))}
  ${shelf('is-shorts', [1, 2, 3, 4, 5].map(short).join(''))}
  ${VIDEOS.slice(2).map(item).join('')}
  <ytd-continuation-item-renderer>Loading…</ytd-continuation-item-renderer>
</div></ytd-rich-grid-renderer></ytd-browse></ytd-page-manager></ytd-app></body></html>`;
}

export function searchPage({ broken = false } = {}) {
  const items = VIDEOS.map(card).join('\n');
  const results = broken
    ? `<div id="moved-results">${items}</div>`
    : `<ytd-section-list-renderer><div id="contents">
         <ytd-item-section-renderer><div id="contents">${items}</div></ytd-item-section-renderer>
         <ytd-continuation-item-renderer>Loading…</ytd-continuation-item-renderer>
       </div></ytd-section-list-renderer>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>test - YouTube</title>
<style>
  body { font-family: Arial, sans-serif; margin: 0; }
  ytd-video-renderer { display: block; margin: 8px 0; }
  ytd-video-renderer #dismissible { display: flex; gap: 12px; }
  tp-yt-iron-dropdown { position: fixed; top: 10px; left: 10px; background: #fff; border: 1px solid #ccc; }
</style></head>
<body>
<ytd-app>
  <ytd-page-manager>
    <ytd-search>
      <ytd-search-header-renderer><div>Filters</div></ytd-search-header-renderer>
      ${results}
    </ytd-search>
  </ytd-page-manager>
  <ytd-popup-container></ytd-popup-container>
</ytd-app>
<script>
  // Three-dot menu: opens a dropdown with the same item wording as YouTube.
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button[aria-label="Action menu"]');
    if (!btn) return;
    const id = btn.closest('ytd-video-renderer').dataset.id;
    const host = document.querySelector('ytd-popup-container');
    host.innerHTML = '<tp-yt-iron-dropdown><ytd-menu-popup-renderer>' +
      '<tp-yt-paper-item role="menuitem" data-act="queue">Add to queue</tp-yt-paper-item>' +
      '<tp-yt-paper-item role="menuitem" data-act="wl">Save to Watch later</tp-yt-paper-item>' +
      '</ytd-menu-popup-renderer></tp-yt-iron-dropdown>';
    host.querySelectorAll('[role=menuitem]').forEach((item) => item.addEventListener('click', () => {
      document.body.dataset.lastAction = item.dataset.act + ':' + id;
      document.body.dataset.menuOpacity = getComputedStyle(host.querySelector('tp-yt-iron-dropdown')).opacity;
      host.innerHTML = '';
    }));
  });
</script>
</body></html>`;
}
