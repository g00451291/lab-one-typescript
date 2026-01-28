var flag = true;
console.log("My boolean is: " + flag);
var myName = "Kai";
console.log("My name is: " + myName);
var myAge = 20;
console.log("My age is: " + myAge);
function greet(name) {
    console.log("Hello, " + name.toUpperCase() + "!!");
}
greet("Kai");
var numbers = [85, 90, 78, 92];
console.log("Numbers: " + numbers);
for (var i = 0; i < numbers.length; i++) {
    console.log("Number " + numbers[i] + " is in my array");
}
var myArray2 = ["hello", "hi", "bye"];
myArray2.forEach(function (item) {
    console.log(item);
});
var unknown = "ajsfh";
console.log("The value of unknown is: " + unknown);
