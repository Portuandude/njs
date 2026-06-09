const {odd, even} = require('./var');
const checkOddEven = require('./fune');

function checkNumber(str) {
    if(str.length % 2) {
        return odd;
    }
    return even;
}

console.log(checkNumber(10));
console.log(checkStringOddOrEnven('hello'));
