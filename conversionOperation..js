let score = undefined; //undefined is a datatype in which we have not assigned any value to the variable

console.log( score);
console.log(typeof(score));

let valueInNumber = Number(score) //we can change hte type of datatype by using this synax here Number is a datatype in which we want to change *'N' of Number must be uppercase *
console.log(typeof valueInNumber);
console.log(valueInNumber);

let isLoggedIn = 1

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn);





 
// # JavaScript – Type Conversion

// ## 1. What is Type Conversion?

// Type Conversion means converting one data type into another data type.

// Example:
// ```js
// let age = "16";

// age = Number(age);

// console.log(age);
// console.log(typeof age);
// ```
// Output:
// ```js
// 16
// number
// ```

// Here, String is converted into Number.

// ## 2. Types of Type Conversion

// JavaScript has three important conversion methods:

// ### A. Number()

// `Number()` converts a value into a Number data type.

// Example:
// ```js
// let a = "50";
// let b = Number(a);

// console.log(b);
// console.log(typeof b);
// ```
// Output:
// ```js
// 50
// number
// ```

// Some important conversions:

// | Value | Result |
// |---|---|
// | "25" | 25 |
// | "100" | 100 |
// | true | 1 |
// | false | 0 |
// | "" | 0 |
// | "Abhay" | NaN |

// **NaN:** Not a Number. It means the value cannot be converted into a valid number.

// ### B. String()

// `String()` converts a value into a String data type.

// Example:
// ```js
// let age = 16;
// let result = String(age);

// console.log(result);
// console.log(typeof result);
// ```
// Output:
// ```js
// 16
// string
// ```

// ### C. Boolean()

// `Boolean()` converts a value into either true or false.

// Example:
// ```js
// let a = 1;
// let result = Boolean(a);

// console.log(result);
// ```
// Output:
// ```js
// true
// ```

// Some important conversions:

// | Value | Result |
// |---|---|
// | 1 | true |
// | 0 | false |
// | "" | false |
// | "Hello" | true |
// | "false" | true |
// | null | false |
// | undefined | false |

// **Important Rules:**
// - Empty string ("") = false
// - Non-empty string = true
// - 0 = false
// - Any non-zero number = true

// ## 3. Difference Between Number and String

// ```js
// let a = 10;
// let b = "10";

// console.log(typeof a);
// console.log(typeof b);
// ```

// Output:
// ```js
// number
// string
// ```

// Remember:
// - 10 is a Number.
// - "10" is a String.
// - Both look similar but have different data types.

// ## 4. Real-Life Example

// ```js
// let age = "16";

// console.log(age + 5);
// ```

// Output:
// ```js
// 165
// ```

// Why?

// Because JavaScript joins the String and Number instead of performing addition.

// After Type Conversion:

// ```js
// let age = "16";

// age = Number(age);

// console.log(age + 5);
// ```

// Output:
// ```js
// 21
// ```

// ## 5. Important Points to Remember

// 1. `Number()` converts a value into Number.
// 2. `String()` converts a value into String.
// 3. `Boolean()` converts a value into true or false.
// 4. `typeof` is used to check the data type of a value.
// 5. `NaN` means Not a Number.
// 6. An empty string is false, but a non-empty string is true.

// **Quick Revision:**

// ```js
// Number("100");    // 100
// String(100);      // "100"
// Boolean(1);       // true
// Boolean(0);       // false
// Number(true);     // 1
// Number(false);    // 0
// Number("Hello");  // NaN
// ```

// **Conclusion:** Type Conversion helps us change data from one type to another so that JavaScript can perform operations correctly.
