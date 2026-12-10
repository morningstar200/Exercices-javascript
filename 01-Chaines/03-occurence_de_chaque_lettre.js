const mot="occurence";
// declaration d'un objet null pour loter le nombre d'apparition
const compteur={};
//decompose le mot en lettre detachees avec split
const decompose=mot.split('');
//on parcour chaque lettre detachees
for (let i = 0; i < decompose.length; i++) {
    //on prend la lettre a la position actuelle
    const lettre = decompose[i];
    //si la lettre n'est pas encore notee, on par de 0 puis on ajoute 1
    /*1er "c" rencontré :
    La case compteur["c"] est vide → (vide || 0) donne 0.
    On fait 0 + 1 = 1.
    On écrit 1 dans la case "c".
    
    2e "c" rencontré :
    La case compteur["c"] contient 1 → (1 || 0) donne 1.
    On fait 1 + 1 = 2.
    On écrit 2 dans la case "c".
    etc
    */
    compteur[lettre] = (compteur[lettre] || 0) + 1;
    
}
//affichage du resultat final 
console.log(compteur);
