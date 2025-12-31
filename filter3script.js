// otfitrovat massiv tak chtobi v nem ostalos tolko chislo kratniye 3
 
const array = [2, 3, 6, 7, 9, 10, 12];
const result = array.filter(el => el % 3 == 0 );

console.log(result);
