// Book, show, edit and delete appointments (used by coustmer.html and display.html)
const FIELDS = ["fullName", "email", "age", "address", "dob", "mno"];
const form = document.getElementById("appointmentForm"); // null on display.html
const tbody = document.querySelector("#employeeList tbody");
let editIndex = null;

function getAppointments() {
    return JSON.parse(localStorage.getItem("appointments")) || [];
}

function saveAppointments(list) {
    localStorage.setItem("appointments", JSON.stringify(list));
}

function readFormData() {
    const data = {};
    FIELDS.forEach(id => data[id] = document.getElementById(id).value.trim());
    return data;
}

function showAppointments() {
    tbody.innerHTML = "";

    getAppointments().forEach((item, index) => {
        const row = tbody.insertRow();
        // textContent keeps typed text from running as HTML
        FIELDS.forEach(id => row.insertCell().textContent = item[id]);

        const actions = row.insertCell();
        if (form) addButton(actions, "Edit", () => editRecord(index));
        addButton(actions, "Delete", () => deleteRecord(index));
    });
}

function addButton(cell, text, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.addEventListener("click", action);
    cell.appendChild(button);
}

function editRecord(index) {
    const item = getAppointments()[index];
    FIELDS.forEach(id => document.getElementById(id).value = item[id]);
    editIndex = index;
    document.getElementById("button").textContent = "Update Appointment";
}

function deleteRecord(index) {
    if (!confirm("Delete this appointment?")) return;
    const list = getAppointments();
    list.splice(index, 1);
    saveAppointments(list);
    if (form) resetForm();
    showAppointments();
}

function resetForm() {
    form.reset();
    editIndex = null;
    document.getElementById("button").textContent = "Book Appointment";
}

if (form) {
    document.getElementById("dob").max = new Date().toLocaleDateString("en-CA"); // no future DOB

    form.addEventListener("submit", e => {
        e.preventDefault();
        const list = getAppointments();

        if (editIndex === null) {
            list.push(readFormData());
            alert("Your appointment is submitted");
        } else {
            list[editIndex] = readFormData();
            alert("Appointment updated");
        }

        saveAppointments(list);
        resetForm();
        showAppointments();
    });
}

showAppointments();
