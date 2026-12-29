function checkEligibility(age) {

    if (age >= 18) {
        return "Eligible to Vote";
    }

    else {
        return "Not Eligible";
    }

}

let result1 = checkEligibility(25);
let result2 = checkEligibility(16);

console.log("Person 1:", result1);
console.log("Person 2:", result2);