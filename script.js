/* ------------------ Students Data ------------------ */
let students = [
  { name: "Ahmed", attendance: 60, midterm: 18, final: 30, tasks: 15, bonus: 0 },
  { name: "Rodina", attendance: 95, midterm: 30, final: 45, tasks: 20, bonus: 0 },
  { name: "Omar", attendance: 85, midterm: 10, final: 20, tasks: 9, bonus: 0 },
  { name: "Mohamed", attendance: 70, midterm: 8, final: 10, tasks: 10, bonus: 0 }
];

/* ------------------ Validation ------------------ */
function isValidNumber(value, min, max) {
  return (
    typeof value === "number" &&
    !isNaN(value) &&
    value >= min &&
    value <= max
  );
}

/* ------------------ Calculate Total ------------------ */
function calculateTotal(student) {
  if (
    student == null ||
    student.attendance == null ||
    student.midterm == null ||
    student.final == null ||
    student.tasks == null
  ) {
    alert("Null or undefined values detected");
    return 0;
  }

  if (
    !isValidNumber(student.attendance, 0, 100) ||
    !isValidNumber(student.midterm, 0, 30) ||
    !isValidNumber(student.final, 0, 50) ||
    !isValidNumber(student.tasks, 0, 30)
  ) {
    alert("Invalid grades or out of range values");
    return 0;
  }

  return student.midterm + student.final + student.tasks;
}

/* ------------------ Render Table ------------------ */
function renderTable() {
  let tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  students.forEach((student, index) => {
    let total = calculateTotal(student);
    let finalGrade = total + student.bonus;

    if (finalGrade > 100) finalGrade = 100;

    let rowClass = "";
    if (finalGrade < 60) rowClass = "fail";
    else if (finalGrade > 90) rowClass = "excellent";
    else rowClass = "success";

    tbody.innerHTML += `
      <tr class="${rowClass}">
        <td>${student.name}</td>
        <td>${student.attendance}%</td>
        <td>${student.midterm}</td>
        <td>${student.final}</td>
        <td>${student.tasks}</td>
        <td>${total}</td>
        <td>${student.bonus}</td>
        <td>${finalGrade}</td>
        <td>
          <button onclick="addBonus(${index})">Add Bonus</button>
          <button onclick="showDetails(${index})">View Details</button>
        </td>
      </tr>
    `;
  });
}

/* ------------------ Add Bonus ------------------ */
function addBonus(index) {
  let value = prompt("Enter bonus value:");

  if (value === null) return;

  value = Number(value);

  if (!Number.isInteger(value)) {
    alert("Bonus must be an integer number");
    return;
  }

  if (value < 0) {
    alert("Bonus must be a positive number");
    return;
  }

  let student = students[index];
  let total = calculateTotal(student);

  if (total + student.bonus + value > 100) {
    alert("Bonus will make the grade exceed 100");
    return;
  }

  student.bonus += value;
  renderTable();
}

/* ------------------ Show Details ------------------ */
function showDetails(index) {
  let s = students[index];

  alert(`
Student Name: ${s.name}
Attendance: ${s.attendance}%
Midterm: ${s.midterm}
Final: ${s.final}
Tasks Average: ${s.tasks}
Bonus: ${s.bonus}
  `);
}

renderTable();
