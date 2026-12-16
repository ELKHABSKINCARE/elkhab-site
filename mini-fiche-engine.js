// © 2026 ELKHA.B — Tous droits réservés. Reproduction interdite.
/* ═══════════════════════════════════════════════════════════════
   ELKHA.B — MINI-FICHES TIKTOK (mini-fiche-engine.js)
   Chargé par cart-engine.js uniquement quand l'adresse contient ?mini=
     • un soin  : ?mini=radiance-serum
     • deux soins (vidéo d'une collaboratrice) : ?mini=radiance-serum,luminescence-jour
   Un panneau monte du bas : l'essentiel du soin, « Ajouter au panier »,
   « Voir la fiche complète ». Un soin sans texte de mini-fiche ouvre sa fiche complète.
   ═══════════════════════════════════════════════════════════════ */
(function(){
  if(window.ebMiniCharge) return;
  window.ebMiniCharge = true;

  var BASE = 'https://elkhabskincare.github.io/elkhab-site/';
  var SEUIL_LIVRAISON = 65;
  var COULEUR = { bloom: '#a65a63', balance: '#5f7149' };
  var PAIEMENTS = [['cartes-bancaires','Cartes Bancaires'],['visa','Visa'],['master','Mastercard'],['apple-pay','Apple Pay'],['google-pay','Google Pay'],['shopify-pay','Shop Pay']];
  /* ✏️ Offre en cours, même texte que le bandeau noir du site (menu-test.js). OFFRE = '' : retour à « Livraison offerte dès 65 € ». */
  /* Jusqu'au 31 janv. 2027 minuit : offre de lancement ; ensuite offre de bienvenue (−10 %) et livraison offerte dès 65 €. Test : ?date=2027-02-01 */
  function ebLivraisonOfferte(){ var q=(location.search.match(/[?&]date=(\d{4}-\d{2}-\d{2})/)||[])[1]; var t=q?Date.parse(q+'T12:00:00+01:00'):Date.now(); return t<Date.parse('2027-02-01T00:00:00+01:00'); }
  var LIVRAISON_OFFERTE = ebLivraisonOfferte();
  var OFFRE_TITRE = LIVRAISON_OFFERTE ? 'Offre de lancement' : 'Offre de bienvenue';
  var OFFRE = LIVRAISON_OFFERTE ? 'Livraison offerte et −10 % sur votre première commande' : '−10 % sur votre première commande';
  function offreEnCours(){ return OFFRE; }
  function encart(avant, montant, avecSoins, classe){
    var o = offreEnCours(), t;
    if(o) t = (avant ? avant + ' · ' : '') + '<b>' + esc(OFFRE_TITRE) + '</b> · ' + esc(o) + (LIVRAISON_OFFERTE ? '' : (montant >= SEUIL_LIVRAISON ? ' · livraison offerte' : ' · livraison offerte dès ' + SEUIL_LIVRAISON + '\u00a0€'));
    else t = (avant ? avant + ' · ' : '') + (montant >= SEUIL_LIVRAISON ? (avecSoins || '') + '<b>livraison offerte</b>' : 'Livraison offerte dès ' + SEUIL_LIVRAISON + '\u00a0€ d’achat');
    return '<div class="mf-off' + (classe ? ' ' + classe : '') + '">' + t + '<div class="mf-sur"><span>Paiement sécurisé · Expédié sous 48\u00a0h</span><div class="mf-pay">'
      + PAIEMENTS.map(function(x){ return '<img src="' + BASE + 'paiement-' + x[0] + '.svg" alt="' + x[1] + '" width="30" height="19">'; }).join('') + '</div></div></div>';
  }

  /* ─── Les textes des mini-fiches (un bloc par soin) ─── */
  var MINI = {
    'radiance-serum': {
      gamme: 'bloom', type: 'Sérum antioxydant',
      photo: 'mf-radiance-serum.webp', net: true, cm: 11.5,   // photo du site avec son capot ; cm = hauteur réelle (vraies proportions à 2 soins)
      eng: ['99 % d’origine naturelle', '13 % d’ingrédients bio', 'Vegan', 'Haute tolérance'],
      accroche: 'La protection <b>antioxydante</b>, sans l’inconfort de la vitamine C.',
      points: [
        'Une vitamine C stabilisée, haute tolérance, qui aide la peau à se défendre contre le stress oxydatif, pour un teint éclatant.',
        'L’acide hyaluronique apporte l’hydratation que les soins à la vitamine C oublient souvent.',
        'Éclat, hydratation et confort, dans une texture sorbet onctueuse à la senteur envoûtante d’agrumes.'
      ],
      duree: 'Formule concentrée : une pression suffit, jusqu’à 3 mois de soin, soit moins de 12 € par mois.'
    },
    'luminescence-jour': {
      gamme: 'bloom', type: 'Crème hydratante de jour',
      photo: 'mf-luminescence-jour.webp', net: true, cm: 14.5,   // photo du site sur le fond du site, comme les vignettes des coffrets
      eng: ['99 % d’origine naturelle', '22 % d’ingrédients bio', 'Vegan'],
      accroche: 'Une hydratation <b>qui dure</b>, un éclat naturel en plus.',
      points: [
        'L’acide hyaluronique multimoléculaire hydrate à plusieurs niveaux de la peau : elle reste souple et rebondie toute la journée.',
        'L’aloe vera et le bisabolol apaisent la peau et aident à préserver sa barrière cutanée.',
        'Des extraits de framboise et de mûre, antioxydants, préservent l’éclat du teint, dans une crème soyeuse qui pénètre vite, sans fini gras.'
      ],
      pour: 'Idéale pour les peaux normales à sèches, en manque d’hydratation et d’éclat.',
      duree: 'Formule concentrée : une pression suffit, jusqu’à 3 mois de soin, soit moins de 12 € par mois.'
    }
    ,
    'radiance-protect': {
      gamme: 'bloom', type: 'Protection solaire minérale',
      photo: 'mf-radiance-protect.webp', net: true, cm: 9,   // photo du site : stick ouvert + capot
      eng: ['98 % d’origine naturelle', 'SPF 50', 'Vegan', 'Haute tolérance'],
      choix: 'Votre version', choisir: 'Choisissez votre version',
      // dans le même ordre que les variantes de la fiche (sans teinte, teinté) — photos de texture du site
      variantes: [
        { cle: 'sans-teinte', label: 'Sans teinte', texture: 'https://cdn.shopify.com/s/files/1/1016/8683/7593/files/NON_TEINTE_e8ed88e7-e4b2-4449-b381-8fd1a2487438.jpg?v=1791384282' },
        { cle: 'teinte', label: 'Teinté', texture: 'https://cdn.shopify.com/s/files/1/1016/8683/7593/files/TEINTE_57dc7c1a-83a1-4921-8981-147ee4b8e422.jpg?v=1791384291' }
      ],
      accroche: 'Une protection <b>SPF 50 minérale</b>, légère comme un voile.',
      points: [
        'L’oxyde de zinc, un filtre 100 % minéral, protège la peau des UVA et des UVB. C’est une protection à haute tolérance, idéale pour les peaux sensibles.',
        'Le jojoba, le beurre de cacao et l’huile d’argousier nourrissent la peau et maintiennent son hydratation toute la journée, sans effet gras sur la peau.',
        'En version teintée, il unifie le teint pour un fini naturel et lumineux. En version sans teinte, il se fait invisible.'
      ],
      pour: 'Idéal pour toutes les peaux, des peaux grasses aux peaux sèches, même sensibles.',
      duree: 'Format stick : il se glisse dans votre sac pour vous protéger à nouveau à tout moment.'
    },
    'lumibloom-niac-5': {
      gamme: 'bloom', type: 'Sérum gel équilibrant',
      photo: 'mf-lumibloom-niac-5.webp', net: true, cm: 14.5,
      eng: ['99 % d’origine naturelle', 'Niacinamide 5 %', 'Vegan'],
      accroche: 'Des pores <b>affinés</b>, un teint <b>plus net</b>.',
      points: [
        'La niacinamide, dosée à 5 %, aide à réguler le sébum, affine visiblement les pores et lisse le grain de peau.',
        'Elle unifie le teint, atténue l’apparence des taches pigmentaires et renforce la barrière cutanée.',
        'Elle est associée au ginkgo biloba, dans un gel frais et léger qui pénètre vite, sans effet collant ni fini gras.'
      ],
      pour: 'Formulé pour les peaux sensibles : idéal des peaux mixtes à grasses jusqu’aux peaux sèches, grâce à son effet hydratant.',
      duree: 'Formule concentrée : une pression suffit, jusqu’à 3 mois de soin, soit moins de 12 € par mois.'
    },
    'bright-control': {
      gamme: 'balance', type: 'Crème correctrice anti-taches',
      photo: 'mf-bright-control.webp', net: true, cm: 14.5,
      eng: ['100 % d’origine naturelle', '8 % d’ingrédients bio', 'Vegan'],
      accroche: 'Pour un teint plus <b>uniforme</b>, jour après jour.',
      points: [
        'L’acide kojique aide à atténuer l’apparence des taches brunes et des marques laissées par les imperfections.',
        'La vitamine C et l’extrait de romarin apportent un soutien antioxydant et ravivent l’éclat du teint.',
        'Une crème pour tout le visage, qui hydrate et adoucit la peau, avec un parfum frais d’agrumes et de gingembre.'
      ],
      pour: 'Idéale pour les taches brunes, les marques d’imperfections et les teints ternes. Le matin, toujours avec une protection solaire.',
      duree: 'Formule concentrée : une pression suffit, jusqu’à 3 mois de soin, soit moins de 12 € par mois.'
    },
    'cellular-reveal': {
      gamme: 'balance', type: 'Sérum lissant', ligne: 'cellular',
      photo: 'mf-cellular-reveal.webp', net: true, cm: 10.5,
      sous: 'Alternative végétale au rétinol<br>Myrte rose · 30 ml',   // sous le nom (à la place du sous-titre du site)
      eng: ['99 % d’origine naturelle', '24 % d’ingrédients bio', 'Vegan'],
      accroche: 'Enfin une alternative au rétinol, <b>pour les peaux sensibles et les premiers pas</b>.',
      // résultats des études Selfnamed (laboratoire indépendant) : [pourcentage, texte]
      resultats: [
        [85, 'L’aspect général de la peau <b>amélioré</b>'],
        [70, 'Des ridules <b>moins visibles</b>'],
        [85, 'Une peau plus <b>lisse</b> et une texture <b>affinée</b>'],
        [90, 'Une peau <b>hydratée</b> toute la journée'],
        [90, 'Une peau <b>instantanément apaisée</b>']
      ],
      pourquoi: [
        'Une alternative végétale au rétinol agit sur les ridules et le grain de peau, sans brusquer les peaux sensibles qui ne tolèrent pas le rétinol.',
        'L’aloe vera, le jojoba et l’acide hyaluronique hydratent, et la myrte rose aide la peau à se protéger des agressions.'
      ],
      duree: 'Formule concentrée : une pression suffit, jusqu’à 3 mois de soin, soit moins de 13 € par mois.'
    },
    'cellular-renew': {
      gamme: 'balance', type: 'Crème lissante', ligne: 'cellular',
      photo: 'mf-cellular-renew.webp', net: true, cm: 14.5,
      sous: 'Alternative végétale au rétinol<br>Acide hyaluronique · 50 ml',
      eng: ['Aloe vera & jojoba bio', 'Vegan'],
      accroche: 'L’alternative au rétinol en crème, <b>pour les peaux sensibles</b>.',
      resultats: [
        [90, 'L’aspect général de la peau <b>amélioré</b>'],
        [80, 'Des ridules <b>moins visibles</b>'],
        [75, 'Des taches brunes <b>moins visibles</b>'],
        [95, 'Une peau <b>instantanément apaisée</b>'],
        [95, 'Une peau nettement plus <b>hydratée</b>'],
        [85, 'Une sensation <b>liftante</b> toute la journée']
      ],
      pourquoi: [
        'Une alternative végétale au rétinol atténue les rides et ridules : au fil des semaines, la peau paraît plus lisse et reposée.',
        'L’acide hyaluronique et l’aloe vera hydratent intensément, et le jojoba, l’argousier et le beurre de mangue bio nourrissent la peau, dans une crème légère sans effet gras.'
      ],
      duree: 'Formule concentrée : une pression suffit, jusqu’à 3 mois de soin, soit moins de 12 € par mois.'
    },
    'cellular-eye-restore': {
      gamme: 'balance', type: 'Sérum contour des yeux', ligne: 'cellular',
      photo: 'mf-cellular-eye-restore.webp', net: true, cm: 7.5,
      sous: 'Alternative végétale au rétinol<br>Contour des yeux · 15 ml',
      eng: ['100 % d’origine naturelle', '22 % d’ingrédients bio', 'Vegan'],
      accroche: 'Poches, cernes, ridules : l’alternative au rétinol <b>pour un regard plus frais</b>.',
      resultats: [
        [95, 'Un contour des yeux plus <b>lisse</b>'],
        [90, 'Des cernes <b>moins visibles</b>'],
        [85, 'Des poches <b>moins visibles</b>'],
        [95, 'L’aspect général du regard <b>amélioré</b>'],
        [90, 'Un contour des yeux nettement plus <b>hydraté</b>'],
        [85, 'Une amélioration <b>visible dès l’application</b>']
      ],
      pourquoi: [
        'Une alternative végétale au rétinol, pensée pour la peau fine du regard, lisse les ridules et les pattes-d’oie sans brusquer cette zone fragile.',
        'L’acide hyaluronique et l’aloe vera hydratent en profondeur, et le marron d’Inde aide à atténuer les poches et les signes de fatigue.'
      ],
      duree: 'Formule concentrée : une pression suffit, jusqu’à 3 mois de soin, soit moins de 11 € par mois.'
    },
    'aha-balance-peel': {
      gamme: 'balance', type: 'Concentré exfoliant',
      photo: 'mf-aha-balance-peel.webp', net: true, cm: 11,
      sous: 'AHA 10 %<br>Acide hyaluronique · 30 ml',   // sans « acide lactique » (nom technique)
      eng: ['100 % d’origine naturelle', 'AHA 10 %', 'Vegan'],
      accroche: 'Un grain de peau <b>affiné</b>, un teint <b>illuminé</b>, une peau <b>hydratée</b>.',
      points: [
        'L’AHA, dosé à 10 %, élimine les cellules mortes et renouvelle la surface de la peau : le grain est affiné, le teint plus lumineux.',
        'L’acide hyaluronique, le thé blanc et la sauge préservent l’hydratation : la peau est exfoliée sans tirailler.',
        'AHA Balance Peel lisse visiblement la texture et atténue l’apparence des petites taches et des ridules.'
      ],
      pour: 'Idéal pour les teints ternes, le grain de peau irrégulier et les taches superficielles. Le matin, toujours avec une protection solaire.',
      duree: 'Formule concentrée : quelques gouttes suffisent, jusqu’à 3 mois de soin, soit moins de 11 € par mois.'
    },
    'bakuchiol-elixir': {
      gamme: 'balance', type: 'Sérum lissant',
      photo: 'mf-bakuchiol-elixir.webp', net: true, cm: 11,
      sous: 'Alternative au rétinol<br>Rose musquée · 30 ml',
      eng: ['99 % d’origine naturelle', '61 % d’ingrédients bio', 'Vegan'],
      accroche: 'L’alternative au rétinol, <b>pour toutes les peaux, même sensibles</b>.',
      points: [
        'Le bakuchiol stimule le collagène et favorise le renouvellement cellulaire, pour une peau visiblement plus lisse et des rides moins marquées.',
        'Antioxydant, il aide à atténuer l’apparence des taches brunes, unifie le teint et révèle l’éclat.',
        'Les huiles de rose musquée et de jojoba nourrissent la peau et la laissent souple et douce. La texture soyeuse pénètre rapidement, sans effet gras.'
      ],
      pour: 'Idéal pour lisser les rides et les ridules sans agresser la peau, même sensible. À appliquer le soir.',
      duree: 'Formule concentrée : quelques gouttes suffisent. Estimation d’utilisation : 3 mois, soit moins de 14 € par mois.'
    },
    'milky-bloom': {
      gamme: 'bloom', type: 'Nettoyant démaquillant',
      photo: 'mf-milky-bloom.webp', net: true, cm: 15.5,
      sous: 'Nettoyant huile-en-lait<br>Mûre arctique · 150 ml',
      eng: ['100 % d’origine naturelle', '39 % d’ingrédients bio', 'Vegan', 'Testé sous contrôle dermatologique'],
      accroche: 'Le démaquillage <b>complet</b>, sans jamais <b>tirailler</b>.',
      points: [
        'Sur peau sèche, l’huile fond sous les doigts et dissout le maquillage, même le plus épais, ainsi que les impuretés de la journée.',
        'Au contact de l’eau, elle se transforme en un lait soyeux qui se rince en un geste. Sans agent moussant, Milky Bloom nettoie sans déshydrater.',
        'La mûre arctique, l’argousier et la camomille bio nourrissent et réconfortent la peau, qui reste douce, nette et prête à recevoir vos soins.'
      ],
      pour: 'Idéal pour les peaux sensibles, sèches et délicates, et pour le double nettoyage du soir. Le matin et le soir.',
      duree: 'Une noisette suffit pour tout le visage.'
    },
    'hydra-balance': {
      gamme: 'balance', type: 'Gel hydratant',
      photo: 'mf-hydra-balance.webp', net: true, cm: 11,
      sous: 'Gel hydratant repulpant<br>Acide hyaluronique · 30 ml',
      eng: ['99 % d’origine naturelle', '11 % d’ingrédients bio', 'Vegan', 'COSMOS NATURAL'],
      accroche: 'Un véritable <b>bain d’hydratation</b>, pour une peau <b>rebondie</b>.',
      points: [
        'L’acide hyaluronique, en plusieurs poids moléculaires, hydrate à chaque niveau de l’épiderme et lisse visiblement les ridules de déshydratation.',
        'Le Sodium PCA, composant naturel de la peau, capte l’eau et la retient pour une hydratation qui dure toute la journée.',
        'Un gel frais et léger, enrichi en aloe vera et en thé blanc, qui pénètre en un instant sans aucune lourdeur.'
      ],
      pour: 'Idéal pour les peaux déshydratées, qui tiraillent ou manquent de souplesse, quel que soit le type de peau. Le matin et le soir.',
      duree: 'Une pression suffit pour tout le visage.'
    },
    'ceramide-night-restore': {
      gamme: 'balance', type: 'Crème de nuit',
      photo: 'mf-ceramide-night-restore.webp', net: true, cm: 14.5,
      sous: 'Crème de nuit nourrissante<br>Céramides végétaux · 50 ml',
      eng: ['99 % d’origine naturelle', '27 % d’ingrédients bio', 'Vegan'],
      accroche: 'Une <b>barrière cutanée</b> renforcée, une peau <b>apaisée</b> au réveil.',
      points: [
        'Les céramides végétaux comblent les espaces entre les cellules de la peau, pour renforcer sa barrière et limiter la perte en eau pendant la nuit.',
        'Les beurres de cacao et de karité nourrissent et assouplissent la peau, qui ne tiraille plus au réveil.',
        'L’acide hyaluronique et l’aloe vera hydratent en profondeur. Le soin réconfort idéal, aussi, après une exfoliation.'
      ],
      pour: 'Idéale pour les peaux sèches, inconfortables ou à la barrière fragilisée, et les soirs d’exfoliation. Le soir.',
      duree: 'Une pression suffit pour tout le visage.'
    },
    'eye-lift': {
      gamme: 'balance', type: 'Contour des yeux',
      photo: 'mf-eye-lift.webp', net: true, cm: 9,
      sous: 'Crème liftante contour des yeux<br>Peptides · 15 ml',
      eng: ['99 % d’origine naturelle', '8 % d’ingrédients bio', 'Vegan'],
      accroche: 'Un regard <b>plus lisse</b>, une peau <b>plus ferme</b>.',
      points: [
        'Un complexe de peptides, de petites chaînes d’acides aminés, stimule la fermeté de la peau et aide à lisser les ridules et les pattes-d’oie.',
        'Les vitamines C et E protègent le contour de l’œil des agressions extérieures et ravivent l’éclat du regard.',
        'Une texture légère qui pénètre facilement, sans film gras, parfaite le matin sous le maquillage.'
      ],
      pour: 'Idéale pour les ridules, les pattes-d’oie et le manque de fermeté du contour des yeux. Le matin et le soir.',
      duree: 'Une petite quantité suffit pour tout le contour des yeux.'
    },
    'calm-balance-jour': {
      gamme: 'balance', type: 'Crème de jour',
      photo: 'mf-calm-balance-jour.webp', net: true, cm: 14.5,
      sous: 'Crème de jour apaisante<br>Aloe vera · 50 ml',
      eng: ['100 % d’origine naturelle', '22 % d’ingrédients bio', 'Vegan', 'Sans parfum'],
      accroche: 'Moins de <b>rougeurs</b>, plus de <b>confort</b>, toute la journée.',
      points: [
        'Le jus d’aloe vera, premier ingrédient de la formule, apaise les sensations d’inconfort et atténue visiblement l’apparence des rougeurs.',
        'L’acide hyaluronique et le Sodium PCA retiennent l’eau dans la peau, pour une hydratation qui dure.',
        'L’huile de jojoba soutient la barrière cutanée. Une crème légère et sans parfum, qui s’absorbe vite et sans fini gras.'
      ],
      pour: 'Idéale pour les peaux sensibles, réactives ou sujettes aux rougeurs. Le matin.',
      duree: 'Une pression suffit pour tout le visage.'
    },
    'calm-balance-nuit': {
      gamme: 'balance', type: 'Crème de nuit',
      photo: 'mf-calm-balance-nuit.webp', net: true, cm: 14.5,
      sous: 'Crème de nuit apaisante<br>Aloe vera · Algues · 50 ml',
      eng: ['99 % d’origine naturelle', '42 % d’ingrédients bio', 'Vegan', 'Sans parfum'],
      accroche: 'Une peau <b>apaisée</b> et <b>reposée</b> au réveil.',
      points: [
        'Le jus d’aloe vera et les algues rouges calment les irritations et atténuent visiblement l’apparence des rougeurs pendant le sommeil.',
        'L’acide hyaluronique hydrate durablement et renforce la barrière d’hydratation naturelle de la peau.',
        'L’huile de jojoba nourrit sans alourdir. Une texture enveloppante et sans parfum, qui respecte les peaux les plus délicates.'
      ],
      pour: 'Idéale pour les peaux sensibles, délicates ou sujettes aux rougeurs et aux irritations. Le soir.',
      duree: 'Une pression suffit pour tout le visage.'
    },
    'lumi-glow-pdrn': {
      gamme: 'bloom', type: 'Sérum booster',
      photo: 'mf-lumi-glow-pdrn.png', net: true, cm: 14,   // en ligne avec la fiche le 1er déc. (avant, la fiche n'existe pas : rien ne s'ouvre)
      grand: ['mf-lumi-glow-pdrn-flacon.png', 'mf-lumi-glow-pdrn-texture.png'],   // fiche de la pub Instagram : grande photo à faire glisser (flacon, puis texture), bouton fixé en bas
      sous: 'Sérum booster<br>PDRN vegan · Spicules · 30 ml',
      eng: ['PDRN vegan', 'Sans parfum', 'Testé sous contrôle dermatologique'],
      accroche: 'Le booster <b>anti-âge</b> qui révèle votre <b>éclat</b> dès la première application.',
      points: [
        ['Un grain de peau affiné et plus lisse.', 'Les spicules affinent la texture de la peau et aident les actifs à mieux pénétrer.'],
        ['Une peau plus ferme et lumineuse.', 'Le PDRN vegan aide la peau à se régénérer. Il ravive l’éclat des teints ternes et fatigués, et aide la peau à gagner en fermeté.'],
        ['Une peau apaisée et repulpée.', 'La centella asiatica tri-moléculaire, concentrée en ses trois molécules les plus actives, apaise la peau et préserve sa barrière protectrice. L’acide hyaluronique la repulpe et la garde hydratée.']
      ],
      picot: 'Un léger picotement peut se faire sentir à l’application. Il est tout à fait normal, c’est le signe que le soin agit.',
      pour: 'Pour tous les types de peau, idéal pour les peaux déshydratées et les teints ternes. Le soir, avant votre crème.',
      duree: 'Trois gouttes suffisent pour tout le visage. Jusqu’à 3 mois de soin, soit moins de 13 € par mois.'
    },
    'radiance-eye-cream': {
      gamme: 'bloom', type: 'Soin contour des yeux',
      photo: 'mf-radiance-eye-cream.webp', net: true, cm: 8.5,
      eng: ['100 % d’origine naturelle', '10 % d’ingrédients bio', 'Vegan'],
      accroche: 'Cernes, poches, ridules : <b>un seul soin</b> pour le contour des yeux.',
      points: [
        'Un complexe de trois extraits végétaux bio aide à atténuer l’apparence des poches et des cernes, pour un regard plus frais et reposé.',
        'L’acide hyaluronique, de plusieurs tailles de molécules, hydrate la zone délicate du contour de l’œil et lisse visiblement les ridules de déshydratation.',
        'Une crème douce et confortable, aux notes de coton et de fleurs, qui pénètre vite, sans effet gras : parfaite sous le maquillage, elle ne file pas.'
      ],
      pour: 'Idéale pour les regards fatigués, les cernes, les poches et les ridules du contour des yeux, y compris les peaux sensibles. Le matin et/ou le soir.',
      duree: 'Formule concentrée : une petite quantité suffit pour tout le contour des yeux.'
    },
    'lumiveil-cc-cream': {
      gamme: 'bloom', type: 'CC crème SPF 30',
      photo: 'mf-lumiveil-cc-cream.webp', net: true, cm: 9,   // photo du site (stick B1 + capot), recadrée et centrée comme les autres
      eng: ['98 % d’origine naturelle', 'SPF 30', 'Vegan'],
      choix: 'Votre teinte', choisir: 'Choisissez votre teinte',
      // dans le même ordre que les variantes de la fiche (B1, B2, B3, B4)
      variantes: [
        // les photos de texture de la fiche du site (Shopify)
        { cle: 'b1', label: 'B1 Clair', texture: 'https://cdn.shopify.com/s/files/1/1016/8683/7593/files/TEINTE_CLAIR_c06c07dc-44a2-4d5d-b942-164990d69865.jpg?v=1791308948' },
        { cle: 'b2', label: 'B2 Moyen', texture: 'https://cdn.shopify.com/s/files/1/1016/8683/7593/files/TEINTE_MOYENNE_ad0953ad-5a17-4603-b5ef-3c78bd357ffe.jpg?v=1791308962' },
        { cle: 'b3', label: 'B3 Hâlé',  texture: 'https://cdn.shopify.com/s/files/1/1016/8683/7593/files/HALE_a966c14d-9b78-4dc7-a661-f8a1cf5ab0c4.jpg?v=1791308743' },
        { cle: 'b4', label: 'B4 Foncé', texture: 'https://cdn.shopify.com/s/files/1/1016/8683/7593/files/FONCE_5b3e6189-9008-4c99-a85a-dbef815da88f.jpg?v=1791308970' }
      ],
      accroche: 'Un teint <b>unifié</b>, une peau <b>soignée</b>.',
      pour: 'Idéal pour les peaux sèches et sensibles qui ont besoin d’apaisement.',
      points: [
        'Une texture légère qui unifie le teint, floute les imperfections et donne à votre teint un effet glow naturel.',
        'Les céramides protègent la barrière cutanée des agressions extérieures et maintiennent l’hydratation tout au long de la journée.',
        'Un vrai soin, avec la protection SPF 30 au quotidien.'
      ],
      duree: 'Format stick : il se glisse dans votre sac pour des retouches à tout moment.'
    }
  };

  /* ─── L'édition des fêtes : ?mini=coffrets ou ?mini=coffrets:temps-suspendu ─── */
  var COFFRETS = [
    { id: 'coffret-temps-suspendu', cle: 'temps-suspendu', gamme: 'Balance', couleur: '#5f7149', type: 'Coffret Rituel Lift',
      contenu: [['active-lift', 'Active Lift', '30 ml'], ['age-lift', 'Age Lift', '50 ml'], ['eye-lift', 'Eye Lift', '15 ml']],
      accroche: 'Le rituel <b>lift</b> complet, aux peptides.',
      points: [
        'Active Lift, le sérum aux peptides et à l’acide hyaluronique, aide à lisser les rides et redonne du rebond à la peau.',
        'Age Lift, la crème aux peptides et à la vitamine C, hydrate, repulpe et améliore l’apparence de fermeté.',
        'Eye Lift prend soin du contour des yeux : ridules et pattes-d’oie paraissent lissées.'
      ] },
    { id: 'coffret-rituel-de-minuit', cle: 'rituel-de-minuit', gamme: 'Bloom & Balance', couleur: '#8c5a66', type: 'Coffret Soin du Soir',
      contenu: [['fusion-balance', 'Fusion Balance', '100 ml'], ['luminescence-boost', 'Luminescence Boost', '30 ml'], ['radiance-eye-cream', 'Radiance Eye Cream', '15 ml']],
      accroche: 'Ce que votre peau fait de mieux, elle le fait <b>la nuit</b>.',
      points: [
        'Fusion Balance, le démaquillant biphasé, dissout le maquillage, même waterproof, sans frotter ni tirailler.',
        'Luminescence Boost, à l’acide hyaluronique, à la vitamine C et à des actifs stimulants d’origine naturelle, travaille la fermeté et l’éclat : il donne à la peau plus de souplesse et de rebond.',
        'Radiance Eye Cream atténue l’apparence des poches et des cernes, pour un regard plus frais. Idéale sous le maquillage, elle ne file pas.'
      ] },
    { id: 'coffret-nouvelle-aube', cle: 'nouvelle-aube', gamme: 'Balance', couleur: '#5f7149', type: 'Coffret Peau Neuve',
      contenu: [['aha-balance-peel', 'AHA Balance Peel', '30 ml'], ['active-lift', 'Active Lift', '30 ml'], ['hydra-balance', 'Hydra Balance', '30 ml']],
      accroche: 'Une peau <b>neuve</b>, lisse et lumineuse.',
      points: [
        'AHA Balance Peel exfolie sans agresser : il associe un AHA doux à l’acide hyaluronique et aux extraits de thé blanc et de sauge, pour lisser le grain de peau tout en préservant son hydratation.',
        'Active Lift, aux peptides, aide à lisser les ridules et redonne du rebond.',
        'Hydra Balance, à l’acide hyaluronique multimoléculaire, hydrate à plusieurs niveaux de la peau : elle est repulpée, souple et confortable.'
      ] },
    { id: 'coffret-velours-dhiver', cle: 'velours-dhiver', gamme: 'Bloom & Balance', couleur: '#7a2a52', type: 'Coffret Sérums Fermeté',
      contenu: [['bakuchiol-elixir', 'Bakuchiol Elixir', '30 ml'], ['active-lift', 'Active Lift', '30 ml'], ['luminescence-boost', 'Luminescence Boost', '30 ml']],
      accroche: 'L’alliance <b>fermeté</b>, pour une peau de velours.',
      points: [
        'Bakuchiol Elixir, l’alternative au rétinol, stimule le collagène et favorise le renouvellement cellulaire : la peau paraît plus lisse, sans être agressée.',
        'Active Lift, aux peptides et à l’acide hyaluronique, aide à lisser les rides et redonne du rebond à la peau.',
        'Luminescence Boost, à l’acide hyaluronique, à la vitamine C et à des actifs stimulants d’origine naturelle, travaille la fermeté et l’éclat : il donne à la peau plus de souplesse et de rebond.'
      ] },
    { id: 'coffret-lumiere-dhiver', cle: 'lumiere-dhiver', gamme: 'Bloom', couleur: '#a65a63', type: 'Coffret Rituel Éclat',
      contenu: [['radiance-serum', 'Radiance C Serum', '30 ml'], ['lumibloom-arbutin', 'Lumi-Bloom Arbutin', '30 ml']],
      accroche: 'L’<b>éclat</b> et un teint plus uniforme, tout l’hiver.',
      points: [
        'Radiance C Serum, l’antioxydant hydratant à la vitamine C stabilisée haute tolérance, aide la peau à se défendre contre le stress oxydatif.',
        'Lumi-Bloom Arbutin, à l’alpha-arbutine, aide à atténuer l’apparence des taches brunes et révèle l’éclat.',
        'Ensemble, ils unifient le teint et révèlent une peau plus lumineuse, tout en maintenant l’hydratation.'
      ] }
  ];

  /* ─── Les lignes mises en avant (structure de fiche enrichie) ─── */
  var LIGNES = {
    cellular: {
      badge: 'LA LIGNE CELLULAR', titre: 'LA ROUTINE CELLULAR',
      etude: 'Pourcentage de femmes ayant constaté le résultat. Étude menée par un laboratoire indépendant sur 20 femmes, pendant 8 semaines.',
      routine: 'routine-essentielle',   // les 3 soins ensemble (99 €)
      // [soin, ce que c'est, hauteur réelle en cm] — les vignettes gardent les vraies proportions
      soins: [['cellular-reveal', 'Sérum · 30 ml', 10.5], ['cellular-renew', 'Crème · 50 ml', 14.5], ['cellular-eye-restore', 'Yeux · 15 ml', 7.5]],
      courts: { 'cellular-eye-restore': 'Eye Restore' }
    }
  };

  var ids = ((new URLSearchParams(location.search)).get('mini') || '').split(',')
    .map(function(s){ return s.trim(); }).filter(Boolean).slice(0, 3);
  if(!ids.length) return;
  var choixLien = {};   // ?mini=lumiveil-cc-cream:b2 → teinte B2 déjà choisie
  ids = ids.map(function(x){ var k = x.split(':'); if(k[1]) choixLien[k[0]] = k[1].toLowerCase(); return k[0]; });
  var collection = ids[0] === 'coffrets';

  /* ─── Outils ─── */
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function nb(p){ var m = String(p || '').replace(',', '.').match(/[\d.]+/); return m ? parseFloat(m[0]) : 0; }
  function euros(n){ return n.toFixed(2).replace('.', ',') + ' €'; }
  function insec(t){ return esc(t).replace(/ (%|€)/g, ' $1'); }
  var NOMBRES = ['', 'un', 'deux', 'trois'];

  function charger(fichiers, fin){
    var i = 0;
    (function suivant(){
      if(i >= fichiers.length) return fin();
      var f = fichiers[i++];
      if(document.querySelector('script[src*="' + f + '"]')) return suivant();
      var s = document.createElement('script'); s.src = BASE + f;
      s.onload = s.onerror = suivant;
      (document.body || document.head).appendChild(s);
    })();
  }
  function ficheComplete(id){
    function ouvrir(){ if(typeof window.ebFicheOpen === 'function' && window.EB_PRODUITS && window.EB_PRODUITS[id]){ window.ebFicheOpen(id); return true; } return false; }
    if(ouvrir()) return;
    charger(['produits-data-test.js', 'produits-balance-test.js', 'avis-engine.js', 'fiche-engine.js'], function(){
      var n = 0, t = setInterval(function(){ if(ouvrir() || ++n > 40) clearInterval(t); }, 150);
    });
  }
  // fiche vue : envoyée à TikTok seulement si la cliente a accepté les cookies
  // (si elle accepte après l'ouverture, on l'envoie à ce moment-là)
  var vues = {};
  function suivreVue(id, d){
    if(vues[id]) return;
    var essais = 0;
    (function tenter(){
      if(window.ttq && typeof window.ttq.track === 'function'){ vues[id] = true; envoyerVue(id, d); return; }
      if(++essais < 90) setTimeout(tenter, 1000);
    })();
  }
  function envoyerVue(id, d){
    try {
      if(window.ttq && typeof window.ttq.track === 'function'){
        var v = nb(d.prix);
        window.ttq.track('ViewContent', { contents: [{ content_id: String(d.variantId || id), content_type: 'product', content_name: d.nom, quantity: 1, price: v }], content_type: 'product', currency: 'EUR', value: v });
      }
    } catch(e){}
  }

  /* ─── Styles ─── */
  var css = ''
  + '#ebmf-v{position:fixed;inset:0;z-index:2147482000;background:rgba(0,0,0,.28);opacity:0;transition:opacity .4s ease;pointer-events:none}'
  + '#ebmf-v.on{opacity:1;pointer-events:auto}'
  + '#ebmf:not(.on){pointer-events:none}'
  + '#ebmf{position:fixed;z-index:2147482001;left:50%;bottom:0;width:min(480px,100vw);max-height:92vh;max-height:92dvh;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;box-sizing:border-box;background:#f6f4f0;border-radius:22px 22px 0 0;padding:10px 22px calc(24px + env(safe-area-inset-bottom));transform:translate(-50%,102%);transition:transform .5s cubic-bezier(.22,.8,.24,1);font-family:Montserrat,sans-serif;color:#111;text-align:left;box-shadow:0 -12px 40px rgba(0,0,0,.14)}'
  + '#ebmf.on{transform:translate(-50%,0)}'
  + '#ebmf *{box-sizing:border-box}'
  + '#ebmf .mf-grip{width:38px;height:4px;border-radius:4px;background:#d6d0c6;margin:0 auto 12px}'
  + '#ebmf .mf-x{position:absolute;top:14px;right:18px;width:34px;height:34px;border-radius:50%;border:1px solid rgba(0,0,0,.12);background:transparent;display:flex;align-items:center;justify-content:center;font:300 19px Montserrat,sans-serif;color:#111;cursor:pointer;padding:0;line-height:1}'
  + '#ebmf .mf-k{font-size:8.5px;font-weight:600;letter-spacing:.38em;color:#7a7268;margin:6px 0 12px;padding-right:44px}'
  + '#ebmf .mf-off{background:#ebe5db;border-radius:10px;padding:11px 14px;font-size:11px;line-height:1.45;color:#2a2622;margin:0 46px 14px 0}'
  + '#ebmf .mf-k + .mf-off{margin-right:0}'
  + '#ebmf .mf-off b{font-weight:700}'
  + '#ebmf .mf-sur{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:7px 10px;margin-top:9px;padding-top:9px;border-top:1px solid rgba(0,0,0,.07)}'
  + '#ebmf .mf-sur span{font-size:9px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;color:#6b6259;white-space:nowrap}'
  + '#ebmf .mf-pay{display:flex;gap:4px}'
  + '#ebmf .mf-pay img{display:block;height:19px;width:auto}'
  + '#ebmf .mf-vgs{display:flex;gap:10px;margin-bottom:2px}'
  + '#ebmf .mf-vg{flex:1;border:1px solid rgba(0,0,0,.1);border-radius:14px;padding:6px;background:#f6f4f0;opacity:.55;cursor:pointer;transition:opacity .25s,border-color .25s}'
  + '#ebmf .mf-vg.on{border:1.5px solid #111;opacity:1}'
  + '#ebmf .mf-vph{height:84px;border-radius:10px;background:#efece6;display:flex;align-items:center;justify-content:center;overflow:hidden}'
  + '#ebmf .mf-vph img{width:100%;height:100%;object-fit:contain;transform:scale(.88);mix-blend-mode:darken}'
  + '#ebmf .mf-haut{display:flex;gap:16px;align-items:center;margin-top:2px}'
  + '#ebmf .mf-ph{width:112px;height:142px;border-radius:14px;background:#efece6;display:flex;align-items:center;justify-content:center;flex:none;overflow:hidden}'
  + '#ebmf .mf-ph img{width:100%;height:100%;object-fit:contain;transform:scale(.88);mix-blend-mode:darken}'
  + '#ebmf .mf-g{font-size:8.5px;font-weight:600;letter-spacing:.34em;margin-top:14px}'
  + '#ebmf .mf-haut .mf-g{margin-top:0}'
  + '#ebmf .mf-ph.mf-net{background:#f5f4f0;border:1px solid rgba(0,0,0,.08)}'
  + '#ebmf .mf-net img{transform:none;mix-blend-mode:normal;object-fit:cover;transform-origin:50% 95%}'
  + '#ebmf .mf-vgs.mf-duo{display:grid;grid-template-columns:repeat(2,calc((100% - 20px) / 3));justify-content:center;gap:10px}'
  + '#ebmf .mf-duo .mf-vg{padding:4px;border-radius:12px}'
  + '#ebmf .mf-duo .mf-vph{height:auto;aspect-ratio:3/4;border-radius:9px;background:#f5f4f0}'
  + '#ebmf .mf-duo .mf-vph.mf-net{border:0}'
  + '#ebmf .mf-n{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:16px;font-weight:700;letter-spacing:.06em;margin:5px 0 4px;line-height:1.25}'
  + '#ebmf .mf-np{font-size:14px;font-weight:500;letter-spacing:.03em;white-space:nowrap}'
  + '#ebmf .mf-s{font-size:11px;color:#6b645b;line-height:1.5}'
  + '#ebmf .mf-eng{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0}'
  + '#ebmf .mf-eng span{border:1px solid rgba(0,0,0,.18);padding:5px 8px;font-size:7.5px;font-weight:600;letter-spacing:.18em;text-transform:uppercase}'
  + '#ebmf .mf-acc{font-size:18px;font-weight:300;line-height:1.3;margin:14px 0 8px}'
  + '#ebmf .mf-acc b{font-weight:700}'
  + '#ebmf .mf-pts{list-style:none;margin:0 0 12px;padding:0;border-top:1px solid rgba(0,0,0,.08)}'
  + '#ebmf .mf-pts li{display:flex;gap:12px;padding:8px 0;border-bottom:1px solid rgba(0,0,0,.08);font-size:11.5px;line-height:1.5;color:#2a2622;margin:0}'
  + '#ebmf .mf-pts li span{font-size:8.5px;font-weight:600;letter-spacing:.2em;padding-top:3px;flex:none}'
  + '#ebmf .mf-dur{font-size:10.5px;color:#6b645b;margin:0 0 14px;line-height:1.5}'
  + '#ebmf button.mf-b{width:100%;display:flex;justify-content:space-between;align-items:center;height:54px;margin:0;padding:0 20px;background:#111;color:#fff;border:1px solid #111;border-radius:0;font:600 10.5px Montserrat,sans-serif;letter-spacing:.26em;cursor:pointer;-webkit-appearance:none;appearance:none}'
  + '#ebmf .mf-l2{display:flex;align-items:center;gap:14px}'
  + '#ebmf button.mf-b1{flex:1;display:flex;justify-content:space-between;align-items:center;height:44px;margin:0;padding:0 16px;background:transparent;color:#111;border:1px solid #111;border-radius:0;font:600 9.5px Montserrat,sans-serif;letter-spacing:.22em;cursor:pointer;-webkit-appearance:none;appearance:none}'
  + '#ebmf .mf-lien{display:inline-block;background:none;border:0;padding:0;font:600 9.5px Montserrat,sans-serif;letter-spacing:.24em;color:#111;text-decoration:underline;text-underline-offset:5px;cursor:pointer;white-space:nowrap}'
  + '#ebmf .mf-c{text-align:center;margin-top:16px}'
  + '#ebmf .mf-sep{height:1px;background:rgba(0,0,0,.1);margin:16px 0}'
  + '#ebmf .mf-vgs.mf-4{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}'
  + '#ebmf .mf-4 .mf-vg{padding:4px;border-radius:12px}'
  + '#ebmf .mf-4 .mf-vph{height:auto;aspect-ratio:3/4;border-radius:9px}'
  + '#ebmf .mf-4 .mf-vph img{transform:none;object-fit:cover}'
  + '#ebmf .mf-ec{font-size:10.5px;color:#8a8278;margin:0 0 12px}'
  + '#ebmf .mf-ec s{color:#8a8278}'
  + '#ebmf .mf-cs{display:grid;gap:10px;grid-template-columns:repeat(3,1fr)}'
  + '#ebmf .mf-cs2{grid-template-columns:repeat(2,calc((100% - 20px) / 3));justify-content:center}'   // 2 soins : mêmes vignettes que les autres, centrées
  + '#ebmf .mf-ci{display:flex;flex-direction:column;text-align:center}'
  + '#ebmf .mf-cph{aspect-ratio:3/4;border-radius:12px;overflow:hidden;background:#f5f4f0;border:1px solid rgba(0,0,0,.08)}'
  + '#ebmf .mf-cph img{display:block;width:100%;height:100%;object-fit:cover}'
  + '#ebmf .mf-cn{flex:1;font-size:9px;font-weight:600;letter-spacing:.14em;line-height:1.35;margin-top:8px}'
  + '#ebmf .mf-ci em{display:block;font-style:normal;font-size:9px;color:#8a8278;margin-top:2px;letter-spacing:.08em}'
  + '#ebmf .mf-off2{margin:12px 0 16px}'
  + '#ebmf .mf-tl{font-size:8px;font-weight:600;letter-spacing:.32em;color:#7a7268;margin:16px 0 8px}'
  + '#ebmf .mf-chs{display:grid;grid-template-columns:1fr 1fr;gap:6px}'
  + '#ebmf button.mf-ch{display:flex;align-items:center;gap:8px;margin:0;padding:9px 10px;background:transparent;border:1px solid rgba(0,0,0,.18);border-radius:0;color:#111;font:600 9px Montserrat,sans-serif;letter-spacing:.16em;cursor:pointer;text-align:left;-webkit-appearance:none;appearance:none}'
  + '#ebmf button.mf-ch i{width:14px;height:14px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}'
  + '#ebmf button.mf-ch.on{background:#111;color:#fff;border-color:#111}'
  + '#ebmf button.mf-ch b{font-weight:600}'
  + '#ebmf .mf-chs.tx{grid-template-columns:repeat(4,1fr)}'
  + '#ebmf .mf-chs.tx button.mf-ch{flex-direction:column;align-items:stretch;gap:7px;padding:5px 5px 8px;text-align:center;letter-spacing:.12em;font-size:8.5px}'
  + '#ebmf .mf-tx{display:block;width:100%;aspect-ratio:1/1;background:#efece6 center/cover no-repeat}'
  + '#ebmf .mf-badge{display:inline-block;font-size:8px;font-weight:700;letter-spacing:.3em;color:#fff;padding:6px 10px;border-radius:4px;margin:0 0 12px}'
  + '#ebmf .mf-acc2{font-size:19px;margin:16px 0 4px}'
  + '#ebmf .mf-etu{font-size:13px;font-weight:700;margin:0 0 4px}'
  + '#ebmf .mf-res>div{display:flex;align-items:baseline;gap:12px;border-bottom:1px solid rgba(0,0,0,.08);padding:9px 0;font-size:13.5px;line-height:1.35}'
  + '#ebmf .mf-res i{font-style:normal;font-size:12px;font-weight:800;width:42px;flex:none}'
  + '#ebmf .mf-src{font-size:9.5px;font-style:italic;color:#8a8278;line-height:1.45;margin:8px 0 0}'
  + '#ebmf .mf-pq p{font-size:12px;line-height:1.55;color:#2a2622;margin:0 0 8px}'
  + '#ebmf .mf-rt{background:#fff;border:1px solid rgba(0,0,0,.07);border-radius:16px;padding:14px}'
  + '#ebmf .mf-rvs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}'
  + '#ebmf .mf-rv{text-align:center}'
  + '#ebmf .mf-rv[data-mf-soin]{cursor:pointer}'
  + '#ebmf .mf-rim{aspect-ratio:3/4;border-radius:10px;background:#f5f4f0;overflow:hidden;position:relative;border:1.5px solid transparent;box-sizing:border-box}'
  + '#ebmf .mf-rv.on .mf-rim{border-color:#111}'
  + '#ebmf .mf-rim img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;transform-origin:50% 95%}'
  + '#ebmf .mf-rv b{display:block;font-size:8px;font-weight:700;letter-spacing:.12em;margin-top:7px;line-height:1.35}'
  + '#ebmf .mf-rv em{display:block;font-style:normal;font-size:8.5px;color:#8a8278;margin-top:2px}'
  + '#ebmf .mf-rt p{font-size:12px;line-height:1.5;margin:12px 0}'
  + '#ebmf button.mf-b2{width:100%;display:flex;justify-content:space-between;align-items:center;height:48px;margin:0;padding:0 16px;background:transparent;color:#111;border:1.5px solid #111;border-radius:0;font:700 9.5px Montserrat,sans-serif;letter-spacing:.2em;cursor:pointer;-webkit-appearance:none;appearance:none}'
  + '#ebmf .mf-eco{font-size:10.5px;color:#7a7268;text-align:center;margin-top:8px}'
  + '#ebmf .mf-eco s{color:#8a8278}'
  + '#ebmf .mf-coll{position:sticky;bottom:calc(-24px - env(safe-area-inset-bottom));margin:0 -22px calc(-24px - env(safe-area-inset-bottom));padding:12px 22px calc(14px + env(safe-area-inset-bottom));background:#f6f4f0;border-top:1px solid rgba(0,0,0,.06);z-index:2}'
  + '#ebmf .mf-coll .mf-c{margin-top:10px}'
  + '#ebmf .mf-pour{font-size:11.5px;font-style:italic;color:#6b645b;margin:-2px 0 10px;line-height:1.5}'
  + '#ebmf button.mf-b.off{background:#e4dfd7;border-color:#e4dfd7;color:#7a7268}'
  + '#ebmf button.mf-b1.off{border-color:rgba(0,0,0,.25);color:#7a7268}'
  + '#ebmf .mf-gd{position:relative;margin:4px -22px 0}'
  + '#ebmf .mf-gdr{cursor:pointer;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none}'
  + '#ebmf .mf-gdr::-webkit-scrollbar{display:none}'
  + '#ebmf .mf-gdr img{flex:none;width:100%;aspect-ratio:1/1;object-fit:cover;display:block;scroll-snap-align:start}'
  + '#ebmf .mf-pts2{display:flex;justify-content:center;gap:7px;margin:10px 0 2px}'
  + '#ebmf .mf-pts2 i{cursor:pointer;width:6px;height:6px;border-radius:50%;background:#111;opacity:.2;transition:opacity .25s}'
  + '#ebmf .mf-pts2 i.on{opacity:.8}'
  + '#ebmf .mf-gd + .mf-pts2 + .mf-g{margin-top:12px}'
  + '#ebmf .mf-pt{display:block;font-weight:700;color:#111;margin-bottom:2px}'
  + '#ebmf .mf-picot{font-size:9.5px;font-style:italic;color:#6b645b;line-height:1.5;margin:-2px 0 8px}'
  + '#ebmf .mf-fin{font-size:8.5px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#6b645b;margin:12px 0 0;line-height:1.7}'
  + '@media (prefers-reduced-motion:reduce){#ebmf,#ebmf-v{transition:none}}';

  var voile, panneau, actif = 0, produits = [];

  function photoDe(p){
    var v = p.m.variantes;
    if(v && p.sel >= 0 && v[p.sel].photo) return BASE + v[p.sel].photo;
    if(p.m.photo === 'site'){ var u = (p.d.media && p.d.media.miniature) || ''; return u + (u.indexOf('?') < 0 ? '?' : '&') + 'width=500'; }
    return BASE + p.m.photo;
  }
  /* ─── Agrandir un soin trop petit dans sa photo (ex. Lumi-Veil) ───
     On repère où est le soin dans la photo (zone qui n'est pas du fond),
     puis on l'agrandit pour qu'il occupe 90 % de la hauteur du cadre.
     Si la photo ne peut pas être analysée, elle reste affichée comme avant. */
  var zones = {};
  function zoneDe(src, fin){
    if(zones[src] !== undefined) return fin(zones[src]);
    var im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = function(){
      try {
        var k = Math.min(1, 240 / Math.max(im.naturalWidth, im.naturalHeight));
        var w = Math.max(1, Math.round(im.naturalWidth * k)), h = Math.max(1, Math.round(im.naturalHeight * k));
        var c = document.createElement('canvas'); c.width = w; c.height = h;
        var x = c.getContext('2d'); x.drawImage(im, 0, 0, w, h);
        var px = x.getImageData(0, 0, w, h).data;
        var f = [px[0], px[1], px[2]], transparent = px[3] < 250;
        var x0 = w, x1 = -1, y0 = h, y1 = -1;
        for(var y = 0; y < h; y++) for(var i = 0; i < w; i++){
          var o = (y * w + i) * 4;
          var plein = transparent ? px[o + 3] > 24 : (Math.abs(px[o] - f[0]) + Math.abs(px[o + 1] - f[1]) + Math.abs(px[o + 2] - f[2])) > 24;
          if(plein){ if(i < x0) x0 = i; if(i > x1) x1 = i; if(y < y0) y0 = y; if(y > y1) y1 = y; }
        }
        zones[src] = x1 < 0 ? null : { x: x0 / w, y: y0 / h, w: (x1 - x0 + 1) / w, h: (y1 - y0 + 1) / h, r: im.naturalWidth / im.naturalHeight };
      } catch(e){ zones[src] = null; }
      fin(zones[src]);
    };
    im.onerror = function(){ zones[src] = null; fin(null); };
    im.src = src;
  }
  function cadrer(){
    if(!panneau) return;
    [].forEach.call(panneau.querySelectorAll('img[data-cadrer]'), function(img){
      zoneDe(img.src, function(z){
        var cadre = img.parentNode; if(!z || !cadre || !cadre.isConnected) return;
        var b = cadre.getBoundingClientRect(); if(!b.width || !b.height) return;
        var frac = parseFloat(img.getAttribute('data-frac')) || 0;
        var hImg = frac ? b.height * frac / z.h : Math.min(b.height * .9 / z.h, b.width * .9 / (z.w * z.r));   // hauteur de la photo entière
        var wImg = hImg * z.r;
        var haut = frac ? b.height * .95 - (z.y + z.h) * hImg : b.height / 2 - (z.y + z.h / 2) * hImg;   // à 2 soins : posé sur la même ligne que l'autre
        cadre.style.position = 'relative';
        img.style.cssText = 'position:absolute;max-width:none;object-fit:fill;transform:none;width:' + wImg + 'px;height:' + hImg + 'px;'
          + 'left:' + (b.width / 2 - (z.x + z.w / 2) * wImg) + 'px;top:' + haut + 'px';
      });
    });
  }
  function varianteId(p){ return p.m.variantes ? (p.sel >= 0 ? p.d.variantes[p.sel].variantId : null) : p.d.variantId; }
  function choixHTML(p){
    var v = p.m.variantes; if(!v) return '';
    return '<div class="mf-tl">' + esc(p.m.choix.toUpperCase()) + '</div><div class="mf-chs' + (v[0].texture ? ' tx' : '') + '">'
      + v.map(function(x, i){ return '<button type="button" class="mf-ch' + (i === p.sel ? ' on' : '') + '" data-choix="' + p.i + ':' + i + '">' + (x.texture ? '<span class="mf-tx" style="background-image:url(' + (/^https?:/.test(x.texture) ? x.texture + '&width=240' : BASE + x.texture) + ')"></span>' : '<i style="background:' + x.couleur + '"></i>') + '<b>' + esc(x.label.toUpperCase()) + '</b></button>'; }).join('')
      + '</div>';
  }
  function blocLigne(p){
    var m = p.m, d = p.d, L = LIGNES[m.ligne], P = window.EB_PRODUITS || {}, vert = COULEUR[m.gamme];
    var h = '<div class="mf-badge" style="background:' + vert + '">' + esc(L.badge) + '</div>'
      + '<div class="mf-haut"><div class="mf-ph mf-net"><img src="' + photoDe(p) + '" alt="' + esc(d.nom) + ' ELKHA.B"></div><div>'
      + '<div class="mf-g" style="color:' + vert + '">' + esc((m.gamme === 'balance' ? 'Balance' : 'Bloom').toUpperCase() + ' · ' + m.type.toUpperCase()) + '</div>'
      + '<div class="mf-n"><span>' + esc(d.nom.toUpperCase()) + '</span></div>'
      + '<div class="mf-s">' + (m.sous || esc(d.sousTitre || '').split(' · ').join('<br>') + ((d.details && d.details[0]) ? ' · ' + esc(d.details[0]) : '')) + '</div></div></div>'
      + '<div class="mf-eng">' + m.eng.map(function(e){ return '<span>' + insec(e) + '</span>'; }).join('') + '</div>'
      + '<div class="mf-acc mf-acc2">' + m.accroche + '</div>'
      + '<div class="mf-tl">LES RÉSULTATS</div>'
      + '<div class="mf-etu" style="color:' + vert + '">Les études ont montré :</div>'
      + '<div class="mf-res">' + m.resultats.map(function(r){ return '<div><i style="color:' + vert + '">' + r[0] + '\u00a0%</i><span>' + r[1] + '</span></div>'; }).join('') + '</div>'
      + '<div class="mf-src">' + esc(L.etude) + '</div>'
      + '<div class="mf-tl">POURQUOI ÇA MARCHE</div>'
      + '<div class="mf-pq">' + m.pourquoi.map(function(t){ return '<p>' + esc(t) + '</p>'; }).join('') + '</div>';
    // la routine complète
    var R = P[L.routine], autres = L.soins.filter(function(s){ return s[0] !== p.id && P[s[0]]; });
    var hMax = Math.max.apply(null, L.soins.map(function(s){ return s[2]; }));
    var somme = L.soins.reduce(function(t, s){ return t + (P[s[0]] ? nb(P[s[0]].prix) : 0); }, 0);
    h += '<div class="mf-tl">' + esc(L.titre) + '</div><div class="mf-rt"><div class="mf-rvs">'
      + L.soins.map(function(s){
          var x = P[s[0]]; if(!x) return '';
          var nom = (L.courts[s[0]] || x.nom).toUpperCase();
          return '<div class="mf-rv' + (s[0] === p.id ? ' on' : '') + '"' + (s[0] !== p.id && MINI[s[0]] ? ' data-mf-soin="' + s[0] + '" role="button" tabindex="0"' : '') + '><div class="mf-rim"><img src="' + BASE + 'mf-' + s[0] + '.webp" style="transform:scale(' + (s[2] / hMax) + ')" alt="' + esc(x.nom) + ' ELKHA.B" loading="lazy"></div>'
            + '<b>' + esc(nom) + '</b><em>' + esc(s[1]) + '</em></div>';
        }).join('') + '</div>'
      + '<p>Associé à ' + autres.map(function(s){ return '<b>' + esc(P[s[0]].nom) + '</b>'; }).join(' et ') + ', vous avez une routine rapide et efficace, pour une évolution de peau remarquée.</p>';
    if(R && R.variantId){
      var prixR = nb(R.prix);
      h += '<button type="button" class="mf-b2" data-routine="' + R.variantId + '"><span>AJOUTER LA ROUTINE COMPLÈTE</span><span>' + euros(prixR) + '</span></button>'
        + '<div class="mf-eco">' + (somme - prixR >= 1 ? 'au lieu de <s>' + euros(somme) + '</s> · ' : '') + (prixR >= SEUIL_LIVRAISON || LIVRAISON_OFFERTE ? '<b>livraison offerte</b>' : 'livraison offerte dès ' + SEUIL_LIVRAISON + '\u00a0€') + '</div>';
    }
    h += '</div><div class="mf-dur" style="margin-top:16px">' + insec(m.duree) + '</div>'
      + '<div class="mf-coll"><button type="button" class="mf-b" data-ajout="' + p.i + '"><span>AJOUTER ' + (/crème/i.test(m.type) ? 'LA CRÈME' : /yeux/i.test(m.type) ? 'LE SÉRUM' : 'LE SÉRUM') + '</span><span>' + euros(nb(d.prix)) + '</span></button>'
      + '<div class="mf-c"><button type="button" class="mf-lien" data-mf-fiche="' + esc(p.id) + '">VOIR LA FICHE COMPLÈTE</button></div></div>';
    return h;
  }

  function blocProduit(p, multi){
    var m = p.m, d = p.d;
    if(!multi && m.ligne && LIGNES[m.ligne]) return blocLigne(p);
    var tete = '<div class="mf-g" style="color:' + COULEUR[m.gamme] + '">' + esc((m.gamme === 'balance' ? 'Balance' : 'Bloom').toUpperCase() + ' · ' + m.type.toUpperCase()) + '</div>'
      + '<div class="mf-n"><span>' + esc(d.nom.toUpperCase()) + '</span>' + (multi ? '<span class="mf-np">' + euros(nb(d.prix)) + '</span>' : '') + '</div>'
      + '<div class="mf-s">' + (m.sous || esc(d.sousTitre || '').split(' · ').join('<br>') + ((d.details && d.details[0]) ? ' · ' + esc(d.details[0]) : '')) + '</div>';
    if(!multi && m.grand) return blocGrand(p, tete);
    var h = multi ? tete
      : '<div class="mf-haut"><div class="mf-ph' + (p.m.net ? ' mf-net' : '') + '"><img src="' + photoDe(p) + '"' + (p.m.cadrer ? ' data-cadrer="1"' : '') + ' alt="' + esc(d.nom) + ' ELKHA.B"></div><div>' + tete + '</div></div>';
    h += '<div class="mf-eng">' + m.eng.map(function(e){ return '<span>' + insec(e) + '</span>'; }).join('') + '</div>'
      + choixHTML(p)
      + '<div class="mf-acc">' + m.accroche + '</div>'
      + (m.pour ? '<div class="mf-pour">' + esc(m.pour) + '</div>' : '')
      + (m.points ? '<ul class="mf-pts">' + m.points.map(function(t, i){ return '<li><span style="color:' + COULEUR[m.gamme] + '">0' + (i + 1) + '</span>' + esc(t) + '</li>'; }).join('') + '</ul>'
        : '<div class="mf-etu" style="color:' + COULEUR[m.gamme] + '">Les études ont montré :</div><div class="mf-res">' + m.resultats.map(function(r){ return '<div><i style="color:' + COULEUR[m.gamme] + '">' + r[0] + '\u00a0%</i><span>' + r[1] + '</span></div>'; }).join('') + '</div><div class="mf-src">' + esc(LIGNES[m.ligne].etude) + '</div>')
      + '<div class="mf-dur">' + insec(m.duree) + '</div>';
    if(multi){
      h += '<div class="mf-l2"><button type="button" class="mf-b1' + (varianteId(p) ? '' : ' off') + '" data-ajout="' + p.i + '"><span>' + (varianteId(p) ? 'AJOUTER CE SOIN' : 'CHOISIR') + '</span><span>' + euros(nb(d.prix)) + '</span></button><button type="button" class="mf-lien" data-mf-fiche="' + esc(p.id) + '">FICHE COMPLÈTE</button></div>';
    } else {
      h += '<button type="button" class="mf-b' + (varianteId(p) ? '' : ' off') + '" data-ajout="' + p.i + '"><span>' + (varianteId(p) ? (p.m.variantes ? 'AJOUTER · ' + esc(p.m.variantes[p.sel].label.split(' ')[0]) : 'AJOUTER AU PANIER') : esc(p.m.choisir.toUpperCase())) + '</span><span>' + euros(nb(d.prix)) + '</span></button>'
        + '<div class="mf-c"><button type="button" class="mf-lien" data-mf-fiche="' + esc(p.id) + '">VOIR LA FICHE COMPLÈTE</button></div>';
    }
    return h;
  }

  /* ─── Fiche « pub » (Lumi-Glow) : grande photo à faire glisser, étiquettes en ligne fine, bouton fixé en bas ─── */
  function blocGrand(p, tete){
    var m = p.m, d = p.d;
    var h = '<div class="mf-gd"><div class="mf-gdr">' + m.grand.map(function(f, i){ return '<img src="' + BASE + f + '" alt="' + esc(d.nom) + (i ? ' texture' : '') + ' ELKHA.B"' + (i ? ' loading="lazy"' : '') + '>'; }).join('') + '</div></div>'
      + '<div class="mf-pts2">' + m.grand.map(function(f, i){ return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</div>'
      + tete
      + '<div class="mf-fin">' + m.eng.map(insec).join(' · ') + '</div>'
      + '<div class="mf-acc">' + m.accroche + '</div>'
      + (m.pour ? '<div class="mf-pour">' + esc(m.pour) + '</div>' : '')
      + '<ul class="mf-pts">' + m.points.map(function(t, i){ return '<li><span style="color:' + COULEUR[m.gamme] + '">0' + (i + 1) + '</span><div>' + (Array.isArray(t) ? '<b class="mf-pt">' + esc(t[0]) + '</b>' + esc(t[1]) : esc(t)) + '</div></li>'; }).join('') + '</ul>'
      + (m.picot ? '<div class="mf-picot">' + esc(m.picot) + '</div>' : '')
      + '<div class="mf-dur">' + insec(m.duree) + '</div>'
      + '<div class="mf-coll"><button type="button" class="mf-b" data-ajout="' + p.i + '"><span>AJOUTER AU PANIER</span><span>' + euros(nb(d.prix)) + '</span></button>'
      + '<div class="mf-c"><button type="button" class="mf-lien" data-mf-fiche="' + esc(p.id) + '">VOIR LA FICHE COMPLÈTE</button></div></div>';
    return h;
  }
  /* points sous la grande photo : suivent la photo affichée */
  document.addEventListener('scroll', function(e){
    var r = e.target; if(!r.classList || !r.classList.contains('mf-gdr')) return;
    var n = Math.round(r.scrollLeft / r.clientWidth), pts = r.parentNode.nextElementSibling;
    if(pts) [].forEach.call(pts.children, function(x, i){ x.classList.toggle('on', i === n); });
  }, true);
  /* sur ordinateur (souris) : un clic sur un point ou sur la photo change de photo */
  document.addEventListener('click', function(e){
    var pt = e.target.closest && e.target.closest('#ebmf .mf-pts2 i'), ph = e.target.closest && e.target.closest('#ebmf .mf-gdr');
    var r = pt ? pt.parentNode.previousElementSibling.firstChild : ph; if(!r) return;
    var n = pt ? [].indexOf.call(pt.parentNode.children, pt) : (Math.round(r.scrollLeft / r.clientWidth) + 1) % r.children.length;
    r.scrollTo({ left: n * r.clientWidth, behavior: 'smooth' });
  });

  function blocCoffret(p){
    var m = p.m, d = p.d, P = window.EB_PRODUITS || {};
    var soins = (d.routine && d.routine.soins) || [];
    var somme = soins.reduce(function(t, s){ return t + (P[s] ? nb(P[s].prix) : 0); }, 0);
    var prix = nb(d.prix);
    var h = '<div class="mf-g" style="color:' + m.couleur + '">' + esc(m.gamme.toUpperCase() + ' · ' + m.type.toUpperCase()) + '</div>'
      + '<div class="mf-n"><span>' + esc(d.nom.toUpperCase()) + '</span><span class="mf-np">' + euros(prix) + '</span></div>'
      + (somme - prix >= 3 ? '<div class="mf-ec">Au lieu de <s>' + euros(somme) + '</s> pour les ' + NOMBRES[soins.length] + ' soins achetés séparément</div>' : '')
      + '<div class="mf-tl">DANS VOTRE COFFRET</div>'
      + '<div class="mf-cs' + (m.contenu.length < 3 ? ' mf-cs2' : '') + '">' + m.contenu.map(function(c){
          // photo du site, à la taille réelle : tous les soins à la même échelle (Age Lift 50 ml = le plus grand)
          return '<div class="mf-ci"><div class="mf-cph"><img src="' + BASE + 'coffret-' + m.cle + '-' + c[0] + '.webp" alt="' + esc(c[1]) + ' ELKHA.B, ' + esc(c[2]) + '" loading="lazy"></div>'
            + '<div class="mf-cn">' + esc(c[1].toUpperCase()) + '</div><em>' + esc(c[2]) + '</em></div>';
        }).join('') + '</div>'
      + '<div class="mf-acc">' + m.accroche + '</div>'
      + '<ul class="mf-pts">' + m.points.map(function(t, i){ return '<li><span style="color:' + m.couleur + '">0' + (i + 1) + '</span>' + esc(t) + '</li>'; }).join('') + '</ul>'
      + '<div class="mf-dur">Prêt à offrir, dans son écrin des fêtes. Quantités limitées.</div>'
      + '<button type="button" class="mf-b" data-ajout="' + p.i + '"><span>AJOUTER LE COFFRET</span><span>' + euros(prix) + '</span></button>'
      + '<div class="mf-c"><button type="button" class="mf-lien" data-mf-fiche="' + esc(p.id) + '">VOIR LE COFFRET EN DÉTAIL</button></div>';
    return h;
  }
  function photoCoffret(p){ var u = (p.d.media && (p.d.media.miniature || (p.d.media.images && p.d.media.images[0]))) || ''; return u + (u.indexOf('?') < 0 ? '?' : '&') + 'width=300'; }

  function manque(){ for(var i = 0; i < produits.length; i++){ if(!varianteId(produits[i])) return i; } return -1; }
  function dessiner(){
    var multi = produits.length > 1;
    var total = produits.reduce(function(t, p){ return t + nb(p.d.prix); }, 0);
    var h = '<div class="mf-grip"></div><button type="button" class="mf-x" aria-label="Fermer">×</button>';
    if(collection){
      var pc = produits[actif];
      h += '<div class="mf-k">L’ÉDITION DES FÊTES</div>'
        + '<div class="mf-vgs mf-4">' + produits.map(function(p, i){ return '<div class="mf-vg' + (i === actif ? ' on' : '') + '" data-vg="' + i + '" role="button" tabindex="0" aria-label="' + esc(p.d.nom) + '"><div class="mf-vph"><img src="' + photoCoffret(p) + '" alt="Coffret ' + esc(p.d.nom) + ' ELKHA.B"></div></div>'; }).join('') + '</div>'
        + encart('Édition limitée', nb(pc.d.prix), '', 'mf-off2')
        + blocCoffret(pc);
      panneau.innerHTML = h;
      return;
    }
    if(multi){
      var cmMax = 0; produits.forEach(function(p){ if(p.m && p.m.cm > cmMax) cmMax = p.m.cm; });
      var n = NOMBRES[produits.length];
      h += '<div class="mf-k">LES ' + produits.length + ' SOINS DE LA VIDÉO</div>'
        + encart('', total, 'Avec les ' + n + ' soins : ')
        + '<div class="mf-vgs mf-duo">' + produits.map(function(p, i){
            var k = (p.m.cm && cmMax) ? p.m.cm / cmMax : 1;   // le plus grand soin remplit la vignette, l'autre à sa vraie taille à côté
            var img = p.m.cadrer ? '<img src="' + photoDe(p) + '" data-cadrer="1" data-frac="' + (.86 * k) + '" alt="' + esc(p.d.nom) + ' ELKHA.B">'
              : '<img src="' + photoDe(p) + '"' + (p.m.net ? ' style="transform:scale(' + k + ')"' : '') + ' alt="' + esc(p.d.nom) + ' ELKHA.B">';
            return '<div class="mf-vg' + (i === actif ? ' on' : '') + '" data-vg="' + i + '" role="button" tabindex="0" aria-label="' + esc(p.d.nom) + '"><div class="mf-vph' + (p.m.net ? ' mf-net' : '') + '">' + img + '</div></div>';
          }).join('') + '</div>'
        + '<div class="mf-det">' + blocProduit(produits[actif], true) + '</div>'
        + '<div class="mf-sep"></div>'
        + '<button type="button" class="mf-b' + (manque() < 0 ? '' : ' off') + '" data-ajout="tout"><span>' + (manque() < 0 ? 'AJOUTER LES ' + n.toUpperCase() + ' SOINS' : esc(produits[manque()].m.choisir.toUpperCase())) + '</span><span>' + euros(total) + '</span></button>';
    } else {
      h += encart('', 0) + blocProduit(produits[0], false);
    }
    panneau.innerHTML = h;
    cadrer();
  }

  function ouvrirPanier(){
    var p = document.getElementById('ebCartPanel'), v = document.getElementById('ebCartBackdrop');
    if(p) p.classList.add('open');
    if(v) v.classList.add('open');
  }
  async function ajouter(liste, bouton){
    if(typeof window.ebCartAddItem !== 'function') return;
    var texte = bouton.innerHTML;
    bouton.disabled = true;
    bouton.innerHTML = '<span>AJOUT EN COURS…</span>';
    for(var i = 0; i < liste.length; i++){ await window.ebCartAddItem(varianteId(liste[i]), 1); }   // l'un après l'autre
    bouton.innerHTML = '<span>AJOUTÉ</span>';
    setTimeout(function(){ fermer(); ouvrirPanier(); bouton.disabled = false; bouton.innerHTML = texte; }, 450);
  }

  function fermer(){
    if(!panneau) return;
    panneau.classList.remove('on'); voile.classList.remove('on');
    document.documentElement.style.overflow = '';
    try {
      var u = new URL(location.href); u.searchParams.delete('mini');
      history.replaceState(history.state, '', u.pathname + (u.search || '') + u.hash);
    } catch(e){}
  }

  function construire(){
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    voile = document.createElement('div'); voile.id = 'ebmf-v';
    panneau = document.createElement('div'); panneau.id = 'ebmf';
    panneau.setAttribute('role', 'dialog'); panneau.setAttribute('aria-modal', 'true');
    panneau.setAttribute('aria-label', collection ? 'L’édition des fêtes ELKHA.B' : produits.map(function(p){ return p.d.nom; }).join(' et '));
    document.body.appendChild(voile); document.body.appendChild(panneau);
    voile.addEventListener('click', fermer);
    panneau.addEventListener('click', function(e){
      var t = e.target.closest('button, [data-vg], [data-mf-soin]'); if(!t) return;
      if(t.classList.contains('mf-x')) return fermer();
      if(t.hasAttribute('data-vg')){
        actif = +t.getAttribute('data-vg');
        dessiner();
        suivreVue(produits[actif].id, produits[actif].d);
        return;
      }
      if(t.hasAttribute('data-routine')){ return ajouter([{ m: {}, d: { variantId: t.getAttribute('data-routine') } }], t); }
      if(t.hasAttribute('data-mf-soin')){
        var sid = t.getAttribute('data-mf-soin'), Pp = window.EB_PRODUITS || {};
        if(MINI[sid] && Pp[sid]){ produits = [{ id: sid, m: MINI[sid], d: Pp[sid], i: 0, sel: -1 }]; actif = 0; dessiner(); panneau.scrollTop = 0; suivreVue(sid, Pp[sid]); }
        return;
      }
      if(t.hasAttribute('data-mf-fiche')){ var id = t.getAttribute('data-mf-fiche');   // nom à part : « data-fiche » est intercepté par fiche-engine.js, qui ouvrait la fiche DERRIÈRE la mini-fiche
        fermer(); return ficheComplete(id); }
      if(t.hasAttribute('data-choix')){
        var c = t.getAttribute('data-choix').split(':');
        produits[+c[0]].sel = +c[1];
        var haut = panneau.scrollTop; dessiner(); panneau.scrollTop = haut;
        return;
      }
      var a = t.getAttribute('data-ajout');
      if(a === 'tout'){
        var q = manque();
        if(q >= 0){ actif = q; dessiner(); var zone = panneau.querySelector('.mf-chs'); if(zone) zone.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
        return ajouter(produits, t);
      }
      if(a !== null){
        if(!varianteId(produits[+a])){ var z = panneau.querySelector('.mf-chs'); if(z) z.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
        return ajouter([produits[+a]], t);
      }
    });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') fermer(); });
    dessiner();
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ voile.classList.add('on'); panneau.classList.add('on'); }); });
    suivreVue(produits[actif].id, produits[actif].d);
  }

  /* ─── Démarrage : on attend les données des soins, puis on ouvre ─── */
  function demarrer(){
    charger(['produits-data-test.js', 'produits-balance-test.js'], function(){
      var essais = 0, t = setInterval(function(){
        var P = window.EB_PRODUITS || {};
        if(collection){
          var tous = COFFRETS.every(function(c){ return P[c.id]; });
          if(!tous && ++essais < 60) return;
          clearInterval(t);
          produits = [];
          COFFRETS.forEach(function(c){ if(P[c.id] && P[c.id].variantId) produits.push({ id: c.id, m: c, d: P[c.id], i: produits.length, sel: -1 }); });
          if(!produits.length) return;
          actif = 0;
          produits.forEach(function(p, i){ if(p.m.cle === choixLien.coffrets) actif = i; });
          construire();
          return;
        }
        var prets = ids.every(function(id){ return P[id] || !MINI[id]; });
        if(!prets && ++essais < 60) return;
        clearInterval(t);
        produits = [];
        ids.forEach(function(id){
          var m = MINI[id], d = P[id];
          if(!m || !d) return;
          if(m.variantes){
            if(!d.variantes || d.variantes.length !== m.variantes.length) return;
            var sel = -1;
            m.variantes.forEach(function(v, k){ if(v.cle === choixLien[id]) sel = k; });
            produits.push({ id: id, m: m, d: d, i: produits.length, sel: sel });
          } else if(d.variantId){
            produits.push({ id: id, m: m, d: d, i: produits.length, sel: -1 });
          }
        });
        if(!produits.length){ if(P[ids[0]]) ficheComplete(ids[0]); return; }
        construire();
      }, 150);
    });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();
