# ÉMUDEC — grandir, lire, s’épanouir

Site vitrine responsive d’ÉMUDEC (ÉMU de Compassion) et de KIREX, son programme de lecture jeunesse lancé en 2023.

## Lancer le site

Ouvrir `index.html` dans un navigateur. Le site est statique et ne demande aucune installation.

## Contenu et fonctionnalités

- Présentation de la mission d’ÉMUDEC et de ses quatre domaines : éducation, nutrition, santé et protection de l’enfance.
- Présentation de KIREX : ateliers de lecture, défi des vacances, lectures à voix haute, mini-bibliothèques, rencontres parents et KIREX Bookshop.
- Logos et photos fournis dans le dossier client, optimisés pour le web dans `assets/`.
- Carnet familial de lecture : ajout d’un livre et de minutes, objectif hebdomadaire modifiable et aperçu des jours de lecture. Les entrées restent dans le stockage local du navigateur ; aucun compte ni serveur ne les reçoit.
- Mini-guide de lecture selon l’âge, navigation mobile et animations avec respect de l’option système de réduction du mouvement.

## Hébergement temporaire gratuit

GitHub Pages convient pour une présentation publique de cette maquette statique : activer **Settings → Pages** sur la branche `main`. Le site ne contient aucun formulaire envoyé vers un serveur. Le carnet de lecture est local à chaque navigateur.

## À confirmer avant publication officielle

Les documents du client et la page Facebook n’indiquent pas la même adresse de quartier à Yaoundé. Le site affiche donc seulement « Yaoundé, Cameroun » jusqu’à confirmation. Confirmer aussi les coordonnées de contact et les horaires d’activités auprès de l’équipe.

## Rapports annuels

Ouvrir `reports-editor.html` depuis le site pour préparer un rapport. Saisir l’année, le résumé, les chiffres clés et les rubriques, puis enregistrer le brouillon. Les brouillons sont conservés dans le navigateur utilisé. La sauvegarde JSON permet de les transférer ou de les restaurer.

Pour publier, choisir **Exporter pour le site**, remplacer le fichier `reports-data.js` à la racine du projet par le fichier téléchargé, puis publier cette modification sur GitHub. La page des rapports affiche automatiquement les années disponibles et propose une version imprimable. Aucun rapport réel n’est prérempli en l’absence de chiffres annuels validés. L’éditeur fonctionne localement et ne publie pas directement sur le serveur.

Le contenu de la section « Qui sommes-nous ? » provient du diaporama QSN ÉMUDEC fourni par le client. Le logo du chargement utilise le logo ÉMUDEC déjà intégré depuis le dossier client.
