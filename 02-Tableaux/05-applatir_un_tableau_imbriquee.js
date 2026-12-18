// Déclaration du tableau imbriqué (plusieurs niveaux de profondeur)
const tableau_imbrique=[
    [17,52,56,54],    
    [14,63,78,[54,[5,2,4,5],4,5,48,89],2],    
    [[12,54,2],2,8,9,3,75],    
    [12,58,47,96,32]
];
// creation de la fonction avec retour rercursif
function aplatir(tableau) {
    return tableau.reduce((acc, item) => {
        //on teste si
        if (Array.isArray(item)) {
            //on appel acc apres on on le fusionne avec item autant de fois qu'il y a de tableau a l'interieur d'un autre, aussi profond que neccessaire(appel recursif)
            return acc.concat(aplatir(item));
        }
        //cas ou le tableau est simple
        return acc.concat(item);
    },[] );//ici [] permet de creer un tableau vide pour accumuler le resultat
}

const tableau_applati = aplatir(tableau_imbrique);

console.log(tableau_applati);