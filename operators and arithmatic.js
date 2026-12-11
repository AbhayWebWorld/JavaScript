let meow = "Abhay"

console.log(meow)

  let a = 10;
  let b = 4;
//   console.log(a + b)
//   console.log(a - b)
//   console.log(a * b)
//   console.log(a / b)
//   console.log(a ** b)
//   console.log(a % b)



  // console.log(++a) //a++ se phele toh a ki value 18 ki dikhayega aage woh 1+ means 19 ho jayegi lekin ++a se phele a ki value 19 ho jayegi aur wohi print hoga
  // console.log(a++)
  // console.log(a--)
  // console.log(--a)

  // Assignment Operators 

  // let assignment = 10;
  // assignment += 5
  // console.log(assignment)
  // assignment -= 5
  // console.log(assignment)
  // assignment *= 5
  // console.log(assignment)
  // assignment /= 5
  // console.log(assignment)
  // assignment **= 5
  // console.log(assignment)
  // assignment %= 5
  // console.log(assignment)
  
//Comparison Operators

// let x = 6;    //both are equal in number situation but not in the type of string so === show it false and == show it true
// let y = "6";

// let x = 5;
// let y = 7;

// console.log(x == y)
// console.log(x != y)
// console.log(x === y)
// console.log(x !== y)
//  console.log(x > y)
//  console.log(x < y)
// console.log(x >= y)
// console.log(x <= y)
   

// logical OPerators

let k = 5;
let m = 6;
console.table([
  k < m && k == 5,
  k > m && k == 5,
  k > m && k == 0,
  k < m && k == 8
]);


// //1. AND Operator (&&)
// Rule: Dono conditions TRUE honi chahiye, tabhi result TRUE aayega.
// Condition 1	Condition 2	Result
// TRUE	TRUE =	TRUE
// TRUE	FALSE =	FALSE
// FALSE	TRUE =	FALSE
// FALSE	FALSE =	FALSE

// Yaad rakho: AND mein ek bhi FALSE hua toh result FALSE.//

let o = 5;
let n = 6;

console.table([ o < n || o == 5,
                o > n || o == 5,
                o > n || o == 0, 
                o < n || o == 8 ])


// 2. OR Operator (||)
// Rule: Dono conditions mein se koi ek TRUE honi chahiye,
// tabhi result TRUE aayega.

// Condition 1    Condition 2    Result
// TRUE           TRUE           TRUE
// TRUE           FALSE          TRUE
// FALSE          TRUE           TRUE
// FALSE          FALSE          FALSE

// Yaad rakho: OR mein ek bhi condition TRUE hui toh result TRUE.


// # **3. NOT Logical Operator (**`!`**)**

// **Meaning:** NOT operator kisi bhi condition ke result ko reverse (ulta) kar deta hai.

// **Rule:**

// - TRUE ko FALSE bana deta hai.
// - FALSE ko TRUE bana deta hai.

// ### **1. Truth Table**

// | Condition | NOT (`!`) Result |
// | --------- | ---------------- |
// | TRUE      | FALSE            |
// | FALSE     | TRUE             |

// ### **2. Example**

// ```
let l = 5;
let u = 6;

console.log(!(l < u));
console.log(!(l > u));
console.log(!(l == 5));
console.log(!(l == 0));
// ```

// ### **3. Output Table**

// | Code        | Original Condition | Result |
// | ----------- | ------------------ | ------ |
// | `!(l < u)`  | TRUE               | FALSE  |
// | `!(l > u)`  | FALSE              | TRUE   |
// | `!(l == 5)` | TRUE               | FALSE  |
// | `!(l == 0)` | FALSE              | TRUE   |

// ### **4. Yaad Rakho**

// - `!true` = `false`
// - `!false` = `true`

// **NOT (**`!`**) operator condition ke result ko ulta kar deta hai.**





























//   # JavaScript – Increment & Decrement Operators

// ## 1. Increment (++)

// Increment means increasing a value by 1.

// **Pre-Increment (++a)**
// - First increases the value by 1.
// - Then prints the updated value.

// ```js
// let a = 10;
// console.log(++a); // 11
// ```

// **Post-Increment (a++)**
// - First prints the current value.
// - Then increases the value by 1.

// ```js
// let a = 10;
// console.log(a++); // 10
// ```

// ## 2. Decrement (--)

// Decrement means decreasing a value by 1.

// **Pre-Decrement (--a)**
// - First decreases the value by 1.
// - Then prints the updated value.

// ```js
// let a = 10;
// console.log(--a); // 9
// ```

// **Post-Decrement (a--)**
// - First prints the current value.
// - Then decreases the value by 1.

// ```js
// let a = 10;
// console.log(a--); // 10
// ```

// ## Quick Revision

// | Operator | Meaning |
// |---|---|
// | ++a | First increase, then print |
// | a++ | First print, then increase |
// | --a | First decrease, then print |
// | a-- | First print, then decrease |

// **Remember:**
// - Pre = Change first, use later.
// - Post = Use first, change later.
  
 
