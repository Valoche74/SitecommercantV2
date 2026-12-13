/* ─────────────────────────────────────────────────────────────
   PERIFY — illus.js, les dessins vivants
   Chargé en defer sur l'accueil. Met en pause les dessins (.illu) qui ne sont pas à l'écran : un dessin
   qui bouge sans être vu use la batterie pour rien. Rien n'en dépend pour être visible : sans ce
   fichier (ou sans IntersectionObserver), les dessins bougent en continu, c'est tout.
   ───────────────────────────────────────────────────────────── */
(function(){
  'use strict';
  try {
    if (!('IntersectionObserver' in window)) return;
    var dessins = [].slice.call(document.querySelectorAll('.illu'));
    if (!dessins.length) return;
    var veille = new IntersectionObserver(function(entrees){
      entrees.forEach(function(e){ e.target.classList.toggle('hors-ecran', !e.isIntersecting); });
    }, { rootMargin: '60px 0px' });
    dessins.forEach(function(d){ d.classList.add('hors-ecran'); veille.observe(d); });
  } catch (e) { if (window.console) console.error('[illus.js]', e); }
})();
