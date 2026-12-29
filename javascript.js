// Login and registration (demo only: data is stored in this browser)
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const username = document.getElementById("username").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const isAdmin = username === "admin" && password === "123456";
    const isUser = getUsers().some(u => u.email === username && u.password === password);

    if (isAdmin || isUser) {
        window.location.assign("coustmer.html");
    } else {
        alert("Invalid username or password");
    }
});

document.getElementById("signupForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email1").value.trim().toLowerCase();
    const password = document.getElementById("password1").value;
    const confirmPassword = document.getElementById("cpassword").value;

    if (name === "") {
        alert("Name is required");
        return;
    }
    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    const users = getUsers();
    if (users.some(u => u.email === email)) {
        alert("This email is already registered");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Successfully registered. Please login.");
    e.target.reset();
    document.querySelector(".login-link").click();
});
