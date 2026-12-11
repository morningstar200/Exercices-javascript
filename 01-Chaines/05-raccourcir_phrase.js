/*const mot = "ceci est une phrase longue";
// on stoque la phrase en minuscule en la decoupent avec split() par caractere espace y compris   
const raccourci = mot.toLowerCase().split("");
// creation de la variable vide pour accueillir les caractere qui vas changer a chaque tour de boucle
let final = "";

for (let i = 0; i < 9; i++) {
    final = final + raccourci[i];
}
// on colle ... a la fin de final et on affiche le resultat et retire les espaces vides au début et à la fin d'une chaîne de caractères avec trim()
console.log(final.trim() + "...");
*/

// ou plus simplement 
const mot = "ceci est une phrase longue";
//On coupe la chaine pour ne garder que les caracteres de l'index 0 (le 1er) jusqu'à l'index 9 avec slice(0, 9) et trim() pour lespace vide
const final = mot.toLowerCase().slice(0, 9).trim() + "...";
console.log(final);