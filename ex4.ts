// Function that counts all characters in a string (including spaces)
function countString(input: string): number {
    return input.length;
}
console.log(countString("test 1"));

// Function that counts characters after removing spaces at the beginning and end of the string
function countTrimString(input: string): number {
    return input.trim().length;
}
console.log(countTrimString(" test 1 "));

// Function that combines both behaviours using an optional parameter
// If 'spaces' is true, spaces are included in the count
// If 'spaces' is false or not provided, spaces are excluded
function countBoth(val: string, spaces?: boolean): number {
    let count: number = 0;
    if (spaces) {
        count = val.length;
    } else {
        count = val.trim().length;
    }
    return count;
}
console.log(countBoth(" test1 ", true));
console.log(countBoth(" test1 ", false)); 
console.log(countBoth(" test1 ")); 