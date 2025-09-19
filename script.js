document.getElementById("contactForm").addEventListener("submit", function(e) {
e.preventDefault();

// Get values
const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const subject = document.getElementById("subject").value.trim();
const message = document.getElementById("message").value.trim();

// Email validation regex
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Validate
if (!name || !email || !subject || !message) {
alert("⚠️ All fields are required!");
return;
}

if (!emailPattern.test(email)) {
alert("⚠️ Please enter a valid email address.");
return;
}

// Success
alert("✅ Your message has been sent successfully!");

// Reset form
document.getElementById("contactForm").reset();
});
