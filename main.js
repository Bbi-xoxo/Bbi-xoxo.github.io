(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* Tổng hợp số liệu từ các thẻ video */
  function parseNum(t) {
    var m = t.match(/(\d[\d.,]*)([kKmM])?(?![A-Za-z\u00C0-\u1EF9])/);
    if (!m) return 0;
    var s = m[1], u = (m[2] || '').toLowerCase();
    if (u) return parseFloat(s.replace(/\./g, '').replace(',', '.')) * (u === 'k' ? 1e3 : 1e6);
    return parseInt(s.replace(/[.,]/g, ''), 10) || 0;
  }
  function full(n) { return Math.round(n).toLocaleString('vi-VN'); }
  function fmt(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace('.', ',') + 'M';
    if (n >= 1e4) return (n / 1e3).toFixed(1).replace('.', ',').replace(/,0$/, '') + 'k';
    return full(n);
  }
  var works = document.querySelectorAll('.work');
  var tot = { views: 0, likes: 0, comments: 0, saves: 0, shares: 0 }, best = { v: 0, t: '' };
  works.forEach(function (w) {
    w.querySelectorAll('.work__stats li').forEach(function (li) {
      var t = li.textContent.toLowerCase(), v = parseNum(t), k = null;
      if (t.indexOf('xem') > -1) k = 'views';
      else if (t.indexOf('thích') > -1 || t.indexOf('tim') > -1) k = 'likes';
      else if (t.indexOf('bình luận') > -1) k = 'comments';
      else if (t.indexOf('lưu') > -1) k = 'saves';
      else if (t.indexOf('chia sẻ') > -1) k = 'shares';
      if (!k) return;
      tot[k] += v;
      if (k === 'views' && v > best.v) { best.v = v; best.t = w.getAttribute('data-title') || ''; }
    });
  });
  tot.videos = works.length;
  document.querySelectorAll('[data-sum]').forEach(function (el) {
    var k = el.getAttribute('data-sum');
    el.textContent = k === 'videos' ? tot.videos : fmt(tot[k]);
    var card = el.closest('.stat');
    if (card) card.hidden = !tot[k];
  });
  var fv = document.querySelector('[data-full="views"]');
  if (fv) fv.textContent = full(tot.views) + ' lượt xem · ' + tot.videos + ' video';
  var tt = document.querySelector('[data-top="title"]'), tv = document.querySelector('[data-top="views"]');
  if (tt && best.t) { tt.textContent = best.t; tv.textContent = fmt(best.v); }

  /* Trình phát video */
  var dlg = document.getElementById('player');
  var vid = document.getElementById('playerVideo');
  var ttl = document.getElementById('playerTitle');
  if (!dlg || !vid) return;
  function openPlayer(item) {
    vid.src = item.getAttribute('data-video');
    ttl.textContent = item.getAttribute('data-title') || '';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    var p = vid.play(); if (p && p.catch) p.catch(function () {});
  }
  function closePlayer() {
    vid.pause(); vid.removeAttribute('src'); vid.load();
    if (dlg.open && dlg.close) dlg.close(); else dlg.removeAttribute('open');
  }
  works.forEach(function (item) {
    var btn = item.querySelector('.work__thumb');
    if (btn) btn.addEventListener('click', function () { openPlayer(item); });
  });
  var x = dlg.querySelector('.player__close');
  if (x) x.addEventListener('click', closePlayer);
  dlg.addEventListener('click', function (e) {
    var r = dlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closePlayer();
  });
  dlg.addEventListener('close', function () { vid.pause(); });
})();
