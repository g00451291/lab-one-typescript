function countString(input) {
    return input.length;
}
console.log(countString("test 1"));
function countTrimString(input) {
    return input.trim().length;
}
console.log(countTrimString(" test 1 "));
function countBoth(val, spaces) {
    var count = 0;
    if (spaces) {
        count = val.length;
    }
    else {
        count = val.trim().length;
    }
    return count;
}
console.log(countBoth(" test1 ", true));
console.log(countBoth(" test1 ", false));
console.log(countBoth(" test1 "));
