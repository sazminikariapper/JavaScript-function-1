function calculateBill(units) {

    let bill;

    if (units >= 0 && units <= 60) {

        bill = units * 10;

    }

    else if (units <= 120) {

        bill = units * 15;

    }

    else {

        bill = units * 20;

    }

    return bill;

}

let result = calculateBill(100);

console.log("Electricity Bill: Rs.", result);