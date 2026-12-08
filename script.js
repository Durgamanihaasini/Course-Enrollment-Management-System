
// Array of objects
const enrollments = [
    {
        studentName: "Arun",
        rollNumber: "101",
        courseName: "JavaScript",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Priya",
        rollNumber: "102",
        courseName: "React JS",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Kumar",
        rollNumber: "103",
        courseName: "JavaScript",
        department: "CSE",
        status: "Pending"
    },
    {
        studentName: "Divya",
        rollNumber: "104",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
    {
        studentName: "Ravi",
        rollNumber: "105",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    }
];

// Function to display student details
function displayStudents() {

    const department = document.getElementById("department").value;

    // Using filter() to select department students
    const filteredStudents = enrollments.filter(student =>
        department === "All" || student.department === department
    );

    // Display student records
    let rows = "";

    filteredStudents.forEach(student => {
        rows += `
            <tr>
                <td>${student.studentName}</td>
                <td>${student.rollNumber}</td>
                <td>${student.courseName}</td>
                <td>${student.department}</td>
                <td>${student.status}</td>
            </tr>
        `;
    });

    document.getElementById("studentRecords").innerHTML = rows;

    // Using filter() and map() to get JavaScript student names
    const courseStudents = filteredStudents
        .filter(student => student.courseName === "JavaScript")
        .map(student => student.studentName);

    document.getElementById("courseStudents").innerText =
        courseStudents.join(", ") || "No students found";

    // Using reduce() to count enrolled JavaScript students
    const totalEnrolled = filteredStudents.reduce((count, student) => {
        if (student.courseName === "JavaScript" &&
            student.status === "Enrolled") {
            return count + 1;
        }
        return count;
    }, 0);

    document.getElementById("totalEnrolled").innerText = totalEnrolled;
}

// Display records when department changes
document.getElementById("department").addEventListener("change", displayStudents);

// Display initial records
displayStudents();
