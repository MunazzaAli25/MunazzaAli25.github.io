
/* =========================================================
   MUNAZZA M. ALI — PORTFOLIO
   UPDATED JAVASCRIPT
========================================================= */


/* =========================================================
   01. MOBILE MENU
========================================================= */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        const icon = menuBtn.querySelector("i");

        menuBtn.setAttribute("aria-expanded", isOpen);

        if (icon) {
            icon.classList.toggle("fa-bars", !isOpen);
            icon.classList.toggle("fa-xmark", isOpen);
        }
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuBtn.setAttribute("aria-expanded", "false");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });
    });

    document.addEventListener("click", event => {
        if (
            navLinks.classList.contains("active") &&
            !navLinks.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            navLinks.classList.remove("active");
            menuBtn.setAttribute("aria-expanded", "false");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        }
    });
}


/* =========================================================
   02. ACTIVE NAVIGATION LINK
========================================================= */

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.id;
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}


/* =========================================================
   03. HEADER BACKGROUND ON SCROLL
========================================================= */

const header = document.querySelector(".site-header");

function updateHeader() {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 50);
}


/* =========================================================
   04. SMOOTH SCROLLING
========================================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        const headerHeight = header ? header.offsetHeight : 0;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });
    });
});


/* =========================================================
   05. SCROLL REVEAL ANIMATION
========================================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}


/* =========================================================
   06. SKILL BAR ANIMATION
========================================================= */

const skillBars = document.querySelectorAll(".skill-bar span");

if ("IntersectionObserver" in window) {
    const skillObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const finalWidth = bar.dataset.width;

                    if (finalWidth) {
                        bar.style.width = finalWidth;
                    }

                    bar.classList.add("animated");
                    observer.unobserve(bar);
                }
            });
        },
        {
            threshold: 0.4
        }
    );

    skillBars.forEach(bar => {
        const finalWidth =
            bar.dataset.width || bar.style.width;

        if (finalWidth) {
            bar.dataset.width = finalWidth;
        }

        bar.style.width = "0";
        skillObserver.observe(bar);
    });
}


/* =========================================================
   07. HERO ENTRANCE ANIMATION
========================================================= */

const heroContent = document.querySelector(".hero-content");

if (heroContent) {
    const heroElements = [
        heroContent.querySelector(".hero-subtitle"),
        heroContent.querySelector("h1"),
        heroContent.querySelector("h2"),
        heroContent.querySelector(".hero-description"),
        heroContent.querySelector(".hero-buttons"),
        heroContent.querySelector(".hero-stats")
    ].filter(Boolean);

    heroElements.forEach((element, index) => {
        element.classList.add("hero-animate");
        element.style.setProperty(
            "--hero-delay",
            `${index * 0.18}s`
        );
    });

    requestAnimationFrame(() => {
        heroContent.classList.add("hero-loaded");
    });
}


/* =========================================================
   08. LOGO ANIMATION SUPPORT
========================================================= */

const logo = document.querySelector(".logo");

if (logo) {
    logo.classList.add("logo-animated");

    logo.addEventListener("animationend", () => {
        logo.classList.add("logo-animation-finished");
    }, { once: true });
}


/* =========================================================
   09. PROJECT CARD HOVER SUPPORT
========================================================= */

const projectCards = document.querySelectorAll(
    ".project-card, .portfolio-card"
);

projectCards.forEach(card => {
    card.addEventListener("pointermove", event => {
        if (event.pointerType === "touch") return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
    });

    card.addEventListener("pointerleave", () => {
        card.style.removeProperty("--mouse-x");
        card.style.removeProperty("--mouse-y");
    });
});


/* =========================================================
   10. CONTACT FORM
========================================================= */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameInput =
            contactForm.querySelector('input[name="name"]');

        const emailInput =
            contactForm.querySelector('input[name="email"]');

        const messageInput =
            contactForm.querySelector('textarea[name="message"]');

        const name = nameInput ? nameInput.value.trim() : "";
        const email = emailInput ? emailInput.value.trim() : "";
        const message = messageInput ? messageInput.value.trim() : "";

        if (!name || !email || !message) {
            alert("Please fill in all required fields.");
            return;
        }

        if (emailInput && !emailInput.checkValidity()) {
            alert("Please enter a valid email address.");
            emailInput.focus();
            return;
        }

        alert(
            `Thank you, ${name}! Your message has been received.`
        );

        contactForm.reset();
    });
}


/* =========================================================
   11. CURRENT YEAR
========================================================= */

const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================================
   12. PROJECT BUTTONS
========================================================= */

const projectButtons = document.querySelectorAll(
    ".project-buttons a"
);

projectButtons.forEach(button => {
    button.addEventListener("click", function () {
        const href = this.getAttribute("href");

        if (!href || href === "#") {
            return;
        }
    });
});


/* =========================================================
   13. SCROLL EVENTS
========================================================= */

let scrollTicking = false;

function handleScroll() {
    if (scrollTicking) return;

    scrollTicking = true;

    requestAnimationFrame(() => {
        updateActiveNavigation();
        updateHeader();
        scrollTicking = false;
    });
}

window.addEventListener("scroll", handleScroll, {
    passive: true
});


/* =========================================================
   14. INITIAL PAGE SETUP
========================================================= */

function initializePortfolio() {
    updateActiveNavigation();
    updateHeader();

    if (heroContent) {
        heroContent.classList.add("hero-loaded");
    }
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializePortfolio,
        { once: true }
    );
} else {
    initializePortfolio();
}
