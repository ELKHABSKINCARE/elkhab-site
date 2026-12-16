// © 2026 ELKHA.B — Tous droits réservés. Reproduction interdite.
// Livraison offerte sans minimum jusqu'au 31 janv. 2027 minuit, ensuite dès 65 € (test : ?date=2027-02-01)
function ebLivraisonOfferte(){ var q=(location.search.match(/[?&]date=(\d{4}-\d{2}-\d{2})/)||[])[1]; var t=q?Date.parse(q+'T12:00:00+01:00'):Date.now(); return t<Date.parse('2027-02-01T00:00:00+01:00'); }
(function(){
  // ==========================================================================
  // ELKHA.B — Fiches produits en panneau
  // Ouvre la fiche par-dessus la page : aucune page qui saute, panier conservé.
  // Le contenu vient de produits-data.js (window.EB_PRODUITS).
  // ==========================================================================

  var BASE = 'https://elkhabskincare.github.io/elkhab-site/';
  var REVIEWS_ENGINE = BASE + 'reviews-engine.js?v=9';
  var INCI_DATA = BASE + 'inci-data.js?v=2';

  var css = ''
  // Panneau
  + ".eb-fp-overlay{position:fixed;inset:0;background:#f6f4f0;color:#000;z-index:99990;transform:translateX(100%);transition:transform .5s cubic-bezier(.65,0,.35,1);overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:'Montserrat',sans-serif;-webkit-tap-highlight-color:transparent}"
  + ".eb-fp-overlay.open{transform:translateX(0)}"
  + ".eb-fp-overlay *{box-sizing:border-box}"
  + ".eb-fp-close{position:fixed;top:66px;right:21px;z-index:99995;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.85);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(0,0,0,.12);box-shadow:0 2px 10px rgba(0,0,0,.08);display:none;align-items:center;justify-content:center;font-family:'Montserrat',sans-serif;font-size:20px;font-weight:400;line-height:1;color:#000;cursor:pointer;padding:0;transition:transform .2s ease}"
  + ".eb-fp-close.visible{display:flex}.eb-fp-close:hover{transform:scale(1.1)}"
  // « Les actifs » : mini-vignettes au-dessus du bouton panier ; au clic, une fenêtre (style vignette Bloom, texte seul : la photo est déjà dessous) s'ouvre AU-DESSUS, sans pousser le bouton
  + ".eb-fp-act{position:relative;margin:22px 0 18px;text-align:center}"
  + ".eb-fp-act-t{font-family:'Montserrat',sans-serif;font-size:10px;letter-spacing:.24em;font-weight:600;text-transform:uppercase;color:#111;margin:0 0 12px}"
  + ".eb-fp-act-r{display:flex;gap:10px;justify-content:center}"
  + ".eb-fp-ai{width:90px;display:flex;flex-direction:column;align-items:center;gap:7px;cursor:pointer;background:none;border:0;padding:0;font-family:'Montserrat',sans-serif;-webkit-tap-highlight-color:transparent}"
  + ".eb-fp-ai img{width:50px;height:50px;object-fit:cover;border-radius:9px;border:1.5px solid #fff;box-shadow:0 2px 8px rgba(60,40,30,.12);transition:border-color .25s}"
  + ".eb-fp-ai .eb-fp-an{font-size:8.5px;letter-spacing:.14em;font-weight:600;text-transform:uppercase;color:#2a2723;line-height:1.3;text-align:center}"
  + ".eb-fp-ai .eb-fp-ad{display:none}.eb-fp-ai.on img{border-color:#111}"
  + ".eb-fp-ai .eb-fp-an{overflow-wrap:normal;word-break:normal;hyphens:none}"
  + ".eb-fp-apan{display:none;position:absolute;left:0;right:0;bottom:calc(100% + 4px);z-index:5;text-align:left;background:#ece5db;border:1px solid rgba(255,255,255,.95);border-radius:12px;box-shadow:inset 0 1px 1px rgba(255,255,255,.8),0 1px 2px rgba(60,40,30,.12),0 12px 30px rgba(60,40,30,.16);padding:18px 18px 16px;font-family:'Montserrat',sans-serif;max-height:min(62vh,440px);overflow:auto}"
  + ".eb-fp-apan.on{display:block}"
  + ".eb-fp-apan-h{margin:0 30px 12px 0}"
  + ".eb-fp-apan b{display:block;font-size:10px;letter-spacing:.24em;font-weight:600;text-transform:uppercase;color:#7d1f2b}"
  + ".eb-fp-apan em{display:block;font-style:normal;font-size:13px;font-weight:500;color:#111;margin-top:6px;line-height:1.4}"
  + ".eb-fp-apan p{margin:0;font-size:12.5px;line-height:1.7;color:#2a2723}"
  + ".eb-fp-act-bal .eb-fp-apan{background:rgba(246,245,240,.82);-webkit-backdrop-filter:blur(16px) saturate(1.1);backdrop-filter:blur(16px) saturate(1.1)}.eb-fp-act-bal .eb-fp-apan b{color:#5b6b37}"   // site Balance : fenêtre en verre dépoli clair (fond du site), titre vert de la gamme
  + ".eb-fp-apan-x{position:absolute;top:10px;right:10px;width:28px;height:28px;border:0;border-radius:50%;background:#f5f1ea;font-size:15px;line-height:28px;cursor:pointer;color:#111;padding:0}"
  + "body.eb-act-ouvert .eb-fp-close{opacity:0;pointer-events:none}"
  // 5 actifs : vignettes un peu plus serrées pour tenir sur une ligne
  + ".eb-fp-act-r:has(> :nth-child(5)) .eb-fp-ai{width:76px}@media (max-width:699px){.eb-fp-act-r:has(> :nth-child(5)) .eb-fp-ai{width:19%!important}.eb-fp-act-r:has(> :nth-child(3):last-child){justify-content:center;gap:4%}.eb-fp-act-r{justify-content:space-between}.eb-fp-ai{width:22%}.eb-fp-ai img{width:44px;height:44px}.eb-fp-ai .eb-fp-an{font-size:7.5px;letter-spacing:.08em}}"
  // Panier de la fiche : même sac que le menu, en haut à droite
  + ".eb-fp-cartbtn{position:fixed;top:12px;right:18px;z-index:99995;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.85);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(0,0,0,.12);box-shadow:0 2px 10px rgba(0,0,0,.08);display:none;align-items:center;justify-content:center;cursor:pointer;padding:0;transition:transform .2s ease}"
  + ".eb-fp-cartbtn.visible{display:flex}.eb-fp-cartbtn:hover{transform:scale(1.08)}"
  + ".eb-fp-cartbtn svg{width:24px;height:24px;display:block}"
  + ".eb-fp-cartcount{position:absolute;top:-3px;right:-4px;min-width:18px;height:18px;padding:0 4px;border-radius:20px;background:#000;color:#fff;font-family:'Montserrat',sans-serif;font-size:9.5px;font-weight:600;display:none;align-items:center;justify-content:center;box-sizing:border-box}"
  + ".eb-fp-cartcount.on{display:flex}"
  + ".eb-fp-cartcount.eb-rebond{animation:ebFpRebond .6s cubic-bezier(.3,1.6,.5,1)}"
  + "@keyframes ebFpRebond{0%{transform:scale(1)}35%{transform:scale(1.45)}60%{transform:scale(.9)}100%{transform:scale(1)}}"
  // Média : affiché en entier, jamais rogné
  + ".eb-fp-media{position:relative;width:100%;background:#f6f4f0;overflow:hidden}"
  + ".eb-fp-media video,.eb-fp-media > img{display:block;width:100%;height:auto}"
  + ".eb-fp-media > img.eb-fp-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;transition:opacity .9s ease;pointer-events:none}"
  + ".eb-fp-media.eb-play > img.eb-fp-poster{opacity:0}"
  + "@media (max-width:899px){.eb-fp-media video,.eb-fp-media > img,.eb-fp-media .eb-fp-slides .eb-fp-slide img,.eb-fp-media .eb-fp-slides .eb-fp-slide video{width:100%;height:calc(100vh - var(--eb-reserve, 80px));height:calc(100svh - var(--eb-reserve, 80px));object-fit:cover;object-position:center;background:#f6f4f0}}"
  + ".eb-fp-slides{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}"
  + ".eb-fp-slides::-webkit-scrollbar{display:none}"
  + ".eb-fp-slide{flex:0 0 100%;scroll-snap-align:start}"
  // Zoom des photos sable : un toucher (ou un clic) agrandit, on se promène en glissant le doigt (ou la souris), un autre toucher ramène la photo
  + ".eb-fp-media.eb-fp-unique{overflow:hidden}"
  + ".eb-fp-plein .eb-fp-left .eb-fp-media img.eb-remplir[src*='bloom-fiche-routine'],.eb-fp-plein .eb-fp-left .eb-fp-media img.eb-remplir[src*='balance-fiche-routine']{object-position:50% 50% !important}"   /* scènes des routines : toujours au milieu de l'écran */
  + ".eb-fp-left img.eb-zoomable{transition:transform .35s ease;will-change:transform}"
  + ".eb-fp-left img.eb-zoomable{cursor:zoom-in}.eb-fp-left img.eb-zoomable.eb-zoom{cursor:zoom-out;transform:scale(2.2) !important}"
  + ".eb-fp-slide{clip-path:inset(0 1px)}"   /* la photo voisine ne dépasse jamais d'un pixel (trait au bord de la photo, écrans Windows) */
  + ".eb-fp-slide img,.eb-fp-slide video{display:block;width:100%;height:auto}"
  // Miniatures du diaporama (à la place des points) : en bas de la photo sur téléphone, en colonne à droite sur ordinateur
  + ".eb-fp-minis{position:absolute;left:0;right:0;bottom:16px;display:flex;justify-content:center;gap:9px;padding:0 16px;z-index:2}"
  + ".eb-fp-mini{position:relative;flex:0 0 auto;width:46px;height:46px;padding:0;border:1.5px solid #fff;border-radius:8px;overflow:hidden;background:#efe9e1;cursor:pointer;box-shadow:0 1px 5px rgba(0,0,0,.10);transition:border-color .25s ease;-webkit-tap-highlight-color:transparent}"
  + ".eb-fp-mini.on{border-color:#1a1a1a}"
  + ".eb-fp-minis.eb-nombreuses{gap:6px}.eb-fp-minis.eb-nombreuses .eb-fp-mini{width:37px;height:37px;border-radius:7px}"
  + ".eb-fp-mini img,.eb-fp-mini video{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 55%;pointer-events:none}"
  + ".eb-fp-mini img.eb-fp-mini-cadre{position:absolute;left:50%;top:50%;height:auto;max-width:none;object-fit:fill}"   /* photos sable : le soin entier, centré */
  + ".eb-fp-slides{touch-action:pan-x pan-y pinch-zoom;cursor:grab}"
  // En-tête de la fiche
  + ".eb-fp-content{padding:32px 24px 70px;max-width:620px;margin:0 auto}"
  + "@media (max-width:899px){.eb-fp-content{padding-top:16px}}"
  + ".eb-fp-head{text-align:center;margin-bottom:28px}"
  + ".eb-fp-title{font-size:21px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;margin:0 0 10px;color:#000}"
  + ".eb-fp-sub{font-size:14px;font-weight:400;line-height:1.6;margin:0 0 14px;color:#222}"
  + ".eb-fp-details{font-size:10.5px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:#3a3a3a;margin:0 0 7px}"
  + ".eb-fp-actifs{font-size:12.5px;font-weight:400;line-height:1.6;margin:-6px 0 14px;color:#4a4a4a}"
  + ".eb-fp-note{font-size:11px;font-weight:400;font-style:italic;letter-spacing:.04em;color:#888;margin:0}"
  // Boutons
  + ".eb-fp-buy{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;max-width:320px;margin:0 auto;background:#000;color:#fff;border:none;border-radius:0;padding:17px 24px;font-family:'Montserrat',sans-serif;font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:transform .2s ease;white-space:nowrap}"
  + ".eb-fp-buy:hover{transform:scale(1.03)}"
  + ".eb-fp-sel{width:100%;max-width:320px;margin:0 auto 26px}"
  // Vidéos des collaboratrices sous le bouton panier : miniature (bords arrondis, lecture en haut à droite, comme « Leur expérience »)
  + ".eb-fp-clips{width:100%;max-width:320px;margin:26px auto 0;display:flex;flex-direction:column;gap:14px}"
  + ".eb-fp-clip{display:flex;align-items:center;gap:22px;width:100%;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:left;font-family:'Montserrat',sans-serif;color:#2b1b17;-webkit-tap-highlight-color:transparent}"
  + ".eb-fp-clip-m{position:relative;flex:0 0 64px;width:64px;height:114px;border-radius:9px;background:#ece5db center/cover no-repeat;box-shadow:0 2px 8px rgba(60,40,30,.12)}"
  + ".eb-fp-clip-m:before{content:'';position:absolute;right:5px;top:5px;width:20px;height:20px;border-radius:50%;background:rgba(245,244,240,.92)}"
  + ".eb-fp-clip-m:after{content:'';position:absolute;right:11px;top:11px;border-style:solid;border-width:4px 0 4px 6px;border-color:transparent transparent transparent #000}"
  + ".eb-fp-clip-k{display:block;font-size:9px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:#6b5a52;margin-bottom:7px}"
  + ".eb-fp-clip-p{display:block;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#2b1b17;margin-bottom:6px}"
  + ".eb-fp-clip-v{font-size:12px;font-weight:400;text-decoration:underline;text-underline-offset:3px;color:#2b1b17}"
  // Vidéo ouverte devant la fiche (sans fond), ombre douce, pseudo en blanc en bas de la vidéo ; même bouton fermer que la fiche, toucher à côté ferme aussi
  + ".eb-fp-lb{position:fixed;inset:0;z-index:99996;display:none;align-items:center;justify-content:center;padding:90px 20px 40px;box-sizing:border-box;font-family:'Montserrat',sans-serif}"
  + ".eb-fp-lb.on{display:flex}"
  + ".eb-fp-lb-w{position:relative;border-radius:12px;box-shadow:0 14px 40px rgba(40,25,20,.28),0 2px 8px rgba(40,25,20,.12)}"
  + ".eb-fp-lb video{display:block;height:min(62vh,640px);max-width:100%;aspect-ratio:9/16;object-fit:cover;border-radius:12px;background:#ece5db}"
  + ".eb-fp-lb-p{position:absolute;left:0;right:0;bottom:16px;margin:0;text-align:center;font-size:11px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.45);pointer-events:none}"
  // Teintes posées sur la photo (Lumi-Veil) : colonne de textures à gauche de la photo, le nom de la teinte au-dessus du bouton
  + ".eb-fp-tcol{position:absolute;left:14px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:10px;z-index:3}"
  + ".eb-fp-tc{display:block;width:40px;height:40px;padding:0;border-radius:8px;background-size:cover;background-position:center;border:1.5px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.12);cursor:pointer;transition:border-color .25s ease;-webkit-tap-highlight-color:transparent}"
  + ".eb-fp-tc.on{border-color:#1a1a1a}"
  + "@media (min-width:900px){.eb-fp-tcol{left:22px;gap:12px}.eb-fp-tc{width:48px;height:48px;border-radius:9px}}"
  + ".eb-fp-sel.eb-fp-sel-photo{margin:34px auto 12px}"
  + ".eb-fp-sel.eb-fp-sel-photo .eb-fp-sel-label,.eb-fp-sel.eb-fp-sel-photo .eb-fp-sel-options{display:none}"
  + ".eb-fp-sel-teinte{font-size:10.5px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:#3a3a3a;margin:0;text-align:center}"
  + ".eb-fp-sel-label{font-size:12px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;margin-bottom:10px;text-align:left}"
  + ".eb-fp-sel-options{display:grid;grid-template-columns:repeat(2,1fr);gap:7px}"
  + ".eb-fp-sel-options.eb-une-col{grid-template-columns:1fr}"
  + ".eb-fp-sel-opt{background:#fff;color:#000;border:1px solid #cfcfcf;border-radius:0;padding:11px 6px;font-family:'Montserrat',sans-serif;font-size:10.5px;font-weight:500;letter-spacing:.02em;cursor:pointer;white-space:nowrap;transition:background .2s ease,color .2s ease,border-color .2s ease}"
  + ".eb-fp-sel-opt.active{background:#000;color:#fff;border-color:#000}"
  + ".eb-fp-sel-soin{margin-bottom:20px}.eb-fp-soinx{background:#fff;color:#000;border:1px solid #cfcfcf;border-radius:0;padding:10px 8px;font-family:'Montserrat',sans-serif;font-size:10.5px;font-weight:500;letter-spacing:.02em;line-height:1.35;cursor:pointer;transition:background .2s ease,color .2s ease,border-color .2s ease}"
  + ".eb-fp-soinx.active{background:#000;color:#fff;border-color:#000}"
  // Aperçu de la teinte choisie : petite photo qui apparaît sous les options
  + ".eb-fp-sel-tex .eb-fp-sel-options{display:flex;justify-content:space-between;gap:6px}"
  + ".eb-fp-sel-tex .eb-fp-sel-opt{flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:9px;background:none;border:0;padding:0;color:#6a5a52;font-size:9.5px;font-weight:500;letter-spacing:.06em;white-space:normal;line-height:1.35;text-align:center}"
  + ".eb-fp-sel-tex .eb-fp-sel-opt.active{background:none;color:#000;font-weight:600}"
  + ".eb-fp-sel-pastille{display:block;width:54px;height:54px;border-radius:10px;background-size:cover;background-position:center;border:1.5px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.12);transition:border-color .25s ease}"
  + ".eb-fp-sel-tex .eb-fp-sel-opt.active .eb-fp-sel-pastille{border-color:#1a1a1a}"
  + ".eb-fp-sel-preview{display:flex;align-items:center;gap:14px;margin-top:0;max-height:0;opacity:0;overflow:hidden;transition:max-height .45s ease,opacity .45s ease,margin-top .45s ease}"
  + ".eb-fp-sel-preview.on{max-height:110px;opacity:1;margin-top:14px}"
  + ".eb-fp-sel-thumb{width:84px;height:84px;flex-shrink:0;object-fit:cover;background:#f6f4f0;transform:scale(.85);transition:transform .45s cubic-bezier(.2,.8,.2,1)}"
  + ".eb-fp-sel-preview.on .eb-fp-sel-thumb{transform:scale(1)}"
  + ".eb-fp-sel-preview.eb-flash .eb-fp-sel-thumb{animation:ebFpThumb .45s ease}"
  + "@keyframes ebFpThumb{0%{opacity:.2;transform:scale(.9)}100%{opacity:1;transform:scale(1)}}"
  + ".eb-fp-sel-caption{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#3a3a3a;line-height:1.6;text-align:left}"
  + ".eb-fp-sel-caption strong{display:block;color:#000;font-weight:600;letter-spacing:.06em}"
  + ".eb-fp-buy .eb-produit-add-price{font-weight:400;opacity:.85}"
  + ".eb-fp-buy .eb-fp-avant{opacity:.6;margin-right:2px}"
  + ".eb-fp-ship .eb-fp-bw{color:#9A7B4F;font-weight:400}"
  + ".eb-fp-ship{font-size:12px;line-height:1.6;text-align:center;color:#2e2e2e;margin:12px auto 0;max-width:320px;opacity:0;transform:translateY(10px) scale(.88);transition:opacity 1.1s ease,transform 1.1s cubic-bezier(.2,.8,.2,1)}"
  + ".eb-fp-ship.eb-in{opacity:1;transform:scale(1)}"
  // petite ligne de réassurance sous la livraison (même ligne sur toutes les fiches)
  + ".eb-fp-rass{font-size:10px;line-height:1.8;letter-spacing:.2em;text-transform:uppercase;text-align:center;color:#3a3a3a;margin:8px auto 0;max-width:320px}"
  + ".eb-fp-ship .eb-fp-eco{display:block;text-wrap:balance;margin-bottom:2px}.eb-fp-ship .eb-fp-barre{opacity:.6}"
  // Accordéon
  + ".eb-fp-acc{border-top:1px solid rgba(0,0,0,.15);margin-top:40px}"
  + ".eb-fp-acc-item{border-bottom:1px solid rgba(0,0,0,.15)}"
  + ".eb-fp-acc-head{display:flex;justify-content:space-between;align-items:center;padding:20px 2px;cursor:pointer;background:none;border:none;width:100%;color:#000;font-family:'Montserrat',sans-serif;text-align:left}"
  + ".eb-fp-acc-head h4{font-size:13px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;margin:0;color:#000}"
  + ".eb-fp-acc-icon{font-size:20px;font-weight:400;line-height:1;transition:transform .3s ease}"
  + ".eb-fp-acc-item.open .eb-fp-acc-icon{transform:rotate(45deg)}"
  + ".eb-fp-acc-body{max-height:0;overflow:hidden;transition:max-height .45s ease}"
  + ".eb-fp-acc-item.open .eb-fp-acc-body{max-height:2400px}"
  + ".eb-fp-acc-inner{padding:0 2px 22px;text-align:left}"
  + ".eb-fp-acc-inner p{font-size:13.5px;line-height:1.85;margin:0 0 10px;color:#222}"
  + ".eb-fp-acc-inner ul{list-style:none;margin:0;padding:0}"
  + ".eb-fp-acc-inner li{font-size:13.5px;line-height:1.85;margin-bottom:8px;padding-left:18px;position:relative;color:#222}"
  + ".eb-fp-acc-inner li:before{content:'•';position:absolute;left:2px;top:0;opacity:.6}"
  + ".eb-fp-inci-list{font-size:12.5px !important;line-height:1.8 !important;color:#2e2e2e !important}"
  + ".eb-fp-inci-legend{font-size:11.5px;line-height:1.7;color:#3a3a3a;margin:6px 0 14px}"
  + ".eb-fp-inci-stats{display:flex;gap:28px;margin:6px 0 14px}"
  + ".eb-fp-inci-val{font-size:20px;font-weight:700}"
  + ".eb-fp-inci-lab{font-size:11px;color:#4a4a4a;line-height:1.4}"
  // Bouton « Retour » (fiche ouverte depuis une autre fiche ou une routine)
  + ".eb-fp-back{position:fixed;top:16px;left:18px;z-index:99995;height:38px;padding:0 16px;border-radius:999px;background:rgba(255,255,255,.85);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(0,0,0,.12);box-shadow:0 2px 10px rgba(0,0,0,.08);display:none;align-items:center;gap:6px;white-space:nowrap;font-family:'Montserrat',sans-serif;font-size:10.5px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:#000;cursor:pointer;transition:transform .2s ease}"
  + ".eb-fp-back.visible{display:flex}.eb-fp-back:hover{transform:scale(1.04)}"
  // Soin consulté depuis une routine : prix seul, non cliquable
  + ".eb-fp-price-only{display:flex;align-items:center;justify-content:center;width:100%;max-width:320px;margin:0 auto;border:1px solid rgba(0,0,0,.18);padding:16px 24px;font-family:'Montserrat',sans-serif;font-size:13px;font-weight:500;letter-spacing:.06em;color:#000;cursor:default}"
  + ".eb-fp-inclus{font-size:11.5px;font-style:italic;font-weight:400;line-height:1.6;text-align:center;color:#4a4a4a;margin:12px auto 0;max-width:320px}"
  + ".eb-fp-inclus button{display:block;margin:6px auto 0;background:none;border:none;padding:2px 0;font-family:'Montserrat',sans-serif;font-size:11px;font-style:normal;font-weight:500;letter-spacing:.06em;text-decoration:underline;text-underline-offset:3px;color:#000;cursor:pointer}"
  // Fiches routines
  + ".eb-fp-intro{margin:42px 0 0}"
  + ".eb-fp-intro p{font-size:14px;line-height:1.85;color:#222;text-align:center;margin:0 0 12px}"
  + ".eb-fp-acc + .eb-fp-h3{margin-top:56px}"
  + ".eb-fp-h3{font-size:12px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;text-align:center;color:#000;margin:50px 0 22px}"
  + ".eb-fp-soins{display:grid;gap:10px}"
  + ".eb-fp-soin{background:none;border:none;padding:0;margin:0;cursor:pointer;text-align:center;font-family:'Montserrat',sans-serif;color:#000}"
  + ".eb-fp-soin-img{display:block;aspect-ratio:3/4;overflow:hidden;background:#F6F4F0}"
  + ".eb-fp-soin-img img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .5s ease}"
  + ".eb-fp-soin-img.eb-fp-soin-flacon img{object-fit:contain;object-position:50% 100%;height:92%;margin-top:8%}"
  + ".eb-fp-soin-img.eb-fp-soin-reel{position:relative;background:#F5F4F0}"
  // photo cadrée du flacon (360×540, flacon centré, de 7 % à 87 % de la hauteur) : le plus grand soin occupe ~70 % de la case, tous posés sur la même ligne, rien n'est coupé
  + ".eb-fp-soin-img.eb-fp-soin-reel img{position:absolute;left:50%;width:auto;max-width:none;height:calc(var(--eb-h) * 88.2%);top:calc(92% - var(--eb-h) * 88.2% * .87);transform:translateX(-50%);object-fit:contain}"
  + ".eb-fp-soin:hover .eb-fp-soin-img.eb-fp-soin-reel img{transform:translateX(-50%) scale(1.04);transform-origin:50% 92%}"
  + ".eb-fp-soin:hover .eb-fp-soin-img img{transform:scale(1.05)}"
  + ".eb-fp-soin-name{display:block;margin-top:9px;font-size:9.5px;font-weight:400;letter-spacing:.14em;line-height:1.5;text-transform:uppercase}"
  + ".eb-fp-soin-voir{display:block;margin-top:3px;font-size:10px;letter-spacing:.04em;text-decoration:underline;text-underline-offset:3px;opacity:.55}"
  + ".eb-fp-moment{font-size:11px;font-style:italic;font-weight:400;letter-spacing:.06em;text-align:center;color:#4a4a4a;margin:-12px 0 12px}"
  + ".eb-fp-etapes{list-style:none;margin:0;padding:0;border-top:1px solid rgba(0,0,0,.12)}"
  + ".eb-fp-etape{display:flex;gap:16px;padding:18px 2px;border-bottom:1px solid rgba(0,0,0,.12)}"
  + ".eb-fp-etape-num{flex-shrink:0;min-width:24px;font-size:11px;font-weight:500;letter-spacing:.1em;color:#999;padding-top:2px}"
  + ".eb-fp-etape-soin{display:block;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#000;margin-bottom:5px}"
  + ".eb-fp-etape-lien{background:none;border:none;padding:0;font-family:'Montserrat',sans-serif;cursor:pointer;text-align:left;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(0,0,0,.3)}"
  + ".eb-fp-etape-txt{font-size:13.5px;line-height:1.8;color:#222;text-align:left}"
  + ".eb-fp-conclusion{font-size:13.5px;font-weight:400;line-height:1.85;text-align:center;color:#2e2e2e;margin:38px auto 0;max-width:460px}"
  + ".eb-fp-conclusion em{font-style:italic}"
  + ".eb-fp-conclusion strong{font-weight:600;color:#222}"
  // Vos expériences : bandeau #141414, comme le panneau d'avis
  + ".eb-fp-h2{font-size:26px;font-weight:700;margin:52px 0 10px;color:#000;text-align:left}"
  + ".eb-fp-exp{background:#141414;color:#fff;margin:52px -24px 0;padding:44px 24px 48px}"
  + ".eb-fp-exp .eb-fp-h2{color:#fff;margin:0 0 10px}"
  + ".eb-fp-overlay .eb-reviews{padding:0 !important;max-width:none !important;margin:0 !important}"
  + ".eb-fp-exp .eb-reviews,.eb-fp-exp .eb-reviews *{color:#fff !important}"
  + ".eb-fp-exp .eb-review{border-bottom:1px solid rgba(255,255,255,.18) !important}"
  + ".eb-fp-avis{display:flex;align-items:center;justify-content:center;width:100%;max-width:320px;margin:28px auto 0;background:#fff;color:#000;border:none;border-radius:0;padding:17px 24px;font-family:'Montserrat',sans-serif;font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:transform .2s ease;white-space:nowrap}"
  + ".eb-fp-avis:hover{transform:scale(1.03)}"
  // Vos expériences — version dégradé Bloom (étapes 01 → 05, en diagonale)
  // Activée seulement si le fichier produits contient window.EB_AVIS_DEGRADE = true
  + ".eb-fp-exp.eb-fp-degrade{background:linear-gradient(150deg,#f7efe6 0%,#f4e7dd 5%,#f0e0d4 10%,#efdace 15%,#edd4c8 20%,#eccfc2 25%,#eacbbc 30%,#e8c6b6 35%,#e6c1af 40%,#e4bca8 45%,#e2b7a2 50%,#e0b39e 55%,#deaf9a 60%,#ddaa96 65%,#dba592 70%,#d79f8d 75%,#d29888 80%,#cb8f82 85%,#c2847c 90%,#b77876 95%,#ac6b70 100%);color:#3a1a12}"
  + ".eb-fp-exp.eb-fp-degrade .eb-fp-h2{color:#3a1a12}"
  + ".eb-fp-exp.eb-fp-degrade .eb-reviews,.eb-fp-exp.eb-fp-degrade .eb-reviews *{color:#3a1a12 !important}"
  + ".eb-fp-exp.eb-fp-degrade .eb-review{border-bottom:1px solid rgba(58,26,18,.16) !important}"
  + ".eb-fp-exp.eb-fp-degrade .eb-fp-avis{background:#5a1823;color:#fbf6f1}"
  // Site Balance : même bloc, dans le dégradé vert de la gamme (comme la fenêtre « Laisser un avis »)
  // Nouvelle DA des avis (Bloom et Balance) : fond du site + halo de la gamme très pâle, sceau E.B embossé, avis en cartes
  + ".eb-fp-exp.eb-fp-degrade.eb-fp-doux{background:radial-gradient(560px 420px at 100% 0%,var(--h1),var(--h1z) 72%),radial-gradient(600px 460px at 0% 100%,var(--h2),var(--h2z) 72%),#f5f4f0;color:#1f241c;text-align:left}"
  + ".eb-fp-exp.eb-fp-doux .eb-griffe{display:block;height:24px;width:auto;margin:0 auto;color:#efebe3;filter:drop-shadow(1px 1px 0 rgba(120,105,85,.55)) drop-shadow(-1px -1px 0 #fff)}.eb-fp-exp.eb-fp-doux .eb-sceau{display:inline-block;margin:0 0 20px;padding:9px 14px 8px;border:1px solid #cbc5b6;outline:1px solid #e2ddd1;outline-offset:3px;background:rgba(255,255,255,.4);font-size:16px;font-weight:800;letter-spacing:.16em;line-height:1;color:#e4dfd3;text-shadow:0 1px 0 #fff,0 -1px 0 #b7b1a1}"
  + ".eb-fp-exp.eb-fp-doux .eb-fp-exp-k{font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:#3a3a3a;margin:0 0 8px}"
  + ".eb-fp-exp.eb-fp-doux .eb-fp-h2{color:#111;margin:0}"
  + ".eb-fp-exp.eb-fp-doux .eb-fp-exp-filet{width:56px;height:2px;margin:12px 0 18px;background:var(--filet)}"
  + ".eb-fp-exp.eb-fp-doux .eb-reviews{padding:0 !important;max-width:none !important;margin:0 !important}"
  + ".eb-fp-exp.eb-fp-doux .eb-reviews,.eb-fp-exp.eb-fp-doux .eb-reviews *{color:#222 !important}"
  + ".eb-fp-exp.eb-fp-doux .eb-review-resume{display:flex !important;align-items:center;gap:10px;margin:0 0 18px;font-size:12px}"
  + ".eb-fp-exp.eb-fp-doux .eb-review-resume b{font-size:22px;font-weight:400}"
  + ".eb-fp-exp.eb-fp-doux .eb-review-resume .eb-review-stars{margin:0 !important;font-size:12px !important}"
  + ".eb-fp-exp.eb-fp-doux .eb-review{position:relative;background:#faf9f6;border:1px solid #e4e1d8 !important;padding:18px 18px 16px !important;margin:0 0 10px}"
  + ".eb-fp-exp.eb-fp-doux .eb-review::after{content:'E.B';position:absolute;top:12px;right:14px;font-size:12px;font-weight:700;letter-spacing:.08em;color:#e9e6dd !important;text-shadow:0 1px 0 #fff,0 -1px 0 #d9d5ca}"
  + ".eb-fp-exp.eb-fp-doux .eb-review-stars{color:var(--etoile) !important;font-size:13px !important;letter-spacing:2px}"
  + ".eb-fp-exp.eb-fp-doux .eb-review-meta{order:3;font-size:9.5px !important;font-weight:400 !important;letter-spacing:.18em !important;color:#3a3a3a !important;opacity:1 !important;margin:12px 0 0 !important}"
  + ".eb-fp-exp.eb-fp-doux .eb-review{display:flex;flex-direction:column}"
  + ".eb-fp-exp.eb-fp-doux .eb-review-text{order:2;font-size:13px !important;line-height:1.75 !important;font-weight:400;margin-top:8px}"
  + ".eb-fp-exp.eb-fp-doux .eb-review-ambassadrice{order:4;margin:4px 0 0 !important}"
  + ".eb-fp-exp.eb-fp-doux .eb-review-status{font-style:normal !important;font-weight:400;color:#4a4a4a !important;opacity:1 !important;padding:0 0 4px !important}"
  // fiche encore sans avis : phrase d'invitation + avis d'autres soins, avec le nom du soin en tête de carte
  + ".eb-fp-exp.eb-fp-doux .eb-review-maison{font-style:normal !important;font-size:13px;line-height:1.7;color:#4a4a4a !important;opacity:1 !important;padding:0 0 16px !important}"
  + ".eb-fp-exp.eb-fp-doux .eb-review-soin{font-size:9.5px !important;font-weight:600 !important;letter-spacing:.2em !important;color:#3a3a3a !important;opacity:1 !important;margin:0 0 8px !important;padding-right:40px}"
  + ".eb-fp-exp.eb-fp-doux .eb-fp-avis{background:#111;color:#fff;margin-top:22px}"
  + ".eb-fp-exp.eb-fp-doux.eb-fp-balance{--h1:rgba(195,204,143,.30);--h1z:rgba(195,204,143,0);--h2:rgba(180,192,159,.24);--h2z:rgba(180,192,159,0);--etoile:#7d8f66;--filet:linear-gradient(90deg,#ebecdb,#c3cc8f,#85a33a,#2b3826)}"
  + ".eb-fp-exp.eb-fp-doux.eb-fp-bloomv{--h1:rgba(230,203,189,.42);--h1z:rgba(230,203,189,0);--h2:rgba(211,155,130,.20);--h2z:rgba(211,155,130,0);--etoile:#c58b74;--filet:linear-gradient(90deg,#efe5da,#e6cbbd,#d39b82,#eb895e,#6d222a)}"
  // Pour aller plus loin / L'accord parfait
  + ".eb-fp-sep{border:none;border-top:1px solid rgba(0,0,0,.15);width:60%;margin:56px auto 30px}"
  + ".eb-fp-exp + .eb-fp-sep{border-top:none;margin-top:30px}"
  + ".eb-fp-kicker{font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;text-align:center;margin:0 0 10px}"
  + ".eb-fp-accord-img{display:block;width:calc(100% + 48px);max-width:none;height:auto;margin:22px -24px 22px}"
  + ".eb-fp-accord-img.eb-fp-accord-flacon{width:auto;max-width:100%;height:320px;object-fit:contain;margin:26px auto 26px}"
  + ".eb-fp-accord-nom{font-size:12px;font-weight:400;letter-spacing:.18em;text-transform:uppercase;text-align:center;color:#000;margin:-8px 0 4px}"
  + ".eb-fp-accord-sous{font-size:12px;font-weight:400;line-height:1.6;text-align:center;color:#4a4a4a;margin:0 0 18px}"
  + ".eb-fp-accord-text{font-size:14px;line-height:1.8;color:#222;text-align:center}"
  + ".eb-fp-accord-text p{margin:0 0 12px}"
  + ".eb-fp-accord-text.eb-clamp p.eb-suite{display:none}"
  + ".eb-fp-accord-text.eb-clamp.eb-un p{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}"
  + ".eb-fp-more{display:block;margin:6px auto 0;background:none;border:none;padding:4px 0;font-family:'Montserrat',sans-serif;font-size:12px;font-weight:500;letter-spacing:.06em;text-decoration:underline;text-underline-offset:4px;color:#000;cursor:pointer}"
  + ".eb-fp-pill{display:inline-flex;align-items:center;justify-content:center;margin:26px auto 0;background:#000;color:#fff;border:none;border-radius:999px;padding:10px 28px;font-family:'Montserrat',sans-serif;font-size:11.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:transform .2s ease}"
  + ".eb-fp-pill:hover{transform:scale(1.05)}"
  + ".eb-fp-center{text-align:center}"
  + ".eb-fp-accord-buy{margin-top:22px !important}"
  // Téléphone : barre « Ajouter au panier » qui suit la cliente une fois le vrai bouton dépassé (jamais en même temps qu'un autre bouton d'achat)
  + ".eb-fp-suit{position:fixed;left:0;right:0;bottom:0;z-index:99991;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#f6f4f0;border-top:1px solid rgba(0,0,0,.05);transform:translateY(105%);transition:transform .4s cubic-bezier(.4,0,.2,1);box-sizing:border-box}"
  + ".eb-fp-suit.on{transform:none}"
  + ".eb-fp-suit{display:flex;align-items:center;gap:14px;font-family:'Montserrat',sans-serif}"
  + ".eb-fp-suit-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}"
  + ".eb-fp-suit-nom{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#111;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
  + ".eb-fp-suit-prix{font-size:12px;color:#3a3a3a}.eb-fp-suit-prix s{opacity:.55;margin-right:4px}"
  + ".eb-fp-suit-b{flex:none;height:46px;padding:0 20px;border:0;border-radius:0;background:#000;color:#fff;font-family:'Montserrat',sans-serif;font-size:11.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}"
  // Ordinateur : la barre ne couvre que la colonne de droite (le texte), alignée sur ses marges ; la photo reste libre
  + "@media (min-width:900px){.eb-fp-suit{left:42%;padding:12px max(24px,calc((58vw - 640px) / 2))}}"
  // la fin de la fiche reste lisible au-dessus de la barre (sur ordinateur, seulement dans la colonne du texte : la photo garde toute la hauteur)
  + "@media (max-width:899px){.eb-fp-overlay .eb-fp-wrap{padding-bottom:76px}}"
  + "@media (min-width:900px){.eb-fp-overlay .eb-fp-content{padding-bottom:156px}}"
  // Ordinateur : deux colonnes, média fixe à gauche
  + "@media (min-width:900px){"
  // Colonne photo plus étroite (environ 42 %), photo ou vidéo d'un bord à l'autre
  +   ".eb-fp-wrap{display:grid;grid-template-columns:minmax(0,42fr) minmax(0,58fr);min-height:100%}"
  +   ".eb-fp-left{position:sticky;top:0;height:100vh;background:#f6f4f0;overflow:hidden}"
  +   ".eb-fp-left .eb-fp-media{position:relative;width:100%;height:100%;background:#f6f4f0}"
  +   ".eb-fp-left .eb-fp-media video,.eb-fp-left .eb-fp-media > img{width:100%;height:100%;object-fit:contain;object-position:center}"
  +   ".eb-fp-left .eb-fp-slides{height:100%}"
  +   ".eb-fp-left .eb-fp-media .eb-fp-slides .eb-fp-slide img,.eb-fp-left .eb-fp-media .eb-fp-slides .eb-fp-slide video{width:100%;height:100%;object-fit:contain;object-position:center}"
  +   ".eb-fp-left .eb-fp-minis,.eb-fp-left .eb-fp-minis.eb-nombreuses{left:auto;right:22px;top:50%;bottom:auto;transform:translateY(-50%);flex-direction:column;gap:12px;padding:0}"
  +   ".eb-fp-left .eb-fp-mini,.eb-fp-left .eb-fp-minis.eb-nombreuses .eb-fp-mini{width:58px;height:72px;border-radius:9px}"
  // Vidéos et photos qui ont leur propre fond : elles remplissent toute la colonne (du bord de l'écran
  // jusqu'à la colonne de texte), sans bandes beiges. Les photos produits sur le beige du site ne bougent pas.
  // (actif seulement si le fichier produits contient window.EB_MEDIA_PLEIN = true)
  +   ".eb-fp-plein .eb-fp-left .eb-fp-media video,.eb-fp-plein .eb-fp-left .eb-fp-media img.eb-remplir{object-fit:cover !important;object-position:50% 30% !important}"
  // Colonne texte : toute la largeur, avec des marges confortables
  +   ".eb-fp-content{padding:90px 64px 80px;max-width:none}"
  +   ".eb-fp-content > *:not(.eb-fp-exp){max-width:640px;margin-left:auto;margin-right:auto}"
  +   ".eb-fp-content > .eb-fp-buy,.eb-fp-content > .eb-fp-sel,.eb-fp-content > .eb-fp-ship,.eb-fp-content > .eb-fp-clips{max-width:320px}"
  +   ".eb-fp-title{font-size:24px}"
  // Vos expériences : bandeau noir d'un bord à l'autre de la colonne
  +   ".eb-fp-exp{margin:52px -64px 0;padding:52px 64px 56px}"
  +   ".eb-fp-exp > *{max-width:640px;margin-left:auto;margin-right:auto}"
  +   ".eb-fp-exp > .eb-fp-avis{max-width:320px}"
  // Accord parfait : photo à taille raisonnable, centrée
  +   ".eb-fp-accord-img{width:100%;max-width:380px !important;margin:26px auto 26px !important}"
  +   ".eb-fp-accord-img.eb-fp-accord-flacon{width:auto !important;max-width:100% !important;height:340px;object-fit:contain}"
  + "}";

  var overlay, closeBtn, cartBtn, backBtn, pile = [], courant = null, built = false, observer = null, slideTimer = null, choixManuel = false;

  // ── Pour Google : une fiche ouverte devient une vraie page aux yeux de Google ──
  // Titre de l'onglet, description, adresse ?fiche=… et carte « produit » (nom, photos, prix).
  // Rien ne change à l'écran pour la cliente. Les 5 coffrets des fêtes, puis tous les soins et routines.
  var SEO = {
    'coffret-temps-suspendu': {
      titre: 'Coffret Le Temps Suspendu, soins anti-rides aux peptides',
      description: 'Coffret cadeau soin visage anti-rides : Active Lift, Age Lift et Eye Lift, aux peptides et à l\u2019acide hyaluronique. Vegan, édition limitée des fêtes.',
      nomProduit: 'Coffret Le Temps Suspendu',
      adresse: 'https://visage.elkhab.com/coffret-temps-suspendu'
    },
    'coffret-rituel-de-minuit': {
      titre: 'Coffret Rituel de Minuit, soins contour des yeux et fermeté',
      description: 'Coffret cadeau soin du soir : Fusion Balance démaquille, Luminescence Boost raffermit, Radiance Eye Cream repose le regard. Vegan, édition limitée des fêtes.',
      nomProduit: 'Coffret Rituel de Minuit',
      adresse: 'https://visage.elkhab.com/coffret-rituel-de-minuit'
    },
    'coffret-nouvelle-aube': {
      titre: 'Coffret Nouvelle Aube, soins visage renouvellement cellulaire',
      description: 'Coffret cadeau peau neuve : AHA Balance Peel exfolie, Active Lift lisse grâce aux peptides, Hydra Balance repulpe à l\u2019acide hyaluronique. Vegan, édition limitée des fêtes.',
      nomProduit: 'Coffret Nouvelle Aube',
      adresse: 'https://visage.elkhab.com/coffret-nouvelle-aube'
    },
    'coffret-lumiere-dhiver': {
      titre: 'Coffret Lumière d\u2019hiver, soins anti-taches et éclat',
      description: 'Coffret cadeau éclat : Radiance C Serum à la vitamine C et Lumi-Bloom Arbutin pour atténuer l\u2019apparence des taches et unifier le teint. Vegan, édition limitée des fêtes.',
      nomProduit: 'Coffret Lumière d\u2019hiver',
      adresse: 'https://visage.elkhab.com/coffret-lumiere-dhiver'
    },
    'coffret-velours-dhiver': {
      titre: 'Coffret Velours d\u2019Hiver, sérums fermeté au bakuchiol et aux peptides',
      description: 'Coffret cadeau sérums fermeté : Bakuchiol Elixir, alternative végétale au rétinol, Active Lift aux peptides et Luminescence Boost pour une peau plus ferme et lisse. Vegan, édition limitée des fêtes.',
      nomProduit: 'Coffret Velours d\u2019Hiver',
      adresse: 'https://visage.elkhab.com/coffret-velours-dhiver'
    },
    // ── Les soins et les routines (textes validés le 11 nov. 2026) ──
    'lumi-glow-pdrn': {
      titre: 'Lumi-Glow PDRN, sérum booster au PDRN vegan et spicules',
      description: 'Sérum booster aux spicules, PDRN vegan, centella asiatica et acide hyaluronique : il affine le grain de peau, raffermit et révèle l\u2019éclat dès la première application. 30 ml.',
      adresse: 'https://visage.elkhab.com/lumi-glow-pdrn'
    },
    'radiance-serum': {
      titre: 'Radiance C Serum, sérum vitamine C éclat et hydratation',
      description: 'Sérum visage à la vitamine C stabilisée et à l\u2019acide hyaluronique : il ravive l\u2019éclat du teint sans dessécher. Texture sorbet, vegan, peaux sensibles. 30 ml.',
      adresse: 'https://visage.elkhab.com/radiance-serum'
    },
    'luminescence-jour': {
      titre: 'Luminescence Jour, crème hydratante éclat à l\u2019acide hyaluronique',
      description: 'Crème de jour à l\u2019acide hyaluronique multimoléculaire et au bisabolol pour une peau repulpée, apaisée, souple et lumineuse. Vegan, peaux sensibles. 50 ml.',
      adresse: 'https://visage.elkhab.com/luminescence-jour'
    },
    'gelee-lumibloom': {
      titre: 'Gelée Lumi-Bloom, gel hydratant visage aux prébiotiques',
      description: 'Gel frais aux prébiotiques et à l\u2019acide hyaluronique : il hydrate, soutient l\u2019équilibre du microbiome cutané et renforce les barrières fragilisées. Vegan, peaux sensibles. 30 ml.',
      adresse: 'https://visage.elkhab.com/gelee-lumibloom'
    },
    'lumiveil-cc-cream': {
      titre: 'Lumi-Veil CC Cream SPF 30, stick teinté aux céramides',
      description: 'CC crème en stick, 4 teintes : unifie le teint, protège avec un SPF 30 et préserve la barrière cutanée grâce aux céramides. Vegan. 12 g.',
      adresse: 'https://visage.elkhab.com/lumiveil-cc-cream'
    },
    'lumibloom-niac-5': {
      titre: 'Lumi-Bloom Niacinamide 5, gel hydratant pores et imperfections',
      description: 'Gel hydratant à la niacinamide et au ginkgo biloba pour peaux sensibles : il régule l\u2019excès de sébum, affine visiblement les pores et unifie le teint. Vegan. 50 ml.',
      adresse: 'https://visage.elkhab.com/lumibloom-niac-5'
    },
    'lumibloom-arbutin': {
      titre: 'Lumi-Bloom Arbutin, sérum anti-taches à l\u2019alpha-arbutine',
      description: 'Sérum à l\u2019alpha-arbutine, au Bidens pilosa et à la vitamine C pour atténuer l\u2019apparence des taches pigmentaires et unifier le teint. Vegan. 30 ml.',
      adresse: 'https://visage.elkhab.com/lumibloom-arbutin'
    },
    'milky-bloom': {
      titre: 'Milky Bloom, démaquillant huile-en-lait peaux sensibles',
      description: 'Nettoyant huile-en-lait sans agent moussant, à la camomille et à l\u2019argousier : il dissout le maquillage et respecte les peaux sèches et sensibles. 150 ml.',
      adresse: 'https://visage.elkhab.com/milky-bloom'
    },
    'lumi-pure': {
      titre: 'Lumi-Pure, masque purifiant à l\u2019argile et au charbon végétal',
      description: 'Masque aux argiles et au charbon végétal : désincruste les pores, limite les brillances et les points noirs. Vegan, peaux mixtes à grasses. 90 ml.',
      adresse: 'https://visage.elkhab.com/lumi-pure'
    },
    'radiance-cleanser': {
      titre: 'Radiance Cleanser, gel nettoyant éclat peaux mixtes à grasses',
      description: 'Gel nettoyant à l\u2019aloe vera et à la mûre : il purifie l\u2019excès de sébum sans agresser et ravive l\u2019éclat du teint. Vegan. 145 ml.',
      adresse: 'https://visage.elkhab.com/radiance-cleanser'
    },
    'luminescence-boost': {
      titre: 'Luminescence Boost, sérum fermeté à l\u2019acide hyaluronique',
      description: 'Sérum raffermissant au cresson, au sureau et à l\u2019acide hyaluronique : peau visiblement plus ferme, plus lisse et rebondie. Vegan. 30 ml.',
      adresse: 'https://visage.elkhab.com/luminescence-boost'
    },
    'luminescence-nuit': {
      titre: 'Luminescence Nuit, crème de nuit au plancton marin, soutien du collagène',
      description: 'Crème de nuit riche au plancton marin, qui soutient le collagène de la peau : elle accompagne la régénération nocturne pour une peau plus lisse au réveil. Vegan, peaux sensibles. 50 ml.',
      adresse: 'https://visage.elkhab.com/luminescence-nuit'
    },
    'rituel-luminescence': {
      titre: 'Rituel Luminescence, duo crèmes jour et nuit hydratation éclat',
      description: 'Luminescence Jour et Luminescence Nuit : acide hyaluronique le matin, plancton marin le soir pour soutenir le collagène : une peau hydratée et lumineuse. 2 × 50 ml.',
      adresse: 'https://visage.elkhab.com/rituel-luminescence'
    },
    'radiance-protect': {
      titre: 'Radiance Protect SPF 50, stick solaire minéral visage',
      description: 'Protection solaire minérale UVA/UVB SPF 50 en stick, haute tolérance pour peaux sensibles, teintée ou sans teinte. Vegan. 12 g.',
      adresse: 'https://visage.elkhab.com/radiance-protect'
    },
    'routine-eclat': {
      titre: 'Routine Éclat, nettoyant, sérum vitamine C et crème hydratante',
      description: 'Trois soins pour révéler l\u2019éclat du teint : vitamine C stabilisée, acide hyaluronique multimoléculaire, bisabolol et aloe vera, sélectionnés pour s\u2019adapter à tous les types de peau. Vegan.',
      adresse: 'https://visage.elkhab.com/routine-eclat'
    },
    'radiance-eye-cream': {
      titre: 'Radiance Eye Cream, crème contour des yeux cernes et poches',
      description: 'Obtenez un contour des yeux intensément hydraté grâce à l\u2019acide hyaluronique multi-poids moléculaire et aux extraits végétaux bio : poches et cernes visiblement atténués. Vegan. 15 ml.',
      adresse: 'https://visage.elkhab.com/radiance-eye-cream'
    },
    'bright-glow-patch': {
      titre: 'Lumi-Eyes Bright & Glow, patchs yeux à la niacinamide',
      description: 'Patchs hydrogel à la niacinamide et à l\u2019acide hyaluronique : 15 minutes pour atténuer l\u2019apparence des cernes et des ridules. Vegan. 7 paires.',
      adresse: 'https://visage.elkhab.com/bright-glow-patch'
    },
    'bright-glow-decongestionnant': {
      titre: 'Lumi-Eyes Bright & Glow, patchs yeux caféine anti-poches',
      description: 'Patchs hydrogel décongestionnants à la caféine et à la vitamine C : regard défroissé, poches atténuées et éclat ravivé en 15 minutes. 7 paires.',
      adresse: 'https://visage.elkhab.com/bright-glow-decongestionnant'
    },
    'bright-glow-anti-fatigue': {
      titre: 'Lumi-Eyes Bright & Glow, patchs yeux anti-fatigue',
      description: 'Patchs hydrogel aux antioxydants et à la provitamine B5 : ils hydratent et réconfortent le contour des yeux fatigué. Vegan. 7 paires.',
      adresse: 'https://visage.elkhab.com/bright-glow-anti-fatigue'
    },
    'routine-hydratation': {
      titre: 'Routine Hydratation, gel aux prébiotiques et crème hydratante',
      description: 'Gelée Lumi-Bloom et Luminescence Jour : deux soins pour hydrater durablement et préserver le confort et l\u2019équilibre de la peau. Vegan.',
      adresse: 'https://visage.elkhab.com/routine-hydratation'
    },
    'routine-anti-age': {
      titre: 'Routine Fermeté, soins anti-âge jour, nuit et SPF 50',
      description: 'Luminescence Jour, Luminescence Nuit et Radiance Protect SPF 50 : une routine complète pour repulper, raffermir et protéger la peau. Vegan.',
      adresse: 'https://visage.elkhab.com/routine-anti-age'
    },
    'routine-equilibre': {
      titre: 'Routine Équilibre, niacinamide, gel prébiotique et CC crème',
      description: 'La routine idéale des peaux fragilisées en quête d\u2019équilibre : niacinamide, prébiotiques et céramides réunis pour retrouver une peau visiblement plus saine et un teint unifié. Vegan.',
      adresse: 'https://visage.elkhab.com/routine-equilibre'
    },
    'routine-teint-protection': {
      titre: 'Routine Teint & Protection, sérum vitamine C et CC crème SPF 30',
      description: 'Radiance C Serum et Lumi-Veil CC Cream SPF 30 : un teint lumineux, unifié et protégé des UV au quotidien. Vegan.',
      adresse: 'https://visage.elkhab.com/routine-teint-protection'
    },
    'routine-regeneration': {
      titre: 'Routine Régénération, sérum PDRN vegan et protection solaire SPF',
      description: 'Lumi-Glow PDRN, sérum au PDRN vegan, spicules et centella asiatica, avec Lumi-Veil CC Cream SPF 30 ou Radiance Protect SPF 50 : une peau régénérée la nuit et protégée le jour. Vegan.',
      adresse: 'https://routines.elkhab.com/?fiche=routine-regeneration'
    },
    'routine-regard': {
      titre: 'Routine Regard, crème contour des yeux et patchs hydrogel',
      description: 'Pour un contour de l\u2019œil déshydraté qui tiraille : Radiance Eye Cream et les patchs Lumi-Eyes Bright & Glow l\u2019hydratent intensément et atténuent visiblement cernes et poches. Vegan.',
      adresse: 'https://visage.elkhab.com/routine-regard'
    },
    'calm-balance-jour': {
      titre: 'Balance Calm Jour, crème de jour apaisante sans parfum',
      description: 'Le soin jour de la ligne Calm : une crème légère, idéale pour les peaux sensibles en quête de confort et d\u2019apaisement, qui atténue visiblement les rougeurs. Vegan. 50 ml.',
      adresse: 'https://visage.elkhab.com/calm-balance-jour'
    },
    'calm-balance-nuit': {
      titre: 'Balance Calm Nuit, crème de nuit apaisante sans parfum',
      description: 'Le soin nuit de la ligne Calm : idéal pour les peaux sensibles en quête de confort et d\u2019apaisement, il apaise la peau et atténue visiblement les rougeurs pendant le sommeil. Vegan. 50 ml.',
      adresse: 'https://visage.elkhab.com/calm-balance-nuit'
    },
    'hydra-balance': {
      titre: 'Hydra Balance, gel hydratant, véritable bain d\u2019hydratation',
      description: 'Un véritable bain d\u2019hydratation pour retrouver une peau souple et confortable : son acide hyaluronique multi-poids moléculaire hydrate en profondeur. Vegan. 30 ml.',
      adresse: 'https://visage.elkhab.com/hydra-balance'
    },
    'fusion-balance': {
      titre: 'Fusion Balance, démaquillant biphasé sans parfum',
      description: 'Démaquillant biphasé à l\u2019aloe vera : il dissout le maquillage, même waterproof et longue tenue. Idéal pour les peaux sensibles. Vegan. 100 ml.',
      adresse: 'https://visage.elkhab.com/fusion-balance'
    },
    'ceramide-night-restore': {
      titre: 'Ceramide Night Restore, crème de nuit nourrissante aux céramides',
      description: 'Crème de nuit aux céramides végétaux et au karité, idéale pour les peaux sèches : elle renforce la barrière cutanée pour une peau confortable au réveil. Vegan. 50 ml.',
      adresse: 'https://visage.elkhab.com/ceramide-night-restore'
    },
    'cellular-reveal': {
      titre: 'Cellular Reveal, sérum anti-rides, alternative au rétinol',
      description: 'Le sérum phare de la ligne Cellular, au Bidens pilosa : il lisse visiblement les traits, atténue l\u2019apparence des taches et réveille l\u2019éclat, sans brusquer la peau. Vegan. 30 ml.',
      adresse: 'https://visage.elkhab.com/cellular-reveal'
    },
    'cellular-eye-restore': {
      titre: 'Cellular Eye Restore, sérum contour des yeux anti-ridules',
      description: 'La ligne Cellular s\u2019invite au regard : un sérum ciblé, alternative végétale au rétinol, qui lisse visiblement ridules et pattes-d\u2019oie et ravive l\u2019éclat du regard. Vegan. 15 ml.',
      adresse: 'https://visage.elkhab.com/cellular-eye-restore'
    },
    'active-lift': {
      titre: 'Active Lift, sérum liftant et raffermissant aux peptides',
      description: 'Le sérum star de la ligne Lift : un concentré de peptides qui lisse visiblement les rides, raffermit les traits et rend à la peau tout son rebond. Vegan. 30 ml.',
      adresse: 'https://visage.elkhab.com/active-lift'
    },
    'age-lift': {
      titre: 'Age Lift, crème anti-rides raffermissante aux peptides',
      description: 'La crème signature de la ligne Lift : elle repulpe, raffermit et lisse visiblement les rides pour une peau plus ferme jour après jour. Vegan. 50 ml.',
      adresse: 'https://visage.elkhab.com/age-lift'
    },
    'eye-lift': {
      titre: 'Eye Lift, crème contour des yeux liftante aux peptides',
      description: 'La ligne Lift s\u2019invite au regard : elle atténue visiblement ridules et pattes-d\u2019oie et raffermit le contour des yeux pour un regard reposé. Vegan. 15 ml.',
      adresse: 'https://visage.elkhab.com/eye-lift'
    },
    'bakuchiol-elixir': {
      titre: 'Bakuchiol Elixir, sérum au bakuchiol alternative au rétinol',
      description: 'Sérum aux huiles de rose musquée, jojoba et onagre, pour une action plus intense sur les rides installées sans renoncer au confort. Vegan. 30 ml.',
      adresse: 'https://visage.elkhab.com/bakuchiol-elixir'
    },
    'bright-control': {
      titre: 'Bright Control, crème anti-taches à l\u2019acide kojique',
      description: 'La crème experte de la ligne Control : elle atténue visiblement les taches brunes et unifie le teint de tout le visage, pour une peau plus lumineuse. Vegan. 50 ml.',
      adresse: 'https://visage.elkhab.com/bright-control'
    },
    'spot-control': {
      titre: 'Spot Control, sérum anti-taches ciblé à l\u2019acide kojique',
      description: 'Le correcteur de précision de la ligne Control : appliqué tache par tache, il atténue visiblement les taches brunes les plus marquées. Vegan. 15 ml.',
      adresse: 'https://visage.elkhab.com/spot-control'
    },
    'glyco-balance': {
      titre: 'Glyco Balance, lotion exfoliante à l\u2019acide glycolique',
      description: 'Lotion tonique à l\u2019acide glycolique (AHA) et à la bétaïne : elle affine visiblement le grain de peau et ravive l\u2019éclat, tout en préservant l\u2019hydratation de la peau. Vegan. 250 ml.',
      adresse: 'https://visage.elkhab.com/glyco-balance'
    },
    'aha-balance-peel': {
      titre: 'AHA Balance Peel, concentré exfoliant à l\u2019acide lactique',
      description: 'Concentré exfoliant à l\u2019acide lactique et à l\u2019acide hyaluronique : il lisse la texture et révèle un teint plus frais et lumineux, sans agresser la peau et en préservant son hydratation. Vegan. 30 ml.',
      adresse: 'https://visage.elkhab.com/aha-balance-peel'
    },
    'cellular-renew': {
      titre: 'Cellular Renew, crème anti-rides, alternative végétale au rétinol',
      description: 'La crème signature de la ligne Cellular : elle atténue visiblement rides et ridules, estompe l\u2019apparence des taches et réveille l\u2019éclat. Texture fondante, fini lumineux. Vegan. 50 ml.',
      adresse: 'https://visage.elkhab.com/cellular-renew'
    },
    'bha-balance': {
      titre: 'BHA Balance, lotion purifiante à l\u2019acide salicylique',
      description: 'Lotion tonique à l\u2019acide salicylique (BHA) : elle désobstrue les pores et limite les brillances sans assécher la peau. Vegan, peaux mixtes à grasses. 200 ml.',
      adresse: 'https://visage.elkhab.com/bha-balance'
    },
    'routine-anti-age-balance': {
      titre: 'Routine Anti-âge, sérum, crème et contour des yeux aux peptides',
      description: 'Le trio complet de la ligne Lift : Active Lift, Age Lift et Eye Lift pour lisser rides et ridules et raffermir tout le visage, regard compris. Vegan.',
      adresse: 'https://visage.elkhab.com/routine-anti-age-balance'
    },
    'routine-essentielle': {
      titre: 'Routine Essentielle, premiers signes de l\u2019âge au Bidens pilosa',
      description: 'Le trio de la ligne Cellular, alternative végétale au rétinol : Cellular Reveal, Cellular Renew et Cellular Eye Restore pour répondre aux premiers signes de l\u2019âge en trois gestes. Vegan.',
      adresse: 'https://visage.elkhab.com/routine-essentielle'
    },
    'routine-anti-taches': {
      titre: 'Routine Anti-taches, exfoliant, crème et sérum anti-taches',
      description: 'Le trio anti-taches complet : AHA Balance Peel affine le grain de peau, Bright Control unifie le teint et Spot Control cible chaque tache. Vegan.',
      adresse: 'https://visage.elkhab.com/routine-anti-taches'
    },
    'routine-apaisante': {
      titre: 'Routine Apaisante, soins peaux sensibles et rougeurs',
      description: 'Le trio de la ligne Calm, avec Hydra Balance : pour les peaux sensibles qui rougissent et tiraillent, apaisées et hydratées du matin au soir. Vegan.',
      adresse: 'https://visage.elkhab.com/routine-apaisante'
    },
    'routine-renouvellement': {
      titre: 'Routine Renouvellement, bakuchiol et céramides',
      description: 'Bakuchiol Elixir et Ceramide Night Restore : la routine du soir pour les rides installées et le grain de peau irrégulier. Vegan.',
      adresse: 'https://visage.elkhab.com/routine-renouvellement'
    }
  };
  // ✏️ Coffrets des fêtes : à partir de cette date (heure de Paris), leurs fiches ne s'ouvrent plus.
  // Une cliente qui arrive par un ancien lien (Google, TikTok…) tombe sur la page Routines, et Google les oublie peu à peu.
  var FETES_FIN = '2027-01-01T00:00:00+01:00';
  // Soins retirés de la vente (11 déc. 2026) : leur fiche ne s'ouvre plus et Google les oublie (le Fusion Balance reste seulement dans le coffret Rituel de Minuit)
  var RETIRES = ['fusion-balance'];
  function coffretTermine(id){ return RETIRES.indexOf(String(id || '')) >= 0 || (String(id || '').indexOf('coffret-') === 0 && Date.now() >= Date.parse(FETES_FIN)); }
  Object.keys(SEO).forEach(function(k){ if(coffretTermine(k)) delete SEO[k]; });
  var seoOrigine = null;
  function seoBalise(sel, creer){
    var el = document.head.querySelector(sel);
    if(!el && creer){ el = creer(); document.head.appendChild(el); el.setAttribute('data-eb-seo-cree', '1'); }
    return el;
  }
  function seoAdresse(id){
    try {
      var u = new URL(window.location.href);
      if(id) u.searchParams.set('fiche', id); else u.searchParams.delete('fiche');
      if(u.href !== window.location.href) history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    } catch(err){}
  }
  function seoRetablir(){
    if(!seoOrigine) return;
    document.title = seoOrigine.titre;
    var d = document.head.querySelector('meta[name="description"]');
    if(d){ if(d.getAttribute('data-eb-seo-cree')) d.remove(); else d.setAttribute('content', seoOrigine.description); }
    var c = document.head.querySelector('link[rel="canonical"]');
    if(c){ if(c.getAttribute('data-eb-seo-cree')) c.remove(); else c.setAttribute('href', seoOrigine.canonical); }
    var ld = document.getElementById('eb-fiche-ld'); if(ld) ld.remove();
    seoAdresse(null);
    seoOrigine = null;
  }
  function seoAppliquer(id, data){
    var s = SEO[id];
    if(!s){ seoRetablir(); return; }
    try {
      if(!seoOrigine){
        var d0 = document.head.querySelector('meta[name="description"]'), c0 = document.head.querySelector('link[rel="canonical"]');
        seoOrigine = { titre: document.title, description: d0 ? d0.getAttribute('content') : '', canonical: c0 ? c0.getAttribute('href') : '' };
      }
      document.title = s.titre;
      seoBalise('meta[name="description"]', function(){ var m = document.createElement('meta'); m.name = 'description'; return m; }).setAttribute('content', s.description);
      seoBalise('link[rel="canonical"]', function(){ var l = document.createElement('link'); l.rel = 'canonical'; return l; }).setAttribute('href', s.adresse);
      seoAdresse(id);
      var prix = String(data.prix || '').replace(/[^0-9,\.]/g, '').replace(',', '.');
      var images = ((data.media && data.media.images) || []).slice();
      (data.variantes || []).forEach(function(v){ (v.photos || []).forEach(function(u){ if(images.indexOf(u) < 0) images.push(u); }); });   // photos de chaque teinte
      // la photo d'ambiance (dernière de la fiche) passe en premier pour Google
      var amb = images.filter(function(u){ return /-ambiance(-v\d+)?\.jpg/.test(u); });
      if(amb.length) images = amb.concat(images.filter(function(u){ return amb.indexOf(u) < 0; }));
      var produit = { '@context': 'https://schema.org', '@type': 'Product', name: s.nomProduit || data.nom, description: s.description,
        image: images, brand: { '@type': 'Brand', name: 'ELKHA.B' }, url: s.adresse };
      if(data.variantId) produit.sku = String(data.variantId);
      if(prix) produit.offers = { '@type': 'Offer', price: Number(prix).toFixed(2), priceCurrency: 'EUR', availability: 'https://schema.org/InStock', url: s.adresse,
        seller: { '@type': 'Organization', name: 'ELKHA.B' } };
      // vidéos des collaboratrices : décrites pour Google (VideoObject)
      if(CLIPS[id]) produit.subjectOf = CLIPS[id].map(function(c){ return { '@type': 'VideoObject', name: (s.nomProduit || data.nom) + ' testé par ' + c.pseudo,
        description: 'Vidéo de ' + c.pseudo + ' qui découvre ' + (s.nomProduit || data.nom) + ' d\'ELKHA.B.', thumbnailUrl: c.image, contentUrl: c.video, uploadDate: c.date }; });
      var ld = document.getElementById('eb-fiche-ld');
      if(!ld){ ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'eb-fiche-ld'; document.head.appendChild(ld); }
      ld.textContent = JSON.stringify(produit);
    } catch(err){}
  }

  // ── Soins d'une routine à leur taille réelle (Balance) : même échelle, posés sur la même ligne ──
  //    [hauteur réelle en cm, photo du flacon sur le fond du site] — les petits soins restent petits
  var ECHELLE = {
    "fusion-balance": [12.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-fusion-balance-flacon-site-v6.png"],
    "hydra-balance": [10.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-hydra-balance-flacon-site-v7.png"],
    "calm-balance-jour": [14.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-calm-balance-jour-flacon-site-v6.png"],
    "calm-balance-nuit": [14.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-calm-balance-nuit-flacon-site-v6.png"],
    "ceramide-night-restore": [14.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-ceramide-night-restore-flacon-site-v6.png"],
    "cellular-eye-restore": [7.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-cellular-eye-restore-flacon-site-v6.png"],
    "cellular-renew": [14.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-cellular-renew-flacon-site-v6.png"],
    "active-lift": [9.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-active-lift-flacon-site-v8.png"],
    "age-lift": [14.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-age-lift-flacon-site-v6.png"],
    "eye-lift": [7.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-eye-lift-flacon-site-v7.png"],
    "cellular-reveal": [10.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-cellular-reveal-flacon-site-v6.png"],
    "bakuchiol-elixir": [11, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-bakuchiol-elixir-flacon-site-v7.png"],
    "spot-control": [7.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-spot-control-flacon-site-v7.png"],
    "bright-control": [14.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-bright-control-flacon-site-v6.png"],
    "bha-balance": [16, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-bha-balance-flacon-site-v6.png"],
    "glyco-balance": [12.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-glyco-balance-flacon-site-v6.png"],
    "aha-balance-peel": [11, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/balance-aha-balance-peel-flacon-site-v6.png"],
    // Bloom (coffrets qui mélangent Bloom et Balance, ex. Rituel de Minuit)
    "luminescence-boost": [9.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/bloom-luminescence-boost-flacon-site-v1.png"],
    "lumibloom-arbutin": [9.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/bloom-lumi-bloom-arbutin-flacon-site-v1.png"],
    "radiance-eye-cream": [7.5, "https://cdn.shopify.com/s/files/1/1016/8683/7593/files/bloom-radiance-eye-cream-flacon-site-v1.png"]
  };
  // la même photo, cadrée pour les vignettes (flacon entier et centré, sur le fond du site) — mêmes photos que les fiches rituel
  function photoCadree(u){ return 'https://elkhabskincare.github.io/elkhab-site/rituel-flacon-' + u.split('/').pop().replace(/^(balance|bloom)-|-flacon-site-v\d+\.png.*$/g, '') + '.webp'; }
  function esc(t){ var d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; }

  // Images Shopify en haute résolution (écrans Retina), sans jamais les agrandir artificiellement
  function hd(url, w){
    if(!url) return '';
    if(/cdn\.shopify\.com\/s\/files\//.test(url) && !/[?&]width=/.test(url)){
      return url + (url.indexOf('?') === -1 ? '?' : '&') + 'width=' + (w || 1600);
    }
    return url;
  }

  function charger(src, test){
    if(test()) return;
    if(document.querySelector('script[src="' + src + '"]')) return;
    var s = document.createElement('script'); s.src = src; document.head.appendChild(s);
  }

  function build(){
    if(built) return;
    built = true;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    overlay = document.createElement('div');
    overlay.className = 'eb-fp-overlay';
    overlay.setAttribute('role', 'dialog');
    document.body.appendChild(overlay);
    closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'eb-fp-close';
    closeBtn.setAttribute('aria-label', 'Fermer');
    closeBtn.innerHTML = '&times;';
    closeBtn.addEventListener('click', ebFicheClose);
    document.body.appendChild(closeBtn);

    backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'eb-fp-back';
    backBtn.innerHTML = '&larr; Retour';
    backBtn.addEventListener('click', ebFicheRetour);
    document.body.appendChild(backBtn);

    cartBtn = document.createElement('button');
    cartBtn.type = 'button';
    cartBtn.className = 'eb-fp-cartbtn';
    cartBtn.setAttribute('aria-label', 'Voir le panier');
    cartBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 12H7z"></path><path d="M9 8V6a3 3 0 0 1 6 0v2"></path></svg><span class="eb-fp-cartcount">0</span>';
    cartBtn.addEventListener('click', ouvrirPanier);
    document.body.appendChild(cartBtn);
    suivrePanier();

    brancherZoom();

    overlay.addEventListener('click', function(e){
      // Accordéon : une seule section ouverte à la fois
      var head = e.target.closest('.eb-fp-acc-head');
      if(head){
        var item = head.parentElement;
        var wasOpen = item.classList.contains('open');
        overlay.querySelectorAll('.eb-fp-acc-item').forEach(function(i){ i.classList.remove('open'); });
        if(!wasOpen){ item.classList.add('open'); if(item.hasAttribute('data-inci')) remplirComposition(item); }
        return;
      }
      // Sélecteur : la version choisie part au panier, et le diaporama montre sa photo
      var clipB = e.target.closest('.eb-fp-clip');
      if(clipB && courant && CLIPS[courant.id]){ clipOuvrir(CLIPS[courant.id][parseInt(clipB.getAttribute('data-clip'), 10)]); return; }
      // Teinte choisie sur la photo : même effet qu'un clic sur la teinte correspondante du sélecteur
      var tc = e.target.closest('.eb-fp-tc');
      if(tc){
        var blocTc = overlay.querySelector('.eb-fp-sel[data-cible="main"]');
        var optTc = blocTc && blocTc.querySelectorAll('.eb-fp-sel-opt')[parseInt(tc.getAttribute('data-k'), 10)];
        choixManuel = true;
        if(optTc && !optTc.classList.contains('active')) optTc.click();
        return;
      }
      var sx = e.target.closest('.eb-fp-soinx');
      if(sx && courant){
        var dS = window.EB_PRODUITS[courant.id], nS = parseInt(sx.getAttribute('data-soin'), 10);
        if(!dS || !dS.soinsChoix || dS.soinChoisi === nS) return;
        choixManuel = true;
        dS.soinChoisi = nS;
        sx.parentNode.querySelectorAll('.eb-fp-soinx').forEach(function(b){ b.classList.toggle('active', b === sx); });
        var soS = dS.soinsChoix[nS], kS = soS.teinteDepart || 0;
        dS.variantes = soS.variantes;
        var selT = overlay.querySelector('.eb-fp-sel[data-cible="main"]');
        if(selT){
          selT.outerHTML = selecteurHTML(soS.variantes, dS.choixLabel, 'main', dS.photosTeintes || courant.id, kS, false);
          var nouv = overlay.querySelector('.eb-fp-sel[data-cible="main"]').querySelectorAll('.eb-fp-sel-opt')[kS];
          if(nouv){ nouv.classList.remove('active'); nouv.click(); }
        }
        return;
      }
      var opt = e.target.closest('.eb-fp-sel-opt');
      if(opt && e.isTrusted !== false) choixManuel = true;
      if(opt){
        var bloc = opt.closest('.eb-fp-sel');
        var cible = bloc.getAttribute('data-cible');
        bloc.querySelectorAll('.eb-fp-sel-opt').forEach(function(o){ o.classList.remove('active'); });
        opt.classList.add('active');
        var nomTeinte = bloc.querySelector('.eb-fp-sel-teinte');
        if(nomTeinte) nomTeinte.textContent = 'Teinte ' + opt.textContent;
        var bouton = overlay.querySelector(cible === 'accord' ? '.eb-fp-accord-buy' : '.eb-fp-main-buy');
        if(bouton) bouton.setAttribute('data-variant-id', opt.getAttribute('data-variant'));
        var mention = opt.getAttribute('data-mention'), ship = overlay.querySelector('.eb-fp-ship');
        if(cible === 'main' && mention && ship) ship.textContent = mention;
        var sousV = opt.getAttribute('data-sous'), sousEl = overlay.querySelector('.eb-fp-sub');
        if(cible === 'main' && sousV && sousEl) sousEl.innerHTML = esc(sousV).replace(/\n/g, '<br>');
        var etapeV = opt.getAttribute('data-etape'), etapeEl = overlay.querySelector('.eb-fp-choix-txt');
        if(cible === 'main' && etapeV && etapeEl) etapeEl.textContent = etapeV;
        var photo = opt.getAttribute('data-photo');
        // Petite photo de rappel sous les teintes (photos de la fiche concernée)
        var apercu = bloc.querySelector('.eb-fp-sel-preview');
        var source = window.EB_PRODUITS[bloc.getAttribute('data-produit')];
        var images = (source && source.media && source.media.images) || [];
        var imgOpt = opt.getAttribute('data-img') || (photo != null && images[parseInt(photo, 10)] ? hd(images[parseInt(photo, 10)], 400) : '');
        var cibleFiche = opt.getAttribute('data-cible-fiche');
        if(cibleFiche && window.EB_PRODUITS[cibleFiche]){
          var zone = bloc.closest('.eb-fp-content');
          if(cible === 'accord'){
            var pill = zone.querySelector('.eb-fp-pill[data-fiche]');
            if(pill) pill.setAttribute('data-fiche', cibleFiche);
          } else {
            var vig = zone.querySelector('.eb-fp-soin[data-selon-choix]');
            if(vig){
              var mm = window.EB_PRODUITS[cibleFiche].media || {};
              var src = mm.miniature || (mm.images && mm.images[0]) || mm.image;
              vig.setAttribute('data-fiche', cibleFiche);
              var vi = vig.querySelector('img'); if(vi && src) vi.src = hd(src, 600);
              var vn = vig.querySelector('.eb-fp-soin-name'); if(vn) vn.textContent = window.EB_PRODUITS[cibleFiche].nom;
              var en = overlay.querySelector('.eb-fp-choix-nom'); if(en) en.textContent = window.EB_PRODUITS[cibleFiche].nom;
            }
          }
        }
        if(apercu && imgOpt){
          var vignette = apercu.querySelector('.eb-fp-sel-thumb');
          vignette.src = imgOpt;
          apercu.querySelector('strong').textContent = opt.textContent;
          apercu.classList.add('on');
          apercu.classList.remove('eb-flash'); void apercu.offsetWidth; apercu.classList.add('eb-flash');
        }
        // Soin à teintes : le diaporama est remplacé par les photos de la teinte choisie
        var ficheSel = (cible === 'main' && courant) ? (courant.data || window.EB_PRODUITS[courant.id]) : window.EB_PRODUITS[bloc.getAttribute('data-produit')];   // la fiche ouverte (une routine peut reprendre les teintes d'un autre soin)
        var kSel = Array.prototype.indexOf.call(bloc.querySelectorAll('.eb-fp-sel-opt'), opt);
        if(cible === 'main' && ficheSel && ficheSel.variantes && ficheSel.variantes[kSel] && ficheSel.variantes[kSel].photos){
          var gauche = overlay.querySelector('.eb-fp-left');
          if(gauche){
            clearTimeout(slideTimer);
            var htmlT = (courant && ficheSel === (courant.data || window.EB_PRODUITS[courant.id])) ? mediaAvecTeintes(courant.id, ficheSel, kSel) : mediaHTML(mediaTeinte(ficheSel, kSel), ficheSel.nom);
            var sensT = kSel >= (gauche.ebK || 0) ? 1 : -1; gauche.ebK = kSel;
            glisserPhotos(gauche, htmlT, sensT);   // la photo de la teinte glisse à la place de l'ancienne (comme le diaporama)
          }
          return;
        }
        var piste = overlay.querySelector('.eb-fp-slides');
        if(cible === 'main' && photo != null && piste && bloc.getAttribute('data-produit') === (courant && courant.id)){
          clearTimeout(slideTimer); // la cliente a choisi : le diaporama s'arrête sur sa teinte
          piste.scrollTo({ left: parseInt(photo, 10) * piste.clientWidth, behavior: 'smooth' });
        }
        return;
      }
      if(e.target.closest('.eb-fp-inclus button')){ ebFicheRetour(); return; }
      // « Voir plus » / « Voir moins »
      var more = e.target.closest('.eb-fp-more');
      if(more){
        var txt = overlay.querySelector('.eb-fp-accord-text');
        var ferme = txt.classList.toggle('eb-clamp');
        more.textContent = ferme ? 'Voir plus' : 'Voir moins';
      }
    });
  }

  // ---------------------------------------------------------------- PANIER
  // Ouvre le panier habituel (celui du menu) par-dessus la fiche
  function ouvrirPanier(){
    var panel = document.getElementById('ebCartPanel');
    var backdrop = document.getElementById('ebCartBackdrop');
    if(panel) panel.classList.add('open');
    if(backdrop) backdrop.classList.add('open');
  }
  // Recopie le nombre d'articles du menu, et fait rebondir la pastille quand il augmente
  var dernierNombre = null;
  function majCompteur(){
    if(!cartBtn) return;
    var src = document.getElementById('ebCartCount');
    var badge = cartBtn.querySelector('.eb-fp-cartcount');
    var n = src ? (parseInt(src.textContent, 10) || 0) : 0;
    badge.textContent = n;
    badge.classList.toggle('on', n > 0);
    if(dernierNombre !== null && n > dernierNombre){
      badge.classList.remove('eb-rebond'); void badge.offsetWidth; badge.classList.add('eb-rebond');
    }
    dernierNombre = n;
  }
  function suivrePanier(){
    var essais = 0;
    (function attendre(){
      var src = document.getElementById('ebCartCount');
      if(!src){ if(++essais < 40) setTimeout(attendre, 250); return; }
      majCompteur();
      if(window.MutationObserver){
        new MutationObserver(majCompteur).observe(src, { childList: true, characterData: true, subtree: true });
      }
    })();
  }

  // Composition (INCI), reprise de inci-data.js
  function remplirComposition(item){
    var key = item.getAttribute('data-inci');
    var inner = item.querySelector('.eb-fp-acc-inner');
    var essai = 0;
    (function tenter(){
      var base = (typeof INCI_DETAILS !== 'undefined') ? INCI_DETAILS : null;
      // compositions des nouveaux soins, écrites directement dans le fichier produits (window.EB_INCI_PLUS)
      var plus = window.EB_INCI_PLUS && window.EB_INCI_PLUS[key];
      var d = plus || (base && base[key]);
      if(base && !d){ item.parentNode && item.parentNode.removeChild(item); return; }
      if(!d){
        if(++essai < 25){ setTimeout(tenter, 200); }
        else { inner.innerHTML = '<p>Composition momentanément indisponible.</p>'; }
        return;
      }
      var parts = d.parts || [{ label: '', ingredients: d.ingredients, legend: d.legend, natural: d.natural, organic: d.organic }];
      var h = '';
      parts.forEach(function(p){
        if(p.label) h += '<p><strong>' + esc(p.label) + '</strong></p>';
        h += '<p class="eb-fp-inci-list">' + esc(p.ingredients) + '</p>';
        if(p.legend && p.legend.length) h += '<div class="eb-fp-inci-legend">' + p.legend.map(esc).join('<br>') + '</div>';
        if(p.natural || p.organic){
          h += '<div class="eb-fp-inci-stats">';
          if(p.natural) h += '<div><div class="eb-fp-inci-val">' + esc(p.natural) + '%</div><div class="eb-fp-inci-lab">d\'origine naturelle</div></div>';
          if(p.organic) h += '<div><div class="eb-fp-inci-val">' + esc(p.organic) + '%</div><div class="eb-fp-inci-lab">issus de l\'agriculture biologique</div></div>';
          h += '</div>';
        }
      });
      if(d.certification) h += '<p class="eb-fp-inci-legend">' + esc(d.certification) + '</p>';
      inner.innerHTML = h;
    })();
  }

  // Soins à teintes : le diaporama ne montre que les photos de la teinte choisie (variantes[].photos),
  // suivies des photos communes à toutes les teintes (media.images)
  function mediaTeinte(data, k){
    var v = data.variantes && data.variantes[k];
    if(!v || !v.photos || !data.media) return data.media;
    var m = {}; for(var p in data.media) m[p] = data.media[p];
    m.images = v.photos.concat(data.media.communes || data.media.images || []);   // communes : [] = seule la photo de la version choisie
    return m;
  }

  // Miniatures des photos sable : [largeur de la photo en %, centre du soin en % (horizontal, vertical)], mesuré sur chaque photo
  var CADRES_MINI = {"lumi-glow-pdrn-1":[126.5,50.0,55.9],"lumi-glow-pdrn-2":[132.2,50.0,56.3],"arbutin-1":[128.3,50.0,56.7],"arbutin-2":[155.0,49.9,59.7],"gelee-lumibloom-1":[128.3,50.1,56.7],"gelee-lumibloom-2":[155.8,50.0,59.7],"lumi-pure-1":[185.8,49.9,63.3],"lumi-pure-2":[185.8,49.9,63.3],"luminescence-boost-1":[128.3,50.0,56.7],"luminescence-boost-2":[155.0,50.0,59.7],"luminescence-jour-1":[100.2,49.9,49.5],"luminescence-jour-2":[107.9,50.0,50.7],"luminescence-nuit-1":[100.2,49.9,49.5],"luminescence-nuit-2":[107.9,50.0,50.7],"lumiveil-b1-clair-1":[138.2,50.0,51.8],"lumiveil-b1-clair-2":[162.0,50.0,55.0],"lumiveil-b2-moyen-1":[138.2,50.1,51.8],"lumiveil-b2-moyen-2":[162.0,50.0,55.0],"lumiveil-b3-hale-1":[138.2,50.1,51.8],"lumiveil-b3-hale-2":[161.8,50.0,54.9],"lumiveil-b4-fonce-1":[138.3,50.1,51.8],"lumiveil-b4-fonce-2":[161.8,50.0,54.9],"milky-bloom-1":[100.0,50.0,45.5],"milky-bloom-2":[100.0,50.0,45.6],"niacinamide-5-1":[100.2,49.9,49.5],"niacinamide-5-2":[107.9,50.0,50.7],"patchs-antioxydants-b5":[127.9,50.8,50.2],"patchs-cafeine-vitamine-c":[127.9,50.8,50.2],"patchs-niacinamide":[127.9,50.8,50.2],"radiance-cleanser-1":[100.0,50.0,45.9],"radiance-cleanser-2":[100.0,50.0,45.8],"radiance-eye-cream-1":[148.3,49.2,60.3],"radiance-eye-cream-2":[181.1,49.9,62.7],"radiance-protect-sans-teinte-1":[138.2,50.0,51.8],"radiance-protect-sans-teinte-2":[162.9,50.0,55.1],"radiance-protect-teinte-1":[138.2,50.1,51.8],"radiance-protect-teinte-2":[162.0,50.0,55.0],"radiance-serum-1":[131.0,50.3,56.4],"radiance-serum-2":[147.1,49.9,58.5],"rituel-luminescence-1":[100.0,50.0,49.0],"rituel-luminescence-2":[101.6,49.9,54.6],"routine-eclat-peau-mixte":[108.3,50.0,50.0],"routine-eclat-peau-sensible":[107.8,50.0,50.0],"routine-equilibre-b1":[125.4,50.0,50.0],"routine-equilibre-b3":[125.4,50.0,50.0],"routine-equilibre-b4":[125.4,50.0,50.0],"routine-equilibre":[125.4,50.0,50.0],"routine-fermete-sans-teinte":[125.3,50.0,50.0],"routine-fermete":[125.3,50.0,50.0],"routine-hydratation":[125.4,50.0,50.0],"routine-regard":[135.1,49.9,50.0],"routine-teint-protection-b1":[170.6,50.0,50.0],"routine-teint-protection-b3":[170.6,50.0,50.0],"routine-teint-protection-b4":[170.6,50.0,50.0],"routine-teint-protection":[170.6,50.0,50.0],"routine-regeneration-lumiveil-b1":[125.4,50.0,50.0],"routine-regeneration-lumiveil-b2":[125.4,50.0,50.0],"routine-regeneration-lumiveil-b3":[125.4,50.0,50.0],"routine-regeneration-lumiveil-b4":[125.4,50.0,50.0],"routine-regeneration-radiance-sans-teinte":[125.4,50.0,50.0],"routine-regeneration-radiance-teinte":[125.4,50.0,50.0],"balance:active-lift-1":[129.5,50.0,57.1],"balance:active-lift-2":[157.3,50.0,60.1],"balance:age-lift-1":[100,50.0,49.6],"balance:age-lift-2":[107.5,50.0,50.6],"balance:aha-balance-peel-1":[134.4,50.0,53.0],"balance:aha-balance-peel-2":[156.6,50.0,55.0],"balance:bakuchiol-elixir-1":[134.4,50.0,53.0],"balance:bakuchiol-elixir-2":[158.1,50.0,55.0],"balance:bha-balance-1":[100,50.0,47.0],"balance:bha-balance-2":[100,50.0,47.1],"balance:bright-control-1":[102.7,50.0,50.2],"balance:bright-control-2":[106.8,50.0,50.2],"balance:calm-balance-jour-1":[100,50.0,49.6],"balance:calm-balance-jour-2":[107.5,50.0,50.6],"balance:calm-balance-nuit-1":[102.7,50.0,50.2],"balance:calm-balance-nuit-2":[106.8,50.0,50.2],"balance:cellular-eye-restore-1":[157.3,50.0,61.3],"balance:cellular-eye-restore-2":[199.1,50.0,64.3],"balance:cellular-renew-1":[102.7,50.0,50.2],"balance:cellular-renew-2":[106.8,50.0,50.2],"balance:cellular-reveal-1":[124.5,50.0,55.7],"balance:cellular-reveal-2":[133.8,50.0,56.3],"balance:ceramide-night-restore-1":[100,50.0,49.6],"balance:ceramide-night-restore-2":[107.5,50.0,50.6],"balance:eye-lift-1":[147.9,50.0,60.2],"balance:eye-lift-2":[181.2,50.0,62.7],"balance:fusion-balance-1":[119.9,50.0,57.7],"balance:fusion-balance-2":[128.5,50.0,55.7],"balance:glyco-balance-1":[118.1,50.0,53.3],"balance:glyco-balance-2":[118.1,50.0,53.3],"balance:hydra-balance-1":[129.5,50.0,57.1],"balance:hydra-balance-2":[156.6,50.0,60.2],"balance:routine-anti-age-balance":[126.0,50.0,50.0],"balance:routine-anti-taches":[125.0,50.0,50.0],"balance:routine-apaisante":[125.0,50.0,50.0],"balance:routine-essentielle":[125.0,50.0,50.0],"balance:routine-renouvellement":[126.0,50.0,50.0],"balance:spot-control-1":[157.3,50.0,61.3],"balance:spot-control-2":[199.1,50.0,64.3]};
  function cadreMini(src){
    var m = /(bloom|balance)-fiche-([a-z0-9-]+)\.png/.exec(src), c = m && CADRES_MINI[(m[1] == 'balance' ? 'balance:' : '') + m[2]];
    return c ? ' class="eb-fp-mini-cadre" style="width:' + c[0] + '%;transform:translate(-' + c[1] + '%,-' + c[2] + '%)"' : '';
  }

  // Zoom (ordinateur) : les photos sable (soin seul, soin + boîte, scènes des routines) s'agrandissent au clic
  function zoomClasse(src){ return /(bloom|balance)-fiche-(?!.*mannequin)/.test(src) && window.matchMedia('(hover:hover) and (pointer:fine)').matches ? ' class="eb-zoomable"' : ''; }

  // Soins dont les teintes sont choisies directement sur la photo (colonne de textures à gauche)
  var TEINTES_SUR_PHOTO = ['lumiveil-cc-cream'];
  function teintesSurPhoto(id, data){
    return TEINTES_SUR_PHOTO.indexOf(id) !== -1 && data && data.variantes && data.variantes.length > 1
      && data.variantes.every(function(v){ return v.texture && v.photos; });
  }
  function colonneTeintes(data, k){
    var h = '<div class="eb-fp-tcol">';
    data.variantes.forEach(function(v, i){
      h += '<button type="button" class="eb-fp-tc' + (i === k ? ' on' : '') + '" data-k="' + i + '" aria-label="Teinte ' + esc(v.label) + '" style="background-image:url(\'' + esc(v.texture) + '\')"></button>';
    });
    return h + '</div>';
  }
  // la colonne est posée dans le cadre de la photo (dernier </div> de .eb-fp-media)
  function mediaAvecTeintes(id, data, k){
    var h = mediaHTML(mediaTeinte(data, k), data.nom);
    if(!teintesSurPhoto(id, data) || !h) return h;
    var i = h.lastIndexOf('</div>');
    return h.slice(0, i) + colonneTeintes(data, k) + h.slice(i);
  }

  // Vidéos des collaboratrices (miniature sous le bouton panier, la vidéo s'ouvre en grand au clic)
  var CLIPS = {
    'lumiveil-cc-cream': [{ video: BASE + 'clip-pauline-lumiveil.mp4', image: BASE + 'clip-pauline-lumiveil.png', pseudo: '@pauline.autrement', date: '2026-12-05' }]
  };
  function clipsHTML(id){
    var l = CLIPS[id]; if(!l || !l.length) return '';
    var h = '<div class="eb-fp-clips">';
    l.forEach(function(c, i){
      h += '<button type="button" class="eb-fp-clip" data-clip="' + i + '" aria-label="Voir la vidéo de ' + esc(c.pseudo) + '">'
        + '<span class="eb-fp-clip-m" style="background-image:url(\'' + esc(c.image) + '\')"></span>'
        + '<span><span class="eb-fp-clip-k">Elle l\'a testé</span><span class="eb-fp-clip-p">' + esc(c.pseudo) + '</span><span class="eb-fp-clip-v">Voir la vidéo</span></span></button>';
    });
    return h + '</div>';
  }
  var clipLb = null;
  function clipFermer(){
    if(!clipLb || !clipLb.classList.contains('on')) return;
    var v = clipLb.querySelector('video'); v.pause(); v.removeAttribute('src'); v.load();
    clipLb.classList.remove('on');
  }
  function clipOuvrir(c){
    if(!clipLb){
      clipLb = document.createElement('div'); clipLb.className = 'eb-fp-lb';
      clipLb.innerHTML = '<button type="button" class="eb-fp-close visible" aria-label="Fermer la vidéo">&times;</button>'
        + '<div class="eb-fp-lb-w"><video muted loop playsinline preload="auto"></video><p class="eb-fp-lb-p"></p></div>';
      document.body.appendChild(clipLb);
      clipLb.addEventListener('click', function(e){
        if(e.target.closest('.eb-fp-close') || e.target === clipLb) clipFermer();
      });
      document.addEventListener('keydown', function(e){ if(e.key === 'Escape') clipFermer(); });
    }
    var v = clipLb.querySelector('video');
    v.setAttribute('poster', c.image); v.src = c.video;
    clipLb.querySelector('.eb-fp-lb-p').textContent = c.pseudo;
    clipLb.classList.add('on');
    var jeu = v.play(); if(jeu && jeu.catch) jeu.catch(function(){});
  }

  function mediaHTML(m, nom){
    if(!m) return '';
    if(m.type === 'video' && m.video){
      return '<div class="eb-fp-media"><video autoplay muted loop playsinline preload="auto" src="' + esc(m.video) + '"></video>'
        + (m.image ? '<img class="eb-fp-poster" src="' + esc(hd(m.image, 1600)) + '" alt="' + esc(nom) + '">' : '')
        + '</div>';
    }
    var imgs = m.images || (m.image ? [m.image] : []);
    // mobileSeulement : numéros des photos affichées uniquement sur téléphone (1 = 1re photo)
    if(m.mobileSeulement && window.matchMedia('(min-width:900px)').matches){
      imgs = imgs.filter(function(_, i){ return m.mobileSeulement.indexOf(i + 1) === -1; });
    }
    if(imgs.length <= 1){
      return imgs.length ? '<div class="eb-fp-media eb-fp-unique"><img' + zoomClasse(imgs[0]) + ' src="' + esc(hd(imgs[0], 1600)) + '" alt="' + esc(nom) + '"></div>' : '';
    }
    var h = '<div class="eb-fp-media"><div class="eb-fp-slides">';
    imgs.forEach(function(src){
      if(/\.mp4(\?|$)/i.test(src)){
        h += '<div class="eb-fp-slide"><video muted loop playsinline preload="metadata" src="' + esc(src) + '"></video></div>';
      } else {
        var amb = /-ambiance(-v\d+)?\.jpg/.test(src);   // photo d'ambiance des fêtes : texte alternatif plus précis pour Google
        h += '<div class="eb-fp-slide"><img' + zoomClasse(src) + ' src="' + esc(hd(src, 1600)) + '" alt="' + esc(nom) + (amb ? ' – coffret cadeau des fêtes' : '') + '"></div>';
      }
    });
    // Miniatures : la photo elle-même (déjà chargée par le diaporama) ; pour une vidéo, son image d'aperçu (media.apercus)
    var apercus = m.apercus || {};
    h += '</div><div class="eb-fp-minis' + (imgs.length > 6 ? ' eb-nombreuses' : '') + '">';
    imgs.forEach(function(src, i){
      var video = /\.mp4(\?|$)/i.test(src), ap = apercus[src];
      var contenu = ap ? '<img src="' + esc(ap) + '" alt="">'
        : video ? '<video muted playsinline preload="metadata" src="' + esc(src) + '#t=0.5"></video>'
        : '<img' + cadreMini(src) + ' src="' + esc(hd(src, 1600)) + '" alt="">';
      h += '<button type="button" class="eb-fp-mini' + (i === 0 ? ' on' : '') + '" aria-label="Voir la photo ' + (i + 1) + '">' + contenu + '</button>';
    });
    return h + '</div></div>';
  }

  // Ordinateur : une photo dont le bord n'est pas le beige du site est marquée « eb-remplir »
  // (le résultat est gardé par photo : une photo déjà vue ou préchargée est classée tout de suite)
  var bordFond = {};
  function remplirPleinEcran(){ return !!window.EB_MEDIA_PLEIN && window.matchMedia('(min-width:900px)').matches; }
  function analyserBord(url){
    if(bordFond[url]) return bordFond[url];
    bordFond[url] = new Promise(function(res){
      var t = new Image(); t.crossOrigin = 'anonymous';
      t.onload = function(){
        try {
          var c = document.createElement('canvas'), n = 24; c.width = c.height = n;
          var x = c.getContext('2d'); x.drawImage(t, 0, 0, n, n);
          var d = x.getImageData(0, 0, n, n).data, ecart = 0, k = 0;
          for(var i = 0; i < n; i++){
            [[i, 0], [i, n - 1], [0, i], [n - 1, i]].forEach(function(p){
              var o = (p[1] * n + p[0]) * 4;
              ecart += Math.max(Math.abs(d[o] - 246), Math.abs(d[o + 1] - 244), Math.abs(d[o + 2] - 240)); k++;
            });
          }
          // (tolérance de 4 : les flacons posés sur le beige du site, même en JPG, ne sont jamais recadrés)
          res(ecart / k > 4);
        } catch(e){ res(false); }
      };
      t.onerror = function(){ res(false); };
      t.src = url;
    });
    return bordFond[url];
  }
  // une photo prête à être montrée : chargée, décodée et déjà cadrée (pas de « pop » ni de photo qui grandit)
  function photoPrete(img){
    var url = img.currentSrc || img.src;
    var cadre = remplirPleinEcran() ? analyserBord(url).then(function(r){ if(r) img.classList.add('eb-remplir'); }) : Promise.resolve();
    var dec = img.decode ? img.decode().catch(function(){}) : new Promise(function(r){ if(img.complete) r(); else { img.onload = img.onerror = r; } });
    return Promise.all([cadre, dec]);
  }
  function remplirSiFond(){
    if(!remplirPleinEcran()) return;
    overlay.querySelectorAll('.eb-fp-left .eb-fp-slide img, .eb-fp-left .eb-fp-media > img:not(.eb-fp-poster)').forEach(function(img){
      analyserBord(img.currentSrc || img.src).then(function(r){ if(r) img.classList.add('eb-remplir'); });
    });
  }
  // Soins à teintes : dès l'ouverture, les photos de toutes les teintes sont chargées en arrière-plan
  function prechargerTeintes(data){
    var listes = [data.variantes || []];
    (data.soinsChoix || []).forEach(function(c){ listes.push(c.variantes || []); });
    listes.forEach(function(vs){ vs.forEach(function(v){ (v.photos || []).forEach(function(u){
      var src = hd(u, 1600), t = new Image(); t.decoding = 'async'; t.src = src;
      if(remplirPleinEcran()) analyserBord(src);
    }); }); });
  }
  // Changement de teinte : la nouvelle photo, déjà prête, glisse à la place de l'ancienne
  function glisserPhotos(gauche, html, sens){
    var jeton = gauche.ebJeton = (gauche.ebJeton || 0) + 1;
    var boite = document.createElement('div'); boite.innerHTML = html;
    var neuf = boite.firstElementChild;
    if(!neuf){ gauche.innerHTML = html; return; }
    var premiere = neuf.querySelector('.eb-fp-slide img, img');
    var pret = premiere ? photoPrete(premiere) : Promise.resolve();
    Promise.race([pret, new Promise(function(r){ setTimeout(r, 1500); })]).then(function(){
      if(jeton !== gauche.ebJeton) return;
      var ancien = gauche.querySelector('.eb-fp-media');
      var finir = function(){
        if(jeton !== gauche.ebJeton) return;
        if(ancien && ancien.parentNode) ancien.parentNode.removeChild(ancien);
        neuf.style.cssText = ''; gauche.style.height = '';
        demarrerDiaporama(); clearTimeout(slideTimer);   // la cliente a choisi : pas de défilement automatique
        remplirSiFond();
      };
      if(!ancien || window.matchMedia('(prefers-reduced-motion:reduce)').matches){
        gauche.innerHTML = ''; gauche.appendChild(neuf); finir(); return;
      }
      if(getComputedStyle(gauche).position === 'static') gauche.style.position = 'relative';
      gauche.style.height = gauche.offsetHeight + 'px';
      var dur = '.55s cubic-bezier(.4,0,.2,1)';
      neuf.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;transform:translateX(' + (sens * 100) + '%);transition:transform ' + dur;
      ancien.style.transition = 'transform ' + dur;
      gauche.appendChild(neuf);
      void neuf.offsetWidth;
      neuf.style.transform = 'translateX(0)';
      ancien.style.transform = 'translateX(' + (-sens * 100) + '%)';
      setTimeout(finir, 600);
    });
  }

  // ---------- Zoom des photos ----------
  function dezoomer(){
    if(overlay) overlay.querySelectorAll('.eb-fp-left img.eb-zoom').forEach(function(img){ img.classList.remove('eb-zoom'); });
  }
  function brancherZoom(){
    var x0 = 0, y0 = 0;
    var viser = function(img, x, y){
      var r = img.getBoundingClientRect();
      // la zone utile est élargie : pas besoin d'aller tout au bord (ou sous la barre de l'ordinateur) pour voir le bas ou les côtés de la photo
      var bord = function(v){ return Math.min(100, Math.max(0, (v - 0.15) / 0.7 * 100)); };
      var px = bord((x - r.left) / r.width), py = bord((y - r.top) / r.height);
      img.style.transformOrigin = px + '% ' + py + '%';
    };
    overlay.addEventListener('mousedown', function(e){ x0 = e.clientX; y0 = e.clientY; }, true);
    overlay.addEventListener('click', function(e){
      var img = e.target.closest && e.target.closest('.eb-fp-left img.eb-zoomable');
      if(!img) return;
      if(Math.abs(e.clientX - x0) > 6 || Math.abs(e.clientY - y0) > 6) return;   // c'était un glissement, pas un clic
      e.stopPropagation();
      if(img.classList.contains('eb-zoom')){ img.classList.remove('eb-zoom'); return; }
      clearTimeout(slideTimer);   // la cliente regarde de près : le diaporama s'arrête
      viser(img, e.clientX, e.clientY);
      img.classList.add('eb-zoom');
    }, true);
    // Ordinateur : une fois zoomée, la photo suit la souris
    overlay.addEventListener('mousemove', function(e){
      var img = e.target.closest && e.target.closest('.eb-fp-left img.eb-zoom');
      if(img) viser(img, e.clientX, e.clientY);
    });
  }

  function demarrerDiaporama(){
    clearTimeout(slideTimer);
    var track = overlay.querySelector('.eb-fp-slides');
    if(!track) return;
    var dots = overlay.querySelectorAll('.eb-fp-mini');
    var slides = track.querySelectorAll('.eb-fp-slide');
    var indexActuel = function(){ return Math.round(track.scrollLeft / track.clientWidth); };
    // Seule la vidéo visible joue, les autres sont en pause
    var activer = function(i){
      dots.forEach(function(d, k){ d.classList.toggle('on', k === i); });
      slides.forEach(function(sl, k){
        var v = sl.querySelector('video');
        if(!v) return;
        if(k === i){ v.muted = true; var p = v.play(); if(p && p.catch) p.catch(function(){}); }
        else { v.pause(); }
      });
    };
    var dureeEtape = function(i){
      var v = slides[i] && slides[i].querySelector('video');
      if(!v) return 3500;
      return (v.duration && isFinite(v.duration)) ? Math.min(Math.max(v.duration * 1000, 4000), 9000) : 7000;
    };
    var suivante = function(){
      var i = indexActuel(), n = slides.length;
      track.scrollTo({ left: ((i + 1) % n) * track.clientWidth, behavior: 'smooth' });
      slideTimer = setTimeout(suivante, dureeEtape((i + 1) % n));
    };
    var attente = null;
    choixManuel = false;
    var aller = function(i){
      clearTimeout(slideTimer);
      dezoomer();   // la cliente fait défiler elle-même : le défilement automatique s'arrête
      i = (i + slides.length) % slides.length;
      track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
    };
    // Le sélecteur de teinte suit la photo affichée (tant que la cliente n'a pas choisi elle-même)
    var suivreTeinte = function(i){
      if(choixManuel || !courant) return;
      var bloc = overlay.querySelector('.eb-fp-sel[data-cible="main"]');
      if(!bloc || bloc.getAttribute('data-produit') !== courant.id) return;
      var opt = bloc.querySelector('.eb-fp-sel-opt[data-photo="' + i + '"]');
      if(!opt || opt.classList.contains('active')) return;
      bloc.querySelectorAll('.eb-fp-sel-opt').forEach(function(o){ o.classList.remove('active'); });
      opt.classList.add('active');
      var bouton = overlay.querySelector('.eb-fp-main-buy');
      if(bouton) bouton.setAttribute('data-variant-id', opt.getAttribute('data-variant'));
      var apercu = bloc.querySelector('.eb-fp-sel-preview');
      var images = (courant.data && courant.data.media && courant.data.media.images) || ((window.EB_PRODUITS[courant.id] || {}).media || {}).images || [];
      var imgOpt = opt.getAttribute('data-img') || (images[i] ? hd(images[i], 400) : '');
      if(apercu && imgOpt){
        apercu.querySelector('.eb-fp-sel-thumb').src = imgOpt;
        apercu.querySelector('strong').textContent = opt.textContent;
        apercu.classList.add('on');
        apercu.classList.remove('eb-flash'); void apercu.offsetWidth; apercu.classList.add('eb-flash');
      }
    };
    dots.forEach(function(d, k){ d.addEventListener('click', function(ev){ ev.stopPropagation(); aller(k); }); });
    // Glisser : au doigt (téléphone) ou à la souris (ordinateur)
    var x0 = null, s0 = 0, t0 = 0;
    var debut = function(x){ x0 = x; s0 = track.scrollLeft; t0 = Date.now(); clearTimeout(slideTimer); };
    var fin = function(x){
      if(x0 === null) return;
      var dx = x - x0; x0 = null;
      if(Math.abs(track.scrollLeft - s0) > 8) return;          // le défilement naturel a déjà fait le travail
      if(Math.abs(dx) > 35 && Date.now() - t0 < 900) aller(indexActuel() + (dx < 0 ? 1 : -1));
    };
    track.addEventListener('touchstart', function(ev){ debut(ev.touches[0].clientX); }, { passive: true });
    track.addEventListener('touchend', function(ev){ fin(ev.changedTouches[0].clientX); }, { passive: true });
    track.addEventListener('mousedown', function(ev){ debut(ev.clientX); ev.preventDefault(); });
    window.addEventListener('mouseup', function(ev){ fin(ev.clientX); });
    track.addEventListener('scroll', function(){
      clearTimeout(attente);
      attente = setTimeout(function(){ var i = indexActuel(); activer(i); suivreTeinte(i); dezoomer(); }, 120);
    }, { passive: true });
    activer(0);
    suivreTeinte(0);
    slideTimer = setTimeout(suivante, dureeEtape(0));
  }

  // Apparition douce (une seule fois) des phrases « livraison offerte »
  function animerPhrases(){
    if(observer) observer.disconnect();
    var els = overlay.querySelectorAll('.eb-fp-ship');
    if(!('IntersectionObserver' in window)){ els.forEach(function(el){ el.classList.add('eb-in'); }); return; }
    observer = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add('eb-in'); observer.unobserve(en.target); }
      });
    }, { root: overlay, threshold: 0.6 });
    // On attend la fin du glissement du panneau, pour que l'effet soit bien visible
    setTimeout(function(){ els.forEach(function(el){ observer.observe(el); }); }, 650);
  }

  // Téléphone : la vidéo occupe tout l'écran, sauf la place exacte du titre et des actifs
  function ajusterHauteurMedia(){
    if(!overlay) return;
    var titre = overlay.querySelector('.eb-fp-title');
    var sous = overlay.querySelector('.eb-fp-sub');
    if(!titre) return;
    var reserve = 16 + titre.offsetHeight + 10 + (sous ? sous.offsetHeight : 0) + 12;
    overlay.style.setProperty('--eb-reserve', reserve + 'px');
  }
  window.addEventListener('resize', ajusterHauteurMedia);

  // Routine à deux choix : boutons du soin (ex. Lumi-Veil CC Cream ou Radiance Protect), au-dessus des teintes
  function selecteurSoinHTML(data){
    var h = '<div class="eb-fp-sel eb-fp-sel-soin"><div class="eb-fp-sel-label">' + esc(data.choixSoinLabel || 'Votre soin') + '</div><div class="eb-fp-sel-options">';
    data.soinsChoix.forEach(function(so, i){
      h += '<button type="button" class="eb-fp-soinx' + (i === (data.soinChoisi || 0) ? ' active' : '') + '" data-soin="' + i + '">' + esc(so.label).replace(/\n/g, '<br>') + '</button>';
    });
    return h + '</div></div>';
  }
  // cible : "main" (bouton de la fiche) ou "accord" (bouton de l'accord parfait)
  // produit : fiche dont on reprend les photos pour la petite photo de rappel
  function selecteurHTML(variantes, label, cible, produit, actif, surPhoto){
    actif = actif || 0;
    var longues = variantes.some(function(v){ return String(v.label).length > 16; });
    // Teintes avec une photo de texture : petites cases de texture (comme sur la page Bloom) au lieu des boutons texte
    var textures = variantes.every(function(v){ return v.texture; });
    var h = '<div class="eb-fp-sel' + (textures ? ' eb-fp-sel-tex' : '') + (surPhoto ? ' eb-fp-sel-photo' : '') + '" data-cible="' + cible + '" data-produit="' + esc(produit) + '">';
    h += '<div class="eb-fp-sel-label">' + esc(label || 'Choisissez votre teinte') + '</div>';
    h += '<div class="eb-fp-sel-options' + (longues ? ' eb-une-col' : '') + '">';
    variantes.forEach(function(v, i){
      h += '<button type="button" class="eb-fp-sel-opt' + (i === actif ? ' active' : '') + '" data-variant="' + esc(v.variantId) + '"'
        + (v.photo != null ? ' data-photo="' + esc(v.photo) + '"' : '')
        + (v.image ? ' data-img="' + esc(hd(v.image, 400)) + '"' : '')
        + (v.fiche ? ' data-cible-fiche="' + esc(v.fiche) + '"' : '')
        + (v.mention ? ' data-mention="' + esc(v.mention) + '"' : '')
        + (v.sousTitre ? ' data-sous="' + esc(v.sousTitre) + '"' : '')
        + (v.etape ? ' data-etape="' + esc(v.etape) + '"' : '') + '>'
        + (textures ? '<span class="eb-fp-sel-pastille" style="background-image:url(\'' + esc(v.texture) + '\')"></span><span class="eb-fp-sel-nom">' + esc(v.label) + '</span>' : esc(v.label))
        + '</button>';
    });
    h += '</div>';
    // teintes choisies sur la photo : seul le nom de la teinte reste visible, juste au-dessus du bouton
    if(surPhoto) h += '<p class="eb-fp-sel-teinte">Teinte ' + esc(variantes[actif].label) + '</p>';
    if(!textures && variantes.some(function(v){ return v.photo != null || v.image; })){
      h += '<div class="eb-fp-sel-preview"><img class="eb-fp-sel-thumb" alt=""><div class="eb-fp-sel-caption">Votre choix<strong></strong></div></div>';
    }
    return h + '</div>';
  }

  // Coffret : « Au lieu de X € pour les soins achetés séparément » (même phrase et même seuil que les cartes des routines).
  // Le total est recalculé à partir des prix des soins du coffret : il suit tout seul un changement de prix.
  // Ce prix barré reste visuel : les données lues par Google ne gardent que le vrai prix du coffret.
  var ECONOMIE_MINI = 3;
  function nombrePrix(p){ return parseFloat(String(p || '').replace(/[^0-9,\.]/g, '').replace(',', '.')) || 0; }
  function prixSepares(data){
    if(!data || !data.coffret || !data.routine || !data.routine.soins) return '';
    var P = window.EB_PRODUITS || {}, somme = 0, complet = true;
    data.routine.soins.forEach(function(s){ if(P[s] && nombrePrix(P[s].prix)) somme += nombrePrix(P[s].prix); else complet = false; });
    if(!complet || somme - nombrePrix(data.prix) < ECONOMIE_MINI) return '';
    return '<span class="eb-fp-eco">Au lieu de <s class="eb-fp-barre">' + somme.toFixed(2).replace('.', ',') + ' €</s> pour les soins achetés séparément</span>';
  }

  // prixAvant (promotion datée en cours, ex. Black Week) : prix normal barré devant le prix promo
  // « Les actifs » d'un soin (mini-vignettes) : data.actifsCles = [{ nom, titre, texte, photo }]  (data.actifs reste la petite ligne des patchs)
  function actifsHTML(data){
    var A = data.actifsCles; if(!A || !A.length) return '';
    var bal = /balance/i.test(window.location.hostname) || data.gamme === 'balance';
    return '<div class="eb-fp-act' + (bal ? ' eb-fp-act-bal' : '') + '"><p class="eb-fp-act-t">Les actifs</p><div class="eb-fp-act-r">'
      + A.map(function(a){ return '<button type="button" class="eb-fp-ai" aria-expanded="false"><img src="' + esc(a.photo) + '" alt="' + esc(a.nom) + ', actif du soin ' + esc(data.nom) + '" loading="lazy" decoding="async"><span class="eb-fp-an">' + esc(a.nom) + '</span><span class="eb-fp-ad" data-titre="' + esc(a.titre) + '">' + esc(a.texte) + '</span></button>'; }).join('')
      + '</div><div class="eb-fp-apan" role="region" aria-live="polite"><button type="button" class="eb-fp-apan-x" aria-label="Fermer">×</button><div class="eb-fp-apan-h"><b></b><em></em></div><p></p></div></div>';
  }
  function actifMontrer(bloc, i){
    var boutons = bloc.querySelectorAll('.eb-fp-ai'), pan = bloc.querySelector('.eb-fp-apan');
    boutons.forEach(function(b, n){ b.classList.toggle('on', n === i); b.setAttribute('aria-expanded', n === i ? 'true' : 'false'); });
    document.body.classList.toggle('eb-act-ouvert', i >= 0);
    if(i < 0){ pan.classList.remove('on'); return; }
    var b = boutons[i], d = b.querySelector('.eb-fp-ad');
    pan.querySelector('b').textContent = b.querySelector('.eb-fp-an').textContent;
    pan.querySelector('em').textContent = d.getAttribute('data-titre') || '';
    pan.querySelector('p').textContent = d.textContent;
    pan.scrollTop = 0; pan.classList.add('on');
  }
  document.addEventListener('click', function(e){
    var x = e.target.closest && e.target.closest('.eb-fp-apan-x');
    if(x){ actifMontrer(x.closest('.eb-fp-act'), -1); return; }
    var b = e.target.closest && e.target.closest('.eb-fp-ai'); if(!b) return;
    var bloc = b.closest('.eb-fp-act'), liste = [].slice.call(bloc.querySelectorAll('.eb-fp-ai'));
    actifMontrer(bloc, b.classList.contains('on') ? -1 : liste.indexOf(b));
  });

  document.addEventListener('click', function(e){
    var btn = e.target.closest && e.target.closest('.eb-fp-duo-buy'); if(!btn || !window.ebCartAddItem || btn.disabled) return;
    var ids = (btn.getAttribute('data-variant-ids') || '').split(',').filter(Boolean), avant = btn.innerHTML;
    btn.disabled = true;
    ids.reduce(function(p, id){ return p.then(function(){ return window.ebCartAddItem(id, 1); }); }, Promise.resolve()).then(function(){
      var prix = btn.querySelector('.eb-produit-add-price');
      btn.innerHTML = 'AJOUTÉS ✓ ' + (prix ? prix.outerHTML : '');
      setTimeout(function(){ btn.innerHTML = avant; btn.disabled = false; }, 1500);
    }, function(){ btn.disabled = false; });
  });

  function boutonAchat(variantId, prix, extraClass, prixAvant){
    return '<button type="button" class="eb-fp-buy eb-cart-add-btn' + (extraClass ? ' ' + extraClass : '') + '" data-variant-id="' + esc(variantId) + '">'
      + 'Ajouter au panier' + (prix ? ' <span class="eb-produit-add-price">— ' + (prixAvant ? '<s class="eb-fp-avant">' + esc(prixAvant) + '</s> ' : '') + esc(prix) + '</span>' : '') + '</button>';
  }

  // Barre « Ajouter au panier » (téléphone et ordinateur) : nom du soin + prix à gauche, bouton à droite ;
  // elle reste en bas de l'écran jusqu'à la fin de la fiche (accord parfait compris), et ne se cache que lorsque le vrai bouton est visible.
  // Un toucher ajoute la version choisie (teinte comprise), comme le vrai bouton.
  var suit = null, suitRaf = 0, suitFini = false;   // suitFini : soin ajouté avec la barre → elle ne revient plus sur cette fiche
  function majSuit(){
    suitRaf = 0;
    if(!suit) return;
    var main = overlay && overlay.classList.contains('open') && overlay.querySelector('.eb-fp-main-buy');
    var montrer = false;
    if(main && courant && !suitFini){
      var r = main.getBoundingClientRect();
      montrer = r.bottom < 0 || r.top > window.innerHeight;
      if(montrer){
        var d = window.EB_PRODUITS[courant.id] || {};
        var prix = main.querySelector('.eb-produit-add-price');
        suit.querySelector('.eb-fp-suit-nom').textContent = d.nom || '';
        suit.querySelector('.eb-fp-suit-prix').innerHTML = prix ? prix.innerHTML.replace(/^\s*—\s*/, '') : '';
      }
    }
    suit.classList.toggle('on', montrer);
  }
  function barreSuivante(){
    if(!suit){
      suit = document.createElement('div');
      suit.className = 'eb-fp-suit';
      suit.innerHTML = '<div class="eb-fp-suit-t"><span class="eb-fp-suit-nom"></span><span class="eb-fp-suit-prix"></span></div><button type="button" class="eb-fp-suit-b">Ajouter au panier</button>';
      suit.querySelector('button').addEventListener('click', function(){ var main = overlay.querySelector('.eb-fp-main-buy'); if(main){ main.click(); suitFini = true; majSuit(); } });
      document.body.appendChild(suit);
      overlay.addEventListener('scroll', function(){ if(!suitRaf) suitRaf = requestAnimationFrame(majSuit); }, { passive: true });
      window.addEventListener('resize', function(){ if(!suitRaf) suitRaf = requestAnimationFrame(majSuit); });
    }
    suitFini = false;   // nouvelle fiche ouverte : la barre peut revenir
    majSuit();
  }

  // ctx.routine : identifiant de la routine depuis laquelle le soin est consulté
  function ebFicheOpen(id, ctx){
    if(coffretTermine(id)) return;
    document.body.classList.remove('eb-act-ouvert');
    var data = window.EB_PRODUITS && window.EB_PRODUITS[id];
    if(!data){ console.error('ELKHA.B fiche — produit inconnu :', id); return; }
    ctx = ctx || {};
    build();
    courant = { id: id, ctx: ctx };
    seoAppliquer(id, data);
    var routineParente = ctx.routine && window.EB_PRODUITS[ctx.routine];
    charger(REVIEWS_ENGINE, function(){ return typeof window.ebRenderReviews === 'function'; });
    if(data.inci) charger(INCI_DATA, function(){ return typeof INCI_DETAILS !== 'undefined'; });

    // Routine à deux choix (soin, puis teinte) : la liste des teintes est celle du soin choisi (le 1er à l'ouverture)
    if(data.soinsChoix && data.soinsChoix.length){
      data.soinChoisi = 0;
      data.variantes = data.soinsChoix[0].variantes;
      data.teinteDepart = data.soinsChoix[0].teinteDepart || 0;
    }
    var dep = (data.variantes && data.variantes[data.teinteDepart]) ? data.teinteDepart : 0;   // teinte affichée à l'ouverture
    if(ctx.teinte && data.variantes){   // teinte déjà choisie par la cliente (ex. sur la page Bloom)
      data.variantes.forEach(function(v, k){ if(v.label === ctx.teinte) dep = k; });
    }
    var h = '<div class="eb-fp-wrap' + (window.EB_MEDIA_PLEIN ? ' eb-fp-plein' : '') + '"><div class="eb-fp-left">' + (routineParente ? mediaHTML(mediaTeinte(data, dep), data.nom) : mediaAvecTeintes(id, data, dep)) + '</div><div class="eb-fp-right"><div class="eb-fp-content">';

    // En-tête : titre, actifs, détails, petite note
    h += '<div class="eb-fp-head">';
    h += '<h1 class="eb-fp-title">' + esc(data.nom) + '</h1>';
    var sousDepart = (data.variantes && data.variantes[dep] && data.variantes[dep].sousTitre) || data.sousTitre;   // routine à choix : sous-titre de la version choisie
    if(sousDepart) h += '<p class="eb-fp-sub">' + esc(sousDepart).replace(/\n/g, '<br>') + '</p>';   // \n = retour à la ligne (type de soin, puis actifs)
    if(data.actifs) h += '<p class="eb-fp-actifs">' + esc(data.actifs) + '</p>';
    if(data.details && data.details.length){
      var lignes = Array.isArray(data.details[0]) ? data.details : [data.details];
      lignes.forEach(function(l){ h += '<p class="eb-fp-details">' + l.map(esc).join(' · ') + '</p>'; });
    }
    if(data.note) h += '<p class="eb-fp-note">' + esc(data.note) + '</p>';
    h += '</div>';

    h += actifsHTML(data);
    var variantes = data.variantes || [];
    if(routineParente){
      // Soin consulté depuis une routine : prix seul, l'achat se fait dans la routine
      if(data.prix) h += '<div class="eb-fp-price-only">' + esc(data.prix) + '</div>';
      h += '<p class="eb-fp-inclus">Inclus dans votre ' + esc(routineParente.nom) + '</p>';
    } else {
      // Sélecteur de variantes (teintes, formules…)
      if(data.soinsChoix && data.soinsChoix.length) h += selecteurSoinHTML(data);
      if(variantes.length) h += selecteurHTML(variantes, data.choixLabel, 'main', data.photosTeintes || id, dep, teintesSurPhoto(id, data));
      // Achat
      var idAchat = variantes.length ? variantes[dep].variantId : data.variantId;
      if(idAchat){
        h += boutonAchat(idAchat, data.prix, 'eb-fp-main-buy', data.prixAvant);
        // petite ligne sous le bouton : « mention » de la version choisie, sinon le rappel de livraison
        // (pendant une promotion datée, la phrase de la promo remplace « Au lieu de … achetés séparément » : un seul prix barré)
        var avantLivraison = data.prixAvant ? '<span class="eb-fp-eco eb-fp-bw">' + esc((data.promo && data.promo.texte) || '') + '</span>' : prixSepares(data);
        h += '<p class="eb-fp-ship">' + (variantes.length && variantes[dep].mention ? esc(variantes[dep].mention) : avantLivraison + (ebLivraisonOfferte() ? 'Livraison offerte' : 'Livraison offerte dès 65\u00a0€')) + '</p>';
        h += '<p class="eb-fp-rass">Expédié sous 48 h · Paiement sécurisé</p>';
        h += clipsHTML(id);
      }
    }

    // Routine : présentation, soins inclus, rituel, conclusion
    var r = data.routine;
    var hAvant = h; h = '';
    if(r){
      if(r.intro){
        h += '<div class="eb-fp-intro">';
        String(r.intro).split('\n').forEach(function(p){ if(p.trim()) h += '<p>' + esc(p) + '</p>'; });
        h += '</div>';
      }
      var soins = (r.soins || []).filter(function(sid){ return window.EB_PRODUITS[sid]; });
      if(soins.length){
        h += '<h3 class="eb-fp-h3">' + esc(r.titreSoins || 'Votre routine') + '</h3>';
        h += '<div class="eb-fp-soins" style="grid-template-columns:repeat(' + Math.min(soins.length, 3) + ',1fr)">';
        // tous les soins connus à leur taille réelle ? on les montre à la même échelle, sur la même ligne
        var reel = soins.every(function(sid){ return ECHELLE[sid]; });
        var hmax = reel ? Math.max.apply(null, soins.map(function(sid){ return ECHELLE[sid][0]; })) : 0;
        soins.forEach(function(sid, k){
          var sp = window.EB_PRODUITS[sid], m = sp.media || {};
          var img = m.accord || m.miniature || (m.images && m.images[0]) || m.image || '';   // Balance : flacon bien cadré (bien visible)
          var ech = reel ? ' style="--eb-h:' + (ECHELLE[sid][0] / hmax).toFixed(3) + '"' : '';
          if(reel) img = photoCadree(ECHELLE[sid][1]);
          h += '<button type="button" class="eb-fp-soin"' + (r.soinSelonChoix === k ? ' data-selon-choix="1"' : '') + ' data-fiche="' + esc(sid) + '" data-depuis-routine="' + esc(id) + '">';
          h += '<span class="eb-fp-soin-img' + (reel ? ' eb-fp-soin-reel' : (m.accord ? ' eb-fp-soin-flacon' : '')) + '"' + ech + '>' + (img ? '<img src="' + esc(hd(img, 600)) + '" alt="' + esc(sp.nom) + '" loading="lazy">' : '') + '</span>';
          h += '<span class="eb-fp-soin-name">' + esc(sp.nom) + '</span><span class="eb-fp-soin-voir">Voir la fiche</span></button>';
        });
        h += '</div>';
      }
      if(r.etapes && r.etapes.length){
        h += '<h3 class="eb-fp-h3">Le rituel</h3>';
        var momentEnCours = null;
        var v0 = (data.variantes || [])[0] || {};
        r.etapes.forEach(function(et, i){
          // étape « selonChoix » : le soin et le texte suivent la version choisie (ex. le nettoyant de la Routine Éclat)
          if(et.selonChoix && v0.fiche && window.EB_PRODUITS[v0.fiche]) et = { moment: et.moment, soin: v0.fiche, texte: v0.etape || et.texte, choix: true };
          var sp = et.soin && window.EB_PRODUITS[et.soin];
          var mo = et.moment || r.moment || '';
          if(i === 0 || mo !== momentEnCours){
            if(i > 0) h += '</ol>';
            if(mo) h += '<p class="eb-fp-moment"' + (i > 0 ? ' style="margin-top:26px"' : '') + '>' + esc(mo) + '</p>';
            h += '<ol class="eb-fp-etapes">';
            momentEnCours = mo;
          }
          h += '<li class="eb-fp-etape"><span class="eb-fp-etape-num">' + (i < 9 ? '0' : '') + (i + 1) + '</span><div>';
          if(et.titre || sp){
            var titreEt = esc(et.titre || sp.nom);
            // Dans une routine, les soins du rituel ne sont pas cliquables (ils sont déjà présentés au-dessus)
            var estRoutine = r.soins && r.soins.length;
            if(sp && et.soin !== id && !routineParente && !estRoutine){
              h += '<button type="button" class="eb-fp-etape-soin eb-fp-etape-lien" data-fiche="' + esc(et.soin) + '">' + titreEt + '</button>';
            } else {
              h += '<span class="eb-fp-etape-soin' + (et.choix ? ' eb-fp-choix-nom' : '') + '">' + titreEt + '</span>';
            }
          }
          h += '<div class="eb-fp-etape-txt' + (et.choix ? ' eb-fp-choix-txt' : '') + '">' + esc(et.texte) + '</div></div></li>';
        });
        h += '</ol>';
      }
      if(r.conclusion){
        var cc = String(r.conclusion).split('\n');
        h += '<p class="eb-fp-conclusion"><em>' + esc(cc[0]) + '</em>' + (cc.length > 1 ? '<br><strong>' + esc(cc.slice(1).join(' ')) + '</strong>' : '') + '</p>';
      }
    }

    var hRituel = h; h = hAvant;
    // Routine (soins en vignettes) : le rituel avant l'accordéon. Soin seul : le rituel après l'accordéon.
    var rituelApres = r && !(r.soins && r.soins.length);
    if(!rituelApres) h += hRituel;

    // Accordéon (+ composition en dernier)
    var sections = (data.sections || []).slice();
    h += sections.length || data.inci ? '<div class="eb-fp-acc">' : '<div>';
    if(data.inci) sections.push({ titre: 'Composition', inci: data.inci });
    sections.forEach(function(s, i){
      h += '<div class="eb-fp-acc-item' + (i === 0 ? ' open' : '') + '"' + (s.inci ? ' data-inci="' + esc(s.inci) + '"' : '') + '>';
      h += '<button type="button" class="eb-fp-acc-head"><h4>' + esc(s.titre) + '</h4><span class="eb-fp-acc-icon">+</span></button>';
      h += '<div class="eb-fp-acc-body"><div class="eb-fp-acc-inner">';
      if(s.texte){ String(s.texte).split('\n').forEach(function(p){ if(p.trim()) h += '<p>' + esc(p) + '</p>'; }); }
      if(s.liste){ h += '<ul>'; s.liste.forEach(function(li){ h += '<li>' + esc(li) + '</li>'; }); h += '</ul>'; }
      if(s.inci){ h += '<p>Chargement de la composition…</p>'; }
      h += '</div></div></div>';
    });
    h += '</div>';

    if(rituelApres) h += hRituel;

    // Vos expériences
    if(data.avis){
      var avisDoux = !!window.EB_AVIS_DEGRADE;   // nouvelle DA des avis (sites de test Bloom et Balance)
      var avisBalance = /balance/i.test(window.location.hostname) || data.gamme === 'balance';
      h += '<div class="eb-fp-exp' + (avisDoux ? ' eb-fp-degrade eb-fp-doux ' + (avisBalance ? 'eb-fp-balance' : 'eb-fp-bloomv') : '') + '">'
        + (avisDoux ? '<div class="eb-sceau"><svg class="eb-griffe" viewBox="18 7 72 90" aria-hidden="true"><g fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width="5" stroke-linejoin="miter"><rect x="48" y="10" width="7" height="84"/><rect x="21" y="10" width="27" height="2.4"/><rect x="28" y="49.12" width="20" height="2.4"/><rect x="21" y="91.60" width="27" height="2.4"/><path d="M55 10H65A16.5 20.16 0 0 1 65 50.32H55ZM55 12.4H64.5A10.8 18.36 0 0 1 64.5 49.12H55Z"/><path d="M55 50.32H68A19 21.84 0 0 1 68 94H55ZM55 51.52H67.5A12.6 20.04 0 0 1 67.5 91.60H55Z"/></g></svg></div><p class="eb-fp-exp-k">La parole aux B.</p>' : '')
        + '<h2 class="eb-fp-h2">Vos expériences</h2>' + (avisDoux ? '<div class="eb-fp-exp-filet"></div>' : '');
      h += '<div class="eb-reviews" data-produit="' + esc(data.avis) + '"><div class="eb-review-status">Chargement des avis…</div></div>';
      h += '<button type="button" class="eb-fp-avis" data-avis="' + esc(data.avis) + '">Laisser un avis</button></div>';
    }

    // Pour aller plus loin — L'accord parfait
    var a = routineParente ? null : data.accord;
    if(a && a.soins){
      // Accord parfait « en duo » : une photo des deux soins, un bouton « Découvrir » pour chacun, un seul bouton pour les ajouter ensemble
      h += '<hr class="eb-fp-sep">';
      h += '<p class="eb-fp-kicker">Pour aller plus loin</p>';
      h += '<h2 class="eb-fp-h2" style="margin-top:6px">L\'accord parfait</h2>';
      if(a.image) h += '<img class="eb-fp-accord-img" src="' + esc(a.image) + '" alt="' + esc(a.nom || '') + '">';
      if(a.nom) h += '<p class="eb-fp-accord-nom">' + esc(a.nom) + '</p>';
      if(a.sousTitre) h += '<p class="eb-fp-accord-sous">' + esc(a.sousTitre).replace(/\n/g, '<br>') + '</p>';
      if(a.texte){
        var parasD = String(a.texte).split('\n').filter(function(p){ return p.trim(); });
        h += '<div class="eb-fp-accord-text eb-clamp' + (parasD.length === 1 ? ' eb-un' : '') + '">';
        parasD.forEach(function(p, i){ h += '<p' + (i > 0 ? ' class="eb-suite"' : '') + '>' + esc(p) + '</p>'; });
        h += '</div>';
        if(parasD.length > 1) h += '<button type="button" class="eb-fp-more">Voir plus</button>';
      }
      // même bouton « Découvrir » que sur les autres fiches : il ouvre le premier soin du duo (dont l'accord parfait mène au second)
      if(window.EB_PRODUITS[a.soins[0]]) h += '<div class="eb-fp-center"><button type="button" class="eb-fp-pill" data-fiche="' + esc(a.soins[0]) + '">Découvrir</button></div>';
      var ids = a.soins.map(function(id){ var f = window.EB_PRODUITS[id]; return f && f.variantId; }).filter(Boolean);
      if(ids.length === a.soins.length){
        h += '<button type="button" class="eb-fp-buy eb-fp-accord-buy eb-fp-duo-buy" data-variant-ids="' + esc(ids.join(',')) + '">Ajouter les deux au panier' + (a.prix ? ' <span class="eb-produit-add-price">— ' + esc(a.prix) + '</span>' : '') + '</button>';
        h += '<p class="eb-fp-ship">Complétez votre rituel ' + (data.gamme === 'balance' ? 'Balance' : 'Bloom') + (ebLivraisonOfferte() ? ', la livraison vous est offerte' : ', livraison offerte dès 65\u00a0€') + '</p>';
      }
    } else if(a){
      h += '<hr class="eb-fp-sep">';
      h += '<p class="eb-fp-kicker">Pour aller plus loin</p>';
      h += '<h2 class="eb-fp-h2" style="margin-top:6px">L\'accord parfait</h2>';
      var ficheA = a.fiche && window.EB_PRODUITS[a.fiche];
      var mA = (ficheA && ficheA.media) || {};
      var imgA = a.image || mA.accord || mA.miniature || (mA.images && mA.images[0]) || mA.image;
      var cadreA = (!a.image && mA.accord) ? ' eb-fp-accord-flacon' : '';   // photo du flacon cadrée serré (Balance)
      if(imgA) h += '<img class="eb-fp-accord-img' + cadreA + '" src="' + esc(hd(imgA, 1600)) + '" alt="' + esc(a.nom || '') + '">';
      var nomA = (ficheA && !a.image) ? ficheA.nom : a.nom;
      var sousA = a.sousTitre || (ficheA && !a.image ? ficheA.sousTitre : '');
      if(nomA) h += '<p class="eb-fp-accord-nom">' + esc(nomA) + '</p>';
      if(sousA) h += '<p class="eb-fp-accord-sous">' + esc(sousA).replace(/\n/g, '<br>') + '</p>';
      if(a.texte){
        var paras = String(a.texte).split('\n').filter(function(p){ return p.trim(); });
        // Plusieurs paragraphes : le premier en entier, la suite derrière « Voir plus »
        // Un seul long paragraphe : 4 lignes complètes, terminées par « … »
        h += '<div class="eb-fp-accord-text eb-clamp' + (paras.length === 1 ? ' eb-un' : '') + '">';
        paras.forEach(function(p, i){ h += '<p' + (i > 0 ? ' class="eb-suite"' : '') + '>' + esc(p) + '</p>'; });
        h += '</div>';
        if(paras.length > 1 || String(paras[0] || '').length > 220) h += '<button type="button" class="eb-fp-more">Voir plus</button>';
      }
      if(a.fiche){
        if(window.EB_PRODUITS[a.fiche]){
          h += '<div class="eb-fp-center"><button type="button" class="eb-fp-pill" data-fiche="' + esc(a.fiche) + '">Découvrir</button></div>';
        } else {
          h += '<div class="eb-fp-center"><a class="eb-fp-pill" style="text-decoration:none" href="https://bloom.elkhab.com/?fiche=' + esc(a.fiche) + '">Découvrir</a></div>';
        }
      }
      var ficheAccord = a.fiche && window.EB_PRODUITS[a.fiche];
      var variantesAccord = a.variantes || (ficheAccord && ficheAccord.variantes) || [];
      if(variantesAccord.length){
        h += '<div style="margin-top:28px">' + selecteurHTML(variantesAccord, a.choixLabel || (ficheAccord && ficheAccord.choixLabel), 'accord', a.fiche) + '</div>';
      }
      var idAccord = variantesAccord.length ? variantesAccord[0].variantId : a.variantId;
      if(idAccord){
        h += boutonAchat(idAccord, a.prix || (ficheAccord && ficheAccord.prix), 'eb-fp-accord-buy');
        h += '<p class="eb-fp-ship">Complétez votre rituel ' + (data.gamme === 'balance' ? 'Balance' : 'Bloom') + (ebLivraisonOfferte() ? ', la livraison vous est offerte' : ', livraison offerte dès 65\u00a0€') + '</p>';
      }
    }

    h += '</div></div></div>';

    overlay.innerHTML = h;
    overlay._ebMedia = data.media || {};
    overlay.scrollTop = 0;

    ajusterHauteurMedia();

    var v = overlay.querySelector('video');
    if(v){
      var boite = v.parentElement;
      var montrer = function(){ if(v.currentTime > 0.05){ boite.classList.add('eb-play'); v.removeEventListener('timeupdate', montrer); } };
      v.addEventListener('timeupdate', montrer);
      v.muted = true; var p = v.play(); if(p && p.catch) p.catch(function(){});
    }
    demarrerDiaporama();
    remplirSiFond();
    prechargerTeintes(data);
    barreSuivante();
    animerPhrases();

    requestAnimationFrame(function(){ overlay.classList.add('open'); });
    closeBtn.classList.add('visible');
    // Fiche ouverte depuis un autre panneau (ex. diagnostic) : « ← Retour au diagnostic » sur la première fiche
    var externe = !pile.length && window.EB_FICHE_RETOUR;
    backBtn.classList.toggle('visible', pile.length > 0 || !!externe);
    // Libellé : « Retour à la routine » quand la fiche précédente est une routine
    var precedente = pile.length ? window.EB_PRODUITS[pile[pile.length - 1].id] : null;
    var versRoutine = precedente && precedente.routine && precedente.routine.soins && precedente.routine.soins.length;
    backBtn.innerHTML = externe ? '&larr; ' + externe.label : (versRoutine ? '&larr; Retour &agrave; la routine' : '&larr; Retour');
    if(document.getElementById('ebCartPanel')){ cartBtn.classList.add('visible'); majCompteur(); }
    document.documentElement.style.overflow = 'hidden';
  }

  // Revient à la fiche précédente (routine, ou fiche d'origine d'un « Découvrir »)
  function ebFicheRetour(){
    var prec = pile.pop();
    if(prec) ebFicheOpen(prec.id, prec.ctx);
    else if(window.EB_FICHE_RETOUR) ebFicheClose();   // le panneau d'origine (diagnostic) se rouvre tout seul
  }

  function ebFicheClose(){
    clipFermer();
    document.body.classList.remove('eb-act-ouvert');
    if(!overlay) return;
    pile = []; courant = null;
    seoRetablir();
    backBtn.classList.remove('visible');
    overlay.classList.remove('open');
    closeBtn.classList.remove('visible');
    cartBtn.classList.remove('visible');
    document.documentElement.style.overflow = '';
    if(suit) suit.classList.remove('on');
    clearTimeout(slideTimer);
    overlay.querySelectorAll('video').forEach(function(v){ v.pause(); });
  }

  window.ebFicheOpen = ebFicheOpen;
  window.ebFicheClose = ebFicheClose;

  // Déclencheurs : lien « #fiche-identifiant » (ex. image Carrd) ou élément data-fiche="identifiant"
  // Écoute sur window, en premier, pour passer avant tout autre code de la page
  window.addEventListener('click', function(e){
    var el = e.target.closest('[data-fiche], a[href*="#fiche-"]');
    if(!el) return;
    var id = el.getAttribute('data-fiche');
    if(!id){
      var href = el.getAttribute('href') || '';
      id = href.split('#fiche-')[1];
    }
    if(!id || !(window.EB_PRODUITS && window.EB_PRODUITS[id])) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    // Ouverte depuis une autre fiche : on garde la précédente pour le bouton « Retour »
    var dejaOuverte = overlay && overlay.classList.contains('open') && courant;
    if(dejaOuverte) pile.push(courant); else pile = [];
    var depuis = el.getAttribute('data-depuis-routine'), ctx = {};
    if(depuis) ctx.routine = depuis;
    if(el.getAttribute('data-teinte-nom')) ctx.teinte = el.getAttribute('data-teinte-nom');
    ebFicheOpen(id, ctx);
  }, true);

  // Ouverture directe par l'adresse : ?fiche=radiance-serum
  var params = new URLSearchParams(window.location.search);
  var fiche = params.get('fiche');
  if(fiche){
    try {
      // une fiche « Google » garde son adresse ; les autres l'effacent comme avant
      if(!SEO[fiche]){ var u = new URL(window.location.href); u.searchParams.delete('fiche');
      history.replaceState(history.state, '', u.pathname + u.search + u.hash); }
    } catch(err){}
    var ouvrir = function(){ setTimeout(function(){ ebFicheOpen(fiche); }, 300); };
    if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ouvrir); else ouvrir();
  }
})();
