/* © 2026 ELKHA.B — Tous droits réservés. Reproduction interdite. */
(function(){

// =====================================================================
// SÉCURITÉ D'AFFICHAGE (nov. 2026) — panneaux qui glissent sur le côté
// Sur les iPhone récents (Safari d'iOS 26), un panneau « rangé » sur le côté pouvait rester affiché
// (panier qui ne se ferme pas, diagnostic bloqué). On le rend aussi invisible tant qu'il est fermé :
// panier, recherche, fiches produits, avis, mini-fiches TikTok.
// =====================================================================
(function(){
  if(document.getElementById('eb-panneaux-surs')) return;
  var st = document.createElement('style'); st.id = 'eb-panneaux-surs';
  st.textContent = ''
    + '#ebCartPanel:not(.open),.eb-cart-panel:not(.open),.ebrech:not(.open){visibility:hidden;pointer-events:none;transition:transform .3s ease,visibility 0s linear .3s}'
    + '#ebCartPanel.open,.eb-cart-panel.open,.ebrech.open{visibility:visible;pointer-events:auto}'
    + '.eb-fp-overlay:not(.open),.eb-av-overlay:not(.open){visibility:hidden;pointer-events:none;transition:transform .5s cubic-bezier(.65,0,.35,1),visibility 0s linear .5s}'
    + '.eb-fp-overlay.open,.eb-av-overlay.open{visibility:visible;pointer-events:auto}'
    + '#ebmf:not(.on){visibility:hidden;pointer-events:none;transition:transform .5s cubic-bezier(.22,.8,.24,1),visibility 0s linear .5s}'
    + '#ebmf.on{visibility:visible;pointer-events:auto}'
    // la croix du panier reste sous la barre du haut des iPhone
    + '#ebCartPanel,.eb-cart-panel{padding-top:max(26px,calc(env(safe-area-inset-top) + 16px)) !important}';
  (document.head || document.documentElement).appendChild(st);
})();

const SHOPIFY_DOMAIN = 'fyjy1d-t8.myshopify.com';
const STOREFRONT_TOKEN = '78021f0e69392d2d49e8daf26f8730af';
const API_VERSION = '2026-07';
const ENDPOINT = 'https://' + SHOPIFY_DOMAIN + '/api/' + API_VERSION + '/graphql.json';

// =====================================================================
// ADRESSES DES SITES ELKHA.B
// C'est le SEUL endroit où les adresses sont écrites. Les autres fichiers
// (diagnostic, recherche, boutons Fermer...) viennent les lire ici.
// =====================================================================
const EB_SITES = {
  accueil:    'https://elkhab.com/',
  bloom:      'https://bloom.elkhab.com/',
  balance:    'https://balance.elkhab.com/',
  journal:    'https://journal.elkhab.com/',
  experience: 'https://experience.elkhab.com/',
  soins:      'https://soins.elkhab.com/',
  besoins:    'https://besoins.elkhab.com/',
  routines:   'https://routines.elkhab.com/',
  avis:       'https://avis.elkhab.com/'
};
window.EB_SITES = EB_SITES;

// SITES DE TEST : sur une copie de test, tous les liens (menu, boutons, fiches…)
// mènent aux autres copies de test, et le panier suit. Sur les vrais sites, rien ne change.
const EB_TEST_SITES = {
  accueil:    'https://elkhab-test.carrd.co/',
  bloom:      'https://bloom-test.carrd.co/',
  balance:    'https://balance-test.carrd.co/',
  journal:    'https://journal-test.carrd.co/',
  experience: 'https://leur-experience-test.carrd.co/',
  soins:      'https://soins-balance-test.carrd.co/',
  besoins:    'https://besoins-balance-test.carrd.co/',
  routines:   'https://routines-test.carrd.co/'
};
const EB_TEST_HOTES = {};
Object.keys(EB_TEST_SITES).forEach(function(k){ EB_TEST_HOTES[new URL(EB_TEST_SITES[k]).hostname] = k; });
EB_TEST_HOTES['testbloom.carrd.co'] = 'bloom';
const EB_EST_TEST = !!EB_TEST_HOTES[location.hostname.toLowerCase()];
window.EB_EST_TEST = EB_EST_TEST;
if(EB_EST_TEST){ Object.keys(EB_TEST_SITES).forEach(function(k){ EB_SITES[k] = EB_TEST_SITES[k]; }); }

// Reconnaît un site ELKHA.B à partir d'un nom de domaine
// (nouvelles adresses, et anciennes en carrd.co par sécurité)
function ebSiteFromHost(host){
  host = (host || '').toLowerCase();
  if(EB_TEST_HOTES[host]) return EB_TEST_HOTES[host];
  if(host === 'elkhab.com' || host === 'www.elkhab.com') return 'accueil';
  let m = host.match(/^(bloom|balance|journal|experience|soins|besoins|routines|avis)\.elkhab\.com$/);
  if(m) return m[1];
  m = host.match(/^elkhab-(accueil|bloom|balance|journal|experience|soins)\.carrd\.co$/);
  if(m) return m[1];
  return null;
}
window.ebSiteFromHost = ebSiteFromHost;

// Nom du site actuel (accueil, bloom, balance, journal, experience ou soins)
const EB_SITE_NAME = ebSiteFromHost(window.location.hostname);
window.EB_SITE_NAME = EB_SITE_NAME;

// Sur un site de test : un lien vers un vrai site ELKHA.B est remplacé par sa copie de test
// (au survol, au toucher, au clic, et une fois au chargement de la page)
function ebLienVersTest(a){
  if(!EB_EST_TEST || !a || !a.getAttribute) return;
  const href = a.getAttribute('href');
  if(!href || !/^https?:\/\//i.test(href)) return;
  let url; try { url = new URL(href); } catch(err){ return; }
  if(EB_TEST_HOTES[url.hostname.toLowerCase()]) return;
  const site = ebSiteFromHost(url.hostname);
  if(!site || !EB_TEST_SITES[site]) return;
  url.protocol = 'https:'; url.host = new URL(EB_TEST_SITES[site]).host;
  a.setAttribute('href', url.toString());
}
if(EB_EST_TEST){
  ['pointerdown','mouseover','focusin','touchstart','click','auxclick','contextmenu'].forEach(function(t){
    document.addEventListener(t, function(e){ ebLienVersTest(e.target && e.target.closest && e.target.closest('a[href]')); }, {capture:true, passive:true});
  });
  const tous = function(){ document.querySelectorAll('a[href]').forEach(ebLienVersTest); };
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tous); else tous();
  window.addEventListener('load', tous);
}

// =====================================================================
// INFORMATIONS TRANSPORTÉES DANS LES LIENS
// On les mémorise au chargement, puis on les efface de la barre d'adresse
// pour qu'elle reste propre. Les autres fichiers les lisent avec ebGetParam().
// =====================================================================
const EB_PARAM_KEYS = ['cart','connected','scrollTo','origin','pos','from','back','s','h','openDiag','sid'];
// Celles qu'on garde en mémoire si la cliente actualise la page (pour que le bouton Fermer marche toujours)
const EB_RETURN_KEYS = ['origin','pos','from','back','s','h'];

const EB_PARAMS = (function(){
  const current = new URLSearchParams(window.location.search);
  const snapshot = new URLSearchParams();
  let found = false;
  EB_PARAM_KEYS.forEach(function(k){
    if(current.has(k)){ snapshot.set(k, current.get(k)); found = true; }
  });
  if(found) return snapshot;
  // Page actualisée : on récupère les informations de retour gardées en mémoire
  const st = history.state;
  if(st && typeof st === 'object' && st.ebParams){
    return new URLSearchParams(st.ebParams);
  }
  return snapshot;
})();
window.ebGetParam = function(name){ return EB_PARAMS.get(name); };

// Bilan du Skin ID : sur les adresses qui ne partagent pas de cookie (sites de test),
// il voyage dans le lien comme le panier, et l'onglet le garde jusqu'à la fermeture du navigateur
function ebSkinIdAEmporter(){
  if(/(^|\.)elkhab\.com$/.test(location.hostname)) return null;   // sur elkhab.com, le cookie s'en charge
  try{ return sessionStorage.getItem('ebSkinIdRep'); }catch(e){ return null; }
}
if(EB_PARAMS.get('sid')){ try{ sessionStorage.setItem('ebSkinIdRep', EB_PARAMS.get('sid')); }catch(e){} }

// Le panier est gardé 7 jours sur l'appareil (téléphone ou ordinateur), sur tous les sites elkhab.com,
// même après la fermeture du navigateur. Chaque visite relance les 7 jours.
const EB_CART_JOURS = 7;
function ebCartLireCookie(){
  const m = document.cookie.match(/(?:^|; )elkhab_cart=([^;]*)/);
  return m ? decodeURIComponent(m[1]) : null;
}
function ebCartDomaine(){ return /(^|\.)elkhab\.com$/.test(location.hostname) ? '; domain=.elkhab.com' : ''; }
function ebCartMemoriser(id){
  if(!id) return;
  try { sessionStorage.setItem('elkhab_cart_id', id); } catch(e){}
  document.cookie = 'elkhab_cart=' + encodeURIComponent(id) + '; max-age=' + (EB_CART_JOURS * 86400) + '; path=/' + ebCartDomaine() + '; SameSite=Lax';
}
function ebCartOublier(){
  try { sessionStorage.removeItem('elkhab_cart_id'); } catch(e){}
  document.cookie = 'elkhab_cart=; max-age=0; path=/' + ebCartDomaine() + '; SameSite=Lax';
}

let cartId = sessionStorage.getItem('elkhab_cart_id') || ebCartLireCookie() || null;

(function(){
  const params = new URLSearchParams(window.location.search);
  const urlCart = params.get('cart');
  if(urlCart){
    cartId = urlCart;
    ebCartMemoriser(cartId);
  }
  if(params.get('connected') === '1'){
    sessionStorage.setItem('elkhab_connected', '1');
  }
})();

// =====================================================================
// RETOUR "EXACTEMENT LÀ OÙ ELLE ÉTAIT" — fonctionne désormais sur les 6 sites
// =====================================================================
(function(){
  const raw = new URLSearchParams(window.location.search).get('scrollTo');
  if(raw === null) return;
  const targetY = parseInt(raw, 10);
  if(isNaN(targetY) || targetY <= 0) return;

  const root = document.documentElement;
  // On cache la page immédiatement pour éviter l'effet "saut" à l'écran
  root.style.visibility = 'hidden';
  if('scrollRestoration' in history){ history.scrollRestoration = 'manual'; }

  let loaded = document.readyState === 'complete';
  window.addEventListener('load', function(){ loaded = true; });

  let userActed = false;
  ['touchstart','wheel','mousedown','keydown'].forEach(function(evt){
    window.addEventListener(evt, function(){ userActed = true; }, { passive: true, once: true });
  });

  function apply(){
    if(!userActed && Math.abs(window.scrollY - targetY) > 2){
      window.scrollTo({ top: targetY, behavior: 'instant' });
    }
  }

  let revealed = false;
  function reveal(){
    if(revealed) return;
    revealed = true;
    apply();
    root.style.visibility = 'visible';
    if('scrollRestoration' in history){ history.scrollRestoration = 'auto'; }
  }

  // Tant que la page est cachée : on replace la page toutes les 50 ms,
  // et on ne l'affiche que lorsque tout est chargé ET que la position ne bouge plus
  const start = Date.now();
  let stableCount = 0;
  let lastHeight = 0;
  const timer = setInterval(function(){
    apply();
    const h = document.documentElement.scrollHeight;
    const onTarget = Math.abs(window.scrollY - targetY) <= 2;
    stableCount = (onTarget && h === lastHeight) ? stableCount + 1 : 0;
    lastHeight = h;
    const elapsed = Date.now() - start;
    if((loaded && stableCount >= 4) || elapsed > 2500){
      clearInterval(timer);
      reveal();
      guard();
    }
  }, 50);

  // Une fois la page affichée : pendant encore 2 secondes, si quelque chose
  // (une image, une animation) décale la page sans que la cliente ait touché à rien, on la remet en place
  function guard(){
    const guardStart = Date.now();
    const g = setInterval(function(){
      if(userActed || Date.now() - guardStart > 2000){ clearInterval(g); return; }
      apply();
    }, 100);
  }

  // Filet de sécurité : on ne laisse jamais la page cachée indéfiniment
  setTimeout(reveal, 3000);
})();

// Une fois la page entièrement chargée (tous les autres codes ont lu ce dont ils avaient besoin),
// on efface les informations techniques de la barre d'adresse
window.addEventListener('load', function(){
  try {
    const url = new URL(window.location.href);
    let changed = false;
    EB_PARAM_KEYS.forEach(function(k){
      if(url.searchParams.has(k)){ url.searchParams.delete(k); changed = true; }
    });
    if(!changed) return;
    const keep = new URLSearchParams();
    EB_RETURN_KEYS.forEach(function(k){ if(EB_PARAMS.has(k)) keep.set(k, EB_PARAMS.get(k)); });
    const st = history.state;
    const baseState = (st && typeof st === 'object') ? st : {};
    const newState = Object.assign({}, baseState, { ebParams: keep.toString() });
    history.replaceState(newState, '', url.pathname + url.search + url.hash);
  } catch(err){
    console.error('ELKHA.B — nettoyage de l\'adresse impossible', err);
  }
});

// =====================================================================
// NAVIGATION ENTRE LES SITES
// =====================================================================

// Intercepte tout clic vers un autre site ELKHA.B pour y transporter le panier,
// le statut "connectée", ET la position de scroll à restaurer
// (fiches Soins, articles du Journal, pages légales et contact de l'Accueil...)
document.addEventListener('click', function(e){
  const link = e.target.closest('a[href]');
  if(!link) return;
  // Ouverture dans un nouvel onglet : on laisse faire le navigateur
  if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if(link.target && link.target !== '_self') return;

  const href = link.getAttribute('href');
  if(!href || !/^https?:\/\//i.test(href)) return;

  let url;
  try { url = new URL(href); } catch(err){ return; }
  const targetSite = ebSiteFromHost(url.hostname);
  if(!targetSite) return;

  const isConnected = sessionStorage.getItem('elkhab_connected') === '1';
  // Une "fiche" = un lien vers Soins, vers la page d'avis, ou vers une section précise (#...)
  const goingToFiche = targetSite === 'soins' || targetSite === 'avis' || !!url.hash;
  const canTagOrigin = goingToFiche && !!EB_SITE_NAME;

  const sid = ebSkinIdAEmporter();
  if(!cartId && !isConnected && !canTagOrigin && !sid) return;

  e.preventDefault();
  if(cartId){ url.searchParams.set('cart', cartId); }
  if(sid){ url.searchParams.set('sid', sid); }
  if(isConnected){ url.searchParams.set('connected', '1'); }
  if(canTagOrigin){
    url.searchParams.set('origin', EB_SITE_NAME);
    url.searchParams.set('pos', Math.round(window.scrollY));
    // Section où se trouve la cliente (ex. un article du Journal), pour l'y ramener exactement
    const currentHash = window.location.hash.replace('#','');
    if(currentHash){ url.searchParams.set('h', currentHash); }
  }
  window.location.href = url.toString();
}, true);

// Outil utilisé par les boutons Fermer (et autres) pour aller vers un site ELKHA.B
// en emportant toujours le panier. Exemple : ebNavigate('bloom', {scrollTo: 1200})
window.ebNavigate = function(siteName, params, hash){
  const url = new URL(EB_SITES[siteName] || EB_SITES.accueil);
  if(params){
    Object.keys(params).forEach(function(k){
      const v = params[k];
      if(v !== null && v !== undefined && v !== '') url.searchParams.set(k, v);
    });
  }
  if(cartId){ url.searchParams.set('cart', cartId); }
  if(sessionStorage.getItem('elkhab_connected') === '1'){ url.searchParams.set('connected', '1'); }
  const sid = ebSkinIdAEmporter(); if(sid){ url.searchParams.set('sid', sid); }
  if(hash){ url.hash = hash; }
  window.location.href = url.toString();
};

// =====================================================================
// PANIER (inchangé)
// =====================================================================

function ebUpdateProfileIcon(){
  const profileBtn = document.getElementById('ebProfileButton');
  if(!profileBtn) return;
  const isConnected = sessionStorage.getItem('elkhab_connected') === '1';
  profileBtn.classList.toggle('eb-profile-active', isConnected);
}

function ebGoToAccount(){
  sessionStorage.setItem('elkhab_connected', '1');
  ebUpdateProfileIcon();
  window.location.href = 'https://shopify.com/101686837593/account';
}
window.ebGoToAccount = ebGoToAccount;

async function shopifyFetch(query, variables){
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN
    },
    body: JSON.stringify({ query, variables })
  });
  return res.json();
}

const CART_FIELDS = `
  id
  checkoutUrl
  totalQuantity
  cost { subtotalAmount { amount currencyCode } totalAmount { amount currencyCode } }
  discountCodes { code applicable }
  discountAllocations { discountedAmount { amount } }
  lines(first: 50) {
    edges {
      node {
        id
        quantity
        attributes { key value }
        discountAllocations { __typename discountedAmount { amount } ... on CartAutomaticDiscountAllocation { title } }
        merchandise {
          ... on ProductVariant {
            id
            title
            price { amount currencyCode }
            image { url }
            product { id title featuredImage { url } }
          }
        }
      }
    }
  }
`;

// ── Une seule modification du panier à la fois ──
// Shopify peut refuser deux changements simultanés sur le même panier (ex. le Skin ID ajoute ses soins
// pendant que l'échantillon offert se met à jour) : chaque modification attend que la précédente soit finie.
let ebCartFile = Promise.resolve();
function ebEnFile(fn){
  const p = ebCartFile.then(fn, fn);
  ebCartFile = p.then(function(){}, function(){});
  return p;
}
let ebDernierPanier = null;   // le panier le plus récent reçu de Shopify

async function ebCartCreate(variantId, quantity){
  const mutation = `mutation cartCreate($input: CartInput!) {
    cartCreate(input: $input) { cart { ${CART_FIELDS} } userErrors { field message } }
  }`;
  const result = await shopifyFetch(mutation, {
    input: { lines: [{ quantity, merchandiseId: 'gid://shopify/ProductVariant/' + variantId }] }
  });
  const userErrors = result && result.data && result.data.cartCreate && result.data.cartCreate.userErrors;
  if(userErrors && userErrors.length){
    console.error('ELKHA.B panier — Shopify a refusé la création (variant '+variantId+') :', userErrors);
  }
  const cart = result && result.data && result.data.cartCreate && result.data.cartCreate.cart;
  if(!cart){
    console.error('ELKHA.B panier — échec création de panier', result);
  }
  return cart;
}

async function ebCartAddLine(variantId, quantity, attributs){
  const mutation = `mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ${CART_FIELDS} } userErrors { field message } }
  }`;
  const result = await shopifyFetch(mutation, {
    cartId: cartId,
    lines: [attributs ? { quantity, merchandiseId: 'gid://shopify/ProductVariant/' + variantId, attributes: attributs } : { quantity, merchandiseId: 'gid://shopify/ProductVariant/' + variantId }]
  });

  const userErrors = result && result.data && result.data.cartLinesAdd && result.data.cartLinesAdd.userErrors;
  if(userErrors && userErrors.length){
    console.error('ELKHA.B panier — Shopify a refusé l\'ajout (variant '+variantId+') :', userErrors);
  }

  const cart = result && result.data && result.data.cartLinesAdd && result.data.cartLinesAdd.cart;

  if(!cart){
    // Avant de repartir d'un panier neuf (ce qui ferait perdre les soins déjà ajoutés),
    // on vérifie que le panier n'existe vraiment plus ; s'il existe, on réessaie l'ajout
    const existe = await ebCartFetch();
    if(existe){
      if(ebCartAddLine.essai !== true){
        ebCartAddLine.essai = true;
        await new Promise(function(r){ setTimeout(r, 500); });
        try { return await ebCartAddLine(variantId, quantity, attributs); } finally { ebCartAddLine.essai = false; }
      }
      console.error('ELKHA.B panier — Shopify a refusé l\'ajout deux fois', result);
      // Un ancien panier peut refuser tout nouvel ajout (ex. panier créé avant un changement de produits).
      // Pour un ajout de la cliente (sans attribut du calendrier), on repart d'un panier neuf
      // en y remettant ses soins et ses codes.
      if(!attributs) return ebCartRecreer(existe, variantId, quantity);
      return null;
    }
    console.error('ELKHA.B panier — le panier n\'existe plus, on en crée un nouveau', result);
    cartId = null;
    ebCartOublier();
    return ebCartCreate(variantId, quantity);
  }
  return cart;
}

async function ebCartRemoveLine(lineId){
  const mutation = `mutation cartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { ${CART_FIELDS} } userErrors { message } }
  }`;
  const result = await shopifyFetch(mutation, { cartId: cartId, lineIds: [lineId] });
  return result.data && result.data.cartLinesRemove && result.data.cartLinesRemove.cart;
}

async function ebCartUpdateLineQuantity(lineId, newQuantity){
  const mutation = `mutation cartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ${CART_FIELDS} } userErrors { message } }
  }`;
  const result = await shopifyFetch(mutation, { cartId: cartId, lines: [{ id: lineId, quantity: newQuantity }] });
  return result.data && result.data.cartLinesUpdate && result.data.cartLinesUpdate.cart;
}

// Code promo : Shopify vérifie le code et calcule lui-même la réduction (le site n'invente jamais un pourcentage)
// Mode diagnostic : ajouter ?promo=debug à l'adresse pour voir la réponse brute de Shopify sous le champ
async function ebCartDebugCode(codes){
  const mutation = `mutation cartDiscountCodesUpdate($cartId: ID!, $discountCodes: [String!]!) {
    cartDiscountCodesUpdate(cartId: $cartId, discountCodes: $discountCodes) {
      cart { discountCodes { code applicable } cost { subtotalAmount { amount } totalAmount { amount } } }
      userErrors { field message code }
      warnings { code message target }
    }
  }`;
  return shopifyFetch(mutation, { cartId: cartId, discountCodes: codes });
}

async function ebCartSetCode(codes){
  const mutation = `mutation cartDiscountCodesUpdate($cartId: ID!, $discountCodes: [String!]!) {
    cartDiscountCodesUpdate(cartId: $cartId, discountCodes: $discountCodes) { cart { ${CART_FIELDS} } userErrors { field message } }
  }`;
  const result = await shopifyFetch(mutation, { cartId: cartId, discountCodes: codes });
  return result && result.data && result.data.cartDiscountCodesUpdate && result.data.cartDiscountCodesUpdate.cart;
}

// ── Choix cookies de la cliente transmis à la page de paiement Shopify ──
// Le bandeau du site enregistre « eb_cookies » (oui / non). Shopify ne le voit pas sur sa page de paiement :
// on lui transmet ce choix avec le panier (visitorConsent), pour qu'il n'envoie les achats à TikTok
// QUE si la cliente a accepté, sans lui redemander. Sans choix enregistré : rien n'est transmis.
function ebChoixCookies(){
  const m = document.cookie.match(/(?:^|; )eb_cookies=([^;]*)/);
  return m ? m[1] : null;
}
async function ebUrlPaiementAvecChoix(){
  const choix = ebChoixCookies();
  if(!cartId || (choix !== 'oui' && choix !== 'non')) return null;
  const v = choix === 'oui' ? 'true' : 'false';
  const query = 'query cartPaiement($id: ID!) @inContext(visitorConsent: {analytics: ' + v + ', preferences: ' + v + ', marketing: ' + v + ', saleOfData: ' + v + '}) { cart(id: $id) { id checkoutUrl totalQuantity } }';
  try {
    const r = await shopifyFetch(query, { id: cartId });
    const c = r && r.data && r.data.cart;
    return (c && c.checkoutUrl && c.totalQuantity > 0) ? c.checkoutUrl : null;
  } catch(e){ return null; }
}

// Crée un panier neuf : le soin demandé, puis les soins et les codes de l'ancien panier (ceux que Shopify accepte).
// L'ancien panier n'est abandonné que si le nouveau a bien été créé.
async function ebCartRecreer(ancien, variantId, quantity){
  try {
    const lignes = ((ancien && ancien.lines && ancien.lines.edges) || []).map(function(e){ return e.node; })
      .filter(function(l){ return l && l.merchandise && l.merchandise.id; });
    const codes = ((ancien && ancien.discountCodes) || []).map(function(d){ return d.code; }).filter(Boolean);
    const mutation = `mutation cartCreate($input: CartInput!) {
      cartCreate(input: $input) { cart { ${CART_FIELDS} } userErrors { field message } }
    }`;
    const res = await shopifyFetch(mutation, { input: { lines: [{ quantity: quantity, merchandiseId: 'gid://shopify/ProductVariant/' + variantId }], discountCodes: codes } });
    let cart = res && res.data && res.data.cartCreate && res.data.cartCreate.cart;
    if(!cart){ console.error('ELKHA.B panier — nouveau panier refusé aussi', res); return null; }
    const ancienId = cartId;
    cartId = cart.id;
    for(const l of lignes){
      const ligne = { quantity: l.quantity, merchandiseId: l.merchandise.id };
      const attrs = (l.attributes || []).map(function(a){ return { key: a.key, value: a.value }; });
      if(attrs.length) ligne.attributes = attrs;
      const r = await shopifyFetch(`mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
        cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ${CART_FIELDS} } userErrors { field message } }
      }`, { cartId: cartId, lines: [ligne] });
      const c = r && r.data && r.data.cartLinesAdd && r.data.cartLinesAdd.cart;
      if(c) cart = c; else console.error('ELKHA.B panier — un soin de l\'ancien panier n\'a pas pu être repris', l.merchandise.id, r);
    }
    console.error('ELKHA.B panier — ancien panier remplacé', ancienId, '→', cartId);
    ebCartMemoriser(cartId);
    return cart;
  } catch(err){
    console.error('ELKHA.B panier — erreur en recréant le panier', err);
    return null;
  }
}

async function ebCartFetch(){
  if(!cartId) return null;
  const query = `query cart($id: ID!) { cart(id: $id) { ${CART_FIELDS} } }`;
  const result = await shopifyFetch(query, { id: cartId });
  if(result && result.data && result.data.cart === null){
    // Panier expiré ou déjà payé : on repart d'un panier vide
    cartId = null;
    ebCartOublier();
    return null;
  }
  if(result && result.data && result.data.cart){ ebCartMemoriser(cartId); }
  return result.data && result.data.cart;
}

function ebCartAddItem(variantId, quantity){ const p = ebEnFile(function(){ return ebCartAddItemDirect(variantId, quantity); }); if(window.ebSuiviAjout) window.ebSuiviAjout(variantId, p); return p; }
async function ebCartAddItemDirect(variantId, quantity){
  quantity = quantity || 1;
  try {
    let cart;
    if(cartId){
      cart = await ebCartAddLine(variantId, quantity);
    } else {
      cart = await ebCartCreate(variantId, quantity);
    }
    if(cart){
      cartId = cart.id;
      ebCartMemoriser(cartId);
      ebRenderCart(cart);
    } else {
      console.error('ELKHA.B panier — aucun panier retourné pour variantId', variantId);
    }
    return cart;
  } catch(err){
    console.error('ELKHA.B panier — erreur inattendue', err);
    return null;
  }
}

function ebFormatPrice(amount){
  return parseFloat(amount).toFixed(2).replace('.', ',') + '€';
}

// Livraison offerte à partir de ce montant (en euros) — barre de progression dans le panier
const EB_SEUIL_LIVRAISON = 65;
// ✏️ OFFRE DE LANCEMENT : livraison offerte sans minimum (réglée dans Shopify) et code de bienvenue
//    ajouté tout seul au panier (une fois par cliente, vérifié par Shopify au paiement).
//    Livraison offerte sans minimum jusqu'au 31 janv. 2027 minuit (puis barre « Plus que X € » et seuil de 65 €).
//    Le code de bienvenue, lui, continue d'être ajouté tout seul. Test : ?date=2027-02-01
function ebLivraisonOfferte(){ var q=(location.search.match(/[?&]date=(\d{4}-\d{2}-\d{2})/)||[])[1]; var t=q?Date.parse(q+'T12:00:00+01:00'):Date.now(); return t<Date.parse('2027-02-01T00:00:00+01:00'); }
const EB_OFFRE_LANCEMENT = ebLivraisonOfferte();
const EB_NOM_OFFRE = EB_OFFRE_LANCEMENT ? 'offre de lancement' : 'offre de bienvenue';
const EB_CODE_BIENVENUE = 'BIENVENUE10';

function ebCartLivraison(sousTotal){
  const footer = document.querySelector('#ebCartPanel .eb-cart-footer');
  if(!footer) return;
  let zone = document.getElementById('ebCartLivraison');
  if(!zone){
    zone = document.createElement('div');
    zone.id = 'ebCartLivraison';
    zone.className = 'eb-cart-livraison';
    zone.innerHTML = '<div class="eb-cart-livraison-txt"></div><div class="eb-cart-livraison-barre"><span></span></div>';
    footer.insertBefore(zone, footer.firstChild);
  }
  if(!sousTotal){ zone.style.display = 'none'; return; }
  zone.style.display = 'block';
  // Petite précision quand aucun code n'est appliqué dans le panier
  let note = zone.querySelector('.eb-cart-livraison-note');
  if(!note){ note = document.createElement('div'); note.className = 'eb-cart-livraison-note'; zone.appendChild(note); }
  note.textContent = ebCartCodeActif ? '' : 'Montant calculé avant code de réduction';
  note.style.display = ebCartCodeActif ? 'none' : 'block';
  const reste = EB_SEUIL_LIVRAISON - sousTotal;
  const txt = zone.querySelector('.eb-cart-livraison-txt');
  const barre = zone.querySelector('.eb-cart-livraison-barre');
  barre.style.display = EB_OFFRE_LANCEMENT ? 'none' : '';
  if(EB_OFFRE_LANCEMENT){
    txt.innerHTML = '<strong>La livraison vous est offerte</strong>';
    note.style.display = 'none';
    return;
  }
  if(ebCalLivraisonOfferte()){
    txt.innerHTML = '<strong>Votre livraison est offerte</strong> grâce au calendrier';
    note.style.display = 'none';
    zone.querySelector('.eb-cart-livraison-barre span').style.width = '100%';
    return;
  }
  if(reste > 0){
    txt.innerHTML = 'Plus que <strong>' + ebFormatPrice(reste) + '</strong> pour profiter de la livraison offerte';
  } else {
    txt.innerHTML = '<strong>La livraison vous est offerte</strong> ✓';
  }
  zone.querySelector('.eb-cart-livraison-barre span').style.width = Math.min(100, Math.round(sousTotal / EB_SEUIL_LIVRAISON * 100)) + '%';
}

// ── Échantillon offert dès 2 soins (un coffret compte pour 2) ──
// ✏️ Mettre ici l'identifiant de variante Shopify de chaque produit « échantillon » (prix 0,00 €).
//    Tant qu'un identifiant est vide, le panier affiche la phrase mais n'ajoute pas l'échantillon.
const EB_ECHANTILLONS = {
  'radiance-c-serum':       { nom: 'Radiance C Serum',       variant: '60394275504473' },
  'milky-bloom':            { nom: 'Milky Bloom',            variant: '60394246472025' },
  'lumi-bloom-arbutin':     { nom: 'Lumi-Bloom Arbutin',     variant: '60394255909209' },
  'age-lift':               { nom: 'Age Lift',               variant: '60394220781913' },
  'active-lift':            { nom: 'Active Lift',            variant: '60394293625177' },
  'ceramide-night-restore': { nom: 'Ceramide Night Restore', variant: '60394236084569' }
};
// ✏️ Interrupteur des échantillons offerts : false = aucun échantillon (rien d'affiché, rien d'ajouté,
//    ceux déjà présents dans un panier sont retirés). Mettre true pour les réactiver (offre spéciale).
const EB_ECH_ACTIF = false;
// Quel échantillon pour quel soin : le soin principal (le plus cher) décide ; jamais un soin déjà dans la commande
const EB_ECH_REGLES = [
  ['velours d', 'age-lift'], ['lumiere d', 'milky-bloom'], ['temps suspendu', 'ceramide-night-restore'], ['rituel de minuit', 'age-lift'], ['nouvelle aube', 'ceramide-night-restore'],
  ['radiance c serum', 'milky-bloom'], ['milky bloom', 'radiance-c-serum'], ['radiance cleanser', 'radiance-c-serum'], ['lumi-pure', 'radiance-c-serum'], ['gelee', 'radiance-c-serum'],
  ['arbutin', 'radiance-c-serum'], ['niacinamide', 'radiance-c-serum'], ['spot control', 'radiance-c-serum'], ['bright control', 'radiance-c-serum'],
  ['luminescence', 'lumi-bloom-arbutin'], ['radiance eye cream', 'lumi-bloom-arbutin'],
  ['hydra balance', 'ceramide-night-restore'], ['calm balance', 'ceramide-night-restore'],
  ['glyco', 'ceramide-night-restore'], ['aha', 'ceramide-night-restore'], ['bha', 'ceramide-night-restore'],
  ['cellular', 'active-lift'], ['bakuchiol', 'active-lift'], ['eye lift', 'active-lift'], ['age lift', 'active-lift'],
  ['active lift', 'age-lift'], ['ceramide', 'age-lift']
];
const EB_ECH_SECOURS = { bloom: ['radiance-c-serum', 'milky-bloom', 'lumi-bloom-arbutin'], balance: ['active-lift', 'age-lift', 'ceramide-night-restore'] };
function ebEchNorm(t){ return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function ebEchEstEchantillon(m){
  const v = String(m.id || '').split('/').pop();
  return Object.keys(EB_ECHANTILLONS).some(function(k){ return EB_ECHANTILLONS[k].variant && EB_ECHANTILLONS[k].variant === v; })
    || /^echantillon/.test(ebEchNorm(m.product && m.product.title))
    || (typeof ebCalEstBoule === 'function' && ebCalEstBoule(m));
}
// La photo du site pour une variante Shopify — la même que dans la recherche :
// celle de la teinte si la fiche en a une, sinon la miniature de la fiche (ou sa 1re photo).
// Coffret : toujours la photo de la boîte (1re photo), jamais les soins côte à côte — la cliente doit voir
// qu'elle reçoit un coffret, pas des soins séparés
const EB_FICHES_BASE = 'https://elkhabskincare.github.io/elkhab-site/';
const EB_FICHES_FICHIERS = ['produits-data-test.js', 'produits-balance-test.js'];
let ebFichesDemandees = false;
// Vignette du panier : chaque photo « bloom-mini-… » ou « balance-mini-… » a sa version « …-panier-… », déjà recadrée (soin plus grand, même zoom pour tous)
function ebPhotoPanier(u){ return typeof u === 'string' ? u.replace(/\/(bloom|balance)-mini-([a-z0-9-]+)\.png(\?|$)/i, '/$1-panier-$2.png$3') : u; }
function ebPhotoSite(gid){ return ebPhotoPanier(ebPhotoSiteBrute(gid)); }
function ebPhotoSiteBrute(gid){
  const P = window.EB_PRODUITS; if(!P) return '';
  const v = String(gid || '').split('/').pop(); if(!v) return '';
  const ok = function(u){ return typeof u === 'string' && u && !/\.mp4(\?|$)/i.test(u) ? u : ''; };
  const principale = function(k, p){
    const md = p.media || {}, imgs = md.images || [];
    if(k.indexOf('coffret-') === 0) return ok(md.vignette) || ok(imgs[0]) || ok(md.miniature) || ok(imgs.filter(ok)[0]) || '';
    return ok(p.panier) || ok(md.miniature) || ok(imgs[0]) || ok(md.image) || ok(imgs.filter(ok)[0]) || '';   // panier = petite photo carrée prévue pour le panier
  };
  for(const k in P){
    const p = P[k]; if(!p) continue;
    const versions = (p.variantes || []).concat.apply((p.variantes || []).slice(), (p.soinsChoix || []).map(function(so){ return so.variantes || []; }));   // routine à deux choix (soin, puis teinte) : toutes ses teintes
    for(const x of versions){ if(x && String(x.variantId) === v) return ok(x.panier) || ok(x.image) || principale(k, p); }   // panier = petite photo propre à la version choisie (ex. Routine Éclat peau sèche → Milky Bloom)
    if(String(p.variantId || '') === v) return principale(k, p);
  }
  return '';
}
// Les fiches à jour (produits-data-test.js) ne sont pas encore sur cette page : on les charge une fois, puis on redessine le panier.
// Chargement l'un après l'autre, en gardant les fiches déjà présentes (Balance…) : le fichier Bloom ne doit jamais les effacer.
function ebFichesAJour(){ return !!window.EB_PRODUITS && !!document.querySelector('script[src*="produits-data-test.js"]'); }
function ebChargerFichesPanier(){
  if(ebFichesDemandees) return; ebFichesDemandees = true;
  const fin = function(){ if(ebDernierPanier) ebRenderCart(ebDernierPanier); };
  (function suivant(i){
    if(i >= EB_FICHES_FICHIERS.length){ fin(); return; }
    const f = EB_FICHES_FICHIERS[i];
    if(document.querySelector('script[src*="' + f + '"]')){ setTimeout(function(){ suivant(i + 1); }, window.EB_PRODUITS ? 0 : 1200); return; }   // déjà dans la page
    const avant = window.EB_PRODUITS;
    const s = document.createElement('script'); s.src = EB_FICHES_BASE + f;
    s.onload = s.onerror = function(){
      const P = window.EB_PRODUITS;
      if(avant && P && avant !== P){ for(const k in avant){ if(!(k in P)) P[k] = avant[k]; } }
      suivant(i + 1);
    };
    document.body.appendChild(s);
  })(0);
}
// Coffret : prix des soins achetés séparément (barré à côté du prix du coffret), calculé depuis les fiches.
// Même seuil que les fiches et les cartes des routines : rien en dessous de 3 € d'écart (ex. Rituel de Minuit).
function ebPrixSepares(gid){
  const P = window.EB_PRODUITS; if(!P || !ebFichesAJour()) return 0;
  const v = String(gid || '').split('/').pop(); if(!v) return 0;
  const n = function(p){ return parseFloat(String(p || '').replace(/[^0-9,.]/g, '').replace(',', '.')) || 0; };
  for(const k in P){
    const p = P[k];
    if(!p || !p.coffret || String(p.variantId || '') !== v) continue;
    const soins = (p.routine && p.routine.soins) || [];
    let somme = 0;
    for(const s of soins){ if(!P[s] || !n(P[s].prix)) return 0; somme += n(P[s].prix); }
    return somme - n(p.prix) >= 3 ? somme : 0;
  }
  return 0;
}
// Réduction automatique Shopify sur une ligne du panier (ex. Black Week) : montant et nom de l'offre
function ebRemiseAuto(line){
  let montant = 0, titre = '';
  (line.discountAllocations || []).forEach(function(a){
    if(a.__typename !== 'CartAutomaticDiscountAllocation') return;
    montant += parseFloat(a.discountedAmount.amount) || 0;
    if(a.title && !titre) titre = a.title;
  });
  return { montant: montant, titre: titre };
}
// Taille demandée : seulement pour les photos Shopify (comme la recherche)
function ebPhotoTaille(u){ if(!u) return ''; if(u.indexOf('cdn.shopify.com') < 0) return u; return u.split('?')[0] + '?width=160'; }

function ebEchCle(titre){ const t = ebEchNorm(titre); for(const r of EB_ECH_REGLES){ if(t.indexOf(r[0]) > -1) return r[1]; } return 'radiance-c-serum'; }
function ebEchantillonEtat(cart){
  const lignes = cart ? cart.lines.edges.map(function(e){ return e.node; }) : [];
  const soins = lignes.filter(function(l){ return !ebEchEstEchantillon(l.merchandise) && !ebCalEstOffert(l); });
  let nb = 0, principal = null;
  soins.forEach(function(l){
    const t = ebEchNorm(l.merchandise.product.title);
    nb += l.quantity * (t.indexOf('coffret') > -1 ? 2 : 1);
    if(!principal || parseFloat(l.merchandise.price.amount) > parseFloat(principal.merchandise.price.amount)) principal = l;
  });
  if(!principal) return { nb: 0, cle: null, lignes: lignes };
  const achetes = soins.map(function(l){ return ebEchNorm(l.merchandise.product.title); });
  const deja = function(k){ const n = ebEchNorm(EB_ECHANTILLONS[k].nom); return achetes.some(function(t){ return t.indexOf(n) > -1; }); };
  let cle = ebEchCle(principal.merchandise.product.title);
  if(deja(cle)){
    const balance = ['age-lift', 'active-lift', 'ceramide-night-restore'].indexOf(cle) > -1;
    cle = (balance ? EB_ECH_SECOURS.balance : EB_ECH_SECOURS.bloom).concat(balance ? EB_ECH_SECOURS.bloom : EB_ECH_SECOURS.balance).filter(function(k){ return !deja(k); })[0] || null;
  }
  return { nb: nb, cle: cle, lignes: lignes };
}
function ebCartEchantillonZone(cart){
  const footer = document.querySelector('#ebCartPanel .eb-cart-footer');
  if(!footer) return;
  let zone = document.getElementById('ebCartEchantillon');
  if(!zone){ zone = document.createElement('div'); zone.id = 'ebCartEchantillon'; zone.className = 'eb-cart-echantillon'; }
  const avant = document.getElementById('ebCartPromo') || footer.querySelector('.eb-cart-total');
  if(zone.parentNode !== footer || zone.nextSibling !== avant) footer.insertBefore(zone, avant || null);
  const e = ebEchantillonEtat(cart);
  if(!EB_ECH_ACTIF || !e.nb || !e.cle){ zone.style.display = 'none'; return; }
  zone.style.display = 'flex';
  const nom = EB_ECHANTILLONS[e.cle].nom, offert = e.nb >= 2;
  zone.classList.toggle('eb-ech-attente', !offert);
  zone.innerHTML = '<span class="eb-ech-mini"><img src="https://elkhabskincare.github.io/elkhab-site/echantillon-mini-' + e.cle + '.webp?v=2" alt="Échantillon ' + nom + ' ELKHA.B" loading="lazy"></span>'
    + '<span class="eb-ech-txt">' + (offert
      ? '<b>Échantillon offert</b>' + nom + ' est ajouté à votre commande.'
      : '<b>Un échantillon vous attend</b>' + nom + ' vous est offert dès votre deuxième soin.') + '</span>';
}
let ebEchEnCours = false;
function ebEchantillonSync(cart){
  if(ebEchEnCours || !cart) return;
  ebEchEnCours = true;
  ebEnFile(function(){ ebEchEnCours = false; return ebEchantillonSyncDirect(ebDernierPanier || cart); });
}
async function ebEchantillonSyncDirect(cart){
  if(ebEchEnCours || !cart) return;
  const e = ebEchantillonEtat(cart);
  const voulu = EB_ECH_ACTIF && e.nb >= 2 && e.cle && EB_ECHANTILLONS[e.cle].variant ? EB_ECHANTILLONS[e.cle].variant : '';
  const presents = e.lignes.filter(function(l){ return ebEchEstEchantillon(l.merchandise); });
  const bon = presents.filter(function(l){ return voulu && String(l.merchandise.id).split('/').pop() === voulu; });
  const aRetirer = presents.filter(function(l){ return bon.indexOf(l) < 0; });
  if(!aRetirer.length && (voulu ? (bon.length === 1 && bon[0].quantity === 1) : true)) return;
  ebEchEnCours = true;
  try {
    let c = cart;
    for(const l of aRetirer){ c = (await ebCartRemoveLine(l.id)) || c; }
    if(voulu && !bon.length) c = (await ebCartAddLine(voulu, 1)) || c;
    else if(voulu && bon[0].quantity !== 1) c = (await ebCartUpdateLineQuantity(bon[0].id, 1)) || c;
    ebEchEnCours = false;
    ebRenderCart(c);
  } catch(err){ ebEchEnCours = false; console.error('ELKHA.B panier — échantillon :', err); }
}

// ══════════ CALENDRIER DES FÊTES ELKHA.B (du 1er au 24 décembre 2026) ══════════
// Une cliente qui a ouvert sa case garde son gain jusqu'à minuit : calendrier.elkhab.com pose le cookie
// eb_calendrier (2026-12-JJ, ou 2026-12-JJ-c pour une cliente venue par le lien d'une collaboratrice, les 7 et 8).
// Le panier applique alors tout seul le code caché du jour (réglé dans Shopify : ce jour-là seulement, une fois par
// cliente, non cumulable) et ajoute le soin offert ou la boule de bain. Une cliente qui n'a pas joué n'a rien.
const EB_CAL = {
  codes: { 1: 'NOEL01AAPCUH', 2: 'NOEL029BDF23', 4: 'NOEL04ESVWKK', 5: 'NOEL05VFZGH6', 6: 'NOEL06G96PXM', 7: 'NOEL07X4RYXR',
           8: 'NOEL08CWPURM', 9: 'NOEL09EFYHVA', 10: 'NOEL10CB5FEX', 11: 'NOEL1197DQ2Q', 12: 'NOEL12HGLXWB', 13: 'NOEL13SHAGAS',
           14: 'NOEL14GJCU5P', 15: 'NOEL15WE5DJ2', 16: 'NOEL16BXE4RC', 17: 'NOEL17SYZASH', 20: 'NOEL20W4UEPT', 21: 'NOEL21S93K8F',
           22: 'NOEL225W87F5', 24: 'NOEL24D8HGM4', c: 'NOELHBMS2HV2' },
  // soin offert (identifiant de variante) : Hydra Balance, Gelée Lumi-Bloom, Spot Control, Luminescence Jour
  offerts: { 5: '60320959398233', 12: '59324234891609', 20: '60320817447257', 24: '59324221129049', c: '60320959398233' },
  nomsOfferts: { 5: 'Hydra Balance', 12: 'Gelée Lumi-Bloom', 20: 'Spot Control', 24: 'Luminescence Jour', c: 'Hydra Balance' },
  feminins: [12],
  // montant d'achat minimum pour recevoir le soin offert (réglé pareil dans Shopify)
  minis: { 12: 70, 20: 70, 24: 80 },
  livraison: [1, 8],
  fraisPort: 5.90,   // ✏️ frais de livraison habituels (pour comparer la livraison offerte avec un autre code)
  // boule de bain (produit à 0 €) offerte dès 2 soins achetés, le 19
  boule: { jour: 19, produit: '16814926922073', nom: 'Évasion botanique', mini: 'https://elkhabskincare.github.io/elkhab-site/calendrier-mini-boule.webp' },
  // −30 % sur un soin de la sélection (pastille rouge sur ces soins, partout sur le site, ce jour-là)
  selections: {
    4:  ['bright-control', 'age-lift', 'cellular-reveal', 'hydra-balance', 'gelee-lumibloom'],
    22: ['calm-balance-jour', 'ceramide-night-restore', 'cellular-renew', 'lumibloom-niac-5', 'eye-lift', 'glyco-balance', 'bakuchiol-elixir']
  },
  bloom: ['gelee-lumibloom', 'lumibloom-niac-5']   // les autres soins des sélections sont des Balance
};
function ebCalSession(k, v){ try { if(v === undefined) return sessionStorage.getItem(k); if(v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch(e){ return null; } }
function ebCalAujourdhui(){
  try { return new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
  catch(e){ return ''; }
}
// Essai avant le 1er décembre : ?calendrier-essai=JJ&code=CODE (code d'essai créé dans Shopify, actif aujourd'hui) — pour cette visite seulement
(function(){
  try {
    const q = new URLSearchParams(location.search), j = q.get('calendrier-essai');
    if(j === null) return;
    // seulement avant le 1er décembre, et avec un code d'essai : pendant le jeu, il faut avoir ouvert sa case
    const avant = ebCalAujourdhui() < '2026-12-01', codeEssai = (q.get('code') || '').trim().toUpperCase();
    if(avant && codeEssai && /^\d{1,2}c?$/.test(j)) ebCalSession('ebcal_essai', j + '|' + codeEssai); else ebCalSession('ebcal_essai', null);
    const u = new URL(location.href); u.searchParams.delete('calendrier-essai'); u.searchParams.delete('code');
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
  } catch(e){}
})();
function ebCalGain(){
  let jour, collab, date, codeEssai = '';
  const essai = ebCalAujourdhui() < '2026-12-01' ? ebCalSession('ebcal_essai') : null;
  if(essai){
    const p = essai.split('|'); jour = parseInt(p[0], 10); collab = /c$/.test(p[0]); codeEssai = p[1] || ''; date = 'essai-' + p[0];
  } else {
    const m = document.cookie.match(/(?:^|;\s*)eb_calendrier=(\d{4})-12-(\d{2})(-c)?/);
    if(!m) return null;
    date = m[1] + '-12-' + m[2];
    if(date !== ebCalAujourdhui()) return null;   // le gain ne vaut que le jour même
    jour = parseInt(m[2], 10); collab = !!m[3];
  }
  if(!(jour >= 1 && jour <= 24)) return null;
  const cle = collab && (jour === 7 || jour === 8) ? 'c' : jour;
  return {
    jour: jour, cle: cle, date: date,
    code: codeEssai === '-' ? '' : (codeEssai || EB_CAL.codes[cle] || ''),   // « - » : essai d'un jour sans code (le 19)
    offert: EB_CAL.offerts[cle] || '', nomOffert: EB_CAL.nomsOfferts[cle] || '',
    offerte: EB_CAL.feminins.indexOf(cle) > -1, mini: EB_CAL.minis[cle] || 0,
    boule: cle === EB_CAL.boule.jour,
    livraison: EB_CAL.livraison.indexOf(cle) > -1,
    selection: EB_CAL.selections[cle] || null
  };
}
function ebCalAttribut(l){ return ((l && l.attributes) || []).filter(function(a){ return a.key === '_calendrier'; })[0]; }
function ebCalEstOffert(l){ const a = ebCalAttribut(l); return !!a && a.value === 'offert'; }
function ebCalEstBoule(m){
  return String((m && m.product && m.product.id) || '').split('/').pop() === EB_CAL.boule.produit
    || /^boule de bain/.test(ebEchNorm(m && m.product && m.product.title));
}
function ebCalEstSonCode(code){
  const g = ebCalGain(); code = String(code || '').toUpperCase();
  if(g && g.code === code) return true;
  return Object.keys(EB_CAL.codes).some(function(k){ return EB_CAL.codes[k] === code; });
}
function ebCalCodePresent(c, g){ return !!(c && g && g.code && (c.discountCodes || []).some(function(d){ return d.code.toUpperCase() === g.code; })); }
function ebCalCodeEnPlace(c){ const g = ebCalGain(); return !!(c && g && g.code && (c.discountCodes || []).some(function(d){ return d.code.toUpperCase() === g.code && d.applicable; })); }
function ebCalLivraisonOfferte(){ const g = ebCalGain(); return !!(g && g.livraison && ebCalCodeEnPlace(ebDernierPanier)); }
function ebCalRefuser(){ const g = ebCalGain(); if(g) ebCalSession('ebcal_refus', g.date + '|' + g.cle); }
function ebCalLignes(c){ return c ? c.lines.edges.map(function(e){ return e.node; }) : []; }
function ebCalAchats(c){   // soins, routines et coffrets achetés (sans échantillon, boule ni soin offert)
  return ebCalLignes(c).filter(function(l){ return !ebEchEstEchantillon(l.merchandise) && !ebCalEstOffert(l); })
    .reduce(function(n, l){ return n + l.quantity; }, 0);
}
function ebCalMontant(c){   // montant des soins achetés (sans échantillon, boule ni soin offert)
  return ebCalLignes(c).filter(function(l){ return !ebEchEstEchantillon(l.merchandise) && !ebCalEstOffert(l); })
    .reduce(function(n, l){ return n + (parseFloat(l.merchandise.price.amount) || 0) * l.quantity; }, 0);
}
function ebCalAssez(c, g){ return g && g.mini ? ebCalMontant(c) >= g.mini - 0.001 : ebCalAchats(c) > 0; }
function ebCalOffertRemise(l){   // le soin offert est-il vraiment à 0 € ?
  let r = 0; (l.discountAllocations || []).forEach(function(a){ r += parseFloat(a.discountedAmount.amount) || 0; });
  return r >= (parseFloat(l.merchandise.price.amount) || 0) * l.quantity - 0.01;
}
// Valeur d'une réduction pour la cliente (le soin offert compte s'il est bien à 0 € ; la livraison offerte compte si elle paierait le port)
function ebCalValeur(c, avecSurprise){
  let r = 0;
  (c.discountAllocations || []).forEach(function(a){ r += parseFloat(a.discountedAmount.amount) || 0; });
  let brut = 0;
  ebCalLignes(c).forEach(function(l){
    brut += (parseFloat(l.merchandise.price.amount) || 0) * l.quantity;
    if(!avecSurprise && ebCalEstOffert(l)) return;   // sans la surprise, le soin offert sera retiré
    (l.discountAllocations || []).forEach(function(a){ r += parseFloat(a.discountedAmount.amount) || 0; });
  });
  const g = ebCalGain();
  if(avecSurprise && g && g.livraison && ebCalCodeEnPlace(c) && brut - r < EB_SEUIL_LIVRAISON) r += EB_CAL.fraisPort;
  return r;
}

// La surprise ou un autre code (tapé par la cliente, lien du Skin ID…) : on garde le plus avantageux.
// Renvoie null si le calendrier n'est pas en jeu (le panier fait alors comme d'habitude).
async function ebCalArbitrer(code){
  const g = ebCalGain();
  if(!g || !g.code || !cartId || code === g.code) return null;
  let c = await ebCartFetch(); if(!c) return null;
  if(!ebCalCodePresent(c, g)) c = (await ebCartSetCode([g.code])) || c;
  const vCal = ebCalCodeEnPlace(c) ? ebCalValeur(c, true) : 0;
  const c2 = await ebCartSetCode([code]);
  const dc = c2 && (c2.discountCodes || []).filter(function(d){ return d.code.toUpperCase() === code; })[0];
  if(!c2 || !dc || !dc.applicable){
    const c3 = await ebCartSetCode([g.code]);
    return { cart: c3 || c, ok: false, message: 'Ce code n\'est pas valide ou ne s\'applique pas à votre panier.' };
  }
  const vCli = ebCalValeur(c2, false);
  if(vCli > vCal){
    if(code !== EB_CODE_BIENVENUE) ebCalSession('ebcal_cede', g.date);   // la cliente garde son code pour aujourd'hui
    let c4 = c2;
    for(const l of ebCalLignes(c2).filter(ebCalEstOffert)){ c4 = (await ebCartRemoveLine(l.id)) || c4; }
    return { cart: c4, ok: true, message: '' };
  }
  const c5 = await ebCartSetCode([g.code]);
  return { cart: c5 || c, ok: false, message: 'Votre surprise du calendrier est déjà appliquée. Elle est plus avantageuse que ce code.' };
}
async function ebCalCodeClient(code){
  const r = await ebEnFile(function(){ return ebCalArbitrer(code); });
  if(!r) return null;
  if(r.cart) ebRenderCart(r.cart);
  return { ok: r.ok, message: r.message };
}

// Mise en place automatique : code du jour, soin offert, boule de bain
let ebCalEnCours = false, ebCalDejaTente = {};
function ebCalSync(cart){
  if(ebCalEnCours || !cart) return;
  const g = ebCalGain();
  const marques = ebCalLignes(cart).filter(function(l){ return !!ebCalAttribut(l); });
  if(!g && !marques.length) return;
  ebCalEnCours = true;
  ebEnFile(async function(){
    try { await ebCalSyncDirect(ebDernierPanier || cart); }
    catch(err){ console.error('ELKHA.B panier — calendrier :', err); }
    ebCalEnCours = false;
  });
}
async function ebCalSyncDirect(cart){
  const g = ebCalGain();
  let c = cart, change = false;
  const achats = ebCalAchats(c);
  const cede = !!g && ebCalSession('ebcal_cede') === g.date;
  const refus = !!g && ebCalSession('ebcal_refus') === g.date + '|' + g.cle;
  // 1) le code du jour (une seule tentative par état du panier : jamais de boucle)
  if(g && g.code && !cede && achats > 0 && !ebCalCodePresent(c, g)){
    const cleTente = g.code + '|' + c.id + '|' + c.totalQuantity;
    if(!ebCalDejaTente[cleTente]){
      ebCalDejaTente[cleTente] = true;
      const autre = (c.discountCodes || []).filter(function(d){ return d.applicable && d.code.toUpperCase() !== g.code; })[0];
      if(autre){
        const r = await ebCalArbitrer(autre.code.toUpperCase());
        if(r && r.cart){ c = r.cart; change = true; }
      } else {
        const n = await ebCartSetCode([g.code]);
        if(n){ c = n; change = true; }
      }
    }
  }
  // 2) le soin offert (dès le montant minimum du jour, sinon dès le premier soin)
  const veutOffert = !!(g && g.offert && !cede && !refus && ebCalAssez(c, g) && ebCalCodePresent(c, g));
  let offerts = ebCalLignes(c).filter(ebCalEstOffert);
  if(veutOffert && !offerts.length){
    const cleTente = 'offert|' + c.id + '|' + c.totalQuantity;
    if(!ebCalDejaTente[cleTente]){
      ebCalDejaTente[cleTente] = true;
      const n = await ebCartAddLine(g.offert, 1, [{ key: '_calendrier', value: 'offert' }]);
      if(n){ c = n; change = true; }
      offerts = ebCalLignes(c).filter(ebCalEstOffert);
      // Shopify ne l'offre pas (code refusé…) : on le retire aussitôt, il ne doit jamais être payé
      for(const l of offerts){ if(!ebCalOffertRemise(l)){ c = (await ebCartRemoveLine(l.id)) || c; } }
      offerts = ebCalLignes(c).filter(ebCalEstOffert);
    }
  }
  for(const l of offerts){
    const bon = veutOffert && String(l.merchandise.id).split('/').pop() === g.offert;
    if(!bon){ c = (await ebCartRemoveLine(l.id)) || c; change = true; }
    else if(l.quantity !== 1){ c = (await ebCartUpdateLineQuantity(l.id, 1)) || c; change = true; }
  }
  // 3) la boule de bain (dès 2 soins achetés, un coffret compte pour 2)
  const veutBoule = !!(g && g.boule && !refus && ebEchantillonEtat(c).nb >= 2);
  const boules = ebCalLignes(c).filter(function(l){ return ebCalEstBoule(l.merchandise); });
  if(veutBoule && !boules.length){
    const v = await ebCalVarianteBoule();
    const cleTente = 'boule|' + c.id + '|' + c.totalQuantity;
    if(v && !ebCalDejaTente[cleTente]){
      ebCalDejaTente[cleTente] = true;
      const n = await ebCartAddLine(v, 1, [{ key: '_calendrier', value: 'boule' }]);
      if(n){ c = n; change = true; }
    }
  }
  for(const l of boules){
    const a = ebCalAttribut(l);
    if(!a) continue;   // ajoutée par quelqu'un d'autre (récompense…) : on n'y touche pas
    if(!veutBoule){ c = (await ebCartRemoveLine(l.id)) || c; change = true; }
    else if(l.quantity !== 1){ c = (await ebCartUpdateLineQuantity(l.id, 1)) || c; change = true; }
  }
  if(change && c) ebRenderCart(c);
}
// La boule est retrouvée à partir de son numéro de produit (gardé pour la visite)
async function ebCalVarianteBoule(){
  const deja = ebCalSession('ebcal_boule_v'); if(deja) return deja;
  try {
    const r = await shopifyFetch('query p($id: ID!) { product(id: $id) { variants(first: 1) { nodes { id } } } }',
      { id: 'gid://shopify/Product/' + EB_CAL.boule.produit });
    const n = r && r.data && r.data.product && r.data.product.variants.nodes[0];
    const v = n ? String(n.id).split('/').pop() : '';
    if(v) ebCalSession('ebcal_boule_v', v);
    return v;
  } catch(e){ return ''; }
}

// Petite ligne sous la liste (comme l'échantillon) : boule de bain ajoutée / en attente, soin offert en attente
function ebCalZone(cart){
  const footer = document.querySelector('#ebCartPanel .eb-cart-footer');
  if(!footer) return;
  let zone = document.getElementById('ebCalZone');
  if(!zone){ zone = document.createElement('div'); zone.id = 'ebCalZone'; zone.className = 'eb-cart-echantillon'; }
  const avant = document.getElementById('ebCartPromo') || footer.querySelector('.eb-cart-total');
  if(zone.parentNode !== footer || zone.nextSibling !== avant) footer.insertBefore(zone, avant || null);
  const g = ebCalGain();
  const cede = !!g && ebCalSession('ebcal_cede') === g.date;
  const refus = !!g && ebCalSession('ebcal_refus') === g.date + '|' + g.cle;
  let html = '';
  if(cart && g && g.boule && !refus){
    const nb = ebEchantillonEtat(cart).nb, ok = nb >= 2;
    zone.classList.toggle('eb-ech-attente', !ok);
    html = '<span class="eb-ech-mini"><img src="' + EB_CAL.boule.mini + '" alt="Boule de bain ' + EB_CAL.boule.nom + ' ELKHA.B" loading="lazy"></span>'
      + '<span class="eb-ech-txt">' + (ok
        ? '<b>Boule de bain offerte</b>Votre surprise du calendrier, ' + EB_CAL.boule.nom + ', est ajoutée à votre commande.'
        : '<b>Une boule de bain vous attend</b>Votre surprise du calendrier vous est offerte dès votre deuxième soin.') + '</span>';
  } else if(cart && g && g.offert && !cede && !refus && !ebCalAssez(cart, g) && cart.lines.edges.length){
    zone.classList.add('eb-ech-attente');
    const e = g.offerte ? 'e' : '', il = g.offerte ? 'Elle' : 'Il';
    html = '<span class="eb-ech-txt"><b>Votre ' + g.nomOffert + ' offert' + e + '</b>' + (g.mini
      ? il + ' s\'ajoutera à votre commande dès ' + g.mini + '\u00a0€ d\'achat. Plus que ' + ebFormatPrice(g.mini - ebCalMontant(cart)) + '.'
      : il + ' s\'ajoutera à votre commande dès votre premier soin.') + '</span>';
  }
  zone.innerHTML = html;
  zone.style.display = html ? 'flex' : 'none';
}

// Pastilles « −30 % CALENDRIER » sur les soins de la sélection, seulement pour celles qui ont ouvert la case
(function(){
  function demarrer(){
    const g = ebCalGain(); if(!g || !g.selection) return;
    const st = document.createElement('style');
    st.textContent = '.eb-cal-pastille{position:absolute;top:9px;right:9px;z-index:3;width:50px;height:50px;border-radius:50%;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;font-family:Montserrat,sans-serif;'
      + 'background:radial-gradient(ellipse 60% 30% at 50% 14%,rgba(255,255,255,.24),rgba(255,255,255,0) 70%),radial-gradient(circle at 50% 36%,#c8263d 0%,#b01b30 28%,#8a1226 55%,#5c0a19 82%,#3e0510 100%);'
      + 'box-shadow:inset 0 1px 1px rgba(255,255,255,.22),0 2px 6px rgba(70,5,18,.18)}'
      + '.eb-cal-pastille b{font-size:13.5px;font-weight:600;letter-spacing:.2px;line-height:1}'
      + '.eb-cal-pastille i{font-style:normal;font-size:5.6px;letter-spacing:.5px;font-weight:600;margin-top:2px;opacity:.9}'
      + '#ebCalSel{position:fixed;inset:0;z-index:2147483000;display:none}#ebCalSel.ouvert{display:block}'
      + '#ebCalSel .fond{position:absolute;inset:0;background:rgba(0,0,0,.12)}'
      + '#ebCalSel .pan{position:absolute;top:0;right:0;height:100%;width:min(420px,92vw);background:rgba(246,244,240,.92);-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px);overflow:auto;padding:26px 22px 30px;box-sizing:border-box;font-family:Montserrat,sans-serif;color:#2b1a17}'
      + '#ebCalSel h2{font-size:13px;letter-spacing:2.5px;font-weight:600;margin:0 30px 6px 0}#ebCalSel p{font-size:12.5px;line-height:1.55;margin:0 0 18px;color:#6b4a3e}'
      + '#ebCalSel .x{position:absolute;top:18px;right:16px;background:none;border:0;font-size:22px;line-height:1;cursor:pointer;color:#2b1a17}'
      + '#ebCalSel a{display:flex;align-items:center;gap:14px;text-decoration:none;color:inherit;padding:10px 0;border-top:1px solid rgba(43,26,23,.08)}'
      + '#ebCalSel .ph{position:relative;flex:0 0 74px;height:74px;border-radius:10px;background:#ECE5DB;overflow:hidden}#ebCalSel .ph img{width:100%;height:100%;object-fit:contain}'
      + '#ebCalSel .ph .eb-cal-pastille{top:3px;right:3px;width:30px;height:30px}#ebCalSel .ph .eb-cal-pastille b{font-size:8px}#ebCalSel .ph .eb-cal-pastille i{display:none}'
      + '#ebCalSel .n{font-size:11.5px;font-weight:600;letter-spacing:.6px;text-transform:uppercase}#ebCalSel .s{font-size:11.5px;color:#6b4a3e;margin-top:3px}#ebCalSel .p{font-size:12px;margin-top:4px}';
    document.head.appendChild(st);
    const PASTILLE = '<span class="eb-cal-pastille"><b>–30&nbsp;%</b><i>CALENDRIER</i></span>';
    let attente = null;
    function poser(){
      attente = null;
      document.querySelectorAll('[data-fiche]').forEach(function(el){
        if(g.selection.indexOf(el.getAttribute('data-fiche')) < 0 || el.closest('#ebCalSel')) return;
        const img = el.querySelector('img'); if(!img) return;   // seulement les vignettes avec photo
        const cadre = img.parentElement;
        if(cadre.querySelector(':scope > .eb-cal-pastille')) return;
        if(getComputedStyle(cadre).position === 'static') cadre.style.position = 'relative';
        cadre.insertAdjacentHTML('beforeend', PASTILLE);
      });
    }
    poser();
    new MutationObserver(function(){ if(!attente) attente = setTimeout(poser, 150); }).observe(document.body, { childList: true, subtree: true });
    // « Voir la sélection » (lien de la carte du calendrier) : petit panneau avec les soins de la sélection
    let q; try { q = new URLSearchParams(location.search); } catch(e){ return; }
    if(!q.get('selection')) return;
    try { const u = new URL(location.href); u.searchParams.delete('selection'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch(e){}
    ebChargerFichesPanier();
    function ouvrir(essais){
      const P = window.EB_PRODUITS;
      if((!P || g.selection.some(function(id){ return !P[id]; })) && essais > 0){ setTimeout(function(){ ouvrir(essais - 1); }, 300); return; }
      const box = document.createElement('div'); box.id = 'ebCalSel';
      let liste = '';
      g.selection.forEach(function(id){
        const p = P && P[id]; if(!p) return;
        const md = p.media || {}, photo = ebPhotoTaille(md.miniature || (md.images || [])[0] || md.image || '');
        const site = EB_CAL.bloom.indexOf(id) > -1 ? 'https://bloom.elkhab.com/?fiche=' : 'https://balance.elkhab.com/?fiche=';
        liste += '<a href="' + site + id + '" data-fiche="' + id + '"><span class="ph">' + (photo ? '<img src="' + photo + '" alt="' + p.nom + ' ELKHA.B" loading="lazy">' : '') + PASTILLE + '</span>'
          + '<span><span class="n">' + p.nom + '</span>' + (p.sousTitre ? '<span class="s" style="display:block">' + p.sousTitre + '</span>' : '') + '<span class="p" style="display:block">' + (p.prix || '') + '</span></span></a>';
      });
      box.innerHTML = '<div class="fond"></div><div class="pan" role="dialog" aria-label="La sélection du calendrier"><button class="x" type="button" aria-label="Fermer">×</button>'
        + '<h2>LA SÉLECTION DU JOUR</h2><p>Aujourd\'hui, dès 2 soins achetés, le soin de la sélection de votre panier passe à −30 %.</p>' + liste + '</div>';
      document.body.appendChild(box);
      requestAnimationFrame(function(){ box.classList.add('ouvert'); });
      const fermer = function(){ box.classList.remove('ouvert'); };
      box.querySelector('.fond').addEventListener('click', fermer);
      box.querySelector('.x').addEventListener('click', fermer);
      box.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', fermer); });
    }
    ouvrir(20);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();

// ── Champ « Code promo » dans le panier ──
let ebCartCodeActif = '';
function ebCartPromoZone(cart, reduction){
  const footer = document.querySelector('#ebCartPanel .eb-cart-footer');
  if(!footer) return;
  let zone = document.getElementById('ebCartPromo');
  if(!zone){
    zone = document.createElement('div');
    zone.id = 'ebCartPromo';
    zone.className = 'eb-cart-promo';
    zone.innerHTML = '<div class="eb-cart-promo-lien">Vous avez un code promo ?</div>'
      + '<div class="eb-cart-promo-form"><input type="text" placeholder="Votre code" autocomplete="off" autocapitalize="characters" spellcheck="false"><button type="button">Appliquer</button></div>'
      + '<div class="eb-cart-promo-err"></div>'
      + '<div class="eb-cart-promo-ok">Code appliqué · <strong class="eb-cart-promo-montant"></strong></div>';
    const total = footer.querySelector('.eb-cart-total');
    footer.insertBefore(zone, total || null);
    const champ = zone.querySelector('input');
    const btn = zone.querySelector('.eb-cart-promo-form button');
    const err = zone.querySelector('.eb-cart-promo-err');
    async function appliquer(){
      const code = champ.value.trim().toUpperCase();
      err.style.display = 'none'; err.classList.remove('doux');
      if(!code || !cartId) return;
      btn.disabled = true; btn.textContent = '…';
      try {
        if(/[?&]promo=debug/.test(location.search)){
          const brut = await ebCartDebugCode([code]);
          err.style.cssText = 'display:block;color:#000;font-size:10px;word-break:break-all;white-space:pre-wrap;max-height:220px;overflow:auto;background:#fff;border:1px solid #ddd;padding:6px';
          err.textContent = 'DIAGNOSTIC — ' + JSON.stringify(brut, null, 1);
          btn.disabled = false; btn.textContent = 'Appliquer';
          return;
        }
        const cal = await ebCalCodeClient(code);
        if(cal){
          if(cal.ok) champ.value = '';
          err.classList.toggle('doux', !cal.ok && /^Votre surprise/.test(cal.message || ''));
          if(cal.message){ err.textContent = cal.message; err.style.display = 'block'; }
          btn.disabled = false; btn.textContent = 'Appliquer';
          return;
        }
        // le code tapé remplace l'offre automatique ; s'il est refusé ou moins avantageux, l'offre revient
        const avant = await ebEnFile(function(){ return ebCartFetch(); });
        const codesAvant = ((avant && avant.discountCodes) || []).filter(function(d){ return d.applicable; }).map(function(d){ return d.code.toUpperCase(); });
        const valAvant = avant ? ebCalValeur(avant, true) : 0;
        const c = await ebEnFile(function(){ return ebCartSetCode([code]); });
        const dc = c && (c.discountCodes || []).filter(function(d){ return d.code.toUpperCase() === code; })[0];
        if(c && dc && dc.applicable && !(codesAvant.indexOf(EB_CODE_BIENVENUE) >= 0 && ebCalValeur(c, true) < valAvant - 0.005)){
          champ.value = '';
          ebRenderCart(c);
        } else if(c && dc && dc.applicable){
          const c2 = await ebEnFile(function(){ return ebCartSetCode(codesAvant); }); if(c2) ebRenderCart(c2);
          champ.value = '';
          err.textContent = 'Votre ' + EB_NOM_OFFRE + ' est plus avantageuse, nous l\'avons gardée pour vous.';
          err.classList.add('doux'); err.style.display = 'block';
        } else {
          if(c){ const c2 = await ebEnFile(function(){ return ebCartSetCode(codesAvant); }); if(c2) ebRenderCart(c2); }
          err.textContent = 'Ce code n\'est pas valide ou ne s\'applique pas à votre panier.';
          err.style.display = 'block';
        }
      } catch(e){
        err.textContent = 'Un souci est survenu. Merci de réessayer.';
        err.style.display = 'block';
      }
      btn.disabled = false; btn.textContent = zone.classList.contains('applique') ? 'Retirer' : 'Appliquer';
    }
    // une seule case : « Appliquer » devient « Retirer » quand un code est en place
    async function retirer(){
      err.style.display = 'none';
      btn.disabled = true;
      ebCalSession('ebcal_cede', null);   // la surprise du calendrier revient (si la cliente a joué)
      ebBienvenueTente = {};   // un code tapé retiré : l'offre de lancement peut revenir toute seule
      const c = await ebEnFile(function(){ return ebCartSetCode([]); });
      champ.value = '';
      btn.disabled = false;
      if(c) ebRenderCart(c);
    }
    btn.addEventListener('click', function(){ if(zone.classList.contains('applique')) retirer(); else appliquer(); });
    champ.addEventListener('keydown', function(e){ if(e.key === 'Enter' && !zone.classList.contains('applique')){ e.preventDefault(); appliquer(); } });
  }
  if(!cart || !cart.lines.edges.length){ zone.style.display = 'none'; return; }
  zone.style.display = 'block';
  const calActif = !!ebCartCodeActif && ebCalEstSonCode(ebCartCodeActif);
  let calLigne = document.getElementById('ebCalPromo');
  if(!calLigne){ calLigne = document.createElement('div'); calLigne.id = 'ebCalPromo'; calLigne.className = 'eb-cal-promo'; zone.insertBefore(calLigne, zone.firstChild); }
  const autoActif = ebCartCodeActif === EB_CODE_BIENVENUE;   // offre automatique : jamais montrée comme un code
  calLigne.style.display = (calActif || autoActif) ? 'block' : 'none';
  if(calActif) calLigne.innerHTML = 'Surprise du calendrier appliquée' + (reduction > 0 ? ' · <strong>−' + ebFormatPrice(reduction) + '</strong>' : '');
  else if(autoActif) calLigne.innerHTML = (EB_OFFRE_LANCEMENT ? 'Offre de lancement' : 'Offre de bienvenue') + ' appliquée' + (reduction > 0 ? ' · <strong>−' + ebFormatPrice(reduction) + '</strong>' : '');
  const codeCliente = !!ebCartCodeActif && !calActif && !autoActif;
  zone.classList.toggle('applique', codeCliente);
  const champ = zone.querySelector('.eb-cart-promo-form input'), btn = zone.querySelector('.eb-cart-promo-form button');
  champ.readOnly = codeCliente;
  if(codeCliente){
    champ.value = ebCartCodeActif;
    zone.querySelector('.eb-cart-promo-montant').textContent = reduction > 0 ? '−' + ebFormatPrice(reduction) : 'offre en place';
  } else if(champ.readOnly === false && champ.value === ebCartCodeActif){ champ.value = ''; }
  if(!btn.disabled) btn.textContent = codeCliente ? 'Retirer' : 'Appliquer';
}

// Styles des miniatures du panier (ajoutés une seule fois)
function ebCartStylePhotos(){
  if(document.getElementById('eb-cart-photos-style')) return;
  const st = document.createElement('style');
  st.id = 'eb-cart-photos-style';
  st.textContent = ''
    + '.eb-cart-item.eb-cart-item-photo{display:flex;gap:14px;align-items:flex-start}'
    + '.eb-cart-barre{opacity:.5;font-weight:400;margin-right:2px}'
    // même vignette que la recherche : carré aux bords arrondis, le flacon entier jamais coupé
    + '.eb-cart-thumb{flex:0 0 60px;width:60px;height:60px;border-radius:10px;background:#f5f4f0;overflow:hidden}'
    + '.eb-cart-thumb img{display:block;width:100%;height:100%;object-fit:contain;object-position:50% 50%;transform:scale(.88);color:transparent}'
    + '.eb-cart-thumb img[src*="bloom-panier-"],.eb-cart-thumb img[src*="balance-panier-"]{transform:none}'   // photo panier déjà cadrée : pas de réduction
    + '.eb-cart-info{flex:1;min-width:0}'
    + '.eb-cart-echantillon{display:flex;align-items:center;gap:14px;margin:0 0 16px;padding:12px 0;border-bottom:1px solid #EBE5DB;font-family:Montserrat,sans-serif;text-align:left}'
    + '.eb-ech-mini{flex:0 0 60px;width:60px;height:60px;border-radius:10px;background:#f5f4f0;overflow:hidden}.eb-ech-mini img{display:block;width:100%;height:100%;object-fit:contain;object-position:50% 50%;transform:scale(.88)}'
    + '.eb-ech-txt{font-size:11.5px;line-height:1.55;letter-spacing:.02em;color:#4a453e}.eb-ech-txt b{display:block;font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;font-weight:600;color:#1d1b18;margin-bottom:3px}'
    + '.eb-cart-livraison{margin:0 0 16px}'
    + '.eb-cart-livraison-txt{font-family:Montserrat,sans-serif;font-size:11.5px;font-weight:400;letter-spacing:.02em;margin-bottom:8px;text-align:center}'
    + '.eb-cart-livraison-txt strong{font-weight:600}'
    + '.eb-cart-livraison-barre{height:3px;background:#EBE5DB;overflow:hidden}'
    + '.eb-cart-livraison-barre span{display:block;height:100%;width:0;background:#141414;transition:width .6s ease}'
    + '.eb-cart-livraison-note{font-family:Montserrat,sans-serif;font-size:9.5px;font-weight:300;opacity:.5;text-align:center;margin-top:6px}'
    + '.eb-cart-promo{margin:0 0 14px;font-family:Montserrat,sans-serif}'
    + '.eb-cart-promo-lien{font-family:Montserrat,sans-serif;font-size:11.5px;font-weight:400;color:#000}'   // la case est toujours visible : simple titre, pas un lien
    + '.eb-cart-promo-form{display:flex;align-items:stretch;gap:0;margin-top:8px;height:44px}'
    + '.eb-cart-promo-form input{flex:1;min-width:0;box-sizing:border-box;height:44px;margin:0;border:1px solid #000;border-right:0;background:#fff;padding:0 12px;font-family:Montserrat,sans-serif;font-size:16px;letter-spacing:.06em;text-transform:uppercase;border-radius:0;-webkit-appearance:none;outline:none;color:#000}'
    + '.eb-cart-promo-form button{box-sizing:border-box;height:44px;margin:0;border:1px solid #000;background:#000;color:#fff;padding:0 16px;font-family:Montserrat,sans-serif;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}'
    + '.eb-cart-promo-form button[disabled]{opacity:.5}'
    + '.eb-cart-promo-err{display:none;font-size:11px;color:#b3261e;margin-top:6px}'
    + '.eb-cart-promo-ok{display:none;font-size:11.5px;margin-top:6px;color:#1d1b18}'
    + '.eb-cart-promo-ok strong{font-weight:600}'
    + '.eb-cart-promo.applique .eb-cart-promo-ok{display:block}'
    + '.eb-cart-promo.applique .eb-cart-promo-form input{background:#f6f4f0;color:#000;font-weight:600}'
    + '.eb-cart-promo.applique .eb-cart-promo-form button{background:#fff;color:#000}'
    // calendrier des fêtes
    + '.eb-cal-promo{font-size:12px;margin:0 0 10px;color:#1d1b18}.eb-cal-promo strong{font-weight:600}'
    + '.eb-cart-promo-err.doux{color:#4a453e}'
    + '.eb-cart-item-variant.eb-cal-offert{color:#8a1226;font-weight:500}'
    // case quantité discrète : − [1] +, petite case gris clair aux coins arrondis, juste avant le prix
    // (zone de toucher des − et + agrandie sans changer leur taille à l'écran)
    + '.eb-cart-qp{display:flex;align-items:center;min-width:0}'
    + '.eb-cart-qty{display:inline-flex;align-items:center;gap:2px;margin-right:10px;font-family:Montserrat,sans-serif}'
    + '.eb-cart-qty button{position:relative;border:0;background:none;padding:0;width:18px;height:22px;font-size:14px;font-weight:400;line-height:1;color:#000;cursor:pointer;font-family:Montserrat,sans-serif;-webkit-tap-highlight-color:transparent}'
    + '.eb-cart-qty button::after{content:"";position:absolute;inset:-10px -6px}'
    + '.eb-cart-qty button[disabled]{opacity:.25;cursor:default}'
    + '.eb-cart-qty span{min-width:22px;height:22px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(0,0,0,.22);border-radius:4px;font-size:11.5px;font-weight:600;background:rgba(255,255,255,.35)}';
  document.head.appendChild(st);
}

function ebRenderCart(cart, attemptsLeft){
  attemptsLeft = attemptsLeft === undefined ? 15 : attemptsLeft;
  if(cart) ebDernierPanier = cart;
  const countEl = document.getElementById('ebCartCount');
  const itemsEl = document.getElementById('ebCartItems');
  const totalEl = document.getElementById('ebCartTotal');
  if(!countEl || !itemsEl || !totalEl){
    if(attemptsLeft <= 0){
      console.error('ELKHA.B panier — éléments du panier introuvables sur cette page après plusieurs tentatives');
      return;
    }
    // Le menu n'est peut-être pas encore chargé (Embed placé plus bas sur la page) :
    // on réessaie un peu plus tard au lieu d'abandonner silencieusement
    setTimeout(function(){ ebRenderCart(cart, attemptsLeft - 1); }, 300);
    return;
  }

  const qty = cart ? cart.lines.edges.reduce(function(n, e){ return n + (ebEchEstEchantillon(e.node.merchandise) ? 0 : e.node.quantity); }, 0) : 0;
  countEl.textContent = qty;
  try { document.dispatchEvent(new CustomEvent('eb-panier', { detail: window.ebCartVariantes() })); } catch(e){}
  countEl.style.display = qty > 0 ? 'flex' : 'none';

  if(!cart || qty === 0){
    itemsEl.innerHTML = '<div class="eb-cart-empty">Votre panier est vide.</div>';
    totalEl.textContent = ebFormatPrice(0);
    ebCartCodeActif = '';
    ebCartLivraison(0);
    ebCartPromoZone(null, 0);
    ebCartEchantillonZone(null);
    ebCalZone(null);
    if(cart){ ebEchantillonSync(cart); ebCalSync(cart); }
    return;
  }

  ebCartStylePhotos();
  let html = '';
  cart.lines.edges.forEach(function(edge){
    const line = edge.node;
    const m = line.merchandise;
    if(ebEchEstEchantillon(m)) return;   // l'échantillon s'affiche à part, sous la liste
    // Miniature : la photo du site (1re photo de la fiche, ou celle de la teinte), toujours à jour ;
    // sinon (fiches pas chargées sur cette page) la photo de la variante dans Shopify, puis la photo principale du produit
    const photoSite = ebFichesAJour() ? ebPhotoSite(m.id) : '';
    if(!photoSite) ebChargerFichesPanier();
    const imgUrl = ebPhotoTaille(photoSite || (m.image && m.image.url) || (m.product.featuredImage && m.product.featuredImage.url) || '');
    html += '<div class="eb-cart-item eb-cart-item-photo">';
    html += '<div class="eb-cart-thumb">' + (imgUrl ? '<img src="' + imgUrl + '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">' : '') + '</div>';
    html += '<div class="eb-cart-info">';
    html += '<div class="eb-cart-item-title">' + m.product.title + '</div>';
    // « Default », « Default Title » ou « Default / Default / Default » (lots) : rien à afficher
    if(m.title && !m.title.split(' / ').every(function(t){ return t === 'Default' || t === 'Default Title'; })){
      html += '<div class="eb-cart-item-variant">' + m.title + '</div>';
    }
    if(ebCalEstOffert(line)) html += '<div class="eb-cart-item-variant eb-cal-offert">Surprise du calendrier</div>';
    const offre = ebCalEstOffert(line) ? null : ebRemiseAuto(line);
    if(offre && offre.montant > 0 && offre.titre) html += '<div class="eb-cart-item-variant eb-cart-offre">' + offre.titre + '</div>';
    html += '<div class="eb-cart-item-bottom">';
    // Quantité : case avec − et + (pas pour les cadeaux, offerts en un seul exemplaire)
    const cadeau = ebCalEstOffert(line) || ebCalEstBoule(m);
    const qte = cadeau ? 'Qté ' + line.quantity + ' — ' : '';
    html += '<div class="eb-cart-qp">';   // case quantité + prix, côte à côte ; la poubelle reste à droite
    if(!cadeau){
      html += '<div class="eb-cart-qty" role="group" aria-label="Quantité">'
        + '<button type="button" onclick="ebCartQty(\'' + line.id + '\', ' + (line.quantity - 1) + ')" aria-label="Retirer un"' + (line.quantity <= 1 ? ' disabled' : '') + '>−</button>'
        + '<span>' + line.quantity + '</span>'
        + '<button type="button" onclick="ebCartQty(\'' + line.id + '\', ' + (line.quantity + 1) + ')" aria-label="Ajouter un"' + (line.quantity >= 10 ? ' disabled' : '') + '>+</button>'
        + '</div>';
    }
    const separes = ebPrixSepares(m.id);
    if(ebCalEstOffert(line) && ebCalCodeEnPlace(cart)){
      html += '<span class="eb-cart-item-price">' + qte + '<s class="eb-cart-barre">' + ebFormatPrice(m.price.amount * line.quantity) + '</s> Offert</span>';
    } else if(ebRemiseAuto(line).montant > 0){
      // Réduction automatique Shopify sur ce soin (ex. Black Week) : prix normal barré, prix réduit, et le nom de l'offre dessous
      const ra = ebRemiseAuto(line), brutLigne = m.price.amount * line.quantity;
      html += '<span class="eb-cart-item-price">' + qte + '<s class="eb-cart-barre">' + ebFormatPrice(brutLigne) + '</s> ' + ebFormatPrice(Math.max(0, brutLigne - ra.montant)) + '</span>';
    } else
    html += '<span class="eb-cart-item-price">' + qte + '' + (separes ? '<s class="eb-cart-barre">' + ebFormatPrice(separes * line.quantity) + '</s> ' : '') + ebFormatPrice(m.price.amount * line.quantity) + '</span>';
    html += '</div>';
    html += '<button class="eb-cart-remove" onclick="ebCartRemoveClick(\'' + line.id + '\', 1' + (ebCalEstOffert(line) ? ', 1' : '') + ')" aria-label="Supprimer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"></path><path d="M9 7V4h6v3"></path><path d="M6 7l1 13h10l1-13"></path></svg></button>';
    html += '</div></div></div>';
  });
  itemsEl.innerHTML = html;
  // Réductions (code promo) : sur les articles et sur la commande, calculées par Shopify
  let reduction = 0;
  (cart.discountAllocations || []).forEach(function(a){ reduction += parseFloat(a.discountedAmount.amount) || 0; });
  cart.lines.edges.forEach(function(e){ (e.node.discountAllocations || []).forEach(function(a){ reduction += parseFloat(a.discountedAmount.amount) || 0; }); });
  const codeOk = (cart.discountCodes || []).filter(function(d){ return d.applicable; })[0];
  ebCartCodeActif = codeOk ? codeOk.code.toUpperCase() : '';
  let brut = 0;
  cart.lines.edges.forEach(function(e){ brut += (parseFloat(e.node.merchandise.price.amount) || 0) * e.node.quantity; });
  const aPayer = Math.max(0, Math.round((brut - reduction) * 100) / 100);
  totalEl.textContent = ebFormatPrice(aPayer);
  const libelle = totalEl.parentElement && totalEl.parentElement.firstElementChild;
  if(libelle && libelle !== totalEl) libelle.textContent = reduction > 0 ? 'Total' : 'Sous-total';
  ebCartPromoZone(cart, reduction);
  ebCartLivraison(aPayer);
  ebCartEchantillonZone(cart);
  ebCalZone(cart);
  ebEchantillonSync(cart);
  ebBienvenueSync(cart);
  ebCalSync(cart);
}

// Code de bienvenue ajouté tout seul : panier avec au moins un soin, aucun autre code, la cliente ne l'a pas retiré.
// La surprise du calendrier (si la cliente a joué) est comparée ensuite : le plus avantageux est gardé.
let ebBienvenueTente = {};
function ebBienvenueSync(cart){
  if(!cart || !cartId || !cart.lines.edges.length) return;
  if((cart.discountCodes || []).length) return;
  if(ebCalSession('eb_bienvenue_non') === '1') return;
  if(ebCalAchats(cart) === 0) return;
  const cle = cart.id + '|' + cart.totalQuantity;
  if(ebBienvenueTente[cle]) return;
  ebBienvenueTente[cle] = true;
  ebEnFile(async function(){
    const c = await ebCartSetCode([EB_CODE_BIENVENUE]);
    if(!c) return;
    const dc = (c.discountCodes || []).filter(function(d){ return d.code.toUpperCase() === EB_CODE_BIENVENUE; })[0];
    if(dc && dc.applicable){ ebRenderCart(c); return; }
    const c2 = await ebCartSetCode([]);   // non valable (déjà utilisé…) : on ne le laisse pas traîner
    if(c2) ebRenderCart(c2);
  });
}

window.ebCartRemoveClick = function(lineId, currentQuantity, surprise){
  if(surprise) ebCalRefuser();
  return ebEnFile(async function(){
    const cart = currentQuantity > 1
      ? await ebCartUpdateLineQuantity(lineId, currentQuantity - 1)
      : await ebCartRemoveLine(lineId);
    if(cart){ ebRenderCart(cart); }
  });
};

// Case quantité du panier : − / + (0 = retirer la ligne)
window.ebCartQty = function(lineId, quantite){
  quantite = Math.max(0, Math.min(10, parseInt(quantite, 10) || 0));
  return ebEnFile(async function(){
    const cart = quantite > 0 ? await ebCartUpdateLineQuantity(lineId, quantite) : await ebCartRemoveLine(lineId);
    if(cart){ ebRenderCart(cart); }
  });
};

window.ebCartAddItem = ebCartAddItem;
// les soins présents dans le panier (identifiants de variantes, sans l'échantillon offert)
window.ebCartVariantes = function(){
  const c = ebDernierPanier;
  if(!c || !c.lines) return [];
  return c.lines.edges.filter(function(e){ return !ebEchEstEchantillon(e.node.merchandise); })
    .map(function(e){ return String(e.node.merchandise.id).split('/').pop(); });
};

// ── Le bouton « Ajouter mon rituel au panier » de l'e-mail du Skin ID : ?panier=ID.ID.ID&code=CODE
// les soins qui manquent arrivent dans le panier (ceux déjà présents ne sont pas doublés),
// son code personnel est appliqué, puis le panier s'ouvre ; l'adresse est nettoyée aussitôt
function ebLienPanierPresent(){ return /[?&](panier|code)=/.test(location.search); }
async function ebLienPanier(ouvrir){
  let q; try{ q = new URLSearchParams(location.search); }catch(e){ return; }
  const brut = q.get('panier') || '', code = (q.get('code') || '').trim().toUpperCase();
  try{
    const u = new URL(location.href); u.searchParams.delete('panier'); u.searchParams.delete('code');
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
  }catch(e){}
  const ids = brut.split(/[.,]/).filter(function(v){ return /^\d{6,20}$/.test(v); }).slice(0, 10);
  try{
    let cart = cartId ? await ebEnFile(ebCartFetch) : null;
    if(cart) ebRenderCart(cart);
    const deja = window.ebCartVariantes();
    for(const v of ids){
      if(deja.indexOf(v) > -1) continue;
      const c = await ebCartAddItem(v, 1);
      if(c) cart = c;
    }
    const calLien = code && /^[A-Z0-9-]{4,30}$/.test(code) && cartId ? await ebCalCodeClient(code) : null;
    if(calLien){ /* surprise du calendrier en jeu : la règle du plus avantageux a été appliquée */ }
    else if(code && /^[A-Z0-9-]{4,30}$/.test(code) && cartId){
      const c = await ebEnFile(function(){ return ebCartSetCode([code]); });
      const dc = c && (c.discountCodes || []).filter(function(d){ return d.code.toUpperCase() === code; })[0];
      if(c && dc && dc.applicable){ ebRenderCart(c); }
      else if(c){
        // code refusé (déjà utilisé, plus valable…) : on ne le laisse pas traîner dans le panier
        const c2 = await ebEnFile(function(){ return ebCartSetCode([]); });
        ebRenderCart(c2 || c);
      }
    }
    if(ids.length || code) ouvrir();
  }catch(err){ console.error('ELKHA.B panier — lien de l\'e-mail', err); }
}

function ebWaitForCartUI(callback, attemptsLeft){
  attemptsLeft = attemptsLeft === undefined ? 25 : attemptsLeft;
  const cartButton = document.getElementById('ebCartButton');
  if(cartButton || attemptsLeft <= 0){
    callback();
  } else {
    setTimeout(function(){ ebWaitForCartUI(callback, attemptsLeft - 1); }, 200);
  }
}

// Ouverture/fermeture du panneau panier
document.addEventListener('DOMContentLoaded', function(){
  ebWaitForCartUI(function(){

  const cartButton = document.getElementById('ebCartButton');
  const cartPanel = document.getElementById('ebCartPanel');
  const cartBackdrop = document.getElementById('ebCartBackdrop');
  const cartClose = document.getElementById('ebCartClose');
  const checkoutBtn = document.getElementById('ebCheckout');

  function openCart(){
    if(window.ebSuivi) window.ebSuivi('panier', '');
    cartPanel.classList.add('open');
    cartBackdrop.classList.add('open');
  }
  function closeCart(){
    cartPanel.classList.remove('open');
    cartBackdrop.classList.remove('open');
  }

  if(cartButton) cartButton.addEventListener('click', openCart);
  if(cartBackdrop) cartBackdrop.addEventListener('click', closeCart);
  if(cartClose) cartClose.addEventListener('click', closeCart);

  // Retour arrière depuis la page de paiement : le navigateur réaffiche la page telle qu'on l'a quittée
  // (bouton resté sur « Chargement… ») → le bouton redevient « Passer au paiement » et on relit le panier
  // (il a pu changer, ou être payé, pendant que la cliente était sur Shopify)
  const texteCheckout = checkoutBtn ? checkoutBtn.textContent : '';
  window.addEventListener('pageshow', function(e){
    if(checkoutBtn){ checkoutBtn.textContent = texteCheckout; checkoutBtn.disabled = false; }
    if(e.persisted && cartId){
      ebCartFetch().then(function(cart){ if(cart || !cartId) ebRenderCart(cart); }).catch(function(){});
    }
  });

  if(checkoutBtn){
    checkoutBtn.addEventListener('click', async function(){
      if(window.ebSuivi){ let t = ''; try { t = ebDernierPanier && ebDernierPanier.cost ? String(ebDernierPanier.cost.totalAmount.amount).replace('.', ',') + ' €' : ''; } catch(err){} window.ebSuivi('paiement', t); }
      const originalText = checkoutBtn.textContent;
      checkoutBtn.textContent = 'CHARGEMENT...';
      checkoutBtn.disabled = true;
      // on laisse finir un ajout en cours (échantillon offert…), 3 s au plus
      await Promise.race([ebCartFile, new Promise(function(r){ setTimeout(r, 3000); })]);
      // l'adresse de paiement du panier est déjà connue : on y va tout de suite, sans redemander à Shopify
      // (en navigation privée, cette question pouvait faire attendre la cliente très longtemps)
      // le choix cookies de la cliente part avec le panier (3 s au plus, sinon on continue comme avant)
      const urlChoix = await Promise.race([ebUrlPaiementAvecChoix(), new Promise(function(r){ setTimeout(function(){ r(null); }, 3000); })]);
      if(urlChoix){ window.location.href = urlChoix; return; }
      const connu = ebDernierPanier && ebDernierPanier.checkoutUrl && ebDernierPanier.id === cartId && ebDernierPanier.totalQuantity > 0;
      if(connu){ window.location.href = ebDernierPanier.checkoutUrl; return; }
      // sinon on demande à Shopify, mais jamais plus de 8 secondes
      const cart = await Promise.race([ebCartFetch().catch(function(){ return null; }), new Promise(function(r){ setTimeout(function(){ r(null); }, 8000); })]);
      if(cart && cart.checkoutUrl){
        window.location.href = cart.checkoutUrl;
      } else {
        alert("Un souci est survenu avec votre panier (un produit n'est peut-être plus disponible). Merci de retirer puis rajouter vos articles, ou de nous contacter si le problème persiste.");
        checkoutBtn.textContent = originalText;
        checkoutBtn.disabled = false;
      }
    });
  }

  // Au chargement, si un panier existe déjà (cliente revenue plus tard), on le récupère
  if(ebLienPanierPresent()){
    ebLienPanier(openCart);   // il s'occupe aussi du panier déjà commencé
  } else if(cartId){
    ebCartFetch().then(function(cart){
      if(cart) ebRenderCart(cart);
    });
  }

  ebUpdateProfileIcon();

  });
});

// La délégation de clic sur les boutons "Ajouter au panier" ne dépend pas du
// chargement du menu : elle fonctionne dès que la page a commencé à se charger
document.addEventListener('click', function(e){
  const btn = e.target.closest('.eb-cart-add-btn');
  if(!btn) return;
  const variantId = btn.dataset.variantId;
  if(!variantId) return;

  const originalHTML = btn.innerHTML;
  ebCartAddItem(variantId, 1).then(function(cart){
    if(cart){
      const priceSpan = btn.querySelector('.eb-produit-add-price');
      const priceText = priceSpan ? priceSpan.outerHTML : '';
      btn.innerHTML = 'AJOUTÉ ✓ ' + priceText;
      setTimeout(function(){ btn.innerHTML = originalHTML; }, 1500);
    }
  });
});

})();

/* ─── Pages légales en panneau (CGV, mentions légales…) : chargées sur tous les sites ─── */
(function(){
  if(window.ebLegalCharge || document.querySelector('script[data-eb-legal]')) return;
  var s = document.createElement('script');
  s.src = 'https://elkhabskincare.github.io/elkhab-site/pages-legales.js';
  s.async = true;
  s.setAttribute('data-eb-legal', '1');
  (document.head || document.documentElement).appendChild(s);
})();

/* ─── Bandeau cookies + pixel TikTok (le pixel ne démarre qu'après « Accepter ») : chargé sur tous les sites ─── */
(function(){
  if(window.ebConsentCharge || document.querySelector('script[data-eb-consent]')) return;
  var s = document.createElement('script');
  s.src = 'https://elkhabskincare.github.io/elkhab-site/consentement-engine.js?v=1';
  s.async = true;
  s.setAttribute('data-eb-consent', '1');
  (document.head || document.documentElement).appendChild(s);
})();

/* ─── Mini-fiches TikTok (lien « ?mini=soin » ou « ?mini=soin1,soin2 ») : chargées seulement quand le lien le demande ─── */
(function(){
  if(!/[?&]mini=/.test(location.search)) return;
  if(window.ebMiniCharge || document.querySelector('script[data-eb-mini]')) return;
  var s = document.createElement('script');
  s.src = 'https://elkhabskincare.github.io/elkhab-site/mini-fiche-engine.js?v=1';
  s.async = true;
  s.setAttribute('data-eb-mini', '1');
  (document.head || document.documentElement).appendChild(s);
})();

/* ─── Espace ambassadrice / collaborations (lien « #collaboration ») : chargé sur tous les sites ─── */
(function(){
  if(window.ebCollabCharge || document.querySelector('script[data-eb-collab]')) return;
  var s = document.createElement('script');
  s.src = 'https://elkhabskincare.github.io/elkhab-site/collab-engine.js';
  s.async = true;
  s.setAttribute('data-eb-collab', '1');
  (document.head || document.documentElement).appendChild(s);
})();

/* ─── Newsletter « Le cercle ELKHA.B » (panneau en bas de page) : chargé sur tous les sites ─── */
(function(){
  if(window.__ebNewsletter || document.querySelector('script[data-eb-newsletter]')) return;
  var s = document.createElement('script');
  s.src = 'https://elkhabskincare.github.io/elkhab-site/newsletter-engine.js';
  s.async = true;
  s.setAttribute('data-eb-newsletter', '1');
  (document.head || document.documentElement).appendChild(s);
})();

/* ─── Suivi anonyme du parcours boutique (visite, fiche, ajout au panier, panier, paiement) ───
   Chaque étape est notée dans la feuille Google « ELKHA.B — Suivi du parcours boutique ».
   Aucune donnée personnelle : ni e-mail, ni nom, ni adresse IP, aucun cookie.
   Pour ne pas compter ses propres visites : ouvrir une fois n'importe quelle page avec ?moi=elkhab
   (et ?moi=0 pour annuler). */
(function(){
  var URL_SUIVI = 'https://script.google.com/macros/s/AKfycbxrZccnH3FtVgT5-0N0VmshjgsdCMGrRjbnQQwnieQ1k1bzrNlNGt3g42NPb076QHyq/exec';
  if(window.ebSuiviCharge || !/^https:\/\/script\.google\.com\//.test(URL_SUIVI)) return;
  window.ebSuiviCharge = true;
  if(typeof EB_EST_TEST !== 'undefined' && EB_EST_TEST) return;
  if(!/(^|\.)elkhab\.com$/.test(location.hostname)) return;
  try {
    // mémorisé pour tous les sites elkhab.com à la fois (bloom, balance, calendrier…)
    var moi = new URLSearchParams(location.search).get('moi');
    if(moi === 'elkhab') document.cookie = 'eb_suivi_moi=1; domain=.elkhab.com; path=/; max-age=315360000; SameSite=Lax; Secure';
    if(moi === '0') document.cookie = 'eb_suivi_moi=; domain=.elkhab.com; path=/; max-age=0; SameSite=Lax; Secure';
    if(moi !== '0' && /(^|;\s*)eb_suivi_moi=1/.test(document.cookie)) return;
  } catch(e){}
  if(navigator.webdriver) return;

  var site = location.hostname.replace(/\.elkhab\.com$/, '').replace(/^(www\.)?elkhab\.com$/, 'accueil');
  var app = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'téléphone' : 'ordinateur';
  function memo(k, v){ try { if(v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch(e){ return null; } }
  var parcours = memo('eb_suivi_id');
  if(!parcours){ parcours = Math.random().toString(36).slice(2, 10); memo('eb_suivi_id', parcours); }
  var src = (function(){
    var q = new URLSearchParams(location.search);
    var u = q.get('utm_source') || (q.get('fbclid') ? 'facebook/instagram' : '') || (q.get('ttclid') ? 'tiktok' : '') || (q.get('gclid') ? 'google (pub)' : '');
    if(u) return u;
    var r = ''; try { r = document.referrer ? new URL(document.referrer).hostname : ''; } catch(e){}
    if(!r) return 'direct';
    if(/(^|\.)elkhab\.com$/.test(r)) return 'site ELKHA.B';
    if(/instagram/.test(r)) return 'instagram';
    if(/facebook/.test(r)) return 'facebook';
    if(/tiktok/.test(r)) return 'tiktok';
    if(/google\./.test(r)) return 'google';
    if(/pinterest/.test(r)) return 'pinterest';
    return r;
  })();

  var dejaVu = {};
  function envoyer(etape, soin, unique){
    var cle = etape + '|' + (soin || '');
    if(unique){ if(dejaVu[cle]) return; dejaVu[cle] = true; }
    var q = 'e=' + encodeURIComponent(etape) + '&s=' + encodeURIComponent(soin || '') + '&site=' + encodeURIComponent(site)
      + '&src=' + encodeURIComponent(src) + '&app=' + encodeURIComponent(app) + '&id=' + encodeURIComponent(parcours);
    try { fetch(URL_SUIVI + '?' + q, { method: 'POST', mode: 'no-cors', keepalive: true }); } catch(e){}
  }
  window.ebSuivi = envoyer;

  // 1. Visite (une fois par page) ; sur visage.elkhab.com, chaque page est une fiche
  envoyer('visite', site === 'visage' ? location.pathname.replace(/^\/|\.html$/g, '') : '', true);
  if(site === 'visage' && location.pathname.length > 1) envoyer('fiche', location.pathname.replace(/^\/|\.html$/g, ''), true);

  // 2. Fiche ouverte : la fiche écrit ?fiche=… (ou ?mini=…) dans l'adresse
  function ficheDeLAdresse(){
    try { var q = new URLSearchParams(location.search); var f = q.get('fiche') || q.get('mini'); if(f) envoyer('fiche', f, true); } catch(e){}
  }
  ['pushState', 'replaceState'].forEach(function(n){
    var orig = history[n];
    history[n] = function(){ var r = orig.apply(this, arguments); ficheDeLAdresse(); return r; };
  });
  ficheDeLAdresse();

  // 3. Ajout au panier (appelé par ebCartAddItem ; nom du soin lu dans le panier renvoyé par Shopify)
  window.ebSuiviAjout = function(variantId, p){
    Promise.resolve(p).then(function(cart){
      var nom = String(variantId);
      try {
        (cart.lines.edges || []).forEach(function(e){
          var m = e.node.merchandise;
          if(m && String(m.id).split('/').pop() === String(variantId)) nom = m.product.title + (m.title && !/^default/i.test(m.title) ? ' · ' + m.title : '');
        });
      } catch(e){}
      envoyer('ajout', nom + (cart ? '' : ' (refusé)'));
    }, function(){ envoyer('ajout', String(variantId) + ' (erreur)'); });
  };
  // 4. Panier ouvert et 5. Clic sur « Passer au paiement » : appelés depuis openCart et le bouton de paiement
})();
