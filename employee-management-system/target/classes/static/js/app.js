
const API = "http://localhost:8080/api/v1/employees";

const form = document.getElementById("employeeForm");
const table = document.getElementById("employeeTable");
const message = document.getElementById("message");

// Display messages at the top of the page
let messageTimer;

function showMessage(text, type = "success") {
    message.textContent = text;
    message.className = `top-message alert alert-${type}`;
    message.style.display = "block";

    clearTimeout(messageTimer);

    messageTimer = setTimeout(() => {
        message.style.display = "none";
    }, 4000);
}

// Display employees
function displayEmployees(employees) {

    table.innerHTML = "";

    if (employees.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    No employees found
                </td>
            </tr>`;
        return;
    }

    employees.forEach(emp => {

        const row = document.createElement("tr");

        const values = [
            emp.empNo,
            emp.empName,
            emp.doj,
            emp.gender,
            emp.bsalary
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "btn btn-warning btn-sm me-1";
        editButton.onclick = () => editEmployee(emp.empNo);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "btn btn-danger btn-sm";
        deleteButton.onclick = () => deleteEmployee(emp.empNo);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        table.appendChild(row);
    });
}

// Get all employees
async function loadEmployees() {

    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Unable to load employees");
        }

        const employees = await response.json();
        displayEmployees(employees);

    } catch (error) {
        showMessage(error.message, "danger");
    }
}

// Add or update employee
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const empNo = document.getElementById("empNo").value;
    const empName = document.getElementById("empName").value.trim();
    const doj = document.getElementById("doj").value;

    // Employee name validation
    const namePattern = /^[A-Za-z]+( [A-Za-z]+)*$/;

    if (!namePattern.test(empName)) {
        showMessage(
            "Invalid employee name! Only letters and spaces are allowed. Numbers and special characters are not allowed.",
            "danger"
        );

        document.getElementById("empName").focus();
        return;
    }

    // Date of joining validation
    if (!doj) {
        showMessage("Please select the date of joining.", "danger");
        document.getElementById("doj").focus();
        return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const joiningDate = new Date(doj + "T00:00:00");

    if (Number.isNaN(joiningDate.getTime()) || joiningDate > today) {
        showMessage(
            "Invalid date! Date of Joining cannot be in the future.",
            "danger"
        );

        document.getElementById("doj").focus();
        return;
    }

    const employee = {
        empName: empName,
        doj: doj,
        gender: document.getElementById("gender").value,
        bsalary: document.getElementById("bsalary").value
    };

    try {

        const response = await fetch(
            empNo ? `${API}/${empNo}` : API,
            {
                method: empNo ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(employee)
            }
        );

        if (!response.ok) {
            const errorData = await response.json();

            const errorMessage = Object.values(errorData).join("\n");

            throw new Error(errorMessage || "Please check employee details");
        }

        showMessage(
            empNo ? "Employee updated successfully!" : "Employee added successfully!",
            "success"
        );

        form.reset();
        document.getElementById("empNo").value = "";

        await loadEmployees();

    } catch (error) {
        showMessage(error.message, "danger");
    }
});

// Edit employee
async function editEmployee(empNo) {

    try {
        const response = await fetch(`${API}/${empNo}`);

        if (!response.ok) {
            throw new Error("Employee not found");
        }

        const emp = await response.json();

        document.getElementById("empNo").value = emp.empNo;
        document.getElementById("empName").value = emp.empName;
        document.getElementById("doj").value = emp.doj;
        document.getElementById("gender").value = emp.gender;
        document.getElementById("bsalary").value = emp.bsalary;

        window.scrollTo(0, 0);

        showMessage("You can now edit the employee details.", "info");

    } catch (error) {
        showMessage(error.message, "danger");
    }
}

// Delete employee
async function deleteEmployee(empNo) {

    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    try {
        const response = await fetch(`${API}/${empNo}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Error deleting employee");
        }

        showMessage("Employee deleted successfully!", "success");

        await loadEmployees();

    } catch (error) {
        showMessage(error.message, "danger");
    }
}

// Search by name prefix
async function searchPrefix() {

    const letter = document.getElementById("prefix").value.trim();

    if (!letter) {
        showMessage("Please enter a starting letter.", "danger");
        return;
    }

    try {
        const response = await fetch(
            `${API}/reports/prefix?letter=${encodeURIComponent(letter)}`
        );

        if (!response.ok) {
            throw new Error("Prefix search failed");
        }

        const employees = await response.json();

        displayEmployees(employees);
        showMessage("Prefix search completed.", "success");

    } catch (error) {
        showMessage(error.message, "danger");
    }
}

// Search by experience
async function searchExperience() {

    const years = document.getElementById("years").value;

    if (years === "" || Number(years) < 0) {
        showMessage("Please enter valid experience.", "danger");
        return;
    }

    try {
        const response = await fetch(
            `${API}/reports/experience?years=${encodeURIComponent(years)}`
        );

        if (!response.ok) {
            throw new Error("Experience search failed");
        }

        const employees = await response.json();

        displayEmployees(employees);
        showMessage("Experience search completed.", "success");

    } catch (error) {
        showMessage(error.message, "danger");
    }
}

// Search by salary
async function searchSalary() {

    const salary = document.getElementById("minSalary").value;

    if (salary === "" || Number(salary) <= 0) {
        showMessage("Please enter a valid salary.", "danger");
        return;
    }

    try {
        const response = await fetch(
            `${API}/reports/salary?minSalary=${encodeURIComponent(salary)}`
        );

        if (!response.ok) {
            throw new Error("Salary search failed");
        }

        const employees = await response.json();

        displayEmployees(employees);
        showMessage("Salary search completed.", "success");

    } catch (error) {
        showMessage(error.message, "danger");
    }
}

// Load employees when page opens
loadEmployees();
