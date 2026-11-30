// Question:
// Given a string s representing a valid expression, implement a basic calculator to evaluate it, and return the result of the evaluation.

// Note: You are not allowed to use any built-in function which evaluates strings as mathematical expressions, such as eval().

 

// Example 1:

// Input: s = "1 + 1"
// Output: 2
// Example 2:

// Input: s = " 2-1 + 2 "
// Output: 3
// Example 3:

// Input: s = "(1+(4+5+2)-3)+(6+8)"
// Output: 23
 

// Constraints:

// 1 <= s.length <= 3 * 105
// s consists of digits, '+', '-', '(', ')', and ' '.
// s represents a valid expression.
// '+' is not used as a unary operation (i.e., "+1" and "+(2 + 3)" is invalid).
// '-' could be used as a unary operation (i.e., "-1" and "-(2 + 3)" is valid).
// There will be no two consecutive operators in the input.
// Every number and running calculation will fit in a signed 32-bit integer.


function calculate(s: string): number {
    const stack: number[] = [];

    let result: number = 0;
    let number: number = 0;
    let sign: number = 1;

    for (let i = 0; i < s.length; i++) {
        const char: string = s[i];

        // Build the number
        if (char >= '0' && char <= '9') {
            number = number * 10 + Number(char);
        }

        // Addition
        else if (char === '+') {
            result += number * sign;
            number = 0;
            sign = 1;
        }

        // Subtraction
        else if (char === '-') {
            result += number * sign;
            number = 0;
            sign = -1;
        }

        // Opening parenthesis
        else if (char === '(') {
            stack.push(result);
            stack.push(sign);

            result = 0;
            sign = 1;
        }

        // Closing parenthesis
        else if (char === ')') {
            result += number * sign;
            number = 0;

            result *= stack.pop()!;
            result += stack.pop()!;
        }
    }

    // Add the last number
    result += number * sign;

    return result;
}
const expression = "(1+(4+5+2)-3)+(6+8)";
const answer = calculate(expression);
console.log(answer); // Output: 23  

