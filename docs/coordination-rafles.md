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

## Ce qui reste à faire (à mettre à jour)

- [ ] Saisir les listes de noms marquées `a-saisir` ou `partiel` dans `rafles-massacres.json`, en commençant par les plus courtes : Nantes 1941 (16), Châteaubriant (27), Dun-les-Places (27), Rue Sainte-Catherine (86), Ascq (86), Tulle (99), Maillé (124).
- [ ] Pour les rafles de Juifs, la liste se trouve dans le Mémorial de la déportation des Juifs de France (Klarsfeld) et dans la base de Yad Vashem : rechercher par convoi et lieu d’arrestation. Pour le Vél d’Hiv (13 152 personnes), reprendre la liste seulement si une source publiée la donne en entier ; sinon garder le lien.
- [ ] Les fiches qui ne citent que Wikipédia (Argenton, Mussidan, Valréas, Buchères, vallée de la Saulx, Affiche rouge) doivent recevoir une source de référence : site de la commune, musée, Maitron des fusillés.
- [ ] Vérifier chaque chiffre repris de Wikipédia auprès de la source qu’il cite, et corriger `sources`.
- [ ] Illustration de la tuile d’accueil « Rafles et villages martyrs » : à réaliser dans le même style que les six autres tuiles. Remplacer le `src` de l’image dans le lien `class="home-camps home-rafles"` de `index.html`, et mettre à jour la ligne de crédit `home-illustration-credit` (aujourd’hui : photo provisoire d’Oradour-sur-Glane, Thérèse Gaigé, CC0).
- [ ] Ajouter des événements manquants (une ligne ici pour chaque ajout).

## Journal

- 29/11/2026 — Lancement. Choix des quatre catégories (rafles de Juifs, villages martyrs, otages, représailles), page à part avec carte et curseur des années. Format des données fixé ci-dessus.
- 29/11/2026 — Première version en ligne : `rafles.html`, 36 événements (14 rafles de Juifs, 11 massacres de civils, 8 exécutions d’otages et de prisonniers, 3 rafles de représailles), tuile sur l’accueil. Liste complète des noms pour Izieu (51 personnes, d’après Yad Vashem et S. Klarsfeld). Écarts de chiffres signalés dans les fiches (Bordeaux, Saint-Claude, Murat, Marseille).
