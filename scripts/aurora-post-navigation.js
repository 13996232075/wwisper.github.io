const { text } = require('node:stream/consumers');

hexo.extend.filter.register('after_generate', async function () {
  if (hexo.config.theme !== 'aurora') return;

  // Archive pages contain public article cards without featured-post ordering.
  const archiveRoutes = hexo.route.list().filter(route => /^api\/archives\/\d+\.json$/.test(route));
  const pages = await Promise.all(archiveRoutes.map(async route =>
    JSON.parse(await text(hexo.route.get(route)))
  ));
  const posts = pages.flatMap(page => page.data)
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date));

  await Promise.all(posts.map(async (post, index) => {
    const stream = hexo.route.get(post.path);
    if (!stream) return;

    const article = JSON.parse(await text(stream));
    article.prev_post = posts[index - 1] ?? {};
    article.next_post = posts[index + 1] ?? {};
    hexo.route.set(post.path, JSON.stringify(article));
  }));
}, 20); // Run after the animation metadata is attached to article JSON.
