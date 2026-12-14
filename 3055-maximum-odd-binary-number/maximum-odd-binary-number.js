/**
 * @param {string} s
 * @return {string}
 */

var maximumOddBinaryNumber = function(s) {
    let ones = 0;
    let zeros = 0;

    for (let char of s) {
        if (char === "1") {
            ones++;
        } else {
            zeros++;
        }
    }

    return "1".repeat(ones - 1) + "0".repeat(zeros) + "1";
};
