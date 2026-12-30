---
title: "Faut-il de l’IA pour trier les demandes de support ?"
description: "Un exemple de tri des tickets pour décider où une règle suffit, où un modèle aide et quand passer la main."
date: 2026-12-29
topic: IA & automatisation
translationKey: support
---
« Je n’arrive pas à rejoindre la classe de ce matin. » Cette phrase semble simple à classer. Pourtant, elle peut décrire un lien expiré, une invitation absente ou un problème de connexion. Si le système répond trop vite, le participant risque surtout de rater sa formation.

## Commencer par les informations fiables

Imaginons une boîte de support pour des classes virtuelles. Une partie du travail peut se faire avant même de lire le message. L’expéditeur est-il inscrit à une session ? La session a-t-elle déjà commencé ? Une invitation a-t-elle été envoyée ?

Ces données permettent de construire une première règle. Si la session commence dans les quinze prochaines minutes, la demande passe dans la file prioritaire. Le calcul est explicite et l’équipe peut ajuster le seuil.

## Demander au modèle une décision limitée

Le texte libre devient utile quand plusieurs problèmes se ressemblent. On peut demander à un modèle de proposer une catégorie parmi « accès », « son et vidéo », « inscription » et « à vérifier », puis de citer le passage qui justifie son choix. Le modèle n’a besoin ni du nom du participant ni de son adresse.

Un message comme « le son coupe dès que j’active ma caméra » contient un indice précis. En revanche, « ça ne fonctionne toujours pas » doit rester dans la file à vérifier. Au début, la catégorie proposée s’affiche à côté du ticket et un membre de l’équipe la confirme.

## Mesurer le coût d’une erreur

Pour comparer cette approche à un tri manuel, il faut garder les mêmes demandes anonymisées et noter les erreurs qui nécessitent un transfert. Une mauvaise catégorie coûte parfois une minute. Une urgence oubliée peut coûter une session entière.

Je commencerais donc par suivre deux chiffres séparément, le nombre de tickets réaffectés et le nombre d’urgences manquées. Une baisse du premier ne justifie jamais à elle seule une hausse du second.
