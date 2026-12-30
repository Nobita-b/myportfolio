
// 1. Typing effect
const description = document.querySelector(".hero-description");

const roles = [
    "BSc IT Student",
    "Aspiring Software Developer",
    "Data Analytics Enthusiast",
    "AI & ML Explorer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const current = roles[roleIndex];

    description.textContent = current.substring(0, charIndex);

    if (!deleting) {
        charIndex++;

        if (charIndex > current.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();


// 2. Scroll reveal animations
const revealElements = document.querySelectorAll(
    ".section, .project-card, .hero-content, .hero-visual"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// 3. Active navigation highlighting
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-links a");

const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.toggle(
                    "active-link",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }
    });
}, {
    threshold: 0.4
});

sections.forEach(section => navObserver.observe(section));


// 4. Mobile navigation menu
const navbar = document.querySelector(".navbar");
const navList = document.querySelector(".nav-links");

const menuButton = document.createElement("button");
menuButton.className = "menu-toggle";
menuButton.textContent = "☰";
menuButton.setAttribute("aria-label", "Toggle navigation");

navbar.insertBefore(menuButton, navList);

menuButton.addEventListener("click", () => {
    navList.classList.toggle("show-menu");
    menuButton.textContent = navList.classList.contains("show-menu")
        ? "✕"
        : "☰";
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navList.classList.remove("show-menu");
        menuButton.textContent = "☰";
    });
});

document.getElementById("year").textContent = new Date().getFullYear();
