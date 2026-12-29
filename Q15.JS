function calculateTotal(price1, price2, price3, price4, price5) {

    let total = price1 + price2 + price3 + price4 + price5;

    return total;

}


function calculateFinalAmount(total, discountPercentage) {

    if (total > 10000) {

        let discount = (total * discountPercentage) / 100;

        let finalAmount = total - discount;

        return finalAmount;

    }

    else {

        return total;

    }

}


let total = calculateTotal(3000, 2500, 2000, 1500, 2000);

let finalAmount = calculateFinalAmount(total, 10);

console.log("Total Price: Rs.", total);

console.log("Final Amount: Rs.", finalAmount);