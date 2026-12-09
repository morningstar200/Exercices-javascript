const mot="ici";
// transformation du mot en minuscule + decomposition avec slit + renversement du mot avec reverse + rassemblement en une seul chaine avec join le tout dans une variable
const palind = mot.toLowerCase().split('').reverse().join('');

// verification si le mot est un palindrome 
if (mot===palind) {
    console.log("ce mot est un palindrome");
}
else{
    console.log("ce mot  n'est pas un palindrome");
}
