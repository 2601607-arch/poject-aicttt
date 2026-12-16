
// Get Admission Form
const form = document.getElementById("admissionForm");

// Get Success Message
const successMessage = document.getElementById("successMessage");

// Form Submit Event
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get Input Values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let program = document.getElementById("program").value;
    let message = document.getElementById("message").value.trim();

    // Check Required Fields
    if (name === "" || email === "" || mobile === "" ||
        program === "" || message === "") {

        alert("Please fill all fields.");
        return;
    }

    // Validate Email
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Validate Pakistani Mobile Number
    let mobilePattern = /^(03\d{9}|\+923\d{9})$/;

    if (!mobilePattern.test(mobile)) {
        alert("Please enter a valid Pakistani mobile number.");
        return;
    }

    // Display Success Message
    successMessage.innerHTML =
        "Thank you, " + name + "! Your inquiry has been submitted successfully.";

    // Reset Form
    form.reset();

});
