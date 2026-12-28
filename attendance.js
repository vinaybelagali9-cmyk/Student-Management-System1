
const attendanceDate = document.getElementById("attendanceDate");
const attendanceTable = document.getElementById("attendanceTable");
const saveButton = document.getElementById("saveAttendance");

const reportMonth = document.getElementById("reportMonth");
const generateReport = document.getElementById("generateReport");
const reportTable = document.getElementById("reportTable");

let students = JSON.parse(localStorage.getItem("students")) || [];

let attendance = JSON.parse(
    localStorage.getItem("attendance")
) || {};

function getLocalDate(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

attendanceDate.value = getLocalDate();

reportMonth.value = attendanceDate.value.substring(0, 7);

function saveData() {
    localStorage.setItem("attendance", JSON.stringify(attendance));
}

function getAttendancePercentage(studentId) {
    let total = 0;
    let present = 0;

    Object.keys(attendance).forEach(date => {
        if (attendance[date][studentId]) {
            total++;

            if (attendance[date][studentId] === "Present") {
                present++;
            }
        }
    });

    return total > 0
        ? ((present / total) * 100).toFixed(2)
        : "0.00";
}

function displayAttendance() {
    attendanceTable.innerHTML = "";

    const selectedDate = attendanceDate.value;

    if (!attendance[selectedDate]) {
        attendance[selectedDate] = {};
    }

    students.forEach(student => {
        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = student.id;

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const statusCell = document.createElement("td");

        const select = document.createElement("select");
        select.className = "attendance-select";

        const presentOption = document.createElement("option");
        presentOption.value = "Present";
        presentOption.textContent = "Present";

        const absentOption = document.createElement("option");
        absentOption.value = "Absent";
        absentOption.textContent = "Absent";

        select.append(presentOption, absentOption);

        const savedStatus = attendance[selectedDate][student.id];

        if (savedStatus) {
            select.value = savedStatus;
        }

        statusCell.appendChild(select);

        const percentageCell = document.createElement("td");

        percentageCell.textContent =
            getAttendancePercentage(student.id) + "%";

        row.append(
            idCell,
            nameCell,
            statusCell,
            percentageCell
        );

        attendanceTable.appendChild(row);
    });
}

saveButton.addEventListener("click", function() {
    const selectedDate = attendanceDate.value;

    if (!selectedDate) {
        alert("Please select an attendance date.");
        return;
    }

    if (selectedDate > getLocalDate()) {
        alert("Attendance cannot be marked for a future date.");
        return;
    }

    attendance[selectedDate] = attendance[selectedDate] || {};

    const rows = attendanceTable.querySelectorAll("tr");

    rows.forEach((row, index) => {
        const student = students[index];

        if (student) {
            const select = row.querySelector("select");

            attendance[selectedDate][student.id] = select.value;
        }
    });

    saveData();

    displayAttendance();

    alert("Attendance saved successfully!");
});

attendanceDate.addEventListener("change", displayAttendance);

function generateMonthlyReport() {
    reportTable.innerHTML = "";

    const month = reportMonth.value;

    if (!month) {
        alert("Please select a month.");
        return;
    }

    students.forEach(student => {
        let presentDays = 0;
        let absentDays = 0;

        Object.keys(attendance).forEach(date => {
            if (date.startsWith(month)) {
                const status = attendance[date][student.id];

                if (status === "Present") {
                    presentDays++;
                } else if (status === "Absent") {
                    absentDays++;
                }
            }
        });

        const totalDays = presentDays + absentDays;

        const percentage = totalDays > 0
            ? ((presentDays / totalDays) * 100).toFixed(2)
            : "0.00";

        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            presentDays,
            absentDays,
            percentage + "%"
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        reportTable.appendChild(row);
    });
}

generateReport.addEventListener("click", generateMonthlyReport);

displayAttendance();
generateMonthlyReport();