This folder consists of topics that covered in javascript
# JavaScript Fundamentals Practice Notes

Practice notes and examples covering core JavaScript concepts from hands-on exercises and session notes.

## Table of Contents

- [Variables: `var`, `let`, and `const`](#variables-var-let-and-const)
- [Scopes: Global, Function, and Block](#scopes-global-function-and-block)
- [Data Types & Dynamic Typing](#data-types--dynamic-typing)
- [Operators](#operators)
- [Conditionals: `if-else`, `switch`, and Ternary](#conditionals-if-else-switch-and-ternary)
- [Loops and Loop Control](#loops-and-loop-control)
- [Arrays](#arrays)
- [Functions](#functions)

---

## Variables: `var`, `let`, and `const`

| Feature | `var` | `let` | `const` |
| :--- | :--- | :--- | :--- |
| **Scope** | Function or Global (ignores `{}` blocks) | Block (`{}`) | Block (`{}`) |
| **Re-declaration** | Allowed in the same scope | Not allowed in the same scope | Not allowed in the same scope |
| **Re-assignment** | Allowed | Allowed | Not allowed (must initialize on declaration) |
| **Hoisting** | Hoisted and initialized with `undefined` | Hoisted in Temporal Dead Zone (TDZ) | Hoisted in Temporal Dead Zone (TDZ) |

### Why `var` vs. `let` Matters in Block Scope

With `var`, re-declaring `salary` inside an `if` block overwrites the outer variable because `var` does not respect block scope:

```javascript
var salary = 50000;

if (true) {
  var salary = 80000;
  console.log("Inside block:", salary); // 80000
}

console.log("Outside block:", salary); // 80000 (outer value was overwritten)
```

With `let`, the inner `salary` is scoped to the `if` block, leaving the outer `salary` unchanged:

```javascript
let salary = 50000;

if (true) {
  let salary = 80000;
  console.log("Inside block:", salary); // 80000
}

console.log("Outside block:", salary); // 50000
```

---

## Scopes: Global, Function, and Block

- **Global Scope:** Declared outside any function or `{}` block; accessible throughout the file. Overusing globals can cause naming conflicts.
- **Function Scope:** Declared inside a function; accessible only within that function.
- **Block Scope:** Declared inside curly braces `{ ... }` (such as `if` blocks or `for` loops). Applies to `let` and `const`, whereas `var` leaks out to the surrounding function or global scope.

```javascript
let globalApp = "HR Portal";

function checkRole() {
  let role = "Engineer"; // function-scoped

  if (true) {
    let level = "L2"; // block-scoped
    var leakedFlag = true; // escapes the if block to function scope
    console.log(globalApp, role, level, leakedFlag);
  }

  console.log(leakedFlag); // true
  // console.log(level); // ReferenceError: level is not defined
}

checkRole();
```

---

## Data Types & Dynamic Typing

JavaScript is **dynamically typed**: variables do not have fixed types, and their type is determined at runtime by the value currently stored in them. You can check a value's type using `typeof`.

### Common Types

- **Primitive (Immutable):** `string`, `number`, `boolean`, `undefined`, `null`, `bigint`, `symbol`
- **Non-Primitive (Reference):** `object` (including plain objects, arrays, and functions)

```javascript
let employeeName = "Rahul"; // string
let age = 35;               // number
let salary = 65000.50;      // number
let isActive = true;        // boolean
let manager = null;         // typeof returns "object" (historical JS quirk)
let department;             // undefined
```

### Dynamic Re-assignment Example

```javascript
let value = 100;
console.log(typeof value); // "number"

value = "Hello";
console.log(typeof value); // "string"

value = true;
console.log(typeof value); // "boolean"
```

### Note on `NaN` and `Infinity`

Both `NaN` ("Not-a-Number") and `Infinity` have `typeof` equal to `"number"` under the IEEE 754 floating-point number standard. Converting either value to text (e.g., `String(NaN)` or template strings) produces a `"string"`.

---

## Operators

### Arithmetic Operators (`a = 20`, `b = 10`)

| Operator | Name | Example | Result |
| :--- | :--- | :--- | :--- |
| `+` | Addition | `a + b` | `30` |
| `-` | Subtraction | `a - b` | `10` |
| `*` | Multiplication | `a * b` | `200` |
| `/` | Division | `a / b` | `2` |
| `%` | Modulus (Remainder) | `a % b` | `0` |
| `**` | Exponentiation | `a ** b` | `10240000000000` |

> **Tip:** Prefer `===` and `!==` (strict equality/inequality) over `==` and `!=` to avoid unexpected type coercion.

---

## Conditionals: `if-else`, `switch`, and Ternary

### `if ... else if ... else`

Evaluates conditions from top to bottom and runs the **first** matching branch. Order matters when checking numeric thresholds.

```javascript
let experience = 18;

if (experience >= 15) {
  console.log("Senior Architect");
} else if (experience >= 8) {
  console.log("Technical Lead");
} else if (experience >= 3) {
  console.log("Software Engineer");
} else {
  console.log("Junior Developer");
}
```

### `switch` Statement

Compares one expression against fixed cases using strict equality (`===`). Use `break` to prevent fall-through into subsequent cases.

```javascript
let department = "Finance";

switch (department) {
  case "Finance":
    console.log("Finance Department");
    break;
  case "HR":
    console.log("Human Resources Department");
    break;
  case "IT":
    console.log("Information Technology Department");
    break;
  default:
    console.log("Invalid Department");
}
```

### `switch` vs. `if ... else if ... else`

| Feature | `switch` | `if ... else if ... else` |
| :--- | :--- | :--- |
| **Best for** | Matching one value against discrete cases | Ranges (`>=`, `<`), logical combinations (`&&`, `||`), complex conditions |
| **Comparison** | Strict equality (`===`) | Any truthy/falsy expression |
| **Fall-through** | Happens without `break` | Does not occur; only first `true` branch runs |
| **Fallback** | `default:` | `else` |

### Ternary Operator (`? :`)

Compact shorthand for a simple `if ... else` assignment:

```javascript
let salary = 75000;
let category = salary >= 60000 ? "High Salary" : "Low Salary";
console.log(category); // "High Salary"
```

---

## Loops and Loop Control

### Loop Types

- **`for` loop:** Best when the iteration count or array length is known upfront.
- **`while` loop:** Repeats while a condition remains `true`; update state inside the loop body to avoid infinite loops.
- **`do...while` loop:** Executes the body once before checking the condition.

```javascript
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
```

### `break`, `continue`, and `pass`

| Keyword | Languages | Behavior |
| :--- | :--- | :--- |
| **`break`** | JavaScript, Python | Exits the current loop or `switch` immediately |
| **`continue`** | JavaScript, Python | Skips the rest of the current iteration and continues with the next |
| **`pass`** | Python *(not in JS)* | Empty no-op placeholder where syntax requires a statement |

---

## Arrays

Arrays are zero-indexed, ordered collections stored in square brackets `[...]`, with `.length` giving the number of elements.

### Task: Print Odd and Even Numbers from an Array

```javascript
const myArray = [1, 2, 3, 4, 5];

for (let i = 0; i < myArray.length; i++) {
  if (myArray[i] % 2 === 0) {
    console.log(myArray[i] + " is even");
  } else {
    console.log(myArray[i] + " is odd");
  }
}
```

Output:

```text
1 is odd
2 is even
3 is odd
4 is even
5 is odd
```

---

## Functions

Functions group reusable logic and can return values using `return`.

### Common Function Forms

- **Function Declaration:** Named function (`function add(a, b) {}`); hoisted for calling before its definition.
- **Function Expression:** Function assigned to a variable (`const add = function(a, b) {};`); not hoisted for calling prior to assignment.
- **Arrow Function:** Concise syntax (`const square = (n) => n * n;`); implicit return for single expressions and lexical `this`.
- **Anonymous / Callback Function:** Unnamed function passed as an argument (e.g., to `.map()` or `setTimeout()`).
- **IIFE:** Immediately Invoked Function Expression (`(function() { ... })();`) that runs right away and isolates local variables.

```javascript
function greet(name) {
  return `Hello, ${name}!`;
}

const double = (num) => num * 2;

console.log(greet("Nowshin"));
console.log(double(10));
```
