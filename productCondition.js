// productCondition.js
// This program asks the user to enter integers until they type q or Q.
// It then checks whether the product of any two entered integers equals a third entered integer.

// Import the readline module so the program can read input from the user in Node.js.
const readline = require("readline");

// Create the input/output interface for the terminal.
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// This array stores all valid integers entered by the user.
const numbers = [];

// This function checks whether the user's input is a valid integer.
// It allows negative numbers such as -3, but does not allow decimals or words.
function isIntegerInput(input) {
  return /^-?\d+$/.test(input);
}

// This function checks whether any two numbers multiply to equal a third number.
// It uses different array positions so the same entered value is not reused as two separate numbers
// unless the user actually entered it more than once.
function findProductCondition(values) {
  for (let i = 0; i < values.length; i++) {
    for (let j = 0; j < values.length; j++) {
      for (let k = 0; k < values.length; k++) {
        if (i !== j && i !== k && j !== k) {
          if (values[i] * values[j] === values[k]) {
            return {
              found: true,
              first: values[i],
              second: values[j],
              product: values[k]
            };
          }
        }
      }
    }
  }

  return {
    found: false
  };
}

// This function displays the numbers entered by the user.
function echoNumbers() {
  if (numbers.length === 0) {
    console.log("You entered no integers.");
  } else {
    console.log("You entered: " + numbers.join(", "));
  }
}

// This function prints whether the condition was met.
function displayResult() {
  const result = findProductCondition(numbers);

  if (result.found) {
    console.log(
      "Condition is met: " +
      result.first +
      " x " +
      result.second +
      " = " +
      result.product
    );
  } else {
    console.log("Condition was not met");
  }
}

// This function repeatedly asks the user for input until they enter q or Q.
function askForInput() {
  rl.question("Enter an integer or q to quit: ", function(input) {
    const cleanedInput = input.trim();

    // q or Q ends the program.
    if (cleanedInput.toLowerCase() === "q") {
      echoNumbers();
      displayResult();
      rl.close();
      return;
    }

    // If the input is a valid integer, convert it to a number and store it.
    if (isIntegerInput(cleanedInput)) {
      numbers.push(parseInt(cleanedInput, 10));
    } else {
      console.log("Error: Please enter an integer or q to quit.");
    }

    // Ask again.
    askForInput();
  });
}

// Start the program.
askForInput();