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

  function phoneSvg(col) {
    return '<svg viewBox="0 0 60 110" aria-hidden="true"><defs><linearGradient id="g' + col.replace("#", "") + '" x1="0" x2="1"><stop offset="0" stop-color="' + col + '"/><stop offset=".5" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="' + col + '"/></linearGradient></defs>' +
      '<rect x="4" y="3" width="52" height="104" rx="11" fill="' + col + '" stroke="rgba(0,0,0,.18)"/><rect x="4" y="3" width="52" height="104" rx="11" fill="url(#g' + col.replace("#", "") + ')" opacity=".35"/>' +
      '<rect x="9" y="8" width="20" height="20" rx="6" fill="rgba(0,0,0,.22)"/><circle cx="15" cy="14" r="3.6" fill="#1b1d22"/><circle cx="23" cy="22" r="3.6" fill="#1b1d22"/><circle cx="15" cy="22" r="3.6" fill="#1b1d22"/></svg>';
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
        '<span class="mvis">' + phoneSvg(x.couleurs[0][1]) + "</span>" +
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
