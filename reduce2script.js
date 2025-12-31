// poschitayte kolichestvo polojitelnix chisel massive

const numberline = [2, -3, 4, 5, -6, -7, 10, -14];

const result = numberline.reduce((result, numberline) => {
    if (numberline >= 0) {
        return result + numberline;
    } else {
        return result;
    }
}, 0)

console.log(result);