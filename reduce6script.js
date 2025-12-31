// poschitayte summu znacheniy obektov v massive

const numbers = [
    { name: 'shokolad', sum: 120 },
    { name: 'coca-cola', sum: 14 },
    { name: 'pasta', sum: 12 },
    { name: 'meat', sum: 60 },
    { name: 'cocomber', sum: 20 },
    { name: 'pototo', sum: 15 },
];

const result = numbers.reduce((result, numbers) => {
    return result + numbers.sum;
}, 0)

console.log(result);