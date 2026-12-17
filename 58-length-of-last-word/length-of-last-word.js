/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {
    let name=s;
    return name.trim().split(" ").at(-1).length
};