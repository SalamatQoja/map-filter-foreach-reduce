// udvoyt znachenie kajdogo element massiv

let massiv = [1, 2, 3, 4 ,5];

massiv.forEach((item, indeks, massiv) => {
    massiv[indeks] = item * 2
});

console.log(massiv);