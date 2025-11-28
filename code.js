// console.log("Hello World V2");

// var helloWorld = "Hello World 4";

// console.log(helloWorld);

// var farine = 63;
// var oeuf = 1;
// var lait = 0.12;
// var sucre = 0.5;
// var beurre = 13;
// var personne = 12;

// console.log(farine * personne + "g de farine");
// console.log(oeuf * personne + "oeufs");
// console.log(lait * personne + "L de lait");
// console.log(sucre * personne + "G de sucre");
// console.log(beurre * personne + "G de beurre");

// var personne = 12;

// let quantite_farine = (farine * personne) / 1000;
// let resultat_farine = Math.ceil(quantite_farine);
// console.log(resultat_farine + " paquets de farine");

// let quantite_oeuf = (oeuf * personne) / 12;
// let resultat_oeuf = Math.ceil(quantite_oeuf);
// console.log(resultat_oeuf + " boites d'oeufs");

// let quantite_lait = (lait * personne) / 1;
// let resultat_lait = Math.ceil(quantite_lait);
// console.log(resultat_lait + " Litre de lait");

// let quantite_sucre = (sucre * personne) / 1000;
// let resultat_sucre = Math.ceil(quantite_sucre);
// console.log(resultat_sucre + " paquets de sucre");

// let quantite_beurre = (beurre * personne) / 500;
// let resultat_beurre = Math.ceil(quantite_beurre);
// console.log(resultat_beurre + " boites de beurre");

// /* Bonus + */
// var saisie = prompt("Saisir le nombre de personne  ");
// var personne = Number(saisie);
// while (!Number.isInteger(personne)) {
//   saisie = prompt("Entrer un chiffre entier ");
//   personne = Number(saisie);
// }
// console.log(farine * personne + "g de farine");
// console.log(oeuf * personne + "oeufs");
// console.log(lait * personne + "L de lait");
// console.log(sucre * personne + "G de sucre");
// console.log(beurre * personne + "G de beurre");

/* Bonus ++++ */
// function GetPerson() {
//   var personne = document.getElementById("Person").value;
//   var recette =
//     farine * personne +
//     "g de farine" +
//     oeuf * personne +
//     "oeufs" +
//     lait * personne +
//     "L de lait" +
//     sucre * personne +
//     "G de sucre" +
//     beurre * personne +
//     "G de beurre";
//   document.getElementById("resultat").innerHTML = recette;
// }

// let n = 5;
// for (let i = 1; i <= n; i++) {
//   let ligne = " ";
//   for (let j = 0; j < i; j++) {
//     ligne += "*";
//   }
//   console.log(ligne);
// }

// var nb = prompt("Saisir un nombre");
// var nb_utilisateur = Number(nb);

// while (!Number.isInteger(nb_utilisateur) || nb_utilisateur <= 0) {
//   nb = prompt("Entrer un chiffre entier positif");
//   nb_utilisateur = Number(nb);
// }

// for (let i = 1; i <= nb_utilisateur; i++) {
//   let ligne = "";
//   for (let j = 0; j < i; j++) {
//     ligne += "*";
//   }
//   console.log(ligne);
// }
// const animaux = ["Chat", "Chien", "Lapin", "Tigre"];
// animaux.forEach((item, index) => {
//   console.log(item);
//   console.log(index);
// });
// calcule somme d'un tableau
// const chiffres = [3, 8, 2, 11, 4];
// var somme = 0;
// chiffres.forEach((item, index) => {
//   somme += item;
// });
// console.log(somme);
// // mots de plus de 4 lettres
// const mots = ["soleil", "eau", "ordinateur", "stylo"];
// mots.forEach((mot) => {
//   if (mot.length > 4) {
//     console.log(mot);
//   }
// });
let nb_mystere = Math.floor(Math.random() * 1000) + 1;
console.log(nb_mystere);

var saisie = prompt("Choisir un nombre ");
var nb_saisie = Number(saisie);
while (!Number.isInteger(nb_saisie) || nb_saisie <= 0) {
  saisie = prompt("Saisir un nombre entier et positif");
  nb_saisie = Number(saisie);
}
while (nb_saisie != nb_mystere) {
  if (nb_saisie > nb_mystere) {
    console.log("Chiffre trop haut");
  } else if (nb_saisie < nb_mystere) {
  }
}
