/* =========================================================
   Nova Phone : catalogue des iPhone reconditionnés
   ---------------------------------------------------------
   MODELES : tous les modèles proposés (capacités + couleurs).
   STOCK   : ce que tu as vraiment en stock. Une ligne = un téléphone.
             Ex. : { m: "iPhone 13", go: "128 Go", couleur: "Minuit", etat: "tres-bon", prix: 299 },
             etat = "parfait" | "tres-bon" | "bon" | "correct"
   Un modèle sans ligne dans STOCK s'affiche « Épuisé ».
   (Quand la base Supabase sera branchée, le stock viendra de ton espace admin.)
   ========================================================= */
window.NOVA_ETATS = [
  { id: "parfait", nom: "Parfait état", img: "media/etat-parfait.png",
    txt: "Aucune rayure visible, même de près. Comme sorti de la boîte." },
  { id: "tres-bon", nom: "Très bon état", img: "media/etat-tres-bon.png",
    txt: "Quelques micro-rayures invisibles à 20 cm. Écran impeccable." },
  { id: "bon", nom: "Bon état", img: "media/etat-bon.png",
    txt: "Rayures légères visibles sur le dos ou le contour. Écran sans défaut gênant." },
  { id: "correct", nom: "État correct", img: "media/etat-correct.png",
    txt: "Rayures et petites marques bien visibles. 100 % fonctionnel, le meilleur prix." }
];

window.NOVA_MODELES = [
  { m: "iPhone 17 Pro Max", go: ["256 Go", "512 Go", "1 To", "2 To"], couleurs: [["Argent", "#e3e4e6"], ["Orange cosmique", "#f07a2c"], ["Bleu intense", "#2d3b57"]] },
  { m: "iPhone 17 Pro", go: ["256 Go", "512 Go", "1 To"], couleurs: [["Argent", "#e3e4e6"], ["Orange cosmique", "#f07a2c"], ["Bleu intense", "#2d3b57"]] },
  { m: "iPhone Air", go: ["256 Go", "512 Go", "1 To"], couleurs: [["Noir sidéral", "#2b2b2e"], ["Blanc nuage", "#f2f2ef"], ["Or pâle", "#eadfc4"], ["Bleu ciel", "#cfe0ef"]] },
  { m: "iPhone 17", go: ["256 Go", "512 Go"], couleurs: [["Noir", "#2a2a2c"], ["Blanc", "#f3f3f1"], ["Lavande", "#cfc3e6"], ["Bleu brume", "#b9cbe0"], ["Sauge", "#b8c7a8"]] },
  { m: "iPhone 16 Pro Max", go: ["256 Go", "512 Go", "1 To"], couleurs: [["Titane noir", "#3c3c3d"], ["Titane blanc", "#f0efeb"], ["Titane naturel", "#c2bcb2"], ["Titane sable", "#c6a98a"]] },
  { m: "iPhone 16 Pro", go: ["128 Go", "256 Go", "512 Go", "1 To"], couleurs: [["Titane noir", "#3c3c3d"], ["Titane blanc", "#f0efeb"], ["Titane naturel", "#c2bcb2"], ["Titane sable", "#c6a98a"]] },
  { m: "iPhone 16 Plus", go: ["128 Go", "256 Go", "512 Go"], couleurs: [["Noir", "#2d2d2f"], ["Blanc", "#f4f4f2"], ["Rose", "#f3b9d0"], ["Sarcelle", "#a9cfc6"], ["Outremer", "#8f9be8"]] },
  { m: "iPhone 16", go: ["128 Go", "256 Go", "512 Go"], couleurs: [["Noir", "#2d2d2f"], ["Blanc", "#f4f4f2"], ["Rose", "#f3b9d0"], ["Sarcelle", "#a9cfc6"], ["Outremer", "#8f9be8"]] },
  { m: "iPhone 16e", go: ["128 Go", "256 Go", "512 Go"], couleurs: [["Noir", "#2d2d2f"], ["Blanc", "#f4f4f2"]] },
  { m: "iPhone 15 Pro Max", go: ["256 Go", "512 Go", "1 To"], couleurs: [["Titane naturel", "#bdb6aa"], ["Titane bleu", "#3f4a5c"], ["Titane blanc", "#eeedea"], ["Titane noir", "#3b3b3d"]] },
  { m: "iPhone 15 Pro", go: ["128 Go", "256 Go", "512 Go", "1 To"], couleurs: [["Titane naturel", "#bdb6aa"], ["Titane bleu", "#3f4a5c"], ["Titane blanc", "#eeedea"], ["Titane noir", "#3b3b3d"]] },
  { m: "iPhone 15 Plus", go: ["128 Go", "256 Go", "512 Go"], couleurs: [["Noir", "#35383b"], ["Bleu", "#d4e0e8"], ["Vert", "#d8e3d0"], ["Jaune", "#f3ecc6"], ["Rose", "#f1d8dc"]] },
  { m: "iPhone 15", go: ["128 Go", "256 Go", "512 Go"], couleurs: [["Noir", "#35383b"], ["Bleu", "#d4e0e8"], ["Vert", "#d8e3d0"], ["Jaune", "#f3ecc6"], ["Rose", "#f1d8dc"]] },
  { m: "iPhone 14 Pro Max", go: ["128 Go", "256 Go", "512 Go", "1 To"], couleurs: [["Noir sidéral", "#3b3a3f"], ["Argent", "#e8e8e6"], ["Or", "#efe1c7"], ["Violet intense", "#594f63"]] },
  { m: "iPhone 14 Pro", go: ["128 Go", "256 Go", "512 Go", "1 To"], couleurs: [["Noir sidéral", "#3b3a3f"], ["Argent", "#e8e8e6"], ["Or", "#efe1c7"], ["Violet intense", "#594f63"]] },
  { m: "iPhone 14 Plus", go: ["128 Go", "256 Go", "512 Go"], couleurs: [["Minuit", "#2f3540"], ["Lumière stellaire", "#f2ece3"], ["Bleu", "#a8bdd0"], ["Mauve", "#d9cbe0"], ["Jaune", "#f6e6a0"], ["(PRODUCT)RED", "#c8202f"]] },
  { m: "iPhone 14", go: ["128 Go", "256 Go", "512 Go"], couleurs: [["Minuit", "#2f3540"], ["Lumière stellaire", "#f2ece3"], ["Bleu", "#a8bdd0"], ["Mauve", "#d9cbe0"], ["Jaune", "#f6e6a0"], ["(PRODUCT)RED", "#c8202f"]] },
  { m: "iPhone 13 Pro Max", go: ["128 Go", "256 Go", "512 Go", "1 To"], couleurs: [["Graphite", "#54524f"], ["Argent", "#e6e7e3"], ["Or", "#f4e5cb"], ["Bleu Alpin", "#a7c1d9"], ["Vert Alpin", "#576856"]] },
  { m: "iPhone 13 Pro", go: ["128 Go", "256 Go", "512 Go", "1 To"], couleurs: [["Graphite", "#54524f"], ["Argent", "#e6e7e3"], ["Or", "#f4e5cb"], ["Bleu Alpin", "#a7c1d9"], ["Vert Alpin", "#576856"]] },
  { m: "iPhone 13", go: ["128 Go", "256 Go", "512 Go"], couleurs: [["Minuit", "#2f3540"], ["Lumière stellaire", "#f2ece3"], ["Bleu", "#2f5e85"], ["Rose", "#f6d3d2"], ["Vert", "#3d5a46"], ["(PRODUCT)RED", "#c8202f"]] },
  { m: "iPhone 13 mini", go: ["128 Go", "256 Go", "512 Go"], couleurs: [["Minuit", "#2f3540"], ["Lumière stellaire", "#f2ece3"], ["Bleu", "#2f5e85"], ["Rose", "#f6d3d2"], ["Vert", "#3d5a46"], ["(PRODUCT)RED", "#c8202f"]] },
  { m: "iPhone 12 Pro Max", go: ["128 Go", "256 Go", "512 Go"], couleurs: [["Graphite", "#52514f"], ["Argent", "#e3e4e0"], ["Or", "#f5e1c8"], ["Bleu Pacifique", "#2e4b5e"]] },
  { m: "iPhone 12 Pro", go: ["128 Go", "256 Go", "512 Go"], couleurs: [["Graphite", "#52514f"], ["Argent", "#e3e4e0"], ["Or", "#f5e1c8"], ["Bleu Pacifique", "#2e4b5e"]] },
  { m: "iPhone 12", go: ["64 Go", "128 Go", "256 Go"], couleurs: [["Noir", "#2b2b2d"], ["Blanc", "#f5f5f0"], ["Bleu", "#244a6e"], ["Vert", "#d7ead5"], ["Mauve", "#bdb2d6"], ["(PRODUCT)RED", "#c8202f"]] },
  { m: "iPhone 12 mini", go: ["64 Go", "128 Go", "256 Go"], couleurs: [["Noir", "#2b2b2d"], ["Blanc", "#f5f5f0"], ["Bleu", "#244a6e"], ["Vert", "#d7ead5"], ["Mauve", "#bdb2d6"], ["(PRODUCT)RED", "#c8202f"]] },
  { m: "iPhone 11 Pro Max", go: ["64 Go", "256 Go", "512 Go"], couleurs: [["Gris sidéral", "#4f4f51"], ["Argent", "#e8e8e3"], ["Or", "#f2dfc6"], ["Vert nuit", "#4e5851"]] },
  { m: "iPhone 11 Pro", go: ["64 Go", "256 Go", "512 Go"], couleurs: [["Gris sidéral", "#4f4f51"], ["Argent", "#e8e8e3"], ["Or", "#f2dfc6"], ["Vert nuit", "#4e5851"]] },
  { m: "iPhone 11", go: ["64 Go", "128 Go", "256 Go"], couleurs: [["Noir", "#2b2b2d"], ["Blanc", "#f5f5f0"], ["Vert", "#c7e2cf"], ["Jaune", "#f8e88c"], ["Mauve", "#d1c6e5"], ["(PRODUCT)RED", "#c8202f"]] },
  { m: "iPhone SE (2022)", go: ["64 Go", "128 Go", "256 Go"], couleurs: [["Minuit", "#2f3540"], ["Lumière stellaire", "#f2ece3"], ["(PRODUCT)RED", "#c8202f"]] }
];

window.NOVA_STOCK = [
  /* Ajoute ici tes iPhone en stock, par exemple :
  { m: "iPhone 13", go: "128 Go", couleur: "Minuit", etat: "tres-bon", prix: 299 }, */
];
