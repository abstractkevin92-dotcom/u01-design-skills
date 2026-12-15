// DOM audit for an existing page. Evaluate with browser js():
//   js(await (await fetch('/assets/dom_audit.js')).text())
// or paste the IIFE body into js(). Returns a JSON-serialisable object.
(() => {
  const all = (sel) => Array.from(document.querySelectorAll(sel));
  const txt = (el) => (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  const rect = (el) => el.getBoundingClientRect();

  // 1. Heading order (h1 first, no skipped levels)
  const levels = all('h1,h2,h3,h4,h5,h6').map((h) => Number(h.tagName[1]));
  const headingSkips = [];
  levels.forEach((lv, i) => {
    if (i === 0) { if (lv !== 1) headingSkips.push({ index: i, level: lv, reason: 'first heading is not h1' }); return; }
    if (lv - levels[i - 1] > 1) headingSkips.push({ index: i, from: levels[i - 1], to: lv });
  });

  // 2. Inputs without an accessible name
  const unlabeled = all('input:not([type=hidden]),select,textarea').filter((el) => {
    const named = (el.labels && el.labels.length) || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby');
    return !named;
  }).map((el) => ({ id: el.id, type: el.type || el.tagName }));

  // 3. Images without alt or without reserved size (CLS)
  const imgIssues = all('img').map((img) => ({
    src: (img.getAttribute('src') || '').split('/').pop(),
    noAlt: !img.hasAttribute('alt'),
    noSize: !(img.getAttribute('width') && img.getAttribute('height')) && !img.style.aspectRatio,
    lazy: img.loading
  })).filter((x) => x.noAlt || x.noSize);

  // 4. Tap targets under 44px (inputs inside a >=44px label are fine)
  const smallTargets = all('a,button,summary,[role=button],input[type=checkbox],input[type=radio]').map((el) => {
    const r = rect(el);
    const holder = el.closest('label');
    const h = holder ? Math.max(r.height, rect(holder).height) : r.height;
    return { label: txt(el) || el.id, w: Math.round(r.width), h: Math.round(h) };
  }).filter((x) => x.h > 0 && x.h < 44);

  // 5. Duplicate ids and duplicate visible CTA labels
  const ids = all('[id]').map((el) => el.id);
  const dupIds = Array.from(new Set(ids.filter((v, i) => ids.indexOf(v) !== i)));
  const ctaLabels = all('a.button,.button,button').map(txt).filter(Boolean);
  const dupCta = Array.from(new Set(ctaLabels.filter((v, i) => ctaLabels.indexOf(v) !== i)));

  return {
    title: document.title,
    overflowX: document.documentElement.scrollWidth - window.innerWidth,
    headings: all('h1,h2,h3,h4,h5,h6').map((h) => h.tagName + ': ' + txt(h)),
    headingSkips,
    unlabeledInputs: unlabeled,
    imageIssues: imgIssues,
    smallTargets,
    duplicateIds: dupIds,
    duplicateCtaLabels: dupCta,
    hasOgTitle: !!document.querySelector('meta[property="og:title"]'),
    hasFavicon: !!document.querySelector('link[rel~="icon"]')
  };
})()
