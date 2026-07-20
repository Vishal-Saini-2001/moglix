const promt = require("prompt-sync")();

let string = promt("Enter the string:");

let array = string.split("")
let count = 0;
let itretation = 1;
let arr2 = [0];

for (let i = 0; i < array.length - 1; i += itretation) {
    if (array[i] == "(" && array[i + 1] == ")") {
        count += 2;
        itretation = 2;
        if (Math.max(...arr2) < count || !arr2.includes(count) || i == array.length - 1) { arr2.push(count) }
    } else {
        arr2.push(count);
        count = 0;
        itretation = 1;
    }
}
console.log(Math.max(...arr2));