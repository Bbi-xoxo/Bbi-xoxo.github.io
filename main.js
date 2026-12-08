(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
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
  document.querySelectorAll('.work').forEach(function (item) {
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
