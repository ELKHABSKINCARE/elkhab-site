/* © 2026 ELKHA.B — Tous droits réservés. Reproduction interdite. */
(function(){
  // ==========================================================================
  // ELKHA.B — Avis clientes des fiches (section « Vos expériences »)
  // Les avis viennent de Judge.me (appli d'avis de la boutique Shopify) :
  // demandes d'avis envoyées après chaque commande + bouton « Laisser un avis » du site.
  // Lecture avec le jeton PUBLIC de Judge.me (lecture seule, prévu pour être dans une page).
  // ==========================================================================
  var JUDGEME = 'https://judge.me/api/v1/widgets/product_review';
  var JUDGEME_TOKEN = '-VkYlsX3rxyFcQpINRq-Lm_31J4';
  var BOUTIQUE = 'fyjy1d-t8.myshopify.com';
  // Pour retrouver le produit Shopify d'une fiche (Judge.me range les avis par produit Shopify)
  var STOREFRONT = 'https://' + BOUTIQUE + '/api/2026-07/graphql.json';
  var STOREFRONT_TOKEN = '78021f0e69392d2d49e8daf26f8730af';
  var MENTION = 'Avis collectés et vérifiés par Judge.me après chaque commande';

  var styleTag = document.createElement('style');
  styleTag.textContent =
    ".eb-reviews{font-family:'Montserrat',sans-serif !important;margin:10px auto 0 !important;padding:0 24px !important;max-width:560px !important;width:auto !important;box-sizing:border-box !important;color:#fff !important;text-align:left !important}" +
    ".eb-reviews .eb-review,.eb-reviews .eb-review-status{padding-left:0 !important;padding-right:0 !important}" +
    ".eb-reviews *{text-align:left !important}" +
    ".eb-review{padding:16px 0;border-bottom:1px solid rgba(255,255,255,.18)}" +
    ".eb-review-stars{color:#fff !important;font-size:19px !important;letter-spacing:3px;line-height:1.2;margin-bottom:8px}" +
    ".eb-review-meta{font-size:11.5px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:#fff !important;opacity:.6;margin-bottom:8px}" +
    ".eb-review-text{font-size:13.5px;line-height:1.7;color:#fff !important;opacity:.9}" +
    ".eb-review-text b{font-weight:600}" +
    // ambassadrices : « Ambassadrice ELKHA.B · soin offert · @pseudo »
    ".eb-review-ambassadrice{font-size:10.5px !important;font-weight:300 !important;font-style:italic;letter-spacing:.02em;opacity:.75;margin:6px 0 0}" +
    ".eb-review-ambassadrice a{color:inherit !important;text-decoration:underline;text-underline-offset:2px}" +
    ".eb-review-sep{border:0;border-top:1px solid rgba(255,255,255,.3);width:56px;margin:14px 0 18px}" +
    ".eb-review-autres-k{font-size:10px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:#fff !important;margin:0 0 6px}" +
    "a.eb-review-soin{display:inline-block;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px;cursor:pointer}" +
    ".eb-review-bascule{display:block;margin:14px 0 0;padding:0;border:0;background:none;font-family:'Montserrat',sans-serif;font-size:12px;color:#fff;text-decoration:underline;text-underline-offset:3px;cursor:pointer}" +
    // fiches à la nouvelle DA (fond clair) : petit trait aux couleurs de la gamme, titre en capitales, lien de bascule
    ".eb-fp-exp.eb-fp-doux .eb-review-sep{border:0;height:2px;width:56px;margin:18px 0 22px;background:var(--filet,#c9c3b6)}" +
    ".eb-fp-exp.eb-fp-doux .eb-review-autres-k{font-size:10px !important;letter-spacing:.26em !important;color:#3a3a3a !important;margin:0 0 6px !important}" +
    ".eb-fp-exp.eb-fp-doux .eb-review-bascule{margin:16px 0 0 !important;font-size:12px !important;color:#111 !important;text-decoration-color:rgba(0,0,0,.35)}" +
    ".eb-fp-exp.eb-fp-doux a.eb-review-soin{text-decoration-color:rgba(0,0,0,.3)}" +
    ".eb-review-maison{font-size:13px;line-height:1.7;color:#fff !important;opacity:.85;font-style:italic;padding:12px 0 4px}" +
    ".eb-review-soin{font-size:10px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#fff !important;opacity:.7;margin-bottom:6px}" +
    ".eb-review-status{font-size:13px;color:#fff !important;opacity:.6;font-style:italic;padding:12px 0}" +
    // étoiles + « N avis » sous le nom du soin dans la fiche
    ".eb-fp-etoiles{display:flex !important;align-items:center;justify-content:center;gap:2px;margin:0 0 10px;text-decoration:none !important;color:#2b1b17 !important;cursor:pointer}" +
    ".eb-fp-etoiles svg{width:13px;height:13px;fill:#2b1b17;display:block}" +
    ".eb-fp-etoiles svg.vide{opacity:.25}" +
    ".eb-fp-etoiles span{font-family:'Montserrat',sans-serif;font-size:10.5px;letter-spacing:.02em;margin-left:6px;text-decoration:underline;text-underline-offset:2px}" +
    // petite mention sous le bouton « Laisser un avis »
    ".eb-avis-mention{font-family:'Montserrat',sans-serif;font-size:10.5px;font-weight:300;font-style:italic;line-height:1.6;letter-spacing:.02em;color:#9a968f;text-align:center;margin:14px auto 0;max-width:320px}";
  document.head.appendChild(styleTag);

  function starsHTML(note){
    var n = Math.round(parseFloat(note)) || 0, s = '';
    for(var i = 1; i <= 5; i++){ s += i <= n ? '★' : '☆'; }
    return s;
  }
  function escapeHTML(str){
    var div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }
  // « 2026-11-10 10:41:19 UTC » → « 10 novembre 2026 »
  function formatDate(t){
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(t || ''));
    if(!m) return '';
    var mois = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
    return parseInt(m[3], 10) + ' ' + mois[parseInt(m[2], 10) - 1] + ' ' + m[1];
  }
  function memo(cle, valeur){
    try {
      if(valeur === undefined) return sessionStorage.getItem(cle);
      sessionStorage.setItem(cle, valeur);
    } catch(e){ return null; }
  }

  // Fiche → produit Shopify : la variante de la fiche donne le numéro du produit (gardé pour la visite)
  var produitsEnCours = {};
  function produitShopify(nomAvis){
    if(produitsEnCours[nomAvis]) return produitsEnCours[nomAvis];
    var P = window.EB_PRODUITS || {}, variante = '';
    for(var k in P){
      var p = P[k];
      if(p && p.avis === nomAvis){ variante = p.variantId || (p.variantes && p.variantes[0] && p.variantes[0].variantId) || ''; if(variante) break; }
    }
    if(!variante) return Promise.resolve('');
    var cle = 'eb-produit-' + variante, connu = memo(cle);
    if(connu) return Promise.resolve(connu);
    produitsEnCours[nomAvis] = fetch(STOREFRONT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN },
      body: JSON.stringify({ query: '{node(id:"gid://shopify/ProductVariant/' + variante + '"){... on ProductVariant{product{id}}}}' })
    }).then(function(r){ return r.json(); }).then(function(j){
      var id = String((((j || {}).data || {}).node || {}).product ? j.data.node.product.id : '').split('/').pop();
      if(id) memo(cle, id);
      return id;
    }).catch(function(){ produitsEnCours[nomAvis] = null; return ''; });
    return produitsEnCours[nomAvis];
  }

  // Avis Judge.me d'un produit : note moyenne, nombre total et avis publiés
  function avisJudgeme(idProduit){
    var url = JUDGEME + '?external_id=' + encodeURIComponent(idProduit) + '&api_token=' + encodeURIComponent(JUDGEME_TOKEN) + '&shop_domain=' + BOUTIQUE;
    // réponse toujours fraîche : sinon le navigateur réutilise celle d'un autre site elkhab.com, que Judge.me refuse
    return fetch(url, { cache: 'no-store' }).then(function(r){
      if(!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function(j){
      var doc = new DOMParser().parseFromString(j.widget || '', 'text/html');
      var w = doc.querySelector('.jdgm-rev-widg');
      var avis = [].map.call(doc.querySelectorAll('.jdgm-rev'), function(el){
        var q = function(s){ return el.querySelector(s); };
        var t = function(s){ var e = q(s); return e ? e.textContent.trim() : ''; };
        return {
          note: (q('.jdgm-rev__rating') || { getAttribute: function(){ return 0; } }).getAttribute('data-score'),
          auteur: t('.jdgm-rev__author'),
          titre: t('.jdgm-rev__title'),
          texte: t('.jdgm-rev__body'),
          date: (q('.jdgm-rev__timestamp') || { getAttribute: function(){ return ''; } }).getAttribute('data-content'),
          verifie: el.getAttribute('data-verified-buyer') === 'true'
        };
      });
      return {
        moyenne: w ? parseFloat(w.getAttribute('data-average-rating')) || 0 : 0,
        total: w ? parseInt(w.getAttribute('data-number-of-reviews'), 10) || avis.length : avis.length,
        avis: avis
      };
    });
  }

  // Avis de toute la maison (tous les soins), lus une seule fois par visite :
  // ils remplacent « Aucun avis pour le moment » sur une fiche qui n'a pas encore d'avis
  var JUDGEME_TOUS = 'https://judge.me/api/v1/widgets/all_reviews_page';
  var avisMaisonEnCours = null;
  function avisMaison(){
    if(avisMaisonEnCours) return avisMaisonEnCours;
    var url = JUDGEME_TOUS + '?api_token=' + encodeURIComponent(JUDGEME_TOKEN) + '&shop_domain=' + BOUTIQUE + '&per_page=20';
    avisMaisonEnCours = fetch(url, { cache: 'no-store' }).then(function(r){
      if(!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function(j){
      var doc = new DOMParser().parseFromString(j.all_reviews || '', 'text/html');
      return [].map.call(doc.querySelectorAll('.jdgm-rev'), function(el){
        var q = function(s){ return el.querySelector(s); };
        var t = function(s){ var e = q(s); return e ? e.textContent.trim() : ''; };
        return {
          note: (q('.jdgm-rev__rating') || { getAttribute: function(){ return 0; } }).getAttribute('data-score'),
          auteur: t('.jdgm-rev__author'),
          titre: t('.jdgm-rev__title'),
          texte: t('.jdgm-rev__body'),
          date: (q('.jdgm-rev__timestamp') || { getAttribute: function(){ return ''; } }).getAttribute('data-content'),
          verifie: el.getAttribute('data-verified-buyer') === 'true',
          soin: t('.jdgm-rev__prod-link').split(' – ')[0].trim()
        };
      }).filter(function(a){ return a.texte && parseFloat(a.note) >= 4; });
    }).catch(function(e){ avisMaisonEnCours = null; throw e; });
    return avisMaisonEnCours;
  }
  // Gamme d'un soin d'après son nom (pour montrer d'abord les avis de la même gamme)
  function gammeDuNom(nom){
    var P = window.EB_PRODUITS || {}, n = String(nom || '').toLowerCase();
    for(var k in P){ if(P[k] && P[k].nom && String(P[k].nom).toLowerCase() === n) return P[k].gamme || 'bloom'; }
    return '';
  }
  function gammeDeLaFiche(nomAvis){
    var P = window.EB_PRODUITS || {};
    for(var k in P){ if(P[k] && P[k].avis === nomAvis) return P[k].gamme || 'bloom'; }
    return '';
  }

  // Le titre de l'avis, en morceaux séparés par « · » :
  // « 38 ans · Peau sensible » (formulaire du site) → signature ;
  // « Soin offert » et « @pseudo » (ajoutés par ELKHA.B dans Judge.me pour une ambassadrice) → mention ambassadrice ;
  // tout autre texte = vrai titre écrit par la cliente, affiché en tête de son avis
  function lireTitre(titre){
    var t = { age: '', peau: '', offert: false, pseudo: '', libre: [] };
    String(titre || '').split('·').forEach(function(m){
      m = m.trim();
      if(!m) return;
      if(/^\d{1,3}\s*ans$/i.test(m)) t.age = m;
      else if(/^peau\b/i.test(m)) t.peau = m;
      else if(/^soin offert$/i.test(m)) t.offert = true;
      else if(/^@[A-Za-z0-9._]{2,30}$/.test(m)) t.pseudo = m.slice(1);
      else t.libre.push(m);
    });
    return t;
  }
  function lienTikTok(pseudo){
    return '<a href="https://www.tiktok.com/@' + encodeURIComponent(pseudo) + '" target="_blank" rel="noopener nofollow">@' + escapeHTML(pseudo) + '</a>';
  }

  // Fiche d'un soin d'après son nom (le nom du soin dans un avis devient un lien vers sa fiche)
  function idDuNom(nom){
    var P = window.EB_PRODUITS || {}, n = String(nom || '').toLowerCase();
    for(var k in P){ if(P[k] && P[k].nom && String(P[k].nom).toLowerCase() === n) return k; }
    return '';
  }
  function soinHTML(soin){
    var id = idDuNom(soin);
    return id ? '<a class="eb-review-soin" href="#fiche-' + id + '" data-fiche="' + id + '">' + escapeHTML(soin) + '</a>'
              : '<div class="eb-review-soin">' + escapeHTML(soin) + '</div>';
  }

  function carteAvis(a, soin){
    var t = lireTitre(a.titre);
    var profil = [t.age, t.peau].filter(Boolean).join(' — ');
    var date = formatDate(a.date);
    var signature = [escapeHTML(a.auteur) + (profil ? ', ' + escapeHTML(profil) : ''), date ? '<span style="white-space:nowrap">' + date + '</span>' : '', a.verifie ? 'Achat vérifié' : '']
      .filter(Boolean).join(' · ');
    var ambassadrice = t.offert ? 'Ambassadrice ELKHA.B · soin offert' + (t.pseudo ? ' · ' + lienTikTok(t.pseudo) : '')
      : (t.pseudo ? lienTikTok(t.pseudo) : '');
    return '<div class="eb-review">'
      + (soin ? soinHTML(soin) : '')
      + '<div class="eb-review-stars">' + starsHTML(a.note) + '</div>'
      + '<div class="eb-review-text">' + (t.libre.length ? '<b>' + escapeHTML(t.libre.join(' · ')) + '</b><br>' : '') + escapeHTML(a.texte) + '</div>'
      + '<div class="eb-review-meta">' + signature + '</div>'
      + (ambassadrice ? '<div class="eb-review-ambassadrice">' + ambassadrice + '</div>' : '')
      + '</div>';
  }

  // Fiche sans avis : sa propre section reste neutre (« Ce soin attend encore vos avis. », puis « Laisser un avis »
  // et la mention Judge.me, déjà en place) ; EN DESSOUS, en information complémentaire : un trait, les avis
  // de la même gamme (tous), et un lien pour lire ceux de l'autre gamme au même endroit.
  // Le nom du soin de chaque avis ouvre sa fiche.
  function renduMaison(container, nomAvis){
    var vide = '<div class="eb-review-status">Ce soin attend encore vos avis.</div>';
    container.innerHTML = vide;
    return avisMaison().then(function(tous){
      var nom = String(nomAvis || '').toLowerCase();
      var autres = tous.filter(function(a){ return a.soin && a.soin.toLowerCase() !== nom; });
      var g = gammeDeLaFiche(nomAvis) || 'bloom';
      var o = g === 'balance' ? 'bloom' : 'balance';
      var parGamme = function(x){ return autres.filter(function(a){ return (gammeDuNom(a.soin) || 'bloom') === x; }); };
      var listes = {}; listes[g] = parGamme(g); listes[o] = parGamme(o);
      var label = function(x){ return x === 'balance' ? 'Balance' : 'Bloom'; };
      var depart = listes[g].length ? g : o;
      if(!listes[depart].length) return;
      var bloc = function(x){
        return '<p class="eb-review-autres-k">Les avis de la gamme ' + label(x) + '</p>'
          + '<p class="eb-review-maison">Découvrez ce que l\'on pense de nos autres soins ' + label(x) + '.</p>'
          + listes[x].map(function(a){ return carteAvis(a, a.soin); }).join('');
      };
      var autre = depart === g ? o : g;
      // le bloc complémentaire se place après « Laisser un avis » et sa mention (ou, à défaut, juste après les avis)
      var section = container.parentElement;
      var ancre = (section && (section.querySelector('.eb-avis-mention') || section.querySelector('.eb-fp-avis'))) || container;
      var ancien = section && section.querySelector('.eb-reviews-autres'); if(ancien) ancien.remove();
      var div = document.createElement('div');
      div.className = 'eb-reviews eb-reviews-autres';
      div.innerHTML = '<hr class="eb-review-sep">'
        + '<div class="eb-review-gamme">' + bloc(depart) + '</div>'
        + (listes[autre].length ? '<button type="button" class="eb-review-bascule" data-vers="' + autre + '">Lire aussi les avis ' + label(autre) + '</button>' : '');
      ancre.insertAdjacentElement('afterend', div);
      var bouton = div.querySelector('.eb-review-bascule');
      if(bouton) bouton.addEventListener('click', function(){
        var vers = bouton.getAttribute('data-vers');
        div.querySelector('.eb-review-gamme').innerHTML = bloc(vers);
        var retour = vers === g ? o : g;
        bouton.setAttribute('data-vers', retour);
        bouton.textContent = (retour === depart ? 'Revenir aux avis ' : 'Lire aussi les avis ') + label(retour);
        // on remonte doucement au titre, pour que la cliente voie qu'elle lit maintenant l'autre gamme
        var titre = div.querySelector('.eb-review-autres-k'); if(titre && titre.scrollIntoView) titre.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }).catch(function(){});
  }

  function rendu(res){
    if(!res.avis.length) return '<div class="eb-review-status">Aucun avis pour le moment.</div>';
    var verifies = res.avis.filter(function(a){ return a.verifie; }).length;
    var html = '<div class="eb-review-resume"><b>' + res.moyenne.toFixed(1).replace('.', ',') + '</b>'
      + '<span class="eb-review-stars">' + starsHTML(res.moyenne) + '</span>'
      + '<span>' + res.total + ' avis' + (verifies ? ' · ' + verifies + (verifies > 1 ? ' achats vérifiés' : ' achat vérifié') : '') + '</span></div>';
    res.avis.forEach(function(a){ html += carteAvis(a); });
    return html;
  }

  // Mention sous le bouton « Laisser un avis » de la même section
  function ajouterMention(container){
    var section = container.parentElement, bouton = section && section.querySelector('.eb-fp-avis');
    if(!bouton || section.querySelector('.eb-avis-mention')) return;
    var p = document.createElement('p');
    p.className = 'eb-avis-mention';
    p.textContent = MENTION;
    bouton.insertAdjacentElement('afterend', p);
  }

  // Étoiles Google : la note et les avis s'ajoutent à la carte « produit » lue par Google
  // (balise #eb-fiche-ld posée par fiche-engine.js pour la fiche ouverte)
  function etoilesGoogle(adresse, res){
    var ld = document.getElementById('eb-fiche-ld');
    if(!ld || !res.avis.length) return;
    try {
      var produit = JSON.parse(ld.textContent);
      if(produit.url !== adresse) return;   // entre-temps, une autre fiche a été ouverte
      produit.aggregateRating = { '@type': 'AggregateRating', ratingValue: res.moyenne.toFixed(1), reviewCount: res.total, bestRating: 5, worstRating: 1 };
      produit.review = res.avis.slice(0, 5).map(function(a){
        var r = { '@type': 'Review', author: { '@type': 'Person', name: a.auteur || 'Cliente' },
          reviewRating: { '@type': 'Rating', ratingValue: String(a.note), bestRating: 5, worstRating: 1 },
          reviewBody: a.texte };
        var d = /^(\d{4}-\d{2}-\d{2})/.exec(a.date || ''); if(d) r.datePublished = d[1];
        return r;
      });
      ld.textContent = JSON.stringify(produit);
    } catch(e){}
  }
  function adresseFiche(){
    var ld = document.getElementById('eb-fiche-ld');
    try { return ld ? JSON.parse(ld.textContent).url : ''; } catch(e){ return ''; }
  }

  // Sous le nom du soin dans la fiche : étoiles + « N avis » (dès le 1er avis) ; un clic descend aux avis
  var ETOILE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.6-.8z"/></svg>';
  function noteFiche(container, res){
    if(!res || !res.total || !(res.moyenne > 0)) return;
    var wrap = container.closest ? container.closest('.eb-fp-wrap') : null; if(!wrap) return;
    var head = wrap.querySelector('.eb-fp-head'); if(!head || head.querySelector('.eb-fp-etoiles')) return;
    var plein = Math.round(res.moyenne), h = '';
    for(var i = 0; i < 5; i++){ h += i < plein ? ETOILE : ETOILE.replace('<svg ', '<svg class="vide" '); }
    var el = document.createElement('a');
    el.className = 'eb-fp-etoiles'; el.href = '#';
    el.setAttribute('aria-label', 'Note ' + res.moyenne.toFixed(1).replace('.', ',') + ' sur 5, ' + res.total + ' avis. Voir les avis');
    el.innerHTML = h + '<span>' + res.total + ' avis</span>';
    el.addEventListener('click', function(e){
      e.preventDefault();
      var cible = (container.parentNode && container.parentNode.querySelector('.eb-fp-h2')) || container;
      cible.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    var d = head.querySelector('.eb-fp-details');
    if(d) head.insertBefore(el, d); else head.appendChild(el);
  }

  function ebRenderReviewsInto(container, nomAvis){
    ajouterMention(container);
    var adresse = adresseFiche();
    produitShopify(nomAvis).then(function(id){
      if(!id) return renduMaison(container, nomAvis);
      return avisJudgeme(id).then(function(res){
        if(!res.avis.length) return renduMaison(container, nomAvis);   // pas d'étoiles ni de note Google : ces avis-là ne sont pas ceux du soin
        container.innerHTML = rendu(res); noteFiche(container, res); if(adresse) etoilesGoogle(adresse, res);
      });
    }).catch(function(e){
      container.innerHTML = '<div class="eb-review-status">Avis momentanément indisponibles.</div>';
      console.error('ELKHA.B avis — erreur de chargement', e);
    });
  }

  window.ebRenderReviews = function(containerId, nomAvis){
    var container = document.getElementById(containerId);
    if(container){ ebRenderReviewsInto(container, nomAvis); }
  };
  window.ebReviewsEngineReady = true;

  // Remplit tous les blocs <div class="eb-reviews" data-produit="..."> de la page (fiches ouvertes au fil de la visite)
  function renderAll(){
    var blocs = document.querySelectorAll('.eb-reviews[data-produit]');
    for(var i = 0; i < blocs.length; i++){
      var b = blocs[i];
      if(b.getAttribute('data-eb-fait') === '1') continue;
      b.setAttribute('data-eb-fait', '1');
      ebRenderReviewsInto(b, b.getAttribute('data-produit'));
    }
  }
  function start(){
    renderAll();
    if(window.MutationObserver){
      new MutationObserver(function(){ renderAll(); }).observe(document.body, { childList: true, subtree: true });
    }
  }
  if(document.readyState === 'loading'){ document.addEventListener('DOMContentLoaded', start); }
  else { start(); }
})();
