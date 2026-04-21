function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let age = document.getElementById("age").value;

    if (!name || !email || !password || !confirmPassword || !age) {
        alert("All fields are required!");
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Invalid email format");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    if (isNaN(age)) {
        alert("Age must be numeric");
        return;
    }

    localStorage.setItem("studentName", name);
    window.location.href = "dashboard.html";
}


window.onload = function () {
    let name = localStorage.getItem("studentName");
    if (name && document.getElementById("welcomeMsg")) {
        document.getElementById("welcomeMsg").innerText = "Welcome " + name;
    }
};

function showDateTime() {
    let now = new Date();
    document.getElementById("datetime").innerText = now;
}

function submitCourses() {
    let selected = [];
    let checkboxes = document.querySelectorAll("input[type=checkbox]:checked");

    checkboxes.forEach(cb => {
        selected.push(cb.value);
    });

    if (selected.length === 0) {
        alert("Select at least one course");
    } else {
        alert("Selected Courses: " + selected.join(", "));
    }
}

function submitFeedback() {
    let name = document.getElementById("fname").value;
    let comments = document.getElementById("comments").value;
    let rating = document.getElementById("rating").value;

    if (!name || !comments || !rating) {
        alert("All fields required");
        return;
    }

    alert("Feedback submitted successfully!");
}