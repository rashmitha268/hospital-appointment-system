// Page effects: show/hide password and switch between Login and Signup
const container = document.querySelector(".container");

document.querySelectorAll(".showHidePw").forEach(icon => {
    icon.addEventListener("click", () => {
        const form = icon.closest("form");
        const show = icon.classList.contains("uil-eye-slash");

        form.querySelectorAll("#password, #password1, #cpassword").forEach(field => {
            field.type = show ? "text" : "password";
        });
        icon.classList.toggle("uil-eye", show);
        icon.classList.toggle("uil-eye-slash", !show);
    });
});

document.querySelector(".signup-link").addEventListener("click", e => {
    e.preventDefault();
    container.classList.add("active");
});

document.querySelector(".login-link").addEventListener("click", e => {
    e.preventDefault();
    container.classList.remove("active");
});
