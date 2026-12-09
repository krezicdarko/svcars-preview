var TARGET = 'https://maintain-turner-jean-fiscal.trycloudflare.com', BASE = '/svcars-preview';
/* Preusmjeravanje s GitHub Pages adrese na demo sa serverom. TARGET i BASE upisuje scripts/deploy-preview.sh.
 * Prije odlaska se provjeri da se server javlja (slika s njega), da posjetilac ne završi na stranici s greškom. */
(function () {
  var rel = location.pathname.indexOf(BASE) === 0 ? location.pathname.slice(BASE.length) : '/';
  rel = /^\/admin(\/|$)/.test(rel) ? '/admin/' : '/';
  var dest = TARGET + rel + location.hash;
  var msg = document.getElementById('msg'), box = document.getElementById('fail');
  var waits = [6000, 10000, 15000];
  document.getElementById('go').href = dest;

  function probe(n) {
    var img = new Image(), done = false;
    var timer = setTimeout(function () { end(false); }, waits[n]);
    function end(ok) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (ok) { location.replace(dest); return; }
      if (n + 1 < waits.length) { setTimeout(function () { probe(n + 1); }, 700); return; }
      msg.hidden = true;
      box.hidden = false;
    }
    img.onload = function () { end(true); };
    img.onerror = function () { end(false); };
    img.src = TARGET + '/assets/img/favicon.png?p=' + Date.now();
  }

  document.getElementById('retry').addEventListener('click', function () { box.hidden = true; msg.hidden = false; probe(0); });
  probe(0);
})();
