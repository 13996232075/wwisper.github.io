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
  const token = hexo.config.analytics?.cloudflare?.token;
  const beacon = typeof token === 'string' && /^[\da-f]{32}$/i.test(token)
    ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token })}'></script>`
    : '';
  return localHtml.replace('</head>', `${cursorAssets}\n${homeBanner}${beacon}</head>`);
});
