// izvlech tolko imena iz massiva obektov

const obekt = [
    { imya: 'Tom', vozrast: 25 },
    { imya: 'Jone', vozrast: 30 },
    { imya: 'Sarah', vozrast: 36 }
];

const massivname = obekt.map(item => item.imya);

console.log(massivname);