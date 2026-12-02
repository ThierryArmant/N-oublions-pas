# N’oublions pas ! — Journal de transmission aux assistants IA
Version initiale : 2 décembre 2026. Document public, limité aux informations publiables du projet.

## 1. Mission
Projet pédagogique mémoriel des classes de défense et de sécurité globales du collège Jean Giono d’Orange. Les élèves recherchent, confrontent, numérisent, documentent et transmettent les parcours des victimes de la déportation, des résistants et des Justes parmi les Nations. L’IA assiste la recherche et la technique ; elle ne remplace ni les élèves ni la validation humaine. Valoriser leurs contributions sans publier leurs données personnelles.
Site : https://cdsg-jean-giono-orange.github.io/N-oublions-pas/
Dépôt de référence : https://github.com/cdsg-jean-giono-Orange/N-oublions-pas — branche main. Ne pas travailler sur un ancien dépôt sans vérifier.

## 2. À lire au début de chaque session
- [Coordination des trains](coordination-trains.md) : format des données, postes A/B, sources, derniers lots.
- [Coordination des Justes](coordination-justes.md) : répartition, dossiers et contrôles.
- [Dossiers incomplets ou erronés](dossiers_incomplets_errones.md).
Lire aussi README, structure actuelle, derniers commits et éventuels autres journaux. Les données du dépôt et les dernières consignes validées priment sur ce résumé. Ne pas supposer que la mémoire d’un autre espace ChatGPT est accessible.

## 3. Méthode de recherche
Identifier la personne par nom, variantes, dates, lieux, matricule ou numéro de dossier. Croiser les sources institutionnelles et archivistiques : Mémorial de la Shoah, Yad Vashem et Comité français, Arolsen Archives, Fondation pour la mémoire de la déportation, archives départementales, mémoriaux des camps et associations spécialisées. Wikipédia ne constitue pas une source finale. Rédiger avec ses propres mots. Chaque affirmation importante doit être traçable (URL, cote, titre, date si disponible). Distinguer attesté, probable, inconnu et contradictoire. Ne jamais inventer un portrait, un chiffre, un itinéraire, une filiation ou une reconnaissance officielle.
Pour les images : vérifier l’identité, distinguer portrait individuel, groupe, document et lieu ; conserver légende, crédit, cote, lien et statut des droits. Une image accessible en ligne n’est pas automatiquement réutilisable. En cas de doute, conserver une référence et demander une autorisation avant publication. Ne pas substituer une image générée à une archive historique.

## 4. Chantiers
### Train fantôme et parcours individuels
Documenter les femmes et hommes du convoi, les résistants étrangers, les lieux, les parcours avant/après internement, et les témoignages publiables. Relier les fiches aux convois et aux sources. La marche historique entre Roquemaure et Sorgues du 18 août 1944 constitue un axe pédagogique majeur. Projet de marche mémorielle le 12 mars 2027, sous réserve de validation institutionnelle.
### Camp du Vernet — priorité de reprise
Source signalée par l’équipe : https://campduvernet.fr/portraits-et-parcours (nouvelle mise en ligne annoncée au 1er décembre 2026). Inventorier les pages et portraits disponibles, vérifier les droits et rapprocher chaque personne des fiches existantes. Priorité aux personnes sans portrait et aux liens attestés avec le Train fantôme. Relever les sources et les informations biographiques nouvelles, éviter les doublons, signaler les homonymies et les cas incertains. Ne pas prétendre avoir aspiré ou intégré des ressources sans preuve. Respecter les conditions d’accès du site. État au 2 décembre 2026 : [le commit du jour](https://github.com/cdsg-jean-giono-Orange/N-oublions-pas/commit/966f8f0807592ccc4f7b6bd9c2410f9959b340d3) relie 158 fiches d’hommes du Train fantôme à des notices du Vernet. Quatre de ces notices répertorient une photo dont l’affichage est annoncé pour plus tard.

| Fiche | Notice du Vernet | Cote du dossier aux Archives départementales de l’Ariège | Image dans notre application |
| --- | --- | --- | --- |
| Adelmo Pedrini, 94261 | [Notice](https://archives.campduvernet.fr/personnes/42a1bd5d-eb9f-4ad2-93dc-fd8589b406e9) | 5 W 294, dossier 4857 | Aucune image |
| Giovanni Testa, 94087 | [Notice](https://archives.campduvernet.fr/personnes/8a70eb7d-399e-42cb-a4ce-775c8a0de93f) | 5 W 308, dossier 5600 | Aucune image |
| Arthur (Arturo) Zanoni, 94098 | [Notice](https://archives.campduvernet.fr/personnes/5a8b0cee-efb1-41f7-93d3-1227b8520cf3) | 5 W 308, dossier 5580 | Fiche de détenu |
| Francesco Nitti | [Notice](https://archives.campduvernet.fr/personnes/25d62ab2-ddd8-4fdc-8ab9-34fc778c2239) | 5 W 270, dossier 3674 | Photo de groupe légendée, liée au CDEC |

- 02/12/2026 — Codex — lot « suivi des quatre photos signalées par le Vernet » sur `codex/vernet-suivi-portraits`. Vérification des quatre notices, de la rubrique « Portraits et parcours » et des [mentions légales de l’Amicale](https://archives.campduvernet.fr/mentions-legales). Dans `index.html`, la mention précise que l’Amicale répertorie une photographie et renvoie à la notice pour sa disponibilité. Test du rendu sur les 158 correspondances et sur une fiche sans correspondance. Aucun portrait intégré. Les lieux de naissance diffèrent entre les sources pour Pedrini (Perugia / Minerbio), Testa (Castelvetro Piacentino / Castelvetro en province de Modène dans le livre mémorial de Dachau) et Zanoni (Morone dans la notice / Vérone dans notre fiche). Vérifier ces divergences auprès des sources avant d’attribuer les images. Demander à l’Amicale le lien exact de la série annoncée ou les fichiers, les légendes, les crédits et l’autorisation de réutilisation, en priorité pour Pedrini, Testa et Zanoni.
- 02/12/2026 — Codex — prolongement du même lot dans `vernet-notices.js` ([commit](https://github.com/cdsg-jean-giono-Orange/N-oublions-pas/commit/495bc27f74d32081e23c57c12975069cefeda8a8)). Quatre notices d’internement enrichies à partir des sources ci-dessus : chronologie de Giovanni Testa, écarts entre sources pour Adelmo Pedrini et Arthur Zanoni, profession et référence SIDBRINT pour Francesco Nitti. Les écarts de lieu de naissance sont aussi signalés aux lecteurs dans les notices concernées. Contrôle du format des données, des clés des quatre fiches et des 158 identifiants de notices. Relecture proposée dans la [pull request nº 27](https://github.com/cdsg-jean-giono-Orange/N-oublions-pas/pull/27).

### Justes parmi les Nations
Limiter la base officielle aux personnes reconnues par Yad Vashem. Utiliser le numéro complet de dossier avec suffixe et l’identité individuelle. Ne pas confondre dossier collectif, personne, portrait et photo documentaire. Selon le journal de coordination du 28 novembre, tous les dossiers de l’index disposent d’un récit ; contrôler les chiffres et les liens sur la version actuelle avant toute annonce. Enrichir les fiches sans réécrire inutilement celles déjà validées. Préserver les filtres par département/région et les liens vers les réseaux associés.
### Trains de la déportation
Objectif : documenter tous les transports au départ de France, sans mélanger les départs depuis le Reich ni les catégories statistiques. Respecter le schéma trains-deportation.json et les consignes du journal dédié ; distinguer déportation des Juifs et déportation de répression, et les catégories particulières lorsque les sources l’exigent. Ne pas inventer d’étapes intermédiaires. Indiquer les trajets indicatifs et les incertitudes. Employer « centre de mise à mort » et « camp de concentration » selon le lieu. Prévoir des liens vers les listes nominatives lorsqu’elles sont publiées légalement et les fiches correspondantes. Recalculer les effectifs et les écarts à partir des données réelles ; ne pas assimiler total de transports, total de personnes et total de fiches.
### Mémo, assistant de visite
S’appuyer sur les fiches et sources vérifiées, proposer des renvois explicites, traiter les variantes orthographiques et les questions successives, ne jamais afficher undefined ni inventer en cas d’absence de données. Les réponses incertaines doivent le dire clairement. Préserver la navigation mobile et les filtres, la lisibilité des cartes et les crédits.
### Transmission pédagogique
Valoriser les recherches des élèves, l’archivage, la lecture critique des documents, le travail de mémoire et les actions citoyennes, notamment le Bleuet de France. Les travaux non validés et dossiers de reconnaissance en préparation restent hors du dépôt public.

## 5. Coordination et modifications
Avant toute intervention, lire les journaux et réserver un lot précis sans empiéter sur Claude ou un autre assistant. Déclarer les fichiers et dossiers concernés. Récupérer la dernière version, éviter d’écraser des changements concurrents. Pour le travail collectif, privilégier une branche par lot et une pull request soumise à l’enseignant ; ne pas déployer directement le travail non validé. Vérifier JSON, identifiants, doublons, liens, affichage et cohérence des compteurs. Ne jamais mettre de clé API, identifiant élève, archive privée ou information confidentielle dans un commit, y compris dans une branche du dépôt public.
Le dépôt est public : un onglet masqué ne protège pas les données. Stocker les dossiers sensibles uniquement dans un espace réellement privé et autorisé. Ne pas donner aux élèves de droits administrateur ou de secrets techniques.

## 6. Format du journal de fin de session
Date — auteur/équipe — lot — sources consultées — fiches créées/enrichies — portraits authentifiés — droits vérifiés — fichiers modifiés — tests — commit/PR — difficultés — prochaine action.
Distinguer ce qui est trouvé, vérifié, intégré, validé et publié. Aucun résultat annoncé sans preuve. Ajouter au journal thématique existant, sans écraser les autres entrées.

## 7. Démarrage dans un nouvel espace ChatGPT ou Codex
Demande type : « Lis docs/journal-transmission-ia.md, puis les journaux thématiques et les derniers commits. Fais le point sur le chantier demandé, propose un lot non réservé et respecte les règles de validation et de confidentialité. Mets à jour le journal après intervention. »
Ce document constitue une mémoire de projet transmissible, pas une copie de la mémoire personnelle ChatGPT. L’accès GitHub doit être autorisé séparément dans le nouvel espace.
