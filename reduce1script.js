// naydite summu vsex elementi v massive chisel

const firstnumber = [1, 10, 15, 26, 37, 48, 59];

const resultnumber = firstnumber.reduce((resultnumber, firstnumber) => {
    return resultnumber + firstnumber;
}, 0);

console.log(resultnumber );