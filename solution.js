// Problem 1: Reverse a String
const reverseString = (str) => str
    .split('') // Split the string into an array of characters
    .reverse() // Reverse the array
    .join(''); // Join the array back into a string

// Problem 2: Count Vowels in a String
const countVowels = (str) => 
    (str.match(/[aeiou]/gi) || []) // Find all vowels (case-insensitive) or return empty array
    .length; // Return the count of vowels found

// Problem 3: Check for Palindrome
const isPalindrome = (str) => {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, ''); // Convert to lowercase and remove special characters
    return cleaned === cleaned.split('').reverse().join(''); // Check if cleaned string equals its reverse
};

// Problem 4: Find the Maximum Number
const findMaxNumber = (arr) => 
    arr.length === 0 ? null : // Return null if array is empty
    Math.max(...arr); // Otherwise spread array and find the maximum value

// Problem 5: Remove Duplicates from an Array
const removeDuplicates = (arr) => 
    [...new Set(arr)]; // Convert array to Set (removes duplicates) then spread back into array

// Problem 6: Sum of All Numbers in an Array
const sumArray = (arr) => 
    arr.reduce((sum, num) => sum + num, 0); // Accumulate all numbers starting from 0

// Problem 7: Find Even Numbers in an Array
const findEvenNumbers = (arr) => 
    arr.filter(num => num % 2 === 0); // Keep only numbers where remainder of division by 2 is 0

// Problem 8: Capitalize First Letter of Each Word
const capitalizeWords = (str) =>
    str
        .split(' ') // Split string into words by space
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // Capitalize first letter and lowercase the rest
        .join(' '); // Join words back with space

// Problem 9: Find the Factorial of a Number (using loop as required)
const factorial = (n) => {
    if (n < 0) return null; // Factorial is not defined for negative numbers
    if (n === 0 || n === 1) return 1; // Base case: 0! = 1! = 1
    let result = 1;
    for (let i = 2; i <= n; i++) { // Multiply all numbers from 2 to n
        result *= i;
    }
    return result; // Return the final factorial result
};

// Problem 10: PingPong Challenge
const pingPong = () => {
    for (let i = 1; i <= 20; i++) { // Loop from 1 to 20
        if (i % 15 === 0) { // If divisible by both 3 and 5
            console.log("PingPong");
        } else if (i % 3 === 0) { // If divisible by 3 only
            console.log("Ping");
        } else if (i % 5 === 0) { // If divisible by 5 only
            console.log("Pong");
        } else { // Otherwise print the number
            console.log(i);
        }
    }
};



// console.log examples for testing
console.log(reverseString("hello")); // "olleh"
console.log(countVowels("hello world")); // 3
console.log(isPalindrome("A man a plan a canal Panama")); // true
console.log(findMaxNumber([1, 3, 2, 5, 4])); // 5
console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // [1, 2, 3, 4]
console.log(sumArray([1, 2, 3, 4])); // 10
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6])); // [2, 4, 6]
console.log(capitalizeWords("hello world")); // "Hello World"
console.log(factorial(5)); // 120
pingPong(); // Outputs PingPong results from 1 to 20