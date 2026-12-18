// Assignment 2: Student Management System Using JavaScript Arrays

const students = [
    { id: 1, name: "Rahul", age: 20, marks: 85, course: "JavaScript" },
    { id: 2, name: "Priya", age: 21, marks: 72, course: "Python" },
    { id: 3, name: "Amit", age: 19, marks: 91, course: "Java" },
    { id: 4, name: "Sneha", age: 22, marks: 65, course: "JavaScript" },
    { id: 5, name: "Rohan", age: 20, marks: 45, course: "Python" }
];

const PASS_MARKS = 35;

// ================= Part A – Basic Array Operations =================
// Part A changes the array (push/unshift/shift/pop), so we work on a copy
// to keep the original dataset intact for the remaining parts.
const studentList = [...students];

// Task 1: Display all student details
console.log("Task 1 - All students:");
console.log(students);

// Task 2: Display the total number of students
console.log("Task 2 - Total students:", students.length);

// Task 3: Add a new student at the end of the array (push changes the array)
studentList.push({ id: 6, name: "Kiran", age: 21, marks: 78, course: "Java" });
console.log("Task 3 - After push:", studentList);

// Task 4: Add a new student at the beginning of the array (unshift changes the array)
studentList.unshift({ id: 7, name: "Neha", age: 20, marks: 88, course: "Python" });
console.log("Task 4 - After unshift:", studentList);

// Task 5: Remove the first student (shift returns the removed student)
const removedFirst = studentList.shift();
console.log("Task 5 - Removed first student:", removedFirst);

// Task 6: Remove the last student (pop returns the removed student)
const removedLast = studentList.pop();
console.log("Task 6 - Removed last student:", removedLast);
console.log("Array after Part A:", studentList);

// Task 7: Find the index of a student using the student's name
const searchName = "Sneha";
const studentIndex = students.findIndex((student) => student.name === searchName);
console.log(`Task 7 - Index of ${searchName}:`, studentIndex);

// Task 8: Check whether a student named "Amit" exists
const studentNames = students.map((student) => student.name);
console.log('Task 8 - Does "Amit" exist?', studentNames.includes("Amit"));

// ================= Part B – Using map() =================
// Task 9: New array containing only student names
const names = students.map((student) => student.name);
console.log("Task 9 - Names:", names);

// Task 10: New array with 5 bonus marks added to every student
// (spread creates new objects so the original students are not changed)
const studentsWithBonus = students.map((student) => ({ ...student, marks: student.marks + 5 }));
console.log("Task 10 - With bonus marks:", studentsWithBonus);

// Task 11: Convert all student names into uppercase
const upperCaseNames = students.map((student) => student.name.toUpperCase());
console.log("Task 11 - Uppercase names:", upperCaseNames);

// ================= Part C – Using filter() =================
// Task 12: Students who scored above 80 marks
const above80 = students.filter((student) => student.marks > 80);
console.log("Task 12 - Scored above 80:", above80);

// Task 13: Students who failed (marks below 50)
const failedBelow50 = students.filter((student) => student.marks < 50);
console.log("Task 13 - Marks below 50:", failedBelow50);

// Task 14: Students enrolled in the JavaScript course
const javascriptStudents = students.filter((student) => student.course === "JavaScript");
console.log("Task 14 - JavaScript students:", javascriptStudents);

// ================= Part D – Using find() =================
// Task 15: First student whose marks are greater than 90
const firstAbove90 = students.find((student) => student.marks > 90);
console.log("Task 15 - First student above 90:", firstAbove90);

// Task 16: Student whose ID is 3
const studentWithId3 = students.find((student) => student.id === 3);
console.log("Task 16 - Student with ID 3:", studentWithId3);

// ================= Part E – Using reduce() =================
// Task 17: Total marks of all students
const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
console.log("Task 17 - Total marks:", totalMarks);

// Task 18: Average marks of all students
const averageMarks = totalMarks / students.length;
console.log("Task 18 - Average marks:", averageMarks);

// Task 19: Highest marks scored
const highestMarks = students.reduce(
    (max, student) => (student.marks > max ? student.marks : max),
    students[0].marks
);
console.log("Task 19 - Highest marks:", highestMarks);

// Task 20: Lowest marks scored
const lowestMarks = students.reduce(
    (min, student) => (student.marks < min ? student.marks : min),
    students[0].marks
);
console.log("Task 20 - Lowest marks:", lowestMarks);

// ================= Part F – Using some() and every() =================
// Task 21: At least one student scored above 90?
const anyAbove90 = students.some((student) => student.marks > 90);
console.log("Task 21 - Anyone above 90?", anyAbove90);

// Task 22: Did all students pass (marks >= 35)?
const allPassed = students.every((student) => student.marks >= PASS_MARKS);
console.log("Task 22 - Did all students pass?", allPassed);

// ================= Part G – Using sort() =================
// sort() changes the original array, so we sort a copy each time.

// Task 23: Sort by marks in ascending order
const marksAscending = [...students].sort((a, b) => a.marks - b.marks);
console.log("Task 23 - Marks ascending:", marksAscending);

// Task 24: Sort by marks in descending order
const marksDescending = [...students].sort((a, b) => b.marks - a.marks);
console.log("Task 24 - Marks descending:", marksDescending);

// Task 25: Sort alphabetically by name
const sortedByName = [...students].sort((a, b) => a.name.localeCompare(b.name));
console.log("Task 25 - Sorted by name:", sortedByName);

// ================= Part H – Using slice() and splice() =================
// Task 26: First three students using slice() (slice does NOT change the array)
const firstThree = students.slice(0, 3);
console.log("Task 26 - First three students:", firstThree);

// splice() changes the array, so we use a copy
const spliceList = [...students];

// Task 27: Remove one student from the middle using splice()
const middleIndex = Math.floor(spliceList.length / 2);
const removedMiddle = spliceList.splice(middleIndex, 1);
console.log("Task 27 - Removed middle student:", removedMiddle);
console.log("Array after removal:", spliceList);

// Task 28: Insert a new student at the second position (index 1) using splice()
spliceList.splice(1, 0, { id: 8, name: "Arjun", age: 19, marks: 82, course: "JavaScript" });
console.log("Task 28 - After inserting at second position:", spliceList);

// ================= Part I – Challenge Tasks =================
// Task 29: Find the topper of the class
const topper = students.reduce((best, student) => (student.marks > best.marks ? student : best));
console.log("Task 29 - Topper:", topper);

// Task 30: Average age of students
const averageAge = students.reduce((sum, student) => sum + student.age, 0) / students.length;
console.log("Task 30 - Average age:", averageAge);

// Task 31: Count the number of students in each course
const courseCount = students.reduce((count, student) => {
    count[student.course] = (count[student.course] || 0) + 1;
    return count;
}, {});
console.log("Task 31 - Students per course:", courseCount);

// Task 32: Names of students who scored more than the average marks
const aboveAverageNames = students
    .filter((student) => student.marks > averageMarks)
    .map((student) => student.name);
console.log("Task 32 - Above average:", aboveAverageNames);

// Task 33: New array with only names and courses
const namesAndCourses = students.map(({ name, course }) => ({ name, course }));
console.log("Task 33 - Names and courses:", namesAndCourses);

// Task 34: Reverse the student array (reverse changes the array, so use a copy)
const reversedStudents = [...students].reverse();
console.log("Task 34 - Reversed:", reversedStudents);

// Task 35: Join all student names into one string separated by commas
const joinedNames = students.map((student) => student.name).join(", ");
console.log("Task 35 - Joined names:", joinedNames);

// Task 36: Unique course names (keep a course only the first time it appears)
const allCourses = students.map((student) => student.course);
const uniqueCourses = allCourses.filter((course, index) => allCourses.indexOf(course) === index);
console.log("Task 36 - Unique courses:", uniqueCourses);

// Task 37: Students whose names start with "R"
const namesStartingWithR = students.filter((student) => student.name.startsWith("R"));
console.log('Task 37 - Names starting with "R":', namesStartingWithR);

// Task 38: Generate a student report
const passedCount = students.filter((student) => student.marks >= PASS_MARKS).length;

const studentReport = {
    totalStudents: students.length,
    passedStudents: passedCount,
    failedStudents: students.length - passedCount,
    highestMarks: highestMarks,
    lowestMarks: lowestMarks,
    averageMarks: averageMarks,
    topperName: topper.name
};
console.log("Task 38 - Student Report:");
console.log(studentReport);
