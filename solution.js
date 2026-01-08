// Problem 1: Reverse a String
const reverseString = (str) => str.split('').reverse().join('');

// Problem 2: Count Vowels in a String
const countVowels = (str) => (str.match(/[aeiou]/gi) || []).length;

// Problem 3: Check for Palindrome
const isPalindrome = (str) => {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === cleaned.split('').reverse().join('');
};

// Problem 4: Find the Maximum Number
const findMaxNumber = (arr) => arr.length === 0 ? null : Math.max(...arr);

// Problem 5: Remove Duplicates from an Array
const removeDuplicates = (arr) => [...new Set(arr)];

// Problem 6: Sum of All Numbers in an Array
const sumArray = (arr) => arr.reduce((sum, num) => sum + num, 0);

// Problem 7: Find Even Numbers in an Array
const findEvenNumbers = (arr) => arr.filter(num => num % 2 === 0);

// Problem 8: Capitalize First Letter of Each Word
const capitalizeWords = (str) =>
    str
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');

// Problem 9: Find the Factorial of a Number (using loop as required)
const factorial = (n) => {
    if (n < 0) return null;
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
};

// Problem 10: PingPong Challenge
// Note: Arrow function with block body for console output
const pingPong = () => {
    for (let i = 1; i <= 20; i++) {
        if (i % 15 === 0) {
            console.log("PingPong");
        } else if (i % 3 === 0) {
            console.log("Ping");
        } else if (i % 5 === 0) {
            console.log("Pong");
        } else {
            console.log(i);
        }
    }
};