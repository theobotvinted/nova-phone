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
  var phoneVis = window.NovaVis.phoneVis, couleurCarte = window.NovaVis.couleurCarte;

  /* ---------- Grille des modèles ---------- */
  function render() {
    var q = recherche.toLowerCase().replace(/iphone/g, "").trim();
    var enStock = MODELES.filter(function (x) { return dispo(x.m).length; });
    var list = enStock.filter(function (x) { return !q || x.m.toLowerCase().indexOf(q) >= 0; });
    var nb = enStock.length, bar = document.getElementById("catBar");
    if (bar) bar.hidden = nb < 4;
    document.getElementById("catCount").textContent = nb ? nb + " modèle" + (nb > 1 ? "s" : "") + " disponible" + (nb > 1 ? "s" : "") : "";
    if (!nb) {
      grid.innerHTML = '<div class="stock-empty stock-none"><b>Aucun iPhone disponible pour le moment.</b>' +
        "<p>Nos prochains iPhone reconditionnés seront publiés ici dès qu'ils seront prêts. Dites-moi le modèle, la capacité et le budget que vous cherchez : je vous préviens en priorité.</p>" +
        '<a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/' + WA + "?text=" + encodeURIComponent("Bonjour, je cherche un iPhone reconditionné. Modèle : \nCapacité : \nBudget : ") + '">Être prévenu sur WhatsApp</a></div>';
      return;
    }
    grid.innerHTML = list.length ? list.map(function (x, i) {
      var d = dispo(x.m), p = prixMin(d);
      var gos = d.map(function (s) { return s.go; }).filter(function (v, k, a) { return a.indexOf(v) === k; });
      var ets = d.map(function (s) { return s.etat; }).filter(function (v, k, a) { return a.indexOf(v) === k; });
      var etN = ets.length === 1 ? (ETATS.filter(function (e) { return e.id === ets[0]; })[0] || {}).nom : ets.length + " états";
      return '<button type="button" class="mcard' + (i === 0 && list.length > 2 ? " star" : "") + '" data-m="' + esc(x.m) + '">' +
        '<span class="mvis"><span class="mtag">Garanti 6 mois</span>' + phoneVis(x.m, ((x.couleurs.filter(function (c) { return c[0] === (d.slice().sort(function (u, v) { return u.prix - v.prix; })[0] || {}).couleur; })[0]) || [0, couleurCarte(x)])[1]) + "</span>" +
        '<span class="mbody"><b>' + esc(x.m) + "</b>" +
        '<span class="mgo">' + esc(gos.join(" · ")) + " · " + esc(etN) + "</span>" +
        '<span class="mfoot"><span class="mprix"><small>dès</small> ' + p + ' €</span><span class="mgo2" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span>' +
        (d.length > 1 ? '<span class="mst">' + d.length + " disponibles</span>" : '<span class="mst">1 disponible</span>') + "</span></button>";
    }).join("") : '<p class="stock-empty">Aucun modèle ne correspond.</p>';
  }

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
    var eSel = ETATS.filter(function (e) { return e.id === selE; })[0];
    var etats = ETATS.map(function (e) {
      var l = match(e.id), p = prixMin(l);
      return '<button type="button" class="pk' + (e.id === selE ? " on" : "") + (l.length ? "" : " out") + '" data-e="' + e.id + '"><b>' + e.nom + "</b><small>" + (l.length ? "dès " + p + " €" : "Épuisé") + "</small></button>";
    }).join("");
    var base = prixMin(match(selE)), goP = {};
    cur.go.forEach(function (g) { goP[g] = prixMin(match(selE, g)); });
    var gos = cur.go.map(function (g) {
      var n = match(selE, g).length, dlt = n ? goP[g] - base : 0;
      return '<button type="button" class="pk' + (g === selG ? " on" : "") + (n ? "" : " out") + '" data-g="' + esc(g) + '"><b>' + esc(g) + "</b><small>" + (!n ? "Épuisé" : dlt > 0 ? "+" + dlt + " €" : "Le moins cher") + "</small></button>";
    }).join("");
    var cols = cur.couleurs.map(function (c) { var n = match(selE, selG, c[0]).length; return '<button type="button" class="sw' + (c[0] === selC ? " on" : "") + (n ? "" : " out") + '" data-c="' + esc(c[0]) + '"><i style="background:' + c[1] + '"></i><span>' + esc(c[0]) + "</span></button>"; }).join("");
    var hit = match(selE, selG, selC), p = prixMin(hit);
    var label = cur.m + " " + selG + " " + selC + " (" + eSel.nom.toLowerCase() + ")";
    var wa = "https://wa.me/" + WA + "?text=";
    var box = hit.length
      ? '<div class="pbox"><span class="st ok">En stock</span><div class="pb-p">' + p + ' €</div><p class="pb-l">' + esc(label) + "</p>" +
        '<a class="btn btn-wa pb-cta" target="_blank" rel="noopener" href="' + wa + encodeURIComponent("Bonjour, je voudrais l'" + label + " à " + p + " €. Est-il toujours disponible ?") + '">Je le réserve sur WhatsApp</a>'
      : '<div class="pbox"><span class="st out">Pas en stock</span><div class="pb-p pb-na">—</div><p class="pb-l">' + esc(label) + " n'est pas disponible pour le moment.</p>" +
        '<a class="btn btn-dark pb-cta" target="_blank" rel="noopener" href="' + wa + encodeURIComponent("Bonjour, prévenez-moi quand vous avez l'" + label + ".") + '">Me prévenir à l\'arrivée</a>';
    box += '<div class="pb-q"><span class="pb-av" aria-hidden="true"><svg viewBox="0 0 32 32"><rect x="8" y="1.6" width="16" height="28.8" rx="5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M17.6 9.4 12.3 17.7h3.9l-1.6 6.9 5.7-9.1h-3.9z" fill="#FFD400"/></svg></span><span><b>Une question avant de vous décider ?</b><a href="tel:+33752920227">07 52 92 02 27</a> · <a target="_blank" rel="noopener" href="' + wa + encodeURIComponent("Bonjour, j'ai une question sur l'" + label + ".") + '">WhatsApp</a></span></div>' +
      '<ul class="pb-ok"><li>Garantie 6 mois</li><li>Batterie testée</li><li>Câble de charge offert</li><li>Remise en main propre à Lyon</li></ul></div>';
    sb.innerHTML = '<button type="button" class="sh-x" data-close aria-label="Fermer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div class="pd">' +
        '<div class="pd-vis"><span class="mtag">Garanti 6 mois</span>' + phoneVis(cur.m, (cur.couleurs.filter(function (c) { return c[0] === selC; })[0] || cur.couleurs[0])[1]) + "</div>" +
        '<div class="pd-opt"><p class="pd-k">iPhone reconditionné</p><h3>' + esc(cur.m) + "</h3>" +
          '<p class="sh-l">État <span>' + esc(eSel.nom) + '</span></p><div class="pks">' + etats + '</div><p class="sh-d">' + esc(eSel.txt) + "</p>" +
          '<p class="sh-l">Stockage <span>' + esc(selG) + '</span></p><div class="pks">' + gos + "</div>" +
          '<p class="sh-l">Couleur <span>' + esc(selC) + '</span></p><div class="sws">' + cols + "</div>" +
        "</div>" + box +
      "</div>" +
      '<div class="pd-bar"><span><b>' + (hit.length ? p + " €" : "Pas en stock") + "</b><small>" + esc(selG + " · " + selC) + "</small></span>" +
        (hit.length ? '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + wa + encodeURIComponent("Bonjour, je voudrais l'" + label + " à " + p + " €. Est-il toujours disponible ?") + '">Réserver</a>'
                    : '<a class="btn btn-dark" target="_blank" rel="noopener" href="' + wa + encodeURIComponent("Bonjour, prévenez-moi quand vous avez l'" + label + ".") + '">Me prévenir</a>') + "</div>";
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
