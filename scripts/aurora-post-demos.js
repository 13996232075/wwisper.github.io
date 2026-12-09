const { text } = require('node:stream/consumers');

function normalizeDemo(demo) {
  if (typeof demo?.path !== 'string' || !['string', 'number'].includes(typeof demo.title)) return null;
  const path = demo.path.trim().replace(/^\//, '');
  const title = String(demo.title).trim();
  if (!title || !/^demos\/(?:[^/\\?#%\u0000-\u001f]+\/)*[^/\\?#%\u0000-\u001f]+\.html$/i.test(path)) return null;
  if (path.split('/').some(part => part === '.' || part === '..')) return null;
  const label = typeof demo.label === 'string' ? demo.label.trim() : '';
  return { path, title, ...(label && { label }) };
}

hexo.extend.filter.register('after_generate', async function () {
  if (hexo.config.theme !== 'aurora') return;
  const routes = new Set(hexo.route.list());
  const posts = hexo.locals.get('posts').toArray();

  await Promise.all(posts.map(async post => {
    const configuredDemos = Array.isArray(post.post_demos) ? post.post_demos : [];
    const demos = configuredDemos.map(normalizeDemo).filter(Boolean);
    if (!demos.length && post.post_demo) {
      const demo = normalizeDemo(post.post_demo);
      if (demo) demos.push(demo);
    }
    if (!demos.length) return;

    const route = `api/articles/${post.slug}.json`;
    const stream = hexo.route.get(route);
    if (!stream) return;
    const article = JSON.parse(await text(stream));
    article.post_demos = demos.filter(demo => {
      if (routes.has(demo.path)) return true;
      hexo.log.warn(`${post.source}: animation file not found: ${demo.path}`);
      return false;
    });
    hexo.route.set(route, JSON.stringify(article));
  }));
});
