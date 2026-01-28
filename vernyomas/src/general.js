
const adatok = [];

const vezeteknev = [
    "Nagy",
    "Kovacs",
    "Toth",
    "Szabo",
    "Horvath",
    "Varga",
    "Kiss",
    "Molnar",
]

const keresztnev = [
    "Adam",
    "Bela",
    "Csaba",
    "Dora",
    "Eva",
    "Ferenc",
    "Gabor",
    "Hanna",
]


function RandomNevGeneralas(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}


function RandomVernyomasGeneralas() {
    const sys = Math.floor(Math.random() * (150 - 100 + 1)) + 100;
    const dia = Math.floor(Math.random() * (95 - 60 + 1)) + 60;
    return `${sys}/${dia}`;
}


for (let i = 0; i < 20; i++) {
  const nev = `${RandomNevGeneralas(vezeteknev)} ${RandomNevGeneralas(keresztnev)}`;

  adatok.push({nev,vernyomas: RandomVernyomasGeneralas()});
}