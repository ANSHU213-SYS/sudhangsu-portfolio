// =================================
// SUDHANGSU PORTFOLIO
// JavaScript Functionality
// =================================

// Welcome message in browser console
console.log("Welcome to Sudhangsu's Portfolio!");

// Smooth navigation for internal links
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// Highlight navigation link while scrolling
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.style.color =
            link.getAttribute("href") === "#" + current
            ? "#D4AF37"
            : "#FFFFFF";

    });

});