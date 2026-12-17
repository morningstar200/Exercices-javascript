//declaration du tableau
const tableau=[15,5,78,78,54,88,88,20,5];
//(...) permettent de passer chaque element du tableau separement, c'est un decomposeur. Set est une collection qui n'accepte que les valeur unique
// donc en gros ca cree un nouveau tableau sans doublons
const doublons=[...new Set(tableau)];
//affichage 
console.log(doublons);