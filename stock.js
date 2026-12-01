/* Nova Phone : catalogue des iPhone reconditionnés (modèles, états, stockage, couleurs, disponibilité) */
(function () {
  var grid = document.getElementById("cat");
  if (!grid || !window.NOVA_MODELES) return;
  var WA = "33752920227";
  var ETATS = window.NOVA_ETATS, MODELES = window.NOVA_MODELES, STOCK = (window.NOVA_STOCK || []).slice();
  var filtre = "tous", recherche = "";

  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function dispo(m) { return STOCK.filter(function (s) { return s.m === m && !s.vendu; }); }
  function prixMin(list) { return list.length ? Math.min.apply(null, list.map(function (s) { return s.prix; })) : null; }
  function etatNom(id) { for (var i = 0; i < ETATS.length; i++) if (ETATS[i].id === id) return ETATS[i].nom; return id; }

  /* Vraies photos quand on les a, sinon dessin du dos fidèle au modèle (bloc photo, couleur) */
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

  /* ---------- Grille des modèles ---------- */
  function render() {
    var q = recherche.toLowerCase().replace(/iphone/g, "").trim();
    var list = MODELES.filter(function (x) {
      var n = dispo(x.m).length;
      if (filtre === "stock" && !n) return false;
      if (filtre === "epuise" && n) return false;
      return !q || x.m.toLowerCase().indexOf(q) >= 0;
    });
    var nb = MODELES.filter(function (x) { return dispo(x.m).length; }).length;
    document.getElementById("catCount").textContent = nb ? nb + " modèle" + (nb > 1 ? "s" : "") + " en stock" : "Aucun modèle en stock pour le moment";
    grid.innerHTML = list.length ? list.map(function (x) {
      var d = dispo(x.m), p = prixMin(d);
      return '<button type="button" class="mcard" data-m="' + esc(x.m) + '">' +
        '<span class="st ' + (d.length ? "ok" : "out") + '">' + (d.length ? "En stock" : "Épuisé") + "</span>" +
        '<span class="mvis">' + phoneVis(x.m, couleurCarte(x)) + "</span>" +
        "<b>" + esc(x.m) + "</b>" +
        '<span class="dots">' + x.couleurs.map(function (c) { return '<i style="background:' + c[1] + '" title="' + esc(c[0]) + '"></i>'; }).join("") + "</span>" +
        '<span class="mgo">' + esc(x.go.join(" · ")) + "</span>" +
        '<span class="mprix">' + (p != null ? "dès <b>" + p + " €</b>" : "Me prévenir quand dispo") + "</span></button>";
    }).join("") : '<p class="stock-empty">Aucun modèle ne correspond.</p>';
  }

  document.getElementById("catF").addEventListener("click", function (e) {
    var b = e.target.closest("[data-f]"); if (!b) return;
    filtre = b.dataset.f;
    this.querySelectorAll("[data-f]").forEach(function (x) { x.classList.toggle("on", x === b); });
    render();
  });
  document.getElementById("catQ").addEventListener("input", function (e) { recherche = e.target.value; render(); });

  /* ---------- Fiche d'un modèle : état → stockage → couleur ---------- */
  var sh = document.getElementById("sheet"), sb = document.getElementById("sheetB");
  var cur = null, selE = null, selG = null, selC = null;
  function match(e, g, c) {
    return STOCK.filter(function (s) { return s.m === cur.m && !s.vendu && (!e || s.etat === e) && (!g || s.go === g) && (!c || s.couleur === c); });
  }
  function open(m) {
    cur = MODELES.filter(function (x) { return x.m === m; })[0];
    var d = dispo(m);
    selE = d.length ? d[0].etat : "tres-bon"; selG = d.length ? d[0].go : cur.go[0]; selC = d.length ? d[0].couleur : cur.couleurs[0][0];
    draw(); sh.hidden = false; void sh.offsetWidth; sh.classList.add("open"); document.documentElement.style.overflow = "hidden";
  }
  function close() { sh.classList.remove("open"); setTimeout(function () { sh.hidden = true; }, 250); document.documentElement.style.overflow = ""; }
  function draw() {
    var etats = ETATS.map(function (e) {
      var l = match(e.id), p = prixMin(l);
      return '<button type="button" class="etat' + (e.id === selE ? " on" : "") + '" data-e="' + e.id + '"><img src="' + e.img + '" alt="' + esc(e.nom) + '" loading="lazy">' +
        "<b>" + e.nom + '</b><span class="' + (l.length ? "ok" : "out") + '">' + (l.length ? "dès " + p + " €" : "Épuisé") + "</span></button>";
    }).join("");
    var eSel = ETATS.filter(function (e) { return e.id === selE; })[0];
    var gos = cur.go.map(function (g) { var n = match(selE, g).length; return '<button type="button" class="opt' + (g === selG ? " on" : "") + (n ? "" : " out") + '" data-g="' + esc(g) + '">' + esc(g) + "</button>"; }).join("");
    var cols = cur.couleurs.map(function (c) { var n = match(selE, selG, c[0]).length; return '<button type="button" class="sw' + (c[0] === selC ? " on" : "") + (n ? "" : " out") + '" data-c="' + esc(c[0]) + '" title="' + esc(c[0]) + '"><i style="background:' + c[1] + '"></i><span>' + esc(c[0]) + "</span></button>"; }).join("");
    var hit = match(selE, selG, selC), p = prixMin(hit);
    var label = cur.m + " · " + selG + " · " + selC + " · " + eSel.nom;
    var res = hit.length
      ? '<div class="res ok"><div><span class="st ok">En stock</span><b>' + p + ' €</b><small>' + esc(label) + "</small></div>" +
        '<a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/' + WA + "?text=" + encodeURIComponent("Bonjour, je voudrais l'" + label + " à " + p + " €. Est-il toujours disponible ?") + '">Je le veux</a></div>'
      : '<div class="res out"><div><span class="st out">Épuisé</span><small>' + esc(label) + "</small><small>Cette version n'est pas disponible pour le moment. On peut vous prévenir dès qu'elle arrive.</small></div>" +
        '<a class="btn btn-dark" target="_blank" rel="noopener" href="https://wa.me/' + WA + "?text=" + encodeURIComponent("Bonjour, prévenez-moi quand vous avez l'" + label + ".") + '">Me prévenir</a></div>';
    sb.innerHTML = '<div class="sh-h"><h3>' + esc(cur.m) + '</h3><button type="button" class="flow-x" data-close aria-label="Fermer">×</button></div>' +
      '<div class="sh-vis">' + phoneVis(cur.m, (cur.couleurs.filter(function (c) { return c[0] === selC; })[0] || cur.couleurs[0])[1]) + "</div>" +
      '<p class="sh-l">1. État</p><div class="etats">' + etats + '</div><p class="sh-d">' + esc(eSel.txt) + "</p>" +
      '<p class="sh-l">2. Stockage</p><div class="opts">' + gos + "</div>" +
      '<p class="sh-l">3. Couleur <span>' + esc(selC) + '</span></p><div class="sws">' + cols + "</div>" + res +
      '<p class="fine">Batterie testée · Câble de charge offert · Remise en main propre à Lyon · Paiement espèces ou virement instantané.</p>';
  }
  grid.addEventListener("click", function (e) { var b = e.target.closest(".mcard"); if (b) open(b.dataset.m); });
  sh.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) { close(); return; }
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.e) selE = b.dataset.e; else if (b.dataset.g) selG = b.dataset.g; else if (b.dataset.c) selC = b.dataset.c; else return;
    var y = sb.scrollTop; draw(); sb.scrollTop = y;
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sh.hidden) close(); });

  /* ---------- Les 4 états expliqués ---------- */
  var ex = document.getElementById("etatsEx");
  if (ex) ex.innerHTML = ETATS.map(function (e) { return '<figure class="ex rv"><img src="' + e.img + '" alt="iPhone en ' + esc(e.nom.toLowerCase()) + '" loading="lazy"><figcaption><b>' + e.nom + "</b>" + esc(e.txt) + "</figcaption></figure>"; }).join("");

  render();

  /* Stock en direct depuis la base (quand elle sera branchée) */
  if (window.supabase && window.NOVA_DB && NOVA_DB.url) {
    var db = supabase.createClient(NOVA_DB.url, NOVA_DB.key);
    db.from("stock").select("*").eq("vendu", false).then(function (r) {
      if (r.error || !r.data) return;
      STOCK = r.data.map(function (x) { return { m: x.modele, go: x.capacite, couleur: x.couleur, etat: x.etat, prix: x.prix }; });
      render();
    });
  }
})();
