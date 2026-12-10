(() => {
  if (window.self !== window.top || document.getElementById('blog-cursor-effects')) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('div');
  layer.id = 'blog-cursor-effects';
  layer.setAttribute('aria-hidden', 'true');

  const dot = document.createElement('div');
  dot.id = 'cursor-dot';
  dot.hidden = true;
  layer.appendChild(dot);
  document.body.appendChild(layer);

  function positionAt(element, { clientX, clientY }) {
    element.style.left = `${clientX}px`;
    element.style.top = `${clientY}px`;
  }

  function addEffect(className, event, duration) {
    const effect = document.createElement('div');
    effect.className = className;
    positionAt(effect, event);
    layer.appendChild(effect);
    window.setTimeout(() => effect.remove(), duration);
    return effect;
  }

  function randomInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function addDischarge(event) {
    const arcCount = 12;
    const angleStep = 360 / arcCount;
    const rotation = randomInt(0, angleStep - 1);
    const direction = Math.random() < .5 ? -1 : 1;
    const maxDuration = 470;
    const waveGap = 36;
    const discharge = addEffect('cursor-discharge', event, maxDuration + 3 * waveGap + 30);
    discharge.style.setProperty('--arc-direction', direction);

    // 让每批电弧分布在不同方向，并沿同一方向旋入中心。
    for (let index = 0; index < arcCount; index += 1) {
      const angle = rotation + index * angleStep + randomInt(-9, 9);
      const delay = index % 3 * waveGap + randomInt(0, waveGap);
      const arc = document.createElement('span');
      arc.className = 'cursor-discharge-bolt';
      arc.style.setProperty('--arc-angle', `${angle}deg`);
      arc.style.setProperty('--arc-sweep', `${direction * randomInt(22, 58)}deg`);
      arc.style.setProperty('--arc-length', `${randomInt(12, 27)}px`);
      arc.style.setProperty('--arc-reach', `${randomInt(19, 42)}px`);
      arc.style.setProperty('--arc-duration', `${randomInt(300, maxDuration)}ms`);
      arc.style.setProperty('--arc-delay', `${delay}ms`);
      discharge.appendChild(arc);
    }
  }

  function hideDot() {
    dot.hidden = true;
  }

  let lastTrailAt = -Infinity;
  const pointerListener = { capture: true, passive: true };

  document.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
    if (event.target instanceof HTMLIFrameElement) {
      hideDot();
      return;
    }

    positionAt(dot, event);
    dot.hidden = false;

    const now = performance.now();
    if (now - lastTrailAt < 40) return;
    lastTrailAt = now;
    addEffect('cursor-trail', event, 600);
  }, pointerListener);

  document.addEventListener('pointerout', (event) => {
    if (event.pointerType === 'mouse' &&
        (!event.relatedTarget || event.relatedTarget instanceof HTMLIFrameElement)) {
      hideDot();
    }
  }, pointerListener);

  document.addEventListener('click', (event) => {
    // 触屏点击也显示特效，键盘触发的点击没有光标坐标。
    if (reducedMotion.matches || !event.detail || event.target instanceof HTMLIFrameElement) return;
    addEffect('click-ripple', event, 700);
    addDischarge(event);
  }, pointerListener);

  window.addEventListener('blur', hideDot);
  reducedMotion.addEventListener('change', hideDot);
})();
