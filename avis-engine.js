// © 2026 ELKHA.B — Tous droits réservés. Reproduction interdite.
(function(){
  // ==========================================================================
  // ELKHA.B — Panneau « Votre avis compte »
  // S'ouvre par-dessus la page (comme le diagnostic). La cliente ne quitte jamais
  // la page : panier et position sont conservés.
  // ==========================================================================

  // Les avis partent chez Judge.me (appli d'avis de la boutique Shopify), avec le jeton PUBLIC
  // (prévu pour être dans une page) ; ils sont publiés automatiquement puis affichés par reviews-engine.js.
  var JUDGEME = 'https://judge.me/api/v1/reviews';
  var JUDGEME_TOKEN = '-VkYlsX3rxyFcQpINRq-Lm_31J4';
  var BOUTIQUE = 'fyjy1d-t8.myshopify.com';
  // Judge.me range les avis par produit Shopify : la variante de la fiche donne le numéro du produit
  var STOREFRONT = 'https://' + BOUTIQUE + '/api/2026-07/graphql.json';
  var STOREFRONT_TOKEN = '78021f0e69392d2d49e8daf26f8730af';
  var FICHES = ['https://elkhabskincare.github.io/elkhab-site/produits-data-test.js', 'https://elkhabskincare.github.io/elkhab-site/produits-balance-test.js'];
  // Soins proposés dans la liste « Choisissez le soin » (même nom que le champ « avis » des fiches)
  var PRODUITS = [
    'Radiance C Serum','Lumi-Bloom Niacinamide 5','Luminescence Jour','Luminescence Nuit',
    'Gelée Lumi-Bloom au Prébiotique','Rituel Luminescence','Radiance Protect','Lumi-Veil CC Cream',
    'Radiance Eye Cream','Lumi-Eyes Bright & Glow Niacinamide + Acide hyaluronique',
    'Lumi-Eyes Bright & Glow Caféine + Vitamine C','Lumi-Eyes Bright & Glow Antioxydants + Provitamine B5',
    'Routine éclat','Routine hydratation','Routine fermeté','Routine équilibre',
    'Routine teint & protection','Routine regard','Routine régénération',
    // Bloom, nouveaux soins
    'Lumi-Bloom Arbutin','Milky Bloom','Lumi-Pure','Radiance Cleanser','Luminescence Boost','Lumi-Glow PDRN',
    // Balance
    'Hydra Balance','Balance Calm Jour','Balance Calm Nuit','Ceramide Night Restore','Cellular Renew','Cellular Eye Restore','Active Lift',
    'Age Lift','Eye Lift','Cellular Reveal','Bakuchiol Elixir','Spot Control','Bright Control','BHA Balance','Glyco Balance','AHA Balance Peel',
    'Routine essentielle','Routine anti-âge','Routine anti-taches','Routine apaisante','Routine renouvellement',
    // Coffrets des fêtes
    'Le Temps Suspendu','Rituel de Minuit','Nouvelle Aube',"Lumière d'hiver","Velours d'Hiver"
  ];
  var BANNIERE = 'https://cdn.shopify.com/s/files/1/1016/8683/7593/files/file_000000002aac81f4b0c844adde3b8458.png?v=1790842458&width=1200';

  // ------------------------------------------------------------------ STYLE
  var css = ''
  + ".eb-av-overlay{position:fixed;inset:0;background:#141414;color:#fff;z-index:99999;transform:translateX(-100%);transition:transform .5s cubic-bezier(.65,0,.35,1);overflow-y:auto;font-family:'Montserrat',sans-serif;-webkit-overflow-scrolling:touch}"
  + ".eb-av-overlay.open{transform:translateX(0)}"
  + ".eb-av-overlay *{box-sizing:border-box}"
  + ".eb-av-overlay,.eb-av-overlay input,.eb-av-overlay select,.eb-av-overlay textarea,.eb-av-overlay button{font-family:'Montserrat',sans-serif !important}"
  + ".eb-av-close{position:fixed;top:20px;right:20px;z-index:100000;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.35);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.5);display:none;align-items:center;justify-content:center;font-family:'Montserrat',sans-serif;font-size:20px;font-weight:300;line-height:1;color:#000;cursor:pointer;padding:0;transition:transform .2s ease}"
  + ".eb-av-close.visible{display:flex}"
  + ".eb-av-close:hover{transform:scale(1.1)}"
  + ".eb-av-inner{max-width:540px;margin:0 auto;padding:76px 24px 70px}"
  + ".eb-av-banner{display:block;width:100%;height:auto;margin:0 0 34px}"
  + ".eb-av-title{font-size:20px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;text-align:center;margin:0 0 16px;color:#fff}"
  + ".eb-av-intro{font-size:13.5px;line-height:1.8;text-align:center;opacity:.75;margin:0 0 38px}"
  + ".eb-av-label{font-size:11.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;margin:34px 0 14px}"
  + ".eb-av-overlay input,.eb-av-overlay select,.eb-av-overlay textarea{width:100%;font-size:15px;color:#fff;background:transparent;border:none;border-bottom:1.5px solid rgba(255,255,255,.85);border-radius:0;padding:12px 2px;margin-bottom:14px;outline:none;-webkit-appearance:none;appearance:none}"
  + ".eb-av-overlay input::placeholder,.eb-av-overlay textarea::placeholder{color:#fff;opacity:.45}"
  + ".eb-av-overlay select{background-image:linear-gradient(45deg,transparent 50%,#fff 50%),linear-gradient(135deg,#fff 50%,transparent 50%);background-position:calc(100% - 14px) 50%,calc(100% - 9px) 50%;background-size:5px 5px,5px 5px;background-repeat:no-repeat;padding-right:28px}"
  + ".eb-av-overlay select option{color:#000;background:#fff}"
  + ".eb-av-overlay textarea{border:1px solid rgba(255,255,255,.35);padding:12px 14px;min-height:96px;resize:vertical;line-height:1.6;margin:10px 0 0}"
  + ".eb-av-row{display:flex;gap:16px}.eb-av-row > *{flex:1}"
  + ".eb-av-card{border:1px solid rgba(255,255,255,.2);padding:18px;margin-bottom:16px;position:relative}"
  + ".eb-av-card-head{display:flex;align-items:center;gap:14px;margin-bottom:12px}"
  + ".eb-av-card-img{width:60px;height:60px;object-fit:cover;flex-shrink:0;background:#2a2a2a}"
  + ".eb-av-card-name{font-size:14.5px;font-weight:600;line-height:1.4}"
  + ".eb-av-stars{display:flex;gap:6px;margin:4px 0 2px}"
  + ".eb-av-star{background:none;border:none;padding:2px;font-size:26px;line-height:1;cursor:pointer;color:#4a4a4a;transition:transform .15s ease,color .15s ease}"
  + ".eb-av-star.on{color:#fff}.eb-av-star:hover{transform:scale(1.15)}"
  + ".eb-av-remove{position:absolute;top:10px;right:12px;background:none;border:none;font-size:20px;line-height:1;cursor:pointer;color:#fff;opacity:.45}.eb-av-remove:hover{opacity:1}"
  + ".eb-av-link{display:inline-block;background:none;border:none;padding:4px 0;font-size:12px;letter-spacing:.06em;text-decoration:underline;cursor:pointer;color:#fff;opacity:.75}"
  + ".eb-av-error{font-size:13px;line-height:1.6;color:#ff8a80;margin:18px 0 0}"
  + ".eb-av-send{display:block;width:100%;margin-top:22px;background:#fff;color:#000;border:none;padding:18px;font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:transform .2s ease,opacity .2s ease}"
  + ".eb-av-send:hover{transform:scale(1.02)}.eb-av-send[disabled]{opacity:.5;cursor:default;transform:none}"
  + ".eb-av-note{font-size:11.5px;line-height:1.7;text-align:center;opacity:.5;margin:14px 0 0}"
  + ".eb-av-thanks{text-align:center;padding:30px 0 10px;display:none}"
  + ".eb-av-thanks-title{font-size:18px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin:0 0 14px}"
  + ".eb-av-thanks p{font-size:14px;line-height:1.8;opacity:.75;margin:0 0 26px}"
  + ".eb-av-thanks button{display:inline-block;background:#fff;color:#000;border:none;padding:16px 30px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}"
  // ---- Thème par gamme (dégradé en diagonale, comme le bloc « Vos expériences » des fiches)
  // Actif seulement si le fichier produits contient window.EB_AVIS_DEGRADE = true
  + ".eb-av-overlay.eb-av-bloom{--av-fond:linear-gradient(var(--av-sens),#f7efe6 0%,#f4e7dd 5%,#f0e0d4 10%,#efdace 15%,#edd4c8 20%,#eccfc2 25%,#eacbbc 30%,#e8c6b6 35%,#e6c1af 40%,#e4bca8 45%,#e2b7a2 50%,#e0b39e 55%,#deaf9a 60%,#ddaa96 65%,#dba592 70%,#d79f8d 75%,#d29888 80%,#cb8f82 85%,#c2847c 90%,#b77876 95%,#ac6b70 100%);--av-encre:#3a1a12;--av-rgb:58,26,18;--av-bouton:#5a1823}"
  + ".eb-av-overlay.eb-av-balance{--av-fond:linear-gradient(var(--av-sens),#f5f4ef 0%,#eef0ea 5%,#e7ece6 10%,#e2e8e2 15%,#dee5de 20%,#d9e2d9 25%,#d4ded4 30%,#cdd8ce 35%,#c5d2c6 40%,#bdcbbe 45%,#b4c4b6 50%,#acbeae 55%,#a3b7a7 60%,#9ab09f 65%,#91a998 70%,#89a290 75%,#829a8a 80%,#7a9284 85%,#71887d 90%,#677b72 95%,#5c6b66 100%);--av-encre:#18302a;--av-rgb:24,48,42;--av-bouton:#18302a}"
  // Sens du dégradé : en diagonale (haut gauche → bas droite), sur mobile comme sur ordinateur
  + ".eb-av-overlay{--av-sens:155deg}"
  + ".eb-av-overlay.eb-av-theme{background:var(--av-fond);color:var(--av-encre)}"
  + ".eb-av-overlay.eb-av-theme .eb-av-title,.eb-av-overlay.eb-av-theme .eb-av-card-name,.eb-av-overlay.eb-av-theme .eb-av-remove,.eb-av-overlay.eb-av-theme .eb-av-link{color:var(--av-encre)}"
  + ".eb-av-overlay.eb-av-theme input,.eb-av-overlay.eb-av-theme select,.eb-av-overlay.eb-av-theme textarea{color:var(--av-encre);border-bottom-color:rgba(var(--av-rgb),.55)}"
  + ".eb-av-overlay.eb-av-theme input::placeholder,.eb-av-overlay.eb-av-theme textarea::placeholder{color:var(--av-encre);opacity:.5}"
  + ".eb-av-overlay.eb-av-theme select{background-image:linear-gradient(45deg,transparent 50%,var(--av-encre) 50%),linear-gradient(135deg,var(--av-encre) 50%,transparent 50%)}"
  + ".eb-av-overlay.eb-av-theme textarea{border:none;border-bottom:1.5px solid rgba(var(--av-rgb),.55);background:transparent;padding:12px 2px;min-height:84px;margin:6px 0 0}"
  + ".eb-av-overlay.eb-av-theme .eb-av-card{border:none;background:none;padding:4px 0 0;margin-bottom:30px}"
  + ".eb-av-overlay.eb-av-theme .eb-av-remove{top:2px;right:0}"
  + ".eb-av-overlay.eb-av-theme .eb-av-card-img{background:#fbf6f1}"
  + ".eb-av-overlay.eb-av-theme .eb-av-star{color:rgba(var(--av-rgb),.22)}.eb-av-overlay.eb-av-theme .eb-av-star.on{color:var(--av-bouton)}"
  + ".eb-av-overlay.eb-av-theme .eb-av-error{color:#a3242c}"
  + ".eb-av-overlay.eb-av-theme .eb-av-send,.eb-av-overlay.eb-av-theme .eb-av-thanks button{background:var(--av-bouton);color:#fbf6f1}"
  // Bannière noire ELKHA.B : de bout en bout en haut de la page, logo au centre
  + ".eb-av-overlay.eb-av-theme{overflow-x:hidden}"
  + ".eb-av-overlay.eb-av-theme .eb-av-inner{padding-top:0}"
  + ".eb-av-overlay.eb-av-theme .eb-av-bandeau{background:#000;margin:0 calc(50% - 50vw) 34px}"
  + ".eb-av-overlay.eb-av-theme .eb-av-bandeau .eb-av-banner{max-width:760px;margin:0 auto}"
  // ---- Nouvelle DA (en test sur Balance) : fond du site, halos très pâles, sceau E.B embossé, flacon fondu dans le fond
  + ".eb-av-tete,.eb-av-filet{display:none}"
  + ".eb-av-overlay.eb-av-doux.eb-av-balance{--h1:rgba(195,204,143,.34);--h1z:rgba(195,204,143,0);--h2:rgba(180,192,159,.26);--h2z:rgba(180,192,159,0);--etoile:#7d8f66;--filet:linear-gradient(90deg,#ebecdb,#c3cc8f,#85a33a,#2b3826)}"
  + ".eb-av-overlay.eb-av-doux.eb-av-bloom{--h1:rgba(230,203,189,.45);--h1z:rgba(230,203,189,0);--h2:rgba(211,155,130,.22);--h2z:rgba(211,155,130,0);--etoile:#c58b74;--filet:linear-gradient(90deg,#efe5da,#e6cbbd,#d39b82,#eb895e,#6d222a)}"
  + ".eb-av-overlay.eb-av-doux{background:radial-gradient(620px 520px at 100% 0%,var(--h1),var(--h1z) 70%),radial-gradient(680px 560px at 0% 100%,var(--h2),var(--h2z) 70%),#f5f4f0;background-attachment:fixed;color:#1f241c}"
  + ".eb-av-overlay.eb-av-doux .eb-av-bandeau{display:none}"
  + ".eb-av-overlay.eb-av-doux .eb-av-inner{padding-top:64px}"
  + ".eb-av-overlay.eb-av-doux .eb-av-tete{display:flex;flex-direction:column;align-items:center}"
  + ".eb-av-overlay.eb-av-doux .eb-griffe{display:block;height:24px;width:auto;margin:0 auto;color:#efebe3;filter:drop-shadow(1px 1px 0 rgba(120,105,85,.55)) drop-shadow(-1px -1px 0 #fff)}.eb-av-overlay.eb-av-doux .eb-sceau{display:inline-block;margin:0 0 16px;padding:9px 14px 8px;border:1px solid #cbc5b6;outline:1px solid #e2ddd1;outline-offset:3px;background:rgba(255,255,255,.4);font-size:16px;font-weight:800;letter-spacing:.16em;line-height:1;color:#e4dfd3;text-shadow:0 1px 0 #fff,0 -1px 0 #b7b1a1}"
  + ".eb-av-overlay.eb-av-doux .eb-av-hero{display:none;margin:0 0 6px}"
  + ".eb-av-overlay.eb-av-doux.eb-av-un .eb-av-hero{display:block}"
  + ".eb-av-overlay.eb-av-doux .eb-av-hero img{display:block;height:170px;width:auto;filter:brightness(1.06);mix-blend-mode:multiply;-webkit-mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent),linear-gradient(180deg,transparent,#000 12%,#000 88%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent),linear-gradient(180deg,transparent,#000 12%,#000 88%,transparent);mask-composite:intersect}"
  + ".eb-av-overlay.eb-av-doux .eb-av-kicker{font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:#777;margin:4px 0 8px}"
  + ".eb-av-overlay.eb-av-doux .eb-av-title{font-size:24px;font-weight:600;letter-spacing:.01em;text-transform:none;color:#111;margin:0}"
  + ".eb-av-overlay.eb-av-doux .eb-av-filet{display:block;width:56px;height:2px;margin:12px auto 0;background:var(--filet)}"
  + ".eb-av-overlay.eb-av-doux .eb-av-intro{font-size:13px;font-weight:300;color:#444;opacity:1;margin:18px 0 22px}"
  + ".eb-av-overlay.eb-av-doux .eb-av-form{display:flex !important;flex-direction:column}"
  + ".eb-av-overlay.eb-av-doux .eb-av-form > *{order:5}"
  + ".eb-av-overlay.eb-av-doux .eb-av-products{order:1}.eb-av-overlay.eb-av-doux .eb-av-add{order:2;align-self:flex-start}"
  + ".eb-av-overlay.eb-av-doux .eb-av-lbl-soins{display:none}"
  + ".eb-av-overlay.eb-av-doux .eb-av-label{font-size:10px;font-weight:400;letter-spacing:.22em;color:#555;margin:26px 0 4px}"
  + ".eb-av-overlay.eb-av-doux input,.eb-av-overlay.eb-av-doux select{color:#1f241c;font-size:14px;font-weight:300;border-bottom:1px solid #cfccc2}"
  + ".eb-av-overlay.eb-av-doux input::placeholder,.eb-av-overlay.eb-av-doux textarea::placeholder{color:#999;opacity:1}"
  + ".eb-av-overlay.eb-av-doux select{background-image:linear-gradient(45deg,transparent 50%,#555 50%),linear-gradient(135deg,#555 50%,transparent 50%)}"
  + ".eb-av-overlay.eb-av-doux .eb-av-card{background:none;border:none;padding:0;margin:0 0 14px}"
  + ".eb-av-overlay.eb-av-doux .eb-av-card + .eb-av-card{background:#faf9f6;border:1px solid #e4e1d8;padding:14px 16px}"
  + ".eb-av-overlay.eb-av-doux.eb-av-un .eb-av-card-head{display:none}"
  + ".eb-av-overlay.eb-av-doux .eb-av-card-img{width:52px;height:64px;object-fit:contain;background:none;mix-blend-mode:multiply}"
  + ".eb-av-overlay.eb-av-doux .eb-av-card-name{font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#111}"
  + ".eb-av-overlay.eb-av-doux .eb-av-stars{justify-content:center;margin:2px 0 10px}"
  + ".eb-av-overlay.eb-av-doux .eb-av-star{color:#d8d6cc;font-size:28px}.eb-av-overlay.eb-av-doux .eb-av-star.on{color:var(--etoile)}"
  + ".eb-av-overlay.eb-av-doux textarea{color:#1f241c;font-weight:300;background:rgba(255,255,255,.5);border:1px solid #e4e1d8;padding:12px 14px;min-height:110px;margin:0}"
  + ".eb-av-overlay.eb-av-doux .eb-av-link,.eb-av-overlay.eb-av-doux .eb-av-remove{color:#444}"
  + ".eb-av-overlay.eb-av-doux .eb-av-error{color:#a3242c}"
  + ".eb-av-overlay.eb-av-doux .eb-av-send,.eb-av-overlay.eb-av-doux .eb-av-thanks button{background:#111;color:#fff;font-size:11px;font-weight:600;letter-spacing:.2em}"
  + ".eb-av-overlay.eb-av-doux .eb-av-note{color:#888;opacity:1;font-weight:300}"
  + ".eb-av-overlay.eb-av-doux .eb-av-thanks-title{color:#111;text-transform:none;font-size:22px;font-weight:600;letter-spacing:.01em}"
  + ".eb-av-overlay.eb-av-doux .eb-av-thanks p{color:#444;opacity:1;font-weight:300}"
  + ".eb-av-overlay.eb-av-doux ~ .eb-av-close,.eb-av-close.eb-av-close-doux{background:#fff;border-color:#e4e1d8;color:#111}";

  // ------------------------------------------------------------------ STRUCTURE
  var overlay, list, errorEl, sendBtn, formEl, thanksEl, closeBtn;
  var built = false;

  function build(){
    if(built) return;
    built = true;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    if(!document.querySelector('link[href*="family=Montserrat"]')){
      var lk = document.createElement('link'); lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap';
      document.head.appendChild(lk);
    }
    overlay = document.createElement('div');
    overlay.className = 'eb-av-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Laisser un avis');
    overlay.innerHTML = ''
      + '<div class="eb-av-inner">'
      +   '<div class="eb-av-bandeau"><img class="eb-av-banner" src="' + BANNIERE + '" alt="ELKHA.B Paris"></div>'
      +   '<div class="eb-av-tete"><div class="eb-sceau"><svg class="eb-griffe" viewBox="18 7 72 90" aria-hidden="true"><g fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width="5" stroke-linejoin="miter"><rect x="48" y="10" width="7" height="84"/><rect x="21" y="10" width="27" height="2.4"/><rect x="28" y="49.12" width="20" height="2.4"/><rect x="21" y="91.60" width="27" height="2.4"/><path d="M55 10H65A16.5 20.16 0 0 1 65 50.32H55ZM55 12.4H64.5A10.8 18.36 0 0 1 64.5 49.12H55Z"/><path d="M55 50.32H68A19 21.84 0 0 1 68 94H55ZM55 51.52H67.5A12.6 20.04 0 0 1 67.5 91.60H55Z"/></g></svg></div><div class="eb-av-hero"><img alt=""></div><p class="eb-av-kicker">La parole aux B.</p></div>'
      +   '<h2 class="eb-av-title">Votre avis compte</h2><div class="eb-av-filet"></div>'
      +   '<p class="eb-av-intro">Texture, sensations, évolution de votre peau… Partagez votre expérience, simplement et sincèrement. Votre avis aidera d’autres peaux à trouver les soins qui leur correspondent.</p>'
      +   '<div class="eb-av-form">'
      +     '<div class="eb-av-label">Vous</div>'
      +     '<input type="text" class="eb-av-prenom" placeholder="Prénom" maxlength="40" autocomplete="given-name">'
      +     '<input type="email" class="eb-av-email" placeholder="E-mail (jamais publié)" maxlength="120" autocomplete="email" inputmode="email">'
      +     '<div class="eb-av-row">'
      +       '<input type="text" class="eb-av-age" placeholder="Âge" inputmode="numeric" maxlength="3">'
      +       '<select class="eb-av-peau">'
      +         '<option value="">Type de peau</option>'
      +         '<option value="Peau sèche">Peau sèche</option>'
      +         '<option value="peau grasse">Peau grasse</option>'
      +         '<option value="Peau mixte">Peau mixte</option>'
      +         '<option value="Peau sensible">Peau sensible</option>'
      +         '<option value="Peau normale">Peau normale</option>'
      +         '<option value="Peau acnéique">Peau acnéique</option>'
      +       '</select>'
      +     '</div>'
      +     '<div class="eb-av-label eb-av-lbl-soins">Vos soins</div>'
      +     '<div class="eb-av-products"></div>'
      +     '<button type="button" class="eb-av-link eb-av-add">+ Donner aussi mon avis sur un autre soin</button>'
      +     '<input type="text" class="eb-av-hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">'
      +     '<div class="eb-av-error" role="alert"></div>'
      +     '<button type="button" class="eb-av-send">Envoyer mes avis</button>'
      +     '<p class="eb-av-note">Votre e-mail reste privé : il sert uniquement à authentifier votre avis.</p>'
      +   '</div>'
      +   '<div class="eb-av-thanks">'
      +     '<div class="eb-av-thanks-title">Merci 🤍</div>'
      +     '<p>Vos avis ont bien été envoyés. Ils apparaîtront sur le site d’ici quelques minutes. Merci de faire grandir ELKHA.B avec nous.</p>'
      +     '<button type="button" class="eb-av-continue">Continuer mes achats</button>'
      +   '</div>'
      + '</div>';
    document.body.appendChild(overlay);

    list = overlay.querySelector('.eb-av-products');
    errorEl = overlay.querySelector('.eb-av-error');
    sendBtn = overlay.querySelector('.eb-av-send');
    formEl = overlay.querySelector('.eb-av-form');
    thanksEl = overlay.querySelector('.eb-av-thanks');

    closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'eb-av-close';
    closeBtn.setAttribute('aria-label', 'Fermer');
    closeBtn.innerHTML = '&times;';
    document.body.appendChild(closeBtn);
    closeBtn.addEventListener('click', ebAvisClose);
    overlay.querySelector('.eb-av-continue').addEventListener('click', ebAvisClose);
    overlay.querySelector('.eb-av-add').addEventListener('click', function(){ addCard('', '', '', true); });
    sendBtn.addEventListener('click', send);
  }

  function safeImg(src){
    if(!src) return '';
    if(src.indexOf('//') === 0) src = 'https:' + src;
    return /^https:\/\/cdn\.shopify\.com\//.test(src) ? src : '';
  }

  function addCard(choice, display, img, removable){
    var card = document.createElement('div');
    card.className = 'eb-av-card';
    card.dataset.note = '';

    var head = document.createElement('div');
    head.className = 'eb-av-card-head';
    var src = safeImg(img);
    if(src){
      var im = document.createElement('img');
      im.className = 'eb-av-card-img'; im.src = src; im.alt = '';
      head.appendChild(im);
    }
    var nameEl = document.createElement('div');
    nameEl.className = 'eb-av-card-name';
    nameEl.textContent = display || choice || 'Votre soin';
    head.appendChild(nameEl);
    card.appendChild(head);

    if(choice && PRODUITS.indexOf(choice) !== -1){
      card.dataset.choice = choice;
    } else {
      var sel = document.createElement('select');
      var opt0 = document.createElement('option'); opt0.value = ''; opt0.textContent = 'Choisissez le soin';
      sel.appendChild(opt0);
      PRODUITS.forEach(function(p){ var o = document.createElement('option'); o.value = p; o.textContent = p; sel.appendChild(o); });
      sel.addEventListener('change', function(){ card.dataset.choice = sel.value; if(!display) nameEl.textContent = sel.value || 'Votre soin'; });
      card.dataset.choice = '';
      card.appendChild(sel);
    }

    var stars = document.createElement('div');
    stars.className = 'eb-av-stars';
    for(var s = 1; s <= 5; s++){
      (function(val){
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'eb-av-star'; b.textContent = '★';
        b.setAttribute('aria-label', val + ' sur 5');
        b.addEventListener('click', function(){
          card.dataset.note = String(val);
          stars.querySelectorAll('.eb-av-star').forEach(function(x, idx){ x.classList.toggle('on', idx < val); });
          errorEl.textContent = '';
        });
        stars.appendChild(b);
      })(s);
    }
    card.appendChild(stars);

    var ta = document.createElement('textarea');
    ta.placeholder = 'Votre avis sur ce soin…';
    ta.maxLength = 1500;
    card.appendChild(ta);

    if(removable){
      var rm = document.createElement('button');
      rm.type = 'button'; rm.className = 'eb-av-remove'; rm.innerHTML = '&times;';
      rm.setAttribute('aria-label', 'Retirer ce soin');
      rm.addEventListener('click', function(){ card.remove(); });
      card.appendChild(rm);
    }
    list.appendChild(card);
  }

  // ------------------------------------------------------------------ OUVERTURE / FERMETURE
  // items : [{ n: 'Nom du formulaire', d: 'Nom affiché', i: 'photo' }, ...]
  // Gamme de la page : Balance sur le site Balance, Bloom partout ailleurs (tous les soins notés sont Bloom)
  // Soin Balance (gamme: 'balance' dans les fiches) : vert aussi en dehors du site Balance
  function estBalance(items){
    var P = window.EB_PRODUITS || {};
    return (items || []).some(function(it){
      for(var k in P){ if(P[k] && P[k].gamme === 'balance' && (P[k].avis === it.n || P[k].nom === it.n)) return true; }
      return false;
    });
  }
  function themeGamme(items){
    if(!window.EB_AVIS_DEGRADE) return '';
    return (/balance/i.test(window.location.hostname) || estBalance(items)) ? 'eb-av-balance' : 'eb-av-bloom';
  }
  // Le fond de la bande prend exactement le noir de la bannière (lu dans un coin de l'image)
  var noirLu = false;
  function noirBanniere(){
    if(noirLu) return; noirLu = true;
    var im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = function(){
      try {
        var c = document.createElement('canvas'); c.width = c.height = 1;
        var x = c.getContext('2d'); x.drawImage(im, 2, 2, 1, 1, 0, 0, 1, 1);
        var p = x.getImageData(0, 0, 1, 1).data;
        overlay.querySelector('.eb-av-bandeau').style.background = 'rgb(' + p[0] + ',' + p[1] + ',' + p[2] + ')';
      } catch(e){}
    };
    im.src = BANNIERE;
  }
  function ebAvisOpen(items){
    build();
    overlay.classList.remove('eb-av-theme', 'eb-av-bloom', 'eb-av-balance', 'eb-av-doux', 'eb-av-un');
    var t = themeGamme(items);
    var doux = !!t;   // nouvelle DA (Bloom et Balance, quand le site de test l'active)
    if(t) overlay.classList.add('eb-av-theme', t);
    if(doux) overlay.classList.add('eb-av-doux');
    if(closeBtn) closeBtn.classList.toggle('eb-av-close-doux', doux);
    var titre = overlay.querySelector('.eb-av-title'), hero = overlay.querySelector('.eb-av-hero img');
    titre.textContent = 'Votre avis compte';
    var reconnus = (items || []).filter(function(it){ return it && it.n && PRODUITS.indexOf(it.n) !== -1; });
    if(doux && reconnus.length === 1){
      var P = window.EB_PRODUITS || {}, fiche = null;
      for(var k in P){ if(P[k] && (P[k].avis === reconnus[0].n || P[k].nom === reconnus[0].n)){ fiche = P[k]; break; } }
      var m = (fiche && fiche.media) || {};
      var photo = safeImg(m.accord || m.miniature || (m.images && m.images[0]) || reconnus[0].i || '');   // routines : leur photo carrousel
      titre.textContent = 'Votre avis sur ' + ((fiche && fiche.nom) || reconnus[0].d || reconnus[0].n);
      if(photo){ hero.src = photo + (photo.indexOf('?') < 0 ? '?' : '&') + 'width=600'; overlay.classList.add('eb-av-un'); }
    }
    list.innerHTML = '';
    errorEl.textContent = '';
    formEl.style.display = 'block';
    thanksEl.style.display = 'none';
    sendBtn.disabled = false;
    sendBtn.textContent = doux ? 'Envoyer mon avis' : 'Envoyer mes avis';

    var seen = {};
    (items || []).forEach(function(it){
      var c = it && it.n ? it.n : '';
      if(!c || PRODUITS.indexOf(c) === -1 || seen[c]) return; // soin non reconnu : ignoré
      seen[c] = true;
      addCard(c, it.d || '', it.i || '', false);
    });
    if(!list.children.length){ addCard('', '', '', false); }

    overlay.scrollTop = 0;
    requestAnimationFrame(function(){ overlay.classList.add('open'); });
    closeBtn.classList.add('visible');
    document.documentElement.style.overflow = 'hidden';
  }
  function ebAvisClose(){
    if(!overlay) return;
    overlay.classList.remove('open');
    if(closeBtn) closeBtn.classList.remove('visible');
    document.documentElement.style.overflow = '';
  }
  window.ebAvisOpen = ebAvisOpen;
  window.ebAvisClose = ebAvisClose;

  // ------------------------------------------------------------------ ENVOI
  // Fiche du soin (champ « avis » ou nom) → numéro du produit Shopify
  function ficheDuSoin(nom){
    var P = window.EB_PRODUITS || {};
    for(var k in P){ if(P[k] && (P[k].avis === nom || P[k].nom === nom)) return P[k]; }
    return null;
  }
  // Fiches pas encore dans la page (ex. arrivée depuis l'e-mail) : on les charge, sans effacer celles déjà là
  function chargerFiches(){
    return FICHES.reduce(function(suite, url){
      return suite.then(function(){
        if(document.querySelector('script[src*="' + url.split('/').pop() + '"]')) return;
        return new Promise(function(ok){
          var avant = window.EB_PRODUITS, s = document.createElement('script');
          s.src = url;
          s.onload = s.onerror = function(){
            var P = window.EB_PRODUITS;
            if(avant && P && avant !== P){ for(var k in avant){ if(!(k in P)) P[k] = avant[k]; } }
            ok();
          };
          document.head.appendChild(s);
        });
      });
    }, Promise.resolve());
  }
  async function produitShopify(nom){
    var fiche = ficheDuSoin(nom);
    if(!fiche){ await chargerFiches(); fiche = ficheDuSoin(nom); }
    var variante = fiche && (fiche.variantId || (fiche.variantes && fiche.variantes[0] && fiche.variantes[0].variantId));
    if(!variante) return '';
    var r = await fetch(STOREFRONT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN },
      body: JSON.stringify({ query: '{node(id:"gid://shopify/ProductVariant/' + variante + '"){... on ProductVariant{product{id}}}}' })
    });
    var j = await r.json();
    return String((j && j.data && j.data.node && j.data.node.product && j.data.node.product.id) || '').split('/').pop();
  }

  async function send(){
    errorEl.textContent = '';
    if(overlay.querySelector('.eb-av-hp').value) return; // robot

    var prenom = overlay.querySelector('.eb-av-prenom').value.trim();
    var email = overlay.querySelector('.eb-av-email').value.trim();
    var age = overlay.querySelector('.eb-av-age').value.trim();
    var peau = overlay.querySelector('.eb-av-peau').value;

    if(!prenom){ errorEl.textContent = 'Indiquez votre prénom.'; return; }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ errorEl.textContent = 'Indiquez votre adresse e-mail.'; return; }
    if(!/^\d{2,3}$/.test(age)){ errorEl.textContent = 'Indiquez votre âge (en chiffres).'; return; }
    if(!peau){ errorEl.textContent = 'Choisissez votre type de peau.'; return; }

    var toSend = [];
    var cards = list.querySelectorAll('.eb-av-card');
    for(var i = 0; i < cards.length; i++){
      var card = cards[i];
      var note = card.dataset.note;
      var text = card.querySelector('textarea').value.trim();
      var choice = card.dataset.choice || '';
      if(!note && !text) continue;
      if(!choice){ errorEl.textContent = 'Choisissez le soin pour chacun de vos avis.'; return; }
      if(!note){ errorEl.textContent = 'Donnez une note (étoiles) à « ' + choice + ' ».'; return; }
      if(text.length < 3){ errorEl.textContent = 'Écrivez quelques mots sur « ' + choice + ' ».'; return; }
      toSend.push({ choice: choice, note: note, text: text });
    }
    if(!toSend.length){ errorEl.textContent = 'Notez au moins un soin pour envoyer votre avis.'; return; }

    sendBtn.disabled = true;
    sendBtn.textContent = 'Envoi en cours…';
    try {
      for(var j = 0; j < toSend.length; j++){
        var idProduit = await produitShopify(toSend[j].choice);
        if(!idProduit) throw new Error('produit Shopify introuvable : ' + toSend[j].choice);
        // envoi en formulaire simple (pas en JSON : refusé par le navigateur depuis un autre site)
        var body = new URLSearchParams({
          shop_domain: BOUTIQUE, platform: 'shopify', api_token: JUDGEME_TOKEN,
          id: idProduit,
          name: prenom,
          email: email,
          rating: toSend[j].note,
          title: age + ' ans · ' + peau.charAt(0).toUpperCase() + peau.slice(1),   // affiché en signature par reviews-engine.js
          body: toSend[j].text
        });
        var rep = await fetch(JUDGEME, { method: 'POST', body: body });
        if(!rep.ok) throw new Error('Judge.me HTTP ' + rep.status);
      }
      formEl.style.display = 'none';
      thanksEl.style.display = 'block';
      overlay.scrollTo({ top: 0, behavior: 'smooth' });
    } catch(err){
      console.error('ELKHA.B avis — envoi impossible', err);
      errorEl.textContent = 'L’envoi n’a pas fonctionné. Vérifiez votre connexion et réessayez.';
      sendBtn.disabled = false;
      sendBtn.textContent = overlay.classList.contains('eb-av-doux') ? 'Envoyer mon avis' : 'Envoyer mes avis';
    }
  }

  // ------------------------------------------------------------------ DÉCLENCHEURS
  // 1) Boutons « Laisser un avis » des fiches : <button class="eb-laisser-avis" data-avis="Nom du soin">
  document.addEventListener('click', function(e){
    var btn = e.target.closest('[data-avis]');
    if(!btn) return;
    e.preventDefault();
    e.stopPropagation();
    ebAvisOpen([{ n: btn.getAttribute('data-avis') }]);
  }, true);

  // 2) Arrivée depuis le mail « Livrée » : ?avis=1&n=...&d=...&i=...
  var params = new URLSearchParams(window.location.search);
  if(params.get('avis') === '1'){
    var ns = params.getAll('n'), ds = params.getAll('d'), is = params.getAll('i');
    var items = [];
    for(var k = 0; k < Math.max(ns.length, ds.length); k++){ items.push({ n: ns[k] || '', d: ds[k] || '', i: is[k] || '' }); }
    try {
      var u = new URL(window.location.href);
      ['avis','n','d','i'].forEach(function(key){ u.searchParams.delete(key); });
      history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    } catch(err){}
    var openFromMail = function(){ setTimeout(function(){ ebAvisOpen(items); }, 300); };
    if(document.readyState === 'loading'){ document.addEventListener('DOMContentLoaded', openFromMail); }
    else { openFromMail(); }
  }
})();

// ==========================================================================
// ELKHA.B — Pages visage (visage.elkhab.com) : étoiles + « N avis » sur la photo texture
// des vignettes, dès le premier avis (même affichage que les pages Bloom et Balance)
// ==========================================================================
(function(){
  if(location.hostname !== 'visage.elkhab.com') return;
  var BOUTIQUE = 'fyjy1d-t8.myshopify.com', STOREFRONT = 'https://' + BOUTIQUE + '/api/2026-07/graphql.json', STOREFRONT_TOKEN = '78021f0e69392d2d49e8daf26f8730af';
  var JUDGEME_BADGE = 'https://judge.me/api/v1/widgets/preview_badge', JUDGEME_TOKEN = '-VkYlsX3rxyFcQpINRq-Lm_31J4';
  function lire(m, k){ try { return JSON.parse(m.getItem(k)); } catch(e){ return null; } }
  function garder(m, k, v){ try { m.setItem(k, JSON.stringify(v)); } catch(e){} }
  function lancer(){
    var cartes = [].slice.call(document.querySelectorAll('#eb-soins .vig[data-id]')).filter(function(c){ return c.querySelector('.st'); });
    if(!cartes.length) return;
    if(!document.getElementById('ebv-etoiles')){
      var s = document.createElement('style'); s.id = 'ebv-etoiles';
      s.textContent = '#eb-soins .st .avc{font-size:10.5px;color:var(--ink);letter-spacing:.02em;margin-left:5px;align-self:center;line-height:1}#eb-soins .vig.a-st .kw{transition:transform .35s}@media (min-width:900px) and (hover:hover){#eb-soins .vig.a-st:hover .kw{transform:translateY(22px)}}';
      document.head.appendChild(s);
    }
    function afficher(notes){
      cartes.forEach(function(c){
        var n = notes[c.getAttribute('data-id')], st = c.querySelector('.st');
        if(!n || !(n.total >= 1) || !(n.moyenne > 0)){ st.hidden = true; c.classList.remove('a-st'); return; }
        var plein = Math.round(n.moyenne);
        st.querySelectorAll('svg').forEach(function(x, i){ x.classList.toggle('vide', i >= plein); });
        st.setAttribute('aria-label', 'Note ' + n.moyenne.toFixed(1).replace('.', ',') + ' sur 5, ' + n.total + ' avis');
        var nb = st.querySelector('.avc'); if(!nb){ nb = document.createElement('span'); nb.className = 'avc'; st.appendChild(nb); }
        nb.textContent = n.total + ' avis';
        st.hidden = false; c.classList.add('a-st');
      });
    }
    var deja = lire(sessionStorage, 'ebv-notes' + location.pathname); if(deja){ afficher(deja); return; }
    var P = window.EB_PRODUITS || {}, ids = [], vus = {}, variantes = {};
    cartes.forEach(function(c){ var id = c.getAttribute('data-id'); if(!vus[id]){ vus[id] = 1; ids.push(id); } });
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
      })).then(function(){ garder(sessionStorage, 'ebv-notes' + location.pathname, notes); afficher(notes); });
    }).catch(function(){});
  }
  // les fiches (produits-data-test.js, produits-balance-test.js) doivent être chargées : on attend la page complète
  function plusTard(){ setTimeout(lancer, 800); }
  if(document.readyState === 'complete') plusTard(); else window.addEventListener('load', plusTard);
})();
