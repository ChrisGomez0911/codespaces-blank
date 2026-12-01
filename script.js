let contactForm = document.getElementById("contactForm");

if (contactForm) {
contactForm.addEventListener("submit", function(event) {
event.preventDefault();

document.getElementById("formMessage").textContent =
"Thank you for contacting Community Connect!";

contactForm.reset();
});
}