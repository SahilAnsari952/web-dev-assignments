// JavaScript Assignment: Objects
// Each question uses its own block { } so that variable names like "student"
// can be reused without clashing.

// ================= Part A – Creating and Accessing Objects =================

// Q1. Create a Student Object
const student = {
    name: "Rahul",
    age: 20,
    course: "JavaScript",
    marks: 85
};
console.log("Q1:", student);

// Q2. Access Object Properties (dot notation)
console.log("Q2:");
console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Course:", student.course);
console.log("Marks:", student.marks);

// Q3. Access Properties Using Bracket Notation
const employee = {
    name: "Amit",
    age: 25,
    department: "IT",
    salary: 35000
};
console.log("Q3:");
console.log("Name:", employee["name"]);
console.log("Department:", employee["department"]);
console.log("Salary:", employee["salary"]);

// Q4. Create a Product Object
const product = {
    productName: "Laptop",
    brand: "Dell",
    price: 55000,
    stock: 10
};
console.log("Q4:", product);

// ================= Part B – Adding, Updating and Deleting Properties =================

// Q5. Add New Properties
{
    const student = {
        name: "Priya",
        age: 21
    };
    student.course = "Python";
    student.marks = 90;
    student.city = "Mumbai";
    console.log("Q5:", student);
}

// Q6. Update Object Properties
const car = {
    brand: "Honda",
    model: "City",
    color: "White",
    price: 1200000
};
car.color = "Black";
car.price = 1300000;
car.model = "Amaze";
console.log("Q6:", car);

// Q7. Delete Object Properties
const user = {
    name: "Rahul",
    age: 22,
    email: "rahul@gmail.com",
    password: "rahul123"
};
delete user.password;
console.log("Q7:", user);

// ================= Part C – Object Properties =================

// Q8. Check Whether a Property Exists (in operator)
const mobile = {
    brand: "Samsung",
    model: "S24",
    price: 75000
};
console.log("Q8:");
console.log("brand exists:", "brand" in mobile);   // true
console.log("camera exists:", "camera" in mobile); // false
console.log("price exists:", "price" in mobile);   // true

// Q9. Display All Object Keys
const book = {
    title: "JavaScript Basics",
    author: "John",
    price: 500,
    pages: 250
};
console.log("Q9:", Object.keys(book));

// Q10. Display All Object Values
console.log("Q10:", Object.values(book));

// Q11. Display Object Entries
console.log("Q11:");
Object.entries(book).forEach(([key, value]) => {
    console.log(`${key}: ${value}`);
});

// ================= Part D – Object Methods =================

// Q12. Create a Calculator Object
const calculator = {
    num1: 20,
    num2: 10,
    add() {
        return this.num1 + this.num2;
    },
    subtract() {
        return this.num1 - this.num2;
    },
    multiply() {
        return this.num1 * this.num2;
    },
    divide() {
        return this.num1 / this.num2;
    }
};
console.log("Q12:");
console.log("Addition:", calculator.add());
console.log("Subtraction:", calculator.subtract());
console.log("Multiplication:", calculator.multiply());
console.log("Division:", calculator.divide());

// Q13. Student Introduction
{
    const student = {
        name: "Rahul",
        age: 20,
        course: "B.Tech CSE",
        introduce() {
            console.log(`Hello, my name is ${this.name}.`);
            console.log(`I am ${this.age} years old.`);
            console.log(`I am studying ${this.course}.`);
        }
    };
    console.log("Q13:");
    student.introduce();
}

// ================= Part E – Nested Objects and Destructuring =================

// Q14. Create a Nested Object
const collegeStudent = {
    name: "Amit",
    age: 21,
    course: "B.Tech",
    address: {
        city: "Mumbai",
        state: "Maharashtra",
        pincode: 410210
    }
};
console.log("Q14:");
console.log("Name:", collegeStudent.name);
console.log("City:", collegeStudent.address.city);
console.log("State:", collegeStudent.address.state);
console.log("Pincode:", collegeStudent.address.pincode);

// Q15. Object Destructuring
const laptop = {
    brand: "HP",
    model: "Pavilion",
    price: 65000,
    processor: "Intel i5"
};
const { brand, model, price } = laptop;
console.log("Q15:");
console.log("Brand:", brand);
console.log("Model:", model);
console.log("Price:", price);
