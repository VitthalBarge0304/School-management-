// 1. DATA MANAGEMENT
let students = JSON.parse(localStorage.getItem('sms_students')) || [
    { id: 101, name: "John Doe", grade: "10-A", status: "Present" },
    { id: 102, name: "Jane Smith", grade: "11-B", status: "Absent" },
    { id: 103, name: "Samuel Jackson", grade: "9-C", status: "Present" }
];

// 2. VIEW TEMPLATES
const views = {
    dashboard: () => `
        <div class="header"><h1>School Dashboard</h1></div>
        <div class="stats-grid">
            <div class="card"><h3>Total Students</h3><p>${students.length}</p></div>
            <div class="card"><h3>Staff Members</h3><p>24</p></div>
            <div class="card"><h3>Avg. Attendance</h3><p>92%</p></div>
        </div>
        <div class="card">
            <h3>Welcome to EduManager</h3>
            <p style="color: #475569; margin-top: 10px;">Use the sidebar to manage students and track daily attendance.</p>
        </div>
    `,
    students: (filterText = "") => {
        const filteredList = students.filter(s => 
            s.name.toLowerCase().includes(filterText.toLowerCase())
        );
        return `
        <div class="header">
            <h1>Student Directory</h1>
            <div class="action-bar">
                <input type="text" id="studentSearch" placeholder="Search name..." onkeyup="handleSearch(this.value)" value="${filterText}">
                <button class="btn-add" onclick="handleAddStudent()">+ Add Student</button>
            </div>
        </div>
        <table>
            <thead><tr><th>ID</th><th>Name</th><th>Grade</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
                ${filteredList.map(s => `
                    <tr>
                        <td>#${s.id}</td>
                        <td><strong>${s.name}</strong></td>
                        <td>${s.grade}</td>
                        <td><span class="badge ${s.status.toLowerCase()}">${s.status}</span></td>
                        <td><button class="btn-delete" onclick="deleteStudent(${s.id})">Remove</button></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>`;
    },
    attendance: () => {
    const today = new Date().toLocaleDateString('en-GB');
    return `
        <div class="header">
            <h1>Daily Attendance Report</h1>
            <button class="btn-print" onclick="window.print()">🖨️ Print to PDF</button>
        </div>
        <div class="stats-grid">
            <div class="card"><h3>Date</h3><p style="font-size: 18px;">${today}</p></div>
            <div class="card"><h3>Present</h3><p style="color:var(--success)">${students.filter(s => s.status === 'Present').length}</p></div>
            <div class="card"><h3>Absent</h3><p style="color:var(--danger)">${students.filter(s => s.status === 'Absent').length}</p></div>
        </div>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Student Name</th>
                    <th>Grade</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                ${students.map(s => `
                    <tr>
                        <td>#${s.id}</td>
                        <td>${s.name}</td>
                        <td>${s.grade}</td>
                        <td><strong>${s.status}</strong></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}
};

// 3. CORE FUNCTIONS
function render(viewName, arg = "") {
    const container = document.getElementById('app-content');
    container.innerHTML = views[viewName](arg);
}

function changeView(btn, viewName) {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render(viewName);
}

function setAttendance(id, newStatus) {
    const student = students.find(s => s.id === id);
    if (student) {
        student.status = newStatus;
        saveData();
        render('attendance');
    }
}

function handleSearch(val) {
    render('students', val);
    const input = document.getElementById('studentSearch');
    input.focus();
    input.setSelectionRange(val.length, val.length);
}

function handleAddStudent() {
    const name = prompt("Enter Student Name:");
    const grade = prompt("Enter Grade:");
    if (name && grade) {
        students.push({ id: Date.now(), name, grade, status: "Present" });
        saveData();
        render('students');
    }
}

function deleteStudent(id) {
    if (confirm("Delete student?")) {
        students = students.filter(s => s.id !== id);
        saveData();
        render('students');
    }
}

function saveData() {
    localStorage.setItem('sms_students', JSON.stringify(students));
}

// 4. LOGIN & INITIALIZATION
function checkLogin() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    if (user === "admin" && pass === "1234") {
        document.getElementById('login-overlay').style.display = 'none';
        localStorage.setItem('isLoggedIn', 'true');
        render('dashboard');
    } else {
        document.getElementById('login-error').style.display = 'block';
    }
}

function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    window.location.reload();
}

document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('isLoggedIn') === 'true') {
        document.getElementById('login-overlay').style.display = 'none';
        render('dashboard');
    }
});