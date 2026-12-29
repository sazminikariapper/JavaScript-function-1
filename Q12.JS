function calculateFactorial(number) {

    let factorial = 1;

    for (let i = 1; i <= number; i++) {

        factorial = factorial * i;

    }

    return factorial;

}

let result = calculateFactorial(5);

console.log("Factorial:", result);