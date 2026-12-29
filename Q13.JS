function checkPalindrome(word) {

    let reverse = "";

    for (let i = word.length - 1; i >= 0; i--) {

        reverse = reverse + word[i];

    }

    if (word == reverse) {

        return "Palindrome";

    }

    else {

        return "Not Palindrome";

    }

}

let result1 = checkPalindrome("madam");
let result2 = checkPalindrome("hello");

console.log("Word 1:", result1);
console.log("Word 2:", result2);