
// 1. Dark / Light Mode

const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }

});


// 2. Contact Form Validation

const contactForm = document.getElementById("contactForm");

const emailInput = document.getElementById("email");

const emailError = document.getElementById("emailError");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        emailError.textContent = "Email is required.";

    } 
    else if (!emailPattern.test(email)) {

        emailError.textContent = "Please enter a valid email address.";

    } 
    else {

        emailError.textContent = "";

        alert("Your message has been submitted successfully!");

        contactForm.reset();

    }

});


// 3. Back to Top Button

const backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 200) {

        backToTopButton.style.display = "block";

    } 
    else {

        backToTopButton.style.display = "none";

    }

});

backToTopButton.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
