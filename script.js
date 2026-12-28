
const students = JSON.parse(localStorage.getItem("students")) || [];

const attendance = JSON.parse(
    localStorage.getItem("attendance")
) || {};

const today = new Date().toLocaleDateString("en-CA");

const todayRecords = attendance[today] || {};

const totalStudents = students.length;

let present = 0;
let absent = 0;

students.forEach(student => {
    if (todayRecords[student.id] === "Present") {
        present++;
    } else if (todayRecords[student.id] === "Absent") {
        absent++;
    }
});

const percentage = totalStudents > 0
    ? ((present / totalStudents) * 100).toFixed(2)
    : 0;

document.getElementById("totalStudents").textContent = totalStudents;

document.getElementById("presentToday").textContent = present;

document.getElementById("absentToday").textContent = absent;

document.getElementById("attendancePercentage").textContent =
    percentage + "%";