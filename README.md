# Quai

> Savoir, avant l'arrivée de la rame, quelles voitures sont pleines et où se placer sur le quai pour voyager assis.

**Étude de concept** en interface mobile, conçue et prototypée par Mohamed Jirari, étudiant en réseaux et télécoms.

**[Voir la page et essayer la démo](https://mohjir25.github.io/quai/)**

![Aperçu de la page Quai](docs/apercu.png)

## Le problème

Aux heures de pointe, tout le monde attend devant l'escalier. Les premières voitures débordent, celles du bout restent à moitié vides.

- **On ne voit rien.** Depuis le quai, l'intérieur de la rame reste invisible jusqu'à l'arrêt.
- **Deux secondes.** Debout, chargé, le voyageur n'a que quelques secondes d'attention.
- **Des arrêts plus longs.** Une rame mal remplie reste plus longtemps en station.

## L'idée

Montrer le remplissage de chaque voiture avant qu'elle n'arrive, avec trois couleurs et un seul conseil : où se placer.

## Comment ça marcherait

Beaucoup de rames récentes peuvent déjà estimer leur charge, par exemple avec des capteurs aux portes. Quai ne fait que traduire cette information pour le voyageur, au bon moment.

1. **La rame compte.** À chaque station, les entrées et sorties aux portes donnent une estimation du nombre de voyageurs dans chaque voiture.
2. **L'info remonte.** Les estimations partent vers le système de l'exploitant, qui sait déjà où se trouve chaque rame.
3. **Quai simplifie.** Les chiffres deviennent trois niveaux (libre, debout, très chargé) et un conseil de placement sur le quai.
4. **Le voyageur se place.** Sur le téléphone, une couleur par voiture et une flèche vers la bonne zone du quai, deux minutes avant le passage.

- **Ce qui existe déjà.** Les rames récentes savent souvent estimer leur charge, et l'exploitant connaît leur position en temps réel.
- **Ce que Quai ajoute.** La traduction en trois couleurs et un conseil de placement, au moment où le voyageur peut encore bouger.
- **Ce que la maquette simule.** Les charges sont générées au hasard pour tester la lisibilité. Aucune donnée réelle n'est utilisée.

## La démo

Choisissez un moment de la journée et faites arriver des rames. L'écran ne montre que trois couleurs et un conseil.

![Démonstration interactive de Quai](docs/demo.png)

*Charges tirées au hasard pour l’exemple.*

## Mon travail

Seul sur cette étude, j'ai défini le modèle de données, le calcul du conseil, l'architecture temps réel et la démonstration interactive.

### 1. Modéliser la charge

Charge de chaque voiture estimée par le comptage aux portes : montées moins descentes à chaque station, cumulées, puis ramenées à la capacité nominale de la voiture.

### 2. Quantifier en trois niveaux

Seuils à 45 % et 75 % pour passer de « libre » à « debout » puis « très chargé », avec une hystérésis pour qu'une voiture ne clignote pas entre deux couleurs.

### 3. Calculer le conseil

La voiture la moins chargée devient une zone du quai, repérée par des marques au sol : le voyageur reçoit un endroit où aller, pas un chiffre à interpréter.

### 4. Pousser en temps réel

Le serveur pousse les mises à jour au téléphone par Server-Sent Events plutôt que de le laisser interroger en boucle : moins de requêtes, moins de données mobiles, moins d'une seconde de délai.

### 5. Prototyper

Démo en JavaScript natif : rendu DOM, transitions CSS pilotées par des variables, attributs ARIA et respect de prefers-reduced-motion, sans aucune bibliothèque.

## Compétences mobilisées

| Réseaux et télécoms | Développement | Conception |
|---|---|---|
| Flux temps réel (SSE) | JavaScript natif | Quantification en niveaux |
| Architecture client-serveur | CSS (variables, transitions) | Hiérarchie visuelle |
| Contraintes du réseau mobile | ARIA et accessibilité | Lecture en deux secondes |
| Données ouvertes de transport | Simulation de données |  |

## Décisions de conception

| Décision | Pourquoi | Option écartée |
|---|---|---|
| **Trois couleurs, pas de pourcentages** | « 73 % » demande un calcul mental ; vert, orange, rouge se lisent sans réfléchir, même du coin de l'œil. | Un pourcentage par voiture, jugé trop lent à lire. |
| **Un seul conseil** | L'écran dit où aller, pas seulement ce qui se passe. Le voyageur n'a pas à interpréter. | Une carte détaillée de toute la rame. |
| **Lisible à bout de bras** | Gros chiffres, fort contraste et thème sombre : l'écran reste lisible en marchant, dans un couloir mal éclairé. | Une interface claire et dense, plus élégante mais illisible en mouvement. |
| **Sans compte** | L'information est la même pour tout le monde : pas besoin de s'inscrire, ni de donner sa position précise. | La géolocalisation permanente du voyageur. |

## Ce que j'en retiens

- Tester une interface en conditions réelles : debout, une main prise, en deux secondes.
- Une bonne donnée mal présentée ne sert à rien.
- Réduire volontairement l'information est un vrai choix de conception.

> Je sais retirer de l'information pour qu'un écran serve vraiment, et je vérifie chaque idée par un prototype qui fonctionne.

### Prochaines étapes

- **Tester en vrai** : Auprès de vrais voyageurs, chronomètre en main.
- **Mesurer l'effet** : Le conseil change-t-il vraiment la répartition sur le quai ?
- **Pour tout le monde** : Un mode à fort contraste et un retour vocal.

## Contenu du dépôt

```
index.html          la page de présentation
assets/demo.js      la démonstration interactive (JavaScript natif, sans bibliothèque)
assets/*.css        les styles
assets/effets.js    les animations de la page (désactivées si « réduire les animations » est actif)
assets/gadgets.js   la palette de commandes (Ctrl K) et le thème jour ou nuit
docs/               les captures de ce README
```

Aucune dépendance, aucun outil de build, aucune ressource externe : la page fonctionne hors ligne. Pour la lancer en local, ouvrez `index.html` dans un navigateur, ou servez le dossier :

```
npx serve .
```

## Les autres études

- [Sentinelle](https://github.com/mohjir25/sentinelle)
- [Racines](https://github.com/mohjir25/racines)
- [Scellé](https://github.com/mohjir25/scelle)
