 Que se passe-t-il quand on pousse les deux algorithmes a leurs limites ?

 Force Brute - ca marche, mais pas longtemps

La force brute teste toutes les combinaisons possibles.
Sur 6 taches, c'est parfait. Sur 20 taches, ca commence a ramer (environ 30ms).
Sur 30 taches et plus, c'est inutilisable, des secondes voire des minutes d'attente.

Ce n'est pas un bug. C'est juste que plus il y a de taches,
plus le nombre de combinaisons explose. A partir d'un certain point,
aucun ordinateur ne peut suivre.

En résumé : elle donne toujours le bon résultat, mais elle ne peut pas
gérer de grands volumes. Elle ne grandit pas.

 Glouton - rapide et stable partout

Le glouton prend toujours la tache qui finit le plus tot.
Simple, mais ca marche. Sur 20 taches il est 875 fois plus rapide que la force brute.
Sur 10 000 taches : 4.5ms. Il ne ralentit pas.

En résumé : il evolue sans probleme, meme avec des milliers de taches.

 Les cas limites testés

Toutes les taches se chevauchent :
Force brute selectionne 1 tache, glouton aussi. Les deux sont corrects.

Aucune tache ne se chevauche :
Force brute selectionne les 4 taches, glouton aussi. Aucun probleme.

Meme heure de debut :
Force brute selectionne 1 tache, glouton aussi. Le glouton choisit celle qui finit le plus tot.

Meme heure de fin :
Force brute selectionne 1 tache, glouton aussi. Pas de bug dans les deux cas.

Les deux gèrent bien tous les cas limites.
La seule vraie difference, c'est la vitesse quand le nombre de taches augmente.

 Ce que j'en retiens

La force brute semble plus serieuse parce qu'elle teste tout.
Mais tester un million de combinaisons inutiles, ce n'est pas vraiment etre rigoureux.

Le glouton fait moins de travail, mais le bon travail.
Et pour ce projet, c'est largement suffisant.

Mon choix c'est le glouton. Il est rapide, simple, et il tient la route meme avec beaucoup de données.
