
// 1. Factorielle
function factorielle(n) {
  if (n < 0) return null;
  if (n === 0 || n === 1) return 1;
  let resultat = 1;
  for (let i = 2; i <= n; i++) {
    resultat *= i;
  }
  return resultat;
}

// 2. Vérification des nombres premiers
function estPremier(nombre) {
  if (nombre <= 1) return false;
  for (let i = 2; i <= Math.sqrt(nombre); i++) {
    if (nombre % i === 0) return false;
  }
  return true;
}

// 3. Suite de Fibonacci
function suiteFibonacci(nombreDeTermes) {
  if (nombreDeTermes <= 0) return [];
  if (nombreDeTermes === 1) return;
  const suite = [0, 1];
  for (let i = 2; i < nombreDeTermes; i++) {
    suite.push(suite[i - 1] + suite[i - 2]);
  }
  return suite;
}

console.log("Factorielle de 5 :", factorielle(5));              // Affiche : 120
console.log("7 est-il premier ? :", estPremier(7));             // Affiche : true
console.log("10 est-il premier ? :", estPremier(10));           // Affiche : false
console.log("Fibonacci (8 termes) :", suiteFibonacci(8));       // Affiche : [0, 1, 1, 2, 3, 5, 8, 13]