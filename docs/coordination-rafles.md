# Rafles et villages martyrs — journal de travail

Ce journal sert à coordonner le travail entre les personnes et les outils qui complètent cette partie du site. Le lire avant toute modification, et y ajouter une ligne datée après chaque session.

## Objectif

Nouvelle tuile sur l’accueil : **« Rafles et villages martyrs »**. Elle ouvre une page à part (`rafles.html`) avec :

- une carte de la France de 1940 à 1944, comme celle des Justes (fond OpenStreetMap sépia, zones de l’époque, curseur des années) ;
- une punaise par événement : rafle de Juifs, massacre de civils (« village martyr »), exécution d’otages, rafle de représailles ;
- pour chaque événement, une fiche : date, lieu, ce qui s’est passé (récit court rédigé avec nos propres mots), nombre de victimes, sources ;
- **les noms des victimes, aussi complets que possible**. Quand la liste est trop longue pour être reprise tout de suite (Vél d’Hiv, Oradour…), la fiche donne le lien vers la liste publiée et indique où en est la saisie.

## Où sont les données

- `rafles-massacres.json` : un objet `{"evenements":[…]}`. Chaque événement :

```json
{
  "id": "izieu-1944",
  "type": "rafle",            // rafle | massacre | otages | represailles
  "titre": "Rafle des enfants d’Izieu",
  "date": "1944-04-06",       // date de début, AAAA-MM-JJ
  "dateFin": null,            // si l’événement dure plusieurs jours
  "commune": "Izieu",
  "departement": "01",
  "position": [45.65, 5.64],  // latitude, longitude de la commune
  "victimes": "44 enfants et 7 adultes arrêtés ; 42 enfants et 5 adultes assassinés à Auschwitz…",
  "nombre": 51,               // nombre principal affiché sur la punaise
  "recit": "…",               // 3 à 6 phrases, rédigées avec nos mots, jamais copiées
  "sources": [{"titre":"…","url":"…"}],
  "listeNoms": {"titre":"…","url":"…"},   // liste publiée, si elle existe
  "noms": [],                 // voir ci-dessous
  "etatNoms": "complet"       // complet | partiel | a-saisir | aucune-liste
}
```

- Format d’un nom : `{"nom":"NOM","prenom":"Prénom","age":12,"precision":"déporté, assassiné à Auschwitz"}`. Seuls `nom` et `prenom` sont obligatoires.

## Règles

1. **Chaque chiffre et chaque nom vient d’une source publiée**, citée dans `sources` ou `listeNoms`. Pas de chiffre de mémoire.
2. Priorité aux sources de référence : Mémorial de la Shoah, Yad Vashem, Chemins de mémoire (ministère des Armées), Maison d’Izieu, Centre de la mémoire d’Oradour, Maitron des fusillés, sites des communes et des musées de la Résistance. Wikipédia peut servir de point de départ, puis on remonte à la source qu’il cite.
3. Quand les sources divergent, garder le chiffre de la source de référence et signaler l’écart dans `victimes` (« 124 selon la Maison du souvenir, 126 selon d’autres décomptes »).
4. Les récits sont rédigés avec nos mots ; aucune phrase copiée.
5. Les noms sont recopiés exactement comme dans la liste source (orthographe, accents), puis relus.
6. Ne jamais publier de photo d’une victime identifiable sans source et sans crédit.

## Répartition du travail (29/11/2026)

Deux postes travaillent en parallèle. Pour ne jamais se gêner, chacun ne modifie **que ses propres fichiers**.

| | Poste A — saisie et sources | Poste B — structure, code et contrôle |
|---|---|---|
| Fichiers | `rafles-massacres.json`, illustration de la tuile (image et ligne de crédit dans `index.html`) | `rafles.html`, le reste de `index.html`, `scripts/`, `justes-*.json` |
| Rôle | saisir les noms, trouver les sources de référence, vérifier les chiffres | page, carte, filtres, liens avec les Justes, nouveaux événements, contrôle et mise en ligne |

Le journal est commun : chaque poste y ajoute une ligne datée à la fin de chaque session.

**Méthode à chaque session**
1. Récupérer la dernière version du dépôt avant de commencer.
2. Travailler uniquement dans ses fichiers.
3. Lancer `python3 scripts/verifier-rafles.py` : aucune ERREUR ne doit rester ; regarder les AVERTISSEMENTS.
4. Une modification = un commit au message clair, poussé directement sur `main`.
5. Ajouter une ligne au journal (ce qui a été fait, ce qui reste, les doutes).

## Tâches du poste A (dans l’ordre)

- [ ] **Sources de référence** pour les six fiches qui ne citent que Wikipédia : `affiche-rouge-1944`, `argenton-1944`, `mussidan-1944`, `valreas-1944`, `bucheres-1944`, `saulx-1944`. Ajouter au moins une source de référence (commune, musée, Maitron des fusillés, Chemins de mémoire) et corriger le chiffre si elle en donne un autre ; signaler l’écart dans `victimes`.
- [ ] **Noms, listes courtes d’abord** : `nantes-1941` (16), `chateaubriant-1941` (27), `dun-les-places-1944` (27), `affiche-rouge-1944` (22), `sainte-catherine-1943` (86), `ascq-1944` (86), `tulle-1944` (99 pendus), `maille-1944` (124). Recopier exactement la liste publiée, la citer dans `listeNoms`, passer `etatNoms` à `complet` ou `partiel`.
- [ ] **Rafles de Juifs** : rechercher les noms dans le Mémorial de la déportation des Juifs de France (Klarsfeld) ou la base de Yad Vashem, par convoi et lieu d’arrestation. Pour le Vél d’Hiv (13 152 personnes) et les très grandes rafles, ne reprendre la liste que si une source publiée la donne en entier ; sinon garder le lien.
- [ ] **Illustration de la tuile d’accueil** « Rafles et villages martyrs », dans le même style que les six autres tuiles. Remplacer le `src` de l’image du lien `class="home-camps home-rafles"` dans `index.html` et mettre à jour la ligne `home-illustration-credit` (aujourd’hui : photo provisoire d’Oradour-sur-Glane, Thérèse Gaigé, CC0). Ne rien modifier d’autre dans `index.html`.

## Tâches du poste B

- [x] Page `rafles.html`, carte, curseur des années, fiches, recherche (29/11/2026).
- [x] Script de contrôle `scripts/verifier-rafles.py` (29/11/2026).
- [x] Liens entre les deux parties du site : fiches Vél d’Hiv, Vénissieux et Nice 1943 → Justes filtrés par réseau ; filtre réseau des Justes → fiche de la rafle (29/11/2026).
- [ ] Vérifier chaque saisie du poste A contre sa source avant de la considérer comme acquise (contrôle par échantillon : au moins 10 noms par liste, et tous les chiffres).
- [ ] Ajouter des événements manquants, après accord du responsable du projet (une ligne au journal pour chaque ajout).

## Journal

- 29/11/2026 — Lancement. Choix des quatre catégories (rafles de Juifs, villages martyrs, otages, représailles), page à part avec carte et curseur des années. Format des données fixé ci-dessus.
- 29/11/2026 — Première version en ligne : `rafles.html`, 36 événements (14 rafles de Juifs, 11 massacres de civils, 8 exécutions d’otages et de prisonniers, 3 rafles de représailles), tuile sur l’accueil. Liste complète des noms pour Izieu (51 personnes, d’après Yad Vashem et S. Klarsfeld). Écarts de chiffres signalés dans les fiches (Bordeaux, Saint-Claude, Murat, Marseille).
- 29/11/2026 — Poste B : répartition du travail écrite ci-dessus, script `scripts/verifier-rafles.py` (0 erreur, 8 avertissements : 6 fiches à sourcer hors Wikipédia, 2 récits courts), liens rafles ↔ Justes. Le poste A peut commencer par les sources des six fiches.
- 29/11/2026 — Codex, lot sources : ajout d’une source de référence aux six fiches initialement fondées sur Wikipédia. Valréas : 51 fusillés au mur d’après le ministère de la Culture, écart avec 53 signalé. Mussidan : périmètre des 52 otages précisé. Le décompte d’Argenton et les listes nominatives restent à vérifier. Les six illustrations d’accueil précédentes ont été rétablies à la demande de Thierry, avec les crédits repliés.
