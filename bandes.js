/* bandes.js — les bandes qui défilent de l'accueil (bandes.css les fait tourner sans ce script), et l'arrêt de tout ce
   qui bouge en boucle sur la page.
   Tout ce qui bouge doit pouvoir s'arrêter : les bandes, à la souris, au doigt et au clavier ; les dessins vivants et
   la rangée de tampons du pied, au clavier seulement (par le bouton ci-dessous). Ce script ajoute trois choses :
   - la pause quand une bande sort de l'écran (.hors-ecran), pour ne rien animer d'invisible ;
   - la pause d'une bande au toucher ou au clic (.en-pause), un second geste relance ;
   - le bouton [data-animations-arret], pour le clavier : caché par l'attribut hidden tant que ce script ne tourne pas,
     invisible tant qu'il n'a pas le focus (bandes.css). Il arrête les deux bandes, les dessins vivants (.illu,
     illus.css) et la rangée de tampons du pied (.pied-tampons, charte.css) en leur posant .en-pause, puis les relance ;
     son texte dit ce qu'il va faire (le second texte est dans data-relancer). */
(function(){
  'use strict';
  function tous(selecteur){ return [].slice.call(document.querySelectorAll(selecteur)); }
  var bandes = tous('[data-bande]');
  var tout = bandes.concat(tous('.illu, .pied-tampons'));
  if(!tout.length){ return; }
  var arret = document.querySelector('[data-animations-arret]');
  var texteArreter = arret ? arret.textContent : '';
  var texteRelancer = arret ? (arret.getAttribute('data-relancer') || texteArreter) : '';

  function toutArrete(){
    return tout.every(function(el){ return el.classList.contains('en-pause'); });
  }
  function majArret(){
    if(arret){ arret.textContent = toutArrete() ? texteRelancer : texteArreter; }
  }

  bandes.forEach(function(bande){
    bande.addEventListener('click', function(){ bande.classList.toggle('en-pause'); majArret(); });
  });
  if(arret){
    arret.addEventListener('click', function(){
      var arreter = !toutArrete();
      tout.forEach(function(el){ el.classList.toggle('en-pause', arreter); });
      majArret();
    });
    arret.hidden = false;
  }
  if(bandes.length && 'IntersectionObserver' in window){
    var veille = new IntersectionObserver(function(entrees){
      entrees.forEach(function(e){ e.target.classList.toggle('hors-ecran', !e.isIntersecting); });
    });
    bandes.forEach(function(bande){ veille.observe(bande); });
  }
})();
