// otfiltrovat massiv chisel tak, chtobi v nrm ostalostolko nechetnie chislo 

const numberline = [1, 3, 2, 4, 5, 12, 10, 6, 22, 24, 32];

const evennumber = numberline.filter(num => num % 2 == 0 );

console.log(evennumber);