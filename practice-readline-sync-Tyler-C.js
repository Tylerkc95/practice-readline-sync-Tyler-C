const input = require('readline-sync');
let name = input.question("What is your name? ")
console.log("Hello, " + name + "!")
let ans1 = input.question("What data type is \"true?\"? ");
let ans2 = input.question("Give an example of a falsy value. ");
let ans3 = input.question("Is the function Number() used in implicit or explicit data type conversion? ");
let ans4 = input.question("What is the output of the following code snippet? console.log(5 * \"null\") ");
let ans5 = input.questionFloat("What is the output of the following code snippet? console.log(parseInt(\"You ordered 34 pizzas?!\")) ");
console.log("You provided the following answers: "+ans1+", "+ans2+", "+ans3+", "+ans4+", and "+ans5+".");