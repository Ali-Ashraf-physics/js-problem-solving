```yaml
title: JavaScript Problem-Solving Task
description: Solve 10 JavaScript problems using basic syntax
rules:
    - Solve all 10 problems
    - Pick any 5 problems and explain in a 5-minute video with screen recording and voice-over
    - Use only plain JavaScript
    - Do your own logic - copying or AI-generated answers lead to disqualification
    - Logic and explanation matter more than perfect code
    - Create a public GitHub repository and upload code

problems:
    - id: 1
        title: Reverse a String
        description: Write a function that takes a string and returns it reversed
        example:
            input: "hello"
            output: "olleh"
    
    - id: 2
        title: Count Vowels in a String
        description: Write a function that counts vowels (a, e, i, o, u) in a string
        example:
            input: "programming"
            output: 3
    
    - id: 3
        title: Check for Palindrome
        description: Check if a string reads the same forward and backward
        examples:
            - input: "madam"
                output: true
            - input: "hello"
                output: false
    
    - id: 4
        title: Find the Maximum Number
        description: Return the largest number from an array
        example:
            input: [5, 1, 9, 3]
            output: 9
    
    - id: 5
        title: Remove Duplicates from an Array
        description: Remove all duplicate numbers from an array
        example:
            input: [1, 2, 2, 3, 4, 4]
            output: [1, 2, 3, 4]
    
    - id: 6
        title: Sum of All Numbers in an Array
        description: Return the sum of all numbers in an array
        example:
            input: [1, 2, 3, 4]
            output: 10
    
    - id: 7
        title: Find Even Numbers in an Array
        description: Return all even numbers from a given array
        example:
            input: [1, 2, 3, 4, 5, 6]
            output: [2, 4, 6]
    
    - id: 8
        title: Capitalize First Letter of Each Word
        description: Capitalize the first letter of each word in a string
        example:
            input: "hello world"
            output: "Hello World"
    
    - id: 9
        title: Find the Factorial of a Number
        description: Calculate the factorial of a number using a loop
        example:
            input: 5
            output: 120
    
    - id: 10
        title: PingPong Challenge
        description: Print numbers from 1 to 20 with special rules
        rules:
            - Multiples of 3 print "Ping"
            - Multiples of 5 print "Pong"
            - Multiples of both 3 and 5 print "PingPong"
            - Others print the number itself
        example_output: "1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16 ....."

submission:
    - A public GitHub repository link with code for all 10 problems
    - A single Google Drive link (anyone can view) with a video (max 5 minutes) explaining 5 problems with screen recording and voice-over
```
