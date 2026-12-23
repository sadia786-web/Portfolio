
/* ==================================================
   1. CUSTOM CURSOR
   Mouse ke saath custom cursor move karega
   ================================================== */

// Create cursor elements
const cursor = document.createElement("div");
const cursorOutline = document.createElement("div");

// Add classes
cursor.className = "custom-cursor";
cursorOutline.className = "cursor-outline";

// Add cursor to body
document.body.appendChild(cursor);
document.body.appendChild(cursorOutline);

// Cursor styling
Object.assign(cursor.style, {
    width: "8px",
    height: "8px",
    background: "#721D32",
    borderRadius: "50%",
    position: "fixed",
    top: "0",
    left: "0",
    pointerEvents: "none",
    zIndex: "99999",
    transform: "translate(-50%, -50%)",
    display: "none"
});

Object.assign(cursorOutline.style, {
    width: "35px",
    height: "35px",
    border: "1px solid #721D32",
    borderRadius: "50%",
    position: "fixed",
    top: "0",
    left: "0",
    pointerEvents: "none",
    zIndex: "99998",
    transform: "translate(-50%, -50%)",
    transition: "width 0.2s, height 0.2s",
    display: "none"
});

// Enable custom cursor on desktop
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    cursor.style.display = "block";
    cursorOutline.style.display = "block";

    // Update cursor position
    document.addEventListener("mousemove", function (e) {

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

        cursorOutline.style.left = e.clientX + "px";
        cursorOutline.style.top = e.clientY + "px";

    });

    // Cursor hover effect
    document.querySelectorAll("a, button, .service-card, .portfolio-card").forEach(item => {

        item.addEventListener("mouseenter", function () {

            cursorOutline.style.width = "55px";
            cursorOutline.style.height = "55px";

        });

        item.addEventListener("mouseleave", function () {

            cursorOutline.style.width = "35px";
            cursorOutline.style.height = "35px";

        });

    });

}


/* ==================================================
   2. TYPING ANIMATION
   Hero heading mein changing text
   ================================================== */

const heroTitle = document.querySelector(".hero-title span");

if (heroTitle) {

    const words = [
        "Creative Stories.",
        "Visual Experiences.",
        "Brand Stories.",
        "Unique Ideas."
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (deleting) {

            charIndex--;

        } else {

            charIndex++;

        }

        heroTitle.textContent = currentWord.substring(0, charIndex);

        let speed = deleting ? 50 : 100;

        // Move to next word
        if (!deleting && charIndex === currentWord.length) {

            deleting = true;
            speed = 1500;

        }

        // Finish deleting current word
        else if (deleting && charIndex === 0) {

            deleting = false;

            wordIndex = (wordIndex + 1) % words.length;

            speed = 400;

        }

        setTimeout(typeEffect, speed);

    }

    typeEffect();

}


/* ==================================================
   3. SCROLL REVEAL ANIMATION
   Elements scroll karne par appear honge
   ================================================== */

// Select elements for reveal
const revealElements = document.querySelectorAll(
    ".section-heading, .about-container, .service-card, " +
    ".portfolio-card, .skill-card, .process-card, " +
    ".testimonial-card, .contact-container"
);

// Add reveal class
revealElements.forEach(element => {

    element.classList.add("js-reveal");

});

// Create Intersection Observer
const revealObserver = new IntersectionObserver(function(entries, observer) {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

// Observe elements
revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* ==================================================
   4. MOBILE NAVIGATION
   Mobile screen ke liye hamburger menu
   ================================================== */

// Select header and navigation
const header = document.querySelector(".header");
const navbar = document.querySelector(".navbar");

if (header && navbar) {

    // Create menu button
    const menuButton = document.createElement("button");

    menuButton.className = "menu-toggle";
    menuButton.innerHTML = "☰";
    menuButton.setAttribute("aria-label", "Toggle navigation");
    menuButton.setAttribute("aria-expanded", "false");

    // Button styling
    Object.assign(menuButton.style, {
        fontSize: "27px",
        background: "none",
        border: "none",
        color: "#721D32",
        cursor: "pointer",
        display: "none"
    });

    // Add button to header
    header.insertBefore(menuButton, navbar);

    // Add mobile menu CSS
    const menuStyle = document.createElement("style");

    menuStyle.textContent = `
        @media (max-width: 768px) {

            .menu-toggle {
                display: block !important;
                margin-left: auto;
            }

            .header .navbar {
                display: none;
            }

            .header .navbar.active {
                display: block;
                width: 100%;
            }

            .header .navbar.active .nav-list {
                flex-direction: column;
                align-items: flex-start;
                padding: 15px 0;
            }

        }
    `;

    document.head.appendChild(menuStyle);

    // Toggle menu
    menuButton.addEventListener("click", function() {

        const isOpen = navbar.classList.toggle("active");

        menuButton.innerHTML = isOpen ? "✕" : "☰";

        menuButton.setAttribute("aria-expanded", isOpen);

    });

    // Close menu after clicking a link
    navbar.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function() {

            navbar.classList.remove("active");

            menuButton.innerHTML = "☰";

            menuButton.setAttribute("aria-expanded", "false");

        });

    });

}


/* ==================================================
   5. ACTIVE NAVIGATION
   Current section ka navigation link highlight hoga
   ================================================== */

const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-list a");

const sectionObserver = new IntersectionObserver(function(entries) {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentId = entry.target.getAttribute("id");

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + currentId) {

                    link.classList.add("active");

                }

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});

// Observe sections
sections.forEach(section => {

    sectionObserver.observe(section);

});


/* ==================================================
   6. 3D CARD TILT EFFECT
   Mouse movement par project cards tilt honge
   ================================================== */

const tiltCards = document.querySelectorAll(".portfolio-card");

tiltCards.forEach(card => {

    card.addEventListener("mousemove", function(e) {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    // Reset card position
    card.addEventListener("mouseleave", function() {

        card.style.transform = "";

    });

});


/* ==================================================
   7. BACK TO TOP BUTTON
   Click karne par page top par jayega
   ================================================== */

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {

    backToTop.addEventListener("click", function(e) {

        e.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* ==================================================
   8. CONTACT FORM VALIDATION
   Form ke required fields check honge
   ================================================== */

const contactForm = document.querySelector(".contact-form form");

if (contactForm) {

    contactForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const name = document.querySelector("#name").value.trim();

        const email = document.querySelector("#email").value.trim();

        const message = document.querySelector("#message").value.trim();

        // Check empty fields
        if (!name || !email || !message) {

            alert("Please fill in all required fields.");

            return;

        }

        // Check email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            return;

        }

        // Success message
        alert("Thank you! Your message form is ready.");

        // Reset form
        contactForm.reset();

    });

}


/* ==================================================
   9. FOOTER YEAR
   Automatically update copyright year
   ================================================== */

const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.innerHTML =
        `&copy; ${new Date().getFullYear()} Sadia Alam. All Rights Reserved.`;

}


/* ==================================================
   10. CONSOLE MESSAGE
   Developer message
   ================================================== */

console.log("Welcome to SadiaGFX Portfolio Website!");

