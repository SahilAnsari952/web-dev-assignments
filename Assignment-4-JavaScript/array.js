// JavaScript Assignment: Understanding Functions
// (Submission file name "array.js" as given in the assignment.)

// ================= Part A – Function Declaration and Calling =================

// Q1. Create Your First Function
function greet() {
    console.log("Hello Students");
}
greet();

// Q2. Call a Function Multiple Times
function welcome() {
    console.log("Welcome to JavaScript");
}
welcome();
welcome();
welcome();

// Q3. Function with One Parameter
function greetStudent(studentName) {
    console.log("Welcome " + studentName);
}
greetStudent("Rahul");
greetStudent("Priya");

// Q4. Function with Two Parameters
function studentDetails(studentName, studentAge) {
    console.log("Student Name: " + studentName);
    console.log("Student Age: " + studentAge);
}
studentDetails("Rahul", 20);

// ================= Part B – Understanding Return =================

// Q5. Return a Number
function getNumber() {
    return 100;
}
let number = getNumber();
console.log(number);

// Q6. Add Two Numbers Using Return
function addNumbers(a, b) {
    return a + b;
}
let result = addNumbers(10, 20);
console.log(result);

// Q7. Multiply Two Numbers
function multiplyNumbers(a, b) {
    return a * b;
}
console.log(multiplyNumbers(5, 4));

// Q8. Return a Student's Name
function getStudentName(studentName) {
    return studentName;
}
let name = getStudentName("Amit");
console.log(name);

// ================= Part C – Understanding Function Behaviour =================

// Q9. Difference Between console.log() and return
function showMessage() {
    console.log("Hello JavaScript"); // only prints, returns nothing
}

function getMessage() {
    return "Hello JavaScript"; // sends the value back
}

showMessage();
console.log(getMessage());

let result1 = showMessage(); // prints "Hello JavaScript", but stores undefined
let result2 = getMessage();  // stores "Hello JavaScript"

console.log(result1); // undefined
console.log(result2); // Hello JavaScript
// Observation: showMessage() displays the text but returns nothing, so result1 is undefined.
// getMessage() returns the text, so result2 holds the value and can be used later.

// Q10. Function with a Condition
function checkAge(age) {
    if (age >= 18) {
        return "Eligible to Vote";
    } else {
        return "Not Eligible to Vote";
    }
}
console.log(checkAge(20));
console.log(checkAge(15));

// ================= Part D – Arrow Functions =================

// Q11. Create an Arrow Function
// (named greetArrow because "greet" is already declared in Q1 in this same file)
const greetArrow = () => {
    console.log("Hello Students");
};
greetArrow();

// Q12. Arrow Function with Return
const subtract = (a, b) => {
    return a - b;
};
console.log(subtract(20, 10));
