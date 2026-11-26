
// 1. Inverser une chaîne de caractères
function inverserChaine(chaine) {
  return chaine.split('').reverse().join('');
}

// 2. Compter les caractères
function compterCaracteres(chaine) {
  return chaine.length;
}

// 3. Mettre en majuscule la première lettre de chaque mot
function majusculeMots(phrase) {
  return phrase
    .split(' ')
    .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
    .join(' ');
}

// --- Tests des trois fonctions ---
const texte = "bonjour tout le monde";

console.log("Inversé :", inverserChaine(texte));          // "ednom el tuot ruojnob"
console.log("Nombre de caractères :", compterCaracteres(texte)); // 21
console.log("Majuscules :", majusculeMots(texte));        // "jesus est le bon berger"

