(function () {
  'use strict';
  var grid = document.getElementById('game-grid');
  var games = Array.isArray(window.ARCADE_GAMES) ? window.ARCADE_GAMES : [];
  if (!grid) return;
  var count = document.getElementById('count');
  if (count) count.textContent = games.length + ' GAME';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  games.forEach(function (g) {
    var card = el('a', 'card');
    card.href = g.path;
    if (g.accent) card.style.setProperty('--acc', g.accent);
    var th = el('div', 'thumb');
    var img = el('img'); img.src = g.thumb; img.alt = g.title; img.loading = 'lazy'; img.decoding = 'async';
    th.appendChild(img);
    if (g.isNew) th.appendChild(el('span', 'new', 'MỚI'));
    var body = el('div', 'body');
    var title = el('h3', 'title d3', g.title);
    if (g.accent) { title.style.setProperty('--c', g.accent); }
    body.appendChild(title);
    body.appendChild(el('p', 'desc', g.tagline));
    var foot = el('div', 'foot'), tags = el('div', 'tags');
    (g.tags || []).forEach(function (t) { tags.appendChild(el('span', null, t)); });
    foot.appendChild(tags); foot.appendChild(el('span', 'play', 'CHƠI ▶'));
    body.appendChild(foot);
    card.appendChild(th); card.appendChild(body);
    grid.appendChild(card);
  });
})();
