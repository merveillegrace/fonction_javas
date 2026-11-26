var  prompt  = require ( 'prompt-sync' ) ( ) ;
// --- 1. LES FONCTIONS DE TABLEAU ---
function trouverMax(tableau) {
  return Math.max(...tableau);
}

function trouverMin(tableau) {
  return Math.min(...tableau);
}

function sommeTableau(tableau) {
  return tableau.reduce((accumulateur, valeur) => accumulateur + valeur, 0);
}

function filtrerTableau(tableau, condition) {
  return tableau.filter(condition);
}


// --- 2. DEMANDER LES NOMBRES À L'UTILISATEUR ---
// L'utilisateur saisit une suite de nombres séparés par des virgules (ex: 10, 5, 22, 8)
const saisie = prompt("Entrez vos nombres séparés par des virgules (ex: 10, 5, 22, 8) :");

// On découpe le texte aux virgules (.split) et on transforme chaque morceau en nombre (.map(Number))
const nombres = saisie.split(',').map(Number);


// --- 3. AFFICHER LES RÉSULTATS ---
console.log("Votre tableau :", nombres);
console.log("Maximum :", trouverMax(nombres));
console.log("Minimum :", trouverMin(nombres));
console.log("Somme :", sommeTableau(nombres));
console.log("Nombres > 10 :", filtrerTableau(nombres, n => n > 10));