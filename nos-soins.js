// © 2026 ELKHA.B — Tous droits réservés. Reproduction interdite.
// =====================================================================
// ELKHA.B — Page « Nos soins » : les soins Bloom et Balance réunis, rangés par type
// Le contenu (titres, textes, soins) est écrit dans les 2 embeds Carrd, pour que Google le lise.
// Ce fichier fait la mise en forme : un type à la fois (comme des pages), photos à l'échelle réelle,
// barres de texture, filtre Bloom / Balance, prix à jour et ouverture des fiches.
// =====================================================================
(function(){ if(document.getElementById('eb-montserrat')) return; var l = document.createElement('link'); l.id = 'eb-montserrat'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400&display=swap'; document.head.appendChild(l); })();
(function(){
  if(window.ebNosSoins) return; window.ebNosSoins = true;

  // ───────────────────────────── RÉGLAGES ─────────────────────────────
  var REGLAGES = {
    espaceMenu: 64,          // hauteur du menu fixe : la bande des types se colle juste dessous
    fondSite: "#f5f4f0",     // couleur exacte du fond du site
    photoTelephoneHaut: "-10%",   // téléphone : remonte la photo de la bannière (les flacons au-dessus du texte, comme Balance)
    typeParDefaut: "tous",        // à l'arrivée : la vue « Tous nos soins »
    // Types sans échelle de texture (pas de phrase « du plus léger au plus riche », pas de curseur sur le côté)
    typesSansEchelle: ["protection", "masques", "tous"],
    // Fond de la bande des types (calme, dans les beiges du site)
    bande: "linear-gradient(90deg,#f8f6f1,#e2d9ca 55%,#c9bca7)",
    // Barre de texture (du plus léger au plus riche)
    barreDebut: [240, 235, 226],   // même famille que la bande des types, en plus marqué
    barreFin:   [138, 118, 92],
    base: "https://elkhabskincare.github.io/elkhab-site/",
    fichiers: ["produits-data-test.js", "produits-balance-test.js", "avis-engine.js", "fiche-engine.js"]
  };
  // ── Soins à teintes : cases de texture sur la vignette, comme sur Bloom (variante = nom exact de la variante Shopify)
  //    depart : la teinte affichée au départ (sa vignette est celle écrite dans l'embed)
  var TEINTES = {
    "radiance-protect": { depart: 0, teintes: [
      { nom: "Teinté",      variante: "TEINTÉ",      vignette: "radiance-protect-teinte",      texture: "bloom-texture-radiance-protect-teinte.png" },
      { nom: "Sans teinte", variante: "SANS TEINTE", vignette: "radiance-protect-sans-teinte", texture: "bloom-texture-radiance-protect-sans-teinte.png" } ] },
    "lumiveil-cc-cream": { depart: 1, teintes: [
      { nom: "B1 Clair", variante: "N°B1 CLAIR", vignette: "lumiveil-cc-cream-b1", texture: "bloom-texture-lumiveil-b1.png" },
      { nom: "B2 Moyen", variante: "N°B2 MOYEN", vignette: "lumiveil-cc-cream-b2", texture: "bloom-texture-lumiveil-b2.png" },
      { nom: "B3 Hâlé",  variante: "N°B3 HÂLÉ",  vignette: "lumiveil-cc-cream-b3", texture: "bloom-texture-lumiveil-b3.png" },
      { nom: "B4 Foncé", variante: "N°B4 FONCÉ", vignette: "lumiveil-cc-cream-b4", texture: "bloom-texture-lumiveil-b4.png" } ] }
  };
  var VERSION_VIGNETTES = 1;

  // ── Photo de bannière propre à un type de soin (les types absents gardent la photo de l'embed)
  //    photo : le lien de la photo (photoTel : une autre photo pour le téléphone, facultatif)
  //    cadrage : la partie de la photo à garder visible (ordinateur, puis téléphone)
  //    fond : couleur du fond derrière la photo
  var PHOTOS_TYPES = {
    tous:       { photo: REGLAGES.base + "nos-soins-tous.png", photoTel: REGLAGES.base + "nos-soins-tous-tel.png",
                  cadrage: "50% 50%", cadrageTel: "50% 50%",
                  alt: "Balance Calm Jour et Balance Calm Nuit ELKHA.B, crèmes visage pour peaux sensibles" },
    nettoyants: { photo: REGLAGES.base + "nos-soins-nettoyants.webp", cadrage: "70% 50%", cadrageTel: "68% 50%",
                  alt: "Mousse d'un nettoyant visage doux ELKHA.B : démaquillants et nettoyants" },
    lotions:    { photo: REGLAGES.base + "nos-soins-lotions.webp", photoTel: REGLAGES.base + "nos-soins-lotions-tel.webp",
                  cadrage: "100% 50%", cadrageTel: "45% 50%",
                  alt: "Gouttes de lotion sur une surface claire : lotions toniques et exfoliants visage ELKHA.B" },
    serums:     { photo: REGLAGES.base + "nos-soins-serums.webp", photoTel: REGLAGES.base + "nos-soins-serums-tel-v2.webp", fond: "#d9cab7",
                  cadrage: "60% 50%", cadrageTel: "50% 50%",
                  alt: "Goutte de sérum visage doré aux bulles fines ELKHA.B : sérums" },
    cremes:     { photo: REGLAGES.base + "nos-soins-cremes.webp", photoTel: REGLAGES.base + "nos-soins-cremes-tel-v2.webp",
                  cadrage: "100% 50%", cadrageTel: "50% 50%",
                  alt: "Texture d'un gel et d'une crème hydratante ELKHA.B : crèmes et gels visage" },
    yeux:       { photo: REGLAGES.base + "nos-soins-yeux.webp", photoTel: REGLAGES.base + "nos-soins-yeux-tel.webp", fond: "#f2e5de",
                  cadrage: "100% 50%", cadrageTel: "87% 0%",
                  alt: "Contour des yeux ELKHA.B : touches de crème appliquées sous l'œil pour hydrater et défroisser le regard" },
    masques:    { photo: REGLAGES.base + "nos-soins-masques.webp", photoTel: REGLAGES.base + "nos-soins-masques-tel.webp", fond: "#c4b2a4",
                  cadrage: "100% 35%", cadrageTel: "64% 0%",
                  alt: "Patchs yeux ELKHA.B posés sous les yeux : masques et patchs visage" },
    sensibles:  { photo: REGLAGES.base + "nos-soins-sensibles.webp", photoTel: REGLAGES.base + "nos-soins-sensibles-tel.webp", fond: "#f4e4d3",
                  cadrage: "100% 50%", cadrageTel: "57% 0%",
                  alt: "Visages de femmes à la peau sensible, en lumière douce : soins pour peaux sensibles ELKHA.B" },
    hydratation: { photo: REGLAGES.base + "nos-soins-hydratation.webp", photoTel: REGLAGES.base + "nos-soins-hydratation-tel.webp", fond: "#e8d6c6",
                  cadrage: "100% 50%", cadrageTel: "62% 50%",
                  alt: "Crème hydratante appliquée sur une peau naturelle aux taches de rousseur : soins hydratation visage ELKHA.B" },
    eclat:      { photo: REGLAGES.base + "nos-soins-eclat.webp", photoTel: REGLAGES.base + "nos-soins-eclat-tel.webp", fond: "#e8d3c2",
                  cadrage: "100% 50%", cadrageTel: "50% 0%",
                  alt: "Gros plan d'un visage à la peau lumineuse : soins éclat du teint ELKHA.B" },
    taches:     { photo: REGLAGES.base + "nos-soins-taches.webp", photoTel: REGLAGES.base + "nos-soins-taches-tel.webp", fond: "#e9d6c6",
                  cadrage: "100% 50%", cadrageTel: "60% 0%",
                  alt: "Peau aux taches de rousseur en gros plan : soins anti-taches et teint unifié ELKHA.B" },
    fermete:    { photo: REGLAGES.base + "nos-soins-fermete.webp", photoTel: REGLAGES.base + "nos-soins-fermete-tel.webp", fond: "#e6d2c1",
                  cadrage: "100% 50%", cadrageTel: "58% 50%",
                  alt: "Sérum anti-âge appliqué à la pipette près de l'œil : soins rides et fermeté ELKHA.B" },
    pores:      { photo: REGLAGES.base + "nos-soins-pores.webp", photoTel: REGLAGES.base + "nos-soins-pores-tel.webp", fond: "#ecd9ca",
                  cadrage: "100% 50%", cadrageTel: "50% 0%",
                  alt: "Peau du visage en gros plan, grain de peau et pores : soins pores et imperfections ELKHA.B" },
    protection: { photo: REGLAGES.base + "nos-soins-protection.webp", photoTel: REGLAGES.base + "nos-soins-protection-tel.webp",
                  cadrage: "100% 40%", cadrageTel: "73% 0%",
                  alt: "Femme au chapeau de paille au soleil couchant : protection solaire visage ELKHA.B" }
  };
  // ── NE RIEN MODIFIER EN DESSOUS ──────────────────────────────────────

  var root;
  (function attendre(n){
    root = document.getElementById('eb-ns');
    var suite = document.querySelectorAll('.eb-ns-suite .ens-s').length;
    // on attend que tous les embeds de la page soient lus (la suite des soins peut être répartie sur plusieurs embeds)
    if(root && ((suite && document.readyState !== 'loading') || document.readyState === 'complete' || n <= 0)) return demarrer();
    if(n > 0) setTimeout(function(){ attendre(n - 1); }, 100);
  })(40);

  function demarrer(){
  if(!root || root.getAttribute('data-pret')) return; root.setAttribute('data-pret', '1');
  // même moteur pour la page « Nos soins » (?type=) et la page « Vos besoins » (?besoin=) : réglages lus sur l'embed
  var PARAM = root.getAttribute('data-param') || 'type', LIBELLE = root.getAttribute('data-choix') || 'Type de soin';
  var DEFAUT = root.getAttribute('data-defaut') || REGLAGES.typeParDefaut;
  function esc(t){ var d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; }
  function brute(img){ return (img.getAttribute('data-src') || img.getAttribute('src') || '').replace(/([?&])width=\d+&?/, '$1').replace(/[?&]$/, ''); }

  // Les types du 2e embed rejoignent le 1er (une seule page pour la cliente)
  var zone = root.querySelector('.ens-zone') || root;
  document.querySelectorAll('.eb-ns-suite').forEach(function(su){ su.querySelectorAll('.ens-s').forEach(function(s){ zone.appendChild(s); }); su.style.display = 'none'; });

  function teinte(t){ var a = REGLAGES.barreDebut, b = REGLAGES.barreFin; return 'rgb(' + [0, 1, 2].map(function(i){ return Math.round(a[i] + (b[i] - a[i]) * t); }).join(',') + ')'; }
  // la bande reste claire longtemps et ne fonce vraiment qu'à la fin : les mots restent lisibles partout
  function tBande(x){ return x; }
  // texte noir ou clair : on garde celui qui se lit le mieux sur cette partie de la bande
  function sombre(t){
    var a = REGLAGES.barreDebut, b = REGLAGES.barreFin;
    var L = .2126 * Math.pow((a[0] + (b[0] - a[0]) * t) / 255, 2.2) + .7152 * Math.pow((a[1] + (b[1] - a[1]) * t) / 255, 2.2) + .0722 * Math.pow((a[2] + (b[2] - a[2]) * t) / 255, 2.2);
    return (L + .05) / .056 < 1.0 / (L + .05) * .98;
  }
  var CSS = ""
  + "#eb-ns{animation:none;opacity:0 !important;transition:opacity .3s ease}"
  + "#eb-ns.ens-vu{opacity:1 !important}"
  + "#eb-ns{font-family:'Montserrat',sans-serif;color:#111;max-width:none;margin:0 auto;padding:0 0 70px;text-align:center}"
  + "#eb-ns *{box-sizing:border-box}"
  + ".ens-hd{padding:72px 20px 0;max-width:760px;margin:0 auto}"
  + ".ens-k{font-size:9.5px;letter-spacing:.3em;color:#5f5a53;font-weight:600;margin:0 0 20px;text-transform:uppercase}"
  + "#eb-ns h1{font-size:30px;font-weight:600;letter-spacing:.02em;margin:0 0 22px;line-height:1.2}"
  + ".ens-in{font-size:13px;font-weight:400;line-height:1.75;color:#2a2723;margin:0 auto}"
  // la bande des types, en dégradé Bloom → Balance, collée sous le menu
  // Bannière : la photo à droite, le texte à gauche sur la couleur du mur de la photo (sans couture)
  // photo entière (pas de zoom), à droite ; à gauche, le dégradé reprend exactement les couleurs du bord de la photo
  + ".ens-ban{position:relative;height:clamp(560px,44vw,740px);display:flex;overflow:hidden;background:linear-gradient(180deg,rgb(229,198,188) 0%,rgb(213,179,167) 10%,rgb(213,180,165) 20%,rgb(212,178,166) 30%,rgb(210,178,165) 40%,rgb(209,177,164) 50%,rgb(206,172,160) 60%,rgb(219,192,182) 70%,rgb(221,192,180) 80%,rgb(209,178,164) 90%,rgb(191,161,150) 100%)}"
  + ".ens-bimg{position:absolute;right:0;top:0;height:100%;width:auto;max-width:none;aspect-ratio:1086 / 1448;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 30%);mask-image:linear-gradient(90deg,transparent 0,#000 30%)}"
  // deux calques de photo qui se fondent l'un dans l'autre (la nouvelle photo n'apparaît qu'une fois chargée)
  + ".ens-plein{position:absolute;inset:0;z-index:1;opacity:0;transition:opacity .6s ease;pointer-events:none}"
  + ".ens-cal{position:absolute;inset:0;opacity:0;transition:opacity .6s ease}"
  + ".ens-cal.ok{opacity:1}"
  + ".ens-cal img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover}"
  + ".ens-ban.ens-avec-photos .ens-bimg{opacity:0}"
  + ".ens-ban.ens-avec-photos{background:" + REGLAGES.fondSite + "}"   // plus de fond rosé de l'ancienne photo : le beige du site en attendant la photo
  + ".ens-cal.portrait img{left:auto;right:0;width:auto;aspect-ratio:1086 / 1448;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 30%);mask-image:linear-gradient(90deg,transparent 0,#000 30%)}"
  + ".ens-ban.ens-photo .ens-plein{opacity:1}"
  + ".ens-ban.ens-direct .ens-plein,.ens-ban.ens-direct .ens-cal{transition:none}"
  + ".ens-ban.ens-photo .ens-bt{flex:0 0 48%;max-width:48%}"
  + ".ens-bt{position:relative;z-index:2;flex:1 1 auto;max-width:calc(100% - clamp(560px,44vw,740px) * .62);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:" + REGLAGES.espaceMenu + "px 5% 0}"
  // mêmes tailles d'écriture que la bannière et le titre de la page Balance (« LES SOINS » / « BALANCE »)
  + "#eb-ns .ens-bk{font-size:11px;letter-spacing:.5em;font-weight:500;color:#2a2723;margin:0 0 16px;padding-left:.5em;text-transform:uppercase;line-height:1.4}"
  + ".ens-bn{font-size:46px;letter-spacing:.38em;font-weight:400;line-height:1.2;margin:0;padding-left:.38em;color:#000;text-transform:uppercase;transition:opacity .35s ease,transform .35s ease}"
  + ".ens-bg{width:120px;height:2px;margin:22px auto 0;background:linear-gradient(90deg,#fbfaf7,#e9e3d9 55%,#8f8676)}"
  + ".ens-bm{font-size:15px;font-weight:400;line-height:1.65;color:#1f1d1a;max-width:520px;margin:24px auto 0;transition:opacity .35s ease,transform .35s ease}"
  + ".ens-ban.change .ens-bn,.ens-ban.change .ens-bm{opacity:0;transform:translateY(6px)}"

  + ".ens-bar{margin-top:64px !important}"
  // téléphone : exactement comme la bannière Balance — photo sur toute la hauteur, fondu beige en bas (sans voile en haut : la photo garde ses couleurs), texte posé dessus
  + "@media(max-width:699px){.ens-ban{display:block;height:100vh;height:100svh;min-height:660px;max-height:900px;background:" + REGLAGES.fondSite + "}"
  +   ".ens-bimg{position:absolute;left:0;top:"+REGLAGES.photoTelephoneHaut+";width:100%;height:100%;aspect-ratio:auto;object-fit:cover;object-position:50% 50%;-webkit-mask-image:linear-gradient(180deg,#000 82%,transparent 100%);mask-image:linear-gradient(180deg,#000 82%,transparent 100%)}"
  +   ".ens-ban:after{content:'';position:absolute;left:0;right:0;bottom:0;height:44%;z-index:1;background:linear-gradient(180deg,rgba(245,244,240,0) 0%,rgba(245,244,240,.03) 14%,rgba(245,244,240,.09) 26%,rgba(245,244,240,.19) 37%,rgba(245,244,240,.33) 48%,rgba(245,244,240,.5) 59%,rgba(245,244,240,.67) 70%,rgba(245,244,240,.81) 81%,rgba(245,244,240,.9) 91%,rgba(245,244,240,.94) 100%)}"
  +   ".ens-bt{position:absolute;left:0;right:0;bottom:4%;max-width:none;margin:0;padding:0 32px;z-index:2}"
  +   ".ens-cal img,.ens-cal.portrait img{left:0;right:auto;width:100%;aspect-ratio:auto;height:100%}"
  +   ".ens-ban.ens-photo .ens-bt{max-width:none}"
  +   "#eb-ns .ens-bk{font-size:9px;color:#2a2723;margin:0 0 11px}"
  +   ".ens-bn{font-size:24px;letter-spacing:.28em;padding-left:.28em;line-height:1.3}"
  +   ".ens-bg{width:84px;margin:15px auto 18px}"
  +   ".ens-bm{font-size:13px;line-height:1.6;max-width:320px;margin:0 auto}}"
  // le titre et le texte du type sont dans la bannière : dans la section, ils restent pour Google mais ne s'affichent pas en double
  + ".ens-s>h2,.ens-s>.ens-txt{position:absolute !important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}"
  + ".ens-bar{position:sticky;top:" + REGLAGES.espaceMenu + "px;z-index:50;margin:0;background:" + REGLAGES.bande + ";box-shadow:0 10px 24px rgba(40,30,20,.06)}"
  + ".ens-tabs{display:flex;flex-wrap:wrap;gap:12px 30px;justify-content:center;padding:17px 24px 15px;white-space:nowrap}"
  + ".ens-tabs::-webkit-scrollbar{display:none}"
  + ".ens-tabs a{font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#111;opacity:.72;padding-bottom:5px;border-bottom:1px solid transparent;font-weight:500;text-decoration:none;flex:0 0 auto;transition:opacity .25s ease,border-color .25s ease}"
  + ".ens-tabs a.clair{color:#f5f4f0}"
  + ".ens-tabs a:hover{opacity:1}"
  + ".ens-tabs a.on{opacity:1;border-bottom-color:currentColor;font-weight:700}"
  + ".ens-tabs a.vide{opacity:.3;pointer-events:none}"
  + "@media(max-width:1250px){.ens-tabs{column-gap:22px}.ens-tabs a{letter-spacing:.12em}}"
  + ".ens-choix{display:none;width:100%;border:0;background:none;margin:0;padding:17px 18px;cursor:pointer;font-family:inherit;font-size:14px;font-weight:400;color:#111;text-align:center}"
  + ".ens-choix b{font-weight:600}.ens-choix i{font-style:normal;margin-left:10px;font-weight:400}"
  + ".ens-drop{display:none;position:absolute;left:0;right:0;top:100%;background:" + REGLAGES.fondSite + ";padding:6px 22px 18px;box-shadow:0 18px 30px rgba(0,0,0,.1);text-align:left}"
  + ".ens-drop a{display:flex;justify-content:space-between;padding:13px 0;border-bottom:1px solid rgba(0,0,0,.08);font-size:13px;font-weight:400;color:#111;text-decoration:none}"
  + ".ens-drop a.on{font-weight:600}.ens-drop a.vide{opacity:.3;pointer-events:none}"
  + ".ens-bar.ouvert .ens-drop{display:block}"
  + "@media(max-width:699px){.ens-tabs{display:none}.ens-choix{display:block}}"
  + ".ens-gm{display:flex;gap:18px;justify-content:center;margin:28px 0 0}"
  + ".ens-gm button{background:none;border:0;padding:0 0 3px;font-family:inherit;font-size:11px;font-weight:400;color:#5f5a53;cursor:pointer;border-bottom:1px solid transparent}"
  + ".ens-gm button.on{color:#111;font-weight:500;border-bottom-color:#111}"
  + ".ens-s{display:none;position:relative;padding:40px 24px 0;max-width:1130px;margin:0 auto}"
  + ".ens-s.on{display:block;animation:ensEntre .45s ease}"
  + "@keyframes ensEntre{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}"
  + "#eb-ns h2{font-size:26px;font-weight:600;letter-spacing:.02em;margin:0 0 12px}"
  + ".ens-txt{font-size:13px;font-weight:400;line-height:1.75;color:#2a2723;max-width:560px;margin:0 auto}"
  + ".ens-phr{font-size:13px;font-weight:400;color:#111;margin:0}"
  + ".ens-vide{display:none;font-size:13px;font-weight:400;color:#2a2723;margin:40px 0 0}"
  + ".ens-grid{--col:4;--gap:30px;display:flex;flex-wrap:wrap;justify-content:center;gap:44px var(--gap);margin:36px auto 0;max-width:1080px}"
  + ".ens-grid>.ens-c{flex:0 0 calc((100% - (var(--col) - 1) * var(--gap)) / var(--col));min-width:0}"
  + "@media(max-width:899px){.ens-grid{--col:3}}"
  + "@media(max-width:599px){.ens-gm{margin-top:22px}.ens-grid{--col:2;--gap:8px;row-gap:34px}.ens-s{padding:60px 10px 0}#eb-ns h1{font-size:25px}#eb-ns h2{font-size:22px}.ens-in,.ens-txt{font-size:12.5px}}"
  + ".ens-c{display:block;text-decoration:none;color:#111;cursor:pointer}"
  + ".ens-c.off,.ens-c.v2.off{display:none}"
  + ".ens-ph{display:block;position:relative;aspect-ratio:3 / 4;overflow:hidden;max-width:300px;margin:0 auto}"
  + ".ens-ph img{color:transparent;display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%;transition:transform .4s ease}"
  + ".ens-c:hover .ens-ph img{transform:translateY(-3px)}"
  + ".ens-g{font-size:8.5px;letter-spacing:.28em;font-weight:600;margin:10px 0 6px;text-transform:uppercase}"
  + ".ens-g.bloom{color:#c58b74}.ens-g.balance{color:#7d8f66}"
  + "#eb-ns h3{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;margin:0 0 6px;line-height:1.35}"
  + ".ens-a{font-size:11px;font-weight:400;color:#2a2723;margin:0 0 6px;line-height:1.5}"
  + ".ens-p{font-size:11px;font-weight:400;margin:0}"
  // ── Cartes v2 (vignettes préparées à l'avance, comme Bloom et Balance) : vignette arrondie, textes centrés, bouton Ajouter ──
  + ".ens-c.v2{text-align:center}"
  + ".ens-c.v2 .ens-ph{max-width:none;border-radius:12px;background:#f6f4f0;border:1px solid #fff;box-shadow:0 6px 18px rgba(40,25,20,.10)}"
  + ".ens-c.v2 .ens-ph img{border-radius:11px}"
  + ".ens-c.v2 .ens-g{margin:16px 0 0}"
  + "#eb-ns .ens-c.v2 h3{font-size:13px;font-weight:500;letter-spacing:.15em;text-transform:uppercase;line-height:1.45;margin:6px 0 0;color:#000}"
  + ".ens-c.v2 .ens-a{font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;line-height:1.55;margin:8px 0 0;color:#8a6a55;text-wrap:balance}"
  + ".ens-c.v2[data-gamme=balance] .ens-a{color:#6b7a52}"
  + ".ens-c.v2 .ens-l{font-size:12.5px;font-weight:300;line-height:1.55;margin:8px 0 0;color:#3a2a24;text-wrap:balance}"
  + ".ens-c.v2[data-gamme=balance] .ens-l{color:#2f3a2a}"
  + ".ens-c.v2 .ens-p{display:flex;align-items:baseline;justify-content:center;gap:8px;margin:14px 0 0;font-size:11.5px;letter-spacing:.08em;color:rgba(0,0,0,.5)}"
  + ".ens-c.v2 .ens-prix{font-size:14px;font-weight:500;letter-spacing:.03em;color:#000}"
  + ".ens-aj{display:block;margin:18px auto 0;width:78%;max-width:210px;background:#000;color:#f5f4f0;padding:12px 0;font-size:10px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;text-align:center;cursor:pointer;transition:background .25s ease}"
  + ".ens-aj:hover,.ens-aj.ok{background:#3a2a24}"
  + ".ens-c[data-gamme=balance] .ens-aj:hover,.ens-c[data-gamme=balance] .ens-aj.ok{background:#2f3a2a}"
  + "@media(max-width:599px){.ens-c.v2 .ens-ph{margin:0 2px}#eb-ns .ens-c.v2 h3{font-size:11px;letter-spacing:.11em}.ens-c.v2 .ens-a{font-size:8.5px;margin-top:7px}.ens-c.v2 .ens-l{font-size:10.5px;margin-top:7px}.ens-c.v2 .ens-p{margin-top:9px;gap:6px;font-size:9.5px}.ens-c.v2 .ens-prix{font-size:13px}.ens-aj{width:88%;padding:10px 0;font-size:9px;letter-spacing:.2em;margin-top:14px}}"
  + ".ens-c.v2{display:flex;flex-direction:column}"
  + ".ens-c.v2 .ens-ph{width:100%}"
  + ".ens-c.v2 .ens-p{margin-top:auto;padding-top:14px}"
  + "@media(max-width:599px){.ens-c.v2 .ens-p{padding-top:9px}}"
  + ".ens-c.v2 .ens-ph img.ens-ti{opacity:0;transition:opacity .25s ease}.ens-c.v2 .ens-ph img.ens-ti.on{opacity:1}"
  + ".ens-tt{position:absolute;right:12px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:8px;z-index:2}"
  + ".ens-t{display:block;width:34px;height:34px;border-radius:8px;background-size:cover;background-position:center;cursor:pointer;box-shadow:0 0 0 1px rgba(0,0,0,.08)}"
  + ".ens-t.on{box-shadow:0 0 0 1.5px #f6f4f0,0 0 0 2.6px #000}"
  + ".ens-tt em{font-style:normal;font-size:10px;letter-spacing:.08em;white-space:nowrap;margin-top:2px;color:#3a2a24;width:0;display:flex;justify-content:center}"
  + "@media(max-width:599px){.ens-tt{right:8px;gap:6px}.ens-t{width:27px;height:27px;border-radius:7px}.ens-tt em{font-size:8px;width:27px;justify-content:flex-end}}"
  // Échelle de texture : fine barre en dégradé sur le bord droit, avec un curseur carré (comme Bloom et Balance)
  + ".ens-rail{position:fixed;right:0;width:30px;z-index:45;opacity:0;pointer-events:none;transition:opacity .4s ease;touch-action:none;cursor:pointer}"
  + ".ens-rail.vu{opacity:1;pointer-events:auto}"
  + ".ens-rail .g{position:absolute;right:10px;top:0;bottom:0;width:7px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}"
  + ".ens-rail .c{position:absolute;right:5px;width:17px;height:17px;margin-top:-8.5px;border:1.5px solid #000;transition:top .35s ease}"
  + ".ens-rail.glisse .c{transition:none}"
  + ".ens-rail .lab{position:absolute;right:30px;margin-top:-22px;width:max-content;max-width:min(300px,calc(100vw - 70px));white-space:nowrap;padding:9px 13px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);font-family:'Montserrat',sans-serif;font-size:11px;font-weight:400;letter-spacing:.18em;text-transform:uppercase;color:#000;opacity:0;transform:translateX(6px);transition:opacity .35s ease,transform .35s ease,top .35s ease;pointer-events:none}"
  + ".ens-rail .lab small{display:block;font-size:10.5px;font-weight:400;letter-spacing:.05em;line-height:1.5;text-transform:none;margin-top:4px;opacity:.85;white-space:normal}"
  + ".ens-rail.lb .lab{opacity:1;transform:none}"
  + ".ens-sep{flex:0 0 100%;display:flex;align-items:center;gap:12px;margin:-14px 0 -6px;font-size:10px;letter-spacing:.22em;text-transform:uppercase;font-weight:600;color:#111}"
  + ".ens-sep i{flex:1;height:4px;display:block}"
  + ".ens-sep span:empty{display:none}"
  // Le conseil ELKHA.B : dans le même dégradé que la bande des types
  + ".ens-cons{max-width:860px;margin:76px auto 0;padding:44px 52px 46px;background:" + REGLAGES.bande + ";text-align:center}"
  + ".ens-ck{font-size:9.5px;letter-spacing:.3em;font-weight:600;text-transform:uppercase;color:#4d4943;margin:0 0 14px}"
  + ".ens-cons h3{font-size:20px !important;letter-spacing:.02em !important;text-transform:none !important;font-weight:600 !important;margin:0 0 16px !important;line-height:1.35 !important}"
  + ".ens-cons p:last-child{font-size:14px;font-weight:400;line-height:1.8;color:#1f1d1a;margin:0}"
  // La carte du Journal : toute la carte mène à l'article
  + ".ens-jr{display:grid;grid-template-columns:1fr 1fr;max-width:860px;margin:44px auto 0;background:#ece5db;text-align:left;text-decoration:none;color:#111;transition:transform .35s ease,box-shadow .35s ease}"
  + ".ens-jr:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(40,30,20,.08)}"
  + ".ens-jph{display:block;position:relative;min-height:260px;overflow:hidden}"
  + ".ens-jph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .8s ease}"
  + ".ens-jr:hover .ens-jph img{transform:scale(1.03)}"
  + ".ens-jg{display:flex;flex-direction:column;justify-content:center;padding:40px 38px}"
  + ".ens-jk{font-size:9.5px;letter-spacing:.24em;font-weight:600;text-transform:uppercase;color:#4d4943;margin:0 0 12px}"
  + ".ens-jt{font-size:21px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;line-height:1.3;margin:0 0 10px}"
  + ".ens-ja{font-size:13.5px;font-weight:400;line-height:1.7;color:#1f1d1a;margin:0 0 22px}"
  + ".ens-jl{align-self:flex-start;font-size:10px;letter-spacing:.22em;font-weight:600;text-transform:uppercase;border-bottom:1px solid #111;padding-bottom:3px}"
  // Page « Vos besoins » : les routines qui correspondent (Bloom et Balance côte à côte) et le petit bloc Skin ID
  + ".ens-rts{max-width:860px;margin:76px auto 0}"
  + ".ens-rts>.ens-ck{text-align:center;margin-bottom:22px}"
  + ".ens-rtl{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}"
  + ".ens-rc{display:flex;flex-direction:column;align-items:center;text-align:center;text-decoration:none;color:#111;padding:26px 22px 30px;background:" + REGLAGES.fondSite + ";border:1px solid #e3dccf;transition:transform .35s ease}"
  + ".ens-rc:hover{transform:translateY(-3px)}"
  + ".ens-rph{display:block;width:100%;max-width:300px;aspect-ratio:4 / 3;margin:0 0 18px}"
  + ".ens-rph img{width:100%;height:100%;object-fit:contain;display:block}"
  + ".ens-rc .ens-g{margin:0 0 6px}"
  + ".ens-rc h3{margin:0 0 8px !important}"
  + ".ens-rcs{font-size:12px;font-weight:400;line-height:1.6;color:#2a2723;margin:0 0 8px}"
  + ".ens-rc .ens-p{margin:0 0 16px}"
  + ".ens-rcl{font-size:10px;letter-spacing:.22em;font-weight:600;text-transform:uppercase;border-bottom:1px solid #111;padding-bottom:3px}"
  + ".ens-sk{max-width:560px;margin:80px auto 0;text-align:center}"
  + ".ens-sk h3{font-size:19px !important;letter-spacing:.02em !important;text-transform:none !important;font-weight:500 !important;margin:0 0 10px !important}"
  + ".ens-sk p:not(.ens-ck){font-size:13.5px;font-weight:400;line-height:1.7;color:#2a2723;margin:0 0 22px}"
  + ".ens-skb{display:inline-block;background:#111;color:#f5f4f0;font-size:10px;letter-spacing:.22em;font-weight:600;text-transform:uppercase;padding:15px 26px;text-decoration:none;cursor:pointer;border:0;font-family:inherit}"
  + "@media(max-width:699px){.ens-rts{margin-top:60px}.ens-rtl{gap:12px}.ens-rph{max-width:230px}.ens-sk{margin-top:60px;padding:0 14px}}"
  + "@media(max-width:699px){.ens-cons{margin-top:60px;padding:34px 24px 36px}.ens-cons h3{font-size:17px !important}.ens-cons p:last-child{font-size:13.5px}.ens-jr{grid-template-columns:1fr;margin-top:30px}.ens-jph{min-height:200px}.ens-jg{padding:28px 24px 30px}.ens-jt{font-size:18px}}";
  // vignettes des pages visage (même rendu que visage.elkhab.com), introduction, FAQ
  CSS += ".eb-v a,.eb-v button{-webkit-tap-highlight-color:transparent}.eb-v{--sable:#ece5db;--fond:#f5f4f0;--ink:#2b1b17;--gris:#6b5a52;--or:#977140;--bx:#4d161d;color-scheme:light}.eb-v *{box-sizing:border-box;margin:0;min-width:0}.eb-v{font-family:Montserrat,system-ui,sans-serif;background:transparent;text-align:left;color:var(--ink);overflow-x:clip;-webkit-font-smoothing:antialiased}.eb-v a{color:inherit;text-decoration:none}.eb-v img{display:block;max-width:100%}.eb-v button{font:inherit;color:inherit}.eb-v .vig{display:block;background:var(--sable);position:relative;overflow:hidden}.eb-v .top{position:relative;z-index:3;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:8px 16px;padding:14px 36px 0 16px;min-height:44px}.eb-v .kw{margin-left:auto;text-align:right}.eb-v .kw b{display:block;font-size:10.5px;font-weight:600;line-height:1.35}.eb-v .kw span{display:block;font-size:9.5px;color:var(--gris);margin-top:3px;line-height:1.35}.eb-v .ph{position:relative}.eb-v .ph img{width:100%}.eb-v .tx{position:relative;z-index:3;padding:4px 18px 18px}.eb-v .n{font-size:14px;font-weight:600}.eb-v .pv{font-weight:500;color:var(--gris);font-size:12.5px;white-space:nowrap}.eb-v .ac{font-size:9.5px;letter-spacing:1.4px;color:var(--or);margin-top:5px;line-height:1.5}.eb-v .hv,.eb-v .st{display:none}.eb-v .g3{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.eb-v .g3 .c3{grid-column:1/-1}.eb-v .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.eb-v .ph img.det{position:absolute;right:6%;bottom:5%;width:30%;transform:rotate(-8deg);filter:drop-shadow(0 3px 5px rgba(80,50,30,.12))}@media (max-width:899px){.eb-v .g3 .vig:not(.c3) .top,.eb-v .g2 .vig .top{padding:10px 10px 0;min-height:0}.eb-v .g3 .vig.c2 .top,.eb-v .g2 .vig:nth-child(2n) .top{padding-right:24px}.eb-v .g3 .vig:not(.c3) .kw b,.eb-v .g2 .kw b{font-size:9px}.eb-v .g3 .vig:not(.c3) .kw span,.eb-v .g2 .kw span{font-size:8.5px}.eb-v .g3 .vig:not(.c3) .tx,.eb-v .g2 .tx{padding:2px 10px 14px}.eb-v .g3 .vig:not(.c3) .n,.eb-v .g2 .n{font-size:12.5px}.eb-v .g3 .vig:not(.c3) .pv,.eb-v .g2 .pv{display:block;font-size:11.5px;margin-top:2px}.eb-v .g3 .vig:not(.c3) .ac,.eb-v .g2 .ac{font-size:9px;letter-spacing:1.1px}}@media (min-width:900px){.eb-v .top{padding:18px 36px 0 24px;min-height:52px}.eb-v .kw b{font-size:12px}.eb-v .kw span{font-size:11px}.eb-v .tx{padding:4px 24px 26px}.eb-v .n{font-size:18px}.eb-v .pv{font-size:15px}.eb-v .ac{font-size:11.5px;letter-spacing:1.6px}.eb-v .g3{grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:10px}.eb-v .g3 .c3{grid-column:auto}.eb-v .g2{gap:10px}}@media (min-width:900px) and (hover:hover){.eb-v .hov .hv{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s ease;z-index:2}.eb-v .hov .st{display:flex;position:absolute;top:20px;left:24px;gap:3px;z-index:4;opacity:0;transition:opacity .35s}.eb-v .st svg{width:14px;height:14px;fill:var(--ink)}.eb-v .hov:hover .hv{opacity:1}.eb-v .hov:hover .st{opacity:1}.eb-v .hov:hover .kw span,.eb-v .hov:hover .pv{color:#3e2a22}.eb-v .hov:hover .ac{color:var(--ink)}}.eb-v .dec{display:none}@media (max-width:899px){.eb-v .g3,.eb-v .g2{gap:4px}.eb-v .g3{margin-top:4px}.eb-v .g3 .vig:not(.c3) .top,.eb-v .g2 .vig .top{min-height:56px;align-content:flex-start}.eb-v .g3 .vig:not(.c3) .n,.eb-v .g2 .n{font-size:11.5px;line-height:1.35}.eb-v .g3 .vig:not(.c3) .pv,.eb-v .g2 .pv{display:inline;font-size:10.5px;margin:0}.eb-v .g3 .vig:not(.c3) .ac,.eb-v .g2 .ac{font-size:8.5px;letter-spacing:1px}.eb-v .g3 .vig:not(.c3),.eb-v .g2 .vig{display:flex;flex-direction:column}.eb-v .g3 .vig:not(.c3) .tx,.eb-v .g2 .tx{flex:1}.eb-v .st svg{width:12px;height:12px;fill:var(--ink)}}@media (min-width:900px){.eb-v .g3,.eb-v .g2{gap:4px}.eb-v .g3{margin-top:4px}.eb-v .n{font-size:15px}.eb-v .pv,.eb-v .g3 .vig .pv{font-size:12.5px}.eb-v .ac{font-size:10.5px;letter-spacing:1.5px}.eb-v .kw b{font-size:11px}.eb-v .kw span{font-size:10px}}@media (min-width:900px) and (hover:hover){.eb-v .hov .tx{position:relative}.eb-v .hov .dec{display:inline-block;position:absolute;left:24px;bottom:24px;font-size:12.5px;letter-spacing:.04em;font-weight:500;padding:10px 26px;background:transparent;border:1px solid var(--ink);color:var(--ink);opacity:0;transition:opacity .3s}.eb-v .hov:hover .tx{opacity:0}}.eb-v .vol{display:none}.eb-v .n .pr{display:none}@media (max-width:899px){.eb-v .sm .n .pv{display:none!important}.eb-v .sm .n .pr{display:inline;font-weight:500;color:var(--gris);font-size:10.5px;white-space:nowrap}.eb-v .sm .vol{display:block;font-size:10px;color:var(--gris);margin-top:2px}.eb-v .sm .vol .pr2{display:none}.eb-v .sm.wrap .n .pr{display:none}.eb-v .sm.wrap .vol .pr2{display:inline}}@media (prefers-reduced-motion:reduce){.eb-v *{transition:none!important}}@media (min-width:900px){.eb-v .n{font-size:14px}.eb-v .pv,.eb-v .g3 .vig .pv{font-size:11.5px}.eb-v .ac{font-size:10px}}.eb-v{--sable:#f5f4f0;--fond:#f5f4f0;--ink:#1f2a1b;--gris:#66705c;--or:#6f8240;--bx:#3a5634}.eb-v .vig.sab{background:#ece5db}.eb-v .swd{display:none}@media (max-width:899px){.eb-v .hov{position:relative;overflow:hidden;touch-action:pan-y}.eb-v .hov .hv{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s ease;z-index:2;pointer-events:none}.eb-v .hov.vt-on .hv{opacity:1}.eb-v .hov .top,.eb-v .hov .tx{position:relative;z-index:3}.eb-v .swd{display:flex;justify-content:center;gap:6px;position:absolute;left:0;right:0;bottom:7px;z-index:4;pointer-events:none}.eb-v .swd i{width:5px;height:5px;border-radius:50%;background:rgba(31,42,27,.22)}.eb-v .swd i.on{background:#1f2a1b}.eb-v .hov.vt-on .kw span,.eb-v .hov.vt-on .pv{color:#33402f}.eb-v .hov.vt-on .ac{color:var(--ink)}.eb-v .hov .st{display:flex;position:absolute;top:12px;left:12px;gap:2px;z-index:4;opacity:0;transition:opacity .35s}.eb-v .hov .st svg{width:11px;height:11px;fill:var(--ink)}.eb-v .hov.c3 .st{top:18px;left:16px}.eb-v .hov.c3 .st svg{width:13px;height:13px}.eb-v .hov.vt-on .st{opacity:1}.eb-v .hov .kw,.eb-v .hov .tx{transition:opacity .3s,transform .35s}.eb-v .hov.vt-on .tx{opacity:0}}.eb-v .st svg.vide{opacity:.25}.eb-v .st[hidden]{display:none!important}.eb-v .st .avc{font-size:10.5px;color:var(--ink);letter-spacing:.02em;margin-left:5px;align-self:center;line-height:1}.eb-v .vig.a-st .kw{transition:transform .35s}@media (min-width:900px) and (hover:hover){.eb-v .vig.a-st:hover .kw{transform:translateY(22px)}}@media (max-width:899px){.eb-v .vig.a-st.vt-on .kw{transform:translateY(22px)}}.eb-v a.tx{display:block}.eb-v .st[hidden]{display:none!important}@media (min-width:900px){.eb-v .grille .g2{grid-template-columns:repeat(2,1fr);gap:4px;margin-top:4px}}@media (min-width:900px){.eb-v .grille:has(> .g3){display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-top:4px}.eb-v .grille:has(> .g3) > .g3,.eb-v .grille:has(> .g3) > .g2{display:contents}}@media (max-width:899px){.eb-v .grille .g2{grid-template-columns:repeat(2,1fr)}}.eb-v .grille .g2{margin-top:4px}.eb-v .vig.off{display:none!important}.eb-v .vig[data-fiche^=\"bright-glow\"] .ph{width:82.9%;margin:0 auto}#eb-ns .ens-s.v3{max-width:none;padding-left:0;padding-right:0}.ens-intro{max-width:760px;margin:6px auto 52px;padding:0 22px;text-align:center}#eb-ns .ens-intro h3{font-family:Montserrat,sans-serif !important;font-size:22px !important;font-weight:800 !important;letter-spacing:.6px !important;text-transform:uppercase !important;line-height:1.25 !important;margin:0 0 18px !important;color:#000}.ens-intro p{font-size:14px;line-height:1.8;color:#1f1d1a;margin:0}.ens-faq{margin:84px 0 0;padding:56px 22px 60px;background:#ece5db;text-align:left}.ens-faq>*{max-width:760px;margin-left:auto;margin-right:auto}#eb-ns .ens-faq h2{font-family:Montserrat,sans-serif !important;font-size:36px !important;line-height:1.125 !important;font-weight:800 !important;letter-spacing:.6px !important;text-transform:uppercase !important;text-align:center;margin:0 auto !important;color:#000}.ens-faq .s{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#6b5a52;margin-top:12px;margin-bottom:34px;text-align:center}.ens-faq details{border-top:1px solid rgba(43,27,23,.16)}.ens-faq details:last-of-type{border-bottom:1px solid rgba(43,27,23,.16)}.ens-faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:18px;padding:19px 2px;font-size:15px;font-weight:500;color:#000;text-align:left}.ens-faq summary::-webkit-details-marker{display:none}.ens-faq summary:after{content:'';flex:0 0 11px;height:11px;background:linear-gradient(#1f1d1a,#1f1d1a) center/11px 1px no-repeat,linear-gradient(#1f1d1a,#1f1d1a) center/1px 11px no-repeat}.ens-faq details[open] summary:after{background:linear-gradient(#1f1d1a,#1f1d1a) center/11px 1px no-repeat}.ens-faq .rep{padding:0 2px 20px;font-size:14px;line-height:1.8;color:#1f1d1a;max-width:680px;text-align:left}#eb-ns .ens-s.v3 .ens-sk{margin-top:72px;padding:0 22px}@media(max-width:699px){.ens-intro{margin:4px auto 36px;padding:0 16px}#eb-ns .ens-intro h3{font-size:17px !important;letter-spacing:.43px !important}.ens-intro p{font-size:13.5px}.ens-faq{margin-top:56px;padding:44px 16px 46px}#eb-ns .ens-faq h2{font-size:23.8px !important;letter-spacing:.38px !important}.ens-faq .s{font-size:9.5px;margin-bottom:26px}.ens-faq summary{font-size:14.5px;padding:17px 2px}.ens-faq .rep{font-size:13.5px}#eb-ns .ens-s.v3 .ens-sk{padding:0 16px}}";
  // « Vrai ou faux ? » (page Vos besoins) : cartes qui se retournent au toucher, sur la bande sable
  CSS += ".ens-vf{margin:84px 0 0;padding:56px 22px 60px;background:#ece5db}.ens-vf h2{font-family:Montserrat,sans-serif !important;font-size:36px !important;line-height:1.125 !important;font-weight:800 !important;letter-spacing:.6px !important;text-transform:uppercase !important;text-align:center;margin:0 auto !important;color:#000}.ens-vf .s{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#6b5a52;margin-top:12px;margin-bottom:34px;text-align:center}"
    + ".ens-vf .cartes{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:1100px;margin:0 auto}.ens-vf .c{perspective:1000px;cursor:pointer;-webkit-tap-highlight-color:transparent;outline:none}.ens-vf .in{position:relative;min-height:280px;transition:transform .6s;transform-style:preserve-3d}.ens-vf .c.ret .in{transform:rotateY(180deg)}"
    + ".ens-vf .f,.ens-vf .d{position:absolute;inset:0;-webkit-backface-visibility:hidden;backface-visibility:hidden;padding:26px 24px;display:flex;flex-direction:column;justify-content:center;box-sizing:border-box}.ens-vf .f{background:#fff;text-align:center}.ens-vf .q{font-size:16px;font-weight:600;line-height:1.5;color:#2b1b17;margin:0}.ens-vf .t{font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:#6b5a52;margin:18px 0 0}"
    + ".ens-vf .d{background:#2b1b17;color:#f5f4f0;transform:rotateY(180deg);text-align:left}.ens-vf .d b{font-size:20px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#fff}.ens-vf .d p{font-size:13px;line-height:1.7;margin:10px 0 0;opacity:.92;color:#f5f4f0}.ens-vf .c:focus-visible .in{box-shadow:0 0 0 2px #2b1b17}"
    + "@media(max-width:899px){.ens-vf h2{font-size:23.8px !important}.ens-vf .s{font-size:9.5px;margin-bottom:30px}.ens-vf .cartes{grid-template-columns:1fr}.ens-vf .in{min-height:220px}}";
  CSS += "#eb-ns[data-vue=tous] .ens-gm{display:none}#ens-tous{padding-top:0}#ens-tous .tous{text-align:left}#ens-tous .tsec{padding:54px 0 0}#ens-tous .tt{text-align:center;padding:0 20px 26px}#ens-tous .tt i{display:block;width:150px;height:1px;margin:0 auto 22px;background:linear-gradient(90deg,transparent,#8a7a6e,transparent)}#eb-ns #ens-tous .tt h2{position:static !important;width:auto;height:auto;overflow:visible;clip:auto;white-space:normal;font-family:Montserrat,sans-serif !important;font-weight:800 !important;text-transform:uppercase !important;letter-spacing:.38px !important;font-size:23.8px !important;line-height:1.2 !important;color:#000 !important;margin:0 !important}#ens-tous .tt p{font-size:9.5px;font-weight:400;letter-spacing:.2em;text-transform:uppercase;color:#6b5a52;margin:10px 0 0}#ens-tous .plus{text-align:center;padding:30px 0 6px}#ens-tous .btn{display:inline-block;background:#111;color:#f5f4f0 !important;font-family:Montserrat,sans-serif;font-size:10.5px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;padding:17px 30px;text-decoration:none !important;border:0;cursor:pointer;transition:background .25s ease}#ens-tous .btn:hover{background:#3a3631}#ens-tous .tgrille .g2{margin-top:4px}#ens-tous .tgrille .g3{grid-template-columns:1fr 1fr}#ens-tous .tgrille .g3 .c3{grid-column:1/-1}#ens-tous .tgrille>:first-child{margin-top:0}#ens-tous .men{position:absolute;left:0;right:0;top:3%;text-align:center;z-index:2;font-style:normal;font-size:8.5px;letter-spacing:1.4px;font-weight:600;text-transform:uppercase;color:#4d161d}#ens-tous .ph{position:relative}#ens-tous .hov:hover .men,#ens-tous .vt-on .men{opacity:0}#ens-tous .edi{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 16px;scroll-padding-left:16px;scrollbar-width:none}#ens-tous .edi::-webkit-scrollbar{display:none}#ens-tous .es{flex:0 0 84%;scroll-snap-align:start;display:block;color:#111;text-decoration:none}#ens-tous .es .im{display:block;aspect-ratio:1089/1445;overflow:hidden;position:relative}#ens-tous .es .im img{width:100%;height:100%;object-fit:cover;display:block}#ens-tous .es .im .hv{display:none}#ens-tous .es .et{display:block;padding:16px 2px 0}#ens-tous .es .en{display:block;font-size:14px;font-weight:600;color:#111}#ens-tous .es .en span{font-weight:500;color:#6b5a52;font-size:12.5px;white-space:nowrap}#ens-tous .es .eb{display:block;font-size:12px;color:#6b5a52;margin-top:5px;line-height:1.5}#ens-tous .es .btn{margin-top:16px}#ens-tous .pts{display:flex;justify-content:center;gap:7px;padding:22px 0 0}#ens-tous .pts i{width:6px;height:6px;border-radius:50%;background:rgba(17,17,17,.2)}#ens-tous .pts i.on{background:#111}#ens-tous .bandes{display:none}#ens-tous .resp{background:#ece5db;margin-top:70px}#ens-tous .resp .rph img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}#ens-tous .resp .rtx,#ens-tous .stx{padding:44px 26px 52px;text-align:center}#ens-tous .rk{font-size:10px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:#6b5a52;margin:0}#eb-ns #ens-tous .resp h3,#eb-ns #ens-tous .stx h3{font-family:Montserrat,sans-serif;font-size:21px;font-weight:300;letter-spacing:.16em;text-transform:uppercase;line-height:1.45;color:#111;margin:16px 0 22px}#ens-tous .resp p:not(.rk),#ens-tous .stx p:not(.rk){font-size:13.5px;line-height:1.8;color:#2a2723;max-width:470px;margin:0 auto}#ens-tous .resp p:not(.rk)+p{margin-top:14px}#ens-tous .stx p:not(.rk){margin-bottom:26px}#ens-tous .sid{background:#ece5db;margin-top:70px}#ens-tous .mos{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}#ens-tous .vz{display:block;aspect-ratio:3/4;overflow:hidden}#ens-tous .vz img{width:100%;height:100%;object-fit:cover;display:block}#ens-tous .rtw{position:relative}#ens-tous .rtr{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x mandatory}#ens-tous .rtr::-webkit-scrollbar{display:none}#ens-tous .rc{flex:0 0 72%;scroll-snap-align:start;background:#f5f4f0;display:block;color:#111;text-decoration:none;padding-bottom:6px}#ens-tous .rc img{width:100%;aspect-ratio:1/1;object-fit:cover;object-position:50% 54%;display:block}#ens-tous .rn{display:block;font-size:13px;font-weight:600;color:#111;padding:14px 14px 0}#ens-tous .rg{display:block;font-size:11.5px;color:#6b5a52;padding:4px 14px 0}#ens-tous .fl2{display:none}#ens-tous .rea{text-align:center;padding:56px 20px 40px;margin-top:70px;border-top:1px solid #ddd6cb}#ens-tous .labs{font-size:9.5px;letter-spacing:.24em;text-transform:uppercase;color:#2a2723;font-weight:600;line-height:2;margin:0}#ens-tous .secu{font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#7c746b;margin:22px 0 0}#ens-tous .pay{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:12px}#ens-tous .pay img{height:24px;width:auto}@media(min-width:900px){#ens-tous .tsec{padding-top:80px}#ens-tous .tt{padding-bottom:36px}#eb-ns #ens-tous .tt h2{font-size:36px !important;letter-spacing:.6px !important}#ens-tous .tt p{font-size:11px}#ens-tous .men{font-size:10px;letter-spacing:2px}#ens-tous .tgrille{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}#ens-tous .tgrille[data-n=\"3\"],#ens-tous .tgrille[data-n=\"2\"]{grid-template-columns:repeat(3,minmax(0,1fr))}#ens-tous .tgrille>.g2,#ens-tous .tgrille>.g3{display:contents}#ens-tous .tgrille .g3 .c3{grid-column:auto}#ens-tous .plus{padding-top:36px}#ens-tous .edw,#ens-tous .pts{display:none}#ens-tous .bandes{display:flex;height:620px;gap:4px}#ens-tous .bandes .p{position:relative;overflow:hidden;flex:0 0 calc(22% - 3px);cursor:pointer;transition:flex-basis .6s ease}#ens-tous .bandes .p.on{flex:1 1 auto;cursor:default}#ens-tous .bandes .p img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#ens-tous .bandes .p:after{content:'';position:absolute;inset:0;background:rgba(40,30,25,.16);transition:opacity .5s ease;pointer-events:none}#ens-tous .bandes .p.on:after{opacity:0}#ens-tous .bandes .v{position:absolute;left:26px;bottom:34px;transform:rotate(180deg);writing-mode:vertical-rl;color:#fff;font-size:12px;letter-spacing:.32em;text-transform:uppercase;font-weight:600;z-index:2}#ens-tous .bandes .p.on .v{display:none}#ens-tous .bandes .ov{position:absolute;left:4%;bottom:13%;width:24%;z-index:2;color:#111;display:block}#ens-tous .bandes .p:not(.on) .ov{display:none}#ens-tous .bandes .k{display:block;font-size:10px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:#3e2f29}#ens-tous .bandes .h{display:block;font-size:22px;font-weight:300;letter-spacing:.14em;text-transform:uppercase;line-height:1.35;margin:12px 0 8px}#ens-tous .bandes .pr{display:block;font-size:12.5px;color:#3e2f29}#ens-tous .bandes .d{display:block;font-size:13.5px;line-height:1.65;color:#1f1a17;margin:14px 0 22px}#ens-tous .resp{display:grid;grid-template-columns:40% 60%;margin-top:90px}#ens-tous .resp .rph img{height:560px;aspect-ratio:auto;object-position:50% 45%}#ens-tous .resp .rtx,#ens-tous .stx{display:flex;flex-direction:column;justify-content:center;align-items:center;padding:44px 8%}#eb-ns #ens-tous .resp h3,#eb-ns #ens-tous .stx h3{font-size:27px}#ens-tous .resp p:not(.rk),#ens-tous .stx p:not(.rk){font-size:14.5px}#ens-tous .sid{display:grid;grid-template-columns:1fr 1fr;margin-top:90px}#ens-tous .sid .mos{order:2}#ens-tous .sid .stx{order:1}#ens-tous .rc{flex:0 0 calc(30% - 3px)}#ens-tous .rn{font-size:14px;padding:16px 18px 0}#ens-tous .rg{font-size:12px;padding:4px 18px 0}#ens-tous .fl2{display:flex;position:absolute;top:calc(15vw - 22px);width:44px;height:44px;border-radius:50%;border:0;background:#f5f4f0;box-shadow:0 2px 10px rgba(0,0,0,.12);align-items:center;justify-content:center;font-size:20px;color:#111;cursor:pointer}#ens-tous .fl2.g{left:18px}#ens-tous .fl2.d{right:18px}#ens-tous .pay img{height:28px}}@media(min-width:700px){#eb-ns[data-vue=tous] .ens-bt{max-width:34%;padding-left:2%;padding-right:0}#eb-ns[data-vue=tous] .ens-bm{max-width:360px}}";
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  var ban = root.querySelector('.ens-ban');
  // calque de la photo propre au type (posé au-dessus de la photo de l'embed, sous le texte)
  var plein = null, cals = [], calA = 0, nPhoto = 0;
  if(ban && Object.keys(PHOTOS_TYPES).length){
    plein = document.createElement('div'); plein.className = 'ens-plein';
    plein.innerHTML = '<div class="ens-cal"><img alt="" decoding="async"></div><div class="ens-cal"><img alt="" decoding="async"></div>';
    cals = [].slice.call(plein.children);
    var bt0 = ban.querySelector('.ens-bt'); ban.insertBefore(plein, bt0 || null);
    ban.classList.add('ens-avec-photos');
    // les autres photos se chargent en avance, discrètement, une fois la page prête
    window.addEventListener('load', function(){ var tel = window.innerWidth < 700; Object.keys(PHOTOS_TYPES).forEach(function(k){ var q = PHOTOS_TYPES[k], im = new Image(); im.decoding = 'async'; im.src = (tel && q.photoTel) || q.photo; }); });
  }
  function reglerCalque(cal, p, tel){
    var img = cal.firstChild;
    cal.classList.toggle('portrait', !!p.portrait);
    cal.style.background = tel ? REGLAGES.fondSite : (p.fond || REGLAGES.fondSite);
    img.style.objectPosition = tel ? (p.cadrageTel || p.cadrage || '50% 50%') : (p.cadrage || '50% 50%');
    img.alt = p.alt || '';
  }
  // change la photo du type : la nouvelle photo est chargée en coulisse, puis photo + textes changent ensemble
  function photoType(type, direct, pret, attente){
    pret = pret || function(){};
    if(!plein){ pret(); return; }
    var p = PHOTOS_TYPES[type], n = ++nPhoto, tel = window.innerWidth < 700;
    function appliquer(){
      ban.classList.toggle('ens-photo', !!p);
    }
    if(!p){ cals.forEach(function(c){ c.classList.remove('ok'); }); appliquer(); pret(); return; }
    var url = (tel && p.photoTel) || p.photo, actif = cals[calA];
    if(actif.getAttribute('data-u') === url && actif.classList.contains('ok')){ reglerCalque(actif, p, tel); appliquer(); pret(); return; }
    var suivant = cals[1 - calA], img = suivant.firstChild, tMin = Date.now() + (attente || 0), fait = false;
    suivant.classList.remove('ok'); suivant.style.zIndex = 1; actif.style.zIndex = 2;
    reglerCalque(suivant, p, tel); suivant.setAttribute('data-u', url);
    function montrer(){
      if(fait || n !== nPhoto) return;
      var reste = tMin - Date.now(); if(reste > 0){ setTimeout(montrer, reste); return; }
      fait = true;
      if(direct){ ban.classList.add('ens-direct'); setTimeout(function(){ ban.classList.remove('ens-direct'); }, 60); }
      suivant.style.zIndex = 2; actif.style.zIndex = 1;
      suivant.classList.add('ok'); appliquer(); calA = cals.indexOf(suivant);
      setTimeout(function(){ if(cals[calA] !== actif) actif.classList.remove('ok'); }, 700);
      pret();
    }
    img.onload = function(){ if(img.decode) img.decode().then(montrer, montrer); else montrer(); };
    img.onerror = montrer;
    if(img.getAttribute('src') !== url) img.src = url; else if(img.complete && img.naturalWidth) img.onload();
    setTimeout(montrer, 1500);   // sécurité : si la photo tarde (réseau lent), on n'attend pas plus
  }

  // ── Vue « Tous nos soins » : les vignettes sont reprises telles quelles des types (mêmes photos, mêmes réglages) ──
  var tous = document.getElementById('ens-tous');
  if(tous){
    tous.setAttribute('data-n', '1'); tous.setAttribute('data-total', '1');
    tous.querySelectorAll('.tgrille').forEach(function(g){
      var rangs = (g.getAttribute('data-soins') || '').split('|'), nb = 0, h = document.createDocumentFragment();
      rangs.forEach(function(r){
        var ids = r.split(',').filter(Boolean), rang = document.createElement('div');
        rang.className = ids.length === 2 ? 'g2 tg2' : 'g3';
        ids.forEach(function(id){
          var src = null;
          root.querySelectorAll('.ens-s:not(#ens-tous) .vig[data-fiche="' + id + '"]').forEach(function(v){ if(!src) src = v; });
          if(!src) return;
          var c = src.cloneNode(true); c.classList.remove('c1', 'c2', 'c3', 'off', 'sm', 'wrap', 'vt-on');
          if(ids.length === 1) c.classList.add('c3');
          if(id === 'luminescence-jour' && !c.querySelector('.men')){ var ph = c.querySelector('.ph'); if(ph) ph.insertAdjacentHTML('afterbegin', '<em class="men">Le cœur de Bloom</em>'); }
          rang.appendChild(c); nb++;
        });
        if(rang.children.length) h.appendChild(rang);
      });
      g.innerHTML = ''; g.appendChild(h); g.setAttribute('data-n', nb);
    });
    // l'onglet « Tous nos soins » en premier
    var navTous = root.querySelector('.ens-tabs');
    if(navTous && !navTous.querySelector('[data-type="tous"]')){
      var aT = document.createElement('a'); aT.href = '?' + (root.getAttribute('data-param') || 'type') + '=tous'; aT.setAttribute('data-type', 'tous'); aT.textContent = 'Tous nos soins';
      navTous.insertBefore(aT, navTous.firstChild);
    }
    // incontournables : téléphone = points sous les photos ; ordinateur = bandes qui s'ouvrent
    var edi = tous.querySelector('.edi'), pts = [].slice.call(tous.querySelectorAll('.pts i'));
    if(edi) edi.addEventListener('scroll', function(){ var es = edi.querySelectorAll('.es'); if(!es.length) return; var k = Math.round(edi.scrollLeft / (es[0].offsetWidth + 10)); pts.forEach(function(p, i){ p.classList.toggle('on', i === Math.min(k, pts.length - 1)); }); }, { passive: true });
    tous.querySelectorAll('.bandes .p').forEach(function(p){
      function ouvrir(){ tous.querySelectorAll('.bandes .p').forEach(function(x){ x.classList.toggle('on', x === p); }); }
      p.addEventListener('mouseenter', ouvrir);
      p.addEventListener('click', function(e){ if(!p.classList.contains('on')){ e.preventDefault(); e.stopPropagation(); ouvrir(); } }, true);
    });
    // routines : flèches sur ordinateur
    var rtr = tous.querySelector('.rtr');
    tous.querySelectorAll('.fl2').forEach(function(b){ b.addEventListener('click', function(){ if(!rtr) return; var c = rtr.querySelector('.rc'); rtr.scrollBy({ left: (b.classList.contains('g') ? -1 : 1) * ((c ? c.offsetWidth : 300) + 4), behavior: 'smooth' }); }); });
    // « Découvrir tous les sérums »… : ouvre le type sur la même page
    tous.addEventListener('click', function(e){
      var a = e.target.closest && e.target.closest('a.tlien[data-type]'); if(!a) return;
      e.preventDefault(); var t = a.getAttribute('data-type'); afficher(t, true);
      try { history.replaceState(null, '', '?' + PARAM + '=' + t); } catch(err){}
    });
  }

  var secs = [].slice.call(root.querySelectorAll('.ens-s'));

  // ── Prix toujours à jour (ceux des fiches, quand elles sont chargées) ──
  function majPrix(){
    var P = window.EB_PRODUITS || {};
    root.querySelectorAll('.ens-c,.ens-rc').forEach(function(c){
      var d = P[c.getAttribute('data-fiche')], el = c.querySelector('.ens-prix');
      if(d && d.prix && el) el.textContent = d.prix.replace(/\s*€/, ' €');
    });
  }

  // ── Barres de texture : sous chaque rangée, de plus en plus foncées ──
  function barres(){
    secs.forEach(function(s){
      var grid = s.querySelector('.ens-grid,.eb-v'); if(!grid) return;
      grid.querySelectorAll('.ens-sep').forEach(function(x){ x.remove(); });
      var cartes = [].filter.call(grid.querySelectorAll('.ens-c,.vig'), function(c){ return !c.classList.contains('off'); });
      s.setAttribute('data-n', cartes.length);
      var deb = s.getAttribute('data-debut'), fin = s.getAttribute('data-fin');
      if(REGLAGES.typesSansEchelle.indexOf(s.getAttribute('data-type')) > -1) deb = null;
      var phr = s.querySelector('.ens-phr'); if(phr) phr.style.display = (deb && cartes.length > 1) ? '' : 'none';
      // le filtre Bloom / Balance n'a de sens que si les deux gammes sont présentes dans ce type
      var gammes = {}; grid.querySelectorAll('.ens-c,.vig').forEach(function(c){ gammes[c.getAttribute('data-gamme')] = 1; });
      s.setAttribute('data-total', grid.querySelectorAll('.ens-c,.vig').length);
      s.setAttribute('data-gammes', Object.keys(gammes).length);
    });
    var sOn = root.querySelector('.ens-s.on') || document.getElementById('ens-' + actuel);
    var deux = !!(sOn && +sOn.getAttribute('data-gammes') > 1);
    root.querySelectorAll('.ens-gm').forEach(function(g){ g.style.display = deux ? '' : 'none'; });
    if(window.ebNsEchelle) window.ebNsEchelle();
    root.querySelectorAll('.ens-tabs a').forEach(function(a){
      var s = document.getElementById('ens-' + a.getAttribute('data-type'));
      a.classList.toggle('vide', !!(s && s.getAttribute('data-total') === '0'));
    });
  }

  // Titre du type : même taille que « BALANCE » ; un mot trop long pour la largeur (DÉMAQUILLANTS…) est réduit juste ce qu'il faut
  function ajusterTitre(){
    var bn = ban && ban.querySelector('.ens-bn'); if(!bn) return;
    bn.style.fontSize = '';
    var cs = getComputedStyle(bn), base = parseFloat(cs.fontSize);
    var pc = getComputedStyle(bn.parentNode), W = bn.parentNode.clientWidth - parseFloat(pc.paddingLeft) - parseFloat(pc.paddingRight) - parseFloat(cs.paddingLeft) - 2; if(W <= 0) return;
    var m = document.createElement('span'); m.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;left:0;top:0';
    bn.appendChild(m); var max = 0;
    bn.firstChild.textContent.split(/\s+/).forEach(function(w){ m.textContent = w; max = Math.max(max, m.getBoundingClientRect().width); });
    bn.removeChild(m);
    if(max > W) bn.style.fontSize = Math.max(18, Math.floor(base * W / max * 10) / 10) + 'px';
  }

  // ── Un type à la fois, comme une page à part ──
  var bar = root.querySelector('.ens-bar'), actuel = '';
  var choix = document.createElement('button'); choix.type = 'button'; choix.className = 'ens-choix'; choix.setAttribute('aria-expanded', 'false');
  var drop = document.createElement('div'); drop.className = 'ens-drop';
  root.querySelectorAll('.ens-tabs a').forEach(function(a){ var b = document.createElement('a'); b.href = a.getAttribute('href'); b.setAttribute('data-type', a.getAttribute('data-type')); b.textContent = a.textContent; drop.appendChild(b); });
  if(bar){ bar.appendChild(choix); bar.appendChild(drop); }
  function ouvrirListe(o){ bar.classList.toggle('ouvert', o); choix.setAttribute('aria-expanded', o ? 'true' : 'false'); var i = choix.querySelector('i'); if(i) i.textContent = o ? '−' : '+'; }
  choix.addEventListener('click', function(){ ouvrirListe(!bar.classList.contains('ouvert')); });
  document.addEventListener('click', function(e){ if(bar && !bar.contains(e.target)) ouvrirListe(false); });
  drop.addEventListener('click', function(e){ var a = e.target.closest('a'); if(!a) return; e.preventDefault(); ouvrirListe(false); var t = a.getAttribute('data-type'); afficher(t, true); try { history.replaceState(null, '', '?' + PARAM + '=' + t); } catch(err){} });
  // chaque onglet prend la couleur lisible sur sa partie de la bande (noir sur le clair, beige sur le foncé)
  function colorer(){
    if(!bar) return; root.querySelectorAll('.ens-tabs a').forEach(function(a){ a.classList.remove('clair'); }); choix.style.color = ''; return;   // bande claire : texte noir partout
 var W = bar.clientWidth || 1, nav = root.querySelector('.ens-tabs');
    root.querySelectorAll('.ens-tabs a').forEach(function(a){ var x = a.offsetLeft - (nav ? nav.scrollLeft : 0) + a.offsetWidth / 2; a.classList.toggle('clair', sombre(tBande(Math.max(0, Math.min(1, x / W))))); });
    if(sombre(tBande(.5))){ choix.style.color = REGLAGES.fondSite; } else choix.style.color = '';
  }
  var navT = root.querySelector('.ens-tabs'); if(navT) navT.addEventListener('scroll', colorer, { passive: true });
  // le filtre Bloom / Balance revient sur « Tout voir » (tout montrer)
  function filtreTout(){
    root.querySelectorAll('.ens-c.off,.vig.off').forEach(function(c){ c.classList.remove('off'); }); ranger();
    var bs = root.querySelectorAll('.ens-gm button');
    bs.forEach(function(x){ x.classList.toggle('on', !x.getAttribute('data-g')); });
  }
  function afficher(type, defiler){
    var s = document.getElementById('ens-' + type);
    // nouveau type, ou plus aucun soin avec le filtre choisi : on repart de « Tout voir » (jamais de saut vers un autre type)
    if(s && (type !== actuel || s.getAttribute('data-n') === '0') && root.querySelector('.ens-c.off,.vig.off')){ filtreTout(); barres(); }
    if(!s || s.getAttribute('data-total') === '0'){ s = secs.filter(function(x){ return x.getAttribute('data-n') !== '0'; })[0]; if(!s) return; type = s.getAttribute('data-type'); }
    actuel = type; root.setAttribute('data-vue', type);
    secs.forEach(function(x){ x.classList.toggle('on', x === s); });
    petites();
    root.querySelectorAll('.ens-tabs a').forEach(function(a){
      var on = a.getAttribute('data-type') === type; a.classList.toggle('on', on);
      if(on){ var t = a.parentNode; if(t.scrollWidth > t.clientWidth) t.scrollTo({ left: a.offsetLeft - t.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' }); }
    });
    barres();
    var nomT = (root.querySelector('.ens-tabs a[data-type="' + type + '"]') || {}).textContent || '';
    if(ban){
      var bn = ban.querySelector('.ens-bn'), bm = ban.querySelector('.ens-bm'), txt = (s.querySelector('.ens-txt') || {}).textContent || '';
      var nouveau = bn && bn.textContent !== nomT, premier = bn && !bn.textContent;
      if(nouveau && !premier) ban.classList.add('change');   // les textes s'effacent pendant que la photo se prépare
      photoType(type, !defiler, function(){
        if(actuel !== type) return;
        if(nouveau){ bn.textContent = nomT; if(bm) bm.textContent = txt; }
        ajusterTitre(); ban.classList.remove('change');       // photo et textes arrivent ensemble
        root.classList.add('ens-vu');                          // à l'arrivée : la page apparaît avec sa photo déjà prête
      }, nouveau && !premier ? 350 : 0);
    } else { photoType(type, !defiler); }
    choix.innerHTML = esc(LIBELLE) + ' : <b>' + esc(nomT) + '</b><i>+</i>';
    drop.querySelectorAll('a').forEach(function(a){ a.classList.toggle('on', a.getAttribute('data-type') === type); var o = root.querySelector('.ens-tabs a[data-type="' + a.getAttribute('data-type') + '"]'); a.classList.toggle('vide', !!(o && o.classList.contains('vide'))); });
    colorer();
    // nouveau type = comme une nouvelle page : on remonte en douceur jusqu'à la bannière, qui affiche le nouveau titre
    if(defiler){
      var haut = ban ? window.scrollY + ban.getBoundingClientRect().top - REGLAGES.espaceMenu : 0;
      if(Math.abs(window.scrollY - haut) > 4) window.scrollTo({ top: Math.max(0, haut), behavior: 'smooth' });
    }
  }
  root.querySelectorAll('.ens-tabs a').forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault(); var t = a.getAttribute('data-type'); afficher(t, true);
      try { history.replaceState(null, '', '?' + PARAM + '=' + t); } catch(err){}
    });
  });

  // ── Vignettes (comme sur visage.elkhab.com) ──
  // rangées de 3 ; s'il reste 2 soins : une rangée de 2 centrée ; s'il en reste 1 : les 4 derniers en 2 + 2
  function ranger(){
    root.querySelectorAll('.eb-v .grille').forEach(function(g){
      if(!g._ordre) g._ordre = [].slice.call(g.querySelectorAll('.vig'));
      var vis = g._ordre.filter(function(c){ return !c.classList.contains('off'); }), n = vis.length, tailles = [], i;
      if(n % 3 === 1 && n >= 4){ for(i = 0; i < (n - 4) / 3; i++) tailles.push(3); tailles.push(2, 2); }
      else { for(i = 0; i < Math.floor(n / 3); i++) tailles.push(3); if(n % 3) tailles.push(n % 3); }
      var frag = document.createDocumentFragment(), k = 0;
      tailles.forEach(function(t){
        var r = document.createElement('div'); r.className = t === 3 ? 'g3' : 'g2';
        var cl = t === 3 ? ['c3', 'c1', 'c2'] : ['c1', 'c2'];
        for(var j = 0; j < t; j++){ var c = vis[k++]; c.classList.remove('c1', 'c2', 'c3'); c.classList.add(cl[j]); r.appendChild(c); }
        frag.appendChild(r);
      });
      var cache = document.createElement('div'); cache.hidden = true;
      g._ordre.forEach(function(c){ if(c.classList.contains('off')) cache.appendChild(c); });
      g.innerHTML = ''; g.appendChild(frag); g.appendChild(cache);
    });
    petites();
  }
  function petites(){
    var tel = !matchMedia('(min-width:900px)').matches;
    root.querySelectorAll('.eb-v .vig').forEach(function(v){
      var sm = tel && ((!v.classList.contains('c3') && !!v.closest('.g3')) || !!v.closest('.tg2'));
      v.classList.toggle('sm', sm); v.classList.remove('wrap'); if(!sm) return;
      var n = v.querySelector('.n'), pr = n && n.querySelector('.pr'); if(!pr || !n.offsetParent) return;
      var lh = parseFloat(getComputedStyle(n).lineHeight) || 16;
      if(pr.offsetTop - n.offsetTop > lh * .6 || n.offsetHeight > lh * 2.2) v.classList.add('wrap');
    });
  }
  var glisseFin = 0;
  root.querySelectorAll('.eb-v .hov').forEach(function(v){
    var d = v.querySelectorAll('.swd i'); if(!d.length) return; var x0 = 0, y0 = 0;
    v.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    v.addEventListener('touchend', function(e){ var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if(Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy) * 1.2){ var on = dx < 0; v.classList.toggle('vt-on', on); d[0].classList.toggle('on', !on); d[1].classList.toggle('on', on); glisseFin = Date.now(); } }, { passive: true });
    v.addEventListener('click', function(e){ if(Date.now() - glisseFin < 450){ e.preventDefault(); e.stopPropagation(); } }, true);
  });
  if('IntersectionObserver' in window){
    var ioV = new IntersectionObserver(function(es){ es.forEach(function(en){ var v = en.target; if(en.intersectionRatio >= .25 || !v.classList.contains('vt-on')) return; v.classList.remove('vt-on'); var d = v.querySelectorAll('.swd i'); if(d.length > 1){ d[0].classList.add('on'); d[1].classList.remove('on'); } }); }, { threshold: [0, .25] });
    root.querySelectorAll('.eb-v .hov').forEach(function(v){ ioV.observe(v); });
  }
  petites(); addEventListener('resize', petites); addEventListener('load', petites); if(document.fonts && document.fonts.ready) document.fonts.ready.then(petites);

  // ── Filtre Tout voir / Bloom / Balance ──
  root.querySelectorAll('.ens-gm button').forEach(function(b){
    b.addEventListener('click', function(){
      var g = b.getAttribute('data-g');
      root.querySelectorAll('.ens-gm button').forEach(function(x){ x.classList.toggle('on', x === b); });
      root.querySelectorAll('.ens-c,.vig').forEach(function(c){ c.classList.toggle('off', !!g && c.getAttribute('data-gamme') !== g); }); ranger();
      barres(); afficher(actuel, false);
    });
  });

  // ── Menu « Nos soins » : déjà sur cette page, « Sérums »… change de type sans recharger ──
  // (écouté sur la fenêtre, avant le panier : sinon le panier rechargeait toute la page pour y glisser ses informations)
  window.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href*="?' + PARAM + '="]'); if(!a || root.contains(a)) return;
    if(e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   // nouvel onglet : on laisse faire
    try { var u = new URL(a.href, location.href); } catch(err){ return; }
    if(u.hostname !== location.hostname || u.pathname !== location.pathname) return;
    var t = u.searchParams.get(PARAM); if(!t || !document.getElementById('ens-' + t)) return;
    e.preventDefault();
    var voile = document.querySelector('.ebm-voile.on'); if(voile) voile.click();   // le menu se referme
    afficher(t, true);
    try { history.replaceState(null, '', '?' + PARAM + '=' + t); } catch(err){}
  }, true);

  // ── Bouton Skin ID ──
  root.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.ens-skb'); if(!b) return;
    if(typeof window.ebDiagOpen === 'function'){ e.preventDefault(); window.ebDiagOpen(); }
  });

  // ── Bouton Ajouter (cartes v2) : ajoute le soin au panier sans quitter la page ──
  root.querySelectorAll('.ens-c.v2').forEach(function(c){
    if(c.querySelector('.ens-aj')) return;
    var b = document.createElement('span'); b.className = 'ens-aj'; b.setAttribute('role', 'button'); b.tabIndex = 0;
    b.setAttribute('data-fiche', '');   // data-fiche vide : la fiche ne s'ouvre pas, le clic reste au bouton (comme sur Bloom)
    b.setAttribute('aria-label', 'Ajouter ' + c.querySelector('h3').textContent + ' au panier'); b.textContent = 'Ajouter';
    c.appendChild(b);
  });
  // soins à teintes : les vignettes des autres teintes (préparées à l'avance) et les cases de texture
  root.querySelectorAll('.ens-c.v2').forEach(function(c){
    var T = TEINTES[c.getAttribute('data-fiche')], ph = c.querySelector('.ens-ph'); if(!T || !ph || ph.querySelector('.ens-tt')) return;
    var h = '';
    T.teintes.forEach(function(x, k){
      if(k !== T.depart) h += '<img class="ens-ti" data-k="' + k + '" src="' + REGLAGES.base + 'soins-vignette-' + x.vignette + '.webp?v=' + VERSION_VIGNETTES + '" alt="" aria-hidden="true" loading="lazy" width="900" height="1200">';
    });
    h += '<span class="ens-tt">' + T.teintes.map(function(x, k){
      return '<span class="ens-t' + (k === T.depart ? ' on' : '') + '" data-fiche="" data-k="' + k + '" role="button" tabindex="0" aria-label="Teinte ' + esc(x.nom) + '" style="background-image:url(' + REGLAGES.base + x.texture + ')"></span>';
    }).join('') + '<em>' + esc(T.teintes[T.depart].nom) + '</em></span>';
    ph.insertAdjacentHTML('beforeend', h);
    poserTeinte(c, T, T.depart);
  });
  // si les fiches n'étaient pas encore chargées au départ : la teinte est reposée juste avant le clic
  ['pointerdown', 'keydown'].forEach(function(ev){
    root.addEventListener(ev, function(e){
      var c = e.target.closest && e.target.closest('.ens-c.v2'), T = c && TEINTES[c.getAttribute('data-fiche')], t = c && c.querySelector('.ens-t.on');
      if(T && t) poserTeinte(c, T, +t.getAttribute('data-k'));
    }, true);
  });
  function choisirTeinte(t){
    var c = t.closest('.ens-c'), T = TEINTES[c.getAttribute('data-fiche')], k = +t.getAttribute('data-k');
    c.querySelectorAll('.ens-ti').forEach(function(im){ im.classList.toggle('on', +im.getAttribute('data-k') === k); });
    c.querySelectorAll('.ens-t').forEach(function(y){ y.classList.toggle('on', y === t); });
    c.querySelector('.ens-tt em').textContent = T.teintes[k].nom;
    poserTeinte(c, T, k);
  }
  // la fiche s'ouvrira sur la teinte choisie (comme sur la page Bloom) : nom exact de la teinte dans la fiche
  function poserTeinte(c, T, k){
    var p = window.EB_PRODUITS && window.EB_PRODUITS[c.getAttribute('data-fiche')], voulu = sansAccent(T.teintes[k].variante);
    if(!p || !p.variantes) return;
    for(var i = 0; i < p.variantes.length; i++){ if(sansAccent(p.variantes[i].label) === voulu){ c.setAttribute('data-teinte-nom', p.variantes[i].label); return; } }
  }
  function sansAccent(t){ return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().trim(); }
  function variante(id, c){
    var p = window.EB_PRODUITS && window.EB_PRODUITS[id]; if(!p) return '';
    var T = TEINTES[id], t = c && c.querySelector('.ens-t.on');
    if(T && t && p.variantes){
      var voulu = sansAccent(T.teintes[+t.getAttribute('data-k')].variante);
      for(var i = 0; i < p.variantes.length; i++){ if(sansAccent(p.variantes[i].label) === voulu) return p.variantes[i].variantId; }
      return '';
    }
    return p.variantId || (p.variantes && p.variantes[0] && p.variantes[0].variantId) || '';
  }
  function ajouter(btn){
    if(btn.classList.contains('ok') || btn.getAttribute('data-envoi')) return;
    var c = btn.closest('.ens-c'), v = variante(c.getAttribute('data-fiche'), c);
    // panier indisponible : on ouvre la fiche du soin à la place
    if(!v || typeof window.ebCartAddItem !== 'function'){ if(typeof window.ebFicheOpen === 'function' && window.EB_PRODUITS && window.EB_PRODUITS[c.getAttribute('data-fiche')]) window.ebFicheOpen(c.getAttribute('data-fiche')); else window.location.href = c.href; return; }
    btn.setAttribute('data-envoi', '1');
    function fini(ok){
      btn.removeAttribute('data-envoi'); if(!ok) return;
      btn.textContent = 'Ajouté'; btn.classList.add('ok');
      setTimeout(function(){ btn.textContent = 'Ajouter'; btn.classList.remove('ok'); }, 2000);
    }
    Promise.resolve(window.ebCartAddItem(v, 1)).then(function(r){ fini(!!r); }, function(){ fini(false); });
  }
  // écouté sur window, en tout premier : le lien de la carte (changement de site du panier) ne doit pas partir
  window.addEventListener('click', function(e){
    var t = e.target.closest && e.target.closest('.ens-t');
    if(t && root.contains(t)){ e.preventDefault(); e.stopImmediatePropagation(); choisirTeinte(t); return; }
    var b = e.target.closest && e.target.closest('.ens-aj'); if(!b || !root.contains(b)) return;
    e.preventDefault(); e.stopImmediatePropagation(); ajouter(b);
  }, true);
  window.addEventListener('keydown', function(e){
    if(e.key !== 'Enter' && e.key !== ' ') return;
    var t = e.target.closest && e.target.closest('.ens-t');
    if(t && root.contains(t)){ e.preventDefault(); e.stopImmediatePropagation(); choisirTeinte(t); return; }
    var b = e.target.closest && e.target.closest('.ens-aj'); if(!b || !root.contains(b)) return;
    e.preventDefault(); e.stopImmediatePropagation(); ajouter(b);
  }, true);

  // ── « Vrai ou faux ? » : la carte se retourne au toucher (ou avec Entrée / Espace) ──
  function retourner(c){ var r = c.classList.toggle('ret'); c.setAttribute('aria-pressed', r ? 'true' : 'false'); }
  root.addEventListener('click', function(e){ var c = e.target.closest && e.target.closest('.ens-vf .c'); if(c && root.contains(c)) retourner(c); });
  root.addEventListener('keydown', function(e){ var c = e.target.closest && e.target.closest('.ens-vf .c'); if(c && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); retourner(c); } });

  // ── Fiches : elles s'ouvrent ici même ──
  root.addEventListener('click', function(e){
    var c = e.target.closest && e.target.closest('.ens-c,.ens-rc,.vig'); if(!c) return;
    if(Date.now() - glisseFin < 450) return;
    var id = c.getAttribute('data-fiche');
    if(typeof window.ebFicheOpen === 'function' && window.EB_PRODUITS && window.EB_PRODUITS[id]){ e.preventDefault(); window.ebFicheOpen(id); }
  });
  function charger(i){
    if(i >= REGLAGES.fichiers.length){ majPrix(); chargerNotes(); return; }
    var f = REGLAGES.fichiers[i];
    if(document.querySelector('script[src*="' + f + '"]')){ charger(i + 1); return; }
    // on garde les fiches déjà présentes (ex. Balance) : le fichier Bloom ne doit jamais les effacer
    var avant = window.EB_PRODUITS;
    var s = document.createElement('script'); s.src = REGLAGES.base + f;
    s.onload = s.onerror = function(){ var P = window.EB_PRODUITS; if(avant && P && avant !== P){ for(var k in avant){ if(!(k in P)) P[k] = avant[k]; } } if(i < 2) majPrix(); charger(i + 1); };
    document.body.appendChild(s);
  }
  charger(0);

  // ── Notes des clientes (Judge.me) : étoiles + « N avis » sur la photo texture des vignettes, dès le premier avis ──
  function chargerNotes(){
    var BOUTIQUE = 'fyjy1d-t8.myshopify.com', STOREFRONT = 'https://' + BOUTIQUE + '/api/2026-07/graphql.json', STOREFRONT_TOKEN = '78021f0e69392d2d49e8daf26f8730af';
    var JUDGEME_BADGE = 'https://judge.me/api/v1/widgets/preview_badge', JUDGEME_TOKEN = '-VkYlsX3rxyFcQpINRq-Lm_31J4';
    var ETOILE = '<svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.6-.8z"/></svg>';
    var cartes = [].slice.call(root.querySelectorAll('.eb-v .vig.hov[data-fiche]')); if(!cartes.length) return;
    function lire(m, k){ try { return JSON.parse(m.getItem(k)); } catch(e){ return null; } }
    function garder(m, k, v){ try { m.setItem(k, JSON.stringify(v)); } catch(e){} }
    function afficher(notes){
      cartes.forEach(function(c){
        var n = notes[c.getAttribute('data-fiche')], st = c.querySelector('.st');
        if(!n || !(n.total >= 1) || !(n.moyenne > 0)){ if(st) st.hidden = true; c.classList.remove('a-st'); return; }
        if(!st){ st = document.createElement('div'); st.className = 'st'; st.innerHTML = ETOILE + ETOILE + ETOILE + ETOILE + ETOILE + '<span class="avc"></span>'; c.insertBefore(st, c.firstChild); }
        var plein = Math.round(n.moyenne);
        st.querySelectorAll('svg').forEach(function(s, i){ s.classList.toggle('vide', i >= plein); });
        st.setAttribute('aria-label', 'Note ' + n.moyenne.toFixed(1).replace('.', ',') + ' sur 5, ' + n.total + ' avis');
        st.querySelector('.avc').textContent = n.total + ' avis';
        st.hidden = false; c.classList.add('a-st');
      });
    }
    var deja = lire(sessionStorage, 'ens-notes'); if(deja){ afficher(deja); return; }
    var P = window.EB_PRODUITS || {}, ids = [], vus = {}, variantes = {};
    cartes.forEach(function(c){ var id = c.getAttribute('data-fiche'); if(!vus[id]){ vus[id] = 1; ids.push(id); } });
    ids.forEach(function(id){ var p = P[id]; var v = p && (p.variantId || (p.variantes && p.variantes[0] && p.variantes[0].variantId)); if(v) variantes[id] = String(v); });
    var connus = lire(localStorage, 'ebs-produits') || {};
    var manquants = ids.filter(function(id){ return variantes[id] && !connus[variantes[id]]; });
    var etape1 = !manquants.length ? Promise.resolve() : fetch(STOREFRONT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN },
      body: JSON.stringify({ query: '{nodes(ids:[' + manquants.map(function(id){ return '"gid://shopify/ProductVariant/' + variantes[id] + '"'; }).join(',') + ']){... on ProductVariant{id product{id}}}}' })
    }).then(function(r){ return r.json(); }).then(function(j){
      ((j && j.data && j.data.nodes) || []).forEach(function(n){ if(n && n.product) connus[String(n.id).split('/').pop()] = String(n.product.id).split('/').pop(); });
      garder(localStorage, 'ebs-produits', connus);
    });
    etape1.then(function(){
      var notes = {};
      return Promise.all(ids.map(function(id){
        var pid = connus[variantes[id]]; if(!pid) return null;
        return fetch(JUDGEME_BADGE + '?external_id=' + encodeURIComponent(pid) + '&api_token=' + encodeURIComponent(JUDGEME_TOKEN) + '&shop_domain=' + BOUTIQUE, { cache: 'no-store' })
          .then(function(r){ return r.json(); }).then(function(j){
            var d = new DOMParser().parseFromString((j && j.badge) || '', 'text/html').querySelector('[data-average-rating]');
            if(d) notes[id] = { moyenne: parseFloat(d.getAttribute('data-average-rating')) || 0, total: parseInt(d.getAttribute('data-number-of-reviews'), 10) || 0 };
          }).catch(function(){});
      })).then(function(){ garder(sessionStorage, 'ens-notes', notes); afficher(notes); });
    }).catch(function(){});
  }

  // ── Pour Google : la liste des soins (nom, photo, prix, marque) ──
  try {
    var vus = {}, liste = [].filter.call(root.querySelectorAll('.ens-c,.vig'), function(c){ var f = c.getAttribute('data-fiche'); if(vus[f]) return false; vus[f] = 1; return true; });
    var items = liste.map(function(c, i){
      var im = c.querySelector('.ph img') || c.querySelector('img'), sec = c.closest('.ens-s'), prixTxt = (c.querySelector('.ens-prix,.pv') || {}).textContent || '';
      prixTxt = (prixTxt.match(/[0-9]+,[0-9]+/) || [''])[0];
      var nom = c.querySelector('h3') ? c.querySelector('h3').textContent : (c.querySelector('.n') ? c.querySelector('.n').firstChild.textContent.trim() : '');
      return { "@type": "ListItem", position: i + 1, item: { "@type": "Product", name: nom, description: im ? im.alt : '', image: im ? brute(im) : '', category: sec ? sec.querySelector('h2').textContent : '', brand: { "@type": "Brand", name: "ELKHA.B" }, url: c.href,
        offers: { "@type": "Offer", price: prixTxt.replace(/[^0-9,]/g, '').replace(',', '.'), priceCurrency: "EUR", availability: "https://schema.org/InStock", url: c.href } } };
    });
    var ld = document.createElement('script'); ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: root.getAttribute("data-liste") || "Nos soins ELKHA.B", itemListElement: items });
    document.head.appendChild(ld);
    var qs = [].map.call(root.querySelectorAll('.ens-faq details'), function(d){
      return { "@type": "Question", name: d.querySelector('summary').textContent, acceptedAnswer: { "@type": "Answer", text: d.querySelector('.rep').textContent } };
    });
    if(qs.length){ var lq = document.createElement('script'); lq.type = 'application/ld+json'; lq.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: qs }); document.head.appendChild(lq); }
  } catch(err){}

  // ── L'échelle de texture : suit la lecture, rangée par rangée, et emmène à la rangée choisie ──
  var rail = document.createElement('div'); rail.className = 'ens-rail'; rail.setAttribute('aria-hidden', 'true');
  rail.innerHTML = '<i class="g" style="background:linear-gradient(180deg,' + teinte(0) + ',' + teinte(1) + ')"></i><i class="c"></i><div class="lab"></div>';
  document.body.appendChild(rail);
  var curseur = rail.querySelector('.c'), lab = rail.querySelector('.lab');
  var HAUT_RAIL = 220, rangs = [], rActuel = -1, minuterie = null, glisse = false, secR = null;
  // les rangées de la page affichée : les vignettes visibles, regroupées par ligne
  function lireRangs(){
    rangs = []; secR = root.querySelector('.ens-s.on');
    if(!secR || !secR.getAttribute('data-debut') || REGLAGES.typesSansEchelle.indexOf(secR.getAttribute('data-type')) > -1) return;
    var cartes = [].filter.call(secR.querySelectorAll('.ens-grid .ens-c'), function(c){ return !c.classList.contains('off') && c.offsetParent; });
    var haut = null;
    cartes.forEach(function(c){ var t = c.offsetTop; if(haut === null || Math.abs(t - haut) > 20){ rangs.push([]); haut = t; } rangs[rangs.length - 1].push(c); });
    if(rangs.length < 2) rangs = [];
  }
  function noms(r){ return rangs[r].map(function(c){ var h = c.querySelector('h3'); return h ? h.textContent.trim() : ''; }).filter(Boolean).join(' · '); }
  function placer(r, montrer){
    var n = rangs.length, t = n > 1 ? r / (n - 1) : 0, pos = ((r + .5) / n * 100) + '%';
    curseur.style.top = pos; lab.style.top = pos;
    var col = teinte(t).replace('rgb(', 'rgba(').replace(')', ',.92)');
    lab.style.background = col; lab.style.color = sombre(t) ? REGLAGES.fondSite : '#111';
    var mot = r === 0 ? secR.getAttribute('data-debut') : r === n - 1 ? secR.getAttribute('data-fin') : '';
    lab.innerHTML = mot ? esc(mot) + '<small>' + esc(noms(r)) + '</small>' : '<small style="margin:0">' + esc(noms(r)) + '</small>';
    if(montrer){ rail.classList.add('lb'); clearTimeout(minuterie); if(!glisse) minuterie = setTimeout(function(){ rail.classList.remove('lb'); }, 2000); }
  }
  function suivre(){
    if(!rangs.length){ rail.classList.remove('vu'); return; }
    var barre = bar ? bar.getBoundingClientRect().bottom : REGLAGES.espaceMenu;
    rail.style.top = (Math.max(REGLAGES.espaceMenu, barre) + 16) + 'px'; rail.style.height = HAUT_RAIL + 'px';
    var rb = root.getBoundingClientRect(); rail.style.left = (rb.right - 30 - (window.innerWidth >= 900 ? 18 : 0)) + 'px'; rail.style.right = 'auto';
    var debut = rangs[0][0].getBoundingClientRect().top < window.innerHeight * .55;
    var der = rangs[rangs.length - 1][0].getBoundingClientRect();
    var visible = debut && der.bottom > barre + 40 && !(bar && bar.classList.contains('ouvert'));
    rail.classList.toggle('vu', visible);
    if(glisse) return;
    var ligne = window.innerHeight * .45, r = 0;
    rangs.forEach(function(g, k){ if(g[0].getBoundingClientRect().top < ligne) r = k; });
    if(r !== rActuel){ var avant = rActuel; rActuel = r; placer(r, visible && avant !== -1); }
  }
  window.ebNsEchelle = function(){ lireRangs(); rActuel = -1; rail.classList.remove('lb'); suivre(); };
  function rangSous(y){ var b = rail.getBoundingClientRect(), t = Math.min(1, Math.max(0, (y - b.top) / b.height)); return Math.min(rangs.length - 1, Math.floor(t * rangs.length)); }
  rail.addEventListener('pointerdown', function(e){
    if(!rangs.length) return;
    glisse = true; rail.classList.add('glisse'); try { rail.setPointerCapture(e.pointerId); } catch(err){}
    rActuel = rangSous(e.clientY); placer(rActuel, true); e.preventDefault();
  });
  rail.addEventListener('pointermove', function(e){ if(!glisse) return; var r = rangSous(e.clientY); if(r !== rActuel){ rActuel = r; placer(r, true); } });
  function lacher(){
    if(!glisse) return; glisse = false; rail.classList.remove('glisse');
    var c = rangs[rActuel] && rangs[rActuel][0];
    if(c){ var barre = bar ? bar.offsetHeight : 0; window.scrollTo({ top: window.scrollY + c.getBoundingClientRect().top - REGLAGES.espaceMenu - barre - 20, behavior: 'smooth' }); }
    clearTimeout(minuterie); minuterie = setTimeout(function(){ rail.classList.remove('lb'); }, 2000);
  }
  rail.addEventListener('pointerup', lacher); rail.addEventListener('pointercancel', lacher);
  window.addEventListener('scroll', suivre, { passive: true });
  window.addEventListener('resize', function(){ lireRangs(); suivre(); });
  window.addEventListener('load', function(){ lireRangs(); suivre(); });

  // ── Démarrage ──
  majPrix(); barres();
  var demande = (location.search.match(new RegExp('[?&]' + PARAM + '=([a-z-]+)')) || [])[1];
  afficher(demande || DEFAUT, false);
  if(!ban) root.classList.add('ens-vu');
  setTimeout(function(){ root.classList.add('ens-vu'); }, 1600);   // sécurité : la page s'affiche toujours
  var largeur = window.innerWidth;
  window.addEventListener('resize', function(){ colorer(); ajusterTitre(); if(window.innerWidth !== largeur){ largeur = window.innerWidth; barres(); } });
  ajusterTitre(); setTimeout(ajusterTitre, 500); if(document.fonts && document.fonts.ready) document.fonts.ready.then(ajusterTitre);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(colorer);
  }
})();
