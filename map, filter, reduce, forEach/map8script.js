// poluchit noviy massiv soderjashi tolko unikalniy znacheniye isxodnogo massiv

const numbers = [1, 2, 3, 2, 1, 3];

const newnumbers = [...new Set(numbers) ];

console.log(newnumbers);