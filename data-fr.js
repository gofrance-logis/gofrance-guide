/* Guide Self-Zone Gofrance — version française. Tous les textes affichés se modifient ici. */
window.GUIDE = {
  addr: "103 rue du Cherche-Midi, 75006 Paris",
  hours: "Sur rendez-vous · hiver 9h–18h · été 8h–20h",
  kakao: "http://pf.kakao.com/_qMxfxjn/chat",
  wa: "https://wa.me/33695690215",
  phone: "+33 6 95 69 02 15",
  remember: [
    { k: "code", t: "Les 2 codes d’accès par message, la clé derrière le panneau", d: "Les codes vous sont envoyés le jour de la visite. La clé du bureau est derrière le panneau Gofrance." },
    { k: "postit", t: "Emballage fini : post-it jaune + une photo", d: "Notez nom, carton utilisé, poids et mode de paiement, collez le post-it et envoyez-nous une photo." },
    { k: "button", t: "Le portail bleu s’ouvre avec le bouton blanc à droite", d: "En sortant, le portail ne s’ouvre pas tout seul." }
  ],
  beforeVisit: [
    { t: "En cas de retard ou de changement d’horaire, prévenez-nous tout de suite", d: "Visite sur rendez-vous uniquement. Prévenez-nous à l’avance et nous ajusterons l’horaire.", link: "https://wa.me/33695690215", linkT: "Nous prévenir sur WhatsApp" },
    { t: "Apportez seulement vos affaires", d: "Ruban adhésif, ciseaux, mètre et balance sont déjà dans la Self-zone. Inutile d’apporter votre matériel d’emballage." },
    { t: "J’ai retiré les objets interdits", d: "Appareils électroniques (ordinateur, téléphone…), batteries, aérosols et gaz, produits carnés (saucisson, jambon, saucisses…) ne peuvent pas être expédiés. Vérifiez bien avant d’emballer.", link: "https://gofran.co.kr/Information/?bmode=view&idx=780673", linkT: "Voir les objets interdits", important: true }
  ],
  parts: [
    {
      id: "visit", nav: "Venir", fr: "Entrer", title: "Comment venir", lead: "Du portail bleu jusqu’au bureau Gofrance, on vous guide photo par photo.\nMême sans vous presser, vous y êtes en 2 minutes.",
      steps: [
        { t: "Le portail bleu nº 103", fr: "", d: "Le portail bleu marine entre le restaurant Cave à Manger et un magasin de décoration.", img: "exterior", alt: "Le portail bleu marine du nº 103" },
        { t: "Le digicode à gauche du portail", fr: "", d: "Tapez le code ci-dessous sur le digicode, sur le mur à gauche du portail.", img: "digicode", alt: "Le digicode sur le mur à gauche du portail", code: "B2306A", codeT: "Code du portail" },
        { t: "Traversez la cour tout droit", fr: "", d: "Une fois le portail ouvert, avancez sans vous arrêter jusqu’au fond de la cour.", img: "courtyard", alt: "Flèche vers la porte vitrée blanche au fond de la cour" },
        { t: "La porte vitrée blanche en face", fr: "", d: "Tapez le code ci-dessous sur le digicode à gauche de la porte vitrée.", img: "glassdoor", alt: "La porte vitrée blanche en face de la cour", code: "1959A", codeT: "Code de la porte" },
        { t: "En haut du petit escalier, 1ʳᵉ porte à gauche", fr: "", d: "Montez le petit escalier : c’est la première porte à gauche.", img: "stairs", img2: "officedoor", alt: "Le petit escalier dans le bâtiment", alt2: "La première porte blanche à gauche" },
        { t: "La clé est derrière le panneau", fr: "", d: "La clé se trouve derrière le panneau Gofrance, à côté de la porte. Ouvrez et entrez.", img: "sign", alt: "Le panneau de bienvenue Gofrance — la clé est derrière" }
      ]
    },
    {
      id: "pack", nav: "Emballer", fr: "Emballer", title: "Comment emballer", lead: "Tout est prêt pour choisir votre carton, emballer et mesurer vous-même.\nQuand c’est fini, envoyez-nous une photo : après vérification, nous vous communiquons les frais d’expédition.",
      steps: [
        { t: "Choisir le carton adapté", fr: "", d: "Le montant à régler = frais d’expédition + prix du carton.", img: "boxsamples", alt: "Cartons d’exemple sur l’étagère", table: true },
        { t: "Cartons sur les étagères, outils sur le chariot", fr: "", d: "Les cartons sont rangés par poids (1–5 kg / 6–10 kg / 15·20 kg) ; scotch, ciseaux et marqueurs sont sur le chariot.", img: "shelf", img2: "cart", alt: "Étagère de cartons", alt2: "Chariot avec les outils d’emballage" },
        { t: "Remplir sans vide et bien fermer", fr: "", d: "Calez bien vos affaires pour que rien ne bouge.\nSi vous réutilisez un carton, retirez les anciennes étiquettes d’envoi.", flat: true },
        { t: "Mesurer, puis le post-it jaune", fr: "", d: "Pesez sur la balance, puis mesurez longueur, largeur et hauteur au mètre ruban.\nMesurez après emballage, jusqu’aux parties qui dépassent.\nNotez les chiffres sur un post-it jaune et collez-le sur le carton.", postit: true, send: true }
      ],
      offer: { t: "Offert dans la Self-Zone", fr: "", list: ["Eau · 1 bouteille par personne, dans le réfrigérateur", "Chargeurs et ventilateur · servez-vous librement", "Toilettes · en sortant du bureau, au coin à gauche, porte « Privée » — la clé est accrochée au mur"] },
      coffee: { t: "15 kg ou plus ? Un café offert", d: "Pour tout carton de 15 kg ou plus (poids réel), nous vous offrons votre café.", steps: ["Écrivez un petit avis sur un post-it Go-Café du bureau", "Dans un café voisin, photographiez votre boisson avec le post-it", "Envoyez-nous la photo"], link: "https://gofrance-logis.github.io/gofrance-plus/", linkT: "Voir les détails de l’événement", modal: "cafe" }
    },
    {
      id: "exit", nav: "Terminer", fr: "Avant de partir", title: "Avant de partir", lead: "Vérifiez ces quatre points et tout est terminé.",
      check: "before-leave",
      steps: [
        { t: "Post-it collé, photo envoyée", fr: "", d: "Dès réception de la photo, nous mesurons vos cartons et vous envoyons la facture Gofrance.", kakao: true, events: true },
        { t: "Cartons déposés sous la table de travail", fr: "", d: "Notre équipe les récupère et les mesure." },
        { t: "Porte fermée à clé, clé remise derrière le panneau", fr: "", d: "Fermez la porte du bureau à clé, puis remettez la clé derrière le panneau, là où vous l’avez trouvée.", img: "sign", alt: "Le panneau Gofrance où remettre la clé" },
        { t: "Le portail bleu s’ouvre avec le bouton blanc à droite", fr: "", d: "La porte vitrée du bâtiment se pousse de l’intérieur.\nLe portail bleu, lui, ne s’ouvre qu’avec le bouton blanc sur le mur de droite.", img: "exitbutton", alt: "Le bouton blanc sur le mur à droite, côté intérieur du portail" }
      ]
    }
  ],
  rates: [{kg:1,size:"23·19·12",ship:19,box:3,pop:false},{kg:2,size:"33·20·14",ship:25,box:3,pop:false},{kg:3,size:"35·22·17",ship:31,box:3,pop:true},{kg:4,size:"38·25·20",ship:37,box:3,pop:false},{kg:5,size:"40·27·22",ship:43,box:3,pop:true},{kg:6,size:"41·28·22",ship:49,box:3.5,pop:false},{kg:7,size:"42·31·26",ship:55,box:3.5,pop:false},{kg:8,size:"45·31·27",ship:61,box:3.5,pop:false},{kg:10,size:"50·33·29",ship:73,box:3.5,pop:true},{kg:15,size:"60·40·30",ship:103,box:4,pop:true},{kg:20,size:"60·40·40",ship:133,box:4.5,pop:true}],
  tariff: [19,25,31,37,43,49,55,61,67,73,79,85,91,97,103,109,115,121,127,133,139,145,151,157,163,169,175,181,187,193],
  boxNote: "Le poids dans le nom du carton est le maximum qu’il peut contenir. Les frais sont calculés sur le poids réellement mesuré (ex : 12 kg dans un carton 15 kg → €85). À partir de 25 kg par carton, un supplément poids lourd s’applique.",
  tarif: "https://gofran.co.kr/tarif-korea",
  banned: "https://gofran.co.kr/Information/?bmode=view&idx=780673",
  maps: "https://www.google.com/maps/dir/?api=1&destination=103+rue+du+Cherche-Midi+75006+Paris",
  boxSale: [["Cartons 1·2·3·4·5 kg","€3"],["Cartons 6·7·8·10 kg","€3.5"],["Carton 15 kg","€4"],["Carton 20 kg","€4.5"],["Carton spécial 25 kg et +","€8"]],
  heavy: [["25–29 kg","€10"],["30–39 kg","€25"],["40–49 kg","€35"],["50–59 kg","€45"],["60–69 kg","€55"]],
  carrier: [[10,78],[11,84.5],[12,91],[13,97.5],[14,104],[15,110.5],[16,117],[17,123.5],[18,130],[19,136.5],[20,143],[21,149.5],[22,156],[23,162.5],[24,169],[25,175.5],[26,182],[27,188.5],[28,195],[29,201.5],[30,208],[31,214.5],[32,221],[33,227.5],[34,234],[35,240.5],[36,247],[37,253.5],[38,260],[39,266.5],[40,273],[41,279.5],[42,286]],
  cafe: { target: "Les clients qui déposent au bureau de Paris un carton de 15 kg ou plus", steps: [["Prenez un post-it","Écrivez un petit avis sur un post-it Go-Café du bureau"],["Prenez une photo","Votre boisson (ou plat) et le post-it sur la même photo, dans un café"],["Envoyez la photo","avec le mode de versement souhaité"],["Recevez 6 €","€6 (environ 10 000 wons) versés par le moyen choisi"]], payout: "Virement bancaire · Travel Wallet · Travel Log · SOL Travel · ou déduit des frais d’expédition", note: "Une participation par client, quel que soit le nombre de cartons.\nBoisson et post-it sur la même photo : la validation est immédiate." },
  pay: [["Virement en wons","au taux d’achat du jour"],["Virement en euros","sur le compte en euros"],["Virement par app","Travel Wallet · Travel Log · SOL Travel"]],
  payNote: "Les coordonnées bancaires figurent sur la facture Gofrance. Merci de régler après réception de la facture.\nBesoin des coordonnées séparément ? Demandez-nous par WhatsApp ou KakaoTalk.",
};

/* Briques communes : tableau, poids volumétrique, post-it, menu du bas, haut de page */
window.GX = (function(){
  var G = window.GUIDE;
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function img(name, alt, cls){ return name ? '<img class="'+(cls||"ph")+'" src="img/'+name+'.webp" alt="'+esc(alt||"")+'" loading="lazy">' : ""; }
  function photos(s, cls){
    if(!s.img) return "";
    if(s.img2) return '<div class="pair">'+img(s.img,s.alt,cls)+img(s.img2,s.alt2,cls)+'</div>';
    return img(s.img,s.alt,cls);
  }
  function table(){
    return '<div class="tbl rate"><table><thead><tr><th>Poids</th><th>Taille du carton cm</th><th>Expédition</th><th>Carton</th></tr></thead><tbody>'+
      G.rates.map(function(r){ return '<tr'+(r.pop?' class="pop"':'')+'><td>'+r.kg+'kg'+(r.pop?' <i>populaire</i>':'')+'</td><td>'+(r.size||'')+'</td><td>€'+r.ship+'</td><td>€'+r.box.toFixed(1)+'</td></tr>'; }).join("")+
      '</tbody></table></div>'+feeHow()+'<div class="links"><button class="chip" type="button" data-modal="rates">Tous les tarifs</button><button class="chip" type="button" data-modal="carrier">Tarifs valises</button></div>';
  }
  function feeHow(){
    return '<div class="howfee"><b class="hf-t">Comment sont calculés les frais ?</b>'+
      '<div class="hf-row"><span class="hf-k">Poids réel</span><span>le poids du carton sur la balance</span></div>'+
      '<div class="hf-row"><span class="hf-k">Poids volumétrique</span><span>longueur × largeur × hauteur (cm) ÷ 5 000</span></div>'+
      '<div class="hf-row hf-on"><span class="hf-k">Poids facturé</span><span>le <b>plus élevé</b> des deux, arrondi au kg supérieur</span></div>'+
      '<div class="hf-ex"><span class="hf-et">Exemples</span>'+
        '<div class="hf-case"><div><b>Carton 10 kg</b> 50·33·29<br>réel 8.4 kg · vol. 9.6 kg</div><div class="hf-res">10kg<strong>€73</strong></div></div>'+
        '<div class="hf-case"><div><b>Carton 15 kg</b> 60·40·30<br>réel 12 kg · vol. 14.4 kg</div><div class="hf-res">15kg<strong>€103</strong></div></div></div>'+
      '<p class="note">Plus un colis est léger et volumineux, plus le poids volumétrique risque de s’appliquer.</p><p class="note">À partir de 25 kg par carton, un supplément poids lourd s’applique.</p></div>';
  }
  function volume(){
    return '<div class="formula">longueur × largeur × hauteur ÷ 5 000 = poids volumétrique (kg)</div><p class="note">60×40×30 = 15 kg, 60×40×40 = 20 kg. C’est le plus élevé du poids réel et du poids volumétrique qui compte. <a href="'+G.banned+'" target="_blank" rel="noopener">Objets interdits</a></p>';
  }
  function postitBox(){
    return '<div class="postit" aria-label="Exemple de post-it pour un carton"><span class="ex">Exemple carton</span><b>Expédition internationale</b><dl><dt>Nom</dt><dd>Marie Martin</dd><dt>Carton</dt><dd>carton utilisé ou dimensions<br><span class="e">ex : carton 10 kg / 50·33·29</span></dd><dt>Poids</dt><dd>poids mesuré<br><span class="e">ex : 8.4 kg</span></dd><dt>Paiement</dt><dd>wons · euros · app, au choix</dd></dl></div>';
  }
  function postitCarrier(){
    return '<div class="postit" aria-label="Exemple de post-it pour une valise"><span class="ex">Exemple valise</span><b>Expédition internationale · Valise</b><dl><dt>Nom</dt><dd>Marie Martin</dd><dt>Taille</dt><dd>longueur·largeur·hauteur (cm)<br><span class="e">ex : 48·30·76</span></dd><dt>Poids</dt><dd>poids mesuré<br><span class="e">ex : 21.3 kg</span></dd><dt>Paiement</dt><dd>wons · euros · app, au choix</dd></dl></div>';
  }
  function postit(){
    return '<figure class="pfig"><div class="postits">'+postitBox()+'</div><figcaption>Ne recopiez pas l’exemple : notez votre carton, votre poids et votre mode de paiement.</figcaption><div class="appay"><b>Virement par app</b><span>Travel Wallet · Travel Log · SOL Travel</span></div></figure>';
  }
  function flat(){ return '<div class="flatbox"><b>Fermez le carton bien à plat</b><p>Si le dessus, le dessous ou les côtés sont bombés, les dimensions augmentent — et le poids volumétrique aussi.<br>Emballez sans parties qui dépassent.</p><div class="flat-ex"><span>ex : carton 5 kg, 40·27·22 cm</span><span>couvercle bombé de 6 cm → 40·27·28 cm</span><strong>poids vol. 6.1 kg → tarif 7 kg</strong><strong>frais €43 → €55</strong></div></div>'; }
  function send(){ return '<div class="sendk"><span class="sendk-i" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 8h3l1.6-2.2h6.8L17 8h3v11H4z"/><circle cx="12" cy="13.2" r="3.4"/></svg></span><div><b>Tout est collé ? Envoyez-nous une photo par WhatsApp ou KakaoTalk</b><p>Après vérification et mesure, nous vous envoyons la facture Gofrance.<br>Merci de régler après réception de la facture.</p></div></div>'; }
  function code(s){ return s.code ? '<div class="code"><span class="ct">'+esc(s.codeT)+'</span><span class="slot">'+esc(s.code)+'</span></div>' : ""; }
  function extras(s){ return code(s)+(s.table?table():"")+(s.volume?volume():"")+(s.flat?flat():"")+(s.postit?postit():"")+(s.send?send():"")+(s.calc?'<div class="calc-slot"></div>':"")+(s.perks?'<div class="perks-slot"></div>':""); }
  function after(p){
    if(!p.after) return "";
    var a=p.after, body = a.list ? '<ul>'+a.list.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul>' : '<p>'+esc(a.d)+'</p>';
    return '<div class="after"><h3>'+esc(a.t)+'</h3>'+body+(a.link?'<a href="'+a.link+'" target="_blank" rel="noopener">'+esc(a.linkT)+'</a>':'')+'</div>';
  }
  function pay(){
    return '<div class="after pay"><h3>Modes de paiement</h3><p class="paynote">'+esc(G.payNote||'').replace(/\n/g,'<br>')+'</p>'+G.pay.map(function(p){return '<div><b>'+esc(p[0])+'</b><span>'+esc(p[1])+'</span></div>';}).join("")+'</div>';
  }
  var ICON = {
    visit:'<path d="M4 21V9l8-6 8 6v12"/><path d="M9 21v-7h6v7"/>',
    pack:'<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    exit:'<circle cx="12" cy="12" r="8.5"/><path d="M8.2 12.3l2.6 2.6 5-5.4"/>',
    talk:'<path d="M12 4C7 4 3 7.1 3 11c0 2.4 1.5 4.5 3.9 5.8L6 20l3.6-2.3c.8.2 1.6.3 2.4.3 5 0 9-3.1 9-7s-4-7-9-7z"/>'
  };
  function bottomNav(current){
    var items = G.parts.map(function(p){ return '<a href="#'+p.id+'" data-go="'+p.id+'"'+(p.id===current?' aria-current="page"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+ICON[p.id]+'</svg><span>'+esc(p.nav)+'</span></a>'; }).join("");
    return '<nav class="bnav" aria-label="Menu du guide">'+items+'<a href="'+(G.wa||G.kakao)+'" target="_blank" rel="noopener" class="talk"><svg viewBox="0 0 24 24" aria-hidden="true">'+ICON.talk+'</svg><span>Contact</span></a></nav>';
  }
  function setNav(id){
    document.querySelectorAll('.bnav [data-go]').forEach(function(a){ if(a.getAttribute('data-go')===id){a.setAttribute('aria-current','page')} else {a.removeAttribute('aria-current')} });
  }
  function toTop(){
    var b=document.createElement('button'); b.type='button'; b.className='totop'; b.setAttribute('aria-label','Haut de page'); b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
    document.body.appendChild(b);
    function upd(){ b.classList.toggle('show', window.scrollY > 500); }
    window.addEventListener('scroll', upd, {passive:true}); upd();
    b.addEventListener('click', function(){ window.scrollTo({top:0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto':'smooth'}); });
  }
  function copyAddr(btn){
    btn.addEventListener('click', function(){
      function ok(){ btn.textContent='Copié !'; setTimeout(function(){ btn.textContent='Copier l’adresse'; },1600); }
      function fb(){ btn.textContent=G.addr; }
      if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(G.addr).then(ok,fb); } else { fb(); }
    });
  }
  function route(def){ var h=location.hash.slice(1); return G.parts.some(function(p){return p.id===h;}) ? h : def; }
  return { postitCarrier:postitCarrier, esc:esc, img:img, photos:photos, extras:extras, after:after, pay:pay, bottomNav:bottomNav, setNav:setNav, toTop:toTop, copyAddr:copyAddr, route:route, table:table, postit:postit };
})();
