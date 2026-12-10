(() => {
  const app = document.getElementById('app');
  const template = document.getElementById('home-subtitle-template');
  if (!app || !template) return;

  const subtitle = template.content.firstElementChild.cloneNode(true);
  const output = document.createTextNode('');
  subtitle.querySelector('.home-subtitle__output').append(output);
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter() : null;
  const quotes = Array.from(subtitle.querySelectorAll('.home-subtitle__measure'), element => {
    const text = element.textContent;
    return segmenter ? Array.from(segmenter.segment(text), part => part.segment) : Array.from(text);
  });
  let home;
  let timer;
  let previous = -1;

  function startQuote() {
    let selected = Math.floor(Math.random() * (previous < 0 ? quotes.length : quotes.length - 1));
    if (previous >= 0 && selected >= previous) selected++;
    previous = selected;
    const characters = quotes[selected];
    let visible = 0;

    function typeCharacter() {
      output.data = characters.slice(0, ++visible).join('');
      timer = visible < characters.length
        ? window.setTimeout(typeCharacter, 75)
        : window.setTimeout(eraseCharacter, 4400);
    }

    function eraseCharacter() {
      output.data = characters.slice(0, --visible).join('');
      timer = visible > 0
        ? window.setTimeout(eraseCharacter, 35)
        : window.setTimeout(startQuote, 220);
    }

    typeCharacter();
  }

  function syncMotion() {
    window.clearTimeout(timer);
    const shouldType = Boolean(home) && quotes.length > 1 && !motion.matches;
    subtitle.classList.toggle('is-typing', shouldType);
    if (shouldType) startQuote();
  }

  function syncHome() {
    const nextHome = app.querySelector('#article-list')?.parentElement;
    if (nextHome === home && (!home || home.contains(subtitle))) return;
    home = nextHome;
    if (home) home.prepend(subtitle);
    else subtitle.remove();
    syncMotion();
  }

  // Aurora replaces the homepage content on route changes.
  new MutationObserver(syncHome).observe(app, { childList: true, subtree: true });
  motion.addEventListener('change', syncMotion);
  syncHome();
})();
