function renderHomeSubtitle(config) {
  const configured = Array.isArray(config.subtitle_quotes) ? config.subtitle_quotes : [];
  const quotes = [...new Set(configured.filter(quote => typeof quote === 'string')
    .map(quote => quote.trim()).filter(Boolean))];
  if (!quotes.length && typeof config.subtitle === 'string' && config.subtitle.trim()) {
    quotes.push(config.subtitle.trim());
  }
  if (!quotes.length) return '';

  const escapeText = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const measurements = quotes.map(quote =>
    `<span class="home-subtitle__measure" aria-hidden="true">${escapeText(quote)}</span>`
  ).join('');
  return `<template id="home-subtitle-template"><p class="home-subtitle"><span class="home-subtitle__fallback">${escapeText(quotes[0])}</span><span class="home-subtitle__output" aria-hidden="true"></span>${measurements}</p></template>`;
}

hexo.extend.filter.register('_after_html_render', function (html) {
  if (hexo.config.theme !== 'aurora') return html;

  // The Aurora plugin injects its CDN tags after rendering the theme layout.
  const root = hexo.config.root;
  const localHtml = html
    .replace('https://unpkg.com/blueimp-md5@^2.19.0/js/md5.min.js', `${root}aurora-vendor/md5.min.js`)
    .replace('https://unpkg.com/lodash@^4.17.21/lodash.min.js', `${root}aurora-vendor/lodash.min.js`)
    .replace('<link rel="stylesheet" href="https://fonts.loli.net/css?family=Rubik" />', '')
    .replace(`<link rel="icon" href="${root}favicon.ico">`, `<link rel="icon" type="image/png" href="${root}img/avatar.png">`);

  const cursorAssets = `<link rel="stylesheet" href="${root}css/cursor-style.css">\n<script defer src="${root}js/cursor-effect.js"></script>`;
  const homeBanner = `<link rel="stylesheet" href="${root}css/home-banner.css">`;
  const homeSubtitle = renderHomeSubtitle(hexo.config);
  const subtitleAssets = homeSubtitle
    ? `<link rel="stylesheet" href="${root}css/home-subtitle.css">\n<script defer src="${root}js/home-subtitle.js"></script>`
    : '';
  const token = hexo.config.analytics?.cloudflare?.token;
  const beacon = typeof token === 'string' && /^[\da-f]{32}$/i.test(token)
    ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token })}'></script>`
    : '';
  const withAssets = localHtml.replace('</head>', `${cursorAssets}\n${homeBanner}${subtitleAssets}${beacon}</head>`);
  return homeSubtitle ? withAssets.replace('</body>', () => `${homeSubtitle}</body>`) : withAssets;
});
