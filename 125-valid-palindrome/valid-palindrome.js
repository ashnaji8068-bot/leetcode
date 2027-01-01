/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    s = s.toLowerCase().replaceAll(/[^a-z0-9]/g, "");

    const reverse = s.split("").reverse().join("");

    return reverse === s;
};