const {odd, even} = require('./var');

function checkOddEven(num) {
    if (num % 2) { //홀수이면
        return odd;
    }
    return even;
}

module.exports = checkOddEven;