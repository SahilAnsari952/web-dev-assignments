// JavaScript Assignment: Map(), Filter() and Reduce()
// No traditional loops are used – only array methods.

// ================= Part A: Map() =================

// Q1. Square of each number
const numbers = [2, 4, 6, 8, 10];
const squares = numbers.map((num) => num * num);
console.log("Q1:", squares); // [4, 16, 36, 64, 100]

// Q2. Convert names to uppercase
const names = ["rahul", "amit", "priya", "neha"];
const upperNames = names.map((name) => name.toUpperCase());
console.log("Q2:", upperNames); // ["RAHUL", "AMIT", "PRIYA", "NEHA"]

// Q3. Increase every price by 10%
const prices = [100, 200, 300, 400];
const increasedPrices = prices.map((price) => price + price * 0.1);
console.log("Q3:", increasedPrices); // [110, 220, 330, 440]

// ================= Part B: Filter() =================

// Q4. Numbers greater than 20
const values = [12, 25, 8, 40, 15, 60];
const greaterThan20 = values.filter((num) => num > 20);
console.log("Q4:", greaterThan20); // [25, 40, 60]

// Q5. Students who scored more than 50 marks
let students = [
    { name: "Rahul", marks: 85 },
    { name: "Amit", marks: 35 },
    { name: "Priya", marks: 90 },
    { name: "Neha", marks: 45 }
];
const above50 = students.filter((student) => student.marks > 50);
console.log("Q5:", above50); // Rahul (85), Priya (90)

// Q6. Products cheaper than 20000
let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 15000 },
    { name: "Headphones", price: 2000 },
    { name: "Tablet", price: 25000 }
];
const cheapProducts = products.filter((product) => product.price < 20000);
console.log("Q6:", cheapProducts); // Mobile, Headphones

// ================= Part C: Reduce() =================

// Q7. Total sum
const nums = [10, 20, 30, 40, 50];
const total = nums.reduce((sum, num) => sum + num, 0);
console.log("Q7:", total); // 150

// Q8. Total shopping amount
const shoppingPrices = [100, 200, 300, 400];
const shoppingTotal = shoppingPrices.reduce((sum, price) => sum + price, 0);
console.log("Q8:", shoppingTotal); // 1000

// Q9. Count numbers greater than 30 using reduce()
const list = [10, 25, 30, 45, 50, 60];
const countAbove30 = list.reduce((count, num) => (num > 30 ? count + 1 : count), 0);
console.log("Q9:", countAbove30); // 3 (45, 50, 60)

// ================= Part D: Mixed Practice =================

// Q10. Filter > 5, multiply by 2, then total
const mixed = [2, 5, 8, 10, 15, 20];
const filtered = mixed.filter((num) => num > 5);           // [8, 10, 15, 20]
const doubled = filtered.map((num) => num * 2);            // [16, 20, 30, 40]
const doubledTotal = doubled.reduce((sum, num) => sum + num, 0); // 106
console.log("Q10: filtered =", filtered, "| doubled =", doubled, "| total =", doubledTotal);

// Q11. Students with 60 or above: names and total marks
let studentData = [
    { name: "Rahul", marks: 80 },
    { name: "Amit", marks: 35 },
    { name: "Priya", marks: 90 },
    { name: "Neha", marks: 60 }
];
const selectedStudents = studentData.filter((student) => student.marks >= 60);
const selectedNames = selectedStudents.map((student) => student.name);
const selectedTotal = selectedStudents.reduce((sum, student) => sum + student.marks, 0);
console.log("Q11: names =", selectedNames, "| total marks =", selectedTotal); // [Rahul, Priya, Neha], 230

// Q12. Final shopping bill (price × quantity)
let cart = [
    { name: "Laptop", price: 50000, quantity: 1 },
    { name: "Mouse", price: 500, quantity: 2 },
    { name: "Keyboard", price: 1500, quantity: 1 }
];
const finalBill = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
console.log("Q12: Final bill =", finalBill); // 52500
