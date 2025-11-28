// [6,9,2,4]
// trier et permuter

const liste = [6, 9, 2, 4];

for (let i = 0; i < liste.length; i++) {
  liste.forEach((item, index) => {
    if (index < liste.length - 1) {
      if (liste[index] > liste[index + 1]) {
        let temp = liste[index];
        liste[index] = liste[index + 1];
        liste[index + 1] = temp;
      }
    }
  });
}

console.log(liste); // [2, 4, 6, 9]
