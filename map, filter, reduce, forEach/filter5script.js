// otfiltrovat massiv obektov tak chtobi nem ostalos tolko obekti pole age, bolshim 18

const firstname = [
    {name: 'Tom', age: 16},
    {name: 'Sarah', age: 20},
    {name: 'John', age: 18},
    {name: 'George', age: 19},
];

const obj = firstname.filter(person => person.age > 18 );

console.log(obj);