/* Zeo Phone, scripts communs */
(function () {
  var WA = "33752920227";

  /* ---------- Tarifs : [écran compatible/Soft OLED, écran original, batterie, vitre arrière/châssis, caméra arrière, caméra avant, connecteur, haut-parleur] ---------- */
  var GAMMES = {
    "18": { "iPhone 18 Pro": [null, 470, 110, 190, 290, 110, 110, 70], "iPhone 18 Pro Max": [null, 530, 110, 190, 290, 120, 130, 70] },
    "17": { "iPhone 17": [160, 430, 60, 120, 115, 110, 70, 70], "iPhone Air": [170, 430, 70, 160, 145, 110, 75, 70], "iPhone 17 Pro": [200, 430, 65, 105, 105, 110, 65, 70], "iPhone 17 Pro Max": [220, 480, 70, 110, 105, 110, 85, 70], "iPhone 17e": [130, 320, 60, 75, 80, 110, 65, 70] },
    "16": { "iPhone 16": [140, 350, 70, 75, 90, 110, 65, 60], "iPhone 16 Plus": [140, 400, 70, 75, 100, 110, 60, 70], "iPhone 16 Pro": [160, 400, 65, 75, 90, 130, 60, 70], "iPhone 16 Pro Max": [170, 450, 85, 75, 130, 110, 60, 70], "iPhone 16e": [120, 300, 60, 75, 80, 110, 65, 70] },
    "15": { "iPhone 15": [120, 320, 70, 70, 70, 110, 60, 60], "iPhone 15 Plus": [120, 360, 70, 70, 70, 110, 60, 60], "iPhone 15 Pro": [130, 360, 70, 70, 105, 110, 60, 60], "iPhone 15 Pro Max": [130, 410, 75, 70, 95, 110, 65, 60] },
    "14": { "iPhone 14": [110, 320, 70, 60, 75, 80, 60, 70], "iPhone 14 Plus": [110, 360, 60, 65, 85, 80, 60, 70], "iPhone 14 Pro": [110, 360, 70, 65, 95, 80, 65, 70], "iPhone 14 Pro Max": [110, 410, 75, 65, 85, 80, 70, 70] },
    "13": { "iPhone 13 mini": [190, 270, 60, 115, 55, 60, 60, 50], "iPhone 13": [100, 320, 70, 110, 55, 60, 60, 50], "iPhone 13 Pro": [100, 320, 70, 135, 105, 60, 60, 50], "iPhone 13 Pro Max": [100, 360, 75, 140, 105, 60, 60, 50] },
    "12": { "iPhone 12 mini": [90, 270, 60, 105, 70, 60, 55, 40], "iPhone 12": [90, 320, 65, 100, 55, 60, 55, 50], "iPhone 12 Pro": [90, 320, 65, 130, 55, 60, 55, 50], "iPhone 12 Pro Max": [90, 360, 70, 130, 95, 60, 60, 50] },
    "11": { "iPhone 11": [60, 90, 60, 100, 50, 60, 55, 50], "iPhone 11 Pro": [65, 100, 60, 130, 70, 60, 65, 50], "iPhone 11 Pro Max": [65, 120, 65, 120, 70, 60, 70, 50] },
    "X / XS / XR": { "iPhone X": [60, 100, 55, 105, 50, 50, 55, 40], "iPhone XS": [60, 100, 60, 105, 90, 50, 55, 40], "iPhone XS Max": [60, 110, 55, 105, 90, 50, 55, 40], "iPhone XR": [60, 80, 55, 90, 50, 50, 55, 40] },
    "8 / SE": { "iPhone 8": [60, 70, 40, 90, 50, 50, 60, 40], "iPhone 8 Plus": [60, 80, 40, 90, 60, 50, 60, 40], "iPhone SE (2020)": [65, 80, 55, 90, 50, 50, 55, 40], "iPhone SE (2022)": [65, 80, 55, 90, 50, 50, 55, 40] }
  };
  /* Écran Apple d'origine démonté (selon modèles) */
  var DEMO = { "iPhone 12 mini": 140, "iPhone 12": 130, "iPhone 12 Pro": 130, "iPhone 12 Pro Max": 220, "iPhone 13 mini": 210, "iPhone 13": 150, "iPhone 13 Pro": 180, "iPhone 13 Pro Max": 210, "iPhone 14": 150, "iPhone 14 Plus": 190, "iPhone 14 Pro": 220, "iPhone 14 Pro Max": 300, "iPhone 15": 190, "iPhone 15 Plus": 190, "iPhone 15 Pro": 290, "iPhone 15 Pro Max": 290, "iPhone 16e": 190, "iPhone 16": 240, "iPhone 16 Plus": 220, "iPhone 16 Pro": 310, "iPhone 16 Pro Max": 390, "iPhone 17e": 190, "iPhone 17": 310, "iPhone Air": 380, "iPhone 17 Pro": 390, "iPhone 17 Pro Max": 410 };
  var OLD = ["8 / SE", "X / XS / XR", "11"];
  /* Lentille caméra : prix par modèle à renseigner ici, ex. { "iPhone 13": 30 }. Sans prix = sur devis. */
  var LENS = {};
  /* Écouteur interne : prix par modèle à renseigner ici, ex. { "iPhone 13": 40 }. Sans prix = sur devis. */
  var EAR = {};
  var NOPREM = ["iPhone X", "iPhone XS", "iPhone XS Max"]; /* pas d'écran « premium » sur ces modèles */

  var ICONS = {
    screen: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10.5 4.6h3M8.6 8.5l2.6 2.8-1.4 2.1 2.9 2.6M13.6 7.8l-.9 3 2.7 1.4"/>',
    batt: '<rect x="2.5" y="7" width="16" height="10" rx="2.6"/><path d="M21 10.4v3.2M11.4 8.9l-2.7 3.4h3l-1.6 2.9"/>',
    back: '<rect x="6" y="2" width="12" height="20" rx="3"/><rect x="8" y="4" width="5.4" height="5.4" rx="1.6"/><path d="M11 15l2.6-2.6M10.4 18l5-5"/>',
    cam: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',
    front: '<rect x="6" y="2" width="12" height="20" rx="3"/><circle cx="12" cy="11" r="2.4"/><path d="M8.6 17.4a3.6 3.6 0 0 1 6.8 0"/>',
    plug: '<rect x="9.7" y="1.8" width="4.6" height="7.6" rx="2.3"/><path d="M11.1 3.6h1.8M11.1 5.1h1.8M11.1 6.6h1.8M11.1 8.1h1.8" stroke-width="1"/><path d="M8 10.4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5.5c0 .9-.4 1.6-1.1 2.1l-1.1.9h-3.6l-1.1-.9A2.6 2.6 0 0 1 8 15.9z" fill="currentColor" stroke="none"/><rect x="10.7" y="18.6" width="2.6" height="2" rx=".6" fill="currentColor" stroke="none"/><path d="M12 20.6v2.6" stroke-width="2.2"/>',
    lens: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><path d="M14.5 4.8l-2.2 4.4 2.6 1.4-1.6 3.2"/>',
    clean: '<path d="M10 3.5l1.6 4.4 4.4 1.6-4.4 1.6L10 15.5l-1.6-4.4L4 9.5l4.4-1.6z"/><path d="M17.5 13l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/><path d="M18 3.5v3M16.5 5h3"/>',
    ear: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M9.8 5h4.4" stroke-width="2.2"/><path d="M10 12.2a2 2 0 1 1 4 0c0 1.5-1.6 1.8-1.6 3.4a1.4 1.4 0 0 1-2.4 1"/>',
    spk: '<path d="M3.5 9h4l5-4v14l-5-4h-4z"/><path d="M16 9a4 4 0 0 1 0 6M18.6 6.6a7.4 7.4 0 0 1 0 10.8"/>'
  };
  function svg(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + ICONS[k] + "</svg>"; }

  var PARTS = [
    ["Écran", "Vitre cassée, tactile HS, taches", "screen", null],
    ["Batterie", "Se vide vite, s'éteint toute seule", "batt", 2],
    ["Vitre arrière", "Dos fissuré", "back", 3],
    ["Caméra arrière", "Photo floue, objectif cassé", "cam", 4],
    ["Lentille caméra arrière", "Vitre de l'objectif fissurée ou rayée", "lens", 8],
    ["Caméra avant", "Selfie flou ou noir", "front", 5],
    ["Connecteur de charge", "Charge mal ou plus du tout", "plug", 6],
    ["Haut-parleur", "Son faible, grésille", "spk", 7],
    ["Écouteur interne", "On entend mal pendant les appels", "ear", 10],
    ["Nettoyage complet", "Haut-parleurs et connecteur de charge", "clean", 9]
  ];

  function minOf(i) {
    var mn = Infinity;
    for (var g in GAMMES) for (var m in GAMMES[g]) { var v = GAMMES[g][m][i]; if (v != null && v < mn) mn = v; }
    return mn;
  }
  function genOf(m) { for (var g in GAMMES) if (GAMMES[g][m]) return g; }

  /* ---------- Recherche du header (toutes les pages) ---------- */
  var norm = function (x) { return x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/iphone/g, "").replace(/\s+/g, " ").trim(); };
  function GENS() { var r = function (g) { return g === "8 / SE" ? 8 : g === "X / XS / XR" ? 10 : parseInt(g, 10); }; return Object.keys(GAMMES).sort(function (a, b) { return r(a) - r(b); }); }
  var ALL = []; GENS().forEach(function (g) { Object.keys(GAMMES[g]).forEach(function (m) { ALL.push(m); }); });
  function findModel(q) {
    var hit = null; if (!q) return null;
    ALL.forEach(function (m) { if (!hit && norm(m) === q) hit = m; });
    if (!hit) ALL.forEach(function (m) { if (!hit && norm(m).indexOf(q) === 0) hit = m; });
    if (!hit) ALL.forEach(function (m) { if (!hit && norm(m).indexOf(q) >= 0) hit = m; });
    return hit;
  }
  var KEYS = [
    [/ecran|vitre avant|tactile|casse/, "tarifs.html?r=e"], [/batter|autonomie/, "tarifs.html?r=2"],
    [/vitre arriere|dos|chassis/, "tarifs.html?r=3"], [/camera avant|selfie/, "tarifs.html?r=5"], [/lentille|objectif|verre camera/, "tarifs.html?r=8"],
    [/camera|photo/, "tarifs.html?r=4"], [/nettoy|poussiere|propre/, "tarifs.html?r=9"], [/connecteur|charge|prise/, "tarifs.html?r=6"],
    [/haut.?parleur|son|micro/, "tarifs.html?r=7"], [/cable|accessoire|chargeur|coque/, "cables.html"],
    [/realisation|avant|apres|photo/, "realisations.html"], [/contact|whatsapp|snap|devis|ordi|tablette|ipad|mac|samsung|xiaomi/, "contact.html"],
    [/prix|tarif/, "tarifs.html"]
  ];
  var hs = document.querySelector(".hsearch");
  if (hs) {
    document.getElementById("allm").innerHTML = ALL.map(function (m) { return '<option value="' + m + '">'; }).join("");
    hs.addEventListener("submit", function (e) {
      e.preventDefault();
      var raw = hs.q.value.trim(), q = norm(raw); if (!q) { hs.q.focus(); return; }
      var m = /\d|^x|^se|^air/.test(q) ? findModel(q) : null;
      if (m) { location.href = "tarifs.html?m=" + encodeURIComponent(m); return; }
      for (var i = 0; i < KEYS.length; i++) if (KEYS[i][0].test(q)) { location.href = KEYS[i][1]; return; }
      location.href = "tarifs.html?q=" + encodeURIComponent(raw);
    });
  }

  /* ---------- Animation au clic sur les modules ---------- */
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.addEventListener("click", function (e) {
    var card = e.target.closest(".dev, .svc");
    if (!card) return;
    if (reduce) return;
    var r = card.getBoundingClientRect(), size = Math.max(r.width, r.height) * 2.2;
    var rip = document.createElement("span");
    rip.className = "ripple";
    rip.style.width = rip.style.height = size + "px";
    rip.style.left = (e.clientX - r.left - size / 2) + "px";
    rip.style.top = (e.clientY - r.top - size / 2) + "px";
    card.appendChild(rip);
    card.classList.remove("tap"); void card.offsetWidth; card.classList.add("tap");
    setTimeout(function () { rip.remove(); card.classList.remove("tap"); }, 650);
    /* lien dans le même onglet : on laisse l'animation se jouer avant de changer de page */
    if (card.target !== "_blank" && card.href && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      setTimeout(function () { location.href = card.href; }, 140);
    }
  });

  /* ---------- Page « Réparer » : appareil → marque → modèle → prix / devis ---------- */
  (function () {
    var root = document.getElementById("rep"); if (!root) return;
    var C = document.getElementById("repC"), T = document.getElementById("repT"), St = document.getElementById("repS"),
        bar = document.getElementById("repBar"), back = document.getElementById("repBack"), H1 = document.getElementById("repH1");
    var DEV = {
      telephone: { h1: "Réparer mon téléphone", brands: ["Apple (iPhone)", "Samsung", "Xiaomi", "Google Pixel", "Huawei", "Oppo", "OnePlus", "Autre marque"], ph: "Ex. : Galaxy S23, Redmi Note 12…", word: "téléphone" },
      ipad: { h1: "Réparer mon iPad ou ma tablette", brands: ["Apple (iPad)", "Samsung Galaxy Tab", "Lenovo", "Huawei", "Autre tablette"], ph: "Ex. : iPad Air 5, Galaxy Tab S8…", word: "tablette" },
      ordinateur: { h1: "Réparer mon ordinateur", brands: ["Apple (MacBook / iMac)", "HP", "Dell", "Lenovo", "Asus", "Acer", "MSI", "Autre marque"], ph: "Ex. : MacBook Air M1, HP Pavilion 15…", word: "ordinateur" }
    };
    var PANNES = { ipad: ["Écran / vitre cassée", "Batterie", "Connecteur de charge", "Bouton / caméra", "Ne s'allume plus", "Autre panne"],
                   ordinateur: ["Écran cassé", "Batterie", "Clavier / trackpad", "Lent / virus / nettoyage", "Ne s'allume plus", "Autre panne"],
                   telephone: ["Écran cassé", "Batterie", "Connecteur de charge", "Caméra", "Vitre arrière", "Autre panne"] };
    var NAMES = ["Écran", "", "Batterie", "Vitre arrière", "Caméra arrière", "Caméra avant", "Connecteur de charge", "Haut-parleur", "Lentille caméra arrière", "", "Écouteur interne"];
    var dev = "telephone", brand = null, gen = null, model = null, hist = [];
    function esc(v) { return String(v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
    function step(n, total, title, html) {
      St.textContent = "Étape " + n + " sur " + total; T.textContent = title; bar.style.width = (n / total * 100) + "%";
      C.classList.remove("in"); void C.offsetWidth; C.innerHTML = html; C.classList.add("in");
      back.hidden = n === 1;
      if (window.scrollY > root.offsetTop) root.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    var isApplePhone = function () { return dev === "telephone" && brand === "Apple (iPhone)"; };
    function total() { return isApplePhone() ? 3 : 4; }
    function s1() {
      hist = []; brand = null; model = null;
      step(1, dev === "telephone" ? 3 : 4, "Quelle est la marque ?", '<div class="fgrid">' + DEV[dev].brands.map(function (b) { return '<button type="button" class="fopt" data-b="' + esc(b) + '">' + esc(b) + "</button>"; }).join("") + "</div>");
    }
    function s2() {
      if (isApplePhone()) {
        var gens = GENS(); gen = gen || "13";
        step(2, 3, "Quel modèle d'iPhone ?",
          '<input class="fsearch" id="fIn" placeholder="Tapez votre modèle (ex. : 13 Pro)" autocomplete="off">' +
          '<div class="fchips">' + gens.map(function (g) { return '<button type="button" class="' + (g === gen ? "on" : "") + '" data-g="' + esc(g) + '">' + esc(g) + "</button>"; }).join("") + "</div>" +
          '<div class="fgrid" id="fModels">' + Object.keys(GAMMES[gen]).map(function (m) { return '<button type="button" class="fopt" data-m="' + esc(m) + '">' + esc(m) + "</button>"; }).join("") + "</div>");
      } else {
        step(2, 4, "Quel est le modèle ?",
          '<input class="fsearch" id="fOther" placeholder="' + esc(DEV[dev].ph) + '" autocomplete="off">' +
          '<p class="fnote">Vous ne savez pas ? Indiquez ce qui est écrit au dos ou dans les réglages, ou tapez simplement la marque.</p>' +
          '<button type="button" class="btn btn-blue fnext" id="fGo">Continuer</button>');
      }
    }
    function s3() {
      if (isApplePhone()) {
        var g = null; for (var k in GAMMES) if (GAMMES[k][model]) g = k;
        var p = GAMMES[g][model], rows = [];
        [0, 2, 6, 4, 8, 3, 5, 7, 10].forEach(function (i) {
          var name = NAMES[i]; if (i === 3 && ["8 / SE", "X / XS / XR", "11", "12", "13"].indexOf(g) >= 0) name = "Châssis";
          var v = i === 8 ? LENS[model] : i === 10 ? EAR[model] : p[i], key = i === 0 ? "e" : String(i);
          var pa = PARTS.filter(function (x) { return (x[3] == null ? 0 : x[3]) === i; })[0] || [];
          var d = name === "Châssis" ? "Dos et contour abîmés" : pa[1] || "";
          rows.push('<button type="button" class="fprice" data-k="' + key + '" data-n="' + esc(name) + '" data-v="' + (v == null ? "" : v) + '" aria-pressed="false"><span><i class="fck"></i><i class="fic">' + svg(pa[2]) + '</i><span class="fnm"><span class="fn">' + name + (i === 0 && p[0] != null && NOPREM.indexOf(model) < 0 ? " <small>premium</small>" : "") + '</span><em>' + esc(d) + "</em></span></span>" + (v == null ? '<b class="fsd">Sur devis</b>' : "<b>" + v + " €</b>") + "</button>");
        });
        rows.push('<button type="button" class="fprice" data-k="9" data-n="Nettoyage complet" data-v="10" aria-pressed="false"><span><i class="fck"></i><i class="fic">' + svg("clean") + '</i><span class="fnm"><span class="fn">Nettoyage complet</span><em>Haut-parleurs et connecteur de charge</em></span></span><b>10 €</b></button>');
        step(3, 3, model, '<p class="fnote">Cochez les réparations. Prix TTC, pièce et main-d\'œuvre comprises · garantie 6 mois.</p><div class="fprices" id="fSel">' + rows.join("") + "</div>" +
          '<div class="ftot" id="fTot" hidden><span id="fTotL"></span><b id="fTotV"></b></div>' +
          '<div class="fact"><a class="btn btn-wa" id="fWa" target="_blank" rel="noopener" href="#">Réserver sur WhatsApp</a><a class="btn btn-line" id="fDev" href="#">Télécharger le devis</a></div>');
        upd3();
      } else {
        step(3, 4, "Quelle est la panne ?", '<div class="fgrid">' + PANNES[dev].map(function (x) { return '<button type="button" class="fopt" data-p="' + esc(x) + '">' + esc(x) + "</button>"; }).join("") + "</div>");
      }
    }
    function s4(panne) {
      var full = (/^Autre/.test(brand) ? "" : brand.replace(/ \(.*\)/, "") + " ") + model;
      step(4, 4, "Votre devis gratuit", '<div class="frecap"><div><small>Appareil</small><b>' + esc(full) + '</b></div><div><small>Panne</small><b>' + esc(panne) + "</b></div></div>" +
        '<p class="fnote">Le prix dépend du modèle exact et de la pièce disponible. Envoyez votre demande : je vous réponds rapidement avec un prix et un rendez-vous.</p>' +
        '<div class="fact"><a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/' + WA + "?text=" + encodeURIComponent("Bonjour, je voudrais un devis.\nAppareil : " + full + "\nPanne : " + panne) + '">Recevoir mon prix sur WhatsApp</a></div>');
    }
    function upd3() {
      var on = [].slice.call(C.querySelectorAll(".fprice[aria-pressed=true]")), sum = 0, quote = false;
      on.forEach(function (x) { if (x.dataset.v === "") quote = true; else sum += +x.dataset.v; });
      var tot = document.getElementById("fTot"), wa = document.getElementById("fWa"), dv = document.getElementById("fDev");
      if (!tot) return;
      tot.hidden = !on.length;
      document.getElementById("fTotL").innerHTML = "<b>Total</b><small>" + on.length + (on.length > 1 ? " réparations" : " réparation") + "</small>";
      document.getElementById("fTotV").textContent = sum + " €" + (quote ? " + sur devis" : "");
      var list = on.map(function (x) { return "- " + x.dataset.n + " : " + (x.dataset.v === "" ? "sur devis" : x.dataset.v + " €"); }).join("\n");
      wa.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent("Bonjour, je voudrais faire réparer mon " + model + "." + (on.length ? "\n" + list + "\nTotal : " + sum + " €" + (quote ? " + sur devis" : "") : ""));
      dv.href = "tarifs.html?m=" + encodeURIComponent(model) + (on.length ? "&r=" + on.map(function (x) { return x.dataset.k; }).join(",") : "");
    }
    C.addEventListener("click", function (e) {
      var pk = e.target.closest(".fprice[data-k]");
      if (pk) { pk.setAttribute("aria-pressed", pk.getAttribute("aria-pressed") !== "true"); upd3(); return; }
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.b) { brand = b.dataset.b; hist.push(s1); s2(); }
      else if (b.dataset.g) { gen = b.dataset.g; s2(); }
      else if (b.dataset.m) { model = b.dataset.m; hist.push(s2); s3(); }
      else if (b.id === "fGo") { var inp = document.getElementById("fOther"), v = inp.value.trim(); if (!v) { inp.focus(); return; } model = v; hist.push(s2); s3(); }
      else if (b.dataset.p) { hist.push(s3); s4(b.dataset.p); }
    });
    C.addEventListener("input", function (e) {
      if (e.target.id !== "fIn") return;
      var q = norm(e.target.value), box = document.getElementById("fModels");
      var list = q ? ALL.filter(function (m) { return norm(m).indexOf(q) >= 0; }) : Object.keys(GAMMES[gen]);
      box.innerHTML = list.length ? list.map(function (m) { return '<button type="button" class="fopt" data-m="' + esc(m) + '">' + esc(m) + "</button>"; }).join("") : '<p class="fnote">Modèle introuvable. <a href="https://wa.me/' + WA + '" target="_blank" rel="noopener">Écrivez-moi</a>.</p>';
    });
    C.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.id === "fOther") document.getElementById("fGo").click(); });
    back.addEventListener("click", function () { var f = hist.pop(); if (f) f(); });
    var tabs = document.querySelectorAll("[data-dev]");
    function setDev(d) {
      dev = DEV[d] ? d : "telephone"; gen = null; H1.textContent = DEV[dev].h1;
      document.title = DEV[dev].h1 + " · Zeo Phone Lyon";
      tabs.forEach(function (t) { t.classList.toggle("on", t.dataset.dev === dev); });
      s1();
    }
    tabs.forEach(function (t) { t.addEventListener("click", function (e) { e.preventDefault(); history.replaceState(null, "", "#" + t.dataset.dev); setDev(t.dataset.dev); }); });
    window.addEventListener("hashchange", function () { setDev(location.hash.slice(1)); });
    setDev(location.hash.slice(1));
  })();

  /* Transition entre les pages : gérée en CSS (View Transitions), sans délai au clic */

  /* ---------- Menu au défilement + compteurs animés ---------- */
  (function () {
    var hd = document.querySelector("header.site");
    if (hd) { var onS = function () { hd.classList.toggle("scrolled", window.scrollY > 20); }; onS(); window.addEventListener("scroll", onS, { passive: true }); }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    var nums = document.querySelectorAll(".wy b");
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        if (!x.isIntersecting) return; io2.unobserve(x.target);
        var el = x.target, m = el.textContent.match(/^(\d+)(.*)$/); if (!m) return;
        var end = +m[1], rest = m[2], t0 = performance.now(), dur = 900;
        (function tick(now) { var k = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3))); el.textContent = v + rest; if (k < 1) requestAnimationFrame(tick); })(t0);
      });
    }, { threshold: .6 });
    nums.forEach(function (n) { io2.observe(n); });
  })();

  /* « dès X € » sur toutes les pages */
  document.querySelectorAll("[data-min]").forEach(function (el) { el.textContent = minOf(+el.dataset.min); });

  /* ---------- Menu mobile ---------- */
  var burger = document.querySelector(".burger"), menu = document.querySelector(".menu");
  if (burger) burger.addEventListener("click", function () {
    var o = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(o));
  });

  /* ---------- Copier (Snap) ---------- */
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-copy]"); if (!c) return;
    var done = function () { c.textContent = "Copié ✓"; setTimeout(function () { c.textContent = "Copier"; }, 1500); };
    try { navigator.clipboard.writeText(c.dataset.copy).then(done, done); } catch (_) { done(); }
  });

  /* ---------- Apparition au défilement ---------- */
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: .12 });
    document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });
  } else document.querySelectorAll(".rv").forEach(function (el) { el.classList.add("in"); });

  /* ---------- Simulateur de prix (page Tarifs) ---------- */
  var res = document.getElementById("res");
  if (!res) return;

  var gens = GENS(), gen = "13", model = "iPhone 13", qual = 0, SEL = new Set();
  var all = ALL;
  document.getElementById("mdl").innerHTML = all.map(function (m) { return '<option value="' + m + '">'; }).join("");

  /* Lien direct : tarifs.html?m=iPhone%2014&r=e */
  var qs = new URLSearchParams(location.search);
  if (qs.get("m") && genOf(qs.get("m"))) { model = qs.get("m"); gen = genOf(model); }
  if (qs.get("r")) qs.get("r").split(",").forEach(function (k) { SEL.add(k); });

  function info() {
    var p = GAMMES[gen][model], oled = OLD.indexOf(gen) < 0 && gen !== "X / XS / XR";
    var np = NOPREM.indexOf(model) >= 0, QL = [np ? "Compatible" : "Premium", "Original"];
    if (qual > 1) qual = 0;
    var noSoft = p[0] == null;
    return { p: p, oled: oled, QL: QL, np: np, noSoft: noSoft, qv: noSoft ? 1 : qual };
  }
  var CLEAN = 10; /* nettoyage haut-parleurs + connecteur, tous modèles */
  function priceOf(f, i) { if (i === 9) return CLEAN; if (i === 8) return LENS[model] != null ? LENS[model] : null; if (i === 10) return EAR[model] != null ? EAR[model] : null; return i == null ? (f.qv === 0 ? f.p[0] : null) : f.p[i]; }
  var CHASSIS = ["8 / SE", "X / XS / XR", "11", "12", "13"]; /* avant l'iPhone 14 : châssis complet */
  function nameOf(x) { return x[3] === 3 && CHASSIS.indexOf(gen) >= 0 ? "Châssis" : x[0]; }
  function items(f) {
    var out = [];
    PARTS.forEach(function (x) {
      var key = x[3] == null ? "e" : String(x[3]); if (!SEL.has(key)) return;
      var v = priceOf(f, x[3]); if (v == null) return;
      out.push([nameOf(x) + (x[3] == null ? " (" + f.QL[f.qv] + ")" : ""), v]);
    });
    return out;
  }
  function devisText(it, tot) {
    return "Bonjour, demande de devis Zeo Phone\n" + model + "\n" + it.map(function (x) { return "- " + x[0] + " : " + x[1] + " €"; }).join("\n") + "\nTotal : " + tot + " €";
  }

  /* ---------- Téléchargement du devis (photo PNG ou PDF) ---------- */
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function devisCanvas(it, tot) {
    var W = 1080, H = 820 + it.length * 92, cv = document.createElement("canvas"), c = cv.getContext("2d");
    cv.width = W; cv.height = H;
    var F = "'Plus Jakarta Sans', Inter, Arial, sans-serif", d = new Date();
    var num = "DV-" + String(d.getFullYear()).slice(2) + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2) + "-" + Math.floor(1000 + Math.random() * 9000);
    c.fillStyle = "#fff"; c.fillRect(0, 0, W, H);
    var g = c.createLinearGradient(0, 0, W, 260); g.addColorStop(0, "#0a0a0a"); g.addColorStop(1, "#0b3a4a");
    c.fillStyle = g; c.fillRect(0, 0, W, 260);
    c.strokeStyle = "#fff"; c.lineWidth = 8; rr(c, 100, 62, 66, 136, 18); c.stroke();
    c.fillStyle = "#fff"; rr(c, 124, 74, 18, 5, 2.5); c.fill();
    c.fillStyle = "#22d3ee"; c.beginPath(); c.moveTo(140, 96); c.lineTo(118, 134); c.lineTo(133, 134); c.lineTo(126, 166); c.lineTo(149, 126); c.lineTo(134, 126); c.closePath(); c.fill();
    c.fillStyle = "#fff"; c.font = "800 54px " + F; c.fillText("Zeo Phone", 220, 128);
    c.fillStyle = "#7dd3e3"; c.font = "500 28px " + F; c.fillText("Réparation iPhone · Lyon", 222, 172);
    c.textAlign = "right"; c.fillStyle = "#fff"; c.font = "800 36px " + F; c.fillText("DEVIS", W - 70, 118);
    c.fillStyle = "#9fb3c1"; c.font = "500 24px " + F; c.fillText("N° " + num, W - 70, 156); c.fillText(d.toLocaleDateString("fr-FR"), W - 70, 190);
    c.textAlign = "left";
    var y = 340;
    c.fillStyle = "#64748b"; c.font = "600 24px " + F; c.fillText("APPAREIL", 70, y);
    c.fillStyle = "#0a0a0a"; c.font = "800 44px " + F; c.fillText(model, 70, y + 56);
    y += 120;
    c.fillStyle = "#64748b"; c.font = "600 24px " + F; c.fillText("RÉPARATION", 70, y); c.textAlign = "right"; c.fillText("PRIX TTC", W - 70, y); c.textAlign = "left";
    y += 22; c.fillStyle = "#e2e8f0"; c.fillRect(70, y, W - 140, 2);
    it.forEach(function (x) {
      y += 64; c.fillStyle = "#0f172a"; c.font = "600 32px " + F; c.fillText(x[0], 70, y);
      c.textAlign = "right"; c.font = "700 32px " + F; c.fillText(x[1] + " €", W - 70, y); c.textAlign = "left";
      y += 28; c.fillStyle = "#eef2f6"; c.fillRect(70, y, W - 140, 2);
    });
    y += 40; c.fillStyle = "#0a0a0a"; rr(c, 70, y, W - 140, 110, 24); c.fill();
    c.fillStyle = "#fff"; c.font = "700 34px " + F; c.fillText("Total", 110, y + 68);
    c.textAlign = "right"; c.fillStyle = "#5eead4"; c.font = "800 50px " + F; c.fillText(tot + " €", W - 110, y + 72); c.textAlign = "left";
    y += 170;
    c.fillStyle = "#334155"; c.font = "500 26px " + F;
    ["Pièce et main-d'œuvre comprises · Garantie 6 mois", "Diagnostic gratuit · Devis indicatif valable 30 jours"].forEach(function (t) { c.fillText(t, 70, y); y += 40; });
    y += 20; c.fillStyle = "#14a6c2"; c.font = "700 28px " + F; c.fillText("WhatsApp 07 52 92 02 27 · zeophone.vercel.app", 70, y);
    return { cv: cv, num: num };
  }
  function pdfFromJpeg(jpg, iw, ih) {
    var PW = 595, PH = 842, m = 40, dw = PW - 2 * m, dh = dw * ih / iw;
    if (dh > PH - 2 * m) { dh = PH - 2 * m; dw = dh * iw / ih; }
    var x = (PW - dw) / 2, y = PH - m - dh;
    var cs = "q " + dw.toFixed(2) + " 0 0 " + dh.toFixed(2) + " " + x.toFixed(2) + " " + y.toFixed(2) + " cm /Im0 Do Q";
    var parts = [], off = [], len = 0;
    function add(p) { var b = typeof p === "string" ? new TextEncoder().encode(p) : p; parts.push(b); len += b.length; }
    function obj(n, body) { off[n] = len; add(n + " 0 obj\n" + body + "\nendobj\n"); }
    add("%PDF-1.4\n");
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    obj(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    obj(3, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + PW + " " + PH + "] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>");
    off[4] = len; add("4 0 obj\n<< /Type /XObject /Subtype /Image /Width " + iw + " /Height " + ih + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpg.length + " >>\nstream\n"); add(jpg); add("\nendstream\nendobj\n");
    obj(5, "<< /Length " + cs.length + " >>\nstream\n" + cs + "\nendstream");
    var xr = len, t = "xref\n0 6\n0000000000 65535 f \n";
    for (var i = 1; i <= 5; i++) t += ("000000000" + off[i]).slice(-10) + " 00000 n \n";
    add(t + "trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" + xr + "\n%%EOF");
    return new Blob(parts, { type: "application/pdf" });
  }
  function save(blob, name) {
    var u = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
  }
  function downloadDevis(kind) {
    var f = info(), it = items(f), tot = it.reduce(function (a, x) { return a + x[1]; }, 0);
    if (!it.length) return;
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
      var r = devisCanvas(it, tot), base = "devis-zeo-phone-" + model.replace(/\s+/g, "-").toLowerCase();
      if (kind === "png") r.cv.toBlob(function (b) { save(b, base + ".png"); }, "image/png");
      else {
        var bin = atob(r.cv.toDataURL("image/jpeg", 0.92).split(",")[1]), jpg = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) jpg[i] = bin.charCodeAt(i);
        save(pdfFromJpeg(jpg, r.cv.width, r.cv.height), base + ".pdf");
      }
    });
  }

  function render() {
    document.getElementById("gens").innerHTML = gens.map(function (g) { return '<button type="button" class="' + (g === gen ? "on" : "") + '" data-g="' + g + '">' + g + "</button>"; }).join("");
    document.getElementById("models").innerHTML = '<div class="msel"><select id="mSel" aria-label="Modèle">' + gens.slice().reverse().map(function (g) { return '<optgroup label="' + (/^\d+$/.test(g) ? "iPhone " + g : "iPhone " + g) + '">' + Object.keys(GAMMES[g]).map(function (m) { return '<option value="' + m + '"' + (m === model ? " selected" : "") + ">" + m + "</option>"; }).join("") + "</optgroup>"; }).join("") + "</select></div>";
    var f = info(), vals = f.p.filter(function (x, i) { return x != null && i !== 1; }), min = Math.min.apply(null, vals);

    var q = "";
    if (f.noSoft) q = '<p class="qnote"><b>Nouveau modèle :</b> écran d\'origine Apple uniquement pour le moment, prix sur WhatsApp.</p>';
    else {
      q = '<div class="qual"><button type="button" class="' + (qual === 0 ? "on" : "") + '" data-q="0">' + f.QL[0] + "</button>" +
        '<button type="button" class="' + (qual === 1 ? "on" : "") + '" data-q="1">' + f.QL[1] + "</button></div>";
      q += '<p class="qnote">' + (qual === 0
        ? f.np ? "<b>Compatible :</b> écran compatible testé avant la pose, garanti 6 mois." : "<b>Premium :</b> écran compatible haute qualité, testé avant la pose, Face ID et True Tone conservés."
        : "<b>Original :</b> écran Apple d'origine. Le prix dépend de la disponibilité : demandez-le sur WhatsApp.") + "</p>";
    }

    var rows = PARTS.map(function (x) {
      var key = x[3] == null ? "e" : String(x[3]), on = SEL.has(key), pr = priceOf(f, x[3]);
      var d = nameOf(x) === "Châssis" ? "Dos et contour abîmés" : x[1];
      if (pr == null && (x[3] === 8 || x[3] === 10 || x[3] == null))
        return '<a class="line" target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(x[3] === 8 || x[3] === 10 ? "Bonjour, je voudrais un devis pour " + (x[3] === 8 ? "la lentille caméra" : "l'écouteur interne") + " de mon " + model + "." : "Bonjour, quel est le prix d'un écran original pour mon " + model + " ?") + '">' +
          '<span class="ck" aria-hidden="true" style="visibility:hidden"></span><span class="ico">' + svg(x[2]) + '</span>' +
          '<span><b>' + x[0] + '</b><span class="d">' + d + '</span></span><span class="p"><small>' + (x[3] == null ? "Prix sur WhatsApp →" : "Sur devis →") + '</small></span></a>';
      return '<button type="button" class="line' + (on ? " on" : "") + '" data-pick="' + key + '"' + (pr == null ? " disabled" : "") + ' aria-pressed="' + on + '">' +
        '<span class="ck" aria-hidden="true"></span><span class="ico">' + svg(x[2]) + "</span>" +
        "<span><b>" + nameOf(x) + '</b><span class="d">' + d + "</span></span>" +
        '<span class="p">' + (pr == null ? "<small>Sur devis</small>" : pr + "<small> €</small>") + "</span></button>";
    }).join("");

    var it = items(f), tot = it.reduce(function (a, x) { return a + x[1]; }, 0);
    var waHref = "https://wa.me/" + WA + "?text=" + encodeURIComponent(it.length ? devisText(it, tot) : "Bonjour, j'ai une question sur la réparation de mon " + model + ".");
    var CHK = '<ul class="pb-ok"><li>Pièce et main-d\'œuvre comprises</li><li>Garantie 6 mois</li><li>30 min en moyenne</li><li>Payé après réparation</li></ul>';
    var aside = '<aside class="pbox tbox"><small class="pb-k">' + (it.length ? "Votre devis" : "Votre total") + "</small>" +
      (it.length
        ? '<div class="pb-p">' + tot + ' €</div><div class="tb-l">' + it.map(function (x) { return '<div class="q-l"><span>' + x[0] + "</span><b>" + x[1] + " €</b></div>"; }).join("") + "</div>" +
          '<a class="btn btn-wa pb-cta" target="_blank" rel="noopener" href="' + waHref + '">' + WA_SVG + "Envoyer mon devis</a>" +
          '<div class="q-dl"><button type="button" class="btn btn-dl" data-dl="png"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>Photo</button><button type="button" class="btn btn-dl" data-dl="pdf"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>PDF</button></div>'
        : '<div class="pb-p"><small>dès</small> ' + min + ' €</div><p class="pb-l">Cochez une ou plusieurs réparations : le total s\'affiche ici.</p>') +
      '<div class="pb-q"><span class="pb-av" aria-hidden="true"><svg viewBox="0 0 32 32"><rect x="8" y="1.6" width="16" height="28.8" rx="5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M17.6 9.4 12.3 17.7h3.9l-1.6 6.9 5.7-9.1h-3.9z" fill="#22d3ee"/></svg></span><span><b>Un doute sur la panne ?</b><a href="tel:+33752920227">07 52 92 02 27</a> · <a target="_blank" rel="noopener" href="https://wa.me/' + WA + "?text=" + encodeURIComponent("Bonjour, j'ai une question sur la réparation de mon " + model + ".") + '">WhatsApp</a></span></div>' +
      CHK + "</aside>";
    var bar = it.length ? '<div class="t-bar"><span><b>' + tot + " €</b><small>" + it.length + (it.length > 1 ? " réparations" : " réparation") + '</small></span><a class="btn btn-wa" target="_blank" rel="noopener" href="' + waHref + '">Envoyer mon devis</a></div>' : "";

    res.innerHTML = '<div class="r-grid"><div class="r-main"><div class="r-head"><div><small>Choisissez vos réparations</small><h2>' + model + "</h2></div></div>" +
      q + '<div class="tiles">' + rows + "</div>" +
      '<p class="fine">Prix TTC · Diagnostic gratuit · Paiement en espèces ou virement instantané.</p></div>' + aside + "</div>" + bar;
  }

  var WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';

  document.querySelector(".picker").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.dl) { downloadDevis(b.dataset.dl); return; }
    var fade = false;
    if (b.dataset.g) { gen = b.dataset.g; model = Object.keys(GAMMES[gen])[0]; SEL.clear(); fade = true; }
    else if (b.dataset.m) { if (b.dataset.m !== model) { SEL.clear(); fade = true; } model = b.dataset.m; }
    else if (b.dataset.q) { if (qual === +b.dataset.q) return; qual = +b.dataset.q; fade = true; }
    else if (b.dataset.pick) { var k = b.dataset.pick; SEL.has(k) ? SEL.delete(k) : SEL.add(k); }
    else return;
    render();
    if (fade) { res.classList.remove("fade"); void res.offsetWidth; res.classList.add("fade"); }
  });

  document.querySelector(".picker").addEventListener("change", function (e) {
    if (e.target.id !== "mSel") return;
    if (e.target.value !== model) { SEL.clear(); model = e.target.value; gen = genOf(model); render(); res.classList.remove("fade"); void res.offsetWidth; res.classList.add("fade"); }
  });

  document.getElementById("srch").addEventListener("submit", function (e) {
    e.preventDefault();
    var q = norm(document.getElementById("srchIn").value), hit = null, msg = document.getElementById("srchMsg");
    if (q) {
      all.forEach(function (m) { if (!hit && norm(m) === q) hit = m; });
      if (!hit) all.forEach(function (m) { if (!hit && norm(m).indexOf(q) === 0) hit = m; });
      if (!hit) all.forEach(function (m) { if (!hit && norm(m).indexOf(q) >= 0) hit = m; });
    }
    if (hit) { msg.textContent = ""; model = hit; gen = genOf(hit); SEL.clear(); render(); res.scrollIntoView({ behavior: "smooth", block: "start" }); }
    else msg.textContent = q ? "Modèle introuvable : écrivez-moi sur WhatsApp pour un devis." : "Tapez votre modèle, par exemple « 13 Pro ».";
  });

  render();
  if (qs.get("q")) {
    document.getElementById("srchIn").value = qs.get("q");
    document.getElementById("srchMsg").textContent = "Aucun résultat pour « " + qs.get("q") + " ». Choisissez votre modèle ci-dessous ou écrivez-moi sur WhatsApp.";
  }
})();

/* ---------- Accueil : carrousel des reconditionnés (style WeFix) ---------- */
(function () {
  var el = document.getElementById("homeReco");
  if (!el || !window.NovaVis || !window.NOVA_MODELES) return;
  var stock = (window.NOVA_STOCK || []).filter(function (s) { return !s.vendu; });
  var list = window.NOVA_MODELES.filter(function (x) { return stock.some(function (s) { return s.m === x.m; }); });
  var tip = el.parentNode.querySelector(".rail-tip"), more = el.parentNode.querySelector(".center .btn");
  if (!list.length) {
    el.className = "rail-none";
    el.innerHTML = "<p><b>Nouveaux arrivages bientôt.</b> Les iPhone reconditionnés sont publiés ici dès qu'ils sont prêts.</p>";
    if (tip) tip.hidden = true;
    if (more) (more.closest(".center") || more).hidden = true;
    var trs = el.parentNode.querySelector(".trs"); if (trs) trs.hidden = true;
    return;
  }
  if (tip && list.length < 3) tip.hidden = true;
  el.innerHTML = list.map(function (x) {
    var p = stock.filter(function (s) { return s.m === x.m; }).map(function (s) { return s.prix; });
    return '<a class="rc" href="reconditionnes.html#en-stock"><span class="rcv">' + window.NovaVis.phoneVis(x.m, window.NovaVis.couleurCarte(x)) + "</span>" +
      "<strong>" + x.m + '</strong><span class="rcp"><small>à partir de</small><b>' + Math.min.apply(null, p) + ' €</b></span><span class="rcf">Reconditionné en France</span></a>';
  }).join("");
})();

/* ---------- Accueil : heure et date réelles sur l'écran de verrouillage ---------- */
(function () {
  var t = document.getElementById("lkTime"), d = document.getElementById("lkDate");
  if (!t) return;
  function tick() {
    var n = new Date();
    t.textContent = n.getHours() + ":" + ("0" + n.getMinutes()).slice(-2);
    if (d) d.textContent = n.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  }
  tick(); setInterval(tick, 15000);
})();

/* ---------- Bouton « Nous contacter » ---------- */
(function () {
  var box = document.getElementById("ctf"), btn = document.getElementById("ctfBtn");
  if (!box || !btn) return;
  function set(o) { box.classList.toggle("open", o); btn.setAttribute("aria-expanded", o ? "true" : "false"); }
  btn.addEventListener("click", function (e) { e.stopPropagation(); set(!box.classList.contains("open")); });
  document.addEventListener("click", function (e) { if (!box.contains(e.target)) set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
})();

/* ---------- Avis clients : bandeau qui défile avant le pied de page ---------- */
(function () {
  var A = (window.ZEO_AVIS || []).filter(function (x) { return x && x.texte; });
  var foot = document.querySelector("footer.site");
  if (!A.length || !foot) return;
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var moy = A.reduce(function (s, x) { return s + (x.note || 5); }, 0) / A.length;
  var card = function (x) {
    var n = Math.max(1, Math.min(5, Math.round(x.note || 5)));
    return '<figure class="av"><span class="av-st" aria-label="' + n + ' sur 5">' + "★★★★★".slice(0, n) + '<i>' + "★★★★★".slice(n) + "</i></span>" +
      "<blockquote>" + esc(x.texte) + "</blockquote><figcaption><b>" + esc(x.nom || "Client") + "</b>" + (x.source ? "<small>" + esc(x.source) + "</small>" : "") + "</figcaption></figure>";
  };
  var row = A.map(card).join("");
  var sec = document.createElement("section");
  sec.className = "avis";
  sec.innerHTML = '<div class="wrap"><span class="eyebrow">Avis clients</span><h2 class="h2">Ils m\'ont fait confiance</h2>' +
    '<p class="lead"><b class="av-moy">' + moy.toFixed(1).replace(".", ",") + "/5</b> sur " + A.length + " avis</p></div>" +
    '<div class="av-mq"><div class="av-tr" style="animation-duration:' + Math.max(25, A.length * 8) + 's">' + row + row + "</div></div>";
  foot.parentNode.insertBefore(sec, foot);
})();
