let flag: boolean = true;
console.log("My boolean is: " + flag);

let myName: string = "Kai";
console.log("My name is: " + myName);

let myAge: number = 20;
console.log("My age is: " + myAge);

function greet(name: string) {
    console.log("Hello, " + name.toUpperCase() + "!!");
}
greet("Kai");

let numbers: number[] = [85, 90, 78, 92];
console.log("Numbers: " + numbers);
for (let i = 0; i < numbers.length; i++) {
    console.log("Number " + numbers[i] + " is in my array");
}

let myArray2: Array<string> = ["hello", "hi", "bye"];
myArray2.forEach(function (item) {
    console.log(item);
})

let unknown: any = "ajsfh";
console.log("The value of unknown is: " + unknown);