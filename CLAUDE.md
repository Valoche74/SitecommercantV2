# site vitrine — perify.app, le site public (consignes pour toute session Claude)

Le site public de **Perify**, pour les commerçants prospects. Il tient en **4 pages** reliées par le menu
(« comme TheGiftsClub »), plus deux pages de texte (et le calculateur, que plus aucune page ne montre) :

| page | fichier | adresse |
|---|---|---|
| 1 — Accueil | `index.html` (+ `accueil.css`, `eventail.css`, `eventail.js`, `bandes.css`, `bandes.js`, `illus.css`, `illus.js`) | `/` |
| 2 — Comment ça marche | `comment-ca-marche.html` (+ `comment.css`) | `/comment-ca-marche` |
| 3 — Ce que vous pilotez | `ce-que-vous-pilotez.html` (+ `pilotez.css`) | `/ce-que-vous-pilotez` |
| 4 — Essai gratuit (+ « Qui est derrière », questions) | `essai-gratuit.html` (+ `essai.css`, `essai.js`) | `/essai-gratuit` |
| Faites le calcul (**plus aucun lien** depuis le 30/10 : Valentin le trouve « pas intuitif » ; la page reste en ligne pour les liens déjà envoyés, dont le mail de relance de `commercial/prospection-28-09/PROSPECTION.md`) | `calculateur.html` (+ `calculateur.css`, `calcul.js`) | `/calculateur` |
| Aide, mentions légales | `aide.html`, `mentions-legales.html` (rien d'autre que `site.css`) | `/aide`, `/mentions-legales` |

Les sept pages chargent en plus **`charte.css` en dernier** (la charte verte : couleurs et formes de la marque).

HTML / CSS / JS simple, sans framework ni build. Hébergé sur Vercel (`cleanUrls` : liens internes sans
`.html`), déploiement à chaque push sur `main`. Le propriétaire, Valentin CARRILLO (deux r), n'est pas
développeur : écris-lui en français simple. Les `.md` ne sont pas publiés (`.vercelignore`), mais le dépôt
GitHub est **public** : rien d'interne dans les commentaires HTML, CSS ou JS (ni prénom, ni nom d'outil ou de
session, ni date de décision, ni chemin d'un fichier de travail). Les anciens ont été retirés avec la charte verte ;
seules restent deux dates de vérification de sources (études de la page 2, documentation de Clarity).

## Refonte A (30/10/2026, direction choisie par Valentin : « clair, au plus près de TheGiftsClub »)
Validée sur la maquette `/maquette-a` (retirée depuis : l'accueil l'a remplacée ; étude, comparatif et prototype :
`EN-COURS/IMAGE/livraisons/2026-10-30-refonte-perify/`). Elle **remplace** les règles « V3 » (alternance blanc /
crème, nuit en haut de page) et « accueil simplifié » d'avant.
- **Un seul fond clair** pour toutes les pages (la crème de la charte verte, `#FEFCE8`) ; le **vert sapin `#14532D`**
  ne sert qu'à la **barre du haut**, au **menu téléphone**, au **pied** et aux étiquettes du héros. Au plus **une bande
  teintée** par page (`#F3F8CF`, classe `.teinte`, deux tampons vides en pointillé qui sortent du cadre) : les jeux
  (accueil), « En chiffres » (page 2), « Qui est derrière » (page 4). Les captures sont posées sur une **plaque teintée**
  (`.cadre-visuel`), le bloc « Essai » de fin de page est une plaque teintée centrée, le formulaire et le calculateur sont
  des **cartes blanches** (`#FFFEF7`).
- **Plus jamais** : l'orange et le bleu nuit pour Perify (remplacés par la charte verte), les images en relief (3D),
  la crème orangée `#FFF8F0`, halo, grain, mot surligné (marqueur), mot-clé coloré, étiquette en capitales
  espacées au-dessus des titres, mot qui défile, bordure lumineuse, apparitions au
  défilement, compteurs qui roulent tout seuls, entrée animée des morceaux de carte. Seules indications au-dessus d'un
  titre : le **nom de la page** en petit (`.page-nom`, casse normale) et les pastilles « Nouveau », « Sur iPhone »,
  « En option » (`.pastille`, casse normale).
- **Deux bandes qui défilent, sur l'accueil seulement** (redemandées par Valentin le 13/11) : la **bande des métiers**
  sous le héros et les noms de **« Ça marche avec »** en pastilles (`bandes.css`, `bandes.js`). Pur CSS (une piste de
  copies qui glisse d'une demi-piste ; la première copie est la vraie liste, `role="list"`, les autres `aria-hidden`).
  Tout ce qui bouge doit pouvoir s'arrêter (WCAG 2.2.2), sans bouton pause visible à la souris (arbitrage du 01/10) :
  le CSS arrête une bande au survol ; `bandes.js` ajoute la pause hors écran, la pause au toucher ou au clic (un second
  geste relance) et, pour le clavier, le bouton « Arrêter les animations » / « Relancer les animations » (`.bande-arret`,
  `[data-animations-arret]`, juste avant la bande des métiers ; texte accepté par Valentin, 22/12) : invisible tant qu'il
  n'a pas le focus, comme un lien d'évitement, il arrête ou relance **tout ce qui bouge en boucle sur l'accueil** — les
  deux bandes, les sept dessins vivants et la rangée de tampons du pied — en leur posant `.en-pause` ; son texte dit ce
  qu'il va faire (pas d'`aria-pressed`) et le focus reste dessus (caché par `hidden` si le script ne tourne pas). Rien
  dans les bandes ne prend le focus.
  Mouvement réduit : rien ne défile, une seule copie à la ligne, sans étoile, pas de bouton d'arrêt. `.bande` garde
  `overflow:hidden` + `max-width:100%` et n'est jamais posée dans une grille. Style de la bande des métiers : grands mots
  et l'étincelle verte du logo (`#22C55E`) entre deux métiers ; la classe `bande-capitales` en plus donne la variante
  petites capitales et point.
- **La charte verte** (choisie par Valentin le 27/11/2026, « style 2 ») : vert sapin `#14532D`, vert `#22C55E`, citron
  `#BEF264`, crème `#FEFCE8`, ardoise `#0F172A`. **Citron = le bouton principal, UN par écran** : texte ardoise (13,7:1),
  **cerné d'ardoise avec une ombre décalée nette** (`4px 4px 0`, `2px 2px` à l'appui), survol `#CDF583`. Le bouton de
  la barre du haut est **toujours en contour** (citron sur le sapin) : il ne fait jamais un second bouton plein (plus de
  `.essai-cache`). Les autres boutons sont `.btn-second` (contour ardoise). Ce qui se lit : ardoise sur crème, blanc,
  citron ou vert ; crème ou citron sur le sapin. Ce qui ne se lit pas : le citron ou le vert `#22C55E` en texte sur le
  clair (un texte vert prend `#166534` ou le sapin), du blanc sur le citron ou le vert. Signes de la marque : l'étincelle
  verte (entre deux métiers, deux dans le décor du héros), le tampon citron coché cerné d'ardoise (numéros du parcours,
  rangée du pied), le tampon vide en pointillé (décor du héros, bande teintée). Rouge `#B42318` : erreurs seulement ;
  anneau de focus `#15803D` sur le clair, citron sur le sapin. Référence de la marque (logos, nuancier, signes) :
  `IMAGE/livraisons/2026-11-27-charte-verte/marque/CHARTE.md`.
- **Polices** : Plus Jakarta Sans 800 (titres, chiffres) + Inter (texte), servies par `polices/`. Titres à peine
  resserrés (`-0.012em`, compensé entre les mots) : jamais de mots collés.
- **L'accueil** = la maquette A : héros centré (titre, phrase, bouton, une ligne) → la vraie carte Wallet et quatre
  morceaux de la carte autour (`img/carte-*.webp` : captures de la carte de démonstration aux couleurs vertes de Perify,
  aucun commerce nommé ; le téléphone `carte-wallet.webp` montre encore la carte du Bap's, et sa carte Perify, comme
  celle de `pass-main.webp` (page 2), est d'un vert olive `#49771F` d'avant la charte) sur un décor de la marque
  (grand tampon, tampon vide, deux étincelles) → la bande des métiers → « Ça marche avec » (noms en texte, en
  pastilles qui défilent) → **les présentoirs (éventail) AVANT la vidéo** (demande de Valentin) → vidéo → parcours
  (4 dessins vivants) → jeux (3 dessins vivants) + le bouton « Voir nos outils »
  (bande teintée) → ce que vous pilotez → l'essai avec les photos du présentoir et « Une seule personne… » → questions.
  **Ordinateur (64rem et plus)** : le premier écran montre titre, phrase, bouton ET le téléphone en entier (QR compris)
  avec ses quatre morceaux, **dans une fenêtre réelle de 650 px de haut ou plus** (mesuré le 30/10 : 1440 × 900,
  1440 × 789 — ce qu'un écran « 1440 × 900 » laisse au navigateur —, 1536 × 730, 1280 × 720, 1366 × 657, 1024 × 768).
  La largeur du téléphone `--tel` suit la HAUTEUR de la fenêtre ; sous 950 px de haut, le héros se resserre (titre
  jusqu'à 3rem, la note à côté du bouton) ; taille et place des morceaux sont des multiples de `--tel`, les légendes
  ne touchent jamais le téléphone (formules : `_GABARIT.md` § 10 ; celles des tampons et de la roue sont reprises à la
  fin de `charte.css`, les tampons de la carte étant sur deux rangs). Sous ~650 px de haut, le bas du téléphone passe
  sous la ligne (150 px de large au minimum). **Tablette et téléphone (moins de 64rem)** : la roue et le cadeau se
  posent au pied du téléphone (sur la zone du QR), les tampons (deux rangs) dessous, entiers ; le plateau est en
  `100 / 150` (`charte.css`) ; rien ne recouvre les deux cartes ni un autre morceau ; légendes et invitation à l'avis
  retirées. Mesuré le 13/12 à seize fenêtres de 1920 × 1080 à 320 × 568 : aucun recouvrement.
- **Rythme des fonds, page par page** : accueil = fond clair partout, sauf les jeux + « Voir nos outils » (bande
  teintée) ; la bande des métiers entre deux filets ; l'essai et les questions séparés par un filet. Page 2 = chapeau,
  étapes (plaques teintées), « En chiffres » (bande teintée), bloc Essai, Suite. Page 3 = chapeau, quatre modules
  séparés par des filets (captures sur plaques), « En option » en carte blanche, bloc Essai, Suite. Page 4 = chapeau,
  texte + formulaire (carte blanche), « Qui est derrière » (bande teintée), questions, « Retour à l'accueil ».
  Calculateur = chapeau, la carte blanche du calcul (résultats sur sa partie teintée), bloc Essai, Suite. Aide et
  mentions = une colonne de lecture, leurs `.bloc` en cartes blanches.
- **Les dessins vivants** (4 étapes du parcours, 3 jeux) : des dessins 2D au trait de la charte verte, faits par la
  session Design (`IMAGE/livraisons/2026-11-27-charte-verte/`) ; ils remplacent les images en relief du 13/11. Chacun
  est une **pile de calques transparents de même taille** (`img/scenes/calques/<dessin>-<n>-<mouvement>.webp`, et leur
  version 480 px pour le `srcset`) dans un `<span class="illu">`. `illus.css` fait bouger certains calques (la roue
  tourne deux tours toutes les 8 s, les boîtes sautent, les confettis flottent…) en partant du dessin au repos et en y
  revenant ; `illus.js` met en pause les dessins hors de l'écran. Sans script : tous les calques sont posés d'emblée
  (rien d'invisible), ils bougent en continu. Mouvement réduit : le dessin au repos, rien ne bouge. **Arrêt** (WCAG
  2.2.2, 22/12) : le bouton « Arrêter les animations » des bandes les arrête et les relance (`.illu.en-pause`, au
  clavier ; rien à la souris ni au doigt sur le dessin lui-même, comme le veut l'arbitrage du 01/10 « pas de bouton pause
  visible »). La **rangée de tampons du pied** ne pulse plus en boucle : chaque tampon grossit à peine, une seule fois,
  quand la rangée arrive à l'écran (`site.js` lui ajoute `.pose`) ; sans script elle reste immobile, et le bouton
  d'arrêt la retient aussi. Ce sont des illustrations, pas des captures du produit :
  aucun texte, aucun visage, aucun QR lisible (vérifié par décodage). Pour en changer un : nouveau dessin côté Design,
  jamais de retouche dans le dépôt. Les composites `img/scenes/*.webp` (un dessin entier, d'avant les calques) et le
  dessin `carte-tampons` (`img/scenes/carte-tampons*.webp`, `calques/carte-tampons-*`) sont dans le dépôt mais **appelés
  par aucune page**. Les trois jeux sont au même niveau, sans badge (faits sur mesure ; au 29/10 seule la roue existe
  dans le produit).

## Le socle commun
- **`site.css`, LA feuille commune** de toutes les pages : polices (`@font-face`), jetons, en-tête + menu téléphone,
  boutons, sections (`.section`, `.teinte`, `.filet`, `.page-tete`), plaque des visuels, liste cochée, pastilles,
  bloc « Essai » de fin de page, lien « Suite », questions, champs, pied, et les **pages de texte** (aide, mentions :
  `<body class="page-texte">`, leurs classes d'origine `.mono`, `.chapeau`, `.bloc`, `.actions`). `doc.css` n'existe
  plus. Chaque page ajoute sa feuille (tableau ci-dessus) ; `eventail.css` est l'éventail des présentoirs ; `illus.css`
  et `illus.js` les dessins vivants de l'accueil.
- **`charte.css`, chargée EN DERNIER par les sept pages** (après leurs scripts) : elle donne sa valeur verte à chacun des
  23 jetons de couleur de `site.css` (les valeurs écrites dans `site.css` ne s'affichent plus) et en ajoute 7
  (`--color-sombre`, `--color-marque`, `--color-etincelle`, `--color-erreur-fond`, `--tampon-fond`, `--tampon-texte`,
  `--color-voile`) ; elle recouvre les couleurs encore écrites en dur dans `site.css`, `bandes.css`, `eventail.css` et
  `essai.css` ; elle pose les formes de la marque (bouton cerné, étincelles, tampons, décor du héros, cercles de la bande
  teintée, rangée de tampons du pied) et, en fin de fichier, la place des morceaux du héros. **Une couleur se change dans
  `charte.css`.** Chemin propre, plus tard : reporter ces jetons dans le `:root` de `site.css` et alléger `charte.css`.
  `consentement.js` lit les mêmes jetons (chacun avec sa valeur de secours).
- **`site.js`** : le menu téléphone (un `<details>` qui s'ouvre sans script ; le script le referme avec Échap, un clic
  dehors, un lien), `window.PerifySite.mouvementReduit`, `window.PerifyCompteur` (pour `calcul.js`), l'e-mail assemblé
  (`#lienMail`, `[data-mail]`, `window.PerifyMail`), et la rangée de tampons du pied qui se pose une fois à l'écran
  (`.pose`, rien en mouvement réduit) : quand la moitié de la rangée est visible, OU dès qu'un morceau l'est si elle
  dépasse par le haut de l'écran. Le second cas n'est pas un détail : sur le calculateur à 320 × 568, un saut tout en
  bas de la page la laisse visible à 38 % seulement, coupée par le haut, et le seuil de 50 % seul ne la posait jamais
  (22/12). `accueil.js` et `parcours.css` n'existent plus.
- L'en-tête et le pied sont **identiques sur les sept pages** (seul `aria-current` change) : une retouche se reporte
  partout. HTML prêt à copier et mode d'emploi : **`_GABARIT.md`**.

## Ce qui ne se discute pas
- **Aucun chiffre inventé** (pas de « +30 % de fidélité », pas de « 1 000 commerces »), **aucun prix**
  (les tarifs se donnent de vive voix), aucun commerce nommé sans son accord, aucun faux avis, aucun
  témoignage, aucun compte à rebours. Seuls nombres permis : ceux du cahier, et (01/10, demande de Valentin)
  les quatre études américaines de « Comment ça marche » (sources 4 à 7), chacune vérifiée à sa source. La ligne « En service
  aujourd'hui dans une boulangerie à Cruseilles et un restaurant à Annecy » est **supprimée** (décision
  du 26/09) : ne pas la remettre.
- **Les textes sont validés par Valentin** : on peut resserrer une phrase, pas changer le sens ni le ton
  (chaleureux, direct, artisanal, vouvoiement du commerçant, « je » pour Valentin, jamais « nous »). La refonte A les a
  gardés **mot pour mot** (seule la phrase du héros est raccourcie, accord de Valentin) ; tout texte ajouté ou retiré
  lui est listé. **`mentions-legales.html`** : son contenu (`<main>`) ne change pas d'un mot sans lui ; deux commentaires
  HTML seulement (`grep -c "<!--"` → 2).
- **Le formulaire d'essai** (page 4, `essai.js`, 3 étapes) envoie la demande à `https://api.perify.app/exec`
  (JSON, `action: "demande_essai"`) ; si la réponse n'est pas `{status:"ok"}`, après 12 s ou sans réseau,
  il affiche le téléphone et un bouton qui ouvre la messagerie avec le message prérempli (`mailto:`
  assemblé en JavaScript). Rien n'est perdu en silence. L'adresse e-mail n'est jamais écrite en clair
  dans le HTML (`#lienMail`, `[data-mail]`, `PerifyMail`). Garder les identifiants des champs
  (`nom`, `commerce`, `ville`, `tel`, `email`, `message`, + `metier`, `creneau`, piège `site_web`) et les classes
  lues par `essai.js` (`.etape-form`, `.progression…`, `.etape-titre`, `.champ`, `.par-etapes`, `.entre`).
  **`#essai-demande` porte `data-clarity-mask="true"`** (obligatoire : Clarity masque tout le bloc, y compris le lien
  e-mail de l'écran d'échec qui contient la demande ; sans lui, la demande partirait chez Clarity pour les visiteurs
  qui ont accepté). Sur la page 4, les liens « Essai gratuit » (barre, menu, pied) visent `#essai-demande`, jamais
  `/essai-gratuit` (un rechargement vide ce qui est tapé). Contour des champs `--color-champ` `#8B8F90` (3:1 au moins).
  **Brouillon (31/10)** : sur l'iPhone de Valentin, la saisie s'est perdue malgré ces liens. `essai.js` garde donc ce qui
  est tapé dans l'onglet (`sessionStorage`, clé `perify-essai-brouillon`, jamais le piège `site_web`), le remet au
  retour sur la page (champs vides seulement), et l'oublie dès la réussite de l'envoi.
  Aucun autre service tiers sans accord.
- **Couleurs : les jetons de `charte.css`** (la charte verte). Fond `--color-paper` crème `#FEFCE8`, bande
  `--color-paper-2` `#F3F8CF`, cartes `--color-paper-3` `#FFFEF7` ; texte `--color-ink` ardoise `#0F172A`,
  `--color-ink-2` `#4A525D`, `--color-muted` `#686D74` ; filets `#DDDDCF` et `#C5C6BD` ; contour des champs `#8B8F90` ;
  sombre `--color-sombre` vert sapin `#14532D` (barre, menu, pied, étiquettes : `--color-ink` y vaut le sapin), survol
  sur le sapin `--color-nuit-2` `#2C613E`, textes clairs `#FEFCE8` et `#C6D3B9`, filet `#416F4B` ; bouton
  `--color-accent` citron `#BEF264` (survol `#CDF583`, texte ardoise) ; marque et étincelle `#22C55E` ; tampons
  `--tampon-fond` citron, `--tampon-texte` ardoise ; erreurs `--color-orange-texte` (nom d'avant, valeur rouge `#B42318`)
  sur `--color-erreur-fond` `#FEF0EC` ; focus `--color-focus` `#15803D` (sur le clair) et `--color-focus-nuit` citron
  (sur le sapin) ; liserés `#DDF3D2` et `#E3F6A6`. Vingt-deux contrastes mesurés, tous ≥ 4,5:1 pour un texte et ≥ 3:1
  pour un contour (`IMAGE/livraisons/2026-11-27-charte-verte/POUR-LA-DEV/site/contrastes.md`). **Plus d'orange ni de bleu
  nuit pour Perify** ; les couleurs d'un commerce sur ses propres visuels (présentoirs, affiches) restent les siennes.
  **Plus de jaune** pur (retiré le 24/09 ; le citron de la charte en est distinct), plus de crème orangée : toute couleur
  par défaut d'un composant modèle (jaune, violet, bleu, cyan) est remplacée. Couleurs en hexadécimal (pas d'OKLCH : un
  vieux téléphone n'afficherait rien).
- **Vraies images seulement** (`img/` : visuels Photoshop de Valentin en WebP, captures des vraies pages,
  éléments de la vraie carte) ; jamais de maquette de téléphone dessinée en HTML/CSS, jamais de police à
  empattements « style IA ». Sources hors dépôt (`IMAGE/ressources/valentin-24-09/`,
  `IMAGE/ressources-valentin/`), préparées avec `sharp` hors du dépôt. **Exception (30/10, demande de Valentin)** :
  un **boîtier** d'iPhone récent généré par Higgsfield (écran vert), dans lequel on pose un VRAI écran (visuel de
  Valentin ou capture d'une vraie page) ; jamais un écran, un texte ou un QR inventés par l'IA. Sources et script :
  `IMAGE/livraisons/2026-10-30-refonte-perify/iphone-recent/`.
  **Exception (charte verte, demande de Valentin)** : les sept dessins vivants `img/scenes/calques/` (dessins 2D générés
  côté Design, parcours et jeux ; ils remplacent les illustrations en relief du 13/11), sans texte, sans visage, sans QR
  lisible ; leurs écrans de téléphone sont dessinés, donc ils ne sont jamais présentés comme des captures du produit.
  Ni cette exception ni celle du boîtier ne s'étendent à un autre visuel.
- **QR** : celui d'un **présentoir** pouvait rester net (décision de Valentin, 26/09) — **01/10 : flouté sur
  les 8 images** (site ca1118b) parce que ces QR menaient à baps.perify.app et falman.perify.app (un visiteur créait
  une vraie carte chez eux) ; le flou « rendait trop mal » → **remplacé le soir même par un QR NET vers perify.app**
  (site 0fd912a, qr-site-perify.png posé au même angle). Règle : sur le site, un QR de présentoir mène à perify.app ou à
  un commerce de démo, jamais à un vrai commerce. Décoder toute image de présentoir avant de pousser. Le QR ou le numéro d'une
  **carte client** (pass Wallet) se floute TOUJOURS — y compris dans `img/parcours.webp`, où le QR du pass
  (téléphone du haut) est flouté (26/09) — et celui du présentoir aussi depuis le 01/10. Le visuel du héros
  (`img/carte-wallet.webp`, 30/10 au soir : l'écran du visuel « Carte wallet iphone » de Valentin dans l'iPhone
  Higgsfield, même boîte 680 × 1284) porte un QR vectoriel vers perify.app, sans numéro de carte (« BAP-… » retiré).
  L'affiche de la boulangerie (`presentoir-digital-6.webp`, 30/10) menait à falman.perify.app : QR remplacé, même règle.
  Les huit captures de la charte verte (quatre morceaux du héros, deux iPhone de l'espace commerçant, la roue et les
  tampons de la page 2) ne portent aucun code lisible ; dans le héros, seul le téléphone porte un QR lisible (perify.app).
- Les captures d'écran avec des chiffres portent « Données de démonstration. » (accueil : « Captures de la vraie
  carte, données de démonstration. », aussi sous les trois étapes de la page 2 depuis le 30/10).
- Les badges Apple / Google ne servent jamais de décoration ; dans « Ça marche avec », les noms sont écrits
  en texte, **aucun logo de marque tierce** (les logos Instagram, Facebook, Tripadvisor de `img/logos/` ne sont plus
  affichés depuis le 30/10).
- Aucun script externe (ni CDN, ni GSAP, ni React), aucune ressource externe. **Polices (07/10/2026, audit
  légal point 10)** : servies par perify.app (`polices/`, mêmes fichiers que Google Fonts : Inter v20,
  Plus Jakarta Sans v12, latin + latin-ext, licence SIL OFL dans `polices/OFL-*.txt`), déclarées en tête de
  `site.css` ; ne jamais remettre de lien vers fonts.googleapis.com ou fonts.gstatic.com (l'adresse IP du
  visiteur partait chez Google). Cache d'un an « immutable » sur `/polices/` et `/video/` (vercel.json) : un fichier
  n'est jamais remplacé sous le même nom, une nouvelle version prend un nouveau nom. Même règle pour l'**image de
  partage** (`img/og-vert.png`, balise `og:image` des sept pages) : Facebook, WhatsApp et LinkedIn gardent en mémoire
  l'image d'une adresse ; une nouvelle image prend un nouveau nom, et après la mise en ligne on repasse perify.app dans
  l'outil de partage de Facebook (« Récupérer à nouveau »).
  **Exception (01/10, demande de Valentin)** : Microsoft Clarity, chargé par `consentement.js` SEULEMENT si
  `CLARITY_ID` est rempli ET après « Accepter » (bandeau CNIL : « Refuser » aussi simple qu'« Accepter », choix
  gardé 6 mois, « Gérer les cookies » ajouté au bout de la liste `.pied-liens` du pied de chaque page). Aucune donnée
  du formulaire n'y va. Les textes du bandeau (`TEXTES` dans `consentement.js`) étaient notés « à faire valider par
  Valentin » le 01/10 : la note a quitté le fichier public, le point reste à lui faire confirmer. Les effets des composants modèles (`IMAGE/ressources/composants-tsx/`) sont refaits à la main.
- Lisibilité : contraste ≥ 4,5:1, 16 px minimum sur téléphone (champs 16 px ; seule exception, les petits renvois
  numérotés vers les sources, 12 px avec une cible de 48 px), cibles ≥ 48 px, `:focus-visible`, un seul `<h1>` par
  page, aucun défilement horizontal à 320, 375, 768, 1024 et 1440 px, `prefers-reduced-motion` respecté (aucune
  animation, valeurs finales). Rien ne reste invisible si le JavaScript ne tourne pas. Pas d'emoji en guise d'icône.
- **Grilles** : toujours `minmax(0, 1fr)`, jamais une colonne `auto` ou `1fr` seule (Safari iPhone fait zoomer toute la
  page, invisible au Chrome simulé — JOURNAL-BUGS, 29/10) ; `overflow-x: clip` (et non hidden) sur `html` ET `body`,
  précédé d'un `overflow-x: hidden` de repli (lu seulement par un Safari d'avant la version 16, qui ignore `clip`).
  Un bloc dont tous les enfants sont en absolu et qui tient sa hauteur d'`aspect-ratio` a un repli sans lui (le
  plateau du héros : `::before` à 132 % dans `accueil.css`, 150 % depuis la charte verte ; c'est la dernière règle de
  `charte.css`, qui efface pour ces navigateurs le décor posé sur ce même `::before` ; les dessins vivants : `.illu::before`).
- Commentaires en **français**. Fins de ligne : LF partout (y compris aide et mentions).

## Vérifier
- `node _outils/tests/lancer-tous.mjs --seulement "des pages" > fichier 2>&1` (depuis `EN-COURS`), puis lire le **code
  de sortie** et le fichier — jamais `| tail` (le tube rend toujours 0). Il vérifie la syntaxe des scripts en ligne des
  pages ET des `.js` du site (`site.js`, `eventail.js`, `bandes.js`, `illus.js`, `calcul.js`, `essai.js`,
  `consentement.js` ; `accueil.js` seulement s'il existe encore ; **tout nouveau `.js` du site s'ajoute à la liste
  `PAGES` de `lancer-tous.mjs`**, sinon la porte ne le lit pas), les `.catch` fautifs, et `verif-ressources-externes.mjs` : aucune ressource chargée
  depuis un autre site, aucune adresse de Google Fonts, chaque page charge `site.css` (où sont les `@font-face`),
  fichiers et licences présents dans `polices/` (⚠️ tant qu'un fichier de `polices/` n'est pas dans git : Vercel publie
  ce qui est dans git).
- Captures pleine page de **chaque** page (7 pages + étape 2 et réussite de l'essai, 1440 et 390 px) :
  `SANS_BANDEAU=1 node _outils/captures-vitrine.mjs` (sans le réglage, le bandeau cookies d'un premier visiteur
  recouvre le bas des captures) → `IMAGE/apercus/vitrine-4-pages/final/` ; celles de la refonte A sont recopiées
  dans `IMAGE/livraisons/2026-10-30-refonte-perify/site-complet/`. Depuis le 30/10, l'outil garde la vraie hauteur
  d'écran (900 / 844 px) pendant la capture (`captureBeyondViewport`) : avant, `100vh` y valait la hauteur de la page
  et le héros de l'accueil n'avait pas sa taille réelle. Capture téléphone réelle d'une page :
  `node _outils/apercu-mobile.mjs <page> <sortie.png>`. Le premier écran se vérifie aussi aux hauteurs RÉELLES d'un
  navigateur (1440 × 789, 1536 × 730, 1366 × 657, 1280 × 720), pas seulement à 1440 × 900.
- La porte et `captures-vitrine.mjs` visent la copie principale `site vitrine` (main). Pour une branche dans un
  worktree : une copie adaptée de l'outil HORS du dépôt, et jamais d'écriture dans `IMAGE/apercus/vitrine-4-pages/final/`
  depuis une branche. `_outils/serveur-statique.mjs` sert `/aide` (sans `.html`) comme un téléchargement : viser `aide.html`.
- **Débordement horizontal** : avec `overflow-x: clip` sur `html` et `body`, `scrollWidth` ne montre plus rien ; il faut
  mesurer les bords des éléments (aucun ne doit sortir de l'écran hors d'un bloc qui se rogne lui-même, comme
  l'éventail) à 320, 375, 768, 1024 et 1440 px.
- Le regard final (captures ordinateur + téléphone) se fait sur la machine de Valentin, et sur un vrai iPhone (Safari).
  Une PR doit rester petite et décrire ce qu'il faut regarder.

## Ce qu'une session cloud ne peut pas faire (le dire, ne pas contourner)
- Pousser sur `main` : **tout passe par une PR**. Voir un rendu, ni les autres dépôts, ni la mémoire du
  projet. Les ressources images arrivent par Valentin, pas par génération.
