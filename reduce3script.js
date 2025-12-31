// naydite maksimalniy chislo v massive chisel

const searchMaxNumber = [2, 3, 6, 12, 33, 41, 57, 88];

const result = searchMaxNumber.reduce((result, searchMaxNumber) => {
    return Math.max(searchMaxNumber);
}, 0)

console.log(result);