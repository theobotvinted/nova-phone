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
  var PHOTOS = { "iPhone 15 Pro": "media/iph15pro-clean.png", "iPhone 15 Pro Max": "media/iph15pro-clean.png",
                 "iPhone 16": "media/iph16-clean.png", "iPhone 16 Plus": "media/iph16-clean.png",
                 "iPhone 15": "media/iph15-clean.png", "iPhone 15 Plus": "media/iph15-clean.png" };
  function lens(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#15171c" stroke="rgba(255,255,255,.35)" stroke-width=".8"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * .45) + '" fill="#2b3a55"/>'; }
  function camFor(m) {
    var pro = /Pro/.test(m), n = m.replace("iPhone ", "");
    if (/SE/.test(m)) return lens(14, 13, 4.2) + '<circle cx="14" cy="22" r="1.6" fill="#f5e9c8"/>';
    if (/17 Pro/.test(m)) return '<rect x="5" y="6" width="50" height="22" rx="6" fill="rgba(0,0,0,.14)"/>' + lens(13, 13, 4.2) + lens(13, 22, 4.2) + lens(22, 17.5, 4.2) + '<circle cx="47" cy="12" r="1.8" fill="#f5e9c8"/>';
    if (/Air/.test(m)) return '<rect x="5" y="6" width="50" height="16" rx="8" fill="rgba(0,0,0,.14)"/>' + lens(14, 14, 4.6) + '<circle cx="24" cy="14" r="1.6" fill="#f5e9c8"/>';
    if (/^17$/.test(n)) return '<rect x="7" y="6" width="15" height="28" rx="7.5" fill="rgba(0,0,0,.16)"/>' + lens(14.5, 13.5, 4.4) + lens(14.5, 26.5, 4.4);
    if (/16e/.test(m)) return lens(14, 14, 4.6) + '<circle cx="14" cy="24" r="1.6" fill="#f5e9c8"/>';
    if (/^16( Plus)?$/.test(n)) return '<rect x="7" y="6" width="15" height="28" rx="7.5" fill="rgba(0,0,0,.16)"/>' + lens(14.5, 13.5, 4.4) + lens(14.5, 26.5, 4.4) + '<circle cx="26" cy="20" r="1.5" fill="#f5e9c8"/>';
    if (pro) return '<rect x="6" y="6" width="25" height="25" rx="7" fill="rgba(0,0,0,.16)"/>' + lens(13, 12.5, 4.6) + lens(13, 24.5, 4.6) + lens(24, 18.5, 4.6) + '<circle cx="25" cy="10" r="1.5" fill="#f5e9c8"/>';
    if (/^1[345]( mini| Plus)?$/.test(n)) return '<rect x="6" y="6" width="24" height="24" rx="7" fill="rgba(0,0,0,.14)"/>' + lens(13, 13, 4.6) + lens(23, 23, 4.6) + '<circle cx="24" cy="11" r="1.5" fill="#f5e9c8"/>';
    return '<rect x="6" y="6" width="22" height="25" rx="7" fill="rgba(0,0,0,.14)"/>' + lens(12.5, 12.5, 4.4) + lens(12.5, 24, 4.4) + '<circle cx="22" cy="12" r="1.5" fill="#f5e9c8"/>';
  }
  function phoneVis(m, col) {
    if (PHOTOS[m]) return '<img src="' + PHOTOS[m] + '" alt="' + esc(m) + '" loading="lazy">';
    var id = "g" + Math.random().toString(36).slice(2, 7);
    return '<svg viewBox="0 0 60 110" role="img" aria-label="' + esc(m) + '"><defs><linearGradient id="' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".45" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>' +
      '<rect x="3" y="2" width="54" height="106" rx="' + (/SE/.test(m) ? 8 : 12) + '" fill="' + col + '" stroke="rgba(0,0,0,.25)"/><rect x="3" y="2" width="54" height="106" rx="' + (/SE/.test(m) ? 8 : 12) + '" fill="url(#' + id + ')"/>' +
      camFor(m) + '<path d="M30 52c1.5-2 3.5-2 4-2 0 1-.5 2.6-2 3.4" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1"/></svg>';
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
        '<span class="mvis">' + phoneVis(x.m, x.couleurs[0][1]) + "</span>" +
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
