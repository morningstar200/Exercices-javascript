//declaration du tableau produit
const liste_produit=[
    {nom:"clavier",prix: 2500, categorie: "informatique"},
    {nom:"cahier",prix: 1000, categorie: "papeterie"},
    {nom:"souris",prix: 2000, categorie: "informatique"},
    {nom:"livre",prix: 5050, categorie: "papeterie"},
    {nom:"ecran",prix: 25000, categorie: "informatique"}
];
//reduce() parcour les 5 objet du tableau un a un avec "item".
//acc est laccumulateur: c'est lobjet qui vas stocker les categories au fur et a mesure.
const produit_informatique=liste_produit.reduce((acc,item) =>{
    //on verifie l'existance de la categorie dans acc
    //item.categorie lit la propriete correspondant a cette categorie dans lobjet acc
    //!acc[item.categorie]  est vrai si la categorie n'existe pas encore dans acc
    if (!acc[item.categorie]) {
        //si la categorie n'existe pas encore, on cree un tableau vide [] pour cette cle
        //exemple: acc["informatique"]=[];
        acc[item.categorie]=[];
        
    }
    // on ajoute l'objet "item" complet (exemple: {nom:"ecran",prix: 25000, categorie: "informatique"})
    acc[item.categorie].push(item);
    
    //tres important avec .reduce() il faut toujour retourner acc pour qu'il soit disponible a l'iteration suivante et devienne le resultat final
    return acc;
},{}); //on passe un objet vide {} comme point de depart avant le 1er tout de boucle

//on obtient un objet ou chaque cle est une categorie et chaque valeur est un tableau de produit
console.log(produit_informatique);