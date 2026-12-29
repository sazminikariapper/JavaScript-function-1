function calculateGrade(mark) {

    if (mark >= 75 && mark <= 100) {

        return "A";

    }

    else if (mark >= 65 && mark <= 74) {

        return "B";

    }

    else if (mark >= 55 && mark <= 64) {

        return "C";

    }

    else if (mark >= 35 && mark <= 54) {

        return "S";

    }

    else if (mark >= 0 && mark < 35) {

        return "F";

    }

    else {

        return "Invalid Mark";

    }

}

let result = calculateGrade(80);

console.log("Student Grade:", result);