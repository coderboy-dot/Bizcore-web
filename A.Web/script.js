const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector(".menu-toggle");
const navShell = document.querySelector(".nav-shell");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const year = document.querySelector("#year");

const updateNavbarState = () => {
    navbar.classList.toggle("nav-scrolled", window.scrollY > 24);
};

const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    navShell.classList.remove("open");
};

const openMenu = () => {
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    navShell.classList.add("open");
};

if (menuToggle && navShell) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });
}

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        if (window.innerWidth <= 960) {
            closeMenu();
        }
    });
});

const activateCurrentSection = () => {
    let activeId = "";

    sections.forEach((section) => {
        const top = section.offsetTop - 140;
        const bottom = top + section.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bottom) {
            activeId = section.id;
        }
    });

    navLinks.forEach((link) => {
        const matches = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("active", matches);
    });
};

window.addEventListener("scroll", () => {
    updateNavbarState();
    activateCurrentSection();
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 960) {
        closeMenu();
    }
});

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.querySelector("#name");
        const email = document.querySelector("#email");
        const message = document.querySelector("#message");

        if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
            formStatus.textContent = "Please complete the required fields before sending your enquiry.";
            formStatus.className = "form-status error";
            return;
        }

        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
        if (!emailValid) {
            formStatus.textContent = "Please enter a valid email address.";
            formStatus.className = "form-status error";
            return;
        }

        formStatus.textContent = `Thanks, ${name.value.trim()}! Your enquiry has been captured and is ready for backend integration.`;
        formStatus.className = "form-status success";
        contactForm.reset();
    });
}

if (year) {
    year.textContent = new Date().getFullYear();
}

updateNavbarState();
activateCurrentSection();
