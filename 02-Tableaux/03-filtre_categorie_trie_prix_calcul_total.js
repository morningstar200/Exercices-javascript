//declaration du tableau produit
const liste_produit=[
    {nom:"clavier",prix: 2500, categorie: "informatique"},
    {nom:"cahier",prix: 1000, categorie: "papeterie"},
    {nom:"souris",prix: 2000, categorie: "informatique"},
    {nom:"livre",prix: 5050, categorie: "papeterie"},
    {nom:"ecran",prix: 25000, categorie: "informatique"}
];
//filtre(condition) permet ici de creer un nouveau tableau contenant les element pour laquel la fonction de condition renvoie vrai
const produit_informatique=liste_produit.filter(i => i.categorie==="informatique");
const produit_papeterie=liste_produit.filter(p => p.categorie==="papeterie");

// sort((p,b) => p.prix-b.prix) tri les elements en les comparants: un resultat negatif place p avant b et un positif place b avant p
const filtre_prix=liste_produit.sort((p,b) => p.prix - b.prix);
// calcul de la somme du tableau avec reduce((accumulateur, element_courant)=>nouvelle_valeur + valeur_initiale): reduit le tableau en une seul valeur en cumulant le resultat a chaque etape
const prix_total=liste_produit.reduce((somme,b) => somme + b.prix, 0);

console.log("les produit de categorie informatique sont : ");
console.log(produit_informatique);
console.log("les produit de categorie papeterie sont : ");
console.log(produit_papeterie);

console.log(filtre_prix);
console.log(prix_total);