function calculateDiscount(price, percentage) {

    let discount = (price * percentage) / 100;

    let finalPrice = price - discount;

    return finalPrice;

}

let result = calculateDiscount(5000, 10);

console.log("Final Price: Rs.", result);