// Student Management System – Fetch API + Async/Await with a Mock REST API
const API_URL = "http://localhost:3000/students";

let students = [];

const form = document.getElementById("studentForm");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const idInput = document.getElementById("studentId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const ageInput = document.getElementById("age");
const table = document.getElementById("studentTable");
const searchInput = document.getElementById("search");
const courseFilter = document.getElementById("courseFilter");
const sortAge = document.getElementById("sortAge");
const message = document.getElementById("message");
const countBadge = document.getElementById("countBadge");

// ---------------- Messages ----------------
function showMessage(text, type) {
    message.textContent = text;
    message.className = "message " + (type === "error" ? "error-msg" : "success");
    if (type !== "error") {
        setTimeout(() => message.classList.add("hidden"), 3000);
    }
}

// ---------------- READ (GET) ----------------
async function fetchStudents() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("HTTP " + response.status);
        students = await response.json();
        fillCourseFilter();
        renderStudents();
    } catch (error) {
        students = [];
        renderStudents();
        showMessage("Could not connect to the API. Please start the mock server (python mock_server.py) and refresh.", "error");
    }
}

// ---------------- CREATE (POST) ----------------
async function addStudent(student) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
}

// ---------------- UPDATE (PUT) ----------------
async function updateStudent(id, student) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
}

// ---------------- DELETE ----------------
async function deleteStudent(id) {
    const student = students.find((s) => s.id === id);
    if (!confirm(`Are you sure you want to delete "${student.name}"?`)) return;
    try {
        const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (!response.ok) throw new Error("HTTP " + response.status);
        showMessage(`Student "${student.name}" deleted successfully.`, "success");
        await fetchStudents();
    } catch (error) {
        showMessage("Failed to delete student. Is the mock server running?", "error");
    }
}

// ---------------- Validation ----------------
function setError(input, errorId, text) {
    document.getElementById(errorId).textContent = text;
    input.classList.toggle("invalid", text !== "");
    return text === "";
}

function validateForm() {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const course = courseInput.value.trim();
    const age = ageInput.value.trim();

    let ok = true;

    if (name === "") ok = setError(nameInput, "nameError", "Name is required.") && ok;
    else if (!/^[A-Za-z ]{3,50}$/.test(name)) ok = setError(nameInput, "nameError", "Use 3-50 letters and spaces only.") && ok;
    else setError(nameInput, "nameError", "");

    if (email === "") ok = setError(emailInput, "emailError", "Email is required.") && ok;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ok = setError(emailInput, "emailError", "Enter a valid email address.") && ok;
    else setError(emailInput, "emailError", "");

    if (course.length < 2) ok = setError(courseInput, "courseError", "Course is required (at least 2 characters).") && ok;
    else setError(courseInput, "courseError", "");

    const ageNum = Number(age);
    if (age === "") ok = setError(ageInput, "ageError", "Age is required.") && ok;
    else if (!Number.isInteger(ageNum) || ageNum < 16 || ageNum > 60) ok = setError(ageInput, "ageError", "Age must be a whole number from 16 to 60.") && ok;
    else setError(ageInput, "ageError", "");

    return ok;
}

// ---------------- Form submit ----------------
form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const student = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value.trim(),
        age: Number(ageInput.value)
    };

    try {
        if (idInput.value) {
            await updateStudent(idInput.value, student);
            showMessage(`Student "${student.name}" updated successfully.`, "success");
        } else {
            await addStudent(student);
            showMessage(`Student "${student.name}" added successfully.`, "success");
        }
        resetForm();
        await fetchStudents();
    } catch (error) {
        showMessage("Failed to save student. Is the mock server running?", "error");
    }
});

// ---------------- Edit mode ----------------
function startEdit(id) {
    const s = students.find((st) => st.id === id);
    idInput.value = s.id;
    nameInput.value = s.name;
    emailInput.value = s.email;
    courseInput.value = s.course;
    ageInput.value = s.age;
    formTitle.textContent = "Edit Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.classList.remove("hidden");
    nameInput.focus();
}

function resetForm() {
    form.reset();
    idInput.value = "";
    formTitle.textContent = "Add Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.classList.add("hidden");
    ["nameError", "emailError", "courseError", "ageError"].forEach((id) => (document.getElementById(id).textContent = ""));
    [nameInput, emailInput, courseInput, ageInput].forEach((i) => i.classList.remove("invalid"));
}

cancelBtn.addEventListener("click", resetForm);

// ---------------- Search / filter / sort ----------------
function fillCourseFilter() {
    const selected = courseFilter.value;
    const courses = [...new Set(students.map((s) => s.course))].sort();
    courseFilter.innerHTML = '<option value="all">All Courses</option>' +
        courses.map((c) => `<option value="${c}">${c}</option>`).join("");
    courseFilter.value = courses.includes(selected) ? selected : "all";
}

function renderStudents() {
    const term = searchInput.value.trim().toLowerCase();
    const course = courseFilter.value;

    let list = students.filter((s) =>
        (s.name.toLowerCase().includes(term) || s.course.toLowerCase().includes(term)) &&
        (course === "all" || s.course === course)
    );

    if (sortAge.value === "asc") list = [...list].sort((a, b) => a.age - b.age);
    if (sortAge.value === "desc") list = [...list].sort((a, b) => b.age - a.age);

    countBadge.textContent = list.length;

    if (list.length === 0) {
        table.innerHTML = '<tr><td colspan="6" class="empty">No students found.</td></tr>';
        return;
    }

    table.innerHTML = list.map((s) => `
        <tr>
            <td>${s.id}</td>
            <td>${s.name}</td>
            <td>${s.email}</td>
            <td>${s.course}</td>
            <td>${s.age}</td>
            <td>
                <button class="btn btn-edit" onclick="startEdit('${s.id}')">Edit</button>
                <button class="btn btn-delete" onclick="deleteStudent('${s.id}')">Delete</button>
            </td>
        </tr>`).join("");
}

searchInput.addEventListener("input", renderStudents);
courseFilter.addEventListener("change", renderStudents);
sortAge.addEventListener("change", renderStudents);

fetchStudents();
