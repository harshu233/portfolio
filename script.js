function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const response = document.getElementById("form-response");

    if (!name || !email || !message) {
        response.textContent = "All fields are required.";
        response.style.color = "red";
        return false;
    }

    response.textContent = "Message sent successfully!";
    response.style.color = "green";
    return false; // prevent actual submission
}

