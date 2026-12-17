// Select the signup form
const form = document.getElementById("signupForm");

// Listen for form submission
form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get user details
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    // Display success message
    document.getElementById("message").textContent =
        "Thank you, " + name + "! You have joined our waitlist.";

    // Clear the form
    form.reset();
});