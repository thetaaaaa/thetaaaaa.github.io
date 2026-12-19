/* 给正文标题加一个可点的锚，正文图片点击放大，以及时间线和地图的交互。除地图底图外无第三方请求，失败时页面照常可读。 */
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

  /* 文章目录：二级标题（含其下的三级标题）不少于 3 个时生成。
     宽屏固定在正文右侧并高亮当前小节；窄屏放在正文开头，可折叠。
     front matter 写 toc: false 可关闭（post.html 会给 .prose 加 data-toc="off"）。 */
  var heads = Array.prototype.slice.call(prose.querySelectorAll('h2[id], h3[id]'));
  if (prose.dataset.toc !== 'off' && prose.querySelectorAll('h2[id]').length >= 3) {
    var nav = document.createElement('nav');
    nav.className = 'toc not-prose';
    nav.setAttribute('aria-label', '目录');
    var box = document.createElement('details');
    var summary = document.createElement('summary');
    summary.textContent = '目录';
    var list = document.createElement('ol');
    var links = heads.map(function (h) {
      var copy = h.cloneNode(true);
      var anchor = copy.querySelector('.heading-anchor');
      if (anchor) anchor.remove();
      var li = document.createElement('li');
      li.className = 'toc-' + h.tagName.toLowerCase();
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = copy.textContent.trim();
      li.appendChild(a);
      list.appendChild(li);
      return a;
    });
    box.appendChild(summary);
    box.appendChild(list);
    nav.appendChild(box);
    prose.parentNode.insertBefore(nav, prose);

    /* 宽屏常开，窄屏默认收起 */
    var wide = window.matchMedia('(min-width: 72rem)');
    var syncOpen = function () { box.open = wide.matches; };
    syncOpen();
    if (wide.addEventListener) wide.addEventListener('change', syncOpen);

    /* 高亮当前小节：最后一个越过视口上方三分之一的标题 */
    var current = -1;
    var ticking = false;
    var spy = function () {
      ticking = false;
      var line = window.innerHeight / 3;
      var idx = -1;
      for (var i = 0; i < heads.length; i++) {
        if (heads[i].getBoundingClientRect().top <= line) idx = i; else break;
      }
      if (idx === current) return;
      if (current >= 0) links[current].removeAttribute('aria-current');
      if (idx >= 0) links[idx].setAttribute('aria-current', 'location');
      current = idx;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(spy); }
    }, { passive: true });
    spy();
  }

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

  /* 交互地图：<figure class="map" data-map="xxx.geojson"> 里放一张静态图作退路。
     只在有地图的页面按需加载 Leaflet；数据或底图加载失败就保留静态图。 */
  var maps = prose.querySelectorAll('figure[data-map]');
  if (maps.length) {
    /* Leaflet 和本文件同在 assets/ 下：按本文件的地址找，baseurl 变了也不受影响 */
    var self = document.currentScript && document.currentScript.src;
    var vendor = self ? new URL('../vendor/leaflet/', self).href : '/assets/vendor/leaflet/';
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = vendor + 'leaflet.css';
    document.head.appendChild(css);
    var js = document.createElement('script');
    js.src = vendor + 'leaflet.js';
    js.onload = function () { maps.forEach(initMap); };
    document.head.appendChild(js);
  }

  function initMap(fig) {
    var L = window.L;
    var fallback = fig.querySelector('img');
    fetch(fig.dataset.map).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (data) {
      var box = document.createElement('div');
      box.className = 'map-canvas not-prose';
      box.setAttribute('role', 'region');
      box.setAttribute('aria-label', fallback ? fallback.alt : '交互地图');
      fig.insertBefore(box, fig.firstChild);
      if (fallback) fallback.hidden = true;

      var map = L.map(box, {
        scrollWheelZoom: false,          /* 不抢页面滚动：点一下地图后才用滚轮缩放 */
        dragging: !L.Browser.mobile      /* 手机上单指照常滚动页面，双指缩放和平移地图 */
      });
      map.once('focus click', function () { map.scrollWheelZoom.enable(); });

      /* 街道图用 OpenStreetMap 官方瓦片（按其使用政策署名）；深色模式由 CSS 滤镜调暗 */
      var streets = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        className: 'map-streets',
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> 贡献者'
      });
      var satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19,
        attribution: 'Imagery &copy; Esri, Maxar, Earthstar Geographics'
      });
      streets.addTo(map);
      L.control.layers({ '街道': streets, '卫星': satellite }, null, { position: 'topright' }).addTo(map);

      /* 街道图上用站点的朱红和灰；卫星图偏暗，换成黄和白才看得清 */
      var style = getComputedStyle(document.documentElement);
      var css = function (name, fallback) { return style.getPropertyValue(name).trim() || fallback; };
      var palettes = {
        streets: { walk: css('--seal', '#8e2c3b'), transit: css('--ink-soft', '#5a5f66'), place: css('--ink', '#1c1e22'), ring: css('--paper', '#ffffff') },
        satellite: { walk: '#ffd166', transit: '#ffffff', place: '#ffffff', ring: '#1c1e22' }
      };
      function styleFor(f, base) {
        var c = palettes[base];
        var id = f.properties.id;
        if (id === 'place') return { radius: 6, color: c.ring, weight: 2, fillColor: c.place, fillOpacity: 1 };
        return id === 'walk'
          ? { color: c.walk, weight: 2.5, fillColor: c.walk, fillOpacity: .15 }
          : { color: c.transit, weight: 2, dashArray: '6 6', fillColor: c.transit, fillOpacity: .05 };
      }
      /* 地标画成小圆点（不用图片图标），名称常显在旁边，点击看地址 */
      var layer = L.geoJSON(data, {
        style: function (f) { return styleFor(f, 'streets'); },
        pointToLayer: function (f, latlng) { return L.circleMarker(latlng, styleFor(f, 'streets')); },
        onEachFeature: function (f, l) {
          if (f.geometry.type === 'Point') {
            l.bindTooltip(f.properties.name, { permanent: true, direction: 'right', offset: [8, 0], className: 'map-label' });
            if (f.properties.description) l.bindPopup(f.properties.description);
          } else {
            l.bindTooltip(f.properties.name, { sticky: true });
          }
        }
      }).addTo(map);
      map.on('baselayerchange', function (e) {
        var base = e.layer === satellite ? 'satellite' : 'streets';
        layer.eachLayer(function (l) { l.setStyle(styleFor(l.feature, base)); });
        box.classList.toggle('is-satellite', base === 'satellite');
      });
      /* 初始视野下两个地标只隔几个像素，名称会叠在一起：放大到 13 级再显示 */
      function toggleLabels() { box.classList.toggle('hide-labels', map.getZoom() < 13); }
      map.on('zoomend', toggleLabels);
      var home = layer.getBounds();
      map.fitBounds(home, { padding: [12, 12] });
      toggleLabels();

      /* 复位按钮：放在缩放按钮下面，点一下回到最初的视野 */
      var Reset = L.Control.extend({
        options: { position: 'topleft' },
        onAdd: function () {
          var bar = L.DomUtil.create('div', 'leaflet-bar');
          var a = L.DomUtil.create('a', 'map-reset', bar);
          a.href = '#';
          a.setAttribute('role', 'button');
          a.title = '回到初始位置';
          a.setAttribute('aria-label', '回到初始位置');
          a.textContent = '⟲';
          L.DomEvent.disableClickPropagation(bar);
          L.DomEvent.on(a, 'click', function (e) {
            L.DomEvent.preventDefault(e);
            map.flyToBounds(home, { padding: [12, 12], duration: .6 });
          });
          return bar;
        }
      });
      new Reset().addTo(map);

      /* 底图 8 秒内一张都没加载出来（比如网络屏蔽），换回静态图。
         tileload 是图层的事件，地图对象收不到，所以挂在图层上 */
      var loaded = false;
      function onFirstTile() {
        if (loaded) return;
        loaded = true;
        /* 地图真正出来了才告诉读者怎么操作 */
        var cap = fig.querySelector('figcaption');
        if (!cap) return;
        var hint = document.createElement('span');
        var hasPlaces = data.features.some(function (f) { return f.geometry.type === 'Point'; });
        hint.textContent = (hasPlaces ? '圆点是地标，放大后显示名称，点击可看地址。' : '') +
          (L.Browser.mobile ? '双指拖动和缩放地图' : '地图可以拖动，点击后可用滚轮缩放') + '，右上角可切换卫星图。';
        cap.insertBefore(hint, cap.querySelector('a'));
      }
      streets.once('tileload', onFirstTile);
      satellite.once('tileload', onFirstTile);
      setTimeout(function () {
        if (loaded || !fallback) return;
        map.remove();
        box.remove();
        fallback.hidden = false;
      }, 8000);
    }).catch(function () { /* 保留静态图 */ });
  }
})();
