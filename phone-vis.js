/* Nova Phone · dessin réaliste des iPhone (dos), partagé par l'accueil et la page Reconditionnés */
(function () {
  var MODELES = window.NOVA_MODELES || [];
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  /* ---------- Rendu réaliste de l'iPhone (dos), dans la couleur choisie ---------- */
  function shade(hex, k) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function f(c) { return Math.max(0, Math.min(255, Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k))); }
    return "#" + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  }
  var LID = "";
  function lens(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 0.9) + '" fill="url(#' + LID + 'ring)"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#0b0c10"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (r * .62) + '" fill="url(#' + LID + 'coat)"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (r * .28) + '" fill="#05060a"/>' +
      '<ellipse cx="' + (x - r * .35) + '" cy="' + (y - r * .38) + '" rx="' + (r * .22) + '" ry="' + (r * .14) + '" fill="#fff" opacity=".75" transform="rotate(-35 ' + (x - r * .35) + " " + (y - r * .38) + ')"/>';
  }
  function flash(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="1.7" fill="url(#' + LID + 'fl)" stroke="rgba(0,0,0,.25)" stroke-width=".3"/>'; }
  function bump(x, y, w, h, r) { return '<rect x="' + (x + .6) + '" y="' + (y + 1.2) + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="rgba(0,0,0,.22)" filter="url(#' + LID + 'bl)"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="url(#' + LID + 'bump)" stroke="rgba(255,255,255,.35)" stroke-width=".4"/>'; }
  function camFor(m) {
    var pro = /Pro/.test(m), n = m.replace("iPhone ", "");
    if (/SE/.test(m)) return lens(14, 13, 3.6) + flash(14, 21);
    if (/17 Pro/.test(m)) return bump(4.5, 5.5, 51, 23, 6) + lens(12.5, 12.5, 3.9) + lens(12.5, 22, 3.9) + lens(21.5, 17.2, 3.9) + flash(47, 12) + '<circle cx="47" cy="22" r="1.1" fill="#0b0c10"/>';
    if (/Air/.test(m)) return bump(4.5, 6, 51, 16, 8) + lens(13.5, 14, 4.2) + flash(24, 14);
    if (/^17$/.test(n) || /^16( Plus)?$/.test(n)) return bump(7, 6, 15, 28, 7.5) + lens(14.5, 13.5, 4.1) + lens(14.5, 26.5, 4.1) + (/^16/.test(n) ? flash(26, 20) : flash(26, 12));
    if (/16e/.test(m)) return lens(14, 14, 4.3) + flash(14, 24);
    if (pro) return bump(5.5, 5.5, 26, 26, 7) + lens(12.6, 12.4, 4.3) + lens(12.6, 24.6, 4.3) + lens(24, 18.5, 4.3) + flash(25, 9.8) + '<circle cx="25" cy="27" r="1.4" fill="#16171c"/>';
    if (/^1[345]( mini| Plus)?$/.test(n)) return bump(5.5, 5.5, 25, 25, 7) + lens(12.6, 12.6, 4.3) + lens(23.4, 23.4, 4.3) + flash(24, 11);
    return bump(5.5, 5.5, 23, 26, 7) + lens(12.4, 12.6, 4.1) + lens(12.4, 24.2, 4.1) + flash(22.5, 12);
  }
  function phoneVis(m, col) {
    LID = "v" + Math.random().toString(36).slice(2, 7);
    var r = /SE/.test(m) ? 8 : 11.5, pro = /Pro/.test(m), frame = pro ? shade(col, -.12) : shade(col, -.05);
    var d = LID;
    return '<svg viewBox="0 0 60 112" role="img" aria-label="' + esc(m) + '"><defs>' +
      '<linearGradient id="' + d + 'fr" x1="0" x2="1"><stop offset="0" stop-color="' + shade(frame, -.35) + '"/><stop offset=".08" stop-color="' + shade(frame, .45) + '"/><stop offset=".5" stop-color="' + frame + '"/><stop offset=".92" stop-color="' + shade(frame, .35) + '"/><stop offset="1" stop-color="' + shade(frame, -.4) + '"/></linearGradient>' +
      '<linearGradient id="' + d + 'bk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + shade(col, .22) + '"/><stop offset=".55" stop-color="' + col + '"/><stop offset="1" stop-color="' + shade(col, -.18) + '"/></linearGradient>' +
      '<linearGradient id="' + d + 'sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="' + (pro ? .1 : .22) + '"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="' + d + 'bump" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + shade(col, .3) + '"/><stop offset="1" stop-color="' + shade(col, -.12) + '"/></linearGradient>' +
      '<linearGradient id="' + d + 'ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + shade(frame, .6) + '"/><stop offset=".5" stop-color="' + shade(frame, -.25) + '"/><stop offset="1" stop-color="' + shade(frame, .4) + '"/></linearGradient>' +
      '<radialGradient id="' + d + 'coat" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#4b5d8a"/><stop offset=".5" stop-color="#1c2340"/><stop offset="1" stop-color="#090a12"/></radialGradient>' +
      '<radialGradient id="' + d + 'fl"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#d8c58f"/></radialGradient>' +
      '<filter id="' + d + 'bl"><feGaussianBlur stdDeviation=".7"/></filter>' +
      '</defs>' +
      '<rect x="0" y="22" width="1.6" height="7" rx=".7" fill="' + shade(frame, -.2) + '"/><rect x="0" y="33" width="1.6" height="11" rx=".7" fill="' + shade(frame, -.2) + '"/><rect x="58.4" y="30" width="1.6" height="15" rx=".7" fill="' + shade(frame, -.2) + '"/>' +
      '<rect x="1.2" y="1" width="57.6" height="110" rx="' + (r + 1.2) + '" fill="url(#' + d + 'fr)"/>' +
      '<rect x="2.8" y="2.6" width="54.4" height="106.8" rx="' + r + '" fill="url(#' + d + 'bk)"/>' +
      '<path d="M2.8 40 L57.2 8 V30 L2.8 62Z" fill="url(#' + d + 'sh)" opacity=".7"/>' +
      camFor(m) + '</svg>';
  }
  /* Couleur affichée sur la carte : une couleur différente pour chaque modèle d'une même gamme */
  function genOf(m) { return m.replace(/ (Pro Max|Pro|Plus|mini|e)$/, "").replace(/ Pro Max$| Pro$/, ""); }
  function couleurCarte(x) {
    var g = genOf(x.m), i = MODELES.filter(function (y) { return genOf(y.m) === g; }).map(function (y) { return y.m; }).indexOf(x.m);
    return x.couleurs[Math.max(0, i) % x.couleurs.length][1];
  }

  window.NovaVis = { phoneVis: phoneVis, couleurCarte: couleurCarte };
})();
