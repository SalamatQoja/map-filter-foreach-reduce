// otfiltrovat massiv strok tak chtobi nem ostalos stroki kotori soderjat simvol '@'

const important = ['I', 'www.@mail.com', 'We', 'www.@mail.ru', 'Thousand'];

const result = important.filter(el => el.length > 11);

console.log(result);