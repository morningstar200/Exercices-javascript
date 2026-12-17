//declaration du tableau liste_mote
const liste_note=[15,52,78,78,54,99,88,20,5];
// calcul du minimum du tableau avec math.min, (...) permettent de passer chaque element du tableau separement. c'est un decomposeur
const minimum=Math.min(...liste_note);
// calcul du maximum du tableau avec math.max, (...) permettent de passer chaque element du tableau separement. c'est un decomposeur
const maximum=Math.max(...liste_note);
// calcul de la somme du tableau avec reduce((accumulateur, element_courant)=>nouvelle_valeur + valeur_initiale): reduit le tableau en une seul valeur en cumulant le resultat a chaque etape
const somme=liste_note.reduce((acc,n)=>acc + n,0);
// calcul de la moyenne en utilisant la somme / le nombre d'element du tableau
const moyenne=somme / liste_note.length;

// affichage des resultat
-console.log("le maximum de ce tableau est : "+ maximum);
console.log("le minimum de ce tableau est : "+ minimum);
console.log("la somme de ce tableau est : "+ somme);
console.log("la moyenne de ce tableau est : "+ moyenne);



