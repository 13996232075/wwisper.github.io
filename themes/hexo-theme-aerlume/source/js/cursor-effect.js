/**
 * 鼠标光点 + 点击涟漪特效
 * 跟随鼠标的光点、移动拖尾、点击处扩散涟漪
 */
(function () {
  // 仅在支持鼠标的设备上启用（手机/触屏不显示光点与拖尾，但涟漪仍可用）
  var style = document.createElement('style');
  style.textContent =
    '#cursor-dot{position:fixed;top:0;left:0;width:12px;height:12px;background:rgba(255,120,200,.9);border-radius:50%;pointer-events:none;z-index:99999;transform:translate(-50%,-50%);mix-blend-mode:screen;transition:width .15s,height .15s;box-shadow:0 0 8px rgba(255,120,200,.8)}' +
    '.cursor-trail{position:fixed;width:8px;height:8px;background:rgba(120,180,255,.8);border-radius:50%;pointer-events:none;z-index:99998;transform:translate(-50%,-50%);animation:trailFade .6s ease-out forwards}' +
    '@keyframes trailFade{to{opacity:0;transform:translate(-50%,-50%) scale(0)}}' +
    '.click-ripple{position:fixed;width:20px;height:20px;border:3px solid rgba(80,160,255,.7);border-radius:50%;pointer-events:none;z-index:99997;transform:translate(-50%,-50%);animation:ripple .7s ease-out forwards}' +
    '@keyframes ripple{to{width:120px;height:120px;opacity:0}}' +
    '@media (hover:none),(pointer:coarse){#cursor-dot,.cursor-trail{display:none}}';
  document.head.appendChild(style);

  var dot = document.createElement('div');
  dot.id = 'cursor-dot';
  document.body.appendChild(dot);

  var mx = window.innerWidth / 2;
  var my = window.innerHeight / 2;
  var lastT = 0;

  document.addEventListener('mousemove', function (e) {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';

    var now = performance.now();
    if (now - lastT < 40) return; // 节流，控制拖尾密度
    lastT = now;

    var t = document.createElement('div');
    t.className = 'cursor-trail';
    t.style.left = mx + 'px';
    t.style.top = my + 'px';
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 600);
  });

  document.addEventListener('click', function (e) {
    var r = document.createElement('div');
    r.className = 'click-ripple';
    r.style.left = e.clientX + 'px';
    r.style.top = e.clientY + 'px';
    document.body.appendChild(r);
    setTimeout(function () { r.remove(); }, 700);
  });
})();
