/* 给正文标题加一个可点的锚，正文图片点击放大。无第三方请求，失败时页面照常可读。 */
(function () {
  'use strict';

  var prose = document.querySelector('.prose');
  if (!prose) return;

  /* kramdown 已经生成了 id，这里只补一个可点的链接 */
  prose.querySelectorAll('h2[id], h3[id]').forEach(function (h) {
    var a = document.createElement('a');
    a.className = 'heading-anchor not-prose';
    a.href = '#' + h.id;
    a.setAttribute('aria-label', '指向本节的链接');
    a.textContent = '§';
    h.appendChild(a);
  });

  /* 正文图片点击放大。medium-zoom 随站点一起发布，没加载到就跳过；带链接的图片不放大 */
  if (window.mediumZoom) {
    var imgs = Array.prototype.filter.call(prose.querySelectorAll('img'), function (img) {
      return !img.closest('a');
    });
    window.mediumZoom(imgs, { margin: 24, background: 'var(--paper)' });
  }

  /* 交互时间线：<figure data-timeline> 里的 <ol> 每个 <li> 是一个节点。
     加上年份轴和前后按钮，一次只显示一个节点；脚本没跑时就是一列竖排的节点。 */
  prose.querySelectorAll('[data-timeline]').forEach(function (fig, n) {
    var list = fig.querySelector('.tl-list');
    if (!list) return;
    var items = Array.prototype.slice.call(list.children);
    if (!items.length) return;

    var track = document.createElement('div');
    track.className = 'tl-track not-prose';
    track.setAttribute('role', 'tablist');
    track.setAttribute('aria-label', '选择年份');

    var tabs = items.map(function (li, i) {
      var yearEl = li.querySelector('.tl-year');
      var id = 'tl' + n + '-' + i;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tl-tab';
      b.id = id + '-tab';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', id);
      if (li.dataset.kind) b.dataset.kind = li.dataset.kind;
      var dot = document.createElement('span');
      dot.className = 'tl-dot';
      dot.setAttribute('aria-hidden', 'true');
      var label = document.createElement('span');
      label.textContent = yearEl ? yearEl.textContent : String(i + 1);
      b.appendChild(dot);
      b.appendChild(label);
      b.addEventListener('click', function () { select(i); });
      track.appendChild(b);

      li.id = id;
      li.setAttribute('role', 'tabpanel');
      li.setAttribute('aria-labelledby', b.id);
      return b;
    });

    var step = document.createElement('div');
    step.className = 'tl-step not-prose';
    var prev = document.createElement('button');
    prev.type = 'button';
    prev.textContent = '← 更早一份';
    var next = document.createElement('button');
    next.type = 'button';
    next.textContent = '更晚一份 →';
    step.appendChild(prev);
    step.appendChild(next);

    var current = 0;
    function select(i, focus) {
      current = Math.max(0, Math.min(items.length - 1, i));
      tabs.forEach(function (b, j) {
        var on = j === current;
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
        items[j].hidden = !on;
      });
      prev.disabled = current === 0;
      next.disabled = current === items.length - 1;
      /* 窄屏轴线会横向滚动：把选中的年份滚到中间，只动轴线不动页面 */
      var b = tabs[current];
      track.scrollLeft = b.offsetLeft - (track.clientWidth - b.offsetWidth) / 2;
      if (focus) b.focus();
    }

    prev.addEventListener('click', function () { select(current - 1); });
    next.addEventListener('click', function () { select(current + 1); });
    track.addEventListener('keydown', function (e) {
      var to = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: items.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      select(to, true);
    });

    list.parentNode.insertBefore(track, list);
    list.parentNode.insertBefore(step, list.nextSibling);
    fig.classList.add('is-live');

    var start = items.findIndex(function (li) { return li.hasAttribute('data-default'); });
    select(start < 0 ? items.length - 1 : start);
  });
})();
