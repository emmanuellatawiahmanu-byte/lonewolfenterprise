// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });
}

// AUTOMATIC COPYRIGHT YEAR

const yearElements = document.querySelectorAll(".year");

yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
});

// PRODUCT ENQUIRY

const productSelect = document.getElementById("product");

if (productSelect) {
    const urlParams = new URLSearchParams(window.location.search);
    const selectedProduct = urlParams.get("product");

    if (selectedProduct) {
        productSelect.value = selectedProduct;
    }
}

// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const product = document.getElementById("product").value;
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (!name || !email || !product || !message) {
            formMessage.textContent = "Please complete all fields.";
            formMessage.style.color = "red";
            return;
        }

        formMessage.textContent =
            "Thank you, " + name +
            "! Your enquiry has been recorded in this demo.";

        formMessage.style.color = "green";

        contactForm.reset();
    });
}