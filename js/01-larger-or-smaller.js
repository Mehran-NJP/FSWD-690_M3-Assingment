let firstNumber = parseInt(prompt("Enter the first integer:"), 10);
let secondNumber = parseInt(prompt("Enter the second integer:"), 10);

if (firstNumber > secondNumber) {
    alert("The larger number is " + firstNumber + ".");
} else if (secondNumber > firstNumber) {
    alert("The larger number is " + secondNumber + ".");
} else {
    alert("Both numbers are equal.");
}
