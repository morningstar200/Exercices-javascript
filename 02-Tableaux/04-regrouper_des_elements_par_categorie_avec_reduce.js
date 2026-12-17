//declaration du tableau produit
const liste_produit=[
    {nom:"clavier",prix: 2500, categorie: "informatique"},
    {nom:"cahier",prix: 1000, categorie: "papeterie"},
    {nom:"souris",prix: 2000, categorie: "informatique"},
    {nom:"livre",prix: 5050, categorie: "papeterie"},
    {nom:"ecran",prix: 25000, categorie: "informatique"}
];

const produit_informatique=liste_produit.reduce((acc,item) => acc[item.categorie]=acc[item.categorie]|| acc[item.categorie].push(item));


console.log(produit_informatique);