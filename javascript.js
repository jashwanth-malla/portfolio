// Smooth Scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Contact Form Submission Simulation
document.querySelector(".contact-form")?.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Message Sent Successfully!");
});
