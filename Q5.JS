function checkResult(mark) {

    if (mark >= 50) {
        return "Pass";
    }

    else {
        return "Fail";
    }

}

let result1 = checkResult(75);
let result2 = checkResult(40);

console.log("Student 1:", result1);
console.log("Student 2:", result2);