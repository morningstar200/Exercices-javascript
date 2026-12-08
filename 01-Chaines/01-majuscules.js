//declaration de la phrase
const phrase="je suis une phrase";
//on decoupe chaque phrase avec split(' ') a chaque espace et mot de viens le tableau ["je","suis","une","phrase"]
const mot=phrase.split(' ');
//parcour chaque element de mot et construit un nouveau tableau mots
const mots=mot.map((motunitaire)=>{
    //retourne pour chaque mot le premier caractere en majuscule plus le mot avec la premier lettre extraite (slice(1)) et recole avec le "+"
    return motunitaire[0].toUpperCase()+motunitaire.slice(1);
});
//rassemble les elements du tableau mots en une seul chaine separe par un espace 
console.log(mots.join(' '));