// © 2026 ELKHA.B — Tous droits réservés. Reproduction interdite.
// =====================================================================
// ELKHA.B — Catalogue des fiches produits — VERSION TEST (nouveaux packagings, testbloom uniquement)
// Chaque fiche s'ouvre en panneau, par-dessus la page.
//
// MODE D'EMPLOI
// - Pour modifier un texte : changer uniquement ce qui est entre guillemets "…".
// - Pour changer une photo ou une vidéo : chercher (Ctrl + F) le repère
//   📷  puis remplacer le lien entre guillemets par le nouveau lien Shopify.
// - Ne pas supprimer les guillemets, les virgules ni les accolades { }.
// =====================================================================

// Bloc « Vos expériences » des fiches : dégradé Bloom (true) ou ancien fond noir (false)
window.EB_AVIS_DEGRADE = true;

// Fiches sur ordinateur : vidéos et photos avec leur propre fond en pleine colonne (true) ou comme avant (false)
window.EB_MEDIA_PLEIN = true;

// Compositions des nouveaux soins (en plus de inci-data.js) — clé = « inci » de la fiche
window.EB_INCI_PLUS = {
  "luminescence-boost": {
    ingredients: "Aqua, Glycerin, Caprylic/Capric Triglyceride, Helianthus Annuus (Sunflower) Seed Oil, Pentylene Glycol, Cetearyl Alcohol, Glyceryl Stearate Citrate, Sodium PCA, Cellulose, Parfum, Hydrolyzed Hyaluronic Acid, Xanthan Gum, Glyceryl Caprylate, Nasturtium Officinale (Watercress) Flower/Leaf Extract, Sambucus Nigra (Elder) Fruit Extract, Ascorbyl Palmitate, Sodium Hyaluronate, Sodium Phytate, Potassium Hydroxide, Linalool, Geraniol, Citronellol.",
    natural: "100",
    organic: "23"
  },
  "lumi-bloom-arbutin": {
    ingredients: "Aqua, Glycerin, Caprylic/Capric Triglyceride, Helianthus Annuus (Sunflower) Seed Oil, Pentylene Glycol, Cetearyl Alcohol, Sodium PCA, Glyceryl Stearate Citrate, Alpha-Arbutin, Astrocaryum Murumuru Seed Butter, Gossypium Herbaceum Seed Oil, Bidens Pilosa Extract, Cellulose, Linum Usitatissimum Seed Oil, Parfum, Xanthan Gum, Ascorbyl Palmitate, Lactic Acid, Ascophyllum Nodosum Extract, Sodium Phytate, Hydrolyzed Hyaluronic Acid, Sodium Hyaluronate, Tocopherol, Limonene, Citrus Limon Peel Oil, Pogostemon Cablin Oil, Linalool, Juniperus Virginiana Oil, Cedrus Atlantica Oil/Extract, Pinene, Vanillin, Menthol, Citral, Beta-Caryophyllene.",
    natural: "100",
    organic: "23"
  },
  "lumi-pure": {
    ingredients: "Aloe Barbadensis Leaf Juice*, Kaolin, Glycerin, Montmorillonite, Diatomaceous Earth, Butylene Glycol, Aqua/Water, Sodium PCA, Lactic Acid, Sodium Levulinate, Olea Europaea (Olive) Fruit Oil*, Tocopherol, Xanthan Gum, Propanediol, Sodium Anisate, Glyceryl Caprylate, Charcoal Powder, Camellia Sinensis (Black Tea) Leaf Extract*, Cucumis Sativus (Cucumber) Fruit Extract*, Salvia Officinalis (Sage) Leaf Extract*, [CI 77491, CI 77492, CI 77499 (Iron Oxides)]**, Rhamnose, Glycolipids, Glucose, Glucuronic Acid.",
    natural: "100",
    organic: "16"
  },
  "milky-bloom": {
    ingredients: "Caprylic/Capric Triglyceride, Glycerin, Helianthus Annuus (Sunflower) Seed Oil*, Aqua, Sucrose Laurate, Sucrose Palmitate, Alcohol, Tocopherol, Mica (CI 77019), Parfum, Chamomilla Recutita (Camomile) Flower Extract*, Hippophae Rhamnoides (Sea Buckthorn) Fruit Extract*, Rubus Chamaemorus (Cloudberry) Fruit Extract*, CI 77491 (Iron Oxides), Glycolipids, Limonene, Linalyl Acetate. *Ingrédients issus de l'agriculture biologique.",
    natural: "100",
    organic: "39"
  },
  "radiance-cleanser": {
    ingredients: "Aloe Barbadensis (Aloe) Leaf Juice*, Coco-Glucoside, Cocamidopropyl Betaine, Glycerin, Aqua/Water, Xanthan Gum, Propanediol, Rubus Fruticosus (Blackberry) Fruit Extract*, Sodium PCA, Sodium Levulinate, Lactic Acid, Acacia Senegal Gum, Sodium Anisate, Acorus Calamus (Sweet Flag) Root Extract*, Parfum/Fragrance, Salvia Officinalis (Sage) Leaf Extract*, Rhamnose, CI 77491 (Iron Oxides)***, Glucose, Glucuronic Acid, Arctium Lappa (Burdock) Root Extract*, Citric Acid, Sodium Benzoate, Potassium Sorbate, Linalool**, Limonene**. *Ingrédients issus de l'agriculture biologique. **Issus d'huiles essentielles naturelles. ***Pigments minéraux purs.",
    natural: "98",
    organic: "10"
  }
};

window.EB_PRODUITS = {

  "radiance-serum": {
    nom: "Radiance C Serum",
    sousTitre: "Vitamine C stabilisée · Acide hyaluronique",
    details: ["30 ml", "Vegan"],        // affichés en petites majuscules : 30 ML · VEGAN
    note: "une pression suffit",        // petite mention fine sous les détails (laisser "" pour ne rien afficher)
    prix: "34,90€",
    variantId: "59324259434841",
    inci: "radiance-c-serum",           // clé de la composition dans inci-data.js
    avis: "Radiance C Serum",           // nom exact utilisé pour les avis (Google Form)
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE  — Radiance C Serum              │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-radiance-serum.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",   // photos et vidéos de texture (.mp4), dans l'ordre du défilement
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-serum-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-serum-2.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-page-tx-radiance-c-serum.png"
      ]
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🧪  LES ACTIFS (mini-vignettes au-dessus du bouton panier)       │
    // └─────────────────────────────────────────────────────────────────┘
    actifsCles: [
      { nom: "Vitamine C", titre: "La lumière du teint", photo: "https://elkhabskincare.github.io/elkhab-site/actif-vitamine-c.png",
        texte: "Sous forme d'ascorbyl glucoside, une vitamine C stabilisée que la peau convertit progressivement en vitamine C pure. Antioxydante, elle neutralise les radicaux libres (des molécules instables qui accélèrent le vieillissement de la peau), illumine le teint et atténue l'apparence des taches, tout en restant bien tolérée." },
      { nom: "Acide férulique", titre: "Le booster de la vitamine C", photo: "https://elkhabskincare.github.io/elkhab-site/actif-acide-ferulique.png",
        texte: "Antioxydant d'origine végétale, il protège la vitamine C de l'oxydation et prolonge son action. Ensemble, ils forment un bouclier plus efficace contre le stress oxydatif (l'usure invisible que les UV et la pollution font subir à la peau)." },
      { nom: "Huile d'argousier", titre: "Le superfruit qui nourrit la peau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-argousier.png",
        texte: "Gorgée de vitamines, d'acides gras essentiels et de caroténoïdes (des pigments naturels orangés qui aident la peau à se régénérer), elle nourrit la peau, préserve sa souplesse et ravive son éclat." },
      { nom: "Acide hyaluronique", titre: "L'hydratation à chaque niveau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-acide-hyaluronique.png",
        texte: "Associé en plusieurs poids moléculaires pour une hydratation intense et durable. Chaque poids agit à son niveau, en surface comme au cœur de l'épiderme, pour repulper la peau et lisser les ridules de déshydratation." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Le matin", soin: "radiance-serum", texte: "Sur peau propre, déposez une pression de ce sorbet à la teinte solaire et appliquez-la sur le visage et le cou. Laissez sa délicate senteur d'agrumes éveiller vos sens." },
        { moment: "Le matin", titre: "Crème Luminescence", texte: "Une fois le sérum pénétré, poursuivez avec Luminescence Jour." },
        { moment: "Le matin", soin: "radiance-protect", texte: "Terminez par Radiance Protect SPF 50 : son stick fondant glisse sur la peau et préserve l'éclat de votre teint tout au long de la journée." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Une texture sorbet à la teinte solaire, une délicate senteur d'agrumes et une formule pensée pour révéler la radiance naturelle de la peau. Dès les premières applications, Radiance C Serum transforme chaque geste en un véritable moment d'éveil, où sensorialité et performance s'unissent dans le respect des peaux, même les plus sensibles." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Lumibloom associe une vitamine C stabilisée à l'acide hyaluronique multimoléculaire pour révéler la radiance naturelle de la peau sans jamais compromettre son hydratation. Sa formule haute tolérance illumine progressivement le teint, unifie le grain de peau et aide à protéger la peau des agressions quotidiennes responsables du vieillissement cutané prématuré." },
      { titre: "Bénéfices clés",
        liste: [
          "Ravive la radiance naturelle du teint (Healthy Glow)",
          "Unifie visiblement le teint et aide à atténuer l'apparence des taches",
          "Protège du stress oxydatif et des agressions extérieures",
          "Soutient les mécanismes naturels de production du collagène",
          "Hydrate et nourrit sans alourdir",
          "Convient aux peaux sensibles"
        ] },
      { titre: "Pensé pour",
        liste: [
          "Les peaux ternes ou en manque de radiance",
          "Les peaux déshydratées en quête d'une hydratation intense",
          "Les teints irréguliers ou sujets aux taches pigmentaires",
          "Les peaux souhaitant préserver leur capital jeunesse",
          "Tous les types de peau, y compris les plus sensibles"
        ] },
      { titre: "Texture & sensorialité",
        texte: "Une texture sorbet fraîche et fondante, délicatement parfumée aux agrumes. Elle pénètre rapidement sans laisser de fini gras, révélant une peau douce, confortable et naturellement lumineuse." },
      { titre: "Engagement ELKHA.B",
        liste: [
          "99% d'ingrédients d'origine naturelle",
          "Vitamine C stabilisée haute tolérance",
          "Formule concentrée, pensée pour durer"
        ] }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "luminescence-jour",       // fiche ouverte par le bouton « Découvrir »
      nom: "Crème Luminescence Jour",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "L'alliance du Radiance C Serum et de la crème Luminescence Jour offre une routine complète où l'éclat rencontre l'hydratation.\nLe sérum unifie et illumine le teint, tandis que la crème repulpe intensément la peau et aide à préserver durablement sa radiance.\nEnsemble, ils révèlent une peau naturellement lumineuse, souple et éclatante de santé.",
      prix: "34,90€",
      variantId: "59324221129049"
    }
  },

  // =====================================================================
  // LUMINESCENCE JOUR
  // =====================================================================
  "luminescence-jour": {
    nom: "Luminescence Jour",
    sousTitre: "Acide hyaluronique multimoléculaire · Bisabolol",
    details: ["50 ml", "Vegan"],
    note: "une pression suffit",
    prix: "34,90€",
    variantId: "59324221129049",
    inci: "luminescence-jour",
    avis: "Luminescence Jour",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE  — Luminescence Jour             │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-luminescence-jour.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",   // photos et vidéos de texture (.mp4), dans l'ordre du défilement
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-luminescence-jour-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-luminescence-jour-2.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-texture-luminescence-jour.png",   // texture crème (photo 3)
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/Portrait_beaute_avec_soin_hydratant_ELKHA.B_1.png?v=1792580243"
      ]
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🧪  LES ACTIFS (mini-vignettes au-dessus du bouton panier)       │
    // └─────────────────────────────────────────────────────────────────┘
    actifsCles: [
      { nom: "Aloe vera", titre: "L'apaisement à l'état pur", photo: "https://elkhabskincare.github.io/elkhab-site/actif-aloe-vera.png",
        texte: "Premier ingrédient de la formule, riche en polysaccharides (de longues chaînes de sucres naturels qui retiennent l'eau comme une éponge), le jus d'aloe vera hydrate, apaise les sensations d'inconfort et aide à renforcer la barrière cutanée." },
      { nom: "Acide hyaluronique", titre: "L'hydratation à chaque niveau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-acide-hyaluronique.png",
        texte: "Associé en plusieurs poids moléculaires pour une hydratation intense et durable. Chaque poids agit à son niveau, en surface comme au cœur de l'épiderme, pour repulper et lisser la peau." },
      { nom: "Bisabolol", titre: "Le cœur apaisant de la camomille", photo: "https://elkhabskincare.github.io/elkhab-site/actif-bisabolol.png",
        texte: "Molécule naturellement présente dans la camomille, il est reconnu pour ses propriétés apaisantes. Il calme les rougeurs passagères et les sensations d'inconfort, et aide les peaux sensibles à retrouver leur équilibre." },
      { nom: "Extraits de baies", titre: "Le trio de baies de l'éclat", photo: "https://elkhabskincare.github.io/elkhab-site/actif-extraits-de-baies.png",
        texte: "Un trio complémentaire. La mûre apporte son acide ellagique (une molécule qui freine la formation des taches) pour l'éclat, le sorbier sa vitamine C, et l'huile de pépins de framboise ses oméga 3 et 6, qui nourrissent la barrière cutanée." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Le matin", soin: "radiance-serum", texte: "Sur peau propre, commencez par une pression de Radiance C Serum pour éveiller l'éclat du teint." },
        { moment: "Le matin", soin: "luminescence-jour", texte: "Appliquez une pression de crème : sa texture soyeuse fond sur la peau et l'enveloppe d'une hydratation fraîche, sans film gras." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Luminescence Jour enveloppe la peau d'une hydratation immédiate et durable tout en révélant un éclat naturel. Jour après jour, la peau paraît plus souple, plus lumineuse et retrouve tout son confort." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Sa formule associe un acide hyaluronique multimoléculaire, du bisabolol et des extraits végétaux antioxydants pour hydrater intensément, apaiser la peau et préserver l'éclat du teint face aux agressions du quotidien. Sa texture légère pénètre rapidement, sans effet gras, pour une peau douce, confortable et naturellement lumineuse." },
      { titre: "Bénéfices clés",
        liste: [
          "Hydrate durablement la peau",
          "Améliore la souplesse et le confort cutané",
          "Révèle un glow naturel et un teint plus lumineux",
          "Aide à préserver l'équilibre de la barrière cutanée"
        ] },
      { titre: "Pensé pour",
        texte: "Les peaux normales à sèches, en manque d'hydratation, de souplesse ou d'éclat. Convient également à toutes les peaux recherchant un soin hydratant confortable au quotidien." },
      { titre: "Texture & sensorialité",
        texte: "Sa texture crème soyeuse fond délicatement sur la peau et pénètre rapidement. Elle laisse un fini confortable, sans film gras, tout en révélant un éclat frais et naturel." },
      { titre: "Engagement ELKHA.B",
        texte: "• 99% d'ingrédients d'origine naturelle\nChez ELKHA.B, chaque formule est pensée pour révéler la beauté naturelle de votre peau grâce à des actifs soigneusement sélectionnés. Luminescence Jour associe efficacité, sensorialité et confort dans un soin concentré conçu pour accompagner votre peau jour après jour." }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "gelee-lumibloom",
      nom: "Gelée Lumi-Bloom",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Le duo essentiel pour révéler une peau éclatante.\nLa Gelée LumiBloom aide à renforcer la barrière cutanée et à préserver son équilibre pour une peau plus éclatante.\nLuminescence Jour prolonge cette action par une hydratation intense pour une peau plus souple, rebondie et naturellement lumineuse.",
      prix: "28,90€",
      variantId: "59324234891609"
    }
  },

  // =====================================================================
  // GELÉE LUMI-BLOOM
  // =====================================================================
  "gelee-lumibloom": {
    nom: "Gelée Lumi-Bloom",
    sousTitre: "Prébiotiques bioactifs · Acide hyaluronique",
    details: ["30 ml", "Vegan"],
    note: "quelques gouttes suffisent",
    prix: "28,90€",
    variantId: "59324234891609",
    inci: "gelee-lumibloom",
    avis: "Gelée Lumi-Bloom au Prébiotique",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  PHOTOS DE LA FICHE — Gelée Lumi-Bloom (diaporama)          │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-gelee-lumibloom.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",   // photos et vidéos de texture (.mp4), dans l'ordre du défilement
      apercus: {"https://elkhabskincare.github.io/elkhab-site/bloom-fiche-gelee-texture.mp4": "https://elkhabskincare.github.io/elkhab-site/bloom-apercu-video-gelee-lumibloom.png"},   // image de la vidéo pour sa miniature
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-gelee-lumibloom-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-gelee-lumibloom-2.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-gelee-texture.mp4",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-gelee-lumibloom-mannequin.png"
      ]
    },
    actifsCles: [
      { nom: "Prébiotiques bioactifs", titre: "L'équilibre du microbiome", photo: "https://elkhabskincare.github.io/elkhab-site/actif-prebiotiques.png",
        texte: "Issus de la fermentation d'un lactobacille, une bactérie bénéfique, ces bioactifs nourrissent le microbiome, l'ensemble des micro-organismes qui protègent naturellement la peau. Ils renforcent la barrière cutanée, pour une peau plus résistante et plus confortable." },
      { nom: "Acide hyaluronique", titre: "L'hydratation à chaque niveau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-acide-hyaluronique.png",
        texte: "Associé en plusieurs poids moléculaires pour une hydratation intense et durable. Chaque poids agit à son niveau, en surface comme au cœur de l'épiderme, pour repulper la peau et lisser les ridules de déshydratation." },
      { nom: "Sodium PCA", titre: "La réserve d'eau de la peau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-sodium-pca.png",
        texte: "Le Sodium PCA est une molécule naturellement fabriquée par la peau. Véritable aimant à eau, il capte l'humidité et la garde dans la couche la plus superficielle de l'épiderme. La peau reste ainsi hydratée plus longtemps." },
      { nom: "Algine", titre: "Le soin complet des algues brunes", photo: "https://elkhabskincare.github.io/elkhab-site/actif-algine.png",
        texte: "Extraite des algues brunes, l'algine est un polysaccharide marin (une longue chaîne de sucres naturels issue de l'océan) qui forme à la surface de la peau un voile souple et respirant. Ce voile retient l'eau pour une hydratation durable et exerce un léger effet tenseur qui raffermit visiblement les traits. Apaisante, elle accompagne la réparation de la peau fragilisée et aide à la purifier en captant l'excès de sébum et les impuretés." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Matin et/ou soir", soin: "gelee-lumibloom", texte: "Sur peau propre, appliquez quelques gouttes de gelée : sa texture fraîche se pose comme une eau sur la peau et la prépare en douceur." },
        { moment: "Le matin", soin: "radiance-serum", texte: "Le matin, poursuivez avec Radiance C Serum, qui révèle tout son éclat sur une peau parfaitement préparée." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "La Gelée Lumi-Bloom est la première étape d'une peau éclatante. Sa texture gel fraîche hydrate instantanément tout en aidant à rééquilibrer le microbiome et à renforcer la barrière cutanée. La peau paraît plus confortable, plus souple et naturellement lumineuse." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Grâce à ses prébiotiques bioactifs, son acide hyaluronique et son Sodium PCA, la Gelée Lumi-Bloom aide à préserver l'équilibre naturel de la peau, favorise une hydratation durable et prépare idéalement la peau à recevoir les soins suivants. Jour après jour, la peau retrouve confort, résistance et éclat." },
      { titre: "Bénéfices clés",
        liste: [
          "Aide à renforcer la barrière cutanée",
          "Préserve l'équilibre du microbiome",
          "Hydrate durablement et améliore le confort de la peau",
          "Prépare la peau à recevoir les soins de votre routine"
        ] },
      { titre: "Pensé pour",
        texte: "Tous les types de peau, en particulier les peaux déshydratées, sensibilisées ou fragilisées recherchant davantage de confort, d'équilibre et d'éclat." },
      { titre: "Texture & sensorialité",
        texte: "Sa texture gel légère et rafraîchissante pénètre rapidement sans effet collant. Elle laisse la peau fraîche, souple et parfaitement préparée à recevoir les soins suivants." },
      { titre: "Engagement ELKHA.B",
        texte: "• 99% d'ingrédients d'origine naturelle\nChez ELKHA.B, nous croyons qu'une peau éclatante commence par une peau équilibrée. La Gelée LumiBloom associe des actifs soigneusement sélectionnés pour renforcer la barrière cutanée, préserver le microbiome et révéler durablement l'éclat naturel de votre peau." }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "radiance-serum",
      nom: "Radiance C Serum",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Préparez votre peau à révéler tout son éclat.\nLa Gelée Lumi-Bloom aide à renforcer la barrière cutanée et à préserver l'équilibre du microbiome, créant les conditions idéales pour le Radiance C Serum.\nEnsemble, ils révèlent une peau plus lumineuse, plus homogène et naturellement éclatante.",
      prix: "34,90€",
      variantId: "59324259434841"
    }
  },

  // =====================================================================
  // LUMI-VEIL CC CREAM SPF 30
  // =====================================================================
  "lumiveil-cc-cream": {
    nom: "Lumi-Veil CC Cream SPF 30",
    sousTitre: "Céramides · Beurre de cacao · Vitamine E",
    details: ["12 g", "SPF 30", "Vegan"],
    note: "",
    prix: "26,90€",
    inci: "lumi-veil-cc-cream",
    avis: "Lumi-Veil CC Cream",

    // Sélecteur de teintes : la teinte choisie part au panier,
    // et le diaporama glisse jusqu'à sa photo (photo : 0 = 1re photo, 1 = 2e photo…)
    choixLabel: "Choisissez votre teinte",
    // Teintes : petite case de texture (texture), photos de la fiche pour cette teinte (photos),
    // petite photo du panier (image) ; la fiche s'ouvre sur la teinte n° teinteDepart (0 = 1re)
    variantes: [
      { label: "N°B1 CLAIR", variantId: "59361531560281", image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b1-clair.png",
        texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b1.png",
        photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b1-clair-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b1-clair-2.png", "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/TEINTE_CLAIR_c06c07dc-44a2-4d5d-b942-164990d69865.jpg?v=1791308948"] },
      { label: "N°B2 MOYEN", variantId: "59361531593049", image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b2-moyen.png",
        texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b2.png",
        photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b2-moyen-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b2-moyen-2.png", "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/TEINTE_MOYENNE_ad0953ad-5a17-4603-b5ef-3c78bd357ffe.jpg?v=1791308962"] },
      { label: "N°B3 HÂLÉ", variantId: "59361531625817", image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b3-hale.png",
        texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b3.png",
        photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b3-hale-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b3-hale-2.png", "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/HALE_a966c14d-9b78-4dc7-a661-f8a1cf5ab0c4.jpg?v=1791308743"] },
      { label: "N°B4 FONCÉ", variantId: "59361531658585", image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b4-fonce.png",
        texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b4.png",
        photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b4-fonce-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b4-fonce-2.png", "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/FONCE_5b3e6189-9008-4c99-a85a-dbef815da88f.jpg?v=1791308970"] }
    ],
    teinteDepart: 1,

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  PHOTOS DE LA FICHE — Lumi-Veil CC Cream (diaporama)        │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b2-moyen.png",   // 📷 petite photo : stick seul
      type: "diaporama",   // photos et vidéos de texture (.mp4), dans l'ordre du défilement
      images: [

      ]
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🧪  LES ACTIFS (mini-vignettes au-dessus du bouton panier)       │
    // └─────────────────────────────────────────────────────────────────┘
    actifsCles: [
      { nom: "Oxyde de zinc", titre: "La protection minérale", photo: "https://elkhabskincare.github.io/elkhab-site/actif-oxyde-de-zinc.png",
        texte: "Filtre minéral, il reflète et disperse les rayons UVA et UVB à la surface de la peau. Il assure la protection SPF 30 sans filtre chimique et reste bien toléré par les peaux sensibles." },
      { nom: "Céramides végétaux", titre: "Le ciment de la barrière cutanée", photo: "https://elkhabskincare.github.io/elkhab-site/actif-ceramides.png",
        texte: "Lipides naturellement présents dans la peau, ils agissent comme un ciment entre les cellules de l'épiderme. Ils renforcent la barrière cutanée et limitent la perte en eau tout au long de la journée." },
      { nom: "Beurre de cacao", titre: "Le confort fondant du teint", photo: "https://elkhabskincare.github.io/elkhab-site/actif-beurre-de-cacao.png",
        texte: "Riche en acides gras et en antioxydants naturels, il donne au stick sa texture fondante. Il nourrit la peau et l'enveloppe d'un voile souple qui la préserve du dessèchement." },
      { nom: "Vitamine E", titre: "Le bouclier antioxydant", photo: "https://elkhabskincare.github.io/elkhab-site/actif-vitamine-e.png",
        texte: "Antioxydant de référence en cosmétique, elle aide à protéger la peau du stress oxydatif (l'usure invisible que les UV et la pollution font subir à la peau), et participe au maintien de la barrière cutanée." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Le matin", titre: "Vos soins Bloom", texte: "Appliquez votre sérum puis votre crème, et laissez-les pénétrer quelques instants." },
        { moment: "Le matin", soin: "lumiveil-cc-cream", texte: "En dernière étape, faites glisser le stick directement sur la peau, puis estompez du bout des doigts ou au pinceau : sa texture fondante fusionne avec la peau pour un fini seconde peau." },
        { moment: "Au cours de la journée", texte: "Retouchez selon vos envies, là où le teint en a besoin : son format stick se glisse partout avec vous." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Lumi-Veil CC Cream est bien plus qu'une simple CC crème. Ce soin hybride associe correction du teint, protection solaire SPF 30 et soin de la peau dans un format stick pratique. Sa texture fondante se fond instantanément à la peau pour révéler un teint naturellement lumineux, uniforme et confortable." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Enrichie en céramides, vitamine E et beurre de cacao, sa formule aide à préserver la barrière cutanée tout en maintenant l'hydratation tout au long de la journée. Son fini seconde peau offre un éclat naturel, sans effet masque, pour une peau sublimée en toute simplicité." },
      { titre: "Bénéfices clés",
        liste: [
          "Unifie visiblement le teint",
          "Atténue l'apparence des rougeurs, des pores et des petites imperfections",
          "Protège la peau des UV grâce au SPF 30",
          "Contribue à renforcer la barrière cutanée",
          "Hydrate durablement et procure une sensation de confort",
          "Disponible en quatre teintes : Claire, Moyenne, Hâlée et Foncée"
        ] },
      { titre: "Pensé pour",
        texte: "Tous les types de peau, en particulier celles qui recherchent un teint naturellement lumineux, une protection quotidienne et un produit pratique à emporter partout." },
      { titre: "Texture & sensorialité",
        texte: "Sa texture crémeuse glisse facilement sur la peau et fusionne au contact de celle-ci pour un fini léger, homogène et naturellement lumineux. Son format stick permet une application rapide ainsi que des retouches à tout moment de la journée." },
      { titre: "Engagement ELKHA.B",
        texte: "• 98% d'ingrédients d'origine naturelle\nChez ELKHA.B, chaque formule est pensée pour offrir des résultats visibles tout en respectant l'équilibre naturel de la peau." }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "luminescence-jour",
      nom: "Luminescence Jour",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Offrez à votre peau le duo qui fait toute la différence.\nLuminescence Jour l'hydrate intensément, l'apaise et lui redonne toute sa souplesse.\nLumi-Veil CC Crème révèle ensuite un teint unifié, un glow naturel et une protection quotidienne.\nLa peau paraît plus rebondie, plus lumineuse et si fraîche qu'elle attire naturellement le regard.",
      prix: "34,90€",
      variantId: "59324221129049"
    }
  },

  // =====================================================================
  // LUMI-BLOOM NIACINAMIDE 5
  // =====================================================================
  "lumibloom-niac-5": {
    nom: "Lumi-Bloom Niacinamide 5",
    sousTitre: "Niacinamide · Ginkgo biloba",
    details: ["50 ml", "Vegan"],
    note: "une pression suffit",
    prix: "34,90€",
    variantId: "59324243411289",
    inci: "lumibloom-niacinamide-5",
    avis: "Lumi-Bloom Niacinamide 5",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE  — Lumi-Bloom Niacinamide 5      │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-niacinamide-5.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",   // photos et vidéos de texture (.mp4), dans l'ordre du défilement
      apercus: {"https://elkhabskincare.github.io/elkhab-site/bloom-video-niacinamide-5.mp4": "https://elkhabskincare.github.io/elkhab-site/bloom-apercu-video-niacinamide-5.png"},   // image de la vidéo pour sa miniature
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-niacinamide-5-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-niacinamide-5-2.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-video-niacinamide-5.mp4"
      ]
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🧪  LES ACTIFS (mini-vignettes au-dessus du bouton panier)       │
    // └─────────────────────────────────────────────────────────────────┘
    actifsCles: [
      { nom: "Niacinamide", titre: "La vitamine du grain de peau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-niacinamide.png",
        texte: "Forme de la vitamine B3, elle régule l'excès de sébum, affine visiblement le grain de peau et renforce la barrière cutanée. Elle aide aussi à atténuer l'apparence des taches pour un teint plus uniforme." },
      { nom: "Ginkgo biloba", titre: "L'éclat préservé", photo: "https://elkhabskincare.github.io/elkhab-site/actif-ginkgo-biloba.png",
        texte: "Riche en flavonoïdes antioxydants (des pigments végétaux protecteurs), il protège la peau du stress oxydatif (l'usure invisible que les UV et la pollution font subir à la peau) et l'aide à préserver son éclat face aux agressions du quotidien." },
      { nom: "Algine", titre: "Le soin complet des algues brunes", photo: "https://elkhabskincare.github.io/elkhab-site/actif-algine.png",
        texte: "Extraite des algues brunes, l'algine est un polysaccharide marin (une longue chaîne de sucres naturels issue de l'océan) qui forme à la surface de la peau un voile souple et respirant. Ce voile retient l'eau pour une hydratation durable et exerce un léger effet tenseur qui raffermit visiblement les traits. Apaisante, elle accompagne la réparation de la peau fragilisée et aide à la purifier en captant l'excès de sébum et les impuretés." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Matin et/ou soir", soin: "lumibloom-niac-5", texte: "Sur peau propre, appliquez une pression de gel : frais et léger, il fond instantanément et laisse la peau lisse, sans effet collant." },
        { moment: "Matin et/ou soir", titre: "Crème Luminescence", texte: "Poursuivez avec Luminescence Jour le matin, ou Luminescence Nuit le soir, pour une routine Bloom complète. Sur les peaux mixtes à grasses, Lumi-Bloom Niacinamide 5 peut remplacer la crème." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Une texture gel fraîche et légère qui fond instantanément sur la peau. Pensée pour rééquilibrer les peaux sujettes aux imperfections, aux brillances ou aux irrégularités, sa formule révèle progressivement un teint plus uniforme, une peau plus lisse et naturellement lumineuse." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Parce qu'une peau équilibrée est une peau qui rayonne naturellement. Lumi-Bloom Niacinamide 5 associe 5% de niacinamide à un extrait de Ginkgo Biloba et à l'algine pour améliorer visiblement la qualité de la peau sans compromettre son confort." },
      { titre: "Bénéfices clés",
        liste: [
          "Unifie visiblement le teint et améliore son homogénéité",
          "Atténue l'apparence des taches pigmentaires",
          "Affine visiblement les pores et lisse le grain de peau",
          "Aide à équilibrer les peaux mixtes à grasses",
          "Renforce la barrière cutanée",
          "Hydrate sans effet collant",
          "Révèle un éclat naturel durable"
        ] },
      { titre: "Pensé pour",
        liste: [
          "Les peaux mixtes à grasses",
          "Les peaux sujettes aux pores dilatés et aux irrégularités",
          "Les peaux déshydratées ou en manque d'équilibre",
          "Les peaux souhaitant atténuer l'apparence des taches pigmentaires",
          "Tous les types de peau, y compris les plus sensibles"
        ] },
      { titre: "Texture & sensorialité",
        texte: "Un gel frais, léger et non collant qui pénètre rapidement. Il laisse la peau douce, confortable, visiblement plus lisse et parfaitement équilibrée, sans fini gras." },
      { titre: "Engagement ELKHA.B",
        liste: [
          "99% d'ingrédients d'origine naturelle",
          "Niacinamide dosée à 5% pour une efficacité maîtrisée et une haute tolérance",
          "Formule concentrée, pensée pour durer"
        ] }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT (avec sélecteur de teintes automatique)    │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "lumiveil-cc-cream",
      nom: "Lumi-Veil CC Cream SPF 30",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "L'alliance de Lumi-Bloom Niacinamide 5 et de Lumi-Veil CC Cream SPF 30 révèle un teint plus uniforme, des pores visiblement estompés et une peau naturellement lumineuse.\nLe gel perfecteur prépare la peau, tandis que Lumi-Veil unifie, protège et sublime l'éclat pour un effet glow frais et naturel, sans effet gras.",
      prix: "26,90€"
      // Les teintes et leurs identifiants sont repris automatiquement de la fiche Lumi-Veil CC Cream
    }
  },

  // =====================================================================
  // LUMI-BLOOM ARBUTIN (nouveau soin — octobre 2026)
  // =====================================================================
  "lumibloom-arbutin": {
    nom: "Lumi-Bloom Arbutin",
    sousTitre: "Alpha-arbutine · Bidens pilosa · Vitamine C",
    details: ["30 ml", "Vegan"],
    note: "une pression suffit",
    prix: "29,90€",
    variantId: "60077870678361",
    inci: "lumi-bloom-arbutin",
    avis: "Lumi-Bloom Arbutin",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE  — Lumi-Bloom Arbutin                 │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-arbutin.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-arbutin-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-arbutin-2.png",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/TEXTURE.png?v=1792649763",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/VISAGE.png?v=1792649764"
      ]
    },
    actifsCles: [
      { nom: "Alpha-arbutine", titre: "L'anti-taches qui respecte la peau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-alpha-arbutine.png",
        texte: "Molécule inspirée de l'arbutine, présente à l'état naturel dans les feuilles de busserole, l'alpha-arbutine freine la tyrosinase, l'enzyme qui déclenche la production de mélanine. Les taches brunes et les marques pigmentaires s'estompent progressivement, pour un teint plus uniforme, sans agresser la peau." },
      { nom: "Bidens pilosa", titre: "Le lissant végétal des peaux sensibles", photo: "https://elkhabskincare.github.io/elkhab-site/actif-bidens-pilosa.png",
        texte: "Riche en flavonoïdes, des antioxydants végétaux, son extrait agit comme une alternative au rétinol. Il soutient le renouvellement cellulaire pour lisser les ridules et affiner le grain de peau, tout en respectant les peaux sensibles." },
      { nom: "Vitamine C", titre: "La lumière du teint", photo: "https://elkhabskincare.github.io/elkhab-site/actif-vitamine-c.png",
        texte: "Sous une forme stable, liée à un acide gras, cette vitamine C antioxydante protège la peau du stress oxydatif (l'usure invisible que les UV et la pollution font subir à la peau) et soutient l'action de l'alpha-arbutine. Elle ravive l'éclat du teint." },
      { nom: "Acide hyaluronique", titre: "L'hydratation à chaque niveau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-acide-hyaluronique.png",
        texte: "Associé en plusieurs poids moléculaires pour une hydratation intense et durable. Chaque poids agit à son niveau, en surface comme au cœur de l'épiderme, pour repulper la peau et lisser les ridules de déshydratation." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Le matin", soin: "gelee-lumibloom", texte: "Sur peau propre, appliquez quelques gouttes de Gelée Lumi-Bloom pour préparer la peau." },
        { moment: "Le matin", soin: "lumibloom-arbutin", texte: "Appliquez Lumi-Bloom Arbutin sur le visage, en insistant sur les zones présentant des irrégularités pigmentaires, sans frotter." },
        { moment: "Le matin", soin: "luminescence-jour", texte: "Poursuivez avec Luminescence Jour pour hydrater la peau tout au long de la journée." },
        { moment: "Le matin", soin: "radiance-protect", texte: "Terminez toujours par Radiance Protect SPF 50 : sans protection solaire, les taches reviennent plus vite." },
        { moment: "Le soir", soin: "luminescence-nuit", texte: "Appliquez Lumi-Bloom Arbutin sur peau propre et sèche, puis poursuivez avec Luminescence Nuit." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Et si votre teint retrouvait toute sa lumière ? Lumi-Bloom Arbutin transforme le soin des taches pigmentaires en un véritable rituel de beauté. Sa texture légère et enveloppante glisse délicatement sur la peau, lui apportant hydratation, douceur et confort.\nAu fil des applications, les irrégularités pigmentaires paraissent moins visibles, le teint semble plus homogène et la peau révèle un éclat naturel." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Parce qu'un teint uniforme ne devrait pas se faire au détriment du confort de votre peau. Lumi-Bloom Arbutin associe l'alpha-arbutine, reconnue pour son action sur l'apparence des taches pigmentaires, à des ingrédients hydratants et nourrissants. Une approche complète qui cible les irrégularités du teint tout en prenant soin de la souplesse et de l'hydratation de la peau." },
      { titre: "Bénéfices clés",
        liste: [
          "Taches visiblement atténuées : l'alpha-arbutine aide à réduire progressivement l'apparence des taches brunes et des irrégularités pigmentaires",
          "Teint plus uniforme : contribue à améliorer l'homogénéité du teint pour une peau visiblement plus harmonieuse",
          "Éclat retrouvé : aide à révéler une peau plus lumineuse et à réduire l'aspect terne du teint",
          "Hydratation & souplesse : le PCA de sodium, la glycérine et l'acide hyaluronique contribuent à maintenir l'hydratation cutanée",
          "Confort nourrissant : les huiles végétales et le beurre de murumuru apportent douceur et souplesse à la peau"
        ] },
      { titre: "Pensé pour",
        liste: [
          "Les peaux présentant des taches brunes, des marques pigmentaires ou un teint irrégulier",
          "Celles et ceux qui souhaitent cibler l'apparence des taches liées notamment au soleil ou aux anciennes imperfections, tout en conservant une routine hydratante",
          "Tous les types de peau recherchant un soin correcteur de teint"
        ] },
      { titre: "Texture & sensorialité",
        texte: "Une texture sérum légère, douce et confortable, qui s'étale facilement sur la peau. Son parfum révèle des notes boisées de vétiver et de cèdre, une touche d'agrumes, sur un fond d'amande douce et de vanille. Une expérience sensorielle délicate qui accompagne chaque application." },
      { titre: "Engagement ELKHA.B",
        liste: [
          "100% d'ingrédients d'origine naturelle",
          "23% d'ingrédients issus de l'agriculture biologique",
          "Chez ELKHA.B, nous mettons la douceur au cœur des actifs : Lumi-Bloom Arbutin accompagne votre peau vers un teint visiblement plus uniforme et lumineux, sans jamais négliger son confort"
        ] }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "lumibloom-niac-5",
      nom: "Lumi-Bloom Niacinamide 5",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Le duo Lumi-Bloom.\nLumi-Bloom Arbutin atténue l'apparence des taches et unifie le teint, tandis que Lumi-Bloom Niacinamide 5 affine le grain de peau et aide à estomper les marques d'imperfections.",
      prix: "34,90€",
      variantId: "59324243411289"
    }
  },

  // =====================================================================
  // MILKY BLOOM (nouveau soin — octobre 2026)
  // =====================================================================
  "milky-bloom": {
    nom: "Milky Bloom",
    sousTitre: "Nettoyant huile-en-lait\nMûre arctique · Argousier",
    details: ["150 ml", "Vegan"],
    note: "une noisette suffit",
    prix: "29,90€",
    variantId: "60079562817881",
    inci: "milky-bloom",
    avis: "Milky Bloom",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE  — Milky Bloom                        │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-milky-bloom.png",   // 📷 petite photo (routines, accord parfait) : flacon cadré comme les autres soins
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-milky-bloom-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-milky-bloom-2.png",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/TEXTURE_c46dc4f1-9601-4c60-a383-a2347b777549.png?v=1792660545"
      ]
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🧪  LES ACTIFS (mini-vignettes au-dessus du bouton panier)       │
    // └─────────────────────────────────────────────────────────────────┘
    actifsCles: [
      { nom: "Mûre arctique", titre: "Le trésor des terres nordiques", photo: "https://elkhabskincare.github.io/elkhab-site/actif-mure-arctique.png",
        texte: "Aussi appelée plaquebière, la mûre arctique est une baie rare qui pousse dans les tourbières du Grand Nord. Elle contient plus de vitamine C que l'orange. Son extrait issu de l'agriculture biologique aide à protéger la peau des agressions du quotidien et révèle l'éclat du teint dès le nettoyage." },
      { nom: "Argousier", titre: "Le superfruit qui nourrit la peau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-argousier.png",
        texte: "Petite baie orangée gorgée de vitamines, d'acides gras essentiels et de caroténoïdes (des pigments naturels orangés qui aident la peau à se régénérer), l'argousier est reconnu pour ses vertus nourrissantes et réconfortantes. Son extrait bio aide la peau à préserver sa souplesse et son confort, pour qu'elle ne tiraille pas après le rinçage." },
      { nom: "Camomille", titre: "L'apaisement des peaux sensibles", photo: "https://elkhabskincare.github.io/elkhab-site/actif-camomille.png",
        texte: "Fleur emblématique des soins pour peaux délicates, la camomille est connue pour ses propriétés apaisantes. Son extrait issu de l'agriculture biologique aide à calmer les sensations d'inconfort pendant le démaquillage, même sur les peaux les plus réactives." },
      { nom: "Vitamine E", titre: "Le bouclier antioxydant", photo: "https://elkhabskincare.github.io/elkhab-site/actif-vitamine-e.png",
        texte: "Antioxydant de référence en cosmétique, la vitamine E aide à protéger la peau du stress oxydatif (l'usure invisible que les UV et la pollution font subir à la peau). Elle participe au maintien de la barrière cutanée et laisse la peau douce et souple après le nettoyage." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Le matin", soin: "milky-bloom", texte: "Appliquez une noisette de Milky Bloom sur peau sèche ou humide, massez délicatement, puis rincez." },
        { moment: "Le matin", soin: "luminescence-jour", texte: "Poursuivez avec Gelée Lumi-Bloom, puis Luminescence Jour." },
        { moment: "Le matin", soin: "radiance-protect", texte: "Terminez par Radiance Protect SPF 50." },
        { moment: "Le soir", soin: "milky-bloom", texte: "Sur peau sèche, massez délicatement une noisette de Milky Bloom sur le visage pour dissoudre le maquillage et les impuretés. Humidifiez vos mains et continuez à masser : l'huile se transforme en lait. Rincez abondamment à l'eau. Évitez le contact direct avec les yeux." },
        { moment: "Le soir", soin: "gelee-lumibloom", texte: "Poursuivez avec Gelée Lumi-Bloom pour apaiser et préparer la peau." },
        { moment: "Le soir", soin: "luminescence-nuit", texte: "Terminez par Luminescence Nuit." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Et si le démaquillage devenait le plus doux moment de votre rituel ? Sur peau sèche, Milky Bloom fond sous vos doigts et dissout le maquillage, même le plus épais, et les impuretés de la journée. Au contact de l'eau, l'huile se transforme en un lait soyeux qui se rince en un geste.\nLa peau est nette, douce et nourrie, sans tiraillement ni sensation de film. Le teint paraît frais et reposé : votre peau est prête à recevoir vos soins Bloom." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Parce que les peaux sensibles méritent un nettoyage qui les respecte vraiment. Milky Bloom ne contient aucun agent moussant : il nettoie grâce à des huiles végétales et des émulsifiants d'origine naturelle, parmi les plus doux. Testé sous contrôle dermatologique, il convient aux peaux sensibles et délicates.\nLa camomille, l'argousier et la plaquebière, issus de l'agriculture biologique, nourrissent et réconfortent la peau pendant le nettoyage. Un geste tout en douceur, qui laisse la peau souple et lumineuse." },
      { titre: "Bénéfices clés",
        liste: [
          "Démaquillage complet : dissout le maquillage, même le plus épais, et les impuretés, en un seul geste",
          "Douceur absolue : sans agent moussant, testé sous contrôle dermatologique, il convient aux peaux sensibles",
          "Peau nourrie : les huiles végétales et les extraits de camomille, d'argousier et de plaquebière laissent la peau douce et confortable",
          "Hydratation préservée : nettoie sans déshydrater, la peau ne tiraille pas après le rinçage",
          "Teint frais : la peau est nette et fraîche, prête à révéler son éclat"
        ] },
      { titre: "Pensé pour",
        liste: [
          "Les peaux sensibles, sèches et délicates, qui tiraillent après le nettoyage",
          "Se démaquiller en douceur, même avec un maquillage épais, et le double nettoyage du soir",
          "Pour les peaux mixtes à grasses, découvrez Radiance Cleanser, notre gel nettoyant"
        ] },
      { titre: "Texture & sensorialité",
        texte: "Un gel huileux rosé, légèrement nacré, qui se transforme en lait soyeux au contact de l'eau. Son parfum délicat associe des fleurs blanches et une touche de jasmin à un bois de santal crémeux, sur un fond doux, poudré et légèrement vert." },
      { titre: "Engagement ELKHA.B",
        liste: [
          "100% d'ingrédients d'origine naturelle",
          "39% d'ingrédients issus de l'agriculture biologique",
          "Testé sous contrôle dermatologique",
          "Chez ELKHA.B, nous mettons la douceur au cœur des actifs : Milky Bloom réinvente le démaquillage des peaux sensibles, efficace, nourrissant, et d'une douceur absolue"
        ] }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "gelee-lumibloom",
      nom: "Gelée Lumi-Bloom",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Le duo douceur.\nMilky Bloom démaquille et nourrit la peau sans jamais la déshydrater, tandis que Gelée Lumi-Bloom apaise, hydrate et prépare la peau à recevoir ses soins.",
      prix: "28,90€",
      variantId: "59324234891609"
    }
  },

  // =====================================================================
  // LUMI-PURE (nouveau soin — octobre 2026)
  // =====================================================================
  "lumi-pure": {
    nom: "Lumi-Pure",
    sousTitre: "Masque purifiant séborégulateur\nArgiles · Charbon végétal",
    details: ["90 ml", "Vegan"],
    note: "une à deux fois par semaine",
    prix: "29,90€",
    variantId: "60254749819225",
    inci: "lumi-pure",
    avis: "Lumi-Pure",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE  — Lumi-Pure                          │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumi-pure.png",   // 📷 petite photo (routines, accord parfait) : le pot seul
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumi-pure-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumi-pure-2.png",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/TEXTURE_d637d80b-e15b-40f3-92b5-0aaf6cf4ec6e.png?v=1793208600",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/VISAGE_558a59d1-b12f-48c9-987f-19808cd3a870.png?v=1793208601"
      ]
    },
    actifsCles: [
      { nom: "Aloe vera", titre: "L'apaisement à l'état pur", photo: "https://elkhabskincare.github.io/elkhab-site/actif-aloe-vera.png",
        texte: "Premier ingrédient de la formule, riche en polysaccharides (de longues chaînes de sucres naturels qui retiennent l'eau comme une éponge), le jus d'aloe vera bio hydrate et apaise la peau pendant la pose du masque. Elle est purifiée, mais reste fraîche et confortable." },
      { nom: "Argile blanche", titre: "La pureté minérale", photo: "https://elkhabskincare.github.io/elkhab-site/actif-argile-blanche.png",
        texte: "Argile la plus douce, le kaolin absorbe l'excès de sébum et capte les impuretés qui encombrent les pores, sans dessécher la peau. Le grain de peau est visiblement affiné, le teint plus net." },
      { nom: "Charbon végétal", titre: "L'aimant à impuretés", photo: "https://elkhabskincare.github.io/elkhab-site/actif-charbon-vegetal.png",
        texte: "Grâce à sa structure très poreuse, le charbon végétal attire et retient les impuretés, la pollution et l'excès de sébum, comme un aimant. Il aide à désincruster les points noirs pour une peau nette et matifiée." },
      { nom: "Sodium PCA", titre: "La réserve d'eau de la peau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-sodium-pca.png",
        texte: "Le Sodium PCA est une molécule naturellement fabriquée par la peau. Véritable aimant à eau, il capte l'humidité et la garde dans la couche la plus superficielle de l'épiderme. La peau est purifiée, sans jamais être desséchée." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Le soir, une à deux fois par semaine", soin: "radiance-cleanser", texte: "Nettoyez votre peau avec Radiance Cleanser, puis séchez-la en tamponnant." },
        { moment: "Le soir, une à deux fois par semaine", soin: "lumi-pure", texte: "Appliquez Lumi-Pure en couche uniforme sur une peau propre, en évitant le contour des yeux et des lèvres. Laissez poser 5 à 10 minutes, puis rincez abondamment. Une légère rougeur peut apparaître juste après, elle disparaît rapidement." },
        { moment: "Le soir, une à deux fois par semaine", soin: "lumibloom-niac-5", texte: "Poursuivez avec Lumi-Bloom Niacinamide 5 pour resserrer les pores et réguler le sébum." },
        { moment: "Le soir, une à deux fois par semaine", soin: "luminescence-nuit", texte: "Terminez par Luminescence Nuit." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Et si vous offriez à votre peau une vraie parenthèse de pureté ? Lumi-Pure associe un mélange d'argiles purifiantes au charbon végétal et à des extraits botaniques soigneusement sélectionnés. Il absorbe l'excès de sébum, aide à désincruster les pores et débarrasse la peau des impuretés accumulées. En 5 à 10 minutes, une à deux fois par semaine, votre peau retrouve fraîcheur et netteté, avec un grain visiblement plus fin." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Parce qu'une peau nette commence par une purification ciblée. Lumi-Pure s'adresse aux peaux sujettes aux brillances, aux pores encombrés et aux points noirs. Il associe le pouvoir absorbant du kaolin et de la montmorillonite à l'hydratation du jus d'aloe vera bio et de la glycérine : la peau est purifiée, mais reste fraîche et confortable, prête à recevoir la suite de votre rituel." },
      { titre: "Bénéfices clés",
        liste: [
          "Purifie en profondeur : aide à éliminer les impuretés et l'excès de sébum",
          "Affine l'apparence des pores : le grain de peau est visiblement plus net",
          "Cible les points noirs : accompagne la purification des zones aux pores obstrués",
          "Réduit les brillances : absorbe l'excès de sébum pour un fini plus mat",
          "Revitalise la peau : une sensation de fraîcheur après le rinçage"
        ] },
      { titre: "Pensé pour",
        liste: [
          "Les peaux mixtes à grasses, sujettes à l'excès de sébum et aux brillances",
          "Les points noirs, les pores obstrués et le grain de peau irrégulier",
          "Les impuretés accumulées au quotidien",
          "Peut convenir aux peaux sensibles, selon leur degré de sensibilité. Pour affiner le grain de peau au quotidien, découvrez aussi Lumi-Bloom Niacinamide 5"
        ] },
      { titre: "Texture & sensorialité",
        texte: "Une texture de masque à l'argile, enveloppante et facile à répartir. Son parfum discret, aux nuances naturellement argileuses, privilégie une expérience sobre et authentique. La présence d'ingrédients naturels peut entraîner une légère séparation des phases, sans altérer la qualité du soin." },
      { titre: "Engagement ELKHA.B",
        liste: [
          "100% d'ingrédients d'origine naturelle",
          "16% d'ingrédients issus de l'agriculture biologique",
          "Sans allergènes",
          "Chez ELKHA.B, nous mettons la douceur au cœur des actifs : Lumi-Pure purifie la peau en profondeur, sans jamais la priver de son confort"
        ] }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "lumibloom-niac-5",
      nom: "Lumi-Bloom Niacinamide 5",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Le duo peau nette.\nLumi-Pure désincruste les pores et absorbe l'excès de sébum une à deux fois par semaine, tandis que Lumi-Bloom Niacinamide 5 régule la brillance et affine le grain de peau, jour après jour.",
      prix: "34,90€",
      variantId: "59324243411289"
    }
  },

  // =====================================================================
  // RADIANCE CLEANSER (nouveau soin — octobre 2026)
  // =====================================================================
  "radiance-cleanser": {
    nom: "Radiance Cleanser",
    sousTitre: "Gel nettoyant éclat\nAloe vera · Mûre",
    details: ["145 ml", "Vegan"],
    note: "une noisette suffit",
    prix: "24,90€",
    variantId: "60079861465433",
    inci: "radiance-cleanser",
    avis: "Radiance Cleanser",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE  — Radiance Cleanser                  │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-radiance-cleanser.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-cleanser-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-cleanser-2.png",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/TEXTURE_c209338b-01b0-4427-b4a1-6d2453144ddf.png?v=1792660763",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/VISAGE_RADIANCE_CLEANSER.png?v=1792660603"
      ]
    },
    actifsCles: [
      { nom: "Aloe vera", titre: "L'apaisement à l'état pur", photo: "https://elkhabskincare.github.io/elkhab-site/actif-aloe-vera.png",
        texte: "Premier ingrédient de la formule, riche en polysaccharides (de longues chaînes de sucres naturels qui retiennent l'eau comme une éponge), le jus d'aloe vera forme le cœur hydratant du gel. Il apaise la peau pendant le nettoyage et préserve son confort, pour qu'elle ne tiraille pas après le rinçage." },
      { nom: "Extrait de mûre", titre: "L'éclat uniforme de la mûre", photo: "https://elkhabskincare.github.io/elkhab-site/actif-mure.png",
        texte: "La mûre est riche en acide ellagique, une molécule qui freine la tyrosinase, l'enzyme à l'origine des taches. Dès le nettoyage, elle aide le teint à rester uniforme et lumineux." },
      { nom: "Sodium PCA", titre: "La réserve d'eau de la peau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-sodium-pca.png",
        texte: "Le Sodium PCA est une molécule naturellement fabriquée par la peau. Véritable aimant à eau, il capte l'humidité et la garde dans la couche la plus superficielle de l'épiderme. La peau est nette, sans jamais être desséchée." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Le matin", soin: "radiance-cleanser", texte: "Faites mousser une noisette de Radiance Cleanser entre vos mains humides, appliquez sur le visage et massez délicatement en mouvements circulaires. Rincez abondamment à l'eau. Évitez le contact avec les yeux." },
        { moment: "Le matin", soin: "luminescence-jour", texte: "Poursuivez avec Gelée Lumi-Bloom, puis Luminescence Jour." },
        { moment: "Le matin", soin: "radiance-protect", texte: "Terminez par Radiance Protect SPF 50." },
        { moment: "Le soir", soin: "radiance-cleanser", texte: "Nettoyez votre peau avec Radiance Cleanser, de la même façon que le matin." },
        { moment: "Le soir", soin: "gelee-lumibloom", texte: "Poursuivez avec Gelée Lumi-Bloom pour préparer la peau." },
        { moment: "Le soir", soin: "luminescence-nuit", texte: "Terminez par Luminescence Nuit." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Et si votre éclat commençait dès le nettoyage ? Sur les peaux mixtes à grasses, l'excès de sébum fait briller la peau et ternit le teint au fil de la journée. Radiance Cleanser le dissout en douceur, avec les impuretés et les traces de maquillage, dans une mousse légère et fraîche.\nAprès le rinçage, la peau est nette, débarrassée de l'excès de sébum, et reste confortable, sans jamais tirailler. Le teint paraît aussitôt plus frais, revitalisé et lumineux : la première étape de votre rituel Bloom." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Parce qu'une peau grasse a besoin d'être purifiée, pas agressée. Radiance Cleanser associe des agents lavants d'origine naturelle, parmi les plus doux, à un cœur hydratant de jus d'aloe vera, de glycérine et de Sodium PCA. Il élimine l'excès de sébum et tout ce qui ternit l'éclat, sans décaper la peau ni obstruer les pores. Parce qu'une peau grasse purifiée en douceur reste confortable et équilibrée.\nEnrichi en extrait de mûre et en plantes issues de l'agriculture biologique, il révèle un teint frais et revitalisé, matin et soir." },
      { titre: "Bénéfices clés",
        liste: [
          "Éclat révélé : rafraîchit et revitalise le teint pour une peau visiblement plus lumineuse dès le premier geste",
          "Excès de sébum éliminé : débarrasse la peau du sébum en excès, des impuretés et des résidus de maquillage qui ternissent le teint et font briller la peau",
          "Hydratation préservée : le jus d'aloe vera, la glycérine et le Sodium PCA aident à maintenir l'équilibre hydrique de la peau",
          "Pores respectés : nettoie en profondeur sans obstruer les pores",
          "Confort après rinçage : la peau reste douce et confortable, sans sensation de tiraillement"
        ] },
      { titre: "Pensé pour",
        liste: [
          "Les peaux mixtes à grasses, sujettes à l'excès de sébum, aux brillances et aux pores visibles",
          "Celles et ceux qui veulent retrouver, matin et soir, une peau parfaitement nette et un teint frais et lumineux, sans dessécher la peau",
          "Convient aussi aux peaux normales et sèches",
          "Pour les peaux sensibles, découvrez Milky Bloom, notre nettoyant huile-en-lait démaquillant"
        ] },
      { titre: "Texture & sensorialité",
        texte: "Un gel fluide et frais qui se transforme en une mousse légère au contact de l'eau. Il se rince facilement et laisse la peau propre, souple et rafraîchie, avec un parfum léger. Sa formule d'origine naturelle peut présenter une légère séparation : c'est tout à fait normal." },
      { titre: "Engagement ELKHA.B",
        liste: [
          "98% d'ingrédients d'origine naturelle",
          "10% d'ingrédients issus de l'agriculture biologique",
          "Chez ELKHA.B, nous mettons la douceur au cœur des actifs : Radiance Cleanser prouve qu'un nettoyage efficace peut révéler l'éclat de la peau tout en respectant son équilibre"
        ] }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "lumibloom-niac-5",
      nom: "Lumi-Bloom Niacinamide 5",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Le duo peau nette et lumineuse.\nRadiance Cleanser purifie la peau en douceur et révèle l'éclat du teint, tandis que Lumi-Bloom Niacinamide 5 affine visiblement les pores et aide à équilibrer les peaux mixtes à grasses.",
      prix: "34,90€",
      variantId: "59324243411289"
    }
  },

  // =====================================================================
  // LUMINESCENCE NUIT
  // =====================================================================
  // ─────────────────────────────────────────────────────────────────
  // LUMINESCENCE BOOST (nouveau soin — octobre 2026)
  // ─────────────────────────────────────────────────────────────────
  "luminescence-boost": {
    nom: "Luminescence Boost",
    sousTitre: "Cresson · Sureau · Acide hyaluronique",
    details: ["30 ml", "Vegan"],
    note: "une pression suffit",
    prix: "31,90€",
    variantId: "60291035627865",
    inci: "luminescence-boost",
    avis: "Luminescence Boost",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE  — Luminescence Boost                 │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-luminescence-boost.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-luminescence-boost-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-luminescence-boost-2.png",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/Swoosh_cremeux_blanc_nacre.png?v=1793974858"
      ]
    },
    actifsCles: [
      { nom: "Cresson", titre: "Le réveil de la fermeté", photo: "https://elkhabskincare.github.io/elkhab-site/actif-cresson.png",
        texte: "Riche en vitamines, en minéraux et en antioxydants, l'extrait de cresson aide à préserver la fermeté de la peau. Il améliore visiblement sa tonicité et atténue l'apparence des ridules, pour une peau plus lisse et rebondie." },
      { nom: "Sureau", titre: "Le bouclier pourpre des baies noires", photo: "https://elkhabskincare.github.io/elkhab-site/actif-sureau.png",
        texte: "Parmi les baies les plus riches en anthocyanes (les pigments qui donnent à la baie sa couleur violet profond), le sureau renferme aussi de la rutine, un flavonoïde (un pigment végétal protecteur) qui renforce les petits vaisseaux. La peau paraît plus tonique et le teint plus frais." },
      { nom: "Acide hyaluronique", titre: "L'hydratation à chaque niveau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-acide-hyaluronique.png",
        texte: "Associé en plusieurs poids moléculaires pour une hydratation intense et durable. Chaque poids agit à son niveau, en surface comme au cœur de l'épiderme, pour repulper la peau et lisser les ridules de déshydratation." },
      { nom: "Sodium PCA", titre: "La réserve d'eau de la peau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-sodium-pca.png",
        texte: "Le Sodium PCA est une molécule naturellement fabriquée par la peau. Véritable aimant à eau, il capte l'humidité et la garde dans la couche la plus superficielle de l'épiderme. La peau reste ainsi hydratée plus longtemps." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Matin et soir", soin: "luminescence-boost", texte: "Sur peau propre, appliquez une pression de Luminescence Boost sur le visage et le cou, en remontant du bas vers le haut. Sa texture légère pénètre en quelques secondes." },
        { moment: "Le matin", soin: "luminescence-jour", texte: "Le matin, poursuivez avec Luminescence Jour, puis terminez par Radiance Protect SPF 50." },
        { moment: "Le soir", soin: "luminescence-nuit", texte: "Le soir, scellez avec Luminescence Nuit : sa texture riche prolonge l'action du sérum toute la nuit, pour une peau plus ferme et rebondie au réveil." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Retrouvez une peau visiblement plus ferme, plus lisse et pleine de rebond. Luminescence Boost associe des actifs hydratants et des extraits végétaux pour accompagner la peau face aux premiers signes de perte de fermeté. Sa formule aide à améliorer la tonicité cutanée, à lisser l'apparence des ridules et à préserver la souplesse de la peau, jour après jour." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Parce qu'il conjugue fermeté, hydratation et confort en un seul geste. Les extraits de cresson et de sureau accompagnent la peau dans sa quête de tonicité, tandis que l'acide hyaluronique et le Sodium PCA maintiennent son hydratation. Utilisé avant Luminescence Nuit, il prépare la peau à recevoir toute la richesse de la crème." },
      { titre: "Bénéfices clés",
        liste: [
          "Fermeté & tonicité : une peau d'apparence plus ferme et plus tonique",
          "Rides & ridules : leur apparence est atténuée, la peau paraît plus lisse",
          "Hydratation : la peau reste hydratée et confortable",
          "Souplesse & rebond : une peau plus souple et visiblement rebondie",
          "Éclat & vitalité : un teint frais et revitalisé"
        ] },
      { titre: "Pensé pour",
        liste: [
          "Les peaux qui souhaitent préserver leur fermeté",
          "Les peaux qui montrent une perte de tonicité, des ridules ou un manque de souplesse",
          "Celles et ceux qui cherchent un soin ciblé fermeté, sans renoncer à l'hydratation, en particulier les peaux sèches et matures"
        ] },
      { titre: "Texture & sensorialité",
        texte: "Une texture légère et fondante, absorbée rapidement, qui laisse une agréable sensation de fraîcheur. Son parfum dévoile des notes poudrées d'iris, nuancées de violette, sur un fond musqué et boisé." },
      { titre: "Engagement ELKHA.B",
        liste: [
          "100 % d'ingrédients d'origine naturelle, dont 23 % issus de l'agriculture biologique",
          "Certifié COSMOS NATURAL par ECOCERT",
          "Formule végane, développée selon les principes de la chimie verte"
        ] }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "luminescence-nuit",
      nom: "Luminescence Nuit",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Le duo de nuit de la gamme Bloom.\nLuminescence Boost apporte les actifs fermeté, Luminescence Nuit nourrit et scelle l'hydratation : au réveil, la peau paraît plus ferme, plus souple et reposée.",
      prix: "34,90€",
      variantId: "59324229943641"
    }
  },
  "luminescence-nuit": {
    nom: "Luminescence Nuit",
    sousTitre: "Plancton marin · Soutien du collagène",
    details: ["50 ml", "Vegan"],
    note: "une pression suffit",
    prix: "34,90€",
    variantId: "59324229943641",
    inci: "luminescence-nuit",
    avis: "Luminescence Nuit",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE  — Luminescence Nuit             │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-luminescence-nuit.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",   // photos et vidéos de texture (.mp4), dans l'ordre du défilement
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-luminescence-nuit-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-luminescence-nuit-2.png",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/TEXTURE_LUMI_NUIT.png?v=1792581442",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/file_00000000cb60824390f842b82871e67a.png?v=1792579944"
      ]
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🧪  LES ACTIFS (mini-vignettes au-dessus du bouton panier)       │
    // └─────────────────────────────────────────────────────────────────┘
    actifsCles: [
      { nom: "Plancton marin", titre: "Le soutien marin du collagène", photo: "https://elkhabskincare.github.io/elkhab-site/actif-algues-marines.png",
        texte: "Issu d'un ferment marin et associé à un extrait d'algues, il accompagne la production naturelle de collagène pendant la nuit, au moment où la peau se régénère. Au réveil, elle paraît plus ferme et repulpée." },
      { nom: "Beurre de cacao", titre: "Le cocon nourrissant de la nuit", photo: "https://elkhabskincare.github.io/elkhab-site/actif-beurre-de-cacao.png",
        texte: "Riche en acides gras et en antioxydants naturels, il enveloppe la peau d'un voile protecteur qui la nourrit intensément et la préserve du dessèchement pendant la nuit." },
      { nom: "Beurre de karité", titre: "Le beurre réparateur des peaux sèches", photo: "https://elkhabskincare.github.io/elkhab-site/actif-beurre-de-karite.png",
        texte: "Concentré en acides gras et en insaponifiables (la part la plus précieuse du beurre, qui protège et répare la peau), il assouplit la peau, renforce son élasticité et apaise les sensations de tiraillement." },
      { nom: "Aloe vera", titre: "L'apaisement à l'état pur", photo: "https://elkhabskincare.github.io/elkhab-site/actif-aloe-vera.png",
        texte: "Premier ingrédient de la formule, riche en polysaccharides (de longues chaînes de sucres naturels qui retiennent l'eau comme une éponge), le jus d'aloe vera hydrate, apaise les sensations d'inconfort et aide à renforcer la barrière cutanée." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Le soir", titre: "Votre sérum Bloom", texte: "Sur peau propre, appliquez Radiance C Serum ou Lumi-Bloom Niacinamide 5, selon les besoins de votre peau." },
        { moment: "Le soir", soin: "luminescence-nuit", texte: "Réchauffez une pression entre vos mains, puis enveloppez le visage de gestes lents. Laissez ses notes de nénuphar, de jasmin blanc et de vanille accompagner votre moment du soir." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "La nuit est le moment où la peau se régénère naturellement. Luminescence Nuit l'accompagne dans ce précieux instant en l'enveloppant d'une texture riche, fondante et réconfortante. Au réveil, la peau paraît plus ferme, plus souple, visiblement rebondie et parfaitement reposée." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Parce que les plus beaux résultats s'obtiennent souvent pendant le sommeil. Luminescence Nuit associe un extrait innovant de plancton marin, qui soutient le collagène de la peau, à des actifs nourrissants comme le beurre de cacao, le beurre de karité, l'aloe vera et le Sodium PCA." },
      { titre: "Bénéfices clés",
        liste: [
          "Nourrit intensément la peau pendant la nuit",
          "Améliore visiblement la fermeté et la souplesse cutanée",
          "Repulpe les traits et améliore le rebond de la peau",
          "Atténue l'apparence des ridules",
          "Préserve durablement l'hydratation et le confort cutané",
          "Réveille une peau plus douce, plus ferme et naturellement lumineuse"
        ] },
      { titre: "Pensé pour",
        liste: [
          "Les peaux en perte de fermeté",
          "Les peaux sèches ou déshydratées",
          "Les peaux souhaitant préserver leur capital jeunesse",
          "Les peaux recherchant confort, nutrition et rebond au réveil"
        ] },
      { titre: "Texture & sensorialité",
        texte: "Une texture riche, fondante et enveloppante qui pénètre confortablement sans laisser de fini gras. Son délicat parfum aux notes de nénuphar, de jasmin blanc, de vanille et d'une subtile touche de menthe poivrée transforme chaque application en un véritable rituel du soir." },
      { titre: "Engagement ELKHA.B",
        liste: [
          "99% d'ingrédients d'origine naturelle",
          "Formule enrichie en plancton marin, beurre de cacao et beurre de karité",
          "Formule concentrée, pensée pour durer"
        ] }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "luminescence-boost",
      nom: "Luminescence Boost",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Le duo de nuit de la gamme Bloom.\nAppliqué juste avant, Luminescence Boost apporte ses actifs fermeté, puis Luminescence Nuit nourrit et scelle l'hydratation : au réveil, la peau paraît plus ferme, plus souple et reposée.",
      prix: "31,90€",
      variantId: "60291035627865"
    }
  },

  // =====================================================================
  // RITUEL LUMINESCENCE (Jour & Nuit)
  // =====================================================================
  "rituel-luminescence": {
    nom: "Rituel Luminescence",
    sousTitre: "Acide hyaluronique · Plancton marin",
    details: ["Jour & Nuit", "2 × 50 ml", "Vegan"],
    note: "une pression suffit",
    prix: "67,90€",
    variantId: "60945532780889",
    inci: "rituel-luminescence",
    avis: "Rituel Luminescence",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE  — Rituel Luminescence           │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-rituel-luminescence.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",   // photos et vidéos de texture (.mp4), dans l'ordre du défilement
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-rituel-luminescence-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-rituel-luminescence-2.png"
      ]
    },
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES                                         │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      titreSoins: "Vos deux soins",
      soins: ["luminescence-jour", "luminescence-nuit"],
      etapes: [
        { moment: "Le matin", soin: "luminescence-jour", texte: "Sur peau propre, après votre sérum, appliquez une pression sur le visage et le cou, en massant délicatement jusqu'à complète pénétration." },
        { moment: "Le soir",  soin: "luminescence-nuit", texte: "Sur peau propre, appliquez une pression en mouvements enveloppants, pour accompagner la peau pendant la nuit et favoriser son renouvellement naturel." }
      ],
      conclusion: "Du matin au soir, un soin pour chaque moment.\nDeux gestes simples pour une peau hydratée, rebondie et naturellement lumineuse, au réveil comme tout au long de la journée."
    },

    sections: [
      { titre: "L'expérience",
        texte: "Le Rituel Luminescence accompagne votre peau du matin jusqu'au soir pour lui offrir une hydratation continue et révéler un éclat naturel durable. Jour après jour, la peau paraît plus souple, plus rebondie et visiblement plus lumineuse." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Le Rituel Luminescence réunit deux formules complémentaires qui accompagnent la peau à chaque moment de la journée. Le matin, l'acide hyaluronique multimoléculaire hydrate à différents niveaux, tandis que le bisabolol apaise et aide à préserver le confort cutané pour une peau plus souple, fraîche et lumineuse.\nLe soir, le plancton marin, qui soutient le collagène, et les actifs hydratants prennent le relais pour soutenir la fermeté, le rebond et l'aspect régénéré de la peau. Ensemble, Luminescence Jour et Luminescence Nuit offrent une routine complète pour une peau intensément hydratée, apaisée, plus rebondie et naturellement éclatante au réveil comme tout au long de la journée." },
      { titre: "Bénéfices clés",
        liste: [
          "Hydrate intensément jour et nuit",
          "Révèle un glow naturel durable",
          "Améliore la souplesse et le rebond de la peau",
          "Contribue à préserver la barrière cutanée"
        ] },
      { titre: "Pensé pour",
        texte: "Toutes les peaux en manque d'hydratation, de confort ou d'éclat, souhaitant une routine complète pour révéler une peau visiblement plus lumineuse, souple et rebondie." },
      { titre: "Texture & sensorialité",
        texte: "Deux textures complémentaires, douces et enveloppantes, qui fondent délicatement sur la peau sans effet gras. Au réveil comme tout au long de la journée, la peau est confortable, fraîche et naturellement lumineuse." },
      { titre: "Engagement ELKHA.B",
        texte: "• 99% d'ingrédients d'origine naturelle\nChez ELKHA.B, chaque rituel est pensé pour accompagner la peau à chaque moment de la journée. Le Rituel Luminescence réunit deux soins complémentaires pour révéler une peau plus lumineuse, plus confortable et naturellement éclatante, jour après jour." }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT (avec sélecteur automatique)               │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "radiance-protect",
      nom: "Radiance Protect SPF 50",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Le trio complet pour une peau lumineuse et protégée, du matin au soir.\nLe matin, Luminescence Jour hydrate intensément la peau, puis Radiance Protect SPF 50 l'enveloppe d'une haute protection minérale contre les UVA et les UVB.\nLe soir, Luminescence Nuit prend le relais pour nourrir, raffermir et accompagner le renouvellement naturel de la peau.\nEnsemble, ils préservent la jeunesse de la peau pour un teint plus lumineux, plus uniforme et protégé jour après jour.",
      prix: "26,90€"
      // Les versions « Sans teinte » / « Teinté » sont reprises automatiquement de la fiche Radiance Protect
    }
  },

  // =====================================================================
  // RADIANCE PROTECT SPF 50
  // =====================================================================
  "radiance-protect": {
    nom: "Radiance Protect SPF 50",
    sousTitre: "Protection minérale UVA/UVB · Haute tolérance",
    details: ["12 g", "SPF 50", "Vegan"],
    note: "",
    prix: "26,90€",
    inci: "radiance-protect",
    avis: "Radiance Protect",

    // Sélecteur : la version choisie part au panier,
    // et le diaporama glisse jusqu'à sa photo (0 = 1re photo, 1 = 2e photo…)
    choixLabel: "Choisissez votre protection",
    // Versions : petite case de texture (texture), photos de la fiche pour cette version (photos),
    // petite photo du panier (image) ; la fiche s'ouvre sur la version n° teinteDepart (0 = 1re)
    variantes: [
      { label: "SANS TEINTE", variantId: "59547107950937", image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-radiance-protect-sans-teinte.png",
        texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-radiance-protect-sans-teinte.png",
        photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-protect-sans-teinte-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-protect-sans-teinte-2.png", "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/NON_TEINTE_e8ed88e7-e4b2-4449-b381-8fd1a2487438.jpg?v=1791384282"] },
      { label: "TEINTÉ", variantId: "59547107983705", image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-radiance-protect-teinte.png",
        texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-radiance-protect-teinte.png",
        photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-protect-teinte-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-protect-teinte-2.png", "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/TEINTE_57dc7c1a-83a1-4921-8981-147ee4b8e422.jpg?v=1791384291"] }
    ],
    teinteDepart: 1,

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  PHOTOS DE LA FICHE — Radiance Protect (diaporama)          │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-radiance-protect-teinte.png",   // 📷 petite photo : stick seul
      type: "diaporama",   // photos et vidéos de texture (.mp4), dans l'ordre du défilement
      images: [
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/Solaire_Bloom_au_bord_de_plage.png?v=1792579207"
      ]
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🧪  LES ACTIFS (mini-vignettes au-dessus du bouton panier)       │
    // └─────────────────────────────────────────────────────────────────┘
    actifsCles: [
      { nom: "Oxyde de zinc", titre: "La protection minérale", photo: "https://elkhabskincare.github.io/elkhab-site/actif-oxyde-de-zinc.png",
        texte: "Filtre minéral, il reflète et disperse les rayons UVA et UVB à la surface de la peau. Il assure la protection SPF 50 sans filtre chimique et reste bien toléré par les peaux sensibles." },
      { nom: "Huile de jojoba", titre: "La gardienne du film hydrolipidique", photo: "https://elkhabskincare.github.io/elkhab-site/actif-huile-de-jojoba.png",
        texte: "Sa composition, très proche du sébum de la peau, lui permet de pénétrer sans effet gras. Elle assouplit et renforce le film hydrolipidique, la fine couche qui protège la peau." },
      { nom: "Beurre de cacao", titre: "Le confort fondant du teint", photo: "https://elkhabskincare.github.io/elkhab-site/actif-beurre-de-cacao.png",
        texte: "Riche en acides gras et en antioxydants naturels, il donne au stick sa texture fondante. Il nourrit la peau et l'enveloppe d'un voile souple qui la préserve du dessèchement." },
      { nom: "Huile d'argousier", titre: "Le superfruit qui nourrit la peau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-argousier.png",
        texte: "Gorgée de vitamines, d'acides gras essentiels et de caroténoïdes (des pigments naturels orangés qui aident la peau à se régénérer), elle nourrit la peau, préserve sa souplesse et ravive son éclat." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Le matin", titre: "Vos soins Bloom", texte: "Appliquez vos sérums, puis votre crème Luminescence." },
        { moment: "Le matin", soin: "radiance-protect", texte: "En dernière étape, faites glisser le stick sur le visage et estompez en douceur : un voile léger, sans effet gras, qui laisse la peau lumineuse." },
        { moment: "Au cours de la journée", texte: "Renouvelez l'application au moins toutes les deux heures, et après une baignade ou une forte transpiration, pour préserver durablement les bénéfices de votre rituel." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Chaque journée est une nouvelle exposition pour la peau. Radiance Protect SPF 50 l'enveloppe d'un voile protecteur léger qui préserve durablement son hydratation, son confort et sa radiance naturelle.\nSa texture fondante et son format stick rendent l'application simple, agréable et intuitive. Disponible en deux teintes naturelles, il se fond harmonieusement à la peau pour un fini lumineux, naturel et confortable." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Parce que préserver la beauté de la peau commence par la protéger chaque jour.\nRadiance Protect SPF 50 associe une protection solaire minérale à une formule hydratante qui protège efficacement des rayons UVA et UVB tout en maintenant une peau souple, confortable et lumineuse tout au long de la journée.\nGrâce à son format stick, Radiance Protect SPF 50 s'applique avec précision et simplicité. Son geste intuitif permet une application homogène, facile à estomper, pour protéger la peau sans compromis sur le confort. Idéal pour une réapplication au cours de la journée." },
      { titre: "Bénéfices clés",
        liste: [
          "Protection solaire minérale SPF 50 à large spectre UVA/UVB",
          "Aide à préserver le capital jeunesse de la peau",
          "Maintient durablement l'hydratation et le confort cutané",
          "Révèle un teint naturellement lumineux (healthy glow)",
          "Texture légère, confortable et résistante à l'eau",
          "Format stick pratique pour une application et une réapplication faciles"
        ] },
      { titre: "Pensé pour",
        liste: [
          "Les peaux recherchant une protection solaire minérale au quotidien",
          "Les peaux sensibles en quête de confort et de haute tolérance",
          "Les peaux souhaitant préserver durablement leur capital jeunesse",
          "Les peaux recherchant une hydratation confortable associée à un teint naturellement lumineux"
        ] },
      { titre: "Texture & sensorialité",
        texte: "Une texture crème légère et fondante qui glisse facilement sur la peau. Elle s'estompe en douceur, sans effet gras ni sensation collante, et laisse un fini naturellement lumineux, confortable et invisible au quotidien.\nDisponible en version teintée et non teintée." },
      { titre: "Engagement ELKHA.B",
        liste: [
          "98% d'ingrédients d'origine naturelle",
          "Protection solaire minérale à haute tolérance",
          "Disponible en deux teintes naturelles",
          "Formule concentrée, pensée pour durer"
        ] }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "radiance-serum",
      nom: "Radiance C Serum",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Le duo indispensable de votre routine du matin. Radiance C Serum révèle l'éclat naturel du teint et aide à protéger la peau des agressions oxydatives.\nRadiance Protect SPF 50 prend ensuite le relais en offrant une haute protection contre les UVA et les UVB.\nEnsemble, ils contribuent à préserver la jeunesse de la peau pour un teint plus lumineux, plus uniforme et protégé jour après jour.",
      prix: "34,90€",
      variantId: "59324259434841"
    }
  },

  // =====================================================================
  // ROUTINE ÉCLAT (fiche routine — TEST)
  // =====================================================================
  "routine-eclat": {
    nom: "Routine Éclat",
    sousTitre: "Radiance Cleanser · Radiance C Serum · Luminescence Jour",   // remplacé selon le type de peau choisi
    details: ["3 soins", "Vegan"],
    note: "",
    prix: "94€",
    avis: "Routine éclat",

    // Choix du type de peau : il change le nettoyant inclus (deux lots Shopify, même prix)
    // fiche = soin qui remplace la 1re vignette de « Votre routine » ; mention = petite ligne sous le bouton panier
    choixLabel: "Votre type de peau",
    variantes: [
      { label: "Peau mixte à grasse",    variantId: "60945533272409", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-eclat-peau-mixte.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-eclat-peau-mixte.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-cleanser-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-serum-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-luminescence-jour-1.png"], fiche: "radiance-cleanser", mention: "Livraison offerte",
        sousTitre: "Radiance Cleanser · Radiance C Serum · Luminescence Jour",
        etape: "Faites mousser une noisette de Radiance Cleanser entre vos mains humides, massez délicatement le visage, puis rincez abondamment à l'eau." },
      { label: "Peau sèche ou sensible", variantId: "60945533534553", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-eclat-peau-sensible.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-eclat-peau-sensible.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-milky-bloom-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-serum-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-luminescence-jour-1.png"], fiche: "milky-bloom",       mention: "5,70 € d'économie par rapport aux soins achetés séparément · Livraison offerte",
        sousTitre: "Milky Bloom · Radiance C Serum · Luminescence Jour",
        etape: "Sur peau sèche ou humide, massez délicatement une noisette de Milky Bloom sur le visage, puis rincez abondamment à l'eau." }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE — Routine Éclat                       │
    // └─────────────────────────────────────────────────────────────────┘
    carte: { position: "50% 50%", zoom: 1 },   // cadrage de la photo sur la carte (page Routines)
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-eclat-peau-mixte.png",   // 📷 petite photo carrée (recherche, mini-fiches)
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-eclat-peau-mixte.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-eclat-peau-sensible.png"
      ],
      communes: []   // seules les photos du type de peau choisi
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  CONTENU DE LA ROUTINE                                       │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      intro: "Trois soins complémentaires pour révéler l'éclat du teint, dès le nettoyage.\nVotre nettoyant prépare la peau : Radiance Cleanser pour les peaux mixtes à grasses, Milky Bloom pour les peaux sèches ou sensibles. Radiance C Serum illumine le teint grâce à son action antioxydante, puis Luminescence Jour lui apporte hydratation et confort.\nUn rituel complet pour une peau nette, hydratée et visiblement plus lumineuse.",
      soins: ["radiance-cleanser", "radiance-serum", "luminescence-jour"],
      soinSelonChoix: 0,   // la 1re vignette suit le type de peau choisi (Radiance Cleanser ou Milky Bloom)
      moment: "Le matin",
      etapes: [
        { selonChoix: true,          texte: "" },   // le nettoyant du type de peau choisi (nom + texte « etape » de la version)
        { soin: "radiance-serum",    texte: "Sur peau propre et sèche, appliquez une pression sur le visage et le cou." },
        { soin: "luminescence-jour", texte: "Laissez pénétrer quelques instants, puis appliquez Luminescence Jour." },
        { soin: "radiance-protect",  texte: "Pour finir, protégez l'éclat de votre peau avec Radiance Protect SPF 50 (non inclus dans la routine)." }
      ],
      conclusion: "Simple à adopter, pensée pour durer.\nTrois gestes complémentaires qui trouvent naturellement leur place dans votre quotidien."
    }
  },

  // =====================================================================
  // ROUTINE RÉGÉNÉRATION (Lumi-Glow PDRN + soin protecteur au choix) — TEST
  // =====================================================================
  "routine-regeneration": {
    nom: "Routine Régénération",
    sousTitre: "Lumi-Glow PDRN · Lumi-Veil CC Cream SPF 30",   // remplacé selon le soin protecteur choisi
    details: ["2 soins", "Vegan"],
    note: "",
    prix: "65€",
    avis: "Routine régénération",

    // Deux choix : d'abord le soin protecteur (deux lots Shopify, même prix), puis sa teinte.
    // Le 1er choix remplace la liste des teintes ; chaque teinte garde sa photo, sa vignette et son lot Shopify.
    choixSoinLabel: "Votre soin protecteur",
    choixLabel: "Choisissez votre teinte",
    soinsChoix: [
      { label: "Lumi-Veil CC Cream\nSPF 30", teinteDepart: 1, variantes: [
      { label: "N°B1 CLAIR", variantId: "60933941854553", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-regeneration-lumiveil-b1.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b1.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-regeneration-lumiveil-b1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumi-glow-pdrn-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b1-clair-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b1-clair.png", fiche: "lumiveil-cc-cream", mention: "Livraison offerte",
        sousTitre: "Lumi-Glow PDRN · Lumi-Veil CC Cream SPF 30", etape: "Appliquez Lumi-Veil CC Cream localement pour estomper les petites imperfections, ou sur l'ensemble du visage pour unifier le teint. Son SPF 30 protège une peau en plein renouvellement." },
      { label: "N°B2 MOYEN", variantId: "60933941887321", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-regeneration-lumiveil-b2.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b2.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-regeneration-lumiveil-b2.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumi-glow-pdrn-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b2-moyen-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b2-moyen.png", fiche: "lumiveil-cc-cream", mention: "Livraison offerte",
        sousTitre: "Lumi-Glow PDRN · Lumi-Veil CC Cream SPF 30", etape: "Appliquez Lumi-Veil CC Cream localement pour estomper les petites imperfections, ou sur l'ensemble du visage pour unifier le teint. Son SPF 30 protège une peau en plein renouvellement." },
      { label: "N°B3 HÂLÉ", variantId: "60933941920089", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-regeneration-lumiveil-b3.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b3.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-regeneration-lumiveil-b3.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumi-glow-pdrn-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b3-hale-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b3-hale.png", fiche: "lumiveil-cc-cream", mention: "Livraison offerte",
        sousTitre: "Lumi-Glow PDRN · Lumi-Veil CC Cream SPF 30", etape: "Appliquez Lumi-Veil CC Cream localement pour estomper les petites imperfections, ou sur l'ensemble du visage pour unifier le teint. Son SPF 30 protège une peau en plein renouvellement." },
      { label: "N°B4 FONCÉ", variantId: "60933941952857", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-regeneration-lumiveil-b4.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b4.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-regeneration-lumiveil-b4.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumi-glow-pdrn-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b4-fonce-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b4-fonce.png", fiche: "lumiveil-cc-cream", mention: "Livraison offerte",
        sousTitre: "Lumi-Glow PDRN · Lumi-Veil CC Cream SPF 30", etape: "Appliquez Lumi-Veil CC Cream localement pour estomper les petites imperfections, ou sur l'ensemble du visage pour unifier le teint. Son SPF 30 protège une peau en plein renouvellement." }
      ] },
      { label: "Radiance Protect\nSPF 50", teinteDepart: 1, variantes: [
      { label: "SANS TEINTE", variantId: "60982435742041", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-regeneration-radiance-sans-teinte.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-radiance-protect-sans-teinte.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-regeneration-radiance-sans-teinte.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumi-glow-pdrn-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-protect-sans-teinte-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-radiance-protect-sans-teinte.png", fiche: "radiance-protect", mention: "Livraison offerte",
        sousTitre: "Lumi-Glow PDRN · Radiance Protect SPF 50", etape: "Appliquez Radiance Protect en dernière étape, sur l'ensemble du visage. Son filtre minéral SPF 50 offre une haute protection à une peau en plein renouvellement." },
      { label: "TEINTÉ", variantId: "60982435709273", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-regeneration-radiance-teinte.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-radiance-protect-teinte.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-regeneration-radiance-teinte.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumi-glow-pdrn-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-protect-teinte-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-radiance-protect-teinte.png", fiche: "radiance-protect", mention: "Livraison offerte",
        sousTitre: "Lumi-Glow PDRN · Radiance Protect SPF 50", etape: "Appliquez Radiance Protect en dernière étape, sur l'ensemble du visage. Son filtre minéral SPF 50 offre une haute protection à une peau en plein renouvellement." }
      ] }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE — Routine Régénération                │
    // └─────────────────────────────────────────────────────────────────┘
    carte: { position: "50% 50%", zoom: 1 },
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-regeneration-lumiveil-b2.png",
      type: "diaporama",
      images: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-regeneration-lumiveil-b2.png"],
      communes: []   // seules les photos du soin et de la teinte choisis
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  CONTENU DE LA ROUTINE                                       │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      intro: "Deux soins complémentaires pour régénérer la peau la nuit et la protéger le jour.\nLe soir, Lumi-Glow PDRN associe le PDRN vegan aux spicules, qui favorisent la pénétration des actifs, et à la centella asiatica, qui apaise et préserve la barrière cutanée. La peau soutient ainsi son renouvellement naturel, pour un grain affiné, plus d'éclat et plus de rebond.\nLe matin, votre soin protecteur prend le relais. Une peau en plein renouvellement a besoin d'être protégée des UV pour garder tout le bénéfice de la nuit. Lumi-Veil CC Cream SPF 30 unifie le teint en même temps, tandis que Radiance Protect SPF 50 offre une haute protection minérale, teintée ou sans teinte.",
      soins: ["lumi-glow-pdrn", "lumiveil-cc-cream"],
      soinSelonChoix: 1,   // la 2e vignette suit le soin protecteur choisi
      etapes: [
        { moment: "Le soir", soin: "lumi-glow-pdrn", texte: "Sur peau propre et sèche, appliquez Lumi-Glow PDRN par légers tapotements. Laissez le léger picotement s'estomper, puis poursuivez avec votre crème de nuit." },
        { moment: "Le matin", selonChoix: true, texte: "" }   // le soin protecteur choisi (nom + texte « etape » de la teinte)
      ],
      conclusion: "Régénérer la nuit, protéger le jour.\nDeux gestes complémentaires pour une peau plus lisse, plus ferme et lumineuse."
    }
  },

  // =====================================================================
  // RADIANCE EYE CREAM
  // =====================================================================
  "radiance-eye-cream": {
    nom: "Radiance Eye Cream",
    sousTitre: "Acide hyaluronique · Complexe de 3 extraits végétaux bio",
    details: ["15 ml", "Vegan"],
    note: "une petite quantité suffit",
    prix: "28,90€",
    variantId: "59324162408793",
    inci: "radiance-eye-cream",
    avis: "Radiance Eye Cream",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE — Radiance Eye Cream
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-radiance-eye-cream.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-eye-cream-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-eye-cream-2.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-texture-radiance-eye-cream.png"
      ]
    },
    actifsCles: [
      { nom: "Vigne rouge", titre: "L'élan de la microcirculation", photo: "https://elkhabskincare.github.io/elkhab-site/actif-vigne-rouge.png",
        texte: "Riche en polyphénols (des molécules que les plantes fabriquent pour se protéger du soleil), l'extrait de feuille de vigne rouge soutient la microcirculation, la circulation dans les tout petits vaisseaux sous la peau. Il aide à atténuer l'apparence des cernes et des poches, pour un regard plus frais et reposé." },
      { nom: "Marronnier d'Inde", titre: "Le défatigant du regard", photo: "https://elkhabskincare.github.io/elkhab-site/actif-marronnier-d-inde.png",
        texte: "Ses graines renferment de l'escine, une molécule connue pour tonifier les petits vaisseaux et limiter la rétention d'eau. Le contour de l'œil paraît moins gonflé et les poches sont visiblement atténuées." },
      { nom: "Ginkgo biloba", titre: "L'éclat préservé", photo: "https://elkhabskincare.github.io/elkhab-site/actif-ginkgo-biloba.png",
        texte: "Riche en flavonoïdes antioxydants (des pigments végétaux protecteurs), il protège la peau du stress oxydatif (l'usure invisible que les UV et la pollution font subir à la peau) et l'aide à préserver son éclat face aux agressions du quotidien." },
      { nom: "Acide hyaluronique", titre: "L'hydratation à chaque niveau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-acide-hyaluronique.png",
        texte: "Associé en plusieurs poids moléculaires pour une hydratation intense et durable. Chaque poids agit à son niveau, en surface comme au cœur de l'épiderme, pour repulper la peau et lisser les ridules de déshydratation." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Matin et/ou soir", soin: "radiance-eye-cream", texte: "Sur peau propre, prélevez une petite quantité de crème : sa texture douce, aux notes de coton et de fleurs, se pose délicatement sur le contour des yeux." },
        { moment: "Matin et/ou soir", texte: "Tapotez du bout des doigts jusqu'à absorption, puis poursuivez avec votre routine habituelle." },
        { moment: "1 à 2 fois par semaine", titre: "Lumi-Eyes Bright & Glow", texte: "Offrez à votre regard une pause fraîcheur de 15 minutes avec les patchs, comme un véritable masque du contour des yeux." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Un soin quotidien ciblé pour réveiller les regards fatigués. Radiance Eye Cream hydrate la zone délicate du contour de l'œil, aide à atténuer l'apparence des poches et des cernes et lisse visiblement les ridules de déshydratation. Le regard paraît plus frais, reposé et lumineux." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Pour son action complète sur les principaux signes de fatigue du regard. Son complexe de 3 extraits végétaux biologiques, associé à l'acide hyaluronique de différents poids moléculaires, cible les poches, les cernes, les ridules et la déshydratation tout en préservant le confort du contour de l'œil." },
      { titre: "Bénéfices clés",
        liste: [
          "Aide à atténuer l'apparence des poches et des cernes",
          "Aide à maintenir l'hydratation du contour de l'œil",
          "Aide à lisser l'apparence des ridules de déshydratation",
          "Apporte confort et souplesse au contour de l'œil",
          "Dévoile un regard plus frais et moins marqué par les signes de fatigue"
        ] },
      { titre: "Pensé pour",
        texte: "Les contours des yeux présentant cernes, poches, ridules ou signes de déshydratation, ainsi que les regards fatigués en quête de fraîcheur et de confort." },
      { titre: "Texture & sensorialité",
        texte: "Une texture crème douce et confortable qui enveloppe délicatement le contour des yeux. Son parfum délicat aux notes de coton doux et de fleurs accompagne le geste de soin." },
      { titre: "Engagement ELKHA.B",
        texte: "Une formule 100% d'origine naturelle, dont 10% issus de l'agriculture biologique, certifiée COSMOS Natural par ECOCERT Greenlife. Un soin qui s'inscrit dans l'engagement ELKHA.B pour des formules ciblées, sensorielles et respectueuses de la peau." }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT (sélecteur des 3 patchs)                   │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "bright-glow-decongestionnant",   // « Découvrir » suit la formule choisie
      nom: "Lumi-Eyes Bright & Glow",

      // 📷 PHOTO DE L'ACCORD PARFAIT
      image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-patchs-trio.png",

      texte: "Deux gestes complémentaires pour réveiller le regard.\nRadiance Eye Cream accompagne le contour de l'œil au quotidien, tandis que Lumi-Eyes Bright & Glow lui offre un boost de fraîcheur et d'hydratation.\nUn duo complice pour un contour des yeux visiblement plus lisse, lumineux et un regard qui paraît moins marqué par la fatigue.",
      prix: "28,90€",
      choixLabel: "Choisissez vos patchs",
      variantes: [
        // 📷 image : petite photo de rappel de chaque formule
        { label: "CAFÉINE + VITAMINE C",             variantId: "59565820182873", fiche: "bright-glow-decongestionnant", image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-patchs-cafeine-vitamine-c.png" },
        { label: "ANTIOXYDANTS + PROVITAMINE B5",    variantId: "59565819887961", fiche: "bright-glow-anti-fatigue",     image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-patchs-antioxydants-b5.png" },
        { label: "NIACINAMIDE + ACIDE HYALURONIQUE", variantId: "59565820412249", fiche: "bright-glow-patch",            image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-patchs-niacinamide.png" }
      ]
    }
  },

  // =====================================================================
  // LUMI-EYES BRIGHT & GLOW — Niacinamide + Acide hyaluronique
  // =====================================================================
  "bright-glow-patch": {
    nom: "Lumi-Eyes Bright & Glow",
    sousTitre: "Patchs éclaircissants & lissants",
    actifs: "Niacinamide · Acide hyaluronique",
    details: [["Cernes", "Ridules"], ["7 paires", "Vegan"]],
    note: "",
    prix: "28,90€",
    variantId: "59565820412249",
    inci: "bright-glow-patch",
    avis: "Lumi-Eyes Bright & Glow Niacinamide + Acide hyaluronique",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE — Lumi-Eyes Bright & Glow Niacinamide + Acide hyaluronique
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-patchs-niacinamide.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-patchs-niacinamide.png",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/Patchs_dore.png?v=1791273110",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/Mannequin_patchs_dore.png?v=1791273035"
      ]
    },
    actifsCles: [
      { nom: "Panthénol", titre: "Le réparateur du contour de l'œil", photo: "https://elkhabskincare.github.io/elkhab-site/actif-panthenol.png",
        texte: "Une fois sur la peau, le panthénol se transforme en vitamine B5. Il hydrate, apaise et soutient la réparation du contour de l'œil, la zone la plus fine du visage, qui retrouve souplesse et confort." },
      { nom: "Niacinamide", titre: "La vitamine qui illumine le regard", photo: "https://elkhabskincare.github.io/elkhab-site/actif-niacinamide.png",
        texte: "Forme de la vitamine B3, la niacinamide renforce la barrière cutanée du contour de l'œil et aide à atténuer l'apparence des cernes pigmentés, pour un regard plus lumineux." },
      { nom: "Acide hyaluronique", titre: "L'hydratation à chaque niveau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-acide-hyaluronique.png",
        texte: "Associé en plusieurs poids moléculaires pour une hydratation intense et durable. Chaque poids agit à son niveau, en surface comme au cœur de l'épiderme, pour repulper la peau et lisser les ridules de déshydratation." },
      { nom: "Aloe vera", titre: "L'apaisement à l'état pur", photo: "https://elkhabskincare.github.io/elkhab-site/actif-aloe-vera.png",
        texte: "Riche en polysaccharides (de longues chaînes de sucres naturels qui retiennent l'eau comme une éponge), l'aloe vera hydrate et apaise le contour de l'œil, pour un regard plus frais." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "1 à 2 fois par semaine", titre: "Lumi-Eyes Bright & Glow", texte: "Sur peau propre et sèche, déposez un patch sous chaque œil : l'hydrogel frais et enveloppant épouse délicatement le contour de l'œil." },
        { moment: "1 à 2 fois par semaine", texte: "Laissez poser 15 minutes, le temps d'une vraie pause pour votre regard." },
        { moment: "1 à 2 fois par semaine", texte: "Retirez les patchs, puis faites pénétrer l'excédent de sérum par légers tapotements. Ne pas rincer." },
        { moment: "Au quotidien", soin: "radiance-eye-cream", texte: "Prolongez l'effet fraîcheur avec Radiance Eye Cream, matin et/ou soir." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Un véritable masque hydrogel pour offrir au contour des yeux 15 minutes de fraîcheur et de soin. Lumi-Eyes Bright & Glow hydrate, aide à lisser l'apparence des ridules de déshydratation et à raviver l'éclat du regard. À retirer après la pose pour découvrir un contour des yeux visiblement plus frais, doux et reposé." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Pour son effet coup de frais express et sa formule associant niacinamide, acide hyaluronique, glycérine, aloe vera et panthénol. Un concentré d'actifs hydratants et réconfortants qui prend soin de la zone délicate du contour des yeux tout en aidant à révéler un regard plus lumineux et uniforme." },
      { titre: "Bénéfices clés",
        liste: [
          "Aide à illuminer et unifier le contour des yeux",
          "Apporte une hydratation multi-niveaux",
          "Aide à repulper l'apparence des ridules liées à la sécheresse",
          "Aide à apaiser et adoucir le contour des yeux",
          "Dévoile un regard plus frais et moins marqué par la fatigue"
        ] },
      { titre: "Pensé pour",
        texte: "Tous les types de peau, y compris les peaux sèches, sensibles et matures. Idéal lorsque le contour des yeux paraît fatigué, déshydraté, terne ou marqué par de fines ridules." },
      { titre: "Texture & sensorialité",
        texte: "Des patchs hydrogel frais et enveloppants, inspirés des rituels K-beauty, qui épousent délicatement le contour de l'œil pendant la pose. Sans parfum." },
      { titre: "Engagement ELKHA.B",
        texte: "Une formule sans parfum et testée sous contrôle dermatologique, pensée pour convenir également aux peaux sensibles. Des patchs conçus selon des procédés respectueux de l'environnement et des ressources naturelles, dans une démarche de formulation responsable." }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "radiance-eye-cream",
      nom: "Radiance Eye Cream",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Prolongez l'effet fraîcheur au quotidien.\nAprès la parenthèse express des patchs Lumi-Eyes Bright & Glow, Radiance Eye Cream prend le relais jour après jour pour hydrater, lisser et illuminer le contour de l'œil.\nLe duo idéal pour préserver un regard frais, lumineux et visiblement moins marqué par les signes de fatigue.",
      prix: "28,90€",
      variantId: "59324162408793"
    }
  },

  // =====================================================================
  // LUMI-EYES BRIGHT & GLOW — Caféine + Vitamine C
  // =====================================================================
  "bright-glow-decongestionnant": {
    nom: "Lumi-Eyes Bright & Glow",
    sousTitre: "Patchs éclat décongestionnants",
    actifs: "Caféine · Vitamine C",
    details: [["Poches", "Teint terne"], ["7 paires", "Vegan"]],
    note: "",
    prix: "28,90€",
    variantId: "59565820182873",
    inci: "bright-glow-decongestionnant",
    avis: "Lumi-Eyes Bright & Glow Caféine + Vitamine C",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE — Lumi-Eyes Bright & Glow Caféine + Vitamine C
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-patchs-cafeine-vitamine-c.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-patchs-cafeine-vitamine-c.png",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/Patchs_gris.png?v=1791273110",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/Mannequin_patchs_gris.png?v=1791273034"
      ]
    },
    actifsCles: [
      { nom: "Caféine", titre: "Le réveil du regard", photo: "https://elkhabskincare.github.io/elkhab-site/actif-cafeine.png",
        texte: "Extraite des graines du caféier, la caféine stimule la microcirculation (la circulation dans les tout petits vaisseaux sous la peau) et aide à drainer l'excès d'eau sous les yeux. Les poches paraissent dégonflées et le regard plus frais." },
      { nom: "Rose de Provins", titre: "La rose des apothicaires", photo: "https://elkhabskincare.github.io/elkhab-site/actif-rose-de-provins.png",
        texte: "Plus ancienne rose cultivée d'Europe, la rose de Provins était déjà utilisée par les apothicaires du Moyen Âge. Elle est riche en tanins aux propriétés astringentes, qui resserrent et décongestionnent : le contour de l'œil paraît moins gonflé et plus apaisé." },
      { nom: "Vitamine C", titre: "La lumière du regard", photo: "https://elkhabskincare.github.io/elkhab-site/actif-vitamine-c.png",
        texte: "Sous une forme stable, cette vitamine C aide à atténuer l'apparence des cernes et ravive l'éclat du regard." },
      { nom: "Panthénol", titre: "Le réparateur du contour de l'œil", photo: "https://elkhabskincare.github.io/elkhab-site/actif-panthenol.png",
        texte: "Une fois sur la peau, le panthénol se transforme en vitamine B5. Il hydrate, apaise et soutient la réparation du contour de l'œil, la zone la plus fine du visage, qui retrouve souplesse et confort." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Selon vos besoins", titre: "Lumi-Eyes Bright & Glow", texte: "Sur peau propre et sèche, déposez un patch sous chaque œil : l'hydrogel frais, sans parfum, épouse le contour de l'œil et apporte une sensation immédiate de fraîcheur." },
        { moment: "Selon vos besoins", texte: "Laissez poser 15 minutes, le temps d'une vraie pause pour votre regard." },
        { moment: "Selon vos besoins", texte: "Retirez les patchs, puis faites pénétrer l'excédent de sérum par légers tapotements. Ne pas rincer." },
        { moment: "Au quotidien", soin: "radiance-eye-cream", texte: "Prolongez l'effet fraîcheur avec Radiance Eye Cream, matin et/ou soir." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Offrez à votre regard une pause fraîcheur. Ces patchs hydrogel légers épousent délicatement le contour des yeux pour apporter une sensation immédiate de confort. Leur texture rafraîchissante accompagne un véritable moment de détente, tandis que leur formule aide à revitaliser le regard fatigué." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Parce que le contour des yeux mérite lui aussi un soin ciblé. L'association de la caféine et de la vitamine C aide à décongestionner et à raviver l'éclat du regard, tandis que le panthénol et la glycérine contribuent à maintenir la peau hydratée et apaisée. Un geste simple pour retrouver un regard visiblement plus frais, sans multiplier les étapes." },
      { titre: "Bénéfices clés",
        liste: [
          "Décongestionne le regard fatigué — la caféine aide à réduire l'apparence des poches",
          "Ravive l'éclat — la vitamine C contribue à illuminer le contour des yeux et atténuer le teint terne",
          "Hydrate et apaise — le panthénol et la glycérine maintiennent l'hydratation et le confort"
        ] },
      { titre: "Pensé pour",
        texte: "Les regards fatigués, les poches et les contours des yeux en manque d'éclat. Idéal pour celles et ceux qui recherchent un soin ponctuel rafraîchissant, hydratant et facile à intégrer à leur routine." },
      { titre: "Texture & sensorialité",
        texte: "Une texture hydrogel fraîche, légère et souple, qui épouse le contour des yeux. Sans parfum, elle offre une sensation de fraîcheur et de confort pendant la pose, sans nécessiter de rinçage." },
      { titre: "Engagement ELKHA.B",
        texte: "• Testé dermatologiquement\n• Végan\n• Sans parfum\nChez ELKHA.B, nous privilégions des formules ciblées qui associent performance et confort, sans superflu. Ces patchs sont formulés avec de la caféine, de la vitamine C, du panthénol et de la glycérine pour répondre aux besoins du contour des yeux." }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "radiance-eye-cream",
      nom: "Radiance Eye Cream",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Prolongez l'effet fraîcheur au quotidien.\nAprès la parenthèse express des patchs Lumi-Eyes Bright & Glow, Radiance Eye Cream prend le relais jour après jour pour hydrater, lisser et illuminer le contour de l'œil.\nLe duo idéal pour préserver un regard frais, lumineux et visiblement moins marqué par les signes de fatigue.",
      prix: "28,90€",
      variantId: "59324162408793"
    }
  },

  // =====================================================================
  // LUMI-EYES BRIGHT & GLOW — Antioxydants + Provitamine B5
  // =====================================================================
  "bright-glow-anti-fatigue": {
    nom: "Lumi-Eyes Bright & Glow",
    sousTitre: "Patchs anti-fatigue réconfortants",
    actifs: "Antioxydants · Provitamine B5",
    details: [["Fatigue", "Sécheresse", "Inconfort"], ["7 paires", "Vegan"]],
    note: "",
    prix: "28,90€",
    variantId: "59565819887961",
    inci: "bright-glow-anti-fatigue",
    avis: "Lumi-Eyes Bright & Glow Antioxydants + Provitamine B5",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE — Lumi-Eyes Bright & Glow Antioxydants + Provitamine B5
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-patchs-antioxydants-b5.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-patchs-antioxydants-b5.png",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/Patchs_orange.png?v=1791273110",
        "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/Mannequin_patchs_orange.png?v=1791273034"
      ]
    },
    actifsCles: [
      { nom: "Chérimole", titre: "Le fruit des Andes qui réconforte", photo: "https://elkhabskincare.github.io/elkhab-site/actif-cherimole.png",
        texte: "Originaire des vallées des Andes, la chérimole est un fruit à la chair blanche et crémeuse, riche en sucres naturels et en vitamines. Son extrait hydrate et adoucit le contour de l'œil, qui paraît plus reposé." },
      { nom: "Rooibos", titre: "L'antioxydant unique d'Afrique du Sud", photo: "https://elkhabskincare.github.io/elkhab-site/actif-rooibos.png",
        texte: "Cultivé seulement dans les montagnes du Cederberg, en Afrique du Sud, le rooibos renferme de l'aspalathine, un antioxydant qu'on ne trouve dans aucune autre plante. Il protège le contour de l'œil et aide à effacer les marques de fatigue." },
      { nom: "Panthénol", titre: "Le réparateur du contour de l'œil", photo: "https://elkhabskincare.github.io/elkhab-site/actif-panthenol.png",
        texte: "Une fois sur la peau, le panthénol se transforme en vitamine B5. Il hydrate, apaise et soutient la réparation du contour de l'œil, la zone la plus fine du visage, qui retrouve souplesse et confort." },
      { nom: "Acide hyaluronique", titre: "L'hydratation à chaque niveau", photo: "https://elkhabskincare.github.io/elkhab-site/actif-acide-hyaluronique.png",
        texte: "Associé en plusieurs poids moléculaires pour une hydratation intense et durable. Chaque poids agit à son niveau, en surface comme au cœur de l'épiderme, pour repulper la peau et lisser les ridules de déshydratation." }
    ],
    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Selon vos besoins", titre: "Lumi-Eyes Bright & Glow", texte: "Sur peau propre et sèche, déposez un patch sous chaque œil : l'hydrogel frais épouse le contour de l'œil, porté par un parfum floral léger aux notes végétales." },
        { moment: "Selon vos besoins", texte: "Laissez poser 15 minutes, le temps d'une vraie pause pour votre regard." },
        { moment: "Selon vos besoins", texte: "Retirez les patchs, puis faites pénétrer l'excédent de sérum par légers tapotements. Ne pas rincer." },
        { moment: "Au quotidien", soin: "radiance-eye-cream", texte: "Prolongez l'effet fraîcheur avec Radiance Eye Cream, matin et/ou soir." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Offrez à votre regard un moment de fraîcheur et de détente. Ces patchs hydrogel épousent délicatement le contour des yeux pour apporter une sensation de confort et de légèreté. Leur formule associe des antioxydants et des actifs hydratants pour revitaliser cette zone délicate et lui donner un aspect plus reposé." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Parce qu'un regard fatigué mérite un soin ciblé, sans multiplier les étapes. Ces patchs associent des antioxydants, du panthénol et de la glycérine dans une formule hydrogel rafraîchissante. En 15 minutes, ils offrent une pause hydratante et réconfortante, idéale pour retrouver un contour des yeux frais et confortable." },
      { titre: "Bénéfices clés",
        liste: [
          "Rafraîchit le regard fatigué — la texture hydrogel aide à retrouver un regard visiblement plus reposé",
          "Hydrate et apaise — le panthénol et la glycérine maintiennent l'hydratation et le confort",
          "Aide à préserver la peau — les antioxydants protègent du stress oxydatif"
        ] },
      { titre: "Pensé pour",
        texte: "Les contours des yeux fatigués, en manque de fraîcheur ou de confort. Idéal pour celles et ceux qui recherchent un soin ponctuel hydratant et revitalisant, à intégrer facilement à leur routine." },
      { titre: "Texture & sensorialité",
        texte: "Une texture hydrogel fraîche, souple et légère, qui épouse délicatement le contour des yeux. Son parfum floral frais et léger, aux subtiles notes végétales, accompagne ce moment de détente." },
      { titre: "Engagement ELKHA.B",
        texte: "• Testé dermatologiquement\n• Végan\n• Sans noix\nChez ELKHA.B, nous privilégions des formules ciblées qui associent performance et confort, sans superflu. Ces patchs réunissent des antioxydants et des actifs hydratants dans un soin pensé pour revitaliser le contour des yeux tout en respectant sa délicatesse." }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      fiche: "radiance-eye-cream",
      nom: "Radiance Eye Cream",

      // 📷 PHOTO DE L'ACCORD PARFAIT : la 1re photo de la fiche associée est utilisée automatiquement

      texte: "Prolongez l'effet fraîcheur au quotidien.\nAprès la parenthèse express des patchs Lumi-Eyes Bright & Glow, Radiance Eye Cream prend le relais jour après jour pour hydrater, lisser et illuminer le contour de l'œil.\nLe duo idéal pour préserver un regard frais, lumineux et visiblement moins marqué par les signes de fatigue.",
      prix: "28,90€",
      variantId: "59324162408793"
    }
  },

  // =====================================================================
  // ROUTINE HYDRATATION
  // =====================================================================
  "routine-hydratation": {
    nom: "Routine Hydratation",
    sousTitre: "Gelée Lumi-Bloom · Luminescence Jour",
    details: ["2 soins", "Vegan"],
    note: "",
    prix: "63€",
    variantId: "60945499586905",
    avis: "Routine hydratation",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE — Routine Hydratation
    // └─────────────────────────────────────────────────────────────────┘
    carte: { position: "50% 50%", zoom: 1 },   // cadrage de la photo sur la carte (page Routines)
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-hydratation.png",   // 📷 petite photo carrée (recherche, mini-fiches)
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-hydratation.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-gelee-lumibloom-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-luminescence-jour-1.png"
      ]
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  CONTENU DE LA ROUTINE                                       │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      intro: "Deux soins complémentaires pour renforcer l'hydratation et préserver le confort de la peau au quotidien.\nLa Gelée Lumi-Bloom aux prébiotiques aide à soutenir l'équilibre de la peau tout en lui apportant une première dose d'hydratation, tandis que Luminescence Jour complète le rituel en aidant à maintenir une peau souple et confortable.\nUn rituel simple pour une peau hydratée, équilibrée et confortable.",
      soins: ["gelee-lumibloom", "luminescence-jour"],
      moment: "Le matin",
      etapes: [
        { soin: "gelee-lumibloom", texte: "Sur peau propre, appliquez quelques gouttes de Gelée Lumi-Bloom sur le visage et le cou." },
        { soin: "luminescence-jour", texte: "Laissez pénétrer quelques instants, puis appliquez Luminescence Jour pour compléter l'hydratation." }
      ],
      conclusion: "L'essentiel, simplement.\nDeux gestes complémentaires pour accompagner l'équilibre et le confort de la peau jour après jour."
    }
  },

  // =====================================================================
  // ROUTINE FERMETÉ (anciennement « Routine Anti-âge » — l'identifiant routine-anti-age reste le même)
  // =====================================================================
  "routine-anti-age": {
    nom: "Routine Fermeté",
    sousTitre: "Luminescence Jour · Radiance Protect SPF 50 · Luminescence Nuit",
    details: ["3 soins", "Vegan"],
    note: "",
    prix: "93€",
    avis: "Routine fermeté",

    choixLabel: "Choisissez votre protection",
    photosTeintes: "radiance-protect",   // petites photos de rappel reprises de cette fiche
    teinteDepart: 1,   // version affichée à l'ouverture (photo du carrousel)
    variantes: [
      { label: "SANS TEINTE", variantId: "60945532813657", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-fermete-sans-teinte.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-radiance-protect-sans-teinte.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-fermete-sans-teinte.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-luminescence-jour-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-protect-sans-teinte-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-luminescence-nuit-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-radiance-protect-sans-teinte.png" },
      { label: "TEINTÉ",      variantId: "60945532846425", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-fermete.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-radiance-protect-teinte.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-fermete.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-luminescence-jour-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-protect-teinte-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-luminescence-nuit-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-radiance-protect-teinte.png" }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE — Routine Fermeté 
    // └─────────────────────────────────────────────────────────────────┘
    carte: { position: "50% 50%", zoom: 1 },   // cadrage de la photo sur la carte (page Routines)
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-fermete.png",   // 📷 petite photo carrée (recherche, mini-fiches)
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-fermete.png"
      ],
      communes: []   // pas de photo commune : seule la scène de la version choisie s'affiche
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  CONTENU DE LA ROUTINE                                       │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      intro: "Une routine complète pour agir au quotidien sur les signes du vieillissement cutané.\nLuminescence Jour, avec son acide hyaluronique multimoléculaire, agit à différents niveaux de la peau pour la repulper.\nRadiance Protect SPF 50 offre une protection à large spectre contre les UVA et les UVB, responsables du photovieillissement.\nLuminescence Nuit, enrichie en plancton marin qui soutient le collagène, accompagne la peau durant sa régénération nocturne pour lui offrir un aspect plus lisse au réveil.\nJour après jour, la peau paraît plus rebondie, repulpée et visiblement plus lisse.",
      soins: ["luminescence-jour", "radiance-protect", "luminescence-nuit"],
      etapes: [
        { moment: "Le matin", soin: "luminescence-jour", texte: "Sur peau propre, appliquez une pression de Luminescence Jour sur le visage et le cou." },
        { moment: "Le matin", soin: "radiance-protect", texte: "Terminez par Radiance Protect SPF 50, en dernière étape de votre routine." },
        { moment: "Le soir", soin: "luminescence-nuit", texte: "Sur peau propre, appliquez une pression de Luminescence Nuit." }
      ],
      conclusion: "Prendre soin aujourd'hui, préserver demain.\nUn rituel quotidien qui accompagne la peau à chaque moment clé, du matin jusqu'à la nuit."
    }
  },

  // =====================================================================
  // ROUTINE ÉQUILIBRE
  // =====================================================================
  "routine-equilibre": {
    nom: "Routine Équilibre",
    sousTitre: "Lumi-Bloom Niacinamide 5 · Gelée Lumi-Bloom · Lumi-Veil CC Cream",
    details: ["3 soins", "Vegan"],
    note: "",
    prix: "90€",
    avis: "Routine équilibre",

    choixLabel: "Choisissez votre teinte",
    photosTeintes: "lumiveil-cc-cream",   // petites photos de rappel reprises de cette fiche
    teinteDepart: 1,   // version affichée à l'ouverture (photo du carrousel)
    variantes: [
      { label: "N°B1 CLAIR", variantId: "60945533141337", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-equilibre-b1.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b1.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-equilibre-b1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-niacinamide-5-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-gelee-lumibloom-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b1-clair-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b1-clair.png" },
      { label: "N°B2 MOYEN", variantId: "60945533174105", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-equilibre.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b2.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-equilibre.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-niacinamide-5-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-gelee-lumibloom-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b2-moyen-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b2-moyen.png" },
      { label: "N°B3 HÂLÉ",  variantId: "60945533206873", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-equilibre-b3.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b3.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-equilibre-b3.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-niacinamide-5-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-gelee-lumibloom-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b3-hale-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b3-hale.png" },
      { label: "N°B4 FONCÉ", variantId: "60945533239641", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-equilibre-b4.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b4.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-equilibre-b4.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-niacinamide-5-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-gelee-lumibloom-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b4-fonce-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b4-fonce.png" }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE — Routine Équilibre
    // └─────────────────────────────────────────────────────────────────┘
    carte: { position: "50% 50%", zoom: 1 },   // cadrage de la photo sur la carte (page Routines)
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-equilibre.png",   // 📷 petite photo carrée (recherche, mini-fiches)
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-equilibre.png"
      ],
      communes: []   // pas de photo commune : seule la scène de la teinte choisie s'affiche
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  CONTENU DE LA ROUTINE                                       │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      intro: "Trois soins complémentaires pour retrouver une peau plus équilibrée, apaisée et confortable.\nLumi-Bloom Niacinamide 5 aide à réguler l'excès de sébum, à améliorer l'apparence des pores et à uniformiser le teint.\nLa Gelée Lumi-Bloom aux prébiotiques soutient l'équilibre de la barrière cutanée, hydrate et aide à apaiser les sensations d'inconfort.\nLumi-Veil CC Cream SPF 30 complète la routine en unifiant naturellement le teint tout en apportant confort et protection au quotidien.\nJour après jour, la peau paraît plus nette, apaisée et équilibrée, le teint plus uniforme.",
      soins: ["lumibloom-niac-5", "gelee-lumibloom", "lumiveil-cc-cream"],
      etapes: [
        { moment: "Le matin", soin: "lumibloom-niac-5", texte: "Sur peau propre, appliquez une pression sur le visage et laissez pénétrer 1 à 2 minutes." },
        { moment: "Le matin", soin: "lumiveil-cc-cream", texte: "Poursuivez avec votre crème de jour, puis terminez par Lumi-Veil CC Cream SPF 30." },
        { moment: "Le soir", soin: "gelee-lumibloom", texte: "Sur peau propre, appliquez quelques gouttes de Gelée Lumi-Bloom sur le visage et laissez pénétrer quelques minutes avant votre crème de nuit." }
      ],
      conclusion: "L'équilibre, jour après jour.\nUn rituel du matin au soir pour une peau plus nette, apaisée et un teint plus uniforme."
    }
  },

  // =====================================================================
  // ROUTINE TEINT & PROTECTION
  // =====================================================================
  "routine-teint-protection": {
    nom: "Routine Teint & Protection",
    sousTitre: "Radiance C Serum · Lumi-Veil CC Cream",
    details: ["2 soins", "Vegan"],
    note: "",
    prix: "61€",
    avis: "Routine teint & protection",

    choixLabel: "Choisissez votre teinte",
    photosTeintes: "lumiveil-cc-cream",   // petites photos de rappel reprises de cette fiche
    teinteDepart: 1,   // version affichée à l'ouverture (photo du carrousel)
    variantes: [
      { label: "N°B1 CLAIR", variantId: "60945532879193", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-teint-protection-b1.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b1.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-teint-protection-b1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-serum-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b1-clair-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b1-clair.png" },
      { label: "N°B2 MOYEN", variantId: "60945532911961", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-teint-protection.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b2.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-teint-protection.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-serum-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b2-moyen-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b2-moyen.png" },
      { label: "N°B3 HÂLÉ",  variantId: "60945532944729", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-teint-protection-b3.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b3.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-teint-protection-b3.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-serum-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b3-hale-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b3-hale.png" },
      { label: "N°B4 FONCÉ", variantId: "60945532977497", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-teint-protection-b4.png", texture: "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumiveil-b4.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-teint-protection-b4.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-serum-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumiveil-b4-fonce-1.png"], image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumiveil-b4-fonce.png" }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE — Routine Teint & Protection
    // └─────────────────────────────────────────────────────────────────┘
    carte: { position: "50% 50%", zoom: 1 },   // cadrage de la photo sur la carte (page Routines)
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-teint-protection.png",   // 📷 petite photo carrée (recherche, mini-fiches)
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-teint-protection.png"
      ],
      communes: []   // pas de photo commune : seule la scène de la teinte choisie s'affiche
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  CONTENU DE LA ROUTINE                                       │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      intro: "Deux soins complémentaires pour protéger la peau et préserver un teint lumineux au quotidien.\nRadiance C Serum, grâce à l'action antioxydante de la vitamine C, aide à protéger la peau du stress oxydatif lié aux agressions extérieures et à raviver son éclat.\nLumi-Veil CC Cream SPF 30 renforce la protection quotidienne face aux UVA et aux UVB, tout en soutenant la barrière cutanée et en unifiant naturellement le teint.\nUne peau mieux protégée, un teint plus uniforme et un glow naturellement lumineux.",
      soins: ["radiance-serum", "lumiveil-cc-cream"],
      moment: "Le matin",
      etapes: [
        { soin: "radiance-serum", texte: "Sur peau propre, appliquez une pression de Radiance C Serum et laissez pénétrer 1 à 2 minutes. Utilisez-le seul ou complétez avec une crème de jour." },
        { soin: "lumiveil-cc-cream", texte: "Terminez avec Lumi-Veil CC Cream SPF 30 : appliquez-la localement pour estomper les petites imperfections, ou sur l'ensemble du visage pour unifier le teint et révéler un fini naturellement lumineux. Elle peut également servir de base de maquillage." }
      ],
      conclusion: "L'éclat commence par une peau bien protégée.\nUn teint lumineux, uniforme et naturellement sublimé."
    }
  },

  // =====================================================================
  // ROUTINE REGARD
  // =====================================================================
  "routine-regard": {
    nom: "Routine Regard",
    sousTitre: "Radiance Eye Cream · Lumi-Eyes Bright & Glow",
    details: ["2 soins", "Vegan"],
    note: "",
    prix: "57€",
    avis: "Routine regard",

    choixLabel: "Choisissez votre formule",
    variantes: [
      { label: "CAFÉINE + VITAMINE C",             variantId: "60945533305177", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-regard.png", fiche: "bright-glow-decongestionnant", image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-patchs-cafeine-vitamine-c.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-regard.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-eye-cream-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-patchs-cafeine-vitamine-c.png"] },
      { label: "ANTIOXYDANTS + PROVITAMINE B5",    variantId: "60945533337945", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-regard.png", fiche: "bright-glow-anti-fatigue",     image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-patchs-antioxydants-b5.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-regard.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-eye-cream-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-patchs-antioxydants-b5.png"] },
      { label: "NIACINAMIDE + ACIDE HYALURONIQUE", variantId: "60945533370713", panier: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-regard.png", fiche: "bright-glow-patch",            image: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-patchs-niacinamide.png", photos: ["https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-regard.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-radiance-eye-cream-1.png", "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-patchs-niacinamide.png"] }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE — Routine Regard
    // └─────────────────────────────────────────────────────────────────┘
    carte: { position: "50% 50%", zoom: 1 },   // cadrage de la photo sur la carte (page Routines)
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-routine-regard.png",   // 📷 petite photo carrée (recherche, mini-fiches)
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-routine-regard.png"
      ],
      communes: []
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  CONTENU DE LA ROUTINE                                       │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      intro: "Deux soins complémentaires pour réveiller le regard et prendre soin du contour de l'œil au quotidien.\nLumi-Eyes Bright & Glow apporte un véritable coup de frais au regard : les patchs hydratent, aident à atténuer les signes de fatigue et redonnent de l'éclat au contour de l'œil.\nRadiance Eye Cream prend le relais au quotidien pour hydrater, lisser l'apparence des ridules et préserver un regard lumineux.\nUn duo ciblé pour un contour des yeux hydraté, défatigué et visiblement plus lumineux.",
      soins: ["radiance-eye-cream", "bright-glow-decongestionnant"],
      soinSelonChoix: 1,   // cette vignette suit la formule choisie
      etapes: [
        { moment: "Au quotidien", soin: "radiance-eye-cream", texte: "Appliquez une petite quantité sur le contour des yeux et tapotez délicatement jusqu'à absorption. Utilisez-la comme un sérum regard, avant votre crème de jour et les étapes suivantes de votre routine." },
        { moment: "1 à 2 fois par semaine", titre: "Lumi-Eyes Bright & Glow", texte: "Sur peau propre, appliquez les patchs et laissez poser 15 minutes, comme un véritable masque du contour de l'œil. Retirez-les, puis faites pénétrer délicatement l'excédent de sérum." }
      ],
      conclusion: "Réveiller le regard, révéler sa lumière.\nUn regard frais, reposé et naturellement lumineux, jour après jour."
    }
  },

  // =====================================================================
  // COFFRET LUMIÈRE D'HIVER (Bloom) — édition limitée des fêtes 2026
  // =====================================================================
  "coffret-lumiere-dhiver": {
    nom: "Lumière d'hiver",
    sousTitre: "Coffret Rituel Éclat\nRadiance C Serum · Lumi-Bloom Arbutin",
    details: ["Coffret · 2 soins", "Vegan"],
    note: "Édition limitée des fêtes",
    prix: "59€",
    variantId: "60384070959449",
    coffret: true,
    carte: { position: "50% 75%", zoom: 1.2 },   // cadrage de la photo sur la carte de la page Routines
    media: {
      vignette: "https://elkhabskincare.github.io/elkhab-site/coffret-vignette-lumiere-dhiver.webp",   // 📷 petite photo de la boîte (panier, recherche)
      type: "diaporama",
      images: [
        // 📷 1. LE COFFRET DE FACE
        "https://elkhabskincare.github.io/elkhab-site/lumiere-dhiver-face-site.jpg",
        // 📷 2. LE DOS DU COFFRET
        "https://elkhabskincare.github.io/elkhab-site/lumiere-dhiver-dos-site.jpg",
        // 📷 3. LES SOINS DU COFFRET (à leur taille réelle)
        "https://elkhabskincare.github.io/elkhab-site/coffret-lumiere-dhiver-soins-v3.jpg",   // Radiance C Serum avec son capot
        // 📷 4. AMBIANCE DES FÊTES (aussi la photo montrée par Google)
        "https://elkhabskincare.github.io/elkhab-site/coffret-lumiere-dhiver-ambiance-v3.jpg"
      ]
    },
    routine: {
      titreSoins: "Dans le coffret",
      intro: "Offrez à votre peau un duo lumineux pour révéler tout son éclat et atténuer l'apparence des taches pigmentaires.\nSuccombez à la texture sorbet onctueuse du Radiance C Serum, à la vitamine C, qui enveloppe la peau de douceur et d'un parfum envoûtant aux agrumes.\nÀ ses côtés, le Lumi-Bloom Arbutin, sérum à l'alpha-arbutine, aide à atténuer visiblement les taches et à unifier le teint pour une peau plus harmonieuse.\nDeux soins complémentaires réunis dans un coffret cadeau de Noël, à offrir ou à s'offrir, pour une peau lumineuse et un teint sublimé.",
      soins: ["radiance-serum", "lumibloom-arbutin"],
      etapes: [
        { moment: "Le matin", soin: "radiance-serum", texte: "Sur peau propre, appliquez une pression de Radiance C Serum sur le visage et le cou, puis poursuivez avec votre crème habituelle." },
        { moment: "Le soir", soin: "lumibloom-arbutin", texte: "Sur peau propre et sèche, appliquez une pression de Lumi-Bloom Arbutin sur le visage, en insistant sur les zones présentant des irrégularités pigmentaires, sans frotter." }
      ],
      conclusion: "Vitamine C le matin, alpha-arbutine le soir : deux actifs complémentaires pour un teint plus uniforme et plus lumineux.\nChaque matin, terminez par une protection solaire : sans elle, les taches reviennent plus vite."
    },
    sections: [
      { titre: "Le coffret", texte: "Les deux sérums sont présentés dans le coffret Lumière d'hiver, une édition limitée des fêtes prête à être offerte.\nRadiance C Serum · 30 ml\nLumi-Bloom Arbutin · 30 ml" }
    ]
  }

};

// =====================================================================
// LUMI-GLOW PDRN — nouveauté Bloom, en ligne le 1er décembre 2026 à 0 h (heure de Paris)
// Avant cette date, la fiche n'existe pas sur le site.
// Pour la voir avant : ajouter ?date=2026-12-01 à l'adresse de la page.
// =====================================================================
(function(){
  var maintenant = Date.now();
  try { var d = new URLSearchParams(location.search).get('date'); if(d && !isNaN(Date.parse(d + 'T00:00:00+01:00'))) maintenant = Date.parse(d + 'T00:00:00+01:00'); } catch(e){}
  if(maintenant < Date.parse('2026-12-01T00:00:00+01:00')) return;

  window.EB_INCI_PLUS = window.EB_INCI_PLUS || {};
  window.EB_INCI_PLUS["lumi-glow-pdrn"] = {
    ingredients: "Water (Aqua), Glycerin, Betaine, Propanediol, Xanthan Gum, Caprylyl Glycol, Hydrolyzed Sponge, Phenylpropanol, Sodium Hyaluronate, Sodium DNA, Hydrogenated Lecithin, Asiaticoside, Madecassic Acid, Asiatic Acid, CI 17200."
  };

  window.EB_PRODUITS["lumi-glow-pdrn"] = {
    nom: "Lumi-Glow PDRN",
    sousTitre: "Sérum booster\nSpicules · Centella asiatica tri-moléculaire",
    details: ["30 ml", "PDRN vegan", "Sans parfum"],
    note: "s'applique par tapotements",
    prix: "38,90€",
    variantId: "60687982068057",
    inci: "lumi-glow-pdrn",
    avis: "Lumi-Glow PDRN",

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 📷  DIAPORAMA DE LA FICHE  — Lumi-Glow PDRN                     │
    // └─────────────────────────────────────────────────────────────────┘
    media: {
      miniature: "https://elkhabskincare.github.io/elkhab-site/bloom-mini-lumi-glow-pdrn.png",   // 📷 petite photo (routines, accord parfait) : flacon seul
      type: "diaporama",
      images: [
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumi-glow-pdrn-1.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-fiche-lumi-glow-pdrn-2.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-texture-lumi-glow-pdrn.png",
        "https://elkhabskincare.github.io/elkhab-site/bloom-visage-lumi-glow-pdrn.png"
      ]
    },

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🧪  LES ACTIFS (mini-vignettes au-dessus du bouton panier)       │
    // └─────────────────────────────────────────────────────────────────┘
    actifsCles: [
      { nom: "PDRN vegan", titre: "Le renouveau cutané nouvelle génération", photo: "https://elkhabskincare.github.io/elkhab-site/actif-pdrn-vegan.png",
        texte: "Le PDRN est un actif composé de fragments d'ADN, reconnu pour son potentiel réparateur. Traditionnellement extrait du saumon, il est ici biosynthétisé par fermentation, sans aucune particule d'origine animale, et vise le même renouvellement. Il soutient les mécanismes naturels de réparation de la peau, améliore sa fermeté et révèle une peau visiblement plus lisse et lumineuse." },
      { nom: "Spicules", titre: "La technologie au service des actifs", photo: "https://elkhabskincare.github.io/elkhab-site/actif-spicules.png",
        texte: "Microstructures en forme d'aiguilles, les spicules interagissent avec les couches superficielles de la peau pour favoriser la pénétration des actifs. Leurs picotements caractéristiques signent une expérience sensorielle unique. Cette technologie contribue à affiner le grain de peau et à révéler une texture cutanée plus uniforme." },
      { nom: "Centella asiatica", titre: "Le pouvoir réparateur de la nature", photo: "https://elkhabskincare.github.io/elkhab-site/actif-centella.png",
        texte: "Précieuse plante reconnue pour ses propriétés apaisantes et réparatrices, la centella asiatica est ici présente sous la forme de ses trois molécules actives purifiées, l'asiaticoside, l'acide madécassique et l'acide asiatique. Elle aide la peau à se rétablir, préserve sa barrière protectrice et contribue à améliorer sa souplesse. Elle apaise aussi la peau après le léger picotement des spicules." },
      { nom: "Acide hyaluronique", titre: "L'essence d'une peau repulpée", photo: "https://elkhabskincare.github.io/elkhab-site/actif-acide-hyaluronique.png",
        texte: "Véritable réservoir d'hydratation, l'acide hyaluronique attire et retient l'eau au sein des couches superficielles de la peau. Il aide à lisser les ridules de déshydratation, à repulper visiblement la peau et à lui redonner toute sa souplesse." }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🌿  LE RITUEL EN ÉTAPES (affiché après l'accordéon)             │
    // └─────────────────────────────────────────────────────────────────┘
    routine: {
      etapes: [
        { moment: "Le soir", soin: "lumi-glow-pdrn", texte: "Sur peau propre et sèche, appliquez Lumi-Glow PDRN par légers tapotements. Laissez le léger picotement s'estomper avant de poursuivre." },
        { moment: "Le soir", soin: "luminescence-boost", texte: "Poursuivez avec Luminescence Boost, qui apporte ses actifs fermeté à une peau parfaitement préparée." },
        { moment: "Le soir", soin: "luminescence-nuit", texte: "Scellez avec Luminescence Nuit pour une peau plus ferme, plus lisse et lumineuse au réveil." }
      ]
    },

    sections: [
      { titre: "L'expérience",
        texte: "Un booster qui réveille l'éclat dès le premier geste. Lumi-Glow PDRN associe du PDRN vegan, des spicules, de la centella asiatica et de l'acide hyaluronique dans un soin léger, pensé comme la première étape de votre routine. À l'application, les fines spicules procurent un picotement caractéristique et une action micro-exfoliante, tandis que la formule contribue à laisser la peau visiblement plus lisse, plus ferme, hydratée et lumineuse." },
      { titre: "Pourquoi vous allez l'aimer",
        texte: "Parce qu'il offre une expérience différente d'un sérum classique. Les fines spicules procurent une sensation immédiatement perceptible, tandis que le PDRN vegan, l'acide hyaluronique et la centella asiatica accompagnent la peau vers davantage d'hydratation, de confort et d'éclat. Un glow visible dès la première utilisation." },
      { titre: "Bénéfices clés",
        liste: [
          "Éclat visible dès la première application",
          "Grain de peau affiné",
          "Peau visiblement plus lisse et plus ferme",
          "Hydratation intense et préservée"
        ] },
      { titre: "Pensé pour",
        liste: [
          "Tous les types de peau, à la recherche d'un soin ciblé pour retrouver éclat, hydratation et une peau visiblement plus lisse et plus ferme",
          "Les peaux déshydratées, qui ont besoin de retrouver hydratation et éclat",
          "Les teints ternes, les peaux qui manquent de souplesse et celles qui souhaitent intégrer une action micro-exfoliante à leur routine"
        ] },
      { titre: "Texture & sensorialité",
        texte: "Une texture légère à absorption rapide, conçue pour s'intégrer en première étape de la routine. Les fines spicules procurent une légère sensation de picotement à l'application. Cette sensation est normale et caractéristique de leur action. Sans parfum." },
      { titre: "Bon à savoir",
        texte: "Une légère sensation de picotement est normale. Évitez le contour des yeux et les zones irritées. À conserver à l'abri de la lumière directe du soleil." },
      { titre: "Engagement ELKHA.B",
        liste: [
          "Une formule associant PDRN vegan, centella asiatica, acide hyaluronique et éponge hydrolysée",
          "Sans parfum et testée sous contrôle dermatologique",
          "Un soin pensé pour conjuguer innovation, efficacité et expérience sensorielle, sans multiplier les gestes inutilement"
        ] }
    ],

    // ┌─────────────────────────────────────────────────────────────────┐
    // │ 🤝  L'ACCORD PARFAIT                                            │
    // └─────────────────────────────────────────────────────────────────┘
    accord: {
      soins: ["luminescence-boost", "luminescence-nuit"],   // accord parfait en duo : un bouton ajoute les deux soins au panier
      nom: "Luminescence Boost & Nuit",
      sousTitre: "Le duo du soir · Sérum fermeté et crème de nuit",

      // 📷 PHOTO DE L'ACCORD PARFAIT (les deux flacons seuls, sur le fond du site, comme sur les autres fiches)
      image: "https://elkhabskincare.github.io/elkhab-site/bloom-accord-boost-nuit.png",

      texte: "Le rituel du soir complet de la gamme Bloom.\nLumi-Glow PDRN prépare la peau et révèle son éclat en lissant le grain de peau. Luminescence Boost apporte ensuite ses actifs fermeté, les extraits de cresson et de sureau, pour soutenir et prolonger l'action du soin précédent. Luminescence Nuit referme le rituel. Son extrait de plancton marin aide à soutenir le collagène pendant la nuit, tandis que les beurres de cacao et de karité nourrissent la peau et scellent son hydratation.\nAu réveil, la peau paraît plus lisse, plus ferme, rebondie et lumineuse.",
      prix: "66,80€"
    }
  };
})();
