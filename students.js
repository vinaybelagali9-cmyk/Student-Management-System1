
const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");

let students = JSON.parse(localStorage.getItem("students")) || [];

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents() {
    studentTable.innerHTML = "";

    students.forEach(student => {
        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = student.id;

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const emailCell = document.createElement("td");
        emailCell.textContent = student.email;

        const courseCell = document.createElement("td");
        courseCell.textContent = student.course;

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            if (confirm("Are you sure you want to delete this student?")) {
                students = students.filter(s => s.id !== student.id);

                saveStudents();

                // Remove attendance records for deleted student
                let attendance = JSON.parse(
                    localStorage.getItem("attendance")
                ) || {};

                Object.keys(attendance).forEach(date => {
                    delete attendance[date][student.id];
                });

                localStorage.setItem(
                    "attendance",
                    JSON.stringify(attendance)
                );

                displayStudents();
            }
        });

        actionCell.appendChild(deleteButton);

        row.append(
            idCell,
            nameCell,
            emailCell,
            courseCell,
            actionCell
        );

        studentTable.appendChild(row);
    });
}

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("studentId").value.trim();
    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const course = document.getElementById("studentCourse").value.trim();

    if (students.some(student => student.id === id)) {
        alert("Student ID already exists!");
        return;
    }

    students.push({
        id,
        name,
        email,
        course
    });

    saveStudents();
    displayStudents();

    studentForm.reset();

    alert("Student added successfully!");
});

displayStudents();